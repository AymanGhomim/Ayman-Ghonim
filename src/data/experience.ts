import type { ExperienceItem } from "@/types/portfolio";

/**
 * Work experience — add new entries here and the timeline updates.
 * Example:
 * {
 *   id: "pentak",
 *   company: "Penta-K",
 *   role: "Front-End Developer",
 *   period: "2026 — Present",
 *   description: "...",
 *   technologies: ["React", "TypeScript"],
 * }
 */
export const experience: ExperienceItem[] = [
  {
    id: "penta-k",
    company: "Penta-K",
    role: "Frontend Engineer",
    employmentType: "Full-time",
    location: "Kafr El Sheikh, Egypt",
    period: "Jun 2026 — Nov 2026",
    description:
      "Building responsive React interfaces and shaping UI/UX for digital products, while collaborating with design and back-end teams to connect API-driven features into clear, user-focused experiences.",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
    ],
  },
  {
    id: "frontend-developer",
    company: "Independent / Freelance",
    role: "Software Engineer (Freelance)",
    period: "2024 — Present",
    description:
      "Building and delivering software products independently, including web interfaces, REST API integrations, and server-side work where the project requires it.",
    technologies: ["React.js", "Next.js", "TypeScript", "Node.js", "Figma"],
  },
];
