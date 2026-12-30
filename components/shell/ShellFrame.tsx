import type { ReactNode } from "react";
import { portfolio } from "@/config/portfolio.config";
import { theme } from "@/config/theme.config";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { Reveal } from "@/components/shell/Reveal";
import { CreditsModal } from "@/components/shell/CreditsModal";
import { CommandPalette, type PaletteEntry } from "@/components/shell/CommandPalette";
import { readAttribution } from "@/lib/core/attribution";
import { getPosts } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { navItems } from "@/lib/site";

export function ShellFrame({ children }: { children: ReactNode }) {
  const credit = readAttribution();
  const posts = getPosts();
  const items = navItems(posts.length > 0);
  const { identity, features } = portfolio;

  const entries: PaletteEntry[] = [
    { group: "Page", label: "Home", href: "/" },
    ...items.map((item) => ({ group: "Page", label: item.label, href: item.href })),
    ...(features.enableUses && portfolio.uses.length ? [{ group: "Page", label: "Uses", href: "/uses" }] : []),
    { group: "Page", label: "Contact", href: "/contact" },
    ...getProjects()
      .filter((project) => project.hasCaseStudy)
      .map((project) => ({ group: "Case study", label: project.title, href: `/work/${project.slug}` })),
    ...posts.map((post) => ({ group: "Article", label: post.title, href: `/writing/${post.slug}` })),
    { group: "Action", label: "Copy Email", action: "copy" },
    ...(theme.allowSwitching ? [{ group: "Action", label: "Toggle Dark / Light Theme", action: "theme" } as const] : []),
    ...(features.enableResumePrint ? [{ group: "Action", label: "Print Resume PDF", action: "print" } as const] : []),
    { group: "Action", label: "Template Credits & Source", action: "credits" },
  ];

  return (
    <>
      <a href="#main" className="btn btn-accent fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Header items={items} name={identity.name} monogram={identity.monogram} allowTheme={theme.allowSwitching} />
      <main id="main">{children}</main>
      <Footer items={items} />
      <CommandPalette entries={entries} email={identity.email} />
      <CreditsModal credit={credit} />
      <Reveal />
    </>
  );
}
