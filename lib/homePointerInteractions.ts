import { gsap } from "gsap";

type CardState = {
  nx: number;
  ny: number;
  mx: number;
  my: number;
  hover: boolean;
};

const CARD_SELECTOR = ".bento-card[data-animate-card], .pricing-featured-shell[data-animate-card]";

function tiltTarget(card: HTMLElement) {
  return (card.querySelector("[data-tilt-surface]") as HTMLElement | null) ?? card;
}

/** Tilt na [data-tilt-surface], glow (--mouse-x/y) na kartě; magnetické CTA. Desktop ≥768px. */
export function setupHomePointerInteractions(root: HTMLElement) {
  const mqFine = window.matchMedia("(min-width: 768px)");
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const cards = Array.from(root.querySelectorAll(CARD_SELECTOR)) as HTMLElement[];
  const cardState = new Map<HTMLElement, CardState>();

  cards.forEach((el) => {
    cardState.set(el, { nx: 0, ny: 0, mx: -9999, my: -9999, hover: false });
  });

  let rafId = 0;

  const flushCards = () => {
    rafId = 0;
    if (!mqFine.matches || mqReduce.matches) return;

    cards.forEach((card) => {
      const s = cardState.get(card);
      if (!s) return;

      card.style.setProperty("--mouse-x", `${s.mx}px`);
      card.style.setProperty("--mouse-y", `${s.my}px`);

      const target = tiltTarget(card);
      if (s.hover) {
        target.style.transform = `perspective(1000px) rotateY(${s.nx * 8}deg) rotateX(${-s.ny * 8}deg) translateY(-4px)`;
      } else {
        target.style.transform = "";
      }
    });
  };

  const queueFlush = () => {
    if (rafId) return;
    rafId = requestAnimationFrame(flushCards);
  };

  const onCardMove = (e: MouseEvent, card: HTMLElement) => {
    if (!mqFine.matches || mqReduce.matches) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    cardState.set(card, { nx, ny, mx, my, hover: true });
    queueFlush();
  };

  const onCardLeave = (card: HTMLElement) => {
    cardState.set(card, {
      nx: 0,
      ny: 0,
      mx: -9999,
      my: -9999,
      hover: false,
    });
    queueFlush();
  };

  const cardCleanups: Array<() => void> = [];
  cards.forEach((card) => {
    const move = (e: MouseEvent) => onCardMove(e, card);
    const leave = () => onCardLeave(card);
    card.addEventListener("mousemove", move, { passive: true });
    card.addEventListener("mouseleave", leave);
    cardCleanups.push(() => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", leave);
      tiltTarget(card).style.transform = "";
      card.style.transform = "";
      card.style.removeProperty("--mouse-x");
      card.style.removeProperty("--mouse-y");
    });
  });

  const magnets = Array.from(document.querySelectorAll("a.btn-gradient")) as HTMLElement[];
  const RADIUS = 80;

  magnets.forEach((btn) => {
    const move = (e: MouseEvent) => {
      if (!mqFine.matches || mqReduce.matches) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > RADIUS || dist < 1) {
        gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "power2.out" });
        return;
      }
      gsap.to(btn, {
        x: dx * 0.3,
        y: dy * 0.3,
        duration: 0.28,
        ease: "power2.out",
      });
    };

    const leave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.35)" });
    };

    btn.addEventListener("mousemove", move);
    btn.addEventListener("mouseleave", leave);
    cardCleanups.push(() => {
      btn.removeEventListener("mousemove", move);
      btn.removeEventListener("mouseleave", leave);
      gsap.killTweensOf(btn);
      gsap.set(btn, { x: 0, y: 0 });
    });
  });

  const onMqChange = () => {
    if (!mqFine.matches || mqReduce.matches) {
      cards.forEach((c) => {
        tiltTarget(c).style.transform = "";
      });
      magnets.forEach((btn) => gsap.set(btn, { x: 0, y: 0 }));
    }
  };

  mqFine.addEventListener("change", onMqChange);
  mqReduce.addEventListener("change", onMqChange);

  return () => {
    cancelAnimationFrame(rafId);
    cardCleanups.forEach((fn) => fn());
    mqFine.removeEventListener("change", onMqChange);
    mqReduce.removeEventListener("change", onMqChange);
  };
}
