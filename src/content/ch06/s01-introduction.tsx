import { Section, M, C, Expand, RunIn, Ref } from '@/ui'
import { MorphismLayersWidget } from './widgets'

export default function S61() {
  return (
    <Section num="6.1" title="Introduction">
      <p>
        We now describe the morphisms between schemes. We will define some easy-to-state properties
        of morphisms, but leave more subtle properties for later.
      </p>

      <p>
        Recall that a <C id="scheme">scheme</C> is (i) a set, (ii) with a{' '}
        <C id="topological-space">topology</C>, (iii) and a (structure){' '}
        <C id="sheaf">sheaf</C> of <C id="ring">rings</C>, and that it is sometimes helpful to think
        of the definition as having three steps. In the same way, the notion of{' '}
        <C id="morphism-of-schemes">morphism of schemes</C> <M>{String.raw`X \to Y`}</M> may be
        defined (i) as a map of sets, (ii) that is{' '}
        <C id="continuous-map">continuous</C>, and (iii) with some further information involving the
        sheaves of functions. In the case of <C id="affine-scheme">affine schemes</C>, we have
        already seen the map as sets (<Ref to="/ch03#s3.2">§3.2.9</Ref>) and later saw that this map
        is continuous (<Ref to="/ch03#n3.4.H">Exercise 3.4.H</Ref>).
      </p>

      <Expand kind="widget" title="Turn the three layers on one at a time">
        <p>
          The chapter's whole difficulty lives in layer (iii). Layers (i) and (ii) are the usual
          notions from set theory and topology; layer (iii) is data you must <em>supply</em>, and
          the rest of the chapter is about what constraint to put on it.
        </p>
        <MorphismLayersWidget />
      </Expand>

      <p>
        Here are two motivations for how morphisms should behave. The first is algebraic, and the
        second is geometric.
      </p>

      <p>
        <RunIn>6.1.1.</RunIn> <em>Algebraic motivation.</em> We will want morphisms of affine
        schemes <C id="spec"><M>{String.raw`\Spec A \to \Spec B`}</M></C> to be precisely the{' '}
        <C id="ring-homomorphism">ring maps</C> <M>{String.raw`B \to A`}</M>. We have already seen
        that ring maps <M>{String.raw`B \to A`}</M> induce maps of topological spaces in the
        opposite direction (<Ref to="/ch03#n3.4.H">Exercise 3.4.H</Ref>); the main new ingredient
        will be to see how to add the <C id="structure-sheaf">structure sheaf</C> of functions into
        the mix. Then a morphism of schemes should be something that “on the level of affine open
        sets, looks like this”.
      </p>

      <p>
        <RunIn>6.1.2.</RunIn> <em>Geometric motivation.</em> Motivated by the theory of{' '}
        <C id="differentiable-manifold">differentiable manifolds</C> (
        <Ref to="/ch03#s3.1">§3.1.1</Ref>), which like schemes are{' '}
        <C id="ringed-space">ringed spaces</C>, we want morphisms of schemes at the very least to be
        morphisms of ringed spaces; we now motivate what these are. (We will formalize this in the
        next section.) Notice that if <M>{String.raw`\pi\colon X \to Y`}</M> is a map of
        differentiable manifolds, then a differentiable function on <M>{String.raw`Y`}</M> pulls
        back to a differentiable function on <M>{String.raw`X`}</M>. More precisely, given an open
        subset <M>{String.raw`U \subset Y`}</M>, there is a natural map{' '}
        <C id="global-sections"><M>{String.raw`\Gamma(U, \sO_Y) \to \Gamma(\pi^{-1}(U), \sO_X)`}</M></C>.
        This behaves well with respect to restriction (restricting a function to a smaller open set
        and pulling back yields the same result as pulling back and then restricting), so in fact we
        have a map of sheaves on <M>{String.raw`Y`}</M>:{' '}
        <C id="pushforward-sheaf"><M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M></C>. Similarly a
        morphism of schemes <M>{String.raw`\pi\colon X \to Y`}</M> should induce a map{' '}
        <M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M>. But in fact in the{' '}
        <C id="category">category</C> of differentiable manifolds a continuous map{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> is a map of differentiable manifolds precisely when
        differentiable functions on <M>{String.raw`Y`}</M> pull back to differentiable functions on{' '}
        <M>{String.raw`X`}</M> (i.e., the pullback map from differentiable functions on{' '}
        <M>{String.raw`Y`}</M> to <em>functions</em> on <M>{String.raw`X`}</M> in fact lies in the
        subset of <em>differentiable functions</em>, i.e., the continuous map{' '}
        <M>{String.raw`\pi`}</M> induces a pullback of differential functions, which can be
        interpreted as a map <M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M>), so this map of sheaves{' '}
        <em>characterizes</em> morphisms in the differentiable category. So we could use this as the{' '}
        <em>definition</em> of morphism in the differentiable category (see{' '}
        <Ref to="/ch03#n3.1.A">Exercise 3.1.A</Ref>).
      </p>

      <Expand kind="reading" title="Why “pullback of functions” is the right handle">
        <p>
          For manifolds you can start from a continuous map and <em>ask a question</em>: does
          pulling back differentiable functions land you in differentiable functions? The answer is
          a property of the map, not an extra choice. That is because the functions on a manifold
          separate points and are honest <M>{String.raw`\R`}</M>-valued, so the map of sets already
          knows everything.
        </p>
        <p>
          On a scheme a “function” takes values in a different field at each point, and a topological
          space like <M>{String.raw`\Spec \Z`}</M> is far too coarse to remember them. So the same
          question has no content, and the answer must be carried along as data instead.
        </p>
      </Expand>

      <p>
        But how do we apply this to the category of schemes? In the category of differentiable
        manifolds, a continuous map <M>{String.raw`\pi\colon X \to Y`}</M> induces a pullback of
        (the sheaf of) functions, and we can ask when this induces a pullback of differentiable
        functions. However, functions are odder on schemes, and we can’t recover the pullback map
        just from the map of topological spaces. The right patch is to hardwire this into the
        definition of morphism, i.e., to have a continuous map{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M>, along with a pullback map{' '}
        <M>{String.raw`\pi^\sharp\colon \sO_Y \to \pi_*\sO_X`}</M>. This leads to the definition of
        the <em>category</em> of ringed spaces.
      </p>

      <p>
        One might hope to define morphisms of schemes as morphisms of ringed spaces. This isn’t
        quite right, as then Motivation 6.1.1 isn’t satisfied: as desired, to each morphism{' '}
        <M>{String.raw`A \to B`}</M> there is a morphism{' '}
        <M>{String.raw`\Spec B \to \Spec A`}</M>, but there can be additional morphisms of ringed
        spaces <M>{String.raw`\Spec B \to \Spec A`}</M> not arising in this way (see{' '}
        <Ref to="/ch06#n6.2.E">Exercise 6.2.E</Ref>). A revised definition as morphisms of ringed
        spaces that locally look of this form will work, but this is awkward to work with, and we
        take a different approach. However, we will check that our eventual definition actually is
        equivalent to this (<Ref to="/ch06#n6.3.C">Exercise 6.3.C</Ref>).
      </p>

      <p>We begin by formally defining morphisms of ringed spaces.</p>
    </Section>
  )
}
