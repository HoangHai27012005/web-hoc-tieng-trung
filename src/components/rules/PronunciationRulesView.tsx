import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Award,
  Volume2,
  X,
} from 'lucide-react';
import {
  PRONUNCIATION_RULE_GROUPS,
  ALL_PRONUNCIATION_RULES,
  type PronunciationCategory,
  type PronunciationRule,
} from '../../data/pronunciationRules';
import { AudioButton } from '../common/AudioButton';
import { PreHskFoundationSection } from './PreHskFoundationSection';

type CategoryFilter = 'foundation' | 'all' | PronunciationCategory;

interface CategoryTabOption {
  id: CategoryFilter;
  label: string;
  activeClass: string;
}

const CATEGORY_TABS: CategoryTabOption[] = [
  {
    id: 'foundation',
    label: 'Nền tảng trước HSK 1',
    activeClass: 'bg-teal-600 text-white border-teal-700',
  },
  {
    id: 'all',
    label: 'Tất cả quy tắc',
    activeClass: 'bg-slate-900 text-white border-slate-900',
  },
  {
    id: 'basics',
    label: 'Phát âm cơ bản',
    activeClass: 'bg-emerald-600 text-white border-emerald-700',
  },
  {
    id: 'sandhi',
    label: 'Biến điệu (一, 不, Thanh 3)',
    activeClass: 'bg-amber-500 text-white border-amber-600',
  },
  {
    id: 'linking',
    label: 'Nối từ & Từ đặc thù',
    activeClass: 'bg-sky-600 text-white border-sky-700',
  },
];

function getCategoryStyle(category: PronunciationCategory) {
  switch (category) {
    case 'basics':
      return {
        badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        formula: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        border: 'border-emerald-200',
        accentText: 'text-emerald-700',
        label: 'Phát âm cơ bản',
      };
    case 'sandhi':
      return {
        badge: 'bg-amber-100 text-amber-800 border-amber-200',
        formula: 'bg-amber-50 text-amber-900 border-amber-200',
        border: 'border-amber-200',
        accentText: 'text-amber-700',
        label: 'Biến điệu & Nối âm',
      };
    case 'linking':
      return {
        badge: 'bg-sky-100 text-sky-800 border-sky-200',
        formula: 'bg-sky-50 text-sky-900 border-sky-200',
        border: 'border-sky-200',
        accentText: 'text-sky-700',
        label: 'Nối từ & Từ đặc thù',
      };
  }
}

function matchesSearch(rule: PronunciationRule, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (
    rule.title.toLowerCase().includes(q) ||
    rule.summary.toLowerCase().includes(q) ||
    rule.formula.toLowerCase().includes(q)
  ) {
    return true;
  }
  if (rule.tips.some((tip) => tip.toLowerCase().includes(q))) {
    return true;
  }
  return rule.examples.some(
    (ex) =>
      ex.hanzi.toLowerCase().includes(q) ||
      ex.writtenPinyin.toLowerCase().includes(q) ||
      ex.spokenPinyin.toLowerCase().includes(q) ||
      ex.meaning.toLowerCase().includes(q) ||
      ex.note.toLowerCase().includes(q)
  );
}

interface RuleCardProps {
  rule: PronunciationRule;
  isExpanded: boolean;
  onToggleExpand: () => void;
  selectedAnswer: string | undefined;
  onSelectAnswer: (option: string) => void;
  onResetAnswer: () => void;
}

