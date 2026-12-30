"use client";

import { useRef, useState } from "react";
import { faMagnifyingGlassMinus, faMagnifyingGlassPlus, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";

export function Lightbox({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  return (
    <figure className="m-0">
      <button type="button" className="relative block w-full cursor-zoom-in border-0 bg-transparent p-0" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" className="w-full" />
        <span className="absolute right-0 bottom-0 bg-[var(--accent)] p-3 text-[#111113]">
          <Icon icon={faMagnifyingGlassPlus} />
        </span>
      </button>
      <figcaption className="mono mt-2 text-xs text-[var(--muted)]">{alt}</figcaption>
      <dialog ref={dialog} className="lightbox" aria-label={alt} onClose={() => setZoomed(false)}>
        <div className="flex items-center justify-between gap-3 p-2">
          <span className="mono min-w-0 truncate pl-2 text-xs">{alt}</span>
          <div className="flex flex-none">
            <button type="button" className="iconbtn" onClick={() => setZoomed((value) => !value)} aria-label={zoomed ? "Zoom out" : "Zoom in"}>
              <Icon icon={zoomed ? faMagnifyingGlassMinus : faMagnifyingGlassPlus} />
            </button>
            <button type="button" className="iconbtn" onClick={() => dialog.current?.close()} aria-label="Close">
              <Icon icon={faXmark} />
            </button>
          </div>
        </div>
        <div className="max-h-[calc(100dvh-5rem)] overflow-auto">
          <img src={src} alt={alt} onClick={() => setZoomed((value) => !value)} className={zoomed ? "w-[220%] max-w-none cursor-zoom-out sm:w-[180%]" : "w-full cursor-zoom-in"} />
        </div>
      </dialog>
    </figure>
  );
}
