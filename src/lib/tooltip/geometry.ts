export type Pt = { x: number; y: number }
export type Box = { left: number; top: number; right: number; bottom: number }

export const GRACE_MS = 260        // 4.1 -- teardown grace after leaving the chain
export const HOVER_MS = 300        // 1.1.1 -- hover intent before spawning
export const LOCK_MS = 550         // 2.2.2 -- dwell before the tooltip becomes interactive
export const CORRIDOR_MS = 500     // 2.2.3 -- lifetime of the safe corridor
export const MAX_OPEN = 5          // 3.2.1 -- soft cap on simultaneous open levels
export const GAP = 12              // px between a tooltip and its anchor

export function rectToBox(r: DOMRect | Box): Box {
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom }
}

export function inflate(b: Box, pad: number): Box {
  return { left: b.left - pad, top: b.top - pad, right: b.right + pad, bottom: b.bottom + pad }
}

export function contains(b: Box, p: Pt, pad = 0): boolean {
  return p.x >= b.left - pad && p.x <= b.right + pad && p.y >= b.top - pad && p.y <= b.bottom + pad
}

function sign(p: Pt, a: Pt, b: Pt) {
  return (p.x - b.x) * (a.y - b.y) - (a.x - b.x) * (p.y - b.y)
}

/** Standard barycentric-sign point-in-triangle test. */
export function inTriangle(p: Pt, a: Pt, b: Pt, c: Pt): boolean {
  const d1 = sign(p, a, b), d2 = sign(p, b, c), d3 = sign(p, c, a)
  const neg = d1 < 0 || d2 < 0 || d3 < 0
  const pos = d1 > 0 || d2 > 0 || d3 > 0
  return !(neg && pos)
}

/**
 * 2.2.3 -- the "safe corridor".
 *
 * Returns the triangle spanning from the cursor to the two corners of the target
 * tooltip's leading edge, so that travelling diagonally toward the tooltip never
 * looks like "the cursor left the source".  This is the single most common
 * failure in naive nested-tooltip implementations.
 */
export function corridor(cursor: Pt, target: Box): [Pt, Pt, Pt] {
  const dxRight = target.left - cursor.x
  const dxLeft = cursor.x - target.right
  const dyDown = target.top - cursor.y
  const dyUp = cursor.y - target.bottom
  const best = Math.max(dxRight, dxLeft, dyDown, dyUp)

  if (best === dxRight) {
    return [cursor, { x: target.left, y: target.top }, { x: target.left, y: target.bottom }]
  }
  if (best === dxLeft) {
    return [cursor, { x: target.right, y: target.top }, { x: target.right, y: target.bottom }]
  }
  if (best === dyDown) {
    return [cursor, { x: target.left, y: target.top }, { x: target.right, y: target.top }]
  }
  return [cursor, { x: target.left, y: target.bottom }, { x: target.right, y: target.bottom }]
}

export type Placement = { left: number; top: number; maxWidth: number; side: 'right' | 'left' | 'below' | 'above' }

/**
 * 1.2.1 / 3.1.2 -- place a tooltip so it never occludes what it describes.
 *
 * Root tooltips sit beside the cursor but pushed off the anchor line; children
 * sit adjacent to their parent card so the parent's link text stays readable.
 */
export function place(
  anchor: Box,
  cursor: Pt,
  size: { w: number; h: number },
  viewport: { w: number; h: number },
  parent: Box | null,
): Placement {
  const M = 10
  const w = Math.min(size.w, viewport.w - 2 * M)

  if (parent) {
    // Child: prefer the side of the parent with more room.
    const roomRight = viewport.w - parent.right - GAP
    const roomLeft = parent.left - GAP
    const side: 'right' | 'left' = roomRight >= w || roomRight >= roomLeft ? 'right' : 'left'
    const left = side === 'right' ? parent.right + GAP : parent.left - GAP - w
    // Align near the link that spawned it, nudged up so the link stays visible.
    const top = anchor.top - 14
    return {
      left: clamp(left, M, viewport.w - w - M),
      top: clamp(top, M, Math.max(M, viewport.h - size.h - M)),
      maxWidth: w,
      side,
    }
  }

  // Root: bias away from the anchor -- below it if there is room, otherwise above.
  const roomBelow = viewport.h - anchor.bottom - GAP
  const below = roomBelow >= size.h || roomBelow >= anchor.top - GAP
  const top = below ? anchor.bottom + GAP : anchor.top - GAP - size.h
  const left = cursor.x - Math.min(60, w * 0.25)
  return {
    left: clamp(left, M, viewport.w - w - M),
    top: clamp(top, M, Math.max(M, viewport.h - size.h - M)),
    maxWidth: w,
    side: below ? 'below' : 'above',
  }
}

export function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}
