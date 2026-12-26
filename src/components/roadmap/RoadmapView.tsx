import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Compass,
  Feather,
  GraduationCap,
  Layers,
  Loader2,
  Map as MapIcon,
  MessageSquareText,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Wand2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  buildDynamicRoadmapTracks,
  computeExamPacing,
  findNextRoadmapDay,
  getAllRoadmapDays,
  getTrackCompletionStats,
  resolveRoadmapLevel,
} from '../../data/hskRoadmap';
import {
  generateRoadmapDayExpansionWithGemini,
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
} from '../../services/geminiService';
import { getTodayDateKey } from '../../services/gamificationService';
import { getWeakWords } from '../../services/srsService';
import { AudioButton } from '../common/AudioButton';
import type {
  RoadmapAiExpansion,
  RoadmapDay,
  RoadmapLevelId,
  RoadmapMilestone,
} from '../../types';

const LEVEL_THEME: Record<
  RoadmapLevelId,
  { chip: string; chipActive: string; bar: string; softBg: string; border: string }
> = {
  HSK1: {
    chip: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    chipActive: 'bg-emerald-500 text-white border-emerald-700',
    bar: 'bg-emerald-500',
    softBg: 'bg-emerald-50',
    border: 'border-emerald-300',
  },
  HSK2: {
    chip: 'text-sky-700 bg-sky-50 border-sky-200',
    chipActive: 'bg-sky-500 text-white border-sky-700',
    bar: 'bg-sky-500',
    softBg: 'bg-sky-50',
    border: 'border-sky-300',
  },
  HSK3: {
    chip: 'text-amber-700 bg-amber-50 border-amber-200',
    chipActive: 'bg-amber-500 text-white border-amber-700',
    bar: 'bg-amber-500',
    softBg: 'bg-amber-50',
    border: 'border-amber-300',
  },
  HSK4: {
    chip: 'text-violet-700 bg-violet-50 border-violet-200',
    chipActive: 'bg-violet-500 text-white border-violet-700',
    bar: 'bg-violet-500',
    softBg: 'bg-violet-50',
    border: 'border-violet-300',
  },
  HSK5: {
    chip: 'text-pink-700 bg-pink-50 border-pink-200',
    chipActive: 'bg-pink-500 text-white border-pink-700',
    bar: 'bg-pink-500',
    softBg: 'bg-pink-50',
    border: 'border-pink-300',
  },
  HSK6: {
    chip: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    chipActive: 'bg-indigo-500 text-white border-indigo-700',
    bar: 'bg-indigo-500',
    softBg: 'bg-indigo-50',
    border: 'border-indigo-300',
  },
};

