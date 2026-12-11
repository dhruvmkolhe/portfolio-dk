import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, useReveal, prefersReducedMotion } from '../lib/motion'
import { EXPERIENCE } from '../lib/data'
import ChapterLabel from '../components/ChapterLabel'
import Split from '../components/Split'

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('.xp-item')
      if (prefersReducedMotion()) {
        items.forEach((el) => el.classList.add('is-active'))
        return
      }
      gsap.fromTo('.xp-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.xp-list', start: 'top 62%', end: 'bottom 62%', scrub: true } })
      items.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          onEnter: () => el.classList.add('is-active'),
          onLeaveBack: () => el.classList.remove('is-active'),
        })
        gsap.from(el.querySelectorAll('.xp-in'), { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
      })
    },
    { scope: root },
  )

  return (
    <section id="experience" ref={root} className="relative overflow-x-clip bg-bg2 py-24 md:py-36">
      <div className="wrap">
        <ChapterLabel n="04" en="Experience" jp="経験" />
        <div data-reveal="rule" className="mt-5 h-px w-full bg-fg/15" />

        <div className="mt-12 grid grid-cols-12 gap-6 md:mt-16">
          <h2 data-reveal="chars" className="col-span-12 font-display font-bold leading-[0.88] tracking-[-0.05em] [font-size:clamp(2.8rem,8vw,8rem)] lg:col-span-7">
            <Split text={['A short,', '^honest^ record.']} />
          </h2>
          <p data-reveal="fade" className="col-span-12 self-end text-[15px] leading-relaxed text-fg/70 lg:col-span-4 lg:col-start-9">
            Early in a career, the work is the record. Listed here is only what can be verified — internships, the capstone, campus work and the habit of building in public.
          </p>
        </div>

        <ol className="xp-list relative mt-16 md:mt-24">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-fg/15 md:left-[calc(25%+7px)]" />
          <span aria-hidden="true" className="xp-progress absolute bottom-0 left-[7px] top-0 w-px origin-top bg-accent md:left-[calc(25%+7px)]" />
          {EXPERIENCE.map((x, i) => (
            <li key={x.role} className="xp-item group relative grid grid-cols-12 gap-x-6 pb-16 last:pb-0 md:pb-24">
              <div className="col-span-12 pl-10 md:col-span-3 md:pl-0">
                <p className="xp-in font-display text-3xl font-semibold tracking-[-0.03em] text-fg/35 transition-colors duration-700 group-[.is-active]:text-fg md:text-5xl">{x.period}</p>
                <p className="xp-in mt-2 text-[11px] uppercase tracking-[0.22em] text-accent">{x.tag}</p>
              </div>
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-fg/30 bg-bg2 transition-colors duration-700 group-[.is-active]:border-accent md:left-[25%]"
              >
                <span className="h-[7px] w-[7px] scale-0 rounded-full bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-[.is-active]:scale-100" />
              </span>
              <div className="col-span-12 mt-5 pl-10 md:col-span-8 md:col-start-5 md:mt-0 md:pl-6">
                <div className="xp-in flex items-baseline gap-4">
                  <span className="font-display text-xs tabular-nums text-fg/40">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] md:text-4xl">{x.role}</h3>
                </div>
                <p className="xp-in mt-2 pl-8 text-[13px] uppercase tracking-[0.16em] text-fg/55 [overflow-wrap:anywhere]">{x.org}</p>
                <p className="xp-in mt-5 max-w-2xl pl-8 text-[15px] leading-relaxed text-fg/75 md:text-base">{x.body}</p>
                <ul className="xp-in mt-5 flex flex-wrap gap-1.5 pl-8">
                  {x.tags.map((t) => (
                    <li key={t} className="border border-fg/20 px-2.5 py-1 text-[11px] tracking-wide text-fg/70">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p data-reveal="fade" className="mt-16 border-t border-fg/15 pt-5 text-[12px] text-fg/50">
          Full résumé and references available on request.
        </p>
      </div>
    </section>
  )
}
