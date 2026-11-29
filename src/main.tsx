import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App";
import { captureClickIds } from "./lib/click-ids";
import "./styles/index.css";

captureClickIds();

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages are prerendered at build time (scripts/prerender.mjs). Hydrate only when
// the HTML was rendered for this exact path; otherwise (e.g. the SPA fallback
// serving a 404 path) render fresh, replacing whatever was in the shell.
const prerenderedPath = container.dataset.prerendered;
const here = window.location.pathname.replace(/\/+$/, "") || "/";
if (prerenderedPath && prerenderedPath === here) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
