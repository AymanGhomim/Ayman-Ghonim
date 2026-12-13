import { ArrowDown } from "lucide-react";
import { HeroContent, HeroSocial } from "@/components/hero/HeroContent";
import { HeroPortrait, TechnologyStack } from "@/components/hero/HeroPortrait";
import { useEffect, useRef } from "react";
export function Hero() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = hero.current!;
    const observer = new IntersectionObserver(([entry]) =>
      el.classList.toggle("offscreen", !entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={hero}
      id="top"
      className="hero-premium relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="hero-backdrop" aria-hidden />
      <div className="hero-light" aria-hidden />

      <div className="container-x hero-layout relative z-10 grid items-center gap-10 pb-20 pt-32 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6 lg:pb-16 lg:pt-28">
        <HeroContent />
        <HeroPortrait />
        <div className="hero-mobile-social hero-social-row">
          <HeroSocial />
        </div>
        <TechnologyStack />
      </div>

      <a
        href="#about"

        className="hero-scroll-hint"
        aria-label="Scroll to the about section"
      >
        <span>Scroll Down</span>
        <span>
          <ArrowDown size={13} />
        </span>
      </a>
    </section>
  );
}
