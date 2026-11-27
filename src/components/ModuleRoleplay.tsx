import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Mic,
  MicOff,
  PauseCircle,
  PlayCircle,
  PhoneOff,
  Send,
  AlertTriangle,
  RefreshCw,
  History,
} from "lucide-react";
import { ROLEPLAY_SCENARIOS } from "../data/trainingData";
import {
  AppProgressState,
  ChatMessage,
  QaScorecard,
  RoleplayDifficulty,
  RoleplayScenario,
  SavedRoleplaySession,
} from "../types";

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

interface ModuleRoleplayProps {
  progress: AppProgressState;
  onSaveSession: (session: SavedRoleplaySession) => void;
  onBack: () => void;
}

export const ModuleRoleplay: React.FC<ModuleRoleplayProps> = ({
  progress,
  onSaveSession,
  onBack,
}) => {
  const [selectedScenario, setSelectedScenario] = useState<RoleplayScenario>(
    ROLEPLAY_SCENARIOS[0]
  );
  const [difficulty, setDifficulty] = useState<RoleplayDifficulty>("Calm");
  const [phase, setPhase] = useState<"setup" | "call" | "scorecard" | "history">(
    "setup"
  );

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isLoadingTurn, setIsLoadingTurn] = useState(false);
  const [isScoring, setIsScoring] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const [isOnHold, setIsOnHold] = useState(false);
  const [holdSeconds, setHoldSeconds] = useState(0);
  const [holdWarning, setHoldWarning] = useState<string | null>(null);
  const [holdViolations, setHoldViolations] = useState(0);

  const [scorecard, setScorecard] = useState<QaScorecard | null>(null);
  const [viewingSession, setViewingSession] =
    useState<SavedRoleplaySession | null>(null);

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
          .webkitSpeechRecognition
    );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoadingTurn]);

  useEffect(() => {
    if (!isOnHold) {
      setHoldSeconds(0);
      return;
    }
    const id = window.setInterval(() => {
      setHoldSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOnHold]);

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const startCall = async () => {
    setApiError(null);
    setHoldWarning(null);
    setHoldViolations(0);
    setIsOnHold(false);
    setScorecard(null);
    setMessages([]);
    setPhase("call");
    setIsLoadingTurn(true);

    try {
      const res = await fetch("/api/roleplay/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioId: selectedScenario.id,
          scenarioTitle: selectedScenario.title,
          scenarioContext: selectedScenario.context,
          difficulty,
          customerPersona: selectedScenario.persona,
          history: [],
          isStart: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to connect call simulator.");
      }

      setMessages([
        {
          id: `m-${Date.now()}`,
          role: "customer",
          text: data.reply,
          timestamp: nowTime(),
        },
      ]);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Could not start the AI role-play. Please tap Retry."
      );
    } finally {
      setIsLoadingTurn(false);
    }
  };

  const sendAgentMessage = async (textToSend?: string) => {
    const clean = (textToSend ?? draft).trim();
    if (!clean || isLoadingTurn || isOnHold) return;

    setApiError(null);
    setHoldWarning(null);
    const agentMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: "agent",
      text: clean,
      timestamp: nowTime(),
    };
    const nextMessages = [...messages, agentMsg];
    setMessages(nextMessages);
    if (!textToSend) setDraft("");
    setIsLoadingTurn(true);

    try {
      const res = await fetch("/api/roleplay/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioId: selectedScenario.id,
          scenarioTitle: selectedScenario.title,
          scenarioContext: selectedScenario.context,
          difficulty,
          customerPersona: selectedScenario.persona,
          history: messages,
          agentMessage: clean,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to get caller reply.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}-c`,
          role: "customer",
          text: data.reply,
          timestamp: nowTime(),
        },
      ]);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Simulator connection error. Please retry your message."
      );
    } finally {
      setIsLoadingTurn(false);
    }
  };

  const handleToggleHold = () => {
    if (isOnHold) {
      setIsOnHold(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: "system",
          text: `Returned from hold after ${holdSeconds}s. Remember to thank the caller for holding.`,
          timestamp: nowTime(),
        },
      ]);
      return;
    }

    // Check if the agent asked permission in their last message
    const lastAgentMsg = [...messages]
      .reverse()
      .find((m) => m.role === "agent");
    const askedPermission =
      lastAgentMsg &&
      /(hold|moment|minute|check|may i|can i|would you mind)/i.test(
        lastAgentMsg.text
      );

    if (!askedPermission) {
      setHoldViolations((v) => v + 1);
      setHoldWarning(
        "Ask permission first! Type and send something like: 'May I place you on a brief hold for 1 to 2 minutes while I check that?' before pressing Hold."
      );
      return;
    }

    setHoldWarning(null);
    setIsOnHold(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `sys-${Date.now()}`,
        role: "system",
        text: "Caller placed on hold.",
        timestamp: nowTime(),
      },
    ]);
  };

  const handleEndCall = async () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    setIsOnHold(false);
    setApiError(null);
    setIsScoring(true);
    setPhase("scorecard");

    try {
      const res = await fetch("/api/roleplay/scorecard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioTitle: selectedScenario.title,
          difficulty,
          transcript: messages,
          holdViolations,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to generate QA scorecard.");
      }

      const generated = data.scorecard as QaScorecard;
      setScorecard(generated);

      const session: SavedRoleplaySession = {
        id: `rp-${Date.now()}`,
        dateIso: new Date().toISOString(),
        scenarioTitle: selectedScenario.title,
        difficulty,
        scorecard: generated,
        transcript: messages,
      };
      onSaveSession(session);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Could not score the call right now. Please tap Retry Scoring."
      );
    } finally {
      setIsScoring(false);
    }
  };

  const toggleVoiceInput = () => {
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
    const recognition = new SpeechCtor();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? "";
      if (transcript) {
        setDraft((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const renderScorecardView = (
    card: QaScorecard,
    title: string,
    diff: string
  ) => {
    const metrics = [
      { label: "Greeting", score: card.greeting },
      { label: "Empathy", score: card.empathy },
      { label: "Verification (before details)", score: card.verification },
      { label: "Dead Air & Hold Handling", score: card.deadAirOrHold },
      { label: "Accuracy (no false promises)", score: card.accuracy },
      { label: "Recap & Closing", score: card.recapAndClosing },
    ];
    const total = metrics.reduce((acc, m) => acc + m.score, 0);

    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono text-teal-700 dark:text-teal-300">
                QA Coach Scorecard · {diff}
              </p>
              <h2 className="text-xl font-bold text-[#0F2544] dark:text-white">
                {title}
              </h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Total Score
              </div>
              <div className="text-2xl font-bold font-mono text-[#0F2544] dark:text-teal-300 tabular-nums">
                {total} / 30
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {card.overallSummary}
          </p>

          {/* Critical Errors */}
          {card.criticalErrors && card.criticalErrors.length > 0 && (
            <div
              role="alert"
              className="bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 rounded-xl p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-rose-800 dark:text-rose-200 font-bold text-sm">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Critical Error Flagged</span>
              </div>
              <ul className="space-y-1.5 text-sm text-rose-900 dark:text-rose-100">
                {card.criticalErrors.map((err, i) => (
                  <li key={i}>
                    <strong>{err.title}:</strong> {err.reason}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 1-5 Rubric Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3"
              >
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {m.label}
                </span>
                <span className="font-mono text-sm font-bold text-[#0F2544] dark:text-teal-300 tabular-nums shrink-0">
                  {m.score} / 5
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-teal-800 dark:text-teal-300">
              3 Strengths
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
              {card.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-[#0F2544] dark:text-white">
              3 Improvements
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
              {card.improvements.map((imp, i) => (
                <li key={i}>{imp}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-[#0F2544] dark:bg-[#16243D] text-white rounded-2xl p-5 space-y-1.5">
          <p className="text-xs font-mono text-teal-300">
            Try This Phrase Next Time
          </p>
          <p className="text-base font-medium leading-relaxed">
            &ldquo;{card.tryThisPhraseNextTime}&rdquo;
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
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
          onClick={() => {
            setViewingSession(null);
            setPhase(phase === "history" ? "setup" : "history");
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131D31] text-sm font-medium min-h-[44px] hover:border-teal-600 transition-colors"
        >
          <History className="w-4 h-4" aria-hidden="true" />
          <span>
            {phase === "history"
              ? "New Role-Play"
              : `Saved Calls (${progress.roleplayHistory.length})`}
          </span>
        </button>
      </div>

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Module 04 · AI Role-Play Simulator (Sample Credit Bank)
          </p>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            Live Customer Call Practice
          </h1>
        </div>
        {progress.completedModules.roleplay && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Done
          </span>
        )}
      </div>

      {/* SETUP PHASE */}
      {phase === "setup" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                1. Choose Caller Scenario
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ROLEPLAY_SCENARIOS.map((sc) => {
                  const active = sc.id === selectedScenario.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedScenario(sc)}
                      className={`text-left p-3.5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                        active
                          ? "border-teal-600 bg-teal-50/70 dark:bg-teal-950/50 dark:border-teal-400"
                          : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F182A] hover:border-slate-300"
                      }`}
                    >
                      <div className="font-semibold text-sm text-[#0F2544] dark:text-white">
                        {sc.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {sc.shortHint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                2. Choose Caller Difficulty
              </h2>
              <div className="flex flex-wrap gap-2">
                {(["Calm", "Frustrated", "Very Upset"] as RoleplayDifficulty[]).map(
                  (d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficulty(d)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors min-h-[44px] ${
                        difficulty === d
                          ? "bg-[#0F2544] dark:bg-teal-600 text-white border-[#0F2544] dark:border-teal-600"
                          : "bg-white dark:bg-[#0F182A] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {d}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2 text-sm">
              <div className="font-semibold text-[#0F2544] dark:text-white">
                Agent Brief (Fictional Account Screen)
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                <strong>Goal:</strong> {selectedScenario.goalForAgent}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Fictional Record · Name: {selectedScenario.persona.name} · Card
                ending in {selectedScenario.persona.lastFour} · DOB:{" "}
                {selectedScenario.persona.dob} · ZIP:{" "}
                {selectedScenario.persona.zip}
              </p>
            </div>

            <button
              type="button"
              onClick={startCall}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-base min-h-[48px] transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              Answer Practice Call
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE CALL PHASE */}
      {phase === "call" && (
        <div className="space-y-4">
          {/* Call Control Bar */}
          <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {selectedScenario.title} · {difficulty}
              </div>
              <div className="text-sm font-bold text-[#0F2544] dark:text-white">
                Record: {selectedScenario.persona.name} (****
                {selectedScenario.persona.lastFour} ·{" "}
                {selectedScenario.persona.dob} · {selectedScenario.persona.zip})
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleHold}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold min-h-[44px] border transition-colors ${
                  isOnHold
                    ? "bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-200"
                    : "bg-slate-50 dark:bg-[#0F182A] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-teal-600"
                }`}
              >
                {isOnHold ? (
                  <>
                    <PlayCircle className="w-4 h-4" aria-hidden="true" />
                    <span className="tabular-nums">Resume ({holdSeconds}s)</span>
                  </>
                ) : (
                  <>
                    <PauseCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Hold</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={messages.length === 0 || isLoadingTurn}
                onClick={handleEndCall}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-sm font-semibold min-h-[44px] transition-colors"
              >
                <PhoneOff className="w-4 h-4" aria-hidden="true" />
                <span>End Call</span>
              </button>
            </div>
          </div>

          {holdWarning && (
            <div
              role="alert"
              className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl p-3.5 text-sm text-amber-950 dark:text-amber-100"
            >
              {holdWarning}
            </div>
          )}

          {apiError && (
            <div
              role="alert"
              className="bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-rose-900 dark:text-rose-100"
            >
              <span>{apiError}</span>
              <button
                type="button"
                onClick={messages.length === 0 ? startCall : () => setApiError(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold text-xs min-h-[36px]"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{messages.length === 0 ? "Retry Call" : "Dismiss"}</span>
              </button>
            </div>
          )}

          {/* Transcript Feed */}
          <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 h-[360px] sm:h-[400px] overflow-y-auto space-y-3">
            {messages.map((m) => {
              if (m.role === "system") {
                return (
                  <div
                    key={m.id}
                    className="text-center text-xs font-mono text-slate-500 dark:text-slate-400 py-1"
                  >
                    {m.text}
                  </div>
                );
              }
              const isAgent = m.role === "agent";
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    isAgent ? "items-end" : "items-start"
                  }`}
                >
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                    {isAgent ? "You (Agent)" : selectedScenario.persona.name} ·{" "}
                    {m.timestamp}
                  </span>
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed ${
                      isAgent
                        ? "bg-[#0F2544] text-white"
                        : "bg-slate-100 dark:bg-[#0F182A] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}

            {isLoadingTurn && (
              <div className="text-sm text-slate-500 dark:text-slate-400 italic">
                Caller is speaking...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendAgentMessage();
            }}
            className="flex items-stretch gap-2"
          >
            {speechSupported && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                disabled={isOnHold}
                aria-label={isListening ? "Stop voice input" : "Start voice input"}
                className={`px-3.5 rounded-xl border min-h-[48px] min-w-[48px] flex items-center justify-center transition-colors ${
                  isListening
                    ? "bg-rose-600 text-white border-rose-600"
                    : "bg-white dark:bg-[#131D31] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-600"
                }`}
              >
                {isListening ? (
                  <MicOff className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Mic className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            )}

            <input
              type="text"
              value={draft}
              disabled={isOnHold || isLoadingTurn}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                isOnHold
                  ? "Caller is on hold. Click Resume to continue speaking..."
                  : "Type your response as the Sample Credit Bank agent..."
              }
              aria-label="Agent response message"
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131D31] text-slate-900 dark:text-white text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-teal-600 disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!draft.trim() || isLoadingTurn || isOnHold}
              className="px-5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold text-sm min-h-[48px] inline-flex items-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      )}

      {/* SCORECARD PHASE */}
      {phase === "scorecard" && (
        <div className="space-y-5">
          {isScoring && (
            <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-2">
              <p className="text-lg font-bold text-[#0F2544] dark:text-white">
                Reviewing your call transcript...
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Your QA coach is scoring greeting, empathy, verification, hold
                handling, accuracy, and closing.
              </p>
            </div>
          )}

          {apiError && !isScoring && (
            <div
              role="alert"
              className="bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3"
            >
              <p className="text-sm text-rose-900 dark:text-rose-100">
                {apiError}
              </p>
              <button
                type="button"
                onClick={handleEndCall}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold min-h-[44px]"
              >
                Retry Scoring
              </button>
            </div>
          )}

          {scorecard &&
            renderScorecardView(scorecard, selectedScenario.title, difficulty)}

          {!isScoring && (
            <div className="flex flex-wrap gap-3 no-print">
              <button
                type="button"
                onClick={() => setPhase("setup")}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm min-h-[44px]"
              >
                Practice Another Scenario
              </button>
              <button
                type="button"
                onClick={startCall}
                className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131D31] font-semibold text-sm min-h-[44px]"
              >
                Replay Same Caller
              </button>
            </div>
          )}
        </div>
      )}

      {/* HISTORY PHASE */}
      {phase === "history" && (
        <div className="space-y-4">
          {viewingSession ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setViewingSession(null)}
                className="text-sm font-semibold text-teal-700 dark:text-teal-300 hover:underline"
              >
                ← Back to Saved Calls
              </button>
              {renderScorecardView(
                viewingSession.scorecard,
                viewingSession.scenarioTitle,
                viewingSession.difficulty
              )}
            </div>
          ) : progress.roleplayHistory.length === 0 ? (
            <div className="bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center text-sm text-slate-600 dark:text-slate-400">
              No saved role-play calls yet. Finish one call and press &ldquo;End
              Call&rdquo; to see your QA scorecard here.
            </div>
          ) : (
            progress.roleplayHistory.map((session) => {
              const total =
                session.scorecard.greeting +
                session.scorecard.empathy +
                session.scorecard.verification +
                session.scorecard.deadAirOrHold +
                session.scorecard.accuracy +
                session.scorecard.recapAndClosing;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => setViewingSession(session)}
                  className="w-full text-left bg-white dark:bg-[#131D31] border border-slate-200 dark:border-slate-800 hover:border-teal-600 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {new Date(session.dateIso).toLocaleDateString()} ·{" "}
                      {session.difficulty}
                      {session.scorecard.criticalErrors.length > 0 &&
                        ` · ${session.scorecard.criticalErrors.length} Critical Error`}
                    </div>
                    <div className="text-base font-bold text-[#0F2544] dark:text-white mt-0.5">
                      {session.scenarioTitle}
                    </div>
                  </div>
                  <div className="font-mono text-lg font-bold text-teal-700 dark:text-teal-300 tabular-nums shrink-0">
                    {total}/30
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
