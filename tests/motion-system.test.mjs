import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const motion = readFileSync(new URL("../src/motion.css", import.meta.url), "utf8");
const observer = readFileSync(new URL("../src/hooks/useSectionMotion.ts", import.meta.url), "utf8");
const education = readFileSync(new URL("../src/sections/EducationDevelopment.tsx", import.meta.url), "utf8");
const services = readFileSync(new URL("../src/sections/Services.tsx", import.meta.url), "utf8");
const contact = readFileSync(new URL("../src/sections/Contact.tsx", import.meta.url), "utf8");
const cards = readFileSync(new URL("../src/components/projects/ProjectGalleryCard.tsx", import.meta.url), "utf8");
const magnetic = readFileSync(new URL("../src/components/animation/Magnetic.tsx", import.meta.url), "utf8");

test("section motion keeps server rendered content visible and disconnects observers", () => {
  assert.match(observer, /IntersectionObserver/);
  assert.match(observer, /observer\.disconnect\(\)/);
  assert.match(observer, /visibilitychange/);
  assert.doesNotMatch(motion, /visibility:\s*hidden|display:\s*none/);
  assert.match(motion, /prefers-reduced-motion:\s*reduce/);
});

test("education, services, and contact use the shared viewport lifecycle", () => {
  for (const source of [education, services, contact]) {
    assert.match(source, /useSectionMotion\(/);
    assert.match(source, /ref=\{sectionRef\}/);
  }
  assert.match(motion, /\.motion-active/);
});

test("project detail navigation uses browser native view transitions", () => {
  assert.match(cards, /<Link viewTransition className="project-gallery-art"/);
  assert.match(motion, /::view-transition-new\(root\)/);
  assert.match(motion, /prefers-reduced-motion:\s*reduce/);
});

test("magnetic CTA movement is RAF scheduled, mouse-only, and capped at four pixels", () => {
  assert.match(magnetic, /e\.pointerType !== "mouse"/);
  assert.match(magnetic, /requestAnimationFrame/);
  assert.match(magnetic, /cancelAnimationFrame/);
  assert.match(magnetic, /distance > 4/);
  assert.match(magnetic, /contentRef/);
});
