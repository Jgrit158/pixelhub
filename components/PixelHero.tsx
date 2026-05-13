'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// ─── Pixel Grid WebGL Animation ───────────────────────────────────────────────
// Tisíce čtverečků v mřížce na černém pozadí.
// Myš deformuje tvar → tekuté vlny + motion blur efekt.
// Scroll trigger: 2 texty se postupně odkrývají.
// ──────────────────────────────────────────────────────────────────────────────

export default function PixelHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });
  const animFrameRef = useRef<number>(0);
  const scrollRef = useRef(0);
  const [scrollStep, setScrollStep] = useState(0); // 0 = default, 1 = první text, 2 = druhý text

  // ── Scroll handler ────────────────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      scrollRef.current = y;
      if (y < 80) setScrollStep(0);
      else if (y < 220) setScrollStep(1);
      else setScrollStep(2);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Mouse handler ─────────────────────────────────────────────────────────
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      targetMouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // ── Canvas animation ──────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    // Grid parametry
    const COLS = 52;
    const ROWS = 52;
    const GAP = 1.5; // mezera mezi pixely

    // Noise (Simplex-like pomocí sin/cos)
    const noise = (x: number, y: number, t: number) => {
      return (
        Math.sin(x * 2.1 + t * 0.7) *
        Math.cos(y * 1.8 - t * 0.5) *
        0.5 +
        Math.sin(x * 3.3 - y * 2.7 + t * 1.1) * 0.3 +
        Math.sin((x + y) * 1.5 + t * 0.9) * 0.2
      );
    };

    let t = 0;

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;

      // Soft trail (motion blur)
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(0, 0, W, H);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Lerp myši (plynulost)
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.06;

      const cellW = W / COLS;
      const cellH = H / ROWS;
      const pixSize = Math.min(cellW, cellH) - GAP;

      for (let col = 0; col < COLS; col++) {
        for (let row = 0; row < ROWS; row++) {
          // Normalizované pozice [0..1]
          const nx = col / (COLS - 1);
          const ny = row / (ROWS - 1);

          // Vzdálenost od středu (oválná maska)
          const cx = nx - 0.5;
          const cy = ny - 0.5;
          const distCenter = Math.sqrt(cx * cx * 0.8 + cy * cy * 1.2);

          // Vzdálenost od myši
          const dmx = nx - mx;
          const dmy = ny - my;
          const distMouse = Math.sqrt(dmx * dmx + dmy * dmy);

          // Noise pole
          const n = noise(nx * 4, ny * 4, t);

          // Displacement od myši
          const mouseForce = Math.max(0, 1 - distMouse * 3.5);
          const dispX = dmx * mouseForce * 22;
          const dispY = dmy * mouseForce * 22;

          // Základní pozice pixelu
          const baseX = col * cellW + cellW / 2;
          const baseY = row * cellH + cellH / 2;

          // Přidej noise + mouse displacement
          const px = baseX + dispX + n * 6;
          const py = baseY + dispY + n * 8;

          // Oválná maska — pixely na okrajích mizí a létají
          const edgeFade = Math.max(0, 1 - distCenter * 2.2 + n * 0.3);
          if (edgeFade <= 0) continue;

          // Jasnost: střed světlejší, okraje tmavší
          const brightness = edgeFade * (0.4 + Math.abs(n) * 0.6 + mouseForce * 0.5);
          const alpha = Math.min(1, brightness * (0.5 + Math.abs(n)));

          // Rozměr pixelu — větší u myši
          const size = pixSize * (0.4 + edgeFade * 0.6 + mouseForce * 0.8);

          // Barva: čistě bílá/šedá na černém
          const light = Math.floor(brightness * 255);
          ctx.fillStyle = `rgba(${light},${light},${light},${alpha.toFixed(2)})`;

          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }

      t += 0.012;
      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Levá polovina: animace ── */}
      <div
        style={{
          position: 'relative',
          width: '50%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      </div>

      {/* ── Pravá polovina: texty ── */}
      <div
        style={{
          width: '50%',
          padding: '0 5% 0 4%',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Strong claim — vždy viditelný */}
        <div>
          <Image
            src="/portfolio/logo-pixelhub-white.png"
            alt="Pixelhub"
            width={160}
            height={50}
            style={{ objectFit: 'contain', marginBottom: '1.2rem' }}
          />
          <h1
            style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: '#fff',
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            místo, kde se z myšlenek
            <br />
            <span style={{ fontWeight: 700 }}>stává online identita.</span>
          </h1>
        </div>

        {/* Scroll text 1 */}
        <div
          style={{
            overflow: 'hidden',
            height: scrollStep >= 1 ? 'auto' : '0px',
            opacity: scrollStep >= 1 ? 1 : 0,
            transform: scrollStep >= 1 ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease, height 0.5s ease',
          }}
        >
          <p
            style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.5,
              margin: 0,
              letterSpacing: '-0.01em',
            }}
          >
            moderní digitální studio
            <br />
            <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.9)' }}>
              bez šablon a hranic
            </em>
            .
          </p>
        </div>

        {/* Scroll text 2 */}
        <div
          style={{
            overflow: 'hidden',
            height: scrollStep >= 2 ? 'auto' : '0px',
            opacity: scrollStep >= 2 ? 1 : 0,
            transform: scrollStep >= 2 ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s, height 0.5s ease 0.1s',
          }}
        >
          <p
            style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.5,
              margin: 0,
              letterSpacing: '-0.01em',
            }}
          >
            místo, kde design dostává
            <br />
            <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.9)' }}>
              vlastní identitu
            </em>
            .
          </p>
        </div>

        {/* CTA */}
        <div
          style={{
            marginTop: '1rem',
            opacity: scrollStep >= 1 ? 1 : 0,
            transform: scrollStep >= 1 ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s',
          }}
        >
          <button
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.3)',
              color: '#fff',
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              padding: '0.9rem 2.4rem',
              cursor: 'pointer',
              transition: 'border-color 0.3s, background 0.3s',
            }}
            onMouseEnter={e => {
              (e.target as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.8)';
              (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)';
            }}
            onMouseLeave={e => {
              (e.target as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.3)';
              (e.target as HTMLButtonElement).style.background = 'transparent';
            }}
          >
            Pojďme si promluvit →
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: scrollStep === 0 ? 0.4 : 0,
          transition: 'opacity 0.5s',
        }}
      >
        <span
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#fff',
          }}
        >
          scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.15); }
        }
      `}</style>
    </section>
  );
}
