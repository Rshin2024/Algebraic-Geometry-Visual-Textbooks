/**
 * A couple of the numbered environments in Chapter 19 carry labels the shared
 * `EnvKind` list does not have -- "Claim" (19.3.2, 19.7.1) and "Poncelet's
 * Porism" (19.10.8).  Rather than relabel them as Theorems, this local helper
 * reproduces the look of `<Env>` with the book's own word.
 */
import type { ReactNode } from 'react'

export function NamedEnv({
  num, label, star, children,
}: {
  num: string
  label: string
  star?: 0 | 1 | 2
  children: ReactNode
}) {
  return (
    <div id={`n${num}`} className="my-4 scroll-mt-24 rounded-r border-l-4 border-l-amber-500 bg-amber-50/50 py-2.5 pl-4 pr-3">
      <p className="mb-1 text-[15px]">
        {star ? <span className="mr-1 text-amber-600">{'⋆'.repeat(star)}</span> : null}
        <span className="font-semibold text-stone-900">{num}. </span>
        <span className="font-semibold uppercase tracking-wide text-stone-700 [font-variant:small-caps] text-[13px]">
          {label}
        </span>
        <span className="text-stone-700">.</span>
      </p>
      <div className="space-y-2">{children}</div>
    </div>
  )
}
