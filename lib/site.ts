import { portfolio } from "@/config/portfolio.config";
import { seo } from "@/config/seo.config";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  return path.startsWith("/") ? `${basePath}${path}` : path;
}

export function absoluteUrl(path: string): string {
  return `${seo.siteUrl.replace(/\/$/, "")}${basePath}${path}`;
}

export interface NavItem {
  href: string;
  label: string;
}

export function navItems(hasPosts: boolean): NavItem[] {
  const { features, lab, projects, experience } = portfolio;
  return [
    projects.length ? { href: "/work", label: "Work" } : null,
    features.enableLab && lab.length ? { href: "/lab", label: "Lab" } : null,
    features.enableWriting && hasPosts ? { href: "/writing", label: "Writing" } : null,
    { href: "/about", label: "About" },
    experience.length || features.enableResumePrint ? { href: "/resume", label: "Resume" } : null,
  ].filter((item): item is NavItem => item !== null);
}
