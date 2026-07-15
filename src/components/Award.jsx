export default function Award() {
  return (
    <section
      style={{
        position: 'relative',
        padding: 'clamp(20px,5vw,40px) clamp(20px,5vw,64px) clamp(60px,8vw,90px)',
      }}
    >
      <div
        data-reveal
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,.09)',
          background:
            'radial-gradient(700px 300px at 20% 0%,rgba(139,124,246,.16),transparent 65%),radial-gradient(600px 300px at 90% 100%,rgba(78,168,255,.14),transparent 60%),#0a0c14',
          padding: 'clamp(34px,5vw,54px)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '66px',
              height: '66px',
              borderRadius: '18px',
              background: 'linear-gradient(140deg,#8B7CF6,#4EA8FF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px',
              boxShadow: '0 14px 40px rgba(139,124,246,.4)',
              flexShrink: 0,
            }}
          >
            🏆
          </div>
          <div style={{ flex: 1, minWidth: '240px' }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '12.5px',
                letterSpacing: '.1em',
                color: '#8B7CF6',
                marginBottom: '8px',
              }}
            >
              Q3 2025 · OCTOBER 2025
            </div>
            <h3
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: 'clamp(24px,3.2vw,34px)',
                fontWeight: 600,
                letterSpacing: '-.01em',
                marginBottom: '6px',
              }}
            >
              The Agile Achiever Award
            </h3>
            <div style={{ fontSize: '15px', color: '#9a9db0', marginBottom: '16px' }}>
              Soft Suave Technologies Pvt. Ltd.
            </div>
            <p style={{ fontSize: '15.5px', lineHeight: 1.7, color: '#c9cbd6', maxWidth: '560px' }}>
              Awarded for outstanding and exemplary work, professional growth, enthusiasm, and
              consistent delivery excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
