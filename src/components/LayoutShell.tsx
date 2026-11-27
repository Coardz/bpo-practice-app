import React from "react";
import {
  BookOpen,
  ClipboardList,
  Home,
  Mic,
  AlertTriangle,
  Settings,
  Printer,
} from "lucide-react";
import { AppRoute } from "../types";

interface LayoutShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const isModuleRoute =
    currentRoute !== "dashboard" &&
    currentRoute !== "questions" &&
    currentRoute !== "mistakes" &&
    currentRoute !== "settings";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1220] dark:text-slate-100">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0F182A]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onNavigate("dashboard")}
            className="text-lg font-bold tracking-tight text-[#0F2544] dark:text-teal-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 rounded"
          >
            Nesting Prep Gym
          </button>

          {/* Zone 2: Concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <button
              type="button"
              onClick={() => onNavigate("dashboard")}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                currentRoute === "dashboard"
                  ? "border-teal-600 text-[#0F2544] dark:text-white font-semibold"
                  : "border-transparent hover:text-[#0F2544] dark:hover:text-white"
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => onNavigate("flashcards")}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                isModuleRoute && currentRoute !== "roleplay"
                  ? "border-teal-600 text-[#0F2544] dark:text-white font-semibold"
                  : "border-transparent hover:text-[#0F2544] dark:hover:text-white"
              }`}
            >
              Practice Modules
            </button>
            <button
              type="button"
              onClick={() => onNavigate("questions")}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                currentRoute === "questions"
                  ? "border-teal-600 text-[#0F2544] dark:text-white font-semibold"
                  : "border-transparent hover:text-[#0F2544] dark:hover:text-white"
              }`}
            >
              Day-1 Qs
            </button>
            <button
              type="button"
              onClick={() => onNavigate("mistakes")}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                currentRoute === "mistakes"
                  ? "border-teal-600 text-[#0F2544] dark:text-white font-semibold"
                  : "border-transparent hover:text-[#0F2544] dark:hover:text-white"
              }`}
            >
              Mistakes Log
            </button>
            <button
              type="button"
              onClick={() => onNavigate("settings")}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${
                currentRoute === "settings"
                  ? "border-teal-600 text-[#0F2544] dark:text-white font-semibold"
                  : "border-transparent hover:text-[#0F2544] dark:hover:text-white"
              }`}
            >
              Settings
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("roleplay")}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2544] hover:bg-[#173663] dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              Role-Play Sim
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-10">
        {children}
      </main>

      {/* Footer Disclaimer on Every Page */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F182A] py-5 px-4 sm:px-6 mb-16 md:mb-0">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <p>
            Practice tool only. Not affiliated with any bank. Your employer&apos;s
            training and policies always override this app.
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 font-medium whitespace-nowrap shrink-0 min-h-[36px] px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print View</span>
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 dark:bg-[#0F182A]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 no-print"
      >
        <div className="grid grid-cols-5 h-full">
          <button
            type="button"
            onClick={() => onNavigate("dashboard")}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              currentRoute === "dashboard"
                ? "text-[#0F2544] dark:text-teal-300 font-semibold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] mt-0.5 leading-none">Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("flashcards")}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              isModuleRoute && currentRoute !== "roleplay"
                ? "text-[#0F2544] dark:text-teal-300 font-semibold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] mt-0.5 leading-none">Modules</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("roleplay")}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              currentRoute === "roleplay"
                ? "text-teal-700 dark:text-teal-300 font-semibold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Mic className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] mt-0.5 leading-none">Role-Play</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("mistakes")}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              currentRoute === "mistakes" || currentRoute === "questions"
                ? "text-[#0F2544] dark:text-teal-300 font-semibold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {currentRoute === "questions" ? (
              <ClipboardList className="w-5 h-5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            )}
            <span className="text-[11px] mt-0.5 leading-none">Logs</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("settings")}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              currentRoute === "settings"
                ? "text-[#0F2544] dark:text-teal-300 font-semibold"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Settings className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] mt-0.5 leading-none">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
