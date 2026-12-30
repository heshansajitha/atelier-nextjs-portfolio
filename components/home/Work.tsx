import Link from "next/link";
import { ProjectSpread } from "@/components/work/ProjectSpread";
import { SectionTag } from "@/components/ui/SectionTag";
import { getProjects } from "@/lib/projects";
import { asset } from "@/lib/site";

export function Work() {
  const projects = getProjects();
  if (!projects.length) return null;
  const selected = projects.filter((project) => project.featured);
  return (
    <section id="work">
      <div className="cover">
        <img src={asset("/images/skyline.jpg")} alt="" loading="lazy" />
        <span className="cover-columns" aria-hidden="true" />
        <div className="wrap relative flex justify-end py-16 text-right sm:py-24" data-reveal>
          <div className="min-w-0">
            <SectionTag index="02" label="Selected work" />
            <h2 className="title-xl uppercase">
              <span className="title-light normal-case text-[var(--gold)]">Systems that shipped</span>
              Selected work
            </h2>
            <p className="mb-0 mt-4">
              <Link href="/work" className="textlink">All case studies</Link>
            </p>
          </div>
        </div>
      </div>
      {(selected.length ? selected : projects).map((project, index) => (
        <ProjectSpread key={project.slug} project={project} index={index} />
      ))}
    </section>
  );
}
