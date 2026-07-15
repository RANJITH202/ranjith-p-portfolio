import { useState } from 'react'

const nodes = [
  {
    period: 'Q3 2025 · October 2025',
    accent: '#8B7CF6',
    glow: 'rgba(139,124,246,.5)',
    title: 'The Agile Achiever Award',
    org: 'Soft Suave Technologies Pvt. Ltd.',
    details: [
      'Awarded for outstanding and exemplary work and professional growth',
      'Recognized for enthusiasm and consistent delivery excellence',
    ],
  },
  {
    period: '3+ Years',
    accent: '#4EA8FF',
    glow: 'rgba(78,168,255,.5)',
    title: 'Executive Software Engineer / Flutter Developer',
    org: 'Mobile app development · Android, iOS & cross-platform product teams',
    details: [
      'Built Android/iOS Flutter apps across customer-facing flows, operational workflows, API integrations, testing, release support and production improvements',
      'Implemented Clean Architecture, reusable UI, dependency injection, Provider/Bloc/Cubit/Riverpod, GoRouter, Firebase, REST APIs, WebSockets, maps, payments, notifications, analytics and crash reporting',
      'Improved performance, app size, responsiveness and UX while collaborating with QA, clients and stakeholders through Git workflows, sprints, UAT and store releases',
      'Mentored junior developers via code reviews, applied TDD and CI/CD, and used AI-driven tools (Claude Code, MCP) to improve engineering velocity',
    ],
  },
  {
    period: '2019 — 2023',
    accent: '#67E8F9',
    glow: 'rgba(103,232,249,.5)',
    title: 'B.E. — Computer Science & Engineering',
    org: 'AVS Engineering College, Salem, Tamil Nadu',
    details: ['CGPA: 7.91'],
  },
]

function Node({ node, open, onToggle }) {
  return (
    <div style={{ position: 'relative' }} data-reveal>
      <span
        style={{
          position: 'absolute',
          left: '-38px',
          top: '22px',
          width: '19px',
          height: '19px',
          borderRadius: '50%',
          background: '#05060A',
          border: `2px solid ${node.accent}`,
          boxShadow: `0 0 16px ${node.glow}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{ width: '6px', height: '6px', borderRadius: '50%', background: node.accent }}
        />
      </span>
      <button
        onClick={onToggle}
        data-link
        style={{
          width: '100%',
          textAlign: 'left',
          cursor: 'pointer',
          background: 'rgba(255,255,255,.02)',
          border: '1px solid rgba(255,255,255,.08)',
          borderRadius: '16px',
          padding: '22px 24px',
          transition: 'border-color .3s ease,background .3s ease',
          color: 'inherit',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,.2)'
          e.currentTarget.style.background = 'rgba(255,255,255,.04)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'
          e.currentTarget.style.background = 'rgba(255,255,255,.02)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '12.5px',
                color: node.accent,
                marginBottom: '7px',
              }}
            >
              {node.period}
            </div>
            <div
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: 'clamp(17px,2.2vw,22px)',
                fontWeight: 600,
                color: '#EDEEF2',
              }}
            >
              {node.title}
            </div>
            <div style={{ fontSize: '14px', color: '#9a9db0', marginTop: '3px' }}>{node.org}</div>
          </div>
          <span
            style={{
              flexShrink: 0,
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              color: '#9a9db0',
              transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
              transition: 'transform .35s ease',
            }}
          >
            +
          </span>
        </div>
        {open && (
          <div style={{ marginTop: '18px', paddingTop: '18px', borderTop: '1px solid rgba(255,255,255,.07)' }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '11px' }}>
              {node.details.map((d, i) => (
                <li
                  key={i}
                  style={{ display: 'flex', gap: '11px', fontSize: '14.5px', lineHeight: 1.6, color: '#c9cbd6' }}
                >
                  <span style={{ color: node.accent, flexShrink: 0 }}>▹</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </button>
    </div>
  )
}

export default function Timeline() {
  const [open, setOpen] = useState({ 0: false, 1: true, 2: false })
  const toggle = (i) => setOpen((s) => ({ ...s, [i]: !s[i] }))

  return (
    <section
      id="timeline"
      style={{
        position: 'relative',
        padding: 'clamp(80px,11vw,140px) clamp(20px,5vw,64px)',
        background: 'linear-gradient(180deg,#05060A,#070810)',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div data-reveal style={{ marginBottom: '56px' }}>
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
            (04) — Journey
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(30px,4.6vw,54px)',
              fontWeight: 600,
              letterSpacing: '-.02em',
              lineHeight: 1.02,
            }}
          >
            Experience, education &amp;{' '}
            <span
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontStyle: 'italic',
                fontWeight: 400,
                color: '#67E8F9',
              }}
            >
              recognition
            </span>
          </h2>
        </div>
        <div style={{ position: 'relative', paddingLeft: '38px' }}>
          <div
            style={{
              position: 'absolute',
              left: '9px',
              top: '6px',
              bottom: '6px',
              width: '1px',
              background: 'linear-gradient(180deg,#4EA8FF,#8B7CF6,transparent)',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {nodes.map((n, i) => (
              <Node key={i} node={n} open={!!open[i]} onToggle={() => toggle(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
