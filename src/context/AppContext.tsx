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
  applyDocumentTheme,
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
  adminPreviewLearnerMode: boolean;
  setAdminPreviewLearnerMode: (value: boolean) => void;
  enterAdminWorkspace: () => void;
  sharedSyncStatus: CloudSyncStatus;
  lastSharedSyncAt: string | null;
  publishedContentIds: string[];
  refreshSharedContent: (silent?: boolean) => Promise<void>;
  updateMyProfileIdentity: (displayName: string, tagName: string) => Promise<SocialProfile>;
  syncCurrentUserIdentityLocal: (
    displayName: string,
    tagName: string,
    friendCode?: string,
  ) => void;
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
  signInCloud: (
    email: string,
    password: string,
  ) => Promise<{ isAdmin: boolean; adminCheckFailed?: boolean }>;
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
  updateVocabulary: (
    word: VocabWord,
    options?: { syncToServer?: boolean },
  ) => Promise<void>;
  deleteVocabulary: (id: string) => Promise<void>;
  reviewVocabulary: (wordId: string, rating: SrsRating) => Promise<void>;
  addDialogue: (scenario: Omit<DialogueScenario, 'id' | 'createdAt'>) => Promise<DialogueScenario>;
  updateDialogue: (
    scenario: DialogueScenario,
    options?: { syncToServer?: boolean },
  ) => Promise<void>;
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

const ADMIN_WORKSPACE_TABS = new Set<ActiveTab>(['manager', 'import', 'accounts', 'settings']);
const LAST_CLOUD_UID_KEY = 'hq_last_cloud_uid';

function hasStoredSupabaseSession(): boolean {
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && /^sb-.+-auth-token$/.test(key)) {
        return true;
      }
    }
  } catch {
    return false;
  }
  return false;
}

function readLastCloudUid(): string | null {
  try {
    return window.localStorage.getItem(LAST_CLOUD_UID_KEY);
  } catch {
    return null;
  }
}

function writeLastCloudUid(userId: string): void {
  try {
    window.localStorage.setItem(LAST_CLOUD_UID_KEY, userId);
  } catch {
    return;
  }
}