export const RoadmapView: React.FC = () => {
  const {
    settings,
    progress,
    vocabularies,
    dialogues,
    addVocabulariesBatch,
    setActiveTab,
    openConversation,
    completeRoadmapDay,
    completeRoadmapCheckpoint,
    markLightStudyToday,
    showNotice,
  } = useApp();

  const [selectedLevel, setSelectedLevel] = useState<RoadmapLevelId>(() =>
    resolveRoadmapLevel(settings.examGoal?.targetLevel),
  );
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);
  const [activeCheckpoint, setActiveCheckpoint] = useState<RoadmapMilestone | null>(null);
  const [lightModeOpen, setLightModeOpen] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<string, string>>({});
  const [checkpointSubmitted, setCheckpointSubmitted] = useState(false);

  const [loadingWordsDayId, setLoadingWordsDayId] = useState<string | null>(null);
  const [aiExpansions, setAiExpansions] = useState<Record<string, RoadmapAiExpansion>>({});
  const [aiLoadingDayId, setAiLoadingDayId] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const dynamicTracks = useMemo(
    () => buildDynamicRoadmapTracks(vocabularies, dialogues),
    [vocabularies, dialogues],
  );
  const track = useMemo(
    () => dynamicTracks.find((item) => item.level === selectedLevel) ?? dynamicTracks[0],
    [dynamicTracks, selectedLevel],
  );
  const theme = LEVEL_THEME[selectedLevel];
  const allDays = useMemo(() => getAllRoadmapDays(track), [track]);
  const nextDay = useMemo(
    () => findNextRoadmapDay(track, progress.completedRoadmapDayIds),
    [track, progress.completedRoadmapDayIds],
  );
  const stats = useMemo(
    () =>
      getTrackCompletionStats(
        track,
        progress.completedRoadmapDayIds,
        progress.completedCheckpointIds,
      ),
    [track, progress.completedRoadmapDayIds, progress.completedCheckpointIds],
  );
  const pacing = useMemo(
    () => computeExamPacing(track, settings.examGoal, progress.completedRoadmapDayIds),
    [track, settings.examGoal, progress.completedRoadmapDayIds],
  );

  const activeDay: RoadmapDay | null = useMemo(() => {
    if (selectedDayId) {
      const found = allDays.find((d) => d.id === selectedDayId);
      if (found) {
        return found;
      }
    }
    return nextDay;
  }, [allDays, selectedDayId, nextDay]);

  const weakWords = useMemo(
    () => getWeakWords(vocabularies, progress.missedWordIds).slice(0, 5),
    [vocabularies, progress.missedWordIds],
  );
  const todayKey = getTodayDateKey();
  const isLightDoneToday = progress.lightModeDates.includes(todayKey);

  const existingHanziSet = useMemo(() => {
    const set = new Set<string>();
    for (const v of vocabularies) {
      set.add(v.hanzi.trim());
    }
    return set;
  }, [vocabularies]);

  const handleSelectLevel = (level: RoadmapLevelId) => {
    setSelectedLevel(level);
    setSelectedDayId(null);
    setActiveCheckpoint(null);
    setCheckpointSubmitted(false);
    setCheckpointAnswers({});
    setAiError(null);
  };

  const handleAddDayWordsToSrs = async (day: RoadmapDay) => {
    setLoadingWordsDayId(day.id);
    try {
      const result = await addVocabulariesBatch(
        day.words.map((w) => ({
          id: w.id,
          hanzi: w.hanzi,
          pinyin: w.pinyin,
          meaning: w.meaning,
          partOfSpeech: w.partOfSpeech,
          hskLevel: w.hskLevel,
          category: w.category,
          audioPath: w.audioPath,
          exampleSentence: w.exampleSentence,
          examplePinyin: w.examplePinyin,
          exampleMeaning: w.exampleMeaning,
          contextNotes: w.contextNotes,
        })),
      );
      if (result.added.length === 0) {
        showNotice('Toàn bộ từ của ngày này đã có sẵn trong kho Flashcard!');
      } else {
        showNotice(`Đã thêm ${result.added.length} từ mới vào Flashcard SRS!`);
      }
    } finally {
      setLoadingWordsDayId(null);
    }
  };

  const handleOpenPractice = (day: RoadmapDay) => {
    const link = day.recommendedPractice;
    if (link.targetTab === 'conversation') {
      openConversation(link.conversationMode ?? 'roleplay', link.dialogueId ?? null);
      return;
    }
    setActiveTab(link.targetTab);
  };

  const handleAskAiExpandDay = async (day: RoadmapDay) => {
    const activeAiConfig = resolveActiveAiConfig(settings);
    if (!hasConfiguredAiKey(settings)) {
      setAiError(`Bạn chưa cấu hình ${getAiProviderLabel(activeAiConfig.provider)}. Vào mục Cài đặt để bật tính năng AI mở rộng nhé!`);
      return;
    }
    setAiLoadingDayId(day.id);
    setAiError(null);
    try {
      const expansion = await generateRoadmapDayExpansionWithGemini({
        aiConfig: activeAiConfig,
        level: selectedLevel,
        day,
      });
      setAiExpansions((prev) => ({ ...prev, [day.id]: expansion }));
      showNotice('AI đã tạo thêm ví dụ & bài tập cho ngày học này!');
    } catch (error) {
      setAiError(error instanceof Error ? error.message : 'Không thể gọi Gemini AI lúc này.');
    } finally {
      setAiLoadingDayId(null);
    }
  };

  const handleOpenCheckpoint = (milestone: RoadmapMilestone) => {
    setActiveCheckpoint(milestone);
    setCheckpointAnswers({});
    setCheckpointSubmitted(false);
    setLightModeOpen(false);
  };

  const handleSubmitCheckpoint = () => {
    if (!activeCheckpoint) {
      return;
    }
    const questions = activeCheckpoint.checkpoint.questions;
    const correctCount = questions.filter((q) => checkpointAnswers[q.id] === q.correctAnswer).length;
    const percent = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    setCheckpointSubmitted(true);
    if (percent >= activeCheckpoint.checkpoint.passPercent) {
      completeRoadmapCheckpoint(activeCheckpoint.checkpoint.id);
    }
  };

  const activeDayExpansion = activeDay ? aiExpansions[activeDay.id] : undefined;
  const activeDayDone = activeDay
    ? progress.completedRoadmapDayIds.includes(activeDay.id)
    : false;
  const activeDayAllInSrs = activeDay
    ? activeDay.words.every((w) => existingHanziSet.has(w.hanzi.trim()))
    : false;

  const lightGrammarSample = activeDay?.grammarPoints[0] ?? track.milestones[0]?.days[0]?.grammarPoints[0];

  return (
    <div className="space-y-6 pb-8">
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-extrabold uppercase tracking-wider">
                <MapIcon className="w-3.5 h-3.5" />
                Lộ trình HSK 3.0 (HSK 1 → HSK 6)
              </div>
              {track.isSyncedFromAdmin && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Đồng bộ kho Admin ({track.syncedVocabCount} từ)
                </div>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {track.title}
            </h1>
            <p className="text-sm font-semibold text-slate-500 max-w-2xl">
              {track.subtitle} · Mục tiêu chuẩn: <span className="text-slate-700 font-extrabold">{track.hsk30TargetVocab}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setLightModeOpen((prev) => !prev);
                setActiveCheckpoint(null);
              }}
              className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-extrabold border-2 cursor-pointer ${
                isLightDoneToday
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Feather className="w-4 h-4 shrink-0" />
              <span>{isLightDoneToday ? 'Đã học nhẹ hôm nay' : 'Học nhẹ hôm nay'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('exam')}
              className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold border-b-4 border-slate-950 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Phòng thi HSK</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-1">
          {dynamicTracks.map((item) => {
            const itemTheme = LEVEL_THEME[item.level];
            const itemStats = getTrackCompletionStats(
              item,
              progress.completedRoadmapDayIds,
              progress.completedCheckpointIds,
            );
            const isSelected = item.level === selectedLevel;
            return (
              <button
                key={item.level}
                type="button"
                onClick={() => handleSelectLevel(item.level)}
                className={`btn-gamified shrink-0 flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl border-2 font-extrabold text-xs sm:text-sm cursor-pointer transition-all ${
                  isSelected
                    ? `${itemTheme.chipActive} border-b-4 shadow-sm`
                    : `${itemTheme.chip} hover:brightness-95`
                }`}
              >
                <span>{item.level}</span>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-black ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-white text-slate-600'
                  }`}
                >
                  {itemStats.percent}%
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className={`md:col-span-7 rounded-2xl p-4 border-2 ${theme.border} ${theme.softBg} space-y-2.5`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                <CalendarClock className="w-4 h-4 text-slate-600" />
                <span>Nhịp học đề xuất</span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${pacing.stageColorClass}`}
              >
                Giai đoạn: {pacing.stageLabel}
              </span>
            </div>
            <p className="text-sm font-bold text-slate-800 leading-relaxed">{pacing.paceText}</p>
            {!pacing.hasGoalForTrack && (
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
              >
                <Target className="w-3.5 h-3.5" />
                <span>Đặt ngày thi ở Tổng quan để app tự chia nhịp</span>
              </button>
            )}
          </div>

          <div className="md:col-span-5 rounded-2xl p-4 border-2 border-slate-200 bg-slate-50 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
              <span>Tiến độ {track.level}</span>
              <span className="text-slate-900 font-black">{stats.percent}%</span>
            </div>
            <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-slate-200">
              <div
                className={`h-full ${theme.bar} rounded-full transition-all duration-300`}
                style={{ width: `${stats.percent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>
                Ngày học: <strong className="text-slate-800">{stats.completedDays}/{stats.totalDays}</strong>
              </span>
              <span>
                Checkpoint: <strong className="text-slate-800">{stats.completedCheckpoints}/{stats.totalCheckpoints}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {lightModeOpen && (
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50/70 border-2 border-amber-300 p-5 sm:p-6 space-y-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                <Feather className="w-4 h-4" />
                Chế độ học nhẹ cho ngày bận (~5 phút)
              </div>
              <h2 className="text-xl font-black text-slate-900">
                Giữ nhịp nhẹ nhàng, không dồn nợ bài!
              </h2>
              <p className="text-sm font-semibold text-slate-600">
                Hôm nay bạn chỉ cần lướt qua tối đa 5 từ hay quên và 1 cấu trúc cốt lõi là giữ được thói quen tốt.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightModeOpen(false)}
              className="p-2 rounded-xl text-slate-500 hover:bg-white/80 cursor-pointer"
              aria-label="Đóng chế độ học nhẹ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border-2 border-amber-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-800">
                  Từ cần ôn nhanh ({weakWords.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('flashcards')}
                  className="text-xs font-extrabold text-amber-700 hover:underline cursor-pointer"
                >
                  Mở Flashcard
                </button>
              </div>
              {weakWords.length === 0 ? (
                <p className="text-sm font-semibold text-slate-500">
                  Hiện chưa có từ yếu nào. Tuyệt vời — bạn có thể xem nhanh 1 cấu trúc bên cạnh!
                </p>
              ) : (
                <div className="space-y-2">
                  {weakWords.map((word) => (
                    <div
                      key={word.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-amber-50/60 border border-amber-100"
                    >
                      <div className="min-w-0">
                        <span className="font-hanzi text-lg font-bold text-slate-900 mr-2">
                          {word.hanzi}
                        </span>
                        <span className="text-xs font-bold text-amber-700">{word.pinyin}</span>
                        <p className="text-xs font-semibold text-slate-600 truncate">
                          {word.meaning}
                        </p>
                      </div>
                      <AudioButton text={word.hanzi} audioPath={word.audioPath} size="sm" variant="subtle" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {lightGrammarSample && (
              <div className="rounded-2xl bg-white border-2 border-amber-200 p-4 space-y-3">
                <h3 className="text-sm font-black text-slate-800">
                  1 cấu trúc gợi nhắc nhanh ({track.level})
                </h3>
                <div className="px-3 py-2 rounded-xl bg-slate-900 text-white font-hanzi text-lg font-bold">
                  {lightGrammarSample.pattern}
                </div>
                <p className="text-sm font-semibold text-slate-700">
                  {lightGrammarSample.explanationVi}
                </p>
                {lightGrammarSample.examples[0] && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hanzi text-base font-bold text-slate-900">
                        {lightGrammarSample.examples[0].hanzi}
                      </span>
                      <AudioButton text={lightGrammarSample.examples[0].hanzi} size="sm" variant="subtle" />
                    </div>
                    <p className="text-xs font-bold text-emerald-700">
                      {lightGrammarSample.examples[0].pinyin}
                    </p>
                    <p className="text-xs font-semibold text-slate-600">
                      {lightGrammarSample.examples[0].meaning}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                markLightStudyToday();
                setLightModeOpen(false);
              }}
              className="btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white font-extrabold text-sm border-b-4 border-amber-700 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isLightDoneToday ? 'Đã ghi nhận học nhẹ hôm nay' : 'Hoàn thành học nhẹ hôm nay'}</span>
            </button>
          </div>
        </div>
      )}

      {activeCheckpoint && (
        <div className="rounded-3xl bg-white border-2 border-amber-300 p-5 sm:p-6 shadow-md space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold uppercase">
                <Trophy className="w-3.5 h-3.5" />
                Kiểm tra cuối Chặng {activeCheckpoint.order}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                {activeCheckpoint.checkpoint.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                Đạt từ {activeCheckpoint.checkpoint.passPercent}% trở lên để vượt chặng này.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveCheckpoint(null)}
              className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Đóng</span>
            </button>
          </div>

          <div className="space-y-4">
            {activeCheckpoint.checkpoint.questions.map((q, idx) => {
              const selected = checkpointAnswers[q.id];
              const isCorrect = selected === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 space-y-3"
                >
                  <p className="text-sm sm:text-base font-extrabold text-slate-900">
                    Câu {idx + 1}: {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((option) => {
                      const isPicked = selected === option;
                      let optionStyle =
                        'bg-white border-slate-200 text-slate-700 hover:border-amber-400';
                      if (checkpointSubmitted) {
                        if (option === q.correctAnswer) {
                          optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                        } else if (isPicked && !isCorrect) {
                          optionStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                        }
                      } else if (isPicked) {
                        optionStyle = 'bg-amber-50 border-amber-500 text-amber-900';
                      }
                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={checkpointSubmitted}
                          onClick={() =>
                            setCheckpointAnswers((prev) => ({ ...prev, [q.id]: option }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold transition-colors cursor-pointer ${optionStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {checkpointSubmitted && (
                    <div
                      className={`text-xs sm:text-sm font-semibold rounded-xl px-3 py-2 border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-rose-50 border-rose-200 text-rose-800'
                      }`}
                    >
                      <span className="font-extrabold">
                        {isCorrect ? 'Chính xác! ' : `Chưa đúng (Đáp án: ${q.correctAnswer}). `}
                      </span>
                      {q.explanationVi}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {checkpointSubmitted ? (
              (() => {
                const total = activeCheckpoint.checkpoint.questions.length;
                const score = activeCheckpoint.checkpoint.questions.filter(
                  (q) => checkpointAnswers[q.id] === q.correctAnswer,
                ).length;
                const pct = Math.round((score / Math.max(1, total)) * 100);
                const passed = pct >= activeCheckpoint.checkpoint.passPercent;
                return (
                  <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                    <div
                      className={`px-4 py-2.5 rounded-2xl border-2 text-sm font-extrabold ${
                        passed
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : 'bg-amber-50 border-amber-300 text-amber-800'
                      }`}
                    >
                      Kết quả: {score}/{total} ({pct}%) —{' '}
                      {passed ? 'Đạt mốc vượt chặng!' : 'Cần ôn nhẹ rồi làm lại nhé!'}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckpointAnswers({});
                        setCheckpointSubmitted(false);
                      }}
                      className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Làm lại</span>
                    </button>
                  </div>
                );
              })()
            ) : (
              <button
                type="button"
                disabled={
                  Object.keys(checkpointAnswers).length <
                  activeCheckpoint.checkpoint.questions.length
                }
                onClick={handleSubmitCheckpoint}
                className="btn-gamified ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-white font-extrabold text-sm border-b-4 border-amber-700 cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>Chấm điểm Checkpoint</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-4">
          {track.milestones.map((milestone) => {
            const cpDone = progress.completedCheckpointIds.includes(milestone.checkpoint.id);
            const doneCount = milestone.days.filter((d) =>
              progress.completedRoadmapDayIds.includes(d.id),
            ).length;
            return (
              <div
                key={milestone.id}
                className="rounded-3xl bg-white border-2 border-slate-200 p-4 space-y-3 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      Chặng {milestone.order} · {doneCount}/{milestone.days.length} ngày
                    </p>
                    <h3 className="text-base font-black text-slate-900 leading-snug">
                      {milestone.title}
                    </h3>
                  </div>
                  {cpDone && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      Đạt
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {milestone.days.map((day) => {
                    const isDone = progress.completedRoadmapDayIds.includes(day.id);
                    const isSelected = activeDay?.id === day.id && !activeCheckpoint;
                    const isNext = nextDay?.id === day.id && !isDone;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => {
                          setSelectedDayId(day.id);
                          setActiveCheckpoint(null);
                          setAiError(null);
                        }}
                        className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-2xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? `${theme.border} ${theme.softBg} shadow-xs`
                            : 'border-slate-100 bg-slate-50/70 hover:bg-slate-100'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                            isDone
                              ? 'bg-emerald-500 text-white'
                              : isSelected
                                ? `${theme.bar} text-white`
                                : 'bg-white border border-slate-200 text-slate-600'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-4 h-4" /> : day.dayNumber}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-extrabold text-slate-900 truncate">
                              Ngày {day.dayNumber}: {day.title}
                            </span>
                            {isNext && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[9px] font-black shrink-0">
                                TIẾP
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] font-semibold text-slate-500 truncate">
                            {day.words.length} từ · {day.grammarPoints.length} cấu trúc · ~{day.estimatedMinutes} phút
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenCheckpoint(milestone)}
                  className={`btn-gamified w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border-2 text-xs font-extrabold cursor-pointer ${
                    cpDone
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Trophy className="w-4 h-4 shrink-0 text-amber-600" />
                    <span className="truncate">{milestone.checkpoint.title}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-8">
          {activeDay ? (
            <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-slate-100">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${theme.chip}`}
                    >
                      {track.level} · Ngày {activeDay.dayNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      ~{activeDay.estimatedMinutes} phút · {activeDay.theme}
                    </span>
                    {activeDayDone && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-xs font-extrabold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đã hoàn thành
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{activeDay.title}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => completeRoadmapDay(activeDay.id)}
                  className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-extrabold border-b-4 cursor-pointer shrink-0 ${
                    activeDayDone
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{activeDayDone ? 'Đã học xong ngày này' : 'Đánh dấu hoàn thành'}</span>
                </button>
              </div>

              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-black text-slate-900 inline-flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-600" />
                    <span>Từ vựng cốt lõi ({activeDay.words.length} từ)</span>
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={loadingWordsDayId === activeDay.id || activeDayAllInSrs}
                      onClick={() => void handleAddDayWordsToSrs(activeDay)}
                      className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-white text-xs font-extrabold border-b-2 border-amber-700 cursor-pointer disabled:opacity-60 disabled:cursor-default"
                    >
                      {loadingWordsDayId === activeDay.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Layers className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {activeDayAllInSrs ? 'Đã có trong Flashcard SRS' : 'Nạp vào Flashcard SRS'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('flashcards')}
                      className="btn-gamified inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold border border-slate-200 cursor-pointer"
                    >
                      <span>Ôn ngay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeDay.words.map((word) => {
                    const savedInSrs = existingHanziSet.has(word.hanzi.trim());
                    return (
                      <div
                        key={word.id}
                        className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-3.5 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-hanzi text-2xl font-black text-slate-900">
                                {word.hanzi}
                              </span>
                              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
                                {word.partOfSpeech}
                              </span>
                              {savedInSrs && (
                                <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                                  SRS
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-extrabold text-emerald-600">{word.pinyin}</p>
                          </div>
                          <AudioButton
                            text={word.hanzi}
                            audioPath={word.audioPath}
                            size="sm"
                            variant="subtle"
                          />
                        </div>
                        <p className="text-sm font-bold text-slate-800">{word.meaning}</p>
                        {word.exampleSentence && word.exampleSentence.trim().length > 0 && (
                          <div className="pt-1.5 border-t border-slate-200/80 space-y-0.5">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-hanzi text-xs font-bold text-slate-700">
                                {word.exampleSentence}
                              </p>
                              <AudioButton text={word.exampleSentence} size="sm" variant="subtle" />
                            </div>
                            <p className="text-[11px] font-semibold text-slate-500">
                              {word.exampleMeaning}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-base font-black text-slate-900 inline-flex items-center gap-2">
                  <Compass className="w-5 h-5 text-sky-600" />
                  <span>Cấu trúc hay thi HSK 3.0</span>
                </h3>

                {activeDay.grammarPoints.map((gp) => (
                  <div
                    key={gp.id}
                    className="rounded-2xl border-2 border-slate-200 overflow-hidden bg-white"
                  >
                    <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
                      <span className="font-hanzi text-lg font-black">{gp.pattern}</span>
                      <span className="text-xs font-bold text-slate-300">{gp.title}</span>
                    </div>

                    <div className="p-4 space-y-4">
                      <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                        {gp.explanationVi}
                      </p>

                      <div className="space-y-2">
                        {gp.examples.map((ex, exIdx) => (
                          <div
                            key={`${gp.id}-ex-${exIdx}`}
                            className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3"
                          >
                            <div className="space-y-0.5 min-w-0">
                              <p className="font-hanzi text-base font-bold text-slate-900">
                                {ex.hanzi}
                              </p>
                              <p className="text-xs font-bold text-emerald-700">{ex.pinyin}</p>
                              <p className="text-xs font-semibold text-slate-600">{ex.meaning}</p>
                            </div>
                            <AudioButton text={ex.hanzi} size="sm" variant="subtle" />
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl bg-rose-50 border-2 border-rose-200 p-3.5 flex items-start gap-2.5">
                        <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm font-semibold text-rose-900">
                          <span className="font-black">Bẫy hay mất điểm: </span>
                          {gp.examTrapVi}
                        </div>
                      </div>

                      <div className="space-y-3 pt-1">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                          Trắc nghiệm kiểm tra nhanh
                        </p>
                        {gp.quickQuiz.map((q, qIdx) => {
                          const picked = quizAnswers[q.id];
                          const isCorrect = picked === q.correctAnswer;
                          return (
                            <div
                              key={q.id}
                              className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5"
                            >
                              <p className="text-sm font-extrabold text-slate-900">
                                {qIdx + 1}. {q.prompt}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {q.options.map((option) => {
                                  let cls =
                                    'bg-white border-slate-200 text-slate-700 hover:border-sky-400';
                                  if (picked) {
                                    if (option === q.correctAnswer) {
                                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                                    } else if (option === picked) {
                                      cls = 'bg-rose-50 border-rose-400 text-rose-800';
                                    }
                                  }
                                  return (
                                    <button
                                      key={option}
                                      type="button"
                                      onClick={() =>
                                        setQuizAnswers((prev) => ({ ...prev, [q.id]: option }))
                                      }
                                      className={`text-left px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold cursor-pointer transition-colors ${cls}`}
                                    >
                                      {option}
                                    </button>
                                  );
                                })}
                              </div>
                              {picked && (
                                <p
                                  className={`text-xs font-semibold rounded-lg px-3 py-2 border ${
                                    isCorrect
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                      : 'bg-rose-50 border-rose-200 text-rose-800'
                                  }`}
                                >
                                  <strong>{isCorrect ? 'Đúng rồi! ' : 'Chưa chuẩn: '}</strong>
                                  {q.explanationVi}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 uppercase">
                      <MessageSquareText className="w-4 h-4" />
                      Thực hành gợi ý
                    </div>
                    <h4 className="text-base font-black text-slate-900">
                      {activeDay.recommendedPractice.label}
                    </h4>
                    <p className="text-xs font-semibold text-slate-600">
                      {activeDay.recommendedPractice.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenPractice(activeDay)}
                    className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mở bài luyện tập</span>
                  </button>
                </div>

                <div className="rounded-2xl bg-violet-50 border-2 border-violet-200 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-700 uppercase">
                      <Wand2 className="w-4 h-4" />
                      Mở rộng bằng Gemini AI
                    </div>
                    <h4 className="text-base font-black text-slate-900">
                      Cần thêm ví dụ & bài tập?
                    </h4>
                    <p className="text-xs font-semibold text-slate-600">
                      Bấm để AI sinh thêm câu thực tế và 2 câu trắc nghiệm sát đề HSK 3.0 cho đúng ngày này.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={aiLoadingDayId === activeDay.id}
                    onClick={() => void handleAskAiExpandDay(activeDay)}
                    className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-violet-700 cursor-pointer"
                  >
                    {aiLoadingDayId === activeDay.id ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang tạo bằng AI...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>{activeDayExpansion ? 'Tạo thêm bộ khác' : 'AI mở rộng ngày học'}</span>
                      </>
                    )}
                  </button>
                </div>
              </section>

              {aiError && (
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-3 text-xs sm:text-sm font-bold text-amber-900">
                  {aiError}
                </div>
              )}

              {activeDayExpansion && (
                <div className="rounded-2xl bg-violet-50/60 border-2 border-violet-300 p-4 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-black text-violet-900">
                    <Sparkles className="w-4 h-4 text-violet-600" />
                    <span>Gợi ý mở rộng từ Gemini AI</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-violet-950 bg-white rounded-xl p-3 border border-violet-200">
                    <strong>Mẹo thi HSK 3.0: </strong>
                    {activeDayExpansion.examTipVi}
                  </p>
                  {activeDayExpansion.extraExamples.length > 0 && (
                    <div className="space-y-2">
                      {activeDayExpansion.extraExamples.map((ex, idx) => (
                        <div
                          key={`ai-ex-${idx}`}
                          className="flex items-start justify-between gap-2 bg-white rounded-xl p-3 border border-violet-200"
                        >
                          <div>
                            <p className="font-hanzi text-base font-bold text-slate-900">
                              {ex.hanzi}
                            </p>
                            <p className="text-xs font-bold text-violet-700">{ex.pinyin}</p>
                            <p className="text-xs font-semibold text-slate-600">{ex.meaning}</p>
                          </div>
                          <AudioButton text={ex.hanzi} size="sm" variant="subtle" />
                        </div>
                      ))}
                    </div>
                  )}
                  {activeDayExpansion.extraQuiz.map((q, idx) => {
                    const picked = quizAnswers[q.id];
                    const isCorrect = picked === q.correctAnswer;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl bg-white border border-violet-200 p-3.5 space-y-2"
                      >
                        <p className="text-sm font-extrabold text-slate-900">
                          AI {idx + 1}. {q.prompt}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                              }
                              className={`text-left px-3 py-2 rounded-xl border-2 text-xs font-bold cursor-pointer ${
                                picked
                                  ? opt === q.correctAnswer
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                    : opt === picked
                                      ? 'bg-rose-50 border-rose-400 text-rose-800'
                                      : 'bg-white border-slate-200 text-slate-600'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-violet-400'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        {picked && (
                          <p className="text-xs font-semibold text-slate-700">
                            <strong>{isCorrect ? 'Đúng! ' : 'Chưa đúng: '}</strong>
                            {q.explanationVi}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
