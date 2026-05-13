'use client';

export default function ContactSection() {
  return (
    <section
      id="kontakt"
      style={{
        padding: '8rem 6vw',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '3rem',
      }}
    >
      <p style={{
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        fontSize: 'clamp(0.7rem, 1vw, 0.85rem)',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.4)',
        margin: 0,
        fontWeight: 400,
      }}>
        Kontakt
      </p>

      <h2 style={{
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        fontSize: 'clamp(2.5rem, 6vw, 6rem)',
        fontWeight: 300,
        letterSpacing: '-0.03em',
        lineHeight: 1.0,
        color: '#fff',
        margin: 0,
        maxWidth: '800px',
      }}>
        Pojďme si
        <br />
        <em style={{ fontStyle: 'italic' }}>promluvit.</em>
      </h2>

      <p style={{
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)',
        color: 'rgba(255,255,255,0.4)',
        lineHeight: 1.6,
        margin: 0,
        maxWidth: '480px',
        fontWeight: 300,
      }}>
        30minutový hovor zdarma. Probereme váš projekt, cíle a rozpočet — bez závazků.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a
          href="mailto:info@pixelhub.cz"
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: '0.8rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#000',
            background: '#fff',
            padding: '1rem 2.5rem',
            textDecoration: 'none',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Napsat email
        </a>
        <a
          href="#"
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: '0.8rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#fff',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.3)',
            padding: '1rem 2.5rem',
            textDecoration: 'none',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)')}
        >
          Rezervovat hovor
        </a>
      </div>

      {/* Scrolling marquee */}
      <div style={{
        width: '100vw',
        marginLeft: '-6vw',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '1.5rem 0',
        marginTop: '4rem',
      }}>
        <div style={{
          display: 'flex',
          gap: '4rem',
          animation: 'marquee 20s linear infinite',
          whiteSpace: 'nowrap',
        }}>
          {[...Array(6)].map((_, i) => (
            <span key={i} style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.2)',
            }}>
              Pixelhub Studio · Next.js · Design bez šablon · Brno & remote · Weby s identitou ·
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
