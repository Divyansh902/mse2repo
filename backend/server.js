// ─────────────────────────────────────────────
// server.js  –  Main Express Server Entry Point
// ─────────────────────────────────────────────
// This is the starting file for the backend.
// It sets up middleware, connects to MongoDB, and mounts all routes.

// Load environment variables from .env file FIRST (before anything else)
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Import route files
const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");

// ─── Connect to MongoDB ───────────────────────
connectDB();

// ─── Initialize Express App ───────────────────
const app = express();

// ─── Global Middleware ────────────────────────

// Parse incoming JSON request bodies
app.use(express.json());

// Enable CORS so the React frontend (on a different port) can call this API
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*", // Allow all origins in dev; restrict in production
    credentials: true,
  })
);

// ─── API Routes ───────────────────────────────

// Auth routes: /api/register, /api/login
app.use("/api", authRoutes);

// Item routes: /api/items, /api/items/:id, etc.
app.use("/api/items", itemRoutes);

// ─── Protected Dashboard Route ────────────────
// This route verifies the user is logged in before granting access.
const { protect } = require("./middleware/authMiddleware");

app.get("/dashboard", protect, (req, res) => {
  // If we reach here, the user is authenticated (middleware passed)
  res.status(200).json({
    message: `Welcome to your dashboard, ${req.user.name}!`,
    user: req.user,
  });
});

// ─── Root Health Check ────────────────────────
// Simple check to confirm the API is running
app.get("/", (req, res) => {
  res.json({ message: "Lost & Found API is running 🚀" });
});

// ─── 404 Handler ──────────────────────────────
// Catch-all for any route that doesn't exist
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ─── Start the Server ─────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
