"use client";

import { useState } from "react";
import { MegaDual } from "@/components/editorial/MegaDual";
import { BrowserMockup } from "@/components/BrowserMockup";
import { PhoneMockup } from "@/components/PhoneMockup";

type Mode = "desktop" | "mobile";

function ProjectBlock({
  year,
  title,
  url,
  imageSrc,
  imageAlt,
}: {
  year: string;
  title: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
}) {
  const [mode, setMode] = useState<Mode>("desktop");

  return (
    <article className="border-b border-[rgba(0,0,0,0.08)] py-16 last:border-0 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-[100px_minmax(0,1fr)] md:gap-12">
        <p className="font-mono text-sm text-[#666]" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
          {year}
        </p>

        <div className="min-w-0">
          <h3 className="mb-6 text-2xl font-bold tracking-tight text-[#0A0A0A] md:text-3xl">{title}</h3>

          <div
            data-portfolio-shot
            className="group/shot flex flex-col gap-6 md:flex-row md:items-start md:gap-6"
          >
            <div
              className={`min-h-0 min-w-0 overflow-hidden rounded-xl transition-all duration-500 ease-out md:flex-1 ${
                mode === "desktop" ? "md:opacity-100" : "md:opacity-70 md:scale-[0.96]"
              }`}
            >
              <div className="origin-center transition-transform duration-500 group-hover/shot:scale-[1.02]">
                <BrowserMockup
                  coverScreenshot
                  src={imageSrc}
                  url={url}
                  alt={imageAlt}
                  className="h-[min(52vw,480px)] w-full md:h-[420px]"
                />
              </div>
            </div>
            <div
              className={`mx-auto shrink-0 transition-all duration-500 ease-out md:mx-0 ${
                mode === "mobile" ? "md:scale-105" : "md:scale-95 md:opacity-80"
              }`}
            >
              <PhoneMockup src={imageSrc} alt={`${imageAlt} — mobil`} center={false} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="rounded-full border border-[rgba(0,0,0,0.12)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#0A0A0A]">
              Web
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMode("desktop")}
                className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  mode === "desktop"
                    ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#E8E4DF]"
                    : "border-[rgba(0,0,0,0.15)] text-[#666] hover:border-[#0A0A0A]"
                }`}
              >
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setMode("mobile")}
                className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  mode === "mobile"
                    ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#E8E4DF]"
                    : "border-[rgba(0,0,0,0.15)] text-[#666] hover:border-[#0A0A0A]"
                }`}
              >
                Mobile
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function EditorialSelectedWork() {
  return (
    <section id="portfolio" className="ed-section-light border-t border-[rgba(0,0,0,0.08)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto mb-16 max-w-[1200px] md:mb-24">
        <MegaDual left="Selected" right="Work" leftVariant="light-fill" rightVariant="light-outline" />
      </div>

      <div className="mx-auto max-w-[1400px]">
        <ProjectBlock
          year="2026"
          title="Nia Tattooing"
          url="niatattooing.cz"
          imageSrc="/portfolio/niatattooing.png"
          imageAlt="Nia Tattooing — web"
        />
        <ProjectBlock
          year="2025"
          title="Josef Steidl"
          url="josefsteidl.cz"
          imageSrc="/portfolio/steidl.png"
          imageAlt="Josef Steidl — web"
        />
        <ProjectBlock
          year="2025"
          title="LZ-CZ"
          url="lz-cz.cz"
          imageSrc="/portfolio/lz-mockup.png"
          imageAlt="LZ-CZ — web"
        />
        <ProjectBlock
          year="2024"
          title="Jaroslav Holý"
          url="jaroslavholy.cz"
          imageSrc="/portfolio/jaroslavholy.png"
          imageAlt="Jaroslav Holý — portfolio"
        />
      </div>
    </section>
  );
}
