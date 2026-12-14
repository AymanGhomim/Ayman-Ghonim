import { useScrollProgress } from "@/hooks/useScrollProgress";

/** Thin gradient progress bar at the very top of the page. */
export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      aria-hidden
      ref={progress}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] origin-left"
      style={{
        transform: "scaleX(var(--scroll-progress, 0))",
        background: "linear-gradient(90deg, var(--accent-from), var(--accent-to))",
      }}
    />
  );
}
