import { M, Section, C, Expand, Fig } from '@/ui'
import { CotangentIsNaturalWidget, RelativeTangentWidget } from './widgets'

export default function S211() {
  return (
    <Section num="21.1" title="Motivation and game plan">
      <p>
        <C id="differential">Differentials</C> are an intuitive geometric notion, and we are going
        to figure out the right description of them algebraically. The algebraic manifestation is
        somewhat non-intuitive, so it is helpful to understand differentials first in terms of
        geometry. Also, although the algebraic statements are odd, none of the proofs are hard or
        long. You will notice that this topic could have been done as soon as we knew about{' '}
        <C id="morphism-of-schemes">morphisms</C> and{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C>. We have usually introduced new ideas
        through a number of examples, but in this case we will spend a fair amount of time
        discussing theory, and only then get to examples.
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> is a &ldquo;smooth&rdquo; <C id="variety">k-variety</C>. We
        would like to define a <C id="tangent-bundle">tangent bundle</C>. We will see that the right
        way to do this will easily apply in much more general circumstances.
      </p>

      <p>
        • We will see that the <C id="cotangent-sheaf">cotangent sheaf</C> is more
        &ldquo;natural&rdquo; for <C id="scheme">schemes</C> than tangent bundle/sheaf. This is
        similar to the fact that the <C id="zariski-cotangent-space">Zariski cotangent space</C> is
        more natural than the <C id="zariski-tangent-space">tangent space</C> (i.e., if{' '}
        <M>{String.raw`A`}</M> is a <C id="ring">ring</C> and <M>{String.raw`\fm`}</M> is a{' '}
        <C id="maximal-ideal">maximal ideal</C>, then <M>{String.raw`\fm/\fm^2`}</M> is &ldquo;more
        natural&rdquo; than <M>{String.raw`(\fm/\fm^2)^\vee`}</M>), as we have repeatedly discussed
        since §12.1. In both cases this is because we are understanding &ldquo;spaces&rdquo; via
        their (<C id="sheaf">sheaf</C> of) functions on them, which is somehow{' '}
        <C id="dual-vector-space">dual</C> to the geometric pictures you have of spaces in your
        mind.
      </p>

      <p>
        So we will define the cotangent sheaf first. An element of the (co)tangent space will be
        called a <b>(co)tangent vector</b>.
      </p>

      <Expand kind="widget" title="Why the ring hands you the cotangent space, not the tangent space">
        <p>
          The claim is not that <M>{String.raw`\fm/\fm^2`}</M> and{' '}
          <M>{String.raw`(\fm/\fm^2)^\vee`}</M> carry different information — over a field they are
          the same size. The claim is about which one the <em>functions</em> produce with no extra
          choices. Pick a curve below and watch: the linear part of the defining relation is
          something you can read off the ring immediately, and it cuts{' '}
          <M>{String.raw`\fm/\fm^2`}</M> down. Only afterwards can you dualise.
        </p>
        <CotangentIsNaturalWidget />
      </Expand>

      <p>
        • Our undergraduate intuition will continue to work — we can calculate using the{' '}
        <C id="jacobian-matrix">Jacobian matrix</C>, the answers will be the same in cases where our
        undergraduate calculations apply, and we will even have the advantage of avoiding{' '}
        <M>{String.raw`\delta`}</M>&rsquo;s and <M>{String.raw`\epsilon`}</M>&rsquo;s.
      </p>

      <p>
        • Our construction will automatically apply for general <M>{String.raw`X`}</M>, even if{' '}
        <M>{String.raw`X`}</M> is not &ldquo;smooth&rdquo; (or even at all nice, e.g.,{' '}
        <C id="finite-type">finite type</C>). The cotangent sheaf will not necessarily be{' '}
        <C id="locally-free-sheaf">locally free</C>, but it will still be a quasicoherent sheaf.
      </p>

      <p>
        • Better yet, this construction will naturally work &ldquo;relatively&rdquo;. For any{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M>, we will define{' '}
        <M>{String.raw`\Omega_\pi = \Omega_{X/Y}`}</M>, a quasicoherent sheaf on{' '}
        <M>{String.raw`X`}</M>, the <b>sheaf of relative differentials</b>. The{' '}
        <C id="fiber-of-a-sheaf">fiber</C> of this sheaf at a point will be the cotangent vectors of
        the <C id="fiber-of-a-morphism">fiber</C> of the map. This will specialize to the earlier
        case by taking <M>{String.raw`Y = \Spec k`}</M>. The idea is that this glues together the
        cotangent sheaves of the fibers of the family.
      </p>

      <p>
        Figure 21.1 is a sketch of the relative tangent space of a map{' '}
        <M>{String.raw`X \to Y`}</M> at a point <M>{String.raw`p \in X`}</M> — it is the tangent to
        the fiber. (The tangent space is easier to draw than the cotangent space!) An element of the
        relative (co)tangent space is called a <b>vertical</b> or <b>relative (co)tangent vector</b>.
      </p>

      <Fig id="21.1" />

      <Expand kind="widget" title="Slide the point and watch the vertical vectors line up">
        <p>
          The picture is the whole idea of the chapter. Fix a point{' '}
          <M>{String.raw`p`}</M> of <M>{String.raw`X`}</M>. Some tangent vectors at{' '}
          <M>{String.raw`p`}</M> point along the fiber — these are the ones{' '}
          <M>{String.raw`d\pi`}</M> kills — and the rest map onto tangent vectors of{' '}
          <M>{String.raw`Y`}</M>. Move <M>{String.raw`p`}</M> around and the vertical lines sweep
          out a bundle over <M>{String.raw`X`}</M>: the relative tangent bundle, whose dual is{' '}
          <M>{String.raw`\Omega_{X/Y}`}</M>.
        </p>
        <RelativeTangentWidget />
      </Expand>

      <p>
        Thus the central concept of this chapter is the cotangent sheaf{' '}
        <M>{String.raw`\Omega_\pi = \Omega_{X/Y}`}</M> for a morphism{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> of schemes. A good picture to have in your mind is
        the following. If <M>{String.raw`\pi\colon X \to Y`}</M> is a{' '}
        <C id="submersion">submersion</C> of <C id="manifold">manifolds</C> (a map inducing a
        surjection on <C id="tangent-space">tangent spaces</C>), you might hope that the tangent
        spaces to the fibers at each point <M>{String.raw`p \in X`}</M> might fit together to form a{' '}
        <C id="vector-bundle">vector bundle</C>. This is the <b>relative tangent bundle</b> (of{' '}
        <M>{String.raw`\pi`}</M>), and its dual is <M>{String.raw`\Omega_{X/Y}`}</M> (see
        Figure 21.1). Even if you are not geometrically minded, you will find this useful. (For an
        arithmetic example, see Exercise 21.2.F.)
      </p>
    </Section>
  )
}
