import Link from "next/link";
import { formatDate, type Post } from "@/lib/content";
import { asset } from "@/lib/site";

export function PostRow({ post, cover = false }: { post: Post; cover?: boolean }) {
  const source = post.cover.startsWith("/") ? asset(post.cover) : post.cover;
  return (
    <article className="border-t border-[var(--line)]">
      <Link href={`/writing/${post.slug}`} className="group min0 grid gap-x-8 gap-y-2 py-6 no-underline md:grid-cols-[9rem_1fr_auto] md:items-start">
        <time className="mono text-xs text-[var(--muted)] md:pt-2" dateTime={post.date}>{formatDate(post.date)}</time>
        <div>
          <h3 className="m-0 text-xl font-bold sm:text-2xl">
            <span className="group-hover:bg-[var(--accent)] group-hover:text-[#111113]">{post.title}</span>
          </h3>
          <p className="m-0 mt-1 text-sm text-[var(--muted)]">{post.summary}</p>
          <p className="m-0 mt-2 flex flex-wrap items-center gap-3">
            <span className="tag">{post.category}</span>
            <span className="mono text-xs text-[var(--muted)]">{post.minutes} min read</span>
          </p>
        </div>
        {cover && source && <img src={source} alt="" loading="lazy" className="order-first aspect-[16/10] w-full object-cover md:order-none md:w-64" />}
      </Link>
    </article>
  );
}
