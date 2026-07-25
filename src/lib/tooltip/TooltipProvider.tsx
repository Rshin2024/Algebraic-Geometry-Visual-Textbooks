/**
 * Nested tooltip chains, in the style of a Paradox grand-strategy game.
 *
 * The whole interaction contract lives here:
 *   1.x  hover intent, placement biased off the anchor
 *   2.x  pass-through until locked, dwell-to-lock with a progress affordance,
 *        safe corridor for diagonal travel
 *   3.x  links inside a locked tooltip spawn children, depth cap, circular refs
 *   4.x  grace timer, ancestor pruning, Esc teardown
 */
import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type ReactNode,
} from 'react'
import {
  CORRIDOR_MS, GRACE_MS, LOCK_MS, MAX_OPEN, type Box, type Pt,
  contains, corridor, inTriangle, rectToBox,
} from './geometry'

export type TipNode = {
  id: string
  conceptId: string
  parentId: string | null
  depth: number
  anchor: Box
  cursor: Pt
  openedAt: number
  locked: boolean
  hidden: boolean
}

type OpenArgs = { conceptId: string; parentId: string | null; anchor: Box; cursor: Pt }

/**
 * Actions are split from state on purpose. A chapter page holds thousands of
 * `<C>` links; if they subscribed to the chain they would all re-render on every
 * animation frame of the dwell-to-lock progress bar. This object never changes
 * identity, so links subscribe to nothing that moves.
 */
type TooltipActions = {
  open: (a: OpenArgs) => void
  closeAll: () => void
  reportRect: (id: string, box: Box | null) => void
  setLocked: (id: string) => void
  /** 3.2.2 -- a concept already present in the current chain must not respawn. */
  chainHas: (conceptId: string) => boolean
}

type TooltipState = { nodes: TipNode[]; lockProgress: Record<string, number> }

const Actions = createContext<TooltipActions | null>(null)
const State = createContext<TooltipState>({ nodes: [], lockProgress: {} })

/** Identifies which tooltip card a concept link is rendered inside (null = body text). */
export const TipLevel = createContext<{ nodeId: string | null }>({ nodeId: null })

export function useTooltipApi() {
  const api = useContext(Actions)
  if (!api) throw new Error('useTooltipApi must be used inside <TooltipProvider>')
  return api
}

export function useTooltipState() {
  return useContext(State)
}

let seq = 0

