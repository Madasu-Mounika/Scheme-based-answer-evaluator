import axios from "axios";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

function toFiniteNumber(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

/**
 * Guard against missing or null fields in the API response so rendering never crashes.
 */
export function normalizeReport(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const rawEvaluations = Array.isArray(data.evaluations) ? data.evaluations : [];

  const evaluations = rawEvaluations.map((entry, idx) => {
    const item = entry && typeof entry === "object" ? entry : {};
    const rawBreakdown = Array.isArray(item.breakdown) ? item.breakdown : [];

    const breakdown = rawBreakdown.map((b) => {
      const criterionObj = b && typeof b === "object" ? b : {};
      return {
        criterion: String(criterionObj.criterion ?? "Criterion"),
        marks_awarded: toFiniteNumber(criterionObj.marks_awarded, 0),
        max_marks: toFiniteNumber(criterionObj.max_marks, 0),
        reason: String(criterionObj.reason ?? ""),
      };
    });

    return {
      q_no: String(item.q_no ?? idx + 1),
      question_text: String(item.question_text ?? ""),
      transcribed_answer:
        typeof item.transcribed_answer === "string" ? item.transcribed_answer : "",
      marks_obtained: toFiniteNumber(item.marks_obtained, 0),
      max_marks: toFiniteNumber(item.max_marks, 0),
      breakdown,
    };
  });

  const computedObtained = evaluations.reduce((sum, e) => sum + e.marks_obtained, 0);
  const computedMax = evaluations.reduce((sum, e) => sum + e.max_marks, 0);

  return {
    exam_title: String(data.exam_title ?? "Evaluation Report"),
    total_obtained:
      data.total_obtained != null
        ? toFiniteNumber(data.total_obtained, computedObtained)
        : computedObtained,
    total_max:
      data.total_max != null ? toFiniteNumber(data.total_max, computedMax) : computedMax,
    evaluations,
  };
}

/**
 * Upload question paper, marking scheme, and student answer booklet to the FastAPI backend.
 */
export async function evaluateAnswerBooklet({
  questionPaper,
  markingScheme,
  answerSheet,
}) {
  const formData = new FormData();
  formData.append("question_paper", questionPaper);
  formData.append("marking_scheme", markingScheme);
  formData.append("answer_sheet", answerSheet);

  const response = await axios.post(`${API_BASE_URL}/api/evaluate`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return normalizeReport(response.data);
}
