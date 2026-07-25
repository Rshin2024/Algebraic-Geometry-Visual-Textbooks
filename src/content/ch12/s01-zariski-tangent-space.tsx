import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Fig, Definition, Exercise, Remark, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** m/m^2 = "the linear terms": watch the cotangent class of a plane curve. */
function LinearTermsWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  const [c, setC] = useState(1)
  const [d, setD] = useState(1)
  const [e, setE] = useState(0)
  const [showTan, setShowTan] = useState(true)
  const lin = a !== 0 || b !== 0
  const fmt = (v: number, s: string) => (v === 0 ? '' : `${v > 0 ? ' + ' : ' − '}${Math.abs(v) === 1 ? '' : Math.abs(v)}${s}`)
  const poly = `f =${fmt(a, 'x')}${fmt(b, 'y')}${fmt(c, 'x²')}${fmt(d, 'xy')}${fmt(e, 'y²')}`.replace('= +', '=')
  // f = 0 is quadratic in y: e·y² + (b + dx)·y + (ax + cx²) = 0, so solve for y.
  const disc = (x: number) => (b + d * x) ** 2 - 4 * e * (a * x + c * x * x)
  const branch = (s: 1 | -1) => (x: number) => {
    if (e === 0) return -(a * x + c * x * x) / (b + d * x)
    const D = disc(x)
    return D < 0 ? NaN : (-(b + d * x) + s * Math.sqrt(D)) / (2 * e)
  }
  return (
    <WidgetFrame
      title="m/m² picks off the linear terms"
      onReset={() => { setA(1); setB(1); setC(1); setD(1); setE(0); setShowTan(true) }}
      caption={
        <>
          The purple locus is <M>{String.raw`f = 0`}</M>; the dashed line is the class of{' '}
          <M>{String.raw`f`}</M> in <M>{String.raw`\fm/\fm^2`}</M>, i.e. its linear part. Turn both
          linear coefficients to <M>{String.raw`0`}</M>: the cotangent class dies, the “tangent
          line” swells to the whole plane, and the origin is a singular point of{' '}
          <M>{String.raw`f = 0`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a\,(x)`}</M>} value={a} onChange={setA} min={-2} max={2} />
        <Slider label={<M>{String.raw`b\,(y)`}</M>} value={b} onChange={setB} min={-2} max={2} />
        <Slider label={<M>{String.raw`c\,(x^2)`}</M>} value={c} onChange={setC} min={-2} max={2} />
        <Slider label={<M>{String.raw`d\,(xy)`}</M>} value={d} onChange={setD} min={-2} max={2} />
        <Slider label={<M>{String.raw`e\,(y^2)`}</M>} value={e} onChange={setE} min={-2} max={2} />
        <Toggle label="show the linear part" value={showTan} onChange={setShowTan} />
      </Row>
      <Row>
        <Readout label="polynomial" value={poly} />
        <Readout label="class in m/m²" value={lin ? `${a}x + ${b}y` : '0'} />
        <Readout label="dim of tangent space at origin" value={lin ? 1 : 2} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-2, 2]} height={260}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={branch(1)} />
        {e !== 0 && <Curve f={branch(-1)} />}
        {showTan && lin && (
          Math.abs(b) > 1e-9
            ? <Curve f={(x) => (-a * x) / b} stroke="#0d9488" dash="5 4" />
            : <Seg from={[0, -2]} to={[0, 2]} stroke="#0d9488" dash="5 4" />
        )}
        {showTan && !lin && <Note x={-1.9} y={1.7}>every direction is tangent</Note>}
        <Dot x={0} y={0} r={3.5} />
      </Plot>
    </WidgetFrame>
  )
}

/** The two worked examples of §12.1.2 and §12.1.B side by side. */
function TangentLineWidget() {
  const [which, setWhich] = useState<'good' | 'bad'>('good')
  const good = {
    f1: 'x + y + z² + xyz',
    f2: 'x − 2y + z + x²y²z³',
    l1: 'x + y',
    l2: 'x − 2y + z',
    rank: 2,
  }
  const bad = {
    f1: 'x + y + z²',
    f2: 'x + y + x² + y⁴ + z⁵',
    l1: 'x + y',
    l2: 'x + y',
    rank: 1,
  }
  const e = which === 'good' ? good : bad
  return (
    <WidgetFrame
      title="Linearise, then intersect"
      onReset={() => setWhich('good')}
      caption={
        <>
          Both curves pass through the origin of <M>{String.raw`\A^3`}</M>. Multivariable calculus
          computes the tangent line by a great deal of work; the Zariski cotangent space computes it
          by throwing away everything of degree <M>{String.raw`\geq 2`}</M> — that is, by passing to{' '}
          <M>{String.raw`\fm/\fm^2`}</M>. In the second case the two linear parts coincide, so the
          Zariski tangent space is a plane, not a line: the cotangent space jumped{' '}
          <em>up</em> in dimension.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'good', label: 'Example 12.1.2' },
            { value: 'bad', label: 'the singular curve' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="f₁" value={e.f1} />
        <Readout label="f₂" value={e.f2} />
      </Row>
      <Row>
        <Readout label="f₁ mod m²" value={e.l1} />
        <Readout label="f₂ mod m²" value={e.l2} />
        <Readout label="rank of the linear system" value={e.rank} />
        <Readout label="dim T at origin" value={3 - e.rank} />
      </Row>
    </WidgetFrame>
  )
}

/** Slices of the quadric cone xy = z², and the line V(x, z) sitting on it. */
function ConeWidget() {
  const [c, setC] = useState(1)
  const [showLine, setShowLine] = useState(true)
  const smooth = Math.abs(c) > 1e-9
  return (
    <WidgetFrame
      title="Slicing the cone xy = z²"
      onReset={() => { setC(1); setShowLine(true) }}
      caption={
        <>
          The slice of <M>{String.raw`\Spec k[x,y,z]/(xy-z^2)`}</M> by the plane{' '}
          <M>{String.raw`y = c`}</M>, drawn in the <M>{String.raw`(z,x)`}</M> coordinates: a
          parabola <M>{String.raw`x = z^2/c`}</M> for <M>{String.raw`c \neq 0`}</M>, degenerating to
          the doubled line <M>{String.raw`z^2 = 0`}</M> when <M>{String.raw`c = 0`}</M>. The line{' '}
          <M>{String.raw`V(x,z)`}</M> is the <M>{String.raw`y`}</M>-axis: it meets every slice in
          exactly the marked point. At the cone point the Zariski tangent space is all of{' '}
          <M>{String.raw`k^3`}</M>, which is why <M>{String.raw`(x,z)`}</M> cannot be cut out by one
          equation.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`y = c`}</M>} value={c} onChange={setC} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        <Toggle label="mark the line V(x, z)" value={showLine} onChange={setShowLine} />
      </Row>
      <Row>
        <Readout label="slice" value={smooth ? `x = z²/${c.toFixed(1)}` : 'z² = 0 (doubled line)'} />
        <Readout label="dim T at the marked point" value={smooth ? 2 : 3} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-3, 3]} height={250}>
        <Axes grid xLabel="z" yLabel="x" />
        {smooth
          ? <Curve f={(z) => (z * z) / c} />
          : <Seg from={[0, -3]} to={[0, 3]} stroke="#7c3aed" width={4} />}
        {showLine && <Dot x={0} y={0} label={<>V(x, z)</>} />}
      </Plot>
    </WidgetFrame>
  )
}

/** The two rulings of the smooth quadric wz = xy, seen in the chart w = 1. */
function QuadricRulingsWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  return (
    <WidgetFrame
      title="Two lines through every point of wz = xy"
      onReset={() => { setA(1); setB(1) }}
      caption={
        <>
          In the chart <M>{String.raw`w = 1`}</M> the quadric <M>{String.raw`wz = xy`}</M> is the
          graph <M>{String.raw`z = xy`}</M>. The grey hyperbolas are its level sets; through each
          point run two honest lines lying on the surface, one in each ruling. Drag the point to the
          origin and the two lines become <M>{String.raw`x = 0`}</M> and{' '}
          <M>{String.raw`y = 0`}</M> — the affine cones over two lines in the same ruling of
          Remark 12.2.14.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`x_0`}</M>} value={a} onChange={setA} min={-2} max={2} step={0.25} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`y_0`}</M>} value={b} onChange={setB} min={-2} max={2} step={0.25} format={(v) => v.toFixed(2)} />
        <Readout label="z₀ = x₀y₀" value={(a * b).toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.4, 2.4]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        {[-2, -1, -0.5, 0.5, 1, 2].map((L) => (
          <Curve key={L} f={(x) => L / x} stroke="#d6d3d1" width={1.2} />
        ))}
        <Seg from={[a, -2.4]} to={[a, 2.4]} stroke="#7c3aed" width={2} />
        <Seg from={[-2.4, b]} to={[2.4, b]} stroke="#0d9488" width={2} />
        <Dot x={a} y={b} label={<>(x₀, y₀)</>} />
      </Plot>
    </WidgetFrame>
  )
}

/** The chain of maps induced by a morphism on (co)tangent spaces. */
function CotangentFunctorialityWidget() {
  const [step, setStep] = useState(0)
  const rows = [
    'a morphism π : X → Y with π(p) = q',
    'a map of stalks 𝒪_{Y,q} → 𝒪_{X,p} carrying n into m',
    'hence n² → m², hence n/n² → m/m² (cotangent, always)',
    'dualise (needs κ(p) = κ(q)): (m/m²)∨ → (n/n²)∨ (tangent)',
  ]
  return (
    <WidgetFrame
      title="Why the cotangent map is the natural one"
      onReset={() => setStep(0)}
      caption={
        <>
          Step through the construction. Everything up to the third line is automatic for any
          morphism of locally ringed spaces. Only the last step — dualising — needs the two residue
          fields to agree, which is Vakil’s reason for calling the cotangent space “more natural”.
        </>
      }
    >
      <Row>
        <Choice
          value={String(step) as '0' | '1' | '2' | '3'}
          onChange={(v) => setStep(Number(v))}
          options={[
            { value: '0', label: '1' }, { value: '1', label: '2' },
            { value: '2', label: '3' }, { value: '3', label: '4' },
          ]}
        />
        <Readout label="stage" value={rows[step]} />
      </Row>
      <Diagram
        nodes={
          step === 0
            ? [{ id: 'X', at: [0, 0], label: 'X' }, { id: 'Y', at: [1, 0], label: 'Y' },
               { id: 'p', at: [0, 1], label: 'p' }, { id: 'q', at: [1, 1], label: 'q' }]
            : step === 1
            ? [{ id: 'A', at: [0, 0], label: '𝒪Y,q' }, { id: 'B', at: [1, 0], label: '𝒪X,p' },
               { id: 'n', at: [0, 1], label: 'n' }, { id: 'm', at: [1, 1], label: 'm' }]
            : step === 2
            ? [{ id: 'A', at: [0, 0], label: 'n/n²' }, { id: 'B', at: [1, 0], label: 'm/m²' }]
            : [{ id: 'A', at: [0, 0], label: '(m/m²)∨' }, { id: 'B', at: [1, 0], label: '(n/n²)∨' }]
        }
        arrows={
          step === 0
            ? [{ from: 'X', to: 'Y', label: 'π' }, { from: 'p', to: 'q', label: '↦' }]
            : step === 1
            ? [{ from: 'A', to: 'B', label: 'π♯' }, { from: 'n', to: 'm', label: '⊂' }]
            : [{ from: 'A', to: 'B' }]
        }
      />
    </WidgetFrame>
  )
}

/** Evaluate the Jacobian of Example 12.1.2 at a movable point. */
function JacobianWidget() {
  const [x, setX] = useState(0)
  const [y, setY] = useState(0)
  const [z, setZ] = useState(0)
  // f1 = x + y + z^2 + xyz,  f2 = x - 2y + z + x^2 y^2 z^3
  const J = [
    [1 + y * z, 1 + 2 * x * y * y * z ** 3],
    [1 + x * z, -2 + 2 * x * x * y * z ** 3],
    [2 * z + x * y, 1 + 3 * x * x * y * y * z * z],
  ]
  const r = (() => {
    const [c1, c2] = [J.map((v) => v[0]), J.map((v) => v[1])]
    const n1 = Math.hypot(...c1), n2 = Math.hypot(...c2)
    if (n1 < 1e-9 && n2 < 1e-9) return 0
    if (n1 < 1e-9 || n2 < 1e-9) return 1
    const cross = [c1[1] * c2[2] - c1[2] * c2[1], c1[2] * c2[0] - c1[0] * c2[2], c1[0] * c2[1] - c1[1] * c2[0]]
    return Math.hypot(...cross) < 1e-9 ? 1 : 2
  })()
  const f = (v: number) => (Math.abs(v) < 1e-9 ? '0' : v.toFixed(2))
  return (
    <WidgetFrame
      title="The Jacobian, evaluated"
      onReset={() => { setX(0); setY(0); setZ(0) }}
      caption={
        <>
          The <M>{String.raw`3 \times 2`}</M> matrix <M>{String.raw`J`}</M> of{' '}
          <M>{String.raw`(12.1.6.1)`}</M> for <M>{String.raw`f_1 = x+y+z^2+xyz`}</M> and{' '}
          <M>{String.raw`f_2 = x-2y+z+x^2y^2z^3`}</M>. Its cokernel is the Zariski cotangent space;
          at the origin the columns are the linear parts <M>{String.raw`x+y`}</M> and{' '}
          <M>{String.raw`x-2y+z`}</M>, the corank is <M>{String.raw`1`}</M>, and the curve is
          smooth there.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`x`}</M>} value={x} onChange={setX} min={-1.5} max={1.5} step={0.25} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`y`}</M>} value={y} onChange={setY} min={-1.5} max={1.5} step={0.25} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`z`}</M>} value={z} onChange={setZ} min={-1.5} max={1.5} step={0.25} format={(v) => v.toFixed(2)} />
      </Row>
      <div className="my-2 overflow-x-auto">
        <table className="mx-auto text-[12.5px] font-mono">
          <tbody>
            {J.map((row, i) => (
              <tr key={i}>
                <td className="px-2 py-0.5 text-stone-500">∂/∂{['x', 'y', 'z'][i]}</td>
                {row.map((v, j) => (
                  <td key={j} className="border border-stone-200 px-3 py-0.5 text-right">{f(v)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Row>
        <Readout label="rank J" value={r} />
        <Readout label="corank (dim coker)" value={3 - r} />
      </Row>
    </WidgetFrame>
  )
}

/** Maps from Spec k[ε]/(ε²) are exactly tangent vectors. */
function DualNumbersWidget() {
  const [u, setU] = useState(1)
  const [v, setV] = useState(0.5)
  return (
    <WidgetFrame
      title="A map from Spec k[ε]/(ε²) is a tangent vector"
      onReset={() => { setU(1); setV(0.5) }}
      caption={
        <>
          A <M>{String.raw`k`}</M>-morphism <M>{String.raw`\Spec k[\epsilon]/(\epsilon^2) \to \A^2_k`}</M>{' '}
          is a <M>{String.raw`k`}</M>-algebra map <M>{String.raw`k[x,y] \to k[\epsilon]/(\epsilon^2)`}</M>,
          i.e. a choice of <M>{String.raw`x \mapsto x_0 + u\epsilon`}</M>,{' '}
          <M>{String.raw`y \mapsto y_0 + v\epsilon`}</M>. The point is{' '}
          <M>{String.raw`(x_0,y_0)`}</M> and the tangent vector is{' '}
          <M>{String.raw`(u,v)`}</M>. The scheme <M>{String.raw`\Spec k[\epsilon]/(\epsilon^2)`}</M>{' '}
          is a single point carrying exactly one direction’s worth of extra information.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`u`}</M>} value={u} onChange={setU} min={-2} max={2} step={0.25} format={(t) => t.toFixed(2)} />
        <Slider label={<M>{String.raw`v`}</M>} value={v} onChange={setV} min={-2} max={2} step={0.25} format={(t) => t.toFixed(2)} />
        <Readout label="x ↦" value={`ε·${u.toFixed(2)}`} />
        <Readout label="y ↦" value={`ε·${v.toFixed(2)}`} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.4, 2.4]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        <Seg from={[0, 0]} to={[u, v]} arrow stroke="#7c3aed" width={2.2} />
        <Dot x={0} y={0} label={<>p</>} />
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S121() {
  return (
    <Section num="12.1" title="The Zariski tangent space">
      <p>
        We begin by defining the tangent space of a <C id="scheme">scheme</C> at a point. It behaves
        like the <C id="tangent-space">tangent space</C> you know and love at “smooth” points, but
        also makes sense at other points. In other words, geometric intuition at the “smooth” points
        guides the definition, and then the definition guides the algebra at all points, which in
        turn lets us refine our geometric intuition.
      </p>
      <p>
        The definition is short but surprising. The main difficulty is convincing yourself that it
        deserves to be called the tangent space. This is tricky to explain, because we want to show
        that it agrees with our intuition, but our intuition is worse than we realize. So you should
        just accept this definition for now, and later convince yourself that it is reasonable.
      </p>

      <Definition num="12.1.1">
        <p>
          The <strong><C id="zariski-cotangent-space">Zariski cotangent space</C></strong> of a{' '}
          <C id="local-ring">local ring</C> <M>{String.raw`(A,\fm)`}</M> is defined to be{' '}
          <M>{String.raw`\fm/\fm^2`}</M>; it is a vector space over the{' '}
          <C id="residue-field">residue field</C> <M>{String.raw`A/\fm`}</M>. The dual vector space
          is the <strong><C id="zariski-tangent-space">Zariski tangent space</C></strong>. If{' '}
          <M>{String.raw`X`}</M> is a scheme, the <strong>Zariski cotangent space</strong>{' '}
          <M>{String.raw`T^\vee_{X,p}`}</M> at a point <M>{String.raw`p \in X`}</M> is defined to be
          the Zariski cotangent space of the local ring <C id="stalk"><M>{String.raw`\sO_{X,p}`}</M></C>{' '}
          (and similarly for the <strong>Zariski tangent space</strong>{' '}
          <M>{String.raw`T_{X,p}`}</M>). Elements of the Zariski cotangent space are called{' '}
          <strong>cotangent vectors</strong> or <strong><C id="differential">differentials</C></strong>;
          elements of the tangent space are called <strong>tangent vectors</strong>.
        </p>
      </Definition>

      <p>
        The cotangent space is more algebraically natural than the tangent space, in that the
        definition is shorter. There is a moral reason for this: the cotangent space is more
        naturally determined in terms of functions on a space, and we are very much thinking about
        schemes in terms of “functions on them”. This will come up later.
      </p>
      <p>
        Here are two plausibility arguments that this is a reasonable definition. Hopefully one will
        catch your fancy.
      </p>
      <p>
        In differential geometry, the tangent space at a point is sometimes defined as the vector
        space of <C id="derivation">derivations</C> at that point. A derivation at a point{' '}
        <M>{String.raw`p`}</M> of a <C id="manifold">manifold</C> is an{' '}
        <M>{String.raw`\R`}</M>-linear operation that takes in functions <M>{String.raw`f`}</M> near{' '}
        <M>{String.raw`p`}</M> (i.e., elements of <M>{String.raw`\sO_p`}</M>), and outputs elements{' '}
        <M>{String.raw`f'(p)`}</M> of <M>{String.raw`\R`}</M>, and satisfies the Leibniz rule
      </p>
      <MD>{String.raw`(fg)' = f'g + g'f.`}</MD>
      <p>
        (We will later define derivations in a more general setting,{' '}
        <Ref to="/ch21#s21.2">§21.2.17</Ref>.) A derivation is the same as a map{' '}
        <M>{String.raw`\fm \to \R`}</M>, where <M>{String.raw`\fm`}</M> is the{' '}
        <C id="maximal-ideal">maximal ideal</C> of <M>{String.raw`\sO_p`}</M>. (The map{' '}
        <M>{String.raw`\sO_p \to \R`}</M> extends this, via the map{' '}
        <M>{String.raw`\sO_p \to \fm`}</M> given by <M>{String.raw`f - f(p)`}</M>.) But{' '}
        <M>{String.raw`\fm^2`}</M> maps to <M>{String.raw`0`}</M>, as if{' '}
        <M>{String.raw`f(p) = g(p) = 0`}</M>, then
      </p>
      <MD>{String.raw`(fg)'(p) = f'(p)g(p) + g'(p)f(p) = 0.`}</MD>
      <p>
        Thus a derivation induces a map <M>{String.raw`\fm/\fm^2 \to \R`}</M>, i.e., an element of{' '}
        <M>{String.raw`(\fm/\fm^2)^\vee`}</M>.
      </p>

      <Exercise num="12.1.A">
        <p>
          Check that this is reversible, i.e., that any linear map{' '}
          <M>{String.raw`\fm/\fm^2 \to \R`}</M> gives a derivation. In other words, verify that the
          Leibniz rule holds.
        </p>
      </Exercise>

      <p>
        Here is a second, vaguer, motivation that this definition is plausible for the cotangent
        space of the origin of <C id="affine-space"><M>{String.raw`\A^n`}</M></C>. (I prefer this
        one, as it is more primitive and elementary.) Functions on <M>{String.raw`\A^n`}</M> should
        restrict to a linear function on the tangent space. What (linear) function does{' '}
        <M>{String.raw`x^2 + xy + x + y`}</M> restrict to “near the origin”? You will naturally
        answer: <M>{String.raw`x+y`}</M>. Thus we “pick off the linear terms”. Hence{' '}
        <M>{String.raw`\fm/\fm^2`}</M> are the linear functionals on the tangent space, so{' '}
        <M>{String.raw`\fm/\fm^2`}</M> is the cotangent space. In particular, you should picture
        functions vanishing at a point (i.e., lying in <M>{String.raw`\fm`}</M>) as giving functions
        on the tangent space in this obvious way.
      </p>

      <Expand kind="widget" title="Turn the crank: what m/m² throws away">
        <p>
          The whole definition is the sentence “<M>{String.raw`\fm/\fm^2`}</M> is what is left of a
          function once you forget everything of order <M>{String.raw`\geq 2`}</M>”. Move the
          coefficients and watch the linear part — and the tangent line it cuts out — respond.
        </p>
        <LinearTermsWidget />
      </Expand>

      <p>
        <RunIn>12.1.2. Old-fashioned example.</RunIn> Computing the Zariski tangent space is
        actually quite hands-on, because you can compute it just as you did when you learned
        multivariable calculus. In <M>{String.raw`\A^3`}</M>, we have a curve cut out by{' '}
        <M>{String.raw`x + y + z^2 + xyz = 0`}</M> and{' '}
        <M>{String.raw`x - 2y + z + x^2y^2z^3 = 0`}</M>. (You can use Krull’s Principal Ideal
        Theorem 11.3.3 to check that this is a curve, but it is not important to do so.) What is the
        tangent line near the origin? (Is it even smooth there?) Answer: the first surface looks like{' '}
        <M>{String.raw`x + y = 0`}</M> and the second surface looks like{' '}
        <M>{String.raw`x - 2y + z = 0`}</M>. The curve has tangent line cut out by{' '}
        <M>{String.raw`x + y = 0`}</M> and <M>{String.raw`x - 2y + z = 0`}</M>. It is smooth (in the
        traditional sense). In multivariable calculus, the students work hard to get the answer,
        because we aren’t allowed to tell them to just pick out the linear terms.
      </p>
      <p>
        Let’s make explicit the fact that we are using. If <M>{String.raw`A`}</M> is a{' '}
        <C id="ring">ring</C>, <M>{String.raw`\fm`}</M> is a maximal <C id="ideal">ideal</C>, and{' '}
        <M>{String.raw`f \in \fm`}</M> is a function vanishing at the point{' '}
        <M>{String.raw`[\fm] \in \Spec A`}</M>, then the Zariski tangent space of{' '}
        <M>{String.raw`\Spec A/(f)`}</M> at <M>{String.raw`\fm`}</M> is cut out in the Zariski
        tangent space of <C id="spec"><M>{String.raw`\Spec A`}</M></C> (at{' '}
        <M>{String.raw`\fm`}</M>) by the single linear equation{' '}
        <M>{String.raw`f \pmod{\fm^2}`}</M>. The next exercise will force you to think this through.
      </p>

      <Exercise num="12.1.B" title="important — “Krull’s Principal Ideal Theorem for tangent spaces” — but much easier than Krull’s Principal Ideal Theorem 11.3.3!">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring, and{' '}
          <M>{String.raw`\fm`}</M> a maximal ideal. If <M>{String.raw`f \in \fm`}</M>, show that the
          Zariski tangent space of <M>{String.raw`A/f`}</M> is cut out in the Zariski tangent space
          of <M>{String.raw`A`}</M> by <M>{String.raw`f \pmod{\fm^2}`}</M>. (Note: we can quotient
          by <M>{String.raw`f`}</M> and <C id="localization">localize</C> at{' '}
          <M>{String.raw`\fm`}</M> in either order, as quotient and localization commute,{' '}
          <M>{String.raw`(4.3.6.1)`}</M>.) Hence the dimension of the Zariski tangent space of{' '}
          <M>{String.raw`\Spec A/(f)`}</M> at <M>{String.raw`[\fm]`}</M> is the dimension of the
          Zariski tangent space of <M>{String.raw`\Spec A`}</M> at <M>{String.raw`[\fm]`}</M>, or one
          less. (That last sentence should be suitably interpreted if the dimension is infinite,
          although it is less interesting in this case.)
        </p>
      </Exercise>

      <p>
        Here is another example to see this principle in action, extending Example 12.1.2:{' '}
        <M>{String.raw`x + y + z^2 = 0`}</M> and{' '}
        <M>{String.raw`x + y + x^2 + y^4 + z^5 = 0`}</M> cuts out a curve, which obviously passes
        through the origin. If I asked my multivariable calculus students to calculate the tangent
        line to the curve at the origin, they would do calculations which would boil down (without
        them realizing it) to picking off the linear terms. They would end up with the equations{' '}
        <M>{String.raw`x + y = 0`}</M> and <M>{String.raw`x + y = 0`}</M>, which cut out a plane, not
        a line. They would be disturbed, and I would explain that this is because the curve isn’t
        smooth at a point, and their techniques don’t work. We on the other hand bravely declare that
        the tangent space is cut out by <M>{String.raw`x + y = 0`}</M>, and (will soon) use this
        pathology as <em>definition</em> of what makes a point singular (or non-regular).
        (Intuitively, the curve near the origin is very close to lying in the plane{' '}
        <M>{String.raw`x + y = 0`}</M>.) Notice: the cotangent space jumped up in dimension from what
        it was “supposed to be”, not down. We will see that this is not a coincidence, in
        Theorem 12.2.1.
      </p>

      <Expand kind="widget" title="The two curves, side by side">
        <p>
          Flip between the smooth curve of Example 12.1.2 and the singular one just described. Only
          the degree-one part of each equation matters, and in the second case the two degree-one
          parts are literally the same polynomial — so they impose one condition, not two.
        </p>
        <TangentLineWidget />
      </Expand>

      <Exercise num="12.1.C">
        <p>
          Suppose <M>{String.raw`Y`}</M> and <M>{String.raw`Z`}</M> are{' '}
          <C id="closed-subscheme">closed subschemes</C> of <M>{String.raw`X`}</M>, both containing
          the point <M>{String.raw`p \in X`}</M>.
        </p>
        <p>
          (a) Show that <M>{String.raw`T_{Z,p}`}</M> is naturally a sub-<M>{String.raw`\kappa(p)`}</M>-vector
          space of <M>{String.raw`T_{X,p}`}</M>.
        </p>
        <p>
          (b) Show that <M>{String.raw`T_{Y \cap Z,p} = T_{Y,p} \cap T_{Z,p}`}</M>, where{' '}
          <M>{String.raw`\cap`}</M> as usual in this context is{' '}
          <C id="scheme-theoretic-intersection">scheme-theoretic intersection</C>.
        </p>
        <p>
          (c) Show that <M>{String.raw`T_{Y \cup Z,p}`}</M> contains the span of{' '}
          <M>{String.raw`T_{Y,p}`}</M> and <M>{String.raw`T_{Z,p}`}</M>, where{' '}
          <M>{String.raw`\cup`}</M> as usual in this context is scheme-theoretic union.
        </p>
        <p>
          (d) Show that <M>{String.raw`T_{Y \cup Z,p}`}</M> can be strictly larger than the span of{' '}
          <M>{String.raw`T_{Y,p}`}</M> and <M>{String.raw`T_{Z,p}`}</M>. (Hint: Figure 4.5.)
        </p>
      </Exercise>

      <p>Here is a pleasant consequence of the notion of Zariski tangent space.</p>

      <p>
        <RunIn>12.1.3. Problem.</RunIn> Consider the ring{' '}
        <M>{String.raw`A = k[x,y,z]/(xy - z^2)`}</M>. Show that <M>{String.raw`(x,z)`}</M> is not a
        principal ideal.
      </p>
      <p>
        As <M>{String.raw`\dim A = 2`}</M> (why?), and{' '}
        <M>{String.raw`A/(x,z) \cong k[y]`}</M> has dimension <M>{String.raw`1`}</M>, we see that
        this ideal is <C id="codimension">codimension</C> <M>{String.raw`1`}</M> (as codimension is
        the difference of dimensions for irreducible <C id="variety">varieties</C>,
        Theorem 11.2.9). Our geometric picture is that <M>{String.raw`\Spec A`}</M> is a cone (we can
        diagonalize the quadric as{' '}
        <M>{String.raw`xy - z^2 = ((x+y)/2)^2 - ((x-y)/2)^2 - z^2`}</M>, at least if{' '}
        <M>{String.raw`\operatorname{char} k \neq 2`}</M> — see Exercise 5.4.J), and that{' '}
        <M>{String.raw`(x,z)`}</M> is a line on the cone. (See Figure 12.1 for a sketch.) This
        suggests that we look at the cone point.
      </p>
      <p>
        <RunIn>12.1.4. Solution.</RunIn> Let <M>{String.raw`\fm = (x,y,z)`}</M> be the maximal ideal
        corresponding to the origin. Then <M>{String.raw`\Spec A`}</M> has Zariski tangent space of
        dimension <M>{String.raw`3`}</M> at the origin, and{' '}
        <M>{String.raw`\Spec A/(x,z)`}</M> has Zariski tangent space of dimension{' '}
        <M>{String.raw`1`}</M> at the origin. But <M>{String.raw`\Spec A/(f)`}</M> must have Zariski
        tangent space of dimension at least <M>{String.raw`2`}</M> at the origin by
        Exercise 12.1.B.
      </p>

      <Fig id="12.1" />

      <Expand kind="widget" title="Slice the cone yourself">
        <p>
          The cone is one of the smallest examples where the Zariski tangent space is bigger than the
          dimension. Sweep the slicing plane through the cone point and watch the conic slice
          degenerate; the point where it degenerates is exactly the point whose tangent space is
          three-dimensional.
        </p>
        <ConeWidget />
      </Expand>

      <Remark num="12.1.5" star={1}>
        <p>
          Another approach to solving the problem, not requiring the definition of the Zariski
          tangent space, is to use the fact that the ring is <C id="graded-ring">graded</C> (where{' '}
          <M>{String.raw`x`}</M>, <M>{String.raw`y`}</M>, and <M>{String.raw`z`}</M> each have degree{' '}
          <M>{String.raw`1`}</M>), and the ideal <M>{String.raw`(x,z)`}</M> is a homogeneous ideal.
          (You may enjoy thinking this through.) The advantage of using the tangent space is that it
          applies to more general situations where there is no grading. For example, (a){' '}
          <M>{String.raw`(x,z)`}</M> is not a principal ideal of{' '}
          <M>{String.raw`k[x,y,z]/(xy - z^2 - z^3)`}</M>. As a different example, (b){' '}
          <M>{String.raw`(x,z)`}</M> is not a principal ideal of the local ring{' '}
          <M>{String.raw`(k[x,y,z]/(xy - z^2))_{(x,y,z)}`}</M> (the “germ of the cone”). However, we
          remark that the graded case is still very useful. The construction of replacing a{' '}
          <C id="filtered-ring">filtered ring</C> by its “<C id="associated-graded">associated
          graded</C>” ring can turn more general rings into graded rings (and can be used to turn
          example (a) into the graded case). The construction of{' '}
          <C id="completion">completion</C> can turn local rings into graded local rings (and can be
          used to turn example (b) into, essentially, the graded case). Filtered rings will come up
          in <Ref to="/ch12#s12.9">§12.9</Ref>, the associated graded construction will implicitly
          come up in our discussions of the <C id="blow-up">blow-up</C> in{' '}
          <Ref to="/ch22#s22.3">§22.3</Ref>, and many aspects of completions will be described in
          Chapter 29.
        </p>
      </Remark>

      <Exercise num="12.1.D">
        <p>
          Show that <M>{String.raw`(x,z) \subset k[w,x,y,z]/(wz - xy)`}</M> is a codimension{' '}
          <M>{String.raw`1`}</M> ideal that is not principal, using the method of Solution 12.1.4.
          (See Figure 12.2 for the projectivization of this situation — a line on a smooth{' '}
          <C id="quadric">quadric surface</C>.) This example was promised just after Exercise 5.4.D.
          An improvement is given in Exercise 14.2.R.
        </p>
      </Exercise>

      <Fig id="12.2" />

      <Expand kind="widget" title="The two rulings of the smooth quadric">
        <p>
          The quadric surface <M>{String.raw`wz = xy`}</M> carries two families of lines. Sliding the
          point below moves the pair of lines through it. Exercise 12.1.D says that no single
          equation on the quadric cuts out just one of them.
        </p>
        <QuadricRulingsWidget />
      </Expand>

      <Exercise num="12.1.E">
        <p>
          Let <M>{String.raw`A = k[w,x,y,z]/(wz - xy)`}</M>. Show that{' '}
          <M>{String.raw`\Spec A`}</M> is not <C id="factorial">factorial</C>. (Exercise 5.4.L shows
          that <M>{String.raw`A`}</M> is not a{' '}
          <C id="unique-factorization-domain">unique factorization domain</C>, but this is not enough
          — why is the localization of <M>{String.raw`A`}</M> at the{' '}
          <C id="prime-ideal">prime</C> <M>{String.raw`(w,x,y,z)`}</M> not factorial? One possibility
          is to do this “directly”, by trying to imitate the solution to Exercise 5.4.L, but this is
          hard. Instead, use the intermediate result that in a unique factorization domain, any
          codimension <M>{String.raw`1`}</M> prime is principal, Lemma 11.1.6, and considering
          Exercise 12.1.D.) As <M>{String.raw`A`}</M> is{' '}
          <C id="integrally-closed">integrally closed</C> if{' '}
          <M>{String.raw`\operatorname{char} k \neq 2`}</M> (Exercise 5.4.I(c)), this yields an
          example of a scheme that is <C id="normal-scheme">normal</C> but not factorial, as promised
          in Exercise 5.4.F. A slight generalization will be given in 22.4.N.
        </p>
      </Exercise>

      <Exercise num="12.1.F" title="less important — “higher-order data”">
        <p>(This exercise is fun, but won’t be used.)</p>
        <p>
          (a) In Exercise 3.7.B, you computed the equations cutting out the (union of the) three
          coordinate axes of <M>{String.raw`\A^3_k`}</M>. (Call this scheme{' '}
          <M>{String.raw`X`}</M>.) Your ideal should have had three generators. Show that the ideal
          cannot be generated by fewer than three elements. (Hint: working modulo{' '}
          <M>{String.raw`\fm = (x,y,z)`}</M> won’t give any useful information, so work modulo a
          higher power of <M>{String.raw`\fm`}</M>.)
        </p>
        <p>
          (b) Show that the coordinate axes in <M>{String.raw`\A^3_k`}</M> are not a{' '}
          <C id="regular-embedding">regular embedding</C> in <M>{String.raw`\A^3_k`}</M>. (This was
          promised at the end of <Ref to="/ch08#s8.4">§8.4</Ref>.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.1.6. Morphisms and tangent spaces.</RunIn> Suppose{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M>, and <M>{String.raw`\pi(p) = q`}</M>. Then if we were
        in the category of differentiable manifolds, we would expect a tangent map, from the tangent
        space of <M>{String.raw`p`}</M> to the tangent space at <M>{String.raw`q`}</M>. Indeed that
        is the case; we have a map of stalks{' '}
        <M>{String.raw`\sO_{Y,q} \to \sO_{X,p}`}</M>, which sends the maximal ideal of the former{' '}
        <M>{String.raw`\fn`}</M> to the maximal ideal of the latter <M>{String.raw`\fm`}</M> (we have
        checked that this is a “local morphism” when we briefly discussed{' '}
        <C id="locally-ringed-space">locally ringed spaces</C>, see{' '}
        <Ref to="/ch06#s6.3">§6.3.1</Ref>). Thus <M>{String.raw`\fn^2`}</M> maps to{' '}
        <M>{String.raw`\fm^2`}</M>, from which we see that{' '}
        <M>{String.raw`\fn/\fn^2`}</M> maps to <M>{String.raw`\fm/\fm^2`}</M>. If{' '}
        <M>{String.raw`(\sO_{X,p},\fm)`}</M> and <M>{String.raw`(\sO_{Y,q},\fn)`}</M> have the same
        residue field <M>{String.raw`\kappa`}</M>, so{' '}
        <M>{String.raw`\fn/\fn^2 \to \fm/\fm^2`}</M> is a linear map of{' '}
        <M>{String.raw`\kappa`}</M>-vector spaces, we have a natural map{' '}
        <M>{String.raw`(\fm/\fm^2)^\vee \to (\fn/\fn^2)^\vee`}</M>. This is the map from the tangent
        space of <M>{String.raw`p`}</M> to the tangent space at <M>{String.raw`q`}</M> that we
        sought. (Aside: note that the cotangent map <em>always</em> exists, without requiring{' '}
        <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> to have the same residue field — a sign
        that cotangent spaces are more natural than tangent spaces in algebraic geometry.)
      </p>

      <Expand kind="widget" title="Step through the induced maps">
        <p>
          The construction is a four-link chain, and only the last link needs a hypothesis. Stepping
          through it is the quickest way to see why the cotangent direction is the “free” one.
        </p>
        <CotangentFunctorialityWidget />
      </Expand>

      <p>
        Here are some exercises to give you practice with the Zariski tangent space. If you have some
        differential geometric background, the first will further convince you that this definition
        correctly captures the idea of (co)tangent space.
      </p>

      <Exercise num="12.1.G" title="important — the Jacobian computes the Zariski cotangent space">
        <p>
          Suppose <M>{String.raw`X`}</M> is a{' '}
          <C id="finite-type">finite type</C> <M>{String.raw`k`}</M>-scheme. Then locally it is of
          the form <M>{String.raw`\Spec k[x_1,\dots,x_n]/(f_1,\dots,f_r)`}</M>. Show that the Zariski
          cotangent space at a <M>{String.raw`k`}</M>-valued point (a closed point with residue field{' '}
          <M>{String.raw`k`}</M>) is given by the cokernel of the Jacobian map{' '}
          <M>{String.raw`k^r \to k^n`}</M> given by the{' '}
          <C id="jacobian-matrix">Jacobian matrix</C>
        </p>
        <EqTag tag="12.1.6.1">{String.raw`J = \begin{pmatrix}
\frac{\partial f_1}{\partial x_1}(p) & \cdots & \frac{\partial f_r}{\partial x_1}(p) \\
\vdots & \ddots & \vdots \\
\frac{\partial f_1}{\partial x_n}(p) & \cdots & \frac{\partial f_r}{\partial x_n}(p)
\end{pmatrix}.`}</EqTag>
        <p>
          (This makes precise our example of a curve in <M>{String.raw`\A^3`}</M> cut out by a couple
          of equations, where we picked off the linear terms, see Example 12.1.2.) You might be
          alarmed: what does <M>{String.raw`\frac{\partial f}{\partial x_1}`}</M> mean? Do you need
          deltas and epsilons? No! Just define derivatives formally, e.g.,
        </p>
        <MD>{String.raw`\frac{\partial}{\partial x_1}(x_1^2 + x_1x_2 + x_2^2) = 2x_1 + x_2.`}</MD>
        <p>
          Hint: Do this first when <M>{String.raw`p`}</M> is the origin, and consider linear terms,
          just as in Example 12.1.2 and Exercise 12.1.B. For the general case, “translate{' '}
          <M>{String.raw`p`}</M> to the origin”.
        </p>
      </Exercise>

      <Expand kind="widget" title="Evaluate the Jacobian at a point you choose">
        <p>
          The matrix <M>{String.raw`(12.1.6.1)`}</M> is a machine: feed it a point, read off the
          corank. Drive it around the curve of Example 12.1.2 and watch the rank.
        </p>
        <JacobianWidget />
      </Expand>

      <Remark num="12.1.7">
        <p>
          This result can be extended to closed points of <M>{String.raw`X`}</M> whose residue field
          is <C id="separable-extension">separable</C> over <M>{String.raw`k`}</M> (and in
          particular, to <em>all</em> closed points if{' '}
          <M>{String.raw`\operatorname{char} k = 0`}</M> or if <M>{String.raw`k`}</M> is finite), see
          Remark 21.3.10. The fact that we wait until Chapter 21 to show this does not mean that it
          needs to be so complicated; a more elementary proof is possible.
        </p>
      </Remark>

      <p>
        <RunIn>12.1.8. Warning.</RunIn> It is more common in mathematics (but not universal) to
        define the Jacobian matrix as the transpose of this. But it will be more convenient for us to
        follow this minority convention.
      </p>

      <Exercise num="12.1.H" title="the corank of the Jacobian is independent of the presentation">
        <p>
          Suppose <M>{String.raw`A`}</M> is a finitely-generated{' '}
          <C id="algebra-over-a-ring"><M>{String.raw`k`}</M>-algebra</C>, generated by{' '}
          <M>{String.raw`x_1`}</M>, ..., <M>{String.raw`x_n`}</M>, with ideal of relations{' '}
          <M>{String.raw`I`}</M> generated by <M>{String.raw`f_1`}</M>, ...,{' '}
          <M>{String.raw`f_r`}</M>. Let <M>{String.raw`p`}</M> be a point of{' '}
          <M>{String.raw`\Spec A`}</M>.
        </p>
        <p>
          (a) Suppose <M>{String.raw`g \in I`}</M>. Show that appending the column of partials of{' '}
          <M>{String.raw`g`}</M> to the Jacobian matrix <M>{String.raw`(12.1.6.1)`}</M> does not
          change the corank at <M>{String.raw`p`}</M>. Hence show that the corank of the Jacobian
          matrix at <M>{String.raw`p`}</M> does not depend on the choice of generators of{' '}
          <M>{String.raw`I`}</M>.
        </p>
        <p>
          (b) Suppose <M>{String.raw`q(x_1,\dots,x_n) \in k[x_1,\dots,x_n]`}</M>. Let{' '}
          <M>{String.raw`h`}</M> be the polynomial{' '}
          <M>{String.raw`y - q(x_1,\dots,x_n) \in k[x_1,\dots,x_n,y]`}</M>. Show that the Jacobian
          matrix of <M>{String.raw`(f_1,\dots,f_r,h)`}</M> with respect to the variables{' '}
          <M>{String.raw`(x_1,\dots,x_n,y)`}</M> has the same corank at <M>{String.raw`p`}</M> as the
          Jacobian matrix of <M>{String.raw`(f_1,\dots,f_r)`}</M> with respect to{' '}
          <M>{String.raw`(x_1,\dots,x_n)`}</M>. Hence show that the corank of the Jacobian matrix at{' '}
          <M>{String.raw`p`}</M> is independent of the choice of generators for{' '}
          <M>{String.raw`A`}</M>.
        </p>
      </Exercise>

      <Exercise num="12.1.I">
        <p>
          Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`k`}</M>-scheme. Describe a natural
          bijection from{' '}
          <M>{String.raw`\operatorname{Mor}_k(\Spec k[\epsilon]/(\epsilon^2), X)`}</M> to the data of
          a point <M>{String.raw`p`}</M> with residue field <M>{String.raw`k`}</M> (necessarily a
          closed point) and a tangent vector at <M>{String.raw`p`}</M>. (This is important, for
          example in <C id="deformation-theory">deformation theory</C>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Dual numbers: a point with one direction attached">
        <p>
          <C id="dual-numbers"><M>{String.raw`\Spec k[\epsilon]/(\epsilon^2)`}</M></C> is the
          smallest scheme that is not a point: topologically it <em>is</em> a point, but its ring of
          functions remembers a first derivative. Mapping it into <M>{String.raw`X`}</M> is exactly
          the same as choosing a point and a tangent vector there.
        </p>
        <DualNumbersWidget />
      </Expand>

      <Exercise num="12.1.J">
        <p>
          Find the dimension of the Zariski tangent space at the point{' '}
          <M>{String.raw`[(2,2i)]`}</M> of <M>{String.raw`\Z[2i] \cong \Z[x]/(x^2+4)`}</M>. Find the
          dimension of the Zariski tangent space at the point <M>{String.raw`[(2,x)]`}</M> of{' '}
          <M>{String.raw`\Z[\sqrt{-2}] \cong \Z[x]/(x^2+2)`}</M>. (If you prefer geometric versions
          of the same examples, replace <M>{String.raw`\Z`}</M> by <M>{String.raw`\C`}</M>, and{' '}
          <M>{String.raw`2`}</M> by <M>{String.raw`y`}</M>: consider{' '}
          <M>{String.raw`\C[x,y]/(x^2+y^2)`}</M> and <M>{String.raw`\C[x,y]/(x^2+y)`}</M>.)
        </p>
      </Exercise>
    </Section>
  )
}
