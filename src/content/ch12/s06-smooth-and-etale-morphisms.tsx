import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Definition, Theorem, Exercise, Proof, RunIn, Ref, Stars,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** "Locally on the source, a product": the differential-geometric picture. */
function FibrationWidget() {
  const [n, setN] = useState(1)
  const [showLocal, setShowLocal] = useState(true)
  return (
    <WidgetFrame
      title="Smooth of relative dimension n = locally a product"
      onReset={() => { setN(1); setShowLocal(true) }}
      caption={
        <>
          In differential geometry, <M>{String.raw`\pi \colon X \to Y`}</M> is smooth of relative
          dimension <M>{String.raw`n`}</M> if locally on <M>{String.raw`X`}</M> it looks like{' '}
          <M>{String.raw`Y' \times \R^n \to Y'`}</M>. Relative dimension{' '}
          <M>{String.raw`0`}</M> is then “local isomorphism”. Exercise 12.6.F shows that copying this
          too naively into algebraic geometry gives the wrong notion.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={2} />
        <Toggle label="show the local product chart" value={showLocal} onChange={setShowLocal} />
        <Readout label="fibre" value={n === 0 ? 'a point' : n === 1 ? 'a line' : 'a plane'} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.6, 2.4]} height={220}>
        <Seg from={[-2.6, -1]} to={[2.6, -1]} stroke="#44403c" width={2} />
        <Note x={2.1} y={-1.45}>Y</Note>
        {showLocal && <Seg from={[-1.2, -1.25]} to={[1.2, -1.25]} stroke="#0d9488" width={5} />}
        {[-2, -1, 0, 1, 2].map((x) =>
          n === 0 ? (
            <Dot key={x} x={x} y={1} r={3.5} />
          ) : (
            <Seg key={x} from={[x, 0.3]} to={[x, 1.9]} stroke="#7c3aed" width={n === 2 ? 6 : 2} />
          ),
        )}
        <Seg from={[-2.6, 1]} to={[2.6, 1]} stroke="#d6d3d1" width={1.2} />
        <Note x={2.1} y={2.05}>X</Note>
        {[-2, -1, 0, 1, 2].map((x) => (
          <Seg key={`a${x}`} from={[x, 0.2]} to={[x, -0.8]} arrow stroke="#a8a29e" width={1} />
        ))}
      </Plot>
    </WidgetFrame>
  )
}

/** The squaring map k[t] → k[u, 1/u] is étale but nowhere an isomorphism. */
function SquaringCoverWidget() {
  const [u, setU] = useState(1.2)
  const t = u * u
  return (
    <WidgetFrame
      title="t ↦ u² is étale, but never an isomorphism on an open set"
      onReset={() => setU(1.2)}
      caption={
        <>
          <M>{String.raw`X = \Spec k[u,1/u] \to Y = \Spec k[t]`}</M>, <M>{String.raw`t \mapsto u^2`}</M>.
          The Jacobian is <M>{String.raw`2u`}</M>, invertible on <M>{String.raw`X`}</M> when{' '}
          <M>{String.raw`\operatorname{char} k \neq 2`}</M>, so the map is étale. But every nonempty
          open <M>{String.raw`U \subset X`}</M> is the complement of finitely many points, so it
          still contains both <M>{String.raw`u`}</M> and <M>{String.raw`-u`}</M> for all but finitely
          many <M>{String.raw`u`}</M>: the map is two-to-one on <M>{String.raw`U`}</M> and cannot be
          an isomorphism (Exercise 12.6.F).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`u`}</M>} value={u} onChange={setU} min={0.2} max={1.8} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="t = u²" value={t.toFixed(2)} />
        <Readout label="Jacobian 2u" value={(2 * u).toFixed(2)} />
        <Readout label="preimages of t" value={`±${u.toFixed(2)}`} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-0.4, 3.6]} height={230}>
        <Axes grid xLabel="u" yLabel="t" />
        <Curve f={(x) => x * x} />
        <Dot x={u} y={t} />
        <Dot x={-u} y={t} />
        <Seg from={[-2, t]} to={[2, t]} stroke="#0d9488" dash="4 3" width={1.2} />
      </Plot>
    </WidgetFrame>
  )
}

