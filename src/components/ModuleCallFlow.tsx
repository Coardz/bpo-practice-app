import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { CALL_FLOW_STEPS } from "../data/trainingData";
import { AppProgressState, CallFlowStep } from "../types";

interface ModuleCallFlowProps {
  progress: AppProgressState;
  onComplete: () => void;
  onBack: () => void;
}

function shuffleSteps(items: CallFlowStep[]): CallFlowStep[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure it isn't already sorted identically
  if (arr.every((s, idx) => s.order === idx + 1)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export const ModuleCallFlow: React.FC<ModuleCallFlowProps> = ({
  progress,
  onComplete,
  onBack,
}) => {
  const [orderedSteps, setOrderedSteps] = useState<CallFlowStep[]>(() =>
    shuffleSteps(CALL_FLOW_STEPS)
  );
  const [selectedTapIndex, setSelectedTapIndex] = useState<number | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const moveStep = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= orderedSteps.length) return;
    const copy = [...orderedSteps];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    setOrderedSteps(copy);
    setChecked(false);
  };

  const handleTapRow = (idx: number) => {
    if (selectedTapIndex === null) {
      setSelectedTapIndex(idx);
      return;
    }
    if (selectedTapIndex === idx) {
      setSelectedTapIndex(null);
      return;
    }
    const copy = [...orderedSteps];
    [copy[selectedTapIndex], copy[idx]] = [copy[idx], copy[selectedTapIndex]];
    setOrderedSteps(copy);
    setSelectedTapIndex(null);
    setChecked(false);
  };

  const correctPositionsCount = orderedSteps.filter(
    (step, idx) => step.order === idx + 1
  ).length;
  const allCorrect = correctPositionsCount === CALL_FLOW_STEPS.length;

  const handleCheckOrder = () => {
    setChecked(true);
    setSelectedTapIndex(null);
    if (allCorrect) {
      onComplete();
    }
  };

  const handleReset = () => {
    setOrderedSteps(shuffleSteps(CALL_FLOW_STEPS));
    setSelectedTapIndex(null);
    setChecked(false);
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

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D31] text-sm font-medium min-h-[44px]"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Shuffle</span>
        </button>
      </div>

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Module 03 · 8-Step Call Structure
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            Call Flow Trainer
          </h1>
        </div>
        {progress.completedModules.callflow && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
        Put the 8 Sample Credit Bank call stages in order from start to finish.
        On desktop, drag rows to reorder; on mobile, tap two steps to swap them
        or use the Up/Down buttons.
      </p>

      <div className="space-y-2.5">
        {orderedSteps.map((step, idx) => {
          const isSelected = selectedTapIndex === idx;
          const isCorrectSlot = checked && step.order === idx + 1;
          const isWrongSlot = checked && step.order !== idx + 1;

          return (
            <div
              key={step.id}
              draggable
              onDragStart={() => setDraggedIndex(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedIndex !== null && draggedIndex !== idx) {
                  moveStep(draggedIndex, idx);
                }
                setDraggedIndex(null);
              }}
              className={`rounded-2xl border-2 p-4 transition-colors bg-white dark:bg-[#131D31] ${
                isSelected
                  ? "border-teal-600 bg-teal-50/50 dark:bg-teal-950/30"
                  : isCorrectSlot
                  ? "border-teal-600 dark:border-teal-500"
                  : isWrongSlot
                  ? "border-rose-400 dark:border-rose-700"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleTapRow(idx)}
                  className="flex-1 text-left flex items-center gap-3 min-h-[44px] focus-visible:outline-2 focus-visible:outline-teal-600 rounded"
                >
                  <GripVertical
                    className="w-4 h-4 text-slate-400 hidden sm:block shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-sm font-bold text-[#0F2544] dark:text-teal-300 w-6 shrink-0 tabular-nums">
                    {idx + 1}.
                  </span>
                  <div>
                    <div className="font-bold text-base text-[#0F2544] dark:text-white">
                      {step.title}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {step.shortDesc}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0 no-print">
                  {checked &&
                    (isCorrectSlot ? (
                      <CheckCircle2
                        className="w-5 h-5 text-teal-600 dark:text-teal-400 mr-1"
                        aria-label="Correct position"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-rose-500 mr-1"
                        aria-label="Wrong position"
                      />
                    ))}

                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveStep(idx, idx - 1)}
                    aria-label={`Move ${step.title} up`}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:border-teal-600 min-w-[40px] min-h-[40px] flex items-center justify-center"
                  >
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === orderedSteps.length - 1}
                    onClick={() => moveStep(idx, idx + 1)}
                    aria-label={`Move ${step.title} down`}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:border-teal-600 min-w-[40px] min-h-[40px] flex items-center justify-center"
                  >
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {checked && (
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-sm space-y-2">
                  <div className="font-semibold text-[#0F2544] dark:text-teal-300">
                    What QA checks at Step {step.order} ({step.title}):
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                    {step.qaChecklist.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 italic">
                    Example: &ldquo;{step.samplePhrase}&rdquo;
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 no-print">
        <button
          type="button"
          onClick={handleCheckOrder}
          className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base min-h-[48px] transition-colors"
        >
          Check Order
        </button>

        {checked && (
          <div
            role="status"
            className="text-sm sm:text-base font-semibold text-[#0F2544] dark:text-white"
          >
            {allCorrect
              ? "8 / 8 in exact order! Review the QA notes above."
              : `${correctPositionsCount} / 8 in the right spot. Adjust the highlighted steps and check again.`}
          </div>
        )}
      </div>
    </div>
  );
};
