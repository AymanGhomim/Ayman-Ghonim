import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import Sections from "./Sections";
import { Footer } from "./components/layout/Footer";
import { ProjectsArchivePage } from "./pages/ProjectsArchivePage";
import { ProjectDetail } from "./pages/ProjectDetail";

export function render(location = "/", page: "home" | "archive" | "detail" = "home") {
  return renderToString(
    <StaticRouter location={location}>
      <App sections={<Sections />} footer={<Footer />} projectsArchive={page === "archive" ? <ProjectsArchivePage /> : undefined} projectDetail={page === "detail" ? <ProjectDetail /> : undefined} />
    </StaticRouter>,
  );
}
