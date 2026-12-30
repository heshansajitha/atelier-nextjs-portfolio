import { portfolio } from "@/config/portfolio.config";
import { SectionTag } from "@/components/ui/SectionTag";

export function Experience() {
  const { experience } = portfolio;
  if (!experience.length) return null;
  return (
    <section id="experience">
      <div className="wrap section min0 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-14">
        <div data-reveal>
          <SectionTag index="05" label="Experience" />
          <h2 className="title-xl !text-[clamp(2.4rem,5vw,3.5rem)]">Career stages.</h2>
          <p className="spaced mt-4 text-[var(--muted)]">Engineering roles</p>
        </div>
        <ol className="m-0 list-none p-0">
          {experience.map((job, index) => (
            <li key={`${job.company}-${job.start}`} className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-[var(--line)] py-7 sm:gap-x-6" data-reveal>
              <p className="m-0 border-r-2 border-[var(--accent)] pr-4 text-xl font-bold tabular-nums sm:pr-6">{String(index + 1).padStart(2, "0")}.</p>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="m-0 text-xl font-bold">{job.role}</h3>
                  <p className="mono m-0 text-xs text-[var(--muted)]">{job.start} &ndash; {job.end}</p>
                </div>
                <p className="m-0 mt-1 text-sm">
                  <span className="mark">{job.company}</span> <span className="text-[var(--muted)]">{job.location}</span>
                </p>
                <p className="mb-2 text-[var(--ink-2)]">{job.summary}</p>
                <ul className="m-0 list-[square] pl-4 text-sm text-[var(--muted)]">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
