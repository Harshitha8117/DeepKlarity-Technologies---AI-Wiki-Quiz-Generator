import os
import google.generativeai as genai
import json

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

def generate_quiz(text: str):
    model = genai.GenerativeModel("gemini-pro")
    prompt = f"Generate 5 multiple choice quiz questions from the following Wikipedia text:\n{text}\nFormat as JSON with 'question', 'options', 'answer'."
    try:
        response = model.generate_content(prompt)
        return json.loads(response.text)
    except Exception as e:
        return [{"question": "Error generating quiz", "options": [], "answer": str(e)}]
