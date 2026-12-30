"use client";

import { useState } from "react";
import { faCodeFork, faStar } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import type { PortfolioConfig } from "@/lib/types";

export function LabExplorer({ items }: { items: PortfolioConfig["lab"] }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");
  const languages = ["All", ...new Set(items.map((item) => item.language))];
  const results = items.filter(
    (item) => (language === "All" || item.language === language) && `${item.name} ${item.description} ${item.kind}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <input className="field max-w-sm" type="search" placeholder="Search projects" aria-label="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} />
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by language">
          {languages.map((entry) => (
            <button key={entry} type="button" aria-pressed={entry === language} onClick={() => setLanguage(entry)} className={`tag cursor-pointer border-0 !px-3 !py-2 ${entry === language ? "!bg-[var(--accent)] !text-[#111113]" : ""}`}>
              {entry}
            </button>
          ))}
        </div>
      </div>
      <ul className="m-0 list-none p-0">
        {results.map((item, index) => (
          <li key={item.name} className="grid grid-cols-[auto_1fr] gap-4 border-t border-[var(--line)] py-6 sm:gap-7">
            <span className="disc !text-[#111113]">{String(index + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <h2 className="mono m-0 text-lg font-bold break-words">
                <a href={item.repoUrl} target="_blank" rel="noreferrer" className="textlink">{item.name}</a>
              </h2>
              <p className="my-1 text-[var(--muted)]">{item.description}</p>
              <p className="mono m-0 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
                <span className="tag">{item.kind}</span>
                <span>{item.language}</span>
                <span className="flex items-center gap-1.5"><Icon icon={faStar} size={11} />{item.stars}</span>
                <span className="flex items-center gap-1.5"><Icon icon={faCodeFork} size={11} />{item.forks}</span>
                {item.demoUrl && <a href={item.demoUrl} target="_blank" rel="noreferrer" className="textlink">Demo</a>}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {!results.length && <p>No projects match this filter.</p>}
    </>
  );
}
