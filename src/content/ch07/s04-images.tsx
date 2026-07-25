import {
  M, MD, EqTag, Section, Theorem, Lemma, Exercise, Fig, C, Expand, RunIn, Cite, Diagram,
} from '@/ui'
import {
  ChevalleyImageWidget, ConstructibleWidget, GenericFreenessWidget, EliminationWidget,
} from './widgets'

export default function S74() {
  return (
    <Section num="7.4" title="Images of morphisms: Chevalley’s Theorem and elimination theory">
      <p>
        In this section, we will answer a question that you may have wondered about long before
        hearing the phrase “algebraic geometry”. If you have a number of polynomial equations in a
        number of variables with indeterminate coefficients, you would reasonably ask what
        conditions there are on the coefficients for a (common) solution to exist. Given the
        algebraic nature of the problem, you might hope that the answer should be purely algebraic
        in nature — it shouldn’t be “random”, or involve bizarre functions like exponentials or
        cosines. You should expect the answer to be given by “algebraic conditions”. This is indeed
        the case, and it can be profitably interpreted as a question about images of maps of
        varieties or schemes, in which guise it is answered by Chevalley’s Theorem 7.4.2 (see 7.4.5
        for a more precise proof). Chevalley’s Theorem will give an immediate proof of the{' '}
        <C id="nullstellensatz">Nullstellensatz</C> 3.2.5 (§7.4.3).
      </p>

      <p>
        In special cases, the image is nicer still. For example, we have seen that finite morphisms
        are closed (the image of closed subsets under finite morphisms are closed, Exercise 7.3.M).
        We will prove a classical result, the Fundamental Theorem of Elimination Theory 7.4.7, which
        essentially generalizes this (as explained in §8.2.5) to maps from projective space. We will
        use it repeatedly. In a different direction, in the distant future we will see that in
        certain good circumstances (“<C id="flat-morphism">flat</C>” plus a bit more, see
        Exercise 24.5.G), morphisms are open (the image of open subsets is open); one example (which
        you can try to show directly) is <M>{String.raw`\A^n_B \to \Spec B`}</M>.
      </p>

      <p>
        <RunIn>7.4.1. Chevalley’s Theorem.</RunIn>
      </p>
      <p>
        If <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of schemes, the notion of the image
        of <M>{String.raw`\pi`}</M> as <em>sets</em> is clear: we just take the points in{' '}
        <M>{String.raw`Y`}</M> that are the image of points in <M>{String.raw`X`}</M>. We know that
        the image can be open (open embeddings), and we have seen examples where it is closed, and
        more generally, locally closed. But it can be weirder still: consider the morphism{' '}
        <M>{String.raw`\A^2_k \to \A^2_k`}</M> given by{' '}
        <M>{String.raw`(x, y) \mapsto (x, xy)`}</M>. The image is the plane, with the{' '}
        <M>{String.raw`y`}</M>-axis removed, but the origin put back in (see Figure 7.6). This isn’t
        so horrible. We make a definition to capture this phenomenon. A{' '}
        <strong><C id="constructible-set">constructible subset</C></strong> of a Noetherian
        topological space is a subset which belongs to the smallest family of subsets such that
        (i) every open set is in the family, (ii) a finite intersection of family members is in the
        family, and (iii) the complement of a family member is also in the family. For example the
        image of <M>{String.raw`(x, y) \mapsto (x, xy)`}</M> is constructible.
      </p>

      <Fig id="7.6" />
      <Expand kind="widget" title="Sweep the source plane and watch the image assemble">
        <p>
          Figure 7.6 is worth doing with your own hands: every vertical line in the source goes to a
          vertical line in the target, except the one line over <M>{String.raw`x = 0`}</M>, which is
          crushed to the origin. That single collapsed line is why the origin is back in the image
          while the rest of the <M>{String.raw`v`}</M>-axis is not.
        </p>
        <ChevalleyImageWidget />
      </Expand>

      <Exercise num="7.4.A" title="constructible subsets are finite disjoint unions of locally closed subsets">
        <p>
          Recall that a subset of a topological space <M>{String.raw`X`}</M> is{' '}
          <em><C id="locally-closed">locally closed</C></em> if it is the intersection of an open
          subset and a closed subset. (Equivalently, it is an open subset of a closed subset, or a
          closed subset of an open subset. We will later have trouble extending this to open and
          closed and locally closed subschemes, see Exercise 8.1.M.) Show that a subset of a
          Noetherian topological space <M>{String.raw`X`}</M> is constructible if and only if it is
          the finite disjoint union of locally closed subsets. As a consequence, if{' '}
          <M>{String.raw`X \to Y`}</M> is a continuous map of Noetherian topological spaces, then
          the preimage of a constructible set is a constructible set. (Important remark: the only
          reason for the hypothesis of the topological space in question being Noetherian is because
          this is the only setting in which we have defined constructible sets. An extension of the
          notion of constructibility to more general topological spaces is mentioned in
          Exercise 9.3.I.)
        </p>
      </Exercise>

      <Exercise num="7.4.B" title="used in Proof 7.4.3 of the Nullstellensatz 3.2.5">
        <p>
          Show that the generic point of <M>{String.raw`\A^1_k`}</M> does not form a constructible
          subset of <M>{String.raw`\A^1_k`}</M> (where <M>{String.raw`k`}</M> is a field).
        </p>
      </Exercise>

      <Expand kind="widget" title="Build subsets of the affine line and test them">
        <p>
          On a curve there is very little room: the closed sets are the finite sets of closed
          points, so the constructible sets are exactly the finite sets and the cofinite sets that
          contain the generic point. Everything else — including{' '}
          <M>{String.raw`\{\eta\}`}</M> by itself — fails.
        </p>
        <ConstructibleWidget />
      </Expand>

      <Exercise num="7.4.C" title="used in Exercise 24.5.G">
        <p>
          (a) Show that a constructible subset of a Noetherian scheme is closed if and only if it is
          “stable under specialization”. More precisely, if <M>{String.raw`Z`}</M> is a constructible
          subset of a Noetherian scheme <M>{String.raw`X`}</M>, then <M>{String.raw`Z`}</M> is
          closed if and only if for every pair of points <M>{String.raw`y_1`}</M> and{' '}
          <M>{String.raw`y_2`}</M> with <M>{String.raw`y_1 \in \overline{y_2}`}</M>, if{' '}
          <M>{String.raw`y_2 \in Z`}</M>, then <M>{String.raw`y_1 \in Z`}</M>. Hint for the “if”
          implication: show that <M>{String.raw`Z`}</M> can be written as{' '}
          <M>{String.raw`\coprod_{i=1}^n U_i \cap Z_i`}</M> where{' '}
          <M>{String.raw`U_i \subset X`}</M> is open and <M>{String.raw`Z_i \subset X`}</M> is
          closed. Show that <M>{String.raw`Z`}</M> can be written as{' '}
          <M>{String.raw`\coprod_{i=1}^n U_i \cap Z_i`}</M> (with possibly different{' '}
          <M>{String.raw`n`}</M>, <M>{String.raw`U_i`}</M>, <M>{String.raw`Z_i`}</M>) where each{' '}
          <M>{String.raw`Z_i`}</M> is irreducible and meets <M>{String.raw`U_i`}</M>. Now use
          “stability under specialization” and the generic point of <M>{String.raw`Z_i`}</M> to show
          that <M>{String.raw`Z_i \subset Z`}</M> for all <M>{String.raw`i`}</M>, so{' '}
          <M>{String.raw`Z = \cup Z_i`}</M>.
        </p>
        <p>
          (b) Show that a constructible subset of a Noetherian scheme is open if and only if it is
          “stable under generization”. (Hint: this follows in one line from (a).)
        </p>
      </Exercise>

      <p>
        The image of a morphism of schemes can be stranger than a constructible set. Indeed if{' '}
        <M>{String.raw`S`}</M> is <em>any</em> subset of a scheme <M>{String.raw`Y`}</M>, it can be
        the image of a morphism: let <M>{String.raw`X`}</M> be the disjoint union of spectra of the
        residue fields of all the points of <M>{String.raw`S`}</M>, and let{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> be the natural map. This is quite pathological, but
        in any reasonable situation, the image is essentially no worse than arose in the previous
        example of <M>{String.raw`(x, y) \mapsto (x, xy)`}</M>. This is made precise by Chevalley’s
        Theorem.
      </p>

      <Theorem num="7.4.2" title="Chevalley’s Theorem">
        <p>
          If <M>{String.raw`\pi\colon X \to Y`}</M> is a finite type morphism of Noetherian schemes,
          the image of any constructible set is constructible. In particular, the image of{' '}
          <M>{String.raw`\pi`}</M> is constructible.
        </p>
      </Theorem>

      <p>
        (For the minority who might care: see §9.3.7 for an extension to locally finitely presented
        morphisms.) We discuss the proof after giving some important consequences that may seem
        surprising, in that they are algebraic corollaries of a seemingly quite geometric and
        topological theorem. The first is a proof of the Nullstellensatz.
      </p>

      <p>
        <RunIn>7.4.3.</RunIn>
        <em>Proof of the Nullstellensatz 3.2.5.</em> We wish to show that if{' '}
        <M>{String.raw`K`}</M> is a field extension of <M>{String.raw`k`}</M> that is finitely
        generated as a <M>{String.raw`k`}</M>-algebra, say by{' '}
        <M>{String.raw`x_1, \ldots, x_n`}</M>, then it is a finite extension of fields. It suffices
        to show that each <M>{String.raw`x_i`}</M> is algebraic over <M>{String.raw`k`}</M>. But if{' '}
        <M>{String.raw`x_i`}</M> is not algebraic over <M>{String.raw`k`}</M>, then we have an
        inclusion of rings <M>{String.raw`k[x_i] \to K`}</M>, corresponding to a{' '}
        <C id="dominant-morphism">dominant</C> morphism{' '}
        <M>{String.raw`\pi\colon \Spec K \to \A^1_k`}</M> of finite type{' '}
        <M>{String.raw`k`}</M>-schemes. Of course <M>{String.raw`\Spec K`}</M> is a single point, so
        the image of <M>{String.raw`\pi`}</M> is one point. By Chevalley’s Theorem 7.4.2 and
        Exercise 7.4.B, the image of <M>{String.raw`\pi`}</M> is not the generic point of{' '}
        <M>{String.raw`\A^1_k`}</M>, so <M>{String.raw`\im(\pi)`}</M> is a closed point of{' '}
        <M>{String.raw`\A^1_k`}</M>, and thus <M>{String.raw`\pi`}</M> is not dominant.
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>A similar idea can be used in the following exercise.</p>

      <Exercise num="7.4.D" title="quasifinite morphisms to a field are finite">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to \Spec k`}</M> is a quasifinite morphism. Show that{' '}
          <M>{String.raw`\pi`}</M> is finite. (Hint: deal first with the affine case,{' '}
          <M>{String.raw`X = \Spec A`}</M>, where <M>{String.raw`A`}</M> is finitely generated over{' '}
          <M>{String.raw`k`}</M>. Suppose <M>{String.raw`A`}</M> contains an element{' '}
          <M>{String.raw`x`}</M> that is not algebraic over <M>{String.raw`k`}</M>, i.e., we have an
          inclusion <M>{String.raw`k[x] \into A`}</M>. Exercise 7.3.H may help.)
        </p>
      </Exercise>

      <Exercise num="7.4.E" title="“for maps of varieties, surjectivity can be checked on closed points”">
        <p>
          Assume Chevalley’s Theorem 7.4.2. Show that a morphism of affine{' '}
          <M>{String.raw`k`}</M>-<C id="variety">varieties</C>{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is surjective if and only if it is surjective on
          closed points (i.e., if every closed point of <M>{String.raw`Y`}</M> is the image of a
          closed point of <M>{String.raw`X`}</M>). (Once we define varieties in general, in
          Definition 10.1.7, you will see that your argument works without change with the adjective
          “affine” removed.)
        </p>
      </Exercise>

      <p>
        In order to prove Chevalley’s Theorem 7.4.2 (in Exercise 7.4.O), we introduce a useful idea
        of Grothendieck’s. For the purposes of this discussion only, we say{' '}
        <em>
          a <M>{String.raw`B`}</M>-algebra <M>{String.raw`A`}</M> satisfies{' '}
          <M>{String.raw`(\dagger)`}</M> if for each finitely generated{' '}
          <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>, there exists a nonzero{' '}
          <M>{String.raw`f \in B`}</M> such that <M>{String.raw`M_f`}</M> is a{' '}
          <C id="free-module">free</C> <M>{String.raw`B_f`}</M>-module.
        </em>
      </p>

      <Lemma num="7.4.4" title="Grothendieck’s Generic Freeness Lemma">
        <p>
          Suppose <M>{String.raw`B`}</M> is a Noetherian integral domain. Then every finitely
          generated <M>{String.raw`B`}</M>-algebra satisfies <M>{String.raw`(\dagger)`}</M>.
        </p>
      </Lemma>

      <p>
        <em>Proof.</em> We prove the Generic Freeness Lemma 7.4.4 in a series of exercises. We
        assume that <M>{String.raw`B`}</M> is a Noetherian integral domain until Lemma 7.4.4 is
        proved, at the end of Exercise 7.4.K.
      </p>

      <Exercise num="7.4.F">
        <p>
          Show that <M>{String.raw`B`}</M> itself satisfies <M>{String.raw`(\dagger)`}</M>.
        </p>
      </Exercise>

      <Exercise num="7.4.G">
        <p>
          Reduce the proof of Lemma 7.4.4 to the following statement: if <M>{String.raw`A`}</M> is a
          finitely-generated <M>{String.raw`B`}</M>-algebra satisfying{' '}
          <M>{String.raw`(\dagger)`}</M>, then <M>{String.raw`A[T]`}</M> does too. (Hint: induct on
          the number of generators of <M>{String.raw`A`}</M> as a <M>{String.raw`B`}</M>-algebra.)
        </p>
      </Exercise>

      <p>
        We now prove this statement. Suppose <M>{String.raw`A`}</M> satisfies{' '}
        <M>{String.raw`(\dagger)`}</M>, and let <M>{String.raw`M`}</M> be a finitely generated{' '}
        <M>{String.raw`A[T]`}</M>-module, generated by the finite set <M>{String.raw`S`}</M>. Let{' '}
        <M>{String.raw`M_0 = 0`}</M>, and let <M>{String.raw`M_1`}</M> be the sub-
        <M>{String.raw`A`}</M>-module of <M>{String.raw`M`}</M> generated by{' '}
        <M>{String.raw`S`}</M>. For <M>{String.raw`n > 0`}</M>, inductively define
      </p>
      <MD>{String.raw`M_{n+1} = M_n + TM_n,`}</MD>
      <p>
        a sub-<M>{String.raw`A`}</M>-module of <M>{String.raw`M`}</M>. Note that{' '}
        <M>{String.raw`M`}</M> is the increasing union of the <M>{String.raw`A`}</M>-modules{' '}
        <M>{String.raw`M_n`}</M>.
      </p>

      <Exercise num="7.4.H">
        <p>Show that multiplication by <M>{String.raw`T`}</M> induces a surjection</p>
        <MD>{String.raw`\psi_n \colon M_n/M_{n-1} \to M_{n+1}/M_n.`}</MD>
      </Exercise>

      <Exercise num="7.4.I">
        <p>
          Show that for <M>{String.raw`n \gg 0`}</M>, <M>{String.raw`\psi_n`}</M> is an isomorphism.
          Hint: use the <C id="ascending-chain-condition">ascending chain condition</C> on{' '}
          <M>{String.raw`M_1`}</M>.
        </p>
      </Exercise>

      <Exercise num="7.4.J">
        <p>
          Show that there is a nonzero <M>{String.raw`f \in B`}</M> such that{' '}
          <M>{String.raw`(M_{i+1}/M_i)_f`}</M> is free as a <M>{String.raw`B_f`}</M>-module, for all{' '}
          <M>{String.raw`i`}</M>. Hint: as <M>{String.raw`i`}</M> varies,{' '}
          <M>{String.raw`M_{i+1}/M_i`}</M> passes through only finitely many isomorphism classes.
        </p>
      </Exercise>

      <p>The following result concludes the proof of the Generic Freeness Lemma 7.4.4.</p>

      <Exercise num="7.4.K" title="not requiring Noetherian hypotheses">
        <p>
          Suppose <M>{String.raw`M`}</M> is a <M>{String.raw`B`}</M>-module that is an increasing
          union of submodules <M>{String.raw`M_i`}</M>, with <M>{String.raw`M_0 = 0`}</M>, and that
          every <M>{String.raw`M_{i+1}/M_i`}</M> is free. Show that <M>{String.raw`M`}</M> is free.
          Hint: first construct compatible isomorphisms{' '}
          <M>{String.raw`\phi_n \colon \oplus_{i=0}^{n-1} M_{i+1}/M_i \to M_n`}</M> by induction on{' '}
          <M>{String.raw`n`}</M>. Then show that the <C id="colimit">colimit</C>{' '}
          <M>{String.raw`\phi := \varinjlim \phi_n \colon \oplus_{i=0}^{\infty} M_{i+1}/M_i \to M`}</M>{' '}
          is an isomorphism. Side Remark: More generally, your argument will show that if the{' '}
          <M>{String.raw`M_{i+1}/M_i`}</M> are all{' '}
          <C id="projective-module">projective modules</C> (to be defined in §23.2.1), then{' '}
          <M>{String.raw`M`}</M> is (non-naturally) isomorphic to their direct sum.
        </p>
      </Exercise>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Invert one element and the module goes free">
        <p>
          Generic freeness says that a finitely generated module is free once you throw away a
          proper closed subset of the base. Over <M>{String.raw`B = \Z`}</M> you can watch it
          happen: inverting a single <M>{String.raw`f`}</M> kills exactly the torsion supported at
          the primes dividing <M>{String.raw`f`}</M>. The rank that is left is the dichotomy that
          drives Exercise 7.4.L.
        </p>
        <GenericFreenessWidget />
      </Expand>

      <p>We now set up the proof of Chevalley’s Theorem 7.4.2.</p>

      <Exercise num="7.4.L">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a finite type morphism of Noetherian
          schemes, and <M>{String.raw`Y`}</M> is irreducible. Show that there is a dense open subset{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`Y`}</M> such that the image of{' '}
          <M>{String.raw`\pi`}</M> either contains <M>{String.raw`U`}</M> or else does not meet{' '}
          <M>{String.raw`U`}</M>. (Hint: suppose{' '}
          <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M> is such a morphism. Then by the Generic
          Freeness Lemma 7.4.4, there is a nonzero <M>{String.raw`f \in B`}</M> such that{' '}
          <M>{String.raw`A_f`}</M> is a free <M>{String.raw`B_f`}</M>-module. It must have zero rank
          or positive rank. In the first case, show that the image of <M>{String.raw`\pi`}</M> does
          not meet <M>{String.raw`D(f) \subset \Spec B`}</M>. In the second case, show that the
          image of <M>{String.raw`\pi`}</M> contains <M>{String.raw`D(f)`}</M>.)
        </p>
      </Exercise>

      <p>
        There are more direct ways of showing the content of the above hint. For example, another
        proof in the case of varieties will turn up in the proof of Theorem 11.4.1. We only use the
        Generic Freeness Lemma because we will use it again in the future (§24.5.9).
      </p>

      <Exercise num="7.4.M">
        <p>
          Show that to prove Chevalley’s Theorem, it suffices to prove that if{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is a finite type morphism of Noetherian schemes,
          the image of <M>{String.raw`\pi`}</M> is constructible.
        </p>
      </Exercise>

      <Exercise num="7.4.N">
        <p>
          Reduce further to the case where <M>{String.raw`Y`}</M> is affine, say{' '}
          <M>{String.raw`Y = \Spec B`}</M>. Reduce further to the case where{' '}
          <M>{String.raw`X`}</M> is affine.
        </p>
      </Exercise>

      <p>
        We now give the rest of the proof by waving our hands, and leave it to you to make it
        precise. The idea is to use <C id="noetherian-induction">Noetherian induction</C>, and to
        reduce the problem to Exercise 7.4.L.
      </p>
      <p>
        We can deal with each of the components of <M>{String.raw`Y`}</M> separately, so we may
        assume that <M>{String.raw`Y`}</M> is irreducible. We can then take <M>{String.raw`B`}</M>{' '}
        to be an integral domain. By Exercise 7.4.L, there is a dense open subset{' '}
        <M>{String.raw`U`}</M> of <M>{String.raw`Y`}</M> where either the image of{' '}
        <M>{String.raw`\pi`}</M> includes it, or is disjoint from it. If{' '}
        <M>{String.raw`U = Y`}</M>, we are done. Otherwise, it suffices to deal with the complement
        of <M>{String.raw`U`}</M>. Renaming this complement <M>{String.raw`Y`}</M>, we return to the
        start of the paragraph.
      </p>

      <Exercise num="7.4.O">
        <p>
          Complete the proof of Chevalley’s Theorem 7.4.2, by making the above argument precise.
        </p>
      </Exercise>

      <p>
        <RunIn>7.4.5. ⋆Elimination of quantifiers.</RunIn> A basic sort of question that arises in
        any number of contexts is when a system of equations has a solution. Suppose for example you
        have some polynomials in variables <M>{String.raw`x_1, \ldots, x_n`}</M> over an{' '}
        <C id="algebraically-closed-field">algebraically closed field</C>{' '}
        <M>{String.raw`\overline{k}`}</M>, some of which you set to be zero, and some of which you
        set to be nonzero. (This question is of fundamental interest even before you know any scheme
        theory!) Then there is an algebraic condition on the coefficients which will tell you if
        there is a solution. Define the{' '}
        <strong><C id="zariski-topology">Zariski topology</C> on{' '}
        <M>{String.raw`\overline{k}^n`}</M></strong> in the obvious way: closed subsets are cut out
        by equations. (A mild generalization of this appears in Exercise 11.2.I.)
      </p>

      <Exercise num="7.4.P" title="elimination of quantifiers, over an algebraically closed field">
        <p>
          Fix an algebraically closed field <M>{String.raw`\overline{k}`}</M>. Suppose
        </p>
        <MD>{String.raw`f_1, \ldots, f_p, g_1, \ldots, g_q \in \overline{k}[W_1, \ldots, W_m, X_1, \ldots X_n]`}</MD>
        <p>
          are given. Show that there is a (Zariski-)constructible subset <M>{String.raw`Y`}</M> of{' '}
          <M>{String.raw`\overline{k}^m`}</M> such that
        </p>
        <EqTag tag="7.4.5.1">{String.raw`f_1(w_1, \ldots, w_m, X_1, \ldots, X_n) = \cdots = f_p(w_1, \ldots, w_m, X_1, \ldots, X_n) = 0`}</EqTag>
        <p>and</p>
        <EqTag tag="7.4.5.2">{String.raw`g_1(w_1, \ldots, w_m, X_1, \ldots, X_n) \neq 0 \quad \cdots \quad g_q(w_1, \ldots, w_m, X_1, \ldots, X_n) \neq 0`}</EqTag>
        <p>
          has a solution{' '}
          <M>{String.raw`(X_1, \ldots, X_n) = (x_1, \ldots, x_n) \in \overline{k}^n`}</M> if and
          only if <M>{String.raw`(w_1, \ldots, w_m) \in Y`}</M>. Hints: if <M>{String.raw`Z`}</M> is
          a finite type scheme over <M>{String.raw`\overline{k}`}</M>, and the closed points are
          denoted <M>{String.raw`Z^{\mathrm{cl}}`}</M> (“cl” is for either “closed” or “classical”),
          then under the inclusion of topological spaces{' '}
          <M>{String.raw`Z^{\mathrm{cl}} \into Z`}</M>, the Zariski topology on{' '}
          <M>{String.raw`Z`}</M> induces the Zariski topology on{' '}
          <M>{String.raw`Z^{\mathrm{cl}}`}</M>. Note that we can identify{' '}
          <M>{String.raw`(\A^p_{\overline{k}})^{\mathrm{cl}}`}</M> with{' '}
          <M>{String.raw`\overline{k}^p`}</M> by the Nullstellensatz (Exercise 5.3.F). If{' '}
          <M>{String.raw`X`}</M> is the locally closed subset of{' '}
          <M>{String.raw`\A^{m+n}`}</M> cut out by the equalities and inequalities (7.4.5.1) and
          (7.4.5.2), we have the diagram
        </p>
        <Diagram
          nodes={[
            { id: 'Xcl', at: [0, 0], label: 'Xᶜˡ' },
            { id: 'X', at: [1, 0], label: 'X' },
            { id: 'Amn', at: [2, 0], label: '𝔸ᵐ⁺ⁿ' },
            { id: 'km', at: [0, 1], label: 'k̄ᵐ' },
            { id: 'Am', at: [1, 1], label: '𝔸ᵐ' },
          ]}
          arrows={[
            { from: 'Xcl', to: 'X' },
            { from: 'X', to: 'Amn', label: 'loc. cl.' },
            { from: 'Xcl', to: 'km', label: 'πᶜˡ' },
            { from: 'X', to: 'Am', label: 'π' },
            { from: 'km', to: 'Am' },
            { from: 'Amn', to: 'Am' },
          ]}
          cell={[120, 78]}
        />
        <p>
          where <M>{String.raw`Y = \im \pi^{\mathrm{cl}}`}</M>. By Chevalley’s Theorem 7.4.2,{' '}
          <M>{String.raw`\im \pi`}</M> is constructible, and hence so is{' '}
          <M>{String.raw`(\im \pi) \cap \overline{k}^m`}</M>. It remains to show that{' '}
          <M>{String.raw`(\im \pi) \cap \overline{k}^m = Y \ (= \im \pi^{\mathrm{cl}})`}</M>. You
          might use the Nullstellensatz.
        </p>
      </Exercise>

      <p>
        This is called “elimination of quantifiers” because it gets rid of the quantifier “there
        exists a solution”. The analogous statement for real numbers, where inequalities are also
        allowed, is a special case of Tarski’s celebrated theorem of elimination of quantifiers for
        real closed fields (see, for example, <Cite k="Ta" />).
      </p>

      <p>
        <RunIn>7.4.6. The Fundamental Theorem of Elimination Theory.</RunIn>
      </p>
      <p>
        In the case of projective space (and later, projective morphisms), one can do better than
        Chevalley (at least in describing images of closed subsets).
      </p>

      <Theorem num="7.4.7" title="Fundamental Theorem of Elimination Theory">
        <p>
          The morphism <M>{String.raw`\pi\colon \P^n_A \to \Spec A`}</M> is{' '}
          <strong>closed</strong> (sends closed sets to closed sets).
        </p>
      </Theorem>

      <p>Note that <em>no</em> Noetherian hypotheses are needed.</p>

      <p>
        A great deal of classical algebra and geometry is contained in this theorem as special cases.
        Here are some examples.
      </p>
      <p>
        First, let <M>{String.raw`A = k[a, b, c, \ldots, i]`}</M>, and consider the closed subset of{' '}
        <M>{String.raw`\P^2_A`}</M> (taken with coordinates{' '}
        <M>{String.raw`x, y, z`}</M>) corresponding to <M>{String.raw`ax + by + cz = 0`}</M>,{' '}
        <M>{String.raw`dx + ey + fz = 0`}</M>, <M>{String.raw`gx + hy + iz = 0`}</M>. Then we are
        looking for the locus in <M>{String.raw`\Spec A`}</M> where these equations have a
        nontrivial solution. This indeed corresponds to a Zariski-closed set — where
      </p>
      <MD>{String.raw`\det \begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} = 0.`}</MD>
      <p>Thus the idea of the determinant is embedded in elimination theory.</p>
      <p>
        As a second example, let{' '}
        <M>{String.raw`A = k[a_0, a_1, \ldots, a_m, b_0, b_1, \ldots, b_n]`}</M>. Now consider the
        closed subset of <M>{String.raw`\P^1_A`}</M> (taken with coordinates{' '}
        <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>) corresponding to{' '}
        <M>{String.raw`a_0 x^m + a_1 x^{m-1} y + \cdots + a_m y^m = 0`}</M> and{' '}
        <M>{String.raw`b_0 x^n + b_1 x^{n-1} y + \cdots + b_n y^n = 0`}</M>. Then there is a
        polynomial in the coefficients <M>{String.raw`a_0, \ldots, b_n`}</M> (an element of{' '}
        <M>{String.raw`A`}</M>) which vanishes if and only if these two polynomials have a common
        nonzero root — this polynomial is called the{' '}
        <em><C id="resultant">resultant</C></em>.
      </p>
      <p>
        More generally, given a number of homogeneous equations in <M>{String.raw`n + 1`}</M>{' '}
        variables with indeterminate coefficients, Theorem 7.4.7 implies that one can write down
        equations in the coefficients that precisely determine when the equations have a nontrivial
        solution.
      </p>

      <Expand kind="widget" title="The determinant and the resultant, moving">
        <p>
          Both examples say the same thing: the set of coefficient vectors for which a homogeneous
          system has a nontrivial solution is cut out by polynomials in the coefficients. Slide the
          coefficients until the two curves share a root and watch the resultant cross zero.
        </p>
        <EliminationWidget />
      </Expand>

      <p>
        <RunIn>7.4.8.</RunIn>
        <em>Proof of the Fundamental Theorem of Elimination Theory 7.4.7.</em> Suppose{' '}
        <M>{String.raw`Z \into \P^n_A`}</M> is a closed subset. We wish to show that{' '}
        <M>{String.raw`\pi(Z)`}</M> is closed.
      </p>
      <p>
        By the definition of the Zariski topology on{' '}
        <M>{String.raw`\Proj A[x_0, \ldots, x_n]`}</M> (§4.5.7), <M>{String.raw`Z`}</M> is cut out
        (set-theoretically) by some homogeneous elements{' '}
        <M>{String.raw`f_1, f_2, \cdots \in A[x_0, \ldots, x_n]`}</M>. We wish to show that the
        points <M>{String.raw`p \in \Spec A`}</M> that are in <M>{String.raw`\pi(Z)`}</M> form a
        closed subset. Equivalently, we want to show that those <M>{String.raw`p`}</M> for which{' '}
        <M>{String.raw`f_1, f_2, \ldots`}</M> have a common zero in{' '}
        <M>{String.raw`\Proj \kappa(p)[x_0, \ldots, x_n]`}</M> form a closed subset of{' '}
        <M>{String.raw`\Spec A`}</M>.
      </p>
      <p>
        To motivate our argument, we consider a related question. Suppose that{' '}
        <M>{String.raw`S_\bullet := k[x_0, \ldots, x_n]`}</M>, and that{' '}
        <M>{String.raw`g_1, g_2, \cdots \in k[x_0, \ldots, x_n]`}</M> are homogeneous polynomials.
        How can we tell if <M>{String.raw`g_1, g_2, \ldots`}</M> have a common zero in{' '}
        <M>{String.raw`\Proj S_\bullet = \P^n_k`}</M>?
      </p>
      <p>They would have a common zero if and only if in</p>
      <MD>{String.raw`\A^{n+1}_k = \Spec S_\bullet,`}</MD>
      <p>
        they cut out (set-theoretically) more than the origin, i.e., if set-theoretically
      </p>
      <MD>{String.raw`V(g_1, g_2, \ldots) \not\subset V(x_0, \ldots, x_n).`}</MD>
      <p>
        By the inclusion-reversing bijection between closed subsets and{' '}
        <C id="radical-ideal">radical ideals</C> (Theorem 3.7.1), this is true if and only if
      </p>
      <MD>{String.raw`\sqrt{(g_1, g_2, \ldots)} \not\supset \sqrt{(x_0, \ldots, x_n)}.`}</MD>
      <p>
        But <M>{String.raw`(x_0, \ldots, x_n)`}</M> is radical, so this is true if and only if
      </p>
      <MD>{String.raw`\sqrt{(g_1, g_2, \ldots)} \not\supset (x_0, \ldots, x_n).`}</MD>
      <p>
        This is true if and only if not all of the generators{' '}
        <M>{String.raw`x_0, \ldots, x_n`}</M> of the ideal{' '}
        <M>{String.raw`(x_0, \ldots, x_n)`}</M> are in{' '}
        <M>{String.raw`\sqrt{(g_1, g_2, \ldots)}`}</M>, which is true if only if there is some{' '}
        <M>{String.raw`i`}</M> such that no power of <M>{String.raw`x_i`}</M> is in{' '}
        <M>{String.raw`(g_1, g_2, \ldots)`}</M>. This is true if and only if
      </p>
      <MD>{String.raw`(x_0, \ldots, x_n)^N \not\subset (g_1, g_2, \ldots) \qquad \text{for all } N.`}</MD>
      <p>(Do you see why this implication goes both ways?) This is equivalent to</p>
      <MD>{String.raw`S_N \not\subset (g_1, g_2, \ldots) \qquad \text{for all } N,`}</MD>
      <p>which may be rewritten as</p>
      <EqTag tag="7.4.8.1">{String.raw`S_N \not\subset g_1 S_{N - \deg g_1} \oplus g_2 S_{N - \deg g_2} \oplus \cdots`}</EqTag>
      <p>
        for all <M>{String.raw`N`}</M>. In other words, this is equivalent to the statement that the{' '}
        <M>{String.raw`k`}</M>-linear map
      </p>
      <MD>{String.raw`S_{N - \deg g_1} \oplus S_{N - \deg g_2} \oplus \cdots \to S_N`}</MD>
      <p>
        is not surjective. This map is given by a matrix with{' '}
        <M>{String.raw`\dim S_N`}</M> rows. (It may have an infinite number of columns, but this
        will not bother us.) To check that this linear map is not surjective, we need only check
        that all the “maximal” <M>{String.raw`(\dim S_N \times \dim S_N)`}</M> determinants are
        zero. (Of course, we need to check this for all <M>{String.raw`N`}</M>.) Thus the condition
        that <M>{String.raw`g_1, g_2, \ldots`}</M> have no common zeros in{' '}
        <M>{String.raw`\P^n_k`}</M> is the same as checking some (admittedly infinite) number of
        equations. In other words, it is a Zariski-closed condition on the coefficients of the
        polynomials <M>{String.raw`g_1, g_2, \ldots`}</M>.
      </p>

      <Exercise num="7.4.Q">
        <p>
          Complete the proof of the Fundamental Theorem of Elimination Theory 7.4.7. (Hint: follow
          precisely the same argument, with <M>{String.raw`k`}</M> replaced by{' '}
          <M>{String.raw`A`}</M>, and the <M>{String.raw`g_i`}</M> replaced by the{' '}
          <M>{String.raw`f_i`}</M>. How and why does this prove the theorem?)
        </p>
      </Exercise>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>
        Notice that projectivity was crucial to the proof: we used graded rings in an essential way.
        Notice also that the proof is essentially just linear algebra.
      </p>
    </Section>
  )
}
