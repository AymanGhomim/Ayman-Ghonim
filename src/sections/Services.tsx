import { useRef, useSyncExternalStore } from "react";
import {
  ArrowRight, ArrowUpRight, Code2, Gauge, Layers3, Monitor, PenTool,
  Server, ShieldCheck, Smartphone, Users, Workflow,
} from "lucide-react";
import { engineeringPrinciples, serviceOfferings } from "@/data/serviceCatalog";
import { currentLanguage, subscribeLanguage, type SiteLanguage } from "@/i18n/localTranslation";
import "@/services.css";
import { selectContactService } from "@/lib/contactInquiry";
import { useSectionMotion } from "@/hooks/useSectionMotion";

const serverLanguage = () => "en" as SiteLanguage;
const titleCopy = {
  label: { en: "SERVICES", ar: "الخدمات" },
  first: { en: "Engineering solutions.", ar: "نُهندس الحلول." },
  second: { en: "Building possibilities.", ar: "ونصنع الإمكانيات." },
  description: { en: "End-to-end software solutions to turn your ideas into reliable, scalable, and user-focused digital products.", ar: "حلول برمجية متكاملة لتحويل أفكارك إلى منتجات رقمية موثوقة، قابلة للتوسع، ومصممة حول احتياجات المستخدم." },
  details: { en: "Explore service details", ar: "استكشف تفاصيل الخدمة" },
  includes: { en: "What this includes", ar: "ما تتضمنه الخدمة" },
  contact: { en: "Discuss this service", ar: "ناقش هذه الخدمة" },
  headline: { en: "Have a project in mind?", ar: "عندك فكرة مشروع؟" },
  invite: { en: "Let's discuss your idea and build something great together.", ar: "خلّينا نناقش فكرتك ونحوّلها إلى منتج رقمي مميز." },
  cta: { en: "Let's Build Something Together", ar: "لنبدأ العمل معًا" },
  principles: { en: "Engineering principles", ar: "مبادئ هندسية" },
};

function PrincipleIcon({ name }: { name: string }) {
  const props = { size: 25, strokeWidth: 1.7, "aria-hidden": true as const };
  if (name === "shield") return <ShieldCheck {...props} />;
  if (name === "layers") return <Layers3 {...props} />;
  if (name === "code") return <Code2 {...props} />;
  if (name === "gauge") return <Gauge {...props} />;
  return <Users {...props} />;
}

const serviceIcons = [Monitor, Smartphone, Server, PenTool, Workflow, Gauge];

function ServiceCard({ service, language }: { service: (typeof serviceOfferings)[number]; language: SiteLanguage }) {
  const Icon = serviceIcons[Number(service.number) - 1];
  return (
    <div className={`service-bento-item is-${service.layout}`}>
      <details className={`service-bento-card accent-${service.accent}`}>
        <summary aria-label={`${titleCopy.details[language]}: ${service.title[language]}`}>
          <span className="service-card-halo" aria-hidden="true" />
          <span className="service-card-topline">
            <span className="service-card-icon"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span>
            <span className="service-card-number">{service.number}</span>
          </span>
          <span className="service-card-copy">
            <span className="service-card-title">{service.title[language]}</span>
            <span className="service-card-description">{service.description[language]}</span>
          </span>
          <img className="service-card-art" src={service.artwork} width="620" height="400" alt="" loading="lazy" decoding="async" />
          <span className="service-card-action" aria-hidden="true"><ArrowRight size={18} /></span>
        </summary>
        <div className="service-card-details">
          <h4>{titleCopy.includes[language]}</h4>
          <ul>{service.capabilities[language].map((capability) => <li key={capability}>{capability}</li>)}</ul>
          {!!service.technologies.length && <div className="service-card-tags" aria-label={language === "ar" ? "التقنيات" : "Technologies"}>{service.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}
          <a href="#contact" onClick={() => selectContactService(service.id)}>{titleCopy.contact[language]} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </details>
    </div>
  );
}

/** Premium software engineering services, with a data-driven and localized six-card grid. */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionMotion(sectionRef, "motion-ready");
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, serverLanguage);
  const dir = language === "ar" ? "rtl" : "ltr";
  return (
    <section ref={sectionRef} id="services" className="services-section section-y relative" data-localized dir={dir} lang={language}>
      <span id="process" className="legacy-section-anchor" aria-hidden="true" />
      <div className="container-x">
        <div className="services-intro">
          <div className="services-intro-copy">
            <p className="services-eyebrow"><span>07</span><i aria-hidden="true" />{titleCopy.label[language]}</p>
            <h2>{titleCopy.first[language]}<span>{titleCopy.second[language]}</span></h2>
            <p className="services-intro-description">{titleCopy.description[language]}</p>
          </div>
          <div className="services-intro-art">
            <img src="/services/engineering-studio.svg" width="760" height="440" alt="" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="services-bento-grid">
          {serviceOfferings.map((service) => <ServiceCard key={service.id} service={service} language={language} />)}
        </div>

        <section className="engineering-principles" aria-labelledby="engineering-principles-heading">
          <h3 id="engineering-principles-heading" className="sr-only">{titleCopy.principles[language]}</h3>
          <ul>{engineeringPrinciples.map((principle, index) => <li key={principle.id}><span className="principle-icon"><PrincipleIcon name={principle.icon} /></span><span><small>{String(index + 1).padStart(2, "0")}</small>{principle.title[language]}</span></li>)}</ul>
        </section>

        <div className="services-conversion">
          <div><h3>{titleCopy.headline[language]}</h3><p>{titleCopy.invite[language]}</p></div>
          <a href="#contact">{titleCopy.cta[language]}<ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
