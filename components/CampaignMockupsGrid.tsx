import { PortfolioVisualGallery } from "@/components/PortfolioVisualGallery";

export function CampaignMockupsGrid() {
  return (
    <>
      <PortfolioVisualGallery />

      <div className="mx-auto mt-10 max-w-[760px] text-center">
        <p className="text-[15px] leading-relaxed text-[var(--ph-text-secondary)]">
          Tohle je jen ochutnávka. Každý projekt řešíme komplexně — od strategie přes design a fotky až po finální
          nasazení.
        </p>
      </div>
    </>
  );
}
