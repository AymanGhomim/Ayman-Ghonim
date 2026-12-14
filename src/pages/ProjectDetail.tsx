import "./detail.css";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Code2, ExternalLink, Github, Layers3, X } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";
import { projects } from "@/data/projects";
import thumbnails from "@/data/thumbnails.json";
import { getCaseStudyAccent, getCaseStudyNeighbors, getProjectArchitecture, getProjectCaseStudyAssets, getProjectPositioning, caseStudyCopy, findPublicCaseStudy } from "@/data/projectCaseStudies";
import { currentLanguage, subscribeLanguage, translateLocalText, type SiteLanguage } from "@/i18n/localTranslation";
import type { CaseStudyAsset } from "@/data/projectCaseStudies";

type Thumbnail = { width: number; height: number; srcSet: string };
const thumbnailMap = thumbnails as Record<string, Thumbnail>;
const labels = {
  overview: { en: "Overview", ar: "نظرة عامة" },
  productScope: { en: "Product scope", ar: "نطاق المنتج" },
  contribution: { en: "My contribution", ar: "مساهمتي" },
  projectDetails: { en: "Project details", ar: "تفاصيل المشروع" },
  role: { en: "Role", ar: "الدور" },
  platform: { en: "Platform", ar: "المنصة" },
  category: { en: "Category", ar: "التصنيف" },
  status: { en: "Status", ar: "الحالة" },
  features: { en: "Documented capabilities", ar: "الإمكانات الموثقة" },
};
const pick = (copy: { en: string; ar: string } | undefined, lang: SiteLanguage) => copy?.[lang];

function getSafeReturnTo(search: string) {
  const requested = new URLSearchParams(search).get("returnTo");
  return requested?.startsWith("/projects") && !requested.startsWith("//") ? requested : "/projects";
}
function subscribeReturnTo(listener: () => void) {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}
function currentReturnTo() { return getSafeReturnTo(window.location.search); }

