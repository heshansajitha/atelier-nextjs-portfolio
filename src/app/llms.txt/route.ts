import { portfolio } from "@/config/portfolio.config";
import { seo } from "@/config/seo.config";
import { getPosts } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const { identity, skills, social } = portfolio;
  const text = seo.llms.enabled
    ? [
        `# ${identity.name}`,
        `> ${identity.title}. ${identity.summary}`,
        seo.llms.intro,
        "## Core stack",
        ...skills.map((group) => `- ${group.group}: ${group.items.join(", ")}`),
        "## Case studies",
        ...getProjects().map((p) => `- [${p.title}](${p.hasCaseStudy ? absoluteUrl(`/work/${p.slug}`) : p.url}): ${p.summary} ${p.metric}`),
        "## Writing",
        ...getPosts().map((p) => `- [${p.title}](${absoluteUrl(`/writing/${p.slug}`)}): ${p.summary}`),
        "## Contact",
        `- Email: ${identity.email}`,
        ...Object.entries(social).filter(([, url]) => url).map(([name, url]) => `- ${name}: ${url}`),
      ].join("\n")
    : "Disabled";
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
