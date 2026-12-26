import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { StoredCloudBackup } from '../types';

export const SUPABASE_SCHEMA_SQL = `create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  friend_code text unique not null,
  tag_name text,
  streak_days int default 0,
  longest_streak int default 0,
  last_check_in_date text,
  mastered_count int default 0,
  roleplay_count int default 0,
  updated_at timestamptz default now()
);

alter table public.profiles add column if not exists tag_name text;

update public.profiles
set tag_name = left(regexp_replace(lower(regexp_replace(friend_code, '^#', '')), '[^a-z0-9_]', '_', 'g'), 24)
where tag_name is null or btrim(tag_name) = '';

create unique index if not exists profiles_tag_name_lower_idx
  on public.profiles (lower(tag_name))
  where tag_name is not null;

create index if not exists profiles_tag_name_idx
  on public.profiles (tag_name)
  where tag_name is not null;

create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  friend_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, friend_id)
);

create table if not exists public.nudges (
  id uuid primary key default gen_random_uuid(),
  from_user_id uuid references public.profiles(id) on delete cascade,
  to_user_id uuid references public.profiles(id) on delete cascade,
  message text not null,
  created_at timestamptz default now()
);

create table if not exists public.squads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  invite_code text unique not null,
  owner_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists public.squad_members (
  squad_id uuid references public.squads(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key (squad_id, user_id)
);

create unique index if not exists friendships_pair_unique_idx
  on public.friendships (least(user_id, friend_id), greatest(user_id, friend_id));

do $$
begin
  alter table public.friendships
    add constraint friendships_no_self_check check (user_id <> friend_id);
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.nudges
    add constraint nudges_no_self_check check (from_user_id <> to_user_id);
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.nudges
    add constraint nudges_message_length_check check (char_length(message) between 1 and 280);
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.profiles
    add constraint profiles_tag_name_format_check check (tag_name is null or tag_name ~ '^[a-z0-9_]{3,24}$');
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.profiles
    add constraint profiles_display_name_length_check check (char_length(btrim(display_name)) between 1 and 40);
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.profiles
    add constraint profiles_stats_non_negative_check check (
      coalesce(streak_days, 0) >= 0
      and coalesce(longest_streak, 0) >= 0
      and coalesce(mastered_count, 0) >= 0
      and coalesce(roleplay_count, 0) >= 0
    );
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.squads
    add constraint squads_name_length_check check (char_length(btrim(name)) between 1 and 60);
exception when duplicate_object then null;
end $$;

create or replace function public.is_squad_member(p_squad_id uuid, p_user_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select auth.uid() is not null
    and p_user_id = auth.uid()
    and exists (
      select 1
      from public.squad_members
      where squad_id = p_squad_id
        and user_id = p_user_id
    );
$$;

create or replace function public.are_users_connected(p_user_a uuid, p_user_b uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select auth.uid() is not null
    and (p_user_a = auth.uid() or p_user_b = auth.uid())
    and (
      exists (
        select 1
        from public.friendships
        where (user_id = p_user_a and friend_id = p_user_b)
           or (user_id = p_user_b and friend_id = p_user_a)
      ) or exists (
        select 1
        from public.squad_members sm1
        join public.squad_members sm2 on sm1.squad_id = sm2.squad_id
        where sm1.user_id = p_user_a
          and sm2.user_id = p_user_b
      )
    );
$$;

create or replace function public.enforce_nudge_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (
    select 1
    from public.nudges
    where from_user_id = new.from_user_id
      and to_user_id = new.to_user_id
      and created_at > now() - interval '30 minutes'
  ) then
    raise exception 'Bạn vừa nhắc người này gần đây. Hãy đợi 30 phút rồi nhắc lại nhé.';
  end if;
  if (
    select count(*)
    from public.nudges
    where from_user_id = new.from_user_id
      and to_user_id = new.to_user_id
      and created_at >= date_trunc('day', now())
  ) >= 5 then
    raise exception 'Bạn đã gửi tối đa 5 lời nhắc cho người này trong hôm nay.';
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_nudge_rate_limit_trigger on public.nudges;
create trigger enforce_nudge_rate_limit_trigger
  before insert on public.nudges
  for each row
  execute function public.enforce_nudge_rate_limit();

create or replace function public.enforce_squad_member_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform 1 from public.squads where id = new.squad_id for update;
  if exists (
    select 1
    from public.squad_members
    where squad_id = new.squad_id and user_id = new.user_id
  ) then
    return new;
  end if;
  if (select count(*) from public.squad_members where squad_id = new.squad_id) >= 5 then
    raise exception 'Nhóm học đã đủ tối đa 5 thành viên.';
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_squad_member_limit_trigger on public.squad_members;
create trigger enforce_squad_member_limit_trigger
  before insert on public.squad_members
  for each row
  execute function public.enforce_squad_member_limit();

create or replace function public.cleanup_empty_squad_after_leave()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  next_owner uuid;
begin
  perform 1 from public.squads where id = old.squad_id for update;
  if not found then
    return old;
  end if;
  select user_id
    into next_owner
    from public.squad_members
   where squad_id = old.squad_id
   order by joined_at asc
   limit 1;
  if next_owner is null then
    delete from public.squads where id = old.squad_id;
  else
    update public.squads
       set owner_id = next_owner
     where id = old.squad_id
       and owner_id = old.user_id;
  end if;
  return old;
end;
$$;

drop trigger if exists cleanup_empty_squad_after_leave_trigger on public.squad_members;
create trigger cleanup_empty_squad_after_leave_trigger
  after delete on public.squad_members
  for each row
  execute function public.cleanup_empty_squad_after_leave();

create or replace function public.transfer_owned_squads_before_profile_delete()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_squad_id uuid;
  v_next_owner uuid;
begin
  for v_squad_id in
    select id from public.squads where owner_id = old.id for update
  loop
    select user_id
      into v_next_owner
      from public.squad_members
     where squad_id = v_squad_id
       and user_id <> old.id
     order by joined_at asc
     limit 1;
    if v_next_owner is not null then
      update public.squads
         set owner_id = v_next_owner
       where id = v_squad_id;
    end if;
  end loop;
  return old;
end;
$$;

drop trigger if exists transfer_owned_squads_before_profile_delete_trigger on public.profiles;
create trigger transfer_owned_squads_before_profile_delete_trigger
  before delete on public.profiles
  for each row
  execute function public.transfer_owned_squads_before_profile_delete();

create or replace function public.lookup_profile_exact(p_query text)
returns setof public.profiles
language plpgsql
security definer
set search_path = public
stable
as $$
declare
  v_raw text;
  v_tag_part text;
  v_norm_code text;
begin
  if auth.uid() is null then
    raise exception 'Bạn cần đăng nhập để tìm kiếm người dùng.';
  end if;
  v_raw := btrim(coalesce(p_query, ''));
  if v_raw = '' then
    return;
  end if;
  if position('#' in v_raw) > 0 then
    v_tag_part := btrim(split_part(v_raw, '#', array_length(string_to_array(v_raw, '#'), 1)));
  else
    v_tag_part := v_raw;
  end if;
  if v_tag_part = '' then
    return;
  end if;
  v_norm_code := upper(regexp_replace(v_tag_part, '\s+', '', 'g'));
  if left(v_norm_code, 4) = '#HZ-' then
    v_norm_code := v_norm_code;
  elsif left(v_norm_code, 3) = 'HZ-' then
    v_norm_code := '#' || v_norm_code;
  elsif left(v_norm_code, 1) = '#' then
    v_norm_code := v_norm_code;
  else
    v_norm_code := '#HZ-' || v_norm_code;
  end if;

  return query
  select p.*
    from public.profiles p
   where lower(p.tag_name) = lower(v_tag_part)
      or upper(p.friend_code) = v_norm_code
   limit 1;
end;
$$;

create or replace function public.create_study_squad(p_name text)
returns public.squads
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid;
  v_clean_name text;
  v_alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_squad public.squads;
  v_attempt int := 0;
  v_i int;
begin
  v_uid := auth.uid();
  if v_uid is null then
    raise exception 'Bạn cần đăng nhập để tạo nhóm học.';
  end if;
  v_clean_name := btrim(coalesce(p_name, ''));
  if char_length(v_clean_name) < 1 or char_length(v_clean_name) > 60 then
    raise exception 'Tên nhóm học phải từ 1 đến 60 ký tự.';
  end if;
  loop
    v_attempt := v_attempt + 1;
    v_code := 'SQ-';
    for v_i in 1..5 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1);
    end loop;
    begin
      insert into public.squads (name, invite_code, owner_id)
      values (v_clean_name, v_code, v_uid)
      returning * into v_squad;
      insert into public.squad_members (squad_id, user_id)
      values (v_squad.id, v_uid);
      return v_squad;
    exception when unique_violation then
      if v_attempt >= 8 then
        raise exception 'Không thể tạo mã mời nhóm học duy nhất.';
      end if;
    end;
  end loop;
end;
$$;

create or replace function public.join_squad_by_code(p_invite_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid;
  v_norm text;
  v_squad public.squads;
  v_already boolean;
begin
  v_uid := auth.uid();
  if v_uid is null then
    raise exception 'Bạn cần đăng nhập để tham gia nhóm học.';
  end if;
  v_norm := upper(regexp_replace(btrim(coalesce(p_invite_code, '')), '\s+', '', 'g'));
  if v_norm = '' then
    raise exception 'Vui lòng nhập mã mời nhóm học.';
  end if;
  select * into v_squad
    from public.squads
   where upper(invite_code) = v_norm
   limit 1;
  if not found then
    raise exception 'Không tìm thấy nhóm học với mã %.', v_norm;
  end if;
  select exists (
    select 1
    from public.squad_members
    where squad_id = v_squad.id
      and user_id = v_uid
  ) into v_already;
  if v_already then
    return jsonb_build_object(
      'squad', to_jsonb(v_squad),
      'alreadyExists', true
    );
  end if;
  insert into public.squad_members (squad_id, user_id)
  values (v_squad.id, v_uid);
  return jsonb_build_object(
    'squad', to_jsonb(v_squad),
    'alreadyExists', false
  );
end;
$$;

create index if not exists friendships_user_id_idx on public.friendships (user_id);
create index if not exists friendships_friend_id_idx on public.friendships (friend_id);
create index if not exists nudges_from_user_id_idx on public.nudges (from_user_id);
create index if not exists nudges_to_user_id_idx on public.nudges (to_user_id);
create index if not exists nudges_pair_created_idx on public.nudges (from_user_id, to_user_id, created_at desc);
create index if not exists squads_owner_id_idx on public.squads (owner_id);
create index if not exists squad_members_user_id_idx on public.squad_members (user_id);

alter table public.profiles enable row level security;
alter table public.friendships enable row level security;
alter table public.nudges enable row level security;
alter table public.squads enable row level security;
alter table public.squad_members enable row level security;

drop policy if exists "profiles_select_authenticated" on public.profiles;
drop policy if exists "profiles_select_scoped" on public.profiles;
create policy "profiles_select_scoped"
  on public.profiles
  for select
  to authenticated
  using (
    (select auth.uid()) = id
    or public.are_users_connected((select auth.uid()), id)
    or exists (
      select 1
      from public.nudges n
      where (n.to_user_id = (select auth.uid()) and n.from_user_id = id)
         or (n.from_user_id = (select auth.uid()) and n.to_user_id = id)
    )
  );

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "friendships_select_own" on public.friendships;
create policy "friendships_select_own"
  on public.friendships
  for select
  to authenticated
  using ((select auth.uid()) = user_id or (select auth.uid()) = friend_id);

drop policy if exists "friendships_insert_own" on public.friendships;
create policy "friendships_insert_own"
  on public.friendships
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "friendships_delete_own" on public.friendships;
create policy "friendships_delete_own"
  on public.friendships
  for delete
  to authenticated
  using ((select auth.uid()) = user_id or (select auth.uid()) = friend_id);

drop policy if exists "nudges_select_own" on public.nudges;
create policy "nudges_select_own"
  on public.nudges
  for select
  to authenticated
  using ((select auth.uid()) = to_user_id or (select auth.uid()) = from_user_id);

drop policy if exists "nudges_insert_own" on public.nudges;
create policy "nudges_insert_own"
  on public.nudges
  for insert
  to authenticated
  with check (
    (select auth.uid()) = from_user_id
    and public.are_users_connected((select auth.uid()), to_user_id)
  );

drop policy if exists "nudges_delete_recipient" on public.nudges;
create policy "nudges_delete_recipient"
  on public.nudges
  for delete
  to authenticated
  using ((select auth.uid()) = to_user_id);

drop policy if exists "squads_select_authenticated" on public.squads;
drop policy if exists "squads_select_member" on public.squads;
create policy "squads_select_member"
  on public.squads
  for select
  to authenticated
  using (
    (select auth.uid()) = owner_id
    or public.is_squad_member(id, (select auth.uid()))
  );

drop policy if exists "squads_insert_own" on public.squads;
create policy "squads_insert_own"
  on public.squads
  for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "squads_delete_own" on public.squads;
create policy "squads_delete_own"
  on public.squads
  for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "squad_members_select_authenticated" on public.squad_members;
drop policy if exists "squad_members_select_member" on public.squad_members;
create policy "squad_members_select_member"
  on public.squad_members
  for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or public.is_squad_member(squad_id, (select auth.uid()))
  );

drop policy if exists "squad_members_insert_own" on public.squad_members;
create policy "squad_members_insert_own"
  on public.squad_members
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "squad_members_delete_own" on public.squad_members;
create policy "squad_members_delete_own"
  on public.squad_members
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.user_cloud_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

do $$
begin
  alter table public.user_cloud_backups
    add constraint user_cloud_backups_size_check check (octet_length(payload::text) <= 2097152);
exception when duplicate_object then null;
end $$;

alter table public.user_cloud_backups enable row level security;

drop policy if exists "user_cloud_backups_select_own" on public.user_cloud_backups;
create policy "user_cloud_backups_select_own"
  on public.user_cloud_backups
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "user_cloud_backups_insert_own" on public.user_cloud_backups;
create policy "user_cloud_backups_insert_own"
  on public.user_cloud_backups
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_cloud_backups_update_own" on public.user_cloud_backups;
create policy "user_cloud_backups_update_own"
  on public.user_cloud_backups
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_cloud_backups_delete_own" on public.user_cloud_backups;
create policy "user_cloud_backups_delete_own"
  on public.user_cloud_backups
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "admin_users_select_own" on public.admin_users;
create policy "admin_users_select_own"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.shared_content (
  id text primary key,
  content_type text not null check (content_type in ('vocab', 'dialogue', 'roleplay', 'exam')),
  payload jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists shared_content_type_idx on public.shared_content (content_type);
create index if not exists shared_content_updated_by_idx on public.shared_content (updated_by);
create index if not exists shared_content_updated_at_idx on public.shared_content (updated_at desc);

alter table public.shared_content enable row level security;

drop policy if exists "shared_content_select_public" on public.shared_content;
create policy "shared_content_select_public"
  on public.shared_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "shared_content_insert_admin" on public.shared_content;
create policy "shared_content_insert_admin"
  on public.shared_content
  for insert
  to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

drop policy if exists "shared_content_update_admin" on public.shared_content;
create policy "shared_content_update_admin"
  on public.shared_content
  for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

drop policy if exists "shared_content_delete_admin" on public.shared_content;
create policy "shared_content_delete_admin"
  on public.shared_content
  for delete
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

revoke all on table public.profiles from anon, authenticated;
revoke all on table public.friendships from anon, authenticated;
revoke all on table public.nudges from anon, authenticated;
revoke all on table public.squads from anon, authenticated;
revoke all on table public.squad_members from anon, authenticated;
revoke all on table public.user_cloud_backups from anon, authenticated;
revoke all on table public.admin_users from anon, authenticated;
revoke all on table public.shared_content from anon, authenticated;
revoke all on function public.enforce_squad_member_limit() from public, anon, authenticated;
revoke all on function public.cleanup_empty_squad_after_leave() from public, anon, authenticated;
revoke all on function public.enforce_nudge_rate_limit() from public, anon, authenticated;
revoke all on function public.transfer_owned_squads_before_profile_delete() from public, anon, authenticated;
revoke all on function public.is_squad_member(uuid, uuid) from public, anon;
revoke all on function public.are_users_connected(uuid, uuid) from public, anon;
revoke all on function public.lookup_profile_exact(text) from public, anon;
revoke all on function public.create_study_squad(text) from public, anon;
revoke all on function public.join_squad_by_code(text) from public, anon;

grant usage on schema public to anon, authenticated, service_role;
grant execute on function public.is_squad_member(uuid, uuid) to authenticated;
grant execute on function public.are_users_connected(uuid, uuid) to authenticated;
grant execute on function public.lookup_profile_exact(text) to authenticated;
grant execute on function public.create_study_squad(text) to authenticated;
grant execute on function public.join_squad_by_code(text) to authenticated;
grant select on public.shared_content to anon, authenticated;
grant insert, update, delete on public.shared_content to authenticated;
grant select on public.admin_users to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.friendships to authenticated;
grant select, insert, delete on public.nudges to authenticated;
grant select, insert, delete on public.squads to authenticated;
grant select, insert, delete on public.squad_members to authenticated;
grant select, insert, update, delete on public.user_cloud_backups to authenticated;
grant select, insert, update, delete on table public.profiles to service_role;
grant select, insert, update, delete on table public.friendships to service_role;
grant select, insert, update, delete on table public.nudges to service_role;
grant select, insert, update, delete on table public.squads to service_role;
grant select, insert, update, delete on table public.squad_members to service_role;
grant select, insert, update, delete on table public.user_cloud_backups to service_role;
grant select, insert, update, delete on table public.admin_users to service_role;
grant select, insert, update, delete on table public.shared_content to service_role;
`;

