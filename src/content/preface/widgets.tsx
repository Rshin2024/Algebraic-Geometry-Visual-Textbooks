/**
 * Interactive figures for the Preface.
 *
 * The Preface is discursive rather than technical, so the widgets here turn the
 * few genuinely mechanical things it describes into things you can operate: the
 * rising-sea metaphor behind the title, the three simultaneous generalizations
 * that take you from a complex variety to a scheme, the chapter dependency
 * graph of Figure 0.1, and the small pieces of commutative algebra that §0.3
 * assumes you already carry around.
 */
import { useId, useMemo, useState } from 'react'
import {
  Band,
  Choice,
  Curve,
  Diagram,
  Dot,
  M,
  NumberLine,
  Note,
  PlayPause,
  Plot,
  Axes,
  Readout,
  Row,
  Seg,
  Slider,
  Stepper,
  Toggle,
  WidgetFrame,
  useTicker,
} from '@/ui'

/* ------------------------------------------------------- §0.0.3 rising sea */

const rockProfile = (x: number) =>
  Math.max(
    0,
    1.85 * Math.exp(-1.7 * x * x) +
      0.45 * Math.exp(-11 * (x - 1.15) * (x - 1.15)) +
      0.35 * Math.exp(-14 * (x + 1.05) * (x + 1.05)) -
      0.02,
  )

