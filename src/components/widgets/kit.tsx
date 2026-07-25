/**
 * Widget kit -- shared primitives so every interactive figure in the book looks
 * and behaves like part of one system.
 *
 * The SVG plotting pieces share a coordinate frame via context, so a widget can
 * say `<Curve f={x => x*x} />` in *maths* coordinates and never touch pixels.
 */
import {
  createContext, useContext, useEffect, useId, useMemo, useRef, useState,
  type ReactNode,
} from 'react'

/* ------------------------------------------------------------------ chrome -- */

export function WidgetFrame({
  title, caption, onReset, children, dense,
}: {
  title?: string
  caption?: ReactNode
  onReset?: () => void
  dense?: boolean
  children: ReactNode
}) {
  return (
    <div className="my-3 rounded-md border border-violet-200 bg-violet-50/40">
      {(title || onReset) && (
        <div className="flex items-center gap-2 border-b border-violet-200/70 px-3 py-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-violet-800">
            {title}
          </span>
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="ml-auto rounded border border-violet-300 bg-white px-2 py-0.5 text-[11px] text-violet-800 hover:bg-violet-100"
            >
              Reset
            </button>
          )}
        </div>
      )}
      <div className={dense ? 'p-2' : 'p-3'}>{children}</div>
      {caption && <div className="border-t border-violet-200/70 px-3 py-2 text-[12.5px] text-stone-600">{caption}</div>}
    </div>
  )
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-x-4 gap-y-2">{children}</div>
}

export function Readout({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 rounded bg-white px-2 py-0.5 text-[12px] ring-1 ring-stone-200">
      <span className="text-stone-500">{label}</span>
      <span className="font-mono font-medium text-stone-900">{value}</span>
    </span>
  )
}

/* ------------------------------------------------------------- controls ---- */

export function Slider({
  label, value, onChange, min, max, step = 1, format,
}: {
  label: ReactNode
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  step?: number
  format?: (v: number) => string
}) {
  const id = useId()
  return (
    <label htmlFor={id} className="inline-flex min-w-[210px] flex-1 items-center gap-2 text-[12.5px]">
      <span className="shrink-0 text-stone-700">{label}</span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 flex-1 cursor-pointer accent-violet-600"
      />
      <span className="w-12 shrink-0 text-right font-mono text-[12px] text-stone-900">
        {format ? format(value) : value}
      </span>
    </label>
  )
}

export function Toggle({ label, value, onChange }: {
  label: ReactNode; value: boolean; onChange: (v: boolean) => void
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] text-stone-700">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="h-3.5 w-3.5 cursor-pointer accent-violet-600"
      />
      {label}
    </label>
  )
}

export function Choice<T extends string>({
  label, value, onChange, options,
}: {
  label?: ReactNode
  value: T
  onChange: (v: T) => void
  options: readonly { value: T; label: ReactNode }[]
}) {
  return (
    <span className="inline-flex items-center gap-2 text-[12.5px]">
      {label && <span className="text-stone-700">{label}</span>}
      <span className="inline-flex overflow-hidden rounded border border-stone-300">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`px-2 py-0.5 ${
              o.value === value ? 'bg-violet-600 text-white' : 'bg-white text-stone-700 hover:bg-stone-100'
            }`}
          >
            {o.label}
          </button>
        ))}
      </span>
    </span>
  )
}

export function Stepper({ label, value, onChange, min = 0, max = 99 }: {
  label: ReactNode; value: number; onChange: (v: number) => void; min?: number; max?: number
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px] text-stone-700">
      {label}
      <span className="inline-flex overflow-hidden rounded border border-stone-300 bg-white">
        <button type="button" className="px-2 hover:bg-stone-100" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <span className="w-8 text-center font-mono">{value}</span>
        <button type="button" className="px-2 hover:bg-stone-100" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </span>
    </span>
  )
}

/** A play/pause driven clock, in seconds since start. */
export function useTicker(running: boolean, speed = 1) {
  const [t, setT] = useState(0)
  const raf = useRef(0)
  const last = useRef<number | null>(null)
  useEffect(() => {
    if (!running) { last.current = null; return }
    const step = (now: number) => {
      if (last.current != null) setT((v) => v + ((now - last.current!) / 1000) * speed)
      last.current = now
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [running, speed])
  return [t, setT] as const
}

export function PlayPause({ running, onChange }: { running: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!running)}
      className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[12px] text-stone-700 hover:bg-stone-100"
    >
      {running ? '❚❚ Pause' : '▶ Play'}
    </button>
  )
}

