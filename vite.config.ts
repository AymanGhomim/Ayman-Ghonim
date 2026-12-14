import path from "path";
import fs from "node:fs/promises";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { createServer } from "vite";

const PORTFOLIO_BUILD_YEAR = new Date().getFullYear();

// https://vite.dev/config/
export default defineConfig({
  define: { __PORTFOLIO_BUILD_YEAR__: JSON.stringify(PORTFOLIO_BUILD_YEAR) },
  base: "/",
  plugins: [
    react(),
    {
      name: "portfolio-html",
      apply: "build",
      async transformIndexHtml(html, ctx) {
        const server = await createServer({
          configFile: false,
          server: { middlewareMode: true, hmr: false, watch: null },
          appType: "custom",
          define: { __PORTFOLIO_BUILD_YEAR__: JSON.stringify(PORTFOLIO_BUILD_YEAR) },
          resolve: { alias: { "@": path.resolve(__dirname, "src") } },
          esbuild: { jsx: "automatic" },
          optimizeDeps: { noDiscovery: true },
        });
        try {
          const { render } = await server.ssrLoadModule("/src/prerender.tsx");
          // Inline the entry stylesheet to avoid a render-blocking round trip.
          const page = html.replace(
            /<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g,
            (tag, file) => {
              const asset = ctx.bundle?.[file];
              return asset?.type === "asset"
                ? "<style>" + asset.source + "</style>"
                : tag;
            },
          );
          return page.replace(
            '<div id="root"></div>',
            () => '<div id="root">' + render() + "</div>",
          );
        } finally {
          await server.close();
        }
      },
      async writeBundle(outputOptions, bundle) {
        const server = await createServer({
          configFile: false,
          server: { middlewareMode: true, hmr: false, watch: null },
          appType: "custom",
          define: { __PORTFOLIO_BUILD_YEAR__: JSON.stringify(PORTFOLIO_BUILD_YEAR) },
          resolve: { alias: { "@": path.resolve(__dirname, "src") } },
          esbuild: { jsx: "automatic" },
          optimizeDeps: { noDiscovery: true },
        });
        try {
          const { render } = await server.ssrLoadModule("/src/prerender.tsx");
          const { projects } = await server.ssrLoadModule("/src/data/projects.ts");
          const { getPublicProjects } = await server.ssrLoadModule("/src/data/projectShowcase.ts");
          const outDir = outputOptions.dir ?? path.resolve(__dirname, "dist");
          let archiveHtml = await fs.readFile(path.join(outDir, "index.html"), "utf8");
          const containerStart = archiveHtml.indexOf('<div id="root">') + '<div id="root">'.length;
          const containerEnd = archiveHtml.lastIndexOf("</div>");
          if (containerStart < '<div id="root">'.length || containerEnd < containerStart)
            this.error("Could not locate the prerendered application root for /projects.");
          archiveHtml = archiveHtml.slice(0, containerStart) + render("/projects", "archive") + archiveHtml.slice(containerEnd);
          archiveHtml = archiveHtml
            .replace(/<title>[^<]*<\/title>/, "<title>Projects — Ayman Ghonim | Software Engineer</title>")
            .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/>)/, "$1Explore Ayman Ghonim's portfolio of web applications, mobile apps, software engineering projects, and digital product design.$2")
            .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/>)/, "$1Projects — Ayman Ghonim | Software Engineer$2")
            .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/>)/, "$1Explore Ayman Ghonim's portfolio of web applications, mobile apps, software engineering projects, and digital product design.$2")
            .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/>)/, "$1Projects — Ayman Ghonim | Software Engineer$2")
            .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/>)/, "$1Explore Ayman Ghonim's portfolio of web applications, mobile apps, software engineering projects, and digital product design.$2")
            .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/>)/, "$1https://aymanghonim.vercel.app/projects$2")
            .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/>)/, "$1https://aymanghonim.vercel.app/projects$2");
          const archiveJs = Object.keys(bundle).find((file) => /assets\/ProjectsArchivePage-[^/]+\.js$/.test(file));
          const archiveCss = Object.keys(bundle).find((file) => /assets\/ProjectsArchivePage-[^/]+\.css$/.test(file));
          const preloads = [
            archiveJs ? `<link rel="modulepreload" crossorigin href="/${archiveJs}">` : "",
            archiveCss ? `<link rel="stylesheet" crossorigin href="/${archiveCss}">` : "",
          ].join("");
          archiveHtml = archiveHtml.replace("</head>", `${preloads}</head>`);
          const archiveDir = path.join(outDir, "projects");
          await fs.mkdir(archiveDir, { recursive: true });
          await fs.writeFile(path.join(archiveDir, "index.html"), archiveHtml);
          // Vite preview and several static hosts resolve `/projects` through a
          // root-level `projects.html` before trying the directory index. Keep
          // both entry points identical so extensionless archive navigation
          // hydrates the archive markup instead of falling back to the homepage.
          await fs.writeFile(path.join(outDir, "projects.html"), archiveHtml);
          const detailJs = Object.keys(bundle).find((file) => /assets\/ProjectDetail-[^/]+\.js$/.test(file));
          const detailCss = Object.keys(bundle).find((file) => /assets\/ProjectDetail-[^/]+\.css$/.test(file));
          const detailPreloads = [
            detailJs ? `<link rel="modulepreload" crossorigin href="/${detailJs}">` : "",
            detailCss ? `<link rel="stylesheet" crossorigin href="/${detailCss}">` : "",
          ].join("");
          const publicProjects = getPublicProjects(projects);
          for (const project of publicProjects) {
            const route = `/projects/${encodeURIComponent(project.id)}`;
            let detailHtml = await fs.readFile(path.join(outDir, "index.html"), "utf8");
            const rootOpen = '<div id="root">';
            const containerStart = detailHtml.indexOf(rootOpen) + rootOpen.length;
            const containerEnd = detailHtml.lastIndexOf("</div>");
            if (containerStart < rootOpen.length || containerEnd < containerStart)
              this.error(`Could not locate the prerendered application root for ${route}.`);
            detailHtml = detailHtml.slice(0, containerStart) + render(route, "detail") + detailHtml.slice(containerEnd);
            const title = `${project.title} — Project Case Study | Ayman Ghonim`;
            const description = project.summary ?? project.description ?? project.title;
            const escapeAttr = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
            detailHtml = detailHtml
              .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
              .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/>)/, `$1${escapeAttr(description)}$2`)
              .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/>)/, `$1${escapeAttr(title)}$2`)
              .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/>)/, `$1${escapeAttr(description)}$2`)
              .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/>)/, `$1${escapeAttr(title)}$2`)
              .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/>)/, `$1${escapeAttr(description)}$2`)
              .replace(/(<meta\s+property="og:image"\s+content=")[^"]*("\s*\/>)/, `$1https://aymanghonim.vercel.app${project.image}$2`)
              .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*("\s*\/>)/, `$1https://aymanghonim.vercel.app${project.image}$2`)
              .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/>)/, `$1https://aymanghonim.vercel.app${route}$2`)
              .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/>)/, `$1https://aymanghonim.vercel.app${route}$2`)
              .replace("</head>", `${detailPreloads}</head>`);
            const detailPath = path.join(outDir, "projects", project.id);
            await fs.mkdir(detailPath, { recursive: true });
            await fs.writeFile(path.join(detailPath, "index.html"), detailHtml);
            await fs.writeFile(path.join(outDir, "projects", `${project.id}.html`), detailHtml);
          }
          const urls = ["https://aymanghonim.vercel.app/", "https://aymanghonim.vercel.app/projects", ...publicProjects.map((project: { id: string }) => `https://aymanghonim.vercel.app/projects/${encodeURIComponent(project.id)}`)];
          const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`;
          await fs.writeFile(path.join(outDir, "sitemap.xml"), sitemap);
        } finally {
          await server.close();
        }
      },
    },
  ],
  server: {
    port: 3000,
    // Windows can report EBUSY for native watchers on binary assets in public/.
    // Polling keeps HMR reliable when images are added or updated.
    watch: {
      usePolling: true,
      interval: 1000,
      binaryInterval: 1000,
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replaceAll("\\", "/");
          if (!normalizedId.includes("/node_modules/")) return undefined;

          if (normalizedId.includes("/framer-motion/")) {
            return "animation-vendor";
          }
          if (normalizedId.includes("/lucide-react/")) return "icons-vendor";
          if (
            normalizedId.includes("/react/") ||
            normalizedId.includes("/react-dom/") ||
            normalizedId.includes("/react-router/")
          ) {
            return "react-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
