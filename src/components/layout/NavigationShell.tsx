import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  LayoutDashboard,
  Map,
  Gamepad2,
  MessageSquareText,
  BookOpen,
  GraduationCap,
  Layers,
  PenTool,
  CheckCircle2,
  Headphones,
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { ActiveTab, AppTheme } from '../../types';
import { useApp } from '../../context/AppContext';

interface NavigationShellProps {
  children: React.ReactNode;
}

interface NavItem {
  id: ActiveTab;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  activeColor: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Tổng quan',
    shortLabel: 'Tổng quan',
    icon: LayoutDashboard,
    activeColor: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  },
  {
    id: 'roadmap',
    label: 'Lộ trình HSK',
    shortLabel: 'Lộ trình',
    icon: Map,
    activeColor: 'bg-teal-50 text-teal-700 border-teal-300',
  },
  {
    id: 'conversation',
    label: 'Giao tiếp',
    shortLabel: 'Giao tiếp',
    icon: MessageSquareText,
    activeColor: 'bg-sky-50 text-sky-700 border-sky-300',
  },
  {
    id: 'rules',
    label: 'Đọc & Quy tắc',
    shortLabel: 'Quy tắc',
    icon: BookOpen,
    activeColor: 'bg-lime-50 text-lime-700 border-lime-300',
  },
  {
    id: 'exam',
    label: 'Phòng thi HSK',
    shortLabel: 'Thi HSK',
    icon: GraduationCap,
    activeColor: 'bg-rose-50 text-rose-700 border-rose-300',
  },
  {
    id: 'flashcards',
    label: 'Flashcard SRS',
    shortLabel: 'SRS',
    icon: Layers,
    activeColor: 'bg-amber-50 text-amber-700 border-amber-300',
  },
  {
    id: 'writing',
    label: 'Viết & Chính tả',
    shortLabel: 'Viết',
    icon: PenTool,
    activeColor: 'bg-orange-50 text-orange-700 border-orange-300',
  },
  {
    id: 'quiz',
    label: 'Trắc nghiệm',
    shortLabel: 'Quiz',
    icon: CheckCircle2,
    activeColor: 'bg-violet-50 text-violet-700 border-violet-300',
  },
  {
    id: 'listening',
    label: 'Nghe & Điền từ',
    shortLabel: 'Nghe',
    icon: Headphones,
    activeColor: 'bg-rose-50 text-rose-700 border-rose-300',
  },
  {
    id: 'friends',
    label: 'Bạn bè & Nhóm học',
    shortLabel: 'Bạn bè',
    icon: Users,
    activeColor: 'bg-cyan-50 text-cyan-700 border-cyan-300',
  },
  {
    id: 'import',
    label: 'Nhập liệu & OCR',
    shortLabel: 'OCR',
    icon: ScanText,
    activeColor: 'bg-teal-50 text-teal-700 border-teal-300',
  },
  {
    id: 'manager',
    label: 'Quản lý nội dung',
    shortLabel: 'Quản lý',
    icon: FolderKanban,
    activeColor: 'bg-indigo-50 text-indigo-700 border-indigo-300',
  },
  {
    id: 'settings',
    label: 'Cài đặt',
    shortLabel: 'Cài đặt',
    icon: Settings,
    activeColor: 'bg-slate-100 text-slate-800 border-slate-300',
  },
];

