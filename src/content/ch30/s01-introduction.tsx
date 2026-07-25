import {
  Section, M, MD, EqTag, C, Expand, Definition, Proposition, Exercise, Proof, RunIn, Cite,
} from '@/ui'
import {
  PerfectPairingWidget, ProjectiveDualityWidget, ResiduePuzzleWidget, TwoPlanesWidget,
} from './widgets'

export default function S30_1() {
  return (
    <Section num="30.1" title="Introduction">
      <p>
        We first met <C id="serre-duality">Serre duality</C> in §18.4 (Theorem 18.5.1), and we have
        repeatedly seen how useful it is. We will prove Theorem 18.5.1 (Corollary 30.3.10, combined
        with Exercise 30.4.I, see Remark 30.4.9), as well as stronger versions, and we will be left
        with a desire to prove even more. We give three statements (Serre duality for{' '}
        <C id="vector-bundle">vector bundles</C>; Serre duality for <M>{String.raw`\Hom`}</M>; and
        Serre duality for <M>{String.raw`\Ext`}</M>), in two versions (functorial and trace). (These
        names are idiosyncratic and nonstandard.) We give several variants for a number of reasons.
        First, the easier statements will be easier to prove, and the hardest statements we won’t be
        able to prove here. Second, they may help give you experience in knowing how to know what to
        hope for, and what to try to prove.
      </p>

      <p>
        Throughout this chapter, <M>{String.raw`X`}</M> will be a{' '}
        <C id="projective-scheme">projective <M>{String.raw`k`}</M>-scheme</C> of pure{' '}
        <C id="dimension">dimension</C> <M>{String.raw`n`}</M>. We will want a{' '}
        <C id="coherent-sheaf">coherent sheaf</C> <M>{String.raw`\omega`}</M> (or with more
        precision, <M>{String.raw`\omega_X`}</M>, or even better, <M>{String.raw`\omega_{X/k}`}</M>)
        on <M>{String.raw`X`}</M>, the <C id="dualizing-sheaf">dualizing sheaf</C>, which will play a
        role in the statements of duality. For the best statements, we will want a{' '}
        <C id="trace-map">trace morphism</C>
      </p>
      <EqTag tag="30.1.0.1">{String.raw`t \colon H^n(X, \omega_X) \to k.`}</EqTag>

      <p>
        <RunIn>
          30.1.1. Desideratum: the determinant of the cotangent bundle is dualizing for smooth
          varieties.
        </RunIn>
        If <M>{String.raw`X`}</M> is <C id="smoothness">smooth</C>, we will want{' '}
        <M>{String.raw`\omega_X = K_X`}</M> in this case (recall{' '}
        <M>{String.raw`K_X = \det \Omega_X`}</M>) — the miracle that the{' '}
        <C id="canonical-bundle">canonical bundle</C> is Serre-dualizing (§18.5.2). In particular,{' '}
        <M>{String.raw`\omega_X`}</M> is an <C id="invertible-sheaf">invertible sheaf</C>. This will
        be disturbingly harder to prove than the basic duality statements we show; we will only get
        to it later (Exercise 30.4.I). But we will prove more, for example that{' '}
        <M>{String.raw`\omega_X`}</M> is an invertible sheaf if <M>{String.raw`X`}</M> is a{' '}
        <C id="regular-embedding">regular embedding</C> in a smooth <C id="variety">variety</C>{' '}
        (Exercise 30.4.H).
      </p>

      <p>
        <RunIn>30.1.2. Desideratum: Serre duality for vector bundles.</RunIn>
        The first version of duality, which (along with Desideratum 30.1.1) gives Theorem 18.5.1, is
        the following: if <M>{String.raw`\sF`}</M> is{' '}
        <C id="locally-free-sheaf">locally free</C> of finite <M>{String.raw`\rank`}</M>, then we
        have a functorial isomorphism
      </p>
      <EqTag tag="30.1.2.1">{String.raw`H^i(X, \sF) \iso H^{n-i}(X, \sF^\vee \otimes \omega_X)^\vee.`}</EqTag>
      <p>
        More precisely, we want to construct a particular isomorphism (30.1.2.1), or equivalently, a
        particular <C id="perfect-pairing">perfect pairing</C>{' '}
        <M>{String.raw`H^i(X, \sF) \times H^{n-i}(X, \sF^\vee \otimes \omega_X) \to k`}</M>. This
        isomorphism will be functorial in <M>{String.raw`\sF`}</M>, i.e., it gives a{' '}
        <C id="natural-isomorphism">natural isomorphism</C> of covariant{' '}
        <C id="functor">functors</C>
      </p>
      <EqTag tag="30.1.2.2">{String.raw`H^i(X, \cdot) \xrightarrow{\ \sim\ } H^{n-i}(X, \cdot^\vee \otimes \omega_X)^\vee.`}</EqTag>
      <p>We call this <strong>functorial Serre duality for vector bundles</strong>.</p>

      <p>
        Better still, there should be a <C id="cup-product">cup product</C> in{' '}
        <C id="sheaf-cohomology">cohomology</C>, which can be used to construct a map{' '}
        <M>{String.raw`H^i(X, \sF) \times H^{n-i}(X, \sF^\vee \otimes \omega_X) \to H^n(X, \omega_X)`}</M>.
        This should be functorial in <M>{String.raw`\sF`}</M> (in the sense that we get a{' '}
        <C id="natural-transformation">natural transformation</C> of functors{' '}
        <M>{String.raw`H^i(X, \cdot) \to H^{n-i}(X, \cdot^\vee \otimes \omega_X)^\vee \otimes H^n(X, \omega_X)`}</M>).
        Combined with the trace map (30.1.0.1), we get a map{' '}
        <M>{String.raw`H^i(X, \sF) \times H^{n-i}(X, \sF^\vee \otimes \omega_X) \to k`}</M>, which
        should yield (30.1.2.2). We call this the <strong>trace version of Serre duality for
        vector bundles</strong>. (This was hinted at after the statement of Theorem 18.5.1.)
      </p>

      <p>
        In fact, the trace version of Serre duality for vector bundles (and hence the functorial
        version) is true when <M>{String.raw`X`}</M> is{' '}
        <C id="cohen-macaulay">Cohen-Macaulay</C>, and in particular when <M>{String.raw`X`}</M> is
        smooth. We will prove the functorial version (see Corollary 30.3.10). We will give an
        indication of how the trace version can be proved in Remark 30.3.15.
      </p>

      <p>
        <RunIn>
          30.1.3. Desideratum: duality for more general <em>X</em> and <em>F</em>.
        </RunIn>
        A weaker sort of duality will hold with weaker hypotheses. We will show that (without
        Cohen-Macaulay hypotheses) for any coherent sheaf <M>{String.raw`\sF`}</M> on a pure{' '}
        <M>{String.raw`n`}</M>-dimensional projective <M>{String.raw`k`}</M>-scheme{' '}
        <M>{String.raw`X`}</M>, there is a functorial isomorphism
      </p>
      <EqTag tag="30.1.3.1">{String.raw`\Hom(\sF, \omega_X) \xrightarrow{\ \sim\ } H^n(X, \sF)^\vee.`}</EqTag>
      <p>We call this <strong>functorial Serre duality for <M>{String.raw`\Hom`}</M></strong>.</p>

      <p>
        In parallel with Serre duality for vector bundles, we have a natural candidate for the
        perfect pairing:
      </p>
      <EqTag tag="30.1.3.2">{String.raw`\Hom(\sF, \omega_X) \times H^n(X, \sF) \longrightarrow H^n(X, \omega_X) \xrightarrow{\ t\ } k,`}</EqTag>
      <p>
        where the trace map <M>{String.raw`t`}</M> is some linear functional on{' '}
        <M>{String.raw`H^n(X, \omega_X)`}</M>. If this composition is a perfect pairing, we say that{' '}
        <M>{String.raw`X`}</M> (with the additional data of{' '}
        <M>{String.raw`(\omega_X, t)`}</M>) satisfies the <strong>trace version of Serre duality
        for <M>{String.raw`\Hom`}</M></strong>. Unlike the trace version of Serre duality for vector
        bundles, we already know what the “cup product” map{' '}
        <M>{String.raw`\Hom(\sF, \omega_X) \times H^n(X, \sF) \to H^n(X, \omega_X)`}</M> is: an
        element <M>{String.raw`[\sigma \colon \sF \to \omega_X]`}</M> of{' '}
        <M>{String.raw`\Hom(\sF, \omega_X)`}</M> induces — by covariance of{' '}
        <M>{String.raw`H^n(X, \cdot)`}</M>, see §18.1 — a map{' '}
        <M>{String.raw`H^n(X, \sF) \to H^n(X, \omega_X)`}</M>. The resulting pairing is clearly
        functorial in <M>{String.raw`\sF`}</M>, so the trace version of Serre duality for{' '}
        <M>{String.raw`\Hom`}</M> implies the functorial version. Unlike the case of Serre duality
        for vector bundles, the functorial version of Serre duality for{' '}
        <M>{String.raw`\Hom`}</M> also implies the trace version:
      </p>

      <Exercise num="30.1.A">
        <p>
          Show that the functorial version of Serre duality for <M>{String.raw`\Hom`}</M> implies
          the trace version. In other words, the trace map is already implicit in the functorial
          isomorphism <M>{String.raw`\Hom(\sF, \omega_X) \to H^n(X, \sF)^\vee`}</M>.{' '}
          <em>Hint:</em> consider the commuting diagram (coming from functoriality)
        </p>
        <MD>{String.raw`
\begin{array}{ccc}
\Hom(\sF, \omega_X) & \longrightarrow & H^n(X, \sF)^\vee \\[2pt]
\big\uparrow & & \big\uparrow \\[2pt]
\Hom(\omega_X, \omega_X) & \longrightarrow & H^n(X, \omega_X)^\vee.
\end{array}
`}</MD>
      </Exercise>

      <Definition num="30.1.4">
        <p>
          Suppose <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-scheme of pure
          dimension <M>{String.raw`n`}</M>. A coherent sheaf{' '}
          <M>{String.raw`\omega = \omega_X = \omega_{X/k}`}</M> along with a map{' '}
          <M>{String.raw`t \colon H^n(X, \omega_X) \to k`}</M> is called <strong>dualizing</strong>{' '}
          if the natural map (cf. (30.1.3.1))
        </p>
        <EqTag tag="30.1.4.1">{String.raw`\Hom(\sF, \omega_X) \times H^n(X, \sF) \longrightarrow H^n(X, \omega_X) \xrightarrow{\ t\ } k`}</EqTag>
        <p>
          is a perfect pairing for all coherent sheaves <M>{String.raw`\sF`}</M> on{' '}
          <M>{String.raw`X`}</M>. We call <M>{String.raw`\omega_X`}</M> the{' '}
          <strong>dualizing sheaf</strong> and <M>{String.raw`t`}</M> the{' '}
          <strong>trace map</strong>. (The earlier discussion of <M>{String.raw`\omega_X`}</M> and{' '}
          <M>{String.raw`t`}</M> was aspirational. This now is a definition.) If{' '}
          <M>{String.raw`X`}</M> has such <M>{String.raw`(\omega_X, t)`}</M>, we say that{' '}
          <M>{String.raw`X`}</M> <strong>satisfies Serre duality (for{' '}
          <M>{String.raw`\Hom`}</M>)</strong>. The following proposition justifies the use of the
          word “the” (as opposed to “a”) in the phrase “the dualizing sheaf”.
        </p>
      </Definition>

      <Expand kind="widget" title="What a perfect pairing is, and what fails when it isn’t">
        <p>
          Definition 30.1.4 is a demand made at every coherent sheaf at once, but the demand itself
          is the smallest piece of linear algebra there is: a bilinear map{' '}
          <M>{String.raw`V \times W \to k`}</M> is perfect when the induced{' '}
          <M>{String.raw`V \to W^\vee`}</M> is an isomorphism. Break the matrix and watch a nonzero
          morphism to <M>{String.raw`\omega_X`}</M> become invisible to all of{' '}
          <M>{String.raw`H^n`}</M>.
        </p>
        <PerfectPairingWidget />
      </Expand>

      <Proposition num="30.1.5">
        <p>
          — If a dualizing sheaf and trace <M>{String.raw`(\omega_X, t)`}</M> exists for{' '}
          <M>{String.raw`X`}</M>, this data is unique up to unique isomorphism.
        </p>
      </Proposition>

      <Proof>
        <p>
          Suppose we have two such <M>{String.raw`(\omega_X, t)`}</M> and{' '}
          <M>{String.raw`(\omega'_X, t')`}</M>. From the two morphisms
        </p>
        <EqTag tag="30.1.5.1">{String.raw`
\begin{array}{ccccc}
\Hom(\sF, \omega_X) \times H^n(X, \sF) & \longrightarrow & H^n(X, \omega_X) & \xrightarrow{\ t\ } & k \\[4pt]
\Hom(\sF, \omega'_X) \times H^n(X, \sF) & \longrightarrow & H^n(X, \omega'_X) & \xrightarrow{\ t'\ } & k,
\end{array}
`}</EqTag>
        <p>
          we get a natural bijection{' '}
          <M>{String.raw`\Hom(\sF, \omega_X) \iso \Hom(\sF, \omega'_X)`}</M>, which is functorial in{' '}
          <M>{String.raw`\sF`}</M>. By the typical <C id="universal-property">universal property</C>{' '}
          argument (Exercise 1.3.Z), this induces a (unique) isomorphism{' '}
          <M>{String.raw`\omega_X \iso \omega'_X`}</M>. From (30.1.5.1), under this isomorphism, the
          two trace maps <M>{String.raw`t`}</M> and <M>{String.raw`t'`}</M> must be the same too.
        </p>
      </Proof>

      <p>
        We will prove the functorial and trace versions of Serre duality for{' '}
        <M>{String.raw`\Hom`}</M> in Corollary 30.3.12. The special case of{' '}
        <C id="projective-space">projective space</C> will be a key ingredient; we prove this case
        now.
      </p>

      <p>
        <RunIn>
          30.1.6. Serre duality (for <M>{String.raw`\Hom`}</M>) for projective space.
        </RunIn>
        Define <M>{String.raw`\omega_{\P^n_k}`}</M> (or just <M>{String.raw`\omega`}</M> for
        convenience) as <M>{String.raw`\sO_{\P^n_k}(-n-1)`}</M>. Let <M>{String.raw`t`}</M> be any
        isomorphism <M>{String.raw`H^n(\P^n_k, \omega_{\P^n_k}) \to k`}</M> (Theorem 18.1.3). As the
        notation suggests, <M>{String.raw`(\omega_{\P^n_k}, t)`}</M> will be dualizing for projective
        space <M>{String.raw`\P^n_k`}</M>.
      </p>

      <Exercise num="30.1.B">
        <p>
          Suppose <M>{String.raw`\sF = \sO_{\P^n_k}(m)`}</M>. Show that the natural map (30.1.4.1) is
          a perfect perfect pairing. (<em>Hint:</em> do this by hand. See the discussion after
          Theorem 18.1.3.) Hence show that if <M>{String.raw`\sF`}</M> is a direct sum of{' '}
          <C id="line-bundle">line bundles</C> on <M>{String.raw`\P^n_k`}</M>, the natural map
          (30.1.4.1) is a perfect pairing.
        </p>
      </Exercise>

      <Expand kind="widget" title="Do Exercise 30.1.B in numbers">
        <p>
          The whole of Serre duality on <M>{String.raw`\P^n`}</M> is the coincidence of two binomial
          coefficients, and it is worth watching that coincidence happen. Slide{' '}
          <M>{String.raw`m`}</M> across the “gap” <M>{String.raw`-n-1 < m < 0`}</M> where both sides
          are zero, and past it in either direction.
        </p>
        <ProjectiveDualityWidget />
      </Expand>

      <Proposition num="30.1.7">
        <p>
          — The functorial version (and hence the trace version by Exercise 30.1.A) of Serre duality
          for <M>{String.raw`\Hom`}</M> holds for <M>{String.raw`\P^n_k`}</M>.
        </p>
      </Proposition>

      <Proof>
        <p>We wish to show that the (functorial) natural map</p>
        <MD>{String.raw`\Hom(\sF, \omega_{\P^n_k}) \xrightarrow{\ \sim\ } H^n(\P^n_k, \sF)^\vee,`}</MD>
        <p>
          coming from the cup pairing and the choice of isomorphism <M>{String.raw`t`}</M>, is an
          isomorphism (cf. (30.1.3.1)). Fix a coherent sheaf <M>{String.raw`\sF`}</M> on{' '}
          <M>{String.raw`\P^n_k`}</M>. By Theorem 15.3.1, we can present <M>{String.raw`\sF`}</M> as
        </p>
        <EqTag tag="30.1.7.1">{String.raw`0 \longrightarrow \sG \longrightarrow \mathscr{E} \longrightarrow \sF \longrightarrow 0`}</EqTag>
        <p>
          where <M>{String.raw`\mathscr{E}`}</M> is a finite direct sum of line bundles, and{' '}
          <M>{String.raw`\sG`}</M> is coherent. Applying the{' '}
          <C id="left-exact-functor">left-exact functor</C>{' '}
          <M>{String.raw`\Hom(\cdot, \omega_{\P^n_k})`}</M> to (30.1.7.1), we have the{' '}
          <C id="exact-sequence">exact sequence</C>
        </p>
        <EqTag tag="30.1.7.2">{String.raw`0 \longrightarrow \Hom(\sF, \omega_{\P^n_k}) \longrightarrow \Hom(\mathscr{E}, \omega_{\P^n_k}) \longrightarrow \Hom(\sG, \omega_{\P^n_k}).`}</EqTag>
        <p>
          Taking the <C id="long-exact-sequence">long exact sequence</C> in cohomology for (30.1.7.1)
          and dualizing, we have the exact sequence
        </p>
        <EqTag tag="30.1.7.3">{String.raw`0 \longrightarrow H^n(\P^n_k, \sF)^\vee \longrightarrow H^n(\P^n_k, \mathscr{E})^\vee \longrightarrow H^n(\P^n_k, \sG)^\vee`}</EqTag>
        <p>The (functorial) pairing (30.1.3.2) gives a map from (30.1.7.2) to (30.1.7.3):</p>
        <EqTag tag="30.1.7.4">{String.raw`
\begin{array}{ccccccccc}
0 & \longrightarrow & 0 & \longrightarrow & H^n(\P^n_k, \sF)^\vee & \longrightarrow & H^n(\P^n_k, \mathscr{E})^\vee & \longrightarrow & H^n(\P^n_k, \sG)^\vee \\[2pt]
{\scriptstyle \alpha}\big\uparrow & & {\scriptstyle \beta}\big\uparrow & & {\scriptstyle \gamma}\big\uparrow & & {\scriptstyle \delta}\big\uparrow & & {\scriptstyle \epsilon}\big\uparrow \\[2pt]
0 & \longrightarrow & 0 & \longrightarrow & \Hom(\sF, \omega_{\P^n_k}) & \longrightarrow & \Hom(\mathscr{E}, \omega_{\P^n_k}) & \longrightarrow & \Hom(\sG, \omega_{\P^n_k})
\end{array}
`}</EqTag>
        <p>
          Maps <M>{String.raw`\alpha`}</M> and <M>{String.raw`\beta`}</M> are obviously isomorphisms,
          and Exercise 30.1.B shows that <M>{String.raw`\delta`}</M> is an isomorphism. Thus by the
          subtle version of the <C id="five-lemma">Five Lemma</C> (Exercise 1.7.D, as{' '}
          <M>{String.raw`\beta`}</M> and <M>{String.raw`\delta`}</M> are injective and{' '}
          <M>{String.raw`\alpha`}</M> is surjective), <M>{String.raw`\gamma`}</M> is injective. This
          shows that the natural map{' '}
          <M>{String.raw`\Hom(\sF', \omega_{\P^n_k}) \to H^n(\P^n_k, \sF')^\vee`}</M> is injective
          for all coherent sheaves <M>{String.raw`\sF'`}</M>, and in particular for{' '}
          <M>{String.raw`\sF' = \sG`}</M>. Thus <M>{String.raw`\epsilon`}</M> is injective. Then by
          the dual of the subtle version of the Five Lemma (as <M>{String.raw`\beta`}</M> and{' '}
          <M>{String.raw`\delta`}</M> are surjective, and <M>{String.raw`\epsilon`}</M> is
          injective), <M>{String.raw`\gamma`}</M> is surjective.
        </p>
      </Proof>

      <Expand kind="why" title="Why the proof can bootstrap from line bundles to everything">
        <p>
          The manoeuvre in Proposition 30.1.7 is worth naming, because it recurs. Duality is known
          for the “easy” sheaves — the direct sums of line bundles. Every coherent sheaf sits in a
          presentation (30.1.7.1) with an easy sheaf in the middle. The Five Lemma then gives
          <em> injectivity</em> of <M>{String.raw`\gamma`}</M> for <em>every</em> coherent sheaf,
          because the only inputs it needs are the two isomorphisms{' '}
          <M>{String.raw`\alpha, \beta`}</M> and the isomorphism <M>{String.raw`\delta`}</M> coming
          from the easy sheaf. Having injectivity for every coherent sheaf is a strictly stronger
          hypothesis than we started with; feed it back in at{' '}
          <M>{String.raw`\sF' = \sG`}</M>, and the same Five Lemma — now with{' '}
          <M>{String.raw`\epsilon`}</M> injective — hands back surjectivity. One turn of the crank
          upgrades “iso for easy sheaves” to “iso for all sheaves”.
        </p>
      </Expand>

      <p>
        <RunIn>30.1.8. Mathematical puzzle.</RunIn>
        Here is a puzzle to force you to confront a potentially confusing point. We will see that
        Desideratum 30.1.1 holds for <M>{String.raw`\P^1`}</M>, so{' '}
        <M>{String.raw`\omega_{\P^1} \iso \Omega_{\P^1}`}</M>. What then is the trace map{' '}
        <M>{String.raw`t \colon H^1(\P^1, \Omega_{\P^1}) \to k`}</M>? The{' '}
        <C id="cech-cohomology">Čech complex</C> for{' '}
        <M>{String.raw`H^1(\P^1, \Omega_{\P^1})`}</M> (with the usual cover of{' '}
        <M>{String.raw`\P^1`}</M>) is given by
      </p>
      <EqTag tag="30.1.8.1">{String.raw`0 \longrightarrow \Omega_{\P^1}(U_0) \times \Omega_{\P^1}(U_1) \xrightarrow{\ \alpha\ } \Omega_{\P^1}(U_0 \cap U_1) \longrightarrow 0.`}</EqTag>
      <p>
        If <M>{String.raw`U_0 = \Spec k[x]`}</M>, and{' '}
        <M>{String.raw`U_0 \cap U_1 = \Spec k[x, 1/x]`}</M>, then the{' '}
        <C id="differential">differentials</C> on <M>{String.raw`U_0 \cap U_1`}</M> are those of the
        form <M>{String.raw`f(x)\, dx`}</M> where <M>{String.raw`f(x)`}</M> is a Laurent polynomial
        (for example: <M>{String.raw`(x^{-3} + x^{-1} + 3 + 17x^4)\, dx`}</M>). To compute{' '}
        <M>{String.raw`H^1(\P^1, \Omega_{\P^1})`}</M>, we need to find which such differentials on{' '}
        <M>{String.raw`U_0 \cap U_1`}</M> are in the image of <M>{String.raw`\alpha`}</M> in
        (30.1.8.1). Clearly any term of the form <M>{String.raw`x^i\, dx`}</M> (for{' '}
        <M>{String.raw`i \ge 0`}</M>) extends to a differential on <M>{String.raw`U_0`}</M>, and thus
        is in the image of <M>{String.raw`\alpha`}</M>. A short calculation shows that any term of
        the form <M>{String.raw`x^i\, dx`}</M> (<M>{String.raw`i < -1`}</M>) extends to a differential
        on <M>{String.raw`U_1`}</M>. Thus the <C id="cokernel">cokernel</C> of{' '}
        <M>{String.raw`\alpha`}</M> can be described as the one-dimensional{' '}
        <M>{String.raw`k`}</M>-vector space generated by <M>{String.raw`x^{-1}\, dx`}</M>. We have an
        obvious isomorphism to <M>{String.raw`k`}</M>: take the coefficient of{' '}
        <M>{String.raw`x^{-1}\, dx`}</M>, which can be interpreted as “take the{' '}
        <C id="residue">residue</C> at <M>{String.raw`0`}</M>”. But there is another choice, which is
        equally good: take the residue at <M>{String.raw`\infty`}</M> — certainly there is no reason
        to privilege <M>{String.raw`0`}</M> over <M>{String.raw`\infty`}</M> (or{' '}
        <M>{String.raw`U_0`}</M> over <M>{String.raw`U_1`}</M>)! But these two residues are not the
        same — they add to <M>{String.raw`0`}</M> (as you can quickly calculate — you may also
        believe it because of the Residue Theorem in the theory of{' '}
        <C id="riemann-surface">Riemann surfaces</C>). So: which one is the trace?
      </p>

      <Expand kind="widget" title="Turn the crank on the puzzle">
        <p>
          There is nothing hidden here: the Čech complex has two terms, and every Laurent monomial
          is visibly disposed of by one of the two charts, except one. Set the coefficients yourself
          and watch which terms are absorbed where, and watch the two candidate traces disagree by a
          sign.
        </p>
        <ResiduePuzzleWidget />
      </Expand>

      <p>
        <RunIn>30.1.9. Desideratum: a stronger version of duality, involving Ext.</RunIn>
      </p>

      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 text-[15px] italic leading-relaxed text-stone-700">
        <p>Ta formule&nbsp;:</p>
        <MD>{String.raw`H^{n-p}(X, F)' = \Ext^p_{\sO}(X, F, \Omega^n)`}</MD>
        <p>
          m’excite beaucoup, car je suis bien convaincu que c’est la bonne façon d’énoncer le
          théorème de dualité à la fois dans le cas analytique et dans le cas algébrique (le plus
          important — pour moi!).
        </p>
        <p>I find your formula</p>
        <MD>{String.raw`H^{n-p}(X, F)' = \Ext^p_{\sO}(X, F, \Omega^n)`}</MD>
        <p>
          very exciting, as I am quite convinced that it is the right way to state the duality
          theorem in both the analytic case and the algebraic case (the more important one — for
          me!).
        </p>
        <p className="text-[13.5px] not-italic text-stone-600">
          — J.-P. Serre, letter to A. Grothendieck, December 22, 1955 <Cite k="GrS" at="p. 21" />
        </p>
      </blockquote>

      <p>
        The vector bundle and <M>{String.raw`\Hom`}</M> versions of Serre duality have a common
        extension. If we have an isomorphism of functors
      </p>
      <EqTag tag="30.1.9.1">{String.raw`\Ext^i(\cdot, \omega_X) \xrightarrow{\ \sim\ } H^{n-i}(X, \cdot)^\vee,`}</EqTag>
      <p>
        we say that <M>{String.raw`X`}</M> satisfies <strong>functorial Serre duality for{' '}
        <M>{String.raw`\Ext`}</M></strong>. (The case <M>{String.raw`i = 0`}</M> is functorial Serre
        duality for <M>{String.raw`\Hom`}</M>, or by Exercise 30.1.A, the trace version.) Here{' '}
        <M>{String.raw`\Ext^i`}</M> is the <C id="derived-functor">derived functor</C> of{' '}
        <M>{String.raw`\Hom`}</M>; see the start of §30.2 below.
      </p>

      <p>
        In Exercise 30.2.I, we will find that the functorial version of Serre duality for{' '}
        <M>{String.raw`\Ext`}</M> (resp. the trace version) implies the functorial version of Serre
        duality or vector bundles (resp. the trace version). Thus to prove Theorem 18.5.1, it
        suffices to prove functorial Serre duality for <M>{String.raw`\Ext`}</M>, and Desideratum
        30.1.1 (see Remark 30.4.9). We will prove the for functorial version of Serre duality for{' '}
        <M>{String.raw`\Ext`}</M> when <M>{String.raw`X`}</M> is Cohen-Macaulay in Corollary 30.3.14.
      </p>

      <p>
        <RunIn>30.1.10. Functorial Serre duality for Ext holds for projective space.</RunIn>
      </p>
      <p>
        We now prove that functorial Serre duality for <M>{String.raw`\Ext`}</M> holds for projective
        space. We will use the machinery of universal{' '}
        <C id="delta-functor"><M>{String.raw`\delta`}</M>-functors</C> (§23.2.6), so you may wish to
        either quickly skim that section, or else ignore this discussion.
      </p>

      <Exercise num="30.1.C">
        <p>
          Show that <M>{String.raw`(\Ext^i_{\P^n_k}(\cdot, \omega_{\P^n_k}))`}</M> is a
          (contravariant) universal <M>{String.raw`\delta`}</M>-functor. <em>Hint:</em>{' '}
          <M>{String.raw`\Ext`}</M> is not a derived functor in its first argument, so you can’t use
          the “projective” version of Corollary 23.2.10. Instead, use Theorem 23.2.8, and the
          existence of a surjection{' '}
          <M>{String.raw`\sO(m)^{\oplus N} \to \sF`}</M> for each <M>{String.raw`\sF`}</M>, for some{' '}
          <M>{String.raw`m < 0`}</M>.
        </p>
      </Exercise>

      <Exercise num="30.1.D">
        <p>
          Show that <M>{String.raw`(H^{n-i}(\P^n_k, \cdot)^\vee)`}</M> is a universal{' '}
          <M>{String.raw`\delta`}</M>-functor. (What are the <M>{String.raw`\delta`}</M>-maps?){' '}
          <em>Hint:</em> try the same idea as in the previous exercise.
        </p>
      </Exercise>

      <p>
        Proposition 30.1.7 gives an isomorphism of functors{' '}
        <M>{String.raw`\Ext^0_{\P^n_k}(\cdot, \omega_{\P^n_k}) \iso H^n(\P^n_k, \cdot)^\vee`}</M>, so
        by the Definition 23.2.7 of universal <M>{String.raw`\delta`}</M>-functor, we have an
        isomorphism of <M>{String.raw`\delta`}</M>-functors{' '}
        <M>{String.raw`(\Ext^i_{\P^n_k}(\cdot, \omega_{\P^n_k})) \iso (H^{n-i}(\P^n_k, \cdot)^\vee)`}</M>,
        thereby proving functorial Serre duality for <M>{String.raw`\Ext`}</M> for{' '}
        <M>{String.raw`\P^n_k`}</M>.
      </p>

      <Expand kind="reading" title="What a universal δ-functor buys you here">
        <p>
          The argument of §30.1.10 is a slogan worth internalising: <em>agree in degree zero, and be
          universal, and you agree everywhere</em>. A <M>{String.raw`\delta`}</M>-functor is a
          sequence of functors glued together by the connecting maps of every short exact sequence.
          It is <em>universal</em> when any map out of it in degree <M>{String.raw`0`}</M> extends
          uniquely to all degrees — which happens as soon as each functor can be “effaced”, killed
          by embedding the argument in something acyclic. On{' '}
          <M>{String.raw`\P^n`}</M>, both effacements are the same one: every coherent sheaf is a
          quotient of a sum of <M>{String.raw`\sO(m)`}</M>’s, and both{' '}
          <M>{String.raw`\Ext^i(\sO(m), \omega)`}</M> and{' '}
          <M>{String.raw`H^{n-i}(\P^n, \sO(m))^\vee`}</M> vanish for{' '}
          <M>{String.raw`i > 0`}</M> once <M>{String.raw`-m`}</M> is large. Turning on the
          effaceability panel in the widget above shows those vanishings appear all at once.
        </p>
      </Expand>

      <p>
        <RunIn>30.1.11. Trace version of Serre duality for Ext.</RunIn>
        As with the previous versions, the functoriality of functorial Serre duality for{' '}
        <M>{String.raw`\Ext`}</M> should come from somewhere. We should expect a natural cup product{' '}
        <M>{String.raw`\Ext^i(\sF, \omega_X) \times H^{n-i}(X, \sF) \to H^n(X, \omega_X)`}</M>, which
        coupled with the trace map (30.1.0.1) should yield the isomorphism (30.1.9.1). We call this
        the <strong>trace version of Serre duality for <M>{String.raw`\Ext`}</M></strong>. We will
        not be able to prove the trace version, as we will not define this cup product. But we will
        give some indication of how it works in §30.2.3.
      </p>

      <p>
        <RunIn>30.1.12. Necessity of Cohen-Macaulay hypotheses.</RunIn>
        We remark that the Cohen-Macaulay hypotheses are necessary everywhere they are stated. The
        following example applies in all cases. Let <M>{String.raw`X`}</M> be the union of two
        2-planes in <M>{String.raw`\P^4_k`}</M>, meeting at a point <M>{String.raw`p`}</M>. If there
        were a coherent dualizing sheaf <M>{String.raw`\omega_X`}</M> on <M>{String.raw`X`}</M>, then
        for <M>{String.raw`d \gg 0`}</M>, we would have{' '}
        <M>{String.raw`h^1(X, \sO_X(-d)) = h^1(X, \omega_X(d))`}</M> by Serre duality, which must be{' '}
        <M>{String.raw`0`}</M> by <C id="serre-vanishing">Serre vanishing</C> (Theorem 18.1.4(ii)).
        We show that this is not the case.
      </p>

      <Exercise num="30.1.E">
        <p>
          Let <M>{String.raw`H`}</M> be a <C id="hyperplane">hyperplane</C> in{' '}
          <M>{String.raw`\P^4`}</M> not passing through <M>{String.raw`p`}</M>; say{' '}
          <M>{String.raw`H`}</M> is hyperplane <M>{String.raw`x_0 = 0`}</M>. Let{' '}
          <M>{String.raw`Z`}</M> be the intersection of <M>{String.raw`dH`}</M> (the{' '}
          <C id="divisor">divisor</C> <M>{String.raw`x_0^d = 0`}</M>) with <M>{String.raw`X`}</M>.
          Show (cheaply) that for <M>{String.raw`d \ge 0`}</M>,{' '}
          <M>{String.raw`h^0(Z, \sO_Z) > 1`}</M>. Show that{' '}
          <M>{String.raw`h^1(X, \sO_X) = 0`}</M> (perhaps using an easy Čech cover, or perhaps by
          comparing the cohomology of <M>{String.raw`X`}</M> to that of its{' '}
          <C id="normalization">normalization</C>, as we did in with curves in (29.3.4.1)). Use the
          exact sequence
        </p>
        <MD>{String.raw`0 \to \sO_X(-Z) \to \sO_X \to \sO_Z \to 0`}</MD>
        <p>
          to show that <M>{String.raw`h^1(X, \sO_X(-d)) > 0`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the counterexample fail to be dualizable">
        <p>
          Two planes glued at a point is the standard object lesson: it is pure-dimensional,
          connected, projective, and still admits no dualizing sheaf, because slicing it far from
          the singular point disconnects it. The mechanism is entirely visible.
        </p>
        <TwoPlanesWidget />
      </Expand>
    </Section>
  )
}
