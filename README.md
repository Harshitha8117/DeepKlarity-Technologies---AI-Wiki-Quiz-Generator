# AI Quiz Generator

## Overview
Convert a Wikipedia URL into a structured, validated quiz using an LLM (Gemini via LangChain). Backend: FastAPI + SQLAlchemy. Frontend: React + Tailwind.

## Quickstart (backend)
1. Create a Python venv:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt


Configure .env (DATABASE_URL, GEMINI_API_KEY, FRONTEND_ORIGINS).

Initialize DB:

python -c "from database import init_db; init_db()"


Run server:

uvicorn main:app --reload --port 8000

Quickstart (frontend)

cd frontend

npm install

npm start

Make sure REACT_APP_API_BASE or FRONTEND_ORIGINS point to http://localhost:8000

Endpoints

POST /generate_quiz JSON { "url": "https://en.wikipedia.org/...", "num_questions": 7 } -> generates and stores quiz

GET /history -> list of saved quizzes

GET /quiz/{id} -> fetch full quiz object

Notes & Safety

LLM integration requires GEMINI_API_KEY. If you prefer OpenAI, adapt llm_quiz_generator.py.

The scraper aims at Wikipedia structure; for other sites you may need adjustments.


---

## Final notes & quick checklist
- ✅ Paste these files into your tree.
- ✅ `DATABASE_URL` can be Postgres/MySQL or keep SQLite for local testing.
- ✅ If Gemini package names differ with LangChain version, adapt `GoogleGemini` import (doc link in README).
- ✅ You can replace LLM generator with a local mock for testing; `main.py` will error if `GEMINI_API_KEY` is absent.

