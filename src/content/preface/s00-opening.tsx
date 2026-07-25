import { C, Cite, Expand, M, Ref, RunIn } from '@/ui'
import { RisingSeaWidget } from './widgets'

/**
 * The unnumbered opening of the Preface (printed pages 11–12), through §0.0.3.
 */
export default function PrefaceOpening() {
  return (
    <>
      <p>
        This book is intended to give a serious and reasonably complete introduction to algebraic
        geometry, not just for (future) experts in the field. The exposition serves a narrow set of
        goals (see <Ref to="/preface#s0.4">§0.4</Ref>), and necessarily takes a particular point of
        view on the subject.
      </p>
      <p>
        It has now been four decades since David Mumford wrote that algebraic geometry “seems to
        have acquired the reputation of being esoteric, exclusive, and very abstract, with adherents
        who are secretly plotting to take over all the rest of mathematics! In one respect this last
        point is accurate ...” (<Cite k="Mu4" at="preface" /> and <Cite k="Mu7" at="p. 227" />). The
        revolution has now fully come to pass, and has fundamentally changed how we think about many
        fields of pure mathematics. A remarkable number of celebrated advances rely in some way on
        the insights and ideas forcefully articulated by Alexander Grothendieck, Jean-Pierre Serre,
        and others.
      </p>
      <p>
        For a number of reasons, algebraic geometry has earned a reputation of being inaccessible.
        The power of the subject comes from rather abstract heavy machinery, and it is easy to lose
        sight of the intuitive nature of the objects and methods. Many in nearby fields have only a
        vague sense of the fundamental ideas of the subject. Algebraic geometry itself has fractured
        into many parts, and even within algebraic geometry, new researchers are often unaware of
        the basic ideas in subfields removed from their own.
      </p>
      <p>
        But there is another more optimistic perspective to be taken. The ideas that allow algebraic
        geometry to connect several parts of mathematics are fundamental, and well-motivated. Many
        people in nearby fields would find it useful to develop a working knowledge of the
        foundations of the subject, and not just at a superficial level. Within algebraic geometry
        itself, there is a canon (at least for those approaching the subject from this particular
        direction), that everyone in the field can and should be familiar with. The rough edges of{' '}
        <C id="scheme">scheme</C> theory have been sanded down over the past half century, although
        there remains an inescapable need to understand the subject on its own terms.
      </p>

      <p id="n0.0.1" className="scroll-mt-24" style={{ textIndent: 0 }}>
        <RunIn>0.0.1.</RunIn>
        <em>The importance of exercises.</em>{'  '}This book has a lot of exercises. I have found
        that unless I have some problems I can think through, ideas don’t get fixed in my mind. Some
        exercises are trivial — some experts find this offensive, but I find this desirable. A very
        few necessary ones may be hard, but the reader should have been given the background to deal
        with them — they are not just an excuse to push hard material out of the text. The exercises
        are interspersed with the exposition, not left to the end. Most have been extensively
        field-tested. The point of view here is one I explored with Kedlaya and Poonen in{' '}
        <Cite k="KPV" />, a book that was ostensibly about problems, but secretly a case for how one
        should learn and do and think about mathematics. Most people learn by doing, rather than just
        passively reading. Judiciously chosen problems can be the best way of guiding the learner
        toward enlightenment.
      </p>

      <p id="n0.0.2" className="scroll-mt-24" style={{ textIndent: 0 }}>
        <RunIn>0.0.2.</RunIn>
        <em>Structure.</em>{'  '}You will quickly notice that everything is numbered by chapter and
        section, and everything is numbered the same way after that (for ease of reference), except
        exercises are indicated by letters (and are sprinkled throughout the text, rather than at the
        end of sections). Individual paragraphs often get numbers for ease of reference, or to
        indicate a new topic. Definitions are in bold, and are sometimes given in passing.
      </p>

      <p id="n0.0.3" className="scroll-mt-24" style={{ textIndent: 0 }}>
        <RunIn>0.0.3. Acknowledgments.</RunIn>
      </p>
      <p style={{ textIndent: 0 }}>
        This one is going to be really hard, so I’ll write this later. (Mike Stay is the author of
        Jokes <Ref to="/ch01#n1.3.11">1.3.11</Ref> and <Ref to="/ch21#n21.5.2">21.5.2</Ref>.) The
        phrase “The Rising Sea” is due to Grothendieck <Cite k="Gr6" at="p. 552-3" />, with this
        particular translation by McLarty <Cite k="Mc" at="p. 1" />, and popularized as the title of
        Daniel Murfet’s excellent blog <Cite k="Mur" />.
      </p>

      <Expand kind="widget" title="Why “the rising sea”? Raise the water yourself">
        <p>
          The image Grothendieck reaches for in <Cite k="Gr6" /> is about opening a nut. One way is
          hammer and chisel: pick the point of weakness, strike hard, and hope. The other is to
          submerge the nut in water and wait — months, if need be. The shell softens, and eventually
          a touch is enough. He preferred the second, and said so about his own mathematics: the
          theorem should fall open of its own accord once the surrounding theory has risen high
          enough.
        </p>
        <p>
          That is a claim you can test on the book itself. Almost nothing in the chapters ahead is a
          hard blow. It is level after level of general nonsense — categories, then sheaves, then
          schemes, then morphisms — each of which looks like it is postponing the real work. The
          water is rising. Drag the slider and watch what happens to a shape that a moment ago was
          an obstruction.
        </p>
        <RisingSeaWidget />
      </Expand>
    </>
  )
}
