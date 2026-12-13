import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import "./hero.css";
import "./about.css";
import "./expertise.css";
import App from "./App.tsx";

const page = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const container = document.getElementById("root")!;
if (location.pathname === "/" && container.hasChildNodes())
  hydrateRoot(container, page);
else {
  container.replaceChildren();
  document.documentElement.classList.remove("detail-entry");
  createRoot(container).render(page);
}
