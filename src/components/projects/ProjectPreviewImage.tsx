import { useState } from "react";
import thumbnails from "@/data/thumbnails.json";
import type { PortfolioProject } from "@/types/portfolio";
import type { SiteLanguage } from "@/i18n/localTranslation";
import { projectShowcaseCopy } from "@/data/projectShowcase";

export function ProjectPreviewImage({
  project,
  lang,
  featured = false,
  priority = false,
  imageSizes,
}: {
  project: PortfolioProject;
  lang: SiteLanguage;
  featured?: boolean;
  priority?: boolean;
  imageSizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  const awsaliDesktop = featured && project.id === "awsali";
  const awsaliArchive = !featured && project.id === "awsali";
  const thumbnail = thumbnails[project.image as keyof typeof thumbnails];
  const srcSet = thumbnail?.srcSet;
  const firstThumb = srcSet?.split(",").at(-1)?.trim().split(" ")[0];
  const src = awsaliDesktop || awsaliArchive ? "/projects/awsali-website-screen.webp" : firstThumb ?? project.image;

  if (failed) {
    return (
      <div className="project-image-fallback" role="img" aria-label={`${project.title} — ${projectShowcaseCopy.imageUnavailable[lang]}`}>
        <span aria-hidden="true">{project.title.trim().slice(0, 2).toUpperCase()}</span>
        <small>{projectShowcaseCopy.imageUnavailable[lang]}</small>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={awsaliDesktop || awsaliArchive ? undefined : srcSet}
      sizes={imageSizes ?? (awsaliDesktop ? "(max-width: 760px) 90vw, (max-width: 1200px) 58vw, 700px" : "(max-width: 700px) 90vw, (max-width: 1100px) 46vw, 410px")}
      width={awsaliDesktop || awsaliArchive ? 1280 : thumbnail?.width ?? 1280}
      height={awsaliDesktop || awsaliArchive ? 617 : thumbnail?.height ?? 720}
      data-preview-shape={!awsaliDesktop && thumbnail && thumbnail.width / thumbnail.height < 1.12 ? "portrait" : "landscape"}
      alt={`${project.title} — ${projectShowcaseCopy.preview[lang]}`}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "low"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
