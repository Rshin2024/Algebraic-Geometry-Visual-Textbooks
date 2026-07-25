import { Section, M, MD, C, Expand, Ref } from '@/ui'
import { AdjointPairWidget } from './widgets'

export default function S1601() {
  return (
    <Section num="16.1" title="Introduction">
      <p>
        This chapter is devoted to pushforward and pullbacks of{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C>, their properties, and some
        applications.
      </p>

      <p>
        Suppose <M>{String.raw`B \to A`}</M> is a morphism of <C id="ring">rings</C>. Recall (from{' '}
        <Ref to="/ch01#n1.5.E">Exercise 1.5.E</Ref>) that{' '}
        <M>{String.raw`(\cdot \otimes_B A, \cdot_B)`}</M> is an{' '}
        <C id="adjoint-functor">adjoint pair</C> between the categories of{' '}
        <M>{String.raw`A`}</M>-<C id="module">modules</C> and <M>{String.raw`B`}</M>-modules: we
        have a bijection
      </p>

      <MD>{String.raw`\Hom_A(N \otimes_B A, M) \iso \Hom_B(N, M_B)`}</MD>

      <p>
        functorial in both arguments. These constructions behave well with respect to{' '}
        <C id="localization">localization</C> (in an appropriate sense), and hence work (often) in
        the category of quasicoherent sheaves on <C id="scheme">schemes</C> (and indeed always in
        the category of <C id="o-module"><M>{String.raw`\sO`}</M>-modules</C> on{' '}
        <C id="ringed-space">ringed spaces</C>, see{' '}
        <Ref to="/ch16#n16.3.5">Definition 16.3.5</Ref>, although we won&rsquo;t particularly care).
        The easier construction (<M>{String.raw`M \mapsto M_B`}</M>) will turn into our old friend{' '}
        <C id="pushforward-sheaf">pushforward</C>. The other{' '}
        (<M>{String.raw`N \mapsto A \otimes_B N`}</M>) will be a relative of{' '}
        <C id="pullback-of-sheaves">pullback</C>, whom I&rsquo;m reluctant to call an &ldquo;old
        friend&rdquo;.
      </p>

      <Expand kind="widget" title="Turn the adjunction by hand: the two Hom-sets always match">
        <p>
          The whole chapter is an elaboration of that one bijection, so it is worth watching it work
          in a case where you can count. Take <M>{String.raw`B = \Z`}</M> and{' '}
          <M>{String.raw`A = \Z/m`}</M>. A <M>{String.raw`B`}</M>-module{' '}
          <M>{String.raw`N = \Z/a`}</M> is extended to <M>{String.raw`A`}</M> by tensoring, and an{' '}
          <M>{String.raw`A`}</M>-module <M>{String.raw`M = \Z/b`}</M> (with{' '}
          <M>{String.raw`b \mid m`}</M>) is restricted to <M>{String.raw`B`}</M> by simply
          forgetting that you were allowed to multiply by elements of{' '}
          <M>{String.raw`\Z/m`}</M>. The left-hand side of the adjunction lives over{' '}
          <M>{String.raw`A`}</M>, the right-hand side over <M>{String.raw`B`}</M>; the two counts
          never come apart.
        </p>
        <AdjointPairWidget />
      </Expand>
    </Section>
  )
}
