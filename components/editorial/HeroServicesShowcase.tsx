"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { BrowserMockup } from "@/components/BrowserMockup";

const SERVICES = [
  { id: "web", label: "WEB DESIGN", endRotation: -5 },
  { id: "seo", label: "SEO & ANALYTIKA", endRotation: 0 },
  { id: "ai", label: "AI OBSAH", endRotation: 0 },
  { id: "photo", label: "FOTO & VIDEO", endRotation: 3 },
  { id: "motion", label: "ANIMACE", endRotation: -3 },
] as const;

function SeoDashboardMock() {
  return (
    <div
      className="flex w-[200px] shrink-0 flex-col gap-3 rounded-lg border border-black/10 bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:w-[220px]"
      aria-hidden
    >
      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#666]">SEO overview</p>
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 rounded-full border-2 border-[#0A0A0A]/10">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#eee" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#C8FF00"
              strokeWidth="3"
              strokeDasharray="97.4"
              strokeDashoffset="6"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-[#0A0A0A]">94</span>
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-[rgba(0,0,0,0.08)]">
            <div className="h-full w-[88%] rounded-full bg-[#0A0A0A]" />
          </div>
          <div className="h-1.5 w-full rounded-full bg-[rgba(0,0,0,0.08)]">
            <div className="h-full w-[72%] rounded-full bg-[#0A0A0A]/70" />
          </div>
          <div className="h-1.5 w-full rounded-full bg-[rgba(0,0,0,0.08)]">
            <div className="h-full w-[64%] rounded-full bg-[#0A0A0A]/50" />
          </div>
        </div>
      </div>
      <div className="flex h-12 items-end gap-1 pt-1">
        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-[#0A0A0A]/15" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

const AI_FULL = "Struktura webu, která dává smysl vašemu byznysu.";

function AiTypingMock() {
  const [shown, setShown] = useState("");

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(AI_FULL.slice(0, i));
      if (i >= AI_FULL.length) window.clearInterval(id);
    }, 42);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className="w-[220px] shrink-0 rounded-lg border border-black/10 bg-[#fafafa] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:w-[240px]"
      aria-hidden
    >
      <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#666]">AI draft</p>
      <p className="min-h-[3.5rem] font-mono text-[11px] leading-relaxed text-[#0A0A0A]">
        {shown}
        <span className="ml-0.5 inline-block h-3 w-px animate-pulse bg-[#C8FF00]" aria-hidden />
      </p>
    </div>
  );
}

function ActivePreview({ activeIndex }: { activeIndex: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const endRotation = SERVICES[activeIndex]?.endRotation ?? 0;
    const startRotation = gsap.utils.random(-8, 8, 0.1);
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.85, rotation: startRotation },
      { opacity: 1, scale: 1, rotation: endRotation, duration: 0.5, ease: "power2.out" },
    );
  }, [activeIndex]);

  const id = SERVICES[activeIndex]?.id;

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute left-full top-1/2 z-20 ml-4 hidden w-max max-w-[min(42vw,280px)] -translate-y-1/2 md:block lg:ml-8"
    >
      {id === "web" ? (
        <div className="w-[200px] origin-center lg:w-[240px]">
          <BrowserMockup
            src="/portfolio/niatattooing.png"
            url="niatattooing.cz"
            alt="Náhled webu"
            className="shadow-[0_24px_60px_rgba(0,0,0,0.2)]"
          />
        </div>
      ) : null}
      {id === "seo" ? <SeoDashboardMock /> : null}
      {id === "ai" ? <AiTypingMock key={`ai-desktop-${activeIndex}`} /> : null}
      {id === "photo" ? (
        <div className="relative h-[120px] w-[180px] overflow-hidden rounded-lg shadow-[0_24px_50px_rgba(0,0,0,0.25)] lg:h-[140px] lg:w-[200px]">
          <Image src="/portfolio/Elemi-1.jpg" alt="" fill className="object-cover" sizes="200px" />
        </div>
      ) : null}
      {id === "motion" ? (
        <div className="relative h-[120px] w-[180px] overflow-hidden rounded-lg shadow-[0_24px_50px_rgba(0,0,0,0.25)] lg:h-[140px] lg:w-[200px]">
          <Image src="/portfolio/oasis-4.jpg" alt="" fill className="object-cover" sizes="200px" />
        </div>
      ) : null}
    </div>
  );
}

