const steps = [
  {
    n: "01",
    title: "Konzultace (zdarma)",
    desc: "Zavoláme si na 30 minut. Probereme váš projekt, cíle, rozpočet. Bez závazků.",
  },
  {
    n: "02",
    title: "Návrh & Strategie",
    desc: "Připravíme wireframe, navrhneme strukturu, vybereme vizuální směr. Vy schválíte.",
  },
  {
    n: "03",
    title: "Vývoj & Obsah",
    desc: "Stavíme web, píšeme texty, fotíme produkty. Průběžně vám ukazujeme pokrok na testovací URL.",
  },
  {
    n: "04",
    title: "Spuštění & Optimalizace",
    desc: "Nasadíme web, napojíme analytics a Search Console. Pak ladíme na základě dat.",
  },
];

const dotPositionsPct = [14.5, 38.5, 62.5, 86.5];

export function ProcessTimeline() {
  return (
    <div className="relative pt-2 md:pt-8">
      <div
        className="pointer-events-none absolute left-[6%] right-[6%] top-[18px] hidden h-px bg-[var(--ph-border)] md:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-[6%] right-[6%] top-[18px] hidden h-0 md:block"
        aria-hidden
      >
        {dotPositionsPct.map((left, i) => (
          <span
            key={i}
            className="timeline-dot absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--ph-bg)] bg-[var(--ph-accent)] shadow-[0_0_14px_rgba(71,209,209,0.55)]"
            style={{ left: `${left}%` }}
          />
        ))}
      </div>

      <div className="relative grid gap-4 md:grid-cols-4 md:gap-3">
        {steps.map((s) => (
          <article key={s.n} data-animate-card className="bento-card min-h-0 overflow-hidden">
            <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-[var(--ph-accent)]">
              {s.n}
            </p>
            <h3 className="mt-3 text-base font-extrabold leading-snug tracking-[-0.02em] text-[var(--ph-text)] md:text-lg">
              {s.title}
            </h3>
            <p className="mt-2 text-[13px] leading-snug text-[var(--ph-text-secondary)]">{s.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
