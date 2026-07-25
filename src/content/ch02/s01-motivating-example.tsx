import { useState } from 'react'
import {
  M, MD, EqTag, Section, Exercise, Aside, C, Expand, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout,
  Plot, Axes, Curve, Dot, Seg, Note, Band,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * The two sheaf axioms in the form they first appear in §2.1: two functions
 * given on the pieces of a cover glue to one function on the union exactly when
 * they already agree on the overlap.
 */
function RestrictGlueWidget() {
  const [d, setD] = useState(0.6)
  const [showOverlap, setShowOverlap] = useState(true)
  const agree = Math.abs(d) < 1e-9

  const f1 = (x: number) => (x >= 0.5 && x <= 3.6 ? Math.sin(x) : NaN)
  const f2 = (x: number) => (x >= 2.4 && x <= 5.5 ? Math.sin(x) + d : NaN)

  return (
    <WidgetFrame
      title="Restrict, compare, glue"
      onReset={() => { setD(0.6); setShowOverlap(true) }}
      caption={
        <>
          <M>{String.raw`U = (0.5,\,5.5)`}</M> is covered by{' '}
          <M>{String.raw`U_1 = (0.5,\,3.6)`}</M> and <M>{String.raw`U_2 = (2.4,\,5.5)`}</M>.
          Slide <M>{String.raw`f_2`}</M> up or down. The two functions restrict to the same
          function on <M>{String.raw`U_1 \cap U_2`}</M> only when the offset is exactly{' '}
          <M>{String.raw`0`}</M> — and only then is there a single differentiable
          function on all of <M>{String.raw`U`}</M> restricting to each of them. Gluability
          says such an <M>{String.raw`f`}</M> exists; the identity axiom says there is only
          one.
        </>
      }
    >
      <Row>
        <Slider
          label={<>offset of <M>{String.raw`f_2`}</M></>}
          value={d} onChange={setD} min={-1} max={1} step={0.1}
          format={(v) => v.toFixed(1)}
        />
        <Toggle label="mark the overlap" value={showOverlap} onChange={setShowOverlap} />
        <Readout label="glues?" value={agree ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[0, 6]} yDomain={[-2.8, 2.6]} height={230}>
        <Axes grid xLabel="X" />
        {showOverlap && (
          <>
            <Band lo={() => -2.8} hi={(x) => (x >= 2.4 && x <= 3.6 ? 2.6 : -2.8)} />
            <Note x={3.0} y={2.2} anchor="middle" fill="#57534e">U₁ ∩ U₂</Note>
          </>
        )}
        <Curve f={f1} stroke="#0f766e" />
        <Curve f={f2} stroke="#be123c" />
        {agree && <Curve f={(x) => (x >= 0.5 && x <= 5.5 ? Math.sin(x) : NaN)} stroke="#7c3aed" width={5} dash="1 7" />}
        <Seg from={[0.5, -2.2]} to={[3.6, -2.2]} stroke="#0f766e" width={3} />
        <Seg from={[2.4, -2.55]} to={[5.5, -2.55]} stroke="#be123c" width={3} />
        <Note x={0.55} y={-2.0} fill="#0f766e">U₁</Note>
        <Note x={5.45} y={-2.35} anchor="end" fill="#be123c">U₂</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * A germ is what survives arbitrarily hard zooming: two functions have the same
 * germ at `p` as soon as they agree on *some* window around `p`, no matter how
 * violently they disagree outside it.
 */
function GermWidget() {
  const [w, setW] = useState(0.8)
  const [zoom, setZoom] = useState(2.5)
  const p = 0
  const f = (x: number) => Math.sin(x)
  const g = (x: number) => Math.sin(x) + 1.5 * Math.pow(Math.max(0, Math.abs(x - p) - w), 3)
  const visiblyDifferent = zoom > w

  return (
    <WidgetFrame
      title="Same germ at p, different functions"
      onReset={() => { setW(0.8); setZoom(2.5) }}
      caption={
        <>
          <M>{String.raw`f`}</M> and <M>{String.raw`g`}</M> agree exactly on the window{' '}
          <M>{String.raw`W = (p-w,\, p+w)`}</M> and part company outside it. As long as{' '}
          <M>{String.raw`w > 0`}</M> they represent the <em>same</em> germ at{' '}
          <M>{String.raw`p`}</M>: <M>{String.raw`(f,U) \sim (g,V)`}</M> because{' '}
          <M>{String.raw`f|_W = g|_W`}</M>. Shrink the viewing window until the two curves
          become one — that is what the equivalence relation is doing.
        </>
      }
    >
      <Row>
        <Slider label={<>agreement radius <M>{String.raw`w`}</M></>} value={w} onChange={setW} min={0.1} max={2.4} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label="viewing radius" value={zoom} onChange={setZoom} min={0.2} max={3} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="same germ at p" value="yes" />
        <Readout label="distinguishable in view" value={visiblyDifferent ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[p - zoom, p + zoom]} yDomain={[-1.6, 1.6]} height={210}>
        <Axes grid />
        <Curve f={f} stroke="#0f766e" width={3} />
        <Curve f={g} stroke="#be123c" width={1.8} dash="5 4" />
        <Seg from={[p - w, -1.4]} to={[p + w, -1.4]} stroke="#7c3aed" width={3} />
        <Dot x={p} y={f(p)} r={4} label="p" />
        <Note x={p} y={-1.25} anchor="middle" fill="#7c3aed">W</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Why the stalk is a *local* ring: a germ is invertible precisely when it does
 * not vanish at `p`, so the non-units are exactly `m_p`.
 */
function LocalRingWidget() {
  const [c, setC] = useState(0.8)
  const f = (x: number) => c + 0.45 * Math.sin(3 * x)
  const inv = (x: number) => {
    const y = f(x)
    return Math.abs(y) < 1e-3 ? NaN : 1 / y
  }
  const vanishes = Math.abs(c) < 1e-9
  const nearZero = Math.abs(c) < 0.45

  return (
    <WidgetFrame
      title="Units of the stalk"
      onReset={() => setC(0.8)}
      caption={
        <>
          The germ is that of <M>{String.raw`f(x) = c + 0.45\sin 3x`}</M> at{' '}
          <M>{String.raw`p = 0`}</M>, so <M>{String.raw`f(p) = c`}</M>. If{' '}
          <M>{String.raw`c \neq 0`}</M> then <M>{String.raw`f`}</M> is nonzero on a whole
          neighbourhood of <M>{String.raw`p`}</M>, so <M>{String.raw`1/f`}</M> is a
          perfectly good differentiable function <em>there</em> — a germ, and an inverse.
          If <M>{String.raw`c = 0`}</M> no shrinking helps. So the non-units are exactly
          the germs vanishing at <M>{String.raw`p`}</M>, which is why{' '}
          <M>{String.raw`\fm_p`}</M> is the unique maximal ideal.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`c = f(p)`}</M>} value={c} onChange={setC} min={-1.2} max={1.2} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="in m_p?" value={vanishes ? 'yes' : 'no'} />
        <Readout label="invertible in O_p?" value={vanishes ? 'no' : 'yes'} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-3, 3]} height={210}>
        <Axes grid />
        <Curve f={f} stroke="#0f766e" />
        <Curve f={inv} stroke="#be123c" dash="5 4" />
        <Dot x={0} y={c} r={4} label="f(p)" />
        <Note x={-1.9} y={2.6} fill="#0f766e">f</Note>
        <Note x={-1.9} y={2.1} fill="#be123c">1/f</Note>
        {nearZero && (
          <Note x={1.9} y={2.6} anchor="end" fill="#a16207">
            1/f already breaks up away from p
          </Note>
        )}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section21() {
  return (
    <Section num="2.1" title="Motivating example: The sheaf of differentiable functions">
      <p>
        Consider differentiable functions on the <C id="topological-space">topological
        space</C> <M>{String.raw`X = \R^n`}</M> (or more generally on a differentiable
        manifold <M>{String.raw`X`}</M>). The sheaf of differentiable functions on{' '}
        <M>{String.raw`X`}</M> is the data of all differentiable functions on all open
        subsets on <M>{String.raw`X`}</M>. We will see how to manage these data, and
        observe some of their properties. On each open set <M>{String.raw`U \subset X`}</M>,
        we have a <C id="ring">ring</C> of differentiable functions. We denote this ring of
        functions <M>{String.raw`\sO(U)`}</M>.
      </p>

      <p>
        Given a differentiable function on an open set, you can restrict it to a smaller
        open set, obtaining a differentiable function there. In other words, if{' '}
        <M>{String.raw`U \subset V`}</M> is an inclusion of open sets, we have a
        “restriction map” <M>{String.raw`\operatorname{res}_{V,U} : \sO(V) \to \sO(U)`}</M>.
      </p>

      <p>
        Take a differentiable function on a big open set, and restrict it to a medium open
        set, and then restrict that to a small open set. The result is the same as if you
        restrict the differentiable function on the big open set directly to the small open
        set. In other words, if <M>{String.raw`U \into V \into W`}</M>, then the following
        diagram commutes:
      </p>

      <MD>{String.raw`
\begin{array}{ccc}
\sO(W) & \xrightarrow{\ \operatorname{res}_{W,V}\ } & \sO(V) \\
 & \searrow{\scriptstyle \operatorname{res}_{W,U}} & \big\downarrow{\scriptstyle \operatorname{res}_{V,U}} \\
 & & \sO(U)
\end{array}`}</MD>

      <Expand kind="widget" title="Turn the crank: restriction is just “forget the rest”">
        <p>
          Restriction takes no work at all — you keep the same rule and throw away part of
          the domain. That is why the triangle commutes on the nose: all three maps are
          “forget everything outside the small set”, and forgetting in two stages forgets
          the same things as forgetting in one.
        </p>
        <RestrictionChainWidget />
      </Expand>

      <p>
        Next take two differentiable functions <M>{String.raw`f_1`}</M> and{' '}
        <M>{String.raw`f_2`}</M> on a big open set <M>{String.raw`U`}</M>, and an{' '}
        <C id="open-cover">open cover</C> of <M>{String.raw`U`}</M> by some collection of
        open subsets <M>{String.raw`\{U_i\}`}</M>. (We say <M>{String.raw`\{U_i\}`}</M>{' '}
        covers <M>{String.raw`U`}</M>, or is an open cover of <M>{String.raw`U`}</M>, if{' '}
        <M>{String.raw`U = \cup U_i`}</M>.) Suppose that <M>{String.raw`f_1`}</M> and{' '}
        <M>{String.raw`f_2`}</M> agree on each of these <M>{String.raw`U_i`}</M>. Then they
        must have been the same function to begin with. In other words, if{' '}
        <M>{String.raw`\{U_i\}_{i \in I}`}</M> is a cover of <M>{String.raw`U`}</M>, and{' '}
        <M>{String.raw`f_1, f_2 \in \sO(U)`}</M>, and{' '}
        <M>{String.raw`\operatorname{res}_{U,U_i} f_1 = \operatorname{res}_{U,U_i} f_2`}</M>,
        then <M>{String.raw`f_1 = f_2`}</M>. Thus we can identify functions on an open set
        by looking at them on a covering by small open sets.
      </p>

      <p>
        Finally, suppose you are given the same <M>{String.raw`U`}</M> and cover{' '}
        <M>{String.raw`\{U_i\}`}</M>, take a differentiable function on each of the{' '}
        <M>{String.raw`U_i`}</M> — a function <M>{String.raw`f_1`}</M> on{' '}
        <M>{String.raw`U_1`}</M>, a function <M>{String.raw`f_2`}</M> on{' '}
        <M>{String.raw`U_2`}</M>, and so on — and assume they agree on the pairwise
        overlaps. Then they can be “glued together” to make one differentiable function on
        all of <M>{String.raw`U`}</M>. In other words, given{' '}
        <M>{String.raw`f_i \in \sO(U_i)`}</M> for all <M>{String.raw`i`}</M>, such that{' '}
        <M>{String.raw`\operatorname{res}_{U_i, U_i \cap U_j} f_i = \operatorname{res}_{U_j, U_i \cap U_j} f_j`}</M>{' '}
        for all <M>{String.raw`i`}</M> and <M>{String.raw`j`}</M>, then there is some{' '}
        <M>{String.raw`f \in \sO(U)`}</M> such that{' '}
        <M>{String.raw`\operatorname{res}_{U,U_i} f = f_i`}</M> for all{' '}
        <M>{String.raw`i`}</M>.
      </p>

      <Expand kind="widget" title="Identity and gluability, with a slider">
        <p>
          These are the two halves of one mechanism: local data assemble into global data
          in <em>at most</em> one way (identity) and in <em>at least</em> one way
          (gluability), provided the local data are consistent where they overlap.
        </p>
        <RestrictGlueWidget />
      </Expand>

      <p>
        The entire example above would have worked just as well with continuous functions,
        or smooth functions, or just plain functions. Thus all of these classes of “nice”
        functions share some common properties. We will soon formalize these properties in
        the notion of a sheaf.
      </p>

      <p id="n2.1.1">
        <strong>2.1.1. The germ of a differentiable function.</strong> Before we do, we
        first give another definition, that of the <C id="germ">germ</C> of a differentiable
        function at a point <M>{String.raw`p \in X`}</M>. Intuitively, it is a “shred” of a
        differentiable function at <M>{String.raw`p`}</M>. Germs are objects of the form
      </p>

      <MD>{String.raw`\{(f, \text{open } U) : p \in U,\ f \in \sO(U)\}`}</MD>

      <p>
        modulo the relation that <M>{String.raw`(f, U) \sim (g, V)`}</M> if there is some
        open set <M>{String.raw`W \subset U, V`}</M> containing <M>{String.raw`p`}</M>{' '}
        where <M>{String.raw`f|_W = g|_W`}</M> (i.e.,{' '}
        <M>{String.raw`\operatorname{res}_{U,W} f = \operatorname{res}_{V,W} g`}</M>). In
        other words, two functions that are the same in an open neighborhood of{' '}
        <M>{String.raw`p`}</M> (but may differ elsewhere) have the same germ. We call this
        set of germs the <C id="stalk">stalk</C> at <M>{String.raw`p`}</M>, and denote it{' '}
        <M>{String.raw`\sO_p`}</M>. Notice that the stalk is a ring: you can add two germs,
        and get another germ: if you have a function <M>{String.raw`f`}</M> defined on{' '}
        <M>{String.raw`U`}</M>, and a function <M>{String.raw`g`}</M> defined on{' '}
        <M>{String.raw`V`}</M>, then <M>{String.raw`f + g`}</M> is defined on{' '}
        <M>{String.raw`U \cap V`}</M>. Moreover, <M>{String.raw`f + g`}</M> is
        well-defined: if <M>{String.raw`\tilde f`}</M> has the same germ as{' '}
        <M>{String.raw`f`}</M>, meaning that there is some open set{' '}
        <M>{String.raw`W`}</M> containing <M>{String.raw`p`}</M> on which they agree, and{' '}
        <M>{String.raw`\tilde g`}</M> has the same germ as <M>{String.raw`g`}</M>, meaning
        they agree on some open <M>{String.raw`W'`}</M> containing{' '}
        <M>{String.raw`p`}</M>, then <M>{String.raw`\tilde f + \tilde g`}</M> is the same
        function as <M>{String.raw`f + g`}</M> on{' '}
        <M>{String.raw`U \cap V \cap W \cap W'`}</M>.
      </p>

      <Expand kind="widget" title="A germ is what survives arbitrary zooming">
        <p>
          The equivalence relation is the whole mechanism. Two functions defined on
          possibly different open sets are declared equal at <M>{String.raw`p`}</M> the
          moment they agree on <em>some</em> neighbourhood, however small. Nothing about
          their behaviour far from <M>{String.raw`p`}</M> is remembered.
        </p>
        <GermWidget />
      </Expand>

      <p>
        Notice also that if <M>{String.raw`p \in U`}</M>, you get a map{' '}
        <M>{String.raw`\sO(U) \to \sO_p`}</M>. Experts may already see that we are talking
        about germs as <C id="colimit">colimits</C>.
      </p>

      <p>
        We can see that <M>{String.raw`\sO_p`}</M> is a{' '}
        <C id="local-ring">local ring</C> as follows. Consider those germs vanishing at{' '}
        <M>{String.raw`p`}</M>, which we denote <M>{String.raw`\fm_p \subset \sO_p`}</M>.
        They certainly form an <C id="ideal">ideal</C>: <M>{String.raw`\fm_p`}</M> is
        closed under addition, and when you multiply something vanishing at{' '}
        <M>{String.raw`p`}</M> by any function, the result also vanishes at{' '}
        <M>{String.raw`p`}</M>. We check that this ideal is{' '}
        <C id="maximal-ideal">maximal</C> by showing that the{' '}
        <C id="quotient-ring">quotient ring</C> is a <C id="field">field</C>:
      </p>

      <EqTag tag="2.1.1.1">{String.raw`0 \longrightarrow \fm_p := \text{ideal of germs vanishing at } p \longrightarrow \sO_p \xrightarrow{\ f \mapsto f(p)\ } \R \longrightarrow 0`}</EqTag>

      <Exercise num="2.1.A">
        <p>
          Show that this is the only maximal ideal of <M>{String.raw`\sO_p`}</M>. (Hint:
          show that every element of <M>{String.raw`\sO_p \setminus \fm_p`}</M> is
          invertible.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Why the non-units are exactly the vanishing germs">
        <p>
          A ring is <em>local</em> when its non-units form an ideal. Here that is a
          statement you can watch happen: a germ that is nonzero at <M>{String.raw`p`}</M>{' '}
          stays nonzero on a small enough neighbourhood, so it can be inverted after
          shrinking; a germ that vanishes at <M>{String.raw`p`}</M> can never be inverted,
          no matter how far you shrink.
        </p>
        <LocalRingWidget />
      </Expand>

      <p>
        Note that we can interpret the value of a function at a point, or the value of a
        germ at a point, as an element of the local ring modulo the maximal ideal. (We will
        see that this doesn’t work for more general sheaves, but does work for things
        behaving like sheaves of functions. This will be formalized in the notion of a{' '}
        <C id="locally-ringed-space">locally ringed space</C>, which we will see, briefly,
        in <Ref to="/ch06#s6.3">§6.3</Ref>.)
      </p>

      <Aside num="2.1.2">
        <p>
          Notice that <M>{String.raw`\fm_p / \fm_p^2`}</M> is a{' '}
          <C id="module">module</C> over{' '}
          <M>{String.raw`\sO_p / \fm_p \cong \R`}</M>, i.e., it is a real vector space. It
          turns out to be naturally (whatever that means) the{' '}
          <C id="cotangent-space">cotangent space</C> to the smooth manifold at{' '}
          <M>{String.raw`p`}</M>. This insight will prove handy later, when we define
          tangent and cotangent spaces of <C id="scheme">schemes</C>.
        </p>
      </Aside>

      <Exercise num="2.1.B" star={1} title="for those with differential geometric background">
        <p>
          Prove this. (Rhetorical question for experts: what goes wrong if the sheaf of
          continuous functions is substituted for the sheaf of differentiable functions?)
        </p>
      </Exercise>
    </Section>
  )
}

/**
 * Restriction in two stages versus one: the commuting triangle of §2.1, with the
 * three open sets under the reader's control.
 */
function RestrictionChainWidget() {
  const [wR, setWR] = useState(2.6)
  const [vR, setVR] = useState(1.7)
  const [uR, setUR] = useState(0.8)
  const w = wR, v = Math.min(vR, wR), u = Math.min(uR, Math.min(vR, wR))
  const f = (x: number) => 0.9 * Math.sin(2 * x) + 0.3 * x

  return (
    <WidgetFrame
      title="res(V,U) ∘ res(W,V) = res(W,U)"
      onReset={() => { setWR(2.6); setVR(1.7); setUR(0.8) }}
      caption={
        <>
          Nested opens <M>{String.raw`U \subset V \subset W`}</M> with a single function{' '}
          <M>{String.raw`f \in \sO(W)`}</M>. The purple arc is{' '}
          <M>{String.raw`\operatorname{res}_{W,U} f`}</M>; the teal arc is{' '}
          <M>{String.raw`\operatorname{res}_{V,U}\bigl(\operatorname{res}_{W,V} f\bigr)`}</M>.
          They are drawn one on top of the other because they are the same function —
          which is exactly the content of the commuting triangle.
        </>
      }
    >
      <Row>
        <Slider label={<>radius of <M>{String.raw`W`}</M></>} value={wR} onChange={setWR} min={0.4} max={3} step={0.1} format={(x) => x.toFixed(1)} />
        <Slider label={<>radius of <M>{String.raw`V`}</M></>} value={vR} onChange={setVR} min={0.3} max={3} step={0.1} format={(x) => x.toFixed(1)} />
        <Slider label={<>radius of <M>{String.raw`U`}</M></>} value={uR} onChange={setUR} min={0.1} max={3} step={0.1} format={(x) => x.toFixed(1)} />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-2.4, 2.4]} height={210}>
        <Axes grid />
        <Curve f={(x) => (Math.abs(x) <= w ? f(x) : NaN)} stroke="#d6d3d1" width={6} />
        <Curve f={(x) => (Math.abs(x) <= v ? f(x) : NaN)} stroke="#a8a29e" width={4} />
        <Curve f={(x) => (Math.abs(x) <= u ? f(x) : NaN)} stroke="#7c3aed" width={4} />
        <Curve f={(x) => (Math.abs(x) <= u ? f(x) : NaN)} stroke="#0f766e" width={1.6} dash="4 4" />
        <Seg from={[-w, -2.0]} to={[w, -2.0]} stroke="#d6d3d1" width={3} />
        <Seg from={[-v, -2.2]} to={[v, -2.2]} stroke="#a8a29e" width={3} />
        <Seg from={[-u, -2.4]} to={[u, -2.4]} stroke="#7c3aed" width={3} />
        <Note x={-3.1} y={-1.95} fill="#78716c">W</Note>
        <Note x={-3.1} y={-2.15} fill="#78716c">V</Note>
        <Note x={-3.1} y={-2.35} fill="#7c3aed">U</Note>
      </Plot>
    </WidgetFrame>
  )
}
