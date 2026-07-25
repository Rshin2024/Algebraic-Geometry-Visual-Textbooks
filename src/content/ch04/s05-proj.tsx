import { useState } from 'react'
import {
  M, MD, EqTag, Section, Definition, Remark, Example, Exercise, C, Expand, Fig, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Stepper,
  Plot, Axes, ParamCurve, Curve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Figure 4.9: lines through the origin, the affine cone, and slices of it. */
function ConesAndLines() {
  const [mode, setMode] = useState<'lines' | 'cone'>('lines')
  const [deg, setDeg] = useState(30)
  const [h100, setH100] = useState(100)
  const th = (deg * Math.PI) / 180
  const h = h100 / 100
  const slope = Math.tan(th)
  const meetsChart = Math.abs(Math.cos(th)) > 1e-9 && Math.abs(th - Math.PI / 2) > 1e-9

  return (
    <WidgetFrame
      title="Lines through the origin, and the cone over a conic"
      onReset={() => { setMode('lines'); setDeg(30); setH100(100) }}
      caption={
        <>
          <strong>lines:</strong> a point of <M>{String.raw`\P^n`}</M> <em>is</em> a line through the
          origin of <M>{String.raw`\R^{n+1}`}</M>. The affine chart is the slice{' '}
          <M>{String.raw`x_n=1`}</M>; the one line the chart cannot see is the horizontal one, and
          that is the point &ldquo;at infinity&rdquo; in{' '}
          <M>{String.raw`\P^{n+1}=\R^{n+1}\coprod\P^n`}</M>.{' '}
          <strong>cone:</strong> the equation <M>{String.raw`x^2+y^2=z^2`}</M> is homogeneous, so its
          zero set is a union of lines — the affine cone. Slicing at{' '}
          <M>{String.raw`z=h`}</M> gives a circle of radius <M>{String.raw`h`}</M>; slicing at{' '}
          <M>{String.raw`h=0`}</M> collapses to the vertex.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'lines', label: 'lines through 0' },
            { value: 'cone', label: 'the cone x²+y²=z²' },
          ]}
        />
      </Row>
      {mode === 'lines' ? (
        <>
          <Row>
            <Slider label="direction (degrees)" value={deg} onChange={setDeg} min={-89} max={89} />
          </Row>
          <Plot xDomain={[-2.6, 2.6]} yDomain={[-0.6, 1.9]} height={210}>
            <Axes grid />
            <Seg from={[-2.6, 1]} to={[2.6, 1]} stroke="#0f766e" width={2} />
            <Note x={-2.5} y={1.12} fill="#0f766e">the affine chart x₁ = 1</Note>
            <Seg from={[-2.4, -2.4 * slope]} to={[2.4, 2.4 * slope]} stroke="#7c3aed" width={2} />
            {meetsChart && slope !== 0 && <Dot x={1 / slope} y={1} r={4.5} fill="#7c3aed" />}
            {slope === 0 && <Note x={0.15} y={0.15}>this line never meets the chart: a point at infinity</Note>}
            <Dot x={0} y={0} r={3} />
          </Plot>
          <Row>
            <Readout label="line" value={slope === 0 ? 'y = 0' : `y = ${slope.toFixed(2)} x`} />
            <Readout
              label="point of the chart"
              value={slope === 0 ? 'none — at infinity' : (1 / slope).toFixed(3)}
            />
            <Readout label="homogeneous coordinates" value={`[${Math.cos(th).toFixed(2)} : ${Math.sin(th).toFixed(2)}]`} />
          </Row>
        </>
      ) : (
        <>
          <Row>
            <Slider label={<M>{String.raw`z=h`}</M>} value={h100} onChange={setH100} min={0} max={160} format={(v) => (v / 100).toFixed(2)} />
          </Row>
          <Plot xDomain={[-2, 2]} yDomain={[-1.8, 1.8]} height={230}>
            <Seg from={[0, 0]} to={[1.6, 1.6]} stroke="#a8a29e" />
            <Seg from={[0, 0]} to={[-1.6, 1.6]} stroke="#a8a29e" />
            <Seg from={[0, 0]} to={[1.6, -1.6]} stroke="#a8a29e" />
            <Seg from={[0, 0]} to={[-1.6, -1.6]} stroke="#a8a29e" />
            <ParamCurve
              x={(t) => h * Math.cos(t)}
              y={(t) => h + 0.28 * h * Math.sin(t)}
              t0={0}
              t1={2 * Math.PI}
              closed
              stroke="#7c3aed"
            />
            <Dot x={0} y={0} r={3.5} />
            <Note x={-1.95} y={1.55}>affine cone in R³</Note>
            <Note x={0.1} y={-0.2}>vertex</Note>
          </Plot>
          <Row>
            <Readout label="slice at height h" value={h === 0 ? 'the vertex alone' : `circle of radius ${h.toFixed(2)}`} />
            <Readout label="as a subset of P²" value="the conic x²+y²−z²=0" />
          </Row>
        </>
      )}
    </WidgetFrame>
  )
}

