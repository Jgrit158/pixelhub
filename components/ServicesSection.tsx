'use client';

import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import {
  ServiceLetterTransition,
  firstServiceLetter,
} from '@/components/ServiceLetterTransition';

const services = [
  {
    title: 'Website Design',
    image: '/portfolio/niatattooing.png',
    detail: {
      heading: 'Website Design',
      perex: 'Každý web začínáme od nuly. Žádné šablony — jen váš brand, vaše hodnoty a design šitý přesně na míru.',
      points: ['Vizuální identita a typografie na míru', 'Wireframy a prototypy v Figma', 'Responzivní design pro všechna zařízení', 'Dark/light mode, animované prvky', 'Handoff do vývoje s dokumentací'],
      extra: 'Výsledek? Web, který si zákazník zapamatuje a který prodává.',
    },
  },
  {
    title: 'Website Development',
    image: '/portfolio/jaroslavholy.png',
    detail: {
      heading: 'Website Development',
      perex: 'Vývoj na Next.js — nejrychlejší framework pro moderní weby. PageSpeed 95+, výkon, který Google miluje.',
      points: ['Next.js + TypeScript + Tailwind', 'Napojení na CMS (Sanity, Contentful)', 'E-commerce integrace', 'Vercel deploy + CI/CD pipeline', 'PageSpeed 95+ zaručeno'],
      extra: 'Web postavený na správném stacku vydrží roky — bez přepisování od základu.',
    },
  },
  {
    title: 'Animace & Motion',
    image: '/portfolio/lz-mockup.png',
    detail: {
      heading: 'Animace & Motion Design',
      perex: 'Animace, které posouvají brand. Scroll efekty, hover interakce, WebGL vizuály — ne ozdoby, ale součást příběhu.',
      points: ['GSAP scroll animace', 'Framer Motion interakce', 'WebGL / Canvas efekty', 'Animované bannery pro Ads', 'Loading a přechodové animace'],
      extra: 'Správná animace zvyšuje čas strávený na webu o desítky procent.',
    },
  },
  {
    title: 'SEO & Analytika',
    image: '/portfolio/steidl.png',
    detail: {
      heading: 'SEO & Analytika',
      perex: 'Krásný web bez návštěvníků je drahá vizitka. Nastavíme SEO základ a analytiku od prvního dne.',
      points: ['Technické SEO + strukturovaná data', 'Google Search Console napojení', 'Analytics 4 + konverzní cíle', 'Měsíční SEO report', 'On-page optimalizace textů'],
      extra: 'Víme odkud přicházejí zákazníci — a jak je přeměnit na klienty.',
    },
  },
  {
    title: 'Foto & Video',
    image: '/portfolio/niatattooing.png',
    detail: {
      heading: 'Foto & Video produkce',
      perex: 'Skvělý web potřebuje skvělý vizuál. Produktové fotky, promo videa i drone záběry — vše pod jednou střechou.',
      points: ['Produktová fotografie (white background, lifestyle)', 'Promo videa do 60s (reels, web hero video)', '360° produktové animace', 'Drone záběry (nemovitosti, eventy)', 'Social media content balíčky'],
      extra: 'Nemusíte řešit dalšího dodavatele — design, vývoj i foto na jednom místě.',
    },
  },
];

type Phase = 'idle' | 'letter' | 'open' | 'closing';

const CONTENT_FADE = 480;
const DETAIL_FADE_IN_MS = 200;
/** Slow black-gradient veil lift off the new subpage */
const GRADIENT_VEIL_MS = 2800;

