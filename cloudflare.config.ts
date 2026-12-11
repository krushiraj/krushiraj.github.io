import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    // Must match the Worker that Workers Builds is connected to.
    name: "krushiraj-github-io",
    compatibilityDate: "2026-12-11",
    assets: {
      notFoundHandling: "404-page",
    },
    domains: ["krushi.dev"],
    // Defaults to off once a custom domain is set; branch previews need it.
    previewUrls: true,
  },
});
