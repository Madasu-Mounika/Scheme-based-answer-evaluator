import os
import time
import fitz  # PyMuPDF
from google import genai
from google.genai import types
from google.genai.errors import APIError
from dotenv import load_dotenv
from .schemas import (
    ExamBlueprint,
    StudentSubmission,
    CriterionGrade,
    QuestionEvaluation,
    BatchEvaluationResult,
)

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

PRIMARY_MODEL = "gemini-3.5-flash-lite"
FALLBACK_MODEL = "gemini-3.5-flash"

def call_gemini_with_retry(contents, schema, max_retries: int = 3):
    """Handles temporary 503 spikes and 429 rate limits gracefully."""
    models_to_try = [PRIMARY_MODEL, FALLBACK_MODEL]
    for attempt in range(max_retries):
        model_id = models_to_try[min(attempt, len(models_to_try) - 1)]
        try:
            return client.models.generate_content(
                model=model_id,
                contents=contents,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=schema,
                    temperature=0.1,
                ),
            )
        except APIError as e:
            if e.code in (429, 503) and attempt < max_retries - 1:
                wait_seconds = 15 if e.code == 429 else 4
                print(f"[Gemini {e.code}] Retrying with {FALLBACK_MODEL} in {wait_seconds}s...")
                time.sleep(wait_seconds)
            else:
                raise

def pdf_bytes_to_image_parts(file_bytes: bytes, filename: str) -> list:
    """Converts PDF pages or raw image files into Gemini image Parts."""
    parts = []
    if filename.lower().endswith(".pdf"):
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        for page in doc:
            pix = page.get_pixmap(dpi=150)
            parts.append(
                types.Part.from_bytes(data=pix.tobytes("png"), mime_type="image/png")
            )
    else:
        mime = "image/png" if filename.lower().endswith(".png") else "image/jpeg"
        parts.append(types.Part.from_bytes(data=file_bytes, mime_type=mime))
    return parts

def build_exam_blueprint(qp_text: str, rubric_text: str) -> ExamBlueprint:
    """Stage 1: Converts any Question Paper + Marking Scheme into a generic JSON blueprint."""
    prompt = f"""
    You are an academic exam parser. Combine the Question Paper and Marking Scheme below
    into a structured JSON blueprint. Extract every question number, question text, 
    maximum marks, and break down the marking criteria into clear rubric items with marks.

    --- QUESTION PAPER ---
    {qp_text}

    --- MARKING SCHEME ---
    {rubric_text}
    """
    response = call_gemini_with_retry(prompt, ExamBlueprint)
    return ExamBlueprint.model_validate_json(response.text)

def extract_and_map_answers(image_parts: list, valid_q_nos: list[str]) -> dict[str, str]:
    """Stage 2: Transcribes handwritten pages and maps answers to question numbers."""
    prompt = f"""
    Transcribe the handwritten student answer booklet from these page images.
    Map each written answer to the matching question number from this valid list: {valid_q_nos}.
    - Students may answer questions out of order or split an answer across pages; merge them accurately.
    - Ignore crossed-out rough work.
    - If a question from the valid list is not answered at all, return an empty string "" for it.
    """
    response = call_gemini_with_retry([*image_parts, prompt], StudentSubmission)
    parsed = StudentSubmission.model_validate_json(response.text)
    return {ans.q_no: ans.extracted_text.strip() for ans in parsed.answers}

def evaluate_all_questions(questions: list, mapped_answers: dict[str, str]) -> list[QuestionEvaluation]:
    """Stage 3: Semantically grades ALL attempted questions in a single batch API call."""
    attempted_blocks = []
    for q in questions:
        ans = mapped_answers.get(q.q_no, "").strip()
        if ans:
            rubric_str = "\n".join([f"  * {c.criterion} (Max: {c.marks} marks)" for c in q.rubric])
            attempted_blocks.append(
                f"Question {q.q_no} (Total Max: {q.max_marks}): {q.question_text}\n"
                f"Rubric:\n{rubric_str}\n"
                f"Student Answer:\n{ans}"
            )

    grades_by_q = {}
    if attempted_blocks:
        joined_exam = "\n\n---\n\n".join(attempted_blocks)
        prompt = f"""
        Grade each attempted student answer below objectively based ONLY on its rubric criteria.
        Evaluate semantic meaning (correct concepts expressed in the student's own words deserve full credit).
        Award partial marks where appropriate, never exceeding any criterion's max marks.

        {joined_exam}
        """
        response = call_gemini_with_retry(prompt, BatchEvaluationResult)
        batch_result = BatchEvaluationResult.model_validate_json(response.text)
        grades_by_q = {item.q_no: item.breakdown for item in batch_result.evaluations}

    final_evaluations = []
    for q in questions:
        ans = mapped_answers.get(q.q_no, "").strip()
        if not ans or q.q_no not in grades_by_q:
            breakdown = [
                CriterionGrade(
                    criterion=c.criterion,
                    marks_awarded=0.0,
                    max_marks=c.marks,
                    reason="Question left unattempted."
                )
                for c in q.rubric
            ]
            total_awarded = 0.0
        else:
            breakdown = grades_by_q[q.q_no]
            # Deterministic score calculation in Python
            total_awarded = round(sum(min(g.marks_awarded, g.max_marks) for g in breakdown), 2)

        final_evaluations.append(
            QuestionEvaluation(
                q_no=q.q_no,
                max_marks=q.max_marks,
                marks_obtained=total_awarded,
                breakdown=breakdown,
            )
        )
    return final_evaluations