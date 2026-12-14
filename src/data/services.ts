import type { ServiceItem } from "@/types/portfolio";

/**
 * Services — real capabilities across both disciplines.
 */
export const services: ServiceItem[] = [
  {
    id: "uiux-design",
    title: "Product UI/UX",
    description:
      "Clear, thoughtful interfaces designed around real user journeys and product goals.",
    details: ["User Flows", "UI Design", "Interactive Prototypes"],
    preview: "design",
  },
  {
    id: "react-development",
    title: "Frontend Development",
    description:
      "Production-ready web interfaces built to be responsive, scalable and easy to use.",
    details: ["React", "Reusable Components", "Responsive Frontend"],
    preview: "development",
  },
  {
    id: "design-to-code",
    title: "Design to Code",
    description:
      "Turning approved designs into accurate, responsive and polished frontend experiences.",
    details: ["Design Fidelity", "Responsive Implementation", "UI Consistency"],
    preview: "design-code",
  },
  {
    id: "api-integration",
    title: "Product Integration",
    description:
      "Connecting interfaces with REST APIs, application state and real backend data flows.",
    details: ["REST APIs", "State Management", "Frontend–Backend Flow"],
    preview: "integration",
  },
  {
    id: "frontend-refinement",
    title: "Frontend Refinement",
    description:
      "Improving performance, responsiveness, interface consistency and frontend stability.",
    details: ["Performance", "Responsive UI", "Maintenance"],
    preview: "refinement",
  },
];
