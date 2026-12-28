import type { Text } from '../content'

// A visible placeholder for anything not filled in yet in content.ts.
export function Todo({ children }: { children: string }) {
  return (
    <span className="inline-flex items-baseline gap-2 font-mono text-sm text-muted">
      <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-alert" />
      TODO: {children}
    </span>
  )
}

export function TextOrTodo({ value }: { value: Text }) {
  return typeof value === 'string' ? value : <Todo>{value.todo}</Todo>
}
