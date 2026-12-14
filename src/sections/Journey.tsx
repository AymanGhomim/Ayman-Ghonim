import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CareerEntryCard } from "@/components/experience/CareerEntryCard";
import { CareerHeader } from "@/components/experience/CareerHeader";
import { CareerRoadmap } from "@/components/experience/CareerRoadmap";
import { careerEntries, type CareerId } from "@/data/careerJourney";
import { currentLanguage, subscribeLanguage } from "@/i18n/localTranslation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Experience() {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    currentLanguage,
    () => "en" as const,
  );
  const section = useRef<HTMLElement>(null);
  const [artworkReady, setArtworkReady] = useState(false);
  const [active, setActive] = useState<CareerId>("freelance");
  const [expanded, setExpanded] = useState<CareerId>();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = section.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        element.classList.toggle("career-in-view", entry.isIntersecting);
        if (entry.isIntersecting) setArtworkReady(true);
      },
      { rootMargin: "140px" },
    );
    observer.observe(element);

    const syncVisibility = () =>
      element.classList.toggle(
        "career-motion-running",
        !document.hidden && element.classList.contains("career-in-view"),
      );
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  function open(id: CareerId) {
    setActive(id);
    setExpanded(id);
    requestAnimationFrame(() =>
      document.getElementById(`career-entry-${id}`)?.scrollIntoView({
        block: "nearest",
        behavior: reducedMotion ? "instant" : "smooth",
      }),
    );
  }

  return (
    <section
      ref={section}
      id="experience"
      className="career-section"
      aria-labelledby="career-title"
      data-localized=""
    >
      <div className="container-x career-container">
        <CareerHeader lang={lang} artworkReady={artworkReady} />
        <CareerRoadmap
          lang={lang}
          artworkReady={artworkReady}
          active={active}
          expanded={expanded}
          onSelect={setActive}
          onOpen={open}
        >
          {careerEntries.map((entry) => (
            <CareerEntryCard
              key={entry.id}
              entry={entry}
              lang={lang}
              artworkReady={artworkReady}
              active={active === entry.id}
              expanded={expanded === entry.id}
              onActive={setActive}
              onToggle={(id) => {
                setActive(id);
                setExpanded((current) => (current === id ? undefined : id));
              }}
            />
          ))}
        </CareerRoadmap>
      </div>
    </section>
  );
}
