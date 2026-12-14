import { useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, Github, Linkedin, Loader2, Mail, MessageCircle, Send, Sparkles } from "lucide-react";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social";
import { serviceOfferings } from "@/data/serviceCatalog";
import { currentLanguage, subscribeLanguage, type SiteLanguage } from "@/i18n/localTranslation";
import { getContactService, getServerContactService, selectContactService, subscribeContactService, type ContactServiceId } from "@/lib/contactInquiry";
import { useSectionMotion } from "@/hooks/useSectionMotion";
import "@/contact.css";

type FormStatus = "idle" | "sending" | "sent" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "service" | "message", string>>;
const serverLanguage = () => "en" as SiteLanguage;
const copy = {
  en: {
    label: "GET IN TOUCH", title: "Great ideas start", accent: "with a conversation.", intro: "Have a project in mind? Let's turn your ideas into exceptional digital experiences.",
    channels: { email: ["Email", "Professional inquiries"], whatsapp: ["WhatsApp", "Direct communication"], linkedin: ["LinkedIn", "Professional network"], github: ["GitHub", "Explore my work"] },
    formTitle: "Tell me about your project.", name: "Full Name", email: "Email Address", service: "Service Required", choose: "Select a service", message: "Project Details", nameHint: "Your name", emailHint: "your@email.com", messageHint: "Tell me about your idea, goals, and any specific requirements...", submit: "Send Message", sending: "Sending", sent: "Your message was sent successfully. I’ll get back to you soon.", failed: "The message could not be sent. Your details are still here; please try again or email me directly.",
    errors: { name: "Enter your name.", email: "Enter your email address.", emailInvalid: "Enter a valid email address.", service: "Choose a service.", message: "Add a few details about your project (at least 10 characters)." },
    handoff: "This form sends your inquiry through Formspree. A success message appears only after the service confirms receipt.",
    extra: { "multiple-services": "Multiple Services", "general-inquiry": "Other / General Inquiry" },
    selected: "Selected from Services. You can change this selection.", principlesTitle: "A thoughtful way to work together", principles: [["Clear Communication", "Aligned throughout the project."], ["Professional Delivery", "Quality and attention to detail."], ["Collaborative Approach", "Building the right solution together."], ["Long-term Thinking", "Building maintainable digital solutions."]],
  },
  ar: {
    label: "تواصل معي", title: "الأفكار العظيمة تبدأ", accent: "بمحادثة.", intro: "هل لديك فكرة مشروع؟ لنعمل معًا على تحويل أفكارك إلى تجارب رقمية مميزة.",
    channels: { email: ["البريد الإلكتروني", "للاستفسارات المهنية"], whatsapp: ["واتساب", "للتواصل المباشر"], linkedin: ["لينكد إن", "للتواصل المهني"], github: ["جيت هب", "استكشف أعمالي البرمجية"] },
    formTitle: "حدّثني عن مشروعك.", name: "الاسم الكامل", email: "البريد الإلكتروني", service: "الخدمة المطلوبة", choose: "اختر خدمة", message: "تفاصيل المشروع", nameHint: "اسمك", emailHint: "your@email.com", messageHint: "أخبرني عن فكرتك وأهدافك وأي متطلبات محددة...", submit: "إرسال الرسالة", sending: "جارٍ الإرسال", sent: "تم إرسال رسالتك بنجاح. سأعود إليك قريبًا.", failed: "تعذر إرسال الرسالة. بياناتك ما زالت محفوظة هنا؛ حاول مرة أخرى أو راسلني مباشرة.",
    errors: { name: "اكتب اسمك.", email: "اكتب بريدك الإلكتروني.", emailInvalid: "اكتب بريدًا إلكترونيًا صحيحًا.", service: "اختر الخدمة المطلوبة.", message: "أضف تفاصيل عن مشروعك (10 أحرف على الأقل)." },
    handoff: "يُرسل استفسارك عبر Formspree. لن تظهر رسالة النجاح إلا بعد تأكيد الخدمة استلامه.",
    extra: { "multiple-services": "أكثر من خدمة", "general-inquiry": "استفسار عام / أخرى" },
    selected: "تم اختيارها من قسم الخدمات. يمكنك تغيير هذا الاختيار.", principlesTitle: "تعاون واضح من البداية", principles: [["تواصل واضح", "تفاهم مستمر خلال مراحل المشروع."], ["تنفيذ احترافي", "اهتمام بالجودة والتفاصيل."], ["تعاون مستمر", "نعمل معًا للوصول إلى الحل المناسب."], ["رؤية طويلة المدى", "حلول رقمية قابلة للتطوير والصيانة."]],
  },
} as const;

const channelLinks = {
  email: () => `mailto:${personal.email}`,
  whatsapp: () => socialLinks.find((item) => item.id === "whatsapp")!.url,
  linkedin: () => socialLinks.find((item) => item.id === "linkedin")!.url,
  github: () => socialLinks.find((item) => item.id === "github")!.url,
};
const channelIcons = { email: Mail, whatsapp: MessageCircle, linkedin: Linkedin, github: Github };
const channelOrder = ["email", "whatsapp", "linkedin", "github"] as const;
const principleIcons = [MessageCircle, Send, Sparkles, Code2];

