export type HskLevel = 'HSK1' | 'HSK2' | 'HSK3' | 'HSK4' | 'Custom';

export type ActiveTab =
  | 'dashboard'
  | 'dialogues'
  | 'flashcards'
  | 'quiz'
  | 'listening'
  | 'import'
  | 'manager'
  | 'settings';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface SrsState {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: string;
  lastReviewedAt?: string;
  lapses: number;
}

export interface VocabWord {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  partOfSpeech?: string;
  hskLevel: HskLevel;
  category: string;
  audioPath?: string;
  exampleSentence?: string;
  examplePinyin?: string;
  exampleMeaning?: string;
  contextNotes?: string;
  srs: SrsState;
  createdAt: string;
}

export interface DialogueLine {
  id: string;
  speaker: string;
  speakerRole: string;
  hanzi: string;
  pinyin: string;
  translation: string;
  audioPath?: string;
  focusWordIds: string[];
  contextTip?: string;
}

export interface DialogueScenario {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  difficulty: HskLevel;
  icon: string;
  accentColor: string;
  description: string;
  lines: DialogueLine[];
  vocabularyIds: string[];
  isCustom?: boolean;
  createdAt: string;
}

export interface QuizRecord {
  id: string;
  mode: QuizMode;
  score: number;
  total: number;
  xpEarned: number;
  completedAt: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface UserProgress {
  streakDays: number;
  longestStreak: number;
  lastCheckInDate: string | null;
  checkInHistory: string[];
  xp: number;
  level: number;
  dailyXpEarned: number;
  dailyGoalDate: string;
  completedDialogueIds: string[];
  masteredWordIds: string[];
  quizHistory: QuizRecord[];
  badges: string[];
}

export interface AppSettings {
  geminiApiKey: string;
  geminiModel: string;
  audioBasePath: string;
  speechRate: number;
  autoPlayAudio: boolean;
  showPinyinByDefault: boolean;
  dailyXpGoal: number;
}

export type QuizMode =
  | 'meaning-from-hanzi'
  | 'hanzi-from-meaning'
  | 'pinyin-from-hanzi'
  | 'context-cloze'
  | 'mixed'
  | 'ai-custom';

export interface QuizQuestion {
  id: string;
  type: Exclude<QuizMode, 'mixed' | 'ai-custom'>;
  prompt: string;
  promptHanzi?: string;
  promptPinyin?: string;
  audioPath?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  wordId?: string;
}

export interface ListeningExercise {
  id: string;
  scenarioId: string;
  scenarioTitle: string;
  difficulty: HskLevel;
  lineId: string;
  speaker: string;
  fullHanzi: string;
  maskedHanzi: string;
  missingWord: string;
  missingWordPinyin: string;
  missingWordMeaning: string;
  fullPinyin: string;
  translation: string;
  audioPath?: string;
  wordBank: string[];
}

export interface ExtractedVocabCandidate {
  tempId: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  exampleSentence?: string;
  contextNotes?: string;
  hskLevel: HskLevel;
  category: string;
  selected: boolean;
}

export interface ExportBundle {
  version: number;
  exportedAt: string;
  vocabularies: VocabWord[];
  dialogues: DialogueScenario[];
  progress: UserProgress;
  settings: Omit<AppSettings, 'geminiApiKey'>;
}

export interface CheckInResult {
  isNewDay: boolean;
  streakDays: number;
  xpAwarded: number;
  previousStreak: number;
}
