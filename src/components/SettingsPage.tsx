import React, { useState } from "react";
import { ArrowLeft, Moon, Sun, Trash2 } from "lucide-react";
import { AppProgressState, TextSizeOption } from "../types";

interface SettingsPageProps {
  progress: AppProgressState;
  onToggleDarkMode: () => void;
  onChangeTextSize: (size: TextSizeOption) => void;
  onResetProgress: () => void;
  onBack: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  progress,
  onToggleDarkMode,
  onChangeTextSize,
  onResetProgress,
  onBack,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0F2544] dark:hover:text-white min-h-[44px] px-2 -ml-2 rounded-lg focus-visible:outline-2 focus-visible:outline-teal-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Dashboard</span>
        </button>
      </div>

      <div>
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Preferences
        </p>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          Settings
        </h1>
      </div>

      {/* Appearance */}
      <section className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
              Dark Mode
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Helpful for night-shift (US Eastern/Pacific hours) study sessions.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={progress.settings.darkMode}
            onClick={onToggleDarkMode}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm min-h-[44px] border transition-colors ${
              progress.settings.darkMode
                ? "bg-teal-600 text-white border-teal-600"
                : "bg-slate-50 text-slate-800 border-slate-300"
            }`}
          >
            {progress.settings.darkMode ? (
              <>
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>On</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Off</span>
              </>
            )}
          </button>
        </div>

        <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div>
            <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
              Text Size
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Increase text scale for comfortable reading on phone or desktop.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "normal", label: "Normal (16px)" },
                { id: "large", label: "Large (18px)" },
                { id: "xlarge", label: "Extra Large (20px)" },
              ] as Array<{ id: TextSizeOption; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeTextSize(opt.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border min-h-[44px] transition-colors ${
                  progress.settings.textSize === opt.id
                    ? "bg-[#0F2544] dark:bg-teal-600 text-white border-[#0F2544] dark:border-teal-600"
                    : "bg-slate-50 dark:bg-[#0F182A] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reset Progress */}
      <section className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
            Reset Local Progress
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Clears your daily streak, completed module badges, quiz best scores,
            saved role-play scorecards, Day-1 notes, and Mistakes Log from this
            device.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-semibold text-sm min-h-[44px] hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Reset All Progress</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
            <span className="text-sm font-semibold text-rose-900 dark:text-rose-100">
              Are you sure? This cannot be undone.
            </span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold min-h-[40px]"
            >
              Yes, Reset Everything
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131D31] text-sm font-semibold min-h-[40px]"
            >
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
