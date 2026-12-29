import ResetPassword from "./ResetPassword";
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import Login from "./Login";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";
import ResumeAnalyzer from "./ResumeAnalyzer";
import Interview from "./pages/Interview";
import Roadmap from "./pages/Roadmap";
import CompanyPreparation from "./pages/CompanyPreparation";

import CoreSubjects from "./pages/CoreSubjects";

import DSATracker from "./DSATracker";
ChartJS.register(ArcElement, Tooltip, Legend);


function App() {

  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [showLogin, setShowLogin] = useState(true);
  const [showForgot, setShowForgot] = useState(false);

  // ⭐ NEW STATE (for page navigation)
  const [page, setPage] = useState("dashboard");

  const [name, setName] = useState("");
  const [solved, setSolved] = useState("");
  const [total, setTotal] = useState("");
  const [topics, setTopics] = useState([]);
  const [editId, setEditId] = useState(null);
  const [resumeScore, setResumeScore] = useState(null);
  
const [profileOpen, setProfileOpen] = useState(false);
const [profilePage, setProfilePage] = useState(false);
const [isEditingProfile, setIsEditingProfile] = useState(false);
const [profile, setProfile] = useState({
  name: "",
  college: "",
  branch: "",
  graduationYear: "",
  email: "",
  isVerified: false,
});
const [profileLoading, setProfileLoading] = useState(false);
const [profileSaving, setProfileSaving] = useState(false);

  const getToken = () => localStorage.getItem("token");

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setLoggedIn(false);
  }, []);
  
const fetchProfile = async () => {
  setProfileLoading(true);

  try {
    const res = await axios.get("http://localhost:5000/my-profile", {
      headers: { authorization: getToken() },
    });

    setProfile(res.data);
  } catch (err) {
    if (err.response?.status === 401) {
      logout();
    } else {
      alert(err.response?.data?.message || "Could not load profile");
    }
  } finally {
    setProfileLoading(false);
  }
};

