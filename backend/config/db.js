// ─────────────────────────────────────────────
// config/db.js  –  MongoDB Connection Setup
// ─────────────────────────────────────────────
// This file handles connecting to MongoDB using Mongoose.
// It reads the connection string from the .env file.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the URI from .env
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, log the error and stop the app
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit the process with failure code
  }
};

module.exports = connectDB;
