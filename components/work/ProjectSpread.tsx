import Link from "next/link";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import { asset } from "@/lib/site";
import type { Project } from "@/lib/types";

export function ProjectSpread({ project, index }: { project: Project; index: number }) {
  const banded = index % 3 === 1;
  const flipped = index % 2 === 1;
  return (
    <article className={banded ? "bg-[var(--gold)] text-[#17120a]" : "border-b border-[var(--line)]"}>
      <div className="wrap min0 grid items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16" data-reveal>
        <div className={`relative lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          <span className={`absolute -top-3 bottom-8 w-[38%] ${banded ? "bg-[#17120a]" : "bg-[var(--gold)]"} ${flipped ? "-right-3" : "-left-3"}`} aria-hidden="true" />
          <img className="relative aspect-[16/10] w-full object-cover" src={asset(project.image)} alt={`Visual for ${project.title}`} loading="lazy" width={1280} height={800} />
          <p className="absolute right-0 -bottom-4 m-0 bg-[#fff] px-5 py-3 text-center text-[#17120a]">
            <span className="block text-xs">Page</span>
            <span className="text-2xl font-bold tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          </p>
        </div>
        <div className="flex gap-4 lg:col-span-5">
          <p className="vertical display m-0 flex-none self-start border-r-0 text-4xl sm:text-5xl">{project.year}</p>
          <div className="min-w-0 border-l-2 border-current/30 pl-4">
            <h3 className="m-0 text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase">
              <span className="title-light normal-case">{project.featured ? "Selected system" : "Case file"}</span>
              {project.title}
            </h3>
            <p className="mt-3 mb-3 flex items-start gap-2">
              {project.favicon && <img src={asset(project.favicon)} alt="" width={18} height={18} className="mt-1 h-[18px] w-[18px]" />}
              <span>{project.summary}</span>
            </p>
            {project.metric && (
              <p className="m-0 mb-4 text-lg font-bold">
                <span className={banded ? "bg-[#17120a] px-2 py-0.5 text-[#f4f1ea] box-decoration-clone" : "mark"}>{project.metric}</span>
              </p>
            )}
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {project.stack.map((item) => (
                <li key={item} className={banded ? "tag !bg-[#17120a]/10 !text-[#17120a]" : "tag"}>{item}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {project.hasCaseStudy && (
                <Link href={`/work/${project.slug}`} className="btn btn-ink">
                  Case study <Icon icon={faArrowRight} size={13} />
                </Link>
              )}
              <a className="iconbtn" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>
                <Icon icon={faArrowUpRightFromSquare} />
              </a>
              {project.repoUrl && (
                <a className="iconbtn" href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}>
                  <Icon icon={faGithub} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
