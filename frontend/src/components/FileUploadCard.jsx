import { useId, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileImage,
  FileSpreadsheet,
  FileText,
  UploadCloud,
  X,
} from "lucide-react";
import {
  FILE_RULES,
  formatFileSize,
  getFileExtensionTag,
  validateFileForSlot,
} from "../utils/fileHelpers";

function FileTypeIcon({ slotKey, fileName }) {
  const ext = getFileExtensionTag(fileName);
  if (ext === "PNG" || ext === "JPG" || ext === "JPEG") {
    return <FileImage className="h-4.5 w-4.5" aria-hidden="true" />;
  }
  if (slotKey === "marking_scheme") {
    return <FileSpreadsheet className="h-4.5 w-4.5" aria-hidden="true" />;
  }
  return <FileText className="h-4.5 w-4.5" aria-hidden="true" />;
}

export function FileUploadCard({
  stepNumber,
  slotKey,
  title,
  subtitle,
  file,
  onFileSelect,
  onFileRemove,
  disabled = false,
}) {
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef(null);
  const dragDepthRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState("");

  const rule = FILE_RULES[slotKey];

  const handleCandidateFile = (candidate) => {
    if (!candidate || disabled) return;
    const result = validateFileForSlot(candidate, slotKey);
    if (!result.valid) {
      setValidationError(result.error);
      return;
    }
    setValidationError("");
    onFileSelect(candidate);
  };

  const handleInputChange = (event) => {
    const chosen = event.target.files?.[0];
    if (chosen) {
      handleCandidateFile(chosen);
    }
    event.target.value = "";
  };

  const handleDragEnter = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    dragDepthRef.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = 0;
    setIsDragging(false);
    if (disabled) return;

    const dropped = event.dataTransfer?.files?.[0];
    if (dropped) {
      handleCandidateFile(dropped);
    }
  };

  const handleRemove = () => {
    setValidationError("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    onFileRemove();
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition-all dark:bg-slate-900 ${
        isDragging
          ? "border-indigo-500 ring-2 ring-indigo-500/25 dark:border-indigo-400"
          : validationError
            ? "border-rose-300 dark:border-rose-500/50"
            : file
              ? "border-emerald-300/80 dark:border-emerald-500/35"
              : "border-slate-200 dark:border-slate-800"
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            Step {stepNumber}
          </span>
          {file ? (
            <span
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
              aria-label={`${title} attached`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Ready
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
              Required
            </span>
          )}
        </div>

        <label
          htmlFor={inputId}
          className="block text-base font-semibold text-slate-900 dark:text-slate-50"
        >
          {title}
        </label>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          {subtitle} · <span className="font-medium">{rule.label}</span>
        </p>
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={rule.acceptAttr}
        onChange={handleInputChange}
        disabled={disabled}
        aria-describedby={validationError ? errorId : undefined}
        className="sr-only"
      />

      <div className="mt-4">
        {file ? (
          <div className="flex items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-700/80 dark:bg-slate-800/70">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-2xs ring-1 ring-slate-200/80 dark:bg-slate-900 dark:text-indigo-400 dark:ring-slate-700">
                <FileTypeIcon slotKey={slotKey} fileName={file.name} />
              </div>
              <div className="min-w-0">
                <p
                  className="truncate text-sm font-medium text-slate-800 dark:text-slate-100"
                  title={file.name}
                >
                  {file.name}
                </p>
                <p className="font-mono-num mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {getFileExtensionTag(file.name)} · {formatFileSize(file.size)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              disabled={disabled}
              aria-label={`Remove ${file.name}`}
              title="Remove file"
              className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:pointer-events-none disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className={`group flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 ${
              isDragging
                ? "border-indigo-500 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-500/10"
                : "border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-indigo-500/70 dark:hover:bg-indigo-500/10"
            }`}
          >
            <UploadCloud
              className={`h-6 w-6 transition-transform group-hover:-translate-y-0.5 ${
                isDragging
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-slate-400 group-hover:text-indigo-600 dark:text-slate-500 dark:group-hover:text-indigo-400"
              }`}
              aria-hidden="true"
            />
            <span className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              Drag &amp; drop or{" "}
              <span className="text-indigo-600 underline decoration-indigo-600/40 underline-offset-2 dark:text-indigo-400">
                browse
              </span>
            </span>
            <span className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              Accepted: {rule.label}
            </span>
          </button>
        )}

        {validationError && (
          <p
            id={errorId}
            role="alert"
            className="mt-2.5 flex items-start gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </p>
        )}
      </div>
    </div>
  );
}
