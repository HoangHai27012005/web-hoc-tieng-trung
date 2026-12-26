import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  PenTool,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  Wand2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioButton } from '../common/AudioButton';
import { RadicalInsightPanel } from '../common/RadicalInsightPanel';
import { DictationPanel } from './DictationPanel';
import type { HskLevel, VocabWord } from '../../types';

type LevelFilter = 'ALL' | HskLevel;
type StudioMode = 'idle' | 'animate' | 'quiz' | 'completed';
type WritingSubTab = 'stroke' | 'dictation';

interface ActivePracticeWord {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  hskLevel: HskLevel;
  audioPath?: string;
  isQuickCustom?: boolean;
}

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK1' },
  { value: 'HSK2', label: 'HSK2' },
  { value: 'HSK3', label: 'HSK3' },
  { value: 'HSK4', label: 'HSK4' },
  { value: 'HSK5', label: 'HSK5' },
  { value: 'HSK6', label: 'HSK6' },
  { value: 'Custom', label: 'Custom' },
];

const HSK_BADGE_STYLES: Record<HskLevel, string> = {
  HSK1: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HSK2: 'bg-sky-100 text-sky-700 border-sky-200',
  HSK3: 'bg-violet-100 text-violet-700 border-violet-200',
  HSK4: 'bg-amber-100 text-amber-700 border-amber-200',
  HSK5: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200',
  HSK6: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  Custom: 'bg-rose-100 text-rose-700 border-rose-200',
};

function extractHanziChars(text: string): string[] {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches : [];
}

function toPracticeWord(word: VocabWord): ActivePracticeWord {
  return {
    id: word.id,
    hanzi: word.hanzi,
    pinyin: word.pinyin,
    meaning: word.meaning,
    hskLevel: word.hskLevel,
    audioPath: word.audioPath,
  };
}

interface WritingVocabListProps {
  items: VocabWord[];
  visibleCount: number;
  selectedId: string | null;
  practicedSet: Set<string>;
  onSelect: (word: VocabWord) => void;
  onShowMore: () => void;
}

const WritingVocabList = React.memo<WritingVocabListProps>(
  ({ items, visibleCount, selectedId, practicedSet, onSelect, onShowMore }) => {
    const visibleItems = items.slice(0, visibleCount);
    const remaining = items.length - visibleItems.length;

    if (items.length === 0) {
      return (
        <div className="py-12 px-4 text-center space-y-2">
          <p className="text-slate-600 font-bold text-sm">
            Không tìm thấy từ vựng phù hợp.
          </p>
          <p className="text-slate-400 text-xs font-semibold">
            Bạn có thể đổi bộ lọc HSK hoặc nhập chữ Hán trực tiếp ở ô luyện nhanh phía trên.
          </p>
        </div>
      );
    }

    return (
      <>
        {visibleItems.map((word) => {
          const isSelected = selectedId === word.id;
          const chars = extractHanziChars(word.hanzi);
          const isWordPracticed =
            chars.length > 0 && chars.every((ch) => practicedSet.has(ch));

          return (
            <button
              key={word.id}
              type="button"
              onClick={() => onSelect(word)}
              className={`btn-gamified w-full text-left p-3.5 rounded-2xl border-2 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-hanzi text-xl font-bold text-slate-800 leading-none">
                    {word.hanzi}
                  </span>
                  <span className="text-xs font-bold text-sky-600 truncate">
                    {word.pinyin}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-500 truncate mt-1">
                  {word.meaning}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {isWordPracticed && (
                  <CheckCircle2
                    size={18}
                    className="text-emerald-500"
                    aria-label="Đã luyện trong phiên"
                  />
                )}
                <span
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-extrabold border ${HSK_BADGE_STYLES[word.hskLevel]}`}
                >
                  {word.hskLevel}
                </span>
              </div>
            </button>
          );
        })}
        {remaining > 0 && (
          <button
            type="button"
            onClick={onShowMore}
            className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs cursor-pointer"
          >
            Xem thêm 50 từ (còn {remaining} từ)
          </button>
        )}
      </>
    );
  }
);

