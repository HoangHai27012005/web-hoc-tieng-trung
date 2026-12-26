import React, { useEffect, useMemo, useState } from 'react';
import {
  Flame,
  Layers,
  MessageSquareText,
  Gamepad2,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
  CalendarDays,
  MessageCircle,
  Compass,
  BookOpen,
  Award,
  Users,
  GraduationCap,
  Target,
  Pencil,
  Zap,
  Map as MapIcon,
  Share2,
  Download,
  X,
} from 'lucide-react';
import type { HskLevel } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  buildDynamicRoadmapTrack,
  findNextRoadmapDay,
  getTrackCompletionStats,
  resolveRoadmapLevel,
} from '../../data/hskRoadmap';
import { BADGE_DEFINITIONS } from '../../services/gamificationService';
import { getSrsStats, getWeakWords } from '../../services/srsService';
import { ScenarioIcon } from '../common/ScenarioIcon';
import { CatMascotLogo, CatPawAccent } from '../common/BrandMascots';
import { generateAchievementCardDataUrl } from '../../utils/achievementCardGenerator';

const EXAM_LEVEL_OPTIONS: { value: HskLevel; label: string }[] = [
  { value: 'HSK1', label: 'HSK 1' },
  { value: 'HSK2', label: 'HSK 2' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
];

function formatHskLabel(level: HskLevel): string {
  const match = EXAM_LEVEL_OPTIONS.find((item) => item.value === level);
  return match ? match.label : level;
}

function getDaysUntilExam(examDate: string): number | null {
  const parts = examDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return null;
  }
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / 86400000);
}

