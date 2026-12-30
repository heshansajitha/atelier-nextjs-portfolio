import { portfolio } from "@/config/portfolio.config";
import { seo } from "@/config/seo.config";
import { getPosts } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getPosts()
    .map(
      (post) =>
        `<item><title>${escapeXml(post.title)}</title><link>${absoluteUrl(`/writing/${post.slug}`)}</link><guid>${absoluteUrl(`/writing/${post.slug}`)}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate><description>${escapeXml(post.summary)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(portfolio.identity.name)}</title><link>${absoluteUrl("/")}</link><description>${escapeXml(seo.description)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
