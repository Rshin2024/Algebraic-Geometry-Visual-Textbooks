import { useState } from 'react'
import {
  M, MD, EqTag, Section, Theorem, Proposition, Proof, Exercise, C, Expand,
  WidgetFrame, Row, Slider, Choice, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * Exactness stalk by stalk, on the sequence `0 -> I -> O -> i_{p,*}R -> 0`
 * where `I` is the sheaf of functions vanishing at `p`.
 */
function StalkExactnessWidget() {
  const [q, setQ] = useState(1.4)
  const atP = Math.abs(q) < 1e-9

  return (
    <WidgetFrame
      title="Check exactness one stalk at a time"
      onReset={() => setQ(1.4)}
      caption={
        <>
          Let <M>{String.raw`\sO`}</M> be continuous functions on{' '}
          <M>{String.raw`\R`}</M>, <M>{String.raw`\sI`}</M> the subsheaf of those
          vanishing at <M>{String.raw`p = 0`}</M>, and{' '}
          <M>{String.raw`i_{p,*}\R`}</M> the skyscraper. Slide{' '}
          <M>{String.raw`q`}</M>. Away from <M>{String.raw`p`}</M> the skyscraper stalk is{' '}
          <M>{String.raw`0`}</M> and the inclusion{' '}
          <M>{String.raw`\sI_q \to \sO_q`}</M> is an isomorphism; at{' '}
          <M>{String.raw`p`}</M> the quotient is <M>{String.raw`\R`}</M>. Either way the
          three-term sequence of abelian groups is exact — and that is all one ever has to
          verify.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`q`}</M>} value={q} onChange={setQ} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="I_q" value={atP ? 'm_p ⊂ O_p' : 'O_q'} />
        <Readout label="(i_{p,*}R)_q" value={atP ? 'R' : '0'} />
        <Readout label="exact at q?" value="yes" />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.4, 1.9]} height={180}>
        <Axes />
        <Curve f={(x) => 0.9 * Math.sin(2.1 * x)} stroke="#a8a29e" dash="4 4" />
        <Seg from={[0, 0]} to={[0, 1.7]} stroke="#be123c" width={3} />
        <Dot x={0} y={0} r={4.5} fill="#be123c" label="p" />
        <Dot x={q} y={0} r={5} fill="#7c3aed" label="q" />
        <Note x={-2.3} y={1.7} fill="#57534e">a section of O; sections of I are the ones through p</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Global sections is only left exact: the exponential sequence is exact as
 * sheaves, but `Γ(U, exp)` fails to be onto on an annulus.
 */
