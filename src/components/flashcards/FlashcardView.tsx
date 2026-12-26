import React, { useEffect, useMemo, useState } from 'react';
import {
  RotateCw,
  Sparkles,
  Layers,
  Clock,
  CheckCircle2,
  Eye,
  Trophy,
  RefreshCw,
  Filter,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getDueWords, getSrsStats, getWeakWords } from '../../services/srsService';
import { playChineseAudio, stopChineseAudio } from '../../services/audioService';
import { AudioButton } from '../common/AudioButton';
import { RadicalInsightPanel } from '../common/RadicalInsightPanel';
import type { HskLevel, SrsRating, VocabWord } from '../../types';

type QueueMode = 'due' | 'weak' | 'remembered' | 'all';
type LevelFilter = 'ALL' | HskLevel;
type SessionLimitOption = 20 | 30 | 50 | 'ALL';

const SESSION_LIMIT_OPTIONS: { value: SessionLimitOption; label: string }[] = [
  { value: 20, label: '20 thẻ' },
  { value: 30, label: '30 thẻ' },
  { value: 50, label: '50 thẻ' },
  { value: 'ALL', label: 'Tất cả' },
];

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK 1' },
  { value: 'HSK2', label: 'HSK 2' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
  { value: 'Custom', label: 'Tự tạo' },
];

const RATING_BUTTONS: {
  rating: SrsRating;
  label: string;
  sublabel: string;
  classes: string;
}[] = [
  {
    rating: 'again',
    label: 'Quên',
    sublabel: 'Ôn lại sớm · Đưa vào Từ hay quên',
    classes: 'bg-rose-500 hover:bg-rose-400 border-rose-700 text-white',
  },
  {
    rating: 'good',
    label: 'Nhớ',
    sublabel: 'Tăng chu kỳ ôn · Ghi nhớ vững',
    classes: 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white',
  },
];