export const ADMIN_GRANT_SQL_TEMPLATE = `insert into public.admin_users (user_id)
select id from auth.users where email = 'your-email@example.com'
on conflict (user_id) do nothing;`;

export interface SocialProfile {
  id: string;
  display_name: string;
  friend_code: string;
  tag_name?: string | null;
  streak_days: number;
  longest_streak: number;
  last_check_in_date: string | null;
  mastered_count: number;
  roleplay_count: number;
  updated_at: string;
}

export type SyncProfileResult = SocialProfile & {
  tagFallbackFrom?: string;
};

export interface FriendLookupResult {
  profile: SocialProfile;
  isSelf: boolean;
  isAlreadyFriend: boolean;
}

export interface FriendNudge {
  id: string;
  from_user_id: string;
  to_user_id: string;
  message: string;
  created_at: string;
  sender?: SocialProfile | null;
}

export interface StudySquadWithMembers {
  id: string;
  name: string;
  invite_code: string;
  owner_id: string;
  created_at: string;
  members: SocialProfile[];
}

interface FriendshipRow {
  id: string;
  user_id: string;
  friend_id: string;
  created_at: string;
}

interface SquadRow {
  id: string;
  name: string;
  invite_code: string;
  owner_id: string;
  created_at: string;
}

interface SquadMemberRow {
  squad_id: string;
  user_id: string;
  joined_at: string;
}

