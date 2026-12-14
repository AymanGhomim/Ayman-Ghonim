export type LocalizedEducationText = Readonly<{ en: string; ar: string }>;

export interface CertificateAsset {
  id: string;
  type: "image" | "pdf";
  src: string;
  thumbnail: string;
  width: number;
  height: number;
}

export interface EducationCertificate {
  id: string;
  title: LocalizedEducationText;
  issuer: LocalizedEducationText;
  period?: LocalizedEducationText;
  verificationUrl?: string;
  assets: CertificateAsset[];
}

export interface ProfessionalTraining {
  id: string;
  title: LocalizedEducationText;
  organization: LocalizedEducationText;
  period?: LocalizedEducationText;
  duration?: LocalizedEducationText;
  description?: LocalizedEducationText;
  details?: LocalizedEducationText[];
  technologies: string[];
  skills: LocalizedEducationText[];
  certificateIds: string[];
}

const local = (en: string, ar: string): LocalizedEducationText => ({ en, ar });

export const academicEducation = {
  id: "fci-tanta",
  institution: local("Tanta University", "جامعة طنطا"),
  faculty: local("Faculty of Computers and Information", "كلية الحاسبات والمعلومات"),
  degree: local("Bachelor’s Degree", "درجة البكالوريوس"),
  specialization: local("Information Systems", "نظم المعلومات"),
  period: local("2022 — 2026", "٢٠٢٢ — ٢٠٢٦"),
  grade: local("Very Good", "جيد جدًا"),
} as const;

/** Original public certificate files remain unchanged; previews are optimized derivatives. */
export const educationCertificates: EducationCertificate[] = [
  {
    id: "depi-react-front-end",
    title: local("Software Development — React Front-End Web Developer", "تطوير البرمجيات — مطور واجهات React الأمامية"),
    issuer: local("Digital Egypt Pioneers Program", "مبادرة رواد مصر الرقمية"),
    period: local("December 2025 — July 2026", "ديسمبر ٢٠٢٥ — يوليو ٢٠٢٦"),
    assets: [{ id: "depi-react-front-end-image", type: "image", src: "/certificate/WhatsApp Image 2026-09-17 at 6.15.26 PM.jpeg", thumbnail: "/certificate/previews/depi-software-development.webp", width: 1231, height: 694 }],
  },
  {
    id: "depi-team-leader-appreciation",
    title: local("Certificate of Appreciation — Team Leader", "شهادة تقدير — قائد فريق"),
    issuer: local("Ministry of Communications and Information Technology · DEPI", "وزارة الاتصالات وتكنولوجيا المعلومات · مبادرة رواد مصر الرقمية"),
    period: local("November 2025 — July 2026", "نوفمبر ٢٠٢٥ — يوليو ٢٠٢٦"),
    assets: [{ id: "depi-team-leader-appreciation-image", type: "image", src: "/certificate/depi-team-leader-appreciation.jpg", thumbnail: "/certificate/previews/depi-appreciation.webp", width: 1284, height: 840 }],
  },
  {
    id: "see-nodejs-backend",
    title: local("Backend Web Development Using Node.js", "تطوير الويب الخلفي باستخدام Node.js"),
    issuer: local("SEE Academy", "أكاديمية SEE"),
    period: local("Completed 29 September 2026", "اكتمل في ٢٩ سبتمبر ٢٠٢٦"),
    assets: [{ id: "see-nodejs-backend-image", type: "image", src: "/certificate/see-academy-nodejs-backend.jpg", thumbnail: "/certificate/previews/see-nodejs.webp", width: 1284, height: 886 }],
  },
  {
    id: "see-react-frontend",
    title: local("Front-End Web Development Diploma (React JS)", "دبلومة تطوير الواجهات الأمامية باستخدام React JS"),
    issuer: local("SEE Academy", "أكاديمية SEE"),
    period: local("Completed 16 July 2026", "اكتمل في ١٦ يوليو ٢٠٢٦"),
    assets: [{ id: "see-react-frontend-image", type: "image", src: "/certificate/WhatsApp Image 2026-09-17 at 6.15.27 PM.jpeg", thumbnail: "/certificate/previews/see-frontend-react.webp", width: 586, height: 414 }],
  },
  {
    id: "itida-freelance-training",
    title: local("Three-Month Freelance Training Program", "برنامج تدريب على العمل الحر لمدة ثلاثة أشهر"),
    issuer: local("ITIDA Gigs · eYouth", "ITIDA Gigs · eYouth"),
    assets: [{ id: "itida-freelance-training-image", type: "image", src: "/certificate/WhatsApp Image 2026-09-17 at 6.15.26 PM (1).jpeg", thumbnail: "/certificate/previews/itida-freelance-training.webp", width: 592, height: 417 }],
  },
  {
    id: "iti-react-training",
    title: local("Web Development Using React", "تطوير الويب باستخدام React"),
    issuer: local("Information Technology Institute (ITI)", "معهد تكنولوجيا المعلومات (ITI)"),
    period: local("22 July — 17 August 2025", "٢٢ يوليو — ١٧ أغسطس ٢٠٢٥"),
    assets: [{ id: "iti-react-training-image", type: "image", src: "/certificate/WhatsApp Image 2026-09-17 at 6.15.27 PM (1).jpeg", thumbnail: "/certificate/previews/iti-react-training.webp", width: 592, height: 862 }],
  },
  {
    id: "mansoura-frontend-training",
    title: local("Web Design (Front End)", "تصميم الويب (الواجهات الأمامية)"),
    issuer: local("Mansoura University · ITC", "جامعة المنصورة · مركز تكنولوجيا المعلومات"),
    period: local("10 June — 28 July 2025", "١٠ يونيو — ٢٨ يوليو ٢٠٢٥"),
    assets: [{ id: "mansoura-frontend-training-image", type: "image", src: "/certificate/WhatsApp Image 2026-09-17 at 6.15.27 PM (2).jpeg", thumbnail: "/certificate/previews/mansoura-frontend-training.webp", width: 766, height: 531 }],
  },
  {
    id: "deyp-uiux-design",
    title: local("Digital Egypt Youth Program — UI/UX Design", "برنامج شباب مصر الرقمية — تصميم UI/UX"),
    issuer: local("Ministry of Communications · DEYP · Creativa · NTI", "وزارة الاتصالات · برنامج شباب مصر الرقمية · Creativa · NTI"),
    period: local("18 October — 10 December 2025", "١٨ أكتوبر — ١٠ ديسمبر ٢٠٢٥"),
    assets: [{ id: "deyp-uiux-design-image", type: "image", src: "/certificate/WhatsApp Image 2026-09-17 at 6.15.27 PM (3).jpeg", thumbnail: "/certificate/previews/deyp-uiux-training.webp", width: 586, height: 414 }],
  },
];

