import React, { useEffect, useState } from 'react';
import {
  Cloud,
  CloudUpload,
  CloudDownload,
  LogIn,
  LogOut,
  UserPlus,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  Database,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Settings2,
  Info,
  ShieldCheck,
  Pencil,
  FolderKanban,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  ADMIN_GRANT_SQL_TEMPLATE,
  formatProfileTag,
  normalizeTagName,
  SUPABASE_SCHEMA_SQL,
} from '../../services/socialService';

export const CloudAuthModal: React.FC = () => {
  const {
    authModalOpen,
    closeAuthModal,
    setActiveTab,
    setAdminPreviewLearnerMode,
    isCloudConfigured,
    settings,
    updateSettings,
    cloudUser,
    mySocialProfile,
    isAdmin,
    cloudSyncStatus,
    lastCloudSyncAt,
    cloudError,
    signInCloud,
    signUpCloud,
    signOutCloud,
    syncToCloudNow,
    pullFromCloudNow,
    updateMyProfileIdentity,
  } = useApp();

  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [tagNameInput, setTagNameInput] = useState('');
  const [editingIdentity, setEditingIdentity] = useState(false);
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editTagName, setEditTagName] = useState('');
  const [savingIdentity, setSavingIdentity] = useState(false);
  const [supabaseUrlInput, setSupabaseUrlInput] = useState(settings.supabaseUrl);
  const [supabaseKeyInput, setSupabaseKeyInput] = useState(settings.supabaseAnonKey);
  const [showConfigForm, setShowConfigForm] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [localInfo, setLocalInfo] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);
  const [copiedAdminSql, setCopiedAdminSql] = useState(false);
  const [copiedMyTag, setCopiedMyTag] = useState(false);

  useEffect(() => {
    setLocalError(null);
    setLocalInfo(null);
  }, [authModalOpen]);

  useEffect(() => {
    setEditingIdentity(false);
    setPassword('');
    setShowConfigForm(false);
  }, [authModalOpen, cloudUser?.id]);

  useEffect(() => {
    if (showConfigForm) {
      setSupabaseUrlInput(settings.supabaseUrl);
      setSupabaseKeyInput(settings.supabaseAnonKey);
    }
  }, [showConfigForm, settings.supabaseUrl, settings.supabaseAnonKey]);

  const hasEnvSupabaseConfig = Boolean(
    typeof import.meta.env.VITE_SUPABASE_URL === 'string' &&
      import.meta.env.VITE_SUPABASE_URL.trim() &&
      typeof import.meta.env.VITE_SUPABASE_ANON_KEY === 'string' &&
      import.meta.env.VITE_SUPABASE_ANON_KEY.trim(),
  );
  const canEditSupabaseConfig = !hasEnvSupabaseConfig || isAdmin;

  if (!authModalOpen) {
    return null;
  }

  const handleSaveSupabaseConfig = (event: React.FormEvent) => {
    event.preventDefault();
    const url = supabaseUrlInput.trim();
    const key = supabaseKeyInput.trim();
    if (!url || !key) {
      setLocalError('Vui lòng nhập đầy đủ Project URL và Anon Public Key.');
      return;
    }
    updateSettings({ supabaseUrl: url, supabaseAnonKey: key });
    setShowConfigForm(false);
    setLocalError(null);
    setLocalInfo('Đã lưu cấu hình Supabase! Giờ bạn có thể đăng nhập ngay.');
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      setLocalError('Không thể copy tự động. Bạn có thể mở file supabase/schema.sql.');
    }
  };

  const handleCopyAdminSql = async () => {
    try {
      await navigator.clipboard.writeText(ADMIN_GRANT_SQL_TEMPLATE);
      setCopiedAdminSql(true);
      window.setTimeout(() => setCopiedAdminSql(false), 2000);
    } catch {
      setLocalError('Không thể copy tự động câu lệnh cấp quyền Admin.');
    }
  };

  const handleOpenEditIdentity = () => {
    setEditDisplayName(mySocialProfile?.display_name || cloudUser?.displayName || '');
    setEditTagName(
      mySocialProfile?.tag_name ||
        cloudUser?.tagName ||
        (mySocialProfile?.friend_code ?? cloudUser?.friendCode ?? '')
          .replace(/^#/, '')
          .toLowerCase()
          .replace(/[^a-z0-9_]/g, '_'),
    );
    setLocalError(null);
    setLocalInfo(null);
    setEditingIdentity(true);
  };

  const handleSaveIdentity = async (event: React.FormEvent) => {
    event.preventDefault();
    setLocalError(null);
    setLocalInfo(null);
    setSavingIdentity(true);
    try {
      await updateMyProfileIdentity(editDisplayName, editTagName);
      setEditingIdentity(false);
      setLocalInfo('Đã cập nhật tên hiển thị và tag name thành công!');
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Không thể cập nhật thông tin.');
    } finally {
      setSavingIdentity(false);
    }
  };

  const handleCopyTag = async (tagText: string) => {
    try {
      await navigator.clipboard.writeText(tagText);
      setCopiedMyTag(true);
      window.setTimeout(() => setCopiedMyTag(false), 1800);
    } catch {
      setLocalError('Không thể copy tự động.');
    }
  };

  const handleAuthSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLocalError(null);
    setLocalInfo(null);

    if (!email.trim() || !password.trim()) {
      setLocalError('Vui lòng nhập email và mật khẩu.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Mật khẩu cần tối thiểu 6 ký tự.');
      return;
    }

    setSubmitting(true);
    try {
      if (authTab === 'login') {
        const result = await signInCloud(email.trim(), password);
        if (result?.adminCheckFailed) {
          setLocalInfo(
            'Đã đăng nhập, nhưng chưa xác minh được quyền quản trị viên — vui lòng thử tải lại.',
          );
        } else if (result?.isAdmin) {
          setLocalInfo('Đăng nhập bảng điều khiển Admin thành công!');
        } else {
          setLocalInfo('Đăng nhập và đồng bộ thành công!');
        }
      } else {
        const res = await signUpCloud(
          email.trim(),
          password,
          displayName.trim(),
          tagNameInput.trim() || undefined,
        );
        if (res.needsEmailConfirm) {
          setLocalInfo(
            'Đã tạo tài khoản! Vui lòng mở email để xác nhận rồi quay lại đăng nhập.',
          );
          setAuthTab('login');
        } else {
          setLocalInfo('Đăng ký và lưu tiến độ lên đám mây thành công!');
        }
        setTagNameInput('');
      }
      setPassword('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Xác thực thất bại.';
      setLocalError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const displayTag = mySocialProfile
    ? formatProfileTag(mySocialProfile)
    : cloudUser?.tagName
      ? `#${cloudUser.tagName}`
      : cloudUser?.friendCode || null;

  const formattedSyncTime = lastCloudSyncAt
    ? new Date(lastCloudSyncAt).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 border-2 border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
              <Cloud className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Tài khoản &amp; Đồng bộ 2 thiết bị
              </h2>
              <p className="text-xs font-semibold text-slate-500">
                Mọi người (kể cả chưa đăng nhập) đều có sẵn tài liệu Admin. Đăng nhập chỉ để lưu tiến độ và kết bạn qua #tagname.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {(localError || cloudError) && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-700 text-xs font-bold">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{localError || cloudError}</span>
          </div>
        )}

        {localInfo && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-700 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{localInfo}</span>
          </div>
        )}

        {!isCloudConfigured || (showConfigForm && canEditSupabaseConfig) ? (
          <div className="space-y-4">
            {!showConfigForm && (
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-slate-900">
                      Đồng bộ tiến độ giữa 2 điện thoại
                    </h3>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                      Khi tính năng này được bật, bạn chỉ cần đăng nhập cùng một tài khoản trên cả 2 máy để tự động giữ nguyên chuỗi ngày, từ vựng đã học và các bài luyện tập.
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-white/90 border border-sky-200 px-3.5 py-2.5 flex items-start gap-2 text-xs font-bold text-sky-900">
                  <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>
                    Tính năng đồng bộ đám mây đang chờ chủ web kết nối máy chủ miễn phí. Tiến độ học trên máy này vẫn được tự động lưu bình thường!
                  </span>
                </div>
              </div>
            )}

            <div className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden">
              {!showConfigForm && (
                <button
                  type="button"
                  onClick={() => setShowAdminPanel((prev) => !prev)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Settings2 className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-extrabold text-slate-700">
                      Cấu hình dành cho quản trị viên
                    </span>
                  </div>
                  {showAdminPanel ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              )}

              {(showConfigForm || showAdminPanel) && (
                <form
                  onSubmit={handleSaveSupabaseConfig}
                  className={`p-4 space-y-4 ${!showConfigForm ? 'border-t border-slate-100' : ''}`}
                >
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2 text-xs text-slate-600 font-semibold">
                    <div className="flex items-center gap-2 font-extrabold text-slate-800">
                      <Database className="w-4 h-4 text-sky-600" />
                      <span>Kết nối Supabase miễn phí (chỉ cần làm 1 lần)</span>
                    </div>
                    <p>
                      1. Tạo project miễn phí tại <strong>supabase.com</strong> và chạy SQL Schema trong mục SQL Editor.
                    </p>
                    <p>
                      2. Có thể đặt sẵn biến môi trường <code>VITE_SUPABASE_URL</code> và{' '}
                      <code>VITE_SUPABASE_ANON_KEY</code> trên Vercel để mọi thiết bị tự kết nối.
                    </p>
                    <button
                      type="button"
                      onClick={handleCopySql}
                      className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 text-sky-700 font-extrabold border-2 border-sky-200 cursor-pointer"
                    >
                      {copiedSql ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSql ? 'Đã copy SQL Schema!' : 'Copy SQL Schema (có Admin & Tag name)'}</span>
                    </button>
                    <div className="pt-2 border-t border-slate-200 space-y-1.5">
                      <p className="font-extrabold text-slate-800">
                        Cấp quyền Admin (chạy 1 lần sau khi đăng ký email của bạn):
                      </p>
                      <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto">
                        {ADMIN_GRANT_SQL_TEMPLATE}
                      </pre>
                      <button
                        type="button"
                        onClick={handleCopyAdminSql}
                        className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 font-extrabold border-2 border-indigo-200 cursor-pointer"
                      >
                        {copiedAdminSql ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedAdminSql ? 'Đã copy lệnh cấp Admin!' : 'Copy lệnh cấp quyền Admin'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-600 mb-1">
                        Supabase Project URL
                      </label>
                      <input
                        type="url"
                        value={supabaseUrlInput}
                        onChange={(e) => setSupabaseUrlInput(e.target.value)}
                        placeholder="https://xxxxx.supabase.co"
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-600 mb-1">
                        Supabase Anon Public Key
                      </label>
                      <input
                        type="password"
                        value={supabaseKeyInput}
                        onChange={(e) => setSupabaseKeyInput(e.target.value)}
                        placeholder="eyJhbGciOi..."
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    {isCloudConfigured && (
                      <button
                        type="button"
                        onClick={() => setShowConfigForm(false)}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-sm cursor-pointer"
                      >
                        Hủy
                      </button>
                    )}
                    <button
                      type="submit"
                      className="btn-gamified px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
                    >
                      Lưu &amp; Tiếp tục đăng nhập
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        ) : cloudUser ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-black text-emerald-950 truncate">
                      {cloudUser.displayName}
                    </p>
                    {isAdmin && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-black">
                        <ShieldCheck className="w-3 h-3" />
                        Admin
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {displayTag && (
                      <button
                        type="button"
                        onClick={() => void handleCopyTag(`${cloudUser.displayName}${displayTag}`)}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white border border-emerald-300 text-emerald-800 text-xs font-black hover:bg-emerald-100 cursor-pointer"
                        title="Sao chép Tên#tagname để gửi bạn bè"
                      >
                        <span>{displayTag}</span>
                        {copiedMyTag ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleOpenEditIdentity}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[11px] font-extrabold cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      Đổi tên &amp; Tag
                    </button>
                  </div>
                  <p className="text-xs font-semibold text-emerald-700 truncate">{cloudUser.email}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-white border border-emerald-200 text-emerald-700 shrink-0">
                  {isAdmin ? (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Quản trị viên</span>
                    </>
                  ) : cloudSyncStatus === 'syncing' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang đồng bộ...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Tự đồng bộ</span>
                    </>
                  )}
                </span>
              </div>

              {editingIdentity && (
                <form
                  onSubmit={handleSaveIdentity}
                  className="rounded-xl bg-white border-2 border-emerald-200 p-3.5 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-extrabold text-slate-600 mb-1">
                        Tên hiển thị
                      </label>
                      <input
                        type="text"
                        value={editDisplayName}
                        onChange={(e) => setEditDisplayName(e.target.value)}
                        maxLength={40}
                        required
                        className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-extrabold text-slate-600 mb-1">
                        Tag name (VD: cua1cang)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                          #
                        </span>
                        <input
                          type="text"
                          value={editTagName}
                          onChange={(e) => setEditTagName(normalizeTagName(e.target.value))}
                          placeholder="cua1cang"
                          maxLength={24}
                          required
                          className="w-full pl-7 pr-3 py-2 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-bold"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    3–24 ký tự gồm chữ thường a-z, số 0-9 hoặc dấu gạch dưới _. Bạn bè có thể tìm qua <strong>{editDisplayName || 'Tên'}#{editTagName || 'tag'}</strong>.
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingIdentity(false)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-extrabold cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={savingIdentity}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold border-b-2 border-emerald-700 cursor-pointer disabled:opacity-60"
                    >
                      {savingIdentity && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      Lưu thay đổi
                    </button>
                  </div>
                </form>
              )}

              {!isAdmin && formattedSyncTime && (
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Lần đồng bộ gần nhất: {formattedSyncTime}</span>
                </p>
              )}
            </div>

            {isAdmin ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setAdminPreviewLearnerMode(false);
                      setActiveTab('manager');
                      closeAuthModal();
                    }}
                    className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm border-b-4 border-indigo-800 cursor-pointer"
                  >
                    <FolderKanban className="w-4 h-4" />
                    <span>Kho tài liệu mặc định</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAdminPreviewLearnerMode(false);
                      setActiveTab('accounts');
                      closeAuthModal();
                    }}
                    className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
                  >
                    <Users className="w-4 h-4" />
                    <span>Quản lý tài khoản</span>
                  </button>
                </div>
                <p className="text-xs font-semibold text-slate-500 text-center">
                  Tài khoản Admin chuyên quản lý nội dung mặc định và thành viên, không đồng bộ tiến độ cá nhân.
                </p>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={cloudSyncStatus === 'syncing'}
                    onClick={() => void syncToCloudNow()}
                    className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
                  >
                    <CloudUpload className="w-4 h-4" />
                    <span>Lưu lên mây ngay</span>
                  </button>
                  <button
                    type="button"
                    disabled={cloudSyncStatus === 'syncing'}
                    onClick={() => void pullFromCloudNow()}
                    className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
                  >
                    <CloudDownload className="w-4 h-4" />
                    <span>Tải từ mây về máy này</span>
                  </button>
                </div>

                <p className="text-xs font-semibold text-slate-500 text-center">
                  Mọi thay đổi về chuỗi ngày, từ vựng SRS, hội thoại và nhập vai sẽ tự động đồng bộ sau vài giây.
                </p>
              </>
            )}

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              {canEditSupabaseConfig ? (
                <button
                  type="button"
                  onClick={() => setShowConfigForm(true)}
                  className="text-xs font-extrabold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Đổi cấu hình Supabase
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => void signOutCloud()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-xs border border-rose-200 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setLocalError(null);
                  setLocalInfo(null);
                }}
                className={`py-2 rounded-xl text-sm font-extrabold cursor-pointer ${
                  authTab === 'login' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setLocalError(null);
                  setLocalInfo(null);
                }}
                className={`py-2 rounded-xl text-sm font-extrabold cursor-pointer ${
                  authTab === 'signup' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Đăng ký mới
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authTab === 'signup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-600 mb-1">
                      Tên hiển thị
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Ví dụ: Hải"
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-slate-600 mb-1">
                      Tag name (tùy chọn)
                    </label>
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
                        className="w-full pl-7 pr-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Mật khẩu (tối thiểu 6 ký tự)
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-sm font-semibold"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : authTab === 'login' ? (
                  <LogIn className="w-4 h-4" />
                ) : (
                  <UserPlus className="w-4 h-4" />
                )}
                <span>
                  {submitting
                    ? 'Đang xử lý...'
                    : authTab === 'login'
                      ? 'Đăng nhập & Tự động đồng bộ'
                      : 'Tạo tài khoản & Lưu lên mây'}
                </span>
              </button>
            </form>

            {canEditSupabaseConfig && (
              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowConfigForm(true)}
                  className="text-xs font-extrabold text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Sửa cấu hình Supabase
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
