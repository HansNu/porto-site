import { hero, nav } from '../content'

export function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center justify-between">
        <span className="hidden font-serif text-2xl sm:block">{hero.shortName}</span>
        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex justify-between sm:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center text-sm text-muted transition-colors hover:text-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
