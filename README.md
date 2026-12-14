# Ayman Ghonim — Personal Portfolio

Personal portfolio for **Ayman Ghonim, Software Engineer**. It presents selected software projects, experience, education and training, services, and contact options in English and Arabic, with RTL/LTR and light/dark theme support.

## Stack

- React 19, TypeScript, and Vite
- Tailwind CSS and project stylesheets
- Framer Motion and Lenis
- React Router
- Formspree for contact form delivery

## Local development

Requirements: Node.js and npm (use a current supported Node.js LTS release).

```bash
npm ci
npm run dev
```

The development server uses port 3000 by default.

## Quality checks

```bash
npm run lint
npm run test
npm run build
npm run preview
```

The build creates `dist/`, including prerendered homepage, project archive, and public case study documents plus `sitemap.xml`. `vercel.json` configures Vercel to build and serve this directory. Preview the production output with `npm run preview`.

## Content and assets

- `src/data/projects.ts` — public project records and case study content.
- `src/data/projectShowcase.ts` — featured projects and archive presentation metadata.
- `src/data/experience.ts` and `src/data/careerJourney.ts` — professional history.
- `src/data/education.ts` — education, combined SEE Academy training, and certificate references.
- `src/data/services.ts` and `src/data/serviceCatalog.ts` — service content.
- `src/data/personal.ts` and `src/data/social.ts` — public profile and contact configuration.
- `public/` — static artwork, fonts, project screenshots, CV, and certificate documents.

Project screenshots and certificate originals are authentic portfolio materials; preserve their attribution and context when updating content. The Formspree endpoint is public browser configuration, not a place to store secrets. No private API credentials should be added to Vite client variables.

## Routes

- `/` — portfolio sections.
- `/projects` — searchable, filterable archive.
- `/projects/:projectId` — prerendered project case study for each public project.

## Release notes

The local build and deployment configuration do not confirm that the public deployment has been updated. See [Phase 10 production readiness](docs/quality/phase-10-final-production-readiness.md) for measured checks, limitations, and the owner release checklist.

## License

This repository contains Ayman Ghonim's personal portfolio and project assets. Contact Ayman before reusing personal content, images, credentials, or case study material.
