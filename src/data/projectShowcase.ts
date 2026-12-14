import type { PortfolioProject } from "@/types/portfolio";
import type { SiteLanguage } from "@/i18n/localTranslation";

export type ProjectFilterId = "all" | "web" | "mobile" | "design" | "fullstack";

export const homepageFeaturedConfig = [
  { id: "awsali", priority: 1, flagship: true },
  { id: "call99", priority: 2, flagship: false },
  { id: "genzo-education-platform", priority: 3, flagship: false },
  { id: "royal-motors-3d", priority: 4, flagship: false },
] as const;

/** Brand accents for project presentation only; project content and assets remain untouched. */
export const projectPresentation = {
  awsali: "awsali",
  call99: "call99",
  "genzo-education-platform": "genzo",
  "royal-motors-3d": "royal-motors",
  "engaz-dashboard": "engaz",
} as const;

export function getProjectPresentation(id: string) {
  return projectPresentation[id as keyof typeof projectPresentation] ?? "neutral";
}

export function getPublicProjects<T extends PortfolioProject>(projects: readonly T[]) {
  return projects.filter((project) => project.visibility !== "private");
}

export function getHomepageFeaturedProjects<T extends PortfolioProject>(projects: readonly T[]) {
  const byId = new Map(getPublicProjects(projects).map((project) => [project.id, project]));
  return [...homepageFeaturedConfig]
    .sort((a, b) => a.priority - b.priority)
    .flatMap((entry) => {
      const project = byId.get(entry.id);
      return project ? [{ ...entry, project }] : [];
    });
}

export function filterPublicProjects<T extends PortfolioProject>(
  projects: readonly T[],
  filter: ProjectFilterId,
  query: string,
  localize: (value: string) => string,
) {
  const normalized = query.normalize("NFKC").replace(/[\u064B-\u065F\u0670]/g, "").trim().toLocaleLowerCase();
  return getPublicProjects(projects).filter((project) => projectMatchesCategory(project, filter)
    && (!normalized || getProjectSearchText(project, localize).includes(normalized)));
}

export function getProjectPageCount(projectCount: number, pageSize = 9) {
  return Math.max(1, Math.ceil(projectCount / pageSize));
}

export function getProjectPage<T>(projects: readonly T[], page: number, pageSize = 9) {
  const start = (Math.max(1, Math.floor(page)) - 1) * pageSize;
  return projects.slice(start, start + pageSize);
}

type Bilingual = Record<SiteLanguage, string>;
const bilingual = (en: string, ar: string): Bilingual => ({ en, ar });

export const featuredAwsaliSummary = bilingual(
  "A QR-powered platform connecting vehicle owners with the public while protecting personal contact information.",
  "منصة مدعومة برموز QR تربط مالكي المركبات بالجمهور مع حماية معلومات التواصل الشخصية.",
);

