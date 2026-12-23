import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createSeedDialogues } from '../data/seedDialogues';
import { createSeedVocabulary } from '../data/seedVocabulary';
import {
  applyXpReward,
  createInitialProgress,
  evaluateBadges,
  processDailyCheckIn,
} from '../services/gamificationService';
import { calculateNextReview, createInitialSrsState } from '../services/srsService';
import {
  clearAllStorage,
  DEFAULT_SETTINGS,
  loadAllDialogues,
  loadAllVocabularies,
  loadProgress,
  loadSettings,
  removeDialogue,
  removeVocabulary,
  saveAllDialogues,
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
  DialogueScenario,
  ExportBundle,
  QuizMode,
  SrsRating,
  UserProgress,
  VocabWord,
} from '../types';

export interface XpToastState {
  amount: number;
  label: string;
  id: number;
}

export type NewVocabInput = Omit<VocabWord, 'id' | 'srs' | 'createdAt'> & {
  id?: string;
};

export interface AppContextValue {
  isLoading: boolean;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedScenarioId: string | null;
  setSelectedScenarioId: (scenarioId: string | null) => void;
  vocabularies: VocabWord[];
  dialogues: DialogueScenario[];
  progress: UserProgress;
  settings: AppSettings;
  checkInModal: CheckInResult | null;
  dismissCheckInModal: () => void;
  xpToast: XpToastState | null;
  awardXp: (amount: number, label: string) => void;
  addVocabulary: (input: NewVocabInput) => Promise<VocabWord>;
  addVocabulariesBatch: (inputs: NewVocabInput[]) => Promise<VocabWord[]>;
  updateVocabulary: (word: VocabWord) => Promise<void>;
  deleteVocabulary: (id: string) => Promise<void>;
  reviewVocabulary: (wordId: string, rating: SrsRating) => Promise<void>;
  addDialogue: (scenario: Omit<DialogueScenario, 'id' | 'createdAt'>) => Promise<DialogueScenario>;
  updateDialogue: (scenario: DialogueScenario) => Promise<void>;
  deleteDialogue: (id: string) => Promise<void>;
  completeDialogue: (scenarioId: string) => void;
  recordQuizResult: (mode: QuizMode, score: number, total: number) => number;
  updateSettings: (partial: Partial<AppSettings>) => void;
  exportAllData: () => ExportBundle;
  importAllData: (bundle: ExportBundle) => Promise<void>;
  resetAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [vocabularies, setVocabularies] = useState<VocabWord[]>([]);
  const [dialogues, setDialogues] = useState<DialogueScenario[]>([]);
  const [progress, setProgress] = useState<UserProgress>(() => createInitialProgress());
  const [settings, setSettings] = useState<AppSettings>(() => ({ ...DEFAULT_SETTINGS }));
  const [checkInModal, setCheckInModal] = useState<CheckInResult | null>(null);
  const [xpToast, setXpToast] = useState<XpToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const vocabCountRef = useRef<number>(0);

  useEffect(() => {
    vocabCountRef.current = vocabularies.length;
  }, [vocabularies.length]);

