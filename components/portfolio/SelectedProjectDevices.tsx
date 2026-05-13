import Image from 'next/image';

type MockCommon = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

/**
 * Tablet na šířku — tenké černé rámečky, velké zaoblení (jako na referenčním printscreenu).
 * Bez „browser chrome“ — jen zařízení + obsah obrazovky (video později stejný slot).
 */
export function TabletLandscapeMockup({ src, alt, className = '', priority }: MockCommon) {
  return (
    <div className={`relative mx-auto w-full max-w-[min(94vw,820px)] ${className}`}>
      <div
        className="relative rounded-[2rem] p-[11px] shadow-[0_48px_100px_rgba(0,0,0,0.72),0_16px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] md:rounded-[2.25rem] md:p-[13px]"
        style={{
          background: 'linear-gradient(145deg, #252528 0%, #121214 45%, #0a0a0c 100%)',
        }}
      >
        <div
          className="pointer-events-none absolute inset-[5px] rounded-[1.65rem] opacity-[0.14] md:inset-[6px] md:rounded-[1.85rem]"
          style={{
            background: 'radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.35) 0%, transparent 55%)',
          }}
          aria-hidden
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-black ring-1 ring-black/80 md:rounded-[1.55rem]">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width:768px) 94vw, 820px"
            priority={priority}
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_40px_rgba(0,0,0,0.35)]"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

/** MacBook-like plovoucí notebook — tenký hliníkový rám, bez semaforů v titlebaru. */
export function LaptopFloatingMockup({ src, alt, className = '', priority }: MockCommon) {
  return (
    <div className={`relative mx-auto w-full max-w-[min(94vw,880px)] ${className}`}>
      <div className="relative z-10 mx-auto w-[90%]">
        <div
          className="rounded-t-[0.85rem] p-[8px] pb-0 shadow-[0_40px_90px_rgba(0,0,0,0.65),0_12px_28px_rgba(0,0,0,0.45)] md:rounded-t-[1rem] md:p-[9px]"
          style={{
            background: 'linear-gradient(168deg, #5a5a62 0%, #3a3a40 22%, #25252a 55%, #1c1c20 100%)',
          }}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-[0.35rem] bg-black ring-1 ring-white/[0.07] md:rounded-t-[0.45rem]">
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover object-top"
              sizes="(max-width:768px) 94vw, 880px"
              priority={priority}
            />
            <div
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05),inset_0_0_60px_rgba(0,0,0,0.25)]"
              aria-hidden
            />
          </div>
        </div>
        <div
          className="relative -mt-px h-[10px] rounded-b-[0.35rem] shadow-[0_12px_24px_rgba(0,0,0,0.55)] md:h-[11px] md:rounded-b-[0.45rem]"
          style={{
            background: 'linear-gradient(180deg, #2e2e34 0%, #161618 100%)',
          }}
        >
          <div className="absolute left-1/2 top-1/2 h-[3px] w-[18%] max-w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/35" aria-hidden />
        </div>
      </div>
      <div
        className="relative z-0 -mt-[1px] mx-auto h-[7px] w-[96%] max-w-[920px] rounded-b-[6px] bg-[#0d0d0f] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        aria-hidden
      />
    </div>
  );
}

/** Telefon — tenké boční rámy, velké zaoblení (stejná rodina jako tablet, ne Dynamic Island styl). */
export function PhoneFloatingMockup({ src, alt, className = '', priority }: MockCommon) {
  return (
    <div className={`relative mx-auto w-full max-w-[min(52vw,280px)] sm:max-w-[300px] ${className}`}>
      <div
        className="rounded-[2.4rem] p-[10px] shadow-[0_36px_80px_rgba(0,0,0,0.65),0_12px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.05)] md:rounded-[2.6rem] md:p-[11px]"
        style={{
          background: 'linear-gradient(155deg, #2a2a2e 0%, #141416 50%, #0c0c0e 100%)',
        }}
      >
        <div className="relative aspect-[9/19.2] overflow-hidden rounded-[1.85rem] bg-black ring-1 ring-black/70 md:rounded-[2rem]">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width:640px) 52vw, 300px"
            priority={priority}
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_32px_rgba(0,0,0,0.3)]"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
