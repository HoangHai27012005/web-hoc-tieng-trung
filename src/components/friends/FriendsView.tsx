import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Database,
  ExternalLink,
  Flame,
  Info,
  Link2,
  Loader2,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  Shield,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTodayDateKey } from '../../services/gamificationService';
import {
  addFriendByCode,
  ADMIN_GRANT_SQL_TEMPLATE,
  createStudySquad,
  dismissIncomingNudge,
  fetchFriends,
  fetchIncomingNudges,
  fetchMySquads,
  formatProfileTag,
  joinStudySquad,
  leaveStudySquad,
  lookupProfileByCodeOrTag,
  normalizeTagName,
  removeFriend,
  resolveSupabaseConfig,
  sendNudge,
  SUPABASE_SCHEMA_SQL,
  syncMyProfile,
  type FriendLookupResult,
  type FriendNudge,
  type SocialProfile,
  type StudySquadWithMembers,
} from '../../services/socialService';

type AuthMode = 'signin' | 'signup';
type SocialSubTab = 'friends' | 'squads';

function isSameLocalDay(isoString: string, todayKey: string): boolean {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }
  return getTodayDateKey(parsed) === todayKey;
}

export const FriendsView: React.FC = () => {
  const {
    progress,
    vocabularies,
    settings,
    updateSettings,
    showNotice,
    socialClient: client,
    cloudUser,
    mySocialProfile,
    isAdmin,
    signInCloud,
    signUpCloud,
    signOutCloud,
    updateMyProfileIdentity,
  } = useApp();
  const todayKey = getTodayDateKey();

  const supabaseConfig = useMemo(
    () =>
      resolveSupabaseConfig({
        supabaseUrl: settings.supabaseUrl,
        supabaseAnonKey: settings.supabaseAnonKey,
      }),
    [settings.supabaseUrl, settings.supabaseAnonKey]
  );

  const hasEnvSupabaseConfig = useMemo(
    () =>
      Boolean(
        typeof import.meta.env.VITE_SUPABASE_URL === 'string' &&
          import.meta.env.VITE_SUPABASE_URL.trim() &&
          typeof import.meta.env.VITE_SUPABASE_ANON_KEY === 'string' &&
          import.meta.env.VITE_SUPABASE_ANON_KEY.trim()
      ),
    []
  );
  const canEditSupabaseConfig = isAdmin || !hasEnvSupabaseConfig;

  const [isEditingConfig, setIsEditingConfig] = useState(false);
  const [showAdminConfig, setShowAdminConfig] = useState(false);
  const [urlInput, setUrlInput] = useState(settings.supabaseUrl || supabaseConfig.url);
  const [anonKeyInput, setAnonKeyInput] = useState(
    settings.supabaseAnonKey || supabaseConfig.anonKey
  );
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedAdminSql, setCopiedAdminSql] = useState(false);
  const [showSchemaPreview, setShowSchemaPreview] = useState(false);

  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [tagNameInput, setTagNameInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authInfo, setAuthInfo] = useState<string | null>(null);

  const [localProfile, setLocalProfile] = useState<SocialProfile | null>(null);
  const [editingIdentity, setEditingIdentity] = useState(false);
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editTagName, setEditTagName] = useState('');
  const [savingIdentity, setSavingIdentity] = useState(false);
  const [friends, setFriends] = useState<SocialProfile[]>([]);
  const [squads, setSquads] = useState<StudySquadWithMembers[]>([]);
  const [nudges, setNudges] = useState<FriendNudge[]>([]);

  const [subTab, setSubTab] = useState<SocialSubTab>('friends');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [friendCodeInput, setFriendCodeInput] = useState('');
  const [pendingInviteCode, setPendingInviteCode] = useState<string | null>(null);
  const [searchingFriend, setSearchingFriend] = useState(false);
  const [searchResult, setSearchResult] = useState<FriendLookupResult | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [addingFriend, setAddingFriend] = useState(false);
  const [nudgingFriendId, setNudgingFriendId] = useState<string | null>(null);
  const [removingFriendId, setRemovingFriendId] = useState<string | null>(null);
  const [confirmRemoveFriendId, setConfirmRemoveFriendId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [newSquadName, setNewSquadName] = useState('');
  const [creatingSquad, setCreatingSquad] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [joiningSquad, setJoiningSquad] = useState(false);
  const [leavingSquadId, setLeavingSquadId] = useState<string | null>(null);
  const [confirmLeaveSquadId, setConfirmLeaveSquadId] = useState<string | null>(null);
  const searchRequestIdRef = useRef(0);

  const myProfile = mySocialProfile ?? localProfile;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawFriend = params.get('friend');
    if (!rawFriend) {
      return;
    }
    const trimmed = rawFriend.trim();
    if (!trimmed) {
      return;
    }
    const normalized = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
    setFriendCodeInput(normalized);
    setPendingInviteCode(normalized);
    setSubTab('friends');
    params.delete('friend');
    const remaining = params.toString();
    const nextUrl = `${window.location.pathname}${remaining ? `?${remaining}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', nextUrl);
  }, []);

  useEffect(() => {
    setUrlInput(settings.supabaseUrl || supabaseConfig.url);
    setAnonKeyInput(settings.supabaseAnonKey || supabaseConfig.anonKey);
  }, [settings.supabaseUrl, settings.supabaseAnonKey, supabaseConfig.url, supabaseConfig.anonKey]);

  const loadRequestIdRef = useRef(0);
  const activeUserIdRef = useRef<string | null>(cloudUser?.id ?? null);
  const isAdminRef = useRef(isAdmin);
  const displayNameRef = useRef(cloudUser?.displayName);
  const mySocialProfileRef = useRef(mySocialProfile);

  useEffect(() => {
    activeUserIdRef.current = cloudUser?.id ?? null;
    isAdminRef.current = isAdmin;
    displayNameRef.current = cloudUser?.displayName;
    mySocialProfileRef.current = mySocialProfile;
  }, [cloudUser?.id, cloudUser?.displayName, isAdmin, mySocialProfile]);

  const loadSocialData = useCallback(
    async (
      userId: string,
      preferredName?: string,
      pushStats = false,
      activeIsAdmin = isAdminRef.current,
      activeDisplayName = displayNameRef.current
    ): Promise<boolean> => {
      if (!client) {
        return false;
      }
      const requestId = ++loadRequestIdRef.current;
      setIsSyncing(true);
      setSyncError(null);
      try {
        const currentProfile =
          mySocialProfileRef.current?.id === userId ? mySocialProfileRef.current : null;
        if (!activeIsAdmin && (!currentProfile || pushStats)) {
          const syncedProfile = await syncMyProfile(client, {
            userId,
            displayName:
              preferredName ||
              currentProfile?.display_name ||
              activeDisplayName ||
              'Học viên Tiểu meo meo',
            streakDays: progress.streakDays,
            longestStreak: progress.longestStreak,
            lastCheckInDate: progress.lastCheckInDate,
            masteredCount: progress.masteredWordIds.length,
            roleplayCount: progress.completedRoleplayIds.length,
            skipStatsUpdate: !pushStats,
          });
          if (requestId !== loadRequestIdRef.current || activeUserIdRef.current !== userId) {
            return false;
          }
          setLocalProfile(syncedProfile);
        }

        const [loadedFriends, loadedSquads, loadedNudges] = await Promise.all([
          fetchFriends(client, userId),
          fetchMySquads(client, userId),
          fetchIncomingNudges(client, userId),
        ]);
        if (requestId !== loadRequestIdRef.current || activeUserIdRef.current !== userId) {
          return false;
        }
        setFriends(loadedFriends);
        setSquads(loadedSquads);
        setNudges(loadedNudges);
        return true;
      } catch (err) {
        if (requestId !== loadRequestIdRef.current || activeUserIdRef.current !== userId) {
          return false;
        }
        const message =
          err instanceof Error ? err.message : 'Không thể đồng bộ dữ liệu từ Supabase.';
        setSyncError(message);
        return false;
      } finally {
        if (requestId === loadRequestIdRef.current) {
          setIsSyncing(false);
        }
      }
    },
    [
      client,
      progress.streakDays,
      progress.longestStreak,
      progress.lastCheckInDate,
      progress.masteredWordIds.length,
      progress.completedRoleplayIds.length,
    ]
  );

  useEffect(() => {
    loadRequestIdRef.current += 1;
    activeUserIdRef.current = cloudUser?.id ?? null;
    setLocalProfile(null);
    setFriends([]);
    setSquads([]);
    setNudges([]);
    setSyncError(null);
    setEditingIdentity(false);
    setEditDisplayName('');
    setEditTagName('');
    setSavingIdentity(false);
    setConfirmRemoveFriendId(null);
    setConfirmLeaveSquadId(null);
    setSearchingFriend(false);
    setSearchResult(null);
    setSearchError(null);
    setAuthError(null);
    setAuthInfo(null);
    if (!client || !cloudUser) {
      setIsSyncing(false);
      return;
    }
    void loadSocialData(
      cloudUser.id,
      cloudUser.displayName,
      false,
      isAdminRef.current,
      cloudUser.displayName
    );
    return () => {
      loadRequestIdRef.current += 1;
    };
  }, [client, cloudUser?.id]);

  const todayNudges = useMemo(
    () => nudges.filter((item) => isSameLocalDay(item.created_at, todayKey)),
    [nudges, todayKey]
  );

  const handleCopyText = async (text: string, label: string, key?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showNotice(label);
      if (key) {
        setCopiedCode(key);
        window.setTimeout(() => {
          setCopiedCode((prev) => (prev === key ? null : prev));
        }, 2000);
      }
    } catch {
      showNotice('Không thể sao chép tự động, vui lòng copy thủ công.');
    }
  };

  const handleCopySchema = async () => {
    await handleCopyText(SUPABASE_SCHEMA_SQL, 'Đã sao chép SQL Schema!');
    setCopiedSchema(true);
    window.setTimeout(() => setCopiedSchema(false), 2200);
  };

  const handleCopyAdminSql = async () => {
    await handleCopyText(ADMIN_GRANT_SQL_TEMPLATE, 'Đã sao chép lệnh cấp quyền Admin!');
    setCopiedAdminSql(true);
    window.setTimeout(() => setCopiedAdminSql(false), 2200);
  };

  const handleOpenEditIdentity = () => {
    setEditDisplayName(myProfile?.display_name || cloudUser?.displayName || '');
    const currentTag = myProfile
      ? formatProfileTag(myProfile).replace(/^#/, '')
      : (cloudUser?.tagName ?? cloudUser?.friendCode ?? '').replace(/^#/, '');
    setEditTagName(currentTag.toLowerCase());
    setSyncError(null);
    setEditingIdentity(true);
  };

  const handleSaveIdentity = async (event: React.FormEvent) => {
    event.preventDefault();
    setSyncError(null);
    setSavingIdentity(true);
    try {
      const updated = await updateMyProfileIdentity(editDisplayName, editTagName);
      setLocalProfile(updated);
      setEditingIdentity(false);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Không thể cập nhật tên và tag name.');
    } finally {
      setSavingIdentity(false);
    }
  };

  const handleSaveConfig = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanUrl = urlInput.trim();
    const cleanKey = anonKeyInput.trim();
    if (!cleanUrl || !cleanKey) {
      showNotice('Vui lòng nhập đầy đủ Project URL và Anon Public Key.');
      return;
    }
    updateSettings({
      supabaseUrl: cleanUrl,
      supabaseAnonKey: cleanKey,
    });
    setIsEditingConfig(false);
    setAuthError(null);
    setAuthInfo(null);
    showNotice('Đã lưu cấu hình Supabase thành công!');
  };

  const handleAuthSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!client) {
      return;
    }
    setAuthError(null);
    setAuthInfo(null);
    setAuthLoading(true);
    try {
      if (authMode === 'signup') {
        const result = await signUpCloud(
          emailInput,
          passwordInput,
          displayNameInput,
          tagNameInput.trim() || undefined,
        );
        if (result.needsEmailConfirm) {
          setAuthInfo(
            'Đăng ký thành công! Vui lòng kiểm tra hộp thư email để xác nhận tài khoản rồi đăng nhập.'
          );
          setAuthMode('signin');
        } else {
          showNotice('Tạo tài khoản & đồng bộ thành công!');
        }
        setTagNameInput('');
      } else {
        await signInCloud(emailInput, passwordInput);
        showNotice('Đăng nhập thành công!');
      }
      setPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Xác thực thất bại.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutCloud();
      setLocalProfile(null);
      setFriends([]);
      setSquads([]);
      setNudges([]);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Đăng xuất thất bại.');
    }
  };

  const handleManualSync = async () => {
    if (!cloudUser) {
      return;
    }
    const ok = await loadSocialData(
      cloudUser.id,
      myProfile?.display_name,
      true,
      isAdmin,
      cloudUser.displayName
    );
    if (ok) {
      showNotice('Đã đồng bộ tiến độ học tập lên Supabase!');
    }
  };

  const handleSearchFriend = async (event?: React.FormEvent) => {
    event?.preventDefault();
    if (!client || !cloudUser || !friendCodeInput.trim()) {
      return;
    }
    const requestId = searchRequestIdRef.current + 1;
    searchRequestIdRef.current = requestId;
    setSearchingFriend(true);
    setSearchError(null);
    setSearchResult(null);
    setSyncError(null);
    try {
      const result = await lookupProfileByCodeOrTag(client, cloudUser.id, friendCodeInput);
      if (searchRequestIdRef.current === requestId) {
        setSearchResult(result);
      }
    } catch (err) {
      if (searchRequestIdRef.current === requestId) {
        setSearchError(err instanceof Error ? err.message : 'Không thể tìm người dùng.');
      }
    } finally {
      if (searchRequestIdRef.current === requestId) {
        setSearchingFriend(false);
      }
    }
  };

  const handleAddFriend = async (targetTagOverride?: string) => {
    const rawTarget = (targetTagOverride ?? friendCodeInput).trim();
    if (!client || !cloudUser || !rawTarget) {
      return;
    }
    setAddingFriend(true);
    setSyncError(null);
    setSearchError(null);
    try {
      const added = await addFriendByCode(client, cloudUser.id, rawTarget);
      setFriendCodeInput('');
      setPendingInviteCode(null);
      setSearchResult(null);
      const updated = await fetchFriends(client, cloudUser.id);
      setFriends(updated);
      if (added.alreadyExists) {
        showNotice('Hai bạn đã là bạn bè rồi.');
      } else {
        showNotice(`Đã kết bạn với ${added.display_name} (${formatProfileTag(added)})!`);
      }
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Không thể kết bạn.');
    } finally {
      setAddingFriend(false);
    }
  };

  const handleNudgeFriend = async (friend: SocialProfile) => {
    if (!client || !cloudUser) {
      return;
    }
    setNudgingFriendId(friend.id);
    try {
      const senderName = myProfile?.display_name || cloudUser.displayName;
      await sendNudge(
        client,
        cloudUser.id,
        friend.id,
        `${senderName} nhắc bạn vào học tiếng Trung hôm nay để giữ vững chuỗi nhé!`
      );
      showNotice(`Đã gửi lời nhắc học tới ${friend.display_name}!`);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Gửi lời nhắc thất bại.');
    } finally {
      setNudgingFriendId(null);
    }
  };

  const handleDismissNudge = async (nudgeId: string) => {
    if (!client) {
      return;
    }
    try {
      await dismissIncomingNudge(client, nudgeId);
      setNudges((prev) => prev.filter((item) => item.id !== nudgeId));
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Không thể xóa lời nhắc.');
    }
  };

  const handleRemoveFriend = async (friend: SocialProfile) => {
    if (!client || !cloudUser) {
      return;
    }
    setRemovingFriendId(friend.id);
    try {
      await removeFriend(client, cloudUser.id, friend.id);
      setFriends((prev) => prev.filter((item) => item.id !== friend.id));
      setConfirmRemoveFriendId((prev) => (prev === friend.id ? null : prev));
      showNotice(`Đã hủy kết bạn với ${friend.display_name}.`);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Không thể xóa bạn bè.');
    } finally {
      setRemovingFriendId(null);
    }
  };

  const handleCreateSquad = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!client || !cloudUser || !newSquadName.trim()) {
      return;
    }
    setCreatingSquad(true);
    setSyncError(null);
    try {
      const created = await createStudySquad(client, cloudUser.id, newSquadName);
      setNewSquadName('');
      setSquads((prev) => [created, ...prev.filter((item) => item.id !== created.id)]);
      showNotice(`Đã tạo nhóm "${created.name}" (${created.invite_code})!`);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Không thể tạo nhóm học.');
    } finally {
      setCreatingSquad(false);
    }
  };

  const handleJoinSquad = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!client || !cloudUser || !joinCodeInput.trim()) {
      return;
    }
    setJoiningSquad(true);
    setSyncError(null);
    try {
      const joined = await joinStudySquad(client, cloudUser.id, joinCodeInput);
      setJoinCodeInput('');
      setSquads((prev) => [joined, ...prev.filter((item) => item.id !== joined.id)]);
      if (joined.alreadyExists) {
        showNotice('Bạn đã ở trong nhóm này rồi.');
      } else {
        showNotice(`Đã tham gia nhóm "${joined.name}"!`);
      }
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Không thể tham gia nhóm học.');
    } finally {
      setJoiningSquad(false);
    }
  };

  const handleLeaveSquad = async (squad: StudySquadWithMembers) => {
    if (!client || !cloudUser) {
      return;
    }
    setLeavingSquadId(squad.id);
    try {
      await leaveStudySquad(client, cloudUser.id, squad.id);
      setSquads((prev) => prev.filter((item) => item.id !== squad.id));
      setConfirmLeaveSquadId((prev) => (prev === squad.id ? null : prev));
      showNotice(`Đã rời nhóm "${squad.name}".`);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Không thể rời nhóm.');
    } finally {
      setLeavingSquadId(null);
    }
  };

  if (!supabaseConfig.isConfigured || isEditingConfig) {
    const adminOpen = isEditingConfig || showAdminConfig;
    return (
      <div className="space-y-6 max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <Users className="w-7 h-7 text-emerald-600" />
              Kết bạn &amp; Học cùng nhau
            </h2>
            <p className="text-sm font-semibold text-slate-500 mt-1">
              Học tiếng Trung vui hơn và bền bỉ hơn khi có bạn đồng hành mỗi ngày.
            </p>
          </div>
          {supabaseConfig.isConfigured && (
            <button
              type="button"
              onClick={() => setIsEditingConfig(false)}
              className="btn-gamified px-4 py-2 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer"
            >
              Quay lại
            </button>
          )}
        </div>

        {!isEditingConfig && (
          <div className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 shadow-sm space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Kết bạn &amp; Học cùng nhau
                </h3>
                <p className="text-sm font-semibold text-slate-600 mt-0.5">
                  Chỉ cần vài chạm đơn giản để rủ bạn bè cùng luyện tiếng Trung:
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              <li className="flex items-start gap-3 rounded-2xl bg-white/90 border border-emerald-100 px-4 py-3">
                <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  <strong>Chia sẻ mã hoặc link kết bạn qua Zalo / Messenger</strong> để bạn bè kết nối ngay trong 1 chạm.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-white/90 border border-emerald-100 px-4 py-3">
                <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-700 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  <strong>Xem bạn mình hôm nay đã học chưa</strong> và bấm gửi lời nhắc học vui vẻ để không ai bị đứt chuỗi.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-white/90 border border-emerald-100 px-4 py-3">
                <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  <strong>Lập nhóm học 2–5 người</strong> để cùng nhau giữ chuỗi ngày học tiếng Trung đều đặn mỗi ngày.
                </span>
              </li>
            </ul>

            <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 px-4 py-3.5 flex items-start gap-3 text-sky-900">
              <Info className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              <p className="text-sm font-bold leading-relaxed">
                Tính năng này đang chờ chủ web kết nối máy chủ miễn phí. Các phần học tập khác vẫn hoạt động bình thường!
              </p>
            </div>
          </div>
        )}

        <div className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden">
          {!isEditingConfig && (
            <button
              type="button"
              onClick={() => setShowAdminConfig((prev) => !prev)}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Settings2 className="w-5 h-5 text-slate-500" />
                <span className="text-sm font-extrabold text-slate-700">
                  Dành cho quản trị viên (Cấu hình máy chủ)
                </span>
              </div>
              {adminOpen ? (
                <ChevronUp className="w-5 h-5 text-slate-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>
          )}

          {adminOpen && (
            <div className={`p-5 space-y-5 ${!isEditingConfig ? 'border-t-2 border-slate-100' : ''}`}>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 font-black text-sm flex items-center justify-center">
                      1
                    </div>
                    <h4 className="font-extrabold text-slate-900 text-sm">Tạo project miễn phí</h4>
                    <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                      Đăng nhập Supabase và tạo project Free Tier.
                    </p>
                  </div>
                  <a
                    href="https://supabase.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border-2 border-emerald-200 bg-white text-emerald-700 font-bold text-xs hover:bg-emerald-50"
                  >
                    Mở supabase.com
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 font-black text-sm flex items-center justify-center">
                      2
                    </div>
                    <h4 className="font-extrabold text-slate-900 text-sm">Chạy SQL Schema</h4>
                    <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                      Dán schema có sẵn RLS vào mục <strong>SQL Editor</strong> rồi bấm <strong>Run</strong>.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopySchema}
                      className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border-2 border-indigo-600 bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 cursor-pointer"
                    >
                      {copiedSchema ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedSchema ? 'Đã copy SQL Schema' : 'Copy SQL Schema'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyAdminSql}
                      className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-indigo-200 bg-white text-indigo-700 font-bold text-xs hover:bg-indigo-50 cursor-pointer"
                    >
                      {copiedAdminSql ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedAdminSql ? 'Đã copy lệnh Admin' : 'Copy lệnh cấp Admin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSchemaPreview((prev) => !prev)}
                      className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      {showSchemaPreview ? 'Ẩn xem trước SQL' : 'Xem trước SQL Schema'}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 font-black text-sm flex items-center justify-center">
                      3
                    </div>
                    <h4 className="font-extrabold text-slate-900 text-sm">Dán URL &amp; Anon Key</h4>
                    <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                      Vào <strong>Project Settings → API</strong> để copy Project URL và anon public key.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1.5">
                    <Shield className="w-3.5 h-3.5 shrink-0" />
                    Lưu cục bộ trên trình duyệt
                  </div>
                </div>
              </div>

              {showSchemaPreview && (
                <div className="rounded-2xl border-2 border-slate-200 bg-slate-900 text-slate-100 p-4 overflow-x-auto">
                  <pre className="text-xs font-mono leading-relaxed whitespace-pre">
                    {SUPABASE_SCHEMA_SQL}
                  </pre>
                </div>
              )}

              <form onSubmit={handleSaveConfig} className="space-y-4">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-sm font-extrabold text-slate-900">Thông tin kết nối Supabase</h4>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                      Project URL
                    </span>
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://your-project.supabase.co"
                      required
                      className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                      Anon Public Key
                    </span>
                    <input
                      type="password"
                      value={anonKeyInput}
                      onChange={(e) => setAnonKeyInput(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                      required
                      className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="submit"
                    className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 border-emerald-600 bg-emerald-500 text-white font-extrabold text-sm shadow-[0_3px_0_0_#059669] hover:bg-emerald-600 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Lưu &amp; Kết nối
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!cloudUser) {
    return (
      <div className="space-y-6 max-w-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <Users className="w-7 h-7 text-emerald-600" />
              Kết nối Bạn bè
            </h2>
            <p className="text-sm font-semibold text-slate-500 mt-1">
              Đăng nhập để tạo <strong>#tagname</strong> riêng (VD: <strong>#cua1cang</strong>), kết bạn dễ dàng và đồng bộ tiến độ.
            </p>
          </div>
          {canEditSupabaseConfig && (
            <button
              type="button"
              onClick={() => setIsEditingConfig(true)}
              aria-label="Cấu hình Supabase"
              title="Cấu hình Supabase"
              className="btn-gamified inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl border-2 border-slate-200 bg-white text-slate-600 font-bold text-xs hover:bg-slate-50"
            >
              <Settings2 className="w-4 h-4" />
              Sửa Supabase
            </button>
          )}
        </div>

        {pendingInviteCode && (
          <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 flex items-start gap-2.5">
            <UserPlus className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Bạn vừa mở lời mời kết bạn từ mã <strong>{pendingInviteCode}</strong> — đăng nhập để hoàn tất kết bạn ngay!
            </span>
          </div>
        )}

        <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 border-2 border-slate-200">
            <button
              type="button"
              onClick={() => {
                setAuthMode('signin');
                setAuthError(null);
              }}
              className={`py-2.5 rounded-xl text-sm font-extrabold transition-colors ${
                authMode === 'signin'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('signup');
                setAuthError(null);
              }}
              className={`py-2.5 rounded-xl text-sm font-extrabold transition-colors ${
                authMode === 'signup'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Đăng ký tài khoản
            </button>
          </div>

          {authError && (
            <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {authInfo && (
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700 flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{authInfo}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'signup' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Tên hiển thị
                  </span>
                  <input
                    type="text"
                    value={displayNameInput}
                    onChange={(e) => setDisplayNameInput(e.target.value)}
                    placeholder="Ví dụ: Minh Anh"
                    required
                    className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Tag name (tùy chọn)
                  </span>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                      #
                    </span>
                    <input
                      type="text"
                      value={tagNameInput}
                      onChange={(e) => setTagNameInput(normalizeTagName(e.target.value))}
                      placeholder="cua1cang"
                      maxLength={24}
                      className="w-full rounded-2xl border-2 border-slate-200 pl-7 pr-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </label>
              </div>
            )}

            <label className="block space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                Email
              </span>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="ban@example.com"
                required
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                Mật khẩu
              </span>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                minLength={6}
                required
                className="w-full rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={authLoading}
              className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border-2 border-emerald-600 bg-emerald-500 text-white font-extrabold text-sm shadow-[0_4px_0_0_#059669] hover:bg-emerald-600 disabled:opacity-60"
            >
              {authLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              {authMode === 'signup' ? 'Tạo tài khoản ngay' : 'Đăng nhập'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const myDisplayName = myProfile?.display_name || cloudUser.displayName;
  const myTag = myProfile
    ? formatProfileTag(myProfile)
    : cloudUser.tagName
      ? `#${cloudUser.tagName}`
      : cloudUser.friendCode || null;
  const myFullIdentity = myTag ? `${myDisplayName}${myTag}` : myDisplayName;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2.5">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {myDisplayName}
                </h2>
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-black">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Admin
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {myTag && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          myTag,
                          `Đã sao chép tag name ${myTag}`,
                          'my-tag'
                        )
                      }
                      className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border-2 border-emerald-300 bg-white text-emerald-700 font-black text-xs hover:bg-emerald-50 cursor-pointer"
                    >
                      <span>{myTag}</span>
                      {copiedCode === 'my-tag' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          myFullIdentity,
                          `Đã sao chép ${myFullIdentity}`,
                          'my-full'
                        )
                      }
                      className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border-2 border-teal-200 bg-teal-50 text-teal-800 font-bold text-xs hover:bg-teal-100 cursor-pointer"
                    >
                      <span>{myFullIdentity}</span>
                      {copiedCode === 'my-full' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleOpenEditIdentity}
                  className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Đổi tên &amp; Tag
                </button>
                {myTag && (
                  <button
                    type="button"
                    onClick={() => {
                      const rawTag = myTag.replace(/^#/, '');
                      const inviteUrl = `${window.location.origin}${window.location.pathname}?friend=${encodeURIComponent(rawTag)}`;
                      void handleCopyText(
                        inviteUrl,
                        'Đã sao chép link mời! Gửi qua Zalo để bạn bè kết nối 1 chạm.',
                        'invite-link'
                      );
                    }}
                    className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl border-2 border-sky-600 bg-sky-500 text-white font-extrabold text-xs shadow-[0_3px_0_0_#0284c7] hover:bg-sky-600 cursor-pointer"
                  >
                    {copiedCode === 'invite-link' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Link2 className="w-3.5 h-3.5" />
                    )}
                    <span>Sao chép link mời qua Zalo / Messenger</span>
                  </button>
                )}
              </div>
            </div>
            <p className="text-xs font-bold text-slate-500">
              {cloudUser.email} • Chia sẻ <strong>{myFullIdentity}</strong> hoặc link mời để bạn bè thêm bạn thật nhanh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isAdmin && (
              <button
                type="button"
                onClick={handleManualSync}
                disabled={isSyncing}
                className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-emerald-600 bg-emerald-500 text-white font-extrabold text-xs shadow-[0_3px_0_0_#059669] hover:bg-emerald-600 disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                Đồng bộ tiến độ ngay
              </button>
            )}
            {canEditSupabaseConfig && (
              <button
                type="button"
                onClick={() => setIsEditingConfig(true)}
                aria-label="Cấu hình Supabase"
                title="Cấu hình Supabase"
                className="btn-gamified inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl border-2 border-slate-200 bg-white text-slate-600 font-bold text-xs hover:bg-slate-50"
              >
                <Settings2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border-2 border-rose-200 bg-white text-rose-600 font-extrabold text-xs hover:bg-rose-50"
            >
              <LogOut className="w-4 h-4" />
              Đăng xuất
            </button>
          </div>
        </div>

        {editingIdentity && (
          <form
            onSubmit={handleSaveIdentity}
            className="rounded-2xl border-2 border-emerald-200 bg-white p-4 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-extrabold text-slate-600">Tên hiển thị</span>
                <input
                  type="text"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  maxLength={40}
                  required
                  className="w-full rounded-xl border-2 border-slate-200 px-3.5 py-2 text-sm font-bold text-slate-800 focus:border-emerald-500 focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-extrabold text-slate-600">Tag name (VD: cua1cang)</span>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                    #
                  </span>
                  <input
                    type="text"
                    value={editTagName}
                    onChange={(e) => setEditTagName(normalizeTagName(e.target.value))}
                    placeholder="cua1cang"
                    maxLength={24}
                    required
                    className="w-full rounded-xl border-2 border-slate-200 pl-7 pr-3.5 py-2 text-sm font-bold text-slate-800 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </label>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-500">
                3–24 ký tự (chữ thường a-z, số 0-9, dấu _). Hiển thị: <strong>{editDisplayName || 'Tên'}#{editTagName || 'tag'}</strong>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingIdentity(false)}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-extrabold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={savingIdentity}
                  className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold border-b-2 border-emerald-700 cursor-pointer disabled:opacity-60"
                >
                  {savingIdentity && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Lưu thay đổi
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border-2 border-white bg-white/90 px-4 py-3 shadow-xs">
            <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-500" />
              Chuỗi hiện tại
            </div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              {progress.streakDays} ngày
            </div>
          </div>

          <div className="rounded-2xl border-2 border-white bg-white/90 px-4 py-3 shadow-xs">
            <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Từ đã nhớ
            </div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              {progress.masteredWordIds.length} / {vocabularies.length}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-white bg-white/90 px-4 py-3 shadow-xs">
            <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-indigo-600" />
              Nhập vai hoàn thành
            </div>
            <div className="text-xl font-black text-slate-900 mt-0.5">
              {progress.completedRoleplayIds.length} bài
            </div>
          </div>

          <div className="rounded-2xl border-2 border-white bg-white/90 px-4 py-3 shadow-xs">
            <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              Hôm nay
            </div>
            <div className="text-sm font-black text-emerald-700 mt-1.5">
              {progress.lastCheckInDate === todayKey ? 'Đã điểm danh' : 'Chưa điểm danh'}
            </div>
          </div>
        </div>
      </div>

      {todayNudges.length > 0 && (
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
            <Bell className="w-5 h-5 text-amber-600" />
            Bạn có {todayNudges.length} lời nhắc học hôm nay!
          </div>
          <div className="space-y-1.5">
            {todayNudges.slice(0, 4).map((nudge) => (
              <div
                key={nudge.id}
                className="rounded-xl bg-white/85 border border-amber-200 px-3.5 py-2 text-sm font-semibold text-amber-950 flex flex-wrap items-center justify-between gap-2"
              >
                <span>
                  <strong className="font-extrabold">
                    {nudge.sender?.display_name || 'Bạn học'}:
                  </strong>{' '}
                  {nudge.message}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-600">
                    {new Date(nudge.created_at).toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDismissNudge(nudge.id)}
                    className="px-2 py-0.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-[11px] font-extrabold cursor-pointer"
                  >
                    Đã xem
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {syncError && (
        <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{syncError}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('friends')}
          className={`btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 font-extrabold text-sm ${
            subTab === 'friends'
              ? 'border-emerald-600 bg-emerald-500 text-white shadow-[0_3px_0_0_#059669]'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <UserPlus className="w-4 h-4" />
          Bạn bè ({friends.length})
        </button>

        <button
          type="button"
          onClick={() => setSubTab('squads')}
          className={`btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 font-extrabold text-sm ${
            subTab === 'squads'
              ? 'border-indigo-600 bg-indigo-600 text-white shadow-[0_3px_0_0_#3730a3]'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4" />
          Nhóm học ({squads.length})
        </button>
      </div>

      {subTab === 'friends' ? (
        <div className="space-y-5">
          {pendingInviteCode && (
            <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-3.5 text-sm font-bold text-emerald-900 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Bạn vừa mở lời mời kết bạn từ mã <strong>{pendingInviteCode}</strong> — bấm Kết bạn để hoàn tất!
                </span>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSearchFriend}
            className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={friendCodeInput}
              onChange={(e) => {
                setFriendCodeInput(e.target.value);
                if (pendingInviteCode) {
                  setPendingInviteCode(null);
                }
                if (searchResult) {
                  setSearchResult(null);
                }
                if (searchError) {
                  setSearchError(null);
                }
              }}
              placeholder="Nhập Tên#tagname hoặc #tagname (VD: Hải#cua1cang hoặc #cua1cang)"
              className="flex-1 rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                disabled={searchingFriend || !friendCodeInput.trim()}
                className="btn-gamified flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-sky-600 bg-sky-500 text-white font-extrabold text-sm shadow-[0_3px_0_0_#0284c7] hover:bg-sky-600 disabled:opacity-60 cursor-pointer"
              >
                {searchingFriend ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                Tìm kiếm
              </button>
              <button
                type="button"
                onClick={() => void handleAddFriend()}
                disabled={addingFriend || !friendCodeInput.trim()}
                className="btn-gamified flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl border-2 border-emerald-600 bg-emerald-500 text-white font-extrabold text-sm shadow-[0_3px_0_0_#059669] hover:bg-emerald-600 disabled:opacity-60 cursor-pointer"
              >
                {addingFriend ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UserPlus className="w-4 h-4" />
                )}
                Kết bạn
              </button>
            </div>
          </form>

          {searchError && (
            <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800 flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                <span>{searchError}</span>
              </div>
              <button
                type="button"
                onClick={() => setSearchError(null)}
                aria-label="Đóng thông báo tìm kiếm"
                className="p-1 rounded-lg text-amber-600 hover:bg-amber-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {searchResult && (() => {
            const target = searchResult.profile;
            const targetTag = formatProfileTag(target);
            const targetStudiedToday = target.last_check_in_date === todayKey;
            return (
              <div className="rounded-2xl border-2 border-sky-300 bg-sky-50/70 p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 border border-sky-200 text-[11px] font-black uppercase">
                        <Search className="w-3 h-3" />
                        Kết quả tìm kiếm
                      </span>
                      {targetStudiedToday ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-extrabold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Hôm nay đã học
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-amber-100 text-amber-800 text-xs font-extrabold">
                          <Clock className="w-3.5 h-3.5" />
                          Hôm nay chưa học
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {target.display_name}
                    </h3>
                    <p className="text-xs font-black text-sky-700">{targetTag}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {searchResult.isSelf ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-extrabold">
                        Đây là tài khoản của bạn
                      </span>
                    ) : searchResult.isAlreadyFriend ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                        <CheckCircle2 className="w-4 h-4" />
                        Đã là bạn bè
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void handleAddFriend(targetTag)}
                        disabled={addingFriend}
                        className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border-2 border-emerald-600 bg-emerald-500 text-white text-xs font-extrabold shadow-[0_3px_0_0_#059669] hover:bg-emerald-600 disabled:opacity-60 cursor-pointer"
                      >
                        {addingFriend ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <UserPlus className="w-4 h-4" />
                        )}
                        Xác nhận kết bạn
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSearchResult(null)}
                      aria-label="Đóng kết quả tìm kiếm"
                      className="p-2 rounded-xl border-2 border-sky-200 bg-white text-slate-500 hover:text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-white border border-sky-100 px-3 py-2">
                    <div className="text-[11px] font-bold text-slate-500">Chuỗi</div>
                    <div className="text-sm font-black text-amber-600 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      {target.streak_days} ngày
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-sky-100 px-3 py-2">
                    <div className="text-[11px] font-bold text-slate-500">Đã nhớ</div>
                    <div className="text-sm font-black text-emerald-700">
                      {target.mastered_count} từ
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-sky-100 px-3 py-2">
                    <div className="text-[11px] font-bold text-slate-500">Nhập vai</div>
                    <div className="text-sm font-black text-indigo-700">
                      {target.roleplay_count} bài
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {friends.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
              <Users className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-extrabold text-slate-700">Chưa có bạn bè nào</p>
              <p className="text-sm font-semibold text-slate-500">
                Nhập <strong>Tên#tagname</strong>, <strong>#tagname</strong> hoặc mã <strong>#HZ-XXXX</strong> của bạn bè để cùng theo dõi chuỗi học mỗi ngày!
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {friends.map((friend) => {
                const studiedToday = friend.last_check_in_date === todayKey;
                return (
                  <div
                    key={friend.id}
                    className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
                          {friend.display_name}
                        </h3>
                        <p className="text-xs font-black text-emerald-700 mt-0.5">
                          {formatProfileTag(friend)}
                        </p>
                        <div className="mt-1.5">
                          {studiedToday ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-extrabold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Hôm nay đã học
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800 text-xs font-extrabold">
                              <Clock className="w-3.5 h-3.5" />
                              Hôm nay chưa học
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setConfirmRemoveFriendId(friend.id)}
                        disabled={removingFriendId === friend.id}
                        title="Hủy kết bạn"
                        aria-label={`Hủy kết bạn với ${friend.display_name}`}
                        className="p-2 rounded-xl border-2 border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        {removingFriendId === friend.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {confirmRemoveFriendId === friend.id && (
                      <div className="rounded-xl border-2 border-rose-200 bg-rose-50 p-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-rose-800">
                          Hủy kết bạn với {friend.display_name}?
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveFriendId(null)}
                            disabled={removingFriendId === friend.id}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                          >
                            Hủy
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleRemoveFriend(friend)}
                            disabled={removingFriendId === friend.id}
                            className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-extrabold hover:bg-rose-600 disabled:opacity-60 cursor-pointer"
                          >
                            {removingFriendId === friend.id ? 'Đang xóa...' : 'Xác nhận'}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                        <div className="text-[11px] font-bold text-slate-500">Chuỗi</div>
                        <div className="text-sm font-black text-amber-600 flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5" />
                          {friend.streak_days} ngày
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                        <div className="text-[11px] font-bold text-slate-500">Đã nhớ</div>
                        <div className="text-sm font-black text-emerald-700">
                          {friend.mastered_count} từ
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                        <div className="text-[11px] font-bold text-slate-500">Nhập vai</div>
                        <div className="text-sm font-black text-indigo-700">
                          {friend.roleplay_count} bài
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleNudgeFriend(friend)}
                      disabled={nudgingFriendId === friend.id}
                      className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-amber-500 bg-amber-400 text-amber-950 font-extrabold text-sm shadow-[0_3px_0_0_#d97706] hover:bg-amber-300 disabled:opacity-60"
                    >
                      {nudgingFriendId === friend.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Bell className="w-4 h-4" />
                      )}
                      Nhắc bạn học
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <form
              onSubmit={handleCreateSquad}
              className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2 text-sm">
                <Plus className="w-4 h-4 text-indigo-600" />
                Tạo Nhóm học mới (2–5 người)
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSquadName}
                  onChange={(e) => setNewSquadName(e.target.value)}
                  placeholder="Tên nhóm (VD: Team HSK3)"
                  className="flex-1 rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={creatingSquad || !newSquadName.trim()}
                  className="btn-gamified px-4 py-2 rounded-2xl border-2 border-indigo-600 bg-indigo-600 text-white font-extrabold text-sm shadow-[0_3px_0_0_#3730a3] hover:bg-indigo-500 disabled:opacity-60"
                >
                  {creatingSquad ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Tạo'}
                </button>
              </div>
            </form>

            <form
              onSubmit={handleJoinSquad}
              className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-emerald-600" />
                Tham gia bằng mã mời
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value)}
                  placeholder="Mã mời (VD: SQ-8K2P9)"
                  className="flex-1 rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-bold text-slate-800 uppercase focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={joiningSquad || !joinCodeInput.trim()}
                  className="btn-gamified px-4 py-2 rounded-2xl border-2 border-emerald-600 bg-emerald-500 text-white font-extrabold text-sm shadow-[0_3px_0_0_#059669] hover:bg-emerald-600 disabled:opacity-60"
                >
                  {joiningSquad ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Vào nhóm'}
                </button>
              </div>
            </form>
          </div>

          {squads.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
              <Users className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-extrabold text-slate-700">Bạn chưa tham gia Nhóm học nào</p>
              <p className="text-sm font-semibold text-slate-500">
                Tạo một Nhóm học 2–5 người hoặc nhập mã mời để giữ chuỗi học chung mỗi ngày.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {squads.map((squad) => {
                const totalMembers = squad.members.length;
                const studiedCount = squad.members.filter(
                  (member) => member.last_check_in_date === todayKey
                ).length;
                const sharedMinStreak =
                  totalMembers > 0
                    ? Math.min(...squad.members.map((member) => member.streak_days))
                    : 0;
                const completionPct =
                  totalMembers > 0 ? Math.round((studiedCount / totalMembers) * 100) : 0;

                return (
                  <div
                    key={squad.id}
                    className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-extrabold text-slate-900">{squad.name}</h3>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText(
                                squad.invite_code,
                                `Đã copy mã mời nhóm ${squad.invite_code}`,
                                squad.id
                              )
                            }
                            className="btn-gamified inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border-2 border-indigo-200 bg-indigo-50 text-indigo-700 font-black text-xs hover:bg-indigo-100"
                          >
                            <span>{squad.invite_code}</span>
                            {copiedCode === squad.id ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <span className="text-xs font-extrabold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-xl">
                            {totalMembers}/5 thành viên
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-500">
                          {studiedCount}/{totalMembers} thành viên đã học hôm nay
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-amber-200 bg-amber-50 text-amber-800 text-xs font-extrabold">
                          <Flame className="w-4 h-4 text-amber-500" />
                          Chuỗi chung: {sharedMinStreak} ngày
                        </div>
                        <button
                          type="button"
                          onClick={() => setConfirmLeaveSquadId(squad.id)}
                          disabled={leavingSquadId === squad.id}
                          className="btn-gamified px-3 py-1.5 rounded-xl border-2 border-slate-200 bg-white text-slate-500 hover:text-rose-600 hover:border-rose-200 font-bold text-xs cursor-pointer"
                        >
                          {leavingSquadId === squad.id ? 'Đang rời...' : 'Rời nhóm'}
                        </button>
                      </div>
                    </div>

                    {confirmLeaveSquadId === squad.id && (
                      <div className="rounded-xl border-2 border-rose-200 bg-rose-50 p-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-rose-800">
                          Bạn chắc chắn muốn rời nhóm &quot;{squad.name}&quot;?
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmLeaveSquadId(null)}
                            disabled={leavingSquadId === squad.id}
                            className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                          >
                            Hủy
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleLeaveSquad(squad)}
                            disabled={leavingSquadId === squad.id}
                            className="px-3 py-1 rounded-lg bg-rose-500 text-white text-xs font-extrabold hover:bg-rose-600 disabled:opacity-60 cursor-pointer"
                          >
                            {leavingSquadId === squad.id ? 'Đang rời...' : 'Xác nhận rời'}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300"
                          style={{ width: `${completionPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {squad.members.map((member) => {
                        const memberStudiedToday = member.last_check_in_date === todayKey;
                        const isMe = member.id === cloudUser.id;
                        return (
                          <div
                            key={member.id}
                            className={`rounded-2xl border-2 px-3.5 py-3 flex items-center justify-between gap-2 ${
                              memberStudiedToday
                                ? 'border-emerald-200 bg-emerald-50/50'
                                : 'border-slate-200 bg-slate-50/60'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-extrabold text-sm text-slate-900 truncate">
                                {member.display_name}
                                {isMe ? ' (Bạn)' : ''}
                              </div>
                              <div className="text-[11px] font-black text-emerald-700 truncate">
                                {formatProfileTag(member)}
                              </div>
                              <div className="text-xs font-bold text-slate-500 flex items-center gap-1 mt-0.5">
                                <Flame className="w-3.5 h-3.5 text-amber-500" />
                                {member.streak_days} ngày
                              </div>
                            </div>
                            {memberStudiedToday ? (
                              <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-emerald-100 text-emerald-700 text-[11px] font-extrabold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Đã học
                              </span>
                            ) : (
                              <span className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-slate-200 text-slate-600 text-[11px] font-extrabold">
                                <Clock className="w-3.5 h-3.5" />
                                Chưa học
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
