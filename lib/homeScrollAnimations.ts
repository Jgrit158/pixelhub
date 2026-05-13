import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SEO_R_HERO = 17;
const CIRC_HERO = 2 * Math.PI * SEO_R_HERO;

function revealReducedMotion(root: HTMLElement) {
  gsap.set(
    "[data-hero-badge],[data-hero-headline],[data-hero-lead],[data-hero-cta],[data-hero-visual],[data-nav],[data-nav-band]",
    { opacity: 1, x: 0, y: 0, clearProps: "transform,opacity" },
  );
  gsap.set("[data-hero-text-col],[data-parallax-orbs],[data-hero-visual-shift]", {
    y: 0,
    clearProps: "transform",
  });
  gsap.set("[data-hero-bar]", { scaleY: 1, transformOrigin: "bottom center" });
  gsap.set("[data-hero-seo-ring]", {
    strokeDashoffset: CIRC_HERO * (1 - 0.94),
    clearProps: "opacity",
  });
  gsap.set("[data-animate-card]", {
    opacity: 1,
    y: 0,
    clearProps: "transform,opacity",
  });
  gsap.set("[data-stat-parallax]", { y: 0, clearProps: "transform" });
  gsap.set("[data-tilt-surface]", { clearProps: "transform" });
  gsap.set("[data-scroll-heading],[data-split-word]", {
    opacity: 1,
    x: 0,
    y: 0,
    clearProps: "transform,opacity",
  });
  gsap.set("[data-gallery-cell]", { opacity: 1, y: 0, clearProps: "transform,opacity" });
  root.querySelectorAll("[data-stat-count]").forEach((node) => {
    const el = node as HTMLElement;
    const to = Number(el.dataset.to ?? 0);
    const prefix = el.dataset.prefix ?? "";
    const suffix = el.dataset.suffix ?? "";
    el.textContent = `${prefix}${to}${suffix}`;
  });
  root.querySelectorAll("[data-bento-seo-ring]").forEach((node) => {
    const circle = node as SVGCircleElement;
    const r = Number(circle.getAttribute("r") ?? 14);
    const circ = 2 * Math.PI * r;
    const progress = Number(circle.dataset.progress ?? 0.94);
    circle.setAttribute("stroke-dasharray", `${circ}`);
    circle.setAttribute("stroke-dashoffset", `${circ * (1 - progress)}`);
  });
  gsap.set("[data-bento-mini-bar]", { scaleY: 1, transformOrigin: "bottom center" });
  gsap.set("[data-nav-band-glow]", { xPercent: 0, opacity: 0.7, clearProps: "transform,opacity" });
  gsap.set("[data-cta-block],[data-cta-block] > *", {
    opacity: 1,
    y: 0,
    clearProps: "transform,opacity",
  });
}

function attachHeadingGroups(root: HTMLElement) {
  root.querySelectorAll("[data-heading-group]").forEach((group) => {
    const section = group.closest("section") ?? group;
    const plain = group.querySelectorAll<HTMLElement>(":scope [data-scroll-heading]");
    const splits = group.querySelectorAll("[data-split-word]");

    if (plain.length) {
      gsap.fromTo(
        plain,
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "+=110%",
            scrub: 0.45,
          },
        },
      );
    }

    if (splits.length) {
      gsap.fromTo(
        splits,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "+=120%",
            scrub: 0.5,
          },
        },
      );
    }
  });
}

function attachPortfolioGalleryReveal(root: HTMLElement) {
  const el = root.querySelector("#visual-gallery");
  if (!el) return;
  const cells = el.querySelectorAll("[data-gallery-cell]");
  if (!cells.length) return;
  gsap.fromTo(
    cells,
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true,
      },
    },
  );
}

function attachCardReveal(selector: string, stagger = 0.1) {
  const trigger = document.querySelector(selector);
  if (!trigger) return;
  const cards = trigger.querySelectorAll("[data-animate-card]");
  if (!cards.length) return;
  const targets = Array.from(cards).map((c) => {
    const inner = (c as HTMLElement).querySelector("[data-tilt-surface]");
    return (inner ?? c) as HTMLElement;
  });
  gsap.fromTo(
    targets,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top 88%",
        end: "+=140%",
        scrub: 0.45,
      },
    },
  );
}

function attachStatCountUps(root: HTMLElement) {
  root.querySelectorAll("[data-stat-count]").forEach((el) => {
    const htmlEl = el as HTMLElement;
    const to = Number(htmlEl.dataset.to ?? 0);
    const from = Number(htmlEl.dataset.from ?? 0);
    const prefix = htmlEl.dataset.prefix ?? "";
    const suffix = htmlEl.dataset.suffix ?? "";
    const obj = { v: from };
    gsap.to(obj, {
      v: to,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: htmlEl.closest("[data-stat-card]"),
        start: "top 88%",
        once: true,
      },
      onUpdate: () => {
        htmlEl.textContent = `${prefix}${Math.round(obj.v)}${suffix}`;
      },
    });
  });
}

function attachHeroChartAnimations(root: HTMLElement, heroDelay: number) {
  const bars = root.querySelectorAll("[data-hero-bar]");
  if (bars.length) {
    gsap.fromTo(
      bars,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 0.9,
        stagger: 0.048,
        ease: "power2.out",
        delay: heroDelay + 0.55,
        transformOrigin: "bottom center",
      },
    );
  }

  const ring = root.querySelector("[data-hero-seo-ring]");
  if (ring) {
    const progress = 0.94;
    gsap.fromTo(
      ring,
      { strokeDashoffset: CIRC_HERO },
      {
        strokeDashoffset: CIRC_HERO * (1 - progress),
        duration: 2,
        ease: "power2.out",
        delay: heroDelay + 0.75,
      },
    );
  }
}

