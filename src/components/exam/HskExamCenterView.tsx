import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Disc,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Loader2,
  Mic,
  MicOff,
  PenTool,
  Play,
  Plus,
  RotateCcw,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildExamAiPrompt, parseExamAiJson } from '../../data/examBankTemplates';
import {
  isAudioRecordingSupported,
  revokeRecordedAudioUrl,
  startAudioRecording,
  type AudioRecordingHandle,
} from '../../services/audioRecorderService';
import { stopChineseAudio } from '../../services/audioService';
import {
  evaluateSpeakingWithAi,
  generateMockExamWithGemini,
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
  type SpeakingEvaluationResult,
} from '../../services/geminiService';
import {
  isSpeechRecognitionSupported,
  startChineseSpeechRecognition,
  type SpeechSessionHandle,
} from '../../services/speechRecognitionService';
import { AudioButton } from '../common/AudioButton';
import type { ExamSectionType, ExamTrack, HskLevel, MockExam, MockExamQuestion } from '../../types';

type CenterTab = 'written' | 'speaking' | 'create';
type CenterMode = 'browse' | 'exam' | 'result';
type LevelFilter = 'ALL' | HskLevel;

interface WrittenBlueprintRow {
  level: HskLevel;
  label: string;
  listening: string;
  reading: string;
  writing: string;
  totalQuestions: string;
  duration: string;
}

interface SpeakingBlueprintCard {
  level: HskLevel;
  label: string;
  questionSummary: string;
  duration: string;
  tasks: string;
  accent: string;
}

const WRITTEN_BLUEPRINTS: WrittenBlueprintRow[] = [
  {
    level: 'HSK1',
    label: 'HSK 1',
    listening: '20 câu',
    reading: '20 câu',
    writing: 'Không có',
    totalQuestions: '40 câu',
    duration: '~40 phút',
  },
  {
    level: 'HSK2',
    label: 'HSK 2',
    listening: '25 câu',
    reading: '25 câu',
    writing: '10 câu',
    totalQuestions: '60 câu',
    duration: '~60 phút',
  },
  {
    level: 'HSK3',
    label: 'HSK 3',
    listening: '30 câu',
    reading: '30 câu',
    writing: '10 câu',
    totalQuestions: '70 câu',
    duration: '~83 phút',
  },
  {
    level: 'HSK4',
    label: 'HSK 4',
    listening: '32 câu',
    reading: '32 câu',
    writing: '6 câu',
    totalQuestions: '70 câu',
    duration: '~85 phút',
  },
  {
    level: 'HSK5',
    label: 'HSK 5',
    listening: '35 câu',
    reading: '35 câu',
    writing: '2 câu',
    totalQuestions: '72 câu',
    duration: '~105 phút',
  },
  {
    level: 'HSK6',
    label: 'HSK 6',
    listening: '40 câu',
    reading: '40 câu',
    writing: '2 câu',
    totalQuestions: '82 câu',
    duration: '~125 phút',
  },
];

const SPEAKING_BLUEPRINTS: SpeakingBlueprintCard[] = [
  {
    level: 'HSK3',
    label: 'HSK 3 (Nói)',
    questionSummary: '15 câu',
    duration: '~15 phút',
    tasks: 'Nghe nhắc lại câu ngắn, trả lời nhanh câu hỏi đời sống, nói đoạn ngắn theo gợi ý.',
    accent: 'border-violet-200 bg-violet-50/70',
  },
  {
    level: 'HSK4',
    label: 'HSK 4 (Nói)',
    questionSummary: '5 câu',
    duration: '~20 phút',
    tasks: 'Nghe nhắc lại câu trung bình, mô tả tình huống qua tranh và trình bày ý kiến ngắn.',
    accent: 'border-sky-200 bg-sky-50/70',
  },
  {
    level: 'HSK5',
    label: 'HSK 5 (Nói)',
    questionSummary: '5 câu',
    duration: '~23 phút',
    tasks: 'Nghe thuật lại câu chuyện, đọc đoạn văn và phân tích quan điểm cá nhân mạch lạc.',
    accent: 'border-amber-200 bg-amber-50/70',
  },
  {
    level: 'HSK6',
    label: 'HSK 6 (Nói)',
    questionSummary: '5 câu',
    duration: '~23 phút',
    tasks: 'Nghe tóm tắt bài nói dài, bình luận vấn đề xã hội và lập luận chuyên sâu.',
    accent: 'border-rose-200 bg-rose-50/70',
  },
];

