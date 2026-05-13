"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | null = null;

    const tickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };

    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on("scroll", ScrollTrigger.update);

      ScrollTrigger.scrollerProxy(document.documentElement, {
        scrollTop(value) {
          if (typeof value === "number" && lenis) {
            lenis.scrollTo(value, { immediate: true });
          }
          return lenis ? lenis.scroll : window.scrollY || document.documentElement.scrollTop;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
            right: window.innerWidth,
            bottom: window.innerHeight,
          } as DOMRect;
        },
      });

      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
    } catch {
      return;
    }

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      ScrollTrigger.scrollerProxy(document.documentElement);
      ScrollTrigger.refresh();
    };
  }, []);

  return null;
}