interface NudgeRow {
  id: string;
  from_user_id: string;
  to_user_id: string;
  message: string;
  created_at: string;
}

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateRandomCode(prefix: string, length: number): string {
  const bytes = new Uint8Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let suffix = '';
  for (let i = 0; i < length; i += 1) {
    suffix += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `${prefix}${suffix}`;
}

function normalizeInviteCode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

const TAG_NAME_PATTERN = /^[a-z0-9_]{3,24}$/;

export function normalizeTagName(input: string): string {
  return input.trim().replace(/^#+/, '').toLowerCase().replace(/\s+/g, '');
}

export function validateTagName(rawTag: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = normalizeTagName(rawTag);
  if (!TAG_NAME_PATTERN.test(normalized)) {
    return {
      valid: false,
      normalized,
      error:
        'Tag name cần dài 3–24 ký tự, chỉ gồm chữ thường a-z, số 0-9 hoặc dấu gạch dưới _ (VD: cua1cang).',
    };
  }
  return { valid: true, normalized };
}

export function formatProfileTag(
  profile: Pick<SocialProfile, 'tag_name' | 'friend_code'>
): string {
  const tag = profile.tag_name?.trim();
  if (tag) {
    return tag.startsWith('#') ? tag : `#${tag}`;
  }
  return profile.friend_code;
}

export function buildDefaultTagName(displayName: string, fallbackSuffix: string): string {
  const base = displayName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 14);
  const safeSuffix = fallbackSuffix
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 6) || '1234';
  if (base.length >= 3) {
    return `${base}_${safeSuffix}`.slice(0, 24);
  }
  return `hq_${base}${safeSuffix}`.slice(0, 24);
}

