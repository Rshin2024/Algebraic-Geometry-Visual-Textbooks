import {
  Section, M, MD, EqTag, C, Expand, Exercise, Definition, Proposition, Proof,
  RunIn, Ref, Cite,
} from '@/ui'
import {
  IntersectionSumWidget, BezoutWidget, AsymptoticRRWidget,
  ProjectionFormulaWidget, AdditiveNotationWidget,
} from './widgets'

export default function S2001() {
  return (
    <Section num="20.1" title="Intersecting n line bundles with an n-dimensional variety">
      <p>
        Throughout this chapter, <M>{String.raw`X`}</M> will be a{' '}
        <M>{String.raw`k`}</M>-<C id="variety">variety</C>; in most applications,{' '}
        <M>{String.raw`X`}</M> will be <C id="projective-scheme">projective</C>. The central tool in
        this chapter is the following.
      </p>

      <Definition num="20.1.1" title="intersection product, or intersection number">
        <p>
          <RunIn>
            <M>{String.raw`(\sL_1, \ldots, \sL_n)`}</M>, <M>{String.raw`(\sL_1, \ldots, \sF)`}</M>,{' '}
            <M>{String.raw`(\sL_1, \ldots, Y)`}</M>.
          </RunIn>{' '}
          Suppose <M>{String.raw`\sF`}</M> is a <C id="coherent-sheaf">coherent sheaf</C> on{' '}
          <M>{String.raw`X`}</M> with <C id="properness">proper</C>{' '}
          <C id="support-of-a-sheaf">support</C> (automatic if <M>{String.raw`X`}</M> is proper) of
          dimension at most <M>{String.raw`n`}</M>, and <M>{String.raw`\sL_1`}</M>, ...,{' '}
          <M>{String.raw`\sL_n`}</M> are <C id="invertible-sheaf">invertible sheaves</C> on{' '}
          <M>{String.raw`X`}</M>. Let <M>{String.raw`(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</M>{' '}
          be the signed sum over the <M>{String.raw`2^n`}</M> subsets of{' '}
          <M>{String.raw`\{1, \ldots, n\}`}</M>
        </p>

        <EqTag tag="20.1.1.1">{String.raw`\sum_{\{i_1,\ldots,i_m\} \subset \{1,\ldots,n\}} (-1)^m \chi\bigl(X, \sL_{i_1}^\vee \otimes \cdots \otimes \sL_{i_m}^\vee \otimes \sF\bigr).`}</EqTag>

        <p>
          We call this the <strong>intersection</strong> of <M>{String.raw`\sL_1`}</M>, ... ,{' '}
          <M>{String.raw`\sL_n`}</M> with <M>{String.raw`\sF`}</M>. (Never forget that whenever we
          write <M>{String.raw`(\sL_1 \cdots \sL_n \cdot \sF)`}</M>, we are implicitly assuming that{' '}
          <M>{String.raw`\dim \Supp \sF \leq n`}</M>.) The case we will find most useful is if{' '}
          <M>{String.raw`\sF`}</M> is the <C id="structure-sheaf">structure sheaf</C> of a{' '}
          <C id="closed-subscheme">closed subscheme</C> <M>{String.raw`Y`}</M> (of dimension at most{' '}
          <M>{String.raw`n`}</M>). In this case, we may write it{' '}
          <M>{String.raw`(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot Y)`}</M>. If the{' '}
          <M>{String.raw`\sL_i`}</M> are all the same, say <M>{String.raw`\sL`}</M>, one often writes{' '}
          <M>{String.raw`(\sL^n \cdot \sF)`}</M> or <M>{String.raw`(\sL^n \cdot Y)`}</M>. (Be careful
          with this confusing notation: <M>{String.raw`\sL^n`}</M> does not mean{' '}
          <M>{String.raw`\sL^{\otimes n}`}</M>.) In some circumstances the convention is to omit the
          parentheses.
        </p>
      </Definition>

      <Expand kind="widget" title="Turn the crank on the signed sum (20.1.1.1)">
        <p>
          The definition is an inclusion&ndash;exclusion: one Euler characteristic for each of the{' '}
          <M>{String.raw`2^n`}</M> subsets, with sign <M>{String.raw`(-1)^m`}</M>. Nothing about it
          looks like &ldquo;intersecting&rdquo; yet. What makes it work is that dualising and
          tensoring by <M>{String.raw`\sL_i`}</M> is a difference operator, and taking{' '}
          <M>{String.raw`n`}</M> differences of a degree-<M>{String.raw`n`}</M> polynomial leaves a
          constant. The widget below lays the terms out; switch on{' '}
          <M>{String.raw`\sL_1 \iso \sO_X`}</M> and watch them annihilate in pairs.
        </p>
        <IntersectionSumWidget />
      </Expand>

      <p>
        We will prove many things about the{' '}
        <C id="intersection-product">intersection product</C> in this chapter. One fact will be left
        until we study <C id="flatness">flatness</C> (Exercise 24.7.D): that it is
        &ldquo;deformation-invariant&rdquo; &mdash; that it is constant in &ldquo;nice&rdquo;
        families.
      </p>

      <Exercise num="20.1.A" title="reality check">
        <p>
          Show that if <M>{String.raw`\sL_1 \iso \sO_X`}</M> then{' '}
          <M>{String.raw`(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF) = 0`}</M>.
        </p>
      </Exercise>

      <p>
        The following exercise suggests that the intersection product might be interesting, as it
        &ldquo;interpolates&rdquo; between two useful notions: the{' '}
        <C id="degree-of-a-line-bundle">degree of a line bundle</C> on a{' '}
        <C id="curve">curve</C>, and <C id="bezouts-theorem">B&eacute;zout&rsquo;s Theorem</C>.
      </p>

      <Exercise num="20.1.B">
        <p>
          (a) If <M>{String.raw`X`}</M> is a projective curve, and <M>{String.raw`\sL`}</M> is an
          invertible sheaf on <M>{String.raw`X`}</M>, show that{' '}
          <M>{String.raw`(\sL \cdot X) = \deg_X \sL`}</M>.
        </p>
        <p>
          (b) Suppose <M>{String.raw`k`}</M> is an infinite <C id="field">field</C>,{' '}
          <M>{String.raw`X = \P^N`}</M>, and <M>{String.raw`Y`}</M> is a dimension{' '}
          <M>{String.raw`n`}</M> <C id="subvariety">subvariety</C> of <M>{String.raw`X`}</M>. If{' '}
          <M>{String.raw`H_1, \ldots, H_n`}</M> are generally chosen{' '}
          <C id="hypersurface">hypersurfaces</C> of degrees <M>{String.raw`d_1, \ldots, d_n`}</M>{' '}
          respectively (so <M>{String.raw`\dim(H_1 \cap \cdots \cap H_n \cap Y) = 0`}</M> by Exercise
          11.3.C(d)), then by B&eacute;zout&rsquo;s Theorem (Exercise 18.6.K),
        </p>
        <MD>{String.raw`\deg(H_1 \cap \cdots \cap H_n \cap Y) = d_1 \cdots d_n \deg(Y).`}</MD>
        <p>Show that</p>
        <MD>{String.raw`(\sO_X(H_1) \cdots \sO_X(H_n) \cdot Y) = d_1 \cdots d_n \deg(Y).`}</MD>
      </Exercise>

      <Expand kind="widget" title="Bézout, with the lines drawn in">
        <p>
          Exercise 20.1.B(b) is the sanity check that the alternating sum (20.1.1.1) really counts
          points. The cleanest case to see with your eyes is a union of{' '}
          <M>{String.raw`d_1`}</M> lines against a union of <M>{String.raw`d_2`}</M> lines: each
          pair meets once, so the count is <M>{String.raw`d_1 d_2`}</M>, and that is what the
          intersection product returns. Note what has to be true for &ldquo;generally
          chosen&rdquo; to do its job: the intersection must be zero-dimensional, which is why{' '}
          <M>{String.raw`k`}</M> is asked to be infinite.
        </p>
        <BezoutWidget />
      </Expand>

      <p>
        We now describe some of the properties of the intersection product. In the course of proving
        Exercise 20.1.B(b) you may in effect solve the following exercise.
      </p>

      <Exercise num="20.1.C">
        <p>
          Suppose <M>{String.raw`D`}</M> is an{' '}
          <C id="effective-cartier-divisor">effective Cartier divisor</C> on{' '}
          <M>{String.raw`X`}</M> that restricts to an effective Cartier divisor{' '}
          <M>{String.raw`D|_Y = D \cap Y`}</M> on <M>{String.raw`Y`}</M> (i.e., remains locally not a{' '}
          <C id="zerodivisor">zerodivisor</C> on <M>{String.raw`Y`}</M>). Show that
        </p>
        <MD>{String.raw`(\sL_1 \cdots \sL_{n-1} \cdot \sO(D) \cdot Y) = (\sL_1 \cdots \sL_{n-1} \cdot D|_Y).`}</MD>
        <p>
          More generally, if <M>{String.raw`D`}</M> is an effective Cartier divisor on{' '}
          <M>{String.raw`X`}</M> that does not contain any{' '}
          <C id="associated-point">associated point</C> of <M>{String.raw`\sF`}</M>, show that
        </p>
        <MD>{String.raw`(\sL_1 \cdots \sL_{n-1} \cdot \sO(D) \cdot \sF) = (\sL_1 \cdots \sL_{n-1} \cdot \sF|_D).`}</MD>
        <p>
          (A similar idea came up in the proof that the{' '}
          <C id="hilbert-polynomial">Hilbert polynomial</C> is actually polynomial; see the
          discussion around (18.6.2.1).)
        </p>
      </Exercise>

      <p>
        <RunIn>20.1.2. Definition.</RunIn> For this reason, if <M>{String.raw`D`}</M> is an effective
        Cartier divisor, in the symbol for the intersection product, we often write{' '}
        <M>{String.raw`D`}</M> instead of <M>{String.raw`\sO(D)`}</M>. We interchangeably think of
        intersecting effective Cartier divisors rather than line bundles. For example, we will
        discuss the special case of intersection theory on a surface in{' '}
        <Ref to="/ch20#s20.2">&sect;20.2</Ref>, and when we intersect two curves{' '}
        <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M>, we will write the intersection as{' '}
        <M>{String.raw`(C \cdot D)`}</M> or even <M>{String.raw`C \cdot D`}</M>.
      </p>

      <Exercise num="20.1.D">
        <p>
          Show that the intersection product (20.1.1.1) is preserved by{' '}
          <C id="field-extension">field extension</C> of <M>{String.raw`k`}</M>.
        </p>
      </Exercise>

      <Proposition num="20.1.3">
        <p>
          &mdash; Assume <M>{String.raw`X`}</M> is projective. For fixed <M>{String.raw`\sF`}</M>,
          the intersection product <M>{String.raw`(\sL_1 \cdots \sL_n \cdot \sF)`}</M> is a symmetric
          multilinear function of the <M>{String.raw`\sL_1`}</M>, ..., <M>{String.raw`\sL_n`}</M>.
        </p>
      </Proposition>

      <p>
        Proposition 20.1.3 is actually true with &ldquo;projective&rdquo; replaced by
        &ldquo;proper&rdquo;, see <Cite k="Kl1" at="Prop. 2" /> or{' '}
        <Cite k="Ko1" at="Prop. VI.2.7" />. Unlike most extensions to the proper case, this is not
        just an application of Chow&rsquo;s Lemma. It involves a different approach, involving a
        beautiful trick called <C id="devissage">d&eacute;vissage</C>.
      </p>

      <Proof>
        <p>
          Symmetry is clear. By Exercise 20.1.D, we may assume that <M>{String.raw`k`}</M> is
          infinite (e.g., <C id="algebraically-closed-field">algebraically closed</C>). We now prove
          the result by induction on <M>{String.raw`n`}</M>.
        </p>

        <Exercise num="20.1.E" title="base case">
          <p>
            Prove the result when <M>{String.raw`n = 1`}</M>. Hint: Exercise 18.4.S. (In fact, you
            can take the base case to be <M>{String.raw`n = 0`}</M>, if this doesn&rsquo;t confuse
            you.)
          </p>
        </Exercise>

        <p>
          We now assume the result for smaller values of <M>{String.raw`n`}</M>. We use a trick. We
          wish to show that (for arbitrary <M>{String.raw`\sL_1, \sL_1', \sL_2, \ldots, \sL_n`}</M>),
        </p>

        <EqTag tag="20.1.3.1">{String.raw`(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF) + (\sL_1' \cdot \sL_2 \cdots \sL_n \cdot \sF) - ((\sL_1 \otimes \sL_1') \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</EqTag>

        <p>is <M>{String.raw`0`}</M>.</p>

        <Exercise num="20.1.F">
          <p>Rewrite (20.1.3.1) as</p>
          <EqTag tag="20.1.3.2">{String.raw`(\sL_1 \cdot \sL_1' \cdot \sL_2 \cdots \sL_n \cdot \sF).`}</EqTag>
          <p>
            (There are now <M>{String.raw`n + 1`}</M> line bundles appearing in the product, but this
            does not contradict the definition of the intersection product, as{' '}
            <M>{String.raw`\dim \Supp \sF \leq n < n+1`}</M>.)
          </p>
        </Exercise>

        <Exercise num="20.1.G">
          <p>
            Use the inductive hypothesis to show that (20.1.3.1) is <M>{String.raw`0`}</M> if{' '}
            <M>{String.raw`\sL_n \iso \sO(D)`}</M> for <M>{String.raw`D`}</M> an effective Cartier
            divisor missing the associated points of <M>{String.raw`\sF`}</M>.
          </p>
        </Exercise>

        <p>
          In particular, if <M>{String.raw`\sL_n`}</M> is <C id="very-ample">very ample</C>, then
          (20.1.3.1) is <M>{String.raw`0`}</M>, as Exercise 18.6.A shows that there exists a section
          of <M>{String.raw`\sL_n`}</M> missing the associated points of <M>{String.raw`\sF`}</M>.
        </p>

        <p>
          By the symmetry of its incarnation as (20.1.3.2), expression (20.1.3.1) vanishes if{' '}
          <M>{String.raw`\sL_1`}</M> is very ample. Let <M>{String.raw`\mathscr{A}`}</M> and{' '}
          <M>{String.raw`\mathscr{B}`}</M> be any two very ample line bundles on{' '}
          <M>{String.raw`X`}</M>. Then by substituting{' '}
          <M>{String.raw`\sL_1 = \mathscr{B}`}</M> and{' '}
          <M>{String.raw`\sL_1' = \mathscr{A} \otimes \mathscr{B}^\vee`}</M>, using the vanishing of
          (20.1.3.1), we have
        </p>

        <EqTag tag="20.1.3.3">{String.raw`(\mathscr{A} \otimes \mathscr{B}^\vee \cdot \sL_2 \cdots \sL_n \cdot \sF) = (\mathscr{A} \cdot \sL_2 \cdots \sL_n \cdot \sF) - (\mathscr{B} \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</EqTag>

        <p>
          Both summands on the right side of (20.1.3.3) are linear in <M>{String.raw`\sL_n`}</M>, so
          the same is true of the left side. But by Exercise 16.6.F, any invertible sheaf on{' '}
          <M>{String.raw`X`}</M> may be written in the form{' '}
          <M>{String.raw`\mathscr{A} \otimes \mathscr{B}^\vee`}</M> (&ldquo;as the difference of two
          very amples&rdquo;), so <M>{String.raw`(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</M> is
          linear in <M>{String.raw`\sL_n`}</M>, and thus (by symmetry) in each of the{' '}
          <M>{String.raw`\sL_i`}</M>. (An interesting feature of this argument is that we intended to
          show linearity in <M>{String.raw`\sL_1`}</M>, and ended up showing linearity in{' '}
          <M>{String.raw`\sL_n`}</M>.)
        </p>
      </Proof>

      <p>We have an added bonus arising from the proof.</p>

      <Exercise num="20.1.H">
        <p>
          Suppose <M>{String.raw`X`}</M> is projective. Show that if{' '}
          <M>{String.raw`\dim \Supp \sF < n + 1`}</M>, and{' '}
          <M>{String.raw`\sL_1, \sL_1', \sL_2, \ldots, \sL_n`}</M> are invertible sheaves on{' '}
          <M>{String.raw`X`}</M>, then (20.1.3.2) vanishes. In other words, the intersection product
          of <M>{String.raw`n + 1`}</M> invertible sheaves with a coherent sheaf{' '}
          <M>{String.raw`\sF`}</M> vanishes if the <M>{String.raw`\dim \Supp \sF < n + 1`}</M>. (In
          fact, the result holds with &ldquo;projective&rdquo; replaced by &ldquo;proper&rdquo;, as
          the results it relies on hold in this greater generality.)
        </p>
      </Exercise>

      <Proposition num="20.1.4">
        <p>
          &mdash; Suppose <M>{String.raw`X`}</M> is projective. The intersection product depends only
          on the <C id="numerical-equivalence">numerical equivalence</C> classes of the{' '}
          <M>{String.raw`\sL_i`}</M>.
        </p>
      </Proposition>

      <p>
        (Numerical equivalence was defined in &sect;18.4.10.) Again, the result remains true with
        &ldquo;projective&rdquo; replaced by &ldquo;proper&rdquo;. But in the proof here, we use the
        fact that every line bundles is the difference two very ample line bundles in both the proof
        of Proposition 20.1.3 and in the proof of Proposition 20.1.4 itself. For the proof of the
        Proposition in the proper case, see <Cite k="FGIKNV" at="Prop. B.20" />.
      </p>

      <Proof>
        <p>
          Suppose <M>{String.raw`\sL_1`}</M> is numerically equivalent to{' '}
          <M>{String.raw`\sL_1'`}</M>, and <M>{String.raw`\sL_2`}</M>, ...,{' '}
          <M>{String.raw`\sL_n`}</M>, and <M>{String.raw`\sF`}</M> are arbitrary. We wish to show
          that{' '}
          <M>{String.raw`(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF) = (\sL_1' \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</M>.
          By Exercise 20.1.D, we may assume that <M>{String.raw`k`}</M> is infinite (e.g.,
          algebraically closed). We proceed by induction on <M>{String.raw`n`}</M>. The case{' '}
          <M>{String.raw`n = 1`}</M> follows from Exercise 18.4.S. We assume that{' '}
          <M>{String.raw`n > 1`}</M>, and assume the result for &ldquo;smaller{' '}
          <M>{String.raw`n`}</M>&rdquo;. By multilinearity of the intersection product, and the fact
          that each <M>{String.raw`\sL_n`}</M> maybe written as the &ldquo;difference&rdquo; of two
          very ample invertible sheaves (Exercise 16.6.F), it suffices to prove the result in the
          case when <M>{String.raw`\sL_n`}</M> is very ample. We may then write{' '}
          <M>{String.raw`\sL_n = \sO(D)`}</M>, where <M>{String.raw`D`}</M> is an effective Cartier
          divisor missing the associated points of <M>{String.raw`\sF`}</M> (Exercise 18.6.A). Then
        </p>

        <MD>{String.raw`\begin{aligned}
(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF)
 &= (\sL_1 \cdot \sL_2 \cdots \sL_{n-1} \cdot \sF|_D) &&\text{(Exercise 20.1.C)} \\
 &= (\sL_1' \cdot \sL_2 \cdots \sL_{n-1} \cdot \sF|_D) &&\text{(inductive hyp.)} \\
 &= (\sL_1' \cdot \sL_2 \cdots \sL_n \cdot \sF) &&\text{(Exercise 20.1.C).}
\end{aligned}`}</MD>
      </Proof>

      <p>
        <RunIn>20.1.5. Asymptotic Riemann-Roch.</RunIn>
      </p>

      <p>
        If <M>{String.raw`Y`}</M> is a proper curve,{' '}
        <M>{String.raw`\chi(Y, \sL^{\otimes m}) = m \deg_Y \sL + \chi(Y, \sO_Y)`}</M> (see
        (18.4.4.1)) is a linear polynomial in <M>{String.raw`m`}</M>, whose leading term is an
        intersection product. This generalizes as follows.
      </p>

      <Exercise num="20.1.I" title="Asymptotic Riemann-Roch">
        <p>
          Suppose <M>{String.raw`X`}</M> is projective. (As usual, the result will remain true with
          &ldquo;projective&rdquo; replaced by &ldquo;proper&rdquo;.) Suppose{' '}
          <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M> with{' '}
          <M>{String.raw`\dim \Supp \sF \leq n`}</M>, and <M>{String.raw`\sL`}</M> is a{' '}
          <C id="line-bundle">line bundle</C> on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\chi(X, \sL^{\otimes m} \otimes \sF)`}</M> is a polynomial in{' '}
          <M>{String.raw`m`}</M> of degree at most <M>{String.raw`n`}</M>. Show that the coefficient
          of <M>{String.raw`m^n`}</M> in this polynomial (the &ldquo;leading term&rdquo;) is{' '}
          <M>{String.raw`(\sL^n \cdot \sF)/n!`}</M>. Hint: Exercise 20.1.H implies that{' '}
          <M>{String.raw`(\sL^{n+1} \cdot (\sL^{\otimes i} \otimes \sF)) = 0`}</M>. (Careful with
          this notation: <M>{String.raw`\sL^{n+1}`}</M> doesn&rsquo;t mean{' '}
          <M>{String.raw`\sL^{\otimes(n+1)}`}</M>, it means{' '}
          <M>{String.raw`\sL \cdot \sL \cdots \sL`}</M> with <M>{String.raw`n + 1`}</M> factors.)
          Expand this out using (20.1.1.1) to get a recursion for{' '}
          <M>{String.raw`\chi(X, \sL^{\otimes m} \otimes \sF)`}</M>. Your argument may resemble the
          proof of polynomiality of the Hilbert polynomial, Theorem 18.6.1, so you may find further
          hints there. Exercise 18.6.C in particular might help.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the intersection number fall out of the leading term">
        <p>
          This is the mechanism that makes the whole chapter tick. The intersection number is not
          really a count of points; it is the top coefficient of a polynomial that measures how fast
          the cohomology of <M>{String.raw`\sL^{\otimes m} \otimes \sF`}</M> grows. Divide{' '}
          <M>{String.raw`\chi`}</M> by <M>{String.raw`m^n/n!`}</M> and push{' '}
          <M>{String.raw`m`}</M> outwards: the lower-order coefficients are ground away, and what
          remains is <M>{String.raw`(\sL^n \cdot \sF)`}</M>.
        </p>
        <AsymptoticRRWidget />
      </Expand>

      <p>
        We know all the coefficients of this polynomial if <M>{String.raw`X`}</M> is a curve, by{' '}
        <C id="riemann-roch">Riemann-Roch</C> (see (18.4.4.1)), or basically by definition. We will
        know/interpret all the coefficients if <M>{String.raw`X`}</M> is a{' '}
        <C id="regular-scheme">regular</C> projective surface and <M>{String.raw`\sF`}</M> is an
        invertible sheaf when we prove Riemann-Roch for surfaces (Exercise 20.2.B(b)). To understand
        the general case, we need the theory of <C id="chern-class">Chern classes</C>. The result is
        the Hirzebruch-Riemann-Roch Theorem, which can be further generalized to the celebrated
        Grothendieck-Riemann-Roch Theorem (see <Cite k="F" at="§15.2" />).
      </p>

      <Exercise num="20.1.J" title="the projection formula">
        <p>
          Suppose <M>{String.raw`\pi: X_1 \to X_2`}</M> is a (projective){' '}
          <C id="morphism-of-schemes">morphism</C> of{' '}
          <C id="integral-scheme">integral</C> projective schemes (over a field{' '}
          <M>{String.raw`k`}</M>) of the same dimension <M>{String.raw`n`}</M>, and{' '}
          <M>{String.raw`\sL_1`}</M>, ..., <M>{String.raw`\sL_n`}</M> are invertible sheaves on{' '}
          <M>{String.raw`X_2`}</M>. Show that
        </p>
        <MD>{String.raw`(\pi^* \sL_1 \cdots \pi^* \sL_n) = \deg(X_1/X_2)(\sL_1 \cdots \sL_n).`}</MD>
        <p>
          (The first intersection is on <M>{String.raw`X_1`}</M>, and the second is on{' '}
          <M>{String.raw`X_2`}</M>.) Hint: Let <M>{String.raw`d = \deg \pi`}</M>, and assume{' '}
          <M>{String.raw`d > 0`}</M>. (Deal with the case where <M>{String.raw`\pi`}</M> is not{' '}
          <C id="dominant-morphism">dominant</C> separately, so <M>{String.raw`d = 0`}</M> by
          convention, using <C id="chevalleys-theorem">Chevalley&rsquo;s Theorem</C> 7.4.2.) Argue
          that by the multilinearity of the intersection product, it suffices to deal with the case
          where the <M>{String.raw`\sL_i`}</M> are very ample. Then choose sections of each{' '}
          <M>{String.raw`\sL_i`}</M>, all of whose intersections lie in an open subset{' '}
          <M>{String.raw`U`}</M> where <M>{String.raw`\pi`}</M> has &ldquo;genuine degree{' '}
          <M>{String.raw`d`}</M>&rdquo;. To find <M>{String.raw`U`}</M>: first use Exercise 9.3.G to
          find a <C id="dense-open-subset">dense open subset</C>{' '}
          <M>{String.raw`U' \subset X_2`}</M> over which <M>{String.raw`\pi`}</M> is{' '}
          <C id="finite-morphism">finite</C>. Then use Useful Exercise 13.7.F to show that there
          exists a dense open subset <M>{String.raw`U \subset U'`}</M> on which{' '}
          <M>{String.raw`\pi_* \sO`}</M> is a{' '}
          <C id="locally-free-sheaf">locally free sheaf</C> of rank <M>{String.raw`d`}</M>. In the
          &ldquo;flatness&rdquo; language of Chapter 24, you are
          showing that there is a dense open subset <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`X_2`}</M> over which <M>{String.raw`\pi`}</M> is finite and{' '}
          <C id="flat-morphism">flat</C> (and hence has &ldquo;constant degree&rdquo;, see Remark
          24.4.8). (As usual, the result holds with &ldquo;projective&rdquo; replaced with
          &ldquo;proper&rdquo;; see <Cite k="Ko1" at="Prop. VI.2.11" />.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Why a degree-d cover multiplies everything by d">
        <p>
          The projection formula is the statement that intersection numbers are &ldquo;linear over
          the base&rdquo;. The hint tells you where the content is: you must arrange the divisors so
          that all the intersection happens over the open set where{' '}
          <M>{String.raw`\pi`}</M> genuinely is a <M>{String.raw`d`}</M>-sheeted cover. Off that
          set, sheets can collide or disappear, and the count would be wrong.
        </p>
        <ProjectionFormulaWidget />
      </Expand>

      <p>
        <RunIn>20.1.6. Remark: A more general projection formula.</RunIn> Suppose{' '}
        <M>{String.raw`\pi: X_1 \to X_2`}</M> is a proper morphism of proper varieties, and{' '}
        <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X_1`}</M> with{' '}
        <M>{String.raw`\dim \Supp \sF \leq n`}</M> (so{' '}
        <M>{String.raw`\dim \Supp \pi_* \sF \leq n`}</M>, using Exercise 11.2.C). Suppose also that{' '}
        <M>{String.raw`\sL_1`}</M>, ..., <M>{String.raw`\sL_n`}</M> are invertible sheaves on{' '}
        <M>{String.raw`X_2`}</M>. Then
      </p>

      <MD>{String.raw`(\pi^* \sL_1 \cdots \pi^* \sL_n \cdot \sF) = (\sL_1 \cdots \sL_n \cdot \pi_* \sF).`}</MD>

      <p>
        This is also called the <strong>projection formula</strong> (and generalizes, in a nonobvious
        way, Exercise 20.1.J). Proofs are given in <Cite k="FGIKNV" at="B.15" /> and{' '}
        <Cite k="Ko1" at="Prop. VI.2.11" />. Because we won&rsquo;t use this version of the
        projection formula, we do not give a proof here.
      </p>

      <Exercise num="20.1.K" title="intersecting with ample line bundles">
        <p>
          Suppose <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-variety, and{' '}
          <M>{String.raw`\sL`}</M> is an <C id="ample-line-bundle">ample line bundle</C> on{' '}
          <M>{String.raw`X`}</M>. Show that for any subvariety <M>{String.raw`Y`}</M> of{' '}
          <M>{String.raw`X`}</M> of dimension <M>{String.raw`n`}</M>,{' '}
          <M>{String.raw`(\sL^n \cdot Y) > 0`}</M>. (Hint: use Proposition 20.1.3 and Theorem 16.6.2
          to reduce to the case where <M>{String.raw`\sL`}</M> is very ample. Then show that{' '}
          <M>{String.raw`(\sL^n \cdot Y) = \deg Y`}</M> in the embedding into projective space
          induced by the <C id="linear-series">linear series</C> <M>{String.raw`|\sL|`}</M>.)
        </p>
      </Exercise>

      <p>
        The Nakai-Moishezon criterion (Theorem 20.4.1) states that this characterizes ampleness.
      </p>

      <p>
        <RunIn>
          20.1.7. ⋆⋆Cohomological interpretation in the complex projective case, generalizing
          Exercise 18.4.G and &sect;18.6.4.
        </RunIn>{' '}
        If <M>{String.raw`k = \C`}</M>, we can interpret{' '}
        <M>{String.raw`(\sL_1 \cdots \sL_n \cdot Y)`}</M> as the degree of
      </p>

      <EqTag tag="20.1.7.1">{String.raw`c_1((\sL_1)_{\mathrm{an}}) \cup \cdots \cup c_1((\sL_n)_{\mathrm{an}}) \cap [Y_{\mathrm{an}}]`}</EqTag>

      <p>
        in <M>{String.raw`H_0(Y_{\mathrm{an}}, \Z)`}</M>. (Recall{' '}
        <C id="first-chern-class">
          <M>{String.raw`c_1((\sL_i)_{\mathrm{an}}) \in H^2(X_{\mathrm{an}}, \Z)`}</M>
        </C>
        , as discussed in Exercise 18.4.G.) One way of proving this is to use multilinearity of both
        the intersection product and (20.1.7.1) to reduce to the case where the{' '}
        <M>{String.raw`\sL_n`}</M> is very ample, so <M>{String.raw`\sL_n \iso \sO(D)`}</M>, where{' '}
        <M>{String.raw`D`}</M> restricts to an effective Cartier divisor <M>{String.raw`E`}</M> on{' '}
        <M>{String.raw`Y`}</M>. Then show that if <M>{String.raw`\sL`}</M> is an{' '}
        <C id="analytification">analytic</C> line bundle on{' '}
        <M>{String.raw`Y_{\mathrm{an}}`}</M> with nonzero section{' '}
        <M>{String.raw`E_{\mathrm{an}}`}</M>, then{' '}
        <M>{String.raw`c_1(\sL) \cap [Y_{\mathrm{an}}] = [E_{\mathrm{an}}]`}</M>. Finally, use
        induction on <M>{String.raw`n`}</M> and Exercise 20.1.C.
      </p>

      <p>
        <RunIn>20.1.8. Important remark: additive notation for line bundles.</RunIn> There is a
        standard, useful, but confusing convention suggested by the multilinearity of the
        intersection product: <em>we write tensor product of invertible sheaves additively.</em> This
        is convenient for working with multilinearity. (Some people try to avoid confusion by using{' '}
        <C id="divisor">divisors</C> rather than line bundles, as we add divisors when we
        &ldquo;multiply&rdquo; the corresponding line bundles. This is psychologically helpful, but
        may add more confusion, as one then has to worry about the whether and why and how and when
        line bundles correspond to divisors.) We will use this, for example, in Exercises
        20.2.B&ndash;20.2.G, &sect;20.2.10, and &sect;20.4.
      </p>

      <Expand kind="widget" title="Flip between the two notations until both read fluently">
        <p>
          This is the single most common source of confusion in the rest of the chapter, so it is
          worth a minute of deliberate practice. Nothing mathematical changes: the group{' '}
          <M>{String.raw`\Pic X`}</M> is the same group, only its operation sign moves.
        </p>
        <AdditiveNotationWidget />
      </Expand>
    </Section>
  )
}
