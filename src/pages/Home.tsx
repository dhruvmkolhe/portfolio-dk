import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from '../lib/motion'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Work from '../sections/Work'
import Experience from '../sections/Experience'
import Skills from '../sections/Skills'
import Education from '../sections/Education'
import Contact from '../sections/Contact'
import ChapterRail from '../components/ChapterRail'

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = "Dhruv Kolhe — Designing What's Next · Computer Science Portfolio"
    const refresh = () => ScrollTrigger.refresh()
    const t = window.setTimeout(refresh, 600)
    window.addEventListener('load', refresh)
    if (hash) window.setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 700)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('load', refresh)
    }
  }, [hash])

  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <ChapterRail />
    </>
  )
}
