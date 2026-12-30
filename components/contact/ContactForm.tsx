"use client";

import { useState, type FormEvent } from "react";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "@/components/ui/Icon";
import type { PortfolioConfig } from "@/lib/types";

export function ContactForm({ email, contact }: { email: string; contact: PortfolioConfig["contact"] }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const hosted = contact.mode === "web3forms" ? contact.web3formsKey : contact.mode === "formspree" ? contact.formspreeId : "";
    if (!hosted) {
      const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Inquiry from ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;
      setStatus("Your mail app should open with the message ready to send.");
      return;
    }
    setBusy(true);
    try {
      if (contact.mode === "web3forms") data.set("access_key", contact.web3formsKey);
      const url = contact.mode === "web3forms" ? "https://api.web3forms.com/submit" : `https://formspree.io/f/${contact.formspreeId}`;
      const response = await fetch(url, { method: "POST", body: data, headers: { accept: "application/json" } });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you.");
    } catch {
      setStatus(`Sending failed. Please email ${email} directly.`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className="grid gap-1 text-sm font-bold">
        Name
        <input className="field" name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        Email
        <input className="field" name="email" type="email" autoComplete="email" required maxLength={150} />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        Message
        <textarea className="field" name="message" rows={5} required maxLength={3000} />
      </label>
      <button type="submit" className="btn btn-accent justify-self-start disabled:opacity-50" disabled={busy}>
        {busy ? "Sending" : "Send inquiry"} <Icon icon={faPaperPlane} size={14} />
      </button>
      <p className="m-0 text-sm" role="status">{status}</p>
    </form>
  );
}
