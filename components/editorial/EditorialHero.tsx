import { HeroServicesShowcase } from "@/components/editorial/HeroServicesShowcase";

export function EditorialHero() {
  return (
    <section className="ed-section-dark relative min-h-screen overflow-x-hidden pt-28">
      <div className="flex min-h-[calc(100vh-8rem)] flex-col justify-end px-4 pb-10 md:px-8 md:pb-14">
        <div className="mx-auto flex w-full max-w-[2000px] flex-col items-center">
          <a
            href="#kontakt"
            className="mb-10 rounded-full border border-[#F5F0EB] px-10 py-4 text-sm font-bold uppercase tracking-wide text-[#F5F0EB] transition-colors duration-300 hover:bg-[#F5F0EB] hover:text-[#0A0A0A] md:mb-14"
          >
            Pojďme si promluvit +
          </a>
        </div>
      </div>

      <HeroServicesShowcase />

      <div
        className="flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(255,255,255,0.08)] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[#999] md:px-8"
        style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
      >
        <span className="text-[#F5F0EB]">PixelHub</span>
        <span className="hidden text-center sm:inline">[Kreativní web studio]</span>
        <span>Plzeň &amp; remote</span>
      </div>
    </section>
  );
}
