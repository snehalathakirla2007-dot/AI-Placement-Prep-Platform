import React, { useState } from "react";
import axios from "axios";

function Login({ setLoggedIn, setShowLogin, setShowForgot }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const loginUser = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);
      setLoggedIn(true);

    } catch (error) {
      const message =
        error.response?.data?.message || "Login Failed";

      alert(message);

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

        .login-page {
          min-height: 100vh;
          display: flex;
          background:
            radial-gradient(
              circle at 10% 20%,
              rgba(99,102,241,0.25),
              transparent 30%
            ),
            radial-gradient(
              circle at 90% 80%,
              rgba(236,72,153,0.22),
              transparent 30%
            ),
            #f6f7ff;
        }

        /* LEFT SIDE */

        .login-left {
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
              #4f46e5,
              #7c3aed,
              #c026d3
            );
        }

        .login-left::before {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          top: -100px;
          right: -100px;
        }

        .login-left::after {
          content: "";
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          bottom: -80px;
          left: -70px;
        }

        .brand {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 25px;
          font-weight: 800;
          margin-bottom: 55px;
        }

        .brand-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(10px);
          font-size: 25px;
        }

        .login-left-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }

        .login-left h1 {
          font-size: 52px;
          line-height: 1.12;
          margin: 0 0 20px;
        }

        .login-left p {
          font-size: 18px;
          line-height: 1.7;
          color: rgba(255,255,255,0.88);
          max-width: 530px;
        }

        .feature-list {
          margin-top: 35px;
          display: grid;
          gap: 15px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 15px;
          color: rgba(255,255,255,0.95);
        }

        .feature-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.15);
        }

        /* RIGHT SIDE */

        .login-right {
          width: 48%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .login-card {
          width: 100%;
          max-width: 460px;
          background: rgba(255,255,255,0.92);
          padding: 42px;
          border-radius: 24px;
          box-shadow:
            0 25px 70px rgba(40,40,90,0.14);
          border: 1px solid rgba(255,255,255,0.8);
        }

        .login-card h2 {
          margin: 0;
          font-size: 32px;
          color: #25253d;
        }

        .login-subtitle {
          color: #777b89;
          margin: 10px 0 30px;
          line-height: 1.5;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group label {
          display: block;
          font-size: 14px;
          font-weight: 700;
          color: #38384e;
          margin-bottom: 8px;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px;
        }

        .login-input {
          width: 100%;
          padding: 14px 15px 14px 45px;
          border: 1px solid #dedfea;
          border-radius: 12px;
          outline: none;
          font-size: 15px;
          background: #fafaff;
          transition: 0.2s;
        }

        .login-input:focus {
          border-color: #6366f1;
          background: white;
          box-shadow: 0 0 0 4px rgba(99,102,241,0.10);
        }

        .forgot {
          text-align: right;
          margin: -5px 0 22px;
        }

        .forgot span {
          color: #635bdb;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .login-button {
          width: 100%;
          border: none;
          padding: 15px;
          border-radius: 12px;
          background: linear-gradient(
            135deg,
            #6366f1,
            #8b5cf6,
            #c026d3
          );
          color: white;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(99,102,241,0.25);
          transition: 0.25s;
        }

        .login-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(99,102,241,0.32);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 27px 0;
          color: #aaa;
          font-size: 13px;
        }

        .divider::before,
        .divider::after {
          content: "";
          height: 1px;
          flex: 1;
          background: #e4e4ec;
        }

        .register-text {
          text-align: center;
          color: #777b89;
          font-size: 14px;
        }

        .register-link {
          color: #635bdb;
          font-weight: 800;
          cursor: pointer;
        }

        .security {
          margin-top: 25px;
          padding: 12px;
          border-radius: 10px;
          background: #f4f4ff;
          text-align: center;
          font-size: 12px;
          color: #777b89;
        }

        @media (max-width: 850px) {
          .login-page {
            display: block;
          }

          .login-left {
            width: 100%;
            min-height: auto;
            padding: 40px 25px;
          }

          .login-left h1 {
            font-size: 38px;
          }

          .login-left p {
            font-size: 16px;
          }

          .feature-list {
            display: none;
          }

          .brand {
            margin-bottom: 30px;
          }

          .login-right {
            width: 100%;
            padding: 30px 20px 50px;
          }

          .login-card {
            padding: 30px 25px;
          }
        }
      `}</style>

      <div className="login-page">

        {/* LEFT SECTION */}

        <div className="login-left">

          <div className="brand">
            <div className="brand-icon">🚀</div>
            AI Placement Hub
          </div>

          <div className="login-left-content">

            <h1>
              Your journey to
              <br />
              <span>placement starts here.</span>
            </h1>

            <p>
              Prepare smarter with AI-powered tools designed
              to help you practice, improve your skills and
              become placement ready.
            </p>

            <div className="feature-list">

              <div className="feature">
                <div className="feature-icon">📊</div>
                Track your DSA progress
              </div>

              <div className="feature">
                <div className="feature-icon">🤖</div>
                AI-powered career preparation
              </div>

              <div className="feature">
                <div className="feature-icon">📄</div>
                Analyze and improve your resume
              </div>

              <div className="feature">
                <div className="feature-icon">💼</div>
                Discover jobs and internships
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="login-right">

          <div className="login-card">

            <h2>Welcome Back 👋</h2>

            <p className="login-subtitle">
              Sign in to continue your placement journey.
            </p>

            {/* EMAIL */}

            <div className="input-group">

              <label>Email Address</label>

              <div className="input-wrapper">

                <span className="input-icon">📧</span>

                <input
                  className="login-input"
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

            <div className="input-group">

              <label>Password</label>

              <div className="input-wrapper">

                <span className="input-icon">🔒</span>

                <input
                  className="login-input"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

              </div>

            </div>

            {/* FORGOT PASSWORD */}

            <div className="forgot">

              <span
                onClick={() => setShowForgot(true)}
              >
                Forgot Password?
              </span>

            </div>

            {/* LOGIN */}

            <button
              className="login-button"
              onClick={loginUser}
              disabled={loading}
            >
              {loading
                ? "🔄 Logging in..."
                : "🚀 Login"}
            </button>

            <div className="divider">
              OR
            </div>

            {/* REGISTER */}

            <p className="register-text">

              Don't have an account?{" "}

              <span
                className="register-link"
                onClick={() => setShowLogin(false)}
              >
                Create Account
              </span>

            </p>

            <div className="security">
              🔐 Your account is protected with secure authentication.
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Login;