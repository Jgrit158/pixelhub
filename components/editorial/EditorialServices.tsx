"use client";

import { useState } from "react";
import { MegaDual } from "@/components/editorial/MegaDual";

const SERVICES: { name: string; detail: string }[] = [
  {
    name: "Web Design & Development",
    detail: "Kompletní návrh UI/UX, Next.js, výkon, přístupnost a nasazení. Od wireframů po produkční build.",
  },
  {
    name: "SEO & Analytics",
    detail: "Technické SEO, měřicí plán, Search Console, konverzní cíle a reporting, který dává smysl byznysu.",
  },
  {
    name: "AI Copywriting & obsah",
    detail: "Struktura webu, tone of voice, AI-asistované texty s finální editorskou kontrolou.",
  },
  {
    name: "Foto & video produkce",
    detail: "Produktové i lifestyle záběry, krátké spoty a střih pro web i sociální sítě.",
  },
  {
    name: "Animace & motion design",
    detail: "Micro-interakce, scroll storytelling, Lottie/GSAP — pohyb, který podporuje značku.",
  },
  {
    name: "Správa & měsíční podpora",
    detail: "Aktualizace obsahu, monitoring, zálohy, drobné úpravy a rychlá reakce na požadavky.",
  },
];

export function EditorialServices() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="sluzby" className="ed-section-dark border-t border-[rgba(255,255,255,0.08)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <MegaDual left="Services" right="Provided" leftVariant="dark-fill" rightVariant="dark-outline" className="mb-14 md:mb-20" />

        <ul className="border-t border-[rgba(255,255,255,0.1)]">
          {SERVICES.map((s, i) => {
            const open = openIndex === i;
            return (
              <li key={s.name} data-service-row className="border-b border-[rgba(255,255,255,0.1)]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="group flex w-full flex-col gap-2 py-5 text-left transition-[padding,color] duration-300 md:flex-row md:items-center md:justify-between md:py-5 md:pl-0 md:pr-0 md:hover:pl-5"
                >
                  <div className="flex w-full flex-col gap-2 md:flex-row md:items-baseline md:gap-10">
                    <span className="ed-label ed-muted-on-dark shrink-0">Service name</span>
                    <span className="font-bold text-[24px] leading-snug text-[#F5F0EB] transition-colors duration-300 group-hover:text-[#C8FF00]">
                      {s.name}
                    </span>
                  </div>
                  <span className="ed-label ed-muted-on-dark shrink-0 md:text-right">Click to get more info</span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-5 pl-0 text-base leading-relaxed text-[#999] md:max-w-[720px] md:pl-5 md:pb-6">{s.detail}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
