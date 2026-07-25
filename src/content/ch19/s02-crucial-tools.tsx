import { Section, M, MD, EqTag, C, Expand, Exercise, Ref, RunIn } from '@/ui'
import { CrucialToolsWidget, TwistDownWidget } from './widgets'

export default function S1902() {
  return (
    <Section num="19.2" title="A series of crucial tools">
      <p>
        We are now ready to start understanding curves in a hands-on way. We will repeatedly make
        use of the following series of crucial remarks, and it will be important to have them at the
        tip of your tongue.
      </p>

      <p id="n19.2.1">
        <RunIn>19.2.1.</RunIn> <em>
          In what follows, <M>{String.raw`C`}</M> will be a projective,{' '}
          geometrically regular, geometrically integral <C id="curve">curve</C> over a field{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`\sL`}</M> is an{' '}
          <C id="invertible-sheaf">invertible sheaf</C> on <M>{String.raw`C`}</M>.
        </em>
      </p>

      <p id="n19.2.2">
        <RunIn>19.2.2. Reminder: Serre duality.</RunIn>{' '}
        <C id="serre-duality">Serre duality</C> (<Ref to="/ch18#n18.5.1">Theorem 18.5.1</Ref>) on a
        geometrically irreducible regular <C id="genus">genus</C> <M>{String.raw`g`}</M> curve{' '}
        <M>{String.raw`C`}</M> over <M>{String.raw`k`}</M> involves an invertible sheaf{' '}
        <C id="dualizing-sheaf"><M>{String.raw`\omega_C`}</M></C> (of degree{' '}
        <M>{String.raw`2g-2`}</M>, with <M>{String.raw`g`}</M> sections,{' '}
        <Ref to="/ch18#n18.5.A">Exercise 18.5.A</Ref>), such that for any{' '}
        <C id="coherent-sheaf">coherent sheaf</C> <M>{String.raw`\sF`}</M> on{' '}
        <M>{String.raw`C`}</M>,{' '}
        <C id="sheaf-cohomology"><M>{String.raw`h^i(C, \sF) = h^{1-i}(C, \omega_C \otimes \sF^\vee)`}</M></C>{' '}
        for <M>{String.raw`i = 0, 1`}</M>. (Better: there is a duality between the two cohomology
        groups.)
      </p>

      <p id="n19.2.3">
        <RunIn>19.2.3. Negative degree line bundles have no nonzero section.</RunIn> If{' '}
        <M>{String.raw`\deg \sL < 0`}</M>, then <M>{String.raw`h^0(C, \sL) = 0`}</M>. Reason:{' '}
        <M>{String.raw`\deg \sL`}</M> is the number of zeros minus the number of{' '}
        <C id="pole">poles</C> (suitably counted) of any{' '}
        <C id="rational-section">rational section</C> (
        <Ref to="/ch18#n18.4.C">Important Exercise 18.4.C</Ref>). If there is a regular section
        (i.e., with no poles), then this is necessarily non-negative. Refining this argument yields
        the following.
      </p>

      <p id="n19.2.4">
        <RunIn>19.2.4. Degree 0 line bundles, and recognizing when they are trivial.</RunIn> If{' '}
        <M>{String.raw`\deg \sL = 0`}</M>, then <M>{String.raw`h^0(C, \sL) = 0`}</M> or 1; and if{' '}
        <M>{String.raw`h^0(C, \sL) = 1`}</M> then <M>{String.raw`\sL \iso \sO_C`}</M>. Reason: if
        there is a nonzero section <M>{String.raw`s`}</M>, it has no poles, and hence no zeros,
        because <M>{String.raw`\deg \sL = 0`}</M>. Then <M>{String.raw`\div s = 0`}</M>, so{' '}
        <M>{String.raw`\sL \iso \sO_C(\div s) = \sO_C`}</M>. (Recall how this works, cf.{' '}
        <Ref to="/ch14#n14.2.E">Important Exercise 14.2.E</Ref>: <M>{String.raw`s`}</M> gives a{' '}
        <C id="trivialization">trivialization</C> for the invertible sheaf. We have a natural
        bijection for any open set{' '}
        <M>{String.raw`\Gamma(U, \sL) \leftrightarrow \Gamma(U, \sO_U)`}</M>, where the map from
        left to right is <M>{String.raw`s' \mapsto s'/s`}</M>, and the map from right to left is{' '}
        <M>{String.raw`f \mapsto sf`}</M>.) Conversely, for a{' '}
        <C id="geometrically-integral">geometrically integral</C> projective{' '}
        <C id="variety">variety</C>, <M>{String.raw`h^0(\sO) = 1`}</M>. (
        <Ref to="/ch10#s10.3">§10.3.7</Ref> shows this for <M>{String.raw`k`}</M> algebraically
        closed — this is where geometric integrality is used — and{' '}
        <Ref to="/ch18#n18.2.H">Exercise 18.2.H</Ref> shows that cohomology commutes with base field
        extension.)
      </p>

      <p>
        Serre duality turns these statements about line bundles of degree at most 0 into statements
        about line bundles of degree at least <M>{String.raw`2g-2`}</M>, as follows.
      </p>

      <p id="n19.2.5">
        <RunIn>
          19.2.5. We know <M>{String.raw`h^0(C, \sL)`}</M> if the degree is sufficiently high.
        </RunIn>{' '}
        If <M>{String.raw`\deg \sL > 2g-2`}</M>, then
      </p>

      <EqTag tag="19.2.5.1">{String.raw`\boxed{\;h^0(C, \sL) = \deg \sL - g + 1.\;}`}</EqTag>

      <p>
        So we know <M>{String.raw`h^0(C, \sL)`}</M> if <M>{String.raw`\deg \sL \gg 0`}</M>.{' '}
        <em>(This is important — remember this!)</em> Reason:{' '}
        <M>{String.raw`h^1(C, \sL) = h^0(C, \omega_C \otimes \sL^\vee)`}</M>; but{' '}
        <M>{String.raw`\omega_C \otimes \sL^\vee`}</M> has negative degree (as{' '}
        <M>{String.raw`\omega_C`}</M> has degree <M>{String.raw`2g-2`}</M>), and thus this
        invertible sheaf has no sections. The result then follows from the{' '}
        <C id="riemann-roch">Riemann-Roch Theorem</C> in the guise of{' '}
        <Ref to="/ch18#s18.4">(18.4.2.1)</Ref>.
      </p>

      <Exercise num="19.2.A" title="useful; recognizing ω_C among degree 2g − 2 line bundles">
        <p>
          Suppose <M>{String.raw`\sL`}</M> is a degree <M>{String.raw`2g-2`}</M> invertible sheaf.
          Show that it has <M>{String.raw`g-1`}</M> or <M>{String.raw`g`}</M> sections, and it has{' '}
          <M>{String.raw`g`}</M> sections if and only if{' '}
          <M>{String.raw`\sL \iso \omega_C`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Slide the degree past 2g − 2, 2g, and 2g + 1">
        <p>
          Everything in this section is a single mechanism with two dials: the genus and the degree.
          The three thresholds <M>{String.raw`2g-2`}</M> (Serre duality kills{' '}
          <M>{String.raw`h^1`}</M>), <M>{String.raw`2g`}</M> (base-point-free) and{' '}
          <M>{String.raw`2g+1`}</M> (very ample) are the only places anything happens. Slide the
          degree across them and watch each statement of §§19.2.3–19.2.11 switch on.
        </p>
        <CrucialToolsWidget />
      </Expand>

      <p id="n19.2.6">
        <RunIn>
          19.2.6. Twisting <M>{String.raw`\sL`}</M> by a (degree 1) point changes{' '}
          <M>{String.raw`h^0`}</M> by at most 1.
        </RunIn>{' '}
        Suppose <M>{String.raw`p`}</M> is any closed point of degree 1 (i.e., the residue field of{' '}
        <M>{String.raw`p`}</M> is <M>{String.raw`k`}</M>). Then{' '}
        <M>{String.raw`h^0(C, \sL) - h^0(C, \sL(-p)) = 0`}</M> or 1. (The twist of{' '}
        <M>{String.raw`\sL`}</M> by a <C id="divisor">divisor</C>, such as{' '}
        <M>{String.raw`\sL(-p)`}</M>, was defined in <Ref to="/ch14#s14.2">§14.2.11</Ref>.) Reason:
        consider{' '}
        <M>{String.raw`0 \to \sO_C(-p) \to \sO_C \to \sO|_p \to 0`}</M>, tensor with{' '}
        <M>{String.raw`\sL`}</M> (this is exact as <M>{String.raw`\sL`}</M> is{' '}
        <C id="locally-free-sheaf">locally free</C>) to get
      </p>

      <MD>{String.raw`0 \to \sL(-p) \to \sL \to \sL|_p \to 0.`}</MD>

      <p>
        Then <M>{String.raw`h^0(C, \sL|_p) = 1`}</M>, so as the{' '}
        <C id="long-exact-sequence">long exact sequence</C> of cohomology starts off
      </p>

      <MD>{String.raw`0 \to H^0(C, \sL(-p)) \to H^0(C, \sL) \to H^0(C, \sL|_p),`}</MD>

      <p>we are done.</p>

      <p id="n19.2.7">
        <RunIn>
          19.2.7. A numerical criterion for <M>{String.raw`\sL`}</M> to be base-point-free.
        </RunIn>{' '}
        Suppose for this remark that <M>{String.raw`k`}</M> is algebraically closed, so{' '}
        <em>all</em> closed points have degree 1 over <M>{String.raw`k`}</M>. Then if{' '}
        <M>{String.raw`h^0(C, \sL) - h^0(C, \sL(-p)) = 1`}</M> for <em>all</em> closed points{' '}
        <M>{String.raw`p`}</M>, then <M>{String.raw`\sL`}</M> is{' '}
        <C id="base-point-free">base-point-free</C>, and hence induces a morphism from{' '}
        <M>{String.raw`C`}</M> to projective space (
        <Ref to="/ch16#n16.4.1">Theorem 16.4.1</Ref>). Reason: given any{' '}
        <M>{String.raw`p`}</M>, our equality shows that there exists a section of{' '}
        <M>{String.raw`\sL`}</M> that does not vanish at <M>{String.raw`p`}</M> — so by definition,{' '}
        <M>{String.raw`p`}</M> is not a <C id="base-point">base point</C> of{' '}
        <M>{String.raw`\sL`}</M>.
      </p>

      <p id="n19.2.8">
        <RunIn>19.2.8.</RunIn> Next, suppose <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> are
        distinct (closed) points of degree 1. Then{' '}
        <M>{String.raw`h^0(C, \sL) - h^0(C, \sL(-p-q)) = 0`}</M>, 1, or 2 (by repeating the argument
        of Remark 19.2.6 twice). If{' '}
        <M>{String.raw`h^0(C, \sL) - h^0(C, \sL(-p-q)) = 2`}</M>, then necessarily
      </p>

      <EqTag tag="19.2.8.1">{String.raw`h^0(C, \sL) = h^0(C, \sL(-p)) + 1 = h^0(C, \sL(-q)) + 1 = h^0(C, \sL(-p-q)) + 2.`}</EqTag>

      <p>
        Then the linear series <M>{String.raw`\sL`}</M> separates points{' '}
        <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M>, i.e., the corresponding map{' '}
        <M>{String.raw`f`}</M> to projective space satisfies{' '}
        <M>{String.raw`f(p) \neq f(q)`}</M>. Reason: there is a{' '}
        <C id="hyperplane">hyperplane</C> of projective space passing through{' '}
        <M>{String.raw`q`}</M> but not passing through <M>{String.raw`p`}</M>, or equivalently,
        there is a section of <M>{String.raw`\sL`}</M> vanishing at <M>{String.raw`q`}</M> but not
        vanishing at <M>{String.raw`p`}</M>. This is because of the last equality in (19.2.8.1).
      </p>

      <p id="n19.2.9">
        <RunIn>19.2.9.</RunIn> By the same argument as above, if <M>{String.raw`p`}</M> is a
        (closed) point of degree 1, then{' '}
        <M>{String.raw`h^0(C, \sL) - h^0(C, \sL(-2p)) = 0`}</M>, 1, or 2. I claim that if this is 2,
        then the map corresponding to <M>{String.raw`\sL`}</M> (which is already seen to be
        base-point-free at <M>{String.raw`p`}</M> from the above) separates the tangent vectors at{' '}
        <M>{String.raw`p`}</M>. To show this, we need to show that the{' '}
        <C id="cotangent-space">cotangent</C> map is <em>surjective</em>. To show surjectivity onto
        a one-dimensional vector space, we just need to show that the map is nonzero. So it suffices
        to find a function on the target vanishing at the image of <M>{String.raw`p`}</M> that pulls
        back to a function that vanishes at <M>{String.raw`p`}</M> to order 1 but not 2. In other
        words, we want a section of <M>{String.raw`\sL`}</M> vanishing at <M>{String.raw`p`}</M> to
        order 1 but not 2. But that is the content of the statement{' '}
        <M>{String.raw`h^0(C, \sL(-p)) - h^0(C, \sL(-2p)) = 1`}</M>.
      </p>

      <Expand kind="widget" title="Two drops of one: separating points, separating tangent vectors">
        <p>
          The gear here is the short exact sequence{' '}
          <M>{String.raw`0 \to \sL(-p) \to \sL \to \sL|_p \to 0`}</M>. Its right-hand term is
          one-dimensional, so each twist can cost at most one section. Spending the full two
          sections on <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> is precisely what separates
          them; spending them both on <M>{String.raw`p`}</M> is what separates the tangent vector
          there.
        </p>
        <TwistDownWidget />
      </Expand>

      <p id="n19.2.10">
        <RunIn>
          19.2.10. Criterion for <M>{String.raw`\sL`}</M> to be very ample.
        </RunIn>{' '}
        Combining some of our previous comments: suppose <M>{String.raw`C`}</M> is a curve over an{' '}
        <em>algebraically closed</em> field <M>{String.raw`k`}</M>, and <M>{String.raw`\sL`}</M> is
        an invertible sheaf such that for <em>all</em> closed points <M>{String.raw`p`}</M> and{' '}
        <M>{String.raw`q`}</M>, <em>not necessarily distinct</em>,{' '}
        <M>{String.raw`h^0(C, \sL) - h^0(C, \sL(-p-q)) = 2`}</M>, then <M>{String.raw`\sL`}</M>{' '}
        gives a <em>closed embedding into projective space</em>, as it separates points and tangent
        vectors, by Theorem 19.1.1.
      </p>

      <Exercise num="19.2.B">
        <p>
          Suppose that <M>{String.raw`k`}</M> is algebraically closed, so the previous remark
          applies. Show that <M>{String.raw`C \setminus \{p\}`}</M> is affine. Hint: Show that if{' '}
          <M>{String.raw`j \gg 0`}</M>, then <M>{String.raw`\sO(jp)`}</M> is base-point-free and has
          at least two linearly independent sections, one of which has divisor{' '}
          <M>{String.raw`jp`}</M>. Use these two sections to map to <M>{String.raw`\P^1`}</M> so
          that the set-theoretic preimage of <M>{String.raw`\infty`}</M> is{' '}
          <M>{String.raw`p`}</M>. Argue that the map is finite, and that{' '}
          <M>{String.raw`C \setminus \{p\}`}</M> is the preimage of{' '}
          <M>{String.raw`\A^1`}</M>. (A trivial variation of this argument shows that{' '}
          <M>{String.raw`C \setminus \{p_1, \dots, p_n\}`}</M> is affine if{' '}
          <M>{String.raw`n > 0`}</M>.)
        </p>
      </Exercise>

      <p id="n19.2.11">
        <RunIn>19.2.11. Conclusion.</RunIn> We can combine much of the above discussion to give the
        following useful fact. If <M>{String.raw`k`}</M> is algebraically closed, then{' '}
        <M>{String.raw`\deg \sL \geq 2g`}</M> implies that <M>{String.raw`\sL`}</M> is
        base-point-free (and hence determines a morphism to projective space). Also,{' '}
        <M>{String.raw`\deg \sL \geq 2g+1`}</M> implies that for any basis of sections{' '}
        <M>{String.raw`s_0, \dots, s_{\deg \sL - g}`}</M> of <M>{String.raw`\sL`}</M>, the morphism
        given by <M>{String.raw`(s_0, \dots, s_{\deg \sL - g})`}</M> is in fact a closed embedding
        into <M>{String.raw`\P^{\deg \sL - g}`}</M> (so <M>{String.raw`\sL`}</M> is{' '}
        <C id="very-ample">very ample</C>). Remember this!
      </p>

      <Exercise
        num="19.2.C"
        title="on a projective, regular, integral curve over k̄, ample = positive degree"
      >
        <p>
          Show that an invertible sheaf <M>{String.raw`\sL`}</M> on a projective, regular, integral
          curve over <M>{String.raw`\overline{k}`}</M> is{' '}
          <C id="ample-line-bundle">ample</C> if and only if <M>{String.raw`\deg \sL > 0`}</M>.
        </p>
      </Exercise>

      <p>
        (This can be extended to curves over general fields using Exercise 19.2.D below.) Thus there
        is a blunt purely numerical criterion for ampleness of line bundles on curves. This
        generalizes to projective varieties of higher dimension; this is called{' '}
        <em>the Nakai-Moishezon criterion for ampleness</em>,{' '}
        <Ref to="/ch20#n20.4.1">Theorem 20.4.1</Ref>.
      </p>

      <Exercise num="19.2.D" title="extension to non-algebraically closed fields">
        <p>
          Show that the statements in §19.2.11 hold even without the hypothesis that{' '}
          <M>{String.raw`k`}</M> is algebraically closed. (Hint: to show one of the facts about some
          curve <M>{String.raw`C`}</M> and line bundle <M>{String.raw`\sL`}</M>, consider instead{' '}
          <M>{String.raw`C \times_{\Spec k} \Spec \overline{k}`}</M>. Then show that if the pullback
          of <M>{String.raw`\sL`}</M> here has sections giving you one of the two desired
          properties, then there are sections downstairs with the same properties. You may want to
          use facts that we have used, such as the fact that base-point-freeness is independent of
          extension of base field, <Ref to="/ch18#n18.2.I">Exercise 18.2.I</Ref>, or that the
          property of an <C id="affine-morphism">affine morphism</C> over{' '}
          <M>{String.raw`k`}</M> being a closed embedding holds if and only if it does after an
          extension of <M>{String.raw`k`}</M>, <Ref to="/ch09#n9.2.J">Exercise 9.2.J</Ref>.)
        </p>
      </Exercise>

      <Exercise num="19.2.E" title="extending Exercise 19.2.C">
        <p>
          Suppose <M>{String.raw`\sL`}</M> is an invertible sheaf on a projective, geometrically
          regular, geometrically integral curve <M>{String.raw`C`}</M> (over a field{' '}
          <M>{String.raw`k`}</M>). Show that <M>{String.raw`\sL`}</M> is ample if and only if{' '}
          <M>{String.raw`\deg \sL > 0`}</M>. Hint: reduce to the case where{' '}
          <M>{String.raw`k`}</M> is algebraically closed, with the help of{' '}
          <Ref to="/ch09#n9.2.J">Exercise 9.2.J</Ref>. (This was promised in{' '}
          <Ref to="/ch18#n18.7.C">Exercise 18.7.C</Ref>.)
        </p>
      </Exercise>

      <p>We are now ready to take these facts and go to the races.</p>
    </Section>
  )
}
