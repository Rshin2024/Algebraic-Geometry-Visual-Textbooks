import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, Definition, Remark, RunIn, Cite,
  WidgetFrame, Row, Slider, Choice, Readout, Toggle,
  Plot, Axes, ParamCurve, Seg, Dot, Note, Curve,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * Glue a rank-1 bundle on a circle from two trivializing arcs.  The two
 * components of the overlap each carry a transition function, here allowed
 * only the values +1 and -1; the product decides trivial versus Möbius.
 */
function TransitionGluingWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  const [showFibres, setShowFibres] = useState(true)
  const twisted = a * b < 0
  const R = 1.55
  const h = (t: number) => 0.5 * (twisted ? Math.cos(t / 2) : 1)
  const fibres = Array.from({ length: 33 }, (_, i) => (i * 2 * Math.PI) / 32)

  return (
    <WidgetFrame
      title="Glue a line bundle from transition functions"
      onReset={() => { setA(1); setB(1); setShowFibres(true) }}
      caption={
        <>
          Two arcs <M>{String.raw`U_1, U_2`}</M> cover the circle, and their
          intersection has two components. Each component carries a transition
          function <M>{String.raw`T_{12}`}</M>, here allowed only the values{' '}
          <M>{String.raw`\pm 1`}</M>. The bundle is trivial exactly when the two
          signs multiply to <M>{String.raw`+1`}</M>; otherwise the fibres come
          back reversed and every global section is forced to vanish somewhere.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`T_{12}`}</M>}
          value={a > 0 ? 'p' : 'm'}
          onChange={(v) => setA(v === 'p' ? 1 : -1)}
          options={[{ value: 'p', label: '+1 on the right overlap' }, { value: 'm', label: '−1' }]}
        />
        <Choice
          label={<M>{String.raw`T_{12}`}</M>}
          value={b > 0 ? 'p' : 'm'}
          onChange={(v) => setB(v === 'p' ? 1 : -1)}
          options={[{ value: 'p', label: '+1 on the left overlap' }, { value: 'm', label: '−1' }]}
        />
        <Toggle label="show fibres" value={showFibres} onChange={setShowFibres} />
      </Row>
      <Row>
        <Readout label="bundle" value={twisted ? 'Möbius (nontrivial)' : 'trivial'} />
        <Readout label="nowhere-zero global section" value={twisted ? 'none' : 'exists'} />
        <Readout label="forced zeros" value={twisted ? '≥ 1' : '0'} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.4, 2.4]} height={300}>
        <ParamCurve
          x={(t) => R * Math.cos(t)} y={(t) => R * Math.sin(t)}
          t0={0} t1={2 * Math.PI} stroke="#a8a29e" width={1.2} dash="4 3"
        />
        {showFibres && fibres.map((t, i) => (
          <Seg
            key={i}
            from={[(R - h(t)) * Math.cos(t), (R - h(t)) * Math.sin(t)]}
            to={[(R + h(t)) * Math.cos(t), (R + h(t)) * Math.sin(t)]}
            stroke="#c4b5fd" width={1}
          />
        ))}
        <ParamCurve
          x={(t) => (R + h(t)) * Math.cos(t)} y={(t) => (R + h(t)) * Math.sin(t)}
          t0={0} t1={2 * Math.PI} stroke="#7c3aed" width={2}
        />
        <ParamCurve
          x={(t) => (R - h(t)) * Math.cos(t)} y={(t) => (R - h(t)) * Math.sin(t)}
          t0={0} t1={2 * Math.PI} stroke="#7c3aed" width={2}
        />
        <ParamCurve
          x={(t) => 2.3 * Math.cos(t)} y={(t) => 2.3 * Math.sin(t)}
          t0={0.25} t1={Math.PI - 0.25} stroke="#0d9488" width={3}
        />
        <ParamCurve
          x={(t) => 2.3 * Math.cos(t)} y={(t) => 2.3 * Math.sin(t)}
          t0={Math.PI + 0.25} t1={2 * Math.PI - 0.25} stroke="#b45309" width={3}
        />
        <Note x={-0.35} y={2.0} fill="#0d9488">U₁</Note>
        <Note x={-0.35} y={-2.25} fill="#b45309">U₂</Note>
        <Dot x={2.3} y={0} r={3} fill="#1c1917" label={a > 0 ? '+1' : '−1'} />
        <Dot x={-2.3} y={0} r={3} fill="#1c1917" label={b > 0 ? '+1' : '−1'} labelDx={-22} />
      </Plot>
    </WidgetFrame>
  )
}

