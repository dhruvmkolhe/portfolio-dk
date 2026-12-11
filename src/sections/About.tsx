import { useRef } from 'react'
import { gsap, useGSAP, useReveal, prefersReducedMotion } from '../lib/motion'
import ChapterLabel from '../components/ChapterLabel'
import Split from '../components/Split'

const FACTS = [
  { k: 'Based', v: 'Vadodara, Gujarat — India' },
  { k: 'Studying', v: 'B.Tech CSE · Class of 2027' },
  { k: 'Focus', v: 'Full-stack development · AI tools · Product thinking · UI/UX · IT support' },
  { k: 'Off-screen', v: 'Anime, Formula 1, cricket, films, music, and appreciating the little details that make things interesting.' },
]

const STATEMENT =
  'I build things, solve problems, and find ways to make technology work better for people. Curious about how things work, particular about how they feel, and always looking for a better way to bring ideas to life.'

export default function About() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Kinetic statement: words ink in as you read
      gsap.fromTo(
        '.st-word',
        { opacity: 0.14 },
        { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.statement', start: 'top 82%', end: 'bottom 50%', scrub: true } },
      )
      gsap.fromTo('.about-kanji', { yPercent: 20 }, { yPercent: -40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} className="relative overflow-x-clip pb-24 pt-24 sm:pt-32 md:pb-40 md:pt-28">
      <div aria-hidden="true" className="about-kanji pointer-events-none absolute -right-[4vw] top-[8%] select-none font-jp text-[38vw] font-bold leading-none text-fg/[0.035] md:text-[26vw]">
        設計
      </div>

      <div className="wrap relative">
        <ChapterLabel n="02" en="About" jp="自己紹介" />
        <div data-reveal="rule" className="mt-5 h-px w-full bg-fg/15" />

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-20">
          <div className="col-span-12 lg:col-span-7">
            <h2 data-reveal="chars" className="font-display font-bold leading-[0.9] tracking-[-0.045em] [font-size:clamp(2.7rem,8.4vw,8.6rem)]">
              <Split text={['A student of', 'systems &', '^sensibility.^']} lineClassName={['', 'pl-[8vw] lg:pl-[6vw]', '']} />
            </h2>

            <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-16">
              <p data-reveal="fade" className="col-span-12 text-lg leading-relaxed sm:col-span-6 md:text-xl">
                I’m Dhruv — a final-year Computer Science student who likes to create, experiment, and figure out how things work.
              </p>
              <div data-reveal="fade" data-delay="0.12" className="col-span-12 space-y-4 text-[15px] leading-relaxed text-fg/70 sm:col-span-6">
                <p>
                  I enjoy building useful products, exploring AI-powered tools, solving practical problems, and creating interfaces that feel as good as they function. I like the process of turning an idea into something real — from the first rough concept to the smallest details of the final experience.
                </p>
                <p>I’m curious about technology, drawn to good design, and always interested in discovering a better way to do something.</p>
              </div>
            </div>

            <dl data-reveal="stagger" className="mt-14 grid grid-cols-1 border-t border-fg/15 sm:grid-cols-2">
              {FACTS.map((f, i) => (
                <div key={f.k} className={`group flex items-baseline justify-between gap-4 border-b border-fg/15 py-4 ${i % 2 === 0 ? 'sm:pr-6' : 'sm:border-l sm:pl-6'}`}>
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-fg/50">{f.k}</dt>
                  <dd className="max-w-[70%] text-right text-[15px] leading-snug transition-colors duration-500 group-hover:text-accent">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9">
            <div className="flex items-start gap-4">
              <figure className="flex-1">
                <div data-reveal="clip" className="relative aspect-[3/4] overflow-hidden bg-bg2">
                  <div data-parallax="7" className="absolute -inset-y-[10%] inset-x-0">
                    <img
                      data-clip-inner
                      src="/art/about.webp"
                      alt="Illustrated seaside railway platform at dawn, empty and quiet"
                      width={1024}
                      height={1536}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="absolute left-3 top-3 bg-bg/85 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-fg backdrop-blur">Fig. 02</span>
                </div>
                <figcaption data-reveal="fade" className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-fg/55">
                  <span>Morning platform</span>
                  <span className="font-jp">朝の駅</span>
                </figcaption>
              </figure>
              <p data-reveal="fade" data-delay="0.3" className="vertical hidden font-jp text-[13px] tracking-[0.5em] text-fg/60 sm:block">
                静かな朝、次の列車を待つ。
              </p>
            </div>
          </div>
        </div>

        <p className="statement mt-28 max-w-[26ch] font-display font-medium leading-[1.02] tracking-[-0.035em] [font-size:clamp(2rem,5.6vw,5.6rem)] md:mt-44" aria-label={STATEMENT}>
          {STATEMENT.split(' ').map((w, i) => (
            <span key={i} aria-hidden="true" className={`st-word inline-block pr-[0.25em] ${['people.', 'feel,'].includes(w) ? 'text-accent' : ''}`}>
              {w}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
