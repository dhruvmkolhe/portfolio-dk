import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP, useReveal, prefersReducedMotion, isTouch } from '../lib/motion'
import { PROJECTS, type Project } from '../lib/data'
import { useGo } from '../components/TransitionProvider'
import ChapterLabel from '../components/ChapterLabel'
import Split from '../components/Split'
import Magnetic from '../components/Magnetic'

const EXPO = [0.16, 1, 0.3, 1] as const

function ProjectShowcase({ p, index }: { p: Project; index: number }) {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const prev = useRef(0)
  const go = useGo()
  const flip = index % 2 === 1

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const mm = gsap.matchMedia()
      // Desktop: pinned scene, scroll advances through the product screens
      mm.add('(min-width: 1280px) and (min-height: 760px)', () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: `+=${(p.shots.length - 1) * 55 + 25}%`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const i = Math.min(p.shots.length - 1, Math.floor(self.progress * p.shots.length * 0.999))
            setActive((a) => (a === i ? a : i))
          },
        })
      })
      // Entrance: the frame opens like an aperture as it arrives
      const st = { trigger: root.current, start: 'top 95%', end: 'top 20%', scrub: 0.6 }
      gsap.fromTo('.pj-frame', { clipPath: 'inset(16% 14% 16% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st })
      gsap.fromTo('.pj-scale', { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.pj-num', { yPercent: 25 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.pj-tag', { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.035, scrollTrigger: { trigger: '.pj-tags', start: 'top 92%', once: true } })

      // Hover tilt on the screen frame
      if (!isTouch()) {
        const frame = root.current!.querySelector<HTMLElement>('.pj-tilt')!
        gsap.set(frame, { transformPerspective: 1400 })
        const rx = gsap.quickTo(frame, 'rotationX', { duration: 1, ease: 'power3.out' })
        const ry = gsap.quickTo(frame, 'rotationY', { duration: 1, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const r = frame.getBoundingClientRect()
          ry(((e.clientX - r.left) / r.width - 0.5) * 5)
          rx(-((e.clientY - r.top) / r.height - 0.5) * 4)
        }
        const leave = () => {
          rx(0)
          ry(0)
        }
        frame.addEventListener('pointermove', move)
        frame.addEventListener('pointerleave', leave)
        return () => {
          frame.removeEventListener('pointermove', move)
          frame.removeEventListener('pointerleave', leave)
          mm.revert()
        }
      }
      return () => mm.revert()
    },
    { scope: root },
  )

  // Screen-to-screen transition: a directional wipe with a settling zoom
  useEffect(() => {
    const el = root.current
    if (!el) return
    const shots = el.querySelectorAll<HTMLElement>('.pj-shot')
    const from = prev.current
    const to = active
    if (from === to) return
    const dir = to > from ? 1 : -1
    shots.forEach((s, i) => gsap.set(s, { zIndex: i === to ? 3 : i === from ? 2 : 1 }))
    if (prefersReducedMotion()) {
      gsap.set(shots[to], { clipPath: 'inset(0% 0% 0% 0%)' })
    } else {
      gsap.fromTo(
        shots[to],
        { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power4.inOut', overwrite: true },
      )
      gsap.fromTo(shots[to].querySelector('img'), { scale: 1.16, xPercent: dir * 5 }, { scale: 1, xPercent: 0, duration: 1.5, ease: 'expo.out', overwrite: true })
      gsap.to(shots[from].querySelector('img'), { xPercent: -dir * 7, duration: 1.15, ease: 'power4.inOut' })
    }
    prev.current = to
  }, [active])

  const open = () => go(`/work/${p.slug}`, p.name)
  const shot = p.shots[active]

  return (
    <article ref={root} className="relative flex min-h-[100svh] items-center py-16 lg:py-0" aria-labelledby={`pj-${p.slug}`}>
      <span
        aria-hidden="true"
        className={`pj-num text-outline-soft pointer-events-none absolute hidden md:block top-[4%] select-none font-display font-bold leading-none tracking-[-0.06em] [font-size:clamp(9rem,30vw,30rem)] ${
          flip ? 'left-[2vw]' : 'right-[2vw]'
        }`}
      >
        {p.n}
      </span>

      <div className="wrap relative grid grid-cols-12 items-center gap-x-6 gap-y-10">
        {/* Product screens */}
        <div className={`col-span-12 lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}>
          <div className="pj-tilt will-change-transform">
            <div
              className="pj-frame group relative cursor-pointer overflow-hidden border border-fg/15 bg-bg2 shadow-[0_40px_80px_-40px_rgba(16,21,29,0.45)]"
              data-cursor="View case"
              onClick={open}
              role="link"
              tabIndex={-1}
              aria-label={`Open ${p.name} case study`}
            >
              <div className="flex items-center gap-3 border-b border-fg/10 bg-bg px-3 py-2">
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="h-2 w-2 rounded-full bg-fg/20" />
                  <span className="h-2 w-2 rounded-full bg-fg/20" />
                </span>
                <span className="truncate text-[10.5px] tracking-[0.08em] text-fg/55">{p.host}</span>
                <span className="ml-auto font-display text-[10.5px] tabular-nums text-fg/55">
                  {String(active + 1).padStart(2, '0')} / {String(p.shots.length).padStart(2, '0')}
                </span>
              </div>
              <div className="pj-scale relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.035]">
                  {p.shots.map((s, i) => (
                    <div
                      key={s.src}
                      className={`pj-shot absolute inset-0 overflow-hidden ${s.fit === 'contain' ? 'bg-white' : 'bg-ink'}`}
                      style={{ clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)', zIndex: i === 0 ? 3 : 1 }}
                    >
                      <img
                        src={s.src}
                        alt={`${p.name} — ${s.caption}`}
                        width={s.w}
                        height={s.h}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full ${s.fit === 'contain' ? 'object-contain p-[3%]' : 'object-cover object-top'}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative h-5 min-w-[60%] flex-1 basis-full overflow-hidden text-[12px] text-fg/65 sm:basis-auto">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={shot.src}
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.55, ease: EXPO }}
                  className="absolute inset-0 truncate"
                >
                  {shot.caption}
                </motion.p>
              </AnimatePresence>
            </div>
            <div role="tablist" aria-label={`${p.name} screens`} className="-mx-2.5 flex max-w-full flex-wrap gap-0 sm:mx-0 sm:gap-1">
              {p.shots.map((s, i) => (
                <button
                  key={s.src}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={`relative px-2.5 py-1.5 text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-500 ${active === i ? 'text-fg' : 'text-fg/45 hover:text-fg'}`}
                >
                  {s.label}
                  {active === i && (
                    <motion.span layoutId={`tab-${p.slug}`} className="absolute inset-x-2.5 bottom-0 h-px bg-accent" transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Story */}
        <div className={`col-span-12 lg:col-span-5 ${flip ? 'lg:order-1 lg:col-span-4 lg:col-start-1' : 'lg:col-span-4 lg:col-start-9'}`}>
          <div data-reveal="mask" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-fg/60">
            <span className="mask">
              <span className="mask-inner font-display text-accent">{p.n}</span>
            </span>
            <span className="mask">
              <span className="mask-inner">{p.kicker}</span>
            </span>
          </div>
          <h3 id={`pj-${p.slug}`} data-reveal="chars" className="mt-4 font-display font-bold leading-[0.9] tracking-[-0.05em] [font-size:clamp(3rem,6.2vw,6.4rem)]">
            <Split text={p.name} />
          </h3>
          <p data-reveal="fade" className="mt-6 text-[15px] leading-relaxed text-fg/75 md:text-base">
            {p.summary}
          </p>
          <p data-reveal="fade" className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px]">
            <span className="text-[11px] uppercase tracking-[0.22em] text-fg/50">My role</span>
            <span className="font-medium text-accent">{p.role}</span>
          </p>

          <dl data-reveal="stagger" className="mt-8 grid grid-cols-2 border-t border-fg/15">
            {p.metrics.map((m, i) => (
              <div key={m.label} className={`border-b border-fg/15 py-4 ${i % 2 ? 'border-l pl-4' : 'pr-4'}`}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-semibold tracking-tight md:text-3xl">{m.value}</span>
                  <span className="mt-1 block text-[11.5px] leading-snug text-fg/55">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <ul className="pj-tags mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
            {p.tags.map((t) => (
              <li key={t} className="overflow-hidden">
                <span className="pj-tag inline-block border border-fg/20 px-2.5 py-1 text-[11px] tracking-wide transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-paper">
                  {t}
                </span>
              </li>
            ))}
          </ul>

          <div data-reveal="fade" className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Magnetic strength={0.25}>
              <a
                href={`/work/${p.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  open()
                }}
                className="group relative inline-flex items-center gap-3 overflow-hidden bg-fg px-5 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-bg"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-x-100" />
                <span data-magnetic-inner className="relative">
                  Read case study
                </span>
                <ArrowUpRight className="relative transition-transform duration-500 group-hover:rotate-45" size={16} />
              </a>
            </Magnetic>
            <a href={p.live} target="_blank" rel="noreferrer" className="u-link text-[12px] uppercase tracking-[0.18em]">
              Live ↗
            </a>
            <a href={p.repo} target="_blank" rel="noreferrer" className="u-link text-[12px] uppercase tracking-[0.18em]">
              Source ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const st = { trigger: '.wk-head', start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('.wk-line-1', { xPercent: 4 }, { xPercent: -6, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.wk-line-2', { xPercent: -4 }, { xPercent: 8, ease: 'none', scrollTrigger: st })
    },
    { scope: root },
  )

  return (
    <section id="work" ref={root} className="relative bg-bg pb-24 pt-24 md:pb-36 md:pt-36">
      <div className="wrap">
        <ChapterLabel n="03" en="Selected Work" jp="作品" />
        <div data-reveal="rule" className="mt-5 h-px w-full bg-fg/15" />
      </div>
      <div className="wk-head wrap mt-10 overflow-hidden md:mt-14">
        <h2 data-reveal="chars" className="font-display font-bold uppercase leading-[0.82] tracking-[-0.06em] [font-size:clamp(3.6rem,15vw,17rem)]">
          <span className="wk-line-1 block">
            <Split text="Selected" />
          </span>
          <span className="wk-line-2 flex items-start gap-[2vw] pl-[12vw]">
            <span>
              <Split text="Work" />
            </span>
            <span className="mt-[1.2vw] font-display text-[clamp(1rem,2vw,2rem)] font-medium tracking-normal text-accent">(08)</span>
          </span>
        </h2>
        <div className="mt-8 grid grid-cols-12 gap-6">
          <p data-reveal="fade" className="col-span-12 max-w-md text-[15px] leading-relaxed text-fg/70 md:col-span-5 md:col-start-8">
            Eight projects, built end to end. Real interfaces and real figures from the work — scroll to move through each one, or open the full case study.
          </p>
        </div>
      </div>

      {PROJECTS.map((p, i) => (
        <ProjectShowcase key={p.slug} p={p} index={i} />
      ))}

      <div className="wrap mt-10 lg:mt-20">
        <p data-reveal="fade" className="border-t border-fg/15 pt-5 text-[13px] text-fg/55">
          Plus a CHIP-8 JIT in C, a browser IDE, a data-viz studio and 40-odd more experiments —{' '}
          <a className="u-link-static text-fg" href="https://github.com/dhruvmkolhe" target="_blank" rel="noreferrer">
            the full archive on GitHub
          </a>
          .
        </p>
      </div>
    </section>
  )
}
