import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function attachEditorialAnimations(root: HTMLElement, counterEl: HTMLElement | null) {
  const reduced = prefersReducedMotion();

  const counterSt = ScrollTrigger.create({
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      if (!counterEl) return;
      const v = Math.min(100, Math.max(0, Math.round(self.progress * 100)));
      counterEl.textContent = String(v).padStart(3, "0");
    },
  });

  if (reduced) {
    gsap.set(root.querySelectorAll("[data-ed-letter]"), { clearProps: "all" });
    return () => {
      counterSt.kill();
    };
  }

  const ctx = gsap.context(() => {
    root.querySelectorAll("[data-ed-mega]").forEach((block) => {
      const letters = block.querySelectorAll("[data-ed-letter]");
      if (!letters.length) return;
      gsap.fromTo(
        letters,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.018,
          scrollTrigger: {
            trigger: block,
            start: "top 84%",
            toggleActions: "play none none none",
          },
        },
      );
    });

    const heroShowcase = root.querySelector("#hero-showcase");
    const heroServiceRows = root.querySelectorAll("[data-hero-service-row]");
    if (heroShowcase && heroServiceRows.length) {
      gsap.fromTo(
        heroServiceRows,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.15,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: heroShowcase,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        },
      );
    }

    const servicesBlock = root.querySelector("#sluzby");
    const serviceRows = root.querySelectorAll("[data-service-row]");
    if (servicesBlock && serviceRows.length) {
      gsap.from(serviceRows, {
        x: -28,
        autoAlpha: 0,
        duration: 0.52,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: servicesBlock,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });
    }

    root.querySelectorAll("[data-portfolio-shot]").forEach((el) => {
      gsap.fromTo(
        el,
        { x: 72, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        },
      );
      gsap.to(el, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    const visual = root.querySelector("#visual-work");
    const cells = root.querySelectorAll("[data-visual-cell]");
    if (visual && cells.length) {
      gsap.from(cells, {
        y: 40,
        autoAlpha: 0,
        duration: 0.62,
        stagger: { each: 0.055, from: "random" },
        ease: "power2.out",
        scrollTrigger: {
          trigger: visual,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });
    }
  }, root);

  return () => {
    counterSt.kill();
    ctx.revert();
  };
}
