import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExpertiseIntro } from "@/components/expertise/ExpertiseIntro";
import { TechnologyEcosystem } from "@/components/expertise/TechnologyEcosystem";
import { ExpertiseCard } from "@/components/expertise/ExpertiseCard";
import { currentLanguage, subscribeLanguage } from "@/i18n/localTranslation";
import { groups, type CategoryId } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Expertise() {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    currentLanguage,
    () => "en" as const,
  );
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState<CategoryId>();
  const [expanded, setExpanded] = useState<CategoryId>();
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const root = section.current!;
    let visible = false;
    const update = () =>
      root.classList.toggle("tech-running", visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) setReady(true);
      update();
    });
    observer.observe(root);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  function open(id: CategoryId) {
    setExpanded(id);
    requestAnimationFrame(() => {
      const target = document.getElementById("tech-" + id);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({
        block: "start",
        behavior: reduced ? "instant" : "smooth",
      });
    });
  }
  return (
    <section
      ref={section}
      id="expertise"
      data-localized=""
      data-ready={ready}
      aria-labelledby="tech-title"
    >
      <div className="container-x">
        <div className="tech-showcase">
          <ExpertiseIntro lang={lang} ready={ready} />
          <TechnologyEcosystem
            lang={lang}
            ready={ready}
            highlight={setActive}
            open={open}
          />
        </div>
        <div className="tech-grid">
          {groups.map((group) => (
            <ExpertiseCard
              key={group.id}
              group={group}
              lang={lang}
              ready={ready}
              highlighted={active === group.id}
              expanded={expanded === group.id}
              toggle={() => {
                if (expanded === group.id) setExpanded(undefined);
                else open(group.id);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
