type PhoneMockupProps = {
  src: string;
  alt: string;
  /** Vnější wrapper (např. 3D scéna). */
  className?: string;
  /** Výchozí `true` = `margin: 0 auto`; uvnitř 3D scény nastav `false`. */
  center?: boolean;
};

/** Realistický iPhone mockup — nativní `<img>`, bez Next/Image cropu. */
export function PhoneMockup({ src, alt, className = "", center = true }: PhoneMockupProps) {
  return (
    <div
      className={`phone-mockup-outer ${className}`}
      style={{
        position: "relative",
        width: "280px",
        margin: center ? "0 auto" : 0,
      }}
    >
      {/* Reflection / glow — accent #47d1d1 */}
      <div
        style={{
          position: "absolute",
          top: "-24px",
          left: "-24px",
          right: "-24px",
          bottom: "-24px",
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(71,209,209,0.14) 0%, rgba(71,209,209,0.04) 35%, transparent 62%)",
          pointerEvents: "none",
          zIndex: -1,
        }}
      />

      <div
        className="phone-mockup-hover-target"
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: "relative",
            borderRadius: "44px",
            border: "4px solid #2a2a2a",
            background: "#000",
            padding: "12px",
            boxShadow:
              "0 32px 72px rgba(0,0,0,0.58), 0 18px 36px rgba(0,0,0,0.42), 0 8px 16px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.05)",
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: "12px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "90px",
              height: "28px",
              background: "#000",
              borderRadius: "20px",
              zIndex: 10,
            }}
            aria-hidden
          />

          <div
            style={{
              borderRadius: "36px",
              overflow: "hidden",
              position: "relative",
              background: "#000",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- plný náhled bez Next/Image layoutu */}
            <img
              src={src}
              alt={alt}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "120px",
              height: "4px",
              background: "rgba(255,255,255,0.3)",
              borderRadius: "2px",
            }}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
