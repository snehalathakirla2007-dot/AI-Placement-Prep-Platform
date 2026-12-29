import React, { useState } from "react";
import "./ResumeAnalyzer.css";
import axios from "axios";

function ResumeAnalyzer({ onScoreUpdate }) {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const analyzeResume = async () => {
    if (!file) {
      alert("Please upload a PDF Resume");
      return;
    }

    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/upload-resume",
        formData,
        {
          headers: {
            authorization: token,
          },
        }
      );

      localStorage.setItem(
        "resumeAnalysis",
        JSON.stringify(res.data)
      );

      setResult(res.data);
      onScoreUpdate?.(res.data.score);
    } catch (err) {
      alert("Resume analysis failed");
    }
  };

  return (
    <div className="resume-page">

      {/* HEADER */}
      <div className="resume-header">
        <div className="resume-icon">📄</div>

        <div>
          <h1>AI Resume Analyzer</h1>
          <p>
            Analyze your resume and improve your ATS score
            for better placement opportunities.
          </p>
        </div>
      </div>

      {/* UPLOAD CARD */}
      <div className="resume-upload-card">

        <div className="upload-icon">
          📤
        </div>

        <h2>Upload Your Resume</h2>

        <p>
          Upload your resume in PDF format and let AI
          analyze your profile.
        </p>

        <label className="file-upload">

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
          />

          <span>
            📎 Choose PDF Resume
          </span>

        </label>

        {file && (
          <div className="selected-file">
            ✅ {file.name}
          </div>
        )}

        <button
          className="analyze-button"
          onClick={analyzeResume}
        >
          🤖 Analyze Resume
        </button>

      </div>

      {/* RESULT */}
      {result && (
        <div className="resume-results">

          {/* ATS SCORE */}
          <div className="score-card">

            <div>
              <p className="result-label">
                YOUR ATS SCORE
              </p>

              <h2>
                {result.score}
                <span>/100</span>
              </h2>

              <p className="score-message">
                {result.score >= 80
                  ? "Excellent resume! 🎉"
                  : result.score >= 60
                  ? "Good resume, but there is room for improvement."
                  : "Your resume needs improvement."}
              </p>
            </div>

            <div className="score-circle">
              <div>
                <strong>{result.score}</strong>
                <small>ATS</small>
              </div>
            </div>

          </div>

          {/* SOCIAL PROFILES */}
          <div className="result-grid">

            <div className="info-card">
              <div className="info-icon github">
                💻
              </div>

              <div>
                <h3>GitHub</h3>

                <p>
                  {result.github
                    ? "Available"
                    : "Not Found"}
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon linkedin">
                🔗
              </div>

              <div>
                <h3>LinkedIn</h3>

                <p>
                  {result.linkedin
                    ? "Available"
                    : "Not Found"}
                </p>
              </div>
            </div>

          </div>

          {/* SKILLS */}
          <div className="analysis-card">

            <h2>💻 Skills Analysis</h2>

            <div className="skills-section">

              <div className="skill-column">

                <h3 className="found-title">
                  ✅ Skills Found
                </h3>

                <div className="skill-list">

                  {result.foundSkills?.length > 0 ? (
                    result.foundSkills.map((skill, i) => (
                      <span
                        className="skill found"
                        key={i}
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No skills found.</p>
                  )}

                </div>

              </div>

              <div className="skill-column">

                <h3 className="missing-title">
                  ⚠️ Missing Skills
                </h3>

                <div className="skill-list">

                  {result.missingSkills?.length > 0 ? (
                    result.missingSkills.map((skill, i) => (
                      <span
                        className="skill missing"
                        key={i}
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No missing skills.</p>
                  )}

                </div>

              </div>

            </div>

          </div>

          {/* SECTION SCORES */}
          <div className="analysis-card">

            <h2>📊 ATS Section Scores</h2>

            <div className="section-scores">

              <div className="score-row">
                <span>Formatting</span>

                <div className="score-bar">
                  <div
                    style={{
                      width:
                        (result.formattingScore / 20) *
                          100 +
                        "%",
                    }}
                  />
                </div>

                <strong>
                  {result.formattingScore}/20
                </strong>
              </div>

              <div className="score-row">
                <span>Skills</span>

                <div className="score-bar">
                  <div
                    style={{
                      width:
                        (result.skillsScore / 20) *
                          100 +
                        "%",
                    }}
                  />
                </div>

                <strong>
                  {result.skillsScore}/20
                </strong>
              </div>

              <div className="score-row">
                <span>Projects</span>

                <div className="score-bar">
                  <div
                    style={{
                      width:
                        (result.projectScore / 25) *
                          100 +
                        "%",
                    }}
                  />
                </div>

                <strong>
                  {result.projectScore}/25
                </strong>
              </div>

              <div className="score-row">
                <span>Experience</span>

                <div className="score-bar">
                  <div
                    style={{
                      width:
                        (result.experienceScore / 20) *
                          100 +
                        "%",
                    }}
                  />
                </div>

                <strong>
                  {result.experienceScore}/20
                </strong>
              </div>

              <div className="score-row">
                <span>Education</span>

                <div className="score-bar">
                  <div
                    style={{
                      width:
                        (result.educationScore / 15) *
                          100 +
                        "%",
                    }}
                  />
                </div>

                <strong>
                  {result.educationScore}/15
                </strong>
              </div>

            </div>

          </div>

          {/* STRENGTHS & WEAKNESSES */}
          <div className="two-column">

            <div className="analysis-card strength-card">

              <h2>💪 Resume Strengths</h2>

              {result.strengths?.map((item, i) => (
                <div
                  className="feedback-item positive"
                  key={i}
                >
                  <span>✓</span>
                  {item}
                </div>
              ))}

            </div>

            <div className="analysis-card weakness-card">

              <h2>⚠️ Resume Weaknesses</h2>

              {result.weaknesses?.map((item, i) => (
                <div
                  className="feedback-item negative"
                  key={i}
                >
                  <span>!</span>
                  {item}
                </div>
              ))}

            </div>

          </div>

          {/* SUGGESTIONS */}
          <div className="analysis-card suggestions-card">

            <h2>💡 AI Suggestions</h2>

            {result.feedback?.map((item, i) => (
              <div
                className="suggestion-item"
                key={i}
              >
                <span>→</span>
                <p>{item}</p>
              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}

export default ResumeAnalyzer;