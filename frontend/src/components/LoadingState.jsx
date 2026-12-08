import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

const STAGES = [
  {
    title: "Reading question paper & marking scheme...",
    detail: "Parsing question structure, maximum marks, and rubric criteria.",
  },
  {
    title: "Transcribing handwriting...",
    detail: "Extracting handwritten responses from the uploaded answer booklet.",
  },
  {
    title: "Grading answers...",
    detail: "Mapping responses to questions and scoring against each rubric criterion.",
  },
  {
    title: "Compiling evaluation report...",
    detail: "Formatting per-question justifications and total marks.",
  },
];

export function LoadingState() {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStageIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

  const currentStage = STAGES[stageIndex];

  return (
    <section
      aria-live="polite"
      aria-busy="true"
      className="no-print space-y-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
            <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-50">
            {currentStage.title}
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {currentStage.detail}
          </p>
        </div>

        <ol className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {STAGES.map((stage, idx) => {
            const isComplete = idx < stageIndex;
            const isActive = idx === stageIndex;

            return (
              <li
                key={stage.title}
                className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-indigo-200 bg-indigo-50/70 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200"
                    : isComplete
                      ? "border-emerald-200/80 bg-emerald-50/60 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                      : "border-slate-200/80 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    isActive
                      ? "bg-indigo-600 text-white dark:bg-indigo-500"
                      : isComplete
                        ? "bg-emerald-600 text-white dark:bg-emerald-500"
                        : "bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400"
                  }`}
                >
                  {isComplete ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <span className="font-mono-num text-[11px]">{idx + 1}</span>
                  )}
                </span>
                <span className="truncate">{stage.title.replace("...", "")}</span>
              </li>
            );
          })}
        </ol>

        <p className="mt-5 text-center text-xs text-slate-400 dark:text-slate-500">
          AI evaluation runs sequentially across transcription and rubric scoring—this typically
          takes 15–45 seconds.
        </p>
      </div>

      {/* Calm skeleton preview of upcoming report cards */}
      <div className="space-y-3" aria-hidden="true">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-7 w-10 rounded-lg bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-56 rounded bg-slate-200 sm:w-80 dark:bg-slate-800" />
              </div>
              <div className="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-3 w-4/5 rounded bg-slate-100 dark:bg-slate-800/70" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
