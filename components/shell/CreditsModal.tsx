"use client";

import { useEffect, useRef } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare, faSliders, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import { CREDITS_EVENT } from "@/lib/events";
import type { Attribution } from "@/lib/core/attribution";

export function CreditsModal({ credit }: { credit: Attribution }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const open = () => {
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener(CREDITS_EVENT, open);
    return () => window.removeEventListener(CREDITS_EVENT, open);
  }, []);

  return (
    <dialog ref={dialog} className="sheet" aria-labelledby="credits-title" onClick={(event) => event.target === dialog.current && dialog.current?.close()}>
      <div className="deck flex items-start justify-between gap-4 p-6">
        <div className="min-w-0">
          <p className="eyebrow m-0 mb-2 text-[var(--accent)]">Template architecture and credits</p>
          <h2 id="credits-title" className="m-0 text-3xl font-bold">{credit.name}</h2>
          <p className="mono m-0 mt-1 text-sm opacity-80">{credit.handle}</p>
        </div>
        <button type="button" className="iconbtn" onClick={() => dialog.current?.close()} aria-label="Close">
          <Icon icon={faXmark} />
        </button>
      </div>
      <div className="grid gap-5 p-6">
        <dl className="m-0 grid gap-3 text-sm">
          <div className="border-b border-[var(--line)] pb-2">
            <dt className="eyebrow text-[var(--muted)]">Template</dt>
            <dd className="m-0">{credit.template}</dd>
          </div>
          <div className="border-b border-[var(--line)] pb-2">
            <dt className="eyebrow text-[var(--muted)]">License</dt>
            <dd className="m-0">{credit.license}. Free to use and modify; keep the license notice.</dd>
          </div>
        </dl>
        <div className="flex flex-wrap gap-2">
          <a className="btn btn-accent" href={credit.repo} target="_blank" rel="noreferrer">
            Use this template <Icon icon={faArrowUpRightFromSquare} size={13} />
          </a>
          <a className="btn btn-ink" href={credit.studio} target="_blank" rel="noreferrer">
            Open Config Studio <Icon icon={faSliders} size={13} />
          </a>
          <a className="iconbtn" href={credit.repo} target="_blank" rel="noreferrer" aria-label="Source repository on GitHub">
            <Icon icon={faGithub} size={20} />
          </a>
        </div>
      </div>
    </dialog>
  );
}
