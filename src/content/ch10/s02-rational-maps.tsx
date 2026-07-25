import {
  Section, M, MD, C, Expand, Fig, Theorem, Exercise, Proof, RunIn, Ref,
} from '@/ui'
import {
  TwoMapsAgreeWidget, AgreementLocusWidget, IndeterminacyWidget,
  BlowUpGraphWidget, CartierExtensionWidget,
} from './widgets'

export default function S102() {
  return (
    <Section num="10.2" title="Rational maps to separated schemes">
      <p>
        When we introduced <C id="rational-map">rational maps</C> in{' '}
        <Ref to="/ch06#s6.5">§6.5</Ref>, we promised that in good circumstances, a rational map has
        a “largest domain of definition”. We are now ready to make precise what “good circumstances”
        means, in the Reduced-to-Separated Theorem <Ref to="/ch10#n10.2.2">10.2.2</Ref>. We first
        introduce an important result making sense of locus where two morphisms with the same source
        and target “agree”.
      </p>

      <Exercise num="10.2.A" title="Useful: the locus where two morphisms agree">
        <p>
          Suppose <M>{String.raw`\pi: X \to Y`}</M> and <M>{String.raw`\pi' : X \to Y`}</M> are two
          morphisms over some scheme <M>{String.raw`Z`}</M>.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X & \overset{\pi}{\underset{\pi'}{\rightrightarrows}} & Y\\
 & \searrow\qquad\swarrow & \\
 & Z &
\end{array}`}</MD>
        <p>
          We can now give meaning to the phrase ’the locus where <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> agree’, and that in particular there is a largest locally closed
          subscheme where they agree — which is closed if <M>{String.raw`Y`}</M> is separated over{' '}
          <M>{String.raw`Z`}</M>. Suppose <M>{String.raw`\mu: W \to X`}</M> is some morphism (not
          assumed to be a locally closed embedding). We say that <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> agree on <M>{String.raw`\mu`}</M> if{' '}
          <M>{String.raw`\pi\circ\mu = \pi'\circ\mu`}</M>. Show that there is a locally closed
          subscheme <M>{String.raw`i: V \into X`}</M> on which <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> agree, such that any morphism{' '}
          <M>{String.raw`\mu: W \to X`}</M> on which <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> agree factors uniquely through <M>{String.raw`i`}</M>, i.e.,
          there is a unique <M>{String.raw`j: W \to V`}</M> such that{' '}
          <M>{String.raw`\mu = i\circ j`}</M>. Show further that if{' '}
          <M>{String.raw`Y \to Z`}</M> is separated, then <M>{String.raw`i: V \into X`}</M> is a
          closed embedding. Hint: define <M>{String.raw`V`}</M> to be the following fibered product:
        </p>
        <MD>{String.raw`\begin{array}{ccc}
V & \longrightarrow & Y\\
\big\downarrow & & \big\downarrow{\scriptstyle \delta}\\
X & \overset{(\pi,\pi')}{\longrightarrow} & Y\times_Z Y.
\end{array}`}</MD>
        <p>
          As <M>{String.raw`\delta`}</M> is a locally closed embedding,{' '}
          <M>{String.raw`V \to X`}</M> is too. Then if <M>{String.raw`\mu: W \to X`}</M> is any
          morphism such that <M>{String.raw`\pi\circ\mu = \pi'\circ\mu`}</M>, then{' '}
          <M>{String.raw`\mu`}</M> factors through <M>{String.raw`V`}</M>.
        </p>
      </Exercise>

      <p>
        The fact that the locus where two maps agree can be nonreduced should not come as a
        surprise: consider two maps from <C id="affine-space"><M>{String.raw`\A^1_k`}</M></C> to
        itself, <M>{String.raw`\pi(x) = 0`}</M> and <M>{String.raw`\pi'(x) = x^2`}</M>. They agree
        when <M>{String.raw`x = 0`}</M>, but the situation is (epsilonically) better than that —
        they should agree even on <M>{String.raw`\Spec k[x]/(x^2)`}</M>.
      </p>

      <Expand kind="widget" title="The agreement locus is a scheme, fuzz and all">
        <AgreementLocusWidget />
      </Expand>

      <p id="n10.2.1">
        <RunIn>10.2.1. Minor Remarks.</RunIn>
      </p>
      <p>
        (i) In the previous exercise, we are describing <M>{String.raw`V \into X`}</M> by way of a{' '}
        <C id="universal-property">universal property</C>. Taking this as the definition, it is not
        a priori clear that <M>{String.raw`V`}</M> is a locally closed subscheme of{' '}
        <M>{String.raw`X`}</M>, or even that it exists.
      </p>
      <p>
        (ii) Warning: consider two maps from <M>{String.raw`\Spec \C`}</M> to itself over{' '}
        <M>{String.raw`\Spec \R`}</M>, the identity and complex conjugation. These are both maps
        from a point to a point, yet they do not agree despite agreeing as maps of sets. (If you are
        not convinced that they disagree as morphisms, this might help: after base change{' '}
        <M>{String.raw`\Spec \C \to \Spec \R`}</M>, they do not agree even as maps of sets.)
      </p>
      <p>
        (iii) More generally, the locus where <M>{String.raw`\pi`}</M> and{' '}
        <M>{String.raw`\pi'`}</M> agree can be interpreted as follows: <M>{String.raw`\pi`}</M> and{' '}
        <M>{String.raw`\pi'`}</M> agree at <M>{String.raw`p`}</M> if{' '}
        <M>{String.raw`\pi(p) = \pi'(p)`}</M> and the two maps of{' '}
        <C id="residue-field">residue fields</C> are the same. (You may enjoying thingking this
        through as an exercise.)
      </p>

      <Exercise num="10.2.B" title="Maps of k̄-varieties are determined by the maps on closed points">
        <p>
          Suppose <M>{String.raw`\pi: X \to Y`}</M> and <M>{String.raw`\pi' : X \to Y`}</M> are two
          morphisms of <M>{String.raw`\overline{k}`}</M>-varieties that are the same at the level of
          closed points (i.e., for each closed point <M>{String.raw`p \in X`}</M>,{' '}
          <M>{String.raw`\pi(p) = \pi'(p)`}</M>). Show that <M>{String.raw`\pi = \pi'`}</M>. (This
          implies that the <C id="functor">functor</C> from the category of “classical varieties
          over <M>{String.raw`\overline{k}`}</M>”, which we won’t define here, to the category of{' '}
          <M>{String.raw`\overline{k}`}</M>-schemes, is{' '}
          <C id="fully-faithful-functor">fully faithful</C>. Can you generalize this appropriately
          to non-algebraically closed fields?)
        </p>
      </Exercise>

      <Exercise num="10.2.C" title="Less important">
        <p>
          Show that the line with doubled origin <M>{String.raw`X`}</M> (Example{' '}
          <Ref to="/ch04#n4.4.5">4.4.5</Ref>) is not separated, by finding two morphisms{' '}
          <M>{String.raw`\pi: W \to X`}</M>, <M>{String.raw`\pi' : W \to X`}</M> whose domain of
          agreement is not a closed subscheme (cf. Proposition{' '}
          <Ref to="/ch10#n10.1.3">10.1.3</Ref>). (Another argument was given above, in Exercise{' '}
          <Ref to="/ch10#n10.1.D">10.1.D</Ref>. A fancy argument will be given in Exercise{' '}
          <Ref to="/ch12#n12.7.C">12.7.C</Ref>.)
        </p>
      </Exercise>

      <p>We now come to the central result of this section.</p>

      <Theorem num="10.2.2" title="Reduced-to-Separated Theorem">
        <p>
          <em>
            Two <M>{String.raw`S`}</M>-morphisms <M>{String.raw`\pi: U \to Z`}</M>,{' '}
            <M>{String.raw`\pi' : U \to Z`}</M> from a reduced scheme to a separated{' '}
            <M>{String.raw`S`}</M>-scheme agreeing on a{' '}
            <C id="dense-subset">dense</C> open subset of <M>{String.raw`U`}</M> are the same.
          </em>
        </p>
      </Theorem>

      <Proof>
        <p>
          Let <M>{String.raw`V`}</M> be the locus where <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> agree. It is a closed subscheme of <M>{String.raw`U`}</M> (by
          Exercise <Ref to="/ch10#n10.2.A">10.2.A</Ref>), which contains a dense open set. But the
          only closed subscheme of a reduced scheme <M>{String.raw`U`}</M> whose underlying set is
          dense is all of <M>{String.raw`U`}</M>.
        </p>
      </Proof>

      <Expand kind="why" title="Where each of the two hypotheses is spent">
        <p>
          <em>Separatedness of the target</em> is spent in one place: it is what upgrades the
          agreement locus <M>{String.raw`V`}</M> from merely locally closed to closed (Exercise{' '}
          <Ref to="/ch10#n10.2.A">10.2.A</Ref>). Without it, <M>{String.raw`V`}</M> can be an open
          set that is dense but not everything — which is precisely the second half of Exercise{' '}
          <Ref to="/ch10#n10.2.D">10.2.D</Ref>.
        </p>
        <p>
          <em>Reducedness of the source</em> is spent in the last sentence: a closed subscheme of a
          reduced scheme whose points are dense must be the whole thing, because the only nilpotent
          available is <M>{String.raw`0`}</M>. Drop reducedness and a closed subscheme can be
          topologically everything while still being a proper subscheme — an embedded point is
          enough, which is the first half of Exercise <Ref to="/ch10#n10.2.D">10.2.D</Ref>.
        </p>
      </Expand>

      <p id="n10.2.3">
        <RunIn>10.2.3. Consequence 1.</RunIn>
        Hence (as <M>{String.raw`X`}</M> is reduced and <M>{String.raw`Y`}</M> is separated) if we
        have two morphisms from open subsets of <M>{String.raw`X`}</M> to <M>{String.raw`Y`}</M>,
        say <M>{String.raw`\pi: U \to Y`}</M> and <M>{String.raw`\pi' : V \to Y`}</M>, and they
        agree on a dense open subset <M>{String.raw`Z`}</M> of <M>{String.raw`U\cap V`}</M>, then
        they necessarily agree on <M>{String.raw`U\cap V`}</M>.
      </p>

      <p>
        <RunIn>Consequence 2.</RunIn>
        A rational map has a largest <strong>domain of definition</strong> on which{' '}
        <M>{String.raw`\pi: U \dashrightarrow Y`}</M> is a morphism, which is the union of all the
        domains of definition. In particular, a rational function on a reduced scheme has a largest
        domain of definition. For example, the domain of definition of{' '}
        <M>{String.raw`\A^2_k \dashrightarrow \P^1_k`}</M> given by{' '}
        <M>{String.raw`(x,y) \mapsto [x,y]`}</M> has domain of definition{' '}
        <M>{String.raw`\A^2_k \setminus \{(0,0)\}`}</M> (cf.{' '}
        <Ref to="/ch06#s6.5">§6.5.3</Ref>). This partially extends the definition of the domain of a
        rational function on a locally Noetherian scheme (Definition{' '}
        <Ref to="/ch05#n5.5.6">5.5.6</Ref>). The complement of the domain of definition is called
        the <strong>locus of indeterminacy</strong>, and its points are sometimes called{' '}
        <strong>fundamental points</strong> of the rational map, although we won’t use these
        phrases. (We will see in Exercise <Ref to="/ch22#n22.4.L">22.4.L</Ref> that a rational map
        to a <C id="projective-scheme">projective scheme</C> can be upgraded to an honest morphism
        by “<C id="blow-up">blowing up</C>” a scheme-theoretic version of the locus of
        indeterminacy.)
      </p>

      <Expand kind="widget" title="Why the origin refuses to have an image">
        <IndeterminacyWidget />
      </Expand>

      <Exercise num="10.2.D">
        <p>
          Show that the Reduced-to-Separated Theorem <Ref to="/ch10#n10.2.2">10.2.2</Ref> is false
          if we give up reducedness of the source or separatedness of the target. Here are some
          possibilities. For the first, consider the two maps from{' '}
          <M>{String.raw`\Spec k[x,y]/(y^2, xy)`}</M> to <M>{String.raw`\Spec k[t]`}</M>, where we
          take <M>{String.raw`\pi`}</M> given by <M>{String.raw`t \mapsto x`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> given by <M>{String.raw`t \mapsto x + y`}</M>;{' '}
          <M>{String.raw`f_1`}</M> and <M>{String.raw`f_2`}</M> agree on the distinguished open set{' '}
          <M>{String.raw`D(x)`}</M>, see Figure <Ref to="/ch10#fig10.4">10.4</Ref>. For the second,
          consider the two maps from <M>{String.raw`\Spec k[t]`}</M> to the line with the doubled
          origin, one of which maps to the “upper half”, and one of which maps to the “lower half”.
          These two morphisms agree on the dense open set <M>{String.raw`D(t)`}</M>, see Figure{' '}
          <Ref to="/ch10#fig10.4">10.4</Ref>.
        </p>
      </Exercise>

      <Fig id="10.4" />

      <Expand kind="widget" title="Both counterexamples, side by side">
        <TwoMapsAgreeWidget />
      </Expand>

      <p id="n10.2.4">
        <RunIn>10.2.4. Graphs of rational maps.</RunIn>
        (Graphs of <em>morphisms</em> were defined in <Ref to="/ch10#n10.1.17">§10.1.17</Ref>.) If{' '}
        <M>{String.raw`X`}</M> is reduced and <M>{String.raw`Y`}</M> is separated, define the{' '}
        <strong>graph <M>{String.raw`\Gamma_\pi`}</M> of a rational map</strong>{' '}
        <M>{String.raw`\pi: X \dashrightarrow Y`}</M> as follows. Let{' '}
        <M>{String.raw`(U, \pi')`}</M> be any representative of this rational map (so{' '}
        <M>{String.raw`\pi' : U \to Y`}</M> is a morphism). Let <M>{String.raw`\Gamma_\pi`}</M> be
        the <C id="scheme-theoretic-closure">scheme-theoretic closure</C> of{' '}
        <M>{String.raw`\Gamma_{\pi'} \into U\times Y \into X\times Y`}</M>, where the first map is a
        closed embedding (Proposition <Ref to="/ch10#n10.1.18">10.1.18</Ref>), and the second is an
        open embedding. The product here should be taken in the category you are working in. For
        example, if you are working with <M>{String.raw`k`}</M>-schemes, the fibered product should
        be taken over <M>{String.raw`k`}</M>.
      </p>

      <Exercise num="10.2.E">
        <p>
          Show that the graph of a rational map <M>{String.raw`\pi: X \dashrightarrow Y`}</M> is
          independent of the choice of representative of <M>{String.raw`\pi`}</M>. Hint: Suppose{' '}
          <M>{String.raw`\xi' : U \to Y`}</M> and <M>{String.raw`\xi: V \to Y`}</M> are two
          representatives of <M>{String.raw`\pi`}</M>. Reduce to the case where{' '}
          <M>{String.raw`V`}</M> is the domain of definition of <M>{String.raw`\pi`}</M> (
          <Ref to="/ch10#n10.2.3">§10.2.3</Ref>), and{' '}
          <M>{String.raw`\xi' = \xi|_U`}</M>. Reduce to the case <M>{String.raw`V = X`}</M>. Show an
          isomorphism <M>{String.raw`\Gamma_\pi \cong X`}</M>, and{' '}
          <M>{String.raw`\Gamma_{\xi|_U} \cong U`}</M>. Show that the scheme-theoretic closure of{' '}
          <M>{String.raw`U`}</M> in <M>{String.raw`X`}</M> is all of <M>{String.raw`X`}</M>.
          (Remark: the separatedness of <M>{String.raw`Y`}</M> is not necessary.)
        </p>
      </Exercise>

      <p>
        In analogy with graphs of morphisms, the following diagram of a graph of a rational map{' '}
        <M>{String.raw`\pi`}</M> can be useful (cf. Figure{' '}
        <Ref to="/ch10#fig10.3">10.3</Ref>).
      </p>
      <MD>{String.raw`\begin{array}{ccc}
\Gamma_\pi & \overset{\text{cl. emb.}}{\hookrightarrow} & X\times Y\\
\big\uparrow & \swarrow\qquad\searrow & \\
X & \overset{\pi}{\dashrightarrow} & Y.
\end{array}`}</MD>

      <Exercise num="10.2.F" title="The blow-up of the plane as the graph of a rational map">
        <p>
          Consider the rational map <M>{String.raw`\A^2_k \dashrightarrow \P^1_k`}</M> given by{' '}
          <M>{String.raw`(x,y) \mapsto [x,y]`}</M>. Show that this rational map cannot be extended
          over the origin. (A similar argument arises in Exercise{' '}
          <Ref to="/ch06#n6.5.I">6.5.I</Ref> on the Cremona transformation.) Show that the graph of
          the rational map is the morphism (the blow-up) described in Exercise{' '}
          <Ref to="/ch09#n9.3.F">9.3.F</Ref>. (When we define blow-ups in general, we will see that
          they are often graphs of rational maps, see Exercise{' '}
          <Ref to="/ch22#n22.4.M">22.4.M</Ref>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The graph unwinds the pencil of lines through the origin">
        <BlowUpGraphWidget />
      </Expand>

      <p id="n10.2.5">
        <RunIn>10.2.5. Variations.</RunIn>
      </p>
      <p>
        Variations of the short proof of Theorem <Ref to="/ch10#n10.2.2">10.2.2</Ref> yield other
        useful results. Exercise <Ref to="/ch10#n10.2.B">10.2.B</Ref> is one example. The next
        exercise is another.
      </p>

      <Exercise
        num="10.2.G"
        title="Maps to a separated scheme can be extended over an effective Cartier divisor in at most one way"
      >
        <p>
          Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`Z`}</M>-scheme (not necessarily
          reduced!), and <M>{String.raw`Y`}</M> is a separated{' '}
          <M>{String.raw`Z`}</M>-scheme. Suppose further that <M>{String.raw`D`}</M> is an{' '}
          <C id="effective-cartier-divisor">effective Cartier divisor</C> on{' '}
          <M>{String.raw`X`}</M>. Show that any <M>{String.raw`Z`}</M>-morphism{' '}
          <M>{String.raw`X \setminus D \to Y`}</M> can be extended in at most one way to a{' '}
          <M>{String.raw`Z`}</M>-morphism <M>{String.raw`X \to Y`}</M>. (Hint: reduce to the case
          where <M>{String.raw`X = \Spec A`}</M>, and <M>{String.raw`D`}</M> is the vanishing scheme
          of <M>{String.raw`t \in A`}</M>. Reduce to showing that the{' '}
          <C id="scheme-theoretic-image">scheme-theoretic image</C> of{' '}
          <M>{String.raw`D(t)`}</M> in <M>{String.raw`X`}</M> is all of <M>{String.raw`X`}</M>. Show
          this by showing that <M>{String.raw`A \to`}</M>{' '}
          <C id="localization"><M>{String.raw`A_t`}</M></C> is an inclusion.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Everything hangs on one kernel">
        <CartierExtensionWidget />
      </Expand>

      <p>
        As noted in <Ref to="/ch06#s6.5">§6.5.2</Ref>, rational maps can be defined from any{' '}
        <M>{String.raw`X`}</M> that has <C id="associated-point">associated points</C> to any{' '}
        <M>{String.raw`Y`}</M>. The Reduced-to-Separated Theorem{' '}
        <Ref to="/ch10#n10.2.2">10.2.2</Ref> can be extended to this setting, as follows.
      </p>

      <Exercise num="10.2.H" title="The “Associated-to-Separated Theorem”">
        <p>
          Prove that two <M>{String.raw`S`}</M>-morphisms <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\pi'`}</M> from a locally Noetherian scheme <M>{String.raw`U`}</M> to a
          separated <M>{String.raw`S`}</M>-scheme <M>{String.raw`Z`}</M>, agreeing on an open subset
          containing the associated points of <M>{String.raw`U`}</M>, are the same.
        </p>
      </Exercise>
    </Section>
  )
}
