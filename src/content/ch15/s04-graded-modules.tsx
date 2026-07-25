import {
  Section, M, MD, C, Expand, Exercise, Corollary, RunIn, Ref,
} from '@/ui'
import {
  AdjunctionDiagram, SaturationWidget, SaturatedRingWidget, AdjunctionCountWidget,
} from './widgets'

export default function S1504() {
  return (
    <Section num="15.4" title="Quasicoherent sheaves and graded modules">
      <p>
        (This section answers some fundamental questions, but it is surprisingly tricky. You may wish
        to skip this section, or at least the proofs, on first reading, unless you have a particular
        need for them.)
      </p>

      <p>
        Throughout this section, <M>{String.raw`S_\bullet`}</M> is a finitely generated graded
        algebra <em>generated in degree <M>{String.raw`1`}</M></em>, so in particular we have the
        invertible sheaf <M>{String.raw`\sO(n)`}</M> for all <M>{String.raw`n`}</M> by{' '}
        <Ref to="/ch15#n15.2.B">Exercise 15.2.B</Ref>. Also, throughout, <M>{String.raw`M_\bullet`}</M> is
        a graded <M>{String.raw`S_\bullet`}</M>-module, and <M>{String.raw`\sF`}</M> is a
        quasicoherent sheaf on <M>{String.raw`\Proj S_\bullet`}</M>.
      </p>

      <p>
        We know how to get quasicoherent sheaves on <M>{String.raw`\Proj S_\bullet`}</M> from graded{' '}
        <M>{String.raw`S_\bullet`}</M>-modules. We will now see that we can get them all in this way.
        We will define a functor <M>{String.raw`\Gamma_\bullet`}</M> from (the category of)
        quasicoherent sheaves on <M>{String.raw`\Proj S_\bullet`}</M> to (the category of) graded{' '}
        <M>{String.raw`S_\bullet`}</M>-modules that will attempt to reverse the{' '}
        <M>{String.raw`\sim`}</M> construction. They are not quite inverses, as{' '}
        <M>{String.raw`\sim`}</M> can turn two different graded modules into the same quasicoherent
        sheaf (see for example <Ref to="/ch15#n15.1.C">Exercise 15.1.C</Ref>). But we will see a{' '}
        <C id="natural-isomorphism">natural isomorphism</C>{' '}
        <M>{String.raw`\widetilde{\Gamma_\bullet(\sF)} \iso \sF`}</M>. In fact{' '}
        <M>{String.raw`\Gamma_\bullet(\widetilde{M_\bullet})`}</M> is a better
        (&ldquo;<C id="saturated-graded-module">saturated</C>&rdquo;) version of{' '}
        <M>{String.raw`M_\bullet`}</M>, and there is a saturation functor{' '}
        <M>{String.raw`M_\bullet \to \Gamma_\bullet(\widetilde{M_\bullet})`}</M> that is akin to{' '}
        <C id="groupification">groupification</C> and sheafification — it is adjoint to the
        forgetful functor from saturated graded modules to graded modules. And thus we come to the
        fundamental relationship between <M>{String.raw`\sim`}</M> and{' '}
        <M>{String.raw`\Gamma_\bullet`}</M>: they are an{' '}
        <C id="adjoint-functor">adjoint pair</C>.
      </p>

      <AdjunctionDiagram />

      <p>
        We now make some of this precise, but as little as possible to move forward. In particular,
        we will show that every quasicoherent sheaf on a projective <M>{String.raw`A`}</M>-scheme
        arises from a graded module (<Ref to="/ch15#n15.4.3">Corollary 15.4.3</Ref>), and we will see a
        new approach to <Ref to="/ch08#n8.2.C">Exercise 8.2.C</Ref>, that every closed subscheme of{' '}
        <M>{String.raw`\Proj S_\bullet`}</M> arises from a homogeneous ideal{' '}
        <M>{String.raw`I_\bullet \subset S_\bullet`}</M> (<Ref to="/ch15#n15.4.H">Exercise 15.4.H</Ref>).
      </p>

      <p id="n15.4.1" className="scroll-mt-24">
        <RunIn>15.4.1. Definition of Γ<sub>•</sub>.</RunIn>
        When you do Essential <Ref to="/ch14#n14.1.C">Exercise 14.1.C</Ref> (on global sections of{' '}
        <M>{String.raw`\sO_{\P^m_k}(n)`}</M>), you will suspect that in good situations,
      </p>

      <MD>{String.raw`M_n \iso \Gamma(\Proj S_\bullet, \widetilde{M(n)_\bullet}).`}</MD>

      <p>Motivated by this, we define</p>

      <MD>{String.raw`\Gamma_n(\sF) := \Gamma(\Proj S_\bullet, \sF(n)).`}</MD>

      <Exercise num="15.4.A">
        <p>
          Describe a morphism of <M>{String.raw`S_0`}</M>-modules{' '}
          <M>{String.raw`M_n \to \Gamma(\Proj S_\bullet, \widetilde{M(n)_\bullet})`}</M>, extending
          the <M>{String.raw`n = 0`}</M> case of <Ref to="/ch15#n15.1.D">Exercise 15.1.D</Ref>.
        </p>
      </Exercise>

      <Exercise num="15.4.B">
        <p>
          Show that <M>{String.raw`\Gamma_\bullet(\sF)`}</M> is a graded{' '}
          <M>{String.raw`S_\bullet`}</M>-module. (Hint: consider{' '}
          <M>{String.raw`S_n \to \Gamma(\Proj S_\bullet, \sO(n))`}</M>.)
        </p>
      </Exercise>

      <Exercise num="15.4.C">
        <p>
          Show that the map{' '}
          <M>{String.raw`M_\bullet \to \Gamma_\bullet(\widetilde{M_\bullet})`}</M> arising from the
          previous two exercises is a map of <M>{String.raw`S_\bullet`}</M>-modules. We call this the{' '}
          <strong>saturation map</strong>.
        </p>
      </Exercise>

      <Exercise num="15.4.D">
        <p>
          (a) Show that the saturation map need not be injective, nor need it be surjective. (Hint:{' '}
          <M>{String.raw`S_\bullet = k[x]`}</M>, <M>{String.raw`M_\bullet = k[x]/(x^2)`}</M> or{' '}
          <M>{String.raw`M_\bullet = xk[x]`}</M>.)
        </p>
        <p>
          (b) On the other hand, show that if <M>{String.raw`S_\bullet`}</M> is a finitely generated
          graded ring over a field <M>{String.raw`S_0 = k`}</M>, and <M>{String.raw`M_\bullet`}</M>{' '}
          is finitely generated, then the saturation map is an isomorphism in large degree. In other
          words, show that there exists an <M>{String.raw`n_0`}</M> such that{' '}
          <M>{String.raw`M_n \to \Gamma(\Proj S_\bullet, \widetilde{M(n)_\bullet})`}</M>, is an
          isomorphism for <M>{String.raw`n \geq n_0`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Both failures of the saturation map, in one dial">
        <p>
          Take <M>{String.raw`S_\bullet = k[x]`}</M>, so that{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> is a single point and the sheaf side of the story is
          as small as it can possibly be. The module side still has infinitely many graded pieces,
          and the mismatch between the two is exactly what the saturation map measures. Switch
          between the three modules of the hint and read off where injectivity and surjectivity
          fail.
        </p>
        <SaturationWidget />
      </Expand>

      <Exercise num="15.4.E">
        <p>
          Show that <M>{String.raw`\Gamma_\bullet`}</M> is a functor from{' '}
          <M>{String.raw`\mathit{QCoh}_{\Proj S_\bullet}`}</M> to the category of graded{' '}
          <M>{String.raw`S_\bullet`}</M>-modules. In other words, if{' '}
          <M>{String.raw`\sF \to \sG`}</M> is a morphism of quasicoherent sheaves on{' '}
          <M>{String.raw`\Proj S_\bullet`}</M>, describe the natural map{' '}
          <M>{String.raw`\Gamma_\bullet\sF \to \Gamma_\bullet\sG`}</M>, and show that such maps
          respect the identity and composition. Thus the saturation map can be better called the{' '}
          <strong>saturation functor</strong>.
        </p>
      </Exercise>

      <p id="n15.4.2" className="scroll-mt-24">
        <RunIn>15.4.2. ⋆ The reverse map.</RunIn>
        Now that we have defined the saturation map{' '}
        <M>{String.raw`M_\bullet \to \Gamma_\bullet\widetilde{M_\bullet}`}</M>, we will describe a
        map <M>{String.raw`\widetilde{\Gamma_\bullet\sF} \to \sF`}</M>. While subtler to define, it
        will have the advantage of being an isomorphism.
      </p>

      <Exercise num="15.4.F">
        <p>
          Define the natural map <M>{String.raw`\widetilde{\Gamma_\bullet\sF} \to \sF`}</M> as
          follows. First describe the map on sections over <M>{String.raw`D(f)`}</M>. Note that
          sections of the left side are of the form <M>{String.raw`m/f^n`}</M> where{' '}
          <M>{String.raw`m \in \Gamma_{n \deg f}(\sF)`}</M>, and{' '}
          <M>{String.raw`m/f^n = m'/f^{n'}`}</M> if there is some <M>{String.raw`N`}</M> with{' '}
          <M>{String.raw`f^N(f^{n'}m - f^nm') = 0`}</M>. Sections on the right are implicitly
          described in <Ref to="/ch13#n13.3.H">Exercise 13.3.H</Ref>. Show that your map behaves well
          on overlaps <M>{String.raw`D(f) \cap D(g) = D(fg)`}</M>.
        </p>
      </Exercise>

      <Exercise num="15.4.G" title="tricky">
        <p>
          Show that the natural map <M>{String.raw`\widetilde{\Gamma_\bullet\sF} \to \sF`}</M> is an
          isomorphism, by showing that it is an isomorphism of sections over{' '}
          <M>{String.raw`D(f)`}</M> for any <M>{String.raw`f`}</M>. First show surjectivity, using{' '}
          <Ref to="/ch13#n13.3.H">Exercise 13.3.H</Ref> to show that any section of{' '}
          <M>{String.raw`\sF`}</M> over <M>{String.raw`D(f)`}</M> is of the form{' '}
          <M>{String.raw`m/f^n`}</M> where{' '}
          <M>{String.raw`m \in \Gamma_{n \deg f}(\sF)`}</M>. Then verify that it is injective.
        </p>
      </Exercise>

      <Corollary num="15.4.3">
        <p>
          <em>
            Every quasicoherent sheaf on a projective <M>{String.raw`A`}</M>-scheme arises from the{' '}
            <M>{String.raw`\sim`}</M> construction.
          </em>
        </p>
      </Corollary>

      <Exercise num="15.4.H" title="another approach to Exercise 8.2.C">
        <p>
          Show that each closed subscheme of <M>{String.raw`\Proj S_\bullet`}</M> arises from a
          homogeneous ideal <M>{String.raw`I_\bullet \subset S_\bullet`}</M>. (Hint: Suppose{' '}
          <M>{String.raw`Z`}</M> is a closed subscheme of <M>{String.raw`\Proj S_\bullet`}</M>.
          Consider the exact sequence{' '}
          <M>{String.raw`0 \to \sI_Z \to \sO_{\Proj S_\bullet} \to \sO_Z \to 0`}</M>. Apply{' '}
          <M>{String.raw`\Gamma_\bullet`}</M>, and then <M>{String.raw`\sim`}</M>. Be careful:{' '}
          <M>{String.raw`\Gamma_\bullet`}</M> is <C id="left-exact">left-exact</C>, but not
          necessarily exact.) This fulfills promises made in{' '}
          <Ref to="/ch08#n8.2.B">Exercises 8.2.B</Ref> and{' '}
          <Ref to="/ch15#n15.1.E">15.1.E</Ref>.
        </p>
      </Exercise>

      <p>
        For the first time, we see that every closed subscheme of a projective scheme is cut out by
        homogeneous equations. This is the analog of the fact that every closed subscheme of an
        affine scheme is cut out by equations. It is disturbing that it is so hard to prove this
        fact. (For comparison, this was easy on the level of the{' '}
        <C id="zariski-topology">Zariski topology</C> — see{' '}
        <Ref to="/ch04#n4.5.H">Exercise 4.5.H(c)</Ref>.)
      </p>

      <Exercise num="15.4.I" star={2} title="Γ• and ∼ are adjoint functors">
        <p>
          Describe a natural bijection{' '}
          <M>{String.raw`\Hom(M_\bullet, \Gamma_\bullet\sF) \iso \Hom(\widetilde{M_\bullet}, \sF)`}</M>,
          as follows.
        </p>
        <p>
          (a) Show that maps <M>{String.raw`M_\bullet \to \Gamma_\bullet\sF`}</M> are the
          &ldquo;same&rdquo; as maps{' '}
          <M>{String.raw`((M_\bullet)_f)_0 \to ((\Gamma_\bullet\sF)_f)_0`}</M> as{' '}
          <M>{String.raw`f`}</M> varies through <M>{String.raw`S_+`}</M>, that are
          &ldquo;compatible&rdquo; as <M>{String.raw`f`}</M> varies, i.e., if{' '}
          <M>{String.raw`D(g) \subset D(f)`}</M>, there is a commutative diagram
        </p>
        <MD>{String.raw`\begin{array}{ccc}
((M_\bullet)_f)_0 & \longrightarrow & ((\Gamma_\bullet\sF)_f)_0 \\[2pt]
\Big\downarrow & & \Big\downarrow \\[2pt]
((M_\bullet)_g)_0 & \longrightarrow & ((\Gamma_\bullet\sF)_g)_0
\end{array}`}</MD>
        <p>
          More precisely, give a bijection between{' '}
          <M>{String.raw`\Hom(M_\bullet, \Gamma_\bullet\sF)`}</M> and the set of compatible maps
        </p>
        <MD>{String.raw`\Big(\Hom((M_\bullet)_f)_0 \to ((\Gamma_\bullet\sF)_f)_0\Big)_{f \in S_+}.`}</MD>
        <p>
          (b) Describe a bijection between the set of compatible maps{' '}
          <M>{String.raw`(\Hom((M_\bullet)_f)_0 \to ((\Gamma_\bullet\sF)_f)_0)_{f \in S_+}`}</M> and
          the set of compatible maps{' '}
          <M>{String.raw`\Gamma(D(f), \widetilde{M_\bullet}) \to \Gamma(D(f), \sF)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Count both sides of the adjunction">
        <p>
          An adjunction is easiest to believe when both sides are finite-dimensional and you can
          count. On <M>{String.raw`\P^1`}</M> with <M>{String.raw`M_\bullet`}</M> free on a single
          generator, both <M>{String.raw`\Hom`}</M>-sets are spaces of binary forms, and they have
          the same dimension however you move the twists.
        </p>
        <AdjunctionCountWidget />
      </Expand>

      <p id="n15.4.4" className="scroll-mt-24">
        <RunIn>15.4.4. The special case M<sub>•</sub> = S<sub>•</sub>.</RunIn>
        We have a saturation map{' '}
        <M>{String.raw`S_\bullet \to \Gamma_\bullet\widetilde{S_\bullet}`}</M>, which is a map of{' '}
        <M>{String.raw`S_\bullet`}</M>-modules. But{' '}
        <M>{String.raw`\Gamma_\bullet\widetilde{S_\bullet}`}</M> has the structure of a graded ring
        (basically because we can multiply sections of <M>{String.raw`\sO(m)`}</M> by sections of{' '}
        <M>{String.raw`\sO(n)`}</M> to get sections of <M>{String.raw`\sO(m+n)`}</M>, see{' '}
        <Ref to="/ch15#n15.2.D">Exercise 15.2.D</Ref>).
      </p>

      <Exercise num="15.4.J">
        <p>
          Show that the map of graded rings{' '}
          <M>{String.raw`S_\bullet \to \Gamma_\bullet\widetilde{S_\bullet}`}</M> induces (via the
          construction of Essential <Ref to="/ch06#n6.4.A">Exercise 6.4.A</Ref>) an isomorphism{' '}
          <M>{String.raw`\Proj \Gamma_\bullet\widetilde{S_\bullet} \to \Proj S_\bullet`}</M>, and
          under this isomorphism, the respective <M>{String.raw`\sO(1)`}</M>&rsquo;s are identified.
        </p>
      </Exercise>

      <p>
        This addresses the following question: to what extent can we recover{' '}
        <M>{String.raw`S_\bullet`}</M> from{' '}
        <M>{String.raw`(\Proj S_\bullet, \sO(1))`}</M>? The answer is: we cannot recover{' '}
        <M>{String.raw`S_\bullet`}</M>, but we can recover its &ldquo;saturation&rdquo;. And better
        yet: given a projective <M>{String.raw`A`}</M>-scheme{' '}
        <M>{String.raw`\pi \colon X \to \Spec A`}</M>, along with <M>{String.raw`\sO(1)`}</M>, we
        obtain it as a <M>{String.raw`\Proj`}</M> of a graded algebra in a canonical way, via
      </p>

      <MD>{String.raw`X \iso \Proj \left(\oplus_{n \geq 0}\Gamma(X, \sO(n))\right).`}</MD>

      <Expand kind="widget" title="What you can and cannot recover from (Proj S•, O(1))">
        <p>
          Two graded rings can have the same <M>{String.raw`\Proj`}</M> and the same{' '}
          <M>{String.raw`\sO(1)`}</M> and still differ, but only in low degrees. The rational quartic
          curve is the smallest comfortable example: its homogeneous coordinate ring is short one
          section in degree <M>{String.raw`1`}</M>, and from degree <M>{String.raw`2`}</M> on it is
          indistinguishable from its saturation. That agreement in high degrees is exactly what
          Exercise 15.4.K needs in order to conclude finite generation.
        </p>
        <SaturatedRingWidget />
      </Expand>

      <p>There is one last worry you might have, which is assuaged by the following exercise.</p>

      <Exercise num="15.4.K">
        <p>
          Suppose <M>{String.raw`S_\bullet`}</M> is a finitely generated graded ring over a field{' '}
          <M>{String.raw`k`}</M>, so <M>{String.raw`X = \Proj S_\bullet`}</M> is a projective{' '}
          <M>{String.raw`k`}</M>-scheme. Show that{' '}
          <M>{String.raw`\left(\oplus_{n \geq 0}\Gamma(X, \sO(n))\right)`}</M> is a{' '}
          <C id="finitely-generated-algebra">finitely generated <M>{String.raw`k`}</M>-algebra</C>.
          (Hint: <M>{String.raw`S_\bullet`}</M> and{' '}
          <M>{String.raw`\left(\oplus_{n \geq 0}\Gamma(X, \sO(n))\right)`}</M> agree in sufficiently
          high degrees, by <Ref to="/ch15#n15.4.D">Exercise 15.4.D</Ref>.)
        </p>
      </Exercise>

      <p id="n15.4.5" className="scroll-mt-24">
        <RunIn>15.4.5. ⋆⋆ Saturated S<sub>•</sub>-modules.</RunIn>
        We end with a remark: different graded <M>{String.raw`S_\bullet`}</M>-modules give the same
        quasicoherent sheaf on <M>{String.raw`\Proj S_\bullet`}</M>, but the results of this section
        show that there is a &ldquo;best&rdquo; (= saturated) graded module for each quasicoherent
        sheaf, and there is a map from each graded module to its &ldquo;best&rdquo; version,{' '}
        <M>{String.raw`M_\bullet \to \Gamma_\bullet\widetilde{M_\bullet}`}</M>. A module for which
        this is an isomorphism (a &ldquo;best&rdquo; module) is called{' '}
        <strong>saturated</strong>. We won&rsquo;t use this term later.
      </p>

      <p>
        This &ldquo;saturation&rdquo; map{' '}
        <M>{String.raw`M_\bullet \to \Gamma_\bullet\widetilde{M_\bullet}`}</M> is analogous to the
        sheafification map, taking presheaves to sheaves. For example, the saturation of the
        saturation equals the saturation.
      </p>

      <p>
        There is a bijection between saturated quasicoherent sheaves of ideals on{' '}
        <M>{String.raw`\Proj S_\bullet`}</M> and closed subschemes of{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>.
      </p>
    </Section>
  )
}
