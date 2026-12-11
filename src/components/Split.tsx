import { Fragment } from 'react'

type Props = {
  /** A line or list of lines. Wrap text in ^carets^ to tint it with the accent. */
  text: string | string[]
  mode?: 'chars' | 'words'
  lineClassName?: string | string[]
}

/** Accessible split text: visual spans are aria-hidden, a screen-reader copy is kept. */
export default function Split({ text, mode = 'chars', lineClassName }: Props) {
  const lines = Array.isArray(text) ? text : [text]
  const plain = lines.map((l) => l.replace(/\^/g, '')).join(' ')
  let accent = false

  return (
    <>
      <span aria-hidden="true">
        {lines.map((line, li) => {
          const cls = Array.isArray(lineClassName) ? lineClassName[li] ?? '' : lineClassName ?? ''
          const words = line.split(' ')
          return (
            <span key={li} className={`block ${cls}`}>
              {words.map((word, wi) => {
                if (mode === 'words') {
                  const isAccent = word.startsWith('^') || accent
                  if (word.startsWith('^')) accent = true
                  if (word.endsWith('^')) accent = false
                  return (
                    <Fragment key={wi}>
                      <span className="split-mask">
                        <span className={`split-word-inner ${isAccent ? 'text-accent' : ''}`}>{word.replace(/\^/g, '')}</span>
                      </span>
                      {wi < words.length - 1 && ' '}
                    </Fragment>
                  )
                }
                return (
                  <Fragment key={wi}>
                    <span className="split-word">
                      {[...word].map((c, ci) => {
                        if (c === '^') {
                          accent = !accent
                          return null
                        }
                        return (
                          <span key={ci} className="split-mask">
                            <span className={`split-char ${accent ? 'text-accent' : ''}`}>{c}</span>
                          </span>
                        )
                      })}
                    </span>
                    {wi < words.length - 1 && ' '}
                  </Fragment>
                )
              })}
            </span>
          )
        })}
      </span>
      <span className="sr-only">{plain}</span>
    </>
  )
}
