import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export const SECTIONS = [
  { id: 'opening', label: 'Opening', n: '01', jp: '開幕' },
  { id: 'about', label: 'About', n: '02', jp: '自己紹介' },
  { id: 'work', label: 'Work', n: '03', jp: '作品' },
  { id: 'experience', label: 'Experience', n: '04', jp: '経験' },
  { id: 'skills', label: 'Skills', n: '05', jp: '技能' },
  { id: 'education', label: 'Education', n: '06', jp: '学歴' },
  { id: 'contact', label: 'Contact', n: '07', jp: '連絡' },
] as const

export function useActiveSection() {
  const [active, setActive] = useState<string>('opening')
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname !== '/') {
      setActive('')
      return
    }
    let io: IntersectionObserver | null = null
    const t = window.setTimeout(() => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive((e.target as HTMLElement).id)
          })
        },
        { rootMargin: '-50% 0px -50% 0px' },
      )
      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id)
        if (el) io?.observe(el)
      })
    }, 120)
    return () => {
      window.clearTimeout(t)
      io?.disconnect()
    }
  }, [pathname])

  return active
}
