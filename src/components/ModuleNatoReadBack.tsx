import React, { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Mic,
  RefreshCw,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  NATO_ALPHABET,
  NATO_PROMPTS,
  READ_BACK_DRILLS,
} from "../data/trainingData";
import { AppProgressState } from "../types";

interface ModuleNatoReadBackProps {
  progress: AppProgressState;
  onComplete: () => void;
  onBack: () => void;
}

export const ModuleNatoReadBack: React.FC<ModuleNatoReadBackProps> = ({
  progress,
  onComplete,
  onBack,
}) => {
  const [promptIndex, setPromptIndex] = useState(0);
  const [natoInput, setNatoInput] = useState("");
  const [natoResult, setNatoResult] = useState<"idle" | "pass" | "fail">("idle");
  const [clearedCount, setClearedCount] = useState(0);

  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [audioUrls, setAudioUrls] = useState<Record<string, string>>({});
  const [recorderError, setRecorderError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const currentPrompt = NATO_PROMPTS[promptIndex % NATO_PROMPTS.length];

  const expectedNatoWords = useMemo(() => {
    return currentPrompt.value
      .toUpperCase()
      .split("")
      .map((ch) => {
        if (ch === ".") return "dot";
        return NATO_ALPHABET[ch] ?? ch;
      });
  }, [currentPrompt]);

  const handleCheckNato = (e: React.FormEvent) => {
    e.preventDefault();
    const userWords = natoInput
      .trim()
      .toLowerCase()
      .replace(/[-_,]/g, " ")
      .split(/\s+/)
      .filter(Boolean);

    const expectedLower = expectedNatoWords.map((w) =>
      w.toLowerCase().replace("-", "")
    );
    const normalizedUser = userWords.map((w) => w.replace("-", ""));

    const matches =
      normalizedUser.length === expectedLower.length &&
      expectedLower.every((word, idx) => normalizedUser[idx] === word);

    if (matches) {
      setNatoResult("pass");
      const nextCleared = clearedCount + 1;
      setClearedCount(nextCleared);
      if (nextCleared >= 3) {
        onComplete();
      }
    } else {
      setNatoResult("fail");
    }
  };

  const handleNextPrompt = () => {
    setPromptIndex((i) => (i + 1) % NATO_PROMPTS.length);
    setNatoInput("");
    setNatoResult("idle");
  };

  const handleListen = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  const toggleRecording = async (drillId: string) => {
    setRecorderError(null);
    if (recordingId === drillId && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecordingId(null);
      return;
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setRecorderError(
        "Voice recording is not supported in this browser or requires microphone permission."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioUrls((prev) => ({ ...prev, [drillId]: url }));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      setRecordingId(drillId);
      recorder.start();
    } catch {
      setRecorderError(
        "Microphone permission was declined or unavailable. You can still practice aloud using the Listen button."
      );
      setRecordingId(null);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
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
            Module 07 · NATO Alphabet &amp; Read-Back Drill
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            Spelling &amp; Voice Clarity Practice
          </h1>
        </div>
        {progress.completedModules.nato && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      {/* Part 1: NATO Phonetic Typing Drill */}
      <section className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0F2544] dark:text-white">
              Part 1: NATO Phonetic Spelling Drill
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Spell the code below using NATO words separated by spaces (e.g.,{" "}
              <span className="font-mono">RIVERA</span> ={" "}
              <span className="font-mono">
                Romeo India Victor Echo Romeo Alpha
              </span>
              ; use <span className="font-mono">dot</span> for periods).
            </p>
          </div>
          <span className="text-xs font-mono text-teal-700 dark:text-teal-300 tabular-nums">
            Cleared: {clearedCount} (3 completes module)
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-700 rounded-xl p-5 text-center space-y-1">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {currentPrompt.label}
          </div>
          <div className="text-3xl font-mono font-bold tracking-widest text-[#0F2544] dark:text-teal-300">
            {currentPrompt.value}
          </div>
        </div>

        <form onSubmit={handleCheckNato} className="space-y-3 no-print">
          <input
            type="text"
            value={natoInput}
            onChange={(e) => {
              setNatoInput(e.target.value);
              if (natoResult !== "idle") setNatoResult("idle");
            }}
            placeholder="Type NATO words separated by spaces..."
            aria-label="NATO phonetic spelling input"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F182A] text-slate-900 dark:text-white text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-teal-600"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm min-h-[44px]"
            >
              Check Spelling
            </button>
            <button
              type="button"
              onClick={handleNextPrompt}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F182A] font-semibold text-sm min-h-[44px]"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Next Code</span>
            </button>
          </div>
        </form>

        {natoResult !== "idle" && (
          <div
            role="status"
            className={`rounded-xl p-4 border text-sm space-y-1 ${
              natoResult === "pass"
                ? "bg-teal-50 dark:bg-teal-950/50 border-teal-300 dark:border-teal-800 text-teal-950 dark:text-teal-100"
                : "bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
            }`}
          >
            <div className="font-bold flex items-center gap-2">
              {natoResult === "pass" ? (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Spot on!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Check the exact sequence below:</span>
                </>
              )}
            </div>
            <p className="font-mono">{expectedNatoWords.join(" ")}</p>
          </div>
        )}
      </section>

      {/* Part 2: Read-Back Drill */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F2544] dark:text-white">
            Part 2: US Read-Back Drill (Listen &amp; Record Yourself)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Practice reading amounts, month-first dates, phone numbers, and
            emails clearly at a steady pace.
          </p>
        </div>

        {recorderError && (
          <div
            role="alert"
            className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl p-3.5 text-sm text-amber-950 dark:text-amber-100"
          >
            {recorderError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {READ_BACK_DRILLS.map((drill) => {
            const isRec = recordingId === drill.id;
            const savedUrl = audioUrls[drill.id];
            return (
              <div
                key={drill.id}
                className="print-break-inside-avoid bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
              >
                <div className="text-xs font-mono text-teal-700 dark:text-teal-300">
                  {drill.type}
                </div>
                <div className="text-xl font-mono font-bold text-[#0F2544] dark:text-white">
                  {drill.displayValue}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Read back: &ldquo;{drill.spokenReadBack}&rdquo;
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tip: {drill.tip}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1 no-print">
                  <button
                    type="button"
                    onClick={() => handleListen(drill.spokenReadBack)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-600 text-xs font-semibold min-h-[40px]"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    <span>Listen</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleRecording(drill.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold min-h-[40px] ${
                      isRec
                        ? "bg-rose-600 text-white border-rose-600"
                        : "border-slate-200 dark:border-slate-700 hover:border-teal-600"
                    }`}
                  >
                    {isRec ? (
                      <>
                        <Square className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Stop Recording</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" aria-hidden="true" />
                        <span>Record Yourself</span>
                      </>
                    )}
                  </button>
                </div>

                {savedUrl && (
                  <audio
                    controls
                    src={savedUrl}
                    className="w-full h-9 mt-2 no-print"
                    aria-label={`Your recorded read-back for ${drill.displayValue}`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
