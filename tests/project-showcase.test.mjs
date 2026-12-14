import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { projects } from "../src/data/projects.ts";
import { translateLocalText } from "../src/i18n/localTranslation.ts";
import { serviceOfferings, engineeringPrinciples } from "../src/data/serviceCatalog.ts";
import {
  filterPublicProjects,
  getHomepageFeaturedProjects,
  getProjectPage,
  getProjectPageCount,
  getPublicProjects,
} from "../src/data/projectShowcase.ts";

const localize = (value) => value.toLocaleLowerCase();

test("homepage has four approved featured projects in the approved order", () => {
  const featured = getHomepageFeaturedProjects(projects);
  assert.deepEqual(featured.map(({ project }) => project.id), [
    "awsali",
    "call99",
    "genzo-education-platform",
    "royal-motors-3d",
  ]);
  assert.equal(featured.length, 4);
  assert.equal(new Set(featured.map(({ project }) => project.id)).size, 4);
});

test("public archive contains twenty projects and excludes private entries", () => {
  const visible = getPublicProjects(projects);
  assert.equal(visible.length, 20);
  assert.ok(visible.every((project) => project.visibility !== "private"));
});

test("archive pagination keeps nine projects on pages one and two, then two", () => {
  const visible = getPublicProjects(projects);
  assert.equal(getProjectPageCount(visible.length, 9), 3);
  assert.deepEqual([1, 2, 3].map((page) => getProjectPage(visible, page, 9).length), [9, 9, 2]);
});

test("search and category filters combine without exposing private projects", () => {
  const results = filterPublicProjects(projects, "mobile", "UniSmart", localize);
  assert.deepEqual(results.map((project) => project.id), ["unismart"]);
});

test("Arabic search normalization ignores diacritics", () => {
  const results = filterPublicProjects(projects, "all", "أوصَلِي", (value) => translateLocalText(value, "ar"));
  assert.ok(results.some((project) => project.id === "awsali"));
});

test("empty search results remain empty and never expose private projects", () => {
  const results = filterPublicProjects(projects, "all", "no-matching-project-6f42", localize);
  assert.deepEqual(results, []);
  assert.ok(results.every((project) => project.visibility !== "private"));
});

test("invalid low pagination values clamp to the first page", () => {
  const visible = getPublicProjects(projects);
  assert.deepEqual(getProjectPage(visible, 0, 9), visible.slice(0, 9));
  assert.deepEqual(getProjectPage(visible, -4, 9), visible.slice(0, 9));
  assert.equal(getProjectPageCount(0, 9), 1);
});

test("services expose six unique offerings in the approved order with localized content", () => {
  assert.deepEqual(serviceOfferings.map(({ id }) => id), [
    "web-development", "mobile-development", "backend-api", "product-design", "custom-software", "performance-optimization",
  ]);
  assert.equal(new Set(serviceOfferings.map(({ id }) => id)).size, 6);
  for (const service of serviceOfferings) {
    assert.ok(service.title.en && service.title.ar, `${service.id} localized title`);
    assert.ok(service.description.en && service.description.ar, `${service.id} localized description`);
    assert.ok(service.capabilities.en.length && service.capabilities.ar.length, `${service.id} localized details`);
    assert.ok(service.artwork.startsWith("/services/"), `${service.id} has artwork`);
    assert.ok(["flagship", "supporting", "wide"].includes(service.layout));
  }
});

test("engineering principles and service contact paths are represented", () => {
  assert.equal(engineeringPrinciples.length, 5);
  assert.ok(engineeringPrinciples.every(({ title }) => title.en && title.ar));
  const section = readFileSync(new URL("../src/sections/Services.tsx", import.meta.url), "utf8");
  assert.match(section, /href="#contact"/);
  assert.match(section, /<summary/);
  assert.match(section, /useSyncExternalStore/);
});
