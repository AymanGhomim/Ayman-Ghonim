import { useRef } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { expertiseText, stack, type groups } from "@/data/skills";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { TechnologyIcon } from "./TechnologyEcosystem";
type Props = {
  group: (typeof groups)[number];
  lang: SiteLanguage;
  ready: boolean;
  highlighted: boolean;
  expanded: boolean;
  toggle: () => void;
};
export function ExpertiseCard({
  group,
  lang,
  ready,
  highlighted,
  expanded,
  toggle,
}: Props) {
  const trigger = useRef<HTMLButtonElement>(null);
  const { id, title, summary, description, skills, related, brands } = group;
  const panel = "details-" + id;
  return (
    <article
      className="tech-card"
      data-highlight={highlighted || expanded}
      onKeyDown={(e) => {
        if (e.key === "Escape" && expanded) {
          toggle();
          trigger.current?.focus();
        }
      }}
    >
      <h3>
        <button
          type="button"
          ref={trigger}
          id={"tech-" + id}
          aria-controls={panel}
          aria-expanded={expanded}
          onClick={toggle}
        >
          <img
            className="tech-art"
            src={ready ? "/expertise/" + id + ".webp" : undefined}
            alt=""
            width="288"
            height="288"
            loading="lazy"
            decoding="async"
          />
          <span>
            {title[lang]}
            <small
              dir={id === "design" ? (lang === "ar" ? "rtl" : "ltr") : "ltr"}
            >
              {summary.map((s, i) => (
                <span key={i}>
                  {i > 0 && " · "}
                  <bdi>{typeof s === "string" ? s : s[lang]}</bdi>
                </span>
              ))}
            </small>
          </span>
          <span className="tech-arrow" aria-hidden>
            {ready && <ArrowUpRight />}
          </span>
        </button>
      </h3>
      <div id={panel} hidden={!expanded} className="tech-detail">
        {expanded && (
          <>
            <p>{description[lang]}</p>
            <ul>
              {skills.map((s) => {
                const brand = brands.find((b) => stack[b] === s);
                return (
                  <li key={typeof s === "string" ? s : s.en}>
                    {brand && <TechnologyIcon brand={brand} ready={expanded} />}
                    <bdi>{typeof s === "string" ? s : s[lang]}</bdi>
                  </li>
                );
              })}
            </ul>
            {related.length > 0 && (
              <>
                <h4>{expertiseText.related[lang]}</h4>
                {related.map((p) => (
                  <Link key={p.id} to={"/projects/" + p.id}>
                    <bdi>{p.title}</bdi>
                    <ArrowUpRight aria-hidden size={16} />
                  </Link>
                ))}
              </>
            )}
          </>
        )}
      </div>
    </article>
  );
}
