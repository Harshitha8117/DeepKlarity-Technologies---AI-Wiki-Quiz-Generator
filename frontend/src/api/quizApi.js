import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000"; // your FastAPI backend

export const generateQuiz = async (url) => {
  try {
    const response = await axios.post(`${BASE_URL}/generate-quiz`, { url });
    return response.data; // expects { questions: [...] }
  } catch (error) {
    console.error("API error:", error);
    return { questions: [] };
  }
};
