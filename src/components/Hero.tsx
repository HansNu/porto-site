import { hero } from '../content'
import { LinkOrTodo } from './LinkOrTodo'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="border-b border-line">
      <div className="wrap py-section">
        <h1 id="hero-title" className="text-h1">
          {hero.name}{' '}
          <span className="block max-w-[8em] text-muted">{hero.tagline}</span>
        </h1>
        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,34rem)_auto] md:items-end md:justify-between">
          <p className="text-muted">{hero.intro}</p>
          <div className="flex flex-wrap gap-3">
            <LinkOrTodo link={hero.primary} look="primary" />
            <LinkOrTodo link={hero.secondary} look="secondary" />
          </div>
        </div>
      </div>
    </section>
  )
}