function SectionsLeftExactWidget() {
  const [mode, setMode] = useState('annulus')
  const annulus = mode === 'annulus'

  return (
    <WidgetFrame
      title="Γ(U, −) keeps kernels but loses cokernels"
      onReset={() => setMode('annulus')}
      caption={
        <>
          The exponential sequence{' '}
          <M>{String.raw`0 \to \underline{\Z} \to \sO_X \to \sO_X^* \to 1`}</M> is exact —
          checked, as always, on stalks. Apply{' '}
          <M>{String.raw`\Gamma(U, -)`}</M>: the left-hand exactness survives, but the
          right-hand surjection does not. On an annulus the class of{' '}
          <M>{String.raw`z`}</M> in <M>{String.raw`\sO_X^*(U)`}</M> is not{' '}
          <M>{String.raw`\exp`}</M> of anything, and the failure is measured by the winding
          number, an integer. The whole subject of sheaf cohomology grows out of exactly
          this gap.
        </>
      }
    >
      <Row>
        <Choice
          label="U"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'disc', label: 'disc (0 ∉ U)' },
            { value: 'annulus', label: 'annulus around 0' },
          ]}
        />
        <Readout label="0 → Z(U) → O(U) → O*(U)" value="exact" />
        <Readout label="O(U) → O*(U) onto?" value={annulus ? 'no' : 'yes'} />
        <Readout label="obstruction" value={annulus ? 'winding number ∈ Z' : '0'} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2, 2]} height={185}>
        <Axes grid />
        {annulus ? (
          <>
            <ParamCurve x={(t) => 1.8 * Math.cos(t)} y={(t) => 1.8 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            <ParamCurve x={(t) => 0.7 * Math.cos(t)} y={(t) => 0.7 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            <ParamCurve x={(t) => 1.25 * Math.cos(t)} y={(t) => 1.25 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#be123c" width={1.4} dash="4 3" closed />
          </>
        ) : (
          <ParamCurve x={(t) => 1.4 + 1.0 * Math.cos(t)} y={(t) => 1.0 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
        )}
        <Dot x={0} y={0} r={5} fill="#be123c" label="0" />
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section26() {
  return (
    <Section num="2.6" title="Sheaves of abelian groups, and OX-modules, form abelian categories">
      <p>
        We are now ready to see that sheaves of abelian groups, and their cousins,{' '}
        <M>{String.raw`\sO_X`}</M>-modules, form abelian categories. In other words, we may
        treat them similarly to vector spaces, and modules over a ring. In the process of
        doing this, we will see that this is much stronger than an analogy; kernels,
        cokernels, exactness, and so forth can be understood at the level of stalks (which
        are just abelian groups), and the compatibility of the germs will come for free.
      </p>

      <p>
        The category of sheaves of abelian groups on a topological space{' '}
        <M>{String.raw`X`}</M> is clearly an additive category (Definition 1.6.1). In order
        to show that it is an abelian category, we must begin by showing that any morphism{' '}
        <M>{String.raw`\varphi : \sF \to \sG`}</M> has a kernel and a cokernel. We have
        already seen that <M>{String.raw`\varphi`}</M> has a kernel (Exercise 2.3.I): the
        presheaf kernel is a sheaf, and is a kernel in the category of sheaves.
      </p>

      <Exercise num="2.6.A">
        <p>
          Show that the stalk of the kernel is the kernel of the stalks: for all{' '}
          <M>{String.raw`p \in X`}</M>, there is a natural isomorphism
        </p>
        <MD>{String.raw`(\ker(\sF \to \sG))_p \cong \ker(\sF_p \to \sG_p).`}</MD>
      </Exercise>

      <p>
        We next address the issue of the cokernel. Now{' '}
        <M>{String.raw`\varphi : \sF \to \sG`}</M> has a cokernel in the category of
        presheaves; call it <M>{String.raw`\sH^{\mathrm{pre}}`}</M> (where the subscript is
        meant to remind us that this is a presheaf). Let{' '}
        <M>{String.raw`\mathrm{sh} : \sH^{\mathrm{pre}} \to \sH`}</M> be its
        sheafification. Recall that the cokernel is defined using a universal property: it
        is the colimit of the diagram
      </p>

      <EqTag tag="2.6.0.1">{String.raw`
\begin{array}{ccc}
\sF & \xrightarrow{\ \varphi\ } & \sG \\
\big\downarrow & & \\
0 & &
\end{array}`}</EqTag>

      <p>
        in the category of presheaves (cf. (1.6.3.1) and the comment thereafter).
      </p>

      <Proposition num="2.6.1">
        <p>
          — The composition <M>{String.raw`\sG \to \sH`}</M> is the cokernel of{' '}
          <M>{String.raw`\varphi`}</M> in the category of sheaves.
        </p>
      </Proposition>

      <Proof>
        <p>
          We show that it satisfies the universal property. Given any sheaf{' '}
          <M>{String.raw`\mathscr{E}`}</M> and a commutative diagram
        </p>
        <MD>{String.raw`
\begin{array}{ccc}
\sF & \xrightarrow{\ \varphi\ } & \sG \\
\big\downarrow & & \big\downarrow \\
0 & \longrightarrow & \mathscr{E}
\end{array}`}</MD>
        <p>We construct</p>
        <MD>{String.raw`
\begin{array}{ccccc}
\sF & \xrightarrow{\ \varphi\ } & \sG & & \\
\big\downarrow & & \big\downarrow & \searrow & \\
0 & \longrightarrow & \sH^{\mathrm{pre}} & \xrightarrow{\ \mathrm{sh}\ } & \sH \\
 & & & & \big\downarrow{\scriptstyle ?} \\
 & & & & \mathscr{E}
\end{array}`}</MD>
        <p>
          We show that there is a unique morphism{' '}
          <M>{String.raw`\sH \to \mathscr{E}`}</M> making the diagram commute. As{' '}
          <M>{String.raw`\sH^{\mathrm{pre}}`}</M> is the cokernel in the category of
          presheaves, there is a unique morphism of presheaves{' '}
          <M>{String.raw`\sH^{\mathrm{pre}} \to \mathscr{E}`}</M> making the diagram
          commute. But then by the universal property of sheafification (Definition 2.4.6),
          there is a unique morphism of sheaves{' '}
          <M>{String.raw`\sH \to \mathscr{E}`}</M> making the diagram commute.
        </p>
      </Proof>

      <Exercise num="2.6.B">
        <p>
          Show that the stalk of the cokernel is naturally isomorphic to the cokernel of
          the stalk.
        </p>
      </Exercise>

      <p>
        We have now defined the notions of kernel and cokernel, and verified that they may
        be checked at the level of stalks. We have also verified that the properties of a
        morphism being a monomorphism or epimorphism are also determined at the level of
        stalks (Exercises 2.4.N and 2.4.O). Hence we have proved the following:
      </p>

      <Theorem num="2.6.2">
        <p>
          — Sheaves of abelian groups on a topological space <M>{String.raw`X`}</M> form an
          abelian category.
        </p>
      </Theorem>

      <p>
        That’s all there is to it — what needs to be proved has been shifted to the stalks,
        where everything works because stalks are abelian groups!
      </p>

      <Expand kind="widget" title="Everything happens at one point at a time">
        <StalkExactnessWidget />
      </Expand>

      <p>
        And we see more: all structures coming from the abelian nature of this category may
        be checked at the level of stalks. For example:
      </p>

      <Exercise num="2.6.C">
        <p>
          Suppose <M>{String.raw`\varphi : \sF \to \sG`}</M> is a morphism of sheaves of
          abelian groups. Show that the image sheaf <M>{String.raw`\im \varphi`}</M> is the
          sheafification of the image presheaf. (You must use the definition of image in an
          abelian category. In fact, this gives the accepted definition of image sheaf for
          a morphism of sheaves of sets.) Show that the stalk of the image is the image of
          the stalk.
        </p>
      </Exercise>

      <p>
        As a consequence, exactness of a sequence of sheaves may be checked at the level of
        stalks. In particular:
      </p>

      <Exercise num="2.6.D" title="important, cf. Exercise 2.3.A">
        <p>
          Show that taking the stalk of a sheaf of abelian groups is an exact functor. More
          precisely, if <M>{String.raw`X`}</M> is a topological space and{' '}
          <M>{String.raw`p \in X`}</M> is a point, show that taking the stalk at{' '}
          <M>{String.raw`p`}</M> defines an exact functor{' '}
          <M>{String.raw`\mathit{Ab}_X \to \mathit{Ab}`}</M>.
        </p>
      </Exercise>

      <Exercise num="2.6.E">
        <p>
          Check that the exponential exact sequence (2.4.10.1) is exact.
        </p>
      </Exercise>

      <Exercise num="2.6.F" title="left-exactness of the functor of “sections over U”">
        <p>
          Suppose <M>{String.raw`U \subset X`}</M> is an open set, and{' '}
          <M>{String.raw`0 \to \sF \to \sG \to \sH`}</M> is an exact sequence of sheaves of
          abelian groups. Show that
        </p>
        <MD>{String.raw`0 \to \sF(U) \to \sG(U) \to \sH(U)`}</MD>
        <p>
          is exact. (You should do this “by hand”, even if you realize there is a very fast
          proof using the <C id="left-exact">left-exactness</C> of the “forgetful” right
          adjoint to the sheafification functor.) Show that the section functor need not be
          exact: show that if{' '}
          <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> is an exact sequence of
          sheaves of abelian groups, then
        </p>
        <MD>{String.raw`0 \to \sF(U) \to \sG(U) \to \sH(U) \to 0`}</MD>
        <p>
          need not be exact. (Hint: the exponential exact sequence (2.4.10.1). But feel free
          to make up a different example.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Left exact, and not one bit more">
        <SectionsLeftExactWidget />
      </Expand>

      <Exercise num="2.6.G" title="left-exactness of pushforward">
        <p>
          Suppose <M>{String.raw`0 \to \sF \to \sG \to \sH`}</M> is an exact sequence of
          sheaves of abelian groups on <M>{String.raw`X`}</M>. If{' '}
          <M>{String.raw`\pi : X \to Y`}</M> is a continuous map, show that
        </p>
        <MD>{String.raw`0 \to \pi_* \sF \to \pi_* \sG \to \pi_* \sH`}</MD>
        <p>
          is exact. (The previous exercise, dealing with the left-exactness of the global
          section functor can be interpreted as a special case of this, in the case where{' '}
          <M>{String.raw`Y`}</M> is a point.)
        </p>
      </Exercise>

      <Exercise
        num="2.6.H"
        title="left-exactness of Hom, cf. Exercise 1.6.F(c) and (d)"
      >
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a sheaf of abelian groups on a topological
          space <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\mathcal{H}om(\sF, \cdot)`}</M> is a left-exact covariant functor{' '}
          <M>{String.raw`\mathit{Ab}_X \to \mathit{Ab}_X`}</M>. Show that{' '}
          <M>{String.raw`\mathcal{H}om(\cdot, \sF)`}</M> is a left-exact contravariant
          functor <M>{String.raw`\mathit{Ab}_X \to \mathit{Ab}_X`}</M>.
        </p>
      </Exercise>

      <p id="n2.6.3">
        <strong>
          2.6.3. <M>{String.raw`\sO_X`}</M>-modules.
        </strong>
      </p>

      <Exercise num="2.6.I">
        <p>
          Show that if <M>{String.raw`(X, \sO_X)`}</M> is a ringed space, then{' '}
          <M>{String.raw`\sO_X`}</M>-modules form an abelian category. (There is a fair bit
          to check, but there aren’t many new ideas.)
        </p>
      </Exercise>

      <p id="n2.6.4">
        <strong>2.6.4.</strong> Many facts about sheaves of abelian groups carry over to{' '}
        <M>{String.raw`\sO_X`}</M>-modules without change, because a sequence of{' '}
        <M>{String.raw`\sO_X`}</M>-modules is exact if and only if the underlying sequence
        of sheaves of abelian groups is exact. You should be able to easily check that all
        of the statements of the earlier exercises in §2.6 also hold for{' '}
        <M>{String.raw`\sO_X`}</M>-modules, when modified appropriately. For example
        (Exercise 2.6.H), <M>{String.raw`\mathcal{H}om_{\sO_X}(\cdot, \cdot)`}</M> is a
        left-exact contravariant functor in its first argument and a left-exact covariant
        functor in its second argument.
      </p>

      <p>We end with a useful construction using some of the ideas in this section.</p>

      <Exercise num="2.6.J" title="important: tensor products of OX-modules">
        <p>
          (a) Suppose <M>{String.raw`\sO_X`}</M> is a sheaf of rings on{' '}
          <M>{String.raw`X`}</M>. Define (categorically) what we should mean by{' '}
          <C id="tensor-product">tensor product</C> of two{' '}
          <M>{String.raw`\sO_X`}</M>-modules. Give an explicit construction, and show that
          it satisfies your categorical definition. Hint: take the “presheaf tensor
          product” — which needs to be defined — and sheafify. Note:{' '}
          <M>{String.raw`\otimes_{\sO_X}`}</M> is often written{' '}
          <M>{String.raw`\otimes`}</M> when the subscript is clear from the context. (An
          example showing sheafification is necessary will arise in Example 14.1.1.)
        </p>
        <p>
          (b) Show that the tensor product of stalks is the stalk of the tensor product.
          (If you can show this, you may be able to make sense of the phrase “colimits
          commute with tensor products”.)
        </p>
      </Exercise>

      <p id="n2.6.5">
        <strong>2.6.5. Conclusion.</strong> Just as presheaves are abelian categories
        because all abelian-categorical notions make sense open set by open set, sheaves are
        abelian categories because all abelian-categorical notions make sense stalk by
        stalk.
      </p>
    </Section>
  )
}