function DetailPage({
  service,
  onClose,
  visible,
  interactive,
  skipFadeIn,
  startGradientUnveil,
}: {
  service: typeof services[0];
  onClose: () => void;
  visible: boolean;
  interactive: boolean;
  /** No opacity tween when appearing under the letter transition */
  skipFadeIn: boolean;
  /** Rising edge starts one slow black-gradient unveil */
  startGradientUnveil: boolean;
}) {
  const [veilMounted, setVeilMounted] = useState(false);
  const unveilArmedRef = useRef(false);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, interactive]);

  useEffect(() => {
    if (startGradientUnveil && !unveilArmedRef.current) {
      unveilArmedRef.current = true;
      setVeilMounted(true);
    }
  }, [startGradientUnveil]);

  useLayoutEffect(() => {
    if (!veilMounted) return;
    const el = veilRef.current;
    if (!el) return;
    el.style.opacity = '1';
    el.style.transition = 'none';
    let inner = 0;
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => {
        el.style.transition = `opacity ${GRADIENT_VEIL_MS}ms cubic-bezier(0.14, 1, 0.34, 1)`;
        el.style.opacity = '0';
      });
    });
    return () => {
      window.cancelAnimationFrame(outer);
      window.cancelAnimationFrame(inner);
    };
  }, [veilMounted, service.title]);

  const opacityMs = visible ? (skipFadeIn ? 0 : DETAIL_FADE_IN_MS) : CONTENT_FADE;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 900,
        background: '#0a0a0a',
        overflowY: interactive ? 'auto' : 'hidden',
        pointerEvents: interactive ? 'auto' : 'none',
        opacity: visible ? 1 : 0,
        transition: opacityMs === 0 ? 'none' : `opacity ${opacityMs}ms ease`,
      }}
    >
      <div style={{ position: 'relative', minHeight: '100%', pointerEvents: interactive ? 'auto' : 'none' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <button
            onClick={onClose}
            style={{
              position: 'fixed',
              top: '2rem',
              left: '6vw',
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.4)',
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: 0,
              zIndex: 951,
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
          >
            ← Zpět
          </button>

          <div style={{ maxWidth: '900px', margin: '0 auto', padding: '8rem 8vw' }}>
          <p style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '2rem' }}>Služba</p>
          <h1 style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 6rem)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.0, color: '#fff', margin: '0 0 3rem 0' }}>{service.detail.heading}</h1>
          <div style={{ width: '100%', height: '400px', position: 'relative', marginBottom: '4rem', borderRadius: '2px', overflow: 'hidden' }}>
            <Image src={service.image} alt={service.title} fill priority style={{ objectFit: 'cover' }} />
          </div>
          <p style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)', fontWeight: 300, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: '4rem', maxWidth: '700px' }}>{service.detail.perex}</p>
          <div style={{ marginBottom: '4rem' }}>
            {service.detail.points.map((point, i) => (
              <div key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '1.5rem 0', display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <span style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', minWidth: '2rem' }}>0{i + 1}</span>
                <span style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)', fontWeight: 300, color: 'rgba(255,255,255,0.65)' }}>{point}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }} />
          </div>
          <p style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: '4rem' }}>{service.detail.extra}</p>
          <a href="#kontakt" onClick={onClose} style={{ display: 'inline-block', fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#000', background: '#fff', padding: '1rem 2.5rem', textDecoration: 'none' }}>Mám zájem →</a>
          </div>
        </div>

        {veilMounted && (
          <div
            ref={veilRef}
            aria-hidden
            onTransitionEnd={e => {
              if (e.propertyName === 'opacity') setVeilMounted(false);
            }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 18,
              pointerEvents: 'none',
              background: `linear-gradient(
                168deg,
                #000 0%,
                rgba(0,0,0,0.94) 22%,
                rgba(6,6,6,0.72) 48%,
                rgba(12,12,12,0.35) 74%,
                transparent 100%
              )`,
            }}
          />
        )}
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeService, setActiveService] = useState<typeof services[0] | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [detailReady, setDetailReady] = useState(false);

  useEffect(() => {
    if (phase === 'idle') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'closing') return;
    const id = window.setTimeout(() => {
      setActiveService(null);
      setDetailReady(false);
      setPhase('idle');
    }, CONTENT_FADE);
    return () => window.clearTimeout(id);
  }, [phase]);

  const handleServiceClick = (s: typeof services[0]) => {
    if (phase !== 'idle') return;
    setDetailReady(false);
    setActiveService(s);
    setPhase('letter');
  };

  const handleClose = useCallback(() => {
    setPhase(prev => (prev === 'open' ? 'closing' : prev));
  }, []);

  const handleRevealDetail = useCallback(() => {
    setDetailReady(true);
  }, []);

  const handleLetterTransitionComplete = useCallback(() => {
    setPhase('open');
  }, []);

  const detailMounted =
    activeService !== null && phase !== 'idle' && (phase !== 'letter' || detailReady);

  const detailVisible = detailMounted && phase !== 'closing';

  const letter = activeService ? firstServiceLetter(activeService.title) : ' ';

  const underLetter = phase === 'letter' && detailReady;

  return (
    <>
      {phase === 'letter' && (
        <div
          aria-hidden
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 875,
            background: '#000',
            pointerEvents: 'auto',
          }}
        />
      )}

      {detailMounted && activeService && (
        <DetailPage
          key={`service-detail-${activeService.title}`}
          service={activeService}
          onClose={handleClose}
          visible={detailVisible}
          interactive={phase === 'open'}
          skipFadeIn={underLetter}
          startGradientUnveil={underLetter}
        />
      )}

      {phase === 'letter' && activeService && (
        <ServiceLetterTransition
          key={`service-letter-${activeService.title}`}
          letter={letter}
          onRevealDetail={handleRevealDetail}
          onComplete={handleLetterTransitionComplete}
        />
      )}

      <section
        id="funkce"
        onMouseMove={e => setMousePos({ x: e.clientX, y: e.clientY })}
        style={{ padding: '8rem 6vw', background: '#dedfd9', position: 'relative' }}
      >
        <div style={{
          position: 'fixed', left: mousePos.x + 30, top: mousePos.y - 100,
          width: '260px', height: '180px', pointerEvents: 'none', zIndex: 50,
          opacity: hovered !== null && phase === 'idle' ? 1 : 0,
          transition: 'opacity 0.25s ease',
          borderRadius: '2px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}>
          {hovered !== null && (
            <Image src={services[hovered].image} alt={services[hovered].title} fill style={{ objectFit: 'cover' }} />
          )}
        </div>

        <p style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: 'clamp(0.65rem, 0.9vw, 0.75rem)', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(40,40,40,0.5)', fontWeight: 400, margin: '0 0 5rem 10%' }}>
          Co děláme
        </p>

        <div style={{ paddingLeft: '10%' }}>
          {services.map((s, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleServiceClick(s)}
              style={{ borderTop: i === 0 ? '1px solid rgba(40,40,40,0.15)' : 'none', padding: '0.4rem 0', cursor: 'pointer' }}
            >
              <h3 style={{
                fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
                fontSize: 'clamp(2rem, 5.5vw, 6.3rem)', fontWeight: 400,
                letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0,
                color: hovered === null ? 'rgba(30,30,30,0.18)' : hovered === i ? '#1a1a1a' : 'rgba(30,30,30,0.1)',
                transition: 'color 0.35s ease', userSelect: 'none',
              }}>
                {s.title}
              </h3>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(40,40,40,0.15)', marginTop: '0.4rem' }} />
        </div>

        <p style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(40,40,40,0.3)', margin: '3rem 0 0 10%' }}>
          Klikni pro detail →
        </p>
      </section>
    </>
  );
}
