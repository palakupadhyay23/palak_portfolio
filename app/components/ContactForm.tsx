"use client";

import { useState, type FormEvent } from "react";
import { profile } from "../data";

/**
 * No backend: "Send message" opens the visitor's email app with a new email
 * addressed to profile.email, with the subject and message filled in.
 * Visitors whose computer has no email app set up get a Gmail link as a fallback.
 */
export default function ContactForm() {
  const [gmailUrl, setGmailUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio contact from ${name}`;
    const body = `Hi Palak,\n\n${message}\n\nThanks,\n${name}`;

    const enc = encodeURIComponent;
    setGmailUrl(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(profile.email)}&su=${enc(subject)}&body=${enc(body)}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${enc(subject)}&body=${enc(body)}`;
  }

  const field =
    "w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm text-fg placeholder:text-muted/60 outline-none transition focus:border-accent";

  return (
    // action/method/encType are a fallback for when the page's JavaScript has not run:
    // the browser then opens the email app itself instead of reloading the page.
    <form
      action={`mailto:${profile.email}?subject=${encodeURIComponent("Portfolio contact")}`}
      method="post"
      encType="text/plain"
      onSubmit={handleSubmit}
      className="card space-y-4 p-6 sm:p-7 hover:translate-y-0"
    >
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-muted">Name</span>
        <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium text-muted">Message</span>
        <textarea name="message" required rows={6} className={field} placeholder="Tell me about the role or project" />
      </label>
      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-accent to-accent-2 py-3 font-semibold text-bg transition hover:opacity-90"
      >
        Send message
      </button>
      <p className="text-center text-xs text-muted">
        {gmailUrl ? (
          <>
            Your email app should open with the message ready to send. Nothing opened?{" "}
            <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-2">
              Send it with Gmail
            </a>
          </>
        ) : (
          <>Opens your email app with a message to {profile.email}, ready to send.</>
        )}
      </p>
    </form>
  );
}
