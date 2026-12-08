from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import fitz
from .services import (
    pdf_bytes_to_image_parts,
    build_exam_blueprint,
    extract_and_map_answers,
    evaluate_all_questions,
)

app = FastAPI(title="Schema-Based Automated Answer Evaluator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def read_text_or_pdf(file_bytes: bytes, filename: str) -> str:
    if filename.lower().endswith(".pdf"):
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        return "\n".join(page.get_text() for page in doc)
    return file_bytes.decode("utf-8", errors="ignore")

@app.post("/api/evaluate")
async def evaluate_booklet(
    question_paper: UploadFile = File(...),
    marking_scheme: UploadFile = File(...),
    answer_sheet: UploadFile = File(...),
):
    qp_text = read_text_or_pdf(await question_paper.read(), question_paper.filename)
    rubric_text = read_text_or_pdf(await marking_scheme.read(), marking_scheme.filename)
    sheet_bytes = await answer_sheet.read()

    # 1. Build generic exam schema (1 API call)
    blueprint = build_exam_blueprint(qp_text, rubric_text)

    # 2. OCR & map handwritten answers (1 API call)
    image_parts = pdf_bytes_to_image_parts(sheet_bytes, answer_sheet.filename)
    valid_q_nos = [q.q_no for q in blueprint.questions]
    mapped_answers = extract_and_map_answers(image_parts, valid_q_nos)

    # 3. Grade all questions in one batch (1 API call)
    eval_list = evaluate_all_questions(blueprint.questions, mapped_answers)

    results = []
    for q, eval_res in zip(blueprint.questions, eval_list):
        results.append({
            "q_no": eval_res.q_no,
            "question_text": q.question_text,
            "transcribed_answer": mapped_answers.get(q.q_no, ""),
            "marks_obtained": eval_res.marks_obtained,
            "max_marks": eval_res.max_marks,
            "breakdown": [b.model_dump() for b in eval_res.breakdown],
        })

    total_obtained = round(sum(r["marks_obtained"] for r in results), 2)
    total_max = round(sum(r["max_marks"] for r in results), 2)

    return {
        "exam_title": blueprint.exam_title,
        "total_obtained": total_obtained,
        "total_max": total_max,
        "evaluations": results,
    }