/* ------------------------------------------------------------- plotting ---- */

type Frame = {
  sx: (x: number) => number
  sy: (y: number) => number
  w: number
  h: number
  pad: number
  xd: [number, number]
  yd: [number, number]
}
const FrameCtx = createContext<Frame | null>(null)
export const useFrame = () => {
  const f = useContext(FrameCtx)
  if (!f) throw new Error('plot children must live inside <Plot>')
  return f
}

export function Plot({
  xDomain = [-3, 3], yDomain = [-3, 3], width = 460, height = 300, pad = 26, children, className = '',
}: {
  xDomain?: [number, number]
  yDomain?: [number, number]
  width?: number
  height?: number
  pad?: number
  className?: string
  children: ReactNode
}) {
  const frame = useMemo<Frame>(() => {
    const [x0, x1] = xDomain, [y0, y1] = yDomain
    return {
      sx: (x) => pad + ((x - x0) / (x1 - x0)) * (width - 2 * pad),
      sy: (y) => height - pad - ((y - y0) / (y1 - y0)) * (height - 2 * pad),
      w: width, h: height, pad, xd: xDomain, yd: yDomain,
    }
  }, [xDomain[0], xDomain[1], yDomain[0], yDomain[1], width, height, pad])

  return (
    <FrameCtx.Provider value={frame}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`mx-auto block h-auto w-full max-w-full ${className}`}
        style={{ maxWidth: width }}
        role="img"
      >
        {children}
      </svg>
    </FrameCtx.Provider>
  )
}

export function Axes({ xLabel, yLabel, ticks = true, grid = false }: {
  xLabel?: string; yLabel?: string; ticks?: boolean; grid?: boolean
}) {
  const f = useFrame()
  const [x0, x1] = f.xd, [y0, y1] = f.yd
  const xs: number[] = [], ys: number[] = []
  for (let i = Math.ceil(x0); i <= Math.floor(x1); i++) xs.push(i)
  for (let i = Math.ceil(y0); i <= Math.floor(y1); i++) ys.push(i)
  const ax = f.sy(Math.max(y0, Math.min(y1, 0)))
  const ay = f.sx(Math.max(x0, Math.min(x1, 0)))
  return (
    <g>
      {grid && (
        <g stroke="#e7e5e4" strokeWidth={1}>
          {xs.map((x) => <line key={`gx${x}`} x1={f.sx(x)} y1={f.pad} x2={f.sx(x)} y2={f.h - f.pad} />)}
          {ys.map((y) => <line key={`gy${y}`} x1={f.pad} y1={f.sy(y)} x2={f.w - f.pad} y2={f.sy(y)} />)}
        </g>
      )}
      <g stroke="#78716c" strokeWidth={1.2}>
        <line x1={f.pad} y1={ax} x2={f.w - f.pad} y2={ax} />
        <line x1={ay} y1={f.pad} x2={ay} y2={f.h - f.pad} />
      </g>
      {ticks && (
        <g fill="#a8a29e" fontSize={9} textAnchor="middle">
          {xs.filter((x) => x !== 0).map((x) => <text key={`tx${x}`} x={f.sx(x)} y={ax + 11}>{x}</text>)}
          {ys.filter((y) => y !== 0).map((y) => <text key={`ty${y}`} x={ay - 7} y={f.sy(y) + 3} textAnchor="end">{y}</text>)}
        </g>
      )}
      {xLabel && <text x={f.w - f.pad} y={ax - 6} fontSize={11} textAnchor="end" fill="#57534e">{xLabel}</text>}
      {yLabel && <text x={ay + 6} y={f.pad + 4} fontSize={11} fill="#57534e">{yLabel}</text>}
    </g>
  )
}

