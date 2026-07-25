import { useState } from 'react'
import {
  Section, Definition, Exercise, M, MD, C, Expand, Fig, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, useFrame,
} from '@/ui'

/* -------------------------------------------------------------- small parts */

/** A raw SVG polyline in maths coordinates, for the 3-d oblique pictures. */
function Poly({ pts, stroke = '#7c3aed', width = 1.4, dash }: {
  pts: [number, number][]; stroke?: string; width?: number; dash?: string
}) {
  const f = useFrame()
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${f.sx(p[0]).toFixed(2)},${f.sy(p[1]).toFixed(2)}`).join(' ')
  return <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash} />
}

/* ------------------------------------------------------------------ widgets */

function ChartScalarWidget() {
  const [deg, setDeg] = useState(2)
  const [pt, setPt] = useState(1.6)
  // f = x0^deg + x1^deg + x2^deg on P^2; compare its two dehomogenisations.
  const onU0 = 1 + Math.pow(pt, deg) + Math.pow(0.5, deg)
  const scale = Math.pow(pt, deg)
  const onU1 = onU0 / scale
  return (
    <WidgetFrame
      title="Two charts, one closed subscheme"
      onReset={() => { setDeg(2); setPt(1.6) }}
      caption={
        <>
          The two dehomogenisations of <M>{String.raw`f`}</M> differ by the invertible factor{' '}
          <M>{String.raw`x_{1/0}^{\deg f}`}</M> on the overlap. By Exercise 8.1.I(b) they cut out
          the same closed subscheme — which is why a homogeneous polynomial defines a subscheme of{' '}
          <M>{String.raw`\P^n_A`}</M> even though it is not a function on <M>{String.raw`\P^n_A`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\deg f`}</M>} value={deg} onChange={setDeg} min={1} max={5} />
        <Slider
          label={<M>{String.raw`x_{1/0}`}</M>}
          value={pt} onChange={setPt} min={0.4} max={3} step={0.05}
          format={(v) => v.toFixed(2)}
        />
      </Row>
      <Row>
        <Readout label="f on U₀" value={onU0.toFixed(3)} />
        <Readout label="f on U₁" value={onU1.toFixed(3)} />
        <Readout label="ratio" value={scale.toFixed(3)} />
        <Readout label="same zero locus?" value="always" />
      </Row>
      <Plot xDomain={[0, 3.2]} yDomain={[-1, 12]} height={190}>
        <Axes grid xLabel="x₁/₀" />
        <Curve f={(x) => 1 + Math.pow(x, deg) + Math.pow(0.5, deg)} stroke="#7c3aed" />
        <Curve f={(x) => (1 + Math.pow(x, deg) + Math.pow(0.5, deg)) / Math.pow(x, deg)} stroke="#0891b2" />
        <Dot x={pt} y={onU0} r={4} fill="#7c3aed" />
        <Dot x={pt} y={onU1} r={4} fill="#0891b2" />
        <Note x={0.15} y={11}>violet: on U₀ · teal: on U₁</Note>
      </Plot>
    </WidgetFrame>
  )
}

const DEGREE_NAME = [
  '', 'hyperplane (line, if n = 2)', 'quadric (conic, if n = 2)', 'cubic', 'quartic', 'quintic', 'sextic',
]

function HypersurfaceDegreeWidget() {
  const [d, setD] = useState(3)
  return (
    <WidgetFrame
      title="Degree of a hypersurface"
      onReset={() => setD(3)}
      caption={
        <>
          Drawn is the affine curve <M>{String.raw`V(y - x^d) \subset \A^2`}</M>, whose projective
          closure <M>{String.raw`V(y z^{d-1} - x^d) \subset \P^2`}</M> is a degree{' '}
          <M>{String.raw`d`}</M> hypersurface. Nothing about the picture is intrinsic; the degree is.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />
        <Readout label="called" value={DEGREE_NAME[d]} />
        <Readout label="equation" value={`y z^${d - 1} = x^${d}`} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-3, 3]} height={210}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => Math.pow(x, d)} />
      </Plot>
    </WidgetFrame>
  )
}

function BezoutWidget() {
  const [d, setD] = useState(3)
  const [m, setM] = useState(0.6)
  const [c, setC] = useState(0.4)
  // roots of x^d - m x - c
  const g = (x: number) => Math.pow(x, d) - m * x - c
  const roots: number[] = []
  const N = 4000
  for (let i = 0; i < N; i++) {
    const a = -3 + (6 * i) / N, b = -3 + (6 * (i + 1)) / N
    if (g(a) === 0) roots.push(a)
    else if (g(a) * g(b) < 0) {
      let lo = a, hi = b
      for (let k = 0; k < 50; k++) { const mid = (lo + hi) / 2; if (g(lo) * g(mid) <= 0) hi = mid; else lo = mid }
      roots.push((lo + hi) / 2)
    }
  }
  return (
    <WidgetFrame
      title="A line meets a degree d hypersurface d times"
      onReset={() => { setD(3); setM(0.6); setC(0.4) }}
      caption={
        <>
          Restricting the degree <M>{String.raw`d`}</M> form to the line gives a degree{' '}
          <M>{String.raw`d`}</M> polynomial in one variable. Over{' '}
          <M>{String.raw`\overline{k}`}</M> it has <M>{String.raw`d`}</M> roots counted properly —
          the special case of Bézout in Exercise 8.2.E. Real roots are the ones you can see; the
          missing ones are complex or at infinity.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />
        <Slider label="slope" value={m} onChange={setM} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label="intercept" value={c} onChange={setC} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="restriction" value={`x^${d} − ${m.toFixed(2)}x − ${c.toFixed(2)}`} />
        <Readout label="real roots seen" value={roots.length} />
        <Readout label="roots over k̄" value={d} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-4, 6]} height={220}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => Math.pow(x, d)} />
        <Curve f={(x) => m * x + c} stroke="#0891b2" />
        {roots.map((r, i) => <Dot key={i} x={r} y={Math.pow(r, d)} r={4.5} fill="#dc2626" />)}
      </Plot>
    </WidgetFrame>
  )
}

