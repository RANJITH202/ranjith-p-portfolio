const items = [
  { period:'2022 – Present', role:'Flutter Developer',              desc:'3+ years building cross-platform mobile apps across fintech, healthcare, logistics, and e-commerce. Delivered to App Store and Play Store for clients in India and the USA.' },
  { period:'Architecture',   role:'Flutter Clean Architecture',     desc:'Feature-first module organization, separating data, domain, and presentation layers. Consistent use of BLoC/Cubit for state management and GetIt for dependency injection.' },
  { period:'Testing',        role:'Unit · Widget · Integration',    desc:'Hands-on experience writing unit, widget, and integration tests in Flutter. Focused on reliability, regression prevention, and maintainability in sprint-based environments.' },
  { period:'Deployment',     role:'App Store & Play Store',         desc:'Full familiarity with Apple App Store and Google Play deployment pipelines including AdHoc, Enterprise, and multi-environment flavor setups for staging and production.' },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">Background</div>
      <h2 className="section-title">Experience & <span>Skills</span></h2>
      <div style={{position:'relative',paddingLeft:'24px'}}>
        <div style={{position:'absolute',left:0,top:'8px',bottom:0,width:'1px',background:'var(--border)'}}/>
        {items.map((it,i) => (
          <div key={i} style={{position:'relative',marginBottom:'40px'}}>
            <div style={{position:'absolute',left:'-28px',top:'6px',width:'10px',height:'10px',borderRadius:'50%',background:'var(--accent)',border:'2px solid var(--bg)'}}/>
            <div style={{fontSize:'11px',color:'var(--accent3)',fontWeight:600,textTransform:'uppercase',letterSpacing:'1px',marginBottom:'4px'}}>{it.period}</div>
            <div style={{fontSize:'16px',fontWeight:700,marginBottom:'8px'}}>{it.role}</div>
            <div style={{fontSize:'13px',color:'var(--muted)',lineHeight:1.7}}>{it.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}