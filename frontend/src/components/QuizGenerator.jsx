import React, { useState } from "react";
import axios from "axios";

export default function QuizGenerator() {
  const [url, setUrl] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateQuiz = async () => {
    setLoading(true);
    setError("");
    setQuiz([]);
    try {
      const res = await axios.post("http://127.0.0.1:8000/generate-quiz", { url });
      if (res.data.error) setError(res.data.error);
      else if (res.data.questions) setQuiz(res.data.questions);
      else setError("No quiz generated.");
    } catch (err) {
      setError("Failed to generate quiz. Check backend or API key.");
    }
    setLoading(false);
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter Wikipedia URL"
        style={{ width: "60%", padding: "0.5rem" }}
      />
      <button onClick={generateQuiz} style={{ marginLeft: "1rem", padding: "0.5rem 1rem" }}>
        Generate Quiz
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {quiz.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          {quiz.map((q, idx) => (
            <div key={idx} style={{ marginBottom: "1rem" }}>
              <b>{idx + 1}. {q.question}</b>
              <ul>
                {q.options.map((opt, i) => (
                  <li key={i}>{opt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
