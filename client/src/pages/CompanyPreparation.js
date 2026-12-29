import React, { useState } from "react";
import axios from "axios";

export default function CompanyPreparation() {
  const [company, setCompany] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const companies = [
    "Amazon",
    "Microsoft",
    "Google",
    "TCS",
    "Infosys",
    "Accenture",
    "Cognizant",
    "Wipro",
  ];

  const loadPreparation = async () => {
    if (!company) {
      alert("Please select a company");
      return;
    }

    try {
      setLoading(true);
      setData(null);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/company-preparation",
        { company },
        {
          headers: {
            authorization: token,
          },
        }
      );

      setData(response.data);
    } catch (error) {
      console.error("Company Preparation Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to load company preparation"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        .company-page {
          min-height: 100vh;
          padding: 45px 20px 70px;

          background:
            radial-gradient(
              circle at 10% 10%,
              rgba(99,102,241,0.14),
              transparent 25%
            ),
            radial-gradient(
              circle at 90% 15%,
              rgba(236,72,153,0.12),
              transparent 25%
            ),
            #f7f8ff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;
        }

        .company-container {
          max-width: 1100px;
          margin: auto;
        }

        /* ================= HEADER ================= */

        .company-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .company-badge {
          display: inline-block;
          padding: 9px 17px;
          border-radius: 30px;

          background: #ede9fe;
          color: #6d28d9;

          font-size: 13px;
          font-weight: 800;

          letter-spacing: 0.4px;
          margin-bottom: 15px;
        }

        .company-header h1 {
          margin: 0;

          font-size: clamp(34px, 5vw, 48px);

          color: #20203a;
        }

        .company-gradient {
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

        .company-header p {
          max-width: 720px;
          margin: 15px auto 0;

          color: #6b7082;
          font-size: 16px;
          line-height: 1.7;
        }

        /* ================= SELECT CARD ================= */

        .selection-card {
          background: rgba(255,255,255,0.95);

          border: 1px solid #e7e8f1;

          border-radius: 22px;

          padding: 30px;

          box-shadow:
            0 12px 35px
            rgba(30,35,80,0.07);

          margin-bottom: 35px;
        }

        .selection-title {
          display: flex;
          align-items: center;
          gap: 12px;

          margin-bottom: 20px;
        }

        .selection-icon {
          width: 48px;
          height: 48px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 14px;

          background:
            linear-gradient(
              135deg,
              #eef2ff,
              #f5e8ff
            );

          font-size: 24px;
        }

        .selection-title h2 {
          margin: 0;
          color: #292941;
          font-size: 22px;
        }

        .selection-title p {
          margin: 4px 0 0;
          color: #777b89;
          font-size: 13px;
        }

        .company-select {
          width: 100%;

          padding: 15px 16px;

          border-radius: 12px;

          border: 1px solid #dcdfea;

          background: #fafaff;

          color: #292941;

          font-size: 16px;

          outline: none;

          cursor: pointer;

          transition: 0.2s;
        }

        .company-select:focus {
          border-color: #6366f1;

          box-shadow:
            0 0 0 4px
            rgba(99,102,241,0.10);
        }

        .company-button {
          margin-top: 18px;

          width: 100%;

          padding: 14px 22px;

          border: none;

          border-radius: 12px;

          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed
            );

          color: white;

          font-size: 16px;

          font-weight: 700;

          cursor: pointer;

          box-shadow:
            0 10px 25px
            rgba(79,70,229,0.25);

          transition: 0.25s;
        }

        .company-button:hover:not(:disabled) {
          transform: translateY(-2px);

          box-shadow:
            0 15px 30px
            rgba(79,70,229,0.32);
        }

        .company-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        /* ================= RESULT HEADER ================= */

        .result-header {
          display: flex;
          align-items: center;
          justify-content: space-between;

          gap: 20px;

          margin-bottom: 25px;

          padding: 25px;

          border-radius: 20px;

          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed,
              #9333ea
            );

          color: white;

          box-shadow:
            0 15px 35px
            rgba(79,70,229,0.22);
        }

        .result-header h2 {
          margin: 0 0 6px;
          font-size: 28px;
        }

        .result-header p {
          margin: 0;
          opacity: 0.85;
          font-size: 14px;
        }

        .result-company-icon {
          width: 65px;
          height: 65px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 18px;

          background: rgba(255,255,255,0.18);

          font-size: 32px;
        }

        /* ================= SECTION ================= */

        .company-section {
          background: white;

          border: 1px solid #e7e8f1;

          border-radius: 20px;

          padding: 25px;

          margin-bottom: 22px;

          box-shadow:
            0 8px 25px
            rgba(30,35,80,0.05);
        }

        .section-heading {
          display: flex;
          align-items: center;
          gap: 10px;

          margin-bottom: 18px;
        }

        .section-heading h2 {
          margin: 0;

          color: #292941;

          font-size: 21px;
        }

        .overview-text {
          color: #686d7d;

          line-height: 1.8;

          font-size: 15px;

          margin: 0;
        }

        /* ================= INTERVIEW ROUNDS ================= */

        .round-grid {
          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 15px;
        }

        .round-card {
          position: relative;

          padding: 20px;

          border-radius: 15px;

          background: #fafaff;

          border: 1px solid #e8e8f2;

          transition: 0.25s;
        }

        .round-card:hover {
          transform: translateY(-3px);

          box-shadow:
            0 10px 25px
            rgba(30,35,80,0.08);
        }

        .round-number {
          display: inline-block;

          padding: 5px 10px;

          border-radius: 20px;

          background: #ede9fe;

          color: #6d28d9;

          font-size: 12px;

          font-weight: 800;

          margin-bottom: 10px;
        }

        .round-card strong {
          display: block;

          color: #292941;

          font-size: 17px;

          margin-bottom: 8px;
        }

        .round-card p {
          margin: 0;

          color: #777b89;

          font-size: 14px;

          line-height: 1.6;
        }

        /* ================= TOPIC LIST ================= */

        .topic-grid {
          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 10px;
        }

        .topic-item {
          padding: 13px 15px;

          border-radius: 11px;

          background: #f7f7ff;

          border: 1px solid #e7e8f2;

          color: #414158;

          font-size: 14px;

          transition: 0.2s;
        }

        .topic-item:hover {
          background: #eef2ff;

          border-color: #c7d2fe;

          transform: translateX(3px);
        }

        .topic-item::before {
          content: "✓";

          display: inline-flex;

          align-items: center;

          justify-content: center;

          width: 21px;
          height: 21px;

          margin-right: 8px;

          border-radius: 50%;

          background: #dcfce7;

          color: #16a34a;

          font-size: 12px;

          font-weight: bold;
        }

        /* ================= QUESTIONS ================= */

        .question-card {
          padding: 20px;

          margin-bottom: 13px;

          border-radius: 15px;

          background: #fafaff;

          border: 1px solid #e5e7f0;

          transition: 0.25s;
        }

        .question-card:hover {
          border-color: #c7d2fe;

          box-shadow:
            0 8px 20px
            rgba(30,35,80,0.06);
        }

        .question-number {
          color: #6366f1;

          font-weight: 800;

          margin-right: 5px;
        }

        .question-text {
          color: #292941;

          font-weight: 700;

          line-height: 1.5;

          margin-bottom: 13px;
        }

        .question-meta {
          display: flex;

          flex-wrap: wrap;

          gap: 8px;
        }

        .meta-tag {
          padding: 6px 10px;

          border-radius: 20px;

          background: #eef2ff;

          color: #4f46e5;

          font-size: 12px;

          font-weight: 700;
        }

        .meta-tag.year {
          background: #fff7ed;
          color: #ea580c;
        }

        .meta-tag.round {
          background: #fce7f3;
          color: #db2777;
        }

        /* ================= EMPTY ================= */

        .empty-message {
          text-align: center;

          padding: 30px;

          color: #777b89;
        }

        /* ================= RESPONSIVE ================= */

        @media (max-width: 700px) {

          .company-page {
            padding: 30px 15px 50px;
          }

          .selection-card,
          .company-section {
            padding: 20px;
          }

          .round-grid,
          .topic-grid {
            grid-template-columns: 1fr;
          }

          .result-header {
            align-items: flex-start;
          }

          .result-company-icon {
            width: 52px;
            height: 52px;
            font-size: 25px;
          }

        }

      `}</style>

      <div className="company-page">

        <div className="company-container">

          {/* ================= HEADER ================= */}

          <div className="company-header">

            <span className="company-badge">
              🏢 COMPANY-SPECIFIC PREPARATION
            </span>

            <h1>
              Prepare for Your{" "}
              <span className="company-gradient">
                Dream Company
              </span>
            </h1>

            <p>
              Get company-specific interview rounds, DSA topics,
              core CS subjects and previous-year questions
              in one place.
            </p>

          </div>

          {/* ================= SELECTION ================= */}

          <div className="selection-card">

            <div className="selection-title">

              <div className="selection-icon">
                🎯
              </div>

              <div>
                <h2>Select Your Target Company</h2>

                <p>
                  Choose a company to view its preparation strategy.
                </p>
              </div>

            </div>

            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="company-select"
            >

              <option value="">
                Select Company
              </option>

              {companies.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

            <button
              onClick={loadPreparation}
              disabled={loading}
              className="company-button"
            >
              {loading
                ? "⏳ Loading Preparation..."
                : "🚀 Start Company Preparation"}
            </button>

          </div>

          {/* ================= RESULT ================= */}

          {data && (

            <div>

              {/* RESULT HEADER */}

              <div className="result-header">

                <div>

                  <h2>
                    🎯 {data.company}
                  </h2>

                  <p>
                    Your company-specific placement preparation plan
                  </p>

                </div>

                <div className="result-company-icon">
                  🏢
                </div>

              </div>

              {/* ================= OVERVIEW ================= */}

              <div className="company-section">

                <div className="section-heading">

                  <span>🏢</span>

                  <h2>
                    Company Overview
                  </h2>

                </div>

                <p className="overview-text">
                  {data.overview}
                </p>

              </div>

              {/* ================= INTERVIEW PROCESS ================= */}

              <div className="company-section">

                <div className="section-heading">

                  <span>📋</span>

                  <h2>
                    Interview Process
                  </h2>

                </div>

                <div className="round-grid">

                  {data.interviewRounds?.map(
                    (round, index) => (

                      <div
                        key={index}
                        className="round-card"
                      >

                        <span className="round-number">
                          ROUND {index + 1}
                        </span>

                        <strong>
                          {round.name}
                        </strong>

                        <p>
                          {round.description}
                        </p>

                      </div>

                    )
                  )}

                </div>

              </div>

              {/* ================= DSA ================= */}

              <div className="company-section">

                <div className="section-heading">

                  <span>💻</span>

                  <h2>
                    Important DSA Topics
                  </h2>

                </div>

                <div className="topic-grid">

                  {data.dsaTopics?.map(
                    (topic, index) => (

                      <div
                        key={index}
                        className="topic-item"
                      >
                        {topic}
                      </div>

                    )
                  )}

                </div>

              </div>

              {/* ================= CORE ================= */}

              <div className="company-section">

                <div className="section-heading">

                  <span>📚</span>

                  <h2>
                    Core CS Topics
                  </h2>

                </div>

                <div className="topic-grid">

                  {data.coreTopics?.map(
                    (topic, index) => (

                      <div
                        key={index}
                        className="topic-item"
                      >
                        {topic}
                      </div>

                    )
                  )}

                </div>

              </div>

              {/* ================= PREVIOUS QUESTIONS ================= */}

              <div className="company-section">

                <div className="section-heading">

                  <span>❓</span>

                  <h2>
                    Previous-Year Questions
                  </h2>

                </div>

                {data.previousYearQuestions?.map(
                  (question, index) => (

                    <div
                      key={index}
                      className="question-card"
                    >

                      <div className="question-text">

                        <span className="question-number">
                          {index + 1}.
                        </span>

                        {question.question}

                      </div>

                      <div className="question-meta">

                        <span className="meta-tag">
                          📌 {question.topic}
                        </span>

                        <span className="meta-tag year">
                          📅 {question.year}
                        </span>

                        <span className="meta-tag round">
                          🎯 {question.round}
                        </span>

                      </div>

                    </div>

                  )
                )}

              </div>

              {/* ================= FREQUENTLY ASKED ================= */}

              <div className="company-section">

                <div className="section-heading">

                  <span>🔥</span>

                  <h2>
                    Frequently Asked Topics
                  </h2>

                </div>

                <div className="topic-grid">

                  {data.frequentlyAsked?.map(
                    (item, index) => (

                      <div
                        key={index}
                        className="topic-item"
                      >
                        {item}
                      </div>

                    )
                  )}

                </div>

              </div>

            </div>

          )}

        </div>

      </div>
    </>
  );
}