export function resolveSupabaseConfig(settings: {
  supabaseUrl: string;
  supabaseAnonKey: string;
}): { url: string; anonKey: string; isConfigured: boolean } {
  const envUrl = typeof import.meta.env.VITE_SUPABASE_URL === 'string'
    ? import.meta.env.VITE_SUPABASE_URL.trim()
    : '';
  const envAnonKey = typeof import.meta.env.VITE_SUPABASE_ANON_KEY === 'string'
    ? import.meta.env.VITE_SUPABASE_ANON_KEY.trim()
    : '';
  const url = settings.supabaseUrl.trim() || envUrl;
  const anonKey = settings.supabaseAnonKey.trim() || envAnonKey;
  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

export function createSocialClient(url: string, anonKey: string): SupabaseClient {
  return createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}

export function translateAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('banned')) {
    return 'Tài khoản này đang bị tạm khóa. Vui lòng liên hệ quản trị viên.';
  }
  if (lower.includes('invalid login credentials') || lower.includes('invalid credentials')) {
    return 'Email hoặc mật khẩu chưa chính xác.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email chưa được xác nhận. Vui lòng kiểm tra hộp thư (hoặc thư rác) để xác nhận.';
  }
  if (lower.includes('already registered') || lower.includes('already exists')) {
    return 'Email này đã được đăng ký. Hãy chuyển sang tab Đăng nhập.';
  }
  if (
    lower.includes('password should be at least') ||
    lower.includes('weak password') ||
    lower.includes('password is too weak')
  ) {
    return 'Mật khẩu quá yếu. Vui lòng dùng ít nhất 6 ký tự.';
  }
  if (
    lower.includes('rate limit') ||
    lower.includes('too many requests') ||
    lower.includes('over_email_send_rate_limit')
  ) {
    return 'Bạn thao tác quá nhanh. Vui lòng chờ một lát rồi thử lại.';
  }
  if (lower.includes('invalid email') || lower.includes('unable to validate email')) {
    return 'Địa chỉ email không hợp lệ.';
  }
  if (lower.includes('signups not allowed') || lower.includes('signup is disabled')) {
    return 'Tính năng đăng ký hiện đang tạm khóa.';
  }
  return 'Không thể hoàn tất xác thực. Vui lòng thử lại sau.';
}

