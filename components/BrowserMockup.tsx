type BrowserMockupProps = {
  src: string;
  url: string;
  alt: string;
  /** Vyplní oblast pod chrome (object-fit: cover) — pro bento karty s pevným poměrem. */
  coverScreenshot?: boolean;
  className?: string;
};

/** Jednoduchý browser chrome + screenshot (`<img>`). */
export function BrowserMockup({ src, url, alt, coverScreenshot = false, className = "" }: BrowserMockupProps) {
  if (coverScreenshot) {
    return (
      <div
        className={`flex h-full min-h-0 flex-col ${className}`}
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "#1a1a1a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            flexShrink: 0,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", flexShrink: 0 }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e", flexShrink: 0 }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", flexShrink: 0 }} />
          <span
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: "12px",
              color: "#666",
              fontFamily: "monospace",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {url}
          </span>
        </div>
        <div className="relative min-h-0 flex-1 bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "cover",
              objectPosition: "top center",
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
        background: "#1a1a1a",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", flexShrink: 0 }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e", flexShrink: 0 }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", flexShrink: 0 }} />
        <span
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: "12px",
            color: "#666",
            fontFamily: "monospace",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {url}
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- nativní <img>: celý screenshot bez cropu v referencích */}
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
  );
}
