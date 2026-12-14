import {
  careerIntro,
  careerMilestones,
  type CareerId,
} from "@/data/careerJourney";
import type { SiteLanguage } from "@/i18n/localTranslation";
import type { ReactNode } from "react";

export function CareerRoadmap({
  lang,
  artworkReady,
  active,
  expanded,
  onSelect,
  onOpen,
  children,
}: {
  lang: SiteLanguage;
  artworkReady: boolean;
  active: CareerId;
  expanded?: CareerId;
  onSelect: (id: CareerId) => void;
  onOpen: (id: CareerId) => void;
  children: ReactNode;
}) {
  return (
    <div className="career-roadmap" aria-label={careerIntro.journey[lang]}>
      <div className="career-scenery" aria-hidden="true">
        {artworkReady && (
          <img
            src="/experience/mountain.webp"
            width="1600"
            height="507"
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="career-scenery-shade" />
      </div>

      <div className="career-landmarks" aria-label={careerIntro.journey[lang]}>
        <svg
          className="career-trail"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="careerTrail" x1="0" x2="0" y1="1" y2="0">
              <stop stopColor="#7c3aed" stopOpacity=".14" />
              <stop offset=".5" stopColor="#a78bfa" />
              <stop offset="1" stopColor="#e9d5ff" />
            </linearGradient>
          </defs>
          <path
            d="M13 68 C28 58 6 49 24 36 S20 15 29 8"
            fill="none"
            stroke="url(#careerTrail)"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {careerMilestones.map((milestone, index) => {
          const selected = active === milestone.id;
          return (
            <button
              key={index}
              type="button"
              className="career-landmark"
              style={{
                insetInlineStart: milestone.position[0] + "%",
                top: milestone.position[1] + "%",
              }}
              data-active={selected}
              aria-label={milestone.label[lang]}
              aria-controls={`career-entry-${milestone.id}`}
              aria-expanded={expanded === milestone.id}
              onMouseEnter={() => onSelect(milestone.id)}
              onFocus={() => onSelect(milestone.id)}
              onClick={() => onOpen(milestone.id)}
            >
              <span className="career-landmark-dot" aria-hidden="true" />
              <span className="career-landmark-label">
                {milestone.label[lang]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="career-card-list">{children}</div>
    </div>
  );
}
