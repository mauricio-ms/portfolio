# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal portfolio site for Maurício Mussatto Scopel (Senior Backend Engineer). Static **Astro 5 + TypeScript** site, **vanilla CSS** (no UI framework), deployed to **GitHub Pages** on the custom domain **`https://mauricioms.dev`** (the `mauricio-ms.github.io` user site serves a separate blog on `vidaem8bits.com`). Conventions mirror the sibling project at `~/development/projects/easy-gym/site`.

## Commands

```bash
npm install
npm run dev       # dev server → http://localhost:4321/
npm run build     # astro check (type-check) THEN astro build → dist/
npm run check     # type-check only (astro check)
npm run preview   # serve the built dist/ exactly as production (verifies base path)
```

There is **no test framework** configured. `astro check` is the gate — `npm run build` fails on any type error, so keep it clean.

## Links & assets: use `withBase()`

The site serves from the **domain root** (custom domain), so `astro.config.mjs` has no `base` (defaults to `/`).

- Internal links and `public/` asset references still go through **`withBase()`** (exported from `src/config/site.ts`). It currently just normalizes to a root-absolute path (e.g. `withBase("/resume.pdf")` → `/resume.pdf`), so it's effectively a no-op — but keep using it so the site stays portable if it ever moves back under a sub-path (`base`).
- Examples: `withBase("/resume.pdf")`, `withBase("/projects/easy-gym/login.png")`, `withBase("/#work")`.
- Verify with `npm run build && npm run preview`.

## Architecture

**Content is data-driven — edit data, not markup, for content changes.**

- `src/config/site.ts` — site-wide metadata (name, role, email, social handles, resume URL) + the `withBase()` helper. Single source of identity.
- `src/data/*.ts` — typed content consumed by pages:
  - `experience.ts` (`Job[]`), `skills.ts` (`SkillGroup[]`), `repos.ts` (curated `Repo[]` + a `writing` callout).
  - `projects.ts` (`Project[]`) is the **shared source of truth** for both the landing project grid and every case-study header. Look up a project with `getProject(slug)`.

**Pages.**
- `src/pages/index.astro` — the whole landing page (hero, about, skills, experience timeline, work grid, more-on-github, contact) as sectioned markup driven by the data files.
- `src/pages/projects/<slug>.astro` — one file per case study. Each calls `getProject("<slug>")`, wraps content in `CaseStudyLayout`, and writes its long-form prose **inline** (deliberately no MDX / content collections). The `<slug>` must match a `Project.slug` in `projects.ts`, and its assets live in `public/projects/<slug>/`.

**Layouts & components.**
- `src/layouts/BaseLayout.astro` — `<head>`/SEO/OG (canonical + OG image built from `Astro.site`), `Header`, `Footer`, skip-link. All pages render through it.
- `src/layouts/CaseStudyLayout.astro` — case-study hero (title, tags, stack chips, links from `Project.links`) + a `.prose` slot for the body.
- Components are small and presentational (`ProjectCard`, `ExperienceItem`, `RepoCard`, `TerminalBlock`, `PhoneScreenshot`, `Figure`, `CodeBlock`, `LinkButton`). They take typed props imported from `src/data/*`.

**Styling.**
- Design system (terminal / dev-dark: monospace headings, faint grid background, green accent) lives in `src/styles/global.css` as CSS custom properties + shared primitives (`.btn`, `.chip`, `.panel`, `.prose`, `.section`, `.shell`, `.eyebrow`).
- Component-specific styling goes in **scoped `<style>` blocks** inside each `.astro` component, reusing the global tokens. Vanilla CSS only — do not add Tailwind or a UI framework.
- `@/*` is aliased to `src/*` (see `tsconfig.json`).

## Deployment

Push to `master` triggers `.github/workflows/deploy.yml` (`withastro/action` build → `actions/deploy-pages`). Pages is enabled with Source = GitHub Actions. The custom domain is set by `public/CNAME` (`mauricioms.dev`); DNS lives at the registrar (apex A/AAAA → GitHub IPs). `@astrojs/sitemap` generates `sitemap-index.xml` at build time.

## Assets

Project images live under `public/projects/<slug>/`. Confiança currently ships only the app icon + store links — real in-app screenshots are a known pending addition there.
