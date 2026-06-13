export interface Job {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export const experience: Job[] = [
  {
    company: "MoveUp",
    role: "Back End Software Developer",
    location: "Remote",
    period: "Feb 2025 — Present",
    current: true,
    bullets: [
      "Built most backend features for a sports-prediction platform from its early stages, growing it to ~15,000 users within a year of launch and enabling several in-platform sponsorship deals.",
      "Architected the end-to-end backend for a game-statistics platform in Java/Spring Boot on AWS — owning the full lifecycle from system design to infrastructure provisioning via CloudFormation — and integrated Stripe and Apple (iOS) payments.",
      "Designed a multi-layered auth stack: JWT login with refresh-token family rotation and reuse detection, email-verification gating, OpenID Connect for Google sign-in, and RBAC to gate premium features.",
      "Hardened the platform against abuse with two-tier per-user rate limiting (Bucket4J via Valkey), captcha on public endpoints, secrets in AWS Secrets Manager, and signature-verified third-party webhooks."
    ],
    stack: ["Java", "Spring Boot", "AWS", "CloudFormation", "Stripe", "Valkey", "OIDC"]
  },
  {
    company: "Encora",
    role: "Back End Software Developer",
    location: "Remote",
    period: "Apr 2024 — Feb 2025",
    bullets: [
      "Delivered features and resolved production issues in the data-integration module of a US hospitality platform, keeping data in sync across a PostgreSQL/AWS microservices architecture.",
      "Automated a legacy monolith's test-suite migration from JUnit 4 to JUnit 5 with an open-source source-to-source translator — applying compiler techniques (an ANTLR grammar for Java) to parse and rewrite tests — eliminating hundreds of hours of manual refactoring.",
      "Maintained and extended the integration layer between a legacy monolith and modern microservices using AWS SNS for event-driven messaging."
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "AWS SNS", "ANTLR"]
  },
  {
    company: "BeatStars",
    role: "Back End Software Developer",
    location: "Remote",
    period: "Aug 2021 — Jan 2024",
    bullets: [
      "Engineered multi-source query systems combining DynamoDB with search engines (Algolia, TypeSense) to power dynamic product discovery on a high-traffic music e-commerce platform.",
      "Designed a Merkle-tree reconciliation algorithm to cheaply detect sync drift between the DynamoDB source of truth and the Algolia index, pinpointing only obsolete records to avoid costly full re-syncs.",
      "Architected a GraphQL Backend-for-Frontend (BFF) layer that abstracted microservice complexity into a unified, consumer-friendly API.",
      "Orchestrated event-driven communication across services with AWS SQS/SNS and implemented webhooks via API Gateway for third-party integrations."
    ],
    stack: ["Java", "DynamoDB", "GraphQL", "Algolia", "AWS SQS/SNS", "API Gateway"]
  },
  {
    company: "CWI",
    role: "Back End Software Developer",
    location: "Remote",
    period: "Mar 2018 — Aug 2021",
    bullets: [
      "Optimized a Spring Batch credit-analysis pipeline for Riachuelo by tuning JVM parameters and refactoring processing logic to meet strict execution-time constraints.",
      "Extracted the shopping-cart module from a legacy monolith into a standalone microservice at Lojas Colombo, improving maintainability and enabling independent deployment."
    ],
    stack: ["Java", "Spring Boot", "Spring Batch"]
  },
  {
    company: "Keyworks",
    role: "Systems Analyst / Java Developer",
    location: "Caxias do Sul",
    period: "Sep 2013 — Mar 2018",
    bullets: [
      "Ran the full software-development lifecycle across diverse clients, progressing to Systems Analyst with mentoring responsibilities.",
      "Oracle Certified Associate and Professional, Java SE 7."
    ],
    stack: ["Java"]
  }
];
