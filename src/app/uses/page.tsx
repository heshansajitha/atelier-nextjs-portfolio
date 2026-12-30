import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio } from "@/config/portfolio.config";
import { PageHero } from "@/components/ui/PageHero";
import { asset } from "@/lib/site";

export const metadata: Metadata = { title: "Uses", alternates: { canonical: "/uses" } };

export default function UsesPage() {
  if (!portfolio.features.enableUses || !portfolio.uses.length) notFound();
  return (
    <>
      <PageHero page="05" kicker="Hardware, editor and terminal" title="Uses" image="/images/workstation.jpg" />
      <div className="wrap section grid gap-10">
        <img src={asset("/images/terminal.jpg")} alt="Release workflow in a terminal" loading="lazy" className="aspect-video w-full object-cover" />
        <div className="min0 grid gap-10 md:grid-cols-3">
          {portfolio.uses.map((group) => (
            <section key={group.group}>
              <h2 className="m-0 border-b-4 border-[var(--accent)] pb-2 text-xl font-bold">{group.group}</h2>
              <ul className="m-0 list-none p-0">
                {group.items.map((item) => (
                  <li key={item.name} className="border-b border-[var(--line)] py-3">
                    <strong className="block">{item.name}</strong>
                    <span className="text-sm text-[var(--muted)]">{item.note}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
