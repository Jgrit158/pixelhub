"use client";

import type { ReactNode } from "react";
import { useId } from "react";

function DeliverBlock({ items }: { items: string[] }) {
  return (
    <div className="bento-card-body mt-3">
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--ph-accent)]">
        Co přesně dostanete
      </p>
      <ul className="mt-2 space-y-1.5 text-[12px] leading-snug text-[var(--ph-text-secondary)] sm:text-[13px]">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ph-accent)]/80" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CodeSnippetTiny() {
  return (
    <div className="overflow-hidden rounded-md border border-[var(--ph-border)] bg-[#0d1117] p-2 font-mono text-[9px] leading-relaxed text-[var(--ph-text-muted)] sm:text-[10px]">
      <span className="text-[var(--ph-accent)]">export default</span>
      <span className="text-[var(--ph-text)]"> function </span>
      <span className="text-[var(--ph-accent-blue)]">Page</span>
      <span className="text-[var(--ph-text)]">() {"{"}</span>
      {" "}
      <span className="text-[var(--ph-text-muted)]">…</span>
    </div>
  );
}

function BrowserFrameMock({ children }: { children: ReactNode }) {
  return (
    <div className="mt-auto overflow-hidden rounded-xl border border-[var(--ph-border)] bg-[#0d1117]/90">
      <div className="flex items-center gap-2 border-b border-[var(--ph-border)] px-3 py-2">
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto min-w-0 flex-1 truncate rounded-md bg-white/[0.05] py-1 text-center font-mono text-[10px] text-[var(--ph-text-muted)]">
          pixelhub.cz
        </div>
      </div>
      <div className="max-h-[200px] overflow-hidden p-3 sm:max-h-[220px] sm:p-4">{children}</div>
    </div>
  );
}

function IconSparkles() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9 text-[var(--ph-accent)] sm:h-10 sm:w-10"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M9.937 15.5 12 4.75l2.063 10.75L24 12l-9.937 3.5L12 24l-2.063-8.5L0 12l9.937 3.5z" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9 text-[var(--ph-accent-blue)] sm:h-10 sm:w-10"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

function IconMotion() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-9 w-9 text-[var(--ph-accent)] sm:h-10 sm:w-10"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 16l4-4-4-4M12 20l4-16M20 16l4-4-4-4" />
    </svg>
  );
}

function SeoKeywordsTable() {
  const rows = [
    ["tetování brno", "3"],
    ["rezervace online", "1"],
    ["tattoo studio", "5"],
    ["nejlepší tetování", "8"],
  ];
  return (
    <div className="mt-3 overflow-hidden rounded-lg border border-[var(--ph-border)] bg-[#0d1117]/90 text-[10px] sm:text-[11px]">
      <div className="grid grid-cols-[1fr_auto] gap-2 border-b border-[var(--ph-border)] px-2 py-1.5 font-mono uppercase tracking-[0.06em] text-[var(--ph-text-muted)]">
        <span>Klíčové slovo</span>
        <span>Poz.</span>
      </div>
      {rows.map(([kw, pos]) => (
        <div
          key={kw}
          className="grid grid-cols-[1fr_auto] gap-2 border-b border-[var(--ph-border)]/80 px-2 py-1.5 last:border-0"
        >
          <span className="truncate text-[var(--ph-text-secondary)]">{kw}</span>
          <span className="tabular-nums text-[var(--ph-accent)]">{pos}</span>
        </div>
      ))}
    </div>
  );
}

function BannerFormatsMock() {
  return (
    <div className="mt-auto overflow-hidden pt-3">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        <div className="flex flex-col items-center gap-1">
          <div className="aspect-square w-full max-w-[72px] overflow-hidden rounded-lg border border-[var(--ph-border)] bg-gradient-to-br from-[var(--ph-accent)]/20 to-[var(--ph-accent-blue)]/15 p-1.5 sm:max-w-[88px]">
            <div className="h-1.5 w-3/4 rounded bg-white/20" />
            <div className="mt-1 h-8 rounded bg-white/10" />
            <div className="mt-1 h-1 w-full rounded bg-[var(--ph-accent)]/40" />
          </div>
          <span className="font-mono text-[8px] text-[var(--ph-text-muted)] sm:text-[9px]">1080²</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="aspect-[1200/628] w-full overflow-hidden rounded-lg border border-[var(--ph-border)] bg-gradient-to-br from-[var(--ph-accent-blue)]/20 to-[var(--ph-accent)]/10 p-1 sm:p-1.5">
            <div className="flex gap-1">
              <div className="h-6 w-6 shrink-0 rounded bg-white/15" />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="h-1 w-full rounded bg-white/20" />
                <div className="h-1 w-4/5 rounded bg-white/12" />
              </div>
            </div>
            <div className="mt-1 h-4 rounded bg-[var(--ph-accent)]/35" />
          </div>
          <span className="font-mono text-[8px] text-[var(--ph-text-muted)] sm:text-[9px]">1200×628</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="aspect-[9/16] w-full max-w-[44px] overflow-hidden rounded-lg border border-[var(--ph-border)] bg-gradient-to-b from-[var(--ph-accent)]/25 to-[#0d1117] p-1 sm:max-w-[52px]">
            <div className="mx-auto h-1 w-8 rounded-full bg-white/25" />
            <div className="mt-2 h-12 rounded bg-white/10" />
            <div className="mx-auto mt-2 h-6 w-10 rounded-full bg-[var(--ph-accent)]/50" />
          </div>
          <span className="font-mono text-[8px] text-[var(--ph-text-muted)] sm:text-[9px]">9:16</span>
        </div>
      </div>
      <p className="mt-2 text-center font-mono text-[9px] text-[var(--ph-text-muted)]">
        Banner sady pro Ads &amp; sociální sítě
      </p>
    </div>
  );
}

