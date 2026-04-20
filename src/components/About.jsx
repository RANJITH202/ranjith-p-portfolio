const skillGroups = [
  { title:'Core',        color:'purple', tags:['Flutter','Dart','Clean Architecture','BLoC / Cubit','Provider','GetIt'] },
  { title:'Integrations',color:'green',  tags:['Firebase','Google Maps API','Razorpay','Agora','REST / WebSocket','OpenTelemetry'] },
  { title:'Tooling',     color:'gray',   tags:['Git / GitHub','Jira / Trello','Kotlin','Swift','SQLite','AWS'] },
]

const tagStyle = {
  purple:{ background:'rgba(124,106,247,0.12)', color:'#a78bfa', border:'1px solid rgba(124,106,247,0.2)' },
  green: { background:'rgba(56,217,169,0.1)',   color:'#38d9a9', border:'1px solid rgba(56,217,169,0.2)' },
  gray:  { background:'rgba(255,255,255,0.04)', color:'var(--muted)', border:'1px solid var(--border)' },
}

export default function About() {
  return (
    <section id="about">
      <div className="section-label">About me</div>
      <h2 className="section-title">Who I <span>am</span></h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'48px',alignItems:'start'}}>
        <div style={{color:'var(--muted)',lineHeight:1.8,fontSize:'15px'}}>
          <p>I'm a Flutter developer with 3+ years of hands-on experience building cross-platform mobile applications from the ground up. I thrive across the full SDLC — from requirement analysis through to App Store deployment.</p>
          <p style={{marginTop:'16px'}}>I'm passionate about clean architecture, performance optimization, and delivering polished user experiences. I've worked in fast-paced Agile teams on everything from fintech super apps to AI-powered pet health platforms.</p>
          <p style={{marginTop:'16px'}}>I enjoy writing maintainable, scalable code following OOP principles and design patterns — taking pride in making apps faster and smaller, not just functional.</p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'20px'}}>
          {skillGroups.map(g => (
            <div key={g.title}>
              <div style={{fontSize:'11px',fontWeight:600,textTransform:'uppercase',letterSpacing:'1.5px',color:'var(--muted)',marginBottom:'10px'}}>{g.title}</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'8px'}}>
                {g.tags.map(t => (
                  <span key={t} style={{...tagStyle[g.color],borderRadius:'6px',padding:'4px 10px',fontSize:'12px',fontWeight:500}}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}