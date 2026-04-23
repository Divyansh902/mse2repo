// ─────────────────────────────────────────────
// models/User.js  –  User Schema (MongoDB Model)
// ─────────────────────────────────────────────
// Defines the structure of a User document in MongoDB.
// Each user must have a unique email; password is stored hashed.

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Define the shape of the User document in MongoDB
const userSchema = new mongoose.Schema(
  {
    // Full name of the student
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true, // Remove leading/trailing spaces
    },

    // Email must be unique across all users
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,            // No two users can have the same email
      lowercase: true,         // Store emails in lowercase
      trim: true,
      match: [/\S+@\S+\.\S+/, "Please enter a valid email address"],
    },

    // Password will be hashed before saving (never stored as plain text)
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// ─── Pre-save Hook ────────────────────────────
// This runs automatically BEFORE saving a user to the database.
// It hashes the password using bcrypt so we never store plain text.
userSchema.pre("save", async function (next) {
  // Only hash the password if it has been changed (or is new)
  if (!this.isModified("password")) return next();

  // Generate a salt (random data to make hashing unique)
  const salt = await bcrypt.genSalt(10);

  // Replace plain text password with hashed version
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ─── Instance Method ──────────────────────────
// Lets us compare a plain text password with the stored hashed one
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Export the model so it can be used in route handlers
module.exports = mongoose.model("User", userSchema);
