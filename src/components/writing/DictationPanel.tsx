import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Keyboard,
  MessageSquareText,
  PenTool,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AudioButton } from '../common/AudioButton';
import type { HskLevel } from '../../types';

type LevelFilter = 'ALL' | HskLevel;
type DictationSource = 'vocab' | 'dialogue';
type DictationMode = 'typing' | 'handwriting';

interface DictationItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  hskLevel: HskLevel;
  audioPath?: string;
  wordId?: string;
  sourceLabel: string;
}

interface DiffToken {
  expected: string;
  actual: string | null;
  status: 'correct' | 'wrong' | 'missing' | 'extra';
}

interface TypingGradeResult {
  tokens: DiffToken[];
  accuracy: number;
  isPerfect: boolean;
  matchedCount: number;
  totalExpected: number;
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

function gradeTypingInput(expectedHanzi: string, userInput: string): TypingGradeResult {
  const expectedChars = extractHanziChars(expectedHanzi);
  const actualChars = extractHanziChars(userInput);
  const m = expectedChars.length;
  const n = actualChars.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (expectedChars[i] === actualChars[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens: DiffToken[] = [];
  let matchedCount = 0;
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (expectedChars[i] === actualChars[j]) {
      matchedCount += 1;
      tokens.push({ expected: expectedChars[i], actual: actualChars[j], status: 'correct' });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ expected: expectedChars[i], actual: null, status: 'missing' });
      i += 1;
    } else {
      tokens.push({ expected: '', actual: actualChars[j], status: 'extra' });
      j += 1;
    }
  }

  while (i < m) {
    tokens.push({ expected: expectedChars[i], actual: null, status: 'missing' });
    i += 1;
  }

  while (j < n) {
    tokens.push({ expected: '', actual: actualChars[j], status: 'extra' });
    j += 1;
  }

  const denominator = Math.max(m, n, 1);
  const accuracy = Math.round((matchedCount / denominator) * 100);
  const isPerfect = m > 0 && matchedCount === m && n === m;

  return {
    tokens,
    accuracy,
    isPerfect,
    matchedCount,
    totalExpected: m,
  };
}

