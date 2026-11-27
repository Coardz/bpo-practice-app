import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  RefreshCw,
} from "lucide-react";
import { FLASHCARDS } from "../data/trainingData";
import { AppProgressState } from "../types";

interface ModuleFlashcardsProps {
  progress: AppProgressState;
  onUpdateWeights: (
    weights: Record<string, number>,
    reviewedIds: string[],
    markDone: boolean
  ) => void;
  onBack: () => void;
}

export const ModuleFlashcards: React.FC<ModuleFlashcardsProps> = ({
  progress,
  onUpdateWeights,
  onBack,
}) => {
  // Queue of card IDs; cards marked "Review again" get re-inserted 2 slots ahead
  const [queue, setQueue] = useState<string[]>(() => {
    const weighted = [...FLASHCARDS].sort((a, b) => {
      const wa = progress.flashcardWeights[a.id] ?? 1;
      const wb = progress.flashcardWeights[b.id] ?? 1;
      return wb - wa;
    });
    return weighted.map((c) => c.id);
  });

  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionGotItCount, setSessionGotItCount] = useState(0);
  const [showAllGlossary, setShowAllGlossary] = useState(false);

  const currentCardId = queue[0];
  const currentCard = useMemo(
    () => FLASHCARDS.find((c) => c.id === currentCardId) ?? FLASHCARDS[0],
    [currentCardId]
  );

  const masteredIds = useMemo(() => {
    return FLASHCARDS.filter(
      (c) =>
        progress.flashcardsReviewedIds.includes(c.id) &&
        (progress.flashcardWeights[c.id] ?? 1) === 1
    ).map((c) => c.id);
  }, [progress.flashcardsReviewedIds, progress.flashcardWeights]);

  const handleGotIt = () => {
    const nextWeights = { ...progress.flashcardWeights, [currentCard.id]: 1 };
    const nextReviewed = Array.from(
      new Set([...progress.flashcardsReviewedIds, currentCard.id])
    );

    const remaining = queue.slice(1);
    const nextQueue =
      remaining.length > 0 ? remaining : FLASHCARDS.map((c) => c.id);

    const allMastered = FLASHCARDS.every(
      (c) => nextReviewed.includes(c.id) && (nextWeights[c.id] ?? 1) === 1
    );

    onUpdateWeights(nextWeights, nextReviewed, allMastered || nextReviewed.length >= 15);
    setSessionGotItCount((n) => n + 1);
    setQueue(nextQueue);
    setIsFlipped(false);
  };

  const handleReviewAgain = () => {
    const nextWeights = { ...progress.flashcardWeights, [currentCard.id]: 3 };
    const nextReviewed = Array.from(
      new Set([...progress.flashcardsReviewedIds, currentCard.id])
    );

    // Simple spaced repetition: bring this card back 2 positions later (or at end if queue is tiny)
    const rest = queue.slice(1);
    const insertIndex = Math.min(2, rest.length);
    const nextQueue = [
      ...rest.slice(0, insertIndex),
      currentCard.id,
      ...rest.slice(insertIndex),
    ];

    onUpdateWeights(nextWeights, nextReviewed, false);
    setQueue(nextQueue);
    setIsFlipped(false);
  };

  const handleRestartDeck = () => {
    setQueue(FLASHCARDS.map((c) => c.id));
    setIsFlipped(false);
    setSessionGotItCount(0);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0F2544] dark:hover:text-white min-h-[44px] px-2 -ml-2 rounded-lg focus-visible:outline-2 focus-visible:outline-teal-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllGlossary((v) => !v)}
            className="px-3.5 py-2 text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D31] rounded-lg hover:border-teal-600 transition-colors min-h-[44px]"
          >
            {showAllGlossary ? "Card Study View" : "Printable List (15)"}
          </button>
          <button
            type="button"
            onClick={handleRestartDeck}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D31] rounded-lg hover:border-teal-600 transition-colors min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Module 01 · Credit Card Vocabulary
            </p>
            <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
              US Credit Card Flashcards
            </h1>
          </div>
          {progress.completedModules.flashcards && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Done
            </span>
          )}
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300">
          Mastered: <strong className="tabular-nums">{masteredIds.length}</strong> /{" "}
          {FLASHCARDS.length} terms · This session:{" "}
          <strong className="tabular-nums">{sessionGotItCount}</strong> cleared ·{" "}
          Queue remaining: <strong className="tabular-nums">{queue.length}</strong>
        </p>
      </div>

      {!showAllGlossary ? (
        <div className="space-y-5">
          {/* Interactive Flip Card */}
          <div className="perspective-1000">
            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              aria-pressed={isFlipped}
              aria-label={`Flashcard for ${currentCard.term}. Press to flip.`}
              className="w-full text-left focus-visible:outline-2 focus-visible:outline-teal-600 rounded-2xl"
            >
              <div
                className={`relative w-full min-h-[290px] sm:min-h-[320px] transition-transform duration-300 transform-style-3d ${
                  isFlipped ? "rotate-y-180" : ""
                }`}
              >
                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span>TERM</span>
                    {(progress.flashcardWeights[currentCard.id] ?? 1) > 1 ? (
                      <span className="text-amber-700 dark:text-amber-300 font-semibold">
                        Scheduled for extra review
                      </span>
                    ) : (
                      <span>Tap card to flip</span>
                    )}
                  </div>

                  <div className="my-auto py-4 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2544] dark:text-white text-balance">
                      {currentCard.term}
                    </h2>
                  </div>

                  <div className="text-center text-sm font-medium text-teal-700 dark:text-teal-300">
                    Tap or press Enter to reveal plain-English meaning
                  </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#0F2544] dark:bg-[#16243D] text-white border border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between text-xs font-mono text-teal-300">
                    <span>{currentCard.term}</span>
                    <span>Tap to flip back</span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-base sm:text-lg font-medium leading-relaxed text-white">
                      {currentCard.plainDefinition}
                    </p>
                    <div className="bg-white/10 rounded-xl p-3 text-sm text-slate-100">
                      <span className="font-semibold text-teal-300">
                        Say on a call:{" "}
                      </span>
                      &ldquo;{currentCard.exampleOnCall}&rdquo;
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-amber-200">
                    Watch out: {currentCard.watchOut}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            <button
              type="button"
              onClick={handleReviewAgain}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131D31] text-slate-800 dark:text-slate-100 font-semibold text-base hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Review again</span>
            </button>

            <button
              type="button"
              onClick={handleGotIt}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Got it</span>
            </button>
          </div>
        </div>
      ) : (
        /* Printable / Quick Reference View */
        <div className="space-y-3">
          {FLASHCARDS.map((card, idx) => (
            <article
              key={card.id}
              className="print-break-inside-avoid bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2"
            >
              <h2 className="text-base sm:text-lg font-bold text-[#0F2544] dark:text-white">
                {String(idx + 1).padStart(2, "0")}. {card.term}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
                {card.plainDefinition}
              </p>
              <p className="text-sm text-teal-800 dark:text-teal-300">
                Sample phrase: &ldquo;{card.exampleOnCall}&rdquo;
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Watch out: {card.watchOut}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
