'use client';

import { useEffect, useRef } from 'react';

const FONT_STACK = '"Helvetica Neue", Helvetica, Arial, sans-serif';

/** Zoom + dimmer; ends with non-zero zoom slope so final phase can continue without a “stop”. */
const MAIN_MS = 1650;
/** Extra fly-out + fade of square layer while subpage is already visible */
const FINAL_MS = 370;
const FULL_MS = MAIN_MS + FINAL_MS;
/** From this fraction of MAIN_MS onward, letter layer opacity goes 1 → 0 before the final phase */
const LETTER_OPACITY_FADE_START = 0.5;

const CELL = 5;
const ZOOM_START = 0.24;
const ZOOM_END = 16;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

type Bounds = { minX: number; minY: number; maxX: number; maxY: number };

function computeAlphaBounds(img: ImageData, w: number, h: number, step = 2): Bounds {
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  const d = img.data;
  for (let y = 0; y < h; y += step) {
    const row = y * w * 4;
    for (let x = 0; x < w; x += step) {
      if (d[row + x * 4 + 3] > 40) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (minX > maxX) {
    return { minX: 0, minY: 0, maxX: w, maxY: h };
  }
  return { minX, minY, maxX, maxY };
}

export function firstServiceLetter(title: string): string {
  const t = title.trim();
  if (!t) return '?';
  const ch = [...t][0];
  return ch.toUpperCase();
}

/**
 * Main: from mid-main onward, letter layer opacity eases to 0 before the final phase; linear zoom + dimmer.
 * Final: `onRevealDetail` once; extra zoom on an already invisible letter layer (no canvas draw).
 */
export function ServiceLetterTransition({
  letter,
  onRevealDetail,
  onComplete,
}: {
  letter: string;
  onRevealDetail: () => void;
  onComplete: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const dimmerRef = useRef<HTMLDivElement>(null);
  const scaleWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finishRef = useRef(false);
  const revealedRef = useRef(false);

  useEffect(() => {
    finishRef.current = false;
    revealedRef.current = false;
    const canvas = canvasRef.current;
    const scaleWrap = scaleWrapRef.current;
    const root = rootRef.current;
    const dimmer = dimmerRef.current;
    if (!canvas || !scaleWrap || !root || !dimmer) return;

    const cvs = canvas;
    const dim = dimmer;
    const wrap = scaleWrap;

    root.style.opacity = '1';
    root.style.transition = 'none';
    dim.style.opacity = '1';
    wrap.style.opacity = '1';

    let W = Math.max(1, window.innerWidth);
    let H = Math.max(1, window.innerHeight);
    let dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2.5);

    const mask = document.createElement('canvas');
    const mctx = mask.getContext('2d');
    const ctx = cvs.getContext('2d', { alpha: true });
    if (!mctx || !ctx) return;

    const paint = ctx;
    const maskCtx = mctx;

    paint.imageSmoothingEnabled = false;

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      cvs.width = Math.max(1, Math.floor(W * dpr));
      cvs.height = Math.max(1, Math.floor(H * dpr));
      cvs.style.width = `${W}px`;
      cvs.style.height = `${H}px`;
      paint.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint.imageSmoothingEnabled = false;
    }

    function drawMask() {
      W = Math.max(1, window.innerWidth);
      H = Math.max(1, window.innerHeight);
      mask.width = W;
      mask.height = H;
      resizeCanvas();
      maskCtx.fillStyle = '#fff';
      const base = Math.min(W, H) * 0.4;
      maskCtx.font = `400 ${base}px ${FONT_STACK}`;
      maskCtx.textAlign = 'center';
      maskCtx.textBaseline = 'middle';
      maskCtx.clearRect(0, 0, W, H);
      maskCtx.fillText(letter, W / 2, H / 2 + base * 0.05);
    }

    drawMask();
    let maskData = maskCtx.getImageData(0, 0, W, H);
    let bounds = computeAlphaBounds(maskData, W, H);
    const pad = 32;

    const zoomSpan = ZOOM_END - ZOOM_START;
    /** Extra scale during final phase — linear in u so velocity stays continuous after linear main zoom. */
    const zoomBurst = zoomSpan * (FINAL_MS / MAIN_MS) * 2.25;

    const onResize = () => {
      drawMask();
      maskData = maskCtx.getImageData(0, 0, W, H);
      bounds = computeAlphaBounds(maskData, W, H);
    };
    window.addEventListener('resize', onResize);

    const start = performance.now();
    let raf = 0;
    let tailTimer = 0;
    const d = maskData.data;

    function frame(now: number) {
      const elapsed = now - start;

      if (elapsed >= FULL_MS) {
        if (!finishRef.current) {
          finishRef.current = true;
          dim.style.opacity = '0';
          wrap.style.opacity = '0';
          tailTimer = window.setTimeout(onComplete, 40);
        }
        return;
      }

      let zoom: number;
      let letterOpacity = 1;

      if (elapsed < MAIN_MS) {
        const t = elapsed / MAIN_MS;
        const eDim = easeInOutCubic(t);
        dim.style.opacity = String(1 - eDim);
        zoom = ZOOM_START + t * zoomSpan;
        if (t <= LETTER_OPACITY_FADE_START) {
          letterOpacity = 1;
        } else {
          const v = (t - LETTER_OPACITY_FADE_START) / (1 - LETTER_OPACITY_FADE_START);
          letterOpacity = 1 - easeInOutCubic(Math.min(1, v));
        }
        wrap.style.opacity = String(letterOpacity);
      } else {
        if (!revealedRef.current) {
          revealedRef.current = true;
          onRevealDetail();
        }
        dim.style.opacity = '0';
        const u = (elapsed - MAIN_MS) / FINAL_MS;
        const um = Math.min(1, u);
        zoom = ZOOM_END + um * zoomBurst;
        letterOpacity = 0;
        wrap.style.opacity = '0';
      }

      wrap.style.transform = `translateZ(0) scale(${zoom})`;

      if (letterOpacity < 0.02) {
        raf = requestAnimationFrame(frame);
        return;
      }

      paint.clearRect(0, 0, W, H);

      const time = now * 0.0026;
      const cx = W * 0.5;
      const cy = H * 0.5;
      const x0 = Math.max(0, bounds.minX - pad);
      const y0 = Math.max(0, bounds.minY - pad);
      const x1 = Math.min(W, bounds.maxX + pad);
      const y1 = Math.min(H, bounds.maxY + pad);

      for (let y = y0; y < y1; y += CELL) {
        for (let x = x0; x < x1; x += CELL) {
          const ix = Math.min(W - 1, Math.floor(x));
          const iy = Math.min(H - 1, Math.floor(y));
          const a = d[(iy * W + ix) * 4 + 3];
          if (a < 38) continue;

          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ripple = 0.5 + 0.5 * Math.sin(time * 1.15 - dist * 0.013 + x * 0.0018);
          const r = CELL * 0.45 * (0.22 + 0.78 * ripple);
          const side = 2 * r;
          const alpha = (a / 255) * (0.32 + 0.68 * ripple);
          if (alpha < 0.01) continue;
          paint.fillStyle = `rgba(255,255,255,${alpha})`;
          paint.fillRect(x - side * 0.5, y - side * 0.5, side, side);
        }
      }

      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      window.clearTimeout(tailTimer);
    };
  }, [letter, onRevealDetail, onComplete]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 950,
        background: 'transparent',
        pointerEvents: 'auto',
        overflow: 'hidden',
      }}
    >
      <div
        ref={dimmerRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: '#000',
          pointerEvents: 'none',
          willChange: 'opacity',
        }}
      />
      <div
        ref={scaleWrapRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          transformOrigin: '50% 50%',
          willChange: 'transform, opacity',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: 'block', width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
}
