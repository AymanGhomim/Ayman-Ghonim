import { useEffect, useRef } from "react";

/** 0 → 1 scroll progress of the whole page. */
export function useScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    let maxScroll = 0;
    const updateProgress = () => {
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      bar.current?.style.setProperty("--scroll-progress", String(progress));
    };
    const measurePage = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        updateProgress();
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateProgress);
    };
    const resizeObserver = new ResizeObserver(measurePage);
    resizeObserver.observe(document.body);
    measurePage();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measurePage);
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measurePage);
    };
  }, []);

  return bar;
}
