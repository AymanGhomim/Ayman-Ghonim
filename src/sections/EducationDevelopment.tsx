import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { Award, BookOpen, CalendarDays, ChevronLeft, ChevronRight, Clock3, ExternalLink, GraduationCap, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { academicEducation, certificateById, educationCertificates, professionalTraining, type EducationCertificate, type LocalizedEducationText } from "@/data/education";
import { currentLanguage, subscribeLanguage, type SiteLanguage } from "@/i18n/localTranslation";
import { useSectionMotion } from "@/hooks/useSectionMotion";
import "@/education.css";

const copy = {
  en: {
    label: "EDUCATION & PROFESSIONAL DEVELOPMENT", title: "Learning. Growing.", accent: "Evolving.",
    intro: "Academic education, professional training, and certifications that shape my expertise.", academic: "Academic Education", professional: "Professional Training & Certification",
    faculty: "Faculty", degree: "Degree", specialization: "Specialization", period: "Period", grade: "Overall grade", duration: "Duration", focus: "Skills developed", certificate: "Certificate", certificates: "Certificates", certificatesCount: (n: number) => `${n} certificates`,
    view: "View Certificate", viewPdf: "View PDF", openOriginal: "Open original certificate", previous: "Previous certificate", next: "Next certificate", close: "Close certificate viewer", zoomIn: "Zoom in", zoomOut: "Zoom out", resetZoom: "Reset zoom", trainingOnly: "Training record · no certificate file available", additional: "Additional Certifications", standalone: "Standalone certificate", progress: (n: number, total: number) => `${n} of ${total}`,
  },
  ar: {
    label: "التعليم والتطوير المهني", title: "أتعلم. أتطور.", accent: "وأواصل النمو.",
    intro: "التعليم الأكاديمي والتدريبات المهنية والشهادات التي ساهمت في تطوير خبراتي ومهاراتي.", academic: "التعليم الأكاديمي", professional: "التدريب المهني والشهادات", faculty: "الكلية", degree: "الدرجة العلمية", specialization: "التخصص", period: "الفترة", grade: "التقدير العام", duration: "المدة", focus: "المهارات المكتسبة", certificate: "الشهادة", certificates: "الشهادات", certificatesCount: (n: number) => `${n} شهادات`,
    view: "عرض الشهادة", viewPdf: "عرض PDF", openOriginal: "فتح الشهادة الأصلية", previous: "الشهادة السابقة", next: "الشهادة التالية", close: "إغلاق عارض الشهادة", zoomIn: "تكبير", zoomOut: "تصغير", resetZoom: "إعادة التكبير للحجم الأصلي", trainingOnly: "سجل تدريب · لا تتوفر صورة شهادة", additional: "شهادات إضافية", standalone: "شهادة مستقلة", progress: (n: number, total: number) => `${n} من ${total}`,
  },
} as const;

const viewableCertificates = educationCertificates.flatMap((certificate) => certificate.assets
  .filter((asset) => asset.type === "image")
  .map((asset) => ({ certificate, asset })));

function CertificatePreview({ certificate, language, onView }: { certificate: EducationCertificate; language: SiteLanguage; onView: (id: string, trigger: HTMLButtonElement) => void }) {
  const t = copy[language];
  return (
    <div className="education-certificate-preview">
      <div className="education-certificate-thumbnails" aria-label={t.certificates}>
        {certificate.assets.map((asset) => <figure className="education-certificate-thumb" key={asset.id}>
          {asset.type === "image" ? <img src={asset.thumbnail} width="900" height={600} alt={`${certificate.title[language]} — ${t.certificate}`} loading="lazy" decoding="async" /> : <span className="education-pdf-thumb" aria-hidden="true"><BookOpen /></span>}
        </figure>)}
      </div>
      {certificate.assets.map((asset) => asset.type === "pdf" ? (
        <a className="education-certificate-action" href={asset.src} target="_blank" rel="noopener noreferrer" key={asset.id}><ExternalLink size={16} aria-hidden="true" />{t.viewPdf}</a>
      ) : (
        <button className="education-certificate-action" type="button" key={asset.id} onClick={(event) => onView(certificate.id, event.currentTarget)}><ExternalLink size={16} aria-hidden="true" />{t.view}</button>
      ))}
    </div>
  );
}

function TrainingCard({ id, title, organization, period, duration, description, details, technologies, skills, certificateIds, language, onView }: {
  id: string; title: LocalizedEducationText; organization: LocalizedEducationText; period?: LocalizedEducationText; duration?: LocalizedEducationText; description?: LocalizedEducationText; details?: LocalizedEducationText[]; technologies: string[]; skills: LocalizedEducationText[]; certificateIds: string[]; language: SiteLanguage; onView: (id: string, trigger: HTMLButtonElement) => void;
}) {
  const t = copy[language];
  const certificates = certificateIds.map((certificateId) => certificateById.get(certificateId)).filter((certificate): certificate is EducationCertificate => Boolean(certificate));
  return (
    <article className="development-card" aria-labelledby={`development-${id}`}>
      <div className="development-card-copy">
        <span className="development-type"><Award size={14} aria-hidden="true" />{t.professional}</span>
        <h3 id={`development-${id}`}>{title[language]}</h3>
        <p className="development-organization">{organization[language]}</p>
        <div className="development-meta">
          {period && <span><CalendarDays size={15} aria-hidden="true" />{period[language]}</span>}
          {duration && <span><Clock3 size={15} aria-hidden="true" />{duration[language]}</span>}
        </div>
        {description && <p className="development-description">{description[language]}</p>}
        {details && details.length > 0 && <ul className="development-details">{details.map((detail) => <li key={detail.en}>{detail[language]}</li>)}</ul>}
        {skills.length > 0 && <ul className="development-skills" aria-label={t.focus}>{skills.map((skill) => <li key={skill.en}>{skill[language]}</li>)}</ul>}
        {technologies.length > 0 && <ul className="development-technologies" aria-label={language === "ar" ? "التقنيات" : "Technologies"}>{technologies.map((technology) => <li key={technology}><bdi>{technology}</bdi></li>)}</ul>}
      </div>
      {certificates.length > 0 ? (
        <div className="development-card-certificate">
          {certificates.length > 1 && <span className="development-certificate-count">{t.certificatesCount(certificates.reduce((count, item) => count + item.assets.length, 0))}</span>}
          {certificates.map((certificate) => <CertificatePreview key={certificate.id} certificate={certificate} language={language} onView={onView} />)}
        </div>
      ) : (
        <div className="development-training-note"><span aria-hidden="true"><BookOpen /></span><p>{t.trainingOnly}</p></div>
      )}
    </article>
  );
}

export function EducationDevelopment() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionMotion(sectionRef, "motion-ready");
  const language = useSyncExternalStore(subscribeLanguage, currentLanguage, () => "en" as const);
  const t = copy[language];
  const direction = language === "ar" ? "rtl" : "ltr";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [activeCertificateId, setActiveCertificateId] = useState<string>();
  const [activeAssetIndex, setActiveAssetIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const activeCertificate = activeCertificateId ? certificateById.get(activeCertificateId) : undefined;
  const activeAsset = activeCertificate?.assets[activeAssetIndex];
  const activeIndex = activeCertificate && activeAsset ? viewableCertificates.findIndex((item) => item.certificate.id === activeCertificate.id && item.asset.id === activeAsset.id) : -1;

  useEffect(() => {
    if (activeCertificateId && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [activeCertificateId]);

  const openCertificate = (id: string, trigger: HTMLButtonElement) => {
    returnFocus.current = trigger;
    setActiveAssetIndex(0);
    setZoom(1);
    setActiveCertificateId(id);
  };

  const closeViewer = () => {
    setActiveCertificateId(undefined);
    setActiveAssetIndex(0);
    setZoom(1);
    requestAnimationFrame(() => returnFocus.current?.focus());
  };

  const showAt = (index: number) => {
    const item = viewableCertificates[(index + viewableCertificates.length) % viewableCertificates.length];
    setActiveCertificateId(item.certificate.id);
    setActiveAssetIndex(item.certificate.assets.findIndex((asset) => asset.id === item.asset.id));
    setZoom(1);
  };

  const onViewerKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); showAt(activeIndex + (direction === "rtl" ? 1 : -1)); }
    if (event.key === "ArrowRight") { event.preventDefault(); showAt(activeIndex + (direction === "rtl" ? -1 : 1)); }
    if (event.key === "+" || event.key === "=") { event.preventDefault(); setZoom((value) => Math.min(2.5, value + 0.25)); }
    if (event.key === "-") { event.preventDefault(); setZoom((value) => Math.max(1, value - 0.25)); }
    if (event.key === "0") { event.preventDefault(); setZoom(1); }
  };

  return (
    <section ref={sectionRef} id="education" className="education-development section-y" aria-labelledby="education-title" data-localized lang={language} dir={direction}>
      <div className="education-ambient" aria-hidden="true" />
      <div className="container-x education-container">
        <header className="education-intro">
          <div className="education-intro-copy">
            <p className="education-eyebrow"><span>{language === "en" ? "05" : "٠٥"}</span><i aria-hidden="true" />{t.label}</p>
            <h2 id="education-title">{t.title}<span>{t.accent}</span></h2>
            <p>{t.intro}</p>
          </div>
          <div className="education-art-frame">
            <img src="/education/education-artwork.webp" width="1200" height="606" alt="" loading="lazy" decoding="async" />
          </div>
        </header>

        <ol className="education-development-timeline" aria-label={t.professional}>
          <li className="education-timeline-item education-academic-item">
            <span className="education-timeline-node" aria-hidden="true"><GraduationCap /></span>
            <article className="education-academic-card" aria-labelledby="education-academic-title">
              <div className="education-academic-copy">
                <span className="education-record-type">{t.academic}</span>
                <h3 id="education-academic-title">{academicEducation.institution[language]}</h3>
                <p className="education-faculty">{academicEducation.faculty[language]}</p>
                <dl className="education-academic-details">
                  <div><dt>{t.degree}</dt><dd>{academicEducation.degree[language]}</dd></div>
                  <div><dt>{t.specialization}</dt><dd>{academicEducation.specialization[language]}</dd></div>
                  <div><dt>{t.period}</dt><dd><bdi>{academicEducation.period[language]}</bdi></dd></div>
                  <div><dt>{t.grade}</dt><dd>{academicEducation.grade[language]}</dd></div>
                </dl>
              </div>
              <div className="education-academic-art" aria-hidden="true"><span className="education-laurel"><GraduationCap /></span><span className="education-academic-glow" /></div>
            </article>
          </li>

          <li id="certificates" className="education-timeline-anchor" aria-hidden="true" />
          {professionalTraining.map((training) => <li className="education-timeline-item" key={training.id}>
            <span className="education-timeline-node education-training-node" aria-hidden="true"><Award /></span>
            <TrainingCard {...training} language={language} onView={openCertificate} />
          </li>)}
        </ol>

        {educationCertificates.some((certificate) => !professionalTraining.some((training) => training.certificateIds.includes(certificate.id))) && <section className="education-standalone" aria-labelledby="education-standalone-title">
          <h3 id="education-standalone-title">{t.additional}</h3>
          <div>{educationCertificates.filter((certificate) => !professionalTraining.some((training) => training.certificateIds.includes(certificate.id))).map((certificate) => <article key={certificate.id}>
            <h4>{certificate.title[language]}</h4><p>{certificate.issuer[language]}</p><span>{t.standalone}</span>
            <CertificatePreview certificate={certificate} language={language} onView={openCertificate} />
          </article>)}</div>
        </section>}
      </div>

      <dialog className="education-certificate-dialog" ref={dialogRef} aria-label={t.certificate} onClose={closeViewer} onKeyDown={onViewerKeyDown}>
        {activeCertificate && activeAsset && <div className="education-viewer-content" dir={direction}>
          <header className="education-viewer-header"><div><p>{activeCertificate.issuer[language]}</p><h2>{activeCertificate.title[language]}</h2></div><button className="education-viewer-close" type="button" aria-label={t.close} title={t.close} onClick={() => dialogRef.current?.close()}>×</button></header>
          <div className="education-viewer-image-wrap"><img src={activeAsset.src} width={activeAsset.width} height={activeAsset.height} alt={`${activeCertificate.title[language]} — ${activeCertificate.issuer[language]}`} style={{ transform: `scale(${zoom})` }} /></div>
          <footer className="education-viewer-controls">
            <div className="education-viewer-navigation"><button type="button" aria-label={t.previous} title={t.previous} onClick={() => showAt(activeIndex + (direction === "rtl" ? 1 : -1))}><ChevronLeft aria-hidden="true" /></button><span>{t.progress(activeIndex + 1, viewableCertificates.length)}</span><button type="button" aria-label={t.next} title={t.next} onClick={() => showAt(activeIndex + (direction === "rtl" ? -1 : 1))}><ChevronRight aria-hidden="true" /></button></div>
            <div className="education-viewer-zoom"><button type="button" aria-label={t.zoomOut} title={t.zoomOut} disabled={zoom <= 1} onClick={() => setZoom((value) => Math.max(1, value - 0.25))}><ZoomOut aria-hidden="true" /></button><span>{Math.round(zoom * 100)}%</span><button type="button" aria-label={t.zoomIn} title={t.zoomIn} disabled={zoom >= 2.5} onClick={() => setZoom((value) => Math.min(2.5, value + 0.25))}><ZoomIn aria-hidden="true" /></button><button type="button" aria-label={t.resetZoom} title={t.resetZoom} onClick={() => setZoom(1)}><RotateCcw aria-hidden="true" /></button></div>
            <a href={activeAsset.src} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" />{t.openOriginal}</a>
          </footer>
        </div>}
      </dialog>
    </section>
  );
}
