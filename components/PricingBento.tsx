const plans = [
  {
    title: "Essential",
    price: "od 15 000 Kč",
    idealFor: "Ideální pro: kavárny, freelancery, startupy bez webu",
    items: [
      "1–5 stránek",
      "Responzivní design",
      "AI copy v1",
      "Základní SEO",
      "Hosting Vercel",
      "Základní produktové fotky (až 10ks)",
      "Dodání 5–10 dní",
    ],
    cta: "Vybrat Essential",
    featured: false,
  },
  {
    title: "Immersive",
    price: "od 35 000 Kč",
    idealFor: "Ideální pro: e-shopy, restaurace, kreativní studia",
    items: [
      "5–10 stránek",
      "Animace & interaktivní prvky",
      "Pokročilý SEO + Search Console + Analytics",
      "Produktové fotky (30ks) + 1 promo video",
      "Produktové animace",
      "Multijazyčnost",
      "Dodání 10–20 dní",
    ],
    cta: "Vybrat Immersive",
    featured: true,
  },
  {
    title: "Full Service",
    price: "od 80 000 Kč",
    idealFor: "Ideální pro: zavedené firmy, luxury brandy, tech companies",
    items: [
      "10+ stránek",
      "Prémiový design na míru",
      "Kompletní SEO strategie + reporting",
      "Kompletní foto/video produkce",
      "Pokročilé animace & motion",
      "Drone záběry",
      "Měsíční správa",
      "Dodání 20–30 dní",
    ],
    cta: "Vybrat Full Service",
    featured: false,
  },
];

export function PricingBento() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan) =>
        plan.featured ? (
          <div key={plan.title} data-animate-card className="pricing-featured-shell relative rounded-2xl">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden>
              <div className="absolute left-1/2 top-1/2 h-[240%] w-[240%] -translate-x-1/2 -translate-y-1/2">
                <div className="pricing-featured-spin-layer h-full w-full" />
              </div>
            </div>
            <span className="font-mono absolute -top-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[var(--ph-border)] bg-[var(--ph-card)] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ph-accent)]">
              Nejoblíbenější
            </span>
            <article className="relative z-10 m-[2px] flex min-h-0 flex-col rounded-[14px] bg-[var(--ph-card)] p-7 pt-10 transition-colors hover:bg-[var(--ph-card-hover)] md:p-8 md:pt-11">
              <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
              <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[var(--ph-text)]">{plan.title}</h3>
              <p className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-[var(--ph-text)]">{plan.price}</p>
              <p className="mt-3 text-[13px] leading-snug text-[var(--ph-accent)]">{plan.idealFor}</p>
              <ul className="mt-6 flex-1 space-y-2.5 overflow-hidden text-sm leading-snug text-[var(--ph-text-secondary)]">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ph-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#kontakt"
                className="btn-gradient mt-9 inline-flex justify-center rounded-full py-3.5 text-center text-sm"
              >
                {plan.cta}
              </a>
              </div>
            </article>
          </div>
        ) : (
          <article key={plan.title} data-animate-card className="bento-card flex min-h-0 flex-col overflow-hidden">
            <div data-tilt-surface className="relative z-[1] flex min-h-0 h-full flex-col">
            <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[var(--ph-text)]">{plan.title}</h3>
            <p className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-[var(--ph-text)]">{plan.price}</p>
            <p className="mt-3 text-[13px] leading-snug text-[var(--ph-text-secondary)]">{plan.idealFor}</p>
            <ul className="mt-6 flex-1 space-y-2.5 overflow-hidden text-sm leading-snug text-[var(--ph-text-secondary)]">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ph-text-muted)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#kontakt"
              className="mt-9 inline-flex justify-center rounded-full border border-[var(--ph-border)] bg-transparent py-3.5 text-center text-sm font-semibold text-[var(--ph-text)] transition-colors hover:border-[var(--ph-border-hover)] hover:bg-[var(--ph-card-hover)]"
            >
              {plan.cta}
            </a>
            </div>
          </article>
        ),
      )}
    </div>
  );
}
