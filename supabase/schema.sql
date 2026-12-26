create table if not exists public.profiles (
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
