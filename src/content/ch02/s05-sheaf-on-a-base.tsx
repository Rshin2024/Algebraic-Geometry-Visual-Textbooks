import { useState } from 'react'
import {
  M, MD, Section, Theorem, Proof, Exercise, Remark, C, Expand,
  WidgetFrame, Row, Slider, Toggle, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Balls generate the classical topology: shrink them and they fill any open set. */
function BaseOfTopologyWidget() {
  const [h, setH] = useState(0.6)
  const [showRegion, setShowRegion] = useState(true)
  const centres: [number, number][] = []
  for (let x = -2 + h; x <= 2 - h + 1e-9; x += h) {
    for (let y = -1 + h; y <= 1 - h + 1e-9; y += h) {
      if (Math.abs(x) <= 2 - h + 1e-9 && Math.abs(y) <= 1 - h + 1e-9) centres.push([x, y])
    }
  }

  return (
    <WidgetFrame
      title="Every open set is a union of basic opens"
      onReset={() => { setH(0.6); setShowRegion(true) }}
      caption={
        <>
          <M>{String.raw`U`}</M> is the open rectangle. Every open ball contained in{' '}
          <M>{String.raw`U`}</M> is one of the basic opens, and their union is exactly{' '}
          <M>{String.raw`U`}</M> — that is what it means for the balls to{' '}
          <em>generate</em> the classical topology. Shrink the radius and the balls creep
          into the corners; no single point of <M>{String.raw`U`}</M> is ever missed,
          because a point at distance <M>{String.raw`d`}</M> from the boundary lies in the
          ball of radius <M>{String.raw`d/2`}</M> around it.
        </>
      }
    >
      <Row>
        <Slider label="ball radius" value={h} onChange={setH} min={0.15} max={0.9} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="show U" value={showRegion} onChange={setShowRegion} />
        <Readout label="balls drawn" value={centres.length} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.4, 1.4]} height={200}>
        {showRegion && (
          <>
            <Seg from={[-2, -1]} to={[2, -1]} stroke="#44403c" dash="4 3" />
            <Seg from={[-2, 1]} to={[2, 1]} stroke="#44403c" dash="4 3" />
            <Seg from={[-2, -1]} to={[-2, 1]} stroke="#44403c" dash="4 3" />
            <Seg from={[2, -1]} to={[2, 1]} stroke="#44403c" dash="4 3" />
          </>
        )}
        {centres.map(([cx, cy], i) => (
          <ParamCurve
            key={i}
            x={(t) => cx + h * Math.cos(t)}
            y={(t) => cy + h * Math.sin(t)}
            t0={0}
            t1={2 * Math.PI}
            samples={40}
            stroke="#a78bfa"
            width={1}
            closed
          />
        ))}
        <Note x={-2.3} y={1.25} fill="#57534e">U</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Recovering a section over a non-basic open from base data: agree on the basic
 * opens sitting inside the overlaps, and the germs stitch up.
 */
function SheafOnBaseWidget() {
  const [d2, setD2] = useState(0.5)
  const [d3, setD3] = useState(0)
  const ok = Math.abs(d2) < 1e-9 && Math.abs(d3) < 1e-9
  const base = (x: number) => 0.8 * Math.sin(1.2 * x)
  const seg = (lo: number, hi: number, off: number) => (x: number) =>
    x >= lo && x <= hi ? base(x) + off : NaN

  return (
    <WidgetFrame
      title="Base data determine the whole sheaf"
      onReset={() => { setD2(0.5); setD3(0) }}
      caption={
        <>
          Only the three basic opens <M>{String.raw`B_1, B_2, B_3`}</M> carry data. The
          non-basic open <M>{String.raw`U = B_1 \cup B_2 \cup B_3`}</M> gets its sections
          from compatible germs: a family of germs over <M>{String.raw`U`}</M> counts as a
          section as soon as every point has a <em>basic</em> neighbourhood on which one
          element of <M>{String.raw`F`}</M> produces them all. Nudge either offset and the
          germs on an overlap disagree, so no section over <M>{String.raw`U`}</M> exists.
        </>
      }
    >
      <Row>
        <Slider label={<>offset on <M>{String.raw`B_2`}</M></>} value={d2} onChange={setD2} min={-1} max={1} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label={<>offset on <M>{String.raw`B_3`}</M></>} value={d3} onChange={setD3} min={-1} max={1} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="section over U?" value={ok ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-0.3, 6.3]} yDomain={[-2.2, 1.8]} height={210}>
        <Axes grid />
        <Curve f={seg(0.2, 2.6, 0)} stroke="#0f766e" width={2.6} />
        <Curve f={seg(2.0, 4.4, d2)} stroke="#be123c" width={2.6} />
        <Curve f={seg(3.8, 6.0, d3)} stroke="#a16207" width={2.6} />
        <Seg from={[0.2, -1.6]} to={[2.6, -1.6]} stroke="#0f766e" width={3} />
        <Seg from={[2.0, -1.85]} to={[4.4, -1.85]} stroke="#be123c" width={3} />
        <Seg from={[3.8, -2.1]} to={[6.0, -2.1]} stroke="#a16207" width={3} />
        <Note x={0.25} y={-1.45} fill="#0f766e">B₁</Note>
        <Note x={2.05} y={-1.7} fill="#be123c">B₂</Note>
        <Note x={3.85} y={-1.95} fill="#a16207">B₃</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Gluing sheaves: the cocycle condition on triple overlaps, made a dial. */
function CocycleWidget() {
  const [a12, setA12] = useState(40)
  const [a23, setA23] = useState(50)
  const [a13, setA13] = useState(90)
  const mismatch = a13 - (a12 + a23)
  const ok = Math.abs(mismatch) < 1e-9

  return (
    <WidgetFrame
      title="Triple overlaps: φ_jk ∘ φ_ij = φ_ik"
      onReset={() => { setA12(40); setA23(50); setA13(90) }}
      caption={
        <>
          Three opens meet, and the identifications between the sheaves on them are
          rotations by the angles shown. Going <M>{String.raw`1 \to 2 \to 3`}</M> must
          agree with going <M>{String.raw`1 \to 3`}</M> directly; otherwise a germ carried
          around the triple overlap comes back changed and the glued object is not
          well defined. Set the mismatch to zero and the three sheaves assemble into one
          sheaf on <M>{String.raw`X`}</M>.
        </>
      }
    >
      <Row>
        <Slider label="φ₁₂ (degrees)" value={a12} onChange={setA12} min={0} max={180} step={5} />
        <Slider label="φ₂₃ (degrees)" value={a23} onChange={setA23} min={0} max={180} step={5} />
        <Slider label="φ₁₃ (degrees)" value={a13} onChange={setA13} min={0} max={360} step={5} />
        <Readout label="φ₁₃ − φ₂₃∘φ₁₂" value={`${mismatch}°`} />
        <Readout label="glues?" value={ok ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.9, 2.1]} height={220}>
        {[[-0.75, -0.4], [0.75, -0.4], [0, 0.85]].map(([cx, cy], i) => (
          <ParamCurve
            key={i}
            x={(t) => cx + 1.15 * Math.cos(t)}
            y={(t) => cy + 1.15 * Math.sin(t)}
            t0={0}
            t1={2 * Math.PI}
            stroke={['#0f766e', '#be123c', '#a16207'][i]}
            closed
          />
        ))}
        <Note x={-1.95} y={-1.2} fill="#0f766e">U₁</Note>
        <Note x={1.6} y={-1.2} fill="#be123c">U₂</Note>
        <Note x={-0.2} y={1.85} fill="#a16207">U₃</Note>
        <Dot x={0} y={0.05} r={4} fill={ok ? '#16a34a' : '#be123c'} />
        <Note x={0.15} y={0.25} fill={ok ? '#16a34a' : '#be123c'}>
          {ok ? 'consistent' : `off by ${mismatch}°`}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section25() {
  return (
    <Section num="2.5" title="Recovering sheaves from a “sheaf on a base”">
      <p>
        Sheaves are natural things to want to think about, but hard to get our hands on. We
        like the identity and gluability axioms, but they make proving things trickier than
        for presheaves. We have discussed how we can understand sheaves using stalks (using
        “compatible germs”). We now introduce a second way of getting a hold of sheaves, by
        introducing the notion of a <em>sheaf on a base</em>. Warning: this way of
        understanding an entire sheaf from limited information is confusing. It may help to
        keep sight of the central insight that this partial information is enough to
        understand germs, and the notion of when they are compatible (with nearby germs).
      </p>

      <p>
        First, we define the notion of a base of a topology. Suppose we have a topological
        space <M>{String.raw`X`}</M>, i.e., we know which subsets <M>{String.raw`U_i`}</M>{' '}
        of <M>{String.raw`X`}</M> are open. Then a <strong>base of a topology</strong> is a
        subcollection of the open sets{' '}
        <M>{String.raw`\{B_j\} \subset \{U_i\}`}</M>, such that each{' '}
        <M>{String.raw`U_i`}</M> is a union of the <M>{String.raw`B_j`}</M>. Here is one
        example that you have seen early in your mathematical life. Suppose{' '}
        <M>{String.raw`X = \R^n`}</M>. Then the way the classical topology is often first
        defined is by defining open balls{' '}
        <M>{String.raw`B_r(x) = \{y \in \R^n : |y - x| < r\}`}</M>, and declaring that any
        union of open balls is open. So the balls form a base of the classical topology —
        we say they <strong>generate</strong> the classical topology. As an application of
        how we use them, to check continuity of some map{' '}
        <M>{String.raw`\pi : X \to \R^n`}</M>, you need only think about the pullback of
        balls on <M>{String.raw`\R^n`}</M> — part of the traditional{' '}
        <M>{String.raw`\delta`}</M>-<M>{String.raw`\epsilon`}</M> definition of continuity.
      </p>

      <Expand kind="widget" title="Shrink the balls until they fill the open set">
        <BaseOfTopologyWidget />
      </Expand>

      <p>
        Now suppose we have a sheaf <M>{String.raw`\sF`}</M> on a topological space{' '}
        <M>{String.raw`X`}</M>, and a base <M>{String.raw`\{B_i\}`}</M> of open sets on{' '}
        <M>{String.raw`X`}</M>. Then consider the information
      </p>

      <MD>{String.raw`(\{\sF(B_i)\},\ \{\operatorname{res}_{B_i,B_j} : \sF(B_i) \to \sF(B_j)\}),`}</MD>

      <p>
        which is a subset of the information contained in the sheaf — we are only paying
        attention to the information involving elements of the base, not all open sets.
      </p>

      <p>
        We can recover the entire sheaf from this information. This is because we can
        determine the stalks from this information, and we can determine when germs are
        compatible.
      </p>

      <Exercise num="2.5.A" title="important">
        <p>
          Make this precise. How can you recover a sheaf <M>{String.raw`\sF`}</M> from this
          partial information?
        </p>
      </Exercise>

      <p>
        This suggests a notion, called a <strong>sheaf on a base</strong>. A{' '}
        <strong>sheaf of sets</strong> (or abelian groups, rings, . . .){' '}
        <strong>on a base</strong> <M>{String.raw`\{B_i\}`}</M> is the following. For each{' '}
        <M>{String.raw`B_i`}</M> in the base, we have a set{' '}
        <M>{String.raw`F(B_i)`}</M>. If <M>{String.raw`B_i \subset B_j`}</M>, we have maps{' '}
        <M>{String.raw`\operatorname{res}_{B_j,B_i} : F(B_j) \to F(B_i)`}</M>, with{' '}
        <M>{String.raw`\operatorname{res}_{B_i,B_i} = \id_{F(B_i)}`}</M>. (Things called “
        <M>{String.raw`B`}</M>” are always assumed to be in the base.) If{' '}
        <M>{String.raw`B_i \subset B_j \subset B_k`}</M>, then{' '}
        <M>{String.raw`\operatorname{res}_{B_k,B_i} = \operatorname{res}_{B_j,B_i} \circ \operatorname{res}_{B_k,B_j}`}</M>
        . So far we have defined a <strong>presheaf on a base</strong>{' '}
        <M>{String.raw`\{B_i\}`}</M>.
      </p>

      <p>
        We also require the <strong>base identity axiom</strong>: If{' '}
        <M>{String.raw`B = \cup B_i`}</M>, then if <M>{String.raw`f, g \in F(B)`}</M> are
        such that{' '}
        <M>{String.raw`\operatorname{res}_{B,B_i} f = \operatorname{res}_{B,B_i} g`}</M>{' '}
        for all <M>{String.raw`i`}</M>, then <M>{String.raw`f = g`}</M>.
      </p>

      <p>
        We require the <strong>base gluability axiom</strong> too: If{' '}
        <M>{String.raw`B = \cup B_i`}</M>, and we have{' '}
        <M>{String.raw`f_i \in F(B_i)`}</M> such that <M>{String.raw`f_i`}</M> agrees with{' '}
        <M>{String.raw`f_j`}</M> on any basic open set contained in{' '}
        <M>{String.raw`B_i \cap B_j`}</M> (i.e.,{' '}
        <M>{String.raw`\operatorname{res}_{B_i,B_k} f_i = \operatorname{res}_{B_j,B_k} f_j`}</M>{' '}
        for all <M>{String.raw`B_k \subset B_i \cap B_j`}</M>) then there exists{' '}
        <M>{String.raw`f \in F(B)`}</M> such that{' '}
        <M>{String.raw`\operatorname{res}_{B,B_i} f = f_i`}</M> for all{' '}
        <M>{String.raw`i`}</M>.
      </p>

      <Theorem num="2.5.1">
        <p>
          — Suppose <M>{String.raw`\{B_i\}`}</M> is a base on <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`F`}</M> is a sheaf of sets on this base. Then there is a sheaf{' '}
          <M>{String.raw`\sF`}</M> extending <M>{String.raw`F`}</M> (with isomorphisms{' '}
          <M>{String.raw`\sF(B_i) \cong F(B_i)`}</M> agreeing with the restriction maps).
          This sheaf <M>{String.raw`\sF`}</M> is unique up to unique isomorphism.
        </p>
      </Theorem>

      <Proof>
        <p>
          We will define <M>{String.raw`\sF`}</M> as the sheaf of compatible germs of{' '}
          <M>{String.raw`F`}</M>.
        </p>
        <p>
          Define the stalk of a presheaf <M>{String.raw`F`}</M> on a base at{' '}
          <M>{String.raw`p \in X`}</M> by
        </p>
        <MD>{String.raw`F_p = \varinjlim F(B_i)`}</MD>
        <p>
          where the colimit is over all <M>{String.raw`B_i`}</M> (in the base) containing{' '}
          <M>{String.raw`p`}</M>.
        </p>
        <p>
          We will say a family of germs in an open set <M>{String.raw`U`}</M> is{' '}
          <strong>compatible near <M>{String.raw`p`}</M></strong> if there is a section{' '}
          <M>{String.raw`s`}</M> of <M>{String.raw`F`}</M> over some{' '}
          <M>{String.raw`B_i`}</M> containing <M>{String.raw`p`}</M> such that the germs
          over <M>{String.raw`B_i`}</M> are precisely the germs of{' '}
          <M>{String.raw`s`}</M>. More formally, define
        </p>
        <MD>{String.raw`
\begin{aligned}
\sF(U) \ :=\ & \{(f_p \in F_p)_{p \in U} : \text{for all } p \in U, \text{ there exists } B \text{ with } p \in B \subset U,\ s \in F(B), \\
& \ \ \text{with } s_q = f_q \text{ for all } q \in B\}
\end{aligned}`}</MD>
        <p>where each <M>{String.raw`B`}</M> is in our base.</p>
        <p>
          This is a sheaf (for the same reasons that the sheaf of compatible germs was, cf.
          Exercise 2.4.I).
        </p>
        <p>
          I next claim that if <M>{String.raw`B`}</M> is in our base, the natural map{' '}
          <M>{String.raw`F(B) \to \sF(B)`}</M> is an isomorphism.
        </p>

        <Exercise num="2.5.B">
          <p>
            Verify that <M>{String.raw`F(B) \to \sF(B)`}</M> is an isomorphism, likely by
            showing that it is injective and surjective (or else by describing the inverse
            map and verifying that it is indeed inverse). Possible hint: elements of{' '}
            <M>{String.raw`\sF(B)`}</M> are determined by stalks, as are elements of{' '}
            <M>{String.raw`F(B)`}</M>.
          </p>
        </Exercise>

        <p>
          It will be clear from your solution to Exercise 2.5.B that the restriction maps
          for <M>{String.raw`F`}</M> are the same as the restriction maps of{' '}
          <M>{String.raw`\sF`}</M> (for elements of the base).
        </p>
        <p>
          Finally, you should verify to your satisfaction that <M>{String.raw`\sF`}</M> is
          indeed unique up to unique isomorphism. (First be sure that you understand what
          this means!)
        </p>
      </Proof>

      <Expand kind="widget" title="Reconstruct a section from base data only">
        <p>
          The base carries strictly less information than the sheaf — nothing is recorded
          over a non-basic open. Yet the germs are already determined, and “compatible
          germs” is a purely local condition that only ever consults basic opens. That is
          the whole trick.
        </p>
        <SheafOnBaseWidget />
      </Expand>

      <p>
        Theorem 2.5.1 shows that sheaves on <M>{String.raw`X`}</M> can be recovered from
        their “restriction to a base”. It is clear from the argument (and in particular the
        solution to the Exercise 2.5.B) that if <M>{String.raw`\sF`}</M> is a sheaf and{' '}
        <M>{String.raw`F`}</M> is the corresponding sheaf on the base{' '}
        <M>{String.raw`B`}</M>, then for any <M>{String.raw`p \in X`}</M>,{' '}
        <M>{String.raw`\sF_p`}</M> is naturally isomorphic to <M>{String.raw`F_p`}</M>.
      </p>

      <p>
        Theorem 2.5.1 is a statement about objects in a category, so we should hope for a
        similar statement about morphisms.
      </p>

      <Exercise
        num="2.5.C"
        title="important: morphisms of sheaves correspond to morphisms of sheaves on a base"
      >
        <p>
          Suppose <M>{String.raw`\{B_i\}`}</M> is a base for the topology of{' '}
          <M>{String.raw`X`}</M>. A morphism <M>{String.raw`F \to G`}</M> of sheaves on the
          base is a collection of maps <M>{String.raw`F(B_k) \to G(B_k)`}</M> such that the
          diagram
        </p>
        <MD>{String.raw`
\begin{array}{ccc}
F(B_i) & \longrightarrow & G(B_i) \\
{\scriptstyle \operatorname{res}_{B_i,B_j}}\big\downarrow & & \big\downarrow{\scriptstyle \operatorname{res}_{B_i,B_j}} \\
F(B_j) & \longrightarrow & G(B_j)
\end{array}`}</MD>
        <p>
          commutes for all <M>{String.raw`B_j \into B_i`}</M>.
        </p>
        <p>
          (a) Verify that a morphism of sheaves is determined by the induced morphism of
          sheaves on the base.
        </p>
        <p>
          (b) Show that a morphism of sheaves on the base gives a morphism of the induced
          sheaves. (Possible hint: compatible stalks.)
        </p>
      </Exercise>

      <Remark num="2.5.2">
        <p>
          The above constructions and arguments describe an{' '}
          <C id="equivalence-of-categories">equivalence of categories</C> (§1.2.21) between
          sheaves on <M>{String.raw`X`}</M> and sheaves on a given base of{' '}
          <M>{String.raw`X`}</M>. There is no new content to this statement, but you may
          wish to think through what it means. What are the functors in each direction? Why
          aren’t their compositions the identity?
        </p>
      </Remark>

      <Remark num="2.5.3">
        <p>
          It will be useful to extend these notions to{' '}
          <M>{String.raw`\sO_X`}</M>-modules (see for example Exercise 13.3.C). You will
          readily be able to verify that there is a correspondence (really, equivalence of
          categories) between <M>{String.raw`\sO_X`}</M>-modules and “
          <M>{String.raw`\sO_X`}</M>-modules on a base”. Rather than working out the
          details, you should just informally think through the main points: what is an “
          <M>{String.raw`\sO_X`}</M>-module on a base”? Given an{' '}
          <M>{String.raw`\sO_X`}</M>-module on a base, why is the corresponding sheaf
          naturally an <M>{String.raw`\sO_X`}</M>-module? Later, if you are forced at
          gunpoint to fill in details, you will be able to.
        </p>
      </Remark>

      <Exercise num="2.5.D" title="important">
        <p>
          Suppose <M>{String.raw`X = \cup U_i`}</M> is an open cover of{' '}
          <M>{String.raw`X`}</M>, and we have sheaves <M>{String.raw`\sF_i`}</M> on{' '}
          <M>{String.raw`U_i`}</M> along with isomorphisms{' '}
          <M>{String.raw`\varphi_{ij} : \sF_i|_{U_i \cap U_j} \to \sF_j|_{U_i \cap U_j}`}</M>{' '}
          (with <M>{String.raw`\varphi_{ii}`}</M> the identity) that agree on triple
          overlaps, i.e.,{' '}
          <M>{String.raw`\varphi_{jk} \circ \varphi_{ij} = \varphi_{ik}`}</M> on{' '}
          <M>{String.raw`U_i \cap U_j \cap U_k`}</M> (this is called the{' '}
          <C id="cocycle-condition">cocycle condition</C>, for reasons we ignore). Show
          that these sheaves can be glued together into a sheaf <M>{String.raw`\sF`}</M> on{' '}
          <M>{String.raw`X`}</M> (unique up to unique isomorphism), such that{' '}
          <M>{String.raw`\sF_i \cong \sF|_{U_i}`}</M>, and the isomorphisms over{' '}
          <M>{String.raw`U_i \cap U_j`}</M> are the obvious ones. (Thus we can “glue sheaves
          together”, using limited patching information.) Warning: we are not assuming this
          is a finite cover, so you cannot use induction. For this reason this exercise can
          be perplexing. (You can use the ideas of this section to solve this problem, but
          you don’t necessarily need to. Hint: As the base, take those open sets contained
          in some <M>{String.raw`U_i`}</M>. Small observation: the hypothesis on{' '}
          <M>{String.raw`\varphi_{ii}`}</M> is extraneous, as it follows from the cocycle
          condition.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Dial the cocycle condition on and off">
        <CocycleWidget />
      </Expand>

      <Remark num="2.5.4" title="Important">
        <p>
          We will repeatedly see the theme of constructing some object by gluing, in many
          different contexts. Keep an eye out for it! In each case, we carefully consider
          what information we need in order to glue.
        </p>
      </Remark>

      <Remark num="2.5.5" title="for experts">
        <p>
          Exercise 2.5.D almost says that the “set” of sheaves forms a sheaf itself, but not
          quite. Making this precise leads one to the notion of a{' '}
          <C id="stack">stack</C>.
        </p>
      </Remark>

      <Exercise num="2.5.E" title="unimportant">
        <p>
          Suppose a morphism of sheaves <M>{String.raw`F \to G`}</M> on a base{' '}
          <M>{String.raw`\{B_i\}`}</M> is surjective for all <M>{String.raw`B_i`}</M> (i.e.,{' '}
          <M>{String.raw`F(B_i) \to G(B_i)`}</M> is surjective for all{' '}
          <M>{String.raw`i`}</M>). Show that the corresponding morphism of sheaves (not on
          the base) is surjective (or more precisely: an epimorphism). The converse is not
          true, unlike the case for injectivity. This gives a useful sufficient criterion
          for “surjectivity”: a morphism of sheaves is an epimorphism (“surjective”) if it
          is surjective for sections on a base. You may enjoy trying this out with Example
          2.4.10 (dealing with holomorphic functions in the classical topology on{' '}
          <M>{String.raw`X = \C`}</M>), showing that the exponential map{' '}
          <M>{String.raw`\exp : \sO_X \to \sO_X^*`}</M> is surjective, using the base of
          contractible open sets.
        </p>
      </Exercise>
    </Section>
  )
}
