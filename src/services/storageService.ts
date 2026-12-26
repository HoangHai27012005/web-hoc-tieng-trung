import type {
  AiProvider,
  AppSettings,
  AppTheme,
  DialogueScenario,
  ExamGoalSetting,
  HskLevel,
  MockExam,
  RoleplayScenario,
  SrsState,
  UserProgress,
  VocabWord,
  VoiceGenderPreference,
} from '../types';
import { createInitialProgress } from './gamificationService';

const DB_NAME = 'hanzi_quest_db';
const DB_VERSION = 3;
const VOCAB_STORE = 'vocabularies';
const DIALOGUE_STORE = 'dialogues';
const ROLEPLAY_STORE = 'roleplays';
const EXAM_STORE = 'exams';

const LS_PROGRESS_KEY = 'hanzi_quest_progress';
const LS_SETTINGS_KEY = 'hanzi_quest_settings';
const LS_VOCAB_FALLBACK_KEY = 'hanzi_quest_vocab_fallback';
const LS_DIALOGUE_FALLBACK_KEY = 'hanzi_quest_dialogue_fallback';
const LS_ROLEPLAY_FALLBACK_KEY = 'hanzi_quest_roleplay_fallback';
const LS_EXAM_FALLBACK_KEY = 'hanzi_quest_exam_fallback';

export const DEFAULT_SETTINGS: AppSettings = {
  aiProvider: 'gemini',
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash-lite',
  openaiApiKey: '',
  openaiModel: 'gpt-4o-mini',
  glmApiKey: '',
  glmModel: 'glm-4-flash',
  customAiBaseUrl: '',
  customAiApiKey: '',
  customAiModel: '',
  supabaseUrl: '',
  supabaseAnonKey: '',
  audioBasePath: './audio',
  speechRate: 1,
  voiceGender: 'auto',
  preferredVoiceName: '',
  autoPlayAudio: false,
  showPinyinByDefault: true,
  theme: 'light',
  examGoal: null,
};

const HSK_LEVEL_RANK: Record<HskLevel, number> = {
  HSK1: 1,
  HSK2: 2,
  HSK3: 3,
  HSK4: 4,
  HSK5: 5,
  HSK6: 6,
  Custom: 7,
};

export function getHskLevelRank(level: HskLevel | string | undefined): number {
  if (level && level in HSK_LEVEL_RANK) {
    return HSK_LEVEL_RANK[level as HskLevel];
  }
  return HSK_LEVEL_RANK.Custom;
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

function pickHigherSrs(a: SrsState, b: SrsState): SrsState {
  if (b.repetitions !== a.repetitions) {
    return b.repetitions > a.repetitions ? b : a;
  }
  if (b.intervalDays !== a.intervalDays) {
    return b.intervalDays > a.intervalDays ? b : a;
  }
  const aReviewed = a.lastReviewedAt ? Date.parse(a.lastReviewedAt) : 0;
  const bReviewed = b.lastReviewedAt ? Date.parse(b.lastReviewedAt) : 0;
  if (bReviewed !== aReviewed) {
    return bReviewed > aReviewed ? b : a;
  }
  return a;
}

function mergeVocabWords(existing: VocabWord, incoming: VocabWord): VocabWord {
  const existingRank = getHskLevelRank(existing.hskLevel);
  const incomingRank = getHskLevelRank(incoming.hskLevel);
  let primary: VocabWord;
  if (incomingRank !== existingRank) {
    primary = incomingRank < existingRank ? incoming : existing;
  } else {
    const existingTime = Date.parse(existing.createdAt) || Number.MAX_SAFE_INTEGER;
    const incomingTime = Date.parse(incoming.createdAt) || Number.MAX_SAFE_INTEGER;
    primary = incomingTime < existingTime ? incoming : existing;
  }
  const secondary = primary === existing ? incoming : existing;

  return {
    ...primary,
    hanzi: primary.hanzi.trim(),
    pinyin: primary.pinyin.trim() ? primary.pinyin : secondary.pinyin,
    meaning: primary.meaning.trim() ? primary.meaning : secondary.meaning,
    partOfSpeech: pickNonEmpty(primary.partOfSpeech, secondary.partOfSpeech),
    audioPath: pickNonEmpty(primary.audioPath, secondary.audioPath),
    exampleSentence: pickNonEmpty(primary.exampleSentence, secondary.exampleSentence),
    examplePinyin: pickNonEmpty(primary.examplePinyin, secondary.examplePinyin),
    exampleMeaning: pickNonEmpty(primary.exampleMeaning, secondary.exampleMeaning),
    contextNotes: pickNonEmpty(primary.contextNotes, secondary.contextNotes),
    isAdminPublished: Boolean(primary.isAdminPublished || secondary.isAdminPublished),
    adminContentId: primary.adminContentId ?? secondary.adminContentId,
    srs: pickHigherSrs(existing.srs, incoming.srs),
  };
}

export function deduplicateVocabularies(items: VocabWord[]): VocabWord[] {
  const byHanzi = new Map<string, VocabWord>();
  const order: string[] = [];

  for (const item of items) {
    const key = item.hanzi.trim();
    if (!key) {
      continue;
    }
    const existing = byHanzi.get(key);
    if (!existing) {
      byHanzi.set(key, { ...item, hanzi: key });
      order.push(key);
    } else {
      byHanzi.set(key, mergeVocabWords(existing, item));
    }
  }

  return order.map((key) => byHanzi.get(key)!);
}

export function deduplicateById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  const result: T[] = [];

  for (const item of items) {
    if (!item.id || seen.has(item.id)) {
      continue;
    }
    seen.add(item.id);
    result.push(item);
  }

  return result;
}

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && 'indexedDB' in window && window.indexedDB !== null;
}

