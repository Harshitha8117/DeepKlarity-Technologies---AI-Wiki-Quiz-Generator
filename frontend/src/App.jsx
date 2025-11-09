import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [url, setUrl] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setQuiz([]);
    try {
      const res = await axios.post("/generate-quiz", { url });
      setQuiz(res.data.quiz || []);
    } catch (err) {
      setError("Failed to generate quiz. Check backend or API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl p-6 bg-white shadow-xl rounded-2xl border">
      <h1 className="text-3xl font-bold mb-6 text-center text-indigo-600">
        Wikipedia Quiz Generator
      </h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter Wikipedia URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 border rounded-lg p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Quiz"}
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-center mb-4 font-medium">{error}</p>
      )}

      {quiz.length > 0 && (
        <div className="space-y-4">
          {quiz.map((q, i) => (
            <QuizCard key={i} q={q} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

function QuizCard({ q, index }) {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className="p-4 border rounded-xl shadow-sm hover:shadow-md transition bg-gray-50">
      <h2 className="font-semibold text-lg mb-3">
        {index + 1}. {q.question}
      </h2>
      <ul className="space-y-2">
        {q.options?.length > 0 ? (
          q.options.map((opt, i) => (
            <li
              key={i}
              className="p-2 bg-white border rounded hover:bg-indigo-50 cursor-pointer"
            >
              {opt}
            </li>
          ))
        ) : (
          <li className="text-gray-500 italic">No options available.</li>
        )}
      </ul>
      <button
        onClick={() => setShowAnswer(!showAnswer)}
        className="mt-3 text-sm text-indigo-600 hover:underline"
      >
        {showAnswer ? "Hide Answer" : "Show Answer"}
      </button>
      {showAnswer && (
        <p className="mt-2 bg-green-50 p-2 rounded text-green-700 font-medium">
          ✅ {q.answer || "No answer provided."}
        </p>
      )}
    </div>
  );
}
