import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Served from the custom domain root via GitHub Pages (CNAME: mauricioms.dev)
export default defineConfig({
  site: "https://mauricioms.dev",
  output: "static",
  integrations: [sitemap()]
});
