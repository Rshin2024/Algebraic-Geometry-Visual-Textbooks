import { useState } from 'react'
import {
  M, MD, EqTag, Section, Theorem, Proof, Exercise, C, Expand, RunIn,
  WidgetFrame, Row, Choice, Toggle, Stepper, Readout, Diagram, Plot, Axes, Dot, Curve, Note, Seg,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The universal property of the fibered product, with a test object you move. */
function UniversalPropertyWidget() {
  const [showTest, setShowTest] = useState(true)
  const [showGamma, setShowGamma] = useState(false)
  const nodes = [
    { id: 'W', at: [1, 1] as [number, number], label: 'X ×Z Y' },
    { id: 'Y', at: [2, 1] as [number, number], label: 'Y' },
    { id: 'X', at: [1, 2] as [number, number], label: 'X' },
    { id: 'Z', at: [2, 2] as [number, number], label: 'Z' },
    ...(showTest ? [{ id: 'V', at: [0, 0] as [number, number], label: 'V' }] : []),
  ]
  const arrows = [
    { from: 'W', to: 'Y', label: 'α′' },
    { from: 'W', to: 'X', label: 'β′' },
    { from: 'Y', to: 'Z', label: 'β' },
    { from: 'X', to: 'Z', label: 'α' },
    ...(showTest
      ? [
          { from: 'V', to: 'Y', label: 'β″' },
          { from: 'V', to: 'X', label: 'α″' },
        ]
      : []),
    ...(showTest && showGamma ? [{ from: 'V', to: 'W', label: '∃!γ', dash: true }] : []),
  ]
  return (
    <WidgetFrame
      title="The universal property, turned by hand"
      onReset={() => { setShowTest(true); setShowGamma(false) }}
      caption={
        <>
          A test scheme <M>{String.raw`V`}</M> that maps to both <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> so as to agree over <M>{String.raw`Z`}</M> is exactly the data the
          fibered product is built to absorb: switch on <M>{String.raw`\gamma`}</M> and the outer
          triangles commute.
        </>
      }
    >
      <Row>
        <Toggle label="show a test object V" value={showTest} onChange={setShowTest} />
        <Toggle label="fill in the unique γ" value={showGamma} onChange={setShowGamma} />
        <Readout label="commutes?" value={showTest && !showGamma ? 'not yet' : 'yes'} />
      </Row>
      <Diagram nodes={nodes} arrows={arrows} />
    </WidgetFrame>
  )
}

/** Points of the set-product of two affine lines vs points of the affine plane. */
function ProductNotSetProductWidget() {
  const [mode, setMode] = useState<'set' | 'scheme'>('set')
  const [c, setC] = useState(1)
  return (
    <WidgetFrame
      title="Why the product is not a product of sets"
      onReset={() => { setMode('set'); setC(1) }}
      caption={
        <>
          Closed points of <M>{String.raw`\A^1_{\overline{k}} \times_{\overline{k}} \A^1_{\overline{k}}`}</M>{' '}
          really are pairs of closed points. But <M>{String.raw`\A^2_{\overline{k}}`}</M> also carries
          points whose closure is a curve — like the parabola{' '}
          <M>{String.raw`y = cx^2`}</M> — and these are not visible in the set-theoretic product at
          all.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'set', label: 'set product' },
            { value: 'scheme', label: 'scheme product' },
          ]}
        />
        <Stepper label="c" value={c} onChange={setC} min={-3} max={3} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.4, 3.4]}>
        <Axes grid xLabel="x" yLabel="y" />
        {[-2, -1, 0, 1, 2].map((a) =>
          [0, 1, 2, 3].map((b) => <Dot key={`${a}:${b}`} x={a} y={b} r={2.6} />),
        )}
        {mode === 'scheme' && <Curve f={(x) => c * x * x} />}
        {mode === 'scheme' && (
          <Note x={-2.2} y={3.1}>
            the generic point of {'{'}y = cx²{'}'} is a point of A², not a pair
          </Note>
        )}
        {mode === 'set' && <Note x={-2.2} y={3.1}>pairs (closed point, closed point)</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/** Step through the five steps of the proof of Theorem 9.1.1. */
const STEPS: { key: string; head: string; body: string }[] = [
  {
    key: '1',
    head: 'Step 1 — affine × “almost-affine” over affine',
    body: 'X and Z affine, and Y sits as an open subscheme of an affine Y′ over Z. Stack the two Cartesian squares; the outer rectangle is Cartesian too, and open embeddings survive the pullback.',
  },
  {
    key: '2',
    head: 'Key Step 2 — affine × arbitrary over affine',
    body: 'X and Z affine, Y arbitrary. Cover Y by affines Yi. Each X ×Z Yi exists (affine case), each X ×Z Yij exists (Step 1) and embeds openly into the neighbours, so glue.',
  },
  {
    key: '3',
    head: 'Step 3 — Z affine, X and Y arbitrary',
    body: 'Run Step 2 again with the roles of X and Y exchanged: we may now take one factor arbitrary, so we get both arbitrary.',
  },
  {
    key: '4',
    head: 'Step 4 — Z “almost-affine”, X and Y arbitrary',
    body: 'If Z is open in an affine Z′, then X ×Z Y already satisfies the universal property of X ×Z′ Y. Same trick as Step 1, one level up.',
  },
  {
    key: '5',
    head: 'Step 5 — the general case',
    body: 'Cover Z by affines Zi and pull everything back. Wi = Xi ×Zi Yi exists by Step 3, Wij by Step 4, they glue, and the glued scheme satisfies the universal property.',
  },
]

function ProofLadderWidget() {
  const [i, setI] = useState(0)
  const s = STEPS[i]
  return (
    <WidgetFrame
      title="The ladder of five steps"
      onReset={() => setI(0)}
      caption={<>Every rung uses only two facts: schemes glue, and morphisms of schemes glue.</>}
    >
      <Row>
        <Choice
          value={s.key}
          onChange={(k) => setI(STEPS.findIndex((t) => t.key === k))}
          options={STEPS.map((t, j) => ({ value: t.key, label: `Step ${j + 1}` }))}
        />
        <Readout label="affine assumptions left" value={['3', '2', '1', '1', '0'][i]} />
      </Row>
      <p className="mt-2 text-[14px] font-semibold text-stone-800">{s.head}</p>
      <p className="text-[14px] text-stone-700">{s.body}</p>
    </WidgetFrame>
  )
}

/** A functor is a Zariski sheaf: sections over an open cover glue. */
function ZariskiSheafWidget() {
  const [n, setN] = useState(2)
  const [agree, setAgree] = useState(true)
  return (
    <WidgetFrame
      title="Gluing morphisms: the sheaf axiom for hX"
      onReset={() => { setN(2); setAgree(true) }}
      caption={
        <>
          A morphism <M>{String.raw`Y \to X`}</M> is the same thing as a family of morphisms{' '}
          <M>{String.raw`U_i \to X`}</M> agreeing on overlaps. That is precisely exactness of the
          equalizer sequence, i.e. <M>{String.raw`h_X`}</M> being a Zariski sheaf.
        </>
      }
    >
      <Row>
        <Stepper label="pieces in the cover" value={n} onChange={setN} min={1} max={5} />
        <Toggle label="the pieces agree on overlaps" value={agree} onChange={setAgree} />
        <Readout label="glues to Y → X?" value={agree ? 'yes, uniquely' : 'no'} />
      </Row>
      <Plot xDomain={[0, 6]} yDomain={[0, 2]} height={150}>
        <Seg from={[0.2, 0.5]} to={[5.8, 0.5]} />
        <Note x={0.2} y={0.15}>Y</Note>
        {Array.from({ length: n }, (_, i) => {
          const x0 = 0.2 + (i * 5.6) / n
          const x1 = x0 + 5.6 / n + (i < n - 1 ? 0.45 : 0)
          const ok = agree || i === 0
          const y = 1.05 + (i % 2) * 0.35
          return (
            <g key={i}>
              <Seg from={[x0, y]} to={[x1, y]} stroke={ok ? '#7c3aed' : '#e11d48'} width={3} />
              <Note x={(x0 + x1) / 2} y={y + 0.14} anchor="middle" fill={ok ? '#5b21b6' : '#9f1239'}>
                {ok ? `U${i + 1} → X` : `U${i + 1} → X (clash)`}
              </Note>
            </g>
          )
        })}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S01() {
  return (
    <Section num="9.1" title="They exist">
      <p>
        Before we get to products, we note that coproducts exist in the{' '}
        <C id="category">category</C> of <C id="scheme">schemes</C>: just as with the category of
        sets (Exercise 1.3.T), coproduct is disjoint union. The next exercise makes this precise (and
        directly extends to coproducts of an infinite number of schemes).
      </p>

      <Exercise num="9.1.A" title="easy">
        <p>
          Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are schemes. Let{' '}
          <M>{String.raw`X \coprod Y`}</M> be the scheme whose underlying{' '}
          <C id="topological-space">topological space</C> is the disjoint union of the topological
          spaces of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>, and with{' '}
          <C id="structure-sheaf">structure sheaf</C> on (the part corresponding to){' '}
          <M>{String.raw`X`}</M> given by <M>{String.raw`\sO_X`}</M>, and similarly for{' '}
          <M>{String.raw`Y`}</M>. Show that <M>{String.raw`X \coprod Y`}</M> is the{' '}
          <C id="coproduct">coproduct</C> of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>{' '}
          (justifying the use of the coproduct symbol <M>{String.raw`\coprod`}</M>).
        </p>
      </Exercise>

      <p>
        We will now construct the <C id="fibered-product">fibered product</C> in the category of
        schemes.
      </p>

      <Theorem num="9.1.1" title="Fibered products exist">
        <p>
          <em>
            Suppose <M>{String.raw`\alpha\colon X \to Z`}</M> and{' '}
            <M>{String.raw`\beta\colon Y \to Z`}</M> are{' '}
            <C id="morphism-of-schemes">morphisms of schemes</C>. Then the fibered product
          </em>
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X\times_Z Y & \stackrel{\alpha'}{\longrightarrow} & Y\\[2pt]
{\scriptstyle \beta'}\big\downarrow & & \big\downarrow{\scriptstyle \beta}\\[2pt]
X & \stackrel{\alpha}{\longrightarrow} & Z
\end{array}`}</MD>
        <p>
          <em>exists in the category of schemes.</em>
        </p>
      </Theorem>

      <Expand kind="widget" title="Turn the crank on the universal property">
        <p>
          The theorem asserts existence; the content is the universal property. Everything the
          fibered product does is done by the dashed arrow.
        </p>
        <UniversalPropertyWidget />
      </Expand>

      <p>
        Note: if <M>{String.raw`A`}</M> is a <C id="ring">ring</C>, people often sloppily write{' '}
        <M>{String.raw`\times_A`}</M> for <M>{String.raw`\times_{\Spec A}`}</M>. If{' '}
        <M>{String.raw`B`}</M> is an <C id="algebra-over-a-ring"><M>{String.raw`A`}</M>-algebra</C>,
        and <M>{String.raw`X`}</M> is an <M>{String.raw`A`}</M>-scheme, people often write{' '}
        <M>{String.raw`X_B`}</M> or <M>{String.raw`X\times_A B`}</M> for{' '}
        <M>{String.raw`X\times_{\Spec A}\Spec B`}</M>.
      </p>

      <p>
        <RunIn>9.1.2. Warning: products of schemes aren’t products of sets.</RunIn> Before showing
        existence, here is a warning: the product of schemes isn’t a product of sets (and more
        generally for fibered products). We have made a big deal about schemes being <em>sets</em>,
        endowed with a <em>topology</em>, upon which we have a <em>structure sheaf</em>. So you might
        think that we will construct the product in this order. But we won’t, because products behave
        oddly on the level of sets. You may have checked (Exercise 6.6.E(a)) that the product of two
        affine lines over your favorite <C id="algebraically-closed-field">algebraically closed
        field</C> <M>{String.raw`\overline{k}`}</M> is the affine plane:{' '}
        <M>{String.raw`\A^1_{\overline{k}}\times_{\overline{k}}\A^1_{\overline{k}}\cong\A^2_{\overline{k}}`}</M>.
        But the underlying set of the latter is <em>not</em> the underlying set of the former — we get
        additional points, corresponding to curves in <M>{String.raw`\A^2`}</M> that are not lines
        parallel to the axes!
      </p>

      <Expand kind="widget" title="The extra points of the plane">
        <p>
          Slide through the family <M>{String.raw`y = cx^2`}</M>: each of these curves has a{' '}
          <C id="generic-point">generic point</C> of <M>{String.raw`\A^2`}</M>, and none of them is a
          pair of points of the two axes.
        </p>
        <ProductNotSetProductWidget />
      </Expand>

      <p>
        <RunIn>9.1.3.</RunIn> On the other hand, <M>{String.raw`W`}</M>-valued points (where{' '}
        <M>{String.raw`W`}</M> is a scheme, Definition 6.3.9) <em>do</em> behave well under (fibered)
        products (as mentioned in §6.3.10). This is just the universal property <em>definition</em>{' '}
        of fibered product: an <M>{String.raw`W`}</M>-valued point of a scheme <M>{String.raw`X`}</M>{' '}
        is defined as an element of <M>{String.raw`\Hom(W,X)`}</M>, and the fibered product is defined
        (via <C id="yoneda-lemma">Yoneda</C>, see §1.3.1) by
      </p>
      <EqTag tag="9.1.3.1">{String.raw`\Hom(W, X\times_Z Y) = \Hom(W,X)\times_{\Hom(W,Z)}\Hom(W,Y).`}</EqTag>
      <p>
        This is one justification for making the definition of scheme-valued point. For this reason,
        those classical people preferring to think only about varieties over an algebraically closed
        field <M>{String.raw`\overline{k}`}</M> (or more generally,{' '}
        <C id="finite-type">finite type</C> schemes over <M>{String.raw`\overline{k}`}</M>), and
        preferring to understand them through their closed points — or equivalently, the{' '}
        <M>{String.raw`\overline{k}`}</M>-valued points, by the{' '}
        <C id="nullstellensatz">Nullstellensatz</C> (Exercise 5.3.F) — needn’t worry: the closed
        points of the product of two finite type <M>{String.raw`\overline{k}`}</M>-schemes over{' '}
        <M>{String.raw`\overline{k}`}</M> are (naturally identified with) the product of the closed
        points of the factors. This will follow from the fact that the product is also finite type
        over <M>{String.raw`\overline{k}`}</M>, which we verify in Exercise 9.2.D. This is one of the
        reasons that varieties over algebraically closed fields can be easier to work with. But over a
        nonalgebraically closed field, things become even more interesting; Example 9.2.3 is a first
        glimpse.
      </p>
      <p>
        (Fancy remark: You may feel that (i) “products of topological spaces are products on the
        underlying sets” is natural, while (ii) “products of schemes are not necessarily products on
        the underlying sets” is weird. But really (i) is the lucky consequence of the fact that the
        underlying set of a topological space can be interpreted as set of{' '}
        <M>{String.raw`p`}</M>-valued points, where <M>{String.raw`p`}</M> is a point, so it is best
        seen as a consequence of paragraph 9.1.3, which is the “more correct” — i.e., more general —
        fact.)
      </p>

      <p>
        <RunIn>9.1.4. Warning on Noetherianness.</RunIn> The fibered product of{' '}
        <C id="noetherian-scheme">Noetherian schemes</C> need not be Noetherian. You will later be
        able to verify that Exercise 9.2.E gives an example, i.e., that{' '}
        <M>{String.raw`A := \overline{\Q}\otimes_{\Q}\overline{\Q}`}</M> is not Noetherian, as
        follows. By Exercise 11.1.G(a), <M>{String.raw`\dim A = 0`}</M>. A Noetherian dimension 0
        scheme has a finite number of points (Exercise 11.1.C). But by Exercise 9.2.E,{' '}
        <M>{String.raw`\Spec A`}</M> has an infinite number of points.
      </p>
      <p>
        On the other hand, the fibered product of finite type <M>{String.raw`k`}</M>-schemes over
        finite type <M>{String.raw`k`}</M>-schemes is a finite type <M>{String.raw`k`}</M>-scheme
        (Exercise 9.2.D), so this pathology does not arise for varieties.
      </p>

      <p>
        <RunIn>9.1.5. Philosophy behind the proof of Theorem 9.1.1.</RunIn> The proof of Theorem
        9.1.1 can be confusing. The following comments may help a little.
      </p>
      <p>
        We already basically know existence of fibered products in two cases: the case where{' '}
        <M>{String.raw`X`}</M>, <M>{String.raw`Y`}</M>, and <M>{String.raw`Z`}</M> are{' '}
        <C id="affine-scheme">affine</C> (stated explicitly below), and the case where{' '}
        <M>{String.raw`\beta\colon Y\to Z`}</M> is an{' '}
        <C id="open-embedding">open embedding</C> (Exercise 7.1.B).
      </p>

      <Exercise num="9.1.B" title="promised in Remark 6.3.5">
        <p>
          Use Exercise 6.3.F (
          <M>{String.raw`\Hom_{\mathit{Sch}}(W,\Spec A) = \Hom_{\mathit{Rings}}(A,\Gamma(W,\sO_W))`}</M>
          ) to show that given ring maps <M>{String.raw`C\to A`}</M> and{' '}
          <M>{String.raw`C\to B`}</M>,
        </p>
        <MD>{String.raw`\Spec(A\otimes_C B)\cong \Spec A\times_{\Spec C}\Spec B.`}</MD>
        <p>
          (Interpret <C id="tensor-product">tensor product</C> as the “fibered coproduct” in the
          category of rings.) Hence the fibered product of affine schemes exists (in the category of
          schemes). (This generalizes the fact that the product of affine lines exist, Exercise
          6.6.E(a).)
        </p>
      </Exercise>

      <p>
        The main theme of the proof of Theorem 9.1.1 is that because schemes are built by gluing
        affine schemes along open subsets, these two special cases will be all that we need. The
        argument will repeatedly use the same ideas — roughly, that schemes glue (Exercise 4.4.A), and
        that morphisms of schemes glue (Exercise 6.3.A). This is a sign that something more structural
        is going on; §9.1.6 describes this for experts.
      </p>

      <Proof of="Theorem 9.1.1">
        <p>
          The key idea is this: we cut everything up into affine open sets, do fibered products there,
          and show that everything glues nicely. The conceptually difficult part of the proof comes
          from the gluing, and the realization that we have to check almost nothing. We divide the
          proof up into a number of bite-sized pieces.
        </p>
        <p>
          <em>Step 1: fibered products of affine with “almost-affine” over affine.</em> We begin by
          combining the affine case with the open embedding case as follows. Suppose{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`Z`}</M> are affine, and{' '}
          <M>{String.raw`\beta\colon Y\to Z`}</M> factors as{' '}
          <M>{String.raw`Y\stackrel{\iota}{\hookrightarrow} Y'\longrightarrow Z`}</M> where{' '}
          <M>{String.raw`\iota`}</M> is an open embedding and <M>{String.raw`Y'`}</M> is affine. Then{' '}
          <M>{String.raw`X\times_Z Y`}</M> exists. This is because if the two small squares of
        </p>
        <MD>{String.raw`\begin{array}{ccc}
W & \longrightarrow & Y\\[2pt]
{\scriptstyle \text{open}}\big\downarrow & & \big\downarrow{\scriptstyle \text{open}}\\[2pt]
W' & \longrightarrow & Y'\\[2pt]
\big\downarrow & & \big\downarrow\\[2pt]
X & \longrightarrow & Z
\end{array}`}</MD>
        <p>
          are fibered diagrams, then the “outside rectangle” is also a fibered diagram. (This was
          Exercise 1.3.Q, although you should be able to see this on the spot.) It will be important to
          remember (from Important Exercise 7.1.B) that “open embeddings” are “preserved by fibered
          product”: the fact that <M>{String.raw`Y\to Y'`}</M> is an open embedding implies that{' '}
          <M>{String.raw`W\to W'`}</M> is an open embedding.
        </p>
        <p>
          <em>Key Step 2: fibered product of affine with arbitrary over affine exists.</em> We now come
          to the key part of the argument: if <M>{String.raw`X`}</M> and <M>{String.raw`Z`}</M> are
          affine, and <M>{String.raw`Y`}</M> is arbitrary. This is confusing when you first see it, so
          we first deal with a special case, when <M>{String.raw`Y`}</M> is the union of two affine
          open sets <M>{String.raw`Y_1\cup Y_2`}</M>. Let{' '}
          <M>{String.raw`Y_{12} = Y_1\cap Y_2`}</M>.
        </p>
        <p>
          Now for <M>{String.raw`i = 1`}</M> and <M>{String.raw`2`}</M>,{' '}
          <M>{String.raw`X\times_Z Y_i`}</M> exists by the affine case, Exercise 9.1.B. Call this{' '}
          <M>{String.raw`W_i`}</M>. Also, <M>{String.raw`X\times_Z Y_{12}`}</M> exists by Step 1 (call
          it <M>{String.raw`W_{12}`}</M>), and comes with <em>canonical</em> open embeddings into{' '}
          <M>{String.raw`W_1`}</M> and <M>{String.raw`W_2`}</M> (by construction of fibered products
          with open embeddings, see the last sentence of Step 1). Thus we can glue{' '}
          <M>{String.raw`W_1`}</M> to <M>{String.raw`W_2`}</M> along <M>{String.raw`W_{12}`}</M>; call
          this resulting scheme <M>{String.raw`W`}</M>.
        </p>
        <p>
          We check that the result is the fibered product by verifying that it satisfies the universal
          property. Suppose we have maps <M>{String.raw`\alpha''\colon V\to X`}</M>,{' '}
          <M>{String.raw`\beta''\colon V\to Y`}</M> that compose (with <M>{String.raw`\alpha`}</M> and{' '}
          <M>{String.raw`\beta`}</M> respectively) to the same map <M>{String.raw`V\to Z`}</M>. We need
          to construct a unique map <M>{String.raw`\gamma\colon V\to W`}</M>, so that{' '}
          <M>{String.raw`\alpha'\circ\gamma = \beta''`}</M> and{' '}
          <M>{String.raw`\beta'\circ\gamma = \alpha''`}</M>.
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <Diagram
              nodes={[
                { id: 'V', at: [0, 0], label: 'V' },
                { id: 'W', at: [1, 1], label: 'W' },
                { id: 'Y', at: [2, 1], label: 'Y' },
                { id: 'X', at: [1, 2], label: 'X' },
                { id: 'Z', at: [2, 2], label: 'Z' },
              ]}
              arrows={[
                { from: 'V', to: 'W', label: '∃!γ?', dash: true },
                { from: 'V', to: 'Y', label: 'β″' },
                { from: 'V', to: 'X', label: 'α″' },
                { from: 'W', to: 'Y', label: 'α′' },
                { from: 'W', to: 'X', label: 'β′' },
                { from: 'Y', to: 'Z', label: 'β' },
                { from: 'X', to: 'Z', label: 'α' },
              ]}
            />
          </div>
          <div className="shrink-0 font-mono text-xs tabular-nums text-stone-500">(9.1.5.1)</div>
        </div>
        <p>
          For <M>{String.raw`i = 1, 2`}</M>, define{' '}
          <M>{String.raw`V_i := (\beta'')^{-1}(Y_i)`}</M>. Define{' '}
          <M>{String.raw`V_{12} := (\beta'')^{-1}(Y_{12}) = V_1\cap V_2`}</M>. Then there is a unique
          map <M>{String.raw`V_i\to W_i`}</M> such that the composed maps{' '}
          <M>{String.raw`V_i\to X`}</M> and <M>{String.raw`V_i\to Y_i`}</M> are as desired (by the
          universal property of the fibered product <M>{String.raw`X\times_Z Y_i = W_i`}</M>), hence a
          unique map <M>{String.raw`\gamma_i\colon V_i\to W`}</M>. Similarly, there is a unique map{' '}
          <M>{String.raw`\gamma_{12}\colon V_{12}\to W`}</M> such that the composed maps{' '}
          <M>{String.raw`V_{12}\to X`}</M> and <M>{String.raw`V_{12}\to Y`}</M> are as desired. But the
          restriction of <M>{String.raw`\gamma_i`}</M> to <M>{String.raw`V_{12}`}</M> is one such map,
          so it must be <M>{String.raw`\gamma_{12}`}</M>. Thus the maps <M>{String.raw`\gamma_1`}</M>{' '}
          and <M>{String.raw`\gamma_2`}</M> agree on <M>{String.raw`V_{12}`}</M>, and glue together to
          a unique map <M>{String.raw`\gamma\colon V\to W`}</M>. We have shown existence and uniqueness
          of the desired <M>{String.raw`\gamma`}</M>.
        </p>
        <p>
          We have thus shown that if <M>{String.raw`Y`}</M> is the union of two affine open sets, and{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`Z`}</M> are affine, then{' '}
          <M>{String.raw`X\times_Z Y`}</M> exists.
        </p>
        <p>
          We now tackle the general case. (You may prefer to first think through the case where “two”
          is replaced by “three”.) We now cover <M>{String.raw`Y`}</M> with open sets{' '}
          <M>{String.raw`Y_i`}</M>, as <M>{String.raw`i`}</M> runs over some index set (not necessarily
          finite!). As before, we define <M>{String.raw`W_i`}</M> and <M>{String.raw`W_{ij}`}</M>. We
          can glue these together to produce a scheme <M>{String.raw`W`}</M> along with open sets we
          identify with <M>{String.raw`W_i`}</M> (Exercise 4.4.A — you should check the triple
          intersection “cocycle” condition).
        </p>
        <p>
          As in the two-affine case, we show that <M>{String.raw`W`}</M> is the fibered product by
          showing that it satisfies the universal property. Suppose we have maps{' '}
          <M>{String.raw`\alpha''\colon V\to X`}</M>, <M>{String.raw`\beta''\colon V\to Y`}</M> that
          compose to the same map <M>{String.raw`V\to Z`}</M>. We construct a unique map{' '}
          <M>{String.raw`\gamma\colon V\to W`}</M>, so that{' '}
          <M>{String.raw`\alpha'\circ\gamma=\beta''`}</M> and{' '}
          <M>{String.raw`\beta'\circ\gamma=\alpha''`}</M>. Define{' '}
          <M>{String.raw`V_i = (\beta'')^{-1}(Y_i)`}</M> and{' '}
          <M>{String.raw`V_{ij} := (\beta'')^{-1}(Y_{ij}) = V_i\cap V_j`}</M>. Then there is a unique
          map <M>{String.raw`V_i\to W_i`}</M> such that the composed maps{' '}
          <M>{String.raw`V_i\to X`}</M> and <M>{String.raw`V_i\to Y_i`}</M> are as desired, hence a
          unique map <M>{String.raw`\gamma_i\colon V_i\to W`}</M>. Similarly, there is a unique map{' '}
          <M>{String.raw`\gamma_{ij}\colon V_{ij}\to W`}</M> such that the composed maps{' '}
          <M>{String.raw`V_{ij}\to X`}</M> and <M>{String.raw`V_{ij}\to Y`}</M> are as desired. But the
          restriction of <M>{String.raw`\gamma_i`}</M> to <M>{String.raw`V_{ij}`}</M> is one such map,
          so it must be <M>{String.raw`\gamma_{ij}`}</M>. Thus the maps <M>{String.raw`\gamma_i`}</M>{' '}
          and <M>{String.raw`\gamma_j`}</M> agree on <M>{String.raw`V_{ij}`}</M>. Thus the{' '}
          <M>{String.raw`\gamma_i`}</M> glue together to a unique map{' '}
          <M>{String.raw`\gamma\colon V\to W`}</M>. We have shown existence and uniqueness of the
          desired <M>{String.raw`\gamma`}</M>, completing this step.
        </p>
        <p>
          <em>
            Step 3: <M>{String.raw`Z`}</M> affine, <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>{' '}
            arbitrary.
          </em>{' '}
          We next show that if <M>{String.raw`Z`}</M> is affine, and <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are arbitrary schemes, then <M>{String.raw`X\times_Z Y`}</M> exists.
          We just follow Step 2, with the roles of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>{' '}
          reversed, using the fact that by the previous step, we can assume that the fibered product of
          an affine scheme with an arbitrary scheme over an affine scheme exists.
        </p>
        <p>
          <em>
            Step 4: <M>{String.raw`Z`}</M> “almost-affine”, <M>{String.raw`X`}</M> and{' '}
            <M>{String.raw`Y`}</M> arbitrary.
          </em>{' '}
          This is akin to Step 1. Let <M>{String.raw`Z\hookrightarrow Z'`}</M> be an open embedding
          into an affine scheme. Then <M>{String.raw`X\times_Z Y`}</M> satisfies the universal property
          of <M>{String.raw`X\times_{Z'} Y`}</M>.
        </p>
        <p>
          <em>Step 5: the general case.</em> We employ the same trick yet again. Suppose{' '}
          <M>{String.raw`\alpha\colon X\to Z`}</M>, <M>{String.raw`\beta\colon Y\to Z`}</M> are two
          morphisms of schemes. Cover <M>{String.raw`Z`}</M> with affine open subschemes{' '}
          <M>{String.raw`Z_i`}</M>, and let <M>{String.raw`X_i = \alpha^{-1}(Z_i)`}</M> and{' '}
          <M>{String.raw`Y_i = \beta^{-1}(Z_i)`}</M>. Define{' '}
          <M>{String.raw`Z_{ij} := Z_i\cap Z_j`}</M>,{' '}
          <M>{String.raw`X_{ij} := \alpha^{-1}(Z_{ij})`}</M>, and{' '}
          <M>{String.raw`Y_{ij} := \beta^{-1}(Z_{ij})`}</M>. Then{' '}
          <M>{String.raw`W_i := X_i\times_{Z_i} Y_i`}</M> exists for all <M>{String.raw`i`}</M> (Step
          3), and <M>{String.raw`W_{ij} := X_{ij}\times_{Z_{ij}} Y_{ij}`}</M> exists for all{' '}
          <M>{String.raw`i, j`}</M> (Step 4), and for each <M>{String.raw`i`}</M> and{' '}
          <M>{String.raw`j`}</M>, <M>{String.raw`W_{ij}`}</M> comes with a canonically open immersion
          into both <M>{String.raw`W_i`}</M> and <M>{String.raw`W_j`}</M> (see the last sentence in
          Step 1). As <M>{String.raw`W_i`}</M> satisfies the universal property of{' '}
          <M>{String.raw`X\times_Z Y_i`}</M> (do you see why?), we may canonically identify{' '}
          <M>{String.raw`W_i`}</M> (which we know to exist by Step 3) with{' '}
          <M>{String.raw`X\times_Z Y_i`}</M>. Similarly, we identify <M>{String.raw`W_{ij}`}</M> with{' '}
          <M>{String.raw`X\times_Z Y_{ij}`}</M>.
        </p>
        <p>
          We then proceed exactly as in Step 2: the <M>{String.raw`W_i`}</M>’s can be glued together
          along the <M>{String.raw`W_{ij}`}</M> (the cocycle condition can be readily checked to be
          satisfied), and <M>{String.raw`W`}</M> can be checked to satisfy the universal property of{' '}
          <M>{String.raw`X\times_Z Y`}</M> (again, exactly as in Step 2).
        </p>
      </Proof>

      <Expand kind="widget" title="Climb the five steps yourself">
        <p>
          The proof is a ladder: at each rung one more affineness hypothesis is traded away for one
          more gluing argument. Step through it and watch the hypotheses disappear.
        </p>
        <ProofLadderWidget />
      </Expand>

      <p>
        <RunIn>
          9.1.6. ⋆⋆Describing the existence of fibered products using the high-falutin’ language of
          representable functors.
        </RunIn>{' '}
        The proof above can be described more cleanly in the language of{' '}
        <C id="representable-functor">representable functors</C> (§6.6). This will be enlightening only
        after you have absorbed the above argument and meditated on it for a long time. It may be most
        useful to shed light on representable functors, rather than on the existence of the fibered
        product.
      </p>
      <p>
        <em>
          Until the end of §9.1 only, by <span className="not-italic">functor</span>, we mean
          contravariant <C id="functor">functor</C> from the category <em>Sch</em> of schemes to the
          category of <em>Sets</em>.
        </em>{' '}
        For each scheme <M>{String.raw`X`}</M>, we have a functor <M>{String.raw`h_X`}</M>, taking a
        scheme <M>{String.raw`Y`}</M> to the set <M>{String.raw`\mathrm{Mor}(Y,X)`}</M> (§1.2.20).
        Recall (§1.3.10, §6.6) that a functor is <em>representable</em> if it is naturally isomorphic
        to some <M>{String.raw`h_X`}</M>. If a functor is representable, then the representing scheme
        is unique up to unique isomorphism (Exercise 6.6.C). This can be usefully extended as follows:
      </p>

      <Exercise num="9.1.C" title="Yoneda’s Lemma">
        <p>
          If <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are schemes, describe a bijection
          between morphisms of schemes <M>{String.raw`X\to Y`}</M> and{' '}
          <C id="natural-transformation">natural transformations</C> of functors{' '}
          <M>{String.raw`h_X\to h_Y`}</M>. Hence show that the category of schemes is a fully faithful
          subcategory (§1.2.15) of the “functor category” (all contravariant functors{' '}
          <em>Sch</em> <M>{String.raw`\to`}</M> <em>Sets</em>). Hint: this has nothing to do with
          schemes; your argument will work in any category. This is the contravariant version of
          Exercise 1.3.Z(c).
        </p>
      </Exercise>

      <p>
        One of Grothendieck’s insights is that we should try to treat such functors as “geometric
        spaces”, without worrying about representability. Many notions carry over to this more general
        setting without change, and some notions are easier. For example, fibered products of functors
        always exist: <M>{String.raw`h\times_{h''}h'`}</M> may be defined by
      </p>
      <MD>{String.raw`(h\times_{h''}h')(W) = h(W)\times_{h''(W)}h'(W),`}</MD>
      <p>
        where the fibered product on the right is a fibered product of sets, which always exists. (This
        isn’t quite enough to define a functor; we have only described where objects go. You should
        work out where morphisms go too.) We didn’t use anything about schemes; this works with{' '}
        <em>Sch</em> replaced by any category.
      </p>
      <p>
        Then “<M>{String.raw`X\times_Z Y`}</M> exists” translates to “
        <M>{String.raw`h_X\times_{h_Z}h_Y`}</M> is representable”.
      </p>

      <p>
        <RunIn>9.1.7. Representable functors are Zariski sheaves.</RunIn> Because “morphisms to schemes
        glue” (Exercise 6.3.A), we have a necessary condition for a functor to be representable. We
        know that if <M>{String.raw`\{U_i\}`}</M> is an open cover of <M>{String.raw`Y`}</M>, a
        morphism <M>{String.raw`Y\to X`}</M> is determined by its restrictions{' '}
        <M>{String.raw`U_i\to X`}</M>, and given morphisms <M>{String.raw`U_i\to X`}</M> that agree on
        the overlap <M>{String.raw`U_i\cap U_j\to X`}</M>, we can glue them together to get a morphism{' '}
        <M>{String.raw`Y\to X`}</M>. In the language of equalizer{' '}
        <C id="exact-sequence">exact sequences</C> (§2.2.7),
      </p>
      <MD>{String.raw`\cdot\longrightarrow h_X(Y)\longrightarrow \prod h_X(U_i)\rightrightarrows \prod h_X(U_i\cap U_j)`}</MD>
      <p>
        is exact. Thus morphisms to <M>{String.raw`X`}</M> (i.e., the functor{' '}
        <M>{String.raw`h_X`}</M>) form a <C id="sheaf">sheaf</C> on every scheme{' '}
        <M>{String.raw`Y`}</M>. If this holds, we say that the functor is a{' '}
        <strong>Zariski sheaf</strong>. (You can impress your friends by telling them that this is a{' '}
        <em>sheaf on the big Zariski site</em>.) We can repeat this discussion with <em>Sch</em>{' '}
        replaced by the category <em>Sch</em><sub>S</sub> of schemes over a given base scheme{' '}
        <M>{String.raw`S`}</M>. We have proved (or observed) that{' '}
        <em>
          in order for a functor to be representable, it is necessary for it to be a Zariski sheaf.
        </em>
      </p>

      <Expand kind="widget" title="Gluing morphisms, one cover at a time">
        <p>
          The Zariski sheaf condition is nothing but “morphisms glue”, written as an equalizer. Break
          the agreement on overlaps and the gluing fails.
        </p>
        <ZariskiSheafWidget />
      </Expand>

      <p>The fibered product passes this test:</p>

      <Exercise num="9.1.D">
        <p>
          If <M>{String.raw`X, Y\to Z`}</M> are schemes, show that{' '}
          <M>{String.raw`h_X\times_{h_Z}h_Y`}</M> is a Zariski sheaf. (Do not use the fact that{' '}
          <M>{String.raw`h_X\times_{h_Z}h_Y`}</M> is representable! The point of this section is to
          recover representability from a more sophisticated perspective.)
        </p>
      </Exercise>

      <p>
        We can make some other definitions that extend notions from schemes to functors. We say that a
        map (i.e., natural transformation) of functors <M>{String.raw`h'\to h`}</M> expresses{' '}
        <M>{String.raw`h'`}</M> as an <strong>open subfunctor</strong> of <M>{String.raw`h`}</M> if for
        all representable functors <M>{String.raw`h_X`}</M> and maps <M>{String.raw`h_X\to h`}</M>, the
        fibered product <M>{String.raw`h_X\times_h h'`}</M> is representable, by{' '}
        <M>{String.raw`U`}</M> say, and <M>{String.raw`h_U\to h_X`}</M> corresponds to an open
        embedding of schemes <M>{String.raw`U\to X`}</M>. The following{' '}
        <C id="cartesian-diagram">Cartesian square</C> may help.
      </p>
      <MD>{String.raw`\begin{array}{ccc}
h_U & \stackrel{\text{open}}{\longrightarrow} & h_X\\[2pt]
\big\downarrow & & \big\downarrow\\[2pt]
h' & \longrightarrow & h
\end{array}`}</MD>

      <Exercise num="9.1.E">
        <p>
          Show that a map of representable functors <M>{String.raw`h_W\to h_Z`}</M> is an open
          subfunctor if and only if <M>{String.raw`W\to Z`}</M> is an open embedding, so this indeed
          extends the notion of open embedding to (contravariant) functors (<em>Sch</em>{' '}
          <M>{String.raw`\to`}</M> <em>Sets</em>).
        </p>
      </Exercise>

      <Exercise num="9.1.F" title="the geometric nature of the notion of “open subfunctor”">
        <p>(a) Show that an open subfunctor of an open subfunctor is also an open subfunctor.</p>
        <p>
          (b) Suppose <M>{String.raw`h'\to h`}</M> and <M>{String.raw`h''\to h`}</M> are two open
          subfunctors of <M>{String.raw`h`}</M>. Define the intersection of these two open subfunctors,
          which should also be an open subfunctor of <M>{String.raw`h`}</M>.
        </p>
        <p>
          (c) Suppose <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> are two open subschemes of a
          scheme <M>{String.raw`X`}</M>, so <M>{String.raw`h_U\to h_X`}</M> and{' '}
          <M>{String.raw`h_V\to h_X`}</M> are open subfunctors. Show that the intersection of these two
          open subfunctors is, as you would expect, <M>{String.raw`h_{U\cap V}`}</M>.
        </p>
      </Exercise>

      <Exercise num="9.1.G">
        <p>
          Suppose <M>{String.raw`\alpha\colon X\to Z`}</M> and{' '}
          <M>{String.raw`\beta\colon Y\to Z`}</M> are morphisms of schemes, and{' '}
          <M>{String.raw`U\subset X`}</M>, <M>{String.raw`V\subset Y`}</M>,{' '}
          <M>{String.raw`W\subset Z`}</M> are open embeddings, where <M>{String.raw`U`}</M> and{' '}
          <M>{String.raw`V`}</M> map to <M>{String.raw`W`}</M>. Interpret{' '}
          <M>{String.raw`h_U\times_{h_W}h_V`}</M> as an open subfunctor of{' '}
          <M>{String.raw`h_X\times_{h_Z}h_Y`}</M>. (Hint: given a map{' '}
          <M>{String.raw`h_T\to h_{X\times_Z Y}`}</M>, what open subset of <M>{String.raw`T`}</M>{' '}
          should correspond to <M>{String.raw`U\times_W V`}</M>?)
        </p>
      </Exercise>

      <p>
        A collection <M>{String.raw`h_i`}</M> of open subfunctors of <M>{String.raw`h`}</M> is said to{' '}
        <strong>cover</strong> <M>{String.raw`h`}</M> if for <em>every</em> map{' '}
        <M>{String.raw`h_X\to h`}</M> from a representable subfunctor, the corresponding open subsets{' '}
        <M>{String.raw`U_i\hookrightarrow X`}</M> cover <M>{String.raw`X`}</M>.
      </p>
      <p>
        Given that functors do not have an obvious underlying set (let alone a topology), it is rather
        amazing that we are talking about when one is an “open subset” of another, or when some
        functors “cover” another!
      </p>

      <Exercise num="9.1.H">
        <p>
          Suppose <M>{String.raw`\{Z_i\}_i`}</M> is an affine cover of <M>{String.raw`Z`}</M>,{' '}
          <M>{String.raw`\{X_{ij}\}_j`}</M> is an affine cover of the preimage of{' '}
          <M>{String.raw`Z_i`}</M> in <M>{String.raw`X`}</M>, and <M>{String.raw`\{Y_{ik}\}_k`}</M> is
          an affine cover of the preimage of <M>{String.raw`Z_i`}</M> in <M>{String.raw`Y`}</M>. Show
          that <M>{String.raw`\{h_{X_{ij}}\times_{h_{Z_i}}h_{Y_{ik}}\}_{ijk}`}</M> is an open cover of
          the functor <M>{String.raw`h_X\times_{h_Z}h_Y`}</M>. (Hint: consider a map{' '}
          <M>{String.raw`h_T\to h_X\times_{h_Z}h_Y`}</M>, and extend your solution to Exercise 9.1.G.)
        </p>
      </Exercise>

      <p>
        We now come to a key point: a Zariski sheaf that is “locally representable” must be
        representable:
      </p>

      <Exercise num="9.1.I" title="key">
        <p>
          If a functor <M>{String.raw`h`}</M> is a Zariski sheaf that has an open cover by representable
          functors (“is covered by schemes”), then <M>{String.raw`h`}</M> is representable. (Hint: use
          Exercise 4.4.A to glue together the schemes representing the open subfunctors.)
        </p>
      </Exercise>

      <p>
        This immediately leads to the existence of fibered products as follows. Exercise 9.1.D shows
        that <M>{String.raw`h_X\times_{h_Z}h_Y`}</M> is a Zariski sheaf. But{' '}
        <M>{String.raw`h_{X_{ij}}\times_{h_{Z_i}}h_{Y_{ik}}`}</M> is representable for each{' '}
        <M>{String.raw`i, j, k`}</M> (fibered products of affines over an affine exist, Exercise
        9.1.B), and these functors are an open cover of{' '}
        <M>{String.raw`h_X\times_{h_Z}h_Y`}</M> by Exercise 9.1.H, so by Key Exercise 9.1.I we are
        done.
      </p>
    </Section>
  )
}
