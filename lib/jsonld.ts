import { portfolio } from "@/config/portfolio.config";
import { seo } from "@/config/seo.config";
import { absoluteUrl } from "@/lib/site";

const serialize = (value: object) => JSON.stringify(value).replace(/</g, "\\u003c");

export function personJsonLd(): string {
  if (!seo.schema.enabled) return "{}";
  return serialize({
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.identity.name,
    jobTitle: portfolio.identity.title,
    url: absoluteUrl("/"),
    image: absoluteUrl(portfolio.identity.avatar),
    knowsAbout: seo.schema.knowsAbout,
    sameAs: Object.values(portfolio.social).filter(Boolean),
  });
}

export function articleJsonLd(post: { slug: string; title: string; date: string; summary: string }): string {
  return serialize({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: portfolio.identity.name },
    url: absoluteUrl(`/writing/${post.slug}`),
  });
}
