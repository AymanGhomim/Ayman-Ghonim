import { useRef, useSyncExternalStore } from "react";
import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social";
import { currentLanguage, subscribeLanguage, type SiteLanguage } from "@/i18n/localTranslation";
import { useSectionMotion } from "@/hooks/useSectionMotion";

const serverLanguage = () => "en" as SiteLanguage;
const footerCopy = {
  en: {
    title: "Main navigation", links: ["Home", "About", "Expertise", "Experience", "Education", "Projects", "Services", "Contact"],
    socials: "Professional profiles", role: "Software Engineer", copyright: "All rights reserved.", signature: "Designed with purpose. Engineered with passion.", top: "Back to Top",
  },
  ar: {
    title: "التنقل الرئيسي", links: ["الرئيسية", "نبذة عني", "المهارات", "الخبرة", "التعليم", "المشاريع", "الخدمات", "تواصل"],
    socials: "الحسابات المهنية", role: "مهندس برمجيات", copyright: "جميع الحقوق محفوظة.", signature: "تصميم بهدف، وهندسة بشغف.", top: "العودة للأعلى",
  },
} as const;
const footerNavigation = ["/#top", "/#about", "/#expertise", "/#experience", "/#education", "/projects", "/#services", "/#contact"];
const profiles = [
  { id: "github", Icon: Github, url: socialLinks.find((item) => item.id === "github")!.url },
  { id: "linkedin", Icon: Linkedin, url: socialLinks.find((item) => item.id === "linkedin")!.url },
  { id: "whatsapp", Icon: MessageCircle, url: socialLinks.find((item) => item.id === "whatsapp")!.url },
  { id: "email", Icon: Mail, url: `mailto:${personal.email}` },
] as const;
const socialLabel = {
  github: { en: "GitHub", ar: "جيت هب" },
  linkedin: { en: "LinkedIn", ar: "لينكد إن" },
  whatsapp: { en: "WhatsApp", ar: "واتساب" },
  email: { en: "Email", ar: "البريد الإلكتروني" },
} as const;

/** Premium, route-safe site footer with localized links and controls. */
export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  useSectionMotion(footerRef, "motion-ready");
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, serverLanguage);
  const t = footerCopy[language];

  const backToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <footer ref={footerRef} id="site-footer" className="site-footer" data-localized lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="container-x">
        <div className="footer-panel">
          <div className="footer-main-row">
            <a className="footer-identity" href="/#top" aria-label={`${personal.name} — ${language === "ar" ? "الرئيسية" : "home"}`}>
              <span className="footer-code-mark" aria-hidden="true">&lt;/&gt;</span>
              <span><strong>{language === "ar" ? "أيمن غنيم" : personal.name}</strong><small>{t.role}</small></span>
            </a>

            <nav className="footer-navigation" aria-label={t.title}>
              {footerNavigation.map((href, index) => <a key={href} href={href}>{t.links[index]}</a>)}
            </nav>

            <nav className="footer-socials" aria-label={t.socials}>
              {profiles.map(({ id, Icon, url }) => {
                const label = socialLabel[id][language];
                const external = id !== "email";
                return <a key={id} href={url} aria-label={label} title={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></a>;
              })}
            </nav>
          </div>

          <div className="footer-bottom-row">
            <p>© {__PORTFOLIO_BUILD_YEAR__} {language === "ar" ? "أيمن غنيم" : personal.name}. {t.copyright}</p>
            <p className="footer-signature">{t.signature}</p>
            <button type="button" className="footer-back-top" onClick={backToTop} aria-label={t.top} title={t.top}>{t.top}<ArrowUp size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
}