export async function getSocialUser(client: SupabaseClient): Promise<User | null> {
  const { data, error } = await client.auth.getUser();
  if (error) {
    const status = (error as { status?: number }).status;
    const message = (error.message || '').toLowerCase();
    const shouldSignOut =
      status === 401 ||
      status === 403 ||
      /banned|invalid|expired|unauthorized|jwt|session_not_found|sub claim/.test(message);
    if (shouldSignOut) {
      await client.auth.signOut().catch(() => undefined);
    }
    return null;
  }
  return data.user ?? null;
}

export async function signUpSocial(
  client: SupabaseClient,
  email: string,
  password: string,
  displayName: string,
  tagName?: string
): Promise<{ user: User | null; needsEmailConfirmation: boolean }> {
  const cleanEmail = email.trim();
  const cleanName = displayName.trim() || cleanEmail.split('@')[0] || 'Học viên';
  const meta: Record<string, string> = {
    display_name: cleanName,
  };

  if (tagName && tagName.trim()) {
    const check = validateTagName(tagName);
    if (!check.valid) {
      throw new Error(check.error);
    }
    meta.tag_name = check.normalized;
  }

  const { data, error } = await client.auth.signUp({
    email: cleanEmail,
    password,
    options: {
      data: meta,
    },
  });

  if (error) {
    throw new Error(translateAuthError(error.message));
  }

  return {
    user: data.user ?? null,
    needsEmailConfirmation: Boolean(data.user && !data.session),
  };
}

export async function signInSocial(
  client: SupabaseClient,
  email: string,
  password: string
): Promise<User> {
  const { data, error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error || !data.user) {
    throw new Error(
      error?.message
        ? translateAuthError(error.message)
        : 'Đăng nhập thất bại. Vui lòng kiểm tra lại email và mật khẩu.'
    );
  }

  return data.user;
}

export async function signOutSocial(client: SupabaseClient): Promise<void> {
  const { error } = await client.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}