const saveProfile = async () => {
  setProfileSaving(true);

  try {
    const res = await axios.put(
      "http://localhost:5000/my-profile",
      {
        name: profile.name,
        college: profile.college,
        branch: profile.branch,
        graduationYear: profile.graduationYear,
      },
      { headers: { authorization: getToken() } }
    );

    setProfile(res.data.user);
    setIsEditingProfile(false);
    alert("Profile saved successfully!");
  } catch (err) {
    if (err.response?.status === 401) {
      logout();
    } else {
      alert(err.response?.data?.message || "Could not save profile");
    }
  } finally {
    setProfileSaving(false);
  }
};

  const fetchTopics = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/topics", {
        headers: { authorization: getToken() },
      });
      setTopics(res.data);
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  }, [logout]);

  useEffect(() => {
    if (loggedIn) {
      fetchTopics();
    }
  }, [loggedIn, fetchTopics]);

  const handleSubmit = async () => {
    if (!name.trim() || !solved || !total) return;

    try {
      if (editId) {
        await axios.put(
          `http://localhost:5000/update-topic/${editId}`,
          { name, solved: Number(solved), total: Number(total) },
          { headers: { authorization: getToken() } }
        );
        setEditId(null);
      } else {
        await axios.post(
          "http://localhost:5000/add-topic",
          { name, solved: Number(solved), total: Number(total) },
          { headers: { authorization: getToken() } }
        );
      }

      setName("");
      setSolved("");
      setTotal("");
      fetchTopics();

    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    }
  };

  const deleteTopic = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/delete-topic/${id}`,
        { headers: { authorization: getToken() } }
      );
      fetchTopics();
    } catch {
      alert("Delete failed");
    }
  };

  const startEdit = (topic) => {
    setName(topic.name);
    setSolved(topic.solved);
    setTotal(topic.total);
    setEditId(topic._id);
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/upload-resume",
        formData,
        {
          headers: {
            authorization: getToken(),
          },
        }
      );

      setResumeScore(res.data.score);

      alert(
        `Score: ${res.data.score}/100\n\n` +
        `Found Skills: ${res.data.foundSkills?.join(", ") || ""}\n\n` +
        `Missing Skills: ${res.data.missingSkills?.join(", ") || ""}\n\n` +
        `Suggestion: ${res.data.suggestion || ""}`
      );

    } catch (err) {
      alert(err.response?.data?.message || "Resume analysis failed");
    }
  };

  const chartData = {
    labels: topics.map((t) => t.name),
    datasets: [
      {
        label: "Solved Problems",
        data: topics.map((t) => t.solved),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4CAF50",
          "#9966FF",
        ],
      },
    ],
  };

  const isResetRoute = window.location.pathname.includes("reset-password");

  if (isResetRoute) {
    return <ResetPassword />;
  }

  if (!loggedIn) {

    if (showForgot) {
      return <ForgotPassword setShowForgot={setShowForgot} />;
    }

    return showLogin ? (
      <Login
        setLoggedIn={setLoggedIn}
        setShowLogin={setShowLogin}
        setShowForgot={setShowForgot}
      />
    ) : (
      <Register setShowLogin={setShowLogin} />
    );
  }
  // ================= MY PROFILE PAGE =================
if (profilePage) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f7ff",
      padding: "40px 20px",
      fontFamily: "Arial, Helvetica, sans-serif"
    }}>
      <div style={{
        maxWidth: "650px",
        margin: "auto",
        background: "white",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 8px 25px rgba(30,35,80,0.08)"
      }}>
        <button onClick={() => {
          setProfilePage(false);
          setIsEditingProfile(false);
        }}>
          ← Back to Dashboard
        </button>

        <h1>👤 My Profile</h1>

        {profileLoading ? <p>Loading profile...</p> : (
          <>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <h2>{profile.name || "Your Name"}</h2>

              {!isEditingProfile && (
                <button onClick={() => setIsEditingProfile(true)}>
                  ✏️ Edit Profile
                </button>
              )}
            </div>

            {[
              ["Name", "name", "Enter your name"],
              ["College", "college", "Enter your college"],
              ["Branch", "branch", "Enter your branch"],
              ["Graduation Year", "graduationYear", "Enter graduation year"]
            ].map(([label, key, placeholder]) => (
              <label key={key} style={{
                display: "block",
                marginBottom: "16px",
                fontWeight: 600
              }}>
                {label}
                <input
                  value={profile[key] || ""}
                  placeholder={placeholder}
                  readOnly={!isEditingProfile}
                  onChange={(e) => setProfile(prev => ({
                    ...prev,
                    [key]: e.target.value
                  }))}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "12px",
                    marginTop: "6px",
                    border: "1px solid #ddd",
                    borderRadius: "9px",
                    background: isEditingProfile ? "white" : "#f5f6fa"
                  }}
                />
              </label>
            ))}

            <p>Email: {profile.email || ""}</p>
            <p>
              Verification: {profile.isVerified ? "Verified ✓" : "Not verified"}
            </p>

            {isEditingProfile && (
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={saveProfile}
                  disabled={profileSaving}
                  style={{
                    padding: "12px 18px",
                    background: "#6545e8",
                    color: "white",
                    border: "none",
                    borderRadius: "9px",
                    cursor: "pointer"
                  }}
                >
                  {profileSaving ? "Saving..." : "Save Changes"}
                </button>

                <button onClick={() => {
                  setIsEditingProfile(false);
                  fetchProfile();
                }}>
                  Cancel
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
  
  // ================= MY ACTIVITY PAGE =================
  if (page === "activity") {
    const totalSolved = topics.reduce(
      (sum, topic) => sum + Number(topic.solved || 0),
      0
    );

    const totalProblems = topics.reduce(
      (sum, topic) => sum + Number(topic.total || 0),
      0
    );

    const progress = totalProblems > 0
      ? Math.round((totalSolved / totalProblems) * 100)
      : 0;

    return (
      <div
        style={{
          minHeight: "100vh",
          padding: "35px 20px",
          background: "#f5f7ff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ maxWidth: "1050px", margin: "auto" }}>
          <button
            onClick={() => setPage("dashboard")}
            style={{
              padding: "11px 18px",
              border: "none",
              borderRadius: "9px",
              background: "white",
              color: "#4f46e5",
              fontWeight: 700,
              cursor: "pointer",
              marginBottom: "25px",
            }}
          >
            ← Back to Dashboard
          </button>

          <h1 style={{ color: "#20203a", marginBottom: "8px" }}>
            📈 My Activity
          </h1>
          <p style={{ color: "#777b89", marginBottom: "28px" }}>
            Track your placement preparation progress in one place.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "18px",
            }}
          >
            {[
              {
                icon: "📚",
                title: "DSA Topics",
                value: topics.length,
                color: "#4f46e5",
              },
              {
                icon: "✅",
                title: "Problems Solved",
                value: totalSolved,
                color: "#059669",
              },
              {
                icon: "🎯",
                title: "Total Problems",
                value: totalProblems,
                color: "#0891b2",
              },
              {
                icon: "📄",
                title: "Resume Score",
                value: resumeScore == null
                  ? "Not analyzed"
                  : `${resumeScore}/100`,
                color: "#9333ea",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "18px",
                  border: "1px solid #e8e9f2",
                  boxShadow: "0 8px 25px rgba(30,35,80,0.05)",
                }}
              >
                <div style={{ fontSize: "27px" }}>{item.icon}</div>
                <p style={{ color: "#777b89", marginBottom: "8px" }}>
                  {item.title}
                </p>
                <h2 style={{ margin: 0, color: item.color }}>
                  {item.value}
                </h2>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "25px",
              background: "white",
              padding: "25px",
              borderRadius: "18px",
              border: "1px solid #e8e9f2",
            }}
          >
            <h2 style={{ color: "#292941", marginTop: 0 }}>
              Overall DSA Progress
            </h2>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
                color: "#55556f",
              }}
            >
              <span>{totalSolved} of {totalProblems} problems solved</span>
              <strong>{progress}%</strong>
            </div>

            <div
              style={{
                height: "12px",
                background: "#e9eaf5",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #4f46e5, #9333ea)",
                  borderRadius: "20px",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: "25px",
              background: "white",
              padding: "25px",
              borderRadius: "18px",
              border: "1px solid #e8e9f2",
            }}
          >
            <h2 style={{ color: "#292941", marginTop: 0 }}>
              Topic-wise Progress
            </h2>

            {topics.length === 0 ? (
              <p style={{ color: "#777b89" }}>
                No DSA topics yet. Add topics in DSA Tracker to see your activity.
              </p>
            ) : (
              topics.map((topic) => {
                const solvedCount = Number(topic.solved || 0);
                const totalCount = Number(topic.total || 0);
                const percentage = totalCount > 0
                  ? Math.min(
                      100,
                      Math.round((solvedCount / totalCount) * 100)
                    )
                  : 0;

                return (
                  <div key={topic._id} style={{ marginBottom: "22px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "10px",
                        marginBottom: "8px",
                      }}
                    >
                      <strong style={{ color: "#292941" }}>
                        {topic.name}
                      </strong>
                      <span style={{ color: "#777b89" }}>
                        {solvedCount}/{totalCount} ({percentage}%)
                      </span>
                    </div>

                    <div
                      style={{
                        height: "9px",
                        background: "#e9eaf5",
                        borderRadius: "20px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${percentage}%`,
                          height: "100%",
                          background: "#10b981",
                          borderRadius: "20px",
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  }

  // ================= RESUME PAGE =================
  if (page === "resume") {
    return (
      <div style={{ padding: "40px" }}>

        <button onClick={() => setPage("dashboard")}>
          ⬅ Back to Dashboard
        </button>

        <h1>📄 Resume Analyzer</h1>

        <ResumeAnalyzer
  onScoreUpdate={(score) => {
    setResumeScore(score);
  }}
/>

      </div>
    );
  }
