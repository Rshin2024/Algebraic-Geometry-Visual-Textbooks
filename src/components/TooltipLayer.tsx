/**
 * Renders the open tooltip chain into a portal above the page.
 *
 * A card is `pointer-events: none` until it locks (2.1/2.2); once locked the
 * border and pin change so the reader knows clicks will land on the card
 * rather than the text behind it (2.3).
 */
import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { TipLevel, useTooltipApi, useTooltipState, type TipNode } from '@/lib/tooltip/TooltipProvider'
import { place, rectToBox, type Box } from '@/lib/tooltip/geometry'
import { getConcept } from '@/lib/concepts'
import { C } from './C'

const CARD_W = 420

export function TooltipLayer() {
  const { nodes } = useTooltipState()
  const visible = nodes.filter((n) => !n.hidden)
  if (!visible.length) return null
  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {visible.map((n) => (
        <Card key={n.id} node={n} />
      ))}
    </div>,
    document.body,
  )
}

function Card({ node }: { node: TipNode }) {
  const api = useTooltipApi()
  const { nodes, lockProgress } = useTooltipState()
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ left: number; top: number; maxWidth: number } | null>(null)
  const entry = getConcept(node.conceptId)
  const progress = node.locked ? 1 : (lockProgress[node.id] ?? 0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const parentNode = node.parentId ? nodes.find((x) => x.id === node.parentId) : null
    const parentBox: Box | null = parentNode
      ? (document.getElementById(`tipcard-${parentNode.id}`)?.getBoundingClientRect() ?? null)
      : null
    const size = { w: CARD_W, h: el.offsetHeight || 220 }
    const p = place(
      node.anchor,
      node.cursor,
      size,
      { w: window.innerWidth, h: window.innerHeight },
      parentBox && rectToBox(parentBox),
    )
    setPos({ left: p.left, top: p.top, maxWidth: p.maxWidth })
    api.reportRect(node.id, rectToBox(el.getBoundingClientRect()))
  }, [node.id, node.anchor, node.cursor, node.parentId, nodes.length])

  // Keep the measured rect fresh for hit-testing after content settles.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !pos) return
    const ro = new ResizeObserver(() => api.reportRect(node.id, rectToBox(el.getBoundingClientRect())))
    ro.observe(el)
    api.reportRect(node.id, rectToBox(el.getBoundingClientRect()))
    return () => { ro.disconnect(); api.reportRect(node.id, null) }
  }, [pos, node.id])

  return (
    <div
      id={`tipcard-${node.id}`}
      ref={ref}
      style={{
        left: pos?.left ?? node.cursor.x + 14,
        top: pos?.top ?? node.cursor.y + 18,
        width: CARD_W,
        maxWidth: pos?.maxWidth ?? CARD_W,
        visibility: pos ? 'visible' : 'hidden',
        pointerEvents: node.locked ? 'auto' : 'none',
      }}
      className={[
        'absolute overflow-hidden rounded-lg bg-white/98 shadow-xl backdrop-blur-sm',
        'text-[13.5px] leading-[1.55] text-stone-800',
        node.locked
          ? 'border-2 border-teal-600 shadow-teal-900/20'
          : 'border border-stone-300 shadow-stone-900/15',
      ].join(' ')}
    >
      {/* 2.2.2 -- progress affordance so locking is predictable, not surprising */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] bg-teal-500 transition-[width] duration-75"
        style={{ width: `${progress * 100}%`, opacity: node.locked ? 0 : 1 }}
      />

      <div className="flex items-baseline gap-2 border-b border-stone-200 bg-stone-50 px-3 py-2">
        <span className="font-serif text-[15px] font-semibold text-stone-900">
          {entry?.term ?? node.conceptId}
        </span>
        <span className="ml-auto shrink-0 font-mono text-[10px] tracking-wide text-stone-400">
          L{node.depth}
        </span>
        {/* 2.3 -- pin state tells the reader clicks now hit the card */}
        <span
          aria-hidden
          className={node.locked ? 'text-teal-600' : 'text-stone-300'}
          title={node.locked ? 'Interactive' : 'Hold still to interact'}
        >
          ●
        </span>
      </div>

      <div className="max-h-[62vh] overflow-y-auto px-3 py-2.5">
        {entry ? (
          <TipLevel.Provider value={{ nodeId: node.id }}>
            <p className="mb-2 font-medium text-stone-900">{entry.short}</p>
            <div className="concept-body space-y-2">{entry.body}</div>
            {entry.seeAlso?.length ? (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-stone-200 pt-2">
                <span className="text-[10px] uppercase tracking-wide text-stone-400">See also</span>
                {entry.seeAlso.map((s) => (
                  <span key={s} className="rounded bg-stone-100 px-1.5 py-0.5 text-[11px]">
                    <C id={s}>{getConcept(s)?.term ?? s}</C>
                  </span>
                ))}
              </div>
            ) : null}
          </TipLevel.Provider>
        ) : (
          <p className="text-rose-700">
            No entry yet for <code className="font-mono text-[12px]">{node.conceptId}</code>.
          </p>
        )}
      </div>
    </div>
  )
}
