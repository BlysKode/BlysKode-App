import { useEffect, useRef } from 'react'
import HomeHero from '../components/home/HomeHero'
import { Work, Why, Programs, Process, Proof, Questions } from '../components/home/HomeSections'
import CTASection from '../components/CTASection'
import '../components/home/home.css'

/** A cyan dot that trails the pointer, on devices with a precise pointer. */
function CursorDot() {
  const dot = useRef(null)

  useEffect(() => {
    const el = dot.current
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !fine || reduced) return

    let cx = -50
    let cy = -50
    let tx = -50
    let ty = -50
    let raf = 0
    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = '1'
    }
    const onOver = (e) => {
      const big = e.target.closest?.('a, button, select, input, textarea, .tile3d')
      el.style.width = el.style.height = big ? '44px' : '14px'
    }
    const loop = () => {
      cx += (tx - cx) * 0.22
      cy += (ty - cy) * 0.22
      const half = el.offsetWidth / 2
      el.style.transform = `translate(${cx - half}px, ${cy - half}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
    }
  }, [])

  return <div ref={dot} className="home-cursor" aria-hidden="true" />
}

export default function Home() {
  return (
    <div className="home">
      <CursorDot />
      <HomeHero />
      <Work />
      <Why />
      <Programs />
      <Process />
      <Proof />
      <Questions />
      <CTASection />
    </div>
  )
}
