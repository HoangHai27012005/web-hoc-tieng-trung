import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Disc,
  Eye,
  EyeOff,
  FileJson,
  Keyboard,
  Languages,
  Lightbulb,
  Loader2,
  Mic,
  MicOff,
  MousePointerClick,
  Play,
  RotateCcw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Square,
  Star,
  Target,
  Trash2,
  Trophy,
  User,
  Users,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { buildRoleplayAiPrompt, parseRoleplayAiJson } from '../../data/roleplayPromptTemplate';
import { MINI_DICTIONARY } from '../../data/miniDictionary';
import { resolveScenarioVisuals } from '../../data/sceneVisuals';
import {
  isAudioRecordingSupported,
  revokeRecordedAudioUrl,
  startAudioRecording,
  type AudioRecordingHandle,
} from '../../services/audioRecorderService';
import { getTodayDateKey } from '../../services/gamificationService';
import {
  evaluateSpeakingWithAi,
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
import { ScenarioIcon } from '../common/ScenarioIcon';
import { ConversationStage } from '../conversation/ConversationStage';
import type {
  HskLevel,
  RoleplayChoice,
  RoleplayScenario,
  RoleplayTurn,
  VocabWord,
} from '../../types';

type HubTab = 'today' | 'library' | 'ai-studio';
type DifficultyFilter = 'ALL' | HskLevel;
type GameplayMode = 'choice' | 'free';
type TurnQuality = RoleplayChoice['quality'];

interface TextSegment {
  type: 'text' | 'word';
  text: string;
  word?: VocabWord;
}

interface CompletedTurnRecord {
  turn: RoleplayTurn;
  mode: GameplayMode;
  userHanzi: string;
  userPinyin?: string;
  userTranslation?: string;
  quality: TurnQuality;
  feedback: string;
  similarityScore?: number;
  selectedChoiceId?: string;
}

interface SelectedWordPopup {
  turnId: string;
  word: VocabWord;
}

interface PresetTopic {
  label: string;
  topic: string;
  userRole: string;
  partnerRole: string;
  hskLevel: HskLevel;
}

const PRESET_TOPICS: PresetTopic[] = [
  {
    label: 'Tiệm bánh',
    topic: 'Người bán hàng tiệm bánh',
    userRole: 'Khách mua bánh',
    partnerRole: 'Nhân viên tiệm bánh',
    hskLevel: 'HSK1',
  },
  {
    label: 'Thuê xe máy',
    topic: 'Thuê xe máy đi du lịch',
    userRole: 'Du khách',
    partnerRole: 'Chủ cửa hàng cho thuê xe',
    hskLevel: 'HSK2',
  },
  {
    label: 'Cà phê bạn thân',
    topic: 'Đi cà phê với bạn thân',
    userRole: 'Bạn thân',
    partnerRole: 'Bạn thân người Trung Quốc',
    hskLevel: 'HSK2',
  },
  {
    label: 'Hỏi đường ga tàu',
    topic: 'Hỏi đường đổi tuyến ở ga tàu điện ngầm',
    userRole: 'Hành khách',
    partnerRole: 'Nhân viên nhà ga',
    hskLevel: 'HSK3',
  },
  {
    label: 'Phỏng vấn công việc',
    topic: 'Phỏng vấn thực tập tại công ty công nghệ',
    userRole: 'Ứng viên',
    partnerRole: 'Trưởng nhóm tuyển dụng',
    hskLevel: 'HSK4',
  },
];

const DIFFICULTY_FILTERS: { value: DifficultyFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK1' },
  { value: 'HSK2', label: 'HSK2' },
  { value: 'HSK3', label: 'HSK3' },
  { value: 'HSK4', label: 'HSK4' },
  { value: 'HSK5', label: 'HSK5' },
  { value: 'HSK6', label: 'HSK6' },
  { value: 'Custom', label: 'Custom' },
];

const HSK_OPTIONS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'Custom'];

const LEVEL_BADGE_STYLES: Record<HskLevel, string> = {
  HSK1: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  HSK2: 'bg-sky-100 text-sky-800 border-sky-200',
  HSK3: 'bg-amber-100 text-amber-800 border-amber-200',
  HSK4: 'bg-violet-100 text-violet-800 border-violet-200',
  HSK5: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  HSK6: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  Custom: 'bg-rose-100 text-rose-800 border-rose-200',
};

const ACCENT_STYLES: Record<string, { bar: string; chip: string; border: string }> = {
  emerald: {
    bar: 'from-emerald-500 to-teal-500',
    chip: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    border: 'hover:border-emerald-400',
  },
  sky: {
    bar: 'from-sky-500 to-blue-500',
    chip: 'bg-sky-50 text-sky-700 border-sky-200',
    border: 'hover:border-sky-400',
  },
  amber: {
    bar: 'from-amber-500 to-orange-500',
    chip: 'bg-amber-50 text-amber-700 border-amber-200',
    border: 'hover:border-amber-400',
  },
  violet: {
    bar: 'from-violet-500 to-purple-500',
    chip: 'bg-violet-50 text-violet-700 border-violet-200',
    border: 'hover:border-violet-400',
  },
  rose: {
    bar: 'from-rose-500 to-pink-500',
    chip: 'bg-rose-50 text-rose-700 border-rose-200',
    border: 'hover:border-rose-400',
  },
};

function getAccentStyle(accentColor: string) {
  const lower = accentColor.toLowerCase();
  for (const key of Object.keys(ACCENT_STYLES)) {
    if (lower.includes(key)) {
      return ACCENT_STYLES[key];
    }
  }
  return ACCENT_STYLES.emerald;
}

