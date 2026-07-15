import { useEffect, useRef } from 'react'

const projects = [
  {
    no: '01',
    category: 'AI · Health & Wellness',
    accent: '#4EA8FF',
    glow: 'radial-gradient(circle,#4EA8FF,transparent 70%)',
    name: 'Perky Pet',
    tagline: 'AI-powered pet health & wellness app',
    screen: { type: 'video', src: '/videos/perky-pet.mp4' },
    description:
      'Built from scratch on Clean Architecture, featuring PerkyBot — an AI chat assistant with streaming responses, voice, and rich attachments.',
    highlights: [
      'PerkyBot AI chat: streaming responses, speech-to-text, text-to-speech, file attachments',
      'OAuth login, JWT/Dio interceptors, Firebase Analytics & Crashlytics, OpenTelemetry',
      'Maps, charts, staging/production flavors, and App Store / Play Store deployments',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Bloc/Cubit', 'Clean Architecture', 'OpenTelemetry'],
    cols: '1fr 1.1fr',
    mediaOrder: 1,
    textOrder: 2,
  },
  {
    no: '02',
    category: 'Retail · Commerce',
    accent: '#8B7CF6',
    glow: 'radial-gradient(circle,#8B7CF6,transparent 70%)',
    name: 'AAFES — Shop My Exchange',
    tagline: 'Commerce app migration & optimization',
    screen: { type: 'mock', kind: 'commerce', title: 'Shop My Exchange' },
    description:
      'Migrated a FlutterFlow codebase to Clean Architecture, then hardened it for scale — cutting app size by more than half and improving speed significantly.',
    highlights: [
      'Migrated FlutterFlow code to Clean Architecture with GoRouter / shell routing',
      'Barcode scanning, location services, Firestore analytics, adaptive UI',
      'Multi-environment flavors, UAT and store releases — app size reduced by 50%+',
    ],
    stack: ['Flutter', 'Dart', 'CommerceTools', 'Braze', 'Bloc/Cubit', 'GoRouter'],
    cols: '1.1fr 1fr',
    mediaOrder: 2,
    textOrder: 1,
  },
  {
    no: '03',
    category: 'Fintech · Super App',
    accent: '#67E8F9',
    glow: 'radial-gradient(circle,#67E8F9,transparent 70%)',
    name: 'Aditya Birla Capital',
    tagline: 'Super app module development',
    screen: { type: 'mock', kind: 'fintech', title: 'ABC Super App' },
    description:
      'Integrated modules into an Android / iOS / Web super app with payments, maps, and secure session handling across multiple environments.',
    highlights: [
      'Razorpay payments, Google Maps, barcode scanning, Firebase Cloud Storage zip upload',
      'Session handling, responsive UI, Provider state management, GoRouter navigation',
      'Performance improvements and multi-environment deployments',
    ],
    stack: ['Flutter', 'Dart', 'Razorpay', 'Firebase', 'Provider', 'GoRouter'],
    cols: '1fr 1.1fr',
    mediaOrder: 1,
    textOrder: 2,
  },
  {
    no: '04',
    category: 'Logistics · Operations',
    accent: '#4EFF9F',
    glow: 'radial-gradient(circle,#4EFF9F,transparent 70%)',
    name: 'DeLytix MGT',
    tagline: 'Logistics management app',
    screen: { type: 'mock', kind: 'logistics', title: 'DeLytix MGT' },
    description:
      'Developed from scratch for logistics facility views and operational monitoring — map-based, server-driven, and built for delivery & management teams.',
    highlights: [
      'Facility views, map-based locations and customized Google Maps markers',
      'Server-driven details, APIs, barcode scanning and real-time notifications',
      'Operational monitoring for delivery and management teams',
    ],
    stack: ['Flutter', 'Dart', 'Dio', 'WebView', 'Google Maps'],
    cols: '1.1fr 1fr',
    mediaOrder: 2,
    textOrder: 1,
  },
]

// A styled in-phone app-screen mockup, tinted by the project's accent, used
// where a real screen recording isn't available.
function MockScreen({ kind, title, accent }) {
  const rgba = (a) => {
    const n = parseInt(accent.slice(1), 16)
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
  }
  const card = (h, w = '100%') => (
    <div
      style={{
        height: h,
        width: w,
        borderRadius: '12px',
        background: 'rgba(255,255,255,.03)',
        border: '1px solid rgba(255,255,255,.05)',
      }}
    />
  )
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(120% 60% at 50% 0,${rgba(0.18)},transparent 60%),linear-gradient(180deg,#0a1020,#0a0d16)`,
        padding: '54px 18px 26px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        fontFamily: "'Space Grotesk',sans-serif",
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            background: `linear-gradient(140deg,${accent},${rgba(0.4)})`,
            boxShadow: `0 6px 18px ${rgba(0.45)}`,
          }}
        />
        <div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#EDEEF2' }}>{title}</div>
          <div style={{ fontSize: '10px', color: rgba(1) }}>● live</div>
        </div>
      </div>

      {kind === 'fintech' && (
        <div
          style={{
            borderRadius: '14px',
            padding: '16px',
            background: `linear-gradient(135deg,${rgba(0.9)},${rgba(0.5)})`,
            color: '#05060A',
          }}
        >
          <div style={{ fontSize: '10px', opacity: 0.75 }}>Balance</div>
          <div style={{ fontSize: '22px', fontWeight: 700 }}>₹ 84,250</div>
        </div>
      )}

      {kind === 'logistics' && (
        <div
          style={{
            height: '120px',
            borderRadius: '14px',
            background: `repeating-linear-gradient(45deg,rgba(255,255,255,.03) 0 12px,transparent 12px 24px),${rgba(0.12)}`,
            border: '1px solid rgba(255,255,255,.06)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '30%',
              top: '40%',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: accent,
              boxShadow: `0 0 14px ${accent}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '64%',
              top: '62%',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: accent,
              boxShadow: `0 0 12px ${accent}`,
            }}
          />
        </div>
      )}

      {kind === 'commerce' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                borderRadius: '12px',
                overflow: 'hidden',
                background: 'rgba(255,255,255,.03)',
                border: '1px solid rgba(255,255,255,.05)',
              }}
            >
              <div style={{ height: '58px', background: rgba(0.14) }} />
              <div style={{ padding: '8px' }}>
                <div
                  style={{ height: '6px', width: '70%', borderRadius: '4px', background: 'rgba(255,255,255,.12)' }}
                />
                <div
                  style={{ height: '6px', width: '40%', borderRadius: '4px', background: rgba(0.6), marginTop: '6px' }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {card('14px', '85%')}
      {card('14px', '60%')}
      <div style={{ flex: 1 }} />
      <div
        style={{
          height: '46px',
          borderRadius: '14px',
          background: 'rgba(255,255,255,.04)',
          border: '1px solid rgba(255,255,255,.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
        }}
      >
        {[0.9, 0.4, 0.4, 0.4].map((o, i) => (
          <div key={i} style={{ width: '18px', height: '18px', borderRadius: '6px', background: rgba(o) }} />
        ))}
      </div>
    </div>
  )
}

function Phone({ project }) {
  const vidRef = useRef(null)
  // Autoplay the screen recording only while the phone is in view.
  useEffect(() => {
    const v = vidRef.current
    if (!v) return
    const io = new IntersectionObserver(
      (ents) => ents.forEach((e) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())),
      { threshold: 0.35 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div style={{ order: project.mediaOrder, display: 'flex', justifyContent: 'center' }}>
      <div style={{ position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            inset: '-40px',
            borderRadius: '60px',
            background: project.glow,
            filter: 'blur(50px)',
            opacity: 0.55,
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: '270px',
            height: '560px',
            borderRadius: '44px',
            padding: '11px',
            background: 'linear-gradient(160deg,#20242e,#0b0d13)',
            boxShadow: '0 40px 90px rgba(0,0,0,.6),inset 0 1px 1px rgba(255,255,255,.08)',
            animation: 'floaty 7s ease-in-out infinite',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '26px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '96px',
              height: '26px',
              background: '#05060A',
              borderRadius: '0 0 16px 16px',
              zIndex: 3,
            }}
          />
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: '34px',
              overflow: 'hidden',
              background: '#0b0d13',
            }}
          >
            {project.screen.type === 'video' ? (
              <video
                ref={vidRef}
                src={project.screen.src}
                muted
                loop
                playsInline
                preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            ) : (
              <MockScreen kind={project.screen.kind} title={project.screen.title} accent={project.accent} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectRow({ project }) {
  return (
    <div
      data-reveal
      className="two-col"
      style={{
        display: 'grid',
        gridTemplateColumns: project.cols,
        gap: 'clamp(30px,5vw,70px)',
        alignItems: 'center',
      }}
    >
      <Phone project={project} />

      <div style={{ order: project.textOrder }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <span
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '13px',
              fontWeight: 600,
              color: project.accent,
            }}
          >
            {project.no}
          </span>
          <span style={{ height: '1px', width: '34px', background: project.accent, opacity: 0.5 }} />
          <span
            style={{ fontSize: '12px', letterSpacing: '.14em', textTransform: 'uppercase', color: '#6b6f7d' }}
          >
            {project.category}
          </span>
        </div>
        <h3
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: 'clamp(24px,3vw,36px)',
            fontWeight: 600,
            letterSpacing: '-.01em',
            lineHeight: 1.08,
            marginBottom: '8px',
          }}
        >
          {project.name}
        </h3>
        <div
          style={{
            fontSize: '14px',
            color: project.accent,
            fontFamily: "'JetBrains Mono',monospace",
            marginBottom: '18px',
          }}
        >
          {project.tagline}
        </div>
        <p style={{ fontSize: '15.5px', lineHeight: 1.7, color: '#9a9db0', marginBottom: '22px' }}>
          {project.description}
        </p>

        <div style={{ marginBottom: '22px' }}>
          <div
            style={{
              fontSize: '11.5px',
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: '#6b6f7d',
              marginBottom: '11px',
            }}
          >
            Highlights
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {project.highlights.map((hi, i) => (
              <li
                key={i}
                style={{ display: 'flex', gap: '11px', fontSize: '14.5px', lineHeight: 1.5, color: '#c9cbd6' }}
              >
                <span style={{ color: project.accent, flexShrink: 0, marginTop: '1px' }}>▹</span>
                <span>{hi}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {project.stack.map((tech) => (
            <span
              key={tech}
              style={{
                padding: '6px 13px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,.09)',
                background: 'rgba(255,255,255,.02)',
                fontSize: '12.5px',
                fontFamily: "'JetBrains Mono',monospace",
                color: '#c9cbd6',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="work"
      style={{
        position: 'relative',
        maxWidth: '1220px',
        margin: '0 auto',
        padding: 'clamp(80px,11vw,140px) clamp(20px,5vw,64px)',
      }}
    >
      <div data-reveal style={{ marginBottom: '60px' }}>
        <div
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: '12.5px',
            letterSpacing: '.22em',
            textTransform: 'uppercase',
            color: '#4EA8FF',
            marginBottom: '16px',
          }}
        >
          (03) — Selected work
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: 'clamp(30px,4.6vw,58px)',
            fontWeight: 600,
            letterSpacing: '-.02em',
            lineHeight: 1.02,
            maxWidth: '820px',
          }}
        >
          Apps built, shipped, and{' '}
          <span
            style={{
              fontFamily: "'Instrument Serif',serif",
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#8B7CF6',
            }}
          >
            running in production.
          </span>
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(48px,7vw,96px)' }}>
        {projects.map((p) => (
          <ProjectRow key={p.no} project={p} />
        ))}
      </div>
    </section>
  )
}