function attachBentoSeoRings(root: HTMLElement) {
  root.querySelectorAll("[data-bento-seo-ring]").forEach((node) => {
    const circle = node as SVGCircleElement;
    const r = Number(circle.getAttribute("r") ?? 14);
    const circ = 2 * Math.PI * r;
    const progress = Number(circle.dataset.progress ?? 0.94);
    circle.setAttribute("stroke-dasharray", `${circ}`);
    gsap.fromTo(
      circle,
      { strokeDashoffset: circ },
      {
        strokeDashoffset: circ * (1 - progress),
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: circle.closest("[data-animate-card]") ?? circle,
          start: "top 80%",
          once: true,
        },
      },
    );
  });
}

function attachMiniBars(
  root: HTMLElement,
  selector: string,
  stagger: number,
) {
  root.querySelectorAll(selector).forEach((container) => {
    const bars = container.querySelectorAll("[data-bento-mini-bar]");
    if (!bars.length) return;
    gsap.fromTo(
      bars,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 0.6,
        stagger,
        ease: "power2.out",
        transformOrigin: "bottom center",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          once: true,
        },
      },
    );
  });
}

function attachCta(root: HTMLElement) {
  const block = root.querySelector("[data-cta-block]");
  if (!block) return;
  gsap.fromTo(
    block.children,
    { y: 32, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      stagger: 0.08,
      ease: "none",
      scrollTrigger: {
        trigger: "#kontakt",
        start: "top 78%",
        end: "+=100%",
        scrub: 0.45,
      },
    },
  );
}

/** Parallax + stat strip — vrátí revert pro gsap.matchMedia */
export function attachParallaxScroll(root: HTMLElement) {
  const hero = root.querySelector("main > section:first-of-type");
  const strip = root.querySelector("#stat-strip");
  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    if (hero) {
      const visualShift = root.querySelector("[data-hero-visual-shift]");
      const textCol = root.querySelector("[data-hero-text-col]");
      const orbs = root.querySelector("[data-parallax-orbs]");

      if (visualShift) {
        gsap.to(visualShift, {
          y: -50,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (textCol) {
        gsap.to(textCol, {
          y: -95,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (orbs) {
        gsap.to(orbs, {
          y: 100,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }

    if (strip) {
      const inners = strip.querySelectorAll("[data-stat-parallax]");
      inners.forEach((inner, i) => {
        const amt = -22 - i * 7;
        gsap.to(inner, {
          y: amt,
          ease: "none",
          scrollTrigger: {
            trigger: strip,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }

    return () => {};
  });

  mm.add("(max-width: 767px)", () => {
    if (hero) {
      const visualShift = root.querySelector("[data-hero-visual-shift]");
      const textCol = root.querySelector("[data-hero-text-col]");
      const orbs = root.querySelector("[data-parallax-orbs]");
      const light = {
        ease: "none" as const,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      };
      if (visualShift) gsap.to(visualShift, { y: -18, ...light });
      if (textCol) gsap.to(textCol, { y: -28, ...light });
      if (orbs) gsap.to(orbs, { y: 48, ...light });
    }

    if (strip) {
      const inners = strip.querySelectorAll("[data-stat-parallax]");
      inners.forEach((inner, i) => {
        gsap.to(inner, {
          y: -10 - i * 4,
          ease: "none",
          scrollTrigger: {
            trigger: strip,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }

    return () => {};
  });

  return () => {
    mm.revert();
  };
}

export function createHomeAnimationContext(root: HTMLElement, heroDelay: number) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) {
    const ctx = gsap.context(() => {
      revealReducedMotion(root);
    }, root);
    return ctx;
  }

  const ctx = gsap.context(() => {
    attachHeroChartAnimations(root, heroDelay);

    attachHeadingGroups(root);

    attachStatCountUps(root);

    attachCardReveal("#stat-strip");
    attachCardReveal("#funkce");
    attachCardReveal("#proces");
    attachCardReveal("#reference");
    attachPortfolioGalleryReveal(root);
    attachCardReveal("#cenik");

    attachBentoSeoRings(root);

    attachMiniBars(root, "[data-support-uptime-chart]", 0.08);

    attachCta(root);

    gsap.set("[data-hero-badge],[data-hero-headline],[data-hero-lead],[data-hero-cta]", {
      opacity: 0,
      y: 30,
    });
    gsap.set("[data-hero-visual]", { opacity: 0, x: 56 });
    gsap.set("[data-nav]", { opacity: 0 });
    gsap.set("[data-nav-band]", { opacity: 0, y: -10 });

    gsap.to("[data-hero-badge],[data-hero-headline],[data-hero-lead],[data-hero-cta]", {
      opacity: 1,
      y: 0,
      duration: 0.78,
      stagger: 0.12,
      ease: "power3.out",
      delay: heroDelay,
    });

    gsap.to("[data-hero-visual]", {
      opacity: 1,
      x: 0,
      duration: 0.95,
      ease: "power3.out",
      delay: heroDelay + 0.18,
    });

    gsap.to("[data-nav]", {
      opacity: 1,
      duration: 0.55,
      ease: "power2.out",
      delay: heroDelay + 0.04,
    });

    gsap.to("[data-nav-band]", {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: "power3.out",
      delay: heroDelay + 0.08,
    });

    gsap.to("[data-nav-band-glow]", {
      xPercent: 16,
      opacity: 0.95,
      duration: 3.4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: heroDelay + 0.3,
    });
  }, root);

  return ctx;
}
