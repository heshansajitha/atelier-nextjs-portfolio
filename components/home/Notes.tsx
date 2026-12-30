import Link from "next/link";
import { faCodeFork, faStar } from "@fortawesome/free-solid-svg-icons";
import { portfolio } from "@/config/portfolio.config";
import { PostRow } from "@/components/blog/PostRow";
import { Icon } from "@/components/ui/Icon";
import { SectionTag } from "@/components/ui/SectionTag";
import { getPosts } from "@/lib/content";
import { getLab } from "@/lib/projects";

export function Notes() {
  const posts = getPosts().slice(0, 4);
  const lab = portfolio.features.enableLab ? getLab() : [];
  return (
    <>
      {lab.length > 0 && (
        <section className="border-y border-[var(--line)] bg-[var(--surface)]" aria-label="Open source">
          <div className="wrap min0 grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
            {lab.slice(0, 4).map((item) => (
              <a key={item.name} href={item.repoUrl} target="_blank" rel="noreferrer" className="border-l-4 border-[var(--accent)] pl-3 no-underline">
                <span className="mono block text-sm font-bold break-words">{item.name}</span>
                <span className="mono mt-1 flex flex-wrap items-center gap-x-4 text-xs text-[var(--muted)]">
                  <span className="flex items-center gap-1.5"><Icon icon={faStar} size={11} />{item.stars}</span>
                  <span className="flex items-center gap-1.5"><Icon icon={faCodeFork} size={11} />{item.forks}</span>
                  <span>{item.language}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
      {posts.length > 0 && (
        <section id="writing">
          <div className="wrap section">
            <SectionTag index="06" label="Writing" />
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="title-xl">Field notes.</h2>
              <Link href="/writing" className="textlink">Full archive</Link>
            </div>
            {posts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
      {portfolio.endorsements.length > 0 && (
        <section className="bg-[var(--surface-2)]" aria-label="Endorsements">
          <div className="wrap section min0 grid gap-10 md:grid-cols-2">
            {portfolio.endorsements.map((entry) => (
              <figure key={entry.name} className="m-0 border-l-[6px] border-[var(--accent)] pl-5" data-reveal>
                <blockquote className="serif m-0 text-2xl italic leading-snug">&ldquo;{entry.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm">
                  <strong>{entry.name}</strong> <span className="text-[var(--muted)]">{entry.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
