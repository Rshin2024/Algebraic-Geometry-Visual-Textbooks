import { useState } from 'react'
import {
  M, MD, Section, Exercise, Remark, C, Expand, Fig, Ref, Cite, Stars,
  WidgetFrame, Row, Slider, Choice, Stepper, Readout, Toggle,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ----------------------------------------------------------------- widgets -- */

/** §22.4.1: the two affine charts of Bl_(0,0) A², and the exceptional divisor in each. */
function ChartsWidget() {
  const [patch, setPatch] = useState<'s' | 't'>('t')
  const [a, setA] = useState(1)
  const [b, setB] = useState(0.6)

  // s-patch: coordinates (y, s), x = sy, E = {y = 0}
  // t-patch: coordinates (x, t), y = xt, E = {x = 0}
  const onE = patch === 's' ? Math.abs(a) < 1e-9 : Math.abs(a) < 1e-9
  const img: [number, number] = patch === 's' ? [b * a, a] : [a, a * b]
  const R = 2.2
  const fmt = (v: number) => (Math.abs(v) < 5e-4 ? '0' : v.toFixed(2))

  return (
    <WidgetFrame
      title="The two patches of the blow-up of the plane"
      onReset={() => { setPatch('t'); setA(1); setB(0.6) }}
      caption={
        <>
          On <M>{String.raw`[X, Y] = [s, 1]`}</M> the relation{' '}
          <M>{String.raw`xY - yX = 0`}</M> reads <M>{String.raw`x = sy`}</M>, so the patch is{' '}
          <M>{String.raw`\Spec k[y, s]`}</M> and the ideal <M>{String.raw`(x, y) = (sy, y) = (y)`}</M>{' '}
          is principal: <M>{String.raw`E`}</M> is cut out by <M>{String.raw`y`}</M>. On{' '}
          <M>{String.raw`[1, t]`}</M> everything is the mirror image and{' '}
          <M>{String.raw`E`}</M> is cut out by <M>{String.raw`x`}</M>. Both patches are copies of{' '}
          <M>{String.raw`\A^2`}</M>, which is why the blow-up is smooth.
        </>
      }
    >
      <Row>
        <Choice
          value={patch}
          onChange={setPatch}
          options={[
            { value: 's', label: '[X,Y] = [s,1]' },
            { value: 't', label: '[X,Y] = [1,t]' },
          ]}
        />
        <Readout label="chart" value={<M>{patch === 's' ? String.raw`\Spec k[y,s]` : String.raw`\Spec k[x,t]`}</M>} />
        <Readout label="E is cut out by" value={<M>{patch === 's' ? 'y' : 'x'}</M>} />
      </Row>
      <Row>
        <Slider
          label={<M>{patch === 's' ? 'y' : 'x'}</M>}
          value={a} onChange={setA} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)}
        />
        <Slider
          label={<M>{patch === 's' ? 's' : 't'}</M>}
          value={b} onChange={setB} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)}
        />
        <Readout label="image in A²" value={`(${fmt(img[0])}, ${fmt(img[1])})`} />
        <Readout label="on E?" value={onE ? 'yes' : 'no'} />
      </Row>
      <div className="flex flex-wrap items-start justify-center gap-2">
        <Plot xDomain={[-R, R]} yDomain={[-R, R]} width={250} height={230}>
          <Axes grid xLabel={patch === 's' ? 'y' : 'x'} yLabel={patch === 's' ? 's' : 't'} />
          <Seg from={[0, -R]} to={[0, R]} stroke="#b45309" width={2.4} />
          <Dot x={a} y={b} r={4.5} fill="#0d9488" />
          <Note x={0.12} y={R - 0.3} fill="#b45309">E</Note>
        </Plot>
        <Plot xDomain={[-R, R]} yDomain={[-R, R]} width={250} height={230}>
          <Axes grid xLabel="x" yLabel="y" />
          <Dot x={0} y={0} r={4} fill="#b45309" />
          <Dot x={img[0]} y={img[1]} r={4.5} fill="#0d9488" />
          <Note x={-R + 0.1} y={R - 0.3}>β(chart point)</Note>
        </Plot>
      </div>
    </WidgetFrame>
  )
}

/** Figure 22.1 made manipulable: total and proper transforms in the chart y = xt. */
function ProperTransformWidget() {
  const [which, setWhich] = useState<'node' | 'parab' | 'cusp'>('node')
  const [showTotal, setShowTotal] = useState(true)

  const R = 2.2
  const data = {
    node: {
      label: '22.4.3',
      eq: String.raw`y^2 = x^3 + x^2`,
      total: String.raw`x^2 t^2 - x^3 - x^2 = x^2\,(t^2 - x - 1)`,
      proper: String.raw`t^2 - x - 1 = 0`,
      mult: 2,
      meets: 't = ±1',
      // upstairs: x = t^2 - 1
      up: (t: number): [number, number] => [t * t - 1, t],
    },
    parab: {
      label: '22.4.B',
      eq: String.raw`y = x^2 - x`,
      total: String.raw`x t - x^2 + x = x\,(t - x + 1)`,
      proper: String.raw`t - x + 1 = 0`,
      mult: 1,
      meets: 't = −1',
      up: (t: number): [number, number] => [t + 1, t],
    },
    cusp: {
      label: '22.4.C',
      eq: String.raw`y^2 = x^3`,
      total: String.raw`x^2 t^2 - x^3 = x^2\,(t^2 - x)`,
      proper: String.raw`t^2 - x = 0`,
      mult: 2,
      meets: 't = 0 (tangentially)',
      up: (t: number): [number, number] => [t * t, t],
    },
  }[which]

  const down = (x: number) => {
    if (which === 'node') { const v = x * x * x + x * x; return v < 0 ? NaN : Math.sqrt(v) }
    if (which === 'cusp') { const v = x * x * x; return v < 0 ? NaN : Math.sqrt(v) }
    return x * x - x
  }

  return (
    <WidgetFrame
      title="Figure 22.1, chart by chart"
      onReset={() => { setWhich('node'); setShowTotal(true) }}
      caption={
        <>
          The three columns of Figure 22.1 are the three curves below. Downstairs is{' '}
          <M>{String.raw`C \subset \A^2`}</M>; upstairs is the chart{' '}
          <M>{String.raw`\Spec k[x,t]`}</M> of <M>{String.raw`\operatorname{Bl}_{(0,0)}\A^2`}</M>{' '}
          with <M>{String.raw`y = xt`}</M>, in which <M>{String.raw`E`}</M> is the vertical line{' '}
          <M>{String.raw`x = 0`}</M>. Note that <M>{String.raw`t = y/x`}</M> is exactly the slope of
          the line joining the point to the origin, so where{' '}
          <M>{String.raw`\widetilde{C}`}</M> crosses <M>{String.raw`E`}</M> you read off the tangent
          directions of <M>{String.raw`C`}</M> at the origin.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'node', label: '§22.4.3 node' },
            { value: 'parab', label: '22.4.B  y = x²−x' },
            { value: 'cusp', label: '22.4.C  cusp' },
          ]}
        />
        <Toggle label="show the total transform" value={showTotal} onChange={setShowTotal} />
      </Row>
      <div className="grid gap-1">
        <MD>{String.raw`C:\ ${data.eq}`}</MD>
        <MD>{String.raw`\beta^{-1}C:\ ${data.total} = 0`}</MD>
        <MD>{String.raw`\widetilde{C}:\ ${data.proper}`}</MD>
      </div>
      <Row>
        <Readout label="multiplicity of E" value={data.mult} />
        <Readout label="C̃ ∩ E" value={data.meets} />
      </Row>
      <div className="flex flex-wrap items-start justify-center gap-2">
        <Plot xDomain={[-R, R]} yDomain={[-R, R]} width={250} height={230}>
          <Axes grid xLabel="x" yLabel="t" />
          {showTotal && <Seg from={[0, -R]} to={[0, R]} stroke="#b45309" width={data.mult === 2 ? 4 : 2.4} />}
          {!showTotal && <Seg from={[0, -R]} to={[0, R]} stroke="#e7e5e4" width={2} />}
          <ParamCurve x={(t) => data.up(t)[0]} y={(t) => data.up(t)[1]} t0={-R} t1={R} stroke="#7c3aed" width={2} />
          <Note x={0.12} y={R - 0.3} fill="#b45309">E{data.mult === 2 ? ' (mult 2)' : ''}</Note>
          <Note x={-R + 0.1} y={-R + 0.2}>Bl₍₀,₀₎ A²</Note>
        </Plot>
        <Plot xDomain={[-R, R]} yDomain={[-R, R]} width={250} height={230}>
          <Axes grid xLabel="x" yLabel="y" />
          <Curve f={down} stroke="#7c3aed" />
          {which !== 'parab' && <Curve f={(x) => -down(x)} stroke="#7c3aed" />}
          <Dot x={0} y={0} r={4} fill="#b45309" />
          <Note x={-R + 0.1} y={-R + 0.2}>A²</Note>
        </Plot>
      </div>
    </WidgetFrame>
  )
}

