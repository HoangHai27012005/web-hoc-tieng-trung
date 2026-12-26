import type { SupabaseClient } from '@supabase/supabase-js';
import type { AdminManagedUser, AdminUsersStats } from '../types';

export interface AdminUsersListResponse {
  users: AdminManagedUser[];
  stats: AdminUsersStats;
  truncated?: boolean;
}

async function extractErrorMessage(error: unknown): Promise<string> {
  if (error && typeof error === 'object') {
    const withContext = error as { context?: Response; message?: string };
    if (withContext.context && typeof withContext.context.json === 'function') {
      try {
        const body = (await withContext.context.clone().json()) as { error?: unknown };
        if (typeof body?.error === 'string' && body.error.trim()) {
          return body.error;
        }
      } catch {
        return withContext.message || 'Không thể thực hiện thao tác quản trị.';
      }
    }
    if (typeof withContext.message === 'string' && withContext.message.trim()) {
      return withContext.message;
    }
  }
  return 'Không thể thực hiện thao tác quản trị.';
}

async function invokeAdminUsers<T>(
  client: SupabaseClient,
  payload: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await client.functions.invoke('admin-users', {
    body: payload,
  });

  if (error) {
    throw new Error(await extractErrorMessage(error));
  }

  if (data && typeof data === 'object' && 'error' in data) {
    const message = (data as { error?: unknown }).error;
    if (typeof message === 'string' && message.trim()) {
      throw new Error(message);
    }
  }

  return data as T;
}

export async function listAdminUsers(
  client: SupabaseClient,
): Promise<AdminUsersListResponse> {
  return invokeAdminUsers<AdminUsersListResponse>(client, { action: 'list' });
}

export async function setAdminUserBan(
  client: SupabaseClient,
  userId: string,
  banned: boolean,
): Promise<void> {
  await invokeAdminUsers(client, {
    action: 'set_ban',
    userId,
    banned,
  });
}

export async function updateAdminUserProfile(
  client: SupabaseClient,
  userId: string,
  displayName: string,
  tagName: string,
): Promise<{ displayName: string; tagName: string; friendCode?: string | null }> {
  return invokeAdminUsers<{ displayName: string; tagName: string; friendCode?: string | null }>(client, {
    action: 'update_profile',
    userId,
    displayName,
    tagName,
  });
}

export async function setAdminUserRole(
  client: SupabaseClient,
  userId: string,
  isAdmin: boolean,
): Promise<void> {
  await invokeAdminUsers(client, {
    action: 'set_admin',
    userId,
    isAdmin,
  });
}

export async function deleteAdminUser(
  client: SupabaseClient,
  userId: string,
): Promise<void> {
  await invokeAdminUsers(client, {
    action: 'delete_user',
    userId,
  });
}
