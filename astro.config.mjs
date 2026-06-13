import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Served from GitHub Pages at https://mauricio-ms.github.io/portfolio
export default defineConfig({
  site: "https://mauricio-ms.github.io",
  base: "/portfolio",
  output: "static",
  integrations: [sitemap()]
});
