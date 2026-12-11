import { useEffect, useRef, type ReactNode } from 'react'
import { gsap, isTouch, prefersReducedMotion } from '../lib/motion'

/** Pulls its child toward the pointer. Inner `[data-magnetic-inner]` moves a little further for depth. */
export default function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || isTouch() || prefersReducedMotion()) return
    const inner = el.querySelector<HTMLElement>('[data-magnetic-inner]')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' })
    const ixTo = inner ? gsap.quickTo(inner, 'x', { duration: 0.9, ease: 'power3.out' }) : null
    const iyTo = inner ? gsap.quickTo(inner, 'y', { duration: 0.9, ease: 'power3.out' }) : null

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      xTo(dx * strength)
      yTo(dy * strength)
      ixTo?.(dx * strength * 0.45)
      iyTo?.(dy * strength * 0.45)
    }
    const leave = () => {
      xTo(0)
      yTo(0)
      ixTo?.(0)
      iyTo?.(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  )
}
