import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import type { SiteLanguage } from "@/i18n/localTranslation";

export type CareerId = "penta-k" | "freelance";
export type Localized = Record<SiteLanguage, string>;
const local = (en: string, ar: string): Localized => ({ en, ar });

const penta = experience.find((item) => item.id === "penta-k")!;
const freelance = experience.find((item) => item.id === "frontend-developer")!;
const byId = new Map(projects.map((project) => [project.id, project]));

export const careerIntro = {
  label: local("Professional Experience", "الخبرات المهنية"),
  title: local("The journey so far.", "رحلتي حتى الآن."),
  subtitle: local(
    "Turning experience into impact.",
    "أحوّل الخبرة إلى أثر حقيقي.",
  ),
  description: local(
    "A journey of continuous learning, software engineering, and building meaningful digital products.",
    "رحلة من التعلم المستمر وهندسة البرمجيات وبناء منتجات رقمية ذات قيمة حقيقية.",
  ),
  tags: [
    local("Real Experience", "خبرة عملية"),
    local("End-to-End Development", "تطوير متكامل"),
    local("Continuous Growth", "نمو مستمر"),
  ],
  today: local("Today", "اليوم"),
  journey: local("Career journey", "المسار المهني"),
  role: local("Role", "الدور"),
  period: local("Period", "الفترة"),
  details: local("View details", "عرض التفاصيل"),
  close: local("Close details", "إغلاق التفاصيل"),
  responsibilities: local("Responsibilities", "المسؤوليات"),
  technologies: local("Technologies", "التقنيات"),
  related: local("Related projects", "مشاريع مرتبطة"),
  companyExperience: local("Previous role", "خبرة سابقة"),
  current: local("Current", "حاليًا"),
};

export const careerEntries = [
  {
    id: "freelance",
    kind: "experience",
    title: local("Independent / Freelance", "عمل مستقل / عمل حر"),
    role: local(freelance.role, "مهندس برمجيات مستقل"),
    period: local("2024 — Present", "٢٠٢٤ — حتى الآن"),
    description: local(
      "Working independently as a freelance software engineer since 2024, building and delivering software products for clients.",
      "أعمل بشكل مستقل كمهندس برمجيات منذ ٢٠٢٤، وأبني وأسلم منتجات برمجية للعملاء.",
    ),
    responsibilities: [
      local(
        "Build software products and web applications with React.js, Next.js, and TypeScript.",
        "بناء منتجات برمجية وتطبيقات ويب باستخدام React.js وNext.js وTypeScript.",
      ),
      local(
        "Turn Figma designs into responsive user interfaces.",
        "تحويل تصاميم Figma إلى واجهات مستخدم متجاوبة.",
      ),
      local(
        "Integrate REST APIs, authentication, and dynamic data.",
        "ربط واجهات REST API والمصادقة والبيانات الديناميكية.",
      ),
      local(
        "Work directly with clients to shape and deliver software solutions.",
        "التعاون مباشرة مع العملاء لتحديد متطلبات الحلول البرمجية وتسليمها.",
      ),
    ],
    technologies: freelance.technologies ?? [],
    projectIds: ["call99", "rakan-real-estate"],
    illustration: "freelance",
  },
  {
    id: "penta-k",
    kind: "experience",
    title: local("Penta-K Software Development", "Penta-K لتطوير البرمجيات"),
    role: local(penta.role, "مهندس واجهات أمامية"),
    period: local("Jun 2026 — Nov 2026", "يونيو ٢٠٢٦ — نوفمبر ٢٠٢٦"),
    description: local(
      "Developed scalable web applications and enterprise dashboards, integrated REST APIs, improved frontend performance, and collaborated across engineering, design, and QA.",
      "طوّرت تطبيقات ويب ولوحات تحكم مؤسسية، وربطت واجهات REST API، وحسّنت أداء الواجهات، وتعاونت مع فرق الهندسة والتصميم وضمان الجودة.",
    ),
    responsibilities: [
      local(
        "Built responsive, reusable interfaces with React.js, Next.js, and TypeScript.",
        "بناء واجهات متجاوبة وقابلة لإعادة الاستخدام باستخدام React.js وNext.js وTypeScript.",
      ),
      local(
        "Developed enterprise dashboards for users, providers, subscriptions, payments, and operations.",
        "تطوير لوحات تحكم لإدارة المستخدمين ومقدمي الخدمات والاشتراكات والمدفوعات والعمليات.",
      ),
      local(
        "Integrated REST APIs using Redux Toolkit and RTK Query.",
        "ربط واجهات REST API باستخدام Redux Toolkit وRTK Query.",
      ),
      local(
        "Refactored legacy modules and improved performance, accessibility, and responsive behavior.",
        "إعادة هيكلة وحدات قديمة وتحسين الأداء وإمكانية الوصول والتوافق مع الشاشات المختلفة.",
      ),
      local(
        "Worked with backend engineers, UI/UX designers, and QA in an Agile team.",
        "التعاون مع مهندسي الأنظمة الخلفية ومصممي UI/UX وفريق ضمان الجودة ضمن فريق Agile.",
      ),
    ],
    technologies: penta.technologies ?? [],
    projectIds: [],
    illustration: "laptop",
  },
] as const;

export const careerMilestones = [
  {
    id: "penta-k" as const,
    label: local("Penta-K", "Penta-K"),
    position: [13, 68] as const,
  },
  {
    id: "freelance" as const,
    label: local("Freelance", "عمل حر"),
    position: [24, 36] as const,
  },
  {
    id: "freelance" as const,
    label: careerIntro.today,
    position: [29, 8] as const,
  },
];

export function relatedProjects(ids: readonly string[]) {
  return ids.flatMap((id) => {
    const project = byId.get(id);
    return project ? [project] : [];
  });
}
