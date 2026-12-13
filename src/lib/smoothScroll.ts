import Lenis from "lenis";
export function smoothScroll() {
  const lenis = new Lenis({
    duration: 1.15,
    prevent: () => document.body.style.overflow === "hidden",
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  // Keep anchor navigation working with Lenis
  const onClick = (e: Event) => {
    const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    );
    if (!anchor) return;
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target as HTMLElement);
  };
  document.addEventListener("click", onClick);

  let raf = 0;
  const loop = (time: number) => {
    lenis.raf(time);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener("click", onClick);
    lenis.destroy();
  };
}
