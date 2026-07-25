import { Section, M, MD, EqTag, C, Expand, Exercise, Definition, Example, Remark, RunIn, Ref, Cite } from '@/ui'
import {
  GluingOverAffinesWidget,
  GeneratedInDegreeOneWidget,
  TwistTheOOneWidget,
  RuledSurfaceWidget,
  SectionsVsQuotientsWidget,
} from './widgets'

export default function S1702() {
  return (
    <Section num="17.2" title="Relative Proj of a sheaf of graded algebras">
      <p>
        In parallel with the relative version <M>{String.raw`\mathit{Spec}`}</M> of Spec, we define
        a relative version of <C id="proj">Proj</C>, denoted{' '}
        <C id="relative-proj"><M>{String.raw`\mathit{Proj}`}</M></C> (called &ldquo;relative
        Proj&rdquo; or &ldquo;sheaf Proj&rdquo;), of a quasicoherent{' '}
        <C id="graded-ring">graded</C> sheaf of algebras (satisfying some hypotheses) on a scheme{' '}
        <M>{String.raw`X`}</M>. We have already done the case where the base{' '}
        <M>{String.raw`X`}</M> is affine, in <Ref to="/ch04#s4.5">§4.5.7</Ref>, using the regular
        Proj construction over a ring <M>{String.raw`A`}</M>. The elegant way to proceed would be to
        state the right universal property, and then use this cleverly to glue together the
        constructions over each affine, just as we did in the constructions of fibered product,
        normalization, and <M>{String.raw`\mathit{Spec}`}</M>. But because graded rings and{' '}
        <C id="graded-module">graded modules</C> make everything confusing, we do not do this.
        Instead we guiltily take a more pedestrian approach. (But the universal property can be made
        to work, see <Cite k="Stacks" at="tag 01O0" />.)
      </p>

      <Exercise num="17.2.A" title="Proj commutes with affine base change">
        <p>
          Suppose <M>{String.raw`A \to B`}</M> is map of rings, and{' '}
          <M>{String.raw`S_\bullet`}</M> is a <M>{String.raw`\Z^{\geq 0}`}</M>-graded ring over{' '}
          <M>{String.raw`A`}</M>.
        </p>
        <p>(a) Give a canonical isomorphism</p>
        <EqTag tag="17.2.0.1">{String.raw`\alpha \colon \Proj_B(S_\bullet \tensor_A B) \ \xrightarrow{\ \ \sim\ \ }\ (\Proj_A S_\bullet) \times_{\Spec A} \Spec B`}</EqTag>
        <p>
          (b) (easy) Suppose <M>{String.raw`X`}</M> is a{' '}
          <C id="projective-a-scheme">projective <M>{String.raw`A`}</M>-scheme</C> (
          <Ref to="/ch04#s4.5">§4.5.9</Ref>). Show that{' '}
          <M>{String.raw`X \times_{\Spec A} \Spec B`}</M> is a projective{' '}
          <M>{String.raw`B`}</M>-scheme.
        </p>
        <p>
          (c) Suppose <M>{String.raw`S_\bullet`}</M> is generated in degree 1, so{' '}
          <M>{String.raw`\sO_{\Proj_A S_\bullet}(1)`}</M> is an invertible sheaf (
          <Ref to="/ch15#s15.2">§15.2</Ref>). Clearly{' '}
          <M>{String.raw`S_\bullet \tensor_A B`}</M> is generated in degree 1 as a{' '}
          <M>{String.raw`B`}</M>-algebra. Describe an isomorphism
        </p>
        <MD>{String.raw`\sO_{\Proj_B(S_\bullet \tensor_A B)}(1) \iso \alpha^*\gamma^*\sO_{\Proj_A S_\bullet}(1),`}</MD>
        <p>
          where <M>{String.raw`\gamma`}</M> is the top morphism in the pullback diagram
        </p>
        <MD>{String.raw`\begin{array}{ccc}
(\Proj_A S_\bullet) \times_{\Spec A} \Spec B & \xrightarrow{\ \ \gamma\ \ } & \Proj_A S_\bullet \\[4pt]
\downarrow & & \downarrow \\[4pt]
\Spec B & \longrightarrow & \Spec A
\end{array}`}</MD>
        <p>Possible hint: transition functions.</p>
      </Exercise>

      <p>
        We now give a general means of constructing schemes over <M>{String.raw`X`}</M> (from{' '}
        <Cite k="Stacks" at="tag 01LH" />), if we know what they should be over any affine open set,
        and how these behave under <C id="open-embedding">open embeddings</C> of one affine open set
        into another.
      </p>

      <Exercise num="17.2.B">
        <p>Suppose we are given a scheme <M>{String.raw`X`}</M>, and the following data:</p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            (i) For each affine open subset <M>{String.raw`U \subset X`}</M>, we are given some
            morphism <M>{String.raw`\pi_U \colon Z_U \to U`}</M> (a &ldquo;scheme over{' '}
            <M>{String.raw`U`}</M>&rdquo;).
          </li>
          <li>
            (ii) For each (open) inclusion of affine open subsets{' '}
            <M>{String.raw`V \subset U \subset X`}</M>, we are given an open embedding{' '}
            <M>{String.raw`\rho^U_V \colon Z_V \into Z_U`}</M>.
          </li>
        </ol>
        <p>Assume this data satisfies:</p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            (a) for each <M>{String.raw`V \subset U \subset X`}</M>,{' '}
            <M>{String.raw`\rho^U_V`}</M> induces an isomorphism{' '}
            <M>{String.raw`Z_V \to \pi_U^{-1}(V)`}</M> of schemes over{' '}
            <M>{String.raw`V`}</M>, and
          </li>
          <li>
            (b) whenever <M>{String.raw`W \subset V \subset U \subset X`}</M> are three nested
            affine open subsets,{' '}
            <M>{String.raw`\rho^U_W = \rho^U_V \circ \rho^V_W`}</M>.
          </li>
        </ol>
        <p>
          Show that there exists an <M>{String.raw`X`}</M>-scheme{' '}
          <M>{String.raw`\pi \colon Z \to X`}</M>, and isomorphisms{' '}
          <M>{String.raw`i_U \colon \pi^{-1}(U) \to Z_U`}</M> for each affine open set{' '}
          <M>{String.raw`U`}</M>, such that for nested affine open sets{' '}
          <M>{String.raw`V \subset U`}</M>, <M>{String.raw`\rho^U_V`}</M> agrees with the
          composition
        </p>
        <MD>{String.raw`Z_V \ \xrightarrow{\ \ i_V^{-1}\ \ }\ \pi^{-1}(V) \ \into\ \pi^{-1}(U) \ \xrightarrow{\ \ i_U\ \ }\ Z_U`}</MD>
        <p>
          Hint (cf. <Ref to="/ch04#n4.4.A">Exercise 4.4.A</Ref>): construct{' '}
          <M>{String.raw`Z`}</M> first as a set, then as a{' '}
          <C id="topological-space">topological space</C>, then as a scheme. (Your construction will
          be independent of choices. Your solution will work in more general situations, for example
          when the category of schemes is replaced by ringed spaces, and when the affine open
          subsets are replaced by any <C id="base-of-a-topology">base of the topology</C>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Turning the gluing crank yourself">
        <p>
          This exercise is the reusable engine of the chapter: it is the same machine that built the
          fibered product and the normalization, stripped down to its hypotheses. Condition (a) says
          each <M>{String.raw`\rho^U_V`}</M> lands on <em>exactly</em> the part of{' '}
          <M>{String.raw`Z_U`}</M> lying over <M>{String.raw`V`}</M>, and condition (b) is the
          cocycle condition on triple overlaps. Switch either off below and watch the pieces refuse
          to assemble.
        </p>
        <GluingOverAffinesWidget />
      </Expand>

      <Exercise num="17.2.C" title="important exercise and definition: relative Proj">
        <p>
          Suppose{' '}
          <M>{String.raw`\mathscr{S}_\bullet = \oplus_{n \geq 0} \mathscr{S}_n`}</M> is a
          quasicoherent sheaf of{' '}
          <M>{String.raw`\Z^{\geq 0}`}</M>-graded algebras on a scheme <M>{String.raw`X`}</M>. Over
          each affine open subset <M>{String.raw`\Spec A \iso U \subset X`}</M>, we have an{' '}
          <M>{String.raw`U`}</M>-scheme{' '}
          <M>{String.raw`\Proj_A \mathscr{S}_\bullet(U) \to U`}</M>. Show that these can be glued
          together to form an <M>{String.raw`X`}</M>-scheme, which we call{' '}
          <M>{String.raw`\mathit{Proj}_X \mathscr{S}_\bullet`}</M>; we have a &ldquo;structure
          morphism&rdquo;{' '}
          <M>{String.raw`\beta \colon \mathit{Proj}_X \mathscr{S}_\bullet \to X`}</M>. (The
          structure morphism <M>{String.raw`\beta`}</M> is part of the definition.)
        </p>
      </Exercise>

      <p>
        By the construction of Exercise 17.2.B, the preimage over any affine open set can be
        computed using the original Proj construction. (You may enjoy going back and giving
        constructions of <M>{String.raw`X^{\mathrm{red}}`}</M>, the normalization of{' '}
        <M>{String.raw`X`}</M>, and <M>{String.raw`\mathit{Spec}`}</M> of a quasicoherent sheaf of{' '}
        <M>{String.raw`\sO`}</M>-algebras using this idea. But there is a moral price to be paid by
        giving up the universal property.)
      </p>

      <p>
        <RunIn>17.2.1. Ongoing (reasonable) hypotheses on <M>{String.raw`\mathscr{S}_\bullet`}</M>:
        &ldquo;finite generation in degree 1&rdquo;.</RunIn> The Proj construction is most useful
        when applied to an <M>{String.raw`A`}</M>-algebra <M>{String.raw`S_\bullet`}</M> satisfying
        some reasonable hypotheses (<Ref to="/ch04#s4.5">§4.5.6</Ref>), notably when{' '}
        <M>{String.raw`S_\bullet`}</M> is a finitely generated{' '}
        <M>{String.raw`\Z^{\geq 0}`}</M>-graded <M>{String.raw`A`}</M>-algebra, and ideally if it is
        generated in degree 1. For this reason, in the rest of the book, we will enforce these
        assumptions on <M>{String.raw`\mathscr{S}_\bullet`}</M>, once we make sense of them for
        quasicoherent sheaves of algebras. (If you later need to relax these hypotheses — for
        example, to keep the finite generation hypothesis but remove the &ldquo;generation in degree
        1&rdquo; hypothesis — it will not be too difficult.) Precisely,{' '}
        <strong>
          we now always require that (i) <M>{String.raw`\mathscr{S}_\bullet`}</M> is
          &ldquo;generated in degree 1&rdquo;, and (ii){' '}
          <M>{String.raw`\mathscr{S}_1`}</M> is <C id="finite-type-sheaf">finite type</C>.
        </strong>{' '}
        The cleanest way to make condition (i) precise is to require the natural map
      </p>

      <MD>{String.raw`\Sym^\bullet_{\sO_X} \mathscr{S}_1 \to \mathscr{S}_\bullet`}</MD>

      <p>
        to be surjective. Because the <C id="symmetric-algebra"><M>{String.raw`\Sym^\bullet`}</M></C>{' '}
        construction may be computed affine-locally (<Ref to="/ch13#s13.5">§13.5.3</Ref>), we can
        check generation in degree 1 on any affine cover. The motivation for these hypotheses is the
        following construction.
      </p>

      <Expand kind="widget" title="What “generated in degree 1” rules out">
        <p>
          The hypothesis is a surjectivity statement, and surjectivity can be checked degree by
          degree. Compare the graded pieces of{' '}
          <M>{String.raw`\mathscr{S}_\bullet`}</M> with the image of{' '}
          <M>{String.raw`\Sym^n \mathscr{S}_1`}</M> inside them: when the two bars agree in every
          degree, the map is onto and the hypothesis holds. Weighting a variable, or throwing away
          the odd degrees, breaks it in two different ways.
        </p>
        <GeneratedInDegreeOneWidget />
      </Expand>

      <Exercise num="17.2.D" title="important: 𝒪(1) on Proj 𝒮•">
        <p>
          If <M>{String.raw`\mathscr{S}_\bullet`}</M> is finitely generated in degree 1 (Hypotheses
          17.2.1), construct an invertible sheaf{' '}
          <M>{String.raw`\sO_{\mathit{Proj}\,\mathscr{S}_\bullet}(1)`}</M> on{' '}
          <M>{String.raw`\mathit{Proj}\,\mathscr{S}_\bullet`}</M> that &ldquo;restricts to{' '}
          <M>{String.raw`\sO_{\Proj_A \mathscr{S}_\bullet(\Spec A)}(1)`}</M> over each affine open
          subset <M>{String.raw`\Spec A \subset X`}</M>&rdquo;.
        </p>
      </Exercise>

      <Exercise num="17.2.E" title="“Proj commutes with base change”">
        <p>
          Suppose <M>{String.raw`\mathscr{S}_\bullet`}</M> is a quasicoherent sheaf of{' '}
          <M>{String.raw`\Z^{\geq 0}`}</M>-graded algebras on <M>{String.raw`X`}</M>. Let{' '}
          <M>{String.raw`\rho \colon Z \to X`}</M> be any morphism. Give a natural isomorphism
        </p>
        <MD>{String.raw`(\mathit{Proj}\,\rho^*\mathscr{S}_\bullet,\ \sO_{\mathit{Proj}\,\rho^*\mathscr{S}_\bullet}(1)) \iso (Z \times_X \mathit{Proj}\,\mathscr{S}_\bullet,\ \psi^*\sO_{\mathit{Proj}\,\mathscr{S}_\bullet}(1))`}</MD>
        <p>
          where <M>{String.raw`\psi`}</M> is the &ldquo;top&rdquo; morphism in the base change
          diagram
        </p>
        <MD>{String.raw`\begin{array}{ccc}
Z \times_X \mathit{Proj}\,\mathscr{S}_\bullet & \xrightarrow{\ \ \psi\ \ } & \mathit{Proj}\,\mathscr{S}_\bullet \\[4pt]
\downarrow & & \ \downarrow{\scriptstyle \beta} \\[4pt]
Z & \xrightarrow{\ \ \rho\ \ } & X.
\end{array}`}</MD>
      </Exercise>

      <Definition num="17.2.2" title="π-very ample">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is{' '}
          <C id="proper-morphism">proper</C>. If <M>{String.raw`\mathscr{L}`}</M> is an invertible
          sheaf on <M>{String.raw`X`}</M>, then we say that <M>{String.raw`\mathscr{L}`}</M> is{' '}
          <strong>
            <C id="very-ample">very ample (with respect to <M>{String.raw`\pi`}</M>)</C>
          </strong>
          , <strong>relatively very ample</strong>, or (awkwardly){' '}
          <strong><M>{String.raw`\pi`}</M>-very ample</strong> if we can write{' '}
          <M>{String.raw`X = \mathit{Proj}_Y \mathscr{S}_\bullet`}</M> with{' '}
          <M>{String.raw`\mathscr{L} \iso \sO(1)`}</M>, where{' '}
          <M>{String.raw`\mathscr{S}_\bullet`}</M> is a quasicoherent sheaf of algebras on{' '}
          <M>{String.raw`Y`}</M> satisfying Hypotheses 17.2.1 (&ldquo;finite generation in degree
          1&rdquo;). (The notion of very ampleness can be extended to more general situations, see
          for example <Cite k="Stacks" at="tag 01VM" />. But this is of interest only to people with
          esoteric tastes.)
        </p>
      </Definition>

      <Exercise num="17.2.F">
        <p>
          Suppose <M>{String.raw`\mathscr{S}_\bullet`}</M> is finitely generated in degree 1
          (Hypotheses 17.2.1). Describe a map of graded quasicoherent sheaves{' '}
          <M>{String.raw`\phi \colon \mathscr{S}_\bullet \to \oplus_n \beta_*\sO(n)`}</M> (
          <M>{String.raw`\beta`}</M> is the structure morphism, see Exercise 17.2.C). Hint:{' '}
          <Ref to="/ch15#n15.4.C">Exercise 15.4.C</Ref>.
        </p>
      </Exercise>

      <Exercise num="17.2.G">
        <p>
          Suppose <M>{String.raw`\mathscr{L}`}</M> is an invertible sheaf on{' '}
          <M>{String.raw`X`}</M>, and <M>{String.raw`\mathscr{S}_\bullet`}</M> is a quasicoherent
          sheaf of graded algebras on <M>{String.raw`X`}</M> generated in degree 1 (Hypotheses
          17.2.1). Define{' '}
          <M>{String.raw`\mathscr{S}'_\bullet = \oplus_{n=0} (\mathscr{S}_n \tensor \mathscr{L}^{\otimes n})`}</M>.
          Then <M>{String.raw`\mathscr{S}'_\bullet`}</M> has a natural algebra structure inherited
          from <M>{String.raw`\mathscr{S}_\bullet`}</M>; describe it. Give a natural isomorphism of
          &ldquo;<M>{String.raw`X`}</M>-schemes with line bundles&rdquo;
        </p>
        <MD>{String.raw`(\mathit{Proj}\,\mathscr{S}'_\bullet,\ \sO_{\mathit{Proj}\,\mathscr{S}'_\bullet}(1)) \iso (\mathit{Proj}\,\mathscr{S}_\bullet,\ \sO_{\mathit{Proj}\,\mathscr{S}_\bullet}(1) \tensor \beta^*\mathscr{L}),`}</MD>
        <p>
          where{' '}
          <M>{String.raw`\beta \colon \mathit{Proj}\,\mathscr{S}_\bullet \to X`}</M> is the
          structure morphism. In other words, informally speaking, the{' '}
          <M>{String.raw`\mathit{Proj}`}</M> is the same, but the{' '}
          <M>{String.raw`\sO(1)`}</M> is <C id="twisting-a-sheaf">twisted</C> by{' '}
          <M>{String.raw`\mathscr{L}`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Twisting moves 𝒪(1) and leaves the Proj alone">
        <p>
          This is a gearbox worth turning by hand. Twisting every graded piece{' '}
          <M>{String.raw`\mathscr{S}_n`}</M> by{' '}
          <M>{String.raw`\mathscr{L}^{\otimes n}`}</M> is a change of coordinates that the{' '}
          <M>{String.raw`\mathit{Proj}`}</M> cannot see, but the{' '}
          <M>{String.raw`\sO(1)`}</M> can. Applied to{' '}
          <M>{String.raw`\P(\sO(n_1) \oplus \sO(n_2))`}</M> it slides both integers together, so
          only their difference is an invariant — which is exactly the statement in Example 17.2.4
          that Hirzebruch surfaces are classified by <M>{String.raw`n_2 - n_1`}</M>.
        </p>
        <TwistTheOOneWidget />
      </Expand>

      <Definition num="17.2.3">
        <p>
          If <M>{String.raw`\mathscr{F}`}</M> is a finite type quasicoherent sheaf on{' '}
          <M>{String.raw`X`}</M>, then{' '}
          <M>{String.raw`\mathit{Proj}(\Sym^\bullet \mathscr{F})`}</M> is called its{' '}
          <strong><C id="projectivization">projectivization</C></strong>, and is denoted{' '}
          <M>{String.raw`\P\mathscr{F}`}</M>. You can check that this construction behaves well with
          respect to base change. Define{' '}
          <M>{String.raw`\P^n_X := \P(\sO_X^{\oplus(n+1)})`}</M>. (Then{' '}
          <M>{String.raw`\P^n_{\Spec A}`}</M> agrees with our earlier definition of{' '}
          <M>{String.raw`\P^n_A`}</M>, cf. <Ref to="/ch04#n4.5.N">Exercise 4.5.N</Ref>, and{' '}
          <M>{String.raw`\P^n_X`}</M> agrees with our earlier usage, see for example the proof of{' '}
          <Ref to="/ch10#n10.3.5">Theorem 10.3.5</Ref>.) More generally, if{' '}
          <M>{String.raw`\mathscr{F}`}</M> is locally free of rank{' '}
          <M>{String.raw`n+1`}</M>, then <M>{String.raw`\P\mathscr{F}`}</M> is a{' '}
          <strong><C id="projective-bundle">projective bundle</C></strong> or{' '}
          <strong><M>{String.raw`\P^n`}</M>-bundle</strong> over <M>{String.raw`X`}</M>. By
          Exercise 17.2.G, if <M>{String.raw`\mathscr{F}`}</M> is a finite rank locally free sheaf
          on <M>{String.raw`X`}</M>, there is a canonical isomorphism{' '}
          <M>{String.raw`\P\mathscr{F} \iso \P(\mathscr{L} \tensor \mathscr{F})`}</M>.
        </p>
      </Definition>

      <Example num="17.2.4" title="ruled surfaces">
        <p>
          If <M>{String.raw`C`}</M> is a <C id="regular-scheme">regular</C> curve and{' '}
          <M>{String.raw`\mathscr{F}`}</M> is locally free of rank 2, then{' '}
          <M>{String.raw`\P\mathscr{F}`}</M> is called a{' '}
          <strong><C id="ruled-surface">ruled surface</C></strong> over{' '}
          <M>{String.raw`C`}</M>. If <M>{String.raw`C`}</M> is further isomorphic to{' '}
          <M>{String.raw`\P^1`}</M>, <M>{String.raw`\P\mathscr{F}`}</M> is called a{' '}
          <strong><C id="hirzebruch-surface">Hirzebruch surface</C></strong>. All vector bundles on{' '}
          <M>{String.raw`\P^1`}</M> split as a direct sum of line bundles (see{' '}
          <Ref to="/ch18#s18.5">§18.5.5</Ref> for a proof), so each Hirzebruch surface is of the
          form <M>{String.raw`\P(\sO(n_1) \oplus \sO(n_2))`}</M>. By Exercise 17.2.G, this depends
          only on <M>{String.raw`n_2 - n_1`}</M>. The Hirzebruch surface{' '}
          <M>{String.raw`\P(\sO \oplus \sO(n))`}</M> (<M>{String.raw`n \geq 0`}</M>) is often
          denoted <M>{String.raw`\mathbb{F}_n`}</M>. We will discuss the Hirzebruch surfaces in
          greater length in <Ref to="/ch20#s20.2">§20.2.9</Ref>. We will see that the{' '}
          <M>{String.raw`\mathbb{F}_n`}</M> are all distinct in{' '}
          <Ref to="/ch20#n20.2.Q">Exercise 20.2.Q</Ref>.
        </p>
      </Example>

      <Expand kind="widget" title="Sweeping out a ruled surface">
        <p>
          A rank <M>{String.raw`2`}</M> locally free sheaf on a curve has a{' '}
          <M>{String.raw`\P^1`}</M> for each projectivized fibre, and those{' '}
          <M>{String.raw`\P^1`}</M>&rsquo;s sweep out a surface. Increasing the rank raises the
          fibre to <M>{String.raw`\P^n`}</M> and the total space to dimension{' '}
          <M>{String.raw`1+n`}</M>; changing the twist changes which surface you get, and only the
          difference of the twists matters.
        </p>
        <RuledSurfaceWidget />
      </Expand>

      <Exercise num="17.2.H">
        <p>
          If <M>{String.raw`\mathscr{S}_\bullet`}</M> is finitely generated in degree 1 (Hypotheses
          17.2.1), describe a canonical <C id="closed-embedding">closed embedding</C>
        </p>
        <MD>{String.raw`\begin{array}{ccc}
\mathit{Proj}\,\mathscr{S}_\bullet & \overset{i}{\into} & \P\mathscr{S}_1 \\[4pt]
{\scriptstyle \beta}\searrow & & \swarrow \\[4pt]
 & X &
\end{array}`}</MD>
        <p>
          and an isomorphism{' '}
          <M>{String.raw`\sO_{\mathit{Proj}\,\mathscr{S}_\bullet}(1) \iso i^*\sO_{\P\mathscr{S}_1}(1)`}</M>{' '}
          arising from the surjection{' '}
          <M>{String.raw`\Sym^\bullet \mathscr{S}_1 \to \mathscr{S}_\bullet`}</M>.
        </p>
      </Exercise>

      <Exercise num="17.2.I">
        <p>
          Suppose <M>{String.raw`\mathscr{F}`}</M> is a locally free sheaf of rank{' '}
          <M>{String.raw`n + 1`}</M> on <M>{String.raw`X`}</M>. Exhibit a bijection between the set
          of <C id="section-of-a-morphism">sections</C>{' '}
          <M>{String.raw`s \colon X \to \P\mathscr{F}`}</M> of{' '}
          <M>{String.raw`\P\mathscr{F} \to X`}</M> and the set of surjective homomorphisms{' '}
          <M>{String.raw`\mathscr{F} \to \mathscr{L} \to 0`}</M> of{' '}
          <M>{String.raw`\mathscr{F}`}</M> onto invertible sheaves on <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="A point of ℙℱ is a quotient, not a subspace">
        <p>
          The bijection is easiest to feel one fibre at a time. Over a point, a point of{' '}
          <M>{String.raw`\P\mathscr{F}`}</M> is a one-dimensional <em>quotient</em> of the fibre of{' '}
          <M>{String.raw`\mathscr{F}`}</M> — equivalently, the hyperplane that is its kernel. Rotate
          the quotient below; making a consistent choice over all of <M>{String.raw`X`}</M> at once
          is precisely a section, and the target line bundle is the{' '}
          <M>{String.raw`\mathscr{L}`}</M> of the exercise.
        </p>
        <SectionsVsQuotientsWidget />
      </Expand>

      <Remark num="17.2.5" title="the relative version of the projective and affine cone">
        <p>
          There is a natural morphism from{' '}
          <M>{String.raw`\mathit{Spec}\,\mathscr{S}_\bullet`}</M> minus the zero-section to{' '}
          <M>{String.raw`\mathit{Proj}\,\mathscr{S}_\bullet`}</M> (cf.{' '}
          <Ref to="/ch08#n8.2.P">Exercise 8.2.P</Ref>). Just as{' '}
          <M>{String.raw`\Proj S_\bullet[T]`}</M> contains a closed subscheme identified with{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> whose complement can be identified with{' '}
          <M>{String.raw`\Spec S_\bullet`}</M> (<Ref to="/ch08#n8.2.Q">Exercise 8.2.Q</Ref>),{' '}
          <M>{String.raw`\mathit{Proj}\,\mathscr{S}_\bullet[T]`}</M> contains a closed subscheme
          identified with <M>{String.raw`\mathit{Proj}\,\mathscr{S}_\bullet`}</M> whose complement
          can be identified with{' '}
          <M>{String.raw`\mathit{Spec}\,\mathscr{S}_\bullet`}</M>. You are welcome to think this
          through.
        </p>
      </Remark>

      <Remark num="17.2.6">
        <p>
          If you wish, you can describe (with proof) a universal property of{' '}
          <M>{String.raw`\mathit{Proj}\,\mathscr{S}_\bullet`}</M>. (You may want to describe a
          universal property of Proj first.) I recommend against it — a universal property should
          make your life easier, not harder. One possible universal property is given in{' '}
          <Cite k="Stacks" at="tag 01NS" />.
        </p>
      </Remark>
    </Section>
  )
}
