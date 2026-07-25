import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Fig, Proposition, Exercise, Proof, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, NumberLine, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Node / cusp / tacnode, with a deformation parameter that smooths them out. */
function PlaneSingularityWidget() {
  const [kind, setKind] = useState<'node' | 'cusp' | 'tacnode'>('node')
  const [t, setT] = useState(0)
  // y^2 = g(x) + t.   node: x^2 + x^3,  cusp: x^3,  tacnode: x^4
  const g = (x: number) =>
    kind === 'node' ? x * x + x * x * x : kind === 'cusp' ? x * x * x : x ** 4
  const rhs = (x: number) => g(x) + t
  const top = (x: number) => (rhs(x) < 0 ? NaN : Math.sqrt(rhs(x)))
  const bot = (x: number) => (rhs(x) < 0 ? NaN : -Math.sqrt(rhs(x)))
  const eq = kind === 'node' ? 'y² = x² + x³' : kind === 'cusp' ? 'y² = x³' : 'y² = x⁴'
  return (
    <WidgetFrame
      title="Where the gradient vanishes"
      onReset={() => { setKind('node'); setT(0) }}
      caption={
        <>
          For <M>{String.raw`f = y^2 - g(x)`}</M> the singular closed points are where{' '}
          <M>{String.raw`f = \partial f/\partial x = \partial f/\partial y = 0`}</M>
          {' '}(Exercise 12.2.E), i.e. where <M>{String.raw`y = 0`}</M> and{' '}
          <M>{String.raw`g'(x) = g(x) = 0`}</M> — the origin in all three cases. The slider adds a
          constant to the right-hand side; any nonzero value moves{' '}
          <M>{String.raw`g`}</M> and <M>{String.raw`g'`}</M> apart, and the curve becomes regular.
        </>
      }
    >
      <Row>
        <Choice
          value={kind}
          onChange={setKind}
          options={[
            { value: 'node', label: '(a) node' },
            { value: 'cusp', label: '(b) cusp' },
            { value: 'tacnode', label: '(c) tacnode' },
          ]}
        />
        <Slider label={<M>{String.raw`+\,t`}</M>} value={t} onChange={setT} min={-0.4} max={0.4} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="equation" value={t === 0 ? eq : `${eq} + ${t.toFixed(2)}`} />
        <Readout label="singular closed points" value={t === 0 ? 'the origin' : 'none' } />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.6, 1.6]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={top} samples={800} />
        <Curve f={bot} samples={800} />
        {t === 0 && <Dot x={0} y={0} />}
      </Plot>
    </WidgetFrame>
  )
}

