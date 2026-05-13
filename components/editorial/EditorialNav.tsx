import type { RefObject } from "react";

const accent = "#C8FF00";

export function EditorialNav({ counterRef }: { counterRef: RefObject<HTMLSpanElement | null> }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-[100] border-b border-[rgba(255,255,255,0.08)] bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[2000px] flex-wrap items-start justify-between gap-4 px-4 py-4 md:px-8 md:py-5">
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <a href="#" className="group inline-flex items-center gap-2 font-black uppercase tracking-[0.1em] text-[#F5F0EB]" style={{ fontSize: 14 }}>
            <span aria-hidden className="inline-block text-[10px] leading-none" style={{ color: accent }}>
              ✦
            </span>
            PixelHub
          </a>
          <p className="ed-label ed-muted-on-dark max-w-[220px] leading-relaxed sm:max-w-none">
            [Available for work květen, 2026]
          </p>
        </div>

        <nav className="order-3 flex w-full justify-center gap-6 border-t border-[rgba(255,255,255,0.08)] pt-3 md:order-none md:w-auto md:border-0 md:pt-0">
          <a
            href="#sluzby"
            className="font-bold uppercase tracking-[0.05em] text-[13px] text-[#F5F0EB] underline decoration-[rgba(255,255,255,0.35)] underline-offset-4 transition-colors hover:decoration-[#C8FF00]"
          >
            Služby
          </a>
          <a
            href="#portfolio"
            className="font-bold uppercase tracking-[0.05em] text-[13px] text-[#F5F0EB] underline decoration-[rgba(255,255,255,0.35)] underline-offset-4 transition-colors hover:decoration-[#C8FF00]"
          >
            Portfolio
          </a>
          <a
            href="#kontakt"
            className="font-bold uppercase tracking-[0.05em] text-[13px] text-[#F5F0EB] underline decoration-[rgba(255,255,255,0.35)] underline-offset-4 transition-colors hover:decoration-[#C8FF00]"
          >
            Kontakt
          </a>
        </nav>

        <div className="flex shrink-0 items-center justify-end">
          <span ref={counterRef} className="ed-counter tabular-nums text-[#F5F0EB]">
            000
          </span>
        </div>
      </div>
    </header>
  );
}
