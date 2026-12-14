import { useEffect, useSyncExternalStore } from "react";
import { ArrowUpRight, Grid2X2 } from "lucide-react";
import { Link } from "react-router";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectGalleryCard } from "@/components/projects/ProjectGalleryCard";
import { ProjectShowcaseHeader } from "@/components/projects/ProjectShowcaseHeader";
import { featuredAwsaliSummary, getHomepageFeaturedProjects, getPublicProjects, projectShowcaseCopy } from "@/data/projectShowcase";
import { currentLanguage, subscribeLanguage, type SiteLanguage } from "@/i18n/localTranslation";
import type { PortfolioProject } from "@/types/portfolio";

export function Projects({ projects }: { projects: PortfolioProject[] }) {
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, () => "en" as SiteLanguage);
  useEffect(() => {
    const section = document.getElementById("work");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.classList.toggle("projects-in-view", entry.isIntersecting);
    }, { rootMargin: "80px" });
    const updateVisibility = () => section.classList.toggle("projects-hidden", document.hidden);
    observer.observe(section);
    document.addEventListener("visibilitychange", updateVisibility);
    updateVisibility();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const featured = getHomepageFeaturedProjects(projects);
  const publicCount = getPublicProjects(projects).length;
  const flagship = featured.find((entry) => entry.flagship);
  const supporting = featured.filter((entry) => !entry.flagship);
  const format = new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US");

  if (!flagship) return null;

  return (
    <section id="work" className="projects-exhibit home-featured-projects" aria-labelledby="projects-title" data-localized dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="projects-exhibit-container">
        <ProjectShowcaseHeader lang={language} />
        <FeaturedProject project={flagship.project} lang={language} summaryOverride={featuredAwsaliSummary[language]} />
        {supporting.length > 0 && (
          <div className="project-gallery-grid homepage-supporting-projects" aria-label={language === "en" ? "More featured projects" : "مشاريع مميزة أخرى"}>
            {supporting.map(({ project }, index) => (
              <ProjectGalleryCard key={project.id} project={project} index={index} lang={language} descriptionOverride={project.id === "awsali" ? featuredAwsaliSummary[language] : undefined} />
            ))}
          </div>
        )}
        <div className="projects-explore-wrap">
          <span className="projects-explore-line" aria-hidden="true" />
          <Link className="projects-explore-button" to="/projects">
            <Grid2X2 aria-hidden="true" />
            <span>{projectShowcaseCopy.explore[language]} <bdi>({format.format(publicCount)})</bdi></span>
            <ArrowUpRight className="projects-explore-arrow" aria-hidden="true" />
          </Link>
          <span className="projects-explore-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
