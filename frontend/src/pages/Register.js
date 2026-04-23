// ─────────────────────────────────────────────
// src/pages/Register.js  –  Registration Page
// ─────────────────────────────────────────────
// Allows new students to create an account.
// On success, stores the JWT token and redirects to Dashboard.

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

function Register() {
  const navigate = useNavigate();

  // ─── Form State ───────────────────────────────
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // State for showing error/success messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // State to show a loading indicator on the button
  const [loading, setLoading] = useState(false);

  // ─── Handle Input Changes ─────────────────────
  // Updates the relevant field in formData whenever the user types
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error when user starts typing
  };

  // ─── Handle Form Submission ───────────────────
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default HTML form reload
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Send POST request to the backend /api/register endpoint
      const { data } = await API.post("/api/register", formData);

      // Store the JWT token in localStorage for future authenticated requests
      localStorage.setItem("token", data.token);

      // Also store the user's name for display on the Dashboard
      localStorage.setItem("user", JSON.stringify(data.user));

      setSuccess("Account created! Redirecting...");

      // Redirect to dashboard after a short delay
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err) {
      // Show error message from the backend, or a generic fallback
      setError(err.response?.data?.message || "Registration failed. Please try again.");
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
          <p>Create your account to get started</p>
        </div>

        {/* ── Error / Success Messages ── */}
        {error && (
          <div className="alert-custom alert-error mb-3">
            <i className="bi bi-exclamation-circle-fill"></i> {error}
          </div>
        )}
        {success && (
          <div className="alert-custom alert-success mb-3">
            <i className="bi bi-check-circle-fill"></i> {success}
          </div>
        )}

        {/* ── Registration Form ── */}
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>

          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your college email"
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
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              autoComplete="new-password"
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
                Creating Account...
              </>
            ) : (
              <>
                <i className="bi bi-person-plus-fill"></i> Register
              </>
            )}
          </button>
        </form>

        {/* ── Link to Login ── */}
        <p className="text-center mt-4" style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Already have an account?{" "}
          <Link to="/login" className="auth-link">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
