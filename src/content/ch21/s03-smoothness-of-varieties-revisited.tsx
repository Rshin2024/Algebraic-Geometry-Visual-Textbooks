import {
  M, MD, Section, Theorem, Corollary, Remark, Exercise, Proof,
  C, Expand, RunIn, Cite,
} from '@/ui'
import { GenericSmoothnessWidget, ConormalSequenceWidget } from './widgets'

const Tomb = () => <p className="text-right text-stone-400" aria-label="end of proof">□</p>

export default function S213() {
  return (
    <Section num="21.3" title="Smoothness of varieties revisited">
      <p>
        Suppose <M>{String.raw`k`}</M> is a field. Since §12.2.5, we have used an awkward definition
        of <M>{String.raw`k`}</M>-smoothness, and we now make our definition of{' '}
        <M>{String.raw`k`}</M>-smoothness more robust.
      </p>

      <p>
        <RunIn>21.3.1. Redefinition.</RunIn> A <M>{String.raw`k`}</M>-scheme{' '}
        <M>{String.raw`X`}</M> is <b><C id="smooth-over-a-field">k-smooth of dimension n</C></b> or{' '}
        <b>smooth of dimension <M>{String.raw`n`}</M> over <M>{String.raw`k`}</M></b> if it is
        locally of finite type, of pure <C id="dimension">dimension</C> <M>{String.raw`n`}</M>, and{' '}
        <M>{String.raw`\Omega_{X/k}`}</M> is locally free of rank <M>{String.raw`n`}</M>. The
        dimension <M>{String.raw`n`}</M> is often omitted, and one might (possibly) want to call
        something smooth if it is the (scheme-theoretic) disjoint union of things smooth of various
        dimensions.
      </p>

      <Exercise num="21.3.A">
        Verify that this definition is equivalent to the one given in Definition 12.2.6.
      </Exercise>

      <Exercise num="21.3.B" star={2} title="for those with background in complex geometry">
        Suppose <M>{String.raw`X`}</M> is a complex algebraic <C id="variety">variety</C>. Show that
        the <C id="analytification">analytification</C> <M>{String.raw`X^{an}`}</M> of{' '}
        <M>{String.raw`X`}</M> (defined in Exercise 5.3.G) is smooth (in the
        differential-geometric sense) if and only if <M>{String.raw`X`}</M> is smooth (in the
        algebro-geometric sense, over <M>{String.raw`\C`}</M>). In this case, show that complex
        dimension of the <C id="complex-manifold">complex manifold</C>{' '}
        <M>{String.raw`X^{an}`}</M> (half the real dimension) is <M>{String.raw`\dim X`}</M>. Hint:
        the Jacobian criterion applies in both settings.
      </Exercise>

      <p>
        <RunIn>21.3.2. Important observation.</RunIn> As a consequence of our better definition of
        smoothness, we see that it can be checked on any affine cover by using the Jacobian criterion
        on each affine open set in the cover, as hinted in §12.2.7.
      </p>

      <Exercise num="21.3.C" title="smoothness is insensitive to extension of base field">
        Prove the converse to Exercise 12.2.G.
      </Exercise>

      <Exercise num="21.3.D" title="important exercise">
        Suppose <M>{String.raw`k`}</M> is <C id="perfect-field">perfect</C>, and{' '}
        <M>{String.raw`X`}</M> is a finite type <M>{String.raw`k`}</M>-scheme. Show that{' '}
        <M>{String.raw`X`}</M> is smooth if and only if <M>{String.raw`X`}</M> is regular at all
        closed points. In particular, Theorem 12.2.10(a) holds. Hint: let{' '}
        <M>{String.raw`X_{\overline{k}} := X \times_k \overline{k}`}</M>. Explain why{' '}
        <M>{String.raw`X`}</M> is smooth if and only if{' '}
        <M>{String.raw`X_{\overline{k}}`}</M> is smooth if and only if{' '}
        <M>{String.raw`X_{\overline{k}}`}</M> is regular at all closed points if and only if{' '}
        <M>{String.raw`X`}</M> is regular at all closed points. See Exercise 12.2.O for the last
        step.
      </Exercise>

      <p>
        <RunIn>21.3.3. Remark: A short definition of smoothness of varieties.</RunIn>{' '}
        Exercise 21.3.D gives another pithy characterization of smoothness of varieties: a finite
        type <M>{String.raw`k`}</M>-scheme is smooth if it is{' '}
        <C id="geometrically-regular">geometrically regular</C>.
      </p>

      <p>
        <RunIn>21.3.4. Generic smoothness.</RunIn>
      </p>

      <p>
        We can now verify something you may already have intuited. In positive characteristic, this
        is a hard theorem, in that it uses a result from{' '}
        <C id="commutative-algebra">commutative algebra</C> that we have not proved.
      </p>

      <Theorem num="21.3.5" title="generic smoothness of varieties">
        If <M>{String.raw`X`}</M> is an <C id="irreducible">irreducible</C> variety over a perfect
        field <M>{String.raw`k`}</M> of dimension <M>{String.raw`n`}</M>, there is a{' '}
        <C id="dense-subset">dense</C> open subset <M>{String.raw`U`}</M> of{' '}
        <M>{String.raw`X`}</M> such that <M>{String.raw`U`}</M> is smooth of dimension{' '}
        <M>{String.raw`n`}</M>.
      </Theorem>

      <p>
        Hence, by Fact 12.8.2, <M>{String.raw`U`}</M> is regular. Theorem 25.3.1 will generalize this
        to smooth morphisms, at the expense of restricting to characteristic 0.
      </p>

      <Proof>
        <p>
          The <M>{String.raw`n = 0`}</M> case is immediate, so we assume{' '}
          <M>{String.raw`n > 0`}</M>.
        </p>
        <p>
          We will show that the rank at the generic point is <M>{String.raw`n`}</M>. Then by upper
          semicontinuity of the rank of a coherent sheaf (Exercise 13.7.J), it must be{' '}
          <M>{String.raw`n`}</M> in an open neighborhood of the generic point, and we are done.
        </p>
        <p>
          We thus have to check that if <M>{String.raw`K`}</M> is the{' '}
          <C id="fraction-field">fraction field</C> of a dimension <M>{String.raw`n`}</M>{' '}
          <C id="integral-scheme">integral</C> finite type <M>{String.raw`k`}</M>-scheme, i.e., (by
          Theorem 11.2.1) if <M>{String.raw`K/k`}</M> is a transcendence degree{' '}
          <M>{String.raw`n`}</M> extension, then <M>{String.raw`\Omega_{K/k}`}</M> is an{' '}
          <M>{String.raw`n`}</M>-dimensional vector space. But every extension of transcendence
          degree <M>{String.raw`n > 1`}</M> is separably generated (see Exercise 21.2.M(b)): we can
          find <M>{String.raw`n`}</M> algebraically independent elements of{' '}
          <M>{String.raw`K`}</M> over <M>{String.raw`k`}</M>, say{' '}
          <M>{String.raw`x_1, \ldots, x_n`}</M>, such that{' '}
          <M>{String.raw`K/k(x_1, \ldots, x_n)`}</M> is separable. (In characteristic 0, this is
          automatic from transcendence theory, see Exercise 11.2.A, as all finite extensions are
          separable. But it also holds for perfect fields in positive characteristic, see{' '}
          <Cite k="E" at="Cor. A1.7" /> or <Cite k="Mat2" at="Thm. 26.2" />.) Then{' '}
          <M>{String.raw`\Omega_{K/k}`}</M> is generated by <M>{String.raw`dx_1, \ldots, dx_n`}</M>{' '}
          (by Exercise 21.2.M(b)).
        </p>
      </Proof>

      <Expand kind="widget" title="Watch the bad locus shrink to a point">
        <p>
          Generic smoothness says the failure of smoothness is confined to a proper closed subset.
          In the family <M>{String.raw`y^2 = x^3 + ax`}</M>, every member with{' '}
          <M>{String.raw`a \ne 0`}</M> is smooth; at <M>{String.raw`a = 0`}</M> a single point goes
          bad, and the rank of <M>{String.raw`\Omega`}</M> there jumps from{' '}
          <M>{String.raw`1`}</M> to <M>{String.raw`2`}</M>. Rank can only jump upwards on closed
          sets, which is the semicontinuity the proof uses.
        </p>
        <GenericSmoothnessWidget />
      </Expand>

      <p>
        <RunIn>
          21.3.6. Left-exactness of the conormal exact sequence for embeddings of smooth varieties.
        </RunIn>{' '}
        As described in §21.2.13, we expect the conormal exact sequence to be exact on the left in
        appropriately &ldquo;smooth&rdquo; situations.
      </p>

      <Theorem num="21.3.7" title="conormal exact sequence for smooth varieties">
        <p>
          Suppose <M>{String.raw`i\colon X \into Y`}</M> is a closed embedding of smooth varieties
          over a field <M>{String.raw`k`}</M>, with conormal sheaf{' '}
          <M>{String.raw`\mathscr{N}^\vee_{X/Y}`}</M>. Then the conormal exact sequence
          (Theorem 21.2.25(b)) is exact on the left:
        </p>
        <MD>{String.raw`0 \longrightarrow \mathscr{N}^\vee_{X/Y} \xrightarrow{\ \delta\ } i^*\Omega_{Y/k} \longrightarrow \Omega_{X/k} \longrightarrow 0`}</MD>
        <p>is exact.</p>
      </Theorem>

      <p>
        By dualizing, i.e., applying <M>{String.raw`\Hom(\cdot, \sO_X)`}</M>, we obtain the{' '}
        <b>normal exact sequence</b>
      </p>

      <MD>{String.raw`0 \to T_{X/k} \to T_{Y/k}|_X \to N_{X/Y} \to 0`}</MD>

      <p>
        which is geometrically more intuitive (see Figure 21.3 and the discussion after the proof of
        Theorem 21.2.12).
      </p>

      <Expand kind="widget" title="Where the left-hand zero comes from">
        <p>
          The ranks have to add up: <M>{String.raw`\codim`}</M> plus{' '}
          <M>{String.raw`\dim X`}</M> equals <M>{String.raw`\dim Y`}</M>. That is exactly the
          numerical fact the proof exploits at the generic points — a right-exact sequence of vector
          spaces whose outer dimensions already account for the middle one must be short exact.
        </p>
        <ConormalSequenceWidget />
      </Expand>

      <Remark num="21.3.8">
        The conormal sequence is exact on the left in even more general circumstances. Essentially
        all that is required is appropriate smoothness of{' '}
        <M>{String.raw`i \circ g\colon X \to Z`}</M>, see <Cite k="Stacks" at="tag 06B7" />, and{' '}
        <Cite k="Stacks" at="tag 06BB" /> for related facts.
      </Remark>

      <Proof>
        <p>
          We use the fact that smooth <M>{String.raw`k`}</M>-varieties are regular at their closed
          points, which we have only proved for perfect fields, but which we shall later prove fully
          (see §12.2.9).
        </p>
        <p>
          Let <M>{String.raw`\sI`}</M> be the ideal sheaf of{' '}
          <M>{String.raw`i\colon X \into Y`}</M>. By Exercise 12.2.L(b),{' '}
          <M>{String.raw`i`}</M> is a regular embedding in the open neighborhood of all closed
          points, and hence everywhere. Thus by Proposition 21.2.16(b),{' '}
          <M>{String.raw`\sI/\sI^2`}</M> is locally free of rank <M>{String.raw`r`}</M>. By
          Exercise 5.5.L, the <C id="associated-point">associated points</C> of{' '}
          <M>{String.raw`\ker \delta`}</M> are a subset of the associated points of{' '}
          <M>{String.raw`\sI/\sI^2`}</M>, so to show that <M>{String.raw`\ker \delta = 0`}</M>, it
          suffices to check this at the associated points of <M>{String.raw`\sI/\sI^2`}</M>, which
          are precisely the associated points of <M>{String.raw`X`}</M> (as{' '}
          <M>{String.raw`\sI/\sI^2`}</M> is locally free).
        </p>
        <p>
          As stated above, <M>{String.raw`X`}</M> is regular at closed points, hence (by
          Theorem 12.2.13) reduced (the nonreduced locus is closed, §8.3.10, and hence if nonempty
          would necessarily contain a closed point). Thus we need only check at the generic points of
          (the <C id="irreducible-component">irreducible components</C> of){' '}
          <M>{String.raw`X`}</M> (as <M>{String.raw`X`}</M> has no{' '}
          <C id="embedded-point">embedded points</C>, Exercise 5.5.C). But this involves checking the
          left-exactness of a right-exact sequence of vector spaces, and as the dimension of the left
          (the codimension of <M>{String.raw`X`}</M> in <M>{String.raw`Y`}</M> by
          Proposition 21.2.16(b)) is precisely the difference of the other two, we are done.
        </p>
      </Proof>

      <Corollary num="21.3.9" title="Important Corollary">
        Suppose <M>{String.raw`Y`}</M> is a smooth <M>{String.raw`k`}</M>-variety, and{' '}
        <M>{String.raw`q \in Y`}</M> is a closed point whose residue field{' '}
        <M>{String.raw`\kappa(q)`}</M> is separable over <M>{String.raw`k`}</M>. (This is automatic
        if <M>{String.raw`\operatorname{char} k = 0`}</M> or if <M>{String.raw`k`}</M> is a finite
        field.) Then the conormal exact sequence for{' '}
        <M>{String.raw`q \into Y`}</M> yields an isomorphism of the Zariski cotangent space of{' '}
        <M>{String.raw`Y`}</M> at <M>{String.raw`q`}</M> with the fiber of{' '}
        <M>{String.raw`\Omega_{Y/k}`}</M> at <M>{String.raw`q`}</M>.
      </Corollary>

      <Proof>
        Apply Theorem 21.3.7 with <M>{String.raw`X = q`}</M>. Note that <M>{String.raw`q`}</M> is
        indeed a smooth <M>{String.raw`k`}</M>-variety (using separability of{' '}
        <M>{String.raw`\kappa(q)/k`}</M>!), and that <M>{String.raw`\Omega_{q/k} = 0`}</M>.
      </Proof>

      <Remark num="21.3.10">
        This result generalizes Proposition 21.2.18 to separable closed points. As described after
        the statement of Proposition 21.2.18, this has a number of consequences. For example, it
        extends the Jacobian description of the Zariski tangent space to separable closed points.
      </Remark>

      <Exercise num="21.3.E" title="cf. §12.2.16">
        Suppose <M>{String.raw`p`}</M> is a closed point of a{' '}
        <M>{String.raw`k`}</M>-variety <M>{String.raw`X`}</M>, with residue field{' '}
        <M>{String.raw`\kappa(p)`}</M> that is separable over <M>{String.raw`k`}</M>. Define{' '}
        <M>{String.raw`\pi\colon X_{\overline{k}} := X \times_k \overline{k} \to X`}</M> by base
        change from <M>{String.raw`\Spec \overline{k} \to \Spec k`}</M>. Suppose{' '}
        <M>{String.raw`q \in \pi^{-1}(p)`}</M>. Show that{' '}
        <M>{String.raw`X_{\overline{k}}`}</M> is regular at <M>{String.raw`q`}</M> if and only if{' '}
        <M>{String.raw`X`}</M> is regular at <M>{String.raw`p`}</M>.
      </Exercise>

      <p>
        <RunIn>
          21.3.11. Proving Theorem 12.8.3, that the localization of regular local rings are regular
          in the case of varieties over perfect fields.
        </RunIn>{' '}
        Theorems 21.3.5 and 21.3.7 allow us to prove Theorem 12.8.3 (an important case of
        Fact 12.8.2).
      </p>

      <p>
        <RunIn>21.3.12. Proof of Theorem 12.8.3.</RunIn> Suppose <M>{String.raw`Y`}</M> is a variety
        over a perfect field <M>{String.raw`k`}</M> that is regular at its closed points (so{' '}
        <M>{String.raw`Y`}</M> is smooth, by Exercise 21.3.D), and let{' '}
        <M>{String.raw`\eta`}</M> be a point of <M>{String.raw`Y`}</M>. We will show that{' '}
        <M>{String.raw`Y`}</M> is regular at <M>{String.raw`\eta`}</M>. Let{' '}
        <M>{String.raw`X = \overline{\eta}`}</M>. By Theorem 21.3.5, <M>{String.raw`X`}</M> contains
        a dense (=nonempty) open subset of smooth points. By shrinking <M>{String.raw`Y`}</M> by
        discarding the points of <M>{String.raw`X`}</M> outside that open subset, we may assume{' '}
        <M>{String.raw`X`}</M> is smooth.
      </p>

      <p>
        Then Theorem 21.3.7 (exactness of the conormal exact sequence for smooth varieties) implies
        that <M>{String.raw`\sI/\sI^2`}</M> is a locally free sheaf of rank{' '}
        <M>{String.raw`\codim_{X/Y} = \dim \sO_{Y,\eta}`}</M>.
      </p>

      <Exercise num="21.3.F">
        Let <M>{String.raw`\fm`}</M> be the maximal ideal of{' '}
        <M>{String.raw`\sO_{Y,\eta}`}</M>. Identify the stalk of{' '}
        <M>{String.raw`\sI/\sI^2`}</M> at the generic point <M>{String.raw`\eta`}</M> of{' '}
        <M>{String.raw`X`}</M> with <M>{String.raw`\fm/\fm^2`}</M>. Conclude the proof of
        Theorem 12.8.3.
      </Exercise>

      <Tomb />

      <Exercise num="21.3.G" title="tricky exercise: localization of regular local rings of varieties are regular, promised just after Theorem 12.8.3">
        Suppose <M>{String.raw`(A, \fm)`}</M> is a{' '}
        <C id="regular-local-ring">regular local ring</C> that is the localization of a finitely
        generated <M>{String.raw`k`}</M>-algebra, where <M>{String.raw`k`}</M> is perfect. Show that
        the localization of <M>{String.raw`A`}</M> at a prime is also a regular local ring.
      </Exercise>
    </Section>
  )
}
