import { ArrowRight, Sparkles } from "lucide-react";
import { FileUploadCard } from "./FileUploadCard";

export function UploadForm({ files, onFileChange, onSubmit, loading }) {
  const readyCount = [
    files.questionPaper,
    files.markingScheme,
    files.answerSheet,
  ].filter(Boolean).length;
  const allReady = readyCount === 3;

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!allReady || loading) return;
    onSubmit();
  };

  return (
    <section aria-labelledby="upload-section-heading" className="no-print">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="upload-section-heading"
            className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Prepare Assessment Documents
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Attach all three required documents in order to start automated rubric grading.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <span
            className={`h-2 w-2 rounded-full ${
              allReady
                ? "bg-emerald-500"
                : readyCount > 0
                  ? "bg-indigo-500"
                  : "bg-slate-300 dark:bg-slate-600"
            }`}
            aria-hidden="true"
          />
          <span className="font-mono-num">{readyCount} / 3</span> files selected
        </div>
      </div>

      <form onSubmit={handleFormSubmit} noValidate>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <FileUploadCard
            stepNumber={1}
            slotKey="question_paper"
            title="Question Paper"
            subtitle="Exam prompt & question numbers"
            file={files.questionPaper}
            onFileSelect={(file) => onFileChange("questionPaper", file)}
            onFileRemove={() => onFileChange("questionPaper", null)}
            disabled={loading}
          />

          <FileUploadCard
            stepNumber={2}
            slotKey="marking_scheme"
            title="Marking Scheme"
            subtitle="Rubric criteria & mark allocation"
            file={files.markingScheme}
            onFileSelect={(file) => onFileChange("markingScheme", file)}
            onFileRemove={() => onFileChange("markingScheme", null)}
            disabled={loading}
          />

          <FileUploadCard
            stepNumber={3}
            slotKey="answer_sheet"
            title="Answer Booklet"
            subtitle="Scanned student handwriting"
            file={files.answerSheet}
            onFileSelect={(file) => onFileChange("answerSheet", file)}
            onFileRemove={() => onFileChange("answerSheet", null)}
            disabled={loading}
          />
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-2.5">
          <button
            type="submit"
            disabled={!allReady || loading}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none sm:w-auto dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Evaluate Answer Booklet</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {!allReady && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select all three files above to enable evaluation.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
