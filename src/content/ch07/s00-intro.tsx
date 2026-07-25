import { M, C, Expand, RunIn, Ref } from '@/ui'
import { MorphismZoo } from './widgets'

export default function Ch07Intro() {
  return (
    <>
      <p>
        We now define an excessive number of types of{' '}
        <C id="morphism-of-schemes">morphisms</C>. Some (often finiteness properties) are useful
        because <em>every</em> “reasonable” morphism has such properties, and they will be used in
        proofs in obvious ways. Others correspond to geometric behavior, and you should have a
        picture of what each means.
      </p>

      <p>
        <RunIn>7.0.1.</RunIn>
        <em>Reasonably behaved classes of morphisms.</em> One of Grothendieck’s lessons is that
        things that we often think of as properties of <em>objects</em> are better understood as
        properties of <em>morphisms</em>. One way of turning properties of objects into properties
        of morphisms is as follows. If P is a property of <C id="scheme">schemes</C>, we often (but
        not always) say that a <em>morphism</em> <M>{String.raw`\pi\colon X \to Y`}</M> has P if for
        every <C id="affine-open">affine open subset</C> <M>{String.raw`U \subset Y`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(U)`}</M> has P. We will see this for P ={' '}
        <C id="quasicompact">quasicompact</C>, <C id="quasiseparated">quasiseparated</C>,{' '}
        <C id="affine-morphism">affine</C>, and more. (As you might hope, in good circumstances, P
        will satisfy the hypotheses of the Affine Communication Lemma 5.3.2, so we don’t have to
        check <em>every</em> affine open subset.) Informally, you can think of such a morphism as
        one where all the <C id="fiber">fibers</C> have P. (You can quickly define the fiber of a
        morphism as a <C id="topological-space">topological space</C>, but once we define{' '}
        <C id="fibered-product">fibered product</C>, we will define the <em>scheme-theoretic</em>{' '}
        fiber, and then this discussion will make sense.) But it means more than that: it means that
        “being P” is really not just fiber-by-fiber, but behaves well as the fiber varies. (For
        comparison, a <C id="smooth-morphism">smooth morphism</C> of{' '}
        <C id="manifold">manifolds</C> means more than that the fibers are smooth.)
      </p>

      <Expand kind="widget" title="Turn eight morphisms through the whole list of conditions">
        <p>
          Everything named in this chapter is a box that a morphism either sits in or does not. It
          helps to have a stock of examples in hand before the definitions arrive; here is the
          entire §<Ref to="/ch07#s7.3">7.3</Ref> checklist applied to eight morphisms you will meet
          in the next few pages. Come back to it as each condition is defined.
        </p>
        <MorphismZoo />
      </Expand>
    </>
  )
}
