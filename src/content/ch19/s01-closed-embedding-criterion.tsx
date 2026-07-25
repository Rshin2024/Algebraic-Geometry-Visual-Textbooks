import { Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Fig, Ref, RunIn } from '@/ui'
import { NodalImageWidget, TangentMapWidget } from './widgets'

export default function S1901() {
  return (
    <Section num="19.1" title="A criterion for a morphism to be a closed embedding">
      <p>
        We will repeatedly use a criterion for when a morphism is a{' '}
        <C id="closed-embedding">closed embedding</C>, which is not special to curves. Before
        stating it, we recall some facts about closed embeddings. Suppose{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is a closed embedding. Then{' '}
        <M>{String.raw`\pi`}</M> is <C id="projective-morphism">projective</C>, and it is injective
        on points. This is not enough to ensure that it is a closed embedding, as the example of the{' '}
        <C id="normalization">normalization</C> of the <C id="cusp">cusp</C> shows (
        <Ref to="/ch09#fig9.4">Figure 9.4</Ref>). Another example is the following.
      </p>

      <Exercise num="19.1.A" title="Frobenius, cf. §7.3.16">
        <p>
          Show that <M>{String.raw`\pi \colon \A^1_{\F_p} \to \A^1_{\F_p}`}</M> given by{' '}
          <M>{String.raw`x \mapsto x^p`}</M> is a bijection on points, and induces an isomorphism of{' '}
          <C id="residue-field">residue fields</C> on closed points, yet is not a closed embedding.
        </p>
      </Exercise>

      <p>
        The additional information you need to ensure that a morphism{' '}
        <M>{String.raw`\pi`}</M> is a closed embedding is that the{' '}
        <C id="zariski-tangent-space">tangent</C> map is injective at all closed points.
      </p>

      <Exercise num="19.1.B">
        <p>
          Show (directly, not invoking Theorem 19.1.1) that in the two examples described above (the
          normalization of a cusp and the <C id="frobenius">Frobenius</C> morphism), the tangent map
          is <em>not</em> injective at all closed points.
        </p>
      </Exercise>

      <Expand kind="widget" title="Two bijections that are not closed embeddings">
        <p>
          Both counterexamples are one-parameter machines, and both fail in the same place: the map
          on points is a bijection, the map on residue fields is an isomorphism, and yet the
          derivative dies. Turn the crank on each and watch the velocity vector collapse.
        </p>
        <TangentMapWidget />
      </Expand>

      <Theorem num="19.1.1">
        <p>
          <em>
            Suppose <M>{String.raw`k = \overline{k}`}</M>, and{' '}
            <M>{String.raw`\pi \colon X \to Y`}</M> is a projective morphism of finite type{' '}
            <M>{String.raw`k`}</M>-schemes that is injective on closed points and injective on
            tangent vectors at closed points. Then <M>{String.raw`\pi`}</M> is a closed embedding.
          </em>
        </p>
      </Theorem>

      <p>
        (Remark: In this case of finite type schemes over an{' '}
        <C id="algebraically-closed-field">algebraically closed field</C>, &ldquo;injective on
        tangent vectors at closed points&rdquo; is equivalent to &ldquo;
        <C id="unramified-morphism">unramified</C>&rdquo;, see{' '}
        <Ref to="/ch21#n21.6.I">Exercise 21.6.I</Ref>. We will define unramified in{' '}
        <Ref to="/ch21#s21.6">§21.6</Ref>.)
      </p>

      <p>
        The example <M>{String.raw`\Spec \C \to \Spec \R`}</M> shows that we need the hypothesis
        that <M>{String.raw`k`}</M> is algebraically closed in Theorem 19.1.1. Those allergic to
        algebraically closed fields should still pay attention, as we will use this to prove things
        about curves over <M>{String.raw`k`}</M> where <M>{String.raw`k`}</M> is{' '}
        <em>not</em> necessarily algebraically closed (see also Exercises{' '}
        <Ref to="/ch09#n9.2.J">9.2.J</Ref> and 19.1.E).
      </p>

      <p>
        We need the hypothesis that the morphism be projective, as shown by the example of Figure
        19.1. It is the normalization of the <C id="node">node</C>, except we erase one of the
        preimages of the node. We map <M>{String.raw`\A^1`}</M> to the plane, so that its image is a
        curve with one node. We then consider the morphism we get by discarding one of the preimages
        of the node. Then this morphism is an injection on points, and is also injective on tangent
        vectors, but it is not a closed embedding. (In the world of differential geometry, this
        fails to be an embedding because the map doesn&rsquo;t give a{' '}
        <C id="homeomorphism">homeomorphism</C> onto its image.)
      </p>

      <Fig id="19.1" />

      <Expand kind="widget" title="Erase one preimage of the node and watch projectivity fail">
        <p>
          The picture has exactly one moving part: a parameter running along the affine line, and
          its image on a nodal cubic. The node is hit twice; throw away one of the two parameters
          and the map becomes injective — on points and on tangent vectors — while the image stops
          being closed near the node.
        </p>
        <NodalImageWidget />
      </Expand>

      <p>
        Theorem 19.1.1 appears to be fundamentally a statement about varieties, but it isn&rsquo;t.
        We will reduce it to the following result.
      </p>

      <Theorem num="19.1.2">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
            <C id="finite-morphism">finite morphism</C> of{' '}
            <C id="noetherian-scheme">Noetherian schemes</C> whose degree at every point of{' '}
            <M>{String.raw`Y`}</M> (<Ref to="/ch13#s13.7">§13.7.5</Ref>) is 0 or 1. Then{' '}
            <M>{String.raw`\pi`}</M> is a closed embedding.
          </em>
        </p>
      </Theorem>

      <Exercise num="19.1.C">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a finite morphism whose degree at every
          point of <M>{String.raw`Y`}</M> is 0 or 1. Show that <M>{String.raw`\pi`}</M> is injective
          on points (easy). If <M>{String.raw`p \in X`}</M> is any point, show that{' '}
          <M>{String.raw`\pi`}</M> induces an isomorphism of residue fields{' '}
          <M>{String.raw`\kappa(\pi(p)) \to \kappa(p)`}</M>. Show that <M>{String.raw`\pi`}</M>{' '}
          induces an injection of tangent spaces. Thus key hypotheses of Theorem 19.1.1 are
          implicitly in the hypotheses of Theorem 19.1.2.
        </p>
      </Exercise>

      <p id="n19.1.3">
        <RunIn>19.1.3. Reduction of Theorem 19.1.1 to Theorem 19.1.2.</RunIn> The property of being
        a closed embedding is local on the base, so we may assume that <M>{String.raw`Y`}</M> is{' '}
        <C id="affine-scheme">affine</C>, say <M>{String.raw`\Spec B`}</M>.
      </p>

      <p>
        I next claim that <M>{String.raw`\pi`}</M> has finite fibers, not just finite fibers above
        closed points: the fiber dimension for projective morphisms is{' '}
        <C id="upper-semicontinuous">upper semicontinuous</C> (
        <Ref to="/ch18#n18.1.B">Exercise 18.1.B</Ref>, or{' '}
        <Ref to="/ch11#n11.4.2">Theorem 11.4.2(b)</Ref>), so the locus where the fiber dimension is
        at least 1 is a closed subset, so if it is nonempty, it must contain a closed point of{' '}
        <M>{String.raw`Y`}</M>. Thus the fiber over any point is a dimension 0 finite type scheme
        over that point, hence a finite set.
      </p>

      <p>
        Hence <M>{String.raw`\pi`}</M> is a projective morphism with finite fibers, thus finite by{' '}
        <Ref to="/ch18#n18.1.8">Theorem 18.1.8</Ref>.
      </p>

      <p>
        But the degree of a finite morphism is upper semicontinuous, (
        <Ref to="/ch13#s13.7">§13.7.5</Ref>), and is at most 1 at closed points of{' '}
        <M>{String.raw`Y`}</M>, hence is at most 1 at all points.
      </p>

      <p id="n19.1.4">
        <RunIn>19.1.4. Proof of Theorem 19.1.2.</RunIn> The problem is local on{' '}
        <M>{String.raw`Y`}</M>, so we may assume <M>{String.raw`Y`}</M> is affine, say{' '}
        <M>{String.raw`Y = \Spec B`}</M>. Thus <M>{String.raw`X`}</M> is affine too, say{' '}
        <M>{String.raw`\Spec A`}</M>, and <M>{String.raw`\pi`}</M> corresponds to a{' '}
        <C id="ring-homomorphism">ring morphism</C> <M>{String.raw`B \to A`}</M>. We wish to show
        that this is a surjection of rings, or (equivalently) of{' '}
        <M>{String.raw`B`}</M>-<C id="module">modules</C>. Let <M>{String.raw`K`}</M> be the{' '}
        <C id="cokernel">cokernel</C> of this morphism of <M>{String.raw`B`}</M>-modules:
      </p>

      <EqTag tag="19.1.4.1">{String.raw`B \to A \to K \to 0.`}</EqTag>

      <p>
        We wish to show that <M>{String.raw`K = 0`}</M>. It suffices to show that for any{' '}
        <C id="maximal-ideal">maximal ideal</C> <M>{String.raw`\fn`}</M> of{' '}
        <M>{String.raw`B`}</M>, <M>{String.raw`K_\fn = 0`}</M>. (Do you remember why?){' '}
        <C id="localization">Localizing</C> (19.1.4.1) at <M>{String.raw`\fn`}</M>, we obtain the{' '}
        <C id="exact-sequence">exact sequence</C>
      </p>

      <MD>{String.raw`B_\fn \to A_\fn \to K_\fn \to 0.`}</MD>

      <p>
        Applying the <C id="right-exact-functor">right-exact functor</C>{' '}
        <M>{String.raw`\otimes_{B_\fn} (B_\fn/\fn B_\fn)`}</M>, we obtain
      </p>

      <EqTag tag="19.1.4.2">{String.raw`B_\fn/\fn B_\fn \; \xrightarrow{\ \alpha\ } \; A_\fn/\fn A_\fn \; \longrightarrow \; K_\fn/\fn K_\fn \; \longrightarrow \; 0.`}</EqTag>

      <p>
        Now <M>{String.raw`\Spec A_\fn/\fn A_\fn`}</M> is the scheme theoretic preimage of{' '}
        <M>{String.raw`[\fn] \in \Spec B`}</M>, so by hypothesis, it is either empty, or the map{' '}
        <M>{String.raw`\alpha`}</M> is an isomorphism (in which case we will see that the map{' '}
        <M>{String.raw`\alpha`}</M> will turn out to be the map of residue fields). In the first
        case, <M>{String.raw`A_\fn/\fn A_\fn = 0`}</M>, from which{' '}
        <M>{String.raw`K_\fn/\fn K_\fn = 0`}</M>. In the second case,{' '}
        <M>{String.raw`K_\fn/\fn K_\fn = 0`}</M> as well. Applying{' '}
        <C id="nakayamas-lemma">Nakayama&rsquo;s Lemma</C>{' '}
        <Ref to="/ch07#n7.2.9">7.2.9</Ref> (noting that{' '}
        <M>{String.raw`A`}</M> is a <C id="finitely-generated-module">finitely generated</C>{' '}
        <M>{String.raw`B`}</M>-module, hence <M>{String.raw`K`}</M> is too, hence{' '}
        <M>{String.raw`K_\fn`}</M> is a finitely generated <M>{String.raw`B_\fn`}</M>-module),{' '}
        <M>{String.raw`K_\fn = 0`}</M> as desired. <span aria-label="end of proof">□</span>
      </p>

      <p>
        <Ref to="/ch09#n9.2.J">Exercise 9.2.J</Ref> can be used to extend Theorem 19.1.1 to general
        fields <M>{String.raw`k`}</M>, not necessarily algebraically closed.
      </p>

      <Exercise num="19.1.D">
        <p>
          Use Theorem 19.1.1 to show that the <M>{String.raw`d`}</M>th{' '}
          <C id="veronese-embedding">Veronese embedding</C> from{' '}
          <M>{String.raw`\P^n_k`}</M>, corresponding to the{' '}
          <C id="linear-series">complete linear series</C>{' '}
          <M>{String.raw`|\sO_{\P^n_k}(d)|`}</M>, is a closed embedding. Do the same for the{' '}
          <C id="segre-embedding">Segre embedding</C> from{' '}
          <M>{String.raw`\P^m_k \times_{\Spec k} \P^n_k`}</M>. (This is just for practice for using
          this criterion. It is a weaker result than we had before; we have earlier checked both of
          these statements over an arbitrary base ring in{' '}
          <Ref to="/ch08#n8.2.8">Remark 8.2.8</Ref> and <Ref to="/ch09#s9.6">§9.6</Ref>{' '}
          respectively, and we are now checking it only over algebraically closed fields. However,
          see Exercise 19.1.E below.)
        </p>
      </Exercise>

      <Exercise num="19.1.E" title="less important">
        <p>
          Using the ideas from this section, prove that the <M>{String.raw`d`}</M>th Veronese
          embedding from <M>{String.raw`\P^n_\Z`}</M> (over the integers!), is a closed embedding.
          (Again, we have done this before. This exercise is simply to show that these methods can
          easily extend to work more generally.)
        </p>
      </Exercise>
    </Section>
  )
}