let cachedDbPromise: Promise<IDBDatabase> | null = null;

function openDatabase(): Promise<IDBDatabase> {
  if (!isIndexedDbAvailable()) {
    return Promise.reject(new Error('IndexedDB unavailable'));
  }
  if (cachedDbPromise) {
    return cachedDbPromise;
  }

  cachedDbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(VOCAB_STORE)) {
        db.createObjectStore(VOCAB_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(DIALOGUE_STORE)) {
        db.createObjectStore(DIALOGUE_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(ROLEPLAY_STORE)) {
        db.createObjectStore(ROLEPLAY_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(EXAM_STORE)) {
        db.createObjectStore(EXAM_STORE, { keyPath: 'id' });
      }
    };

    request.onblocked = () => {
      cachedDbPromise = null;
      reject(new Error('IndexedDB is blocked by another open tab'));
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        cachedDbPromise = null;
      };
      resolve(db);
    };
    request.onerror = () => {
      cachedDbPromise = null;
      reject(request.error ?? new Error('Failed to open IndexedDB'));
    };
  });

  return cachedDbPromise;
}

function readLocalFallback<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

const MAX_LOCAL_FALLBACK_BYTES = 2_500_000;

function writeLocalFallback<T>(key: string, items: T[]): void {
  try {
    if (key === LS_VOCAB_FALLBACK_KEY && items.length > 1500) {
      return;
    }
    const serialized = JSON.stringify(items);
    if (serialized.length > MAX_LOCAL_FALLBACK_BYTES) {
      return;
    }
    window.localStorage.setItem(key, serialized);
  } catch {
    try {
      window.localStorage.removeItem(key);
    } catch {
      return;
    }
  }
}

async function getAllFromStore<T>(storeName: string, fallbackKey: string): Promise<T[]> {
  if (!isIndexedDbAvailable()) {
    return readLocalFallback<T>(fallbackKey);
  }
  const db = await openDatabase();
  return new Promise<T[]>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as T[]) ?? []);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB read failed'));
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB read aborted'));
  });
}

async function replaceAllInStore<T>(storeName: string, fallbackKey: string, items: T[]): Promise<void> {
  if (!isIndexedDbAvailable()) {
    writeLocalFallback<T>(fallbackKey, items);
    return;
  }
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.clear();
    for (const item of items) {
      store.put(item);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('IndexedDB replace failed'));
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB replace aborted'));
  });
}

async function upsertInStore<T extends { id: string }>(
  storeName: string,
  fallbackKey: string,
  item: T
): Promise<void> {
  if (!isIndexedDbAvailable()) {
    const current = readLocalFallback<T>(fallbackKey);
    const index = current.findIndex((entry) => entry.id === item.id);
    if (index >= 0) {
      current[index] = item;
    } else {
      current.push(item);
    }
    writeLocalFallback<T>(fallbackKey, current);
    return;
  }
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('IndexedDB upsert failed'));
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB upsert aborted'));
  });
}

