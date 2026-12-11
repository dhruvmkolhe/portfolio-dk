import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from './motion'

export type Theme = 'light' | 'dark'

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function apply(t: Theme) {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#10151D' : '#F3EFE6')
  try {
    localStorage.setItem('dk-theme', t)
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent('dk-theme', { detail: t }))
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read)

  useEffect(() => {
    const on = (e: Event) => setTheme((e as CustomEvent<Theme>).detail)
    window.addEventListener('dk-theme', on)
    return () => window.removeEventListener('dk-theme', on)
  }, [])

  const toggle = (origin?: { x: number; y: number }) => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }

    if (!doc.startViewTransition || prefersReducedMotion()) {
      const html = document.documentElement
      html.classList.add('theme-fade')
      apply(next)
      window.setTimeout(() => html.classList.remove('theme-fade'), 650)
      return
    }

    const x = origin?.x ?? window.innerWidth - 40
    const y = origin?.y ?? 40
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const vt = doc.startViewTransition(() => {
      flushSync(() => apply(next))
    })
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 1000, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  return { theme, toggle }
}
