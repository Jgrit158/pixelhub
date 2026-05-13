'use client';

import { useCallback, useEffect, useId, useState } from 'react';
import {
  LaptopFloatingMockup,
  PhoneFloatingMockup,
  TabletLandscapeMockup,
} from '@/components/portfolio/SelectedProjectDevices';

type DeviceKind = 'tablet' | 'laptop' | 'phone';

type WorkSlide = {
  title: string;
  subtitle: string;
  url: string;
  result: string;
  tag: string;
  image: string;
  /** Jeden řádek — velké písmo za zařízením, prostředek překryje mockup (jako na printscreenu). */
  headline: string;
  creditLine: string;
  talentLabel: string;
  talentName: string;
  device: DeviceKind;
};

const works: WorkSlide[] = [
  {
    title: 'NiaTatooing',
    subtitle: 'Tattoo Studio — Immersive Web',
    url: 'https://niatattooing.cz',
    result: '+180 % online objednávek za první měsíc',
    tag: 'IMMERSIVE',
    image: '/portfolio/niatattooing.png',
    headline: 'PŘÍBĚH V KAŽDÉM ŘÁDKU',
    creditLine: 'PRODUCTION © 2025',
    talentLabel: 'KLIENT',
    talentName: 'NIA TATTOOING',
    device: 'tablet',
  },
  {
    title: 'Josef Steidl',
    subtitle: 'Realitní makléř — Full Service',
    url: 'https://josefsteidl.cz',
    result: 'V procesu — launch Q2 2026',
    tag: 'FULL SERVICE',
    image: '/portfolio/steidl.png',
    headline: 'NEMOVITOST S TVÁŘÍ',
    creditLine: 'DESIGN & DEV — PLZEŇ',
    talentLabel: 'BRAND',
    talentName: 'JOSEF STEIDL',
    device: 'laptop',
  },
  {
    title: 'Jaroslav Holý',
    subtitle: 'Osobní portfolio — Essential',
    url: 'https://jaroslavholy.cz',
    result: 'PageSpeed 98/100',
    tag: 'ESSENTIAL',
    image: '/portfolio/jaroslavholy.png',
    headline: 'RYCHLE ČISTĚ PŘESNĚ',
    creditLine: 'ESSENTIAL PACKAGE',
    talentLabel: 'FOCUS',
    talentName: 'OSOBNÍ ZNAČKA',
    device: 'phone',
  },
  {
    title: 'LZ Brand',
    subtitle: 'E-Commerce Mockup',
    url: 'https://lz-cz-mockup.vercel.app',
    result: 'Mockup — vývoj pokračuje',
    tag: 'V PROCESU',
    image: '/portfolio/lz-mockup.png',
    headline: 'ZNAČKA V POHYBU',
    creditLine: 'MOCKUP © 2025',
    talentLabel: 'PROJEKT',
    talentName: 'LZ BRAND',
    device: 'laptop',
  },
];

