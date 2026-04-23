// ─────────────────────────────────────────────
// src/pages/Login.js  –  Login Page
// ─────────────────────────────────────────────
// Existing users log in here.
// On success, JWT token is stored and user is sent to Dashboard.

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

function Login() {
  const navigate = useNavigate();

  // ─── Form State ───────────────────────────────
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ─── Handle Input Changes ─────────────────────
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // ─── Handle Form Submission ───────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Send login credentials to the backend
      const { data } = await API.post("/api/login", formData);

      // Save the token so protected routes work
      localStorage.setItem("token", data.token);

      // Save user info for display purposes
      localStorage.setItem("user", JSON.stringify(data.user));

      // Go to the dashboard
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* ── Brand Header ── */}
        <div className="auth-brand">
          <span className="logo-icon">🔍</span>
          <h1>Campus Lost & Found</h1>
          <p>Welcome back – sign in to continue</p>
        </div>

        {/* ── Error Message ── */}
        {error && (
          <div className="alert-custom alert-error mb-3">
            <i className="bi bi-exclamation-circle-fill"></i> {error}
          </div>
        )}

        {/* ── Login Form ── */}
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-primary-custom w-100 justify-content-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm" role="status" />
                Signing In...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right"></i> Sign In
              </>
            )}
          </button>
        </form>

        {/* ── Link to Register ── */}
        <p className="text-center mt-4" style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Don't have an account?{" "}
          <Link to="/register" className="auth-link">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
