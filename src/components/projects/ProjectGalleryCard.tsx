import { ArrowUpRight, MoveUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import type { PortfolioProject } from "@/types/portfolio";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { translateLocalText } from "@/i18n/localTranslation";
import { getProjectPresentation, projectShowcaseCopy } from "@/data/projectShowcase";
import { ProjectPreviewImage } from "@/components/projects/ProjectPreviewImage";
import { ProjectTechnologyList } from "@/components/projects/ProjectTechnologyList";
import { projectDetailHref } from "@/components/projects/projectLinks";

export function ProjectGalleryCard({
  project,
  index,
  lang,
  returnTo,
  priority = false,
  imageSizes,
  descriptionOverride,
}: {
  project: PortfolioProject;
  index: number;
  lang: SiteLanguage;
  returnTo?: string;
  priority?: boolean;
  imageSizes?: string;
  descriptionOverride?: string;
}) {
  const categories = project.categories ?? [];
  const description = descriptionOverride ?? project.summary ?? project.description;
  const presentation = getProjectPresentation(project.id);
  return (
    <article className="project-gallery-card" data-project-id={project.id} data-presentation={presentation} style={{ "--project-index": index } as CSSProperties}>
      <Link viewTransition className="project-gallery-art" to={projectDetailHref(project.id, returnTo)} aria-label={`${projectShowcaseCopy.viewProject[lang]}: ${translateLocalText(project.title, lang)}`}>
        <ProjectPreviewImage project={project} lang={lang} priority={priority} imageSizes={imageSizes} />
        <span className="project-card-arrow" aria-hidden="true"><ArrowUpRight /></span>
      </Link>
      <div className="project-gallery-copy">
        {categories.length > 0 && (
          <p className="project-card-category">
            {categories.slice(0, 2).map((category) => translateLocalText(category, lang)).join(" · ")}
          </p>
        )}
        <h3 dir="auto"><Link viewTransition to={projectDetailHref(project.id, returnTo)}>{translateLocalText(project.title, lang)}</Link></h3>
        {description && <p className="project-card-description">{translateLocalText(description, lang)}</p>}
        <ProjectTechnologyList project={project} lang={lang} limit={3} />
        <div className="project-card-actions">
          <Link viewTransition className="project-action-link project-action-secondary" to={projectDetailHref(project.id, returnTo)}>
            {projectShowcaseCopy.viewProject[lang]} <MoveUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
