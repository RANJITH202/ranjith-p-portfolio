import { useEffect, useRef } from 'react'

// Thin top bar that tracks scroll depth (0–100%).
export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    const onScroll = () => {
      const h = document.documentElement
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1)
      if (bar) bar.style.width = p * 100 + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      ref={barRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '2px',
        width: '0%',
        background: 'linear-gradient(90deg,#4EA8FF,#8B7CF6)',
        zIndex: 1000,
        boxShadow: '0 0 12px rgba(78,168,255,.6)',
      }}
    />
  )
}
