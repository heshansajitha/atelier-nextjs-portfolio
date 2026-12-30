import type { MetadataRoute } from "next";
import { portfolio } from "@/config/portfolio.config";
import { getPosts } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { absoluteUrl, navItems } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const paths = [
    "/",
    ...navItems(posts.length > 0).map((item) => item.href),
    "/contact",
    ...(portfolio.features.enableUses && portfolio.uses.length ? ["/uses"] : []),
    ...getProjects().filter((project) => project.hasCaseStudy).map((project) => `/work/${project.slug}`),
  ];
  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...posts.map((post) => ({ url: absoluteUrl(`/writing/${post.slug}`), lastModified: post.date })),
  ];
}
