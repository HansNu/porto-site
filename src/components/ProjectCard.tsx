import type { Project } from '../content'
import { useReveal } from '../useReveal'
import { LinkOrTodo } from './LinkOrTodo'
import { Tags } from './Tags'
import { TextOrTodo } from './Todo'

export function ProjectCard({ project }: { project: Project }) {
  const ref = useReveal<HTMLDivElement>()

  // The outer div handles the reveal so its transition never clashes with the card's hover.
  return (
    <div ref={ref}>
      <article className="grid gap-8 rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent-2 hover:bg-surface-2 md:grid-cols-2 md:gap-12 md:p-10">
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-h3">{project.title}</h3>
            {project.note && <p className="mt-1 text-sm text-accent-2-text">{project.note}</p>}
          </div>
          <p>{project.problem}</p>
          <Tags items={project.tags} label={`${project.title} stack`} />
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-auto">
            {project.links.map((link) => (
              <li key={link.label}>
                <LinkOrTodo link={link} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-8">
          <div>
            <h4 className="font-medium">What I built</h4>
            <ul className="mt-3 divide-y divide-line border-y border-line text-muted">
              {project.built.map((item) => (
                <li key={item} className="py-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-medium">What I would improve</h4>
            <p className="mt-3 text-muted">
              <TextOrTodo value={project.improve} />
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}