export const professionalTraining: ProfessionalTraining[] = [
  {
    id: "see-academy-fullstack",
    title: local("Full-Stack Web Development", "تطوير الويب المتكامل Full Stack"),
    organization: local("SEE Academy", "أكاديمية SEE"),
    period: local("2026", "٢٠٢٦"),
    description: local("Combined front-end and back-end web development training covering React JS and Node.js.", "تدريب متكامل على تطوير الواجهات الأمامية والخلفية للويب باستخدام React JS وNode.js."),
    details: [local("Front-end diploma score: 98.5%", "نتيجة دبلومة الواجهات الأمامية: ٩٨٫٥٪"), local("Back-end training score: 97.8%", "نتيجة تدريب الواجهات الخلفية: ٩٧٫٨٪"), local("Front-end diploma completed 16 July 2026", "اكتملت دبلومة الواجهات الأمامية في ١٦ يوليو ٢٠٢٦"), local("Back-end training completed 29 September 2026", "اكتمل تدريب الواجهات الخلفية في ٢٩ سبتمبر ٢٠٢٦")],
    technologies: ["React JS", "JavaScript", "HTML", "CSS", "Node.js", "Express", "MongoDB"],
    skills: [local("Front-end development", "تطوير الواجهات الأمامية"), local("Backend development", "تطوير الواجهات الخلفية"), local("Responsive interfaces", "واجهات متجاوبة"), local("Server-side applications", "تطبيقات الخادم"), local("REST APIs", "واجهات REST API")],
    certificateIds: ["see-react-frontend", "see-nodejs-backend"],
  },
  {
    id: "depi",
    title: local("Software Development — React Front-End Web Developer", "تطوير البرمجيات — تطوير واجهات React الأمامية"),
    organization: local("Digital Egypt Pioneers Initiative (DEPI — Round 4)", "مبادرة رواد مصر الرقمية (DEPI — الدفعة الرابعة)"),
    period: local("2025 — 2026", "٢٠٢٥ — ٢٠٢٦"),
    description: local("A government-sponsored software development program covering React front-end development and professional collaboration.", "برنامج حكومي لتطوير البرمجيات يشمل تطوير الواجهات باستخدام React ومهارات التعاون المهني."),
    technologies: ["React.js", "Redux Toolkit", "JavaScript", "REST APIs"],
    skills: [local("Responsive web applications", "تطبيقات ويب متجاوبة"), local("State management", "إدارة الحالة"), local("Routing and API integration", "التوجيه وربط واجهات API"), local("Git and Agile collaboration", "Git والعمل بمنهجية Agile")],
    certificateIds: ["depi-react-front-end", "depi-team-leader-appreciation"],
  },
  {
    id: "creativa-uiux",
    title: local("UI/UX Design Track", "مسار تصميم UI/UX"),
    organization: local("Creativa Innovation Hub (NTI)", "مركز Creativa للابتكار (NTI)"),
    period: local("2025", "٢٠٢٥"),
    duration: local("90 technical hours + 30 freelance hours", "٩٠ ساعة تقنية + ٣٠ ساعة عمل حر"),
    description: local("UI/UX training covering user research, design thinking, wireframing, prototyping, visual design, usability testing and hands-on Figma work.", "تدريب UI/UX شمل أبحاث المستخدم والتفكير التصميمي والمخططات الهيكلية والنماذج الأولية والتصميم المرئي واختبار سهولة الاستخدام والتطبيق العملي على Figma."),
    technologies: ["Figma"],
    skills: [local("User research", "أبحاث المستخدم"), local("Wireframing and prototyping", "المخططات والنماذج الأولية"), local("Usability testing", "اختبار سهولة الاستخدام")],
    certificateIds: ["deyp-uiux-design"],
  },
  {
    id: "iti-summer",
    title: local("Summer Training — Front-End Development (React Track)", "التدريب الصيفي — تطوير الواجهات الأمامية (مسار React)"),
    organization: local("Information Technology Institute (ITI)", "معهد تكنولوجيا المعلومات (ITI)"),
    period: local("22 July — 17 August 2025", "٢٢ يوليو — ١٧ أغسطس ٢٠٢٥"),
    duration: local("120 hours", "١٢٠ ساعة"),
    description: local("Built responsive web interfaces through a React-focused course covering client-side technologies, JavaScript, HTML5 and Bootstrap.", "تدريب على بناء واجهات ويب متجاوبة عبر مسار React شمل تقنيات جهة العميل وJavaScript وHTML5 وBootstrap."),
    technologies: ["React", "JavaScript", "HTML5", "Bootstrap"],
    skills: [local("Responsive interfaces", "واجهات متجاوبة"), local("Component-based development", "تطوير قائم على المكونات")],
    certificateIds: ["iti-react-training"],
  },
  {
    id: "itc-mansoura",
    title: local("React Front-End Training Program", "برنامج تدريب React للواجهات الأمامية"),
    organization: local("Mansoura University · ITC", "جامعة المنصورة · مركز تكنولوجيا المعلومات"),
    period: local("10 June — 28 July 2025", "١٠ يونيو — ٢٨ يوليو ٢٠٢٥"),
    duration: local("48 hours", "٤٨ ساعة"),
    description: local("Practical front-end training covering web design and responsive application interfaces.", "تدريب عملي على الواجهات الأمامية شمل تصميم الويب وواجهات التطبيقات المتجاوبة."),
    details: [local("Grade: Excellent", "التقدير: ممتاز")],
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    skills: [local("Web design", "تصميم الويب"), local("Front-end development", "تطوير الواجهات الأمامية")],
    certificateIds: ["mansoura-frontend-training"],
  },
  {
    id: "itida-gigs",
    title: local("Three-Month Freelance Training Program", "برنامج تدريب على العمل الحر لمدة ثلاثة أشهر"),
    organization: local("ITIDA Gigs · eYouth", "ITIDA Gigs · eYouth"),
    description: local("A freelance training program documented by the existing ITIDA Gigs certificate.", "برنامج تدريب على العمل الحر موثق بالشهادة المتاحة من ITIDA Gigs."),
    technologies: [],
    skills: [local("Freelance work", "العمل الحر")],
    certificateIds: ["itida-freelance-training"],
  },
  {
    id: "elzero",
    title: local("Front-End Development", "تطوير الواجهات الأمامية"),
    organization: local("Elzero Web School · Osama Elzero", "مدرسة الزيرو للويب · أسامة الزيرو"),
    period: local("2023 — 2024", "٢٠٢٣ — ٢٠٢٤"),
    description: local("A foundation in modern front-end development using React and JavaScript best practices, with responsive component-driven applications.", "أساس في تطوير الواجهات الأمامية الحديثة باستخدام React وأفضل ممارسات JavaScript مع تطبيقات متجاوبة قائمة على المكونات."),
    technologies: ["React", "JavaScript"],
    skills: [local("Responsive design", "التصميم المتجاوب"), local("Component-driven applications", "تطبيقات قائمة على المكونات")],
    certificateIds: [],
  },
  {
    id: "engineers-syndicate",
    title: local("Web Design Certificate", "شهادة تصميم الويب"),
    organization: local("Engineers Syndicate · Damietta Branch", "نقابة المهندسين · فرع دمياط"),
    technologies: [],
    skills: [local("Web design", "تصميم الويب")],
    certificateIds: [],
  },
];

export const certificateById = new Map(educationCertificates.map((certificate) => [certificate.id, certificate]));

if (new Set(educationCertificates.map((certificate) => certificate.id)).size !== educationCertificates.length) {
  throw new Error("Education certificate identifiers must be unique.");
}
for (const training of professionalTraining) {
  for (const certificateId of training.certificateIds) {
    if (!certificateById.has(certificateId)) throw new Error(`Missing certificate ${certificateId} for training ${training.id}.`);
  }
}
