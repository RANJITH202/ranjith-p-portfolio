import { useEffect, useRef } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#timeline', label: 'Journey' },
]

export default function Navbar() {
  const navRef = useRef(null)

  // Highlight the nav link for whichever section is in view.
  useEffect(() => {
    const anchors = [...(navRef.current?.querySelectorAll('[data-nav][data-link]') || [])]
    const ids = ['about', 'skills', 'work', 'timeline']
    const onScroll = () => {
      let active = null
      ids.forEach((id) => {
        const s = document.getElementById(id)
        if (s && s.getBoundingClientRect().top < innerHeight * 0.4) active = id
      })
      anchors.forEach((a) => {
        const on = a.getAttribute('href') === '#' + active
        a.style.color = on ? '#EDEEF2' : '#9a9db0'
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px clamp(20px,5vw,64px)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        background: 'linear-gradient(180deg,rgba(5,6,10,.72),rgba(5,6,10,0))',
        borderBottom: '1px solid rgba(255,255,255,.04)',
      }}
    >
      <a
        href="#home"
        data-nav
        data-link
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '11px',
          fontFamily: "'Space Grotesk',sans-serif",
          fontWeight: 600,
          letterSpacing: '.02em',
          color: '#EDEEF2',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            width: '30px',
            height: '30px',
            borderRadius: '9px',
            background: 'linear-gradient(140deg,#4EA8FF,#8B7CF6)',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            color: '#05060A',
            boxShadow: '0 6px 20px rgba(78,168,255,.35)',
          }}
        >
          RP
        </span>
        <span style={{ fontSize: '15px' }}>
          Ranjith<span style={{ color: '#5b5f6b' }}>.</span>Palanisamy
        </span>
      </a>

      <div
        className="reveal-cursor"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(14px,2vw,30px)',
          fontSize: '13.5px',
          fontWeight: 500,
          letterSpacing: '.02em',
        }}
      >
        {links.map((l) => (
          <a key={l.href} href={l.href} data-nav data-link style={{ color: '#9a9db0' }}>
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          data-link
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '9px 17px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,.14)',
            color: '#EDEEF2',
            background: 'rgba(255,255,255,.02)',
          }}
        >
          Get in touch
        </a>
      </div>
    </nav>
  )
}
