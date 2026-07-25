import { Cite } from '@/ui'
import Section31 from './s01-toward-schemes'
import Section32 from './s02-underlying-set'
import Section33 from './s03-visualizing-generic-points'
import Section34 from './s04-topological-space'
import Section35 from './s05-distinguished-opens'
import Section36 from './s06-topological-noetherian'
import Section37 from './s07-the-function-I'

export default function Chapter3() {
  return (
    <>
      <div className="mb-2 border-l-2 border-stone-200 pl-4 text-[14.5px] italic text-stone-600">
        <p>
          There is no serious historical question of how Grothendieck found his definition of
          schemes. It was in the air. Serre has well said that no one invented schemes... . The
          question is, what made Grothendieck believe he should use this definition to simplify an
          80 page paper by Serre into some 1000 pages of Éléments de Géométrie Algébrique?
        </p>
        <p className="mt-1 text-right">
          — C. McLarty <Cite k="Mc" at="p. 313" />
        </p>
      </div>

      <Section31 />
      <Section32 />
      <Section33 />
      <Section34 />
      <Section35 />
      <Section36 />
      <Section37 />
    </>
  )
}