function SupportUptimeMock() {
  const bars = [42, 58, 48, 72, 65, 88, 76, 92, 84, 96, 90, 100];
  return (
    <div
      data-support-uptime-chart
      className="mt-auto overflow-hidden rounded-xl border border-[var(--ph-border)] bg-[#0d1117]/90 p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--ph-border)] pb-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ph-text-muted)]">
            Uptime (30 dní)
          </p>
          <p className="text-xl font-extrabold tabular-nums text-[var(--ph-success)] sm:text-2xl">99.99%</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] text-[var(--ph-text-muted)]">Monitoring</p>
          <p className="text-xs font-semibold text-[var(--ph-accent)]">Live</p>
        </div>
      </div>
      <div className="mt-3 flex h-24 items-end gap-0.5 overflow-hidden sm:h-28">
        {bars.map((h, i) => (
          <div key={i} className="flex h-full min-h-0 flex-1 flex-col justify-end overflow-hidden">
            <div
              data-bento-mini-bar
              className="w-full rounded-t-[2px] bg-gradient-to-t from-[var(--ph-accent-blue)]/35 to-[var(--ph-accent)]/85"
              style={{ height: `${h}%`, transformOrigin: "bottom center" }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[9px] text-[var(--ph-text-muted)]">
        <span className="rounded border border-[var(--ph-border)] px-1.5 py-0.5">Alerts</span>
        <span className="rounded border border-[var(--ph-border)] px-1.5 py-0.5">SSL</span>
        <span className="rounded border border-[var(--ph-border)] px-1.5 py-0.5">Backups</span>
      </div>
    </div>
  );
}

export function BentoFeaturesGrid() {
  const uid = useId().replace(/:/g, "");
  const seoGradId = `seoFeat-${uid}`;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <article
        data-animate-card
        className="bento-card bento-card-fill bento-card-glow md:col-span-2"
      >
        <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ph-text)] sm:text-xl md:text-2xl">
          Weby &amp; E-shopy na míru
        </h3>
        <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-[var(--ph-text-secondary)] sm:text-[14px] md:text-[15px]">
          Neděláme šablony. Každý web stavíme na Next.js — nejrychlejším frameworku na trhu. Výsledek? Web,
          který se načte pod 1 vteřinu, vypadá unikátně a je připravený růst s vaším byznysem.
        </p>
        <DeliverBlock
          items={[
            "Unikátní design — žádný Wix, žádný WordPress",
            "Next.js + Vercel — rychlost a spolehlivost",
            "Responzivní na všech zařízeních",
            "Kontaktní formuláře, booking systémy, integrace",
            "SSL, GDPR cookie bar, právní stránky",
          ]}
        />
        <BrowserFrameMock>
          <div className="grid gap-2 sm:gap-3">
            <div
              className="h-2 max-w-[220px] rounded-md sm:h-2.5"
              style={{ background: "var(--ph-accent-gradient)" }}
            />
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2 space-y-1.5">
                <div className="h-1.5 rounded bg-white/[0.12] sm:h-2" />
                <div className="h-1.5 rounded bg-white/[0.08] sm:h-2" />
                <div className="h-1.5 w-[88%] rounded bg-white/[0.07] sm:h-2" />
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="h-10 rounded-md bg-[var(--ph-accent)]/20 ring-1 ring-[var(--ph-accent)]/30" />
                  <div className="h-10 rounded-md bg-[var(--ph-accent-blue)]/15" />
                </div>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-white/[0.08] to-transparent p-2 ring-1 ring-white/[0.08]">
                <div className="mx-auto aspect-square w-full max-w-[48px] rounded-md bg-white/10" />
                <div className="mt-2 h-2 w-full rounded bg-white/15" />
              </div>
            </div>
            <CodeSnippetTiny />
          </div>
        </BrowserFrameMock>
        </div>
      </article>

      <article data-animate-card className="bento-card bento-card-fill bento-card-glow flex flex-col">
        <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ph-text)] sm:text-xl">
          SEO &amp; Analytika
        </h3>
        <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-[var(--ph-text-secondary)]">
          Krásný web bez návštěvníků je drahá vizitka. Nastavíme vám kompletní SEO základ a analytiku, abyste
          přesně věděli odkud přicházejí zákazníci.
        </p>
        <DeliverBlock
          items={[
            "Google Search Console — napojení + monitoring pozic",
            "Google Analytics 4 — nastavení + konverzní cíle",
            "Technický SEO audit — rychlost, indexace, strukturovaná data",
            "On-page SEO — meta tagy, nadpisy, interní prolinkování",
            "Měsíční report — co funguje, co zlepšit, kam investovat",
          ]}
        />
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--ph-border)] bg-[#0d1117]/80 py-4">
            <div className="relative shrink-0">
              <svg className="h-24 w-24 -rotate-90 sm:h-28 sm:w-28" viewBox="0 0 36 36" aria-hidden>
                <defs>
                  <linearGradient id={seoGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#47d1d1" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="3"
                />
                <circle
                  data-bento-seo-ring
                  data-progress="0.94"
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke={`url(#${seoGradId})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDashoffset={2 * Math.PI * 14}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-base font-bold tabular-nums text-[var(--ph-text)] sm:text-lg">
                94
              </span>
            </div>
            <p className="mt-2 font-mono text-[10px] text-[var(--ph-text-muted)]">/ 100 Lighthouse</p>
          </div>
          <div className="min-h-0 overflow-hidden">
            <SeoKeywordsTable />
          </div>
        </div>
        </div>
      </article>

      <article data-animate-card className="bento-card bento-card-fill flex flex-col">
        <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
        <div className="mb-3 inline-flex rounded-xl border border-[var(--ph-border)] bg-white/[0.03] p-2.5">
          <IconSparkles />
        </div>
        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ph-text)] sm:text-xl">
          AI Copywriting &amp; Obsah
        </h3>
        <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-[var(--ph-text-secondary)]">
          Texty píšeme s pomocí AI, ale vždy je reviduje člověk. Výsledek? Přirozené texty v češtině, které
          prodávají a jsou optimalizované pro Google.
        </p>
        <DeliverBlock
          items={[
            "Webové texty — headlines, popisy služeb, about page",
            "Produktové popisky pro e-shopy (i hromadně)",
            "Blog články — SEO optimalizované, pravidelně",
            "Texty pro sociální sítě",
          ]}
        />
        </div>
      </article>

      <article data-animate-card className="bento-card bento-card-fill flex flex-col">
        <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
        <div className="mb-3 inline-flex rounded-xl border border-[var(--ph-border)] bg-white/[0.03] p-2.5">
          <IconCamera />
        </div>
        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ph-text)] sm:text-xl">
          Foto &amp; Video produkce
        </h3>
        <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-[var(--ph-text-secondary)]">
          Skvělý web potřebuje skvělý vizuál. Produktové fotky, promo videa i drone záběry — vše pod jednou
          střechou, nemusíte řešit dalšího dodavatele.
        </p>
        <DeliverBlock
          items={[
            "Produktové fotografie (white background, lifestyle, packshot)",
            "Promo videa do 60s (reels, web hero video)",
            "360° produktové animace",
            "Drone záběry (nemovitosti, eventy)",
          ]}
        />
        </div>
      </article>

      <article data-animate-card className="bento-card bento-card-fill flex flex-col">
        <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
        <div className="mb-3 inline-flex rounded-xl border border-[var(--ph-border)] bg-white/[0.03] p-2.5">
          <IconMotion />
        </div>
        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ph-text)] sm:text-xl">
          Animace &amp; Motion Design
        </h3>
        <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-[var(--ph-text-secondary)]">
          Oživíme váš web i vaše produkty. Od jemných hover efektů přes scroll animace až po animované bannery
          pro kampaně.
        </p>
        <DeliverBlock
          items={[
            "Scroll-triggered animace na webu",
            "Produktové animace (rotate, zoom, parallax)",
            "Animované bannery pro Google Ads & sociální sítě",
            "Micro-interakce (hover, loading, přechody)",
          ]}
        />
        <BannerFormatsMock />
        </div>
      </article>

      <article data-animate-card className="bento-card bento-card-fill bento-card-glow md:col-span-2">
        <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
        <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--ph-text)] sm:text-xl md:text-2xl">
          Správa &amp; Měsíční podpora
        </h3>
        <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-[var(--ph-text-secondary)] sm:text-[15px]">
          Po spuštění vás nenecháme na holičkách. Staráme se o váš web jako o vlastní — aktualizace, monitoring,
          vylepšování na základě dat.
        </p>
        <DeliverBlock
          items={[
            "Měsíční aktualizace obsahu (texty, fotky, produkty)",
            "Monitoring uptime 99.99% — pokud web spadne, víme o tom dřív než vy",
            "Technická podpora — opravy, úpravy, nové funkce",
            "Měsíční report — návštěvnost, konverze, SEO pozice",
            "A/B testování — testujeme co funguje lépe",
          ]}
        />
        <SupportUptimeMock />
        </div>
      </article>
    </div>
  );
}
