import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import { PHRASE_BANK } from "../data/trainingData";
import { AppProgressState } from "../types";

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface ModuleDeadAirProps {
  progress: AppProgressState;
  onComplete: () => void;
  onBack: () => void;
}

export const ModuleDeadAir: React.FC<ModuleDeadAirProps> = ({
  progress,
  onComplete,
  onBack,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [silenceSeconds, setSilenceSeconds] = useState(0);
  const [deadAirFlags, setDeadAirFlags] = useState(0);
  const [narrationText, setNarrationText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const silenceFlaggedCurrentGapRef = useRef(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
          .webkitSpeechRecognition
    );

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onComplete();
          return 0;
        }
        return prev - 1;
      });

      setSilenceSeconds((prev) => {
        const next = prev + 1;
        if (next > 5 && !silenceFlaggedCurrentGapRef.current) {
          silenceFlaggedCurrentGapRef.current = true;
          setDeadAirFlags((f) => f + 1);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, onComplete]);

  const registerActivity = () => {
    setSilenceSeconds(0);
    silenceFlaggedCurrentGapRef.current = false;
  };

  const handleStartDrill = () => {
    setSecondsLeft(60);
    setSilenceSeconds(0);
    setDeadAirFlags(0);
    setNarrationText("");
    silenceFlaggedCurrentGapRef.current = false;
    setIsRunning(true);
  };

  const handleResetDrill = () => {
    setIsRunning(false);
    setSecondsLeft(60);
    setSilenceSeconds(0);
    setDeadAirFlags(0);
    silenceFlaggedCurrentGapRef.current = false;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleCopyPhrase = async (id: string, phrase: string) => {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback if clipboard blocked
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const toggleVoice = () => {
    if (!speechSupported) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;
    if (!SpeechCtor) return;

    const rec = new SpeechCtor();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let combined = "";
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript + " ";
      }
      setNarrationText(combined.trim());
      registerActivity();
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  const categories = [
    "All",
    "Greeting",
    "Empathy",
    "Hold",
    "Return from Hold",
    "Confirming",
    "Closing",
  ];

  const filteredPhrases =
    selectedCategory === "All"
      ? PHRASE_BANK
      : PHRASE_BANK.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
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
            Module 06 · Dead Air &amp; Hold Phrase Trainer
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            60-Second Narration Drill &amp; Phrase Bank
          </h1>
        </div>
        {progress.completedModules.deadair && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      {/* 60-Second Drill Card */}
      <section className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#0F2544] dark:text-white">
              Zero-Dead-Air 60-Second Drill
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pretend you are checking a customer&apos;s statement, pending
              charges, and fee history. Keep narrating calmly—any silence over
              5 seconds gets flagged!
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-center px-4 py-2 rounded-xl bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Time Left
              </div>
              <div className="text-2xl font-mono font-bold text-[#0F2544] dark:text-teal-300 tabular-nums">
                {secondsLeft}s
              </div>
            </div>

            <div className="text-center px-4 py-2 rounded-xl bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                &gt;5s Flags
              </div>
              <div
                className={`text-2xl font-mono font-bold tabular-nums ${
                  deadAirFlags > 0
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-teal-700 dark:text-teal-300"
                }`}
              >
                {deadAirFlags}
              </div>
            </div>
          </div>
        </div>

        {isRunning && silenceSeconds > 5 && (
          <div
            role="alert"
            className="bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 rounded-xl p-3.5 flex items-center gap-2.5 text-sm font-semibold text-rose-900 dark:text-rose-100"
          >
            <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>
              Silence detected ({silenceSeconds}s)! Narrate what you are
              checking or ask permission for a brief hold.
            </span>
          </div>
        )}

        <textarea
          rows={4}
          value={narrationText}
          onChange={(e) => {
            setNarrationText(e.target.value);
            if (isRunning) registerActivity();
          }}
          placeholder="Start the timer, then type or speak your filler-free narration (e.g., 'I'm opening your October statement right now to see when that fee posted...')"
          aria-label="Live narration practice box"
          className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F182A] text-slate-900 dark:text-white text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-teal-600"
        />

        <div className="flex flex-wrap items-center gap-3 no-print">
          {!isRunning ? (
            <button
              type="button"
              onClick={handleStartDrill}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm min-h-[44px]"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Start 60s Timer</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResetDrill}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F182A] font-semibold text-sm min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Timer</span>
            </button>
          )}

          {speechSupported && (
            <button
              type="button"
              onClick={toggleVoice}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold min-h-[44px] ${
                isListening
                  ? "bg-rose-600 text-white border-rose-600"
                  : "bg-white dark:bg-[#0F182A] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100"
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" aria-hidden="true" />
                  <span>Stop Speaking</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" aria-hidden="true" />
                  <span>Speak Narration</span>
                </>
              )}
            </button>
          )}

          {secondsLeft === 0 && (
            <span className="text-sm font-semibold text-teal-700 dark:text-teal-300">
              60s complete! Dead air flags: {deadAirFlags}.
            </span>
          )}
        </div>
      </section>

      {/* One-Tap Copy Phrase Bank */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#0F2544] dark:text-white">
            One-Tap Phrase Bank
          </h2>
          <div className="flex flex-wrap gap-1.5 no-print">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors min-h-[36px] ${
                  selectedCategory === cat
                    ? "bg-[#0F2544] dark:bg-teal-600 text-white border-[#0F2544] dark:border-teal-600"
                    : "bg-white dark:bg-[#131D31] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredPhrases.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <div
                key={item.id}
                className="print-break-inside-avoid bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-teal-700 dark:text-teal-300">
                    {item.category}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#0F2544] dark:text-white leading-relaxed">
                    &ldquo;{item.phrase}&rdquo;
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.whenToUse}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyPhrase(item.id, item.phrase)}
                  className="no-print self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-xs font-semibold min-h-[38px] transition-colors"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy phrase</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
