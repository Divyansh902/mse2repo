// ─────────────────────────────────────────────
// routes/authRoutes.js  –  Register & Login APIs
// ─────────────────────────────────────────────
// Handles user registration and login.
// On success, a JWT token is returned to the client.

const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ─── Helper: Generate JWT Token ───────────────
// Creates a signed token containing the user's ID.
// The token expires in 7 days.
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// ─────────────────────────────────────────────
// POST /api/register
// Register a new user
// Body: { name, email, password }
// ─────────────────────────────────────────────
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Validate that all required fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Check if a user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    // Create and save the new user
    // Password will be hashed automatically by the pre-save hook in User model
    const user = await User.create({ name, email, password });

    // Respond with user info and a JWT token
    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    // Handle Mongoose duplicate key error (email already taken)
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email is already registered" });
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// POST /api/login
// Login an existing user
// Body: { email, password }
// ─────────────────────────────────────────────
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Validate that both fields are provided
    if (!email || !password) {
      return res.status(400).json({ message: "Please enter email and password" });
    }

    // Look up the user by email
    const user = await User.findOne({ email });

    // If user not found, respond with generic error (don't reveal which field is wrong)
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare the entered password with the stored hashed password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Login successful – return user info and token
    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
