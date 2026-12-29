import React, { useState } from "react";
import axios from "axios";

function Register({ setShowLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const registerUser = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/register",
        {
          email,
          password,
        }
      );

      alert(
        res.data.message ||
          "Verification email sent. Please check your inbox."
      );

      setEmail("");
      setPassword("");
      setShowLogin(true);

    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Register Failed"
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
        }

        .register-page {
          min-height: 100vh;
          display: flex;
          background:
            radial-gradient(
              circle at 10% 80%,
              rgba(99,102,241,0.20),
              transparent 30%
            ),
            radial-gradient(
              circle at 90% 15%,
              rgba(236,72,153,0.18),
              transparent 30%
            ),
            #f7f7ff;
        }

        /* LEFT */

        .register-left {
          width: 52%;
          min-height: 100vh;
          padding: 70px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          color: white;
          position: relative;
          overflow: hidden;

          background:
            linear-gradient(
              135deg,
              #4338ca,
              #7c3aed,
              #db2777
            );
        }

        .register-left::before {
          content: "";
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          top: -130px;
          right: -100px;
        }

        .register-left::after {
          content: "";
          position: absolute;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          bottom: -100px;
          left: -80px;
        }

        .register-brand {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 25px;
          font-weight: 800;
          margin-bottom: 55px;
        }

        .register-brand-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.18);
          font-size: 25px;
        }

        .register-left-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }

        .register-left h1 {
          font-size: 50px;
          line-height: 1.12;
          margin: 0 0 20px;
        }

        .register-left p {
          font-size: 18px;
          line-height: 1.7;
          color: rgba(255,255,255,0.9);
          max-width: 530px;
        }

        .benefits {
          margin-top: 35px;
          display: grid;
          gap: 15px;
        }

        .benefit {
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 15px;
        }

        .benefit-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.15);
          font-size: 19px;
        }

        /* RIGHT */

        .register-right {
          width: 48%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .register-card {
          width: 100%;
          max-width: 460px;
          padding: 42px;
          border-radius: 24px;
          background: rgba(255,255,255,0.94);
          border: 1px solid rgba(255,255,255,0.8);

          box-shadow:
            0 25px 70px rgba(40,40,90,0.14);
        }

        .register-card h2 {
          margin: 0;
          font-size: 32px;
          color: #25253d;
        }

        .register-subtitle {
          color: #777b89;
          margin: 10px 0 30px;
          line-height: 1.5;
        }

        .register-input-group {
          margin-bottom: 20px;
        }

        .register-input-group label {
          display: block;
          font-size: 14px;
          font-weight: 700;
          color: #38384e;
          margin-bottom: 8px;
        }

        .register-input-wrapper {
          position: relative;
        }

        .register-input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px;
        }

        .register-input {
          width: 100%;
          padding: 14px 15px 14px 45px;
          border: 1px solid #dedfea;
          border-radius: 12px;
          outline: none;
          font-size: 15px;
          background: #fafaff;
          transition: 0.2s;
        }

        .register-input:focus {
          border-color: #6366f1;
          background: white;
          box-shadow:
            0 0 0 4px rgba(99,102,241,0.10);
        }

        .password-hint {
          margin-top: 7px;
          font-size: 12px;
          color: #888;
        }

        .register-button {
          width: 100%;
          border: none;
          padding: 15px;
          border-radius: 12px;

          background:
            linear-gradient(
              135deg,
              #6366f1,
              #8b5cf6,
              #db2777
            );

          color: white;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;

          box-shadow:
            0 10px 25px rgba(99,102,241,0.25);

          transition: 0.25s;
        }

        .register-button:hover:not(:disabled) {
          transform: translateY(-2px);

          box-shadow:
            0 15px 30px rgba(99,102,241,0.32);
        }

        .register-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .register-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 27px 0;
          color: #aaa;
          font-size: 13px;
        }

        .register-divider::before,
        .register-divider::after {
          content: "";
          height: 1px;
          flex: 1;
          background: #e4e4ec;
        }

        .login-text {
          text-align: center;
          color: #777b89;
          font-size: 14px;
        }

        .login-link {
          color: #635bdb;
          font-weight: 800;
          cursor: pointer;
        }

        .verification-box {
          margin-top: 25px;
          padding: 13px;
          border-radius: 11px;
          background: #f4f4ff;
          text-align: center;
          font-size: 12px;
          color: #777b89;
          line-height: 1.5;
        }

        @media (max-width: 850px) {

          .register-page {
            display: block;
          }

          .register-left {
            width: 100%;
            min-height: auto;
            padding: 40px 25px;
          }

          .register-left h1 {
            font-size: 38px;
          }

          .register-left p {
            font-size: 16px;
          }

          .benefits {
            display: none;
          }

          .register-brand {
            margin-bottom: 30px;
          }

          .register-right {
            width: 100%;
            padding: 30px 20px 50px;
          }

          .register-card {
            padding: 30px 25px;
          }
        }
      `}</style>

      <div className="register-page">

        {/* LEFT SIDE */}

        <div className="register-left">

          <div className="register-brand">

            <div className="register-brand-icon">
              🚀
            </div>

            AI Placement Hub

          </div>

          <div className="register-left-content">

            <h1>
              Build your skills.
              <br />
              Build your career.
            </h1>

            <p>
              Create your account and start preparing
              for your dream placement with powerful
              AI-driven preparation tools.
            </p>

            <div className="benefits">

              <div className="benefit">

                <div className="benefit-icon">
                  📊
                </div>

                Track your DSA preparation

              </div>

              <div className="benefit">

                <div className="benefit-icon">
                  🤖
                </div>

                Generate personalized AI roadmaps

              </div>

              <div className="benefit">

                <div className="benefit-icon">
                  🎤
                </div>

                Practice AI mock interviews

              </div>

              <div className="benefit">

                <div className="benefit-icon">
                  💼
                </div>

                Find jobs and internships

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="register-right">

          <div className="register-card">

            <h2>
              Create Account ✨
            </h2>

            <p className="register-subtitle">
              Join AI Placement Hub and start your
              placement preparation.
            </p>

            {/* EMAIL */}

            <div className="register-input-group">

              <label>
                Email Address
              </label>

              <div className="register-input-wrapper">

                <span className="register-input-icon">
                  📧
                </span>

                <input
                  className="register-input"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="register-input-group">

              <label>
                Password
              </label>

              <div className="register-input-wrapper">

                <span className="register-input-icon">
                  🔒
                </span>

                <input
                  className="register-input"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

              </div>

              <div className="password-hint">
                🔐 Password must contain at least 6 characters.
              </div>

            </div>

            {/* REGISTER BUTTON */}

            <button
              className="register-button"
              onClick={registerUser}
              disabled={loading}
            >
              {loading
                ? "🔄 Creating Account..."
                : "✨ Create Account"}
            </button>

            <div className="register-divider">
              OR
            </div>

            {/* LOGIN */}

            <p className="login-text">

              Already have an account?{" "}

              <span
                className="login-link"
                onClick={() => setShowLogin(true)}
              >
                Login
              </span>

            </p>

            <div className="verification-box">
              📩 After registration, check your email
              for the verification link.
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Register;