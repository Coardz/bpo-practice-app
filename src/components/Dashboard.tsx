import React from "react";
import {
  CheckCircle2,
  Flame,
  ArrowRight,
  ClipboardList,
  AlertTriangle,
} from "lucide-react";
import { MODULE_CATALOG } from "../data/trainingData";
import { AppProgressState, AppRoute } from "../types";

interface DashboardProps {
  progress: AppProgressState;
  onNavigate: (route: AppRoute) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onNavigate,
}) => {
  const completedCount = MODULE_CATALOG.filter(
    (m) => progress.completedModules[m.id]
  ).length;
  const totalModules = MODULE_CATALOG.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);

  return (
    <div className="space-y-8">
      {/* Hero / Readiness Summary */}
      <section className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-300 tracking-wide">
              Sample Credit Bank · Fictional Account Prep
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2544] dark:text-white tracking-tight text-balance">
              Calm, step-by-step practice before your first live calls
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Take your time, build confidence one drill at a time, and remember:
              every caller here is fictional so you can make mistakes safely.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-4 shrink-0">
            {/* Daily Streak */}
            <div className="flex-1 sm:flex-initial min-w-[140px] bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Daily Streak
                </div>
                <div className="text-xl font-bold text-[#0F2544] dark:text-white tabular-nums">
                  {progress.streakCount}{" "}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {progress.streakCount === 1 ? "day" : "days"}
                  </span>
                </div>
              </div>
            </div>

            {/* Completed Count */}
            <div className="flex-1 sm:flex-initial min-w-[155px] bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col justify-center">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Modules Finished
              </div>
              <div className="text-xl font-bold text-[#0F2544] dark:text-white tabular-nums">
                {completedCount} / {totalModules}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Nesting Readiness Progress
            </span>
            <span className="font-mono font-semibold text-teal-700 dark:text-teal-300 tabular-nums">
              {progressPercent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Overall training completion"
            className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-teal-600 dark:bg-teal-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 8 Practice Modules Grid */}
      <section aria-labelledby="modules-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="modules-heading"
              className="text-xl font-bold text-[#0F2544] dark:text-white"
            >
              Training Modules
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Start with Flashcards and Quiz Mode, then test yourself on the AI
              Role-Play Simulator.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULE_CATALOG.map((mod) => {
            const isDone = Boolean(progress.completedModules[mod.id]);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group text-left bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 hover:border-teal-600 dark:hover:border-teal-400 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors min-h-[176px] focus-visible:outline-2 focus-visible:outline-teal-600"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      Module {mod.number} · {mod.duration}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Done
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F2544] dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                    {mod.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-sm font-semibold text-[#0F2544] dark:text-teal-300">
                  <span>{isDone ? "Practice again" : "Open module"}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Companion Tools */}
      <section aria-labelledby="companion-heading" className="space-y-4">
        <h2
          id="companion-heading"
          className="text-lg font-bold text-[#0F2544] dark:text-white"
        >
          Daily Floor Prep Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate("questions")}
            className="text-left bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 hover:border-teal-600 dark:hover:border-teal-400 rounded-2xl p-5 flex items-start justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0F2544] dark:text-white">
                  Day-1 Questions for Your Trainer
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Checklist of essential account-specific rules to confirm with
                  your nesting coach, with saved notes.
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate("mistakes")}
            className="text-left bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 hover:border-teal-600 dark:hover:border-teal-400 rounded-2xl p-5 flex items-start justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0F2544] dark:text-white">
                  My Mistakes Log ({progress.mistakesLog.length})
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Write down any slip-ups during drills and save the exact right
                  step to review before shift.
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
