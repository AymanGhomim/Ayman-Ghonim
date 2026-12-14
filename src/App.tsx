import { useEffect, lazy, Suspense, type ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
const Cursor = lazy(() =>
  import("./components/ui/Cursor").then((m) => ({ default: m.Cursor })),
);
import { Hero } from "@/sections/Hero";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useFinePointer } from "@/hooks/useMediaQuery";
// Server HTML already contains every anchor. Hydrate on approach, direct
// navigation or keyboard use. Client-only routes must mount immediately.
function whenNeeded(selector: string) {
  const target = document.querySelector(selector);
  if (!target || location.hash || !("IntersectionObserver" in window))
    return Promise.resolve();
  return new Promise<void>((resolve) => {
    const events = ["keydown", "pointerdown", "focusin", "hashchange"];
    const start = () => {
      observer.disconnect();
      for (const event of events) window.removeEventListener(event, start);
      resolve();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) start();
      },
      { rootMargin: "0px" },
    );
    observer.observe(target);
    for (const event of events)
      window.addEventListener(event, start, { passive: true });
  });
}
const Sections = lazy(async () => {
  await whenNeeded("#about");
  return import("./Sections");
});
const Footer = lazy(async () => {
  await whenNeeded("footer");
  return { default: (await import("./components/layout/Footer")).Footer };
});
const ProjectDetail = lazy(() =>
  import("./pages/ProjectDetail").then((m) => ({ default: m.ProjectDetail })),
);
const ProjectsArchivePage = lazy(() =>
  import("./pages/ProjectsArchivePage").then((m) => ({ default: m.ProjectsArchivePage })),
);

function PointerEffects() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();

  // Native smooth scrolling on touch devices.
  useEffect(() => {
    if (reduced || !fine) return;
    let disposed = false;
    let stop: (() => void) | undefined;
    void import("./lib/smoothScroll").then(({ smoothScroll }) => {
      if (!disposed) stop = smoothScroll();
    });
    return () => {
      disposed = true;
      stop?.();
    };
  }, [reduced, fine]);

  return fine && !reduced ? (
    <Suspense>
      <Cursor />
    </Suspense>
  ) : null;
}
export default function App({
  sections,
  footer,
  projectsArchive,
  projectDetail,
}: {
  sections?: ReactNode;
  footer?: ReactNode;
  projectsArchive?: ReactNode;
  projectDetail?: ReactNode;
}) {
  return (
    <div className="bg-noise relative min-h-screen">
      <PointerEffects />
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Suspense>{sections ?? <Sections />}</Suspense>
              </>
            }
          />
          <Route
            path="/projects"
            element={
              <Suspense>{projectsArchive ?? <ProjectsArchivePage />}</Suspense>
            }
          />
          <Route
            path="/projects/:projectId"
            element={
              <Suspense>
                {projectDetail ?? <ProjectDetail />}
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Suspense>{footer ?? <Footer />}</Suspense>
    </div>
  );
}
