// ─────────────────────────────────────────────
// src/pages/Dashboard.js  –  Main Dashboard
// ─────────────────────────────────────────────
// Protected page for logged-in users.
// Allows adding, viewing, searching, updating, and deleting items.

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";
import ItemCard from "../components/ItemCard";
import AddItemForm from "../components/AddItemForm";

function Dashboard() {
  const navigate = useNavigate();

  // ─── State Variables ──────────────────────────

  // All items fetched from the backend
  const [items, setItems] = useState([]);

  // Whether to show the Add Item form panel
  const [showAddForm, setShowAddForm] = useState(false);

  // Search query typed by the user
  const [searchQuery, setSearchQuery] = useState("");

  // Loading and error states for the items list
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // The logged-in user object (read from localStorage)
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // ─── Fetch All Items ──────────────────────────
  // Loads all items from the backend. Called on mount and after changes.
  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await API.get("/api/items");
      setItems(data);
    } catch (err) {
      setError("Failed to load items. Please refresh.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── On Component Mount ───────────────────────
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // ─── Logout Handler ───────────────────────────
  // Clears the stored token and redirects to login
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ─── Delete Item ──────────────────────────────
  const handleDelete = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await API.delete(`/api/items/${itemId}`);
      // Remove the deleted item from local state (no need to re-fetch)
      setItems((prev) => prev.filter((item) => item._id !== itemId));
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed.");
    }
  };

  // ─── Update Item ──────────────────────────────
  const handleUpdate = async (itemId, updatedData) => {
    try {
      const { data } = await API.put(`/api/items/${itemId}`, updatedData);
      // Replace the old item with the updated one in local state
      setItems((prev) =>
        prev.map((item) => (item._id === itemId ? data.item : item))
      );
      return true; // Signal success to the ItemCard component
    } catch (err) {
      alert(err.response?.data?.message || "Update failed.");
      return false;
    }
  };

  // ─── Search Items ─────────────────────────────
  // Searches items by name using the backend search endpoint
  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    try {
      // If search box is empty, reload all items
      const url = query.trim()
        ? `/api/items/search?name=${encodeURIComponent(query)}`
        : "/api/items";
      const { data } = await API.get(url);
      setItems(data);
    } catch (err) {
      setError("Search failed.");
    }
  };

  // ─── After Adding a New Item ──────────────────
  const handleItemAdded = () => {
    setShowAddForm(false); // Hide the form
    fetchItems();          // Refresh the list
  };

  return (
    <div className="dashboard-layout">
      {/* ── Top Navigation Bar ── */}
      <nav className="navbar-custom">
        <span className="navbar-brand-text">🔍 Lost & Found</span>
        <div className="navbar-user">
          <span>
            <i className="bi bi-person-circle me-1"></i>
            {user.name || "User"}
          </span>
          <button className="btn-logout" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-1"></i> Logout
          </button>
        </div>
      </nav>

      {/* ── Main Dashboard Content ── */}
      <main className="dashboard-content">
        {/* ── Page Header & Add Button ── */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.8rem" }}>
              Dashboard
            </h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.2rem" }}>
              Manage lost & found items on campus
            </p>
          </div>
          {/* Toggle Add Item Form */}
          <button
            className="btn-primary-custom"
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            <i className={`bi bi-${showAddForm ? "x-lg" : "plus-lg"}`}></i>
            {showAddForm ? "Cancel" : "Report Item"}
          </button>
        </div>

        {/* ── Add Item Form Panel (shown/hidden) ── */}
        {showAddForm && (
          <AddItemForm onItemAdded={handleItemAdded} />
        )}

        {/* ── Search Bar ── */}
        <div className="mb-4">
          <div className="search-wrapper">
            <i className="bi bi-search"></i>
            <input
              type="text"
              className="form-control"
              placeholder="Search items by name..."
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
        </div>

        {/* ── Error Message ── */}
        {error && (
          <div className="alert-custom alert-error mb-3">
            <i className="bi bi-exclamation-triangle-fill"></i> {error}
          </div>
        )}

        {/* ── Items Section ── */}
        <div className="section-title">
          <i className="bi bi-grid-3x3-gap-fill"></i>
          All Items
          <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: "0.9rem" }}>
            ({items.length} reported)
          </span>
        </div>

        {/* ── Loading Spinner ── */}
        {loading ? (
          <div className="loading-screen">
            <div className="spinner-border spinner-border-sm text-secondary" role="status" />
            Loading items...
          </div>
        ) : items.length === 0 ? (
          /* ── Empty State ── */
          <div className="empty-state">
            <i className="bi bi-inbox"></i>
            <p>No items found. Be the first to report one!</p>
          </div>
        ) : (
          /* ── Items Grid ── */
          <div className="row g-3">
            {items.map((item) => (
              <div className="col-12 col-sm-6 col-lg-4" key={item._id}>
                <ItemCard
                  item={item}
                  currentUserId={user.id}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
