import { useEffect } from "react";
import { markTranslatedRegionReady } from "./i18n/localTranslation";
import { MotionConfig } from "framer-motion";
import { About } from "@/sections/About";
import { Expertise } from "@/sections/Expertise";
import { Projects } from "@/sections/Projects";
import { Experience, Education } from "@/sections/Journey";
import { Services, Process } from "@/sections/Services";
import { Contact } from "@/sections/Contact";
import { Certificates } from "@/sections/Certificates";
import { projects } from "@/data/projects";

export default function Sections() {
  useEffect(() => {
    markTranslatedRegionReady("main>section:not(#top)");
    document.dispatchEvent(new Event("portfolio:mounted"));
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <About />
      <Expertise />
      <Projects projects={projects} />
      <Experience />
      <Education />
      <Certificates />
      <Services />
      <Process />
      <Contact />
    </MotionConfig>
  );
}