const RuleCard: React.FC<RuleCardProps> = ({
  rule,
  isExpanded,
  onToggleExpand,
  selectedAnswer,
  onSelectAnswer,
  onResetAnswer,
}) => {
  const style = getCategoryStyle(rule.category);
  const hasAnswered = selectedAnswer !== undefined;
  const isCorrect = selectedAnswer === rule.quickCheck.correctAnswer;

  return (
    <article
      className={`rounded-2xl border-2 bg-white shadow-xs transition-all overflow-hidden ${
        isCorrect ? 'border-emerald-300' : 'border-slate-200'
      }`}
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className="w-full text-left p-5 hover:bg-slate-50/70 transition-colors cursor-pointer select-none"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${style.badge}`}
              >
                {style.label}
              </span>
              {isCorrect && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-emerald-100 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Đã nắm vững
                </span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
              {rule.title}
            </h3>

            <p className="text-sm font-semibold text-slate-600 leading-relaxed">
              {rule.summary}
            </p>

            <div
              className={`inline-flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-extrabold ${style.formula}`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{rule.formula}</span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </span>
        </div>
      </button>

      {isExpanded && (
        <div className="px-5 pb-5 pt-1 space-y-5 border-t-2 border-slate-100">
          <div className="rounded-2xl bg-slate-50 border-2 border-slate-200/80 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Ghi nhớ nhanh</span>
            </div>
            <ul className="space-y-1.5">
              {rule.tips.map((tip, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm font-semibold text-slate-700 leading-relaxed"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                <Volume2 className="w-4 h-4 text-sky-500" />
                <span>Ví dụ nghe & so sánh cách đọc ({rule.examples.length})</span>
              </div>
              <span className="text-[11px] font-bold text-slate-400 hidden sm:inline">
                Bấm 1.0x hoặc 0.75x để nghe chậm
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {rule.examples.map((example, index) => {
                const hasSandhiChange = example.writtenPinyin !== example.spokenPinyin;
                const audioText = example.hanzi.replace(/[·]/g, '，').replace(/\s+vs\s+/gi, '，');
                return (
                  <div
                    key={index}
                    className={`rounded-2xl border-2 p-3.5 flex flex-col justify-between gap-3 transition-colors ${
                      hasSandhiChange
                        ? 'bg-amber-50/40 border-amber-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-hanzi text-2xl font-bold text-slate-900 leading-tight">
                          {example.hanzi}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <AudioButton
                            text={audioText}
                            size="sm"
                            variant="pill"
                            label="1.0x"
                            speechRate={1.0}
                          />
                          <AudioButton
                            text={audioText}
                            size="sm"
                            variant="subtle"
                            label="0.75x"
                            speechRate={0.75}
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                        {hasSandhiChange ? (
                          <>
                            <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200">
                              Viết: <span className="font-extrabold">{example.writtenPinyin}</span>
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-300">
                              Đọc: <span className="font-extrabold">{example.spokenPinyin}</span>
                            </span>
                          </>
                        ) : (
                          <span className="px-2 py-0.5 rounded-lg bg-sky-50 text-sky-800 border border-sky-200">
                            Đọc: <span className="font-extrabold">{example.spokenPinyin}</span>
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-extrabold text-slate-800">{example.meaning}</p>
                      <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                        {example.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-indigo-500 text-white font-extrabold text-xs">
                  ?
                </span>
                <span className="text-sm font-extrabold text-indigo-950">Kiểm tra nhanh</span>
              </div>
              {hasAnswered && (
                <button
                  type="button"
                  onClick={onResetAnswer}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Làm lại
                </button>
              )}
            </div>

            <p className="text-sm font-bold text-slate-800 leading-relaxed">
              {rule.quickCheck.question}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rule.quickCheck.options.map((option) => {
                const isSelected = selectedAnswer === option;
                const isOptionCorrect = option === rule.quickCheck.correctAnswer;

                let buttonClass =
                  'bg-white hover:bg-indigo-50 text-slate-800 border-slate-200 border-b-4';
                if (hasAnswered) {
                  if (isOptionCorrect) {
                    buttonClass =
                      'bg-emerald-50 text-emerald-800 border-emerald-500 border-b-4';
                  } else if (isSelected) {
                    buttonClass = 'bg-rose-50 text-rose-800 border-rose-400 border-b-4';
                  } else {
                    buttonClass = 'bg-white/60 text-slate-400 border-slate-200';
                  }
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => onSelectAnswer(option)}
                    className={`btn-gamified flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border-2 text-left text-xs sm:text-sm font-bold transition-all cursor-pointer disabled:cursor-default ${buttonClass}`}
                  >
                    <span className="leading-snug">{option}</span>
                    {hasAnswered && isOptionCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isOptionCorrect && (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                className={`rounded-xl border-2 p-3 text-xs sm:text-sm font-bold leading-relaxed flex items-start gap-2 ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-extrabold">
                    {isCorrect ? 'Chính xác! ' : 'Chưa đúng rồi! '}
                  </span>
                  <span>{rule.quickCheck.explanation}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export const PronunciationRulesView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('foundation');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = window.sessionStorage.getItem('hq_rules_answers_v1');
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
      window.sessionStorage.setItem('hq_rules_answers_v1', JSON.stringify(answers));
    } catch {
      void 0;
    }
  }, [answers]);

  const totalRules = ALL_PRONUNCIATION_RULES.length;
  const passedCount = useMemo(
    () =>
      ALL_PRONUNCIATION_RULES.filter(
        (rule) => answers[rule.id] === rule.quickCheck.correctAnswer
      ).length,
    [answers]
  );

  const filteredGroups = useMemo(() => {
    return PRONUNCIATION_RULE_GROUPS.filter(
      (group) => selectedCategory === 'all' || group.id === selectedCategory
    )
      .map((group) => ({
        ...group,
        rules: group.rules.filter((rule) => matchesSearch(rule, searchQuery)),
      }))
      .filter((group) => group.rules.length > 0);
  }, [selectedCategory, searchQuery]);

  const visibleRuleCount = useMemo(
    () => filteredGroups.reduce((sum, group) => sum + group.rules.length, 0),
    [filteredGroups]
  );

  const allVisibleCollapsed = useMemo(() => {
    if (visibleRuleCount === 0) return false;
    return filteredGroups.every((group) =>
      group.rules.every((rule) => Boolean(collapsedIds[rule.id]))
    );
  }, [filteredGroups, collapsedIds, visibleRuleCount]);

  const handleToggleRule = (ruleId: string) => {
    setCollapsedIds((prev) => ({
      ...prev,
      [ruleId]: !prev[ruleId],
    }));
  };

  const handleToggleAll = () => {
    const nextCollapsed = !allVisibleCollapsed;
    setCollapsedIds((prev) => {
      const updated = { ...prev };
      for (const group of filteredGroups) {
        for (const rule of group.rules) {
          updated[rule.id] = nextCollapsed;
        }
      }
      return updated;
    });
  };

  const handleSelectAnswer = (ruleId: string, option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [ruleId]: option,
    }));
  };

  const handleResetAnswer = (ruleId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[ruleId];
      return next;
    });
  };

  const progressPercent = totalRules > 0 ? Math.round((passedCount / totalRules) * 100) : 0;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-600 p-6 sm:p-7 text-white shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-extrabold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Cẩm nang phát âm & ngữ pháp cốt lõi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Nền Tảng Tiếng Trung, Biến Điệu & Quy Tắc Đọc
            </h1>
            <p className="text-sm sm:text-base font-semibold text-emerald-50 leading-relaxed">
              Học trọn bộ thanh mẫu, vận mẫu, thanh điệu, ghép âm & nét cơ bản cho người mới bắt đầu,
              đồng thời nắm chắc quy tắc biến điệu, nối từ cùng audio đối chiếu 1.0x / 0.75x.
            </p>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur border-2 border-white/25 p-4 min-w-[230px] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300 shrink-0" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-50">
                  Kiểm tra nhanh
                </span>
              </div>
              <span className="text-sm font-extrabold">
                {passedCount} / {totalRules}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-amber-300 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs font-bold text-emerald-50">
              {passedCount === totalRules
                ? 'Xuất sắc! Bạn đã hoàn thành toàn bộ quy tắc!'
                : 'Trả lời đúng từng quy tắc để đánh dấu đã nắm vững.'}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-slate-200 bg-white p-4 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`btn-gamified px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isActive
                    ? `${tab.activeClass} border-b-4 shadow-xs`
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {selectedCategory !== 'foundation' && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm quy tắc, chữ Hán (一, 不, 的, 两, 把...), Pinyin hoặc nghĩa..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-400 focus:outline-none text-sm font-semibold text-slate-800 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleToggleAll}
              disabled={visibleRuleCount === 0}
              className="btn-gamified px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-extrabold text-slate-700 shrink-0 cursor-pointer disabled:opacity-50"
            >
              {allVisibleCollapsed ? 'Mở rộng tất cả' : 'Thu gọn tất cả'}
            </button>
          </div>
        )}
      </section>

      {selectedCategory === 'foundation' ? (
        <PreHskFoundationSection />
      ) : filteredGroups.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-base font-extrabold text-slate-700">
            Không tìm thấy quy tắc phù hợp với "{searchQuery}"
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700 text-sm font-extrabold cursor-pointer"
          >
            Xem tất cả quy tắc
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredGroups.map((group) => (
            <section key={group.id} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold uppercase tracking-wider">
                      {group.badge}
                    </span>
                    <span className="text-xs font-extrabold text-slate-400">
                      {group.rules.length} quy tắc
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900">{group.title}</h2>
                  <p className="text-sm font-semibold text-slate-500">{group.subtitle}</p>
                </div>
              </div>

              <div className="space-y-4">
                {group.rules.map((rule) => (
                  <RuleCard
                    key={rule.id}
                    rule={rule}
                    isExpanded={!collapsedIds[rule.id]}
                    onToggleExpand={() => handleToggleRule(rule.id)}
                    selectedAnswer={answers[rule.id]}
                    onSelectAnswer={(option) => handleSelectAnswer(rule.id, option)}
                    onResetAnswer={() => handleResetAnswer(rule.id)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
