export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Java", "Kotlin", "Python", "TypeScript", "Go", "SQL"]
  },
  {
    label: "Backend & frameworks",
    items: [
      "Spring Boot",
      "Spring Modulith",
      "Microservices",
      "GraphQL",
      "RESTful APIs",
      "JDBI",
      "Spring Batch",
      "JUnit 5",
      "Mockito"
    ]
  },
  {
    label: "Cloud & infra",
    items: [
      "AWS",
      "CloudFormation",
      "DynamoDB",
      "SQS / SNS",
      "S3 / RDS",
      "Secrets Manager",
      "Docker",
      "GitHub Actions"
    ]
  },
  {
    label: "Data & search",
    items: ["PostgreSQL", "DynamoDB", "Algolia", "TypeSense", "Valkey / Redis"]
  },
  {
    label: "Also ships",
    items: [
      "Jetpack Compose (Android)",
      "React Native",
      "React",
      "Astro",
      "TensorFlow / Keras"
    ]
  }
];
