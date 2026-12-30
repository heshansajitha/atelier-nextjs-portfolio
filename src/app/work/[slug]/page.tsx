import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lightbox } from "@/components/work/Lightbox";
import { Prose } from "@/components/blog/Prose";
import { getCaseStudy, renderMarkdown } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { asset } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getProjects()
    .filter((project) => project.hasCaseStudy)
    .map((project) => ({ slug: project.slug }));
  return slugs.length ? slugs : [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((entry) => entry.slug === slug);
  return project ? { title: project.title, description: project.summary, alternates: { canonical: `/work/${slug}` } } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjects().find((entry) => entry.slug === slug);
  if (!project?.hasCaseStudy) notFound();
  const { html } = await renderMarkdown(getCaseStudy(slug));
  return (
    <>
      <header className="deck">
        <div className="wrap section !pb-12">
          <p className="eyebrow m-0 mb-4">
            <Link href="/work">Work</Link> / {project.year}
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <h1 className="title-xl">{project.title}.</h1>
            <div className="bars min-w-20 flex-1" aria-hidden="true" />
          </div>
          <p className="mt-4 max-w-2xl text-lg">{project.summary}</p>
          {project.metric && <p className="text-lg font-bold"><span className="mark">{project.metric}</span></p>}
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {project.stack.map((item) => (
              <li key={item} className="mono border-b-2 border-[var(--accent)] pb-0.5 text-xs">{item}</li>
            ))}
          </ul>
        </div>
      </header>
      <div className="wrap section min0 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <Prose html={html} />
        <aside className="grid content-start gap-6 lg:sticky lg:top-20 lg:self-start">
          <Lightbox src={asset(project.image)} alt={`${project.title} overview`} />
          <Lightbox src={asset("/images/latency.jpg")} alt="Latency benchmark, sample data" />
        </aside>
      </div>
    </>
  );
}
