from pydantic import BaseModel
from typing import List

class RubricCriterion(BaseModel):
    criterion: str
    marks: float

class QuestionSchema(BaseModel):
    q_no: str
    question_text: str
    max_marks: float
    rubric: List[RubricCriterion]

class ExamBlueprint(BaseModel):
    exam_title: str
    questions: List[QuestionSchema]

class MappedAnswer(BaseModel):
    q_no: str
    extracted_text: str

class StudentSubmission(BaseModel):
    answers: List[MappedAnswer]

class CriterionGrade(BaseModel):
    criterion: str
    marks_awarded: float
    max_marks: float
    reason: str

class QuestionEvaluation(BaseModel):
    q_no: str
    max_marks: float
    marks_obtained: float
    breakdown: List[CriterionGrade]
class BatchQuestionGrade(BaseModel):
    q_no: str
    breakdown: List[CriterionGrade]

class BatchEvaluationResult(BaseModel):
    evaluations: List[BatchQuestionGrade]