/** Remark 4.5.3: the space of degree-`d` forms in `n + 1` variables. */
function HypersurfaceCount() {
  const [n, setN] = useState(2)
  const [d, setD] = useState(2)
  const binom = (a: number, b: number) => {
    let r = 1
    for (let i = 0; i < b; i++) r = (r * (a - i)) / (i + 1)
    return Math.round(r)
  }
  const dim = binom(n + d, d)

  return (
    <WidgetFrame
      title="How many degree-d hypersurfaces are there in Pⁿ?"
      onReset={() => { setN(2); setD(2) }}
      caption={
        <>
          Degree-<M>{String.raw`d`}</M> forms in <M>{String.raw`n+1`}</M> variables form a vector
          space of dimension <M>{String.raw`\binom{n+d}{d}`}</M>, and a form and its nonzero multiples
          cut out the same subscheme — so the hypersurfaces themselves are parametrised by a
          projective space one dimension smaller. Plane conics{' '}
          (<M>{String.raw`n=2`}</M>, <M>{String.raw`d=2`}</M>) give the classical{' '}
          <M>{String.raw`\P^5`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label="n" value={n} onChange={setN} min={1} max={5} />
        <Stepper label="d" value={d} onChange={setD} min={1} max={6} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim_k\ (\text{degree-}d\text{ forms})`}</M>} value={dim} />
        <Readout label="the family of hypersurfaces" value={<M>{String.raw`\P^{${dim - 1}}`}</M>} />
      </Row>
      <p className="text-[13px] text-stone-600">
        <M>{String.raw`n=1,\ d=1`}</M>: points on a line, parametrised by{' '}
        <M>{String.raw`\P^1`}</M> again. <M>{String.raw`n=3,\ d=3`}</M>: cubic surfaces, a{' '}
        <M>{String.raw`\P^{19}`}</M> — the family in which the twenty-seven lines of{' '}
        <Ref to="/ch27">Chapter 27</Ref> live.
      </p>
    </WidgetFrame>
  )
}

const MONOMIALS: { key: string; tex: string; deg: number }[] = [
  { key: '1', tex: '1', deg: 0 },
  { key: 'x', tex: 'x', deg: 1 },
  { key: 'y', tex: 'y', deg: 1 },
  { key: 'x2', tex: 'x^2', deg: 2 },
  { key: 'xy', tex: 'xy', deg: 2 },
  { key: 'y2', tex: 'y^2', deg: 2 },
  { key: 'x3', tex: 'x^3', deg: 3 },
  { key: 'x2y', tex: 'x^2y', deg: 3 },
]

/** §4.5.5: splitting an element of a graded ring into its homogeneous pieces. */
function GradedPieces() {
  const [on, setOn] = useState<Record<string, boolean>>({ x: true, y2: true, '1': true })
  const chosen = MONOMIALS.filter((m) => on[m.key])
  const byDeg = new Map<number, string[]>()
  for (const m of chosen) byDeg.set(m.deg, [...(byDeg.get(m.deg) ?? []), m.tex])
  const degs = [...byDeg.keys()].sort((a, b) => a - b)
  const homogeneous = degs.length <= 1

  return (
    <WidgetFrame
      title="Homogeneous pieces in k[x, y]"
      onReset={() => setOn({ x: true, y2: true, '1': true })}
      caption={
        <>
          A graded ring is a ring that has been sorted into bins by degree, with multiplication
          adding degrees. Every element splits uniquely into pieces, one per bin, and an element is{' '}
          <em>homogeneous</em> when only one bin is occupied. Exercise 4.5.C(a) says an ideal is
          homogeneous exactly when it is closed under this splitting.
        </>
      }
    >
      <Row>
        {MONOMIALS.map((m) => (
          <Toggle
            key={m.key}
            label={<M>{m.tex}</M>}
            value={!!on[m.key]}
            onChange={(v) => setOn((o) => ({ ...o, [m.key]: v }))}
          />
        ))}
      </Row>
      <div className="space-y-1">
        {degs.length === 0 ? (
          <p className="text-[13px] text-stone-500">Nothing selected: the element is 0.</p>
        ) : (
          degs.map((d) => (
            <div key={d} className="flex items-baseline gap-2 text-[13px]">
              <span className="w-16 shrink-0 text-stone-500">
                <M>{String.raw`S_{${d}}`}</M>
              </span>
              <M>{byDeg.get(d)!.join(' + ')}</M>
            </div>
          ))
        )}
      </div>
      <Row>
        <Readout label="homogeneous?" value={homogeneous ? 'yes' : 'no'} />
        <Readout label="degree" value={homogeneous && degs.length === 1 ? degs[0] : '—'} />
        <Readout label={<M>{String.raw`\text{in }S_+?`}</M>} value={degs.length > 0 && degs.every((d) => d > 0) ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** §4.5.7: which homogeneous primes of `k[x, y]` are points of `Proj`. */
function RelevantPrimes() {
  const [id, setId] = useState('zero')
  const [t, setT] = useState(2)

  const table: Record<string, { tex: string; homog: boolean; prime: boolean; containsPlus: boolean; note: string }> = {
    zero: { tex: '(0)', homog: true, prime: true, containsPlus: false, note: 'the generic point of P¹' },
    x: { tex: '(x)', homog: true, prime: true, containsPlus: false, note: 'the closed point [0 : 1]' },
    y: { tex: '(y)', homog: true, prime: true, containsPlus: false, note: 'the closed point [1 : 0]' },
    line: { tex: `(x - ${t}y)`, homog: true, prime: true, containsPlus: false, note: `the closed point [${t} : 1]` },
    irr: { tex: '(x, y) = S_+', homog: true, prime: true, containsPlus: true, note: 'irrelevant — not a point of Proj' },
    sq: { tex: '(x^2)', homog: true, prime: false, containsPlus: false, note: 'not prime, so not a point' },
    inhom: { tex: '(x - 1)', homog: false, prime: true, containsPlus: false, note: 'not homogeneous, so not even a candidate' },
  }
  const e = table[id]
  const isPoint = e.homog && e.prime && !e.containsPlus

  return (
    <WidgetFrame
      title="Points of Proj k[x, y]"
      onReset={() => { setId('zero'); setT(2) }}
      caption={
        <>
          Three filters in series: homogeneous, prime, and <em>not</em> containing{' '}
          <M>{String.raw`S_+`}</M>. What survives is exactly <M>{String.raw`\P^1`}</M>: one generic
          point and one closed point for each ratio <M>{String.raw`[a:b]`}</M>. The irrelevant ideal
          is the one homogeneous prime that gets filtered out, which is why it is called irrelevant.
        </>
      }
    >
      <Row>
        <Choice
          value={id}
          onChange={setId}
          options={[
            { value: 'zero', label: '(0)' },
            { value: 'x', label: '(x)' },
            { value: 'y', label: '(y)' },
            { value: 'line', label: '(x − ty)' },
            { value: 'irr', label: '(x, y)' },
            { value: 'sq', label: '(x²)' },
            { value: 'inhom', label: '(x − 1)' },
          ]}
        />
        {id === 'line' && <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-4} max={4} />}
      </Row>
      <Row>
        <Readout label="ideal" value={<M>{e.tex}</M>} />
        <Readout label="homogeneous?" value={e.homog ? 'yes' : 'no'} />
        <Readout label="prime?" value={e.prime ? 'yes' : 'no'} />
        <Readout label={<M>{String.raw`\supset S_+?`}</M>} value={e.containsPlus ? 'yes' : 'no'} />
      </Row>
      <Row>
        <Readout label="a point of Proj?" value={isPoint ? 'yes' : 'no'} />
        <Readout label="which one" value={e.note} />
      </Row>
    </WidgetFrame>
  )
}

/** (4.5.7.1): the degree-zero part of a localised graded ring. */
function DegreeZeroPart() {
  const [f, setF] = useState<'x0' | 'x1' | 'x2' | 'x2sq' | 'x0x2'>('x2')
  const meta = {
    x0: { tex: 'x_0', deg: 1 },
    x1: { tex: 'x_1', deg: 1 },
    x2: { tex: 'x_2', deg: 1 },
    x2sq: { tex: 'x_2^2', deg: 2 },
    x0x2: { tex: 'x_0x_2', deg: 2 },
  }[f]

  // monomials of degree = deg f in x_0, x_1, x_2
  const mons: string[] = []
  for (let a = meta.deg; a >= 0; a--)
    for (let b = meta.deg - a; b >= 0; b--) {
      const c = meta.deg - a - b
      const parts: string[] = []
      if (a) parts.push(a === 1 ? 'x_0' : `x_0^${a}`)
      if (b) parts.push(b === 1 ? 'x_1' : `x_1^${b}`)
      if (c) parts.push(c === 1 ? 'x_2' : `x_2^${c}`)
      mons.push(parts.join('') || '1')
    }

  return (
    <WidgetFrame
      title="((S•)_f)₀, the affine building block"
      onReset={() => setF('x2')}
      caption={
        <>
          Inverting <M>{String.raw`f`}</M> makes <M>{String.raw`1/f`}</M> a legal element of degree{' '}
          <M>{String.raw`-\deg f`}</M>, so the ring acquires negative degrees. Take the degree-zero
          slice and you get an ordinary ring — the coordinate ring of an affine chart. For{' '}
          <M>{String.raw`f=x_i`}</M> this recovers exactly (4.4.9.1); for higher-degree{' '}
          <M>{String.raw`f`}</M> the chart is smaller and the ring is stranger.
        </>
      }
    >
      <Row>
        <Choice
          value={f}
          onChange={setF}
          options={[
            { value: 'x0', label: 'x₀' },
            { value: 'x1', label: 'x₁' },
            { value: 'x2', label: 'x₂' },
            { value: 'x2sq', label: 'x₂²' },
            { value: 'x0x2', label: 'x₀x₂' },
          ]}
        />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\deg f`}</M>} value={meta.deg} />
        <Readout label={<M>{String.raw`\deg(1/f)`}</M>} value={-meta.deg} />
      </Row>
      <p className="text-[13px] text-stone-600">
        Degree-zero elements built from a single monomial of degree <M>{String.raw`\deg f`}</M> over{' '}
        <M>{meta.tex}</M>:
      </p>
      <p className="text-center">
        <M>{mons.map((m) => String.raw`\dfrac{${m}}{${meta.tex}}`).join(',\\quad ')}</M>
      </p>
      <p className="text-[13px] text-stone-600">
        These (together with all the other degree-zero fractions{' '}
        <M>{String.raw`m/f^k`}</M>) generate <M>{String.raw`((S_\bullet)_f)_0`}</M>. For{' '}
        <M>{String.raw`f=x_2`}</M> the list is <M>{String.raw`x_0/x_2,\ x_1/x_2,\ 1`}</M>, i.e.{' '}
        <M>{String.raw`k[x_{0/2},x_{1/2}]`}</M> — the chart <M>{String.raw`U_2`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** §4.5.12 / Exercise 4.5.Q: one-dimensional subspaces of `V` versus closed points of `PV`. */
function ProjectivizationWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(2)
  const [c, setC] = useState(0)
  const [scale, setScale] = useState(3)
  const g = (() => {
    const gg = (x: number, y: number): number => (y ? gg(y, x % y) : Math.abs(x))
    return gg(gg(a, b), c) || 1
  })()
  const zero = a === 0 && b === 0 && c === 0

  return (
    <WidgetFrame
      title="Lines in V and points of PV"
      onReset={() => { setA(1); setB(2); setC(0); setScale(3) }}
      caption={
        <>
          Rescaling the vector never moves the point: that is the whole content of{' '}
          <M>{String.raw`[a_0,\dots,a_n]=[\lambda a_0,\dots,\lambda a_n]`}</M>, and it is why{' '}
          <M>{String.raw`\P V`}</M> is a set of <em>lines</em>, not of vectors. The zero vector spans
          no line, which is the reason the <M>{String.raw`a_i`}</M> may not all vanish — and, on the
          <M>{String.raw`\Proj`}</M> side, the reason <M>{String.raw`S_+`}</M> is irrelevant.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a_0`}</M>} value={a} onChange={setA} min={-4} max={4} />
        <Slider label={<M>{String.raw`a_1`}</M>} value={b} onChange={setB} min={-4} max={4} />
        <Slider label={<M>{String.raw`a_2`}</M>} value={c} onChange={setC} min={-4} max={4} />
        <Slider label={<M>{String.raw`\lambda`}</M>} value={scale} onChange={setScale} min={-4} max={4} />
      </Row>
      <Row>
        <Readout label="vector" value={`(${a}, ${b}, ${c})`} />
        <Readout label="rescaled" value={`(${a * scale}, ${b * scale}, ${c * scale})`} />
        <Readout
          label="point of PV"
          value={zero ? 'not a point — the zero vector spans no line' : `[${a / g} : ${b / g} : ${c / g}]`}
        />
      </Row>
      <Row>
        <Readout label="same point after rescaling?" value={zero || scale === 0 ? '—' : 'yes'} />
        <Readout
          label="linear forms vanishing on it"
          value={zero ? '—' : `all ℓ with ${a}ℓ(e₀) + ${b}ℓ(e₁) + ${c}ℓ(e₂) = 0`}
        />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S45() {
  return (
    <Section num="4.5" title="Projective schemes, and the Proj construction">
      <p>
        <C id="projective-scheme">Projective schemes</C> are important for a number of reasons. Here
        are a few. Schemes that were of &ldquo;classical interest&rdquo; in geometry — and those that
        you would have cared about before knowing about schemes — are all projective or an open
        subset thereof (basically, <em><C id="quasiprojective">quasiprojective</C></em>, see §4.5.9).
        Moreover, most &ldquo;schemes of interest&rdquo; tend to be projective or quasiprojective. In
        fact, it is very hard to even give an example of a scheme satisfying basic properties — for
        example, finite type and &ldquo;Hausdorff&rdquo; (&ldquo;separated&rdquo;) over a field —
        that is provably not quasiprojective. For complex geometers: it is hard to find a compact
        complex variety that is provably not projective (see Remark 10.3.6), and it is quite hard to
        come up with a complex variety that is provably not an open subset of a projective variety.
        So projective schemes are really ubiquitous. Also, the notion of &ldquo;projective{' '}
        <M>{String.raw`k`}</M>-scheme&rdquo; is a good approximation of the algebro-geometric version
        of <C id="compactness">compactness</C> (&ldquo;<C id="proper-morphism">properness</C>&rdquo;, see{' '}
        <Ref to="/ch10">§10.3</Ref>).
      </p>
      <p>
        Finally, although projective schemes may be obtained by gluing together affine schemes, and
        we know that keeping track of gluing can be annoying, there is a simple means of dealing with
        them without worrying about gluing. Just as there is a rough dictionary between rings and
        affine schemes, we will have a (slightly looser) analogous dictionary between{' '}
        <C id="graded-ring">graded rings</C> and projective schemes. Just as one can work with affine
        schemes by instead working with rings, one can work with projective schemes by instead
        working with graded rings.
      </p>

      <p>
        <RunIn>4.5.1. Motivation from classical geometry.</RunIn>
      </p>
      <p>
        For geometric intuition, we recall how one thinks of projective space
        &ldquo;classically&rdquo; (in the classical topology, over the real numbers).{' '}
        <M>{String.raw`\P^n`}</M> can be interpreted as the lines through the origin in{' '}
        <M>{String.raw`\R^{n+1}`}</M>. Thus subsets of <M>{String.raw`\P^n`}</M> correspond to unions
        of lines through the origin of <M>{String.raw`\R^{n+1}`}</M>, and closed subsets correspond
        to such unions which are closed. (The same is not true with &ldquo;closed&rdquo; replaced by
        &ldquo;open&rdquo;!)
      </p>
      <p>
        One often pictures <M>{String.raw`\P^n`}</M> as being the &ldquo;points at infinite
        distance&rdquo; in <M>{String.raw`\R^{n+1}`}</M>, where the points infinitely far in one
        direction are associated with the points infinitely far in the opposite direction. We can
        make this more precise using the decomposition
      </p>
      <MD>{String.raw`\P^{n+1}=\R^{n+1}\coprod\P^n`}</MD>
      <p>
        by which we mean that there is an open subset in <M>{String.raw`\P^{n+1}`}</M> identified
        with <M>{String.raw`\R^{n+1}`}</M> (the points with last &ldquo;projective
        coordinate&rdquo; nonzero), and the complementary closed subset identified with{' '}
        <M>{String.raw`\P^n`}</M> (the points with last &ldquo;projective coordinate&rdquo; zero).
        (The phrase &ldquo;projective coordinate&rdquo; will be formally defined in §4.5.8, but we
        will use it even before then, in Exercises 4.5.A and 4.5.B.)
      </p>
      <p>
        Then for example any equation cutting out some set <M>{String.raw`V`}</M> of points in{' '}
        <M>{String.raw`\P^n`}</M> will also cut out some set of points in{' '}
        <M>{String.raw`\R^{n+1}`}</M> that will be a closed union of lines. We call this the{' '}
        <em><C id="affine-cone">affine cone</C></em> of <M>{String.raw`V`}</M>. These equations will
        cut out some union of <M>{String.raw`\P^1`}</M>&rsquo;s in <M>{String.raw`\P^{n+1}`}</M>, and
        we call this the <em><C id="projective-cone">projective cone</C></em> of{' '}
        <M>{String.raw`V`}</M>. The projective cone is the disjoint union of the affine cone and{' '}
        <M>{String.raw`V`}</M>. For example, the affine cone over{' '}
        <M>{String.raw`x^2+y^2=z^2`}</M> in <M>{String.raw`\P^2`}</M> is just the
        &ldquo;classical&rdquo; picture of a cone in <M>{String.raw`\R^3`}</M>, see Figure 4.9. We
        will make this analogy precise in our algebraic setting in{' '}
        <Ref to="/ch08">§8.2.12</Ref>.
      </p>

      <Fig id="4.9" />
      <Expand kind="widget" title="Turn a line into a point, and a conic into a cone">
        <p>
          Two gears mesh here. Homogeneity of an equation means its zero set is closed under scaling,
          hence a union of lines through the origin; and a union of lines through the origin is
          exactly a subset of projective space. Slice at height <M>{String.raw`1`}</M> and you are
          back in the affine chart; slice at height <M>{String.raw`0`}</M> and you are at the vertex,
          which is the point the chart cannot reach.
        </p>
        <ConesAndLines />
      </Expand>

      <p>
        <RunIn>4.5.2. Projective schemes, a first description.</RunIn>
      </p>
      <p>
        We now describe a construction of projective schemes, which will help motivate the{' '}
        <C id="proj">Proj</C> construction. We begin by giving an algebraic interpretation of the
        cone just described. We switch coordinates from <M>{String.raw`x,y,z`}</M> to{' '}
        <M>{String.raw`x_0,x_1,x_2`}</M> in order to use the notation of §4.4.9.
      </p>

      <Exercise num="4.5.A" title="Worth doing before reading the rest of this section">
        <p>
          Consider <M>{String.raw`\P^2_k`}</M>, with projective coordinates{' '}
          <M>{String.raw`x_0`}</M>, <M>{String.raw`x_1`}</M>, and <M>{String.raw`x_2`}</M>. (The
          terminology &ldquo;projective coordinate&rdquo; will not be formally defined until §4.5.8,
          but you should be able to solve this problem anyway.) Think through how to define a scheme
          that should be interpreted as <M>{String.raw`x_0^2+x_1^2-x_2^2=0`}</M> &ldquo;in{' '}
          <M>{String.raw`\P^2_k`}</M>&rdquo;. Hint: in the affine open subset corresponding to{' '}
          <M>{String.raw`x_2\neq 0`}</M>, it should (in the language of 4.4.9) be cut out by{' '}
          <M>{String.raw`x_{0/2}^2+x_{1/2}^2-1=0`}</M>, i.e., it should &ldquo;be&rdquo; the scheme{' '}
          <M>{String.raw`\Spec k[x_{0/2},x_{1/2}]/(x_{0/2}^2+x_{1/2}^2-1)`}</M>. You can similarly
          guess what it should be on the other two standard open sets, and show that the three
          schemes glue together.
        </p>
      </Exercise>

      <Remark num="4.5.3" title="Degree d hypersurfaces in Pⁿ">
        <p>
          We informally observe that degree <M>{String.raw`d`}</M> homogeneous polynomials in{' '}
          <M>{String.raw`n+1`}</M> variables over a field form a vector space of dimension{' '}
          <M>{String.raw`\binom{n+d}{d}`}</M>. (This is essentially the content of Exercise 8.2.K and
          Exercise 14.1.C.) It is almost true that two polynomials cut out the same subset of{' '}
          <M>{String.raw`\P^n_k`}</M> if one is a nonzero multiple of the other. Unfortunately, the
          examples of <M>{String.raw`x^2y=0`}</M> and <M>{String.raw`xy^2=0`}</M> show that this
          isn&rsquo;t quite right. You will later be able to check that two polynomials cut out the
          same <em>closed subscheme</em> (whatever that means) if <em>and only if</em> one is a
          nonzero multiple of the other. (This is some evidence that the notion of a &ldquo;closed
          subscheme&rdquo; is better than that of a &ldquo;closed subset&rdquo;.) The zero polynomial
          doesn&rsquo;t really cut out a hypersurface in any reasonable sense of the word. Thus we
          informally imagine that &ldquo;degree <M>{String.raw`d`}</M> hypersurfaces in{' '}
          <M>{String.raw`\P^n`}</M> are parametrized by{' '}
          <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M>&rdquo;. This intuition will come up repeatedly
          (in special cases), and we will give it some precise meaning in §28.3.5. (We will properly
          define <em>hypersurfaces</em> in §8.2.2, once we have the language of closed subschemes. At
          that time we will also define line, hyperplane, quadric hypersurfaces, conic curves, and
          other wondrous notions.)
        </p>
      </Remark>

      <Expand kind="widget" title="Count the coefficients yourself">
        <p>
          The mechanism is pure bookkeeping — but it is bookkeeping that turns &ldquo;the set of all
          conics&rdquo; into a <em>space</em>, which is where moduli theory begins.
        </p>
        <HypersurfaceCount />
      </Expand>

      <Exercise num="4.5.B">
        <p>
          More generally, consider <M>{String.raw`\P^n_A`}</M>, with projective coordinates{' '}
          <M>{String.raw`x_0,\dots,x_n`}</M>. Given a collection of homogeneous polynomials{' '}
          <M>{String.raw`f_i\in A[x_0,\dots,x_n]`}</M>, make sense of the scheme &ldquo;cut out in{' '}
          <M>{String.raw`\P^n_A`}</M> by the <M>{String.raw`f_i`}</M>.&rdquo; (This will later be
          made precise as an example of a &ldquo;vanishing scheme&rdquo;, see Exercise 4.5.P.) Hint:
          you will be able to piggyback on Exercise 4.4.D to make this quite straightforward.
        </p>
      </Exercise>

      <p>
        This can be taken as the definition of a <em>projective <M>{String.raw`A`}</M>-scheme</em>,
        but we will wait until §4.5.9 to state it a little better.
      </p>

      <p>
        <RunIn>4.5.4. Preliminaries on graded rings.</RunIn>
      </p>
      <p>
        The Proj construction produces a scheme out of a graded ring. We now give some background on
        graded rings.
      </p>

      <p>
        <RunIn>4.5.5. <M>{String.raw`\Z`}</M>-graded rings.</RunIn>A{' '}
        <strong><M>{String.raw`\Z`}</M>-graded ring</strong> is a ring{' '}
        <M>{String.raw`S_\bullet=\oplus_{n\in\Z}S_n`}</M> (the subscript is called the{' '}
        <strong>grading</strong>), where multiplication respects the grading, i.e., sends{' '}
        <M>{String.raw`S_m\times S_n`}</M> to <M>{String.raw`S_{m+n}`}</M>. Clearly{' '}
        <M>{String.raw`S_0`}</M> is a subring, each <M>{String.raw`S_n`}</M> is an{' '}
        <M>{String.raw`S_0`}</M>-module, and <M>{String.raw`S_\bullet`}</M> is a{' '}
        <C id="algebra-over-a-ring"><M>{String.raw`S_0`}</M>-algebra</C>. Suppose for the remainder
        of §4.5.5 that <M>{String.raw`S_\bullet`}</M> is a <M>{String.raw`\Z`}</M>-graded ring. Those
        elements of some <M>{String.raw`S_n`}</M> are called{' '}
        <strong>homogeneous elements</strong> of <M>{String.raw`S_\bullet`}</M>; nonzero homogeneous
        elements have an obvious <strong>degree</strong>. An ideal <M>{String.raw`I`}</M> of{' '}
        <M>{String.raw`S_\bullet`}</M> is a{' '}
        <strong><C id="homogeneous-ideal">homogeneous ideal</C></strong> (or a{' '}
        <strong>graded ideal</strong>, although we won&rsquo;t use this terminology) if it is
        generated by homogeneous elements.
      </p>

      <Exercise num="4.5.C">
        <p>
          (a) Show that an ideal <M>{String.raw`I`}</M> is homogeneous if and only if it contains the
          degree <M>{String.raw`n`}</M> piece of each of its elements for each{' '}
          <M>{String.raw`n`}</M>. (Hence <M>{String.raw`I`}</M> can be decomposed into homogeneous
          pieces, <M>{String.raw`I=\oplus I_n`}</M>, and <M>{String.raw`S_\bullet/I`}</M> has a
          natural <M>{String.raw`\Z`}</M>-grading. This is the reason for the name{' '}
          <em>homogeneous ideal</em>.)
        </p>
        <p>
          (b) Show that the set of homogeneous ideals of a given <M>{String.raw`\Z`}</M>-graded ring{' '}
          <M>{String.raw`S_\bullet`}</M> is closed under sum, product, intersection, and radical.
        </p>
        <p>
          (c) Show that a homogeneous ideal <M>{String.raw`I\subset S_\bullet`}</M> is prime if{' '}
          <M>{String.raw`I\neq S_\bullet`}</M>, and if for any <em>homogeneous</em>{' '}
          <M>{String.raw`a,b\in S_\bullet`}</M>, if <M>{String.raw`ab\in I`}</M>, then{' '}
          <M>{String.raw`a\in I`}</M> or <M>{String.raw`b\in I`}</M>.
        </p>
      </Exercise>

      <p>
        If <M>{String.raw`T`}</M> is a multiplicative subset of <M>{String.raw`S_\bullet`}</M>{' '}
        containing only homogeneous elements, then <M>{String.raw`T^{-1}S_\bullet`}</M> has a natural
        structure as a <M>{String.raw`\Z`}</M>-graded ring.
      </p>
      <p>
        (Everything in §4.5.5 can be generalized: <M>{String.raw`\Z`}</M> can be replaced by an
        arbitrary abelian <C id="group">group</C>.)
      </p>

      <Expand kind="widget" title="Sort a polynomial into its degree bins">
        <p>
          Grading is a filing system, and almost everything in this section is a statement that some
          operation respects the filing. Toggle monomials on and off and watch which statements
          survive: sums within one bin stay homogeneous, sums across bins do not, and products simply
          add the bin numbers.
        </p>
        <GradedPieces />
      </Expand>

      <p>
        <RunIn>
          4.5.6. <M>{String.raw`\Z^{\ge0}`}</M>-graded rings, graded ring over A, and finitely
          generated graded rings.
        </RunIn>
        A <strong><M>{String.raw`\Z^{\ge0}`}</M>-graded ring</strong> is a{' '}
        <M>{String.raw`\Z`}</M>-graded ring with no elements of negative degree.
      </p>
      <p className="font-semibold">
        For the remainder of the book, <em>graded ring</em> will refer to a{' '}
        <M>{String.raw`\Z^{\ge0}`}</M>-graded ring. Warning: this convention is nonstandard (for good
        reason).
      </p>
      <p>
        From now on, unless otherwise stated, <M>{String.raw`S_\bullet`}</M> is assumed to be a
        graded ring. Fix a ring <M>{String.raw`A`}</M>, which we call the{' '}
        <strong>base ring</strong>. If <M>{String.raw`S_0=A`}</M>, we say that{' '}
        <M>{String.raw`S_\bullet`}</M> is a <strong>graded ring over</strong>{' '}
        <M>{String.raw`A`}</M>. A key example is <M>{String.raw`A[x_0,\dots,x_n]`}</M>, or more
        generally <M>{String.raw`A[x_0,\dots,x_n]/I`}</M> where <M>{String.raw`I`}</M> is a
        homogeneous ideal with <M>{String.raw`I\cap S_0=0`}</M> (cf. Exercise 4.5.B). Here we take
        the conventional grading on <M>{String.raw`A[x_0,\dots,x_n]`}</M>, where each{' '}
        <M>{String.raw`x_i`}</M> has weight 1.
      </p>
      <p>
        The subset <M>{String.raw`S_+:=\oplus_{i>0}S_i\subset S_\bullet`}</M> is an ideal, called the{' '}
        <strong><C id="irrelevant-ideal">irrelevant ideal</C></strong>. The reason for the name
        &ldquo;irrelevant&rdquo; will be clearer in a few paragraphs. If the irrelevant ideal{' '}
        <M>{String.raw`S_+`}</M> is a finitely generated ideal, we say that{' '}
        <M>{String.raw`S_\bullet`}</M> is a <strong>finitely generated graded ring over</strong>{' '}
        <M>{String.raw`A`}</M>. If <M>{String.raw`S_\bullet`}</M> is generated by{' '}
        <M>{String.raw`S_1`}</M> as an <M>{String.raw`A`}</M>-algebra, we say that{' '}
        <M>{String.raw`S_\bullet`}</M> is <strong>generated in degree</strong> 1. (We will later find
        it useful to interpret &ldquo;<M>{String.raw`S_\bullet`}</M> is generated in degree 1&rdquo;
        as &ldquo;the natural map <M>{String.raw`\Sym^\bullet S_1\to S_\bullet`}</M> is a
        surjection&rdquo;. The <em><C id="symmetric-algebra">symmetric algebra</C></em> construction
        will be briefly discussed in <Ref to="/ch13">§13.5.3</Ref>.)
      </p>

      <Exercise num="4.5.D">
        <p>
          (a) Show that a graded ring <M>{String.raw`S_\bullet`}</M> over <M>{String.raw`A`}</M> is a
          finitely generated graded ring (over <M>{String.raw`A`}</M>) if and only if{' '}
          <M>{String.raw`S_\bullet`}</M> is a finitely generated graded{' '}
          <M>{String.raw`A`}</M>-algebra, i.e., generated over <M>{String.raw`A=S_0`}</M> by a finite
          number of homogeneous elements of positive degree. (Hint for the forward implication: show
          that the generators of <M>{String.raw`S_+`}</M> as an ideal are also generators of{' '}
          <M>{String.raw`S_\bullet`}</M> as an algebra.)
        </p>
        <p>
          (b) Show that a graded ring <M>{String.raw`S_\bullet`}</M> over <M>{String.raw`A`}</M> is{' '}
          <C id="noetherian-ring">Noetherian</C> if and only if <M>{String.raw`A=S_0`}</M> is
          Noetherian and <M>{String.raw`S_\bullet`}</M> is a finitely generated graded ring.
        </p>
      </Exercise>

      <p>
        <RunIn>4.5.7. The Proj construction.</RunIn>
      </p>
      <p>
        We now define a scheme <M>{String.raw`\Proj S_\bullet`}</M>, where{' '}
        <M>{String.raw`S_\bullet`}</M> is a (<M>{String.raw`\Z^{\ge0}`}</M>-)graded ring. Here are
        two examples, to provide a light at the end of the tunnel. If{' '}
        <M>{String.raw`S_\bullet=A[x_0,\dots,x_n]`}</M>, we will recover{' '}
        <M>{String.raw`\P^n_A`}</M>; and if{' '}
        <M>{String.raw`S_\bullet=A[x_0,\dots,x_n]/(f(x_0,\dots,x_n))`}</M> where{' '}
        <M>{String.raw`f`}</M> is homogeneous, we will construct something &ldquo;cut out in{' '}
        <M>{String.raw`\P^n_A`}</M> by the equation <M>{String.raw`f=0`}</M>&rdquo; (cf.
        Exercise 4.5.B).
      </p>
      <p>
        As we did with <M>{String.raw`\Spec`}</M> of a ring, we will build{' '}
        <M>{String.raw`\Proj S_\bullet`}</M> first as a set, then as a topological space, and finally
        as a ringed space. In our preliminary definition of <M>{String.raw`\P^n_A`}</M>, we glued
        together <M>{String.raw`n+1`}</M> well-chosen affine pieces, but we don&rsquo;t want to make
        any choices, so we do this by simultaneously considering &ldquo;all possible&rdquo; affine
        open sets. Our affine building blocks will be as follows. For each homogeneous{' '}
        <M>{String.raw`f\in S_+`}</M>, note that the localization{' '}
        <M>{String.raw`(S_\bullet)_f`}</M> is naturally a <M>{String.raw`\Z`}</M>-graded ring, where{' '}
        <M>{String.raw`\deg(1/f)=-\deg f`}</M>. Consider
      </p>
      <EqTag tag="4.5.7.1">{String.raw`\Spec((S_\bullet)_f)_0.`}</EqTag>
      <p>
        where <M>{String.raw`((S_\bullet)_f)_0`}</M> means the <M>{String.raw`0`}</M>-graded piece of
        the graded ring <M>{String.raw`(S_\bullet)_f`}</M>. (These will be our affine building
        blocks, as <M>{String.raw`f`}</M> varies over the homogeneous elements of{' '}
        <M>{String.raw`S_+`}</M>.) The notation <M>{String.raw`((S_\bullet)_f)_0`}</M> is admittedly
        horrible — the first and third subscripts refer to the grading, and the second refers to
        localization. As motivation for considering this construction: applying this to{' '}
        <M>{String.raw`S_\bullet=k[x_0,\dots,x_n]`}</M>, with <M>{String.raw`f=x_i`}</M>, we obtain
        the ring appearing in (4.4.9.1):
      </p>
      <MD>{String.raw`k[x_{0/i},x_{1/i},\dots,x_{n/i}]/(x_{i/i}-1).`}</MD>
      <p>
        (Before we begin the construction: another possible way of defining{' '}
        <M>{String.raw`\Proj S_\bullet`}</M> is by gluing together affines of this form, by jumping
        straight to Exercises 4.5.K and 4.5.L. If you prefer that, by all means do so.)
      </p>

      <Expand kind="widget" title="Where the affine charts of Proj come from">
        <p>
          This is the single most mechanical step in the construction, and the one worth turning by
          hand. Localising at <M>{String.raw`f`}</M> introduces negative degrees; keeping only degree
          zero throws away the ambiguity of scaling, which is precisely what a point of projective
          space has to be insensitive to.
        </p>
        <DegreeZeroPart />
      </Expand>

      <p>
        The <em>points</em> of <M>{String.raw`\Proj S_\bullet`}</M> are the set of homogeneous prime
        ideals of <M>{String.raw`S_\bullet`}</M> not containing the irrelevant ideal{' '}
        <M>{String.raw`S_+`}</M> (the &ldquo;relevant prime ideals&rdquo;).
      </p>

      <Exercise num="4.5.E" title="Important and tricky exercise">
        <p>Suppose <M>{String.raw`f\in S_+`}</M> is homogeneous.</p>
        <p>
          (a) Give a bijection between the prime ideals of{' '}
          <M>{String.raw`((S_\bullet)_f)_0`}</M> and the homogeneous prime ideals of{' '}
          <M>{String.raw`(S_\bullet)_f`}</M>. Hint: Avoid notational confusion by proving instead
          that if <M>{String.raw`A`}</M> is a <M>{String.raw`\Z`}</M>-graded ring with a homogeneous
          invertible element <M>{String.raw`f`}</M> in positive degree, then there is a bijection
          between prime ideals of <M>{String.raw`A_0`}</M> and homogeneous prime ideals of{' '}
          <M>{String.raw`A`}</M>. Using the ring map <M>{String.raw`A_0\to A`}</M>, from each
          homogeneous prime ideal of <M>{String.raw`A`}</M> we find a prime ideal of{' '}
          <M>{String.raw`A_0`}</M>. The reverse direction is the harder one. Given a prime ideal{' '}
          <M>{String.raw`P_0\subset A_0`}</M>, define <M>{String.raw`P\subset A`}</M> (a priori only
          a subset) as <M>{String.raw`\oplus Q_i`}</M>, where{' '}
          <M>{String.raw`Q_i\subset A_i`}</M>, and <M>{String.raw`a\in Q_i`}</M> if and only if{' '}
          <M>{String.raw`a^{\deg f}/f^i\in P_0`}</M>. Note that{' '}
          <M>{String.raw`Q_0=P_0`}</M>. Show that <M>{String.raw`a\in Q_i`}</M> if and only if{' '}
          <M>{String.raw`a^2\in Q_{2i}`}</M>; show that if{' '}
          <M>{String.raw`a_1,a_2\in Q_i`}</M> then{' '}
          <M>{String.raw`a_1^2+2a_1a_2+a_2^2\in Q_{2i}`}</M> and hence{' '}
          <M>{String.raw`a_1+a_2\in Q_i`}</M>; then show that <M>{String.raw`P`}</M> is a homogeneous
          ideal of <M>{String.raw`A`}</M>; then show that <M>{String.raw`P`}</M> is prime.
        </p>
        <p>
          (b) Interpret the set of prime ideals of <M>{String.raw`((S_\bullet)_f)_0`}</M> as a subset
          of <M>{String.raw`\Proj S_\bullet`}</M>.
        </p>
      </Exercise>

      <p>
        The correspondence of the points of <M>{String.raw`\Proj S_\bullet`}</M> with homogeneous
        prime ideals helps us picture <M>{String.raw`\Proj S_\bullet`}</M>. For example, if{' '}
        <M>{String.raw`S_\bullet=k[x,y,z]`}</M> with the usual grading, then we picture the
        homogeneous prime ideal <M>{String.raw`(z^2-x^2-y^2)`}</M> first as a subset of{' '}
        <M>{String.raw`\Spec S_\bullet`}</M>; it is a cone (see Figure 4.9). As in §4.5.1, we picture{' '}
        <M>{String.raw`\P^2_k`}</M> as the &ldquo;plane at infinity&rdquo;. Thus we picture this
        equation as cutting out a conic &ldquo;at infinity&rdquo; (in{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>). We will make this intuition somewhat more precise in{' '}
        <Ref to="/ch08">§8.2.12</Ref>.
      </p>

      <Expand kind="widget" title="Filter the homogeneous primes and P¹ falls out">
        <p>
          Run the three filters by hand on <M>{String.raw`k[x,y]`}</M>. The surprise, the first time,
          is that <M>{String.raw`(x,y)`}</M> passes the first two tests and is thrown out only by the
          third — and that throwing it out is exactly what removes the vertex of the cone, leaving
          the projective object behind.
        </p>
        <RelevantPrimes />
      </Expand>

      <p>
        Motivated by the affine case, if <M>{String.raw`T`}</M> is a set of homogeneous elements of{' '}
        <M>{String.raw`S_\bullet`}</M> <em>of positive degree</em>, define the (projective){' '}
        <strong>vanishing set of</strong> <M>{String.raw`T`}</M>,{' '}
        <M>{String.raw`V(T)\subset\Proj S_\bullet`}</M>, to be those homogeneous prime ideals
        containing <M>{String.raw`T`}</M> but not <M>{String.raw`S_+`}</M>. Define{' '}
        <M>{String.raw`V(f)`}</M> if <M>{String.raw`f`}</M> is a homogeneous element of positive
        degree, and <M>{String.raw`V(I)`}</M> if <M>{String.raw`I`}</M> is a homogeneous ideal
        contained in <M>{String.raw`S_+`}</M>, in the obvious way. Let{' '}
        <M>{String.raw`D(f):=\Proj S_\bullet\setminus V(f)`}</M> (the{' '}
        <strong>projective distinguished open set</strong>) be the complement of{' '}
        <M>{String.raw`V(f)`}</M>. Once we define a scheme structure on{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>, we will (without comment) use{' '}
        <M>{String.raw`D(f)`}</M> to refer to the open <em>subscheme</em>, not just the open subset.
        (These definitions can certainly be extended to remove the positive degree hypotheses. For
        example, the definition of <M>{String.raw`V(T)`}</M> makes sense for any subset{' '}
        <M>{String.raw`T`}</M> of <M>{String.raw`S_\bullet`}</M>, and the definition of{' '}
        <M>{String.raw`D(f)`}</M> makes sense even if <M>{String.raw`f`}</M> has degree 0. In what
        follows, we deliberately stick to these narrower definitions. For example, we will want the{' '}
        <M>{String.raw`D(f)`}</M> to form an affine cover, and if <M>{String.raw`f`}</M> has
        degree 0, then <M>{String.raw`D(f)`}</M> needn&rsquo;t be affine.)
      </p>

      <Exercise num="4.5.F">
        <p>
          Show that <M>{String.raw`D(f)`}</M> &ldquo;is&rdquo; (or more precisely,
          &ldquo;corresponds to&rdquo;) the subset <M>{String.raw`\Spec((S_\bullet)_f)_0`}</M> you
          described in Exercise 4.5.E(b). For example, in §4.4.9, the <M>{String.raw`D(x_i)`}</M> are
          the standard open sets covering projective space.
        </p>
      </Exercise>

      <p>
        As in the affine case, the <M>{String.raw`V(I)`}</M>&rsquo;s satisfy the axioms of the closed
        set of a topology, and we call this the <strong>Zariski topology</strong> on{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>. (Other definitions given in the literature may look
        superficially different, but can be easily shown to be the same.) Many statements about the
        Zariski topology on <M>{String.raw`\Spec`}</M> of a ring carry over to this situation with
        little extra work. Clearly <M>{String.raw`D(f)\cap D(g)=D(fg)`}</M>, by the same immediate
        argument as in the affine case (Exercise 3.5.D).
      </p>

      <Exercise num="4.5.G" title="Easy exercise">
        <p>
          Verify that the projective distinguished open sets <M>{String.raw`D(f)`}</M> (as{' '}
          <M>{String.raw`f`}</M> runs through the homogeneous elements of{' '}
          <M>{String.raw`S_+`}</M>) form a base of the Zariski topology.
        </p>
      </Exercise>

      <Exercise num="4.5.H">
        <p>Fix a graded ring <M>{String.raw`S_\bullet`}</M>.</p>
        <p>
          (a) Suppose <M>{String.raw`I`}</M> is any homogeneous ideal of{' '}
          <M>{String.raw`S_\bullet`}</M> contained in <M>{String.raw`S_+`}</M>, and{' '}
          <M>{String.raw`f`}</M> is a homogeneous element of positive degree. Show that{' '}
          <M>{String.raw`f`}</M> vanishes on <M>{String.raw`V(I)`}</M> (i.e.,{' '}
          <M>{String.raw`V(I)\subset V(f)`}</M>) if and only if <M>{String.raw`f^n\in I`}</M> for
          some <M>{String.raw`n`}</M>. (Hint: Mimic the affine case; see Exercise 3.4.J.) In
          particular, as in the affine case (Exercise 3.5.E), if{' '}
          <M>{String.raw`D(f)\subset D(g)`}</M>, then <M>{String.raw`f^n\in(g)`}</M> for some{' '}
          <M>{String.raw`n`}</M>, and vice versa. (Here <M>{String.raw`g`}</M> is also homogeneous of
          positive degree.)
        </p>
        <p>
          (b) If <M>{String.raw`Z\subset\Proj S_\bullet`}</M>, define{' '}
          <M>{String.raw`I(Z)\subset S_+`}</M>. Show that it is a homogeneous ideal of{' '}
          <M>{String.raw`S_\bullet`}</M>. For any two subsets, show that{' '}
          <M>{String.raw`I(Z_1\cup Z_2)=I(Z_1)\cap I(Z_2)`}</M>.
        </p>
        <p>
          (c) For any subset <M>{String.raw`Z\subset\Proj S_\bullet`}</M>, show that{' '}
          <M>{String.raw`V(I(Z))=\overline{Z}`}</M>.
        </p>
      </Exercise>

      <Exercise num="4.5.I" title="cf. Exercise 3.5.B">
        <p>
          Fix a graded ring <M>{String.raw`S_\bullet`}</M>, and a homogeneous ideal{' '}
          <M>{String.raw`I`}</M>. Show that the following are equivalent.
        </p>
        <ul className="ml-6 list-none space-y-1">
          <li>(a) <M>{String.raw`V(I)=\emptyset`}</M>.</li>
          <li>
            (b) For any <M>{String.raw`f_i`}</M> (as <M>{String.raw`i`}</M> runs through some index
            set) generating <M>{String.raw`I`}</M>,{' '}
            <M>{String.raw`\cup D(f_i)=\Proj S_\bullet`}</M>.
          </li>
          <li>(c) <M>{String.raw`\sqrt{I}\supset S_+`}</M>.</li>
        </ul>
      </Exercise>

      <p>
        This is more motivation for the ideal <M>{String.raw`S_+`}</M> being
        &ldquo;irrelevant&rdquo;: any ideal whose radical contains it is &ldquo;geometrically
        irrelevant&rdquo;.
      </p>
      <p>
        We now construct <M>{String.raw`\Proj S_\bullet`}</M> as a <em>scheme</em>.
      </p>

      <Exercise num="4.5.J">
        <p>
          Suppose some homogeneous <M>{String.raw`f\in S_+`}</M> is given. Via the inclusion
        </p>
        <MD>{String.raw`D(f)=\Spec((S_\bullet)_f)_0\into\Proj S_\bullet`}</MD>
        <p>
          of Exercise 4.5.F, show that the Zariski topology on <M>{String.raw`\Proj S_\bullet`}</M>{' '}
          restricts to the Zariski topology on <M>{String.raw`\Spec((S_\bullet)_f)_0`}</M>.
        </p>
      </Exercise>

      <p>
        Now that we have defined <M>{String.raw`\Proj S_\bullet`}</M> as a topological space, we are
        ready to define the structure sheaf. On <M>{String.raw`D(f)`}</M>, we wish it to be the
        structure sheaf of <M>{String.raw`\Spec((S_\bullet)_f)_0`}</M>. We will glue these sheaves
        together using Exercise 2.5.D on gluing sheaves.
      </p>

      <Exercise num="4.5.K">
        <p>
          If <M>{String.raw`f,g\in S_+`}</M> are homogeneous and nonzero, describe an isomorphism
          between <M>{String.raw`\Spec((S_\bullet)_{fg})_0`}</M> and the distinguished open subset{' '}
          <M>{String.raw`D(g^{\deg f}/f^{\deg g})`}</M> of{' '}
          <M>{String.raw`\Spec((S_\bullet)_f)_0`}</M>.
        </p>
      </Exercise>

      <p>
        Similarly, <M>{String.raw`\Spec((S_\bullet)_{fg})_0`}</M> is identified with a distinguished
        open subset of <M>{String.raw`\Spec((S_\bullet)_g)_0`}</M>. We then glue the various{' '}
        <M>{String.raw`\Spec((S_\bullet)_f)_0`}</M> (as <M>{String.raw`f`}</M> varies) altogether,
        using these pairwise gluings.
      </p>

      <Exercise num="4.5.L">
        <p>
          By checking that these gluings behave well on triple overlaps (see Exercise 2.5.D), finish
          the definition of the scheme <M>{String.raw`\Proj S_\bullet`}</M>.
        </p>
      </Exercise>

      <Exercise num="4.5.M">
        <p>
          (Some will find this essential, others will prefer to ignore it.) (Re)interpret the
          structure sheaf of <M>{String.raw`\Proj S_\bullet`}</M> in terms of compatible germs.
        </p>
      </Exercise>

      <Definition num="4.5.8">
        <p>
          We (re)define <strong>projective space</strong> (over a ring <M>{String.raw`A`}</M>) by{' '}
          <M>{String.raw`\P^n_A:=\Proj A[x_0,\dots,x_n]`}</M>. This definition involves no messy
          gluing, or special choice of patches. Note that the variables{' '}
          <M>{String.raw`x_0,\ \dots,\ x_n`}</M>, which we call the{' '}
          <strong>projective coordinates</strong> on <M>{String.raw`\P^n_A`}</M>, are part of the
          definition. (They may have other names than <M>{String.raw`x`}</M>&rsquo;s, depending on
          the context.)
        </p>
      </Definition>

      <Exercise num="4.5.N">
        <p>
          Check that this agrees with our earlier construction of <M>{String.raw`\P^n_A`}</M>{' '}
          (§4.4.9). (How do you know that the <M>{String.raw`D(x_i)`}</M> cover{' '}
          <M>{String.raw`\Proj A[x_0,\dots,x_n]`}</M>?)
        </p>
      </Exercise>

      <p>
        Notice that with our old definition of projective space, it would have been a nontrivial
        exercise to show that <M>{String.raw`D(x^2+y^2-z^2)\subset\P^2_k`}</M> (the complement of a
        plane conic) is affine; with our new perspective, it is immediate — it is{' '}
        <M>{String.raw`\Spec(k[x,y,z]_{(x^2+y^2-z^2)})_0`}</M>.
      </p>

      <Exercise num="4.5.O">
        <p>
          Suppose that <M>{String.raw`k`}</M> is an algebraically closed field. We know from
          Exercise 4.4.F that the closed points of <M>{String.raw`\P^n_k`}</M>, as defined in §4.4.9,
          are in bijection with the points of &ldquo;classical&rdquo; projective space. By
          Exercise 4.5.N, the scheme <M>{String.raw`\P^n_k`}</M> as defined in §4.4.9 is isomorphic
          to <M>{String.raw`\Proj k[x_0,\dots,x_n]`}</M>. Therefore, each point{' '}
          <M>{String.raw`[a_0,\dots,a_n]`}</M> of classical projective space corresponds to a
          homogeneous prime ideal of <M>{String.raw`k[x_0,\dots,x_n]`}</M>. Which homogeneous prime
          ideal is it?
        </p>
      </Exercise>

      <p>
        We now figure out the &ldquo;right definition&rdquo; of the vanishing scheme, in analogy with
        the vanishing <em>set</em> <M>{String.raw`V(\cdot)`}</M> defined at the start of §3.4. You
        will be defining a <em>closed subscheme</em> (mentioned in Remark 4.3.4, and to be properly
        defined in <Ref to="/ch08">§8.1</Ref>).
      </p>

      <Exercise num="4.5.P">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is generated in degree 1, and{' '}
          <M>{String.raw`f\in S_+`}</M> is homogeneous, explain how to define{' '}
          <M>{String.raw`V(f)`}</M> &ldquo;in&rdquo; <M>{String.raw`\Proj S_\bullet`}</M>, the
          vanishing <em>scheme</em> of <M>{String.raw`f`}</M>. (Warning: <M>{String.raw`f`}</M> in
          general isn&rsquo;t a function on <M>{String.raw`\Proj S_\bullet`}</M>. We will later
          interpret it as something close: a section of a{' '}
          <C id="line-bundle">line bundle</C>, see for example{' '}
          <Ref to="/ch14">§14.1.2</Ref>.) Hence define <M>{String.raw`V(I)`}</M> for any homogeneous
          ideal <M>{String.raw`I`}</M> of <M>{String.raw`S_+`}</M>. (Another solution in more general
          circumstances will be given in Exercise 13.1.I.)
        </p>
      </Exercise>

      <p>
        <RunIn>4.5.9. Projective and quasiprojective schemes.</RunIn>
      </p>
      <p>
        We call a scheme of the form (i.e., isomorphic to) <M>{String.raw`\Proj S_\bullet`}</M>,
        where <M>{String.raw`S_\bullet`}</M> is a <em>finitely generated</em> graded ring over{' '}
        <M>{String.raw`A`}</M>, a <strong>projective scheme over</strong> <M>{String.raw`A`}</M>, or
        a <strong>projective <M>{String.raw`A`}</M>-scheme</strong>. A{' '}
        <strong>quasiprojective <M>{String.raw`A`}</M>-scheme</strong> is a quasicompact open
        subscheme of a projective <M>{String.raw`A`}</M>-scheme. The &ldquo;<M>{String.raw`A`}</M>
        &rdquo; is omitted if it is clear from the context; often <M>{String.raw`A`}</M> is a field.
      </p>

      <Remark num="4.5.10" title="Unimportant remarks">
        <p>
          (i) Note that <M>{String.raw`\Proj S_\bullet`}</M> makes sense even when{' '}
          <M>{String.raw`S_\bullet`}</M> is not finitely generated. This can be useful. For example,
          you will later be able to do Exercise 6.4.D without worrying about Exercise 6.4.H.
        </p>
        <p>
          (ii) The quasicompact requirement in the definition of quasiprojectivity is of course
          redundant in the Noetherian case (cf. Exercise 3.6.T), which is all that matters to most.
        </p>
      </Remark>

      <Example num="4.5.11" title="Silly example">
        <p>
          Note that <M>{String.raw`\P^0_A=\Proj A[T]\cong\Spec A`}</M>. Thus &ldquo;
          <M>{String.raw`\Spec A`}</M> is a projective <M>{String.raw`A`}</M>-scheme&rdquo;.
        </p>
      </Example>

      <p>
        <RunIn>
          4.5.12. Example: projectivization of a vector space <M>{String.raw`\P V`}</M>.
        </RunIn>
        We can make this definition of projective space even more choice-free as follows. Let{' '}
        <M>{String.raw`V`}</M> be an <M>{String.raw`(n+1)`}</M>-dimensional vector space over{' '}
        <M>{String.raw`k`}</M>. (Here <M>{String.raw`k`}</M> can be replaced by any ring{' '}
        <M>{String.raw`A`}</M> as usual.) Define
      </p>
      <MD>{String.raw`\Sym^\bullet V^\vee=k\oplus V^\vee\oplus\Sym^2 V^\vee\oplus\cdots.`}</MD>
      <p>
        (The reason for the dual is explained by the next exercise. For a reminder of the definition
        of <M>{String.raw`\Sym`}</M>, flip to <Ref to="/ch13">§13.5.3</Ref>.) If for example{' '}
        <M>{String.raw`V`}</M> is the <C id="dual-vector-space">dual</C> of the vector space with
        basis associated to <M>{String.raw`x_0,\dots,x_n`}</M>, we would have{' '}
        <M>{String.raw`\Sym^\bullet V^\vee=k[x_0,\dots,x_n]`}</M>. Then we can define{' '}
        <M>{String.raw`\P V:=\Proj(\Sym^\bullet V^\vee)`}</M>. In this language, we have an
        interpretation for <M>{String.raw`x_0,\ \dots,\ x_n`}</M>: they are linear functionals on the
        underlying vector space <M>{String.raw`V`}</M>. (Warning: some authors use the definition{' '}
        <M>{String.raw`\P V=\Proj(\Sym^\bullet V)`}</M>, so be cautious.)
      </p>

      <Exercise num="4.5.Q" title="Unimportant exercise">
        <p>
          Suppose <M>{String.raw`k`}</M> is algebraically closed. Describe a natural bijection
          between one-dimensional subspaces of <M>{String.raw`V`}</M> and the closed points of{' '}
          <M>{String.raw`\P V`}</M>. Thus this construction canonically (in a basis-free manner)
          describes the one-dimensional subspaces of the vector space <M>{String.raw`V`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Rescale a vector and nothing happens">
        <p>
          The last gear of the chapter, and the one that makes the dual in{' '}
          <M>{String.raw`\Sym^\bullet V^\vee`}</M> feel inevitable: the coordinates{' '}
          <M>{String.raw`x_i`}</M> are not numbers attached to a point, they are linear functionals
          on <M>{String.raw`V`}</M>. What a point of <M>{String.raw`\P V`}</M> determines is not the
          values of the <M>{String.raw`x_i`}</M> but their ratios — equivalently, which linear forms
          vanish on it.
        </p>
        <ProjectivizationWidget />
      </Expand>

      <p>
        Unimportant remark: you may be surprised at the appearance of the dual in the definition of{' '}
        <M>{String.raw`\P V`}</M>. This is partially explained by the previous exercise. Most normal
        (traditional) people define the projectivization of a vector space <M>{String.raw`V`}</M> to
        be the space of one-dimensional subspaces of <M>{String.raw`V`}</M>. Grothendieck considered
        the projectivization to be the space of one-dimensional <em>quotients</em>. One motivation
        for this is that it gets rid of the annoying dual in the definition above. There are better
        reasons, that we won&rsquo;t go into here. In a nutshell, quotients tend to be better-behaved
        than subobjects for <C id="coherent-sheaf">coherent sheaves</C>, which generalize the notion
        of <C id="vector-bundle">vector bundle</C>. (Coherent sheaves are discussed in{' '}
        <Ref to="/ch13">Chapter 13</Ref>.)
      </p>
      <p>
        On another note related to Exercise 4.5.Q: you can also describe a natural bijection between
        points of <M>{String.raw`V`}</M> and the closed points of{' '}
        <M>{String.raw`\Spec(\Sym^\bullet V^\vee)`}</M>. This construction respects the
        affine/projective cone picture of <Ref to="/ch08">§8.2.12</Ref>.
      </p>

      <p>
        <RunIn>4.5.13. The Grassmannian.</RunIn>At this point, we could describe the fundamental
        geometric object known as the <em><C id="grassmannian">Grassmannian</C></em>, and give the
        &ldquo;wrong&rdquo; (but correct) definition of it. We will instead wait until{' '}
        <Ref to="/ch06">§6.7</Ref> to give the wrong definition, when we will know enough to sense
        that something is amiss. The right definition will be given in{' '}
        <Ref to="/ch16">§16.7</Ref>.
      </p>
    </Section>
  )
}
