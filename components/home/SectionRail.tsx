"use client";

import { useEffect, useState } from "react";

export function SectionRail() {
  const [state, setState] = useState({ index: 1, total: 1 });
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setState({ index: sections.indexOf(entry.target) + 1, total: sections.length });
        }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const pad = (value: number) => String(value).padStart(2, "0");
  return (
    <div className="rail mono text-xs" aria-hidden="true">
      <span>{pad(state.index)}</span>
      <span className="h-10 w-px bg-current" />
      <span>{pad(state.total)}</span>
      <span className="vertical mt-6 tracking-[0.2em] uppercase">Scroll to explore</span>
    </div>
  );
}
