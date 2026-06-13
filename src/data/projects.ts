export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line hook shown on the card and as the case-study sub-title. */
  tagline: string;
  role: string;
  tags: string[];
  stack: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: "easy-gym",
    title: "Easy Gym",
    tagline:
      "A full-stack fitness product built solo, end-to-end — Android app, Spring Boot API, and marketing site.",
    role: "Solo — product, backend, mobile, and infra",
    tags: ["Full-stack", "Backend", "Mobile"],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Java 25",
      "Spring Boot 4",
      "PostgreSQL",
      "Docker",
      "Astro"
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=br.com.easygym.app",
        primary: true
      },
      { label: "easygym.fitness", href: "https://easygym.fitness" }
    ]
  },
  {
    slug: "junit4to5-translator",
    title: "JUnit 4 → 5 Translator",
    tagline:
      "A source-to-source translator that automatically migrates JUnit 4 test suites to JUnit 5 using compiler techniques — an ANTLR grammar for Java that parses and rewrites tests.",
    role: "Author · open-source",
    tags: ["Backend", "Compilers"],
    stack: ["Java", "ANTLR", "Compiler design", "AST rewriting"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/mauricio-ms/junit4to5-translator",
        primary: true
      }
    ]
  },
  {
    slug: "confianca",
    title: "Confiança Escritório Contábil",
    tagline:
      "An end-to-end client platform for an accounting office — mobile app, backend, and infrastructure — with real-time messaging and document access, shipped to both app stores.",
    role: "Solo — mobile, backend, and infra",
    tags: ["Mobile", "Full-stack", "Backend"],
    stack: [
      "React Native",
      "Firebase Cloud Messaging",
      "STOMP / WebSockets",
      "Java",
      "Spring"
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/pt/app/confian%C3%A7a-escrit%C3%B3rio-cont%C3%A1bil/id1550448437",
        primary: true
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.confianca.app"
      }
    ]
  },
  {
    slug: "motor-imagery",
    title: "Motor Imagery Recognition (EEG)",
    tagline:
      "Bachelor's thesis: a CNN-1D architecture for subject-independent motor-imagery classification from EEG signals, aimed at Brain-Computer Interfaces for assistive technologies.",
    role: "Researcher · author",
    tags: ["Machine Learning", "Research"],
    stack: ["Python", "TensorFlow / Keras", "CNN", "EEG / BCI", "NumPy"],
    links: [
      {
        label: "motor-imagery ★19",
        href: "https://github.com/mauricio-ms/motor-imagery",
        primary: true
      },
      {
        label: "motor-imagery-deep-learning ★12",
        href: "https://github.com/mauricio-ms/motor-imagery-deep-learning"
      },
      {
        label: "Thesis (UCS repository)",
        href: "https://repositorio.ucs.br/items/b51021c7-feb3-48c2-841b-ec1254bd3976"
      }
    ]
  }
];

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(`Unknown project slug: ${slug}`);
  }
  return project;
}
