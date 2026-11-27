import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { QUIZ_CATEGORIES, QUIZ_QUESTIONS } from "../data/trainingData";
import { AppProgressState, QuizCategory } from "../types";

interface ModuleQuizProps {
  progress: AppProgressState;
  onSaveQuizScore: (category: QuizCategory, score: number, total: number) => void;
  onBack: () => void;
}

export const ModuleQuiz: React.FC<ModuleQuizProps> = ({
  progress,
  onSaveQuizScore,
  onBack,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<QuizCategory>("Vocabulary");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory),
    [selectedCategory]
  );

  const currentQuestion = questions[currentIndex];
  const bestForCategory = progress.quizBestScores[selectedCategory];

  const handleCategoryChange = (cat: QuizCategory) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
    setChosenOption(null);
    setCorrectCount(0);
    setIsFinished(false);
  };

  const handleChooseOption = (optionIndex: number) => {
    if (chosenOption !== null) return;
    setChosenOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setChosenOption(null);
    } else {
      onSaveQuizScore(selectedCategory, correctCount, questions.length);
      setIsFinished(true);
    }
  };

  const handleRetryCategory = () => {
    setCurrentIndex(0);
    setChosenOption(null);
    setCorrectCount(0);
    setIsFinished(false);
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

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Module 02 · Practice Quiz
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            Credit Card &amp; BPO Quiz Mode
          </h1>
        </div>

        {progress.completedModules.quiz && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Quiz categories"
        className="flex flex-wrap gap-2 p-1.5 bg-slate-100 dark:bg-[#0F182A] rounded-xl border border-slate-200 dark:border-slate-800 no-print"
      >
        {QUIZ_CATEGORIES.map((cat) => {
          const active = cat === selectedCategory;
          const best = progress.quizBestScores[cat];
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
                active
                  ? "bg-white dark:bg-[#1A2742] text-[#0F2544] dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#0F2544] dark:hover:text-white"
              }`}
            >
              {cat}
              {best ? ` (${best.score}/${best.total})` : ""}
            </button>
          );
        })}
      </div>

      {!isFinished && currentQuestion ? (
        <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-mono">
            <span>
              {selectedCategory} · Question {currentIndex + 1} of{" "}
              {questions.length}
            </span>
            {bestForCategory && (
              <span className="tabular-nums">
                Best: {bestForCategory.score}/{bestForCategory.total}
              </span>
            )}
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-[#0F2544] dark:text-white leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = chosenOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              const hasAnswered = chosenOption !== null;

              let optionStyles =
                "border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#0F182A] hover:border-teal-600 dark:hover:border-teal-400 text-slate-800 dark:text-slate-100";

              if (hasAnswered) {
                if (isCorrect) {
                  optionStyles =
                    "border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-950 dark:text-teal-100";
                } else if (isSelected && !isCorrect) {
                  optionStyles =
                    "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100";
                } else {
                  optionStyles =
                    "border-slate-200 dark:border-slate-800 opacity-65 text-slate-600 dark:text-slate-400";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleChooseOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-colors min-h-[52px] flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-teal-600 ${optionStyles}`}
                >
                  <span className="text-sm sm:text-base font-medium leading-relaxed">
                    <span className="font-mono font-semibold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </span>

                  {hasAnswered && isCorrect && (
                    <CheckCircle2
                      className="w-5 h-5 text-teal-700 dark:text-teal-300 shrink-0 mt-0.5"
                      aria-label="Correct option"
                    />
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <XCircle
                      className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                      aria-label="Incorrect option"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {chosenOption !== null && (
            <div
              role="status"
              className={`rounded-xl p-4 border space-y-2 ${
                chosenOption === currentQuestion.correctIndex
                  ? "bg-teal-50/70 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800"
                  : "bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800"
              }`}
            >
              <div className="text-sm font-bold text-[#0F2544] dark:text-white flex items-center gap-2">
                {chosenOption === currentQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-300" />
                    <span>Correct</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>Not quite — review the rule below</span>
                  </>
                )}
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentQuestion.explanation}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2544] hover:bg-[#173663] dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-semibold text-sm min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? "Next Question"
                      : "See Category Score"}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-5">
          <p className="text-xs font-mono text-teal-700 dark:text-teal-300">
            {selectedCategory} Complete
          </p>
          <h2 className="text-3xl font-bold text-[#0F2544] dark:text-white tabular-nums">
            {correctCount} / {questions.length}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            {correctCount === questions.length
              ? "Perfect score! Your understanding of this topic is solid for nesting."
              : correctCount >= 3
              ? "Good work! Review the questions you missed or try another category."
              : "Nice practice run! Re-read the flashcards and try this category again—repetition builds confidence."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetryCategory}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F182A] font-semibold text-sm min-h-[44px] hover:border-teal-600 transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Retry {selectedCategory}</span>
            </button>

            {QUIZ_CATEGORIES.indexOf(selectedCategory) + 1 <
              QUIZ_CATEGORIES.length && (
              <button
                type="button"
                onClick={() =>
                  handleCategoryChange(
                    QUIZ_CATEGORIES[
                      QUIZ_CATEGORIES.indexOf(selectedCategory) + 1
                    ]
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm min-h-[44px] transition-colors"
              >
                <span>
                  Next:{" "}
                  {
                    QUIZ_CATEGORIES[
                      QUIZ_CATEGORIES.indexOf(selectedCategory) + 1
                    ]
                  }
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
