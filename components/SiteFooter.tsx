const links = [
  { label: "Služby", href: "#funkce" },
  { label: "Reference", href: "#reference" },
  { label: "Ceník", href: "#cenik" },
  { label: "Kontakt", href: "#kontakt" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--ph-border)] bg-[var(--ph-bg)] py-14">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-5 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div>
          <a href="#" className="text-xl font-extrabold tracking-[-0.02em]">
            <span className="text-[var(--ph-text)]">Pixel</span>
            <span className="text-gradient-accent">Hub</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--ph-text-secondary)]">
            Next.js studio · AI obsah · měřitelný výkon.
          </p>
          <p className="mt-2 text-sm text-[var(--ph-text-muted)]">
            Jsme z Brna, pracujeme remote po celé ČR i Evropě.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--ph-text-secondary)]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[var(--ph-text)]">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-[var(--ph-text-muted)] lg:text-right">© 2026 PixelHub</p>
      </div>
    </footer>
  );
}
