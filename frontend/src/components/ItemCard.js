// ─────────────────────────────────────────────
// src/components/ItemCard.js  –  Item Display Card
// ─────────────────────────────────────────────
// Displays a single lost/found item.
// If the logged-in user owns the item, they see Edit and Delete buttons.
// Editing happens inline within the card (no separate page needed).

import React, { useState } from "react";

function ItemCard({ item, currentUserId, onDelete, onUpdate }) {
  // Whether the edit form is currently open for this card
  const [isEditing, setIsEditing] = useState(false);

  // The current edit form values (pre-filled with existing item data)
  const [editData, setEditData] = useState({
    itemName: item.itemName,
    description: item.description || "",
    type: item.type,
    location: item.location,
    date: item.date ? item.date.substring(0, 10) : "", // Format date for input[type=date]
    contactInfo: item.contactInfo,
  });

  const [saving, setSaving] = useState(false);

  // ─── Check if current user owns this item ─────
  const isOwner =
    currentUserId &&
    item.reportedBy &&
    (item.reportedBy._id === currentUserId || item.reportedBy === currentUserId);

  // ─── Handle Edit Form Input Changes ──────────
  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // ─── Handle Save/Update ───────────────────────
  const handleSave = async () => {
    setSaving(true);
    const success = await onUpdate(item._id, editData);
    if (success) setIsEditing(false); // Close edit form on success
    setSaving(false);
  };

  return (
    <div className="item-card h-100">
      {/* ── Type Badge (Lost / Found) ── */}
      <span className={`item-badge ${item.type === "Lost" ? "badge-lost" : "badge-found"}`}>
        {item.type === "Lost" ? "🔴" : "🟢"} {item.type}
      </span>

      {/* ── Item Name ── */}
      <div className="item-name">{item.itemName}</div>

      {/* ── Location & Date ── */}
      <div className="item-meta mb-1">
        <i className="bi bi-geo-alt-fill"></i> {item.location}
      </div>
      <div className="item-meta mb-1">
        <i className="bi bi-calendar3"></i>{" "}
        {new Date(item.date).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </div>
      <div className="item-meta">
        <i className="bi bi-person-fill"></i>{" "}
        {item.reportedBy?.name || "Unknown"}
      </div>

      {/* ── Description ── */}
      {item.description && (
        <p className="item-desc">{item.description}</p>
      )}

      {/* ── Contact Info ── */}
      <div className="item-meta mt-1">
        <i className="bi bi-telephone-fill"></i> {item.contactInfo}
      </div>

      {/* ── Owner Actions (Edit / Delete) ── */}
      {isOwner && (
        <div className="item-actions">
          <button
            className="btn-edit-custom"
            onClick={() => setIsEditing((prev) => !prev)}
          >
            <i className={`bi bi-${isEditing ? "x" : "pencil"}`}></i>{" "}
            {isEditing ? "Cancel" : "Edit"}
          </button>
          <button
            className="btn-danger-custom"
            onClick={() => onDelete(item._id)}
          >
            <i className="bi bi-trash3"></i> Delete
          </button>
        </div>
      )}

      {/* ── Inline Edit Form (shown when editing) ── */}
      {isEditing && (
        <div className="edit-form">
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
            <i className="bi bi-pencil-square me-1"></i> Edit Item Details
          </p>

          {/* Item Name */}
          <div className="mb-2">
            <label className="form-label">Item Name</label>
            <input
              type="text"
              name="itemName"
              className="form-control"
              value={editData.itemName}
              onChange={handleEditChange}
            />
          </div>

          {/* Type */}
          <div className="mb-2">
            <label className="form-label">Type</label>
            <select name="type" className="form-select" value={editData.type} onChange={handleEditChange}>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
          </div>

          {/* Location */}
          <div className="mb-2">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="location"
              className="form-control"
              value={editData.location}
              onChange={handleEditChange}
            />
          </div>

          {/* Date */}
          <div className="mb-2">
            <label className="form-label">Date</label>
            <input
              type="date"
              name="date"
              className="form-control"
              value={editData.date}
              onChange={handleEditChange}
            />
          </div>

          {/* Description */}
          <div className="mb-2">
            <label className="form-label">Description</label>
            <input
              type="text"
              name="description"
              className="form-control"
              value={editData.description}
              onChange={handleEditChange}
            />
          </div>

          {/* Contact Info */}
          <div className="mb-3">
            <label className="form-label">Contact Info</label>
            <input
              type="text"
              name="contactInfo"
              className="form-control"
              value={editData.contactInfo}
              onChange={handleEditChange}
            />
          </div>

          {/* Save Button */}
          <button
            className="btn-primary-custom"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? (
              <>
                <span className="spinner-border spinner-border-sm" /> Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check-lg"></i> Save Changes
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default ItemCard;
