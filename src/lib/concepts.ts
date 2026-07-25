import type { ReactNode } from 'react'

export type ConceptEntry = {
  /** kebab-case, globally unique, stable -- this is what `<C id="...">` refers to. */
  id: string
  /** Display name shown as the tooltip title. */
  term: string
  /** One-sentence gloss. Shown in bold at the top of the card. */
  short: string
  /** The explanation. May itself contain <C> links and widgets (nested tooltips). */
  body: ReactNode
  /** Optional related concepts, rendered as chips at the foot of the card. */
  seeAlso?: string[]
}

/**
 * Entries are auto-discovered so that parallel authoring never contends on a
 * shared index file: drop `src/concepts/entries/<anything>.tsx` exporting
 * `export const entries: ConceptEntry[] = [...]` and it is picked up.
 */
const modules = import.meta.glob<{ entries?: ConceptEntry[] }>(
  '../concepts/entries/*.tsx',
  { eager: true },
)

export const CONCEPTS: Map<string, ConceptEntry> = (() => {
  const map = new Map<string, ConceptEntry>()
  const dupes: string[] = []
  for (const [path, mod] of Object.entries(modules)) {
    for (const e of mod.entries ?? []) {
      if (map.has(e.id)) dupes.push(`${e.id} (${path})`)
      else map.set(e.id, e)
    }
  }
  if (dupes.length && import.meta.env.DEV) {
    console.warn('[concepts] duplicate ids ignored:', dupes)
  }
  return map
})()

export function getConcept(id: string): ConceptEntry | undefined {
  return CONCEPTS.get(id)
}

/** Ids referenced by `<C>` for which no entry exists yet -- drives the closure loop. */
export const missingConcepts = new Set<string>()

if (import.meta.env.DEV) {
  ;(globalThis as Record<string, unknown>).__concepts = CONCEPTS
  ;(globalThis as Record<string, unknown>).__missingConcepts = missingConcepts
}
