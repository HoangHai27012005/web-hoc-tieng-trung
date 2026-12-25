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
set tag_name = lower(regexp_replace(friend_code, '^#', ''))
where tag_name is null or btrim(tag_name) = '';

create unique index if not exists profiles_tag_name_lower_idx
  on public.profiles (lower(tag_name))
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

create index if not exists friendships_user_id_idx on public.friendships (user_id);
create index if not exists friendships_friend_id_idx on public.friendships (friend_id);
create index if not exists nudges_to_user_id_idx on public.nudges (to_user_id);
create index if not exists squad_members_user_id_idx on public.squad_members (user_id);

alter table public.profiles enable row level security;
alter table public.friendships enable row level security;
alter table public.nudges enable row level security;
alter table public.squads enable row level security;
alter table public.squad_members enable row level security;

drop policy if exists "profiles_select_authenticated" on public.profiles;
create policy "profiles_select_authenticated"
  on public.profiles
  for select
  to authenticated
  using (true);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "friendships_select_own" on public.friendships;
create policy "friendships_select_own"
  on public.friendships
  for select
  to authenticated
  using (auth.uid() = user_id or auth.uid() = friend_id);

drop policy if exists "friendships_insert_own" on public.friendships;
create policy "friendships_insert_own"
  on public.friendships
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "friendships_delete_own" on public.friendships;
create policy "friendships_delete_own"
  on public.friendships
  for delete
  to authenticated
  using (auth.uid() = user_id or auth.uid() = friend_id);

drop policy if exists "nudges_select_own" on public.nudges;
create policy "nudges_select_own"
  on public.nudges
  for select
  to authenticated
  using (auth.uid() = to_user_id or auth.uid() = from_user_id);

drop policy if exists "nudges_insert_own" on public.nudges;
create policy "nudges_insert_own"
  on public.nudges
  for insert
  to authenticated
  with check (auth.uid() = from_user_id);

drop policy if exists "squads_select_authenticated" on public.squads;
create policy "squads_select_authenticated"
  on public.squads
  for select
  to authenticated
  using (true);

drop policy if exists "squads_insert_own" on public.squads;
create policy "squads_insert_own"
  on public.squads
  for insert
  to authenticated
  with check (auth.uid() = owner_id);

drop policy if exists "squads_delete_own" on public.squads;
create policy "squads_delete_own"
  on public.squads
  for delete
  to authenticated
  using (auth.uid() = owner_id);

drop policy if exists "squad_members_select_authenticated" on public.squad_members;
create policy "squad_members_select_authenticated"
  on public.squad_members
  for select
  to authenticated
  using (true);

drop policy if exists "squad_members_insert_own" on public.squad_members;
create policy "squad_members_insert_own"
  on public.squad_members
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "squad_members_delete_own" on public.squad_members;
create policy "squad_members_delete_own"
  on public.squad_members
  for delete
  to authenticated
  using (auth.uid() = user_id);

create table if not exists public.user_cloud_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.user_cloud_backups enable row level security;

drop policy if exists "user_cloud_backups_select_own" on public.user_cloud_backups;
create policy "user_cloud_backups_select_own"
  on public.user_cloud_backups
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_cloud_backups_insert_own" on public.user_cloud_backups;
create policy "user_cloud_backups_insert_own"
  on public.user_cloud_backups
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "user_cloud_backups_update_own" on public.user_cloud_backups;
create policy "user_cloud_backups_update_own"
  on public.user_cloud_backups
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "user_cloud_backups_delete_own" on public.user_cloud_backups;
create policy "user_cloud_backups_delete_own"
  on public.user_cloud_backups
  for delete
  to authenticated
  using (auth.uid() = user_id);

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
  using (auth.uid() = user_id);

create table if not exists public.shared_content (
  id text primary key,
  content_type text not null check (content_type in ('vocab', 'dialogue', 'roleplay', 'exam')),
  payload jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists shared_content_type_idx on public.shared_content (content_type);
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
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "shared_content_update_admin" on public.shared_content;
create policy "shared_content_update_admin"
  on public.shared_content
  for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users where user_id = auth.uid()));

drop policy if exists "shared_content_delete_admin" on public.shared_content;
create policy "shared_content_delete_admin"
  on public.shared_content
  for delete
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

grant usage on schema public to anon, authenticated;
grant select on public.shared_content to anon, authenticated;
grant insert, update, delete on public.shared_content to authenticated;
grant select on public.admin_users to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.friendships to authenticated;
grant select, insert on public.nudges to authenticated;
grant select, insert, delete on public.squads to authenticated;
grant select, insert, delete on public.squad_members to authenticated;
grant select, insert, update, delete on public.user_cloud_backups to authenticated;