function TwistedCubicWidget() {
  const [t, setT] = useState(0.8)
  const [proj, setProj] = useState<'xy' | 'xz' | 'yz'>('xy')
  const w = 1, x = t, y = t * t, z = t * t * t
  const pick = (a: 'x' | 'y' | 'z') => (a === 'x' ? x : a === 'y' ? y : z)
  const axes: Record<typeof proj, ['x' | 'y' | 'z', 'x' | 'y' | 'z']> = {
    xy: ['x', 'y'], xz: ['x', 'z'], yz: ['y', 'z'],
  }
  const [ha, va] = axes[proj]
  const exp = (a: 'x' | 'y' | 'z') => (a === 'x' ? 1 : a === 'y' ? 2 : 3)
  const fx = (s: number) => Math.pow(s, exp(ha))
  const fy = (s: number) => Math.pow(s, exp(va))
  return (
    <WidgetFrame
      title="The twisted cubic, and the three equations it satisfies"
      onReset={() => { setT(0.8); setProj('xy') }}
      caption={
        <>
          The point is <M>{String.raw`[w,x,y,z] = [1, t, t^2, t^3]`}</M>. All three residuals stay
          identically zero: the curve really does lie on the three quadrics, and the three quadrics
          really do cut it out.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.6} max={1.6} step={0.02} format={(v) => v.toFixed(2)} />
        <Choice
          label="project onto"
          value={proj}
          onChange={setProj}
          options={[{ value: 'xy', label: 'x,y' }, { value: 'xz', label: 'x,z' }, { value: 'yz', label: 'y,z' }]}
        />
      </Row>
      <Row>
        <Readout label="wz − xy" value={(w * z - x * y).toFixed(6)} />
        <Readout label="x² − wy" value={(x * x - w * y).toFixed(6)} />
        <Readout label="y² − xz" value={(y * y - x * z).toFixed(6)} />
      </Row>
      <Plot xDomain={[-2, 2.6]} yDomain={[-2, 2.6]} height={230}>
        <Axes grid xLabel={ha} yLabel={va} />
        <ParamCurve x={fx} y={fy} t0={-1.6} t1={1.6} />
        <Dot x={pick(ha)} y={pick(va)} r={5} fill="#dc2626" label={`t = ${t.toFixed(2)}`} />
      </Plot>
    </WidgetFrame>
  )
}

function VeroneseWidget() {
  const [t, setT] = useState(0.9)
  const u = 1, v = t, wq = t * t
  return (
    <WidgetFrame
      title="P¹ as a conic in P²"
      onReset={() => setT(0.9)}
      caption={
        <>
          With <M>{String.raw`u = x^2`}</M>, <M>{String.raw`v = xy`}</M>,{' '}
          <M>{String.raw`w = y^2`}</M>, the relation <M>{String.raw`uw = v^2`}</M> is the only one,
          which is Exercise 8.2.I. In the chart <M>{String.raw`u = 1`}</M> the conic is the parabola{' '}
          <M>{String.raw`w = v^2`}</M>, traced out exactly once as <M>{String.raw`[x,y]`}</M> runs
          over <M>{String.raw`\P^1`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`y/x`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.02} format={(v2) => v2.toFixed(2)} />
        <Readout label="[u, v, w]" value={`[${u}, ${v.toFixed(2)}, ${wq.toFixed(2)}]`} />
        <Readout label="uw − v²" value={(u * wq - v * v).toFixed(6)} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-0.6, 4.4]} height={210}>
        <Axes grid xLabel="v" yLabel="w" />
        <Curve f={(x) => x * x} />
        <Dot x={v} y={wq} r={5} fill="#dc2626" />
        <Seg from={[0, 0]} to={[v, wq]} dash="3 3" stroke="#a8a29e" />
      </Plot>
    </WidgetFrame>
  )
}

function RationalNormalWidget() {
  const [d, setD] = useState(3)
  const [t, setT] = useState(0.7)
  const yv = Array.from({ length: d + 1 }, (_, i) => Math.pow(t, i))
  const minors = Array.from({ length: d - 1 }, (_, j) => yv[j] * yv[j + 2] - yv[j + 1] * yv[j + 1])
  return (
    <WidgetFrame
      title="The rank-1 condition on the rational normal curve"
      onReset={() => { setD(3); setT(0.7) }}
      caption={
        <>
          Setting <M>{String.raw`y_i = s^{d-i}t^{i}`}</M> makes the second row of the matrix a
          scalar multiple of the first, so every <M>{String.raw`2 \times 2`}</M> minor vanishes. At{' '}
          <M>{String.raw`d = 3`}</M> the three minors are exactly the three equations of the twisted
          cubic.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={2} max={6} />
        <Slider label={<M>{String.raw`t/s`}</M>} value={t} onChange={setT} min={-1.5} max={1.5} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="rank" value={1} />
      </Row>
      <div className="overflow-x-auto text-[12.5px]">
        <table className="mx-auto font-mono">
          <tbody>
            <tr>{yv.slice(0, d).map((v, i) => <td key={i} className="px-2 py-0.5 text-right">{v.toFixed(3)}</td>)}</tr>
            <tr>{yv.slice(1, d + 1).map((v, i) => <td key={i} className="px-2 py-0.5 text-right">{v.toFixed(3)}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <Row>
        {minors.map((mm, i) => <Readout key={i} label={`minor ${i + 1}`} value={mm.toFixed(6)} />)}
      </Row>
    </WidgetFrame>
  )
}

function RulingsWidget() {
  const [s, setS] = useState(0.6)
  const [showA, setShowA] = useState(true)
  const [showB, setShowB] = useState(true)
  // affine chart w = 1: the surface z = x y, doubly ruled.
  const px = (x: number, y: number, z: number) => x - 0.45 * y
  const py = (x: number, y: number, z: number) => z - 0.38 * y
  const lineA = (u: number): [number, number][] =>
    [-2, 2].map((v) => [px(u, v, u * v), py(u, v, u * v)] as [number, number])
  const lineB = (v: number): [number, number][] =>
    [-2, 2].map((u) => [px(u, v, u * v), py(u, v, u * v)] as [number, number])
  const grid = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2]
  return (
    <WidgetFrame
      title="Both rulings of wz = xy"
      onReset={() => { setS(0.6); setShowA(true); setShowB(true) }}
      caption={
        <>
          In the chart <M>{String.raw`w = 1`}</M> the quadric becomes{' '}
          <M>{String.raw`z = xy`}</M>. Fixing <M>{String.raw`x`}</M> gives one family of lines,
          fixing <M>{String.raw`y`}</M> the other; through each point there is exactly one of each,
          and (Exercise 8.2.M(c)) there are no others.
        </>
      }
    >
      <Row>
        <Slider label="parameter" value={s} onChange={setS} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="ruling A (x fixed)" value={showA} onChange={setShowA} />
        <Toggle label="ruling B (y fixed)" value={showB} onChange={setShowB} />
        <Readout label="meeting point" value={`(${s.toFixed(2)}, ${s.toFixed(2)}, ${(s * s).toFixed(2)})`} />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-4.6, 4.6]} height={250}>
        {showA && grid.map((u, i) => <Poly key={`a${i}`} pts={lineA(u)} stroke="#c4b5fd" width={1} />)}
        {showB && grid.map((v, i) => <Poly key={`b${i}`} pts={lineB(v)} stroke="#a5f3fc" width={1} />)}
        {showA && <Poly pts={lineA(s)} stroke="#7c3aed" width={2.4} />}
        {showB && <Poly pts={lineB(s)} stroke="#0891b2" width={2.4} />}
        <Dot x={px(s, s, s * s)} y={py(s, s, s * s)} r={4.5} fill="#dc2626" />
        <Note x={-3} y={4.1}>z = xy in the chart w = 1</Note>
      </Plot>
    </WidgetFrame>
  )
}

