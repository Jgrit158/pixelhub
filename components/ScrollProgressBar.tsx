"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(bar, { scaleX: 1, transformOrigin: "left center" });
      return undefined;
    }

    const tween = gsap.fromTo(
      bar,
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div
      className="scroll-progress-track pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[2px] overflow-hidden bg-[var(--ph-border)]"
      aria-hidden
    >
      <div
        ref={barRef}
        className="scroll-progress-fill h-full w-full will-change-transform"
        style={{
          transform: "scaleX(0)",
          transformOrigin: "left center",
          background: "var(--ph-accent-gradient)",
        }}
      />
    </div>
  );
}
