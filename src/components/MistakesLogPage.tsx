import React, { useState } from "react";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { AppProgressState, MistakeEntry } from "../types";

interface MistakesLogPageProps {
  progress: AppProgressState;
  onAddMistake: (entry: MistakeEntry) => void;
  onDeleteMistake: (id: string) => void;
  onBack: () => void;
}

export const MistakesLogPage: React.FC<MistakesLogPageProps> = ({
  progress,
  onAddMistake,
  onDeleteMistake,
  onBack,
}) => {
  const [moduleName, setModuleName] = useState("AI Role-Play Simulator");
  const [whatHappened, setWhatHappened] = useState("");
  const [correctStep, setCorrectStep] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatHappened.trim() || !correctStep.trim()) return;

    onAddMistake({
      id: `err-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      moduleName,
      whatHappened: whatHappened.trim(),
      correctStep: correctStep.trim(),
    });
    setWhatHappened("");
    setCorrectStep("");
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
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

      <div className="space-y-2">
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Self-Coaching Log · {progress.mistakesLog.length} saved
        </p>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          My Mistakes Log
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Every mistake you catch in practice is one less QA mark on a live
          call. Log what happened and write down the exact right step.
        </p>
      </div>

      {/* Add Mistake Form */}
      <form
        onSubmit={handleSubmit}
        className="no-print bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="mistake-module"
            className="block text-sm font-semibold text-[#0F2544] dark:text-white"
          >
            Module / Drill
          </label>
          <select
            id="mistake-module"
            value={moduleName}
            onChange={(e) => setModuleName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F182A] text-sm text-slate-900 dark:text-white min-h-[44px]"
          >
            <option value="AI Role-Play Simulator">AI Role-Play Simulator</option>
            <option value="Quiz Mode">Quiz Mode</option>
            <option value="Call Flow Trainer">Call Flow Trainer</option>
            <option value="Compliance Quick Calls">Compliance Quick Calls</option>
            <option value="Dead Air & Hold">Dead Air &amp; Hold</option>
            <option value="NATO & Read-Back">NATO &amp; Read-Back</option>
            <option value="Balance Math">Balance Math</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="mistake-what"
            className="block text-sm font-semibold text-[#0F2544] dark:text-white"
          >
            What happened? (No real customer data)
          </label>
          <input
            id="mistake-what"
            type="text"
            value={whatHappened}
            onChange={(e) => setWhatHappened(e.target.value)}
            placeholder="e.g., I gave the balance before verifying DOB and ZIP."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F182A] text-sm text-slate-900 dark:text-white min-h-[44px]"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="mistake-fix"
            className="block text-sm font-semibold text-[#0F2544] dark:text-white"
          >
            Correct step next time
          </label>
          <input
            id="mistake-fix"
            type="text"
            value={correctStep}
            onChange={(e) => setCorrectStep(e.target.value)}
            placeholder="e.g., Always say 'May I verify your full name, DOB, and ZIP first?'"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F182A] text-sm text-slate-900 dark:text-white min-h-[44px]"
          />
        </div>

        <button
          type="submit"
          disabled={!whatHappened.trim() || !correctStep.trim()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold text-sm min-h-[44px]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Save to Mistakes Log</span>
        </button>
      </form>

      {/* Saved Entries */}
      <div className="space-y-3">
        {progress.mistakesLog.length === 0 ? (
          <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center text-sm text-slate-600 dark:text-slate-400">
            No mistakes logged yet. Whenever a quiz or role-play surprises you,
            add a quick reminder above.
          </div>
        ) : (
          progress.mistakesLog.map((entry) => (
            <article
              key={entry.id}
              className="print-break-inside-avoid bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {entry.date} · {entry.moduleName}
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#0F2544] dark:text-white">
                  Mistake: {entry.whatHappened}
                </p>
                <p className="text-sm sm:text-base text-teal-800 dark:text-teal-300">
                  Right step: {entry.correctStep}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDeleteMistake(entry.id)}
                aria-label={`Delete mistake from ${entry.date}`}
                className="no-print p-2 rounded-lg text-slate-400 hover:text-rose-600 min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
