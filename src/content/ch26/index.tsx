/**
 * Chapter 26 — Depth and Cohen-Macaulayness (printed pages 685–696).
 *
 * The body text is Vakil's, verbatim; the only additions are concept links and
 * collapsed <Expand> panels holding the interactive apparatus.
 */
import { M, C, Expand, Ref } from '@/ui'
import { ChapterMapWidget } from './widgets'

import S26_1 from './s01-depth'
import S26_2 from './s02-cohen-macaulay'
import S26_3 from './s03-serre-criterion'

export default function Chapter26() {
  return (
    <>
      <p>
        We now introduce the notion of <C id="depth">depth</C>. Depth is an algebraic rather than
        geometric concept, so we concentrate on developing some geometric sense of what it means.
        Most important is the geometric bound on depth by{' '}
        <C id="dimension">dimension</C> of (closures of){' '}
        <C id="associated-point">associated points</C> (Theorem 26.1.2). A central tool to
        understanding depth is the <C id="koszul-complex">Koszul complex</C>, but we avoid this
        approach, as we can prove what we need directly.
      </p>
      <p>
        When the depth of a <C id="local-ring">local ring</C> equals its dimension, the ring is said
        to be <C id="cohen-macaulay">Cohen-Macaulay</C>, and this is an important way in which{' '}
        <C id="scheme">schemes</C> can be &ldquo;nice&rdquo;. For example,{' '}
        <C id="regular-local-ring">regular local rings</C> are Cohen-Macaulay (
        <Ref to="/ch26#s26.2">§26.2.5</Ref>), as are{' '}
        <C id="regular-embedding">regular embeddings</C> in smooth{' '}
        <C id="variety">varieties</C> (Proposition 26.2.6). Cohen-Macaulayness will be key to the
        proof of <C id="serre-duality">Serre duality</C> in{' '}
        <Ref to="/ch30">Chapter 30</Ref>, through the Miracle Flatness Theorem 26.2.11.
      </p>
      <p>
        Another application of depth is Serre&rsquo;s <M>{String.raw`R_1 + S_2`}</M> criterion for
        normality (Theorem 26.3.2), which we will use to prove that{' '}
        <C id="regular-scheme">regular schemes</C> are{' '}
        <C id="normal-scheme">normal</C> (<Ref to="/ch26#s26.3">§26.3.5</Ref>) without having to
        show that regular local rings are <C id="factorial">factorial</C> (the Auslander-Buchsbaum
        Theorem, <Ref to="/ch12#s12.8">Fact 12.8.5</Ref>), and to prove that regular embeddings in
        smooth schemes are normal if they are regular in codimension 1 (
        <Ref to="/ch26#s26.3">§26.3.3</Ref>).
      </p>

      <Expand kind="widget" title="What this chapter is for">
        <p>
          The opening paragraphs are unusually explicit about where everything is heading, so it is
          worth keeping the dependency picture in view: one algebraic invariant (depth), one
          technical theorem that makes it well behaved (26.1.2), and then three payoffs —
          Cohen-Macaulayness, Miracle Flatness feeding Serre duality, and Serre&rsquo;s criterion for
          normality.
        </p>
        <ChapterMapWidget />
      </Expand>

      <S26_1 />
      <S26_2 />
      <S26_3 />
    </>
  )
}