function segmentTextWithVocab(text: string, vocabularies: VocabWord[]): TextSegment[] {
  const candidateMap = new Map<string, VocabWord>();
  for (const word of vocabularies) {
    const clean = word.hanzi.trim();
    if (clean.length > 0 && !candidateMap.has(clean) && text.includes(clean)) {
      candidateMap.set(clean, word);
    }
  }

  for (const [hanzi, entry] of Object.entries(MINI_DICTIONARY)) {
    if (hanzi.length > 0 && !candidateMap.has(hanzi) && text.includes(hanzi)) {
      candidateMap.set(hanzi, {
        id: `dict-${hanzi}`,
        hanzi,
        pinyin: entry.pinyin,
        meaning: entry.meaning,
        hskLevel: entry.hskLevel,
        category: entry.category,
        srs: {
          easeFactor: 2.5,
          intervalDays: 0,
          repetitions: 0,
          nextReviewAt: '',
          lapses: 0,
        },
        createdAt: '',
      });
    }
  }

  const candidates = Array.from(candidateMap.values()).sort(
    (a, b) => b.hanzi.length - a.hanzi.length,
  );

  if (candidates.length === 0) {
    return [{ type: 'text', text }];
  }

  const segments: TextSegment[] = [];
  let cursor = 0;
  let plainBuffer = '';

  while (cursor < text.length) {
    let matched: VocabWord | null = null;
    for (const candidate of candidates) {
      if (text.startsWith(candidate.hanzi, cursor)) {
        matched = candidate;
        break;
      }
    }

    if (matched) {
      if (plainBuffer.length > 0) {
        segments.push({ type: 'text', text: plainBuffer });
        plainBuffer = '';
      }
      segments.push({ type: 'word', text: matched.hanzi, word: matched });
      cursor += matched.hanzi.length;
    } else {
      plainBuffer += text[cursor];
      cursor += 1;
    }
  }

  if (plainBuffer.length > 0) {
    segments.push({ type: 'text', text: plainBuffer });
  }

  return segments;
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function shuffleChoices(choices: RoleplayChoice[], seedKey: string): RoleplayChoice[] {
  const result = [...choices];
  let state = hashSeed(seedKey);
  for (let i = result.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

function normalizeChinese(text: string): string {
  return text
    .trim()
    .replace(/[\s，。！？、；：“”‘’（）()【】\[\],.!?;:'"\-—…~·]/g, '');
}

function computeChineseSimilarity(input: string, target: string): number {
  const a = normalizeChinese(input);
  const b = normalizeChinese(target);
  if (!a || !b) {
    return 0;
  }
  if (a === b) {
    return 100;
  }

  const targetCounts = new Map<string, number>();
  for (const ch of b) {
    targetCounts.set(ch, (targetCounts.get(ch) ?? 0) + 1);
  }

  let overlap = 0;
  for (const ch of a) {
    const remaining = targetCounts.get(ch) ?? 0;
    if (remaining > 0) {
      overlap += 1;
      targetCounts.set(ch, remaining - 1);
    }
  }

  const dice = (2 * overlap) / (a.length + b.length);
  return Math.min(100, Math.round(dice * 100));
}

function getQualityMeta(quality: TurnQuality): {
  label: string;
  badgeClass: string;
  panelClass: string;
  dotClass: string;
  isTrap: boolean;
} {
  if (quality === 'best') {
    return {
      label: 'Tuyệt vời / Tự nhiên',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      panelClass: 'bg-emerald-50 border-emerald-300 text-emerald-900',
      dotClass: 'bg-emerald-500',
      isTrap: false,
    };
  }
  if (quality === 'acceptable') {
    return {
      label: 'Chấp nhận được',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
      panelClass: 'bg-sky-50 border-sky-300 text-sky-900',
      dotClass: 'bg-sky-500',
      isTrap: false,
    };
  }
  if (quality === 'trap') {
    return {
      label: 'Sập bẫy! Sai ngữ cảnh',
      badgeClass: 'bg-red-100 text-red-900 border-red-400',
      panelClass: 'bg-red-50 border-red-400 text-red-950',
      dotClass: 'bg-red-600',
      isTrap: true,
    };
  }
  return {
    label: 'Hơi cứng / Thiếu tự nhiên',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    panelClass: 'bg-amber-50 border-amber-300 text-amber-900',
    dotClass: 'bg-amber-500',
    isTrap: false,
  };
}

function getBestChoice(turn: RoleplayTurn): RoleplayChoice {
  return (
    turn.choices.find((choice) => choice.quality === 'best') ??
    turn.choices[0]
  );
}

export const RoleplayView: React.FC = () => {
  const {
    vocabularies,
    roleplays,
    todayRoleplay,
    progress,
    settings,
    isAdmin,
    publishedContentIds,
    completeRoleplay,
    addRoleplaysBatch,
    deleteRoleplay,
    publishRoleplaysToServer,
    unpublishContentFromServer,
    showNotice,
    setActiveTab,
  } = useApp();

  const [publishAsAdmin, setPublishAsAdmin] = useState(true);
  const [publishingRoleplayId, setPublishingRoleplayId] = useState<string | null>(null);
  const publishedIdSet = useMemo(() => new Set(publishedContentIds), [publishedContentIds]);

  const [hubTab, setHubTab] = useState<HubTab>('today');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('ALL');
  const [librarySearch, setLibrarySearch] = useState('');

  const [aiTopic, setAiTopic] = useState('Người bán hàng tiệm bánh');
  const [aiUserRole, setAiUserRole] = useState('Khách mua bánh');
  const [aiPartnerRole, setAiPartnerRole] = useState('Nhân viên tiệm bánh');
  const [aiHskLevel, setAiHskLevel] = useState<HskLevel>('HSK2');
  const [aiTurnsCount, setAiTurnsCount] = useState(4);
  const [aiScenarioCount, setAiScenarioCount] = useState(1);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importedScenarios, setImportedScenarios] = useState<RoleplayScenario[]>([]);
  const [isImporting, setIsImporting] = useState(false);

  const [activeScenario, setActiveScenario] = useState<RoleplayScenario | null>(null);
  const [playSessionId, setPlaySessionId] = useState(1);
  const [gameplayMode, setGameplayMode] = useState<GameplayMode>('choice');
  const [showPinyin, setShowPinyin] = useState(settings.showPinyinByDefault);
  const [showTranslation, setShowTranslation] = useState(true);
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0);
  const [completedTurns, setCompletedTurns] = useState<CompletedTurnRecord[]>([]);
  const [activeTurnResult, setActiveTurnResult] = useState<CompletedTurnRecord | null>(null);
  const [freeInput, setFreeInput] = useState('');
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordAudioError, setRecordAudioError] = useState<string | null>(null);
  const [aiSpeakLoading, setAiSpeakLoading] = useState(false);
  const [aiSpeakError, setAiSpeakError] = useState<string | null>(null);
  const [aiSpeakResult, setAiSpeakResult] = useState<SpeakingEvaluationResult | null>(null);
  const [selectedWordPopup, setSelectedWordPopup] = useState<SelectedWordPopup | null>(null);
  const [isCompletedView, setIsCompletedView] = useState(false);

  const completionRecordedRef = useRef(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);
  const speechHandleRef = useRef<SpeechSessionHandle | null>(null);
  const recorderHandleRef = useRef<AudioRecordingHandle | null>(null);
  const recordedUrlRef = useRef<string | null>(null);
  const speechSupported = useMemo(() => isSpeechRecognitionSupported(), []);
  const audioRecordingSupported = useMemo(() => isAudioRecordingSupported(), []);
  const hasAiKey = hasConfiguredAiKey(settings);
  const activeAiConfig = resolveActiveAiConfig(settings);

  useEffect(() => {
    recordedUrlRef.current = recordedAudioUrl;
  }, [recordedAudioUrl]);

  useEffect(() => {
    return () => {
      speechHandleRef.current?.abort();
      speechHandleRef.current = null;
      recorderHandleRef.current?.cancel();
      recorderHandleRef.current = null;
      revokeRecordedAudioUrl(recordedUrlRef.current);
    };
  }, []);

  useEffect(() => {
    speechHandleRef.current?.abort();
    speechHandleRef.current = null;
    recorderHandleRef.current?.cancel();
    recorderHandleRef.current = null;
    revokeRecordedAudioUrl(recordedUrlRef.current);
    setRecordedAudioUrl(null);
    setIsRecordingAudio(false);
    setRecordAudioError(null);
    setAiSpeakResult(null);
    setAiSpeakError(null);
    setIsListeningSpeech(false);
    setSpeechError(null);
  }, [currentTurnIndex, activeScenario, gameplayMode]);

  const handleToggleAudioRecording = async () => {
    setRecordAudioError(null);
    if (isRecordingAudio && recorderHandleRef.current) {
      const clip = await recorderHandleRef.current.stop();
      recorderHandleRef.current = null;
      setIsRecordingAudio(false);
      if (clip) {
        revokeRecordedAudioUrl(recordedUrlRef.current);
        setRecordedAudioUrl(clip.blobUrl);
      }
      return;
    }
    try {
      const handle = await startAudioRecording();
      recorderHandleRef.current = handle;
      setIsRecordingAudio(true);
    } catch (error) {
      setRecordAudioError(error instanceof Error ? error.message : 'Không thể bắt đầu thu âm.');
    }
  };

  const handleAskAiSpeakingFeedback = async () => {
    if (!activeScenario || !currentTurn || !hasAiKey) {
      return;
    }
    const spoken = (activeTurnResult?.userHanzi || freeInput).trim();
    if (!spoken || spoken === '(Đã luyện nói thành tiếng)') {
      setAiSpeakError('Hãy nói bằng Micro hoặc nhập câu trả lời trước khi nhờ AI chấm nhé.');
      return;
    }
    const best = getBestChoice(currentTurn);
    setAiSpeakLoading(true);
    setAiSpeakError(null);
    try {
      const result = await evaluateSpeakingWithAi({
        aiConfig: activeAiConfig,
        promptVi: `${activeScenario.title} — ${currentTurn.userGoalVi} (Đối phương vừa nói: "${currentTurn.partnerHanzi}")`,
        expectedHanzi: best.hanzi,
        spokenText: spoken,
        level: activeScenario.difficulty,
      });
      setAiSpeakResult(result);
    } catch (error) {
      setAiSpeakError(
        error instanceof Error
          ? error.message
          : `Không thể chấm điểm bằng ${getAiProviderLabel(activeAiConfig.provider)}.`,
      );
    } finally {
      setAiSpeakLoading(false);
    }
  };

  const handleToggleSpeechInput = () => {
    if (isListeningSpeech) {
      speechHandleRef.current?.stop();
      speechHandleRef.current = null;
      setIsListeningSpeech(false);
      return;
    }

    setSpeechError(null);
    const handle = startChineseSpeechRecognition({
      onTranscript: (text) => {
        setFreeInput(text);
      },
      onError: (message) => {
        setSpeechError(message);
        setIsListeningSpeech(false);
      },
      onEnd: () => {
        setIsListeningSpeech(false);
        speechHandleRef.current = null;
      },
    });
    if (handle) {
      speechHandleRef.current = handle;
      setIsListeningSpeech(true);
    }
  };

  const todayKey = useMemo(() => getTodayDateKey(), []);
  const isTodayMissionCompleted = useMemo(() => {
    if (progress.completedRoleplayDates.includes(todayKey)) {
      return true;
    }
    return todayRoleplay ? progress.completedRoleplayIds.includes(todayRoleplay.id) : false;
  }, [progress.completedRoleplayDates, progress.completedRoleplayIds, todayKey, todayRoleplay]);

  const generatedPrompt = useMemo(
    () =>
      buildRoleplayAiPrompt({
        topic: aiTopic.trim() || 'Giao tiếp đời sống hằng ngày',
        userRole: aiUserRole.trim() || 'Người học tiếng Trung',
        partnerRole: aiPartnerRole.trim() || 'Người bản xứ',
        difficulty: aiHskLevel,
        turnsCount: aiTurnsCount,
        scenarioCount: aiScenarioCount,
      }),
    [aiTopic, aiUserRole, aiPartnerRole, aiHskLevel, aiTurnsCount, aiScenarioCount],
  );

  const countByDifficulty = useMemo(() => {
    const counts: Record<DifficultyFilter, number> = {
      ALL: roleplays.length,
      HSK1: 0,
      HSK2: 0,
      HSK3: 0,
      HSK4: 0,
      HSK5: 0,
      HSK6: 0,
      Custom: 0,
    };
    for (const item of roleplays) {
      counts[item.difficulty] = (counts[item.difficulty] ?? 0) + 1;
    }
    return counts;
  }, [roleplays]);

  const filteredRoleplays = useMemo(() => {
    const query = librarySearch.trim().toLowerCase();
    return roleplays.filter((item) => {
      const matchesDifficulty =
        difficultyFilter === 'ALL' || item.difficulty === difficultyFilter;
      if (!matchesDifficulty) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.setting.toLowerCase().includes(query) ||
        item.userRole.toLowerCase().includes(query) ||
        item.partnerRole.toLowerCase().includes(query)
      );
    });
  }, [roleplays, difficultyFilter, librarySearch]);

  const currentTurn = useMemo(() => {
    if (!activeScenario || isCompletedView) {
      return null;
    }
    return activeScenario.turns[currentTurnIndex] ?? null;
  }, [activeScenario, currentTurnIndex, isCompletedView]);

  const shuffledCurrentChoices = useMemo(() => {
    if (!activeScenario || !currentTurn) {
      return [];
    }
    return shuffleChoices(
      currentTurn.choices,
      `${activeScenario.id}-${currentTurn.id}-${playSessionId}`,
    );
  }, [activeScenario, currentTurn, playSessionId]);

  useEffect(() => {
    if (activeScenario && !isCompletedView && chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeScenario, currentTurnIndex, activeTurnResult, isCompletedView]);

  const startScenario = (scenario: RoleplayScenario) => {
    setActiveScenario(scenario);
    setPlaySessionId((prev) => prev + 1);
    setCurrentTurnIndex(0);
    setCompletedTurns([]);
    setActiveTurnResult(null);
    setFreeInput('');
    setSelectedWordPopup(null);
    setIsCompletedView(false);
    setShowPinyin(settings.showPinyinByDefault);
    completionRecordedRef.current = false;
  };

  const exitScenario = () => {
    setActiveScenario(null);
    setActiveTurnResult(null);
    setSelectedWordPopup(null);
    setIsCompletedView(false);
    completionRecordedRef.current = false;
  };

  const handleSelectChoice = (choice: RoleplayChoice) => {
    if (!currentTurn || activeTurnResult) {
      return;
    }
    setActiveTurnResult({
      turn: currentTurn,
      mode: 'choice',
      userHanzi: choice.hanzi,
      userPinyin: choice.pinyin,
      userTranslation: choice.translation,
      quality: choice.quality,
      feedback: choice.feedback,
      selectedChoiceId: choice.id,
    });
  };

  const handleEvaluateFreeResponse = () => {
    if (!currentTurn || activeTurnResult) {
      return;
    }
    const best = getBestChoice(currentTurn);
    const trimmed = freeInput.trim();

    if (!trimmed) {
      setActiveTurnResult({
        turn: currentTurn,
        mode: 'free',
        userHanzi: '(Đã luyện nói thành tiếng)',
        userPinyin: best.pinyin,
        userTranslation: best.translation,
        quality: 'acceptable',
        feedback:
          'Bạn đã tự luyện phản xạ nói! Hãy nghe mẫu chuẩn bên dưới và đọc theo để nhớ ngữ điệu tự nhiên.',
        similarityScore: undefined,
      });
      return;
    }

    const bestSimilarity = computeChineseSimilarity(trimmed, best.hanzi);
    let highestSimilarity = bestSimilarity;
    let matchedChoice = best;

    for (const candidate of currentTurn.choices) {
      const score = computeChineseSimilarity(trimmed, candidate.hanzi);
      if (score > highestSimilarity) {
        highestSimilarity = score;
        matchedChoice = candidate;
      }
    }

    let quality: TurnQuality = 'awkward';
    let feedback =
      'Câu của bạn còn khác khá nhiều so với cách nói tự nhiên. Hãy so sánh với đáp án mẫu bên dưới nhé!';

    if (matchedChoice.quality === 'trap' && highestSimilarity >= 70) {
      quality = 'trap';
      feedback = matchedChoice.feedback;
    } else if (bestSimilarity >= 75 || (highestSimilarity >= 80 && matchedChoice.quality === 'best')) {
      quality = 'best';
      feedback = 'Rất ấn tượng! Câu trả lời của bạn rất sát với cách diễn đạt tự nhiên của người bản xứ.';
    } else if (bestSimilarity >= 40 || highestSimilarity >= 55) {
      quality = 'acceptable';
      feedback =
        'Ý chính đã khá rõ ràng! Xem thêm đáp án mẫu để trau chuốt từ vựng và cấu trúc tự nhiên hơn.';
    }

    setActiveTurnResult({
      turn: currentTurn,
      mode: 'free',
      userHanzi: trimmed,
      userPinyin: best.pinyin,
      userTranslation: best.translation,
      quality,
      feedback,
      similarityScore: bestSimilarity,
    });
  };

  const handleNextTurn = () => {
    if (!activeScenario || !activeTurnResult) {
      return;
    }
    const updatedHistory = [...completedTurns, activeTurnResult];
    setCompletedTurns(updatedHistory);
    setActiveTurnResult(null);
    setFreeInput('');
    setSelectedWordPopup(null);

    const nextIndex = currentTurnIndex + 1;
    if (nextIndex >= activeScenario.turns.length) {
      setIsCompletedView(true);
      if (!completionRecordedRef.current) {
        completionRecordedRef.current = true;
        completeRoleplay(activeScenario.id);
      }
    } else {
      setCurrentTurnIndex(nextIndex);
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopiedPrompt(true);
      showNotice('Đã sao chép Prompt AI vào khay nhớ tạm!');
      window.setTimeout(() => setCopiedPrompt(false), 2500);
    } catch {
      showNotice('Không thể tự động copy, vui lòng chọn và sao chép thủ công.');
    }
  };

  const handleImportJson = async () => {
    setImportError(null);
    setImportedScenarios([]);
    if (!jsonInput.trim()) {
      setImportError('Vui lòng dán đoạn JSON do AI sinh ra trước khi nạp vào game.');
      return;
    }

    setIsImporting(true);
    try {
      const parsed = parseRoleplayAiJson(jsonInput);
      if (!parsed || parsed.length === 0) {
        setImportError('Không tìm thấy kịch bản hợp lệ nào trong JSON.');
        return;
      }
      const saved = await addRoleplaysBatch(parsed);
      let publishedOk = true;
      let publishErrorMessage: string | null = null;
      if (isAdmin && publishAsAdmin && saved.length > 0) {
        try {
          await publishRoleplaysToServer(saved);
        } catch (pubError) {
          publishedOk = false;
          publishErrorMessage =
            pubError instanceof Error
              ? pubError.message
              : 'Không thể phát hành kịch bản lên máy chủ.';
        }
      }
      setImportedScenarios(saved);
      setJsonInput('');
      if (isAdmin && publishAsAdmin && saved.length > 0) {
        if (publishedOk) {
          showNotice(`Đã nạp và phát hành ${saved.length} kịch bản cho mọi người!`);
        } else {
          setImportError(
            `Đã nạp ${saved.length} kịch bản vào máy nhưng phát hành lên máy chủ thất bại: ${publishErrorMessage}`,
          );
          showNotice('Đã nạp kịch bản vào máy, nhưng phát hành lên máy chủ thất bại.');
        }
      } else {
        showNotice(`Đã nạp thành công ${saved.length} kịch bản nhập vai mới!`);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'JSON không đúng định dạng. Vui lòng kiểm tra lại kết quả từ AI.';
      setImportError(message);
    } finally {
      setIsImporting(false);
    }
  };

  const handleTogglePublishRoleplay = async (
    event: React.MouseEvent<HTMLButtonElement>,
    scenario: RoleplayScenario,
  ) => {
    event.stopPropagation();
    if (publishingRoleplayId) {
      return;
    }
    const isPub = scenario.isAdminPublished || publishedIdSet.has(scenario.id);
    setPublishingRoleplayId(scenario.id);
    try {
      if (isPub) {
        await unpublishContentFromServer('roleplay', scenario.id);
      } else {
        await publishRoleplaysToServer([scenario]);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : isPub
            ? 'Gỡ kịch bản khỏi máy chủ thất bại.'
            : 'Phát hành kịch bản lên máy chủ thất bại.';
      showNotice(message);
    } finally {
      setPublishingRoleplayId(null);
    }
  };

  const handleDeleteCustomScenario = async (
    event: React.MouseEvent<HTMLButtonElement>,
    scenario: RoleplayScenario,
  ) => {
    event.stopPropagation();
    const confirmText = isAdmin && scenario.isAdminPublished
      ? `Xóa kịch bản "${scenario.title}" khỏi máy chủ chung của mọi học viên?`
      : `Bạn có chắc muốn xóa kịch bản "${scenario.title}"?`;
    if (!window.confirm(confirmText)) {
      return;
    }
    try {
      await deleteRoleplay(scenario.id);
      showNotice(`Đã xóa kịch bản "${scenario.title}".`);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : `Không thể xóa kịch bản "${scenario.title}". Vui lòng thử lại.`;
      showNotice(message);
    }
  };

  const renderPartnerTextWithVocab = (turnId: string, hanzi: string) => {
    const segments = segmentTextWithVocab(hanzi, vocabularies);
    return (
      <p className="font-hanzi text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
        {segments.map((segment, index) => {
          if (segment.type === 'word' && segment.word) {
            const word = segment.word;
            const isSelected =
              selectedWordPopup?.turnId === turnId &&
              selectedWordPopup.word.id === word.id;
            return (
              <button
                key={`${turnId}-${word.id}-${index}`}
                type="button"
                onClick={() =>
                  setSelectedWordPopup(isSelected ? null : { turnId, word })
                }
                className={`vocab-underline inline font-bold ${
                  isSelected ? 'vocab-underline-active' : ''
                }`}
                title={`${word.pinyin} — ${word.meaning}`}
              >
                {segment.text}
              </button>
            );
          }
          return <span key={`${turnId}-t-${index}`}>{segment.text}</span>;
        })}
      </p>
    );
  };

  const renderWordPopupCard = (turnId: string) => {
    if (!selectedWordPopup || selectedWordPopup.turnId !== turnId) {
      return null;
    }
    const { word } = selectedWordPopup;
    return (
      <div className="mt-3 p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-300 shadow-sm flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-hanzi text-xl font-black text-emerald-900">
              {word.hanzi}
            </span>
            <span className="text-sm font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-lg border border-emerald-200">
              {word.pinyin}
            </span>
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-200/70 text-emerald-900">
              {word.hskLevel}
            </span>
          </div>
          <p className="text-sm font-bold text-slate-800">{word.meaning}</p>
          {word.contextNotes && (
            <p className="text-xs text-slate-600">{word.contextNotes}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <AudioButton
            text={word.hanzi}
            audioPath={word.audioPath}
            size="sm"
            variant="pill"
          />
          <button
            type="button"
            onClick={() => setSelectedWordPopup(null)}
            aria-label="Đóng thẻ từ vựng"
            className="w-7 h-7 rounded-lg bg-white hover:bg-emerald-100 text-slate-500 border border-emerald-200 flex items-center justify-center cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    );
  };

  if (activeScenario) {
    const totalTurns = activeScenario.turns.length;
    const progressPercent = isCompletedView
      ? 100
      : Math.round(((currentTurnIndex + (activeTurnResult ? 1 : 0)) / Math.max(1, totalTurns)) * 100);

    if (isCompletedView) {
      const bestCount = completedTurns.filter((item) => item.quality === 'best').length;
      const acceptableCount = completedTurns.filter((item) => item.quality === 'acceptable').length;
      const awkwardCount = completedTurns.filter((item) => item.quality === 'awkward').length;
      const trapCount = completedTurns.filter((item) => item.quality === 'trap').length;
      const naturalScore =
        totalTurns > 0
          ? Math.round(((bestCount * 100 + acceptableCount * 70 + awkwardCount * 30) / totalTurns))
          : 100;

      return (
        <div className="space-y-6 pb-8">
          <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 rounded-2xl border-2 border-emerald-600 p-6 sm:p-8 text-white shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-extrabold uppercase tracking-wider">
                  <Trophy size={14} />
                  <span>Hoàn thành màn nhập vai</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">{activeScenario.title}</h2>
                <p className="text-emerald-50 font-semibold text-sm sm:text-base">
                  Bạn đã nhập vai xuất sắc trong vai <span className="font-black text-white">{activeScenario.userRole}</span> cùng{' '}
                  <span className="font-black text-white">{activeScenario.partnerName}</span>.
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-xs rounded-2xl border-2 border-white/30 px-6 py-4 text-center shrink-0">
                <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-50">
                  Độ tự nhiên
                </div>
                <div className="text-4xl font-black leading-tight">{naturalScore}%</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              <div className="bg-white/15 rounded-xl p-3 border border-white/25 text-center">
                <div className="text-2xl font-black">{bestCount}</div>
                <div className="text-xs font-bold text-emerald-50">Tuyệt vời</div>
              </div>
              <div className="bg-white/15 rounded-xl p-3 border border-white/25 text-center">
                <div className="text-2xl font-black">{acceptableCount}</div>
                <div className="text-xs font-bold text-emerald-50">Chấp nhận được</div>
              </div>
              <div className="bg-white/15 rounded-xl p-3 border border-white/25 text-center">
                <div className="text-2xl font-black">{awkwardCount}</div>
                <div className="text-xs font-bold text-emerald-50">Cần tự nhiên hơn</div>
              </div>
              <div
                className={`rounded-xl p-3 border text-center ${
                  trapCount > 0
                    ? 'bg-rose-500/40 border-rose-200/70'
                    : 'bg-white/15 border-white/25'
                }`}
              >
                <div className="text-2xl font-black inline-flex items-center justify-center gap-1.5">
                  {trapCount > 0 && <AlertCircle size={18} className="text-rose-100" />}
                  <span>{trapCount}</span>
                </div>
                <div className="text-xs font-bold text-emerald-50">Sập bẫy</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <BookOpen size={18} className="text-emerald-600" />
                <span>Toàn bộ hội thoại để ôn tập</span>
              </h3>
              <span className="text-xs font-bold text-slate-500">
                Chạm vào từ gạch chân để tra nghĩa nhanh
              </span>
            </div>

            <div className="space-y-4">
              {completedTurns.map((record, index) => {
                const qualityMeta = getQualityMeta(record.quality);
                const best = getBestChoice(record.turn);
                return (
                  <div
                    key={record.turn.id}
                    className="rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-4 space-y-3"
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      Lượt {index + 1}
                    </div>

                    <div className="bg-white rounded-xl border-2 border-slate-200 p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-teal-700">
                          {activeScenario.partnerName} ({activeScenario.partnerRole})
                        </span>
                        <div className="flex items-center gap-1.5">
                          <AudioButton
                            text={record.turn.partnerHanzi}
                            audioPath={record.turn.partnerAudioPath}
                            size="sm"
                            variant="pill"
                            label="1.0x"
                            speechRate={1}
                            speakerName={activeScenario.partnerName}
                            speakerRole={activeScenario.partnerRole}
                            speakerSide="left"
                          />
                          <AudioButton
                            text={record.turn.partnerHanzi}
                            audioPath={record.turn.partnerAudioPath}
                            size="sm"
                            variant="subtle"
                            label="0.75x"
                            speechRate={0.75}
                            speakerName={activeScenario.partnerName}
                            speakerRole={activeScenario.partnerRole}
                            speakerSide="left"
                          />
                        </div>
                      </div>
                      {renderPartnerTextWithVocab(`summary-${record.turn.id}`, record.turn.partnerHanzi)}
                      <p className="text-sm font-semibold text-slate-500">
                        {record.turn.partnerPinyin}
                      </p>
                      <p className="text-sm text-slate-700">{record.turn.partnerTranslation}</p>
                      {renderWordPopupCard(`summary-${record.turn.id}`)}
                    </div>

                    <div className="bg-emerald-50/70 rounded-xl border-2 border-emerald-200 p-3.5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-emerald-800">
                            Bạn ({activeScenario.userRole})
                          </span>
                          <span
                            className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${qualityMeta.badgeClass}`}
                          >
                            {qualityMeta.label}
                          </span>
                        </div>
                        <AudioButton
                          text={record.mode === 'free' ? best.hanzi : record.userHanzi}
                          size="sm"
                          variant="pill"
                          speakerName={activeScenario.userRole}
                          speakerRole={activeScenario.userRole}
                          speakerSide="right"
                        />
                      </div>
                      <p className="font-hanzi text-lg font-bold text-slate-900">
                        {record.userHanzi}
                      </p>
                      {record.userPinyin && (
                        <p className="text-sm font-semibold text-slate-500">{record.userPinyin}</p>
                      )}
                      {record.userTranslation && (
                        <p className="text-sm text-slate-700">{record.userTranslation}</p>
                      )}
                      {record.quality !== 'best' && (
                        <div className="mt-2 pt-2 border-t border-emerald-200/80 text-xs text-slate-700">
                          <span className="font-extrabold text-emerald-800">Cách nói tự nhiên nhất: </span>
                          <span className="font-hanzi font-bold text-sm text-slate-900">
                            {best.hanzi}
                          </span>{' '}
                          <span className="text-slate-500">({best.pinyin})</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startScenario(activeScenario)}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold border-b-4 border-emerald-700 cursor-pointer"
            >
              <RotateCcw size={18} />
              <span>Chơi lại kịch bản này</span>
            </button>
            <button
              type="button"
              onClick={exitScenario}
              className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-extrabold border-2 border-slate-300 border-b-4 cursor-pointer"
            >
              <ArrowLeft size={18} />
              <span>Quay lại Trung tâm Nhập vai</span>
            </button>
          </div>
        </div>
      );
    }

    const bestForCurrent = currentTurn ? getBestChoice(currentTurn) : null;

    const activeVisuals = resolveScenarioVisuals({
      id: activeScenario.id,
      title: activeScenario.title,
      setting: activeScenario.setting,
      partnerName: activeScenario.partnerName,
    });

    return (
      <div className="space-y-5 pb-10">
        <ConversationStage
          visuals={activeVisuals}
          settingText={activeScenario.setting}
          partnerName={activeScenario.partnerName}
          partnerRole={activeScenario.partnerRole}
          learnerName="Bạn"
          learnerRole={activeScenario.userRole}
          activeSpeaker={currentTurn ? 'learner' : 'partner'}
          statusHint={
            currentTurn
              ? `Lượt ${Math.min(currentTurnIndex + 1, totalTurns)}/${totalTurns}: Đến lượt bạn phản xạ`
              : 'Đang tổng kết hội thoại'
          }
        />

        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={exitScenario}
                className="btn-gamified mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 cursor-pointer shrink-0"
                aria-label="Quay lại"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <ScenarioIcon icon={activeScenario.icon} className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-lg sm:text-xl font-black text-slate-900">
                    {activeScenario.title}
                  </h2>
                  <span
                    className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${
                      LEVEL_BADGE_STYLES[activeScenario.difficulty]
                    }`}
                  >
                    {activeScenario.difficulty}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                  {activeScenario.setting}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border-2 border-emerald-200">
                <User size={14} />
                <span>Vai của bạn: {activeScenario.userRole}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-xl bg-sky-50 text-sky-800 border-2 border-sky-200">
                <Users size={14} />
                <span>
                  Đối phương: {activeScenario.partnerRole} ({activeScenario.partnerName})
                </span>
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
              <span>
                Lượt {Math.min(currentTurnIndex + 1, totalTurns)} / {totalTurns}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 border-2 border-slate-200">
              <button
                type="button"
                onClick={() => setGameplayMode('choice')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                  gameplayMode === 'choice'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MousePointerClick size={14} />
                <span>Chọn câu đáp</span>
              </button>
              <button
                type="button"
                onClick={() => setGameplayMode('free')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
                  gameplayMode === 'free'
                    ? 'bg-white text-violet-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Keyboard size={14} />
                <span>Tự gõ / Tự nói</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPinyin((prev) => !prev)}
                className={`btn-gamified inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                  showPinyin
                    ? 'bg-sky-50 text-sky-700 border-sky-200'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {showPinyin ? <Eye size={14} /> : <EyeOff size={14} />}
                <span>{showPinyin ? 'Hiện Pinyin' : 'Ẩn Pinyin'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowTranslation((prev) => !prev)}
                className={`btn-gamified inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                  showTranslation
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                <Languages size={14} />
                <span>{showTranslation ? 'Hiện dịch' : 'Ẩn dịch'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl border-2 border-slate-200 p-4 sm:p-5 space-y-4">
          {completedTurns.map((record, index) => {
            const qualityMeta = getQualityMeta(record.quality);
            return (
              <div key={`history-${record.turn.id}-${index}`} className="space-y-3">
                <div className="flex justify-start">
                  <div className="max-w-[90%] sm:max-w-[80%] bg-white rounded-2xl rounded-tl-md border-2 border-slate-200 p-4 shadow-xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-teal-700">
                        {activeScenario.partnerName} · Lượt {index + 1}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <AudioButton
                          text={record.turn.partnerHanzi}
                          audioPath={record.turn.partnerAudioPath}
                          size="sm"
                          variant="pill"
                          label="1.0x"
                          speechRate={1}
                          speakerName={activeScenario.partnerName}
                          speakerRole={activeScenario.partnerRole}
                          speakerSide="left"
                        />
                        <AudioButton
                          text={record.turn.partnerHanzi}
                          audioPath={record.turn.partnerAudioPath}
                          size="sm"
                          variant="subtle"
                          label="0.75x"
                          speechRate={0.75}
                          speakerName={activeScenario.partnerName}
                          speakerRole={activeScenario.partnerRole}
                          speakerSide="left"
                        />
                      </div>
                    </div>
                    {renderPartnerTextWithVocab(`hist-${record.turn.id}`, record.turn.partnerHanzi)}
                    {showPinyin && (
                      <p className="text-sm font-semibold text-slate-500">
                        {record.turn.partnerPinyin}
                      </p>
                    )}
                    {showTranslation && (
                      <p className="text-sm text-slate-700">{record.turn.partnerTranslation}</p>
                    )}
                    {renderWordPopupCard(`hist-${record.turn.id}`)}
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="max-w-[90%] sm:max-w-[80%] bg-emerald-500 text-white rounded-2xl rounded-tr-md border-2 border-emerald-600 p-4 shadow-xs space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-emerald-100">
                        Bạn ({activeScenario.userRole})
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${qualityMeta.badgeClass}`}
                      >
                        {qualityMeta.label}
                      </span>
                    </div>
                    <p className="font-hanzi text-lg font-bold leading-relaxed">
                      {record.userHanzi}
                    </p>
                    {showPinyin && record.userPinyin && (
                      <p className="text-xs font-semibold text-emerald-100">
                        {record.userPinyin}
                      </p>
                    )}
                    {showTranslation && record.userTranslation && (
                      <p className="text-xs text-emerald-50">{record.userTranslation}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {currentTurn && (
            <div className="space-y-3">
              <div className="flex justify-start">
                <div className="max-w-[95%] sm:max-w-[85%] bg-white rounded-2xl rounded-tl-md border-2 border-teal-300 p-4 sm:p-5 shadow-sm space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200">
                      <img
              loading="lazy"
              decoding="async"
                        src={activeVisuals.partnerAvatar}
                        alt={activeScenario.partnerName}
                        className="w-6 h-6 rounded-lg object-cover border border-white shadow-xs"
                      />
                      <span>
                        {activeScenario.partnerName} ({activeScenario.partnerRole})
                      </span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <AudioButton
                        text={currentTurn.partnerHanzi}
                        audioPath={currentTurn.partnerAudioPath}
                        size="sm"
                        variant="pill"
                        label="1.0x"
                        speechRate={1}
                        speakerName={activeScenario.partnerName}
                        speakerRole={activeScenario.partnerRole}
                        speakerSide="left"
                      />
                      <AudioButton
                        text={currentTurn.partnerHanzi}
                        audioPath={currentTurn.partnerAudioPath}
                        size="sm"
                        variant="subtle"
                        label="0.75x"
                        speechRate={0.75}
                        speakerName={activeScenario.partnerName}
                        speakerRole={activeScenario.partnerRole}
                        speakerSide="left"
                      />
                    </div>
                  </div>

                  {renderPartnerTextWithVocab(currentTurn.id, currentTurn.partnerHanzi)}

                  {showPinyin && (
                    <p className="text-sm font-semibold text-slate-500">
                      {currentTurn.partnerPinyin}
                    </p>
                  )}
                  {showTranslation && (
                    <p className="text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                      {currentTurn.partnerTranslation}
                    </p>
                  )}
                  <p className="text-[11px] font-bold text-emerald-700">
                    Mẹo: Chạm vào các từ gạch chân xanh trong câu để xem nhanh Pinyin, nghĩa & nghe phát âm.
                  </p>
                  {renderWordPopupCard(currentTurn.id)}
                </div>
              </div>

              {activeTurnResult && (
                <div className="flex justify-end">
                  <div className="max-w-[90%] sm:max-w-[80%] bg-emerald-500 text-white rounded-2xl rounded-tr-md border-2 border-emerald-600 p-4 shadow-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-emerald-100">
                        Câu đáp của bạn
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                          getQualityMeta(activeTurnResult.quality).badgeClass
                        }`}
                      >
                        {getQualityMeta(activeTurnResult.quality).label}
                      </span>
                    </div>
                    <p className="font-hanzi text-lg font-bold">{activeTurnResult.userHanzi}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {currentTurn && bestForCurrent && (
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-5 space-y-4 shadow-xs">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 border-2 border-amber-200">
              <Target size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wide text-amber-700">
                  Mục tiêu của bạn
                </div>
                <p className="text-sm sm:text-base font-extrabold text-amber-950">
                  {currentTurn.userGoalVi}
                </p>
              </div>
            </div>

            {gameplayMode === 'choice' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3">
                  {shuffledCurrentChoices.map((choice) => {
                    const isSelected = activeTurnResult?.selectedChoiceId === choice.id;
                    const isLocked = Boolean(activeTurnResult);
                    const choiceMeta = getQualityMeta(choice.quality);

                    let cardStyle =
                      'bg-white hover:bg-emerald-50/50 border-slate-200 hover:border-emerald-400';
                    if (isLocked) {
                      if (isSelected) {
                        cardStyle = choiceMeta.panelClass;
                      } else if (choice.quality === 'best') {
                        cardStyle = 'bg-emerald-50/60 border-emerald-300';
                      } else {
                        cardStyle = 'bg-slate-50 border-slate-200 opacity-70';
                      }
                    }

                    return (
                      <div
                        key={choice.id}
                        role="button"
                        tabIndex={isLocked ? -1 : 0}
                        onClick={() => handleSelectChoice(choice)}
                        onKeyDown={(event) => {
                          if (!isLocked && (event.key === 'Enter' || event.key === ' ')) {
                            event.preventDefault();
                            handleSelectChoice(choice);
                          }
                        }}
                        className={`btn-gamified rounded-2xl border-2 p-4 transition-all flex items-start justify-between gap-3 ${cardStyle} ${
                          isLocked ? 'cursor-default' : 'cursor-pointer border-b-4'
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-hanzi text-lg font-bold text-slate-900">
                              {choice.hanzi}
                            </span>
                            {isLocked && (isSelected || choice.quality === 'best') && (
                              <span
                                className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${choiceMeta.badgeClass}`}
                              >
                                {choiceMeta.label}
                              </span>
                            )}
                          </div>
                          {showPinyin && (
                            <p className="text-sm font-semibold text-slate-500">{choice.pinyin}</p>
                          )}
                          {isLocked && (
                            <p className="text-sm text-slate-700 pt-0.5">{choice.translation}</p>
                          )}
                        </div>
                        <div className="shrink-0">
                          <AudioButton text={choice.hanzi} size="sm" variant="subtle" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {!activeTurnResult ? (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleToggleSpeechInput}
                        disabled={!speechSupported}
                        className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                          isListeningSpeech
                            ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-700 animate-pulse'
                            : 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700'
                        }`}
                      >
                        {isListeningSpeech ? <MicOff size={16} /> : <Mic size={16} />}
                        <span>
                          {isListeningSpeech
                            ? 'Đang nghe giọng nói (zh-CN)... Nhấn để dừng'
                            : 'Nói tiếng Trung bằng Micro'}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={!audioRecordingSupported}
                        onClick={() => void handleToggleAudioRecording()}
                        className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                          isRecordingAudio
                            ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-700 animate-pulse'
                            : 'bg-sky-500 hover:bg-sky-600 text-white border-sky-700'
                        }`}
                      >
                        {isRecordingAudio ? <Square size={15} className="fill-current" /> : <Disc size={16} />}
                        <span>{isRecordingAudio ? 'Dừng ghi âm' : 'Ghi âm nghe lại'}</span>
                      </button>

                      {!speechSupported && (
                        <span className="text-xs font-semibold text-slate-500">
                          (Dùng Chrome/Edge để bật nhận diện giọng nói zh-CN)
                        </span>
                      )}
                    </div>

                    {(speechError || recordAudioError) && (
                      <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                        <AlertCircle size={15} className="shrink-0" />
                        <span>{speechError || recordAudioError}</span>
                      </div>
                    )}

                    {recordedAudioUrl && (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-900">
                          <Volume2 size={15} className="text-sky-600" />
                          <span>Nghe lại giọng nói của bạn:</span>
                        </span>
                        <audio controls src={recordedAudioUrl} className="w-full sm:w-64 h-9" />
                      </div>
                    )}

                    <textarea
                      value={freeInput}
                      onChange={(event) => setFreeInput(event.target.value)}
                      rows={3}
                      placeholder="Nhấn nút Micro để nói tiếng Trung trực tiếp, hoặc gõ câu trả lời của bạn (ví dụ: 你好，我想买...)..."
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-violet-400 focus:outline-none p-3.5 font-hanzi text-base text-slate-900 bg-slate-50 focus:bg-white transition-colors"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-slate-500">
                        Nói hoặc gõ câu tiếng Trung để máy chấm độ tương đồng với câu bản xứ.
                      </span>
                      <button
                        type="button"
                        onClick={handleEvaluateFreeResponse}
                        className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-extrabold border-b-4 border-violet-800 cursor-pointer"
                      >
                        <Send size={16} />
                        <span>Kiểm tra &amp; xem đáp án mẫu</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/80 p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 uppercase tracking-wide">
                          <Star size={14} className="fill-emerald-500 text-emerald-600" />
                          <span>Đáp án mẫu tự nhiên nhất</span>
                        </span>
                        <div className="flex items-center gap-2">
                          {typeof activeTurnResult.similarityScore === 'number' && (
                            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white text-emerald-800 border border-emerald-300">
                              Độ tương đồng: {activeTurnResult.similarityScore}%
                            </span>
                          )}
                          <AudioButton text={bestForCurrent.hanzi} size="sm" variant="pill" label="Nghe mẫu" />
                        </div>
                      </div>
                      <p className="font-hanzi text-xl font-bold text-slate-900">
                        {bestForCurrent.hanzi}
                      </p>
                      <p className="text-sm font-semibold text-emerald-800">
                        {bestForCurrent.pinyin}
                      </p>
                      <p className="text-sm text-slate-700">{bestForCurrent.translation}</p>
                    </div>

                    <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/70 p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-violet-800">
                          <Sparkles size={14} />
                          <span>AI chấm &amp; góp ý câu nói của bạn</span>
                        </span>
                        {hasAiKey ? (
                          <button
                            type="button"
                            disabled={aiSpeakLoading}
                            onClick={() => void handleAskAiSpeakingFeedback()}
                            className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-extrabold border-b-4 border-violet-800 cursor-pointer"
                          >
                            {aiSpeakLoading ? (
                              <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Đang phân tích...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles size={14} />
                                <span>AI chấm &amp; sửa câu nói</span>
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

                      {!hasAiKey && (
                        <p className="text-xs font-semibold text-violet-900">
                          Chưa cài AI Key nên hệ thống đang chấm độ tương đồng offline. Bạn có thể thêm API Key trong Cài đặt để AI nhận xét chi tiết hơn.
                        </p>
                      )}

                      {recordedAudioUrl && (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white rounded-xl border border-sky-200 px-3 py-2">
                          <span className="text-xs font-extrabold text-sky-900 inline-flex items-center gap-1.5">
                            <Volume2 size={14} className="text-sky-600" />
                            <span>Bản ghi âm của bạn:</span>
                          </span>
                          <audio controls src={recordedAudioUrl} className="w-full sm:w-64 h-9" />
                        </div>
                      )}

                      {aiSpeakError && (
                        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">
                          {aiSpeakError}
                        </div>
                      )}

                      {aiSpeakResult && (
                        <div className="rounded-xl bg-white border border-violet-200 p-3.5 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-black text-slate-900">
                              Điểm AI: <span className="text-violet-700">{aiSpeakResult.score}/100</span>
                            </span>
                            <span className="text-xs font-bold text-emerald-700">{aiSpeakResult.encouragement}</span>
                          </div>
                          <p className="text-xs font-semibold text-slate-700">{aiSpeakResult.naturalness}</p>
                          {aiSpeakResult.corrections.length > 0 && (
                            <ul className="list-disc pl-5 space-y-1 text-xs font-semibold text-slate-700">
                              {aiSpeakResult.corrections.map((c, idx) => (
                                <li key={idx}>{c}</li>
                              ))}
                            </ul>
                          )}
                          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 flex items-start justify-between gap-2">
                            <div>
                              <p className="font-hanzi text-sm font-bold text-slate-900">{aiSpeakResult.suggestedHanzi}</p>
                              {aiSpeakResult.suggestedPinyin && (
                                <p className="text-xs font-bold text-teal-700">{aiSpeakResult.suggestedPinyin}</p>
                              )}
                            </div>
                            <AudioButton text={aiSpeakResult.suggestedHanzi} size="sm" variant="subtle" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-3.5 space-y-2">
                      <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Tất cả các cách đáp trong tình huống này
                      </div>
                      <div className="space-y-2">
                        {currentTurn.choices.map((choice) => {
                          const meta = getQualityMeta(choice.quality);
                          return (
                            <div
                              key={choice.id}
                              className="bg-white rounded-xl border border-slate-200 p-3 flex items-start justify-between gap-3"
                            >
                              <div className="space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-hanzi font-bold text-slate-900">
                                    {choice.hanzi}
                                  </span>
                                  <span
                                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
                                  >
                                    {meta.label}
                                  </span>
                                </div>
                                <p className="text-xs font-semibold text-slate-500">
                                  {choice.pinyin}
                                </p>
                                <p className="text-xs text-slate-600">{choice.translation}</p>
                              </div>
                              <AudioButton text={choice.hanzi} size="sm" variant="subtle" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTurnResult && (
              <div className="space-y-3 pt-2 border-t-2 border-slate-100">
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    getQualityMeta(activeTurnResult.quality).panelClass
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-sm">
                    {getQualityMeta(activeTurnResult.quality).isTrap ? (
                      <AlertCircle size={17} className="text-red-600 shrink-0" />
                    ) : (
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          getQualityMeta(activeTurnResult.quality).dotClass
                        }`}
                      />
                    )}
                    <span>{getQualityMeta(activeTurnResult.quality).label}</span>
                  </div>
                  <p className="text-sm font-semibold leading-relaxed">
                    {activeTurnResult.feedback}
                  </p>
                  {activeTurnResult.quality !== 'best' && gameplayMode === 'choice' && (
                    <div className="pt-2 border-t border-black/10 text-xs sm:text-sm">
                      <span className="font-extrabold">Gợi ý tự nhiên nhất: </span>
                      <span className="font-hanzi font-bold">{bestForCurrent.hanzi}</span>{' '}
                      <span className="opacity-80">({bestForCurrent.pinyin})</span>
                    </div>
                  )}
                </div>

                {currentTurn.cultureTip && (
                  <div className="rounded-xl bg-indigo-50 border-2 border-indigo-200 p-3.5 flex items-start gap-2.5">
                    <Lightbulb size={18} className="text-indigo-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-indigo-950">
                      <span className="font-extrabold text-indigo-800">Mẹo văn hóa &amp; giao tiếp: </span>
                      <span>{currentTurn.cultureTip}</span>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextTurn}
                    className="btn-gamified inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold border-b-4 border-emerald-700 cursor-pointer"
                  >
                    <span>
                      {currentTurnIndex + 1 >= totalTurns ? 'Hoàn thành màn chơi' : 'Lượt tiếp theo'}
                    </span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 rounded-2xl border-2 border-indigo-700 p-5 sm:p-7 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-extrabold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Trò chơi Nhập vai hằng ngày</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Thực chiến giao tiếp tiếng Trung qua tình huống sống động
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base font-semibold max-w-2xl">
              Mỗi ngày một kịch bản mới: chọn câu đáp tự nhiên nhất hoặc thử sức chế độ tự gõ / tự nói, chạm từ gạch chân để tra nghĩa ngay lập tức.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <div className="bg-white/15 backdrop-blur-xs rounded-2xl border border-white/25 px-4 py-3 min-w-[125px]">
              <div className="text-xs font-bold text-indigo-100">Đã hoàn thành</div>
              <div className="text-2xl font-black">
                {progress.completedRoleplayIds.length} / {roleplays.length}
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-xs rounded-2xl border border-white/25 px-4 py-3 min-w-[140px]">
              <div className="text-xs font-bold text-indigo-100">Nhiệm vụ hôm nay</div>
              <div className="text-sm font-black mt-1 flex items-center gap-1.5">
                {isTodayMissionCompleted ? (
                  <>
                    <CheckCircle2 size={16} className="text-emerald-300" />
                    <span className="text-emerald-200">Đã xong!</span>
                  </>
                ) : (
                  <>
                    <Target size={16} className="text-amber-300" />
                    <span className="text-amber-200">Sẵn sàng chơi</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          <button
            type="button"
            onClick={() => setHubTab('today')}
            className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 cursor-pointer ${
              hubTab === 'today'
                ? 'bg-white text-indigo-700 border-white shadow-sm'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
            }`}
          >
            <Award size={16} />
            <span>Nhiệm vụ hôm nay</span>
          </button>
          <button
            type="button"
            onClick={() => setHubTab('library')}
            className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 cursor-pointer ${
              hubTab === 'library'
                ? 'bg-white text-indigo-700 border-white shadow-sm'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
            }`}
          >
            <BookOpen size={16} />
            <span>Kho kịch bản ({roleplays.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setHubTab('ai-studio')}
            className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 cursor-pointer ${
              hubTab === 'ai-studio'
                ? 'bg-white text-indigo-700 border-white shadow-sm'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
            }`}
          >
            <Wand2 size={16} />
            <span>Tạo bằng AI (Prompt &amp; JSON)</span>
          </button>
        </div>
      </div>

      {hubTab === 'today' && (
        <div className="space-y-5">
          {todayRoleplay ? (
            (() => {
              const todayVisuals = resolveScenarioVisuals({
                id: todayRoleplay.id,
                title: todayRoleplay.title,
                setting: todayRoleplay.setting,
                partnerName: todayRoleplay.partnerName,
              });
              return (
            <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-xs">
              <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-slate-900">
                <img
              loading="lazy"
              decoding="async"
                  src={todayVisuals.sceneImage}
                  alt={todayVisuals.sceneLabel}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${todayVisuals.accentGradient}`} />
                <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
              loading="lazy"
              decoding="async"
                      src={todayVisuals.partnerAvatar}
                      alt={todayRoleplay.partnerName}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border-2 border-white shadow-md"
                    />
                    <div className="text-white drop-shadow-sm">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
                        {todayVisuals.sceneLabel}
                      </p>
                      <p className="text-sm sm:text-base font-black">
                        {todayRoleplay.partnerName} · {todayRoleplay.partnerRole}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-7 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <ScenarioIcon icon={todayRoleplay.icon} className="w-7 h-7" />
                      <span
                        className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${
                          LEVEL_BADGE_STYLES[todayRoleplay.difficulty]
                        }`}
                      >
                        {todayRoleplay.difficulty}
                      </span>
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {todayRoleplay.turns.length} lượt thoại
                      </span>
                      {isTodayMissionCompleted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <CheckCircle2 size={13} />
                          <span>Đã hoàn thành hôm nay</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                          <Sparkles size={13} />
                          <span>Nhiệm vụ ngày {todayKey}</span>
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                      {todayRoleplay.title}
                    </h2>
                    <p className="text-slate-600 font-semibold">{todayRoleplay.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => startScenario(todayRoleplay)}
                    className="btn-gamified inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white text-base font-black border-b-4 border-emerald-700 shadow-sm cursor-pointer shrink-0"
                  >
                    <Play size={19} className="fill-current" />
                    <span>{isTodayMissionCompleted ? 'Chơi lại ngay!' : 'Vào vai ngay!'}</span>
                  </button>
                </div>

                <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500 mb-1">
                    Bối cảnh tình huống
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-800">
                    {todayRoleplay.setting}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 p-4 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                        Vai của bạn
                      </div>
                      <div className="text-base font-black text-slate-900">
                        {todayRoleplay.userRole}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-200 p-4 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
                      <Users size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wide text-sky-700">
                        Đối phương
                      </div>
                      <div className="text-base font-black text-slate-900">
                        {todayRoleplay.partnerRole}{' '}
                        <span className="text-sky-700">({todayRoleplay.partnerName})</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
              );
            })()
          ) : (
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 text-center space-y-3">
              <p className="text-slate-600 font-bold">Chưa có kịch bản nhập vai nào trong kho.</p>
              <button
                type="button"
                onClick={() => setHubTab('ai-studio')}
                className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold border-b-4 border-indigo-800 cursor-pointer"
              >
                <Wand2 size={16} />
                <span>Tạo kịch bản đầu tiên bằng AI</span>
              </button>
            </div>
          )}
        </div>
      )}

      {hubTab === 'library' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-4">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={librarySearch}
                onChange={(event) => setLibrarySearch(event.target.value)}
                placeholder="Tìm theo tên kịch bản, bối cảnh hoặc vai diễn..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none text-sm font-semibold text-slate-800 bg-slate-50 focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {DIFFICULTY_FILTERS.map((filter) => {
                const active = difficultyFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setDifficultyFilter(filter.value)}
                    className={`btn-gamified inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-700'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-md text-[11px] ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                      }`}
                    >
                      {countByDifficulty[filter.value]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredRoleplays.length === 0 ? (
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 text-center space-y-2">
              <p className="text-slate-700 font-extrabold">
                Không tìm thấy kịch bản phù hợp với bộ lọc hiện tại.
              </p>
              <p className="text-sm text-slate-500">
                Bạn có thể đổi bộ lọc HSK hoặc tự sinh kịch bản mới trong mục Tạo bằng AI.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRoleplays.map((scenario) => {
                const isDone = progress.completedRoleplayIds.includes(scenario.id);
                const accent = getAccentStyle(scenario.accentColor);
                const cardVisuals = resolveScenarioVisuals({
                  id: scenario.id,
                  title: scenario.title,
                  setting: scenario.setting,
                  partnerName: scenario.partnerName,
                });
                return (
                  <div
                    key={scenario.id}
                    className={`bg-white rounded-2xl border-2 border-slate-200 ${accent.border} overflow-hidden flex flex-col justify-between transition-colors shadow-xs`}
                  >
                    <div>
                      <div className="relative h-28 w-full overflow-hidden bg-slate-100">
                        <img
              loading="lazy"
              decoding="async"
                          src={cardVisuals.sceneImage}
                          alt={cardVisuals.sceneLabel}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${cardVisuals.accentGradient}`} />
                        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
              loading="lazy"
              decoding="async"
                              src={cardVisuals.partnerAvatar}
                              alt={scenario.partnerName}
                              className="w-8 h-8 rounded-xl object-cover border-2 border-white shadow-sm shrink-0"
                            />
                            <span className="text-[11px] font-extrabold text-white drop-shadow-sm truncate">
                              {scenario.partnerName} · {cardVisuals.sceneLabel}
                            </span>
                          </div>
                          {isDone && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500 text-white shrink-0 shadow-xs">
                              <CheckCircle2 size={12} />
                              <span>Xong</span>
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <ScenarioIcon icon={scenario.icon} className="w-6 h-6" />
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${
                                  LEVEL_BADGE_STYLES[scenario.difficulty]
                                }`}
                              >
                                {scenario.difficulty}
                              </span>
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                                {scenario.turns.length} lượt
                              </span>
                              {scenario.isAdminPublished || publishedIdSet.has(scenario.id) ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                                  <ShieldCheck size={12} />
                                  {isAdmin ? 'Đang phát hành' : 'Từ Admin'}
                                </span>
                              ) : (
                                scenario.isCustom && (
                                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200">
                                    Tự tạo
                                  </span>
                                )
                              )}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-black text-slate-900">{scenario.title}</h3>
                          <p className="text-sm text-slate-600 font-semibold mt-0.5">
                            {scenario.subtitle}
                          </p>
                        </div>

                        <div className="text-xs text-slate-600 space-y-1 bg-slate-50 rounded-xl p-3 border border-slate-100">
                          <div>
                            <span className="font-extrabold text-slate-700">Vai của bạn: </span>
                            <span>{scenario.userRole}</span>
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-700">Đối phương: </span>
                            <span>
                              {scenario.partnerRole} ({scenario.partnerName})
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => startScenario(scenario)}
                        className="btn-gamified flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-extrabold border-b-4 border-emerald-700 cursor-pointer"
                      >
                        <Play size={15} className="fill-current" />
                        <span>{isDone ? 'Chơi lại' : 'Vào vai ngay'}</span>
                      </button>

                      {isAdmin && (
                        <button
                          type="button"
                          disabled={publishingRoleplayId === scenario.id}
                          onClick={(event) => void handleTogglePublishRoleplay(event, scenario)}
                          className="btn-gamified inline-flex items-center justify-center px-3 h-11 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-2 border-indigo-200 text-xs font-extrabold cursor-pointer shrink-0 disabled:opacity-60"
                        >
                          {publishingRoleplayId === scenario.id
                            ? '...'
                            : scenario.isAdminPublished || publishedIdSet.has(scenario.id)
                              ? 'Gỡ'
                              : 'Đăng'}
                        </button>
                      )}

                      {(scenario.isCustom ||
                        (isAdmin && (scenario.isAdminPublished || publishedIdSet.has(scenario.id)))) && (
                        <button
                          type="button"
                          onClick={(event) => handleDeleteCustomScenario(event, scenario)}
                          aria-label={`Xóa kịch bản ${scenario.title}`}
                          title="Xóa kịch bản tự tạo"
                          className="btn-gamified inline-flex items-center justify-center w-11 h-11 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border-2 border-rose-200 cursor-pointer shrink-0"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {hubTab === 'ai-studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 sm:p-6 space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-indigo-700">
                <Wand2 size={14} />
                <span>Bước 1 · Cấu hình &amp; Copy Prompt AI</span>
              </div>
              <h2 className="text-xl font-black text-slate-900">
                Thiết kế kịch bản theo chủ đề bạn muốn
              </h2>
              <p className="text-sm text-slate-600">
                Chọn nhanh mẫu có sẵn hoặc nhập bối cảnh riêng, sau đó copy Prompt gửi cho Gemini, ChatGPT hoặc Claude.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PRESET_TOPICS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setAiTopic(preset.topic);
                    setAiUserRole(preset.userRole);
                    setAiPartnerRole(preset.partnerRole);
                    setAiHskLevel(preset.hskLevel);
                  }}
                  className="btn-gamified text-xs font-extrabold px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wide mb-1">
                  Chủ đề tình huống
                </label>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(event) => setAiTopic(event.target.value)}
                  placeholder="Ví dụ: Người bán hàng tiệm bánh, Thuê xe máy đi du lịch..."
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none text-sm font-bold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wide mb-1">
                    Vai của bạn
                  </label>
                  <input
                    type="text"
                    value={aiUserRole}
                    onChange={(event) => setAiUserRole(event.target.value)}
                    placeholder="Ví dụ: Khách hàng"
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none text-sm font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wide mb-1">
                    Vai đối phương
                  </label>
                  <input
                    type="text"
                    value={aiPartnerRole}
                    onChange={(event) => setAiPartnerRole(event.target.value)}
                    placeholder="Ví dụ: Chủ tiệm bánh"
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none text-sm font-bold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wide mb-1.5">
                  Cấp độ HSK
                </label>
                <div className="flex flex-wrap gap-2">
                  {HSK_OPTIONS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setAiHskLevel(level)}
                      className={`btn-gamified px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                        aiHskLevel === level
                          ? 'bg-indigo-600 text-white border-indigo-700'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wide mb-1.5">
                    Số lượt thoại: <span className="text-indigo-700">{aiTurnsCount} lượt</span>
                  </label>
                  <div className="flex gap-1.5">
                    {[3, 4, 5, 6].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setAiTurnsCount(count)}
                        className={`btn-gamified flex-1 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                          aiTurnsCount === count
                            ? 'bg-emerald-500 text-white border-emerald-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wide mb-1.5">
                    Số kịch bản muốn sinh:{' '}
                    <span className="text-indigo-700">{aiScenarioCount} kịch bản</span>
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setAiScenarioCount(count)}
                        className={`btn-gamified flex-1 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                          aiScenarioCount === count
                            ? 'bg-emerald-500 text-white border-emerald-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  Xem trước Prompt AI
                </span>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className={`btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold border-b-4 cursor-pointer ${
                    copiedPrompt
                      ? 'bg-emerald-500 text-white border-emerald-700'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-800'
                  }`}
                >
                  {copiedPrompt ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedPrompt ? 'Đã copy!' : 'Copy Prompt AI'}</span>
                </button>
              </div>
              <pre className="w-full max-h-60 overflow-y-auto rounded-xl bg-slate-900 text-slate-100 p-4 text-xs leading-relaxed whitespace-pre-wrap font-mono border-2 border-slate-800">
                {generatedPrompt}
              </pre>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 sm:p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                  <FileJson size={14} />
                  <span>Bước 2 · Dán JSON &amp; Nạp vào game</span>
                </div>
                <h2 className="text-xl font-black text-slate-900">
                  Nhập kịch bản từ Gemini / ChatGPT / Claude
                </h2>
                <p className="text-sm text-slate-600">
                  Dán toàn bộ kết quả JSON (có hoặc không có khung markdown) mà AI trả về để thêm trực tiếp vào kho kịch bản cá nhân của bạn.
                </p>
              </div>

              <textarea
                value={jsonInput}
                onChange={(event) => {
                  setJsonInput(event.target.value);
                  if (importError) {
                    setImportError(null);
                  }
                }}
                rows={12}
                placeholder='Dán JSON kịch bản vào đây, ví dụ: { "scenarios": [ ... ] } hoặc [ { "title": "...", "turns": [ ... ] } ]'
                className="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-400 focus:outline-none p-3.5 text-xs font-mono text-slate-800 bg-slate-50 focus:bg-white"
              />

              {importError && (
                <div className="rounded-xl bg-rose-50 border-2 border-rose-200 p-3.5 flex items-start gap-2.5 text-sm text-rose-800 font-bold">
                  <AlertCircle size={18} className="shrink-0 mt-0.5 text-rose-600" />
                  <span>{importError}</span>
                </div>
              )}

              {importedScenarios.length > 0 && (
                <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-black text-sm">
                    <CheckCircle2 size={18} />
                    <span>Đã nạp thành công {importedScenarios.length} kịch bản mới!</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => startScenario(importedScenarios[0])}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-extrabold border-b-4 border-emerald-700 cursor-pointer"
                    >
                      <Play size={14} className="fill-current" />
                      <span>Chơi ngay: {importedScenarios[0].title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHubTab('library')}
                      className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-800 text-xs font-extrabold border-2 border-emerald-300 cursor-pointer"
                    >
                      <BookOpen size={14} />
                      <span>Xem trong Kho kịch bản</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {isAdmin && (
              <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer">
                <input
                  type="checkbox"
                  checked={publishAsAdmin}
                  onChange={(e) => setPublishAsAdmin(e.target.checked)}
                  className="accent-indigo-600 w-4 h-4"
                />
                <ShieldCheck size={15} className="text-indigo-600" />
                <span>Phát hành kịch bản cho tất cả mọi người (Admin)</span>
              </label>
            )}

            <button
              type="button"
              disabled={isImporting}
              onClick={handleImportJson}
              className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-white text-base font-black border-b-4 border-emerald-700 cursor-pointer"
            >
              <Sparkles size={18} />
              <span>{isImporting ? 'Đang kiểm tra & nạp...' : 'Nạp kịch bản vào game'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
