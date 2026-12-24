import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { ExportBundle } from '../types';

export const SUPABASE_SCHEMA_SQL = `create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  friend_code text unique not null,
  streak_days int default 0,
  longest_streak int default 0,
  last_check_in_date text,
  mastered_count int default 0,
  roleplay_count int default 0,
  updated_at timestamptz default now()
);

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
  using (auth.uid() = user_id);`;

export interface SocialProfile {
  id: string;
  display_name: string;
  friend_code: string;
  streak_days: number;
  longest_streak: number;
  last_check_in_date: string | null;
  mastered_count: number;
  roleplay_count: number;
  updated_at: string;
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
const MAX_SQUAD_MEMBERS = 5;

function generateRandomCode(prefix: string, length: number): string {
  let suffix = '';
  for (let i = 0; i < length; i += 1) {
    const idx = Math.floor(Math.random() * CODE_ALPHABET.length);
    suffix += CODE_ALPHABET[idx];
  }
  return `${prefix}${suffix}`;
}

function normalizeFriendCode(input: string): string {
  const cleaned = input.trim().toUpperCase().replace(/\s+/g, '');
  if (!cleaned) {
    return '';
  }
  if (cleaned.startsWith('#HZ-')) {
    return cleaned;
  }
  if (cleaned.startsWith('HZ-')) {
    return `#${cleaned}`;
  }
  if (cleaned.startsWith('#')) {
    return cleaned;
  }
  return `#HZ-${cleaned}`;
}

function normalizeInviteCode(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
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

export async function getSocialUser(client: SupabaseClient): Promise<User | null> {
  const { data, error } = await client.auth.getUser();
  if (error) {
    return null;
  }
  return data.user ?? null;
}

export async function signUpSocial(
  client: SupabaseClient,
  email: string,
  password: string,
  displayName: string
): Promise<{ user: User | null; needsEmailConfirmation: boolean }> {
  const cleanEmail = email.trim();
  const cleanName = displayName.trim() || cleanEmail.split('@')[0] || 'Học viên';

  const { data, error } = await client.auth.signUp({
    email: cleanEmail,
    password,
    options: {
      data: {
        display_name: cleanName,
      },
    },
  });

  if (error) {
    throw new Error(error.message);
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
    throw new Error(error?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại email và mật khẩu.');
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
    streakDays: number;
    longestStreak: number;
    lastCheckInDate: string | null;
    masteredCount: number;
    roleplayCount: number;
  }
): Promise<SocialProfile> {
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
    params.displayName.trim() || existing?.display_name || 'Học viên HanziQuest';

  if (existing) {
    const { data: updated, error: updateError } = await client
      .from('profiles')
      .update({
        display_name: safeDisplayName,
        streak_days: params.streakDays,
        longest_streak: params.longestStreak,
        last_check_in_date: params.lastCheckInDate,
        mastered_count: params.masteredCount,
        roleplay_count: params.roleplayCount,
        updated_at: nowIso,
      })
      .eq('id', params.userId)
      .select('*')
      .single();

    if (updateError || !updated) {
      throw new Error(updateError?.message || 'Không thể cập nhật hồ sơ học tập.');
    }

    return updated as SocialProfile;
  }

  let lastErrorMessage = 'Không thể tạo hồ sơ học tập.';
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const friendCode = generateRandomCode('#HZ-', 4);
    const { data: inserted, error: insertError } = await client
      .from('profiles')
      .upsert(
        {
          id: params.userId,
          display_name: safeDisplayName,
          friend_code: friendCode,
          streak_days: params.streakDays,
          longest_streak: params.longestStreak,
          last_check_in_date: params.lastCheckInDate,
          mastered_count: params.masteredCount,
          roleplay_count: params.roleplayCount,
          updated_at: nowIso,
        },
        { onConflict: 'id' }
      )
      .select('*')
      .single();

    if (!insertError && inserted) {
      return inserted as SocialProfile;
    }
    lastErrorMessage = insertError?.message || lastErrorMessage;
  }

  throw new Error(lastErrorMessage);
}

export async function addFriendByCode(
  client: SupabaseClient,
  myUserId: string,
  friendCode: string
): Promise<SocialProfile> {
  const normalized = normalizeFriendCode(friendCode);
  if (!normalized) {
    throw new Error('Vui lòng nhập mã kết bạn hợp lệ (ví dụ: #HZ-A1B2).');
  }

  const { data: targetData, error: findError } = await client
    .from('profiles')
    .select('*')
    .eq('friend_code', normalized)
    .maybeSingle();

  if (findError) {
    throw new Error(findError.message);
  }

  const target = targetData as SocialProfile | null;
  if (!target) {
    throw new Error(`Không tìm thấy người dùng với mã ${normalized}.`);
  }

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

  if (!existingRows || existingRows.length === 0) {
    const { error: insertError } = await client.from('friendships').insert({
      user_id: myUserId,
      friend_id: target.id,
    });

    if (insertError) {
      throw new Error(insertError.message);
    }
  }

  return target;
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
  myUserId: string,
  name: string
): Promise<StudySquadWithMembers> {
  const cleanName = name.trim();
  if (!cleanName) {
    throw new Error('Vui lòng nhập tên nhóm học.');
  }

  let createdSquad: SquadRow | null = null;
  let lastErrorMessage = 'Không thể tạo nhóm học.';

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const inviteCode = generateRandomCode('SQ-', 5);
    const { data, error } = await client
      .from('squads')
      .insert({
        name: cleanName,
        invite_code: inviteCode,
        owner_id: myUserId,
      })
      .select('*')
      .single();

    if (!error && data) {
      createdSquad = data as SquadRow;
      break;
    }
    lastErrorMessage = error?.message || lastErrorMessage;
  }

  if (!createdSquad) {
    throw new Error(lastErrorMessage);
  }

  const { error: memberError } = await client.from('squad_members').insert({
    squad_id: createdSquad.id,
    user_id: myUserId,
  });

  if (memberError) {
    throw new Error(memberError.message);
  }

  const hydrated = await hydrateSquads(client, [createdSquad]);
  return hydrated[0];
}

export async function joinStudySquad(
  client: SupabaseClient,
  myUserId: string,
  inviteCode: string
): Promise<StudySquadWithMembers> {
  const normalized = normalizeInviteCode(inviteCode);
  if (!normalized) {
    throw new Error('Vui lòng nhập mã mời nhóm học.');
  }

  const { data: squadData, error: squadError } = await client
    .from('squads')
    .select('*')
    .eq('invite_code', normalized)
    .maybeSingle();

  if (squadError) {
    throw new Error(squadError.message);
  }

  const squad = squadData as SquadRow | null;
  if (!squad) {
    throw new Error(`Không tìm thấy nhóm học với mã ${normalized}.`);
  }

  const { data: existingMembersData, error: membersError } = await client
    .from('squad_members')
    .select('*')
    .eq('squad_id', squad.id);

  if (membersError) {
    throw new Error(membersError.message);
  }

  const existingMembers = (existingMembersData ?? []) as SquadMemberRow[];
  const alreadyInSquad = existingMembers.some((member) => member.user_id === myUserId);

  if (!alreadyInSquad) {
    if (existingMembers.length >= MAX_SQUAD_MEMBERS) {
      throw new Error(`Nhóm học đã đạt tối đa ${MAX_SQUAD_MEMBERS} thành viên.`);
    }

    const { error: joinError } = await client.from('squad_members').insert({
      squad_id: squad.id,
      user_id: myUserId,
    });

    if (joinError) {
      throw new Error(joinError.message);
    }
  }

  const hydrated = await hydrateSquads(client, [squad]);
  return hydrated[0];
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
  bundle: ExportBundle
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
): Promise<{ bundle: ExportBundle; updatedAt: string } | null> {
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

  const row = data as { payload: ExportBundle; updated_at: string };
  if (!row.payload || !Array.isArray(row.payload.vocabularies)) {
    return null;
  }

  return {
    bundle: row.payload,
    updatedAt: row.updated_at,
  };
}
