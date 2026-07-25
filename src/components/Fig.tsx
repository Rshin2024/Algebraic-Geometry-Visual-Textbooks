/**
 * The book's own figures, reproduced exactly as printed (cropped straight out of
 * the PDF at 260dpi), with the original caption text.
 */
import type { ReactNode } from 'react'
import { FIGURES } from '@/data/figures'

export function Fig({
  id,
  children,
  width,
}: {
  /** The book's figure number, e.g. "3.3". */
  id: string
  /** Optional expanded-reading content rendered directly beneath the figure. */
  children?: ReactNode
  /** Max rendered width in px (defaults to a comfortable measure). */
  width?: number
}) {
  const f = FIGURES[id]
  if (!f) {
    return (
      <p className="my-4 rounded border border-rose-300 bg-rose-50 p-2 text-rose-800">
        Missing figure {id}
      </p>
    )
  }
  return (
    <figure id={`fig${id}`} className="my-6 scroll-mt-24">
      <img
        src={`${import.meta.env.BASE_URL}${f.src}`}
        alt={`Figure ${id}. ${f.caption}`}
        loading="lazy"
        style={{ maxWidth: width ?? 620 }}
        className="mx-auto block h-auto w-full"
      />
      <figcaption className="mx-auto mt-2 max-w-[620px] text-center text-[13px] text-stone-600">
        <span className="uppercase tracking-wide [font-variant:small-caps]">Figure {id}.</span>{' '}
        {f.caption}
      </figcaption>
      {children}
    </figure>
  )
}
