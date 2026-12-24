"use client";

import { useRef, useState } from "react";
import { EMAIL } from "@/lib/work";

// HermiteFlow delivers the form by email. NEXT_PUBLIC_CONTACT_API overrides it
// for local testing.
const API =
  process.env.NEXT_PUBLIC_CONTACT_API ||
  "https://flow.hermitelabs.com/api/contact";

const TOPICS = ["Film", "Photography", "Software", "Something else"];

const field =
  "w-full border border-white/25 bg-[#0a0a0a] px-3 py-2.5 text-base text-white transition-colors focus:border-white focus:outline-none aria-[invalid=true]:border-red-400";
const label = "mb-1.5 block font-mono text-[12px] text-white/80";

type Status =
  | { kind: "idle" | "sending" | "sent" }
  | { kind: "error"; message: string; field?: string };

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, site: "gaffystudios" }),
      });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) return setStatus({ kind: "sent" });
      setStatus({
        kind: "error",
        message:
          body?.message ??
          `Your message wasn't sent. Please email ${EMAIL} instead.`,
        field: body?.field,
      });
      if (body?.field)
        form.current
          ?.querySelector<HTMLElement>(`[name="${body.field}"]`)
          ?.focus();
    } catch {
      setStatus({
        kind: "error",
        message: `We couldn't reach the server, so your message wasn't sent. Please email ${EMAIL}.`,
      });
    }
  }

  if (status.kind === "sent")
    return (
      <div role="status" className="mt-8 border-y border-white/10 py-10">
        <h2 className="font-display text-2xl font-extrabold uppercase text-white">
          Message sent
        </h2>
        <p className="mt-2 font-mono text-[13px] text-white/70">
          Thanks. We&apos;ll reply to the email address you gave.
        </p>
      </div>
    );

  const invalid = (name: string) =>
    status.kind === "error" && status.field === name
      ? { "aria-invalid": true, "aria-describedby": "contact-error" }
      : {};

  return (
    <form ref={form} onSubmit={submit} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            className={field}
            {...invalid("name")}
          />
        </div>
        <div>
          <label className={label} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={field}
            {...invalid("email")}
          />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="topic">
          What&apos;s it about?
        </label>
        <select id="topic" name="topic" className={field}>
          {TOPICS.map(t => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className={`${field} resize-y`}
          {...invalid("message")}
        />
        <p className="mt-1.5 font-mono text-[11px] text-white/60">
          For a shoot, include the date and place.
        </p>
      </div>
      {/* Honeypot: off-screen, skipped by keyboards and screen readers. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status.kind === "error" && (
        <p
          id="contact-error"
          role="alert"
          className="border-l-2 border-red-400 pl-3 text-sm text-white"
        >
          {status.message}
        </p>
      )}
      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="w-full bg-[#f4f3ec] px-5 py-3 font-mono text-[13px] font-semibold uppercase tracking-wide text-[#0a0a0a] transition-colors hover:bg-white disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
