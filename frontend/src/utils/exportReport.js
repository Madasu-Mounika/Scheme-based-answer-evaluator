function sanitizeFilename(title) {
  const cleaned = (title || "evaluation-report")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "evaluation-report";
}

function escapeCsvCell(value) {
  const text = String(value ?? "");
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function downloadReportJson(report) {
  if (!report) return;
  const filename = `${sanitizeFilename(report.exam_title)}-report.json`;
  const blob = new Blob([JSON.stringify(report, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  triggerDownload(blob, filename);
}

export function downloadReportCsv(report) {
  if (!report) return;
  const headers = [
    "Q. No",
    "Question",
    "Status",
    "Extracted Student Answer",
    "Marks Obtained",
    "Max Marks",
    "Rubric Breakdown",
  ];

  const rows = (report.evaluations || []).map((item) => {
    const isUnattempted = !item.transcribed_answer?.trim();
    const breakdownText = (item.breakdown || [])
      .map(
        (b) =>
          `${b.criterion} (${b.marks_awarded}/${b.max_marks}): ${b.reason}`
      )
      .join(" | ");

    return [
      item.q_no,
      item.question_text,
      isUnattempted ? "Unattempted" : "Attempted",
      isUnattempted ? "" : item.transcribed_answer,
      item.marks_obtained,
      item.max_marks,
      breakdownText,
    ]
      .map(escapeCsvCell)
      .join(",");
  });

  const summaryRow = [
    "TOTAL",
    report.exam_title || "Evaluation Report",
    "",
    "",
    report.total_obtained,
    report.total_max,
    "",
  ]
    .map(escapeCsvCell)
    .join(",");

  const csvContent = [headers.map(escapeCsvCell).join(","), ...rows, summaryRow].join("\r\n");
  const filename = `${sanitizeFilename(report.exam_title)}-report.csv`;
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
  triggerDownload(blob, filename);
}

export function printReportPdf() {
  window.print();
}
