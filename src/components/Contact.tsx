import { contact } from '../content'
import { useReveal } from '../useReveal'
import { LinkOrTodo } from './LinkOrTodo'

export function Contact() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap scroll-mt-16 pb-section">
      <div
        ref={ref}
        className="rounded-card border border-accent-2 bg-linear-to-br from-accent-2/25 to-surface to-60% px-6 py-14 md:px-14 md:py-24"
      >
        <h2 id="contact-title" className="text-h1">
          {contact.heading}
        </h2>
        <p className="mt-5">{contact.line}</p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {contact.links.map((link, i) => (
            <li key={link.label}>
              <LinkOrTodo link={link} look={i === 0 ? 'primary' : 'secondary'} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
