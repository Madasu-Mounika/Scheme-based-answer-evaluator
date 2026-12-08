import {
  CheckCircle2,
  Download,
  FileJson,
  MinusCircle,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  downloadReportCsv,
  downloadReportJson,
  printReportPdf,
} from "../utils/exportReport";

function formatNumber(val) {
  return Number.isInteger(val) ? String(val) : val.toFixed(1).replace(/\.0$/, "");
}

export function ScoreSummary({ report, attemptedCount, unattemptedCount, onReset }) {
  const totalMax = report.total_max > 0 ? report.total_max : 0;
  const rawPct = totalMax > 0 ? (report.total_obtained / totalMax) * 100 : 0;
  const clampedPct = Math.max(0, Math.min(100, rawPct));
  const formattedPct = Number.isInteger(Math.round(clampedPct * 10) / 10)
    ? `${Math.round(clampedPct)}%`
    : `${clampedPct.toFixed(1)}%`;

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedPct / 100) * circumference;

  const ringColor =
    clampedPct >= 75
      ? "text-emerald-600 dark:text-emerald-400"
      : clampedPct >= 40
        ? "text-amber-500 dark:text-amber-400"
        : "text-rose-600 dark:text-rose-400";

  return (
    <div className="print-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Evaluation Report
          </span>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            {report.exam_title}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/15 ring-inset dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/20">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono-num">{attemptedCount}</span> Attempted
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-500/15 ring-inset dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600/30">
              <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono-num">{unattemptedCount}</span> Unattempted
            </span>
          </div>

          <div className="no-print mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={printReportPdf}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </button>

            <button
              type="button"
              onClick={() => downloadReportCsv(report)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={() => downloadReportJson(report)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Evaluate Another Booklet
            </button>
          </div>
        </div>

        <div className="flex items-center gap-5 self-start rounded-2xl border border-slate-100 bg-slate-50/80 px-5 py-4 lg:self-auto dark:border-slate-800 dark:bg-slate-800/50">
          <div className="text-right">
            <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Total Score
            </span>
            <div className="font-mono-num mt-0.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {formatNumber(report.total_obtained)}
              <span className="text-lg font-medium text-slate-400 dark:text-slate-500">
                {" "}
                / {formatNumber(report.total_max)}
              </span>
            </div>
          </div>

          <div
            className="relative flex h-22 w-22 shrink-0 items-center justify-center"
            role="img"
            aria-label={`Overall score ${formattedPct}`}
          >
            <svg className="h-22 w-22 -rotate-90" viewBox="0 0 92 92">
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-200 dark:text-slate-700"
              />
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className={`${ringColor} transition-[stroke-dashoffset] duration-500`}
              />
            </svg>
            <span className="font-mono-num absolute text-sm font-bold text-slate-800 dark:text-slate-100">
              {formattedPct}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
