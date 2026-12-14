import type { PortfolioProject } from "@/types/portfolio";
import { getPublicProjects } from "@/data/projectShowcase";

export interface LocalizedCaseCopy {
  en: string;
  ar: string;
}

export interface CaseStudyAccent {
  accent: string;
  accentSoft: string;
  ambient: string;
  surface: string;
}

export interface CaseStudyAsset {
  src: string;
  alt: LocalizedCaseCopy;
  caption?: LocalizedCaseCopy;
  width: number;
  height: number;
  srcSet?: string;
}

export interface ArchitecturePresentation {
  clients: LocalizedCaseCopy[];
  api: LocalizedCaseCopy;
  services: LocalizedCaseCopy[];
}

interface ProjectCaseStudyPresentation {
  accent: CaseStudyAccent;
  positioning?: LocalizedCaseCopy;
  gallery?: CaseStudyAsset[];
  architecture?: ArchitecturePresentation;
}

const violet: CaseStudyAccent = {
  accent: "#a78bfa",
  accentSoft: "#d5c8ff",
  ambient: "124, 58, 237",
  surface: "#171421",
};

export const caseStudyPresentations: Record<string, ProjectCaseStudyPresentation> = {
  awsali: {
    accent: { accent: "#27d7b0", accentSoft: "#a1f3df", ambient: "17, 169, 139", surface: "#101c1b" },
    positioning: {
      en: "Connecting vehicles. Protecting privacy.",
      ar: "نربط المركبات ونحافظ على الخصوصية.",
    },
    gallery: [
      {
        src: "/projects/awsali-hero.png",
        width: 1280,
        height: 720,
        alt: { en: "Awsali public vehicle reporting website", ar: "موقع أوصلي العام للإبلاغ عن المركبات" },
        caption: { en: "Public website and QR reporting", ar: "الموقع العام والإبلاغ عبر QR" },
      },
      {
        src: "/projects/awsali-mobile-app.webp",
        width: 591,
        height: 1280,
        alt: { en: "Authentic Arabic screen from the Awsali Flutter owner app", ar: "واجهة عربية أصلية من تطبيق أوصلي للملاك" },
        caption: { en: "Vehicle owner app", ar: "تطبيق مالك المركبة" },
      },
    ],
    architecture: {
      clients: [
        { en: "Next.js web applications", ar: "تطبيقات الويب بـ Next.js" },
        { en: "Flutter mobile app", ar: "تطبيق الهاتف بـ Flutter" },
      ],
      api: { en: "NestJS modular monolith · REST APIs", ar: "بنية NestJS معيارية · واجهات REST" },
      services: [
        { en: "PostgreSQL · TypeORM", ar: "PostgreSQL · TypeORM" },
        { en: "Redis · BullMQ jobs", ar: "Redis · مهام BullMQ" },
        { en: "AI, payment, SMS and storage integrations", ar: "تكاملات الذكاء الاصطناعي والدفع والرسائل والتخزين" },
      ],
    },
  },
  call99: {
    accent: { accent: "#fb7185", accentSoft: "#fecdd3", ambient: "190, 37, 68", surface: "#211316" },
    positioning: { en: "Automotive service operations, in one system.", ar: "إدارة خدمات السيارات عبر نظام واحد." },
  },
  "genzo-education-platform": {
    accent: { accent: "#54d49c", accentSoft: "#b9f2d5", ambient: "22, 163, 104", surface: "#101c18" },
    positioning: { en: "A connected learning experience for every role.", ar: "تجربة تعليمية مترابطة لكل دور." },
  },
  "royal-motors-3d": {
    accent: { accent: "#d8ad62", accentSoft: "#f3deb4", ambient: "171, 119, 40", surface: "#1b1812" },
    positioning: { en: "Explore the showroom from every angle.", ar: "اكتشف صالة العرض من كل زاوية." },
  },
  "engaz-dashboard": { accent: { accent: "#7aa8ff", accentSoft: "#c3d7ff", ambient: "73, 111, 225", surface: "#121827" } },
  "penta-k-cafes-restaurants-management": { accent: { accent: "#f0a55d", accentSoft: "#f8d5b2", ambient: "195, 111, 40", surface: "#21180f" } },
  "kfs-higher-education": { accent: { accent: "#5fa9ec", accentSoft: "#c2e3ff", ambient: "54, 129, 204", surface: "#111b25" } },
  "eltamalawy": { accent: { accent: "#5cb1db", accentSoft: "#b7e4f5", ambient: "43, 139, 184", surface: "#111b21" } },
  "penta-k": { accent: { accent: "#b092ff", accentSoft: "#d8caff", ambient: "126, 87, 194", surface: "#191420" } },
};

