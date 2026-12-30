import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectSpread } from "@/components/work/ProjectSpread";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Work", alternates: { canonical: "/work" } };

export default function WorkPage() {
  const projects = getProjects();
  if (!projects.length) notFound();
  return (
    <>
      <PageHero page="01" kicker="Problems, constraints and outcomes" title="Case studies" image="/images/skyline.jpg" />
      {projects.map((project, index) => (
        <ProjectSpread key={project.slug} project={project} index={index} />
      ))}
    </>
  );
}
