import {
  M, MD, EqTag, Section, Theorem, Proposition, Definition, Remark, Exercise, Proof,
  C, Expand, Fig, RunIn, Cite, Diagram,
} from '@/ui'
import {
  LeibnizMachineWidget, PlaneCurveDifferentialWidget, JacobianCokernelWidget,
  RelativeCotangentSequenceWidget, ConormalSequenceWidget, ConormalModuleWidget,
  DiagonalIdealWidget, FieldExtensionWidget,
} from './widgets'

const Tomb = () => <p className="text-right text-stone-400" aria-label="end of proof">□</p>

export default function S212() {
  return (
    <Section num="21.2" title="Definitions and first properties">
      <p>
        <RunIn>21.2.1. The affine case: three definitions.</RunIn>
      </p>

      <p>
        We first study the affine case. Suppose <M>{String.raw`A`}</M> is a{' '}
        <C id="algebra-over-a-ring">B-algebra</C>, so we have a morphism of rings{' '}
        <M>{String.raw`\varphi\colon B \to A`}</M> and a morphism of schemes{' '}
        <M>{String.raw`\Spec A \to \Spec B`}</M>. I will define an{' '}
        <C id="module">A-module</C> <M>{String.raw`\Omega_{A/B}`}</M> in three ways. This is called
        the <b>module of relative differentials</b> or the{' '}
        <b><C id="kahler-differentials">module of Kähler differentials</C></b>. The module of
        differentials will be defined to be this module, as well as a map{' '}
        <M>{String.raw`d\colon A \to \Omega_{A/B}`}</M> satisfying three properties. (Caution:
        although <M>{String.raw`d`}</M> sends an <M>{String.raw`A`}</M>-module to an{' '}
        <M>{String.raw`A`}</M>-module, it is not in general <M>{String.raw`A`}</M>-linear. A priori
        we take it as a <C id="homomorphism">homomorphism</C> of{' '}
        <C id="abelian-group">abelian groups</C>, but we will momentarily make it a homomorphism of{' '}
        <M>{String.raw`B`}</M>-modules, Exercise 21.2.A.)
      </p>

      <p>(i) <b>additivity:</b> <M>{String.raw`da + da' = d(a + a')`}</M>.</p>
      <p>(ii) <b>Leibniz:</b> <M>{String.raw`d(aa') = a\,da' + a'\,da`}</M>.</p>
      <p>
        (iii) <b>triviality on pullbacks:</b> <M>{String.raw`db = 0`}</M> for{' '}
        <M>{String.raw`b \in \varphi(B)`}</M>.
      </p>

      <p>
        These properties will not be surprising if you have seen differentials in any other context.
      </p>

      <Expand kind="widget" title="Turn the crank: d, with rule (iii) switched on and off">
        <p>
          The three rules are a machine, and the only way to believe that rule (iii) is the
          &ldquo;relative&rdquo; part is to switch it on. Change the base ring below from{' '}
          <M>{String.raw`k`}</M> to <M>{String.raw`k[x]`}</M> and one whole column of the answer
          disappears — because <M>{String.raw`x`}</M> is now pulled back, so{' '}
          <M>{String.raw`dx = 0`}</M>.
        </p>
        <LeibnizMachineWidget />
      </Expand>

      <Exercise num="21.2.A" title="trivial exercise">
        Show that <M>{String.raw`d`}</M> is <M>{String.raw`B`}</M>-linear.
      </Exercise>

      <Exercise num="21.2.B">
        Prove the quotient rule: if <M>{String.raw`a' = as`}</M>, then{' '}
        <M>{String.raw`s^2\,da = s\,da' - a'\,ds`}</M>.
      </Exercise>

      <Exercise num="21.2.C">
        State and prove the chain rule for <M>{String.raw`d(f(g))`}</M> where{' '}
        <M>{String.raw`f`}</M> is a polynomial with <M>{String.raw`B`}</M>-coefficients, and{' '}
        <M>{String.raw`g \in A`}</M>. (As motivation, think of the case{' '}
        <M>{String.raw`B = k`}</M>. So for example, <M>{String.raw`da^n = na^{n-1}da`}</M>, and more
        generally, if <M>{String.raw`f`}</M> is a polynomial in one variable,{' '}
        <M>{String.raw`df(a) = f'(a)\,da`}</M>, where <M>{String.raw`f'`}</M> is defined formally:
        if <M>{String.raw`f = \sum c_i x^i`}</M> then{' '}
        <M>{String.raw`f' = \sum c_i i x^{i-1}`}</M>.)
      </Exercise>

      <p>
        We will now see three definitions of the module of Kähler differentials, which will soon
        &ldquo;<C id="sheafification">sheafify</C>&rdquo; to the sheaf of relative differentials. The
        first definition is a concrete hands-on definition. The second is by{' '}
        <C id="universal-property">universal property</C>. And the third will globalize well, and
        will allow us to define <M>{String.raw`\Omega_{X/Y}`}</M> conveniently in general.
      </p>

      <p>
        <RunIn>21.2.2. First definition of differentials: explicit description.</RunIn> We define{' '}
        <M>{String.raw`\Omega_{A/B}`}</M> to be finite <M>{String.raw`A`}</M>-linear combinations of
        symbols &ldquo;<M>{String.raw`da`}</M>&rdquo; for <M>{String.raw`a \in A`}</M>, subject to
        the three rules (i)–(iii) above. For example, take{' '}
        <M>{String.raw`A = k[x,y]`}</M>, <M>{String.raw`B = k`}</M>. Then a sample differential is{' '}
        <M>{String.raw`3x^2\,dy + 4\,dx \in \Omega_{A/B}`}</M>. We have identities such as{' '}
        <M>{String.raw`d(3xy^2) = 3y^2\,dx + 6xy\,dy`}</M>.
      </p>

      <p>
        <RunIn>21.2.3. Key fact.</RunIn> Note that if <M>{String.raw`A`}</M> is generated over{' '}
        <M>{String.raw`B`}</M> (as an algebra) by <M>{String.raw`x_i \in A`}</M> (where{' '}
        <M>{String.raw`i`}</M> lies in some index set, possibly infinite), subject to some relations{' '}
        <M>{String.raw`r_j`}</M> (where <M>{String.raw`j`}</M> lies in some index set, and each is a
        polynomial in the <M>{String.raw`x_i`}</M>), then the <M>{String.raw`A`}</M>-module{' '}
        <M>{String.raw`\Omega_{A/B}`}</M> is generated by the <M>{String.raw`dx_i`}</M>, subject to
        the relations <M>{String.raw`dr_j = 0`}</M>. In short, we needn&rsquo;t take every single
        element of <M>{String.raw`A`}</M>; we can take a generating set. And we needn&rsquo;t take
        every single relation among these generating elements; we can take generators of the
        relations.
      </p>

      <Exercise num="21.2.D">
        Verify Key fact 21.2.3. (If you wish, use the affine conormal exact sequence,
        Theorem 21.2.12, to verify it; different people prefer to work through the theory in
        different orders. Just take care not to make circular arguments.)
      </Exercise>

      <p>In particular:</p>

      <Proposition num="21.2.4">
        If <M>{String.raw`A`}</M> is a <C id="finitely-generated-algebra">finitely generated</C>{' '}
        <M>{String.raw`B`}</M>-algebra, then <M>{String.raw`\Omega_{A/B}`}</M> is a finite type
        (i.e., finitely generated) <M>{String.raw`A`}</M>-module. If <M>{String.raw`A`}</M> is a{' '}
        <C id="finite-presentation">finitely presented</C> <M>{String.raw`B`}</M>-algebra, then{' '}
        <M>{String.raw`\Omega_{A/B}`}</M> is a{' '}
        <C id="finitely-presented-module">finitely presented</C> <M>{String.raw`A`}</M>-module.
      </Proposition>

      <p>
        Recall (§7.3.17) that a ring <M>{String.raw`A`}</M> is finitely presented over another ring{' '}
        <M>{String.raw`B`}</M> if it can be expressed with finite number of generators and finite
        number of relations:
      </p>

      <MD>{String.raw`A = B[x_1, \ldots, x_n]/(r_1(x_1, \ldots, x_n), \ldots, r_j(x_1, \ldots, x_n)).`}</MD>

      <p>
        If <M>{String.raw`A`}</M> is <C id="noetherian-ring">Noetherian</C>, then finitely presented
        is the same as finite type, as the &ldquo;finite number of relations&rdquo; comes for free,
        so most of you will not care.
      </p>

      <p>
        Let&rsquo;s now see some examples. Among these examples are three particularly important
        building blocks for ring maps: adding free variables; localizing; and taking quotients. If
        we know how to deal with these, we know (at least in theory) how to deal with any ring map.
        (They were similarly useful in understanding the{' '}
        <C id="fibered-product">fibered product</C> in practice, in §9.2.)
      </p>

      <p>
        <RunIn>21.2.5. Example: taking a quotient.</RunIn> If <M>{String.raw`A = B/I`}</M>, then{' '}
        <M>{String.raw`\Omega_{A/B} = 0`}</M>: <M>{String.raw`da = 0`}</M> for all{' '}
        <M>{String.raw`a \in A`}</M>, as each such <M>{String.raw`a`}</M> is the image of an element
        of <M>{String.raw`B`}</M>. This should be believable; in this case, there are no
        &ldquo;vertical tangent vectors&rdquo;.
      </p>

      <p>
        <RunIn>21.2.6. Example: adding variables.</RunIn> If{' '}
        <M>{String.raw`A = B[x_1, \ldots, x_n]`}</M>, then{' '}
        <M>{String.raw`\Omega_{A/B} = A\,dx_1 \oplus \cdots \oplus A\,dx_n`}</M>. (Note that this
        argument applies even if we add an arbitrarily infinite number of indeterminates.) The
        intuitive geometry behind this makes the answer very reasonable. The cotangent bundle of
        affine <M>{String.raw`n`}</M>-space should indeed be free of rank{' '}
        <M>{String.raw`n`}</M>.
      </p>

      <p>
        <RunIn>21.2.7. Explicit example: an affine plane curve.</RunIn> Consider the plane curve{' '}
        <M>{String.raw`y^2 = x^3 - x`}</M> in <M>{String.raw`\A^2_k`}</M>, where the{' '}
        <C id="characteristic-of-a-field">characteristic</C> of <M>{String.raw`k`}</M> is not{' '}
        <M>{String.raw`2`}</M>. Let <M>{String.raw`A = k[x,y]/(y^2 - x^3 + x)`}</M> and{' '}
        <M>{String.raw`B = k`}</M>. By Key fact 21.2.3, the module of differentials{' '}
        <M>{String.raw`\Omega_{A/B}`}</M> is generated by <M>{String.raw`dx`}</M> and{' '}
        <M>{String.raw`dy`}</M>, subject to the relation
      </p>

      <MD>{String.raw`2y\,dy = (3x^2 - 1)\,dx.`}</MD>

      <p>
        Thus in the locus where <M>{String.raw`y \ne 0`}</M>, <M>{String.raw`dx`}</M> is a generator
        (as <M>{String.raw`dy`}</M> can be expressed in terms of <M>{String.raw`dx`}</M>). We
        conclude that where <M>{String.raw`y \ne 0`}</M>,{' '}
        <M>{String.raw`\widetilde{\Omega_{A/B}}`}</M> is isomorphic to the trivial{' '}
        <C id="line-bundle">line bundle</C> (<C id="invertible-sheaf">invertible sheaf</C>).
        Similarly, in the locus where <M>{String.raw`3x^2 - 1 \ne 0`}</M>, <M>{String.raw`dy`}</M>{' '}
        is a generator. These two loci cover the entire curve, as solving{' '}
        <M>{String.raw`y = 0`}</M> gives <M>{String.raw`x^3 - x = 0`}</M>, i.e.,{' '}
        <M>{String.raw`x = 0`}</M> or <M>{String.raw`\pm 1`}</M>, and in each of these cases{' '}
        <M>{String.raw`3x^2 - 1 \ne 0`}</M>. We have shown that{' '}
        <M>{String.raw`\widetilde{\Omega_{A/B}}`}</M> is an invertible sheaf.
      </p>

      <p>
        We can interpret <M>{String.raw`dx`}</M> and <M>{String.raw`dy`}</M> geometrically. Where
        does the differential <M>{String.raw`dx`}</M> vanish? The previous paragraph shows that it
        doesn&rsquo;t vanish on the patch where <M>{String.raw`2y \ne 0`}</M>. On the patch where{' '}
        <M>{String.raw`3x^2 - 1 \ne 0`}</M>, where <M>{String.raw`dy`}</M> is a generator,{' '}
        <M>{String.raw`dx = (2y/(3x^2-1))\,dy`}</M> from which we see that{' '}
        <M>{String.raw`dx`}</M> vanishes precisely where <M>{String.raw`y = 0`}</M>. You should find
        this believable from the picture. We have shown that <M>{String.raw`dx = 0`}</M> precisely
        where the curve has a vertical tangent vector (see Figure 19.7 for a picture). Once we can
        pull back differentials (Exercise 21.2.K(a) or Theorem 21.2.27), we can interpret{' '}
        <M>{String.raw`dx`}</M> as the <C id="pullback-of-sheaves">pullback</C> of a differential on
        the <M>{String.raw`x`}</M>-axis to <M>{String.raw`\Spec A`}</M> (pulling back along the
        projection to the <M>{String.raw`x`}</M>-axis). When we do that, using the fact that{' '}
        <M>{String.raw`dx`}</M> doesn&rsquo;t vanish on the <M>{String.raw`x`}</M>-axis, we can
        interpret the locus where <M>{String.raw`dx = 0`}</M> as the locus where the projection map
        branches. (Can you compute where <M>{String.raw`dy = 0`}</M>, and interpret it
        geometrically?)
      </p>

      <Expand kind="widget" title="Walk along y² = x³ − x and watch dx die">
        <p>
          The single relation <M>{String.raw`2y\,dy = (3x^2-1)\,dx`}</M> does all the work. Move the
          point along the real locus: as long as one of <M>{String.raw`2y`}</M> and{' '}
          <M>{String.raw`3x^2-1`}</M> is invertible, one of <M>{String.raw`dx`}</M>,{' '}
          <M>{String.raw`dy`}</M> generates a free rank-one module. The three hollow markers are the
          points with a vertical tangent — precisely where <M>{String.raw`dx`}</M> vanishes, and
          precisely where the projection to the <M>{String.raw`x`}</M>-axis branches.
        </p>
        <PlaneCurveDifferentialWidget />
      </Expand>

      <p>
        This discussion applies to plane curves more generally. Suppose{' '}
        <M>{String.raw`A = k[x,y]/f(x,y)`}</M>, where for convenience{' '}
        <M>{String.raw`k = \overline{k}`}</M>. Then the same argument as the one given above shows
        that <M>{String.raw`\widetilde{\Omega_{A/k}}`}</M> is free of rank 1 on the open set{' '}
        <M>{String.raw`D(\partial f/\partial x)`}</M>, and also on{' '}
        <M>{String.raw`D(\partial f/\partial y)`}</M>. If <M>{String.raw`\Spec A`}</M> is a{' '}
        <C id="regular-scheme">regular</C> <C id="curve">curve</C>, then these two sets cover all of{' '}
        <M>{String.raw`\Spec A`}</M>. (Exercise 12.2.E — basically the{' '}
        <C id="jacobian-criterion">Jacobian criterion</C> — gives regularity at the{' '}
        <C id="closed-point">closed points</C>. Furthermore, the curve must be{' '}
        <C id="reduced-scheme">reduced</C>, or else as the nonreduced locus is closed, it would be
        nonreduced at a closed point, contradicting regularity. Finally, reducedness at a{' '}
        <C id="generic-point">generic point</C> is equivalent to regularity — a scheme whose
        underlying set is a point is reduced if and only if it is regular. Alternatively, we could
        invoke a big result, Fact 12.8.2, to get regularity at the generic point from regularity at
        the closed points.)
      </p>

      <p>
        If, on the other hand, the plane curve is singular, then <M>{String.raw`\Omega`}</M> is not
        locally free of rank one. For example, consider the plane curve{' '}
        <M>{String.raw`\Spec A`}</M> where <M>{String.raw`A = \C[x,y]/(y^2 - x^3)`}</M>, so
      </p>

      <MD>{String.raw`\Omega_{A/\C} = (A\,dx \oplus A\,dy)/(2y\,dy - 3x^2\,dx).`}</MD>

      <p>
        Then the fiber of <M>{String.raw`\Omega_{A/\C}`}</M> over the origin (computed by setting{' '}
        <M>{String.raw`x = y = 0`}</M>) is rank 2, as it is generated by <M>{String.raw`dx`}</M> and{' '}
        <M>{String.raw`dy`}</M>, with no relation.
      </p>

      <p>
        Implicit in the above discussion is the following exercise, showing that{' '}
        <M>{String.raw`\Omega`}</M> can be computed using the Jacobian matrix.
      </p>

      <Exercise num="21.2.E" title="important but easy exercise: Jacobian description of Ω_{A/B}">
        Suppose <M>{String.raw`A = B[x_1, \ldots, x_n]/(f_1, \ldots, f_r)`}</M>. Then{' '}
        <M>{String.raw`\Omega_{A/B} = \{\oplus_i A\,dx_i\}/\{df_j = 0\}`}</M> may be interpreted as
        the <C id="cokernel">cokernel</C> of the Jacobian matrix (12.1.6.1)
        <MD>{String.raw`J\colon A^{\oplus r} \to A^{\oplus n}.`}</MD>
      </Exercise>

      <Expand kind="widget" title="The cokernel of one row of partials">
        <p>
          For a plane curve the Jacobian is a single row{' '}
          <M>{String.raw`(\partial f/\partial x,\ \partial f/\partial y)`}</M>. Where that row is
          nonzero it kills one dimension and leaves a rank-one cokernel; where both partials vanish
          it kills nothing, and the cokernel jumps to rank two. Compare the answers on the smooth
          curve, the node and the cusp.
        </p>
        <JacobianCokernelWidget />
      </Expand>

      <p>
        <RunIn>21.2.8. Example: localization.</RunIn> If <M>{String.raw`T`}</M> is a{' '}
        <C id="multiplicative-set">multiplicative subset</C> of <M>{String.raw`B`}</M>, and{' '}
        <M>{String.raw`A = T^{-1}B`}</M>, then <M>{String.raw`\Omega_{A/B} = 0`}</M>. Reason: by the
        quotient rule (Exercise 21.2.B), if <M>{String.raw`a = b/t`}</M>, then{' '}
        <M>{String.raw`da = (t\,db - b\,dt)/t^2 = 0`}</M>. If <M>{String.raw`A = B_f`}</M>, this is
        intuitively believable; then <M>{String.raw`\Spec A`}</M> is an open subset of{' '}
        <M>{String.raw`\Spec B`}</M>, so there should be no vertical (co)tangent vectors.
      </p>

      <Exercise num="21.2.F" title="important exercise: field extensions">
        <p>
          This notion of relative differentials is interesting even for finite extensions of{' '}
          <C id="field">fields</C>. In other words, even when you map a reduced point to a reduced
          point, something interesting can happen with differentials.
        </p>
        <p>
          (a) Suppose <M>{String.raw`K/k`}</M> is a{' '}
          <C id="separable-extension">separable</C>{' '}
          <C id="algebraic-extension">algebraic extension</C>. Show that{' '}
          <M>{String.raw`\Omega_{K/k} = 0`}</M>. Do not assume that <M>{String.raw`K/k`}</M> is a
          finite extension! (Hint: for any <M>{String.raw`\alpha \in K`}</M>, there is a polynomial{' '}
          <M>{String.raw`f(x)`}</M> such that <M>{String.raw`f(\alpha) = 0`}</M> and{' '}
          <M>{String.raw`f'(\alpha) \ne 0`}</M>.)
        </p>
        <p>
          (b) Suppose <M>{String.raw`k`}</M> is a field of characteristic{' '}
          <M>{String.raw`p`}</M>, <M>{String.raw`K = k(t^p)`}</M>, <M>{String.raw`L = k(t)`}</M>.
          Compute <M>{String.raw`\Omega_{L/K}`}</M> (where{' '}
          <M>{String.raw`K \into L`}</M> is the &ldquo;obvious&rdquo; inclusion).
        </p>
      </Exercise>

      <Expand kind="widget" title="Separable or not: the one line that decides it">
        <p>
          A separable algebraic extension has, for each element, a polynomial relation whose
          derivative is invertible; differentiating the relation then forces{' '}
          <M>{String.raw`d\alpha = 0`}</M>. In characteristic <M>{String.raw`p`}</M> the relation{' '}
          <M>{String.raw`t^p \in K`}</M> differentiates to <M>{String.raw`p\,t^{p-1}\,dt = 0`}</M>,
          which says nothing at all — so <M>{String.raw`dt`}</M> survives, and a map of points has
          vertical tangent vectors.
        </p>
        <FieldExtensionWidget />
      </Expand>

      <p>
        We now delve a little deeper, and discuss two useful and geometrically motivated{' '}
        <C id="exact-sequence">exact sequences</C>.
      </p>

      <Theorem num="21.2.9" title="relative cotangent sequence, affine version">
        Suppose <M>{String.raw`C \to B \to A`}</M> are ring morphisms. Then there is a natural exact
        sequence of <M>{String.raw`A`}</M>-modules
        <MD>{String.raw`A \tensor_B \Omega_{B/C} \xrightarrow{\ a\tensor db\, \mapsto\, a\,db\ } \Omega_{A/C} \xrightarrow{\ da\, \mapsto\, da\ } \Omega_{A/B} \longrightarrow 0.`}</MD>
      </Theorem>

      <Fig id="21.2" />

      <Expand kind="widget" title="Rank bookkeeping in the relative cotangent sequence">
        <p>
          Before the algebra, the geometry. At a point of <M>{String.raw`X`}</M> the tangent space
          of the fiber sits inside the tangent space of <M>{String.raw`X`}</M>, with quotient the
          pullback of the tangent space of <M>{String.raw`Y`}</M>. Dualising turns that short exact
          sequence around, and gives the theorem — except for exactness on the left, which needs
          smoothness. Toggle it off and see which zero disappears.
        </p>
        <RelativeCotangentSequenceWidget />
      </Expand>

      <p>
        The proof will be quite straightforward algebraically, but the statement comes fundamentally
        from geometry, and that is how best to remember it. Figure 21.2 is a sketch of a map{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M>. Here <M>{String.raw`X`}</M> should be interpreted as{' '}
        <M>{String.raw`\Spec A`}</M>, <M>{String.raw`Y`}</M> as <M>{String.raw`\Spec B`}</M>, and{' '}
        <M>{String.raw`\Spec C`}</M> is a point. (If you would like a picture with a
        higher-dimensional <M>{String.raw`\Spec C`}</M>, just &ldquo;take the product of Figure 21.2
        with a curve&rdquo;.) In the Figure, <M>{String.raw`Y`}</M> is &ldquo;smooth&rdquo;, and{' '}
        <M>{String.raw`X`}</M> is &ldquo;smooth over <M>{String.raw`Y`}</M>&rdquo; — which means
        roughly that all the fibers are smooth. Suppose <M>{String.raw`p`}</M> is a point of{' '}
        <M>{String.raw`X`}</M>. Then the tangent space of the fiber of <M>{String.raw`\pi`}</M> at{' '}
        <M>{String.raw`p`}</M> is certainly a subspace of the tangent space of the{' '}
        <C id="total-space">total space</C> of <M>{String.raw`X`}</M> at{' '}
        <M>{String.raw`p`}</M>. The cokernel is naturally the pullback of the tangent space of{' '}
        <M>{String.raw`Y`}</M> at <M>{String.raw`\pi(p)`}</M>. This{' '}
        <C id="short-exact-sequence">short exact sequence</C> for each <M>{String.raw`p`}</M> should
        be part of a short exact sequence of &ldquo;relative tangent sheaves&rdquo;
      </p>

      <MD>{String.raw`0 \to T_{X/Y} \to T_{X/Z} \to \pi^* T_{Y/Z} \to 0`}</MD>

      <p>
        on <M>{String.raw`X`}</M>. (We will formally define &ldquo;relative tangent sheaf&rdquo; in
        §21.2.20.) Dualizing this yields
      </p>

      <MD>{String.raw`0 \to \pi^* \Omega_{Y/Z} \to \Omega_{X/Z} \to \Omega_{X/Y} \to 0.`}</MD>

      <p>
        This is precisely the statement of Theorem 21.2.9, except we also have{' '}
        <C id="left-exact">left-exactness</C>. This discrepancy is because the statement of the
        theorem is more general; we will see in Exercise 21.2.S that in the &ldquo;smooth&rdquo;
        case, we indeed have left-exactness.
      </p>

      <Remark num="21.2.10" title="Intriguing Remark">
        As always, whenever you see something right-exact, you should suspect that there should be
        some sort of (co)homology theory so that this is the end of a{' '}
        <C id="long-exact-sequence">long exact sequence</C>. This is indeed the case, and this exact
        sequence involves <C id="andre-quillen-homology">André-Quillen homology</C> (see{' '}
        <Cite k="E" at="p. 386" /> for more). You should expect that the next term to the left
        should be the first homology corresponding to <M>{String.raw`A/B`}</M>, and in particular
        shouldn&rsquo;t involve <M>{String.raw`C`}</M>. So if you already suspect that you have
        exactness on the left in the case where <M>{String.raw`A/B`}</M> and{' '}
        <M>{String.raw`B/C`}</M> are &ldquo;smooth&rdquo; (whatever that means), and the intuition
        of Figure 21.2 applies, then you should expect further that all that is necessary is that{' '}
        <M>{String.raw`A/B`}</M> be &ldquo;smooth&rdquo;, and that this would imply that the first
        André-Quillen homology should be zero. Even though you wouldn&rsquo;t precisely know what
        all the words meant, you would be completely correct! You would also be developing a vague
        inkling about the <C id="cotangent-complex">cotangent complex</C>. We will see examples when
        left-exactness holds in a sufficiently &ldquo;smooth&rdquo; situation in Proposition 21.7.2
        and Exercise 21.2.S. For a more general statement, see <Cite k="Stacks" at="tag 06B6" />.
        See also <Cite k="Liu" at="Cor. 6.3.22" /> and <Cite k="Liu" at="Prop. 6.3.11" /> for clean
        discussions of the next two terms in the sequence: &ldquo;relative cotangent
        sequence&rdquo;, &ldquo;relative conormal sequence&rdquo;, ….
      </Remark>

      <p>
        <RunIn>
          21.2.11. Proof of Theorem 21.2.9 (the relative cotangent sequence, affine version).
        </RunIn>{' '}
        First, note that surjectivity of{' '}
        <M>{String.raw`\Omega_{A/C} \to \Omega_{A/B}`}</M> is clear, as this map is given by{' '}
        <M>{String.raw`da \mapsto da`}</M> (where <M>{String.raw`a \in A`}</M>).
      </p>

      <p>
        Next, the composition over the middle term is clearly <M>{String.raw`0`}</M>, as this
        composition is given by <M>{String.raw`a \tensor db \mapsto a\,db \mapsto 0`}</M>.
      </p>

      <p>
        Finally, we wish to identify <M>{String.raw`\Omega_{A/B}`}</M> as the cokernel of{' '}
        <M>{String.raw`A \tensor_B \Omega_{B/C} \to \Omega_{A/C}`}</M>. Now{' '}
        <M>{String.raw`\Omega_{A/B}`}</M> is exactly the same as{' '}
        <M>{String.raw`\Omega_{A/C}`}</M>, except we have extra relations:{' '}
        <M>{String.raw`db = 0`}</M> for <M>{String.raw`b \in B`}</M>. These are precisely the images
        of <M>{String.raw`1 \tensor db`}</M> on the left.
      </p>

      <Tomb />

      <Theorem num="21.2.12" title="conormal exact sequence, affine version">
        Suppose <M>{String.raw`B`}</M> is a <M>{String.raw`C`}</M>-algebra,{' '}
        <M>{String.raw`I`}</M> is an <C id="ideal">ideal</C> of <M>{String.raw`B`}</M>, and{' '}
        <M>{String.raw`A = B/I`}</M>. Then there is a natural exact sequence of{' '}
        <M>{String.raw`A`}</M>-modules
        <MD>{String.raw`I/I^2 \xrightarrow{\ \delta\ } A \tensor_B \Omega_{B/C} \xrightarrow{\ a \tensor db\, \mapsto\, a\,db\ } \Omega_{A/C} \longrightarrow 0.`}</MD>
      </Theorem>

      <p>
        Here <M>{String.raw`\delta`}</M> is, informally,{' '}
        <M>{String.raw`i \mapsto 1 \tensor di`}</M>, or more formally,{' '}
        <M>{String.raw`1 \tensor d\colon B/I \tensor_B I \to B/I \tensor_B \Omega_{B/C}`}</M>. (You
        will recognize the map{' '}
        <M>{String.raw`A \tensor_B \Omega_{B/C} \to \Omega_{A/C}`}</M> from the relative cotangent
        sequence, Theorem 21.2.9.) The proof is algebraic, so the geometric discussion thereafter
        may help clarify how you should really think of it.
      </p>

      <Proof>
        <p>
          We will identify the cokernel of{' '}
          <M>{String.raw`\delta\colon I/I^2 \to A \tensor_B \Omega_{B/C}`}</M> with{' '}
          <M>{String.raw`\Omega_{A/C}`}</M>. Consider{' '}
          <M>{String.raw`A \tensor_B \Omega_{B/C}`}</M>. As an <M>{String.raw`A`}</M>-module, it is
          generated by <M>{String.raw`db`}</M> (where <M>{String.raw`b \in B`}</M>), subject to
          three types of relations: <M>{String.raw`dc = 0`}</M> for{' '}
          <M>{String.raw`c \in \varphi(C)`}</M> (where{' '}
          <M>{String.raw`\varphi\colon C \to B`}</M> describes <M>{String.raw`B`}</M> as a{' '}
          <M>{String.raw`C`}</M>-algebra), additivity, and the Leibniz rule. Given any relation in{' '}
          <M>{String.raw`B`}</M>, <M>{String.raw`d`}</M> of that relation is{' '}
          <M>{String.raw`0`}</M>.
        </p>
        <p>
          Now <M>{String.raw`\Omega_{A/C}`}</M> is defined similarly, except there are more relations
          in <M>{String.raw`A`}</M>; these are precisely the elements of{' '}
          <M>{String.raw`I \subset B`}</M>. Thus we obtain <M>{String.raw`\Omega_{A/C}`}</M> by
          starting out with <M>{String.raw`A \tensor_B \Omega_{B/C}`}</M>, and adding the additional
          relations <M>{String.raw`di`}</M> where <M>{String.raw`i \in I`}</M>. But this is precisely
          the image of <M>{String.raw`\delta`}</M>! (Be sure that you see how the identification of
          the cokernel of <M>{String.raw`\delta`}</M> with <M>{String.raw`\Omega_{A/C}`}</M> is
          precisely via the map <M>{String.raw`a \tensor db \mapsto a\,db`}</M>.)
        </p>
      </Proof>

      <p>
        We now give a geometric interpretation of the conormal exact sequence, and in particular
        define conormal modules/sheaves/bundles.
      </p>

      <p>
        As with the relative cotangent sequence (Theorem 21.2.9), the conormal exact sequence is
        fundamentally about geometry. To motivate it, consider the sketch of Figure 21.3. In the
        sketch, everything is &ldquo;smooth&rdquo;, <M>{String.raw`X`}</M> is one-dimensional,{' '}
        <M>{String.raw`Y`}</M> is two-dimensional, <M>{String.raw`j`}</M> is the inclusion{' '}
        <M>{String.raw`j\colon X \into Y`}</M>, and <M>{String.raw`Z`}</M> is a point. Then at a
        point <M>{String.raw`p \in X`}</M>, the tangent space{' '}
        <M>{String.raw`T_X|_p`}</M> clearly injects into the tangent space of{' '}
        <M>{String.raw`j(p)`}</M> in <M>{String.raw`Y`}</M>, and the cokernel is the normal vector
        space to <M>{String.raw`X`}</M> in <M>{String.raw`Y`}</M> at <M>{String.raw`p`}</M>. This
        should give an exact sequence of bundles on <M>{String.raw`X`}</M>:
      </p>

      <MD>{String.raw`0 \to T_X \to j^* T_Y \to N_{X/Y} \to 0.`}</MD>

      <p>Dualizing this should give</p>

      <MD>{String.raw`0 \to \mathscr{N}^\vee_{X/Y} \to j^* \Omega_{Y/Z} \to \Omega_{X/Z} \to 0.`}</MD>

      <p>
        This is precisely what appears in the statement of the Theorem, except (i) the exact sequence
        in algebraic geometry is not necessarily exact on the left, and (ii) we see{' '}
        <M>{String.raw`I/I^2`}</M> instead of{' '}
        <M>{String.raw`\mathscr{N}^\vee_{\Spec A/\Spec B}`}</M>.
      </p>

      <p>
        <RunIn>21.2.13.</RunIn> We resolve the first issue (i) by expecting that the sequence of
        Theorem 21.2.12 is exact on the left in appropriately &ldquo;smooth&rdquo; situations, and
        this is indeed the case, see Theorem 21.3.7 and Remark 21.3.8. (If you enjoyed
        Remark 21.2.10, you might correctly guess several things. The next term on the left should be
        the first André-Quillen homology of <M>{String.raw`A/C`}</M>, so we should only need that{' '}
        <M>{String.raw`A/C`}</M> is smooth, and <M>{String.raw`B`}</M> should be irrelevant. Also,
        if <M>{String.raw`A = B/I`}</M>, then we should expect that <M>{String.raw`I/I^2`}</M> is the
        first André-Quillen homology of <M>{String.raw`A/B`}</M>.)
      </p>

      <p>
        <RunIn>21.2.14. Conormal modules and conormal sheaves.</RunIn> We resolve the second issue
        (ii) by declaring <M>{String.raw`I/I^2`}</M> to be the <b>conormal module</b>, and in
        Definition 21.2.15 we will define the obvious analog as the{' '}
        <b><C id="conormal-sheaf">conormal sheaf</C></b>.
      </p>

      <Fig id="21.3" />

      <Expand kind="widget" title="Tangent, normal, and the sequence they generate">
        <p>
          A curve <M>{String.raw`X`}</M> inside a plane <M>{String.raw`Y`}</M>: at each point the
          tangent line to <M>{String.raw`X`}</M> is one direction inside the two available, and the
          missing direction is the normal one. Dualise and the normal direction becomes the conormal
          one, which is the piece that the ideal <M>{String.raw`I/I^2`}</M> supplies.
        </p>
        <ConormalSequenceWidget />
      </Expand>

      <p>
        Here is some geometric intuition as to why we might want to call (the sheaf associated to){' '}
        <M>{String.raw`I/I^2`}</M> the conormal sheaf, which will likely confuse you, but may offer
        some enlightenment. First, if <M>{String.raw`\Spec A`}</M> is a closed point of{' '}
        <M>{String.raw`\Spec B`}</M>, we expect the conormal space to be precisely the cotangent
        space. And indeed if <M>{String.raw`A = B/\fm`}</M>, the Zariski cotangent space is{' '}
        <M>{String.raw`\fm/\fm^2`}</M>. (We made this subtle connection in §12.1.) In particular, at
        some point you will develop a sense of why the conormal (=cotangent) space to the origin in{' '}
        <M>{String.raw`\A^2_k = \Spec k[x,y]`}</M> is naturally the space of linear forms{' '}
        <M>{String.raw`\alpha x + \beta y`}</M>. But then consider the{' '}
        <M>{String.raw`z`}</M>-axis in <M>{String.raw`\Spec k[x,y,z] = \A^3_k`}</M>, cut out by{' '}
        <M>{String.raw`I = (x,y)`}</M>. Elements of <M>{String.raw`I/I^2`}</M> may be written as{' '}
        <M>{String.raw`\alpha(z)x + \beta(z)y`}</M>, where <M>{String.raw`\alpha(z)`}</M> and{' '}
        <M>{String.raw`\beta(z)`}</M> are polynomial. This reasonably should be the conormal space to
        the <M>{String.raw`z`}</M>-axis: as <M>{String.raw`z`}</M> varies, the coefficients of{' '}
        <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> vary. More generally, the same idea
        suggests that the conormal module/sheaf to any coordinate{' '}
        <M>{String.raw`k`}</M>-plane inside <M>{String.raw`n`}</M>-space corresponds to{' '}
        <M>{String.raw`I/I^2`}</M>. Now consider a <M>{String.raw`k`}</M>-dimensional (smooth or
        differentiable) real manifold <M>{String.raw`X`}</M> inside an{' '}
        <M>{String.raw`n`}</M>-dimensional manifold <M>{String.raw`Y`}</M>, with the{' '}
        <C id="classical-topology">classical topology</C>. We can apply the same construction: if{' '}
        <M>{String.raw`\sI`}</M> is the <C id="ideal-sheaf">ideal sheaf</C> of{' '}
        <M>{String.raw`X`}</M> in <M>{String.raw`Y`}</M>, then{' '}
        <M>{String.raw`\sI/\sI^2`}</M> can be identified with the conormal sheaf (essentially the
        conormal vector bundle), because analytically locally{' '}
        <M>{String.raw`X \into Y`}</M> can be identified with{' '}
        <M>{String.raw`\R^k \into \R^n`}</M>. For this reason, you might hope that in algebraic
        geometry, if <M>{String.raw`\Spec A \into \Spec B`}</M> is an inclusion of something
        &ldquo;smooth&rdquo; in something &ldquo;smooth&rdquo;, <M>{String.raw`I/I^2`}</M> should be
        the conormal module (or, after applying the functor <M>{String.raw`\sim`}</M>, the conormal
        sheaf). Motivated by this, we define the conormal module as <M>{String.raw`I/I^2`}</M>{' '}
        always, and then notice that it has good properties (such as Theorem 21.2.12), but take care
        to learn what unexpected behavior it might have when we are not in the
        &ldquo;smooth&rdquo; situation, by working out examples such as that of §21.2.7.
      </p>

      <Expand kind="widget" title="I/I² for the z-axis, coefficient by coefficient">
        <p>
          The conormal module is not an abstraction here: an element of{' '}
          <M>{String.raw`(x,y)/(x,y)^2`}</M> inside <M>{String.raw`k[x,y,z]`}</M> is literally a
          pair of polynomials in <M>{String.raw`z`}</M>, one attached to each normal direction. Vary
          their degrees and read off what a section of the conormal bundle along the axis looks
          like.
        </p>
        <ConormalModuleWidget />
      </Expand>

      <Definition num="21.2.15">
        Suppose <M>{String.raw`i\colon X \into Y`}</M> is a{' '}
        <C id="closed-embedding">closed embedding</C> of schemes cut out by ideal sheaf{' '}
        <M>{String.raw`\sI`}</M>. Define the <b>conormal sheaf for a closed embedding</b> by{' '}
        <M>{String.raw`\sI/\sI^2`}</M>, denoted by{' '}
        <M>{String.raw`\mathscr{N}^\vee_{X/Y}`}</M>. (The product of quasicoherent ideal sheaves was
        defined in Exercise 14.3.E.) Important: We interpret{' '}
        <M>{String.raw`\mathscr{N}^\vee_{X/Y}`}</M> as a quasicoherent sheaf on{' '}
        <M>{String.raw`X`}</M>, not (just) <M>{String.raw`Y`}</M> — be sure you understand why we may
        do so. (Exercise 17.1.E is one reason, but it may confuse the issue more than help.)
      </Definition>

      <p>
        Define the <b>normal sheaf</b> as its dual{' '}
        <M>{String.raw`N_{X/Y} := \Hom(\mathscr{N}^\vee_{X/Y}, \sO_X)`}</M>. This is imperfect
        notation, because it suggests that the dual of <M>{String.raw`N`}</M> is always{' '}
        <M>{String.raw`\mathscr{N}^\vee`}</M>. This is not always true, as for{' '}
        <M>{String.raw`A`}</M>-modules, the natural morphism from a module to its double-dual is not
        always an isomorphism. (Modules for which this is true are called{' '}
        <C id="reflexive-sheaf">reflexive</C>, but we won&rsquo;t use this notion.)
      </p>

      <p>
        If the normal sheaf is locally free, then we call the associated vector bundle the{' '}
        <b><C id="normal-bundle">normal bundle</C></b> of <M>{String.raw`X`}</M> in{' '}
        <M>{String.raw`Y`}</M>.
      </p>

      <Exercise num="21.2.G" title="easy exercise">
        Define the conormal sheaf <M>{String.raw`\mathscr{N}^\vee_{X/Y}`}</M> (and hence the normal
        sheaf <M>{String.raw`N_{X/Y}`}</M>) for a{' '}
        <C id="locally-closed-embedding">locally closed embedding</C>{' '}
        <M>{String.raw`i\colon X \into Y`}</M> of schemes, a quasicoherent sheaf on{' '}
        <M>{String.raw`X`}</M>. (Make sure your definition is well-defined!)
      </Exercise>

      <p>
        In the good situation of a <C id="regular-embedding">regular embedding</C>, the conormal
        sheaf (and hence the normal sheaf) is locally free (or more informally, a vector bundle). In
        particular, the dual of <M>{String.raw`N`}</M> is indeed{' '}
        <M>{String.raw`\mathscr{N}^\vee`}</M>. As a warm-up we deal with the important{' '}
        <C id="codimension">codimension</C> 1 case.
      </p>

      <Exercise num="21.2.H" title="normal bundles to effective Cartier divisors">
        Suppose <M>{String.raw`D \subset X`}</M> is an{' '}
        <C id="effective-cartier-divisor">effective Cartier divisor</C> (§8.4.1). Show that the
        conormal sheaf <M>{String.raw`\mathscr{N}^\vee_{D/X}`}</M> is{' '}
        <M>{String.raw`\sO(-D)|_D`}</M> (and in particular is an invertible sheaf), and hence that
        the normal sheaf is <M>{String.raw`\sO(D)|_D`}</M>. It may be surprising that the normal
        sheaf should be locally free if <M>{String.raw`X \iso \A^2`}</M> and{' '}
        <M>{String.raw`D`}</M> is the union of the two axes (and more generally if{' '}
        <M>{String.raw`X`}</M> is regular but <M>{String.raw`D`}</M> is singular), because you may be
        used to thinking that a &ldquo;tubular neighborhood&rdquo; is isomorphic to the normal
        bundle.
      </Exercise>

      <p>We now treat the general case.</p>

      <Proposition num="21.2.16">
        <p>
          (a) Suppose <M>{String.raw`A`}</M> is Noetherian. If <M>{String.raw`I`}</M> is generated by
          a <C id="regular-sequence">regular sequence</C>{' '}
          <M>{String.raw`x_1, \ldots, x_r`}</M>, then the map{' '}
          <M>{String.raw`\gamma\colon (A/I)^{\oplus r} \to I/I^2`}</M> given by{' '}
          <M>{String.raw`(a_1, \ldots, a_r) \mapsto a_1x_1 + \cdots + a_rx_r`}</M> describes{' '}
          <M>{String.raw`I/I^2`}</M> as a <C id="free-module">free module</C> of rank{' '}
          <M>{String.raw`r`}</M> over <M>{String.raw`A/I`}</M> with basis{' '}
          <M>{String.raw`x_1, \ldots, x_r`}</M>.
        </p>
        <p>
          (b) The (co)normal sheaf of a codimension <M>{String.raw`r`}</M> regular embedding is
          locally free of rank <M>{String.raw`r`}</M>.
        </p>
      </Proposition>

      <Proof>
        <p>
          (a) Clearly <M>{String.raw`\gamma`}</M> is surjective. We now show that it is injective. It
          suffices to show that it is injective upon <C id="localization">localization</C> to all
          points of <M>{String.raw`\Spec A/I`}</M>, because injectivity is a{' '}
          <C id="stalk">stalk</C>-local condition. Then in such a localization, the regular sequence
          in <M>{String.raw`A`}</M> remains regular (Exercise 8.4.D, plus the fact that the strict
          inclusion <M>{String.raw`(x_1, \ldots, x_r) \subsetneq A`}</M> remains strict upon
          localization at a <C id="prime-ideal">prime</C> containing <M>{String.raw`I`}</M>). We are
          thus reduced to the local question. (Caution: Make sure you see why{' '}
          <M>{String.raw`(I/I^2)_\fm = I_\fm/(I_\fm)^2`}</M>.)
        </p>
        <p>
          Consider the <M>{String.raw`a_i`}</M>&rsquo;s instead as elements of{' '}
          <M>{String.raw`A`}</M>. Suppose now that{' '}
          <M>{String.raw`(a_1, \ldots, a_r) \in \ker \gamma`}</M>; we will show that each{' '}
          <M>{String.raw`a_i`}</M> is in <M>{String.raw`I`}</M>. Now because{' '}
          <M>{String.raw`x_r`}</M> is not a <C id="zerodivisor">zerodivisor</C> on{' '}
          <M>{String.raw`A/(x_1, \ldots, x_{r-1})`}</M>, since{' '}
          <M>{String.raw`a_rx_r = 0`}</M> in <M>{String.raw`A/(x_1, \ldots, x_{r-1})`}</M>, we have{' '}
          <M>{String.raw`a_r \in (x_1, \ldots, x_{r-1}) \subset I`}</M>. Because the roles of the{' '}
          <M>{String.raw`a_i`}</M>&rsquo;s are symmetric by Theorem 8.4.6, we are done.
        </p>
        <p>(b) follows immediately from (a).</p>
      </Proof>

      <p>
        We will soon meet a related but harder fact, that if <M>{String.raw`\sI`}</M> is the ideal
        sheaf of a regular embedding of codimension <M>{String.raw`r`}</M>, then{' '}
        <M>{String.raw`\sI^n/\sI^{n+1}`}</M> is locally free, because it is{' '}
        <M>{String.raw`\Sym^n(\sI/\sI^2)`}</M> (see Theorem 22.3.8).
      </p>

      <p>
        <RunIn>21.2.17. Second definition: universal property.</RunIn> Here is a second definition
        that is important philosophically, by universal property. Of course, it is a characterization
        rather than a definition: by universal property nonsense, it shows that if the module exists
        (with the <M>{String.raw`d`}</M> map), then it is unique up to unique isomorphism, and then
        one still has to construct it to make sure that it exists.
      </p>

      <p>
        Suppose <M>{String.raw`A`}</M> is a <M>{String.raw`B`}</M>-algebra, and{' '}
        <M>{String.raw`M`}</M> is a <M>{String.raw`A`}</M>-module. A{' '}
        <b><M>{String.raw`B`}</M>-linear <C id="derivation">derivation</C></b> of{' '}
        <M>{String.raw`A`}</M> into <M>{String.raw`M`}</M> is a map{' '}
        <M>{String.raw`d\colon A \to M`}</M> of <M>{String.raw`B`}</M>-modules (not necessarily a map
        of <M>{String.raw`A`}</M>-modules) satisfying the Leibniz rule:{' '}
        <M>{String.raw`d(fg) = f\,dg + g\,df`}</M>. As an example, suppose{' '}
        <M>{String.raw`B = k`}</M>, and <M>{String.raw`A = k[x]`}</M>, and{' '}
        <M>{String.raw`M = A`}</M>. Then <M>{String.raw`d/dx`}</M> is a{' '}
        <M>{String.raw`k`}</M>-linear derivation. As a second example, if{' '}
        <M>{String.raw`B = k`}</M>, <M>{String.raw`A = k[x]`}</M>, and{' '}
        <M>{String.raw`M = k`}</M>, then <M>{String.raw`(d/dx)|_0`}</M> (the operator
        &ldquo;evaluate the derivative at 0&rdquo;) is a <M>{String.raw`k`}</M>-linear derivation.
      </p>

      <p>
        A third example is <M>{String.raw`d\colon A \to \Omega_{A/B}`}</M>, and indeed{' '}
        <M>{String.raw`d\colon A \to \Omega_{A/B}`}</M> is the <em>universal</em>{' '}
        <M>{String.raw`B`}</M>-linear derivation of <M>{String.raw`A`}</M>. Precisely, the map{' '}
        <M>{String.raw`d\colon A \to \Omega_{A/B}`}</M> is defined by the following universal
        property: any other <M>{String.raw`B`}</M>-linear derivation{' '}
        <M>{String.raw`d'\colon A \to M`}</M> factors uniquely through <M>{String.raw`d`}</M>:
      </p>

      <Diagram
        nodes={[
          { id: 'A', at: [0, 0], label: 'A' },
          { id: 'M', at: [1, 0], label: 'M' },
          { id: 'O', at: [0, 1], label: 'Ω_{A/B}' },
        ]}
        arrows={[
          { from: 'A', to: 'M', label: "d′" },
          { from: 'A', to: 'O', label: 'd' },
          { from: 'O', to: 'M', label: 'f', dash: true },
        ]}
        cell={[150, 78]}
      />

      <p>
        Here <M>{String.raw`f`}</M> is a map of <M>{String.raw`A`}</M>-modules. (Note again that{' '}
        <M>{String.raw`d`}</M> and <M>{String.raw`d'`}</M> are not necessarily maps of{' '}
        <M>{String.raw`A`}</M>-modules — they are only <M>{String.raw`B`}</M>-linear.) By universal
        property nonsense, if it exists, it is unique up to unique isomorphism. The map{' '}
        <M>{String.raw`d\colon A \to \Omega_{A/B}`}</M> clearly satisfies this universal property,
        essentially by definition.
      </p>

      <p>
        The next result connects the cotangent module <M>{String.raw`\Omega_{A/B}`}</M> to the
        cotangent space at a (rational) point.
      </p>

      <Proposition num="21.2.18" title="the fiber of Ω at a rational point is the cotangent space">
        Suppose <M>{String.raw`B`}</M> is a <M>{String.raw`k`}</M>-algebra, and{' '}
        <M>{String.raw`\fm \subset B`}</M> is a maximal ideal with{' '}
        <C id="residue-field">residue field</C> <M>{String.raw`k`}</M>. Then there is an isomorphism
        of <M>{String.raw`k`}</M>-vector spaces{' '}
        <M>{String.raw`\delta\colon \fm/\fm^2 \to \Omega_{B/k} \tensor_B k`}</M> (where the{' '}
        <M>{String.raw`k`}</M> on the right is a <M>{String.raw`B`}</M>-module via the isomorphism{' '}
        <M>{String.raw`k \iso B/\fm`}</M>).
      </Proposition>

      <p>
        Corollary 21.3.9 will give a quite different proof, and generalize it to the case where{' '}
        <M>{String.raw`B/\fm`}</M> is a separable extension of <M>{String.raw`k`}</M>.
      </p>

      <Proof>
        <p>We instead show an isomorphism of dual vector spaces</p>
        <MD>{String.raw`\Hom_k(\Omega_{B/k} \tensor_B k, k) \to \Hom_k(\fm/\fm^2, k).`}</MD>
        <p>We have (canonical) isomorphisms</p>
        <MD>{String.raw`\begin{aligned}
\Hom_k(\Omega_{B/k} \tensor_B k, k)
  &= \Hom_B(\Omega_{B/k} \tensor_B k, k)\\
  &= \Hom_B(\Omega_{B/k}, \Hom_B(k,k))\\
  &= \Hom_B(\Omega_{B/k}, \Hom_k(k,k))\\
  &= \Hom_B(\Omega_{B/k}, k),
\end{aligned}`}</MD>
        <p>
          where in the right argument of <M>{String.raw`\Hom_B(\Omega_{B/k}, k)`}</M>,{' '}
          <M>{String.raw`k`}</M> is a <M>{String.raw`B`}</M>-module via its manifestation as{' '}
          <M>{String.raw`B/\fm`}</M>. By the universal property of{' '}
          <M>{String.raw`\Omega_{B/k}`}</M> (§21.2.17),{' '}
          <M>{String.raw`\Hom_B(\Omega_{B/k}, k)`}</M> corresponds to the{' '}
          <M>{String.raw`k`}</M>-derivations of <M>{String.raw`B`}</M> into{' '}
          <M>{String.raw`B/\fm \iso k`}</M>.
        </p>
        <Exercise num="21.2.I">
          Show that these are precisely the elements of{' '}
          <M>{String.raw`\Hom_k(\fm/\fm^2, k)`}</M>. (The algebra involved is essentially the same as
          that of Exercise 12.1.A.)
        </Exercise>
      </Proof>

      <p>
        You can verify that this <M>{String.raw`\delta`}</M> is the one appearing in the conormal
        exact sequence, Theorem 21.2.12, with <M>{String.raw`I = \fm`}</M> and{' '}
        <M>{String.raw`A = C = k`}</M>. In fact, from the conormal exact sequence, we can immediately
        see that <M>{String.raw`\delta`}</M> is a surjection, as{' '}
        <M>{String.raw`\Omega_{k/k} = 0`}</M>.
      </p>

      <Remark num="21.2.19">
        Proposition 21.2.18, in combination with the Jacobian exercise 21.2.E above, gives a second
        proof of Exercise 12.1.G, the Jacobian method for computing the Zariski tangent space at a{' '}
        <M>{String.raw`k`}</M>-valued point of a finite type <M>{String.raw`k`}</M>-scheme.
        Corollary 21.3.9 will extend this to the case of a separable closed point.
      </Remark>

      <Exercise num="21.2.J">
        Suppose <M>{String.raw`X`}</M> is a finite type scheme over an{' '}
        <C id="algebraically-closed-field">algebraically closed field</C>. Show that the function
        from the closed points of <M>{String.raw`X`}</M> to{' '}
        <M>{String.raw`\Z_{\ge 0}`}</M> given by{' '}
        <M>{String.raw`p \mapsto \dim T_pX`}</M> is{' '}
        <C id="upper-semicontinuous">upper semicontinuous</C> in the{' '}
        <C id="zariski-topology">Zariski topology</C>. (Be clear on what the Zariski topology is on
        the set of closed points.) Corollary 21.3.9 will allow you to extend this to all fields of
        characteristic 0 and all finite fields.
      </Exercise>

      <p>
        Depending on how your brain works, you may prefer using the first (constructive) or second
        (universal property) definition to do the next two exercises.
      </p>

      <Exercise num="21.2.K">
        <p>(a) (<em>pullback of differentials</em>) If</p>
        <Diagram
          nodes={[
            { id: 'Ap', at: [0, 0], label: 'A′' },
            { id: 'A', at: [1, 0], label: 'A' },
            { id: 'Bp', at: [0, 1], label: 'B′' },
            { id: 'B', at: [1, 1], label: 'B' },
          ]}
          arrows={[
            { from: 'A', to: 'Ap' },
            { from: 'B', to: 'Bp' },
            { from: 'Bp', to: 'Ap' },
            { from: 'B', to: 'A' },
          ]}
          cell={[110, 74]}
        />
        <p>
          is a commutative diagram, describe a natural homomorphism of{' '}
          <M>{String.raw`A'`}</M>-modules{' '}
          <M>{String.raw`A' \tensor_A \Omega_{A/B} \to \Omega_{A'/B'}`}</M>. An important special
          case is <M>{String.raw`B = B'`}</M>.
        </p>
        <p>
          (b) (<em>differentials behave well with respect to base extension, affine case</em>) If
          furthermore the above diagram is a &ldquo;tensor diagram&rdquo; (i.e.,{' '}
          <M>{String.raw`A' \iso B' \tensor_B A`}</M>, so the diagram is
          &ldquo;co-Cartesian&rdquo;) then show that{' '}
          <M>{String.raw`A' \tensor_A \Omega_{A/B} \to \Omega_{A'/B'}`}</M> is an isomorphism.
          (Depending on how your proceed, this may be trickier than you expect.)
        </p>
      </Exercise>

      <Exercise num="21.2.L" title="localization (stronger form; cf. Example 21.2.8)">
        <p>
          Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is a map of rings,{' '}
          <M>{String.raw`S`}</M> is a multiplicative subset of <M>{String.raw`A`}</M>, and{' '}
          <M>{String.raw`T`}</M> is a multiplicative subset of <M>{String.raw`B`}</M> with{' '}
          <M>{String.raw`\varphi(T) \subset S`}</M>, so we have the following commutative diagram.
        </p>
        <Diagram
          nodes={[
            { id: 'SA', at: [0, 0], label: 'S⁻¹A' },
            { id: 'A', at: [1, 0], label: 'A' },
            { id: 'TB', at: [0, 1], label: 'T⁻¹B' },
            { id: 'B', at: [1, 1], label: 'B' },
          ]}
          arrows={[
            { from: 'A', to: 'SA' },
            { from: 'B', to: 'TB' },
            { from: 'TB', to: 'SA' },
            { from: 'B', to: 'A' },
          ]}
          cell={[110, 74]}
        />
        <p>
          Show that the pullback of differentials{' '}
          <M>{String.raw`S^{-1}\Omega_{A/B} \to \Omega_{S^{-1}A/T^{-1}B}`}</M> of
          Exercise 21.2.K(a) is an isomorphism. (This should be believable from the intuitive picture
          of &ldquo;vertical cotangent vectors&rdquo;.) An important case is when{' '}
          <M>{String.raw`T = \{1\}`}</M>.
        </p>
      </Exercise>

      <Exercise num="21.2.M" title="field extensions continued, cf. Exercise 21.2.F">
        <p>
          (a) Compute <M>{String.raw`\Omega_{k(t)/k}`}</M>. (Hint: §21.2.6 followed by
          Exercise 21.2.L.)
        </p>
        <p>
          (b) If <M>{String.raw`K/k`}</M> is separably generated by{' '}
          <M>{String.raw`t_1, \ldots, t_n \in K`}</M> (i.e.,{' '}
          <M>{String.raw`t_1, \ldots, t_n`}</M> form a{' '}
          <C id="transcendence-degree">transcendence basis</C>, and{' '}
          <M>{String.raw`K/k(t_1, \ldots, t_n)`}</M> is algebraic and separable), show that{' '}
          <M>{String.raw`\Omega_{K/k}`}</M> is a free <M>{String.raw`K`}</M>-module (i.e., vector
          space) with basis <M>{String.raw`dt_1, \ldots, dt_n`}</M>. Hint: use the relative cotangent
          sequence (Theorem 21.2.9) for{' '}
          <M>{String.raw`k \into k(t_1, \ldots, t_n) \into K`}</M> to show that the{' '}
          <M>{String.raw`dt_i`}</M> span <M>{String.raw`\Omega_{K/k}`}</M> as a{' '}
          <M>{String.raw`K`}</M>-vector space. The tricky part is showing that the{' '}
          <M>{String.raw`dt_i`}</M> are linearly independent. Do this by showing that there exists a
          unique map <M>{String.raw`\Omega_{K/k} \to K`}</M> sending <M>{String.raw`dt_1`}</M> to{' '}
          <M>{String.raw`1`}</M>, and <M>{String.raw`dt_i`}</M> to <M>{String.raw`0`}</M> for{' '}
          <M>{String.raw`i > 1`}</M>. Do this first for the case where{' '}
          <M>{String.raw`K/k(t_1, \ldots, t_n)`}</M> is generated by one element; then where it is
          finitely generated; then the general case by defining it on all finitely generated
          subextensions, and using uniqueness to show that they &ldquo;all agree&rdquo;.
        </p>
      </Exercise>

      <p>
        <RunIn>21.2.20. Third definition: global.</RunIn> We now want to globalize this definition
        for an arbitrary morphism of schemes <M>{String.raw`\pi\colon X \to Y`}</M>. We could do this
        &ldquo;affine by affine&rdquo;; we just need to make sure that the above notion behaves well
        with respect to &ldquo;change of affine sets&rdquo;. Thus a relative differential on{' '}
        <M>{String.raw`X`}</M> would be the data of, for every affine{' '}
        <M>{String.raw`U \subset X`}</M>, a differential of the form{' '}
        <M>{String.raw`\sum a_i\,db_i`}</M>, and on the intersection of two affine open sets{' '}
        <M>{String.raw`U \cap U'`}</M>, with representatives{' '}
        <M>{String.raw`\sum a_i\,db_i`}</M> on <M>{String.raw`U`}</M> and{' '}
        <M>{String.raw`\sum a'_i\,db'_i`}</M> on the second, an equality on the overlap. Instead, we
        take a different approach. I will give the (seemingly unintuitive) definition, then tell you
        how to think about it, and then get back to the definition.
      </p>

      <p>
        Let <M>{String.raw`\pi\colon X \to Y`}</M> be any morphism of schemes. Recall that{' '}
        <M>{String.raw`\delta\colon X \to X \times_Y X`}</M> is a locally closed embedding
        (Proposition 10.1.3). Define the <b>relative cotangent sheaf</b>{' '}
        <M>{String.raw`\Omega_{X/Y}`}</M> (or <M>{String.raw`\Omega_\pi`}</M>) as the conormal sheaf{' '}
        <M>{String.raw`\mathscr{N}^\vee_{X/X\times_Y X}`}</M> of the{' '}
        <C id="diagonal-morphism">diagonal</C> (see §21.2.14 — and if{' '}
        <M>{String.raw`X \to Y`}</M> is <C id="separated-morphism">separated</C> you needn&rsquo;t
        even worry about Exercise 21.2.G). (Now is also as good a time as any to define the{' '}
        <b>relative tangent sheaf</b> <M>{String.raw`T_{X/Y}`}</M> as the dual{' '}
        <M>{String.raw`\Hom(\Omega_{X/Y}, \sO_X)`}</M> to the relative cotangent sheaf. If we are
        working in the category of <M>{String.raw`k`}</M>-schemes, then{' '}
        <M>{String.raw`\Omega_{X/k}`}</M> and <M>{String.raw`T_{X/k}`}</M> are often called the{' '}
        <b>cotangent sheaf</b> and <b>tangent sheaf</b> of <M>{String.raw`X`}</M> respectively.)
      </p>

      <p>
        We now define <M>{String.raw`d\colon \sO_X \to \Omega_{X/Y}`}</M>. Let{' '}
        <M>{String.raw`\mathrm{pr}_1\colon X \times_Y X \to X`}</M> and{' '}
        <M>{String.raw`\mathrm{pr}_2\colon X \times_Y X \to X`}</M> be the two projections. Then
        define <M>{String.raw`d\colon \sO_X \to \Omega_{X/Y}`}</M> on the open set{' '}
        <M>{String.raw`U`}</M> as follows:
      </p>

      <MD>{String.raw`df = \mathrm{pr}_2^* f - \mathrm{pr}_1^* f.`}</MD>

      <p>
        (Warning: this is not a morphism of quasicoherent sheaves on <M>{String.raw`X`}</M>, although
        it is <M>{String.raw`\sO_Y`}</M>-linear in the only possible meaning of that phrase.) We will
        soon see that <M>{String.raw`d`}</M> is indeed a derivation of the sheaf{' '}
        <M>{String.raw`\sO_X`}</M> (in the only possible meaning of the phrase), and at the same time
        see that our new notion of differentials agrees with our old definition on affine open sets,
        and hence globalizes the definition. Note that for any open subset{' '}
        <M>{String.raw`U \subset X`}</M>, <M>{String.raw`d`}</M> induces a map
      </p>

      <EqTag tag="21.2.20.1">{String.raw`\Gamma(U, \sO_X) \to \Gamma(U, \Omega_{X/Y}),`}</EqTag>

      <p>
        which we also call <M>{String.raw`d`}</M>, and interpret as &ldquo;taking the
        derivative&rdquo;.
      </p>

      <p>
        <RunIn>21.2.21. Motivation.</RunIn> Before connecting this to our other definitions, let me
        try to convince you that this is a reasonable definition to make. (This discussion is
        informal and nonrigorous.) Say for example that <M>{String.raw`Y`}</M> is a point, and{' '}
        <M>{String.raw`X`}</M> a <C id="differentiable-manifold">differentiable manifold</C>. Then
        the tangent bundle <M>{String.raw`T_{X\times X}`}</M> on{' '}
        <M>{String.raw`X \times X`}</M> is{' '}
        <M>{String.raw`\mathrm{pr}_1^* T_X \oplus \mathrm{pr}_2^* T_X`}</M>, where{' '}
        <M>{String.raw`\mathrm{pr}_1`}</M> and <M>{String.raw`\mathrm{pr}_2`}</M> are the projections
        from <M>{String.raw`X \times X`}</M> onto its two factors. Restrict this to the diagonal{' '}
        <M>{String.raw`\Delta`}</M>, and look at the normal bundle exact sequence:
      </p>

      <MD>{String.raw`0 \to T_\Delta \to T_{X\times X}|_\Delta \to N_{\Delta/X} \to 0.`}</MD>

      <p>
        Now the left morphism sends <M>{String.raw`v`}</M> to{' '}
        <M>{String.raw`(v,v)`}</M>, so the cokernel can be interpreted as{' '}
        <M>{String.raw`(v,-v)`}</M>. Thus <M>{String.raw`N_{\Delta/X}`}</M> is isomorphic to{' '}
        <M>{String.raw`T_X`}</M>. Thus we can turn this on its head: we know how to find the normal
        bundle (or more precisely the conormal sheaf), and we can use this to define the tangent
        bundle (or more precisely the cotangent sheaf).
      </p>

      <p>
        <RunIn>21.2.22. Testing this out in the affine case.</RunIn> Let&rsquo;s now see how this
        works for the special case <M>{String.raw`\Spec A \to \Spec B`}</M>. Then the diagonal{' '}
        <M>{String.raw`\delta\colon \Spec A \into \Spec A \tensor_B A`}</M> corresponds to the ideal{' '}
        <M>{String.raw`I`}</M> of <M>{String.raw`A \tensor_B A`}</M> that is the{' '}
        <C id="kernel">kernel</C> of the ring map
      </p>

      <MD>{String.raw`\alpha\colon \sum x_i \tensor y_i \to \sum x_i y_i.`}</MD>

      <p>
        <RunIn>21.2.23.</RunIn> The ideal <M>{String.raw`I`}</M> of{' '}
        <M>{String.raw`A \tensor_B A`}</M> is generated by the elements of the form{' '}
        <M>{String.raw`1 \tensor a - a \tensor 1`}</M>. Reason: if{' '}
        <M>{String.raw`\alpha(\sum x_i \tensor y_i) = 0`}</M>, i.e.,{' '}
        <M>{String.raw`\sum x_iy_i = 0`}</M>, then
      </p>

      <MD>{String.raw`\sum x_i \tensor y_i = \sum (x_i \tensor y_i - x_iy_i \tensor 1) = \sum x_i(1 \tensor y_i - y_i \tensor 1).`}</MD>

      <p>
        The derivation is <M>{String.raw`d\colon A \to A \tensor_B A`}</M>,{' '}
        <M>{String.raw`a \mapsto (1 \tensor a - a \tensor 1)`}</M> (an element of{' '}
        <M>{String.raw`I`}</M>, taken modulo <M>{String.raw`I^2`}</M>). (We shouldn&rsquo;t really
        call this &ldquo;<M>{String.raw`d`}</M>&rdquo; until we have verified that it agrees with our
        earlier definition, but we irresponsibly will anyway.)
      </p>

      <p>
        Let&rsquo;s check that <M>{String.raw`d`}</M> is indeed a derivation (§21.2.17). Clearly{' '}
        <M>{String.raw`d`}</M> is <M>{String.raw`B`}</M>-linear, so we check the Leibniz rule:
      </p>

      <MD>{String.raw`\begin{aligned}
d(aa') - a\,da' - a'\,da
 &= 1 \tensor aa' - aa' \tensor 1 - a \tensor a' + aa' \tensor 1 - a' \tensor a + a'a \tensor 1\\
 &= -a \tensor a' - a' \tensor a + a'a \tensor 1 + 1 \tensor aa'\\
 &= (1 \tensor a - a \tensor 1)(1 \tensor a' - a' \tensor 1)\\
 &\in I^2.
\end{aligned}`}</MD>

      <p>
        Thus by the universal property of <M>{String.raw`\Omega_{A/B}`}</M>, we have a natural
        morphism <M>{String.raw`\Omega_{A/B} \to I/I^2`}</M> of <M>{String.raw`A`}</M>-modules.
      </p>

      <Expand kind="widget" title="Why the diagonal knows how to differentiate">
        <p>
          The definition looks like a trick until you expand one example. Take{' '}
          <M>{String.raw`A = k[x]`}</M> over <M>{String.raw`B = k`}</M>, so{' '}
          <M>{String.raw`A\tensor_B A = k[x_1,x_2]`}</M> and{' '}
          <M>{String.raw`I=(x_1-x_2)`}</M> is the ideal of the diagonal. Compute{' '}
          <M>{String.raw`1\tensor x^m - x^m\tensor 1`}</M>, throw away{' '}
          <M>{String.raw`I^2`}</M> — which is where all the second-order terms live — and the
          derivative <M>{String.raw`mx^{m-1}`}</M> falls out.
        </p>
        <DiagonalIdealWidget />
      </Expand>

      <Theorem num="21.2.24">
        The natural morphism <M>{String.raw`f\colon \Omega_{A/B} \to I/I^2`}</M> induced by the
        universal property of <M>{String.raw`\Omega_{A/B}`}</M> is an isomorphism.
      </Theorem>

      <Proof>
        <p>
          We will show this as follows. (i) We will show that <M>{String.raw`f`}</M> is surjective,
          and (ii) we will describe <M>{String.raw`g\colon I/I^2 \to \Omega_{A/B}`}</M> such that{' '}
          <M>{String.raw`g \circ f\colon \Omega_{A/B} \to \Omega_{A/B}`}</M> is the identity (showing
          that <M>{String.raw`f`}</M> is injective).
        </p>
        <p>
          (i) The map <M>{String.raw`f`}</M> sends <M>{String.raw`da`}</M> to{' '}
          <M>{String.raw`1 \tensor a - a \tensor 1`}</M>, and such elements generate{' '}
          <M>{String.raw`I`}</M> (§21.2.23), so <M>{String.raw`f`}</M> is surjective.
        </p>
        <p>
          (ii) Consider the map <M>{String.raw`A \tensor_B A \to \Omega_{A/B}`}</M> defined by{' '}
          <M>{String.raw`x \tensor y \mapsto x\,dy`}</M>. (This is a well-defined map, by the
          universal property of <M>{String.raw`\tensor`}</M>, see §1.3.5.) Define{' '}
          <M>{String.raw`g\colon I/I^2 \to \Omega_{A/B}`}</M> as the restriction of this map to{' '}
          <M>{String.raw`I`}</M>. We need to check that this is well-defined, i.e., that elements of{' '}
          <M>{String.raw`I^2`}</M> are sent to <M>{String.raw`0`}</M>, i.e., we need that
        </p>
        <MD>{String.raw`\left(\sum x_i \tensor y_i\right)\left(\sum x'_j \tensor y'_j\right) = \sum_{i,j} x_ix'_j \tensor y_iy'_j \mapsto 0`}</MD>
        <p>
          when <M>{String.raw`\sum_i x_iy_i = \sum x'_jy'_j = 0`}</M>. But by the Leibniz rule,
        </p>
        <MD>{String.raw`\begin{aligned}
\sum_{i,j} x_ix'_j\,d(y_iy'_j)
  &= \sum_{i,j} x_ix'_jy_i\,dy'_j + \sum_{i,j} x_ix'_jy'_j\,dy_i\\
  &= \left(\sum_i x_iy_i\right)\left(\sum_j x'_j\,dy'_j\right) + \left(\sum_i x_i\,dy_i\right)\left(\sum_j x'_jy'_j\right)\\
  &= 0.
\end{aligned}`}</MD>
        <p>
          Then <M>{String.raw`g \circ f`}</M> is indeed the identity, as
        </p>
        <MD>{String.raw`da \ \overset{f}{\longmapsto}\ 1 \tensor a - a \tensor 1 \ \overset{g}{\longmapsto}\ 1\,da - a\,d1 = da`}</MD>
        <p>as desired.</p>
      </Proof>

      <Exercise num="21.2.N" title="easy exercise">
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of schemes, with open
        subschemes <M>{String.raw`\Spec A \subset X`}</M> and{' '}
        <M>{String.raw`\Spec B \subset Y`}</M>, with{' '}
        <M>{String.raw`\Spec A \subset \pi^{-1}(\Spec B)`}</M>. Identify{' '}
        <M>{String.raw`\Omega_{X/Y}|_{\Spec A}`}</M> with{' '}
        <M>{String.raw`\widetilde{\Omega_{A/B}}`}</M>, and identify{' '}
        <M>{String.raw`d\colon \Gamma(\Spec A, \sO_X) \to \Gamma(\Spec A, \Omega_{X/Y})`}</M> with{' '}
        <M>{String.raw`d\colon A \to \Omega_{A/B}`}</M>. Thus the global construction indeed
        naturally &ldquo;glues together&rdquo; the affine construction.
      </Exercise>

      <p>
        We can now use our understanding of how <M>{String.raw`\Omega`}</M> works on affine open sets
        to generalize previous statements to non-affine settings.
      </p>

      <Exercise num="21.2.O">
        If <M>{String.raw`U \subset X`}</M> is an open subset, show that the map (21.2.20.1) is a
        derivation.
      </Exercise>

      <Exercise num="21.2.P">
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is{' '}
        <C id="locally-of-finite-type">locally of finite type</C>, and <M>{String.raw`Y`}</M> (and
        hence <M>{String.raw`X`}</M>) is <C id="locally-noetherian">locally Noetherian</C>. Show that{' '}
        <M>{String.raw`\Omega_{X/Y}`}</M> is a <C id="coherent-sheaf">coherent sheaf</C> on{' '}
        <M>{String.raw`X`}</M>. (Feel free to weaken the Noetherian hypotheses for weaker
        conclusions.)
      </Exercise>

      <Exercise num="21.2.Q">
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is{' '}
        <C id="smooth-morphism">smooth</C> of relative dimension <M>{String.raw`n`}</M>. Prove that{' '}
        <M>{String.raw`\Omega_{X/Y}`}</M> is locally free of rank <M>{String.raw`n`}</M>. Hint: the
        Jacobian description of <M>{String.raw`\Omega`}</M>, Exercise 21.2.E.
      </Exercise>

      <p>
        The relative cotangent exact sequence and the conormal exact sequence for schemes now
        directly follow.
      </p>

      <Theorem num="21.2.25">
        <p>
          (a) (<em>relative cotangent exact sequence</em>) Suppose{' '}
          <M>{String.raw`X \xrightarrow{\ \pi\ } Y \xrightarrow{\ \rho\ } Z`}</M> are morphisms of
          schemes. Then there is an exact sequence of quasicoherent sheaves on{' '}
          <M>{String.raw`X`}</M>
        </p>
        <MD>{String.raw`\pi^*\Omega_{Y/Z} \longrightarrow \Omega_{X/Z} \longrightarrow \Omega_{X/Y} \longrightarrow 0,`}</MD>
        <p>globalizing Theorem 21.2.9.</p>
        <p>
          (b) (<em>conormal exact sequence</em>) Suppose{' '}
          <M>{String.raw`\rho\colon Y \to Z`}</M> is a morphism of schemes, and{' '}
          <M>{String.raw`i\colon X \into Y`}</M> is a closed embedding, with conormal sheaf{' '}
          <M>{String.raw`\mathscr{N}^\vee_{X/Y}`}</M>. Then there is an exact sequence of sheaves on{' '}
          <M>{String.raw`X`}</M>:
        </p>
        <MD>{String.raw`\mathscr{N}^\vee_{X/Y} \xrightarrow{\ \delta\ } i^*\Omega_{Y/Z} \longrightarrow \Omega_{X/Z} \longrightarrow 0,`}</MD>
        <p>globalizing Theorem 21.2.12.</p>
      </Theorem>

      <Exercise num="21.2.R">
        Prove Theorem 21.2.25. (What needs to be checked?)
      </Exercise>

      <p>
        You should expect these exact sequences to be left-exact as well in the presence of
        appropriate smoothness (see Remark 21.2.10 and §21.2.13). The following is an important
        special case for the relative cotangent sequence. (Theorem 21.3.7 will give a similar
        statement for the conormal exact sequence, for smooth varieties.)
      </p>

      <Exercise num="21.2.S" title="left-exactness of the relative cotangent sequence when π and ρ are smooth">
        Show that the relative cotangent exact sequence is exact on the left if{' '}
        <M>{String.raw`\pi`}</M> and <M>{String.raw`\rho`}</M> are smooth. Hint: the{' '}
        <M>{String.raw`(m+n) \times (m+n)`}</M> matrix you used in Exercise 12.6.D is &ldquo;block
        upper triangular&rdquo;.
      </Exercise>

      <p>
        <RunIn>21.2.26. Pulling back relative differentials.</RunIn> Not surprisingly, the sheaf of
        relative differentials pull back, and behave well under <C id="base-change">base change</C>.
      </p>

      <Theorem num="21.2.27" title="pullback of differentials">
        <p>(a) If</p>
        <Diagram
          nodes={[
            { id: 'Xp', at: [0, 0], label: 'X′' },
            { id: 'X', at: [1, 0], label: 'X' },
            { id: 'Yp', at: [0, 1], label: 'Y′' },
            { id: 'Y', at: [1, 1], label: 'Y' },
          ]}
          arrows={[
            { from: 'Xp', to: 'X', label: 'μ' },
            { from: 'Xp', to: 'Yp' },
            { from: 'X', to: 'Y' },
            { from: 'Yp', to: 'Y' },
          ]}
          cell={[110, 74]}
        />
        <p>
          is a commutative diagram of schemes, there is a natural homomorphism{' '}
          <M>{String.raw`\mu^*\Omega_{X/Y} \to \Omega_{X'/Y'}`}</M> of quasicoherent sheaves on{' '}
          <M>{String.raw`X'`}</M>. An important special case is <M>{String.raw`Y = Y'`}</M>.
        </p>
        <p>
          (b) (<M>{String.raw`\Omega`}</M> <em>behaves well under base change</em>) If furthermore
          the above diagram is a <C id="cartesian-diagram">Cartesian square</C> (so{' '}
          <M>{String.raw`X' \iso X \times_Y Y'`}</M>) then{' '}
          <M>{String.raw`\mu^*\Omega_{X/Y} \to \Omega_{X'/Y'}`}</M> is an isomorphism.
        </p>
      </Theorem>

      <Exercise num="21.2.T">
        Derive Theorem 21.2.27 from Exercise 21.2.K. (Why does the construction of
        Exercise 21.2.K(a) &ldquo;glue well&rdquo;?)
      </Exercise>

      <p>
        As a particular case of Theorem 21.2.27(b), the fiber of the sheaf of relative differentials
        is indeed the sheaf of differentials of the fiber. Thus the sheaf of differentials notion
        indeed &ldquo;glues together&rdquo; the differentials on each fiber.
      </p>

      <Exercise num="21.2.U">
        Suppose <M>{String.raw`\alpha\colon X \to Z`}</M> and{' '}
        <M>{String.raw`\beta\colon Y \to Z`}</M> are two morphisms. Describe an isomorphism{' '}
        <M>{String.raw`\Omega_{X\times_Z Y/Z} \iso \alpha^*\Omega_{X/Z} \oplus \beta^*\Omega_{Y/Z}`}</M>.
      </Exercise>
    </Section>
  )
}
