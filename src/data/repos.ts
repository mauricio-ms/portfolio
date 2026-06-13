export interface Repo {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
}

/** A curated slice of github.com/mauricio-ms — the rest of the long tail. */
export const repos: Repo[] = [
  {
    name: "rinha-compilers",
    description: "Compiler / interpreter built for the Rinha de Compiladores challenge.",
    language: "Java",
    stars: 2,
    url: "https://github.com/mauricio-ms/rinha-compilers"
  },
  {
    name: "generator-data-table-report",
    description: "Library to create simple tabular reports with minimal setup.",
    language: "Java",
    stars: 2,
    url: "https://github.com/mauricio-ms/generator-data-table-report"
  },
  {
    name: "xcerebro",
    description: "Collects EEG data, analyzes it, and decodes motor-imagery classes in real time.",
    language: "JavaScript",
    stars: 1,
    url: "https://github.com/mauricio-ms/xcerebro"
  },
  {
    name: "gitlab-cli",
    description: "CLI for advanced search and tasks across your GitLab repositories.",
    language: "JavaScript",
    stars: 1,
    url: "https://github.com/mauricio-ms/gitlab-cli"
  },
  {
    name: "aws.el",
    description: "An interactive AWS environment for Emacs.",
    language: "Emacs Lisp",
    stars: 1,
    url: "https://github.com/mauricio-ms/aws.el"
  },
  {
    name: "algorithms",
    description: "C implementations of algorithms from Cormen's Introduction to Algorithms.",
    language: "C",
    stars: 1,
    url: "https://github.com/mauricio-ms/algorithms"
  }
];

/** Writing & teaching — shown as its own callout, not a repo card. */
export const writing = {
  name: "Vida em 8 Bits",
  description:
    "A YouTube channel and blog (in Portuguese) on Computer Science fundamentals, studies, and personal projects.",
  youtube: "https://www.youtube.com/@vidaem8bits",
  blog: "https://vidaem8bits.com/"
} as const;
