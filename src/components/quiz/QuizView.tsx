import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  Heart,
  Flame,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Loader2,
  Settings,
  Brain,
  AlertCircle,
  Award,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateLocalQuiz } from '../../services/quizGeneratorService';
import {
  generateAiQuizWithGemini,
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
} from '../../services/geminiService';
import { getWeakWords } from '../../services/srsService';
import { AudioButton } from '../common/AudioButton';
import type { HskLevel, QuizMode, QuizQuestion } from '../../types';

type QuizPhase = 'setup' | 'active' | 'results';
type QuizLevelFilter = 'ALL' | HskLevel;

const QUIZ_LEVELS: { value: QuizLevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK 1' },
  { value: 'HSK2', label: 'HSK 2' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
  { value: 'Custom', label: 'Tự tạo' },
];

interface MissedEntry {
  question: QuizQuestion;
  chosenAnswer: string;
}

const QUIZ_MODES: {
  mode: QuizMode;
  title: string;
  description: string;
  badge: string;
  accent: string;
}[] = [
  {
    mode: 'meaning-from-hanzi',
    title: 'Chọn nghĩa từ chữ Hán',
    description: 'Nhìn chữ Hán, nghe phát âm và chọn nghĩa tiếng Việt chính xác.',
    badge: 'Cơ bản',
    accent: 'border-emerald-300 bg-emerald-50/70',
  },
  {
    mode: 'hanzi-from-meaning',
    title: 'Chọn chữ Hán từ nghĩa',
    description: 'Đọc nghĩa tiếng Việt và nhận diện mặt chữ Hán tương ứng.',
    badge: 'Mặt chữ',
    accent: 'border-sky-300 bg-sky-50/70',
  },
  {
    mode: 'pinyin-from-hanzi',
    title: 'Chọn Pinyin đúng',
    description: 'Luyện thanh điệu và phiên âm Pinyin chuẩn cho từng từ vựng.',
    badge: 'Phát âm',
    accent: 'border-amber-300 bg-amber-50/70',
  },
  {
    mode: 'context-cloze',
    title: 'Điền từ vào ngữ cảnh',
    description: 'Chọn từ vựng phù hợp nhất để hoàn thiện câu giao tiếp thực tế.',
    badge: 'Ngữ cảnh',
    accent: 'border-indigo-300 bg-indigo-50/70',
  },
  {
    mode: 'mixed',
    title: 'Tổng hợp',
    description: 'Kết hợp ngẫu nhiên tất cả các dạng bài để kiểm tra toàn diện.',
    badge: 'Đề xuất',
    accent: 'border-teal-300 bg-teal-50/70',
  },
  {
    mode: 'ai-custom',
    title: 'Đề kiểm tra AI Gemini',
    description: 'Tạo bộ câu hỏi thông minh bằng Gemini AI từ kho từ vựng của bạn.',
    badge: 'Gemini AI',
    accent: 'border-violet-300 bg-violet-50/70',
  },
];

const QUESTION_COUNTS = [5, 10, 15] as const;

export const QuizView: React.FC = () => {
  const {
    vocabularies,
    dialogues,
    progress,
    settings,
    recordQuizResult,
    recordMissedWord,
    setActiveTab,
    navigationContext,
    clearNavigationContext,
  } = useApp();
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [selectedLevel, setSelectedLevel] = useState<QuizLevelFilter>('ALL');
  const [onlyWeakWords, setOnlyWeakWords] = useState(false);
  const [selectedMode, setSelectedMode] = useState<QuizMode>('mixed');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [comboStreak, setComboStreak] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [outOfHearts, setOutOfHearts] = useState(false);
  const [missedEntries, setMissedEntries] = useState<MissedEntry[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeAiConfig = resolveActiveAiConfig(settings);
  const aiProviderLabel = getAiProviderLabel(activeAiConfig.provider);
  const hasApiKey = hasConfiguredAiKey(settings);

  useEffect(() => {
    if (!navigationContext) {
      return;
    }
    if (navigationContext.quizMode === 'weak') {
      setOnlyWeakWords(true);
      setSelectedMode('mixed');
      clearNavigationContext();
    }
  }, [navigationContext, clearNavigationContext]);

  const weakWords = useMemo(
    () => getWeakWords(vocabularies, progress.missedWordIds),
    [vocabularies, progress.missedWordIds],
  );

  const levelWordCounts = useMemo(() => {
    const source = onlyWeakWords ? weakWords : vocabularies;
    const counts: Record<QuizLevelFilter, number> = {
      ALL: source.length,
      HSK1: 0,
      HSK2: 0,
      HSK3: 0,
      HSK4: 0,
      HSK5: 0,
      HSK6: 0,
      Custom: 0,
    };
    for (const word of source) {
      counts[word.hskLevel] = (counts[word.hskLevel] ?? 0) + 1;
    }
    return counts;
  }, [vocabularies, weakWords, onlyWeakWords]);

  const filteredVocabularies = useMemo(() => {
    const base = onlyWeakWords ? weakWords : vocabularies;
    return selectedLevel === 'ALL'
      ? base
      : base.filter((w) => w.hskLevel === selectedLevel);
  }, [vocabularies, weakWords, onlyWeakWords, selectedLevel]);

  const filteredDialogues = useMemo(
    () =>
      selectedLevel === 'ALL'
        ? dialogues
        : dialogues.filter((d) => d.difficulty === selectedLevel),
    [dialogues, selectedLevel],
  );

  const handleStartQuiz = async () => {
    setErrorMessage(null);

    if (vocabularies.length < 4) {
      setErrorMessage('Cần ít nhất 4 từ vựng trong kho để tạo bài kiểm tra.');
      return;
    }

    if (filteredVocabularies.length === 0) {
      setErrorMessage(
        `Chưa có từ vựng nào thuộc cấp độ ${selectedLevel}. Hãy chọn cấp độ khác hoặc thêm từ mới.`,
      );
      return;
    }

    if (selectedMode === 'ai-custom') {
      if (!hasApiKey) {
        setErrorMessage(`Vui lòng cấu hình ${aiProviderLabel} trong phần Cài đặt để tạo đề bằng AI.`);
        return;
      }
      setIsGenerating(true);
      try {
        const aiQuestions = await generateAiQuizWithGemini({
          aiConfig: activeAiConfig,
          vocabularies: filteredVocabularies,
          count: Math.min(questionCount, Math.max(filteredVocabularies.length, 3)),
        });
        if (aiQuestions.length === 0) {
          setErrorMessage(`${aiProviderLabel} không trả về câu hỏi hợp lệ. Vui lòng thử lại.`);
          setIsGenerating(false);
          return;
        }
        startSessionWithQuestions(aiQuestions);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : `Lỗi khi tạo đề bằng ${aiProviderLabel}.`;
        setErrorMessage(message);
      } finally {
        setIsGenerating(false);
      }
      return;
    }

    const generated = generateLocalQuiz({
      vocabularies: filteredVocabularies,
      distractorPool: vocabularies,
      dialogues: filteredDialogues,
      mode: selectedMode,
      count: questionCount,
    });

    if (generated.length === 0) {
      setErrorMessage('Không đủ dữ liệu để tạo dạng câu hỏi này. Hãy thử chế độ Tổng hợp.');
      return;
    }

    startSessionWithQuestions(generated);
  };

  const startSessionWithQuestions = (list: QuizQuestion[]) => {
    setQuestions(list);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setComboStreak(0);
    setBestCombo(0);
    setHearts(5);
    setOutOfHearts(false);
    setMissedEntries([]);
    setPhase('active');
  };

  const currentQuestion = questions[currentIndex] ?? null;
  const isAnswered = selectedOption !== null;
  const isCurrentCorrect =
    currentQuestion !== null && selectedOption === currentQuestion.correctAnswer;

  const handleChooseOption = (option: string) => {
    if (!currentQuestion || isAnswered) {
      return;
    }
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
      const nextCombo = comboStreak + 1;
      setComboStreak(nextCombo);
      setBestCombo((prev) => Math.max(prev, nextCombo));
    } else {
      setComboStreak(0);
      setHearts((prev) => Math.max(0, prev - 1));
      if (currentQuestion.wordId) {
        recordMissedWord(currentQuestion.wordId);
      }
      setMissedEntries((prev) => [
        ...prev,
        { question: currentQuestion, chosenAnswer: option },
      ]);
    }
  };

  const handleNextQuestion = () => {
    if (hearts <= 0) {
      recordQuizResult(selectedMode, score, questions.length);
      setOutOfHearts(true);
      setPhase('results');
      return;
    }

    if (currentIndex + 1 >= questions.length) {
      recordQuizResult(selectedMode, score, questions.length);
      setPhase('results');
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  const handleResetToSetup = () => {
    setPhase('setup');
    setErrorMessage(null);
  };

  if (phase === 'setup') {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Award size={20} />
            </div>
            <p className="text-sm font-extrabold text-indigo-950">
              Muốn thi thử đủ cấu trúc Nghe – Đọc – Viết – Nói HSK 3.0?
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('exam')}
            className="btn-gamified inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm border-b-4 border-indigo-800 shrink-0 cursor-pointer"
          >
            <span>Mở Phòng thi HSK</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-2xl p-6 text-white shadow-md border-b-4 border-orange-700">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
            <Brain size={14} />
            <span>Trắc nghiệm từ vựng nhanh</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">
            Trắc Nghiệm Từ Vựng Nhanh
          </h1>
          <p className="text-amber-50 text-sm md:text-base mt-1 font-medium">
            Chọn chế độ luyện tập yêu thích hoặc để Trợ lý AI thiết kế riêng bộ câu hỏi từ kho từ vựng của bạn.
          </p>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 md:p-6 shadow-xs space-y-6">
          <div className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">
              1. Chọn cấp học (HSK)
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {QUIZ_LEVELS.map((lvl) => {
                const isSelected = selectedLevel === lvl.value;
                const count = levelWordCounts[lvl.value];
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    onClick={() => {
                      setSelectedLevel(lvl.value);
                      setErrorMessage(null);
                    }}
                    className={`btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl font-black text-sm border-2 border-b-4 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-white border-amber-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>{lvl.label}</span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-md ${
                        isSelected ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {count} từ
                    </span>
                  </button>
                );
              })}
            </div>

            {weakWords.length > 0 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOnlyWeakWords((prev) => !prev);
                    setErrorMessage(null);
                  }}
                  className={`btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    onlyWeakWords
                      ? 'bg-rose-500 text-white border-rose-700 border-b-4'
                      : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  <Sparkles size={14} />
                  <span>
                    {onlyWeakWords
                      ? `Đang bật: Ôn nhanh từ hay quên (${weakWords.length} từ)`
                      : `Ôn nhanh Sổ tay Từ hay quên (${weakWords.length} từ)`}
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">
              2. Chọn chế độ kiểm tra
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {QUIZ_MODES.map((item) => {
                const isSelected = selectedMode === item.mode;
                return (
                  <button
                    key={item.mode}
                    type="button"
                    onClick={() => {
                      setSelectedMode(item.mode);
                      setErrorMessage(null);
                    }}
                    className={`text-left p-4 rounded-2xl border-2 border-b-4 transition-all cursor-pointer ${
                      isSelected
                        ? `${item.accent} ring-2 ring-emerald-400 shadow-sm`
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-black text-slate-800 text-sm">{item.title}</span>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                          item.mode === 'ai-custom'
                            ? 'bg-violet-500 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedMode === 'ai-custom' && !hasApiKey && (
            <div className="bg-violet-50 border-2 border-violet-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm font-semibold text-violet-900">
                <Sparkles size={18} className="text-violet-600 shrink-0 mt-0.5" />
                <span>
                  Chế độ Đề kiểm tra AI cần cấu hình {aiProviderLabel} (hoặc GPT / GLM) trong Cài đặt.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-500 text-white font-extrabold text-xs border-b-4 border-violet-700 shrink-0 cursor-pointer"
              >
                <Settings size={14} />
                <span>Mở Cài đặt</span>
              </button>
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">
              3. Số lượng câu hỏi
            </h2>
            <div className="flex flex-wrap gap-3">
              {QUESTION_COUNTS.map((count) => {
                const isSelected = questionCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`btn-gamified px-6 py-2.5 rounded-xl font-black text-sm border-2 border-b-4 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {count} câu
                  </button>
                );
              })}
            </div>
          </div>

          {errorMessage && (
            <div className="bg-rose-50 border-2 border-rose-200 rounded-xl px-4 py-3 text-sm font-bold text-rose-700 flex items-center gap-2">
              <AlertCircle size={17} className="shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleStartQuiz}
              className="btn-gamified w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white font-black text-base border-b-4 border-emerald-700 shadow-sm cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  <span>Đang tạo đề kiểm tra AI...</span>
                </>
              ) : (
                <>
                  <Sparkles size={19} />
                  <span>Bắt đầu làm bài</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const percentage =
      questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <div
          className={`bg-white rounded-3xl border-2 border-b-4 p-7 md:p-9 text-center space-y-5 shadow-sm ${
            outOfHearts ? 'border-rose-200' : 'border-emerald-200'
          }`}
        >
          <div
            className={`w-20 h-20 rounded-3xl border-2 flex items-center justify-center mx-auto ${
              outOfHearts
                ? 'bg-rose-100 border-rose-300 text-rose-500'
                : 'bg-amber-100 border-amber-300 text-amber-500'
            }`}
          >
            {outOfHearts ? <Heart size={42} /> : <Trophy size={42} />}
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900">
              {outOfHearts
                ? 'Bạn đã hết lượt tim — hãy ôn lại rồi thử lại nhé!'
                : percentage >= 80
                  ? 'Xuất sắc! Phong độ cực đỉnh!'
                  : percentage >= 50
                    ? 'Làm tốt lắm! Tiếp tục phát huy nhé!'
                    : 'Cố gắng thêm chút nữa nhé!'}
            </h1>
            <p className="text-slate-500 font-semibold">
              {outOfHearts
                ? `Bạn đã hoàn thành ${Math.min(currentIndex + 1, questions.length)}/${questions.length} câu trước khi hết tim. Hãy xem lại các câu sai bên dưới nhé.`
                : 'Kết quả bài kiểm tra đã được lưu vào hồ sơ tiến độ của bạn.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto pt-2">
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-emerald-700">{percentage}%</div>
              <div className="text-xs font-bold text-emerald-600">Chính xác</div>
            </div>
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-sky-700">
                {score}/{questions.length}
              </div>
              <div className="text-xs font-bold text-sky-600">Câu đúng</div>
            </div>
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-amber-700">{bestCombo}</div>
              <div className="text-xs font-bold text-amber-600">Chuỗi đúng cao nhất</div>
            </div>
          </div>

          {errorMessage && (
            <div className="rounded-xl bg-rose-50 border-2 border-rose-200 px-4 py-2.5 text-sm font-bold text-rose-700 max-w-md mx-auto">
              {errorMessage}
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleStartQuiz}
              className="btn-gamified inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white font-black border-b-4 border-emerald-700 cursor-pointer"
            >
              {isGenerating ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <RotateCcw size={18} />
              )}
              <span>{isGenerating ? 'Đang tạo đề...' : 'Chơi lại ngay'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetToSetup}
              className="btn-gamified inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black border-2 border-slate-300 cursor-pointer"
            >
              <span>Đổi chế độ khác</span>
            </button>
          </div>
        </div>

        {missedEntries.length > 0 && (
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 md:p-6 space-y-4">
            <h2 className="text-base font-black text-slate-800">
              Xem lại các câu trả lời chưa đúng ({missedEntries.length})
            </h2>
            <div className="space-y-3">
              {missedEntries.map((entry, idx) => (
                <div
                  key={`${entry.question.id}-${idx}`}
                  className="bg-rose-50/50 border-2 border-rose-200 rounded-2xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-bold text-slate-800 text-sm">{entry.question.prompt}</div>
                    {entry.question.promptHanzi && (
                      <AudioButton
                        text={entry.question.promptHanzi}
                        audioPath={entry.question.audioPath}
                        size="sm"
                        variant="subtle"
                      />
                    )}
                  </div>
                  {entry.question.promptHanzi && (
                    <div className="font-hanzi text-xl font-black text-slate-900">
                      {entry.question.promptHanzi}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 text-xs font-extrabold pt-1">
                    <span className="text-rose-600">Bạn chọn: {entry.chosenAnswer}</span>
                    <span className="text-emerald-700">
                      Đáp án đúng: {entry.question.correctAnswer}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-600 pt-1">
                    {entry.question.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const progressPercent = Math.round(
    ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100,
  );

  const isHanziOptions = currentQuestion.type === 'hanzi-from-meaning' || currentQuestion.type === 'context-cloze';

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleResetToSetup}
            className="text-xs font-extrabold text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            Thoát
          </button>
          <div className="flex-1 h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1 text-sm font-black text-amber-500">
              <Flame size={17} className="fill-amber-400" />
              <span>{comboStreak}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-black text-rose-500">
              <Heart size={17} className="fill-rose-500" />
              <span>{hearts}</span>
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs font-extrabold text-slate-400">
          <span>
            Câu {currentIndex + 1} / {questions.length}
          </span>
          <span>Điểm hiện tại: {score}</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 p-6 md:p-8 shadow-xs space-y-6">
        <div className="text-center space-y-3">
          <div className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
            {currentQuestion.prompt}
          </div>

          {currentQuestion.promptHanzi && (
            <div className="flex flex-col items-center gap-3">
              <div className="font-hanzi text-4xl md:text-5xl font-black text-slate-900 leading-snug">
                {currentQuestion.promptHanzi}
              </div>
              {currentQuestion.promptPinyin && currentQuestion.type !== 'pinyin-from-hanzi' && (
                <div className="text-base font-bold text-emerald-600">
                  {currentQuestion.promptPinyin}
                </div>
              )}
              {currentQuestion.type !== 'hanzi-from-meaning' && (
                <AudioButton
                  text={currentQuestion.promptHanzi.replace(/_{2,}/g, '')}
                  audioPath={currentQuestion.audioPath}
                  size="md"
                  variant="pill"
                  label="Nghe câu hỏi"
                />
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {currentQuestion.options.map((option, idx) => {
            const isChosen = selectedOption === option;
            const isCorrectOpt = option === currentQuestion.correctAnswer;

            let cardStyle =
              'bg-white hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-800';
            if (isAnswered) {
              if (isCorrectOpt) {
                cardStyle = 'bg-emerald-500 border-emerald-700 text-white shadow-sm';
              } else if (isChosen) {
                cardStyle = 'bg-rose-500 border-rose-700 text-white';
              } else {
                cardStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
              }
            }

            return (
              <button
                key={`${currentQuestion.id}-opt-${idx}`}
                type="button"
                disabled={isAnswered}
                onClick={() => handleChooseOption(option)}
                className={`btn-gamified p-4 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                    isAnswered && (isCorrectOpt || isChosen)
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span
                  className={`font-extrabold ${
                    isHanziOptions ? 'font-hanzi text-xl' : 'text-base'
                  }`}
                >
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-2xl border-2 p-4 md:p-5 space-y-2 ${
              isCurrentCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 font-black text-base">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle2 size={20} className="text-emerald-600" />
                  <span>Chính xác! Tuyệt vời!</span>
                </>
              ) : (
                <>
                  <XCircle size={20} className="text-rose-600" />
                  <span>Chưa đúng rồi! Đáp án là: {currentQuestion.correctAnswer}</span>
                </>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-700 leading-relaxed">
              {currentQuestion.explanation}
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleNextQuestion}
                className="btn-gamified inline-flex items-center gap-2 px-7 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-black text-sm border-b-4 border-sky-700 cursor-pointer"
              >
              <span>
                {hearts <= 0 || currentIndex + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
              </span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
