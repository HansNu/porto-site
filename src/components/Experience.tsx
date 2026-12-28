import { education, experience } from '../content'
import { useReveal } from '../useReveal'

function Entry({ title, place, period }: { title: string; place?: string; period: string }) {
  return (
    <li className="grid gap-1 border-t border-line py-5 sm:grid-cols-[1fr_auto] sm:gap-x-6">
      <span className="font-medium">{title}</span>
      <span className="text-sm text-muted sm:row-span-2 sm:pt-0.5">{period}</span>
      {place && <span className="text-muted">{place}</span>}
    </li>
  )
}

export function Experience() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div ref={ref}>
      <h2 className="text-h2">Experience</h2>
      <ul className="mt-10 border-b border-line">
        {experience.map((role) => (
          <Entry key={role.place} {...role} />
        ))}
      </ul>
      <h3 className="mt-12 text-h3">Education</h3>
      <ul className="mt-6 border-b border-line">
        <Entry title={education.place} period={education.period} />
      </ul>
    </div>
  )
}
