/**
 * Interactive machinery for Chapter 15.
 *
 * Every widget here is self-contained, deterministic, and uses only the shared
 * widget kit plus plain SVG.  They are all reached through collapsed <Expand>
 * panels, so the straight-down-the-page reading of the book is untouched.
 */
import { useState } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Curve, ParamCurve, Dot, Seg, Note, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const BAR_A = '#7c3aed'
const BAR_B = '#0d9488'

function Bars({
  labels, series, height = 150, max,
}: {
  labels: string[]
  series: { name: string; color: string; values: number[] }[]
  height?: number
  max?: number
}) {
  const n = labels.length
  const W = 460
  const padL = 30, padB = 34, padT = 16
  const top = max ?? Math.max(1, ...series.flatMap((s) => s.values))
  const slot = (W - padL - 10) / n
  const bw = Math.max(4, (slot - 8) / series.length)
  const y = (v: number) => height - padB - (v / top) * (height - padB - padT)
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
      <line x1={padL} y1={height - padB} x2={W - 6} y2={height - padB} stroke="#78716c" strokeWidth={1} />
      {series.map((s, si) =>
        s.values.map((v, i) => (
          <rect
            key={`${s.name}-${i}`}
            x={padL + i * slot + 4 + si * bw}
            y={y(v)}
            width={bw - 1.5}
            height={Math.max(0, height - padB - y(v))}
            fill={s.color}
            opacity={0.85}
          />
        )),
      )}
      {labels.map((l, i) => (
        <text key={l} x={padL + i * slot + slot / 2} y={height - padB + 13} fontSize={9.5} textAnchor="middle" fill="#57534e">
          {l}
        </text>
      ))}
      {series.map((s, si) => (
        <g key={s.name}>
          <rect x={padL + si * 130} y={height - 14} width={9} height={9} fill={s.color} opacity={0.85} />
          <text x={padL + si * 130 + 13} y={height - 6} fontSize={10} fill="#44403c">{s.name}</text>
        </g>
      ))}
      <text x={4} y={padT + 4} fontSize={9.5} fill="#a8a29e">dim</text>
    </svg>
  )
}

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

/* ---------------------------------------------- 15.1  charts, gluing, D(f) */