export async function syncMyProfile(
  client: SupabaseClient,
  params: {
    userId: string;
    displayName: string;
    preferredTagName?: string;
    streakDays: number;
    longestStreak: number;
    lastCheckInDate: string | null;
    masteredCount: number;
    roleplayCount: number;
    skipStatsUpdate?: boolean;
  }
): Promise<SyncProfileResult> {
  const { data: existingData, error: fetchError } = await client
    .from('profiles')
    .select('*')
    .eq('id', params.userId)
    .maybeSingle();

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  const existing = existingData as SocialProfile | null;
  const nowIso = new Date().toISOString();
  const safeDisplayName =
    params.displayName.trim() || existing?.display_name || 'Học viên Tiểu meo meo';
  const preferredCheck = params.preferredTagName
    ? validateTagName(params.preferredTagName)
    : null;

  if (existing) {
    const updatePayload: Record<string, unknown> = {
      display_name: safeDisplayName,
      updated_at: nowIso,
    };

    if (!params.skipStatsUpdate) {
      updatePayload.streak_days = params.streakDays;
      updatePayload.longest_streak = params.longestStreak;
      updatePayload.last_check_in_date = params.lastCheckInDate;
      updatePayload.mastered_count = params.masteredCount;
      updatePayload.roleplay_count = params.roleplayCount;
    }

    if (!existing.tag_name || !existing.tag_name.trim()) {
      const derivedFromCode = existing.friend_code
        .replace(/^#/, '')
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, '_');
      const fallbackTag = preferredCheck?.valid ? preferredCheck.normalized : derivedFromCode;
      if (TAG_NAME_PATTERN.test(fallbackTag)) {
        updatePayload.tag_name = fallbackTag;
      }
    }

    const { data: updated, error: updateError } = await client
      .from('profiles')
      .update(updatePayload)
      .eq('id', params.userId)
      .select('*')
      .single();

    if (updateError && updatePayload.tag_name) {
      const { tag_name: _ignored, ...withoutTag } = updatePayload;
      const { data: retryData, error: retryError } = await client
        .from('profiles')
        .update(withoutTag)
        .eq('id', params.userId)
        .select('*')
        .single();
      if (retryError || !retryData) {
        throw new Error(retryError?.message || 'Không thể cập nhật hồ sơ học tập.');
      }
      if (preferredCheck?.valid && updatePayload.tag_name === preferredCheck.normalized) {
        return {
          ...(retryData as SocialProfile),
          tagFallbackFrom: preferredCheck.normalized,
        };
      }
      return retryData as SocialProfile;
    }

    if (updateError || !updated) {
      throw new Error(updateError?.message || 'Không thể cập nhật hồ sơ học tập.');
    }

    return updated as SocialProfile;
  }

  let lastErrorMessage = 'Không thể tạo hồ sơ học tập.';
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const friendCode = generateRandomCode('#HZ-', 4);
    const randomSuffix = generateRandomCode('', 4);
    const candidateTag =
      attempt === 0 && preferredCheck?.valid
        ? preferredCheck.normalized
        : buildDefaultTagName(safeDisplayName, randomSuffix);

    const { data: inserted, error: insertError } = await client
      .from('profiles')
      .insert({
        id: params.userId,
        display_name: safeDisplayName,
        friend_code: friendCode,
        tag_name: candidateTag,
        streak_days: params.streakDays,
        longest_streak: params.longestStreak,
        last_check_in_date: params.lastCheckInDate,
        mastered_count: params.masteredCount,
        roleplay_count: params.roleplayCount,
        updated_at: nowIso,
      })
      .select('*')
      .single();

    if (insertError) {
      const code = (insertError as { code?: string }).code;
      const details = `${insertError.message ?? ''} ${(insertError as { details?: string }).details ?? ''}`.toLowerCase();
      if (code === '23505' && !details.includes('friend_code') && !details.includes('tag_name')) {
        const { data: existingAfterRace } = await client
          .from('profiles')
          .select('*')
          .eq('id', params.userId)
          .maybeSingle();
        if (existingAfterRace) {
          return existingAfterRace as SocialProfile;
        }
      }
      lastErrorMessage = insertError.message || lastErrorMessage;
      continue;
    }

    if (inserted) {
      const saved = inserted as SocialProfile;
      if (preferredCheck?.valid && saved.tag_name !== preferredCheck.normalized) {
        await client.auth
          .updateUser({
            data: {
              tag_name: saved.tag_name,
            },
          })
          .catch(() => undefined);
        return {
          ...saved,
          tagFallbackFrom: preferredCheck.normalized,
        };
      }
      return saved;
    }
  }

  throw new Error(lastErrorMessage);
}

export async function updateProfileIdentity(
  client: SupabaseClient,
  userId: string,
  params: { displayName: string; tagName: string }
): Promise<SocialProfile> {
  const cleanName = params.displayName.trim();
  if (!cleanName || cleanName.length > 40) {
    throw new Error('Tên hiển thị cần dài từ 1 đến 40 ký tự.');
  }

  const tagCheck = validateTagName(params.tagName);
  if (!tagCheck.valid) {
    throw new Error(tagCheck.error);
  }

  const { data: conflictData, error: conflictError } = await client
    .from('profiles')
    .select('id')
    .eq('tag_name', tagCheck.normalized)
    .neq('id', userId)
    .maybeSingle();

  if (conflictError) {
    throw new Error(conflictError.message);
  }

  if (conflictData) {
    throw new Error(`Tag #${tagCheck.normalized} đã có người dùng. Hãy chọn tag khác nhé!`);
  }

  const nowIso = new Date().toISOString();
  const { data: updated, error: updateError } = await client
    .from('profiles')
    .update({
      display_name: cleanName,
      tag_name: tagCheck.normalized,
      updated_at: nowIso,
    })
    .eq('id', userId)
    .select('*')
    .maybeSingle();

  if (updateError) {
    const code = (updateError as { code?: string }).code;
    if (code === '23505') {
      throw new Error(`Tag #${tagCheck.normalized} đã có người dùng. Hãy chọn tag khác nhé!`);
    }
    throw new Error(updateError.message);
  }

  let savedProfile = updated as SocialProfile | null;

  if (!savedProfile) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const friendCode = generateRandomCode('#HZ-', 4);
      const { data: inserted, error: insertError } = await client
        .from('profiles')
        .insert({
          id: userId,
          display_name: cleanName,
          friend_code: friendCode,
          tag_name: tagCheck.normalized,
          updated_at: nowIso,
        })
        .select('*')
        .single();

      if (!insertError && inserted) {
        savedProfile = inserted as SocialProfile;
        break;
      }

      const code = (insertError as { code?: string } | null)?.code;
      const details = `${insertError?.message ?? ''} ${(insertError as { details?: string } | null)?.details ?? ''}`.toLowerCase();
      if (code === '23505') {
        if (details.includes('tag_name')) {
          throw new Error(`Tag #${tagCheck.normalized} đã có người dùng. Hãy chọn tag khác nhé!`);
        }
        if (details.includes('friend_code')) {
          continue;
        }
        throw new Error('Hồ sơ vừa được tạo đồng thời. Vui lòng thử lại.');
      }
      throw new Error(insertError?.message || 'Không thể tạo hồ sơ học tập.');
    }
  }

  if (!savedProfile) {
    throw new Error('Không thể cập nhật thông tin cá nhân.');
  }

  await client.auth
    .updateUser({
      data: {
        display_name: cleanName,
        tag_name: tagCheck.normalized,
      },
    })
    .catch(() => undefined);

  return savedProfile;
}

