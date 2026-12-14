import { useEffect, type RefObject } from "react";

/** Adds a permanent first-view flag and a visibility-aware active flag without hiding SSR content. */
export function useSectionMotion<T extends HTMLElement>(
  ref: RefObject<T | null>,
  className = "motion-ready",
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let inView = false;
    const sync = () => {
      element.classList.toggle(className, inView);
      element.classList.toggle("motion-active", inView && !document.hidden);
    };
    if (!("IntersectionObserver" in window)) {
      inView = true;
      sync();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { rootMargin: "80px 0px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      element.classList.remove("motion-active");
    };
  }, [className, ref]);
}
