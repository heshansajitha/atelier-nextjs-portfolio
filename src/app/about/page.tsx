import type { Metadata } from "next";
import Link from "next/link";
import { portfolio } from "@/config/portfolio.config";
import { Experience } from "@/components/home/Experience";
import { SectionTag } from "@/components/ui/SectionTag";
import { PageHero } from "@/components/ui/PageHero";
import { asset } from "@/lib/site";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function AboutPage() {
  const { identity, principles, education, features, uses } = portfolio;
  return (
    <>
      <PageHero page="04" kicker={identity.title} title="About" image="/images/collaboration.jpg" />
      <section className="wrap section min0 grid gap-10 md:grid-cols-[18rem_1fr]">
        <div className="duotone aspect-square w-full max-w-xs self-start">
          <img src={asset(identity.avatar)} alt={identity.name} width={400} height={400} />
        </div>
        <div>
          <h2 className="title-xl !text-4xl">{identity.name}.</h2>
          <p className="text-lg">{identity.summary}</p>
          <p className="text-[var(--muted)]">{identity.tagline}. Based in {identity.city}.</p>
          {features.enableUses && uses.length > 0 && (
            <Link href="/uses" className="btn btn-accent">See my daily tools</Link>
          )}
        </div>
      </section>
      <section className="deck">
        <div className="wrap section">
          <SectionTag index="01" label="Engineering principles" />
          <div className="min0 grid gap-8 md:grid-cols-3">
            {principles.map((principle, index) => (
              <div key={principle.title} className="border-l-2 border-[var(--accent)] pl-4">
                <p className="m-0 text-2xl font-bold">{String(index + 1).padStart(2, "0")}.</p>
                <h3 className="my-2 text-lg font-bold">{principle.title}</h3>
                <p className="m-0 text-sm opacity-85">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Experience />
      {education.length > 0 && (
        <section className="wrap pb-20">
          <SectionTag index="06" label="Education" />
          {education.map((entry) => (
            <div key={entry.degree} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-[var(--line)] py-5">
              <div className="min-w-0">
                <h3 className="m-0 text-lg font-bold">{entry.degree}</h3>
                <p className="m-0 text-sm text-[var(--muted)]">{entry.school}. {entry.note}</p>
              </div>
              <p className="mono m-0 text-xs">{entry.start} &ndash; {entry.end}</p>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