/** Multiplication by the coordinate on the trivial line bundle: rank jumps. */
function RankJumpWidget() {
  const [t, setT] = useState(1)
  const rank = Math.abs(t) < 1e-9 ? 0 : 1
  return (
    <WidgetFrame
      title="A map of line bundles that jumps rank"
      onReset={() => setT(1)}
      caption={
        <>
          The map <M>{String.raw`\times t`}</M> from the trivial line bundle on
          the line to itself is an isomorphism on every fibre except the one over
          the origin, where it is zero. Slide the point through <M>{String.raw`0`}</M>:
          the rank of the fibre map drops, so neither the kernel nor the cokernel
          is a bundle.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="fibre map" value={`× ${t.toFixed(2)}`} />
        <Readout label="rank" value={rank} />
        <Readout label="dim ker" value={1 - rank} />
        <Readout label="dim coker" value={1 - rank} />
      </Row>
      <Plot xDomain={[-2.3, 2.3]} yDomain={[-2.3, 2.3]} height={230}>
        <Axes grid xLabel="t" yLabel="fibre" />
        <Curve f={(x) => x} stroke="#7c3aed" />
        <Seg from={[t, 0]} to={[t, t]} stroke="#0d9488" width={2.5} arrow />
        <Dot x={t} y={0} r={3.5} />
        <Note x={-2.1} y={2.0}>image of the section 1 under ×t</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Ranks of the constructions of §13.1.6 on locally free sheaves. */
function LocallyFreeRankWidget() {
  const [m, setM] = useState(2)
  const [n, setN] = useState(3)
  return (
    <WidgetFrame
      title="Ranks of the constructions of Exercises 13.1.B–13.1.G"
      onReset={() => { setM(2); setN(3) }}
      caption={
        <>
          Every construction here is local, so it is enough to watch what it does
          to <M>{String.raw`\sO^{\oplus m}`}</M> and <M>{String.raw`\sO^{\oplus n}`}</M>.
          Notice that the rank-1 sheaves are exactly the ones that survive
          tensoring back to <M>{String.raw`\sO_X`}</M> — those are the elements of{' '}
          <M>{String.raw`\Pic X`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\rank \sF = m`}</M>} value={m} onChange={setM} min={1} max={6} />
        <Slider label={<M>{String.raw`\rank \sG = n`}</M>} value={n} onChange={setN} min={1} max={6} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\rank \Hom(\sF,\sG)`}</M>} value={m * n} />
        <Readout label={<M>{String.raw`\rank (\sF \otimes \sG)`}</M>} value={m * n} />
        <Readout label={<M>{String.raw`\rank \sF^\vee`}</M>} value={m} />
        <Readout label={<M>{String.raw`\rank (\sF \otimes \sF^\vee)`}</M>} value={m * m} />
      </Row>
      <Row>
        <Readout label="invertible?" value={m === 1 ? 'yes — a class in Pic X' : 'no'} />
        <Readout label={<M>{String.raw`\sF \otimes \sF^\vee \iso \sO_X`}</M>} value={m === 1 ? 'true' : 'false in general'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S01() {
  return (
    <Section num="13.1" title="Vector bundles and locally free sheaves">
      <p>
        We recall somewhat more precisely the notion of <C id="vector-bundle">vector bundles</C> on{' '}
        <C id="manifold">manifolds</C>. Arithmetically-minded readers shouldn’t tune out: for example,{' '}
        <C id="fractional-ideal">fractional ideals</C> of the <C id="ring-of-integers">ring of integers</C> in a{' '}
        <C id="number-field">number field</C> (defined in §9.7.1) turn out to be an example of a “line bundle on a
        smooth curve” (Exercise 13.1.M).
      </p>
      <p>
        A <strong>rank <M>{String.raw`n`}</M> vector bundle on a manifold</strong> <M>{String.raw`M`}</M> is a map{' '}
        <M>{String.raw`\pi\colon V \to M`}</M> with the structure of an <M>{String.raw`n`}</M>-dimensional real
        vector space on <M>{String.raw`\pi^{-1}(x)`}</M> for each point <M>{String.raw`x \in M`}</M>, such that for
        every <M>{String.raw`x \in M`}</M>, there is an open neighborhood <M>{String.raw`U`}</M> and a{' '}
        <C id="homeomorphism">homeomorphism</C>
      </p>
      <MD>{String.raw`\phi\colon U \times \R^n \to \pi^{-1}(U)`}</MD>
      <p>over <M>{String.raw`U`}</M> (so that the diagram</p>
      <EqTag tag="13.1.0.1">{String.raw`
\begin{array}{ccc}
\pi^{-1}(U) & \xleftarrow{\ \ \cong\ \ } & U \times \R^n\\[2pt]
{\scriptstyle \pi|_{\pi^{-1}(U)}}\searrow & & \swarrow{\scriptstyle \text{projection to first factor}}\\[2pt]
 & U &
\end{array}`}</EqTag>
      <p>
        commutes) that is an isomorphism of vector spaces over each <M>{String.raw`x \in U`}</M>. An isomorphism
        (13.1.0.1) is called a <strong>trivialization over <M>{String.raw`U`}</M></strong>.
      </p>
      <p>
        We call <M>{String.raw`n`}</M> the <strong>rank</strong> of the vector bundle. A rank 1 vector bundle is
        called a <strong><C id="line-bundle">line bundle</C></strong>. (It can also be convenient to be agnostic
        about the rank of the vector bundle, so it can have different ranks on different{' '}
        <C id="connected-component">connected components</C>. It is also sometimes convenient to consider
        infinite-rank vector bundles.)
      </p>

      <p>
        <RunIn>13.1.1. Transition functions.</RunIn>
        Given trivializations over <M>{String.raw`U_1`}</M> and <M>{String.raw`U_2`}</M>, over their intersection,
        the two trivializations must be related by an element <M>{String.raw`T_{12}`}</M> of{' '}
        <M>{String.raw`GL_n`}</M> with entries consisting of functions on <M>{String.raw`U_1 \cap U_2`}</M>. If{' '}
        <M>{String.raw`\{U_i\}`}</M> is a cover of <M>{String.raw`M`}</M>, and we are given trivializations over
        each <M>{String.raw`U_i`}</M>, then the <M>{String.raw`\{T_{ij}\}`}</M> must satisfy the{' '}
        <strong><C id="cocycle-condition">cocycle condition</C></strong>:
      </p>
      <EqTag tag="13.1.1.1">{String.raw`T_{jk}|_{U_i \cap U_j \cap U_k} \circ T_{ij}|_{U_i \cap U_j \cap U_k} = T_{ik}|_{U_i \cap U_j \cap U_K}.`}</EqTag>
      <p>
        (This implies <M>{String.raw`T_{ij} = T_{ji}^{-1}`}</M>.) The data of the <M>{String.raw`T_{ij}`}</M> are
        called <strong>transition functions</strong> (or <em>transition matrices</em>) for the trivialization.
      </p>
      <p>
        This is reversible: given the data of a cover <M>{String.raw`\{U_i\}`}</M> and transition functions{' '}
        <M>{String.raw`T_{ij}`}</M>, we can recover the vector bundle (up to unique isomorphism) by “gluing
        together the various <M>{String.raw`U_i \times \R^n`}</M> along <M>{String.raw`U_i \cap U_j`}</M> using{' '}
        <M>{String.raw`T_{ij}`}</M>”.
      </p>

      <Expand kind="widget" title="Turn the crank: two arcs, two signs, and a Möbius strip">
        <p>
          The reversal in the last paragraph is the whole mechanism. Nothing about a bundle is remembered except
          the cover and the matrices on the overlaps — so on a circle covered by two arcs, whose intersection has
          two components, a rank 1 bundle is nothing more than a choice of an invertible function on each of the
          two overlap components. Restricting those functions to <M>{String.raw`\pm 1`}</M>, there are exactly two
          bundles: the trivial one, and the Möbius strip.
        </p>
        <TransitionGluingWidget />
      </Expand>

      <p>
        <RunIn>13.1.2. The sheaf of sections.</RunIn>
        Fix a rank <M>{String.raw`n`}</M> vector bundle <M>{String.raw`V \to M`}</M>. The <C id="sheaf">sheaf</C>{' '}
        of sections <M>{String.raw`\sF`}</M> of <M>{String.raw`V`}</M> (Exercise 2.2.G) is an{' '}
        <C id="o-module"><M>{String.raw`\sO_M`}</M>-module</C> — given any open set <M>{String.raw`U`}</M>, we can
        multiply a section over <M>{String.raw`U`}</M> by a function on <M>{String.raw`U`}</M> and get another
        section.
      </p>
      <p>
        Moreover, given a trivialization over <M>{String.raw`U`}</M>, the sections over <M>{String.raw`U`}</M> are
        naturally identified with <M>{String.raw`n`}</M>-tuples of functions of <M>{String.raw`U`}</M>.
      </p>
      <MD>{String.raw`
\begin{array}{c}
U \times \R^n\\
{\scriptstyle \pi}\Big\downarrow\ \ \Big\uparrow{\scriptstyle \ n\text{-tuple of functions}}\\
U
\end{array}`}</MD>
      <p>
        Thus given a trivialization, over each open set <M>{String.raw`U_i`}</M>, we have an isomorphism{' '}
        <M>{String.raw`\sF|_{U_i} \iso \sO_{U_i}^{\oplus n}`}</M>. We say that such an <M>{String.raw`\sF`}</M> is
        a <strong><C id="locally-free-sheaf">locally free sheaf of rank <M>{String.raw`n`}</M></C></strong>. (A
        sheaf <M>{String.raw`\sF`}</M> is <strong>free of rank <M>{String.raw`n`}</M></strong>, or sometimes{' '}
        <em>trivial of rank <M>{String.raw`n`}</M></em>, if <M>{String.raw`\sF \iso \sO^{\oplus n}`}</M>.)
      </p>

      <p>
        <RunIn>13.1.3. Transition functions for the sheaf of sections.</RunIn>
        Suppose we have a vector bundle on <M>{String.raw`M`}</M>, along with a trivialization over an open cover{' '}
        <M>{String.raw`U_i`}</M>. Suppose we have a section of the vector bundle over <M>{String.raw`M`}</M>.
        (This discussion will apply with <M>{String.raw`M`}</M> replaced by any open subset.) Then over each{' '}
        <M>{String.raw`U_i`}</M>, the section corresponds to an <M>{String.raw`n`}</M>-tuple functions over{' '}
        <M>{String.raw`U_i`}</M>, say <M>{String.raw`\vec{s}^{\,i}`}</M>.
      </p>

      <Exercise num="13.1.A">
        <p>
          Show that over <M>{String.raw`U_i \cap U_j`}</M>, the vector-valued function{' '}
          <M>{String.raw`\vec{s}^{\,i}`}</M> is related to <M>{String.raw`\vec{s}^{\,j}`}</M> by the (same)
          transition functions: <M>{String.raw`T_{ij}\vec{s}^{\,i} = \vec{s}^{\,j}`}</M>. (Don’t do this too
          quickly — make sure your <M>{String.raw`i`}</M>’s and <M>{String.raw`j`}</M>’s are on the correct side.)
        </p>
      </Exercise>

      <p>
        Given a locally free sheaf <M>{String.raw`\sF`}</M> with rank <M>{String.raw`n`}</M>, and a trivializing
        open neighborhood of <M>{String.raw`\sF`}</M> (an open cover <M>{String.raw`\{U_i\}`}</M> such that over
        each <M>{String.raw`U_i`}</M>, <M>{String.raw`\sF|_{U_i} \iso \sO_{U_i}^{\oplus n}`}</M> as{' '}
        <M>{String.raw`\sO`}</M>-modules), we have transition functions{' '}
        <M>{String.raw`T_{ij} \in GL_n(\sO(U_i \cap U_j))`}</M> satisfying the cocycle condition (13.1.1.1). Thus
        the data of a locally free sheaf of rank <M>{String.raw`n`}</M> is <em>equivalent</em> to the data of a
        vector bundle of rank <M>{String.raw`n`}</M>. This change of perspective is useful, and is similar to an earlier
        change of perspective when we introduced <C id="ringed-space">ringed spaces</C>: understanding spaces is
        the same as understanding (sheaves of) functions on the spaces, and understanding vector bundles (a type of
        “space over <M>{String.raw`M`}</M>”) is the same as understanding functions.
      </p>

      <Definition num="13.1.4">
        <p>
          A rank 1 locally free sheaf is called an <strong><C id="invertible-sheaf">invertible sheaf</C></strong>.
          (Unimportant aside: “invertible sheaf” is a heinous term for something that is essentially a line
          bundle. The motivation is that if <M>{String.raw`X`}</M> is a{' '}
          <C id="locally-ringed-space">locally ringed space</C>, and <M>{String.raw`\sF`}</M> and{' '}
          <M>{String.raw`\sG`}</M> are <M>{String.raw`\sO_X`}</M>-modules with{' '}
          <M>{String.raw`\sF \otimes_{\sO_X} \sG \iso \sO_X`}</M>, then <M>{String.raw`\sF`}</M> and{' '}
          <M>{String.raw`\sG`}</M> are invertible sheaves <Cite k="MO33489" />. Thus in the monoid of{' '}
          <M>{String.raw`\sO_X`}</M>-modules under <C id="tensor-product">tensor product</C>, invertible sheaves
          are the invertible elements. We will never use this fact. People often informally use the phrase “line
          bundle” when they mean “invertible sheaf”. The phrase <em>line sheaf</em> has been proposed but has not
          caught on.)
        </p>
      </Definition>

      <p><RunIn>13.1.5. Locally free sheaves on schemes.</RunIn></p>
      <p>
        We can generalize the notion of locally free sheaves to <C id="scheme">schemes</C> (or more generally,
        ringed spaces) without change. A <strong>locally free sheaf of rank <M>{String.raw`n`}</M> on a
        scheme</strong> <M>{String.raw`X`}</M> is defined as an <M>{String.raw`\sO_X`}</M>-module{' '}
        <M>{String.raw`\sF`}</M> that is locally a free sheaf of rank <M>{String.raw`n`}</M>. Precisely, there is
        an open cover <M>{String.raw`\{U_i\}`}</M> of <M>{String.raw`X`}</M> such that for each{' '}
        <M>{String.raw`U_i`}</M>, <M>{String.raw`\sF|_{U_i} \iso \sO_{U_i}^{\oplus n}`}</M>. This open cover
        determines transition functions — the data of a cover <M>{String.raw`\{U_i\}`}</M> of{' '}
        <M>{String.raw`X`}</M>, and functions <M>{String.raw`T_{ij} \in GL_n(\sO(U_i \cap U_j))`}</M> satisfying
        the cocycle condition (13.1.1.1) — which in turn determine the locally free sheaf. As before, given these
        data, we can find the sections over any open set <M>{String.raw`U`}</M>. Informally, they are sections of
        the free sheaves over each <M>{String.raw`U \cap U_i`}</M> that agree on overlaps. More formally, for each{' '}
        <M>{String.raw`i`}</M>, they are
      </p>
      <MD>{String.raw`\vec{s}^{\,i} = \begin{pmatrix} s^i_1 \\ \vdots \\ s^i_n \end{pmatrix} \in \Gamma(U \cap U_i, \sO_X)^n,`}</MD>
      <p>satisfying <M>{String.raw`T_{ij}\vec{s}^{\,i} = \vec{s}^{\,j}`}</M> on <M>{String.raw`U \cap U_i \cap U_j`}</M>.</p>
      <p>
        You should think of these as vector bundles, but just keep in mind that they are not the “same”, just
        equivalent notions. We will later (Definition 17.1.4) define the “total space” of the vector bundle{' '}
        <M>{String.raw`V \to X`}</M> (a scheme over <M>{String.raw`X`}</M>) in terms of the sheaf version of{' '}
        <M>{String.raw`\Spec`}</M> (or more precisely,{' '}
        <M>{String.raw`\mathcal{S}\!\mathit{pec}(\Sym V^\bullet)`}</M>). But the
        locally free sheaf perspective will prove to be more useful. As one example: the definition of a locally
        free sheaf is much shorter than that of a vector bundle.
      </p>
      <p>
        As in our motivating discussion, it is sometimes convenient to let the rank vary among connected
        components, or to consider infinite rank locally free sheaves.
      </p>

      <p><RunIn>13.1.6. Useful constructions, in the form of a series of important exercises.</RunIn></p>
      <p>
        We now give some useful constructions in the form of a series of exercises about locally free sheaves on a
        scheme. They are useful, important, and surprisingly nontrivial! Two hints: Exercises 13.1.B–13.1.H will
        apply for ringed spaces in general, so you shouldn’t use special properties of schemes. Furthermore, they
        are all local on <M>{String.raw`X`}</M>, so you can reduce to the case where the locally free sheaves in
        question are actually free.
      </p>

      <Exercise num="13.1.B">
        <p>
          Suppose <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> are locally free sheaves on{' '}
          <M>{String.raw`X`}</M> of rank <M>{String.raw`m`}</M> and <M>{String.raw`n`}</M> respectively. Show that{' '}
          <M>{String.raw`\mathscr{H}\!om_{\sO_X}(\sF, \sG)`}</M> is a locally free sheaf of rank{' '}
          <M>{String.raw`mn`}</M>.
        </p>
      </Exercise>

      <Exercise num="13.1.C">
        <p>
          If <M>{String.raw`\mathscr{E}`}</M> is a locally free sheaf on <M>{String.raw`X`}</M> of (finite) rank{' '}
          <M>{String.raw`n`}</M>, Exercise 13.1.B implies that{' '}
          <M>{String.raw`\mathscr{E}^\vee := \mathscr{H}\!om(\mathscr{E}, \sO_X)`}</M> is also a locally free sheaf
          of rank <M>{String.raw`n`}</M>. This is called the <strong>dual</strong> of{' '}
          <M>{String.raw`\mathscr{E}`}</M> (cf. §2.3.4). Given transition functions for{' '}
          <M>{String.raw`\mathscr{E}`}</M>, describe transition functions for{' '}
          <M>{String.raw`\mathscr{E}^\vee`}</M>. (Note that if <M>{String.raw`\mathscr{E}`}</M> is rank 1, i.e.,
          invertible, the transition functions of the dual are the inverse of the transition functions of the
          original.) Show that <M>{String.raw`\mathscr{E} \iso \mathscr{E}^{\vee\vee}`}</M>. (Caution: your
          argument showing that there is a canonical isomorphism{' '}
          <M>{String.raw`(\sF^\vee)^\vee \iso \sF`}</M> better not also show that there is an isomorphism{' '}
          <M>{String.raw`\sF^\vee \iso \sF`}</M>! We will see an example in §14.1 of a locally free{' '}
          <M>{String.raw`\sF`}</M> that is not isomorphic to its dual: the invertible sheaf{' '}
          <M>{String.raw`\sO(1)`}</M> on <M>{String.raw`\P^n`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.1.D">
        <p>
          If <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> are locally free sheaves, show that{' '}
          <M>{String.raw`\sF \otimes \sG`}</M> is a locally free sheaf. (Here <M>{String.raw`\otimes`}</M> is
          tensor product as <M>{String.raw`\sO_X`}</M>-modules, defined in Exercise 2.6.J.) If{' '}
          <M>{String.raw`\sF`}</M> is an invertible sheaf, show that{' '}
          <M>{String.raw`\sF \otimes \sF^\vee \iso \sO_X`}</M>.
        </p>
      </Exercise>

      <Exercise num="13.1.E">
        <p>
          Recall that tensor products tend to be only right-exact in general. Show that tensoring by a locally free
          sheaf is <C id="exact-functor">exact</C>. More precisely, if <M>{String.raw`\sF`}</M> is a locally free
          sheaf, and <M>{String.raw`\sG' \to \sG \to \sG''`}</M> is an <C id="exact-sequence">exact sequence</C> of{' '}
          <M>{String.raw`\sO_X`}</M>-modules, then so is{' '}
          <M>{String.raw`\sG' \otimes \sF \to \sG \otimes \sF \to \sG'' \otimes \sF`}</M>. (Possible hint: it may
          help to check exactness by checking exactness at <C id="stalk">stalks</C>. Recall that the tensor product
          of stalks can be identified with the stalk of the tensor product, so for example there is a “natural”
          isomorphism <M>{String.raw`(\sG \otimes_{\sO_X} \sF)_p \iso \sG_p \otimes_{\sO_{X,p}} \sF_p`}</M>,
          Exercise 2.6.J(b).)
        </p>
      </Exercise>

      <Exercise num="13.1.F">
        <p>
          If <M>{String.raw`\mathscr{E}`}</M> is a locally free sheaf of finite rank, and <M>{String.raw`\sF`}</M>{' '}
          and <M>{String.raw`\sG`}</M> are <M>{String.raw`\sO_X`}</M>-modules, show that{' '}
          <M>{String.raw`\mathscr{H}\!om(\sF, \sG \otimes \mathscr{E}) \iso \mathscr{H}\!om(\sF \otimes \mathscr{E}^\vee, \sG)`}</M>.
          (Possible hint: first consider the case where <M>{String.raw`\mathscr{E}`}</M> is free.)
        </p>
      </Exercise>

      <Exercise num="13.1.G" title="and important definition">
        <p>
          Show that the invertible sheaves on <M>{String.raw`X`}</M>, up to isomorphism, form an abelian group
          under tensor product. This is called the <strong><C id="picard-group">Picard group</C></strong> of{' '}
          <M>{String.raw`X`}</M>, and is denoted <M>{String.raw`\Pic X`}</M>.
        </p>
      </Exercise>

      <Exercise num="13.1.H">
        <p>
          If <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of ringed spaces, and <M>{String.raw`\sG`}</M> is
          a locally free sheaf of rank <M>{String.raw`n`}</M> on <M>{String.raw`Y`}</M>, figure out how to define a{' '}
          “<C id="pullback-of-sheaves">pulled back</C>” locally free sheaf of rank <M>{String.raw`n`}</M> on{' '}
          <M>{String.raw`X`}</M>, denoted <M>{String.raw`\pi^* \sG`}</M>. Then show that{' '}
          <M>{String.raw`\Pic`}</M> is a contravariant <C id="functor">functor</C> from the{' '}
          <C id="category">category</C> of ringed spaces to the category <M>{String.raw`\mathit{Ab}`}</M> of
          abelian groups.
        </p>
      </Exercise>

      <Expand kind="widget" title="Bookkeeping for Exercises 13.1.B–13.1.G">
        <p>
          Every one of these exercises is a statement about what happens to ranks, checked after shrinking to an
          open set where both sheaves are free. Turn the two rank dials and watch which constructions land back in
          rank 1 — those are precisely the ones the Picard group is made of.
        </p>
        <LocallyFreeRankWidget />
      </Expand>

      <p>Unlike the previous exercises, the next one is specific to schemes.</p>

      <Exercise num="13.1.I">
        <p>
          Suppose <M>{String.raw`s`}</M> is a section of a locally free sheaf <M>{String.raw`\sF`}</M> on a scheme{' '}
          <M>{String.raw`X`}</M>. Define the notion of the <strong>subscheme cut out by</strong>{' '}
          <M>{String.raw`s = 0`}</M>, denoted (for obvious reasons) <M>{String.raw`V(s)`}</M>. Be sure to check that your definition is independent of
          choices! (This exercise gives a new solution to Exercise 4.5.P.) Hint: given a trivialization over an
          open set <M>{String.raw`U`}</M>, <M>{String.raw`s`}</M> corresponds to a number of functions{' '}
          <M>{String.raw`f_1, \ldots`}</M> on <M>{String.raw`U`}</M>; on <M>{String.raw`U`}</M>, take the scheme
          cut out by these functions. Alternate hint that avoids coordinates: figure out how to define it as the
          largest <C id="closed-subscheme">closed subscheme</C> on which <M>{String.raw`s`}</M> restricts to 0.
        </p>
      </Exercise>

      <p><RunIn>13.1.7. Random concluding remarks.</RunIn></p>
      <p>
        We define <strong>rational (and regular) sections of a locally free sheaf</strong> on a scheme{' '}
        <M>{String.raw`X`}</M> just as we did <C id="rational-function">rational (and regular) functions</C> (see
        for example §5.5 and §6.5).
      </p>

      <Exercise num="13.1.J">
        <p>
          Show that locally free sheaves on locally <C id="noetherian-ring">Noetherian</C>{' '}
          <C id="normal-scheme">normal</C> schemes satisfy “Hartogs’s Lemma”: sections defined away from a set of{' '}
          <C id="codimension">codimension</C> at least 2 extend over that set. (Algebraic Hartogs’s Lemma for
          Noetherian normal schemes is Theorem 11.3.11.)
        </p>
      </Exercise>

      <Exercise num="13.1.K" title="easy exercise">
        <p>
          Suppose <M>{String.raw`s`}</M> is a nonzero rational section of an invertible sheaf on a locally
          Noetherian normal scheme. Show that if <M>{String.raw`s`}</M> has no poles, then <M>{String.raw`s`}</M>{' '}
          is regular. (Hint: Exercise 12.5.H.)
        </p>
      </Exercise>

      <Remark num="13.1.8">
        <p>
          Based on your intuition for line bundles on manifolds, you might hope that every point has a “small”
          open neighborhood on which all invertible sheaves (or locally free sheaves) are trivial. Sadly, this is
          not the case. We will eventually see (§19.11.1) that for the curve{' '}
          <M>{String.raw`y^2 - x^3 - x = 0`}</M> in <M>{String.raw`\A^2_{\C}`}</M>, every nonempty open set has
          nontrivial invertible sheaves. (This will use the fact that it is an open subset of an{' '}
          <em><C id="elliptic-curve">elliptic curve</C></em>.)
        </p>
      </Remark>

      <Exercise num="13.1.L" star={1} title="for those with sufficient complex-analytic background">
        <p>
          Recall the <C id="analytification">analytification functor</C> (Exercises 6.3.N and 10.1.F), that takes a
          complex finite type reduced scheme and produces a <C id="complex-analytic-space">complex analytic
          space</C>.
        </p>
        <p>
          (a) If <M>{String.raw`\sL`}</M> is an invertible sheaf on a complex (algebraic) variety{' '}
          <M>{String.raw`X`}</M>, define (up to unique isomorphism) the corresponding invertible sheaf on the
          complex variety <M>{String.raw`X^{an}`}</M>.
        </p>
        <p>
          (b) Show that the induced map <M>{String.raw`\Pic X \to \Pic X^{an}`}</M> is a group homomorphism.
        </p>
        <p>
          (c) Show that this construction is functorial: if <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of
          complex varieties, the following diagram commutes:
        </p>
        <MD>{String.raw`
\begin{array}{ccc}
\Pic Y & \xrightarrow{\ \pi^*\ } & \Pic X\\
\downarrow & & \downarrow\\
\Pic Y^{an} & \xrightarrow{\ \pi^*_{an}\ } & \Pic X^{an}
\end{array}`}</MD>
        <p>where the vertical maps are the ones you have defined.</p>
      </Exercise>

      <Exercise num="13.1.M" star={1} title="for those with sufficient arithmetic background; see also Proposition 14.2.10 and §14.2.13">
        <p>
          Recall the definition of the ring of integers <M>{String.raw`\sO_K`}</M> in a number field{' '}
          <M>{String.raw`K`}</M>, Remark 9.7.1. A <strong>fractional ideal</strong> <M>{String.raw`\fa`}</M> of{' '}
          <M>{String.raw`\sO_K`}</M> is a nonzero <M>{String.raw`\sO_K`}</M>-submodule of <M>{String.raw`K`}</M>{' '}
          such that there is a nonzero <M>{String.raw`a \in \sO_K`}</M> such that{' '}
          <M>{String.raw`a\fa \subset \sO_K`}</M>. Products of fractional ideals are defined analogously to
          products of ideals in a ring (defined in Exercise 3.4.C): <M>{String.raw`\fa\fb`}</M> consists of
          (finite) <M>{String.raw`\sO_K`}</M>-linear combinations of products of elements of{' '}
          <M>{String.raw`\fa`}</M> and elements of <M>{String.raw`\fb`}</M>. Thus fractional ideals form a
          semigroup under multiplication, with <M>{String.raw`\sO_K`}</M> as the identity. In fact fractional
          ideals of <M>{String.raw`\sO_K`}</M> form a group.
        </p>
        <ul className="ml-6 list-outside space-y-1.5">
          <li>
            (a) Explain how a fractional ideal on a ring of integers in a number field yields an invertible sheaf.
            (Although we won’t need this, it is worth noting that a fractional ideal is the same as an invertible
            sheaf <em>with a trivialization at the generic point</em>.)
          </li>
          <li>
            (b) A fractional ideal is <strong>principal</strong> if it is of the form <M>{String.raw`r\sO_K`}</M>{' '}
            for some <M>{String.raw`r \in K^\times`}</M>. Show that any two that differ by a principal ideal yield
            the same invertible sheaf.
          </li>
          <li>(c) Show that two fractional ideals that yield the same invertible sheaf differ by a principal ideal.</li>
          <li>
            (d) The <strong><C id="class-group">class group</C></strong> is defined to be the group of fractional
            ideals modulo the principal ideals (i.e., modulo <M>{String.raw`K^\times`}</M>). Give an isomorphism of
            the class group with the Picard group of <M>{String.raw`\sO_K`}</M>.
          </li>
        </ul>
        <p>
          (This discussion applies to any <C id="dedekind-domain">Dedekind domain</C>. See Exercise 14.2.S for a
          follow-up.)
        </p>
      </Exercise>

      <p><RunIn>13.1.9. The problem with locally free sheaves.</RunIn></p>
      <p>
        Recall that <M>{String.raw`\sO_X`}</M>-modules form an <C id="abelian-category">abelian category</C>: we
        can talk about <C id="kernel">kernels</C>, <C id="cokernel">cokernels</C>, and so forth, and we can do{' '}
        <C id="homological-algebra">homological algebra</C>. Similarly, vector spaces form an abelian category. But
        locally free sheaves (i.e., vector bundles), along with reasonably natural maps between them (those that
        arise as maps of <M>{String.raw`\sO_X`}</M>-modules), don’t form an abelian category. As a motivating
        example in the category of differentiable manifolds, consider the map of the trivial line bundle on{' '}
        <M>{String.raw`\R`}</M> (with coordinate <M>{String.raw`t`}</M>) to itself, corresponding to multiplying by
        the coordinate <M>{String.raw`t`}</M>. Then this map jumps rank, and if you try to define a kernel or
        cokernel you will get confused.
      </p>

      <Expand kind="widget" title="Watch the rank jump — and the kernel refuse to be a bundle">
        <p>
          This is the gear that fails. A morphism of vector bundles is a family of linear maps, one per point; for
          the kernel to be a bundle again the dimensions of those kernels have to be locally constant. Multiplying
          by <M>{String.raw`t`}</M> is an isomorphism on every fibre but one, and at that one fibre it collapses
          entirely — so the “kernel” is a single one-dimensional space sitting over the origin and nothing
          elsewhere, which is no bundle at all.
        </p>
        <RankJumpWidget />
      </Expand>

      <p>
        This problem is resolved by enlarging our notion of nice <M>{String.raw`\sO_X`}</M>-modules in a natural
        way, to <C id="quasicoherent-sheaf">quasicoherent sheaves</C>.
      </p>
      <div className="my-4 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-baseline justify-items-center gap-x-3 text-[15px]">
        <span><M>{String.raw`\sO_X`}</M>-modules</span>
        <span><M>{String.raw`\supset`}</M></span>
        <span>quasicoherent sheaves</span>
        <span><M>{String.raw`\supset`}</M></span>
        <span>locally free sheaves</span>
        <span className="text-[13px] text-stone-600">(abelian category)</span>
        <span />
        <span className="text-[13px] text-stone-600">(abelian category)</span>
        <span />
        <span className="text-[13px] text-stone-600">(not an abelian category)</span>
      </div>
      <p>
        You can turn this into two <em>definitions</em> of quasicoherent sheaves, equivalent to those we will give
        in §13.2. We want a notion that is local on <M>{String.raw`X`}</M> of course. So we ask for the smallest
        abelian subcategory of <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> that is “local” and includes vector
        bundles. It turns out that the main obstruction to vector bundles to be an abelian category is the failure
        of cokernels of maps of locally free sheaves — as <M>{String.raw`\sO_X`}</M>-modules — to be locally free;
        we could define quasicoherent sheaves to be those <M>{String.raw`\sO_X`}</M>-modules that are locally
        cokernels, yielding a description that works more generally on ringed spaces, as described in Exercise
        13.4.B. You may wish to later check that our future definitions are equivalent to these.
      </p>
      <p>
        Similarly, in the locally Noetherian setting, finite rank locally free sheaves will sit in a nice smaller
        abelian category, that of <em><C id="coherent-sheaf">coherent sheaves</C></em>.
      </p>
      <div className="my-4 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-baseline justify-items-center gap-x-3 text-[15px]">
        <span>quasicoherent sheaves</span>
        <span><M>{String.raw`\supset`}</M></span>
        <span>coherent sheaves</span>
        <span><M>{String.raw`\supset`}</M></span>
        <span>finite rank locally free sheaves</span>
        <span className="text-[13px] text-stone-600">(abelian category)</span>
        <span />
        <span className="text-[13px] text-stone-600">(abelian category)</span>
        <span />
        <span className="text-[13px] text-stone-600">(not an abelian category)</span>
      </div>

      <Remark num="13.1.10">
        <p>
          <em>Quasicoherent and coherent sheaves on ringed spaces.</em> We will discuss quasicoherent and coherent
          sheaves on schemes, but they can be defined more generally (see Exercise 13.4.B for quasicoherent
          sheaves, and <Cite k="Se1" at="Def. 2" /> for coherent sheaves). Many of the results we state will hold in
          greater generality, but because the proofs look slightly different, we restrict ourselves to schemes to
          avoid distraction.
        </p>
      </Remark>
    </Section>
  )
}
