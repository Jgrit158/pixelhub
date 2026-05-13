import PixelHero from "@/components/PixelHero";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import ServicesSection from "@/components/ServicesSection";
import SelectedWork from "@/components/SelectedWork";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main style={{ background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      <Navigation />
      <PixelHero />
      <ServicesSection />
      <SelectedWork />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