async function findProfileByCodeOrTag(
  client: SupabaseClient,
  rawInput: string
): Promise<SocialProfile> {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Vui lòng nhập Tên#tagname, #tagname hoặc mã kết bạn (VD: #cua1cang).');
  }

  const { data, error } = await client.rpc('lookup_profile_exact', {
    p_query: trimmed,
  });

  if (error) {
    throw new Error(error.message);
  }

  const target = Array.isArray(data) ? (data[0] as SocialProfile | undefined) : (data as SocialProfile | null);
  if (!target) {
    throw new Error(
      `Không tìm thấy người dùng với "${trimmed}". Hãy kiểm tra lại Tên#tagname hoặc mã kết bạn.`
    );
  }

  return target;
}

export async function lookupProfileByCodeOrTag(
  client: SupabaseClient,
  myUserId: string,
  rawInput: string
): Promise<FriendLookupResult> {
  const profile = await findProfileByCodeOrTag(client, rawInput);
  const isSelf = profile.id === myUserId;
  if (isSelf) {
    return { profile, isSelf: true, isAlreadyFriend: false };
  }

  const { data: existingRows, error: checkError } = await client
    .from('friendships')
    .select('id')
    .or(
      `and(user_id.eq.${myUserId},friend_id.eq.${profile.id}),and(user_id.eq.${profile.id},friend_id.eq.${myUserId})`
    );

  if (checkError) {
    throw new Error(checkError.message);
  }

  return {
    profile,
    isSelf: false,
    isAlreadyFriend: Boolean(existingRows && existingRows.length > 0),
  };
}

export async function addFriendByCode(
  client: SupabaseClient,
  myUserId: string,
  rawInput: string
): Promise<SocialProfile & { alreadyExists?: boolean }> {
  const target = await findProfileByCodeOrTag(client, rawInput);

  if (target.id === myUserId) {
    throw new Error('Bạn không thể tự kết bạn với chính mình.');
  }

  const { data: existingRows, error: checkError } = await client
    .from('friendships')
    .select('id')
    .or(
      `and(user_id.eq.${myUserId},friend_id.eq.${target.id}),and(user_id.eq.${target.id},friend_id.eq.${myUserId})`
    );

  if (checkError) {
    throw new Error(checkError.message);
  }

  if (existingRows && existingRows.length > 0) {
    return { ...target, alreadyExists: true };
  }

  const { error: insertError } = await client.from('friendships').insert({
    user_id: myUserId,
    friend_id: target.id,
  });

  if (insertError) {
    if ((insertError as { code?: string }).code === '23505') {
      return { ...target, alreadyExists: true };
    }
    throw new Error(insertError.message);
  }

  return { ...target, alreadyExists: false };
}

export async function fetchFriends(
  client: SupabaseClient,
  myUserId: string
): Promise<SocialProfile[]> {
  const { data: rowsData, error: rowsError } = await client
    .from('friendships')
    .select('*')
    .or(`user_id.eq.${myUserId},friend_id.eq.${myUserId}`);

  if (rowsError) {
    throw new Error(rowsError.message);
  }

  const rows = (rowsData ?? []) as FriendshipRow[];
  const friendIds = Array.from(
    new Set(
      rows
        .map((row) => (row.user_id === myUserId ? row.friend_id : row.user_id))
        .filter((id) => Boolean(id) && id !== myUserId)
    )
  );

  if (friendIds.length === 0) {
    return [];
  }

  const { data: profilesData, error: profilesError } = await client
    .from('profiles')
    .select('*')
    .in('id', friendIds)
    .order('streak_days', { ascending: false });

  if (profilesError) {
    throw new Error(profilesError.message);
  }

  return (profilesData ?? []) as SocialProfile[];
}

export async function removeFriend(
  client: SupabaseClient,
  myUserId: string,
  friendId: string
): Promise<void> {
  const { error: errA } = await client
    .from('friendships')
    .delete()
    .eq('user_id', myUserId)
    .eq('friend_id', friendId);

  if (errA) {
    throw new Error(errA.message);
  }

  const { error: errB } = await client
    .from('friendships')
    .delete()
    .eq('user_id', friendId)
    .eq('friend_id', myUserId);

  if (errB) {
    throw new Error(errB.message);
  }
}

