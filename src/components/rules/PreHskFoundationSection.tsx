import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Lightbulb,
  ArrowRight,
  Layers,
  PenTool,
  HelpCircle,
  Volume2,
  AlertTriangle,
  Wand2,
  BookOpen,
  Hash,
  Search,
  Headphones,
  Shuffle,
} from 'lucide-react';
import {
  INITIAL_GROUPS,
  SEMI_VOWELS,
  FINAL_GROUPS,
  WHOLE_SYLLABLES,
  TONE_MARKS_INFO,
  TONE_PLACEMENT_RULES,
  BASIC_STROKES,
  STROKE_ORDER_RULES,
  COMMON_RADICALS,
  RADICAL_GROUP_META,
  BASIC_NUMBERS,
  LARGE_NUMBER_UNITS,
  SPECIAL_NUMBER_RULES,
  FOUNDATION_QUIZ,
  PINYIN_COMBINER_INITIALS,
  PINYIN_COMBINER_FINALS,
  combinePinyinSyllable,
  convertNumberToChinese,
  type NumberConvertMode,
  type RadicalGroupId,
} from '../../data/chineseFoundations';
import { AudioButton } from '../common/AudioButton';

type FoundationSubTab = 'initials' | 'finals' | 'tones' | 'writing' | 'numbers' | 'quiz';
type StrokeFilter = 'ALL' | '2-3' | '4-5' | '6+';
type NumberDrillLevel = 'basic' | 'hundreds' | 'large' | 'phone';

interface SubTabOption {
  id: FoundationSubTab;
  label: string;
  icon: React.ReactNode;
}

const SUB_TABS: SubTabOption[] = [
  { id: 'initials', label: 'Thanh mẫu (21)', icon: <Volume2 className="w-4 h-4" /> },
  { id: 'finals', label: 'Vận mẫu (36)', icon: <Layers className="w-4 h-4" /> },
  { id: 'tones', label: 'Ghép âm & Thanh điệu', icon: <Wand2 className="w-4 h-4" /> },
  { id: 'writing', label: 'Nét chữ & Bộ thủ (60)', icon: <PenTool className="w-4 h-4" /> },
  { id: 'numbers', label: 'Con số & Số đếm', icon: <Hash className="w-4 h-4" /> },
  { id: 'quiz', label: 'Kiểm tra nền tảng (12)', icon: <HelpCircle className="w-4 h-4" /> },
];

const NUMBER_MODE_OPTIONS: { value: NumberConvertMode; label: string }[] = [
  { value: 'cardinal', label: 'Số đếm' },
  { value: 'phone', label: 'Số điện thoại / Phòng' },
  { value: 'ordinal', label: 'Số thứ tự (第)' },
  { value: 'currency', label: 'Tiền tệ (元/块)' },
];

const NUMBER_PRESETS: { label: string; value: string; mode: NumberConvertMode }[] = [
  { label: '2026', value: '2026', mode: 'cardinal' },
  { label: '10.050', value: '10050', mode: 'cardinal' },
  { label: '3.14', value: '3.14', mode: 'cardinal' },
  { label: '1381027', value: '1381027', mode: 'phone' },
  { label: 'Thứ 2', value: '2', mode: 'ordinal' },
  { label: '15.8 tệ', value: '15.8', mode: 'currency' },
];

interface NumberDrillItem {
  displayArabic: string;
  hanzi: string;
  pinyin: string;
  options: string[];
}

function buildNumberDrillItem(level: NumberDrillLevel, seed: number): NumberDrillItem {
  const pool: Record<NumberDrillLevel, string[]> = {
    basic: ['7', '12', '18', '24', '36', '45', '59', '68', '73', '82', '90', '99'],
    hundreds: ['105', '208', '350', '412', '609', '820', '1008', '2050', '3600', '5019', '7840', '9002'],
    large: ['10000', '12500', '20080', '35000', '50800', '88000', '105000', '250000'],
    phone: ['13801', '15907', '18612', '301', '401', '710', '119', '120'],
  };
  const list = pool[level];
  const targetIdx = Math.abs(seed) % list.length;
  const targetRaw = list[targetIdx];
  const mode: NumberConvertMode = level === 'phone' ? 'phone' : 'cardinal';
  const converted = convertNumberToChinese(targetRaw, mode);

  const distractors: string[] = [];
  for (let i = 1; i < list.length && distractors.length < 3; i += 1) {
    const candidate = list[(targetIdx + i * 3) % list.length];
    if (candidate !== targetRaw && !distractors.includes(candidate)) {
      distractors.push(candidate);
    }
  }

  const options = [targetRaw, ...distractors];
  const shift = Math.abs(seed) % options.length;
  const rotated = [...options.slice(shift), ...options.slice(0, shift)];

  return {
    displayArabic: targetRaw,
    hanzi: converted.hanzi,
    pinyin: converted.pinyin,
    options: rotated,
  };
}

const ChineseHandGestureSvg: React.FC<{ value: number }> = ({ value }) => {
  const strokeClass = 'text-teal-700';
  const fillClass = 'fill-teal-50';
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-14 h-14 shrink-0"
      role="img"
      aria-label={`Cử chỉ tay biểu thị số ${value}`}
    >
      <rect x="6" y="6" width="68" height="68" rx="16" className={`${fillClass} stroke-teal-200`} strokeWidth="2" />
      {value === 0 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="3.5" fill="none" strokeLinecap="round">
          <circle cx="40" cy="40" r="15" />
          <path d="M 33 49 Q 40 55 47 49" />
        </g>
      )}
      {value === 1 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="4" fill="none" strokeLinecap="round">
          <rect x="26" y="42" width="28" height="20" rx="8" />
          <line x1="34" y1="42" x2="34" y2="16" />
        </g>
      )}
      {value === 2 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="4" fill="none" strokeLinecap="round">
          <rect x="26" y="44" width="28" height="18" rx="8" />
          <line x1="34" y1="44" x2="28" y2="16" />
          <line x1="44" y1="44" x2="50" y2="16" />
        </g>
      )}
      {value === 3 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="3.6" fill="none" strokeLinecap="round">
          <circle cx="29" cy="50" r="7" />
          <line x1="38" y1="44" x2="38" y2="16" />
          <line x1="47" y1="44" x2="49" y2="18" />
          <line x1="55" y1="46" x2="60" y2="24" />
        </g>
      )}
      {value === 4 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="3.5" fill="none" strokeLinecap="round">
          <rect x="24" y="44" width="32" height="18" rx="7" />
          <line x1="28" y1="44" x2="26" y2="18" />
          <line x1="36" y1="44" x2="36" y2="15" />
          <line x1="44" y1="44" x2="45" y2="16" />
          <line x1="52" y1="44" x2="55" y2="21" />
        </g>
      )}
      {value === 5 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="3.4" fill="none" strokeLinecap="round">
          <rect x="25" y="44" width="30" height="18" rx="7" />
          <line x1="25" y1="50" x2="14" y2="38" />
          <line x1="29" y1="44" x2="26" y2="18" />
          <line x1="37" y1="44" x2="37" y2="15" />
          <line x1="45" y1="44" x2="47" y2="17" />
          <line x1="53" y1="44" x2="58" y2="23" />
        </g>
      )}
      {value === 6 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="3.8" fill="none" strokeLinecap="round">
          <rect x="28" y="38" width="24" height="22" rx="8" />
          <line x1="28" y1="46" x2="14" y2="30" />
          <line x1="52" y1="44" x2="65" y2="26" />
        </g>
      )}
      {value === 7 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="3.6" fill="none" strokeLinecap="round">
          <path d="M 24 58 L 28 36 L 40 20 L 52 36 L 56 58 Z" />
          <line x1="40" y1="20" x2="40" y2="42" />
        </g>
      )}
      {value === 8 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="4" fill="none" strokeLinecap="round">
          <rect x="30" y="40" width="24" height="20" rx="8" />
          <line x1="30" y1="48" x2="14" y2="48" />
          <line x1="34" y1="40" x2="34" y2="16" />
        </g>
      )}
      {value === 9 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="4" fill="none" strokeLinecap="round">
          <rect x="26" y="44" width="28" height="18" rx="8" />
          <path d="M 38 44 L 38 24 Q 38 16 47 18 Q 52 20 50 28" />
        </g>
      )}
      {value === 10 && (
        <g stroke="currentColor" className={strokeClass} strokeWidth="4.2" fill="none" strokeLinecap="round">
          <line x1="22" y1="40" x2="58" y2="40" />
          <line x1="40" y1="20" x2="40" y2="60" />
        </g>
      )}
    </svg>
  );
};

