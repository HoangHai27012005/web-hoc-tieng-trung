import type { AppSettings, DialogueScenario, UserProgress, VocabWord } from '../types';
import { createInitialProgress } from './gamificationService';

const DB_NAME = 'hanzi_quest_db';
const DB_VERSION = 1;
const VOCAB_STORE = 'vocabularies';
const DIALOGUE_STORE = 'dialogues';

const LS_PROGRESS_KEY = 'hanzi_quest_progress';
const LS_SETTINGS_KEY = 'hanzi_quest_settings';
const LS_VOCAB_FALLBACK_KEY = 'hanzi_quest_vocab_fallback';
const LS_DIALOGUE_FALLBACK_KEY = 'hanzi_quest_dialogue_fallback';

export const DEFAULT_SETTINGS: AppSettings = {
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash',
  audioBasePath: './audio',
  speechRate: 1,
  autoPlayAudio: false,
  showPinyinByDefault: true,
  dailyXpGoal: 100,
};

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && 'indexedDB' in window && window.indexedDB !== null;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(VOCAB_STORE)) {
        db.createObjectStore(VOCAB_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(DIALOGUE_STORE)) {
        db.createObjectStore(DIALOGUE_STORE, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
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

function writeLocalFallback<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    return;
  }
}

async function getAllFromStore<T>(storeName: string, fallbackKey: string): Promise<T[]> {
  try {
    const db = await openDatabase();
    return await new Promise<T[]>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) ?? []);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    return readLocalFallback<T>(fallbackKey);
  }
}

async function replaceAllInStore<T>(storeName: string, fallbackKey: string, items: T[]): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.clear();
      for (const item of items) {
        store.put(item);
      }
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    writeLocalFallback<T>(fallbackKey, items);
  }
}

async function upsertInStore<T extends { id: string }>(
  storeName: string,
  fallbackKey: string,
  item: T
): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.put(item);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    const current = readLocalFallback<T>(fallbackKey);
    const index = current.findIndex((entry) => entry.id === item.id);
    if (index >= 0) {
      current[index] = item;
    } else {
      current.push(item);
    }
    writeLocalFallback<T>(fallbackKey, current);
  }
}

async function removeFromStore<T extends { id: string }>(
  storeName: string,
  fallbackKey: string,
  id: string
): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    const current = readLocalFallback<T>(fallbackKey).filter((entry) => entry.id !== id);
    writeLocalFallback<T>(fallbackKey, current);
  }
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

export function loadProgress(): UserProgress {
  const initial = createInitialProgress();
  try {
    const raw = window.localStorage.getItem(LS_PROGRESS_KEY);
    if (!raw) {
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...initial,
      ...parsed,
      checkInHistory: Array.isArray(parsed.checkInHistory) ? parsed.checkInHistory : initial.checkInHistory,
      completedDialogueIds: Array.isArray(parsed.completedDialogueIds)
        ? parsed.completedDialogueIds
        : initial.completedDialogueIds,
      masteredWordIds: Array.isArray(parsed.masteredWordIds)
        ? parsed.masteredWordIds
        : initial.masteredWordIds,
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : initial.quizHistory,
      badges: Array.isArray(parsed.badges) ? parsed.badges : initial.badges,
    };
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

export function loadSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(LS_SETTINGS_KEY);
    if (!raw) {
      return { ...DEFAULT_SETTINGS };
    }
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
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
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([VOCAB_STORE, DIALOGUE_STORE], 'readwrite');
      tx.objectStore(VOCAB_STORE).clear();
      tx.objectStore(DIALOGUE_STORE).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    window.localStorage.removeItem(LS_VOCAB_FALLBACK_KEY);
    window.localStorage.removeItem(LS_DIALOGUE_FALLBACK_KEY);
  }
  window.localStorage.removeItem(LS_PROGRESS_KEY);
  window.localStorage.removeItem(LS_SETTINGS_KEY);
  window.localStorage.removeItem(LS_VOCAB_FALLBACK_KEY);
  window.localStorage.removeItem(LS_DIALOGUE_FALLBACK_KEY);
}
