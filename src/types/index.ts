export type HskLevel = 'HSK1' | 'HSK2' | 'HSK3' | 'HSK4' | 'HSK5' | 'HSK6' | 'Custom';

export type ConversationMode = 'roleplay' | 'dialogues' | 'speaking';

export type ActiveTab =
  | 'dashboard'
  | 'roadmap'
  | 'conversation'
  | 'rules'
  | 'flashcards'
  | 'writing'
  | 'exam'
  | 'quiz'
  | 'listening'
  | 'friends'
  | 'import'
  | 'manager'
  | 'accounts'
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
  isAdminPublished?: boolean;
  adminContentId?: string;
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
  isAdminPublished?: boolean;
  createdAt: string;
}

export interface RoleplayChoice {
  id: string;
  hanzi: string;
  pinyin: string;
  translation: string;
  quality: 'best' | 'acceptable' | 'awkward' | 'trap';
  feedback: string;
}

export interface RoleplayTurn {
  id: string;
  partnerHanzi: string;
  partnerPinyin: string;
  partnerTranslation: string;
  partnerAudioPath?: string;
  userGoalVi: string;
  choices: RoleplayChoice[];
  cultureTip?: string;
}

export interface RoleplayScenario {
  id: string;
  title: string;
  subtitle: string;
  setting: string;
  userRole: string;
  partnerRole: string;
  partnerName: string;
  difficulty: HskLevel;
  icon: string;
  accentColor: string;
  turns: RoleplayTurn[];
  isCustom?: boolean;
  isAdminPublished?: boolean;
  createdAt: string;
}

export interface QuizRecord {
  id: string;
  mode: QuizMode;
  score: number;
  total: number;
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
  completedDialogueIds: string[];
  completedRoleplayIds: string[];
  completedRoleplayDates: string[];
  completedRoadmapDayIds: string[];
  completedCheckpointIds: string[];
  lightModeDates: string[];
  masteredWordIds: string[];
  missedWordIds: string[];
  quizHistory: QuizRecord[];
  badges: string[];
}

export interface ExamGoalSetting {
  targetLevel: HskLevel;
  examDate: string;
}

export type VoiceGenderPreference = 'auto' | 'female' | 'male';

export type AppTheme = 'light' | 'dark' | 'reading';

export type AiProvider = 'gemini' | 'openai' | 'glm' | 'openai_compatible';

export interface AppSettings {
  aiProvider: AiProvider;
  geminiApiKey: string;
  geminiModel: string;
  openaiApiKey: string;
  openaiModel: string;
  glmApiKey: string;
  glmModel: string;
  customAiBaseUrl: string;
  customAiApiKey: string;
  customAiModel: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  audioBasePath: string;
  speechRate: number;
  voiceGender: VoiceGenderPreference;
  preferredVoiceName: string;
  autoPlayAudio: boolean;
  showPinyinByDefault: boolean;
  theme: AppTheme;
  examGoal?: ExamGoalSetting | null;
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

export type ExamTrack = 'written' | 'speaking';

export type ExamSectionType =
  | 'listening'
  | 'reading'
  | 'writing'
  | 'speaking'
  | 'grammar'
  | 'cloze';

export interface MockExamQuestion {
  id: string;
  section: ExamSectionType;
  prompt: string;
  passageHanzi?: string;
  passagePinyin?: string;
  audioText?: string;
  audioPath?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  writingType?: 'choice' | 'text';
  sampleAnswer?: string;
  speakingCueVi?: string;
}

export interface MockExam {
  id: string;
  title: string;
  description: string;
  difficulty: HskLevel;
  track?: ExamTrack;
  durationMinutes: number;
  passPercent: number;
  questions: MockExamQuestion[];
  isCustom?: boolean;
  isAdminPublished?: boolean;
  createdAt: string;
}

export interface ExportBundle {
  version: number;
  exportedAt: string;
  vocabularies: VocabWord[];
  dialogues: DialogueScenario[];
  roleplays?: RoleplayScenario[];
  exams?: MockExam[];
  progress: UserProgress;
  settings: Omit<
    AppSettings,
    'geminiApiKey' | 'openaiApiKey' | 'glmApiKey' | 'customAiApiKey' | 'supabaseUrl' | 'supabaseAnonKey'
  >;
}

export interface CloudSyncPayload {
  version: 4;
  exportedAt: string;
  progress: UserProgress;
  settings: Omit<
    AppSettings,
    'geminiApiKey' | 'openaiApiKey' | 'glmApiKey' | 'customAiApiKey' | 'supabaseUrl' | 'supabaseAnonKey'
  >;
  srsByWordId: Record<string, SrsState>;
  srsByHanzi?: Record<string, SrsState>;
  customVocabularies: VocabWord[];
  customDialogues: DialogueScenario[];
  customRoleplays: RoleplayScenario[];
  customExams: MockExam[];
}

export type StoredCloudBackup = ExportBundle | CloudSyncPayload;

export interface NavigationContextPayload {
  flashcardQueue?: 'due' | 'weak' | 'all';
  focusWordId?: string;
  quizMode?: 'weak' | 'mixed';
  timestamp: number;
}

export interface CheckInResult {
  isNewDay: boolean;
  streakDays: number;
  previousStreak: number;
}

export type RoadmapLevelId = 'HSK1' | 'HSK2' | 'HSK3' | 'HSK4' | 'HSK5' | 'HSK6';

export interface RoadmapWordItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  partOfSpeech: string;
  hskLevel: RoadmapLevelId;
  category: string;
  audioPath?: string;
  exampleSentence: string;
  examplePinyin: string;
  exampleMeaning: string;
  contextNotes: string;
}

