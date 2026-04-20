import { useEffect, useState } from 'react'

const stats = [
  { val:'3+', lab:'Years Experience' },
  { val:'4+', lab:'Apps Shipped' },
  { val:'2',  lab:'Platforms (iOS & Android)' },
]

export default function Hero() {
  const [show, setShow] = useState(false)
  useEffect(() => { setTimeout(() => setShow(true), 100) }, [])

  return (
    <section id="hero" style={{
      minHeight:'100vh', display:'flex', flexDirection:'column',
      justifyContent:'center', paddingTop:'80px', paddingBottom:'80px',
      opacity: show ? 1 : 0, transform: show ? 'none' : 'translateY(20px)',
      transition:'all 0.7s ease'
    }}>
      <div style={{
        display:'inline-flex', alignItems:'center', gap:'6px',
        background:'rgba(124,106,247,0.12)', border:'1px solid rgba(124,106,247,0.25)',
        borderRadius:'20px', padding:'4px 14px', fontSize:'12px',
        color:'var(--tag-txt)', marginBottom:'24px', width:'fit-content'
      }}>
        <span style={{width:'6px',height:'6px',borderRadius:'50%',background:'var(--accent3)',display:'inline-block',animation:'pulse 2s infinite'}}/>
        Open to opportunities
      </div>

      <h1 style={{
        fontSize:'clamp(42px,7vw,80px)', fontWeight:800,
        lineHeight:1.1, letterSpacing:'-2px', marginBottom:'16px'
      }}>
        Ranjith P<br/>
        <span style={{background:'linear-gradient(135deg,#a78bfa,#38d9a9)'
          ,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
          Flutter Developer
        </span>
      </h1>

      <p style={{fontSize:'clamp(15px,2.5vw,19px)',color:'var(--muted)',maxWidth:'540px',marginBottom:'36px'}}>
        3+ years building cross-platform mobile experiences with Flutter & Dart —
        from AI-powered apps to enterprise super apps.
      </p>

      <div style={{display:'flex',gap:'14px',flexWrap:'wrap'}}>
        <button onClick={()=>document.getElementById('projects').scrollIntoView({behavior:'smooth'})}
          style={{padding:'11px 24px',borderRadius:'8px',fontSize:'14px',fontWeight:600,
            cursor:'pointer',border:'none',background:'var(--accent)',color:'#fff',transition:'all 0.2s'}}
          onMouseEnter={e=>{e.target.style.background='#6455e0';e.target.style.transform='translateY(-1px)'}}
          onMouseLeave={e=>{e.target.style.background='var(--accent)';e.target.style.transform='none'}}>
          View Projects
        </button>
        <button onClick={()=>document.getElementById('contact').scrollIntoView({behavior:'smooth'})}
          style={{padding:'11px 24px',borderRadius:'8px',fontSize:'14px',fontWeight:600,
            cursor:'pointer',background:'transparent',color:'var(--text)',
            border:'1px solid var(--border)',transition:'all 0.2s'}}
          onMouseEnter={e=>{e.target.style.borderColor='var(--accent2)';e.target.style.color='var(--accent2)'}}
          onMouseLeave={e=>{e.target.style.borderColor='var(--border)';e.target.style.color='var(--text)'}}>
          Contact Me
        </button>
      </div>

      <div style={{display:'flex',gap:'40px',marginTop:'60px',paddingTop:'40px',borderTop:'1px solid var(--border)',flexWrap:'wrap'}}>
        {stats.map(s => (
          <div key={s.lab}>
            <div style={{fontSize:'28px',fontWeight:700,color:'var(--accent2)'}}>{s.val}</div>
            <div style={{fontSize:'12px',color:'var(--muted)',marginTop:'2px'}}>{s.lab}</div>
          </div>
        ))}
      </div>

      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
    </section>
  )
}