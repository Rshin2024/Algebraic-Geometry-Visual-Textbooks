import { M, C, Expand } from '@/ui'
import S1701 from './s01-relative-spec'
import S1702 from './s02-relative-proj'
import S1703 from './s03-projective-morphisms'
import S1704 from './s04-applications-to-curves'
import { SpecUniversalPropertyWidget } from './widgets'

export default function Chapter17() {
  return (
    <>
      <p>
        In this chapter, we will use{' '}
        <C id="universal-property">universal properties</C> to define two useful constructions,{' '}
        <M>{String.raw`\mathit{Spec}`}</M> of a{' '}
        <C id="sheaf-of-algebras">sheaf of algebras</C>{' '}
        <M>{String.raw`\mathscr{A}`}</M>, and <M>{String.raw`\mathit{Proj}`}</M> of a sheaf of{' '}
        <C id="graded-ring">graded</C> algebras <M>{String.raw`\mathscr{A}_\bullet`}</M> on a{' '}
        <C id="scheme">scheme</C> <M>{String.raw`X`}</M>. These will both generalize (globalize) our
        constructions of <C id="spec">Spec</C> of{' '}
        <M>{String.raw`A`}</M>-algebras and <C id="proj">Proj</C> of graded{' '}
        <M>{String.raw`A`}</M>-algebras. We will see that{' '}
        <C id="affine-morphism">affine morphisms</C> are precisely those of the form{' '}
        <M>{String.raw`\mathit{Spec}\,\mathscr{A} \to X`}</M>, and so we will{' '}
        <em>define</em> <C id="projective-morphism">projective morphisms</C> to be those of the form{' '}
        <M>{String.raw`\mathit{Proj}\,\mathscr{A}_\bullet \to X`}</M>.
      </p>

      <p>
        In both cases, our plan is to make a notion we know well over a ring work more generally over
        a scheme. The main issue is how to glue the constructions over each{' '}
        <C id="affine-open">affine open subset</C> together. The slick way we will proceed is to give
        a universal property, then show that the affine construction satisfies this universal
        property, then that the universal property behaves well with respect to open subsets, then to
        use the idea that let us glue together the{' '}
        <C id="fibered-product">fibered product</C> (or{' '}
        <C id="normalization">normalization</C>) together to do all the hard gluing work. The most
        annoying part of this plan is finding the right universal property, especially in the{' '}
        <M>{String.raw`\mathit{Proj}`}</M> case.
      </p>

      <Expand kind="widget" title="The plan of the chapter, as a machine">
        <p>
          Both halves of the chapter run the same four-stage engine: state a universal property,
          check it over an affine, check it restricts to open subsets, then glue. Only the first
          stage is genuinely hard, and in the <M>{String.raw`\mathit{Proj}`}</M> case Vakil declines
          to do it at all. The stepper below runs the engine for{' '}
          <M>{String.raw`\mathit{Spec}`}</M>, where all four stages work — it is the proof of
          Proposition 17.1.3, one adjunction at a time.
        </p>
        <SpecUniversalPropertyWidget />
      </Expand>

      <S1701 />
      <S1702 />
      <S1703 />
      <S1704 />
    </>
  )
}
