const links = [
  { icon:'✉', label:'Email me',  href:'mailto:ranjith@example.com' },
  { icon:'⌥', label:'GitHub',   href:'https://github.com' },
  { icon:'in', label:'LinkedIn', href:'https://linkedin.com' },
]

export default function Contact() {
  return (
    <section id="contact" style={{textAlign:'center'}}>
      <div style={{maxWidth:'540px',margin:'0 auto'}}>
        <div className="section-label" style={{justifyContent:'center',display:'flex'}}>Get in touch</div>
        <h2 className="section-title">Let's <span>work together</span></h2>
        <p style={{color:'var(--muted)',marginBottom:'32px',fontSize:'15px'}}>
          I'm open to full-time roles, freelance projects, and collaboration. Feel free to reach out — I'd love to hear from you.
        </p>
        <div style={{display:'flex',justifyContent:'center',gap:'14px',flexWrap:'wrap'}}>
          {links.map(l => (
            <a key={l.label} href={l.href}
              style={{display:'flex',alignItems:'center',gap:'8px',background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:'10px',padding:'12px 20px',fontSize:'13px',color:'var(--text)',transition:'all 0.2s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent2)';e.currentTarget.style.color='var(--accent2)';e.currentTarget.style.transform='translateY(-2px)'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text)';e.currentTarget.style.transform='none'}}>
              <span style={{fontSize:'15px'}}>{l.icon}</span> {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}