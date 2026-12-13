import { personal } from "./personal";
import { education } from "./education";
import type { SiteLanguage } from "@/i18n/localTranslation";

const degree = education.find((item) => item.id === "fci-tanta")!;

const en = {
  number: "02",
  label: "About Me",
  heading: "Beyond the code.",
  subtitle: "Engineering meaningful digital experiences.",
  intro:
    "Get to know me, my background, and what drives me to build better digital products across web and mobile platforms.",
  identity: "Who I Am",
  bio: `I'm ${personal.name}, a ${personal.title} who builds digital products across web and mobile, combining clean code with thoughtful design to deliver real value.`,
  tags: ["Problem Solver", "Product Builder", "Tech Enthusiast"],
  engineering: "Software Engineering",
  solutions: "Building complete, scalable, and user-centered solutions.",
  web: "Web Development",
  webText: "Modern web applications, from frontend to backend.",
  mobile: "Mobile Development",
  mobileText: "Cross-platform mobile apps with Flutter & Dart.",
  design: "UI/UX Design",
  designText: "Intuitive, user-centered digital experiences.",
  education: "Education",
  degree: "Bachelor's Degree",
  faculty: "Faculty of Computers and Information",
  university: degree.institution,
  projects: "Selected Projects",
  collection: "A collection of web and mobile applications I've built.",
};
export const aboutCopy: Record<SiteLanguage, typeof en> = {
  en,
  ar: {
    number: "٠٢",
    label: "نبذة عني",
    heading: "ما وراء الكود.",
    subtitle: "أصنع تجارب رقمية ذات قيمة.",
    intro:
      "تعرّف على خلفيتي المهنية وشغفي ببناء منتجات رقمية أفضل عبر الويب وتطبيقات الهواتف الذكية.",
    identity: "من أنا",
    bio: "أنا أيمن غنيم، مهندس برمجيات أعمل على بناء المنتجات الرقمية عبر الويب وتطبيقات الهواتف الذكية، وأجمع بين كتابة الكود النظيف والتصميم المدروس لتقديم حلول رقمية ذات قيمة حقيقية.",
    tags: ["حل المشكلات", "بناء المنتجات", "شغوف بالتكنولوجيا"],
    engineering: "هندسة البرمجيات",
    solutions:
      "بناء حلول رقمية متكاملة وقابلة للتوسع تتمحور حول احتياجات المستخدم.",
    web: "تطوير الويب",
    webText:
      "تطوير تطبيقات ويب حديثة ومتكاملة، من الواجهات الأمامية إلى الأنظمة الخلفية.",
    mobile: "تطوير تطبيقات الهواتف الذكية",
    mobileText: "تطوير تطبيقات متعددة المنصات باستخدام Flutter وDart.",
    design: "تصميم واجهات وتجربة المستخدم",
    designText: "تصميم تجارب رقمية سهلة الاستخدام تتمحور حول المستخدم.",
    education: "التعليم",
    degree: "بكالوريوس",
    faculty: "كلية الحاسبات والمعلومات",
    university: "جامعة طنطا",
    projects: "مشاريع مختارة",
    collection:
      "مجموعة من تطبيقات الويب والهواتف الذكية التي عملت على تطويرها.",
  },
};
export type AboutText = typeof en;
