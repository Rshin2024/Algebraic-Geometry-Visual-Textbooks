import {
  Section, M, MD, EqTag, C, Expand, Theorem, Corollary, Proof, Exercise, Remark, RunIn, Cite,
} from '@/ui'
import {
  IdealCriterionWidget, DualNumbersCriterionWidget, FiniteFlatDegreeWidget,
  FlatLimitLinesWidget, DynamicProjectionWidget,
} from './widgets'

export default function S24_4() {
  return (
    <Section num="24.4" title="Ideal-theoretic criteria for flatness">
      <p>
        The following theorem will allow us to classify flat modules over a number of rings. It is a
        refined version of Exercise 23.1.D, that <M>{String.raw`M`}</M> is a flat{' '}
        <M>{String.raw`A`}</M>-module if and only if <M>{String.raw`\Tor^A_1(M, N) = 0`}</M> for all{' '}
        <M>{String.raw`A`}</M>-modules <M>{String.raw`N`}</M>.
      </p>

      <Theorem num="24.4.1" title="ideal-theoretic criterion for flatness">
        <p>
          <em>
            The <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is flat if and only if{' '}
            <M>{String.raw`\Tor^A_1(M, A/I) = 0`}</M> for every <C id="ideal">ideal</C>{' '}
            <M>{String.raw`I`}</M>.
          </em>
        </p>
      </Theorem>

      <Remark num="24.4.2">
        <p>
          Before getting to the proof, we make some side remarks that may give some insight into how
          to think about flatness. Theorem 24.4.1 is profitably stated without the theory of{' '}
          <M>{String.raw`\Tor`}</M>. It is equivalent to the statement that <M>{String.raw`M`}</M> is
          flat if and only if for all ideals <M>{String.raw`I \subset A`}</M>,{' '}
          <M>{String.raw`I \otimes_A M \to M`}</M> is an injection, and you can reinterpret the proof
          in this guise. Perhaps better, <M>{String.raw`M`}</M> is flat if and only if{' '}
          <M>{String.raw`I \otimes_A M \to IM`}</M> is an isomorphism for every ideal{' '}
          <M>{String.raw`I`}</M>.
        </p>
        <p>
          Flatness is often informally described as “continuously varying fibers”, and this can be
          made more precise as follows. An <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is
          flat if and only if it restricts nicely to closed subschemes of{' '}
          <M>{String.raw`\Spec A`}</M>. More precisely, what we lose in this restriction, the
          submodule <M>{String.raw`IM`}</M> of elements which “vanish on <M>{String.raw`Z`}</M>”, is
          easy to understand: it consists of formal linear combinations of elements{' '}
          <M>{String.raw`i \otimes m`}</M>, with no surprise relations among them — i.e., the{' '}
          <C id="tensor-product">tensor product</C> <M>{String.raw`I \otimes_A M`}</M>. This is the
          content of the following exercise, in which you may use Theorem 24.4.1.
        </p>
      </Remark>

      <Exercise num="24.4.A" star={1} title="the equational criterion for flatness">
        <p>
          Show that an <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is flat if and only if for
          every relation <M>{String.raw`\sum a_i m_i = 0`}</M> with{' '}
          <M>{String.raw`a_i \in A`}</M> and <M>{String.raw`m_i \in M`}</M>, there exist{' '}
          <M>{String.raw`m'_j \in M`}</M> and <M>{String.raw`a_{ij} \in A`}</M> such that{' '}
          <M>{String.raw`\sum_j a_{ij} m'_j = m_i`}</M> for all <M>{String.raw`i`}</M> and{' '}
          <M>{String.raw`\sum_i a_i a_{ij} = 0`}</M> in <M>{String.raw`A`}</M> for all{' '}
          <M>{String.raw`j`}</M>. (Translation: whenever elements of <M>{String.raw`M`}</M> satisfy an{' '}
          <M>{String.raw`A`}</M>-linear relation, this is “because” of linear equations holding in{' '}
          <M>{String.raw`A`}</M>.)
        </p>
      </Exercise>

      <Remark num="24.4.3" title="unimportant">
        <p>
          In the statement of Theorem 24.4.1, it suffices to check only finitely generated ideals.
          This is essentially the content of the following statement, which you can prove if you
          wish: <em>Show that an <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is flat if and
          only if for all finitely generated ideals <M>{String.raw`I`}</M>, the natural map{' '}
          <M>{String.raw`I \otimes_A M \to M`}</M> is an injection.</em> Hint: if there is a
          counterexample for an ideal <M>{String.raw`J`}</M> that is not finitely generated, use it to
          find another counterexample for an ideal <M>{String.raw`I`}</M> that is finitely generated.
        </p>
      </Remark>

      <div id="n24.4.4" className="scroll-mt-24">
        <p>
          <span className="font-semibold text-stone-900">24.4.4.</span>{' '}
          <em>Proof of the ideal-theoretic criterion for flatness, Theorem 24.4.1.</em> By Exercise
          23.1.D, we need only show that <M>{String.raw`\Tor^A_1(M, A/I) = 0`}</M> for all{' '}
          <M>{String.raw`I`}</M> implies <M>{String.raw`\Tor^A_1(M, N) = 0`}</M> for all{' '}
          <M>{String.raw`A`}</M>-modules <M>{String.raw`N`}</M>, and hence that{' '}
          <M>{String.raw`M`}</M> is flat.
        </p>
        <p>
          We first prove that <M>{String.raw`\Tor^A_1(M, N) = 0`}</M> for all finitely generated
          modules <M>{String.raw`N`}</M>, by induction on the number <M>{String.raw`n`}</M> of
          generators <M>{String.raw`a_1, ..., a_n`}</M> of <M>{String.raw`N`}</M>. The base case (if{' '}
          <M>{String.raw`n = 1`}</M>, so <M>{String.raw`N \iso A/\Ann(a_1)`}</M>) is our assumption.
          If <M>{String.raw`n > 1`}</M>, then <M>{String.raw`A a_n \iso A/\Ann(a_n)`}</M> is a
          submodule of <M>{String.raw`N`}</M>, and the quotient <M>{String.raw`Q`}</M> is generated by
          the images of <M>{String.raw`a_1, ..., a_{n-1}`}</M>, so the result follows by considering
          the <M>{String.raw`\Tor_1`}</M> portion of the <M>{String.raw`\Tor`}</M> long exact sequence
          for
        </p>
        <MD>{String.raw`0 \to A/\Ann(a_n) \to N \to Q \to 0.`}</MD>
        <p>
          We deal with the case of general <M>{String.raw`N`}</M> by abstract nonsense. Notice that{' '}
          <M>{String.raw`N`}</M> is the union of its finitely generated submodules{' '}
          <M>{String.raw`\{N_{\alpha}\}`}</M>. In fancy language, this union is a{' '}
          <C id="filtered-category">filtered</C> <C id="colimit">colimit</C> — any two finitely
          generated submodules are contained in a finitely generated submodule (specifically, the
          submodule they generate). Filtered colimits of modules commute with cohomology (Exercise
          1.6.L), so <M>{String.raw`\Tor_1(M, N)`}</M> is the colimit over{' '}
          <M>{String.raw`\alpha`}</M> of <M>{String.raw`\Tor_1(M, N_{\alpha}) = 0`}</M>, and is thus{' '}
          <M>{String.raw`0`}</M>.
        </p>
        <p className="text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <p>
        We now use Theorem 24.4.1 to get explicit characterizations of flat modules over three (types
        of) rings: principal ideal domains, dual numbers, and some local rings.
      </p>

      <p>
        Recall Observation 24.2.2, that flatness implies torsion-free. The converse is true for
        principal ideal domains:
      </p>

      <Exercise num="24.4.B" title="flat = torsion-free for a PID">
        <p>
          Show that a module over a principal ideal domain is flat if and only if it is torsion-free.
        </p>
      </Exercise>

      <Expand kind="widget" title="Test the ideal-theoretic criterion, one ideal at a time">
        <p>
          Over <M>{String.raw`\Z`}</M> the criterion of Theorem 24.4.1 becomes completely explicit:
          each ideal <M>{String.raw`(n)`}</M> gives the test map <M>{String.raw`\times n`}</M> on{' '}
          <M>{String.raw`M`}</M>, and passing all of them is exactly torsion-freeness.
        </p>
        <IdealCriterionWidget />
      </Expand>

      <Exercise num="24.4.C" title="flatness over a DVR">
        <p>
          Suppose <M>{String.raw`M`}</M> is a module over a discrete valuation ring{' '}
          <M>{String.raw`A`}</M> with <C id="uniformizer">uniformizer</C> <M>{String.raw`t`}</M>.
          Show that <M>{String.raw`M`}</M> is flat if and only if <M>{String.raw`t`}</M> is not a
          zerodivisor on <M>{String.raw`M`}</M>, i.e., (using the notation defined in Exercise 24.3.A){' '}
          <M>{String.raw`(M : t) = 0`}</M>. (See Exercise 24.2.B for the case of finitely generated
          modules.) This yields a simple and very important geometric interpretation of flatness over
          a regular curve, which we discuss in §24.4.9.
        </p>
      </Exercise>

      <Exercise num="24.4.D" title="flatness over the dual numbers">
        <p>
          Show that <M>{String.raw`M`}</M> is flat over <M>{String.raw`k[t]/(t^2)`}</M> if and only if
          the “multiplication by <M>{String.raw`t`}</M>” map{' '}
          <M>{String.raw`M/tM \to tM`}</M> is an isomorphism. (This fact is important in deformation
          theory and elsewhere.) Hint: <M>{String.raw`k[t]/(t^2)`}</M> has only three ideals.
        </p>
      </Exercise>

      <Expand kind="widget" title="Flatness over the fuzzy point">
        <p>
          A module over the dual numbers is a free part plus a part that <M>{String.raw`t`}</M> kills.
          The criterion of Exercise 24.4.D counts exactly the second part, so watch the two dimensions
          separate as you add summands.
        </p>
        <DualNumbersCriterionWidget />
      </Expand>

      <Theorem num="24.4.5" title="important: flat = free = projective for finitely presented modules over local rings">
        <p>
          <em>
            Suppose <M>{String.raw`(A, \fm)`}</M> is a local ring (not necessarily Noetherian), and{' '}
            <M>{String.raw`M`}</M> is a{' '}
            <C id="finitely-presented-module">finitely presented</C> <M>{String.raw`A`}</M>-module.
            Then <M>{String.raw`M`}</M> is flat if and only if it is free if and only if it is
            projective.
          </em>
        </p>
      </Theorem>

      <Remark num="24.4.6">
        <p>
          Warning: modules over local rings can be flat without being free:{' '}
          <M>{String.raw`\Q`}</M> is a flat <M>{String.raw`\Z_{(p)}`}</M>-algebra (
          <M>{String.raw`\Z_{(p)}`}</M> is the localization of <M>{String.raw`\Z`}</M> at{' '}
          <M>{String.raw`p`}</M>, not the <C id="p-adic-integers"><M>{String.raw`p`}</M>-adics</C>),
          as all localizations are flat (§24.2.1), but it is not free (do you see why?).
        </p>
        <p>
          Also, non-Noetherian people may be pleased to know that with a little work, “finitely
          presented” can be weakened to “finitely generated”: use{' '}
          <Cite k="Mat2" at="Thm. 7.10" /> in the proof below, where finite presentation comes up.
        </p>
      </Remark>

      <Proof>
        <p>
          For any ring, free modules are projective (§23.2.1), and projective modules are flat
          (Exercise 23.2.B), so we need only show that flat modules are free for a local ring.
        </p>
        <p>
          (At this point, you should see <C id="nakayamas-lemma">Nakayama</C> coming from a mile
          away.) Now <M>{String.raw`M/\fm M`}</M> is a finite-dimensional vector space over the field{' '}
          <M>{String.raw`A/\fm`}</M>. Choose a basis of <M>{String.raw`M/\fm M`}</M>, and lift it to
          elements <M>{String.raw`m_1, \dots, m_n \in M`}</M>. Consider{' '}
          <M>{String.raw`A^{\oplus n} \to M`}</M> given by <M>{String.raw`e_i \mapsto m_i`}</M>. We
          will show this is an isomorphism. It is surjective by Nakayama’s Lemma (see Exercise
          7.2.H): the image is all of <M>{String.raw`M`}</M> modulo the{' '}
          <C id="maximal-ideal">maximal ideal</C>, hence is everything. As <M>{String.raw`M`}</M> is
          finitely presented, by Exercise 13.6.A (“finitely presented implies always finitely
          presented”), the kernel <M>{String.raw`K`}</M> is finitely generated. Tensor{' '}
          <M>{String.raw`0 \to K \to A^{\oplus n} \to M \to 0`}</M> with{' '}
          <M>{String.raw`A/\fm`}</M>. As <M>{String.raw`M`}</M> is flat, the result is still exact
          (Exercise 24.3.C):
        </p>
        <MD>{String.raw`0 \to K/\fm K \to (A/\fm)^{\oplus n} \to M/\fm M \to 0.`}</MD>
        <p>
          But <M>{String.raw`(A/\fm)^{\oplus n} \to M/\fm M`}</M> is an isomorphism by construction,
          so <M>{String.raw`K/\fm K = 0`}</M>. As <M>{String.raw`K`}</M> is finitely generated,{' '}
          <M>{String.raw`K = 0`}</M> by Nakayama’s Lemma 7.2.9.
        </p>
      </Proof>

      <p>Here is an immediate and useful corollary — really just a geometric interpretation.</p>

      <Corollary num="24.4.7" title="flat = locally free for finitely presented sheaves">
        <p>
          <em>
            A finitely presented sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M> is flat
            (over <M>{String.raw`X`}</M>) if and only if it is locally free.
          </em>
        </p>
      </Corollary>

      <Proof>
        <p>
          Local freeness of a finitely presented sheaf can be checked at the{' '}
          <C id="stalk">stalks</C>, Exercise 13.7.F.
        </p>
      </Proof>

      <Exercise num="24.4.E">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a finite flat morphism of locally
          Noetherian schemes, and <M>{String.raw`\sF`}</M> is a finite rank locally free sheaf on{' '}
          <M>{String.raw`X`}</M>.
        </p>
        <p className="ml-5">
          (a) Show that <M>{String.raw`\pi_* \sF`}</M> is a finite rank locally free sheaf on{' '}
          <M>{String.raw`Y`}</M>.
        </p>
        <p className="ml-5">
          (b) If <M>{String.raw`Y`}</M> is <C id="irreducible">irreducible</C> with generic point{' '}
          <M>{String.raw`\eta`}</M>, the degree of <M>{String.raw`\pi`}</M> above{' '}
          <M>{String.raw`\eta`}</M> is <M>{String.raw`n`}</M>, and <M>{String.raw`\sF`}</M> is
          locally free of rank <M>{String.raw`r`}</M>, show that <M>{String.raw`\pi_* \sF`}</M> is
          locally free of rank <M>{String.raw`nr`}</M>. (This may be trickier than it looks.)
        </p>
      </Exercise>

      <Remark num="24.4.8">
        <p>
          In particular, taking <M>{String.raw`\sF = \sO_X`}</M>, we see that in the locally
          Noetherian setting, finite flat morphisms have locally constant degree.
        </p>
      </Remark>

      <Exercise num="24.4.F" star={1} title="interesting variant of Theorem 24.4.5, but unimportant for us">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring (not necessarily local), and{' '}
          <M>{String.raw`M`}</M> is a finitely presented <M>{String.raw`A`}</M>-module. Show that{' '}
          <M>{String.raw`M`}</M> is flat if and only if it is projective. Hint: show that{' '}
          <M>{String.raw`M`}</M> is projective if and only if <M>{String.raw`M_{\fm}`}</M> is free for
          every maximal ideal <M>{String.raw`\fm`}</M>. The harder direction of this implication uses
          the fact that{' '}
          <M>{String.raw`\Hom_{A_{\fm}}(M_{\fm}, N_{\fm}) = \Hom_A(M, N)_{\fm}`}</M>, which follows
          from Exercise 1.6.G. (Remark: There exist finitely generated flat modules that are not
          projective. They are necessarily not finitely presented. Example without proof: let{' '}
          <M>{String.raw`A = \prod_{i=1}^{\infty} \F_2`}</M>, interpreted as functions{' '}
          <M>{String.raw`\Z_{\geq 0} \to \Z/2`}</M>, and let <M>{String.raw`M`}</M> be the module of
          functions modulo those of proper support, i.e., those vanishing at almost all points of{' '}
          <M>{String.raw`\Z_{\geq 0}`}</M>.)
        </p>
      </Exercise>

      <Exercise num="24.4.G">
        <p>
          Prove the following useful criterion for flatness: Suppose{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is a finite morphism, and <M>{String.raw`Y`}</M> is
          reduced and locally Noetherian. Then <M>{String.raw`\pi`}</M> is flat if and only if{' '}
          <M>{String.raw`\pi_* \sO_X`}</M> is locally free, if and only if the rank of{' '}
          <M>{String.raw`\pi_* \sO_X`}</M> is locally constant (
          <M>{String.raw`\dim_{\kappa(q)} (\pi_* \sO_X)_q \otimes \kappa(q)`}</M> is a locally
          constant function of <M>{String.raw`q \in Y`}</M>). Partial hint: Exercise 13.7.K.
        </p>
      </Exercise>

      <Exercise num="24.4.H">
        <p>
          Show that the <C id="normalization">normalization</C> of the node (see Figure 7.4) is not
          flat. Hint: use Exercise 24.4.G. (This exercise can be strengthened to show that nontrivial
          normalizations are never flat.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the degree of a finite morphism jump">
        <p>
          For a finite morphism to a reduced base, flatness <em>is</em> local constancy of the rank of{' '}
          <M>{String.raw`\pi_* \sO_X`}</M>. Compare an honest double cover with the normalization of
          the node, where two preimages collapse into one.
        </p>
        <FiniteFlatDegreeWidget />
      </Expand>

      <Exercise num="24.4.I">
        <p>
          In <M>{String.raw`\A^4_k = \Spec k[w, x, y, z]`}</M>, let <M>{String.raw`X`}</M> be the
          union of the <M>{String.raw`wx`}</M>-plane with the <M>{String.raw`yz`}</M>-plane:
        </p>
        <EqTag tag="24.4.8.1">{String.raw`X = \Spec k[w, x, y, z]/(wy, wz, xy, xz).`}</EqTag>
        <p>
          The projection <M>{String.raw`\A^4_k \to \A^2_k`}</M> given by{' '}
          <M>{String.raw`k[a, b] \to k[w, x, y, z]`}</M> with{' '}
          <M>{String.raw`a \mapsto w - y`}</M>, <M>{String.raw`b \mapsto x - z`}</M> restricts to a
          morphism <M>{String.raw`X \to \A^2_k`}</M>. Show that this morphism is not flat.
        </p>
      </Exercise>

      <p id="n24.4.9" className="scroll-mt-24">
        <RunIn>24.4.9. Flat families over regular curves.</RunIn>
        Exercise 24.4.C gives an elegant geometric criterion for when morphisms to regular curves are
        flat.
      </p>

      <Exercise num="24.4.J" title="criterion for flatness over a regular curve">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism from a locally Noetherian
          scheme to a regular (locally Noetherian) curve. (The local Noetherian hypothesis on{' '}
          <M>{String.raw`X`}</M> is so we can discuss its associated points.) Show that{' '}
          <M>{String.raw`\pi`}</M> is flat if and only if all associated points of{' '}
          <M>{String.raw`X`}</M> map to a generic point of <M>{String.raw`Y`}</M>. (This is a partial
          converse to Exercise 24.2.J, that flat maps always send associated points to associated
          points. As with Exercise 24.2.J, feel free to immediately generalize your argument to a
          coherent sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>.)
        </p>
      </Exercise>

      <p id="n24.4.10" className="scroll-mt-24">
        <RunIn>24.4.10.</RunIn>
        For example, a nonconstant map from an <C id="integral-scheme">integral</C> (locally
        Noetherian) scheme to a regular curve must be flat. (As another example, the deformation to the
        normal cone, discussed in the double-starred section §22.4.17 and depicted in Figure 22.3, is
        flat.) Exercise 24.4.H (and the comment after it) shows that the regular condition is
        necessary. The example of two planes meeting at a point in Exercise 24.4.I shows that the
        dimension 1 condition is necessary.
      </p>

      <p id="n24.4.11" className="scroll-mt-24">
        <RunIn>⋆24.4.11. Unimportant remark: A valuative criterion for flatness.</RunIn>
        Exercise 24.4.J shows that flatness over a regular curves is geometrically intuitive (and is
        “visualizable”). It gives a criterion for flatness in general: suppose{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is finitely presented morphism. If{' '}
        <M>{String.raw`\pi`}</M> is flat, then for every morphism <M>{String.raw`Y' \to Y`}</M> where{' '}
        <M>{String.raw`Y'`}</M> is the <M>{String.raw`\Spec`}</M> of a discrete valuation ring,{' '}
        <M>{String.raw`\pi' \colon X \times_Y Y' \to Y'`}</M> is flat, so no associated points of{' '}
        <M>{String.raw`X \times_Y Y'`}</M> map to the <C id="closed-point">closed point</C> of{' '}
        <M>{String.raw`Y'`}</M>. If <M>{String.raw`Y`}</M> is reduced and locally Noetherian, then
        this is a sufficient condition; this can reasonably be called a{' '}
        <C id="valuative-criterion"><em>valuative criterion for flatness</em></C>. (Reducedness is
        necessary: consider Exercise 24.2.G(d).) This gives an excellent way to visualize flatness,
        which you should try to put into words (perhaps after learning about flat limits below). See{' '}
        <Cite k="Gr-EGA" at="IV₃.3.11.8" /> for a proof (and an extension without Noetherian
        hypotheses).
      </p>

      <p id="n24.4.12" className="scroll-mt-24">
        <RunIn>
          24.4.12. Revisiting the degree of a projective morphism from a curve to a regular curve.
        </RunIn>
        As hinted after the statement of Proposition 17.4.5, we can now better understand why
        nonconstant projective morphisms from a curve to a regular curve have a well-defined degree,
        which can be determined by taking the preimage of any point (§17.4.4). (Example 9.3.3 was
        particularly enlightening.) This is because such maps are flat by Exercise 24.4.J, and then the
        degree is constant by Remark 24.4.8 (see also Exercise 24.4.G). Also, Exercise 24.4.G yields a
        new proof of Proposition 17.4.5.
      </p>

      <p id="n24.4.13" className="scroll-mt-24">
        <RunIn>24.4.13. Flat limits.</RunIn>
        Here is an important consequence of Exercise 24.4.J, which we can informally state as: we can
        take flat limits over one-parameter families. More precisely: suppose <M>{String.raw`A`}</M>{' '}
        is a discrete valuation ring, and let <M>{String.raw`0`}</M> be the closed point of{' '}
        <M>{String.raw`\Spec A`}</M> and <M>{String.raw`\eta`}</M> the generic point. Suppose{' '}
        <M>{String.raw`X`}</M> is a locally Noetherian scheme over <M>{String.raw`A`}</M>, and{' '}
        <M>{String.raw`Y`}</M> is a closed subscheme of <M>{String.raw`X|_{\eta}`}</M>. Let{' '}
        <M>{String.raw`Y'`}</M> be the{' '}
        <C id="scheme-theoretic-closure">scheme-theoretic closure</C> of <M>{String.raw`Y`}</M> in{' '}
        <M>{String.raw`X`}</M>. Then <M>{String.raw`Y'`}</M> is flat over <M>{String.raw`A`}</M>.
        Similarly, suppose <M>{String.raw`Z`}</M> is a one-dimensional Noetherian scheme,{' '}
        <M>{String.raw`0`}</M> is a regular point of <M>{String.raw`Z`}</M>, and{' '}
        <M>{String.raw`\pi \colon X \to Z`}</M> is a morphism from a locally Noetherian scheme to{' '}
        <M>{String.raw`Z`}</M>. If <M>{String.raw`Y`}</M> is a closed subscheme of{' '}
        <M>{String.raw`\pi^{-1}(Z - \{0\})`}</M>, and <M>{String.raw`Y'`}</M> is the
        scheme-theoretic closure of <M>{String.raw`Y`}</M> in <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`Y'`}</M> is flat over <M>{String.raw`Z`}</M>. In both cases, the closure{' '}
        <M>{String.raw`Y'|_0`}</M> is often called the <strong>flat limit</strong> of{' '}
        <M>{String.raw`Y`}</M>. (Feel free to weaken the Noetherian hypotheses on{' '}
        <M>{String.raw`X`}</M>.)
      </p>

      <Exercise num="24.4.K">
        <p>
          Suppose (with the language of the previous paragraph) that <M>{String.raw`A`}</M> is a
          discrete valuation ring, <M>{String.raw`X`}</M> is a locally Noetherian{' '}
          <M>{String.raw`A`}</M>-scheme, and <M>{String.raw`Y`}</M> is a closed subscheme of the
          generic fiber <M>{String.raw`X|_{\eta}`}</M>. Show that there is only one closed subscheme{' '}
          <M>{String.raw`Y'`}</M> of <M>{String.raw`X`}</M> such that{' '}
          <M>{String.raw`Y'|_{\eta} = Y`}</M>, and <M>{String.raw`Y'`}</M> is flat over{' '}
          <M>{String.raw`A`}</M>.
        </p>
      </Exercise>

      <Exercise num="24.4.L" title="harder exercise: an explicit flat limit">
        <p>
          Let <M>{String.raw`X = \A^3 \times \A^1 \to Z = \A^1`}</M> over a field{' '}
          <M>{String.raw`k`}</M>, where the coordinates on <M>{String.raw`\A^3`}</M> are{' '}
          <M>{String.raw`x`}</M>, <M>{String.raw`y`}</M>, and <M>{String.raw`z`}</M>, and the
          coordinates on <M>{String.raw`\A^1`}</M> are <M>{String.raw`t`}</M>. Define{' '}
          <M>{String.raw`Y`}</M> away from <M>{String.raw`t = 0`}</M> as the union of the two lines{' '}
          <M>{String.raw`y = z = 0`}</M> (the <M>{String.raw`x`}</M>-axis) and{' '}
          <M>{String.raw`x = z - t = 0`}</M> (the <M>{String.raw`y`}</M>-axis translated by{' '}
          <M>{String.raw`t`}</M>). Find the flat limit at <M>{String.raw`t = 0`}</M>. (Hints: (i) it
          is not the union of the two axes, although it includes this union. The flat limit is
          nonreduced at the node, and the “fuzz” points out of the plane they are contained in. (ii){' '}
          <M>{String.raw`(y, z)(x, z) \neq (xy, z)`}</M>. (iii) Once you have a candidate flat limit,
          be sure to check that it is the flat limit. (iv) If you get stuck, read Example 24.4.14
          below.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Bring the two lines together and look for the fuzz">
        <p>
          The point of the exercise is that the limit is bigger than what you see: an embedded point
          at the origin, whose direction of nonreducedness is transverse to the plane containing the
          two lines.
        </p>
        <FlatLimitLinesWidget />
      </Expand>

      <p>
        Consider a projective version of the previous example, where two lines in{' '}
        <M>{String.raw`\P^3`}</M> degenerate to meet. The limit consists of two lines meeting at a
        node, with some nonreduced structure at the node. Before the two lines come together, their
        space of <C id="global-sections">global sections</C> is two-dimensional. When they come
        together, it is not immediately obvious that their flat limit also has two-dimensional space
        of global sections as well. The reduced version (the union of the two lines meeting at a
        point) has a one-dimensional space of global sections, but the effect of the nonreduced
        structure on the space of global sections may not be immediately clear. However, we will see
        that “cohomology groups can only jump up in flat limits”, as a consequence (indeed the main
        moral) of the Semicontinuity Theorem 28.1.1.
      </p>

      <p id="n24.4.14" className="scroll-mt-24">
        <RunIn>
          ⋆⋆24.4.14. Example of variation of cohomology groups in flat families.
        </RunIn>
        We can use a variant of Exercise 24.4.L to see an example of a cohomology group actually
        jumping. We work over an <C id="algebraically-closed-field">algebraically closed field</C> to
        avoid distractions. Before we get down to explicit algebra, here is the general idea. Consider
        a <C id="twisted-cubic">twisted cubic</C> <M>{String.raw`C`}</M> in{' '}
        <M>{String.raw`\P^3`}</M>. A projection <M>{String.raw`\mathrm{pr}_p`}</M> from a random point{' '}
        <M>{String.raw`p \in \P^3`}</M> will take <M>{String.raw`C`}</M> to a nodal plane cubic.
        Picture this projection “dynamically”, by choosing coordinates so <M>{String.raw`p`}</M> is at{' '}
        <M>{String.raw`[1, 0, 0, 0]`}</M>, and considering the map{' '}
        <M>{String.raw`\varphi_t \colon [w, x, y, z] \mapsto [tw, x, y, z]`}</M>;{' '}
        <M>{String.raw`\varphi_1`}</M> is the identity on <M>{String.raw`\P^3`}</M>,{' '}
        <M>{String.raw`\varphi_t`}</M> is an automorphism of <M>{String.raw`\P^3`}</M> for{' '}
        <M>{String.raw`t \neq 0`}</M>, and <M>{String.raw`\varphi_0`}</M> is the projection. The limit
        of <M>{String.raw`\varphi_t(C)`}</M> as <M>{String.raw`t \to 0`}</M> will be a nodal cubic,
        with nonreduced structure at the node “analytically the same” as what we saw when two lines
        came together (Exercise 24.4.L). (The phrase “analytically the same” can be made precise once
        we define <C id="completion">completions</C> in §29.)
      </p>

      <p>
        Let’s now see this in practice. Rather than working directly with the twisted cubic, we use
        another example where we saw a similar picture. Consider the nodal (affine) plane cubic{' '}
        <M>{String.raw`y^2 = x^3 + x^2`}</M>. Its normalization (see Figure 7.4, Example (3) of
        §7.3.8, Exercise 9.7.E, ...) was obtained by adding an extra variable{' '}
        <M>{String.raw`m`}</M> corresponding to <M>{String.raw`y/x`}</M> (which can be interpreted as
        blowing up the origin, see §22.4.3). We use the variable <M>{String.raw`m`}</M> rather than{' '}
        <M>{String.raw`t`}</M> (used in §7.3.8) in order to reserve <M>{String.raw`t`}</M> for the
        parameter for the flat family.
      </p>

      <p>
        We picture the nodal cubic <M>{String.raw`C`}</M> as lying in the{' '}
        <M>{String.raw`xy`}</M>-plane in <M>{String.raw`\A^3 = \Spec k[x, y, m]`}</M>, and the
        normalization <M>{String.raw`\widetilde{C}`}</M> projecting to it, with{' '}
        <M>{String.raw`m = y/x`}</M>. What are the equations for <M>{String.raw`\widetilde{C}`}</M>?
        Clearly, they include the equations <M>{String.raw`y^2 = x^3 + x^2`}</M> and{' '}
        <M>{String.raw`y = mx`}</M>, but these are not enough — the <M>{String.raw`m`}</M>-axis (i.e.,{' '}
        <M>{String.raw`x = y = 0`}</M>) is also in{' '}
        <M>{String.raw`V(y^2 - x^3 - x^2, y - mx)`}</M>. A little thought (and the algebra we have
        seen earlier in this example) will make clear that we have a third equation{' '}
        <M>{String.raw`m^2 = (x+1)`}</M>, which along with <M>{String.raw`y = mx`}</M> implies{' '}
        <M>{String.raw`y^2 = x^2 + x^3`}</M>. Now we have enough equations:{' '}
        <M>{String.raw`k[x, y, m]/(m^2 - (x+1), y - mx)`}</M> is an integral domain, as it is clearly
        isomorphic to <M>{String.raw`k[m]`}</M>. Indeed, you should recognize this as the algebra
        appearing in Exercise 9.7.E.
      </p>

      <p>
        Next, we want to formalize our intuition of the dynamic projection to the{' '}
        <M>{String.raw`xy`}</M>-plane of <M>{String.raw`\widetilde{C} \subset \A^3`}</M>. We picture
        it as follows. Given a point <M>{String.raw`(x, y, m)`}</M> at time <M>{String.raw`1`}</M>, at
        time <M>{String.raw`t`}</M> we want it to be at <M>{String.raw`(x, y, mt)`}</M>. At time{' '}
        <M>{String.raw`t = 1`}</M>, we “start with” <M>{String.raw`\widetilde{C}`}</M>, and at time{' '}
        <M>{String.raw`t = 0`}</M> we have (set-theoretically) <M>{String.raw`C`}</M>. Thus at time{' '}
        <M>{String.raw`t \neq 0`}</M>, the curve <M>{String.raw`\widetilde{C}`}</M> is sent to the
        curve cut out by equations
      </p>
      <MD>{String.raw`k[x, y, m]/(m^2 - t^2(x + 1),\ ty - mx).`}</MD>
      <p>The family over <M>{String.raw`\Spec k[t, t^{-1}]`}</M> is thus</p>
      <MD>{String.raw`k[x, y, m, t, t^{-1}]/(m^2 - t^2(x + 1),\ ty - mx).`}</MD>
      <p>
        Notice that we have inverted <M>{String.raw`t`}</M> because we are so far dealing only with
        nonzero <M>{String.raw`t`}</M>. For <M>{String.raw`t \neq 0`}</M>, this is certainly a “nice”
        family, and so surely flat. Let’s make sure this is true.
      </p>

      <Exercise num="24.4.M">
        <p>
          Check this, as painlessly as possible! Hint: by a clever change of coordinates, show that
          the family is constant “over <M>{String.raw`\Spec k[t, t^{-1}]`}</M>”, and hence pulled back
          (in some way you must figure out) via{' '}
          <M>{String.raw`\Spec k[t, t^{-1}] \to \Spec k`}</M> from
        </p>
        <MD>{String.raw`\Spec k[X, Y, M]/(M^2 - (X + 1),\ Y - MX) \to \Spec k,`}</MD>
        <p>which is flat by Trick Question 24.2.A(a).</p>
      </Exercise>

      <p>
        We now figure out the flat limit of this family over <M>{String.raw`t = 0`}</M>, in{' '}
        <M>{String.raw`\Spec k[x, y, m, t] \to \A^1 = \Spec k[t]`}</M>. We first hope that our flat
        family is given by the equations we have already written down:
      </p>
      <MD>{String.raw`\Spec k[x, y, m, t]/(m^2 - t^2(x + 1),\ ty - mx).`}</MD>
      <p>
        But this is not flat over <M>{String.raw`\A^1 = \Spec k[t]`}</M>, as the fiber dimension jumps
        (§24.5.5): substituting <M>{String.raw`t = 0`}</M> into the equations (obtaining the fiber over{' '}
        <M>{String.raw`0 \in \A^1`}</M>), we find{' '}
        <M>{String.raw`\Spec k[x, y, m]/(m^2, mx)`}</M>. This is set-theoretically the{' '}
        <M>{String.raw`xy`}</M>-plane (<M>{String.raw`m = 0`}</M>), which of course has dimension{' '}
        <M>{String.raw`2`}</M>. Notice for later reference that this “false limit” is{' '}
        <em>scheme-theoretically the <M>{String.raw`xy`}</M>-plane, with some nonreduced structure
        along the <M>{String.raw`y`}</M>-axis</em>. (This may remind you of Figure 4.4.)
      </p>
      <p>
        So we are missing at least one equation. One clue as to what equation is missing: the equation{' '}
        <M>{String.raw`y^2 = x^3 + x^2`}</M> clearly holds for <M>{String.raw`t \neq 0`}</M>, and does
        not hold for our naive attempt at a limit scheme <M>{String.raw`m^2 = mx = 0`}</M>. So we put
        this equation back in, and have a second hope for describing the flat family over{' '}
        <M>{String.raw`\A^1`}</M>:
      </p>
      <MD>{String.raw`\Spec k[x, y, m, t]/(m^2 - t^2(x + 1),\ ty - mx,\ y^2 - x^3 - x^2) \to \Spec k[t].`}</MD>
      <p>
        Let <M>{String.raw`A = k[x, y, m, t]/(m^2 - t^2(x + 1), ty - mx, y^2 - x^3 - x^2)`}</M> for
        convenience. The morphism <M>{String.raw`\Spec A \to \A^1`}</M> is flat at{' '}
        <M>{String.raw`t = 0`}</M>. How can we show it? We could hope to show that{' '}
        <M>{String.raw`A`}</M> is an integral domain, and thus invoke Exercise 24.4.J. Instead we use
        Exercise 24.4.B, and show that <M>{String.raw`t`}</M> is not a zerodivisor on{' '}
        <M>{String.raw`A`}</M>. We do this by giving a “normal form” for elements of{' '}
        <M>{String.raw`A`}</M>.
      </p>

      <Exercise num="24.4.N">
        <p>
          Show that each element of <M>{String.raw`A`}</M> can be written uniquely as a polynomial in{' '}
          <M>{String.raw`x`}</M>, <M>{String.raw`y`}</M>, <M>{String.raw`m`}</M>, and{' '}
          <M>{String.raw`t`}</M> such that no monomial in it is divisible by{' '}
          <M>{String.raw`m^2`}</M>, <M>{String.raw`mx`}</M>, or <M>{String.raw`y^2`}</M>. Then show
          that <M>{String.raw`t`}</M> is not a zerodivisor on <M>{String.raw`A`}</M>, and conclude
          that <M>{String.raw`\Spec A \to \A^1`}</M> is indeed flat.
        </p>
      </Exercise>

      <p>Thus the flat limit when <M>{String.raw`t = 0`}</M> is given by</p>
      <MD>{String.raw`\Spec k[x, y, m]/(m^2,\ mx,\ y^2 - x^2 - x^3).`}</MD>

      <Expand kind="widget" title="Squash the m-direction and watch the limit pick up its fuzz">
        <p>
          This is the dynamic projection in action: the normalization is an honest smooth curve, and
          as <M>{String.raw`t \to 0`}</M> it is pressed into the <M>{String.raw`xy`}</M>-plane. The
          flat limit is <em>not</em> the nodal cubic, but the nodal cubic with a length-one embedded
          point at the node.
        </p>
        <DynamicProjectionWidget />
      </Expand>

      <Exercise num="24.4.O">
        <p>
          Show that the flat limit is nonreduced, and the “nonreducedness has length 1 and supported
          at the origin”. More precisely, if <M>{String.raw`X = \Spec A/(t)`}</M>, show that{' '}
          <M>{String.raw`\sI_{X^{\mathrm{red}}}`}</M> is a{' '}
          <C id="skyscraper-sheaf">skyscraper sheaf</C>, with value <M>{String.raw`k`}</M>, supported
          at the origin. Sketch this flat limit <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <p id="n24.4.15" className="scroll-mt-24">
        <RunIn>24.4.15.</RunIn>
        Note that we have a nonzero global function on <M>{String.raw`X`}</M>, given by{' '}
        <M>{String.raw`m`}</M>, which is supported at the origin (i.e., <M>{String.raw`0`}</M> away
        from the origin).
      </p>

      <p>
        We now use this example to get a projective example with interesting behavior. We take the
        projective completion of this example, to get a family of cubic curves in{' '}
        <M>{String.raw`\P^3`}</M> degenerating to a nodal cubic <M>{String.raw`C`}</M> with a
        nonreduced point.
      </p>

      <Exercise num="24.4.P">
        <p>
          Do this: describe this family (in <M>{String.raw`\P^3 \times \A^1`}</M>) precisely.
        </p>
      </Exercise>

      <p>Take the long exact sequence corresponding to</p>
      <MD>{String.raw`0 \to \sI_{C^{\mathrm{red}}} \to \sO_C \to \sO_{C^{\mathrm{red}}} \to 0,`}</MD>
      <p>to get</p>
      <MD>{String.raw`\begin{array}{l}
0 \to H^0(C, \sI_{C^{\mathrm{red}}}) \xrightarrow{\ \alpha\ } H^0(C, \sO_C) \to H^0(C, \sO_{C^{\mathrm{red}}}) \\[4pt]
\qquad \to H^1(C, \sI_{C^{\mathrm{red}}}) \to H^1(C, \sO_C) \to H^1(C, \sO_{C^{\mathrm{red}}}) \to H^2(C, \sI_{C^{\mathrm{red}}})
\end{array}`}</MD>
      <p>
        We have{' '}
        <M>{String.raw`H^1(C, \sI_{C^{\mathrm{red}}}) = H^2(C, \sI_{C^{\mathrm{red}}}) = 0`}</M> as{' '}
        <M>{String.raw`\sI_{C^{\mathrm{red}}}`}</M> is supported in dimension{' '}
        <M>{String.raw`0`}</M> (by dimensional cohomology vanishing, Theorem 18.2.6). Also,{' '}
        <M>{String.raw`H^i(C^{\mathrm{red}}, \sO_{C^{\mathrm{red}}}) = H^i(C, \sO_{C^{\mathrm{red}}})`}</M>{' '}
        (property (v) of cohomology, see §18.1). The (reduced) nodal cubic{' '}
        <M>{String.raw`C^{\mathrm{red}}`}</M> has <M>{String.raw`h^0(\sO) = 1`}</M> (§10.3.7) and{' '}
        <M>{String.raw`h^1(\sO) = 1`}</M> (cubic plane curves have{' '}
        <C id="genus">genus</C> 1, (18.6.6.1)). Also,{' '}
        <M>{String.raw`h^0(C, \sI_{C^{\mathrm{red}}}) = 1`}</M> as observed above. Finally,{' '}
        <M>{String.raw`\alpha`}</M> is not <M>{String.raw`0`}</M>, as there exists a nonzero function
        on <M>{String.raw`C`}</M> vanishing on <M>{String.raw`C^{\mathrm{red}}`}</M> (§24.4.15 —
        convince yourself that this function extends from the affine patch{' '}
        <M>{String.raw`\Spec A`}</M> to the projective completion).
      </p>

      <p>
        Using the long exact sequence, we conclude <M>{String.raw`h^0(C, \sO_C) = 2`}</M> and{' '}
        <M>{String.raw`h^1(C, \sO_C) = 1`}</M>. Thus in this example we see that{' '}
        <M>{String.raw`(h^0(\sO), h^1(\sO)) = (1, 0)`}</M> for the general member of the family
        (twisted cubics are isomorphic to <M>{String.raw`\P^1`}</M>), and the special member (the flat
        limit) has <M>{String.raw`(h^0(\sO), h^1(\sO)) = (2, 1)`}</M>. Notice that both cohomology
        groups have jumped, yet the Euler characteristic has remained the same. The first behavior, as
        stated after Exercise 24.4.L, is an example of the Semicontinuity Theorem 28.1.1. The second,
        constancy of Euler characteristics in flat families, is what we turn to next. (It is no
        coincidence that the example had a singular limit, see §28.1.3.)
      </p>
    </Section>
  )
}
