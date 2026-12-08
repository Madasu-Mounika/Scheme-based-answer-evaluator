export const FILE_RULES = {
  question_paper: {
    extensions: [".txt", ".pdf"],
    mimeTypes: ["text/plain", "application/pdf"],
    acceptAttr: ".txt,.pdf",
    label: ".TXT or .PDF",
  },
  marking_scheme: {
    extensions: [".txt", ".pdf"],
    mimeTypes: ["text/plain", "application/pdf"],
    acceptAttr: ".txt,.pdf",
    label: ".TXT or .PDF",
  },
  answer_sheet: {
    extensions: [".pdf", ".png", ".jpg", ".jpeg"],
    mimeTypes: ["application/pdf", "image/png", "image/jpeg"],
    acceptAttr: ".pdf,.png,.jpg,.jpeg",
    label: ".PDF, .PNG, .JPG, or .JPEG",
  },
};

/**
 * Validate a dropped or selected File against the slot's accepted extensions/types.
 * Returns { valid: true } or { valid: false, error: string }.
 */
export function validateFileForSlot(file, slotKey) {
  if (!file) {
    return { valid: false, error: "No file selected." };
  }

  const rule = FILE_RULES[slotKey];
  if (!rule) {
    return { valid: false, error: "Unknown upload slot." };
  }

  const lowerName = (file.name || "").toLowerCase();
  const hasValidExtension = rule.extensions.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = file.type ? rule.mimeTypes.includes(file.type.toLowerCase()) : false;

  if (!hasValidExtension && !hasValidMime) {
    return {
      valid: false,
      error: `Unsupported file type. Please upload ${rule.label}.`,
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: "This file appears to be empty (0 bytes).",
    };
  }

  return { valid: true, error: "" };
}

/**
 * Format byte count into a readable string (e.g., "248 KB", "1.4 MB").
 */
export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

/**
 * Return a short uppercase file type tag (e.g., "PDF", "TXT", "PNG", "JPG").
 */
export function getFileExtensionTag(fileName = "") {
  const parts = fileName.split(".");
  if (parts.length < 2) return "FILE";
  return parts.pop().toUpperCase();
}
