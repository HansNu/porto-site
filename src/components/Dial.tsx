import type { CSSProperties } from 'react'
import { nav } from '../content'

const STEP = 16 // degrees between two links
const LABEL_GAP = '20px' // between the dial's edge and the labels

const turn = 'transition-transform duration-500 ease-out'

// Half a dial against the right edge. It turns so the active link meets the orange pointer.
export function Dial({
  radius,
  active,
  onSelect,
}: {
  radius: string // any CSS length
  active: number
  onSelect?: () => void
}) {
  return (
    <nav
      aria-label="Main"
      className="relative h-[calc(var(--r)*2)] w-full"
      style={{ '--r': radius, '--gap': LABEL_GAP } as CSSProperties}
    >
      {/* The viewBox shows only the left half of circles centered on 0,0. */}
      <svg
        aria-hidden="true"
        viewBox="-100 -100 100 200"
        className="absolute top-0 right-0 h-full w-(--r)"
        fill="none"
      >
        <circle r="99" className="fill-surface stroke-line" />
        <circle
          r="89"
          pathLength="90"
          strokeWidth="6"
          strokeDasharray="0.12 0.88"
          className={`stroke-muted ${turn}`}
          style={{ transform: `rotate(${active * STEP}deg)` }}
        />
        <circle r="50" className="fill-surface-2 stroke-accent-2" />
        <circle
          r="98"
          pathLength="360"
          strokeWidth="3"
          strokeDasharray="20 340"
          transform="rotate(170)"
          className="stroke-accent"
        />
      </svg>
      <ul>
        {nav.map((item, i) => {
          const isActive = i === active
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={onSelect}
                className={`absolute top-1/2 right-0 flex min-h-9 origin-right items-center whitespace-nowrap ${turn} ${
                  isActive ? 'font-serif text-[2.5rem]' : 'font-mono text-[0.95rem] text-muted hover:text-text'
                }`}
                style={{
                  transform: `translateY(-50%) rotate(${(active - i) * STEP}deg) translateX(calc(-1 * (var(--r) + var(--gap))))`,
                }}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-[calc(-1*(var(--gap)+var(--r)*0.3))] size-[7px] rounded-full ${
                    isActive ? 'bg-accent' : 'bg-muted'
                  }`}
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
