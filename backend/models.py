# backend/models.py
"""
Pydantic schemas to validate the LLM output and API payloads.
"""

from typing import List, Literal, Optional
from pydantic import BaseModel, HttpUrl


class AnswerOption(BaseModel):
    id: str
    text: str


class QuizQuestion(BaseModel):
    id: str
    question: str
    type: Literal["multiple_choice", "true_false", "short_answer"]
    options: Optional[List[AnswerOption]] = None
    correct_answer: Optional[str] = None
    explanation: Optional[str] = None
    difficulty: Optional[Literal["easy", "medium", "hard"]] = "medium"


class QuizOutput(BaseModel):
    title: str
    source_url: HttpUrl
    summary: Optional[str]
    language: Optional[str] = "en"
    questions: List[QuizQuestion]
    metadata: Optional[dict] = None


# API input payloads
class GenerateQuizRequest(BaseModel):
    url: HttpUrl
    num_questions: Optional[int] = 7
    max_tokens: Optional[int] = 1500
