const socials = [
  { label: 'GitHub', href: 'https://github.com/RANJITH202', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ranjith-p-2k1', external: true },
  { label: 'Portfolio', href: 'https://ranjith-p-portfolio.vercel.app/', external: true },
  { label: '+91 93808 12302', href: 'tel:+919380812302', external: false },
]

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        padding: 'clamp(80px,11vw,140px) clamp(20px,5vw,64px)',
        overflow: 'hidden',
        background: 'radial-gradient(900px 500px at 50% 120%,rgba(78,168,255,.12),transparent 60%),#05060A',
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <div data-reveal>
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '12.5px',
              letterSpacing: '.22em',
              textTransform: 'uppercase',
              color: '#4EA8FF',
              marginBottom: '20px',
            }}
          >
            (05) — Contact
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(38px,7vw,84px)',
              fontWeight: 600,
              letterSpacing: '-.03em',
              lineHeight: 1,
              marginBottom: '22px',
            }}
          >
            Let's build something
            <br />
            <span
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontStyle: 'italic',
                fontWeight: 400,
                background: 'linear-gradient(120deg,#4EA8FF,#8B7CF6)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              exceptional.
            </span>
          </h2>
          <a
            href="mailto:pranjith272@gmail.com"
            data-link
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(18px,2.6vw,30px)',
              fontWeight: 500,
              color: '#EDEEF2',
              margin: '14px 0 40px',
              borderBottom: '1px solid rgba(255,255,255,.2)',
              paddingBottom: '6px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#4EA8FF'
              e.currentTarget.style.borderColor = '#4EA8FF'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#EDEEF2'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)'
            }}
          >
            pranjith272@gmail.com <span style={{ fontSize: '.8em' }}>↗</span>
          </a>
        </div>

        <div
          data-reveal
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '44px',
          }}
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              {...(s.external ? { target: '_blank', rel: 'noopener' } : {})}
              data-link
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '9px',
                padding: '12px 20px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,.1)',
                background: 'rgba(255,255,255,.02)',
                color: '#EDEEF2',
                fontSize: '14px',
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,.28)'
                e.currentTarget.style.background = 'rgba(255,255,255,.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,.1)'
                e.currentTarget.style.background = 'rgba(255,255,255,.02)'
              }}
            >
              {s.label}
              {s.external && <span style={{ color: '#6b6f7d', fontSize: '12px' }}>↗</span>}
            </a>
          ))}
        </div>

        <div
          data-reveal
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '9px',
            fontSize: '13.5px',
            color: '#6b6f7d',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#4EFF9F',
              boxShadow: '0 0 8px #4EFF9F',
            }}
          />
          Based in Bengaluru, India · Open to opportunities
        </div>
      </div>
    </section>
  )
}
