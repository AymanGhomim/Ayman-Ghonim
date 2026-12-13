import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import { AboutDetails } from "@/components/about/AboutDetails";
import { AboutHeadline } from "@/components/about/AboutHeadline";
import { aboutCopy } from "@/data/about";
import { currentLanguage, subscribeLanguage } from "@/i18n/localTranslation";
import { useMediaQuery } from "@/hooks/useMediaQuery";

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = (event.target as Element).closest<HTMLAnchorElement>(
    "a.bio-card",
  );
  if (!card) return;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty(
    "--tilt-y",
    ((event.clientX - bounds.left) / bounds.width - 0.5) * 5 + "deg",
  );
  card.style.setProperty(
    "--tilt-x",
    ((event.clientY - bounds.top) / bounds.height - 0.5) * -5 + "deg",
  );
}

export function About() {
  const language = useSyncExternalStore(
    subscribeLanguage,
    currentLanguage,
    () => "en" as const,
  );
  const copy = aboutCopy[language];
  const canTilt = useMediaQuery(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
  );
  const section = useRef<HTMLElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = section.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLoad(true);
        observer.disconnect();
      },
      { rootMargin: "160px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={section}
      id="about"
      className={load ? "about-in-view" : undefined}
      aria-labelledby="about-title"
      data-localized=""
      onPointerMove={canTilt ? tilt : undefined}
    >
      <div className="container-x">
        <AboutHeadline copy={copy} />
        <AboutDetails copy={copy} language={language} load={load} />
      </div>
    </section>
  );
}
