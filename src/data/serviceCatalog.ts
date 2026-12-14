import type { SiteLanguage } from "@/i18n/localTranslation";

export type ServiceOfferingId = "web-development" | "mobile-development" | "backend-api" | "product-design" | "custom-software" | "performance-optimization";

export interface ServiceOffering {
  id: ServiceOfferingId;
  number: string;
  title: Record<SiteLanguage, string>;
  description: Record<SiteLanguage, string>;
  capabilities: Record<SiteLanguage, string[]>;
  technologies: string[];
  artwork: string;
  accent: "violet" | "teal" | "indigo" | "magenta" | "blue" | "violet-blue";
  layout: "flagship" | "supporting" | "wide";
}

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "web-development", number: "01",
    title: { en: "Web Development", ar: "تطوير تطبيقات الويب" },
    description: { en: "Modern websites, web applications, dashboards, and responsive digital platforms.", ar: "تطوير المواقع وتطبيقات الويب ولوحات التحكم والمنصات الرقمية المتجاوبة." },
    capabilities: { en: ["Responsive websites and web applications", "Dashboards and business platforms", "Frontend implementation and API integration"], ar: ["مواقع وتطبيقات ويب متجاوبة", "لوحات تحكم ومنصات أعمال", "تطوير الواجهات وربط واجهات API"] },
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"], artwork: "/services/web-development.svg", accent: "violet", layout: "flagship",
  },
  {
    id: "mobile-development", number: "02",
    title: { en: "Mobile App Development", ar: "تطوير تطبيقات الموبايل" },
    description: { en: "Cross-platform Android and iOS applications using Flutter.", ar: "تطوير تطبيقات متعددة المنصات لأجهزة Android وiOS باستخدام Flutter." },
    capabilities: { en: ["Cross-platform Flutter interfaces", "Application state and navigation flows", "Connecting mobile experiences to APIs"], ar: ["واجهات Flutter متعددة المنصات", "إدارة حالة التطبيق والتنقل", "ربط تطبيقات الهاتف بواجهات API"] },
    technologies: ["Flutter", "Dart"], artwork: "/services/mobile-development.svg", accent: "teal", layout: "flagship",
  },
  {
    id: "backend-api", number: "03",
    title: { en: "Backend & API Development", ar: "تطوير الأنظمة الخلفية وواجهات API" },
    description: { en: "API-connected product workflows, data flows, and backend-aware application architecture.", ar: "تدفقات منتجات مترابطة عبر واجهات API وتنظيم البيانات وبنية تطبيقات واعية بالأنظمة الخلفية." },
    capabilities: { en: ["REST API integration", "Authentication and application data flows", "Clear boundaries between clients and services"], ar: ["التكامل مع واجهات REST API", "المصادقة وتدفقات بيانات التطبيقات", "فصل واضح بين الواجهات والخدمات"] },
    technologies: [], artwork: "/services/backend-api.svg", accent: "indigo", layout: "supporting",
  },
  {
    id: "product-design", number: "04",
    title: { en: "UI/UX & Product Design", ar: "تصميم واجهات وتجربة المستخدم" },
    description: { en: "Digital product interfaces, user experiences, and interactive prototypes.", ar: "تصميم واجهات المنتجات الرقمية وتجارب المستخدم والنماذج التفاعلية." },
    capabilities: { en: ["User flows and interface structure", "Responsive product interfaces", "Interactive prototypes and design systems"], ar: ["مسارات المستخدم وبنية الواجهات", "واجهات منتجات متجاوبة", "نماذج تفاعلية وأنظمة تصميم"] },
    technologies: ["Figma"], artwork: "/services/product-design.svg", accent: "magenta", layout: "supporting",
  },
  {
    id: "custom-software", number: "05",
    title: { en: "Custom Software Solutions", ar: "حلول برمجية مخصصة" },
    description: { en: "Integrated management systems and digital products shaped around business workflows.", ar: "أنظمة إدارية ومنتجات رقمية مترابطة تتشكل حول سير عمل الأعمال." },
    capabilities: { en: ["Role-aware product interfaces", "Management and operational dashboards", "Connected web and mobile experiences"], ar: ["واجهات منتجات تراعي اختلاف الأدوار", "لوحات إدارة وتشغيل", "تجارب مترابطة للويب والهاتف"] },
    technologies: [], artwork: "/services/custom-software.svg", accent: "blue", layout: "supporting",
  },
  {
    id: "performance-optimization", number: "06",
    title: { en: "Performance & Optimization", ar: "تحسين الأداء والجودة" },
    description: { en: "Application performance, accessibility, technical SEO, and code optimization.", ar: "تحسين أداء التطبيقات وإمكانية الوصول وتهيئة محركات البحث وجودة الكود." },
    capabilities: { en: ["Web performance and Core Web Vitals", "Accessibility and technical SEO", "Bundle, image, and code optimization"], ar: ["أداء الويب ومؤشرات Core Web Vitals", "إمكانية الوصول وتهيئة SEO التقنية", "تحسين الحزم البرمجية والصور والكود"] },
    technologies: [], artwork: "/services/performance.svg", accent: "violet-blue", layout: "wide",
  },
];

export const engineeringPrinciples = [
  { id: "quality", icon: "shield", title: { en: "High Quality & Reliability", ar: "الجودة والموثوقية" } },
  { id: "scale", icon: "layers", title: { en: "Scalable Solutions", ar: "حلول قابلة للتوسع" } },
  { id: "maintainability", icon: "code", title: { en: "Clean & Maintainable Code", ar: "كود منظم وقابل للصيانة" } },
  { id: "performance", icon: "gauge", title: { en: "Performance Focused", ar: "التركيز على الأداء" } },
  { id: "users", icon: "users", title: { en: "User-Centered Approach", ar: "تجربة تتمحور حول المستخدم" } },
] as const;