export function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, () => "en" as SiteLanguage);
  const project = findPublicCaseStudy(projects, projectId);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dir = language === "ar" ? "rtl" : "ltr";
  const t = (value?: string) => value ? translateLocalText(value, language) : "";
  // useSyncExternalStore keeps prerender and hydration identical, then reads
  // the actual URL snapshot once React attaches to the document.
  const returnTo = useSyncExternalStore(subscribeReturnTo, currentReturnTo, () => "/projects");

  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [projectId]);
  useEffect(() => {
    if (!project) return;
    const previous = document.title;
    document.title = `${project.title} — Project Case Study | Ayman Ghonim`;
    const description = project.summary ?? project.description ?? project.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) meta.content = translateLocalText(description, language);
    return () => { document.title = previous; };
  }, [project, language]);

  if (!project) return <Navigate to="/projects" replace />;
  const neighborhood = getCaseStudyNeighbors(projects, project.id);
  if (!neighborhood) return <Navigate to="/projects" replace />;
  const assets = getProjectCaseStudyAssets(project);
  const accent = getCaseStudyAccent(project.id);
  const positioning = getProjectPositioning(project.id);
  const architecture = getProjectArchitecture(project.id);
  const number = String(neighborhood.index + 1).padStart(2, "0");
  const title = t(project.title);
  const status = project.status ? t(project.status) : undefined;
  const overviewItems = project.platforms?.length ? project.platforms.slice(0, 4) : project.capabilities?.slice(0, 4);
  const openImage = (index: number, trigger: HTMLElement) => {
    setActiveImage(index);
    setLightboxOpen(true);
    lastTrigger.current = trigger;
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const closeDialog = () => {
    if (dialog.current?.open) dialog.current.close();
  };
  const showImage = (direction: number) => setActiveImage((index) => (index + direction + assets.length) % assets.length);
  const onDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      showImage((event.key === "ArrowRight" ? 1 : -1) * (dir === "rtl" ? -1 : 1));
    }
  };
  const primaryImage = assets[0];
  const thumb = thumbnailMap[project.image];
  const returnParam = `?returnTo=${encodeURIComponent(returnTo)}`;

  return (
    <article className="case-study" data-localized data-return-to={returnTo} dir={dir} style={{ "--case-accent": accent.accent, "--case-accent-soft": accent.accentSoft, "--case-glow": accent.ambient, "--case-surface": accent.surface } as React.CSSProperties}>
      <div className="case-study-shell">
        <Link viewTransition to={returnTo} className="case-back"><ArrowLeft aria-hidden="true" size={16} />{caseStudyCopy.backToProjects[language]}</Link>

        <header className="case-hero">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>{caseStudyCopy.caseStudy[language]}</span><i aria-hidden="true" />{number}</p>
            <div className="case-title-row">
              {project.id === "awsali" && <img className="case-logo" src="/projects/awsali-logo.webp" width="76" height="76" alt="Awsali" />}
              <h1>{title}</h1>
            </div>
            {positioning && <p className="case-positioning">{positioning[language]}</p>}
            <p className="case-lead">{t(project.summary ?? project.description)}</p>
            {status && <p className="case-status"><span aria-hidden="true" />{status}</p>}
            {!!project.technologies?.length && <ul className="case-tags" aria-label={caseStudyCopy.technologyStack[language]}>{project.technologies.slice(0, 7).map((technology) => <li key={technology}>{technology}</li>)}</ul>}
            <div className="case-actions">
              {project.liveUrl && <a className="case-action primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{caseStudyCopy.liveSite[language]}<ArrowUpRight aria-hidden="true" size={16} /></a>}
              {project.behanceUrl && <a className="case-action" href={project.behanceUrl} target="_blank" rel="noopener noreferrer">{caseStudyCopy.caseStudyLink[language]}<ExternalLink aria-hidden="true" size={15} /></a>}
              {project.githubUrl && <a className="case-action" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={15} />{caseStudyCopy.source[language]}</a>}
            </div>
          </div>

          <button type="button" className={`case-hero-art${project.id === "awsali" && assets.length > 1 ? " has-devices" : ""}`} onClick={(event) => openImage(0, event.currentTarget)} aria-label={`${caseStudyCopy.image[language]}: ${title}`}>
            <span className="case-art-orbit" aria-hidden="true" />
            <span className="case-browser-frame"><span className="case-browser-bar"><i /><i /><i /><b>{project.title}</b></span><img src={primaryImage?.src ?? project.image} srcSet={thumb?.srcSet} sizes="(max-width: 760px) 92vw, 56vw" width={thumb?.width ?? primaryImage?.width ?? 1280} height={thumb?.height ?? primaryImage?.height ?? 720} alt={pick(primaryImage?.alt, language) ?? `${title} interface`} fetchPriority="high" decoding="async" /></span>
            {project.id === "awsali" && assets[1] && <span className="case-phone-frame"><img src={assets[1].src} width={assets[1].width} height={assets[1].height} alt={pick(assets[1].alt, language)} loading="lazy" decoding="async" /></span>}
            <span className="case-art-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
          </button>
        </header>

        <dl className="case-facts" aria-label={caseStudyCopy.projectOverview[language]}>
          {!!project.platforms?.length && <Fact icon={<Layers3 />} label={labels.platform[language]} value={project.platforms.slice(0, 2).map(t).join(" · ")} />}
          {!!project.categories?.length && <Fact icon={<Code2 />} label={labels.category[language]} value={project.categories.map(t).join(" · ")} />}
          {!!project.roles?.length && <Fact icon={<Check />} label={labels.role[language]} value={project.roles.map(t).join(" · ")} />}
          {status && <Fact icon={<span className="case-dot" />} label={labels.status[language]} value={status} />}
        </dl>

        <section className="case-overview" aria-labelledby="case-overview-title">
          <div className="case-overview-copy"><p className="case-eyebrow"><span>01</span><i aria-hidden="true" />{caseStudyCopy.projectOverview[language]}</p><h2 id="case-overview-title">{t(project.summary ?? project.description)}</h2>{project.summary && project.description && project.summary !== project.description && <p>{t(project.description)}</p>}</div>
          {!!overviewItems?.length && <div className="case-capability-grid">{overviewItems.map((item, index) => <div className="case-capability" key={item}><span className="case-capability-icon">{[<Code2 />, <Layers3 />, <Check />, <ArrowUpRight />][index]}</span><p>{t(item)}</p></div>)}</div>}
        </section>

        {(project.challenge || project.solution || project.designProcess || project.developmentProcess || project.results) && <section className="case-story-grid" aria-label={caseStudyCopy.projectOverview[language]}>
          {project.challenge && <Story number="02" label={caseStudyCopy.challenge[language]} text={t(project.challenge)} kind="challenge" />}
          {project.solution && <Story number="03" label={caseStudyCopy.solution[language]} text={t(project.solution)} kind="solution" />}
          {project.results && <Story number="09" label={caseStudyCopy.results[language]} text={t(project.results)} kind="results" />}
          {(project.roles?.length || project.designProcess || project.developmentProcess) && <div className="case-panel case-contribution"><p className="case-eyebrow"><span>04</span><i aria-hidden="true" />{caseStudyCopy.myContribution[language]}</p><h2>{project.roles?.map(t).join(" · ") || (language === "ar" ? "مساهمة موثقة" : "Documented contribution")}</h2>{project.designProcess && <p>{t(project.designProcess)}</p>}{project.developmentProcess && <p>{t(project.developmentProcess)}</p>}{project.id === "call99" && <ul className="case-check-list">{(language === "ar" ? ["تصميم التجربة للأدوار المختلفة", "تطوير واجهات بوابات الإدارة وخدمة العملاء والفريق الميداني"] : ["Designed the experience across project roles", "Built the Admin, Customer Service and Ground Team front-end portals"]).map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>}</div>}
          {!!project.capabilities?.length && <div className="case-panel case-features"><p className="case-eyebrow"><span>05</span><i aria-hidden="true" />{project.id === "awsali" ? caseStudyCopy.documentedScope[language] : labels.features[language]}</p><h2>{caseStudyCopy.features[language]}</h2><ul className="case-check-list">{project.capabilities.slice(0, 8).map((item) => <li key={item}><Check size={15} aria-hidden="true" />{t(item)}</li>)}</ul></div>}
        </section>}

        {architecture && <section className="case-architecture"><div className="case-section-heading"><p className="case-eyebrow"><span>06</span><i aria-hidden="true" />{caseStudyCopy.architecture[language]}</p><h2>{caseStudyCopy.architecture[language]}</h2></div><div className="case-architecture-flow"><div className="case-architecture-group">{architecture.clients.map((item) => <div className="case-architecture-node" key={item.en}>{item[language]}</div>)}</div><ArrowRight aria-hidden="true" className="case-architecture-arrow" /><div className="case-architecture-api"><Code2 aria-hidden="true" /><strong>{architecture.api[language]}</strong></div><ArrowRight aria-hidden="true" className="case-architecture-arrow" /><div className="case-architecture-group">{architecture.services.map((item) => <div className="case-architecture-node" key={item.en}>{item[language]}</div>)}</div></div><p className="case-architecture-note">{t(project.architecture)}</p></section>}

        {assets.length > 1 && <section className="case-gallery" aria-labelledby="case-gallery-title"><div className="case-section-heading"><p className="case-eyebrow"><span>07</span><i aria-hidden="true" />{caseStudyCopy.gallery[language]}</p><h2 id="case-gallery-title">{caseStudyCopy.gallery[language]}</h2></div><div className="case-gallery-grid">{assets.map((asset, index) => <GalleryImage key={asset.src} asset={asset} index={index} lang={language} projectTitle={title} onOpen={openImage} />)}</div></section>}

        {!!project.technologies?.length && <section className="case-stack"><div><p className="case-eyebrow"><span>08</span><i aria-hidden="true" />{caseStudyCopy.technologyStack[language]}</p><h2>{caseStudyCopy.technologyStack[language]}</h2><p>{language === "ar" ? "تقنيات المشروع كما هي موثقة." : "Technologies documented for this project."}</p></div><ul>{project.technologies.map((technology) => <li key={technology}><Code2 aria-hidden="true" size={16} />{technology}</li>)}</ul></section>}

        {project.projectNotes && <aside className="case-note"><strong>{caseStudyCopy.implementationNotes[language]}</strong><p>{t(project.projectNotes)}</p></aside>}

        <nav className="case-project-nav" aria-label={language === "ar" ? "التنقل بين المشاريع" : "Project navigation"}>
          <Link viewTransition to={`/projects/${neighborhood.previous.id}${returnParam}`}><span><ArrowLeft size={15} aria-hidden="true" />{caseStudyCopy.previous[language]}</span><ProjectNavPreview project={neighborhood.previous} title={t(neighborhood.previous.title)} /><strong>{t(neighborhood.previous.title)}</strong></Link>
          <Link viewTransition to={`/projects/${neighborhood.next.id}${returnParam}`} className="case-next"><span>{caseStudyCopy.next[language]}<ArrowRight size={15} aria-hidden="true" /></span><ProjectNavPreview project={neighborhood.next} title={t(neighborhood.next.title)} /><strong>{t(neighborhood.next.title)}</strong></Link>
        </nav>
      </div>

      <dialog className="case-lightbox" ref={dialog} aria-label={caseStudyCopy.gallery[language]} onKeyDown={onDialogKeyDown} onClose={() => { setLightboxOpen(false); requestAnimationFrame(() => lastTrigger.current?.focus()); }}>
        <button type="button" className="case-lightbox-close" onClick={closeDialog} aria-label={caseStudyCopy.closeImage[language]}><X /></button>
        {assets.length > 1 && <button type="button" className="case-lightbox-prev" onClick={() => showImage(dir === "rtl" ? 1 : -1)} aria-label={caseStudyCopy.previousImage[language]}>{dir === "rtl" ? <ChevronRight /> : <ChevronLeft />}</button>}
        <LightboxImage asset={lightboxOpen ? assets[activeImage] : undefined} title={title} lang={language} />
        {assets.length > 1 && <button type="button" className="case-lightbox-next" onClick={() => showImage(dir === "rtl" ? -1 : 1)} aria-label={caseStudyCopy.nextImage[language]}>{dir === "rtl" ? <ChevronLeft /> : <ChevronRight />}</button>}
        <p>{pick(assets[activeImage]?.caption, language) ?? `${caseStudyCopy.imageCount[language]} ${activeImage + 1} ${caseStudyCopy.imageOf[language]} ${assets.length}`}</p>
      </dialog>
    </article>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) { return <div className="case-fact"><dt><span>{icon}</span>{label}</dt><dd>{value}</dd></div>; }
function Story({ number, label, text, kind }: { number: string; label: string; text: string; kind: string }) { return <div className={`case-panel case-${kind}`}><p className="case-eyebrow"><span>{number}</span><i aria-hidden="true" />{label}</p><h2>{label}</h2><p>{text}</p></div>; }
function GalleryImage({ asset, index, lang, projectTitle, onOpen }: { asset: CaseStudyAsset; index: number; lang: SiteLanguage; projectTitle: string; onOpen: (index: number, trigger: HTMLElement) => void }) { const thumb = thumbnailMap[asset.src]; return <button type="button" className="case-gallery-image" onClick={(event) => onOpen(index, event.currentTarget)} aria-label={`${caseStudyCopy.image[lang]}: ${pick(asset.caption, lang) ?? projectTitle}`}><img src={thumb ? asset.src.replace(/\.png$/, ".webp") : asset.src} srcSet={thumb?.srcSet} sizes="(max-width: 760px) 92vw, 48vw" width={thumb?.width ?? asset.width} height={thumb?.height ?? asset.height} loading="lazy" decoding="async" alt={pick(asset.alt, lang)} /><span>{pick(asset.caption, lang) ?? projectTitle}<ArrowUpRight size={16} aria-hidden="true" /></span></button>; }
function LightboxImage({ asset, title, lang }: { asset?: CaseStudyAsset; title: string; lang: SiteLanguage }) { if (!asset) return null; return <img src={asset.src} width={asset.width} height={asset.height} alt={pick(asset.alt, lang) ?? title} decoding="async" />; }
function ProjectNavPreview({ project, title }: { project: typeof projects[number]; title: string }) { const thumb = thumbnailMap[project.image]; return <img className="case-project-nav-image" src={thumb ? project.image.replace(/\.png$/, ".webp") : project.image} srcSet={thumb?.srcSet} sizes="72px" width={thumb?.width ?? 160} height={thumb?.height ?? 90} alt="" loading="lazy" decoding="async" aria-hidden="true" title={title} />; }
