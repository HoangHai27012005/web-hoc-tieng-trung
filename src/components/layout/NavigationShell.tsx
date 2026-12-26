import React from 'react';
import {
  LayoutDashboard,
  Map,
  Gamepad2,
  MessageSquareText,
  BookOpen,
  GraduationCap,
  Layers,
  Users,
  ScanText,
  FolderKanban,
  Settings,
  Flame,
  BookOpenCheck,
  Cloud,
  LogIn,
  Loader2,
  ShieldCheck,
  Eye,
  ArrowLeft,
  Sun,
  Moon,
  HelpCircle,
  CheckCircle2,
  Dumbbell,
} from 'lucide-react';
import type { ActiveTab, AppTheme } from '../../types';
import { useApp } from '../../context/AppContext';
import { CatMascotLogo, CrabCornerLogo } from '../common/BrandMascots';

interface NavigationShellProps {
  children: React.ReactNode;
}

interface NavHubItem {
  id: string;
  targetTab: ActiveTab;
  matchTabs: ActiveTab[];
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  activeColor: string;
}

const LEARNER_HUB_ITEMS: NavHubItem[] = [
  {
    id: 'dashboard',
    targetTab: 'dashboard',
    matchTabs: ['dashboard'],
    label: 'Tổng quan',
    shortLabel: 'Hôm nay',
    icon: LayoutDashboard,
    activeColor: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  },
  {
    id: 'learn',
    targetTab: 'roadmap',
    matchTabs: ['roadmap', 'rules'],
    label: 'Học tập',
    shortLabel: 'Học tập',
    icon: Map,
    activeColor: 'bg-teal-50 text-teal-700 border-teal-300',
  },
  {
    id: 'conversation',
    targetTab: 'conversation',
    matchTabs: ['conversation'],
    label: 'Giao tiếp',
    shortLabel: 'Giao tiếp',
    icon: MessageSquareText,
    activeColor: 'bg-sky-50 text-sky-700 border-sky-300',
  },
  {
    id: 'practice',
    targetTab: 'flashcards',
    matchTabs: ['flashcards', 'writing', 'quiz', 'listening'],
    label: 'Luyện tập',
    shortLabel: 'Luyện',
    icon: Dumbbell,
    activeColor: 'bg-amber-50 text-amber-700 border-amber-300',
  },
  {
    id: 'exam',
    targetTab: 'exam',
    matchTabs: ['exam'],
    label: 'Phòng thi HSK',
    shortLabel: 'Thi',
    icon: GraduationCap,
    activeColor: 'bg-rose-50 text-rose-700 border-rose-300',
  },
  {
    id: 'friends',
    targetTab: 'friends',
    matchTabs: ['friends'],
    label: 'Bạn bè',
    shortLabel: 'Bạn bè',
    icon: Users,
    activeColor: 'bg-cyan-50 text-cyan-700 border-cyan-300',
  },
  {
    id: 'library',
    targetTab: 'manager',
    matchTabs: ['manager', 'import'],
    label: 'Kho của tôi',
    shortLabel: 'Kho',
    icon: Layers,
    activeColor: 'bg-indigo-50 text-indigo-700 border-indigo-300',
  },
];

const ADMIN_NAV_ITEMS: NavHubItem[] = [
  {
    id: 'manager',
    targetTab: 'manager',
    matchTabs: ['manager'],
    label: 'Kho tài liệu mặc định',
    shortLabel: 'Tài liệu',
    icon: FolderKanban,
    activeColor: 'bg-indigo-50 text-indigo-700 border-indigo-300',
  },
  {
    id: 'import',
    targetTab: 'import',
    matchTabs: ['import'],
    label: 'Nhập liệu & OCR',
    shortLabel: 'OCR',
    icon: ScanText,
    activeColor: 'bg-teal-50 text-teal-700 border-teal-300',
  },
  {
    id: 'accounts',
    targetTab: 'accounts',
    matchTabs: ['accounts'],
    label: 'Quản lý tài khoản',
    shortLabel: 'Tài khoản',
    icon: Users,
    activeColor: 'bg-sky-50 text-sky-700 border-sky-300',
  },
  {
    id: 'settings',
    targetTab: 'settings',
    matchTabs: ['settings'],
    label: 'Cài đặt hệ thống',
    shortLabel: 'Cài đặt',
    icon: Settings,
    activeColor: 'bg-slate-100 text-slate-800 border-slate-300',
  },
];

const THEME_OPTIONS: Array<{
  id: AppTheme;
  label: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'light', label: 'Sáng', title: 'Giao diện Sáng', icon: Sun },
  { id: 'reading', label: 'Đọc sách', title: 'Giao diện Đọc sách (nền giấy ấm)', icon: BookOpen },
  { id: 'dark', label: 'Tối', title: 'Giao diện Màu tối', icon: Moon },
];