function MenuChip() {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2.5 border border-white/15 bg-transparent px-2 py-1.5 text-[10px] font-medium tracking-[0.22em] text-white/90 md:text-[11px]"
      aria-label="Menu (dekorativní)"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[var(--ed-accent,#c8ff00)]">
        <span className="flex flex-col gap-[3px]" aria-hidden>
          <span className="h-px w-3 bg-black" />
          <span className="h-px w-3 bg-black" />
        </span>
      </span>
      MENU
    </button>
  );
}

function ProjectDevice({
  device,
  src,
  alt,
  priority,
}: {
  device: DeviceKind;
  src: string;
  alt: string;
  priority?: boolean;
}) {
  if (device === 'tablet') {
    return <TabletLandscapeMockup src={src} alt={alt} priority={priority} />;
  }
  if (device === 'phone') {
    return <PhoneFloatingMockup src={src} alt={alt} priority={priority} />;
  }
  return <LaptopFloatingMockup src={src} alt={alt} priority={priority} />;
}

export default function SelectedWork() {
  const [index, setIndex] = useState(0);
  const total = works.length;
  const active = works[index];
  const carouselId = useId();

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => (i + dir + total) % total);
    },
    [total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  return (
    <section
      id="reference"
      aria-labelledby={`${carouselId}-heading`}
      className="relative border-t border-white/[0.08] bg-[#080808] text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1600px]">
        <p id={`${carouselId}-heading`} className="sr-only">
          Vybrané projekty, {index + 1} z {total}
        </p>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Vybrané projekty"
          className="relative flex min-h-[min(88vh,860px)] flex-col overflow-hidden"
        >
          {/* Obří nadpis za mockupem — stejná vrstva jako na referenčním printscreenu */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[38%] z-0 flex -translate-y-1/2 justify-center px-2 md:top-[40%]"
            aria-hidden
          >
            <p
              className="font-display-condensed whitespace-nowrap text-[clamp(3.5rem,17.5vw,11.5rem)] leading-none tracking-[-0.02em] text-white/[0.92]"
            >
              {active.headline}
            </p>
          </div>

          <div className="relative z-10 flex flex-1 flex-col justify-center px-4 pb-28 pt-16 md:px-8 md:pb-32 md:pt-20">
            <a
              href={active.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mx-auto block w-full max-w-5xl outline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--ed-accent,#c8ff00)]"
            >
              <ProjectDevice
                device={active.device}
                src={active.image}
                alt={`${active.title} — náhled webu`}
                priority={index === 0}
              />
              <span className="mt-5 block text-center text-[10px] tracking-[0.2em] text-white/30 opacity-0 transition-opacity group-hover:opacity-100 md:text-[11px]">
                Otevřít živý web ↗
              </span>
            </a>

            <div className="relative z-20 mx-auto mt-12 flex w-full max-w-4xl flex-col justify-between gap-6 px-1 md:mt-16 md:flex-row md:items-end md:gap-10">
              <div className="max-w-xs border border-white/18 px-3 py-2.5">
                <p className="font-mono text-[9px] tracking-[0.2em] text-white/45">{active.creditLine}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-white/80">{active.tag}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="font-mono text-[9px] tracking-[0.25em] text-white/40">{active.talentLabel}</p>
                <p className="mt-0.5 text-sm font-medium tracking-[0.12em] text-white md:text-base">{active.talentName}</p>
              </div>
            </div>
          </div>

          <footer className="absolute bottom-0 left-0 right-0 z-30 flex items-center justify-between gap-3 border-t border-white/[0.07] bg-[#080808]/90 px-4 py-4 backdrop-blur-sm md:px-8 md:py-5">
            <span className="font-mono text-[10px] tracking-[0.28em] text-white/45 md:text-[11px]">VYBRANÉ PROJEKTY</span>
            <MenuChip />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                className="hidden rounded border border-white/12 px-2 py-1 text-xs text-white/55 transition hover:border-white/25 hover:text-white sm:inline"
                aria-label="Předchozí projekt"
              >
                ←
              </button>
              <span className="font-mono text-[11px] tabular-nums tracking-[0.15em] text-white/65">
                {index + 1}/{total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                className="hidden rounded border border-white/12 px-2 py-1 text-xs text-white/55 transition hover:border-white/25 hover:text-white sm:inline"
                aria-label="Další projekt"
              >
                →
              </button>
            </div>
          </footer>
        </div>

        <div className="flex gap-2 border-t border-white/[0.06] px-4 py-4 sm:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex-1 rounded border border-white/12 py-3 text-xs tracking-widest text-white/65"
          >
            Předchozí
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="flex-1 rounded border border-white/12 py-3 text-xs tracking-widest text-white/65"
          >
            Další
          </button>
        </div>

        <ul className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
          {works.map((w, i) => (
            <li key={w.title}>
              <div
                role="button"
                tabIndex={0}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => setIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIndex(i);
                  }
                }}
                className={`grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-5 transition-colors md:grid-cols-[4rem_1fr_auto_auto] md:gap-8 md:px-8 md:py-6 lg:grid-cols-[4rem_1fr_auto_auto_auto] ${
                  i === index ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                }`}
              >
                <span className="font-mono text-[11px] text-white/30">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="text-base font-light tracking-tight text-white md:text-lg">{w.title}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-white/35 md:text-[11px]">{w.subtitle}</p>
                </div>
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-white/35 md:block">
                  {w.device === 'tablet' ? 'Tablet' : w.device === 'laptop' ? 'Notebook' : 'Mobil'}
                </span>
                <p className="hidden max-w-[200px] text-right text-[11px] leading-snug text-white/38 lg:block">{w.result}</p>
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-white/35 transition hover:text-[var(--ed-accent,#c8ff00)]"
                  aria-label={`${w.title} — otevřít web`}
                >
                  ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
