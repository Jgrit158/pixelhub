import { MegaSingle } from "@/components/editorial/MegaDual";

const accent = "#C8FF00";

const tiers = [
  {
    name: "Essential",
    price: "od 15 000 Kč",
    highlight: false,
    items: ["Jednostránkový nebo malý web", "Responzivní šablona", "Základní SEO nastavení", "Kontaktní formulář", "Nasazení a školení"],
  },
  {
    name: "Immersive",
    price: "od 35 000 Kč",
    highlight: true,
    items: ["Vícestránkový web / malý e‑shop", "Custom UI a animace", "Copy včetně AI návrhů", "Analytika a měření", "2 kola revizí"],
  },
  {
    name: "Full Service",
    price: "od 80 000 Kč",
    highlight: false,
    items: ["Komplexní produkt nebo brand web", "Motion & vizuální storytelling", "SEO + obsahová strategie", "Foto / video koordinace", "Prioritní podpora"],
  },
];

export function EditorialPricing() {
  return (
    <section className="ed-section-light border-t border-[rgba(0,0,0,0.08)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto mb-14 max-w-[1200px] md:mb-20">
        <MegaSingle text="Pricing" variant="light-outline" />
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
        {tiers.map((t) => (
          <div key={t.name} className="flex flex-col border-t border-[rgba(0,0,0,0.12)] pt-6">
            <h3
              className={`text-xl font-bold uppercase tracking-tight md:text-2xl ${t.highlight ? "" : "text-[#0A0A0A]"}`}
              style={t.highlight ? { color: accent } : undefined}
            >
              {t.name}
            </h3>
            <p className="mt-2 font-mono text-sm text-[#666]" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
              {t.price}
            </p>
            <ul className="mt-8 flex flex-col gap-0">
              {t.items.map((line) => (
                <li
                  key={line}
                  className="border-b border-[rgba(0,0,0,0.08)] py-3 text-[15px] font-medium leading-snug text-[#0A0A0A] last:border-0"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
