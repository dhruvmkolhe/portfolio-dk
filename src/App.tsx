import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { IntroProvider } from './lib/intro'
import { initSmoothScroll } from './lib/scroll'
import { TransitionProvider } from './components/TransitionProvider'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Home from './pages/Home'
const CaseStudy = lazy(() => import('./pages/CaseStudy'))

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    return initSmoothScroll()
  }, [])

  return (
    <IntroProvider>
      <TransitionProvider>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Cursor />
        <Nav />
        <Routes>
          <Route
            path="/work/:slug"
            element={
              <Suspense fallback={<div className="min-h-[100svh] bg-bg" />}>
                <CaseStudy />
              </Suspense>
            }
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </TransitionProvider>
    </IntroProvider>
  )
}