export async function sendNudge(
  client: SupabaseClient,
  fromUserId: string,
  toUserId: string,
  message: string
): Promise<void> {
  const cleanMessage = message.trim() || 'Đừng quên ôn tiếng Trung hôm nay để giữ chuỗi nhé!';
  const { error } = await client.from('nudges').insert({
    from_user_id: fromUserId,
    to_user_id: toUserId,
    message: cleanMessage,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function dismissIncomingNudge(
  client: SupabaseClient,
  nudgeId: string
): Promise<void> {
  const { error } = await client.from('nudges').delete().eq('id', nudgeId);
  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchIncomingNudges(
  client: SupabaseClient,
  myUserId: string
): Promise<FriendNudge[]> {
  const { data: nudgesData, error: nudgesError } = await client
    .from('nudges')
    .select('*')
    .eq('to_user_id', myUserId)
    .order('created_at', { ascending: false })
    .limit(20);

  if (nudgesError) {
    throw new Error(nudgesError.message);
  }

  const rows = (nudgesData ?? []) as NudgeRow[];
  if (rows.length === 0) {
    return [];
  }

  const senderIds = Array.from(new Set(rows.map((item) => item.from_user_id)));
  const { data: sendersData } = await client
    .from('profiles')
    .select('*')
    .in('id', senderIds);

  const senderMap = new Map<string, SocialProfile>();
  for (const profile of (sendersData ?? []) as SocialProfile[]) {
    senderMap.set(profile.id, profile);
  }

  return rows.map((row) => ({
    ...row,
    sender: senderMap.get(row.from_user_id) ?? null,
  }));
}

async function hydrateSquads(
  client: SupabaseClient,
  squads: SquadRow[]
): Promise<StudySquadWithMembers[]> {
  if (squads.length === 0) {
    return [];
  }

  const squadIds = squads.map((s) => s.id);
  const { data: membersData, error: membersError } = await client
    .from('squad_members')
    .select('*')
    .in('squad_id', squadIds);

  if (membersError) {
    throw new Error(membersError.message);
  }

  const memberRows = (membersData ?? []) as SquadMemberRow[];
  const userIds = Array.from(new Set(memberRows.map((m) => m.user_id)));

  const profileMap = new Map<string, SocialProfile>();
  if (userIds.length > 0) {
    const { data: profilesData, error: profilesError } = await client
      .from('profiles')
      .select('*')
      .in('id', userIds);

    if (profilesError) {
      throw new Error(profilesError.message);
    }

    for (const profile of (profilesData ?? []) as SocialProfile[]) {
      profileMap.set(profile.id, profile);
    }
  }

  return squads.map((squad) => {
    const members = memberRows
      .filter((row) => row.squad_id === squad.id)
      .map((row) => profileMap.get(row.user_id))
      .filter((profile): profile is SocialProfile => Boolean(profile))
      .sort((a, b) => b.streak_days - a.streak_days);

    return {
      ...squad,
      members,
    };
  });
}

export async function createStudySquad(
  client: SupabaseClient,
  _myUserId: string,
  name: string
): Promise<StudySquadWithMembers> {
  const cleanName = name.trim();
  if (!cleanName) {
    throw new Error('Vui lòng nhập tên nhóm học.');
  }
  if (cleanName.length > 60) {
    throw new Error('Tên nhóm học tối đa 60 ký tự.');
  }

  const { data, error } = await client.rpc('create_study_squad', {
    p_name: cleanName,
  });

  if (error) {
    throw new Error(error.message);
  }

  const createdSquad = (Array.isArray(data) ? data[0] : data) as SquadRow | null;
  if (!createdSquad) {
    throw new Error('Không thể tạo nhóm học.');
  }

  const hydrated = await hydrateSquads(client, [createdSquad]);
  return hydrated[0];
}

export async function joinStudySquad(
  client: SupabaseClient,
  _myUserId: string,
  inviteCode: string
): Promise<StudySquadWithMembers & { alreadyExists?: boolean }> {
  const normalized = normalizeInviteCode(inviteCode);
  if (!normalized) {
    throw new Error('Vui lòng nhập mã mời nhóm học.');
  }

  const { data, error } = await client.rpc('join_squad_by_code', {
    p_invite_code: normalized,
  });

  if (error) {
    throw new Error(error.message);
  }

  const parsed = data as { squad?: SquadRow; alreadyExists?: boolean } | null;
  if (!parsed?.squad) {
    throw new Error(`Không tìm thấy nhóm học với mã ${normalized}.`);
  }

  const hydrated = await hydrateSquads(client, [parsed.squad]);
  return { ...hydrated[0], alreadyExists: Boolean(parsed.alreadyExists) };
}

export async function fetchMySquads(
  client: SupabaseClient,
  myUserId: string
): Promise<StudySquadWithMembers[]> {
  const { data: membershipsData, error: membershipsError } = await client
    .from('squad_members')
    .select('squad_id')
    .eq('user_id', myUserId);

  if (membershipsError) {
    throw new Error(membershipsError.message);
  }

  const squadIds = Array.from(
    new Set(((membershipsData ?? []) as { squad_id: string }[]).map((row) => row.squad_id))
  );

  if (squadIds.length === 0) {
    return [];
  }

  const { data: squadsData, error: squadsError } = await client
    .from('squads')
    .select('*')
    .in('id', squadIds)
    .order('created_at', { ascending: false });

  if (squadsError) {
    throw new Error(squadsError.message);
  }

  return hydrateSquads(client, (squadsData ?? []) as SquadRow[]);
}

export async function leaveStudySquad(
  client: SupabaseClient,
  myUserId: string,
  squadId: string
): Promise<void> {
  const { error } = await client
    .from('squad_members')
    .delete()
    .eq('squad_id', squadId)
    .eq('user_id', myUserId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function saveCloudBackup(
  client: SupabaseClient,
  userId: string,
  bundle: StoredCloudBackup
): Promise<string> {
  const updatedAt = new Date().toISOString();
  const { error } = await client.from('user_cloud_backups').upsert(
    {
      user_id: userId,
      payload: bundle,
      updated_at: updatedAt,
    },
    { onConflict: 'user_id' }
  );

  if (error) {
    throw new Error(error.message);
  }

  return updatedAt;
}

export async function loadCloudBackup(
  client: SupabaseClient,
  userId: string
): Promise<{ bundle: StoredCloudBackup; updatedAt: string } | null> {
  const { data, error } = await client
    .from('user_cloud_backups')
    .select('payload, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  const row = data as { payload: StoredCloudBackup; updated_at: string };
  if (!row.payload || typeof row.payload !== 'object') {
    return null;
  }
  const isV4 = (row.payload as { version?: number }).version === 4;
  const isLegacy = Array.isArray((row.payload as { vocabularies?: unknown }).vocabularies);
  if (!isV4 && !isLegacy) {
    return null;
  }

  return {
    bundle: row.payload,
    updatedAt: row.updated_at,
  };
}
