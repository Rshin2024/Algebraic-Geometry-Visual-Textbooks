/**
 * Chapter 23 — Derived functors (printed pages 621–644).
 *
 * The body text is Vakil's, verbatim; the only additions are concept links and
 * collapsed <Expand> panels.
 */
import { C, Cite, M, Ref } from '@/ui'
import S23_1 from './s01-tor-functors'
import S23_2 from './s02-derived-functors-in-general'
import S23_3 from './s03-derived-functors-and-spectral-sequences'
import S23_4 from './s04-derived-functor-cohomology'
import S23_5 from './s05-cech-and-derived-agree'

export default function Chapter23() {
  return (
    <>
      <blockquote className="border-l-2 border-stone-300 pl-4 italic text-stone-700">
        <p>
          Ça me semble extrêmement plaisant de ficher comme ça beaucoup de choses, pas drôles quand
          on les prend séparément, sous le grand chapeau des foncteurs dérivés.
        </p>
        <p>
          I find it very agreeable to stick all sorts of things, which are not much fun when taken
          individually, together under the heading of derived functors.
        </p>
        <p className="text-[13.5px] not-italic text-stone-600">
          — A. Grothendieck, letter to J.-P. Serre, February 18, 1955 <Cite k="GrS" at="p. 6" />
        </p>
      </blockquote>

      <p>
        In this chapter, we discuss <C id="derived-functor">derived functors</C>, introduced by
        Grothendieck in his celebrated &ldquo;Tôhoku article&rdquo; <Cite k="Gr1" />, and their
        applications to <C id="sheaf">sheaves</C>. For{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C> on{' '}
        <C id="quasicompact">quasicompact</C> <C id="separated">separated</C>{' '}
        <C id="scheme">schemes</C>, derived functor cohomology will agree with{' '}
        <C id="cech-cohomology">Čech cohomology</C> (<Ref to="/ch23#s23.5">§23.5</Ref>). Čech
        cohomology will suffice for most of our purposes, and is quite down to earth and computable,
        but derived functor cohomology is worth seeing. First, it will apply much more generally in
        algebraic geometry (e.g., <C id="etale-cohomology">étale cohomology</C>) and elsewhere,
        although this is beyond the scope of this book. Second, it will easily provide us with some
        useful notions, such as the <C id="ext-functor"><M>{String.raw`\Ext`}</M> functors</C> and
        the <C id="leray-spectral-sequence">Leray spectral sequence</C>. But derived functors can be
        intimidating the first time you see them, so feel free to just skim the main results, and to
        return to them later.
      </p>

      <S23_1 />
      <S23_2 />
      <S23_3 />
      <S23_4 />
      <S23_5 />
    </>
  )
}
