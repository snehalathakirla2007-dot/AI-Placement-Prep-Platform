import React, { useState } from "react";
import axios from "axios";

function Roadmap() {
  const [company, setCompany] = useState("");
  const [year, setYear] = useState("");
  const [skills, setSkills] = useState("");
  const [hours, setHours] = useState("");

  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async () => {
    if (!company || !year || !skills || !hours) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setRoadmap([]);

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/generate-roadmap",
        {
          goal: company,
          year: year,
          skills: skills,
          hoursPerDay: hours
        },
        {
          headers: {
            authorization: token
          }
        }
      );

      console.log("ROADMAP RESPONSE:", res.data);

      setRoadmap(res.data.roadmap);

    } catch (err) {
      console.error(
        "ROADMAP ERROR:",
        err.response?.data || err
      );

      alert(
        err.response?.data?.message ||
        "Failed to generate roadmap"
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

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          background: #f8f9ff;
        }

        .roadmap-page {
          min-height: 100vh;
          padding: 45px 25px 70px;

          background:
            radial-gradient(
              circle at 10% 10%,
              rgba(99, 102, 241, 0.15),
              transparent 25%
            ),
            radial-gradient(
              circle at 90% 15%,
              rgba(236, 72, 153, 0.12),
              transparent 25%
            ),
            radial-gradient(
              circle at 50% 100%,
              rgba(6, 182, 212, 0.10),
              transparent 30%
            ),
            #f8f9ff;
        }

        .roadmap-container {
          max-width: 1100px;
          margin: auto;
        }

        /* ================= HEADER ================= */

        .roadmap-header {
          text-align: center;
          margin-bottom: 35px;
        }

        .roadmap-badge {
          display: inline-block;
          padding: 9px 18px;
          border-radius: 30px;

          background: #ede9fe;
          color: #6d28d9;

          font-size: 13px;
          font-weight: 800;

          letter-spacing: 0.5px;
          margin-bottom: 16px;
        }

        .roadmap-title {
          margin: 0;

          font-size: clamp(36px, 5vw, 52px);
          font-weight: 800;

          color: #20203a;
        }

        .roadmap-title span {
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

        .roadmap-description {
          max-width: 700px;
          margin: 16px auto 0;

          color: #6b7082;
          font-size: 16px;
          line-height: 1.7;
        }

        /* ================= INPUT CARD ================= */

        .roadmap-form {
          background: rgba(255,255,255,0.95);

          border: 1px solid #e5e7f0;

          border-radius: 24px;

          padding: 35px;

          box-shadow:
            0 15px 45px rgba(30,35,80,0.08);

          margin-bottom: 45px;
        }

        .form-heading {
          display: flex;
          align-items: center;
          gap: 12px;

          margin-bottom: 25px;
        }

        .form-heading-icon {
          width: 48px;
          height: 48px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 14px;

          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #9333ea
            );

          color: white;
          font-size: 23px;

          box-shadow:
            0 8px 20px rgba(79,70,229,0.25);
        }

        .form-heading h2 {
          margin: 0;
          color: #25253d;
          font-size: 24px;
        }

        .form-heading p {
          margin: 4px 0 0;
          color: #777b89;
          font-size: 13px;
        }

        .roadmap-input-group {
          margin-bottom: 18px;
        }

        .roadmap-input-group label {
          display: block;

          margin-bottom: 8px;

          color: #35354d;

          font-size: 14px;
          font-weight: 700;
        }

        .roadmap-input,
        .roadmap-textarea {
          width: 100%;

          padding: 14px 16px;

          border: 1px solid #dfe1ec;

          border-radius: 12px;

          background: #fafbff;

          color: #292941;

          font-size: 15px;

          outline: none;

          transition: 0.25s;
        }

        .roadmap-input:focus,
        .roadmap-textarea:focus {
          border-color: #6366f1;

          background: white;

          box-shadow:
            0 0 0 4px rgba(99,102,241,0.10);
        }

        .roadmap-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .form-row {
          display: grid;

          grid-template-columns: 1fr 1fr;

          gap: 18px;
        }

        .generate-button {
          width: 100%;

          margin-top: 8px;

          padding: 15px 24px;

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
            0 12px 25px
            rgba(79,70,229,0.25);

          transition: 0.25s;
        }

        .generate-button:hover:not(:disabled) {
          transform: translateY(-2px);

          box-shadow:
            0 17px 32px
            rgba(79,70,229,0.32);
        }

        .generate-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* ================= LOADING ================= */

        .loading-box {
          background: white;

          border: 1px solid #e5e7f0;

          border-radius: 20px;

          padding: 35px;

          text-align: center;

          box-shadow:
            0 10px 30px rgba(30,35,80,0.06);

          margin-bottom: 35px;
        }

        .loading-icon {
          font-size: 42px;

          animation: loadingFloat 1.5s ease-in-out infinite;
        }

        @keyframes loadingFloat {
          0%,100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        .loading-box h3 {
          margin: 12px 0 5px;
          color: #292941;
        }

        .loading-box p {
          margin: 0;
          color: #777b89;
        }

        /* ================= ROADMAP RESULT ================= */

        .result-heading {
          text-align: center;

          margin-bottom: 30px;
        }

        .result-heading h2 {
          margin: 0 0 8px;

          color: #25253d;

          font-size: 32px;
        }

        .result-heading p {
          margin: 0;

          color: #777b89;
          font-size: 14px;
        }

        .phase-card {
          position: relative;

          background: white;

          border: 1px solid #e5e7f0;

          border-radius: 22px;

          padding: 28px;

          margin-bottom: 25px;

          box-shadow:
            0 10px 30px
            rgba(30,35,80,0.06);

          overflow: hidden;

          transition: 0.25s;
        }

        .phase-card:hover {
          transform: translateY(-4px);

          box-shadow:
            0 18px 38px
            rgba(30,35,80,0.10);
        }

        .phase-card::before {
          content: "";

          position: absolute;

          left: 0;
          top: 0;

          width: 6px;
          height: 100%;

          background:
            linear-gradient(
              180deg,
              #4f46e5,
              #9333ea,
              #ec4899
            );
        }

        .phase-header {
          display: flex;

          justify-content: space-between;

          align-items: center;

          gap: 20px;

          padding-bottom: 20px;

          border-bottom: 1px solid #eeeef5;

          margin-bottom: 24px;
        }

        .phase-number {
          display: inline-block;

          padding: 6px 12px;

          border-radius: 20px;

          background: #ede9fe;

          color: #6d28d9;

          font-size: 12px;

          font-weight: 800;

          margin-bottom: 8px;
        }

        .phase-header h2 {
          margin: 0;

          color: #292941;

          font-size: 24px;
        }

        .duration {
          flex-shrink: 0;

          padding: 10px 15px;

          border-radius: 10px;

          background: #f1f2f8;

          color: #4f46e5;

          font-weight: 700;

          font-size: 13px;
        }

        .phase-section {
          margin-bottom: 25px;
        }

        .phase-section:last-child {
          margin-bottom: 0;
        }

        .phase-section h3 {
          margin: 0 0 12px;

          color: #34344c;

          font-size: 17px;
        }

        .phase-list {
          margin: 0;

          padding: 0;

          list-style: none;

          display: grid;

          gap: 9px;
        }

        .phase-list li {
          padding: 11px 14px;

          background: #f8f9fd;

          border: 1px solid #eceef5;

          border-radius: 10px;

          color: #62677a;

          font-size: 14px;

          line-height: 1.5;
        }

        .phase-list li::before {
          content: "✓";

          color: #6366f1;

          font-weight: 800;

          margin-right: 9px;
        }

        /* ================= RESPONSIVE ================= */

        @media (max-width: 700px) {

          .roadmap-page {
            padding: 30px 15px 50px;
          }

          .roadmap-form {
            padding: 23px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .phase-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .duration {
            align-self: flex-start;
          }

          .phase-card {
            padding: 22px;
          }

          .result-heading h2 {
            font-size: 27px;
          }

        }

      `}</style>

      <div className="roadmap-page">

        <div className="roadmap-container">

          {/* ================= HEADER ================= */}

          <div className="roadmap-header">

            <span className="roadmap-badge">
              ✨ AI POWERED CAREER PLANNING
            </span>

            <h1 className="roadmap-title">
              Build Your{" "}
              <span>Career Roadmap</span>
            </h1>

            <p className="roadmap-description">
              Generate a personalized preparation roadmap based
              on your career goal, current skills and available
              study time.
            </p>

          </div>


          {/* ================= FORM ================= */}

          <div className="roadmap-form">

            <div className="form-heading">

              <div className="form-heading-icon">
                🎯
              </div>

              <div>
                <h2>Your Preparation Details</h2>
                <p>
                  Tell us about your current preparation
                </p>
              </div>

            </div>


            <div className="roadmap-input-group">

              <label>
                🎯 Dream Company / Career Goal
              </label>

              <input
                className="roadmap-input"
                type="text"
                placeholder="Example: Google / Java Full Stack Developer"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />

            </div>


            <div className="form-row">

              <div className="roadmap-input-group">

                <label>
                  🎓 Current Year
                </label>

                <input
                  className="roadmap-input"
                  type="text"
                  placeholder="Example: 3rd Year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                />

              </div>


              <div className="roadmap-input-group">

                <label>
                  ⏰ Study Hours Per Day
                </label>

                <input
                  className="roadmap-input"
                  type="number"
                  placeholder="Example: 3"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />

              </div>

            </div>


            <div className="roadmap-input-group">

              <label>
                💻 Known Skills
              </label>

              <textarea
                className="roadmap-textarea"
                placeholder="Example: Java, React, SQL, DSA, Spring Boot..."
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                rows="5"
              />

            </div>


            <button
              className="generate-button"
              onClick={generateRoadmap}
              disabled={loading}
            >
              {loading
                ? "🤖 Generating Your Roadmap..."
                : "🚀 Generate AI Roadmap"}
            </button>

          </div>


          {/* ================= LOADING ================= */}

          {loading && (

            <div className="loading-box">

              <div className="loading-icon">
                🤖
              </div>

              <h3>
                AI is creating your roadmap...
              </h3>

              <p>
                Analyzing your goal, skills and study time.
              </p>

            </div>

          )}


          {/* ================= ROADMAP ================= */}

          {roadmap.length > 0 && (

            <div>

              <div className="result-heading">

                <h2>
                  🗺️ Your Personalized Roadmap
                </h2>

                <p>
                  Follow these phases step-by-step to reach
                  your career goal.
                </p>

              </div>


              {roadmap.map((phase, index) => (

                <div
                  key={index}
                  className="phase-card"
                >

                  <div className="phase-header">

                    <div>

                      <span className="phase-number">
                        PHASE {index + 1}
                      </span>

                      <h2>
                        {phase.phase}
                      </h2>

                    </div>

                    {phase.duration && (

                      <div className="duration">
                        ⏳ {phase.duration}
                      </div>

                    )}

                  </div>


                  {/* TOPICS */}

                  {phase.topics &&
                    phase.topics.length > 0 && (

                      <div className="phase-section">

                        <h3>
                          📚 Topics to Learn
                        </h3>

                        <ul className="phase-list">

                          {phase.topics.map(
                            (topic, topicIndex) => (

                              <li key={topicIndex}>
                                {topic}
                              </li>

                            )
                          )}

                        </ul>

                      </div>

                    )}


                  {/* TASKS */}

                  {phase.tasks &&
                    phase.tasks.length > 0 && (

                      <div className="phase-section">

                        <h3>
                          ✅ Tasks
                        </h3>

                        <ul className="phase-list">

                          {phase.tasks.map(
                            (task, taskIndex) => (

                              <li key={taskIndex}>
                                {task}
                              </li>

                            )
                          )}

                        </ul>

                      </div>

                    )}


                  {/* PROJECTS */}

                  {phase.projects &&
                    phase.projects.length > 0 && (

                      <div className="phase-section">

                        <h3>
                          💻 Projects
                        </h3>

                        <ul className="phase-list">

                          {phase.projects.map(
                            (project, projectIndex) => (

                              <li key={projectIndex}>
                                {project}
                              </li>

                            )
                          )}

                        </ul>

                      </div>

                    )}

                </div>

              ))}

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default Roadmap;