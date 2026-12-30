"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { copyText } from "@/lib/copy";
import { CREDITS_EVENT, emit, PALETTE_EVENT, toggleTheme } from "@/lib/events";

export interface PaletteEntry {
  group: string;
  label: string;
  href?: string;
  action?: "copy" | "theme" | "print" | "credits";
}

export function CommandPalette({ entries, email }: { entries: PaletteEntry[]; email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const results = entries.filter((entry) => `${entry.label} ${entry.group}`.toLowerCase().includes(query.trim().toLowerCase()));

  const open = useCallback(() => {
    const element = dialog.current;
    if (!element) return;
    if (element.open) {
      element.close();
      return;
    }
    document.querySelectorAll("dialog[open]").forEach((other) => (other as HTMLDialogElement).close());
    setQuery("");
    setIndex(0);
    setNotice("");
    element.showModal();
  }, []);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", key);
    window.addEventListener(PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener(PALETTE_EVENT, open);
    };
  }, [open]);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index]);

  async function run(entry?: PaletteEntry) {
    if (!entry) return;
    if (entry.action === "copy") {
      setNotice((await copyText(email)) ? "Email copied to clipboard" : email);
      return;
    }
    dialog.current?.close();
    if (entry.href) router.push(entry.href);
    if (entry.action === "theme") toggleTheme();
    if (entry.action === "credits") window.setTimeout(() => emit(CREDITS_EVENT), 40);
    if (entry.action === "print") {
      if (window.location.pathname.replace(/\/$/, "").endsWith("/resume")) window.setTimeout(() => window.print(), 80);
      else {
        sessionStorage.setItem("atelier-print", "1");
        router.push("/resume");
      }
    }
  }

  return (
    <dialog ref={dialog} className="sheet" aria-label="Command palette" onClick={(event) => event.target === dialog.current && dialog.current?.close()}>
      <div className="flex max-h-[inherit] flex-col">
        <input
          className="field !py-4"
          placeholder="Search pages, case studies, actions"
          value={query}
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-label="Search"
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              const step = event.key === "ArrowDown" ? 1 : -1;
              setIndex((value) => (value + step + results.length) % Math.max(1, results.length));
            }
            if (event.key === "Enter") {
              event.preventDefault();
              void run(results[index]);
            }
          }}
        />
        <ul ref={list} id="palette-list" role="listbox" className="m-0 max-h-[min(26rem,60dvh)] list-none overflow-y-auto p-2">
          {results.map((entry, position) => (
            <li key={`${entry.group}-${entry.label}`} role="option" aria-selected={position === index}>
              <button
                type="button"
                onClick={() => void run(entry)}
                onPointerMove={() => setIndex(position)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 border-0 px-3 py-2.5 text-left text-sm ${position === index ? "bg-[var(--accent)] text-[#111113]" : "bg-transparent"}`}
              >
                <span className="min-w-0">{entry.label}</span>
                <span className="eyebrow flex-none opacity-70">{entry.group}</span>
              </button>
            </li>
          ))}
          {!results.length && <li className="p-4 text-sm text-[var(--muted)]">No results for this search.</li>}
        </ul>
        <p className="mono m-0 border-t border-[var(--line)] px-4 py-2 text-xs text-[var(--muted)]" aria-live="polite">
          {notice || "Arrows to move, Enter to open, Esc to close"}
        </p>
      </div>
    </dialog>
  );
}
