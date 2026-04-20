import { useState, useRef, useEffect } from 'react'

const projects = [
  {
    icon:'🐾', name:'Perky Pet', org:'AI Pet Health App',
    video:'/videos/perky-pet.mp4',
    desc:'AI-powered pet health & wellness platform with PerkyBot assistant, voice I/O, multi-provider OAuth, FL Chart analytics, and Flutter Map for vet locations.',
    tags:['Flutter','BLoC','Firebase','OpenTelemetry','GoRouter','Dio'],
  },
  {
    icon:'🏦', name:'ABCD Super App', org:'Aditya Birla Capital',
    video:'/videos/perky-pet.mp4',
    desc:'Enterprise cross-platform super app with Razorpay payments, barcode scanning, location services, and Firestore. Delivered across Android, iOS & Web.',
    tags:['Flutter','Razorpay','Firebase','SQLite','Provider','GoRouter'],
  },
  {
    icon:'🛒', name:'Shop My Exchange', org:'AAFES – US Military',
    video:'/videos/perky-pet.mp4',
    desc:'Refactored FlutterFlow app to Clean Architecture. 30x performance boost, app size cut by 50%+. Deployed to App Store & Play Store across 4 environments.',
    tags:['Flutter','Clean Arch','Material 4','Commerce Tools','Braze'],
  },
  {
    icon:'🚚', name:'DeLytix MGT', org:'Logistics Platform',
    video:'/videos/perky-pet.mp4',
    desc:'Real-time logistics management app with Google Maps SDK, barcode scanning for product tracking, and live delivery notifications for teams.',
    tags:['Flutter','Dio','Google Maps','WebSocket'],
  },
]

