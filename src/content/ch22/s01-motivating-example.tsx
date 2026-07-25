import { useState } from 'react'
import {
  M, MD, Section, C, Expand, Ref,
  WidgetFrame, Row, Slider, Choice, Toggle, Readout, Stepper,
  Plot, Axes, Curve, Dot, Seg, Note,
} from '@/ui'

/* ----------------------------------------------------------------- widgets -- */

/**
 * The incidence variety Bl_(0,0) A^2 = {(p, [l]) : p in l}, shown as two panels:
 * the plane downstairs, and the (angle, signed distance) strip upstairs.
 * Sliding the point in to the origin along a fixed line shows that the limit
 * upstairs remembers the direction.
 */
function IncidenceWidget() {
  const [deg, setDeg] = useState(35)
  const [t, setT] = useState(1.2)
  const [showFibres, setShowFibres] = useState(true)

  const th = (deg * Math.PI) / 180
  const cx = Math.cos(th), sy = Math.sin(th)
  const px = t * cx, py = t * sy
  const R = 2.2
  const angles = Array.from({ length: 19 }, (_, i) => (i * 10 * Math.PI) / 180)

  const fmt = (v: number) => (Math.abs(v) < 5e-3 ? '0' : v.toFixed(2))

  return (
    <WidgetFrame
      title="The incidence variety (p, [ℓ]) with p ∈ ℓ"
      onReset={() => { setDeg(35); setT(1.2); setShowFibres(true) }}
      caption={
        <>
          Left: the plane <M>{String.raw`\A^2`}</M>, with the line <M>{String.raw`\ell`}</M> through
          the origin and the point <M>{String.raw`p \in \ell`}</M>. Right: the blow-up, drawn as the
          strip of pairs <M>{String.raw`([\ell], p)`}</M>; the horizontal line{' '}
          <M>{String.raw`t = 0`}</M> is the exceptional divisor. Slide{' '}
          <M>{String.raw`t`}</M> to <M>{String.raw`0`}</M>: downstairs the point falls into the
          origin no matter which line you chose, but upstairs it lands at a different place for
          every <M>{String.raw`[\ell]`}</M>. That is the whole idea — the blow-up separates the
          directions through the origin into a <M>{String.raw`\P^1`}</M>.
        </>
      }
    >
      <Row>
        <Slider
          label={<span>direction <M>{String.raw`[\ell]`}</M></span>}
          value={deg} onChange={setDeg} min={0} max={179} step={1}
          format={(v) => `${v}°`}
        />
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="show the fibres" value={showFibres} onChange={setShowFibres} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`p`}</M>} value={`(${fmt(px)}, ${fmt(py)})`} />
        <Readout label={<M>{String.raw`[X, Y]`}</M>} value={`[${fmt(cx)}, ${fmt(sy)}]`} />
        <Readout label={<M>{String.raw`xY - yX`}</M>} value={fmt(px * sy - py * cx)} />
        <Readout label="on the exceptional divisor?" value={Math.abs(t) < 1e-9 ? 'yes' : 'no'} />
      </Row>
      <div className="flex flex-wrap items-start justify-center gap-2">
        <Plot xDomain={[-R, R]} yDomain={[-R, R]} width={260} height={260}>
          <Axes grid xLabel="x" yLabel="y" />
          {showFibres && angles.map((a, i) => (
            <Seg key={i} from={[-R * Math.cos(a), -R * Math.sin(a)]} to={[R * Math.cos(a), R * Math.sin(a)]} stroke="#e7e5e4" width={1} />
          ))}
          <Seg from={[-R * cx, -R * sy]} to={[R * cx, R * sy]} stroke="#7c3aed" width={1.8} />
          <Dot x={0} y={0} r={3} fill="#a8a29e" />
          <Dot x={px} y={py} r={4.5} fill="#0d9488" label="p" />
          <Note x={-R + 0.1} y={R - 0.25}>A²</Note>
        </Plot>
        <Plot xDomain={[0, 180]} yDomain={[-R, R]} width={280} height={260}>
          {showFibres && Array.from({ length: 19 }, (_, i) => i * 10).map((a) => (
            <Seg key={a} from={[a, -R]} to={[a, R]} stroke="#e7e5e4" width={1} />
          ))}
          <Seg from={[0, 0]} to={[180, 0]} stroke="#b45309" width={2} />
          <Seg from={[deg, -R]} to={[deg, R]} stroke="#7c3aed" width={1.8} />
          <Dot x={deg} y={t} r={4.5} fill="#0d9488" label="(p, [ℓ])" labelDx={-30} labelDy={-10} />
          <Note x={4} y={-R + 0.22} fill="#b45309">E = the exceptional divisor</Note>
          <Note x={4} y={R - 0.3}>angle of ℓ →</Note>
        </Plot>
      </div>
    </WidgetFrame>
  )
}

