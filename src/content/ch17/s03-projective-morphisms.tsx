import {
  Section, M, MD, C, Expand, Exercise, Definition, Theorem, Caution, RunIn, Ref, Cite,
} from '@/ui'
import {
  ImplicationChainWidget,
  CompositionOfProjectivesWidget,
  AmpleVsVeryAmpleWidget,
  QuasiaffineWidget,
} from './widgets'

export default function S1703() {
  return (
    <Section num="17.3" title="Projective morphisms">
      <p>
        In <Ref to="/ch17#s17.1">§17.1</Ref>, we reinterpreted affine morphisms:{' '}
        <M>{String.raw`X \to Y`}</M> is an affine morphism if there is an isomorphism{' '}
        <M>{String.raw`X \iso \mathit{Spec}\,\mathscr{B}`}</M> of{' '}
        <M>{String.raw`Y`}</M>-schemes for some quasicoherent sheaf of algebras{' '}
        <M>{String.raw`\mathscr{B}`}</M> on <M>{String.raw`Y`}</M>. We will <em>define</em> the
        notion of a <C id="projective-morphism">projective morphism</C> similarly.
      </p>

      <p>
        You might think that because projectivity is such a classical notion, there should be some
        obvious definition, that is reasonably behaved. But this is not the case, and there are many
        possible variant definitions of projective (see <Cite k="Stacks" at="tag 01W8" />). All are
        imperfect, including the accepted definition we give here. Although projective morphisms are
        preserved by base change, we will manage to show that they are preserved by composition only
        when the target is <C id="quasicompact">quasicompact</C> (Exercise 17.3.B), and we will only
        show that the notion is local on the base when we add the data of a line bundle, and even
        then only under <C id="locally-noetherian">locally Noetherian</C> hypotheses (§17.3.4).
      </p>

      <Definition num="17.3.1">
        <p>
          A morphism <M>{String.raw`\pi \colon X \to Y`}</M> is <strong>projective</strong> if there
          is an isomorphism
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X & \xrightarrow{\ \ \sim\ \ } & \mathit{Proj}\,\mathscr{S}_\bullet \\[4pt]
{\scriptstyle \pi}\searrow & & \swarrow \\[4pt]
 & Y &
\end{array}`}</MD>
        <p>
          for a quasicoherent sheaf of algebras <M>{String.raw`\mathscr{S}_\bullet`}</M> on{' '}
          <M>{String.raw`Y`}</M> (satisfying &ldquo;finite generation in degree 1&rdquo;, Hypotheses
          17.2.1). We say <M>{String.raw`X`}</M> is a{' '}
          <strong>projective <M>{String.raw`Y`}</M>-scheme</strong>, or{' '}
          <strong><M>{String.raw`X`}</M> is projective over <M>{String.raw`Y`}</M></strong>. Using{' '}
          <Ref to="/ch06#n6.4.D">Exercise 6.4.D</Ref>, this generalizes the notion of a projective{' '}
          <M>{String.raw`A`}</M>-scheme.
        </p>
      </Definition>

      <p>
        <RunIn>17.3.2.</RunIn> <em>Warnings.</em> First, notice that{' '}
        <M>{String.raw`\sO(1)`}</M>, an important part of the concept of{' '}
        <M>{String.raw`\mathit{Proj}`}</M>, is not mentioned in the definition. (I would prefer that
        it be part of the definition, but this isn&rsquo;t accepted practice.) As a result, the
        notion of affine morphism is affine-local on the target, but the notion of projectivity of a
        morphism is not clearly affine-local on the target. (In Noetherian circumstances, with the
        additional data of the invertible sheaf <M>{String.raw`\sO(1)`}</M>, it is, as we will see
        in §17.3.4. We will also later see an example showing that the property of being projective
        is <em>not</em> local, <Ref to="/ch24#s24.7">§24.7.7</Ref>.)
      </p>

      <p>
        Second, <Cite k="Ha1" at="p. 103" /> gives a different definition of projective morphism; we
        follow the more general definition of Grothendieck. These definitions turn out to be the
        same in nice circumstances. (But <C id="finite-morphism">finite morphisms</C> are not always
        projective in the sense of <Cite k="Ha1" />, while they <em>are</em> projective in our
        sense.)
      </p>

      <Exercise num="17.3.A">
        <p>
          (a) <em>(a useful characterization of projective morphisms)</em> Suppose{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism. Show that{' '}
          <M>{String.raw`\pi`}</M> is projective if and only if there exist a finite type
          quasicoherent sheaf <M>{String.raw`\mathscr{S}_1`}</M> on <M>{String.raw`Y`}</M>, and a
          closed embedding{' '}
          <M>{String.raw`i \colon X \into \P\mathscr{S}_1`}</M> (over <M>{String.raw`Y`}</M>, i.e.,
          commuting with the maps to <M>{String.raw`Y`}</M>). Hint: Exercise 17.2.H.
        </p>
        <p>
          (b) <em>(a useful characterization of projective morphisms, with line bundle)</em> Suppose{' '}
          <M>{String.raw`\mathscr{L}`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism. Show that{' '}
          <M>{String.raw`\pi`}</M> is projective, with{' '}
          <M>{String.raw`\sO(1) \iso \mathscr{L}`}</M>, if and only if there exist a finite type
          quasicoherent sheaf <M>{String.raw`\mathscr{S}_1`}</M> on <M>{String.raw`Y`}</M>, a closed
          embedding <M>{String.raw`i \colon X \into \P\mathscr{S}_1`}</M> (over{' '}
          <M>{String.raw`Y`}</M>, i.e., commuting with the maps to <M>{String.raw`Y`}</M>), and an
          isomorphism{' '}
          <M>{String.raw`i^*\sO_{\P\mathscr{S}_1}(1) \iso \mathscr{L}`}</M>.
        </p>
        <p>
          (c) If furthermore <M>{String.raw`Y`}</M> admits an{' '}
          <C id="ample-line-bundle">ample line bundle</C> <M>{String.raw`\mathscr{M}`}</M>, show
          that <M>{String.raw`\pi`}</M> is projective if and only if there exists a closed embedding{' '}
          <M>{String.raw`i \colon X \into \P^n_Y`}</M> (over <M>{String.raw`Y`}</M>) for some{' '}
          <M>{String.raw`n`}</M>. (If you wish, assume <M>{String.raw`Y`}</M> is proper over{' '}
          <M>{String.raw`\Spec A`}</M>, so you can avoid the starred section{' '}
          <Ref to="/ch16#s16.6">§16.6.5</Ref>.) Hint: the harder direction is the forward
          implication. Use the finite type quasicoherent sheaf{' '}
          <M>{String.raw`\mathscr{S}_1`}</M> from (a). Tensor{' '}
          <M>{String.raw`\mathscr{S}_1`}</M> with a high enough power of{' '}
          <M>{String.raw`\mathscr{M}`}</M> so that it is finitely{' '}
          <C id="globally-generated">globally generated</C> (
          <Ref to="/ch16#n16.6.6">Theorem 16.6.6</Ref>, or{' '}
          <Ref to="/ch16#n16.6.2">Theorem 16.6.2</Ref> in the proper setting), to obtain a
          surjection
        </p>
        <MD>{String.raw`\sO_Y^{\oplus(n+1)} \ \onto\ \mathscr{S}_1 \tensor \mathscr{M}^{\otimes N}.`}</MD>
        <p>Then use Exercise 17.2.G.</p>
      </Exercise>

      <Definition num="17.3.3" title="Quasiprojective morphisms">
        <p>
          In analogy with projective and{' '}
          <C id="quasiprojective">quasiprojective <M>{String.raw`A`}</M>-schemes</C> (
          <Ref to="/ch04#s4.5">§4.5.9</Ref>), one may define quasiprojective morphisms.{' '}
          <em>If <M>{String.raw`Y`}</M> is quasicompact</em>, we say that{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is <strong>quasiprojective</strong> if{' '}
          <M>{String.raw`\pi`}</M> can be expressed as a quasicompact open embedding into a scheme
          projective over <M>{String.raw`Y`}</M>. This is not a great notion, and we will not use it.
          (The general definition of quasiprojective is slightly delicate — see{' '}
          <Cite k="Gr-EGA" at="II.5.3" /> — but we won&rsquo;t need it.)
        </p>
      </Definition>

      <p>
        <RunIn>17.3.4. Properties of projective morphisms.</RunIn>
      </p>

      <p>
        We start to establish a number of properties of projective morphisms. First, the property of
        a morphism being projective is clearly preserved by base change, as the{' '}
        <M>{String.raw`\mathit{Proj}`}</M> construction behaves well with respect to base change
        (Exercise 17.2.E). Also, projective morphisms are proper: properness is local on the target
        (<Ref to="/ch10#n10.3.4">Theorem 10.3.4(b)</Ref>), and we saw earlier that projective{' '}
        <M>{String.raw`A`}</M>-schemes are proper over <M>{String.raw`A`}</M> (
        <Ref to="/ch10#n10.3.5">Theorem 10.3.5</Ref>). In particular (by definition of properness),
        projective morphisms are <C id="separated-morphism">separated</C>,{' '}
        <C id="finite-type-morphism">finite type</C>, and universally closed.
      </p>

      <p>
        Exercise 17.3.G (in a future optional section) implies that if{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism of locally Noetherian schemes,
        and <M>{String.raw`\mathscr{L}`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>, the
        question of whether <M>{String.raw`\pi`}</M> is a projective morphism with{' '}
        <M>{String.raw`\mathscr{L}`}</M> as <M>{String.raw`\sO(1)`}</M> is local on{' '}
        <M>{String.raw`Y`}</M>.
      </p>

      <Exercise num="17.3.B" title="important challenging: the composition of projective morphisms is projective, if the final target is quasicompact">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> and{' '}
          <M>{String.raw`\rho \colon Y \to Z`}</M> are projective morphisms, and{' '}
          <M>{String.raw`Z`}</M> is quasicompact. Show that{' '}
          <M>{String.raw`\pi \circ \rho`}</M> is projective. Hint: the criterion for projectivity
          given in Exercise 17.3.A(b) will be useful. (i) Deal first with the case where{' '}
          <M>{String.raw`Z`}</M> is affine. Build the following commutative diagram, thereby finding
          a closed embedding{' '}
          <M>{String.raw`X \into \P\mathscr{F}^{\oplus n}`}</M> over <M>{String.raw`Z`}</M>. In this
          diagram, all inclusions are closed embeddings, and all script fonts refer to finite type
          quasicoherent sheaves.
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
X & \into & \P\mathscr{E} & \overset{(\dagger)}{\into} & \P^{n-1}_Z \times_Z Y & \into & \P^{n-1}_Z \times_Z \P\mathscr{F} & \xrightarrow[\ \text{cf. Ex. 9.6.C, 9.6.D}\ ]{\ \text{Segre}\ } & \P(\mathscr{F}^{\oplus n}) \\[10pt]
{\scriptstyle \pi}\searrow & & \downarrow & & \downarrow & & \downarrow & \swarrow & \\[10pt]
 & Y & \into & \P\mathscr{F} & & & & & \\[10pt]
 & {\scriptstyle \rho}\searrow & & \swarrow & & & & & \\[10pt]
 & & Z & & & & & &
\end{array}`}</MD>
        <p>
          Construct the closed embedding <M>{String.raw`(\dagger)`}</M> as follows. Suppose{' '}
          <M>{String.raw`\mathscr{M}`}</M> is the very ample line bundle on{' '}
          <M>{String.raw`Y`}</M> over <M>{String.raw`Z`}</M>. Then{' '}
          <M>{String.raw`\mathscr{M}`}</M> is ample, and so by{' '}
          <Ref to="/ch16#n16.6.2">Theorem 16.6.2</Ref>, for{' '}
          <M>{String.raw`m \gg 0`}</M>,{' '}
          <M>{String.raw`\mathscr{E} \tensor \mathscr{M}^{\otimes m}`}</M> is generated by a finite
          number of <C id="global-section">global sections</C>. Suppose{' '}
          <M>{String.raw`\sO_Y^{\oplus n} \onto \mathscr{E} \tensor \mathscr{M}^{\otimes m}`}</M> is
          the corresponding surjection. This induces a closed embedding{' '}
          <M>{String.raw`\P(\mathscr{E} \tensor \mathscr{M}^{\otimes m}) \into \P^{n-1}_Y`}</M>. But{' '}
          <M>{String.raw`\P(\mathscr{E} \tensor \mathscr{M}^{\otimes m}) \iso \P\mathscr{E}`}</M>{' '}
          (Exercise 17.2.G), and{' '}
          <M>{String.raw`\P^{n-1}_Y = \P^{n-1}_Z \times_Z Y`}</M>. (ii) Unwind this diagram to show
          that (for <M>{String.raw`Z`}</M> affine) if <M>{String.raw`\mathscr{L}`}</M> is{' '}
          <M>{String.raw`\pi`}</M>-very ample and <M>{String.raw`\mathscr{M}`}</M> is{' '}
          <M>{String.raw`\rho`}</M>-very ample, then for <M>{String.raw`m \gg 0`}</M>,{' '}
          <M>{String.raw`\mathscr{L} \tensor \pi^*\mathscr{M}^{\otimes m}`}</M> is{' '}
          <M>{String.raw`(\rho \circ \pi)`}</M>-very ample. Then deal with the general case by
          covering <M>{String.raw`Z`}</M> with a finite number of affines.
        </p>
      </Exercise>

      <Expand kind="widget" title="Walk the chain of closed embeddings">
        <p>
          The diagram is a machine with one moving part: a chain of closed embeddings that carries{' '}
          <M>{String.raw`X`}</M> step by step from a projectivized sheaf on{' '}
          <M>{String.raw`Y`}</M> to a projectivized sheaf on <M>{String.raw`Z`}</M>. Reveal the
          arrows one at a time and see where each hypothesis is spent — global generation to build{' '}
          <M>{String.raw`(\dagger)`}</M>, the <C id="segre-embedding">Segre embedding</C> to combine
          two projective spaces, and quasicompactness of <M>{String.raw`Z`}</M> only at the very
          end, to reduce to finitely many affines.
        </p>
        <CompositionOfProjectivesWidget />
      </Expand>

      <p>
        <RunIn>17.3.5. Finite morphisms are projective.</RunIn>
      </p>

      <Exercise num="17.3.C" title="important: finite morphisms are projective (cf. Exercise 7.3.J)">
        <p>
          Show that finite morphisms are projective as follows. Suppose{' '}
          <M>{String.raw`Z \to X`}</M> is finite, so that{' '}
          <M>{String.raw`Z \iso \mathit{Spec}\,\mathscr{B}`}</M> where{' '}
          <M>{String.raw`\mathscr{B}`}</M> is a finite type quasicoherent sheaf on{' '}
          <M>{String.raw`X`}</M>. Describe a sheaf of graded algebras{' '}
          <M>{String.raw`\mathscr{S}_\bullet`}</M> where{' '}
          <M>{String.raw`\mathscr{S}_0 \iso \sO_X`}</M> and{' '}
          <M>{String.raw`\mathscr{S}_n \iso \mathscr{B}`}</M> for <M>{String.raw`n > 0`}</M>.
          Describe an <M>{String.raw`X`}</M>-isomorphism{' '}
          <M>{String.raw`Z \iso \mathit{Proj}\,\mathscr{S}_\bullet`}</M>.
        </p>
      </Exercise>

      <p>
        In particular, closed embeddings are projective. We have the sequence of implications for
        morphisms
      </p>

      <MD>{String.raw`\text{closed embedding} \implies \text{finite} \implies \text{projective} \implies \text{proper}.`}</MD>

      <p>
        We know that finite morphisms are projective (Exercise 17.3.C), and have finite fibers (
        <Ref to="/ch07#n7.3.K">Exercise 7.3.K</Ref>). We will show the converse in{' '}
        <Ref to="/ch18#n18.1.8">Theorem 18.1.8</Ref>, and state the extension to proper morphisms
        immediately after.
      </p>

      <Expand kind="widget" title="Where each implication stops being reversible">
        <p>
          Four properties, four examples, and each arrow in the chain is strict. Pick a morphism and
          read off the ticks: a double cover is finite but not a closed embedding;{' '}
          <M>{String.raw`\P^1_k \to \Spec k`}</M> is projective with infinite fibres; the surface of{' '}
          <Ref to="/ch16#s16.4">§16.4.9</Ref> is proper without being projective; and{' '}
          <M>{String.raw`\A^1_k \to \Spec k`}</M> fails even to be universally closed.
        </p>
        <ImplicationChainWidget />
      </Expand>

      <Caution num="17.3.6">
        <p>
          <em>
            Consequences of projectivity not being &ldquo;reasonable&rdquo; in the sense of{' '}
            <Ref to="/ch07#s7.1">§7.1.1</Ref>.
          </em>{' '}
          Because the property of being projective is preserved by base change (§17.3.4), and
          composition <em>to quasicompact targets</em> (Exercise 17.3.B), the property of being
          projective is &ldquo;usually&rdquo; preserved by products (
          <Ref to="/ch09#n9.4.F">Exercise 9.4.F</Ref>): if{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> and{' '}
          <M>{String.raw`\pi' \colon X' \to Y'`}</M> are projective, then so is{' '}
          <M>{String.raw`\pi \times \pi' \colon X \times X' \to Y \times Y'`}</M>, so long as{' '}
          <M>{String.raw`Y \times Y'`}</M> is quasicompact. Also, if you follow through the proof of
          the <Ref to="/ch10#n10.1.19">Cancellation Theorem 10.1.19</Ref> for properties of
          morphisms, you will see that if <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism,{' '}
          <M>{String.raw`\rho \colon Y \to Z`}</M> is a separated morphism (so the{' '}
          <C id="diagonal-morphism">diagonal</C> <M>{String.raw`\delta_\rho`}</M> is a closed
          embedding and hence projective), and{' '}
          <M>{String.raw`\rho \circ \pi`}</M> is projective, <em>and{' '}
          <M>{String.raw`Y`}</M> is quasicompact</em>, then <M>{String.raw`\pi`}</M> is projective.
        </p>
      </Caution>

      <Exercise num="17.3.D">
        <p>
          Show that a morphism (over <M>{String.raw`\Spec k`}</M>) from a projective{' '}
          <M>{String.raw`k`}</M>-scheme to a quasicompact separated{' '}
          <M>{String.raw`k`}</M>-scheme is always projective. (Hint: the{' '}
          <Ref to="/ch10#n10.1.19">Cancellation Theorem 10.1.19</Ref> for projective morphisms; see
          also Caution 17.3.6.)
        </p>
      </Exercise>

      <p>
        <RunIn>17.3.7. ⋆⋆Global generation and (very) ampleness in the relative setting.</RunIn>
      </p>

      <p>
        We extend the discussion of <Ref to="/ch15#s15.3">§15.3</Ref> to the relative setting, in
        order to give ourselves the language of relatively base-point-freeness. We won&rsquo;t use
        this discussion, so on a first reading you should jump directly to{' '}
        <Ref to="/ch17#s17.4">§17.4</Ref>. But these ideas come up repeatedly in the research
        literature.
      </p>

      <p>
        Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a quasicompact{' '}
        <C id="quasiseparated">quasiseparated</C> morphism. If <M>{String.raw`\mathscr{F}`}</M> is a
        quasicoherent sheaf on <M>{String.raw`X`}</M>, we say that{' '}
        <M>{String.raw`\mathscr{F}`}</M> is <strong>relatively globally generated</strong> or{' '}
        <strong>globally generated with respect to <M>{String.raw`\pi`}</M></strong> if the natural
        map of quasicoherent sheaves{' '}
        <M>{String.raw`\pi^*\pi_*\mathscr{F} \to \mathscr{F}`}</M> is surjective.
        (Quasicompactness and quasiseparatedness are needed ensure that{' '}
        <M>{String.raw`\pi_*\mathscr{F}`}</M> is a quasicoherent sheaf,{' '}
        <Ref to="/ch13#n13.3.F">Exercise 13.3.F</Ref>.) But these hypotheses are not very
        restrictive. Global generation is most useful only in the quasicompact setting, and most
        people won&rsquo;t be bothered by quasiseparated hypotheses. Unimportant aside: these
        hypotheses can be relaxed considerably. If <M>{String.raw`\pi \colon X \to Y`}</M> is a
        morphism of <em><C id="locally-ringed-space">locally ringed spaces</C></em> — not necessarily
        schemes — with no other hypotheses, and <M>{String.raw`\mathscr{F}`}</M> is a quasicoherent
        sheaf on <M>{String.raw`X`}</M>, then we say that <M>{String.raw`\mathscr{F}`}</M> is{' '}
        <strong>relatively globally generated</strong> or{' '}
        <strong>globally generated with respect to <M>{String.raw`\pi`}</M></strong> if the natural
        map <M>{String.raw`\pi^*\pi_*\mathscr{F} \to \mathscr{F}`}</M> of{' '}
        <M>{String.raw`\sO_X`}</M>-modules is surjective.)
      </p>

      <p>
        Thanks to our hypotheses, as the natural map{' '}
        <M>{String.raw`\pi^*\pi_*\mathscr{F} \to \mathscr{F}`}</M> is a morphism of quasicoherent
        sheaves, the condition of being relatively globally generated is affine-local on{' '}
        <M>{String.raw`Y`}</M>.
      </p>

      <p>
        Suppose now that <M>{String.raw`\mathscr{L}`}</M> is a locally free sheaf on{' '}
        <M>{String.raw`X`}</M>, and <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism. We say
        that <M>{String.raw`\mathscr{L}`}</M> is <strong>relatively base-point-free</strong> or{' '}
        <strong>
          <C id="base-point-free">base-point-free with respect to <M>{String.raw`\pi`}</M></C>
        </strong>{' '}
        if it is relatively globally generated.
      </p>

      <Exercise num="17.3.E">
        <p>
          Suppose <M>{String.raw`\mathscr{L}`}</M> is a finite rank locally free sheaf on{' '}
          <M>{String.raw`X`}</M>, <M>{String.raw`\pi \colon X \to Y`}</M> is a quasicompact
          separated morphism, and <M>{String.raw`\pi_*\mathscr{L}`}</M> is finite type on{' '}
          <M>{String.raw`Y`}</M>. (We will later show in Grothendieck&rsquo;s{' '}
          <Ref to="/ch18#n18.9.1">Coherence Theorem 18.9.1</Ref> that this latter statement is true
          if <M>{String.raw`\pi`}</M> is proper and <M>{String.raw`Y`}</M> is Noetherian. This is
          much easier if <M>{String.raw`\pi`}</M> is projective, see{' '}
          <Ref to="/ch18#n18.8.1">Theorem 18.8.1</Ref>. We could work hard and prove it now, but it
          isn&rsquo;t worth the trouble.) Describe a canonical morphism{' '}
          <M>{String.raw`\psi \colon X \to \P\pi_*\mathscr{L}`}</M>. (Possible hint: this
          generalizes the fact that base-point-free line bundles give maps to projective space, so
          generalize that argument, see <Ref to="/ch15#s15.3">§15.3.5</Ref>.)
        </p>
      </Exercise>

      <p>
        We say that <M>{String.raw`\mathscr{L}`}</M> is{' '}
        <strong>
          <C id="relatively-ample">relatively ample</C>
        </strong>{' '}
        or <strong><M>{String.raw`\pi`}</M>-ample</strong> or{' '}
        <strong>relatively ample with respect to <M>{String.raw`\pi`}</M></strong> if for every
        affine open subset <M>{String.raw`\Spec B`}</M> of <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\mathscr{L}|_{\pi^{-1}(\Spec B)}`}</M> is ample on{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M> over <M>{String.raw`B`}</M>, or equivalently (by{' '}
        <Ref to="/ch16#s16.6">§16.6.5</Ref>),{' '}
        <M>{String.raw`\mathscr{L}|_{\pi^{-1}(\Spec B)}`}</M> is (absolutely) ample on{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M>. By the discussion in{' '}
        <Ref to="/ch16#s16.6">§16.6.5</Ref>, if <M>{String.raw`\mathscr{L}`}</M> is ample then{' '}
        <M>{String.raw`\pi`}</M> is necessarily quasicompact, and (by{' '}
        <Ref to="/ch16#n16.6.6">Theorem 16.6.6</Ref>) separated; if <M>{String.raw`\pi`}</M> is
        affine, then all invertible sheaves are ample; and if <M>{String.raw`\pi`}</M> is
        projective, then the corresponding <M>{String.raw`\sO(1)`}</M> is ample. By{' '}
        <Ref to="/ch16#n16.6.J">Exercise 16.6.J</Ref>, <M>{String.raw`\mathscr{L}`}</M> is{' '}
        <M>{String.raw`\pi`}</M>-ample if and only if{' '}
        <M>{String.raw`\mathscr{L}^{\otimes n}`}</M> is <M>{String.raw`\pi`}</M>-ample, and if{' '}
        <M>{String.raw`Z \into X`}</M> is a closed embedding, then{' '}
        <M>{String.raw`\mathscr{L}|_Z`}</M> is ample over <M>{String.raw`Y`}</M>.
      </p>

      <p>
        From <Ref to="/ch16#n16.6.6">Theorem 16.6.6(d)</Ref>, we have a natural open embedding{' '}
        <M>{String.raw`X \to \mathit{Proj}_Y \oplus \pi_*\mathscr{L}^{\otimes d}`}</M>. (Do you see
        what this map is? Also, be careful:{' '}
        <M>{String.raw`\oplus \pi_*\mathscr{L}^{\otimes d}`}</M> need not be a finitely generated
        graded sheaf of algebras, so we are using the <M>{String.raw`\mathit{Proj}`}</M> construction
        where one of the usual hypotheses doesn&rsquo;t hold.)
      </p>

      <p>
        The notions of relative global generation and relative ampleness are most useful in the
        proper setting, because of <Ref to="/ch16#n16.6.2">Theorem 16.6.2</Ref>.
      </p>

      <p>
        <RunIn>17.3.8.</RunIn> Many statements of <Ref to="/ch15#s15.3">§15.3</Ref> carry over
        without change. For example, we have the following. Suppose{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is proper, <M>{String.raw`\mathscr{F}`}</M> and{' '}
        <M>{String.raw`\mathscr{G}`}</M> are quasicoherent sheaves on <M>{String.raw`X`}</M>, and{' '}
        <M>{String.raw`\mathscr{L}`}</M> and <M>{String.raw`\mathscr{M}`}</M> are invertible sheaves
        on <M>{String.raw`X`}</M>. If <M>{String.raw`\pi`}</M> is affine, then{' '}
        <M>{String.raw`\mathscr{F}`}</M> is relatively globally generated (from Easy{' '}
        <Ref to="/ch15#n15.3.A">Exercise 15.3.A</Ref>). If <M>{String.raw`\mathscr{F}`}</M> and{' '}
        <M>{String.raw`\mathscr{G}`}</M> are relatively globally generated, so is{' '}
        <M>{String.raw`\mathscr{F} \tensor \mathscr{G}`}</M> (Easy{' '}
        <Ref to="/ch15#n15.3.B">Exercise 15.3.B</Ref>). If <M>{String.raw`\mathscr{L}`}</M> is{' '}
        <M>{String.raw`\pi`}</M>-very ample (Definition 17.2.2), then it is{' '}
        <M>{String.raw`\pi`}</M>-base-point-free (Easy{' '}
        <Ref to="/ch16#n16.6.B">Exercise 16.6.B</Ref>). If <M>{String.raw`\mathscr{L}`}</M> is{' '}
        <M>{String.raw`\pi`}</M>-very ample, and <M>{String.raw`\mathscr{M}`}</M> is{' '}
        <M>{String.raw`\pi`}</M>-base-point-free (if for example it is{' '}
        <M>{String.raw`\pi`}</M>-very ample), then{' '}
        <M>{String.raw`\mathscr{L} \tensor \mathscr{M}`}</M> is <M>{String.raw`\pi`}</M>-very ample (
        <Ref to="/ch16#n16.6.C">Exercise 16.6.C</Ref>).{' '}
        <Ref to="/ch16#n16.6.G">Exercise 16.6.G</Ref> extends immediately to show that if
      </p>

      <MD>{String.raw`\begin{array}{ccc}
X & \xrightarrow{\ \ \pi\ \ } & Y \\[4pt]
{\scriptstyle \tau}\searrow & & \swarrow{\scriptstyle \rho} \\[4pt]
 & S &
\end{array}`}</MD>

      <p>
        is a finite morphism of <M>{String.raw`S`}</M>-schemes, and if{' '}
        <M>{String.raw`\mathscr{L}`}</M> is a <M>{String.raw`\rho`}</M>-ample invertible sheaf on{' '}
        <M>{String.raw`Y`}</M>, then <M>{String.raw`\pi^*\mathscr{L}`}</M> is{' '}
        <M>{String.raw`\tau`}</M>-ample.
      </p>

      <p>
        By the nature of the statements, some of the statements of{' '}
        <Ref to="/ch15#s15.3">§15.3</Ref> require quasicompactness hypotheses on{' '}
        <M>{String.raw`Y`}</M>, or other patches. For example:
      </p>

      <Theorem num="17.3.9">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is proper,{' '}
            <M>{String.raw`\mathscr{L}`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>, and{' '}
            <M>{String.raw`Y`}</M> is quasicompact. The following are equivalent.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1 italic">
          <li>
            (a) For some <M>{String.raw`N > 0`}</M>,{' '}
            <M>{String.raw`\mathscr{L}^{\otimes N}`}</M> is <M>{String.raw`\pi`}</M>-very ample.
          </li>
          <li>
            (a&rsquo;) For all <M>{String.raw`n \gg 0`}</M>,{' '}
            <M>{String.raw`\mathscr{L}^{\otimes n}`}</M> is <M>{String.raw`\pi`}</M>-very ample.
          </li>
          <li>
            (b) For all finite type quasicoherent sheaves{' '}
            <M>{String.raw`\mathscr{F}`}</M>, there is an <M>{String.raw`n_0`}</M> such that for{' '}
            <M>{String.raw`n \geq n_0`}</M>,{' '}
            <M>{String.raw`\mathscr{F} \tensor \mathscr{L}^{\otimes n}`}</M> is relatively globally
            generated.
          </li>
          <li>
            (c) The invertible sheaf <M>{String.raw`\mathscr{L}`}</M> is{' '}
            <M>{String.raw`\pi`}</M>-ample.
          </li>
        </ol>
      </Theorem>

      <Expand kind="widget" title="Twist until everything is generated">
        <p>
          Condition (b) is the one you can watch happen. On{' '}
          <M>{String.raw`\P^1_k`}</M> over a point, with{' '}
          <M>{String.raw`\mathscr{L} = \sO(1)`}</M> and{' '}
          <M>{String.raw`\mathscr{F} = \sO(d)`}</M>, the sections of{' '}
          <M>{String.raw`\mathscr{F} \tensor \mathscr{L}^{\otimes n}`}</M> appear one at a time as{' '}
          <M>{String.raw`n`}</M> grows, and global generation switches on exactly at{' '}
          <M>{String.raw`n_0 = -d`}</M>. That threshold — not any single twist — is what ampleness
          asserts exists.
        </p>
        <AmpleVsVeryAmpleWidget />
      </Expand>

      <Exercise num="17.3.F">
        <p>
          Prove Theorem 17.3.9 using <Ref to="/ch16#n16.6.2">Theorem 16.6.2</Ref>. (Unimportant
          remark: The proof given of Theorem 16.6.2 used Noetherian hypotheses, but as stated there,
          they can be removed.)
        </p>
      </Exercise>

      <p>
        After doing the above Exercise, it will be clear how to adjust the statement of Theorem
        17.3.9 if you need to remove the quasicompactness assumption on <M>{String.raw`Y`}</M>.
      </p>

      <Exercise num="17.3.G" title="a useful equivalent definition of very ampleness under Noetherian hypotheses">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism,{' '}
          <M>{String.raw`Y`}</M> is locally Noetherian (hence <M>{String.raw`X`}</M> is too, as{' '}
          <M>{String.raw`\pi`}</M> is finite type), and <M>{String.raw`\mathscr{L}`}</M> is an
          invertible sheaf on <M>{String.raw`X`}</M>. Suppose that you know that in this situation{' '}
          <M>{String.raw`\pi_*\mathscr{L}`}</M> is finite type. (We will later show this, as
          described in Exercise 17.3.E.) Show that <M>{String.raw`\mathscr{L}`}</M> is very ample if
          and only if (i) <M>{String.raw`\mathscr{L}`}</M> is relatively base-point-free, and (ii)
          the canonical <M>{String.raw`Y`}</M>-morphism{' '}
          <M>{String.raw`i \colon X \to \P(\pi_*\mathscr{L})`}</M> of Exercise 17.3.E is a closed
          embedding. Conclude that the notion of relative very ampleness is affine-local on{' '}
          <M>{String.raw`Y`}</M> (it may be checked on <em>any</em> affine cover{' '}
          <M>{String.raw`Y`}</M>), if <M>{String.raw`Y`}</M> is locally Noetherian and{' '}
          <M>{String.raw`\pi`}</M> is proper.
        </p>
      </Exercise>

      <p>
        As a consequence, Theorem 17.3.9 implies the notion of relative ampleness is affine-local on{' '}
        <M>{String.raw`Y`}</M> (if <M>{String.raw`\pi`}</M> is proper and{' '}
        <M>{String.raw`Y`}</M> is locally Noetherian).
      </p>

      <p>
        <RunIn>17.3.10.</RunIn> ⋆⋆<em>Ample vector bundles.</em> The notion of an{' '}
        <strong><C id="ample-vector-bundle">ample vector bundle</C></strong> is useful in some parts
        of the literature, so we define it, although we won&rsquo;t use the notion. A locally free
        sheaf <M>{String.raw`\mathscr{E}`}</M> on a proper <M>{String.raw`A`}</M>-scheme{' '}
        <M>{String.raw`X`}</M> is <strong>ample</strong> if{' '}
        <M>{String.raw`\sO_{\P\mathscr{E}/X}(1)`}</M> is an ample invertible sheaf. In particular,
        using Exercise 17.2.G, you can verify that an invertible sheaf is ample as a locally free
        sheaf (this definition) if and only if it is ample as an invertible sheaf (
        <Ref to="/ch16#n16.6.1">Definition 16.6.1</Ref>), preventing a notational crisis. (The
        proper hypotheses can be relaxed; it is included only because Definition 16.6.1 of ampleness
        is only for proper schemes.)
      </p>

      <p>
        <RunIn>17.3.11. ⋆⋆Quasiaffine morphisms.</RunIn>
      </p>

      <p>
        Because we have introduced quasiprojective morphisms (Definition 17.3.3), we briefly
        introduce quasiaffine morphisms (and quasiaffine schemes), as some readers may have cause to
        use them. Many of these ideas could have been introduced long before, but because we will
        never use them, we deal with them all at once.
      </p>

      <p>
        A scheme <M>{String.raw`X`}</M> is <strong><C id="quasiaffine">quasiaffine</C></strong> if it
        admits a quasicompact open embedding into an affine scheme. This implies that{' '}
        <M>{String.raw`X`}</M> is quasicompact and separated. Note that if{' '}
        <M>{String.raw`X`}</M> is Noetherian (the most relevant case for most people), then any open
        embedding is of course automatically quasicompact.
      </p>

      <Exercise num="17.3.H">
        <p>
          Show that <M>{String.raw`X`}</M> is quasiaffine if and only if the canonical map{' '}
          <M>{String.raw`X \to \Spec \Gamma(X, \sO_X)`}</M> (defined in{' '}
          <Ref to="/ch06#n6.3.F">Exercise 6.3.F</Ref> and the paragraph following it) is a
          quasicompact open embedding. Thus a quasiaffine scheme comes with a{' '}
          <em>canonical</em> quasicompact open embedding into an affine scheme. Hint: Let{' '}
          <M>{String.raw`A = \Gamma(X, \sO_X)`}</M> for convenience. Suppose{' '}
          <M>{String.raw`X \into \Spec R`}</M> is a quasicompact open embedding. We wish to show
          that <M>{String.raw`X \into \Spec A`}</M> is a quasicompact open embedding. Factor{' '}
          <M>{String.raw`X \into \Spec R`}</M> through{' '}
          <M>{String.raw`X \to \Spec A \to \Spec R`}</M>. Show that{' '}
          <M>{String.raw`X \to \Spec A`}</M> is an open embedding in an open neighborhood of any
          chosen point <M>{String.raw`p \in X`}</M>, as follows. Choose{' '}
          <M>{String.raw`r \in R`}</M> such that{' '}
          <M>{String.raw`p \in D(r) \subset X`}</M>. Notice that if{' '}
          <M>{String.raw`X_r = \{q \in X : r(q) \neq 0\}`}</M>, then{' '}
          <M>{String.raw`\Gamma(X_r, \sO_X) = \Gamma(X, \sO_X)_r`}</M> by{' '}
          <Ref to="/ch13#n13.3.H">Exercise 13.3.H</Ref>, using the fact that{' '}
          <M>{String.raw`X`}</M> is quasicompact and quasiseparated. Use this to show that the map{' '}
          <M>{String.raw`X_r \to \Spec A_r`}</M> is an isomorphism.
        </p>
      </Exercise>

      <Expand kind="widget" title="The punctured plane, and the map to Spec of its global functions">
        <p>
          Exercise 17.3.H turns a vague existence statement (&ldquo;<em>some</em> open embedding into{' '}
          <em>some</em> affine scheme&rdquo;) into a canonical one:{' '}
          <M>{String.raw`X \to \Spec \Gamma(X, \sO_X)`}</M>. Compare the two standard examples. On{' '}
          <M>{String.raw`\A^2 \setminus \{0\}`}</M> the global functions do not notice the puncture,
          so the canonical map is a genuinely open, genuinely non-surjective embedding; on{' '}
          <M>{String.raw`\A^1 \setminus \{0\}`}</M> the global functions grow by{' '}
          <M>{String.raw`1/x`}</M>, and the canonical map is an isomorphism.
        </p>
        <QuasiaffineWidget />
      </Expand>

      <p>
        It is not hard to show that <M>{String.raw`X`}</M> is quasiaffine if and only if{' '}
        <M>{String.raw`\sO_X`}</M> is ample, but we won&rsquo;t use this fact.
      </p>

      <p>
        A morphism <M>{String.raw`\pi \colon X \to Y`}</M> is <strong>quasiaffine</strong> if the
        inverse image of every affine open subset of <M>{String.raw`Y`}</M> is a quasiaffine scheme.
        By Exercise 17.3.H, this is equivalent to <M>{String.raw`\pi`}</M> being quasicompact and
        separated, and the natural map{' '}
        <M>{String.raw`X \to \mathit{Spec}\,\pi_*\sO_X`}</M> being a quasicompact open embedding.
        This implies that the notion of quasiaffineness is local on the target (may be checked on an
        open cover), and also affine-local on a target (one may choose an affine cover, and check
        that the preimages of these open sets are quasiaffine). Quasiaffine morphisms are preserved
        by base change: if a morphism <M>{String.raw`X \into Z`}</M> over{' '}
        <M>{String.raw`Y`}</M> is a quasicompact open embedding into an affine{' '}
        <M>{String.raw`Y`}</M>-scheme, then for any <M>{String.raw`W \to Y`}</M>,{' '}
        <M>{String.raw`X \times_Y W \into Z \times_Y W`}</M> is a quasicompact open embedding into
        an affine <M>{String.raw`W`}</M>-scheme. (Interestingly, Exercise 17.3.H is{' '}
        <em>not</em> the right tool to use to show this base change property.)
      </p>

      <p>
        One may readily check that quasiaffine morphisms are preserved by composition,{' '}
        <Cite k="Stacks" at="tag 01SN" />. Thus quasicompact{' '}
        <C id="locally-closed-embedding">locally closed embeddings</C> are quasiaffine. If{' '}
        <M>{String.raw`X`}</M> is affine, then <M>{String.raw`X \to Y`}</M> is quasiaffine if and
        only if it is quasicompact (as the preimage of any affine open subset of{' '}
        <M>{String.raw`Y`}</M> is an open subset of an affine scheme, namely{' '}
        <M>{String.raw`X`}</M>). In particular, from the{' '}
        <Ref to="/ch10#n10.1.19">Cancellation Theorem 10.1.19</Ref> for quasicompact morphisms, any
        morphism from an affine scheme to a quasiseparated scheme is quasiaffine.
      </p>
    </Section>
  )
}
