import { GraduationCap } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ theme, onToggleTheme, isDemo }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs dark:bg-indigo-500"
            aria-hidden="true"
          >
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
                Scheme-Based Automated Answer Evaluation
              </h1>
              {isDemo && (
                <span className="no-print inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-600/20 ring-inset dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-400/30">
                  Demo Mode
                </span>
              )}
            </div>
            <p className="truncate text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              AI-assisted handwriting transcription &amp; rubric grading for examiners
            </p>
          </div>
        </div>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
