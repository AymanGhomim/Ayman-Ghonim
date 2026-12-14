import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { academicEducation, certificateById, educationCertificates, professionalTraining } from "../src/data/education.ts";

const publicRoot = fileURLToPath(new URL("../public/", import.meta.url));

test("education records preserve the academic degree and localized institution", () => {
  assert.equal(academicEducation.institution.en, "Tanta University");
  assert.equal(academicEducation.institution.ar, "جامعة طنطا");
  assert.equal(academicEducation.period.en, "2022 — 2026");
  assert.ok(academicEducation.faculty.en && academicEducation.faculty.ar);
});

test("professional training and source certificates are consolidated without invented credentials", () => {
  assert.equal(professionalTraining.length, 8);
  assert.equal(educationCertificates.length, 8);
  assert.equal(new Set(educationCertificates.map(({ id }) => id)).size, 8);
  for (const certificate of educationCertificates) {
    assert.ok(certificate.assets.length > 0, certificate.id);
    assert.equal(certificate.verificationUrl, undefined);
    for (const asset of certificate.assets) {
      assert.ok(existsSync(join(publicRoot, asset.src.replace(/^\//, ""))), `source file: ${asset.src}`);
      assert.ok(existsSync(join(publicRoot, asset.thumbnail.replace(/^\//, ""))), `preview file: ${asset.thumbnail}`);
      assert.ok(asset.width > 0 && asset.height > 0);
    }
  }
  for (const training of professionalTraining) {
    assert.ok(training.title.en && training.title.ar, `${training.id} is localized`);
    for (const id of training.certificateIds) assert.equal(certificateById.has(id), true, `${training.id} → ${id}`);
  }
  assert.equal(professionalTraining.find(({ id }) => id === "depi").certificateIds.length, 2);
  const fullStack = professionalTraining.find(({ id }) => id === "see-academy-fullstack");
  assert.deepEqual(fullStack.certificateIds, ["see-react-frontend", "see-nodejs-backend"]);
  assert.match(fullStack.title.en, /Full-Stack/);
  assert.ok(fullStack.technologies.includes("React JS") && fullStack.technologies.includes("Node.js"));
  assert.deepEqual(professionalTraining.filter(({ certificateIds }) => certificateIds.length === 0).map(({ id }) => id), ["elzero", "engineers-syndicate"]);
});

test("legacy certificate and process anchors remain compatible after section consolidation", () => {
  const educationSource = readFileSync(new URL("../src/sections/EducationDevelopment.tsx", import.meta.url), "utf8");
  const servicesSource = readFileSync(new URL("../src/sections/Services.tsx", import.meta.url), "utf8");
  const sectionsSource = readFileSync(new URL("../src/Sections.tsx", import.meta.url), "utf8");
  assert.match(educationSource, /id="certificates"/);
  assert.match(servicesSource, /id="process"/);
  assert.doesNotMatch(sectionsSource, /<Process\s*\/>|<Certificates\s*\/>/);
});
