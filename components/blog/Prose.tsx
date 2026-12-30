"use client";

import { useEffect, useRef } from "react";
import { copyText } from "@/lib/copy";

export function Prose({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const blocks = Array.from(ref.current?.querySelectorAll("pre") ?? []);
    const buttons = blocks.map((block) => {
      const wrapper = document.createElement("div");
      wrapper.className = "codewrap";
      block.replaceWith(wrapper);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copycode";
      button.textContent = "Copy";
      button.onclick = async () => {
        button.textContent = (await copyText(block.textContent ?? "")) ? "Copied" : "Failed";
        window.setTimeout(() => (button.textContent = "Copy"), 1800);
      };
      wrapper.append(block, button);
      return { wrapper, block };
    });
    return () => buttons.forEach(({ wrapper, block }) => wrapper.replaceWith(block));
  }, [html]);
  return <div ref={ref} className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
