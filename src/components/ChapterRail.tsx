import { SECTIONS, useActiveSection } from '../lib/useActiveSection'
import { scrollToTarget } from '../lib/scroll'

/** Fixed chapter index on large screens — a quiet, always-available map of the story. */
export default function ChapterRail() {
  const active = useActiveSection()
  const hidden = active === 'opening' || active === 'contact' || active === ''
  return (
    <nav
      aria-label="Chapters"
      className={`fixed right-5 top-1/2 z-[90] hidden -translate-y-1/2 transition-opacity duration-700 xl:block ${hidden ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <ul className="flex flex-col items-end gap-3">
        {SECTIONS.map((s) => {
          const on = active === s.id
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => scrollToTarget(`#${s.id}`)}
                className="group flex items-center gap-3 text-fg"
                aria-label={`Chapter ${s.n}: ${s.label}`}
                aria-current={on ? 'true' : undefined}
              >
                <span
                  className={`font-display text-[10px] tracking-[0.2em] transition-all duration-500 ${on ? 'opacity-100' : 'opacity-0'} group-hover:opacity-100`}
                >
                  {s.n}
                  <span className="hidden group-hover:inline"> · {s.label}</span>
                </span>
                <span
                  className={`block h-px transition-all duration-700 ease-[var(--ease-cine)] ${on ? 'w-10 bg-accent' : 'w-4 bg-fg/35 group-hover:w-6'}`}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
