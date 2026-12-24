import React from 'react';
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
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BADGE_DEFINITIONS } from '../../services/gamificationService';
import { getSrsStats, getWeakWords } from '../../services/srsService';
import { ScenarioIcon } from '../common/ScenarioIcon';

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
    setActiveTab,
    setSelectedScenarioId,
  } = useApp();

  const srsStats = getSrsStats(vocabularies);
  const weakWords = getWeakWords(vocabularies, progress.missedWordIds);
  const lastFourteenDays = getLastFourteenDays();
  const checkInSet = new Set(progress.checkInHistory);
  const unlockedBadgeSet = new Set(progress.badges);
  const completedDialogueSet = new Set(progress.completedDialogueIds);
  const isTodayRoleplayDone = todayRoleplay
    ? progress.completedRoleplayIds.includes(todayRoleplay.id)
    : false;

  const recommendedScenarios = dialogues.slice(0, 6);

  const handleOpenScenario = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    setActiveTab('dialogues');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white p-6 sm:p-8 border-2 border-emerald-700 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Chào mừng trở lại HanziQuest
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
                onClick={() => setActiveTab('roleplay')}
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
                onClick={() => setActiveTab('roleplay')}
                className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold text-sm border-b-4 border-emerald-200 cursor-pointer"
              >
                <span>{isTodayRoleplayDone ? 'Chơi lại tình huống' : 'Vào vai ngay'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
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
              Đã thuộc: {srsStats.masteredCount} / {srsStats.total} từ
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
              onClick={() => setActiveTab('flashcards')}
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm border-b-4 border-rose-700 cursor-pointer"
            >
              <span>Ôn Flashcard nhanh</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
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
            onClick={() => setActiveTab('dialogues')}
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
    </div>
  );
};
