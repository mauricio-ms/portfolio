/**
 * Single source of site-wide metadata + a base-path helper.
 *
 * The site is served from a GitHub Pages sub-path (/portfolio), so every
 * internal link and public asset reference must go through `withBase()`.
 */

const RAW_BASE = import.meta.env.BASE_URL; // e.g. "/portfolio/" or "/"

/** Prefix an absolute-from-root path with the configured base path. */
export function withBase(path: string): string {
  const base = RAW_BASE.endsWith("/") ? RAW_BASE.slice(0, -1) : RAW_BASE;
  const rest = path.startsWith("/") ? path : `/${path}`;
  return `${base}${rest}` || "/";
}

export const siteConfig = {
  name: "Maurício Mussatto Scopel",
  shortName: "Maurício Scopel",
  initials: "MS",
  role: "Senior Backend Engineer",
  tagline: "Java · Spring Boot · AWS · 10+ years shipping scalable systems",
  location: "Caxias do Sul, Brazil · Remote",
  siteUrl: "https://mauricio-ms.github.io/portfolio",
  description:
    "Maurício Mussatto Scopel — Senior Backend Engineer (10+ yrs). Java, Spring Boot, AWS, event-driven microservices. End-to-end products: backend, mobile, and ML.",
  ogImage: "/og.png",
  email: "ms.mauricio93@gmail.com",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/mauricio-ms",
    githubHandle: "mauricio-ms",
    linkedin: "https://linkedin.com/in/mauriciolk",
    linkedinHandle: "in/mauriciolk"
  }
} as const;
