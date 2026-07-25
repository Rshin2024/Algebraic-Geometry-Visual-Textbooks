import {
  Section, M, MD, EqTag, C, Expand, Exercise, Definition, Theorem, Remark, Aside,
  Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  LocalMultiplicityWidget, IntersectionFormWidget, BlowUpPencilWidget,
  FibreSelfIntersectionWidget, HirzebruchConeWidget, HodgeIndexWidget,
  SurfaceRRWidget,
} from './widgets'

export default function S2002() {
  return (
    <Section num="20.2" title="Intersection theory on a surface">
      <p>
        We now apply the general machinery of <Ref to="/ch20#s20.1">&sect;20.1</Ref> to the case of a
        regular projective surface <M>{String.raw`X`}</M>. (What matters is that{' '}
        <M>{String.raw`X`}</M> is <C id="noetherian-scheme">Noetherian</C> and{' '}
        <C id="factorial">factorial</C>, so{' '}
        <C id="picard-group"><M>{String.raw`\Pic X`}</M></C> &rarr;{' '}
        <C id="class-group"><M>{String.raw`\mathrm{Cl}\, X`}</M></C> is an isomorphism,
        Proposition 14.2.10. Recall that regular schemes are factorial by the
        Auslander-Buchsbaum Theorem 12.8.5.)
      </p>

      <Exercise num="20.2.A" title="exercise/definition">
        <p>
          Suppose <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> are effective divisors (i.e.,
          curves) on <M>{String.raw`X`}</M>.
        </p>
        <p>(a) Show that</p>
        <EqTag tag="20.2.0.1">{String.raw`\deg_C \sO_X(D)|_C`}</EqTag>
        <EqTag tag="20.2.0.2">{String.raw`= (\sO(C) \cdot \sO(D) \cdot X)`}</EqTag>
        <EqTag tag="20.2.0.3">{String.raw`= \deg_D \sO_X(C)|_D.`}</EqTag>
        <p>
          We call this the{' '}
          <strong><C id="intersection-number">intersection number</C></strong> of{' '}
          <M>{String.raw`C`}</M> and{' '}
          <M>{String.raw`D`}</M>, and denote it <M>{String.raw`C \cdot D`}</M>.
        </p>
        <p>
          (b) If <M>{String.raw`C`}</M> does not contain any associated point of{' '}
          <M>{String.raw`D`}</M> (so in particular, if <M>{String.raw`C`}</M> and{' '}
          <M>{String.raw`D`}</M> have no components in common), show that
        </p>
        <EqTag tag="20.2.0.4">{String.raw`C \cdot D = h^0(C \cap D, \sO_{C \cap D})`}</EqTag>
        <p>
          where <M>{String.raw`C \cap D`}</M> is the{' '}
          <C id="scheme-theoretic-intersection">scheme-theoretic intersection</C> of{' '}
          <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> on <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <Remark num="20.2.1">
        <p>
          In particular, if <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> have no{' '}
          <C id="irreducible-component">irreducible component</C> in common, then{' '}
          <M>{String.raw`C \cdot D \geq 0`}</M>. This means that we cannot hope to understand
          intersection numbers using moving lemmas as in topology &mdash; if we have some irreducible
          curve <M>{String.raw`E`}</M> with <M>{String.raw`E^2 < 0`}</M>, we cannot
          &ldquo;move&rdquo; <M>{String.raw`E`}</M> to something (call if <M>{String.raw`F`}</M>)
          &ldquo;equivalent&rdquo; to <M>{String.raw`E`}</M>, to compute{' '}
          <M>{String.raw`E \cdot E`}</M> as <M>{String.raw`E \cdot F`}</M>.
        </p>
      </Remark>

      <Aside num="20.2.2" title="important">
        <p>
          The hypothesis in Exercise 20.2.A(b), that <M>{String.raw`C`}</M> not contain any
          associated point of <M>{String.raw`D`}</M>, is somewhat of a red herring. In fact,{' '}
          <M>{String.raw`D`}</M> can never have any <C id="embedded-point">embedded points</C>, as we
          will see in &sect;26.2.5 when discussing{' '}
          <C id="cohen-macaulay">Cohen-Macaulay</C> rings. (More generally, we will see that local{' '}
          <C id="complete-intersection">complete intersections</C> have no embedded points &mdash;
          this should help motivate you to learn about Cohen-Macaulayness.) The case of{' '}
          <M>{String.raw`\A^2`}</M> (and hence <M>{String.raw`\P^2`}</M>) can be done by hand
          (Exercise 5.5.I).
        </p>
        <p>
          Thus the hypothesis in Exercise 20.2.A(b) can be replaced by the more simple &ldquo;
          <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> have no common components&rdquo;.
        </p>
      </Aside>

      <p>
        <RunIn>20.2.3. Advantages and disadvantages.</RunIn> We thus have four descriptions of the
        intersection number (20.2.0.1)&ndash;(20.2.0.4), each with advantages and disadvantages. The{' '}
        <C id="euler-characteristic">Euler characteristic</C> description (20.2.0.2) is remarkably
        useful (for example, in the exercises below), but the geometry is obscured. The definition{' '}
        <M>{String.raw`\deg_C \sO_X(D)|_C`}</M>, (20.2.0.1), is not obviously symmetric in{' '}
        <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M>. The definition{' '}
        <M>{String.raw`h^0(C \cap D, \sO_{C \cap D})`}</M>, (20.2.0.4), is clearly local &mdash; to
        each point of <M>{String.raw`C \cap D`}</M>, we have a vector space. For example, we know
        that in <M>{String.raw`\A^2_k`}</M>, <M>{String.raw`y - x^2 = 0`}</M> meets the{' '}
        <M>{String.raw`x`}</M>-axis with multiplicity <M>{String.raw`2`}</M>, because{' '}
        <M>{String.raw`h^0`}</M> of the scheme-theoretic intersection{' '}
        <M>{String.raw`(k[x,y]/(y - x^2, y))`}</M> has dimension <M>{String.raw`2`}</M>. (This{' '}
        <M>{String.raw`h^0`}</M> is also the{' '}
        <C id="length-of-a-module">length</C> of the dimension <M>{String.raw`0`}</M> scheme, whose
        definition you may be able to figure out given Definition 18.4.7 of the length of a module.
        But we won&rsquo;t use this terminology.)
      </p>

      <Expand kind="widget" title="A length-2 intersection that refuses to change">
        <p>
          The book&rsquo;s little example is worth doing with your hands, because it is the whole
          reason intersection numbers are numbers and not just point counts. Slide the line{' '}
          <M>{String.raw`y = c`}</M> across the parabola: two transverse points become one tangential
          point and then nothing at all over <M>{String.raw`\R`}</M>, while{' '}
          <M>{String.raw`h^0(\sO_{C \cap D})`}</M> sits at <M>{String.raw`2`}</M> the entire time.
          Description (20.2.0.4) is what makes this visible; description (20.2.0.2) is what makes it
          easy to prove.
        </p>
        <LocalMultiplicityWidget />
      </Expand>

      <p>
        By Proposition 20.1.3, the intersection number induces a bilinear{' '}
        <strong>intersection form</strong>
      </p>

      <EqTag tag="20.2.3.1">{String.raw`\Pic X \times \Pic X \to \Z.`}</EqTag>

      <p>
        By Asymptotic Riemann-Roch (Exercise 20.1.I), <M>{String.raw`\chi(X, \sO(nD))`}</M> is a
        quadratic polynomial in <M>{String.raw`n`}</M>.
      </p>

      <p>
        <RunIn>20.2.4.</RunIn> You can verify that Exercise 20.2.A recovers B&eacute;zout&rsquo;s
        Theorem for plane curves (see Exercise 18.6.K), using{' '}
        <M>{String.raw`\chi(\P^2, \sO(n)) = (n+2)(n+1)/2`}</M> (from Theorem 18.1.3), and the fact
        that effective Cartier divisors on <M>{String.raw`\P^2_k`}</M> have no embedded points
        (Exercise 5.5.I).
      </p>

      <p>
        Before getting to a number of interesting explicit examples, we derive a couple of
        fundamental theoretical facts.
      </p>

      <Exercise num="20.2.B">
        <p>
          Assuming <C id="serre-duality">Serre duality</C> for <M>{String.raw`X`}</M> (Theorem
          18.5.1), prove the following for a <C id="smoothness">smooth</C> projective surface{' '}
          <M>{String.raw`X`}</M>. (We are mixing divisor and invertible sheaf notation, as described
          in Remark 20.1.8, so be careful. Here <M>{String.raw`K_X`}</M> is a divisor corresponding
          to <C id="canonical-bundle"><M>{String.raw`\omega_X`}</M></C>.)
        </p>
        <p>
          (a) (sometimes called the <C id="adjunction-formula"><em>adjunction formula</em></C>){' '}
          <M>{String.raw`C \cdot (K_X + C) = 2p_a(C) - 2`}</M> for any curve{' '}
          <M>{String.raw`C \subset X`}</M>. Hint: compute{' '}
          <M>{String.raw`(C \cdot (-K_X - C)`}</M> instead. (See Exercise 21.5.B and &sect;30.4 for
          other versions of the adjunction formula.)
        </p>
        <p>(b) (Riemann-Roch for surfaces)</p>
        <MD>{String.raw`\chi(X, \sO_X(D)) = D \cdot (D - K_X)/2 + \chi(X, \sO_X)`}</MD>
        <p>
          for any <C id="weil-divisor">Weil divisor</C> <M>{String.raw`D`}</M> (cf. Riemann-Roch for
          curves, Exercise 18.4.B).
        </p>
      </Exercise>

      <Expand kind="widget" title="Riemann-Roch for surfaces, run on real numbers">
        <p>
          Exercise 20.2.B is the moment the machinery of{' '}
          <Ref to="/ch20#s20.1">&sect;20.1</Ref> starts paying rent: two intersection numbers,{' '}
          <M>{String.raw`D^2`}</M> and <M>{String.raw`D \cdot K_X`}</M>, determine both the Euler
          characteristic of <M>{String.raw`\sO_X(D)`}</M> and the arithmetic genus of{' '}
          <M>{String.raw`D`}</M>. The widget below runs both formulas on the two surfaces of
          &sect;20.2.5 (whose intersection matrices you are about to establish), so you can watch
          familiar answers &mdash; <M>{String.raw`(a+1)(b+1)`}</M>,{' '}
          <M>{String.raw`(a-1)(a-2)/2`}</M> &mdash; drop out of pure lattice arithmetic.
        </p>
        <SurfaceRRWidget />
      </Expand>

      <p>
        <RunIn>
          20.2.5. Two explicit examples: <M>{String.raw`\P^1 \times \P^1`}</M> and{' '}
          <M>{String.raw`\mathrm{Bl}_p \P^2`}</M>.
        </RunIn>
      </p>

      <Exercise num="20.2.C" title="X = P¹ × P¹">
        <p>
          Recall from Exercise 14.2.O that{' '}
          <M>{String.raw`\Pic(\P^1 \times \P^1) = \Z\ell \times \Z m`}</M>, where{' '}
          <M>{String.raw`\ell`}</M> is the curve <M>{String.raw`\P^1 \times \{0\}`}</M> and{' '}
          <M>{String.raw`m`}</M> is the curve <M>{String.raw`\{0\} \times \P^1`}</M>. Show that the
          intersection form (20.2.3.1) is given by{' '}
          <M>{String.raw`\ell \cdot \ell = m \cdot m = 0`}</M>,{' '}
          <M>{String.raw`\ell \cdot m = 1`}</M>. (Hint: You can compute the cohomology groups of line
          bundles on <M>{String.raw`\P^1 \times \P^1`}</M> using Exercise 18.3.3, but it is much
          faster to use Exercise 20.2.A(b).) What is the class of the{' '}
          <C id="diagonal-morphism">diagonal</C> in <M>{String.raw`\P^1 \times \P^1`}</M> in terms of
          these generators?
        </p>
      </Exercise>

      <Exercise num="20.2.D" title="the blown up projective plane">
        <p>
          (You needn&rsquo;t have read Chapter 22 to do this exercise!) Let{' '}
          <M>{String.raw`X = \mathrm{Bl}_p \P^2`}</M> be the{' '}
          <C id="blow-up">blow-up</C> of <M>{String.raw`\P^2_k`}</M> at a{' '}
          <M>{String.raw`k`}</M>-valued point (the origin, say) <M>{String.raw`p`}</M> &mdash; see
          Exercise 9.3.F, which describes the blow-up of <M>{String.raw`\A^2_k`}</M>, and
          &ldquo;compactify&rdquo;. Interpret <M>{String.raw`\Pic X`}</M> as generated (as an{' '}
          <C id="abelian-group">abelian group</C>) by <M>{String.raw`\ell`}</M> and{' '}
          <M>{String.raw`e`}</M>, where <M>{String.raw`\ell`}</M> is a line not passing through the
          origin, and <M>{String.raw`e`}</M> is the{' '}
          <C id="exceptional-divisor">exceptional divisor</C>. Show that the intersection form
          (20.2.3.1) is given by <M>{String.raw`\ell \cdot \ell = 1`}</M>,{' '}
          <M>{String.raw`e \cdot e = -1`}</M>, and <M>{String.raw`\ell \cdot e = 0`}</M>. Hence show
          that <M>{String.raw`\Pic X \iso \Z\ell \times \Z e`}</M> (as promised in the aside in
          Exercise 14.2.P). In particular, the exceptional divisor has negative self-intersection.
          (This exercise will be generalized in &sect;22.4.13.)
        </p>
      </Exercise>

      <p>
        <RunIn>20.2.6. Hint.</RunIn> Here is a possible hint to get the intersection form in Exercise
        20.2.D. The scheme-theoretic preimage in <M>{String.raw`\mathrm{Bl}_p \P^2`}</M> of a line
        through the origin is the scheme-theoretic union of the exceptional divisor{' '}
        <M>{String.raw`e`}</M> and the &ldquo;proper transform&rdquo; <M>{String.raw`m`}</M> of the
        line through the origin. Show that <M>{String.raw`\ell = e + m`}</M> in{' '}
        <M>{String.raw`\Pic(\mathrm{Bl}_p \P^2)`}</M> (writing the Picard group operation additively,
        cf. Remark 20.1.8). Show that <M>{String.raw`\ell \cdot m = e \cdot m = 1`}</M> and{' '}
        <M>{String.raw`m \cdot m = 0`}</M>.
      </p>

      <Expand kind="widget" title="Two lattices, four bases, one calculator">
        <p>
          Exercises 20.2.C and 20.2.D each hand you a rank-two lattice with a symmetric form. Almost
          everything that follows in this section &mdash; which classes are effective, which are nef,
          why the two surfaces are not isomorphic &mdash; is a computation in one of these two
          matrices. It is worth getting fluent enough that{' '}
          <M>{String.raw`(a\ell + be)^2 = a^2 - b^2`}</M> is reflex rather than arithmetic.
        </p>
        <IntersectionFormWidget />
      </Expand>

      <Expand kind="widget" title="What the blow-up actually does to the pencil">
        <p>
          Hint 20.2.6 is the geometric heart of Exercise 20.2.D: the preimage of a line through{' '}
          <M>{String.raw`p`}</M> is <em>not</em> irreducible &mdash; it is{' '}
          <M>{String.raw`e`}</M> together with the proper transform{' '}
          <M>{String.raw`m`}</M>. Once you believe <M>{String.raw`\ell = e + m`}</M>, the negative
          self-intersection of <M>{String.raw`e`}</M> is forced: two distinct proper transforms are
          disjoint, so <M>{String.raw`0 = m \cdot m = (\ell - e)^2 = 1 + e \cdot e`}</M>.
        </p>
        <BlowUpPencilWidget />
      </Expand>

      <Definition num="20.2.7" title="(−1)-curve">
        <p>
          Notice that the exceptional divisor <M>{String.raw`e`}</M> has self-intersection{' '}
          <M>{String.raw`-1`}</M>. We will see more generally in Exercise 22.4.O that this is the
          case for all exceptional divisors of blow-ups of smooth surfaces (over{' '}
          <M>{String.raw`k`}</M>) blown up at a <M>{String.raw`k`}</M>-valued point. We give such
          curves a name. If <M>{String.raw`X`}</M> is a surface over <M>{String.raw`k`}</M>, and{' '}
          <M>{String.raw`C \subset X`}</M> is a curve in <M>{String.raw`X`}</M> consisting of smooth
          points, with <M>{String.raw`C \iso \P^1_k`}</M>, and{' '}
          <M>{String.raw`C \cdot C = -1`}</M>, we say that <M>{String.raw`C`}</M> is a{' '}
          <strong><C id="minus-one-curve">(−1)-curve</C></strong>. (Once we know more, we will be
          able to restate &ldquo;<M>{String.raw`C \cdot C = -1`}</M>&rdquo; as &ldquo;
          <M>{String.raw`C`}</M> has <C id="normal-bundle">normal bundle</C>{' '}
          <M>{String.raw`\sO(-1)`}</M>&rdquo;: combine Exercise 21.2.H with Exercise 20.2.A(a).)
        </p>
      </Definition>

      <Exercise num="20.2.E">
        <p>
          Show that the blown up projective plane <M>{String.raw`\mathrm{Bl}_p \P^2`}</M> in Exercise
          20.2.D is not isomorphic to <M>{String.raw`\P^1 \times \P^1`}</M>, perhaps considering
          their (isomorphic) Picard groups, and identifying which classes are effective (represented
          by effective divisors). (This is an example of a pair of smooth projective{' '}
          <C id="birational">birational</C> surfaces that have isomorphic Picard groups, but which
          are not isomorphic. This exercise shows that <M>{String.raw`\mathbb{F}_0`}</M> is not
          isomorphic to <M>{String.raw`\mathbb{F}_1`}</M>. (The method and result are generalized in
          Exercise 20.2.Q.)
        </p>
      </Exercise>

      <Exercise num="20.2.F" title="cf. Exercise 18.4.X">
        <p>
          Show that the <C id="nef-cone">nef cone</C> (Exercise 18.4.W) of{' '}
          <M>{String.raw`\mathrm{Bl}_p \P^2`}</M> is generated by <M>{String.raw`\ell`}</M> and{' '}
          <M>{String.raw`m`}</M>. Hint: show that <M>{String.raw`\ell`}</M> and{' '}
          <M>{String.raw`m`}</M> are <C id="nef">nef</C>. By intersecting line bundles with the
          curves <M>{String.raw`e`}</M> and <M>{String.raw`\ell`}</M>, show that nothing outside the
          cone spanned by <M>{String.raw`\ell`}</M> and <M>{String.raw`m`}</M> is nef. (Side Remark:
          note that as in Exercise 18.4.X, linear series corresponding to the boundaries of the cone
          give &ldquo;interesting contractions&rdquo;.)
        </p>
      </Exercise>

      <Exercise num="20.2.G" title="a proper nonprojective surface">
        <p>
          Show the existence of a proper nonprojective surface over a field as follows, paralleling
          the construction of a proper nonprojective threefold in &sect;16.4.10. Take two copies of
          the blown up projective plane <M>{String.raw`\mathrm{Bl}_p \P^2`}</M>, gluing{' '}
          <M>{String.raw`\ell`}</M> on the first to <M>{String.raw`e`}</M> on the second, and{' '}
          <M>{String.raw`e`}</M> on the second to <M>{String.raw`\ell`}</M> on the first. Hint: show
          that if <M>{String.raw`\sL`}</M> is a line bundle having positive degree on each effective
          curve, then <M>{String.raw`\sL \cdot \ell > \sL \cdot e`}</M>, using{' '}
          <M>{String.raw`\ell = e + m`}</M> from Hint 20.2.6. (See &sect;19.11.11 for another example
          of a proper nonprojective surface.)
        </p>
      </Exercise>

      <p>
        <RunIn>20.2.8. Fibrations.</RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`\pi: X \to B`}</M> is a morphism from a regular projective surface to
        a regular curve and <M>{String.raw`b \in B`}</M> is a{' '}
        <C id="closed-point">closed point</C>. Let <M>{String.raw`F = \pi^* b`}</M>. Then{' '}
        <M>{String.raw`\sO_X(F) = \pi^* \sO_B(b)`}</M>, which is isomorphic to{' '}
        <M>{String.raw`\sO`}</M> on <M>{String.raw`F`}</M>. Thus{' '}
        <M>{String.raw`F \cdot F = \deg_F \sO_X(F) = 0`}</M>: &ldquo;the self-intersection of a{' '}
        <C id="fiber">fiber</C> is <M>{String.raw`0`}</M>&rdquo;. The same argument works without{' '}
        <M>{String.raw`X`}</M> being regular, so long as you phrase it properly:{' '}
        <M>{String.raw`(\pi^* \sO_X(b))^2 = 0`}</M>.
      </p>

      <Expand kind="widget" title="The one place where curves really do move">
        <p>
          Remark 20.2.1 warned that a curve of negative self-intersection can never be pushed off
          itself. A fibre is the opposite extreme: it moves in a whole one-parameter family, its
          translates are disjoint, and so its self-intersection has to be{' '}
          <M>{String.raw`0`}</M>. Watch what the algebra does when the two fibres are slid on top of
          one another &mdash; the number does not notice.
        </p>
        <FibreSelfIntersectionWidget />
      </Expand>

      <Exercise num="20.2.H">
        <p>
          Suppose <M>{String.raw`E`}</M> is an <C id="elliptic-curve">elliptic curve</C>, with origin{' '}
          <M>{String.raw`p`}</M>. On <M>{String.raw`E \times E`}</M>, let{' '}
          <M>{String.raw`\Delta`}</M> be the diagonal. By considering the
          &ldquo;difference&rdquo; map <M>{String.raw`E \times E \to E`}</M>, for which{' '}
          <M>{String.raw`\pi^*(p) = \Delta`}</M>, show that <M>{String.raw`\Delta^2 = 0`}</M>. Show
          that <M>{String.raw`N^1_{\Q}(E \times E)`}</M> has rank at least{' '}
          <M>{String.raw`3`}</M>. Show that in general for schemes <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M>,{' '}
          <M>{String.raw`\Pic X \times \Pic Y \to \Pic(X \times Y)`}</M> (defined by pulling back and
          tensoring) need not be isomorphism; the case of{' '}
          <M>{String.raw`X = Y = \P^1`}</M> is misleading.
        </p>
      </Exercise>

      <p>
        Remark: <M>{String.raw`\dim_{\Q} N^1_{\Q}(E \times E)`}</M> is always{' '}
        <M>{String.raw`3`}</M> or <M>{String.raw`4`}</M>. It is <M>{String.raw`4`}</M> if there is a
        nontrivial endomorphism from <M>{String.raw`E`}</M> to itself (i.e., not just multiplication{' '}
        <M>{String.raw`[n]`}</M> by some <M>{String.raw`n`}</M>, &sect;19.11.5, followed by a
        translation); the additional class comes from the{' '}
        <C id="graph-morphism">graph</C> of this endomorphism. (See{' '}
        <Cite k="Mu3" at="§21, App. III" /> for an introduction to the tools needed to show this.)
      </p>

      <p>
        Our next goal is to describe the self-intersection of a curve on a{' '}
        <C id="ruled-surface">ruled surface</C> (Exercise 20.2.J). To set this up, we have a useful
        preliminary result.
      </p>

      <Exercise num="20.2.I" title="the normal bundle to a section of Proj of a rank 2 vector bundle">
        <p>
          Suppose <M>{String.raw`X`}</M> is a scheme, and and <M>{String.raw`\mathscr{V}`}</M> is a
          rank <M>{String.raw`2`}</M> locally free sheaf on <M>{String.raw`X`}</M>. Explain how the{' '}
          <C id="short-exact-sequence">short exact sequences</C>
        </p>
        <EqTag tag="20.2.8.1">{String.raw`0 \to \mathscr{S} \to \mathscr{V} \to \mathscr{Q} \to 0`}</EqTag>
        <p>
          on <M>{String.raw`X`}</M>, where <M>{String.raw`\mathscr{S}`}</M> and{' '}
          <M>{String.raw`\mathscr{Q}`}</M> have rank <M>{String.raw`1`}</M>, correspond to the{' '}
          <C id="section-of-a-morphism">sections</C>{' '}
          <M>{String.raw`\sigma: X \to \P\mathscr{V}`}</M> to the projection{' '}
          <M>{String.raw`\P\mathscr{V} \to X`}</M>. Show that the normal bundle to{' '}
          <M>{String.raw`\sigma(X)`}</M> in <M>{String.raw`\P\mathscr{V}`}</M> is{' '}
          <M>{String.raw`\mathscr{Q} \otimes \mathscr{S}^\vee`}</M>. (A generalization is stated in
          &sect;21.4.10.) Hint: (i) For simplicity, it is convenient to assume{' '}
          <M>{String.raw`\mathscr{S} = \sO_X`}</M>, by replacing <M>{String.raw`\mathscr{V}`}</M> by{' '}
          <M>{String.raw`\mathscr{V} \otimes \mathscr{S}^\vee`}</M>, as the statement of the problem
          respects tensoring by an invertible sheaf (see Exercise 17.2.G). (ii) Assume now (with loss
          of generality) that <M>{String.raw`\mathscr{Q} \iso \sO_X`}</M>, and the exact sequence
          splits. Then describe the section as{' '}
          <M>{String.raw`\sigma: X \to \P^1 \times X`}</M>, with <M>{String.raw`X`}</M> mapping to
          the <M>{String.raw`0`}</M> section. Describe an isomorphism of{' '}
          <M>{String.raw`\sO_X`}</M> with the normal bundle to{' '}
          <M>{String.raw`\sigma(X) \to \P^1 \times X`}</M>. (Do not just say that the normal bundle
          &ldquo;is trivial&rdquo;.) (iii) Now consider the case where{' '}
          <M>{String.raw`\mathscr{Q}`}</M> is general. Choose trivializing open neighborhoods{' '}
          <M>{String.raw`U_i`}</M> of <M>{String.raw`\mathscr{Q}`}</M>, and let{' '}
          <M>{String.raw`g_{ij}`}</M> be the the{' '}
          <C id="transition-functions">transition function</C> for{' '}
          <M>{String.raw`\mathscr{Q}`}</M>. On the overlap between two trivializing open
          neighborhoods <M>{String.raw`U_i \cap U_j`}</M>, determine how your two isomorphisms of{' '}
          <M>{String.raw`\sO_X`}</M> with{' '}
          <M>{String.raw`N_{\sigma(X)/\P^1_X}`}</M> from (ii) (one for{' '}
          <M>{String.raw`U_i`}</M>, one for <M>{String.raw`U_j`}</M>) are related. In particular, show
          that they differ by <M>{String.raw`g_{ij}`}</M>.
        </p>
      </Exercise>

      <Exercise num="20.2.J" title="self-intersections of sections of ruled surfaces">
        <p>
          Suppose <M>{String.raw`C`}</M> is a regular curve, and <M>{String.raw`\mathscr{V}`}</M> is
          a rank <M>{String.raw`2`}</M> locally free sheaf on <M>{String.raw`C`}</M>. Then{' '}
          <M>{String.raw`\P\mathscr{V}`}</M> is a ruled surface (Example 17.2.4). Fix a section{' '}
          <M>{String.raw`\sigma`}</M> of <M>{String.raw`\P\mathscr{V}`}</M> corresponding to a{' '}
          <C id="filtration">filtration</C> (20.2.8.1). Show that{' '}
          <M>{String.raw`\sigma(C) \cdot \sigma(C) = \deg_C(\mathscr{Q} \otimes \mathscr{S}^\vee)`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>
          20.2.9. The <C id="hirzebruch-surface">Hirzebruch surfaces</C>{' '}
          <M>{String.raw`\mathbb{F}_n = \Proj_{\P^1}(\sO_{\P^1} \oplus \sO_{\P^1}(n))`}</M>.
        </RunIn>
      </p>

      <p>
        Recall the definition of the Hirzebruch surface{' '}
        <M>{String.raw`\mathbb{F}_n = \Proj_{\P^1}(\sO_{\P^1} \oplus \sO_{\P^1}(n))`}</M> in Example
        17.2.4. It is a <M>{String.raw`\P^1`}</M>-bundle over <M>{String.raw`\P^1`}</M>; let{' '}
        <M>{String.raw`\pi: \mathbb{F}_n \to \P^1`}</M> be the{' '}
        <C id="structure-morphism">structure morphism</C>. Using Exercise 20.2.J, corresponding to
      </p>

      <MD>{String.raw`0 \to \sO(n) \to \sO \oplus \sO(n) \to \sO \to 0,`}</MD>

      <p>
        we have a section of <M>{String.raw`\pi`}</M> of self-intersection{' '}
        <M>{String.raw`-n`}</M>; call it <M>{String.raw`E \subset \mathbb{F}_n`}</M>. Similarly,
        corresponding to
      </p>

      <MD>{String.raw`0 \to \sO \to \sO \oplus \sO(n) \to \sO(n) \to 0,`}</MD>

      <p>
        we have a section <M>{String.raw`C \subset \mathbb{F}_n`}</M> of self-intersection{' '}
        <M>{String.raw`n`}</M>. Let <M>{String.raw`p`}</M> be any <M>{String.raw`k`}</M>-valued point
        of <M>{String.raw`\P^1`}</M>, and let <M>{String.raw`F = \pi^*(p)`}</M>.
      </p>

      <Exercise num="20.2.K">
        <p>
          Show that the line bundle <M>{String.raw`\sO(F)`}</M> is independent of the choice of{' '}
          <M>{String.raw`p`}</M>.
        </p>
      </Exercise>

      <Exercise num="20.2.L">
        <p>
          Show that <M>{String.raw`\Pic \mathbb{F}_n`}</M> is generated by{' '}
          <M>{String.raw`E`}</M> and <M>{String.raw`F`}</M>. In the course of doing this, you will
          develop &ldquo;local charts&rdquo; for <M>{String.raw`\mathbb{F}_n`}</M>, which will help
          you solve later exercises.
        </p>
      </Exercise>

      <Exercise num="20.2.M">
        <p>
          Compute the intersection matrix on <M>{String.raw`\Pic \mathbb{F}_n`}</M>. Show that{' '}
          <M>{String.raw`E`}</M> and <M>{String.raw`F`}</M> are independent, and thus{' '}
          <M>{String.raw`\Pic \mathbb{F}_n \iso \Z E \oplus \Z F`}</M>. Calculate{' '}
          <M>{String.raw`C`}</M> in terms of <M>{String.raw`E`}</M> and <M>{String.raw`F`}</M>.
        </p>
      </Exercise>

      <Exercise num="20.2.N">
        <p>
          Show how to identify <M>{String.raw`\mathbb{F}_n \setminus E`}</M>, along with the
          structure map <M>{String.raw`\pi`}</M>, with the{' '}
          <C id="total-space-of-a-line-bundle">total space</C> of the line bundle{' '}
          <M>{String.raw`\sO(n)`}</M> on <M>{String.raw`\P^1`}</M>, with <M>{String.raw`C`}</M> as
          the <M>{String.raw`0`}</M>-section. Similarly show how to identify{' '}
          <M>{String.raw`\mathbb{F}_n \setminus C`}</M> with the total space of the line bundle{' '}
          <M>{String.raw`\sO(-n)`}</M> on <M>{String.raw`\P^1`}</M>; with <M>{String.raw`E`}</M> as
          the <M>{String.raw`0`}</M>-section.
        </p>
      </Exercise>

      <Exercise num="20.2.O">
        <p>
          Show that <M>{String.raw`h^0(\mathbb{F}_n, \sO_{\mathbb{F}_n}(C)) > 1`}</M>. Hint: As{' '}
          <M>{String.raw`\sO_{\mathbb{F}_n}(C)`}</M> has a section &mdash; namely{' '}
          <M>{String.raw`C`}</M> &mdash; we have that{' '}
          <M>{String.raw`h^0(\mathbb{F}_n, \sO_{\mathbb{F}_n}(C)) \geq 1`}</M>. One way to proceed is
          to write down another section using local charts for{' '}
          <M>{String.raw`\mathbb{F}_n`}</M>.
        </p>
      </Exercise>

      <Exercise num="20.2.P">
        <p>
          Show that every effective curve on <M>{String.raw`\mathbb{F}_n`}</M> is a non-negative
          linear combination of <M>{String.raw`E`}</M> and <M>{String.raw`F`}</M>. (Conversely, it is
          clear that for every nonnegative <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M>,{' '}
          <M>{String.raw`\sO(aE + bF)`}</M> has a section, corresponding to the effective curve
          &ldquo;<M>{String.raw`aE + bF`}</M>&rdquo;. The extension of this to{' '}
          <M>{String.raw`N^1_{\Q}`}</M> is called the{' '}
          <C id="effective-cone">effective cone</C>, and this notion, extended to proper varieties
          more general, can be very useful. This exercise shows that <M>{String.raw`E`}</M> and{' '}
          <M>{String.raw`F`}</M> generate the effective cone of{' '}
          <M>{String.raw`\mathbb{F}_n`}</M>.) Hint: show that because &ldquo;
          <M>{String.raw`F`}</M> moves&rdquo;, any effective curve must intersect{' '}
          <M>{String.raw`F`}</M> nonnegatively, and similarly because &ldquo;
          <M>{String.raw`C`}</M> moves&rdquo; (Exercise 20.2.O), any effective curve must intersect{' '}
          <M>{String.raw`C`}</M> nonnegatively. If <M>{String.raw`\sO(aE + bF)`}</M> has a section
          corresponding to an effective curve <M>{String.raw`D`}</M>, what does this say about{' '}
          <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M>?
        </p>
      </Exercise>

      <Exercise num="20.2.Q">
        <p>
          By comparing effective cones, and the intersection pairing, show that the{' '}
          <M>{String.raw`\mathbb{F}_n`}</M> are pairwise nonisomorphic. (This result was promised in
          Example 17.2.4. Exercise 20.2.E is a special case.)
        </p>
      </Exercise>

      <p>
        Exercise 20.2.Q is difficult to do otherwise, and foreshadows the fact that nef and effective
        cones are useful tools in classifying and understanding varieties general. In particular,
        they are central to the <C id="minimal-model-program">minimal model program</C>.
      </p>

      <Exercise num="20.2.R">
        <p>
          If <M>{String.raw`n = 0`}</M>, show that there are no curves on{' '}
          <M>{String.raw`\mathbb{F}_n`}</M> of negative self-intersection. If{' '}
          <M>{String.raw`n \geq 0`}</M>, show that <M>{String.raw`E`}</M> is the unique curve on{' '}
          <M>{String.raw`\mathbb{F}_n`}</M> with self-intersection <M>{String.raw`-n`}</M>, and there
          are no <C id="reduced-scheme">reduced</C> curves on <M>{String.raw`\mathbb{F}_n`}</M> of
          smaller self-intersection. This again gives another (related) means of showing that the{' '}
          <M>{String.raw`\mathbb{F}_n`}</M> are pairwise nonisomorphic.
        </p>
      </Exercise>

      <Exercise num="20.2.S">
        <p>
          Show that the nef cone of <M>{String.raw`\mathbb{F}_n`}</M> is generated by{' '}
          <M>{String.raw`C`}</M> and <M>{String.raw`F`}</M>. (We will soon see that by
          Kleiman&rsquo;s criterion for ampleness, Theorem 20.4.7, that the{' '}
          <C id="ample-cone">ample cone</C> is the interior of this cone, so we have now identified
          the ample line bundles on <M>{String.raw`\mathbb{F}_n`}</M>.)
        </p>
      </Exercise>

      <Exercise num="20.2.T">
        <p>
          We have seen earlier (Exercises 20.2.F and 18.4.X) that the boundary of the nef cone give
          &ldquo;interesting contractions&rdquo;. What are the maps given by the two linear series
          corresponding to <M>{String.raw`\sO(F)`}</M> and <M>{String.raw`\sO(C)`}</M>?
        </p>
      </Exercise>

      <Expand kind="widget" title="Both cones of Fₙ, in one picture">
        <p>
          Exercises 20.2.M, 20.2.P and 20.2.S together determine two cones inside{' '}
          <M>{String.raw`N^1_{\Q}(\mathbb{F}_n) = \Q E \oplus \Q F`}</M>: the effective cone{' '}
          <M>{String.raw`\langle E, F \rangle`}</M> and the nef cone{' '}
          <M>{String.raw`\langle C, F \rangle`}</M>, where <M>{String.raw`C = E + nF`}</M>. For{' '}
          <M>{String.raw`n = 0`}</M> they coincide; as <M>{String.raw`n`}</M> grows they pull apart,
          and the angle between them is a numerical invariant that no isomorphism could disturb.
          That, in one moving picture, is Exercise 20.2.Q.
        </p>
        <HirzebruchConeWidget />
      </Expand>

      <p>
        After this series of exercises, you may wish to revisit Exercises 20.2.C-20.2.F, and
        interpret them as special cases: <M>{String.raw`\mathbb{F}_0 \iso \P^1 \times \P^1`}</M> and{' '}
        <M>{String.raw`\mathbb{F}_1 \iso \mathrm{Bl}_p \P^2`}</M>.
      </p>

      <p>
        <RunIn>20.2.10. The Hodge Index Theorem.</RunIn>
      </p>

      <p>We use what we have learned to prove the following celebrated result.</p>

      <Theorem num="20.2.11" title="The Hodge Index Theorem">
        <p>
          &mdash; Suppose <M>{String.raw`X`}</M> is an <C id="irreducible">irreducible</C> smooth
          projective surface (over a field <M>{String.raw`k`}</M>) with{' '}
          <M>{String.raw`\sL, \sH \in \Pic X`}</M>, with <M>{String.raw`\sH \cdot \sH > 0`}</M> and{' '}
          <M>{String.raw`\sL \cdot \sH = 0`}</M>. Then (a) <M>{String.raw`\sL \cdot \sL \leq 0`}</M>,
          and (b) equality holds if and only if <M>{String.raw`\sL`}</M> is numerically trivial.
        </p>
      </Theorem>

      <p>
        Before reading on, you should review the definitions of <M>{String.raw`N^1(X)`}</M> and{' '}
        <M>{String.raw`\rho(X)`}</M> in &sect;18.4.10.
      </p>

      <Exercise num="20.2.U" title="reason for the name">
        <p>
          (We will not use this.) By arguments similar to the classification of{' '}
          <C id="quadratic-form">quadratic forms</C> over algebraically closed fields (Exercise
          5.4.J), one can show that given a symmetric bilinear form on a real vector space of
          (finite) dimension <M>{String.raw`n`}</M>, there are integers{' '}
          <M>{String.raw`a_+, a_0, a_-`}</M> such that then given any orthogonal basis{' '}
          <M>{String.raw`v_1, \ldots, v_n`}</M>, the number of{' '}
          <M>{String.raw`v_i \cdot v_i`}</M> that are positive (resp. zero, negative) is{' '}
          <M>{String.raw`a_+`}</M> (resp. <M>{String.raw`a_0`}</M>, <M>{String.raw`a_-`}</M>). The
          ordered pair <M>{String.raw`(a_+, a_-)`}</M> is often called the{' '}
          <strong>index</strong>, and is sometimes called the <strong>signature</strong>. (This
          result is sometimes called Sylvester&rsquo;s law of inertia. See, for example,{' '}
          <Cite k="Lan" at="§XV.4" /> for a proof.) Show that the Hodge Index Theorem implies that{' '}
          <M>{String.raw`N^1_{\R}(X) := N^1(X) \otimes_{\Z} \R`}</M>, along with the bilinear form
          coming from the intersection product, has index{' '}
          <M>{String.raw`(1, \rho(X) - 1)`}</M>. You should think of the positive &ldquo;term&rdquo;
          as coming from the existence of an ample class; the &ldquo;rest&rdquo; is negative.
        </p>
      </Exercise>

      <Proof>
        <p>
          <RunIn>20.2.12.</RunIn> We begin with the following fact. If <M>{String.raw`\sH`}</M> is an
          ample invertible sheaf, <M>{String.raw`\sM`}</M> is any invertible sheaf, and{' '}
          <M>{String.raw`\sM \cdot \sH > \omega_X \cdot \sH`}</M>, then{' '}
          <M>{String.raw`h^2(X, \sM) = 0`}</M>. (Translation: for all invertible sheaves &ldquo;more
          positive than <M>{String.raw`\omega_X`}</M>&rdquo;, there is no top cohomology; compare
          this to &sect;19.2.5, the corresponding statement in dimension <M>{String.raw`1`}</M>.)
          Reason: by Serre duality (Theorem 18.5.1), we wish to show that{' '}
          <M>{String.raw`h^0(X, \omega_X \otimes \sM^\vee) = 0`}</M>. But if otherwise{' '}
          <M>{String.raw`\omega_X \otimes \sM^\vee`}</M> had a nonzero section, then its (effective
          nonzero) divisor would intersect <M>{String.raw`\sH`}</M> nonnegatively (Exercise 20.1.K),
          so (using additive notation, see Remark 20.1.8){' '}
          <M>{String.raw`(\omega_X - \sM) \cdot \sH \geq 0`}</M>, contradicting{' '}
          <M>{String.raw`\sM \cdot \sH > \omega_X \cdot \sH`}</M>.
        </p>

        <p>
          <RunIn>20.2.13.</RunIn> We next show that if <M>{String.raw`\sH`}</M> is ample, and{' '}
          <M>{String.raw`\sL`}</M> is any invertible sheaf with{' '}
          <M>{String.raw`\sL \cdot \sL > 0`}</M> and <M>{String.raw`\sL \cdot \sH > 0`}</M>, then for{' '}
          <M>{String.raw`n \gg 0`}</M>, <M>{String.raw`\sL^{\otimes n}`}</M> has a section. Here is
          why. For <M>{String.raw`n \gg 0`}</M>,
        </p>
        <MD>{String.raw`\sL^{\otimes n} \cdot \sH = n \sL \cdot \sH > \omega_X \cdot \sH,`}</MD>
        <p>
          so <M>{String.raw`h^2(X, \sL^{\otimes n}) = 0`}</M> by &sect;20.2.12 (taking{' '}
          <M>{String.raw`\sM = \sL^{\otimes n}`}</M>). Then for <M>{String.raw`n \gg 0`}</M>, by
          Riemann-Roch for surfaces (Exercise 20.2.B(b)),
        </p>
        <MD>{String.raw`\begin{aligned}
h^0(X, \sL^{\otimes n}) - h^1(X, \sL^{\otimes n})
 &= \chi(X, \sL^{\otimes n}) \\
 &= (n^2/2)\sL \cdot \sL - n\sL \cdot \omega_X/2 + \chi(X, \sO_X).
\end{aligned}`}</MD>
        <p>
          As <M>{String.raw`\sL \cdot \sL > 0`}</M>, the right side is positive for{' '}
          <M>{String.raw`n \gg 0`}</M>, so
        </p>
        <MD>{String.raw`h^0(X, \sL^{\otimes n}) \geq h^0(X, \sL^{\otimes n}) - h^1(X, \sL^{\otimes n}) > 0`}</MD>
        <p>as desired.</p>

        <p>
          <RunIn>20.2.14.</RunIn> We are now ready to prove the Hodge Index Theorem. Assume first
          that <M>{String.raw`\sL \cdot \sL > 0`}</M> (and{' '}
          <M>{String.raw`\sL \cdot \sH = 0`}</M>). Then for <M>{String.raw`n \gg 0`}</M>,{' '}
          <M>{String.raw`\sH' := \sL \otimes \sH^{\otimes n}`}</M> is ample (indeed very ample) by
          Exercise 16.6.E. Then{' '}
          <M>{String.raw`\sL \cdot \sH' = \sL \cdot \sL > 0`}</M>, so by &sect;20.2.13,{' '}
          <M>{String.raw`\sL^{\otimes n}`}</M> is effective, which implies that{' '}
          <M>{String.raw`\sL \cdot \sH = (\sL^{\otimes n} \cdot \sH)/n > 0`}</M> (using Exercise
          20.1.K again), contradicting our hypothesis.
        </p>

        <p>
          <RunIn>20.2.15.</RunIn> Assume finally that <M>{String.raw`\sL \cdot \sH = 0`}</M>, and (i){' '}
          <M>{String.raw`\sL \cdot \sL = 0`}</M>, but that (ii) <M>{String.raw`\sL`}</M> is not
          numerically trivial. By (ii), we can find an invertible sheaf{' '}
          <M>{String.raw`\mathscr{Q}`}</M> such that{' '}
          <M>{String.raw`\mathscr{Q} \cdot \sL \neq 0`}</M>. Then we can find an invertible sheaf{' '}
          <M>{String.raw`\mathscr{R}`}</M> such that{' '}
          <M>{String.raw`\mathscr{R} \cdot \sL \neq 0`}</M> and{' '}
          <M>{String.raw`\mathscr{R} \cdot \sH = 0`}</M>: take
        </p>
        <MD>{String.raw`\mathscr{R} = (\sH \cdot \sH)\mathscr{Q} - (\mathscr{Q} \cdot \sH)\sH.`}</MD>
        <p>
          Then take <M>{String.raw`\sL' = \sL^{\otimes n} \otimes \mathscr{R}`}</M>, so{' '}
          <M>{String.raw`\sL' \cdot \sH = 0`}</M>, but because{' '}
          <M>{String.raw`\mathscr{R} \cdot \sL \neq 0`}</M>, we can find some{' '}
          <M>{String.raw`n \in \Z`}</M> so that
        </p>
        <MD>{String.raw`\sL' \cdot \sL' = n\sL \cdot \mathscr{R} + \mathscr{R} \cdot \mathscr{R} > 0.`}</MD>
        <p>
          Then the argument of &sect;20.2.14 applies, with <M>{String.raw`\sL'`}</M> in the place of{' '}
          <M>{String.raw`\sL`}</M>.
        </p>
      </Proof>

      <Expand kind="widget" title="Why an ample class forces everything perpendicular to it downward">
        <p>
          The Hodge Index Theorem says the intersection form on{' '}
          <M>{String.raw`N^1_{\R}(X)`}</M> has exactly one positive direction. Once you know that,
          the statement is a fact about a light cone: an ample <M>{String.raw`\sH`}</M> is a timelike
          vector, and everything orthogonal to a timelike vector is spacelike. The proof in the book
          is the algebraic-geometry version of that sentence &mdash; if{' '}
          <M>{String.raw`\sL^2 > 0`}</M> too, then <M>{String.raw`\sL`}</M> and{' '}
          <M>{String.raw`\sH`}</M> are two independent positive directions, and &sect;20.2.13 turns
          that into a section that ought not exist.
        </p>
        <HodgeIndexWidget />
      </Expand>

      <p>
        <RunIn>20.2.16. Generalizations and variations.</RunIn> The hypotheses can be weakened
        considerably. We used smoothness only because we need Serre duality, with an invertible sheaf{' '}
        <M>{String.raw`\omega_X`}</M>. We will see in &sect;30.4 that we need less than smoothness
        for this. But we can do much better, and a proof where <M>{String.raw`X`}</M> is merely
        required to be <C id="geometrically-irreducible">geometrically irreducible</C> and proper
        requires only a minor modification of our argument, see{' '}
        <Cite k="FGIKNV" at="Thm. B.27" />.
      </p>
    </Section>
  )
}
