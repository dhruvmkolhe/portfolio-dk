import { useEffect, useRef } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { gsap, useGSAP, prefersReducedMotion, isTouch } from '../lib/motion'
import { scrollToTarget } from '../lib/scroll'
import { useIntro } from '../lib/intro'
import Split from '../components/Split'
import Magnetic from '../components/Magnetic'

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const { revealed, heroPlayed } = useIntro()

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      const tl = gsap.timeline({ paused: true, onComplete: () => void (heroPlayed.current = true) })

      if (!reduced) {
        tl.fromTo('.sky-intro', { scale: 1.32, xPercent: -2.5, yPercent: 3 }, { scale: 1, xPercent: 0, yPercent: 0, duration: 3.6, ease: 'expo.out' }, 0)
          .from('.fg-intro', { yPercent: 26, duration: 2.8, ease: 'expo.out' }, 0.1)
          .from('.hero-title .split-char', { yPercent: 120, rotate: 7, transformOrigin: '0% 100%', duration: 1.6, ease: 'expo.out', stagger: 0.034 }, 0.3)
          .from('.hero-rule', { scaleX: 0, transformOrigin: '0% 50%', duration: 1.8, ease: 'expo.out', stagger: 0.12 }, 0.7)
          .from('.hero-label .mask-inner', { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.045 }, 0.9)
          .from('.hero-fade', { y: 34, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.09 }, 1.2)
          .from('.hero-vert', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.6, ease: 'power4.inOut' }, 1.0)
      } else {
        tl.from('.hero-content', { opacity: 0, duration: 0.4 })
      }
      intro.current = tl

      const mm = gsap.matchMedia()
      mm.add(
        {
          desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean }
          if (desktop) {
            // Pinned scene: the world contracts into a framed window, handing off to Chapter 02
            gsap
              .timeline({
                defaults: { ease: 'none' },
                scrollTrigger: { trigger: root.current, start: 'top top', end: '+=95%', scrub: 0.7, pin: true, anticipatePin: 1 },
              })
              .fromTo('.hero-frame', { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(10% 7% 12% 7%)' }, 0)
              .to('.sky-scroll', { scale: 1.2, yPercent: 5 }, 0)
              .to('.fg-scroll', { yPercent: -16, scale: 1.08 }, 0)
              .to('.title-scroll', { yPercent: -28, opacity: 0.15 }, 0)
              .to('.meta-scroll', { opacity: 0, y: -40 }, 0)
              .fromTo('.hero-next', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 0.45)
          } else {
            // Touch / small screens: no pin — layered parallax only
            gsap
              .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
              .to('.sky-scroll', { yPercent: 14, scale: 1.08 }, 0)
              .to('.fg-scroll', { yPercent: -8 }, 0)
              .to('.title-scroll', { yPercent: -22 }, 0)
          }
        },
      )

      // Cursor-driven depth: sky drifts slow, rooftops fast, type counters
      let off = () => {}
      if (!reduced && !isTouch()) {
        const q = (sel: string, prop: string, d = 1.4) => gsap.quickTo(sel, prop, { duration: d, ease: 'power3.out' })
        const sx = q('.sky-mouse', 'x'),
          sy = q('.sky-mouse', 'y'),
          fx = q('.fg-mouse', 'x', 1.1),
          fy = q('.fg-mouse', 'y', 1.1),
          tx = q('.title-mouse', 'x', 1.6),
          ty = q('.title-mouse', 'y', 1.6)
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          sx(nx * -22)
          sy(ny * -14)
          fx(nx * -46)
          fy(ny * -14)
          tx(nx * 14)
          ty(ny * 8)
        }
        window.addEventListener('pointermove', move)
        off = () => window.removeEventListener('pointermove', move)
      }
      return () => {
        off()
        mm.revert()
      }
    },
    { scope: root },
  )

  useEffect(() => {
    const tl = intro.current
    if (!revealed || !tl) return
    if (heroPlayed.current) tl.progress(1)
    else tl.play()
  }, [revealed, heroPlayed])

  return (
    <section id="opening" ref={root} aria-label="Opening" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-bg">
      {/* Hand-off label, revealed as the frame contracts */}
      <div className="hero-next pointer-events-none absolute inset-x-0 bottom-[3%] z-0 hidden opacity-0 md:block">
        <div className="wrap flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-fg">
          <span>
            Continue to Chapter 02
          </span>
          <span className="font-jp text-fg/50">続く ↓</span>
        </div>
      </div>

      <div className="hero-frame absolute inset-0 z-10 overflow-hidden bg-ink" style={{ clipPath: 'inset(0% 0% 0% 0%)' }} data-nav-dark>
        {/* Layer 1 — sky & city */}
        <div className="sky-scroll absolute inset-0 will-change-transform">
          <div className="sky-mouse absolute -inset-[5%]">
            <div className="sky-intro absolute inset-0 will-change-transform">
              <img
                src="/art/hero-sky.webp"
                alt=""
                width={1536}
                height={1024}
                fetchPriority="high"
                className="only-light absolute inset-0 h-full w-full object-cover object-[50%_60%]"
              />
              <img src="/art/night.webp" alt="" width={1536} height={1024} className="only-dark absolute inset-0 h-full w-full object-cover object-[50%_45%]" />
            </div>
          </div>
        </div>

        {/* Atmosphere */}
        <div className="pointer-events-none absolute inset-0 bg-ink/25" />
        <div className="bloom pointer-events-none absolute -left-[10%] top-[30%] h-[60%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(255,190,140,0.35),transparent)] mix-blend-screen" />
        <div className="haze pointer-events-none absolute -inset-x-[20%] top-[35%] h-[40%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(243,239,230,0.16),transparent)]" />

        {/* Layer 2 — headline sits between sky and rooftops */}
        <div className="title-scroll absolute inset-x-0 top-[max(19%,150px)] z-10">
          <div className="title-mouse wrap">
            <h1 className="hero-title font-display font-bold uppercase leading-[0.84] tracking-[-0.055em] text-paper [font-size:clamp(2.6rem,min(17vw,calc((100svh-380px)/2.6)),14.5rem)] md:[font-size:clamp(2.6rem,min(12.4vw,calc((100svh-400px)/2.6)),14.5rem)]">
              <Split text={['Designing', "What's", 'Next^.^']} lineClassName={['', 'pl-[9vw] md:pl-[16vw]', 'pl-[2vw] md:pl-[4vw]']} />
            </h1>
          </div>
        </div>

        {/* Layer 3 — foreground rooftops */}
        <div className="fg-scroll pointer-events-none absolute inset-x-0 bottom-0 z-20 will-change-transform">
          <div className="fg-mouse">
            <div className="fg-intro">
              <img
                src="/art/hero-fg.webp"
                alt=""
                width={1536}
                height={1024}
                className="relative left-1/2 block h-auto w-[max(108vw,150svh)] max-w-none -translate-x-1/2 translate-y-[2%] md:translate-y-[16%]"
              />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-40 bg-gradient-to-b from-ink/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[45%] bg-gradient-to-t from-ink/85 via-ink/35 to-transparent" />

        {/* Editorial furniture */}
        <div className="hero-content meta-scroll absolute inset-0 z-40 text-paper">
          <div className="wrap absolute inset-x-0 top-[78px] sm:top-[92px]">
            <div className="hero-rule h-px w-full bg-paper/25" />
            <div className="mt-3 flex items-start justify-between text-[10.5px] uppercase tracking-[0.24em] sm:text-[11px]">
              <div className="hero-label">
                <span className="mask">
                  <span className="mask-inner font-jp tracking-[0.14em]">第一章 — 開幕</span>
                </span>
                <span className="mask">
                  <span className="mask-inner text-paper/60">Chapter 01 / Opening</span>
                </span>
              </div>
              <div className="hero-label hidden text-center md:block">
                <span className="mask">
                  <span className="mask-inner">B.Tech — Computer Science</span>
                </span>
                <span className="mask">
                  <span className="mask-inner text-paper/60">Class of 2027</span>
                </span>
              </div>
              <div className="hero-label text-right">
                <span className="mask">
                  <span className="mask-inner tabular-nums">22.3072° N</span>
                </span>
                <span className="mask">
                  <span className="mask-inner tabular-nums text-paper/60">73.1812° E</span>
                </span>
              </div>
            </div>
          </div>

          <div className="hero-vert vertical absolute right-[clamp(1.25rem,4vw,3.5rem)] top-[30%] hidden font-jp text-[13px] tracking-[0.55em] text-paper/80 md:block">
            次をデザインする。
          </div>

          <div className="wrap absolute inset-x-0 bottom-0 pb-6 sm:pb-8">
            <div className="grid grid-cols-12 items-end gap-y-6 gap-x-6">
              <p className="hero-fade col-span-12 max-w-[26rem] text-[15px] leading-relaxed text-paper/85 sm:col-span-7 sm:text-base lg:col-span-5">
                Computer Science student exploring the intersection of technology, thoughtful design and digital experiences.
              </p>
              <div className="hero-fade col-span-12 flex items-center justify-between gap-6 sm:col-span-5 sm:justify-end lg:col-span-7">
                <Magnetic strength={0.3}>
                  <button
                    type="button"
                    onClick={() => scrollToTarget('#work')}
                    data-cursor="Selected work"
                    className="group relative flex items-center gap-4 overflow-hidden rounded-full border border-paper/40 bg-paper/5 py-2 pl-6 pr-2 backdrop-blur-sm transition-colors duration-500 hover:border-accent"
                  >
                    <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-y-100" />
                    <span data-magnetic-inner className="relative text-[13px] font-medium uppercase tracking-[0.16em]">
                      Explore My Work
                    </span>
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-700 ease-[var(--ease-cine)] group-hover:rotate-[-45deg]">
                      <ArrowDownRight size={18} strokeWidth={1.6} />
                    </span>
                  </button>
                </Magnetic>
                <div className="hidden items-center gap-3 text-[10.5px] uppercase tracking-[0.24em] text-paper/70 lg:flex">
                  <span className="relative block h-10 w-px overflow-hidden bg-paper/20">
                    <span className="scroll-line absolute inset-0 bg-paper" />
                  </span>
                  Scroll <span className="font-jp">スクロール</span>
                </div>
              </div>
            </div>
            <div className="hero-rule mt-5 h-px w-full bg-paper/25" />
            <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.24em] text-paper/55">
              <span className="hero-fade whitespace-nowrap">Vadodara — IN</span>
              <span className="hero-fade whitespace-nowrap">Index 01 — 07</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
