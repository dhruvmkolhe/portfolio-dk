import { useRef, useState } from 'react'
import { gsap, useGSAP, loadImage, prefersReducedMotion } from '../lib/motion'
import { lockScroll } from '../lib/scroll'
import { useIntro } from '../lib/intro'

/** A short, cinematic count-in followed by a two-layer curtain lift. */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const { reveal } = useIntro()
  const [gone, setGone] = useState(false)

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      let cancelled = false
      lockScroll(true)
      const num = root.current!.querySelector<HTMLElement>('.pl-num')!
      const counter = { v: 0 }
      const render = () => {
        num.textContent = String(Math.round(counter.v)).padStart(3, '0')
        gsap.set('.pl-bar', { scaleX: counter.v / 100 })
      }

      const fonts = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve()
      const assets = Promise.all([
        loadImage('/art/hero-sky.webp'),
        loadImage('/art/hero-fg.webp'),
        loadImage('/art/night.webp'),
        Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))]),
      ])
      const minTime = new Promise((r) => setTimeout(r, reduced ? 150 : 1250))

      if (!reduced) {
        gsap.from('.pl-in', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06 })
        gsap.to(counter, { v: 84, duration: 1.25, ease: 'power2.inOut', onUpdate: render })
      }

      const exit = () => {
        if (cancelled) return
        const finish = () => {
          lockScroll(false)
          setGone(true)
        }
        if (reduced) {
          reveal()
          gsap.to(root.current, { opacity: 0, duration: 0.35, onComplete: finish })
          return
        }
        const tl = gsap.timeline({ onComplete: finish })
        tl.to(counter, { v: 100, duration: 0.45, ease: 'power2.out', onUpdate: render })
          .to('.pl-in', { yPercent: -110, duration: 0.7, ease: 'power3.in', stagger: 0.035 }, '+=0.05')
          .to('.pl-bar', { scaleX: 0, transformOrigin: '100% 50%', duration: 0.6, ease: 'power3.in' }, '<')
          .to('.pl-panel', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.15, ease: 'power4.inOut' }, '-=0.15')
          .to('.pl-accent', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.15, ease: 'power4.inOut' }, '<0.14')
          .add(reveal, '<0.25')
      }

      Promise.all([assets, minTime]).then(exit)
      return () => {
        cancelled = true
      }
    },
    { scope: root },
  )

  if (gone) return null

  return (
    <div ref={root} className="fixed inset-0 z-[150]" role="status" aria-label="Loading portfolio">
      <div className="pl-accent absolute inset-0 bg-accent" style={{ clipPath: 'inset(0% 0% 0% 0%)' }} />
      <div className="pl-panel absolute inset-0 flex flex-col bg-ink text-paper" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
        <div className="wrap flex items-start justify-between pt-6 text-[11px] uppercase tracking-[0.24em] sm:pt-8">
          <span className="mask">
            <span className="pl-in mask-inner">Dhruv Kolhe</span>
          </span>
          <span className="mask text-right">
            <span className="pl-in mask-inner">Portfolio — MMXXVI</span>
          </span>
        </div>

        <div className="wrap relative flex flex-1 items-end justify-between pb-10 sm:pb-14">
          <div>
            <span className="mask mb-3">
              <span className="pl-in mask-inner text-[11px] uppercase tracking-[0.24em] text-paper/60">Setting the scene</span>
            </span>
            <span className="mask">
              <span className="pl-in mask-inner pl-num font-display text-[28vw] font-bold leading-[0.8] tracking-[-0.05em] tabular-nums sm:text-[19vw] lg:text-[15vw]">
                000
              </span>
            </span>
          </div>
          <div className="mask self-start pt-10">
            <span className="pl-in mask-inner vertical font-jp text-sm tracking-[0.5em] text-paper/70 sm:text-base">次をデザインする</span>
          </div>
        </div>

        <div className="wrap pb-6 sm:pb-8">
          <div className="relative h-px w-full bg-paper/15">
            <div className="pl-bar absolute inset-0 origin-left scale-x-0 bg-accent" />
          </div>
          <div className="mt-3 flex justify-between text-[10.5px] uppercase tracking-[0.24em] text-paper/50">
            <span className="mask">
              <span className="pl-in mask-inner">22.3072° N — 73.1812° E</span>
            </span>
            <span className="mask">
              <span className="pl-in mask-inner font-jp">読み込み中</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