function removeLastCloudUid(): void {
  try {
    window.localStorage.removeItem(LAST_CLOUD_UID_KEY);
  } catch {
    return;
  }
}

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
  const [activeTab, setActiveTabState] = useState<ActiveTab>('dashboard');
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

  useEffect(() => {
    applyDocumentTheme(settings.theme);
  }, [settings.theme]);

  const toastTimerRef = useRef<number | null>(null);
  const vocabCountRef = useRef<number>(0);
  const vocabulariesRef = useRef<VocabWord[]>([]);
  const dialoguesRef = useRef<DialogueScenario[]>([]);
  const roleplaysRef = useRef<RoleplayScenario[]>([]);
  const examsRef = useRef<MockExam[]>([]);
  const progressRef = useRef<UserProgress>(progress);
  const settingsRef = useRef<AppSettings>(settings);
  const latestSharedBundleRef = useRef<SharedContentBundle | null>(null);
  const pendingCheckInRef = useRef<CheckInResult | null>(null);
  const [cloudUser, setCloudUser] = useState<CloudUserInfo | null>(null);
  const cloudUserRef = useRef<CloudUserInfo | null>(null);
  const [mySocialProfile, setMySocialProfile] = useState<SocialProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const isAdminRef = useRef<boolean>(false);
  const adminCheckFailedRef = useRef<boolean>(false);
  const crossAccountSyncPausedRef = useRef<boolean>(false);
  const [adminPreviewLearnerMode, setAdminPreviewLearnerMode] = useState(false);
  const [sharedSyncStatus, setSharedSyncStatus] = useState<CloudSyncStatus>('idle');
  const [lastSharedSyncAt, setLastSharedSyncAt] = useState<string | null>(null);
  const [publishedContentIds, setPublishedContentIds] = useState<string[]>([]);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('idle');
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<string | null>(null);
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const skipNextAutoSyncRef = useRef<boolean>(false);
  const autoSyncTimerRef = useRef<number | null>(null);
  const signOutHandlingRef = useRef<boolean>(false);
  const cloudHydratingRef = useRef<boolean>(false);
  const sharedApplySeqRef = useRef<number>(0);
  const inFlightSharedFetchRef = useRef<Promise<SharedContentBundle> | null>(null);

  const seedVocabById = useMemo(
    () => new Map(createSeedVocabulary().map((item) => [item.id, item])),
    [],
  );
  const seedVocabIds = useMemo(
    () => new Set(seedVocabById.keys()),
    [seedVocabById],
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

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    cloudUserRef.current = cloudUser;
  }, [cloudUser]);

  useEffect(() => {
    isAdminRef.current = isAdmin;
  }, [isAdmin]);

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
      vocabulariesRef.current = loadedVocab;
      dialoguesRef.current = loadedDialogues;
      roleplaysRef.current = loadedRoleplays;
      examsRef.current = loadedExams;
      progressRef.current = finalProgress;
      settingsRef.current = loadedSettings;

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
        const resolvedConfig = resolveSupabaseConfig(loadedSettings);
        if (resolvedConfig.isConfigured && hasStoredSupabaseSession()) {
          pendingCheckInRef.current = result;
        } else {
          setCheckInModal(result);
        }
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
      const currentList = vocabulariesRef.current;
      const existing = currentList.find((item) => item.hanzi.trim() === normalizedHanzi);

      if (existing) {
        const mergedWord = mergeInputIntoVocab(existing, { ...input, hanzi: normalizedHanzi });
        await upsertVocabulary(mergedWord);
        const nextList = currentList.map((item) =>
          item.id === existing.id ? mergedWord : item,
        );
        vocabulariesRef.current = nextList;
        vocabCountRef.current = nextList.length;
        setVocabularies(nextList);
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
      const nextList = [newWord, ...currentList];
      vocabulariesRef.current = nextList;
      vocabCountRef.current = nextList.length;
      setVocabularies(nextList);
      commitProgress((prev) => prev);
      showNotice('Đã thêm từ vựng mới');
      return newWord;
    },
    [commitProgress, showNotice]
  );

  const addVocabulariesBatch = useCallback(
    async (inputs: NewVocabInput[]): Promise<BatchVocabResult> => {
      if (inputs.length === 0) {
        return { added: [], skippedCount: 0 };
      }

      const now = new Date().toISOString();
      const currentList = vocabulariesRef.current;
      const existingByHanzi = new Map<string, VocabWord>();
      for (const word of currentList) {
        existingByHanzi.set(word.hanzi.trim(), word);
      }

      const newByHanzi = new Map<string, VocabWord>();
      const newOrder: string[] = [];
      let skippedCount = 0;
      let anyExistingUpdated = false;

      for (let idx = 0; idx < inputs.length; idx += 1) {
        const input = inputs[idx];
        const normalizedHanzi = input.hanzi.trim();
        if (!normalizedHanzi) {
          skippedCount += 1;
          continue;
        }

        const existingWord = existingByHanzi.get(normalizedHanzi);
        if (existingWord) {
          const mergedExisting = mergeInputIntoVocab(existingWord, {
            ...input,
            hanzi: normalizedHanzi,
          });
          if (
            mergedExisting.pinyin !== existingWord.pinyin ||
            mergedExisting.meaning !== existingWord.meaning ||
            mergedExisting.partOfSpeech !== existingWord.partOfSpeech ||
            mergedExisting.audioPath !== existingWord.audioPath ||
            mergedExisting.exampleSentence !== existingWord.exampleSentence ||
            mergedExisting.examplePinyin !== existingWord.examplePinyin ||
            mergedExisting.exampleMeaning !== existingWord.exampleMeaning ||
            mergedExisting.contextNotes !== existingWord.contextNotes
          ) {
            existingByHanzi.set(normalizedHanzi, mergedExisting);
            anyExistingUpdated = true;
          }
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
      if (added.length === 0 && !anyExistingUpdated) {
        if (skippedCount > 0) {
          showNotice(`Bỏ qua ${skippedCount} từ trùng đã có trong kho`);
        }
        return { added: [], skippedCount };
      }

      const updatedExisting = currentList.map(
        (word) => existingByHanzi.get(word.hanzi.trim()) ?? word
      );
      const merged = deduplicateVocabularies([...added, ...updatedExisting]);

      await saveAllVocabularies(merged);
      vocabulariesRef.current = merged;
      vocabCountRef.current = merged.length;
      setVocabularies(merged);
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
    [commitProgress, showNotice]
  );

  const loadSharedBundleDeduplicated = useCallback(
    (client: SupabaseClient): Promise<SharedContentBundle> => {
      if (inFlightSharedFetchRef.current) {
        return inFlightSharedFetchRef.current;
      }
      const promise = fetchSharedContent(client).finally(() => {
        if (inFlightSharedFetchRef.current === promise) {
          inFlightSharedFetchRef.current = null;
        }
      });
      inFlightSharedFetchRef.current = promise;
      return promise;
    },
    [],
  );

  const applySharedBundle = useCallback(
    async (bundle: SharedContentBundle) => {
      const seq = sharedApplySeqRef.current + 1;
      sharedApplySeqRef.current = seq;
      const allowPruneMissing = bundle.isComplete;
      const mergedVocab = mergeSharedVocabularies(
        vocabulariesRef.current,
        bundle.vocabularies,
        seedVocabById,
        allowPruneMissing,
      );
      const mergedDialogues = mergeSharedCollection(
        dialoguesRef.current,
        bundle.dialogues,
        seedDialoguesById,
        allowPruneMissing,
      );
      const mergedRoleplays = mergeSharedCollection(
        roleplaysRef.current,
        bundle.roleplays,
        seedRoleplaysById,
        allowPruneMissing,
      );
      const mergedExams = mergeSharedCollection(
        examsRef.current,
        bundle.exams,
        seedExamsById,
        allowPruneMissing,
      );

      if (cloudUserRef.current !== null) {
        skipNextAutoSyncRef.current = true;
      }
      await Promise.all([
        saveAllVocabularies(mergedVocab),
        saveAllDialogues(mergedDialogues),
        saveAllRoleplays(mergedRoleplays),
        saveAllExams(mergedExams),
      ]);

      if (sharedApplySeqRef.current !== seq) {
        return;
      }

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
    [seedVocabById, seedDialoguesById, seedRoleplaysById, seedExamsById, commitProgress],
  );

  const refreshSharedContent = useCallback(
    async (silent = true) => {
      if (!socialClient) {
        return;
      }
      setSharedSyncStatus('syncing');
      try {
        const bundle = await loadSharedBundleDeduplicated(socialClient);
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
    [socialClient, loadSharedBundleDeduplicated, applySharedBundle, showNotice],
  );

  useEffect(() => {
    if (isLoading || !socialClient) {
      return;
    }
    void refreshSharedContent(true);
  }, [isLoading, socialClient, refreshSharedContent]);

  const updateVocabulary = useCallback(
    async (
      word: VocabWord,
      options?: { syncToServer?: boolean },
    ): Promise<void> => {
      const shouldSyncToServer = options?.syncToServer ?? true;
      const normalized: VocabWord = { ...word, hanzi: word.hanzi.trim() };
      await upsertVocabulary(normalized);
      const exists = vocabulariesRef.current.some((item) => item.id === normalized.id);
      const nextList = exists
        ? vocabulariesRef.current.map((item) =>
            item.id === normalized.id ? normalized : item,
          )
        : [normalized, ...vocabulariesRef.current];
      vocabulariesRef.current = nextList;
      vocabCountRef.current = nextList.length;
      setVocabularies(nextList);

      if (
        shouldSyncToServer &&
        isAdmin &&
        socialClient &&
        cloudUser &&
        (normalized.isAdminPublished ||
          publishedContentIds.includes(normalized.adminContentId ?? normalized.id))
      ) {
        const contentId = normalized.adminContentId ?? normalized.id;
        try {
          const updatedAt = await publishSharedContentItem(
            socialClient,
            cloudUser.id,
            'vocab',
            contentId,
            normalized,
          );
          latestSharedBundleRef.current = null;
          setLastSharedSyncAt(updatedAt);
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Không thể cập nhật từ vựng lên máy chủ.';
          showNotice(`Lỗi đồng bộ máy chủ: ${message}`);
          throw new Error(message);
        }
      }
    },
    [isAdmin, socialClient, cloudUser, publishedContentIds, showNotice],
  );

  const deleteVocabulary = useCallback(
    async (id: string): Promise<void> => {
      const target = vocabulariesRef.current.find((item) => item.id === id);
      if (isAdmin && socialClient && target) {
        const contentId = target.adminContentId ?? target.id;
        if (target.isAdminPublished || publishedContentIds.includes(contentId)) {
          try {
            await unpublishSharedContentItem(socialClient, contentId);
          } catch (err) {
            const message =
              err instanceof Error
                ? err.message
                : 'Không thể gỡ từ vựng khỏi máy chủ.';
            showNotice(`Lỗi gỡ trên máy chủ: ${message}`);
            throw new Error(message);
          }
          setPublishedContentIds((prev) => prev.filter((item) => item !== contentId));
          if (latestSharedBundleRef.current) {
            latestSharedBundleRef.current = {
              ...latestSharedBundleRef.current,
              publishedIds: latestSharedBundleRef.current.publishedIds.filter(
                (item) => item !== contentId,
              ),
              vocabularies: latestSharedBundleRef.current.vocabularies.filter(
                (item) => item.id !== contentId,
              ),
            };
          }
        }
      }
      await removeVocabulary(id);
      const nextList = vocabulariesRef.current.filter((item) => item.id !== id);
      vocabulariesRef.current = nextList;
      vocabCountRef.current = nextList.length;
      setVocabularies(nextList);
      commitProgress((prev) => ({
        ...prev,
        masteredWordIds: prev.masteredWordIds.filter((item) => item !== id),
        missedWordIds: prev.missedWordIds.filter((item) => item !== id),
      }));
    },
    [isAdmin, socialClient, publishedContentIds, commitProgress, showNotice],
  );

  const reviewVocabulary = useCallback(
    async (wordId: string, rating: SrsRating): Promise<void> => {
      const currentList = vocabulariesRef.current;
      const target = currentList.find((w) => w.id === wordId);
      if (!target) {
        return;
      }

      const nextSrs = calculateNextReview(target.srs, rating);
      const updatedWord: VocabWord = {
        ...target,
        srs: nextSrs,
      };
      await upsertVocabulary(updatedWord);
      const nextList = currentList.map((item) => (item.id === wordId ? updatedWord : item));
      vocabulariesRef.current = nextList;
      setVocabularies(nextList);

      const isMastered = nextSrs.repetitions >= 3 && nextSrs.intervalDays >= 7;

      commitProgress((prev) => {
        const masteredWordIds = isMastered
          ? prev.masteredWordIds.includes(wordId)
            ? prev.masteredWordIds
            : [...prev.masteredWordIds, wordId]
          : prev.masteredWordIds.filter((id) => id !== wordId);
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
    [commitProgress, showNotice]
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
      const nextList = [created, ...dialoguesRef.current];
      dialoguesRef.current = nextList;
      setDialogues(nextList);
      return created;
    },
    []
  );

  const updateDialogue = useCallback(
    async (
      scenario: DialogueScenario,
      options?: { syncToServer?: boolean },
    ): Promise<void> => {
      const shouldSyncToServer = options?.syncToServer ?? true;
      await upsertDialogue(scenario);
      const exists = dialoguesRef.current.some((item) => item.id === scenario.id);
      const nextList = exists
        ? dialoguesRef.current.map((item) => (item.id === scenario.id ? scenario : item))
        : [scenario, ...dialoguesRef.current];
      dialoguesRef.current = nextList;
      setDialogues(nextList);

      if (
        shouldSyncToServer &&
        isAdmin &&
        socialClient &&
        cloudUser &&
        (scenario.isAdminPublished || publishedContentIds.includes(scenario.id))
      ) {
        try {
          const updatedAt = await publishSharedContentItem(
            socialClient,
            cloudUser.id,
            'dialogue',
            scenario.id,
            scenario,
          );
          latestSharedBundleRef.current = null;
          setLastSharedSyncAt(updatedAt);
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Không thể cập nhật hội thoại lên máy chủ.';
          showNotice(`Lỗi đồng bộ máy chủ: ${message}`);
          throw new Error(message);
        }
      }
    },
    [isAdmin, socialClient, cloudUser, publishedContentIds, showNotice],
  );

  const deleteDialogue = useCallback(
    async (id: string): Promise<void> => {
      const target = dialoguesRef.current.find((item) => item.id === id);
      if (
        isAdmin &&
        socialClient &&
        target &&
        (target.isAdminPublished || publishedContentIds.includes(id))
      ) {
        try {
          await unpublishSharedContentItem(socialClient, id);
        } catch (err) {
          const message =
            err instanceof Error
              ? err.message
              : 'Không thể gỡ hội thoại khỏi máy chủ.';
          showNotice(`Lỗi gỡ trên máy chủ: ${message}`);
          throw new Error(message);
        }
        setPublishedContentIds((prev) => prev.filter((item) => item !== id));
        if (latestSharedBundleRef.current) {
          latestSharedBundleRef.current = {
            ...latestSharedBundleRef.current,
            publishedIds: latestSharedBundleRef.current.publishedIds.filter(
              (item) => item !== id,
            ),
            dialogues: latestSharedBundleRef.current.dialogues.filter(
              (item) => item.id !== id,
            ),
          };
        }
      }
      await removeDialogue(id);
      const nextList = dialoguesRef.current.filter((item) => item.id !== id);
      dialoguesRef.current = nextList;
      setDialogues(nextList);
    },
    [isAdmin, socialClient, publishedContentIds, showNotice],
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
      const merged = deduplicateById([...created, ...roleplaysRef.current]);
      await saveAllRoleplays(merged);
      roleplaysRef.current = merged;
      setRoleplays(merged);
      showNotice(`Đã thêm ${created.length} kịch bản nhập vai mới`);
      return created;
    },
    [showNotice]
  );

  const deleteRoleplay = useCallback(
    async (id: string): Promise<void> => {
      const target = roleplaysRef.current.find((item) => item.id === id);
      if (
        isAdmin &&
        socialClient &&
        target &&
        (target.isAdminPublished || publishedContentIds.includes(id))
      ) {
        try {
          await unpublishSharedContentItem(socialClient, id);
        } catch (err) {
          const message =
            err instanceof Error
              ? err.message
              : 'Không thể gỡ kịch bản nhập vai khỏi máy chủ.';
          showNotice(`Lỗi gỡ trên máy chủ: ${message}`);
          throw new Error(message);
        }
        setPublishedContentIds((prev) => prev.filter((item) => item !== id));
        if (latestSharedBundleRef.current) {
          latestSharedBundleRef.current = {
            ...latestSharedBundleRef.current,
            publishedIds: latestSharedBundleRef.current.publishedIds.filter(
              (item) => item !== id,
            ),
            roleplays: latestSharedBundleRef.current.roleplays.filter(
              (item) => item.id !== id,
            ),
          };
        }
      }
      await removeRoleplay(id);
      const nextList = roleplaysRef.current.filter((item) => item.id !== id);
      roleplaysRef.current = nextList;
      setRoleplays(nextList);
    },
    [isAdmin, socialClient, publishedContentIds, showNotice],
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
      const merged = deduplicateById([...created, ...examsRef.current]);
      await saveAllExams(merged);
      examsRef.current = merged;
      setExams(merged);
      showNotice(`Đã thêm ${created.length} đề thi thử mới`);
      return created;
    },
    [showNotice]
  );

  const deleteExam = useCallback(
    async (id: string): Promise<void> => {
      const target = examsRef.current.find((item) => item.id === id);
      if (
        isAdmin &&
        socialClient &&
        target &&
        (target.isAdminPublished || publishedContentIds.includes(id))
      ) {
        try {
          await unpublishSharedContentItem(socialClient, id);
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Không thể gỡ đề thi khỏi máy chủ.';
          showNotice(`Lỗi gỡ trên máy chủ: ${message}`);
          throw new Error(message);
        }
        setPublishedContentIds((prev) => prev.filter((item) => item !== id));
        if (latestSharedBundleRef.current) {
          latestSharedBundleRef.current = {
            ...latestSharedBundleRef.current,
            publishedIds: latestSharedBundleRef.current.publishedIds.filter(
              (item) => item !== id,
            ),
            exams: latestSharedBundleRef.current.exams.filter((item) => item.id !== id),
          };
        }
      }
      await removeExam(id);
      const nextList = examsRef.current.filter((item) => item.id !== id);
      examsRef.current = nextList;
      setExams(nextList);
    },
    [isAdmin, socialClient, publishedContentIds, showNotice],
  );

  const setActiveTab = useCallback(
    (nextTab: ActiveTab) => {
      if (isAdmin && nextTab === 'accounts') {
        setAdminPreviewLearnerMode(false);
      } else if (isAdmin && !adminPreviewLearnerMode && !ADMIN_WORKSPACE_TABS.has(nextTab)) {
        setAdminPreviewLearnerMode(true);
      }
      setActiveTabState(nextTab);
    },
    [isAdmin, adminPreviewLearnerMode],
  );

  const enterAdminWorkspace = useCallback(() => {
    setAdminPreviewLearnerMode(false);
    setActiveTabState((prev) => (ADMIN_WORKSPACE_TABS.has(prev) ? prev : 'manager'));
  }, []);

  const openConversation = useCallback(
    (mode: ConversationMode, scenarioId: string | null = null) => {
      setConversationMode(mode);
      setSelectedScenarioId(scenarioId);
      setActiveTab('conversation');
    },
    [setActiveTab],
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

  const buildExportBundle = useCallback((): ExportBundle => {
    const currentSettings = settingsRef.current;
    return {
      version: 3,
      exportedAt: new Date().toISOString(),
      vocabularies: deduplicateVocabularies(vocabulariesRef.current),
      dialogues: deduplicateById(dialoguesRef.current),
      roleplays: deduplicateById(roleplaysRef.current),
      exams: deduplicateById(examsRef.current),
      progress: progressRef.current,
      settings: {
        geminiModel: currentSettings.geminiModel,
        audioBasePath: currentSettings.audioBasePath,
        speechRate: currentSettings.speechRate,
        voiceGender: currentSettings.voiceGender,
        preferredVoiceName: currentSettings.preferredVoiceName,
        autoPlayAudio: currentSettings.autoPlayAudio,
        showPinyinByDefault: currentSettings.showPinyinByDefault,
        theme: currentSettings.theme,
        examGoal: currentSettings.examGoal ?? null,
      },
    };
  }, []);

  const exportAllData = useCallback((): ExportBundle => {
    return buildExportBundle();
  }, [buildExportBundle]);

  const importAllData = useCallback(async (bundle: ExportBundle): Promise<void> => {
    if (!Array.isArray(bundle.vocabularies) || !Array.isArray(bundle.dialogues)) {
      throw new Error('File sao lưu không đúng định dạng HanziQuest.');
    }

    const dedupedVocab = deduplicateVocabularies(bundle.vocabularies);
    const dedupedDialogues = deduplicateById(bundle.dialogues);

    await saveAllVocabularies(dedupedVocab);
    await saveAllDialogues(dedupedDialogues);
    vocabulariesRef.current = dedupedVocab;
    vocabCountRef.current = dedupedVocab.length;
    dialoguesRef.current = dedupedDialogues;
    setVocabularies(dedupedVocab);
    setDialogues(dedupedDialogues);

    if (Array.isArray(bundle.roleplays)) {
      const dedupedRoleplays = deduplicateById(bundle.roleplays);
      await saveAllRoleplays(dedupedRoleplays);
      roleplaysRef.current = dedupedRoleplays;
      setRoleplays(dedupedRoleplays);
    }

    if (Array.isArray(bundle.exams)) {
      const dedupedExams = deduplicateById(bundle.exams);
      await saveAllExams(dedupedExams);
      examsRef.current = dedupedExams;
      setExams(dedupedExams);
    }

    if (bundle.progress) {
      const mergedProgress = normalizeProgress(bundle.progress);
      mergedProgress.badges = evaluateBadges(mergedProgress, dedupedVocab.length);
      saveProgress(mergedProgress);
      progressRef.current = mergedProgress;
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
          voiceGender:
            bundle.settings.voiceGender === 'auto' ||
            bundle.settings.voiceGender === 'female' ||
            bundle.settings.voiceGender === 'male'
              ? bundle.settings.voiceGender
              : prev.voiceGender,
          preferredVoiceName:
            typeof bundle.settings.preferredVoiceName === 'string'
              ? bundle.settings.preferredVoiceName
              : prev.preferredVoiceName,
          autoPlayAudio:
            typeof bundle.settings.autoPlayAudio === 'boolean'
              ? bundle.settings.autoPlayAudio
              : prev.autoPlayAudio,
          showPinyinByDefault:
            typeof bundle.settings.showPinyinByDefault === 'boolean'
              ? bundle.settings.showPinyinByDefault
              : prev.showPinyinByDefault,
          theme:
            bundle.settings.theme === 'light' ||
            bundle.settings.theme === 'dark' ||
            bundle.settings.theme === 'reading'
              ? bundle.settings.theme
              : prev.theme,
          examGoal:
            bundle.settings.examGoal !== undefined
              ? bundle.settings.examGoal
              : (prev.examGoal ?? null),
        };
        saveSettings(next);
        settingsRef.current = next;
        return next;
      });
    }
  }, []);

  const resetLocalLearningStateToCleanSeed = useCallback(async (): Promise<void> => {
    if (autoSyncTimerRef.current !== null) {
      window.clearTimeout(autoSyncTimerRef.current);
      autoSyncTimerRef.current = null;
    }
    pendingCheckInRef.current = null;
    setCheckInModal(null);
    latestSharedBundleRef.current = null;
    setPublishedContentIds([]);
    setLastSharedSyncAt(null);

    const freshVocab = createSeedVocabulary();
    const freshDialogues = createSeedDialogues();
    const freshRoleplays = createSeedRoleplays();
    const freshExams = createSeedExams();
    const freshProgress = createInitialProgress();
    freshProgress.badges = evaluateBadges(freshProgress, freshVocab.length);

    if (cloudUserRef.current !== null) {
      skipNextAutoSyncRef.current = true;
    }

    await Promise.all([
      saveAllVocabularies(freshVocab),
      saveAllDialogues(freshDialogues),
      saveAllRoleplays(freshRoleplays),
      saveAllExams(freshExams),
    ]);
    saveProgress(freshProgress);

    vocabCountRef.current = freshVocab.length;
    vocabulariesRef.current = freshVocab;
    dialoguesRef.current = freshDialogues;
    roleplaysRef.current = freshRoleplays;
    examsRef.current = freshExams;
    progressRef.current = freshProgress;

    setVocabularies(freshVocab);
    setDialogues(freshDialogues);
    setRoleplays(freshRoleplays);
    setExams(freshExams);
    setProgress(freshProgress);
    setSelectedScenarioId(freshDialogues[0]?.id ?? null);
  }, []);

  const resetAllData = useCallback(async (): Promise<void> => {
    if (autoSyncTimerRef.current !== null) {
      window.clearTimeout(autoSyncTimerRef.current);
      autoSyncTimerRef.current = null;
    }
    const preservedSupabaseUrl = settingsRef.current.supabaseUrl;
    const preservedSupabaseAnonKey = settingsRef.current.supabaseAnonKey;
    const preservedTheme = settingsRef.current.theme;
    await clearAllStorage();
    latestSharedBundleRef.current = null;
    setPublishedContentIds([]);
    setLastSharedSyncAt(null);
    removeLastCloudUid();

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
    const freshSettings: AppSettings = {
      ...DEFAULT_SETTINGS,
      supabaseUrl: preservedSupabaseUrl,
      supabaseAnonKey: preservedSupabaseAnonKey,
      theme: preservedTheme,
    };
    saveSettings(freshSettings);

    vocabCountRef.current = freshVocab.length;
    vocabulariesRef.current = freshVocab;
    dialoguesRef.current = freshDialogues;
    roleplaysRef.current = freshRoleplays;
    examsRef.current = freshExams;
    progressRef.current = updatedProgress;
    settingsRef.current = freshSettings;
    setVocabularies(freshVocab);
    setDialogues(freshDialogues);
    setRoleplays(freshRoleplays);
    setExams(freshExams);
    setProgress(updatedProgress);
    setSettings(freshSettings);
    setSelectedScenarioId(freshDialogues[0]?.id ?? null);
    if (socialClient) {
      await refreshSharedContent(true);
    }
  }, [socialClient, refreshSharedContent]);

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
    ): Promise<{ info: CloudUserInfo; isAdmin: boolean; adminCheckFailed: boolean }> => {
      if (!socialClient) {
        const info: CloudUserInfo = {
          id: userId,
          email,
          displayName: fallbackDisplayName,
          tagName: null,
          friendCode: null,
        };
        cloudUserRef.current = info;
        isAdminRef.current = false;
        adminCheckFailedRef.current = false;
        return { info, isAdmin: false, adminCheckFailed: false };
      }

      let adminFlag = false;
      let adminCheckFailed = false;
      const [adminResult, profile] = await Promise.all([
        checkIsAdmin(socialClient, userId)
          .then((value) => ({ ok: true as const, value }))
          .catch(() => ({ ok: false as const, value: false })),
        syncMyProfile(socialClient, {
          userId,
          displayName: fallbackDisplayName,
          preferredTagName,
          streakDays: progressRef.current.streakDays,
          longestStreak: progressRef.current.longestStreak,
          lastCheckInDate: progressRef.current.lastCheckInDate,
          masteredCount: progressRef.current.masteredWordIds.length,
          roleplayCount: progressRef.current.completedRoleplayIds.length,
          skipStatsUpdate: true,
        }).catch(() => null),
      ]);

      if (adminResult.ok) {
        adminFlag = adminResult.value;
      } else {
        adminCheckFailed = true;
        showNotice('Chưa xác minh được quyền quản trị viên — vui lòng thử tải lại.');
      }

      adminCheckFailedRef.current = adminCheckFailed;
      isAdminRef.current = adminFlag;
      setIsAdmin(adminFlag);
      if (profile) {
        const { tagFallbackFrom, ...cleanProfile } = profile;
        setMySocialProfile(cleanProfile);
        if (tagFallbackFrom && cleanProfile.tag_name) {
          showNotice(
            `Tag #${tagFallbackFrom} đã có người dùng — hệ thống tạm gán #${cleanProfile.tag_name}. Bạn có thể đổi lại trong mục Tài khoản.`,
          );
        }
      } else {
        setMySocialProfile(null);
      }

      if (adminFlag) {
        pendingCheckInRef.current = null;
        setCheckInModal(null);
        setAdminPreviewLearnerMode(false);
        setActiveTabState((prev) => (ADMIN_WORKSPACE_TABS.has(prev) ? prev : 'manager'));
      }

      const info: CloudUserInfo = {
        id: userId,
        email,
        displayName: profile?.display_name || fallbackDisplayName,
        tagName: profile?.tag_name ?? null,
        friendCode: profile?.friend_code ?? null,
      };
      cloudUserRef.current = info;
      setCloudUser(info);
      return { info, isAdmin: adminFlag, adminCheckFailed };
    },
    [socialClient, showNotice],
  );

  const syncCurrentUserIdentityLocal = useCallback(
    (displayName: string, tagName: string, friendCode?: string) => {
      const cleanName = displayName.trim();
      const cleanTag = tagName.trim();
      setMySocialProfile((prev) =>
        prev
          ? {
              ...prev,
              display_name: cleanName || prev.display_name,
              tag_name: cleanTag || prev.tag_name,
              friend_code: friendCode ?? prev.friend_code,
            }
          : prev,
      );
      setCloudUser((prev) => {
        if (!prev) {
          return prev;
        }
        const next: CloudUserInfo = {
          ...prev,
          displayName: cleanName || prev.displayName,
          tagName: cleanTag || prev.tagName,
          friendCode: friendCode ?? prev.friendCode,
        };
        cloudUserRef.current = next;
        return next;
      });
    },
    [],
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
      setCloudUser((prev) => {
        if (!prev) {
          return prev;
        }
        const next: CloudUserInfo = {
          ...prev,
          displayName: updated.display_name,
          tagName: updated.tag_name ?? null,
          friendCode: updated.friend_code,
        };
        cloudUserRef.current = next;
        return next;
      });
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
      latestSharedBundleRef.current = null;
      const publishedMap = new Map<string, VocabWord>();
      for (const word of words) {
        const contentId = word.adminContentId ?? word.id;
        publishedMap.set(contentId, {
          ...word,
          isAdminPublished: true,
          adminContentId: contentId,
        });
      }
      const existingContentIds = new Set<string>();
      const updatedExisting = vocabulariesRef.current.map((word) => {
        const contentId = word.adminContentId ?? word.id;
        existingContentIds.add(contentId);
        const publishedVersion = publishedMap.get(contentId);
        if (publishedVersion) {
          return {
            ...word,
            ...publishedVersion,
            id: word.id,
            srs: word.srs,
            isAdminPublished: true,
            adminContentId: contentId,
          };
        }
        return word;
      });
      const missingAdditions: VocabWord[] = [];
      publishedMap.forEach((word, contentId) => {
        if (!existingContentIds.has(contentId)) {
          missingAdditions.push(word);
        }
      });
      const nextVocab = deduplicateVocabularies([...missingAdditions, ...updatedExisting]);
      skipNextAutoSyncRef.current = true;
      await saveAllVocabularies(nextVocab);
      vocabulariesRef.current = nextVocab;
      vocabCountRef.current = nextVocab.length;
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
      latestSharedBundleRef.current = null;
      const nextItem: DialogueScenario = { ...dialogue, isAdminPublished: true };
      await upsertDialogue(nextItem);
      const exists = dialoguesRef.current.some((item) => item.id === dialogue.id);
      const nextList = exists
        ? dialoguesRef.current.map((item) => (item.id === dialogue.id ? nextItem : item))
        : [nextItem, ...dialoguesRef.current];
      skipNextAutoSyncRef.current = true;
      dialoguesRef.current = nextList;
      setDialogues(nextList);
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
      latestSharedBundleRef.current = null;
      const publishedMap = new Map(
        items.map((item) => [item.id, { ...item, isAdminPublished: true }]),
      );
      const existingIds = new Set<string>();
      const updatedExisting = roleplaysRef.current.map((item) => {
        existingIds.add(item.id);
        return publishedMap.get(item.id) ?? item;
      });
      const missingAdditions = items
        .filter((item) => !existingIds.has(item.id))
        .map((item) => ({ ...item, isAdminPublished: true }));
      const nextList = deduplicateById([...missingAdditions, ...updatedExisting]);
      skipNextAutoSyncRef.current = true;
      await saveAllRoleplays(nextList);
      roleplaysRef.current = nextList;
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
      latestSharedBundleRef.current = null;
      const publishedMap = new Map(
        items.map((item) => [item.id, { ...item, isAdminPublished: true }]),
      );
      const existingIds = new Set<string>();
      const updatedExisting = examsRef.current.map((item) => {
        existingIds.add(item.id);
        return publishedMap.get(item.id) ?? item;
      });
      const missingAdditions = items
        .filter((item) => !existingIds.has(item.id))
        .map((item) => ({ ...item, isAdminPublished: true }));
      const nextList = deduplicateById([...missingAdditions, ...updatedExisting]);
      skipNextAutoSyncRef.current = true;
      await saveAllExams(nextList);
      examsRef.current = nextList;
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
        vocabulariesRef.current = nextVocab;
        vocabCountRef.current = nextVocab.length;
        setVocabularies(nextVocab);
      } else if (contentType === 'dialogue') {
        const nextDialogues = dialoguesRef.current.map((item) =>
          item.id === id ? { ...item, isAdminPublished: false } : item,
        );
        await saveAllDialogues(nextDialogues);
        dialoguesRef.current = nextDialogues;
        setDialogues(nextDialogues);
      } else if (contentType === 'roleplay') {
        const nextRoleplays = roleplaysRef.current.map((item) =>
          item.id === id ? { ...item, isAdminPublished: false } : item,
        );
        await saveAllRoleplays(nextRoleplays);
        roleplaysRef.current = nextRoleplays;
        setRoleplays(nextRoleplays);
      } else if (contentType === 'exam') {
        const nextExams = examsRef.current.map((item) =>
          item.id === id ? { ...item, isAdminPublished: false } : item,
        );
        await saveAllExams(nextExams);
        examsRef.current = nextExams;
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
    latestSharedBundleRef.current = null;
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

    vocabulariesRef.current = nextVocab;
    vocabCountRef.current = nextVocab.length;
    dialoguesRef.current = nextDialogues;
    roleplaysRef.current = nextRoleplays;
    examsRef.current = nextExams;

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
      if (!socialClient || isAdminRef.current || adminCheckFailedRef.current) {
        return;
      }
      setCloudSyncStatus('syncing');
      setCloudError(null);
      try {
        const bundle = buildExportBundle();
        const currentProgress = progressRef.current;
        const syncedAt = await saveCloudBackup(socialClient, user.id, bundle);
        if (cloudUserRef.current?.id !== user.id) {
          return;
        }
        const syncedProfile = await syncMyProfile(socialClient, {
          userId: user.id,
          displayName: user.displayName,
          streakDays: currentProgress.streakDays,
          longestStreak: currentProgress.longestStreak,
          lastCheckInDate: currentProgress.lastCheckInDate,
          masteredCount: currentProgress.masteredWordIds.length,
          roleplayCount: currentProgress.completedRoleplayIds.length,
        }).catch(() => null);
        if (cloudUserRef.current?.id !== user.id) {
          return;
        }
        if (syncedProfile) {
          setMySocialProfile(syncedProfile);
        }
        crossAccountSyncPausedRef.current = false;
        writeLastCloudUid(user.id);
        setLastCloudSyncAt(syncedAt);
        setCloudSyncStatus('synced');
        if (!silent) {
          showNotice('Đã đồng bộ toàn bộ tiến độ lên đám mây!');
        }
      } catch (err) {
        if (cloudUserRef.current?.id !== user.id) {
          return;
        }
        const message =
          err instanceof Error ? err.message : 'Không thể đồng bộ dữ liệu lên đám mây.';
        setCloudError(message);
        setCloudSyncStatus('error');
        if (!silent) {
          showNotice('Đồng bộ thất bại — kiểm tra kết nối Supabase');
        }
      }
    },
    [socialClient, buildExportBundle, showNotice],
  );

  const pullStateFromCloud = useCallback(
    async (user: CloudUserInfo, silent: boolean): Promise<boolean> => {
      if (!socialClient || adminCheckFailedRef.current) {
        return false;
      }
      if (autoSyncTimerRef.current !== null) {
        window.clearTimeout(autoSyncTimerRef.current);
        autoSyncTimerRef.current = null;
      }
      setCloudSyncStatus('syncing');
      setCloudError(null);
      try {
        const remote = await loadCloudBackup(socialClient, user.id);
        if (cloudUserRef.current?.id !== user.id) {
          return false;
        }
        if (!remote) {
          setCloudSyncStatus('idle');
          return false;
        }
        skipNextAutoSyncRef.current = true;
        await importAllData(remote.bundle);
        if (cloudUserRef.current?.id !== user.id) {
          return false;
        }
        let sharedBundle = latestSharedBundleRef.current;
        try {
          const freshBundle = await loadSharedBundleDeduplicated(socialClient);
          if (cloudUserRef.current?.id !== user.id) {
            return false;
          }
          latestSharedBundleRef.current = freshBundle;
          sharedBundle = freshBundle;
        } catch {
          sharedBundle = latestSharedBundleRef.current;
        }
        if (sharedBundle) {
          await applySharedBundle(sharedBundle);
          if (cloudUserRef.current?.id !== user.id) {
            return false;
          }
        }
        if (!isAdminRef.current) {
          const currentProgress = progressRef.current;
          const syncedProfile = await syncMyProfile(socialClient, {
            userId: user.id,
            displayName: user.displayName,
            streakDays: currentProgress.streakDays,
            longestStreak: currentProgress.longestStreak,
            lastCheckInDate: currentProgress.lastCheckInDate,
            masteredCount: currentProgress.masteredWordIds.length,
            roleplayCount: currentProgress.completedRoleplayIds.length,
          }).catch(() => null);
          if (cloudUserRef.current?.id !== user.id) {
            return false;
          }
          if (syncedProfile) {
            setMySocialProfile(syncedProfile);
          }
        }
        crossAccountSyncPausedRef.current = false;
        writeLastCloudUid(user.id);
        setLastCloudSyncAt(remote.updatedAt);
        setCloudSyncStatus('synced');
        if (!silent) {
          showNotice('Đã tải tiến độ mới nhất từ đám mây về máy này!');
        }
        return true;
      } catch (err) {
        if (cloudUserRef.current?.id !== user.id) {
          return false;
        }
        const message =
          err instanceof Error ? err.message : 'Không thể tải dữ liệu từ đám mây.';
        setCloudError(message);
        setCloudSyncStatus('error');
        return false;
      }
    },
    [socialClient, importAllData, loadSharedBundleDeduplicated, applySharedBundle, showNotice],
  );

  useEffect(() => {
    if (!socialClient) {
      return;
    }
    const { data } = socialClient.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        if (signOutHandlingRef.current) {
          return;
        }
        if (autoSyncTimerRef.current !== null) {
          window.clearTimeout(autoSyncTimerRef.current);
          autoSyncTimerRef.current = null;
        }
        const wasAdmin = isAdminRef.current;
        cloudUserRef.current = null;
        isAdminRef.current = false;
        adminCheckFailedRef.current = false;
        crossAccountSyncPausedRef.current = false;
        cloudHydratingRef.current = false;
        skipNextAutoSyncRef.current = false;
        removeLastCloudUid();
        setCloudUser(null);
        setMySocialProfile(null);
        setIsAdmin(false);
        setAdminPreviewLearnerMode(false);
        setActiveTabState((prev) =>
          prev === 'accounts' || (wasAdmin && ADMIN_WORKSPACE_TABS.has(prev))
            ? 'dashboard'
            : prev,
        );
        setCloudSyncStatus('idle');
        setLastCloudSyncAt(null);
        setCloudError(null);
        void resetLocalLearningStateToCleanSeed().then(() => refreshSharedContent(true));
      }
    });
    return () => {
      data.subscription.unsubscribe();
    };
  }, [socialClient, resetLocalLearningStateToCleanSeed, refreshSharedContent]);

  useEffect(() => {
    if (!socialClient || isLoading) {
      if (!socialClient) {
        cloudUserRef.current = null;
        isAdminRef.current = false;
        adminCheckFailedRef.current = false;
        crossAccountSyncPausedRef.current = false;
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
      if (cancelled) {
        return;
      }
      if (!user) {
        if (pendingCheckInRef.current) {
          setCheckInModal(pendingCheckInRef.current);
          pendingCheckInRef.current = null;
        }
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
      if (autoSyncTimerRef.current !== null) {
        window.clearTimeout(autoSyncTimerRef.current);
        autoSyncTimerRef.current = null;
      }
      cloudHydratingRef.current = true;
      try {
        const { info, isAdmin: isAdminAccount, adminCheckFailed } = await hydrateUserIdentity(
          user.id,
          user.email ?? '',
          displayName,
          preferredTag,
        );
        if (cancelled) {
          return;
        }
        if (isAdminAccount) {
          pendingCheckInRef.current = null;
          setCheckInModal(null);
          return;
        }
        if (adminCheckFailed) {
          return;
        }
        if (pendingCheckInRef.current) {
          setCheckInModal(pendingCheckInRef.current);
          pendingCheckInRef.current = null;
        }
        const previousUid = readLastCloudUid();
        const pulled = await pullStateFromCloud(info, true);
        if (!pulled && !cancelled) {
          if (previousUid && previousUid !== user.id) {
            crossAccountSyncPausedRef.current = true;
            showNotice(
              'Tài khoản này chưa có bản sao lưu trên mây — tạm dừng tự đồng bộ để tránh ghi đè dữ liệu từ tài khoản trước.',
            );
            return;
          }
          await pushStateToCloud(info, true);
        }
      } finally {
        cloudHydratingRef.current = false;
      }
    }

    void restoreSession();
    return () => {
      cancelled = true;
    };
  }, [socialClient, isLoading, hydrateUserIdentity, pullStateFromCloud, pushStateToCloud, showNotice]);

  useEffect(() => {
    if (
      !cloudUser ||
      !socialClient ||
      isLoading ||
      isAdmin ||
      adminCheckFailedRef.current ||
      crossAccountSyncPausedRef.current ||
      cloudHydratingRef.current
    ) {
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
      if (
        isAdminRef.current ||
        adminCheckFailedRef.current ||
        crossAccountSyncPausedRef.current ||
        cloudHydratingRef.current
      ) {
        autoSyncTimerRef.current = null;
        return;
      }
      void pushStateToCloud(cloudUser, true);
      autoSyncTimerRef.current = null;
    }, 2500);

    return () => {
      if (autoSyncTimerRef.current !== null) {
        window.clearTimeout(autoSyncTimerRef.current);
        autoSyncTimerRef.current = null;
      }
    };
  }, [cloudUser, socialClient, isLoading, isAdmin, vocabularies, dialogues, roleplays, exams, progress, pushStateToCloud]);

  const openAuthModal = useCallback(() => {
    setCloudError(null);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const signInCloud = useCallback(
    async (
      email: string,
      password: string,
    ): Promise<{ isAdmin: boolean; adminCheckFailed?: boolean }> => {
      if (!socialClient) {
        throw new Error('Chưa cấu hình Supabase URL và Anon Key.');
      }
      setCloudError(null);
      skipNextAutoSyncRef.current = false;
      crossAccountSyncPausedRef.current = false;
      const previousUid = readLastCloudUid();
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
      if (autoSyncTimerRef.current !== null) {
        window.clearTimeout(autoSyncTimerRef.current);
        autoSyncTimerRef.current = null;
      }
      cloudHydratingRef.current = true;
      try {
        const { info, isAdmin: isAdminAccount, adminCheckFailed } = await hydrateUserIdentity(
          user.id,
          user.email ?? email,
          displayName,
          preferredTag,
        );
        if (isAdminAccount) {
          await resetLocalLearningStateToCleanSeed();
          await refreshSharedContent(true);
          return { isAdmin: true };
        }
        if (adminCheckFailed) {
          return { isAdmin: false, adminCheckFailed: true };
        }
        const pulled = await pullStateFromCloud(info, false);
        if (!pulled) {
          await refreshSharedContent(true);
          if (previousUid && previousUid !== user.id) {
            crossAccountSyncPausedRef.current = true;
            showNotice(
              'Tài khoản mới chưa có bản sao lưu trên mây — không tự ghi đè dữ liệu từ tài khoản trước. Hãy bấm "Lưu lên mây ngay" nếu muốn lưu tiến độ hiện tại.',
            );
            return { isAdmin: false };
          }
          await pushStateToCloud(info, false);
        }
        return { isAdmin: false };
      } finally {
        cloudHydratingRef.current = false;
      }
    },
    [
      socialClient,
      hydrateUserIdentity,
      resetLocalLearningStateToCleanSeed,
      refreshSharedContent,
      pullStateFromCloud,
      pushStateToCloud,
      showNotice,
    ],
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
      skipNextAutoSyncRef.current = false;
      crossAccountSyncPausedRef.current = false;
      const previousUid = readLastCloudUid();
      const { user, needsEmailConfirmation } = await signUpSocial(
        socialClient,
        email,
        password,
        displayName,
        tagName,
      );
      if (user && !needsEmailConfirmation) {
        const safeName = displayName.trim() || (user.email ?? 'Học viên').split('@')[0];
        const { info, isAdmin: isAdminAccount, adminCheckFailed } = await hydrateUserIdentity(
          user.id,
          user.email ?? email,
          safeName,
          tagName,
        );
        if (!isAdminAccount && !adminCheckFailed) {
          if (previousUid && previousUid !== user.id) {
            crossAccountSyncPausedRef.current = true;
            showNotice(
              'Đã tạo tài khoản mới — không tự đẩy dữ liệu từ tài khoản trước lên đám mây.',
            );
          } else {
            await pushStateToCloud(info, false);
          }
        }
      }
      return { needsEmailConfirm: needsEmailConfirmation };
    },
    [socialClient, hydrateUserIdentity, pushStateToCloud, showNotice],
  );

  const signOutCloud = useCallback(async (): Promise<void> => {
    if (autoSyncTimerRef.current !== null) {
      window.clearTimeout(autoSyncTimerRef.current);
      autoSyncTimerRef.current = null;
    }
    signOutHandlingRef.current = true;
    try {
      if (
        !isAdminRef.current &&
        cloudUserRef.current &&
        !crossAccountSyncPausedRef.current &&
        !adminCheckFailedRef.current
      ) {
        try {
          await pushStateToCloud(cloudUserRef.current, true);
        } catch {
          undefined;
        }
      }
      if (socialClient) {
        await signOutSocial(socialClient);
      }
    } catch {
      undefined;
    } finally {
      try {
        const wasAdmin = isAdminRef.current;
        cloudUserRef.current = null;
        isAdminRef.current = false;
        adminCheckFailedRef.current = false;
        crossAccountSyncPausedRef.current = false;
        cloudHydratingRef.current = false;
        skipNextAutoSyncRef.current = false;
        removeLastCloudUid();
        setCloudUser(null);
        setMySocialProfile(null);
        setIsAdmin(false);
        setAdminPreviewLearnerMode(false);
        setActiveTabState((prev) =>
          prev === 'accounts' || (wasAdmin && ADMIN_WORKSPACE_TABS.has(prev))
            ? 'dashboard'
            : prev,
        );
        setCloudSyncStatus('idle');
        setLastCloudSyncAt(null);
        setCloudError(null);
        await resetLocalLearningStateToCleanSeed();
        if (socialClient) {
          await refreshSharedContent(true);
        }
      } finally {
        signOutHandlingRef.current = false;
      }
    }
    showNotice('Đã đăng xuất tài khoản đồng bộ');
  }, [
    socialClient,
    pushStateToCloud,
    resetLocalLearningStateToCleanSeed,
    refreshSharedContent,
    showNotice,
  ]);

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
        adminPreviewLearnerMode,
        setAdminPreviewLearnerMode,
        enterAdminWorkspace,
        sharedSyncStatus,
        lastSharedSyncAt,
        publishedContentIds,
        refreshSharedContent,
        updateMyProfileIdentity,
        syncCurrentUserIdentityLocal,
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
