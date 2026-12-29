import React, { useEffect, useState } from "react";
import axios from "axios";

function CoreSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/core-subjects",
        {
          headers: {
            authorization: token,
          },
        }
      );

      setSubjects(res.data);
    } catch (error) {
      console.error("Failed to fetch subjects:", error);
      alert("Failed to load core subjects");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <style>{`
          .core-loading {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f7f8ff;
            font-family: Arial, Helvetica, sans-serif;
            color: #4f46e5;
          }
        `}</style>

        <div className="core-loading">
          <h2>📚 Loading subjects...</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        .core-page {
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
            radial-gradient(
              circle at 50% 100%,
              rgba(6,182,212,0.08),
              transparent 30%
            ),
            #f7f8ff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;
        }

        .core-container {
          max-width: 1100px;
          margin: auto;
        }

        /* ================= HEADER ================= */

        .core-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .core-badge {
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

        .core-header h1 {
          margin: 0;

          font-size: clamp(34px, 5vw, 48px);

          color: #20203a;
        }

        .core-gradient {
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

        .core-header p {
          max-width: 700px;

          margin: 15px auto 0;

          color: #6b7082;

          font-size: 16px;

          line-height: 1.7;
        }

        /* ================= SUBJECT GRID ================= */

        .subject-grid {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 22px;
        }

        .subject-card {
          position: relative;

          overflow: hidden;

          background: white;

          border-radius: 20px;

          padding: 28px;

          border: 1px solid #e7e8f1;

          box-shadow:
            0 8px 25px
            rgba(30,35,80,0.055);

          cursor: pointer;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .subject-card::before {
          content: "";

          position: absolute;

          left: 0;
          top: 0;

          width: 100%;
          height: 5px;

          background:
            linear-gradient(
              90deg,
              #4f46e5,
              #9333ea,
              #ec4899
            );
        }

        .subject-card:hover {
          transform: translateY(-7px);

          box-shadow:
            0 18px 38px
            rgba(30,35,80,0.12);
        }

        .subject-icon {
          width: 58px;
          height: 58px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 16px;

          background:
            linear-gradient(
              135deg,
              #eef2ff,
              #f5e8ff
            );

          font-size: 28px;

          margin-bottom: 20px;
        }

        .subject-card h2 {
          margin: 0 0 9px;

          color: #292941;

          font-size: 21px;
        }

        .subject-card p {
          margin: 0 0 22px;

          color: #777b89;

          font-size: 14px;
        }

        .subject-button {
          border: none;

          padding: 11px 17px;

          border-radius: 10px;

          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed
            );

          color: white;

          font-weight: 700;

          cursor: pointer;

          transition: 0.25s;
        }

        .subject-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 18px
            rgba(79,70,229,0.25);
        }

        /* ================= TOPIC PAGE ================= */

        .back-button {
          border: 1px solid #dcdfea;

          padding: 11px 18px;

          border-radius: 10px;

          background: white;

          color: #414158;

          font-weight: 700;

          cursor: pointer;

          margin-bottom: 25px;

          transition: 0.2s;
        }

        .back-button:hover {
          background: #eef2ff;

          border-color: #c7d2fe;

          color: #4f46e5;
        }

        .topic-header {
          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed,
              #9333ea
            );

          color: white;

          padding: 28px;

          border-radius: 20px;

          margin-bottom: 25px;

          box-shadow:
            0 15px 35px
            rgba(79,70,229,0.20);
        }

        .topic-header h1 {
          margin: 0;

          font-size: 30px;
        }

        .topic-header p {
          margin: 8px 0 0;

          opacity: 0.85;

          font-size: 14px;
        }

        /* ================= TOPIC CARD ================= */

        .topic-card {
          background: white;

          border: 1px solid #e7e8f1;

          border-radius: 20px;

          padding: 28px;

          margin-bottom: 22px;

          box-shadow:
            0 8px 25px
            rgba(30,35,80,0.05);
        }

        .topic-title {
          display: flex;

          align-items: center;

          gap: 12px;

          margin-bottom: 25px;
        }

        .topic-number {
          width: 38px;
          height: 38px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 12px;

          background: #ede9fe;

          color: #6d28d9;

          font-weight: 800;
        }

        .topic-title h2 {
          margin: 0;

          color: #292941;

          font-size: 22px;
        }

        /* ================= CONTENT SECTIONS ================= */

        .content-section {
          padding: 20px;

          border-radius: 15px;

          background: #fafaff;

          border: 1px solid #e8e8f2;

          margin-bottom: 16px;
        }

        .content-section h3 {
          margin: 0 0 12px;

          color: #35354d;

          font-size: 17px;
        }

        .notes-text {
          margin: 0;

          color: #686d7d;

          line-height: 1.8;

          font-size: 14px;

          white-space: pre-line;
        }

        /* ================= RESOURCE BUTTONS ================= */

        .resource-buttons {
          display: flex;

          flex-wrap: wrap;

          gap: 10px;
        }

        .resource-button {
          display: inline-block;

          padding: 11px 17px;

          border-radius: 10px;

          color: white;

          text-decoration: none;

          font-size: 14px;

          font-weight: 700;

          transition: 0.25s;
        }

        .video-button {
          background:
            linear-gradient(
              135deg,
              #ef4444,
              #dc2626
            );
        }

        .pdf-button {
          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #7c3aed
            );
        }

        .resource-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 18px
            rgba(30,35,80,0.15);
        }

        .unavailable {
          margin: 0;

          color: #9295a2;

          font-size: 14px;
        }

        /* ================= QUESTIONS ================= */

        .question-list {
          display: flex;

          flex-direction: column;

          gap: 10px;

          padding: 0;

          margin: 0;

          list-style: none;
        }

        .question-item {
          padding: 13px 15px;

          border-radius: 11px;

          background: white;

          border: 1px solid #e5e7f0;

          color: #55596b;

          font-size: 14px;

          line-height: 1.5;
        }

        .question-item::before {
          content: "❓";

          margin-right: 9px;
        }

        /* ================= RESPONSIVE ================= */

        @media (max-width: 850px) {

          .subject-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

        }

        @media (max-width: 600px) {

          .core-page {
            padding: 30px 15px 50px;
          }

          .subject-grid {
            grid-template-columns: 1fr;
          }

          .topic-card {
            padding: 20px;
          }

          .topic-title {
            align-items: flex-start;
          }

        }

      `}</style>

      <div className="core-page">

        <div className="core-container">

          {/* ================= SUBJECT LIST ================= */}

          {!selectedSubject ? (

            <>
              <div className="core-header">

                <span className="core-badge">
                  📚 PLACEMENT CORE SUBJECTS
                </span>

                <h1>
                  Master Your{" "}
                  <span className="core-gradient">
                    Core Subjects
                  </span>
                </h1>

                <p>
                  Learn important Computer Science subjects
                  with notes, video tutorials, PDFs and
                  interview questions for placement preparation.
                </p>

              </div>

              <div className="subject-grid">

                {subjects.map((subject) => (

                  <div
                    key={subject._id}
                    className="subject-card"
                    onClick={() =>
                      setSelectedSubject(subject)
                    }
                  >

                    <div className="subject-icon">
                      📚
                    </div>

                    <h2>
                      {subject.subject}
                    </h2>

                    <p>
                      {subject.topics?.length || 0} Topics
                    </p>

                    <button
                      className="subject-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSubject(subject);
                      }}
                    >
                      Start Learning →
                    </button>

                  </div>

                ))}

              </div>
            </>

          ) : (

            /* ================= TOPIC LIST ================= */

            <>

              <button
                className="back-button"
                onClick={() =>
                  setSelectedSubject(null)
                }
              >
                ⬅ Back to Subjects
              </button>

              <div className="topic-header">

                <h1>
                  📖 {selectedSubject.subject}
                </h1>

                <p>
                  {selectedSubject.topics?.length || 0} topics
                  available for your preparation
                </p>

              </div>

              {selectedSubject.topics?.map(
                (topic, index) => (

                  <div
                    key={index}
                    className="topic-card"
                  >

                    {/* TOPIC TITLE */}

                    <div className="topic-title">

                      <div className="topic-number">
                        {index + 1}
                      </div>

                      <h2>
                        {topic.name}
                      </h2>

                    </div>

                    {/* NOTES */}

                    <div className="content-section">

                      <h3>
                        📒 Notes
                      </h3>

                      <p className="notes-text">
                        {topic.notes}
                      </p>

                    </div>

                    {/* VIDEO */}

                    <div className="content-section">

                      <h3>
                        📺 Video Tutorial
                      </h3>

                      {topic.videoUrl ? (

                        <div className="resource-buttons">

                          <a
                            href={topic.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="resource-button video-button"
                          >
                            ▶ Watch Tutorial
                          </a>

                        </div>

                      ) : (

                        <p className="unavailable">
                          No video available
                        </p>

                      )}

                    </div>

                    {/* PDF */}

                    <div className="content-section">

                      <h3>
                        📕 Notes PDF
                      </h3>

                      {topic.notesUrl ? (

                        <div className="resource-buttons">

                          <a
                            href={topic.notesUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="resource-button pdf-button"
                          >
                            📄 Open Notes PDF
                          </a>

                        </div>

                      ) : (

                        <p className="unavailable">
                          PDF notes not available yet.
                        </p>

                      )}

                    </div>

                    {/* QUESTIONS */}

                    <div className="content-section">

                      <h3>
                        ❓ Interview Questions
                      </h3>

                      {topic.questions &&
                      topic.questions.length > 0 ? (

                        <ul className="question-list">

                          {topic.questions.map(
                            (question, qIndex) => (

                              <li
                                key={qIndex}
                                className="question-item"
                              >
                                {question}
                              </li>

                            )
                          )}

                        </ul>

                      ) : (

                        <p className="unavailable">
                          No interview questions available.
                        </p>

                      )}

                    </div>

                  </div>

                )
              )}

            </>

          )}

        </div>

      </div>
    </>
  );
}

export default CoreSubjects;