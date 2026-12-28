import type { SiteLink } from '../content'
import { Todo } from './Todo'

const styles = {
  primary:
    'inline-flex min-h-12 items-center rounded-card bg-accent px-6 font-medium text-bg transition-colors hover:bg-text',
  secondary:
    'inline-flex min-h-12 items-center rounded-card border border-accent-2 px-6 font-medium transition-colors hover:bg-surface-2',
  text: 'inline-flex min-h-8 items-center text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-text',
}

// One place decides how links look, and swaps in a TODO label when there is no URL.
export function LinkOrTodo({ link, look = 'text' }: { link: SiteLink; look?: keyof typeof styles }) {
  if ('href' in link) {
    return (
      <a href={link.href} className={styles[look]}>
        {link.label}
      </a>
    )
  }
  if (look === 'text') return <Todo>{link.todo}</Todo>
  return (
    <span className="inline-flex min-h-12 items-center rounded-card border border-dashed border-line px-6">
      <Todo>{link.todo}</Todo>
    </span>
  )
}
