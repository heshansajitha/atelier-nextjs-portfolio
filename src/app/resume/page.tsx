import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio } from "@/config/portfolio.config";
import { PrintButton } from "@/components/resume/PrintButton";
import { getProjects } from "@/lib/projects";
import { asset } from "@/lib/site";

export const metadata: Metadata = { title: "Resume", alternates: { canonical: "/resume" } };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-[var(--ink)] py-6">
      <h2 className="m-0 mb-3 text-sm font-bold tracking-[0.18em] uppercase">{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  const { identity, experience, education, skills, social, features } = portfolio;
  if (!experience.length && !features.enableResumePrint) notFound();
  const links = [social.github, social.linkedin].filter(Boolean);
  return (
    <div className="resume wrap section !max-w-4xl">
      <header className="pb-6">
        <h1 className="m-0 text-4xl font-bold">{identity.name}</h1>
        <p className="m-0 text-lg">{identity.title}</p>
        <p className="mono m-0 mt-2 flex flex-wrap gap-x-5 text-xs break-all text-[var(--muted)]">
          <span>{identity.email}</span>
          <span>{identity.city}</span>
          {links.map((link) => (
            <a key={link} href={link}>{link.replace(/^https?:\/\/(www\.)?/, "")}</a>
          ))}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {features.enableResumePrint && <PrintButton />}
          {identity.resumeUrl && (
            <a className="btn btn-ink no-print" href={asset(identity.resumeUrl)}>Download CV</a>
          )}
        </div>
      </header>
      <Block title="Summary">
        <p className="m-0">{identity.summary}</p>
      </Block>
      {experience.length > 0 && (
        <Block title="Experience">
          {experience.map((job) => (
            <article key={`${job.company}-${job.start}`} className="mb-5 last:mb-0">
              <div className="flex flex-wrap justify-between gap-x-4">
                <h3 className="m-0 text-base font-bold">{job.role}, {job.company}</h3>
                <span className="mono text-xs">{job.start} &ndash; {job.end}</span>
              </div>
              <p className="m-0 text-sm text-[var(--muted)]">{job.location}. {job.summary}</p>
              <ul className="my-1 list-disc pl-5 text-sm">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </Block>
      )}
      <Block title="Selected projects">
        <ul className="m-0 list-disc pl-5 text-sm">
          {getProjects().map((project) => (
            <li key={project.slug}>
              <strong>{project.title}</strong>: {project.summary} {project.metric && `(${project.metric})`}
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Skills">
        {skills.map((group) => (
          <p key={group.group} className="m-0 text-sm">
            <strong>{group.group}:</strong> {group.items.join(", ")}
          </p>
        ))}
      </Block>
      {education.length > 0 && (
        <Block title="Education">
          {education.map((entry) => (
            <p key={entry.degree} className="m-0 flex flex-wrap justify-between gap-x-4 text-sm">
              <span><strong>{entry.degree}</strong>, {entry.school}</span>
              <span className="mono text-xs">{entry.start} &ndash; {entry.end}</span>
            </p>
          ))}
        </Block>
      )}
    </div>
  );
}
