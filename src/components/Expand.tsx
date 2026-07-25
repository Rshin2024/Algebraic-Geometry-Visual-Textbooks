/**
 * "Expanded reading" -- the second sanctioned departure from the verbatim text.
 *
 * Collapsed by default so the happy path down the page stays exactly the book;
 * open it and you get the extra explanation and (usually) an interactive widget.
 */
import { useId, useState, type ReactNode } from 'react'

export function Expand({
  title,
  kind = 'reading',
  children,
  defaultOpen = false,
}: {
  title: string
  kind?: 'reading' | 'widget' | 'why' | 'worked'
  children: ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()

  const badge = {
    reading: { label: 'Expanded reading', cls: 'bg-teal-100 text-teal-800' },
    widget: { label: 'Interactive', cls: 'bg-violet-100 text-violet-800' },
    why: { label: 'Why this matters', cls: 'bg-amber-100 text-amber-800' },
    worked: { label: 'Worked example', cls: 'bg-emerald-100 text-emerald-800' },
  }[kind]

  return (
    <div className="my-4 overflow-hidden rounded-md border border-stone-200 bg-stone-50/70">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-stone-100"
      >
        <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${badge.cls}`}>
          {badge.label}
        </span>
        <span className="flex-1 text-[14px] font-medium text-stone-800">{title}</span>
        <span className={`shrink-0 text-stone-400 transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden>
          ▶
        </span>
      </button>
      {open && (
        <div id={id} className="space-y-3 border-t border-stone-200 bg-white px-4 py-3 text-[15px]">
          {children}
        </div>
      )}
    </div>
  )
}
