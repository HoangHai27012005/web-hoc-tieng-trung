import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createSeedDialogues } from '../data/seedDialogues';
import { createSeedExams } from '../data/examBankTemplates';
import { createSeedRoleplays } from '../data/seedRoleplays';
import { createSeedVocabulary } from '../data/seedVocabulary';
import {
  createInitialProgress,
  evaluateBadges,
  getDailyRoleplayIndex,
  getTodayDateKey,
  processDailyCheckIn,
} from '../services/gamificationService';
import {
  checkIsAdmin,
  fetchSharedContent,
  mergeSharedCollection,
  mergeSharedVocabularies,
  publishSharedContentBatch,
  publishSharedContentItem,
  unpublishSharedContentItem,
} from '../services/sharedContentService';
import { calculateNextReview, createInitialSrsState } from '../services/srsService';
import {
  createSocialClient,
  getSocialUser,
  loadCloudBackup,
  resolveSupabaseConfig,
  saveCloudBackup,
  signInSocial,
  signOutSocial,
  signUpSocial,
  syncMyProfile,
  updateProfileIdentity,
  type SocialProfile,
} from '../services/socialService';
import {
  clearAllStorage,
  deduplicateById,
  deduplicateVocabularies,
  DEFAULT_SETTINGS,
  loadAllDialogues,
  loadAllExams,
  loadAllRoleplays,
  loadAllVocabularies,
  loadProgress,
  loadSettings,
  normalizeProgress,
  removeDialogue,
  removeExam,
  removeRoleplay,
  removeVocabulary,
  saveAllDialogues,
  saveAllExams,
  saveAllRoleplays,
  saveAllVocabularies,
  saveProgress,
  saveSettings,
  upsertDialogue,
  upsertVocabulary,
} from '../services/storageService';
import type {
  ActiveTab,
  AppSettings,
  CheckInResult,
  ConversationMode,
  DialogueScenario,
  ExportBundle,
  MockExam,
  QuizMode,
  RoleplayScenario,
  SharedContentBundle,
  SharedContentType,
  SrsRating,
  UserProgress,
  VocabWord,
} from '../types';

export interface NoticeToastState {
  id: number;
  label: string;
}

export type NewVocabInput = Omit<VocabWord, 'id' | 'srs' | 'createdAt'> & {
  id?: string;
};

export type NewRoleplayInput = Omit<RoleplayScenario, 'id' | 'createdAt'>;

export type NewExamInput = Omit<MockExam, 'id' | 'createdAt'>;

export interface BatchVocabResult {
  added: VocabWord[];
  skippedCount: number;
}

export interface CloudUserInfo {
  id: string;
  email: string;
  displayName: string;
  tagName: string | null;
  friendCode: string | null;
}

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