// ================= INTERVIEW PAGE =================
if (page === "interview") {
  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => setPage("dashboard")}>
        ⬅ Back to Dashboard
      </button>

      <Interview />
    </div>
  );
}
// ================= AI ROADMAP PAGE =================
if (page === "roadmap") {
  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => setPage("dashboard")}>
        ⬅ Back to Dashboard
      </button>

      <Roadmap />
    </div>
  );
}
// ================= COMPANY PREPARATION PAGE =================
if (page === "company") {
  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => setPage("dashboard")}>
        ⬅ Back to Dashboard
      </button>

      <CompanyPreparation />
    </div>
  );
}
// ================= CORE SUBJECTS PAGE =================
if (page === "core") {
  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => setPage("dashboard")}>
        ⬅ Back to Dashboard
      </button>

      <CoreSubjects />
    </div>
  );
}

  // ================= DSA TRACKER PAGE =================
 // ================= DSA TRACKER PAGE =================
if (page === "tracker") {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background:
          "linear-gradient(135deg, #f5f7ff 0%, #eef2ff 50%, #faf5ff 100%)",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <button
        onClick={() => setPage("dashboard")}
        style={{
          border: "none",
          background: "white",
          color: "#4f46e5",
          padding: "10px 18px",
          borderRadius: "10px",
          fontWeight: "700",
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          marginBottom: "25px",
        }}
      >
        ⬅ Back to Dashboard
      </button>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "35px",
            boxShadow: "0 12px 35px rgba(30,35,80,0.08)",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "16px",
                background:
                  "linear-gradient(135deg, #4f46e5, #7c3aed)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "27px",
              }}
            >
              📊
            </div>

            <div>
              <h1
                style={{
                  margin: 0,
                  color: "#20203a",
                  fontSize: "32px",
                }}
              >
                DSA Tracker
              </h1>

              <p
                style={{
                  margin: "6px 0 0",
                  color: "#777b89",
                }}
              >
                Track your coding progress and improve your DSA skills.
              </p>
            </div>
          </div>
        </div>

        {/* ADD TOPIC */}

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "30px",
            boxShadow: "0 12px 35px rgba(30,35,80,0.08)",
            marginBottom: "25px",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#292941",
            }}
          >
            {editId ? "✏️ Update Topic" : "➕ Add DSA Topic"}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr auto",
              gap: "15px",
              alignItems: "center",
            }}
          >
            <input
              placeholder="Topic Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                fontSize: "15px",
                outline: "none",
              }}
            />

            <input
              placeholder="Solved"
              type="number"
              value={solved}
              onChange={(e) => setSolved(e.target.value)}
              style={{
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                fontSize: "15px",
                outline: "none",
              }}
            />

            <input
              placeholder="Total"
              type="number"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              style={{
                padding: "13px 15px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                fontSize: "15px",
                outline: "none",
              }}
            />

            <button
              onClick={handleSubmit}
              style={{
                border: "none",
                padding: "13px 22px",
                borderRadius: "10px",
                background:
                  "linear-gradient(135deg, #4f46e5, #7c3aed)",
                color: "white",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              {editId ? "Update" : "Add Topic"}
            </button>
          </div>
        </div>

        {/* TOPICS */}

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "30px",
            boxShadow: "0 12px 35px rgba(30,35,80,0.08)",
            marginBottom: "25px",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#292941",
            }}
          >
            📚 My Topics
          </h2>

          {topics.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px",
                color: "#777b89",
              }}
            >
              No topics added yet.
            </div>
          ) : (
            topics.map((t) => (
              <div
                key={t._id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px",
                  marginBottom: "12px",
                  borderRadius: "15px",
                  background: "#f8f9ff",
                  border: "1px solid #ececf5",
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: "0 0 6px",
                      color: "#292941",
                    }}
                  >
                    {t.name}
                  </h3>

                  <span
                    style={{
                      color: "#777b89",
                      fontSize: "14px",
                    }}
                  >
                    {t.solved} / {t.total} problems solved
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() => startEdit(t)}
                    style={{
                      border: "none",
                      background: "#eef2ff",
                      color: "#4f46e5",
                      padding: "9px 15px",
                      borderRadius: "8px",
                      fontWeight: "700",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTopic(t._id)}
                    style={{
                      border: "none",
                      background: "#fee2e2",
                      color: "#dc2626",
                      padding: "9px 15px",
                      borderRadius: "8px",
                      fontWeight: "700",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* CHART */}

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "30px",
            boxShadow: "0 12px 35px rgba(30,35,80,0.08)",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#292941",
            }}
          >
            📈 Progress Chart
          </h2>

          {topics.length > 0 ? (
            <div
              style={{
                maxWidth: "450px",
                margin: "0 auto",
              }}
            >
              <Pie data={chartData} />
            </div>
          ) : (
            <p style={{ color: "#777b89" }}>
              Add topics to see your progress chart.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

    // ================= DASHBOARD =================

  const dashboardCards = [
    {
      icon: "📊",
      title: "DSA Tracker",
      description: "Track your coding problems and monitor your DSA progress.",
      button: "Start Practicing",
      page: "tracker",
      gradient: "linear-gradient(135deg, #4f46e5, #6366f1)",
    },
    {
      icon: "📄",
      title: "Resume Analyzer",
      description: "Analyze your resume and identify skills that need improvement.",
      button: "Analyze Resume",
      page: "resume",
      gradient: "linear-gradient(135deg, #9333ea, #c026d3)",
    },
    {
      icon: "🎤",
      title: "AI Mock Interview",
      description: "Practice technical and HR interview questions with AI.",
      button: "Start Interview",
      page: "interview",
      gradient: "linear-gradient(135deg, #db2777, #f43f5e)",
    },
    {
      icon: "🗺️",
      title: "AI Roadmap",
      description: "Generate a personalized preparation roadmap for your career.",
      button: "Build Roadmap",
      page: "roadmap",
      gradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    },
    {
      icon: "🏢",
      title: "Company Preparation",
      description: "Prepare for company-specific tests, interviews and placements.",
      button: "Prepare Now",
      page: "company",
      gradient: "linear-gradient(135deg, #059669, #10b981)",
    },
 
    {
      icon: "📚",
      title: "Core Subjects",
      description: "Learn OOPS, DBMS, OS, CN and SQL for placement preparation.",
      button: "Start Learning",
      page: "core",
      gradient: "linear-gradient(135deg, #dc2626, #f97316)",
    },
  
  ];


  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          background: #f5f7ff;
        }

        .dashboard-page {
          min-height: 100vh;

          background:
            radial-gradient(
              circle at 10% 10%,
              rgba(99, 102, 241, 0.18),
              transparent 25%
            ),
            radial-gradient(
              circle at 90% 15%,
              rgba(236, 72, 153, 0.15),
              transparent 25%
            ),
            radial-gradient(
              circle at 50% 100%,
              rgba(6, 182, 212, 0.10),
              transparent 30%
            ),
            #f8f9ff;
        }

        /* ================= NAVBAR ================= */

        .dashboard-navbar {
          height: 76px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;

          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(15px);

          border-bottom: 1px solid #e8e8f2;

          position: sticky;
          top: 0;
          z-index: 100;
        }

        .dashboard-logo {
          display: flex;
          align-items: center;
          gap: 12px;

          font-size: 22px;
          font-weight: 800;
          color: #24243d;
        }

        .dashboard-logo-icon {
          width: 44px;
          height: 44px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background:
            linear-gradient(
              135deg,
              #4f46e5,
              #9333ea
            );

          color: white;

          font-size: 23px;

          box-shadow:
            0 8px 20px
            rgba(79,70,229,0.30);
        }

        .dashboard-profile {
          display: flex;
          align-items: center;
          gap: 10px;

          padding: 7px 15px 7px 7px;

          border-radius: 30px;

          background: #f1f2f8;

          color: #33334d;

          font-weight: 600;
        }

        .profile-icon {
          width: 36px;
          height: 36px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background:
            linear-gradient(
              135deg,
              #6366f1,
              #ec4899
            );

          color: white;
        }

        /* ================= HERO ================= */

        .dashboard-hero {
          max-width: 1250px;
          margin: auto;

          padding: 65px 25px 40px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          gap: 50px;
        }

        .hero-content {
          max-width: 720px;
        }

        .hero-badge {
          display: inline-block;

          padding: 9px 17px;

          border-radius: 30px;

          background: #ede9fe;

          color: #6d28d9;

          font-size: 13px;

          font-weight: 800;

          letter-spacing: 0.4px;

          margin-bottom: 18px;
        }

        .hero-title {
          margin: 0;

          font-size: clamp(40px, 5vw, 62px);

          line-height: 1.08;

          color: #20203a;
        }

        .gradient-heading {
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

        .hero-description {
          margin: 22px 0 30px;

          max-width: 650px;

          color: #6b7082;

          font-size: 18px;

          line-height: 1.7;
        }

        .start-button {
          border: none;

          padding: 15px 25px;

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
            0 12px 28px
            rgba(79,70,229,0.28);

          transition: 0.25s;
        }

        .start-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 17px 35px
            rgba(79,70,229,0.35);
        }

        /* ================= HERO VISUAL ================= */

        .hero-circle {
          width: 270px;
          height: 270px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background:
            linear-gradient(
              135deg,
              rgba(99,102,241,0.13),
              rgba(236,72,153,0.12)
            );

          border: 1px solid
            rgba(99,102,241,0.18);

          box-shadow:
            0 25px 70px
            rgba(70,60,150,0.13);

          font-size: 105px;

          animation: float 4s ease-in-out infinite;
        }

        @keyframes float {

          0%,100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }

        }

        /* ================= QUICK STATS ================= */

        .quick-stats {
          max-width: 1250px;

          margin: 0 auto 55px;

          padding: 0 25px;

          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 18px;
        }

        .quick-stat {
          background: white;

          border-radius: 18px;

          padding: 20px;

          display: flex;

          align-items: center;

          gap: 15px;

          border: 1px solid #e8e9f2;

          box-shadow:
            0 8px 25px
            rgba(30,35,80,0.05);

          transition: 0.25s;
        }

        .quick-stat:hover {
          transform: translateY(-4px);

          box-shadow:
            0 14px 30px
            rgba(30,35,80,0.09);
        }

        .quick-stat-icon {
          width: 52px;
          height: 52px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 14px;

          background: #f1f0ff;

          font-size: 24px;
        }

        .quick-stat h3 {
          margin: 0 0 5px;

          color: #25253d;

          font-size: 21px;
        }

        .quick-stat p {
          margin: 0;

          color: #777b89;

          font-size: 13px;
        }

        /* ================= TOOLS ================= */

        .dashboard-tools {
          max-width: 1250px;

          margin: auto;

          padding:
            0 25px 70px;
        }

        .tools-heading {
          text-align: center;

          margin-bottom: 32px;
        }

        .tools-heading h2 {
          margin: 0 0 8px;

          color: #24243d;

          font-size: 32px;
        }

        .tools-heading p {
          margin: 0;

          color: #777b89;

          font-size: 15px;
        }

        .dashboard-grid {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 22px;
        }

        /* ================= CARDS ================= */

        .dashboard-card {
          position: relative;

          overflow: hidden;

          background: white;

          border-radius: 20px;

          padding: 25px;

          min-height: 275px;

          border: 1px solid #e7e8f1;

          box-shadow:
            0 8px 25px
            rgba(30,35,80,0.055);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .dashboard-card:hover {
          transform: translateY(-8px);

          box-shadow:
            0 20px 40px
            rgba(30,35,80,0.13);
        }

        .dashboard-card::after {
          content: "";

          position: absolute;

          width: 100%;

          height: 5px;

          left: 0;

          top: 0;

          background: var(--card-gradient);
        }

        .tool-icon {
          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 16px;

          background: #f5f4ff;

          font-size: 28px;

          margin-bottom: 18px;

          transition: 0.3s;
        }

        .dashboard-card:hover .tool-icon {
          transform: scale(1.08);
        }

        .dashboard-card h3 {
          margin: 0 0 10px;

          color: #292941;

          font-size: 20px;
        }

        .dashboard-card p {
          margin: 0 0 22px;

          min-height: 66px;

          color: #777b89;

          font-size: 14px;

          line-height: 1.6;
        }

        .tool-button {
          border: none;

          padding: 11px 16px;

          border-radius: 9px;

          background: #f1f2f8;

          color: #34344c;

          font-weight: 700;

          cursor: pointer;

          transition: 0.25s;
        }

        .dashboard-card:hover .tool-button {
          background: var(--card-gradient);

          color: white;
        }

        /* ================= LOGOUT ================= */

        .dashboard-footer {
          text-align: center;

          padding: 35px 20px;

          background: #20203a;

          color: #bfc0d0;
        }

        .dashboard-footer strong {
          color: white;

          font-size: 16px;
        }

        .logout-button {
          margin-top: 18px;

          border: 1px solid #55556f;

          padding: 10px 22px;

          border-radius: 9px;

          background: transparent;

          color: white;

          cursor: pointer;

          font-weight: 600;

          transition: 0.25s;
        }

        .logout-button:hover {
          background: #ef4444;

          border-color: #ef4444;
        }

        /* ================= RESPONSIVE ================= */

        @media (max-width: 1050px) {

          .dashboard-grid {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .quick-stats {
            grid-template-columns:
              repeat(2, 1fr);
          }

          .hero-circle {
            width: 220px;
            height: 220px;
            font-size: 80px;
          }

        }

        @media (max-width: 700px) {

          .dashboard-navbar {
            padding: 0 20px;
          }

          .dashboard-profile {
            display: none;
          }

          .dashboard-hero {
            flex-direction: column;

            text-align: center;

            padding-top: 45px;
          }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-circle {
            width: 180px;
            height: 180px;
            font-size: 65px;
          }

          .quick-stats {
            grid-template-columns: 1fr;
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .tools-heading h2 {
            font-size: 27px;
          }

        }

      `}</style>

      <div className="dashboard-page">

        {/* ================= NAVBAR ================= */}

        <nav className="dashboard-navbar">

          <div className="dashboard-logo">

            <div className="dashboard-logo-icon">
              🚀
            </div>

            AI Placement Hub

          </div>

        
<div style={{ position: "relative" }}>
  <button
    type="button"
    className="dashboard-profile"
onClick={() => {
  setProfileOpen((prev) => !prev);
  fetchProfile();
}}
    aria-expanded={profileOpen}
    style={{ cursor: "pointer", border: "none" }}
  >
    <div className="profile-icon">👤</div>
{profile.name || "My Profile"}
  </button>

{profileOpen && (
  <div
    style={{
      position: "absolute",
      right: 0,
      top: "55px",
      width: "220px",
      padding: "12px",
      background: "white",
      border: "1px solid #e8e8f2",
      borderRadius: "12px",
      boxShadow: "0 12px 35px rgba(30,35,80,0.16)",
      zIndex: 200,
    }}
  >
    <button
      type="button"
      onClick={() => {
        setProfileOpen(false);
        setProfilePage(true);
        setIsEditingProfile(false);
        fetchProfile();
      }}
      style={{
        width: "100%",
        padding: "12px",
        border: "none",
        background: "#f8f9ff",
        borderRadius: "8px",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      👤 My Details
    </button>

    <button
      type="button"
      onClick={() => {
        setProfileOpen(false);
        setPage("activity");
      }}
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "8px",
        border: "none",
        background: "#f8f9ff",
        borderRadius: "8px",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      📈 My Activity
    </button>

    <button
      type="button"
      onClick={() => {
        setProfileOpen(false);
        logout();
      }}
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "8px",
        border: "none",
        background: "#fff1f1",
        borderRadius: "8px",
        cursor: "pointer",
        textAlign: "left",
        color: "#c62828",
      }}
    >
      🚪 Logout
    </button>
  </div>
)}
</div>

        </nav>


        {/* ================= HERO ================= */}

        <section className="dashboard-hero">

          <div className="hero-content">

            <span className="hero-badge">
              ✨ YOUR PLACEMENT JOURNEY STARTS HERE
            </span>

            <h1 className="hero-title">

              Prepare Smarter.
              <br />

              Get{" "}

              <span className="gradient-heading">
                Placement Ready.
              </span>

            </h1>

            <p className="hero-description">
Your complete AI-powered placement
preparation platform. Practice DSA,
improve your resume, prepare for
interviews and build your career roadmap.

            </p>

            <button
              className="start-button"
              onClick={() => setPage("tracker")}
            >
              🚀 Start Preparation
            </button>

          </div>


          <div className="hero-circle">
            🎓
          </div>

        </section>


        {/* ================= QUICK STATS ================= */}

        <section className="quick-stats">

          <div className="quick-stat">

            <div className="quick-stat-icon">
              📊
            </div>

            <div>
              <h3>DSA</h3>
              <p>Track your coding progress</p>
            </div>

          </div>


          <div className="quick-stat">

            <div className="quick-stat-icon">
              🤖
            </div>

            <div>
              <h3>AI Powered</h3>
              <p>Smart placement preparation</p>
            </div>

          </div>


          <div className="quick-stat">

            <div className="quick-stat-icon">
              🛠️
            </div>

            <div>
              <h3>{dashboardCards.length} Tools</h3>
              <p>Complete placement toolkit</p>
            </div>

          </div>


          <div className="quick-stat">

            <div className="quick-stat-icon">
              🎯
            </div>

            <div>
              <h3>Career Focused</h3>
              <p>Prepare for your dream job</p>
            </div>

          </div>

        </section>


        {/* ================= TOOLS ================= */}

        <section className="dashboard-tools">

          <div className="tools-heading">

            <h2>
              Everything You Need
            </h2>

            <p>
              Practice • Prepare • Improve • Get Hired
            </p>

          </div>


          <div className="dashboard-grid">

            {dashboardCards.map((card) => (

              <div
                key={card.title}
                className="dashboard-card"
                style={{
                  "--card-gradient": card.gradient,
                }}
              >

                <div className="tool-icon">
                  {card.icon}
                </div>

                <h3>
                  {card.title}
                </h3>

                <p>
                  {card.description}
                </p>

                <button
                  className="tool-button"
                  onClick={() => setPage(card.page)}
                >
                  {card.button} →
                </button>

              </div>

            ))}

          </div>

        </section>


        {/* ================= FOOTER ================= */}

        <footer className="dashboard-footer">

          <strong>
            🚀 AI Placement Hub
          </strong>

          <br />

          <span>
            Prepare • Practice • Improve • Get Hired
          </span>

          <br />

          <button
            className="logout-button"
            onClick={logout}
          >
            Logout
          </button>

        </footer>

      </div>
    </>
  );
}

export default App;