function formatViDate(examDate: string): string {
  const parts = examDate.split('-');
  if (parts.length !== 3) {
    return examDate;
  }
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function getDefaultExamDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function renderBadgeIcon(iconName: string, color: string): React.ReactNode {
  const iconStyle = { color };
  switch (iconName) {
    case 'Flame':
      return <Flame className="w-5 h-5" style={iconStyle} />;
    case 'Gamepad2':
      return <Gamepad2 className="w-5 h-5" style={iconStyle} />;
    case 'Trophy':
      return <Trophy className="w-5 h-5" style={iconStyle} />;
    case 'MessageCircle':
      return <MessageCircle className="w-5 h-5" style={iconStyle} />;
    case 'Compass':
      return <Compass className="w-5 h-5" style={iconStyle} />;
    case 'BookOpen':
      return <BookOpen className="w-5 h-5" style={iconStyle} />;
    case 'Award':
      return <Award className="w-5 h-5" style={iconStyle} />;
    case 'Layers':
      return <Layers className="w-5 h-5" style={iconStyle} />;
    case 'Sparkles':
      return <Sparkles className="w-5 h-5" style={iconStyle} />;
    case 'Zap':
      return <Zap className="w-5 h-5" style={iconStyle} />;
    default:
      return <Trophy className="w-5 h-5" style={iconStyle} />;
  }
}

function getLastFourteenDays(): { dateKey: string; dayNum: number; shortDay: string }[] {
  const days: { dateKey: string; dayNum: number; shortDay: string }[] = [];
  const labels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const today = new Date();
  for (let offset = 13; offset >= 0; offset -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    days.push({
      dateKey: `${year}-${month}-${day}`,
      dayNum: d.getDate(),
      shortDay: labels[d.getDay()],
    });
  }
  return days;
}

export const DashboardView: React.FC = () => {
  const {
    vocabularies,
    dialogues,
    roleplays,
    todayRoleplay,
    progress,
    settings,
    cloudUser,
    updateSettings,
    showNotice,
    setActiveTab,
    navigateWithContext,
    openConversation,
  } = useApp();

  const existingGoal = settings.examGoal ?? null;
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalLevel, setGoalLevel] = useState<HskLevel>(existingGoal?.targetLevel ?? 'HSK3');
  const [goalDate, setGoalDate] = useState<string>(existingGoal?.examDate ?? getDefaultExamDate());
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareCardUrl, setShareCardUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!shareModalOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShareModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shareModalOpen]);

  const handleOpenEditGoal = () => {
    setGoalLevel(existingGoal?.targetLevel ?? 'HSK3');
    setGoalDate(existingGoal?.examDate ?? getDefaultExamDate());
    setEditingGoal(true);
  };

  const handleSaveExamGoal = (event: React.FormEvent) => {
    event.preventDefault();
    if (!goalDate) {
      showNotice('Vui lòng chọn ngày thi HSK.');
      return;
    }
    updateSettings({
      examGoal: {
        targetLevel: goalLevel,
        examDate: goalDate,
      },
    });
    setEditingGoal(false);
    showNotice(`Đã lưu mục tiêu thi ${formatHskLabel(goalLevel)}!`);
  };

  const daysUntilExam = existingGoal ? getDaysUntilExam(existingGoal.examDate) : null;

  const srsStats = useMemo(() => getSrsStats(vocabularies), [vocabularies]);
  const weakWords = useMemo(
    () => getWeakWords(vocabularies, progress.missedWordIds),
    [vocabularies, progress.missedWordIds],
  );
  const lastFourteenDays = useMemo(() => getLastFourteenDays(), []);
  const checkInSet = useMemo(() => new Set(progress.checkInHistory), [progress.checkInHistory]);
  const unlockedBadgeSet = useMemo(() => new Set(progress.badges), [progress.badges]);
  const completedDialogueSet = useMemo(
    () => new Set(progress.completedDialogueIds),
    [progress.completedDialogueIds],
  );
  const isTodayRoleplayDone = todayRoleplay
    ? progress.completedRoleplayIds.includes(todayRoleplay.id)
    : false;
  const bannerCatMood: 'happy' | 'study' | 'celebrate' =
    isTodayRoleplayDone || (progress.streakDays >= 3 && srsStats.dueCount === 0)
      ? 'celebrate'
      : 'happy';

  const formatTodayVi = (): string => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}/${now.getFullYear()}`;
  };

  const handleOpenShareCard = () => {
    const url = generateAchievementCardDataUrl({
      displayName: cloudUser?.displayName || 'Bạn học Tiểu meo meo',
      streakDays: progress.streakDays,
      longestStreak: progress.longestStreak,
      rememberedCount: srsStats.rememberedCount,
      masteredCount: srsStats.masteredCount,
      totalVocab: srsStats.total,
      badgeCount: progress.badges.length,
      dateLabel: formatTodayVi(),
      theme: settings.theme,
    });
    if (!url) {
      showNotice('Không thể tạo ảnh thiệp thành tích trên trình duyệt này.');
      return;
    }
    setShareCardUrl(url);
    setShareModalOpen(true);
  };

  const handleDownloadShareCard = () => {
    if (!shareCardUrl) {
      return;
    }
    const link = document.createElement('a');
    link.href = shareCardUrl;
    link.download = `tieu-meo-meo-streak-${progress.streakDays}-ngay.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotice('Đã tải thiệp thành tích PNG!');
  };

  const handleQuickShareCard = async () => {
    if (!shareCardUrl) {
      return;
    }
    try {
      const parts = shareCardUrl.split(',');
      const binary = atob(parts[1] ?? '');
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const file = new File([bytes], `tieu-meo-meo-streak-${progress.streakDays}-ngay.png`, {
        type: 'image/png',
      });
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: 'Thành tích Tiểu meo meo',
          text: `Mình đã duy trì chuỗi ${progress.streakDays} ngày học tiếng Trung trên Tiểu meo meo!`,
          files: [file],
        });
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
    }
    handleDownloadShareCard();
  };

  const recommendedScenarios = useMemo(() => dialogues.slice(0, 6), [dialogues]);

  const activeRoadmapLevel = resolveRoadmapLevel(existingGoal?.targetLevel);
  const activeRoadmapTrack = useMemo(
    () => buildDynamicRoadmapTrack(activeRoadmapLevel, vocabularies, dialogues),
    [activeRoadmapLevel, vocabularies, dialogues],
  );
  const nextRoadmapDay = useMemo(
    () => findNextRoadmapDay(activeRoadmapTrack, progress.completedRoadmapDayIds),
    [activeRoadmapTrack, progress.completedRoadmapDayIds],
  );
  const roadmapStats = useMemo(
    () =>
      getTrackCompletionStats(
        activeRoadmapTrack,
        progress.completedRoadmapDayIds,
        progress.completedCheckpointIds,
      ),
    [activeRoadmapTrack, progress.completedRoadmapDayIds, progress.completedCheckpointIds],
  );

  const handleOpenScenario = (scenarioId: string) => {
    openConversation('dialogues', scenarioId);
  };

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white p-6 sm:p-8 border-2 border-emerald-700 shadow-sm">
        <CatPawAccent className="pointer-events-none absolute -top-3 right-6 w-20 h-20 text-white/10 rotate-12" />
        <CatPawAccent className="pointer-events-none absolute bottom-2 left-1/3 w-14 h-14 text-white/10 -rotate-12 hidden sm:block" />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 border-2 border-white/35 flex items-center justify-center shrink-0 shadow-xs backdrop-blur-xs">
                <CatMascotLogo size={52} mood={bannerCatMood} className="mascot-float" />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/25 text-xs font-extrabold uppercase tracking-wider">
                  <CatPawAccent className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                  <span>Chào mừng trở lại Tiểu meo meo</span>
                </div>
                <p className="text-xs font-bold text-emerald-100">
                  Mèo nhỏ luôn sẵn sàng đồng hành cùng bạn mỗi ngày
                </p>
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Hôm nay bạn đã sẵn sàng chinh phục tiếng Trung chưa?
            </h2>
            <p className="text-emerald-50 text-sm sm:text-base font-semibold">
              Chuỗi điểm danh hiện tại của bạn là{' '}
              <span className="font-extrabold text-amber-300">
                {progress.streakDays} ngày
              </span>
              . Luyện tập mỗi ngày với tình huống nhập vai, hội thoại thực tế và SRS để ghi nhớ bền lâu!
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openConversation('roleplay')}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold text-sm border-b-4 border-emerald-200 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                Nhập vai hôm nay
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('flashcards')}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-sm border-b-4 border-amber-600 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                Ôn SRS ngay ({srsStats.dueCount})
              </button>
              <button
                type="button"
                onClick={handleOpenShareCard}
                className="btn-gamified inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-extrabold text-sm border-2 border-white/35 cursor-pointer backdrop-blur-xs"
              >
                <Share2 className="w-4 h-4" />
                <span>Chia sẻ thành tích</span>
              </button>
            </div>
          </div>

          {todayRoleplay && (
            <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-5 border-2 border-white/25 lg:max-w-sm w-full space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-200">
                  <Gamepad2 className="w-4 h-4" />
                  Nhập vai hôm nay
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                    isTodayRoleplayDone
                      ? 'bg-emerald-300/30 text-white border border-white/30'
                      : 'bg-amber-400 text-slate-900'
                  }`}
                >
                  {isTodayRoleplayDone ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Đã hoàn thành
                    </>
                  ) : (
                    'Chưa hoàn thành'
                  )}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white shrink-0">
                  <ScenarioIcon icon={todayRoleplay.icon} className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-white leading-snug">
                    {todayRoleplay.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-100 mt-0.5 line-clamp-2">
                    {todayRoleplay.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-emerald-50 bg-black/15 rounded-xl px-3 py-2">
                <Users className="w-4 h-4 shrink-0 text-amber-300" />
                <span className="truncate">
                  {todayRoleplay.userRole} vs {todayRoleplay.partnerRole}
                </span>
              </div>

              <button
                type="button"
                onClick={() => openConversation('roleplay')}
                className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold text-sm border-b-4 border-emerald-200 cursor-pointer"
              >
                <span>{isTodayRoleplayDone ? 'Chơi lại tình huống' : 'Vào vai ngay'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 via-white to-emerald-50 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/25 border border-amber-300 text-amber-800 text-[11px] font-extrabold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>Ôn nhanh 5 phút hôm nay</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              {srsStats.dueCount > 0
                ? `Còn ${srsStats.dueCount} thẻ đến hạn · ${weakWords.length} từ hay quên`
                : weakWords.length > 0
                  ? `Đã hết thẻ đến hạn · Còn ${weakWords.length} từ hay quên nên ôn lại`
                  : 'Tuyệt vời! Bạn đã ôn hết thẻ hôm nay'}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              {!isTodayRoleplayDone && todayRoleplay
                ? `Gợi ý nhanh: Ôn SRS → làm 1 lượt nhập vai "${todayRoleplay.title}" để giữ chuỗi.`
                : 'Chọn một lối tắt bên phải để duy trì phản xạ tiếng Trung mỗi ngày.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                navigateWithContext('flashcards', {
                  flashcardQueue: srsStats.dueCount > 0 ? 'due' : weakWords.length > 0 ? 'weak' : 'all',
                })
              }
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm border-b-4 border-amber-700 cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>{srsStats.dueCount > 0 ? 'Ôn thẻ đến hạn' : 'Ôn Flashcard'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                navigateWithContext('quiz', {
                  quizMode: weakWords.length > 0 ? 'weak' : 'mixed',
                })
              }
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 font-extrabold text-xs sm:text-sm border-2 border-emerald-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{weakWords.length > 0 ? 'Quiz từ yếu' : 'Quiz nhanh'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                Mới bắt đầu từ số 0?
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-600">
                Học 21 thanh mẫu, 36 vận mẫu, thanh điệu, ghép âm & nét cơ bản trước khi vào HSK 1.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('rules')}
            className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm border-b-4 border-emerald-800 cursor-pointer shrink-0"
          >
            <span>Học Nền tảng</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-teal-200 bg-gradient-to-r from-teal-50 via-white to-emerald-50 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <MapIcon className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-extrabold">
                  Lộ trình HSK 3.0 · {activeRoadmapTrack.level}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Tiến độ: {roadmapStats.completedDays}/{roadmapStats.totalDays} ngày ({roadmapStats.percent}%)
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {nextRoadmapDay
                  ? `Hôm nay: Ngày ${nextRoadmapDay.dayNumber} — ${nextRoadmapDay.title}`
                  : activeRoadmapTrack.title}
              </h3>
              {nextRoadmapDay && (
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  {nextRoadmapDay.words.length} từ cốt lõi · {nextRoadmapDay.grammarPoints.length} cấu trúc hay thi · ~{nextRoadmapDay.estimatedMinutes} phút
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('roadmap')}
              className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm border-b-4 border-teal-800 cursor-pointer"
            >
              <span>Học tiếp lộ trình</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-rose-50 p-5 sm:p-6 shadow-xs">
        {existingGoal && !editingGoal ? (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-extrabold">
                    <Target className="w-3.5 h-3.5" />
                    Mục tiêu {formatHskLabel(existingGoal.targetLevel)}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Ngày thi: {formatViDate(existingGoal.examDate)}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  {daysUntilExam !== null && daysUntilExam > 0
                    ? `Còn ${daysUntilExam} ngày tới kỳ thi ${formatHskLabel(existingGoal.targetLevel)}`
                    : daysUntilExam === 0
                      ? 'Hôm nay là ngày thi — Chúc bạn tự tin!'
                      : `Kỳ thi ${formatHskLabel(existingGoal.targetLevel)} đã qua — Đặt mục tiêu mới nhé!`}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  Làm đề thi thử HSK 3.0 thường xuyên để quen áp lực thời gian và phản xạ nghe đọc.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleOpenEditGoal}
                className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-xs sm:text-sm border-2 border-slate-200 cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
                <span>Đổi mục tiêu</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('exam')}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs sm:text-sm border-b-4 border-rose-700 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Vào Phòng thi HSK 3.0</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSaveExamGoal} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 border-2 border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    Đặt mục tiêu ngày thi HSK
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    Chọn cấp độ và ngày dự kiến thi để đếm ngược mỗi ngày trên trang chính
                  </p>
                </div>
              </div>
              {existingGoal && (
                <button
                  type="button"
                  onClick={() => setEditingGoal(false)}
                  className="text-xs font-extrabold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Hủy
                </button>
              )}
            </div>

            <div className="flex flex-col md:flex-row md:items-end gap-3">
              <div className="flex-1 space-y-1.5">
                <span className="text-xs font-extrabold text-slate-600">Cấp độ mục tiêu</span>
                <div className="flex flex-wrap gap-1.5">
                  {EXAM_LEVEL_OPTIONS.map((option) => {
                    const selected = goalLevel === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setGoalLevel(option.value)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="space-y-1.5 sm:w-52">
                <span className="block text-xs font-extrabold text-slate-600">Ngày thi dự kiến</span>
                <input
                  type="date"
                  value={goalDate}
                  onChange={(e) => setGoalDate(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 bg-white text-sm font-bold text-slate-800 focus:border-indigo-500 focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="btn-gamified inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm border-b-4 border-indigo-800 cursor-pointer shrink-0"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Lưu mục tiêu</span>
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
            <Flame className="w-6 h-6 fill-amber-500" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Chuỗi điểm danh
            </p>
            <p className="text-2xl font-extrabold text-slate-900">
              {progress.streakDays} ngày
            </p>
            <p className="text-xs font-semibold text-amber-600">
              Kỷ lục: {progress.longestStreak} ngày
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 border-2 border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Từ cần ôn SRS
            </p>
            <p className="text-2xl font-extrabold text-slate-900">
              {srsStats.dueCount}
            </p>
            <p className="text-xs font-semibold text-emerald-600">
              Đã nhớ: {srsStats.rememberedCount} / {srsStats.total} từ
              {srsStats.masteredCount > 0 ? ` · Thuộc vững: ${srsStats.masteredCount}` : ''}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 border-2 border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
            <MessageSquareText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Hội thoại đã xong
            </p>
            <p className="text-2xl font-extrabold text-slate-900">
              {progress.completedDialogueIds.length} / {dialogues.length}
            </p>
            <p className="text-xs font-semibold text-sky-600">
              Tình huống giao tiếp thực tế
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-fuchsia-100 border-2 border-fuchsia-200 flex items-center justify-center text-fuchsia-600 shrink-0">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Nhập vai đã hoàn thành
            </p>
            <p className="text-2xl font-extrabold text-slate-900">
              {progress.completedRoleplayIds.length} / {roleplays.length}
            </p>
            <p className="text-xs font-semibold text-fuchsia-600">
              Phản xạ đối đáp hằng ngày
            </p>
          </div>
        </div>
      </section>

      {weakWords.length > 0 && (
        <section className="bg-gradient-to-r from-rose-50 via-amber-50 to-orange-50 rounded-2xl border-2 border-rose-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sổ tay Từ hay quên · Ôn nhanh 3 phút</span>
            </div>
            <h3 className="text-lg font-black text-slate-900">
              Bạn có {weakWords.length} từ cần củng cố lại ngay
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {weakWords.slice(0, 6).map((word) => (
                <span
                  key={word.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-rose-200 text-xs font-bold text-slate-700"
                >
                  <span className="font-hanzi font-black text-rose-700 text-sm">{word.hanzi}</span>
                  <span className="text-slate-500">{word.meaning}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigateWithContext('flashcards', { flashcardQueue: 'weak' })}
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm border-b-4 border-rose-700 cursor-pointer"
            >
              <span>Ôn Flashcard nhanh</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigateWithContext('quiz', { quizMode: 'weak' })}
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 font-extrabold text-sm border-2 border-rose-200 cursor-pointer"
            >
              <span>Làm Quiz từ yếu</span>
            </button>
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Hội thoại đề xuất cho bạn
            </h3>
            <p className="text-sm font-semibold text-slate-500">
              Chọn một tình huống để luyện nghe, đọc và bấm tra từ vựng trực tiếp
            </p>
          </div>
          <button
            type="button"
            onClick={() => openConversation('dialogues')}
            className="text-sm font-extrabold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 cursor-pointer"
          >
            Xem tất cả
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedScenarios.map((scenario) => {
            const isCompleted = completedDialogueSet.has(scenario.id);
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => handleOpenScenario(scenario.id)}
                className="text-left bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-400 p-5 transition-all hover:shadow-md flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                      <ScenarioIcon icon={scenario.icon} className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 text-xs font-extrabold">
                        {scenario.difficulty}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Xong
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {scenario.title}
                    </h4>
                    <p className="text-xs font-bold text-slate-500 mt-0.5">
                      {scenario.subtitle}
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {scenario.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold text-slate-500">
                  <span>{scenario.lines.length} câu hội thoại</span>
                  <span className="text-emerald-600 inline-flex items-center gap-1 font-extrabold">
                    Học ngay
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-extrabold text-slate-900">
                Lịch sử điểm danh 14 ngày
              </h3>
            </div>
            <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
              {progress.checkInHistory.length} ngày tổng cộng
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {lastFourteenDays.map((day) => {
              const checked = checkInSet.has(day.dateKey);
              return (
                <div
                  key={day.dateKey}
                  className={`rounded-xl border-2 py-2 flex flex-col items-center justify-center gap-0.5 ${
                    checked
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span className="text-[10px] font-bold opacity-80">
                    {day.shortDay}
                  </span>
                  <span className="text-xs font-extrabold">{day.dayNum}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-violet-500" />
              <h3 className="text-base font-extrabold text-slate-900">
                Huy hiệu thành tích
              </h3>
            </div>
            <span className="text-xs font-extrabold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-lg border border-violet-200">
              {progress.badges.length} / {BADGE_DEFINITIONS.length} đã mở khóa
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BADGE_DEFINITIONS.map((badge) => {
              const unlocked = unlockedBadgeSet.has(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl border-2 p-3.5 flex items-center gap-3 transition-all ${
                    unlocked
                      ? 'bg-amber-50/70 border-amber-300'
                      : 'bg-slate-50 border-slate-200 opacity-65'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 border-2 ${
                      unlocked
                        ? 'bg-white border-amber-300 shadow-xs'
                        : 'bg-slate-100 border-slate-200 grayscale'
                    }`}
                  >
                    {unlocked ? (
                      renderBadgeIcon(badge.icon, badge.color)
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-900 truncate">
                      {badge.title}
                    </p>
                    <p className="text-xs font-semibold text-slate-500 line-clamp-2">
                      {badge.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {shareModalOpen && shareCardUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Xem trước thiệp thành tích"
          onClick={() => setShareModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl border-2 border-slate-200 shadow-2xl p-5 space-y-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Thiệp thành tích Tiểu meo meo
                </h3>
                <p className="text-xs font-semibold text-slate-500">
                  Ảnh PNG sắc nét 1080×1080 — sẵn sàng lưu hoặc khoe cùng bạn bè
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                aria-label="Đóng"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-50">
              <img
                src={shareCardUrl}
                alt="Thiệp chia sẻ thành tích Tiểu meo meo"
                className="w-full h-auto block"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleDownloadShareCard}
                className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm border-b-4 border-slate-300 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Tải ảnh PNG</span>
              </button>
              <button
                type="button"
                onClick={() => void handleQuickShareCard()}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Chia sẻ nhanh</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
