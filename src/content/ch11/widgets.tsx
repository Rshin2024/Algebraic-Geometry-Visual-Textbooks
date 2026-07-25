/**
 * Interactive apparatus for Chapter 11 (Dimension).
 *
 * Every widget here is a self-contained, deterministic React component: it does
 * no network access, starts no timers, and keeps all of its state locally.  The
 * chapter body imports them only inside <Expand> panels, so a reader going
 * straight down the page still sees exactly the book.
 */
import { useState } from 'react'
import {
  M, WidgetFrame, Row, Readout, Slider, Toggle, Choice,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ 11.1.1 --
 * Krull dimension = longest chain of nested primes.
 */

type RingSpec = {
  value: string
  label: string
  ring: string
  chain: string[]
  note: string
}

const RINGS: RingSpec[] = [
  {
    value: 'k',
    label: 'k',
    ring: String.raw`k`,
    chain: [String.raw`(0)`],
    note: 'A field has exactly one prime ideal, so the longest chain has length 0.',
  },
  {
    value: 'kx2',
    label: 'k[x]/(x²)',
    ring: String.raw`k[x]/(x^2)`,
    chain: [String.raw`(x)`],
    note: 'One prime again — the nilpotent x is invisible to the Zariski topology.',
  },
  {
    value: 'kt',
    label: 'k[t]',
    ring: String.raw`k[t]`,
    chain: [String.raw`(0)`, String.raw`(f(t))`],
    note: 'Every nonzero prime is (f) for an irreducible f, and those are maximal.',
  },
  {
    value: 'Z',
    label: 'ℤ',
    ring: String.raw`\Z`,
    chain: [String.raw`(0)`, String.raw`(p)`],
    note: 'Exactly the same shape as k[t]: a generic point and one closed point per prime.',
  },
  {
    value: 'kxy',
    label: 'k[x, y]',
    ring: String.raw`k[x,y]`,
    chain: [String.raw`(0)`, String.raw`(x)`, String.raw`(x,y)`],
    note: 'The plane: a generic point, a curve through the origin, and the origin.',
  },
  {
    value: 'Zx',
    label: 'ℤ[x]',
    ring: String.raw`\Z[x]`,
    chain: [String.raw`(0)`, String.raw`(p)`, String.raw`(p, x)`],
    note: 'Exercise 11.1.H: dim ℤ[x] = 2, even though ℤ[x] is not an algebra over a field.',
  },
  {
    value: 'kxyz',
    label: 'k[x, y, z]',
    ring: String.raw`k[x,y,z]`,
    chain: [String.raw`(0)`, String.raw`(x)`, String.raw`(x,y)`, String.raw`(x,y,z)`],
    note: 'Three-space: each generator you throw in cuts the dimension down by one.',
  },
]

export function KrullChainWidget() {
  const [which, setWhich] = useState('kxy')
  const [step, setStep] = useState(99)
  const r = RINGS.find((x) => x.value === which)!
  const shown = Math.min(step, r.chain.length - 1)

  return (
    <WidgetFrame
      title="Chains of primes, and the dimension they measure"
      onReset={() => { setWhich('kxy'); setStep(99) }}
      caption={
        <>
          The dimension of a ring is the supremum of the lengths of chains of nested prime
          ideals, <em>with the indexing starting at zero</em> — so a chain with{' '}
          <M>{String.raw`n+1`}</M> primes in it has length <M>{String.raw`n`}</M>. Build the
          chain one prime at a time and watch the length catch up with the dimension.
        </>
      }
    >
      <Row>
        <Choice
          label="ring A"
          value={which}
          onChange={(v) => { setWhich(v); setStep(99) }}
          options={RINGS.map((x) => ({ value: x.value, label: x.label }))}
        />
      </Row>
      <div className="mt-3 flex flex-col-reverse items-center gap-1">
        {r.chain.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className={`rounded px-2 py-0.5 text-[13px] ring-1 ${
                i <= shown ? 'bg-violet-100 ring-violet-300' : 'bg-stone-50 text-stone-300 ring-stone-200'
              }`}
            >
              <M>{p}</M>
            </span>
            <span className="w-16 text-[11px] text-stone-500">{i <= shown ? `index ${i}` : ''}</span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Row>
          <Slider
            label="grow the chain"
            value={shown}
            onChange={setStep}
            min={0}
            max={r.chain.length - 1}
          />
          <Readout label="length so far" value={shown} />
          <Readout label={<M>{String.raw`\dim A`}</M>} value={r.chain.length - 1} />
        </Row>
      </div>
      <p className="mt-2 text-[12.5px] text-stone-600">{r.note}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.1.3 --
 * Dimension of a reducible space is a maximum, so it is not local.
 */

export function ReducibleDimensionWidget() {
  const [surface, setSurface] = useState(true)
  const [curve, setCurve] = useState(true)
  const [point, setPoint] = useState(true)

  const dims: number[] = []
  if (surface) dims.push(2)
  if (curve) dims.push(1)
  if (point) dims.push(0)
  const dim = dims.length ? Math.max(...dims) : -Infinity
  const equi = dims.length > 0 && dims.every((d) => d === dims[0])

  return (
    <WidgetFrame
      title="Dimension of a reducible space"
      onReset={() => { setSurface(true); setCurve(true); setPoint(true) }}
      caption={
        <>
          Because <M>{String.raw`\dim`}</M> of a union is a maximum, a lonely isolated point
          sitting next to a surface does not know that it is a point of a 2-dimensional space.
          That is exactly why dimension is not a local invariant, and why the book restricts
          attention to <em>irreducible</em> or at least <em>equidimensional</em> spaces before
          saying anything careful.
        </>
      }
    >
      <Row>
        <Toggle label="a surface" value={surface} onChange={setSurface} />
        <Toggle label="a curve" value={curve} onChange={setCurve} />
        <Toggle label="an isolated point" value={point} onChange={setPoint} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.8, 2.0]} height={210}>
        {surface && (
          <ParamCurve
            x={(t) => [-2.7, -1.2, 0.4, -1.1, -2.7][Math.min(4, Math.floor(t))]}
            y={(t) => [-0.6, 0.4, 0.0, -1.0, -0.6][Math.min(4, Math.floor(t))]}
            t0={0}
            t1={4}
            samples={4}
            stroke="#7c3aed"
            closed
          />
        )}
        {surface && <Note x={-1.9} y={-0.35}>dim 2</Note>}
        {curve && (
          <>
            <ParamCurve x={(t) => 1.0 + t} y={(t) => 0.6 + 0.7 * Math.sin(2 * t)} t0={0} t1={1.8} stroke="#0f766e" width={2.2} />
            <Note x={1.4} y={1.6}>dim 1</Note>
          </>
        )}
        {point && (
          <>
            <Dot x={2.2} y={-1.2} r={5} fill="#b45309" />
            <Note x={1.55} y={-1.6}>dim 0</Note>
          </>
        )}
      </Plot>
      <Row>
        <Readout label="components" value={dims.length} />
        <Readout label={<M>{String.raw`\dim`}</M>} value={dims.length ? dim : '−∞'} />
        <Readout label="equidimensional?" value={equi ? 'yes' : 'no'} />
        <Readout
          label="name"
          value={equi && dim === 1 ? 'a curve' : equi && dim === 2 ? 'a surface' : equi && dim === 0 ? 'points' : '—'}
        />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.1.4 --
 * Figure 11.1: a plane glued to a line, and the codimensions inside it.
 */

type Piece = 'plane' | 'C' | 'p' | 'q'

const PIECE_DATA: Record<Piece, { dim: number; codim: number; chain: string; blurb: string }> = {
  plane: { dim: 2, codim: 0, chain: 'plane', blurb: 'An irreducible component of X, so its codimension is 0.' },
  C: { dim: 1, codim: 0, chain: 'C', blurb: 'Also an irreducible component — codimension 0, even though it is only a curve.' },
  p: { dim: 0, codim: 1, chain: 'p ⊂ C', blurb: 'A point of the curve, away from the plane: dimension 0 but codimension 1.' },
  q: { dim: 0, codim: 2, chain: 'q ⊂ (a curve in the plane) ⊂ plane', blurb: 'Codimension 2, and yet it sits inside the codimension 0 subset C with nothing in between.' },
}

export function CodimensionFigureWidget() {
  const [sel, setSel] = useState<Piece>('p')
  const d = PIECE_DATA[sel]

  // the parallelogram, in plot coordinates
  const P: [number, number][] = [[-2.4, 0.1], [0.2, 1.1], [2.4, 0.5], [-0.2, -0.5]]
  const path = P.map((pt, i) => `${i ? 'L' : 'M'}${pt[0]},${pt[1]}`).join(' ') + ' Z'

  return (
    <WidgetFrame
      title="Behavior of codimension (Figure 11.1)"
      onReset={() => setSel('p')}
      caption={
        <>
          <M>{String.raw`X`}</M> is a plane together with a line <M>{String.raw`C`}</M> crossing
          it, so <M>{String.raw`\dim X = 2`}</M>. Click on a piece: dimension is measured by
          chains going <em>down</em> from it, codimension by chains going <em>up</em>. Neither
          determines the other, and they need not add up to <M>{String.raw`\dim X`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={sel}
          onChange={setSel}
          options={[
            { value: 'plane', label: 'the plane' },
            { value: 'C', label: 'C' },
            { value: 'p', label: 'p' },
            { value: 'q', label: 'q' },
          ]}
        />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.6, 2.2]} height={250}>
        <path
          d={pathIn(path)}
          fill={sel === 'plane' ? '#a78bfa55' : '#00000008'}
          stroke={sel === 'plane' ? '#7c3aed' : '#57534e'}
          strokeWidth={sel === 'plane' ? 2 : 1.2}
        />
        <Seg from={[-1.8, -1.4]} to={[1.9, 2.0]} stroke={sel === 'C' ? '#7c3aed' : '#1c1917'} width={sel === 'C' ? 2.6 : 1.3} />
        <Dot x={1.2} y={1.25} r={sel === 'p' ? 6 : 4} fill={sel === 'p' ? '#7c3aed' : '#1c1917'} label="p" />
        <Dot x={-0.35} y={0.05} r={sel === 'q' ? 6 : 4} fill={sel === 'q' ? '#7c3aed' : '#1c1917'} label="q" labelDx={-16} />
        <Note x={2.0} y={1.6}>C</Note>
      </Plot>
      <Row>
        <Readout label="dim" value={d.dim} />
        <Readout label={<M>{String.raw`\codim_X`}</M>} value={d.codim} />
        <Readout label="dim + codim" value={d.dim + d.codim} />
        <Readout label={<M>{String.raw`\dim X`}</M>} value={2} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">
        <span className="font-mono text-[12px] text-stone-800">{d.chain}</span> — {d.blurb}
      </p>
    </WidgetFrame>
  )
}

/** Helper: convert a math-coordinate path string into pixels inside a <Plot>. */
function pathIn(d: string) {
  // <Plot> children may use the frame, but a raw <path> cannot; recompute here
  // using the same affine map as Plot with the defaults used above.
  const pad = 26, width = 460, height = 250
  const [x0, x1] = [-3, 3], [y0, y1] = [-1.6, 2.2]
  const sx = (x: number) => pad + ((x - x0) / (x1 - x0)) * (width - 2 * pad)
  const sy = (y: number) => height - pad - ((y - y0) / (y1 - y0)) * (height - 2 * pad)
  return d.replace(/([ML])(-?[\d.]+),(-?[\d.]+)/g, (_m, cmd, a, b) =>
    `${cmd}${sx(Number(a)).toFixed(2)},${sy(Number(b)).toFixed(2)}`)
}

/* ------------------------------------------------------------------ 11.1.K --
 * Nagata's infinite-dimensional Noetherian ring.
 */

export function NagataInfiniteWidget() {
  const [n, setN] = useState(4)
  // m_i = i(i+1)/2 : differences are i+1, which increase
  const m = (i: number) => (i * (i + 1)) / 2
  const rows = Array.from({ length: n }, (_, j) => j + 1)

  return (
    <WidgetFrame
      title="A Noetherian ring of infinite dimension"
      onReset={() => setN(4)}
      caption={
        <>
          Each <M>{String.raw`\mathfrak p_i`}</M> is a finite bundle of variables, so each
          individual chain of primes is finite — that is all “Noetherian” buys you. But the
          bundles get longer and longer, so the supremum of the chain lengths is infinite.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`i \le`}</M>} value={n} onChange={setN} min={1} max={7} />
        <Readout label="longest chain shown" value={n + 1} />
        <Readout label={<M>{String.raw`\dim S^{-1}A`}</M>} value="∞" />
      </Row>
      <table className="mt-2 w-full text-[12.5px]">
        <thead>
          <tr className="text-stone-500">
            <th className="py-1 text-left font-normal">i</th>
            <th className="py-1 text-left font-normal">
              <M>{String.raw`m_i`}</M>
            </th>
            <th className="py-1 text-left font-normal">
              <M>{String.raw`\mathfrak p_i=(x_{m_i+1},\dots,x_{m_{i+1}})`}</M>
            </th>
            <th className="py-1 text-right font-normal">
              <M>{String.raw`m_{i+1}-m_i`}</M>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((i) => (
            <tr key={i} className="border-t border-stone-200">
              <td className="py-1 font-mono">{i}</td>
              <td className="py-1 font-mono">{m(i)}</td>
              <td className="py-1 font-mono text-stone-700">
                (x<sub>{m(i) + 1}</sub>, …, x<sub>{m(i + 1)}</sub>)
              </td>
              <td className="py-1 text-right font-mono">
                <span className="rounded bg-violet-100 px-1.5">{m(i + 1) - m(i)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[12.5px] text-stone-600">
        Here <M>{String.raw`m_i = i(i+1)/2`}</M>, one admissible choice: the differences{' '}
        <M>{String.raw`m_{i+1}-m_i = i+1`}</M> are increasing, as the exercise demands.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.2.6 --
 * The geometry behind Nagata's proof: project the hyperbola xy = 1.
 */

export function NagataProjectionWidget() {
  const [a, setA] = useState(0)
  const [c, setC] = useState(1)

  // project along direction (a, 1): the fiber over c is { x - a y = c } ∩ { xy = 1 }
  // x - a/x = c  <=>  x^2 - c x - a = 0
  const disc = c * c + 4 * a
  const roots = a === 0
    ? (c === 0 ? [] : [c])
    : disc > 0
      ? [(c + Math.sqrt(disc)) / 2, (c - Math.sqrt(disc)) / 2].filter((x) => Math.abs(x) > 1e-9)
      : []

  const lineFrom: [number, number] = [c + a * -3.2, -3.2]
  const lineTo: [number, number] = [c + a * 3.2, 3.2]

  return (
    <WidgetFrame
      title="Projecting the hyperbola xy = 1"
      onReset={() => { setA(0); setC(1) }}
      caption={
        <>
          The naive projection (<M>{String.raw`a = 0`}</M>, project to the{' '}
          <M>{String.raw`x`}</M>-axis) is not finite: the asymptote{' '}
          <M>{String.raw`x = 0`}</M> means the fiber over <M>{String.raw`c = 0`}</M> is empty,
          and the map is not closed. Tilt the direction of projection even slightly
          (<M>{String.raw`a \ne 0`}</M>) and every fiber has two points — the map becomes
          finite. That is exactly what Nagata’s substitution accomplishes, without needing{' '}
          <M>{String.raw`k`}</M> to be infinite.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={0} max={1.5} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-3.2, 3.2]} height={280}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => 1 / x} stroke="#0f766e" width={2.2} />
        <Seg from={lineFrom} to={lineTo} stroke="#7c3aed" width={1.8} dash="5 3" />
        {roots.map((x, i) => (
          <Dot key={i} x={x} y={1 / x} r={4.5} fill="#7c3aed" />
        ))}
        <Note x={-3.0} y={2.9}>{`z = x − a·y = ${c.toFixed(2)}`}</Note>
      </Plot>
      <Row>
        <Readout label="points in this fiber" value={roots.length} />
        <Readout label="projection" value={a === 0 ? 'not finite' : 'finite, degree 2'} />
      </Row>
      {a === 0 && (
        <p className="mt-2 text-[12.5px] text-rose-700">
          With <M>{String.raw`a = 0`}</M> the fiber over <M>{String.raw`c = 0`}</M> is empty:
          the image is <M>{String.raw`\A^1 \setminus \{0\}`}</M>, which is not closed.
        </p>
      )}
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.2.1 --
 * Dimension = transcendence degree.
 */

const TRDEG: { value: string; label: string; ring: string; ff: string; basis: string; d: number }[] = [
  { value: 'a2', label: 'A²', ring: String.raw`k[x,y]`, ff: String.raw`k(x,y)`, basis: String.raw`\{x, y\}`, d: 2 },
  { value: 'cusp', label: 'cuspidal cubic', ring: String.raw`k[x,y]/(y^2-x^3)`, ff: String.raw`k(t),\ x=t^2,\ y=t^3`, basis: String.raw`\{t\}`, d: 1 },
  { value: 'conic', label: 'conic', ring: String.raw`k[x,y]/(xy-1)`, ff: String.raw`k(x)`, basis: String.raw`\{x\}`, d: 1 },
  { value: 'tc', label: 'cone over twisted cubic', ring: String.raw`k[w,x,y,z]/(wz-xy,\ wy-x^2,\ xz-y^2)`, ff: String.raw`k(x,w)`, basis: String.raw`\{x, w\}`, d: 2 },
  { value: 'pt', label: 'a fat point', ring: String.raw`k[x]/(x^2)`, ff: String.raw`k`, basis: String.raw`\varnothing`, d: 0 },
  { value: 'a4', label: 'A⁴', ring: String.raw`k[x_1,x_2,x_3,x_4]`, ff: String.raw`k(x_1,x_2,x_3,x_4)`, basis: String.raw`\{x_1,x_2,x_3,x_4\}`, d: 4 },
]

export function TranscendenceWidget() {
  const [w, setW] = useState('tc')
  const r = TRDEG.find((x) => x.value === w)!
  return (
    <WidgetFrame
      title="Dimension by counting free parameters"
      onReset={() => setW('tc')}
      caption={
        <>
          Theorem 11.2.1 turns a question about infinite chains of primes into a finite count:
          how many independent coordinates does a general point of{' '}
          <M>{String.raw`\Spec A`}</M> have? The cone over the twisted cubic is the striking
          case — three equations, and still a surface.
        </>
      }
    >
      <Row>
        <Choice value={w} onChange={setW} options={TRDEG.map((x) => ({ value: x.value, label: x.label }))} />
      </Row>
      <div className="mt-3 space-y-1.5 text-[14px]">
        <div><span className="text-stone-500">A = </span><M>{r.ring}</M></div>
        <div><span className="text-stone-500">K(A) = </span><M>{r.ff}</M></div>
        <div><span className="text-stone-500">transcendence basis </span><M>{r.basis}</M></div>
      </div>
      <div className="mt-3">
        <Row>
          <Readout label={<M>{String.raw`\operatorname{tr.deg} K(A)/k`}</M>} value={r.d} />
          <Readout label={<M>{String.raw`\dim \Spec A`}</M>} value={r.d} />
        </Row>
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.2.12 -
 * Going up and going down along a finite extension.
 */

export function GoingDownWidget() {
  const [lift, setLift] = useState(0)
  return (
    <WidgetFrame
      title="Going down: filling in the chain upstairs"
      onReset={() => setLift(0)}
      caption={
        <>
          Going-Up starts from a prime of <M>{String.raw`A`}</M> over the <em>small</em> prime
          and climbs; Going-Down starts from a prime <M>{String.raw`\mathfrak p'`}</M> over the{' '}
          <em>large</em> prime <M>{String.raw`\mathfrak q'`}</M> and descends, producing{' '}
          <M>{String.raw`\mathfrak p \subset \mathfrak p'`}</M> over{' '}
          <M>{String.raw`\mathfrak q`}</M>. The hypothesis that{' '}
          <M>{String.raw`B`}</M> is integrally closed is doing real work: see [E, Fig. 10.4].
        </>
      }
    >
      <Row>
        <Choice
          value={String(lift)}
          onChange={(v) => setLift(Number(v))}
          options={[
            { value: '0', label: 'given data' },
            { value: '1', label: 'descend' },
          ]}
        />
      </Row>
      <Plot xDomain={[-1, 5]} yDomain={[-1.2, 3.6]} height={250}>
        <Note x={-0.9} y={3.1}>Spec A</Note>
        <Note x={-0.9} y={0.35}>Spec B</Note>
        <Seg from={[-0.6, 2.4]} to={[4.6, 2.4]} stroke="#a8a29e" width={1} />
        <Seg from={[-0.6, -0.4]} to={[4.6, -0.4]} stroke="#a8a29e" width={1} />
        <Dot x={3.2} y={2.4} r={5} fill="#1c1917" label="p′" />
        <Dot x={3.2} y={-0.4} r={5} fill="#1c1917" label="q′" />
        <Dot x={1.2} y={-0.4} r={5} fill="#1c1917" label="q" />
        {lift === 1 && <Dot x={1.2} y={2.4} r={5} fill="#7c3aed" label="p" />}
        <Seg from={[3.2, 2.15]} to={[3.2, -0.15]} stroke="#57534e" width={1.1} arrow />
        {lift === 1 && <Seg from={[1.2, 2.15]} to={[1.2, -0.15]} stroke="#7c3aed" width={1.1} arrow />}
        {lift === 1 && <Seg from={[3.05, 2.4]} to={[1.4, 2.4]} stroke="#7c3aed" width={1.4} dash="4 3" arrow />}
        <Seg from={[3.05, -0.4]} to={[1.4, -0.4]} stroke="#57534e" width={1.2} dash="4 3" arrow />
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        The dashed arrows are specialisation, i.e. containment of primes read backwards:{' '}
        <M>{String.raw`\mathfrak q \subset \mathfrak q'`}</M> downstairs, and the conclusion{' '}
        <M>{String.raw`\mathfrak p \subset \mathfrak p'`}</M> upstairs.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.2.K --
 * The dimension count for lines on hypersurfaces.
 */

function binom(n: number, k: number) {
  let r = 1
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1)
  return Math.round(r)
}

export function LinesOnHypersurfacesWidget() {
  const [d, setD] = useState(4)
  const [n, setN] = useState(3)
  const N = binom(d + n, n) - 1          // dim of the space of degree d hypersurfaces in P^n
  const g = 2 * (n - 1)                   // dim G(1, n)
  const fib = N - (d + 1)                 // hypersurfaces containing a fixed line
  const dimX = fib + g
  const most = dimX < N

  return (
    <WidgetFrame
      title="Counting lines on hypersurfaces"
      onReset={() => { setD(4); setN(3) }}
      caption={
        <>
          The incidence variety <M>{String.raw`X`}</M> fibres over the Grassmannian with fibre
          the hypersurfaces containing a given line, so its dimension is easy. If{' '}
          <M>{String.raw`\dim X < \dim \P^N`}</M> the projection cannot be dominant, so its
          image misses a dense open set: <em>most</em> hypersurfaces have no lines. The
          threshold is exactly <M>{String.raw`d > 2n-3`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={8} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={5} />
      </Row>
      <Diagram
        nodes={[
          { id: 'X', at: [1, 0], label: 'X' },
          { id: 'P', at: [0, 1], label: `P^${N}` },
          { id: 'G', at: [2, 1], label: `G(1,${n})` },
        ]}
        arrows={[
          { from: 'X', to: 'P' },
          { from: 'X', to: 'G', label: `fibre P^${fib}` },
        ]}
      />
      <Row>
        <Readout label={<M>{String.raw`N=\dim \P^N`}</M>} value={N} />
        <Readout label={<M>{String.raw`\dim \G(1,n)`}</M>} value={g} />
        <Readout label="fibre dim" value={fib} />
        <Readout label={<M>{String.raw`\dim X`}</M>} value={dimX} />
      </Row>
      <p className={`mt-2 text-[13px] ${most ? 'text-emerald-800' : 'text-amber-800'}`}>
        {most
          ? `dim X = ${dimX} < ${N} = N, so most degree ${d} hypersurfaces in P^${n} contain no lines.`
          : `dim X = ${dimX} ≥ ${N} = N: the count permits every hypersurface to contain a line (and for d ≤ n − 1 every one really does, by Exercise 11.3.J(b)).`}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.3.3 --
 * Krull: one equation cuts codimension by at most one.
 */

const KRULL_CASES = [
  {
    value: 'generic',
    label: 'f = y − x²',
    dims: [2, 1],
    blurb: 'A single non-zerodivisor: every component of V(f) has codimension exactly 1.',
  },
  {
    value: 'reducible',
    label: 'f = xy',
    dims: [2, 1],
    blurb: 'V(f) is reducible — two lines — but both components still have codimension 1.',
  },
  {
    value: 'square',
    label: 'f = x²',
    dims: [2, 1],
    blurb: 'A thickened line. The topology cannot see the thickening, so the codimension is still 1.',
  },
  {
    value: 'unit',
    label: 'f = 1',
    dims: [2],
    blurb: 'V(f) is empty: there is nothing whose codimension to take.',
  },
  {
    value: 'zero',
    label: 'f = 0',
    dims: [2, 2],
    blurb: 'The exceptional case in the theorem: V(0) is everything, codimension 0.',
  },
]

export function KrullPrincipalWidget() {
  const [w, setW] = useState('generic')
  const c = KRULL_CASES.find((x) => x.value === w)!
  return (
    <WidgetFrame
      title="One equation, one step of codimension"
      onReset={() => setW('generic')}
      caption={
        <>
          Krull’s Principal Ideal Theorem is the scheme-theoretic version of the linear algebra
          fact that a single linear equation cuts a subspace of codimension 0 or 1. Codimension
          0 happens only in the degenerate case.
        </>
      }
    >
      <Row>
        <Choice value={w} onChange={setW} options={KRULL_CASES.map((x) => ({ value: x.value, label: x.label }))} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.0, 2.6]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        {w === 'generic' && <Curve f={(x) => x * x} stroke="#7c3aed" width={2.4} />}
        {w === 'reducible' && (
          <>
            <Seg from={[-2.4, 0]} to={[2.4, 0]} stroke="#7c3aed" width={2.4} />
            <Seg from={[0, -2.0]} to={[0, 2.6]} stroke="#7c3aed" width={2.4} />
          </>
        )}
        {w === 'square' && (
          <>
            <Seg from={[0, -2.0]} to={[0, 2.6]} stroke="#7c3aed" width={7} />
            <Seg from={[0, -2.0]} to={[0, 2.6]} stroke="#4c1d95" width={2} />
          </>
        )}
        {w === 'zero' && (
          <rect x={26} y={26} width={408} height={178} fill="#a78bfa44" />
        )}
      </Plot>
      <Row>
        <Readout label="dim A²" value={2} />
        <Readout label="components of V(f)" value={c.dims.length - 1} />
        <Readout label="codim of each" value={c.dims.length > 1 ? 2 - c.dims[1] : '—'} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">{c.blurb}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.3.C --
 * Hypersurfaces meet everything of dimension >= 1 in projective space.
 */

export function ProjectiveMeetWidget() {
  const [c, setC] = useState(1.4)
  const [proj, setProj] = useState(false)

  // X : the line y = 0 ;  H : the line y = c  (parallel in the affine chart)
  const meetsAffine = Math.abs(c) < 1e-9

  return (
    <WidgetFrame
      title="In projective space, things that should meet do meet"
      onReset={() => { setC(1.4); setProj(false) }}
      caption={
        <>
          Exercise 11.3.C(a) says a nonempty hypersurface meets every closed subset of{' '}
          <M>{String.raw`\P^n`}</M> of dimension at least 1. The proof is a Krull argument on
          the affine cone: the cone over <M>{String.raw`X`}</M> has dimension at least 2 and
          contains the origin, and one equation can only cut it down to something of dimension
          at least 1 — which must therefore meet the origin’s complement. Switch to the
          projective view and the missing intersection point reappears at infinity.
        </>
      }
    >
      <Row>
        <Slider label="move H" value={c} onChange={setC} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Choice
          value={proj ? 'p' : 'a'}
          onChange={(v) => setProj(v === 'p')}
          options={[
            { value: 'a', label: 'in A²' },
            { value: 'p', label: 'in P² (cone view)' },
          ]}
        />
      </Row>
      {!proj ? (
        <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.4, 2.4]} height={220}>
          <Axes grid xLabel="x" yLabel="y" />
          <Seg from={[-2.6, 0]} to={[2.6, 0]} stroke="#0f766e" width={2.4} />
          <Seg from={[-2.6, c]} to={[2.6, c]} stroke="#7c3aed" width={2.4} />
          {meetsAffine && <Dot x={0} y={0} r={5} fill="#b45309" />}
          <Note x={-2.4} y={0.18}>X</Note>
          <Note x={-2.4} y={c + 0.18}>H</Note>
        </Plot>
      ) : (
        <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.4, 2.4]} height={220}>
          <Axes grid xLabel="x" yLabel="z" />
          <Seg from={[-2.4, -2.4]} to={[2.4, 2.4]} stroke="#0f766e" width={2.2} />
          <Seg from={[-2.4, -2.4 * (1 / (1 + Math.abs(c)))]} to={[2.4, 2.4 * (1 / (1 + Math.abs(c)))]} stroke="#7c3aed" width={2.2} />
          <Dot x={0} y={0} r={5} fill="#b45309" label="origin" />
          <Note x={-2.4} y={2.0}>the affine cones both contain the origin</Note>
        </Plot>
      )}
      <Row>
        <Readout label="meet in A²?" value={meetsAffine ? 'yes' : 'no'} />
        <Readout label="meet in P²?" value="yes" />
        <Readout label="cones meet in A³?" value="yes, at the origin" />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">
        The two affine lines are parallel and miss each other whenever{' '}
        <M>{String.raw`c \ne 0`}</M>; their cones in <M>{String.raw`\A^3`}</M> are planes, which
        always share a line through the origin. That line is the point of{' '}
        <M>{String.raw`\P^2`}</M> where they meet.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.3.5 --
 * UFD  <=>  codimension 1 primes are principal.
 */

const UFD_CASES = [
  { value: 'poly', label: 'k[x, y]', prime: '(y − x²)', principal: true, ufd: true, blurb: 'Every codimension 1 prime is (f) for a single irreducible f.' },
  { value: 'cone', label: 'k[x, y, z]/(xy − z²)', prime: '(x, z)', principal: false, ufd: false, blurb: 'The line x = z = 0 on the quadric cone is codimension 1 but needs two equations: xy = z² is not a unique factorization domain, since xy = z·z are two factorizations of the same element.' },
  { value: 'Z', label: 'ℤ', prime: '(23)', principal: true, ufd: true, blurb: 'Unique factorization in ℤ, seen through the primes of Spec ℤ.' },
  { value: 'nodal', label: 'k[x, y]/(y² − x³)', prime: '(x, y)', principal: false, ufd: false, blurb: 'The cusp: the origin is codimension 1 in this curve, and its ideal is not principal.' },
]

export function UFDWidget() {
  const [w, setW] = useState('cone')
  const c = UFD_CASES.find((x) => x.value === w)!
  return (
    <WidgetFrame
      title="Unique factorization, read off from codimension 1"
      onReset={() => setW('cone')}
      caption={
        <>
          Proposition 11.3.5 says the two sides really are equivalent for a Noetherian integral
          domain. Failure of unique factorization always shows up as a codimension 1 prime that
          refuses to be cut out by one equation.
        </>
      }
    >
      <Row>
        <Choice value={w} onChange={setW} options={UFD_CASES.map((x) => ({ value: x.value, label: x.label }))} />
      </Row>
      <div className="mt-2 space-y-1 text-[14px]">
        <div><span className="text-stone-500">a codimension 1 prime: </span><span className="font-mono">{c.prime}</span></div>
      </div>
      <Row>
        <Readout label="principal?" value={c.principal ? 'yes' : 'no'} />
        <Readout label="UFD?" value={c.ufd ? 'yes' : 'no'} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">{c.blurb}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.3.9 --
 * Figure 11.2: dimension and codimension on Spec k[x]_(x)[t].
 */

export function PathologyWidget() {
  const [sel, setSel] = useState('xt1')
  const [showCurve, setShowCurve] = useState(true)

  const facts: Record<string, { dim: number; codim: number; note: string }> = {
    zero: { dim: 2, codim: 0, note: 'The generic point of the whole surface.' },
    t: { dim: 1, codim: 1, note: 'The horizontal “axis” t = 0: dimension 1 and codimension 1, as you would hope.' },
    xt: { dim: 0, codim: 2, note: 'The closed point (x, t): dimension 0, codimension 2 — again as you would hope.' },
    xt1: { dim: 0, codim: 1, note: 'The pathology: V(xt − 1) is a closed point, but it is codimension 1, because (0) ⊂ (xt − 1) is a maximal chain.' },
  }
  const f = facts[sel]

  return (
    <WidgetFrame
      title="Dimension and codimension on Spec k[x]₍ₓ₎[t] (Figure 11.2)"
      onReset={() => { setSel('xt1'); setShowCurve(true) }}
      caption={
        <>
          <M>{String.raw`\Spec k[x]_{(x)}`}</M> is only a germ of the line at the origin: two
          points, the origin and the generic point. Crossing it with the{' '}
          <M>{String.raw`t`}</M>-line gives a surface so thin that{' '}
          <M>{String.raw`V(xt-1)`}</M> has nowhere to specialise — it misses{' '}
          <M>{String.raw`V(x)`}</M> entirely, and every other point of{' '}
          <M>{String.raw`\Spec k[x]_{(x)}`}</M> has been thrown away.
        </>
      }
    >
      <Row>
        <Choice
          value={sel}
          onChange={setSel}
          options={[
            { value: 'zero', label: '(0)' },
            { value: 't', label: '(t)' },
            { value: 'xt', label: '(x, t)' },
            { value: 'xt1', label: '(xt − 1)' },
          ]}
        />
        <Toggle label="draw the surface" value={showCurve} onChange={setShowCurve} />
      </Row>
      {showCurve && (
        <Plot xDomain={[-0.55, 1.6]} yDomain={[-3, 3]} height={250}>
          <rect x={26} y={26} width={120} height={198} fill="#f5f5f4" stroke="#57534e" strokeWidth={1} />
          <Seg from={[0, -3]} to={[0, 3]} stroke={sel === 'xt' || sel === 't' || sel === 'zero' ? '#57534e' : '#0f766e'} width={2} />
          <Curve f={(x) => (x > 0.02 ? 1 / (12 * x) : NaN)} stroke={sel === 'xt1' ? '#7c3aed' : '#a8a29e'} width={2.2} />
          <Curve f={(x) => (x > 0.02 ? -1 / (12 * x) : NaN)} stroke={sel === 'xt1' ? '#7c3aed' : '#a8a29e'} width={2.2} />
          {sel === 't' && <Seg from={[-0.5, 0]} to={[0.35, 0]} stroke="#7c3aed" width={2.4} />}
          {sel === 'xt' && <Dot x={0} y={0} r={5} fill="#7c3aed" />}
          <Note x={0.42} y={2.1}>V(xt − 1)</Note>
          <Note x={0.06} y={-2.6}>V(x)</Note>
        </Plot>
      )}
      <Diagram
        nodes={[
          { id: 'xt', at: [1, 0], label: '(x, t)' },
          { id: 't', at: [0, 1], label: '(t)' },
          { id: 'u', at: [2, 1], label: '(xt − 1)' },
          { id: 'z', at: [1, 2], label: '(0)' },
        ]}
        arrows={[
          { from: 't', to: 'xt' },
          { from: 'z', to: 't' },
          { from: 'z', to: 'u' },
        ]}
      />
      <Row>
        <Readout label="dim" value={f.dim} />
        <Readout label="codim" value={f.codim} />
        <Readout label="dim + codim" value={f.dim + f.codim} />
        <Readout label="dim A" value={2} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">{f.note}</p>
    </WidgetFrame>
  )
}

/* ----------------------------------------------------------------- 11.3.11 --
 * Algebraic Hartogs's Lemma.
 */

const HARTOGS = [
  { value: 'poly', label: 'x² + y', pole: 'nowhere', inA: true, blurb: 'A polynomial: no poles at all, so of course it lies in A.' },
  { value: 'invx', label: '1 / x', pole: 'the curve x = 0', inA: false, blurb: 'A pole along a codimension 1 locus. Hartogs cannot save this one, and indeed 1/x ∉ k[x, y].' },
  { value: 'xovery', label: 'x / y', pole: 'the curve y = 0', inA: false, blurb: 'Again a codimension 1 pole, even though the function looks harmless at the origin from some directions.' },
  { value: 'punct', label: '(x² + y²) / (x² + y²)', pole: 'nowhere (it is 1)', inA: true, blurb: 'The point of the lemma: to check membership in A you only ever have to look at the codimension 1 points.' },
]

export function HartogsWidget() {
  const [w, setW] = useState('invx')
  const c = HARTOGS.find((x) => x.value === w)!
  return (
    <WidgetFrame
      title="Where can a rational function go wrong?"
      onReset={() => setW('invx')}
      caption={
        <>
          On a Noetherian normal scheme, badness is always visible in codimension 1. There is no
          rational function on <M>{String.raw`\A^2`}</M> whose only trouble is at the origin —
          that is the algebraic shadow of Hartogs’s theorem in several complex variables.
        </>
      }
    >
      <Row>
        <Choice value={w} onChange={setW} options={HARTOGS.map((x) => ({ value: x.value, label: x.label }))} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.0, 2.4]} height={220}>
        <Axes grid xLabel="x" yLabel="y" />
        {w === 'invx' && <Seg from={[0, -2.0]} to={[0, 2.4]} stroke="#e11d48" width={3} />}
        {w === 'xovery' && <Seg from={[-2.4, 0]} to={[2.4, 0]} stroke="#e11d48" width={3} />}
        {(w === 'poly' || w === 'punct') && <Note x={-1.0} y={1.6}>no pole locus</Note>}
      </Plot>
      <Row>
        <Readout label="pole locus" value={c.pole} />
        <Readout label={<M>{String.raw`\in A = k[x,y]?`}</M>} value={c.inA ? 'yes' : 'no'} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">{c.blurb}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.4.A --
 * Figure 11.3: codimension in the total space vs base + fiber.
 */

export function FiberCodimensionWidget() {
  const [cq, setCq] = useState(1)
  const [cp, setCp] = useState(1)
  const [flat, setFlat] = useState(true)
  const bound = cq + cp
  const actual = flat ? bound : Math.max(0, bound - 1)

  return (
    <WidgetFrame
      title="Codimension in the total space (Figure 11.3)"
      onReset={() => { setCq(1); setCp(1); setFlat(true) }}
      caption={
        <>
          The inequality of Exercise 11.4.A always holds. Equality is the “expected” behaviour
          and does hold for flat morphisms (Proposition 24.5.6); switch the toggle to see the
          other possibility, where the fiber is bigger than it should be and the point in the
          total space is therefore <em>less</em> deep than the naive count suggests.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\codim_Y q`}</M>} value={cq} onChange={setCq} min={0} max={3} />
        <Slider label={<M>{String.raw`\codim_{\pi^{-1}(q)} p`}</M>} value={cp} onChange={setCp} min={0} max={3} />
        <Toggle label="fibers of expected size" value={flat} onChange={setFlat} />
      </Row>
      <Plot xDomain={[-1, 5]} yDomain={[-1.6, 3.4]} height={250}>
        {[0.4, 1.3, 2.2, 3.1, 4.0].map((x, i) => (
          <Seg key={i} from={[x, 0.4]} to={[x + 0.15, 3.0]} stroke={x === 2.2 ? '#7c3aed' : '#a8a29e'} width={x === 2.2 ? 2.2 : 1.1} />
        ))}
        <Seg from={[0.3, 3.0]} to={[4.25, 3.05]} stroke="#57534e" width={1.2} />
        <Seg from={[0.4, 0.4]} to={[4.05, 0.45]} stroke="#57534e" width={1.2} />
        <Dot x={2.27} y={1.8} r={7} fill="#7c3aed" label="p" />
        <Seg from={[2.3, 0.2]} to={[2.3, -0.75]} stroke="#57534e" width={1.2} arrow />
        <Seg from={[0.2, -1.0]} to={[4.4, -1.0]} stroke="#57534e" width={1.2} />
        <Dot x={2.3} y={-1.0} r={4.5} fill="#1c1917" label="q" labelDx={5} labelDy={14} />
        <Note x={1.9} y={3.25}>π⁻¹(q)</Note>
      </Plot>
      <Row>
        <Readout label="bound" value={bound} />
        <Readout label={<M>{String.raw`\codim_X p`}</M>} value={actual} />
        <Readout label="inequality" value={actual <= bound ? '✓ holds' : '✗'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.4.2 --
 * Upper semicontinuity of fiber dimension, on the standard example.
 */

export function SemicontinuityWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(0.6)

  const nearZero = Math.abs(a) < 0.06
  const bZero = Math.abs(b) < 0.06
  const fiberDim = nearZero ? (bZero ? 1 : -1) : 0
  const y0 = nearZero ? 0 : b / a

  return (
    <WidgetFrame
      title="Fiber dimension jumps up on a closed subset"
      onReset={() => { setA(1); setB(0.6) }}
      caption={
        <>
          The map <M>{String.raw`\Spec k[x,y] \to \Spec k[x,z]`}</M> sending{' '}
          <M>{String.raw`(x,z) \mapsto (x, xy)`}</M>. Over the open set{' '}
          <M>{String.raw`x \ne 0`}</M> every fiber is a single point. Slide{' '}
          <M>{String.raw`x`}</M> to zero: at the origin the fiber blows up to a whole line
          (dimension 1), and everywhere else on the line <M>{String.raw`x=0`}</M> the fiber
          becomes empty. The dimension function jumps <em>up</em> on a closed subset, and never
          down: that is upper semicontinuity.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`x`}</M>} value={a} onChange={setA} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`z`}</M>} value={b} onChange={setB} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-center text-[11.5px] uppercase tracking-wide text-stone-500">source: the xy-plane</p>
          <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.4, 2.4]} height={220} width={300}>
            <Axes grid xLabel="x" yLabel="y" />
            {fiberDim === 1 && <Seg from={[0, -2.4]} to={[0, 2.4]} stroke="#7c3aed" width={3} />}
            {fiberDim === 0 && Math.abs(y0) < 2.4 && <Dot x={a} y={y0} r={5} fill="#7c3aed" />}
          </Plot>
        </div>
        <div>
          <p className="mb-1 text-center text-[11.5px] uppercase tracking-wide text-stone-500">target: the xz-plane</p>
          <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.4, 2.4]} height={220} width={300}>
            <Axes grid xLabel="x" yLabel="z" />
            <Seg from={[0, -2.4]} to={[0, 2.4]} stroke="#e7e5e4" width={6} />
            <Dot x={a} y={b} r={5} fill="#0f766e" label="q" />
          </Plot>
        </div>
      </div>
      <Row>
        <Readout label="fiber" value={fiberDim === 1 ? 'the whole y-line' : fiberDim === 0 ? `the point y = ${y0.toFixed(2)}` : 'empty'} />
        <Readout label="fiber dimension" value={fiberDim === -1 ? '∅' : fiberDim} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 11.3.I --
 * A system of parameters: d equations cutting out a point, and no fewer.
 */

export function SystemOfParametersWidget() {
  const [g, setG] = useState(0)
  const eqs = ['x', 'y', 'z']
  const dim = Math.max(0, 3 - g)

  return (
    <WidgetFrame
      title="Cutting a point out with d equations"
      onReset={() => setG(0)}
      caption={
        <>
          In a <M>{String.raw`d`}</M>-dimensional Noetherian local ring you can always find{' '}
          <M>{String.raw`d`}</M> elements whose common zero locus is the closed point, and you
          can never do it with fewer — that is the content of Exercise 11.3.I, and the reason
          such a collection is called a <em>system of parameters</em>.
        </>
      }
    >
      <Row>
        <Slider label="equations imposed" value={g} onChange={setG} min={0} max={3} />
        <Readout label={<M>{String.raw`\ell`}</M>} value={g} />
        <Readout label={<M>{String.raw`\dim V(g_1,\dots,g_\ell)`}</M>} value={dim} />
        <Readout label="Krull bound" value={`codim ≤ ${g}`} />
      </Row>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px]">
        {eqs.map((e, i) => (
          <span
            key={e}
            className={`rounded px-2 py-0.5 ring-1 ${i < g ? 'bg-violet-100 ring-violet-300' : 'bg-stone-50 text-stone-400 ring-stone-200'}`}
          >
            {e} = 0
          </span>
        ))}
        <span className="ml-2 text-stone-600">
          ⟶ {dim === 0 ? 'the origin {[m]}' : dim === 1 ? 'a line' : dim === 2 ? 'a plane' : 'all of A³'}
        </span>
      </div>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.6, 1.8]} height={200}>
        {g <= 1 && (
          <ParamCurve
            x={(t) => 1.7 * Math.cos(t)}
            y={(t) => 0.55 * Math.sin(t)}
            t0={0}
            t1={2 * Math.PI}
            stroke="#a78bfa"
            dash="4 3"
            closed
          />
        )}
        {g === 1 && <Seg from={[-1.9, -0.2]} to={[1.9, 0.5]} stroke="#7c3aed" width={2} />}
        {g === 2 && <Seg from={[-1.0, -0.9]} to={[1.0, 0.9]} stroke="#7c3aed" width={2} />}
        {g === 3 && <Dot x={0} y={0} r={6} fill="#7c3aed" />}
        {g === 0 && <Note x={-1.4} y={1.3}>all of Spec A</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------- 11.5 ---
 * The m-adic filtration of an Artinian local ring.
 */

export function ArtinianFiltrationWidget() {
  const [N, setN] = useState(3)
  const [k, setK] = useState(0)
  // A = k[x,y]/m^N with m = (x,y);  dim_k m^i/m^{i+1} = i+1  for i < N
  const layers = Array.from({ length: N }, (_, i) => ({ i, d: i + 1 }))
  const shown = Math.min(k, N)

  return (
    <WidgetFrame
      title="Why a Noetherian ring with one prime is Artinian"
      onReset={() => { setN(3); setK(0) }}
      caption={
        <>
          With <M>{String.raw`A = k[x,y]/\fm^N`}</M> the only prime is{' '}
          <M>{String.raw`\fm = (x,y)`}</M>, and <M>{String.raw`\fm^N = (0)`}</M>. The
          filtration <M>{String.raw`A \supset \fm \supset \cdots \supset \fm^N = (0)`}</M> has
          finite-dimensional quotients, so it has finite length: a descending chain of ideals
          cannot go on forever.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`N`}</M>} value={N} onChange={(v) => { setN(v); setK(Math.min(k, v)) }} min={1} max={6} />
        <Slider label="peel off layers" value={shown} onChange={setK} min={0} max={N} />
        <Readout label={<M>{String.raw`\dim_k A`}</M>} value={layers.reduce((s, l) => s + l.d, 0)} />
      </Row>
      <div className="mt-2 space-y-1">
        {layers.map((l) => (
          <div key={l.i} className="flex items-center gap-2 text-[12.5px]">
            <span className="w-24 text-stone-600">
              <M>{String.raw`\fm^{${l.i}}/\fm^{${l.i + 1}}`}</M>
            </span>
            <span
              className={`h-3 rounded ${l.i >= shown ? 'bg-violet-400' : 'bg-stone-200'}`}
              style={{ width: `${l.d * 26}px` }}
            />
            <span className="font-mono text-[12px] text-stone-700">dim {l.d}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12.5px] text-stone-600">
        Each layer is a finite-dimensional <M>{String.raw`(A/\fm)`}</M>-vector space, hence
        Artinian; Exercise 11.5.C then propagates that up the filtration to{' '}
        <M>{String.raw`A`}</M> itself.
      </p>
    </WidgetFrame>
  )
}