/** Exercise 22.4.D: resolving y² = x^{n+1} by repeated blow-ups. */
function AnResolutionWidget() {
  const [n, setN] = useState(5)

  const steps: { eq: string; note: string }[] = []
  let m = n
  let count = 0
  while (m >= 1) {
    steps.push({
      eq: String.raw`y^2 = x^{${m + 1}}`,
      note: m === 1 ? 'a node (A₁)' : m === 2 ? 'a cusp (A₂)' : `an A${m} singularity`,
    })
    m -= 2
    count += 1
  }
  steps.push({
    eq: m === 0 ? String.raw`y^2 = x` : String.raw`y^2 = 1`,
    note: m === 0 ? 'regular: a smooth parabola' : 'regular: two disjoint branches',
  })

  return (
    <WidgetFrame
      title="Resolving y² = xⁿ⁺¹ one blow-up at a time"
      onReset={() => setN(5)}
      caption={
        <>
          In the chart <M>{String.raw`y = xt`}</M> the equation{' '}
          <M>{String.raw`y^2 = x^{n+1}`}</M> becomes{' '}
          <M>{String.raw`x^2 t^2 = x^{n+1}`}</M>, i.e.{' '}
          <M>{String.raw`x^2\,(t^2 - x^{n-1}) = 0`}</M>. The proper transform is{' '}
          <M>{String.raw`t^2 = x^{n-1}`}</M> — the same shape with{' '}
          <M>{String.raw`n`}</M> lowered by <M>{String.raw`2`}</M>. So each blow-up eats two steps
          of the chain, and the answer depends only on the parity of{' '}
          <M>{String.raw`n`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={9} />
        <Readout label="blow-ups needed" value={count} />
        <Readout label="parity" value={n % 2 === 1 ? 'odd (ends in a node)' : 'even (ends in a cusp)'} />
      </Row>
      <ol className="ml-5 list-decimal space-y-1 text-[14px]">
        {steps.map((s, i) => (
          <li key={i}>
            <M>{s.eq}</M> <span className="text-stone-500">— {s.note}</span>
          </li>
        ))}
      </ol>
    </WidgetFrame>
  )
}

/** Figure 22.2: exceptional divisors and their dual graphs, for the ADE singularities. */
function DynkinWidget() {
  const [type, setType] = useState<'A' | 'D' | 'E6' | 'E7' | 'E8'>('A')
  const [n, setN] = useState(4)

  // vertices as (col, row); row 1 = the branch vertex
  let verts: [number, number][] = []
  let edges: [number, number][] = []
  let name = ''
  let eq = ''

  if (type === 'A') {
    verts = Array.from({ length: n }, (_, i) => [i, 0] as [number, number])
    edges = Array.from({ length: Math.max(0, n - 1) }, (_, i) => [i, i + 1] as [number, number])
    name = `A${n}`
    eq = String.raw`z^2 = y^2 + x^{${n + 1}}`
  } else if (type === 'D') {
    const m = Math.max(4, n)
    verts = [...Array.from({ length: m - 1 }, (_, i) => [i, 0] as [number, number]), [m - 2, 1]]
    edges = [
      ...Array.from({ length: m - 2 }, (_, i) => [i, i + 1] as [number, number]),
      [m - 2, m - 1],
    ]
    name = `D${m}`
    eq = String.raw`z^2 = x^2 y + y^{${m - 1}}`
  } else {
    const len = type === 'E6' ? 5 : type === 'E7' ? 6 : 7
    const branchAt = type === 'E6' ? 2 : 2
    verts = [...Array.from({ length: len }, (_, i) => [i, 0] as [number, number]), [branchAt, 1]]
    edges = [
      ...Array.from({ length: len - 1 }, (_, i) => [i, i + 1] as [number, number]),
      [branchAt, len],
    ]
    name = type
    eq = type === 'E6' ? String.raw`z^2 = x^3 + y^4`
      : type === 'E7' ? String.raw`z^2 = x^3 + xy^3`
        : String.raw`z^2 = x^3 + y^5`
  }

  const W = Math.max(...verts.map((v) => v[0])) + 1

  return (
    <WidgetFrame
      title="ADE singularities and their dual graphs"
      onReset={() => { setType('A'); setN(4) }}
      caption={
        <>
          Resolve the surface singularity by blowing up singular points until nothing singular is
          left; the exceptional divisors that appear are a configuration of{' '}
          <M>{String.raw`\P^1`}</M>’s. Draw one vertex per divisor and join two vertices when the
          divisors meet, and out falls the Dynkin diagram of the corresponding root system. That
          coincidence is the beginning of a long story.
        </>
      }
    >
      <Row>
        <Choice
          value={type}
          onChange={setType}
          options={[
            { value: 'A', label: 'Aₙ' },
            { value: 'D', label: 'Dₙ' },
            { value: 'E6', label: 'E₆' },
            { value: 'E7', label: 'E₇' },
            { value: 'E8', label: 'E₈' },
          ]}
        />
        {(type === 'A' || type === 'D') && (
          <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={type === 'D' ? 4 : 1} max={9} />
        )}
      </Row>
      <Row>
        <Readout label="type" value={name} />
        <Readout label="equation" value={<M>{eq}</M>} />
        <Readout label="exceptional curves" value={verts.length} />
      </Row>
      <Plot xDomain={[-0.6, W - 0.4]} yDomain={[-1.6, 0.9]} width={440} height={150}>
        {edges.map(([i, j], k) => (
          <Seg key={k} from={[verts[i][0], -verts[i][1]]} to={[verts[j][0], -verts[j][1]]} stroke="#44403c" width={1.6} />
        ))}
        {verts.map((v, i) => (
          <Dot key={i} x={v[0]} y={-v[1]} r={5} fill="#7c3aed" />
        ))}
      </Plot>
    </WidgetFrame>
  )
}

/** §22.4.7 and Exercise 22.4.J: multiplicity at a regular point. */
function MultiplicityWidget() {
  const [which, setWhich] = useState(1)

  const list = [
    { f: String.raw`y - x`, m: 1 },
    { f: String.raw`y^2 - x^3 - x^2`, m: 2 },
    { f: String.raw`y^2 - x^3`, m: 2 },
    { f: String.raw`xy`, m: 2 },
    { f: String.raw`y^3 - x^4`, m: 3 },
    { f: String.raw`x^3 + y^3 + x^2y^2`, m: 3 },
  ]
  const cur = list[which]

  return (
    <WidgetFrame
      title="Multiplicity at the origin"
      onReset={() => setWhich(1)}
      caption={
        <>
          The multiplicity of <M>{String.raw`f`}</M> at <M>{String.raw`p`}</M> is the largest{' '}
          <M>{String.raw`m`}</M> with <M>{String.raw`f \in \fm^m`}</M> — for a polynomial at the
          origin, simply the lowest total degree occurring. It is <M>{String.raw`1`}</M> exactly when{' '}
          <M>{String.raw`V(f)`}</M> is regular there, and it is also the multiplicity with which{' '}
          <M>{String.raw`E`}</M> appears in the total transform (Exercise 22.4.J).
        </>
      }
    >
      <Row>
        <Choice
          value={String(which)}
          onChange={(v) => setWhich(Number(v))}
          options={list.map((f, i) => ({ value: String(i), label: <M>{f.f}</M> }))}
        />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\operatorname{mult}_p f`}</M>} value={cur.m} />
        <Readout label="V(f) singular at p?" value={cur.m > 1 ? 'yes' : 'no'} />
        <Readout label="E in β⁻¹V(f)" value={`multiplicity ${cur.m}`} />
      </Row>
      <MD>{String.raw`\beta^{-1}V(f) = \widetilde{V(f)} + ${cur.m}\,E`}</MD>
    </WidgetFrame>
  )
}

/** Exercise 22.4.K: the birational map P² ⇢ P¹ × P¹ through two points. */
function TwoPointsWidget() {
  const [sx, setSx] = useState(0.9)
  const [sy, setSy] = useState(1.1)

  const p: [number, number] = [-1.2, 0]
  const q: [number, number] = [1.2, 0]
  const R = 2.3
  const ang = (a: [number, number], b: [number, number]) =>
    ((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 180) % 180

  const onLinePq = Math.abs(sy) < 1e-6
  const atP = Math.hypot(sx - p[0], sy - p[1]) < 1e-6
  const atQ = Math.hypot(sx - q[0], sy - q[1]) < 1e-6
  const defined = !onLinePq && !atP && !atQ

  return (
    <WidgetFrame
      title="P² ⇢ P¹ × P¹ through two points"
      onReset={() => { setSx(0.9); setSy(1.1) }}
      caption={
        <>
          A point <M>{String.raw`s`}</M> off the line <M>{String.raw`\overline{pq}`}</M> gives the
          pair of lines <M>{String.raw`(\overline{ps}, \overline{qs})`}</M>, a point of{' '}
          <M>{String.raw`\P^1 \times \P^1`}</M>. Drag <M>{String.raw`s`}</M> onto{' '}
          <M>{String.raw`p`}</M> and the first coordinate becomes undefined — blowing up{' '}
          <M>{String.raw`p`}</M> fixes exactly that. Drag it onto the line{' '}
          <M>{String.raw`\overline{pq}`}</M> and <em>both</em> coordinates freeze at{' '}
          <M>{String.raw`\overline{pq}`}</M>: that line gets contracted, and on the other side it is
          the exceptional curve over <M>{String.raw`r`}</M>.
        </>
      }
    >
      <Row>
        <Slider label="s ₓ" value={sx} onChange={setSx} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label="s ᵧ" value={sy} onChange={setSy} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="[ps̄]" value={defined ? `${ang(p, [sx, sy]).toFixed(1)}°` : '—'} />
        <Readout label="[qs̄]" value={defined ? `${ang(q, [sx, sy]).toFixed(1)}°` : '—'} />
        <Readout label="defined?" value={defined ? 'yes' : atP ? 'no: s = p' : atQ ? 'no: s = q' : 'no: s ∈ pq'} />
      </Row>
      <Plot xDomain={[-R, R]} yDomain={[-1.8, 1.8]} width={420} height={230}>
        <Axes />
        <Seg from={[-R, 0]} to={[R, 0]} stroke="#b45309" width={2} />
        <Seg from={p} to={[p[0] + 6 * (sx - p[0]), p[1] + 6 * (sy - p[1])]} stroke="#7c3aed" width={1.4} />
        <Seg from={p} to={[p[0] - 6 * (sx - p[0]), p[1] - 6 * (sy - p[1])]} stroke="#7c3aed" width={1.4} />
        <Seg from={q} to={[q[0] + 6 * (sx - q[0]), q[1] + 6 * (sy - q[1])]} stroke="#0d9488" width={1.4} />
        <Seg from={q} to={[q[0] - 6 * (sx - q[0]), q[1] - 6 * (sy - q[1])]} stroke="#0d9488" width={1.4} />
        <Dot x={p[0]} y={p[1]} r={4.5} fill="#1c1917" label="p" />
        <Dot x={q[0]} y={q[1]} r={4.5} fill="#1c1917" label="q" />
        <Dot x={sx} y={sy} r={5} fill="#e11d48" label="s" />
        <Note x={-R + 0.1} y={-1.6} fill="#b45309">line pq</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Exercise 22.4.L: blowing up the base locus divides E out of the linear series. */
function BaseLocusWidget() {
  const [which, setWhich] = useState<'lines' | 'conics'>('lines')

  const data = {
    lines: {
      sections: String.raw`s_0 = x, \quad s_1 = y`,
      base: String.raw`X = V(x, y) = \{(0,0)\}`,
      pulled: String.raw`\beta^*s_0 = x, \quad \beta^*s_1 = xt`,
      common: String.raw`x \ (\text{a local equation for } E_X Y)`,
      after: String.raw`[1, t] \colon \operatorname{Bl}_X \A^2 \to \P^1`,
    },
    conics: {
      sections: String.raw`s_0 = x^2, \quad s_1 = y^2`,
      base: String.raw`X = V(x^2, y^2)`,
      pulled: String.raw`\beta^*s_0 = x^2, \quad \beta^*s_1 = x^2t^2`,
      common: String.raw`x^2 \ (\text{twice the local equation for } E_X Y)`,
      after: String.raw`[1, t^2] \colon \operatorname{Bl}_X \A^2 \to \P^1`,
    },
  }[which]

  return (
    <WidgetFrame
      title="Dividing the exceptional divisor out of a linear series"
      onReset={() => setWhich('lines')}
      caption={
        <>
          The sections <M>{String.raw`s_i`}</M> give a morphism only away from their common zero
          locus. Pull them back to the blow-up and they acquire a common factor — a local equation
          for <M>{String.raw`E_X Y`}</M>, which is a <em>non-zerodivisor</em>, so it may be cancelled.
          What is left is a base-point-free linear series, i.e. an honest morphism to{' '}
          <M>{String.raw`\P^n`}</M>, corresponding to{' '}
          <M>{String.raw`(\beta^*\sL)(-E_X Y)`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[{ value: 'lines', label: 's = (x, y)' }, { value: 'conics', label: 's = (x², y²)' }]}
        />
      </Row>
      <div className="grid gap-1">
        <MD>{data.sections}</MD>
        <MD>{data.base}</MD>
        <MD>{data.pulled}</MD>
        <MD>{String.raw`\text{common factor: } ${data.common}`}</MD>
        <MD>{data.after}</MD>
      </div>
    </WidgetFrame>
  )
}

/** Exercise 22.4.N and Remark 22.4.11: two small resolutions of the quadric cone. */
function SmallResolutionWidget() {
  const [which, setWhich] = useState<'wx' | 'wy' | 'point'>('wx')

  const data = {
    wx: {
      centre: String.raw`V(w, x)`,
      fibre: String.raw`\P^1`,
      codim: 2,
      divisor: 'no — a Weil divisor that is not even locally principal',
      note: 'A small resolution π : X → Y. The fibre over the cone point is a P¹, of codimension 2.',
    },
    wy: {
      centre: String.raw`V(w, y)`,
      fibre: String.raw`\P^1`,
      codim: 2,
      divisor: 'no — the other ruling of the quadric',
      note: 'The other small resolution π′ : X′ → Y. It looks the same, but there is no morphism X → X′ over Y; the birational map between them is the Atiyah flop.',
    },
    point: {
      centre: String.raw`V(w, x, y, z)`,
      fibre: String.raw`\P^1 \times \P^1`,
      codim: 1,
      divisor: 'yes — the exceptional divisor of an honest blow-up of the point',
      note: 'Blowing up the cone point instead replaces it by the whole quadric surface: an exceptional divisor, not a small resolution.',
    },
  }[which]

  return (
    <WidgetFrame
      title="Three resolutions of the cone wz = xy"
      onReset={() => setWhich('wx')}
      caption={
        <>
          The cone over a quadric surface has two rulings, and each of them supplies a{' '}
          <M>{String.raw`\P^1`}</M>’s worth of directions in which to separate the cone point. The
          resulting two resolutions are isomorphisms away from the origin, both have{' '}
          <M>{String.raw`\P^1`}</M> over the origin, and yet they are genuinely different — a
          phenomenon with no analogue for curves.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'wx', label: 'blow up (w, x)' },
            { value: 'wy', label: 'blow up (w, y)' },
            { value: 'point', label: 'blow up the point' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="centre" value={<M>{data.centre}</M>} />
        <Readout label="fibre over the cone point" value={<M>{data.fibre}</M>} />
        <Readout label="codimension of exceptional locus" value={data.codim} />
      </Row>
      <Row>
        <Readout label="effective Cartier divisor?" value={data.divisor} />
      </Row>
      <p className="text-[13px] text-stone-600">{data.note}</p>
    </WidgetFrame>
  )
}

/** §22.4.14 and Exercises 22.4.Q–22.4.S: how K changes under a blow-up. */
function CanonicalWidget() {
  const [n, setN] = useState(2)
  const [m, setM] = useState(0)

  const codim = n - m
  const mult = codim - 1
  const chart = Array.from({ length: n }, (_, i) => (i === 0 ? 'x_1' : `m_${i + 1}`)).join(', ')

  return (
    <WidgetFrame
      title="The multiplicity of E in π*(dx₁ ∧ ⋯ ∧ dxₙ)"
      onReset={() => { setN(2); setM(0) }}
      caption={
        <>
          In the chart <M>{String.raw`x_i = x_1 m_i`}</M> of the blow-up of the origin of{' '}
          <M>{String.raw`\A^n`}</M>, each substitution{' '}
          <M>{String.raw`dx_i = m_i\,dx_1 + x_1\,dm_i`}</M> contributes one factor of{' '}
          <M>{String.raw`x_1`}</M> once the <M>{String.raw`dx_1`}</M> terms are killed by{' '}
          <M>{String.raw`dx_1 \wedge dx_1 = 0`}</M>. There are{' '}
          <M>{String.raw`n-1`}</M> such substitutions, so the generator vanishes to order{' '}
          <M>{String.raw`n-1`}</M> along <M>{String.raw`E`}</M>. Blowing up a smooth{' '}
          <M>{String.raw`m`}</M>-fold instead only frees up the{' '}
          <M>{String.raw`n-m`}</M> normal directions.
        </>
      }
    >
      <Row>
        <Stepper label={<span>ambient dim <M>{String.raw`n`}</M></span>} value={n} onChange={setN} min={2} max={7} />
        <Stepper label={<span>dim of centre <M>{String.raw`m`}</M></span>} value={m} onChange={setM} min={0} max={Math.max(0, n - 1)} />
      </Row>
      <Row>
        <Readout label="codimension" value={codim} />
        <Readout label="multiplicity of E" value={mult} />
      </Row>
      <MD>{String.raw`\sK_X \cong (\beta^*\sK_Y)\bigl(${mult === 1 ? '' : `${mult}`}E\bigr)`}</MD>
      <p className="text-[13px] text-stone-600">
        chart coordinates: <M>{String.raw`\Spec k[${chart}]`}</M>, with{' '}
        <M>{String.raw`E = V(x_1)`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Figure 22.3: the family Bl_{X×0}(Y × A¹) → A¹. */
function DeformationWidget() {
  const [t, setT] = useState(0.8)
  const [strip, setStrip] = useState(false)

  const zero = Math.abs(t) < 0.06
  const R = 1.6

  return (
    <WidgetFrame
      title="Deformation to the normal cone"
      onReset={() => { setT(0.8); setStrip(false) }}
      caption={
        <>
          Blow up <M>{String.raw`Y \times \A^1`}</M> along <M>{String.raw`X \times 0`}</M>. Over
          every <M>{String.raw`t \ne 0`}</M> nothing has happened and the fibre is still{' '}
          <M>{String.raw`Y`}</M>. Over <M>{String.raw`t = 0`}</M> the fibre breaks into two pieces —{' '}
          <M>{String.raw`\operatorname{Bl}_X Y`}</M> and the projective completion of{' '}
          <M>{String.raw`N_X Y`}</M> — glued along <M>{String.raw`E_X Y`}</M>. Throw the first piece
          away and the special fibre is exactly the normal cone: a flat family degenerating{' '}
          <M>{String.raw`Y`}</M> to its own “tubular neighborhood”.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t \in \A^1`}</M>} value={t} onChange={setT} min={-1.4} max={1.4} step={0.02} format={(v) => v.toFixed(2)} />
        <Toggle label="remove Bl_X Y (the deformation)" value={strip} onChange={setStrip} />
      </Row>
      <Row>
        <Readout
          label="fibre"
          value={
            zero
              ? strip
                ? <M>{String.raw`N_X Y`}</M>
                : <M>{String.raw`\operatorname{Bl}_X Y \cup \overline{N_X Y}`}</M>
              : <M>{String.raw`Y`}</M>
          }
        />
        <Readout label="flat?" value="yes" />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-R, R]} width={440} height={230}>
        <Seg from={[-1.55, -R + 0.15]} to={[1.55, -R + 0.15]} stroke="#44403c" width={1.4} />
        <Dot x={0} y={-R + 0.15} r={4} fill="#1c1917" label="0" labelDy={16} labelDx={-3} />
        {[-1.2, -0.8, -0.4, 0.4, 0.8, 1.2].map((u) => (
          <Seg key={u} from={[u, -R + 0.35]} to={[u, R - 0.15]} stroke="#e7e5e4" width={6} />
        ))}
        {!zero && <Seg from={[t, -R + 0.35]} to={[t, R - 0.15]} stroke="#7c3aed" width={7} />}
        {zero && !strip && (
          <>
            <Seg from={[-0.12, -R + 0.35]} to={[-0.12, R - 0.15]} stroke="#7c3aed" width={7} />
            <Seg from={[0.12, -R + 0.35]} to={[0.12, R - 0.15]} stroke="#0d9488" width={7} />
            <Dot x={0} y={0.35} r={4} fill="#b45309" label="E_X Y" labelDx={9} />
          </>
        )}
        {zero && strip && <Seg from={[0.12, -R + 0.35]} to={[0.12, R - 0.15]} stroke="#0d9488" width={7} />}
        <Note x={-1.55} y={R - 0.35}>{zero ? (strip ? 'special fibre = N_X Y' : 'special fibre = Bl_X Y ∪ closure of N_X Y') : 'fibre ≅ Y'}</Note>
        <Note x={1.5} y={-R + 0.35} anchor="end">A¹</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ----------------------------------------------------------------- section -- */