const TONE_OPTIONS: { value: 1 | 2 | 3 | 4; label: string; symbol: string }[] = [
  { value: 1, label: 'Thanh 1', symbol: '—' },
  { value: 2, label: 'Thanh 2', symbol: '╱' },
  { value: 3, label: 'Thanh 3', symbol: '∨' },
  { value: 4, label: 'Thanh 4', symbol: '╲' },
];

export const PreHskFoundationSection: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<FoundationSubTab>('initials');
  const [selectedInitial, setSelectedInitial] = useState<string>('l');
  const [selectedFinal, setSelectedFinal] = useState<string>('iu');
  const [selectedTone, setSelectedTone] = useState<1 | 2 | 3 | 4>(2);

  const [radicalSearch, setRadicalSearch] = useState<string>('');
  const [radicalGroupFilter, setRadicalGroupFilter] = useState<'ALL' | RadicalGroupId>('ALL');
  const [radicalStrokeFilter, setRadicalStrokeFilter] = useState<StrokeFilter>('ALL');
  const [radicalQuizOpen, setRadicalQuizOpen] = useState<boolean>(false);
  const [radicalQuizIndex, setRadicalQuizIndex] = useState<number>(0);
  const [radicalQuizSelected, setRadicalQuizSelected] = useState<string | null>(null);
  const [radicalQuizScore, setRadicalQuizScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });

  const [numberInput, setNumberInput] = useState<string>('2026');
  const [numberMode, setNumberMode] = useState<NumberConvertMode>('cardinal');
  const [drillLevel, setDrillLevel] = useState<NumberDrillLevel>('basic');
  const [drillSeed, setDrillSeed] = useState<number>(1);
  const [drillSelected, setDrillSelected] = useState<string | null>(null);
  const [drillScore, setDrillScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = window.sessionStorage.getItem('hq_foundation_quiz_v1');
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (parsed && typeof parsed === 'object') {
          return parsed as Record<string, string>;
        }
      }
    } catch {
      void 0;
    }
    return {};
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem('hq_foundation_quiz_v1', JSON.stringify(quizAnswers));
    } catch {
      void 0;
    }
  }, [quizAnswers]);

  const combineResult = useMemo(
    () => combinePinyinSyllable(selectedInitial, selectedFinal, selectedTone),
    [selectedInitial, selectedFinal, selectedTone]
  );

  const convertedNumber = useMemo(
    () => convertNumberToChinese(numberInput, numberMode),
    [numberInput, numberMode]
  );

  const currentDrill = useMemo(
    () => buildNumberDrillItem(drillLevel, drillSeed),
    [drillLevel, drillSeed]
  );

  const filteredRadicals = useMemo(() => {
    const query = radicalSearch.trim().toLowerCase();
    return COMMON_RADICALS.filter((rad) => {
      if (radicalGroupFilter !== 'ALL' && rad.group !== radicalGroupFilter) {
        return false;
      }
      if (radicalStrokeFilter === '2-3' && (rad.strokes < 2 || rad.strokes > 3)) {
        return false;
      }
      if (radicalStrokeFilter === '4-5' && (rad.strokes < 4 || rad.strokes > 5)) {
        return false;
      }
      if (radicalStrokeFilter === '6+' && rad.strokes < 6) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        rad.symbol.toLowerCase().includes(query) ||
        rad.viName.toLowerCase().includes(query) ||
        rad.hanziName.toLowerCase().includes(query) ||
        rad.pinyin.toLowerCase().includes(query) ||
        rad.originMeaning.toLowerCase().includes(query) ||
        rad.examples.some(
          (ex) =>
            ex.hanzi.includes(query) ||
            ex.pinyin.toLowerCase().includes(query) ||
            ex.meaning.toLowerCase().includes(query)
        )
      );
    });
  }, [radicalSearch, radicalGroupFilter, radicalStrokeFilter]);

  const radicalQuizQuestion = useMemo(() => {
    const target = COMMON_RADICALS[radicalQuizIndex % COMMON_RADICALS.length];
    const distractors: string[] = [];
    for (let i = 1; i < COMMON_RADICALS.length && distractors.length < 3; i += 1) {
      const candidate = COMMON_RADICALS[(radicalQuizIndex + i * 7) % COMMON_RADICALS.length];
      if (candidate.originMeaning !== target.originMeaning && !distractors.includes(candidate.originMeaning)) {
        distractors.push(candidate.originMeaning);
      }
    }
    const rawOptions = [target.originMeaning, ...distractors];
    const shift = radicalQuizIndex % rawOptions.length;
    const options = [...rawOptions.slice(shift), ...rawOptions.slice(0, shift)];
    return { target, options };
  }, [radicalQuizIndex]);

  const handleSelectRadicalQuizOption = (option: string) => {
    if (radicalQuizSelected !== null) {
      return;
    }
    setRadicalQuizSelected(option);
    const isRight = option === radicalQuizQuestion.target.originMeaning;
    setRadicalQuizScore((prev) => ({
      correct: prev.correct + (isRight ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextRadicalQuiz = () => {
    setRadicalQuizSelected(null);
    setRadicalQuizIndex((prev) => (prev + 5) % COMMON_RADICALS.length);
  };

  const handleSelectDrillOption = (option: string) => {
    if (drillSelected !== null) {
      return;
    }
    setDrillSelected(option);
    const isRight = option === currentDrill.displayArabic;
    setDrillScore((prev) => ({
      correct: prev.correct + (isRight ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextDrill = () => {
    setDrillSelected(null);
    setDrillSeed((prev) => prev + 1);
  };

  const quizScore = useMemo(
    () =>
      FOUNDATION_QUIZ.filter(
        (q) => quizAnswers[q.id] === q.correctAnswer
      ).length,
    [quizAnswers]
  );

  const answeredCount = Object.keys(quizAnswers).length;
  const quizPercent = Math.round((quizScore / FOUNDATION_QUIZ.length) * 100);

  const handleSelectQuizAnswer = (questionId: string, option: string) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleResetQuizQuestion = (questionId: string) => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleResetAllQuiz = () => {
    setQuizAnswers({});
  };

  const handleQuickPreset = (initial: string, final: string, tone: 1 | 2 | 3 | 4) => {
    setSelectedInitial(initial);
    setSelectedFinal(final);
    setSelectedTone(tone);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-slate-200 bg-white p-2.5 sm:p-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {SUB_TABS.map((tab) => {
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSubTab(tab.id)}
                className={`btn-gamified inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  isActive
                    ? 'bg-teal-600 text-white border-teal-700 border-b-4 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSubTab === 'initials' && (
        <div className="space-y-6">
          <div className="rounded-2xl border-2 border-teal-200 bg-teal-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-800">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Mẹo nhớ nhanh 21 thanh mẫu</span>
              </div>
              <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                Thanh mẫu đứng đầu mỗi âm tiết tiếng Trung (giống phụ âm đầu). Hãy đặc biệt chú ý{' '}
                <span className="font-extrabold text-amber-800">6 âm bật hơi mạnh</span>: p, t, k, q, c, ch.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold shrink-0 self-start sm:self-center">
              <Sparkles className="w-3.5 h-3.5" />
              Nhãn Bật hơi = đẩy luồng hơi mạnh
            </span>
          </div>

          {INITIAL_GROUPS.map((group) => (
            <section key={group.id} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 px-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-extrabold ${group.badgeClass}`}>
                      {group.badge}
                    </span>
                    <span className="font-hanzi text-xs font-bold text-slate-500">{group.hanziTitle}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">{group.title}</h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">{group.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {group.initials.map((item) => (
                  <article
                    key={item.pinyin}
                    className={`rounded-2xl border-2 bg-white p-4 flex flex-col justify-between gap-3 transition-shadow hover:shadow-sm ${group.borderClass}`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center justify-center min-w-[44px] h-11 px-2.5 rounded-xl border-2 text-2xl font-black ${group.pillClass}`}>
                            {item.pinyin}
                          </span>
                          {item.aspirated && (
                            <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-extrabold">
                              Bật hơi
                            </span>
                          )}
                        </div>
                        <AudioButton text={item.exampleHanzi} size="sm" variant="subtle" />
                      </div>

                      <p className="text-xs font-extrabold text-slate-800 leading-snug">
                        {item.viApprox}
                      </p>
                      <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                        {item.tip}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-hanzi text-lg font-bold text-slate-900 mr-2">
                          {item.exampleHanzi}
                        </span>
                        <span className="text-xs font-extrabold text-teal-700">{item.examplePinyin}</span>
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 truncate">{item.exampleMeaning}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="space-y-3 pt-2">
            <div className="px-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg border bg-indigo-100 text-indigo-800 border-indigo-200 text-xs font-extrabold">
                  Đặc biệt
                </span>
                <span className="text-xs font-bold text-slate-500">Không có thanh mẫu đứng trước</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                2 Bán nguyên âm dẫn đầu (y, w)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {SEMI_VOWELS.map((semi) => (
                <article
                  key={semi.pinyin}
                  className="rounded-2xl border-2 border-indigo-200 bg-white p-5 space-y-3.5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-2xl font-black text-indigo-700 shrink-0">
                      {semi.pinyin}
                    </span>
                    <div className="space-y-0.5">
                      <h3 className="text-base font-extrabold text-slate-900">{semi.roleTitle}</h3>
                      <p className="text-xs font-bold text-indigo-700">{semi.viApprox}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed">
                    {semi.rule}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {semi.examples.map((ex) => (
                      <div
                        key={ex.written}
                        className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex flex-col gap-1.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-700">
                            <span>{ex.raw}</span>
                            <ArrowRight className="w-3 h-3 text-indigo-500" />
                            <span className="text-indigo-700">{ex.written}</span>
                          </span>
                          <AudioButton text={ex.hanzi} size="sm" variant="subtle" />
                        </div>
                        <div className="flex items-baseline justify-between gap-1">
                          <span className="font-hanzi text-lg font-bold text-slate-900">{ex.hanzi}</span>
                          <span className="text-[11px] font-bold text-slate-500">{ex.pinyin} · {ex.meaning}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSubTab === 'finals' && (
        <div className="space-y-6">
          {FINAL_GROUPS.map((group) => {
            const frontNasals = group.id === 'nasal' ? group.finals.filter((f) => f.subGroup === 'front') : [];
            const backNasals = group.id === 'nasal' ? group.finals.filter((f) => f.subGroup === 'back') : [];

            const renderFinalCard = (item: (typeof group.finals)[number]) => (
              <article
                key={item.pinyin}
                className={`rounded-2xl border-2 bg-white p-4 flex flex-col justify-between gap-3 ${group.borderClass}`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-xl border-2 text-lg font-black ${group.pillClass}`}>
                      {item.pinyin}
                    </span>
                    <AudioButton text={item.exampleHanzi} size="sm" variant="subtle" />
                  </div>
                  <p className="text-xs font-extrabold text-slate-800 leading-snug">{item.viApprox}</p>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">{item.tip}</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-hanzi text-lg font-bold text-slate-900 mr-2">
                      {item.exampleHanzi}
                    </span>
                    <span className="text-xs font-extrabold text-sky-700">{item.examplePinyin}</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 truncate">{item.exampleMeaning}</span>
                </div>
              </article>
            );

            return (
              <section key={group.id} className="space-y-3">
                <div className="px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-extrabold ${group.badgeClass}`}>
                      {group.badge}
                    </span>
                    <span className="font-hanzi text-xs font-bold text-slate-500">{group.hanziTitle}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">{group.title}</h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">{group.subtitle}</p>
                </div>

                {group.id === 'nasal' ? (
                  <div className="space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-extrabold text-amber-900 px-1">
                        8 Âm mũi trước (-n: đầu lưỡi chạm lợi trên)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {frontNasals.map(renderFinalCard)}
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      <h3 className="text-sm font-extrabold text-amber-900 px-1">
                        8 Âm mũi sau (-ng: vang sâu trong cuống họng)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {backNasals.map(renderFinalCard)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                    {group.finals.map(renderFinalCard)}
                  </div>
                )}
              </section>
            );
          })}

          <section className="space-y-3 pt-2">
            <div className="px-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg border bg-violet-100 text-violet-800 border-violet-200 text-xs font-extrabold">
                  16 âm tiết
                </span>
                <span className="font-hanzi text-xs font-bold text-slate-500">整体认读音节</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                16 Âm tiết đọc thẳng (không đánh vần tách âm)
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                Gặp những tổ hợp này bạn đọc liền thành một âm duy nhất, không ghép thanh mẫu + vận mẫu từng phần.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {WHOLE_SYLLABLES.map((item) => (
                <div
                  key={item.pinyin}
                  className="rounded-2xl border-2 border-violet-200 bg-white p-3.5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-lg font-black text-violet-700">{item.pinyin}</span>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="font-hanzi text-xl font-bold text-slate-900">{item.exampleHanzi}</span>
                        <span className="text-xs font-bold text-slate-500">{item.exampleMeaning}</span>
                      </div>
                    </div>
                    <AudioButton text={item.exampleHanzi} size="sm" variant="subtle" />
                  </div>
                  <p className="text-[11px] font-semibold text-slate-600 leading-snug">{item.note}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSubTab === 'tones' && (
        <div className="space-y-6">
          <section className="rounded-2xl border-2 border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Biểu đồ cao độ 4 thanh điệu tiếng Trung
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  Thang giọng chia làm 5 mức từ thấp nhất (1) đến cao nhất (5) giúp bạn hình dung hướng đi của giọng nói.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span className="inline-flex items-center gap-1.5 text-sky-600">
                  <span className="w-3 h-1 rounded-full bg-sky-600 inline-block" /> T1 (55)
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600">
                  <span className="w-3 h-1 rounded-full bg-emerald-600 inline-block" /> T2 (35)
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-600">
                  <span className="w-3 h-1 rounded-full bg-amber-600 inline-block" /> T3 (214)
                </span>
                <span className="inline-flex items-center gap-1.5 text-rose-600">
                  <span className="w-3 h-1 rounded-full bg-rose-600 inline-block" /> T4 (51)
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 640 210"
                className="w-full min-w-[460px] h-auto"
                role="img"
                aria-label="Biểu đồ đường cao độ 4 thanh điệu tiếng Trung"
              >
                {[
                  { level: 5, y: 26, label: '5 (Cao nhất)' },
                  { level: 4, y: 64, label: '4 (Khá cao)' },
                  { level: 3, y: 102, label: '3 (Vừa)' },
                  { level: 2, y: 140, label: '2 (Thấp)' },
                  { level: 1, y: 178, label: '1 (Đáy)' },
                ].map((row) => (
                  <g key={row.level}>
                    <line
                      x1="100"
                      y1={row.y}
                      x2="600"
                      y2={row.y}
                      stroke="currentColor"
                      strokeDasharray={row.level === 1 || row.level === 5 ? undefined : '5 5'}
                      strokeWidth="1.5"
                      className="text-slate-200"
                    />
                    <text
                      x="88"
                      y={row.y + 4}
                      textAnchor="end"
                      fill="currentColor"
                      className="text-slate-500"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {row.label}
                    </text>
                  </g>
                ))}

                <path
                  d="M 120 26 L 570 26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-sky-600"
                />
                <path
                  d="M 120 102 Q 345 64 570 26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-emerald-600"
                />
                <path
                  d="M 120 140 Q 290 194 345 178 Q 445 148 570 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-amber-600"
                />
                <path
                  d="M 120 26 L 570 178"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="text-rose-600"
                />

                <text x="580" y="30" fill="currentColor" className="text-sky-600" fontSize="13" fontWeight="800">55</text>
                <text x="580" y="48" fill="currentColor" className="text-emerald-600" fontSize="13" fontWeight="800">35</text>
                <text x="580" y="68" fill="currentColor" className="text-amber-600" fontSize="13" fontWeight="800">214</text>
                <text x="580" y="182" fill="currentColor" className="text-rose-600" fontSize="13" fontWeight="800">51</text>
              </svg>
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TONE_MARKS_INFO.map((tone) => (
              <article
                key={tone.id}
                className={`rounded-2xl border-2 bg-white p-4 flex flex-col justify-between gap-3 ${tone.borderClass}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-lg border text-[11px] font-extrabold ${tone.badgeClass}`}>
                      {tone.contour}
                    </span>
                    <AudioButton text={tone.exampleHanzi} size="sm" variant="subtle" />
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-2 py-1.5">
                    <svg viewBox="0 0 120 66" className="w-full h-12" aria-hidden="true">
                      <line x1="8" y1="12" x2="112" y2="12" stroke="currentColor" strokeWidth="1" className="text-slate-200" />
                      <line x1="8" y1="34" x2="112" y2="34" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="text-slate-200" />
                      <line x1="8" y1="54" x2="112" y2="54" stroke="currentColor" strokeWidth="1" className="text-slate-200" />
                      {tone.toneNumber === 0 ? (
                        <circle cx="60" cy="34" r="5" fill="currentColor" className={tone.strokeColorClass} />
                      ) : (
                        <path
                          d={tone.svgPath}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          className={tone.strokeColorClass}
                        />
                      )}
                    </svg>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900">{tone.name}</h3>
                  <p className="text-xs font-semibold text-slate-600 leading-relaxed">{tone.viDescription}</p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-center">
                  <span className="font-hanzi text-2xl font-bold text-slate-900 block leading-tight">
                    {tone.exampleHanzi}
                  </span>
                  <span className="text-xs font-extrabold text-teal-700">{tone.examplePinyin}</span>
                  <span className="text-[11px] font-bold text-slate-500 block">{tone.exampleMeaning}</span>
                </div>
              </article>
            ))}
          </div>

          <section className="rounded-2xl border-2 border-indigo-200 bg-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  <Wand2 className="w-4 h-4" />
                  <span>Phòng thí nghiệm ghép âm tương tác</span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Chọn Thanh mẫu + Vận mẫu + Thanh điệu để xem cách viết đúng
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500 mr-1">Thử nhanh:</span>
                {[
                  { label: 'j + ü', i: 'j', f: 'ü', t: 4 as const },
                  { label: 'n + ü', i: 'n', f: 'ü', t: 3 as const },
                  { label: 'l + iu', i: 'l', f: 'iu', t: 2 as const },
                  { label: 'h + ui', i: 'h', f: 'ui', t: 4 as const },
                  { label: 'không + ü', i: '', f: 'ü', t: 2 as const },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handleQuickPreset(preset.i, preset.f, preset.t)}
                    className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold cursor-pointer transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    1. Chọn Thanh mẫu
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PINYIN_COMBINER_INITIALS.map((init) => {
                      const active = selectedInitial === init;
                      return (
                        <button
                          key={init || 'none'}
                          type="button"
                          onClick={() => setSelectedInitial(init)}
                          className={`px-2.5 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                            active
                              ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {init === '' ? 'Không có' : init}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    2. Chọn Vận mẫu
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PINYIN_COMBINER_FINALS.map((fin) => {
                      const active = selectedFinal === fin;
                      return (
                        <button
                          key={fin}
                          type="button"
                          onClick={() => setSelectedFinal(fin)}
                          className={`px-3 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                            active
                              ? 'bg-sky-600 text-white border-sky-700 shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {fin}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    3. Chọn Thanh điệu
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {TONE_OPTIONS.map((tone) => {
                      const active = selectedTone === tone.value;
                      return (
                        <button
                          key={tone.value}
                          type="button"
                          onClick={() => setSelectedTone(tone.value)}
                          className={`btn-gamified px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                            active
                              ? 'bg-amber-400 text-slate-900 border-amber-600 border-b-4'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <span>{tone.label}</span>
                          <span className="font-black">({tone.symbol})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  className={`rounded-2xl border-2 p-5 h-full flex flex-col justify-between gap-4 ${
                    combineResult.isValid
                      ? 'bg-emerald-50/60 border-emerald-300'
                      : 'bg-amber-50/70 border-amber-300'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-600">
                        {selectedInitial === '' ? '(không)' : selectedInitial} + {selectedFinal} + T{selectedTone}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${
                          combineResult.isValid
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                            : 'bg-amber-100 text-amber-900 border-amber-200'
                        }`}
                      >
                        {combineResult.isValid ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Tổ hợp hợp lệ
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Ít gặp / không dùng
                          </>
                        )}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 text-center space-y-2">
                      <p className="text-4xl sm:text-5xl font-black text-slate-900 tracking-wide">
                        {combineResult.tonedSyllable}
                      </p>
                      {combineResult.sample ? (
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <span className="font-hanzi text-2xl font-bold text-teal-700">
                            {combineResult.sample.hanzi}
                          </span>
                          <span className="text-sm font-bold text-slate-600">
                            — {combineResult.sample.meaning}
                          </span>
                        </div>
                      ) : combineResult.isValid ? (
                        <p className="text-xs font-semibold text-slate-500">
                          Âm tiết đúng quy tắc Pinyin nhưng chưa gắn chữ Hán mẫu riêng.
                        </p>
                      ) : (
                        <p className="text-xs font-semibold text-amber-800 leading-relaxed">
                          {selectedInitial === '' && selectedFinal === 'ong'
                            ? 'Vận mẫu "ong" không đứng độc lập thành âm tiết trong tiếng Trung (dạng gần nhất là "weng").'
                            : 'Tổ hợp này hiếm hoặc không tồn tại trong tiếng Trung phổ thông. Bạn hãy thử đổi thanh mẫu hoặc vận mẫu khác nhé!'}
                        </p>
                      )}
                    </div>

                    {combineResult.notes.length > 0 && (
                      <ul className="space-y-1.5">
                        {combineResult.notes.map((note, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs font-bold text-slate-700 leading-relaxed">
                            <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {combineResult.isValid && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <AudioButton
                        text={combineResult.sample ? combineResult.sample.hanzi : combineResult.tonedSyllable}
                        size="md"
                        variant="primary"
                        label="Nghe chuẩn (1.0x)"
                        speechRate={1.0}
                      />
                      <AudioButton
                        text={combineResult.sample ? combineResult.sample.hanzi : combineResult.tonedSyllable}
                        size="md"
                        variant="pill"
                        label="Nghe chậm (0.75x)"
                        speechRate={0.75}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <div className="px-1">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Quy tắc đặt dấu thanh điệu
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                Chỉ cần nhớ đúng 3 ý ngắn này là bạn đặt dấu chính xác mọi âm tiết Pinyin.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {TONE_PLACEMENT_RULES.map((rule) => (
                <article
                  key={rule.id}
                  className="rounded-2xl border-2 border-slate-200 bg-white p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="inline-flex px-2.5 py-0.5 rounded-lg bg-teal-100 text-teal-800 border border-teal-200 text-xs font-extrabold">
                      {rule.priority}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">{rule.title}</h3>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">{rule.description}</p>
                  </div>
                  <div className="space-y-1.5 pt-1">
                    {rule.examples.map((ex) => (
                      <div
                        key={ex.correct}
                        className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="font-semibold text-slate-500">{ex.raw}</span>
                        <div className="text-right shrink-0">
                          <span className="font-black text-teal-700 text-sm mr-1.5">{ex.correct}</span>
                          <span className="text-[11px] font-bold text-slate-500">{ex.meaning}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSubTab === 'writing' && (
        <div className="space-y-7">
          <section className="space-y-3">
            <div className="px-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg border bg-emerald-100 text-emerald-800 border-emerald-200 text-xs font-extrabold">
                  8 nét gốc
                </span>
                <span className="font-hanzi text-xs font-bold text-slate-500">基本笔画</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                8 Nét cơ bản tạo nên mọi chữ Hán
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {BASIC_STROKES.map((stroke) => (
                <article
                  key={stroke.id}
                  className="rounded-2xl border-2 border-emerald-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-50 border-2 border-emerald-200 font-hanzi text-3xl font-bold text-emerald-800">
                        {stroke.symbol}
                      </span>
                      <AudioButton text={stroke.exampleHanzi} size="sm" variant="subtle" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {stroke.viName}{' '}
                        <span className="font-hanzi text-sm text-emerald-700">({stroke.hanziName})</span>
                      </h3>
                      <p className="text-xs font-bold text-slate-500">{stroke.pinyin}</p>
                    </div>
                    <p className="text-xs font-extrabold text-slate-700 leading-snug">{stroke.direction}</p>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">{stroke.tip}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-hanzi text-lg font-bold text-slate-900 mr-2">{stroke.exampleHanzi}</span>
                      <span className="text-xs font-extrabold text-emerald-700">{stroke.examplePinyin}</span>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">{stroke.exampleMeaning}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="px-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg border bg-sky-100 text-sky-800 border-sky-200 text-xs font-extrabold">
                  7 quy tắc vàng
                </span>
                <span className="font-hanzi text-xs font-bold text-slate-500">笔顺规则</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                7 Quy tắc thuận bút giúp viết chữ cân đối
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {STROKE_ORDER_RULES.map((rule) => (
                <article
                  key={rule.id}
                  className="rounded-2xl border-2 border-sky-200 bg-white p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-sky-600 text-white text-sm font-black shrink-0">
                          {rule.order}
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                            {rule.title}
                          </h3>
                          <span className="font-hanzi text-xs font-bold text-slate-500">{rule.hanziTitle}</span>
                        </div>
                      </div>
                      <AudioButton text={rule.exampleHanzi} size="sm" variant="subtle" />
                    </div>

                    <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2 flex items-center gap-3">
                      <span className="font-hanzi text-3xl font-bold text-slate-900">{rule.exampleHanzi}</span>
                      <div>
                        <p className="text-xs font-extrabold text-sky-800">{rule.examplePinyin}</p>
                        <p className="text-xs font-bold text-slate-600">{rule.exampleMeaning}</p>
                      </div>
                    </div>

                    <ol className="space-y-1">
                      {rule.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700 leading-relaxed">
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-slate-100 text-slate-600 text-[10px] font-extrabold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <p className="text-[11px] font-bold text-slate-500 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200">
                    {rule.tip}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg border bg-amber-100 text-amber-900 border-amber-200 text-xs font-extrabold">
                    {COMMON_RADICALS.length} bộ thủ thông dụng HSK 1–6
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Đoán nghĩa &amp; chiết tự nhanh khi học chữ Hán mới
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                  Bộ thủ chữ Hán nền tảng &amp; mở rộng
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setRadicalQuizOpen((prev) => !prev);
                  setRadicalQuizSelected(null);
                }}
                className={`btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer shrink-0 ${
                  radicalQuizOpen
                    ? 'bg-amber-500 text-white border-amber-700 border-b-4'
                    : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                }`}
              >
                <Shuffle className="w-4 h-4" />
                <span>{radicalQuizOpen ? 'Đóng luyện đoán nghĩa' : 'Luyện đoán nghĩa bộ thủ nhanh'}</span>
              </button>
            </div>

            {radicalQuizOpen && (
              <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Trắc nghiệm đoán nghĩa bộ thủ nhanh</span>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-white border border-amber-200 text-xs font-extrabold text-amber-900">
                    Đúng {radicalQuizScore.correct} / {radicalQuizScore.total} câu
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white rounded-2xl border-2 border-amber-200 p-4">
                  <span className="inline-flex items-center justify-center min-w-[76px] h-20 px-3 rounded-2xl bg-amber-50 border-2 border-amber-200 font-hanzi text-4xl font-bold text-amber-900 shrink-0">
                    {radicalQuizQuestion.target.symbol}
                  </span>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500">
                      <span className="font-hanzi">{radicalQuizQuestion.target.hanziName}</span> · {radicalQuizQuestion.target.pinyin} · {radicalQuizQuestion.target.strokes} nét
                    </p>
                    <h3 className="text-base font-extrabold text-slate-900">
                      Bộ thủ "{radicalQuizQuestion.target.viName}" gợi ý nhóm nghĩa nào?
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {radicalQuizQuestion.options.map((opt) => {
                    const isSelected = radicalQuizSelected === opt;
                    const isRight = opt === radicalQuizQuestion.target.originMeaning;
                    let btnClass = 'bg-white hover:bg-amber-50 border-slate-200 text-slate-800 border-b-4';
                    if (radicalQuizSelected !== null) {
                      if (isRight) {
                        btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 border-b-4';
                      } else if (isSelected) {
                        btnClass = 'bg-rose-50 border-rose-400 text-rose-900 border-b-4';
                      } else {
                        btnClass = 'bg-white/60 border-slate-200 text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={radicalQuizSelected !== null}
                        onClick={() => handleSelectRadicalQuizOption(opt)}
                        className={`btn-gamified px-3.5 py-3 rounded-xl border-2 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnClass}`}
                      >
                        <span>{opt}</span>
                        {radicalQuizSelected !== null && isRight && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {radicalQuizSelected !== null && isSelected && !isRight && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {radicalQuizSelected !== null && (
                  <div className="rounded-xl bg-white border-2 border-amber-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1 text-xs font-semibold text-slate-700">
                      <p className="font-extrabold text-amber-900">{radicalQuizQuestion.target.tip}</p>
                      <p>
                        Ví dụ:{' '}
                        {radicalQuizQuestion.target.examples
                          .map((ex) => `${ex.hanzi} (${ex.pinyin} - ${ex.meaning})`)
                          .join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextRadicalQuiz}
                      className="btn-gamified inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-extrabold border-b-4 border-teal-800 shrink-0 cursor-pointer"
                    >
                      <span>Câu tiếp theo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={radicalSearch}
                    onChange={(e) => setRadicalSearch(e.target.value)}
                    placeholder="Tìm bộ thủ (ví dụ: 氵, thủy, tâm, bệnh, xe, tiền...)"
                    className="w-full pl-10 pr-4 py-2 rounded-xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-teal-500 focus:outline-none text-xs sm:text-sm font-semibold text-slate-800"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-extrabold text-slate-400 mr-1">Số nét:</span>
                  {(
                    [
                      { value: 'ALL', label: 'Tất cả' },
                      { value: '2-3', label: '2–3 nét' },
                      { value: '4-5', label: '4–5 nét' },
                      { value: '6+', label: '6+ nét' },
                    ] as { value: StrokeFilter; label: string }[]
                  ).map((st) => (
                    <button
                      key={st.value}
                      type="button"
                      onClick={() => setRadicalStrokeFilter(st.value)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-extrabold cursor-pointer ${
                        radicalStrokeFilter === st.value
                          ? 'bg-teal-600 text-white border-teal-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setRadicalGroupFilter('ALL')}
                  className={`px-3 py-1 rounded-xl border text-xs font-extrabold cursor-pointer ${
                    radicalGroupFilter === 'ALL'
                      ? 'bg-amber-500 text-white border-amber-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Tất cả ({COMMON_RADICALS.length})
                </button>
                {RADICAL_GROUP_META.map((grp) => {
                  const grpCount = COMMON_RADICALS.filter((r) => r.group === grp.id).length;
                  const active = radicalGroupFilter === grp.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setRadicalGroupFilter(grp.id)}
                      className={`px-3 py-1 rounded-xl border text-xs font-extrabold cursor-pointer ${
                        active
                          ? 'bg-amber-500 text-white border-amber-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {grp.label} ({grpCount})
                    </button>
                  );
                })}
                <span className="ml-auto text-xs font-bold text-slate-500">
                  Hiển thị {filteredRadicals.length} / {COMMON_RADICALS.length} bộ thủ
                </span>
              </div>
            </div>

            {filteredRadicals.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
                <p className="text-sm font-extrabold text-slate-700">
                  Không tìm thấy bộ thủ nào khớp với từ khóa hiện tại.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRadicalSearch('');
                    setRadicalGroupFilter('ALL');
                    setRadicalStrokeFilter('ALL');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer"
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredRadicals.map((rad) => {
                  const groupMeta = RADICAL_GROUP_META.find((g) => g.id === rad.group);
                  return (
                    <article
                      key={rad.id}
                      className="rounded-2xl border-2 border-amber-200 bg-white p-4 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="inline-flex items-center justify-center min-w-[56px] h-14 px-2 rounded-2xl bg-amber-50 border-2 border-amber-200 font-hanzi text-3xl font-bold text-amber-900 shrink-0">
                              {rad.symbol}
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base font-extrabold text-slate-900 leading-tight">
                                {rad.viName}
                              </h3>
                              <p className="text-xs font-bold text-slate-500">
                                <span className="font-hanzi">{rad.hanziName}</span> · {rad.pinyin}
                              </p>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-extrabold shrink-0">
                            {rad.strokes} nét
                          </span>
                        </div>
                        {groupMeta && (
                          <span className={`inline-block px-2 py-0.5 rounded-md border text-[11px] font-extrabold ${groupMeta.badgeClass}`}>
                            {groupMeta.label}
                          </span>
                        )}
                        <p className="text-xs font-extrabold text-amber-900 leading-snug">{rad.originMeaning}</p>
                        <p className="text-xs font-semibold text-slate-600 leading-relaxed">{rad.tip}</p>
                      </div>

                      <div className="space-y-1.5">
                        {rad.examples.map((ex) => (
                          <div
                            key={ex.hanzi}
                            className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5 flex items-center justify-between gap-2"
                          >
                            <div className="flex items-baseline gap-2 min-w-0">
                              <span className="font-hanzi text-lg font-bold text-slate-900">{ex.hanzi}</span>
                              <span className="text-xs font-extrabold text-teal-700">{ex.pinyin}</span>
                              <span className="text-xs font-semibold text-slate-600 truncate">{ex.meaning}</span>
                            </div>
                            <AudioButton text={ex.hanzi} size="sm" variant="subtle" />
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {activeSubTab === 'numbers' && (
        <div className="space-y-7">
          <section className="rounded-2xl border-2 border-indigo-200 bg-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  <Hash className="w-4 h-4" />
                  <span>Bộ chuyển đổi số tương tác</span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Nhập số Ả Rập → Đọc &amp; Nghe chuẩn tiếng Trung
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500">Thử nhanh:</span>
                {NUMBER_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setNumberInput(preset.value);
                      setNumberMode(preset.mode);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-extrabold cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 space-y-3">
                <input
                  type="text"
                  value={numberInput}
                  onChange={(e) => setNumberInput(e.target.value)}
                  placeholder="Nhập số (VD: 2026, 13800138000, 3.14, 15.8)..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-none text-lg font-black text-slate-900 bg-slate-50 focus:bg-white"
                />
                <div className="flex flex-wrap gap-1.5">
                  {NUMBER_MODE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setNumberMode(opt.value)}
                      className={`px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer ${
                        numberMode === opt.value
                          ? 'bg-indigo-600 text-white border-indigo-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 p-4 space-y-2.5 h-full flex flex-col justify-between">
                  {convertedNumber.isValid ? (
                    <>
                      <div className="space-y-1">
                        <p className="font-hanzi text-2xl sm:text-3xl font-black text-slate-900 break-words">
                          {convertedNumber.hanzi}
                        </p>
                        <p className="text-sm font-extrabold text-teal-700 break-words">
                          {convertedNumber.pinyin}
                        </p>
                        <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                          {convertedNumber.explanationVi}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <AudioButton
                          text={convertedNumber.hanzi}
                          size="sm"
                          variant="primary"
                          label="Nghe chuẩn (1.0x)"
                          speechRate={1.0}
                        />
                        <AudioButton
                          text={convertedNumber.hanzi}
                          size="sm"
                          variant="pill"
                          label="Chậm (0.75x)"
                          speechRate={0.75}
                        />
                      </div>
                    </>
                  ) : (
                    <p className="text-xs font-bold text-amber-800">{convertedNumber.explanationVi}</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <div className="px-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg border bg-teal-100 text-teal-800 border-teal-200 text-xs font-extrabold">
                  0 → 10
                </span>
                <span className="text-xs font-bold text-slate-500">Kèm ký hiệu đếm 1 tay kiểu Trung Quốc</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                Số đếm cơ bản 0 – 10 &amp; Cử chỉ bàn tay
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {BASIC_NUMBERS.map((num) => (
                <article
                  key={num.value}
                  className="rounded-2xl border-2 border-teal-200 bg-white p-4 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <ChineseHandGestureSvg value={num.value} />
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                            {num.value}
                          </span>
                          <span className="font-hanzi text-3xl font-black text-slate-900">
                            {num.hanzi}
                          </span>
                        </div>
                        <p className="text-sm font-extrabold text-teal-700 mt-0.5">{num.pinyin}</p>
                      </div>
                    </div>
                    <AudioButton text={num.hanzi} size="sm" variant="subtle" />
                  </div>
                  <p className="text-xs font-semibold text-slate-700 leading-snug">
                    <span className="font-extrabold text-teal-800">Tay: </span>
                    {num.handGestureDesc}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200">
                    {num.tip}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="px-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg border bg-sky-100 text-sky-800 border-sky-200 text-xs font-extrabold">
                  Gom nhóm 4 chữ số
                </span>
                <span className="text-xs font-bold text-slate-500">十 · 百 · 千 · 万 · 亿</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                Đơn vị hàng số lớn trong tiếng Trung
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {LARGE_NUMBER_UNITS.map((unit) => (
                <article
                  key={unit.id}
                  className="rounded-2xl border-2 border-sky-200 bg-white p-4 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-hanzi text-3xl font-black text-sky-700">{unit.hanzi}</span>
                      <AudioButton text={unit.exampleHanzi} size="sm" variant="subtle" />
                    </div>
                    <p className="text-sm font-extrabold text-slate-900">
                      {unit.viName} ({unit.pinyin})
                    </p>
                    <p className="text-xs font-black text-sky-700">{unit.valueLabel}</p>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">{unit.note}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                    <p className="font-hanzi text-base font-bold text-slate-900">{unit.exampleHanzi}</p>
                    <p className="text-[11px] font-extrabold text-teal-700">{unit.examplePinyin}</p>
                    <p className="text-[11px] font-semibold text-slate-500">{unit.exampleMeaning}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="px-1">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                7 Quy tắc số đặc biệt &amp; Ứng dụng thực tế
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                Nắm trọn 二/两, số điện thoại yāo, số thứ tự, ngày giờ, tiền tệ, phần trăm và phân số.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SPECIAL_NUMBER_RULES.map((rule) => (
                <article
                  key={rule.id}
                  className="rounded-2xl border-2 border-slate-200 bg-white p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-lg bg-violet-100 text-violet-800 border border-violet-200 text-xs font-extrabold">
                      {rule.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">{rule.title}</h3>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">{rule.summary}</p>
                  </div>
                  <div className="space-y-1.5">
                    {rule.examples.map((ex) => (
                      <div
                        key={ex.hanzi}
                        className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-hanzi text-sm font-bold text-slate-900">{ex.hanzi}</p>
                          <p className="text-[11px] font-extrabold text-teal-700">{ex.pinyin}</p>
                          <p className="text-[11px] font-semibold text-slate-500">{ex.meaning}</p>
                        </div>
                        <AudioButton text={ex.hanzi.split('→').pop()?.trim() || ex.hanzi} size="sm" variant="subtle" />
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                    {rule.tip}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border-2 border-emerald-200 bg-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  <Headphones className="w-4 h-4" />
                  <span>Phản xạ nghe – nhận diện con số</span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Bài luyện nghe – đọc số nhanh
                </h2>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-800 self-start sm:self-center">
                Điểm: {drillScore.correct} / {drillScore.total}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { value: 'basic', label: '0 – 99' },
                  { value: 'hundreds', label: '100 – 9.999' },
                  { value: 'large', label: 'Mốc 万 (10.000+)' },
                  { value: 'phone', label: 'Số điện thoại / Phòng' },
                ] as { value: NumberDrillLevel; label: string }[]
              ).map((lvl) => (
                <button
                  key={lvl.value}
                  type="button"
                  onClick={() => {
                    setDrillLevel(lvl.value);
                    setDrillSelected(null);
                    setDrillSeed((prev) => prev + 1);
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer ${
                    drillLevel === lvl.value
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-500">
                  Bấm nghe tiếng Trung rồi chọn đúng con số tương ứng:
                </p>
                {drillSelected !== null ? (
                  <p className="font-hanzi text-xl font-black text-slate-900">
                    {currentDrill.hanzi}{' '}
                    <span className="text-sm font-extrabold text-teal-700">({currentDrill.pinyin})</span>
                  </p>
                ) : (
                  <p className="text-sm font-extrabold text-slate-700">
                    Đang ẩn chữ Hán để bạn luyện tai nghe trước!
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <AudioButton text={currentDrill.hanzi} size="md" variant="primary" label="Nghe số (1.0x)" speechRate={1} />
                <AudioButton text={currentDrill.hanzi} size="md" variant="pill" label="Chậm 0.75x" speechRate={0.75} />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {currentDrill.options.map((opt) => {
                const isSelected = drillSelected === opt;
                const isRight = opt === currentDrill.displayArabic;
                let cls = 'bg-slate-50 hover:bg-emerald-50 border-slate-200 text-slate-900 border-b-4';
                if (drillSelected !== null) {
                  if (isRight) {
                    cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 border-b-4';
                  } else if (isSelected) {
                    cls = 'bg-rose-50 border-rose-400 text-rose-900 border-b-4';
                  } else {
                    cls = 'bg-slate-50/50 border-slate-200 text-slate-400';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={drillSelected !== null}
                    onClick={() => handleSelectDrillOption(opt)}
                    className={`btn-gamified py-3 px-4 rounded-xl border-2 text-lg font-black cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {drillSelected !== null && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextDrill}
                  className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold border-b-4 border-emerald-800 cursor-pointer"
                >
                  <span>Số tiếp theo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {activeSubTab === 'quiz' && (
        <div className="space-y-5">
          <section className="rounded-2xl border-2 border-indigo-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500 shrink-0" />
                <h2 className="text-lg font-extrabold text-slate-900">
                  Kết quả kiểm tra nền tảng: {quizScore} / {FOUNDATION_QUIZ.length} câu đúng
                </h2>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${quizPercent}%` }}
                />
              </div>
              <p className="text-xs font-semibold text-slate-600">
                {quizScore === FOUNDATION_QUIZ.length
                  ? 'Tuyệt vời! Bạn đã nắm rất chắc phần nền tảng trước HSK 1.'
                  : answeredCount === FOUNDATION_QUIZ.length
                    ? `Bạn đã hoàn thành cả ${FOUNDATION_QUIZ.length} câu! Hãy xem lại giải thích các câu chưa đúng nhé.`
                    : 'Chọn đáp án cho từng câu để kiểm tra tức thì và xem giải thích chi tiết.'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAllQuiz}
              disabled={answeredCount === 0}
              className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 text-xs sm:text-sm font-extrabold cursor-pointer disabled:opacity-50 shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại tất cả</span>
            </button>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {FOUNDATION_QUIZ.map((q, idx) => {
              const selected = quizAnswers[q.id];
              const hasAnswered = selected !== undefined;
              const isCorrect = selected === q.correctAnswer;

              return (
                <article
                  key={q.id}
                  className={`rounded-2xl border-2 bg-white p-5 space-y-3.5 transition-colors ${
                    hasAnswered
                      ? isCorrect
                        ? 'border-emerald-300'
                        : 'border-rose-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-indigo-600 text-white text-xs font-black">
                        {idx + 1}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold">
                        {q.topic}
                      </span>
                    </div>
                    {hasAnswered && (
                      <button
                        type="button"
                        onClick={() => handleResetQuizQuestion(q.id)}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Chọn lại</span>
                      </button>
                    )}
                  </div>

                  <p className="text-sm font-extrabold text-slate-900 leading-relaxed">{q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const isSelected = selected === opt;
                      const isOptCorrect = opt === q.correctAnswer;
                      let optionClass =
                        'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200 border-b-4';
                      if (hasAnswered) {
                        if (isOptCorrect) {
                          optionClass =
                            'bg-emerald-50 text-emerald-800 border-emerald-500 border-b-4';
                        } else if (isSelected) {
                          optionClass =
                            'bg-rose-50 text-rose-800 border-rose-400 border-b-4';
                        } else {
                          optionClass = 'bg-slate-50/60 text-slate-400 border-slate-200';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => handleSelectQuizAnswer(q.id, opt)}
                          className={`btn-gamified flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border-2 text-left text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-default transition-all ${optionClass}`}
                        >
                          <span>{opt}</span>
                          {hasAnswered && isOptCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {hasAnswered && isSelected && !isOptCorrect && (
                            <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div
                      className={`rounded-xl border-2 p-3 text-xs font-bold leading-relaxed flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-extrabold">
                          {isCorrect ? 'Chính xác! ' : 'Chưa đúng rồi! '}
                        </span>
                        <span>{q.explanation}</span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
