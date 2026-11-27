import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { COMPLIANCE_SCENARIOS } from "../data/trainingData";
import { AppProgressState } from "../types";

interface ModuleComplianceProps {
  progress: AppProgressState;
  onComplete: () => void;
  onBack: () => void;
}

export const ModuleCompliance: React.FC<ModuleComplianceProps> = ({
  progress,
  onComplete,
  onBack,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelect = (scenarioId: string, optionIdx: number) => {
    const next = { ...answers, [scenarioId]: optionIdx };
    setAnswers(next);
    if (Object.keys(next).length === COMPLIANCE_SCENARIOS.length) {
      onComplete();
    }
  };

  const answeredCount = Object.keys(answers).length;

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

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Module 05 · Compliance Quick Calls
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            High-Risk Compliance Situations
          </h1>
        </div>
        {progress.completedModules.compliance && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      <div className="bg-[#0F2544] dark:bg-[#16243D] text-white rounded-2xl p-5 flex items-start gap-3.5">
        <ShieldAlert className="w-6 h-6 text-teal-300 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-sm sm:text-base">
          <div className="font-bold">Core Compliance Principle</div>
          <p className="text-slate-200">
            Follow the official procedure, do not improvise, and escalate when
            required. Answered: {answeredCount} / {COMPLIANCE_SCENARIOS.length}.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {COMPLIANCE_SCENARIOS.map((sc, idx) => {
          const picked = answers[sc.id];
          const hasPicked = picked !== undefined;

          return (
            <article
              key={sc.id}
              className="print-break-inside-avoid bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div>
                <p className="text-xs font-mono text-teal-700 dark:text-teal-300">
                  Scenario {idx + 1} · {sc.topic}
                </p>
                <p className="text-base sm:text-lg font-semibold text-[#0F2544] dark:text-white mt-1 leading-relaxed">
                  {sc.situation}
                </p>
              </div>

              <div className="space-y-2.5">
                {sc.options.map((opt, optIdx) => {
                  const isSelected = picked === optIdx;
                  let style =
                    "border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#0F182A] hover:border-teal-600";

                  if (hasPicked) {
                    if (opt.isCorrect) {
                      style =
                        "border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-950 dark:text-teal-100";
                    } else if (isSelected && !opt.isCorrect) {
                      style =
                        "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100";
                    } else {
                      style = "border-slate-200 dark:border-slate-800 opacity-65";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelect(sc.id, optIdx)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-colors min-h-[48px] flex items-start justify-between gap-3 ${style}`}
                    >
                      <span className="text-sm sm:text-base font-medium">
                        {opt.label}
                      </span>
                      {hasPicked && opt.isCorrect && (
                        <CheckCircle2
                          className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5"
                          aria-label="Correct procedure"
                        />
                      )}
                      {hasPicked && isSelected && !opt.isCorrect && (
                        <XCircle
                          className="w-5 h-5 text-rose-500 shrink-0 mt-0.5"
                          aria-label="Incorrect procedure"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <div
                  role="status"
                  className="bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-1.5 text-sm"
                >
                  <p className="font-semibold text-[#0F2544] dark:text-white">
                    {sc.options[picked].feedback}
                  </p>
                  <p className="text-teal-800 dark:text-teal-300 font-medium">
                    Golden Rule: {sc.goldenRule}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
