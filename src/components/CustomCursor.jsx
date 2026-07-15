import { useEffect, useRef } from 'react'

// Two-part cursor: an instant dot (mix-blend difference) and a trailing ring
// that lerps toward the pointer and swells over interactive targets.
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Skip on touch / coarse pointers — no hovering cursor there.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.body.classList.add('custom-cursor-on')

    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my
    let raf = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top = my + 'px'
    }
    window.addEventListener('mousemove', onMove)

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ring.style.left = rx + 'px'
      ring.style.top = ry + 'px'
      raf = requestAnimationFrame(loop)
    }
    loop()

    const onOver = (e) => {
      if (e.target.closest('[data-link],a,button,#skills-canvas')) {
        ring.style.width = '54px'
        ring.style.height = '54px'
        ring.style.borderColor = 'rgba(78,168,255,.6)'
        ring.style.background = 'rgba(78,168,255,.08)'
      } else {
        ring.style.width = '38px'
        ring.style.height = '38px'
        ring.style.borderColor = 'rgba(237,238,242,.45)'
        ring.style.background = 'transparent'
      }
    }
    document.addEventListener('mouseover', onOver)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.body.classList.remove('custom-cursor-on')
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="desktop-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          background: '#EDEEF2',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%,-50%)',
          mixBlendMode: 'difference',
        }}
      />
      <div
        ref={ringRef}
        className="desktop-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          border: '1px solid rgba(237,238,242,.45)',
          pointerEvents: 'none',
          zIndex: 9998,
          transform: 'translate(-50%,-50%)',
          transition:
            'width .25s ease,height .25s ease,border-color .25s ease,background .25s ease',
        }}
      />
    </>
  )
}
