# Portfolio — Maurício Mussatto Scopel

Personal portfolio of [Maurício Mussatto Scopel](https://linkedin.com/in/mauriciolk), Senior Backend Engineer (Java · Spring Boot · AWS).

🔗 **Live:** https://mauricio-ms.github.io/portfolio

A fast, static site with a terminal / dev-dark aesthetic. A scannable landing page (about, skills, experience timeline, projects) plus a dedicated case-study page for each flagship project:

- **Easy Gym** — a full-stack fitness product built solo (Jetpack Compose app + Spring Boot 4 API + marketing site + admin dashboard)
- **JUnit 4 → 5 Translator** — an ANTLR-based source-to-source test migrator
- **Confiança Escritório Contábil** — an end-to-end client app published on both stores
- **Motor Imagery (EEG)** — a CNN-1D deep-learning thesis for Brain-Computer Interfaces

## Tech

- [Astro 5](https://astro.build) (static output) + TypeScript
- Vanilla CSS — design tokens + scoped component styles, no UI framework
- Deployed to GitHub Pages via GitHub Actions

## Development

```bash
npm install
npm run dev       # http://localhost:4321/portfolio/  (served under the /portfolio base path)
npm run build     # type-check (astro check) + build to dist/
npm run preview   # serve the production build locally
```

## Project structure

```
src/
  config/site.ts       Site metadata + withBase() base-path helper
  data/                Typed content: experience, skills, projects, repos
  layouts/             BaseLayout, CaseStudyLayout
  components/           Presentational components
  pages/
    index.astro        Landing page
    projects/*.astro   One case study per project
  styles/global.css    Terminal/dev-dark design system
public/                Static assets (resume, images, og, favicon)
```

Content is data-driven: most edits happen in `src/data/*.ts` and `src/config/site.ts` rather than in markup.

## Deployment

Pushing to `master` builds and deploys via `.github/workflows/deploy.yml`. The site is served from the `/portfolio` base path, so internal links and assets are resolved through the `withBase()` helper.

## License

Source code is available for reference. Content, copy, and images are © Maurício Mussatto Scopel.
