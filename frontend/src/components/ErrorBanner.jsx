import { AlertCircle, X } from "lucide-react";

export function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="no-print mb-6 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-rose-900 shadow-xs dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
          aria-hidden="true"
        />
        <div className="text-sm leading-relaxed">
          <p className="font-semibold">Unable to complete evaluation</p>
          <p className="mt-0.5 text-rose-800 dark:text-rose-200/90">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss error message"
        className="rounded-lg p-1 text-rose-600 transition-colors hover:bg-rose-100 hover:text-rose-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-300 dark:hover:bg-rose-500/20 dark:hover:text-rose-100"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