/** The determinant condition (12.6.2.1): r equations in n + r variables. */
function SmoothChartWidget() {
  const [n, setN] = useState(2)
  const [r, setR] = useState(2)
  const [invertible, setInvertible] = useState(true)
  return (
    <WidgetFrame
      title="Counting variables and equations"
      onReset={() => { setN(2); setR(2); setInvertible(true) }}
      caption={
        <>
          Definition 12.6.2 asks for <M>{String.raw`n+r`}</M> variables and{' '}
          <M>{String.raw`r`}</M> equations, with the <M>{String.raw`r \times r`}</M> Jacobian in the{' '}
          <em>first</em> <M>{String.raw`r`}</M> variables nowhere vanishing. Those{' '}
          <M>{String.raw`r`}</M> variables are then determined (implicitly) by the remaining{' '}
          <M>{String.raw`n`}</M>, which are the fibre directions.
        </>
      }
    >
      <Row>
        <Stepper label={<>relative dimension n</>} value={n} onChange={setN} min={0} max={4} />
        <Stepper label={<>equations r</>} value={r} onChange={setR} min={0} max={4} />
        <Toggle label="det (∂fⱼ/∂xᵢ)ᵢ,ⱼ≤r is invertible on W" value={invertible} onChange={setInvertible} />
      </Row>
      <Row>
        <Readout label="variables" value={n + r} />
        <Readout label="free directions" value={n} />
        <Readout label="verdict" value={invertible ? (n === 0 ? 'étale' : `smooth of relative dimension ${n}`) : 'definition not satisfied here'} />
      </Row>
      <div className="mt-1 flex flex-wrap gap-1">
        {Array.from({ length: r }, (_, i) => (
          <span key={`c${i}`} className="rounded bg-violet-600 px-2 py-0.5 font-mono text-[11px] text-white">x{i + 1}</span>
        ))}
        {Array.from({ length: n }, (_, i) => (
          <span key={`f${i}`} className="rounded bg-teal-100 px-2 py-0.5 font-mono text-[11px] text-teal-900">x{r + i + 1}</span>
        ))}
        <span className="px-2 py-0.5 text-[11px] text-stone-500">
          purple = cut out by the r equations, teal = free
        </span>
      </div>
    </WidgetFrame>
  )
}