/** The Euler relation (deg f)·f = Σ x_i ∂f/∂x_i, tested on a Fermat curve. */
function EulerTestWidget() {
  const [d, setD] = useState(3)
  const [ch, setCh] = useState(0)
  const divides = ch > 0 && d % ch === 0
  return (
    <WidgetFrame
      title="The Euler test on the Fermat curve xᵈ + yᵈ + zᵈ = 0"
      onReset={() => { setD(3); setCh(0) }}
      caption={
        <>
          The partials of <M>{String.raw`f = x^d+y^d+z^d`}</M> are{' '}
          <M>{String.raw`d x^{d-1}`}</M> etc. If{' '}
          <M>{String.raw`\operatorname{char} k \nmid d`}</M> they vanish simultaneously only at{' '}
          <M>{String.raw`x=y=z=0`}</M>, which is not a point of{' '}
          <M>{String.raw`\P^2`}</M>: the curve is regular (Exercise 12.3.E). If the characteristic
          divides <M>{String.raw`d`}</M>, all the partials are identically zero and the Euler test
          says nothing at all — this is exactly the warning attached to Exercise 12.3.C.
        </>
      }
    >
      <Row>
        <Stepper label={<>degree d</>} value={d} onChange={setD} min={1} max={9} />
        <Choice
          value={String(ch) as '0' | '2' | '3' | '5' | '7'}
          onChange={(v) => setCh(Number(v))}
          label="char k"
          options={[
            { value: '0', label: '0' }, { value: '2', label: '2' },
            { value: '3', label: '3' }, { value: '5', label: '5' }, { value: '7', label: '7' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="∂f/∂x" value={divides ? '0 (identically)' : `${d}·x^${d - 1}`} />
        <Readout label="(deg f)·f = Σ xᵢ ∂f/∂xᵢ" value={divides ? '0 = 0, no information' : 'usable'} />
        <Readout label="Euler test" value={divides ? 'inconclusive' : 'detects singular points'} />
      </Row>
    </WidgetFrame>
  )
}

/** Tangent lines to a plane curve, computed by the recipe of §12.3.2. */
function TangentPlaneWidget() {
  const [a, setA] = useState(1)
  // curve y^2 = x^3 ; parametrise x = a^2, y = a^3 so that a = 1 gives (1,1)
  const x0 = a * a, y0 = a * a * a
  const fx = -3 * x0 * x0, fy = 2 * y0
  const degenerate = Math.abs(fx) < 1e-9 && Math.abs(fy) < 1e-9
  const line = (x: number) => (Math.abs(fy) < 1e-9 ? NaN : y0 - (fx * (x - x0)) / fy)
  return (
    <WidgetFrame
      title="The tangent line is the linearised equation"
      onReset={() => setA(1)}
      caption={
        <>
          On <M>{String.raw`y^2 = x^3`}</M> at the point{' '}
          <M>{String.raw`(x_0,y_0)`}</M> the recipe of §12.3.2 gives{' '}
          <M>{String.raw`-3x_0^2(x-x_0) + 2y_0(y-y_0) = 0`}</M>. At{' '}
          <M>{String.raw`(1,1)`}</M> this is <M>{String.raw`-3(x-1)+2(y-1)=0`}</M>, i.e.{' '}
          <M>{String.raw`3x - 2y = 1`}</M> (Exercise 12.3.I). Slide the parameter to the cusp and
          both partials vanish: the recipe produces no equation, which is precisely the Jacobian
          criterion refusing to certify a singular point.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-1.4} max={1.4} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="point" value={`(${x0.toFixed(2)}, ${y0.toFixed(2)})`} />
        <Readout label="∂f/∂x" value={fx.toFixed(2)} />
        <Readout label="∂f/∂y" value={fy.toFixed(2)} />
        <Readout label="tangent line" value={degenerate ? 'undefined (singular)' : `${fx.toFixed(2)}(x − ${x0.toFixed(2)}) + ${fy.toFixed(2)}(y − ${y0.toFixed(2)}) = 0`} />
      </Row>
      <Plot xDomain={[-0.6, 2.4]} yDomain={[-2.2, 2.2]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={(t) => t * t} y={(t) => t * t * t} t0={-1.5} t1={1.5} samples={500} />
        {!degenerate && <Curve f={line} stroke="#0d9488" dash="5 4" />}
        <Dot x={x0} y={y0} />
      </Plot>
    </WidgetFrame>
  )
}

/** Spec Z, Spec Z[i], Spec Z[5i]: which closed points are regular? */
function ArithmeticCurveWidget() {
  const [ring, setRing] = useState<'Z' | 'Zi' | 'Z5i'>('Zi')
  const data = {
    Z: {
      label: 'Spec ℤ',
      pts: [2, 3, 5, 7, 11, 13].map((p, i) => ({ at: 0.08 + i * 0.16, label: `(${p})` })),
      bad: -1,
      note: 'every closed point is regular: (p)/(p²) is one-dimensional over 𝔽ₚ',
    },
    Zi: {
      label: 'Spec ℤ[i]',
      pts: [
        { at: 0.08, label: '(1+i)' }, { at: 0.24, label: '(3)' },
        { at: 0.40, label: '(2+i)' }, { at: 0.56, label: '(2−i)' },
        { at: 0.72, label: '(7)' }, { at: 0.88, label: '(3+2i)' },
      ],
      bad: -1,
      note: 'ℤ[i] is a PID, hence normal, hence regular in codimension 1 — §12.5.10',
    },
    Z5i: {
      label: 'Spec ℤ[5i]',
      pts: [
        { at: 0.08, label: '(2,1+5i)' }, { at: 0.28, label: '(3)' },
        { at: 0.5, label: '(5,5i)' }, { at: 0.72, label: '(7)' },
        { at: 0.9, label: '(11)' },
      ],
      bad: 2,
      note: '[(5,5i)] is the unique singular point (Exercise 12.3.N); away from 5, ℤ[i]₅ ≅ ℤ[5i]₅',
    },
  }[ring]
  return (
    <WidgetFrame
      title="Arithmetic curves and their singular points"
      onReset={() => setRing('Zi')}
      caption={<>{data.note}</>}
    >
      <Row>
        <Choice
          value={ring}
          onChange={setRing}
          options={[
            { value: 'Z', label: 'ℤ' }, { value: 'Zi', label: 'ℤ[i]' }, { value: 'Z5i', label: 'ℤ[5i]' },
          ]}
        />
        <Readout label="dimension" value={1} />
        <Readout label="singular closed points" value={data.bad < 0 ? 'none' : String(data.pts[data.bad].label)} />
      </Row>
      <NumberLine
        label={data.label}
        generic={<>… generic point (0)</>}
        points={data.pts.map((p, i) => ({ ...p, kind: i === data.bad ? ('fuzzy' as const) : ('closed' as const) }))}
      />
    </WidgetFrame>
  )
}

/** The two cases in the proof of Proposition 12.3.6. */
function FiberCasesWidget() {
  const [caseI, setCaseI] = useState(true)
  const d = 2
  return (
    <WidgetFrame
      title="Two kinds of prime in B[x] over n"
      onReset={() => setCaseI(true)}
      caption={
        <>
          The fibre of <M>{String.raw`\Spec B[x] \to \Spec B`}</M> over{' '}
          <M>{String.raw`[\fn]`}</M> is <M>{String.raw`\Spec k[x] = \A^1_k`}</M>. A prime{' '}
          <M>{String.raw`\fp \supset \fn B[x]`}</M> is either the generic point of that line —
          case (i), where <M>{String.raw`\fp`}</M> needs the same{' '}
          <M>{String.raw`d`}</M> generators as <M>{String.raw`\fn`}</M> — or a closed point of it —
          case (ii), where one further generator <M>{String.raw`g(x)`}</M> is needed and the
          codimension goes up by exactly one. In both cases the count of generators matches the
          codimension, which is regularity.
        </>
      }
    >
      <Row>
        <Choice
          value={caseI ? 'i' : 'ii'}
          onChange={(v) => setCaseI(v === 'i')}
          options={[{ value: 'i', label: 'case (i)' }, { value: 'ii', label: 'case (ii)' }]}
        />
        <Readout label="p" value={caseI ? 'nB[x]' : '(f₁,…,f_d, g)'} />
        <Readout label="codim p" value={caseI ? d : d + 1} />
        <Readout label="generators of pA_p" value={caseI ? 'f₁,…,f_d' : 'f₁,…,f_d, g'} />
      </Row>
      <Plot xDomain={[-0.5, 4.5]} yDomain={[-1.2, 1.6]} height={170}>
        <Seg from={[0, 0]} to={[4, 0]} stroke="#7c3aed" width={2.5} />
        <Note x={-0.4} y={1.15}>the fibre 𝔸¹ₖ over [n]</Note>
        {caseI
          ? <Note x={1.1} y={0.35}>p = the whole line (generic point)</Note>
          : <><Dot x={2.4} y={0} /><Note x={1.3} y={0.35}>p = a closed point g(x) = 0</Note></>}
        <Note x={-0.4} y={-0.95}>Spec B[x] → Spec B</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S123() {
  return (
    <Section num="12.3" title="Examples">
      <p>
        We now explore regularity in practice through a series of examples and exercises. Much of
        this discussion is secretly about smoothness rather than regularity. In particular, in order
        to use the Jacobian criterion, we will usually work over an algebraically closed field.
      </p>

      <p><RunIn>12.3.1. Geometric examples.</RunIn></p>

      <Exercise num="12.3.A" title="easy">
        <p>
          Suppose <M>{String.raw`k`}</M> is a field. Show that <M>{String.raw`\A^1_k`}</M> and{' '}
          <M>{String.raw`\A^2_k`}</M> are regular, by directly checking the regularity of all points.
          Show that <M>{String.raw`\P^1_k`}</M> and <M>{String.raw`\P^2_k`}</M> are regular. (The
          generalization to arbitrary dimension is harder, so we leave it to Exercise 12.3.O.)
        </p>
      </Exercise>

      <Exercise num="12.3.B" title="the Euler or Jacobian test for projective hypersurfaces">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M>. Show that the singular{' '}
          <em>closed</em> points of the hypersurface <M>{String.raw`f = 0`}</M> in{' '}
          <M>{String.raw`\P^n_k`}</M> correspond to the locus
        </p>
        <MD>{String.raw`f = \frac{\partial f}{\partial x_0} = \cdots = \frac{\partial f}{\partial x_n} = 0.`}</MD>
        <p>
          If the degree of the hypersurface is not divisible by{' '}
          <M>{String.raw`\operatorname{char} k`}</M> (e.g., if{' '}
          <M>{String.raw`\operatorname{char} k = 0`}</M>), show that it suffices to check{' '}
          <M>{String.raw`\frac{\partial f}{\partial x_0} = \cdots = \frac{\partial f}{\partial x_n} = 0`}</M>.
          Hint: show that{' '}
          <M>{String.raw`(\deg f) f = \sum_i x_i \frac{\partial f}{\partial x_i}`}</M>. (In fact,
          this will give the singular points in general, not just the singular closed points, cf.{' '}
          <Ref to="/ch12#s12.2">§12.2.5</Ref>. We won’t use this, so we won’t prove it.)
        </p>
      </Exercise>

      <Exercise num="12.3.C">
        <p>
          Suppose that <M>{String.raw`k = \overline{k}`}</M> does not have characteristic{' '}
          <M>{String.raw`2`}</M>. Show that <M>{String.raw`y^2z = x^3 - xz^2`}</M> in{' '}
          <M>{String.raw`\P^2_k`}</M> is an irreducible regular curve. (Eisenstein’s Criterion gives
          one way of showing irreducibility. Warning: we didn’t specify{' '}
          <M>{String.raw`\operatorname{char} k \neq 3`}</M>, so be careful when using the Euler
          test.)
        </p>
      </Exercise>

      <Exercise num="12.3.D">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M> has characteristic not{' '}
          <M>{String.raw`2`}</M>. Show that a quadric hypersurface in <M>{String.raw`\P^n`}</M> is
          regular if and only if it is maximal rank. (“Maximal rank” was defined in
          Exercise 5.4.J.)
        </p>
      </Exercise>

      <Exercise num="12.3.E">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M> has characteristic <M>{String.raw`0`}</M>.
          Show that there exists a regular (projective) plane curve of degree{' '}
          <M>{String.raw`d`}</M>. Hint: try a “Fermat curve”{' '}
          <M>{String.raw`x^d + y^d + z^d = 0`}</M>. (Feel free to weaken the hypotheses. Bertini’s
          Theorem 12.4.2 will give another means of showing existence.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Why the Euler test needs char k ∤ deg f">
        <p>
          The Euler relation is the gear that makes the projective Jacobian test work; in the wrong
          characteristic the gear is missing teeth. Turn the characteristic and the degree against
          each other.
        </p>
        <EulerTestWidget />
      </Expand>

      <Exercise num="12.3.F" title="see Figure 12.3">
        <p>
          Find all the singular closed points of the following plane curves. Here we work over{' '}
          <M>{String.raw`k = \overline{k}`}</M> of characteristic <M>{String.raw`0`}</M> to avoid
          distractions.
        </p>
        <p>
          (a) <M>{String.raw`y^2 = x^2 + x^3`}</M>. This is an example of a{' '}
          <em><C id="node">node</C></em>.
        </p>
        <p>
          (b) <M>{String.raw`y^2 = x^3`}</M>. This is called a <em><C id="cusp">cusp</C></em>; we met
          it earlier in Exercise 9.7.F.
        </p>
        <p>
          (c) <M>{String.raw`y^2 = x^4`}</M>. This is called a{' '}
          <em><C id="tacnode">tacnode</C></em>; we met it earlier in Exercise 9.7.G.
        </p>
        <p>(A precise definition of a node etc. will be given in Definition 29.3.1.)</p>
      </Exercise>

      <Exercise num="12.3.G">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M>. Use the Jacobian criterion appropriately to
          show that the <C id="twisted-cubic">twisted cubic</C>{' '}
          <M>{String.raw`\Proj k[w,x,y,z]/(wz - xy,\, wy - x^2,\, xz - y^2)`}</M> is regular. (You can
          do this, without any hypotheses on <M>{String.raw`k`}</M>, using the fact that it is
          isomorphic to <M>{String.raw`\P^1`}</M>. But do this with the explicit equations, for the
          sake of practice. The twisted cubic was defined in Exercise 8.2.A.)
        </p>
      </Exercise>

      <Fig id="12.3" />

      <Expand kind="widget" title="Smooth the three singularities out">
        <p>
          Each of the three curves of Exercise 12.3.F is <M>{String.raw`y^2 = g(x)`}</M> with{' '}
          <M>{String.raw`g`}</M> and <M>{String.raw`g'`}</M> both vanishing at the origin. Perturb{' '}
          <M>{String.raw`g`}</M> by a constant and the double root splits: the singularity is a
          coincidence, not a permanent feature.
        </p>
        <PlaneSingularityWidget />
      </Expand>

      <p>
        <RunIn>12.3.2. Tangent planes and tangent lines.</RunIn>
      </p>
      <p>
        Suppose a scheme <M>{String.raw`X \subset \A^n`}</M> is cut out by equations{' '}
        <M>{String.raw`f_1`}</M>, ..., <M>{String.raw`f_r`}</M>, and <M>{String.raw`X`}</M> is
        regular of dimension <M>{String.raw`d`}</M> at the <M>{String.raw`k`}</M>-valued point{' '}
        <M>{String.raw`a = (a_1,\dots,a_n)`}</M>. Then the{' '}
        <strong>tangent <M>{String.raw`d`}</M>-plane to <M>{String.raw`X`}</M> at{' '}
        <M>{String.raw`p`}</M></strong> (sometimes denoted <M>{String.raw`T_pX`}</M>) is given by the{' '}
        <M>{String.raw`r`}</M> equations
      </p>
      <MD>{String.raw`\left( \frac{\partial f_i}{\partial x_1}(a) \right)(x_1 - a_1) + \cdots + \left( \frac{\partial f_i}{\partial x_n}(a) \right)(x_n - a_n) = 0,`}</MD>
      <p>
        where (as in <M>{String.raw`(12.1.6.1)`}</M>){' '}
        <M>{String.raw`\frac{\partial f_i}{\partial x_1}(a)`}</M> is the evaluation of{' '}
        <M>{String.raw`\frac{\partial f_i}{\partial x_1}`}</M> at{' '}
        <M>{String.raw`a = (a_1,\dots,a_n)`}</M>.
      </p>

      <Exercise num="12.3.H">
        <p>
          Why is this independent of the <em>choice</em> of defining equations{' '}
          <M>{String.raw`f_1`}</M>, ..., <M>{String.raw`f_r`}</M> of <M>{String.raw`X`}</M>?
        </p>
      </Exercise>

      <p>
        The Jacobian criterion (Exercise 12.2.D) ensures that these <M>{String.raw`r`}</M> equations
        indeed cut out a <M>{String.raw`d`}</M>-plane. (If <M>{String.raw`d = 1`}</M>, this is called
        the <strong>tangent line</strong>.) This can be readily shown to be notion of tangent plane
        that we see in multivariable calculus, but note that here this is the{' '}
        <em>definition</em>, and thus don’t have to worry about <M>{String.raw`\delta`}</M>’s and{' '}
        <M>{String.raw`\epsilon`}</M>’s. Instead we will have to just be careful that it behaves the
        way we want it to.
      </p>

      <Exercise num="12.3.I">
        <p>
          Compute the tangent line to the curve of Exercise 12.3.F(b) at{' '}
          <M>{String.raw`(1,1)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Slide the point of tangency">
        <p>
          Drive the point of tangency along the cuspidal cubic. The tangent line is nothing but the
          single row of the Jacobian, read as a linear equation; at the cusp the row is zero and the
          construction has nothing to say.
        </p>
        <TangentPlaneWidget />
      </Expand>

      <Exercise num="12.3.J">
        <p>
          Suppose <M>{String.raw`X \subset \P^n_k`}</M> (<M>{String.raw`k`}</M> as usual a field) is
          cut out by homogeneous equations <M>{String.raw`f_1`}</M>, ...,{' '}
          <M>{String.raw`f_r`}</M>, and <M>{String.raw`p \in X`}</M> is a{' '}
          <M>{String.raw`k`}</M>-valued point that is regular of dimension{' '}
          <M>{String.raw`d`}</M>. Define the (projective) tangent <M>{String.raw`d`}</M>-plane to{' '}
          <M>{String.raw`X`}</M> at <M>{String.raw`p`}</M>. (Definition 8.2.3 gives the definition of
          a <M>{String.raw`d`}</M>-plane in <M>{String.raw`\P^n_k`}</M>, but you shouldn’t need to
          refer there.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.3.3. Side Remark to help you think cleanly.</RunIn> We would want the definition of
        tangent <M>{String.raw`k`}</M>-plane to be natural in the sense that for any automorphism{' '}
        <M>{String.raw`\sigma`}</M> of <M>{String.raw`\A^n_k`}</M> (or, in the case of the previous
        Exercise, <M>{String.raw`\P^n_k`}</M>),{' '}
        <M>{String.raw`\sigma(T_pX) = T_{\sigma(p)}\sigma(X)`}</M>. You could verify this by hand,
        but you can also say this in a cleaner way, by interpreting the equations cutting out the
        tangent space in a coordinate free manner. Informally speaking, we are using the canonical
        identification of <M>{String.raw`n`}</M>-space with the tangent space to{' '}
        <M>{String.raw`n`}</M>-space at <M>{String.raw`p`}</M>, and using the fact that the Jacobian
        “linear transformation” cuts out <M>{String.raw`T_pX`}</M> in{' '}
        <M>{String.raw`T_p\A^n`}</M> in a way independent of choice of coordinates on{' '}
        <M>{String.raw`\A^n`}</M> or defining equations of <M>{String.raw`X`}</M>. Your solution to
        Exercise 12.3.H will help you start to think in this way.
      </p>

      <Exercise num="12.3.K">
        <p>
          Suppose <M>{String.raw`X \subset \P^n_k`}</M> is a degree <M>{String.raw`d`}</M>{' '}
          hypersurface cut out by <M>{String.raw`f = 0`}</M>, and <M>{String.raw`L`}</M> is a line
          not contained in <M>{String.raw`X`}</M>. Exercise 8.2.E (a case of{' '}
          <C id="bezouts-theorem">Bézout’s Theorem</C>) showed that <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`L`}</M> meet at <M>{String.raw`d`}</M> points, counted “with multiplicity”.
          Suppose <M>{String.raw`L`}</M> meets <M>{String.raw`X`}</M> “with multiplicity at least{' '}
          <M>{String.raw`2`}</M>” at a <M>{String.raw`k`}</M>-valued point{' '}
          <M>{String.raw`p \in L \cap X`}</M>, and that <M>{String.raw`p`}</M> is a regular point of{' '}
          <M>{String.raw`X`}</M>. Show that <M>{String.raw`L`}</M> is contained in the tangent plane
          to <M>{String.raw`X`}</M> at <M>{String.raw`p`}</M>. (Do you have a picture of this in your
          mind?)
        </p>
      </Exercise>

      <p><RunIn>12.3.4. Arithmetic examples.</RunIn></p>

      <Exercise num="12.3.L" title="easy">
        <p>Show that <M>{String.raw`\Spec \Z`}</M> is a regular curve.</p>
      </Exercise>

      <Exercise num="12.3.M">
        <p>
          (This tricky exercise is for those who know about the primes of the Gaussian integers{' '}
          <C id="gaussian-integers"><M>{String.raw`\Z[i]`}</M></C>.) There are several ways of
          showing that <M>{String.raw`\Z[i]`}</M> is dimension <M>{String.raw`1`}</M>. (For example:
          (i) it is a <C id="principal-ideal-domain">principal ideal domain</C>; (ii) it is the{' '}
          <C id="normalization">normalization</C> of <M>{String.raw`\Z`}</M> in the field extension{' '}
          <M>{String.raw`\Q(i)/\Q`}</M>; (iii) using Krull’s Principal Ideal Theorem 11.3.3 and the
          fact that <M>{String.raw`\dim \Z[x] = 2`}</M> by Exercise 11.1.H.) Show that{' '}
          <M>{String.raw`\Spec \Z[i]`}</M> is a regular curve. (There are several ways to proceed.
          You could use Exercise 12.1.B. As an example to work through first, consider the prime{' '}
          <M>{String.raw`(2, 1+i)`}</M>, which is cut out by the equations{' '}
          <M>{String.raw`2`}</M> and <M>{String.raw`1 + x`}</M> in{' '}
          <M>{String.raw`\Spec \Z[x]/(x^2+1)`}</M>.) We will later (<Ref to="/ch12#s12.5">§12.5.10</Ref>)
          have a simpler approach once we discuss discrete valuation rings.
        </p>
      </Exercise>

      <Exercise num="12.3.N">
        <p>
          Show that <M>{String.raw`[(5,5i)]`}</M> is the unique singular point of{' '}
          <M>{String.raw`\Spec \Z[5i]`}</M>. (Hint:{' '}
          <M>{String.raw`\Z[i]_5 \cong \Z[5i]_5`}</M>. Use the previous exercise.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Arithmetic curves, point by point">
        <p>
          <M>{String.raw`\Spec \Z`}</M>, <M>{String.raw`\Spec \Z[i]`}</M> and{' '}
          <M>{String.raw`\Spec \Z[5i]`}</M> are all one-dimensional, and the pictures are the same
          kind of picture as for a curve over a field. Only the third has a singular point, and it
          sits over the one prime where the order <M>{String.raw`\Z[5i]`}</M> fails to be the whole
          ring of integers.
        </p>
        <ArithmeticCurveWidget />
      </Expand>

      <p>
        <RunIn>
          12.3.5. Back to geometry: <M>{String.raw`\A^n_k`}</M> is regular.
        </RunIn>
      </p>
      <p>
        The key step to showing that <M>{String.raw`\A^n_k`}</M> is regular (where{' '}
        <M>{String.raw`k`}</M> is a field) is the following.
      </p>

      <Proposition num="12.3.6">
        <p>
          Suppose <M>{String.raw`(B,\fn,k)`}</M> is a regular local ring of dimension{' '}
          <M>{String.raw`d`}</M>. Let <M>{String.raw`\varphi \colon B \to B[x]`}</M>. Suppose{' '}
          <M>{String.raw`\fp`}</M> is a prime ideal of <M>{String.raw`A := B[x]`}</M> such that{' '}
          <M>{String.raw`\fn B[x] \subset \fp`}</M>. Then <M>{String.raw`A_\fp`}</M> is a regular
          local ring.
        </p>
      </Proposition>

      <Proof>
        <p>
          Geometrically: we have a morphism{' '}
          <M>{String.raw`\pi \colon X = \Spec B[x] \to Y = \Spec B`}</M>, and{' '}
          <M>{String.raw`\pi([\fp]) = [\fn]`}</M>. The fiber{' '}
          <M>{String.raw`\pi^{-1}([\fn]) = \Spec(B[x]/\fn B[x]) = \Spec k[x]`}</M>. Thus either (i){' '}
          <M>{String.raw`\overline{[\fp]}`}</M> is the fiber <M>{String.raw`\A^1_k`}</M> above{' '}
          <M>{String.raw`[\fn]`}</M>, or (ii) <M>{String.raw`\overline{[\fp]}`}</M> is a closed point
          of the fiber <M>{String.raw`\A^1_k`}</M>.
        </p>
        <p>
          Before considering these two cases, we make two remarks. As{' '}
          <M>{String.raw`(B,\fn)`}</M> is a regular local ring of dimension{' '}
          <M>{String.raw`d`}</M>, <M>{String.raw`\fn`}</M> is generated by{' '}
          <M>{String.raw`d`}</M> elements of <M>{String.raw`B`}</M>, say{' '}
          <M>{String.raw`f_1`}</M>, ..., <M>{String.raw`f_d`}</M> (as discussed in the proof of
          Theorem 12.2.1), and there is a chain of prime ideals
        </p>
        <EqTag tag="12.3.6.1">{String.raw`0 = \fq_0 \subset \fq_1 \subset \cdots \subset \fq_d = \fn.`}</EqTag>
        <p>
          <em>Case (i): <M>{String.raw`\overline{[\fp]}`}</M> is the fiber{' '}
          <M>{String.raw`\A^1_k`}</M>.</em> In this case, <M>{String.raw`\fp = \fn B[x]`}</M>. Thus
          by Krull’s Height Theorem 11.3.7, the height of <M>{String.raw`\fp = \fn B[x]`}</M> is at
          most <M>{String.raw`d`}</M>, because <M>{String.raw`\fp`}</M> is generated by the{' '}
          <M>{String.raw`d`}</M> elements <M>{String.raw`f_1`}</M>, ...,{' '}
          <M>{String.raw`f_d`}</M>. But <M>{String.raw`\fp`}</M> has codimension at least{' '}
          <M>{String.raw`d`}</M>: given the chain <M>{String.raw`(12.3.6.1)`}</M> ending with{' '}
          <M>{String.raw`\fn`}</M>, we have a corresponding chain of prime ideals of{' '}
          <M>{String.raw`B[x]`}</M> ending with <M>{String.raw`\fn B[x]`}</M>. Hence the codimension
          of <M>{String.raw`\fp`}</M> is precisely <M>{String.raw`d`}</M>, and{' '}
          <M>{String.raw`\fp A_\fp`}</M> is generated by <M>{String.raw`f_1`}</M>, ...,{' '}
          <M>{String.raw`f_d`}</M>, implying that it is a regular local ring.
        </p>
        <p>
          <em>Case (ii): <M>{String.raw`\overline{[\fp]}`}</M> is a closed point of the fiber{' '}
          <M>{String.raw`\A^1_k`}</M>.</em> The closed point <M>{String.raw`\fp`}</M> of{' '}
          <M>{String.raw`k[x]`}</M> corresponds to some monic irreducible polynomial{' '}
          <M>{String.raw`g(x) \in k[x]`}</M>. Arbitrarily lift the coefficients of{' '}
          <M>{String.raw`g`}</M> to <M>{String.raw`B`}</M>; we sloppily denote the resulting
          polynomial in <M>{String.raw`B[x]`}</M> by <M>{String.raw`g(x)`}</M> as well. Then{' '}
          <M>{String.raw`\fp = (f_1,\dots,f_d,g)`}</M>, so by Krull’s Height Theorem 11.3.7, the
          codimension of <M>{String.raw`\fp`}</M> is at most <M>{String.raw`d+1`}</M>. But{' '}
          <M>{String.raw`\fp`}</M> has codimension at least <M>{String.raw`d+1`}</M>: given the chain{' '}
          <M>{String.raw`(12.3.6.1)`}</M> ending with <M>{String.raw`\fn`}</M>, we have a
          corresponding chain in <M>{String.raw`B[x]`}</M> ending with{' '}
          <M>{String.raw`\fn B[x]`}</M>, and we can extend it by appending{' '}
          <M>{String.raw`\fp`}</M>. Hence the height of <M>{String.raw`\fp`}</M> is precisely{' '}
          <M>{String.raw`d+1`}</M>, and <M>{String.raw`\fp A_\fp`}</M> is generated by{' '}
          <M>{String.raw`f_1`}</M>, ..., <M>{String.raw`f_d`}</M>, <M>{String.raw`g`}</M>, implying
          that it is a regular local ring.
        </p>
      </Proof>

      <Expand kind="widget" title="The two cases, drawn">
        <p>
          Adding a variable adds a line to every fibre, and the primes containing{' '}
          <M>{String.raw`\fn B[x]`}</M> are exactly the points of that line. There are only two kinds
          of point on a line — the generic one and the closed ones — and the proof handles them one
          at a time.
        </p>
        <FiberCasesWidget />
      </Expand>

      <Exercise num="12.3.O">
        <p>
          Use Proposition 12.3.6 to show that if <M>{String.raw`X`}</M> is a regular (locally
          Noetherian) scheme, then so is <M>{String.raw`X \times \A^1`}</M>. In particular, show that{' '}
          <M>{String.raw`\A^n_k`}</M> is regular.
        </p>
      </Exercise>
    </Section>
  )
}