/** Plot `y = f(x)` over the visible domain, breaking the path at singularities. */
export function Curve({ f: fn, samples = 400, stroke = '#7c3aed', width = 2, dash }: {
  f: (x: number) => number; samples?: number; stroke?: string; width?: number; dash?: string
}) {
  const fr = useFrame()
  const [x0, x1] = fr.xd, [y0, y1] = fr.yd
  const segs: string[] = []
  let cur: string[] = []
  for (let i = 0; i <= samples; i++) {
    const x = x0 + ((x1 - x0) * i) / samples
    const y = fn(x)
    if (!Number.isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) {
      if (cur.length > 1) segs.push(cur.join(' '))
      cur = []
      continue
    }
    cur.push(`${cur.length ? 'L' : 'M'}${fr.sx(x).toFixed(2)},${fr.sy(y).toFixed(2)}`)
  }
  if (cur.length > 1) segs.push(cur.join(' '))
  return <>{segs.map((d, i) => (
    <path key={i} d={d} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
  ))}</>
}

/** Plot a parametric curve `t ↦ (x(t), y(t))`. */
export function ParamCurve({ x, y, t0 = 0, t1 = 1, samples = 400, stroke = '#7c3aed', width = 2, dash, closed }: {
  x: (t: number) => number; y: (t: number) => number
  t0?: number; t1?: number; samples?: number; stroke?: string; width?: number; dash?: string; closed?: boolean
}) {
  const fr = useFrame()
  const pts: string[] = []
  for (let i = 0; i <= samples; i++) {
    const t = t0 + ((t1 - t0) * i) / samples
    const px = x(t), py = y(t)
    if (!Number.isFinite(px) || !Number.isFinite(py)) continue
    pts.push(`${pts.length ? 'L' : 'M'}${fr.sx(px).toFixed(2)},${fr.sy(py).toFixed(2)}`)
  }
  return <path d={pts.join(' ') + (closed ? ' Z' : '')} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} />
}

export function Dot({ x, y, r = 4, fill = '#1c1917', label, labelDx = 7, labelDy = -7, hollow }: {
  x: number; y: number; r?: number; fill?: string; label?: ReactNode; labelDx?: number; labelDy?: number; hollow?: boolean
}) {
  const f = useFrame()
  return (
    <g>
      <circle cx={f.sx(x)} cy={f.sy(y)} r={r} fill={hollow ? '#fff' : fill} stroke={fill} strokeWidth={hollow ? 1.6 : 0} />
      {label != null && (
        <text x={f.sx(x) + labelDx} y={f.sy(y) + labelDy} fontSize={11} fill="#292524">{label}</text>
      )}
    </g>
  )
}

