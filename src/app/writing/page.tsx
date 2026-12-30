import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostRow } from "@/components/blog/PostRow";
import { PageHero } from "@/components/ui/PageHero";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Writing", alternates: { canonical: "/writing" } };

export default function WritingPage() {
  const posts = getPosts();
  if (!posts.length) notFound();
  const featured = posts.filter((post) => post.featured).slice(0, 2).map((post) => post.slug);
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];
  return (
    <>
      <PageHero page="03" kicker="Notes from running real systems" title="Writing" image="/images/datacenter.jpg" />
      <div className="wrap section">
        {years.map((year) => (
          <section key={year} className="min0 grid gap-x-10 gap-y-3 pb-12 lg:grid-cols-[9rem_1fr]">
            <h2 className="display m-0 text-5xl text-[var(--muted)] lg:sticky lg:top-20 lg:self-start">{year}</h2>
            <div>
              {posts
                .filter((post) => post.date.startsWith(year))
                .map((post) => (
                  <PostRow key={post.slug} post={post} cover={featured.includes(post.slug)} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
