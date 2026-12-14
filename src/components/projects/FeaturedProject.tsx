import { ArrowUpRight, ExternalLink, Layers3, QrCode, Settings2, Smartphone } from "lucide-react";
import { Link } from "react-router";
import type { PortfolioProject } from "@/types/portfolio";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { translateLocalText } from "@/i18n/localTranslation";
import { featuredAwsaliScope, projectShowcaseCopy } from "@/data/projectShowcase";
import { ProjectPreviewImage } from "@/components/projects/ProjectPreviewImage";
import { ProjectTechnologyList } from "@/components/projects/ProjectTechnologyList";
import { projectDetailHref } from "@/components/projects/projectLinks";

const scopeIcons = [QrCode, Smartphone, Settings2, Layers3];

export function FeaturedProject({ project, lang, returnTo, summaryOverride }: { project: PortfolioProject; lang: SiteLanguage; returnTo?: string; summaryOverride?: string }) {
  const awsali = project.id === "awsali";
  const summary = summaryOverride ?? project.summary ?? project.description ?? "";
  const scope = awsali
    ? featuredAwsaliScope
    : (project.roles?.length ? project.roles : project.categories ?? []).slice(0, 4).map((item) => ({
        en: translateLocalText(item, "en"), ar: translateLocalText(item, "ar"),
      }));

  return (
    <article className={`featured-project${awsali ? " is-awsali" : ""}`} aria-labelledby="featured-project-title">
      <div className="featured-project-copy">
        <p className="featured-project-label"><span className="featured-project-label-dot" />{projectShowcaseCopy.featured[lang]}</p>
        <div className="featured-project-identity">
          {awsali && <img className="featured-project-logo" src="/projects/awsali-logo.webp" width="80" height="80" alt="Awsali" loading="lazy" decoding="async" />}
          <div>
            <p className="featured-project-category">{(project.categories ?? []).slice(0, 2).map((item) => translateLocalText(item, lang)).join(" · ")}</p>
            <h3 id="featured-project-title" dir="auto">{translateLocalText(project.title, lang)}</h3>
          </div>
        </div>
        <p className="featured-project-summary">{translateLocalText(summary, lang)}</p>
        {project.status && (
          <p className="featured-project-status">
            <span className="project-status-dot" />
            <span>{projectShowcaseCopy.status[lang]}:</span>
            <bdi>{project.id === "awsali" && project.status === "In Development" ? projectShowcaseCopy.inDevelopment[lang] : translateLocalText(project.status, lang)}</bdi>
          </p>
        )}
        <ProjectTechnologyList project={project} lang={lang} limit={4} />
        <div className="featured-project-actions">
          <Link viewTransition className="project-button project-button-primary" to={projectDetailHref(project.id, returnTo)}>
            {projectShowcaseCopy.viewProject[lang]} <ArrowUpRight aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a className="project-button project-button-outline" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {projectShowcaseCopy.liveSite[lang]} <ExternalLink aria-hidden="true" />
            </a>
          )}
          {project.behanceUrl && (
            <a className="project-button project-button-outline" href={project.behanceUrl} target="_blank" rel="noopener noreferrer">
              {projectShowcaseCopy.caseStudy[lang]} <ExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="featured-project-media" role="group" aria-label={projectShowcaseCopy.preview[lang]}>
        <span className="featured-project-glow featured-project-glow-a" aria-hidden="true" />
        <span className="featured-project-orbit" aria-hidden="true" />
        <div className="featured-laptop" aria-label={`${translateLocalText(project.title, lang)} — ${projectShowcaseCopy.preview[lang]}`}>
          <div className="featured-laptop-bezel"><ProjectPreviewImage project={project} lang={lang} featured /></div>
          <span className="featured-laptop-base" aria-hidden="true" />
        </div>
        {awsali && (
          <div className="featured-phone" aria-label={`${translateLocalText(project.title, lang)} — ${lang === "en" ? "owner mobile app screenshot" : "لقطة من تطبيق المالك"}`}>
            <span className="featured-phone-camera" aria-hidden="true" />
            <img src="/projects/awsali-mobile-app.webp" width="591" height="1280" loading="lazy" decoding="async" alt={`${lang === "en" ? "Authentic Arabic Awsali vehicle owner app screen" : "واجهة أصلية باللغة العربية لتطبيق مالك المركبة في أوصلي"}`} />
          </div>
        )}
      </div>

      <aside className="featured-project-scope" aria-label={projectShowcaseCopy.productScope[lang]}>
        <h4>{projectShowcaseCopy.productScope[lang]}</h4>
        <ul>
          {scope.map((item, index) => {
            const Icon = awsali ? scopeIcons[index] : Layers3;
            return <li key={`${item.en}-${index}`}><span className="featured-scope-icon"><Icon aria-hidden="true" /></span><span>{item[lang]}</span></li>;
          })}
        </ul>
      </aside>
    </article>
  );
}
