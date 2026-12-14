import { Activity, Layers3, Target } from "lucide-react";
import { careerIntro } from "@/data/careerJourney";
import type { SiteLanguage } from "@/i18n/localTranslation";

const icons = [Target, Layers3, Activity];

export function CareerHeader({
  lang,
  artworkReady,
}: {
  lang: SiteLanguage;
  artworkReady: boolean;
}) {
  return (
    <>
      <header className="career-intro">
        <div className="career-copy">
          <p className="career-kicker">
            <span>{lang === "en" ? "04" : "٠٤"}</span>
            <span>/ {careerIntro.label[lang]}</span>
          </p>
          <h2 id="career-title">{careerIntro.title[lang]}</h2>
          <p className="career-subtitle">{careerIntro.subtitle[lang]}</p>
          <p className="career-summary">{careerIntro.description[lang]}</p>
          <ul className="career-values">
            {careerIntro.tags.map((tag, index) => {
              const Icon = icons[index];
              return (
                <li key={tag.en}>
                  <Icon aria-hidden />
                  {tag[lang]}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="career-feature-art" aria-hidden="true">
          {artworkReady && (
            <img
              src="/experience/briefcase.webp"
              width="448"
              height="448"
              alt=""
              fetchPriority="low"
              decoding="async"
            />
          )}
          <span className="career-feature-orbit" />
        </div>
      </header>
    </>
  );
}
