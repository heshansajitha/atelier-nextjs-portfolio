import Link from "next/link";
import { portfolio } from "@/config/portfolio.config";
import { SectionTag } from "@/components/ui/SectionTag";
import { asset } from "@/lib/site";

export function About() {
  const { identity, principles } = portfolio;
  return (
    <section className="deck overflow-hidden" id="profile">
      <div className="wrap section min0 grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <div className="relative grid grid-cols-2 gap-2 lg:grid-cols-1" data-reveal>
          <div className="duotone aspect-[4/5]">
            <img src={asset("/images/collaboration.jpg")} alt="Engineers reviewing an architecture sketch" loading="lazy" />
          </div>
          <div className="duotone aspect-[4/5]">
            <img src={asset("/images/workstation.jpg")} alt="Engineering workstation" loading="lazy" />
          </div>
          <span className="absolute -left-6 bottom-8 flex gap-2" aria-hidden="true">
            <span className="h-5 w-5 bg-[var(--accent)]" />
            <span className="h-5 w-12 bg-[var(--accent)]" />
          </span>
        </div>
        <div data-reveal>
          <SectionTag index="01" label="Profile" />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <h2 className="title-xl">About me.</h2>
            <div className="bars min-w-24 flex-1" aria-hidden="true" />
          </div>
          <p className="spaced mt-3">{identity.title}</p>
          <p className="mt-6 max-w-2xl text-lg">{identity.summary}</p>
          <p>
            <Link href="/about" className="textlink">Read the longer story</Link>
          </p>
          <div className="min0 mt-10 grid gap-8 sm:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle.title}>
                <h3 className="m-0 border-b border-current/40 pb-2 text-base font-bold">{principle.title}</h3>
                <p className="mt-3 mb-0 text-sm opacity-85">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
