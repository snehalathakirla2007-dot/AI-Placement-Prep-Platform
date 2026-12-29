import React, { useState, useEffect } from "react";
import axios from "axios";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);

  // Get token from URL
  useEffect(() => {
    const urlParts = window.location.pathname.split("/");
    const tokenFromUrl = urlParts[urlParts.length - 1];
    setToken(tokenFromUrl);
  }, []);

  const handleReset = async () => {
    if (!password.trim()) {
      alert("Enter new password");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `http://localhost:5000/reset-password/${token}`,
        { password }
      );

      alert(res.data.message);

      // Redirect to login
      window.location.href = "/";
    } catch (error) {
      alert(error.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Reset Password</h2>

      <input
        type="password"
        placeholder="Enter New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleReset} disabled={loading}>
        {loading ? "Resetting..." : "Reset Password"}
      </button>
    </div>
  );
}

export default ResetPassword;