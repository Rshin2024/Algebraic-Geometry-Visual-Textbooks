import { useState, type ReactNode } from 'react'
import {
  M, MD, EqTag, Section, Exercise, Env, Lemma, C, Expand, Ref,
  WidgetFrame, Row, Choice, Readout, Toggle, Diagram,
  Plot, Axes, Dot, Seg, Note,
} from '@/ui'

/* --------------------------------------------------------------- helpers --- */

/**
 * A diagram label with subscripts, built out of SVG `<tspan>`s (MathJax cannot
 * live inside an `<svg><text>`).  `['E', ['X'], 'Y']` renders as `E_X Y`.
 */
function lbl(parts: (string | [string])[]): ReactNode {
  let shift = 0
  return (
    <>
      {parts.map((p, i) => {
        const isSub = Array.isArray(p)
        const want = isSub ? 4 : 0
        const dy = want - shift
        shift = want
        return (
          <tspan key={i} dy={dy} fontSize={isSub ? 10 : undefined}>
            {isSub ? p[0] : p}
          </tspan>
        )
      })}
    </>
  )
}

/* ----------------------------------------------------------------- widgets -- */

/**
 * Observations 22.2.1-22.2.3, all at once: what the blow-up of Y = A^2 along X
 * is, as X ranges over the empty set, a Cartier divisor, the origin, and Y.
 */
