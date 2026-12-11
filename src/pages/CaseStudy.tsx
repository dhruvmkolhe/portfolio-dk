import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP, useReveal, prefersReducedMotion } from '../lib/motion'
import { PROJECTS } from '../lib/data'
import { useGo } from '../components/TransitionProvider'
import Split from '../components/Split'
import Magnetic from '../components/Magnetic'

export default function CaseStudy() {
  const { slug } = useParams()
  const go = useGo()
  const root = useRef<HTMLElement>(null)
  const idx = PROJECTS.findIndex((p) => p.slug === slug)
  const p = PROJECTS[idx]
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  useReveal(root, [slug])

  useEffect(() => {
    if (p) document.title = `${p.name} — Case study · Dhruv Kolhe`
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 500)
    return () => window.clearTimeout(t)
  }, [p])

  useGSAP(
    () => {
      if (!p || prefersReducedMotion()) return
      gsap.from('.cs-title .split-char', { yPercent: 120, rotate: 6, transformOrigin: '0% 100%', duration: 1.5, ease: 'expo.out', stagger: 0.04, delay: 0.5 })
      gsap.from('.cs-meta > *', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.9 })
      gsap.fromTo('.cs-hero-frame', { clipPath: 'inset(30% 20% 0% 20%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.cs-hero-frame', start: 'top bottom', end: 'top 15%', scrub: 0.6 } })
      gsap.fromTo('.cs-hero-img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cs-hero-frame', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.cs-tag', { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: '.cs-tags', start: 'top 90%', once: true } })
    },
    { scope: root, dependencies: [slug] },
  )

  if (!p) {
    return (
      <main id="main" className="wrap flex min-h-[100svh] flex-col items-start justify-center gap-6">
        <p className="font-jp text-sm text-fg/60">見つかりません</p>
        <h1 className="font-display text-6xl font-bold tracking-[-0.04em]">Case study not found.</h1>
        <button onClick={() => go('/', 'Index', 'work')} className="u-link-static text-sm uppercase tracking-[0.2em]">
          Back to selected work
        </button>
      </main>
    )
  }

  const hero = p.gallery[0]
  return (
    <main id="main" ref={root} key={p.slug} className="relative">
      <header className="wrap pb-14 pt-28 md:pt-36">
        <div className="flex items-center justify-between gap-4 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-fg/60 sm:text-[11px] sm:tracking-[0.22em]">
          <button onClick={() => go('/', 'Index', 'work')} className="group flex items-center gap-2">
            <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" />
            <span className="u-link">Selected work</span>
          </button>
          <span>
            Case study {p.n} <span className="hidden font-jp sm:inline">/ {p.jp}</span>
          </span>
        </div>
        <div className="mt-5 h-px bg-fg/15" />
        <h1 className="cs-title mt-10 font-display font-bold leading-[0.82] tracking-[-0.06em] [font-size:clamp(2.6rem,16.5vw,18rem)]">
          <Split text={`${p.name}^.^`} />
        </h1>
        <div className="cs-meta mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-fg/15 pt-6 md:grid-cols-5">
          <p className="col-span-2 text-lg leading-snug md:col-span-2 md:text-xl">{p.summary}</p>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg/50">Role</p>
            <p className="mt-2 text-[15px]">{p.role}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg/50">Timeline · Type</p>
            <p className="mt-2 text-[15px]">
              {p.year}
              <br />
              {p.type}
            </p>
          </div>
          <div className="col-span-2 flex flex-col gap-2 md:col-span-1">
            <p className="text-[11px] uppercase tracking-[0.22em] text-fg/50">Links</p>
            <a href={p.live} target="_blank" rel="noreferrer" className="u-link w-fit text-[15px]">
              Live product ↗
            </a>
            <a href={p.repo} target="_blank" rel="noreferrer" className="u-link w-fit text-[15px]">
              Source code ↗
            </a>
          </div>
        </div>
      </header>

      <div className="wrap">
        <figure className="cs-hero-frame relative overflow-hidden border border-fg/15" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
          <div className={`aspect-[16/10] ${hero.fit === 'contain' ? 'bg-white' : 'bg-ink'}`}>
            <img
              src={hero.src}
              alt={`${p.name} — ${hero.caption}`}
              width={hero.w}
              height={hero.h}
              className={`cs-hero-img h-full w-full ${hero.fit === 'contain' ? 'object-contain p-[3%]' : 'object-cover object-top'}`}
            />
          </div>
        </figure>
        <p className="mt-3 text-[12px] text-fg/55">{hero.caption}</p>
      </div>

      <section className="wrap mt-24 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-36" aria-labelledby="cs-overview">
        <div className="col-span-12 md:col-span-3">
          <p data-reveal="fade" className="text-[11px] uppercase tracking-[0.22em] text-fg/55">
            01 — Overview <span className="font-jp">概要</span>
          </p>
        </div>
        <h2 id="cs-overview" data-reveal="words" className="col-span-12 font-display text-3xl font-medium leading-[1.12] tracking-[-0.025em] md:col-span-9 md:text-5xl">
          <Split text={p.overview} mode="words" />
        </h2>
      </section>

      <section className="mt-24 bg-bg2 py-20 md:mt-36 md:py-32" aria-labelledby="cs-problem">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-8">
          <p data-reveal="fade" className="col-span-12 text-[11px] uppercase tracking-[0.22em] text-fg/55 md:col-span-3">
            02 — The challenge <span className="font-jp">課題</span>
          </p>
          <blockquote id="cs-problem" data-reveal="fade" className="col-span-12 border-l-2 border-accent pl-6 text-xl leading-relaxed md:col-span-8 md:text-3xl md:leading-snug">
            {p.problem}
          </blockquote>
        </div>
      </section>

      <section className="wrap mt-24 md:mt-36" aria-labelledby="cs-approach">
        <div className="grid grid-cols-12 gap-6">
          <p data-reveal="fade" className="col-span-12 text-[11px] uppercase tracking-[0.22em] text-fg/55 md:col-span-3">
            03 — Approach <span className="font-jp">手法</span>
          </p>
          <h2 id="cs-approach" data-reveal="chars" className="col-span-12 font-display text-5xl font-bold tracking-[-0.045em] md:col-span-9 md:text-7xl">
            <Split text={`${['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][p.approach.length] ?? p.approach.length} moves.`} />
          </h2>
        </div>
        <ol className="mt-12 border-t border-fg/15">
          {p.approach.map((a, i) => (
            <li key={a.title} data-reveal="fade" className="group grid grid-cols-12 gap-x-6 gap-y-2 border-b border-fg/15 py-7 md:py-9">
              <span className="col-span-2 font-display text-sm tabular-nums text-accent md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="col-span-10 font-display text-2xl font-semibold tracking-[-0.03em] transition-transform duration-700 ease-[var(--ease-cine)] group-hover:translate-x-2 md:col-span-4 md:text-4xl">
                {a.title}
              </h3>
              <p className="col-span-12 text-[15px] leading-relaxed text-fg/70 md:col-span-6 md:col-start-7 md:text-base">{a.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {p.table && (
        <section className="wrap mt-24 md:mt-36" aria-labelledby="cs-results">
          <div className="grid grid-cols-12 gap-6">
            <p data-reveal="fade" className="col-span-12 text-[11px] uppercase tracking-[0.22em] text-fg/55 md:col-span-3">
              04 — Results <span className="font-jp">結果</span>
            </p>
            <h2 id="cs-results" data-reveal="chars" className="col-span-12 font-display text-5xl font-bold tracking-[-0.045em] md:col-span-9 md:text-7xl">
              <Split text="Measured honestly." />
            </h2>
          </div>
          <div data-reveal="fade" className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-y border-fg/25">
                  {p.table.head.map((h) => (
                    <th key={h} scope="col" className="py-3 pr-4 text-[11px] font-normal uppercase tracking-[0.2em] text-fg/55">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.table.rows.map((r, i) => (
                  <tr key={r[0]} className={`border-b border-fg/15 transition-colors duration-500 hover:bg-bg2 ${i === p.table!.rows.length - 1 ? 'text-fg/50' : ''}`}>
                    {r.map((c, j) => (
                      <td key={j} className={`py-4 pr-4 ${j === 0 ? 'font-display text-lg font-semibold tracking-tight' : 'tabular-nums'}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p data-reveal="fade" className="mt-5 max-w-2xl text-[13px] leading-relaxed text-fg/60">
            {p.table.note}
          </p>
        </section>
      )}

      <section className="wrap mt-24 md:mt-36" aria-labelledby="cs-metrics">
        <h2 id="cs-metrics" className="sr-only">
          Key figures
        </h2>
        <dl data-reveal="stagger" className="grid grid-cols-2 border-l border-t border-fg/15 md:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.label} className="border-b border-r border-fg/15 p-5 md:p-8">
              <dd className="font-display text-4xl font-bold tracking-[-0.04em] md:text-6xl">{m.value}</dd>
              <dt className="mt-2 text-[12px] leading-snug text-fg/60">{m.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap mt-24 md:mt-36" aria-labelledby="cs-gallery">
        <p id="cs-gallery" data-reveal="fade" className="text-[11px] uppercase tracking-[0.22em] text-fg/55">
          {p.table ? '05' : '04'} — Inside the product <span className="font-jp">画面</span>
        </p>
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-16 md:gap-y-28">
          {p.gallery.map((g, i) => (
            <figure key={g.src + i} className={`col-span-12 ${i % 2 === 0 ? 'md:col-span-8' : 'md:col-span-7 md:col-start-6'}`}>
              <div data-reveal="clip" className={`relative overflow-hidden border border-fg/15 ${g.fit === 'contain' ? 'bg-white' : 'bg-ink'}`}>
                <div className="aspect-[16/10]">
                  <img
                    data-clip-inner
                    src={g.src}
                    alt={`${p.name} — ${g.caption}`}
                    width={g.w}
                    height={g.h}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${g.fit === 'contain' ? 'object-contain p-[3%]' : 'object-cover object-top'}`}
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex justify-between gap-4 text-[12px] text-fg/60">
                <span>{g.caption}</span>
                <span className="font-display tabular-nums">Fig. {String(i + 1).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap mt-24 grid grid-cols-12 gap-6 md:mt-36" aria-labelledby="cs-system">
        <p data-reveal="fade" className="col-span-12 text-[11px] uppercase tracking-[0.22em] text-fg/55 md:col-span-3">
          System <span className="font-jp">構成</span>
        </p>
        <div className="col-span-12 md:col-span-9">
          <h2 id="cs-system" className="sr-only">
            System and stack
          </h2>
          <ul data-reveal="stagger" className="grid grid-cols-1 border-t border-fg/15 sm:grid-cols-2">
            {p.system.map((s) => (
              <li key={s} className="flex items-start gap-3 border-b border-fg/15 py-4 text-[15px] sm:pr-6">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                {s}
              </li>
            ))}
          </ul>
          <ul className="cs-tags mt-8 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <li key={t} className="overflow-hidden">
                <span className="cs-tag inline-block border border-fg/20 px-2.5 py-1 text-[12px]">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-28 border-t border-fg/15 md:mt-40" aria-label="Next case study">
        <a
          href={`/work/${next.slug}`}
          onClick={(e) => {
            e.preventDefault()
            go(`/work/${next.slug}`, next.name)
          }}
          data-cursor="Next case"
          className="group relative block overflow-hidden"
        >
          <div className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-[900ms] ease-[var(--ease-cine)] group-hover:scale-y-100" />
          <div className="wrap relative flex flex-col gap-6 py-16 transition-colors duration-700 group-hover:text-paper md:flex-row md:items-end md:justify-between md:py-24">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] opacity-60">
                Next case study — {next.n} <span className="font-jp">次</span>
              </p>
              <p className="mt-4 font-display font-bold leading-[0.85] tracking-[-0.06em] [font-size:clamp(3.5rem,12vw,12rem)]">{next.name}</p>
            </div>
            <Magnetic>
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-current transition-colors duration-500 group-hover:border-accent group-hover:bg-accent md:h-28 md:w-28">
                <ArrowUpRight size={28} className="transition-transform duration-700 group-hover:rotate-45" />
              </span>
            </Magnetic>
          </div>
        </a>
        <div className="wrap flex flex-wrap justify-between gap-4 border-t border-fg/15 py-6 text-[10.5px] uppercase tracking-[0.22em] text-fg/55">
          <span>© 2026 Dhruv Kolhe</span>
          <button onClick={() => go('/', 'Index', 'contact')} className="u-link uppercase">
            Get in touch
          </button>
        </div>
      </section>
    </main>
  )
}
