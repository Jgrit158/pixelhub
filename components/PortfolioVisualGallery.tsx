"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import { VISUAL_GALLERY_ITEMS, type GalleryCell } from "@/lib/portfolioMedia";

function GalleryVideo({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  const onEnter = useCallback(() => {
    void ref.current?.play().catch(() => {});
  }, []);

  const onLeave = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    try {
      v.currentTime = 0;
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <video
      ref={ref}
      className="portfolio-gallery-media h-full w-full object-cover transition-[transform,filter] duration-[400ms] ease-out group-hover:scale-[1.03] group-hover:brightness-110"
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    />
  );
}

function GalleryCell({ cell }: { cell: GalleryCell }) {
  const src = `/portfolio/${cell.file}`;
  const caption = cell.caption;

  return (
    <div
      data-gallery-cell
      className="group relative col-span-1 min-h-0 aspect-[4/5] overflow-hidden rounded-xl bg-[#0a0a0a]"
    >
      <div className="absolute inset-0 overflow-hidden rounded-xl">
        {cell.kind === "video" ? (
          <GalleryVideo src={src} alt={caption} />
        ) : (
          <Image
            src={src}
            alt={caption}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="portfolio-gallery-media object-cover transition-[transform,filter] duration-[400ms] ease-out group-hover:scale-[1.03] group-hover:brightness-110"
          />
        )}
      </div>

      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-[400ms] ease-out group-hover:opacity-100"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)",
        }}
      />

      <p className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] translate-y-2 px-3 pb-3 pt-8 text-left text-[12px] font-semibold leading-snug text-white opacity-0 transition-all duration-[400ms] ease-out group-hover:translate-y-0 group-hover:opacity-100 md:text-[13px]">
        {caption}
      </p>
    </div>
  );
}

export function PortfolioVisualGallery() {
  return (
    <div
      id="visual-gallery"
      className="grid auto-rows-auto grid-cols-1 gap-2 md:grid-cols-3"
    >
      {VISUAL_GALLERY_ITEMS.map((cell) => (
        <GalleryCell key={cell.file} cell={cell} />
      ))}
    </div>
  );
}
