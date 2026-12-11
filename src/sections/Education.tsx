import { useRef } from 'react'
import { gsap, useGSAP, useReveal, prefersReducedMotion } from '../lib/motion'
import ChapterLabel from '../components/ChapterLabel'
import Split from '../components/Split'

const ROWS = [
  { k: 'Degree', v: 'Bachelor of Technology — Computer Science Engineering' },
  { k: 'Institution', v: 'Parul University, Vadodara' },
  { k: 'Status', v: 'Final year · Graduating 2027' },
  { k: 'Capstone', v: 'PredictIQ — customer segmentation & purchase prediction' },
  { k: 'Focus', v: 'Machine learning, full-stack systems, interface design' },
  { k: 'Before', v: 'Diploma — final-year project archived on GitHub' },
]

export default function Education() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.yr-digit', { yPercent: 105, duration: 1.5, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.yr', start: 'top 85%', once: true } })
      // Ink floods the outlined year as you scroll past it
      gsap.fromTo('.yr-fill', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.yr', start: 'top 70%', end: 'bottom 30%', scrub: true } })
      gsap.fromTo(
        '.hanko',
        { scale: 1.6, opacity: 0, rotate: -18 },
        { scale: 1, opacity: 1, rotate: -8, duration: 0.7, ease: 'power4.in', scrollTrigger: { trigger: '.hanko', start: 'top 80%', once: true } },
      )
    },
    { scope: root },
  )

  const year = '2027'

  return (
    <section id="education" ref={root} className="relative overflow-hidden bg-bg py-24 md:py-36">
      <div className="wrap">
        <ChapterLabel n="06" en="Education" jp="学歴" />
        <div data-reveal="rule" className="mt-5 h-px w-full bg-fg/15" />

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-16">
          <div className="relative col-span-12 lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-fg/55">Class of</p>
            <div className="yr relative mt-2 select-none font-display font-bold leading-[0.8] tracking-[-0.07em] [font-size:clamp(5rem,31vw,30rem)] lg:[font-size:clamp(7rem,22vw,30rem)]" aria-label="2027">
              <span aria-hidden="true" className="text-outline flex">
                {[...year].map((d, i) => (
                  <span key={i} className="split-mask">
                    <span className="yr-digit inline-block">{d}</span>
                  </span>
                ))}
              </span>
              <span aria-hidden="true" className="yr-fill absolute inset-0 flex text-accent" style={{ clipPath: 'inset(100% 0% 0% 0%)' }}>
                {[...year].map((d, i) => (
                  <span key={i} className="split-mask">
                    <span className="yr-digit inline-block">{d}</span>
                  </span>
                ))}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="hanko absolute right-[4%] top-[8%] flex h-20 w-20 flex-col items-center justify-center border-2 border-accent font-jp text-xl font-bold leading-none text-accent opacity-0 md:h-28 md:w-28 md:text-3xl lg:right-[2%]"
            >
              <span>卒業</span>
              <span className="mt-1 text-[9px] tracking-[0.2em] md:text-[11px]">二〇二七</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pt-10">
            <h2 data-reveal="chars" className="font-display text-4xl font-bold leading-[0.95] tracking-[-0.04em] md:text-6xl">
              <Split text={['Learning the', 'craft, formally.']} />
            </h2>
            <dl className="mt-10 border-t border-fg/15" data-reveal="stagger">
              {ROWS.map((r) => (
                <div key={r.k} className="group grid grid-cols-12 gap-4 border-b border-fg/15 py-4">
                  <dt className="col-span-4 text-[11px] uppercase tracking-[0.2em] text-fg/50 sm:col-span-3">{r.k}</dt>
                  <dd className="col-span-8 text-[15px] leading-snug transition-transform duration-700 ease-[var(--ease-cine)] group-hover:translate-x-1.5 sm:col-span-9">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
