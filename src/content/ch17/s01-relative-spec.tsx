import { Section, M, MD, EqTag, C, Expand, Exercise, Proposition, Proof, Definition, RunIn, Ref, Cite } from '@/ui'
import {
  SpecOfSheafOfAlgebrasWidget,
  SpecUniversalPropertyWidget,
  TotalSpaceWidget,
  TautologicalBundleWidget,
} from './widgets'

export default function S1701() {
  return (
    <Section num="17.1" title="Relative Spec of a (quasicoherent) sheaf of algebras">
      <p>
        Given an <C id="algebra-over-a-ring"><M>{String.raw`A`}</M>-algebra</C>,{' '}
        <M>{String.raw`B`}</M>, we can take its <C id="spec">Spec</C> to get an{' '}
        <C id="affine-scheme">affine scheme</C> over <M>{String.raw`\Spec A`}</M>:{' '}
        <M>{String.raw`\Spec B \to \Spec A`}</M>. We will now see a{' '}
        <C id="universal-property">universal property</C> description of a globalization of that
        notation. Consider an arbitrary <C id="scheme">scheme</C> <M>{String.raw`X`}</M>, and a{' '}
        <C id="quasicoherent-sheaf">quasicoherent</C>{' '}
        <C id="sheaf-of-algebras">sheaf of algebras</C> <M>{String.raw`\mathscr{B}`}</M> on it. We
        will define how to take Spec of this sheaf of algebras, and we will get a scheme{' '}
        <C id="relative-spec"><M>{String.raw`\mathit{Spec}\,\mathscr{B} \to X`}</M></C> that is
        &ldquo;affine over <M>{String.raw`X`}</M>&rdquo;, i.e., the{' '}
        <C id="structure-morphism">structure morphism</C> is an{' '}
        <C id="affine-morphism">affine morphism</C>. You can think of this in two ways.
      </p>

      <p>
        <RunIn>17.1.1.</RunIn> First, and most concretely, for any{' '}
        <C id="affine-open">affine open set</C> <M>{String.raw`\Spec A \subset X`}</M>,{' '}
        <M>{String.raw`\Gamma(\Spec A, \mathscr{B})`}</M> is some{' '}
        <M>{String.raw`A`}</M>-algebra; call it <M>{String.raw`B`}</M>. Then above{' '}
        <M>{String.raw`\Spec A`}</M>, <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> will be{' '}
        <M>{String.raw`\Spec B`}</M>.
      </p>

      <Expand kind="widget" title="Chart by chart: Spec ℬ really is just Spec B">
        <p>
          The whole content of 17.1.1 is that nothing new happens over an affine chart. Fix{' '}
          <M>{String.raw`\Spec A = \Spec k[u]`}</M> inside <M>{String.raw`X`}</M> and let{' '}
          <M>{String.raw`\mathscr{B}`}</M> be a sheaf of algebras that is free of rank{' '}
          <M>{String.raw`2`}</M> there. Turning the crank below moves the point of the base and
          watches the <C id="fiber-of-a-morphism">fibre</C> of{' '}
          <M>{String.raw`\mathit{Spec}\,\mathscr{B} \to X`}</M>: it splits, collides, or refuses
          to have a <M>{String.raw`k`}</M>-point at all, but its size never changes.
        </p>
        <SpecOfSheafOfAlgebrasWidget />
      </Expand>

      <p>
        <RunIn>17.1.2.</RunIn> Second, it will satisfy a universal property. We could define the{' '}
        <M>{String.raw`A`}</M>-scheme <M>{String.raw`\Spec B`}</M> by the fact that morphisms to{' '}
        <M>{String.raw`\Spec B`}</M> (from an <M>{String.raw`A`}</M>-scheme{' '}
        <M>{String.raw`W`}</M>, over <M>{String.raw`\Spec A`}</M>) correspond to maps of{' '}
        <M>{String.raw`A`}</M>-algebras{' '}
        <M>{String.raw`B \to \Gamma(W, \sO_W)`}</M> (this is our old friend{' '}
        <Ref to="/ch06#n6.3.F">Exercise 6.3.F</Ref>). The universal property for{' '}
        <M>{String.raw`\beta \colon \mathit{Spec}\,\mathscr{B} \to X`}</M> generalizes this. Given a
        morphism <M>{String.raw`\mu \colon W \to X`}</M>, the <M>{String.raw`X`}</M>-morphisms{' '}
        <M>{String.raw`W \to \mathit{Spec}\,\mathscr{B}`}</M> are in functorial (in{' '}
        <M>{String.raw`W`}</M>) bijection with morphisms <M>{String.raw`\alpha`}</M> of sheaves of
        algebras making
      </p>

      <EqTag tag="17.1.2.1">{String.raw`\begin{array}{ccc}
 & \sO_X & \\[4pt]
\swarrow & & \searrow \\[4pt]
\mathscr{B} & \xrightarrow{\ \ \alpha\ \ } & \mu_* \sO_W
\end{array}`}</EqTag>

      <p>
        commute. Here the map <M>{String.raw`\sO_X \to \mu_*\sO_W`}</M> is that coming from the map
        of <C id="ringed-space">ringed spaces</C>, and the map{' '}
        <M>{String.raw`\sO_X \to \mathscr{B}`}</M> comes from the{' '}
        <M>{String.raw`\sO_X`}</M>-algebra structure on <M>{String.raw`\mathscr{B}`}</M>. (For
        experts: it needn&rsquo;t be true that <M>{String.raw`\mu_*\sO_W`}</M> is quasicoherent,
        but that doesn&rsquo;t matter. Non-experts should completely ignore this parenthetical
        comment.)
      </p>

      <p>
        By universal property nonsense, these data determine{' '}
        <M>{String.raw`\beta \colon \mathit{Spec}\,\mathscr{B} \to X`}</M> up to unique
        isomorphism, assuming that it exists.
      </p>

      <p>
        Fancy translation: in the category of <M>{String.raw`X`}</M>-schemes,{' '}
        <M>{String.raw`\beta \colon \mathit{Spec}\,\mathscr{B} \to X`}</M>{' '}
        <C id="representable-functor">represents the functor</C>
      </p>

      <MD>{String.raw`(\mu \colon W \to X) \longmapsto \{(\alpha \colon \mathscr{B} \to \mu_*\sO_W)\}.`}</MD>

      <Expand kind="widget" title="The same datum, turned four times">
        <p>
          The universal property is a machine with four faces, and the proof of Proposition 17.1.3
          is nothing but rotating it: a morphism of schemes, a map of sheaves of algebras, its{' '}
          <C id="adjoint-functor">adjoint</C> under{' '}
          <C id="pullback-of-sheaves">pullback</C>–<C id="pushforward">pushforward</C>, and the
          same map restricted to an open set. Step through them and watch the statement for{' '}
          <M>{String.raw`(X, \mathscr{B})`}</M> turn into the statement for{' '}
          <M>{String.raw`(U, \mathscr{B}|_U)`}</M>.
        </p>
        <SpecUniversalPropertyWidget />
      </Expand>

      <Exercise num="17.1.A">
        <p>
          Show that if <M>{String.raw`X`}</M> is affine, say <M>{String.raw`\Spec A`}</M>, and{' '}
          <M>{String.raw`\mathscr{B} = \widetilde{B}`}</M>, where <M>{String.raw`B`}</M> is an{' '}
          <M>{String.raw`A`}</M>-algebra, then <M>{String.raw`\Spec B \to \Spec A`}</M> satisfies
          this universal property. (Hint: <Ref to="/ch06#n6.3.F">Exercise 6.3.F</Ref>.)
        </p>
      </Exercise>

      <Proposition num="17.1.3">
        <p>
          <em>
            Suppose <M>{String.raw`\beta \colon \mathit{Spec}\,\mathscr{B} \to X`}</M> satisfies the
            universal property for <M>{String.raw`(X, \mathscr{B})`}</M>, and{' '}
            <M>{String.raw`U \into X`}</M> is an open subset. Then{' '}
            <M>{String.raw`\beta|_U \colon \mathit{Spec}\,\mathscr{B} \times_X U = (\mathit{Spec}\,\mathscr{B})|_U \to U`}</M>{' '}
            satisfies the universal property for{' '}
            <M>{String.raw`(U, \mathscr{B}|_U)`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          For convenience, let{' '}
          <M>{String.raw`V = \mathit{Spec}\,\mathscr{B} \times_X U`}</M>. A{' '}
          <M>{String.raw`U`}</M>-morphism <M>{String.raw`W \to V`}</M> is the same as an{' '}
          <M>{String.raw`X`}</M>-morphism{' '}
          <M>{String.raw`W \to \mathit{Spec}\,\mathscr{B}`}</M> (where by assumption{' '}
          <M>{String.raw`\mu \colon W \to X`}</M> factors through <M>{String.raw`U`}</M>). By the
          universal property of <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M>, this is the same
          information as a map <M>{String.raw`\mathscr{B} \to \mu_*\sO_W`}</M>, which by the
          universal property definition of pullback (<Ref to="/ch16#s16.3">§16.3.4</Ref>) is the
          same as <M>{String.raw`\mu^*\mathscr{B} \to \sO_W`}</M>, which is the same information as{' '}
          <M>{String.raw`(\mu|_U)^*\mathscr{B} \to \sO_W`}</M>. By adjointness again this is the
          same as{' '}
          <M>{String.raw`\mathscr{B}|_U \to (\mu|_U)_*\sO_W`}</M>.
        </p>
      </Proof>

      <p>
        Combining the above Exercise and Proposition, we have shown the existence of{' '}
        <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> in the case that <M>{String.raw`X`}</M> is
        an <C id="open-subscheme">open subscheme</C> of an affine scheme.
      </p>

      <Exercise num="17.1.B">
        <p>
          Show the existence of <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> in general,
          following the philosophy of our construction of the{' '}
          <C id="fibered-product">fibered product</C>,{' '}
          <C id="normalization">normalization</C>, and so forth.
        </p>
      </Exercise>

      <p>
        We make some quick observations. First,{' '}
        <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> can be &ldquo;computed{' '}
        <C id="affine-local">affine-locally</C> on <M>{String.raw`X`}</M>&rdquo;. We also have an
        isomorphism{' '}
        <M>{String.raw`\phi \colon \mathscr{B} \to \beta_*\sO_{\mathit{Spec}\,\mathscr{B}}`}</M>.
      </p>

      <Exercise num="17.1.C">
        <p>
          Given an <M>{String.raw`X`}</M>-morphism <M>{String.raw`\gamma`}</M>:
        </p>
        <MD>{String.raw`\begin{array}{ccc}
W & \xrightarrow{\ \ \gamma\ \ } & \mathit{Spec}\,\mathscr{B} \\[4pt]
{\scriptstyle \mu}\searrow & & \swarrow{\scriptstyle \beta} \\[4pt]
 & X &
\end{array}`}</MD>
        <p>
          show that the morphism <M>{String.raw`\alpha`}</M> (in{' '}
          <M>{String.raw`(17.1.2.1)`}</M>) is the composition
        </p>
        <MD>{String.raw`\mathscr{B} \ \xrightarrow{\ \ \phi\ \ }\ \beta_*\sO_{\mathit{Spec}\,\mathscr{B}} \ \longrightarrow\ \beta_*\gamma_*\sO_W = \mu_*\sO_W.`}</MD>
      </Exercise>

      <p>
        The <M>{String.raw`\mathit{Spec}`}</M> construction gives an important way to understand
        affine morphisms. Note that{' '}
        <M>{String.raw`\mathit{Spec}\,\mathscr{B} \to X`}</M> is an affine morphism. The
        &ldquo;converse&rdquo; is also true:
      </p>

      <Exercise num="17.1.D">
        <p>
          Show that if <M>{String.raw`\mu \colon Z \to X`}</M> is an affine morphism, then we have a
          natural isomorphism{' '}
          <M>{String.raw`Z \iso \mathit{Spec}\,\mu_*\sO_Z`}</M> of{' '}
          <M>{String.raw`X`}</M>-schemes.
        </p>
      </Exercise>

      <p>
        Hence we can recover any affine morphism using the{' '}
        <M>{String.raw`\mathit{Spec}`}</M> construction. More precisely, a morphism is affine if and
        only if it is of the form{' '}
        <M>{String.raw`\mu \colon \mathit{Spec}\,\mathscr{B} \to X`}</M> constructed above.
      </p>

      <Exercise num="17.1.E">
        <p>
          Suppose <M>{String.raw`\mu \colon \mathit{Spec}\,\mathscr{B} \to X`}</M> is such a
          morphism. Show that the category of quasicoherent sheaves on{' '}
          <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> is{' '}
          <C id="equivalence-of-categories">equivalent to the category</C> of quasicoherent sheaves
          on <M>{String.raw`X`}</M> with the structure of{' '}
          <M>{String.raw`\mathscr{B}`}</M>-modules (quasicoherent{' '}
          <M>{String.raw`\mathscr{B}`}</M>-modules on <M>{String.raw`X`}</M>).
        </p>
      </Exercise>

      <p>
        This is useful if <M>{String.raw`X`}</M> is quite simple but{' '}
        <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> is complicated. We will use this before long
        when <M>{String.raw`X \iso \P^1`}</M>, and{' '}
        <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> is a more complicated{' '}
        <C id="curve">curve</C>.
      </p>

      <Exercise num="17.1.F" title="Spec behaves well with respect to base change">
        <p>
          Suppose <M>{String.raw`\mu \colon Z \to X`}</M> is any morphism, and{' '}
          <M>{String.raw`\mathscr{B}`}</M> is a quasicoherent sheaf of algebras on{' '}
          <M>{String.raw`X`}</M>. Show that there is a natural isomorphism{' '}
          <M>{String.raw`Z \times_X \mathit{Spec}\,\mathscr{B} \iso \mathit{Spec}\,\mu^*\mathscr{B}`}</M>.
          (If you think about, you will see that this generalizes the statement and possibly proof
          of Proposition 17.1.3.)
        </p>
      </Exercise>

      <Definition num="17.1.4">
        <p>
          An important example of the <M>{String.raw`\mathit{Spec}`}</M> construction is the{' '}
          <strong>
            <C id="total-space">total space of a finite rank locally free sheaf</C>{' '}
            <M>{String.raw`\mathscr{F}`}</M>
          </strong>
          , which we define to be{' '}
          <M>{String.raw`\mathit{Spec}(\Sym^\bullet \mathscr{F}^\vee)`}</M>.
        </p>
      </Definition>

      <Exercise num="17.1.G">
        <p>
          Suppose <M>{String.raw`\mathscr{F}`}</M> is a{' '}
          <C id="locally-free-sheaf">locally free sheaf</C> of rank <M>{String.raw`n`}</M>. Show
          that the total space of <M>{String.raw`\mathscr{F}`}</M> is a rank{' '}
          <M>{String.raw`n`}</M> <em><C id="vector-bundle">vector bundle</C></em>, i.e., that given
          any point <M>{String.raw`p \in X`}</M>, there is an open neighborhood{' '}
          <M>{String.raw`p \in U \subset X`}</M> such that
        </p>
        <MD>{String.raw`\mathit{Spec}\left(\Sym^\bullet \mathscr{F}^\vee|_U\right) \iso \A^n_U.`}</MD>
        <p>
          Show that <M>{String.raw`\mathscr{F}`}</M> is isomorphic to the sheaf of sections of the
          total space{' '}
          <M>{String.raw`\mathit{Spec}(\Sym^\bullet \mathscr{F}^\vee)`}</M>. (Possible hint: use{' '}
          <C id="transition-functions">transition functions</C>.) For this reason, the total space
          is also called the <strong>vector bundle associated to a locally free sheaf{' '}
          <M>{String.raw`\mathscr{F}`}</M></strong>. (Caution: some authors, e.g.,{' '}
          <Cite k="Stacks" at="tag 01M2" />, call{' '}
          <M>{String.raw`\mathit{Spec}(\Sym^\bullet \mathscr{F})`}</M>, the <em>dual</em> of this
          vector bundle, the vector bundle associated to <M>{String.raw`\mathscr{F}`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="A vector bundle is fibres plus gluing — and only the gluing is interesting">
        <p>
          <M>{String.raw`\Sym^\bullet`}</M> of a rank <M>{String.raw`n`}</M> free sheaf is a
          polynomial ring in <M>{String.raw`n`}</M> variables, so over a small enough open set the
          total space is literally <M>{String.raw`\A^n_U`}</M>. What distinguishes one rank{' '}
          <M>{String.raw`n`}</M> bundle from another is entirely the transition functions used to
          match those copies of <M>{String.raw`\A^n`}</M> along overlaps. Turn the twist below and
          watch a rank <M>{String.raw`1`}</M> bundle over a circle of charts become a Möbius band.
        </p>
        <TotalSpaceWidget />
      </Expand>

      <p>
        In particular, if{' '}
        <M>{String.raw`\mathscr{F} = \sO_X^{\oplus n}`}</M>, then{' '}
        <M>{String.raw`\mathit{Spec}(\Sym^\bullet \mathscr{F}^\vee)`}</M> is called{' '}
        <M>{String.raw`\A^n_X`}</M>, generalizing our earlier notions of{' '}
        <C id="affine-space"><M>{String.raw`\A^n_A`}</M></C>. As the notion of{' '}
        <C id="free-sheaf">free sheaf</C> behaves well with respect to{' '}
        <C id="base-change">base change</C>, so does the notion of{' '}
        <M>{String.raw`\A^n_X`}</M>, i.e., given <M>{String.raw`X \to Y`}</M>,{' '}
        <M>{String.raw`\A^n_Y \times_Y X \iso \A^n_X`}</M>. (Aside: you may notice that the
        construction <M>{String.raw`\mathit{Spec}\,\Sym^\bullet`}</M> can be applied to any{' '}
        <C id="coherent-sheaf">coherent sheaf</C> <M>{String.raw`\mathscr{F}`}</M> (without
        dualizing, i.e.,{' '}
        <M>{String.raw`\mathit{Spec}(\Sym^\bullet \mathscr{F})`}</M>). This is sometimes called the{' '}
        <strong><C id="abelian-cone">abelian cone</C></strong> associated to{' '}
        <M>{String.raw`\mathscr{F}`}</M>. This concept can be useful, but we won&rsquo;t need it.)
      </p>

      <Exercise num="17.1.H" title="the tautological bundle on Pⁿ is 𝒪(−1)">
        <p>
          Suppose <M>{String.raw`k`}</M> is a <C id="field">field</C>. Define the subset{' '}
          <M>{String.raw`X \subset \A^{n+1}_k \times \P^n_k`}</M> corresponding to &ldquo;points of{' '}
          <M>{String.raw`\A^{n+1}_k`}</M> on the corresponding line of{' '}
          <C id="projective-space"><M>{String.raw`\P^n_k`}</M></C>&rdquo;, so that the fiber of the
          map <M>{String.raw`\pi \colon X \to \P^n`}</M> corresponding to a point{' '}
          <M>{String.raw`l = [x_0, \cdots, x_n]`}</M> is the line in{' '}
          <M>{String.raw`\A^{n+1}_k`}</M> corresponding to <M>{String.raw`l`}</M>, i.e., the scalar
          multiples of <M>{String.raw`(x_0, \ldots, x_n)`}</M>. Show that{' '}
          <M>{String.raw`\pi \colon X \to \P^n_k`}</M> is (the{' '}
          <C id="line-bundle">line bundle</C> corresponding to) the{' '}
          <C id="invertible-sheaf">invertible sheaf</C> <M>{String.raw`\sO(-1)`}</M>. (Possible
          hint: work first over the usual affine open sets of <M>{String.raw`\P^n_k`}</M>, and
          figure out transition functions.) For this reason, <M>{String.raw`\sO(-1)`}</M> is often
          called the <strong><C id="tautological-bundle">tautological bundle</C></strong> of{' '}
          <M>{String.raw`\P^n_k`}</M> (even over an arbitrary base, not just a field). (Side
          Remark: The projection <M>{String.raw`X \to \A^{n+1}_k`}</M> is the{' '}
          <C id="blow-up">blow-up</C> of <M>{String.raw`\A^{n+1}_k`}</M> at the
          &ldquo;origin&rdquo;, see <Ref to="/ch09#n9.3.F">Exercise 9.3.F</Ref>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Every point of Pⁿ carries its own line">
        <p>
          This is the one <M>{String.raw`\mathit{Spec}`}</M> that you can see. A point of{' '}
          <M>{String.raw`\P^n`}</M> <em>is</em> a line through the origin of{' '}
          <M>{String.raw`\A^{n+1}`}</M>, and the incidence variety <M>{String.raw`X`}</M> simply
          hands that line back as a fibre. Sweep <M>{String.raw`l`}</M> across{' '}
          <M>{String.raw`\P^1`}</M> and the lines sweep out the plane; the origin is the only place
          where they pile up, which is precisely why{' '}
          <M>{String.raw`X \to \A^{n+1}`}</M> is a blow-up there.
        </p>
        <TautologicalBundleWidget />
      </Expand>
    </Section>
  )
}
