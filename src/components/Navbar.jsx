import { useState, useEffect } from 'react'

const links = ['About','Projects','Experience','Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position:'sticky', top:0, zIndex:100,
      background: scrolled ? 'rgba(13,13,20,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:'0 6%', height:'56px', transition:'all 0.3s'
    }}>
      <div style={{fontWeight:700, fontSize:'18px', letterSpacing:'-0.5px'}}>
        Ranjith<span style={{color:'var(--accent2)'}}>.</span>
      </div>
      <div style={{display:'flex', gap:'28px'}}>
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{fontSize:'13px', color:'var(--muted)', transition:'color 0.2s'}}
            onMouseEnter={e=>e.target.style.color='var(--text)'}
            onMouseLeave={e=>e.target.style.color='var(--muted)'}>
            {l}
          </a>
        ))}
      </div>
    </nav>
  )
}