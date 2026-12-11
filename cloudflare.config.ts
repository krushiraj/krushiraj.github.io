import { defineConfig } from "cf/config";

// The site is fully static. Gatsby and the Mini Terminal both build into
// portfolio/public, and that directory is uploaded as an assets-only Worker
// (`cf deploy ./portfolio/public`), so there is no Worker entrypoint.
export default defineConfig({
  worker: {
    // Must match the Worker that Workers Builds is connected to.
    name: "krushiraj-github-io",
    compatibilityDate: "2026-12-11",
    assets: {
      // Serve Gatsby's 404.html, with a 404 status, for unknown paths.
      notFoundHandling: "404-page",
    },
    domains: ["krushi.dev"],
    // With a custom domain the production workers.dev URL stays off, which
    // would also turn off preview URLs. Keep those for branch previews.
    previewUrls: true,
  },
});
