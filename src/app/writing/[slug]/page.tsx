import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/blog/Prose";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { formatDate, getPosts, renderMarkdown } from "@/lib/content";
import { articleJsonLd } from "@/lib/jsonld";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getPosts().map((post) => ({ slug: post.slug }));
  return slugs.length ? slugs : [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((entry) => entry.slug === slug);
  return post ? { title: post.title, description: post.summary, alternates: { canonical: `/writing/${slug}` } } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getPosts();
  const position = posts.findIndex((entry) => entry.slug === slug);
  const post = posts[position];
  if (!post) notFound();
  const { html, headings } = await renderMarkdown(post.body);
  const next = posts[position - 1];
  const previous = posts[position + 1];
  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd(post) }} />
      <div className="wrap section min0 grid gap-12 lg:grid-cols-[minmax(0,68ch)_1fr]">
        <article className="min-w-0">
          <p className="eyebrow m-0 text-[var(--muted)]">
            <Link href="/writing" className="textlink">Writing</Link> / {post.category}
          </p>
          <h1 className="my-4 text-[clamp(2rem,5vw,3.4rem)] font-bold">{post.title}</h1>
          <div className="bars mb-4 max-w-40 !h-3" aria-hidden="true" />
          <p className="mono mt-0 mb-4 flex flex-wrap gap-x-5 text-xs text-[var(--muted)]">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.minutes} min read</span>
          </p>
          <ul className="m-0 mb-10 flex list-none flex-wrap gap-2 p-0">
            {post.tags.map((tag) => (
              <li key={tag} className="tag">{tag}</li>
            ))}
          </ul>
          <Prose html={html} />
          <nav className="min0 mt-14 grid gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-2" aria-label="More articles">
            {previous ? (
              <Link href={`/writing/${previous.slug}`} className="no-underline">
                <span className="eyebrow block text-[var(--muted)]">Previous</span>
                <span className="font-bold">{previous.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/writing/${next.slug}`} className="no-underline sm:text-right">
                <span className="eyebrow block text-[var(--muted)]">Next</span>
                <span className="font-bold">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>
        {headings.length > 0 && (
          <aside className="hidden lg:block">
            <nav className="sticky top-20 border-l-2 border-[var(--accent)] pl-4 text-sm" aria-label="Table of contents">
              <p className="eyebrow mt-0 text-[var(--muted)]">Contents</p>
              <ul className="m-0 grid list-none gap-2 p-0">
                {headings.map((heading) => (
                  <li key={heading.id} className={heading.depth === 3 ? "pl-3" : ""}>
                    <a href={`#${heading.id}`} className="text-[var(--muted)] no-underline hover:text-[var(--ink)]">{heading.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </>
  );
}