function ConeWidget() {
  const [h, setH] = useState(1.2)
  const [projective, setProjective] = useState(false)
  const ring = (z: number, k = 60): [number, number][] =>
    Array.from({ length: k + 1 }, (_, i) => {
      const th = (2 * Math.PI * i) / k
      const x = Math.abs(z) * Math.cos(th), y = Math.abs(z) * Math.sin(th)
      return [x - 0.4 * y, z - 0.34 * y] as [number, number]
    })
  return (
    <WidgetFrame
      title="Slicing the cone x² + y² = z²"
      onReset={() => { setH(1.2); setProjective(false) }}
      caption={
        <>
          Every slice <M>{String.raw`z = c \neq 0`}</M> is a circle; the slices through{' '}
          <M>{String.raw`z = 0`}</M> collapse to the cone point, which is exactly{' '}
          <M>{String.raw`V(S_+)`}</M> — the origin of the affine cone. Discard it and each remaining
          point lies on a unique line through the origin: a point of{' '}
          <M>{String.raw`\Proj S_\bullet`}</M>. The projective cone glues that <M>{String.raw`\Proj`}</M>{' '}
          back on “at infinity”.
        </>
      }
    >
      <Row>
        <Slider label="slice z =" value={h} onChange={setH} min={-2.2} max={2.2} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="projective cone (add the conic at infinity)" value={projective} onChange={setProjective} />
        <Readout label="slice" value={Math.abs(h) < 0.03 ? 'the cone point' : `circle of radius ${Math.abs(h).toFixed(2)}`} />
      </Row>
      <Plot xDomain={[-3.4, 3.4]} yDomain={[-3.4, 3.4]} height={250}>
        {[-2.2, 2.2].map((z, i) => <Poly key={i} pts={ring(z)} stroke="#d6d3d1" width={1.2} />)}
        {[0, 1, 2, 3].map((i) => {
          const th = (Math.PI * i) / 4
          const a: [number, number] = [2.2 * Math.cos(th) - 0.4 * 2.2 * Math.sin(th), 2.2 - 0.34 * 2.2 * Math.sin(th)]
          const b: [number, number] = [-2.2 * Math.cos(th) + 0.4 * 2.2 * Math.sin(th), -2.2 + 0.34 * 2.2 * Math.sin(th)]
          return <Poly key={`l${i}`} pts={[a, [0, 0], b]} stroke="#d6d3d1" width={1} />
        })}
        <Poly pts={ring(h)} stroke="#7c3aed" width={2.4} />
        {projective && <Poly pts={ring(3.0)} stroke="#0891b2" width={2} dash="5 4" />}
        {projective && <Note x={-3.2} y={3.0}>conic “at infinity” = Proj</Note>}
        <Dot x={0} y={0} r={4.5} fill="#dc2626" label="cone point" />
      </Plot>
    </WidgetFrame>
  )
}

