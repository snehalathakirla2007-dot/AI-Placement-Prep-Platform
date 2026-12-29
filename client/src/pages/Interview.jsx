import React, { useState } from "react";

export default function Interview() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("");
  const [askedQuestions, setAskedQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [evaluation, setEvaluation] = useState(null);

  const topicsList = [
    { name: "DSA", label: "Data Structures & Algorithms", icon: "🧩" },
    { name: "DBMS", label: "Database Management Systems", icon: "🗄️" },
    { name: "OS", label: "Operating Systems", icon: "⚙️" },
    { name: "CN", label: "Computer Networks", icon: "🌐" },
    { name: "MERN", label: "MERN Stack", icon: "💻" },
    { name: "WebDev", label: "Web Development", icon: "🌎" },
    { name: "JAVA", label: "Java Programming", icon: "☕" },
    { name: "PYTHON", label: "Python Programming", icon: "🐍" },
  ];

  const fetchAIQuestions = async (topic) => {
    setLoading(true);
    setSelectedTopic(topic);
    setEvaluation(null);
    setUserAnswers({});
    setQuestions([]);
    try {
      const response = await fetch(
        "http://localhost:5000/interview-questions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
            askedQuestions,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch questions");
      }

      if (Array.isArray(data)) {
        setQuestions(data);

        const newTitles = data.map((q) => q.question);

        setAskedQuestions((prev) => [
          ...new Set([...prev, ...newTitles]),
        ]);
      } else {
        throw new Error("Invalid response format from server");
      }
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (qIndex, option) => {
    setUserAnswers((prev) => ({
      ...prev,
      [qIndex]: option,
    }));
  };

  const handleSubmitInterview = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/evaluate-interview",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            questions,
            userAnswers,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Evaluation failed");
      }

      setEvaluation(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        .interview-page {
          min-height: 100vh;
          padding: 45px 25px 70px;

          background:
            radial-gradient(
              circle at 10% 10%,
              rgba(99,102,241,0.12),
              transparent 28%
            ),
            radial-gradient(
              circle at 90% 20%,
              rgba(236,72,153,0.10),
              transparent 28%
            ),
            #f7f8ff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          color: #25253d;
        }

        .interview-container {
          max-width: 1050px;
          margin: auto;
        }

        /* HEADER */

        .interview-header {
          text-align: center;
          margin-bottom: 38px;
        }

        .interview-badge {
          display: inline-block;

          padding: 8px 17px;

          border-radius: 30px;

          background: #ede9fe;

          color: #6d28d9;

          font-size: 13px;

          font-weight: 800;

          margin-bottom: 15px;

          letter-spacing: .4px;
        }

        .interview-header h1 {
          margin: 0;

          font-size: 42px;

          font-weight: 800;

          color: #20203a;
        }

        .interview-header h1 span {
          background:
            linear-gradient(
              90deg,
              #4f46e5,
              #9333ea,
              #ec4899
            );

          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .interview-header p {
          margin-top: 12px;

          color: #737789;

          font-size: 16px;
        }

        /* TOPIC CARD */

        .topic-section {
          background: white;

          border: 1px solid #e8e9f3;

          border-radius: 22px;

          padding: 28px;

          box-shadow:
            0 12px 35px rgba(30,35,80,.06);

          margin-bottom: 30px;
        }

        .section-title {
          margin: 0 0 20px;

          font-size: 20px;

          color: #292941;
        }

        .topics-grid {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 15px;
        }

        .topic-button {
          border: 1px solid #e3e4ef;

          background: #fafaff;

          padding: 18px 12px;

          border-radius: 15px;

          cursor: pointer;

          text-align: left;

          transition: .25s;

          color: #35354c;
        }

        .topic-button:hover {
          transform: translateY(-3px);

          border-color: #8b5cf6;

          box-shadow:
            0 8px 20px rgba(99,102,241,.12);
        }

        .topic-button.active {
          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed
            );

          border-color: transparent;

          color: white;

          box-shadow:
            0 10px 25px rgba(79,70,229,.25);
        }

        .topic-icon {
          font-size: 27px;

          display: block;

          margin-bottom: 9px;
        }

        .topic-name {
          font-size: 14px;

          font-weight: 800;

          display: block;
        }

        /* LOADING */

        .loading-card {
          background: white;

          border-radius: 18px;

          padding: 28px;

          text-align: center;

          border: 1px solid #e8e9f3;

          box-shadow:
            0 10px 30px rgba(30,35,80,.05);

          color: #5b5bd6;
        }

        .loading-icon {
          font-size: 32px;

          display: block;

          margin-bottom: 8px;
        }

        /* QUESTION HEADER */

        .question-top {
          display: flex;

          justify-content: space-between;

          align-items: center;

          margin-bottom: 20px;
        }

        .question-top h2 {
          margin: 0;

          font-size: 24px;
        }

        .refresh-button {
          border: 1px solid #dcddeb;

          background: white;

          color: #4f46e5;

          padding: 10px 15px;

          border-radius: 10px;

          cursor: pointer;

          font-weight: 700;

          transition: .2s;
        }

        .refresh-button:hover {
          background: #f3f1ff;
        }

        /* QUESTION CARD */

        .question-card {
          background: white;

          border: 1px solid #e7e8f2;

          border-radius: 20px;

          padding: 25px;

          margin-bottom: 18px;

          box-shadow:
            0 8px 25px rgba(30,35,80,.05);

          transition: .25s;
        }

        .question-card:hover {
          transform: translateY(-2px);

          box-shadow:
            0 13px 30px rgba(30,35,80,.08);
        }

        .question-number {
          display: inline-flex;

          align-items: center;

          justify-content: center;

          width: 32px;

          height: 32px;

          border-radius: 9px;

          background: #ede9fe;

          color: #6d28d9;

          font-weight: 800;

          margin-right: 10px;
        }

        .question-card h3 {
          display: inline;

          font-size: 17px;

          line-height: 1.6;
        }

        .options {
          margin-top: 22px;

          display: grid;

          gap: 10px;
        }

        .option-label {
          display: flex;

          align-items: center;

          gap: 12px;

          padding: 14px 16px;

          border: 1px solid #e5e6ef;

          border-radius: 12px;

          cursor: pointer;

          background: #fafaff;

          transition: .2s;

          color: #45455c;

          font-size: 14px;
        }

        .option-label:hover {
          border-color: #8b5cf6;

          background: #f7f3ff;
        }

        .option-label.selected {
          border-color: #6366f1;

          background: #eef2ff;

          color: #4338ca;

          font-weight: 700;
        }

        .option-label input {
          accent-color: #6366f1;

          width: 17px;

          height: 17px;
        }

        /* SUBMIT */

        .submit-button {
          width: 100%;

          border: none;

          padding: 16px;

          border-radius: 13px;

          background:
            linear-gradient(
              135deg,
              #059669,
              #10b981
            );

          color: white;

          font-size: 16px;

          font-weight: 800;

          cursor: pointer;

          margin-top: 5px;

          box-shadow:
            0 10px 25px rgba(16,185,129,.20);

          transition: .25s;
        }

        .submit-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 15px 30px rgba(16,185,129,.28);
        }

        /* EVALUATION */

        .evaluation-card {
          background: white;

          border-radius: 22px;

          padding: 30px;

          border: 1px solid #d1fae5;

          box-shadow:
            0 12px 35px rgba(30,35,80,.06);

          margin-bottom: 25px;
        }

        .score-box {
          text-align: center;

          padding: 25px;

          border-radius: 17px;

          background:
            linear-gradient(
              135deg,
              #ecfdf5,
              #f0fdf4
            );

          border: 1px solid #bbf7d0;

          margin-bottom: 25px;
        }

        .score-number {
          font-size: 42px;

          font-weight: 900;

          color: #059669;

          margin: 5px 0;
        }

        .result-item {
          padding: 18px;

          border-radius: 14px;

          background: #fafaff;

          border: 1px solid #e8e8f0;

          margin-bottom: 12px;
        }

        .result-question {
          font-weight: 800;

          color: #292941;

          line-height: 1.5;
        }

        .correct {
          color: #16a34a;
        }

        .wrong {
          color: #dc2626;
        }

        .explanation {
          color: #666b7b;

          font-size: 14px;

          line-height: 1.6;
        }

        .next-button {
          width: 100%;

          border: none;

          padding: 14px;

          border-radius: 12px;

          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed
            );

          color: white;

          font-weight: 800;

          cursor: pointer;

          margin-top: 10px;

          font-size: 15px;
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {

          .topics-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }

        @media (max-width: 550px) {

          .interview-page {
            padding: 25px 15px 50px;
          }

          .interview-header h1 {
            font-size: 32px;
          }

          .topics-grid {
            grid-template-columns: 1fr;
          }

          .question-top {
            flex-direction: column;

            align-items: flex-start;

            gap: 12px;
          }

          .refresh-button {
            width: 100%;
          }

        }

      `}</style>

      <div className="interview-page">
        <div className="interview-container">

          {/* HEADER */}

          <div className="interview-header">

            <div className="interview-badge">
              🤖 AI POWERED INTERVIEW
            </div>

            <h1>
              AI Technical <span>Mock Interview</span>
            </h1>

            <p>
              Test your placement preparation with fresh AI-generated MCQs.
            </p>

          </div>

          {/* TOPICS */}

          <div className="topic-section">

            <h2 className="section-title">
              🎯 Choose Your Interview Topic
            </h2>

            <div className="topics-grid">

              {topicsList.map((item) => (

                <button
                  key={item.name}
                  disabled={loading}
                  className={
                    `topic-button ${
                      selectedTopic === item.name
                        ? "active"
                        : ""
                    }`
                  }
                  onClick={() =>
                    fetchAIQuestions(item.name)
                  }
                >

                  <span className="topic-icon">
                    {item.icon}
                  </span>

                  <span className="topic-name">
                    {item.label}
                  </span>

                </button>

              ))}

            </div>

          </div>

          {/* LOADING */}

          {loading && (

            <div className="loading-card">

              <span className="loading-icon">
                🤖
              </span>

              <b>
                Generating fresh questions...
              </b>

              <p>
                Please wait while AI prepares your interview.
              </p>

            </div>

          )}

          {/* EVALUATION */}

          {evaluation && (

            <div className="evaluation-card">

              <div className="score-box">

                <div>
                  🎉 Interview Completed
                </div>

                <div className="score-number">
                  {evaluation.score} / 100
                </div>

                <div>
                  You answered{" "}
                  <b>{evaluation.correctCount}</b>{" "}
                  out of{" "}
                  <b>{evaluation.totalCount}</b>{" "}
                  correctly.
                </div>

              </div>

              <h2>
                📋 Detailed Results
              </h2>

              {evaluation.results.map((res, i) => (

                <div
                  key={i}
                  className="result-item"
                >

                  <p className="result-question">
                    {i + 1}. {res.question}
                  </p>

                  <p
                    className={
                      res.isCorrect
                        ? "correct"
                        : "wrong"
                    }
                  >

                    <b>Your Answer:</b>{" "}
                    {res.selectedOption || "Not answered"}{" "}

                    {res.isCorrect
                      ? "✅ Correct"
                      : "❌ Incorrect"}

                  </p>

                  {!res.isCorrect && (

                    <p className="correct">
                      <b>Correct Answer:</b>{" "}
                      {res.correctAnswer}
                    </p>

                  )}

                  <p className="explanation">

                    💡 <b>Explanation:</b>{" "}
                    {res.explanation}

                  </p>

                </div>

              ))}

              <button
                className="next-button"
                onClick={() =>
                  fetchAIQuestions(selectedTopic)
                }
              >
                🔄 Next 5 Questions
              </button>

            </div>

          )}

          {/* QUESTIONS */}

          {!loading &&
            !evaluation &&
            questions.length > 0 && (

              <div>

                <div className="question-top">

                  <h2>
                    📝 {selectedTopic} MCQs
                  </h2>

                  <button
                    className="refresh-button"
                    onClick={() =>
                      fetchAIQuestions(selectedTopic)
                    }
                  >
                    🔄 Refresh Questions
                  </button>

                </div>

                {questions.map((q, index) => (

                  <div
                    key={index}
                    className="question-card"
                  >

                    <span className="question-number">
                      {index + 1}
                    </span>

                    <h3>
                      {q.question}
                    </h3>

                    <div className="options">

                      {q.options.map(
                        (option, i) => (

                          <label
                            key={i}
                            className={
                              `option-label ${
                                userAnswers[index] ===
                                option
                                  ? "selected"
                                  : ""
                              }`
                            }
                          >

                            <input
                              type="radio"
                              name={`q${index}`}
                              checked={
                                userAnswers[index] ===
                                option
                              }
                              onChange={() =>
                                handleOptionSelect(
                                  index,
                                  option
                                )
                              }
                            />

                            {option}

                          </label>

                        )
                      )}

                    </div>

                  </div>

                ))}

                <button
                  className="submit-button"
                  onClick={handleSubmitInterview}
                >
                  ✅ Submit Answers & View Score
                </button>

              </div>

            )}

        </div>
      </div>
    </>
  );
}