function PhoneShell({ videoSrc, playing, onPlay }) {
  const vidRef = useRef(null)

  useEffect(() => {
    if (!vidRef.current) return
    vidRef.current.pause()
    vidRef.current.load()
  }, [videoSrc])

  const handlePlay = () => {
    onPlay()
    vidRef.current?.play()
  }

  const handleEnded = () => onPlay(false)

  // live clock
  const [time, setTime] = useState(() => {
    const n = new Date()
    return `${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`
  })
  useEffect(() => {
    const t = setInterval(() => {
      const n = new Date()
      setTime(`${String(n.getHours()).padStart(2,'0')}:${String(n.getMinutes()).padStart(2,'0')}`)
    }, 10000)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{width:'260px',flexShrink:0}}>
      <div style={{
        background:'linear-gradient(160deg,#2a2a3e,#1a1a28)',
        borderRadius:'48px', padding:'13px',
        border:'1.5px solid rgba(255,255,255,0.12)',
        boxShadow:'0 0 0 1px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.06),0 40px 80px rgba(0,0,0,0.6)',
        position:'relative',
      }}>
        {/* volume button */}
        <div style={{position:'absolute',left:'-4px',top:'90px',width:'4px',height:'36px',background:'#1e1e2e',borderRadius:'3px 0 0 3px',border:'1px solid rgba(255,255,255,0.06)'}}/>
        {/* power button */}
        <div style={{position:'absolute',right:'-4px',top:'110px',width:'4px',height:'56px',background:'#1e1e2e',borderRadius:'0 3px 3px 0',border:'1px solid rgba(255,255,255,0.06)'}}/>

        <div style={{background:'#000',borderRadius:'36px',overflow:'hidden',position:'relative',aspectRatio:'9/19.5'}}>
          {/* dynamic island */}
          <div style={{position:'absolute',top:'10px',left:'50%',transform:'translateX(-50%)',width:'88px',height:'26px',background:'#0d0d14',borderRadius:'20px',zIndex:10,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <div style={{width:'10px',height:'10px',borderRadius:'50%',background:'#1a1a1a',border:'1.5px solid #2a2a2a'}}/>
          </div>

          {/* status bar */}
          <div style={{position:'absolute',top:0,left:0,right:0,height:'44px',display:'flex',alignItems:'flex-start',justifyContent:'space-between',padding:'8px 18px 0',fontSize:'10px',fontWeight:600,color:'rgba(255,255,255,0.75)',zIndex:9,background:'linear-gradient(to bottom,rgba(0,0,0,0.5),transparent)'}}>
            <span>{time}</span>
            <div style={{display:'flex',gap:'5px',alignItems:'center'}}>
              {/* signal */}
              <svg width="13" height="10" viewBox="0 0 14 10" fill="rgba(255,255,255,0.75)"><rect x="0" y="4" width="2" height="6" rx="1"/><rect x="3" y="2.5" width="2" height="7.5" rx="1"/><rect x="6" y="1" width="2" height="9" rx="1"/><rect x="9" y="0" width="2" height="10" rx="1"/></svg>
              {/* wifi */}
              <svg width="13" height="10" viewBox="0 0 20 14" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5"><path d="M1 4.5C4.5 1 9 0 10 0s5.5 1 9 4.5"/><path d="M3.5 7C6 4.5 8 3.5 10 3.5S14 4.5 16.5 7"/><path d="M6.5 9.5C8 8 9 7.5 10 7.5s2 .5 3.5 2"/><circle cx="10" cy="12" r="1.5" fill="rgba(255,255,255,0.75)" stroke="none"/></svg>
              {/* battery */}
              <svg width="20" height="10" viewBox="0 0 22 10" fill="none"><rect x="0.5" y="0.5" width="18" height="9" rx="2.5" stroke="rgba(255,255,255,0.75)"/><rect x="2" y="2" width="13" height="6" rx="1.5" fill="rgba(255,255,255,0.75)"/><path d="M20 3.5v3c.8-.4 1.3-1 1.3-1.5S20.8 3.9 20 3.5z" fill="rgba(255,255,255,0.75)"/></svg>
            </div>
          </div>

          {/* play overlay */}
          {!playing && (
            <div onClick={handlePlay} style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,0.45)',zIndex:8,cursor:'pointer'}}>
              <div style={{width:'56px',height:'56px',borderRadius:'50%',background:'rgba(124,106,247,0.9)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
          )}

          <video ref={vidRef} src={videoSrc} muted playsInline preload="metadata"
            onEnded={handleEnded}
            style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}
          />

          {/* home bar */}
          <div style={{position:'absolute',bottom:'8px',left:'50%',transform:'translateX(-50%)',width:'90px',height:'4px',background:'rgba(255,255,255,0.3)',borderRadius:'3px',zIndex:10}}/>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)

  const select = (i) => {
    setActive(i)
    setPlaying(false)
  }

  const p = projects[active]

  return (
    <section id="projects">
      <div className="section-label">Work</div>
      <h2 className="section-title">Featured <span>Projects</span></h2>

      <div style={{display:'flex',gap:'52px',alignItems:'center',flexWrap:'wrap',justifyContent:'center'}}>
        <PhoneShell videoSrc={p.video} playing={playing} onPlay={(v=true) => setPlaying(v)} />

        <div style={{flex:1,minWidth:'280px',maxWidth:'400px'}}>
          <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
            {projects.map((proj, i) => (
              <div key={i} onClick={() => select(i)} style={{
                background: i===active ? 'rgba(124,106,247,0.08)' : 'var(--bg2)',
                border: `1px solid ${i===active ? 'var(--accent)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius:'14px', padding:'16px 20px', cursor:'pointer',
                display:'flex', alignItems:'center', gap:'14px', transition:'all 0.2s'
              }}>
                <div style={{width:'40px',height:'40px',borderRadius:'10px',background:'rgba(255,255,255,0.04)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'20px',flexShrink:0}}>
                  {proj.icon}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'14px',fontWeight:700,marginBottom:'3px'}}>{proj.name}</div>
                  <div style={{fontSize:'11px',color:'var(--muted)'}}>{proj.org}</div>
                </div>
                <div style={{fontSize:'18px',color:'var(--accent)',opacity: i===active ? 1 : 0, transition:'opacity 0.2s'}}>›</div>
              </div>
            ))}
          </div>

          <div style={{marginTop:'20px',background:'var(--bg2)',border:'1px solid rgba(124,106,247,0.2)',borderRadius:'14px',padding:'20px'}}>
            <p style={{fontSize:'13px',color:'var(--muted)',lineHeight:1.7,marginBottom:'14px'}}>{p.desc}</p>
            <div style={{display:'flex',flexWrap:'wrap',gap:'6px'}}>
              {p.tags.map(t => (
                <span key={t} style={{fontSize:'11px',background:'rgba(124,106,247,0.1)',color:'var(--tag-txt)',border:'1px solid rgba(124,106,247,0.2)',borderRadius:'5px',padding:'3px 9px'}}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}