function ObservationsWidget() {
  const [which, setWhich] = useState<'empty' | 'cartier' | 'point' | 'all'>('point')

  const data = {
    empty: {
      X: String.raw`X = \varnothing`,
      ideal: String.raw`(1)`,
      cartier: 'yes (vacuously)',
      answer: String.raw`\operatorname{Bl}_X Y = Y`,
      why: 'Observation 22.2.1: the identity already satisfies the universal property.',
    },
    cartier: {
      X: String.raw`X = V(x)`,
      ideal: String.raw`(x)`,
      cartier: 'yes — x is a non-zerodivisor',
      answer: String.raw`\operatorname{Bl}_X Y \cong Y`,
      why: 'Observation 22.2.1 again: there is nothing to do, X is already an effective Cartier divisor.',
    },
    point: {
      X: String.raw`X = V(x,y)`,
      ideal: String.raw`(x,y)`,
      cartier: 'no — codimension 2, not locally principal',
      answer: String.raw`\operatorname{Bl}_X Y = \operatorname{Bl}_{(0,0)}\A^2`,
      why: 'The interesting case: the blow-up replaces the origin by a P¹ of directions.',
    },
    all: {
      X: String.raw`X = Y`,
      ideal: String.raw`(0)`,
      cartier: 'no — 0 is a zerodivisor',
      answer: String.raw`\operatorname{Bl}_X Y = \varnothing`,
      why: 'Observation 22.2.3: we have “blown Y out of existence”.',
    },
  }[which]

  return (
    <WidgetFrame
      title="Blowing up Y = A² along four different X"
      onReset={() => setWhich('point')}
      caption={
        <>
          The universal property does all the work. The only question it ever asks is: is the
          pullback of <M>{String.raw`X`}</M> an effective Cartier divisor? If it already is, nothing
          happens; if it is everything, nothing survives; and in between sits the case the whole
          chapter is about.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'empty', label: 'X = ∅' },
            { value: 'cartier', label: 'X = V(x)' },
            { value: 'point', label: 'X = origin' },
            { value: 'all', label: 'X = Y' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="ideal" value={<M>{data.ideal}</M>} />
        <Readout label="effective Cartier already?" value={data.cartier} />
      </Row>
      <MD>{data.answer}</MD>
      <p className="text-[13px] text-stone-600">{data.why}</p>
      <Plot xDomain={[-2, 2]} yDomain={[-2, 2]} width={280} height={200}>
        <Axes grid />
        {which === 'cartier' && <Seg from={[0, -2]} to={[0, 2]} stroke="#7c3aed" width={3} />}
        {which === 'point' && <Dot x={0} y={0} r={5} fill="#7c3aed" />}
        {which === 'all' && (
          <>
            <Seg from={[-2, -2]} to={[2, 2]} stroke="#7c3aed" width={2} />
            <Seg from={[-2, 2]} to={[2, -2]} stroke="#7c3aed" width={2} />
            <Note x={-1.9} y={1.6}>all of Y</Note>
          </>
        )}
        {which === 'empty' && <Note x={-1.9} y={1.6}>nothing marked</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Testing the universal property by hand: candidate maps W -> Y = A^2, and
 * whether the pullback of the origin is an effective Cartier divisor on W.
 */
function UniversalPropertyWidget() {
  const [which, setWhich] = useState<'id' | 'line' | 'cusp' | 'chart' | 'pt'>('line')
  const [showLift, setShowLift] = useState(true)

  const data = {
    id: {
      W: String.raw`W = \A^2`, map: String.raw`(u,v)\mapsto (u,v)`,
      pullback: String.raw`V(u,v)`, cartier: false,
      lift: '—', note: 'The origin is not locally principal on A², so this diagram is not a candidate.',
    },
    line: {
      W: String.raw`W = \A^1`, map: String.raw`t \mapsto (t, 0)`,
      pullback: String.raw`V(t)`, cartier: true,
      lift: String.raw`t \mapsto \bigl((t,0), [1,0]\bigr)`,
      note: 'A line through the origin lifts, remembering its own direction.',
    },
    cusp: {
      W: String.raw`W = \A^1`, map: String.raw`t \mapsto (t^2, t^3)`,
      pullback: String.raw`V(t^2, t^3) = V(t^2)`, cartier: true,
      lift: String.raw`t \mapsto \bigl((t^2,t^3), [1, t]\bigr)`,
      note: 'The parametrized cusp lifts too: [x, y] = [t², t³] = [1, t], which extends over t = 0.',
    },
    chart: {
      W: String.raw`W = \A^2`, map: String.raw`(u,v)\mapsto (u, uv)`,
      pullback: String.raw`V(u, uv) = V(u)`, cartier: true,
      lift: String.raw`(u,v) \mapsto \bigl((u,uv), [1, v]\bigr)`,
      note: 'This is one of the two charts of the blow-up itself — and the lift is the identity.',
    },
    pt: {
      W: String.raw`W = \Spec k`, map: String.raw`\ast \mapsto (0,0)`,
      pullback: String.raw`W`, cartier: false,
      lift: '—', note: 'The pullback is all of W, cut out by 0, which is a zerodivisor.',
    },
  }[which]

  return (
    <WidgetFrame
      title="Does this diagram factor through the blow-up?"
      onReset={() => { setWhich('line'); setShowLift(true) }}
      caption={
        <>
          Take <M>{String.raw`Y = \A^2`}</M> and <M>{String.raw`X`}</M> the origin. A candidate{' '}
          <M>{String.raw`W \to Y`}</M> qualifies exactly when the scheme-theoretic pullback of{' '}
          <M>{String.raw`X`}</M> is an effective Cartier divisor on <M>{String.raw`W`}</M>. When it
          does, the factoring map <M>{String.raw`W \to \operatorname{Bl}_X Y`}</M> is forced: it must
          record, for each point of <M>{String.raw`W`}</M>, the direction its image approaches the
          origin from.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'id', label: 'A² = A²' },
            { value: 'line', label: 'a line' },
            { value: 'cusp', label: 'a cusp' },
            { value: 'chart', label: 'a blow-up chart' },
            { value: 'pt', label: 'a point' },
          ]}
        />
        <Toggle label="show the factoring map" value={showLift} onChange={setShowLift} />
      </Row>
      <Row>
        <Readout label="source" value={<M>{data.W}</M>} />
        <Readout label="pullback of X" value={<M>{data.pullback}</M>} />
        <Readout label="effective Cartier?" value={data.cartier ? 'yes' : 'no'} />
      </Row>
      <MD>{data.map}</MD>
      {showLift && data.cartier && <MD>{data.lift}</MD>}
      <p className="text-[13px] text-stone-600">{data.note}</p>
    </WidgetFrame>
  )
}

/** §22.2.4: Spec A/I -> Spec A "shaves off any fuzz supported in V(t)". */
function ShavingWidget() {
  const [which, setWhich] = useState<'cross' | 'embedded' | 'fat'>('cross')

  const data = {
    cross: {
      A: String.raw`A = k[x,y]/(xy)`, t: 'x',
      I: String.raw`I = (y)`, quotient: String.raw`A/I = k[x]`,
      note: 'The y-axis is entirely supported in V(x), so the whole of it is shaved off; what is left is the closure of D(x), the x-axis.',
    },
    embedded: {
      A: String.raw`A = k[x,y]/(xy, y^2)`, t: 'x',
      I: String.raw`I = (y)`, quotient: String.raw`A/I = k[x]`,
      note: 'Here Spec A is the x-axis with an embedded point at the origin. That embedded (associated) point lies in V(x), so it is removed.',
    },
    fat: {
      A: String.raw`A = k[x,y]/(y^2)`, t: 'x',
      I: String.raw`I = (0)`, quotient: String.raw`A/I = A`,
      note: 'The nilpotent thickening is spread along the whole x-axis, not supported in V(x). Nothing is killed by a power of x, so nothing is shaved: the blow-up is an isomorphism.',
    },
  }[which]

  return (
    <WidgetFrame
      title="Shaving off any fuzz supported in V(t)"
      onReset={() => setWhich('cross')}
      caption={
        <>
          <M>{String.raw`I = \ker(A \to A_t)`}</M> collects exactly the functions that a power of{' '}
          <M>{String.raw`t`}</M> annihilates — the functions that live only on the part of{' '}
          <M>{String.raw`\Spec A`}</M> hidden inside <M>{String.raw`V(t)`}</M>. Passing to{' '}
          <M>{String.raw`A/I`}</M> throws that part away, leaving the scheme-theoretic closure of{' '}
          <M>{String.raw`D(t)`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'cross', label: 'two axes' },
            { value: 'embedded', label: 'embedded point' },
            { value: 'fat', label: 'a fat line' },
          ]}
        />
        <Readout label="t" value={data.t} />
      </Row>
      <div className="grid gap-1">
        <MD>{data.A}</MD>
        <MD>{`${data.I}, \\qquad ${data.quotient}`}</MD>
      </div>
      <Plot xDomain={[-2, 2]} yDomain={[-1.4, 1.4]} width={320} height={160}>
        <Seg from={[-2, 0]} to={[2, 0]} stroke="#1c1917" width={2} />
        {which === 'cross' && <Seg from={[0, -1.3]} to={[0, 1.3]} stroke="#e11d48" width={2} dash="5 4" />}
        {which === 'embedded' && <Dot x={0} y={0} r={7} fill="#e11d4855" />}
        {which === 'fat' && (
          <>
            <Seg from={[-2, 0.12]} to={[2, 0.12]} stroke="#e11d4855" width={5} />
            <Seg from={[-2, -0.12]} to={[2, -0.12]} stroke="#e11d4855" width={5} />
          </>
        )}
        <Note x={-1.95} y={1.0}>Spec A; dashed/shaded = what is shaved</Note>
        <Note x={1.8} y={0.18} anchor="end">D(t)</Note>
      </Plot>
      <p className="text-[13px] text-stone-600">{data.note}</p>
    </WidgetFrame>
  )
}

/**
 * The Blow-up Closure Lemma in the smallest possible case: the total transform
 * of a plane curve factors as (proper transform) + (multiplicity)·E.
 */
function ClosureLemmaWidget() {
  const [which, setWhich] = useState<'line' | 'parab' | 'node' | 'cusp' | 'tacnode'>('node')

  const data = {
    line: {
      f: String.raw`y - x`, total: String.raw`xt - x = x(t-1)`,
      mult: 1, proper: String.raw`t - 1`, meets: 'one point, t = 1',
    },
    parab: {
      f: String.raw`y - x^2`, total: String.raw`xt - x^2 = x(t-x)`,
      mult: 1, proper: String.raw`t - x`, meets: 'one point, t = 0',
    },
    node: {
      f: String.raw`y^2 - x^3 - x^2`, total: String.raw`x^2t^2 - x^3 - x^2 = x^2(t^2 - x - 1)`,
      mult: 2, proper: String.raw`t^2 - x - 1`, meets: 'two points, t = ±1',
    },
    cusp: {
      f: String.raw`y^2 - x^3`, total: String.raw`x^2t^2 - x^3 = x^2(t^2 - x)`,
      mult: 2, proper: String.raw`t^2 - x`, meets: 'one point, t = 0 (tangentially)',
    },
    tacnode: {
      f: String.raw`y^2 - x^4`, total: String.raw`x^2t^2 - x^4 = x^2(t^2 - x^2)`,
      mult: 2, proper: String.raw`t^2 - x^2`, meets: 'two points, t = ±x still crossing',
    },
  }[which]

  return (
    <WidgetFrame
      title="Total transform = proper transform + m·E"
      onReset={() => setWhich('node')}
      caption={
        <>
          Work in the chart <M>{String.raw`y = xt`}</M> of{' '}
          <M>{String.raw`\operatorname{Bl}_{(0,0)}\A^2`}</M>, where the exceptional divisor is cut
          out by <M>{String.raw`x`}</M>. Substituting into the equation of{' '}
          <M>{String.raw`C`}</M> gives the total transform; it always factors as a power of{' '}
          <M>{String.raw`x`}</M> times something not divisible by <M>{String.raw`x`}</M>, and that
          something is the proper transform — which the Blow-up Closure Lemma identifies with{' '}
          <M>{String.raw`\operatorname{Bl}_{C \cap (0,0)} C`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'line', label: 'y = x' },
            { value: 'parab', label: 'y = x²' },
            { value: 'node', label: 'node' },
            { value: 'cusp', label: 'cusp' },
            { value: 'tacnode', label: 'tacnode' },
          ]}
        />
      </Row>
      <div className="grid gap-1">
        <MD>{String.raw`C : ${data.f} = 0`}</MD>
        <MD>{String.raw`\beta^{-1}C : ${data.total} = 0`}</MD>
        <MD>{String.raw`\widetilde{C} : ${data.proper} = 0`}</MD>
      </div>
      <Row>
        <Readout label="multiplicity of E" value={data.mult} />
        <Readout label="C̃ meets E in" value={data.meets} />
      </Row>
    </WidgetFrame>
  )
}