export default function Section224() {
  return (
    <Section num="22.4" title="Examples and computations">
      <p>
        In this section we will work through a number of explicit of examples, to get a sense of how
        blow-ups behave, how they are useful, and how one can work with them explicitly.{' '}
        <strong>
          Throughout we work over a field <M>{String.raw`k`}</M>, and we assume throughout that{' '}
          <M>{String.raw`\operatorname{char} k = 0`}</M> to avoid distraction.
        </strong>{' '}
        The examples and exercises are loosely arranged by topic, but not in order of importance.
      </p>

      <p id="n22.4.1" className="scroll-mt-24">
        <strong>22.4.1. Example: Blowing up the plane along the origin.</strong>
      </p>

      <p>
        Let’s first blow up the plane <M>{String.raw`\A^2`}</M> along the origin, and see that the
        result agrees with our discussion in <Ref to="/ch22#s22.1">§22.1</Ref>. Let{' '}
        <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> be the coordinates on{' '}
        <M>{String.raw`\A^2`}</M>. The blow-up is <M>{String.raw`\Proj k[x, y, X, Y]`}</M>, where{' '}
        <M>{String.raw`xY - yX = 0`}</M>. (Here <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>{' '}
        have degree 0 and <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> have degree 1.) This is
        naturally a closed subscheme of <M>{String.raw`\A^2 \times \P^1`}</M>, cut out (in terms of
        the projective coordinates <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> on{' '}
        <M>{String.raw`\P^1`}</M>) by <M>{String.raw`xY - yX = 0`}</M>. We consider the two usual
        patches on <M>{String.raw`\P^1`}</M>: <M>{String.raw`[X, Y] = [s, 1]`}</M> and{' '}
        <M>{String.raw`[1, t]`}</M>. The first patch yields{' '}
        <M>{String.raw`\Spec k[x, y, s]/(sy - x)`}</M>, and the second gives{' '}
        <M>{String.raw`\Spec k[x, y, t]/(y - xt)`}</M>. Notice that both are smooth: the first is{' '}
        <M>{String.raw`\Spec k[y, s] \cong \A^2`}</M>, and the second is{' '}
        <M>{String.raw`\Spec k[x, t] \cong \A^2`}</M>.
      </p>

      <p>
        We now describe the exceptional divisor. We first consider the first (<M>{String.raw`s`}</M>)
        patch. The ideal is generated by <M>{String.raw`(x, y)`}</M>, which in our{' '}
        <M>{String.raw`ys`}</M>-coordinates is <M>{String.raw`(ys, y) = (y)`}</M>, which is indeed
        principal. Thus on this patch the exceptional divisor is generated by{' '}
        <M>{String.raw`y`}</M>. Similarly, in the second patch, the exceptional divisor is cut out by{' '}
        <M>{String.raw`x`}</M>. (This can be a little confusing, but there is no contradiction!) This
        explicit description will be useful in working through some of the examples below.
      </p>

      <Expand kind="widget" title="Move around inside the two charts">
        <p>
          Everything computed below happens in one of these two copies of{' '}
          <M>{String.raw`\A^2`}</M>. It is worth a minute to feel where the exceptional divisor sits
          in each, and how <M>{String.raw`\beta`}</M> crushes it to a point.
        </p>
        <ChartsWidget />
      </Expand>

      <Exercise num="22.4.A">
        <p>
          Let <M>{String.raw`p`}</M> be a <M>{String.raw`k`}</M>-valued point of{' '}
          <M>{String.raw`\P^2`}</M>. Exhibit an isomorphism between{' '}
          <M>{String.raw`\operatorname{Bl}_p \P^2`}</M> and the{' '}
          <C id="hirzebruch-surface">Hirzebruch surface</C>{' '}
          <M>{String.raw`\mathbb{F}_1 = \P_{\P^1}(\sO_{\P^1} \oplus \sO_{\P^1}(1))`}</M> (Example{' '}
          <Ref to="/ch17#n17.2.4">17.2.4</Ref>). (The map{' '}
          <M>{String.raw`\operatorname{Bl}_p \P^2 \to \P^1`}</M> informally corresponds to taking a
          point to the line connecting it to the origin. Do not be afraid: You can do this by
          explicitly working with coordinates.)
        </p>
      </Exercise>

      <p id="n22.4.2" className="scroll-mt-24">
        <strong>22.4.2. Resolving singularities.</strong>
      </p>

      <p id="n22.4.3" className="scroll-mt-24">
        <strong>22.4.3.</strong>{' '}
        <em>The proper transform of a nodal curve (Figure 22.1).</em> (You may wish to flip to Figure{' '}
        <Ref to="/ch07#fig7.4">7.4</Ref> while thinking through this exercise.) Consider next the
        curve <M>{String.raw`y^2 = x^3 + x^2`}</M> inside the plane <M>{String.raw`\A^2`}</M> (the
        nodal cubic). Let’s blow up the origin, and compute the total and proper transform of the
        curve. (By the Blow-up Closure Lemma <Ref to="/ch22#n22.2.6">22.2.6</Ref>, the latter is the
        blow-up of the nodal curve at the origin.) In the first patch, we get{' '}
        <M>{String.raw`y^2 - s^2y^2 - s^3y^3 = 0`}</M>. This factors: we get the exceptional divisor{' '}
        <M>{String.raw`y`}</M> with multiplicity two, and the curve{' '}
        <M>{String.raw`1 - s^2 - s^3y = 0`}</M>. You can easily check that the proper transform is
        regular. Also, notice that the proper transform <M>{String.raw`\widetilde{C}`}</M> meets the
        exceptional divisor at two points, <M>{String.raw`s = \pm 1`}</M>. This corresponds to the
        two tangent directions at the origin (as <M>{String.raw`s = x/y`}</M>).
      </p>

      <Exercise num="22.4.B" title="Figure 22.1">
        <p>
          Describe both the total and proper transform of the curve <M>{String.raw`C`}</M> given by{' '}
          <M>{String.raw`y = x^2 - x`}</M> in{' '}
          <M>{String.raw`\operatorname{Bl}_{(0,0)} \A^2`}</M>. Show that the proper transform of{' '}
          <M>{String.raw`C`}</M> is isomorphic to <M>{String.raw`C`}</M>. Interpret the intersection
          of the proper transform of <M>{String.raw`C`}</M> with the exceptional divisor{' '}
          <M>{String.raw`E`}</M> as the slope of <M>{String.raw`C`}</M> at the origin.
        </p>
      </Exercise>

      <Exercise num="22.4.C" title="blowing up a cuspidal plane curve (cf. Exercise 9.7.F)">
        <p>
          Describe the proper transform of the <C id="cusp">cuspidal</C> curve{' '}
          <M>{String.raw`C`}</M> given by <M>{String.raw`y^2 = x^3`}</M> in the blown-up plane{' '}
          <M>{String.raw`\operatorname{Bl}_{(0,0)} \A^2`}</M>. Show that it is regular. Show that the
          proper transform of <M>{String.raw`C`}</M> meets the exceptional divisor{' '}
          <M>{String.raw`E`}</M> at one point, and is tangent to <M>{String.raw`E`}</M> there.
        </p>
      </Exercise>

      <p>
        The previous two exercises are the first in an important sequence of singularities, which we
        now discuss.
      </p>

      <Fig id="22.1" />

      <Expand kind="widget" title="All three columns of Figure 22.1, live">
        <p>
          Pick a column of the figure and watch the algebra that produces it. The picture upstairs is
          drawn in the chart <M>{String.raw`\Spec k[x, t]`}</M> where{' '}
          <M>{String.raw`y = xt`}</M> — so the vertical axis literally is the slope{' '}
          <M>{String.raw`y/x`}</M>, and the height at which{' '}
          <M>{String.raw`\widetilde{C}`}</M> hits <M>{String.raw`E`}</M> is a tangent direction of{' '}
          <M>{String.raw`C`}</M> at the origin.
        </p>
        <ProperTransformWidget />
      </Expand>

      <Exercise num="22.4.D" title="resolving Aₙ curve singularities">
        <p>
          Resolve the singularity <M>{String.raw`y^2 = x^{n+1}`}</M> in <M>{String.raw`\A^2`}</M>, by
          first blowing up its singular point, then considering its proper transform and deciding
          what to do next.
        </p>
      </Exercise>

      <Expand kind="widget" title="Run the Aₙ resolution down to a smooth curve">
        <AnResolutionWidget />
      </Expand>

      <p id="n22.4.4" className="scroll-mt-24">
        <strong>22.4.4.</strong>{' '}
        <em>Toward a definition of <M>{String.raw`A_n`}</M> curve singularities.</em> You will notice
        that your solution to Exercise <Ref to="/ch22#n22.4.D">22.4.D</Ref> depends only on the
        “power series expansion” of the singularity at the origin, and not on the precise equation.
        For example, if you compare your solution to Exercise{' '}
        <Ref to="/ch22#n22.4.B">22.4.B</Ref> with the <M>{String.raw`n = 1`}</M> case of Exercise{' '}
        <Ref to="/ch22#n22.4.D">22.4.D</Ref>, you will see that they are “basically the same”. We
        will make this precise in Definition <Ref to="/ch29#n29.3.C">29.3.C</Ref>.
      </p>

      <Exercise num="22.4.E" title="warm-up to Exercise 22.4.F">
        <p>
          Blow up the cone point <M>{String.raw`z^2 = x^2 + y^2`}</M> (Figure{' '}
          <Ref to="/ch03#fig3.4">3.4</Ref>) at the origin. Show that the resulting surface is
          regular. Show that the exceptional divisor is isomorphic to <M>{String.raw`\P^1`}</M>.
          (Remark: You can check that the normal bundle to this <M>{String.raw`\P^1`}</M> is not{' '}
          <M>{String.raw`\sO(-1)`}</M>, as is the case when you blow up a point on a smooth surface,
          see <Ref to="/ch22#n22.3.5">§22.3.5</Ref>; it is <M>{String.raw`\sO(-2)`}</M>.)
        </p>
      </Exercise>

      <Exercise num="22.4.F" title="resolving Aₙ surface singularities">
        <p>
          Resolve the singularity <M>{String.raw`z^2 = y^2 + x^{n+1}`}</M> in{' '}
          <M>{String.raw`\A^3`}</M> by first blowing up its singular point, then considering its
          proper transform, and deciding what to do next. (A <M>{String.raw`k`}</M>-surface
          singularity analytically isomorphic to this is called an <M>{String.raw`A_n`}</M>{' '}
          <strong>surface singularity</strong>. For example, the cone shown in Figure{' '}
          <Ref to="/ch03#fig3.4">3.4</Ref> is an <M>{String.raw`A_1`}</M> surface singularity. We
          make this precise in Exercise <Ref to="/ch29#n29.3.C">29.3.C</Ref>.) This exercise is a bit
          time consuming, but is rewarding in that it shows that you can really resolve singularities
          by hand.
        </p>
      </Exercise>

      <p id="n22.4.5" className="scroll-mt-24">
        <strong>22.4.5.</strong>{' '}
        <em>Remark: ADE-surface singularities and Dynkin diagrams (see Figure 22.2).</em> A{' '}
        <M>{String.raw`k`}</M>-singularity analytically isomorphic to{' '}
        <M>{String.raw`z^2 = x^2y + y^{n-1}`}</M> (resp. <M>{String.raw`z^2 = x^3 + y^4`}</M>,{' '}
        <M>{String.raw`z^2 = x^3 + xy^3`}</M>, <M>{String.raw`z^2 = x^3 + y^5`}</M>) is a called a{' '}
        <M>{String.raw`D_n`}</M> surface singularity (resp. <M>{String.raw`E_6`}</M>,{' '}
        <M>{String.raw`E_7`}</M>, <M>{String.raw`E_8`}</M> surface singularity). We will make this
        precise in Exercise <Ref to="/ch29#n29.3.C">29.3.C</Ref>, and you will then be able to guess
        the definition of the corresponding curve singularity. If you (minimally) desingularize each
        of these surfaces by sequentially blowing up singular points as in Exercise{' '}
        <Ref to="/ch22#n22.4.F">22.4.F</Ref>, and look at the arrangement of exceptional divisors
        (the various exceptional divisors and how they meet), you will discover the corresponding{' '}
        <C id="dynkin-diagram">Dynkin diagram</C>. More precisely, if you create a graph, where the
        vertices correspond to exceptional divisors, and two vertices are joined by an edge if the
        two divisors meet, you will find the underlying graph of the corresponding Dynkin diagram.
        This is the start of several very beautiful stories; see Remark{' '}
        <Ref to="/ch27#n27.4.4">27.4.4</Ref> for a first glimpse of one of them.
      </p>

      <Fig id="22.2" />

      <Expand kind="widget" title="Assemble the dual graph yourself">
        <DynkinWidget />
      </Expand>

      <p id="n22.4.6" className="scroll-mt-24">
        <strong>22.4.6.</strong> <em>Remark: Resolution of singularities.</em> Hironaka’s Theorem on
        resolution of singularities implies that this idea of trying to resolve singularities by
        blowing up singular loci in general can succeed in characteristic 0. More precisely, if{' '}
        <M>{String.raw`X`}</M> is a variety over a field of characteristic 0, then{' '}
        <M>{String.raw`X`}</M> can be resolved by a sequence of blow-ups, where the{' '}
        <M>{String.raw`n`}</M>th blow-up is along a regular subvariety that lies in the singular
        locus of the variety produced after the <M>{String.raw`(n-1)`}</M>st stage (see{' '}
        <Cite k="Hir" />, and <Cite k="Ko2" />). (The case of dimension 1 will be shown in{' '}
        <Ref to="/ch29#n29.5.4">§29.5.4</Ref>, and the case of dimension 2 will be discussed in{' '}
        <Ref to="/ch29#n29.7.4">§29.7.4</Ref>.) It is not known if an analogous statement is true in
        positive characteristic (except in dimension at most 2, by Lipman, see <Cite k="Ar3" />), but
        de Jong’s Alteration Theorem <Cite k="dJ" /> gives a result which is good enough for most
        applications. Rather than producing a birational proper map{' '}
        <M>{String.raw`\widetilde{X} \to X`}</M> from something regular, it produces a proper map from
        something regular that is generically finite (and the corresponding extension of function
        fields is separable).
      </p>

      <p>Here are some other exercises related to resolution of singularities.</p>

      <Exercise num="22.4.G">
        <p>
          Blowing up a nonreduced subscheme of a regular scheme can give you something singular, as
          shown in this example. Describe the blow up of the closed subscheme{' '}
          <M>{String.raw`V(y, x^2)`}</M> in <M>{String.raw`\Spec k[x, y] = \A^2`}</M>. Show that you
          get an <M>{String.raw`A_1`}</M> surface singularity.
        </p>
      </Exercise>

      <Exercise num="22.4.H">
        <p>
          Desingularize the <C id="tacnode">tacnode</C> (see Exercise{' '}
          <Ref to="/ch09#n9.7.G">9.7.G</Ref> and Definition <Ref to="/ch29#n29.3.3">29.3.3</Ref>){' '}
          <M>{String.raw`y^2 = x^4`}</M>, not in two steps (as in Exercise{' '}
          <Ref to="/ch22#n22.4.D">22.4.D</Ref>), but in a single step by blowing up{' '}
          <M>{String.raw`(y, x^2)`}</M>.
        </p>
      </Exercise>

      <Exercise num="22.4.I" title="resolving a singularity by an unexpected blow-up">
        <p>
          Suppose <M>{String.raw`Y`}</M> is the cone <M>{String.raw`x^2 + y^2 = z^2`}</M>, and{' '}
          <M>{String.raw`X`}</M> is the line cut out by <M>{String.raw`x = 0`}</M>,{' '}
          <M>{String.raw`y = z`}</M> on <M>{String.raw`Y`}</M>. Show that{' '}
          <M>{String.raw`\operatorname{Bl}_X Y`}</M> is regular. (In this case we are blowing up a
          codimension 1 locus that is not an effective Cartier divisor, see Problem{' '}
          <Ref to="/ch12#n12.1.3">12.1.3</Ref>. But it <em>is</em> an effective Cartier divisor away
          from the cone point, so you should expect your answer to be an isomorphism away from the
          cone point.)
        </p>
      </Exercise>

      <p id="n22.4.7" className="scroll-mt-24">
        <strong>22.4.7.</strong> <em>Multiplicity of a function at a regular point.</em> In order to
        pose Exercise <Ref to="/ch22#n22.4.J">22.4.J</Ref>, we introduce a useful concept. If{' '}
        <M>{String.raw`f`}</M> is a function on a locally Noetherian scheme <M>{String.raw`X`}</M>,
        its <strong><C id="multiplicity">multiplicity at a regular point</C></strong>{' '}
        <M>{String.raw`p`}</M> is the largest <M>{String.raw`m`}</M> such that{' '}
        <M>{String.raw`f`}</M> lies in the <M>{String.raw`m`}</M>th power of the{' '}
        <C id="maximal-ideal">maximal ideal</C> in the <C id="local-ring">local ring</C>{' '}
        <M>{String.raw`\sO_{X,p}`}</M>. For example, if <M>{String.raw`f \ne 0`}</M>,{' '}
        <M>{String.raw`V(f)`}</M> is singular at <M>{String.raw`p`}</M> if and only if{' '}
        <M>{String.raw`m > 1`}</M>. (Do you see why?)
      </p>

      <Exercise num="22.4.J">
        <p>
          Show that the multiplicity of the exceptional divisor in the total transform of a subscheme{' '}
          <M>{String.raw`Z`}</M> of <M>{String.raw`\A^n`}</M> when you blow up the origin is the
          smallest multiplicity (at the origin) of a defining equation of <M>{String.raw`Z`}</M>.
          (For example, in the case of the nodal and cuspidal curves above, Example{' '}
          <Ref to="/ch22#n22.4.3">22.4.3</Ref> and Exercise{' '}
          <Ref to="/ch22#n22.4.C">22.4.C</Ref> respectively, the exceptional divisor appears with
          multiplicity 2.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Read off a multiplicity, and the multiplicity of E">
        <MultiplicityWidget />
      </Expand>

      <p id="n22.4.8" className="scroll-mt-24">
        <strong>22.4.8. Resolving rational maps.</strong>
      </p>

      <Exercise num="22.4.K" title="understanding the birational map P² ⇢ P¹ × P¹ via blow-ups">
        <p>
          Let <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> be two distinct{' '}
          <M>{String.raw`k`}</M>-points of <M>{String.raw`\P^2`}</M>, and let{' '}
          <M>{String.raw`r`}</M> be a <M>{String.raw`k`}</M>-point of{' '}
          <M>{String.raw`\P^1 \times \P^1`}</M>. Describe an isomorphism{' '}
          <M>{String.raw`\operatorname{Bl}_{\{p,q\}} \P^2 \leftrightarrow \operatorname{Bl}_r \P^1 \times \P^1`}</M>.
          (Possible hint: Consider lines <M>{String.raw`\ell`}</M> through <M>{String.raw`p`}</M> and{' '}
          <M>{String.raw`m`}</M> through <M>{String.raw`q`}</M>; the choice of such a pair
          corresponds to the parametrized by <M>{String.raw`\P^1 \times \P^1`}</M>. A point{' '}
          <M>{String.raw`s`}</M> of <M>{String.raw`\P^2`}</M> not on line{' '}
          <M>{String.raw`pq`}</M> yields a pair of lines{' '}
          <M>{String.raw`(\overline{ps}, \overline{qs})`}</M> of{' '}
          <M>{String.raw`\P^1 \times \P^1`}</M>. Conversely, a choice of lines{' '}
          <M>{String.raw`(\ell, m)`}</M> of <M>{String.raw`\P^1 \times \P^1`}</M> such that neither{' '}
          <M>{String.raw`\ell`}</M> and <M>{String.raw`m`}</M> is line{' '}
          <M>{String.raw`\overline{pq}`}</M> yields a point{' '}
          <M>{String.raw`s = \ell \cap m \in \P^2`}</M>. This describes a birational map{' '}
          <M>{String.raw`\P^2 \dashrightarrow \P^1 \times \P^1`}</M> . Exercise{' '}
          <Ref to="/ch22#n22.4.A">22.4.A</Ref> is related.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Slide s around and watch the birational map break">
        <TwoPointsWidget />
      </Expand>

      <p>
        Exercise <Ref to="/ch22#n22.4.K">22.4.K</Ref> is an example of the general phenomenon
        explored in the next two exercises.
      </p>

      <Exercise num="22.4.L" title="harder but useful exercise: blow-ups resolve base loci of rational maps to projective space">
        <p>
          Suppose we have a scheme <M>{String.raw`Y`}</M>, an invertible sheaf{' '}
          <M>{String.raw`\sL`}</M>, and a number of sections{' '}
          <M>{String.raw`s_0, \ldots, s_n`}</M> of <M>{String.raw`\sL`}</M> (a{' '}
          <C id="linear-series"><em>linear series</em></C>, Definition{' '}
          <Ref to="/ch15#n15.3.6">15.3.6</Ref>). Then away from the closed subscheme{' '}
          <M>{String.raw`X`}</M> cut out by <M>{String.raw`s_0 = \cdots = s_n = 0`}</M> (the{' '}
          <C id="base-locus">base locus</C> of the linear series), these sections give a morphism to{' '}
          <M>{String.raw`\P^n`}</M>. Show that this morphism extends uniquely to a morphism{' '}
          <M>{String.raw`\operatorname{Bl}_X Y \to \P^n`}</M>, where this morphism corresponds to the
          invertible sheaf <M>{String.raw`(\beta^*\sL)(-E_X Y)`}</M>, where{' '}
          <M>{String.raw`\beta \colon \operatorname{Bl}_X Y \to Y`}</M> is the blow-up morphism. In
          other words, “blowing up the base scheme resolves this rational map”. Hint: it suffices to
          consider an affine open subset of <M>{String.raw`Y`}</M> where <M>{String.raw`\sL`}</M> is
          trivial. Uniqueness might use Exercise <Ref to="/ch10#n10.2.G">10.2.G</Ref>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Divide the exceptional divisor out of the sections">
        <p>
          The reason this works is that an effective Cartier divisor is <em>locally cut out by a
          non-zerodivisor</em>. So the common factor the pulled-back sections acquire can actually be
          cancelled, and after cancelling there is nowhere left for all of them to vanish at once.
        </p>
        <BaseLocusWidget />
      </Expand>

      <p id="n22.4.9" className="scroll-mt-24">
        <strong>22.4.9.</strong> <em>Remarks.</em> (i) Exercise{' '}
        <Ref to="/ch22#n22.4.L">22.4.L</Ref> immediately implies that blow-ups can be used to resolve
        rational maps to projective schemes{' '}
        <M>{String.raw`Y \dashrightarrow Z \into \P^n`}</M>.
      </p>

      <p>
        (ii) The following interpretation is enlightening. The linear series on{' '}
        <M>{String.raw`Y`}</M> pulls back to a linear series on{' '}
        <M>{String.raw`\operatorname{Bl}_X Y`}</M>, and the base locus of the linear series on{' '}
        <M>{String.raw`Y`}</M> pulls back to the base locus on{' '}
        <M>{String.raw`\operatorname{Bl}_X Y`}</M>. The base locus on{' '}
        <M>{String.raw`\operatorname{Bl}_X Y`}</M> is <M>{String.raw`E_X Y`}</M>, an effective
        Cartier divisor. Because <M>{String.raw`E_X Y`}</M> is not just locally principal, but also
        locally a non-zerodivisor, it can be “divided out” from the{' '}
        <M>{String.raw`\beta^* s_i`}</M> (yielding a section of{' '}
        <M>{String.raw`(\beta^*\sL)(-E_X Y)`}</M>, thereby removing the base locus, and leaving a{' '}
        <C id="base-point-free">base-point-free</C> linear series. (In a sense that can be made
        precise through the universal property, this is the smallest “modification” of{' '}
        <M>{String.raw`Y`}</M> that can remove the base locus.) If <M>{String.raw`X`}</M> is already
        Cartier (as for example happens with any nontrivial linear system if{' '}
        <M>{String.raw`Y`}</M> is a regular pure-dimensional curve), then we can remove a base locus
        by just “dividing out <M>{String.raw`X`}</M>”.
      </p>

      <p>
        (iii) You may wish to revisit Exercise <Ref to="/ch19#n19.7.B">19.7.B</Ref>, and interpret it
        in terms of Exercise <Ref to="/ch22#n22.4.L">22.4.L</Ref>.
      </p>

      <p id="n22.4.10" className="scroll-mt-24">
        <strong>22.4.10.</strong> <em>Examples.</em> (i) The rational map{' '}
        <M>{String.raw`\P^n \dashrightarrow \P^{n-1}`}</M> given by{' '}
        <M>{String.raw`[x_0, \cdots, x_n] \dashrightarrow [x_1, \cdots, x_n]`}</M>, defined away from{' '}
        <M>{String.raw`p = [1, 0, \cdots, 0]`}</M>, is resolved by blowing up{' '}
        <M>{String.raw`p`}</M>. Then by the Blow-up Closure Lemma{' '}
        <Ref to="/ch22#n22.2.6">22.2.6</Ref>, if <M>{String.raw`Y`}</M> is any locally closed
        subscheme of <M>{String.raw`\P^n`}</M>, we can project to <M>{String.raw`\P^{n-1}`}</M> once
        we blow up <M>{String.raw`p`}</M> in <M>{String.raw`Y`}</M>, and the invertible sheaf giving
        the map to <M>{String.raw`\P^{n-1}`}</M> is (somewhat informally speaking){' '}
        <M>{String.raw`\beta^*(\sO_{\P^n}(1)) \otimes \sO(-E_p Y)`}</M>.
      </p>

      <p>
        (ii) Consider two general cubic equations <M>{String.raw`C_1`}</M> and{' '}
        <M>{String.raw`C_2`}</M> in three variables, yielding two cubic curves in{' '}
        <M>{String.raw`\P^2`}</M>. They are smooth (by Bertini’s Theorem{' '}
        <Ref to="/ch12#n12.4.2">12.4.2</Ref>, and meet in 9 points{' '}
        <M>{String.raw`p_1, \ldots, p_9`}</M> (using our standing assumption that we work over an{' '}
        <C id="algebraically-closed-field">algebraically closed field</C>). Then{' '}
        <M>{String.raw`[C_1, C_2]`}</M> gives a rational map{' '}
        <M>{String.raw`\P^2 \dashrightarrow \P^1`}</M>. To resolve the rational map, we blow up{' '}
        <M>{String.raw`p_1, \ldots, p_9`}</M>. The result is (generically) an{' '}
        <em><C id="elliptic-fibration">elliptic fibration</C></em>{' '}
        <M>{String.raw`\operatorname{Bl}_{\{p_1,\ldots,p_9\}} \P^2 \to \P^1`}</M>. (This is by no
        means a complete argument.)
      </p>

      <p>
        (iii) Fix six general points <M>{String.raw`p_1, \ldots, p_6`}</M> in{' '}
        <M>{String.raw`\P^2`}</M>. There is a four-dimensional vector space of cubics vanishing at
        these points, and they vanish scheme-theoretically precisely at these points. This yields a
        rational map <M>{String.raw`\P^2 \dashrightarrow \P^3`}</M>, which is resolved by blowing up
        the six points. The resulting morphism turns out to be a closed embedding, and the image in{' '}
        <M>{String.raw`\P^3`}</M> is a (smooth) <C id="cubic-surface">cubic surface</C>. This is the
        famous fact that the blow up of the plane at six general points may be represented as a
        (smooth) cubic in <M>{String.raw`\P^3`}</M>. (Again, this argument is not intended to be
        complete.) See <Ref to="/ch27#n27.4.2">27.4.2</Ref> for a more precise and more complete
        discussion.
      </p>

      <p>
        In reasonable circumstances, Exercise <Ref to="/ch22#n22.4.L">22.4.L</Ref> has an
        interpretation in terms of graphs of rational maps.
      </p>

      <Exercise num="22.4.M">
        <p>
          Suppose <M>{String.raw`s_0, \ldots, s_n`}</M> are sections of an invertible sheaf{' '}
          <M>{String.raw`\sL`}</M> on an <C id="integral-scheme">integral scheme</C>{' '}
          <M>{String.raw`X`}</M>, not all 0. By Remark{' '}
          <Ref to="/ch16#n16.4.3">16.4.3</Ref>, these data give a rational map{' '}
          <M>{String.raw`\varphi \colon X \dashrightarrow \P^n`}</M>. Give an isomorphism between the{' '}
          <C id="graph-morphism">graph</C> of <M>{String.raw`\varphi`}</M> (
          <Ref to="/ch10#n10.2.4">§10.2.4</Ref>) and{' '}
          <M>{String.raw`\operatorname{Bl}_{V(s_0,\ldots,s_n)} X`}</M>. (Your argument will not
          require working over a field <M>{String.raw`k`}</M>; it will work in general.)
        </p>
      </Exercise>

      <p>
        You may enjoy exploring the previous idea by working out how the Cremona transformation{' '}
        <M>{String.raw`\P^2 \dashrightarrow \P^2`}</M> (Exercise{' '}
        <Ref to="/ch06#n6.5.I">6.5.I</Ref>) can be interpreted in terms of the graph of the rational
        map <M>{String.raw`[x, y, z] \dashrightarrow [1/x, 1/y, 1/z]`}</M>.
      </p>

      <Exercise num="22.4.N" star={1}>
        <p>Resolve the rational map</p>
        <MD>{String.raw`\Spec k[w, x, y, z]/(wz - xy) \ \overset{[w,x]}{\dashrightarrow}\ \P^1`}</MD>
        <p>
          from the cone over the <C id="quadric-surface">quadric surface</C> to the projective line.
          Let <M>{String.raw`X`}</M> be the resulting variety, and{' '}
          <M>{String.raw`\pi \colon X \to \Spec k[w, x, y, z]/(wz - xy)`}</M> the projection to the
          cone over the quadric surface. Show that <M>{String.raw`\pi`}</M> is an isomorphism away
          from the cone point, and that the preimage of the cone point is isomorphic to{' '}
          <M>{String.raw`\P^1`}</M> (and thus has codimension 2, and therefore is different from the
          resolution obtained by simply blowing up the cone point). Possible hint: if{' '}
          <M>{String.raw`Q`}</M> is the quadric in <M>{String.raw`\P^3`}</M> cut out by{' '}
          <M>{String.raw`wz - xy = 0`}</M>, then factor the rational map as{' '}
          <M>{String.raw`\Spec k[w, x, y, z]/(wz - xy) \setminus \{0\} \to Q`}</M> (cf. Exercise{' '}
          <Ref to="/ch08#n8.2.P">8.2.P</Ref>), followed by the isomorphism{' '}
          <M>{String.raw`Q \to \P^1 \times \P^1`}</M> (Example{' '}
          <Ref to="/ch09#n9.6.2">9.6.2</Ref>), followed by projection onto one of the factors.
        </p>
      </Exercise>

      <p>
        This is an example of a <strong><C id="small-resolution">small resolution</C></strong>. (A{' '}
        <strong>small resolution</strong> <M>{String.raw`X \to Y`}</M> is a resolution where the
        space of points of <M>{String.raw`Y`}</M> where the fiber has dimension{' '}
        <M>{String.raw`r`}</M> is of codimension greater than <M>{String.raw`2r`}</M>. We will not
        use this notion again in any essential way.) Notice that this resolution of the morphism
        involves blowing up the base locus <M>{String.raw`w = x = 0`}</M>, which is a cone over one
        of the lines on the quadric surface <M>{String.raw`wz = xy`}</M>. We are blowing up an
        effective <C id="weil-divisor">Weil divisor</C>, which is necessarily not Cartier as the
        blow-up is not an isomorphism. In Exercise <Ref to="/ch12#n12.1.E">12.1.E</Ref>, we saw that{' '}
        <M>{String.raw`(w, x)`}</M> was not principal, while here we see that{' '}
        <M>{String.raw`(w, x)`}</M> is not even locally principal. Essentially by Exercise{' '}
        <Ref to="/ch14#n14.2.R">14.2.R</Ref>, <M>{String.raw`V(w, x)`}</M> cannot even be the support
        of a locally principal divisor.
      </p>

      <p id="n22.4.11" className="scroll-mt-24">
        <strong>22.4.11.</strong> <em>Remark: Non-isomorphic small resolutions.</em> If you instead
        resolved the map <M>{String.raw`[w, y]`}</M>, you would obtain a similar looking small
        resolution
      </p>

      <MD>{String.raw`\pi' \colon X' \to \Spec k[w, x, y, z]/(wz - xy)`}</MD>

      <p>
        (it is an isomorphism away from the origin, and the fiber over the origin is{' '}
        <M>{String.raw`\P^1`}</M>). But it is different! More precisely, there is no morphism{' '}
        <M>{String.raw`X \to X'`}</M> making the following the diagram commute.
      </p>

      <MD>{String.raw`\begin{array}{ccc}
X & \longrightarrow & X' \\[2pt]
{\scriptstyle \pi}\searrow & & \swarrow{\scriptstyle \pi'} \\[2pt]
 & \Spec k[w, x, y, z]/(wz - xy) &
\end{array}`}</MD>

      <p>
        The birational map <M>{String.raw`X \dashrightarrow X'`}</M> is called the{' '}
        <strong><C id="atiyah-flop">Atiyah flop</C></strong>, <Cite k="At1" />.
      </p>

      <Expand kind="widget" title="Two different resolutions with the same fibres">
        <SmallResolutionWidget />
      </Expand>

      <p id="n22.4.12" className="scroll-mt-24">
        <strong>22.4.12.</strong> <em>Factorization of birational maps.</em> We end our discussion of
        resolution of rational maps by noting that just as Hironaka’s Theorem states that one may
        resolve all singularities of varieties in characteristic 0 by a sequence of blow-ups along
        smooth subvarieties, the <em>Weak Factorization Theorem</em> (first proved by Włodarczyk)
        states that any two birational varieties <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> in
        characteristic 0 may be related by blow-ups and blow-downs along smooth subvarieties. More
        precisely, there are varieties <M>{String.raw`X_0, \ldots, X_n`}</M>,{' '}
        <M>{String.raw`X_{01}, \ldots, X_{(n-1)n}`}</M>, with <M>{String.raw`X_0 = X`}</M> and{' '}
        <M>{String.raw`X_n = Y`}</M>, with morphisms{' '}
        <M>{String.raw`X_{i(i+1)} \to X_i`}</M> and{' '}
        <M>{String.raw`X_{i(i+1)} \to X_{i+1}`}</M> <M>{String.raw`(0 \le i < n)`}</M> which are
        blow-ups of smooth subvarieties.
      </p>

      <p id="n22.4.13" className="scroll-mt-24">
        <strong>22.4.13. Blow-ups and line bundles.</strong>
      </p>

      <Exercise num="22.4.O" title="generalizing Exercise 20.2.D">
        <p>
          Suppose <M>{String.raw`X`}</M> is a regular projective surface over{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`p`}</M> is a <M>{String.raw`k`}</M>-valued
          point. Let <M>{String.raw`\beta \colon \operatorname{Bl}_p X \to X`}</M> be the blow-up
          morphism, and let <M>{String.raw`E = E_p X`}</M> be the exceptional divisor. Consider the
          exact sequence
        </p>
        <MD>{String.raw`\Z \ \xrightarrow{\ \gamma\,:\,1 \mapsto [E]\ }\ \Pic \operatorname{Bl}_p X \ \xrightarrow{\ \alpha\ }\ \Pic(\operatorname{Bl}_p X \setminus E) \ \longrightarrow\ 0`}</MD>
        <p>
          (from (14.2.8.1)). Note that{' '}
          <M>{String.raw`\operatorname{Bl}_p X \setminus E = X \setminus p`}</M>. Show that{' '}
          <M>{String.raw`\Pic(X \setminus p) = \Pic X`}</M>. Show that{' '}
          <M>{String.raw`\beta^* \colon \Pic X \to \Pic \operatorname{Bl}_p X`}</M> gives a section to{' '}
          <M>{String.raw`\alpha`}</M>. Use <Ref to="/ch22#n22.3.5">§22.3.5</Ref> to show that{' '}
          <M>{String.raw`\sO_X(E)|_E \cong \sO_E(-1)`}</M> (so in the language of Chapter{' '}
          <Ref to="/ch20#s20.1">20</Ref>, <M>{String.raw`E`}</M> is a{' '}
          <M>{String.raw`(-1)`}</M>-curve, Definition <Ref to="/ch20#n20.2.7">20.2.7</Ref>), and from
          that show that <M>{String.raw`\gamma`}</M> is an injection. Conclude that{' '}
          <M>{String.raw`\Pic \operatorname{Bl}_p X \cong \Pic X \oplus \Z`}</M>. Describe how to find
          the intersection matrix on <M>{String.raw`N^1_{\Q}(\operatorname{Bl}_p X)`}</M> from that of{' '}
          <M>{String.raw`N^1_{\Q}(X)`}</M>.
        </p>
      </Exercise>

      <Exercise num="22.4.P">
        <p>
          Suppose <M>{String.raw`D`}</M> is an effective Cartier divisor (a curve) on{' '}
          <M>{String.raw`X`}</M>. Let <M>{String.raw`\operatorname{mult}_p D`}</M> be the
          multiplicity of <M>{String.raw`D`}</M> at <M>{String.raw`p`}</M> (Exercise{' '}
          <Ref to="/ch22#n22.4.J">22.4.J</Ref>), and let <M>{String.raw`D^{pr}`}</M> be the proper
          transform of <M>{String.raw`D`}</M>. Show that{' '}
          <M>{String.raw`\pi^*D = D^{pr} + (\operatorname{mult}_p D)E`}</M> as effective Cartier
          divisors. More precisely, show that the product of the local equation for{' '}
          <M>{String.raw`D^{pr}`}</M> and the <M>{String.raw`(\operatorname{mult}_p D)`}</M>th power
          of the local equation for <M>{String.raw`E`}</M> is the local equation for{' '}
          <M>{String.raw`\pi^*D`}</M>, and hence that (i) <M>{String.raw`\pi^*D`}</M> is an effective
          Cartier divisor, and (ii){' '}
          <M>{String.raw`\pi^*\sO_X(D) \cong \sO_{\operatorname{Bl}_p X}(D^{pr}) \otimes \sO_{\operatorname{Bl}_p X}(E)^{\otimes(\operatorname{mult}_p D)}`}</M>.
          (A special case is the equation <M>{String.raw`\ell = e + m`}</M> in Hint{' '}
          <Ref to="/ch20#n20.2.6">20.2.6</Ref>.)
        </p>
      </Exercise>

      <p id="n22.4.14" className="scroll-mt-24">
        <strong>22.4.14. Change of the canonical line bundle under blow-ups.</strong>
      </p>

      <p>
        As motivation for how the <C id="canonical-line-bundle">canonical line bundle</C> changes
        under blowing up, consider{' '}
        <M>{String.raw`\pi \colon \operatorname{Bl}_{(0,0)} \A^2 \to \A^2`}</M>. Let{' '}
        <M>{String.raw`X = \operatorname{Bl}_{(0,0)} \A^2`}</M> and{' '}
        <M>{String.raw`Y = \A^2`}</M> for convenience. We use Exercise{' '}
        <Ref to="/ch21#n21.7.A">21.7.A</Ref> to relate <M>{String.raw`\pi^*\sK_Y`}</M> to{' '}
        <M>{String.raw`\sK_X`}</M>.
      </p>

      <p>
        We pick a generator for <M>{String.raw`\sK_Y`}</M> near{' '}
        <M>{String.raw`(0,0)`}</M>: <M>{String.raw`dx \wedge dy`}</M>. (This is in fact a generator
        for <M>{String.raw`\sK_Y`}</M> everywhere on <M>{String.raw`\A^2`}</M>, but for the sake of
        generalization, we point out that all that matters is that is a generator at{' '}
        <M>{String.raw`(0,0)`}</M>, and hence <em>near</em> <M>{String.raw`(0,0)`}</M> by geometric{' '}
        <C id="nakayama">Nakayama</C>, Exercise <Ref to="/ch13#n13.7.E">13.7.E</Ref>.) When we pull
        it back to <M>{String.raw`X`}</M>, we can interpret it as a section of{' '}
        <M>{String.raw`\sK_X`}</M>, which will generate <M>{String.raw`\sK_X`}</M> away from the
        exceptional divisor <M>{String.raw`E`}</M>, but may contain <M>{String.raw`E`}</M> with some
        multiplicity <M>{String.raw`\mu`}</M>. Recall that <M>{String.raw`X`}</M> can be interpreted
        as the data of a point in <M>{String.raw`\A^2`}</M> as well as the choice of a line through
        the origin. We consider the open subset <M>{String.raw`U`}</M> where the line is not
        vertical, and thus can be written as <M>{String.raw`y = mx`}</M>. Here we have natural
        coordinates: <M>{String.raw`U = \Spec k[x, y, m]/(y - mx)`}</M>, which we can interpret as{' '}
        <M>{String.raw`\Spec k[x, m]`}</M>. The exceptional divisor <M>{String.raw`E`}</M> meets{' '}
        <M>{String.raw`U`}</M>, at <M>{String.raw`x = 0`}</M> (in the coordinates on{' '}
        <M>{String.raw`U`}</M>), so we can calculate <M>{String.raw`\mu`}</M> on this open set.
        Pulling back <M>{String.raw`dx \wedge dy`}</M> to <M>{String.raw`U`}</M>, we get
      </p>

      <MD>{String.raw`dx \wedge dy = dx \wedge d(xm) = m(dx \wedge dx) + x(dx \wedge dm) = x(dx \wedge dm)`}</MD>

      <p>
        as <M>{String.raw`dx \wedge dx = 0`}</M>. Thus{' '}
        <M>{String.raw`\pi^*(dx \wedge dy)`}</M> vanishes to order 1 along <M>{String.raw`E`}</M>.
      </p>

      <Exercise num="22.4.Q" title="cf. Unimportant Exercise 21.7.J">
        <p>
          Explain how this determines a canonical isomorphism{' '}
          <M>{String.raw`\sK_X \cong (\pi^*\sK_Y)(E)`}</M>.
        </p>
      </Exercise>

      <Exercise num="22.4.R">
        <p>
          Repeat the above calculation in dimension <M>{String.raw`n`}</M>. Show that the exceptional
          divisor appears with multiplicity <M>{String.raw`(n-1)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Count the factors of x₁ that the pullback picks up">
        <CanonicalWidget />
      </Expand>

      <Exercise num="22.4.S" star={1}>
        <p>Suppose <M>{String.raw`k`}</M> is perfect.</p>
        <p>
          (a) Suppose <M>{String.raw`Y`}</M> is a surface over <M>{String.raw`k`}</M>, and{' '}
          <M>{String.raw`p`}</M> is a regular <M>{String.raw`k`}</M>-valued point, and let{' '}
          <M>{String.raw`\beta \colon X \to Y`}</M> be the blow-up of <M>{String.raw`Y`}</M> at{' '}
          <M>{String.raw`p`}</M>. Show that{' '}
          <M>{String.raw`\sK_X \cong (\beta^*\sK_Y)(E)`}</M>. Hint: to find a generator of{' '}
          <M>{String.raw`\sK_X`}</M> near <M>{String.raw`p`}</M>, choose generators{' '}
          <M>{String.raw`\overline{x}`}</M> and <M>{String.raw`\overline{y}`}</M> of{' '}
          <M>{String.raw`\fm/\fm^2`}</M> (where <M>{String.raw`\fm`}</M> is the maximal ideal of{' '}
          <M>{String.raw`\sO_{Y,p}`}</M>), and lift them to elements of{' '}
          <M>{String.raw`\sO_{X,p}`}</M>. Why does <M>{String.raw`dx \wedge dy`}</M> generate{' '}
          <M>{String.raw`\sK_X`}</M> at <M>{String.raw`p`}</M>?
        </p>
        <p>
          (b) Repeat part (a) in arbitrary dimension (following Exercise{' '}
          <Ref to="/ch22#n22.4.R">22.4.R</Ref>).
        </p>
        <p>
          (c) Suppose <M>{String.raw`Z`}</M> is a smooth <M>{String.raw`m`}</M>-dimensional (closed)
          subvariety of a smooth <M>{String.raw`n`}</M>-dimensional variety <M>{String.raw`Y`}</M>,
          and let <M>{String.raw`\beta \colon X \to Y`}</M> be the blow-up of{' '}
          <M>{String.raw`Y`}</M> along <M>{String.raw`Z`}</M>. Show that{' '}
          <M>{String.raw`\sK_X \cong (\beta^*\sK_Y)((n - m - 1)E)`}</M>. (Recall from Theorem{' '}
          <Ref to="/ch22#n22.3.10">22.3.10</Ref> that <M>{String.raw`X = \operatorname{Bl}_Z Y`}</M>{' '}
          is smooth.)
        </p>
      </Exercise>

      <p id="n22.4.15" className="scroll-mt-24">
        <strong>22.4.15.</strong> <Stars n={1} />
        <strong>
          Dimensional cohomology vanishing for <C id="quasiprojective">quasiprojective</C> schemes
          (promised in <Ref to="/ch18#n18.2.7">§18.2.7</Ref>).
        </strong>
      </p>

      <p>
        Using the theory of blowing up, Theorem <Ref to="/ch18#n18.2.6">18.2.6</Ref> (dimensional
        cohomology vanishing for quasicoherent sheaves on projective{' '}
        <M>{String.raw`k`}</M>-schemes) can be extended to quasiprojective{' '}
        <M>{String.raw`k`}</M>-schemes. Suppose <M>{String.raw`X`}</M> is a quasiprojective{' '}
        <M>{String.raw`k`}</M>-variety of dimension <M>{String.raw`n`}</M>. We show that{' '}
        <M>{String.raw`X`}</M> may be covered by <M>{String.raw`n + 1`}</M> affine open subsets. As{' '}
        <M>{String.raw`X`}</M> is quasiprojective, there is some projective variety{' '}
        <M>{String.raw`Y`}</M> with an open embedding <M>{String.raw`X \into Y`}</M>. By replacing{' '}
        <M>{String.raw`Y`}</M> with the closure of <M>{String.raw`X`}</M> in{' '}
        <M>{String.raw`Y`}</M>, we may assume that <M>{String.raw`\dim Y = n`}</M>. Put any subscheme
        structure <M>{String.raw`Z`}</M> on the complement of <M>{String.raw`X`}</M> in{' '}
        <M>{String.raw`Y`}</M> (for example the{' '}
        <C id="reduced-subscheme-structure">reduced subscheme structure</C>,{' '}
        <Ref to="/ch08#n8.3.9">§8.3.9</Ref>). Let{' '}
        <M>{String.raw`Y' = \operatorname{Bl}_Z Y`}</M>. Then <M>{String.raw`Y'`}</M> is a projective
        variety (<Ref to="/ch22#n22.3.1">§22.3.1</Ref>), which can be covered by{' '}
        <M>{String.raw`n + 1`}</M> affine open subsets. The complement of <M>{String.raw`X`}</M> in{' '}
        <M>{String.raw`Y'`}</M> is an effective Cartier divisor (<M>{String.raw`E_Z Y`}</M>), so the
        restriction to <M>{String.raw`X`}</M> of each of these affine open subsets of{' '}
        <M>{String.raw`Y`}</M> is also affine, by Exercise{' '}
        <Ref to="/ch07#n7.3.F">7.3.F</Ref>.
      </p>

      <Remark num="22.4.16" title="Remarks">
        <p>
          (i) You might then hope that <em>any</em> dimension <M>{String.raw`n`}</M> variety can be
          covered by <M>{String.raw`n + 1`}</M> affine open subsets. This is not true. For each
          integer <M>{String.raw`m`}</M>, there is a threefold that requires at least{' '}
          <M>{String.raw`m`}</M> affine open sets to cover it, see <Cite k="RV" at="Ex. 4.9" />. By
          the discussion above, this example is necessarily not quasiprojective. (ii) Here is a fact
          useful in invariant theory, which can be proved in the same way. Suppose{' '}
          <M>{String.raw`p_1, \ldots, \ldots, p_n`}</M> are closed points on a quasiprojective{' '}
          <M>{String.raw`k`}</M>-variety <M>{String.raw`X`}</M>. Then there is an affine open subset
          of <M>{String.raw`X`}</M> containing all of them.
        </p>
      </Remark>

      <Exercise num="22.4.T" title="dimensional cohomology vanishing for quasiprojective varieties">
        <p>
          Suppose <M>{String.raw`X`}</M> is a quasiprojective <M>{String.raw`k`}</M>-scheme of
          dimension <M>{String.raw`d`}</M>. Show that for any quasicoherent sheaf{' '}
          <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>,{' '}
          <C id="sheaf-cohomology"><M>{String.raw`H^i(X, \sF)`}</M></C>{' '}
          <M>{String.raw`= 0`}</M> for <M>{String.raw`i > d`}</M>.
        </p>
      </Exercise>

      <p id="n22.4.17" className="scroll-mt-24">
        <strong>22.4.17.</strong> <Stars n={2} />
        <strong>Deformation to the normal cone (Figure 22.3).</strong>
      </p>

      <p>
        The following construction is key to the modern understanding of intersection theory in
        algebraic geometry, as developed by Fulton and MacPherson, <Cite k="F" />.
      </p>

      <Exercise num="22.4.U" title="deformation to the normal cone">
        <p>
          Suppose <M>{String.raw`Y`}</M> is a <M>{String.raw`k`}</M>-variety, and{' '}
          <M>{String.raw`X \into Y`}</M> is a closed subscheme.
        </p>
        <p>
          (a) Show that the exceptional divisor of{' '}
          <M>{String.raw`\beta \colon \operatorname{Bl}_{X \times 0}(Y \times \A^1) \to Y \times \A^1`}</M>{' '}
          is isomorphic to the projective completion of the normal cone to <M>{String.raw`X`}</M> in{' '}
          <M>{String.raw`Y`}</M>.
        </p>
        <p>
          (b) Let{' '}
          <M>{String.raw`\pi \colon \operatorname{Bl}_{X \times 0}(Y \times \A^1) \to \A^1`}</M> be
          the composition of <M>{String.raw`\beta`}</M> with the projection to{' '}
          <M>{String.raw`\A^1`}</M>. Show that <M>{String.raw`\pi^*(0)`}</M> is the scheme-theoretic
          union of <M>{String.raw`\operatorname{Bl}_X Y`}</M> with the projective completion of the
          normal cone to <M>{String.raw`X`}</M> in <M>{String.raw`Y`}</M>, and the intersection of
          these two subschemes may be identified with <M>{String.raw`E_X Y`}</M>, which is a closed
          subscheme of <M>{String.raw`\operatorname{Bl}_X Y`}</M> in the usual way (as the
          exceptional divisor of the blow-up{' '}
          <M>{String.raw`\operatorname{Bl}_X Y \to Y`}</M>), and a closed subscheme of the projective
          completion of the normal cone as described in Exercise{' '}
          <Ref to="/ch08#n8.2.Q">8.2.Q</Ref>.
        </p>
      </Exercise>

      <p>The map</p>

      <MD>{String.raw`\operatorname{Bl}_{X \times 0}(Y \times \A^1) \setminus \operatorname{Bl}_X Y \to \A^1`}</MD>

      <p>
        is called the <strong>deformation to the normal cone</strong> (short for{' '}
        <em>deformation of <M>{String.raw`Y`}</M> to the normal cone of <M>{String.raw`X`}</M> in{' '}
        <M>{String.raw`Y`}</M></em>). Notice that the fiber above every{' '}
        <M>{String.raw`k`}</M>-point away from <M>{String.raw`0 \in \A^1`}</M> is canonically
        isomorphic to <M>{String.raw`Y`}</M>, and the fiber over <M>{String.raw`0`}</M> is the normal
        cone. Because this family is “nice” (more precisely, <em><C id="flat-morphism">flat</C></em>,
        the topic of Chapter <Ref to="/ch24#s24.1">24</Ref>), we can prove things about general{' '}
        <M>{String.raw`Y`}</M> (near <M>{String.raw`X`}</M>) by way of this degeneration. (We will
        see in <Ref to="/ch24#n24.4.10">§24.4.10</Ref> that the deformation to the normal cone is a{' '}
        <em>flat</em> morphism, which is useful in intersection theory.)
      </p>

      <Fig id="22.3" />

      <Expand kind="widget" title="Walk along A¹ and watch the fibre break">
        <DeformationWidget />
      </Expand>
    </Section>
  )
}
