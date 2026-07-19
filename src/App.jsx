import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Award from './components/Award'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Scroll-reveal: fade + rise elements as they enter the viewport, and a
  // staggered intro for the hero. Ported from the prototype's _initReveal.
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')]
    els.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(30px)'
      el.style.transition =
        'opacity 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1)'
    })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.style.opacity = '1'
            en.target.style.transform = 'translateY(0)'
            io.unobserve(en.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))

    const timers = []
    document.querySelectorAll('[data-hero]').forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(26px)'
      el.style.transition =
        'opacity 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1)'
      timers.push(
        setTimeout(() => {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
        }, 260 + i * 140)
      )
    })

    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [])

  // Lenis smooth scroll + smooth anchor jumps (falls back to native if the
  // CDN global isn't present).
  useEffect(() => {
    let lenis = null
    let raf = 0
    const anchorHandlers = []

    const setup = () => {
      const anchors = [...document.querySelectorAll('a[href^="#"]')]
      if (window.Lenis) {
        try {
          lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1 })
          const loop = (t) => {
            lenis.raf(t)
            raf = requestAnimationFrame(loop)
          }
          raf = requestAnimationFrame(loop)
        } catch {
          lenis = null
        }
      }
      anchors.forEach((a) => {
        const handler = (e) => {
          const id = a.getAttribute('href')
          if (!id || id === '#') return
          const el = document.querySelector(id)
          if (!el) return
          e.preventDefault()
          if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.4 })
          else el.scrollIntoView({ behavior: 'smooth' })
        }
        a.addEventListener('click', handler)
        anchorHandlers.push([a, handler])
      })
    }

    let tries = 40
    const wait = () => {
      if (window.Lenis || tries-- <= 0) return setup()
      setTimeout(wait, 80)
    }
    wait()

    return () => {
      cancelAnimationFrame(raf)
      if (lenis) lenis.destroy()
      anchorHandlers.forEach(([a, h]) => a.removeEventListener('click', h))
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Award />
      <Contact />
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  )
}