export const DictationPanel: React.FC = () => {
  const { vocabularies, dialogues, settings, recordMissedWord, showNotice } = useApp();

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('ALL');
  const [source, setSource] = useState<DictationSource>('vocab');
  const [mode, setMode] = useState<DictationMode>('typing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const [showPinyinHint, setShowPinyinHint] = useState(false);
  const [typingInput, setTypingInput] = useState('');
  const [typingGrade, setTypingGrade] = useState<TypingGradeResult | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  const [activeCharIdx, setActiveCharIdx] = useState(0);
  const [completedCharIndices, setCompletedCharIndices] = useState<number[]>([]);
  const [wordMistakes, setWordMistakes] = useState(0);
  const [currentCharMistakes, setCurrentCharMistakes] = useState(0);
  const [completedStrokes, setCompletedStrokes] = useState(0);
  const [totalStrokes, setTotalStrokes] = useState(0);
  const [wordCompleted, setWordCompleted] = useState(false);
  const [isLoadingChar, setIsLoadingChar] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const [boardFeedback, setBoardFeedback] = useState(
    'Nghe phát âm rồi tự viết từng nét chữ Hán từ trí nhớ.'
  );

  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const wordMistakesRef = useRef(0);
  const completedCharIndicesRef = useRef<number[]>([]);
  const recordMissedWordRef = useRef(recordMissedWord);
  const showNoticeRef = useRef(showNotice);

  useEffect(() => {
    recordMissedWordRef.current = recordMissedWord;
  }, [recordMissedWord]);

  useEffect(() => {
    showNoticeRef.current = showNotice;
  }, [showNotice]);

  useEffect(() => {
    wordMistakesRef.current = wordMistakes;
  }, [wordMistakes]);

  useEffect(() => {
    completedCharIndicesRef.current = completedCharIndices;
  }, [completedCharIndices]);

  const rawItems = useMemo<DictationItem[]>(() => {
    if (source === 'vocab') {
      return vocabularies
        .filter((word) => {
          if (levelFilter !== 'ALL' && word.hskLevel !== levelFilter) {
            return false;
          }
          return extractHanziChars(word.hanzi).length > 0;
        })
        .map((word) => ({
          id: `vocab-${word.id}`,
          hanzi: word.hanzi,
          pinyin: word.pinyin,
          meaning: word.meaning,
          hskLevel: word.hskLevel,
          audioPath: word.audioPath,
          wordId: word.id,
          sourceLabel: word.category || 'Từ vựng',
        }));
    }

    const list: DictationItem[] = [];
    for (const scenario of dialogues) {
      if (levelFilter !== 'ALL' && scenario.difficulty !== levelFilter) {
        continue;
      }
      for (const line of scenario.lines) {
        const chars = extractHanziChars(line.hanzi);
        if (chars.length === 0) {
          continue;
        }
        list.push({
          id: `dlg-${scenario.id}-${line.id}`,
          hanzi: line.hanzi,
          pinyin: line.pinyin,
          meaning: line.translation,
          hskLevel: scenario.difficulty,
          audioPath: line.audioPath,
          sourceLabel: scenario.title,
        });
      }
    }
    return list;
  }, [vocabularies, dialogues, levelFilter, source]);

  const items = useMemo<DictationItem[]>(() => {
    if (shuffleSeed === 0) {
      return rawItems;
    }
    const copy = [...rawItems];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i -= 1) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const j = seed % (i + 1);
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }, [rawItems, shuffleSeed]);

  const safeIndex = items.length > 0 ? Math.min(currentIndex, items.length - 1) : 0;
  const activeItem = items[safeIndex] ?? null;

  const activeChars = useMemo(() => {
    if (!activeItem) {
      return [];
    }
    return extractHanziChars(activeItem.hanzi);
  }, [activeItem]);

  const safeCharIdx =
    activeChars.length > 0 ? Math.min(activeCharIdx, activeChars.length - 1) : 0;
  const activeChar = activeChars[safeCharIdx] ?? '';

  const resetItemState = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setTypingInput('');
    setTypingGrade(null);
    setShowPinyinHint(false);
    setActiveCharIdx(0);
    setCompletedCharIndices([]);
    completedCharIndicesRef.current = [];
    setWordMistakes(0);
    wordMistakesRef.current = 0;
    setCurrentCharMistakes(0);
    setCompletedStrokes(0);
    setTotalStrokes(0);
    setWordCompleted(false);
    setBoardFeedback('Nghe phát âm rồi tự viết từng nét chữ Hán từ trí nhớ.');
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
    resetItemState();
  }, [levelFilter, source, shuffleSeed, resetItemState]);

  useEffect(() => {
    resetItemState();
  }, [mode, safeIndex, resetItemState]);

  useEffect(() => {
    if (mode !== 'handwriting' || !activeChar || wordCompleted) {
      return;
    }
    const container = writerContainerRef.current;
    if (!container) {
      return;
    }

    let cancelled = false;
    container.innerHTML = '';
    setIsLoadingChar(true);
    setLoadError(false);
    setTotalStrokes(0);
    setCompletedStrokes(0);
    setCurrentCharMistakes(0);
    setBoardFeedback(`Đang chuẩn bị ô viết ẩn cho chữ thứ ${safeCharIdx + 1}/${activeChars.length}...`);

    const charTotalCount = activeChars.length;
    const currentItemWordId = activeItem?.wordId;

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
      showCharacter: false,
      showOutline: false,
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
        setBoardFeedback(
          `Chữ ${safeCharIdx + 1}/${charTotalCount}: Viết từ trí nhớ (${data.strokes.length} nét). Sai 2 lần sẽ hiện gợi ý nét.`
        );
        void writer.quiz({
          showHintAfterMisses: 2,
          highlightOnComplete: true,
          onMistake: (strokeData) => {
            if (cancelled) {
              return;
            }
            setCurrentCharMistakes(strokeData.totalMistakes);
            if (strokeData.mistakesOnStroke >= 2) {
              setBoardFeedback('Gợi ý nét đúng đã nhấp nháy — hãy vẽ theo nét sáng nhé!');
            } else {
              setBoardFeedback(
                `Nét ${strokeData.strokeNum + 1} chưa chuẩn (lỗi chữ này: ${strokeData.totalMistakes}).`
              );
            }
          },
          onCorrectStroke: (strokeData) => {
            if (cancelled) {
              return;
            }
            setCompletedStrokes(strokeData.strokeNum + 1);
            setCurrentCharMistakes(strokeData.totalMistakes);
            if (strokeData.strokesRemaining > 0) {
              setBoardFeedback(
                `Chuẩn nét ${strokeData.strokeNum + 1}! Còn ${strokeData.strokesRemaining} nét nữa.`
              );
            }
          },
          onComplete: (summary) => {
            if (cancelled) {
              return;
            }
            const nextTotalMistakes = wordMistakesRef.current + summary.totalMistakes;
            wordMistakesRef.current = nextTotalMistakes;
            setWordMistakes(nextTotalMistakes);
            setCurrentCharMistakes(summary.totalMistakes);
            const updatedCompleted = new Set(completedCharIndicesRef.current);
            updatedCompleted.add(safeCharIdx);
            const nextCompletedList = Array.from(updatedCompleted);
            completedCharIndicesRef.current = nextCompletedList;
            setCompletedCharIndices(nextCompletedList);

            let nextIncompleteIdx = -1;
            for (let i = safeCharIdx + 1; i < charTotalCount; i += 1) {
              if (!updatedCompleted.has(i)) {
                nextIncompleteIdx = i;
                break;
              }
            }
            if (nextIncompleteIdx === -1) {
              for (let i = 0; i < charTotalCount; i += 1) {
                if (!updatedCompleted.has(i)) {
                  nextIncompleteIdx = i;
                  break;
                }
              }
            }

            if (nextIncompleteIdx !== -1) {
              setBoardFeedback(
                `Hoàn thành chữ "${summary.character}"! Đang chuyển sang chữ ${nextIncompleteIdx + 1}/${charTotalCount}...`
              );
              advanceTimerRef.current = window.setTimeout(() => {
                setActiveCharIdx(nextIncompleteIdx);
              }, 600);
            } else {
              setWordCompleted(true);
              setSessionTotal((prev) => prev + 1);
              if (nextTotalMistakes <= 2) {
                setSessionCorrect((prev) => prev + 1);
              } else if (currentItemWordId) {
                recordMissedWordRef.current(currentItemWordId);
              }
              const msg =
                nextTotalMistakes === 0
                  ? 'Tuyệt đối chính xác! Viết hoàn chỉnh không sai nét nào!'
                  : `Hoàn thành từ viết tay (${nextTotalMistakes} lỗi nét).`;
              setBoardFeedback(msg);
              showNoticeRef.current(msg);
            }
          },
        });
      },
      onLoadCharDataError: () => {
        if (cancelled) {
          return;
        }
        setIsLoadingChar(false);
        setLoadError(true);
        setBoardFeedback('Không thể tải dữ liệu nét vẽ cho chữ Hán này.');
      },
    });

    writerRef.current = writer;

    return () => {
      cancelled = true;
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
      try {
        writer.cancelQuiz();
      } catch {
        void 0;
      }
      writerRef.current = null;
      container.innerHTML = '';
    };
  }, [mode, activeChar, safeCharIdx, activeChars.length, activeItem?.wordId, wordCompleted, retryToken, settings.theme]);

  const handleGradeTyping = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeItem || typingGrade) {
      return;
    }
    const result = gradeTypingInput(activeItem.hanzi, typingInput);
    setTypingGrade(result);
    setSessionTotal((prev) => prev + 1);
    if (result.isPerfect) {
      setSessionCorrect((prev) => prev + 1);
      showNotice('Chính tả hoàn hảo 100%!');
    } else {
      if (activeItem.wordId) {
        recordMissedWord(activeItem.wordId);
      }
      showNotice(`Độ chính xác ${result.accuracy}% — xem chi tiết từng chữ bên dưới.`);
    }
  };

  const handlePrevItem = () => {
    if (items.length === 0) {
      return;
    }
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNextItem = () => {
    if (items.length === 0) {
      return;
    }
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handleShuffle = () => {
    setShuffleSeed((prev) => prev + 1);
    showNotice('Đã trộn ngẫu nhiên danh sách câu đọc cho viết.');
  };

  const handleRetryCurrentChar = () => {
    setRetryToken((prev) => prev + 1);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {LEVEL_OPTIONS.map((option) => {
              const isActive = levelFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setLevelFilter(option.value)}
                  className={`btn-gamified px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start md:self-center">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border-2 border-amber-200 px-3 py-1.5 text-xs font-extrabold text-amber-800">
              <Trophy size={14} className="text-amber-500" />
              <span>
                Đạt: {sessionCorrect}/{sessionTotal}
              </span>
            </div>
            <button
              type="button"
              onClick={handleShuffle}
              className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 text-xs font-extrabold cursor-pointer"
            >
              <Shuffle size={14} />
              <span>Trộn đề</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border-2 border-slate-200">
            <button
              type="button"
              onClick={() => setSource('vocab')}
              className={`btn-gamified flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                source === 'vocab'
                  ? 'bg-sky-500 text-white border-b-4 border-sky-700 shadow-xs'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              <BookOpen size={15} />
              <span>Từ vựng</span>
            </button>
            <button
              type="button"
              onClick={() => setSource('dialogue')}
              className={`btn-gamified flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                source === 'dialogue'
                  ? 'bg-sky-500 text-white border-b-4 border-sky-700 shadow-xs'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              <MessageSquareText size={15} />
              <span>Câu hội thoại ngắn</span>
            </button>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border-2 border-slate-200">
            <button
              type="button"
              onClick={() => setMode('typing')}
              className={`btn-gamified flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                mode === 'typing'
                  ? 'bg-violet-500 text-white border-b-4 border-violet-700 shadow-xs'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              <Keyboard size={15} />
              <span>Nghe → Gõ chữ Hán</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('handwriting')}
              className={`btn-gamified flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                mode === 'handwriting'
                  ? 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              <PenTool size={15} />
              <span>Nghe → Viết tay nét</span>
            </button>
          </div>
        </div>
      </div>

      {!activeItem ? (
        <div className="rounded-2xl bg-white border-2 border-slate-200 p-12 text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
            <Headphones size={26} />
          </div>
          <p className="text-slate-700 font-black text-base">
            Chưa có dữ liệu cho bộ lọc hiện tại
          </p>
          <p className="text-slate-500 text-sm font-semibold">
            Hãy chọn cấp HSK khác hoặc chuyển giữa Từ vựng và Câu hội thoại ngắn.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-black border border-slate-200">
                Câu {safeIndex + 1} / {items.length}
              </span>
              <span
                className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${HSK_BADGE_STYLES[activeItem.hskLevel]}`}
              >
                {activeItem.hskLevel}
              </span>
              <span className="text-xs font-bold text-slate-500">{activeItem.sourceLabel}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevItem}
                className="btn-gamified inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 text-xs font-extrabold cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Trước</span>
              </button>
              <button
                type="button"
                onClick={handleNextItem}
                className="btn-gamified inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 text-xs font-extrabold cursor-pointer"
              >
                <span>Tiếp</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-sky-50 via-white to-violet-50 border-2 border-sky-200/80 p-5 flex flex-col items-center text-center gap-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-700">
              <Headphones size={15} />
              <span>
                {mode === 'typing'
                  ? 'Nghe âm thanh và gõ lại chính xác chữ Hán'
                  : 'Nghe âm thanh và viết tay mù từng nét (HSK 3.0)'}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <AudioButton
                text={activeItem.hanzi}
                audioPath={activeItem.audioPath}
                speechRate={1.0}
                variant="primary"
                size="md"
                label="Nghe 1.0x"
              />
              <AudioButton
                text={activeItem.hanzi}
                audioPath={activeItem.audioPath}
                speechRate={0.7}
                variant="pill"
                size="md"
                label="Nghe chậm 0.7x"
              />
              <button
                type="button"
                onClick={() => setShowPinyinHint((prev) => !prev)}
                className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border-2 border-amber-200 border-b-4 text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                {showPinyinHint ? <EyeOff size={15} /> : <Eye size={15} />}
                <span>{showPinyinHint ? 'Ẩn gợi ý Pinyin' : 'Gợi ý Pinyin'}</span>
              </button>
            </div>

            {showPinyinHint && (
              <div className="px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-200 text-amber-900 font-extrabold text-sm sm:text-base">
                {activeItem.pinyin}
              </div>
            )}

            {mode === 'typing' && !typingGrade && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                {activeChars.map((_, idx) => (
                  <span
                    key={`mask-${idx}`}
                    className="w-9 h-9 rounded-xl bg-white border-2 border-dashed border-slate-300 text-slate-400 font-black text-sm flex items-center justify-center"
                  >
                    ?
                  </span>
                ))}
                <span className="ml-2 text-xs font-bold text-slate-500">
                  ({activeChars.length} chữ Hán)
                </span>
              </div>
            )}
          </div>

          {mode === 'typing' ? (
            <div className="space-y-5">
              <form onSubmit={handleGradeTyping} className="space-y-3">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-500">
                  Nhập chữ Hán bạn nghe được
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={typingInput}
                    onChange={(event) => setTypingInput(event.target.value)}
                    disabled={typingGrade !== null}
                    placeholder="Gõ chữ Hán tại đây rồi nhấn Enter..."
                    className="flex-1 px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-400 focus:outline-none font-hanzi text-2xl font-bold text-slate-800 disabled:opacity-70"
                  />
                  <button
                    type="submit"
                    disabled={typingGrade !== null || typingInput.trim().length === 0}
                    className="btn-gamified shrink-0 px-7 py-3.5 rounded-2xl bg-violet-500 hover:bg-violet-400 disabled:opacity-50 text-white border-b-4 border-violet-700 font-black text-base cursor-pointer"
                  >
                    Chấm bài
                  </button>
                </div>
              </form>

              {typingGrade && (
                <div
                  className={`rounded-2xl border-2 p-5 space-y-4 ${
                    typingGrade.isPerfect
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-rose-50/60 border-rose-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {typingGrade.isPerfect ? (
                        <CheckCircle2 size={24} className="text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle size={24} className="text-rose-600 shrink-0" />
                      )}
                      <div>
                        <p
                          className={`text-base font-black ${
                            typingGrade.isPerfect ? 'text-emerald-900' : 'text-rose-900'
                          }`}
                        >
                          {typingGrade.isPerfect
                            ? 'Chính xác tuyệt đối!'
                            : 'Có vài chữ chưa khớp — đã lưu vào từ cần ôn!'}
                        </p>
                        <p className="text-xs font-bold text-slate-600">
                          Đúng {typingGrade.matchedCount}/{typingGrade.totalExpected} chữ Hán
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-3.5 py-1.5 rounded-xl text-sm font-black border-2 ${
                        typingGrade.accuracy === 100
                          ? 'bg-emerald-500 text-white border-emerald-600'
                          : typingGrade.accuracy >= 60
                            ? 'bg-amber-100 text-amber-800 border-amber-300'
                            : 'bg-rose-500 text-white border-rose-600'
                      }`}
                    >
                      Chính xác {typingGrade.accuracy}%
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      So sánh từng chữ Hán
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {typingGrade.tokens.map((token, idx) => {
                        if (token.status === 'correct') {
                          return (
                            <div
                              key={`tok-${idx}`}
                              className="px-3 py-2 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-900 flex flex-col items-center min-w-[52px]"
                            >
                              <span className="font-hanzi text-2xl font-bold leading-none">
                                {token.expected}
                              </span>
                              <span className="text-[10px] font-black text-emerald-700 mt-1">
                                Đúng
                              </span>
                            </div>
                          );
                        }
                        if (token.status === 'missing') {
                          return (
                            <div
                              key={`tok-${idx}`}
                              className="px-3 py-2 rounded-2xl bg-rose-100 border-2 border-rose-400 text-rose-900 flex flex-col items-center min-w-[52px]"
                            >
                              <span className="font-hanzi text-2xl font-bold leading-none">
                                {token.expected}
                              </span>
                              <span className="text-[10px] font-black text-rose-700 mt-1">
                                Thiếu
                              </span>
                            </div>
                          );
                        }
                        if (token.status === 'extra') {
                          return (
                            <div
                              key={`tok-${idx}`}
                              className="px-3 py-2 rounded-2xl bg-rose-100 border-2 border-rose-400 text-rose-900 flex flex-col items-center min-w-[52px]"
                            >
                              <span className="font-hanzi text-2xl font-bold leading-none line-through">
                                {token.actual}
                              </span>
                              <span className="text-[10px] font-black text-rose-700 mt-1">
                                Dư chữ
                              </span>
                            </div>
                          );
                        }
                        return (
                          <div
                            key={`tok-${idx}`}
                            className="px-3 py-2 rounded-2xl bg-rose-100 border-2 border-rose-400 text-rose-900 flex flex-col items-center min-w-[60px]"
                          >
                            <div className="flex items-center gap-1 leading-none">
                              <span className="font-hanzi text-lg font-bold line-through text-rose-500">
                                {token.actual}
                              </span>
                              <span className="text-xs font-black text-slate-400">→</span>
                              <span className="font-hanzi text-2xl font-bold text-emerald-800">
                                {token.expected}
                              </span>
                            </div>
                            <span className="text-[10px] font-black text-rose-700 mt-1">
                              Sai chữ
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 space-y-1">
                    <div className="font-hanzi text-2xl sm:text-3xl font-black text-slate-900">
                      {activeItem.hanzi}
                    </div>
                    <div className="text-sky-600 font-extrabold text-sm sm:text-base">
                      {activeItem.pinyin}
                    </div>
                    <div className="text-slate-600 font-semibold text-sm">
                      {activeItem.meaning}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={resetItemState}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-300 text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      <RotateCcw size={15} />
                      <span>Gõ lại câu này</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextItem}
                      className="btn-gamified inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      <span>Câu tiếp theo</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {activeChars.map((ch, idx) => {
                  const isDone = completedCharIndices.includes(idx) || wordCompleted;
                  const isCurrent = idx === safeCharIdx && !wordCompleted;
                  return (
                    <button
                      key={`blind-${idx}`}
                      type="button"
                      onClick={() => {
                        if (!wordCompleted) {
                          setActiveCharIdx(idx);
                        }
                      }}
                      className={`btn-gamified w-12 h-12 rounded-2xl border-2 font-hanzi text-xl font-bold flex items-center justify-center cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                          : isCurrent
                            ? 'bg-violet-500 text-white border-violet-700 border-b-4 shadow-xs'
                            : 'bg-slate-50 text-slate-400 border-slate-200'
                      }`}
                    >
                      {isDone ? ch : '?'}
                    </button>
                  );
                })}
              </div>

              {!wordCompleted ? (
                <>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-extrabold border border-slate-200">
                      Chữ {safeCharIdx + 1} / {activeChars.length}
                    </span>
                    <span className="px-3 py-1 rounded-xl bg-sky-50 text-sky-700 text-xs font-extrabold border border-sky-200">
                      Nét: {completedStrokes} / {totalStrokes || '?'}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${
                        wordMistakes + currentCharMistakes === 0
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      Tổng lỗi: {wordMistakes + currentCharMistakes}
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
                        <span className="text-xs font-extrabold">Đang tải dữ liệu nét...</span>
                      </div>
                    )}

                    {loadError && (
                      <div className="absolute inset-0 z-20 bg-white/95 p-5 flex flex-col items-center justify-center text-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                          <AlertTriangle size={22} />
                        </div>
                        <p className="text-xs font-bold text-slate-600">
                          Không tải được dữ liệu nét vẽ cho chữ này.
                        </p>
                        <button
                          type="button"
                          onClick={handleRetryCurrentChar}
                          className="btn-gamified px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-white border-b-4 border-amber-700 text-xs font-extrabold cursor-pointer"
                        >
                          Thử tải lại
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-slate-600 text-center max-w-md">
                    {boardFeedback}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleRetryCurrentChar}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-300 text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      <RotateCcw size={15} />
                      <span>Viết lại chữ này</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setWordCompleted(true)}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border-2 border-amber-300 text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      <Eye size={15} />
                      <span>Hiện đáp án</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="w-full max-w-lg rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 space-y-4 text-center">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500 text-white flex items-center justify-center">
                    <Sparkles size={24} />
                  </div>
                  <div className="space-y-1">
                    <div className="font-hanzi text-3xl sm:text-4xl font-black text-slate-900">
                      {activeItem.hanzi}
                    </div>
                    <div className="text-sky-600 font-extrabold text-base">
                      {activeItem.pinyin}
                    </div>
                    <div className="text-slate-700 font-semibold text-sm">
                      {activeItem.meaning}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border-2 border-emerald-200 text-xs font-extrabold text-emerald-800">
                    <span>Tổng lỗi nét của từ này: {wordMistakes}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={resetItemState}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-300 text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      <RotateCcw size={15} />
                      <span>Viết lại từ này</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextItem}
                      className="btn-gamified inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      <span>Câu tiếp theo</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
