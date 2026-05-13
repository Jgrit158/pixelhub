"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

type AnimatedLogoProps = {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
};

function splitLetters(text: string) {
  return text.split("");
}

export function AnimatedLogo({ compact = false, showTagline = true, className = "" }: AnimatedLogoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cubeWrapRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const separatorRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const pixelRefs = useRef<HTMLSpanElement[]>([]);
  const hubRefs = useRef<HTMLSpanElement[]>([]);
  const pulseTweenRef = useRef<gsap.core.Tween | null>(null);

  const pixelLetters = useMemo(() => splitLetters("Pixel"), []);
  const hubLetters = useMemo(() => splitLetters("Hub"), []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const cube = cubeRef.current;
    const cubeWrap = cubeWrapRef.current;
    const separator = separatorRef.current;
    if (!root || !cube || !cubeWrap || !separator) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pixelSpans = pixelRefs.current.filter(Boolean);
    const hubSpans = hubRefs.current.filter(Boolean);
    const tagline = showTagline ? taglineRef.current : null;

    const ctx = gsap.context(() => {
      gsap.set(cube, { rotateY: -180, scale: 0, opacity: 0, transformPerspective: 700 });
      gsap.set(separator, { scaleY: 0, transformOrigin: "top center" });
      gsap.set([...pixelSpans, ...hubSpans], { x: -20, opacity: 0 });
      if (tagline) gsap.set(tagline, { y: 5, opacity: 0 });

      if (!reduce) {
        const tl = gsap.timeline({ delay: 0.25 });
        tl.to(cube, { rotateY: 0, scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }, 0)
          .to(separator, { scaleY: 1, duration: 0.4, ease: "power2.out" }, 0.4)
          .to(pixelSpans, { x: 0, opacity: 1, stagger: 0.05, duration: 0.5, ease: "power3.out" }, 0.6)
          .to(hubSpans, { x: 0, opacity: 1, stagger: 0.05, duration: 0.5, ease: "power3.out" }, 0.8);
        if (tagline) tl.to(tagline, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }, 1.2);

        gsap.to(cube, { rotateY: "+=360", duration: 8, repeat: -1, ease: "none" });
        pulseTweenRef.current = gsap.fromTo(
          cubeWrap,
          { boxShadow: "0 0 15px rgba(71,209,209,0.3)" },
          {
            boxShadow: "0 0 22px rgba(71,209,209,0.6)",
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
        );
      } else {
        gsap.set(cube, { rotateY: 0, scale: 1, opacity: 1 });
        gsap.set(separator, { scaleY: 1 });
        gsap.set([...pixelSpans, ...hubSpans], { x: 0, opacity: 1 });
        if (tagline) gsap.set(tagline, { y: 0, opacity: 1 });
      }
    }, root);

    return () => {
      pulseTweenRef.current?.kill();
      pulseTweenRef.current = null;
      ctx.revert();
    };
  }, [showTagline]);

  const handleEnter = () => {
    const root = rootRef.current;
    const cube = cubeRef.current;
    const cubeWrap = cubeWrapRef.current;
    if (!root || !cube || !cubeWrap) return;
    gsap.to(root, { scale: 1.05, duration: 0.3, ease: "power2.out" });
    gsap.fromTo(cube, { rotateY: 0 }, { rotateY: 360, duration: 0.6, ease: "power2.inOut" });
    gsap.to(cubeWrap, {
      boxShadow: "0 0 25px rgba(71,209,209,0.5)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleLeave = () => {
    const root = rootRef.current;
    const cubeWrap = cubeWrapRef.current;
    if (!root || !cubeWrap) return;
    gsap.to(root, { scale: 1, duration: 0.25, ease: "power2.out" });
    gsap.to(cubeWrap, {
      boxShadow: "0 0 15px rgba(71,209,209,0.3)",
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={rootRef}
      className={`animated-logo ${compact ? "animated-logo--compact" : ""} ${className}`.trim()}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      aria-label="PixelHub"
      role="img"
    >
      <div ref={cubeWrapRef} className="animated-logo-cube-wrap">
        <div ref={cubeRef} className="animated-logo-cube">
          <div className="cube-face front" />
          <div className="cube-face top" />
          <div className="cube-face right" />
        </div>
      </div>

      <div ref={separatorRef} className="animated-logo-separator" />

      <div className="animated-logo-text">
        <span className="animated-logo-word animated-logo-pixel">
          {pixelLetters.map((letter, i) => (
            <span
              key={`p-${i}`}
              ref={(el) => {
                pixelRefs.current[i] = el as HTMLSpanElement;
              }}
            >
              {letter}
            </span>
          ))}
        </span>
        <span className="animated-logo-word animated-logo-hub">
          {hubLetters.map((letter, i) => (
            <span
              key={`h-${i}`}
              ref={(el) => {
                hubRefs.current[i] = el as HTMLSpanElement;
              }}
            >
              {letter}
            </span>
          ))}
        </span>
        {showTagline ? (
          <p ref={taglineRef} className="animated-logo-tagline">
            CREATIVE WEB STUDIO
          </p>
        ) : null}
      </div>
    </div>
  );
}
