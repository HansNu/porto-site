const tones = {
  plain: 'border-line text-muted',
  learning: 'border-accent-2 text-accent-2-text',
}

export function Tags({
  items,
  label,
  tone = 'plain',
}: {
  items: string[]
  label: string
  tone?: keyof typeof tones
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className={`rounded-md border px-2.5 py-1 font-mono text-[0.8125rem] ${tones[tone]}`}>
          {item}
        </li>
      ))}
    </ul>
  )
}
