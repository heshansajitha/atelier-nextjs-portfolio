"use client";

import { useState } from "react";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import { copyText } from "@/lib/copy";

export function CopyEmail({ email, className = "btn btn-ghost", label = "Copy email" }: { email: string; className?: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  async function handle() {
    setState((await copyText(email)) ? "done" : "failed");
    window.setTimeout(() => setState("idle"), 2400);
  }
  return (
    <button type="button" className={className} onClick={handle}>
      <span aria-live="polite">{state === "done" ? "Email copied" : state === "failed" ? email : label}</span>
      <Icon icon={state === "done" ? faCheck : faCopy} size={14} />
    </button>
  );
}