export interface AppContextValue {
  isLoading: boolean;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  conversationMode: ConversationMode;
  setConversationMode: (mode: ConversationMode) => void;
  openConversation: (mode: ConversationMode, scenarioId?: string | null) => void;
  selectedScenarioId: string | null;
  setSelectedScenarioId: (scenarioId: string | null) => void;
  vocabularies: VocabWord[];
  dialogues: DialogueScenario[];
  roleplays: RoleplayScenario[];
  exams: MockExam[];
  todayRoleplay: RoleplayScenario | null;
  progress: UserProgress;
  settings: AppSettings;
  checkInModal: CheckInResult | null;
  dismissCheckInModal: () => void;
  noticeToast: NoticeToastState | null;
  showNotice: (label: string) => void;
  socialClient: SupabaseClient | null;
  cloudUser: CloudUserInfo | null;
  mySocialProfile: SocialProfile | null;
  isAdmin: boolean;
  sharedSyncStatus: CloudSyncStatus;
  lastSharedSyncAt: string | null;
  publishedContentIds: string[];
  refreshSharedContent: (silent?: boolean) => Promise<void>;
  updateMyProfileIdentity: (displayName: string, tagName: string) => Promise<SocialProfile>;
  publishVocabulariesToServer: (words: VocabWord[]) => Promise<void>;
  publishDialogueToServer: (dialogue: DialogueScenario) => Promise<void>;
  publishRoleplaysToServer: (items: RoleplayScenario[]) => Promise<void>;
  publishExamsToServer: (items: MockExam[]) => Promise<void>;
  unpublishContentFromServer: (contentType: SharedContentType, id: string) => Promise<void>;
  publishAllCustomToServer: () => Promise<void>;
  cloudSyncStatus: CloudSyncStatus;
  lastCloudSyncAt: string | null;
  cloudError: string | null;
  isCloudConfigured: boolean;
  authModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  signInCloud: (email: string, password: string) => Promise<void>;
  signUpCloud: (
    email: string,
    password: string,
    displayName: string,
    tagName?: string,
  ) => Promise<{ needsEmailConfirm: boolean }>;
  signOutCloud: () => Promise<void>;
  syncToCloudNow: () => Promise<void>;
  pullFromCloudNow: () => Promise<void>;
  addVocabulary: (input: NewVocabInput) => Promise<VocabWord>;
  addVocabulariesBatch: (inputs: NewVocabInput[]) => Promise<BatchVocabResult>;
  updateVocabulary: (word: VocabWord) => Promise<void>;
  deleteVocabulary: (id: string) => Promise<void>;
  reviewVocabulary: (wordId: string, rating: SrsRating) => Promise<void>;
  addDialogue: (scenario: Omit<DialogueScenario, 'id' | 'createdAt'>) => Promise<DialogueScenario>;
  updateDialogue: (scenario: DialogueScenario) => Promise<void>;
  deleteDialogue: (id: string) => Promise<void>;
  completeDialogue: (scenarioId: string) => void;
  addRoleplaysBatch: (inputs: NewRoleplayInput[]) => Promise<RoleplayScenario[]>;
  deleteRoleplay: (id: string) => Promise<void>;
  completeRoleplay: (scenarioId: string) => void;
  completeRoadmapDay: (dayId: string) => void;
  completeRoadmapCheckpoint: (checkpointId: string) => void;
  markLightStudyToday: () => void;
  addExamsBatch: (inputs: Array<Omit<MockExam, 'id' | 'createdAt'>>) => Promise<MockExam[]>;
  deleteExam: (id: string) => Promise<void>;
  recordMissedWord: (wordId: string) => void;
  recordQuizResult: (mode: QuizMode, score: number, total: number) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  exportAllData: () => ExportBundle;
  importAllData: (bundle: ExportBundle) => Promise<void>;
  resetAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function pickNonEmpty(primary: string | undefined, fallback: string | undefined): string | undefined {
  if (primary && primary.trim().length > 0) {
    return primary;
  }
  if (fallback && fallback.trim().length > 0) {
    return fallback;
  }
  return primary;
}

function mergeInputIntoVocab(existing: VocabWord, input: NewVocabInput): VocabWord {
  return {
    ...existing,
    pinyin: existing.pinyin.trim() ? existing.pinyin : input.pinyin,
    meaning: existing.meaning.trim() ? existing.meaning : input.meaning,
    partOfSpeech: pickNonEmpty(existing.partOfSpeech, input.partOfSpeech),
    audioPath: pickNonEmpty(existing.audioPath, input.audioPath),
    exampleSentence: pickNonEmpty(existing.exampleSentence, input.exampleSentence),
    examplePinyin: pickNonEmpty(existing.examplePinyin, input.examplePinyin),
    exampleMeaning: pickNonEmpty(existing.exampleMeaning, input.exampleMeaning),
    contextNotes: pickNonEmpty(existing.contextNotes, input.contextNotes),
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [conversationMode, setConversationMode] = useState<ConversationMode>('roleplay');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [vocabularies, setVocabularies] = useState<VocabWord[]>([]);
  const [dialogues, setDialogues] = useState<DialogueScenario[]>([]);
  const [roleplays, setRoleplays] = useState<RoleplayScenario[]>([]);
  const [exams, setExams] = useState<MockExam[]>([]);
  const [progress, setProgress] = useState<UserProgress>(() => createInitialProgress());
  const [settings, setSettings] = useState<AppSettings>(() => ({ ...DEFAULT_SETTINGS }));
  const [checkInModal, setCheckInModal] = useState<CheckInResult | null>(null);
  const [noticeToast, setNoticeToast] = useState<NoticeToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const vocabCountRef = useRef<number>(0);
  const vocabulariesRef = useRef<VocabWord[]>([]);
  const dialoguesRef = useRef<DialogueScenario[]>([]);
  const roleplaysRef = useRef<RoleplayScenario[]>([]);
  const examsRef = useRef<MockExam[]>([]);
  const progressRef = useRef<UserProgress>(progress);
  const latestSharedBundleRef = useRef<SharedContentBundle | null>(null);
  const [cloudUser, setCloudUser] = useState<CloudUserInfo | null>(null);
  const [mySocialProfile, setMySocialProfile] = useState<SocialProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [sharedSyncStatus, setSharedSyncStatus] = useState<CloudSyncStatus>('idle');
  const [lastSharedSyncAt, setLastSharedSyncAt] = useState<string | null>(null);
  const [publishedContentIds, setPublishedContentIds] = useState<string[]>([]);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('idle');
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<string | null>(null);
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const skipNextAutoSyncRef = useRef<boolean>(false);
  const autoSyncTimerRef = useRef<number | null>(null);

  const seedVocabIds = useMemo(
    () => new Set(createSeedVocabulary().map((item) => item.id)),
    [],
  );
  const seedDialoguesById = useMemo(
    () => new Map(createSeedDialogues().map((item) => [item.id, item])),
    [],
  );
  const seedRoleplaysById = useMemo(
    () => new Map(createSeedRoleplays().map((item) => [item.id, item])),
    [],
  );
  const seedExamsById = useMemo(
    () => new Map(createSeedExams().map((item) => [item.id, item])),
    [],
  );

  const supabaseConfig = useMemo(
    () => resolveSupabaseConfig(settings),
    [settings.supabaseUrl, settings.supabaseAnonKey],
  );
  const isCloudConfigured = supabaseConfig.isConfigured;

  const socialClient = useMemo(() => {
    if (!supabaseConfig.isConfigured) {
      return null;
    }
    return createSocialClient(supabaseConfig.url, supabaseConfig.anonKey);
  }, [supabaseConfig.isConfigured, supabaseConfig.url, supabaseConfig.anonKey]);

  useEffect(() => {
    vocabCountRef.current = vocabularies.length;
    vocabulariesRef.current = vocabularies;
  }, [vocabularies]);

  useEffect(() => {
    dialoguesRef.current = dialogues;
  }, [dialogues]);

  useEffect(() => {
    roleplaysRef.current = roleplays;
  }, [roleplays]);

  useEffect(() => {
    examsRef.current = exams;
  }, [exams]);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const showNotice = useCallback((label: string) => {
    const trimmed = label.trim();
    if (!trimmed) {
      return;
    }
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setNoticeToast({ id: Date.now(), label: trimmed });
    toastTimerRef.current = window.setTimeout(() => {
      setNoticeToast(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  const commitProgress = useCallback((updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const withBadges: UserProgress = {
        ...next,
        badges: evaluateBadges(next, vocabCountRef.current),
      };
      saveProgress(withBadges);
      return withBadges;
    });
  }, []);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      let loadedVocab = await loadAllVocabularies();
      let loadedDialogues = await loadAllDialogues();
      let loadedRoleplays = await loadAllRoleplays();
      let loadedExams = await loadAllExams();

      if (loadedVocab.length === 0) {
        loadedVocab = createSeedVocabulary();
        await saveAllVocabularies(loadedVocab);
      } else {
        const cleanedVocab = deduplicateVocabularies(loadedVocab);
        if (cleanedVocab.length !== loadedVocab.length) {
          loadedVocab = cleanedVocab;
          await saveAllVocabularies(loadedVocab);
        }
      }

      if (loadedDialogues.length === 0) {
        loadedDialogues = createSeedDialogues();
        await saveAllDialogues(loadedDialogues);
      } else {
        const cleanedDialogues = deduplicateById(loadedDialogues);
        if (cleanedDialogues.length !== loadedDialogues.length) {
          loadedDialogues = cleanedDialogues;
          await saveAllDialogues(loadedDialogues);
        }
      }

      if (loadedRoleplays.length === 0) {
        loadedRoleplays = createSeedRoleplays();
        await saveAllRoleplays(loadedRoleplays);
      } else {
        const cleanedRoleplays = deduplicateById(loadedRoleplays);
        if (cleanedRoleplays.length !== loadedRoleplays.length) {
          loadedRoleplays = cleanedRoleplays;
          await saveAllRoleplays(loadedRoleplays);
        }
      }

      const seedExams = createSeedExams();
      if (loadedExams.length === 0) {
        loadedExams = seedExams;
        await saveAllExams(loadedExams);
      } else {
        const cleanedExams = deduplicateById(loadedExams);
        const seedById = new Map(seedExams.map((seed) => [seed.id, seed]));
        const publishedOverrides = new Map(
          cleanedExams
            .filter((exam) => exam.isAdminPublished && seedById.has(exam.id))
            .map((exam) => [exam.id, exam]),
        );
        const mergedSeeds = seedExams.map((seed) => publishedOverrides.get(seed.id) ?? seed);
        const customExams = cleanedExams.filter(
          (exam) => (exam.isCustom || exam.isAdminPublished || !seedById.has(exam.id)) && !seedById.has(exam.id),
        );
        loadedExams = [...customExams, ...mergedSeeds];
        await saveAllExams(loadedExams);
      }

      const loadedSettings = loadSettings();
      const loadedProgress = loadProgress();
      const { updatedProgress, result } = processDailyCheckIn(loadedProgress);
      const finalProgress: UserProgress = {
        ...updatedProgress,
        badges: evaluateBadges(updatedProgress, loadedVocab.length),
      };
      saveProgress(finalProgress);

      if (!active) {
        return;
      }

      vocabCountRef.current = loadedVocab.length;
      setVocabularies(loadedVocab);
      setDialogues(loadedDialogues);
      setRoleplays(loadedRoleplays);
      setExams(loadedExams);
      setSettings(loadedSettings);
      setProgress(finalProgress);

      if (loadedDialogues.length > 0) {
        setSelectedScenarioId(loadedDialogues[0].id);
      }
      if (result.isNewDay) {
        setCheckInModal(result);
      }
      setIsLoading(false);
    }

    bootstrap();

    return () => {
      active = false;
    };
  }, []);

  const todayRoleplay = useMemo<RoleplayScenario | null>(() => {
    if (roleplays.length === 0) {
      return null;
    }
    const index = getDailyRoleplayIndex(getTodayDateKey(), roleplays.length);
    return roleplays[index] ?? roleplays[0];
  }, [roleplays]);

  const dismissCheckInModal = useCallback(() => {
    setCheckInModal(null);
  }, []);

  const addVocabulary = useCallback(
    async (input: NewVocabInput): Promise<VocabWord> => {
      const normalizedHanzi = input.hanzi.trim();
      const existing = vocabularies.find((item) => item.hanzi.trim() === normalizedHanzi);

      if (existing) {
        const mergedWord = mergeInputIntoVocab(existing, { ...input, hanzi: normalizedHanzi });
        await upsertVocabulary(mergedWord);
        setVocabularies((prev) =>
          prev.map((item) => (item.id === existing.id ? mergedWord : item))
        );
        showNotice(`Từ "${normalizedHanzi}" đã có — đã cập nhật thông tin`);
        return mergedWord;
      }

      const id = input.id ?? `w-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const newWord: VocabWord = {
        ...input,
        hanzi: normalizedHanzi,
        id,
        audioPath: input.audioPath || `words/${id}.mp3`,
        srs: createInitialSrsState(),
        createdAt: new Date().toISOString(),
      };
      await upsertVocabulary(newWord);
      setVocabularies((prev) => [newWord, ...prev]);
      vocabCountRef.current += 1;
      commitProgress((prev) => prev);
      showNotice('Đã thêm từ vựng mới');
      return newWord;
    },
    [vocabularies, commitProgress, showNotice]
  );

  const addVocabulariesBatch = useCallback(
    async (inputs: NewVocabInput[]): Promise<BatchVocabResult> => {
      if (inputs.length === 0) {
        return { added: [], skippedCount: 0 };
      }

      const now = new Date().toISOString();
      const existingByHanzi = new Map<string, VocabWord>();
      for (const word of vocabularies) {
        existingByHanzi.set(word.hanzi.trim(), word);
      }

      const newByHanzi = new Map<string, VocabWord>();
      const newOrder: string[] = [];
      let skippedCount = 0;

      for (let idx = 0; idx < inputs.length; idx += 1) {
        const input = inputs[idx];
        const normalizedHanzi = input.hanzi.trim();
        if (!normalizedHanzi) {
          skippedCount += 1;
          continue;
        }

        const existingWord = existingByHanzi.get(normalizedHanzi);
        if (existingWord) {
          existingByHanzi.set(
            normalizedHanzi,
            mergeInputIntoVocab(existingWord, { ...input, hanzi: normalizedHanzi })
          );
          skippedCount += 1;
          continue;
        }

        const pendingNew = newByHanzi.get(normalizedHanzi);
        if (pendingNew) {
          newByHanzi.set(
            normalizedHanzi,
            mergeInputIntoVocab(pendingNew, { ...input, hanzi: normalizedHanzi })
          );
          skippedCount += 1;
          continue;
        }

        const id =
          input.id ?? `w-import-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`;
        const createdWord: VocabWord = {
          ...input,
          hanzi: normalizedHanzi,
          id,
          audioPath: input.audioPath || `words/${id}.mp3`,
          srs: createInitialSrsState(),
          createdAt: now,
        };
        newByHanzi.set(normalizedHanzi, createdWord);
        newOrder.push(normalizedHanzi);
      }

      const added = newOrder.map((key) => newByHanzi.get(key)!);
      const updatedExisting = vocabularies.map(
        (word) => existingByHanzi.get(word.hanzi.trim()) ?? word
      );
      const merged = deduplicateVocabularies([...added, ...updatedExisting]);

      await saveAllVocabularies(merged);
      setVocabularies(merged);
      vocabCountRef.current = merged.length;
      commitProgress((prev) => prev);

      if (added.length > 0 && skippedCount > 0) {
        showNotice(`Đã thêm ${added.length} từ mới (bỏ qua ${skippedCount} từ trùng)`);
      } else if (added.length > 0) {
        showNotice(`Đã thêm ${added.length} từ mới`);
      } else if (skippedCount > 0) {
        showNotice(`Bỏ qua ${skippedCount} từ trùng đã có trong kho`);
      }

      return { added, skippedCount };
    },
    [vocabularies, commitProgress, showNotice]
  );

  const applySharedBundle = useCallback(
    async (bundle: SharedContentBundle) => {
      const mergedVocab = mergeSharedVocabularies(
        vocabulariesRef.current,
        bundle.vocabularies,
        seedVocabIds,
      );
      const mergedDialogues = mergeSharedCollection(
        dialoguesRef.current,
        bundle.dialogues,
        seedDialoguesById,
      );
      const mergedRoleplays = mergeSharedCollection(
        roleplaysRef.current,
        bundle.roleplays,
        seedRoleplaysById,
      );
      const mergedExams = mergeSharedCollection(
        examsRef.current,
        bundle.exams,
        seedExamsById,
      );

      skipNextAutoSyncRef.current = true;
      await Promise.all([
        saveAllVocabularies(mergedVocab),
        saveAllDialogues(mergedDialogues),
        saveAllRoleplays(mergedRoleplays),
        saveAllExams(mergedExams),
      ]);

      vocabCountRef.current = mergedVocab.length;
      vocabulariesRef.current = mergedVocab;
      dialoguesRef.current = mergedDialogues;
      roleplaysRef.current = mergedRoleplays;
      examsRef.current = mergedExams;

      setVocabularies(mergedVocab);
      setDialogues(mergedDialogues);
      setRoleplays(mergedRoleplays);
      setExams(mergedExams);
      setPublishedContentIds(bundle.publishedIds);
      setLastSharedSyncAt(bundle.latestUpdatedAt ?? new Date().toISOString());
      commitProgress((prev) => prev);
    },
    [seedVocabIds, seedDialoguesById, seedRoleplaysById, seedExamsById, commitProgress],
  );

  const refreshSharedContent = useCallback(
    async (silent = true) => {
      if (!socialClient) {
        return;
      }
      setSharedSyncStatus('syncing');
      try {
        const bundle = await fetchSharedContent(socialClient);
        latestSharedBundleRef.current = bundle;
        await applySharedBundle(bundle);
        setSharedSyncStatus('synced');
        if (!silent) {
          showNotice(
            `Đã tải nội dung Admin mới nhất (${bundle.publishedIds.length} mục đang phát hành)!`,
          );
        }
      } catch {
        setSharedSyncStatus('error');
        if (!silent) {
          showNotice('Chưa tải được kho nội dung chung. Hãy kiểm tra SQL Schema trên Supabase.');
        }
      }
    },
    [socialClient, applySharedBundle, showNotice],
  );

  useEffect(() => {
    if (isLoading || !socialClient) {
      return;
    }
    void refreshSharedContent(true);
  }, [isLoading, socialClient, refreshSharedContent]);

  const updateVocabulary = useCallback(
    async (word: VocabWord): Promise<void> => {
      const normalized: VocabWord = { ...word, hanzi: word.hanzi.trim() };
      await upsertVocabulary(normalized);
      setVocabularies((prev) =>
        prev.map((item) => (item.id === normalized.id ? normalized : item)),
      );
      if (
        isAdmin &&
        socialClient &&
        cloudUser &&
        (normalized.isAdminPublished ||
          publishedContentIds.includes(normalized.adminContentId ?? normalized.id))
      ) {
        const contentId = normalized.adminContentId ?? normalized.id;
        await publishSharedContentItem(socialClient, cloudUser.id, 'vocab', contentId, normalized)
          .then(() => {
            setLastSharedSyncAt(new Date().toISOString());
          })
          .catch(() => undefined);
      }
    },
    [isAdmin, socialClient, cloudUser, publishedContentIds],
  );

  const deleteVocabulary = useCallback(
    async (id: string): Promise<void> => {
      const target = vocabulariesRef.current.find((item) => item.id === id);
      await removeVocabulary(id);
      setVocabularies((prev) => prev.filter((item) => item.id !== id));
      if (isAdmin && socialClient && target) {
        const contentId = target.adminContentId ?? target.id;
        if (target.isAdminPublished || publishedContentIds.includes(contentId)) {
          await unpublishSharedContentItem(socialClient, contentId).catch(() => undefined);
          setPublishedContentIds((prev) => prev.filter((item) => item !== contentId));
        }
      }
    },
    [isAdmin, socialClient, publishedContentIds],
  );

  const reviewVocabulary = useCallback(
    async (wordId: string, rating: SrsRating): Promise<void> => {
      const target = vocabularies.find((w) => w.id === wordId);
      if (!target) {
        return;
      }

      const nextSrs = calculateNextReview(target.srs, rating);
      const updatedWord: VocabWord = {
        ...target,
        srs: nextSrs,
      };
      await upsertVocabulary(updatedWord);
      setVocabularies((prev) => prev.map((item) => (item.id === wordId ? updatedWord : item)));

      const isMastered = nextSrs.repetitions >= 3 && nextSrs.intervalDays >= 7;

      commitProgress((prev) => {
        const masteredWordIds =
          isMastered && !prev.masteredWordIds.includes(wordId)
            ? [...prev.masteredWordIds, wordId]
            : prev.masteredWordIds;
        const missedWordIds =
          rating === 'again' || rating === 'hard'
            ? prev.missedWordIds.includes(wordId)
              ? prev.missedWordIds
              : [wordId, ...prev.missedWordIds].slice(0, 120)
            : prev.missedWordIds.filter((id) => id !== wordId);
        return { ...prev, masteredWordIds, missedWordIds };
      });
      showNotice('Đã lưu lịch ôn Flashcard SRS');
    },
    [vocabularies, commitProgress, showNotice]
  );

  const addDialogue = useCallback(
    async (scenario: Omit<DialogueScenario, 'id' | 'createdAt'>): Promise<DialogueScenario> => {
      const id = `dlg-custom-${Date.now()}`;
      const created: DialogueScenario = {
        ...scenario,
        id,
        isCustom: true,
        createdAt: new Date().toISOString(),
      };
      await upsertDialogue(created);
      setDialogues((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateDialogue = useCallback(
    async (scenario: DialogueScenario): Promise<void> => {
      await upsertDialogue(scenario);
      setDialogues((prev) => prev.map((item) => (item.id === scenario.id ? scenario : item)));
      if (
        isAdmin &&
        socialClient &&
        cloudUser &&
        (scenario.isAdminPublished || publishedContentIds.includes(scenario.id))
      ) {
        await publishSharedContentItem(
          socialClient,
          cloudUser.id,
          'dialogue',
          scenario.id,
          scenario,
        )
          .then(() => {
            setLastSharedSyncAt(new Date().toISOString());
          })
          .catch(() => undefined);
      }
    },
    [isAdmin, socialClient, cloudUser, publishedContentIds],
  );

  const deleteDialogue = useCallback(
    async (id: string): Promise<void> => {
      const target = dialoguesRef.current.find((item) => item.id === id);
      await removeDialogue(id);
      setDialogues((prev) => prev.filter((item) => item.id !== id));
      if (
        isAdmin &&
        socialClient &&
        target &&
        (target.isAdminPublished || publishedContentIds.includes(id))
      ) {
        await unpublishSharedContentItem(socialClient, id).catch(() => undefined);
        setPublishedContentIds((prev) => prev.filter((item) => item !== id));
      }
    },
    [isAdmin, socialClient, publishedContentIds],
  );

  const completeDialogue = useCallback(
    (scenarioId: string) => {
      const alreadyCompleted = progress.completedDialogueIds.includes(scenarioId);
      commitProgress((prev) => {
        const completedDialogueIds = prev.completedDialogueIds.includes(scenarioId)
          ? prev.completedDialogueIds
          : [...prev.completedDialogueIds, scenarioId];
        return { ...prev, completedDialogueIds };
      });
      showNotice(
        alreadyCompleted ? 'Ôn lại hội thoại thành công' : 'Hoàn thành bài hội thoại!'
      );
    },
    [progress.completedDialogueIds, commitProgress, showNotice]
  );

  const addRoleplaysBatch = useCallback(
    async (inputs: NewRoleplayInput[]): Promise<RoleplayScenario[]> => {
      if (inputs.length === 0) {
        return [];
      }
      const now = new Date().toISOString();
      const created: RoleplayScenario[] = inputs.map((input, idx) => ({
        ...input,
        id: `rp-custom-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        isCustom: true,
        createdAt: now,
      }));
      const merged = deduplicateById([...created, ...roleplays]);
      await saveAllRoleplays(merged);
      setRoleplays(merged);
      showNotice(`Đã thêm ${created.length} kịch bản nhập vai mới`);
      return created;
    },
    [roleplays, showNotice]
  );

  const deleteRoleplay = useCallback(
    async (id: string): Promise<void> => {
      const target = roleplaysRef.current.find((item) => item.id === id);
      await removeRoleplay(id);
      setRoleplays((prev) => prev.filter((item) => item.id !== id));
      if (
        isAdmin &&
        socialClient &&
        target &&
        (target.isAdminPublished || publishedContentIds.includes(id))
      ) {
        await unpublishSharedContentItem(socialClient, id).catch(() => undefined);
        setPublishedContentIds((prev) => prev.filter((item) => item !== id));
      }
    },
    [isAdmin, socialClient, publishedContentIds],
  );

  const addExamsBatch = useCallback(
    async (inputs: Array<Omit<MockExam, 'id' | 'createdAt'>>): Promise<MockExam[]> => {
      if (inputs.length === 0) {
        return [];
      }
      const now = new Date().toISOString();
      const created: MockExam[] = inputs.map((input, idx) => ({
        ...input,
        id: `exam-custom-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        isCustom: true,
        createdAt: now,
      }));
      const merged = deduplicateById([...created, ...exams]);
      await saveAllExams(merged);
      setExams(merged);
      showNotice(`Đã thêm ${created.length} đề thi thử mới`);
      return created;
    },
    [exams, showNotice]
  );

  const deleteExam = useCallback(
    async (id: string): Promise<void> => {
      const target = examsRef.current.find((item) => item.id === id);
      await removeExam(id);
      setExams((prev) => prev.filter((item) => item.id !== id));
      if (
        isAdmin &&
        socialClient &&
        target &&
        (target.isAdminPublished || publishedContentIds.includes(id))
      ) {
        await unpublishSharedContentItem(socialClient, id).catch(() => undefined);
        setPublishedContentIds((prev) => prev.filter((item) => item !== id));
      }
    },
    [isAdmin, socialClient, publishedContentIds],
  );

  const openConversation = useCallback(
    (mode: ConversationMode, scenarioId: string | null = null) => {
      setConversationMode(mode);
      setSelectedScenarioId(scenarioId);
      setActiveTab('conversation');
    },
    [],
  );

  const completeRoleplay = useCallback(
    (scenarioId: string) => {
      const today = getTodayDateKey();
      commitProgress((prev) => {
        const completedRoleplayIds = prev.completedRoleplayIds.includes(scenarioId)
          ? prev.completedRoleplayIds
          : [...prev.completedRoleplayIds, scenarioId];
        const completedRoleplayDates = prev.completedRoleplayDates.includes(today)
          ? prev.completedRoleplayDates
          : [...prev.completedRoleplayDates, today].slice(-90);
        return {
          ...prev,
          completedRoleplayIds,
          completedRoleplayDates,
        };
      });
      showNotice('Hoàn thành luyện tập nhập vai!');
    },
    [commitProgress, showNotice]
  );

  const completeRoadmapDay = useCallback(
    (dayId: string) => {
      const alreadyDone = progress.completedRoadmapDayIds.includes(dayId);
      commitProgress((prev) => {
        const completedRoadmapDayIds = prev.completedRoadmapDayIds.includes(dayId)
          ? prev.completedRoadmapDayIds
          : [...prev.completedRoadmapDayIds, dayId];
        return {
          ...prev,
          completedRoadmapDayIds,
        };
      });
      showNotice(alreadyDone ? 'Đã ôn lại ngày học này!' : 'Hoàn thành ngày học trong lộ trình!');
    },
    [progress.completedRoadmapDayIds, commitProgress, showNotice],
  );

  const completeRoadmapCheckpoint = useCallback(
    (checkpointId: string) => {
      commitProgress((prev) => {
        const completedCheckpointIds = prev.completedCheckpointIds.includes(checkpointId)
          ? prev.completedCheckpointIds
          : [...prev.completedCheckpointIds, checkpointId];
        return {
          ...prev,
          completedCheckpointIds,
        };
      });
      showNotice('Xuất sắc! Bạn đã vượt qua mốc kiểm tra chặng!');
    },
    [commitProgress, showNotice],
  );

  const markLightStudyToday = useCallback(() => {
    const today = getTodayDateKey();
    commitProgress((prev) => {
      const lightModeDates = prev.lightModeDates.includes(today)
        ? prev.lightModeDates
        : [...prev.lightModeDates, today].slice(-90);
      return {
        ...prev,
        lightModeDates,
      };
    });
    showNotice('Tuyệt vời! Bạn đã giữ nhịp bằng buổi học nhẹ hôm nay.');
  }, [commitProgress, showNotice]);

  const recordQuizResult = useCallback(
    (mode: QuizMode, score: number, total: number): void => {
      commitProgress((prev) => {
        const record = {
          id: `quiz-${Date.now()}`,
          mode,
          score,
          total,
          completedAt: new Date().toISOString(),
        };
        const nextHistory = [record, ...prev.quizHistory].slice(0, 50);
        return { ...prev, quizHistory: nextHistory };
      });

      showNotice(`Hoàn thành Quiz (${score}/${total})`);
    },
    [commitProgress, showNotice]
  );

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      return next;
    });
  }, []);

  const exportAllData = useCallback((): ExportBundle => {
    return {
      version: 3,
      exportedAt: new Date().toISOString(),
      vocabularies: deduplicateVocabularies(vocabularies),
      dialogues: deduplicateById(dialogues),
      roleplays: deduplicateById(roleplays),
      exams: deduplicateById(exams),
      progress,
      settings: {
        geminiModel: settings.geminiModel,
        audioBasePath: settings.audioBasePath,
        speechRate: settings.speechRate,
        autoPlayAudio: settings.autoPlayAudio,
        showPinyinByDefault: settings.showPinyinByDefault,
        examGoal: settings.examGoal ?? null,
      },
    };
  }, [settings, vocabularies, dialogues, roleplays, exams, progress]);

  const importAllData = useCallback(async (bundle: ExportBundle): Promise<void> => {
    if (!Array.isArray(bundle.vocabularies) || !Array.isArray(bundle.dialogues)) {
      throw new Error('File sao lưu không đúng định dạng HanziQuest.');
    }

    const dedupedVocab = deduplicateVocabularies(bundle.vocabularies);
    const dedupedDialogues = deduplicateById(bundle.dialogues);

    await saveAllVocabularies(dedupedVocab);
    await saveAllDialogues(dedupedDialogues);
    setVocabularies(dedupedVocab);
    setDialogues(dedupedDialogues);
    vocabCountRef.current = dedupedVocab.length;

    if (Array.isArray(bundle.roleplays) && bundle.roleplays.length > 0) {
      const dedupedRoleplays = deduplicateById(bundle.roleplays);
      await saveAllRoleplays(dedupedRoleplays);
      setRoleplays(dedupedRoleplays);
    }

    if (Array.isArray(bundle.exams) && bundle.exams.length > 0) {
      const dedupedExams = deduplicateById(bundle.exams);
      await saveAllExams(dedupedExams);
      setExams(dedupedExams);
    }

    if (bundle.progress) {
      const mergedProgress = normalizeProgress(bundle.progress);
      mergedProgress.badges = evaluateBadges(mergedProgress, dedupedVocab.length);
      saveProgress(mergedProgress);
      setProgress(mergedProgress);
    }

    if (bundle.settings) {
      setSettings((prev) => {
        const next: AppSettings = {
          geminiApiKey: prev.geminiApiKey,
          supabaseUrl: prev.supabaseUrl,
          supabaseAnonKey: prev.supabaseAnonKey,
          geminiModel:
            typeof bundle.settings.geminiModel === 'string'
              ? bundle.settings.geminiModel
              : prev.geminiModel,
          audioBasePath:
            typeof bundle.settings.audioBasePath === 'string'
              ? bundle.settings.audioBasePath
              : prev.audioBasePath,
          speechRate:
            typeof bundle.settings.speechRate === 'number'
              ? bundle.settings.speechRate
              : prev.speechRate,
          autoPlayAudio:
            typeof bundle.settings.autoPlayAudio === 'boolean'
              ? bundle.settings.autoPlayAudio
              : prev.autoPlayAudio,
          showPinyinByDefault:
            typeof bundle.settings.showPinyinByDefault === 'boolean'
              ? bundle.settings.showPinyinByDefault
              : prev.showPinyinByDefault,
          examGoal:
            bundle.settings.examGoal !== undefined
              ? bundle.settings.examGoal
              : (prev.examGoal ?? null),
        };
        saveSettings(next);
        return next;
      });
    }
  }, []);

  const resetAllData = useCallback(async (): Promise<void> => {
    await clearAllStorage();
    const freshVocab = createSeedVocabulary();
    const freshDialogues = createSeedDialogues();
    const freshRoleplays = createSeedRoleplays();
    const freshExams = createSeedExams();
    const freshProgress = createInitialProgress();
    const { updatedProgress } = processDailyCheckIn(freshProgress);
    updatedProgress.badges = evaluateBadges(updatedProgress, freshVocab.length);

    await saveAllVocabularies(freshVocab);
    await saveAllDialogues(freshDialogues);
    await saveAllRoleplays(freshRoleplays);
    await saveAllExams(freshExams);
    saveProgress(updatedProgress);
    saveSettings({ ...DEFAULT_SETTINGS });

    vocabCountRef.current = freshVocab.length;
    setVocabularies(freshVocab);
    setDialogues(freshDialogues);
    setRoleplays(freshRoleplays);
    setExams(freshExams);
    setProgress(updatedProgress);
    setSettings({ ...DEFAULT_SETTINGS });
    setSelectedScenarioId(freshDialogues[0]?.id ?? null);
  }, []);

  const recordMissedWord = useCallback(
    (wordId: string) => {
      if (!wordId) {
        return;
      }
      commitProgress((prev) => {
        if (prev.missedWordIds.includes(wordId)) {
          return prev;
        }
        return {
          ...prev,
          missedWordIds: [wordId, ...prev.missedWordIds].slice(0, 120),
        };
      });
    },
    [commitProgress],
  );

  const hydrateUserIdentity = useCallback(
    async (
      userId: string,
      email: string,
      fallbackDisplayName: string,
      preferredTagName?: string,
    ): Promise<CloudUserInfo> => {
      if (!socialClient) {
        return {
          id: userId,
          email,
          displayName: fallbackDisplayName,
          tagName: null,
          friendCode: null,
        };
      }

      const [adminFlag, profile] = await Promise.all([
        checkIsAdmin(socialClient, userId).catch(() => false),
        syncMyProfile(socialClient, {
          userId,
          displayName: fallbackDisplayName,
          preferredTagName,
          streakDays: progressRef.current.streakDays,
          longestStreak: progressRef.current.longestStreak,
          lastCheckInDate: progressRef.current.lastCheckInDate,
          masteredCount: progressRef.current.masteredWordIds.length,
          roleplayCount: progressRef.current.completedRoleplayIds.length,
        }).catch(() => null),
      ]);

      setIsAdmin(adminFlag);
      setMySocialProfile(profile);

      const info: CloudUserInfo = {
        id: userId,
        email,
        displayName: profile?.display_name || fallbackDisplayName,
        tagName: profile?.tag_name ?? null,
        friendCode: profile?.friend_code ?? null,
      };
      setCloudUser(info);
      return info;
    },
    [socialClient],
  );

  const updateMyProfileIdentity = useCallback(
    async (displayName: string, tagName: string): Promise<SocialProfile> => {
      if (!socialClient || !cloudUser) {
        throw new Error('Bạn cần đăng nhập để đổi tên và tag name.');
      }
      const updated = await updateProfileIdentity(socialClient, cloudUser.id, {
        displayName,
        tagName,
      });
      setMySocialProfile(updated);
      setCloudUser((prev) =>
        prev
          ? {
              ...prev,
              displayName: updated.display_name,
              tagName: updated.tag_name ?? null,
              friendCode: updated.friend_code,
            }
          : prev,
      );
      showNotice(`Đã cập nhật thành ${updated.display_name} #${updated.tag_name ?? updated.friend_code.replace(/^#/, '')}`);
      return updated;
    },
    [socialClient, cloudUser, showNotice],
  );

  const publishVocabulariesToServer = useCallback(
    async (words: VocabWord[]) => {
      if (!socialClient || !cloudUser || !isAdmin || words.length === 0) {
        return;
      }
      const items = words.map((word) => {
        const contentId = word.adminContentId ?? word.id;
        return {
          contentType: 'vocab' as SharedContentType,
          id: contentId,
          payload: word,
        };
      });
      const updatedAt = await publishSharedContentBatch(socialClient, cloudUser.id, items);
      const publishedIdSet = new Set(items.map((item) => item.id));
      const nextVocab = vocabulariesRef.current.map((word) => {
        const contentId = word.adminContentId ?? word.id;
        if (publishedIdSet.has(contentId)) {
          return { ...word, isAdminPublished: true, adminContentId: contentId };
        }
        return word;
      });
      skipNextAutoSyncRef.current = true;
      await saveAllVocabularies(nextVocab);
      setVocabularies(nextVocab);
      setPublishedContentIds((prev) => Array.from(new Set([...prev, ...items.map((i) => i.id)])));
      setLastSharedSyncAt(updatedAt);
      showNotice(`Đã phát hành ${words.length} từ vựng cho tất cả mọi người!`);
    },
    [socialClient, cloudUser, isAdmin, showNotice],
  );

  const publishDialogueToServer = useCallback(
    async (dialogue: DialogueScenario) => {
      if (!socialClient || !cloudUser || !isAdmin) {
        return;
      }
      const updatedAt = await publishSharedContentItem(
        socialClient,
        cloudUser.id,
        'dialogue',
        dialogue.id,
        dialogue,
      );
      const nextItem: DialogueScenario = { ...dialogue, isAdminPublished: true };
      await upsertDialogue(nextItem);
      skipNextAutoSyncRef.current = true;
      setDialogues((prev) => prev.map((item) => (item.id === dialogue.id ? nextItem : item)));
      setPublishedContentIds((prev) => Array.from(new Set([...prev, dialogue.id])));
      setLastSharedSyncAt(updatedAt);
      showNotice(`Đã phát hành hội thoại "${dialogue.title}" cho mọi người!`);
    },
    [socialClient, cloudUser, isAdmin, showNotice],
  );

  const publishRoleplaysToServer = useCallback(
    async (items: RoleplayScenario[]) => {
      if (!socialClient || !cloudUser || !isAdmin || items.length === 0) {
        return;
      }
      const batch = items.map((item) => ({
        contentType: 'roleplay' as SharedContentType,
        id: item.id,
        payload: item,
      }));
      const updatedAt = await publishSharedContentBatch(socialClient, cloudUser.id, batch);
      const idSet = new Set(items.map((item) => item.id));
      const nextList = roleplaysRef.current.map((item) =>
        idSet.has(item.id) ? { ...item, isAdminPublished: true } : item,
      );
      skipNextAutoSyncRef.current = true;
      await saveAllRoleplays(nextList);
      setRoleplays(nextList);
      setPublishedContentIds((prev) => Array.from(new Set([...prev, ...items.map((i) => i.id)])));
      setLastSharedSyncAt(updatedAt);
      showNotice(`Đã phát hành ${items.length} kịch bản nhập vai cho mọi người!`);
    },
    [socialClient, cloudUser, isAdmin, showNotice],
  );

  const publishExamsToServer = useCallback(
    async (items: MockExam[]) => {
      if (!socialClient || !cloudUser || !isAdmin || items.length === 0) {
        return;
      }
      const batch = items.map((item) => ({
        contentType: 'exam' as SharedContentType,
        id: item.id,
        payload: item,
      }));
      const updatedAt = await publishSharedContentBatch(socialClient, cloudUser.id, batch);
      const idSet = new Set(items.map((item) => item.id));
      const nextList = examsRef.current.map((item) =>
        idSet.has(item.id) ? { ...item, isAdminPublished: true } : item,
      );
      skipNextAutoSyncRef.current = true;
      await saveAllExams(nextList);
      setExams(nextList);
      setPublishedContentIds((prev) => Array.from(new Set([...prev, ...items.map((i) => i.id)])));
      setLastSharedSyncAt(updatedAt);
      showNotice(`Đã phát hành ${items.length} đề thi cho tất cả mọi người!`);
    },
    [socialClient, cloudUser, isAdmin, showNotice],
  );

  const unpublishContentFromServer = useCallback(
    async (contentType: SharedContentType, id: string) => {
      if (!socialClient || !cloudUser || !isAdmin) {
        return;
      }
      await unpublishSharedContentItem(socialClient, id);
      setPublishedContentIds((prev) => prev.filter((item) => item !== id));
      skipNextAutoSyncRef.current = true;

      if (contentType === 'vocab') {
        const nextVocab = vocabulariesRef.current.map((item) =>
          (item.adminContentId ?? item.id) === id
            ? { ...item, isAdminPublished: false, adminContentId: undefined }
            : item,
        );
        await saveAllVocabularies(nextVocab);
        setVocabularies(nextVocab);
      } else if (contentType === 'dialogue') {
        const nextDialogues = dialoguesRef.current.map((item) =>
          item.id === id ? { ...item, isAdminPublished: false } : item,
        );
        await saveAllDialogues(nextDialogues);
        setDialogues(nextDialogues);
      } else if (contentType === 'roleplay') {
        const nextRoleplays = roleplaysRef.current.map((item) =>
          item.id === id ? { ...item, isAdminPublished: false } : item,
        );
        await saveAllRoleplays(nextRoleplays);
        setRoleplays(nextRoleplays);
      } else if (contentType === 'exam') {
        const nextExams = examsRef.current.map((item) =>
          item.id === id ? { ...item, isAdminPublished: false } : item,
        );
        await saveAllExams(nextExams);
        setExams(nextExams);
      }

      if (latestSharedBundleRef.current) {
        latestSharedBundleRef.current = {
          ...latestSharedBundleRef.current,
          publishedIds: latestSharedBundleRef.current.publishedIds.filter((x) => x !== id),
          vocabularies: latestSharedBundleRef.current.vocabularies.filter((x) => x.id !== id),
          dialogues: latestSharedBundleRef.current.dialogues.filter((x) => x.id !== id),
          roleplays: latestSharedBundleRef.current.roleplays.filter((x) => x.id !== id),
          exams: latestSharedBundleRef.current.exams.filter((x) => x.id !== id),
        };
      }

      setLastSharedSyncAt(new Date().toISOString());
      showNotice('Đã gỡ mục này khỏi kho chung cho mọi người.');
    },
    [socialClient, cloudUser, isAdmin, showNotice],
  );

  const publishAllCustomToServer = useCallback(async () => {
    if (!socialClient || !cloudUser || !isAdmin) {
      return;
    }
    const publishedSet = new Set(publishedContentIds);
    const customVocabs = vocabulariesRef.current.filter(
      (item) => !seedVocabIds.has(item.id) && !publishedSet.has(item.adminContentId ?? item.id),
    );
    const customDialogues = dialoguesRef.current.filter(
      (item) =>
        (item.isCustom || !seedDialoguesById.has(item.id)) && !publishedSet.has(item.id),
    );
    const customRoleplays = roleplaysRef.current.filter(
      (item) =>
        (item.isCustom || !seedRoleplaysById.has(item.id)) && !publishedSet.has(item.id),
    );
    const customExams = examsRef.current.filter(
      (item) => (item.isCustom || !seedExamsById.has(item.id)) && !publishedSet.has(item.id),
    );

    const batch = [
      ...customVocabs.map((word) => ({
        contentType: 'vocab' as SharedContentType,
        id: word.adminContentId ?? word.id,
        payload: word,
      })),
      ...customDialogues.map((dialogue) => ({
        contentType: 'dialogue' as SharedContentType,
        id: dialogue.id,
        payload: dialogue,
      })),
      ...customRoleplays.map((roleplay) => ({
        contentType: 'roleplay' as SharedContentType,
        id: roleplay.id,
        payload: roleplay,
      })),
      ...customExams.map((exam) => ({
        contentType: 'exam' as SharedContentType,
        id: exam.id,
        payload: exam,
      })),
    ];

    if (batch.length === 0) {
      showNotice('Tất cả nội dung tự tạo đã được phát hành trên máy chủ rồi!');
      return;
    }

    const updatedAt = await publishSharedContentBatch(socialClient, cloudUser.id, batch);
    const newIdSet = new Set(batch.map((item) => item.id));

    const nextVocab = vocabulariesRef.current.map((word) => {
      const contentId = word.adminContentId ?? word.id;
      return newIdSet.has(contentId)
        ? { ...word, isAdminPublished: true, adminContentId: contentId }
        : word;
    });
    const nextDialogues = dialoguesRef.current.map((item) =>
      newIdSet.has(item.id) ? { ...item, isAdminPublished: true } : item,
    );
    const nextRoleplays = roleplaysRef.current.map((item) =>
      newIdSet.has(item.id) ? { ...item, isAdminPublished: true } : item,
    );
    const nextExams = examsRef.current.map((item) =>
      newIdSet.has(item.id) ? { ...item, isAdminPublished: true } : item,
    );

    skipNextAutoSyncRef.current = true;
    await Promise.all([
      saveAllVocabularies(nextVocab),
      saveAllDialogues(nextDialogues),
      saveAllRoleplays(nextRoleplays),
      saveAllExams(nextExams),
    ]);

    setVocabularies(nextVocab);
    setDialogues(nextDialogues);
    setRoleplays(nextRoleplays);
    setExams(nextExams);
    setPublishedContentIds((prev) => Array.from(new Set([...prev, ...batch.map((i) => i.id)])));
    setLastSharedSyncAt(updatedAt);
    showNotice(
      `Đã phát hành ${batch.length} mục mới (${customVocabs.length} từ, ${customDialogues.length} hội thoại, ${customRoleplays.length} nhập vai, ${customExams.length} đề thi)!`,
    );
  }, [
    socialClient,
    cloudUser,
    isAdmin,
    publishedContentIds,
    seedVocabIds,
    seedDialoguesById,
    seedRoleplaysById,
    seedExamsById,
    showNotice,
  ]);

  const pushStateToCloud = useCallback(
    async (user: CloudUserInfo, silent: boolean) => {
      if (!socialClient) {
        return;
      }
      setCloudSyncStatus('syncing');
      setCloudError(null);
      try {
        const bundle = exportAllData();
        const syncedAt = await saveCloudBackup(socialClient, user.id, bundle);
        const syncedProfile = await syncMyProfile(socialClient, {
          userId: user.id,
          displayName: user.displayName,
          streakDays: progress.streakDays,
          longestStreak: progress.longestStreak,
          lastCheckInDate: progress.lastCheckInDate,
          masteredCount: progress.masteredWordIds.length,
          roleplayCount: progress.completedRoleplayIds.length,
        }).catch(() => null);
        if (syncedProfile) {
          setMySocialProfile(syncedProfile);
        }
        setLastCloudSyncAt(syncedAt);
        setCloudSyncStatus('synced');
        if (!silent) {
          showNotice('Đã đồng bộ toàn bộ tiến độ lên đám mây!');
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Không thể đồng bộ dữ liệu lên đám mây.';
        setCloudError(message);
        setCloudSyncStatus('error');
        if (!silent) {
          showNotice('Đồng bộ thất bại — kiểm tra kết nối Supabase');
        }
      }
    },
    [socialClient, exportAllData, progress, showNotice],
  );

  const pullStateFromCloud = useCallback(
    async (user: CloudUserInfo, silent: boolean): Promise<boolean> => {
      if (!socialClient) {
        return false;
      }
      setCloudSyncStatus('syncing');
      setCloudError(null);
      try {
        const remote = await loadCloudBackup(socialClient, user.id);
        if (!remote) {
          setCloudSyncStatus('idle');
          return false;
        }
        skipNextAutoSyncRef.current = true;
        await importAllData(remote.bundle);
        if (latestSharedBundleRef.current) {
          await applySharedBundle(latestSharedBundleRef.current);
        }
        setLastCloudSyncAt(remote.updatedAt);
        setCloudSyncStatus('synced');
        if (!silent) {
          showNotice('Đã tải tiến độ mới nhất từ đám mây về máy này!');
        }
        return true;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Không thể tải dữ liệu từ đám mây.';
        setCloudError(message);
        setCloudSyncStatus('error');
        return false;
      }
    },
    [socialClient, importAllData, applySharedBundle, showNotice],
  );

  useEffect(() => {
    if (!socialClient || isLoading) {
      if (!socialClient) {
        setCloudUser(null);
        setMySocialProfile(null);
        setIsAdmin(false);
      }
      return;
    }

    let cancelled = false;
    async function restoreSession() {
      if (!socialClient) {
        return;
      }
      const user = await getSocialUser(socialClient);
      if (cancelled || !user) {
        return;
      }
      const meta = user.user_metadata as { display_name?: unknown; tag_name?: unknown } | undefined;
      const displayName =
        typeof meta?.display_name === 'string' && meta.display_name.trim()
          ? meta.display_name.trim()
          : (user.email ?? 'Học viên').split('@')[0];
      const preferredTag =
        typeof meta?.tag_name === 'string' && meta.tag_name.trim()
          ? meta.tag_name.trim()
          : undefined;
      const info = await hydrateUserIdentity(user.id, user.email ?? '', displayName, preferredTag);
      if (cancelled) {
        return;
      }
      const pulled = await pullStateFromCloud(info, true);
      if (!pulled && !cancelled) {
        await pushStateToCloud(info, true);
      }
    }

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, [socialClient, isLoading]);

  useEffect(() => {
    if (!cloudUser || !socialClient || isLoading) {
      return;
    }
    if (skipNextAutoSyncRef.current) {
      skipNextAutoSyncRef.current = false;
      return;
    }
    if (autoSyncTimerRef.current !== null) {
      window.clearTimeout(autoSyncTimerRef.current);
    }
    autoSyncTimerRef.current = window.setTimeout(() => {
      void pushStateToCloud(cloudUser, true);
      autoSyncTimerRef.current = null;
    }, 2500);

    return () => {
      if (autoSyncTimerRef.current !== null) {
        window.clearTimeout(autoSyncTimerRef.current);
        autoSyncTimerRef.current = null;
      }
    };
  }, [cloudUser, socialClient, isLoading, vocabularies, dialogues, roleplays, exams, progress, pushStateToCloud]);

  const openAuthModal = useCallback(() => {
    setCloudError(null);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const signInCloud = useCallback(
    async (email: string, password: string): Promise<void> => {
      if (!socialClient) {
        throw new Error('Chưa cấu hình Supabase URL và Anon Key.');
      }
      setCloudError(null);
      const user = await signInSocial(socialClient, email, password);
      const meta = user.user_metadata as { display_name?: unknown; tag_name?: unknown } | undefined;
      const displayName =
        typeof meta?.display_name === 'string' && meta.display_name.trim()
          ? meta.display_name.trim()
          : (user.email ?? 'Học viên').split('@')[0];
      const preferredTag =
        typeof meta?.tag_name === 'string' && meta.tag_name.trim()
          ? meta.tag_name.trim()
          : undefined;
      const info = await hydrateUserIdentity(
        user.id,
        user.email ?? email,
        displayName,
        preferredTag,
      );
      const pulled = await pullStateFromCloud(info, false);
      if (!pulled) {
        await pushStateToCloud(info, false);
      }
    },
    [socialClient, hydrateUserIdentity, pullStateFromCloud, pushStateToCloud],
  );

  const signUpCloud = useCallback(
    async (
      email: string,
      password: string,
      displayName: string,
      tagName?: string,
    ): Promise<{ needsEmailConfirm: boolean }> => {
      if (!socialClient) {
        throw new Error('Chưa cấu hình Supabase URL và Anon Key.');
      }
      setCloudError(null);
      const { user, needsEmailConfirmation } = await signUpSocial(
        socialClient,
        email,
        password,
        displayName,
        tagName,
      );
      if (user && !needsEmailConfirmation) {
        const safeName = displayName.trim() || (user.email ?? 'Học viên').split('@')[0];
        const info = await hydrateUserIdentity(user.id, user.email ?? email, safeName, tagName);
        await pushStateToCloud(info, false);
      }
      return { needsEmailConfirm: needsEmailConfirmation };
    },
    [socialClient, hydrateUserIdentity, pushStateToCloud],
  );

  const signOutCloud = useCallback(async (): Promise<void> => {
    if (socialClient) {
      await signOutSocial(socialClient);
    }
    setCloudUser(null);
    setMySocialProfile(null);
    setIsAdmin(false);
    setCloudSyncStatus('idle');
    setLastCloudSyncAt(null);
    setCloudError(null);
    showNotice('Đã đăng xuất tài khoản đồng bộ');
  }, [socialClient, showNotice]);

  const syncToCloudNow = useCallback(async (): Promise<void> => {
    if (!cloudUser) {
      return;
    }
    await pushStateToCloud(cloudUser, false);
  }, [cloudUser, pushStateToCloud]);

  const pullFromCloudNow = useCallback(async (): Promise<void> => {
    if (!cloudUser) {
      return;
    }
    const pulled = await pullStateFromCloud(cloudUser, false);
    if (!pulled) {
      showNotice('Chưa có bản sao lưu nào trên đám mây cho tài khoản này.');
    }
  }, [cloudUser, pullStateFromCloud, showNotice]);

  return (
    <AppContext.Provider
      value={{
        isLoading,
        activeTab,
        setActiveTab,
        conversationMode,
        setConversationMode,
        openConversation,
        selectedScenarioId,
        setSelectedScenarioId,
        vocabularies,
        dialogues,
        roleplays,
        exams,
        todayRoleplay,
        progress,
        settings,
        checkInModal,
        dismissCheckInModal,
        noticeToast,
        showNotice,
        socialClient,
        cloudUser,
        mySocialProfile,
        isAdmin,
        sharedSyncStatus,
        lastSharedSyncAt,
        publishedContentIds,
        refreshSharedContent,
        updateMyProfileIdentity,
        publishVocabulariesToServer,
        publishDialogueToServer,
        publishRoleplaysToServer,
        publishExamsToServer,
        unpublishContentFromServer,
        publishAllCustomToServer,
        cloudSyncStatus,
        lastCloudSyncAt,
        cloudError,
        isCloudConfigured,
        authModalOpen,
        openAuthModal,
        closeAuthModal,
        signInCloud,
        signUpCloud,
        signOutCloud,
        syncToCloudNow,
        pullFromCloudNow,
        addVocabulary,
        addVocabulariesBatch,
        updateVocabulary,
        deleteVocabulary,
        reviewVocabulary,
        addDialogue,
        updateDialogue,
        deleteDialogue,
        completeDialogue,
        addRoleplaysBatch,
        deleteRoleplay,
        completeRoleplay,
        completeRoadmapDay,
        completeRoadmapCheckpoint,
        markLightStudyToday,
        addExamsBatch,
        deleteExam,
        recordMissedWord,
        recordQuizResult,
        updateSettings,
        exportAllData,
        importAllData,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
