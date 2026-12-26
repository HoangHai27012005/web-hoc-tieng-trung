import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Users,
  ShieldCheck,
  ShieldOff,
  Lock,
  Unlock,
  Trash2,
  Pencil,
  Search,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
  Cloud,
  Flame,
  BookOpenCheck,
  Gamepad2,
  Activity,
  Ban,
} from 'lucide-react';
import type { AdminManagedUser, AdminUsersStats } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  deleteAdminUser,
  listAdminUsers,
  setAdminUserBan,
  setAdminUserRole,
  updateAdminUserProfile,
} from '../../services/adminAccountService';
import { formatProfileTag, validateTagName } from '../../services/socialService';

type AccountFilter = 'all' | 'learner' | 'admin' | 'banned';

type PendingAction =
  | { type: 'ban'; user: AdminManagedUser; nextBanned: boolean }
  | { type: 'admin'; user: AdminManagedUser; nextIsAdmin: boolean }
  | { type: 'delete'; user: AdminManagedUser }
  | null;

const EMPTY_STATS: AdminUsersStats = {
  totalUsers: 0,
  adminCount: 0,
  bannedCount: 0,
  activeLast7DaysCount: 0,
};

function formatDateTime(value: string | null): string {
  if (!value) {
    return 'Chưa có';
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return 'Chưa có';
  }
  return parsed.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDateOnly(value: string | null): string {
  if (!value) {
    return 'Chưa có';
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return 'Chưa có';
  }
  return parsed.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export const AdminAccountsView: React.FC = () => {
  const {
    socialClient,
    cloudUser,
    isAdmin,
    showNotice,
    openAuthModal,
    syncCurrentUserIdentityLocal,
  } = useApp();

  const [users, setUsers] = useState<AdminManagedUser[]>([]);
  const [stats, setStats] = useState<AdminUsersStats>(EMPTY_STATS);
  const [truncated, setTruncated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<AccountFilter>('all');

  const [editingUser, setEditingUser] = useState<AdminManagedUser | null>(null);
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editTagName, setEditTagName] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [deleteConfirmEmail, setDeleteConfirmEmail] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    if (!socialClient || !isAdmin) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await listAdminUsers(socialClient);
      setUsers(response.users);
      setStats(response.stats);
      setTruncated(Boolean(response.truncated));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Không thể tải danh sách tài khoản.',
      );
    } finally {
      setLoading(false);
    }
  }, [socialClient, isAdmin]);

  useEffect(() => {
    if (isAdmin && socialClient) {
      void fetchUsers();
    }
  }, [isAdmin, socialClient, fetchUsers]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase().replace(/^#/, '');
    return users.filter((item) => {
      if (filter === 'admin' && !item.isAdmin) {
        return false;
      }
      if (filter === 'learner' && item.isAdmin) {
        return false;
      }
      if (filter === 'banned' && !item.isBanned) {
        return false;
      }
      if (!query) {
        return true;
      }
      const tag = (item.tagName ?? '').toLowerCase();
      const friendCode = (item.friendCode ?? '').toLowerCase();
      return (
        item.email.toLowerCase().includes(query) ||
        item.displayName.toLowerCase().includes(query) ||
        tag.includes(query) ||
        friendCode.includes(query)
      );
    });
  }, [users, searchQuery, filter]);

  const openEditModal = (user: AdminManagedUser) => {
    setEditingUser(user);
    setEditDisplayName(user.displayName);
    setEditTagName(
      user.tagName ||
        (user.friendCode ?? '')
          .replace(/^#/, '')
          .toLowerCase()
          .replace(/[^a-z0-9_]/g, '_'),
    );
    setEditError(null);
  };

  const handleSaveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!socialClient || !editingUser) {
      return;
    }
    const cleanDisplayName = editDisplayName.trim();
    if (!cleanDisplayName || cleanDisplayName.length > 40) {
      setEditError('Tên hiển thị cần dài từ 1 đến 40 ký tự.');
      return;
    }
    const rawTag = editTagName.trim().replace(/^#+/, '');
    if (rawTag.includes('-') || /[^a-zA-Z0-9_]/.test(rawTag)) {
      setEditError(
        'Tag name chỉ gồm chữ cái không dấu a-z, số 0-9 hoặc dấu gạch dưới _ (không dùng dấu gạch ngang -, khoảng trắng hay ký tự đặc biệt).',
      );
      return;
    }
    const tagCheck = validateTagName(rawTag);
    if (!tagCheck.valid) {
      setEditError(tagCheck.error ?? 'Tag name không hợp lệ.');
      return;
    }
    setSavingEdit(true);
    setEditError(null);
    try {
      const updated = await updateAdminUserProfile(
        socialClient,
        editingUser.id,
        cleanDisplayName,
        tagCheck.normalized,
      );
      const updatedFriendCode = (
        updated as { displayName: string; tagName: string; friendCode?: string }
      ).friendCode;
      setUsers((prev) =>
        prev.map((item) =>
          item.id === editingUser.id
            ? {
                ...item,
                displayName: updated.displayName,
                tagName: updated.tagName,
                ...(updatedFriendCode ? { friendCode: updatedFriendCode } : {}),
              }
            : item,
        ),
      );
      if (editingUser.id === cloudUser?.id) {
        syncCurrentUserIdentityLocal(
          updated.displayName,
          updated.tagName,
          updatedFriendCode,
        );
      }
      setEditingUser(null);
      showNotice(`Đã cập nhật hồ sơ cho ${updated.displayName} (#${updated.tagName})`);
    } catch (err) {
      setEditError(
        err instanceof Error ? err.message : 'Không thể cập nhật thông tin tài khoản.',
      );
    } finally {
      setSavingEdit(false);
    }
  };

  const openActionModal = (action: Exclude<PendingAction, null>) => {
    setPendingAction(action);
    setDeleteConfirmEmail('');
    setActionError(null);
  };

  const handleConfirmAction = async () => {
    if (!socialClient || !pendingAction) {
      return;
    }

    if (
      pendingAction.type === 'delete' &&
      deleteConfirmEmail.trim().toLowerCase() !==
        pendingAction.user.email.trim().toLowerCase()
    ) {
      setActionError('Email xác nhận chưa khớp chính xác.');
      return;
    }

    setActionBusy(true);
    setActionError(null);
    try {
      if (pendingAction.type === 'ban') {
        await setAdminUserBan(
          socialClient,
          pendingAction.user.id,
          pendingAction.nextBanned,
        );
        showNotice(
          pendingAction.nextBanned
            ? `Đã khóa tài khoản ${pendingAction.user.email}`
            : `Đã mở khóa tài khoản ${pendingAction.user.email}`,
        );
      } else if (pendingAction.type === 'admin') {
        await setAdminUserRole(
          socialClient,
          pendingAction.user.id,
          pendingAction.nextIsAdmin,
        );
        showNotice(
          pendingAction.nextIsAdmin
            ? `Đã cấp quyền Admin cho ${pendingAction.user.email}`
            : `Đã gỡ quyền Admin của ${pendingAction.user.email}`,
        );
      } else if (pendingAction.type === 'delete') {
        await deleteAdminUser(socialClient, pendingAction.user.id);
        showNotice(`Đã xóa vĩnh viễn tài khoản ${pendingAction.user.email}`);
      }
      setPendingAction(null);
      await fetchUsers();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Không thể hoàn tất thao tác.',
      );
    } finally {
      setActionBusy(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto py-12">
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 border-2 border-indigo-200 flex items-center justify-center text-indigo-600">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-slate-900">
            Khu vực chỉ dành cho Admin
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Hãy đăng nhập bằng tài khoản quản trị viên để xem và quản lý danh sách tài khoản trên hệ thống.
          </p>
          <button
            type="button"
            onClick={openAuthModal}
            className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm border-b-4 border-indigo-800 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Đăng nhập Admin</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <Users className="w-7 h-7 text-indigo-600" />
            <span>Quản lý tài khoản</span>
          </h2>
          <p className="text-sm font-semibold text-slate-500 mt-1">
            Xem danh sách học viên, chỉnh sửa tên &amp; #tag, khóa/mở khóa, phân quyền Admin hoặc xóa tài khoản.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void fetchUsers()}
          disabled={loading}
          className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 border-b-4 font-extrabold text-sm cursor-pointer disabled:opacity-60 shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Làm mới</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Tổng tài khoản
            </p>
            <p className="text-2xl font-black text-slate-900 leading-tight">
              {stats.totalUsers}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Hoạt động 7 ngày
            </p>
            <p className="text-2xl font-black text-slate-900 leading-tight">
              {stats.activeLast7DaysCount}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Quản trị viên
            </p>
            <p className="text-2xl font-black text-slate-900 leading-tight">
              {stats.adminCount}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
            <Ban className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Đang bị khóa
            </p>
            <p className="text-2xl font-black text-slate-900 leading-tight">
              {stats.bannedCount}
            </p>
          </div>
        </div>
      </div>

      {truncated && (
        <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 px-4 py-3 flex items-center gap-2.5 text-sm font-bold text-amber-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Danh sách đang hiển thị tối đa 5.000 tài khoản đầu tiên.</span>
        </div>
      )}

      <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo email, tên hiển thị hoặc #tag..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-bold"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'learner', label: 'Học viên' },
              { id: 'admin', label: 'Admin' },
              { id: 'banned', label: 'Đang khóa' },
            ] as Array<{ id: AccountFilter; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                filter === item.id
                  ? 'bg-indigo-600 border-indigo-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-700 text-sm font-bold">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading && users.length === 0 ? (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-12 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
          <p className="text-sm font-bold">Đang tải danh sách tài khoản...</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-12 text-center space-y-2">
          <Users className="w-10 h-10 mx-auto text-slate-300" />
          <p className="text-base font-extrabold text-slate-700">
            Không tìm thấy tài khoản phù hợp
          </p>
          <p className="text-xs font-semibold text-slate-500">
            Thử đổi từ khóa tìm kiếm hoặc chọn bộ lọc khác.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredUsers.map((account) => {
            const isSelf = account.id === cloudUser?.id;
            const formattedTag = formatProfileTag({
              tag_name: account.tagName,
              friend_code: account.friendCode ?? '',
            });
            return (
              <div
                key={account.id}
                className={`rounded-2xl bg-white border-2 p-4 sm:p-5 transition-colors ${
                  account.isBanned
                    ? 'border-rose-200 bg-rose-50/30'
                    : account.isAdmin
                      ? 'border-indigo-200'
                      : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-black text-slate-900 truncate">
                        {account.displayName}
                      </span>
                      {formattedTag && (
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-xs font-extrabold">
                          {formattedTag}
                        </span>
                      )}
                      {account.isAdmin && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-black">
                          <ShieldCheck className="w-3 h-3" />
                          Admin
                        </span>
                      )}
                      {isSelf && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                          Bạn
                        </span>
                      )}
                      {account.isBanned && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-black">
                          <Lock className="w-3 h-3" />
                          Đã khóa
                        </span>
                      )}
                      {account.emailConfirmed ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          Đã xác minh
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-bold">
                          Chưa xác minh email
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-slate-600 truncate">
                      {account.email}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-slate-500">
                      <span>Tạo ngày: {formatDateOnly(account.createdAt)}</span>
                      <span>Đăng nhập: {formatDateTime(account.lastSignInAt)}</span>
                      {account.lastSyncAt && (
                        <span className="inline-flex items-center gap-1 text-sky-700">
                          <Cloud className="w-3.5 h-3.5" />
                          Cloud: {formatDateTime(account.lastSyncAt)}
                        </span>
                      )}
                    </div>

                    {!account.isAdmin && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-extrabold">
                          <Flame className="w-3.5 h-3.5" />
                          {account.streakDays} ngày
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                          <BookOpenCheck className="w-3.5 h-3.5" />
                          {account.masteredCount} từ thuộc
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700 text-xs font-extrabold">
                          <Gamepad2 className="w-3.5 h-3.5" />
                          {account.roleplayCount} nhập vai
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(account)}
                      className="btn-gamified inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold border-b-2 border-slate-300 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Sửa tên &amp; Tag</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSelf || (account.isAdmin && !account.isBanned)}
                      onClick={() =>
                        openActionModal({
                          type: 'ban',
                          user: account,
                          nextBanned: !account.isBanned,
                        })
                      }
                      title={
                        isSelf
                          ? 'Không thể tự khóa chính mình'
                          : account.isAdmin && !account.isBanned
                            ? 'Hãy gỡ quyền Admin trước khi khóa'
                            : ''
                      }
                      className={`btn-gamified inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border-b-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        account.isBanned
                          ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-300'
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300'
                      }`}
                    >
                      {account.isBanned ? (
                        <>
                          <Unlock className="w-3.5 h-3.5" />
                          <span>Mở khóa</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Khóa</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isSelf || (account.isBanned && !account.isAdmin)}
                      onClick={() =>
                        openActionModal({
                          type: 'admin',
                          user: account,
                          nextIsAdmin: !account.isAdmin,
                        })
                      }
                      title={
                        isSelf
                          ? 'Không thể tự gỡ quyền Admin của chính mình'
                          : account.isBanned && !account.isAdmin
                            ? 'Hãy mở khóa trước khi cấp quyền Admin'
                            : ''
                      }
                      className={`btn-gamified inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border-b-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        account.isAdmin
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                          : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-300'
                      }`}
                    >
                      {account.isAdmin ? (
                        <>
                          <ShieldOff className="w-3.5 h-3.5" />
                          <span>Gỡ Admin</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Cấp Admin</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isSelf || account.isAdmin}
                      onClick={() =>
                        openActionModal({ type: 'delete', user: account })
                      }
                      title={
                        isSelf
                          ? 'Không thể tự xóa tài khoản đang đăng nhập'
                          : account.isAdmin
                            ? 'Hãy gỡ quyền Admin trước khi xóa'
                            : ''
                      }
                      className="btn-gamified inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-b-2 border-rose-300 text-xs font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white border-2 border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Sửa tên hiển thị &amp; Tag
                </h3>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  {editingUser.email}
                </p>
              </div>
              <button
                type="button"
                disabled={savingEdit}
                onClick={() => setEditingUser(null)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editError && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{editError}</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Tên hiển thị
                </label>
                <input
                  type="text"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  maxLength={40}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Tag name
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black">
                    #
                  </span>
                  <input
                    type="text"
                    value={editTagName}
                    onChange={(e) => setEditTagName(e.target.value)}
                    maxLength={24}
                    required
                    placeholder="ten_tag"
                    className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-bold"
                  />
                </div>
                <p className="text-[11px] font-semibold text-slate-500 mt-1">
                  3–24 ký tự gồm chữ thường a-z, số 0-9 hoặc dấu gạch dưới _.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={savingEdit}
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-extrabold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="btn-gamified inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-extrabold border-b-4 border-indigo-800 cursor-pointer disabled:opacity-60"
                >
                  {savingEdit && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {pendingAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl bg-white border-2 border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-black text-slate-900">
                {pendingAction.type === 'ban'
                  ? pendingAction.nextBanned
                    ? 'Khóa tài khoản'
                    : 'Mở khóa tài khoản'
                  : pendingAction.type === 'admin'
                    ? pendingAction.nextIsAdmin
                      ? 'Cấp quyền Admin'
                      : 'Gỡ quyền Admin'
                    : 'Xóa vĩnh viễn tài khoản'}
              </h3>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingAction(null)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm font-semibold text-slate-600 leading-relaxed">
              {pendingAction.type === 'ban' ? (
                pendingAction.nextBanned ? (
                  <>
                    Tài khoản <strong>{pendingAction.user.email}</strong> sẽ tạm thời không thể đăng nhập cho tới khi bạn mở khóa.
                  </>
                ) : (
                  <>
                    Cho phép tài khoản <strong>{pendingAction.user.email}</strong> đăng nhập và học tập trở lại?
                  </>
                )
              ) : pendingAction.type === 'admin' ? (
                pendingAction.nextIsAdmin ? (
                  <>
                    Tài khoản <strong>{pendingAction.user.email}</strong> sẽ có toàn quyền phát hành tài liệu mặc định và quản lý tài khoản khác. Hãy chắc chắn bạn tin tưởng người này!
                  </>
                ) : (
                  <>
                    Tài khoản <strong>{pendingAction.user.email}</strong> sẽ trở về vai trò học viên bình thường.
                  </>
                )
              ) : (
                <>
                  Thao tác này sẽ xóa vĩnh viễn tài khoản <strong>{pendingAction.user.email}</strong> cùng toàn bộ hồ sơ và bản sao lưu Cloud của họ. Lưu ý: mọi nhóm học do người này làm trưởng nhóm cũng sẽ bị xóa theo. Không thể hoàn tác!
                </>
              )}
            </p>

            {pendingAction.type === 'delete' && (
              <div>
                <label className="block text-xs font-extrabold text-rose-700 mb-1">
                  Nhập lại đúng email để xác nhận xóa:
                </label>
                <input
                  type="text"
                  value={deleteConfirmEmail}
                  onChange={(e) => setDeleteConfirmEmail(e.target.value)}
                  placeholder={pendingAction.user.email}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-rose-200 focus:border-rose-500 focus:outline-none text-sm font-bold"
                />
              </div>
            )}

            {actionError && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{actionError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setPendingAction(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-extrabold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={
                  actionBusy ||
                  (pendingAction.type === 'delete' &&
                    deleteConfirmEmail.trim().toLowerCase() !==
                      pendingAction.user.email.trim().toLowerCase())
                }
                onClick={() => void handleConfirmAction()}
                className={`btn-gamified inline-flex items-center gap-2 px-5 py-2 rounded-xl text-white text-sm font-extrabold border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  pendingAction.type === 'delete'
                    ? 'bg-rose-600 hover:bg-rose-500 border-rose-800'
                    : pendingAction.type === 'ban' && pendingAction.nextBanned
                      ? 'bg-amber-500 hover:bg-amber-400 border-amber-700'
                      : 'bg-indigo-600 hover:bg-indigo-500 border-indigo-800'
                }`}
              >
                {actionBusy && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {pendingAction.type === 'delete'
                    ? 'Xóa vĩnh viễn'
                    : pendingAction.type === 'ban'
                      ? pendingAction.nextBanned
                        ? 'Khóa tài khoản'
                        : 'Mở khóa'
                      : pendingAction.nextIsAdmin
                        ? 'Cấp quyền Admin'
                        : 'Gỡ quyền Admin'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
