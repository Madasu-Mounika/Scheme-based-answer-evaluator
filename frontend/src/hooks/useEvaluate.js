import { useCallback, useState } from "react";
import { evaluateAnswerBooklet, normalizeReport } from "../services/api";

const FALLBACK_ERROR =
  "Evaluation failed. Check that the FastAPI server is running on port 8000.";

export function useEvaluate(initialReport = null) {
  const [report, setReport] = useState(() =>
    initialReport ? normalizeReport(initialReport) : null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const evaluate = useCallback(async ({ questionPaper, markingScheme, answerSheet }) => {
    if (!questionPaper || !markingScheme || !answerSheet) {
      setError("Please select all three files before starting evaluation.");
      return false;
    }

    setLoading(true);
    setError("");
    setReport(null);

    try {
      const normalized = await evaluateAnswerBooklet({
        questionPaper,
        markingScheme,
        answerSheet,
      });
      setReport(normalized);
      return true;
    } catch (err) {
      const detail = err?.response?.data?.detail;
      const message =
        typeof detail === "string" && detail.trim()
          ? detail
          : Array.isArray(detail) && detail[0]?.msg
            ? detail[0].msg
            : FALLBACK_ERROR;
      setError(message);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(""), []);

  const reset = useCallback(() => {
    setReport(null);
    setError("");
    setLoading(false);
  }, []);

  return {
    report,
    loading,
    error,
    evaluate,
    clearError,
    reset,
    setError,
  };
}
