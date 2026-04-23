// ─────────────────────────────────────────────
// src/api/axiosConfig.js  –  Axios Base Setup
// ─────────────────────────────────────────────
// Creates a pre-configured Axios instance so every
// API call automatically includes the correct base URL
// and the JWT token in the Authorization header.

import axios from "axios";

// Create a custom Axios instance with default settings
const API = axios.create({
  // Base URL for all requests – reads from .env or falls back to localhost
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000",
});

// ─── Request Interceptor ──────────────────────
// Before every request is sent, this runs automatically
// and attaches the JWT token to the Authorization header.
API.interceptors.request.use((config) => {
  // Get the token stored in localStorage after login
  const token = localStorage.getItem("token");

  if (token) {
    // Add the token in the format the backend expects: "Bearer <token>"
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
