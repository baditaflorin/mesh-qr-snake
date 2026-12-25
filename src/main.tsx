import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@baditaflorin/mesh-common/styles.css";
import "./styles.css";
import { App } from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("Root element is missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// A copy of the app stays on the phone, so it can be opened again without internet.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => undefined);
}
