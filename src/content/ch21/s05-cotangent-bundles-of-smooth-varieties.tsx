import {
  M, MD, EqTag, Section, Theorem, Exercise,
  C, Expand, RunIn, Cite,
} from '@/ui'
import {
  CompleteIntersectionWidget, HodgeDiamondWidget, KodairaDimensionWidget, EulerSequenceWidget,
} from './widgets'

export default function S215() {
  return (
    <Section num="21.5" title="Understanding smooth varieties using their cotangent bundles">
      <p>
        In this section, we construct <C id="birational">birational</C> invariants of varieties over
        algebraically closed fields (such as the geometric genus), motivate the notion of an{' '}
        <C id="unramified-morphism">unramified morphism</C>, show that varieties are &ldquo;smooth
        almost everywhere&rdquo;, and get a first glimpse of{' '}
        <C id="hodge-theory">Hodge theory</C>.
      </p>

      <p>
        <RunIn>
          21.5.1. The geometric genus, and other birational invariants from{' '}
          <M>{String.raw`i`}</M>-forms <M>{String.raw`\Omega^i_{X/Y}`}</M>.
        </RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> is a projective scheme over <M>{String.raw`k`}</M>. Then for
        each <M>{String.raw`i`}</M>, <M>{String.raw`h^i(X, \Omega_{X/k})`}</M> is an invariant of{' '}
        <M>{String.raw`X`}</M>, which can be useful. The first useful fact is that it, and related
        invariants, are birational invariants if <M>{String.raw`X`}</M> is smooth, as shown in the
        following Exercise 21.5.A. We first define the{' '}
        <b>sheaf of (relative) <M>{String.raw`i`}</M>-forms</b>{' '}
        <M>{String.raw`\Omega^i_{X/Y} := \wedge^i \Omega_{X/Y}`}</M>. Sections of{' '}
        <M>{String.raw`\Omega^i_{X/Y}`}</M> (over some open set) are called{' '}
        <b>(relative) <C id="differential-form">i-forms</C></b> (over that open set).
      </p>

      <p>
        <RunIn>21.5.2. Joke.</RunIn> Old Macdonald had a form;{' '}
        <M>{String.raw`e_i \wedge e_i = 0`}</M>.
      </p>

      <Exercise num="21.5.A" title="h⁰(X, Ωⁱ_{X/k}) are birational invariants">
        Suppose <M>{String.raw`X`}</M> and <M>{String.raw`X'`}</M> are birational irreducible smooth
        projective <M>{String.raw`k`}</M>-varieties. Show (for each <M>{String.raw`i`}</M>) that{' '}
        <M>{String.raw`H^0(X, \Omega^i_{X/k}) \iso H^0(X', \Omega^i_{X'/k})`}</M>. Hint: fix a{' '}
        <C id="rational-map">birational map</C>{' '}
        <M>{String.raw`\varphi\colon X \dashrightarrow X'`}</M>. By Exercise 16.5.B, the complement
        of the domain of definition <M>{String.raw`U`}</M> of <M>{String.raw`\varphi`}</M> is
        codimension at least 2. By pulling back <M>{String.raw`i`}</M>-forms from{' '}
        <M>{String.raw`X'`}</M> to <M>{String.raw`U`}</M>, we get a map{' '}
        <M>{String.raw`\varphi^*\colon H^0(X', \Omega^i_{X'/k}) \to H^0(U, \Omega^i_{X/k})`}</M>. Use{' '}
        <C id="algebraic-hartogs-lemma">Algebraic Hartogs&rsquo;s Lemma 11.3.11</C> and the fact that{' '}
        <M>{String.raw`\Omega^i`}</M> is locally free to show the map extends to a map{' '}
        <M>{String.raw`\varphi^*\colon H^0(X', \Omega^i_{X'/k}) \to H^0(X, \Omega^i_{X/k})`}</M>. If{' '}
        <M>{String.raw`\psi\colon X' \dashrightarrow X`}</M> is the inverse rational map, we
        similarly get a map{' '}
        <M>{String.raw`\psi^*\colon H^0(X, \Omega^i_{X/k}) \to H^0(X', \Omega^i_{X'/k})`}</M>. Show
        that <M>{String.raw`\varphi^*`}</M> and <M>{String.raw`\psi^*`}</M> are inverses by showing
        that each composition is the identity on a dense open subset of <M>{String.raw`X`}</M> or{' '}
        <M>{String.raw`X'`}</M>.
      </Exercise>

      <p>
        <RunIn>
          21.5.3. The canonical bundle <M>{String.raw`K_X`}</M> and the geometric genus{' '}
          <M>{String.raw`p_g(X)`}</M>.
        </RunIn>{' '}
        If <M>{String.raw`X`}</M> is a dimension <M>{String.raw`n`}</M> smooth{' '}
        <M>{String.raw`k`}</M>-variety, the invertible sheaf (or line bundle){' '}
        <M>{String.raw`\det \Omega_{X/k} = \Omega^n_{X/k}`}</M> (the sheaf of &ldquo;algebraic volume
        forms&rdquo;) has particular importance, and is called the{' '}
        <b><C id="canonical-bundle">canonical (invertible) sheaf</C></b>, or the{' '}
        <b>canonical (line) bundle</b>. It is denoted <M>{String.raw`K_X`}</M> (or{' '}
        <M>{String.raw`K_{X/k}`}</M>). As mentioned in §18.5.2, if <M>{String.raw`X`}</M> is
        projective, then <M>{String.raw`K_X`}</M> is the dualizing sheaf{' '}
        <M>{String.raw`\omega_X`}</M> appearing in the statement of Serre duality, something we will
        establish in §30.4 (see Desideratum 30.1.1).
      </p>

      <Exercise num="21.5.B" title="the adjunction formula for K_X">
        <p>
          Suppose <M>{String.raw`X`}</M> is a smooth variety, and and{' '}
          <M>{String.raw`Z`}</M> is a smooth subvariety of <M>{String.raw`X`}</M>. Show that
        </p>
        <MD>{String.raw`K_Z \iso K_X|_Z \tensor \det N_{Z/X}.`}</MD>
        <p>
          (Hint: apply Exercise 13.5.H to Theorem 21.3.7.) In particular, by Exercise 21.2.H, if{' '}
          <M>{String.raw`Z`}</M> is codimension 1, then
        </p>
        <MD>{String.raw`K_Z \iso \left(K_X \tensor \sO_X(Z)\right)\big|_Z,`}</MD>
        <p>
          which is more commonly and compactly written as{' '}
          <M>{String.raw`K_X(Z)|_Z`}</M>. The{' '}
          <C id="adjunction-formula">adjunction formula</C> is often used inductively, for{' '}
          <C id="complete-intersection">complete intersections</C>; see Exercise 21.5.H for an
          example. (And see Exercise 20.2.B(a) and §30.4 for other versions of the adjunction
          formula.)
        </p>
      </Exercise>

      <p>
        <RunIn>21.5.4. Definition.</RunIn> If <M>{String.raw`X`}</M> is a projective (or even{' '}
        <C id="proper-morphism">proper</C>) smooth <M>{String.raw`k`}</M>-variety, the birational
        invariant <M>{String.raw`h^0(X, K_X) = h^0(X, \Omega^n_{X/k})`}</M> has particular
        importance. It is called the <b>geometric genus</b>, and is denoted{' '}
        <M>{String.raw`p_g(X)`}</M>. We saw this in the case of curves in §21.4.1. If{' '}
        <M>{String.raw`X`}</M> is an irreducible variety that is not smooth or projective, the phrase
        geometric genus refers to <M>{String.raw`h^0(X', K_{X'})`}</M> for some smooth projective{' '}
        <M>{String.raw`X'`}</M> birational to <M>{String.raw`X`}</M>. (By Exercise 21.5.A, this is
        independent of the choice of <M>{String.raw`X'`}</M>.) For example, if{' '}
        <M>{String.raw`X`}</M> is an irreducible reduced projective curve over{' '}
        <M>{String.raw`k`}</M>, the geometric genus is the geometric genus of the{' '}
        <C id="normalization">normalization</C> of <M>{String.raw`X`}</M>. (But in higher dimension,
        it is not clear if there exists such an <M>{String.raw`X'`}</M>. It is a nontrivial fact that
        this is true in characteristic 0 — Hironaka&rsquo;s Theorem on{' '}
        <C id="resolution-of-singularities">resolution of singularities</C> — and it is not yet known
        in positive characteristic; see Remark 22.4.6.)
      </p>

      <p>
        It is a miracle that for a complex curve the geometric genus is the same as the topological
        genus and the arithmetic genus. We will connect the geometric genus to the topological genus
        in our discussion of the Riemann-Hurwitz formula soon (Exercise 21.7.I). We connect the
        geometric genus to the arithmetic genus in the following exercise.
      </p>

      <Exercise num="21.5.C" title="easy exercise">
        Assuming Miracle 18.5.2 (that the canonical bundle is Serre-dualizing), show that the
        geometric genus of an irreducible smooth projective curve over{' '}
        <M>{String.raw`k = \overline{k}`}</M> equals its arithmetic genus.
      </Exercise>

      <Exercise num="21.5.D">
        Suppose <M>{String.raw`Z`}</M> is a regular degree <M>{String.raw`d`}</M> surface in{' '}
        <M>{String.raw`\P^3_k`}</M>. Compute the geometric genus{' '}
        <M>{String.raw`p_g(Z)`}</M> of <M>{String.raw`Z`}</M>. Show that no regular quartic surface
        in <M>{String.raw`\P^3_k`}</M> is rational (i.e., birational to{' '}
        <M>{String.raw`\P^2_k`}</M>, Definition 6.5.4). (Such quartic surfaces are examples of{' '}
        <C id="k3-surface">K3 surfaces</C>, see Exercise 21.5.I.)
      </Exercise>

      <p>
        <RunIn>21.5.5. Important classes of varieties: Fano, Calabi-Yau, general type.</RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> is a smooth projective <M>{String.raw`k`}</M>-variety. Then{' '}
        <M>{String.raw`X`}</M> is said to be <b><C id="fano-variety">Fano</C></b> if{' '}
        <M>{String.raw`K^\vee_X`}</M> is <C id="ample-line-bundle">ample</C>, and{' '}
        <b><C id="calabi-yau-variety">Calabi-Yau</C></b> if{' '}
        <M>{String.raw`K_X \iso \sO_X`}</M>. (Caution: there are other definitions of Calabi-Yau.)
      </p>

      <Exercise num="21.5.E">
        For all <M>{String.raw`j \ge 0`}</M>, the <M>{String.raw`j`}</M>th{' '}
        <b><C id="plurigenus">plurigenus</C></b> of a smooth projective{' '}
        <M>{String.raw`k`}</M>-variety is <M>{String.raw`h^0(X, K_X^{\otimes j})`}</M>. Show that the{' '}
        <M>{String.raw`j`}</M>th plurigenus is a birational invariant.
      </Exercise>

      <p>
        (By contrast, <M>{String.raw`h^0(X, K^{\otimes j})`}</M> is not a birational invariant if{' '}
        <M>{String.raw`j < 0`}</M>. For example, you can show that{' '}
        <M>{String.raw`h^0(X, K^\vee)`}</M> differs for <M>{String.raw`X = \P^2_k`}</M> and{' '}
        <M>{String.raw`X = \mathrm{Bl}_p \P^2_k`}</M>.)
      </p>

      <p>
        The <b><C id="kodaira-dimension">Kodaira dimension</C></b> of <M>{String.raw`X`}</M>, denoted{' '}
        <M>{String.raw`\kappa(X)`}</M>, tracks the rate of growth of the plurigenera. It is the
        smallest <M>{String.raw`k`}</M> such that{' '}
        <M>{String.raw`h^0(X, K_X^{\otimes j})/j^k`}</M> is bounded (as <M>{String.raw`j`}</M> varies
        through the positive integers), except that if all the plurigenera{' '}
        <M>{String.raw`h^0(X, K_X^{\otimes j})`}</M> are 0, we say{' '}
        <M>{String.raw`\kappa(X) = -1`}</M>. It is a nontrivial fact that the Kodaira dimension
        always exists, and that it is the maximum of the dimensions of images of the{' '}
        <M>{String.raw`j`}</M>th &ldquo;pluricanonical rational maps&rdquo;. The latter fact implies
        that the Kodaira dimension is an integer between <M>{String.raw`-1`}</M> and{' '}
        <M>{String.raw`\dim X`}</M> inclusive. Exercise 21.5.E shows that the Kodaira dimension is a
        birational invariant. If <M>{String.raw`\kappa(X) = \dim X`}</M>, we say that{' '}
        <M>{String.raw`X`}</M> is <b><C id="general-type-variety">of general type</C></b>. (For more
        information on the Kodaira dimension, see <Cite k="Ii" at="§10.5" />.)
      </p>

      <Expand kind="widget" title="Plurigenera, and the exponent that tames them">
        <p>
          The Kodaira dimension is nothing more than a growth rate. Divide the plurigenera by{' '}
          <M>{String.raw`j^k`}</M> and increase <M>{String.raw`k`}</M> until the row of numbers stops
          running away; the first <M>{String.raw`k`}</M> that works is{' '}
          <M>{String.raw`\kappa(X)`}</M>.
        </p>
        <KodairaDimensionWidget />
      </Expand>

      <Exercise num="21.5.F">
        Show that if <M>{String.raw`K_X`}</M> is ample then <M>{String.raw`X`}</M> is of general
        type.
      </Exercise>

      <Exercise num="21.5.G">
        Show that a smooth <C id="geometrically-integral">geometrically irreducible</C> projective
        curve (over a field <M>{String.raw`k`}</M>) is Fano (resp. Calabi-Yau, general type) if its
        genus is 0 (resp. 1, greater than 1).
      </Exercise>

      <p>
        The &ldquo;trichotomy&rdquo; of Exercise 21.5.G is morally the reason that curves behave
        differently depending on which of the three classes they lie in (see §19.6.1). In some sense,
        important aspects of this trichotomy extend to higher dimension, which is part of the reason
        for making these definitions. We now explore this trichotomy in the case of complete
        intersections.
      </p>

      <Exercise num="21.5.H">
        <p>
          Suppose <M>{String.raw`X`}</M> is a smooth complete intersection in{' '}
          <M>{String.raw`\P^N_k`}</M> of <C id="hypersurface">hypersurfaces</C> of degree{' '}
          <M>{String.raw`d_1, \ldots, d_n`}</M>, where <M>{String.raw`k`}</M> is algebraically
          closed.
        </p>
        <p>
          (a) Show that <M>{String.raw`K_X \iso \sO(-N-1+d_1+\cdots+d_n)|_X`}</M>.
        </p>
        <p>
          (b) Show that <M>{String.raw`-N-1+d_1+\cdots+d_n`}</M> is negative (resp. zero, positive)
          then <M>{String.raw`X`}</M> is Fano (resp. Calabi-Yau, general type).
        </p>
        <p>
          (c) Find all possible values of <M>{String.raw`N`}</M> and{' '}
          <M>{String.raw`d_1, \ldots, d_n`}</M> where <M>{String.raw`X`}</M> is Calabi-Yau of
          dimension at most 3. Notice how small this list is.
        </p>
      </Exercise>

      <Expand kind="widget" title="One integer decides the trichotomy">
        <p>
          Adjunction applied one hypersurface at a time turns the whole classification into
          arithmetic: compute <M>{String.raw`-N-1+\sum d_i`}</M> and read off the sign. Hunt for part
          (c) here — set the dimension to <M>{String.raw`1`}</M>, <M>{String.raw`2`}</M>,{' '}
          <M>{String.raw`3`}</M> in turn and find every way to make the integer zero.
        </p>
        <CompleteIntersectionWidget />
      </Expand>

      <Exercise num="21.5.I">
        A <b>K3 surface</b> over a field <M>{String.raw`k`}</M> is a proper smooth geometrically
        connected Calabi-Yau surface <M>{String.raw`X`}</M> over <M>{String.raw`k`}</M> such that{' '}
        <M>{String.raw`H^1(X, \sO_X) = 0`}</M>. (Weil has written that K3 surfaces were named in
        honor of Kummer, Kähler, and Kodaira, and the mountain K2,{' '}
        <Cite k="BPV" at="p. 288" />.) Prove that the dimension 2 (smooth) Calabi-Yau complete
        intersections of Exercise 21.5.H(c) are all K3 surfaces.
      </Exercise>

      <p>
        <RunIn>21.5.6. Tantalizing side remark.</RunIn> If you compare the degrees of the
        hypersurfaces cutting out complete intersection K3 surfaces (in Exercise 21.5.H(c)), with the
        degrees of hypersurfaces cutting out complete intersection canonical curves (see §19.8.2 and
        Exercise 19.8.G), you will notice a remarkable coincidence. Of course this is not a
        coincidence at all.
      </p>

      <Exercise num="21.5.J" title="not everything fits into this trichotomy">
        Suppose <M>{String.raw`C`}</M> is a smooth projective irreducible complex curve of genus
        greater than 1. Show that <M>{String.raw`C \times_\C \P^1_\C`}</M> is neither Fano, nor
        Calabi-Yau, nor general type. Hint: Exercise 21.2.U.
      </Exercise>

      <p>
        <RunIn>21.5.7. ⋆Kodaira vanishing.</RunIn>
      </p>

      <p>
        The <C id="kodaira-vanishing">Kodaira vanishing theorem</C> is an important result that is an
        important tool in a number of different areas of algebraic geometry. We state it for the sake
        of culture, but do not prove it (and hence will not use it).
      </p>

      <Theorem num="21.5.8" title="The Kodaira Vanishing Theorem">
        Suppose <M>{String.raw`k`}</M> is a field of characteristic 0, and <M>{String.raw`X`}</M> is
        a smooth projective <M>{String.raw`k`}</M>-variety. Then for any ample invertible sheaf{' '}
        <M>{String.raw`\sL`}</M>, <M>{String.raw`H^i(X, K \tensor \sL) = 0`}</M> for{' '}
        <M>{String.raw`i > 0`}</M>.
      </Theorem>

      <p>
        <RunIn>21.5.9.</RunIn> The restriction on characteristic is necessary; Raynaud gave an
        example where Kodaira vanishing fails in positive characteristic, <Cite k="Ra" />. The
        original proof is by proving the complex-analytic version, and then transferring it into a
        complex algebraic statement using Serre&rsquo;s GAGA Theorem <Cite k="Se3" />. The general
        characteristic 0 case can be reduced to <M>{String.raw`\C`}</M> — any reduction of this sort
        is often called (somewhat vaguely) an application of the{' '}
        <C id="lefschetz-principle">Lefschetz principle</C>. (For a precise formulation of the
        Lefschetz principle, with a short proof which applies in any characteristic see{' '}
        <Cite k="Ek" />. See <Cite k="FR" /> for a generalization. See{' '}
        <Cite k="MO90551" /> for more context.) Raynaud later gave a dramatic algebraic proof of
        Kodaira vanishing using positive characteristic (!), see <Cite k="DeI" /> or{' '}
        <Cite k="Il" />.
      </p>

      <Exercise num="21.5.K">
        Prove the Kodaira Vanishing Theorem in the case <M>{String.raw`\dim X = 1`}</M>, and for{' '}
        <M>{String.raw`\P^n_k`}</M>. (Neither case requires the characteristic 0 hypothesis.)
      </Exercise>

      <p>
        <RunIn>21.5.10. ⋆A first glimpse of Hodge theory.</RunIn>
      </p>

      <p>
        The invariant <M>{String.raw`h^j(X, \Omega^i_{X/k})`}</M> is called the{' '}
        <b><C id="hodge-number">Hodge number</C></b> <M>{String.raw`h^{i,j}(X)`}</M>. By
        Exercise 21.5.A, <M>{String.raw`h^{i,0}`}</M> are birational invariants. We will soon see (in
        Exercise 21.5.O) that this isn&rsquo;t true for all <M>{String.raw`h^{i,j}`}</M>.
      </p>

      <Exercise num="21.5.L">
        Suppose <M>{String.raw`X`}</M> is a smooth projective variety over{' '}
        <M>{String.raw`k = \overline{k}`}</M>. Assuming Miracle 18.5.2 (that the canonical bundle is
        Serre-dualizing), show that Hodge numbers satisfy the symmetry{' '}
        <M>{String.raw`h^{p,q} = h^{n-p,n-q}`}</M>. (Exercise 13.5.G will be useful.)
      </Exercise>

      <Exercise num="21.5.M" title="the Hodge numbers of projective space">
        Show that <M>{String.raw`h^{p,q}(\P^n_k) = 1`}</M> if{' '}
        <M>{String.raw`0 \le p = q \le n`}</M> and{' '}
        <M>{String.raw`h^{p,q}(\P^n_k) = 0`}</M> otherwise. Hint: use the Euler exact sequence
        (Theorem 21.4.6) and apply Exercise 13.5.F.
      </Exercise>

      <p>
        <RunIn>21.5.11. Remark: The Hodge diamond.</RunIn> Over{' '}
        <M>{String.raw`k = \C`}</M>, further miracles occur. If <M>{String.raw`X`}</M> is an
        irreducible smooth projective complex variety, then it turns out that there is a direct sum
        decomposition
      </p>

      <EqTag tag="21.5.11.1">{String.raw`H^m(X, \C) = \oplus_{i+j=m} H^j(X, \Omega^i_{X/\C}),`}</EqTag>

      <p>
        from which <M>{String.raw`h^m(X, \C) = \sum_{i+j=m} h^{i,j}`}</M>, so the Hodge numbers
        (purely algebraic objects) yield the <C id="betti-number">Betti numbers</C> (a priori
        topological information). Moreover, complex conjugation interchanges{' '}
        <M>{String.raw`H^j(X, \Omega^i_{X/\C})`}</M> with{' '}
        <M>{String.raw`H^i(X, \Omega^j_{X/\C})`}</M>, from which
      </p>

      <EqTag tag="21.5.11.2">{String.raw`h^{i,j} = h^{j,i}.`}</EqTag>

      <p>
        (Aside: This additional symmetry holds in characteristic 0 in general, but can fail in
        positive characteristic, see for example <Cite k="Ig" at="p. 966" />,{' '}
        <Cite k="Mu1" at="§II" />, <Cite k="Se4" at="Prop. 16" />.) This is the beginning of the vast
        and rich subject of Hodge theory (see <Cite k="GH1" at="§0.6" /> for more, or{' '}
        <Cite k="Vo" /> for much more).
      </p>

      <p>
        If we write the Hodge numbers in a diamond, with <M>{String.raw`h^{i,j}`}</M> the{' '}
        <M>{String.raw`i`}</M>th entry in the <M>{String.raw`(i+j)`}</M>th row, then the diamond has
        the two symmetries coming from Serre duality and complex conjugation. For example, the Hodge
        diamond of an irreducible smooth projective complex surface will be of the following form:
      </p>

      <MD>{String.raw`\begin{array}{ccccc}
 & & 1 & & \\
 & q & & q & \\
p_g & & h^{1,1} & & p_g \\
 & q & & q & \\
 & & 1 & &
\end{array}`}</MD>

      <p>
        where <M>{String.raw`p_g`}</M> is the geometric genus of the surface, and{' '}
        <M>{String.raw`q = h^{0,1} = h^{1,0} = h^{2,1} = h^{1,2}`}</M> is called the{' '}
        <b><C id="irregularity">irregularity</C></b> of the surface. As another example, by
        Exercise 21.5.M, the Hodge diamond of <M>{String.raw`\P^n`}</M> is all 0 except for
        1&rsquo;s down the vertical axis of symmetry.
      </p>

      <Expand kind="widget" title="Build the diamond and check both symmetries">
        <p>
          The diamond is a bookkeeping device with two mirrors in it. Switch between a curve,{' '}
          <M>{String.raw`\P^n`}</M>, <M>{String.raw`\P^1\times\P^1`}</M> and a general surface, and
          check that reflecting through the centre and across the vertical axis each preserve the
          entries. Then compare <M>{String.raw`\P^2`}</M> with{' '}
          <M>{String.raw`\P^1\times\P^1`}</M>: the middle entry differs, so{' '}
          <M>{String.raw`h^{1,1}`}</M> cannot be a birational invariant.
        </p>
        <HodgeDiamondWidget />
      </Expand>

      <p>
        You won&rsquo;t need the unproved statements (21.5.11.1) or (21.5.11.2) to solve the
        following problems.
      </p>

      <Exercise num="21.5.N">
        <p>
          Assuming Miracle 18.5.2 (that the canonical bundle is Serre-dualizing), show that the Hodge
          diamond of a smooth projective geometrically irreducible genus <M>{String.raw`g`}</M> curve
          over a field <M>{String.raw`k`}</M> is the following.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
 & 1 & \\
g & & g \\
 & 1 &
\end{array}`}</MD>
      </Exercise>

      <Exercise num="21.5.O">
        <p>
          Show that the Hodge diamond of <M>{String.raw`\P^1_k \times \P^1_k`}</M> is the following.
        </p>
        <MD>{String.raw`\begin{array}{ccccc}
 & & 1 & & \\
 & 0 & & 0 & \\
0 & & 2 & & 0 \\
 & 0 & & 0 & \\
 & & 1 & &
\end{array}`}</MD>
        <p>
          By comparing your answer to the Hodge diamond of <M>{String.raw`\P^2_k`}</M>{' '}
          (Exercise 21.5.M), show that <M>{String.raw`h^{1,1}`}</M> is not a birational invariant.
        </p>
      </Exercise>

      <p>
        Notice that in both cases, <M>{String.raw`h^{1,1}`}</M> is the{' '}
        <C id="picard-number">Picard number</C> <M>{String.raw`\rho`}</M> (defined in §18.4.10). In
        general, <M>{String.raw`\rho \le h^{1,1}`}</M> (see{' '}
        <Cite k="GH1" at="§3.5, p. 456-7" />).
      </p>

      <p>
        <RunIn>21.5.12. ⋆Aside: Infinitesimal deformations and automorphisms.</RunIn>
      </p>

      <p>
        It is beyond the scope of this book to make this precise, but if <M>{String.raw`X`}</M> is a
        variety, <M>{String.raw`H^0(X, T_X)`}</M> parametrizes{' '}
        <C id="infinitesimal-deformation">infinitesimal automorphisms</C> of{' '}
        <M>{String.raw`X`}</M>, and <M>{String.raw`H^1(X, T_X)`}</M> parametrizes infinitesimal
        deformations. As an example if <M>{String.raw`X = \P^1`}</M> (over a field),{' '}
        <M>{String.raw`T_{\P^1} \iso \sO(2)`}</M> (§21.4.2), so{' '}
        <M>{String.raw`h^0(\P^1, T_{\P^1}) = 3`}</M>, which is precisely the dimension of the
        automorphism group of <M>{String.raw`\P^1`}</M> (Exercise 16.4.B).
      </p>

      <Exercise num="21.5.P">
        Compute <M>{String.raw`h^0(\P^n_k, T_{\P^n_k})`}</M> using the Euler exact sequence
        (Theorem 21.4.6). Compare this to the dimension of the automorphism group of{' '}
        <M>{String.raw`\P^n_k`}</M> (Exercise 16.4.B).
      </Exercise>

      <Expand kind="widget" title="Aut(Pⁿ) counted off the dual Euler sequence">
        <p>
          The dual Euler sequence turns a question about vector fields into a question about linear
          forms: <M>{String.raw`h^0(\sO(1)^{\oplus(n+1)}) = (n+1)^2`}</M>, minus one for the constant
          sub-sheaf. That is <M>{String.raw`\dim PGL_{n+1}`}</M> on the nose.
        </p>
        <EulerSequenceWidget />
      </Expand>

      <Exercise num="21.5.Q">
        Show that <M>{String.raw`H^1(\P^n_A, T_{\P^n_A}) = 0`}</M>. (Thus projective space
        can&rsquo;t deform, and is &ldquo;rigid&rdquo;.)
      </Exercise>

      <Exercise num="21.5.R">
        Assuming Miracle 18.5.2 (that the canonical bundle is Serre-dualizing), compute{' '}
        <M>{String.raw`h^i(C, T_C)`}</M> for a genus <M>{String.raw`g`}</M> smooth projective
        geometrically irreducible curve over <M>{String.raw`k`}</M>, for{' '}
        <M>{String.raw`i = 0`}</M> and <M>{String.raw`1`}</M>. You should notice that{' '}
        <M>{String.raw`h^1(C, T_C)`}</M> for genus <M>{String.raw`0`}</M>,{' '}
        <M>{String.raw`1`}</M>, and <M>{String.raw`g > 1`}</M> is <M>{String.raw`0`}</M>,{' '}
        <M>{String.raw`1`}</M>, and <M>{String.raw`3g-3`}</M> respectively; after doing this, re-read
        §19.8.3.
      </Exercise>
    </Section>
  )
}
