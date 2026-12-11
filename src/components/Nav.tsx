import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { scrollToTarget, lockScroll } from '../lib/scroll'
import { useIntro } from '../lib/intro'
import { SECTIONS, useActiveSection } from '../lib/useActiveSection'
import { SOCIALS } from '../lib/data'
import { useGo } from './TransitionProvider'
import ThemeToggle from './ThemeToggle'

const LINKS = SECTIONS.filter((s) => s.id !== 'opening')

function useClock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })
    const tick = () => setT(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 15000)
    return () => window.clearInterval(id)
  }, [])
  return t
}

export default function Nav() {
  const root = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const { revealed } = useIntro()
  const { pathname } = useLocation()
  const go = useGo()
  const active = useActiveSection()
  const time = useClock()
  const [hidden, setHidden] = useState(false)
  const [onDark, setOnDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const firstReveal = useRef(true)

  // Sequenced entrance after the curtain lifts
  useGSAP(
    () => {
      if (!revealed) {
        gsap.set('.nav-item', { yPercent: -140, opacity: 0 })
        return
      }
      const delay = firstReveal.current ? 1.25 : 0
      firstReveal.current = false
      gsap.to('.nav-item', {
        yPercent: 0,
        opacity: 1,
        duration: prefersReducedMotion() ? 0.01 : 1.1,
        ease: 'expo.out',
        stagger: 0.06,
        delay,
      })
    },
    { scope: root, dependencies: [revealed] },
  )

  // Hide on scroll down, reveal on scroll up; adapt colour over dark scenes
  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const check = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
      let dark = false
      document.querySelectorAll<HTMLElement>('[data-nav-dark]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= 36 && r.bottom >= 36) dark = true
      })
      setOnDark(dark)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const t = window.setTimeout(check, 400)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.clearTimeout(t)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  // Full-screen mobile menu choreography
  useGSAP(
    () => {
      const m = menuRef.current
      if (!m) return
      const reduced = prefersReducedMotion()
      if (open) {
        lockScroll(true)
        gsap.set(m, { visibility: 'visible' })
        gsap.fromTo(
          m,
          { clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' },
          { clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)', duration: reduced ? 0.01 : 1.1, ease: 'power4.inOut' },
        )
        gsap.fromTo(
          m.querySelectorAll('.mm-item'),
          { yPercent: 110 },
          { yPercent: 0, duration: reduced ? 0.01 : 1.1, ease: 'expo.out', stagger: 0.05, delay: reduced ? 0 : 0.35 },
        )
        gsap.fromTo(m.querySelectorAll('.mm-fade'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: reduced ? 0 : 0.7, stagger: 0.05 })
        window.setTimeout(() => m.querySelector<HTMLElement>('a, button')?.focus(), 400)
      } else if (m.style.visibility === 'visible') {
        lockScroll(false)
        gsap.to(m, {
          clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)',
          duration: reduced ? 0.01 : 0.9,
          ease: 'power4.inOut',
          onComplete: () => {
            gsap.set(m, { visibility: 'hidden' })
          },
        })
      }
    },
    { dependencies: [open] },
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const goTo = (id: string) => {
    setOpen(false)
    if (pathname === '/') {
      window.setTimeout(() => scrollToTarget(`#${id}`), open ? 500 : 0)
    } else {
      go('/', id === 'opening' ? 'Index' : SECTIONS.find((s) => s.id === id)?.label ?? 'Index', id === 'opening' ? undefined : id)
    }
  }

  const light = onDark && !open
  const solid = scrolled && !onDark && !open

  return (
    <>
      <header
        ref={root}
        className={`fixed inset-x-0 top-0 z-[120] transition-[transform,background-color,color,border-color] duration-700 ease-[var(--ease-cine)] ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${light ? 'text-paper' : 'text-fg'} ${
          solid ? 'border-b border-fg/10 bg-bg/80 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="wrap flex h-[68px] items-center justify-between gap-6 sm:h-[76px]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              goTo('opening')
            }}
            className="nav-item group flex items-center gap-3"
            aria-label="Dhruv Kolhe — back to the opening"
          >
            <span className="relative flex h-9 w-9 items-center justify-center bg-accent font-display text-[13px] font-bold tracking-tight text-paper transition-transform duration-700 ease-[var(--ease-cine)] group-hover:rotate-[-8deg]">
              <span className="absolute inset-[3px] border border-paper/60" />
              DK
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[15px] font-semibold tracking-tight">Dhruv Kolhe</span>
              <span className="mt-1 font-jp text-[10px] tracking-[0.2em] opacity-60">ドゥルヴ・コルヘ</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <li key={l.id} className="nav-item">
                <a
                  href={`/#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(l.id)
                  }}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="group relative flex items-baseline gap-1.5 px-3 py-2 text-[13px] tracking-tight"
                >
                  <span className={`font-display text-[10px] transition-opacity duration-500 ${active === l.id ? 'text-accent opacity-100' : 'opacity-50'}`}>{l.n}</span>
                  <span className="relative overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[var(--ease-cine)] group-hover:-translate-y-full">{l.label}</span>
                    <span className="absolute inset-0 block translate-y-full font-jp text-[11px] leading-[1.6] transition-transform duration-500 ease-[var(--ease-cine)] group-hover:translate-y-0">
                      {l.jp}
                    </span>
                  </span>
                  {active === l.id && (
                    <motion.span layoutId="nav-indicator" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <span className="nav-item hidden text-[11px] uppercase tracking-[0.2em] opacity-70 xl:block">
              Vadodara <span className="tabular-nums">{time}</span> IST
            </span>
            <ThemeToggle className="nav-item" />
            <button
              type="button"
              className="nav-item group flex h-9 items-center gap-2 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="hidden text-[11px] uppercase tracking-[0.2em] min-[360px]:inline">{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-cine)] ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`} />
                <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-cine)] ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-0 z-[110] flex flex-col bg-bg2 text-fg lg:hidden"
        style={{ visibility: 'hidden', clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
      >
        <div className="wrap flex flex-1 flex-col justify-center pt-20">
          <ul className="space-y-1">
            {SECTIONS.map((s) => (
              <li key={s.id} className="mask">
                <a
                  href={`/#${s.id}`}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(s.id)
                  }}
                  className="mm-item group flex items-baseline gap-4 py-1"
                >
                  <span className="w-6 font-display text-xs text-accent">{s.n}</span>
                  <span className="font-display text-[13vw] font-bold leading-[0.95] tracking-[-0.04em] transition-transform duration-700 ease-[var(--ease-cine)] group-hover:translate-x-3 sm:text-[9vw]">
                    {s.label}
                  </span>
                  <span className="font-jp text-xs opacity-50">{s.jp}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap mm-fade flex flex-wrap items-center justify-between gap-4 border-t border-fg/15 py-6 text-[11px] uppercase tracking-[0.2em]">
          <div className="flex gap-5">
            <a tabIndex={open ? 0 : -1} className="u-link" href={SOCIALS.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a tabIndex={open ? 0 : -1} className="u-link" href={SOCIALS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a tabIndex={open ? 0 : -1} className="u-link" href={`mailto:${SOCIALS.email}`}>
              Email
            </a>
          </div>
          <ThemeToggle showLabel />
        </div>
      </div>
    </>
  )
}
