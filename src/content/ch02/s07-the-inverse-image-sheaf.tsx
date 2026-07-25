import { useState } from 'react'
import {
  M, MD, EqTag, Section, Definition, Exercise, Remark, Env, C, Expand, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout,
  Plot, Axes, Curve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** `(π⁻¹G)_p = G_{π(p)}`: the inverse image simply relabels stalks along `π`. */
function InverseImageStalkWidget() {
  const [p, setP] = useState(-1.4)
  const q = Math.abs(p)

  return (
    <WidgetFrame
      title="Inverse image copies the stalk at π(p)"
      onReset={() => setP(-1.4)}
      caption={
        <>
          With <M>{String.raw`\pi(x) = |x|`}</M>, the two points{' '}
          <M>{String.raw`\pm p`}</M> of <M>{String.raw`X`}</M> receive copies of the{' '}
          <em>same</em> stalk <M>{String.raw`\sG_q`}</M>. That is Exercise 2.7.C in
          action, and it is why <M>{String.raw`\pi^{-1}`}</M> is exact: it does nothing to
          stalks at all, and exactness is a stalk-by-stalk condition.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`p \in X`}</M>} value={p} onChange={setP} min={-2.6} max={2.6} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="q = π(p)" value={q.toFixed(1)} />
        <Readout label="(π⁻¹G)_p" value="≅ G_q" />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-0.6, 3]} height={220}>
        <Curve f={(x) => Math.abs(x)} stroke="#a8a29e" />
        <Seg from={[-2.9, 0]} to={[2.9, 0]} stroke="#44403c" />
        <Dot x={p} y={0} r={5} fill="#7c3aed" label="p" />
        <Dot x={-p} y={0} r={5} fill="#0f766e" label="−p" />
        <Seg from={[p, 0]} to={[p, q]} stroke="#7c3aed" dash="3 3" />
        <Seg from={[-p, 0]} to={[-p, q]} stroke="#0f766e" dash="3 3" />
        <Seg from={[-2.9, q]} to={[2.9, q]} stroke="#e7e5e4" />
        <Note x={-2.9} y={q + 0.12} fill="#be123c">q, and the stalk G_q</Note>
        <Note x={2.9} y={-0.45} anchor="end" fill="#57534e">X</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Two points to one point: the naive inverse image presheaf is not a sheaf. */
