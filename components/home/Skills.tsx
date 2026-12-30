import { portfolio } from "@/config/portfolio.config";
import { SkillEmblem } from "@/components/skills/SkillEmblem";
import { asset } from "@/lib/site";

export function Skills() {
  if (!portfolio.skills.length) return null;
  return (
    <section className="volt-zone" id="stack">
      <div className="cover">
        <img src={asset("/images/tower.jpg")} alt="" loading="lazy" className="!opacity-50" />
        <div className="wrap relative flex justify-center py-14 sm:py-20" data-reveal>
          <div className="bracket w-full max-w-2xl text-center">
            <p className="eyebrow m-0 mb-3 text-[var(--volt)]">03 / Capabilities</p>
            <h2 className="title-xl uppercase">The stack</h2>
            <p className="m-0 mt-3">Tools I have run in production and would choose again</p>
          </div>
        </div>
      </div>
      <div className="wrap section min0 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {portfolio.skills.map((group, index) => (
          <div key={group.group} data-reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="disc">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="m-0 text-lg font-bold">{group.group}</h3>
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-1.5 p-0 min-[360px]:grid-cols-2 sm:grid-cols-1">
              {group.items.map((item) => (
                <li key={item} className="flex min-w-0 items-center gap-3 border-b border-current/15 py-2">
                  <SkillEmblem name={item} />
                  <span className="mono min-w-0 text-xs break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
