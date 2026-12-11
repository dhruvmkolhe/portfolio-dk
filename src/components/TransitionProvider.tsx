import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'
import { scrollToTarget, lockScroll } from '../lib/scroll'

type Go = (to: string, label: string, hash?: string) => void
const Ctx = createContext<Go | null>(null)

/** Scene changes between routes are covered by a two-layer mask carrying the destination's title. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const wrap = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const [label, setLabel] = useState('')

  const go = useCallback<Go>(
    (to, text, hash) => {
      if (busy.current) return
      busy.current = true
      setLabel(text)
      const land = () => {
        navigate(to)
        window.scrollTo(0, 0)
        scrollToTarget(0, { immediate: true })
      }
      const afterLand = () => {
        ScrollTrigger.refresh()
        if (hash) scrollToTarget(`#${hash}`, { immediate: true })
      }

      if (prefersReducedMotion()) {
        land()
        requestAnimationFrame(() => {
          afterLand()
          busy.current = false
        })
        return
      }

      const w = wrap.current!
      const layers = w.querySelectorAll('.tr-layer')
      lockScroll(true)
      gsap
        .timeline({
          onComplete: () => {
            busy.current = false
            gsap.set(w, { visibility: 'hidden' })
          },
        })
        .set(w, { visibility: 'visible' })
        .fromTo(layers, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power4.inOut', stagger: 0.1 })
        .fromTo(w.querySelectorAll('.tr-text'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, '-=0.35')
        .add(land)
        .add(() => {
          lockScroll(false)
          afterLand()
        }, '+=0.35')
        .to(w.querySelectorAll('.tr-text'), { yPercent: -110, duration: 0.6, ease: 'power3.in', stagger: 0.04 })
        .to([...layers].reverse(), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.95, ease: 'power4.inOut', stagger: 0.1 }, '-=0.25')
    },
    [navigate],
  )

  return (
    <Ctx.Provider value={go}>
      {children}
      <div ref={wrap} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[140]" style={{ visibility: 'hidden' }}>
        <div className="tr-layer absolute inset-0 bg-accent" />
        <div className="tr-layer absolute inset-0 flex items-end bg-ink text-paper">
          <div className="wrap flex items-end justify-between pb-10">
            <span className="mask">
              <span className="tr-text mask-inner font-display text-[14vw] font-bold leading-[0.85] tracking-[-0.05em] sm:text-[10vw]">{label}</span>
            </span>
            <span className="mask">
              <span className="tr-text mask-inner vertical font-jp text-sm tracking-[0.4em] text-paper/60">場面転換</span>
            </span>
          </div>
        </div>
      </div>
    </Ctx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGo() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useGo outside TransitionProvider')
  return c
}