async function removeFromStore<T extends { id: string }>(
  storeName: string,
  fallbackKey: string,
  id: string
): Promise<void> {
  if (!isIndexedDbAvailable()) {
    const current = readLocalFallback<T>(fallbackKey).filter((entry) => entry.id !== id);
    writeLocalFallback<T>(fallbackKey, current);
    return;
  }
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('IndexedDB delete failed'));
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB delete aborted'));
  });
}

export async function loadAllVocabularies(): Promise<VocabWord[]> {
  return getAllFromStore<VocabWord>(VOCAB_STORE, LS_VOCAB_FALLBACK_KEY);
}

export async function saveAllVocabularies(items: VocabWord[]): Promise<void> {
  return replaceAllInStore<VocabWord>(VOCAB_STORE, LS_VOCAB_FALLBACK_KEY, items);
}

export async function upsertVocabulary(item: VocabWord): Promise<void> {
  return upsertInStore<VocabWord>(VOCAB_STORE, LS_VOCAB_FALLBACK_KEY, item);
}

export async function removeVocabulary(id: string): Promise<void> {
  return removeFromStore<VocabWord>(VOCAB_STORE, LS_VOCAB_FALLBACK_KEY, id);
}

export async function loadAllDialogues(): Promise<DialogueScenario[]> {
  return getAllFromStore<DialogueScenario>(DIALOGUE_STORE, LS_DIALOGUE_FALLBACK_KEY);
}

export async function saveAllDialogues(items: DialogueScenario[]): Promise<void> {
  return replaceAllInStore<DialogueScenario>(DIALOGUE_STORE, LS_DIALOGUE_FALLBACK_KEY, items);
}

export async function upsertDialogue(item: DialogueScenario): Promise<void> {
  return upsertInStore<DialogueScenario>(DIALOGUE_STORE, LS_DIALOGUE_FALLBACK_KEY, item);
}

export async function removeDialogue(id: string): Promise<void> {
  return removeFromStore<DialogueScenario>(DIALOGUE_STORE, LS_DIALOGUE_FALLBACK_KEY, id);
}

export async function loadAllRoleplays(): Promise<RoleplayScenario[]> {
  return getAllFromStore<RoleplayScenario>(ROLEPLAY_STORE, LS_ROLEPLAY_FALLBACK_KEY);
}

export async function saveAllRoleplays(items: RoleplayScenario[]): Promise<void> {
  return replaceAllInStore<RoleplayScenario>(ROLEPLAY_STORE, LS_ROLEPLAY_FALLBACK_KEY, items);
}

export async function upsertRoleplay(item: RoleplayScenario): Promise<void> {
  return upsertInStore<RoleplayScenario>(ROLEPLAY_STORE, LS_ROLEPLAY_FALLBACK_KEY, item);
}

export async function removeRoleplay(id: string): Promise<void> {
  return removeFromStore<RoleplayScenario>(ROLEPLAY_STORE, LS_ROLEPLAY_FALLBACK_KEY, id);
}

export async function loadAllExams(): Promise<MockExam[]> {
  return getAllFromStore<MockExam>(EXAM_STORE, LS_EXAM_FALLBACK_KEY);
}

export async function saveAllExams(items: MockExam[]): Promise<void> {
  return replaceAllInStore<MockExam>(EXAM_STORE, LS_EXAM_FALLBACK_KEY, items);
}

export async function upsertExam(item: MockExam): Promise<void> {
  return upsertInStore<MockExam>(EXAM_STORE, LS_EXAM_FALLBACK_KEY, item);
}

export async function removeExam(id: string): Promise<void> {
  return removeFromStore<MockExam>(EXAM_STORE, LS_EXAM_FALLBACK_KEY, id);
}

