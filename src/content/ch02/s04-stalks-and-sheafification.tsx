import { useState } from 'react'
import {
  M, MD, EqTag, Section, Definition, Example, Exercise, Remark, Env, C, Expand,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * The image of `F(U) -> ∏ F_p`: a tuple of germs comes from a section exactly
 * when it is locally cut out by one section at a time.
 */
function CompatibleGermsWidget() {
  const N = 9
  const [broken, setBroken] = useState(4)
  const [useAll, setUseAll] = useState(false)
  const pts = Array.from({ length: N }, (_, i) => -2 + (4 * i) / (N - 1))
  const compatible = useAll
  const f = (x: number) => Math.sin(1.7 * x)

  return (
    <WidgetFrame
      title="Which tuples of germs are sections?"
      onReset={() => { setBroken(4); setUseAll(false) }}
      caption={
        <>
          A point of <M>{String.raw`\prod_{p \in U} \sF_p`}</M> is just an arbitrary choice
          of one germ per point — nothing ties neighbouring choices together. The tuple is
          a <em>section</em> only when each point has a neighbourhood on which a{' '}
          <em>single</em> element of <M>{String.raw`\sF`}</M> produces all the germs at
          once. Flip the switch to spoil one germ and the tuple leaves the image of{' '}
          <M>{String.raw`\sF(U) \to \prod_p \sF_p`}</M>, even though it is still a perfectly
          good element of the product.
        </>
      }
    >
      <Row>
        <Toggle label="all germs come from one section" value={useAll} onChange={setUseAll} />
        {!useAll && (
          <Slider label="which germ is rogue" value={broken} onChange={setBroken} min={0} max={N - 1} />
        )}
        <Readout label="compatible germs?" value={compatible ? 'yes' : 'no'} />
        <Readout label="in the image of F(U)?" value={compatible ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.8, 1.8]} height={200}>
        <Axes grid />
        <Curve f={f} stroke={compatible ? '#7c3aed' : '#d6d3d1'} width={compatible ? 3 : 2} dash={compatible ? undefined : '4 4'} />
        {pts.map((x, i) => {
          const rogue = !useAll && i === broken
          return (
            <g key={i}>
              <Dot x={x} y={rogue ? f(x) + 0.9 : f(x)} r={4.5} fill={rogue ? '#be123c' : '#7c3aed'} />
              <Seg from={[x, -1.7]} to={[x, 1.7]} stroke="#f5f5f4" />
            </g>
          )
        })}
        {!useAll && <Note x={-2.3} y={1.55} fill="#be123c">this germ agrees with no nearby section</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/** Support of a section: the set of points with nonzero germ, and why it is closed. */
function SupportWidget() {
  const [a, setA] = useState(-0.9)
  const [b, setB] = useState(0.9)
  const lo = Math.min(a, b), hi = Math.max(a, b)
  const bump = (x: number) => {
    if (x <= lo || x >= hi) return 0
    const t = (2 * x - (lo + hi)) / (hi - lo)
    return Math.exp(-1 / (1 - t * t)) * Math.E
  }

  return (
    <WidgetFrame
      title="Supp(s) is closed"
      onReset={() => { setA(-0.9); setB(0.9) }}
      caption={
        <>
          The germ of <M>{String.raw`s`}</M> at <M>{String.raw`p`}</M> is zero exactly when{' '}
          <M>{String.raw`s`}</M> vanishes on a whole neighbourhood of{' '}
          <M>{String.raw`p`}</M> — an <em>open</em> condition. So the complement of{' '}
          <M>{String.raw`\Supp(s)`}</M> is open, i.e. the support is closed. Notice that the
          endpoints of the bump belong to the support even though{' '}
          <M>{String.raw`s`}</M> is zero <em>at</em> them: the germ there is not zero.
        </>
      }
    >
      <Row>
        <Slider label="left edge" value={a} onChange={setA} min={-2.4} max={0} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label="right edge" value={b} onChange={setB} min={0} max={2.4} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="Supp(s)" value={`[${lo.toFixed(1)}, ${hi.toFixed(1)}]`} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-0.6, 1.5]} height={190}>
        <Axes grid />
        <Curve f={bump} stroke="#7c3aed" width={2.5} />
        <Seg from={[lo, -0.35]} to={[hi, -0.35]} stroke="#be123c" width={4} />
        <Dot x={lo} y={0} r={4} hollow fill="#be123c" />
        <Dot x={hi} y={0} r={4} hollow fill="#be123c" />
        <Note x={(lo + hi) / 2} y={-0.55} anchor="middle" fill="#be123c">Supp(s), closed</Note>
        <Note x={-2.5} y={1.35} fill="#57534e">germs vanish identically out here</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Sheafification of the constant presheaf on a space with several components. */
function SheafificationWidget() {
  const [k, setK] = useState(3)
  const [sheafified, setSheafified] = useState(true)
  const sizeS = 2
  const count = sheafified ? Math.pow(sizeS, k) : sizeS
  const blocks = Array.from({ length: k }, (_, i) => i)

  return (
    <WidgetFrame
      title="Sheafify the constant presheaf"
      onReset={() => { setK(3); setSheafified(true) }}
      caption={
        <>
          Take <M>{String.raw`S = \{0,1\}`}</M> and let <M>{String.raw`U`}</M> be a
          disjoint union of <M>{String.raw`k`}</M> intervals. The constant presheaf offers
          only <M>{String.raw`2`}</M> sections over <M>{String.raw`U`}</M>, no matter how
          many pieces there are. Its sheafification — locally constant functions — offers{' '}
          <M>{String.raw`2^k`}</M>, one choice per component. Sheafification does not
          change the stalks; it only repairs which tuples of germs are allowed to be
          sections.
        </>
      }
    >
      <Row>
        <Stepper label="components of U" value={k} onChange={setK} min={1} max={5} />
        <Toggle label="use the sheafification" value={sheafified} onChange={setSheafified} />
        <Readout label="sections over U" value={count} />
        <Readout label="stalk at any point" value="S = {0,1}" />
      </Row>
      <Plot xDomain={[-0.5, 5.5]} yDomain={[-1, 1.6]} height={160}>
        {blocks.map((i) => (
          <g key={i}>
            <Seg from={[i * 1.1, -0.6]} to={[i * 1.1 + 0.8, -0.6]} stroke="#44403c" width={3} />
            <Seg
              from={[i * 1.1, sheafified ? (i % 2 === 0 ? 0.4 : 1.1) : 0.4]}
              to={[i * 1.1 + 0.8, sheafified ? (i % 2 === 0 ? 0.4 : 1.1) : 0.4]}
              stroke="#7c3aed"
              width={3}
            />
          </g>
        ))}
        <Note x={-0.4} y={1.4} fill="#57534e">
          {sheafified ? 'locally constant: each piece chooses freely' : 'constant: one value for everything'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Epimorphism of sheaves = surjection on stalks, which is strictly weaker than
 * surjection on sections. `exp` is the standard witness.
 */
function EpiOnStalksWidget() {
  const [mode, setMode] = useState('annulus')
  const annulus = mode === 'annulus'

  return (
    <WidgetFrame
      title="Surjective on stalks, not on sections"
      onReset={() => setMode('annulus')}
      caption={
        <>
          <M>{String.raw`\exp : \sO_X \to \sO_X^*`}</M> is surjective on every stalk: a
          nonvanishing holomorphic germ at <M>{String.raw`p`}</M> has a logarithm on a
          small disc around <M>{String.raw`p`}</M>. That already makes it an epimorphism of
          sheaves, so <M>{String.raw`\sO_X^*`}</M> is a quotient sheaf of{' '}
          <M>{String.raw`\sO_X`}</M>. But over an annulus the section{' '}
          <M>{String.raw`z`}</M> has no logarithm, so{' '}
          <M>{String.raw`\exp(U) : \sO_X(U) \to \sO_X^*(U)`}</M> is not onto. There is no
          part (c) to Exercise 2.4.O for exactly this reason.
        </>
      }
    >
      <Row>
        <Choice
          label="open set U"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'disc', label: 'a small disc at p' },
            { value: 'annulus', label: 'an annulus around 0' },
          ]}
        />
        <Readout label="exp surjective on O*(U)?" value={annulus ? 'no' : 'yes'} />
        <Readout label="exp surjective on stalks?" value="yes" />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2, 2]} height={190}>
        <Axes grid />
        {annulus ? (
          <>
            <ParamCurve x={(t) => 1.75 * Math.cos(t)} y={(t) => 1.75 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            <ParamCurve x={(t) => 0.6 * Math.cos(t)} y={(t) => 0.6 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            <Note x={-2.9} y={1.7} fill="#be123c">z has no logarithm here</Note>
          </>
        ) : (
          <>
            <ParamCurve x={(t) => 1.4 + 0.6 * Math.cos(t)} y={(t) => 0.6 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            <Dot x={1.4} y={0} r={4} label="p" />
            <Note x={-2.9} y={1.7} fill="#0f766e">a branch of log exists here</Note>
          </>
        )}
        <Dot x={0} y={0} r={5} fill="#be123c" label="0" />
      </Plot>
    </WidgetFrame>
  )
}

/** The two-point discrete space, the standard counterexample factory of 2.4.F. */
function TwoPointCounterexampleWidget() {
  const [sx, setSx] = useState('a')
  const [sy, setSy] = useState('b')
  const differ = sx !== sy

  return (
    <WidgetFrame
      title="Two points, and everything goes wrong"
      onReset={() => { setSx('a'); setSy('b') }}
      caption={
        <>
          Let <M>{String.raw`X = \{x, y\}`}</M> be discrete and let{' '}
          <M>{String.raw`\sF`}</M> be the constant presheaf on a two-element set. Then{' '}
          <M>{String.raw`\sF(X)`}</M> has two elements, but{' '}
          <M>{String.raw`\sF_x = \sF_y`}</M> also has two elements each, and every section
          over <M>{String.raw`X`}</M> has the <em>same</em> germ at{' '}
          <M>{String.raw`x`}</M> as at <M>{String.raw`y`}</M>. So distinct germ data cannot
          be realised, and sections are not determined the way Exercises 2.4.A, 2.4.D and
          2.4.E promise for sheaves. Every counterexample asked for in Exercise 2.4.F lives
          here.
        </>
      }
    >
      <Row>
        <Choice label="germ at x" value={sx} onChange={setSx} options={[{ value: 'a', label: 'a' }, { value: 'b', label: 'b' }]} />
        <Choice label="germ at y" value={sy} onChange={setSy} options={[{ value: 'a', label: 'a' }, { value: 'b', label: 'b' }]} />
        <Readout label="realised by a section of the constant presheaf?" value={differ ? 'no' : 'yes'} />
        <Readout label="realised by a section of the constant sheaf?" value="yes" />
      </Row>
      <Plot xDomain={[-1, 3]} yDomain={[-1, 2]} height={140}>
        <Dot x={0} y={0} r={6} label="x" />
        <Dot x={2} y={0} r={6} label="y" />
        <Note x={0} y={1.1} anchor="middle" fill="#7c3aed">germ {sx}</Note>
        <Note x={2} y={1.1} anchor="middle" fill="#7c3aed">germ {sy}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section24() {
  return (
    <Section num="2.4" title="Properties determined at the level of stalks, and sheafification">
      <p id="n2.4.1">
        <strong>2.4.1. Properties determined by stalks.</strong> We now come to the second
        way of understanding sheaves mentioned at the start of the chapter. In this
        section, we will see that lots of facts about sheaves can be checked “at the level
        of stalks”. This isn’t true for presheaves, and reflects the local nature of
        sheaves. We will see that sections and morphisms are determined “by their stalks”,
        and the property of a morphism being an isomorphism may be checked at stalks. (The
        last one is the trickiest.)
      </p>

      <Exercise num="2.4.A" title="important easy: sections are determined by germs">
        <p>
          Prove that a section of a sheaf of sets is determined by its germs, i.e., the
          natural map
        </p>
        <EqTag tag="2.4.1.1">{String.raw`\sF(U) \longrightarrow \prod_{p \in U} \sF_p`}</EqTag>
        <p>
          is injective. Hint 1: you won’t use the gluability axiom, so this is true for
          separated presheaves. Hint 2: it is false for presheaves in general, see Exercise
          2.4.F, so you will use the identity axiom. (Your proof will also apply to sheaves
          of groups, rings, etc. — to categories of “sets with additional structure”. The
          same is true of many exercises in this section.)
        </p>
      </Exercise>

      <Definition num="2.4.2" title="support of a section">
        <p>
          This motivates a concept we will find useful later. Suppose{' '}
          <M>{String.raw`\sF`}</M> is a sheaf (or indeed separated presheaf) of abelian
          groups on <M>{String.raw`X`}</M>, and <M>{String.raw`s`}</M> is a global section
          of <M>{String.raw`\sF`}</M>. Then let the <strong>support</strong> of{' '}
          <M>{String.raw`s`}</M>, denoted <M>{String.raw`\Supp(s)`}</M>, be the points{' '}
          <M>{String.raw`p`}</M> of <M>{String.raw`X`}</M> where <M>{String.raw`s`}</M> has
          a nonzero germ:
        </p>
        <MD>{String.raw`\Supp(s) := \{p \in X : s_p \neq 0 \text{ in } \sF_p\}.`}</MD>
        <p>
          We think of this as the subset of <M>{String.raw`X`}</M> where “the section{' '}
          <M>{String.raw`s`}</M> lives” — the complement is the locus where{' '}
          <M>{String.raw`s`}</M> is the <M>{String.raw`0`}</M>-section. We could define
          this even if <M>{String.raw`\sF`}</M> is a presheaf, but without the inclusion of
          Exercise 2.4.A, we could have the strange situation where we have a nonzero
          section that “lives nowhere” (because it is <M>{String.raw`0`}</M> “near every
          point”, i.e., is <M>{String.raw`0`}</M> in every stalk).
        </p>
      </Definition>

      <Exercise num="2.4.B" title="the support of a section is closed">
        <p>
          Show that <M>{String.raw`\Supp(s)`}</M> is a{' '}
          <C id="closed-set">closed subset</C> of <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Why the support has to be closed">
        <SupportWidget />
      </Expand>

      <p>
        Exercise 2.4.A suggests an important question: which elements of the right side of
        (2.4.1.1) are in the image of the left side?
      </p>

      <p id="n2.4.3">
        <strong>2.4.3. Important definition.</strong> We say that an element{' '}
        <M>{String.raw`\prod_{p \in U} s_p`}</M> of the right side{' '}
        <M>{String.raw`\prod_{p \in U} \sF_p`}</M> of (2.4.1.1) consists of{' '}
        <strong>compatible germs</strong> if for all <M>{String.raw`p \in U`}</M>, there is
        some representative
      </p>

      <MD>{String.raw`(U_p \text{ open in } U,\ \tilde s_p \in \sF(U_p))`}</MD>

      <p>
        for <M>{String.raw`s_p`}</M> (where <M>{String.raw`p \in U_p \subset U`}</M>) such
        that the germ of <M>{String.raw`\tilde s_p`}</M> at all{' '}
        <M>{String.raw`q \in U_p`}</M> is <M>{String.raw`s_q`}</M>. Equivalently, there is
        an open cover <M>{String.raw`\{U_i\}`}</M> of <M>{String.raw`U`}</M>, and sections{' '}
        <M>{String.raw`f_i \in \sF(U_i)`}</M>, such that if{' '}
        <M>{String.raw`p \in U_i`}</M>, then <M>{String.raw`s_p`}</M> is the germ of{' '}
        <M>{String.raw`f_i`}</M> at <M>{String.raw`p`}</M>. Clearly any section{' '}
        <M>{String.raw`s`}</M> of <M>{String.raw`\sF`}</M> over <M>{String.raw`U`}</M>{' '}
        gives a choice of compatible germs for <M>{String.raw`U`}</M>.
      </p>

      <Exercise num="2.4.C" title="important">
        <p>
          Prove that any choice of compatible germs for a sheaf of sets{' '}
          <M>{String.raw`\sF`}</M> over <M>{String.raw`U`}</M> is the image of a section of{' '}
          <M>{String.raw`\sF`}</M> over <M>{String.raw`U`}</M>. (Hint: you will use
          gluability.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Break one germ and leave the image">
        <p>
          “Compatible germs” is the exact repair the product{' '}
          <M>{String.raw`\prod_p \sF_p`}</M> needs. The product is far too big; the
          compatibility condition cuts it back down to the sections, and gluability is what
          guarantees nothing is left over.
        </p>
        <CompatibleGermsWidget />
      </Expand>

      <p>
        We have thus completely described the image of (2.4.1.1), in a way that we will
        find useful.
      </p>

      <Remark num="2.4.4">
        <p>
          This perspective motivates the agricultural terminology “sheaf”: it is (the data
          of) a bunch of stalks, bundled together appropriately.
        </p>
      </Remark>

      <p>
        Now we throw morphisms into the mix. Recall Exercise 2.3.A: morphisms of
        (pre)sheaves induce morphisms of stalks.
      </p>

      <Exercise num="2.4.D" title="morphisms are determined by stalks">
        <p>
          If <M>{String.raw`\varphi_1`}</M> and <M>{String.raw`\varphi_2`}</M> are
          morphisms from a presheaf of sets <M>{String.raw`\sF`}</M> to a sheaf of sets{' '}
          <M>{String.raw`\sG`}</M> that induce the same maps on each stalk, show that{' '}
          <M>{String.raw`\varphi_1 = \varphi_2`}</M>. Hint: consider the following diagram.
        </p>
        <EqTag tag="2.4.4.1">{String.raw`
\begin{array}{ccc}
\sF(U) & \longrightarrow & \sG(U) \\
\big\downarrow & & \big\downarrow \\
\prod_{p \in U} \sF_p & \longrightarrow & \prod_{p \in U} \sG_p
\end{array}`}</EqTag>
      </Exercise>

      <Exercise num="2.4.E" title="tricky: isomorphisms are determined by stalks">
        <p>
          Show that a morphism of sheaves of sets is an isomorphism if and only if it
          induces an isomorphism of all stalks. Hint: Use (2.4.4.1). Once you have
          injectivity, show surjectivity, perhaps using Exercise 2.4.C, or gluability in
          some other way; this is more subtle. Note: this question does not say that if two
          sheaves have isomorphic stalks, then they are isomorphic.
        </p>
      </Exercise>

      <Exercise num="2.4.F">
        <p>(a) Show that Exercise 2.4.A is false for general presheaves.</p>
        <p>(b) Show that Exercise 2.4.D is false for general presheaves.</p>
        <p>(c) Show that Exercise 2.4.E is false for general presheaves.</p>
        <p>
          (General hint for finding counterexamples of this sort: consider a 2-point space
          with the discrete topology.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The two-point counterexample factory">
        <TwoPointCounterexampleWidget />
      </Expand>

      <p id="n2.4.5">
        <strong>2.4.5. Sheafification.</strong>
      </p>

      <p>
        Every sheaf is a presheaf (and indeed by definition sheaves on{' '}
        <M>{String.raw`X`}</M> form a full subcategory of the category of presheaves on{' '}
        <M>{String.raw`X`}</M>). Just as <C id="groupification">groupification</C> (§1.5.3)
        gives an abelian group that best approximates an abelian semigroup,{' '}
        <C id="sheafification">sheafification</C> gives the sheaf that best approximates a
        presheaf, with an analogous universal property. (One possible example to keep in
        mind is the sheafification of the presheaf of holomorphic functions admitting a
        square root on <M>{String.raw`\C`}</M> with the classical topology. See also the
        exponential exact sequence, Exercise 2.4.10.)
      </p>

      <Definition num="2.4.6">
        <p>
          If <M>{String.raw`\sF`}</M> is a presheaf on <M>{String.raw`X`}</M>, then a
          morphism of presheaves{' '}
          <M>{String.raw`\mathrm{sh} : \sF \to \sF^{\mathrm{sh}}`}</M> on{' '}
          <M>{String.raw`X`}</M> is a <strong>sheafification</strong> of{' '}
          <M>{String.raw`\sF`}</M> if <M>{String.raw`\sF^{\mathrm{sh}}`}</M> is a sheaf,
          and for any sheaf <M>{String.raw`\sG`}</M>, and any presheaf morphism{' '}
          <M>{String.raw`g : \sF \to \sG`}</M>, there exists a unique morphism of sheaves{' '}
          <M>{String.raw`f : \sF^{\mathrm{sh}} \to \sG`}</M> making the diagram
        </p>
        <MD>{String.raw`
\begin{array}{ccc}
\sF & \xrightarrow{\ \mathrm{sh}\ } & \sF^{\mathrm{sh}} \\
 & \searrow{\scriptstyle g} & \big\downarrow{\scriptstyle f} \\
 & & \sG
\end{array}`}</MD>
        <p>commute.</p>
      </Definition>

      <p>
        We still have to show that it exists. The following two exercises require existence
        (which we will show shortly), but not the details of the construction.
      </p>

      <Exercise num="2.4.G">
        <p>
          Show that sheafification is unique up to unique isomorphism, assuming it exists.
          Show that if <M>{String.raw`\sF`}</M> is a sheaf, then the sheafification is{' '}
          <M>{String.raw`\id : \sF \to \sF`}</M>. (This should be second nature by now.)
        </p>
      </Exercise>

      <Exercise num="2.4.H" title="easy: sheafification is a functor">
        <p>
          Assume for now that sheafification exists. Use the universal property to show
          that for any morphism of presheaves{' '}
          <M>{String.raw`\varphi : \sF \to \sG`}</M>, we get a natural induced morphism of
          sheaves{' '}
          <M>{String.raw`\varphi^{\mathrm{sh}} : \sF^{\mathrm{sh}} \to \sG^{\mathrm{sh}}`}</M>
          . Show that sheafification is a functor from presheaves on{' '}
          <M>{String.raw`X`}</M> to sheaves on <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <Env kind="construction" num="2.4.7">
        <p>
          We next show that any presheaf of sets (or groups, rings, etc.) has a
          sheafification. Suppose <M>{String.raw`\sF`}</M> is a presheaf. Define{' '}
          <M>{String.raw`\sF^{\mathrm{sh}}`}</M> by defining{' '}
          <M>{String.raw`\sF^{\mathrm{sh}}(U)`}</M> as the set of “compatible germs” of the
          presheaf <M>{String.raw`\sF`}</M> over <M>{String.raw`U`}</M>. Explicitly:
        </p>
        <MD>{String.raw`
\begin{aligned}
\sF^{\mathrm{sh}}(U) \ :=\ & \{(f_p \in \sF_p)_{p \in U} : \text{for all } p \in U, \text{ there exists an open} \\
& \ \ \text{neighborhood } V \text{ of } p, \text{ contained in } U, \\
& \ \ \text{and } s \in \sF(V) \text{ with } s_q = f_q \text{ for all } q \in V\}.
\end{aligned}`}</MD>
        <p>
          Here <M>{String.raw`s_q`}</M> means the germ of <M>{String.raw`s`}</M> at{' '}
          <M>{String.raw`q`}</M> — the image of <M>{String.raw`s`}</M> in the stalk{' '}
          <M>{String.raw`\sF_q`}</M>.
        </p>
      </Env>

      <Expand kind="widget" title="Sheafification, watched on the constant presheaf">
        <p>
          Sheafification leaves every stalk exactly as it was and changes only which
          collections of germs are allowed to count as sections. On a connected space it
          does nothing at all to the constant presheaf; the moment the space falls apart it
          has work to do.
        </p>
        <SheafificationWidget />
      </Expand>

      <Exercise num="2.4.I" title="easy">
        <p>
          Show that <M>{String.raw`\sF^{\mathrm{sh}}`}</M> (using the tautological
          restriction maps) forms a sheaf.
        </p>
      </Exercise>

      <Exercise num="2.4.J" title="easy">
        <p>
          Describe a natural map of presheaves{' '}
          <M>{String.raw`\mathrm{sh} : \sF \to \sF^{\mathrm{sh}}`}</M>.
        </p>
      </Exercise>

      <Exercise num="2.4.K">
        <p>
          Show that the map <M>{String.raw`\mathrm{sh}`}</M> satisfies the universal
          property of sheafification (Definition 2.4.6). (This is easier than you might
          fear.)
        </p>
      </Exercise>

      <Exercise num="2.4.L" title="useful, not just for category-lovers">
        <p>
          Show that the sheafification functor is{' '}
          <C id="adjoint-functor">left-adjoint</C> to the forgetful functor from sheaves on{' '}
          <M>{String.raw`X`}</M> to presheaves on <M>{String.raw`X`}</M>. This is not
          difficult — it is largely a restatement of the universal property. But it lets
          you use results from §1.6.12, and can “explain” why you don’t need to sheafify
          when taking kernel (why the presheaf kernel is already the sheaf kernel), and why
          you need to sheafify when taking cokernel and (soon, in Exercise 2.6.J){' '}
          <M>{String.raw`\otimes`}</M>.
        </p>
      </Exercise>

      <Exercise num="2.4.M">
        <p>
          Show <M>{String.raw`\sF \to \sF^{\mathrm{sh}}`}</M> induces an isomorphism of
          stalks. (Possible hint: Use the concrete description of the stalks. Another
          possibility once you read Remark 2.7.3: judicious use of adjoints.)
        </p>
      </Exercise>

      <p>
        As a reality check, you may want to verify that “the sheafification of a constant
        presheaf is the corresponding constant sheaf” (see §2.2.10): if{' '}
        <M>{String.raw`X`}</M> is a topological space and <M>{String.raw`S`}</M> is a set,
        then <M>{String.raw`(\underline{S}^{\mathrm{pre}})^{\mathrm{sh}}`}</M> may be
        naturally identified with <M>{String.raw`\underline{S}`}</M>.
      </p>

      <Remark num="2.4.8" star={1}>
        <p>
          The “space of sections” (or “espace étalé”) construction (§2.2.11) yields a
          different-sounding description of sheafification which may be preferred by some
          readers. The main idea is identical: if <M>{String.raw`\sF`}</M> is a presheaf,
          let <M>{String.raw`\mathbf{F}`}</M> be the space of sections (or espace étalé) of{' '}
          <M>{String.raw`\sF`}</M>. You may wish to show that if{' '}
          <M>{String.raw`\sF`}</M> is a presheaf, the sheaf of sections of{' '}
          <M>{String.raw`\mathbf{F} \to X`}</M> (defined in Exercise 2.2.G(a)) is the
          sheafification of <M>{String.raw`\sF`}</M>. Exercise 2.2.E may be interpreted as
          an example of this construction. The “space of sections” construction of the
          sheafification is essentially the same as Construction 2.4.7.
        </p>
      </Remark>

      <p id="n2.4.9">
        <strong>2.4.9. Subsheaves and quotient sheaves.</strong>
      </p>

      <p>
        We now discuss subsheaves and quotient sheaves from the perspective of stalks.
      </p>

      <Exercise num="2.4.N">
        <p>
          Suppose <M>{String.raw`\varphi : \sF \to \sG`}</M> is a morphism of sheaves of
          sets on a topological space <M>{String.raw`X`}</M>. Show that the following are
          equivalent.
        </p>
        <p>
          (a) <M>{String.raw`\varphi`}</M> is a{' '}
          <C id="monomorphism">monomorphism</C> in the category of sheaves.
        </p>
        <p>
          (b) <M>{String.raw`\varphi`}</M> is injective on the level of stalks:{' '}
          <M>{String.raw`\varphi_p : \sF_p \to \sG_p`}</M> is injective for all{' '}
          <M>{String.raw`p \in X`}</M>.
        </p>
        <p>
          (c) <M>{String.raw`\varphi`}</M> is injective on the level of open sets:{' '}
          <M>{String.raw`\varphi(U) : \sF(U) \to \sG(U)`}</M> is injective for all open{' '}
          <M>{String.raw`U \subset X`}</M>.
        </p>
        <p>
          (Possible hints: for (b) implies (a), recall that morphisms are determined by
          stalks, Exercise 2.4.D. For (a) implies (c), use the “indicator sheaf” with one
          section over every open set contained in <M>{String.raw`U`}</M>, and no section
          over any other open set.) If these conditions hold, we say that{' '}
          <M>{String.raw`\sF`}</M> is a <strong>subsheaf</strong> of{' '}
          <M>{String.raw`\sG`}</M> (where the “inclusion” <M>{String.raw`\varphi`}</M> is
          sometimes left implicit).
        </p>
      </Exercise>

      <p>
        (You may later wish to extend your solution to Exercise 2.4.N to show that for any
        morphism of presheaves, if all maps of sections are injective, then all stalk maps
        are injective. And furthermore, if <M>{String.raw`\varphi : \sF \to \sG`}</M> is a
        morphism from a separated presheaf to an arbitrary presheaf, then injectivity on
        the level of stalks implies that <M>{String.raw`\varphi`}</M> is a monomorphism in
        the category of presheaves. This is useful in some approaches to Exercise 2.6.C.)
      </p>

      <Exercise num="2.4.O">
        <p>
          Continuing the notation of the previous exercise, show that the following are
          equivalent.
        </p>
        <p>
          (a) <M>{String.raw`\varphi`}</M> is an{' '}
          <C id="epimorphism">epimorphism</C> in the category of sheaves.
        </p>
        <p>
          (b) <M>{String.raw`\varphi`}</M> is surjective on the level of stalks:{' '}
          <M>{String.raw`\varphi_p : \sF_p \to \sG_p`}</M> is surjective for all{' '}
          <M>{String.raw`p \in X`}</M>.
        </p>
        <p>(Possible hint: use a skyscraper sheaf.)</p>
        <p>
          If these conditions hold, we say that <M>{String.raw`\sG`}</M> is a{' '}
          <strong>quotient sheaf</strong> of <M>{String.raw`\sF`}</M>.
        </p>
      </Exercise>

      <p>
        Thus monomorphisms and epimorphisms — subsheafiness and quotient sheafiness — can
        be checked at the level of stalks.
      </p>

      <p>
        Both exercises generalize readily to sheaves with values in any reasonable category,
        where “injective” is replaced by “monomorphism” and “surjective” is replaced by
        “epimorphism”.
      </p>

      <p>
        Notice that there was no part (c) to Exercise 2.4.O, and Example 2.4.10 shows why.
        (But there is a version of (c) that implies (a) and (b): surjectivity on all open
        sets in the base of a topology implies that the corresponding map of sheaves is an
        epimorphism, Exercise 2.5.E.)
      </p>

      <Example num="2.4.10" title="cf. Exercise 2.3.J">
        <p>
          Let <M>{String.raw`X = \C`}</M> with the classical topology, and define{' '}
          <M>{String.raw`\sO_X`}</M> to be the sheaf of holomorphic functions, and{' '}
          <M>{String.raw`\sO_X^*`}</M> to be the sheaf of invertible (nowhere zero)
          holomorphic functions. This is a sheaf of abelian groups under multiplication. We
          have maps of sheaves
        </p>
        <EqTag tag="2.4.10.1">{String.raw`0 \longrightarrow \underline{\Z} \xrightarrow{\ \times 2\pi i\ } \sO_X \xrightarrow{\ \exp\ } \sO_X^* \longrightarrow 1`}</EqTag>
        <p>
          where <M>{String.raw`\underline{\Z}`}</M> is the constant sheaf associated to{' '}
          <M>{String.raw`\Z`}</M>. (You can figure out what the sheaves{' '}
          <M>{String.raw`0`}</M> and <M>{String.raw`1`}</M> mean; they are isomorphic, and
          are written in this way for reasons that may be clear.) We will soon interpret
          this as an exact sequence of sheaves of abelian groups (the{' '}
          <strong>exponential exact sequence</strong>, see Exercise 2.6.E), although we
          don’t yet have the language to do so.
        </p>
      </Example>

      <Exercise num="2.4.P" title="enlightening">
        <p>
          Show that <M>{String.raw`\exp : \sO_X \to \sO_X^*`}</M> describes{' '}
          <M>{String.raw`\sO_X^*`}</M> as a quotient sheaf of{' '}
          <M>{String.raw`\sO_X`}</M>. Find an open set on which this map is not surjective.
        </p>
      </Exercise>

      <Expand kind="widget" title="Epimorphism of sheaves ≠ surjective on sections">
        <EpiOnStalksWidget />
      </Expand>

      <p>
        This is a great example to get a sense of what “surjectivity” means for sheaves:
        nowhere vanishing holomorphic functions have logarithms locally, but they need not
        globally.
      </p>
    </Section>
  )
}