export interface RoadmapGrammarExample {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface RoadmapQuickQuizItem {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanationVi: string;
}

export interface RoadmapGrammarPoint {
  id: string;
  pattern: string;
  title: string;
  explanationVi: string;
  examples: RoadmapGrammarExample[];
  examTrapVi: string;
  quickQuiz: RoadmapQuickQuizItem[];
}

export interface RoadmapPracticeLink {
  label: string;
  description: string;
  targetTab: 'conversation' | 'writing' | 'flashcards' | 'exam' | 'listening';
  conversationMode?: ConversationMode;
  dialogueId?: string;
}

export interface RoadmapDay {
  id: string;
  dayNumber: number;
  title: string;
  theme: string;
  estimatedMinutes: number;
  words: RoadmapWordItem[];
  grammarPoints: RoadmapGrammarPoint[];
  recommendedPractice: RoadmapPracticeLink;
}

export interface RoadmapCheckpointQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanationVi: string;
}

export interface RoadmapMilestone {
  id: string;
  order: number;
  title: string;
  summary: string;
  days: RoadmapDay[];
  checkpoint: {
    id: string;
    title: string;
    passPercent: number;
    questions: RoadmapCheckpointQuestion[];
  };
}

export interface RoadmapTrack {
  level: RoadmapLevelId;
  title: string;
  subtitle: string;
  hsk30TargetVocab: string;
  accentColor: string;
  isSyncedFromAdmin?: boolean;
  syncedVocabCount?: number;
  milestones: RoadmapMilestone[];
}

export interface RoadmapAiExpansion {
  extraExamples: RoadmapGrammarExample[];
  extraQuiz: RoadmapQuickQuizItem[];
  examTipVi: string;
}

export type SharedContentType = 'vocab' | 'dialogue' | 'roleplay' | 'exam';

export interface SharedContentBundle {
  vocabularies: VocabWord[];
  dialogues: DialogueScenario[];
  roleplays: RoleplayScenario[];
  exams: MockExam[];
  publishedIds: string[];
  latestUpdatedAt: string | null;
  isComplete: boolean;
}

export interface AdminManagedUser {
  id: string;
  email: string;
  displayName: string;
  tagName: string | null;
  friendCode: string | null;
  isAdmin: boolean;
  isBanned: boolean;
  bannedUntil: string | null;
  emailConfirmed: boolean;
  createdAt: string;
  lastSignInAt: string | null;
  lastSyncAt: string | null;
  streakDays: number;
  longestStreak: number;
  masteredCount: number;
  roleplayCount: number;
}

export interface AdminUsersStats {
  totalUsers: number;
  adminCount: number;
  bannedCount: number;
  activeLast7DaysCount: number;
}