export const NavigationShell: React.FC<NavigationShellProps> = ({ children }) => {
  const {
    activeTab,
    setActiveTab,
    openConversation,
    progress,
    vocabularies,
    todayRoleplay,
    noticeToast,
    cloudUser,
    isAdmin,
    adminPreviewLearnerMode,
    setAdminPreviewLearnerMode,
    enterAdminWorkspace,
    publishedContentIds,
    cloudSyncStatus,
    openAuthModal,
    settings,
    updateSettings,
  } = useApp();

  const currentThemeIndex = Math.max(
    0,
    THEME_OPTIONS.findIndex((item) => item.id === settings.theme)
  );
  const activeThemeOption = THEME_OPTIONS[currentThemeIndex];
  const ActiveThemeIcon = activeThemeOption.icon;
  const handleCycleTheme = () => {
    const nextTheme = THEME_OPTIONS[(currentThemeIndex + 1) % THEME_OPTIONS.length];
    updateSettings({ theme: nextTheme.id });
  };

  const isAdminWorkspace = isAdmin && !adminPreviewLearnerMode;
  const visibleNavItems = isAdminWorkspace ? ADMIN_NAV_ITEMS : LEARNER_HUB_ITEMS;

  const masteredCount = vocabularies.filter((w) => w.srs.repetitions >= 1).length;
  const totalVocab = vocabularies.length;
  const nowMs = Date.now();
  const dueCount = vocabularies.filter((w) => {
    const reviewMs = Date.parse(w.srs.nextReviewAt);
    return Number.isNaN(reviewMs) || reviewMs <= nowMs;
  }).length;
  const isTodayRoleplayDone = todayRoleplay
    ? progress.completedRoleplayIds.includes(todayRoleplay.id)
    : false;
  const catMood: 'happy' | 'study' | 'celebrate' =
    isTodayRoleplayDone || (progress.streakDays >= 3 && dueCount === 0)
      ? 'celebrate'
      : ['roadmap', 'exam', 'writing', 'flashcards', 'rules'].includes(activeTab)
        ? 'study'
        : 'happy';

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleOpenTutorial = () => {
    window.dispatchEvent(new CustomEvent('hanziquest:open-tutorial'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col overflow-x-clip">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab(isAdminWorkspace ? 'manager' : 'dashboard')}
            className="flex items-center gap-2.5 min-w-0 shrink-0 text-left cursor-pointer"
          >
            <div
              className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border-b-2 sm:border-b-4 flex items-center justify-center shadow-xs shrink-0 ${
                isAdminWorkspace
                  ? 'bg-indigo-600 border-indigo-800'
                  : 'bg-emerald-500 border-emerald-700'
              }`}
            >
              <CatMascotLogo
                size={34}
                mood={isAdminWorkspace ? 'study' : catMood}
                className="shrink-0"
              />
              {isAdminWorkspace && (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-indigo-900 border border-white text-white flex items-center justify-center shadow-xs">
                  <ShieldCheck className="w-2.5 h-2.5" />
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 truncate leading-tight">
                  Tiểu meo meo
                </h1>
                {isAdminWorkspace && (
                  <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-black leading-none shrink-0">
                    Admin
                  </span>
                )}
              </div>
              {isAdminWorkspace && (
                <p className="sm:hidden text-[10px] font-bold text-indigo-600 leading-none">
                  Quản trị viên
                </p>
              )}
              <p
                className={`hidden sm:block text-xs font-semibold leading-tight ${
                  isAdminWorkspace ? 'text-indigo-600' : 'text-emerald-600'
                }`}
              >
                {isAdminWorkspace ? 'Bảng điều khiển Admin' : 'Cùng mèo nhỏ chinh phục tiếng Trung'}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {isAdminWorkspace ? (
              <>
                <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-700 font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{publishedContentIds.length} mục</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAdminPreviewLearnerMode(true);
                    setActiveTab('dashboard');
                  }}
                  aria-label="Xem thử giao diện học viên"
                  title="Xem thử giao diện học viên"
                  className="btn-gamified flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-200 text-indigo-700 font-extrabold text-xs sm:text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">Xem thử học viên</span>
                </button>
              </>
            ) : (
              <>
                <div
                  className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl bg-amber-50 border-2 border-amber-200 text-amber-700 font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0"
                  title={`Chuỗi điểm danh ${progress.streakDays} ngày`}
                >
                  <Flame className="w-4 h-4 fill-amber-500 text-amber-500 shrink-0" />
                  <span>{progress.streakDays}</span>
                  <span className="hidden sm:inline">ngày</span>
                </div>

                <div
                  className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border-2 border-emerald-200 text-emerald-700 font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0"
                  title="Số từ đã nhớ trong Flashcard SRS"
                >
                  <BookOpenCheck className="w-4 h-4 shrink-0" />
                  <span>
                    {masteredCount}/{totalVocab}
                  </span>
                </div>

                {todayRoleplay && (
                  <button
                    type="button"
                    onClick={() => openConversation('roleplay')}
                    title={`Nhập vai hôm nay: ${todayRoleplay.title}`}
                    className={`hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isTodayRoleplayDone
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700 hover:bg-fuchsia-100'
                    }`}
                  >
                    <Gamepad2 className="w-4 h-4 shrink-0" />
                    <span>{isTodayRoleplayDone ? 'Đã nhập vai' : 'Nhập vai hôm nay'}</span>
                    {isTodayRoleplayDone && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                )}
              </>
            )}

            <div
              className="hidden sm:inline-flex items-center p-0.5 rounded-xl bg-slate-100 border-2 border-slate-200 shrink-0"
              role="group"
              aria-label="Chọn giao diện hiển thị"
            >
              {THEME_OPTIONS.map((option) => {
                const OptionIcon = option.icon;
                const isActive = settings.theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateSettings({ theme: option.id })}
                    aria-label={option.title}
                    aria-pressed={isActive}
                    title={option.title}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? option.id === 'reading'
                          ? 'bg-amber-100 text-amber-800 shadow-xs'
                          : option.id === 'dark'
                            ? 'bg-indigo-100 text-indigo-700 shadow-xs'
                            : 'bg-white text-emerald-700 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <OptionIcon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden xl:inline">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCycleTheme}
              aria-label={`${activeThemeOption.title} (bấm để đổi)`}
              title={`${activeThemeOption.title} (bấm để đổi)`}
              className="sm:hidden btn-gamified flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 border-2 border-slate-200 text-slate-700 hover:bg-slate-200 cursor-pointer shrink-0"
            >
              <ActiveThemeIcon className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={handleOpenTutorial}
              aria-label="Hướng dẫn sử dụng"
              title="Hướng dẫn sử dụng"
              className="btn-gamified flex items-center justify-center gap-1.5 w-9 h-9 xl:w-auto xl:px-3 xl:py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-200 text-slate-700 hover:text-emerald-700 font-extrabold text-xs sm:text-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">Hướng dẫn</span>
            </button>

            {!isAdminWorkspace && (
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                aria-label="Cài đặt"
                title="Cài đặt"
                aria-current={activeTab === 'settings' ? 'page' : undefined}
                className={`btn-gamified flex items-center justify-center w-9 h-9 rounded-xl border-2 cursor-pointer shrink-0 ${
                  activeTab === 'settings'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                }`}
              >
                <Settings className="w-4 h-4 shrink-0" />
              </button>
            )}

            <button
              type="button"
              onClick={openAuthModal}
              aria-label={cloudUser ? `Tài khoản ${cloudUser.displayName}` : 'Đăng nhập đồng bộ'}
              className={`btn-gamified flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-xl border-2 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cloudUser
                  ? 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
                  : 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
              }`}
              title={
                cloudUser
                  ? `Đang đồng bộ: ${cloudUser.displayName}${cloudUser.tagName ? ` (#${cloudUser.tagName})` : ''}`
                  : 'Đăng nhập để đồng bộ tiến độ giữa 2 thiết bị'
              }
            >
              {cloudUser ? (
                <>
                  {cloudSyncStatus === 'syncing' ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : isAdmin ? (
                    <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                  ) : (
                    <Cloud className="w-4 h-4 shrink-0" />
                  )}
                  <span className="hidden sm:inline max-w-[110px] truncate">
                    {cloudUser.displayName}
                  </span>
                  {isAdmin && cloudUser.displayName.trim().toLowerCase() !== 'admin' && (
                    <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-black leading-none">
                      Admin
                    </span>
                  )}
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">Đăng nhập</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="hidden lg:block border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center">
            <nav
              aria-label="Điều hướng chính"
              className="flex items-center gap-1.5 py-2 flex-wrap justify-center"
            >
              {visibleNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.matchTabs.includes(activeTab);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.targetTab)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`whitespace-nowrap shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[13px] font-bold border-2 transition-all cursor-pointer ${
                      isActive
                        ? `${item.activeColor} border-b-4 shadow-xs`
                        : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {noticeToast && (
        <div className="fixed top-[72px] lg:top-[124px] right-4 sm:right-6 z-50">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500 border-2 border-emerald-600 border-b-4 text-white font-extrabold text-sm shadow-lg">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{noticeToast.label}</span>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 pb-24 lg:pb-10">
        {isAdmin && adminPreviewLearnerMode && (
          <div className="mb-5 rounded-2xl bg-indigo-600 text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-sm border-b-4 border-indigo-800">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <Eye className="w-4 h-4 shrink-0" />
              <span>Bạn đang xem thử giao diện học viên</span>
            </div>
            <button
              type="button"
              onClick={enterAdminWorkspace}
              className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 text-xs font-black cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại bảng Admin</span>
            </button>
          </div>
        )}
        {children}
      </main>

      <nav
        aria-label="Điều hướng di động"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-slate-200 px-1 pt-1.5 safe-bottom"
      >
        <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${visibleNavItems.length}, minmax(0, 1fr))` }}>
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.matchTabs.includes(activeTab);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.targetTab)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[48px] py-1 px-0.5 rounded-xl text-[10px] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? isAdminWorkspace
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                    : 'text-slate-500 hover:text-slate-800 border border-transparent'
                }`}
              >
                <Icon className="w-[18px] h-[18px] mb-0.5 shrink-0" />
                <span className="truncate max-w-full leading-tight">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <CrabCornerLogo />
    </div>
  );
};
