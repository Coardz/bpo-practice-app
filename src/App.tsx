/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { MODULE_CATALOG } from "./data/trainingData";
import {
  AppProgressState,
  AppRoute,
  MistakeEntry,
  ModuleId,
  QuizCategory,
  SavedRoleplaySession,
  TextSizeOption,
} from "./types";
import {
  clearProgress,
  loadProgress,
  markModuleDone,
  saveProgress,
  touchDailyStreak,
} from "./utils/storage";
import { LayoutShell } from "./components/LayoutShell";
import { Dashboard } from "./components/Dashboard";
import { ModuleFlashcards } from "./components/ModuleFlashcards";
import { ModuleQuiz } from "./components/ModuleQuiz";
import { ModuleCallFlow } from "./components/ModuleCallFlow";
import { ModuleRoleplay } from "./components/ModuleRoleplay";
import { ModuleCompliance } from "./components/ModuleCompliance";
import { ModuleDeadAir } from "./components/ModuleDeadAir";
import { ModuleNatoReadBack } from "./components/ModuleNatoReadBack";
import { ModuleMath } from "./components/ModuleMath";
import { DayOneQuestionsPage } from "./components/DayOneQuestionsPage";
import { MistakesLogPage } from "./components/MistakesLogPage";
import { SettingsPage } from "./components/SettingsPage";

const MODULE_IDS: ModuleId[] = MODULE_CATALOG.map((m) => m.id);

export default function App() {
  const [route, setRoute] = useState<AppRoute>("dashboard");
  const [progress, setProgress] = useState<AppProgressState>(() =>
    loadProgress()
  );

  // Persist changes safely
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Apply Dark Mode and Text Size on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.settings.darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    root.setAttribute("data-text-size", progress.settings.textSize);
  }, [progress.settings.darkMode, progress.settings.textSize]);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const completeModule = (moduleId: ModuleId) => {
    setProgress((prev) => markModuleDone(prev, moduleId));
  };

  const handleFlashcardsUpdate = (
    weights: Record<string, number>,
    reviewedIds: string[],
    markDone: boolean
  ) => {
    setProgress((prev) => {
      const updated = touchDailyStreak({
        ...prev,
        flashcardWeights: weights,
        flashcardsReviewedIds: reviewedIds,
      });
      return markDone
        ? {
            ...updated,
            completedModules: { ...updated.completedModules, flashcards: true },
          }
        : updated;
    });
  };

  const handleSaveQuizScore = (
    category: QuizCategory,
    score: number,
    total: number
  ) => {
    setProgress((prev) => {
      const currentBest = prev.quizBestScores[category];
      const nextBest =
        !currentBest || score > currentBest.score
          ? { score, total }
          : currentBest;
      const updated = touchDailyStreak({
        ...prev,
        quizBestScores: {
          ...prev.quizBestScores,
          [category]: nextBest,
        },
      });
      return {
        ...updated,
        completedModules: {
          ...updated.completedModules,
          quiz: true,
        },
      };
    });
  };

  const handleSaveRoleplaySession = (session: SavedRoleplaySession) => {
    setProgress((prev) => {
      const updated = touchDailyStreak({
        ...prev,
        roleplayHistory: [session, ...prev.roleplayHistory].slice(0, 20),
      });
      return {
        ...updated,
        completedModules: {
          ...updated.completedModules,
          roleplay: true,
        },
      };
    });
  };

  const handleToggleDayOneQuestion = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      dayOneChecked: {
        ...prev.dayOneChecked,
        [id]: !prev.dayOneChecked[id],
      },
    }));
  };

  const handleUpdateDayOneNote = (id: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      dayOneNotes: {
        ...prev.dayOneNotes,
        [id]: note,
      },
    }));
  };

  const handleAddMistake = (entry: MistakeEntry) => {
    setProgress((prev) =>
      touchDailyStreak({
        ...prev,
        mistakesLog: [entry, ...prev.mistakesLog],
      })
    );
  };

  const handleDeleteMistake = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      mistakesLog: prev.mistakesLog.filter((m) => m.id !== id),
    }));
  };

  const handleToggleDarkMode = () => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        darkMode: !prev.settings.darkMode,
      },
    }));
  };

  const handleChangeTextSize = (size: TextSizeOption) => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        textSize: size,
      },
    }));
  };

  const handleResetProgress = () => {
    const fresh = clearProgress();
    setProgress(fresh);
  };

  const isInsideModule = MODULE_IDS.includes(route as ModuleId);

  return (
    <LayoutShell currentRoute={route} onNavigate={navigate}>
      {/* Compact horizontal module switcher when inside any practice module */}
      {isInsideModule && (
        <div
          aria-label="Switch practice module"
          className="no-print mb-6 overflow-x-auto pb-2"
        >
          <div className="inline-flex items-center gap-1.5 p-1 bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-xl">
            {MODULE_CATALOG.map((m) => {
              const active = route === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => navigate(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 min-h-[36px] transition-colors ${
                    active
                      ? "bg-[#0F2544] dark:bg-teal-600 text-white"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {m.number}. {m.title.replace("Credit Card ", "").replace(" Simulator", "")}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {route === "dashboard" && (
        <Dashboard progress={progress} onNavigate={navigate} />
      )}

      {route === "flashcards" && (
        <ModuleFlashcards
          progress={progress}
          onUpdateWeights={handleFlashcardsUpdate}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "quiz" && (
        <ModuleQuiz
          progress={progress}
          onSaveQuizScore={handleSaveQuizScore}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "callflow" && (
        <ModuleCallFlow
          progress={progress}
          onComplete={() => completeModule("callflow")}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "roleplay" && (
        <ModuleRoleplay
          progress={progress}
          onSaveSession={handleSaveRoleplaySession}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "compliance" && (
        <ModuleCompliance
          progress={progress}
          onComplete={() => completeModule("compliance")}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "deadair" && (
        <ModuleDeadAir
          progress={progress}
          onComplete={() => completeModule("deadair")}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "nato" && (
        <ModuleNatoReadBack
          progress={progress}
          onComplete={() => completeModule("nato")}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "math" && (
        <ModuleMath
          progress={progress}
          onComplete={() => completeModule("math")}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "questions" && (
        <DayOneQuestionsPage
          progress={progress}
          onToggleQuestion={handleToggleDayOneQuestion}
          onUpdateNote={handleUpdateDayOneNote}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "mistakes" && (
        <MistakesLogPage
          progress={progress}
          onAddMistake={handleAddMistake}
          onDeleteMistake={handleDeleteMistake}
          onBack={() => navigate("dashboard")}
        />
      )}

      {route === "settings" && (
        <SettingsPage
          progress={progress}
          onToggleDarkMode={handleToggleDarkMode}
          onChangeTextSize={handleChangeTextSize}
          onResetProgress={handleResetProgress}
          onBack={() => navigate("dashboard")}
        />
      )}
    </LayoutShell>
  );
}