export function RisingSeaWidget() {
  const [running, setRunning] = useState(false)
  const [t, setT] = useTicker(running, 1)
  const [manual, setManual] = useState(0.15)
  const [hammer, setHammer] = useState(false)
  const level = running ? Math.min(2.4, manual + t * 0.3) : manual

  const submerged = useMemo(() => {
    let below = 0
    let total = 0
    for (let i = 0; i <= 400; i++) {
      const x = -3 + (6 * i) / 400
      const h = rockProfile(x)
      total += h
      below += Math.min(h, level)
    }
    return total > 0 ? below / total : 0
  }, [level])

  return (
    <WidgetFrame
      title="The rising sea"
      onReset={() => {
        setRunning(false)
        setT(0)
        setManual(0.15)
        setHammer(false)
      }}
      caption={
        <>
          Grothendieck contrasted two ways of opening a nut. You can attack it with hammer and
          chisel — a hard, local, violent act. Or you can leave it in water: the sea rises, the
          shell softens, and after a long time a mere touch opens it. Raise the water yourself and
          watch the obstruction stop being an obstruction. The whole book is the second method:
          long stretches of apparently soft general theory, after which the hard theorem is simply
          there.
        </>
      }
    >
      <Row>
        <Slider
          label="sea level"
          value={manual}
          onChange={(v) => {
            setManual(v)
            setT(0)
          }}
          min={0}
          max={2.4}
          step={0.05}
          format={(v) => v.toFixed(2)}
        />
        <PlayPause
          running={running}
          onChange={(v) => {
            if (v) {
              setT(0)
              setRunning(true)
            } else {
              setManual(level)
              setT(0)
              setRunning(false)
            }
          }}
        />
        <Toggle label="hammer and chisel" value={hammer} onChange={setHammer} />
        <Readout label="submerged" value={`${Math.round(submerged * 100)}%`} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[0, 2.7]} height={230}>
        <Band lo={() => 0} hi={rockProfile} fill="#a8a29e" />
        <Band lo={() => 0} hi={() => level} fill="#38bdf844" />
        <Seg from={[-3, level]} to={[3, level]} stroke="#0284c7" width={1.2} />
        {hammer && (
          <>
            <Seg from={[0.1, 2.55]} to={[0.02, 1.9]} stroke="#b91c1c" width={2.4} arrow />
            <Seg from={[0, 1.75]} to={[-0.35, 0.55]} stroke="#b91c1c" width={1} dash="3 3" />
            <Seg from={[0, 1.75]} to={[0.3, 0.4]} stroke="#b91c1c" width={1} dash="3 3" />
            <Note x={0.25} y={2.45} fill="#b91c1c">
              one hard blow
            </Note>
          </>
        )}
        <Note x={-2.9} y={2.45}>
          the unyielding nut
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/* --------------------------------------------- §0.1 affine complex variety */

export function AffineVarietyWidget() {
  const [a, setA] = useState(-2)
  const [b, setB] = useState(1)
  const [cubic, setCubic] = useState(false)
  const [lattice, setLattice] = useState(false)

  const f = (x: number) => x * x * x + a * x + b
  const d = 4 * a * a * a + 27 * b * b
  const singular = Math.abs(d) < 1e-9
  const pieces = d < 0 ? 2 : 1

  const integerPoints = useMemo(() => {
    const out: [number, number][] = []
    for (let x = -3; x <= 3; x++) {
      const v = f(x)
      if (v < 0) continue
      const y = Math.sqrt(v)
      if (Math.abs(y - Math.round(y)) < 1e-9 && Math.abs(Math.round(y)) <= 3) {
        out.push([x, Math.round(y)])
        if (Math.round(y) !== 0) out.push([x, -Math.round(y)])
      }
    }
    return out
  }, [a, b])

  return (
    <WidgetFrame
      title="A curve cut out by one equation"
      onReset={() => {
        setA(-2)
        setB(1)
        setCubic(false)
        setLattice(false)
      }}
      caption={
        <>
          This is the whole of “a subset of <M>{String.raw`\C^2`}</M> cut out by some polynomial
          equations”, for the single equation <M>{String.raw`y^2 = x^3 + ax + b`}</M>. What you see
          drawn are only the <em>real</em> solutions — the complex ones need four real dimensions.
          Already the naive questions are here. Its dimension is 1. It is smooth exactly when{' '}
          <M>{String.raw`4a^3 + 27b^2 \neq 0`}</M>; slide until that readout hits zero and watch a
          node or a cusp appear. And the integer solutions, when you switch them on, are a
          different and much harder question about the same equation.
        </>
      }
    >
      <Row>
        <Slider
          label={<M>{String.raw`a`}</M>}
          value={a}
          onChange={setA}
          min={-4}
          max={4}
          step={0.25}
          format={(v) => v.toFixed(2)}
        />
        <Slider
          label={<M>{String.raw`b`}</M>}
          value={b}
          onChange={setB}
          min={-4}
          max={4}
          step={0.25}
          format={(v) => v.toFixed(2)}
        />
      </Row>
      <Row>
        <Toggle label={<M>{String.raw`\text{show } y = x^3+ax+b`}</M>} value={cubic} onChange={setCubic} />
        <Toggle label="mark integer solutions" value={lattice} onChange={setLattice} />
        <Readout label={<M>{String.raw`4a^3+27b^2`}</M>} value={d.toFixed(2)} />
        <Readout label="real pieces" value={singular ? 'singular!' : String(pieces)} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-3, 3]} height={270}>
        <Axes grid xLabel="x" yLabel="y" />
        {cubic && <Curve f={f} stroke="#cbd5e1" width={1.5} dash="4 3" />}
        <Curve f={(x) => Math.sqrt(f(x))} />
        <Curve f={(x) => -Math.sqrt(f(x))} />
        {lattice &&
          integerPoints.map(([x, y], i) => <Dot key={i} x={x} y={y} r={3.5} fill="#b45309" />)}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------- §0.1 three simultaneous generalizations */

const GENERALIZATION: Record<string, { name: string; blurb: string }> = {
  '000': {
    name: 'affine complex variety',
    blurb:
      'Solutions in ℂⁿ of a system of polynomial equations, and nothing more. Every function on it is determined by its values.',
  },
  '100': {
    name: 'affine ℂ-scheme',
    blurb:
      'Functions may now be nonzero and yet vanish everywhere: x is not 0 in ℂ[x]/(x²), but it takes the value 0 at the only point. That is how a scheme remembers a near-solution.',
  },
  '010': {
    name: 'complex variety (glued from affine pieces)',
    blurb:
      'Charts and transition data, exactly as for a manifold — projective space is two or more affine pieces agreeing on overlaps.',
  },
  '001': {
    name: 'affine scheme over a general ring',
    blurb:
      'Spec ℤ is the model: its points are the primes, and “functions” are integers, evaluated by reduction mod p.',
  },
  '110': {
    name: 'ℂ-scheme',
    blurb:
      'Nilpotents and gluing together: a family of varieties can now degenerate to a doubled or thickened piece without leaving the category.',
  },
  '101': {
    name: 'affine scheme',
    blurb:
      'Spec of any commutative ring at all — ℤ[x]/(x²) is as good an object as ℂ[x,y]/(y − x²).',
  },
  '011': {
    name: 'scheme without nilpotents (reduced scheme)',
    blurb:
      'Arithmetic surfaces and abstract varieties over any field, glued from affine charts, but with the fuzziness switched off.',
  },
  '111': {
    name: 'a scheme',
    blurb:
      'All three at once. This is the object the rest of the book is about, and it costs no more work than any one of the three generalizations alone.',
  },
}

export function ThreeGeneralizationsWidget() {
  const [nil, setNil] = useState(false)
  const [glue, setGlue] = useState(false)
  const [base, setBase] = useState(false)
  const key = `${nil ? 1 : 0}${glue ? 1 : 0}${base ? 1 : 0}`
  const g = GENERALIZATION[key]

  return (
    <WidgetFrame
      title="Three generalizations at once"
      onReset={() => {
        setNil(false)
        setGlue(false)
        setBase(false)
      }}
      caption={
        <>
          Turn the three knobs independently. Each one on its own is a familiar move from a
          different part of mathematics — analysis, differential geometry, number theory — and the
          claim of the paragraph above is that the scheme is nothing but all three performed
          simultaneously.
        </>
      }
    >
      <Row>
        <Toggle label="(i) allow nilpotents" value={nil} onChange={setNil} />
        <Toggle label="(ii) glue affine pieces" value={glue} onChange={setGlue} />
        <Toggle label="(iii) general base ring" value={base} onChange={setBase} />
      </Row>
      <p className="my-2 text-[13.5px] text-stone-700">
        <span className="font-semibold text-violet-900">{g.name}</span> — {g.blurb}
      </p>
      <div className="flex flex-wrap gap-2">
        <div className={`min-w-[150px] flex-1 rounded border p-1 ${nil ? 'border-violet-300 bg-white' : 'border-stone-200 bg-stone-50 opacity-40'}`}>
          <p className="px-1 text-[11px] uppercase tracking-wide text-stone-500">(i) nilpotents</p>
          <Plot xDomain={[-1.4, 1.4]} yDomain={[-1, 1]} width={180} height={110} pad={12}>
            <Seg from={[-1.3, 0]} to={[1.3, 0]} stroke="#d6d3d1" width={1} />
            {nil && <Dot x={0} y={0} r={15} fill="#a78bfa55" />}
            <Dot x={0} y={0} r={4} />
            <Note x={0.15} y={0.35}>{nil ? 'x² = 0' : 'x = 0'}</Note>
          </Plot>
        </div>
        <div className={`min-w-[150px] flex-1 rounded border p-1 ${glue ? 'border-violet-300 bg-white' : 'border-stone-200 bg-stone-50 opacity-40'}`}>
          <p className="px-1 text-[11px] uppercase tracking-wide text-stone-500">(ii) gluing</p>
          <Plot xDomain={[-1.4, 1.4]} yDomain={[-1, 1]} width={180} height={110} pad={12}>
            <Seg from={[-1.25, 0.32]} to={[0.45, 0.32]} stroke="#7c3aed" width={2.4} />
            <Seg from={[-0.45, -0.32]} to={[1.25, -0.32]} stroke="#0f766e" width={2.4} />
            {glue && (
              <>
                <Seg from={[-0.45, 0.32]} to={[-0.45, -0.32]} stroke="#a8a29e" width={1} dash="3 3" />
                <Seg from={[0.45, 0.32]} to={[0.45, -0.32]} stroke="#a8a29e" width={1} dash="3 3" />
                <Note x={0} y={-0.85} anchor="middle">
                  identified on the overlap
                </Note>
              </>
            )}
          </Plot>
        </div>
        <div className={`min-w-[150px] flex-1 rounded border p-1 ${base ? 'border-violet-300 bg-white' : 'border-stone-200 bg-stone-50 opacity-40'}`}>
          <p className="px-1 text-[11px] uppercase tracking-wide text-stone-500">(iii) base ring</p>
          <NumberLine
            width={190}
            label={base ? 'Spec ℤ' : 'Spec ℂ[x]'}
            points={
              base
                ? [
                    { at: 0.08, label: '(2)' },
                    { at: 0.24, label: '(3)' },
                    { at: 0.42, label: '(5)' },
                    { at: 0.6, label: '(7)' },
                    { at: 0.76, label: '(11)' },
                    { at: 0.94, kind: 'generic', label: '(0)' },
                  ]
                : [
                    { at: 0.15, label: '0' },
                    { at: 0.38, label: 'i' },
                    { at: 0.6, label: 'π' },
                    { at: 0.94, kind: 'generic', label: '(0)' },
                  ]
            }
          />
        </div>
      </div>
    </WidgetFrame>
  )
}

/* -------------------------------------------- Figure 0.1: the chapter graph */

type Block = { id: string; label: string; col: number; row: number; chapters: number[] }

/** In a topological order, so a filtered sub-list is always a legal reading order. */
const BLOCKS: Block[] = [
  { id: '1-7', label: '1 – 7', col: 1, row: 0, chapters: [1, 2, 3, 4, 5, 6, 7] },
  { id: '8', label: '8', col: 0, row: 1, chapters: [8] },
  { id: '11-12', label: '11 – 12', col: 1, row: 1, chapters: [11, 12] },
  { id: '9-10', label: '9 – 10', col: 2, row: 1, chapters: [9, 10] },
  { id: '13-15', label: '13 – 15', col: 1, row: 2, chapters: [13, 14, 15] },
  { id: '16-17', label: '16 – 17', col: 2, row: 2, chapters: [16, 17] },
  { id: '18', label: '18', col: 2, row: 3, chapters: [18] },
  { id: '19', label: '19', col: 1, row: 3, chapters: [19] },
  { id: '20', label: '20', col: 0, row: 4, chapters: [20] },
  { id: '21', label: '21', col: 1, row: 4, chapters: [21] },
  { id: '22', label: '22', col: 3, row: 4, chapters: [22] },
  { id: '23-24', label: '23 – 24', col: 2, row: 4, chapters: [23, 24] },
  { id: '25', label: '25', col: 1, row: 6, chapters: [25] },
  { id: '26', label: '26', col: 2, row: 5, chapters: [26] },
  { id: '28', label: '28', col: 3, row: 5, chapters: [28] },
  { id: '29', label: '29', col: 0, row: 5, chapters: [29] },
  { id: '30', label: '30', col: 0, row: 6, chapters: [30] },
  { id: '27', label: '27', col: 2, row: 6, chapters: [27] },
]

type Edge = { from: string; to: string; soft?: boolean }

const EDGES: Edge[] = [
  { from: '1-7', to: '8' },
  { from: '1-7', to: '11-12' },
  { from: '1-7', to: '9-10' },
  { from: '8', to: '13-15' },
  { from: '11-12', to: '13-15' },
  { from: '9-10', to: '16-17' },
  { from: '13-15', to: '16-17' },
  { from: '16-17', to: '18' },
  { from: '16-17', to: '22' },
  { from: '18', to: '19' },
  { from: '18', to: '20' },
  { from: '18', to: '21' },
  { from: '18', to: '23-24' },
  { from: '19', to: '29', soft: true },
  { from: '20', to: '29', soft: true },
  { from: '20', to: '27' },
  { from: '21', to: '25' },
  { from: '21', to: '27' },
  { from: '21', to: '29' },
  { from: '21', to: '30' },
  { from: '22', to: '29', soft: true },
  { from: '22', to: '27' },
  { from: '23-24', to: '25' },
  { from: '23-24', to: '26' },
  { from: '23-24', to: '28' },
  { from: '26', to: '27' },
  { from: '26', to: '30' },
  { from: '29', to: '27', soft: true },
]

const BY_ID = Object.fromEntries(BLOCKS.map((b) => [b.id, b]))
const COLX = [110, 350, 620, 855]
const ROWY = [40, 133, 226, 319, 412, 505, 598]
const halfW = (b: Block) => 16 + b.label.length * 4.6
const halfH = 14

function reach(start: string, soft: boolean, up: boolean) {
  const seen = new Set<string>()
  const stack = [start]
  while (stack.length) {
    const cur = stack.pop()!
    for (const e of EDGES) {
      if (e.soft && !soft) continue
      const [a, b] = up ? [e.to, e.from] : [e.from, e.to]
      if (a === cur && !seen.has(b)) {
        seen.add(b)
        stack.push(b)
      }
    }
  }
  seen.delete(start)
  return seen
}

/** Where a straight line from the centre of a box leaves the box. */
function exitPoint(cx: number, cy: number, hw: number, hh: number, dx: number, dy: number) {
  const tx = dx === 0 ? Infinity : hw / Math.abs(dx)
  const ty = dy === 0 ? Infinity : hh / Math.abs(dy)
  const t = Math.min(tx, ty)
  return [cx + dx * t, cy + dy * t] as const
}

export function ChapterGraphWidget() {
  const uid = useId().replace(/:/g, '')
  const [sel, setSel] = useState<string | null>('27')
  const [soft, setSoft] = useState(true)

  const before = useMemo(() => (sel ? reach(sel, soft, true) : new Set<string>()), [sel, soft])
  const after = useMemo(() => (sel ? reach(sel, soft, false) : new Set<string>()), [sel, soft])

  const countChapters = (s: Set<string>) =>
    [...s].reduce((n, id) => n + (BY_ID[id]?.chapters.length ?? 0), 0)

  const tone = (id: string) => {
    if (id === sel) return { fill: '#7c3aed', stroke: '#5b21b6', text: '#fff' }
    if (before.has(id)) return { fill: '#fef3c7', stroke: '#d97706', text: '#78350f' }
    if (after.has(id)) return { fill: '#ccfbf1', stroke: '#0d9488', text: '#134e4a' }
    return { fill: '#ffffff', stroke: '#d6d3d1', text: '#57534e' }
  }

  return (
    <WidgetFrame
      title="Figure 0.1, made clickable"
      onReset={() => {
        setSel('27')
        setSoft(true)
      }}
      caption={
        <>
          Click any block. Amber is everything the arrows say you should have read first; teal is
          everything that block goes on to feed. The dashed arrows are the loose dependencies —
          Chapter 29 leans on 19, 20 and 22 only inside Castelnuovo’s Criterion — so switching them
          off is exactly the “grain of salt” the text asks for. Notice how flat the picture is:
          nothing sits more than six blocks below the top.
        </>
      }
    >
      <Row>
        <Toggle label="include the dashed (loose) dependencies" value={soft} onChange={setSoft} />
        <Readout label="chapters first" value={countChapters(before)} />
        <Readout label="chapters unlocked" value={countChapters(after)} />
      </Row>
      <svg viewBox="0 0 960 640" className="mx-auto block h-auto w-full" role="img">
        <defs>
          <marker
            id={`ga${uid}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 z" fill="#57534e" />
          </marker>
        </defs>
        {EDGES.filter((e) => soft || !e.soft).map((e, i) => {
          const f = BY_ID[e.from]
          const t = BY_ID[e.to]
          const x1 = COLX[f.col]
          const y1 = ROWY[f.row]
          const x2 = COLX[t.col]
          const y2 = ROWY[t.row]
          const dx = x2 - x1
          const dy = y2 - y1
          const [ax, ay] = exitPoint(x1, y1, halfW(f), halfH, dx, dy)
          const [bx, by] = exitPoint(x2, y2, halfW(t) + 5, halfH + 5, -dx, -dy)
          const lit =
            sel != null &&
            ((before.has(e.from) || e.from === sel) && (before.has(e.to) || e.to === sel)
              ? 'up'
              : (after.has(e.from) || e.from === sel) && (after.has(e.to) || e.to === sel)
                ? 'down'
                : null)
          return (
            <line
              key={i}
              x1={ax}
              y1={ay}
              x2={bx}
              y2={by}
              stroke={lit === 'up' ? '#d97706' : lit === 'down' ? '#0d9488' : '#d6d3d1'}
              strokeWidth={lit ? 1.8 : 1.1}
              strokeDasharray={e.soft ? '5 4' : undefined}
              markerEnd={`url(#ga${uid})`}
            />
          )
        })}
        {BLOCKS.map((b) => {
          const c = tone(b.id)
          const x = COLX[b.col]
          const y = ROWY[b.row]
          const hw = halfW(b)
          return (
            <g
              key={b.id}
              style={{ cursor: 'pointer' }}
              onClick={() => setSel((s) => (s === b.id ? null : b.id))}
            >
              <rect
                x={x - hw}
                y={y - halfH}
                width={hw * 2}
                height={halfH * 2}
                rx={3}
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth={1.4}
              />
              <text
                x={x}
                y={y + 5}
                fontSize={15}
                textAnchor="middle"
                fill={c.text}
                fontFamily="ui-serif, Georgia, serif"
              >
                {b.label}
              </text>
            </g>
          )
        })}
      </svg>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------ §0.2 course planner */

const TARGETS = [
  { value: '19', label: '19 · curves' },
  { value: '27', label: '27 · the 27 lines' },
  { value: '30', label: '30 · Serre duality' },
  { value: '22', label: '22 · blowing up' },
] as const

export function CoursePlannerWidget() {
  const [target, setTarget] = useState<string>('19')
  const [soft, setSoft] = useState(false)
  const need = useMemo(() => {
    const s = reach(target, soft, true)
    s.add(target)
    return s
  }, [target, soft])
  const list = BLOCKS.filter((b) => need.has(b.id))
  const chapters = list.reduce((n, b) => n + b.chapters.length, 0)
  const skipped = BLOCKS.filter((b) => !need.has(b.id)).reduce((n, b) => n + b.chapters.length, 0)

  return (
    <WidgetFrame
      title="Plan a course backwards from its destination"
      onReset={() => {
        setTarget('19')
        setSoft(false)
      }}
      caption={
        <>
          Vakil’s advice is to fix the theorem you want to arrive at and then work back toward it,
          rather than sprinting through the book in order. Pick a destination and Figure 0.1 tells
          you the shortest honest route: the blocks below, in this order. The two he reports using
          at the end of a quarter are curves (19) and the 27 lines (27) — and note how much of the
          book each of them lets you leave out.
        </>
      }
    >
      <Row>
        <Choice label="end at" value={target} onChange={setTarget} options={TARGETS} />
        <Toggle label="honour the dashed links too" value={soft} onChange={setSoft} />
      </Row>
      <Row>
        <Readout label="chapters needed" value={chapters} />
        <Readout label="chapters you may skip" value={skipped} />
      </Row>
      <ol className="mt-2 flex flex-wrap gap-1.5">
        {list.map((b, i) => (
          <li
            key={b.id}
            className={`rounded px-2 py-0.5 text-[12.5px] ring-1 ${
              b.id === target
                ? 'bg-violet-600 text-white ring-violet-700'
                : 'bg-white text-stone-700 ring-stone-200'
            }`}
          >
            <span className="mr-1 font-mono text-[10px] opacity-60">{i + 1}</span>
            {b.label}
          </li>
        ))}
      </ol>
    </WidgetFrame>
  )
}

/* ---------------------------------------------------------- §0.3 the 0-ring */

const isPrime = (m: number) => {
  if (m < 2) return false
  for (let i = 2; i * i <= m; i++) if (m % i === 0) return false
  return true
}

export function ZeroRingWidget() {
  const [n, setN] = useState(6)
  const zeroRing = n === 1
  const domain = isPrime(n)
  const divisor = useMemo(() => {
    for (let i = 2; i < n; i++) if (n % i === 0) return [i, n / i] as const
    return null
  }, [n])

  return (
    <WidgetFrame
      title="Where the 0-ring sits"
      onReset={() => setN(6)}
      caption={
        <>
          At <M>{String.raw`n = 1`}</M> the ring collapses: it has one element, so{' '}
          <M>{String.raw`0 = 1`}</M>. The convention of §0.3 keeps this as a legitimate ring — and
          then it is the <em>final</em> object, since a ring map must send{' '}
          <M>{String.raw`1`}</M> to <M>{String.raw`1`}</M> and there is only one place for
          everything to go. But the definition of integral domain demands{' '}
          <M>{String.raw`1 \neq 0`}</M>, so this one ring is excluded there. Two conventions,
          pulling in opposite directions, and both are deliberate.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
        <Readout label="elements" value={n} />
        <Readout label={<M>{String.raw`0 = 1`}</M>} value={zeroRing ? 'yes' : 'no'} />
        <Readout label="integral domain" value={domain ? 'yes' : 'no'} />
      </Row>
      <div className="my-2 flex flex-wrap gap-1">
        {Array.from({ length: n }, (_, i) => (
          <span
            key={i}
            className={`rounded px-1.5 py-0.5 font-mono text-[12px] ring-1 ${
              i === 0 ? 'bg-stone-800 text-white ring-stone-800' : 'bg-white text-stone-700 ring-stone-200'
            }`}
          >
            {i}
          </span>
        ))}
      </div>
      <p className="text-[13px] text-stone-700">
        {zeroRing ? (
          <>
            The 0-ring. Everything is <M>{String.raw`0`}</M>, and also everything is{' '}
            <M>{String.raw`1`}</M>. Not an integral domain.
          </>
        ) : domain ? (
          <>
            <M>{String.raw`\Z/${n}`}</M> is a field, so certainly an integral domain.
          </>
        ) : divisor ? (
          <>
            Not a domain: <M>{String.raw`${divisor[0]} \cdot ${divisor[1]} = 0`}</M> in{' '}
            <M>{String.raw`\Z/${n}`}</M>, yet neither factor is <M>{String.raw`0`}</M>.
          </>
        ) : null}
      </p>
      <Diagram
        nodes={[
          { id: 'A', at: [0, 0], label: 'any ring A' },
          { id: 'Z', at: [1, 0], label: '0-ring' },
        ]}
        arrows={[{ from: 'A', to: 'Z', label: 'exactly one map' }]}
        cell={[210, 60]}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------------- §0.3 the local ring (A, m, k) */

const PRIMES = [2, 3, 5, 7, 11, 13]

export function LocalRingWidget() {
  const [pi, setPi] = useState(2)
  const [num, setNum] = useState(6)
  const [den, setDen] = useState(4)
  const p = PRIMES[pi]

  const inA = den % p !== 0
  const inM = inA && num % p === 0
  const residue = useMemo(() => {
    if (!inA) return null
    const d = ((den % p) + p) % p
    let inv = 1
    for (let k = 1; k < p; k++) if ((d * k) % p === 1) inv = k
    return (((num % p) * inv) % p + p) % p
  }, [num, den, p, inA])

  return (
    <WidgetFrame
      title={'The notation (A, m, k), on one example'}
      onReset={() => {
        setPi(2)
        setNum(6)
        setDen(4)
      }}
      caption={
        <>
          Here <M>{String.raw`A = \Z_{(p)}`}</M> is the ring of fractions whose denominator is not
          divisible by <M>{String.raw`p`}</M>; <M>{String.raw`\fm = p\Z_{(p)}`}</M> is its unique
          maximal ideal, the non-units; and <M>{String.raw`k = A/\fm = \F_p`}</M> is the residue
          field, which is just “reduce mod <M>{String.raw`p`}</M>”. Everything outside{' '}
          <M>{String.raw`\fm`}</M> is invertible — that single sentence is what “local ring” means,
          and it is the shape of every stalk you will meet later.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`p`}</M>}
          value={String(pi)}
          onChange={(v) => setPi(Number(v))}
          options={PRIMES.map((q, i) => ({ value: String(i), label: String(q) }))}
        />
        <Stepper label="numerator" value={num} onChange={setNum} min={0} max={40} />
        <Stepper label="denominator" value={den} onChange={setDen} min={1} max={40} />
      </Row>
      <p className="my-2 text-[14px]">
        <M>{String.raw`\dfrac{${num}}{${den}}`}</M>{' '}
        {inA ? (
          <>
            lies in <M>{String.raw`A = \Z_{(${p})}`}</M>
            {inM ? (
              <>
                {' '}
                and in <M>{String.raw`\fm`}</M> — it is <em>not</em> invertible there.
              </>
            ) : (
              <>
                {' '}
                and is a <strong>unit</strong>: it is outside <M>{String.raw`\fm`}</M>.
              </>
            )}
          </>
        ) : (
          <>
            does <strong>not</strong> lie in <M>{String.raw`A = \Z_{(${p})}`}</M>: the denominator
            is divisible by <M>{String.raw`${p}`}</M>.
          </>
        )}
      </p>
      <Row>
        <Readout label={<M>{String.raw`A`}</M>} value={<M>{String.raw`\Z_{(${p})}`}</M>} />
        <Readout label={<M>{String.raw`\fm`}</M>} value={<M>{String.raw`${p}\Z_{(${p})}`}</M>} />
        <Readout label={<M>{String.raw`k = A/\fm`}</M>} value={<M>{String.raw`\F_{${p}}`}</M>} />
        <Readout
          label="image in k"
          value={residue == null ? '—' : String(residue)}
        />
      </Row>
      <NumberLine
        width={420}
        label={`Spec A, for A = Z_(${p})`}
        points={[
          { at: 0.2, label: 'm = (p)' },
          { at: 0.8, kind: 'generic', label: '(0)' },
        ]}
      />
    </WidgetFrame>
  )
}

/* --------------------------------- §0.3 modules over a principal ideal domain */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))

export function PIDModuleWidget() {
  const [m, setM] = useState(4)
  const [n, setN] = useState(6)
  const g = gcd(m, n)
  const l = (m * n) / g
  const cell = 20
  const orbit = useMemo(() => {
    const s = new Set<string>()
    for (let k = 0; k < l; k++) s.add(`${k % m},${k % n}`)
    return s
  }, [m, n, l])

  return (
    <WidgetFrame
      title="The structure theorem, turned by hand"
      onReset={() => {
        setM(4)
        setN(6)
      }}
      caption={
        <>
          Over the principal ideal domain <M>{String.raw`\Z`}</M>, the structure theorem says a
          finitely generated module is a direct sum of pieces <M>{String.raw`A/(a)`}</M> — and it
          also says <em>which</em> pieces. Each dot is an element of{' '}
          <M>{String.raw`\Z/m \oplus \Z/n`}</M>; the violet ones are the multiples of{' '}
          <M>{String.raw`(1,1)`}</M>. When <M>{String.raw`\gcd(m,n) = 1`}</M> that single element
          sweeps out the whole grid, which is the Chinese Remainder Theorem seen as a picture, and
          the module is cyclic. When the gcd is bigger, the violet path closes up early and the
          leftover is exactly <M>{String.raw`\Z/\gcd(m,n)`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={12} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
        <Readout label="order" value={m * n} />
        <Readout label="cyclic" value={g === 1 ? 'yes' : 'no'} />
      </Row>
      <p className="my-2 text-center text-[15px]">
        <M>
          {g === 1
            ? String.raw`\Z/${m} \oplus \Z/${n} \;\cong\; \Z/${l}`
            : String.raw`\Z/${m} \oplus \Z/${n} \;\cong\; \Z/${g} \oplus \Z/${l}`}
        </M>
      </p>
      <svg
        viewBox={`0 0 ${n * cell + 30} ${m * cell + 30}`}
        className="mx-auto block h-auto"
        style={{ maxWidth: n * cell + 30 }}
        role="img"
      >
        {Array.from({ length: m }, (_, i) =>
          Array.from({ length: n }, (_, j) => {
            const hit = orbit.has(`${i},${j}`)
            return (
              <circle
                key={`${i},${j}`}
                cx={15 + j * cell}
                cy={15 + i * cell}
                r={hit ? 5 : 3}
                fill={hit ? '#7c3aed' : '#d6d3d1'}
              />
            )
          }),
        )}
      </svg>
    </WidgetFrame>
  )
}

/* ------------------------------------------------ §0.3.3 the starred sections */

const SAMPLE: { num: string; title: string; stars: 0 | 1 | 2 }[] = [
  { num: '1.6', title: 'An introduction to abelian categories', stars: 0 },
  { num: '1.7', title: 'Spectral sequences', stars: 1 },
  { num: '3.1', title: 'Toward schemes', stars: 0 },
  { num: '6.6', title: 'Representable functors and group schemes', stars: 1 },
  { num: '6.7', title: 'The Grassmannian (initial construction)', stars: 2 },
  { num: '9.5', title: 'Properties not preserved by base change, and how to fix them', stars: 1 },
  { num: '11.5', title: 'Proof of Krull’s Principal Ideal and Height Theorems', stars: 2 },
  { num: '12.7', title: 'Valuative criteria for separatedness and properness', stars: 1 },
  { num: '13.8', title: 'Coherent modules over non-Noetherian rings', stars: 2 },
  { num: '18.7', title: 'Serre’s cohomological characterization of ampleness', stars: 1 },
  { num: '19.1', title: 'A criterion for a morphism to be a closed embedding', stars: 0 },
  { num: '20.4', title: 'The Nakai-Moishezon and Kleiman criteria for ampleness', stars: 2 },
  { num: '26.3', title: 'Serre’s R1 + S2 criterion for normality', stars: 1 },
  { num: '29.8', title: 'Proof of the Theorem on Formal Functions 29.4.2', stars: 2 },
]

export function StarredSectionsWidget() {
  const [one, setOne] = useState(false)
  const [two, setTwo] = useState(false)
  const keep = (s: 0 | 1 | 2) => s === 0 || (s === 1 && one) || (s === 2 && two)
  const n = SAMPLE.filter((s) => keep(s.stars)).length

  return (
    <WidgetFrame
      title="Which reading are you on?"
      onReset={() => {
        setOne(false)
        setTwo(false)
      }}
      caption={
        <>
          A sample of the book’s real section list. With both switches off you are on a first
          reading and the starred material simply is not there. Turning on <M>{String.raw`\star`}</M>{' '}
          adds the sections that are worth knowing but not needed downstream; turning on{' '}
          <M>{String.raw`\star\star`}</M> adds the ones the author would rather you merely knew
          existed. The stars are not a difficulty rating.
        </>
      }
    >
      <Row>
        <Toggle label={<>read {'⋆'} sections</>} value={one} onChange={setOne} />
        <Toggle label={<>read {'⋆⋆'} sections</>} value={two} onChange={setTwo} />
        <Readout label="sections in view" value={`${n} of ${SAMPLE.length}`} />
      </Row>
      <ul className="mt-1 space-y-0.5">
        {SAMPLE.map((s) => (
          <li
            key={s.num}
            className={`flex items-baseline gap-2 rounded px-1.5 py-0.5 text-[12.5px] ${
              keep(s.stars) ? 'text-stone-800' : 'text-stone-300 line-through'
            }`}
          >
            <span className="w-10 shrink-0 text-right font-mono text-[11px] text-stone-400">
              {s.num}
            </span>
            <span className="w-6 shrink-0 text-amber-600">{'⋆'.repeat(s.stars)}</span>
            <span>{s.title}</span>
          </li>
        ))}
      </ul>
    </WidgetFrame>
  )
}