/** Every smooth morphism is locally an étale cover of affine space (12.6.E). */
function EtaleFactorWidget() {
  const [n, setN] = useState(1)
  return (
    <WidgetFrame
      title="U → 𝔸ⁿ_Y → Y"
      onReset={() => setN(1)}
      caption={
        <>
          Exercise 12.6.E: near any point, a smooth morphism of relative dimension{' '}
          <M>{String.raw`n`}</M> factors as an étale map to{' '}
          <M>{String.raw`\A^n_Y`}</M> followed by the projection. This is exactly the outline of the
          argument for Theorem 12.2.10(b) sketched in §12.2.10: regularity travels along étale maps,
          and <M>{String.raw`\A^n_k`}</M> is regular.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={3} />
        <Readout label="α" value="étale" />
        <Readout label="β" value={`the projection 𝔸^${n}_Y → Y`} />
      </Row>
      <Diagram
        nodes={[
          { id: 'U', at: [0, 0], label: 'U' },
          { id: 'A', at: [1, 0], label: `𝔸^${n}_Y` },
          { id: 'Y', at: [2, 0], label: 'Y' },
        ]}
        arrows={[
          { from: 'U', to: 'A', label: 'α' },
          { from: 'A', to: 'Y', label: 'β' },
        ]}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S126() {
  return (
    <Section num="12.6" title="Smooth (and étale) morphisms (first definition)">
      <p>
        In <Ref to="/ch12#s12.2">§12.2.5</Ref>, we defined smoothness over a field. It is an
        imperfect definition (see <Ref to="/ch12#s12.2">§12.2.7</Ref>), and we will improve it when
        we know more (in <Ref to="/ch21#s21.3">§21.3.1</Ref>).
      </p>
      <p>
        We know enough to define <em>smooth morphisms</em> (and, as a special case,{' '}
        <em>étale morphisms</em>) in general. Our definition will be imperfect in a number of ways.
        For example, it will look a little surprising. As another sign, it will not be obvious that
        it actually generalizes smoothness over a field. As a third sign, like Definition 12.2.6,
        because it is of the form “there exist open covers satisfying some property”, it is poorly
        designed to be used to show that some morphism is <em>not</em> smooth. But it has a major
        advantage that we can give the definition right now, and the basic properties of smooth
        morphisms will be straightforward to show.
      </p>

      <p>
        <RunIn>12.6.1. Differential geometric motivation.</RunIn> The notion of a smooth morphism is
        motivated by the following idea from differential geometry. For the purposes of this
        discussion, we say a map <M>{String.raw`\pi \colon X \to Y`}</M> of real manifolds (or real
        analytic spaces, or any variant thereof) is <em>smooth of relative dimension{' '}
        <M>{String.raw`n`}</M></em> if locally (on <M>{String.raw`X`}</M>) it looks like{' '}
        <M>{String.raw`Y' \times \R^n \to Y'`}</M>. Translation: it is “locally on the source a
        smooth fibration”. (If you have not heard the word fibration before, don’t worry. Informally
        speaking, a <em><C id="fibration">fibration</C></em> in some “category of geometric objects”
        is a map <M>{String.raw`\pi \colon X \to Y`}</M> that locally on the source is a product{' '}
        <M>{String.raw`V \times W \to V`}</M>; in some sort of category of real manifolds, a
        fibration is a “locally on the source a smooth fibration” if the <M>{String.raw`W`}</M> in
        the local description can be taken to be <M>{String.raw`\R^a`}</M> for some{' '}
        <M>{String.raw`a`}</M>.)
      </p>
      <p>
        In particular, “smooth of relative dimension <M>{String.raw`0`}</M>” is the same as the
        important notion of “local isomorphism” (“isomorphism locally on the source” — not quite the
        same as “<C id="covering-space">covering space</C>”). Carrying this idea too naively into
        algebraic geometry leads to the “wrong” definition (see Exercise 12.6.F). An explanation of
        how this differential geometric intuition leads to a good definition of smoothness will be
        given in <Ref to="/ch25#s25.1">§25.1</Ref>, when we will be ready to <em>give</em> a good
        definition of smoothness. For now we will settle for a <em>satisfactory</em> (and correct)
        definition.
      </p>

      <Expand kind="widget" title="What “locally on the source, a product” means">
        <p>
          The differential-geometric picture is a bundle of parallel fibres over the target. Turning
          the relative dimension down to <M>{String.raw`0`}</M> gives the case that will become
          étaleness — and the case where algebraic geometry parts company with the naive intuition.
        </p>
        <FibrationWidget />
      </Expand>

      <Definition num="12.6.2">
        <p>
          A morphism <M>{String.raw`\pi \colon X \to Y`}</M> is{' '}
          <strong><C id="smooth-morphism">smooth of relative dimension</C>{' '}
          <M>{String.raw`n`}</M></strong> if there exist open covers{' '}
          <M>{String.raw`\{U_i\}`}</M> of <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`\{V_i\}`}</M> of <M>{String.raw`Y`}</M>, with{' '}
          <M>{String.raw`\pi(U_i) \subset V_i`}</M>, such that for every <M>{String.raw`i`}</M> we
          have a commutative diagram
        </p>
        <MD>{String.raw`\begin{array}{ccc}
U_i & \stackrel{\sim}{\longrightarrow} & W \\
\downarrow{\scriptstyle \pi|_{U_i}} & & \downarrow{\scriptstyle \rho|_W} \\
V_i & \stackrel{\sim}{\longrightarrow} & \Spec B
\end{array}`}</MD>
        <p>
          where there is a morphism{' '}
          <M>{String.raw`\rho \colon \Spec B[x_1,\dots,x_{n+r}]/(f_1,\dots,f_r) \to \Spec B`}</M>{' '}
          (induced by the obvious map of rings in the opposite direction), and{' '}
          <M>{String.raw`W`}</M> is an open subscheme of{' '}
          <M>{String.raw`\Spec B[x_1,\dots,x_{n+r}]/(f_1,\dots,f_r)`}</M>, such that the determinant
          of the Jacobian matrix of the <M>{String.raw`f_i`}</M>’s with respect to the{' '}
          <em>first <M>{String.raw`r`}</M></em> <M>{String.raw`x_i`}</M>’s,
        </p>
        <EqTag tag="12.6.2.1">{String.raw`\det \left( \frac{\partial f_j}{\partial x_i} \right)_{i,j \leq r},`}</EqTag>
        <p>
          is an invertible (= nowhere zero) function on <M>{String.raw`W`}</M>.
        </p>
        <p>
          <strong><C id="etale-morphism">Étale</C></strong> means{' '}
          <em>smooth of relative dimension <M>{String.raw`0`}</M></em>.
        </p>
      </Definition>

      <Expand kind="widget" title="Read the definition as a bookkeeping rule">
        <p>
          Strip the definition of scenery and it says: take <M>{String.raw`n+r`}</M> coordinates over{' '}
          <M>{String.raw`\Spec B`}</M>, impose <M>{String.raw`r`}</M> equations, and demand that the
          equations be solvable for <M>{String.raw`r`}</M> of the coordinates — that is what the
          invertible determinant buys you. The remaining <M>{String.raw`n`}</M> coordinates are the
          fibre.
        </p>
        <SmoothChartWidget />
      </Expand>

      <p>
        <RunIn>12.6.3. Quick observations.</RunIn> From the definition, smooth morphisms are locally
        of finite presentation (hence locally of finite type). Also,{' '}
        <M>{String.raw`\A^n_B \to \Spec B`}</M> is immediately seen to be smooth of relative
        dimension <M>{String.raw`n`}</M>. From the definition, the locus on <M>{String.raw`X`}</M>{' '}
        where <M>{String.raw`\pi`}</M> is smooth of relative dimension <M>{String.raw`n`}</M> is
        open. In particular, the locus where <M>{String.raw`\pi`}</M> is étale is open.
      </p>
      <p>
        As easy examples, <C id="open-embedding">open embeddings</C> are étale, and the projection{' '}
        <M>{String.raw`\A^n \times Y \to Y`}</M> is smooth of relative dimension{' '}
        <M>{String.raw`n`}</M>. You may already have some sense of what makes this definition
        imperfect. For example, how do you know a morphism is smooth if it isn’t given to you in a
        form where the “right” variables <M>{String.raw`x_i`}</M> and “right” equations are clear?
      </p>

      <Exercise num="12.6.A" title="motivating exercise, for those with differential-geometric background">
        <p>
          Show how Definition 12.6.2 gives the definition in differential geometry, as described in{' '}
          <Ref to="/ch12#s12.6">§12.6.1</Ref>. (Your argument will use the{' '}
          <C id="implicit-function-theorem">implicit function theorem</C>, which “doesn’t work” in
          algebraic geometry, see Exercise 12.6.F.)
        </p>
      </Exercise>

      <Exercise num="12.6.B">
        <p>
          Show that the notion of smoothness of relative dimension <M>{String.raw`n`}</M> is local on
          both the source and target.
        </p>
      </Exercise>

      <p>
        We can thus make sense of the phrase “<M>{String.raw`\pi \colon X \to Y`}</M> is smooth of
        relative dimension <M>{String.raw`n`}</M> at <M>{String.raw`p \in X`}</M>”: it means that
        there is an open neighborhood <M>{String.raw`U`}</M> of <M>{String.raw`p`}</M> such that{' '}
        <M>{String.raw`\pi|_U`}</M> is smooth of relative dimension <M>{String.raw`n`}</M>.
      </p>
      <p>
        The phrase <strong>smooth morphism</strong> (without reference to relative dimension{' '}
        <M>{String.raw`n`}</M>) often informally means “smooth morphism of some relative dimension{' '}
        <M>{String.raw`n`}</M>”, but sometimes can mean “smooth of some relative dimension in the
        neighborhood of every point”.
      </p>

      <Exercise num="12.6.C" title="easy">
        <p>
          Show that the notion of smoothness of relative dimension <M>{String.raw`n`}</M> is
          preserved by base change.
        </p>
      </Exercise>

      <Exercise num="12.6.D">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`m`}</M> and <M>{String.raw`\rho \colon Y \to Z`}</M> is smooth of relative
          dimension <M>{String.raw`n`}</M>. Show that{' '}
          <M>{String.raw`\rho \circ \pi`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`m+n`}</M>. (In particular, the composition of étale morphisms is étale.
          Furthermore, this implies that smooth morphisms are closed under product, by
          Exercise 9.4.F.)
        </p>
      </Exercise>

      <p>
        Exercises 12.6.B–12.6.D imply that smooth morphisms (and étale morphisms) form a
        “reasonable” class in the sense of <Ref to="/ch07#s7.1">§7.1.1</Ref>.
      </p>

      <Exercise num="12.6.E">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`n`}</M>. Show that locally on <M>{String.raw`X`}</M>,{' '}
          <M>{String.raw`\pi`}</M> can be described as an étale cover of{' '}
          <M>{String.raw`\A^n_Y`}</M>. More precisely, show that for every{' '}
          <M>{String.raw`p \in X`}</M>, there is an open neighborhood <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`p`}</M>, such that <M>{String.raw`\pi|_U`}</M> can be factored into
        </p>
        <MD>{String.raw`U \stackrel{\alpha}{\longrightarrow} \A^n_Y \stackrel{\beta}{\longrightarrow} Y`}</MD>
        <p>
          where <M>{String.raw`\alpha`}</M> is étale and <M>{String.raw`\beta`}</M> is the obvious
          projection.
        </p>
      </Exercise>

      <Expand kind="widget" title="Every smooth map is an étale cover of affine space">
        <p>
          This factorisation is the reason smoothness inherits everything good from{' '}
          <M>{String.raw`\A^n`}</M>: whatever survives an étale map, and holds on affine space,
          holds for every smooth scheme.
        </p>
        <EtaleFactorWidget />
      </Expand>

      <Exercise num="12.6.F">
        <p>
          Suppose <M>{String.raw`k`}</M> is a field of characteristic not <M>{String.raw`2`}</M>. Let{' '}
          <M>{String.raw`Y = \Spec k[t]`}</M>, and <M>{String.raw`X = \Spec k[u,1/u]`}</M>. Show that
          the morphism <M>{String.raw`\pi \colon X \to Y`}</M> induced by{' '}
          <M>{String.raw`t \mapsto u^2`}</M> is étale. (Sketch <M>{String.raw`\pi`}</M>!) Show that
          there is no nonempty open subset <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M> on which{' '}
          <M>{String.raw`\pi`}</M> is an isomorphism. (This shows that étale cannot be defined as
          “local isomorphism”, i.e., “isomorphism locally on the source”. In particular, the naive
          extension of the differential intuition of <Ref to="/ch12#s12.6">§12.6.1</Ref> does not
          give the right definition of étaleness in algebraic geometry.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Sketch π yourself">
        <p>
          The exercise asks you to draw the squaring map. The picture is the reason the Zariski
          topology cannot support the differential-geometric definition: its open sets are far too
          big to isolate one sheet of a two-sheeted cover.
        </p>
        <SquaringCoverWidget />
      </Expand>

      <p>
        We now show that our new Definition 12.6.2 specializes to Definition 12.2.6 when the target
        is a field. This is the hardest fact in this section. (It is also a consequence of
        Theorem 25.2.2, so you could skip the proof of Theorem 12.6.4 and take it on faith until
        Chapter 25. The crux of the proof of Theorem 25.2.2 is similar to the crux of the proof of
        Theorem 12.6.4.)
      </p>

      <Theorem num="12.6.4">
        <p>
          Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`k`}</M>-scheme. Then the following are
          equivalent.
        </p>
        <p>
          (i) <M>{String.raw`X`}</M> is smooth of relative dimension <M>{String.raw`n`}</M> over{' '}
          <M>{String.raw`\Spec k`}</M> (Definition 12.6.2).
        </p>
        <p>
          (ii) <M>{String.raw`X`}</M> has pure dimension <M>{String.raw`n`}</M>, and is smooth over{' '}
          <M>{String.raw`k`}</M> (in the sense of Definition 12.2.6).
        </p>
      </Theorem>

      <p>
        This allows us to use the phrases “smooth over <M>{String.raw`k`}</M>” and “smooth over{' '}
        <M>{String.raw`\Spec k`}</M>” interchangeably, as we would expect. More generally,{' '}
        <strong>“smooth over a ring <M>{String.raw`A`}</M>”</strong> means “smooth over{' '}
        <M>{String.raw`\Spec A`}</M>”.
      </p>

      <Proof>
        <p>
          <Stars n={1} />
          <em>(i) implies (ii).</em> Suppose <M>{String.raw`X`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`n`}</M> over <M>{String.raw`\Spec k`}</M> (Definition 12.6.2). We will show
          that <M>{String.raw`X`}</M> has pure dimension <M>{String.raw`n`}</M>, and is smooth over{' '}
          <M>{String.raw`k`}</M> (Definition 12.2.6). Our goal is a Zariski-local statement, so we
          may assume that <M>{String.raw`X`}</M> is an open subset
        </p>
        <MD>{String.raw`W \subset \Spec k[x_1,\dots,x_{n+r}]/(f_1,\dots,f_r)`}</MD>
        <p>as described in Definition 12.6.2.</p>
        <p>
          The central issue is showing that <M>{String.raw`X`}</M> has “pure dimension{' '}
          <M>{String.raw`n`}</M>”, as the latter half of the statement would then follow because the
          corank of the Jacobian matrix is then <M>{String.raw`n`}</M>.
        </p>
        <p>
          Let <M>{String.raw`X_{\overline{k}} := X \times_k \overline{k}`}</M>. By
          Exercise 11.1.G, <M>{String.raw`X_{\overline{k}}`}</M> is pure dimension{' '}
          <M>{String.raw`n`}</M> if and only if <M>{String.raw`X`}</M> has pure dimension{' '}
          <M>{String.raw`n`}</M>. Let <M>{String.raw`p`}</M> be a closed point of the (finite type
          scheme) <M>{String.raw`X_{\overline{k}}`}</M>. Then <M>{String.raw`X`}</M> has dimension at
          least <M>{String.raw`n`}</M> at <M>{String.raw`p`}</M>, by Krull’s Principal Ideal
          Theorem 11.3.3, combined with Theorem 11.2.9 (codimension is the difference of dimensions
          for varieties). But the Zariski tangent space at a closed point of a finite type scheme
          over <M>{String.raw`\overline{k}`}</M> is cut out by the Jacobian matrix
          (Exercise 12.1.G), and thus has dimension exactly <M>{String.raw`n`}</M> (by the corank
          hypothesis in the definition of <M>{String.raw`k`}</M>-smooth). As the dimension of the
          Zariski tangent space bounds the dimension of the scheme (Theorem 12.2.1),{' '}
          <M>{String.raw`X_{\overline{k}}`}</M> has pure dimension <M>{String.raw`n`}</M> as desired.
        </p>
        <p>
          <em>(ii) implies (i).</em> We will prove the result near any given closed point{' '}
          <M>{String.raw`p`}</M> of <M>{String.raw`X`}</M>. (Here we use that any union of open
          neighborhoods of all the closed points is all of <M>{String.raw`X`}</M>, by
          Exercise 5.1.E.) We thus may reduce to the following problem. Suppose we are given{' '}
          <M>{String.raw`X := \Spec k[x_1,\dots,x_{n+r}]/(f_1,\dots,f_N)`}</M>, and a point{' '}
          <M>{String.raw`p \in X`}</M>, and an open neighborhood <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`p`}</M> in <M>{String.raw`X`}</M> such that <M>{String.raw`U`}</M> is pure
          dimension <M>{String.raw`n`}</M>, and the Jacobian matrix of the{' '}
          <M>{String.raw`f_j`}</M>’s with respect to the <M>{String.raw`x_i`}</M>’s has corank{' '}
          <M>{String.raw`n`}</M> everywhere on <M>{String.raw`U`}</M>. We wish to show that the
          structure morphism <M>{String.raw`\pi \colon X \to \Spec k`}</M> is smooth of relative
          dimension <M>{String.raw`n`}</M> at <M>{String.raw`p`}</M> (in the sense of
          Definition 12.6.2). At <M>{String.raw`p`}</M>, there exists an{' '}
          <M>{String.raw`r \times r`}</M> submatrix of the Jacobian matrix that is invertible (by the
          corank condition). Rearrange the <M>{String.raw`x_i`}</M>’s and{' '}
          <M>{String.raw`f_j`}</M>’s so that the Jacobian of the first <M>{String.raw`r`}</M> of the{' '}
          <M>{String.raw`f_j`}</M>’s with respect to the first <M>{String.raw`r`}</M> of the{' '}
          <M>{String.raw`x_i`}</M>’s has nonzero determinant. Let{' '}
          <M>{String.raw`I = (f_1,\dots,f_N)`}</M>. We will show that{' '}
          <M>{String.raw`I = (f_1,\dots,f_r)`}</M> “near <M>{String.raw`p`}</M>”, or more precisely,
          that there is some <M>{String.raw`g \in k[x_1,\dots,x_{n+r}]`}</M> with{' '}
          <M>{String.raw`g(p) \neq 0`}</M> such that{' '}
          <M>{String.raw`I_g = (f_1,\dots,f_r)_g`}</M> (so{' '}
          <M>{String.raw`I = (f_1,\dots,f_r)`}</M> “in <M>{String.raw`D(g)`}</M>”).
        </p>
        <p>
          Choose a point <M>{String.raw`\overline{p} \in X_{\overline{k}}`}</M> above{' '}
          <M>{String.raw`p`}</M>, i.e., such that if <M>{String.raw`\psi`}</M> is the morphism{' '}
          <M>{String.raw`X_{\overline{k}} \to X`}</M> induced by{' '}
          <M>{String.raw`\Spec \overline{k} \to \Spec k`}</M>, then{' '}
          <M>{String.raw`\psi(\overline{p}) = p`}</M>. (Why does such a{' '}
          <M>{String.raw`\overline{p}`}</M> exist?) Now <M>{String.raw`X_{\overline{k}}`}</M> is{' '}
          <M>{String.raw`\overline{k}`}</M>-smooth (in the sense of Definition 12.2.6, by
          Exercise 12.2.G) at <M>{String.raw`\overline{p}`}</M>, hence regular (Exercise 12.2.I). Its
          Zariski tangent space at <M>{String.raw`\overline{p}`}</M> is cut out in the tangent space
          of <M>{String.raw`\A^{n+r}_{\overline{k}}`}</M> by the Jacobian conditions
          (Exercise 12.1.G), and hence cut out by <M>{String.raw`f_1`}</M>, ...,{' '}
          <M>{String.raw`f_r`}</M>.
        </p>

        <Exercise num="12.6.G">
          <p>
            Suppose <M>{String.raw`\overline{\fm}`}</M> is the ideal of{' '}
            <M>{String.raw`\overline{k}[x_1,\dots,x_{n+r}]`}</M> corresponding to{' '}
            <M>{String.raw`\overline{p}`}</M>. Show that <M>{String.raw`f_1`}</M>, ...,{' '}
            <M>{String.raw`f_r`}</M> generate the ideal{' '}
            <M>{String.raw`(f_1,\dots,f_N)`}</M> in{' '}
            <M>{String.raw`\overline{k}[x_1,\dots,x_{n+r}]_{\overline{\fm}}`}</M>. Hint: look at your
            argument for Exercise 12.2.L(a).
          </p>
        </Exercise>

        <p>
          For notational compactness, define{' '}
          <M>{String.raw`A := k[x_1,\dots,x_{n+r}]/(f_1,\dots,f_r)`}</M>, and{' '}
          <M>{String.raw`\overline{A} := \overline{k}[x_1,\dots,x_{n+r}]/(f_1,\dots,f_r) = A \otimes_k \overline{k}`}</M>.
          Let <M>{String.raw`I`}</M> (resp. <M>{String.raw`\overline{I}`}</M>) be the ideal of{' '}
          <M>{String.raw`A`}</M> (resp. <M>{String.raw`\overline{A}`}</M>) generated by{' '}
          <M>{String.raw`f_{r+1}`}</M>, ..., <M>{String.raw`f_N`}</M> (so{' '}
          <M>{String.raw`\overline{I} = I \otimes_k \overline{k}`}</M>). We wish to show that{' '}
          <M>{String.raw`I = 0`}</M> “near <M>{String.raw`p`}</M>”. Here{' '}
          <M>{String.raw`p = [\fm]`}</M>, where <M>{String.raw`\fm`}</M> is a maximal ideal (recall{' '}
          <M>{String.raw`p`}</M> is a closed point).
        </p>
        <p>
          Exercise 12.6.G means that{' '}
          <M>{String.raw`\overline{I}_{\overline{\fm}} = 0`}</M>, so taking the quotient by the
          maximal ideal <M>{String.raw`\overline{\fm}`}</M> of <M>{String.raw`\overline{A}`}</M>{' '}
          yields
        </p>
        <MD>{String.raw`I \otimes_A (\overline{A}/\overline{\fm}) = 0`}</MD>
        <p>which implies</p>
        <MD>{String.raw`\left(I \otimes_A (A/\fm)\right) \otimes_{A/\fm} (\overline{A}/\overline{\fm}) = 0.`}</MD>
        <p>
          But <M>{String.raw`\overline{k} = \overline{A}/\overline{\fm}`}</M> is a field extension of{' '}
          <M>{String.raw`\ell := A/\fm`}</M>, and an <M>{String.raw`\ell`}</M>-vector space{' '}
          <M>{String.raw`V`}</M> is <M>{String.raw`0`}</M> if (and only if){' '}
          <M>{String.raw`V \otimes_\ell \overline{k} = 0`}</M>, so{' '}
          <M>{String.raw`I \otimes_A (A/\fm) = 0`}</M>, i.e.,{' '}
          <M>{String.raw`I_\fm / \fm I_\fm = 0`}</M>.
        </p>

        <Exercise num="12.6.H">
          <p>
            Conclude that there is some <M>{String.raw`g \in A \setminus \fm`}</M> such that{' '}
            <M>{String.raw`gI = 0`}</M>. Hint: Nakayama, and the finite generation of{' '}
            <M>{String.raw`I`}</M>. (Be sure you understand why the proof is now complete.)
          </p>
        </Exercise>
      </Proof>
    </Section>
  )
}
