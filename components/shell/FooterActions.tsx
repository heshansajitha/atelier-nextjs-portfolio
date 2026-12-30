"use client";

import { faCode } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import { CREDITS_EVENT, emit, PALETTE_EVENT } from "@/lib/events";

export function FooterActions() {
  return (
    <>
      <button type="button" className="mono h-8 min-w-8 cursor-pointer border-0 bg-transparent px-2 text-xs hover:bg-[var(--accent)] hover:text-[#111113]" onClick={() => emit(PALETTE_EVENT)} aria-label="Command palette">
        &#8984;K
      </button>
      <button type="button" className="iconbtn !h-8 !w-8" onClick={() => emit(CREDITS_EVENT)} aria-label="Template Architecture & Credits" title="Template Architecture & Credits">
        <Icon icon={faCode} size={16} />
      </button>
    </>
  );
}
