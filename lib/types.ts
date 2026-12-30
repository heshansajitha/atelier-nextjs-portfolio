export type ContactMode = "mailto" | "web3forms" | "formspree";

export interface PortfolioConfig {
  identity: {
    name: string;
    monogram: string;
    title: string;
    heroWord: string;
    tagline: string;
    summary: string;
    city: string;
    timezone: string;
    availability: { open: boolean; label: string };
    avatar: string;
    heroImage: string;
    resumeUrl: string;
    email: string;
    githubUsername: string;
    currentFocus: string[];
  };
  social: {
    github: string;
    linkedin: string;
    x: string;
    mastodon: string;
    youtube: string;
    bluesky: string;
  };
  features: {
    enableWriting: boolean;
    enableLab: boolean;
    enableUses: boolean;
    enableResumePrint: boolean;
  };
  experience: {
    role: string;
    company: string;
    location: string;
    start: string;
    end: string;
    summary: string;
    highlights: string[];
  }[];
  education: { degree: string; school: string; start: string; end: string; note: string }[];
  principles: { title: string; body: string }[];
  skills: { group: string; items: string[] }[];
  systemMetrics: { value: string; label: string; detail: string }[];
  uses: { group: string; items: { name: string; note: string }[] }[];
  projects: ProjectInput[];
  lab: {
    name: string;
    description: string;
    language: string;
    kind: "Library" | "CLI" | "Experiment";
    repoUrl: string;
    demoUrl: string;
    stars: number;
    forks: number;
  }[];
  endorsements: { quote: string; name: string; role: string }[];
  contact: { mode: ContactMode; web3formsKey: string; formspreeId: string };
}

export interface ProjectInput {
  slug: string;
  url: string;
  year: string;
  fallbackImage: string;
  customTitle?: string;
  customSummary?: string;
  impactMetric?: string;
  stack?: string[];
  repoUrl?: string;
  featured?: boolean;
}

export interface ExtractedProject {
  slug: string;
  url: string;
  title: string;
  description: string;
  image: string;
  favicon: string;
  ok: boolean;
}

export interface Project {
  slug: string;
  url: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  favicon: string;
  metric: string;
  stack: string[];
  repoUrl: string;
  featured: boolean;
  hasCaseStudy: boolean;
}

export type Corners = "sharp" | "soft" | "round";

export interface ThemePreset {
  deck: string;
  deckDeep: string;
  deckInk: string;
  accent: string;
  gold: string;
  volt: string;
  core: string;
}

export interface ThemeConfig {
  preset: string;
  defaultMode: "dark" | "light";
  allowSwitching: boolean;
  corners: Corners;
  presets: Record<string, ThemePreset>;
}

export interface SeoConfig {
  siteUrl: string;
  titleTemplate: string;
  description: string;
  xHandle: string;
  locale: string;
  llms: { enabled: boolean; intro: string };
  schema: { enabled: boolean; knowsAbout: string[] };
}
