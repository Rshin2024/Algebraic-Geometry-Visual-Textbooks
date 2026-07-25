import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Fig, Theorem, Exercise, Remark, RunIn, Ref, Cite,
  WidgetFrame, Row, Choice, Toggle, Readout, Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Lifting a germ of a curve: 0, 1 or 2 ways to fill in the closed point. */
function LiftingWidget() {
  const [target, setTarget] = useState<'sep' | 'doubled' | 'affine'>('sep')
  const info = {
    sep: { lifts: '1', verdict: 'separated and universally closed', note: 'exactly one lift always exists: proper' },
    doubled: { lifts: '2', verdict: 'NOT separated', note: 'two lifts: the criterion for separatedness fails' },
    affine: { lifts: '0 or 1', verdict: 'separated, not universally closed', note: 'at most one lift, but sometimes none: not proper' },
  }[target]
  return (
    <WidgetFrame
      title="How many ways can you fill in the origin?"
      onReset={() => setTarget('sep')}
      caption={
        <>
          <M>{String.raw`\Spec A`}</M> is a germ of a curve and{' '}
          <M>{String.raw`\Spec K(A)`}</M> is that germ with its closed point removed. Given a map of
          the punctured germ into <M>{String.raw`X`}</M>, the valuative criteria ask how many ways
          the map extends over the closed point: at most one is separatedness (Theorem 12.7.1), at
          least one is universal closedness, and exactly one is properness (Theorem 12.7.6).
        </>
      }
    >
      <Row>
        <Choice
          value={target}
          onChange={setTarget}
          options={[
            { value: 'sep', label: 'X = ℙ¹' },
            { value: 'doubled', label: 'X = line with doubled origin' },
            { value: 'affine', label: 'X = 𝔸¹ − {0}' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="number of lifts" value={info.lifts} />
        <Readout label="verdict" value={info.verdict} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.6, 1.8]} height={220}>
        <Seg from={[-2.2, -1]} to={[2.2, -1]} stroke="#44403c" width={1.6} />
        <Dot x={0} y={-1} r={3} />
        <Note x={-2.15} y={-1.5}>Spec A (the germ); the dot is the closed point</Note>
        {target === 'doubled' ? (
          <>
            <Seg from={[-2.2, 0.9]} to={[2.2, 0.9]} stroke="#7c3aed" width={1.6} />
            <Dot x={0} y={0.9} r={3.4} fill="#7c3aed" />
            <Dot x={0} y={0.45} r={3.4} fill="#0d9488" />
            <Seg from={[0, -0.75]} to={[0, 0.72]} arrow stroke="#7c3aed" dash="4 3" />
            <Seg from={[0, -0.75]} to={[0, 0.3]} arrow stroke="#0d9488" dash="4 3" />
            <Note x={0.25} y={0.12}>two choices</Note>
          </>
        ) : target === 'affine' ? (
          <>
            <Seg from={[-2.2, 0.9]} to={[-0.12, 0.9]} stroke="#7c3aed" width={1.6} />
            <Seg from={[0.12, 0.9]} to={[2.2, 0.9]} stroke="#7c3aed" width={1.6} />
            <Dot x={0} y={0.9} r={3.4} hollow fill="#a8a29e" />
            <Seg from={[0, -0.75]} to={[0, 0.72]} arrow stroke="#a8a29e" dash="4 3" />
            <Note x={0.25} y={0.12}>nowhere to go</Note>
          </>
        ) : (
          <>
            <ParamCurve
              x={(t) => 2.2 * Math.cos(t)}
              y={(t) => 0.9 + 0.55 * Math.sin(t)}
              t0={0}
              t1={2 * Math.PI}
              closed
            />
            <Dot x={0} y={0.9} r={3.4} fill="#7c3aed" />
            <Seg from={[0, -0.75]} to={[0, 0.72]} arrow stroke="#7c3aed" dash="4 3" />
            <Note x={0.25} y={0.12}>one and only one</Note>
          </>
        )}
      </Plot>
      <p className="text-[12.5px] text-stone-600">{info.note}</p>
    </WidgetFrame>
  )
}

/** The family of three valuative criteria. */
function CriteriaFamilyWidget() {
  const [which, setWhich] = useState<'sep' | 'uc' | 'proper'>('sep')
  const rows = {
    sep: { name: 'separated', count: 'at most one', thm: 'Theorem 12.7.1 / 12.7.4' },
    uc: { name: 'universally closed', count: 'at least one', thm: 'Theorem 12.7.6 / 12.7.9' },
    proper: { name: 'proper', count: 'exactly one', thm: 'Theorem 12.7.6 / 12.7.9' },
  }[which]
  return (
    <WidgetFrame
      title="One diagram, three theorems"
      onReset={() => setWhich('sep')}
      caption={
        <>
          A comparison of Theorems 12.7.1, 12.7.6 and 12.7.9 will convince you that these three
          criteria naturally form a family. In the case where <M>{String.raw`Y`}</M> is a field,
          they say that limits of one-parameter families are unique, exist, and exist uniquely
          respectively.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'sep', label: 'separated' },
            { value: 'uc', label: 'universally closed' },
            { value: 'proper', label: 'proper' },
          ]}
        />
        <Readout label="number of fillings" value={rows.count} />
        <Readout label="reference" value={rows.thm} />
      </Row>
      <Diagram
        nodes={[
          { id: 'K', at: [0, 0], label: 'Spec K(A)' },
          { id: 'X', at: [1, 0], label: 'X' },
          { id: 'A', at: [0, 1], label: 'Spec A' },
          { id: 'Y', at: [1, 1], label: 'Y' },
        ]}
        arrows={[
          { from: 'K', to: 'X' },
          { from: 'K', to: 'A' },
          { from: 'X', to: 'Y', label: 'π' },
          { from: 'A', to: 'Y' },
          { from: 'A', to: 'X', label: rows.count, dash: true },
        ]}
      />
    </WidgetFrame>
  )
}

