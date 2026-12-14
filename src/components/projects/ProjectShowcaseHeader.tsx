import { Boxes, Code2, MonitorSmartphone } from "lucide-react";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { projectShowcaseCopy } from "@/data/projectShowcase";

const icons = [Boxes, MonitorSmartphone, Code2];

export function ProjectShowcaseHeader({ lang }: { lang: SiteLanguage }) {
  return (
    <header className="project-intro">
      <div className="project-intro-copy">
        <p className="project-kicker">
          <bdi>{lang === "en" ? "06" : "٠٦"}</bdi>
          <span>/ {projectShowcaseCopy.label[lang]}</span>
          <i aria-hidden="true" />
        </p>
        <h2 id="projects-title">{projectShowcaseCopy.title[lang]}</h2>
        <p className="project-intro-subtitle">{projectShowcaseCopy.subtitle[lang]}</p>
        <p className="project-intro-description">{projectShowcaseCopy.description[lang]}</p>
        <ul className="project-intro-values">
          {projectShowcaseCopy.values.map((value, index) => {
            const Icon = icons[index];
            return (
              <li key={value.en}>
                <Icon aria-hidden="true" />
                <span>{value[lang]}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="project-intro-art" aria-hidden="true">
        <span className="project-intro-orbit project-intro-orbit-a" />
        <span className="project-intro-orbit project-intro-orbit-b" />
        <img src="/projects/showcase-intro.webp" width="1200" height="598" loading="lazy" decoding="async" alt="" />
      </div>
    </header>
  );
}
