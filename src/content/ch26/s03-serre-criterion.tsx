import {
  Section, M, MD, EqTag, C, Expand, Theorem, Lemma, Definition, Exercise, RunIn, Ref,
} from '@/ui'
import {
  RkSkWidget, SerreCriterionWidget, HartogsStepWidget,
  AssociatedInjectionWidget, IdempotentSplittingWidget,
} from './widgets'

export default function S26_3() {
  return (
    <Section num="26.3" title="⋆Serre’s R1 + S2 criterion for normality">
      <p>
        The notion of depth yields a useful criterion for{' '}
        <C id="normal-ring">normality</C>, due to Serre.
      </p>

      <Definition num="26.3.1">
        <p>
          Suppose <M>{String.raw`A`}</M> is a Noetherian ring, and{' '}
          <M>{String.raw`k \in \Z^{\ge 0}`}</M>. We say <M>{String.raw`A`}</M> has{' '}
          <strong>property <M>{String.raw`R_k`}</M></strong> (<M>{String.raw`A`}</M> is{' '}
          <strong>regular in codimension <M>{String.raw`\le k`}</M></strong>, or more sloppily,{' '}
          <M>{String.raw`A`}</M> is <strong>regular in codimension <M>{String.raw`k`}</M></strong>)
          if for every prime <M>{String.raw`\fp \subset A`}</M> of{' '}
          <C id="codimension">codimension</C> at most <M>{String.raw`k`}</M>,{' '}
          <M>{String.raw`A_{\fp}`}</M> is regular. (In light of{' '}
          <Ref to="/ch12#s12.8">Fact 12.8.2</Ref>, a Noetherian local ring is regular and only if it
          has property <M>{String.raw`R_k`}</M> for all <M>{String.raw`k`}</M>.)
        </p>
        <p>
          We say <M>{String.raw`A`}</M> has <strong>property <M>{String.raw`S_k`}</M></strong> if for
          every prime <M>{String.raw`\fp \subset A`}</M>, the local ring{' '}
          <M>{String.raw`A_{\fp}`}</M> has depth at least{' '}
          <M>{String.raw`\min(k, \dim A_{\fp})`}</M> — &ldquo;the local rings are Cohen-Macaulay up
          until codimension <M>{String.raw`k`}</M>, and have depth at least{' '}
          <M>{String.raw`k`}</M> thereafter&rdquo;. (In light of Fact 26.2.14, a Noetherian local
          ring is Cohen-Macaulay if and only if it has property <M>{String.raw`S_k`}</M> for all{' '}
          <M>{String.raw`k`}</M>.)
        </p>
      </Definition>

      <Expand kind="widget" title="Two conditions, read off codimension by codimension">
        <p>
          The two properties are graded versions of &ldquo;regular&rdquo; and
          &ldquo;Cohen-Macaulay&rdquo;, but they are graded differently, and that asymmetry is the
          whole point. <M>{String.raw`R_k`}</M> only ever looks at primes of codimension at most{' '}
          <M>{String.raw`k`}</M>; <M>{String.raw`S_k`}</M> looks at every prime and asks for depth{' '}
          <M>{String.raw`\min(k, \dim A_{\fp})`}</M>, which for a deep prime is a demand for depth{' '}
          <M>{String.raw`k`}</M> even though the dimension there may be huge.
        </p>
        <RkSkWidget />
      </Expand>

      <Exercise num="26.3.A" title="easy">
        <p>
          Note that a Noetherian ring <M>{String.raw`A`}</M> trivially always has property{' '}
          <M>{String.raw`S_0`}</M>. Show that a Noetherian ring <M>{String.raw`A`}</M> has property{' '}
          <M>{String.raw`R_0`}</M> if <M>{String.raw`\Spec A`}</M> is &ldquo;generically
          reduced&rdquo;: it is <C id="reduced-scheme">reduced</C> at the{' '}
          <C id="generic-point">generic point</C> of each of its{' '}
          <C id="irreducible-component">irreducible components</C>. Show that a Noetherian ring{' '}
          <M>{String.raw`A`}</M> has property <M>{String.raw`S_1`}</M> if and only if{' '}
          <M>{String.raw`\Spec A`}</M> has no embedded points. (Possible hint: Exercise 26.1.A.)
        </p>
      </Exercise>

      <Exercise num="26.3.B">
        <p>
          Show that a Noetherian ring <M>{String.raw`A`}</M> has no{' '}
          <C id="nilpotent">nilpotents</C> (<M>{String.raw`\Spec A`}</M> is reduced) if and only if
          it has properties <M>{String.raw`R_0`}</M> and <M>{String.raw`S_1`}</M>. (Hint: show that
          a Noetherian scheme is reduced if and only if each irreducible component is generically
          reduced, and it has no embedded points. Another hint:{' '}
          <Ref to="/ch05#n5.5.K">Exercise 5.5.K</Ref>.)
        </p>
      </Exercise>

      <p>
        Incrementing the subscripts in Exercise 26.3.B yields Serre&rsquo;s criterion.
      </p>

      <Theorem num="26.3.2" title="Serre’s criterion for normality">
        <p>
          A Noetherian ring <M>{String.raw`A`}</M> is normal if and only if it has properties{' '}
          <M>{String.raw`R_1`}</M> and <M>{String.raw`S_2`}</M>.
        </p>
      </Theorem>

      <p>
        (Recall that a Noetherian ring <M>{String.raw`A`}</M> is normal if its{' '}
        <C id="localization">localizations</C> <M>{String.raw`A_{\fp}`}</M> at all primes{' '}
        <M>{String.raw`\fp`}</M> are{' '}
        <C id="integrally-closed-domain">integrally closed domains</C>.) Thus failure of normality
        can have two possible causes: it can be failure of <M>{String.raw`R_1`}</M> (something we
        already knew, from the equivalence of (a) and (g) in{' '}
        <Ref to="/ch12#n12.5.8">Theorem 12.5.8</Ref>), or it can be the more subtle failure of{' '}
        <M>{String.raw`S_2`}</M>. Examples of varieties satisfying <M>{String.raw`R_1`}</M> but not{' '}
        <M>{String.raw`S_2`}</M> are given in Example 26.3.4 (two planes meeting at a point) and
        Exercise 26.3.D (the pinched plane).
      </p>

      <Expand kind="widget" title="The two ways normality can fail">
        <p>
          Before the proof, it is worth fixing the shape of the statement in your head: two dials,
          both of which must read &ldquo;holds&rdquo;. Singularities in codimension{' '}
          <M>{String.raw`1`}</M> are the familiar obstruction; a shortfall of depth deep inside is
          the one you would never have looked for.
        </p>
        <SerreCriterionWidget />
      </Expand>

      <p>
        <RunIn>26.3.3. Applications.</RunIn> As usual, before giving a proof, we give some
        applications to motivate the result. First, it implies that Cohen-Macaulay schemes are
        normal if and only if they are regular in codimension 1. Thus to check normality of
        hypersurfaces (or more generally, regular embeddings) in <M>{String.raw`\P^n_k`}</M> (or
        more generally, in any smooth variety), it suffices to check that their{' '}
        <C id="singularity">singular locus</C> has codimension greater than one. (You should think
        through the details of why these statements are true.) In particular, this gives a new (more
        complicated) proof of <Ref to="/ch05#n5.4.I">Exercise 5.4.I(b)</Ref> and (c).
      </p>

      <Exercise num="26.3.C" title="practice with the concept">
        <p>
          Show that two-dimensional normal varieties are Cohen-Macaulay.
        </p>
      </Exercise>

      <p>
        <RunIn>26.3.4. Example: two planes meeting at a point.</RunIn> The variety{' '}
        <M>{String.raw`X`}</M> of Exercise 26.1.G (two planes meeting at a point) is not normal
        (why?), but it is regular away from the origin. This implies that <M>{String.raw`X`}</M>{' '}
        does not have property <M>{String.raw`S_2`}</M> (and hence is not Cohen-Macaulay), without
        the algebraic manipulations of Exercise 26.1.G.
      </p>

      <p>
        We already knew that this example was not Cohen-Macaulay, but the same idea can show that
        the pinched plane <M>{String.raw`\Spec k[x^3, x^2, xy, y]`}</M> (appearing in{' '}
        <Ref to="/ch12#n12.5.I">Exercise 12.5.I</Ref>) is not Cohen-Macaulay. Because of the
        &ldquo;extrinsic&rdquo; description of the ring, it is difficult to do this in another way.
      </p>

      <Exercise num="26.3.D" title="the pinched plane is not Cohen-Macaulay">
        <p>
          Let <M>{String.raw`A`}</M> be the subring <M>{String.raw`k[x^3, x^2, xy, y]`}</M> of{' '}
          <M>{String.raw`k[x, y]`}</M>. Show that <M>{String.raw`A`}</M> is not Cohen-Macaulay.
          Hint: Exercise 12.5.I showed that <M>{String.raw`A`}</M> is not{' '}
          <C id="integrally-closed">integrally closed</C>.
        </p>
      </Exercise>

      <p>
        <RunIn>26.3.5. Regular local rings are integrally closed.</RunIn> Serre&rsquo;s criterion
        can be used to show that regular local rings are integrally closed without going through the
        hard <Ref to="/ch12#s12.8">Fact 12.8.5</Ref> (the Auslander-Buchsbaum Theorem) that they are{' '}
        <C id="unique-factorization-domain">unique factorization domains</C>. Regular local rings
        are Cohen-Macaulay (<Ref to="/ch26#s26.2">§26.2.5</Ref>), and (by Exercise 26.3.B) regular
        in codimension 0 as they are <C id="integral-domain">integral domains</C> (
        <Ref to="/ch12#n12.2.13">Theorem 12.2.13</Ref>), so we need only show that regular local
        rings are regular in codimension 1. We can invoke a different hard Fact 12.8.2 that
        localizations of regular local rings are again regular, but at least we have shown this for
        localizations of <C id="finitely-generated-algebra">finitely generated algebras</C> over a{' '}
        <C id="perfect-field">perfect field</C> (see{' '}
        <Ref to="/ch12#n12.8.3">Theorem 12.8.3</Ref> and{' '}
        <Ref to="/ch21#n21.3.G">Exercise 21.3.G</Ref>).
      </p>

      <p>
        <RunIn>26.3.6. Caution.</RunIn> As is made clear by the following exercise, the condition{' '}
        <M>{String.raw`S_2`}</M> is a condition on <em>all</em> prime ideals, not just those of
        codimension at most 2.
      </p>

      <Exercise num="26.3.E">
        <p>
          Give an example of a variety satisfying <M>{String.raw`R_1`}</M>, and Cohen-Macaulay at
          all points of codimension at most 2, which is not normal.
        </p>
      </Exercise>

      <p>
        <RunIn>26.3.7. Proof of Theorem 26.3.2.</RunIn> The proof of Serre&rsquo;s criterion will
        take us until the end of this section.
      </p>

      <p>
        <RunIn>26.3.8. Normal implies <M>{String.raw`R_1 + S_2`}</M>.</RunIn>
      </p>
      <p>
        Suppose first that <M>{String.raw`A`}</M> is normal. It is reduced, and thus satisfies (
        <M>{String.raw`R_0`}</M> and) <M>{String.raw`S_1`}</M> by Exercise 26.3.B. It satisfies{' '}
        <M>{String.raw`R_1`}</M> from the equivalence of (a) and (g) in Theorem 12.5.8. All that is
        left is to verify property <M>{String.raw`S_2`}</M>. We thus must show that if{' '}
        <M>{String.raw`(A, \fm)`}</M> is a normal Noetherian local ring of dimension greater than 1,
        then <M>{String.raw`A`}</M> has depth at least 2.
      </p>
      <p>
        Choose any nonzero <M>{String.raw`x \in \fm`}</M>. (Don&rsquo;t forget that normality
        implies that the local ring <M>{String.raw`A`}</M> is an integral domain.) We wish to show
        that <M>{String.raw`\depth A/(x) > 0`}</M>. Assume otherwise that{' '}
        <M>{String.raw`\depth A/(x) = 0`}</M>, so (by Exercise 26.1.A) <M>{String.raw`\fm`}</M> is
        an associated prime of <M>{String.raw`A/(x)`}</M>. Thus there is some nonzero{' '}
        <M>{String.raw`y \in A/(x)`}</M> (i.e., <M>{String.raw`y \notin (x)`}</M>) with{' '}
        <M>{String.raw`y\fm = 0`}</M> in <M>{String.raw`A/(x)`}</M>, i.e.,{' '}
        <em>multiplying any element <M>{String.raw`z \in \fm`}</M> by <M>{String.raw`y`}</M> gives
        you a multiple of</em> <M>{String.raw`x`}</M>. Let{' '}
        <M>{String.raw`w = y/x \in K(A)`}</M>. We will show that <M>{String.raw`w \in A`}</M>, and
        thus that <M>{String.raw`y \in (x)`}</M>, yielding a contradiction.
      </p>
      <p>
        For each prime ideal <M>{String.raw`\fp \subset A`}</M> of codimension 1, choose any{' '}
        <M>{String.raw`z \in \fm \setminus \fp`}</M>. Then{' '}
        <M>{String.raw`zw = zy/x \in (y/x)\fm \subset A`}</M> by the italicized statement in the
        previous paragraph, so <M>{String.raw`w \in A_{\fp}`}</M>. Thus{' '}
        <M>{String.raw`w \in A_{\fp}`}</M> for all codimension 1 prime ideals{' '}
        <M>{String.raw`\fp \subset A`}</M>, so by{' '}
        <C id="algebraic-hartogs-lemma">Algebraic Hartogs&rsquo;s Lemma</C>{' '}
        <Ref to="/ch11#n11.3.11">11.3.11</Ref> (using the hypothesis that <M>{String.raw`A`}</M> is
        integrally closed), <M>{String.raw`w \in A`}</M> as desired.
      </p>

      <Expand kind="widget" title="Only codimension 1 has to be checked">
        <p>
          The argument manufactures a rational function <M>{String.raw`w = y/x`}</M> that has no
          right to be regular, and then shows it is regular anyway — first at every codimension 1
          prime by hand, then everywhere by Algebraic Hartogs&rsquo;s Lemma, which is exactly the
          statement that a normal domain is the intersection of its codimension 1 localizations.
        </p>
        <HartogsStepWidget />
      </Expand>

      <p>
        <RunIn>26.3.9. <M>{String.raw`R_1 + S_2`}</M> implies normal: the integral domain
        case.</RunIn> Normality is a <C id="stalk">stalk-local</C> condition by definition, so it
        suffices to show:
      </p>
      <ol className="ml-8 list-none space-y-1">
        <li>
          <span className="mr-2">(†)</span>
          if <M>{String.raw`(A, \fm)`}</M> is a dimension <M>{String.raw`d`}</M> Noetherian local
          ring satisfying <M>{String.raw`R_1`}</M> and <M>{String.raw`S_2`}</M> then it is an
          integrally closed integral domain.
        </li>
      </ol>
      <p>
        (As <M>{String.raw`A`}</M> satisfies <M>{String.raw`R_0`}</M> and{' '}
        <M>{String.raw`S_1`}</M>, <M>{String.raw`A`}</M> is reduced by Exercise 26.3.B.)
      </p>

      <p>
        The case in which <M>{String.raw`A`}</M> is an integral domain is notably easier, and may
        help motivate the statement of the criterion, so we deal with this case first, and leave the
        general case as something to read when you have too much time on your hands. Note that this
        case suffices for many of the consequences we discuss, notably the normality of regular
        schemes (<Ref to="/ch26#s26.3">§26.3.5</Ref>).
      </p>

      <p>
        Suppose now that <M>{String.raw`A`}</M> is an integral domain. Suppose{' '}
        <M>{String.raw`x \in K(A)`}</M> is <C id="integral-element">integral over</C>{' '}
        <M>{String.raw`A`}</M>. We must prove that <M>{String.raw`x \in A`}</M>. Write{' '}
        <M>{String.raw`x = f/g`}</M>, where <M>{String.raw`f, g \in A`}</M>. We wish to show that{' '}
        <M>{String.raw`f \in (g)`}</M>, or equivalently that <M>{String.raw`f`}</M> restricts to 0
        on the <C id="closed-subscheme">closed subscheme</C>{' '}
        <M>{String.raw`W := V(g)`}</M> of <M>{String.raw`\Spec A`}</M>.
      </p>

      <Exercise num="26.3.F">
        <p>
          Show that <M>{String.raw`W := V(g)`}</M> has no embedded points. Translation:{' '}
          <M>{String.raw`A/(g)`}</M> satisfies <M>{String.raw`S_1`}</M>.
        </p>
      </Exercise>

      <p>
        Let <M>{String.raw`\eta_1, \ldots, \eta_m`}</M> be the generic points of the irreducible
        components of <M>{String.raw`W`}</M>, corresponding to prime ideals{' '}
        <M>{String.raw`\fp_1, \ldots, \fp_m`}</M> of <M>{String.raw`A`}</M>. By Exercise 26.3.F,{' '}
        <M>{String.raw`\eta_1, \ldots, \eta_m`}</M> are <em>all</em> the associated points of{' '}
        <M>{String.raw`W`}</M>, so the natural map
      </p>
      <EqTag tag="26.3.9.1">
        {String.raw`A/(g) \to \prod_{i=1}^m \sO_{W, \eta_i} = \prod_{i=1}^m (A/(g))_{\fp_i}`}
      </EqTag>
      <p>
        is an injection, by <Ref to="/ch05#n5.5.10">Theorem 5.5.10(b)</Ref>.
      </p>
      <p>
        The ring <M>{String.raw`A_{\fp_i}`}</M> is regular in codimension 1, so by parts (a) and (g)
        of Theorem 12.5.8, <M>{String.raw`A_{\fp_i}`}</M> is integrally closed. Now{' '}
        <M>{String.raw`x`}</M> is integral over <M>{String.raw`A`}</M> and thus over{' '}
        <M>{String.raw`A_{\fp_i}`}</M>, so by the integral closedness of{' '}
        <M>{String.raw`A_{\fp_i}`}</M>, <M>{String.raw`x \in A_{\fp_i}`}</M>. Hence{' '}
        <M>{String.raw`f`}</M> is 0 in each{' '}
        <M>{String.raw`A_{\fp_i}/(g) = (A/(g))_{\fp_i}`}</M>. From the injectivity of (26.3.9.1), we
        have that <M>{String.raw`f`}</M> is 0 on <M>{String.raw`W`}</M> as desired.
      </p>

      <Expand kind="widget" title="Why the associated points suffice">
        <p>
          The engine of this half of the proof is that a function on{' '}
          <M>{String.raw`W`}</M> is determined by its germs at the associated points, and Exercise
          26.3.F — which is where <M>{String.raw`S_2`}</M> is spent — says those are just the generic
          points of the components. Add a single embedded point and the argument loses its grip.
        </p>
        <AssociatedInjectionWidget />
      </Expand>

      <p>
        <RunIn>26.3.10. ⋆⋆<M>{String.raw`R_1 + S_2`}</M> implies normal: the general case.</RunIn>{' '}
        We prove (†) by induction on <M>{String.raw`d`}</M>.
      </p>

      <Exercise num="26.3.G">
        <p>
          Prove the desired result if <M>{String.raw`d = 0`}</M> and <M>{String.raw`d = 1`}</M>.
        </p>
      </Exercise>

      <p>
        Our next step is to show that <M>{String.raw`A`}</M> is integrally closed in its{' '}
        <C id="total-fraction-ring">total fraction ring</C>, the localization of{' '}
        <M>{String.raw`A`}</M> at the <C id="multiplicative-set">multiplicative subset</C> of
        non-zerodivisors (defined in <Ref to="/ch05#s5.5">§5.5.7</Ref>). Suppose we have{' '}
        <M>{String.raw`f, g \in A`}</M>, with <M>{String.raw`g`}</M> a non-zerodivisor, such that{' '}
        <M>{String.raw`f/g`}</M> satisfies the <C id="monic-polynomial">monic equation</C>
      </p>
      <EqTag tag="26.3.10.1">
        {String.raw`(f/g)^n + \sum_{i=1}^n a_i (f/g)^{n-i} = 0`}
      </EqTag>
      <p>
        with <M>{String.raw`a_i \in A`}</M>. We prove <M>{String.raw`f \in (g)`}</M> by induction on{' '}
        <M>{String.raw`d`}</M>. The cases <M>{String.raw`d = 0`}</M> and 1 follow from Exercise
        26.3.G. Assume now that <M>{String.raw`d > 1`}</M>, and that the result is known for
        &ldquo;smaller <M>{String.raw`d`}</M>&rdquo;.
      </p>
      <p>
        As <M>{String.raw`\depth A \ge 2`}</M>, <M>{String.raw`\depth A/(g) \ge 1`}</M>, so there is
        a non-zerodivisor <M>{String.raw`t`}</M> on <M>{String.raw`A/(g)`}</M> with{' '}
        <M>{String.raw`t \in \fm`}</M>. Consider the localization of (26.3.10.1) at all the prime
        ideals corresponding to points of <C id="distinguished-open"><M>{String.raw`D(t)`}</M></C>{' '}
        (those prime ideals not containing <M>{String.raw`t`}</M>), each of which has codimension{' '}
        <M>{String.raw`< d`}</M>. By the inductive hypothesis, <M>{String.raw`f \in (g)`}</M> in
        each of these localizations, so <M>{String.raw`f`}</M> is zero in{' '}
        <M>{String.raw`(A/(g))_t`}</M>. But as <M>{String.raw`t`}</M> is a non-zerodivisor on{' '}
        <M>{String.raw`A/(g)`}</M>, the map{' '}
        <M>{String.raw`A/(g) \to (A/(g))_t`}</M> is an injection (
        <Ref to="/ch01#n1.3.C">Exercise 1.3.C</Ref>), so <M>{String.raw`f`}</M> is zero in{' '}
        <M>{String.raw`A/(g)`}</M>, as desired. We have thus shown that <M>{String.raw`A`}</M> is
        integrally closed in its total fraction ring.
      </p>

      <Lemma num="26.3.11">
        <p>
          Suppose <M>{String.raw`R`}</M> is a <C id="reduced-ring">reduced ring</C> with finitely
          many <C id="minimal-prime">minimal prime ideals</C>{' '}
          <M>{String.raw`\fp_1, \ldots, \fp_n`}</M>. If <M>{String.raw`R`}</M> is integrally closed
          in its total fraction ring, then <M>{String.raw`R`}</M> is a finite product of integral
          domains.
        </p>
      </Lemma>

      <p>
        <RunIn>26.3.12. Proof of Lemma 26.3.11.</RunIn> The <M>{String.raw`\fp_i`}</M> are the
        associated prime ideals of <M>{String.raw`R`}</M>, by{' '}
        <Ref to="/ch05#n5.5.C">Exercise 5.5.C</Ref>, so the natural map{' '}
        <M>{String.raw`\phi \colon R \to \prod_{i=1}^n R_{\fp_i}`}</M> is an inclusion (by Theorem
        5.5.10(b)).
      </p>

      <Exercise num="26.3.H">
        <p>
          Show that the map <M>{String.raw`\phi`}</M> identifies the total fraction ring of{' '}
          <M>{String.raw`R`}</M> with <M>{String.raw`\prod_{i=1}^n R_{\fp_i}`}</M>.
        </p>
      </Exercise>

      <p>
        Suppose <M>{String.raw`e_i`}</M> is the <M>{String.raw`i`}</M>th{' '}
        <C id="idempotent">idempotent</C> of the total fraction ring{' '}
        <M>{String.raw`\prod R_{\fp_i}`}</M> (i.e.,{' '}
        <M>{String.raw`(0, \ldots, 0, 1, 0, \ldots, 0)`}</M>, where the 1 is in the{' '}
        <M>{String.raw`i`}</M>th spot). Since <M>{String.raw`R`}</M> is integrally closed in its
        total fraction ring, it contains each of the <M>{String.raw`e_i`}</M>.
      </p>

      <Exercise num="26.3.I">
        <p>
          Conclude the proof of Lemma 26.3.11, by describing{' '}
          <M>{String.raw`R = \prod_{i=1}^n Re_i`}</M>, and showing that each{' '}
          <M>{String.raw`Re_i`}</M> is an integrally closed integral domain. Possible hint:{' '}
          <Ref to="/ch03#s3.6">Remark 3.6.3</Ref>.
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Idempotents pull the pieces apart">
        <p>
          An idempotent is a locally constant function taking only the values{' '}
          <M>{String.raw`0`}</M> and <M>{String.raw`1`}</M>, so having one is the same as having a
          decomposition of <M>{String.raw`\Spec R`}</M> into two open-and-closed pieces. The lemma
          says integral closedness in the total fraction ring hands you all{' '}
          <M>{String.raw`n`}</M> of them at once. The last line of the proof then uses the smallest
          possible fact — a local ring has connected spectrum — to force{' '}
          <M>{String.raw`n = 1`}</M>.
        </p>
        <IdempotentSplittingWidget />
      </Expand>

      <p>
        We now return to our proof of Serre&rsquo;s criterion. By Lemma 26.3.11, we now know that{' '}
        <M>{String.raw`A`}</M> is a product of integral domains. But <M>{String.raw`\Spec A`}</M> is{' '}
        <C id="connected">connected</C> (<M>{String.raw`A`}</M> is a local ring!), so{' '}
        <M>{String.raw`A`}</M> is an integral domain.
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>
    </Section>
  )
}