export function TooltipProvider({ children }: { children: ReactNode }) {
  const [nodes, setNodes] = useState<TipNode[]>([])
  const [lockProgress, setLockProgress] = useState<Record<string, number>>({})

  const nodesRef = useRef<TipNode[]>([])
  nodesRef.current = nodes
  const rects = useRef<Map<string, Box>>(new Map())
  const pointer = useRef<Pt>({ x: 0, y: 0 })
  const graceTimer = useRef<number | null>(null)
  const corridorRef = useRef<{ from: Pt; targetId: string; until: number } | null>(null)

  const clearGrace = () => {
    if (graceTimer.current != null) { clearTimeout(graceTimer.current); graceTimer.current = null }
  }

  const closeAll = useCallback(() => {
    clearGrace()
    corridorRef.current = null
    rects.current.clear()
    setNodes([])
    setLockProgress({})
  }, [])

  /** 4.2 -- prune to a depth, keeping ancestors intact. */
  const keepDepth = useCallback((depth: number) => {
    setNodes((prev) => {
      if (prev.length <= depth + 1) return prev
      const kept = prev.filter((n) => n.depth <= depth)
      for (const n of prev) if (n.depth > depth) rects.current.delete(n.id)
      return kept
    })
  }, [])

  const open = useCallback((a: OpenArgs) => {
    clearGrace()
    setNodes((prev) => {
      const parent = a.parentId ? prev.find((n) => n.id === a.parentId) : null
      if (a.parentId && !parent) return prev            // parent already gone
      const depth = parent ? parent.depth + 1 : 0
      // Replacing a sibling at the same depth tears down everything below it.
      const base = prev.filter((n) => n.depth < depth)
      if (base.some((n) => n.conceptId === a.conceptId)) return prev  // circular; ignore
      const node: TipNode = {
        id: `tip-${++seq}`,
        conceptId: a.conceptId,
        parentId: a.parentId,
        depth,
        anchor: a.anchor,
        cursor: a.cursor,
        openedAt: performance.now(),
        locked: false,
        hidden: false,
      }
      const next = [...base, node]
      // 3.2.1 -- soft cap: collapse the oldest ancestor past the chain root.
      const visible = next.filter((n) => !n.hidden)
      if (visible.length > MAX_OPEN) {
        const victim = visible.find((n) => n.depth > 0)
        if (victim) {
          return next.map((n) => (n.id === victim.id ? { ...n, hidden: true } : n))
        }
      }
      return next
    })
    // A freshly spawned child gets a corridor from the cursor toward where it lands.
    corridorRef.current = { from: a.cursor, targetId: '', until: performance.now() + CORRIDOR_MS }
  }, [])

  const reportRect = useCallback((id: string, box: Box | null) => {
    if (box) rects.current.set(id, box)
    else rects.current.delete(id)
  }, [])

  const setLocked = useCallback((id: string) => {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, locked: true } : n)))
  }, [])

  const chainHas = useCallback(
    (conceptId: string) => nodesRef.current.some((n) => n.conceptId === conceptId),
    [],
  )

  // ---- pointer tracking: dismissal, pruning, corridor, dwell-to-lock ----------
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY }
      const chain = nodesRef.current
      if (!chain.length) return

      const now = performance.now()
      let deepestHit = -1
      for (const n of chain) {
        if (n.hidden) continue
        const r = rects.current.get(n.id)
        if ((r && contains(r, pointer.current, 4)) || contains(n.anchor, pointer.current, 6)) {
          deepestHit = Math.max(deepestHit, n.depth)
        }
      }

      // 2.2.3 -- inside the safe corridor, treat travel as "still on the chain".
      if (deepestHit < 0) {
        const c = corridorRef.current
        const deepest = chain[chain.length - 1]
        const targetRect = deepest && rects.current.get(deepest.id)
        if (c && now < c.until && targetRect) {
          const [a, b, d] = corridor(c.from, targetRect)
          if (inTriangle(pointer.current, a, b, d)) deepestHit = deepest.depth
        }
      } else {
        corridorRef.current = null
      }

      const maxDepth = Math.max(...chain.map((n) => n.depth))
      if (deepestHit === maxDepth) { clearGrace(); return }

      // 4.1 / 4.2 -- grace before tearing down or pruning.
      if (graceTimer.current == null) {
        const target = deepestHit
        graceTimer.current = window.setTimeout(() => {
          graceTimer.current = null
          if (target < 0) closeAll()
          else keepDepth(target)
        }, GRACE_MS)
      }
    }

    // 4.3.1 -- Esc closes the chain and nothing else.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !nodesRef.current.length) return
      e.preventDefault()
      e.stopPropagation()
      closeAll()
    }

    const onScroll = () => { if (nodesRef.current.length) closeAll() }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('scroll', onScroll, true)
    }
  }, [closeAll, keepDepth])

  // ---- 2.2.2 dwell-to-lock, with a progress affordance ----------------------
  useEffect(() => {
    const pending = nodes.filter((n) => !n.locked && !n.hidden)
    if (!pending.length) return
    let raf = 0
    const tick = () => {
      const now = performance.now()
      const next: Record<string, number> = {}
      let anyLocked = false
      for (const n of pending) {
        const r = rects.current.get(n.id)
        const onChain =
          contains(n.anchor, pointer.current, 6) || (r != null && contains(r, pointer.current, 4))
        // Entering the card itself is an unambiguous intent to interact.
        if (r && contains(r, pointer.current, 0)) { setLocked(n.id); anyLocked = true; continue }
        const p = onChain ? Math.min(1, (now - n.openedAt) / LOCK_MS) : 0
        if (p >= 1) { setLocked(n.id); anyLocked = true; continue }
        next[n.id] = p
      }
      setLockProgress((prev) => ({ ...prev, ...next }))
      if (!anyLocked) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [nodes, setLocked])

  const actions = useMemo<TooltipActions>(
    () => ({ open, closeAll, reportRect, setLocked, chainHas }),
    [open, closeAll, reportRect, setLocked, chainHas],
  )
  const state = useMemo<TooltipState>(() => ({ nodes, lockProgress }), [nodes, lockProgress])

  return (
    <Actions.Provider value={actions}>
      <State.Provider value={state}>{children}</State.Provider>
    </Actions.Provider>
  )
}

export { rectToBox }
export type { Box, Pt }
