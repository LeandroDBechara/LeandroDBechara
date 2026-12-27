export type ProjectCategory = "data" | "web" | "mobile" | "game" | "backend" | "frontend" | "full-stack";

export type Project = {
  slug: string;
  title: string;
  titleEs: string;
  year: number;
  category: ProjectCategory;
  thumbnail: string;
  gallery: string[];
  technologies: string[];
  github: string;
  live?: string;
  apk?: string;
  summary: string;
  summaryEs: string;
  problem: string;
  problemEs: string;
  solution: string;
  solutionEs: string;
  challenges: string[];
  challengesEs: string[];
  features: string[];
  featuresEs: string[];
  architecture: string;
  architectureEs: string;
  /** Slugs of the child projects when this project is an ecosystem. */
  parts?: string[];
  /** Slug of the ecosystem this project belongs to. */
  parent?: string;
};

export type Experience = {
  id: string;
  role: string;
  roleEs: string;
  company: string;
  /** Only when the company name itself needs translating. */
  companyEs?: string;
  location: string;
  workType?: string;
  workTypeEs?: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM" */
  end: string;
  /** Most relevant entry for the data profile: accent timeline marker. */
  featured?: boolean;
  highlights: string[];
  highlightsEs: string[];
};
