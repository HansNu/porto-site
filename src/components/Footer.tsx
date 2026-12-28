import { hero, nav } from '../content'

export function Footer() {
  return (
    <footer>
      <div className="wrap flex flex-col border-t border-line gap-4 pt-8 pb-28 text-sm text-muted sm:flex-row sm:items-center sm:justify-between dial:pb-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="flex min-h-11 items-center transition-colors hover:text-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          © {new Date().getFullYear()} {hero.name}
        </p>
      </div>
    </footer>
  )
}
