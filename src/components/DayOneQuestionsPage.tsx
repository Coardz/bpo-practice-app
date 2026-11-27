import React from "react";
import { ArrowLeft, CheckSquare, Square } from "lucide-react";
import { DAY_ONE_QUESTIONS } from "../data/trainingData";
import { AppProgressState } from "../types";

interface DayOneQuestionsPageProps {
  progress: AppProgressState;
  onToggleQuestion: (id: string) => void;
  onUpdateNote: (id: string, note: string) => void;
  onBack: () => void;
}

export const DayOneQuestionsPage: React.FC<DayOneQuestionsPageProps> = ({
  progress,
  onToggleQuestion,
  onUpdateNote,
  onBack,
}) => {
  const checkedCount = DAY_ONE_QUESTIONS.filter(
    (q) => progress.dayOneChecked[q.id]
  ).length;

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
          Floor Prep Checklist · {checkedCount} / {DAY_ONE_QUESTIONS.length} asked
        </p>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          Day-1 Questions for Your Trainer
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Every account has its own exact rules. Bring this list to your first
          nesting briefing and save your trainer&apos;s answers right here.
        </p>
      </div>

      <div className="space-y-4">
        {DAY_ONE_QUESTIONS.map((item) => {
          const isChecked = Boolean(progress.dayOneChecked[item.id]);
          const note = progress.dayOneNotes[item.id] ?? "";
          return (
            <div
              key={item.id}
              className="print-break-inside-avoid bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
            >
              <button
                type="button"
                onClick={() => onToggleQuestion(item.id)}
                aria-pressed={isChecked}
                className="w-full text-left flex items-start gap-3 min-h-[44px] focus-visible:outline-2 focus-visible:outline-teal-600 rounded"
              >
                {isChecked ? (
                  <CheckSquare
                    className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="w-5 h-5 text-slate-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-1">
                  <div
                    className={`text-base font-bold ${
                      isChecked
                        ? "line-through text-slate-500 dark:text-slate-400"
                        : "text-[#0F2544] dark:text-white"
                    }`}
                  >
                    {item.question}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Why it matters: {item.whyItMatters}
                  </p>
                </div>
              </button>

              <textarea
                rows={2}
                value={note}
                onChange={(e) => onUpdateNote(item.id, e.target.value)}
                placeholder="Write your trainer's exact rule or tool shortcut here (do not enter real customer data)..."
                aria-label={`Notes for: ${item.question}`}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F182A] text-sm text-slate-900 dark:text-white focus-visible:outline-2 focus-visible:outline-teal-600"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
