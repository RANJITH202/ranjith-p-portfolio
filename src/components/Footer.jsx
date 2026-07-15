export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,.06)',
        padding: '30px clamp(20px,5vw,64px)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#5b5f6b',
        fontSize: '13px',
      }}
    >
      <div style={{ fontFamily: "'Space Grotesk',sans-serif", color: '#9a9db0' }}>
        Ranjith Palanisamy — Flutter Developer
      </div>
      <div>Designed &amp; built with care · © 2025</div>
      <a href="#home" data-link style={{ color: '#9a9db0' }}>
        Back to top ↑
      </a>
    </footer>
  )
}