function channelExternal(id: (typeof channelOrder)[number]) {
  return id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

/** Localized contact page with real Formspree submission and explicit feedback. */
export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionMotion(sectionRef, "motion-ready");
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, serverLanguage);
  const t = copy[language];
  const selectedService = useSyncExternalStore(subscribeContactService, getContactService, getServerContactService);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [attempted, setAttempted] = useState(false);
  const externalService = serviceOfferings.find((service) => service.id === selectedService);

  const updateField = (field: keyof FieldErrors) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (field === "service") selectContactService(event.currentTarget.value as ContactServiceId | "");
    if (attempted) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "idle") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    setAttempted(true);
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const service = String(values.get("service") ?? "");
    const message = String(values.get("message") ?? "").trim();
    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = t.errors.name;
    if (!email) nextErrors.email = t.errors.email;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = t.errors.emailInvalid;
    if (!service) nextErrors.service = t.errors.service;
    if (message.length < 10) nextErrors.message = t.errors.message;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      const firstInvalid = form.querySelector<HTMLElement>("[aria-invalid='true']");
      requestAnimationFrame(() => firstInvalid?.focus());
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(personal.formspreeEndpoint, {
        method: "POST",
        body: values,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Contact provider rejected the inquiry");
      setStatus("sent");
      form.reset();
      selectContactService("");
      setErrors({});
      setAttempted(false);
    } catch {
      // Keep the form values in place so the visitor can retry or use email.
      setStatus("error");
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="contact-section section-y relative" data-localized lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="contact-atmosphere" aria-hidden="true" />
      <div className="container-x relative z-10">
        <header className="contact-intro">
          <div className="contact-intro-copy">
            <p className="contact-eyebrow"><span>08</span><i aria-hidden="true" />{t.label}</p>
            <h2>{t.title}<span>{t.accent}</span></h2>
            <p>{t.intro}</p>
          </div>
          <div className="contact-art-frame">
            <img src="/contact/contact-artwork.webp" width="1200" height="600" alt="" loading="lazy" decoding="async" />
          </div>
        </header>

        <div className="contact-main-grid">
          <nav className="contact-channels" aria-label={language === "ar" ? "قنوات التواصل" : "Contact channels"}>
            {channelOrder.map((id) => {
              const Icon = channelIcons[id];
              const [title, subtitle] = t.channels[id];
              return (
                <a key={id} href={channelLinks[id]()} className={`contact-channel contact-channel-${id}`} {...channelExternal(id)}>
                  <span className="contact-channel-icon"><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></span>
                  <span className="contact-channel-copy"><strong>{title}</strong><small>{subtitle}</small></span>
                  <ArrowRight className="contact-channel-arrow" size={21} aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <form id="contact-inquiry-form" onSubmit={onSubmit} noValidate className="contact-form" aria-labelledby="contact-form-title">
            <h3 id="contact-form-title">{t.formTitle}</h3>
            <div className="contact-form-fields">
              <div className="contact-field">
                <label htmlFor="contact-name">{t.name}<span aria-hidden="true"> *</span></label>
                <input id="contact-name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder={t.nameHint} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} onChange={updateField("name")} />
                {errors.name && <small id="contact-name-error" className="contact-field-error">{errors.name}</small>}
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">{t.email}<span aria-hidden="true"> *</span></label>
                <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" dir="ltr" placeholder={t.emailHint} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} onChange={updateField("email")} />
                {errors.email && <small id="contact-email-error" className="contact-field-error">{errors.email}</small>}
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="contact-service">{t.service}<span aria-hidden="true"> *</span></label>
                <select id="contact-service" name="service" required value={selectedService} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "contact-service-error" : externalService ? "contact-service-selected" : undefined} onChange={updateField("service")}>
                  <option value="">{t.choose}</option>
                  {serviceOfferings.map((service) => <option key={service.id} value={service.id}>{service.title[language]}</option>)}
                  <option value="multiple-services">{t.extra["multiple-services"]}</option>
                  <option value="general-inquiry">{t.extra["general-inquiry"]}</option>
                </select>
                {errors.service && <small id="contact-service-error" className="contact-field-error">{errors.service}</small>}
                {externalService && <small id="contact-service-selected" className="contact-field-hint" role="status">{t.selected}</small>}
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="contact-message">{t.message}<span aria-hidden="true"> *</span></label>
                <textarea id="contact-message" name="message" required minLength={10} maxLength={4000} rows={4} placeholder={t.messageHint} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} onChange={updateField("message")} />
                {errors.message && <small id="contact-message-error" className="contact-field-error">{errors.message}</small>}
              </div>
            </div>
            <p className="contact-privacy-note">{t.handoff}</p>
            <button type="submit" className="contact-submit" disabled={status === "sending"}>
              {status === "sending" ? <><Loader2 size={18} className="contact-spinner" aria-hidden="true" />{t.sending}</> : <><Send size={18} aria-hidden="true" />{t.submit}<ArrowUpRight size={17} aria-hidden="true" /></>}
            </button>
            <div className="contact-form-feedback" aria-live="polite" aria-atomic="true">
              {status === "sent" && <p className="contact-feedback-success" role="status"><CheckCircle2 size={17} aria-hidden="true" />{t.sent}</p>}
              {status === "error" && <p className="contact-feedback-error" role="alert">{t.failed} <a href={`mailto:${personal.email}`}>{personal.email}</a></p>}
            </div>
          </form>
        </div>

        <section className="communication-principles" aria-labelledby="communication-principles-title">
          <h3 id="communication-principles-title" className="sr-only">{t.principlesTitle}</h3>
          <ul>{t.principles.map(([title, description], index) => {
            const Icon = principleIcons[index];
            return <li key={title}><Icon size={29} strokeWidth={1.7} aria-hidden="true" /><span><strong>{title}</strong><small>{description}</small></span></li>;
          })}</ul>
        </section>
      </div>
    </section>
  );
}
