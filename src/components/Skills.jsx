import { useEffect, useRef } from 'react'

const groups = [
  { name: 'Mobile', color: '#4EA8FF', skills: ['Flutter', 'Dart', 'Android', 'iOS', 'Kotlin', 'Java', 'Platform Channels'] },
  { name: 'Architecture', color: '#8B7CF6', skills: ['Provider', 'Bloc', 'Cubit', 'Riverpod', 'GetIt', 'Clean Arch', 'SOLID', 'GoRouter'] },
  { name: 'APIs & Cloud', color: '#67E8F9', skills: ['REST', 'WebSocket', 'Socket.io', 'Dio', 'Firebase', 'Firestore', 'FCM'] },
  { name: 'AI-Driven Dev', color: '#4EFF9F', skills: ['Claude Code', 'MCP', 'Connectors', 'Plugins'] },
  { name: 'Testing', color: '#FFB84E', skills: ['TDD', 'Unit Tests', 'Widget Tests', 'Code Reviews'] },
  { name: 'Integrations', color: '#FF7EB6', skills: ['Google Maps', 'Push', 'Razorpay', 'Agora', 'OAuth', 'Analytics'] },
  { name: 'Tooling & Deploy', color: '#B0B4C0', skills: ['Git', 'GitHub', 'Jira', 'CI/CD', 'Flavors', 'App Store', 'Play Store', 'UAT'] },
]

