export type ModuleId =
  | "flashcards"
  | "quiz"
  | "callflow"
  | "roleplay"
  | "compliance"
  | "deadair"
  | "nato"
  | "math";

export type AppRoute =
  | "dashboard"
  | ModuleId
  | "questions"
  | "mistakes"
  | "settings";

export type TextSizeOption = "normal" | "large" | "xlarge";

export interface FlashcardItem {
  id: string;
  term: string;
  plainDefinition: string;
  exampleOnCall: string;
  watchOut: string;
}

export type QuizCategory =
  | "Vocabulary"
  | "Balance Math"
  | "Compliance"
  | "Call Flow"
  | "BPO Acronyms";

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CallFlowStep {
  id: string;
  order: number;
  title: string;
  shortDesc: string;
  qaChecklist: string[];
  samplePhrase: string;
}

export type RoleplayDifficulty = "Calm" | "Frustrated" | "Very Upset";

export interface RoleplayScenario {
  id: string;
  title: string;
  shortHint: string;
  context: string;
  goalForAgent: string;
  persona: {
    name: string;
    lastFour: string;
    zip: string;
    dob: string;
    relationshipNote: string;
  };
}

export interface ChatMessage {
  id: string;
  role: "agent" | "customer" | "system";
  text: string;
  timestamp: string;
}

export interface QaScorecard {
  greeting: number;
  empathy: number;
  verification: number;
  deadAirOrHold: number;
  accuracy: number;
  recapAndClosing: number;
  strengths: string[];
  improvements: string[];
  tryThisPhraseNextTime: string;
  criticalErrors: Array<{ title: string; reason: string }>;
  overallSummary: string;
}

export interface SavedRoleplaySession {
  id: string;
  dateIso: string;
  scenarioTitle: string;
  difficulty: RoleplayDifficulty;
  scorecard: QaScorecard;
  transcript: ChatMessage[];
}

export interface ComplianceScenario {
  id: string;
  topic: string;
  situation: string;
  options: Array<{
    label: string;
    isCorrect: boolean;
    feedback: string;
  }>;
  goldenRule: string;
}

export interface PhraseItem {
  id: string;
  category: "Greeting" | "Empathy" | "Hold" | "Return from Hold" | "Confirming" | "Closing";
  phrase: string;
  whenToUse: string;
}

export interface ReadBackDrillItem {
  id: string;
  type: "Amount" | "Date (Month First)" | "Phone Number" | "Email";
  displayValue: string;
  spokenReadBack: string;
  tip: string;
}

export interface DayOneQuestion {
  id: string;
  question: string;
  whyItMatters: string;
}

export interface MistakeEntry {
  id: string;
  date: string;
  moduleName: string;
  whatHappened: string;
  correctStep: string;
}

export interface AppProgressState {
  streakCount: number;
  lastActiveDate: string | null;
  completedModules: Record<ModuleId, boolean>;
  flashcardWeights: Record<string, number>; // 1 = mastered/normal, 3 = review again
  flashcardsReviewedIds: string[];
  quizBestScores: Partial<Record<QuizCategory, { score: number; total: number }>>;
  roleplayHistory: SavedRoleplaySession[];
  dayOneChecked: Record<string, boolean>;
  dayOneNotes: Record<string, string>;
  mistakesLog: MistakeEntry[];
  settings: {
    darkMode: boolean;
    textSize: TextSizeOption;
  };
}
