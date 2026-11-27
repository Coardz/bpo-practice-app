import { AppProgressState, ModuleId } from "../types";

const STORAGE_KEY = "nesting_prep_gym_v1";

export const DEFAULT_PROGRESS: AppProgressState = {
  streakCount: 0,
  lastActiveDate: null,
  completedModules: {
    flashcards: false,
    quiz: false,
    callflow: false,
    roleplay: false,
    compliance: false,
    deadair: false,
    nato: false,
    math: false,
  },
  flashcardWeights: {},
  flashcardsReviewedIds: [],
  quizBestScores: {},
  roleplayHistory: [],
  dayOneChecked: {},
  dayOneNotes: {},
  mistakesLog: [],
  settings: {
    darkMode: false,
    textSize: "normal",
  },
};

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateString(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function loadProgress(): AppProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedModules: {
        ...DEFAULT_PROGRESS.completedModules,
        ...(parsed.completedModules ?? {}),
      },
      settings: {
        ...DEFAULT_PROGRESS.settings,
        ...(parsed.settings ?? {}),
      },
      flashcardWeights: parsed.flashcardWeights ?? {},
      flashcardsReviewedIds: parsed.flashcardsReviewedIds ?? [],
      quizBestScores: parsed.quizBestScores ?? {},
      roleplayHistory: parsed.roleplayHistory ?? [],
      dayOneChecked: parsed.dayOneChecked ?? {},
      dayOneNotes: parsed.dayOneNotes ?? {},
      mistakesLog: parsed.mistakesLog ?? [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: AppProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions safely
  }
}

export function clearProgress(): AppProgressState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore safely
  }
  return DEFAULT_PROGRESS;
}

export function touchDailyStreak(state: AppProgressState): AppProgressState {
  const today = getTodayDateString();
  if (state.lastActiveDate === today) {
    return state;
  }
  const yesterday = getYesterdayDateString();
  const nextStreak =
    state.lastActiveDate === yesterday ? state.streakCount + 1 : 1;
  return {
    ...state,
    streakCount: nextStreak,
    lastActiveDate: today,
  };
}

export function markModuleDone(
  state: AppProgressState,
  moduleId: ModuleId
): AppProgressState {
  const withStreak = touchDailyStreak(state);
  return {
    ...withStreak,
    completedModules: {
      ...withStreak.completedModules,
      [moduleId]: true,
    },
  };
}
