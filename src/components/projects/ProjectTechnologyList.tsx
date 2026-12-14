import type { PortfolioProject } from "@/types/portfolio";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { projectShowcaseCopy } from "@/data/projectShowcase";

export function ProjectTechnologyList({
  project,
  lang,
  limit = 4,
}: {
  project: PortfolioProject;
  lang: SiteLanguage;
  limit?: number;
}) {
  const technologies = project.technologies ?? [];
  if (!technologies.length) return null;
  const visible = technologies.slice(0, limit);
  const additional = technologies.slice(limit);
  return (
    <div className="project-tech-area">
      <ul className="project-tech-list" aria-label={projectShowcaseCopy.technologies[lang]}>
        {visible.map((technology) => <li key={technology}><bdi>{technology}</bdi></li>)}
      </ul>
      {additional.length > 0 && (
        <details className="project-tech-more">
          <summary aria-label={`${projectShowcaseCopy.allTechnologies[lang]} (${additional.length})`}>
            +{additional.length}
          </summary>
          <ul className="project-tech-list project-tech-list-extra" aria-label={projectShowcaseCopy.allTechnologies[lang]}>
            {additional.map((technology) => <li key={technology}><bdi>{technology}</bdi></li>)}
          </ul>
        </details>
      )}
    </div>
  );
}
