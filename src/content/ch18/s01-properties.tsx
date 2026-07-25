import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Corollary, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  LongExactSequenceWidget, CohomologyOfOWidget, AffineCoverWidget, SerreVanishingWidget,
} from './widgets'

export default function S1801() {
  return (
    <Section num="18.1" title="(Desired) properties of cohomology">
      <p>
        Rather than immediately defining <C id="sheaf-cohomology">cohomology</C> of{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C>, we first discuss why we care, and what properties
        it should have.
      </p>

      <p>
        As <M>{String.raw`\Gamma(X, \cdot)`}</M> is a <C id="left-exact">left-exact</C>{' '}
        <C id="functor">functor</C>, if <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> is a{' '}
        <C id="short-exact-sequence">short exact sequence</C> of quasicoherent sheaves on a{' '}
        <C id="scheme">scheme</C> <M>{String.raw`X`}</M>, then
      </p>

      <MD>{String.raw`0 \to \sF(X) \to \sG(X) \to \sH(X)`}</MD>

      <p>
        is exact. We dream that this sequence continues to the right, giving a{' '}
        <C id="long-exact-sequence">long exact sequence</C>. More explicitly, there should be some covariant
        functors <M>{String.raw`H^i`}</M> (<M>{String.raw`i \geq 0`}</M>) from quasicoherent sheaves on{' '}
        <M>{String.raw`X`}</M> to groups such that <M>{String.raw`H^0`}</M> is the{' '}
        <C id="global-sections">global section functor</C> <M>{String.raw`\Gamma`}</M>, and so that there is a
        &ldquo;long exact sequence in cohomology&rdquo;.
      </p>

      <EqTag tag="18.1.0.1">{String.raw`\begin{array}{l}
0 \longrightarrow H^0(X, \sF) \longrightarrow H^0(X, \sG) \longrightarrow H^0(X, \sH) \longrightarrow \\[6pt]
\qquad\qquad H^1(X, \sF) \longrightarrow H^1(X, \sG) \longrightarrow H^1(X, \sH) \longrightarrow \cdots
\end{array}`}</EqTag>

      <p>
        (In general, whenever we see a left-exact or <C id="right-exact-functor">right-exact</C> functor, we
        should hope for this, and in good cases our dreams will come true. The machinery behind this usually
        involves <C id="derived-functor">derived functors</C>, which we will discuss in Chapter 23.)
      </p>

      <Expand kind="widget" title="Unroll the long exact sequence, and watch it stop">
        <p>
          The dream has two halves: the sequence goes on forever to the right, and — for a{' '}
          <C id="quasicompact">quasicompact</C> <C id="separated">separated</C> scheme — almost all of it is
          zero. Property (iii) supplies the first half, property (vi) the second. Set the number of affine open
          sets in a cover and step along the staircase.
        </p>
        <LongExactSequenceWidget />
      </Expand>

      <p>
        Before defining cohomology groups of quasicoherent sheaves explicitly, we first describe their important
        properties, which are in some ways more important than the formal definition. The boxed properties will
        be the important ones.
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> is a separated and quasicompact <M>{String.raw`A`}</M>-scheme. For each
        quasicoherent sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>, we will define{' '}
        <M>{String.raw`A`}</M>-<C id="module">modules</C>{' '}
        <C id="sheaf-cohomology"><M>{String.raw`H^i(X, \sF)`}</M></C>. In particular, if{' '}
        <M>{String.raw`A = k`}</M>, they are <M>{String.raw`k`}</M>-vector spaces. In this case, we define{' '}
        <M>{String.raw`h^i(X, \sF) = \dim_k H^i(X, \sF)`}</M> (where <M>{String.raw`k`}</M> is left implicit on
        the left side).
      </p>

      <p>
        <strong>(i)</strong> Each <M>{String.raw`H^i`}</M> is a covariant functor{' '}
        <M>{String.raw`\operatorname{QCoh}_X \to \operatorname{Mod}_A`}</M>.
      </p>

      <p>
        <strong>(ii)</strong> The functor <M>{String.raw`H^0`}</M> is identified with functor{' '}
        <M>{String.raw`\Gamma`}</M>: <M>{String.raw`\boxed{H^0(X, \sF) = \Gamma(X, \sF),}`}</M> and the
        covariance of <strong>(i)</strong> for <M>{String.raw`i = 0`}</M> is just the usual covariance for{' '}
        <M>{String.raw`\Gamma`}</M> (<M>{String.raw`\sF \to \sG`}</M> induces{' '}
        <M>{String.raw`\Gamma(X, \sF) \to \Gamma(X, \sG)`}</M>).
      </p>

      <p>
        <strong>(iii)</strong> If <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> is a short exact sequence
        of quasicoherent sheaves on <M>{String.raw`X`}</M>, then we have a{' '}
        <span className="rounded border border-stone-500 px-1 py-0.5">long exact sequence</span> (18.1.0.1). The
        maps <M>{String.raw`H^i(X, \sF) \to H^i(X, \sG)`}</M> come from covariance, and similarly for{' '}
        <M>{String.raw`H^i(X, \sG) \to H^i(X, \sH)`}</M>. The <em>connecting homomorphisms</em>{' '}
        <M>{String.raw`H^i(X, \sH) \to H^{i+1}(X, \sF)`}</M> will have to be defined.
      </p>

      <p>
        <strong>(iv)</strong> If <M>{String.raw`\pi \colon X \to Y`}</M> is any{' '}
        <C id="morphism-of-schemes">morphism</C> of quasicompact separated <M>{String.raw`A`}</M>-schemes, and{' '}
        <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>, then there is a natural
        morphism <M>{String.raw`\boxed{H^i(Y, \pi_* \sF) \to H^i(X, \sF)}`}</M> extending{' '}
        <M>{String.raw`\Gamma(Y, \pi_* \sF) \to \Gamma(X, \sF)`}</M>. (Note that <M>{String.raw`\pi`}</M> is
        quasicompact and separated by the Cancellation Theorem 10.1.19 for quasicompact and separated morphisms,
        taking <M>{String.raw`Z = \Spec A`}</M> in the statement of the Cancellation Theorem, so{' '}
        <C id="pushforward-sheaf"><M>{String.raw`\pi_* \sF`}</M></C> is indeed a quasicoherent sheaf by Exercise
        13.3.F.) We will later see this as part of a larger story, the{' '}
        <em><C id="spectral-sequence">Leray spectral sequence</C></em> (Theorem 23.4.5). If{' '}
        <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on <M>{String.raw`Y`}</M>, then setting{' '}
        <M>{String.raw`\sF := \pi^* \sG`}</M> and using the <C id="adjoint-functor">adjunction map</C>{' '}
        <M>{String.raw`\sG \to \pi_* \pi^* \sG`}</M> and covariance of <strong>(ii)</strong> gives a natural{' '}
        <strong>pullback map</strong> <M>{String.raw`H^i(Y, \sG) \to H^i(X, \pi^* \sG)`}</M> (via{' '}
        <M>{String.raw`H^i(Y, \sG) \to H^i(Y, \pi_* \pi^* \sG) \to H^i(X, \pi^* \sG)`}</M>) extending{' '}
        <M>{String.raw`\Gamma(Y, \sG) \to \Gamma(X, \pi^* \sG)`}</M>. In this way, <M>{String.raw`H^i`}</M> is a
        &ldquo;<C id="contravariant-functor">contravariant functor</C> in the space&rdquo;.
      </p>

      <p>
        <strong>(v)</strong> If <M>{String.raw`\pi \colon X \to Y`}</M> is an{' '}
        <C id="affine-morphism">affine morphism</C>, and <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on{' '}
        <M>{String.raw`X`}</M>, the natural map of <strong>(iv)</strong> is an isomorphism:{' '}
        <M>{String.raw`\boxed{H^i(Y, \pi_* \sF) \; \xrightarrow{\ \sim\ } \; H^i(X, \sF)}`}</M> . When{' '}
        <M>{String.raw`\pi`}</M> is a <C id="closed-embedding">closed embedding</C> and{' '}
        <M>{String.raw`Y = \P^N_A`}</M>, this isomorphism translates calculations on arbitrary{' '}
        <C id="projective-a-scheme">projective <M>{String.raw`A`}</M>-schemes</C> to calculations on{' '}
        <M>{String.raw`\P^N_A`}</M>.
      </p>

      <p>
        <strong>(vi)</strong> (<em>affine cover cohomology vanishing</em>) If <M>{String.raw`X`}</M> can be
        covered by <M>{String.raw`n`}</M> <C id="affine-open">affine open sets</C>, then{' '}
        <M>{String.raw`\boxed{H^i(X, \sF) = 0}`}</M> for <M>{String.raw`i \geq n`}</M> for all{' '}
        <M>{String.raw`\sF`}</M>. In particular, on <C id="affine-scheme">affine schemes</C>, all higher (
        <M>{String.raw`i > 0`}</M>) quasicoherent cohomology groups vanish. The vanishing of{' '}
        <M>{String.raw`H^1`}</M> in this case, along with the long exact sequence <strong>(iii)</strong> implies
        that <M>{String.raw`\Gamma`}</M> is an <C id="exact-functor">exact functor</C> for quasicoherent sheaves
        on affine schemes, something we already knew (Exercise 13.4.A). It is also true that if{' '}
        <M>{String.raw`\dim X = n`}</M>, then <M>{String.raw`H^i(X, \sF) = 0`}</M> for all{' '}
        <M>{String.raw`i > n`}</M> and for all <M>{String.raw`\sF`}</M> (<strong>dimensional cohomology
        vanishing</strong>). We will prove this for projective <M>{String.raw`A`}</M>-schemes (Theorem 18.2.6)
        and even <C id="quasiprojective">quasiprojective</C> <M>{String.raw`A`}</M>-schemes (Exercise 22.4.T).
        See <Ref to="/ch18#s18.2">§18.2.7</Ref> for discussion of the general case.
      </p>

      <Expand kind="widget" title="Count the affines, and you have counted the cohomology">
        <p>
          Property (vi) is the cheapest theorem in the chapter and the one you will use most: a cover by{' '}
          <M>{String.raw`n`}</M> affines gives a complex with nothing past the <M>{String.raw`n`}</M>th step.
          Compare the three standard examples.
        </p>
        <AffineCoverWidget />
      </Expand>

      <p>
        <RunIn>18.1.1.</RunIn>
        <em>Side Remark: the cohomological criterion for affineness.</em> The converse to &ldquo;affine cover
        cohomology vanishing&rdquo; <strong>(vi)</strong> in the case when <M>{String.raw`n = 1`}</M> is{' '}
        Serre&rsquo;s <em>cohomological criterion for affineness</em>, <Cite k="GW" at="Thm. 12.35" />: any
        quasicompact <C id="quasiseparated">quasiseparated</C> scheme <M>{String.raw`X`}</M>, such that{' '}
        <M>{String.raw`H^i(X, \sF) = 0`}</M> for all <M>{String.raw`i > 0`}</M> and all quasicoherent{' '}
        <M>{String.raw`\sF`}</M>, must be affine. (In fact, it suffices that <M>{String.raw`H^1`}</M> of every
        quasicoherent <C id="ideal-sheaf">sheaf of ideals</C> vanishes.) We will not use this, and thus will not
        prove it.
      </p>

      <p>
        <RunIn>18.1.2.</RunIn>
        Let&rsquo;s get back to our list.
      </p>

      <p>
        <strong>(vii)</strong> The functor <M>{String.raw`H^i`}</M> behaves well under direct sums, and more
        generally under filtered <C id="colimit">colimits</C>:{' '}
        <M>{String.raw`\boxed{H^i(X, \varinjlim \sF_j) = \varinjlim H^i(X, \sF_j).}`}</M>
      </p>

      <p>
        <strong>(viii)</strong> We will also identify the cohomology of all <M>{String.raw`\sO(m)`}</M> on{' '}
        <M>{String.raw`\P^n_A`}</M>:
      </p>

      <Theorem num="18.1.3">
        <ul className="ml-5 list-disc space-y-1">
          <li>
            <M>{String.raw`H^0(\P^n_A, \sO_{\P^n_A}(m))`}</M> is a free <M>{String.raw`A`}</M>-module of rank{' '}
            <M>{String.raw`\binom{n+m}{m}`}</M> if <M>{String.raw`m \geq 0`}</M>.
          </li>
          <li>
            <M>{String.raw`H^n(\P^n_A, \sO_{\P^n_A}(m))`}</M> is a free <M>{String.raw`A`}</M>-module of rank{' '}
            <M>{String.raw`\binom{-m-1}{-n-m-1}`}</M> if <M>{String.raw`m \leq -n-1`}</M>.
          </li>
          <li>
            <M>{String.raw`H^i(\P^n_A, \sO_{\P^n_A}(m)) = 0`}</M> otherwise.
          </li>
        </ul>
      </Theorem>

      <p>We have already shown the first statement in Essential Exercise 14.1.C.</p>

      <Expand kind="widget" title="Two ranks, and nothing in between">
        <p>
          Theorem 18.1.3 is a small machine with two dials, <M>{String.raw`n`}</M> and{' '}
          <M>{String.raw`m`}</M>. Everything the rest of this chapter does with{' '}
          <C id="projective-space">projective space</C> — <C id="euler-characteristic">Euler
          characteristics</C>, Hilbert polynomials, the first glimpse of duality — is read off this table.
        </p>
        <CohomologyOfOWidget />
      </Expand>

      <p>
        Theorem 18.1.3 has a number of features that will be the first appearances of facts that we will prove
        later.
      </p>

      <ul className="ml-5 list-disc space-y-1.5">
        <li>
          The cohomology of these bundles vanish in degree above <M>{String.raw`n`}</M> (<strong>(vi)</strong>{' '}
          above, &ldquo;affine cover cohomology vanishing&rdquo;)
        </li>
        <li>
          These cohomology groups are always finitely generated <M>{String.raw`A`}</M>-modules. This will be
          true for all <C id="coherent-sheaf">coherent sheaves</C> on projective{' '}
          <M>{String.raw`A`}</M>-schemes (Theorem 18.1.4(i)), and indeed (with more work) on proper{' '}
          <M>{String.raw`A`}</M>-schemes (Grothendieck&rsquo;s Coherence Theorem 18.9.1).
        </li>
        <li>
          The top cohomology group vanishes for <M>{String.raw`m > -n-1`}</M>. (We will later see this as an
          example of Kodaira vanishing, see §21.5.7.)
        </li>
        <li>
          The top cohomology group is one-dimensional for <M>{String.raw`m = -n-1`}</M> if{' '}
          <M>{String.raw`A = k`}</M>. This is the first appearance of the{' '}
          <C id="dualizing-sheaf">dualizing sheaf</C>.
        </li>
        <li>
          There is a natural duality
          <MD>{String.raw`H^i(\P^n, \sO(m)) \times H^{n-i}(\P^n, \sO(-n-1-m)) \to H^n(\P^n, \sO(-n-1))`}</MD>
          This is the first appearance of <C id="serre-duality">Serre duality</C>. (For the case{' '}
          <M>{String.raw`n = 1`}</M>, see Example 18.5.4.)
        </li>
        <li>
          The alternating sum <M>{String.raw`\sum (-1)^i h^i(\P^n, \sO(m))`}</M> is a polynomial in{' '}
          <M>{String.raw`m`}</M>. This is a first example of a{' '}
          <C id="hilbert-polynomial">Hilbert polynomial</C>.
        </li>
      </ul>

      <p>Before proving these facts, let&rsquo;s first use them to prove interesting things, as motivation.</p>

      <p>
        By Theorem 15.3.1, for any coherent sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`\P^n_A`}</M> we can
        find a surjection <M>{String.raw`\sO(m)^{\oplus j} \to \sF`}</M>, which yields the exact sequence
      </p>

      <EqTag tag="18.1.3.1">{String.raw`0 \to \sG \to \sO(m)^{\oplus j} \to \sF \to 0`}</EqTag>

      <p>for some coherent sheaf <M>{String.raw`\sG`}</M>. We can use this to prove the following.</p>

      <Theorem num="18.1.4">
        <p>
          <em>
            (i) For any coherent sheaf <M>{String.raw`\sF`}</M> on a projective{' '}
            <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M> where <M>{String.raw`A`}</M> is{' '}
            <C id="noetherian-ring">Noetherian</C>, <M>{String.raw`H^i(X, \sF)`}</M> is a coherent (finitely
            generated) <M>{String.raw`A`}</M>-module.
          </em>
        </p>
        <p>
          <em>
            (ii) (<C id="serre-vanishing">Serre vanishing</C>) Furthermore, for{' '}
            <M>{String.raw`m \gg 0`}</M>, <M>{String.raw`H^i(X, \sF(m)) = 0`}</M> for all{' '}
            <M>{String.raw`i > 0`}</M> (even without Noetherian hypotheses).
          </em>
        </p>
      </Theorem>

      <p>(A slightly fancier version of Serre vanishing will be given in Theorem 18.8.G.)</p>

      <Proof>
        <p>
          Because cohomology of a closed scheme can be computed on the ambient space (<strong>(v)</strong>{' '}
          above), we may immediately reduce to the case <M>{String.raw`X = \P^n_A`}</M>.
        </p>
        <p>(i) Consider the long exact sequence:</p>
        <MD>{String.raw`\begin{array}{l}
0 \longrightarrow H^0(\P^n_A, \sG) \longrightarrow H^0(\P^n_A, \sO(m)^{\oplus j}) \longrightarrow H^0(\P^n_A, \sF) \longrightarrow \\[5pt]
\quad H^1(\P^n_A, \sG) \longrightarrow H^1(\P^n_A, \sO(m)^{\oplus j}) \longrightarrow H^1(\P^n_A, \sF) \longrightarrow \cdots \\[5pt]
\cdots \longrightarrow H^{n-1}(\P^n_A, \sG) \longrightarrow H^{n-1}(\P^n_A, \sO(m)^{\oplus j}) \longrightarrow H^{n-1}(\P^n_A, \sF) \longrightarrow \\[5pt]
\quad H^{n}(\P^n_A, \sG) \longrightarrow H^{n}(\P^n_A, \sO(m)^{\oplus j}) \longrightarrow H^{n}(\P^n_A, \sF) \longrightarrow 0
\end{array}`}</MD>
        <p>
          The exact sequence ends here because <M>{String.raw`\P^n_A`}</M> is covered by{' '}
          <M>{String.raw`n+1`}</M> affine open sets (<strong>(vi)</strong> above, &ldquo;affine cover cohomology
          vanishing&rdquo;). Then <M>{String.raw`H^n(\P^n_A, \sO(m)^{\oplus j})`}</M> is finitely generated by
          Theorem 18.1.3, hence <M>{String.raw`H^n(\P^n_A, \sF)`}</M> is finitely generated for all coherent
          sheaves <M>{String.raw`\sF`}</M>. Hence in particular, <M>{String.raw`H^n(\P^n_A, \sG)`}</M> is
          finitely generated. As <M>{String.raw`H^{n-1}(\P^n_A, \sO(m)^{\oplus j})`}</M> is finitely generated,
          and <M>{String.raw`H^n(\P^n_A, \sG)`}</M> is too, we have that{' '}
          <M>{String.raw`H^{n-1}(\P^n_A, \sF)`}</M> is finitely generated for all coherent sheaves{' '}
          <M>{String.raw`\sF`}</M>. We continue inductively downwards.
        </p>
        <p>
          (ii) Twist (18.1.3.1) by <M>{String.raw`\sO(N)`}</M> for <M>{String.raw`N \gg 0`}</M>. Then
        </p>
        <MD>{String.raw`H^n(\P^n_A, \sO(m+N)^{\oplus j}) = \oplus_j H^n(\P^n_A, \sO(m+N)) = 0`}</MD>
        <p>
          (by <strong>(vii)</strong> above), so <M>{String.raw`H^n(\P^n_A, \sF(N)) = 0`}</M>. Translation: for
          any coherent sheaf, its top cohomology vanishes once you twist by <M>{String.raw`\sO(N)`}</M> for{' '}
          <M>{String.raw`N`}</M> sufficiently large. Hence this is true for <M>{String.raw`\sG`}</M> as well.
          Hence from the long exact sequence, <M>{String.raw`H^{n-1}(\P^n_A, \sF(N)) = 0`}</M> for{' '}
          <M>{String.raw`N \gg 0`}</M>. As in (i), we induct downwards, until we get that{' '}
          <M>{String.raw`H^1(\P^n_A, \sF(N)) = 0`}</M>. (The induction stops here, as it is not true that{' '}
          <M>{String.raw`H^0(\P^n_A, \sO(m+N)^{\oplus j}) = 0`}</M> for large <M>{String.raw`N`}</M> — quite the
          opposite.)
        </p>
      </Proof>

      <Expand kind="widget" title="Watch the top cohomology die as you twist">
        <p>
          Serre vanishing is a promise that some threshold exists, and the proof above never says what it is.
          On <M>{String.raw`\P^2_k`}</M> with <M>{String.raw`\sF = \sO(a)`}</M> you can see the threshold
          exactly, and watch <M>{String.raw`h^2`}</M> tick down while <M>{String.raw`h^0`}</M> takes over — the
          same handover you saw in Theorem 18.1.3.
        </p>
        <SerreVanishingWidget />
      </Expand>

      <p>
        In particular, we have proved the following, that we would have cared about even before we knew about
        cohomology.
      </p>

      <Corollary num="18.1.5">
        <p>
          <em>
            Any projective <M>{String.raw`k`}</M>-scheme has a finite-dimensional space of global sections. More
            generally, if <M>{String.raw`A`}</M> is Noetherian and <M>{String.raw`\sF`}</M> is a coherent sheaf
            on a projective <M>{String.raw`A`}</M>-scheme, then <M>{String.raw`H^0(X, \sF)`}</M> is a coherent{' '}
            <M>{String.raw`A`}</M>-module.
          </em>
        </p>
      </Corollary>

      <p>
        (We will generalize this in Theorem 18.8.1.) I want to emphasize how remarkable this proof is. It is a
        question about global sections, i.e., <M>{String.raw`H^0`}</M>, which we think of as the most down to
        earth cohomology group, yet the proof is by downward induction for <M>{String.raw`H^n`}</M>, starting
        with <M>{String.raw`n`}</M> large.
      </p>

      <p>
        Corollary 18.1.5 is true more generally for <C id="proper-morphism">proper</C>{' '}
        <M>{String.raw`k`}</M>-schemes, not just projective <M>{String.raw`k`}</M>-schemes
        (Grothendieck&rsquo;s Coherence Theorem 18.9.1).
      </p>

      <p>
        Here are some important consequences. They can also be shown directly, without the use of cohomology,
        but with much more elbow grease.
      </p>

      <p>
        <RunIn>18.1.6.</RunIn>
        As a partial converse, if <M>{String.raw`h^0(X, \sO_X) = 1`}</M>, then <M>{String.raw`X`}</M> is
        connected (why?), but need not be <C id="reduced-scheme">reduced</C>: witness the subscheme in{' '}
        <M>{String.raw`\P^2`}</M> cut out by <M>{String.raw`x^2 = 0`}</M>. (For experts: the geometrically
        connected hypothesis is necessary, as <M>{String.raw`X = \Spec \C`}</M> is a projective{' '}
        <C id="integral-scheme">integral</C> <M>{String.raw`\R`}</M>-scheme, with{' '}
        <M>{String.raw`h^0(X, \sO_X) = 2`}</M>. Similarly, a nontrivial purely inseparable{' '}
        <C id="field-extension">field extension</C> can be used to show that the geometrically reduced
        hypothesis is also necessary.)
      </p>

      <Exercise num="18.1.A" title="crucial — pushforwards of coherent sheaves by projective morphisms are coherent">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
          <C id="projective-morphism">projective morphism</C> of{' '}
          <C id="locally-noetherian">locally Noetherian</C> schemes. Show that the{' '}
          <C id="pushforward">pushforward</C> of a coherent sheaf on <M>{String.raw`X`}</M> is a coherent sheaf
          on <M>{String.raw`Y`}</M>. (See Grothendieck&rsquo;s Coherence Theorems 18.8.1 and 18.9.1 for
          generalizations.)
        </p>
      </Exercise>

      <p>
        <C id="finite-morphism">Finite morphisms</C> are affine (from the definition) and projective (17.3.C).
        We can now show that this is a characterization of finiteness.
      </p>

      <Corollary num="18.1.7">
        <p>
          <em>
            Suppose <M>{String.raw`Y`}</M> is locally Noetherian. Then a morphism{' '}
            <M>{String.raw`\pi \colon X \to Y`}</M> is projective and affine if and only if{' '}
            <M>{String.raw`\pi`}</M> is finite.
          </em>
        </p>
      </Corollary>

      <p>We will see in Exercise 18.9.A that the projective hypotheses can be relaxed to proper.</p>

      <Proof>
        <p>
          We already know that finite morphisms are affine (by definition) and projective (Exercise 17.3.C), so
          we show the converse. Suppose <M>{String.raw`\pi`}</M> is projective and affine. By Exercise 18.1.A,{' '}
          <M>{String.raw`\pi_* \sO_X`}</M> is coherent and hence finite type.
        </p>
      </Proof>

      <p>The following result was promised in §17.3.5, and has a number of useful consequences.</p>

      <Theorem num="18.1.8" title="projective + finite fibers = finite">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> with <M>{String.raw`Y`}</M> Noetherian. Then{' '}
            <M>{String.raw`\pi`}</M> is projective and has finite fibers if and only if it is finite.
            Equivalently, <M>{String.raw`\pi`}</M> is projective and{' '}
            <C id="quasifinite-morphism">quasifinite</C> if and only if it is finite.
          </em>
        </p>
      </Theorem>

      <p>
        (Recall that quasifinite = finite fibers + finite type. But projective includes finite type.) It is true
        more generally that (with Noetherian hypotheses) proper + finite fibers = finite, see Theorem 29.6.2.
      </p>

      <Proof>
        <p>
          We show <M>{String.raw`\pi`}</M> is finite near a point <M>{String.raw`q \in Y`}</M>. Fix an affine
          open neighborhood <M>{String.raw`\Spec A`}</M> of <M>{String.raw`q`}</M> in <M>{String.raw`Y`}</M>.
          Pick a <C id="hypersurface">hypersurface</C> <M>{String.raw`H`}</M> in <M>{String.raw`\P^n_A`}</M>{' '}
          missing the preimage of <M>{String.raw`q`}</M>, so <M>{String.raw`H \cap X`}</M> is closed. Let{' '}
          <M>{String.raw`H' = \pi(H \cap X)`}</M>, which is closed in <M>{String.raw`\Spec A`}</M>, and
          doesn&rsquo;t contain <M>{String.raw`q`}</M>. Let <M>{String.raw`U = \Spec A - H'`}</M>, which is an
          open set containing <M>{String.raw`q`}</M>. Then above <M>{String.raw`U`}</M>,{' '}
          <M>{String.raw`\pi`}</M> is projective and affine, so we are done by Corollary 18.1.7.
        </p>
      </Proof>

      <p>A similar trick was used in the proof of the Rigidity Lemma 10.3.12.</p>

      <Exercise num="18.1.B" title="upper semicontinuity of fiber dimension on the target, for projective morphisms">
        <p>
          Use a similar argument as in Theorem 18.1.8 to prove <em>upper semicontinuity of fiber dimension</em>{' '}
          of projective morphisms: suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a projective morphism
          where <M>{String.raw`Y`}</M> is locally Noetherian (or more generally <M>{String.raw`\sO_Y`}</M> is
          coherent over itself). Show that{' '}
          <M>{String.raw`\{ q \in Y : \dim \pi^{-1}(q) > k \}`}</M> is a Zariski-closed subset of{' '}
          <M>{String.raw`Y`}</M>. In other words, the dimension of the fiber &ldquo;jumps over Zariski-closed
          subsets&rdquo; of the target. (You can interpret the case <M>{String.raw`k = -1`}</M> as the fact that
          projective morphisms are closed, which is basically the Fundamental Theorem of Elimination Theory
          7.4.7, cf. §17.3.4.) This exercise is rather important for having a sense of how projective morphisms
          behave. (The case of varieties was done earlier, in Theorem 11.4.2(b). This approach is much simpler.)
        </p>
      </Exercise>

      <p>The final exercise of the section is on a different theme.</p>

      <Exercise num="18.1.C">
        <p>
          Suppose <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> is an exact sequence of quasicoherent
          sheaves on <M>{String.raw`X`}</M>, projective over <M>{String.raw`A`}</M>, with{' '}
          <M>{String.raw`\sF`}</M> coherent. Show that for <M>{String.raw`n \gg 0`}</M>,
        </p>
        <MD>{String.raw`0 \to H^0(X, \sF(n)) \to H^0(X, \sG(n)) \to H^0(X, \sH(n)) \to 0`}</MD>
        <p>
          is also exact. (Hint: for <M>{String.raw`n \gg 0`}</M>,{' '}
          <M>{String.raw`H^1(X, \sF(n)) = 0`}</M>.)
        </p>
      </Exercise>
    </Section>
  )
}
