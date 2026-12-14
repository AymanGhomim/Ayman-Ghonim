import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, Home, Search, X } from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router";
import { ProjectGalleryCard } from "@/components/projects/ProjectGalleryCard";
import { filterPublicProjects, getProjectPage, getProjectPageCount, getPublicProjects, projectMatchesCategory, projectShowcaseCopy, type ProjectFilterId } from "@/data/projectShowcase";
import { projects } from "@/data/projects";
import { currentLanguage, subscribeLanguage, translateLocalText, type SiteLanguage } from "@/i18n/localTranslation";
import type { PortfolioProject } from "@/types/portfolio";
import "./projects-archive.css";

const pageSize = 9;
const filters = projectShowcaseCopy.filters;
const validCategories = new Set<string>(filters.map(({ id }) => id));
const subscribeHydration = () => () => {};

export function ProjectsArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, () => "en" as SiteLanguage);
  const gridHeading = useRef<HTMLHeadingElement>(null);
  const allProjects = useMemo(() => getPublicProjects(projects), []);
  const categoryValue = hydrated ? searchParams.get("category") ?? "all" : "all";
  const category: ProjectFilterId = validCategories.has(categoryValue) ? categoryValue as ProjectFilterId : "all";
  const query = hydrated ? searchParams.get("search") ?? "" : "";
  const parsedPage = hydrated ? Number.parseInt(searchParams.get("page") ?? "1", 10) : 1;
  const matches = useMemo(() => filterPublicProjects(allProjects, category, query, (value) => translateLocalText(value, language)), [allProjects, category, language, query]);
  const pageCount = getProjectPageCount(matches.length, pageSize);
  const page = Number.isFinite(parsedPage) && parsedPage >= 1 && parsedPage <= pageCount ? parsedPage : 1;
  const visibleProjects = getProjectPage(matches, page, pageSize);
  const numberFormat = new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US");
  const returnTo = hydrated ? `${location.pathname}${location.search}` : "/projects";

  const writeParams = useCallback((update: (next: URLSearchParams) => void, replace = false) => {
    const next = new URLSearchParams(searchParams);
    update(next);
    next.delete("returnTo");
    const queryString = next.toString();
    setSearchParams(queryString ? next : {}, { replace, preventScrollReset: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (!hydrated) return;
    const rawCategory = searchParams.get("category");
    const rawPage = searchParams.get("page");
    const rawSearch = searchParams.get("search");
    const validPageText = page === 1 ? null : String(page);
    if ((rawCategory !== null && !validCategories.has(rawCategory))
      || rawPage !== validPageText
      || (rawSearch !== null && !rawSearch.trim())) {
      writeParams((next) => {
        if (!validCategories.has(rawCategory ?? "all")) next.delete("category");
        if (validPageText) next.set("page", validPageText); else next.delete("page");
        if (!rawSearch?.trim()) next.delete("search");
      }, true);
    }
  }, [searchParams, page, writeParams, hydrated]);

  useEffect(() => {
    document.title = "Projects — Ayman Ghonim | Software Engineer";
    document.querySelector('meta[name="description"]')?.setAttribute("content", "Explore Ayman Ghonim's portfolio of web applications, mobile apps, software engineering projects, and digital product design.");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", "https://aymanghonim.vercel.app/projects");
  }, []);

  const previousPage = useRef(page);
  useEffect(() => {
    if (previousPage.current !== page) {
      gridHeading.current?.focus({ preventScroll: true });
      gridHeading.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      previousPage.current = page;
    }
  }, [page]);

  return (
    <div id="project-archive" className="projects-archive" data-localized dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="projects-archive-container">
        <header className="archive-header">
          <Link className="archive-home-link" to="/#top"><Home aria-hidden="true" />{projectShowcaseCopy.backHome[language]}</Link>
          <div className="archive-heading-copy">
            <p className="archive-kicker"><span>06</span><i aria-hidden="true" />{projectShowcaseCopy.archiveLabel[language]}</p>
            <h1>{projectShowcaseCopy.archiveTitle[language]}</h1>
            <h2>{projectShowcaseCopy.archiveSubtitle[language]}</h2>
            <p className="archive-description">{projectShowcaseCopy.archiveDescription[language]}</p>
            <p className="archive-total"><bdi>{numberFormat.format(allProjects.length)}</bdi> {projectShowcaseCopy.projectsCount[language]}</p>
          </div>
          <span className="archive-orbit archive-orbit-one" aria-hidden="true" />
          <span className="archive-orbit archive-orbit-two" aria-hidden="true" />
        </header>

        <section className="archive-browser" aria-label={projectShowcaseCopy.allPublic[language]}>
          <ArchiveToolbar projects={allProjects} category={category} query={query} language={language}
            onCategory={(nextCategory) => writeParams((next) => { if (nextCategory === "all") next.delete("category"); else next.set("category", nextCategory); next.delete("page"); })}
            onSearch={(value) => writeParams((next) => { if (value) next.set("search", value); else next.delete("search"); next.delete("page"); }, true)} />

          <div className="archive-results-line" aria-live="polite" aria-atomic="true">
            <span>{language === "en" ? `Showing ${numberFormat.format(matches.length)} of ${numberFormat.format(allProjects.length)} projects` : `عرض ${numberFormat.format(matches.length)} من ${numberFormat.format(allProjects.length)} مشروعًا`}</span>
            <span>{projectShowcaseCopy.pageOf[language]} <bdi>{numberFormat.format(page)}</bdi> / <bdi>{numberFormat.format(pageCount)}</bdi></span>
          </div>

          {visibleProjects.length ? (
            <>
              <h2 className="sr-only" ref={gridHeading} tabIndex={-1}>{projectShowcaseCopy.allPublic[language]}</h2>
              <div className="archive-project-grid">
                {visibleProjects.map((project, index) => <ProjectGalleryCard key={project.id} project={project} index={index} lang={language} returnTo={returnTo} priority={page === 1 && index === 0} imageSizes="(max-width: 680px) 92vw, (max-width: 1020px) 45vw, 31vw" />)}
              </div>
              {pageCount > 1 && <ProjectsPagination page={page} pageCount={pageCount} searchParams={searchParams} language={language} />}
            </>
          ) : (
            <div className="projects-empty archive-empty" role="status">
              <span className="projects-empty-icon"><Search aria-hidden="true" /></span>
              <h2>{projectShowcaseCopy.noResultsTitle[language]}</h2>
              <p>{projectShowcaseCopy.noResults[language]}</p>
              <button type="button" className="project-button project-button-primary" onClick={() => writeParams((next) => { next.delete("category"); next.delete("search"); next.delete("page"); })}>{projectShowcaseCopy.reset[language]}</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function ArchiveToolbar({ projects: items, category, query, language, onCategory, onSearch }: {
  projects: PortfolioProject[]; category: ProjectFilterId; query: string; language: SiteLanguage;
  onCategory: (value: ProjectFilterId) => void; onSearch: (value: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const counts = new Map(filters.map(({ id }) => [id, items.filter((project) => projectMatchesCategory(project, id)).length]));
  return (
    <div className="projects-toolbar archive-toolbar">
      <div className="projects-filter-list" role="group" tabIndex={0} aria-label={language === "en" ? "Filter projects by category" : "تصفية المشاريع حسب التصنيف"}>
        {filters.map(({ id, en, ar }) => <button key={id} type="button" className="projects-filter" data-filter={id} data-active={category === id} aria-pressed={category === id} onClick={() => onCategory(id)}>
          <span>{language === "en" ? en : ar}</span><bdi className="projects-filter-count">{new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US").format(counts.get(id) ?? 0)}</bdi>
        </button>)}
      </div>
      <label className="projects-search archive-search">
        <Search aria-hidden="true" /><span className="sr-only">{projectShowcaseCopy.searchLabel[language]}</span>
        <input ref={input} type="search" value={query} placeholder={projectShowcaseCopy.search[language]} aria-label={projectShowcaseCopy.searchLabel[language]} autoComplete="off" spellCheck={false} onChange={(event) => onSearch(event.currentTarget.value)} />
        {query && <button type="button" className="projects-search-clear" aria-label={language === "en" ? "Clear search" : "مسح البحث"} onClick={() => { onSearch(""); input.current?.focus(); }}><X aria-hidden="true" /></button>}
      </label>
    </div>
  );
}

function ProjectsPagination({ page, pageCount, searchParams, language }: { page: number; pageCount: number; searchParams: URLSearchParams; language: SiteLanguage }) {
  const makeHref = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    if (nextPage <= 1) next.delete("page"); else next.set("page", String(nextPage));
    return `/projects${next.size ? `?${next.toString()}` : ""}`;
  };
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  const PreviousIcon = language === "ar" ? ArrowRight : ArrowLeft;
  const NextIcon = language === "ar" ? ArrowLeft : ArrowRight;
  return <nav className="projects-pagination" aria-label={projectShowcaseCopy.pagination[language]}>
    {page > 1 ? <Link viewTransition className="pagination-direction" to={makeHref(page - 1)}><PreviousIcon aria-hidden="true" />{projectShowcaseCopy.previous[language]}</Link> : <span className="pagination-direction is-disabled" aria-disabled="true"><PreviousIcon aria-hidden="true" />{projectShowcaseCopy.previous[language]}</span>}
    <div className="pagination-pages">{pages.map((number) => <Link viewTransition key={number} to={makeHref(number)} aria-current={page === number ? "page" : undefined} aria-label={`${projectShowcaseCopy.pageOf[language]} ${number}`} className="pagination-page">{new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US").format(number)}</Link>)}</div>
    {page < pageCount ? <Link viewTransition className="pagination-direction" to={makeHref(page + 1)}>{projectShowcaseCopy.next[language]}<NextIcon aria-hidden="true" /></Link> : <span className="pagination-direction is-disabled" aria-disabled="true">{projectShowcaseCopy.next[language]}<NextIcon aria-hidden="true" /></span>}
  </nav>;
}
