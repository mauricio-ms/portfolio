import { defineConfig } from "astro/config";

// Served from GitHub Pages at https://mauricio-ms.github.io/portfolio
export default defineConfig({
  site: "https://mauricio-ms.github.io",
  base: "/portfolio",
  output: "static"
});