export const projectShowcaseCopy = {
  label: bilingual("Selected Work", "أعمال مختارة"),
  title: bilingual("Ideas into reality.", "من الفكرة إلى الواقع."),
  subtitle: bilingual("Engineering products that matter.", "أطوّر منتجات رقمية تصنع الفرق."),
  description: bilingual(
    "A selection of digital products built across web, mobile, and software engineering.",
    "مجموعة مختارة من المنتجات الرقمية التي عملت على تطويرها عبر الويب وتطبيقات الهواتف الذكية وهندسة البرمجيات.",
  ),
  values: [
    bilingual("Digital Products", "منتجات رقمية"),
    bilingual("Web & Mobile", "الويب والموبايل"),
    bilingual("End-to-End Engineering", "هندسة متكاملة"),
  ],
  filters: [
    { id: "all", en: "All Projects", ar: "كل المشاريع" },
    { id: "web", en: "Web Apps", ar: "تطبيقات الويب" },
    { id: "mobile", en: "Mobile Apps", ar: "تطبيقات الموبايل" },
    { id: "design", en: "UI/UX Design", ar: "تصميم UI/UX" },
    { id: "fullstack", en: "Full Stack", ar: "Full Stack" },
  ] as const,
  search: bilingual("Search projects…", "ابحث عن مشروع…"),
  searchLabel: bilingual("Search projects by name, description, category, or technology", "ابحث في المشاريع بالاسم أو الوصف أو التصنيف أو التقنية"),
  featured: bilingual("Featured Project", "مشروع مميز"),
  status: bilingual("Project status", "حالة المشروع"),
  inDevelopment: bilingual("In Development", "قيد التطوير"),
  productScope: bilingual("Product scope", "نطاق المنتج"),
  technologies: bilingual("Technology stack", "التقنيات المستخدمة"),
  allTechnologies: bilingual("Show all technologies", "عرض كل التقنيات"),
  viewProject: bilingual("View Project", "عرض المشروع"),
  caseStudy: bilingual("View Case Study", "عرض دراسة الحالة"),
  liveSite: bilingual("Visit Website", "زيارة الموقع"),
  github: bilingual("GitHub", "GitHub"),
  more: bilingual("more", "المزيد"),
  matching: bilingual("matching projects", "مشاريع مطابقة"),
  of: bilingual("of", "من"),
  noResultsTitle: bilingual("No projects found", "لم نعثر على مشاريع"),
  noResults: bilingual("Try a different search or choose another category.", "جرّب كلمات بحث أخرى أو اختر تصنيفًا مختلفًا."),
  reset: bilingual("Reset filters", "إعادة ضبط التصفية"),
  explore: bilingual("Explore All Projects", "استكشف جميع المشاريع"),
  preview: bilingual("project preview", "معاينة المشروع"),
  imageUnavailable: bilingual("Project preview unavailable", "معاينة المشروع غير متاحة"),
  detailLabel: bilingual("Project overview", "نبذة عن المشروع"),
  galleryLabel: bilingual("Selected projects", "مشاريع مختارة"),
  page: bilingual("Explore the complete collection", "استكشف مجموعة المشاريع كاملة"),
  archiveLabel: bilingual("Project Archive", "أرشيف المشاريع"),
  archiveTitle: bilingual("All Projects.", "جميع المشاريع."),
  archiveSubtitle: bilingual("A collection of ideas brought to life.", "مجموعة من الأفكار التي تحولت إلى واقع."),
  archiveDescription: bilingual(
    "Explore my digital products, web applications, mobile experiences, and software engineering projects.",
    "استكشف المنتجات الرقمية وتطبيقات الويب والهواتف الذكية ومشاريع هندسة البرمجيات التي عملت على تطويرها.",
  ),
  backHome: bilingual("Back to Home", "العودة للرئيسية"),
  projectsCount: bilingual("public projects", "مشروعًا منشورًا"),
  previous: bilingual("Previous", "السابق"),
  next: bilingual("Next", "التالي"),
  pageOf: bilingual("Page", "الصفحة"),
  pagination: bilingual("Projects pages", "صفحات المشاريع"),
  allPublic: bilingual("All public projects", "كل المشاريع المنشورة"),
};

const contains = (values: readonly string[] | undefined, pattern: RegExp) =>
  !!values?.some((value) => pattern.test(value));

export function projectMatchesCategory(project: PortfolioProject, filter: ProjectFilterId) {
  if (filter === "all") return true;
  const categories = project.categories ?? [];
  const roles = project.roles ?? [];
  const tags = project.tags ?? [];
  const platforms = project.platforms ?? [];

  if (filter === "web") {
    return contains(categories, /web|website|portfolio|studio|management|saas|e-commerce|real estate|automotive|delivery|education|learning/i)
      || contains(platforms, /website|dashboard|store|web/i);
  }
  if (filter === "mobile") {
    return contains(categories, /mobile app/i) || contains(platforms, /mobile app/i)
      || contains(project.technologies, /^flutter$/i);
  }
  if (filter === "design") {
    return categories.includes("UI/UX Design") || tags.includes("UI/UX Design")
      || roles.includes("UI/UX Design");
  }
  return tags.includes("Full-Stack Dev") || roles.includes("Full-Stack Development")
    || (project.id === "awsali" && contains(platforms, /backend/i));
}

export function getProjectSearchText(project: PortfolioProject, localize: (value: string) => string) {
  const fields = [
    project.title,
    project.description,
    project.summary,
    project.status,
    ...(project.categories ?? []),
    ...(project.tags ?? []),
    ...(project.roles ?? []),
    ...(project.technologies ?? []),
    ...(project.platforms ?? []),
  ].filter((value): value is string => Boolean(value));
  return `${fields.join(" ")} ${fields.map(localize).join(" ")}`
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .toLocaleLowerCase();
}

export const featuredAwsaliScope = [
  bilingual("Public QR and plate reporting", "الإبلاغ عبر QR أو رقم اللوحة"),
  bilingual("Flutter app for vehicle owners", "تطبيق Flutter لمالكي المركبات"),
  bilingual("Vehicle, sticker, and report management", "إدارة المركبات والملصقات والبلاغات"),
  bilingual("Web store and operational dashboards", "متجر ويب ولوحات متابعة تشغيلية"),
];
