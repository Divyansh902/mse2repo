// ─────────────────────────────────────────────
// src/index.js  –  React App Entry Point
// ─────────────────────────────────────────────
// This is the starting file for the React app.
// It mounts the App component into the HTML div#root.

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // Global styles
import App from "./App";

// Find the root HTML element and render our React app into it
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