export function Seg({ from, to, stroke = '#1c1917', width = 1.5, dash, arrow }: {
  from: [number, number]; to: [number, number]; stroke?: string; width?: number; dash?: string; arrow?: boolean
}) {
  const f = useFrame()
  const mid = useId().replace(/[:]/g, '')
  return (
    <g>
      {arrow && (
        <defs>
          <marker id={`a${mid}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill={stroke} />
          </marker>
        </defs>
      )}
      <line
        x1={f.sx(from[0])} y1={f.sy(from[1])} x2={f.sx(to[0])} y2={f.sy(to[1])}
        stroke={stroke} strokeWidth={width} strokeDasharray={dash}
        markerEnd={arrow ? `url(#a${mid})` : undefined}
      />
    </g>
  )
}

export function Note({ x, y, children, anchor = 'start', fill = '#57534e', size = 11 }: {
  x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; fill?: string; size?: number
}) {
  const f = useFrame()
  return <text x={f.sx(x)} y={f.sy(y)} fontSize={size} textAnchor={anchor} fill={fill}>{children}</text>
}

/** Shade the region between two functions -- handy for "fuzz"/thickening pictures. */
export function Band({ lo, hi, fill = '#a78bfa33', samples = 200 }: {
  lo: (x: number) => number; hi: (x: number) => number; fill?: string; samples?: number
}) {
  const f = useFrame()
  const [x0, x1] = f.xd
  const up: string[] = [], down: string[] = []
  for (let i = 0; i <= samples; i++) {
    const x = x0 + ((x1 - x0) * i) / samples
    up.push(`${i ? 'L' : 'M'}${f.sx(x).toFixed(2)},${f.sy(hi(x)).toFixed(2)}`)
    down.unshift(`L${f.sx(x).toFixed(2)},${f.sy(lo(x)).toFixed(2)}`)
  }
  return <path d={`${up.join(' ')} ${down.join(' ')} Z`} fill={fill} stroke="none" />
}

/* ------------------------------------------------- schematic (non-metric) -- */

/**
 * A number line with marked points -- the workhorse picture for `Spec` of a
 * one-dimensional ring (`Spec Z`, `Spec k[x]`, DVRs...).
 */
export function NumberLine({
  points, width = 460, label, generic,
}: {
  points: { at: number; label?: ReactNode; kind?: 'closed' | 'generic' | 'fuzzy' }[]
  width?: number
  label?: ReactNode
  /** Draw a trailing "generic point" arrow at the right. */
  generic?: ReactNode
}) {
  const h = 74
  const x0 = 24, x1 = width - 24
  const sx = (t: number) => x0 + t * (x1 - x0)
  return (
    <svg viewBox={`0 0 ${width} ${h}`} className="mx-auto block h-auto w-full" style={{ maxWidth: width }}>
      <line x1={x0} y1={38} x2={x1} y2={38} stroke="#44403c" strokeWidth={1.4} />
      {points.map((p, i) => (
        <g key={i}>
          {p.kind === 'fuzzy' ? (
            <circle cx={sx(p.at)} cy={38} r={7} fill="#a8a29e88" />
          ) : p.kind === 'generic' ? (
            <circle cx={sx(p.at)} cy={38} r={4} fill="#fff" stroke="#44403c" strokeWidth={1.5} />
          ) : (
            <circle cx={sx(p.at)} cy={38} r={3.4} fill="#1c1917" />
          )}
          {p.label != null && (
            <text x={sx(p.at)} y={56} fontSize={10.5} textAnchor="middle" fill="#44403c">{p.label}</text>
          )}
        </g>
      ))}
      {generic != null && <text x={x1 - 2} y={30} fontSize={10.5} textAnchor="end" fill="#57534e">{generic}</text>}
      {label != null && <text x={x0} y={16} fontSize={11} fill="#292524">{label}</text>}
    </svg>
  )
}

/**
 * A commutative-diagram grid: place nodes on integer (col, row) and draw
 * labelled arrows between them.  Enough for the square/triangle diagrams that
 * fill the book without pulling in a TikZ-scale dependency.
 */
export function Diagram({
  nodes, arrows, cell = [120, 74], pad = 30,
}: {
  nodes: { at: [number, number]; label: ReactNode; id: string }[]
  arrows: { from: string; to: string; label?: ReactNode; dash?: boolean; bend?: number }[]
  cell?: [number, number]
  pad?: number
}) {
  const uid = useId().replace(/[:]/g, '')
  const cols = Math.max(...nodes.map((n) => n.at[0])) + 1
  const rows = Math.max(...nodes.map((n) => n.at[1])) + 1
  const W = pad * 2 + (cols - 1) * cell[0] + 60
  const H = pad * 2 + (rows - 1) * cell[1] + 30
  const px = (c: number) => pad + 30 + c * cell[0]
  const py = (r: number) => pad + 12 + r * cell[1]
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
      <defs>
        <marker id={`da${uid}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#44403c" />
        </marker>
      </defs>
      {arrows.map((a, i) => {
        const f = byId[a.from], t = byId[a.to]
        if (!f || !t) return null
        const x1 = px(f.at[0]), y1 = py(f.at[1]), x2 = px(t.at[0]), y2 = py(t.at[1])
        const dx = x2 - x1, dy = y2 - y1
        const len = Math.hypot(dx, dy) || 1
        const inset = 17
        const ax1 = x1 + (dx / len) * inset, ay1 = y1 + (dy / len) * inset
        const ax2 = x2 - (dx / len) * inset, ay2 = y2 - (dy / len) * inset
        const mx = (ax1 + ax2) / 2 + (a.bend ?? 0)
        const my = (ay1 + ay2) / 2 - 6
        return (
          <g key={i}>
            <line
              x1={ax1} y1={ay1} x2={ax2} y2={ay2}
              stroke="#44403c" strokeWidth={1.2}
              strokeDasharray={a.dash ? '4 3' : undefined}
              markerEnd={`url(#da${uid})`}
            />
            {a.label != null && (
              <text x={mx} y={my} fontSize={10.5} textAnchor="middle" fill="#57534e">{a.label}</text>
            )}
          </g>
        )
      })}
      {nodes.map((n) => (
        <text
          key={n.id}
          x={px(n.at[0])} y={py(n.at[1]) + 5}
          fontSize={14} textAnchor="middle" fill="#1c1917"
          fontFamily="ui-serif, Georgia, serif"
        >
          {n.label}
        </text>
      ))}
    </svg>
  )
}
