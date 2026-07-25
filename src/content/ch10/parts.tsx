/**
 * Small typographic helpers for Chapter 10.
 *
 * The book heads some proofs with a phrase that is not of the form
 * "Proof of X" -- "Proof 1: Direct calculation.", "Proof by Cartesian diagram."
 * -- so those get their own lead-in rather than being forced through the
 * `of` prop of the shared <Proof>.
 */
import type { ReactNode } from 'react'

export function NamedProof({ lead, children }: { lead: string; children: ReactNode }) {
  return (
    <div className="my-3 border-l border-stone-200 pl-4">
      <p className="mb-1 italic text-stone-600">{lead}</p>
      <div className="space-y-2">{children}</div>
      <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
    </div>
  )
}

/** A displayed equation tag placed to the right of a hand-set diagram. */
export function TaggedDisplay({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <div className="my-3 flex items-center gap-3">
      <div className="min-w-0 flex-1">{children}</div>
      <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">({tag})</div>
    </div>
  )
}