/**
 * As p runs along a curve into the origin, the line through p and the origin
 * has a limit -- and there is one limit per branch.  This is the mechanism by
 * which the blow-up pulls a node apart.
 */
function BranchesWidget() {
  const [curve, setCurve] = useState<'node' | 'cusp' | 'smooth'>('node')
  const [s, setS] = useState(0.35)
  const [branch, setBranch] = useState<'plus' | 'minus'>('plus')

  const sign = branch === 'plus' ? 1 : -1
  // parametrisations, all passing through the origin at s = 0
  const pt = (u: number): [number, number] => {
    if (curve === 'node') {
      // y^2 = x^3 + x^2 : x = u^2 - 1, y = u(u^2 - 1); origin at u = ±1
      const uu = sign * (1 + u)
      return [uu * uu - 1, uu * (uu * uu - 1)]
    }
    if (curve === 'cusp') {
      // y^2 = x^3 : x = u^2, y = u^3
      const uu = sign * u
      return [uu * uu, uu * uu * uu]
    }
    // y = x^2 - x
    const uu = sign * u
    return [uu, uu * uu - uu]
  }

  const [px, py] = pt(s)
  const slope = Math.abs(px) < 1e-9 ? NaN : py / px
  // limiting slopes at the origin
  const limit = curve === 'node' ? sign * 1 : curve === 'cusp' ? 0 : -1

  const R = 2.4
  const fmt = (v: number) => (Number.isFinite(v) ? v.toFixed(3) : '—')

  return (
    <WidgetFrame
      title="Which line through the origin does p remember?"
      onReset={() => { setCurve('node'); setS(0.35); setBranch('plus') }}
      caption={
        <>
          The blow-up records the pair <M>{String.raw`(p, [\ell])`}</M>. So a point{' '}
          <M>{String.raw`p`}</M> of the curve, moving towards the origin, is carried upstairs by
          also remembering the line <M>{String.raw`\ell`}</M> joining it to the origin. For the
          nodal cubic <M>{String.raw`y^2 = x^3 + x^2`}</M> the two branches have{' '}
          <em>different</em> limiting lines (<M>{String.raw`y = \pm x`}</M>), so upstairs they end
          at two different points of the exceptional divisor: the node has been pulled apart. For
          the cusp both “branches” share the limit <M>{String.raw`y = 0`}</M>, and the proper
          transform meets <M>{String.raw`E`}</M> at a single point.
        </>
      }
    >
      <Row>
        <Choice
          value={curve}
          onChange={setCurve}
          options={[
            { value: 'node', label: 'node y² = x³+x²' },
            { value: 'cusp', label: 'cusp y² = x³' },
            { value: 'smooth', label: 'y = x²−x' },
          ]}
        />
        <Choice
          value={branch}
          onChange={setBranch}
          options={[{ value: 'plus', label: 'branch +' }, { value: 'minus', label: 'branch −' }]}
        />
      </Row>
      <Row>
        <Slider label={<span>distance along the branch</span>} value={s} onChange={setS} min={0.02} max={0.5} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="slope of Op" value={fmt(slope)} />
        <Readout label="limiting slope" value={fmt(limit)} />
      </Row>
      <Plot xDomain={[-R, R]} yDomain={[-R, R]} width={420} height={280}>
        <Axes grid xLabel="x" yLabel="y" />
        {curve === 'node' && (
          <>
            <Curve f={(x) => Math.sqrt(Math.max(0, x * x * x + x * x))} stroke="#7c3aed" />
            <Curve f={(x) => -Math.sqrt(Math.max(0, x * x * x + x * x))} stroke="#7c3aed" />
          </>
        )}
        {curve === 'cusp' && (
          <>
            <Curve f={(x) => Math.sqrt(Math.max(0, x * x * x))} stroke="#7c3aed" />
            <Curve f={(x) => -Math.sqrt(Math.max(0, x * x * x))} stroke="#7c3aed" />
          </>
        )}
        {curve === 'smooth' && <Curve f={(x) => x * x - x} stroke="#7c3aed" />}
        {Number.isFinite(slope) && (
          <Seg from={[-R, -R * slope]} to={[R, R * slope]} stroke="#0d9488" width={1.4} dash="4 3" />
        )}
        <Seg from={[-R, -R * limit]} to={[R, R * limit]} stroke="#b45309" width={1.4} />
        <Dot x={0} y={0} r={3.2} fill="#a8a29e" />
        <Dot x={px} y={py} r={4.5} fill="#0d9488" label="p" />
        <Note x={-R + 0.1} y={R - 0.3} fill="#b45309">limiting line</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The equations x_i X_j − x_j X_i = 0, and the affine charts of the blow-up of A^n. */
function HigherDimWidget() {
  const [n, setN] = useState(3)
  const [chart, setChart] = useState(1)

  const c = Math.min(chart, n)
  const eqs: string[] = []
  for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) eqs.push(`x_${i}X_${j} - x_${j}X_${i} = 0`)
  const others = Array.from({ length: n }, (_, k) => k + 1).filter((k) => k !== c)

  return (
    <WidgetFrame
      title="Blowing up the origin of Aⁿ"
      onReset={() => { setN(3); setChart(1) }}
      caption={
        <>
          The <M>{String.raw`\binom{n}{2}`}</M> equations say exactly that the vector{' '}
          <M>{String.raw`(x_1,\dots,x_n)`}</M> is proportional to{' '}
          <M>{String.raw`(X_1,\dots,X_n)`}</M> — i.e. that <M>{String.raw`p`}</M> lies on the line{' '}
          <M>{String.raw`\ell`}</M>. On the chart <M>{String.raw`X_i \ne 0`}</M> one may solve for
          every other <M>{String.raw`x_j`}</M>, and what is left is a copy of{' '}
          <M>{String.raw`\A^n`}</M> — which is the “smooth choice of <M>{String.raw`p \in \ell`}</M>”
          fibred over <M>{String.raw`\P^{n-1}`}</M> in the text.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={5} />
        <Stepper label="chart X_i ≠ 0, i =" value={c} onChange={setChart} min={1} max={n} />
        <Readout label="equations" value={eqs.length} />
        <Readout label={<M>{String.raw`\dim`}</M>} value={n} />
      </Row>
      <MD>{String.raw`${eqs.join(', \\quad ')}`}</MD>
      <p className="text-[13px] text-stone-600">On the chart <M>{String.raw`X_{${c}} \ne 0`}</M>, put{' '}
        <M>{String.raw`u_j = X_j/X_{${c}}`}</M>; the equations become{' '}
        <M>{String.raw`x_j = x_{${c}}\,u_j`}</M> for {others.map((k) => `j = ${k}`).join(', ')}, so the
        chart is <M>{String.raw`\Spec k[x_{${c}}, ${others.map((k) => `u_{${k}}`).join(', ')}] \cong \A^{${n}}`}</M>.
      </p>
    </WidgetFrame>
  )
}

/* ----------------------------------------------------------------- section -- */

export default function Section221() {
  return (
    <Section num="22.1" title="Motivating example: blowing up the origin in the plane">
      <p>
        We will generalize the following notion, which will correspond to “blowing up” the origin
        of <M>{String.raw`\A^2_k`}</M> (Exercise <Ref to="/ch09#n9.3.F">9.3.F</Ref>). Our discussion
        will be informal. Consider the subset of <M>{String.raw`\A^2 \times \P^1`}</M> corresponding
        to the following. We interpret <C id="projective-line"><M>{String.raw`\P^1`}</M></C> as
        parametrizing the lines through the origin. Consider the subvariety
      </p>

      <MD>{String.raw`\operatorname{Bl}_{(0,0)} \A^2 := \left\{ (p \in \A^2, [\ell] \in \P^1)\ :\ p \in \ell) \right\},`}</MD>

      <p>
        which is the data of a point <M>{String.raw`p`}</M> in the plane, and a line{' '}
        <M>{String.raw`\ell`}</M> containing both <M>{String.raw`p`}</M> and the origin.
        Algebraically: let <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> be coordinates on{' '}
        <C id="affine-space"><M>{String.raw`\A^2`}</M></C>, and <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> be projective coordinates on <M>{String.raw`\P^1`}</M>{' '}
        (“corresponding” to <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>); we will consider the
        subset <M>{String.raw`\operatorname{Bl}_{(0,0)} \A^2`}</M> of{' '}
        <M>{String.raw`\A^2 \times \P^1`}</M> corresponding to{' '}
        <M>{String.raw`xY - yX = 0`}</M>. We have the useful diagram
      </p>

      <MD>{String.raw`\begin{array}{ccccc}
\operatorname{Bl}_{(0,0)} \A^2 & \hookrightarrow & \A^2 \times \P^1 & \longrightarrow & \P^1 \\[2pt]
 & \searrow{\scriptstyle\ \beta} & \big\downarrow & & \\[2pt]
 & & \A^2 & &
\end{array}`}</MD>

      <Expand kind="widget" title="Turn the crank: a point, and a line through it and the origin">
        <p>
          The <C id="blow-up">blow-up</C> of the plane at the origin is not an abstract gadget: it is
          the set of pairs <M>{String.raw`(p, [\ell])`}</M> with <M>{String.raw`p \in \ell`}</M>, and
          the map <M>{String.raw`\beta`}</M> simply forgets the line. Everything the construction
          does is visible in this one mechanism.
        </p>
        <IncidenceWidget />
      </Expand>

      <p>
        You can verify that it is smooth over <M>{String.raw`k`}</M> (Definition{' '}
        <Ref to="/ch12#n12.2.6">12.2.6</Ref> or <Ref to="/ch21#n21.3.1">21.3.1</Ref>) directly (you
        can now make the paragraph after Exercise <Ref to="/ch09#n9.3.F">9.3.F</Ref> precise), but
        here is an informal argument, using the projection{' '}
        <M>{String.raw`\operatorname{Bl}_{(0,0)} \A^2 \to \P^1`}</M>. The projective line{' '}
        <M>{String.raw`\P^1`}</M> is <C id="smooth-over-a-field">smooth</C>, and for each point{' '}
        <M>{String.raw`[\ell]`}</M> in <M>{String.raw`\P^1`}</M>, we have a smooth choice of points
        on the line <M>{String.raw`\ell`}</M>. Thus we are verifying smoothness by way of a{' '}
        <C id="fibration">fibration</C> over <M>{String.raw`\P^1`}</M>.
      </p>

      <p>
        We next consider the projection to <M>{String.raw`\A^2`}</M>,{' '}
        <M>{String.raw`\beta \colon \operatorname{Bl}_{(0,0)} \A^2 \to \A^2`}</M>. This is an
        isomorphism away from the origin. Loosely speaking, if <M>{String.raw`p`}</M> is not the
        origin, there is precisely one line containing <M>{String.raw`p`}</M> and the origin. On the
        other hand, if <M>{String.raw`p`}</M> <em>is</em> the origin, then there is a full{' '}
        <M>{String.raw`\P^1`}</M> of lines containing <M>{String.raw`p`}</M> and the origin. Thus the
        preimage of <M>{String.raw`(0,0)`}</M> is a <C id="curve">curve</C>, and hence a{' '}
        <C id="divisor">divisor</C> (an{' '}
        <C id="effective-cartier-divisor">effective Cartier divisor</C>, as the blown-up surface is{' '}
        <C id="regular-scheme">regular</C>). This is called the{' '}
        <C id="exceptional-divisor"><em>exceptional divisor</em></C> of the blow-up.
      </p>

      <p>
        If we have some curve <M>{String.raw`C \subset \A^2`}</M> singular at the origin, it can be
        potentially <strong>partially desingularized</strong>, using the blow-up, by taking the
        closure of <M>{String.raw`C \setminus \{(0,0)\}`}</M> in{' '}
        <M>{String.raw`\operatorname{Bl}_{(0,0)} \A^2`}</M>. (A{' '}
        <strong>desingularization</strong> or a{' '}
        <strong><C id="resolution-of-singularities">resolution of singularities</C></strong> of a
        variety <M>{String.raw`X`}</M> is a proper <C id="birational-morphism">birational</C>{' '}
        morphism <M>{String.raw`\widetilde{X} \to X`}</M> from a regular scheme.) For example,
        consider the curve <M>{String.raw`y^2 = x^3 + x^2`}</M>, which is regular except for a{' '}
        <C id="node">node</C> at the origin. We can take the preimage of the curve minus the origin,
        and take the closure of this locus in the blow-up, and we will obtain a regular curve; the
        two branches of the node downstairs are separated upstairs. (You can check this in Exercise{' '}
        <Ref to="/ch22#n22.4.B">22.4.B</Ref> once we have defined things properly. The result will be
        called the <C id="proper-transform"><em>proper transform</em></C> (or{' '}
        <em>strict transform</em>) of the curve.) We are interested in desingularizations for many
        reasons. Because we understand regular curves quite well, we could hope to understand other
        curves through their desingularizations. This philosophy holds true in higher dimension as
        well.
      </p>

      <Expand kind="widget" title="Watch a node come apart">
        <p>
          Sliding <M>{String.raw`p`}</M> in towards the origin along one branch of the nodal cubic,
          the line joining <M>{String.raw`p`}</M> to the origin swings to a limit. There is one limit
          per branch, and that is the extra coordinate the blow-up carries. Switch to the cusp and
          watch the two limits collide.
        </p>
        <BranchesWidget />
      </Expand>

      <p>
        More generally, we can blow up <M>{String.raw`\A^n`}</M> at the origin (or more informally,
        “blow up the origin”), getting a subvariety of{' '}
        <M>{String.raw`\A^n \times \P^{n-1}`}</M>. Algebraically, If{' '}
        <M>{String.raw`x_1, \ldots, x_n`}</M> are coordinates on <M>{String.raw`\A^n`}</M>, and{' '}
        <M>{String.raw`X_1, \ldots, X_n`}</M> are projective coordinates on{' '}
        <M>{String.raw`\P^{n-1}`}</M>, then the blow-up{' '}
        <M>{String.raw`\operatorname{Bl}_{\vec{0}} \A^n`}</M> is given by the equations{' '}
        <M>{String.raw`x_i X_j - x_j X_i = 0`}</M>. Once again, this is smooth:{' '}
        <M>{String.raw`\P^{n-1}`}</M> is smooth, and for each point{' '}
        <M>{String.raw`[\ell] \in \P^{n-1}`}</M>, we have a smooth choice of{' '}
        <M>{String.raw`p \in \ell`}</M>.
      </p>

      <Expand kind="widget" title="The equations x_i X_j − x_j X_i = 0, chart by chart">
        <HigherDimWidget />
      </Expand>

      <p>
        We can extend this further, by blowing up <M>{String.raw`\A^{n+m}`}</M> along a coordinate{' '}
        <M>{String.raw`m`}</M>-plane <M>{String.raw`\A^m`}</M> by adding <M>{String.raw`m`}</M> more
        variables <M>{String.raw`x_{n+1}, \ldots, x_{n+m}`}</M> to the previous example; we get a
        subset of <M>{String.raw`\A^{n+m} \times \P^{n-1}`}</M>.
      </p>

      <p>
        Because in complex geometry, submanifolds of <C id="manifold">manifolds</C> locally “look
        like” coordinate <M>{String.raw`m`}</M>-planes in <M>{String.raw`n`}</M>-space, you might
        imagine that we could extend this to blowing up a regular subvariety of a regular variety. In
        the course of making this precise, we will accidentally generalize this notion greatly,
        defining the blow-up of any <C id="finite-type-sheaf">finite type</C>{' '}
        <C id="quasicoherent-sheaf">quasicoherent</C> sheaf of{' '}
        <C id="ideal-sheaf">ideals</C> in a scheme. In general, blowing up may not have such an
        intuitive description as in the case of blowing up something regular inside something regular
        — it can do great violence to the scheme — but even then, it is very useful.
      </p>

      <p>
        Our description will depend only on the <C id="closed-subscheme">closed subscheme</C> being
        blown up, and not on coordinates. That remedies a defect was already present in the first
        example, of blowing up the plane at the origin. It is not obvious that if we picked different
        coordinates for the plane (preserving the origin as a closed subscheme) that we wouldn’t have
        two different resulting blow-ups.
      </p>

      <p>
        As is often the case, there are two ways of understanding the notion of blowing up, and each
        is useful in different circumstances. The first is by{' '}
        <C id="universal-property">universal property</C>, which lets you show some things without
        any work. The second is an explicit construction, which lets you get your hands dirty and
        compute things (and implies for example that the blow-up morphism is{' '}
        <C id="projective-morphism">projective</C>).
      </p>

      <p>
        The motivating example here may seem like a very special case, but if you understand the
        blow-up of the origin in <M>{String.raw`n`}</M>-space well enough, you will understand
        blowing up in general.
      </p>
    </Section>
  )
}
