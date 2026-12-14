import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import "./footer.css";
import "./hero.css";
import "./about.css";
import "./expertise.css";
import "./career.css";
import "./projects.css";
import "./motion.css";
import App from "./App.tsx";

const createPage = (projectsArchive?: ReactNode, projectDetail?: ReactNode) => (
  <StrictMode>
    <BrowserRouter>
      <App projectsArchive={projectsArchive} projectDetail={projectDetail} />
    </BrowserRouter>
  </StrictMode>
);
const page = createPage();

const container = document.getElementById("root")!;
if (location.pathname === "/projects" && container.hasChildNodes()) {
  void import("./pages/ProjectsArchivePage").then(({ ProjectsArchivePage }) => {
    hydrateRoot(container, createPage(<ProjectsArchivePage />));
  });
} else if (location.pathname === "/" && container.hasChildNodes()) {
  hydrateRoot(container, page);
} else if (/^\/projects\/[^/]+\/?$/.test(location.pathname) && container.hasChildNodes()) {
  void Promise.all([import("./pages/ProjectDetail"), import("./data/projects"), import("./data/projectShowcase")]).then(([{ ProjectDetail }, { projects }, { getPublicProjects }]) => {
    const segment = location.pathname.split("/").filter(Boolean).at(-1) ?? "";
    let projectId = segment;
    try { projectId = decodeURIComponent(segment); } catch { /* malformed slugs fall back safely */ }
    const isKnown = getPublicProjects(projects).some((project) => project.id === projectId || project.slug === projectId);
    if (isKnown) {
      document.documentElement.classList.remove("detail-entry");
      hydrateRoot(container, createPage(undefined, <ProjectDetail />));
    } else {
      // Unknown paths are not prerendered project documents, so mount the
      // normal router fallback instead of hydrating unrelated homepage HTML.
      container.replaceChildren();
      document.documentElement.classList.remove("detail-entry");
      createRoot(container).render(page);
    }
  });
} else {
  container.replaceChildren();
  document.documentElement.classList.remove("detail-entry");
  createRoot(container).render(page);
}
