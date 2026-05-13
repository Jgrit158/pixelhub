"use client";

import type { CSSProperties } from "react";

const BAR_HEIGHTS = [40, 65, 45, 80, 55, 90, 70, 95, 75, 100, 85, 92];

const METRICS = [
  { v: "98%", l: "Rychlost" },
  { v: "24/7", l: "Monitoring" },
  { v: "AI", l: "Obsah" },
  { v: "+42%", l: "Konverze" },
];

/** Obvod kruhu r = 17 — synchronně s lib/homeScrollAnimations CIRC_HERO */
const SEO_RING_CIRC = 2 * Math.PI * 17;

export function HeroDashboardMock() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none" aria-hidden>
      <div className="bento-dashboard-glow pointer-events-none absolute -inset-10 rounded-[40px] blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-[var(--ph-border)] bg-[var(--ph-card)] p-[1px] shadow-[0_40px_100px_-48px_rgba(71,209,209,0.35)]">
        <div className="rounded-[15px] bg-[#121820]/98 p-4 md:p-5">
          <div className="flex items-center gap-2 border-b border-[var(--ph-border)] pb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--ph-accent)]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--ph-warning)]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--ph-success)]/80" />
            <span className="ml-3 flex-1 rounded-md bg-white/[0.04] py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ph-text-muted)]">
              app.pixelhub.cz / dashboard
            </span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-[88px_1fr]">
            <div className="hidden flex-col gap-2 md:flex">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-10 rounded-xl border border-[var(--ph-border)] transition-colors ${
                    i === 1
                      ? "bento-sidebar-active border-[var(--ph-accent)]/35 bg-[var(--ph-accent)]/12"
                      : "bg-white/[0.03]"
                  }`}
                />
              ))}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {METRICS.map((m, i) => (
                  <div
                    key={m.l}
                    className="bento-metric-pop rounded-xl border border-[var(--ph-border)] bg-white/[0.03] px-3 py-3"
                    style={
                      {
                        "--bento-metric-delay": `${0.08 + i * 0.07}s`,
                      } as CSSProperties
                    }
                  >
                    <p className="font-semibold text-[var(--ph-text)]">{m.v}</p>
                    <p className="text-[11px] uppercase tracking-wider text-[var(--ph-text-secondary)]">
                      {m.l}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative overflow-hidden rounded-xl border border-[var(--ph-border)] bg-gradient-to-br from-[var(--ph-accent)]/[0.08] via-transparent to-[var(--ph-accent-blue)]/[0.06] p-4">
                <div
                  className="bento-chart-scan pointer-events-none absolute inset-x-4 top-8 z-[1] h-8 bg-gradient-to-b from-transparent via-white/[0.07] to-transparent"
                  aria-hidden
                />

                <div className="bento-traffic-reveal relative z-[2] mb-4 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--ph-text-secondary)]">
                      Návštěvnost
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-[var(--ph-text)]">
                      128 400
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--ph-success)]/20 px-2.5 py-1 text-[11px] font-medium text-[var(--ph-success)]">
                    +18 %
                  </span>
                </div>

                <div className="relative z-[2] flex h-28 items-end gap-1.5 overflow-hidden">
                  {BAR_HEIGHTS.map((h, idx) => {
                    return (
                      <div
                        key={idx}
                        className="flex h-full min-h-0 flex-1 flex-col justify-end overflow-hidden"
                      >
                        <div
                          data-hero-bar
                          className="w-full rounded-t-sm bg-gradient-to-t from-[var(--ph-accent-blue)]/35 to-[var(--ph-accent)]"
                          style={{
                            height: `${h}%`,
                            transformOrigin: "bottom center",
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--ph-border)] bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--ph-text-secondary)]">
                    SEO skóre
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <svg className="h-11 w-11 shrink-0 -rotate-90" viewBox="0 0 44 44" aria-hidden>
                      <defs>
                        <linearGradient id="seoStrokeHero" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#47d1d1" />
                          <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="22"
                        cy="22"
                        r="17"
                        fill="none"
                        className="text-white/[0.08]"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                      <circle
                        data-hero-seo-ring
                        cx="22"
                        cy="22"
                        r="17"
                        fill="none"
                        stroke="url(#seoStrokeHero)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={`${SEO_RING_CIRC} ${SEO_RING_CIRC}`}
                        strokeDashoffset={SEO_RING_CIRC}
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-lg font-semibold tabular-nums text-[var(--ph-text)]">94 / 100</p>
                      <p className="text-xs text-[var(--ph-text-secondary)]">Core Web Vitals</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-dashed border-[var(--ph-accent)]/30 bg-[var(--ph-accent)]/[0.06] p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--ph-accent)]">
                    Další krok
                  </p>
                  <p className="mt-2 text-sm leading-snug text-[var(--ph-text-secondary)]">
                    Nasadit A/B test hero — návrh připraven v PixelHub.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