  const showXpToast = useCallback((amount: number, label: string) => {
    if (amount <= 0) {
      return;
    }
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setXpToast({ amount, label, id: Date.now() });
    toastTimerRef.current = window.setTimeout(() => {
      setXpToast(null);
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

      if (loadedVocab.length === 0) {
        loadedVocab = createSeedVocabulary();
        await saveAllVocabularies(loadedVocab);
      }

      if (loadedDialogues.length === 0) {
        loadedDialogues = createSeedDialogues();
        await saveAllDialogues(loadedDialogues);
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

  const dismissCheckInModal = useCallback(() => {
    setCheckInModal(null);
  }, []);

  const awardXp = useCallback(
    (amount: number, label: string) => {
      commitProgress((prev) => applyXpReward(prev, amount));
      showXpToast(amount, label);
    },
    [commitProgress, showXpToast]
  );

  const addVocabulary = useCallback(
    async (input: NewVocabInput): Promise<VocabWord> => {
      const id = input.id ?? `w-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const newWord: VocabWord = {
        ...input,
        id,
        audioPath: input.audioPath || `words/${id}.mp3`,
        srs: createInitialSrsState(),
        createdAt: new Date().toISOString(),
      };
      await upsertVocabulary(newWord);
      setVocabularies((prev) => [newWord, ...prev]);
      vocabCountRef.current += 1;
      commitProgress((prev) => applyXpReward(prev, 5));
      showXpToast(5, 'Thêm từ vựng mới');
      return newWord;
    },
    [commitProgress, showXpToast]
  );

  const addVocabulariesBatch = useCallback(
    async (inputs: NewVocabInput[]): Promise<VocabWord[]> => {
      if (inputs.length === 0) {
        return [];
      }
      const now = new Date().toISOString();
      const created: VocabWord[] = inputs.map((input, idx) => {
        const id =
          input.id ?? `w-import-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`;
        return {
          ...input,
          id,
          audioPath: input.audioPath || `words/${id}.mp3`,
          srs: createInitialSrsState(),
          createdAt: now,
        };
      });

      const merged = [...created, ...vocabularies];
      await saveAllVocabularies(merged);
      setVocabularies(merged);
      vocabCountRef.current = merged.length;

      const xpAmount = Math.min(50, created.length * 5);
      commitProgress((prev) => applyXpReward(prev, xpAmount));
      showXpToast(xpAmount, `Đã thêm ${created.length} từ mới`);
      return created;
    },
    [vocabularies, commitProgress, showXpToast]
  );

  const updateVocabulary = useCallback(async (word: VocabWord): Promise<void> => {
    await upsertVocabulary(word);
    setVocabularies((prev) => prev.map((item) => (item.id === word.id ? word : item)));
  }, []);

  const deleteVocabulary = useCallback(async (id: string): Promise<void> => {
    await removeVocabulary(id);
    setVocabularies((prev) => prev.filter((item) => item.id !== id));
  }, []);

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

      const xpMap: Record<SrsRating, number> = {
        again: 3,
        hard: 6,
        good: 10,
        easy: 12,
      };
      const earned = xpMap[rating];
      const isMastered = nextSrs.repetitions >= 3 && nextSrs.intervalDays >= 7;

      commitProgress((prev) => {
        const masteredWordIds =
          isMastered && !prev.masteredWordIds.includes(wordId)
            ? [...prev.masteredWordIds, wordId]
            : prev.masteredWordIds;
        return applyXpReward({ ...prev, masteredWordIds }, earned);
      });
      showXpToast(earned, 'Ôn tập Flashcard SRS');
    },
    [vocabularies, commitProgress, showXpToast]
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

  const updateDialogue = useCallback(async (scenario: DialogueScenario): Promise<void> => {
    await upsertDialogue(scenario);
    setDialogues((prev) => prev.map((item) => (item.id === scenario.id ? scenario : item)));
  }, []);

  const deleteDialogue = useCallback(async (id: string): Promise<void> => {
    await removeDialogue(id);
    setDialogues((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const completeDialogue = useCallback(
    (scenarioId: string) => {
      const alreadyCompleted = progress.completedDialogueIds.includes(scenarioId);
      const xpReward = alreadyCompleted ? 15 : 40;
      commitProgress((prev) => {
        const completedDialogueIds = prev.completedDialogueIds.includes(scenarioId)
          ? prev.completedDialogueIds
          : [...prev.completedDialogueIds, scenarioId];
        return applyXpReward({ ...prev, completedDialogueIds }, xpReward);
      });
      showXpToast(
        xpReward,
        alreadyCompleted ? 'Ôn lại hội thoại thành công' : 'Hoàn thành bài hội thoại!'
      );
    },
    [progress.completedDialogueIds, commitProgress, showXpToast]
  );

  const recordQuizResult = useCallback(
    (mode: QuizMode, score: number, total: number): number => {
      const accuracy = total > 0 ? score / total : 0;
      const bonus = accuracy === 1 && total >= 3 ? 25 : 0;
      const xpEarned = score * 10 + bonus;

      commitProgress((prev) => {
        const record = {
          id: `quiz-${Date.now()}`,
          mode,
          score,
          total,
          xpEarned,
          completedAt: new Date().toISOString(),
        };
        const nextHistory = [record, ...prev.quizHistory].slice(0, 50);
        return applyXpReward({ ...prev, quizHistory: nextHistory }, xpEarned);
      });

      showXpToast(xpEarned, `Hoàn thành Quiz (${score}/${total})`);
      return xpEarned;
    },
    [commitProgress, showXpToast]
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
      version: 1,
      exportedAt: new Date().toISOString(),
      vocabularies,
      dialogues,
      progress,
      settings: {
        geminiModel: settings.geminiModel,
        audioBasePath: settings.audioBasePath,
        speechRate: settings.speechRate,
        autoPlayAudio: settings.autoPlayAudio,
        showPinyinByDefault: settings.showPinyinByDefault,
        dailyXpGoal: settings.dailyXpGoal,
      },
    };
  }, [settings, vocabularies, dialogues, progress]);

  const importAllData = useCallback(async (bundle: ExportBundle): Promise<void> => {
    if (!Array.isArray(bundle.vocabularies) || !Array.isArray(bundle.dialogues)) {
      throw new Error('File sao lưu không đúng định dạng HanziQuest.');
    }

    await saveAllVocabularies(bundle.vocabularies);
    await saveAllDialogues(bundle.dialogues);
    setVocabularies(bundle.vocabularies);
    setDialogues(bundle.dialogues);
    vocabCountRef.current = bundle.vocabularies.length;

    if (bundle.progress) {
      const mergedProgress: UserProgress = {
        ...createInitialProgress(),
        ...bundle.progress,
      };
      mergedProgress.badges = evaluateBadges(mergedProgress, bundle.vocabularies.length);
      saveProgress(mergedProgress);
      setProgress(mergedProgress);
    }

    if (bundle.settings) {
      setSettings((prev) => {
        const next = { ...prev, ...bundle.settings };
        saveSettings(next);
        return next;
      });
    }
  }, []);

  const resetAllData = useCallback(async (): Promise<void> => {
    await clearAllStorage();
    const freshVocab = createSeedVocabulary();
    const freshDialogues = createSeedDialogues();
    const freshProgress = createInitialProgress();
    const { updatedProgress } = processDailyCheckIn(freshProgress);
    updatedProgress.badges = evaluateBadges(updatedProgress, freshVocab.length);

    await saveAllVocabularies(freshVocab);
    await saveAllDialogues(freshDialogues);
    saveProgress(updatedProgress);
    saveSettings({ ...DEFAULT_SETTINGS });

    vocabCountRef.current = freshVocab.length;
    setVocabularies(freshVocab);
    setDialogues(freshDialogues);
    setProgress(updatedProgress);
    setSettings({ ...DEFAULT_SETTINGS });
    setSelectedScenarioId(freshDialogues[0]?.id ?? null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isLoading,
        activeTab,
        setActiveTab,
        selectedScenarioId,
        setSelectedScenarioId,
        vocabularies,
        dialogues,
        progress,
        settings,
        checkInModal,
        dismissCheckInModal,
        xpToast,
        awardXp,
        addVocabulary,
        addVocabulariesBatch,
        updateVocabulary,
        deleteVocabulary,
        reviewVocabulary,
        addDialogue,
        updateDialogue,
        deleteDialogue,
        completeDialogue,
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
