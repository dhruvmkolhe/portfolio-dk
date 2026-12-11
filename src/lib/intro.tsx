import { createContext, useContext, useRef, useState, type ReactNode } from 'react'

type IntroState = {
  /** true once the preloader curtain begins to lift */
  revealed: boolean
  reveal: () => void
  /** set true after the hero has played its opening sequence once */
  heroPlayed: React.MutableRefObject<boolean>
}

const Ctx = createContext<IntroState | null>(null)

export function IntroProvider({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false)
  const heroPlayed = useRef(false)
  return <Ctx.Provider value={{ revealed, reveal: () => setRevealed(true), heroPlayed }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useIntro() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useIntro outside provider')
  return c
}