export function normalizeProgress(raw: Partial<UserProgress> | null | undefined): UserProgress {
  const initial = createInitialProgress();
  if (!raw || typeof raw !== 'object') {
    return initial;
  }

  return {
    streakDays: typeof raw.streakDays === 'number' ? raw.streakDays : initial.streakDays,
    longestStreak: typeof raw.longestStreak === 'number' ? raw.longestStreak : initial.longestStreak,
    lastCheckInDate: typeof raw.lastCheckInDate === 'string' ? raw.lastCheckInDate : null,
    checkInHistory: Array.isArray(raw.checkInHistory) ? raw.checkInHistory : initial.checkInHistory,
    completedDialogueIds: Array.isArray(raw.completedDialogueIds)
      ? raw.completedDialogueIds
      : initial.completedDialogueIds,
    completedRoleplayIds: Array.isArray(raw.completedRoleplayIds)
      ? raw.completedRoleplayIds
      : initial.completedRoleplayIds,
    completedRoleplayDates: Array.isArray(raw.completedRoleplayDates)
      ? raw.completedRoleplayDates
      : initial.completedRoleplayDates,
    completedRoadmapDayIds: Array.isArray(raw.completedRoadmapDayIds)
      ? Array.from(
          new Set(raw.completedRoadmapDayIds.filter((v): v is string => typeof v === 'string')),
        )
      : initial.completedRoadmapDayIds,
    completedCheckpointIds: Array.isArray(raw.completedCheckpointIds)
      ? Array.from(
          new Set(raw.completedCheckpointIds.filter((v): v is string => typeof v === 'string')),
        )
      : initial.completedCheckpointIds,
    lightModeDates: Array.isArray(raw.lightModeDates)
      ? Array.from(new Set(raw.lightModeDates.filter((v): v is string => typeof v === 'string')))
      : initial.lightModeDates,
    masteredWordIds: Array.isArray(raw.masteredWordIds)
      ? raw.masteredWordIds
      : initial.masteredWordIds,
    missedWordIds: Array.isArray(raw.missedWordIds)
      ? Array.from(new Set(raw.missedWordIds.filter((v): v is string => typeof v === 'string')))
      : initial.missedWordIds,
    quizHistory: Array.isArray(raw.quizHistory)
      ? raw.quizHistory.map((item) => ({
          id: item.id,
          mode: item.mode,
          score: item.score,
          total: item.total,
          completedAt: item.completedAt,
        }))
      : initial.quizHistory,
    badges: Array.isArray(raw.badges) ? raw.badges : initial.badges,
  };
}

export function loadProgress(): UserProgress {
  const initial = createInitialProgress();
  try {
    const raw = window.localStorage.getItem(LS_PROGRESS_KEY);
    if (!raw) {
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return normalizeProgress(parsed);
  } catch {
    return initial;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(LS_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    return;
  }
}

const VALID_GOAL_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'Custom'];

function normalizeExamGoal(raw: unknown): ExamGoalSetting | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  const targetLevel = typeof obj.targetLevel === 'string' ? (obj.targetLevel as HskLevel) : null;
  const examDate = typeof obj.examDate === 'string' ? obj.examDate.trim() : '';
  if (!targetLevel || !VALID_GOAL_LEVELS.includes(targetLevel) || !examDate) {
    return null;
  }
  return { targetLevel, examDate };
}

function normalizeVoiceGender(raw: unknown): VoiceGenderPreference {
  if (raw === 'female' || raw === 'male' || raw === 'auto') {
    return raw;
  }
  return 'auto';
}

function normalizeTheme(raw: unknown): AppTheme {
  if (raw === 'dark' || raw === 'reading' || raw === 'light') {
    return raw;
  }
  return 'light';
}

export function applyDocumentTheme(theme: AppTheme): void {
  if (typeof document === 'undefined') {
    return;
  }
  const safeTheme = normalizeTheme(theme);
  document.documentElement.dataset.theme = safeTheme;
  document.documentElement.style.colorScheme = safeTheme === 'dark' ? 'dark' : 'light';
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    const color =
      safeTheme === 'dark' ? '#0f172a' : safeTheme === 'reading' ? '#f3ece0' : '#10b981';
    themeColorMeta.setAttribute('content', color);
  }
}

function normalizeAiProvider(raw: unknown): AiProvider {
  if (raw === 'openai' || raw === 'glm' || raw === 'openai_compatible' || raw === 'gemini') {
    return raw;
  }
  return 'gemini';
}

