import { skills } from '../content'
import { useReveal } from '../useReveal'
import { Tags } from './Tags'

export function Skills() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div ref={ref}>
      <h2 className="text-h2">Skills</h2>
      <h3 className="mt-10 text-h3">Working with</h3>
      <div className="mt-5">
        <Tags items={skills.workingWith} label="Working with" />
      </div>
      <h3 className="mt-12 text-h3">Learning</h3>
      <div className="mt-5">
        <Tags items={skills.learning} label="Learning" tone="learning" />
      </div>
    </div>
  )
}
