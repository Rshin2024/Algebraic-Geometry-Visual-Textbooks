import { Ref } from '@/ui'
import S2001 from './s01-intersecting-line-bundles'
import S2002 from './s02-intersection-theory-on-a-surface'
import S2003 from './s03-grothendieck-group'
import S2004 from './s04-nakai-moishezon-kleiman'

export default function Chapter20() {
  return (
    <>
      <p>
        The only reason this chapter appears after Chapter 19 is because we will use Exercise 19.2.E
        in the double-starred proof of the Nakai-Moishezon criterion for ampleness (see{' '}
        <Ref to="/ch20#s20.4">&sect;20.4.5</Ref>).
      </p>
      <S2001 />
      <S2002 />
      <S2003 />
      <S2004 />
    </>
  )
}
