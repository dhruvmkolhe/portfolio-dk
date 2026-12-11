import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)
gsap.defaults({ ease: 'expo.out', duration: 1.2 })

export { gsap, ScrollTrigger, useGSAP }

/** One motion language, used everywhere. */
export const EASE = {
  out: 'expo.out',
  inOut: 'power4.inOut',
  soft: 'power3.out',
} as const

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

/**
 * Declarative reveal system. Any element inside `scope` with a
 * `data-reveal` attribute gets a choreographed entrance.
 *   chars  – split characters rise through masks
 *   words  – split words rise through masks
 *   mask   – any `.mask-inner` descendants rise
 *   fade   – soft lift + fade
 *   rule   – hairline draws from the left
 *   clip   – image wipes up from the bottom, inner image settles
 *   stagger– direct children lift in sequence
 * Plus `data-parallax="N"` for scrubbed layered depth (N = yPercent range).
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root || prefersReducedMotion()) return

      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        const type = el.dataset.reveal
        const delay = parseFloat(el.dataset.delay || '0')
        const st: ScrollTrigger.Vars = { trigger: el, start: el.dataset.start || 'top 88%', once: true }
        switch (type) {
          case 'chars':
            gsap.from(el.querySelectorAll('.split-char'), {
              yPercent: 118,
              rotate: 5,
              transformOrigin: '0% 100%',
              duration: 1.3,
              ease: EASE.out,
              stagger: 0.022,
              delay,
              scrollTrigger: st,
            })
            break
          case 'words':
            gsap.from(el.querySelectorAll('.split-word-inner'), {
              yPercent: 110,
              duration: 1.2,
              ease: EASE.out,
              stagger: 0.035,
              delay,
              scrollTrigger: st,
            })
            break
          case 'mask':
            gsap.from(el.querySelectorAll('.mask-inner'), {
              yPercent: 110,
              duration: 1.1,
              ease: EASE.out,
              stagger: 0.06,
              delay,
              scrollTrigger: st,
            })
            break
          case 'fade':
            gsap.from(el, { y: 32, opacity: 0, duration: 1.3, ease: EASE.out, delay, scrollTrigger: st })
            break
          case 'rule':
            gsap.from(el, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.6, ease: EASE.out, delay, scrollTrigger: st })
            break
          case 'clip': {
            gsap.fromTo(
              el,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: EASE.inOut, delay, scrollTrigger: st },
            )
            const inner = el.querySelector('[data-clip-inner]')
            if (inner) gsap.from(inner, { scale: 1.35, duration: 2, ease: EASE.out, delay: delay + 0.15, scrollTrigger: st })
            break
          }
          case 'stagger':
            gsap.from(el.children, { y: 36, opacity: 0, duration: 1.1, ease: EASE.out, stagger: 0.08, delay, scrollTrigger: st })
            break
        }
      })

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax || '10')
        gsap.fromTo(
          el,
          { yPercent: -amt },
          {
            yPercent: amt,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope, dependencies: deps },
  )
}

export function loadImage(src: string, timeout = 3500): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    const t = window.setTimeout(resolve, timeout)
    img.onload = () => {
      img
        .decode?.()
        .catch(() => undefined)
        .finally(() => {
          window.clearTimeout(t)
          resolve()
        })
    }
    img.onerror = () => {
      window.clearTimeout(t)
      resolve()
    }
    img.src = src
  })
}