export function ProjChartsWidget() {
  const [u, setU] = useState(1.5)
  const [showOverlap, setShowOverlap] = useState(true)
  const inD1 = Math.abs(u) > 1e-6
  const v = inD1 ? 1 / u : NaN

  return (
    <WidgetFrame
      title="Two distinguished opens of Proj k[x₀,x₁]"
      onReset={() => { setU(1.5); setShowOverlap(true) }}
      caption={
        <>
          The upper line is <M>{String.raw`D(x_0) = \Spec k[x_1/x_0]`}</M>, the lower one is{' '}
          <M>{String.raw`D(x_1) = \Spec k[x_0/x_1]`}</M>. A point of{' '}
          <M>{String.raw`\Proj k[x_0,x_1] = \P^1_k`}</M> lives in one or both. Push{' '}
          <M>{String.raw`u`}</M> towards <M>{String.raw`0`}</M> and the point falls off the lower
          chart; push it out to <M>{String.raw`\pm\infty`}</M> and it falls off the upper one. The
          sheaf <M>{String.raw`\widetilde{M_\bullet}`}</M> is assembled by declaring a module on each
          line and matching them on the overlap <M>{String.raw`D(x_0x_1)`}</M>.
        </>
      }
    >
      <Row>
        <Slider
          label={<M>{String.raw`u = x_1/x_0`}</M>}
          value={u} onChange={setU} min={-4} max={4} step={0.05}
          format={(x) => x.toFixed(2)}
        />
        <Toggle label="mark the overlap D(x₀x₁)" value={showOverlap} onChange={setShowOverlap} />
      </Row>
      <Plot xDomain={[-4.6, 4.6]} yDomain={[-2.4, 2.4]} height={210}>
        <Seg from={[-4.2, 1]} to={[4.2, 1]} stroke="#44403c" />
        <Seg from={[-4.2, -1]} to={[4.2, -1]} stroke="#44403c" />
        {showOverlap && (
          <>
            <Seg from={[-4.2, 1]} to={[-0.12, 1]} stroke="#7c3aed" width={4} />
            <Seg from={[0.12, 1]} to={[4.2, 1]} stroke="#7c3aed" width={4} />
            <Seg from={[-4.2, -1]} to={[-0.12, -1]} stroke="#7c3aed" width={4} />
            <Seg from={[0.12, -1]} to={[4.2, -1]} stroke="#7c3aed" width={4} />
          </>
        )}
        <Dot x={0} y={1} r={3} hollow fill="#a8a29e" />
        <Dot x={0} y={-1} r={3} hollow fill="#a8a29e" />
        <Dot x={u} y={1} r={5} fill="#be123c" label="p" />
        {inD1 && Math.abs(v) < 4.4 && <Dot x={v} y={-1} r={5} fill="#be123c" label="p" />}
        {inD1 && Math.abs(v) < 4.4 && <Seg from={[u, 0.9]} to={[v, -0.9]} stroke="#be123c" dash="3 3" width={1} />}
        <Note x={-4.4} y={1.55}>D(x₀) : coordinate u = x₁/x₀</Note>
        <Note x={-4.4} y={-1.95}>D(x₁) : coordinate v = x₀/x₁</Note>
        <Note x={0.15} y={0.35} fill="#a8a29e">u = 0 is the point [1:0], missing from D(x₁)</Note>
      </Plot>
      <Row>
        <Readout label="p in D(x₀)" value="yes" />
        <Readout label="p in D(x₁)" value={inD1 ? 'yes' : 'no'} />
        <Readout label={<M>{String.raw`v = x_0/x_1`}</M>} value={inD1 ? v.toFixed(3) : '—'} />
        <Readout label="uv" value={inD1 ? '1' : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------------------------------- 15.1.A  stalks */

type StalkKey = 'generic' | 'closed'

export function StalkWidget() {
  const [p, setP] = useState<StalkKey>('closed')
  const [lam, setLam] = useState(2)
  const [tw, setTw] = useState(0)

  const sgn = lam < 0 ? '+' : '-'
  const mag = Math.abs(lam)
  const desc = p === 'generic'
    ? { prime: String.raw`\fp = (0)`, ring: String.raw`k(x_1/x_0)`, stalk: String.raw`k(x_1/x_0)` }
    : {
        prime: String.raw`\fp = (x_1 ${sgn} ${mag}\,x_0)`,
        ring: String.raw`k[x_1/x_0]_{(x_1/x_0 ${sgn} ${mag})}`,
        stalk: String.raw`k[x_1/x_0]_{(x_1/x_0 ${sgn} ${mag})}`,
      }

  return (
    <WidgetFrame
      title="Stalks of M̃• at a homogeneous prime"
      onReset={() => { setP('closed'); setLam(2); setTw(0) }}
      caption={
        <>
          Exercise 15.1.A says the stalk at the point of <M>{String.raw`\Proj S_\bullet`}</M>{' '}
          corresponding to a homogeneous prime <M>{String.raw`\fp \subset S_\bullet`}</M> is{' '}
          <M>{String.raw`((M_\bullet)_\fp)_0`}</M> — localise the whole graded module at{' '}
          <M>{String.raw`\fp`}</M>, then keep only degree <M>{String.raw`0`}</M>. Here{' '}
          <M>{String.raw`S_\bullet = k[x_0,x_1]`}</M> and{' '}
          <M>{String.raw`M_\bullet = S(n)_\bullet`}</M>: twisting moves which fractions are allowed,
          but the stalk is always free of rank one over the local ring.
        </>
      }
    >
      <Row>
        <Choice
          label="point"
          value={p}
          onChange={setP}
          options={[
            { value: 'closed', label: 'closed point' },
            { value: 'generic', label: 'generic point (0)' },
          ]}
        />
        {p === 'closed' && (
          <Slider label={<M>{String.raw`\lambda`}</M>} value={lam} onChange={setLam} min={-3} max={3} step={1} />
        )}
        <Stepper label={<span>twist&nbsp;n</span>} value={tw} onChange={setTw} min={-3} max={3} />
      </Row>
      <div className="space-y-1 rounded bg-white p-2 text-[13px] ring-1 ring-stone-200">
        <p><span className="text-stone-500">homogeneous prime:</span> <M>{desc.prime}</M></p>
        <p><span className="text-stone-500">local ring of Proj at p:</span> <M>{desc.ring}</M></p>
        <p>
          <span className="text-stone-500">stalk of </span>
          <M>{String.raw`\widetilde{S(${tw})_\bullet}`}</M>
          <span className="text-stone-500">:</span>{' '}
          <M>{String.raw`\left((S(${tw})_\bullet)_\fp\right)_0 \iso ${desc.stalk}`}</M>
        </p>
        <p className="text-stone-500">
          A degree-<M>{String.raw`0`}</M> element of <M>{String.raw`(S(${tw})_\bullet)_\fp`}</M> is a
          fraction <M>{String.raw`a/b`}</M> with <M>{String.raw`\deg a - \deg b = ${tw}`}</M> and{' '}
          <M>{String.raw`b \notin \fp`}</M>.
        </p>
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------ 15.1.1  twisted cubic */

export function TwistedCubicWidget() {
  const [t, setT] = useState(0.8)
  const w = 1, x = t, y = t * t, z = t * t * t
  const q1 = w * z - x * y
  const q2 = x * x - w * y
  const q3 = y * y - x * z
  const f = (v: number) => (Math.abs(v) < 1e-12 ? '0' : v.toExponential(1))

  return (
    <WidgetFrame
      title="The twisted cubic as Proj of k[w,x,y,z]/I•"
      onReset={() => setT(0.8)}
      caption={
        <>
          The point <M>{String.raw`[w:x:y:z] = [1:t:t^2:t^3]`}</M> traces the twisted cubic inside{' '}
          <M>{String.raw`\P^3`}</M>. Slide <M>{String.raw`t`}</M>: all three generators of{' '}
          <M>{String.raw`I_\bullet = (wz-xy,\; x^2-wy,\; y^2-xz)`}</M> stay zero, which is what it
          means for the closed subscheme <M>{String.raw`\Proj S_\bullet/I_\bullet`}</M> to contain
          the point. The two curves drawn are the projections{' '}
          <M>{String.raw`(x,y) = (t,t^2)`}</M> and <M>{String.raw`(x,z) = (t,t^3)`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.6} max={1.6} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.8, 1.8]} yDomain={[-2.6, 2.6]} height={230}>
        <Seg from={[-1.8, 0]} to={[1.8, 0]} stroke="#d6d3d1" />
        <Seg from={[0, -2.6]} to={[0, 2.6]} stroke="#d6d3d1" />
        <Curve f={(s) => s * s} stroke="#7c3aed" />
        <Curve f={(s) => s * s * s} stroke="#0d9488" />
        <Dot x={x} y={y} r={5} fill="#7c3aed" label="(x, y)" />
        <Dot x={x} y={z} r={5} fill="#0d9488" label="(x, z)" />
        <Note x={1.05} y={1.55} fill="#7c3aed">y = x²</Note>
        <Note x={-1.75} y={-2.2} fill="#0d9488">z = x³</Note>
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`wz-xy`}</M>} value={f(q1)} />
        <Readout label={<M>{String.raw`x^2-wy`}</M>} value={f(q2)} />
        <Readout label={<M>{String.raw`y^2-xz`}</M>} value={f(q3)} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------- 15.2  the shift M(n)• = M(n+•) */

type ModKey = 'S' | 'quot' | 'ideal'

const DIM: Record<ModKey, (n: number) => number> = {
  S: (n) => (n >= 0 ? n + 1 : 0),
  quot: (n) => (n >= 0 ? 1 : 0),
  ideal: (n) => (n >= 1 ? n : 0),
}

export function GradedShiftWidget() {
  const [mod, setMod] = useState<ModKey>('S')
  const [n, setN] = useState(0)
  const [trunc, setTrunc] = useState(-4)

  const ms: number[] = []
  for (let m = -4; m <= 6; m++) ms.push(m)
  const raw = ms.map((m) => DIM[mod](m))
  const shifted = ms.map((m) => {
    const d = m + n
    return d >= trunc ? DIM[mod](d) : 0
  })

  return (
    <WidgetFrame
      title="Shifting a graded module: M(n)m = Mn+m"
      onReset={() => { setMod('S'); setN(0); setTrunc(-4) }}
      caption={
        <>
          Over <M>{String.raw`S_\bullet = k[x,y]`}</M> the shift <M>{String.raw`M(n)_\bullet`}</M>{' '}
          slides the whole strip of graded pieces <M>{String.raw`n`}</M> steps to the left. The
          truncation slider throws away every piece below a chosen degree: by Exercise 15.1.C the
          associated sheaf <M>{String.raw`\widetilde{M_\bullet}`}</M> never notices, because only
          high degrees are visible after inverting an <M>{String.raw`f`}</M> of positive degree.
        </>
      }
    >
      <Row>
        <Choice
          label="M•"
          value={mod}
          onChange={setMod}
          options={[
            { value: 'S', label: 'S• = k[x,y]' },
            { value: 'quot', label: 'S•/(x)' },
            { value: 'ideal', label: '(x) ⊂ S•' },
          ]}
        />
      </Row>
      <Row>
        <Slider label={<span>twist&nbsp;n</span>} value={n} onChange={setN} min={-4} max={4} />
        <Slider label={<span>discard degrees below</span>} value={trunc} onChange={setTrunc} min={-4} max={5} />
      </Row>
      <Bars
        labels={ms.map((m) => String(m))}
        series={[
          { name: 'dim M(m)', color: BAR_B, values: raw },
          { name: `dim (truncated M(n))(m), n = ${n}`, color: BAR_A, values: shifted },
        ]}
      />
      <Row>
        <Readout label="degree axis" value="m = −4 … 6" />
        <Readout label={<M>{String.raw`\dim M(n)_0`}</M>} value={String(n >= trunc ? DIM[mod](n) : 0)} />
        <Readout label="sheaf changed?" value="no" />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------------- 15.2.A / 15.2.B  the sheaf O(n) */

export function LineBundleWidget() {
  const [n, setN] = useState(2)
  const [m, setM] = useState(1)
  const dim = n >= 0 ? binom(n + m, m) : 0
  const mono = (a: number, b: number) => {
    if (a === 0 && b === 0) return '1'
    const p0 = a === 0 ? '' : a === 1 ? 'x_0' : `x_0^{${a}}`
    const p1 = b === 0 ? '' : b === 1 ? 'x_1' : `x_1^{${b}}`
    return p0 + p1
  }
  const basis =
    m === 1 && n >= 0
      ? Array.from({ length: n + 1 }, (_, i) => mono(n - i, i)).join(',\\; ')
      : ''

  return (
    <WidgetFrame
      title="O(n) on Pᵐ: sections and the transition function"
      onReset={() => { setN(2); setM(1) }}
      caption={
        <>
          <M>{String.raw`\sO(n) = \widetilde{S(n)_\bullet}`}</M> is trivial on every{' '}
          <M>{String.raw`D(x_i)`}</M>, with transition function{' '}
          <M>{String.raw`(x_j/x_i)^n`}</M> from the <M>{String.raw`j`}</M>-th chart to the{' '}
          <M>{String.raw`i`}</M>-th. Its global sections are the degree-<M>{String.raw`n`}</M>{' '}
          homogeneous polynomials, so there are{' '}
          <M>{String.raw`\binom{n+m}{m}`}</M> of them for <M>{String.raw`n \geq 0`}</M> and none at
          all for <M>{String.raw`n < 0`}</M>. Drag <M>{String.raw`n`}</M> below zero and watch the
          space of sections collapse — that is exactly why the resolutions of Theorem 15.3.1 use{' '}
          <M>{String.raw`\sO(-n)`}</M> and why one must twist before Serre&rsquo;s Theorem A bites.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-4} max={6} />
        <Stepper label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={5} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim_A \Gamma(\P^m_A, \sO(n))`}</M>} value={String(dim)} />
        <Readout label="transition function" value={`(x_j/x_i)^${n}`} />
        <Readout label="invertible?" value="yes, for every n" />
      </Row>
      {basis && (
        <p className="rounded bg-white p-2 text-[13px] ring-1 ring-stone-200">
          <span className="text-stone-500">monomial basis on </span>
          <M>{String.raw`\P^1`}</M>
          <span className="text-stone-500">: </span>
          <M>{basis}</M>
        </p>
      )}
      <Bars
        labels={Array.from({ length: 11 }, (_, i) => String(i - 4))}
        series={[{
          name: `dim Γ(Pᵐ, O(k)), m = ${m}`,
          color: BAR_A,
          values: Array.from({ length: 11 }, (_, i) => (i - 4 >= 0 ? binom(i - 4 + m, m) : 0)),
        }]}
        height={130}
      />
    </WidgetFrame>
  )
}

/* ----------------------------------------- 15.2.2  a ring not generated in degree 1 */

export function NoLinearTermsWidget() {
  const [d, setD] = useState(1)
  // S• = k[x,y] with the linear terms removed.
  const dimS = (k: number) => (k === 1 ? 0 : k >= 0 ? k + 1 : 0)
  const ks = Array.from({ length: 8 }, (_, i) => i)
  const veroneseDims = ks.map((k) => dimS(d * k))
  const generatedInDeg1 = d >= 2

  return (
    <WidgetFrame
      title="S• without linear terms, and its Veronese subrings Sd•"
      onReset={() => setD(1)}
      caption={
        <>
          Take <M>{String.raw`S_\bullet = k[x^2,xy,y^2,x^3,x^2y,xy^2,y^3]`}</M>: it is{' '}
          <M>{String.raw`k[x,y]`}</M> with degree <M>{String.raw`1`}</M> emptied out. It is not
          generated in degree <M>{String.raw`1`}</M>, so <M>{String.raw`\sO(1)`}</M> is not defined
          for it. But <M>{String.raw`S_{2\bullet}`}</M> and <M>{String.raw`S_{3\bullet}`}</M> are
          generated in degree <M>{String.raw`1`}</M>, so <M>{String.raw`\sO(2)`}</M> and{' '}
          <M>{String.raw`\sO(3)`}</M> exist — and their &ldquo;difference&rdquo; deserves the name{' '}
          <M>{String.raw`\sO(1)`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<span>Veronese step d</span>} value={d} onChange={setD} min={1} max={4} />
        <Readout label="Sd• generated in degree 1?" value={generatedInDeg1 ? 'yes' : 'no'} />
        <Readout label="so O(d) is" value={generatedInDeg1 ? 'defined' : 'not defined'} />
      </Row>
      <Bars
        labels={ks.map((k) => `${d}·${k}`)}
        series={[{ name: `dim S(d·k), d = ${d}`, color: BAR_A, values: veroneseDims }]}
        height={140}
      />
      <p className="text-[12.5px] text-stone-600">
        Degree <M>{String.raw`1`}</M> of <M>{String.raw`S_\bullet`}</M> is empty, which is the single
        hole that stops <M>{String.raw`S_\bullet`}</M> being generated in degree{' '}
        <M>{String.raw`1`}</M>. Stepping <M>{String.raw`d`}</M> up to <M>{String.raw`2`}</M> steps
        over the hole.
      </p>
    </WidgetFrame>
  )
}

/* --------------------------------------------- 15.3.2  the Hilbert Syzygy Theorem */

export function HilbertSyzygyWidget() {
  const [n, setN] = useState(3)
  const terms = Array.from({ length: n + 1 }, (_, i) => ({ i, rank: binom(n, i) }))
  return (
    <WidgetFrame
      title="A finite resolution by sums of line bundles"
      onReset={() => setN(3)}
      caption={
        <>
          A point of <M>{String.raw`\P^n_k`}</M> is cut out by <M>{String.raw`n`}</M> linear forms,
          and the Koszul complex resolves its structure sheaf by direct sums of{' '}
          <M>{String.raw`\sO(-i)`}</M> with <M>{String.raw`\binom{n}{i}`}</M> summands. Iterating
          Theorem 15.3.1 blindly would give an infinite resolution; the Hilbert Syzygy Theorem says
          it always closes up after at most <M>{String.raw`n`}</M> steps, and here you can watch the
          tail terminate.
        </>
      }
    >
      <Row>
        <Slider label={<span>ambient <M>{String.raw`\P^n`}</M>, n =</span>} value={n} onChange={setN} min={1} max={6} />
        <Readout label="length of resolution" value={String(n)} />
        <Readout label="Hilbert bound" value={`≤ ${n}`} />
      </Row>
      <div className="flex flex-wrap items-center gap-1.5 rounded bg-white p-2 text-[13px] ring-1 ring-stone-200">
        <span className="text-stone-500">0 →</span>
        {terms.slice().reverse().map((t) => (
          <span key={t.i} className="flex items-center gap-1.5">
            <span className="rounded border border-violet-300 bg-violet-50 px-1.5 py-0.5">
              <M>{t.rank === 1 ? String.raw`\sO(-${t.i})` : String.raw`\sO(-${t.i})^{\oplus ${t.rank}}`}</M>
            </span>
            <span className="text-stone-400">→</span>
          </span>
        ))}
        <span className="rounded border border-teal-300 bg-teal-50 px-1.5 py-0.5">
          <M>{String.raw`\sO_Z`}</M>
        </span>
        <span className="text-stone-500">→ 0</span>
      </div>
      <Bars
        labels={terms.map((t) => `O(−${t.i})`)}
        series={[{ name: 'number of summands', color: BAR_A, values: terms.map((t) => t.rank) }]}
        height={130}
      />
    </WidgetFrame>
  )
}

/* -------------------------- 15.3.3–15.3.6  global generation, base loci, linear series */

export function BaseLocusWidget() {
  const [d, setD] = useState(2)
  const [chosen, setChosen] = useState<number[]>([0, 1])
  const [theta, setTheta] = useState(0.9)

  const idx = Array.from({ length: d + 1 }, (_, i) => i)
  const inSeries = idx.filter((i) => chosen.includes(i))
  const toggle = (i: number) =>
    setChosen((c) => (c.includes(i) ? c.filter((j) => j !== i) : [...c, i].sort((a, b) => a - b)))

  const iMin = inSeries.length ? Math.min(...inSeries) : 0
  const iMax = inSeries.length ? Math.max(...inSeries) : d
  const basePt10 = inSeries.length === 0 || iMin > 0   // [1:0], where y = 0
  const basePt01 = inSeries.length === 0 || iMax < d   // [0:1], where x = 0

  const cx = Math.cos(theta), cy = Math.sin(theta)
  const vals = inSeries.map((i) => Math.pow(cx, d - i) * Math.pow(cy, i))
  const fibreRank = vals.some((v) => Math.abs(v) > 1e-9) ? 1 : 0

  const baseText =
    inSeries.length === 0
      ? 'all of P¹'
      : basePt10 && basePt01
        ? '{[1:0], [0:1]}'
        : basePt10
          ? '{[1:0]}'
          : basePt01
            ? '{[0:1]}'
            : '∅'

  return (
    <WidgetFrame
      title="Base points of a linear series on P¹"
      onReset={() => { setD(2); setChosen([0, 1]); setTheta(0.9) }}
      caption={
        <>
          <M>{String.raw`\sL = \sO(d)`}</M> on <M>{String.raw`\P^1_k`}</M>, and{' '}
          <M>{String.raw`V \subset \Gamma(\P^1,\sL)`}</M> spanned by whichever monomials you switch
          on. A base point is a point where every element of <M>{String.raw`V`}</M> vanishes; the
          common factor of the chosen monomials is exactly{' '}
          <M>{String.raw`x^{d-i_{\max}}y^{i_{\min}}`}</M>, so the base locus is visible directly from
          which switches are off at the two ends. When there are no base points, the sections define
          a morphism <M>{String.raw`\P^1 \to \P^{N}`}</M>; otherwise you only get a morphism on the
          base-point-free locus. The last readout is the rank of the map from{' '}
          <M>{String.raw`V`}</M> to the fibre <M>{String.raw`\sL_p/\fm\sL_p`}</M> of Exercise
          15.3.C(a): it drops to <M>{String.raw`0`}</M> exactly at a base point.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`d`}</M>} value={d} onChange={(v) => { setD(v); setChosen((c) => c.filter((i) => i <= v)) }} min={1} max={5} />
        <Slider label={<span>point p, angle</span>} value={theta} onChange={setTheta} min={0} max={Math.PI} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        {idx.map((i) => (
          <Toggle
            key={i}
            label={<M>{String.raw`x^{${d - i}}y^{${i}}`}</M>}
            value={chosen.includes(i)}
            onChange={() => toggle(i)}
          />
        ))}
      </Row>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-0.45, 1.45]} height={190}>
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={Math.PI} stroke="#44403c" width={1.4} />
        <Dot x={1} y={0} r={6} fill={basePt10 ? '#be123c' : '#0d9488'} label="[1:0]" labelDx={-16} labelDy={16} />
        <Dot x={-1} y={0} r={6} fill={basePt01 ? '#be123c' : '#0d9488'} label="[0:1]" labelDx={-10} labelDy={16} />
        <Dot x={0} y={1} r={4} hollow fill="#a8a29e" />
        <Dot x={cx} y={cy} r={5} fill="#7c3aed" label="p" />
        <Note x={-1.45} y={1.28}>real points of P¹, with [1:0] and [0:1] at the ends</Note>
      </Plot>
      <Row>
        <Readout label="dim V" value={String(inSeries.length)} />
        <Readout label="base locus" value={baseText} />
        <Readout label="target" value={inSeries.length ? `P^${inSeries.length - 1}` : '—'} />
        <Readout label="rank of V → fibre at p" value={String(fibreRank)} />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------------------- 15.3.8  Serre's Theorem A */

export function SerreTwistWidget() {
  const [gens, setGens] = useState<number[]>([0, 2, 3])
  const [n, setN] = useState(0)
  const n0 = Math.max(...gens)
  const ok = n >= n0

  const setGen = (i: number, v: number) => setGens((g) => g.map((x, j) => (j === i ? v : x)))

  return (
    <WidgetFrame
      title="Twisting until a sheaf is globally generated"
      onReset={() => { setGens([0, 2, 3]); setN(0) }}
      caption={
        <>
          A finite type quasicoherent sheaf on <M>{String.raw`\Proj S_\bullet`}</M> comes from a
          graded module with finitely many generators, sitting in the degrees marked below. Twisting
          by <M>{String.raw`\sO(n)`}</M> slides every generator down by <M>{String.raw`n`}</M>; once
          they all sit in degree <M>{String.raw`\leq 0`}</M> the degree-<M>{String.raw`0`}</M> part
          of the twisted module already contains generators of every stalk, so{' '}
          <M>{String.raw`\sF(n)`}</M> is finitely globally generated. That threshold is the{' '}
          <M>{String.raw`n_0`}</M> of Serre&rsquo;s Theorem A.
        </>
      }
    >
      <Row>
        {gens.map((g, i) => (
          <Stepper key={i} label={<span>gen {i + 1} in degree</span>} value={g} onChange={(v) => setGen(i, v)} min={-2} max={6} />
        ))}
      </Row>
      <Row>
        <Slider label={<span>twist n</span>} value={n} onChange={setN} min={-3} max={8} />
        <Readout label="n₀ = max generator degree" value={String(n0)} />
        <Readout label="F(n) globally generated?" value={ok ? 'yes' : 'not yet'} />
      </Row>
      <Plot xDomain={[-6, 9]} yDomain={[-1.4, 1.4]} height={150}>
        <Seg from={[-5.6, 0]} to={[8.6, 0]} stroke="#44403c" />
        <Seg from={[0, -1.1]} to={[0, 1.1]} stroke="#be123c" dash="4 3" />
        <Note x={0.2} y={0.95} fill="#be123c">degree 0</Note>
        {gens.map((g, i) => (
          <Dot key={`raw${i}`} x={g} y={0.45} r={4} fill="#a8a29e" />
        ))}
        {gens.map((g, i) => (
          <Dot key={`tw${i}`} x={g - n} y={-0.45} r={5} fill={g - n <= 0 ? '#0d9488' : '#be123c'} />
        ))}
        <Note x={-5.6} y={0.75}>generators of M•</Note>
        <Note x={-5.6} y={-0.95}>generators of M(n)•</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------- 15.4.D  the saturation map */

type SatKey = 'kx' | 'xkx' | 'quot'

export function SaturationWidget() {
  const [key, setKey] = useState<SatKey>('kx')
  const degs = Array.from({ length: 8 }, (_, i) => i - 3)

  const dimM = (n: number) =>
    key === 'kx' ? (n >= 0 ? 1 : 0) : key === 'xkx' ? (n >= 1 ? 1 : 0) : n === 0 || n === 1 ? 1 : 0
  const dimG = (_n: number) => (key === 'quot' ? 0 : 1)

  const verdict = (n: number) => {
    const a = dimM(n), b = dimG(n)
    if (a === b) return 'iso'
    return a < b ? 'not surjective' : 'not injective'
  }

  return (
    <WidgetFrame
      title="The saturation map M• → Γ•(M̃•) can fail both ways"
      onReset={() => setKey('kx')}
      caption={
        <>
          Take <M>{String.raw`S_\bullet = k[x]`}</M>, so that{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> is a single point{' '}
          <M>{String.raw`\Spec k`}</M> and <M>{String.raw`\widetilde{M_\bullet}`}</M> is just the{' '}
          <M>{String.raw`k`}</M>-vector space <M>{String.raw`((M_\bullet)_x)_0`}</M>. For{' '}
          <M>{String.raw`M_\bullet = k[x]`}</M> and <M>{String.raw`M_\bullet = xk[x]`}</M> the sheaf
          is <M>{String.raw`k`}</M> in every degree while the module runs out in low degrees, so the
          map is not surjective there. For <M>{String.raw`M_\bullet = k[x]/(x^2)`}</M> inverting{' '}
          <M>{String.raw`x`}</M> kills everything, so the sheaf is <M>{String.raw`0`}</M> and the map
          is not injective. This is exactly the hint to Exercise 15.4.D(a).
        </>
      }
    >
      <Row>
        <Choice
          label="M•"
          value={key}
          onChange={setKey}
          options={[
            { value: 'kx', label: 'k[x]' },
            { value: 'xkx', label: 'x·k[x]' },
            { value: 'quot', label: 'k[x]/(x²)' },
          ]}
        />
      </Row>
      <table className="w-full table-fixed border-collapse text-[12.5px]">
        <thead>
          <tr className="text-stone-500">
            <th className="border-b border-stone-200 py-1 text-left font-normal">degree n</th>
            {degs.map((n) => (
              <th key={n} className="border-b border-stone-200 py-1 font-mono font-normal">{n}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-1 text-stone-600">dim Mₙ</td>
            {degs.map((n) => <td key={n} className="py-1 text-center font-mono">{dimM(n)}</td>)}
          </tr>
          <tr>
            <td className="py-1 text-stone-600">dim Γₙ(M̃•)</td>
            {degs.map((n) => <td key={n} className="py-1 text-center font-mono">{dimG(n)}</td>)}
          </tr>
          <tr>
            <td className="py-1 text-stone-600">map</td>
            {degs.map((n) => (
              <td
                key={n}
                className={`py-1 text-center text-[10px] ${verdict(n) === 'iso' ? 'text-teal-700' : 'text-rose-700'}`}
              >
                {verdict(n) === 'iso' ? 'iso' : verdict(n) === 'not surjective' ? 'not onto' : 'not 1–1'}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </WidgetFrame>
  )
}

/* --------------------------------- 15.4.4 / 15.4.J  recovering S• only up to saturation */

type RingKey = 'poly' | 'quartic'

export function SaturatedRingWidget() {
  const [key, setKey] = useState<RingKey>('quartic')
  const ns = Array.from({ length: 7 }, (_, i) => i)
  // S• = k[x,y]: dim Sn = n+1.  S• = k[s⁴,s³t,st³,t⁴]: dim Sn = 4n+1 except n = 1, where it is 4.
  const dimS = (n: number) => (key === 'poly' ? n + 1 : n === 1 ? 4 : 4 * n + 1)
  const dimG = (n: number) => (key === 'poly' ? n + 1 : 4 * n + 1)
  const firstAgree = key === 'poly' ? 0 : 2

  return (
    <WidgetFrame
      title="S• versus its saturation ⊕n≥0 Γ(X, O(n))"
      onReset={() => setKey('quartic')}
      caption={
        <>
          The rational quartic <M>{String.raw`S_\bullet = k[s^4,s^3t,st^3,t^4]`}</M> (each generator
          in degree <M>{String.raw`1`}</M>) has <M>{String.raw`\Proj S_\bullet \iso \P^1`}</M>, but
          in degree <M>{String.raw`1`}</M> it is missing the section{' '}
          <M>{String.raw`s^2t^2`}</M> that <M>{String.raw`\Gamma(X,\sO(1))`}</M> has. From{' '}
          <M>{String.raw`(\Proj S_\bullet, \sO(1))`}</M> you cannot recover{' '}
          <M>{String.raw`S_\bullet`}</M> — you recover the taller bars, its saturation. Exercise
          15.4.D(b) is the statement that the two rows agree from some degree on; here they agree
          from degree <M>{String.raw`2`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label="S•"
          value={key}
          onChange={setKey}
          options={[
            { value: 'quartic', label: 'k[s⁴,s³t,st³,t⁴]' },
            { value: 'poly', label: 'k[x,y]' },
          ]}
        />
        <Readout label="Proj S•" value="P¹" />
        <Readout label="agree from degree" value={String(firstAgree)} />
      </Row>
      <Bars
        labels={ns.map((n) => `n=${n}`)}
        series={[
          { name: 'dim Sn', color: BAR_A, values: ns.map(dimS) },
          { name: 'dim Γ(X, O(n))', color: BAR_B, values: ns.map(dimG) },
        ]}
        height={160}
      />
    </WidgetFrame>
  )
}

/* ---------------------------------------------- 15.4.I  the adjunction, counted */

export function AdjunctionCountWidget() {
  const [a, setA] = useState(1)
  const [d, setD] = useState(2)
  const dimHom = Math.max(0, d + a + 1)
  return (
    <WidgetFrame
      title="Hom(M•, Γ•F) ≅ Hom(M̃•, F), one example at a time"
      onReset={() => { setA(1); setD(2) }}
      caption={
        <>
          Take <M>{String.raw`X = \P^1_k`}</M>, <M>{String.raw`M_\bullet = S(-a)_\bullet`}</M>{' '}
          (free on one generator in degree <M>{String.raw`a`}</M>) and{' '}
          <M>{String.raw`\sF = \sO(d)`}</M>. A graded map out of a free module is just the image of
          the generator, so the left side is{' '}
          <M>{String.raw`(\Gamma_\bullet \sO(d))_a = \Gamma(\P^1, \sO(d+a))`}</M>. On the right,{' '}
          <M>{String.raw`\widetilde{S(-a)_\bullet} = \sO(-a)`}</M> and{' '}
          <M>{String.raw`\Hom(\sO(-a),\sO(d)) = \Gamma(\P^1,\sO(d+a))`}</M>. The two counts move
          together no matter how you turn the dials — that is the adjunction of Exercise 15.4.I in
          miniature.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={5} />
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={-5} max={5} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim \Hom(M_\bullet, \Gamma_\bullet\sF)`}</M>} value={String(dimHom)} />
        <Readout label={<M>{String.raw`\dim \Hom(\widetilde{M_\bullet}, \sF)`}</M>} value={String(dimHom)} />
        <Readout label="equal?" value="always" />
      </Row>
      <Bars
        labels={Array.from({ length: 9 }, (_, i) => `d=${i - 4}`)}
        series={[
          { name: 'Hom(M•, Γ•F)', color: BAR_A, values: Array.from({ length: 9 }, (_, i) => Math.max(0, i - 4 + a + 1)) },
          { name: 'Hom(M̃•, F)', color: BAR_B, values: Array.from({ length: 9 }, (_, i) => Math.max(0, i - 4 + a + 1)) },
        ]}
        height={140}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------- the book's diagram on page 417 -- */

/**
 * The triangle of §15.4: `~` from graded modules to quasicoherent sheaves, `Γ•`
 * back to *saturated* graded modules (an equivalence), and the saturate/forget
 * adjunction between the two module categories.
 */
export function AdjunctionDiagram() {
  return (
    <svg viewBox="0 0 480 216" className="mx-auto my-4 block h-auto w-full" style={{ maxWidth: 480 }} role="img" aria-label="graded modules, quasicoherent sheaves and saturated graded modules">
      <defs>
        <marker id="ch15adjhead" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#44403c" />
        </marker>
      </defs>
      <text x="300" y="20" fontSize="14" textAnchor="middle" fontFamily="ui-serif, Georgia, serif" fill="#1c1917">
        graded S•-modules
      </text>
      <text x="66" y="112" fontSize="14" textAnchor="middle" fontFamily="ui-serif, Georgia, serif" fontStyle="italic" fill="#1c1917">
        QCoh
      </text>
      <text x="104" y="116" fontSize="9.5" textAnchor="middle" fontFamily="ui-serif, Georgia, serif" fill="#1c1917">
        Proj S•
      </text>
      <text x="300" y="206" fontSize="14" textAnchor="middle" fontFamily="ui-serif, Georgia, serif" fill="#1c1917">
        saturated graded S•-modules
      </text>

      <line x1="238" y1="30" x2="118" y2="96" stroke="#44403c" strokeWidth="1.2" markerEnd="url(#ch15adjhead)" />
      <text x="176" y="53" fontSize="11" textAnchor="middle" fill="#57534e">∼</text>

      <line x1="118" y1="128" x2="216" y2="186" stroke="#44403c" strokeWidth="1.2" markerEnd="url(#ch15adjhead)" />
      <text x="150" y="141" fontSize="10.5" textAnchor="middle" fill="#57534e">equivalence</text>
      <text x="186" y="180" fontSize="11" textAnchor="middle" fill="#57534e">Γ•</text>

      <path d="M292,30 C268,80 268,140 292,186" fill="none" stroke="#44403c" strokeWidth="1.2" markerEnd="url(#ch15adjhead)" />
      <text x="252" y="112" fontSize="10.5" textAnchor="middle" fill="#57534e">saturate</text>

      <path d="M330,186 C354,140 354,80 330,30" fill="none" stroke="#44403c" strokeWidth="1.2" markerEnd="url(#ch15adjhead)" />
      <text x="382" y="112" fontSize="10.5" textAnchor="middle" fill="#57534e">forget</text>
    </svg>
  )
}