export const caseStudyCopy = {
  caseStudy: { en: "Project case study", ar: "دراسة حالة المشروع" },
  backToProjects: { en: "Back to Projects", ar: "العودة إلى المشاريع" },
  liveSite: { en: "Visit Website", ar: "زيارة الموقع" },
  demo: { en: "Live Demo", ar: "تجربة مباشرة" },
  source: { en: "Source", ar: "المصدر" },
  caseStudyLink: { en: "View Case Study", ar: "عرض دراسة الحالة" },
  status: { en: "Project status", ar: "حالة المشروع" },
  projectOverview: { en: "Product overview", ar: "نظرة عامة على المنتج" },
  overviewTitle: { en: "A product shaped around real workflows.", ar: "منتج صُمم حول احتياجات الاستخدام الفعلية." },
  challenge: { en: "The challenge", ar: "التحدي" },
  solution: { en: "The solution", ar: "الحل" },
  myContribution: { en: "My contribution", ar: "مساهمتي" },
  verifiedRole: { en: "Confirmed role", ar: "الدور المؤكد" },
  features: { en: "Product capabilities", ar: "إمكانات المنتج" },
  documentedScope: { en: "Documented product scope", ar: "نطاق المنتج الموثق" },
  architecture: { en: "System architecture", ar: "معمارية النظام" },
  clients: { en: "Product clients", ar: "واجهات المنتج" },
  services: { en: "Data and integrations", ar: "البيانات والتكاملات" },
  gallery: { en: "Product gallery", ar: "معرض المنتج" },
  technologyStack: { en: "Technology stack", ar: "التقنيات المستخدمة" },
  previous: { en: "Previous project", ar: "المشروع السابق" },
  next: { en: "Next project", ar: "المشروع التالي" },
  image: { en: "Open image", ar: "فتح الصورة" },
  closeImage: { en: "Close image viewer", ar: "إغلاق عارض الصور" },
  previousImage: { en: "Previous image", ar: "الصورة السابقة" },
  nextImage: { en: "Next image", ar: "الصورة التالية" },
  imageCount: { en: "Image", ar: "الصورة" },
  imageOf: { en: "of", ar: "من" },
  unavailable: { en: "Preview unavailable", ar: "المعاينة غير متاحة" },
  designProcess: { en: "Design process", ar: "عملية التصميم" },
  developmentProcess: { en: "Development process", ar: "عملية التطوير" },
  implementationNotes: { en: "Implementation notes", ar: "ملاحظات التنفيذ" },
  results: { en: "Results", ar: "النتائج" },
  category: { en: "Category", ar: "التصنيف" },
} as const;

const approvedFeaturedOrder = ["awsali", "call99", "genzo-education-platform", "royal-motors-3d"];

export function getCaseStudyProjects(projects: readonly PortfolioProject[]) {
  const publicProjects = getPublicProjects(projects);
  const byId = new Map(publicProjects.map((project) => [project.id, project]));
  const featured = approvedFeaturedOrder.flatMap((id) => {
    const project = byId.get(id);
    return project ? [project] : [];
  });
  const featuredIds = new Set(featured.map(({ id }) => id));
  return [...featured, ...publicProjects.filter(({ id }) => !featuredIds.has(id))];
}

export function findPublicCaseStudy(projects: readonly PortfolioProject[], projectId?: string) {
  if (!projectId) return undefined;
  return getPublicProjects(projects).find((project) => project.id === projectId || project.slug === projectId);
}

export function getCaseStudyNeighbors(projects: readonly PortfolioProject[], projectId: string) {
  const sequence = getCaseStudyProjects(projects);
  const index = sequence.findIndex(({ id }) => id === projectId);
  if (index < 0 || sequence.length < 2) return undefined;
  return {
    previous: sequence[(index - 1 + sequence.length) % sequence.length],
    next: sequence[(index + 1) % sequence.length],
    index,
    sequence,
  };
}

export function getCaseStudyAccent(projectId: string) {
  return caseStudyPresentations[projectId]?.accent ?? violet;
}

export function getProjectCaseStudyAssets(project: PortfolioProject): CaseStudyAsset[] {
  const presentation = caseStudyPresentations[project.id];
  if (presentation?.gallery) return presentation.gallery;
  const sources = [...new Set([project.image, ...(project.gallery ?? project.images ?? [])].filter(Boolean))];
  return sources.map((src, index) => ({
    src,
    width: 1280,
    height: 720,
    alt: {
      en: `${project.title} product interface ${index + 1}`,
      ar: `${project.title} — واجهة المنتج ${index + 1}`,
    },
  }));
}

export function getProjectPositioning(projectId: string) {
  return caseStudyPresentations[projectId]?.positioning;
}

export function getProjectArchitecture(projectId: string) {
  return caseStudyPresentations[projectId]?.architecture;
}
