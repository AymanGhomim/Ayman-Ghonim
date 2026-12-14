import { Suspense, useEffect, type ReactNode } from "react";
import { markTranslatedRegionReady } from "./i18n/localTranslation";
import { MotionConfig } from "framer-motion";
import { About } from "@/sections/About";
import { Expertise } from "@/sections/Expertise";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Journey";
import { EducationDevelopment } from "@/sections/EducationDevelopment";
import { Services } from "@/sections/Services";
import { Contact } from "@/sections/Contact";
import { projects } from "@/data/projects";

function TranslationReady({ selector, children }: { selector: string; children: ReactNode }) {
  useEffect(() => markTranslatedRegionReady(selector), [selector]);
  return children;
}

export default function Sections() {
  useEffect(() => {
    document.dispatchEvent(new Event("portfolio:mounted"));
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      {/* Independent SSR boundaries let React hydrate each section on demand. */}
      <Suspense fallback={null}>
        <TranslationReady selector="#about"><About /></TranslationReady>
      </Suspense>
      <Suspense fallback={null}>
        <TranslationReady selector="#expertise"><Expertise /></TranslationReady>
      </Suspense>
      <Suspense fallback={null}>
        <TranslationReady selector="#experience"><Experience /></TranslationReady>
      </Suspense>
      <Suspense fallback={null}>
        <TranslationReady selector="#education"><EducationDevelopment /></TranslationReady>
      </Suspense>
      <Suspense fallback={null}>
        <TranslationReady selector="#work"><Projects projects={projects} /></TranslationReady>
      </Suspense>
      <Suspense fallback={null}>
        <TranslationReady selector="#services"><Services /></TranslationReady>
      </Suspense>
      <Suspense fallback={null}>
        <TranslationReady selector="#contact"><Contact /></TranslationReady>
      </Suspense>
    </MotionConfig>
  );
}
