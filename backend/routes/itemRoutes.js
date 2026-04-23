// ─────────────────────────────────────────────
// routes/itemRoutes.js  –  Lost/Found Item APIs
// ─────────────────────────────────────────────
// Handles all CRUD operations for items.
// Most routes are protected and require a valid JWT token.

const express = require("express");
const router = express.Router();
const Item = require("../models/Item");
const { protect } = require("../middleware/authMiddleware");

// ─────────────────────────────────────────────
// GET /api/items/search?name=xyz
// Search items by name (public route)
// Must be defined BEFORE /api/items/:id to avoid "search" being treated as an ID
// ─────────────────────────────────────────────
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;

    // Build a case-insensitive regex search on itemName
    const query = name
      ? { itemName: { $regex: name, $options: "i" } }
      : {};

    const items = await Item.find(query).populate("reportedBy", "name email");
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// POST /api/items
// Add a new lost/found item (protected)
// Body: { itemName, description, type, location, date, contactInfo }
// ─────────────────────────────────────────────
router.post("/", protect, async (req, res) => {
  const { itemName, description, type, location, date, contactInfo } = req.body;

  try {
    // Validate required fields
    if (!itemName || !type || !location || !date || !contactInfo) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    // Create and save the item, linking it to the logged-in user
    const item = await Item.create({
      itemName,
      description,
      type,
      location,
      date,
      contactInfo,
      reportedBy: req.user._id, // Set from the JWT token via middleware
    });

    res.status(201).json({ message: "Item added successfully", item });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/items
// Get all items (public route)
// ─────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    // Fetch all items and populate the reporter's name and email
    const items = await Item.find()
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 }); // Newest items first

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/items/:id
// Get a single item by its MongoDB ID (public route)
// ─────────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate(
      "reportedBy",
      "name email"
    );

    // If no item was found with that ID
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// PUT /api/items/:id
// Update an item by ID (protected – only item owner can update)
// ─────────────────────────────────────────────
router.put("/:id", protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    // Only the user who created the item can update it
    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this item" });
    }

    // Update only the fields that were provided in the request body
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // Only update the fields sent in the body
      { new: true, runValidators: true } // Return the updated doc & validate
    );

    res.status(200).json({ message: "Item updated successfully", item: updatedItem });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/items/:id
// Delete an item by ID (protected – only item owner can delete)
// ─────────────────────────────────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    // Only the user who created the item can delete it
    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this item" });
    }

    await item.deleteOne();

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
