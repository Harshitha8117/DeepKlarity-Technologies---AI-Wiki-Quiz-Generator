from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from scraper import scrape_wikipedia
from quiz_generator import generate_quiz

app = FastAPI()

# Enable frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuizRequest(BaseModel):
    url: str

@app.get("/")
def root():
    return {"message": "Wikipedia Quiz Generator API is running!"}

@app.post("/generate-quiz")
def create_quiz(request: QuizRequest):
    text = scrape_wikipedia(request.url)
    if text.startswith("Error"):
        return {"error": text}
    quiz = generate_quiz(text)
    return {"questions": quiz}
