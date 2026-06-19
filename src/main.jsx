import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

try {
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  document.getElementById("root").innerHTML = `
    <main style="min-height:100vh;display:grid;place-items:center;background:#0a0d13;color:#ecf7ff;font-family:Arial,sans-serif;padding:24px;text-align:center;">
      <section>
        <h1 style="margin:0 0 10px;font-size:38px;">React failed to start</h1>
        <p style="margin:0;color:#9fb1c4;">${error.message}</p>
      </section>
    </main>
  `;
}
