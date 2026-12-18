"use client";

import { useState, type FormEvent } from "react";
import { profile } from "../data";

/**
 * No backend: the form opens the visitor's email app with the message filled in.
 * To receive messages directly, swap handleSubmit for a service such as Formspree or a Next.js route handler.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm text-fg placeholder:text-muted/60 outline-none transition focus:border-accent";

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-7 hover:translate-y-0">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted">Name</span>
          <input name="name" required className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted">Email</span>
          <input name="email" type="email" required className={field} placeholder="you@company.com" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-muted">Message</span>
        <textarea name="message" required rows={5} className={field} placeholder="Tell me about the role or project" />
      </label>
      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-accent to-accent-2 py-3 font-semibold text-bg transition hover:opacity-90"
      >
        Send message
      </button>
      {sent && <p className="text-center text-xs text-muted">Your email app should open with the message ready to send.</p>}
    </form>
  );
}
