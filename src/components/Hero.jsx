import { useEffect, useRef } from 'react'

const RESUME_URL = '/Ranjith-Palanisamy-Resume.pdf'

const stats = [
  { val: '3+', lab: 'Years' },
  { val: '4', lab: 'Shipped apps' },
  { val: 'iOS·Android', lab: 'Cross-platform' },
]

export default function Hero() {
  const canvasRef = useRef(null)

  // Three.js hero: a floating metallic phone with a procedural app UI screen,
  // a particle field, and lights that follow the pointer. Ported from the
  // design prototype's _initHero.
  useEffect(() => {
    const canvas = canvasRef.current
    let disposed = false
    let cleanup = null

    const start = () => {
      const THREE = window.THREE
      if (disposed || !canvas || !THREE) return

      let raf = 0
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
      camera.position.set(0, 0, 9)

      const size = () => {
        const r = canvas.getBoundingClientRect()
        renderer.setSize(r.width, r.height, false)
        camera.aspect = r.width / r.height
        camera.updateProjectionMatrix()
      }

      const phone = new THREE.Group()
      const rounded = (w, h, r) => {
        const s = new THREE.Shape()
        const x = -w / 2,
          y = -h / 2
        s.moveTo(x + r, y)
        s.lineTo(x + w - r, y)
        s.quadraticCurveTo(x + w, y, x + w, y + r)
        s.lineTo(x + w, y + h - r)
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
        s.lineTo(x + r, y + h)
        s.quadraticCurveTo(x, y + h, x, y + h - r)
        s.lineTo(x, y + r)
        s.quadraticCurveTo(x, y, x + r, y)
        return s
      }

      const bodyGeo = new THREE.ExtrudeGeometry(rounded(2.5, 5.1, 0.42), {
        depth: 0.28,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.06,
        bevelSegments: 4,
      })
      bodyGeo.center()
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x0c0e14,
        metalness: 0.9,
        roughness: 0.28,
      })
      const body = new THREE.Mesh(bodyGeo, bodyMat)
      phone.add(body)

      // Procedural PerkyBot-style app UI painted to a canvas texture.
      const tex = document.createElement('canvas')
      tex.width = 420
      tex.height = 880
      const g = tex.getContext('2d')
      const grd = g.createLinearGradient(0, 0, 0, 880)
      grd.addColorStop(0, '#0a1020')
      grd.addColorStop(1, '#0a0d16')
      g.fillStyle = grd
      g.fillRect(0, 0, 420, 880)
      g.fillStyle = '#4EA8FF'
      g.beginPath()
      g.arc(60, 90, 26, 0, 7)
      g.fill()
      g.fillStyle = '#EDEEF2'
      g.font = '600 26px sans-serif'
      g.fillText('PerkyBot', 100, 84)
      g.fillStyle = '#4EFF9F'
      g.font = '500 15px sans-serif'
      g.fillText('● online', 100, 110)
      const bubble = (x, y, w, h, c) => {
        g.fillStyle = c
        g.beginPath()
        const r = 18,
          X = x,
          Y = y
        g.moveTo(X + r, Y)
        g.arcTo(X + w, Y, X + w, Y + h, r)
        g.arcTo(X + w, Y + h, X, Y + h, r)
        g.arcTo(X, Y + h, X, Y, r)
        g.arcTo(X, Y, X + w, Y, r)
        g.fill()
      }
      bubble(40, 170, 250, 64, '#151b2b')
      bubble(130, 254, 250, 54, 'rgba(78,168,255,.9)')
      bubble(40, 332, 220, 54, '#151b2b')
      bubble(110, 410, 270, 70, 'rgba(139,124,246,.85)')
      bubble(40, 510, 340, 210, '#0f1522')
      g.strokeStyle = '#4EA8FF'
      g.lineWidth = 3
      g.beginPath()
      const pts = [
        [70, 680],
        [120, 640],
        [170, 655],
        [220, 600],
        [270, 615],
        [320, 560],
        [360, 575],
      ]
      pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])))
      g.stroke()
      g.fillStyle = '#8B7CF6'
      pts.forEach((p) => {
        g.beginPath()
        g.arc(p[0], p[1], 4, 0, 7)
        g.fill()
      })
      g.fillStyle = '#6b6f7d'
      g.font = '500 15px sans-serif'
      g.fillText('Weekly wellness', 66, 545)
      bubble(40, 780, 340, 60, '#151b2b')
      g.fillStyle = '#4EA8FF'
      g.beginPath()
      g.arc(350, 810, 22, 0, 7)
      g.fill()

      const screenTex = new THREE.CanvasTexture(tex)
      const screenGeo = new THREE.PlaneGeometry(2.28, 4.9)
      const screenMat = new THREE.MeshBasicMaterial({ map: screenTex })
      const screen = new THREE.Mesh(screenGeo, screenMat)
      screen.position.z = 0.19
      phone.add(screen)
      phone.rotation.set(-0.05, 0.34, 0.05)
      phone.scale.set(0.94, 0.94, 0.94)
      phone.position.x = 2.0
      scene.add(phone)

      // Particle field.
      const N = 900
      const pg = new THREE.BufferGeometry()
      const pos = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 26
        pos[i * 3 + 1] = (Math.random() - 0.5) * 18
        pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3
      }
      pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const pm = new THREE.PointsMaterial({
        color: 0x8fb6ff,
        size: 0.028,
        transparent: true,
        opacity: 0.7,
      })
      const points = new THREE.Points(pg, pm)
      scene.add(points)

      scene.add(new THREE.AmbientLight(0x334455, 0.6))
      const l1 = new THREE.PointLight(0x4ea8ff, 14, 40)
      l1.position.set(-4, 4, 6)
      scene.add(l1)
      const l2 = new THREE.PointLight(0x8b7cf6, 12, 40)
      l2.position.set(5, -3, 5)
      scene.add(l2)
      const l3 = new THREE.DirectionalLight(0xffffff, 0.5)
      l3.position.set(0, 5, 8)
      scene.add(l3)

      let tx = 0,
        ty = 0
      const onMove = (e) => {
        tx = e.clientX / innerWidth - 0.5
        ty = e.clientY / innerHeight - 0.5
      }
      window.addEventListener('mousemove', onMove)

      size()
      const onResize = size
      window.addEventListener('resize', onResize)

      let t = 0
      const render = () => {
        if (disposed) return
        t += 0.01
        phone.rotation.y = 0.34 + Math.sin(t * 0.6) * 0.13 + tx * 0.45
        phone.rotation.x = -0.05 + Math.cos(t * 0.5) * 0.06 - ty * 0.35
        phone.position.y = Math.sin(t * 0.8) * 0.14
        points.rotation.y = t * 0.03
        points.rotation.x = t * 0.01
        l1.position.x = -4 + tx * 4
        l1.position.y = 4 - ty * 4
        l2.position.x = 5 + tx * 3
        camera.position.x = tx * 0.6
        camera.position.y = -ty * 0.4
        camera.lookAt(0, 0, 0)
        renderer.render(scene, camera)
        raf = requestAnimationFrame(render)
      }
      render()

      cleanup = () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('resize', onResize)
        bodyGeo.dispose()
        bodyMat.dispose()
        screenGeo.dispose()
        screenMat.dispose()
        screenTex.dispose()
        pg.dispose()
        pm.dispose()
        renderer.dispose()
      }
    }

    // Three.js loads from a CDN <script>; poll briefly until the global lands.
    let tries = 60
    const wait = () => {
      if (disposed) return
      if (window.THREE) return start()
      if (tries-- <= 0) return
      setTimeout(wait, 80)
    }
    wait()

    return () => {
      disposed = true
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        background:
          'radial-gradient(1200px 700px at 72% 38%,rgba(78,168,255,.10),transparent 60%),radial-gradient(900px 600px at 20% 80%,rgba(139,124,246,.09),transparent 60%),#05060A',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(120% 90% at 50% 0,transparent 55%,rgba(5,6,10,.65) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="hero-grid"
        style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: '1280px',
          margin: '0 auto',
          minHeight: '100vh',
          display: 'grid',
          gridTemplateColumns: '1.05fr .95fr',
          alignItems: 'center',
          gap: '40px',
          padding: '120px clamp(20px,5vw,64px) 80px',
          pointerEvents: 'none',
        }}
      >
        <div style={{ pointerEvents: 'auto' }}>
          <div
            data-hero="1"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '9px',
              padding: '7px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,.1)',
              background: 'rgba(255,255,255,.02)',
              fontSize: '12.5px',
              letterSpacing: '.06em',
              textTransform: 'uppercase',
              color: '#9a9db0',
              marginBottom: '26px',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#4EFF9F',
                boxShadow: '0 0 10px #4EFF9F',
                animation: 'pulseGlow 2s infinite',
              }}
            />
            Flutter Developer · iOS &amp; Android
          </div>

          <h1
            data-hero="2"
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 600,
              fontSize: 'clamp(38px,6.4vw,86px)',
              lineHeight: 0.98,
              letterSpacing: '-.02em',
              marginBottom: '24px',
            }}
          >
            Building{' '}
            <span
              style={{
                fontFamily: "'Instrument Serif',serif",
                fontStyle: 'italic',
                fontWeight: 400,
                background: 'linear-gradient(120deg,#4EA8FF,#8B7CF6 60%,#67E8F9)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              premium
            </span>
            <br />
            mobile experiences.
          </h1>

          <p
            data-hero="3"
            style={{
              maxWidth: '500px',
              fontSize: 'clamp(15px,1.5vw,18px)',
              lineHeight: 1.65,
              color: '#9a9db0',
              marginBottom: '36px',
            }}
          >
            3+ years crafting Android &amp; iOS apps with Flutter and Dart — clean
            architecture, buttery performance, and shipped to the App&nbsp;Store and
            Play&nbsp;Store.
          </p>

          <div
            data-hero="4"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}
          >
            <a
              href="#work"
              data-link
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '9px',
                padding: '14px 24px',
                borderRadius: '12px',
                background: 'linear-gradient(120deg,#4EA8FF,#3A7Bff)',
                color: '#05060A',
                fontWeight: 600,
                fontSize: '14.5px',
                boxShadow: '0 10px 34px rgba(78,168,255,.34)',
              }}
            >
              View the work
              <span style={{ fontSize: '16px' }}>→</span>
            </a>
            <a
              href={RESUME_URL}
              download
              data-link
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '9px',
                padding: '14px 22px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,.14)',
                color: '#EDEEF2',
                fontWeight: 500,
                fontSize: '14.5px',
                background: 'rgba(255,255,255,.02)',
              }}
            >
              Download résumé
              <span style={{ fontSize: '14px', color: '#9a9db0' }}>PDF</span>
            </a>
          </div>

          <div
            data-hero="5"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '26px',
              marginTop: '52px',
              fontFamily: "'Space Grotesk',sans-serif",
            }}
          >
            {stats.map((s, i) => (
              <div key={s.lab} style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
                {i > 0 && (
                  <div style={{ width: '1px', height: '34px', background: 'rgba(255,255,255,.1)' }} />
                )}
                <div>
                  <div style={{ fontSize: '26px', fontWeight: 600, color: '#EDEEF2' }}>{s.val}</div>
                  <div
                    style={{
                      fontSize: '12px',
                      letterSpacing: '.04em',
                      color: '#6b6f7d',
                      textTransform: 'uppercase',
                      marginTop: '2px',
                    }}
                  >
                    {s.lab}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '26px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: '#6b6f7d',
          fontSize: '11px',
          letterSpacing: '.22em',
          textTransform: 'uppercase',
        }}
      >
        Scroll
        <span
          style={{ width: '1px', height: '34px', background: 'linear-gradient(#4EA8FF,transparent)' }}
        />
      </div>
    </section>
  )
}
