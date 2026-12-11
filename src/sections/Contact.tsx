import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, useReveal, prefersReducedMotion } from '../lib/motion'
import { scrollToTarget } from '../lib/scroll'
import { SOCIALS } from '../lib/data'
import Split from '../components/Split'
import Magnetic from '../components/Magnetic'

const LINKS = [
  { label: 'GitHub', handle: '@dhruvmkolhe', href: SOCIALS.github },
  { label: 'LinkedIn', handle: 'Dhruv Kolhe', href: SOCIALS.linkedin },
  { label: 'X / Twitter', handle: '@DhruvKolhe', href: SOCIALS.x },
  { label: 'Email', handle: SOCIALS.email, href: `mailto:${SOCIALS.email}` },
]

function useTime() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Kolkata' })
    const tick = () => setT(f.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  return t
}

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const time = useTime()
  useReveal(root)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Bookend to the opening: the world expands back to full frame
      const st = { trigger: root.current, start: 'top bottom', end: 'top 10%', scrub: 0.6 }
      gsap.fromTo('.ct-frame', { clipPath: 'inset(14% 8% 0% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st })
      gsap.fromTo('.ct-img', { scale: 1.3, yPercent: -6 }, { scale: 1.05, yPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
    },
    { scope: root },
  )

  return (
    <section id="contact" ref={root} data-nav-dark className="relative min-h-[100svh] overflow-hidden text-paper">
      <div className="ct-frame absolute inset-0 overflow-hidden bg-ink" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
        <div className="ct-img absolute inset-0 will-change-transform">
          <img src="/art/night.webp" alt="" loading="lazy" decoding="async" className="only-light absolute inset-0 h-full w-full object-cover" />
          <img src="/art/hero-sky.webp" alt="" loading="lazy" decoding="async" className="only-dark absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-ink/55" />
        <div className="haze absolute -inset-x-[30%] top-[10%] h-[60%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(230,91,69,0.18),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      </div>

      <div className="wrap relative flex min-h-[100svh] flex-col pb-8 pt-28 md:pt-32">
        <div data-reveal="mask" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-paper/80">
          <span className="mask">
            <span className="mask-inner font-jp tracking-[0.12em]">第七章</span>
          </span>
          <span className="h-px w-10 bg-paper/40" />
          <span className="mask">
            <span className="mask-inner">Chapter 07 — Contact</span>
          </span>
          <span className="mask hidden sm:block">
            <span className="mask-inner font-jp opacity-60">連絡</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-14">
          <h2 data-reveal="chars" data-start="top 80%" className="font-display font-bold uppercase leading-[0.84] tracking-[-0.055em] [font-size:clamp(3rem,12.5vw,13.5rem)]">
            <Split text={["Let's build", "What's next^.^"]} lineClassName={['', 'pl-[6vw] md:pl-[12vw]']} />
          </h2>
          <div className="mt-10 grid grid-cols-12 items-end gap-6 md:mt-14">
            <p data-reveal="fade" className="col-span-12 max-w-md text-[15px] leading-relaxed text-paper/80 md:col-span-5 md:text-base">
              Open to internships, graduate roles and collaborations — and always happy to talk about design-minded engineering, anime backgrounds or Sunday’s race.
            </p>
            <div data-reveal="fade" data-delay="0.1" className="col-span-12 md:col-span-7 md:text-right">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${SOCIALS.email}`}
                  data-cursor="Write"
                  className="group inline-flex items-center gap-4 font-display font-semibold tracking-[-0.03em] [font-size:clamp(1.4rem,3.6vw,3.4rem)]"
                >
                  <span data-magnetic-inner className="u-link-static break-all">
                    {SOCIALS.email}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent transition-transform duration-700 ease-[var(--ease-cine)] group-hover:rotate-45 md:h-16 md:w-16">
                    <ArrowUpRight size={22} />
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <ul data-reveal="stagger" className="grid grid-cols-1 border-t border-paper/20 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((l) => (
            <li key={l.label} className="border-b border-paper/20 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <a
                href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-5 lg:px-5 lg:first:pl-0"
              >
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-paper/55">{l.label}</span>
                  <span className="u-link mt-1 block w-fit text-[15px]">{l.handle}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.22em] text-paper/55">
          <span>© 2026 Dhruv Kolhe</span>
          <span className="tabular-nums">
            Vadodara — {time} IST
          </span>
          <span className="hidden font-jp md:inline">次をデザインする</span>
          <button type="button" onClick={() => scrollToTarget(0)} className="group flex items-center gap-2 uppercase">
            <span className="u-link">Back to top</span>
            <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </footer>
      </div>
    </section>
  )
}
