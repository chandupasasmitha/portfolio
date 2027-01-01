import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";

// Used at build time by scripts/prerender.js, never shipped to the browser.
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
