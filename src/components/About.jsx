const chips = ['High ownership', 'Mentoring', 'Stakeholder collaboration', 'Performance-first']

export default function About() {
  return (
    <section
      id="about"
      style={{
        position: 'relative',
        maxWidth: '1180px',
        margin: '0 auto',
        padding: 'clamp(90px,12vw,150px) clamp(20px,5vw,64px)',
      }}
    >
      <div
        className="two-col"
        style={{
          display: 'grid',
          gridTemplateColumns: '.85fr 1.15fr',
          gap: 'clamp(36px,6vw,80px)',
          alignItems: 'start',
        }}
      >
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
            (01) — About
          </div>
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(28px,3.4vw,40px)',
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: '-.02em',
            }}
          >
            High ownership.
            <br />
            Clean architecture.
            <br />
            <span
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontStyle: 'italic',
                fontWeight: 400,
                color: '#8B7CF6',
              }}
            >
              Real craft.
            </span>
          </div>
        </div>

        <div data-reveal>
          <p
            style={{
              fontSize: 'clamp(17px,1.9vw,23px)',
              lineHeight: 1.6,
              color: '#c9cbd6',
              fontWeight: 300,
              marginBottom: '26px',
            }}
          >
            Flutter Developer with{' '}
            <span style={{ color: '#EDEEF2', fontWeight: 500 }}>3+ years</span> building Android and
            iOS applications using Flutter and Dart — from customer-facing flows to operational
            workflows, API integrations, testing and production releases.
          </p>
          <p style={{ fontSize: '15.5px', lineHeight: 1.75, color: '#9a9db0', marginBottom: '22px' }}>
            Skilled across the full SDLC: Clean Architecture, Provider / Bloc / Cubit / Riverpod
            state management, REST APIs, WebSockets, Firebase, performance optimization,
            Test-Driven Development, CI/CD, third-party integrations, and App&nbsp;Store /
            Play&nbsp;Store deployments.
          </p>
          <p style={{ fontSize: '15.5px', lineHeight: 1.75, color: '#9a9db0', marginBottom: '34px' }}>
            I lean on <span style={{ color: '#EDEEF2', fontWeight: 500 }}>AI-driven development
            workflows</span> — including Claude&nbsp;Code for custom skills, agents and commands,
            plus Model&nbsp;Context&nbsp;Protocol integrations — to boost engineering velocity.
            Comfortable in fast-paced product teams with mentoring and close collaboration with
            stakeholders, QA and business teams.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {chips.map((c) => (
              <span
                key={c}
                style={{
                  padding: '8px 15px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,.1)',
                  background: 'rgba(255,255,255,.02)',
                  fontSize: '13px',
                  color: '#c9cbd6',
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
