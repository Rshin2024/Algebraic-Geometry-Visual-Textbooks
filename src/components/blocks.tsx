/**
 * The book's numbered environments, rendered faithfully.
 *
 * The Rising Sea numbers *everything* in a single counter stream
 * (`1.2.3. Definition.`, `3.2.E. Exercise.`), and marks optional/harder material
 * with one or two stars.  Those conventions are reproduced here rather than
 * renumbered, so cross-references in the text keep working.
 */
import type { ReactNode } from 'react'

export type EnvKind =
  | 'definition' | 'theorem' | 'proposition' | 'lemma' | 'corollary'
  | 'remark' | 'example' | 'exercise' | 'aside' | 'caution' | 'convention'
  | 'construction' | 'notation' | 'observation' | 'question' | 'conjecture'

const LABEL: Record<EnvKind, string> = {
  definition: 'Definition', theorem: 'Theorem', proposition: 'Proposition',
  lemma: 'Lemma', corollary: 'Corollary', remark: 'Remark', example: 'Example',
  exercise: 'Exercise', aside: 'Aside', caution: 'Caution', convention: 'Convention',
  construction: 'Construction', notation: 'Notation', observation: 'Observation',
  question: 'Question', conjecture: 'Conjecture',
}

const TONE: Record<EnvKind, string> = {
  definition: 'border-l-indigo-400 bg-indigo-50/40',
  theorem: 'border-l-amber-500 bg-amber-50/50',
  proposition: 'border-l-amber-400 bg-amber-50/30',
  lemma: 'border-l-amber-300 bg-amber-50/20',
  corollary: 'border-l-amber-300 bg-amber-50/20',
  remark: 'border-l-stone-300 bg-stone-50/60',
  example: 'border-l-emerald-400 bg-emerald-50/40',
  exercise: 'border-l-sky-400 bg-sky-50/40',
  aside: 'border-l-stone-300 bg-stone-50/60',
  caution: 'border-l-rose-400 bg-rose-50/50',
  convention: 'border-l-stone-300 bg-stone-50/60',
  construction: 'border-l-violet-400 bg-violet-50/40',
  notation: 'border-l-stone-300 bg-stone-50/60',
  observation: 'border-l-stone-300 bg-stone-50/60',
  question: 'border-l-sky-300 bg-sky-50/30',
  conjecture: 'border-l-amber-300 bg-amber-50/20',
}

export function Stars({ n }: { n?: 0 | 1 | 2 }) {
  if (!n) return null
  return (
    <span
      className="mr-1 text-amber-600"
      title={n === 1 ? 'Starred: harder or optional' : 'Double-starred: may be skipped on a first reading'}
    >
      {'⋆'.repeat(n)}
    </span>
  )
}

export function Env({
  kind, num, title, star, children, id,
}: {
  kind: EnvKind
  /** The book's own number, e.g. "1.3.2" or "3.2.E". */
  num?: string
  /** Optional trailing name, e.g. "(Hilbert Basis Theorem)". */
  title?: string
  star?: 0 | 1 | 2
  id?: string
  children: ReactNode
}) {
  return (
    <div
      id={id ?? (num ? `n${num}` : undefined)}
      className={`my-4 scroll-mt-24 rounded-r border-l-4 py-2.5 pl-4 pr-3 ${TONE[kind]}`}
    >
      <p className="mb-1 text-[15px]">
        <Stars n={star} />
        {num && <span className="font-semibold text-stone-900">{num}. </span>}
        <span className="font-semibold uppercase tracking-wide text-stone-700 [font-variant:small-caps] text-[13px]">
          {LABEL[kind]}
        </span>
        {title && <span className="text-stone-700"> ({title})</span>}
        <span className="text-stone-700">.</span>
      </p>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

export const Definition = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="definition" {...p} />
export const Theorem = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="theorem" {...p} />
export const Proposition = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="proposition" {...p} />
export const Lemma = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="lemma" {...p} />
export const Corollary = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="corollary" {...p} />
export const Remark = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="remark" {...p} />
export const Example = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="example" {...p} />
export const Exercise = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="exercise" {...p} />
export const Aside = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="aside" {...p} />
export const Caution = (p: Omit<Parameters<typeof Env>[0], 'kind'>) => <Env kind="caution" {...p} />

/** A proof, closed with the customary tombstone. */
export function Proof({ of, children }: { of?: string; children: ReactNode }) {
  return (
    <div className="my-3 border-l border-stone-200 pl-4">
      <p className="mb-1 italic text-stone-600">Proof{of ? ` of ${of}` : ''}.</p>
      <div className="space-y-2">{children}</div>
      <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
    </div>
  )
}

/** A numbered §-subsection heading, e.g. `1.2. Categories and functors`. */
export function Section({ num, title, children, star }: {
  num: string; title: string; star?: 0 | 1 | 2; children: ReactNode
}) {
  return (
    <section id={`s${num}`} className="scroll-mt-20 pt-8">
      <h2 className="mb-3 border-b border-stone-200 pb-1 font-serif text-[22px] font-semibold text-stone-900">
        <Stars n={star} />
        <span className="text-stone-500">{num}.</span> {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

/** An unnumbered run-in heading, used for the book's bold lead-ins. */
export function RunIn({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-stone-900">{children} </span>
}

/** A footnote marker plus its text, kept inline in the flow of the page. */
export function Footnote({ n, children }: { n: number | string; children: ReactNode }) {
  return (
    <span className="group relative">
      <sup className="cursor-help font-medium text-teal-700">{n}</sup>
      <span className="pointer-events-none absolute left-1/2 top-full z-50 hidden w-72 -translate-x-1/2 translate-y-1 rounded border border-stone-300 bg-white p-2 text-[12.5px] leading-snug shadow-lg group-hover:block">
        <sup className="mr-1 font-medium text-teal-700">{n}</sup>
        {children}
      </span>
    </span>
  )
}

/** A bibliography citation, e.g. `[Mat2, Thm. 24.3]`. */
export function Cite({ k, at }: { k: string; at?: string }) {
  return (
    <a href={`#/bibliography#${k}`} className="text-stone-700 underline decoration-stone-300 underline-offset-2">
      [{k}{at ? `, ${at}` : ''}]
    </a>
  )
}

/** An internal cross-reference, e.g. `§13.4` or `Theorem 12.2.10`. */
export function Ref({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={to.startsWith('#') ? to : `#${to}`} className="text-sky-800 underline decoration-sky-300 underline-offset-2">
      {children}
    </a>
  )
}
