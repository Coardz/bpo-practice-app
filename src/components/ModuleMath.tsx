import React, { useState } from "react";
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { AppProgressState } from "../types";

type MathProblemType =
  | "available-credit"
  | "statement-vs-current"
  | "minimum-shortfall"
  | "pending-payment";

interface GeneratedProblem {
  id: string;
  type: MathProblemType;
  label: string;
  prompt: string;
  answerNumber?: number;
  multipleChoiceOptions?: string[];
  correctChoiceIndex?: number;
  steps: string[];
}

function randStep(min: number, max: number, step = 10): number {
  const count = Math.floor((max - min) / step) + 1;
  return min + Math.floor(Math.random() * count) * step;
}

function generateProblem(type: MathProblemType): GeneratedProblem {
  const id = `prob-${Date.now()}-${Math.random()}`;
  if (type === "available-credit") {
    const limit = randStep(1500, 5000, 500);
    const current = randStep(300, limit - 400, 50);
    const pending = randStep(50, 300, 25);
    const ans = limit - current - pending;
    return {
      id,
      type,
      label: "Available Credit with Pending Charges",
      prompt: `A Sample Credit Bank card has a $${limit.toLocaleString()} credit limit, a $${current.toLocaleString()} current balance, and $${pending} in pending charges. What is the Available Credit?`,
      answerNumber: ans,
      steps: [
        `Start with the Credit Limit: $${limit.toLocaleString()}`,
        `Subtract Current Balance ($${current.toLocaleString()}): $${(
          limit - current
        ).toLocaleString()}`,
        `Subtract Pending Charges ($${pending}): $${ans.toLocaleString()} Available Credit`,
      ],
    };
  }

  if (type === "statement-vs-current") {
    const statement = randStep(250, 1200, 50);
    const newCharges = randStep(60, 340, 20);
    const recentPayment = randStep(50, 200, 50);
    const ans = statement + newCharges - recentPayment;
    return {
      id,
      type,
      label: "Statement vs. Current Balance",
      prompt: `Last statement closed at $${statement}. Since then, the customer posted $${newCharges} in new purchases and made a posted payment of $${recentPayment}. What is the Current Balance today?`,
      answerNumber: ans,
      steps: [
        `Start with last Statement Balance: $${statement}`,
        `Add new posted purchases (+$${newCharges}): $${
          statement + newCharges
        }`,
        `Subtract posted payment (-$${recentPayment}): $${ans} Current Balance`,
      ],
    };
  }

  if (type === "minimum-shortfall") {
    const minDue = randStep(35, 115, 10);
    const paid = randStep(15, minDue - 10, 5);
    const ans = minDue - paid;
    return {
      id,
      type,
      label: "Minimum Payment Shortfall",
      prompt: `The required Minimum Payment due on November 12 is $${minDue}. The customer paid $${paid} yesterday. How much more must they pay by November 12 to avoid being past due?`,
      answerNumber: ans,
      steps: [
        `Minimum Payment required: $${minDue}`,
        `Amount already paid: $${paid}`,
        `Remaining shortfall ($${minDue} - $${paid}): $${ans}`,
      ],
    };
  }

  // pending-payment conceptual problem
  const paidAmt = randStep(150, 600, 50);
  const currentBal = randStep(700, 1400, 50);
  return {
    id,
    type,
    label: "\"I paid but my balance did not change\"",
    prompt: `A caller paid $${paidAmt} online 2 hours ago, but their Current Balance still shows $${currentBal}. What is the clearest, accurate explanation?`,
    multipleChoiceOptions: [
      "The payment is still pending/processing and usually takes 1–2 business days to post and reduce the Current Balance.",
      "The bank rejected the payment automatically because it was over $100.",
      "Payments only reduce the balance once a year on the anniversary date.",
    ],
    correctChoiceIndex: 0,
    steps: [
      `Acknowledge the $${paidAmt} payment was submitted and check if it shows as "Pending".`,
      `Explain calmly that online/ACH payments normally take 1–2 business days (depending on cutoff time) to move from Pending to Posted.`,
      `Note that Available Credit may update sooner or after posting depending on account rules—never promise instant posting if tools show Pending.`,
    ],
  };
}

interface ModuleMathProps {
  progress: AppProgressState;
  onComplete: () => void;
  onBack: () => void;
}

