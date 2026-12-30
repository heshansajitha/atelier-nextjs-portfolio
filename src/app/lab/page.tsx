import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio } from "@/config/portfolio.config";
import { LabExplorer } from "@/components/lab/LabExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { getLab } from "@/lib/projects";

export const metadata: Metadata = { title: "Lab", alternates: { canonical: "/lab" } };

export default function LabPage() {
  if (!portfolio.features.enableLab || !portfolio.lab.length) notFound();
  return (
    <>
      <PageHero page="02" kicker="Libraries, command line tools and experiments" title="Lab" image="/images/tower.jpg" />
      <div className="wrap section">
        <LabExplorer items={getLab()} />
      </div>
    </>
  );
}
