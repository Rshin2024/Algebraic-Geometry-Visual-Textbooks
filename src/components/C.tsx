/**
 * `<C id="scheme">scheme</C>` -- an inline concept link that spawns a tooltip.
 *
 * Used both in body text (spawns a root tooltip) and inside tooltip cards
 * (spawns a child of the card it lives in).
 */
import { useContext, useEffect, useRef, useState } from 'react'
import { TipLevel, useTooltipApi } from '@/lib/tooltip/TooltipProvider'
import { HOVER_MS, rectToBox } from '@/lib/tooltip/geometry'
import { getConcept, missingConcepts } from '@/lib/concepts'

export function C({ id, children }: { id: string; children: React.ReactNode }) {
  const api = useTooltipApi()
  const { nodeId } = useContext(TipLevel)
  const ref = useRef<HTMLButtonElement>(null)
  const timer = useRef<number | null>(null)
  const [known] = useState(() => {
    const ok = !!getConcept(id)
    if (!ok) missingConcepts.add(id)
    return ok
  })

  // 3.2.2 -- a concept already open further up the chain is shown differently
  // and refuses to respawn, instead of looping forever.
  const circular = api.chainHas(id)

  useEffect(() => () => { if (timer.current != null) clearTimeout(timer.current) }, [])

  const cancel = () => {
    if (timer.current != null) { clearTimeout(timer.current); timer.current = null }
  }

  const spawn = (cursor: { x: number; y: number }) => {
    if (circular) return
    cancel()
    // 1.1.1 -- hover intent timer before anything appears.
    timer.current = window.setTimeout(() => {
      timer.current = null
      const el = ref.current
      if (!el) return
      api.open({ conceptId: id, parentId: nodeId, anchor: rectToBox(el.getBoundingClientRect()), cursor })
    }, HOVER_MS)
  }

  const onEnter = (e: React.MouseEvent) => spawn({ x: e.clientX, y: e.clientY })

  // Keyboard users get the same chain, anchored to the link itself.
  const onFocus = () => {
    const r = ref.current?.getBoundingClientRect()
    spawn(r ? { x: r.left + r.width / 2, y: r.bottom } : { x: 0, y: 0 })
  }

  const base =
    'cursor-help rounded-[3px] px-[1px] font-medium underline decoration-dotted underline-offset-[3px] transition-colors'
  const tone = !known
    ? 'text-rose-700 decoration-rose-400 bg-rose-50 hover:bg-rose-100'
    : circular
      ? 'text-stone-500 decoration-stone-400 decoration-dashed'
      : 'text-teal-800 decoration-teal-500/70 hover:bg-teal-100/70 hover:decoration-teal-700'

  return (
    <button
      ref={ref}
      type="button"
      className={`${base} ${tone}`}
      onMouseEnter={onEnter}
      onMouseLeave={cancel}
      onFocus={onFocus}
      onBlur={cancel}
      title={circular ? 'Already open higher in this chain' : undefined}
      aria-label={circular ? `${String(children)} (already open in this chain)` : undefined}
    >
      {children}
      {circular && <span aria-hidden className="ml-[2px] align-super text-[9px]">↻</span>}
    </button>
  )
}
