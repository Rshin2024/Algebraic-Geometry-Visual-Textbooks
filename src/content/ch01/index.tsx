import { Cite } from '@/ui'
import S11 from './s01-motivation'
import S12 from './s02-categories-and-functors'
import S13 from './s03-universal-properties'
import S14 from './s04-limits-and-colimits'
import S15 from './s05-adjoints'
import S16 from './s06-abelian-categories'
import S17 from './s07-spectral-sequences'

export default function Chapter1() {
  return (
    <>
      <div className="my-6 space-y-2 border-l-2 border-stone-200 pl-4 text-[14.5px] text-stone-600">
        <p className="italic">
          The introduction of the digit 0 or the group concept was general nonsense too, and
          mathematics was more or less stagnating for thousands of years because nobody was
          around to take such childish steps...
        </p>
        <p>— A. Grothendieck, <Cite k="BP" at="p. 4–5" /></p>
        <p className="italic">That which does not kill me, makes me stronger.</p>
        <p>— F. Nietzsche</p>
      </div>

      <S11 />
      <S12 />
      <S13 />
      <S14 />
      <S15 />
      <S16 />
      <S17 />
    </>
  )
}
