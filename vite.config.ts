import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { createServer } from "vite";

// https://vite.dev/config/
export default defineConfig({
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