export default function Skills() {
  const canvasRef = useRef(null)
  const legendRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const legend = legendRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let W,
      H,
      hubs = [],
      nodes = [],
      hovered = -1,
      mouse = { x: -999, y: -999 }
    let raf = 0

    const dpr = () => Math.min(devicePixelRatio, 2)

    const build = () => {
      const r = canvas.getBoundingClientRect()
      W = r.width
      H = r.height
      canvas.width = W * dpr()
      canvas.height = H * dpr()
      ctx.setTransform(dpr(), 0, 0, dpr(), 0, 0)
      hubs = []
      nodes = []
      const cx = W / 2,
        cy = H / 2 - 24
      const R = Math.min(W, H) * 0.3
      groups.forEach((grp, gi) => {
        const ang = (gi / groups.length) * Math.PI * 2 - Math.PI / 2
        const hx = cx + Math.cos(ang) * R
        const hy = cy + Math.sin(ang) * R * 0.82
        hubs.push({ x: hx, y: hy, bx: hx, by: hy, color: grp.color, label: grp.name, gi, hub: true, ph: Math.random() * 7 })
        grp.skills.forEach((sk, si) => {
          const sa = ang + (si - (grp.skills.length - 1) / 2) * 0.34
          const sr = 58 + (si % 2) * 20
          nodes.push({
            x: hx + Math.cos(sa) * sr,
            y: hy + Math.sin(sa) * sr,
            bx: hx + Math.cos(sa) * sr,
            by: hy + Math.sin(sa) * sr,
            color: grp.color,
            label: sk,
            gi,
            hub: false,
            ph: Math.random() * 7,
          })
        })
      })
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
      nodes.forEach((n) => {
        const hub = hubs[n.gi]
        const dim = hovered >= 0 && hovered !== n.gi
        ctx.strokeStyle = n.color + (dim ? '10' : '33')
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(hub.x, hub.y)
        ctx.lineTo(n.x, n.y)
        ctx.stroke()
      })
      ctx.strokeStyle = 'rgba(255,255,255,.05)'
      ctx.beginPath()
      hubs.forEach((h, i) => (i ? ctx.lineTo(h.x, h.y) : ctx.moveTo(h.x, h.y)))
      ctx.closePath()
      ctx.stroke()

      const all = nodes.concat(hubs)
      all.forEach((n) => {
        n.x = n.bx + Math.sin(t * 0.0009 + n.ph) * 7
        n.y = n.by + Math.cos(t * 0.0011 + n.ph) * 7
        const dx = n.x - mouse.x,
          dy = n.y - mouse.y,
          d = Math.hypot(dx, dy)
        if (d < 90) {
          const f = ((90 - d) / 90) * 10
          n.x += (dx / d) * f
          n.y += (dy / d) * f
        }
        const dim = hovered >= 0 && hovered !== n.gi
        const rad = n.hub ? 6 : 3.2
        ctx.beginPath()
        const gr = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.hub ? 26 : 14)
        gr.addColorStop(0, n.color + (dim ? '22' : n.hub ? 'cc' : '88'))
        gr.addColorStop(1, n.color + '00')
        ctx.fillStyle = gr
        ctx.arc(n.x, n.y, n.hub ? 26 : 14, 0, 7)
        ctx.fill()
        ctx.beginPath()
        ctx.fillStyle = dim ? n.color + '55' : n.color
        ctx.arc(n.x, n.y, rad, 0, 7)
        ctx.fill()
        if (n.hub) {
          ctx.fillStyle = dim ? 'rgba(237,238,242,.4)' : '#EDEEF2'
          ctx.font = '600 13px "Space Grotesk", sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(n.label, n.x, n.y - 16)
        } else if (hovered === n.gi) {
          ctx.fillStyle = 'rgba(237,238,242,.85)'
          ctx.font = '500 11px "Manrope", sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(n.label, n.x, n.y - 9)
        }
      })
      raf = requestAnimationFrame(draw)
    }

    const onCanvasMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      let best = -1,
        bd = 60
      hubs.forEach((h) => {
        const d = Math.hypot(h.x - mouse.x, h.y - mouse.y)
        if (d < bd) {
          bd = d
          best = h.gi
        }
      })
      nodes.forEach((n) => {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        if (d < 26) best = n.gi
      })
      hovered = best
    }
    const onCanvasLeave = () => {
      mouse.x = -999
      mouse.y = -999
      hovered = -1
    }
    canvas.addEventListener('mousemove', onCanvasMove)
    canvas.addEventListener('mouseleave', onCanvasLeave)

    // Legend chips (built imperatively to match the prototype's hover wiring).
    const chipEls = []
    if (legend) {
      legend.innerHTML = ''
      groups.forEach((grp) => {
        const chip = document.createElement('span')
        chip.style.cssText =
          'display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);font-size:12px;color:#c9cbd6;cursor:pointer;transition:all .25s ease'
        chip.innerHTML =
          '<span style="width:8px;height:8px;border-radius:50%;background:' +
          grp.color +
          ';box-shadow:0 0 8px ' +
          grp.color +
          '"></span>' +
          grp.name
        const enter = () => {
          hovered = grp.gi
          chip.style.borderColor = grp.color
        }
        const leave = () => {
          hovered = -1
          chip.style.borderColor = 'rgba(255,255,255,.1)'
        }
        chip.addEventListener('mouseenter', enter)
        chip.addEventListener('mouseleave', leave)
        legend.appendChild(chip)
        chipEls.push(chip)
      })
    }

    build()
    const onResize = build
    window.addEventListener('resize', onResize)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('mousemove', onCanvasMove)
      canvas.removeEventListener('mouseleave', onCanvasLeave)
      if (legend) legend.innerHTML = ''
    }
  }, [])

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        padding: 'clamp(70px,9vw,110px) clamp(20px,5vw,64px)',
        background: 'linear-gradient(180deg,#05060A,#070810 40%,#05060A)',
      }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
        <div data-reveal style={{ textAlign: 'center', marginBottom: '14px' }}>
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '12.5px',
              letterSpacing: '.22em',
              textTransform: 'uppercase',
              color: '#4EA8FF',
              marginBottom: '16px',
            }}
          >
            (02) — Capabilities
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(28px,4vw,50px)',
              fontWeight: 600,
              letterSpacing: '-.02em',
              lineHeight: 1.05,
            }}
          >
            The stack, as a{' '}
            <span
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontStyle: 'italic',
                fontWeight: 400,
                color: '#67E8F9',
              }}
            >
              constellation
            </span>
          </h2>
          <p
            style={{
              maxWidth: '540px',
              margin: '16px auto 0',
              color: '#9a9db0',
              fontSize: '15px',
              lineHeight: 1.6,
            }}
          >
            Hover a cluster to light it up. Every node is a tool I've shipped with — no filler.
          </p>
        </div>
        <div
          data-reveal
          style={{
            position: 'relative',
            marginTop: '30px',
            borderRadius: '22px',
            border: '1px solid rgba(255,255,255,.07)',
            background:
              'radial-gradient(900px 500px at 50% 40%,rgba(78,168,255,.06),transparent 70%),#070810',
            overflow: 'hidden',
          }}
        >
          <canvas
            ref={canvasRef}
            id="skills-canvas"
            style={{ display: 'block', width: '100%', height: '520px' }}
          />
          <div
            ref={legendRef}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              justifyContent: 'center',
              padding: '16px',
              background: 'linear-gradient(0deg,rgba(7,8,16,.92),transparent)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
