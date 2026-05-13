"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/** Poměr logo.png 1024×682 — výška v navigaci 40px */
const NAV_LOGO_H = 40;
const NAV_LOGO_W = Math.round((1024 / 682) * NAV_LOGO_H);

export function NavLogo() {
  const [useImage, setUseImage] = useState(true);
  const innerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inner = innerRef.current;
    if (!inner || reduceMotion) return;

    const target = inner.querySelector<HTMLElement>("[data-logo-media]");
    if (!target) return;

    gsap.killTweensOf(target);
    gsap.set(target, { opacity: 0, filter: "blur(10px)" });
    gsap.to(target, {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.5,
      ease: "power2.out",
    });

    return () => {
      gsap.killTweensOf(target);
    };
  }, [useImage]);

  return (
    <a
      href="#"
      className="nav-logo-link group relative inline-flex shrink-0 items-center py-1 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ph-accent)]/50"
    >
      <span
        ref={innerRef}
        className="nav-logo-inner relative isolate inline-flex origin-center overflow-visible"
      >
        <span
          className="nav-logo-glow-layer pointer-events-none absolute inset-[-10px] z-0 rounded-xl"
          aria-hidden
        />
        {useImage ? (
          <Image
            data-logo-media
            src="/logo.png"
            alt="PixelHub"
            width={NAV_LOGO_W}
            height={NAV_LOGO_H}
            className="nav-logo-img relative z-[1] h-[40px] w-auto select-none"
            draggable={false}
            priority
            onError={() => setUseImage(false)}
          />
        ) : (
          <span
            data-logo-media
            className="relative z-[1] inline-flex items-baseline gap-0 font-extrabold tracking-[-0.02em]"
          >
            <span className="text-[24px] text-[var(--ph-text)]">Pixel</span>
            <span className="text-[24px] text-gradient-accent">Hub</span>
          </span>
        )}
      </span>
    </a>
  );
}