/** Regular closed points of a curve ↔ discrete valuations on K(X). */
function PointsVsValuationsWidget() {
  const [proper, setProper] = useState(true)
  return (
    <WidgetFrame
      title="Closed points ↔ discrete valuations"
      onReset={() => setProper(true)}
      caption={
        <>
          Exercise 12.7.B: distinct regular closed points of a separated curve give distinct discrete
          valuations on <M>{String.raw`K(X)`}</M>. Exercise 12.7.G upgrades this to a bijection once
          the curve is regular and <em>proper</em>: properness supplies the missing points, one for
          each valuation. Delete a point and the corresponding valuation is left with nowhere to
          live.
        </>
      }
    >
      <Row>
        <Toggle label="X is proper (nothing removed)" value={proper} onChange={setProper} />
        <Readout label="closed points" value={proper ? 'all of them' : 'one has been removed'} />
        <Readout label="discrete valuations on K(X)" value="unchanged" />
        <Readout label="bijection?" value={proper ? 'yes' : 'no — an unmatched valuation'} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.2, 1.4]} height={170}>
        <ParamCurve x={(t) => 2.2 * Math.cos(t)} y={(t) => 0.7 * Math.sin(t)} t0={0} t1={2 * Math.PI} closed />
        {[0, 1, 2, 3, 4].map((i) => {
          const t = 0.4 + (i * 2 * Math.PI) / 5
          const x = 2.2 * Math.cos(t), y = 0.7 * Math.sin(t)
          if (!proper && i === 2) return <Dot key={i} x={x} y={y} r={4} hollow fill="#e11d48" />
          return <Dot key={i} x={x} y={y} r={3.4} />
        })}
        <Note x={-2.5} y={-1.05}>{proper ? 'every valuation has its point' : 'one valuation has lost its point'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S127() {
  return (
    <Section num="12.7" title="⋆Valuative criteria for separatedness and properness">
      <p>
        (The only reason this section is placed here is that we need the theory of discrete valuation
        rings.)
      </p>
      <p>
        In reasonable circumstances, it is possible to verify separatedness by checking only maps
        from spectra of valuations rings. There are four reasons you might like this (even if you
        never use it). First, it gives useful intuition for what{' '}
        <C id="separated-morphism">separated morphisms</C> look like. Second, given that we
        understand schemes by maps to them (the <C id="yoneda-lemma">Yoneda philosophy</C>), we might
        expect to understand morphisms by mapping certain maps of schemes to them, and this is how
        you can interpret the diagram appearing in the valuative criterion. And the third concrete
        reason is that one of the two directions in the statement is much easier (a special case of
        the Reduced-to-Separated Theorem 10.2.2, see Exercise 12.7.A), and this is the direction we
        will repeatedly use. Finally, the criterion is very useful!
      </p>
      <p>Similarly, there is a valuative criterion for properness.</p>
      <p>
        In this section, we will meet the valuative criteria, but aside from outlining the proof of
        one result (the DVR version of the valuative criterion of separatedness), we will not give
        proofs, and satisfy ourselves with references. There are two reasons for this controversial
        decision. First, the proofs require the development of some commutative algebra involving
        valuation rings that we will not otherwise need. Second, we will not use these results in any
        essential way later in this book.
      </p>
      <p>
        We begin with a valuative criterion for separatedness that applies in a case that will
        suffice for the interests of most people, that of finite type morphisms of Noetherian
        schemes. We will then give a more general version for more general readers.
      </p>

      <Theorem num="12.7.1" title="Valuative criterion for separatedness, DVR version">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of finite type of locally
          Noetherian schemes. Then <M>{String.raw`\pi`}</M> is separated if and only if the following
          condition holds: for any discrete valuation ring <M>{String.raw`A`}</M>, and any diagram of
          the form
        </p>
        <EqTag tag="12.7.1.1">{String.raw`\begin{array}{ccc}
\Spec K(A) & \longrightarrow & X \\
{\scriptstyle \text{open emb.}}\big\downarrow & & \big\downarrow{\scriptstyle \pi} \\
\Spec A & \longrightarrow & Y
\end{array}`}</EqTag>
        <p>
          (where the vertical morphism on the left corresponds to the inclusion{' '}
          <M>{String.raw`A \into K(A)`}</M>), there is at most one morphism{' '}
          <M>{String.raw`\Spec A \to X`}</M> such that the diagram
        </p>
        <EqTag tag="12.7.1.2">{String.raw`\begin{array}{ccc}
\Spec K(A) & \longrightarrow & X \\
{\scriptstyle \text{open emb.}}\big\downarrow & \nearrow{\scriptstyle \leq 1} & \big\downarrow{\scriptstyle \pi} \\
\Spec A & \longrightarrow & Y
\end{array}`}</EqTag>
        <p>commutes.</p>
      </Theorem>

      <p>
        The idea behind the proof is explained in <Ref to="/ch12#s12.7">§12.7.3</Ref>. We can show
        one direction right away, in the next exercise.
      </p>

      <Exercise num="12.7.A" title="the easy direction">
        <p>
          Use the Reduced-to-Separated Theorem 10.2.2 to prove one direction of the theorem: that if{' '}
          <M>{String.raw`\pi`}</M> is separated, then the valuative criterion holds.
        </p>
      </Exercise>

      <Exercise num="12.7.B">
        <p>
          Suppose <M>{String.raw`X`}</M> is an irreducible Noetherian separated curve. If{' '}
          <M>{String.raw`p \in X`}</M> is a regular closed point, then{' '}
          <M>{String.raw`\sO_{X,p}`}</M> is a discrete valuation ring, so each regular point yields a
          discrete valuation on <M>{String.raw`K(X)`}</M>. Use the previous exercise to show that
          distinct points yield distinct discrete valuations.
        </p>
      </Exercise>

      <p>
        Here is the intuition behind the valuative criterion (see Figure 12.5). We think of{' '}
        <M>{String.raw`\Spec`}</M> of a discrete valuation ring <M>{String.raw`A`}</M> as a “germ of
        a curve”, and <M>{String.raw`\Spec K(A)`}</M> as the “germ minus the origin” (even though it
        is just a point!). Then the valuative criterion says that if we have a map from a germ of a
        curve to <M>{String.raw`Y`}</M>, and have a lift of the map away from the origin to{' '}
        <M>{String.raw`X`}</M>, then there is at most one way to lift the map from the entire germ.
        In the case where <M>{String.raw`Y`}</M> is the spectrum of a field, you can think of this as
        saying that limits of one-parameter families are unique (if they exist).
      </p>

      <Fig id="12.5" />

      <Expand kind="widget" title="Count the ways to fill in the origin">
        <p>
          Everything in this section is a count of extensions of one map. Choose a target and see
          whether the closed point of the germ has zero, one, or two places to go.
        </p>
        <LiftingWidget />
      </Expand>

      <p>
        For example, this captures the idea of what is wrong with the map of the line with the
        doubled origin over <M>{String.raw`k`}</M> (Figure 12.6): we take{' '}
        <M>{String.raw`\Spec A`}</M> to be the germ of the affine line at the origin, and consider
        the map of the germ minus the origin to the line with doubled origin. Then we have two
        choices for how the map can extend over the origin.
      </p>

      <Fig id="12.6" />

      <Expand kind="widget" title="One diagram, three theorems">
        <p>
          The same square governs separatedness, universal closedness and properness; only the
          numeral attached to the dashed arrow changes. Switch it and read the three statements off
          the picture.
        </p>
        <CriteriaFamilyWidget />
      </Expand>

      <Exercise num="12.7.C">
        <p>
          Make this precise: show that map of the line with doubled origin over{' '}
          <M>{String.raw`k`}</M> to <M>{String.raw`\Spec k`}</M> fails the valuative criterion for
          separatedness. (Earlier arguments were given in Exercises 10.1.D and 10.2.C.)
        </p>
      </Exercise>

      <Remark num="12.7.2" star={2} title="Remark for experts: moduli spaces and the valuative criterion for separatedness">
        <p>
          If <M>{String.raw`Y = \Spec k`}</M>, and <M>{String.raw`X`}</M> is a (fine){' '}
          <C id="moduli-space">moduli space</C> (a term we won’t define here) of some type of object,
          then the question of the separatedness of <M>{String.raw`X`}</M> (over{' '}
          <M>{String.raw`\Spec k`}</M>) has a natural interpretation: given a family of your objects
          parametrized by a “punctured discrete valuation ring”, is there always at most one way of
          extending it over the closed point?
        </p>
      </Remark>

      <p>
        <RunIn>
          12.7.3. Idea behind the proof of Theorem 12.7.1 (the valuative criterion for separatedness,
          DVR version).
        </RunIn>{' '}
        (One direction was done in Exercise 12.7.A.) If <M>{String.raw`\pi`}</M> is not separated,
        our goal is to produce a diagram <M>{String.raw`(12.7.1.1)`}</M> that can be completed to{' '}
        <M>{String.raw`(12.7.1.2)`}</M> in more than one way. If <M>{String.raw`\pi`}</M> is not
        separated, then <M>{String.raw`\delta \colon X \to X \times_Y X`}</M> is a locally closed
        embedding that is not a closed embedding.
      </p>

      <Exercise num="12.7.D">
        <p>
          Show that you can find points <M>{String.raw`p`}</M> not in the diagonal{' '}
          <M>{String.raw`\Delta`}</M> of <M>{String.raw`X \times_Y X`}</M> and{' '}
          <M>{String.raw`q`}</M> in <M>{String.raw`\Delta`}</M> such that{' '}
          <M>{String.raw`p \in \overline{q}`}</M>, and there are no points “between{' '}
          <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M>” (no points <M>{String.raw`r`}</M>{' '}
          distinct from <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> with{' '}
          <M>{String.raw`p \in \overline{r}`}</M> and{' '}
          <M>{String.raw`r \in \overline{q}`}</M>). (Exercise 7.4.C may shed some light.)
        </p>
      </Exercise>

      <p>
        Let <M>{String.raw`Q`}</M> be the scheme obtained by giving the induced reduced subscheme
        structure to <M>{String.raw`\overline{q}`}</M>. Let{' '}
        <M>{String.raw`B = \sO_{Q,p}`}</M> be the local ring of <M>{String.raw`Q`}</M> at{' '}
        <M>{String.raw`p`}</M>.
      </p>

      <Exercise num="12.7.E">
        <p>
          Show that <M>{String.raw`B`}</M> is a Noetherian local integral domain of dimension{' '}
          <M>{String.raw`1`}</M>.
        </p>
      </Exercise>

      <p>
        If <M>{String.raw`B`}</M> were regular, then we would be done: composing the inclusion
        morphism <M>{String.raw`Q \to X \times_Y X`}</M> with the two projections induces the same
        morphism <M>{String.raw`q \to X`}</M> (i.e.,{' '}
        <M>{String.raw`\Spec \kappa(q) \to X`}</M>) but different extensions to{' '}
        <M>{String.raw`B`}</M> precisely because <M>{String.raw`p`}</M> is not in the diagonal. To
        complete the proof, one shows that the normalization of <M>{String.raw`B`}</M> is Noetherian;
        then localizing at any prime above <M>{String.raw`p`}</M> (there is one by the{' '}
        <C id="lying-over-theorem">Lying Over Theorem</C> 7.2.5) yields the desired discrete
        valuation ring <M>{String.raw`A`}</M>.
      </p>
      <p>
        For an actual proof, see <Cite k="Stacks" at="tag 0207" /> or{' '}
        <Cite k="Gr-EGA" at="II.72.3" />.
      </p>
      <p>
        With a more powerful invocation of commutative algebra, we can prove a valuative criterion
        with much less restrictive hypotheses.
      </p>

      <Theorem num="12.7.4" title="Valuative criterion for separatedness">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
          <C id="quasiseparated">quasiseparated</C> morphism. Then <M>{String.raw`\pi`}</M> is
          separated if and only if for any valuation ring <M>{String.raw`A`}</M> with function field{' '}
          <M>{String.raw`K`}</M>, and any diagram of the form{' '}
          <M>{String.raw`(12.7.1.1)`}</M>, there is at most one morphism{' '}
          <M>{String.raw`\Spec A \to X`}</M> such that the diagram{' '}
          <M>{String.raw`(12.7.1.2)`}</M> commutes.
        </p>
      </Theorem>

      <p>
        Because I have already failed to completely prove the DVR version, I feel no urge to prove
        this harder fact. The proof of one direction, that <M>{String.raw`\pi`}</M> separated implies
        that the criterion holds, follows from the identical argument as in Exercise 12.7.A. For a
        complete proof, see <Cite k="Stacks" at="tags 01KY and 01KZ" /> or{' '}
        <Cite k="Gr-EGA" at="II.7.2.3" />.
      </p>

      <p>
        <RunIn>12.7.5. Valuative criteria for (universal closedness and) properness.</RunIn>
      </p>
      <p>
        There is a valuative criterion for properness too. It is philosophically useful, and
        sometimes directly useful, although we won’t need it. It naturally comes from the valuative
        criterion for separatedness combined with a valuative criterion for universal closedness.
      </p>

      <Theorem num="12.7.6" title="Valuative criterion for universal closedness and properness, DVR version">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of finite type of locally
          Noetherian schemes. Then <M>{String.raw`\pi`}</M> is{' '}
          <C id="universally-closed">universally closed</C> (resp.{' '}
          <C id="proper-morphism">proper</C>) if and only if for any discrete valuation ring{' '}
          <M>{String.raw`A`}</M> and any diagram <M>{String.raw`(12.7.1.1)`}</M>, there is at least
          one (resp. exactly one) morphism <M>{String.raw`\Spec A \to X`}</M> such that the diagram{' '}
          <M>{String.raw`(12.7.1.2)`}</M> commutes.
        </p>
      </Theorem>

      <p>
        See <Cite k="Gr-EGA" at="II.7.3.8" />, <Cite k="Ha1" at="Thm. II.4.7" />, or{' '}
        <Cite k="Gr-EGA’" at="I.5.5" /> for proofs. A comparison with Theorem 12.7.1 will convince
        you that these three criteria naturally form a family.
      </p>
      <p>
        In the case where <M>{String.raw`Y`}</M> is a field, you can think of the valuative criterion
        of properness as saying that limits of one-parameter families in proper varieties always
        exist, and are unique. This is a useful intuition for the notion of properness.
      </p>

      <Exercise num="12.7.F" title="easy">
        <p>
          Use the valuative criterion for properness to prove that{' '}
          <M>{String.raw`\P^n_A \to \Spec A`}</M> is proper if <M>{String.raw`A`}</M> is Noetherian.
          (Don’t be fooled: Because this requires the valuative criterion, this is a difficult way to
          prove a fact that we already showed in Theorem 10.3.5.)
        </p>
      </Exercise>

      <Exercise num="12.7.G" title="cf. Exercise 12.7.B">
        <p>
          Suppose <M>{String.raw`X`}</M> is an irreducible regular (Noetherian) curve, proper over a
          field <M>{String.raw`k`}</M> (respectively, over <M>{String.raw`\Z`}</M>). Describe a
          bijection between the discrete valuations on <M>{String.raw`K(X)`}</M> for which the
          elements of <M>{String.raw`k`}</M> (respectively <M>{String.raw`\Z`}</M>) have valuation{' '}
          <M>{String.raw`0`}</M>, and the closed points of <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Properness restores the missing points">
        <p>
          Exercises 12.7.B and 12.7.G together say that a proper regular curve <em>is</em> its set of
          discrete valuations. Removing a point breaks the bijection in the obvious direction — the
          valuation is still there, but its point is gone.
        </p>
        <PointsVsValuationsWidget />
      </Expand>

      <Remark num="12.7.7" title="Remarks for experts">
        <p>
          There is a moduli-theoretic interpretation similar to that for separatedness
          (Remark 12.7.2): <M>{String.raw`X`}</M> is proper if and only if there is always precisely
          one way of filling in a family over a punctured spectrum of a discrete valuation ring.
        </p>
      </Remark>

      <p>
        <RunIn>12.7.8.</RunIn> Finally, here is a fancier version of the valuative criterion for
        universal closedness and properness.
      </p>

      <Theorem num="12.7.9" title="Valuative criterion for universal closedness and properness">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a quasiseparated, finite type (hence
          quasicompact) morphism. Then <M>{String.raw`\pi`}</M> is universally closed (resp. proper)
          if and only if the following condition holds. For any valuation ring{' '}
          <M>{String.raw`A`}</M> and any diagram of the form <M>{String.raw`(12.7.1.1)`}</M>, there
          is at least one (resp. exactly one) morphism{' '}
          <M>{String.raw`\Spec A \to X`}</M> such that the diagram{' '}
          <M>{String.raw`(12.7.1.2)`}</M> commutes.
        </p>
      </Theorem>

      <p>
        Clearly the valuative criterion for properness is a consequence of the valuative criterion
        for separatedness (Theorem 12.7.4) and the valuative criterion for universal closedness. For
        proofs, see <Cite k="Stacks" at="tag 01KF" /> or <Cite k="Gr-EGA" at="II.7.3.8" />.
      </p>

      <p>
        <RunIn>12.7.10. On the importance of valuation rings in general.</RunIn> Although we have
        only discussed discrete valuation rings in depth, general valuation rings should not be
        thought of as an afterthought. Serre makes the case to Grothendieck in a letter,{' '}
        <Cite k="GrS" at="p. 125" />:
      </p>
      <blockquote className="my-3 border-l-2 border-stone-300 pl-4 italic text-stone-700">
        <p>
          Tu es bien sévère pour les Valuations! Je persiste pourtant à les garder, pour plusieurs
          raisons: d’abord une pratique: <M>{String.raw`n`}</M> rédacteurs ont sué dessus, il n’y a
          rien à reprocher au fourbi, on ne doit pas le vider sans raisons très sérieuses (et tu n’en
          as pas). … Même un noethérien impénitent a besoin des valuations discrètes, et de leurs
          extension; en fait, Tate, Dwork, et tous les gen <M>{String.raw`p`}</M>-adiques te diront
          qu’on ne peut se limiter au cas discret et que le cas de rang{' '}
          <M>{String.raw`1`}</M> est indispensable; à ce moment, les méthodes noethériennes
          deviennent un vrai carcan, et on comprend beaucoup mieux en rédigeant le cas général que
          uniquement le cas de rang <M>{String.raw`1`}</M>. … Il n’y a pas lieu d’en faire un plat,
          bien sûr, et c’est pourquoi j’avias vivement combattu le plan Weil initial qui en faisait
          le théorème central de l’Algèbre Commutative, mais d’autre part il faut le garder.
        </p>
      </blockquote>
      <blockquote className="my-3 border-l-2 border-stone-300 pl-4 italic text-stone-700">
        <p>
          You are very harsh on Valuations! I persist nonetheless in keeping them, for several
          reasons, of which the first is practical: <M>{String.raw`n`}</M> people have sweated over
          them, there is nothing wrong with the result, and it should not be thrown out without very
          serious reasons (which you do not have). …Even an unrepentant Noetherian needs discrete
          valuations and their extensions; in fact, Tate, Dwork and all the{' '}
          <M>{String.raw`p`}</M>-adic people will tell you that one cannot restrict oneself to the
          discrete case and the rank <M>{String.raw`1`}</M> case is indispensable; Noetherian methods
          then become a burden, and one understands much better if one considers the general case and
          not only the rank <M>{String.raw`1`}</M> case. …It is not worth making a mountain out of
          it, of course, which is why I energetically fought Weil’s original plan to make it the
          central theorem of Commutative Algebra, but on the other hand it must be kept.
        </p>
      </blockquote>
    </Section>
  )
}
