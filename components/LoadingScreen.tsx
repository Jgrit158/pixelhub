"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
});

export function LoadingScreen() {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  /* Ve vývoji při HMR dokáže GSAP overlay „viset“ — domů rovnou obsah */
  const [visible, setVisible] = useState(process.env.NODE_ENV !== "development");

  useEffect(() => {
    if (process.env.NODE_ENV === "development") return;

    const root = rootRef.current;
    const bar = barRef.current;
    if (!root || !bar) return;

    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
    const tl = gsap.timeline();
    tl.to(bar, { scaleX: 1, duration: 2, ease: "power2.out" })
      .to(
        root,
        {
          y: "-100vh",
          duration: 1,
          ease: "power4.inOut",
          onStart: () => {
            root.style.pointerEvents = "none";
          },
          onComplete: () => setVisible(false),
        },
        2.5,
      );

    const failsafe = window.setTimeout(() => setVisible(false), 5200);

    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090b]"
    >
      <h1 className={`${spaceGrotesk.className} text-[60px] tracking-[0.08em] text-white`}>
        PIXELHUB
      </h1>
      <div className="mt-5 h-[2px] w-[200px] bg-white/10">
        <div ref={barRef} className="h-full w-full bg-[#ff5d3c]" />
      </div>
    </div>
  );
}
