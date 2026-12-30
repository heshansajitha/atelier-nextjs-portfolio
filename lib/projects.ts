import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { portfolio } from "@/config/portfolio.config";
import { getCaseStudy } from "@/lib/content";
import type { ExtractedProject, Project } from "@/lib/types";

function readGenerated<T>(file: string, fallback: T): T {
  const full = path.join(process.cwd(), "generated", file);
  if (!existsSync(full)) return fallback;
  try {
    return JSON.parse(readFileSync(full, "utf8")) as T;
  } catch {
    return fallback;
  }
}

export function getProjects(): Project[] {
  const extracted = readGenerated<ExtractedProject[]>("projects.json", []);
  return portfolio.projects.map((input) => {
    const found = extracted.find((entry) => entry.slug === input.slug);
    return {
      slug: input.slug,
      url: input.url,
      year: input.year,
      title: input.customTitle || found?.title || new URL(input.url).hostname,
      summary: input.customSummary || found?.description || "",
      image: found?.image || input.fallbackImage,
      favicon: found?.favicon || "",
      metric: input.impactMetric ?? "",
      stack: input.stack ?? [],
      repoUrl: input.repoUrl ?? "",
      featured: input.featured ?? false,
      hasCaseStudy: getCaseStudy(input.slug).length > 0,
    };
  });
}

export function getLab() {
  const stats = readGenerated<Record<string, { stars: number; forks: number }>>("github.json", {});
  return portfolio.lab.map((item) => ({ ...item, ...stats[item.name] }));
}
