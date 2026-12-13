import { heroStack } from "./stack";
import { projects } from "./projects";
import type { SiteLanguage } from "@/i18n/localTranslation";

export const stack = { ...heroStack, postgresql: "PostgreSQL" };
export type Brand = keyof typeof stack;
type Localized = Record<SiteLanguage, string>;
const label = (en: string, ar: string): Localized => ({ en, ar });
export const expertiseText = {
  number: label("03", "٠٣"),
  section: label("Technical Expertise", "الخبرات التقنية"),
  title: label("Powered by technology.", "مدعوم بالتكنولوجيا."),
  subtitle: label("Built with precision.", "مبني بدقة."),
  description: label(
    "A modern technology stack that empowers me to design, develop, and deliver complete digital products across web and mobile platforms.",
    "مجموعة متكاملة من التقنيات الحديثة التي تمكّنني من تصميم وتطوير وبناء منتجات رقمية متكاملة عبر منصات الويب وتطبيقات الهواتف الذكية.",
  ),
  tags: [
    label("Modern Stack", "تقنيات حديثة"),
    label("Scalable Solutions", "حلول قابلة للتوسع"),
    label("End-to-End Development", "تطوير متكامل"),
  ],
  core: label("Software Engineering", "هندسة البرمجيات"),
  related: label("Related projects", "مشاريع مرتبطة"),
  show: label("Explore", "استكشف"),
};
type Category = {
  title: Localized;
  description: Localized;
  brands: Brand[];
  summary: (string | Localized)[];
  more: (string | Localized)[];
};
const {
  react,
  nextdotjs,
  typescript,
  tailwindcss,
  nodedotjs,
  flutter,
  dart,
  postgresql,
  figma,
  git,
} = stack;
export const categories = {
  frontend: {
    title: label("Frontend Development", "تطوير الواجهات الأمامية"),
    description: label(
      "I build responsive interfaces with reusable components, shared state and accessible navigation.",
      "أبني واجهات متجاوبة بمكوّنات قابلة لإعادة الاستخدام مع إدارة الحالة وتسهيل التنقل.",
    ),
    brands: ["react", "nextdotjs", "typescript", "tailwindcss"],
    summary: [react, nextdotjs, typescript, tailwindcss],
    more: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "jQuery",
      "Redux / Redux Toolkit",
      "Context API",
      "Zustand",
      "React Router",
      "Custom Hooks",
      "Axios / Fetch",
      "Bootstrap",
      "Material UI",
      "CSS Modules",
      "Styled Components",
      "Flexbox / Grid",
      "Three.js",
      "GSAP",
      label("Code Splitting", "تقسيم الكود"),
      label("Lazy Loading", "التحميل عند الحاجة"),
      label("Accessibility (A11y)", "إتاحة الوصول"),
    ],
  },
  backend: {
    title: label("Backend Development", "تطوير الأنظمة الخلفية"),
    description: label(
      "I connect web and mobile apps to server-side services for authentication, live updates and background jobs.",
      "أربط تطبيقات الويب والهاتف بخدمات الخادم للمصادقة والتحديثات الفورية والمهام الخلفية.",
    ),
    brands: ["nodedotjs"],
    summary: [nodedotjs, "NestJS", "REST APIs"],
    more: [
      label("Node.js fundamentals", "أساسيات Node.js"),
      label("Server-side applications", "تطبيقات الخادم"),
      "Socket.IO",
      "JWT",
      "BullMQ",
      "OpenAI API",
    ],
  },
  mobile: {
    title: label("Mobile Development", "تطوير تطبيقات الهواتف الذكية"),
    description: label(
      "I build cross-platform apps in Flutter, from the first screen to live data and connected services.",
      "أطوّر تطبيقات متعددة المنصات باستخدام Flutter، من تصميم الشاشات إلى ربطها بالبيانات والخدمات.",
    ),
    brands: ["flutter", "dart"],
    summary: [flutter, dart],
    more: [],
  },
  database: {
    title: label("Database Technologies", "تقنيات قواعد البيانات"),
    description: label(
      "I use PostgreSQL with TypeORM for persistent data and Redis to support queued tasks.",
      "أستخدم PostgreSQL مع TypeORM لحفظ البيانات وRedis لدعم قوائم المهام.",
    ),
    brands: ["postgresql"],
    summary: [postgresql, "Redis", "TypeORM"],
    more: ["Firebase"],
  },
  design: {
    title: label("UI/UX Design", "تصميم واجهات وتجربة المستخدم"),
    description: label(
      "I map user journeys, prototype interactions and test whether people can complete key tasks.",
      "أحدّد مسارات المستخدم وأصمّم نماذج تفاعلية وأختبر سهولة إنجاز المهام الأساسية.",
    ),
    brands: ["figma"],
    summary: [
      figma,
      label("Product Design", "تصميم المنتجات"),
      label("User-Centered Design", "التصميم المتمحور حول المستخدم"),
    ],
    more: [
      label("UI Design", "تصميم الواجهات"),
      label("UX Principles", "مبادئ تجربة المستخدم"),
      label("Wireframing", "المخططات الهيكلية"),
      label("Prototyping", "النماذج الأولية"),
      label("Design Thinking", "التفكير التصميمي"),
      label("User Research", "أبحاث المستخدمين"),
      label("Usability Testing", "اختبار سهولة الاستخدام"),
      label("Visual Design", "التصميم البصري"),
      label("Responsive Design", "التصميم المتجاوب"),
      label("User Flows", "مسارات المستخدم"),
      label("Design Systems", "أنظمة التصميم"),
    ],
  },
  tools: {
    title: label("DevOps & Tools", "أدوات التطوير والبنية التشغيلية"),
    description: label(
      "I track changes, test interfaces and ship web projects with versioned builds.",
      "أتابع التغييرات وأختبر الواجهات وأنشر مشاريع الويب مع إدارة إصداراتها.",
    ),
    brands: ["git"],
    summary: [git, "GitHub", "Vite", "Vercel"],
    more: [
      "Webpack",
      "npm / yarn",
      "Jest",
      "React Testing Library",
      "Postman",
      "VS Code",
      "Agile / Scrum",
    ],
  },
} satisfies Record<string, Category>;
export type CategoryId = keyof typeof categories;
export const groups = Object.entries(categories).map(([key, value]) => {
  const id = key as CategoryId;
  const group: Category = value;
  const skills = [...group.summary, ...group.more];
  const names = new Set(
    skills.map((skill) => (typeof skill === "string" ? skill : skill.en)),
  );
  const related = projects
    .filter((p) =>
      p.technologies?.some((t) => names.has(t.replace(/ \d+$/, ""))),
    )
    .slice(0, 2);
  return { ...group, id, skills, related };
});
export const orbit = (
  [
    ["react", 21, 23],
    ["typescript", 50, 12],
    ["flutter", 79, 23],
    ["figma", 91, 51],
    ["git", 78, 78],
    ["postgresql", 50, 87],
    ["nextdotjs", 22, 78],
    ["nodedotjs", 9, 51],
  ] as const
).map(([brand, x, y]) => ({
  brand,
  x,
  y,
  group: groups.find((g) => g.brands.includes(brand))!,
}));
