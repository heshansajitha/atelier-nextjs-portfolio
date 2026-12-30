import type { SeoConfig } from "../lib/types";

export const seo: SeoConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://your-handle.github.io",
  titleTemplate: "%s | Adrian Cole",
  description:
    "Portfolio and engineering case studies by a senior systems engineer working on distributed services, edge runtimes and developer tooling.",
  xHandle: "@your-handle",
  locale: "en_US",
  llms: {
    enabled: true,
    intro: "A plain Markdown dossier of this engineer's background, case studies and writing.",
  },
  schema: {
    enabled: true,
    knowsAbout: ["Distributed systems", "Edge computing", "PostgreSQL", "Observability", "TypeScript", "Rust"],
  },
};