export const ModuleMath: React.FC<ModuleMathProps> = ({
  progress,
  onComplete,
  onBack,
}) => {
  const [problemType, setProblemType] =
    useState<MathProblemType>("available-credit");
  const [problem, setProblem] = useState<GeneratedProblem>(() =>
    generateProblem("available-credit")
  );
  const [inputVal, setInputVal] = useState("");
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [solvedCount, setSolvedCount] = useState(0);

  const loadNew = (nextType: MathProblemType) => {
    setProblemType(nextType);
    setProblem(generateProblem(nextType));
    setInputVal("");
    setSelectedChoice(null);
    setStatus("idle");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (problem.answerNumber !== undefined) {
      const cleaned = Number(inputVal.replace(/[$,\s]/g, ""));
      if (!Number.isNaN(cleaned) && cleaned === problem.answerNumber) {
        setStatus("correct");
        const nextSolved = solvedCount + 1;
        setSolvedCount(nextSolved);
        if (nextSolved >= 3) onComplete();
      } else {
        setStatus("wrong");
      }
    } else if (selectedChoice !== null) {
      if (selectedChoice === problem.correctChoiceIndex) {
        setStatus("correct");
        const nextSolved = solvedCount + 1;
        setSolvedCount(nextSolved);
        if (nextSolved >= 3) onComplete();
      } else {
        setStatus("wrong");
      }
    }
  };

  const problemTypes: Array<{ id: MathProblemType; label: string }> = [
    { id: "available-credit", label: "Available Credit" },
    { id: "statement-vs-current", label: "Statement vs Current" },
    { id: "minimum-shortfall", label: "Minimum Shortfall" },
    { id: "pending-payment", label: "Paid, Balance Unchanged" },
  ];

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
            Module 08 · Balance Calculator &amp; Math Practice
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            US Credit Card Math Drills
          </h1>
        </div>
        {progress.completedModules.math && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2 no-print">
        {problemTypes.map((pt) => (
          <button
            key={pt.id}
            type="button"
            onClick={() => loadNew(pt.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] ${
              problemType === pt.id
                ? "bg-[#0F2544] dark:bg-teal-600 text-white border-[#0F2544] dark:border-teal-600"
                : "bg-white dark:bg-[#131D31] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
            }`}
          >
            {pt.label}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <span>{problem.label}</span>
          <span className="tabular-nums">
            Solved: {solvedCount} (3 completes module)
          </span>
        </div>

        <p className="text-base sm:text-lg font-semibold text-[#0F2544] dark:text-white leading-relaxed">
          {problem.prompt}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {problem.answerNumber !== undefined ? (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-slate-500">
                  $
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Enter dollar amount"
                  aria-label="Dollar amount answer"
                  className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F182A] text-slate-900 dark:text-white font-mono text-base focus-visible:outline-2 focus-visible:outline-teal-600"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm min-h-[48px]"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Check Answer</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {problem.multipleChoiceOptions?.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedChoice(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 text-sm sm:text-base transition-colors ${
                    selectedChoice === idx
                      ? "border-teal-600 bg-teal-50/70 dark:bg-teal-950/50"
                      : "border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#0F182A]"
                  }`}
                >
                  {opt}
                </button>
              ))}
              <button
                type="submit"
                disabled={selectedChoice === null}
                className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold text-sm min-h-[48px]"
              >
                Check Explanation
              </button>
            </div>
          )}
        </form>

        {status !== "idle" && (
          <div
            role="status"
            className={`rounded-xl p-4 border space-y-2 ${
              status === "correct"
                ? "bg-teal-50/80 dark:bg-teal-950/40 border-teal-300 dark:border-teal-800"
                : "bg-rose-50/80 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800"
            }`}
          >
            <div className="font-bold text-sm flex items-center gap-2 text-[#0F2544] dark:text-white">
              {status === "correct" ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span>Correct! Step-by-step breakdown:</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-600" />
                  <span>Not quite. Here is the step-by-step solution:</span>
                </>
              )}
            </div>
            <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
              {problem.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        )}

        <div className="pt-2 no-print">
          <button
            type="button"
            onClick={() => loadNew(problemType)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F182A] text-sm font-semibold min-h-[44px] hover:border-teal-600"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>New Random Problem</span>
          </button>
        </div>
      </div>
    </div>
  );
};