const ADMIN_NAV_ITEMS: NavItem[] = [
  {
    id: 'manager',
    label: 'Kho tài liệu mặc định',
    shortLabel: 'Tài liệu',
    icon: FolderKanban,
    activeColor: 'bg-indigo-50 text-indigo-700 border-indigo-300',
  },
  {
    id: 'import',
    label: 'Nhập liệu & OCR',
    shortLabel: 'OCR',
    icon: ScanText,
    activeColor: 'bg-teal-50 text-teal-700 border-teal-300',
  },
  {
    id: 'accounts',
    label: 'Quản lý tài khoản',
    shortLabel: 'Tài khoản',
    icon: Users,
    activeColor: 'bg-sky-50 text-sky-700 border-sky-300',
  },
  {
    id: 'settings',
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
  const visibleNavItems = isAdminWorkspace ? ADMIN_NAV_ITEMS : NAV_ITEMS;

  const masteredCount = progress.masteredWordIds.length;
  const totalVocab = vocabularies.length;
  const isTodayRoleplayDone = todayRoleplay
    ? progress.completedRoleplayIds.includes(todayRoleplay.id)
    : false;

  const desktopNavRef = useRef<HTMLElement | null>(null);
  const desktopTabRefs = useRef<Partial<Record<ActiveTab, HTMLButtonElement | null>>>({});
  const mobileTabRefs = useRef<Partial<Record<ActiveTab, HTMLButtonElement | null>>>({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateNavScrollState = useCallback(() => {
    const el = desktopNavRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const hasOverflow = el.scrollWidth > el.clientWidth + 1;
    setCanScrollLeft(hasOverflow && el.scrollLeft > 2);
    setCanScrollRight(hasOverflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  useEffect(() => {
    const desktopBtn = desktopTabRefs.current[activeTab];
    if (desktopBtn && desktopBtn.offsetParent !== null) {
      desktopBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    const mobileBtn = mobileTabRefs.current[activeTab];
    if (mobileBtn && mobileBtn.offsetParent !== null) {
      mobileBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    const timer = window.setTimeout(updateNavScrollState, 180);
    return () => window.clearTimeout(timer);
  }, [activeTab, isAdminWorkspace, updateNavScrollState]);

  useEffect(() => {
    const el = desktopNavRef.current;
    if (!el) {
      return;
    }
    updateNavScrollState();
    const handleScroll = () => updateNavScrollState();
    el.addEventListener('scroll', handleScroll, { passive: true });
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateNavScrollState());
      resizeObserver.observe(el);
    }
    window.addEventListener('resize', updateNavScrollState);
    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateNavScrollState);
      resizeObserver?.disconnect();
    };
  }, [visibleNavItems.length, updateNavScrollState]);

  const handleScrollDesktopNav = (direction: 'left' | 'right') => {
    const el = desktopNavRef.current;
    if (!el) {
      return;
    }
    const offset = Math.max(240, Math.round(el.clientWidth * 0.6));
    el.scrollBy({ left: direction === 'left' ? -offset : offset, behavior: 'smooth' });
  };

  const handleOpenTutorial = () => {
    window.dispatchEvent(new CustomEvent('hanziquest:open-tutorial'));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col overflow-x-clip">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl border-b-2 sm:border-b-4 flex items-center justify-center text-white shadow-xs shrink-0 ${
                isAdminWorkspace
                  ? 'bg-indigo-600 border-indigo-800'
                  : 'bg-emerald-500 border-emerald-700'
              }`}
            >
              {isAdminWorkspace ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <span className="font-hanzi text-lg sm:text-xl font-bold leading-none">汉</span>
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 truncate leading-tight">
                HanziQuest
              </h1>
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
                {isAdminWorkspace ? 'Bảng điều khiển Admin' : 'Chinh phục Tiếng Trung'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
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
                  title="Số từ đã thành thạo"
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
                    className={`hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isTodayRoleplayDone
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700 hover:bg-fuchsia-100'
                    }`}
                  >
                    <Gamepad2 className="w-4 h-4 shrink-0" />
                    <span className="max-w-[160px] truncate">
                      Nhập vai: {todayRoleplay.title}
                    </span>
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleScrollDesktopNav('left')}
                aria-label="Cuộn thanh điều hướng sang trái"
                className="shrink-0 w-8 h-8 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <nav
              ref={desktopNavRef}
              aria-label="Điều hướng chính"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 scroll-smooth flex-1 min-w-0"
            >
              {visibleNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      desktopTabRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`whitespace-nowrap shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-bold border-2 transition-all cursor-pointer ${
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

            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleScrollDesktopNav('right')}
                aria-label="Cuộn thanh điều hướng sang phải"
                className="shrink-0 w-8 h-8 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {noticeToast && (
        <div className="fixed top-[116px] lg:top-[124px] right-4 sm:right-6 z-50">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500 border-2 border-emerald-600 border-b-4 text-white font-extrabold text-sm shadow-lg">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{noticeToast.label}</span>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-10">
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
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-slate-200 px-2 pt-1.5 safe-bottom"
      >
        <div className="flex items-center overflow-x-auto no-scrollbar snap-x snap-mandatory gap-1.5">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  mobileTabRefs.current[item.id] = el;
                }}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`snap-start shrink-0 flex flex-col items-center justify-center min-w-[68px] min-h-[48px] py-1.5 px-2 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? isAdminWorkspace
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                    : 'text-slate-500 hover:text-slate-800 border border-transparent'
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5 shrink-0" />
                <span className="whitespace-nowrap">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
