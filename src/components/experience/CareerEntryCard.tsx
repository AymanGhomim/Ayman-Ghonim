import { useRef } from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
} from "lucide-react";
import {
  careerIntro,
  relatedProjects,
  type CareerId,
} from "@/data/careerJourney";
import type { SiteLanguage } from "@/i18n/localTranslation";

type Entry = (typeof import("@/data/careerJourney").careerEntries)[number];

export function CareerEntryCard({
  entry,
  lang,
  artworkReady,
  expanded,
  active,
  onToggle,
  onActive,
}: {
  entry: Entry;
  lang: SiteLanguage;
  artworkReady: boolean;
  expanded: boolean;
  active: boolean;
  onToggle: (id: CareerId) => void;
  onActive: (id: CareerId) => void;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const image = artworkReady
    ? `/experience/${entry.illustration}.webp`
    : undefined;
  const projects = relatedProjects(entry.projectIds);
  const detailsId = `career-details-${entry.id}`;

  return (
    <article
      id={`career-entry-${entry.id}`}
      className="career-card"
      data-active={active}
      data-kind={entry.kind}
      aria-labelledby={`career-heading-${entry.id}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onActive(entry.id);
      }}
      onFocus={() => onActive(entry.id)}
    >
      <div className="career-card-identity">
        <span className="career-org-icon" aria-hidden="true">
          <BriefcaseBusiness />
        </span>
        <div>
          <h3 id={`career-heading-${entry.id}`} dir="auto">
            {entry.title[lang]}
          </h3>
          <p dir="auto">{entry.role[lang]}</p>
        </div>
        <span className="career-date">
          <CalendarDays aria-hidden="true" />
          <bdi>{entry.period[lang]}</bdi>
        </span>
      </div>

      <div className="career-card-content">
        <p className="career-role-title">{entry.role[lang]}</p>
        <p className="career-card-summary">{entry.description[lang]}</p>
        {entry.technologies.length > 0 && (
          <ul
            className="career-tech-list"
            aria-label={careerIntro.technologies[lang]}
          >
            {entry.technologies.map((technology) => (
              <li key={technology}>
                <bdi>{technology}</bdi>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="career-card-visual" aria-hidden="true">
        {image && (
          <img
            src={image}
            width="448"
            height="448"
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      <button
        ref={trigger}
        type="button"
        className="career-details-toggle"
        aria-label={
          expanded ? careerIntro.close[lang] : careerIntro.details[lang]
        }
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => onToggle(entry.id)}
      >
        <ChevronDown aria-hidden="true" />
      </button>

      <div id={detailsId} className="career-details" hidden={!expanded}>
        {expanded && (
          <>
            <div>
              <h4>{careerIntro.responsibilities[lang]}</h4>
              <ul className="career-responsibilities">
                {entry.responsibilities.map((item, index) => (
                  <li key={index}>{item[lang]}</li>
                ))}
              </ul>
            </div>
            {projects.length > 0 && (
              <div className="career-related">
                <h4>{careerIntro.related[lang]}</h4>
                {projects.map((project) => (
                  <Link key={project.id} to={`/projects/${project.id}`}>
                    <bdi>{project.title}</bdi>
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
