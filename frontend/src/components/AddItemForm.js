// ─────────────────────────────────────────────
// src/components/AddItemForm.js  –  Add Item Form
// ─────────────────────────────────────────────
// Form panel for reporting a new lost or found item.
// Calls POST /api/items with the JWT token (via Axios interceptor).

import React, { useState } from "react";
import API from "../api/axiosConfig";

function AddItemForm({ onItemAdded }) {
  // ─── Form Fields State ────────────────────────
  const [formData, setFormData] = useState({
    itemName: "",
    description: "",
    type: "Lost",        // Default selection
    location: "",
    date: "",
    contactInfo: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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
    setSuccess("");

    try {
      // Send item data to the backend (JWT token is auto-attached by Axios interceptor)
      await API.post("/api/items", formData);

      setSuccess("Item reported successfully!");

      // Reset form fields
      setFormData({
        itemName: "",
        description: "",
        type: "Lost",
        location: "",
        date: "",
        contactInfo: "",
      });

      // Tell the Dashboard to refresh the item list and close this form
      setTimeout(() => onItemAdded(), 800);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel mb-4">
      {/* ── Panel Title ── */}
      <div className="section-title mb-3">
        <i className="bi bi-plus-circle-fill"></i> Report New Item
      </div>

      {/* ── Error / Success Alerts ── */}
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

      {/* ── Item Form ── */}
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          {/* Item Name */}
          <div className="col-12 col-md-6">
            <label className="form-label">Item Name *</label>
            <input
              type="text"
              name="itemName"
              className="form-control"
              placeholder="e.g., Blue Backpack"
              value={formData.itemName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Type Dropdown */}
          <div className="col-12 col-md-6">
            <label className="form-label">Type *</label>
            <select
              name="type"
              className="form-select"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>

          {/* Location */}
          <div className="col-12 col-md-6">
            <label className="form-label">Location *</label>
            <input
              type="text"
              name="location"
              className="form-control"
              placeholder="e.g., Library 2nd Floor"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          {/* Date */}
          <div className="col-12 col-md-6">
            <label className="form-label">Date *</label>
            <input
              type="date"
              name="date"
              className="form-control"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {/* Contact Info */}
          <div className="col-12 col-md-6">
            <label className="form-label">Contact Info *</label>
            <input
              type="text"
              name="contactInfo"
              className="form-control"
              placeholder="Phone number or email"
              value={formData.contactInfo}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div className="col-12 col-md-6">
            <label className="form-label">Description (optional)</label>
            <input
              type="text"
              name="description"
              className="form-control"
              placeholder="Any extra details..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Submit Button */}
          <div className="col-12">
            <button
              type="submit"
              className="btn-primary-custom"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" /> Submitting...
                </>
              ) : (
                <>
                  <i className="bi bi-send-fill"></i> Submit Report
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddItemForm;
