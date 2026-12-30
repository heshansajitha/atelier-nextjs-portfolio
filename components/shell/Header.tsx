"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { faArrowRight, faBars, faCircleHalfStroke, faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import { emit, PALETTE_EVENT, toggleTheme } from "@/lib/events";
import type { NavItem } from "@/lib/site";

interface Props {
  items: NavItem[];
  name: string;
  monogram: string;
  allowTheme: boolean;
}

export function Header({ items, name, monogram, allowTheme }: Props) {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--canvas)]">
      <div className="wrap flex h-14 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 no-underline" aria-label={`${name}, home`}>
          <span className="display grid h-8 w-8 flex-none place-items-center bg-[var(--accent)] text-lg text-[#111113]">{monogram}</span>
          <span className="serif truncate text-xl uppercase tracking-wide max-[360px]:hidden">{name}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="navlink" aria-current={current(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-none items-center">
          <button type="button" className="iconbtn" onClick={() => emit(PALETTE_EVENT)} aria-label="Open command palette" title="Command palette (Ctrl or Command + K)">
            <Icon icon={faMagnifyingGlass} />
          </button>
          {allowTheme && (
            <button type="button" className="iconbtn" onClick={toggleTheme} aria-label="Toggle dark or light theme">
              <Icon icon={faCircleHalfStroke} />
            </button>
          )}
          <button type="button" className="iconbtn md:!hidden" onClick={() => drawer.current?.showModal()} aria-label="Open menu">
            <Icon icon={faBars} />
          </button>
        </div>
      </div>
      <dialog ref={drawer} className="drawer" aria-label="Menu" onClick={(event) => event.target === drawer.current && drawer.current?.close()}>
        <div className="flex h-full flex-col gap-1 overflow-y-auto p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="eyebrow text-[var(--muted)]">Index</span>
            <button type="button" className="iconbtn" onClick={() => drawer.current?.close()} aria-label="Close menu">
              <Icon icon={faXmark} />
            </button>
          </div>
          {[...items, { href: "/contact", label: "Contact" }].map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              onClick={() => drawer.current?.close()}
              className="flex items-baseline gap-4 border-b border-[var(--line)] py-3 no-underline aria-[current=page]:bg-[var(--accent)] aria-[current=page]:px-2 aria-[current=page]:text-[#111113]"
            >
              <span className="mono text-xs">{String(index + 1).padStart(2, "0")}</span>
              <span className="display text-4xl">{item.label}</span>
              <span className="ml-auto">
                <Icon icon={faArrowRight} size={13} />
              </span>
            </Link>
          ))}
          <div className="bars mt-auto" aria-hidden="true" />
        </div>
      </dialog>
    </header>
  );
}
