import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, ScrollTrigger, useGSAP, useReveal, prefersReducedMotion } from '../lib/motion'
import { SKILLS } from '../lib/data'
import ChapterLabel from '../components/ChapterLabel'
import Split from '../components/Split'

const EXPO = [0.16, 1, 0.3, 1] as const
const ALL = SKILLS.flatMap((c) => c.items.map((i) => i.name))

export default function Skills() {
  const root = useRef<HTMLElement>(null)
  const [cat, setCat] = useState(0)
  useReveal(root)

  // Marquee that breathes with scroll velocity
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const loop = gsap.to('.mq-track', { xPercent: -50, duration: 60, ease: 'none', repeat: -1 })
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300)
          gsap.to(loop, { timeScale: v === 0 ? 1 : 1 + Math.abs(v), duration: 0.2, overwrite: true })
          gsap.to(loop, { timeScale: 1, duration: 1.4, delay: 0.25, ease: 'power3.out' })
        },
      })
    },
    { scope: root },
  )

  const c = SKILLS[cat]

  return (
    <section id="skills" ref={root} className="relative overflow-hidden py-24 md:py-36">
      <div className="wrap">
        <ChapterLabel n="05" en="Skills" jp="技能" />
        <div data-reveal="rule" className="mt-5 h-px w-full bg-fg/15" />
        <div className="mt-12 grid grid-cols-12 gap-6 md:mt-16">
          <h2 data-reveal="chars" className="col-span-12 font-display font-bold leading-[0.88] tracking-[-0.05em] [font-size:clamp(2.8rem,8vw,8rem)] lg:col-span-8">
            <Split text={['Tools, held', 'with ^intent.^']} />
          </h2>
          <p data-reveal="fade" className="col-span-12 self-end text-[15px] leading-relaxed text-fg/70 lg:col-span-4">
            No percentages, no meters. Each tool is paired with the place it has actually been used.
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="mt-14 overflow-hidden border-y border-fg/15 py-4 md:mt-20">
        <div className="mq-track flex w-max whitespace-nowrap font-display text-2xl font-medium tracking-[-0.02em] text-fg/80 md:text-4xl">
          {[0, 1].map((k) => (
            <span key={k} className="flex">
              {ALL.map((s) => (
                <span key={s + k} className="flex items-center">
                  <span className="px-5">{s}</span>
                  <span className="font-jp text-accent">・</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="wrap mt-14 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-20">
        <div role="tablist" aria-label="Skill categories" aria-orientation="vertical" data-reveal="stagger" className="col-span-12 flex flex-col lg:col-span-5">
          {SKILLS.map((s, i) => {
            const on = i === cat
            return (
              <button
                key={s.key}
                role="tab"
                id={`tab-${s.key}`}
                aria-selected={on}
                aria-controls="skills-panel"
                onClick={() => setCat(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setCat(i)}
                onFocus={() => setCat(i)}
                className="group relative flex items-baseline gap-4 border-b border-fg/15 py-4 text-left md:py-5"
              >
                <span className={`font-display text-xs tabular-nums transition-colors duration-500 ${on ? 'text-accent' : 'text-fg/40'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`font-display text-3xl font-semibold tracking-[-0.035em] transition-all duration-700 ease-[var(--ease-cine)] md:text-5xl ${
                    on ? 'translate-x-2 text-fg' : 'text-fg/35 group-hover:text-fg/70'
                  }`}
                >
                  {s.name}
                </span>
                <span className={`ml-auto font-jp text-xs transition-opacity duration-500 ${on ? 'opacity-80' : 'opacity-30'}`}>{s.jp}</span>
                <span className={`absolute bottom-[-1px] left-0 h-px bg-accent transition-all duration-700 ease-[var(--ease-cine)] ${on ? 'w-full' : 'w-0'}`} />
              </button>
            )
          })}
        </div>

        <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${c.key}`} className="relative col-span-12 min-h-[420px] lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait">
            <motion.div key={c.key} initial="hidden" animate="show" exit="exit">
              <div className="flex items-end justify-between gap-4 overflow-hidden">
                <motion.p
                  variants={{ hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.8, ease: EXPO } }, exit: { y: '-100%', transition: { duration: 0.35 } } }}
                  className="max-w-sm text-[15px] leading-relaxed text-fg/70"
                >
                  {c.note}
                </motion.p>
                <motion.span
                  variants={{ hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.8, ease: EXPO } }, exit: { y: '-100%', transition: { duration: 0.35 } } }}
                  className="font-jp text-5xl font-bold leading-none text-accent/90 md:text-7xl"
                  aria-hidden="true"
                >
                  {c.jp}
                </motion.span>
              </div>
              <motion.ul
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } }, exit: { transition: { staggerChildren: 0.02 } } }}
                className="mt-8 grid grid-cols-1 border-l border-t border-fg/15 sm:grid-cols-2"
              >
                {c.items.map((it, i) => (
                  <motion.li
                    key={it.name}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EXPO } },
                      exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
                    }}
                    className="group relative overflow-hidden border-b border-r border-fg/15 p-5"
                  >
                    <span className="absolute inset-0 origin-bottom scale-y-0 bg-bg2 transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-y-100" />
                    <span className="relative flex items-start justify-between">
                      <span className="font-display text-[10px] tabular-nums text-fg/40">{String(i + 1).padStart(2, '0')}</span>
                      <span className="h-1.5 w-1.5 scale-0 rounded-full bg-accent transition-transform duration-500 group-hover:scale-100" />
                    </span>
                    <span className="relative mt-6 block font-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">{it.name}</span>
                    <span className="relative mt-1 block text-[12px] text-fg/55">{it.where}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
