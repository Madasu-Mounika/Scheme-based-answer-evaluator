import { useState } from "react";
import { ErrorBanner } from "./components/ErrorBanner";
import { Header } from "./components/Header";
import { LoadingState } from "./components/LoadingState";
import { ResultsView } from "./components/ResultsView";
import { UploadForm } from "./components/UploadForm";
import { DEMO_REPORT } from "./data/demoReport";
import { useEvaluate } from "./hooks/useEvaluate";
import { useTheme } from "./hooks/useTheme";

function isDemoQueryEnabled() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("demo") === "1";
}

export default function App() {
  const isDemo = isDemoQueryEnabled();
  const { theme, toggleTheme } = useTheme();
  const { report, loading, error, evaluate, clearError, reset } = useEvaluate(
    isDemo ? DEMO_REPORT : null
  );

  const [files, setFiles] = useState({
    questionPaper: null,
    markingScheme: null,
    answerSheet: null,
  });

  const handleFileChange = (key, file) => {
    clearError();
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleSubmit = () => {
    evaluate(files);
  };

  const handleReset = () => {
    reset();
    setFiles({
      questionPaper: null,
      markingScheme: null,
      answerSheet: null,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#0B1120] dark:text-slate-50">
      <Header theme={theme} onToggleTheme={toggleTheme} isDemo={isDemo} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <ErrorBanner message={error} onDismiss={clearError} />

        {loading ? (
          <LoadingState />
        ) : report ? (
          <ResultsView report={report} onReset={handleReset} />
        ) : (
          <UploadForm
            files={files}
            onFileChange={handleFileChange}
            onSubmit={handleSubmit}
            loading={loading}
          />
        )}
      </main>
    </div>
  );
}
