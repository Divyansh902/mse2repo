// ─────────────────────────────────────────────
// models/Item.js  –  Lost/Found Item Schema
// ─────────────────────────────────────────────
// Defines the structure of an Item document in MongoDB.
// Each item is linked to the user who reported it.

const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    // Name of the lost or found item (e.g., "Blue Backpack")
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },

    // Optional longer description of the item
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // Whether this item was lost or found
    type: {
      type: String,
      enum: ["Lost", "Found"], // Only these two values are allowed
      required: [true, "Type must be either Lost or Found"],
    },

    // Where the item was lost/found (e.g., "Library, 2nd Floor")
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },

    // Date the item was lost or found
    date: {
      type: Date,
      required: [true, "Date is required"],
    },

    // Contact information for people to reach the reporter
    contactInfo: {
      type: String,
      required: [true, "Contact info is required"],
      trim: true,
    },

    // Reference to the User who created this item report
    // This links each item to its owner in the User collection
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId, // Stores the user's MongoDB ID
      ref: "User",                           // Points to the "User" model
      required: true,
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

module.exports = mongoose.model("Item", itemSchema);
