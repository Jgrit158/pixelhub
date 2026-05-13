import { BrowserMockup } from "@/components/BrowserMockup";
import { PackageBadge } from "@/components/portfolio/PackageBadge";

const references = [
  {
    key: "nia",
    client: "NiaTattooing",
    type: "Tattoo Studio — Immersive Web",
    problem: "Studio mělo slabou online viditelnost a objednávky chodily hlavně přes zprávy.",
    solution: "Postavili jsme nový web s booking flow, galerií prací a mobilní optimalizací.",
    result: "+180% online objednávek za první měsíc",
    badge: "Immersive",
    domain: "niatattooing.cz",
    href: "https://niatattooing.cz",
    image: "/portfolio/niatattooing.png",
  },
  {
    key: "steidl",
    client: "Josef Steidl",
    type: "Realitní makléř — Full Service",
    problem: "Chyběla digitální prezentace odpovídající luxury segmentu a kvalitě nabídky.",
    solution: "Navrhli jsme prémiový web s galerií nemovitostí, dark/light režimem a napojením na portály.",
    result: "V procesu — launch Q2 2026",
    badge: "Full Service",
    domain: "josefsteidl.cz",
    href: null as string | null,
    image: "/portfolio/steidl.png",
  },
  {
    key: "jaroslavholy",
    client: "Jaroslav Holý",
    type: "Osobní portfolio — Essential",
    problem: "Původní prezentace neukazovala práci dostatečně rychle a přehledně.",
    solution: "Vytvořili jsme minimalistické portfolio s důrazem na rychlost a vizuální storytelling.",
    result: "PageSpeed 98/100",
    badge: "Essential",
    domain: "jaroslavholy.cz",
    href: "https://www.jaroslavholy.cz",
    image: "/portfolio/jaroslavholy.png",
  },
  {
    key: "lz",
    client: "LZ Brand",
    type: "E-commerce mockup",
    problem: "Značka potřebovala otestovat e-commerce směr bez velké vstupní investice.",
    solution: "Připravili jsme koncept UI/UX a vizuální směr pro rychlou validaci online prodeje.",
    result: "Mockupy — vývoj pokračuje",
    badge: "V procesu",
    domain: "lz-cz-mockup.vercel.app",
    href: "https://lz-cz-mockup.vercel.app/",
    image: "/portfolio/lz-mockup.png",
  },
] as const;

export function ReferencesGrid() {
  return (
    <div className="references-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {references.map((c) => (
        <article
          key={c.key}
          data-animate-card
          className="group/portfolio-shot reference-card bento-card flex min-h-0 flex-col overflow-hidden"
        >
          <div data-tilt-surface className="relative z-[1] flex flex-col">
            <PackageBadge label={c.badge} className="w-fit shrink-0" />

            <h3 className="mt-3 shrink-0 text-base font-extrabold tracking-[-0.02em] text-[var(--ph-text)]">
              {c.client}
            </h3>
            <p className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ph-accent)]">
              {c.type}
            </p>

            <dl className="mt-3 space-y-2 text-[13px] leading-snug">
              <div>
                <dt className="font-semibold text-[var(--ph-text)]">Problém:</dt>
                <dd className="text-[var(--ph-text-secondary)]">{c.problem}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ph-text)]">Řešení:</dt>
                <dd className="text-[var(--ph-text-secondary)]">{c.solution}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ph-text)]">Výsledek:</dt>
                <dd className="font-semibold text-[var(--ph-text)]">{c.result}</dd>
              </div>
            </dl>

            <div className="reference-browser-slot mt-4 w-full min-w-0 shrink-0">
              <BrowserMockup src={c.image} url={c.domain} alt={`Web ${c.client} — náhled`} />
            </div>

            <div className="mt-4 shrink-0">
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-sm font-semibold text-[var(--ph-accent)] underline decoration-[var(--ph-accent)]/35 underline-offset-4 transition-colors hover:text-[var(--ph-text)]"
                >
                  Navštívit web →
                </a>
              ) : (
                <span className="inline-flex text-sm font-medium text-[var(--ph-text-muted)]">Brzy online</span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