const WRITTEN_LEVEL_FILTERS: { value: LevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK 1' },
  { value: 'HSK2', label: 'HSK 2' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
  { value: 'Custom', label: 'Tự thêm' },
];

const SPEAKING_LEVEL_FILTERS: { value: LevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
  { value: 'Custom', label: 'Tự thêm' },
];

const ALL_CREATE_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'];
const SPEAKING_CREATE_LEVELS: HskLevel[] = ['HSK3', 'HSK4', 'HSK5', 'HSK6'];

const HSK_BADGE_STYLES: Record<HskLevel, string> = {
  HSK1: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HSK2: 'bg-sky-100 text-sky-700 border-sky-200',
  HSK3: 'bg-violet-100 text-violet-700 border-violet-200',
  HSK4: 'bg-amber-100 text-amber-700 border-amber-200',
  HSK5: 'bg-orange-100 text-orange-700 border-orange-200',
  HSK6: 'bg-rose-100 text-rose-700 border-rose-200',
  Custom: 'bg-slate-100 text-slate-700 border-slate-300',
};

const HSK_LABELS: Record<HskLevel, string> = {
  HSK1: 'HSK 1',
  HSK2: 'HSK 2',
  HSK3: 'HSK 3',
  HSK4: 'HSK 4',
  HSK5: 'HSK 5',
  HSK6: 'HSK 6',
  Custom: 'Tự thêm',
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
  writing: {
    label: 'Viết',
    style: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  speaking: {
    label: 'Nói HSKK',
    style: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  grammar: {
    label: 'Ngữ pháp',
    style: 'bg-violet-100 text-violet-800 border-violet-200',
  },
  cloze: {
    label: 'Điền từ',
    style: 'bg-teal-100 text-teal-800 border-teal-200',
  },
};

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function isTextWritingQuestion(q: MockExamQuestion): boolean {
  return q.section === 'writing' && q.writingType === 'text';
}

function isSpeakingQuestion(q: MockExamQuestion): boolean {
  return q.section === 'speaking';
}

function extractHanziChars(text: string): string[] {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ?? [];
}

interface WritingEvalResult {
  passed: boolean;
  matchPercent: number;
  hanziCount: number;
  minRequired: number | null;
  copiedPrompt: boolean;
  isLongEssay: boolean;
}

function parseMinHanziRequirement(promptText: string): number | null {
  const viMatch = promptText.match(/tối\s*thiểu\s*(\d+)\s*(?:chữ|từ)/i);
  if (viMatch) {
    return Number(viMatch[1]);
  }
  const zhMatch = promptText.match(/(\d+)\s*字(?:\s*以上|左右)?/);
  if (zhMatch) {
    return Number(zhMatch[1]);
  }
  return null;
}

function parseRequiredKeyword(promptText: string, passageText: string): string | null {
  const combined = `${promptText}\n${passageText}`;
  const viMatch = combined.match(/Từ bắt buộc:\s*「([^」]+)」/);
  if (viMatch) {
    return viMatch[1].trim();
  }
  const zhKeyMatch = combined.match(/关键词[:：]\s*([\u4e00-\u9fff]{1,6})/);
  if (zhKeyMatch) {
    return zhKeyMatch[1].trim();
  }
  const quoteMatch = combined.match(/「([\u4e00-\u9fff]{1,6})」/);
  if (quoteMatch) {
    return quoteMatch[1].trim();
  }
  return null;
}

function countOriginalCharsAgainstPassage(userText: string, passageText: string): number {
  const cleanUser = userText.replace(/\s+/g, '');
  const cleanPassage = passageText.replace(/\s+/g, '');
  if (!cleanUser || !cleanPassage || cleanPassage.length < 12) {
    return extractHanziChars(userText).length;
  }
  const copiedIndices = new Set<number>();
  const windowSize = 12;
  for (let i = 0; i <= cleanUser.length - windowSize; i += 1) {
    const slice = cleanUser.slice(i, i + windowSize);
    if (cleanPassage.includes(slice)) {
      for (let j = i; j < i + windowSize; j += 1) {
        copiedIndices.add(j);
      }
    }
  }
  let originalHanzi = 0;
  for (let i = 0; i < cleanUser.length; i += 1) {
    if (!copiedIndices.has(i) && /[\u4e00-\u9fff]/.test(cleanUser[i])) {
      originalHanzi += 1;
    }
  }
  return originalHanzi;
}

function evaluateTextWriting(
  userText: string,
  sampleText: string,
  question?: MockExamQuestion
): WritingEvalResult {
  const cleanedUser = userText.trim();
  const userChars = extractHanziChars(cleanedUser);
  const hanziCount = userChars.length;
  const sampleChars = extractHanziChars(sampleText);
  const parsedMin = question?.prompt ? parseMinHanziRequirement(question.prompt) : null;
  const isLongEssay = parsedMin !== null || sampleChars.length >= 80;
  const minRequired = isLongEssay
    ? (parsedMin ?? (sampleChars.length >= 250 ? 200 : 100))
    : null;

  if (cleanedUser.length === 0 || hanziCount === 0) {
    return {
      passed: false,
      matchPercent: 0,
      hanziCount: 0,
      minRequired,
      copiedPrompt: false,
      isLongEssay,
    };
  }

  const passageHanzi = question?.passageHanzi ?? '';
  const originalHanzi = passageHanzi
    ? countOriginalCharsAgainstPassage(cleanedUser, passageHanzi)
    : hanziCount;
  const copiedPrompt =
    Boolean(passageHanzi) && hanziCount >= 12 && originalHanzi < hanziCount * 0.4;

  if (isLongEssay && minRequired !== null) {
    const nonSpaceLength = Math.max(1, cleanedUser.replace(/\s+/g, '').length);
    const hanziRatio = hanziCount / nonSpaceLength;
    const uniqueUserCount = new Set(userChars).size;
    const minPassChars = Math.round(minRequired * 0.8);
    const lengthScore = Math.min(100, Math.round((originalHanzi / minRequired) * 100));
    const minUniqueRequired = Math.min(35, Math.round(minRequired * 0.35));
    const passed =
      !copiedPrompt &&
      originalHanzi >= minPassChars &&
      hanziRatio >= 0.65 &&
      uniqueUserCount >= minUniqueRequired;

    return {
      passed,
      matchPercent: copiedPrompt ? 0 : lengthScore,
      hanziCount,
      minRequired,
      copiedPrompt,
      isLongEssay: true,
    };
  }

  const requiredKeyword = parseRequiredKeyword(question?.prompt ?? '', passageHanzi);
  if (!isLongEssay && requiredKeyword) {
    const hasKeyword = cleanedUser.includes(requiredKeyword);
    if (!hasKeyword) {
      return {
        passed: false,
        matchPercent: copiedPrompt ? 0 : Math.min(35, Math.round((originalHanzi / 6) * 35)),
        hanziCount,
        minRequired: 6,
        copiedPrompt,
        isLongEssay: false,
      };
    }
    if (copiedPrompt || originalHanzi < 6) {
      return {
        passed: false,
        matchPercent: copiedPrompt ? 0 : 40,
        hanziCount,
        minRequired: 6,
        copiedPrompt,
        isLongEssay: false,
      };
    }
    return {
      passed: true,
      matchPercent: Math.min(100, 80 + Math.min(20, (originalHanzi - 6) * 4)),
      hanziCount,
      minRequired: 6,
      copiedPrompt: false,
      isLongEssay: false,
    };
  }

  if (sampleChars.length === 0) {
    const ok = !copiedPrompt && hanziCount >= 4;
    return {
      passed: ok,
      matchPercent: ok ? 100 : Math.min(90, hanziCount * 20),
      hanziCount,
      minRequired: null,
      copiedPrompt,
      isLongEssay: false,
    };
  }

  const sampleSet = new Set(sampleChars);
  let matched = 0;
  const counted = new Set<string>();
  for (const ch of userChars) {
    if (sampleSet.has(ch) && !counted.has(ch)) {
      matched += 1;
      counted.add(ch);
    }
  }

  const matchPercent = copiedPrompt
    ? 0
    : Math.min(100, Math.round((matched / sampleSet.size) * 100));
  const passed = !copiedPrompt && matchPercent >= 35;
  return {
    passed,
    matchPercent,
    hanziCount,
    minRequired: null,
    copiedPrompt,
    isLongEssay: false,
  };
}

function getExamSectionCounts(exam: MockExam): {
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  other: number;
} {
  const counts = { listening: 0, reading: 0, writing: 0, speaking: 0, other: 0 };
  for (const q of exam.questions) {
    if (q.section === 'listening') {
      counts.listening += 1;
    } else if (q.section === 'reading') {
      counts.reading += 1;
    } else if (q.section === 'writing') {
      counts.writing += 1;
    } else if (q.section === 'speaking') {
      counts.speaking += 1;
    } else {
      counts.other += 1;
    }
  }
  return counts;
}

export const HskExamCenterView: React.FC = () => {
  const {
    exams,
    settings,
    isAdmin,
    publishedContentIds,
    addExamsBatch,
    deleteExam,
    publishExamsToServer,
    unpublishContentFromServer,
    recordQuizResult,
    showNotice,
    setActiveTab,
  } = useApp();

  const [publishAsAdmin, setPublishAsAdmin] = useState(true);
  const [publishingExamId, setPublishingExamId] = useState<string | null>(null);
  const publishedIdSet = useMemo(() => new Set(publishedContentIds), [publishedContentIds]);

  const [centerTab, setCenterTab] = useState<CenterTab>('written');
  const [mode, setMode] = useState<CenterMode>('browse');
  const [writtenFilter, setWrittenFilter] = useState<LevelFilter>('ALL');
  const [speakingFilter, setSpeakingFilter] = useState<LevelFilter>('ALL');
  const [showWrittenStructure, setShowWrittenStructure] = useState(true);
  const [showSpeakingStructure, setShowSpeakingStructure] = useState(true);

  const [createTrack, setCreateTrack] = useState<ExamTrack>('written');
  const [formDifficulty, setFormDifficulty] = useState<HskLevel>('HSK2');
  const [formTopic, setFormTopic] = useState('Giao tiếp đời sống, công sở và du lịch');
  const [formQuestionCount, setFormQuestionCount] = useState(8);
  const [formDuration, setFormDuration] = useState(12);
  const [isGenerating, setIsGenerating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [showExternalGuide, setShowExternalGuide] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [pasteInput, setPasteInput] = useState('');
  const [pasteError, setPasteError] = useState<string | null>(null);

  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showListeningTranscript, setShowListeningTranscript] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [isAudioClipRecording, setIsAudioClipRecording] = useState(false);
  const [audioClipError, setAudioClipError] = useState<string | null>(null);
  const [recordedAudioByQ, setRecordedAudioByQ] = useState<Record<string, string>>({});
  const [aiSpeakingFeedbackByQ, setAiSpeakingFeedbackByQ] = useState<Record<string, SpeakingEvaluationResult>>({});
  const [aiSpeakingLoadingId, setAiSpeakingLoadingId] = useState<string | null>(null);
  const [aiSpeakingErrorByQ, setAiSpeakingErrorByQ] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const speechSessionRef = useRef<SpeechSessionHandle | null>(null);
  const audioRecorderRef = useRef<AudioRecordingHandle | null>(null);
  const recordedAudioRef = useRef<Record<string, string>>({});
  const navBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const submittedRef = useRef(false);
  const answersRef = useRef<Record<string, string>>({});
  const remainingRef = useRef(0);

  const speechSupported = useMemo(() => isSpeechRecognitionSupported(), []);
  const audioRecordingSupported = useMemo(() => isAudioRecordingSupported(), []);
  const activeAiConfig = resolveActiveAiConfig(settings);
  const hasApiKey = hasConfiguredAiKey(settings);

  useEffect(() => {
    recordedAudioRef.current = recordedAudioByQ;
  }, [recordedAudioByQ]);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    remainingRef.current = remainingSeconds;
  }, [remainingSeconds]);

  const stopRecordingSafely = useCallback(() => {
    if (speechSessionRef.current) {
      speechSessionRef.current.stop();
      speechSessionRef.current = null;
    }
    if (audioRecorderRef.current) {
      audioRecorderRef.current.cancel();
      audioRecorderRef.current = null;
    }
    setIsRecording(false);
    setIsAudioClipRecording(false);
  }, []);

  const clearRecordedAudioClips = useCallback(() => {
    for (const url of Object.values(recordedAudioRef.current)) {
      revokeRecordedAudioUrl(url);
    }
    recordedAudioRef.current = {};
    setRecordedAudioByQ({});
  }, []);

  useEffect(() => {
    return () => {
      if (speechSessionRef.current) {
        speechSessionRef.current.abort();
        speechSessionRef.current = null;
      }
      if (audioRecorderRef.current) {
        audioRecorderRef.current.cancel();
        audioRecorderRef.current = null;
      }
      for (const url of Object.values(recordedAudioRef.current)) {
        revokeRecordedAudioUrl(url);
      }
      stopChineseAudio();
    };
  }, []);

  useEffect(() => {
    if (mode !== 'exam') {
      return;
    }
    const targetBtn = navBtnRefs.current[currentQIndex];
    if (targetBtn) {
      targetBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [mode, currentQIndex]);

  const writtenExams = useMemo(
    () => exams.filter((e) => (e.track ?? 'written') === 'written'),
    [exams]
  );

  const speakingExams = useMemo(
    () => exams.filter((e) => e.track === 'speaking'),
    [exams]
  );

  const filteredWrittenExams = useMemo(() => {
    if (writtenFilter === 'ALL') {
      return writtenExams;
    }
    if (writtenFilter === 'Custom') {
      return writtenExams.filter((e) => e.isCustom || e.difficulty === 'Custom');
    }
    return writtenExams.filter((e) => e.difficulty === writtenFilter);
  }, [writtenExams, writtenFilter]);

  const filteredSpeakingExams = useMemo(() => {
    if (speakingFilter === 'ALL') {
      return speakingExams;
    }
    if (speakingFilter === 'Custom') {
      return speakingExams.filter((e) => e.isCustom || e.difficulty === 'Custom');
    }
    return speakingExams.filter((e) => e.difficulty === speakingFilter);
  }, [speakingExams, speakingFilter]);

  const handleSelectCreateTrack = (nextTrack: ExamTrack) => {
    setCreateTrack(nextTrack);
    setCreateError(null);
    if (nextTrack === 'speaking') {
      if (formDifficulty === 'HSK1' || formDifficulty === 'HSK2') {
        setFormDifficulty('HSK3');
      }
      setFormQuestionCount(5);
      setFormDuration(15);
    } else {
      setFormQuestionCount(8);
      setFormDuration(12);
    }
  };

  const handleStartExam = useCallback(
    (exam: MockExam) => {
      stopRecordingSafely();
      clearRecordedAudioClips();
      const totalSec = Math.max(60, exam.durationMinutes * 60);
      setActiveExam(exam);
      setCurrentQIndex(0);
      setAnswers({});
      answersRef.current = {};
      setRemainingSeconds(totalSec);
      remainingRef.current = totalSec;
      setElapsedSeconds(0);
      setShowListeningTranscript(false);
      setSpeechError(null);
      setAudioClipError(null);
      setAiSpeakingFeedbackByQ({});
      setAiSpeakingErrorByQ({});
      setAiSpeakingLoadingId(null);
      submittedRef.current = false;
      setMode('exam');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [stopRecordingSafely, clearRecordedAudioClips]
  );

  const finalizeExam = useCallback(
    (exam: MockExam, finalAnswers: Record<string, string>, timeLeft: number) => {
      if (submittedRef.current) {
        return;
      }
      submittedRef.current = true;
      stopRecordingSafely();

      const totalSec = Math.max(60, exam.durationMinutes * 60);
      setElapsedSeconds(Math.max(0, totalSec - timeLeft));

      const isSpeakingTrack = exam.track === 'speaking';
      if (!isSpeakingTrack) {
        let correctCount = 0;
        for (const q of exam.questions) {
          const userVal = (finalAnswers[q.id] ?? '').trim();
          if (isTextWritingQuestion(q)) {
            const evalRes = evaluateTextWriting(userVal, q.sampleAnswer ?? q.correctAnswer, q);
            if (evalRes.passed) {
              correctCount += 1;
            }
          } else if (userVal === q.correctAnswer) {
            correctCount += 1;
          }
        }
        recordQuizResult('mixed', correctCount, exam.questions.length);
      }

      stopChineseAudio();
      setMode('result');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [recordQuizResult, stopRecordingSafely]
  );

  useEffect(() => {
    if (mode !== 'exam' || !activeExam) {
      return;
    }

    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mode, activeExam]);

  useEffect(() => {
    if (mode === 'exam' && activeExam && remainingSeconds === 0) {
      finalizeExam(activeExam, answersRef.current, 0);
    }
  }, [mode, activeExam, remainingSeconds, finalizeExam]);

  const navigateToQuestion = useCallback(
    (nextIndex: number) => {
      stopRecordingSafely();
      stopChineseAudio();
      setCurrentQIndex(nextIndex);
      setShowListeningTranscript(false);
      setSpeechError(null);
    },
    [stopRecordingSafely]
  );

  const handleConfirmSubmit = () => {
    if (!activeExam) {
      return;
    }
    const answeredCount = activeExam.questions.filter(
      (q) => (answersRef.current[q.id] ?? '').trim().length > 0
    ).length;
    const unanswered = activeExam.questions.length - answeredCount;
    const message =
      unanswered > 0
        ? `Bạn vẫn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài ngay?`
        : 'Bạn có chắc muốn nộp bài và xem kết quả?';
    if (window.confirm(message)) {
      finalizeExam(activeExam, answersRef.current, remainingRef.current);
    }
  };

  const handleExitExam = () => {
    if (mode === 'exam' && activeExam) {
      const ok = window.confirm(
        'Bạn đang làm dở bài thi. Thoát ra sẽ không lưu kết quả lần này. Bạn có chắc muốn thoát?'
      );
      if (!ok) {
        return;
      }
    }
    stopRecordingSafely();
    stopChineseAudio();
    setMode('browse');
    setActiveExam(null);
  };

  const handleSelectAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleToggleAudioClipRecord = async (questionId: string) => {
    setAudioClipError(null);
    if (isAudioClipRecording && audioRecorderRef.current) {
      const clip = await audioRecorderRef.current.stop();
      audioRecorderRef.current = null;
      setIsAudioClipRecording(false);
      if (clip) {
        const oldUrl = recordedAudioRef.current[questionId];
        if (oldUrl) {
          revokeRecordedAudioUrl(oldUrl);
        }
        setRecordedAudioByQ((prev) => ({
          ...prev,
          [questionId]: clip.blobUrl,
        }));
      }
      return;
    }
    try {
      const handle = await startAudioRecording();
      audioRecorderRef.current = handle;
      setIsAudioClipRecording(true);
    } catch (error) {
      setAudioClipError(error instanceof Error ? error.message : 'Không thể bắt đầu thu âm.');
    }
  };

  const handleEvaluateExamSpeakingWithAi = async (q: MockExamQuestion) => {
    if (!activeExam || !hasApiKey) {
      return;
    }
    const spoken = (answers[q.id] ?? '').trim();
    if (!spoken) {
      setAiSpeakingErrorByQ((prev) => ({
        ...prev,
        [q.id]: 'Vui lòng nói hoặc nhập nội dung câu nói trước khi nhờ AI chấm điểm.',
      }));
      return;
    }
    setAiSpeakingLoadingId(q.id);
    setAiSpeakingErrorByQ((prev) => {
      const next = { ...prev };
      delete next[q.id];
      return next;
    });
    try {
      const res = await evaluateSpeakingWithAi({
        aiConfig: activeAiConfig,
        promptVi: q.speakingCueVi ? `${q.prompt} — ${q.speakingCueVi}` : q.prompt,
        expectedHanzi: q.sampleAnswer || q.passageHanzi || q.correctAnswer,
        spokenText: spoken,
        level: activeExam.difficulty,
      });
      setAiSpeakingFeedbackByQ((prev) => ({
        ...prev,
        [q.id]: res,
      }));
    } catch (error) {
      setAiSpeakingErrorByQ((prev) => ({
        ...prev,
        [q.id]:
          error instanceof Error
            ? error.message
            : `Không thể chấm điểm bằng ${getAiProviderLabel(activeAiConfig.provider)}.`,
      }));
    } finally {
      setAiSpeakingLoadingId(null);
    }
  };

  const handleToggleRecording = (questionId: string) => {
    setSpeechError(null);
    if (isRecording) {
      stopRecordingSafely();
      return;
    }

    const existingText = (answersRef.current[questionId] ?? '').trim();
    const session = startChineseSpeechRecognition({
      onTranscript: (text) => {
        const combined = existingText ? `${existingText} ${text}` : text;
        setAnswers((prev) => ({
          ...prev,
          [questionId]: combined,
        }));
      },
      onError: (msg) => {
        setSpeechError(msg);
      },
      onEnd: () => {
        speechSessionRef.current = null;
        setIsRecording(false);
      },
    });

    if (session) {
      speechSessionRef.current = session;
      setIsRecording(true);
    }
  };

  const handleTogglePublishExam = async (exam: MockExam) => {
    if (publishingExamId) {
      return;
    }
    const isPub = exam.isAdminPublished || publishedIdSet.has(exam.id);
    setPublishingExamId(exam.id);
    try {
      if (isPub) {
        await unpublishContentFromServer('exam', exam.id);
      } else {
        await publishExamsToServer([exam]);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : isPub
            ? 'Gỡ đề thi khỏi máy chủ thất bại.'
            : 'Phát hành đề thi lên máy chủ thất bại.';
      showNotice(message);
    } finally {
      setPublishingExamId(null);
    }
  };

  const handleDeleteExam = async (exam: MockExam) => {
    const ok = window.confirm(`Bạn có chắc muốn xóa đề thi "${exam.title}"?`);
    if (!ok) {
      return;
    }
    try {
      await deleteExam(exam.id);
      showNotice('Đã xóa đề thi khỏi danh sách');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Không thể xóa đề thi. Vui lòng thử lại.';
      showNotice(message);
    }
  };

  const handleGenerateWithAi = async () => {
    setCreateError(null);
    if (!hasApiKey) {
      setCreateError('Bạn chưa kết nối Trợ lý AI. Hãy mở Cài đặt để thêm mã khóa nhé.');
      return;
    }

    setIsGenerating(true);
    try {
      const topicWithTrack =
        createTrack === 'speaking'
          ? `[Thi Nói HSKK ${HSK_LABELS[formDifficulty]}] ${formTopic}`
          : formTopic;

      const created = await generateMockExamWithGemini({
        aiConfig: activeAiConfig,
        difficulty: formDifficulty,
        track: createTrack,
        topic: topicWithTrack,
        questionCount: formQuestionCount,
        durationMinutes: formDuration,
      });

      const normalizedCreated: Omit<MockExam, 'id' | 'createdAt'> =
        createTrack === 'speaking'
          ? {
              ...created,
              track: 'speaking',
              questions: created.questions.map((q) => ({
                ...q,
                section: 'speaking',
                speakingCueVi: q.speakingCueVi || q.prompt,
                sampleAnswer: q.sampleAnswer || q.passageHanzi || q.correctAnswer,
              })),
            }
          : {
              ...created,
              track: 'written',
            };

      const createdList = await addExamsBatch([normalizedCreated]);
      let publishedOk = true;
      let publishErrorMessage: string | null = null;
      if (isAdmin && publishAsAdmin && createdList.length > 0) {
        try {
          await publishExamsToServer(createdList);
        } catch (pubError) {
          publishedOk = false;
          publishErrorMessage =
            pubError instanceof Error
              ? pubError.message
              : 'Không thể phát hành đề thi lên máy chủ.';
        }
      }
      if (isAdmin && publishAsAdmin && createdList.length > 0) {
        if (publishedOk) {
          setCenterTab(createTrack);
          showNotice('Đã tạo và phát hành đề thi cho mọi người!');
        } else {
          setCreateError(
            `Đã lưu đề thi vào máy nhưng phát hành lên máy chủ thất bại: ${publishErrorMessage}`,
          );
          showNotice('Đã lưu đề thi vào máy, nhưng phát hành lên máy chủ thất bại.');
        }
      } else {
        setCenterTab(createTrack);
        showNotice('Đã tạo và lưu đề thi mới thành công!');
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Không thể tạo đề tự động. Vui lòng thử lại.';
      setCreateError(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = async () => {
    const promptTopic =
      createTrack === 'speaking'
        ? `Bài thi Nói HSKK (${HSK_LABELS[formDifficulty]}): ${formTopic}`
        : formTopic;

    const promptText = buildExamAiPrompt({
      difficulty: formDifficulty,
      track: createTrack,
      topic: promptTopic,
      questionCount: formQuestionCount,
      durationMinutes: formDuration,
    });

    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedPrompt(true);
      showNotice('Đã sao chép mẫu câu lệnh! Hãy dán vào ChatGPT hoặc Gemini.');
      window.setTimeout(() => setCopiedPrompt(false), 2500);
    } catch {
      showNotice('Trình duyệt không hỗ trợ tự sao chép, vui lòng thử lại.');
    }
  };

  const handleImportPastedExam = async () => {
    setPasteError(null);
    try {
      const parsed = parseExamAiJson(pasteInput);
      const tagged = parsed.map((item) => ({
        ...item,
        track: item.track ?? createTrack,
      }));
      const createdList = await addExamsBatch(tagged);
      let publishedOk = true;
      let publishErrorMessage: string | null = null;
      if (isAdmin && publishAsAdmin && createdList.length > 0) {
        try {
          await publishExamsToServer(createdList);
        } catch (pubError) {
          publishedOk = false;
          publishErrorMessage =
            pubError instanceof Error
              ? pubError.message
              : 'Không thể phát hành đề thi lên máy chủ.';
        }
      }
      setPasteInput('');
      if (isAdmin && publishAsAdmin && createdList.length > 0) {
        if (publishedOk) {
          setCenterTab(tagged[0]?.track === 'speaking' ? 'speaking' : 'written');
          showNotice(`Đã lưu và phát hành ${tagged.length} đề thi cho mọi người!`);
        } else {
          setPasteError(
            `Đã lưu ${tagged.length} đề thi vào máy nhưng phát hành lên máy chủ thất bại: ${publishErrorMessage}`,
          );
          showNotice('Đã lưu đề thi vào máy, nhưng phát hành lên máy chủ thất bại.');
        }
      } else {
        setCenterTab(tagged[0]?.track === 'speaking' ? 'speaking' : 'written');
        showNotice(`Đã lưu ${tagged.length} đề thi mới vào Phòng thi!`);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Nội dung dán vào chưa đúng định dạng đề thi. Hãy sao chép trọn vẹn kết quả từ AI nhé.';
      setPasteError(message);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setPasteInput(content);
      setPasteError(null);
      showNotice(`Đã đọc tệp "${file.name}". Bấm "Lưu đề thi" để hoàn tất.`);
    };
    reader.readAsText(file, 'utf-8');
    event.target.value = '';
  };

  if (mode === 'exam' && activeExam) {
    const questions = activeExam.questions;
    const currentQ = questions[currentQIndex];
    const answeredCount = questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;
    const isUrgent = remainingSeconds <= 60;
    const isCurrentSpeaking = currentQ ? isSpeakingQuestion(currentQ) : false;
    const isCurrentTextWriting = currentQ ? isTextWritingQuestion(currentQ) : false;
    const currentAnswer = currentQ ? (answers[currentQ.id] ?? '') : '';

    return (
      <div className="space-y-4 max-w-4xl mx-auto pb-8">
        <div className="sticky top-[68px] lg:top-[122px] z-10 bg-white/95 backdrop-blur-sm rounded-2xl border-2 border-slate-200 px-3.5 py-2.5 shadow-sm flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleExitExam}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Thoát</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-xs font-extrabold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
              {answeredCount}/{questions.length} câu
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs sm:text-sm font-black px-2.5 py-1 rounded-lg border ${
                isUrgent
                  ? 'bg-rose-100 text-rose-700 border-rose-300 animate-pulse'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200'
              }`}
            >
              <Clock size={14} />
              <span>{formatTime(remainingSeconds)}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleConfirmSubmit}
            className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black border-b-2 border-emerald-700 cursor-pointer"
          >
            <Send size={13} />
            <span>Nộp bài</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-3 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-black text-slate-700 truncate">{activeExam.title}</span>
            <span
              className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md border shrink-0 ${
                HSK_BADGE_STYLES[activeExam.difficulty]
              }`}
            >
              {HSK_LABELS[activeExam.difficulty]}
            </span>
          </div>
          {questions.length >= 20 && (
            <div className="flex flex-wrap items-center gap-1.5 px-1">
              {(['listening', 'reading', 'writing', 'speaking'] as ExamSectionType[]).map((sec) => {
                const firstIdx = questions.findIndex((q) => q.section === sec);
                if (firstIdx === -1) {
                  return null;
                }
                const count = questions.filter((q) => q.section === sec).length;
                const isActiveSection = currentQ?.section === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => navigateToQuestion(firstIdx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer transition-colors ${
                      isActiveSection
                        ? 'bg-indigo-600 text-white border-indigo-700'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {SECTION_META[sec].label} ({count})
                  </button>
                );
              })}
            </div>
          )}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentQIndex;
              const isDone = (answers[q.id] ?? '').trim().length > 0;
              return (
                <button
                  key={q.id}
                  ref={(el) => {
                    navBtnRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => navigateToQuestion(idx)}
                  className={`min-w-[40px] h-10 rounded-xl font-black text-xs border-2 transition-all shrink-0 cursor-pointer ${
                    isCurrent
                      ? 'bg-indigo-600 text-white border-indigo-800 shadow-xs'
                      : isDone
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {currentQ && (
          <div className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 p-5 md:p-7 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-black px-3 py-1 rounded-full border ${
                  SECTION_META[currentQ.section].style
                }`}
              >
                {SECTION_META[currentQ.section].label}
              </span>
              <span className="text-xs font-extrabold text-slate-400">
                Câu {currentQIndex + 1} / {questions.length}
              </span>
            </div>

            <h2 className="text-base md:text-lg font-black text-slate-900 leading-snug">
              {currentQ.prompt}
            </h2>

            {(currentQ.audioText || currentQ.audioPath) && (
              <div className="bg-sky-50/80 border-2 border-sky-200 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <AudioButton
                    key={`${currentQ.id}-normal`}
                    text={currentQ.audioText ?? currentQ.passageHanzi ?? ''}
                    audioPath={currentQ.audioPath}
                    size="md"
                    variant="primary"
                    speechRate={1.0}
                    label="Nghe chuẩn (1.0x)"
                  />
                  <AudioButton
                    key={`${currentQ.id}-slow`}
                    text={currentQ.audioText ?? currentQ.passageHanzi ?? ''}
                    audioPath={currentQ.audioPath}
                    size="md"
                    variant="pill"
                    speechRate={0.7}
                    label="Nghe chậm (0.7x)"
                  />
                  {currentQ.section === 'listening' && currentQ.passageHanzi && (
                    <button
                      type="button"
                      onClick={() => setShowListeningTranscript((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border-2 border-sky-200 text-sky-700 text-xs font-extrabold hover:bg-sky-100 cursor-pointer"
                    >
                      {showListeningTranscript ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{showListeningTranscript ? 'Ẩn lời thoại' : 'Xem lời thoại'}</span>
                    </button>
                  )}
                </div>

                {currentQ.section === 'listening' &&
                  showListeningTranscript &&
                  currentQ.passageHanzi && (
                    <div className="bg-white rounded-xl border border-sky-200 p-3.5 space-y-1">
                      <div className="font-hanzi text-xl font-black text-slate-900 leading-relaxed">
                        {currentQ.passageHanzi}
                      </div>
                      {currentQ.passagePinyin && (
                        <div className="text-xs font-bold text-sky-700">
                          {currentQ.passagePinyin}
                        </div>
                      )}
                    </div>
                  )}
              </div>
            )}

            {currentQ.section !== 'listening' && currentQ.passageHanzi && (
              <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 md:p-5 space-y-1.5">
                <div className="font-hanzi text-xl md:text-2xl font-black text-slate-900 leading-relaxed">
                  {currentQ.passageHanzi}
                </div>
                {currentQ.passagePinyin && (
                  <div className="text-sm font-bold text-emerald-700">
                    {currentQ.passagePinyin}
                  </div>
                )}
              </div>
            )}

            {isCurrentSpeaking ? (
              <div className="space-y-4">
                {currentQ.speakingCueVi && (
                  <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 text-sm font-bold text-rose-950 leading-relaxed">
                    <div className="text-xs font-black uppercase tracking-wider text-rose-600 mb-1">
                      Yêu cầu bài nói
                    </div>
                    <p>{currentQ.speakingCueVi}</p>
                  </div>
                )}

                <div className="flex flex-col items-center gap-3 bg-gradient-to-b from-rose-50/70 to-white border-2 border-rose-200 rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleToggleRecording(currentQ.id)}
                      className={`btn-gamified inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-black text-sm sm:text-base border-b-4 cursor-pointer transition-all ${
                        isRecording
                          ? 'bg-rose-600 text-white border-rose-800 ring-4 ring-rose-300 animate-pulse'
                          : 'bg-rose-500 hover:bg-rose-400 text-white border-rose-700'
                      }`}
                    >
                      {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                      <span>
                        {isRecording
                          ? 'Đang nghe giọng nói... Nhấn để dừng'
                          : 'Nhấn để nói tiếng Trung'}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!audioRecordingSupported}
                      onClick={() => void handleToggleAudioClipRecord(currentQ.id)}
                      className={`btn-gamified inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-black text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        isAudioClipRecording
                          ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-700 animate-pulse'
                          : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-700'
                      }`}
                    >
                      {isAudioClipRecording ? <Square size={16} className="fill-current" /> : <Disc size={18} />}
                      <span>{isAudioClipRecording ? 'Dừng ghi âm' : 'Ghi âm nghe lại'}</span>
                    </button>
                  </div>

                  {!speechSupported && (
                    <p className="text-xs font-semibold text-slate-500 text-center">
                      Thiết bị này dùng tốt nhất bằng cách chạm vào ô bên dưới rồi bấm biểu tượng Micro trên bàn phím điện thoại (iPhone / Android).
                    </p>
                  )}

                  {(speechError || audioClipError) && (
                    <div className="w-full bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-amber-800 flex items-center gap-2">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{speechError || audioClipError}</span>
                    </div>
                  )}

                  {recordedAudioByQ[currentQ.id] && (
                    <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-sky-50 border border-sky-200 rounded-xl px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-900">
                        <Volume2 size={15} className="text-sky-600" />
                        <span>Bản thu âm câu này của bạn:</span>
                      </span>
                      <audio controls src={recordedAudioByQ[currentQ.id]} className="w-full sm:w-64 h-9" />
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/70 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-800">
                      <Sparkles size={14} />
                      <span>AI chấm &amp; góp ý bài nói HSKK</span>
                    </span>
                    {hasApiKey ? (
                      <button
                        type="button"
                        disabled={aiSpeakingLoadingId === currentQ.id || !currentAnswer.trim()}
                        onClick={() => void handleEvaluateExamSpeakingWithAi(currentQ)}
                        className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-extrabold border-b-4 border-violet-800 cursor-pointer"
                      >
                        {aiSpeakingLoadingId === currentQ.id ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>Đang chấm...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={14} />
                            <span>AI chấm câu này</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('settings')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-violet-100 text-violet-700 border border-violet-300 text-xs font-extrabold cursor-pointer"
                      >
                        <Settings size={13} />
                        <span>Cài AI Key</span>
                      </button>
                    )}
                  </div>

                  {!hasApiKey && (
                    <p className="text-xs font-semibold text-violet-900">
                      Bạn chưa cài AI Key nên có thể tự nghe lại bản ghi âm và đối chiếu với bài mẫu sau khi nộp bài. Cài AI Key trong Cài đặt để nhận điểm và góp ý tự động!
                    </p>
                  )}

                  {aiSpeakingErrorByQ[currentQ.id] && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">
                      {aiSpeakingErrorByQ[currentQ.id]}
                    </div>
                  )}

                  {aiSpeakingFeedbackByQ[currentQ.id] && (
                    <div className="rounded-xl bg-white border border-violet-200 p-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-black text-slate-900">
                          Điểm AI: <span className="text-violet-700">{aiSpeakingFeedbackByQ[currentQ.id].score}/100</span>
                        </span>
                        <span className="text-xs font-bold text-emerald-700">
                          {aiSpeakingFeedbackByQ[currentQ.id].encouragement}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">
                        {aiSpeakingFeedbackByQ[currentQ.id].naturalness}
                      </p>
                      {aiSpeakingFeedbackByQ[currentQ.id].corrections.length > 0 && (
                        <ul className="list-disc pl-5 space-y-1 text-xs font-semibold text-slate-700">
                          {aiSpeakingFeedbackByQ[currentQ.id].corrections.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      )}
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 flex items-start justify-between gap-2">
                        <div>
                          <p className="font-hanzi text-sm font-bold text-slate-900">
                            {aiSpeakingFeedbackByQ[currentQ.id].suggestedHanzi}
                          </p>
                          {aiSpeakingFeedbackByQ[currentQ.id].suggestedPinyin && (
                            <p className="text-xs font-bold text-teal-700">
                              {aiSpeakingFeedbackByQ[currentQ.id].suggestedPinyin}
                            </p>
                          )}
                        </div>
                        <AudioButton text={aiSpeakingFeedbackByQ[currentQ.id].suggestedHanzi} size="sm" variant="subtle" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-slate-600">
                    <span>Nội dung bạn đã nói (có thể gõ hoặc dùng phím Micro điện thoại)</span>
                    <span className="text-slate-400 whitespace-nowrap shrink-0">
                      {currentAnswer.trim().length} ký tự
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={currentAnswer}
                    onChange={(e) => handleSelectAnswer(currentQ.id, e.target.value)}
                    placeholder="Câu nói tiếng Trung của bạn sẽ hiện ở đây..."
                    className="w-full rounded-2xl border-2 border-slate-200 focus:border-rose-400 focus:outline-none p-4 font-hanzi text-lg text-slate-900 bg-white resize-y"
                  />
                </div>
              </div>
            ) : isCurrentTextWriting ? (
              <div className="space-y-3">
                <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3.5 text-xs font-bold text-amber-900 flex items-start gap-2">
                  <PenTool size={15} className="shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    Nhập câu hoặc đoạn văn tiếng Trung của bạn vào ô bên dưới. Sau khi nộp bài, hệ thống sẽ đối chiếu với bài viết mẫu và giải thích chi tiết.
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
                    <span>Bài viết của bạn</span>
                    <span className="text-amber-700">
                      {extractHanziChars(currentAnswer).length} chữ Hán · {currentAnswer.trim().length} ký tự
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    value={currentAnswer}
                    onChange={(e) => handleSelectAnswer(currentQ.id, e.target.value)}
                    placeholder="Hãy viết câu trả lời tiếng Trung của bạn tại đây..."
                    className="w-full rounded-2xl border-2 border-slate-200 focus:border-amber-400 focus:outline-none p-4 font-hanzi text-lg text-slate-900 bg-white resize-y"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((option, idx) => {
                  const isSelected = currentAnswer === option;
                  return (
                    <button
                      key={`${currentQ.id}-opt-${idx}`}
                      type="button"
                      onClick={() => handleSelectAnswer(currentQ.id, option)}
                      className={`btn-gamified p-4 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-800 text-white shadow-sm'
                          : 'bg-white hover:bg-indigo-50/70 border-slate-200 hover:border-indigo-300 text-slate-800'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="font-extrabold text-sm md:text-base leading-snug">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={currentQIndex === 0}
                onClick={() => navigateToQuestion(Math.max(0, currentQIndex - 1))}
                className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-black text-sm border-2 border-slate-200 cursor-pointer disabled:cursor-default"
              >
                <ArrowLeft size={16} />
                <span>Câu trước</span>
              </button>

              {currentQIndex + 1 < questions.length ? (
                <button
                  type="button"
                  onClick={() => navigateToQuestion(Math.min(questions.length - 1, currentQIndex + 1))}
                  className="btn-gamified inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm border-b-4 border-indigo-800 cursor-pointer"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  className="btn-gamified inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer"
                >
                  <Send size={16} />
                  <span>Nộp bài thi</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (mode === 'result' && activeExam) {
    const isSpeakingExam = activeExam.track === 'speaking';
    const total = activeExam.questions.length;

    if (isSpeakingExam) {
      const answeredCount = activeExam.questions.filter(
        (q) => (answers[q.id] ?? '').trim().length > 0
      ).length;

      return (
        <div className="space-y-6 max-w-4xl mx-auto pb-8">
          <div className="bg-white rounded-3xl border-2 border-rose-200 border-b-4 p-6 md:p-8 text-center space-y-5 shadow-sm">
            <div className="w-18 h-18 rounded-3xl bg-rose-100 border-2 border-rose-300 text-rose-600 flex items-center justify-center mx-auto">
              <Mic size={36} />
            </div>
            <div className="space-y-1">
              <span className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-rose-100 text-rose-700">
                Hoàn thành bài thi Nói HSKK
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900">
                {activeExam.title}
              </h1>
              <p className="text-sm font-semibold text-slate-500">
                Hãy nghe lại bài nói mẫu bên dưới và tự đối chiếu phát âm, thanh điệu cùng cách diễn đạt của bạn nhé.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
              <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3.5">
                <div className="text-2xl font-black text-rose-700">
                  {answeredCount}/{total}
                </div>
                <div className="text-xs font-bold text-rose-600">Câu đã ghi nhận</div>
              </div>
              <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5">
                <div className="text-2xl font-black text-sky-700">
                  {formatTime(elapsedSeconds)}
                </div>
                <div className="text-xs font-bold text-sky-600">Thời gian làm bài</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleStartExam(activeExam)}
                className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-black text-sm border-b-4 border-rose-700 cursor-pointer"
              >
                <RotateCcw size={16} />
                <span>Luyện nói lại đề này</span>
              </button>
              <button
                type="button"
                onClick={handleExitExam}
                className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm border-2 border-slate-300 cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>Về Phòng thi HSK</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-base font-black text-slate-800">
              Đối chiếu phần nói của bạn với Bài nói mẫu
            </h2>
            {activeExam.questions.map((q, idx) => {
              const userSpoken = (answers[q.id] ?? '').trim();
              const modelText = q.sampleAnswer || q.passageHanzi || q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 p-5 space-y-4 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
                      Câu {idx + 1} · Nói HSKK
                    </span>
                  </div>
                  <div className="font-black text-slate-900 text-sm md:text-base">{q.prompt}</div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-1.5">
                      <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                        Phần bạn đã nói
                      </div>
                      {userSpoken ? (
                        <p className="font-hanzi text-lg font-bold text-slate-900 leading-relaxed">
                          {userSpoken}
                        </p>
                      ) : (
                        <p className="text-sm font-semibold text-slate-400 italic">
                          Chưa ghi lại câu trả lời
                        </p>
                      )}
                    </div>

                    <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
                          Bài nói mẫu tham khảo
                        </span>
                        {modelText && (
                          <AudioButton
                            text={modelText}
                            size="sm"
                            variant="pill"
                            label="Nghe mẫu"
                          />
                        )}
                      </div>
                      <p className="font-hanzi text-lg font-bold text-emerald-950 leading-relaxed">
                        {modelText}
                      </p>
                    </div>
                  </div>

                  {recordedAudioByQ[q.id] && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-sky-50 border border-sky-200 rounded-xl px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-900">
                        <Volume2 size={14} className="text-sky-600" />
                        <span>Bản ghi âm của bạn:</span>
                      </span>
                      <audio controls src={recordedAudioByQ[q.id]} className="w-full sm:w-64 h-9" />
                    </div>
                  )}

                  <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-800">
                        <Sparkles size={13} />
                        <span>Nhận xét từ AI</span>
                      </span>
                      {hasApiKey ? (
                        <button
                          type="button"
                          disabled={aiSpeakingLoadingId === q.id || !userSpoken}
                          onClick={() => void handleEvaluateExamSpeakingWithAi(q)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-extrabold cursor-pointer"
                        >
                          {aiSpeakingLoadingId === q.id ? (
                            <>
                              <Loader2 size={13} className="animate-spin" />
                              <span>Đang chấm...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles size={13} />
                              <span>{aiSpeakingFeedbackByQ[q.id] ? 'Chấm lại bằng AI' : 'AI chấm & góp ý'}</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTab('settings')}
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-violet-700 hover:underline cursor-pointer"
                        >
                          <Settings size={13} />
                          <span>Cài AI Key để mở khóa chấm tự động</span>
                        </button>
                      )}
                    </div>
                    {aiSpeakingErrorByQ[q.id] && (
                      <p className="text-xs font-bold text-rose-700">{aiSpeakingErrorByQ[q.id]}</p>
                    )}
                    {aiSpeakingFeedbackByQ[q.id] && (
                      <div className="bg-white rounded-xl border border-violet-200 p-3 space-y-1.5 text-xs">
                        <div className="font-black text-slate-900">
                          Điểm AI: <span className="text-violet-700">{aiSpeakingFeedbackByQ[q.id].score}/100</span> ·{' '}
                          <span className="text-emerald-700">{aiSpeakingFeedbackByQ[q.id].encouragement}</span>
                        </div>
                        <p className="font-semibold text-slate-700">{aiSpeakingFeedbackByQ[q.id].naturalness}</p>
                        {aiSpeakingFeedbackByQ[q.id].corrections.length > 0 && (
                          <ul className="list-disc pl-4 space-y-0.5 font-semibold text-slate-700">
                            {aiSpeakingFeedbackByQ[q.id].corrections.map((c, cIdx) => (
                              <li key={cIdx}>{c}</li>
                            ))}
                          </ul>
                        )}
                        <p className="font-hanzi text-sm font-bold text-emerald-900">
                          Gợi ý: {aiSpeakingFeedbackByQ[q.id].suggestedHanzi}{' '}
                          {aiSpeakingFeedbackByQ[q.id].suggestedPinyin && (
                            <span className="font-sans text-xs font-bold text-teal-700">
                              ({aiSpeakingFeedbackByQ[q.id].suggestedPinyin})
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 text-xs font-semibold text-slate-700 leading-relaxed">
                    <span className="font-black text-amber-800">Mẹo tự chấm điểm: </span>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    let correctCount = 0;
    const evaluations = activeExam.questions.map((q) => {
      const userVal = (answers[q.id] ?? '').trim();
      if (isTextWritingQuestion(q)) {
        const res = evaluateTextWriting(userVal, q.sampleAnswer ?? q.correctAnswer, q);
        if (res.passed) {
          correctCount += 1;
        }
        return {
          question: q,
          userAnswer: userVal,
          isCorrect: res.passed,
          writingEval: res,
        };
      }
      const isCorrect = userVal === q.correctAnswer;
      if (isCorrect) {
        correctCount += 1;
      }
      return {
        question: q,
        userAnswer: userVal,
        isCorrect,
        writingEval: null as WritingEvalResult | null,
      };
    });

    const sectionSummary = new Map<ExamSectionType, { correct: number; total: number }>();
    for (const ev of evaluations) {
      const entry = sectionSummary.get(ev.question.section) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (ev.isCorrect) {
        entry.correct += 1;
      }
      sectionSummary.set(ev.question.section, entry);
    }

    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = percent >= activeExam.passPercent;

    return (
      <div className="space-y-6 max-w-4xl mx-auto pb-8">
        <div
          className={`bg-white rounded-3xl border-2 border-b-4 p-6 md:p-8 text-center space-y-5 shadow-sm ${
            passed ? 'border-emerald-300' : 'border-amber-300'
          }`}
        >
          <div
            className={`w-20 h-20 rounded-3xl border-2 flex items-center justify-center mx-auto ${
              passed
                ? 'bg-emerald-100 border-emerald-300 text-emerald-600'
                : 'bg-amber-100 border-amber-300 text-amber-600'
            }`}
          >
            <Award size={40} />
          </div>

          <div className="space-y-1.5">
            <span
              className={`inline-block text-xs font-black uppercase tracking-wider px-4 py-1 rounded-full ${
                passed
                  ? 'bg-emerald-500 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {passed ? 'ĐẠT YÊU CẦU' : 'CHƯA ĐẠT — CỐ GẮNG THÊM NHÉ'}
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900">
              {activeExam.title}
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              Mức điểm đạt của đề này là {activeExam.passPercent}%. Xem giải thích chi tiết từng câu ở bên dưới.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-emerald-700">{percent}%</div>
              <div className="text-xs font-bold text-emerald-600">Điểm số</div>
            </div>
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-indigo-700">
                {correctCount}/{total}
              </div>
              <div className="text-xs font-bold text-indigo-600">Câu đạt</div>
            </div>
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-sky-700">
                {formatTime(elapsedSeconds)}
              </div>
              <div className="text-xs font-bold text-sky-600">Thời gian</div>
            </div>
          </div>

          {sectionSummary.size > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {Array.from(sectionSummary.entries()).map(([section, stat]) => (
                <span
                  key={section}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold ${SECTION_META[section].style}`}
                >
                  <span>{SECTION_META[section].label}:</span>
                  <span>
                    {stat.correct}/{stat.total}
                  </span>
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleStartExam(activeExam)}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm border-b-4 border-indigo-800 cursor-pointer"
            >
              <RotateCcw size={16} />
              <span>Làm lại đề này</span>
            </button>
            <button
              type="button"
              onClick={handleExitExam}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm border-2 border-slate-300 cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>Về Phòng thi HSK</span>
            </button>
          </div>
        </div>

        <div className="space-y-3.5">
          <h2 className="text-base font-black text-slate-800">
            Chi tiết bài làm &amp; Giải thích ({total} câu)
          </h2>
          {evaluations.map((item, idx) => {
            const q = item.question;
            const isWritingText = isTextWritingQuestion(q);

            return (
              <div
                key={q.id}
                className={`bg-white rounded-2xl border-2 p-5 space-y-3 ${
                  item.isCorrect ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {item.isCorrect ? (
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle size={18} className="text-rose-600 shrink-0" />
                    )}
                    <span className="text-xs font-black text-slate-700">Câu {idx + 1}</span>
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        SECTION_META[q.section].style
                      }`}
                    >
                      {SECTION_META[q.section].label}
                    </span>
                  </div>

                  {item.writingEval !== null && (
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {item.writingEval.copiedPrompt
                        ? 'Trùng nội dung đề bài'
                        : item.writingEval.isLongEssay && item.writingEval.minRequired !== null
                          ? `${item.writingEval.hanziCount}/${item.writingEval.minRequired} chữ Hán`
                          : `Độ khớp chữ Hán: ${item.writingEval.matchPercent}%`}
                    </span>
                  )}
                </div>

                <div className="font-bold text-slate-900 text-sm md:text-base">{q.prompt}</div>

                {q.passageHanzi && (
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-hanzi text-lg font-bold text-slate-900">
                        {q.passageHanzi}
                      </div>
                      {q.passagePinyin && (
                        <div className="text-xs font-semibold text-slate-500">
                          {q.passagePinyin}
                        </div>
                      )}
                    </div>
                    <AudioButton
                      text={q.audioText ?? q.passageHanzi}
                      audioPath={q.audioPath}
                      size="sm"
                      variant="subtle"
                    />
                  </div>
                )}

                {isWritingText ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                      <div className="text-xs font-black text-slate-500 mb-1">Bài viết của bạn</div>
                      <div className="font-hanzi text-base font-bold text-slate-900">
                        {item.userAnswer || 'Chưa trả lời'}
                      </div>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5">
                      <div className="text-xs font-black text-emerald-700 mb-1">Bài viết mẫu</div>
                      <div className="font-hanzi text-base font-bold text-emerald-950">
                        {q.sampleAnswer || q.correctAnswer}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3 text-xs font-extrabold">
                    <span
                      className={`px-3 py-1.5 rounded-lg ${
                        item.isCorrect
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      Bạn chọn: {item.userAnswer || 'Chưa trả lời'}
                    </span>
                    {!item.isCorrect && (
                      <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800">
                        Đáp án đúng: {q.correctAnswer}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-xs md:text-sm font-semibold text-slate-600 bg-slate-50 rounded-xl p-3 leading-relaxed">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-8">
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 rounded-3xl p-6 md:p-7 text-white shadow-md border-b-4 border-indigo-800">
        <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
          <Award size={14} />
          <span>Chuẩn HSK 3.0 mới nhất</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight">
          Phòng thi HSK 3.0 Thực chiến
        </h1>
        <p className="text-indigo-50 text-sm md:text-base mt-1.5 font-medium max-w-2xl">
          Luyện thi sát cấu trúc HSK 3.0 mới nhất: Bài thi chính (HSK 1–6) và Bài thi Nói HSKK (HSK 3–6).
        </p>

        <div className="flex flex-wrap gap-2.5 mt-4">
          <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-xl text-xs font-extrabold">
            <FileText size={14} />
            <span>{writtenExams.length} đề thi chính</span>
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-xl text-xs font-extrabold">
            <Mic size={14} />
            <span>{speakingExams.length} đề thi Nói HSKK</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-xs">
        <button
          type="button"
          onClick={() => setCenterTab('written')}
          className={`btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-black cursor-pointer ${
            centerTab === 'written'
              ? 'bg-indigo-600 text-white border-b-4 border-indigo-800 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <BookOpen size={17} />
          <span>Bài thi chính (HSK 1–6)</span>
        </button>

        <button
          type="button"
          onClick={() => setCenterTab('speaking')}
          className={`btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-black cursor-pointer ${
            centerTab === 'speaking'
              ? 'bg-rose-500 text-white border-b-4 border-rose-700 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Mic size={17} />
          <span>Bài thi Nói HSKK (HSK 3–6)</span>
        </button>

        <button
          type="button"
          onClick={() => setCenterTab('create')}
          className={`btn-gamified inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-black cursor-pointer ${
            centerTab === 'create'
              ? 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Plus size={17} />
          <span>Thêm đề thi mới</span>
        </button>
      </div>

      {centerTab === 'written' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => setShowWrittenStructure((prev) => !prev)}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 cursor-pointer"
            >
              <div>
                <h2 className="text-sm md:text-base font-black text-slate-900">
                  Cấu trúc bài thi chính HSK 1–6 (Chuẩn HSK 3.0)
                </h2>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Giúp bạn nắm rõ mỗi cấp độ thi mấy phần Nghe – Đọc – Viết và thời gian làm bài.
                </p>
              </div>
              <span className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                {showWrittenStructure ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>

            {showWrittenStructure && (
              <div className="px-5 pb-5 border-t border-slate-100 pt-4">
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 text-xs font-black uppercase">
                        <th className="py-2.5 px-3 rounded-l-xl">Cấp độ</th>
                        <th className="py-2.5 px-3">Nghe</th>
                        <th className="py-2.5 px-3">Đọc</th>
                        <th className="py-2.5 px-3">Viết</th>
                        <th className="py-2.5 px-3">Tổng câu</th>
                        <th className="py-2.5 px-3 rounded-r-xl">Thời gian tham khảo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-bold text-slate-700">
                      {WRITTEN_BLUEPRINTS.map((row) => (
                        <tr key={row.level} className="hover:bg-indigo-50/40">
                          <td className="py-2.5 px-3">
                            <span
                              className={`inline-block text-xs font-black px-2.5 py-1 rounded-lg border ${
                                HSK_BADGE_STYLES[row.level]
                              }`}
                            >
                              {row.label}
                            </span>
                          </td>
                          <td className="py-2.5 px-3">{row.listening}</td>
                          <td className="py-2.5 px-3">{row.reading}</td>
                          <td className="py-2.5 px-3">{row.writing}</td>
                          <td className="py-2.5 px-3 text-indigo-700 font-black">
                            {row.totalQuestions}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600">{row.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
                  {WRITTEN_BLUEPRINTS.map((row) => (
                    <div
                      key={row.level}
                      className="rounded-xl border-2 border-slate-200 p-3.5 space-y-2 bg-slate-50/50"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-black px-2.5 py-0.5 rounded-lg border ${
                            HSK_BADGE_STYLES[row.level]
                          }`}
                        >
                          {row.label}
                        </span>
                        <span className="text-xs font-black text-indigo-700">
                          {row.totalQuestions} · {row.duration}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold text-slate-600">
                        <div className="bg-white rounded-lg p-1.5 border border-slate-200 text-center">
                          <div className="text-slate-400">Nghe</div>
                          <div className="text-slate-800">{row.listening}</div>
                        </div>
                        <div className="bg-white rounded-lg p-1.5 border border-slate-200 text-center">
                          <div className="text-slate-400">Đọc</div>
                          <div className="text-slate-800">{row.reading}</div>
                        </div>
                        <div className="bg-white rounded-lg p-1.5 border border-slate-200 text-center">
                          <div className="text-slate-400">Viết</div>
                          <div className="text-slate-800">{row.writing}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {WRITTEN_LEVEL_FILTERS.map((item) => {
              const active = writtenFilter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setWrittenFilter(item.value)}
                  className={`btn-gamified px-4 py-2 rounded-xl text-xs font-black border-2 cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-800 border-b-4'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {filteredWrittenExams.length === 0 ? (
            <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-600">
                Chưa có đề thi chính nào ở mục này. Bạn có thể tự tạo ngay bằng Trợ lý AI!
              </p>
              <button
                type="button"
                onClick={() => {
                  handleSelectCreateTrack('written');
                  setCenterTab('create');
                }}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer"
              >
                <Sparkles size={16} />
                <span>Thêm đề thi mới</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredWrittenExams.map((exam) => {
                const counts = getExamSectionCounts(exam);
                return (
                  <div
                    key={exam.id}
                    className="bg-white rounded-2xl border-2 border-slate-200 border-b-4 p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-indigo-300 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-xs font-black px-2.5 py-1 rounded-lg border ${
                              HSK_BADGE_STYLES[exam.difficulty]
                            }`}
                          >
                            {HSK_LABELS[exam.difficulty]}
                          </span>
                          {exam.isAdminPublished || publishedIdSet.has(exam.id) ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                              <ShieldCheck size={12} />
                              {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                            </span>
                          ) : (
                            exam.isCustom && (
                              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Tự thêm
                              </span>
                            )
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {isAdmin && (
                            <button
                              type="button"
                              disabled={publishingExamId === exam.id}
                              onClick={() => void handleTogglePublishExam(exam)}
                              className="px-2 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 cursor-pointer disabled:opacity-60"
                            >
                              {publishingExamId === exam.id
                                ? '...'
                                : exam.isAdminPublished || publishedIdSet.has(exam.id)
                                  ? 'Gỡ'
                                  : 'Đăng'}
                            </button>
                          )}
                          {(exam.isCustom ||
                            (isAdmin && (exam.isAdminPublished || publishedIdSet.has(exam.id)))) && (
                            <button
                              type="button"
                              onClick={() => handleDeleteExam(exam)}
                              aria-label="Xóa đề thi"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-base font-black text-slate-900 leading-snug">
                          {exam.title}
                        </h3>
                        <p className="text-xs font-semibold text-slate-500 mt-1 leading-relaxed">
                          {exam.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                        {counts.listening > 0 && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
                            <Headphones size={12} />
                            <span>Nghe: {counts.listening}</span>
                          </span>
                        )}
                        {counts.reading > 0 && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <BookOpen size={12} />
                            <span>Đọc: {counts.reading}</span>
                          </span>
                        )}
                        {counts.writing > 0 && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                            <PenTool size={12} />
                            <span>Viết: {counts.writing}</span>
                          </span>
                        )}
                        {counts.other > 0 && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-200">
                            <span>Ngữ pháp / Điền từ: {counts.other}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 text-xs font-extrabold text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <FileText size={14} />
                          <span>{exam.questions.length} câu</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={14} />
                          <span>{exam.durationMinutes} phút</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleStartExam(exam)}
                        className="btn-gamified inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm border-b-4 border-indigo-800 cursor-pointer"
                      >
                        <Play size={15} className="fill-current" />
                        <span>Vào phòng thi</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {centerTab === 'speaking' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSpeakingStructure((prev) => !prev)}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 cursor-pointer"
            >
              <div>
                <h2 className="text-sm md:text-base font-black text-slate-900">
                  Cấu trúc bài thi Nói HSKK 3.0 (HSK 3–6)
                </h2>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Từ HSK 3 trở lên có phần thi Nói HSKK riêng, luyện phản xạ nghe – nhắc lại và trình bày ý kiến.
                </p>
              </div>
              <span className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                {showSpeakingStructure ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>

            {showSpeakingStructure && (
              <div className="px-5 pb-5 border-t border-slate-100 pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SPEAKING_BLUEPRINTS.map((card) => (
                  <div
                    key={card.level}
                    className={`rounded-2xl border-2 p-4 space-y-2 ${card.accent}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-black px-2.5 py-0.5 rounded-lg border ${
                          HSK_BADGE_STYLES[card.level]
                        }`}
                      >
                        {card.label}
                      </span>
                    </div>
                    <div className="text-sm font-black text-slate-900">
                      {card.questionSummary} · {card.duration}
                    </div>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                      {card.tasks}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {SPEAKING_LEVEL_FILTERS.map((item) => {
              const active = speakingFilter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setSpeakingFilter(item.value)}
                  className={`btn-gamified px-4 py-2 rounded-xl text-xs font-black border-2 cursor-pointer ${
                    active
                      ? 'bg-rose-500 text-white border-rose-700 border-b-4'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {filteredSpeakingExams.length === 0 ? (
            <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-600">
                Chưa có đề thi Nói HSKK nào ở cấp độ này. Bạn có thể tạo thêm đề mới trong vài giây!
              </p>
              <button
                type="button"
                onClick={() => {
                  handleSelectCreateTrack('speaking');
                  setCenterTab('create');
                }}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white font-black text-sm border-b-4 border-rose-700 cursor-pointer"
              >
                <Sparkles size={16} />
                <span>Tạo đề Nói HSKK mới</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSpeakingExams.map((exam) => (
                <div
                  key={exam.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 border-b-4 p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-rose-300 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-black px-2.5 py-1 rounded-lg border ${
                            HSK_BADGE_STYLES[exam.difficulty]
                          }`}
                        >
                          {HSK_LABELS[exam.difficulty]} · HSKK
                        </span>
                        {exam.isAdminPublished || publishedIdSet.has(exam.id) ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                            <ShieldCheck size={12} />
                            {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                          </span>
                        ) : (
                          exam.isCustom && (
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Tự thêm
                            </span>
                          )
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        {isAdmin && (
                          <button
                            type="button"
                            disabled={publishingExamId === exam.id}
                            onClick={() => void handleTogglePublishExam(exam)}
                            className="px-2 py-1 rounded-lg text-[11px] font-extrabold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 cursor-pointer disabled:opacity-60"
                          >
                            {publishingExamId === exam.id
                              ? '...'
                              : exam.isAdminPublished || publishedIdSet.has(exam.id)
                                ? 'Gỡ'
                                : 'Đăng'}
                          </button>
                        )}
                        {(exam.isCustom ||
                          (isAdmin && (exam.isAdminPublished || publishedIdSet.has(exam.id)))) && (
                          <button
                            type="button"
                            onClick={() => handleDeleteExam(exam)}
                            aria-label="Xóa đề thi"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-slate-900 leading-snug">
                        {exam.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1 leading-relaxed">
                        {exam.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs font-extrabold text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Mic size={14} />
                        <span>{exam.questions.length} câu nói</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={14} />
                        <span>{exam.durationMinutes} phút</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartExam(exam)}
                      className="btn-gamified inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-sm border-b-4 border-rose-700 cursor-pointer"
                    >
                      <Mic size={15} />
                      <span>Bắt đầu thi Nói</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {centerTab === 'create' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 md:p-6 shadow-xs space-y-5">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                <Sparkles size={13} />
                <span>Cách 1 · Nhanh nhất</span>
              </span>
              <h2 className="text-lg md:text-xl font-black text-slate-900">
                Tạo đề tự động ngay tại đây (dùng Trợ lý AI)
              </h2>
              <p className="text-xs md:text-sm font-semibold text-slate-500">
                Chỉ cần chọn loại bài thi, cấp độ HSK và chủ đề bạn muốn ôn — Trợ lý AI sẽ tự soạn bộ đề đầy đủ đáp án và giải thích tiếng Việt.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-500">
                  1. Chọn loại bài thi
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectCreateTrack('written')}
                    className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 cursor-pointer ${
                      createTrack === 'written'
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-950'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <BookOpen size={20} className="text-indigo-600 shrink-0" />
                    <div>
                      <div className="font-black text-sm">Bài thi chính (HSK 1–6)</div>
                      <div className="text-xs font-semibold text-slate-500">
                        Gồm Nghe, Đọc và Viết
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectCreateTrack('speaking')}
                    className={`p-3.5 rounded-2xl border-2 text-left flex items-center gap-3 cursor-pointer ${
                      createTrack === 'speaking'
                        ? 'bg-rose-50 border-rose-500 text-rose-950'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Mic size={20} className="text-rose-600 shrink-0" />
                    <div>
                      <div className="font-black text-sm">Bài thi Nói HSKK (HSK 3–6)</div>
                      <div className="text-xs font-semibold text-slate-500">
                        Luyện nghe nhắc lại &amp; trình bày bằng giọng nói
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-500">
                  2. Chọn cấp độ HSK
                </label>
                <div className="flex flex-wrap gap-2">
                  {(createTrack === 'speaking' ? SPEAKING_CREATE_LEVELS : ALL_CREATE_LEVELS).map(
                    (lvl) => {
                      const selected = formDifficulty === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setFormDifficulty(lvl)}
                          className={`btn-gamified px-4 py-2 rounded-xl text-xs font-black border-2 cursor-pointer ${
                            selected
                              ? 'bg-indigo-600 text-white border-indigo-800 border-b-4'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {HSK_LABELS[lvl]}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-500">
                    3. Chủ đề muốn luyện
                  </label>
                  <input
                    type="text"
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    placeholder="Ví dụ: Giao tiếp mua sắm, công sở, du lịch, gia đình..."
                    className="w-full rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none px-4 py-2.5 text-sm font-bold text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-500">
                    Số câu hỏi
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={25}
                    value={formQuestionCount}
                    onChange={(e) => setFormQuestionCount(Number(e.target.value) || 5)}
                    className="w-full rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none px-4 py-2.5 text-sm font-bold text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-500">
                    Thời gian làm bài (phút)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={120}
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value) || 10)}
                    className="w-full rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none px-4 py-2.5 text-sm font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>

            {!hasApiKey && (
              <div className="bg-violet-50 border-2 border-violet-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-xs md:text-sm font-bold text-violet-950">
                  <Sparkles size={18} className="text-violet-600 shrink-0 mt-0.5" />
                  <span>
                    Để tạo đề tự động trực tiếp trên ứng dụng, hãy kết nối Trợ lý AI trong mục Cài đặt (hoặc dùng Cách 2 miễn phí ở bên dưới).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className="btn-gamified inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white font-black text-xs border-b-4 border-violet-800 shrink-0 cursor-pointer"
                >
                  <Settings size={14} />
                  <span>Mở Cài đặt</span>
                </button>
              </div>
            )}

            {createError && (
              <div className="bg-rose-50 border-2 border-rose-200 rounded-xl px-4 py-3 text-xs md:text-sm font-bold text-rose-700 flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{createError}</span>
              </div>
            )}

            <div className="space-y-3">
              {isAdmin && (
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishAsAdmin}
                    onChange={(e) => setPublishAsAdmin(e.target.checked)}
                    className="accent-indigo-600 w-4 h-4"
                  />
                  <ShieldCheck size={15} className="text-indigo-600" />
                  <span>Phát hành đề thi mới cho tất cả mọi người (Admin)</span>
                </label>
              )}
              <div>
                <button
                  type="button"
                  disabled={isGenerating || !hasApiKey}
                  onClick={handleGenerateWithAi}
                  className="btn-gamified w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-black text-sm md:text-base border-b-4 border-emerald-700 cursor-pointer disabled:cursor-default"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Trợ lý AI đang soạn đề thi...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      <span>Tự tạo đề bằng Trợ lý AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-xs overflow-hidden">
            <button
              type="button"
              onClick={() => setShowExternalGuide((prev) => !prev)}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 cursor-pointer"
            >
              <div className="space-y-0.5">
                <span className="inline-block text-[11px] font-black uppercase tracking-wider text-sky-700">
                  Cách 2 · Không cần cài đặt gì thêm
                </span>
                <h2 className="text-base md:text-lg font-black text-slate-900">
                  Tạo đề bằng ChatGPT / Gemini bên ngoài rồi dán vào
                </h2>
              </div>
              <span className="w-8 h-8 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                {showExternalGuide ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>

            {showExternalGuide && (
              <div className="px-5 pb-6 pt-4 border-t border-slate-100 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <div className="text-xs font-black text-indigo-700">Bước 1</div>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                      Bấm nút bên dưới để sao chép sẵn mẫu câu lệnh theo đúng cấp độ &amp; chủ đề bạn đã chọn ở trên.
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="btn-gamified w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black border-b-2 border-indigo-800 cursor-pointer"
                    >
                      {copiedPrompt ? <Check size={14} /> : <Copy size={14} />}
                      <span>
                        {copiedPrompt ? 'Đã sao chép!' : 'Sao chép mẫu câu lệnh cho AI'}
                      </span>
                    </button>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <div className="text-xs font-black text-indigo-700">Bước 2</div>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                      Mở ChatGPT hoặc Gemini, dán mẫu câu lệnh vừa sao chép và gửi đi. Chờ AI viết xong rồi bấm sao chép toàn bộ kết quả.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <div className="text-xs font-black text-indigo-700">Bước 3</div>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                      Dán kết quả vào ô bên dưới (hoặc chọn tệp đề thi có sẵn từ máy) rồi bấm <strong>Lưu đề thi</strong>.
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                      Dán kết quả đề thi từ AI vào đây
                    </label>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer"
                    >
                      <Upload size={14} />
                      <span>Chọn tệp từ máy</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,.txt"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>

                  <textarea
                    rows={6}
                    value={pasteInput}
                    onChange={(e) => {
                      setPasteInput(e.target.value);
                      setPasteError(null);
                    }}
                    placeholder="Dán toàn bộ nội dung đề thi bạn vừa sao chép từ ChatGPT / Gemini vào đây..."
                    className="w-full rounded-2xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none p-4 text-xs md:text-sm font-mono text-slate-800 bg-slate-50/50 resize-y"
                  />

                  {pasteError && (
                    <div className="bg-rose-50 border-2 border-rose-200 rounded-xl px-4 py-3 text-xs font-bold text-rose-700 flex items-center gap-2">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{pasteError}</span>
                    </div>
                  )}

                  {isAdmin && (
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={publishAsAdmin}
                        onChange={(e) => setPublishAsAdmin(e.target.checked)}
                        className="accent-indigo-600 w-4 h-4"
                      />
                      <ShieldCheck size={15} className="text-indigo-600" />
                      <span>Phát hành đề thi cho tất cả mọi người (Admin)</span>
                    </label>
                  )}

                  <button
                    type="button"
                    disabled={!pasteInput.trim()}
                    onClick={handleImportPastedExam}
                    className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-black text-sm border-b-4 border-indigo-800 cursor-pointer disabled:cursor-default"
                  >
                    <Check size={16} />
                    <span>Lưu đề thi</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
