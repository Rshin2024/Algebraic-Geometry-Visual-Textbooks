import { C, Cite, Expand, M, Ref, Section } from '@/ui'
import { CoursePlannerWidget } from './widgets'

/** §0.2 “For the expert” (printed pages 16–17). */
export default function ForTheExpert() {
  return (
    <Section num="0.2" title="For the expert">
      <p>
        If you use this book for a course, you should of course adapt it to your own point of view
        and your own interests. In particular, you should think about an application or theorem you
        want to reach at the end of the course (which may well not be in this book), and then work
        toward it. You should feel no compulsion to sprint to the end; I advise instead taking more
        time, and ending at the right place for your students. (Figure{' '}
        <Ref to="/preface#fig0.1">0.1</Ref>, showing large-scale dependencies among the chapters, may
        help you map out a course.) I have found that the theory of curves (Chapter{' '}
        <Ref to="/ch19">19</Ref>) and the 27 lines on the cubic surface (Chapter{' '}
        <Ref to="/ch27">27</Ref>) have served this purpose well at the end of winter and spring
        quarters. This was true even if some of the needed background was not covered, and had to be
        taken by students as some sort of black box.
      </p>

      <Expand kind="widget" title="Working backwards from the destination">
        <p>
          The advice here inverts the usual reading order: choose the theorem you want to end on,
          then read only what feeds into it. Figure 0.1 is precisely the data structure that answers
          that query, so let it answer. Choose a destination and the panel returns the blocks you
          need, already in a legal order, together with a count of what you get to leave out.
        </p>
        <CoursePlannerWidget />
      </Expand>

      <p>
        Faithfulness to the goals of <Ref to="/preface#s0.4">§0.4</Ref> required a brutal triage, and
        I have made a number of decisions you may wish to reverse. I will briefly describe some
        choices made that may be controversial.
      </p>
      <p>
        Decisions on how to describe things were made for the sake of the learners. If there were two
        approaches, and one was “correct” from an advanced point of view, and one was direct and
        natural from a naive point of view, I went with the latter.
      </p>
      <p>
        On the other hand, the theory of varieties (over an algebraically closed field, say) was{' '}
        <em>not</em> done first and separately. This choice brought me close to tears, but in the end
        I am convinced that it can work well, if done in the right spirit.
      </p>
      <p>
        Instead of spending the first part of the course on varieties, I spent the time in a
        different way. It is tempting to assume that students will either arrive with great comfort
        and experience with category theory and sheaf theory, or that they should pick up these ideas
        on their own time. I would love to live in that world. I encourage you to not skimp on these
        foundational issues. I have found that although these first lectures felt painfully slow to
        me, they were revelatory to a number of the students, and those with more experience were not
        bored and did not waste their time. This investment paid off in spades when I was able to
        rely on their ability to think cleanly and to use these tools in practice. Furthermore, if
        they left the course with nothing more than hands-on experience with these ideas, the world
        was still better off for it.
      </p>
      <p>
        For the most part, we will state results in the maximal generality that the proof justifies,
        but we will not give a much harder proof if the generality of the stronger result will not be
        used. There are a few cases where we work harder to prove a somewhat more general result that
        many readers may not appreciate. For example, we prove a number of theorems for{' '}
        <C id="proper-morphism">proper morphisms</C>, not just{' '}
        <C id="projective-morphism">projective morphisms</C>. But in such cases, readers are invited
        or encouraged to ignore the subtleties required for the greater generality.
      </p>
      <p>
        I consider <C id="line-bundle">line bundles</C> (and maps to{' '}
        <C id="projective-space">projective space</C>) more fundamental than{' '}
        <C id="divisor">divisors</C>. General <C id="cartier-divisor">Cartier divisors</C> are not
        discussed (although <em>effective</em> Cartier divisors play an essential role).
      </p>
      <p>
        <C id="cohomology">Cohomology</C> is done first using the{' '}
        <C id="cech-cohomology">Čech</C> approach (as Serre first did), and{' '}
        <C id="derived-functor">derived functor</C> cohomology is introduced only later. I am well
        aware that Grothendieck thinks of the fact that the agreement of Čech cohomology with derived
        functor cohomology “should be considered as an accidental phenomenon”, and that “it is
        important for technical reasons not to take as <em>definition</em> of cohomology the Čech
        cohomology”, <Cite k="Gr4" at="p. 108" />. But I am convinced that this is the right way for
        most people to see this kind of cohomology <em>for the first time</em>. (It is certainly true
        that many topics in algebraic geometry are best understood in the language of derived
        functors. But this is a view from the mountaintop, looking down, and not the best way to
        explore the forests. In order to appreciate derived functors appropriately, one must
        understand the <C id="homological-algebra">homological algebra</C> behind it, and not just
        take it as a black box.)
      </p>

      <Expand kind="reading" title="What the argument in this paragraph is actually about">
        <p>
          Both sides of this dispute are about the same groups. Čech cohomology is computed from a
          chosen open cover: you record the sections over each open set, over each pairwise
          intersection, over each triple intersection, and take the cohomology of the resulting
          complex. It is concrete, finite for a nice cover, and you can turn the handle by hand.
          Derived functor cohomology never mentions a cover; it is defined by a universal recipe that
          applies to any left exact functor at all.
        </p>
        <p>
          Grothendieck’s objection is that the agreement between the two is a theorem about
          reasonable spaces and reasonable sheaves, not a definition, and that building your
          intuition on the coincidence will eventually mislead you. Vakil’s reply is pedagogical: the
          first cohomology group you ever compute should be one you can compute. Both are recorded
          here, and the book then does it Serre’s way in Chapter{' '}
          <Ref to="/ch18">18</Ref> and Grothendieck’s way in Chapter <Ref to="/ch23">23</Ref>, and
          proves in <Ref to="/ch23#s23.5">§23.5</Ref> that they agree.
        </p>
      </Expand>

      <p>
        We restrict to the Noetherian case only when it is necessary, or (rarely) when it really
        saves effort. In this way, non-Noetherian people will clearly see where they should be
        careful, and Noetherian people will realize that non-Noetherian things are not so terrible.
        Moreover, even if you are interested primarily in Noetherian schemes, it helps to see
        “Noetherian” in the hypotheses of theorems only when necessary, as it will help you remember
        how and when this property gets used.
      </p>
      <p>
        There are some cases where Noetherian readers will suffer a little more than they would
        otherwise. As an inflammatory example, instead of using Noetherian hypotheses, the notion of{' '}
        <C id="quasiseparated">quasiseparatedness</C> comes up early and often. The cost is that one
        extra word has to be remembered, on top of an overwhelming number of other words. But once
        that is done, it is not hard to remember that essentially every scheme anyone cares about is
        quasiseparated. Furthermore, whenever the hypotheses “
        <C id="quasicompact">quasicompact</C> and quasiseparated” turn up, the reader will
        immediately guess a key idea of the proof. As another example,{' '}
        <C id="coherent-sheaf">coherent sheaves</C> and{' '}
        <C id="finite-type">finite type</C> (quasicoherent) sheaves are the same in the Noetherian
        situation, but are still worth distinguishing in statements of the theorems and exercises,
        for the same reason: to be clearer on what is used in the proof.
      </p>
      <p>
        Many important topics are not discussed.{' '}
        <C id="valuative-criterion">Valuative criteria</C> are not proved (see{' '}
        <Ref to="/ch12#s12.7">§12.7</Ref>), and their statement is relegated to an optional section.
        Completely omitted: dévissage, formal schemes, and cohomology with supports. Sorry!
      </p>

      <Expand kind="reading" title="The Noetherian bargain, stated plainly">
        <p>
          A ring is <C id="noetherian-ring">Noetherian</C> when every ascending chain of ideals
          stops. Almost every ring anyone writes down is Noetherian, so assuming it costs nothing and
          buys a great deal — which is exactly why it is dangerous. A theorem stated with a
          Noetherian hypothesis tells you nothing about <em>where</em> finiteness was used, and a
          proof that quietly leans on it in three different places teaches you three fewer things
          than it could have.
        </p>
        <p>
          The policy announced here is to pay the price the other way round: state the finiteness you
          actually need, even when the word for it is uglier. “Quasicompact and quasiseparated” is
          the standard example. Both words are topological finiteness conditions on{' '}
          <M>{String.raw`X`}</M> — you can cover it with finitely many affines, and the pairwise
          intersections are again nice — and neither says anything at all about chains of ideals. So
          when you meet that pair of hypotheses, the proof is telling you in advance that it will
          choose a finite affine cover and compare things on overlaps.
        </p>
      </Expand>
    </Section>
  )
}