export const WritingView: React.FC = () => {
  const { vocabularies, settings, showNotice } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<WritingSubTab>('stroke');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [visibleCount, setVisibleCount] = useState(50);
  const [customInput, setCustomInput] = useState('');
  const [selectedWord, setSelectedWord] = useState<ActivePracticeWord | null>(null);
  const [activeCharIndex, setActiveCharIndex] = useState(0);
  const [practicedChars, setPracticedChars] = useState<string[]>(() => {
    try {
      const saved = window.sessionStorage.getItem('hq_practiced_chars_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          return parsed.filter((x): x is string => typeof x === 'string');
        }
      }
    } catch {
      void 0;
    }
    return [];
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem('hq_practiced_chars_v1', JSON.stringify(practicedChars));
    } catch {
      void 0;
    }
  }, [practicedChars]);

  const [showOutline, setShowOutline] = useState(true);
  const [studioMode, setStudioMode] = useState<StudioMode>('idle');
  const [isLoadingChar, setIsLoadingChar] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const [totalStrokes, setTotalStrokes] = useState(0);
  const [completedStrokes, setCompletedStrokes] = useState(0);
  const [mistakesCount, setMistakesCount] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<string>(
    'Kéo bút trực tiếp trên ô chữ để bắt đầu luyện viết.'
  );

  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const showOutlineRef = useRef(showOutline);
  const showNoticeRef = useRef(showNotice);

  useEffect(() => {
    showOutlineRef.current = showOutline;
  }, [showOutline]);

  useEffect(() => {
    showNoticeRef.current = showNotice;
  }, [showNotice]);

  const practicedSet = useMemo(() => new Set(practicedChars), [practicedChars]);

  const levelCounts = useMemo(() => {
    const counts: Record<LevelFilter, number> = {
      ALL: vocabularies.length,
      HSK1: 0,
      HSK2: 0,
      HSK3: 0,
      HSK4: 0,
      HSK5: 0,
      HSK6: 0,
      Custom: 0,
    };
    for (const word of vocabularies) {
      counts[word.hskLevel] = (counts[word.hskLevel] ?? 0) + 1;
    }
    return counts;
  }, [vocabularies]);

  useEffect(() => {
    setVisibleCount(50);
  }, [levelFilter, deferredSearchQuery]);

  const filteredVocab = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    return vocabularies.filter((word) => {
      if (levelFilter !== 'ALL' && word.hskLevel !== levelFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        word.hanzi.toLowerCase().includes(q) ||
        word.pinyin.toLowerCase().includes(q) ||
        word.meaning.toLowerCase().includes(q)
      );
    });
  }, [vocabularies, levelFilter, deferredSearchQuery]);

  const activeWord = useMemo<ActivePracticeWord | null>(() => {
    if (selectedWord) {
      return selectedWord;
    }
    if (filteredVocab.length > 0) {
      return toPracticeWord(filteredVocab[0]);
    }
    if (vocabularies.length > 0) {
      return toPracticeWord(vocabularies[0]);
    }
    return null;
  }, [selectedWord, filteredVocab, vocabularies]);

  const activeChars = useMemo(() => {
    if (!activeWord) {
      return [];
    }
    return extractHanziChars(activeWord.hanzi);
  }, [activeWord]);

  const safeCharIndex =
    activeChars.length > 0 ? Math.min(activeCharIndex, activeChars.length - 1) : 0;
  const activeChar = activeChars[safeCharIndex] ?? '';

  const startQuizOnWriter = useCallback((writer: HanziWriter, charLabel: string) => {
    try {
      writer.cancelQuiz();
    } catch {
      void 0;
    }
    setStudioMode('quiz');
    setCompletedStrokes(0);
    setMistakesCount(0);
    setLastFeedback(`Hãy viết chữ "${charLabel}" theo đúng thứ tự nét.`);

    void writer.quiz({
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onMistake: (strokeData) => {
        setMistakesCount(strokeData.totalMistakes);
        if (strokeData.mistakesOnStroke >= 2) {
          setLastFeedback('Sai nét! Gợi ý nét đúng đã hiện sáng, hãy viết theo nhé.');
        } else {
          setLastFeedback(
            `Nét ${strokeData.strokeNum + 1} chưa chuẩn. Thử lại nhé (lỗi: ${strokeData.totalMistakes}).`
          );
        }
      },
      onCorrectStroke: (strokeData) => {
        setCompletedStrokes(strokeData.strokeNum + 1);
        setMistakesCount(strokeData.totalMistakes);
        if (strokeData.strokesRemaining > 0) {
          setLastFeedback(
            `Chính xác nét ${strokeData.strokeNum + 1}! Còn ${strokeData.strokesRemaining} nét nữa.`
          );
        }
      },
      onComplete: (summary) => {
        setMistakesCount(summary.totalMistakes);
        setStudioMode('completed');
        setPracticedChars((prev) =>
          prev.includes(summary.character) ? prev : [...prev, summary.character]
        );
        const message =
          summary.totalMistakes === 0
            ? `Xuất sắc! Hoàn thành chữ "${summary.character}" không sai nét nào!`
            : `Hoàn thành chữ "${summary.character}" (${summary.totalMistakes} lỗi)!`;
        setLastFeedback(message);
        showNoticeRef.current(message);
      },
    });
  }, []);

  useEffect(() => {
    if (activeSubTab !== 'stroke') {
      return;
    }
    const container = writerContainerRef.current;
    if (!container || !activeChar) {
      return;
    }

    let cancelled = false;
    container.innerHTML = '';
    setIsLoadingChar(true);
    setLoadError(false);
    setTotalStrokes(0);
    setCompletedStrokes(0);
    setMistakesCount(0);
    setStudioMode('idle');
    setLastFeedback(`Đang tải dữ liệu nét chữ "${activeChar}"...`);

    const strokePalette =
      settings.theme === 'dark'
        ? {
            strokeColor: '#f1f5f9',
            radicalColor: '#34d399',
            outlineColor: '#334155',
            drawingColor: '#38bdf8',
            highlightColor: '#34d399',
            highlightCompleteColor: '#10b981',
          }
        : settings.theme === 'reading'
          ? {
              strokeColor: '#2b2016',
              radicalColor: '#0f766e',
              outlineColor: '#cbbba0',
              drawingColor: '#b45309',
              highlightColor: '#0f766e',
              highlightCompleteColor: '#0d9488',
            }
          : {
              strokeColor: '#0f172a',
              radicalColor: '#059669',
              outlineColor: '#cbd5e1',
              drawingColor: '#0284c7',
              highlightColor: '#10b981',
              highlightCompleteColor: '#059669',
            };

    const writer = HanziWriter.create(container, activeChar, {
      width: 280,
      height: 280,
      padding: 18,
      showOutline: showOutlineRef.current,
      showCharacter: false,
      strokeAnimationSpeed: 1.1,
      delayBetweenStrokes: 240,
      strokeColor: strokePalette.strokeColor,
      radicalColor: strokePalette.radicalColor,
      outlineColor: strokePalette.outlineColor,
      drawingColor: strokePalette.drawingColor,
      highlightColor: strokePalette.highlightColor,
      highlightCompleteColor: strokePalette.highlightCompleteColor,
      drawingWidth: 18,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onLoadCharDataSuccess: (data) => {
        if (cancelled) {
          return;
        }
        setIsLoadingChar(false);
        setLoadError(false);
        setTotalStrokes(data.strokes.length);
        startQuizOnWriter(writer, activeChar);
      },
      onLoadCharDataError: () => {
        if (cancelled) {
          return;
        }
        setIsLoadingChar(false);
        setLoadError(true);
        setStudioMode('idle');
        setLastFeedback('Không thể tải dữ liệu nét vẽ cho chữ này.');
      },
    });

    writerRef.current = writer;

    return () => {
      cancelled = true;
      try {
        writer.cancelQuiz();
      } catch {
        void 0;
      }
      writerRef.current = null;
      container.innerHTML = '';
    };
  }, [activeSubTab, activeChar, retryToken, startQuizOnWriter, settings.theme]);

  const handleSelectVocab = useCallback((word: VocabWord) => {
    setSelectedWord(toPracticeWord(word));
    setActiveCharIndex(0);
  }, []);

  const handleShowMoreVocab = useCallback(() => {
    setVisibleCount((prev) => prev + 50);
  }, []);

  const handleCustomSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const extracted = extractHanziChars(customInput);
    if (extracted.length === 0) {
      showNotice('Vui lòng nhập ít nhất 1 chữ Hán (ví dụ: 学习, 咖啡)');
      return;
    }

    const joined = extracted.join('');
    const matched = vocabularies.find((item) => item.hanzi.trim() === joined);
    if (matched) {
      setSelectedWord(toPracticeWord(matched));
      setActiveCharIndex(0);
      showNotice(`Đã mở từ "${matched.hanzi}" từ kho từ vựng`);
      return;
    }

    setSelectedWord({
      id: `quick-custom-${joined}`,
      hanzi: joined,
      pinyin: 'Tự nhập luyện nhanh',
      meaning: 'Chữ Hán tùy chọn để luyện thứ tự nét',
      hskLevel: 'Custom',
      isQuickCustom: true,
    });
    setActiveCharIndex(0);
    showNotice(`Bắt đầu luyện viết "${joined}"`);
  };

  const handleAnimate = () => {
    const writer = writerRef.current;
    if (!writer || loadError || isLoadingChar) {
      return;
    }
    try {
      writer.cancelQuiz();
    } catch {
      void 0;
    }
    setStudioMode('animate');
    setLastFeedback(`Đang trình chiếu thứ tự nét mẫu cho chữ "${activeChar}"...`);
    void writer.animateCharacter({
      onComplete: () => {
        setStudioMode('idle');
        setLastFeedback('Xem xong nét mẫu! Nhấn "Luyện viết tự chấm" để thực hành.');
      },
    });
  };

  const handleStartQuiz = () => {
    const writer = writerRef.current;
    if (!writer || loadError || isLoadingChar || !activeChar) {
      return;
    }
    startQuizOnWriter(writer, activeChar);
  };

  const handleToggleOutline = () => {
    const nextValue = !showOutline;
    setShowOutline(nextValue);
    const writer = writerRef.current;
    if (!writer || loadError) {
      return;
    }
    if (nextValue) {
      void writer.showOutline();
    } else {
      void writer.hideOutline();
    }
  };

  const handleNextCharacter = () => {
    if (activeChars.length === 0) {
      return;
    }
    if (safeCharIndex < activeChars.length - 1) {
      setActiveCharIndex(safeCharIndex + 1);
      return;
    }
    if (filteredVocab.length > 0 && activeWord) {
      const currentVocabIndex = filteredVocab.findIndex((item) => item.id === activeWord.id);
      const nextVocab =
        currentVocabIndex >= 0
          ? filteredVocab[(currentVocabIndex + 1) % filteredVocab.length]
          : filteredVocab[0];
      if (nextVocab) {
        handleSelectVocab(nextVocab);
      }
    }
  };

  const handleRetryLoad = () => {
    setRetryToken((prev) => prev + 1);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-600 p-6 sm:p-7 text-white shadow-lg border-2 border-emerald-400/50">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider backdrop-blur-xs">
              <PenTool size={14} />
              <span>Hanzi Writing Studio</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Viết &amp; Chính tả HSK 3.0
            </h1>
            <p className="text-emerald-50 text-sm sm:text-base font-semibold max-w-2xl">
              Tập viết thứ tự nét trên ô 米字格 hoặc thử thách Thi đọc cho viết chuẩn HSK 3.0.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-center">
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs border-2 border-white/25 px-4 py-3 text-center min-w-[140px]">
              <div className="flex items-center justify-center gap-1.5 text-emerald-100 text-xs font-bold uppercase">
                <Trophy size={14} />
                <span>Phiên này</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black leading-tight mt-0.5">
                {practicedChars.length}
                <span className="text-sm font-bold text-emerald-100 ml-1">chữ</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveSubTab('stroke')}
          className={`btn-gamified flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black cursor-pointer ${
            activeSubTab === 'stroke'
              ? 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <PenTool size={16} />
          <span>Tập viết nét chữ Hán</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('dictation')}
          className={`btn-gamified flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black cursor-pointer ${
            activeSubTab === 'dictation'
              ? 'bg-violet-500 text-white border-b-4 border-violet-700 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Headphones size={16} />
          <span>Thi đọc cho viết (HSK 3.0)</span>
        </button>
      </div>

      {activeSubTab === 'dictation' ? (
        <DictationPanel />
      ) : (
        <>
      <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {LEVEL_OPTIONS.map((option) => {
            const isActive = levelFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setLevelFilter(option.value)}
                className={`btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-white border-emerald-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-lg text-[11px] font-black ${
                    isActive ? 'bg-white/25 text-white' : 'bg-white text-slate-500'
                  }`}
                >
                  {levelCounts[option.value]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Tìm từ vựng theo chữ Hán, Pinyin hoặc nghĩa..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-400 focus:outline-none text-sm font-semibold text-slate-700"
            />
          </div>

          <form onSubmit={handleCustomSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Wand2
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-500 pointer-events-none"
              />
              <input
                type="text"
                value={customInput}
                onChange={(event) => setCustomInput(event.target.value)}
                placeholder="Nhập chữ Hán bất kỳ để luyện ngay (vd: 学习, 咖啡)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-violet-200 bg-violet-50/50 focus:bg-white focus:border-violet-400 focus:outline-none text-sm font-semibold text-slate-700"
              />
            </div>
            <button
              type="submit"
              className="btn-gamified shrink-0 px-4 py-2.5 rounded-2xl bg-violet-500 hover:bg-violet-400 text-white border-b-4 border-violet-700 font-extrabold text-sm cursor-pointer"
            >
              Luyện ngay
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="order-2 lg:order-1 lg:col-span-5 xl:col-span-4 rounded-2xl bg-white border-2 border-slate-200 shadow-xs overflow-hidden">
          <div className="px-4 py-3 border-b-2 border-slate-100 flex items-center justify-between bg-slate-50/70">
            <h2 className="text-sm font-black text-slate-700 uppercase tracking-wide">
              Danh sách từ vựng
            </h2>
            <span className="text-xs font-extrabold text-slate-500">
              {filteredVocab.length} từ
            </span>
          </div>

          <div className="max-h-[360px] lg:max-h-[580px] overflow-y-auto p-3 space-y-2">
            <WritingVocabList
              items={filteredVocab}
              visibleCount={visibleCount}
              selectedId={activeWord?.id ?? null}
              practicedSet={practicedSet}
              onSelect={handleSelectVocab}
              onShowMore={handleShowMoreVocab}
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 xl:col-span-8 rounded-2xl bg-white border-2 border-slate-200 shadow-xs p-5 sm:p-6 space-y-5">
          {!activeWord || activeChars.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center font-hanzi text-3xl font-bold">
                写
              </div>
              <p className="text-slate-700 font-extrabold text-lg">
                Chọn một từ vựng hoặc nhập chữ Hán để bắt đầu luyện viết
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-slate-100">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-hanzi text-3xl sm:text-4xl font-bold text-slate-800">
                      {activeWord.hanzi}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${HSK_BADGE_STYLES[activeWord.hskLevel]}`}
                    >
                      {activeWord.isQuickCustom ? 'Tự nhập' : activeWord.hskLevel}
                    </span>
                  </div>
                  <p className="text-sky-600 font-extrabold text-base">{activeWord.pinyin}</p>
                  <p className="text-slate-600 font-semibold text-sm">{activeWord.meaning}</p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  <AudioButton
                    text={activeWord.hanzi}
                    audioPath={activeWord.audioPath}
                    variant="pill"
                    size="md"
                    label="Nghe phát âm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                    Chọn chữ Hán để viết ({safeCharIndex + 1}/{activeChars.length})
                  </span>
                  {activeChars.length > 1 && (
                    <span className="text-xs font-bold text-emerald-600">
                      Đã xong{' '}
                      {activeChars.filter((ch) => practicedSet.has(ch)).length}/{activeChars.length}{' '}
                      chữ trong từ này
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeChars.map((ch, idx) => {
                    const isCurrent = idx === safeCharIndex;
                    const isDone = practicedSet.has(ch);
                    return (
                      <button
                        key={`${ch}-${idx}`}
                        type="button"
                        onClick={() => setActiveCharIndex(idx)}
                        className={`btn-gamified relative w-14 h-14 rounded-2xl border-2 font-hanzi text-2xl font-bold flex items-center justify-center cursor-pointer ${
                          isCurrent
                            ? 'bg-emerald-500 text-white border-emerald-600 border-b-4 shadow-sm'
                            : isDone
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span>{ch}</span>
                        {isDone && (
                          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow-xs">
                            <CheckCircle2 size={12} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 pt-1">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-extrabold border border-slate-200">
                    Nét: {completedStrokes} / {totalStrokes || '?'}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${
                      mistakesCount === 0
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    Lỗi sai: {mistakesCount}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-sky-50 text-sky-700 text-xs font-extrabold border border-sky-200">
                    {studioMode === 'animate'
                      ? 'Đang xem nét mẫu'
                      : studioMode === 'completed'
                        ? 'Đã hoàn thành'
                        : studioMode === 'quiz'
                          ? 'Chế độ tự viết'
                          : 'Sẵn sàng'}
                  </span>
                </div>

                <div className="relative w-[280px] h-[280px] rounded-2xl border-2 border-slate-300 bg-white shadow-inner overflow-hidden select-none">
                  <svg
                    viewBox="0 0 280 280"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="276"
                      height="276"
                      rx="14"
                      fill="none"
                      stroke={
                        settings.theme === 'dark'
                          ? '#25344d'
                          : settings.theme === 'reading'
                            ? '#dccfb8'
                            : '#e2e8f0'
                      }
                      strokeWidth="2"
                    />
                    <line
                      x1="0"
                      y1="0"
                      x2="280"
                      y2="280"
                      stroke={
                        settings.theme === 'dark'
                          ? '#25344d'
                          : settings.theme === 'reading'
                            ? '#dccfb8'
                            : '#e2e8f0'
                      }
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <line
                      x1="280"
                      y1="0"
                      x2="0"
                      y2="280"
                      stroke={
                        settings.theme === 'dark'
                          ? '#25344d'
                          : settings.theme === 'reading'
                            ? '#dccfb8'
                            : '#e2e8f0'
                      }
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <line
                      x1="140"
                      y1="0"
                      x2="140"
                      y2="280"
                      stroke={
                        settings.theme === 'dark'
                          ? '#364968'
                          : settings.theme === 'reading'
                            ? '#cbbba0'
                            : '#cbd5e1'
                      }
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <line
                      x1="0"
                      y1="140"
                      x2="280"
                      y2="140"
                      stroke={
                        settings.theme === 'dark'
                          ? '#364968'
                          : settings.theme === 'reading'
                            ? '#cbbba0'
                            : '#cbd5e1'
                      }
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                  </svg>

                  <div
                    ref={writerContainerRef}
                    className="relative z-10 w-[280px] h-[280px] touch-none"
                  />

                  {isLoadingChar && (
                    <div className="absolute inset-0 z-20 bg-white/85 flex flex-col items-center justify-center gap-2 text-slate-600">
                      <div className="w-8 h-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
                      <span className="text-xs font-extrabold">Đang tải nét chữ...</span>
                    </div>
                  )}

                  {loadError && (
                    <div className="absolute inset-0 z-20 bg-white/95 p-5 flex flex-col items-center justify-center text-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                        <AlertTriangle size={22} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-extrabold text-slate-800">
                          Không tải được dữ liệu nét vẽ
                        </p>
                        <p className="text-xs font-semibold text-slate-500">
                          Có thể bạn đang ngoại tuyến hoặc chữ "{activeChar}" chưa có dữ liệu nét.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRetryLoad}
                        className="btn-gamified px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-white border-b-4 border-amber-700 text-xs font-extrabold cursor-pointer"
                      >
                        Thử tải lại
                      </button>
                    </div>
                  )}
                </div>

                {studioMode === 'completed' ? (
                  <div className="w-full max-w-md rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                        <Sparkles size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-black text-emerald-800">
                          Hoàn thành chữ "{activeChar}"!
                        </p>
                        <p className="text-xs font-semibold text-emerald-700">
                          {mistakesCount === 0
                            ? 'Không mắc lỗi nào — chuẩn xác tuyệt đối!'
                            : `Tổng số lỗi sai: ${mistakesCount}. Luyện thêm lần nữa cho nhớ lâu nhé!`}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextCharacter}
                      className="btn-gamified shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 text-xs font-extrabold cursor-pointer"
                    >
                      <span>
                        {safeCharIndex < activeChars.length - 1 ? 'Chữ tiếp theo' : 'Từ tiếp theo'}
                      </span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm font-bold text-slate-600 text-center max-w-md">
                    {lastFeedback}
                  </p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full pt-1">
                  <button
                    type="button"
                    onClick={handleAnimate}
                    disabled={isLoadingChar || loadError}
                    className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white border-b-4 border-sky-700 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    <Play size={15} />
                    <span>Xem nét mẫu</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    disabled={isLoadingChar || loadError}
                    className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white border-b-4 border-emerald-700 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    <PenTool size={15} />
                    <span>Luyện viết tự chấm</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleOutline}
                    disabled={isLoadingChar || loadError}
                    className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 disabled:opacity-50 text-amber-800 border-2 border-amber-300 border-b-4 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    {showOutline ? <EyeOff size={15} /> : <Eye size={15} />}
                    <span>{showOutline ? 'Ẩn khung mờ' : 'Hiện khung mờ'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAnimate}
                    disabled={isLoadingChar || loadError}
                    className="btn-gamified inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 border-2 border-slate-300 border-b-4 text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    <RotateCcw size={15} />
                    <span>Gợi ý nét lại</span>
                  </button>
                </div>
              </div>

              <RadicalInsightPanel
                hanzi={activeWord.hanzi}
                vocabularies={vocabularies}
                defaultExpanded
              />
            </>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  );
};

export default WritingView;
