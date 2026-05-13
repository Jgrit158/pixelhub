"use client";

import type { FormEvent } from "react";
import { useState } from "react";

function IconInstagram() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.12c0-1.46-.03-3.34-2.03-3.34-2.03 0-2.34 1.59-2.34 3.23V23h-4V8z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.78.5 12.18c0 5.17 3.36 9.55 8.02 11.1.59.11.81-.26.81-.57 0-.28-.01-1.02-.02-2-3.25.72-3.94-1.58-3.94-1.58-.53-1.37-1.3-1.74-1.3-1.74-1.06-.74.08-.73.08-.73 1.17.08 1.78 1.22 1.78 1.22 1.04 1.8 2.74 1.28 3.4.98.11-.78.41-1.28.74-1.57-2.6-.3-5.33-1.32-5.33-5.87 0-1.3.46-2.36 1.22-3.19-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.22a11.4 11.4 0 016.02 0c2.28-1.54 3.28-1.22 3.28-1.22.65 1.65.24 2.87.12 3.17.76.83 1.22 1.89 1.22 3.19 0 4.58-2.74 5.56-5.35 5.85.42.37.8 1.1.8 2.22 0 1.6-.02 2.89-.02 3.28 0 .32.21.69.81.57A11.99 11.99 0 0023.5 12.18C23.5 5.78 18.35.5 12 .5z" />
    </svg>
  );
}

export function EditorialContact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
    };
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Odeslání formuláře selhalo.");
      }
      form.reset();
      setStatus("success");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Odeslání formuláře selhalo.");
    }
  };

  return (
    <section id="kontakt" className="ed-section-dark border-t border-[rgba(255,255,255,0.08)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[900px]">
        <h2 className="text-[clamp(32px,8vw,72px)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-[#F5F0EB]">
          Let&apos;s create something
          <br />
          <span className="text-[#C8FF00]">together.</span>
        </h2>

        <a
          href="mailto:hello@pixelhub.cz"
          className="mt-10 inline-block text-[clamp(22px,4.5vw,42px)] font-bold tracking-tight text-[#F5F0EB] underline decoration-[rgba(245,240,235,0.35)] underline-offset-[10px] transition-colors hover:decoration-[#C8FF00]"
        >
          hello@pixelhub.cz
        </a>

        <div className="mt-8 flex gap-6 text-[#F5F0EB]">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="opacity-80 transition-opacity hover:opacity-100" aria-label="Instagram">
            <IconInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="opacity-80 transition-opacity hover:opacity-100" aria-label="LinkedIn">
            <IconLinkedIn />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="opacity-80 transition-opacity hover:opacity-100" aria-label="GitHub">
            <IconGitHub />
          </a>
        </div>

        <form onSubmit={onSubmit} className="relative mt-14 space-y-6 border-t border-[rgba(255,255,255,0.1)] pt-12">
          <input type="text" name="company" autoComplete="off" tabIndex={-1} className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden />

          <div>
            <label htmlFor="name" className="ed-label ed-muted-on-dark mb-2 block">
              Jméno
            </label>
            <input
              id="name"
              name="name"
              required
              minLength={2}
              className="w-full border-b border-[rgba(255,255,255,0.15)] bg-transparent py-2 text-[#F5F0EB] outline-none transition-colors focus:border-[#C8FF00]"
            />
          </div>
          <div>
            <label htmlFor="email" className="ed-label ed-muted-on-dark mb-2 block">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full border-b border-[rgba(255,255,255,0.15)] bg-transparent py-2 text-[#F5F0EB] outline-none transition-colors focus:border-[#C8FF00]"
            />
          </div>
          <div>
            <label htmlFor="message" className="ed-label ed-muted-on-dark mb-2 block">
              Zpráva
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={3}
              rows={5}
              className="w-full resize-y border-b border-[rgba(255,255,255,0.15)] bg-transparent py-2 text-[#F5F0EB] outline-none transition-colors focus:border-[#C8FF00]"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full border border-[#F5F0EB] px-8 py-3 text-sm font-bold uppercase tracking-wide text-[#F5F0EB] transition-colors hover:bg-[#F5F0EB] hover:text-[#0A0A0A] disabled:opacity-50"
          >
            {status === "loading" ? "Odesílám…" : "Odeslat"}
          </button>

          {status === "success" ? <p className="text-sm text-[#C8FF00]">Děkujeme — ozveme se co nejdříve.</p> : null}
          {status === "error" && error ? <p className="text-sm text-red-400">{error}</p> : null}
        </form>
      </div>
    </section>
  );
}
