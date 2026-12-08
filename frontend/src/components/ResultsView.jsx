import { useMemo, useState } from "react";
import { ArrowUpDown, ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import { QuestionCard } from "./QuestionCard";
import { ScoreSummary } from "./ScoreSummary";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "attempted", label: "Attempted" },
  { key: "unattempted", label: "Unattempted" },
];

export function ResultsView({ report, onReset }) {
  const evaluations = useMemo(
    () => (Array.isArray(report?.evaluations) ? report.evaluations : []),
    [report]
  );

  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("q_no");
  const [expandedKeys, setExpandedKeys] = useState(
    () => new Set(evaluations.map((item) => item.q_no))
  );

  const { attemptedCount, unattemptedCount } = useMemo(() => {
    let attempted = 0;
    let unattempted = 0;
    for (const item of evaluations) {
      if (item.transcribed_answer?.trim()) {
        attempted += 1;
      } else {
        unattempted += 1;
      }
    }
    return { attemptedCount: attempted, unattemptedCount: unattempted };
  }, [evaluations]);

  const visibleEvaluations = useMemo(() => {
    const filtered = evaluations.filter((item) => {
      const hasAnswer = Boolean(item.transcribed_answer?.trim());
      if (filter === "attempted") return hasAnswer;
      if (filter === "unattempted") return !hasAnswer;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "marks_desc") {
        return b.marks_obtained - a.marks_obtained;
      }
      if (sortBy === "marks_asc") {
        return a.marks_obtained - b.marks_obtained;
      }
      return String(a.q_no).localeCompare(String(b.q_no), undefined, {
        numeric: true,
        sensitivity: "base",
      });
    });
  }, [evaluations, filter, sortBy]);

  const allVisibleExpanded =
    visibleEvaluations.length > 0 &&
    visibleEvaluations.every((item) => expandedKeys.has(item.q_no));

  const toggleCard = (qNo) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(qNo)) {
        next.delete(qNo);
      } else {
        next.add(qNo);
      }
      return next;
    });
  };

  const toggleExpandAll = () => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (allVisibleExpanded) {
        for (const item of visibleEvaluations) {
          next.delete(item.q_no);
        }
      } else {
        for (const item of visibleEvaluations) {
          next.add(item.q_no);
        }
      }
      return next;
    });
  };

  const getFilterCount = (key) => {
    if (key === "attempted") return attemptedCount;
    if (key === "unattempted") return unattemptedCount;
    return evaluations.length;
  };

  return (
    <section aria-label="Evaluation Results" className="space-y-6">
      <ScoreSummary
        report={report}
        attemptedCount={attemptedCount}
        unattemptedCount={unattemptedCount}
        onReset={onReset}
      />

      {/* Filter, Sort & Expand/Collapse Toolbar */}
      <div className="no-print flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter questions by attempt status"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
        >
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                aria-pressed={active}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  active
                    ? "bg-indigo-600 text-white dark:bg-indigo-500"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono-num rounded-full px-1.5 py-0.5 text-[11px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {getFilterCount(item.key)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative inline-flex items-center">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="question-sort-select" className="sr-only">
              Sort questions
            </label>
            <select
              id="question-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-8 text-xs font-semibold text-slate-700 shadow-2xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="q_no">Sort: Question No.</option>
              <option value="marks_desc">Sort: Marks (High to Low)</option>
              <option value="marks_asc">Sort: Marks (Low to High)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={toggleExpandAll}
            disabled={visibleEvaluations.length === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {allVisibleExpanded ? (
              <>
                <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
                Collapse all
              </>
            ) : (
              <>
                <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                Expand all
              </>
            )}
          </button>
        </div>
      </div>

      {/* Questions List */}
      {visibleEvaluations.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            No questions match the &ldquo;{filter}&rdquo; filter.
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="mt-3 cursor-pointer text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Show all questions
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleEvaluations.map((evaluation) => (
            <QuestionCard
              key={evaluation.q_no}
              evaluation={evaluation}
              isExpanded={expandedKeys.has(evaluation.q_no)}
              onToggle={() => toggleCard(evaluation.q_no)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
