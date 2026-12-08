import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="no-print inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 p-1 text-slate-600 transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600"
    >
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all ${
          !isDark
            ? "bg-white text-amber-500 shadow-xs"
            : "text-slate-400"
        }`}
      >
        <Sun className="h-4 w-4" aria-hidden="true" />
      </span>
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all ${
          isDark
            ? "bg-slate-900 text-indigo-400 shadow-xs"
            : "text-slate-400"
        }`}
      >
        <Moon className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}
