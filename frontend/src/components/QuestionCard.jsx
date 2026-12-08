import { useId } from "react";
import { ChevronDown, FileText, ListChecks } from "lucide-react";

function formatMark(val) {
  return Number.isInteger(val) ? String(val) : val.toFixed(1).replace(/\.0$/, "");
}

function getScoreTier(awarded, max, isUnattempted = false) {
  if (isUnattempted) {
    return {
      label: "Unattempted",
      badgeClass:
        "bg-slate-100 text-slate-600 ring-slate-500/15 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600/30",
      barClass: "bg-slate-300 dark:bg-slate-600",
    };
  }
  if (max > 0 && awarded >= max) {
    return {
      label: "Full",
      badgeClass:
        "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25",
      barClass: "bg-emerald-500 dark:bg-emerald-400",
    };
  }
  if (awarded > 0) {
    return {
      label: "Partial",
      badgeClass:
        "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/25",
      barClass: "bg-amber-500 dark:bg-amber-400",
    };
  }
  return {
    label: "Zero",
    badgeClass:
      "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/25",
    barClass: "bg-rose-500 dark:bg-rose-400",
  };
}

export function QuestionCard({ evaluation, isExpanded, onToggle }) {
  const panelId = useId();
  const isUnattempted = !evaluation.transcribed_answer?.trim();
  const tier = getScoreTier(
    evaluation.marks_obtained,
    evaluation.max_marks,
    isUnattempted
  );
  const breakdown = Array.isArray(evaluation.breakdown) ? evaluation.breakdown : [];

  return (
    <article className="print-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-600 dark:hover:bg-slate-800/50"
      >
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          <span className="font-mono-num mt-0.5 inline-flex shrink-0 items-center justify-center rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 ring-1 ring-indigo-600/15 ring-inset dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-400/25">
            Q{evaluation.q_no}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm leading-relaxed font-semibold text-slate-900 sm:text-base dark:text-slate-50">
              {evaluation.question_text || `Question ${evaluation.q_no}`}
            </h3>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {isUnattempted && (
            <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-500/15 ring-inset sm:inline-flex dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600/30">
              Unattempted
            </span>
          )}

          <span
            className={`font-mono-num inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${tier.badgeClass}`}
          >
            {formatMark(evaluation.marks_obtained)} / {formatMark(evaluation.max_marks)}
          </span>

          <ChevronDown
            className={`no-print h-4 w-4 text-slate-400 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      <div
        id={panelId}
        className={`print-expand border-t border-slate-100 px-5 py-5 dark:border-slate-800 ${
          isExpanded ? "block" : "hidden"
        }`}
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Extracted Student Answer */}
          <div className="lg:col-span-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Extracted Student Answer
              </h4>
              {isUnattempted && (
                <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 sm:hidden dark:bg-slate-800 dark:text-slate-300">
                  Unattempted
                </span>
              )}
            </div>

            {isUnattempted ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-500 italic dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
                Unattempted — no handwritten response found for this question.
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                {evaluation.transcribed_answer}
              </div>
            )}
          </div>

          {/* Rubric Breakdown */}
          <div className="lg:col-span-7">
            <h4 className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
              Rubric Breakdown
            </h4>

            {breakdown.length === 0 ? (
              <p className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 text-sm text-slate-500 italic dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                No detailed criterion breakdown provided.
              </p>
            ) : (
              <ul className="space-y-3">
                {breakdown.map((item, idx) => {
                  const criterionTier = getScoreTier(
                    item.marks_awarded,
                    item.max_marks,
                    false
                  );
                  const pct =
                    item.max_marks > 0
                      ? Math.max(
                          0,
                          Math.min(100, (item.marks_awarded / item.max_marks) * 100)
                        )
                      : 0;

                  return (
                    <li
                      key={`${evaluation.q_no}-${idx}`}
                      className="rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {item.criterion}
                        </span>
                        <span
                          className={`font-mono-num inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold ring-1 ring-inset ${criterionTier.badgeClass}`}
                        >
                          {formatMark(item.marks_awarded)} / {formatMark(item.max_marks)}
                        </span>
                      </div>

                      <div
                        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                        aria-hidden="true"
                      >
                        <div
                          className={`h-full rounded-full transition-all ${criterionTier.barClass}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      {item.reason && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.reason}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