function ConeMinusOriginWidget() {
  const [th, setTh] = useState(0.9)
  const [r, setR] = useState(1.4)
  const x = r * Math.cos(th), y = r * Math.sin(th)
  const ratio = Math.abs(x) < 1e-9 ? '[0, 1]' : `[1, ${(y / x).toFixed(2)}]`
  return (
    <WidgetFrame
      title="Spec S• ∖ V(S₊) → Proj S•"
      onReset={() => { setTh(0.9); setR(1.4) }}
      caption={
        <>
          Sliding the radius moves the point along its line through the origin but never changes the
          point of <M>{String.raw`\P^1`}</M> it maps to: the morphism of Exercise 8.2.O is exactly
          “forget how far out you are”. The one radius that is not allowed is{' '}
          <M>{String.raw`r = 0`}</M>, the irrelevant point.
        </>
      }
    >
      <Row>
        <Slider label="direction" value={th} onChange={setTh} min={0} max={Math.PI} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label="radius" value={r} onChange={setR} min={0.05} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="point of P¹" value={ratio} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.6, 2.6]} height={220}>
        <Axes grid />
        <Seg from={[-2.6 * Math.cos(th), -2.6 * Math.sin(th)]} to={[2.6 * Math.cos(th), 2.6 * Math.sin(th)]} stroke="#a78bfa" />
        <Dot x={0} y={0} r={5} hollow fill="#dc2626" label="origin removed" />
        <Dot x={x} y={y} r={5} fill="#7c3aed" />
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S82() {
  return (
    <Section num="8.2" title="More projective geometry">
      <p>
        We now interpret closed embeddings in terms of <C id="graded-ring">graded rings</C>. Don’t
        worry; most of the annoying foundational discussion of graded rings is complete, and we now
        just take advantage of our earlier work.
      </p>

      <p>
        <RunIn>
          8.2.1. Example: Closed embeddings in projective space{' '}
        </RunIn>
        <strong><M>{String.raw`\P^n_A`}</M>.</strong> Recall the definition of{' '}
        <C id="projective-space">projective space</C> <M>{String.raw`\P^n_A`}</M> given in{' '}
        <Ref to="/ch04#s4.4">§4.4.10</Ref> (and the terminology defined there). Any{' '}
        <em><C id="homogeneous-polynomial">homogeneous</C></em> polynomial{' '}
        <M>{String.raw`f`}</M> in <M>{String.raw`x_0, \dots, x_n`}</M> defines a closed subscheme.
        (Thus even if <M>{String.raw`f`}</M> doesn’t make sense as a function, its vanishing scheme
        still makes sense.) On the open set <M>{String.raw`U_i`}</M>, the closed subscheme is{' '}
        <M>{String.raw`V(f(x_{0/i}, \dots, x_{n/i}))`}</M>, which we privately think of as{' '}
        <M>{String.raw`V(f(x_0, \dots, x_n)/x_i^{\deg f})`}</M>. On the overlap
      </p>
      <MD>{String.raw`U_i \cap U_j = \Spec A[x_{0/i}, \dots, x_{n/i}, x_{j/i}^{-1}]/(x_{i/i} - 1),`}</MD>
      <p>
        these functions on <M>{String.raw`U_i`}</M> and <M>{String.raw`U_j`}</M> don’t exactly
        agree, but they agree up to a nonvanishing scalar, and hence cut out the same closed
        subscheme of <M>{String.raw`U_i \cap U_j`}</M> (Exercise 8.1.I(b)):
      </p>
      <MD>{String.raw`f(x_{0/i}, \dots, x_{n/i}) = x_{j/i}^{\deg f} f(x_{0/j}, \dots, x_{n/j}).`}</MD>
      <p>
        Similarly, a collection of homogeneous polynomials in{' '}
        <M>{String.raw`A[x_0, \dots, x_n]`}</M> cuts out a closed subscheme of{' '}
        <M>{String.raw`\P^n_A`}</M>. (Exercise 8.2.C will show that all closed subschemes of{' '}
        <M>{String.raw`\P^n_A`}</M> are of this form.)
      </p>

      <Expand kind="widget" title="Why a homogeneous polynomial cuts out a subscheme without being a function">
        <p>
          A homogeneous <M>{String.raw`f`}</M> has no value at a point of{' '}
          <M>{String.raw`\P^n`}</M>, but on each chart it dehomogenises to an honest function, and
          the two dehomogenisations differ by an invertible factor. Drag the overlap coordinate and
          watch the two graphs move together.
        </p>
        <ChartScalarWidget />
      </Expand>

      <Definition num="8.2.2">
        <p>
          As usual, let <M>{String.raw`k`}</M> be a field. A closed subscheme of{' '}
          <M>{String.raw`\P^n_k`}</M> cut out by a single (nonzero, homogeneous) equation is called
          a <strong><C id="hypersurface">hypersurface</C></strong> (in{' '}
          <M>{String.raw`\P^n_k`}</M>). Of course, a hypersurface is not cut out by a single global
          function on <M>{String.raw`\P^n_k`}</M>: there are <em>no</em> nonconstant global
          functions (<Ref to="/ch04#n4.4.E">Exercise 4.4.E</Ref>). The{' '}
          <strong>degree of a hypersurface</strong> is the degree of the polynomial. (Implicit in
          this is that this notion can be determined from the subscheme itself. You may have the
          tools to prove this now, but we won’t formally prove it until{' '}
          <Ref to="/ch18#n18.6.H">Exercise 18.6.H</Ref>.) A hypersurface of degree 1 (resp. degree
          2, 3, . . . ) is called a <strong>hyperplane</strong> (resp.{' '}
          <strong>quadric, cubic, quartic, quintic, sextic, septic, octic, . . . hypersurface</strong>).
          If <M>{String.raw`n = 2`}</M>, hypersurfaces are called <strong>curves</strong>; a degree
          1 hypersurface is called a <strong>line</strong>, and a degree 2 hypersurface is called a{' '}
          <strong>conic curve</strong>, or a <strong>conic</strong> for short. If{' '}
          <M>{String.raw`n = 3`}</M>, a hypersurface is called a <strong>surface</strong>. (In
          Chapter 11, we will justify the terms <em>curve</em> and <em>surface</em>.)
        </p>
      </Definition>

      <Expand kind="widget" title="Dial the degree">
        <p>
          The names in Definition 8.2.2 are just the degree, dressed up. Slide{' '}
          <M>{String.raw`d`}</M> and read off what the book would call the resulting hypersurface.
        </p>
        <HypersurfaceDegreeWidget />
      </Expand>

      <Exercise num="8.2.A">
        <p>
          (a) Show that <M>{String.raw`wz = xy`}</M>, <M>{String.raw`x^2 = wy`}</M>,{' '}
          <M>{String.raw`y^2 = xz`}</M> describes an{' '}
          <C id="irreducible-scheme">irreducible</C> subscheme in <M>{String.raw`\P^3_k`}</M>. In
          fact it is a curve, a notion we will define once we know what dimension is. This curve is
          called the <strong><C id="twisted-cubic">twisted cubic</C></strong>. (The twisted cubic is
          a good nontrivial example of many things, so you should make friends with it as soon as
          possible. It implicitly appeared earlier in{' '}
          <Ref to="/ch03#n3.6.F">Exercise 3.6.F</Ref>.)
        </p>
        <p>
          (b) Show that the twisted cubic is isomorphic to <M>{String.raw`\P^1_k`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Make friends with the twisted cubic">
        <p>
          Follow <M>{String.raw`[1, t, t^2, t^3]`}</M> around and watch the three quadratic
          equations hold identically. Changing which pair of coordinates you project onto changes
          the picture completely — a line, a parabola, a cuspidal-looking cubic — while the curve in{' '}
          <M>{String.raw`\P^3`}</M> is unchanged.
        </p>
        <TwistedCubicWidget />
      </Expand>

      <p>We now extend this discussion to projective schemes in general.</p>

      <Exercise num="8.2.B">
        <p>
          Suppose that <M>{String.raw`S_\bullet \onto R_\bullet`}</M> is a surjection of graded
          rings. Show that the domain of the induced morphism (
          <Ref to="/ch06#n6.4.A">Exercise 6.4.A</Ref>) is <C id="proj"><M>{String.raw`\Proj R_\bullet`}</M></C>,
          and that the induced morphism{' '}
          <M>{String.raw`\Proj R_\bullet \to \Proj S_\bullet`}</M> is a closed embedding.
        </p>
      </Exercise>

      <Exercise num="8.2.C" title="Converse to Exercise 8.2.B">
        <p>
          Suppose that <M>{String.raw`X \into \Proj S_\bullet`}</M> is a closed embedding in a{' '}
          <C id="projective-scheme">projective <M>{String.raw`A`}</M>-scheme</C> (where{' '}
          <M>{String.raw`S_\bullet`}</M> is a finitely generated graded{' '}
          <M>{String.raw`A`}</M>-algebra). Show that <M>{String.raw`X`}</M> is projective by
          describing it as <M>{String.raw`\Proj(S_\bullet/I)`}</M>, where{' '}
          <M>{String.raw`I`}</M> is a <C id="homogeneous-ideal">homogeneous ideal</C>, of
          “projective functions” vanishing on <M>{String.raw`X`}</M>. Many find this easier if{' '}
          <M>{String.raw`S_\bullet`}</M> is generated in degree 1, and this case is the most
          important, so you may wish to deal only with this case. (Another approach to this problem
          is given in <Ref to="/ch15#n15.4.H">Exercise 15.4.H</Ref>.)
        </p>
      </Exercise>

      <Exercise num="8.2.D">
        <p>
          Show that an injective linear map of <M>{String.raw`k`}</M>-vector spaces{' '}
          <M>{String.raw`V \into W`}</M> induces a closed embedding{' '}
          <M>{String.raw`\P V \into \P W`}</M>. (This is another justification for the definition of{' '}
          <M>{String.raw`\P V`}</M> in <Ref to="/ch04#n4.5.12">Example 4.5.12</Ref> in terms of the
          <em>dual</em> of <M>{String.raw`V`}</M>.)
        </p>
      </Exercise>

      <Definition num="8.2.3">
        <p>
          The closed subscheme defined in Exercise 8.2.D is called a{' '}
          <strong><C id="linear-space">linear space</C></strong>. Once we know about dimension, we
          will call this closed subscheme a linear space of dimension{' '}
          <M>{String.raw`\dim V - 1 = \dim \P V`}</M>. More explicitly, a linear space of dimension{' '}
          <M>{String.raw`n`}</M> in <M>{String.raw`\P^N`}</M> is any closed subscheme cut out by{' '}
          <M>{String.raw`N - n`}</M> <M>{String.raw`k`}</M>-linearly independent homogeneous linear
          polynomials in <M>{String.raw`x_0, \dots, x_N`}</M>. A linear space of dimension 1 (resp.
          2, <M>{String.raw`n`}</M>, <M>{String.raw`\dim \P W - 1`}</M>) is called a{' '}
          <strong>line</strong> (resp. <strong>plane</strong>,{' '}
          <strong><M>{String.raw`n`}</M>-plane</strong>, <strong>hyperplane</strong>). (If the
          linear map in the previous exercise is not injective, then the hypothesis (6.4.0.1) of
          Exercise 6.4.A fails.)
        </p>
      </Definition>

      <Exercise num="8.2.E" title="A special case of Bézout’s Theorem">
        <p>
          Suppose <M>{String.raw`X \subset \P^n_k`}</M> is a degree <M>{String.raw`d`}</M>{' '}
          hypersurface cut out by <M>{String.raw`f = 0`}</M>, and <M>{String.raw`\ell`}</M> is a
          line not contained in <M>{String.raw`X`}</M>. A very special case of Bézout’s Theorem (
          <Ref to="/ch18#n18.6.K">Exercise 18.6.K</Ref>) implies that <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`\ell`}</M> meet with multiplicity <M>{String.raw`d`}</M>, “counted
          correctly”. Make sense of this, by restricting the homogeneous degree{' '}
          <M>{String.raw`d`}</M> polynomial <M>{String.raw`f`}</M> to the line{' '}
          <M>{String.raw`\ell`}</M>, and using the fact that a degree <M>{String.raw`d`}</M>{' '}
          polynomial in <M>{String.raw`k[x]`}</M> has <M>{String.raw`d`}</M> roots, counted
          properly. (If it makes you feel better, assume{' '}
          <M>{String.raw`k = \overline{k}`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Count the intersections yourself">
        <p>
          Move the line and watch real intersection points appear and disappear in pairs. The
          count over <M>{String.raw`\overline{k}`}</M>, with multiplicity, never moves off{' '}
          <M>{String.raw`d`}</M>.
        </p>
        <BezoutWidget />
      </Expand>

      <Exercise num="8.2.F">
        <p>
          Show that the map of graded rings{' '}
          <M>{String.raw`k[w,x,y,z] \to k[s,t]`}</M> given by{' '}
          <M>{String.raw`(w,x,y,z) \mapsto (s^3, s^2t, st^2, t^3)`}</M> induces a closed embedding{' '}
          <M>{String.raw`\P^1_k \into \P^3_k`}</M>, which yields an isomorphism of{' '}
          <M>{String.raw`\P^1_k`}</M> with the twisted cubic (defined in Exercise 8.2.A — in fact,
          this will solve Exercise 8.2.A(b)). Doing this in a hands-on way will set you up well for
          the general Veronese construction of <Ref to="/ch08#s8.2">§8.2.6</Ref>; see Exercise 8.2.J
          for a generalization.
        </p>
      </Exercise>

      <p>
        <RunIn>
          8.2.4. A particularly nice case: when <M>{String.raw`S_\bullet`}</M> is generated in
          degree 1.
        </RunIn>
      </p>
      <p>
        Suppose <M>{String.raw`S_\bullet`}</M> is a finitely generated graded ring generated in
        degree 1. Then <M>{String.raw`S_1`}</M> is a finitely generated{' '}
        <M>{String.raw`S_0`}</M>-module, and the{' '}
        <C id="irrelevant-ideal">irrelevant ideal</C> <M>{String.raw`S_+`}</M> is generated in
        degree 1 (cf. <Ref to="/ch04#n4.5.D">Exercise 4.5.D(a)</Ref>).
      </p>

      <Exercise num="8.2.G">
        <p>
          Show that if <M>{String.raw`S_\bullet`}</M> is generated (as an{' '}
          <M>{String.raw`A`}</M>-algebra) in degree 1 by <M>{String.raw`n+1`}</M> elements{' '}
          <M>{String.raw`x_0, \dots, x_n`}</M>, then <M>{String.raw`\Proj S_\bullet`}</M> may be
          described as a closed subscheme of <M>{String.raw`\P^n_A`}</M> as follows. Consider{' '}
          <M>{String.raw`A^{\oplus(n+1)}`}</M> as a free module with generators{' '}
          <M>{String.raw`t_0, \dots, t_n`}</M> associated to{' '}
          <M>{String.raw`x_0, \dots, x_n`}</M>. The surjection of
        </p>
        <MD>{String.raw`\begin{array}{ccc}
\Sym^\bullet\left(A^{\oplus(n+1)}\right) = A[t_0, t_1, \dots, t_n] & \onto & S_\bullet \\[4pt]
t_i & \longmapsto & x_i
\end{array}`}</MD>
        <p>
          implies <M>{String.raw`S_\bullet = A[t_0, t_1, \dots t_n]/I`}</M>, where{' '}
          <M>{String.raw`I`}</M> is a homogeneous ideal. (In particular,{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> can always be interpreted as a closed subscheme of
          some <M>{String.raw`\P^n_A`}</M> if <M>{String.raw`S_\bullet`}</M> is finitely generated
          in degree 1. Then using Exercises <Ref to="/ch06#n6.4.D">6.4.D</Ref> and{' '}
          <Ref to="/ch06#n6.4.G">6.4.G</Ref>, you can remove the hypothesis of generation in degree
          1.)
        </p>
      </Exercise>

      <p>
        This is analogous to the fact that if <M>{String.raw`R`}</M> is a finitely generated{' '}
        <M>{String.raw`A`}</M>-algebra, then choosing <M>{String.raw`n`}</M> generators of{' '}
        <M>{String.raw`R`}</M> as an algebra is the same as describing{' '}
        <M>{String.raw`\Spec R`}</M> as a closed subscheme of <M>{String.raw`\A^n_A`}</M>. In the
        affine case this is “choosing coordinates”; in the projective case this is “choosing
        projective coordinates”.
      </p>

      <p>
        Recall (<Ref to="/ch04#n4.4.F">Exercise 4.4.F</Ref>) that if <M>{String.raw`k`}</M> is{' '}
        <C id="algebraically-closed-field">algebraically closed</C>, then we can interpret the
        closed points of <M>{String.raw`\P^n`}</M> as the lines through the origin in{' '}
        <M>{String.raw`(n+1)`}</M>-space. The following exercise states this more generally.
      </p>

      <Exercise num="8.2.H">
        <p>
          Suppose <M>{String.raw`S_\bullet`}</M> is a finitely generated graded ring over an
          algebraically closed field <M>{String.raw`k`}</M>, generated in degree 1 by{' '}
          <M>{String.raw`x_0, \dots, x_n`}</M>, inducing closed embeddings{' '}
          <M>{String.raw`\Proj S_\bullet \into \P^n`}</M> and{' '}
          <M>{String.raw`\Spec S_\bullet \into \A^{n+1}`}</M>. Give a bijection between the closed
          points of <M>{String.raw`\Proj S_\bullet`}</M> and the “lines through the origin” in{' '}
          <M>{String.raw`\Spec S_\bullet \subset \A^{n+1}`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>8.2.5.</RunIn>
        <em>A second proof that finite morphisms are closed.</em> This interpretation of{' '}
        <M>{String.raw`\Proj S_\bullet`}</M> as a closed subscheme of projective space (when it is
        generated in degree 1) yields the following second proof of the fact (shown in{' '}
        <Ref to="/ch07#n7.3.M">Exercise 7.3.M</Ref>) that finite morphisms are closed. Suppose{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> is a finite morphism. The question is local on the
        target, so it suffices to consider the affine case{' '}
        <M>{String.raw`Y = \Spec B`}</M>. It suffices to show that <M>{String.raw`\pi(X)`}</M> is
        closed. Then by <Ref to="/ch07#n7.3.J">Exercise 7.3.J</Ref>, <M>{String.raw`X`}</M> is a
        projective <M>{String.raw`B`}</M>-scheme, and hence by the Fundamental Theorem of
        Elimination Theory <Ref to="/ch07#n7.4.7">7.4.7</Ref>, its image is closed.
      </p>

      <p>
        <RunIn>8.2.6. Important classical construction: The Veronese embedding.</RunIn>
      </p>
      <p>
        Suppose <M>{String.raw`S_\bullet = k[x,y]`}</M>, so{' '}
        <M>{String.raw`\Proj S_\bullet = \P^1_k`}</M>. Then{' '}
        <M>{String.raw`S_{2\bullet} = k[x^2, xy, y^2] \subset k[x,y]`}</M> (see{' '}
        <Ref to="/ch06#s6.4">§6.4.4</Ref> on the Veronese subring). We identify this subring as
        follows.
      </p>

      <Exercise num="8.2.I">
        <p>
          Let <M>{String.raw`u = x^2`}</M>, <M>{String.raw`v = xy`}</M>,{' '}
          <M>{String.raw`w = y^2`}</M>. Show that{' '}
          <M>{String.raw`S_{2\bullet} \iso k[u,v,w]/(uw - v^2)`}</M>, by mapping{' '}
          <M>{String.raw`u, v, w`}</M> to <M>{String.raw`x^2, xy, y^2`}</M>, respectively.
        </p>
      </Exercise>

      <p>
        We have a graded ring generated by three elements in degree 1. Thus we think of it as
        sitting “in” <M>{String.raw`\P^2`}</M>, via the construction of{' '}
        <Ref to="/ch08#n8.2.G">§8.2.G</Ref>. This can be interpreted as “<M>{String.raw`\P^1`}</M>{' '}
        as a conic in <M>{String.raw`\P^2`}</M>”.
      </p>

      <Expand kind="widget" title="P¹ climbing into P² as a conic">
        <p>
          The Veronese map squares everything in sight. Watch the parameter run along{' '}
          <M>{String.raw`\P^1`}</M> and the image run once around the conic{' '}
          <M>{String.raw`uw = v^2`}</M>.
        </p>
        <VeroneseWidget />
      </Expand>

      <p>
        <RunIn>8.2.7.</RunIn> Thus if <M>{String.raw`k`}</M> is algebraically closed of
        characteristic not 2, using the fact that we can diagonalize quadratics (
        <Ref to="/ch05#n5.4.J">Exercise 5.4.J</Ref>), the conics in <M>{String.raw`\P^2`}</M>, up to
        change of coordinates, come in only a few flavors: sums of 3 squares (e.g., our conic of the
        previous exercise), sums of 2 squares (e.g., <M>{String.raw`y^2 - x^2 = 0`}</M>, the union
        of 2 lines), a single square (e.g., <M>{String.raw`x^2 = 0`}</M>, which looks
        set-theoretically like a line, and is nonreduced), and 0 (perhaps not a conic at all). Thus
        we have proved: any plane conic (over an algebraically closed field of characteristic not 2)
        that can be written as the sum of three nonzero squares is isomorphic to{' '}
        <M>{String.raw`\P^1`}</M>. (See <Ref to="/ch06#n6.5.F">Exercise 6.5.F</Ref> for a closely
        related fact.)
      </p>

      <p>We now soup up this example.</p>

      <Exercise num="8.2.J">
        <p>
          We continue to take <M>{String.raw`S_\bullet = k[x,y]`}</M>. Show that{' '}
          <M>{String.raw`\Proj S_{d\bullet}`}</M> is given by the equations that
        </p>
        <MD>{String.raw`\begin{pmatrix} y_0 & y_1 & \cdots & y_{d-1} \\ y_1 & y_2 & \cdots & y_d \end{pmatrix}`}</MD>
        <p>
          is rank 1 (i.e., that all the <M>{String.raw`2 \times 2`}</M> minors vanish). This is
          called the <strong>degree <M>{String.raw`d`}</M>{' '}
          <C id="rational-normal-curve">rational normal curve</C></strong> “in”{' '}
          <M>{String.raw`\P^d`}</M>. You did the <em>twisted cubic</em> case{' '}
          <M>{String.raw`d = 3`}</M> in Exercises 8.2.A and 8.2.F.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the minors vanish">
        <p>
          A <M>{String.raw`2 \times d`}</M> matrix has rank 1 exactly when its rows are
          proportional. On the rational normal curve the ratio is <M>{String.raw`t/s`}</M>, the same
          in every column.
        </p>
        <RationalNormalWidget />
      </Expand>

      <Definition num="8.2.8">
        <p>
          More generally, if <M>{String.raw`S_\bullet = k[x_0, \dots, x_n]`}</M>, then{' '}
          <M>{String.raw`\Proj S_{d\bullet} \subset \P^{N-1}`}</M> (where{' '}
          <M>{String.raw`N`}</M> is the dimension of the vector space of homogeneous degree{' '}
          <M>{String.raw`d`}</M> polynomials in <M>{String.raw`x_0, \dots, x_n`}</M>) is called the{' '}
          <strong><M>{String.raw`d`}</M>-uple embedding</strong> or{' '}
          <strong><M>{String.raw`d`}</M>-uple{' '}
          <C id="veronese-embedding">Veronese embedding</C></strong>. (Combining{' '}
          <Ref to="/ch06#n6.4.E">Exercise 6.4.E</Ref> with Exercise 8.2.G shows that{' '}
          <M>{String.raw`\Proj S_\bullet \to \P^{N-1}`}</M> is a closed embedding.)
        </p>
      </Definition>

      <Exercise num="8.2.K" title="Combinatorial exercise (cf. Remark 4.5.3)">
        <p>
          Show that <M>{String.raw`N = \binom{n+d}{d}`}</M>.
        </p>
      </Exercise>

      <Exercise num="8.2.L" title="Unimportant">
        <p>
          Find six linearly independent quadratic equations vanishing on the{' '}
          <strong>Veronese surface</strong> <M>{String.raw`\Proj S_{2\bullet}`}</M> where{' '}
          <M>{String.raw`S_\bullet = k[x_0, x_1, x_2]`}</M>, which sits naturally in{' '}
          <M>{String.raw`\P^5`}</M>. (You needn’t show that these equations generate all the
          equations cutting out the Veronese surface, although this is in fact true.) Possible hint:
          use the identity
        </p>
        <MD>{String.raw`\det \begin{pmatrix}
x_0x_0 & x_0x_1 & x_0x_2 \\
x_1x_0 & x_1x_1 & x_1x_2 \\
x_2x_0 & x_2x_1 & x_2x_2
\end{pmatrix} = 0.`}</MD>
      </Exercise>

      <p>
        <RunIn>8.2.9. Rulings on the quadric surface.</RunIn> We return to rulings on the quadric
        surface, which first appeared in the optional (starred) section{' '}
        <Ref to="/ch04#s4.4">§4.4.12</Ref>.
      </p>

      <Exercise
        num="8.2.M"
        title="Useful geometric exercise: the rulings on the quadric surface wz = xy"
      >
        <p>
          This exercise is about the lines on the quadric surface <M>{String.raw`X`}</M> given by{' '}
          <M>{String.raw`wz - xy = 0`}</M> in <M>{String.raw`\P^3_k`}</M> (where the projective
          coordinates on <M>{String.raw`\P^3_k`}</M> are ordered{' '}
          <M>{String.raw`w, x, y, z`}</M>). This construction arises all over the place in nature.
        </p>
        <p>
          (a) Suppose <M>{String.raw`a_0`}</M> and <M>{String.raw`b_0`}</M> are given elements of{' '}
          <M>{String.raw`k`}</M>, not both zero. Make sense of the statement: as{' '}
          <M>{String.raw`[c,d]`}</M> varies in <M>{String.raw`\P^1`}</M>,{' '}
          <M>{String.raw`[a_0c, b_0c, a_0d, b_0d]`}</M> is a line in the quadric surface. (This
          describes “a family of lines parametrized by <M>{String.raw`\P^1`}</M>”, although we can’t
          yet make this precise.) Find another family of lines. These are the two{' '}
          <C id="ruling">rulings</C> of the smooth quadric surface.
        </p>
        <p>
          (b) Show that through every <M>{String.raw`k`}</M>-valued point of the quadric surface{' '}
          <M>{String.raw`X`}</M>, there passes one line from each ruling.
        </p>
        <p>
          (c) Show there are no other lines. (There are many ways of proceeding. At risk of
          predisposing you to one approach, here is a germ of an idea. Suppose{' '}
          <M>{String.raw`L`}</M> is a line on the quadric surface, and{' '}
          <M>{String.raw`[1, x, y, z]`}</M> and <M>{String.raw`[1, x', y', z']`}</M> are distinct
          points on it. Because they are both on the quadric,{' '}
          <M>{String.raw`z = xy`}</M> and <M>{String.raw`z' = x'y'`}</M>. Because all of{' '}
          <M>{String.raw`L`}</M> is on the quadric,{' '}
          <M>{String.raw`(1+t)(z+tz') - (x+tx')(y+ty') = 0`}</M> for all{' '}
          <M>{String.raw`t`}</M>. After some algebraic manipulation, this translates into{' '}
          <M>{String.raw`(x-x')(y-y') = 0`}</M>. How can this be made watertight? Another possible
          approach uses Bézout’s Theorem, in the form of Exercise 8.2.E.)
        </p>
      </Exercise>

      <Fig id="8.2" />

      <Expand kind="widget" title="Both rulings at once">
        <p>
          Turn each ruling on and off, and slide the parameter to pick out one line from each. They
          always meet in exactly one point, and every point of the surface arises this way.
        </p>
        <RulingsWidget />
      </Expand>

      <p>
        Hence by Exercise 5.4.J, if we are working over an algebraically closed field of
        characteristic not 2, we have shown that all rank 4 quadric surfaces have two rulings of
        lines. (In <Ref to="/ch09#n9.6.2">Example 9.6.2</Ref>, we will recognize this quadric as{' '}
        <M>{String.raw`\P^1 \times \P^1`}</M>.)
      </p>

      <p>
        <RunIn>8.2.10.</RunIn>
        <em>Side Remark.</em> The existence of these two rulings is the first chapter of a number of
        important and beautiful stories. The second chapter is often the following. If{' '}
        <M>{String.raw`k`}</M> is an algebraically closed field, then a “maximal rank” (Exercise
        5.4.J) quadric hypersurface <M>{String.raw`X`}</M> of dimension <M>{String.raw`m`}</M>{' '}
        contains no linear spaces of dimension greater than <M>{String.raw`m/2`}</M>. (We will see
        in <Ref to="/ch12#n12.3.D">Exercise 12.3.D</Ref> that the maximal rank quadric hypersurfaces
        are the “smooth” quadrics.) If <M>{String.raw`m = 2a+1`}</M>, then <M>{String.raw`X`}</M>{' '}
        contains an irreducible <M>{String.raw`\binom{a+2}{2}`}</M>-dimensional family of{' '}
        <M>{String.raw`a`}</M>-planes. If <M>{String.raw`m = 2a`}</M>, then <M>{String.raw`X`}</M>{' '}
        contains two irreducible <M>{String.raw`\binom{a+1}{2}`}</M>-dimensional families of{' '}
        <M>{String.raw`a`}</M>-planes, and furthermore two <M>{String.raw`a`}</M>-planes{' '}
        <M>{String.raw`\Lambda`}</M> and <M>{String.raw`\Lambda'`}</M> are in the same family if and
        only if <M>{String.raw`\dim(\Lambda \cap \Lambda') \equiv a \pmod 2`}</M>. These families of
        linear spaces are also called <strong>rulings</strong>. (For more information, see{' '}
        <Cite k="GH1" at="§6.1, p. 735, Prop." />.) You already know enough to think through the
        examples of <M>{String.raw`m = 0`}</M>, 1, and 2. The case <M>{String.raw`m = 3`}</M> is
        discussed in <Ref to="/ch16#n16.7.K">Exercise 16.7.K</Ref>.
      </p>

      <p>
        <RunIn>8.2.11. Weighted projective space.</RunIn> If we put a nonstandard weighting on the
        variables of <M>{String.raw`k[x_1, \dots, x_n]`}</M> — say we give{' '}
        <M>{String.raw`x_i`}</M> degree <M>{String.raw`d_i`}</M> — then{' '}
        <M>{String.raw`\Proj k[x_1, \dots, x_n]`}</M> is called{' '}
        <strong><C id="weighted-projective-space">weighted projective space</C></strong>{' '}
        <M>{String.raw`\P(d_1, d_2, \dots, d_n)`}</M>.
      </p>

      <Exercise num="8.2.N">
        <p>
          Show that <M>{String.raw`\P(m,n)`}</M> is isomorphic to <M>{String.raw`\P^1`}</M>. Show
          that <M>{String.raw`\P(1,1,2) \iso \Proj k[u,v,w,z]/(uw - v^2)`}</M>. Hint: do this by
          looking at the even-graded parts of <M>{String.raw`k[x_0, x_1, x_2]`}</M>, cf.{' '}
          <Ref to="/ch06#n6.4.D">Exercise 6.4.D</Ref>. (This is a projective cone over a conic
          curve. Over a field of characteristic not 2, it is isomorphic to the traditional cone{' '}
          <M>{String.raw`x^2 + y^2 = z^2`}</M> in <M>{String.raw`\P^3`}</M>, see Figure 8.3.)
        </p>
      </Exercise>

      <Fig id="8.3" />

      <Expand kind="widget" title="Slice the cone, then throw away the point">
        <p>
          The cone is the affine cone over a conic. Slicing it shows the conic repeated at every
          nonzero height; the one bad slice is the cone point, which is precisely the irrelevant
          locus <M>{String.raw`V(S_+)`}</M> that Exercise 8.2.O asks you to delete.
        </p>
        <ConeWidget />
      </Expand>

      <p>
        <RunIn>8.2.12. Affine and projective cones.</RunIn>
      </p>
      <p>
        If <M>{String.raw`S_\bullet`}</M> is a finitely generated graded ring, then the{' '}
        <strong><C id="affine-cone">affine cone</C></strong> of{' '}
        <M>{String.raw`\Proj S_\bullet`}</M> is <M>{String.raw`\Spec S_\bullet`}</M>. Caution: this
        terminology is not ideal, as this construction depends on{' '}
        <M>{String.raw`S_\bullet`}</M>, not just on <M>{String.raw`\Proj S_\bullet`}</M>. As
        motivation, consider the graded ring{' '}
        <M>{String.raw`S_\bullet = \C[x,y,z]/(z^2 - x^2 - y^2)`}</M>. Figure 8.3 is a sketch of{' '}
        <M>{String.raw`\Spec S_\bullet`}</M>. (Here we draw the “real picture” of{' '}
        <M>{String.raw`z^2 = x^2 + y^2`}</M> in <M>{String.raw`\R^3`}</M>.) It is a cone in the
        traditional sense; the origin <M>{String.raw`(0,0,0)`}</M> is the “cone point”.
      </p>

      <p>
        This gives a useful way of picturing <M>{String.raw`\Proj`}</M> (even over arbitrary rings,
        not just <M>{String.raw`\C`}</M>). Intuitively, you could imagine that if you discarded the
        origin, you would get something that would project onto{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>. The following exercise makes that precise.
      </p>

      <Exercise num="8.2.O">
        <p>
          If <M>{String.raw`\Proj S_\bullet`}</M> is a projective scheme over a field{' '}
          <M>{String.raw`k`}</M>, describe a natural morphism{' '}
          <M>{String.raw`\Spec S_\bullet \setminus V(S_+) \to \Proj S_\bullet`}</M>. (Can you see
          why <M>{String.raw`V(S_+)`}</M> is a single point, and should reasonably be called the
          origin?)
        </p>
      </Exercise>

      <Expand kind="widget" title="Forget the radius, keep the direction">
        <p>
          This is the mechanism behind Exercises 8.2.O and 8.2.P: points of the punctured affine
          cone that lie on a common line through the origin have the same image in{' '}
          <M>{String.raw`\Proj`}</M>.
        </p>
        <ConeMinusOriginWidget />
      </Expand>

      <p>
        This readily generalizes to the following exercise, which again motivates the terminology
        “irrelevant”.
      </p>

      <Exercise num="8.2.P" title="Easy">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is a finitely generated graded ring over a base ring{' '}
          <M>{String.raw`A`}</M>, describe a natural morphism{' '}
          <M>{String.raw`\Spec S_\bullet \setminus V(S_+) \to \Proj S_\bullet`}</M>.
        </p>
      </Exercise>

      <p>
        In fact, it can be made precise that <M>{String.raw`\Proj S_\bullet`}</M> is the quotient
        (by the multiplicative group of scalars) of the affine cone minus the origin.
      </p>

      <Definition num="8.2.13">
        <p>
          The <strong><C id="projective-cone">projective cone</C></strong> of{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> is <M>{String.raw`\Proj S_\bullet[T]`}</M>, where{' '}
          <M>{String.raw`T`}</M> is a new variable of degree 1. For example, the cone corresponding
          to the conic <M>{String.raw`\Proj k[x,y,z]/(z^2 - x^2 - y^2)`}</M> is{' '}
          <M>{String.raw`\Proj k[x,y,z,T]/(z^2 - x^2 - y^2)`}</M>. The projective cone is sometimes
          called the <strong>projective completion</strong> of{' '}
          <M>{String.raw`\Spec S_\bullet`}</M>. (Note: this depends on{' '}
          <M>{String.raw`S_\bullet`}</M>, not just on <M>{String.raw`\Proj S_\bullet`}</M>.)
        </p>
      </Definition>

      <Exercise num="8.2.Q" title="Less important exercise (cf. §4.5.1)">
        <p>
          Show that the “projective cone” <M>{String.raw`\Proj S_\bullet[T]`}</M> of{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> has a closed subscheme isomorphic to{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> (informally, corresponding to{' '}
          <M>{String.raw`T = 0`}</M>), whose complement (the{' '}
          <C id="distinguished-open-set">distinguished open set</C> <M>{String.raw`D(T)`}</M>) is
          isomorphic to the affine cone <M>{String.raw`\Spec S_\bullet`}</M>.
        </p>
      </Exercise>

      <p>
        This construction can be usefully pictured as the affine cone union some points “at
        infinity”, and the points at infinity form the <M>{String.raw`\Proj`}</M>. (The reader may
        wish to start with Figure 8.3, and try to visualize the conic curve “at infinity”, and then
        compare this visualization to <Ref to="/ch04#fig4.9">Figure 4.9</Ref>.)
      </p>

      <p>
        We have thus completely described the algebraic analog of the classical picture of{' '}
        <Ref to="/ch04#s4.5">§4.5.1</Ref>.
      </p>
    </Section>
  )
}
