import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Send,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildExamAiPrompt, parseExamAiJson } from '../../data/examBankTemplates';
import { generateMockExamWithGemini } from '../../services/geminiService';
import { AudioButton } from '../common/AudioButton';
import type { ExamSectionType, HskLevel, MockExam } from '../../types';

type ExamSubView = 'list' | 'create' | 'exam' | 'result';
type LevelFilter = 'ALL' | HskLevel;

const LEVEL_OPTIONS: { value: LevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK1' },
  { value: 'HSK2', label: 'HSK2' },
  { value: 'HSK3', label: 'HSK3' },
  { value: 'HSK4', label: 'HSK4' },
  { value: 'Custom', label: 'Custom' },
];

const CREATE_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'Custom'];

const HSK_BADGE_STYLES: Record<HskLevel, string> = {
  HSK1: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HSK2: 'bg-sky-100 text-sky-700 border-sky-200',
  HSK3: 'bg-violet-100 text-violet-700 border-violet-200',
  HSK4: 'bg-amber-100 text-amber-700 border-amber-200',
  Custom: 'bg-rose-100 text-rose-700 border-rose-200',
};

const SECTION_META: Record<ExamSectionType, { label: string; style: string }> = {
  listening: {
    label: 'Nghe hiểu',
    style: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  reading: {
    label: 'Đọc hiểu',
    style: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  grammar: {
    label: 'Ngữ pháp',
    style: 'bg-violet-100 text-violet-800 border-violet-200',
  },
  cloze: {
    label: 'Điền từ',
    style: 'bg-amber-100 text-amber-800 border-amber-200',
  },
};

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamBankPanel: React.FC = () => {
  const {
    exams,
    settings,
    addExamsBatch,
    deleteExam,
    recordQuizResult,
    showNotice,
    setActiveTab,
  } = useApp();

  const [subView, setSubView] = useState<ExamSubView>('list');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('ALL');

  const [formDifficulty, setFormDifficulty] = useState<HskLevel>('HSK2');
  const [formTopic, setFormTopic] = useState('Giao tiếp đời sống & ngữ pháp trọng tâm');
  const [formQuestionCount, setFormQuestionCount] = useState(8);
  const [formDuration, setFormDuration] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);

  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const submittedRef = useRef(false);
  const answersRef = useRef<Record<string, string>>({});
  const remainingRef = useRef(0);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    remainingRef.current = remainingSeconds;
  }, [remainingSeconds]);

  const hasApiKey = settings.geminiApiKey.trim().length > 0;

  const filteredExams = useMemo(() => {
    if (levelFilter === 'ALL') {
      return exams;
    }
    return exams.filter((exam) => exam.difficulty === levelFilter);
  }, [exams, levelFilter]);

  const livePrompt = useMemo(
    () =>
      buildExamAiPrompt({
        difficulty: formDifficulty,
        topic: formTopic,
        questionCount: formQuestionCount,
        durationMinutes: formDuration,
      }),
    [formDifficulty, formTopic, formQuestionCount, formDuration]
  );

  const finalizeExam = useCallback(
    (exam: MockExam, autoSubmitted: boolean) => {
      if (submittedRef.current) {
        return;
      }
      submittedRef.current = true;

      const currentAnswers = answersRef.current;
      let correctCount = 0;
      for (const question of exam.questions) {
        if (currentAnswers[question.id] === question.correctAnswer) {
          correctCount += 1;
        }
      }

      const totalSeconds = Math.max(1, exam.durationMinutes * 60);
      const spent = Math.max(0, totalSeconds - remainingRef.current);
      setElapsedSeconds(spent);
      recordQuizResult('ai-custom', correctCount, exam.questions.length);
      setSubView('result');
      if (autoSubmitted) {
        showNotice('Hết giờ làm bài! Hệ thống đã tự động nộp bài.');
      }
    },
    [recordQuizResult, showNotice]
  );

  useEffect(() => {
    if (subView !== 'exam' || !activeExam) {
      return;
    }

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          remainingRef.current = 0;
          finalizeExam(activeExam, true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [subView, activeExam, finalizeExam]);

  const handleStartExam = (exam: MockExam) => {
    submittedRef.current = false;
    const totalSecs = Math.max(60, exam.durationMinutes * 60);
    setActiveExam(exam);
    setCurrentQIndex(0);
    setAnswers({});
    answersRef.current = {};
    setRemainingSeconds(totalSecs);
    remainingRef.current = totalSecs;
    setElapsedSeconds(0);
    setShowListeningTranscript(false);
    setSubView('exam');
  };

  const handleDeleteExam = async (exam: MockExam) => {
    await deleteExam(exam.id);
    showNotice(`Đã xóa đề thi "${exam.title}"`);
  };

  const handleGenerateWithGemini = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreateError(null);
    if (!hasApiKey) {
      setCreateError('Vui lòng nhập Gemini API Key trong phần Cài đặt để tạo đề trực tiếp.');
      return;
    }

    setIsGenerating(true);
    try {
      const generated = await generateMockExamWithGemini({
        apiKey: settings.geminiApiKey.trim(),
        model: settings.geminiModel,
        difficulty: formDifficulty,
        topic: formTopic,
        questionCount: formQuestionCount,
        durationMinutes: formDuration,
      });
      await addExamsBatch([generated]);
      showNotice(`Đã tạo và lưu đề "${generated.title}" vào Ngân hàng đề!`);
      setSubView('list');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Không thể tạo đề bằng Gemini AI.';
      setCreateError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(livePrompt);
      setCopiedPrompt(true);
      showNotice('Đã sao chép Prompt tạo đề HSK!');
      window.setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      showNotice('Không thể tự động sao chép, vui lòng bôi đen và copy thủ công.');
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setJsonInput(reader.result);
        setJsonError(null);
        showNotice(`Đã tải tệp "${file.name}"`);
      }
    };
    reader.readAsText(file, 'utf-8');
    event.target.value = '';
  };

  const handleImportJson = async () => {
    setJsonError(null);
    try {
      const parsedExams = parseExamAiJson(jsonInput);
      const saved = await addExamsBatch(parsedExams);
      setJsonInput('');
      showNotice(`Đã nạp thành công ${saved.length} đề thi vào Ngân hàng đề!`);
      setSubView('list');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Dữ liệu JSON không hợp lệ.';
      setJsonError(message);
    }
  };

  if (subView === 'exam' && activeExam) {
    const totalQuestions = activeExam.questions.length;
    const currentQuestion = activeExam.questions[currentQIndex];
    const answeredCount = activeExam.questions.filter((q) => Boolean(answers[q.id])).length;
    const isUrgent = remainingSeconds <= 60;
    const isWarning = remainingSeconds > 60 && remainingSeconds <= 120;

    if (!currentQuestion) {
      return null;
    }

    const sectionInfo = SECTION_META[currentQuestion.section];
    const hasAudio = Boolean(currentQuestion.audioText || currentQuestion.audioPath);
    const audioPayload = currentQuestion.audioText || currentQuestion.passageHanzi || '';

    return (
      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="sticky top-[68px] z-10 rounded-2xl bg-white/95 backdrop-blur-xs border-2 border-slate-200 px-3.5 py-2.5 sm:p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setSubView('list')}
                className="btn-gamified px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border-2 border-slate-200 text-xs font-extrabold cursor-pointer shrink-0"
              >
                Thoát
              </button>
              <div className="min-w-0 hidden sm:block">
                <h2 className="text-sm sm:text-base font-black text-slate-800 truncate">
                  {activeExam.title}
                </h2>
                <p className="text-xs font-bold text-slate-500">
                  Đã trả lời: {answeredCount} / {totalQuestions} câu
                </p>
              </div>
              <span className="sm:hidden text-xs font-extrabold text-slate-500 whitespace-nowrap">
                {answeredCount}/{totalQuestions} câu
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-black text-xs sm:text-sm tabular-nums whitespace-nowrap ${
                  isUrgent
                    ? 'bg-rose-500 text-white border-rose-700 animate-pulse'
                    : isWarning
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-sky-50 text-sky-800 border-sky-200'
                }`}
              >
                <Clock size={15} />
                <span>{formatTime(remainingSeconds)}</span>
              </div>

              <button
                type="button"
                onClick={() => finalizeExam(activeExam, false)}
                className="btn-gamified inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 text-xs sm:text-sm font-black cursor-pointer whitespace-nowrap"
              >
                <Send size={14} />
                <span>Nộp bài</span>
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-slate-200 p-3 shadow-xs">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {activeExam.questions.map((q, idx) => {
              const isCurrent = idx === currentQIndex;
              const isDone = Boolean(answers[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentQIndex(idx);
                    setShowListeningTranscript(false);
                  }}
                  className={`btn-gamified min-w-[40px] h-10 rounded-xl text-xs font-black border-2 cursor-pointer transition-all shrink-0 ${
                    isCurrent
                      ? 'bg-sky-500 text-white border-sky-700 ring-2 ring-sky-300'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-400'
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white border-2 border-slate-200 border-b-4 p-5 sm:p-7 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-black border border-slate-200">
                Câu {currentQIndex + 1} / {totalQuestions}
              </span>
              <span
                className={`px-3 py-1 rounded-xl text-xs font-black border ${sectionInfo.style}`}
              >
                {sectionInfo.label}
              </span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${HSK_BADGE_STYLES[activeExam.difficulty]}`}
            >
              {activeExam.difficulty}
            </span>
          </div>

          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
              {currentQuestion.prompt}
            </h3>

            {hasAudio && (
              <div className="rounded-2xl bg-sky-50/80 border-2 border-sky-200 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <AudioButton
                    text={audioPayload}
                    audioPath={currentQuestion.audioPath}
                    speechRate={1.0}
                    variant="primary"
                    size="md"
                    label="Nghe 1.0x"
                  />
                  <AudioButton
                    text={audioPayload}
                    audioPath={currentQuestion.audioPath}
                    speechRate={0.7}
                    variant="pill"
                    size="md"
                    label="Nghe chậm 0.7x"
                  />
                </div>

                {currentQuestion.section === 'listening' && currentQuestion.passageHanzi && (
                  <button
                    type="button"
                    onClick={() => setShowListeningTranscript((prev) => !prev)}
                    className="btn-gamified inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-slate-600 border-2 border-slate-200 text-xs font-extrabold cursor-pointer"
                  >
                    {showListeningTranscript ? <EyeOff size={14} /> : <Eye size={14} />}
                    <span>{showListeningTranscript ? 'Ẩn lời thoại' : 'Xem lời thoại'}</span>
                  </button>
                )}
              </div>
            )}

            {(currentQuestion.passageHanzi || currentQuestion.passagePinyin) &&
              (currentQuestion.section !== 'listening' || showListeningTranscript) && (
                <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 sm:p-5 space-y-1.5">
                  {currentQuestion.passageHanzi && (
                    <div className="font-hanzi text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
                      {currentQuestion.passageHanzi}
                    </div>
                  )}
                  {currentQuestion.passagePinyin && (
                    <div className="text-sm sm:text-base font-bold text-sky-600">
                      {currentQuestion.passagePinyin}
                    </div>
                  )}
                </div>
              )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option;
              const isHanzi = /[\u4e00-\u9fff]/.test(option);
              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: option,
                    }))
                  }
                  className={`btn-gamified p-4 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-sky-500 border-sky-700 text-white shadow-sm ring-2 ring-sky-300'
                      : 'bg-white hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      isSelected ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span
                    className={`font-extrabold leading-snug ${
                      isHanzi ? 'font-hanzi text-lg' : 'text-sm sm:text-base'
                    }`}
                  >
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t-2 border-slate-100">
            <button
              type="button"
              disabled={currentQIndex === 0}
              onClick={() => {
                setCurrentQIndex((prev) => Math.max(0, prev - 1));
                setShowListeningTranscript(false);
              }}
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 border-2 border-slate-200 text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>Câu trước</span>
            </button>

            {currentQIndex + 1 < totalQuestions ? (
              <button
                type="button"
                onClick={() => {
                  setCurrentQIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
                  setShowListeningTranscript(false);
                }}
                className="btn-gamified inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                <span>Câu tiếp theo</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => finalizeExam(activeExam, false)}
                className="btn-gamified inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 text-xs sm:text-sm font-black cursor-pointer"
              >
                <Send size={15} />
                <span>Hoàn thành &amp; Nộp bài</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (subView === 'result' && activeExam) {
    const total = activeExam.questions.length;
    const correctCount = activeExam.questions.filter(
      (q) => answers[q.id] === q.correctAnswer
    ).length;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = percentage >= activeExam.passPercent;

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div
          className={`rounded-3xl border-2 border-b-4 p-6 sm:p-8 text-center space-y-5 shadow-sm ${
            passed
              ? 'bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-emerald-300'
              : 'bg-gradient-to-br from-rose-50 via-white to-amber-50 border-rose-300'
          }`}
        >
          <div
            className={`w-20 h-20 mx-auto rounded-3xl border-2 flex items-center justify-center ${
              passed
                ? 'bg-emerald-500 text-white border-emerald-600'
                : 'bg-rose-500 text-white border-rose-600'
            }`}
          >
            {passed ? <Award size={42} /> : <XCircle size={42} />}
          </div>

          <div className="space-y-2">
            <span
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider ${
                passed
                  ? 'bg-emerald-500 text-white'
                  : 'bg-rose-500 text-white'
              }`}
            >
              {passed
                ? `ĐẠT HSK (${activeExam.difficulty} ≥ ${activeExam.passPercent}%)`
                : `CHƯA ĐẠT (Cần ≥ ${activeExam.passPercent}%)`}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {activeExam.title}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-1">
            <div className="rounded-2xl bg-white border-2 border-slate-200 p-3.5">
              <div className="text-2xl font-black text-emerald-600">
                {correctCount}/{total}
              </div>
              <div className="text-xs font-bold text-slate-500">Số câu đúng</div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-slate-200 p-3.5">
              <div
                className={`text-2xl font-black ${passed ? 'text-emerald-600' : 'text-rose-600'}`}
              >
                {percentage}%
              </div>
              <div className="text-xs font-bold text-slate-500">Tỷ lệ chính xác</div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-slate-200 p-3.5">
              <div className="text-2xl font-black text-sky-600 tabular-nums">
                {formatTime(elapsedSeconds)}
              </div>
              <div className="text-xs font-bold text-slate-500">Thời gian làm</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleStartExam(activeExam)}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer"
            >
              <RotateCcw size={17} />
              <span>Thi lại đề này</span>
            </button>
            <button
              type="button"
              onClick={() => setSubView('list')}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 font-black border-2 border-slate-300 cursor-pointer"
            >
              <ArrowLeft size={17} />
              <span>Về Ngân hàng đề</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-6 space-y-4">
          <h3 className="text-base sm:text-lg font-black text-slate-800">
            Chi tiết đáp án &amp; giải thích ({total} câu)
          </h3>

          <div className="space-y-4">
            {activeExam.questions.map((question, idx) => {
              const userChoice = answers[question.id];
              const isCorrect = userChoice === question.correctAnswer;
              const sectionInfo = SECTION_META[question.section];
              const hasAudio = Boolean(question.audioText || question.audioPath);

              return (
                <div
                  key={question.id}
                  className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 ${
                    isCorrect
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-rose-50/50 border-rose-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle size={18} className="text-rose-600 shrink-0" />
                      )}
                      <span className="text-sm font-black text-slate-800">Câu {idx + 1}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold border ${sectionInfo.style}`}
                      >
                        {sectionInfo.label}
                      </span>
                    </div>

                    {hasAudio && (
                      <AudioButton
                        text={question.audioText || question.passageHanzi || ''}
                        audioPath={question.audioPath}
                        size="sm"
                        variant="pill"
                        label="Nghe lại"
                      />
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-800">{question.prompt}</p>

                  {(question.passageHanzi || question.passagePinyin) && (
                    <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-0.5">
                      {question.passageHanzi && (
                        <div className="font-hanzi text-lg font-bold text-slate-900">
                          {question.passageHanzi}
                        </div>
                      )}
                      {question.passagePinyin && (
                        <div className="text-xs font-bold text-sky-600">
                          {question.passagePinyin}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-extrabold">
                    <span className={isCorrect ? 'text-emerald-700' : 'text-rose-600'}>
                      Bạn chọn: {userChoice ?? 'Chưa trả lời'}
                    </span>
                    <span className="text-emerald-700">
                      Đáp án đúng: {question.correctAnswer}
                    </span>
                  </div>

                  <div className="rounded-xl bg-white/90 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                    {question.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (subView === 'create') {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Nhập đề &amp; Tạo đề HSK bằng AI
            </h2>
            <p className="text-sm font-semibold text-slate-500">
              Tạo trực tiếp qua Gemini API hoặc copy Prompt dán vào bất kỳ AI nào rồi nhập JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSubView('list')}
            className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 text-sm font-extrabold cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Danh sách đề thi</span>
          </button>
        </div>

        <form
          onSubmit={handleGenerateWithGemini}
          className="rounded-2xl bg-white border-2 border-violet-200 p-5 sm:p-6 shadow-xs space-y-5"
        >
          <div className="flex items-center gap-2 text-violet-700 font-black text-base">
            <Sparkles size={19} />
            <span>1. Tạo trực tiếp bằng Gemini AI</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Cấp HSK
              </label>
              <select
                value={formDifficulty}
                onChange={(event) => setFormDifficulty(event.target.value as HskLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-400 focus:outline-none text-sm font-bold text-slate-800"
              >
                {CREATE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Số câu (5–12)
              </label>
              <input
                type="number"
                min={5}
                max={12}
                value={formQuestionCount}
                onChange={(event) =>
                  setFormQuestionCount(
                    Math.max(5, Math.min(12, Number(event.target.value) || 8))
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-400 focus:outline-none text-sm font-bold text-slate-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Thời gian (phút)
              </label>
              <input
                type="number"
                min={5}
                max={60}
                value={formDuration}
                onChange={(event) =>
                  setFormDuration(
                    Math.max(5, Math.min(60, Number(event.target.value) || 10))
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-400 focus:outline-none text-sm font-bold text-slate-800"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Chủ đề đề thi
              </label>
              <input
                type="text"
                value={formTopic}
                onChange={(event) => setFormTopic(event.target.value)}
                placeholder="Ví dụ: Đi du lịch, Mua sắm, Công sở, Ngữ pháp chữ 把..."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-400 focus:outline-none text-sm font-bold text-slate-800"
              />
            </div>
          </div>

          {!hasApiKey && (
            <div className="rounded-xl bg-violet-50 border-2 border-violet-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-semibold text-violet-900">
                Chưa có Gemini API Key. Thêm API Key trong Cài đặt hoặc dùng cách Copy Prompt bên dưới.
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-500 text-white border-b-4 border-violet-700 text-xs font-extrabold shrink-0 cursor-pointer"
              >
                <Settings size={14} />
                <span>Mở Cài đặt</span>
              </button>
            </div>
          )}

          {createError && (
            <div className="rounded-xl bg-rose-50 border-2 border-rose-200 px-4 py-3 text-sm font-bold text-rose-700 flex items-center gap-2">
              <AlertCircle size={17} className="shrink-0" />
              <span>{createError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isGenerating || !hasApiKey}
            className="btn-gamified inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-violet-500 hover:bg-violet-400 disabled:opacity-50 text-white border-b-4 border-violet-700 font-black text-sm sm:text-base cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Gemini đang biên soạn đề thi...</span>
              </>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Tạo đề ngay bằng Gemini AI</span>
              </>
            )}
          </button>
        </form>

        <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sky-700 font-black text-base">
              <FileText size={19} />
              <span>2. Copy Prompt AI &amp; Dán / Tải file JSON</span>
            </div>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              {copiedPrompt ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedPrompt ? 'Đã copy Prompt!' : 'Copy Prompt AI'}</span>
            </button>
          </div>

          <pre className="max-h-56 overflow-y-auto rounded-2xl bg-slate-900 text-slate-100 p-4 text-xs font-mono leading-relaxed whitespace-pre-wrap border-2 border-slate-800">
            {livePrompt}
          </pre>

          <div className="space-y-3 pt-2 border-t-2 border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Dán JSON kết quả hoặc tải tệp .json / .txt
              </label>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 text-xs font-extrabold cursor-pointer"
                >
                  <Upload size={14} />
                  <span>Tải file .json / .txt</span>
                </button>
              </div>
            </div>

            <textarea
              rows={7}
              value={jsonInput}
              onChange={(event) => {
                setJsonInput(event.target.value);
                setJsonError(null);
              }}
              placeholder='Dán JSON đề thi vào đây (hỗ trợ 1 đề hoặc mảng nhiều đề)...'
              className="w-full p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-400 focus:outline-none text-xs sm:text-sm font-mono text-slate-800"
            />

            {jsonError && (
              <div className="rounded-xl bg-rose-50 border-2 border-rose-200 px-4 py-3 text-sm font-bold text-rose-700 flex items-center gap-2">
                <AlertCircle size={17} className="shrink-0" />
                <span>{jsonError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleImportJson}
              disabled={jsonInput.trim().length === 0}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white border-b-4 border-emerald-700 font-black text-sm sm:text-base cursor-pointer"
            >
              <Plus size={18} />
              <span>Nạp vào Ngân hàng đề</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 p-6 text-white shadow-md border-b-4 border-indigo-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
            <Award size={14} />
            <span>Ngân hàng Đề thi Thực chiến</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">
            Đề thi thử HSK bấm giờ thực tế
          </h2>
          <p className="text-indigo-100 text-sm font-semibold">
            Đầy đủ 4 phần Nghe hiểu, Đọc hiểu, Ngữ pháp, Điền từ kèm đồng hồ đếm ngược và giải thích chi tiết.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSubView('create')}
          className="btn-gamified shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 border-b-4 border-amber-600 font-black text-sm cursor-pointer"
        >
          <Plus size={18} />
          <span>Nhập đề &amp; Tạo đề AI</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {LEVEL_OPTIONS.map((option) => {
          const isActive = levelFilter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setLevelFilter(option.value)}
              className={`btn-gamified px-4 py-2 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-800 border-b-4'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {filteredExams.length === 0 ? (
        <div className="rounded-2xl bg-white border-2 border-slate-200 p-10 text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
            <BookOpen size={26} />
          </div>
          <p className="text-slate-700 font-black text-base">
            Chưa có đề thi nào cho cấp {levelFilter}
          </p>
          <button
            type="button"
            onClick={() => setSubView('create')}
            className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white border-b-4 border-violet-700 text-sm font-extrabold cursor-pointer"
          >
            <Sparkles size={16} />
            <span>Tạo đề mới bằng AI</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExams.map((exam) => {
            const hasListening = exam.questions.some(
              (q) => q.section === 'listening' || Boolean(q.audioText)
            );
            return (
              <div
                key={exam.id}
                className="rounded-2xl bg-white border-2 border-slate-200 border-b-4 p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-indigo-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-black border ${HSK_BADGE_STYLES[exam.difficulty]}`}
                      >
                        {exam.difficulty}
                      </span>
                      {exam.isCustom && (
                        <span className="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-violet-100 text-violet-700 border border-violet-200">
                          Đề tự nhập / AI
                        </span>
                      )}
                      {hasListening && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-[11px] font-extrabold bg-sky-50 text-sky-700 border border-sky-200">
                          <Headphones size={12} />
                          <span>Có Nghe</span>
                        </span>
                      )}
                    </div>

                    {exam.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteExam(exam)}
                        title="Xóa đề thi này"
                        className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                      {exam.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 leading-relaxed">
                      {exam.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-slate-600">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
                      {exam.questions.length} câu hỏi
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
                      <Clock size={12} />
                      <span>{exam.durationMinutes} phút</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Đạt ≥ {exam.passPercent}%
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleStartExam(exam)}
                  className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 font-black text-sm cursor-pointer"
                >
                  <Play size={16} />
                  <span>Bắt đầu thi</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