function PreInverseNotSheafWidget() {
  const [sa, setSa] = useState('0')
  const [sb, setSb] = useState('1')
  const same = sa === sb

  return (
    <WidgetFrame
      title="Map 2 points to 1 point"
      onReset={() => { setSa('0'); setSb('1') }}
      caption={
        <>
          Let <M>{String.raw`X = \{a, b\}`}</M> be discrete and{' '}
          <M>{String.raw`Y = \{\ast\}`}</M>, with <M>{String.raw`\pi`}</M> the only map.
          Then <M>{String.raw`\pi^{-1}_{\mathrm{pre}}\sG`}</M> takes the value{' '}
          <M>{String.raw`\sG(Y)`}</M> on every nonempty open of{' '}
          <M>{String.raw`X`}</M>, because <M>{String.raw`Y`}</M> is the only open of{' '}
          <M>{String.raw`Y`}</M> containing <M>{String.raw`\pi(U)`}</M>. Choose different
          sections on <M>{String.raw`\{a\}`}</M> and <M>{String.raw`\{b\}`}</M> and there
          is nothing over <M>{String.raw`X`}</M> restricting to both: gluability fails,
          exactly as in the constant presheaf. Sheafifying is the repair.
        </>
      }
    >
      <Row>
        <Choice label="section on {a}" value={sa} onChange={setSa} options={[{ value: '0', label: 's' }, { value: '1', label: 't' }]} />
        <Choice label="section on {b}" value={sb} onChange={setSb} options={[{ value: '0', label: 's' }, { value: '1', label: 't' }]} />
        <Readout label="glues in π⁻¹_pre G?" value={same ? 'yes' : 'no'} />
        <Readout label="glues in π⁻¹G?" value="yes" />
      </Row>
      <Plot xDomain={[-1.2, 3.2]} yDomain={[-1.4, 2.2]} height={165}>
        <Dot x={0} y={1} r={6} label="a" />
        <Dot x={2} y={1} r={6} label="b" />
        <Dot x={1} y={-1} r={6} label="∗" />
        <Seg from={[0, 1]} to={[1, -1]} stroke="#a8a29e" arrow />
        <Seg from={[2, 1]} to={[1, -1]} stroke="#a8a29e" arrow />
        <Note x={-1.1} y={1.9} fill="#7c3aed">X</Note>
        <Note x={-1.1} y={-1.1} fill="#7c3aed">Y</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Extension by zero: the presheaf version has a jump, so it must be sheafified. */
function ExtensionByZeroWidget() {
  const [h, setH] = useState(0.9)
  const inU = (x: number) => Math.abs(x) < 1
  const s = (x: number) => (inU(x) ? h * Math.cos((Math.PI * x) / 2) + (1 - h) : NaN)
  const ext = (x: number) => (inU(x) ? h * Math.cos((Math.PI * x) / 2) + (1 - h) : 0)
  const jumps = Math.abs(1 - h) > 1e-9

  return (
    <WidgetFrame
      title="Extending by zero, and why it needs sheafifying"
      onReset={() => setH(0.9)}
      caption={
        <>
          <M>{String.raw`U = (-1,1) \subset \R = Y`}</M>. The presheaf{' '}
          <M>{String.raw`i_!^{\mathrm{pre}}\sF`}</M> puts{' '}
          <M>{String.raw`\sF(W)`}</M> over <M>{String.raw`W \subset U`}</M> and{' '}
          <M>{String.raw`0`}</M> over every other open. When the section does not die at
          the edge of <M>{String.raw`U`}</M>, the extension by zero is not continuous, so
          the local data do not glue to a section of the sheaf of continuous functions —{' '}
          <M>{String.raw`i_!^{\mathrm{pre}}\sF`}</M> is only a presheaf. Its stalks,
          however, are already right: <M>{String.raw`\sF_q`}</M> inside{' '}
          <M>{String.raw`U`}</M> and <M>{String.raw`0`}</M> outside.
        </>
      }
    >
      <Row>
        <Slider label="value at the edge of U" value={h} onChange={setH} min={0} max={1} step={0.05} format={(v) => (1 - v).toFixed(2)} />
        <Readout label="extension continuous?" value={jumps ? 'no' : 'yes'} />
        <Readout label="(i_!F)_q, q ∈ U" value="F_q" />
        <Readout label="(i_!F)_q, q ∉ U" value="0" />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-0.7, 1.5]} height={190}>
        <Axes grid />
        <Curve f={ext} stroke={jumps ? '#be123c' : '#0f766e'} width={2.6} />
        <Curve f={s} stroke="#7c3aed" width={2.6} />
        <Seg from={[-1, -0.45]} to={[1, -0.45]} stroke="#7c3aed" width={3.5} />
        <Note x={0} y={-0.65} anchor="middle" fill="#7c3aed">U</Note>
        {jumps && <Note x={-2.3} y={1.35} fill="#be123c">a jump at ±1</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section27() {
  return (
    <Section num="2.7" title="The inverse image sheaf">
      <p>
        We next describe a notion that is fundamental, but rather intricate. We will not
        need it for some time, so this may be best left for a second reading. Suppose we
        have a continuous map <M>{String.raw`\pi : X \to Y`}</M>. If{' '}
        <M>{String.raw`\sF`}</M> is a sheaf on <M>{String.raw`X`}</M>, we have defined the
        pushforward or direct image sheaf <M>{String.raw`\pi_* \sF`}</M>, which is a sheaf
        on <M>{String.raw`Y`}</M>. There is also a notion of{' '}
        <C id="inverse-image-sheaf">inverse image sheaf</C>. (We will not call it the
        pullback sheaf, reserving that name for a later construction for{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C>,{' '}
        <Ref to="/ch16#s16.3">§16.3</Ref>.) This is a covariant functor{' '}
        <M>{String.raw`\pi^{-1}`}</M> from sheaves on <M>{String.raw`Y`}</M> to sheaves on{' '}
        <M>{String.raw`X`}</M>. If the sheaves on <M>{String.raw`Y`}</M> have some
        additional structure (e.g., group or ring), then this structure is respected by{' '}
        <M>{String.raw`\pi^{-1}`}</M>.
      </p>

      <Definition num="2.7.1" title="by adjoint: elegant but abstract">
        <p>
          We define the inverse image <M>{String.raw`\pi^{-1}`}</M> as the left adjoint to{' '}
          <M>{String.raw`\pi_*`}</M>.
        </p>
      </Definition>

      <p>
        This isn’t really a definition; we need a construction to show that the adjoint
        exists. Note that we then get canonical maps{' '}
        <M>{String.raw`\pi^{-1}\pi_* \sF \to \sF`}</M> (associated to the identity in{' '}
        <M>{String.raw`\operatorname{Mor}_Y(\pi_* \sF, \pi_* \sF)`}</M>) and{' '}
        <M>{String.raw`\sG \to \pi_* \pi^{-1} \sG`}</M> (associated to the identity in{' '}
        <M>{String.raw`\operatorname{Mor}_X(\pi^{-1}\sG, \pi^{-1}\sG)`}</M>).
      </p>

      <MD>{String.raw`
\begin{array}{c}
\pi^{-1}\sG \ \longrightarrow\ \sF \\
\Big| \\
X \\
\Big\downarrow{\scriptstyle \pi} \\
\sG \ \longrightarrow\ \pi_* \sF \\
\Big| \\
Y
\end{array}`}</MD>

      <Env kind="construction" num="2.7.2" title="concrete but ugly">
        <p>Define the temporary notation</p>
        <MD>{String.raw`\pi^{-1}_{\mathrm{pre}} \sG(U) = \varinjlim_{V \supset \pi(U)} \sG(V).`}</MD>
        <p>
          (Recall the explicit description of colimit: sections of{' '}
          <M>{String.raw`\pi^{-1}_{\mathrm{pre}}`}</M> over <M>{String.raw`U`}</M> are
          sections on open sets containing <M>{String.raw`\pi(U)`}</M>, with an equivalence
          relation. Note that <M>{String.raw`\pi(U)`}</M> won’t be an open set in general.)
        </p>
      </Env>

      <Exercise num="2.7.A">
        <p>
          Show that this defines a presheaf on <M>{String.raw`X`}</M>. Show that it needn’t
          form a sheaf. (Hint: map 2 points to 1 point.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The hint, made into a machine">
        <PreInverseNotSheafWidget />
      </Expand>

      <p>
        Now define the <strong>inverse image</strong> of <M>{String.raw`\sG`}</M> by{' '}
        <M>{String.raw`\pi^{-1}\sG := (\pi^{-1}_{\mathrm{pre}} \sG)^{\mathrm{sh}}`}</M>.
        Note that <M>{String.raw`\pi^{-1}`}</M> is a functor from sheaves on{' '}
        <M>{String.raw`Y`}</M> to sheaves on <M>{String.raw`X`}</M>. The next exercise
        shows that <M>{String.raw`\pi^{-1}`}</M> is indeed left-adjoint to{' '}
        <M>{String.raw`\pi_*`}</M>. But you may wish to try the later exercises first, and
        come back to Exercise 2.7.B at another time. (For the later exercises, try to give
        two proofs, one using the universal property, and the other using the explicit
        description.)
      </p>

      <Exercise num="2.7.B" title="important tricky">
        <p>
          If <M>{String.raw`\pi : X \to Y`}</M> is a continuous map, and{' '}
          <M>{String.raw`\sF`}</M> is a sheaf on <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`\sG`}</M> is a sheaf on <M>{String.raw`Y`}</M>, describe a
          bijection
        </p>
        <MD>{String.raw`\operatorname{Mor}_X(\pi^{-1}\sG, \sF) \longleftrightarrow \operatorname{Mor}_Y(\sG, \pi_* \sF).`}</MD>
        <p>
          Observe that your bijection is “natural” in the sense of the definition of
          adjoints (i.e., functorial in both <M>{String.raw`\sF`}</M> and{' '}
          <M>{String.raw`\sG`}</M>). Thus Construction 2.7.2 satisfies the universal
          property of Definition 2.7.1. Possible hint: Show that both sides agree with the
          following third construction, which we denote{' '}
          <M>{String.raw`\operatorname{Mor}_{YX}(\sG, \sF)`}</M>. A collection of maps{' '}
          <M>{String.raw`\varphi_{VU} : \sG(V) \to \sF(U)`}</M> (as{' '}
          <M>{String.raw`U`}</M> runs through all open sets of <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`V`}</M> runs through all open sets of <M>{String.raw`Y`}</M>{' '}
          containing <M>{String.raw`\pi(U)`}</M>) is said to be{' '}
          <strong>compatible</strong> if for all open{' '}
          <M>{String.raw`U' \subset U \subset X`}</M> and all open{' '}
          <M>{String.raw`V' \subset V \subset Y`}</M> with{' '}
          <M>{String.raw`\pi(U) \subset V`}</M>, <M>{String.raw`\pi(U') \subset V'`}</M>,
          the diagram
        </p>
        <EqTag tag="2.7.2.1">{String.raw`
\begin{array}{ccc}
\sG(V) & \xrightarrow{\ \varphi_{VU}\ } & \sF(U) \\
{\scriptstyle \operatorname{res}_{V,V'}}\big\downarrow & & \big\downarrow{\scriptstyle \operatorname{res}_{U,U'}} \\
\sG(V') & \xrightarrow{\ \varphi_{V'U'}\ } & \sF(U')
\end{array}`}</EqTag>
        <p>
          commutes. Define <M>{String.raw`\operatorname{Mor}_{YX}(\sG, \sF)`}</M> to be the
          set of all compatible collections{' '}
          <M>{String.raw`\varphi = \{\varphi_{VU}\}`}</M>.
        </p>
      </Exercise>

      <Remark num="2.7.3" title="“stalk and skyscraper are an adjoint pair”">
        <p>
          As a special case, if <M>{String.raw`X`}</M> is a point{' '}
          <M>{String.raw`p \in Y`}</M>, we see that <M>{String.raw`\pi^{-1}\sG`}</M> is the
          stalk <M>{String.raw`\sG_p`}</M> of <M>{String.raw`\sG`}</M>, and maps from the
          stalk <M>{String.raw`\sG_p`}</M> to a set <M>{String.raw`S`}</M> are the same as
          maps of sheaves on <M>{String.raw`Y`}</M> from <M>{String.raw`\sG`}</M> to the
          skyscraper sheaf with set <M>{String.raw`S`}</M> supported at{' '}
          <M>{String.raw`p`}</M>. You may prefer to prove this special case by hand
          directly before solving Exercise 2.7.B, as it is enlightening. (It can also be
          useful — can you use it to solve Exercises 2.4.M and 2.4.O?)
        </p>
      </Remark>

      <Exercise num="2.7.C">
        <p>
          Show that the stalks of <M>{String.raw`\pi^{-1}\sG`}</M> are the same as the
          stalks of <M>{String.raw`\sG`}</M>. More precisely, if{' '}
          <M>{String.raw`\pi(p) = q`}</M>, describe a natural isomorphism{' '}
          <M>{String.raw`\sG_q \xrightarrow{\ \sim\ } (\pi^{-1}\sG)_p`}</M>. (Possible
          hint: use the concrete description of the stalk, as a colimit. Recall that stalks
          are preserved by sheafification, Exercise 2.4.M. Alternatively, use
          adjointness.) This, along with the notion of compatible germs, may give you a
          simple way of thinking about (and perhaps visualizing) inverse image sheaves.
          (Those preferring the “espace étalé” or “space of sections” perspective, §2.2.11,
          can check that the pullback of the “space of sections” is the “space of sections”
          of the pullback.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Nothing happens to the stalks">
        <InverseImageStalkWidget />
      </Expand>

      <Exercise num="2.7.D" title="easy but useful">
        <p>
          If <M>{String.raw`U`}</M> is an open subset of <M>{String.raw`Y`}</M>,{' '}
          <M>{String.raw`i : U \to Y`}</M> is the inclusion, and <M>{String.raw`\sG`}</M>{' '}
          is a sheaf on <M>{String.raw`Y`}</M>, show that{' '}
          <M>{String.raw`i^{-1}\sG`}</M> is naturally isomorphic to{' '}
          <M>{String.raw`\sG|_U`}</M> (the restriction of <M>{String.raw`\sG`}</M> to{' '}
          <M>{String.raw`U`}</M>, §2.2.8).
        </p>
      </Exercise>

      <Exercise num="2.7.E">
        <p>
          Show that <M>{String.raw`\pi^{-1}`}</M> is an exact functor from sheaves of
          abelian groups on <M>{String.raw`Y`}</M> to sheaves of abelian groups on{' '}
          <M>{String.raw`X`}</M> (cf. Exercise 2.6.D). (Hint: exactness can be checked on
          stalks, and by Exercise 2.7.C, the stalks are the same.) Essentially the same
          argument will show that <M>{String.raw`\pi^{-1}`}</M> is an exact functor from{' '}
          <M>{String.raw`\sO_Y`}</M>-modules (on <M>{String.raw`Y`}</M>) to{' '}
          <M>{String.raw`(\pi^{-1}\sO_Y)`}</M>-modules (on <M>{String.raw`X`}</M>), but
          don’t bother writing that down. (Remark for experts:{' '}
          <M>{String.raw`\pi^{-1}`}</M> is a left adjoint, hence right-exact by abstract
          nonsense, as discussed in §1.6.12. Left-exactness holds because colimits of
          abelian groups over filtered index sets are exact, Exercise 1.6.K.)
        </p>
      </Exercise>

      <Exercise num="2.7.F">
        <p>
          (a) Suppose <M>{String.raw`Z \subset Y`}</M> is a closed subset, and{' '}
          <M>{String.raw`i : Z \into Y`}</M> is the inclusion. If{' '}
          <M>{String.raw`\sF`}</M> is a sheaf of sets on <M>{String.raw`Z`}</M>, then show
          that the stalk <M>{String.raw`(i_* \sF)_q`}</M> is a one element-set if{' '}
          <M>{String.raw`q \notin Z`}</M>, and <M>{String.raw`\sF_q`}</M> if{' '}
          <M>{String.raw`q \in Z`}</M>.
        </p>
        <p>
          (b) <em>Definition</em> (cf. Definition 2.4.2, the support of a section): Define
          the <strong>support</strong> of a sheaf <M>{String.raw`\sG`}</M> of sets, denoted{' '}
          <M>{String.raw`\Supp \sG`}</M>, as the locus where the stalks are not the
          one-element set:
        </p>
        <MD>{String.raw`\Supp \sG := \{p \in X : |\sG_p| \neq 1\}.`}</MD>
        <p>
          (More generally, if the sheaf has value in some category, the support consists of
          points where the stalk is not the final object. For a sheaf{' '}
          <M>{String.raw`\sG`}</M> of abelian groups, the support consists of points with
          nonzero stalks — <M>{String.raw`\Supp \sG = \{p \in X : \sG_p \neq 0\}`}</M> — or
          equivalently is the union of supports of sections over all open sets, see
          Definition 2.4.2.) Suppose <M>{String.raw`\Supp \sG \subset Z`}</M> where{' '}
          <M>{String.raw`Z`}</M> is closed. Show that the natural map{' '}
          <M>{String.raw`\sG \to i_* i^{-1} \sG`}</M> is an isomorphism. Thus a sheaf
          supported on a closed subset can be considered a sheaf on that closed subset.
          (“Support of a sheaf” is a useful notion, and will arise again in §13.7.D.)
        </p>
      </Exercise>

      <p>
        The final exercise of this section may be best left for later, when you will
        realize why you care about it. (We will start to use it in Chapter 23 — more
        precisely, in Exercise 23.4.F.)
      </p>

      <Exercise
        num="2.7.G"
        title="extension by zero π!: an occasional left adjoint to π⁻¹"
      >
        <p>
          In addition to always being a left adjoint, <M>{String.raw`\pi^{-1}`}</M> can
          sometimes be a right adjoint. Suppose <M>{String.raw`i : U \into Y`}</M> is an
          inclusion of an open set into <M>{String.raw`Y`}</M>. Define the{' '}
          <C id="extension-by-zero">extension of <M>{String.raw`i`}</M> by zero</C>{' '}
          <M>{String.raw`i_! : \mathit{Mod}_{\sO_U} \to \mathit{Mod}_{\sO_Y}`}</M> as
          follows. Suppose <M>{String.raw`\sF`}</M> is an{' '}
          <M>{String.raw`\sO_U`}</M>-module. For open{' '}
          <M>{String.raw`W \subset Y`}</M>, define{' '}
          <M>{String.raw`(i_!^{\mathrm{pre}} \sF)(W) = \sF(W)`}</M> if{' '}
          <M>{String.raw`W \subset U`}</M>, and <M>{String.raw`0`}</M> otherwise (with the
          obvious restriction maps). This is clearly a presheaf{' '}
          <M>{String.raw`\sO_Y`}</M>-module. Define <M>{String.raw`i_!`}</M> as{' '}
          <M>{String.raw`(i_!^{\mathrm{pre}})^{\mathrm{sh}}`}</M>. Note that{' '}
          <M>{String.raw`i_! \sF`}</M> is an <M>{String.raw`\sO_Y`}</M>-module, and that
          this defines a functor. (The symbol “!” is read as “shriek”. I have no idea why,
          but I suspect it is because people often shriek when they see it. Thus “
          <M>{String.raw`i_!`}</M>” is read as “<M>{String.raw`i`}</M>-lower-shriek”.)
        </p>
        <p>
          (a) Show that <M>{String.raw`i_!^{\mathrm{pre}} \sF`}</M> need not be a sheaf.
          (We won’t need this, but it may give some insight into why this is called
          “extension by zero”. Possible source for an example: continuous functions on{' '}
          <M>{String.raw`\R`}</M>.)
        </p>
        <p>
          (b) For <M>{String.raw`q \in Y`}</M>, show that{' '}
          <M>{String.raw`(i_! \sF)_q = \sF_q`}</M> if <M>{String.raw`q \in U`}</M>, and{' '}
          <M>{String.raw`0`}</M> otherwise.
        </p>
        <p>
          (c) Show that <M>{String.raw`i_!`}</M> is an exact functor.
        </p>
        <p>
          (d) If <M>{String.raw`\sG`}</M> is an <M>{String.raw`\sO_Y`}</M>-module, describe
          an inclusion <M>{String.raw`i_! i^{-1} \sG \into \sG`}</M>. (Interesting remark
          we won’t need: Let <M>{String.raw`Z`}</M> be the complement of{' '}
          <M>{String.raw`U`}</M>, and <M>{String.raw`j : Z \to Y`}</M> the natural
          inclusion. Then there is a short exact sequence
        </p>
        <MD>{String.raw`0 \to i_! i^{-1} \sG \to \sG \to j_* j^{-1} \sG \to 0.`}</MD>
        <p>
          This is best checked by describing the maps, then checking exactness at stalks.)
        </p>
        <p>
          (e) Show that <M>{String.raw`(i_!, i^{-1})`}</M> is an adjoint pair, so there is a
          natural bijection{' '}
          <M>{String.raw`\Hom_{\sO_Y}(i_! \sF, \sG) \leftrightarrow \Hom_{\sO_U}(\sF, \sG|_U)`}</M>{' '}
          for any <M>{String.raw`\sO_U`}</M>-module <M>{String.raw`\sF`}</M> and{' '}
          <M>{String.raw`\sO_Y`}</M>-module <M>{String.raw`\sG`}</M>. (In particular, the
          sections of <M>{String.raw`\sG`}</M> over <M>{String.raw`U`}</M> can be
          identified with{' '}
          <M>{String.raw`\Hom_{\sO_Y}(i_! \sO_U, \sG)`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Extension by zero, and the jump it leaves behind">
        <ExtensionByZeroWidget />
      </Expand>
    </Section>
  )
}