export function HeroServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const autoPaused = hoveredRow !== null;

  useEffect(() => {
    if (autoPaused) return;
    const t = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % SERVICES.length);
    }, 3000);
    return () => window.clearInterval(t);
  }, [autoPaused]);

  return (
    <div id="hero-showcase" className="w-full bg-[#F5F0EB] px-4 py-14 md:px-8 md:py-20">
      <p
        className="mb-10 text-center font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#666]"
        style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
      >
        What I can help you with · S čím vám pomůžeme
      </p>

      <div className="mx-auto flex max-w-[1100px] flex-col items-center" onMouseLeave={() => setHoveredRow(null)}>
        {SERVICES.map((s, i) => {
          const active = i === activeIndex;
          return (
            <div
              key={s.id}
              data-hero-service-row
              className="relative flex w-full justify-center py-2 md:py-3"
              onMouseEnter={() => {
                setHoveredRow(i);
                setActiveIndex(i);
              }}
            >
              <div className="relative inline-flex items-center justify-center">
                <button
                  type="button"
                  className="relative z-10 bg-transparent text-center font-extrabold uppercase tracking-[-0.02em] transition-[opacity,color] duration-300"
                  style={{
                    fontSize: "clamp(36px, 6vw, 72px)",
                    fontWeight: 800,
                    opacity: active ? 1 : 0.2,
                    color: active ? "#0A0A0A" : "#999999",
                  }}
                  aria-pressed={active}
                >
                  {s.label}
                </button>
                {active ? <ActivePreview activeIndex={activeIndex} /> : null}
              </div>
            </div>
          );
        })}

        <div className="mt-8 flex w-full justify-center md:hidden">
          <div className="relative w-full max-w-[280px]">
            <ActivePreviewMobile activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Zjednodušený náhled na malých obrazovkách (bez absolute vpravo). */
function ActivePreviewMobile({ activeIndex }: { activeIndex: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const endRotation = SERVICES[activeIndex]?.endRotation ?? 0;
    const startRotation = gsap.utils.random(-8, 8, 0.1);
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.85, rotation: startRotation },
      { opacity: 1, scale: 1, rotation: endRotation, duration: 0.5, ease: "power2.out" },
    );
  }, [activeIndex]);

  const id = SERVICES[activeIndex]?.id;

  return (
    <div ref={wrapRef} className="flex justify-center">
      {id === "web" ? (
        <div className="w-full max-w-[260px]">
          <BrowserMockup src="/portfolio/niatattooing.png" url="niatattooing.cz" alt="Náhled webu" className="shadow-lg" />
        </div>
      ) : null}
      {id === "seo" ? <SeoDashboardMock /> : null}
      {id === "ai" ? <AiTypingMock key={`ai-mobile-${activeIndex}`} /> : null}
      {id === "photo" ? (
        <div className="relative aspect-[4/3] w-full max-w-[260px] overflow-hidden rounded-lg shadow-xl">
          <Image src="/portfolio/Elemi-1.jpg" alt="" fill className="object-cover" sizes="280px" />
        </div>
      ) : null}
      {id === "motion" ? (
        <div className="relative aspect-[4/3] w-full max-w-[260px] overflow-hidden rounded-lg shadow-xl">
          <Image src="/portfolio/oasis-4.jpg" alt="" fill className="object-cover" sizes="280px" />
        </div>
      ) : null}
    </div>
  );
}
