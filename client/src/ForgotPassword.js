import React, { useState } from "react";
import axios from "axios";

function ForgotPassword({ setShowForgot }) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleForgot = async () => {
    if (!email.trim()) {
      alert("Enter your email");
      return;
    }

    if (!newPassword.trim()) {
      alert("Enter your new password");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/forgot-password",
        {
          email,
          newPassword
        }
      );

      alert(res.data.message);

      setShowForgot(false);

    } catch (error) {
      alert(error.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Forgot Password</h2>

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Confirm new password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleForgot} disabled={loading}>
        {loading ? "Changing..." : "Change Password"}
      </button>

      <p
        style={{
          color: "blue",
          cursor: "pointer",
          marginTop: "20px"
        }}
        onClick={() => setShowForgot(false)}
      >
        Back to Login
      </p>
    </div>
  );
}

export default ForgotPassword;