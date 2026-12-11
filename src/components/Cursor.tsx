import { useEffect, useRef, useState } from 'react'
import { gsap, isTouch, prefersReducedMotion } from '../lib/motion'

/** A quiet two-part cursor. Elements may set data-cursor="Label" to morph it into a caption bubble. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const bubble = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return
    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current || !bubble.current) return
    const html = document.documentElement
    html.classList.add('has-cursor')
    const d = dot.current
    const r = ring.current
    const b = bubble.current
    gsap.set([d, r, b], { xPercent: -50, yPercent: -50, opacity: 0 })
    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3.out' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3.out' })
    const rx = gsap.quickTo([r, b], 'x', { duration: 0.55, ease: 'power3.out' })
    const ry = gsap.quickTo([r, b], 'y', { duration: 0.55, ease: 'power3.out' })
    let state: 'idle' | 'link' | 'label' = 'idle'
    let shown = false

    const setState = (next: typeof state, text = '') => {
      if (next === state && text === '') return
      state = next
      if (next === 'label') {
        setLabel(text)
        gsap.to(b, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' })
        gsap.to(r, { scale: 0.4, opacity: 0, duration: 0.4 })
        gsap.to(d, { scale: 0, duration: 0.3 })
      } else if (next === 'link') {
        gsap.to(b, { scale: 0.3, opacity: 0, duration: 0.4 })
        gsap.to(r, { scale: 1.7, opacity: 1, duration: 0.6, ease: 'expo.out' })
        gsap.to(d, { scale: 0.5, duration: 0.3 })
      } else {
        gsap.to(b, { scale: 0.3, opacity: 0, duration: 0.4 })
        gsap.to(r, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' })
        gsap.to(d, { scale: 1, duration: 0.3 })
      }
    }

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true
        gsap.set([d, r, b], { x: e.clientX, y: e.clientY })
        gsap.to([d, r], { opacity: 1, duration: 0.4 })
      }
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null
      const labelled = t?.closest<HTMLElement>('[data-cursor]')
      if (labelled) return setState('label', labelled.dataset.cursor || '')
      if (t?.closest('a, button, [role="button"], label')) return setState('link')
      setState('idle')
    }
    const down = () => gsap.to(r, { scale: '-=0.25', duration: 0.2 })
    const up = () => setState(state, '')
    const leave = () => {
      shown = false
      gsap.to([d, r, b], { opacity: 0, duration: 0.3 })
    }

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      html.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[250]">
      <div ref={ring} className="fixed left-0 top-0 h-9 w-9 rounded-full border border-white mix-blend-difference" />
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-white mix-blend-difference" />
      <div
        ref={bubble}
        className="fixed left-0 top-0 flex h-24 w-24 scale-0 items-center justify-center rounded-full bg-accent text-center font-display text-[11px] font-medium uppercase leading-tight tracking-[0.14em] text-paper"
      >
        {label}
      </div>
    </div>
  )
}
