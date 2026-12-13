import { Layers3, Zap, Box } from "lucide-react";
import { expertiseText as text } from "@/data/skills";
import type { SiteLanguage } from "@/i18n/localTranslation";
const icons = [Layers3, Zap, Box];
export function ExpertiseIntro({
  lang,
  ready,
}: {
  lang: SiteLanguage;
  ready: boolean;
}) {
  return (
    <header className="tech-intro">
      <p className="tech-kicker">
        <span>{text.number[lang]}</span> / {text.section[lang]}
      </p>
      <h2 id="tech-title">{text.title[lang]}</h2>
      <p className="tech-accent">{text.subtitle[lang]}</p>
      <p className="tech-description">{text.description[lang]}</p>
      <ul>
        {text.tags.map((tag, i) => {
          const Icon = icons[i];
          return (
            <li key={tag.en}>
              {ready ? <Icon aria-hidden /> : <span aria-hidden />}
              {tag[lang]}
            </li>
          );
        })}
      </ul>
    </header>
  );
}