/* ----------------------------------------------------------------- section -- */

export default function Section222() {
  return (
    <Section num="22.2" title="Blowing up, by universal property">
      <p>
        We now define the blow-up by a universal property. The disadvantage of starting here is that
        this definition won’t obviously be the same as (or even related to) the examples of{' '}
        <Ref to="/ch22#s22.1">§22.1</Ref>.
      </p>

      <p>
        Suppose <M>{String.raw`X \into Y`}</M> is a closed subscheme corresponding to a finite type
        quasicoherent sheaf of ideals. (If <M>{String.raw`Y`}</M> is{' '}
        <C id="locally-noetherian">locally Noetherian</C>, the “finite type” hypothesis is automatic,
        so Noetherian readers can ignore it.)
      </p>

      <p>
        The blow-up of <M>{String.raw`X \into Y`}</M> is a{' '}
        <C id="cartesian-diagram">Cartesian diagram</C>
      </p>

      <EqTag tag="22.2.0.1">{String.raw`\begin{array}{ccc}
E_X Y & \hookrightarrow & \operatorname{Bl}_X Y \\[2pt]
\big\downarrow & & \big\downarrow{\scriptstyle\ \beta} \\[2pt]
X & \hookrightarrow & Y
\end{array}`}</EqTag>

      <p>
        such that <M>{String.raw`E_X Y`}</M> (the scheme-theoretic pullback of{' '}
        <M>{String.raw`X`}</M> by <M>{String.raw`\beta`}</M>) is an effective Cartier divisor
        (defined in <Ref to="/ch08#s8.4">§8.4.1</Ref>) on{' '}
        <M>{String.raw`\operatorname{Bl}_X Y`}</M>, such that any other such Cartesian diagram
      </p>

      <EqTag tag="22.2.0.2">{String.raw`\begin{array}{ccc}
D & \hookrightarrow & W \\[2pt]
\big\downarrow & & \big\downarrow \\[2pt]
X & \hookrightarrow & Y,
\end{array}`}</EqTag>

      <p>
        where <M>{String.raw`D`}</M> is an effective Cartier divisor on <M>{String.raw`W`}</M>,
        factors uniquely through it:
      </p>

      <MD>{String.raw`\begin{array}{ccc}
D & \hookrightarrow & W \\[2pt]
\big\downarrow & & \big\downarrow \\[2pt]
E_X Y & \hookrightarrow & \operatorname{Bl}_X Y \\[2pt]
\big\downarrow & & \big\downarrow \\[2pt]
X & \hookrightarrow & Y.
\end{array}`}</MD>

      <p>
        We call <M>{String.raw`\operatorname{Bl}_X Y`}</M> the <strong>blow-up</strong> (of{' '}
        <M>{String.raw`Y`}</M> along <M>{String.raw`X`}</M>, or of <M>{String.raw`Y`}</M> with{' '}
        <strong>center</strong> <M>{String.raw`X`}</M>). (Other somewhat archaic terms for this are{' '}
        <em>monoidal transformation</em>, <em>σ-process</em>, and{' '}
        <em>quadratic transformation</em>, and <em>dilation</em>.) We call{' '}
        <M>{String.raw`E_X Y`}</M> the <strong>exceptional divisor</strong> of the blow-up. (
        <M>{String.raw`\operatorname{Bl}`}</M> and <M>{String.raw`\beta`}</M> stand for “blow-up”,
        and <M>{String.raw`E`}</M> stands for “exceptional”.)
      </p>

      <Expand kind="widget" title="Test the universal property on five candidate diagrams">
        <p>
          The definition is a machine with one lever: <em>is the pullback of{' '}
          <M>{String.raw`X`}</M> an effective Cartier divisor?</em> Pull the lever on a few
          candidates and watch which ones the blow-up is obliged to accept, and what the forced
          factoring map does.
        </p>
        <UniversalPropertyWidget />
      </Expand>

      <p>
        By a typical universal property argument, if the blow-up exists, it is unique up to unique
        isomorphism. (We can even recast this more explicitly in the language of{' '}
        <C id="yoneda-lemma">Yoneda’s Lemma</C>: consider the category of diagrams of the form{' '}
        (22.2.0.2), where morphisms are diagrams of the form
      </p>

      <Diagram
        nodes={[
          { id: 'D', at: [0, 0], label: 'D' },
          { id: 'W', at: [1, 0], label: 'W' },
          { id: 'Dp', at: [2, 1], label: 'D′' },
          { id: 'Wp', at: [3, 1], label: 'W′' },
          { id: 'X', at: [1.2, 2], label: 'X' },
          { id: 'Y', at: [2.2, 2], label: 'Y.' },
        ]}
        arrows={[
          { from: 'D', to: 'W' },
          { from: 'Dp', to: 'Wp' },
          { from: 'X', to: 'Y' },
          { from: 'D', to: 'Dp' },
          { from: 'W', to: 'Wp' },
          { from: 'D', to: 'X' },
          { from: 'W', to: 'Y' },
          { from: 'Dp', to: 'X' },
          { from: 'Wp', to: 'Y' },
        ]}
      />

      <p>Then the blow-up is a <C id="final-object">final object</C> in this category, if one exists.)</p>

      <p>
        If <M>{String.raw`Z \into Y`}</M> is any closed subscheme of <M>{String.raw`Y`}</M>, then the
        (scheme-theoretic) pullback <M>{String.raw`\beta^{-1}Z`}</M> is called the{' '}
        <strong>total transform</strong> of <M>{String.raw`Z`}</M>. We will soon see that{' '}
        <M>{String.raw`\beta`}</M> is an isomorphism away from <M>{String.raw`X`}</M> (Observation{' '}
        <Ref to="/ch22#n22.2.2">22.2.2</Ref>).{' '}
        <M>{String.raw`\overline{\beta^{-1}(Z - X)}`}</M> is called the{' '}
        <strong>proper transform</strong> or <strong>strict transform</strong> of{' '}
        <M>{String.raw`Z`}</M>. (We will use the first terminology. We will also define it in a more
        general situation.) We will soon see (in the Blow-up Closure Lemma{' '}
        <Ref to="/ch22#n22.2.6">22.2.6</Ref>) that the proper transform is naturally isomorphic to{' '}
        <M>{String.raw`\operatorname{Bl}_{Z \cap X} Z`}</M>, where{' '}
        <M>{String.raw`Z \cap X`}</M> is the{' '}
        <C id="scheme-theoretic-intersection">scheme-theoretic intersection</C>.
      </p>

      <p>
        We will soon show that the blow-up always exists, and describe it explicitly. We first make a
        series of observations, <em>assuming that the blow up exists</em>.
      </p>

      <Env kind="observation" num="22.2.1">
        <p>
          If <M>{String.raw`X`}</M> is the empty set, then{' '}
          <M>{String.raw`\operatorname{Bl}_X Y = Y`}</M>. More generally, if{' '}
          <M>{String.raw`X`}</M> is an effective Cartier divisor, then the blow-up is an
          isomorphism. (Reason: <M>{String.raw`\id_Y \colon Y \to Y`}</M> satisfies the universal
          property.)
        </p>
      </Env>

      <Exercise num="22.2.A">
        <p>
          If <M>{String.raw`U`}</M> is an open subset of <M>{String.raw`Y`}</M>, then{' '}
          <M>{String.raw`\operatorname{Bl}_{U \cap X} U \cong \beta^{-1}(U)`}</M>, where{' '}
          <M>{String.raw`\beta \colon \operatorname{Bl}_X Y \to Y`}</M> is the blow-up.
        </p>
      </Exercise>

      <p>Thus “we can compute the blow-up locally.”</p>

      <Exercise num="22.2.B">
        <p>
          Show that if <M>{String.raw`Y_\alpha`}</M> is an <C id="open-cover">open cover</C> of{' '}
          <M>{String.raw`Y`}</M> (as <M>{String.raw`\alpha`}</M> runs over some index set), and the
          blow-up of <M>{String.raw`Y_\alpha`}</M> along <M>{String.raw`X \cap Y_\alpha`}</M> exists,
          then the blow-up of <M>{String.raw`Y`}</M> along <M>{String.raw`X`}</M> exists.
        </p>
      </Exercise>

      <Env kind="observation" num="22.2.2">
        <p>
          Combining Observation <Ref to="/ch22#n22.2.1">22.2.1</Ref> and Exercise{' '}
          <Ref to="/ch22#n22.2.A">22.2.A</Ref>, we see that the blow-up is an isomorphism away from the
          locus you are blowing up:
        </p>
        <MD>{String.raw`\beta|_{\operatorname{Bl}_X Y - E_X Y} \colon \operatorname{Bl}_X Y - E_X Y \to Y - X`}</MD>
        <p>is an isomorphism.</p>
      </Env>

      <Env kind="observation" num="22.2.3">
        <p>
          If <M>{String.raw`X = Y`}</M>, then the blow-up is the empty set: the only map{' '}
          <M>{String.raw`W \to Y`}</M> such that the pullback of <M>{String.raw`X`}</M> is an
          effective Cartier divisor is <M>{String.raw`\varnothing \into Y`}</M>. In this case we have
          “blown <M>{String.raw`Y`}</M> out of existence”!
        </p>
      </Env>

      <Expand kind="widget" title="Four centers, four answers">
        <ObservationsWidget />
      </Expand>

      <Exercise num="22.2.C" title="blow-up preserves irreducibility and reducedness">
        <p>
          Show that if <M>{String.raw`Y`}</M> is <C id="irreducible">irreducible</C>, and{' '}
          <M>{String.raw`X`}</M> doesn’t contain the <C id="generic-point">generic point</C> of{' '}
          <M>{String.raw`Y`}</M>, then <M>{String.raw`\operatorname{Bl}_X Y`}</M> is irreducible.
          Show that if <M>{String.raw`Y`}</M> is <C id="reduced-scheme">reduced</C>, then{' '}
          <M>{String.raw`\operatorname{Bl}_X Y`}</M> is reduced.
        </p>
      </Exercise>

      <p id="n22.2.4" className="scroll-mt-24">
        <strong>22.2.4. Existence in a first nontrivial case: blowing up a locally principal
        closed subscheme.</strong>
      </p>

      <p>
        We next see why <M>{String.raw`\operatorname{Bl}_X Y`}</M> exists if{' '}
        <M>{String.raw`X \into Y`}</M> is{' '}
        <C id="locally-principal-closed-subscheme">locally cut out by one equation</C>. As the
        question is local on <M>{String.raw`Y`}</M> (Exercise <Ref to="/ch22#n22.2.B">22.2.B</Ref>), we
        reduce to the affine case{' '}
        <M>{String.raw`\Spec A/(t) \into \Spec A`}</M>. (A good example to think through is{' '}
        <M>{String.raw`A = k[x,y]/(xy)`}</M> and <M>{String.raw`t = x`}</M>.) Let
      </p>

      <MD>{String.raw`I = \ker(A \to A_t) = \{a \in A \ :\ t^n a = 0 \text{ for some } n > 0\},`}</MD>

      <p>
        and let <M>{String.raw`\varphi \colon A \to A/I`}</M> be the projection.
      </p>

      <Exercise num="22.2.D">
        <p>
          Show that <M>{String.raw`\varphi(t)`}</M> is not a <C id="zerodivisor">zerodivisor</C> in{' '}
          <M>{String.raw`A/I`}</M>.
        </p>
      </Exercise>

      <Exercise num="22.2.E">
        <p>
          Show that <M>{String.raw`\beta \colon \Spec A/I \to \Spec A`}</M> is the blow up of{' '}
          <M>{String.raw`\Spec A`}</M> along <M>{String.raw`\Spec A/t`}</M>. In other words, show
          that
        </p>
        <MD>{String.raw`\begin{array}{ccc}
\Spec A/(t, I) & \longrightarrow & \Spec A/I \\[2pt]
\big\downarrow & & \big\downarrow{\scriptstyle\ \beta} \\[2pt]
\Spec A/t & \longrightarrow & \Spec A
\end{array}`}</MD>
        <p>
          is a “blow up diagram” (22.2.0.1). Hint: In checking the universal property reduce to the
          case where <M>{String.raw`W`}</M> (in (22.2.0.2)) is affine. Then solve the resulting
          problem about rings. Depending on how you proceed, you might find Exercise{' '}
          <Ref to="/ch10#n10.2.G">10.2.G</Ref>, about the uniqueness of extension of maps over
          effective Cartier divisors, helpful.
        </p>
      </Exercise>

      <Exercise num="22.2.F">
        <p>
          Show that <M>{String.raw`\Spec A/I`}</M> is the{' '}
          <C id="scheme-theoretic-closure">scheme-theoretic closure</C> of{' '}
          <M>{String.raw`D(t)`}</M> in <M>{String.raw`\Spec A`}</M>.
        </p>
      </Exercise>

      <p>
        Thus you might geometrically interpret{' '}
        <M>{String.raw`\Spec A/I \to \Spec A`}</M> as “shaving off any fuzz supported in{' '}
        <M>{String.raw`V(t)`}</M>”. In the Noetherian case, this can be interpreted as removing
        those <C id="associated-point">associated points</C> lying in <M>{String.raw`V(t)`}</M>. This
        is intended to be vague, and you should think about how to make it precise only if you want
        to.
      </p>

      <Expand kind="widget" title="Shave off the fuzz yourself">
        <p>
          This is the one case where the blow-up can be written down by pure algebra, and it is worth
          seeing the mechanism run. <M>{String.raw`I = \ker(A \to A_t)`}</M> is a filter: it keeps
          precisely the functions that some power of <M>{String.raw`t`}</M> kills.
        </p>
        <ShavingWidget />
      </Expand>

      <p id="n22.2.5" className="scroll-mt-24">
        <strong>22.2.5. The Blow-up Closure Lemma.</strong>
      </p>

      <p>Suppose we have a <C id="fibered-product">fibered diagram</C></p>

      <MD>{String.raw`\begin{array}{ccc}
W & \overset{\text{cl. emb.}}{\hookrightarrow} & Z \\[2pt]
\big\downarrow & & \big\downarrow \\[2pt]
X & \overset{\text{cl. emb.}}{\hookrightarrow} & Y
\end{array}`}</MD>

      <p>
        where the bottom closed embedding corresponds to a finite type ideal sheaf (and hence the
        upper closed embedding does too). The first time you read this, it may be helpful to consider
        only the special case where <M>{String.raw`Z \to Y`}</M> is a closed embedding.
      </p>

      <p>
        Then take the fibered product of this square by the blow-up{' '}
        <M>{String.raw`\beta \colon \operatorname{Bl}_X Y \to Y`}</M>, to obtain the Cartesian
        diagram
      </p>

      <MD>{String.raw`\begin{array}{ccc}
W \times_Y E_X Y & \hookrightarrow & Z \times_Y \operatorname{Bl}_X Y \\[2pt]
\big\downarrow & & \big\downarrow \\[2pt]
E_X Y & \overset{\text{Cartier}}{\hookrightarrow} & \operatorname{Bl}_X Y.
\end{array}`}</MD>

      <p>
        (Why is the top row the base change of the bottom as claimed?) The bottom closed embedding is
        locally cut out by one equation, and thus the same is true of the top closed embedding as
        well. However, the local equation on{' '}
        <M>{String.raw`Z \times_Y \operatorname{Bl}_X Y`}</M> need not be a non-zerodivisor, and thus
        the top closed embedding is not necessarily an effective Cartier divisor.
      </p>

      <p>Let <M>{String.raw`\overline{Z}`}</M> be the scheme-theoretic closure of</p>

      <MD>{String.raw`(Z \times_Y \operatorname{Bl}_X Y) \setminus (W \times_Y \operatorname{Bl}_X Y)`}</MD>

      <p>
        in <M>{String.raw`Z \times_Y \operatorname{Bl}_X Y`}</M>. (As{' '}
        <M>{String.raw`W \times_Y \operatorname{Bl}_X Y`}</M> is locally principal, we are in
        precisely the situation of <Ref to="/ch22#n22.2.4">§22.2.4</Ref>, so the scheme-theoretic closure
        is not mysterious.) Note that in the special case where <M>{String.raw`Z \to Y`}</M> is a
        closed embedding, <M>{String.raw`\overline{Z}`}</M> is the proper transform, as defined in{' '}
        <Ref to="/ch22#s22.2">§22.2</Ref>. For this reason, it is reasonable to call{' '}
        <M>{String.raw`\overline{Z}`}</M> the <em>proper transform of <M>{String.raw`Z`}</M></em>{' '}
        even if <M>{String.raw`Z`}</M> <em>isn’t</em> a closed embedding. Similarly, it is reasonable
        to call <M>{String.raw`Z \times_Y \operatorname{Bl}_X Y`}</M> the{' '}
        <em>total transform of <M>{String.raw`Z`}</M></em> even if <M>{String.raw`Z`}</M> isn’t a
        closed embedding.
      </p>

      <p>
        Define <M>{String.raw`E_{\overline{Z}} \into \overline{Z}`}</M> as the pullback of{' '}
        <M>{String.raw`E_X Y`}</M> to <M>{String.raw`\overline{Z}`}</M>, i.e., by the fibered diagram
      </p>

      <MD>{String.raw`\begin{array}{ccccl}
E_{\overline{Z}} & \overset{\text{cl. emb.}}{\hookrightarrow} & \overline{Z} & \quad & \text{proper transform} \\[2pt]
{\scriptstyle \text{cl. emb.}}\big\downarrow & & \big\downarrow{\scriptstyle \text{cl. emb.}} & & \\[2pt]
W \times_Y E_X Y & \overset{\text{loc. prin.}}{\hookrightarrow} & Z \times_Y \operatorname{Bl}_X Y & & \text{total transform} \\[2pt]
\big\downarrow & & \big\downarrow & & \\[2pt]
E_X Y & \overset{\text{Cartier}}{\hookrightarrow} & \operatorname{Bl}_X Y. & &
\end{array}`}</MD>

      <p>
        Note that <M>{String.raw`E_{\overline{Z}}`}</M> is an effective Cartier divisor on{' '}
        <M>{String.raw`\overline{Z}`}</M>. (It is locally cut out by one equation, pulled back from a
        local equation of <M>{String.raw`E_X Y`}</M> on{' '}
        <M>{String.raw`\operatorname{Bl}_X Y`}</M>. Can you see why this is locally not a
        zerodivisor?) It can be helpful to note that the top square of the diagram above is a blow-up
        square, by Exercises <Ref to="/ch22#n22.2.E">22.2.E</Ref> and{' '}
        <Ref to="/ch22#n22.2.F">22.2.F</Ref> (and the fact that blow-ups can be computed affine-locally).
      </p>

      <Lemma num="22.2.6" title="Blow-up Closure Lemma">
        <p>
          <em>
            <M>{String.raw`(\operatorname{Bl}_W Z, E_W Z)`}</M> is canonically isomorphic to{' '}
            <M>{String.raw`(\overline{Z}, E_{\overline{Z}})`}</M>. More precisely: if the blow-up{' '}
            <M>{String.raw`\operatorname{Bl}_X Y`}</M> exists, then{' '}
            <M>{String.raw`(\overline{Z}, E_{\overline{Z}})`}</M> is the blow-up of{' '}
            <M>{String.raw`Z`}</M> along <M>{String.raw`W`}</M>.
          </em>
        </p>
      </Lemma>

      <p>
        This will be very useful. We make a few initial comments. The first three apply to the
        special case where <M>{String.raw`Z \to Y`}</M> is a closed embedding, and the fourth comment
        basically tells us we shouldn’t have concentrated on this special case.
      </p>

      <p>
        (1) First, note that if <M>{String.raw`Z \to Y`}</M> is a closed embedding, then the Blow-Up
        Closure Lemma states that the proper transform (as defined in{' '}
        <Ref to="/ch22#s22.2">§22.2</Ref>) is the blow-up of <M>{String.raw`Z`}</M> along the
        scheme-theoretic intersection <M>{String.raw`W = X \cap Z`}</M>.
      </p>

      <p>
        (2) In particular, the Blow-Up Closure Lemma lets you actually compute blow-ups, and we will
        do lots of examples soon. For example, suppose <M>{String.raw`C`}</M> is a plane curve,
        singular at a point <M>{String.raw`p`}</M>, and we want to blow up <M>{String.raw`C`}</M> at{' '}
        <M>{String.raw`p`}</M>. Then we could instead blow up the plane at <M>{String.raw`p`}</M>{' '}
        (which we have already described how to do, even if we haven’t yet proved that it satisfies
        the universal property of blowing up), and then take the scheme-theoretic closure of{' '}
        <M>{String.raw`C \setminus \{p\}`}</M> in the blow-up.
      </p>

      <Expand kind="widget" title="Blow up a plane curve without ever leaving the plane">
        <p>
          Comment (2) is the practical face of the lemma: to blow up a curve at a singular point, you
          never have to work on the curve. Blow up the ambient plane — which you can do in
          coordinates — and take the closure. The exceptional divisor of the plane appears in the
          total transform with a multiplicity, and dividing it out leaves the answer.
        </p>
        <ClosureLemmaWidget />
      </Expand>

      <p>
        (3) More generally, if <M>{String.raw`W`}</M> is some nasty subscheme of{' '}
        <M>{String.raw`Z`}</M> that we wanted to blow-up, and <M>{String.raw`Z`}</M> were a finite
        type <M>{String.raw`k`}</M>-scheme, then the same trick would work. We could work locally
        (Exercise <Ref to="/ch22#n22.2.A">22.2.A</Ref>), so we may assume that <M>{String.raw`Z`}</M> is
        affine. If <M>{String.raw`W`}</M> is cut out by <M>{String.raw`r`}</M> equations{' '}
        <M>{String.raw`f_1, \ldots, f_r \in \Gamma(Z, \sO_Z)`}</M>, then complete the{' '}
        <M>{String.raw`f`}</M>’s to a generating set{' '}
        <M>{String.raw`f_1, \ldots, f_n`}</M> of <M>{String.raw`\Gamma(Z, \sO_Z)`}</M>. This gives a
        closed embedding <M>{String.raw`Y \into \A^n`}</M> such that <M>{String.raw`W`}</M> is the
        scheme-theoretic intersection of <M>{String.raw`Y`}</M> with a coordinate linear space{' '}
        <M>{String.raw`\A^{n-r}`}</M>.
      </p>

      <p id="n22.2.7" className="scroll-mt-24">
        <strong>22.2.7.</strong> (4) Most generally still, this reduces the existence of the blow-up
        to a specific special case. (If you prefer to work over a fixed field{' '}
        <M>{String.raw`k`}</M>, feel free to replace <M>{String.raw`\Z`}</M> by{' '}
        <M>{String.raw`k`}</M> in this discussion.) Suppose that for each <M>{String.raw`n`}</M>,{' '}
        <M>{String.raw`\operatorname{Bl}_{(x_1,\ldots,x_n)} \Spec \Z[x_1, \ldots, x_n]`}</M> exists.
        Then I claim that the blow-up always exists. Here’s why. We may assume that{' '}
        <M>{String.raw`Y`}</M> is affine, say <M>{String.raw`\Spec B`}</M>, and{' '}
        <M>{String.raw`X = \Spec B/(f_1, \ldots, f_n)`}</M>. Then we have a morphism{' '}
        <M>{String.raw`Y \to \A^n_{\Z}`}</M> given by <M>{String.raw`x_i \mapsto f_i`}</M>, such that{' '}
        <M>{String.raw`X`}</M> is the scheme-theoretic pullback of the origin. Hence by the blow-up
        closure lemma, <M>{String.raw`\operatorname{Bl}_X Y`}</M> exists.
      </p>

      <Exercise num="22.2.G" star={1} title="tricky exercise">
        <p>
          Prove the Blow-up Closure Lemma <Ref to="/ch22#n22.2.6">22.2.6</Ref>. Hint: obviously, construct
          maps in both directions, using the universal property. Constructing the following diagram
          may or may not help.
        </p>
        <Diagram
          cell={[112, 66]}
          nodes={[
            { id: 'EZbar', at: [1.6, 0], label: lbl(['E', ['Z̄']]) },
            { id: 'Zbar', at: [4.6, 0], label: 'Z̄' },
            { id: 'EWZ', at: [0, 1], label: lbl(['E', ['W'], ' Z']) },
            { id: 'BlWZ', at: [1.7, 1], label: lbl(['Bl', ['W'], ' Z']) },
            { id: 'ZxE', at: [2.6, 2], label: lbl(['Z ×', ['Y'], ' E', ['X'], 'Y']) },
            { id: 'ZxBl', at: [5.4, 2], label: lbl(['Z ×', ['Y'], ' Bl', ['X'], 'Y']) },
            { id: 'W', at: [0.8, 3], label: 'W' },
            { id: 'Z', at: [2.6, 3], label: 'Z' },
            { id: 'EXY', at: [3.5, 4], label: lbl(['E', ['X'], ' Y']) },
            { id: 'BlXY', at: [6.3, 4], label: lbl(['Bl', ['X'], ' Y']) },
            { id: 'X', at: [1.7, 5], label: 'X' },
            { id: 'Y', at: [3.5, 5], label: 'Y' },
          ]}
          arrows={[
            { from: 'EZbar', to: 'Zbar', label: 'eff. Cartier' },
            { from: 'EWZ', to: 'BlWZ', label: 'eff. Cartier' },
            { from: 'ZxE', to: 'ZxBl', label: 'loc. prin.' },
            { from: 'W', to: 'Z' },
            { from: 'EXY', to: 'BlXY', label: 'eff. Cartier' },
            { from: 'X', to: 'Y' },
            { from: 'EZbar', to: 'EWZ' },
            { from: 'Zbar', to: 'BlWZ' },
            { from: 'EZbar', to: 'ZxE' },
            { from: 'Zbar', to: 'ZxBl' },
            { from: 'EWZ', to: 'ZxE' },
            { from: 'BlWZ', to: 'ZxBl' },
            { from: 'EWZ', to: 'W' },
            { from: 'BlWZ', to: 'Z' },
            { from: 'ZxE', to: 'W' },
            { from: 'ZxBl', to: 'Z' },
            { from: 'ZxE', to: 'EXY' },
            { from: 'ZxBl', to: 'BlXY' },
            { from: 'EXY', to: 'X' },
            { from: 'BlXY', to: 'Y' },
            { from: 'W', to: 'X' },
            { from: 'Z', to: 'Y' },
          ]}
        />
        <p>
          Hooked arrows indicate closed embeddings; and when morphisms are furthermore locally
          principal or even effective Cartier, they are so indicated. Exercise{' '}
          <Ref to="/ch10#n10.2.G">10.2.G</Ref>, on the uniqueness of extension of maps over effective
          Cartier divisors, may or may not help as well. Note that if <M>{String.raw`Z \to Y`}</M> is
          actually a closed embedding, then so is{' '}
          <M>{String.raw`Z \times_Y \operatorname{Bl}_X Y \to \operatorname{Bl}_X Y`}</M> and hence
          also <M>{String.raw`\overline{Z} \to \operatorname{Bl}_X Y`}</M>.
        </p>
      </Exercise>
    </Section>
  )
}
