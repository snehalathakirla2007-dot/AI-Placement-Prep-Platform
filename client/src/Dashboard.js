import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      icon: "📊",
      title: "DSA Tracker",
      description: "Track your coding practice, solved problems and progress.",
      button: "Start Practicing",
      path: "/dsa-tracker",
      color: "blue",
    },
    {
      icon: "📄",
      title: "Resume Analyzer",
      description: "Analyze your resume and discover skills you need to improve.",
      button: "Analyze Resume",
      path: "/resume-analyzer",
      color: "purple",
    },
    {
      icon: "🎤",
      title: "AI Mock Interview",
      description: "Practice technical and HR interviews with AI-powered questions.",
      button: "Start Interview",
      path: "/interview",
      color: "pink",
    },
    {
      icon: "🗺️",
      title: "AI Roadmap",
      description: "Generate a personalized roadmap based on your career goal.",
      button: "Build Roadmap",
      path: "/roadmap",
      color: "orange",
    },
    {
      icon: "🏢",
      title: "Company Preparation",
      description: "Prepare for company-specific tests, interviews and hiring rounds.",
      button: "Prepare Now",
      path: "/company",
      color: "green",
    },
    {
      icon: "💼",
      title: "Internship Updates",
      description: "Find internships related to your selected role and skills.",
      button: "Explore Internships",
      path: "/internships",
      color: "cyan",
    },
    {
      icon: "📚",
      title: "Core Subjects",
      description: "Improve OOPS, DBMS, OS, CN and SQL for placement interviews.",
      button: "Start Learning",
      path: "/core-subjects",
      color: "red",
    },
    {
      icon: "🤖",
      title: "AI Job Recommendation",
      description: "Discover job opportunities based on your skills and profile.",
      button: "Find Jobs",
      path: "/jobs",
      color: "indigo",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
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
          background: #f6f7fb;
        }

        .dashboard {
          min-height: 100vh;
          background:
            radial-gradient(
              circle at 5% 5%,
              rgba(99, 102, 241, 0.12),
              transparent 25%
            ),
            radial-gradient(
              circle at 95% 10%,
              rgba(236, 72, 153, 0.10),
              transparent 25%
            ),
            #f7f8fc;
        }

        /* ================= NAVBAR ================= */

        .navbar {
          height: 72px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(15px);
          border-bottom: 1px solid #e7e8f0;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 21px;
          font-weight: 800;
          color: #20203a;
        }

        .logo-icon {
          width: 42px;
          height: 42px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          background: linear-gradient(
            135deg,
            #6366f1,
            #a855f7,
            #ec4899
          );
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.25);
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .dashboard-link {
          font-size: 14px;
          font-weight: 700;
          color: #6366f1;
        }

        .profile {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 6px 13px 6px 6px;
          border-radius: 30px;
          background: #f1f2f8;
          color: #303044;
          font-size: 14px;
          font-weight: 700;
        }

        .profile-circle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #6366f1,
            #ec4899
          );
          color: white;
        }

        /* ================= HERO ================= */

        .hero {
          max-width: 1250px;
          margin: auto;
          padding: 60px 25px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .hero-text {
          max-width: 750px;
        }

        .welcome {
          display: inline-block;
          padding: 8px 15px;
          border-radius: 30px;
          background: #eeeafe;
          color: #6d28d9;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.3px;
          margin-bottom: 18px;
        }

        .hero h1 {
          margin: 0;
          font-size: clamp(40px, 5vw, 60px);
          line-height: 1.08;
          color: #20203a;
          letter-spacing: -1.5px;
        }

        .gradient-text {
          background: linear-gradient(
            90deg,
            #6366f1,
            #a855f7,
            #ec4899
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero p {
          margin: 20px 0 28px;
          max-width: 650px;
          color: #6b6f80;
          font-size: 17px;
          line-height: 1.7;
        }

        .hero-button {
          border: none;
          padding: 14px 24px;
          border-radius: 12px;
          background: linear-gradient(
            135deg,
            #6366f1,
            #8b5cf6
          );
          color: white;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(99, 102, 241, 0.25);
          transition: 0.25s ease;
        }

        .hero-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(99, 102, 241, 0.35);
        }

        .hero-visual {
          width: 230px;
          height: 230px;
          min-width: 230px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 90px;
          background: linear-gradient(
            135deg,
            rgba(99, 102, 241, 0.12),
            rgba(236, 72, 153, 0.12)
          );
          border: 1px solid rgba(99, 102, 241, 0.15);
          box-shadow: 0 25px 60px rgba(80, 70, 150, 0.12);
        }

        /* ================= STATS ================= */

        .stats {
          max-width: 1250px;
          margin: 0 auto 50px;
          padding: 0 25px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .stat {
          background: white;
          border-radius: 18px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          border: 1px solid #e8e9f1;
          box-shadow: 0 8px 25px rgba(30, 35, 80, 0.05);
          transition: 0.25s ease;
        }

        .stat:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(30, 35, 80, 0.09);
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          min-width: 50px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          background: #f0efff;
        }

        .stat h3 {
          margin: 0 0 5px;
          color: #25253d;
          font-size: 20px;
        }

        .stat p {
          margin: 0;
          color: #777b89;
          font-size: 13px;
        }

        /* ================= TOOLS ================= */

        .section {
          max-width: 1250px;
          margin: auto;
          padding: 0 25px 75px;
        }

        .section-heading {
          margin-bottom: 30px;
        }

        .section-heading h2 {
          margin: 0 0 8px;
          color: #20203a;
          font-size: 31px;
        }

        .section-heading p {
          margin: 0;
          color: #777b89;
          font-size: 15px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .card {
          position: relative;
          overflow: hidden;
          min-height: 275px;
          padding: 25px;
          background: white;
          border-radius: 20px;
          border: 1px solid #e7e8f0;
          box-shadow: 0 8px 25px rgba(30, 35, 80, 0.055);
          transition: all 0.3s ease;
        }

        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(30, 35, 80, 0.12);
        }

        .card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
        }

        .blue::before {
          background: linear-gradient(90deg, #3b82f6, #6366f1);
        }

        .purple::before {
          background: linear-gradient(90deg, #8b5cf6, #a855f7);
        }

        .pink::before {
          background: linear-gradient(90deg, #ec4899, #f43f5e);
        }

        .orange::before {
          background: linear-gradient(90deg, #f97316, #f59e0b);
        }

        .green::before {
          background: linear-gradient(90deg, #10b981, #22c55e);
        }

        .cyan::before {
          background: linear-gradient(90deg, #06b6d4, #3b82f6);
        }

        .red::before {
          background: linear-gradient(90deg, #ef4444, #f43f5e);
        }

        .indigo::before {
          background: linear-gradient(90deg, #4f46e5, #7c3aed);
        }

        .card-icon {
          width: 58px;
          height: 58px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 27px;
          background: #f5f5ff;
          margin-bottom: 18px;
        }

        .card h3 {
          margin: 0 0 10px;
          color: #292941;
          font-size: 19px;
        }

        .card p {
          min-height: 65px;
          margin: 0 0 20px;
          color: #777b89;
          font-size: 14px;
          line-height: 1.6;
        }

        .card button {
          border: none;
          padding: 10px 15px;
          border-radius: 9px;
          background: #f1f2f8;
          color: #34344c;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .card button:hover {
          background: #6366f1;
          color: white;
          transform: translateX(3px);
        }

        /* ================= LOGOUT ================= */

        .logout-area {
          text-align: center;
          padding: 0 25px 55px;
        }

        .logout-button {
          border: none;
          padding: 11px 24px;
          border-radius: 10px;
          background: #20203a;
          color: white;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .logout-button:hover {
          background: #ef4444;
          transform: translateY(-2px);
        }

        /* ================= FOOTER ================= */

        .footer {
          text-align: center;
          padding: 30px;
          background: #20203a;
          color: #bfc0d0;
          font-size: 14px;
        }

        .footer strong {
          color: white;
          font-size: 16px;
        }

        /* ================= RESPONSIVE ================= */

        @media (max-width: 1050px) {
          .cards {
            grid-template-columns: repeat(2, 1fr);
          }

          .stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .hero-visual {
            width: 190px;
            height: 190px;
            min-width: 190px;
            font-size: 70px;
          }
        }

        @media (max-width: 700px) {
          .navbar {
            padding: 0 20px;
          }

          .dashboard-link {
            display: none;
          }

          .hero {
            flex-direction: column;
            text-align: center;
            padding-top: 45px;
          }

          .hero p {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-visual {
            width: 160px;
            height: 160px;
            min-width: 160px;
            font-size: 60px;
          }

          .stats {
            grid-template-columns: 1fr;
          }

          .cards {
            grid-template-columns: 1fr;
          }

          .section-heading {
            text-align: center;
          }
        }
      `}</style>

      <div className="dashboard">

        {/* NAVBAR */}
        <nav className="navbar">

          <div className="logo">
            <div className="logo-icon">🚀</div>
            TEST DASHBOARD
          </div>

          <div className="nav-right">

            <span className="dashboard-link">
              Dashboard
            </span>

            <div className="profile">
              <div className="profile-circle">
                👤
              </div>
              Student
            </div>

          </div>

        </nav>


        {/* HERO */}
        <section className="hero">

          <div className="hero-text">

            <span className="welcome">
              ✨ YOUR PLACEMENT JOURNEY STARTS HERE
            </span>

            <h1>
              Prepare Smarter.
              <br />
              Get{" "}
              <span className="gradient-text">
                Placement Ready.
              </span>
            </h1>

            <p>
              Everything you need for your placement preparation
              in one powerful platform. Practice DSA, improve your
              resume, prepare for interviews and discover career
              opportunities.
            </p>

            <button
              className="hero-button"
              onClick={() => navigate("/dsa-tracker")}
            >
              🚀 Start Preparation
            </button>

          </div>

          <div className="hero-visual">
            🎓
          </div>

        </section>


        {/* STATS */}
        <section className="stats">

          <div className="stat">
            <div className="stat-icon">📊</div>

            <div>
              <h3>DSA</h3>
              <p>Track your progress</p>
            </div>
          </div>


          <div className="stat">
            <div className="stat-icon">🤖</div>

            <div>
              <h3>AI Powered</h3>
              <p>Smart preparation</p>
            </div>
          </div>


          <div className="stat">
            <div className="stat-icon">📚</div>

            <div>
              <h3>8 Tools</h3>
              <p>For placement preparation</p>
            </div>
          </div>


          <div className="stat">
            <div className="stat-icon">🎯</div>

            <div>
              <h3>Career</h3>
              <p>Focused preparation</p>
            </div>
          </div>

        </section>


        {/* TOOLS */}
        <section className="section">

          <div className="section-heading">

            <h2>
              Everything You Need 🚀
            </h2>

            <p>
              Powerful AI tools to help you prepare,
              practice and get hired.
            </p>

          </div>


          <div className="cards">

            {cards.map((card) => (

              <div
                className={`card ${card.color}`}
                key={card.title}
              >

                <div className="card-icon">
                  {card.icon}
                </div>

                <h3>
                  {card.title}
                </h3>

                <p>
                  {card.description}
                </p>

                <button
                  onClick={() => navigate(card.path)}
                >
                  {card.button} →
                </button>

              </div>

            ))}

          </div>

        </section>


        {/* LOGOUT */}
        <div className="logout-area">

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>


        {/* FOOTER */}
        <footer className="footer">

          <strong>
            TEST DASHBOARD
          </strong>

          <br />

          <span>
            Prepare • Practice • Improve • Get Hired
          </span>

        </footer>

      </div>
    </>
  );
}

export default Dashboard;