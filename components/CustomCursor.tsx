"use client";

import { useEffect, useRef, useState } from "react";

const HOVER_SELECTORS = "a, button, [role='button'], summary";

const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

export function CustomCursor() {
  const outerWrapRef = useRef<HTMLDivElement>(null);
  const innerWrapRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const pos = useRef({ x: 0, y: 0 });
  const lerped = useRef({ x: 0, y: 0 });
  const hasEntered = useRef(false);

  useEffect(() => {
    const mqFine = window.matchMedia("(min-width: 768px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setEnabled(mqFine.matches && !mqReduce.matches);
    sync();
    mqFine.addEventListener("change", sync);
    mqReduce.addEventListener("change", sync);
    return () => {
      mqFine.removeEventListener("change", sync);
      mqReduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const outerWrap = outerWrapRef.current;
    const innerWrap = innerWrapRef.current;
    if (!outerWrap || !innerWrap) return;

    const onMouse = (event: MouseEvent) => {
      pos.current = { x: event.clientX, y: event.clientY };

      if (!hasEntered.current) {
        hasEntered.current = true;
        lerped.current.x = event.clientX;
        lerped.current.y = event.clientY;
        outerWrap.style.opacity = "1";
        innerWrap.style.opacity = "1";
      }
    };

    let rafId = 0;

    const tick = () => {
      lerped.current.x = lerp(lerped.current.x, pos.current.x, 0.15);
      lerped.current.y = lerp(lerped.current.y, pos.current.y, 0.15);

      outerWrap.style.transform = `translate3d(${lerped.current.x}px, ${lerped.current.y}px, 0)`;
      innerWrap.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMouse, { passive: true });

    const hoverables = Array.from(document.querySelectorAll<HTMLElement>(HOVER_SELECTORS));
    const onEnter = () => setActive(true);
    const onLeave = () => setActive(false);
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouse);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      hasEntered.current = false;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerWrapRef}
        aria-hidden
        className="custom-cursor-outer pointer-events-none fixed left-0 top-0 z-[9998] opacity-0 will-change-[transform]"
      >
        <div
          className={`relative h-5 w-5 origin-center -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[rgba(230,237,243,0.22)] transition-[transform,border-color,box-shadow] duration-300 ease-out ${
            active
              ? "scale-[2.3] border-[rgba(71,209,209,0.55)] shadow-[0_0_0_1px_rgba(59,130,246,0.25),0_0_28px_rgba(71,209,209,0.35),0_0_56px_rgba(59,130,246,0.18)]"
              : "scale-100 shadow-none"
          }`}
        />
      </div>
      <div
        ref={innerWrapRef}
        aria-hidden
        className="custom-cursor-inner pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 will-change-[transform]"
      >
        <div
          className={`relative -translate-x-1/2 -translate-y-1/2 h-[7px] w-[7px] rounded-full bg-[var(--ph-accent)] transition-[transform,opacity,box-shadow] duration-200 ease-out origin-center ${
            active
              ? "scale-[0.85] opacity-90 shadow-[0_0_16px_rgba(71,209,209,0.85)]"
              : "scale-100 opacity-100 shadow-[0_0_12px_rgba(71,209,209,0.65)]"
          }`}
        />
      </div>
    </>
  );
}