export const FlashcardView: React.FC = () => {
  const {
    vocabularies,
    progress,
    settings,
    reviewVocabulary,
    navigationContext,
    clearNavigationContext,
  } = useApp();
  const [queueMode, setQueueMode] = useState<QueueMode>('due');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [sessionLimitChoice, setSessionLimitChoice] = useState<SessionLimitOption | 'AUTO'>('AUTO');
  const [sessionQueue, setSessionQueue] = useState<VocabWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const srsStats = useMemo(() => getSrsStats(vocabularies), [vocabularies]);
  const weakWords = useMemo(
    () => getWeakWords(vocabularies, progress.missedWordIds),
    [vocabularies, progress.missedWordIds],
  );

  const dueWords = useMemo(() => getDueWords(vocabularies), [vocabularies]);
  const rememberedWords = useMemo(
    () => vocabularies.filter((w) => w.srs.repetitions >= 1),
    [vocabularies],
  );

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const word of vocabularies) {
      if (word.category && (levelFilter === 'ALL' || word.hskLevel === levelFilter)) {
        unique.add(word.category);
      }
    }
    return Array.from(unique).sort();
  }, [vocabularies, levelFilter]);

  useEffect(() => {
    if (categoryFilter !== 'ALL' && !categories.includes(categoryFilter)) {
      setCategoryFilter('ALL');
    }
  }, [categories, categoryFilter]);

  const levelCounts = useMemo(() => {
    const base =
      queueMode === 'due'
        ? dueWords
        : queueMode === 'weak'
          ? weakWords
          : queueMode === 'remembered'
            ? rememberedWords
            : vocabularies;
    const counts: Record<LevelFilter, number> = {
      ALL: base.length,
      HSK1: 0,
      HSK2: 0,
      HSK3: 0,
      HSK4: 0,
      HSK5: 0,
      HSK6: 0,
      Custom: 0,
    };
    for (const word of base) {
      counts[word.hskLevel] = (counts[word.hskLevel] ?? 0) + 1;
    }
    return counts;
  }, [vocabularies, dueWords, queueMode, weakWords]);

  const filteredPool = useMemo(() => {
    const base =
      queueMode === 'due'
        ? dueWords
        : queueMode === 'weak'
          ? weakWords
          : queueMode === 'remembered'
            ? rememberedWords
            : vocabularies;
    const filtered = base.filter((word) => {
      const matchesLevel = levelFilter === 'ALL' || word.hskLevel === levelFilter;
      const matchesCategory = categoryFilter === 'ALL' || word.category === categoryFilter;
      return matchesLevel && matchesCategory;
    });
    return queueMode === 'weak' ? filtered.slice(0, 10) : filtered;
  }, [vocabularies, dueWords, queueMode, weakWords, rememberedWords, levelFilter, categoryFilter]);

  const effectiveSessionLimit: SessionLimitOption =
    sessionLimitChoice === 'AUTO'
      ? filteredPool.length > 50
        ? 30
        : 'ALL'
      : sessionLimitChoice;

  const limitedPool = useMemo(() => {
    if (effectiveSessionLimit === 'ALL') {
      return filteredPool;
    }
    return filteredPool.slice(0, effectiveSessionLimit);
  }, [filteredPool, effectiveSessionLimit]);

  useEffect(() => {
    setSessionQueue(limitedPool);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setReviewedCount(0);
    setSessionComplete(false);
  }, [queueMode, levelFilter, categoryFilter, effectiveSessionLimit, sessionKey]);

  useEffect(() => {
    if (sessionQueue.length === 0) {
      if (!sessionComplete && limitedPool.length > 0) {
        setSessionQueue(limitedPool);
        setCurrentIndex(0);
        setIsFlipped(false);
        setShowHint(false);
      }
      return;
    }

    const vocabMap = new Map<string, VocabWord>();
    for (const word of vocabularies) {
      vocabMap.set(word.id, word);
    }

    const kept: VocabWord[] = [];
    let changed = false;
    for (const item of sessionQueue) {
      const latest = vocabMap.get(item.id);
      if (!latest) {
        changed = true;
        continue;
      }
      if (latest !== item) {
        changed = true;
      }
      kept.push(latest);
    }

    if (kept.length === 0 || kept.length < sessionQueue.length / 2) {
      setSessionQueue(limitedPool);
      setCurrentIndex(0);
      setIsFlipped(false);
      setShowHint(false);
      setReviewedCount(0);
      setSessionComplete(false);
      return;
    }

    if (!changed) {
      return;
    }

    setSessionQueue(kept);
    if (kept.length !== sessionQueue.length) {
      setCurrentIndex((prevIdx) => Math.min(prevIdx, kept.length - 1));
    }
  }, [vocabularies, limitedPool]);

  const currentCard = sessionQueue[currentIndex] ?? null;

  useEffect(() => {
    if (!navigationContext) {
      return;
    }
    if (navigationContext.flashcardQueue) {
      setQueueMode(navigationContext.flashcardQueue);
      setLevelFilter('ALL');
      setCategoryFilter('ALL');
      clearNavigationContext();
      return;
    }
    if (navigationContext.focusWordId) {
      const target = vocabularies.find((w) => w.id === navigationContext.focusWordId);
      if (target) {
        setQueueMode('all');
        setLevelFilter('ALL');
        setCategoryFilter('ALL');
        setSessionQueue([target, ...vocabularies.filter((w) => w.id !== target.id)]);
        setCurrentIndex(0);
        setIsFlipped(false);
        setShowHint(false);
        setSessionComplete(false);
      }
      clearNavigationContext();
    }
  }, [navigationContext, vocabularies, clearNavigationContext]);

  useEffect(() => {
    if (!settings.autoPlayAudio || !currentCard || sessionComplete) {
      return;
    }
    void playChineseAudio({
      text: currentCard.hanzi,
      audioPath: currentCard.audioPath,
      audioBasePath: settings.audioBasePath,
      speechRate: settings.speechRate,
      voiceGender: settings.voiceGender,
      preferredVoiceName: settings.preferredVoiceName,
    });
    return () => {
      stopChineseAudio();
    };
  }, [
    settings.autoPlayAudio,
    settings.audioBasePath,
    settings.speechRate,
    settings.voiceGender,
    settings.preferredVoiceName,
    currentCard?.id,
    sessionComplete,
  ]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (sessionComplete || !currentCard) {
        return;
      }
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (event.key === '1' || event.key === 'ArrowLeft') {
        if (isFlipped) {
          event.preventDefault();
          handleRate('again');
        }
      } else if (event.key === '2' || event.key === 'ArrowRight') {
        if (isFlipped) {
          event.preventDefault();
          handleRate('good');
        }
      } else if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        void playChineseAudio({
          text: currentCard.hanzi,
          audioPath: currentCard.audioPath,
          audioBasePath: settings.audioBasePath,
          speechRate: settings.speechRate,
          voiceGender: settings.voiceGender,
          preferredVoiceName: settings.preferredVoiceName,
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleRate = (rating: SrsRating) => {
    if (!currentCard) {
      return;
    }
    reviewVocabulary(currentCard.id, rating);
    const nextReviewed = reviewedCount + 1;
    setReviewedCount(nextReviewed);
    setIsFlipped(false);
    setShowHint(false);

    if (currentIndex + 1 >= sessionQueue.length) {
      setSessionComplete(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleRestartSession = () => {
    setSessionKey((prev) => prev + 1);
  };

  const progressPercent =
    sessionQueue.length > 0
      ? Math.round(((sessionComplete ? sessionQueue.length : currentIndex) / sessionQueue.length) * 100)
      : 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 rounded-2xl p-6 text-white shadow-md border-b-4 border-violet-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              <span>Hệ thống lặp lại ngắt quãng SM-2</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Flashcards Ghi Nhớ Thông Minh
            </h1>
            <p className="text-violet-100 text-sm md:text-base mt-1 font-medium">
              Lật thẻ để kiểm tra nghĩa, nghe phát âm chuẩn và tự đánh giá mức độ thuộc lòng.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="bg-white/15 rounded-xl px-3.5 py-2.5 text-center border border-white/20">
              <div className="text-xl font-black">{srsStats.dueCount}</div>
              <div className="text-[11px] font-bold text-violet-100">Cần ôn</div>
            </div>
            <div className="bg-white/15 rounded-xl px-3.5 py-2.5 text-center border border-white/20">
              <div className="text-xl font-black">{srsStats.rememberedCount}</div>
              <div className="text-[11px] font-bold text-violet-100">Đã nhớ</div>
            </div>
            <div
              className="bg-white/15 rounded-xl px-3.5 py-2.5 text-center border border-white/20"
              title="Nhớ từ 3 lần liên tiếp trở lên và chu kỳ ôn từ 7 ngày"
            >
              <div className="text-xl font-black">{srsStats.masteredCount}</div>
              <div className="text-[11px] font-bold text-violet-100">Thuộc vững</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap bg-slate-100 p-1 rounded-xl border border-slate-200 gap-1">
            <button
              type="button"
              onClick={() => setQueueMode('due')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-extrabold transition-all cursor-pointer ${
                queueMode === 'due'
                  ? 'bg-violet-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Clock size={15} />
              <span>Cần ôn hôm nay ({srsStats.dueCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setQueueMode('weak')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-extrabold transition-all cursor-pointer ${
                queueMode === 'weak'
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles size={15} />
              <span>Từ hay quên ({weakWords.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setQueueMode('remembered')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-extrabold transition-all cursor-pointer ${
                queueMode === 'remembered'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 size={15} />
              <span>Đã nhớ ({srsStats.rememberedCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setQueueMode('all')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-extrabold transition-all cursor-pointer ${
                queueMode === 'all'
                  ? 'bg-violet-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers size={15} />
              <span>Tất cả từ vựng ({srsStats.total})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <Filter size={14} />
              <span>Chủ đề:</span>
            </div>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="px-3 py-2 rounded-xl border-2 border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:border-violet-500 focus:outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả chủ đề</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-1">
            Cấp học:
          </span>
          {LEVEL_OPTIONS.map((option) => {
            const isActive = levelFilter === option.value;
            const count = levelCounts[option.value];
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setLevelFilter(option.value)}
                className={`btn-gamified inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                  isActive
                    ? 'bg-violet-500 text-white border-violet-700 border-b-4 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-1">
              Mỗi phiên:
            </span>
            {SESSION_LIMIT_OPTIONS.map((opt) => {
              const isActive = effectiveSessionLimit === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => setSessionLimitChoice(opt.value)}
                  className={`px-3 py-1 rounded-xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-white border-emerald-700 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {filteredPool.length > sessionQueue.length && (
            <span className="text-xs font-bold text-slate-500">
              Đang học {sessionQueue.length} / {filteredPool.length} từ khớp bộ lọc
            </span>
          )}
        </div>

        {sessionQueue.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-500">
              <span>
                Thẻ {Math.min(currentIndex + 1, sessionQueue.length)} / {sessionQueue.length}
                {filteredPool.length > sessionQueue.length
                  ? ` (tổng ${filteredPool.length} từ)`
                  : ''}
              </span>
              <span className="text-violet-600">{progressPercent}% hoàn thành</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {sessionComplete ? (
        <div className="bg-white rounded-2xl border-2 border-emerald-200 border-b-4 p-8 md:p-10 text-center space-y-5 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-300 text-amber-500 flex items-center justify-center mx-auto">
            <Trophy size={40} />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">
              Xuất sắc! Bạn đã hoàn thành phiên ôn tập
            </h2>
            <p className="text-slate-500 font-semibold">
              Bạn vừa ôn xong <span className="text-emerald-600 font-black">{reviewedCount}</span> thẻ từ vựng và cập nhật lịch nhắc SM-2.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartSession}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-extrabold border-b-4 border-violet-700 cursor-pointer"
            >
              <RefreshCw size={18} />
              <span>Ôn lại bộ thẻ này</span>
            </button>
            {queueMode === 'due' && (
              <button
                type="button"
                onClick={() => setQueueMode('all')}
                className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold border-b-4 border-emerald-700 cursor-pointer"
              >
                <Layers size={18} />
                <span>Luyện thêm tất cả từ vựng</span>
              </button>
            )}
          </div>
        </div>
      ) : !currentCard ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-500 flex items-center justify-center mx-auto">
            <CheckCircle2 size={34} />
          </div>
          <h2 className="text-xl font-black text-slate-800">
            {queueMode === 'due'
              ? 'Tuyệt vời! Hôm nay không còn từ nào đến hạn ôn'
              : 'Không có từ vựng nào khớp với bộ lọc hiện tại'}
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {queueMode === 'due'
              ? 'Bạn có thể chuyển sang chế độ Tất cả từ vựng để ôn tập tự do hoặc học thêm bài hội thoại mới.'
              : 'Hãy thử đổi cấp độ HSK hoặc chủ đề để hiển thị thẻ từ vựng.'}
          </p>
          <div className="flex justify-center gap-3">
            {queueMode === 'due' && (
              <button
                type="button"
                onClick={() => setQueueMode('all')}
                className="btn-gamified px-5 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-extrabold text-sm border-b-4 border-violet-700 cursor-pointer"
              >
                Xem tất cả từ vựng
              </button>
            )}
            {(levelFilter !== 'ALL' || categoryFilter !== 'ALL') && (
              <button
                type="button"
                onClick={() => {
                  setLevelFilter('ALL');
                  setCategoryFilter('ALL');
                }}
                className="btn-gamified px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm border-2 border-slate-300 cursor-pointer"
              >
                Xóa bộ lọc
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="perspective-1000">
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              className={`relative w-full min-h-[460px] sm:min-h-[430px] transition-transform duration-500 transform-style-3d cursor-pointer ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-2 border-slate-200 border-b-4 shadow-sm p-6 md:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-violet-100 text-violet-700 border border-violet-200">
                      {currentCard.hskLevel}
                    </span>
                    <span className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 text-slate-600">
                      {currentCard.category}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-400 inline-flex items-center gap-1">
                    <RotateCw size={13} />
                    <span>Nhấn vào thẻ để lật</span>
                  </span>
                </div>

                <div className="text-center space-y-5 my-auto py-4">
                  <div className="font-hanzi text-6xl md:text-7xl font-black text-slate-900 tracking-wide">
                    {currentCard.hanzi}
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <AudioButton
                      text={currentCard.hanzi}
                      audioPath={currentCard.audioPath}
                      size="lg"
                      variant="pill"
                      label="Nghe phát âm"
                    />
                  </div>
                  {showHint ? (
                    <div className="inline-block bg-amber-50 border-2 border-amber-200 rounded-xl px-4 py-2 text-sm font-bold text-amber-800">
                      Gợi ý Pinyin: <span className="text-amber-950 font-black">{currentCard.pinyin}</span>
                    </div>
                  ) : (
                    <div>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          setShowHint(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-400 hover:text-amber-600 transition-colors cursor-pointer"
                      >
                        <Eye size={14} />
                        <span>Hiện gợi ý Pinyin</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-extrabold text-slate-500">
                    Mặt trước · Chạm để xem nghĩa và ví dụ
                  </span>
                </div>
              </div>

              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-white to-emerald-50/60 rounded-3xl border-2 border-emerald-300 border-b-4 shadow-sm p-5 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="whitespace-nowrap shrink-0 px-2.5 py-1 rounded-xl text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {currentCard.hskLevel}
                    </span>
                    {currentCard.partOfSpeech && (
                      <span className="whitespace-nowrap shrink-0 px-2.5 py-1 rounded-xl text-xs font-bold bg-sky-100 text-sky-700 border border-sky-200">
                        {currentCard.partOfSpeech}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <AudioButton
                      text={currentCard.hanzi}
                      audioPath={currentCard.audioPath}
                      size="sm"
                      variant="pill"
                      label="Chuẩn"
                    />
                    <AudioButton
                      text={currentCard.hanzi}
                      audioPath={currentCard.audioPath}
                      size="sm"
                      variant="subtle"
                      speechRate={0.75}
                      label="0.75x"
                    />
                  </div>
                </div>

                <div className="space-y-4 my-auto py-3">
                  <div className="text-center space-y-1">
                    <div className="font-hanzi text-4xl font-black text-slate-900">
                      {currentCard.hanzi}
                    </div>
                    <div className="text-lg font-extrabold text-emerald-600">
                      {currentCard.pinyin}
                    </div>
                    <div className="text-xl md:text-2xl font-black text-slate-800 pt-1">
                      {currentCard.meaning}
                    </div>
                  </div>

                  {currentCard.exampleSentence && (
                    <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                          Ví dụ ngữ cảnh
                        </span>
                        <AudioButton
                          text={currentCard.exampleSentence}
                          size="sm"
                          variant="subtle"
                        />
                      </div>
                      <p className="font-hanzi text-base font-bold text-slate-800">
                        {currentCard.exampleSentence}
                      </p>
                      {currentCard.examplePinyin && (
                        <p className="text-xs font-semibold text-emerald-600">
                          {currentCard.examplePinyin}
                        </p>
                      )}
                      {currentCard.exampleMeaning && (
                        <p className="text-xs font-semibold text-slate-500">
                          {currentCard.exampleMeaning}
                        </p>
                      )}
                    </div>
                  )}

                  {currentCard.contextNotes && (
                    <div className="bg-amber-50/90 rounded-xl border border-amber-200 px-4 py-2.5 text-xs font-semibold text-amber-900">
                      <span className="font-extrabold">Ghi chú: </span>
                      {currentCard.contextNotes}
                    </div>
                  )}

                  <RadicalInsightPanel
                    hanzi={currentCard.hanzi}
                    vocabularies={vocabularies}
                    defaultExpanded={false}
                    compact
                    stopPropagation
                  />
                </div>

                <div className="text-center text-[11px] font-bold text-slate-400">
                  Đã ôn {currentCard.srs.repetitions} lần · Chu kỳ hiện tại: {currentCard.srs.intervalDays} ngày
                </div>
              </div>
            </div>
          </div>

          {!isFlipped ? (
            <div className="space-y-2 text-center">
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setIsFlipped(true)}
                  className="btn-gamified w-full sm:w-auto px-10 py-3.5 rounded-2xl bg-violet-500 hover:bg-violet-400 text-white font-black text-base border-b-4 border-violet-700 shadow-sm cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <RotateCw size={18} />
                  <span>Lật thẻ xem đáp án</span>
                </button>
              </div>
              <p className="hidden md:block text-[11px] font-bold text-slate-400">
                Phím tắt: Space lật thẻ · R nghe lại
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="text-center text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Đánh giá mức độ ghi nhớ của bạn
              </div>
              <div className="grid grid-cols-2 max-w-md mx-auto gap-3">
                {RATING_BUTTONS.map((btn) => (
                  <button
                    key={btn.rating}
                    type="button"
                    onClick={() => handleRate(btn.rating)}
                    className={`btn-gamified py-4 px-4 rounded-2xl border-b-4 font-extrabold text-center shadow-xs cursor-pointer ${btn.classes}`}
                  >
                    <div className="text-lg font-black">{btn.label}</div>
                    <div className="text-xs opacity-90 font-bold mt-1">{btn.sublabel}</div>
                  </button>
                ))}
              </div>
              <p className="hidden md:block text-center text-[11px] font-bold text-slate-400">
                Phím tắt: 1 / ← Quên · 2 / → Nhớ · Space lật lại · R nghe lại
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