export function loadSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(LS_SETTINGS_KEY);
    if (!raw) {
      return { ...DEFAULT_SETTINGS };
    }
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    const rawGeminiModel =
      typeof parsed.geminiModel === 'string' && parsed.geminiModel.trim()
        ? parsed.geminiModel.trim()
        : DEFAULT_SETTINGS.geminiModel;
    return {
      aiProvider: normalizeAiProvider(parsed.aiProvider),
      geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : DEFAULT_SETTINGS.geminiApiKey,
      geminiModel: rawGeminiModel,
      openaiApiKey: typeof parsed.openaiApiKey === 'string' ? parsed.openaiApiKey : DEFAULT_SETTINGS.openaiApiKey,
      openaiModel:
        typeof parsed.openaiModel === 'string' && parsed.openaiModel.trim()
          ? parsed.openaiModel.trim()
          : DEFAULT_SETTINGS.openaiModel,
      glmApiKey: typeof parsed.glmApiKey === 'string' ? parsed.glmApiKey : DEFAULT_SETTINGS.glmApiKey,
      glmModel:
        typeof parsed.glmModel === 'string' && parsed.glmModel.trim()
          ? parsed.glmModel.trim()
          : DEFAULT_SETTINGS.glmModel,
      customAiBaseUrl:
        typeof parsed.customAiBaseUrl === 'string'
          ? parsed.customAiBaseUrl
          : DEFAULT_SETTINGS.customAiBaseUrl,
      customAiApiKey:
        typeof parsed.customAiApiKey === 'string'
          ? parsed.customAiApiKey
          : DEFAULT_SETTINGS.customAiApiKey,
      customAiModel:
        typeof parsed.customAiModel === 'string'
          ? parsed.customAiModel
          : DEFAULT_SETTINGS.customAiModel,
      supabaseUrl: typeof parsed.supabaseUrl === 'string' ? parsed.supabaseUrl : DEFAULT_SETTINGS.supabaseUrl,
      supabaseAnonKey:
        typeof parsed.supabaseAnonKey === 'string' ? parsed.supabaseAnonKey : DEFAULT_SETTINGS.supabaseAnonKey,
      audioBasePath: typeof parsed.audioBasePath === 'string' ? parsed.audioBasePath : DEFAULT_SETTINGS.audioBasePath,
      speechRate: typeof parsed.speechRate === 'number' ? parsed.speechRate : DEFAULT_SETTINGS.speechRate,
      voiceGender: normalizeVoiceGender(parsed.voiceGender),
      preferredVoiceName:
        typeof parsed.preferredVoiceName === 'string'
          ? parsed.preferredVoiceName
          : DEFAULT_SETTINGS.preferredVoiceName,
      autoPlayAudio: typeof parsed.autoPlayAudio === 'boolean' ? parsed.autoPlayAudio : DEFAULT_SETTINGS.autoPlayAudio,
      showPinyinByDefault:
        typeof parsed.showPinyinByDefault === 'boolean'
          ? parsed.showPinyinByDefault
          : DEFAULT_SETTINGS.showPinyinByDefault,
      theme: normalizeTheme(parsed.theme),
      examGoal: normalizeExamGoal(parsed.examGoal),
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    window.localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    return;
  }
}

export async function clearAllStorage(): Promise<void> {
  if (isIndexedDbAvailable()) {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction([VOCAB_STORE, DIALOGUE_STORE, ROLEPLAY_STORE, EXAM_STORE], 'readwrite');
        tx.objectStore(VOCAB_STORE).clear();
        tx.objectStore(DIALOGUE_STORE).clear();
        tx.objectStore(ROLEPLAY_STORE).clear();
        tx.objectStore(EXAM_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    } catch {
      void 0;
    }
  }
  window.localStorage.removeItem(LS_PROGRESS_KEY);
  window.localStorage.removeItem(LS_SETTINGS_KEY);
  window.localStorage.removeItem(LS_VOCAB_FALLBACK_KEY);
  window.localStorage.removeItem(LS_DIALOGUE_FALLBACK_KEY);
  window.localStorage.removeItem(LS_ROLEPLAY_FALLBACK_KEY);
  window.localStorage.removeItem(LS_EXAM_FALLBACK_KEY);
}
