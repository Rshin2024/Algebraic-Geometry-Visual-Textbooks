import { C, Cite, Expand, M, Ref, RunIn, Section } from '@/ui'
import { LocalRingWidget, PIDModuleWidget, StarredSectionsWidget, ZeroRingWidget } from './widgets'

/** §0.3 “Background and conventions” (printed pages 17–18). */
export default function BackgroundAndConventions() {
  return (
    <Section num="0.3" title="Background and conventions">
      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 text-[15px] italic leading-relaxed text-stone-700">
        <p style={{ textIndent: 0 }}>
          “Should you just be an algebraist or a geometer?” is like saying “Would you rather be deaf
          or blind?”
        </p>
        <p className="mt-1 not-italic" style={{ textIndent: 0 }}>
          <em>— M. Atiyah</em>, <Cite k="At2" at="p. 659" />
        </p>
      </blockquote>

      <p>
        All <C id="ring">rings</C> are assumed to be commutative unless explicitly stated otherwise.
        All rings are assumed to contain a unit, denoted <M>{String.raw`1`}</M>. Maps of rings must
        send <M>{String.raw`1`}</M> to <M>{String.raw`1`}</M>. We don’t require that{' '}
        <M>{String.raw`0 \neq 1`}</M>; in other words, the “0-ring” (with one element) is a ring.
        (There is a ring map from any ring to the 0-ring; the 0-ring only maps to itself. The 0-ring
        is the <C id="final-object">final object</C> in the category of rings.) The definition of
        “<C id="integral-domain">integral domain</C>” includes <M>{String.raw`1 \neq 0`}</M>, so the
        0-ring is not an integral domain. We accept the{' '}
        <C id="axiom-of-choice">Axiom of Choice</C>. In particular, any proper{' '}
        <C id="ideal">ideal</C> in a ring is contained in a{' '}
        <C id="maximal-ideal">maximal ideal</C>. (The Axiom of Choice also arises in the argument
        that the category of <M>{String.raw`A`}</M>-<C id="module">modules</C> has{' '}
        <C id="enough-injectives">enough injectives</C>, see Exercise{' '}
        <Ref to="/ch23#n23.2.G">23.2.G</Ref>.)
      </p>

      <Expand kind="widget" title="Why keep a ring with only one element?">
        <p>
          Two of the conventions in this paragraph look like nitpicking and are not. Allowing{' '}
          <M>{String.raw`0 = 1`}</M> keeps the one-element ring in the category; forbidding it inside
          the definition of integral domain throws that same ring back out. Both choices are made so
          that later statements have no exceptions.
        </p>
        <p>
          Slide down to <M>{String.raw`n = 1`}</M> below and watch the collapse happen. Every element
          becomes <M>{String.raw`0`}</M>, and since a ring map must preserve{' '}
          <M>{String.raw`1`}</M>, there is exactly one map from any ring whatsoever into it, and no
          map out of it except to itself — the definition of a final object. This will matter as soon
          as <M>{String.raw`\Spec`}</M> appears: the empty scheme is <M>{String.raw`\Spec`}</M> of
          the 0-ring, and a category without a final object is missing its empty set.
        </p>
        <ZeroRingWidget />
      </Expand>

      <p>
        The reader should be familiar with some basic notions in commutative ring theory, in
        particular the notion of ideals (including <C id="prime-ideal">prime</C> and maximal ideals)
        and <C id="localization">localization</C>. <C id="tensor-product">Tensor products</C> and{' '}
        <C id="exact-sequence">exact sequences</C> of <M>{String.raw`A`}</M>-modules will be
        important. We will use the notation <M>{String.raw`(A, \fm)`}</M> or{' '}
        <M>{String.raw`(A, \fm, k)`}</M> for <C id="local-ring">local rings</C> (rings with a unique
        maximal ideal) — <M>{String.raw`A`}</M> is the ring, <M>{String.raw`\fm`}</M> its maximal
        ideal, and <M>{String.raw`k = A/\fm`}</M> its <C id="residue-field">residue field</C>. We
        will use the structure theorem for finitely generated modules over a{' '}
        <C id="principal-ideal-domain">principal ideal domain</C> <M>{String.raw`A`}</M>: any such
        module can be written as the <C id="direct-sum">direct sum</C> of principal modules{' '}
        <M>{String.raw`A/(a)`}</M>. Some experience with field theory will be helpful from time to
        time.
      </p>

      <Expand kind="widget" title="Meet (A, m, k) before it turns up on every page">
        <p>
          This notation is used hundreds of times in the rest of the book, so it is worth an hour
          now. A local ring is a ring with exactly one maximal ideal, which is the same as saying:
          the non-units form an ideal. Everything else is invertible. The residue field{' '}
          <M>{String.raw`k = A/\fm`}</M> is what you get by declaring the non-units to be zero, and
          it is the closest thing the ring has to “the value at the point”.
        </p>
        <p>
          The smallest honest example is <M>{String.raw`\Z_{(p)}`}</M>: all fractions whose
          denominator avoids <M>{String.raw`p`}</M>. Feed it fractions below and see which ones are
          admitted, which of those are units, and what each one becomes in{' '}
          <M>{String.raw`k = \F_p`}</M>. Once this is automatic, every stalk of a structure sheaf
          later in the book will feel like the same object.
        </p>
        <LocalRingWidget />
      </Expand>

      <Expand kind="widget" title="The structure theorem as a picture">
        <p>
          The other piece of algebra assumed here — that a finitely generated module over a principal
          ideal domain is a direct sum of pieces <M>{String.raw`A/(a)`}</M> — has a completely
          concrete face. Take <M>{String.raw`A = \Z`}</M>, so modules are abelian groups, and watch
          two cyclic pieces recombine.
        </p>
        <PIDModuleWidget />
      </Expand>

      <p id="n0.3.1" className="scroll-mt-24" style={{ textIndent: 0 }}>
        <RunIn>0.3.1.</RunIn>
        <em>Caution about foundational issues.</em>{'  '}We will not concern ourselves with subtle
        foundational issues (set-theoretic issues, universes, etc.). It is true that some people
        should be careful about these issues. But is that really how you want to live your life? (If
        you are one of these rare people, a good start is <Cite k="KS2" at="§1.1" />.)
      </p>

      <p id="n0.3.2" className="scroll-mt-24" style={{ textIndent: 0 }}>
        <RunIn>0.3.2.</RunIn>
        <em>Further background.</em>{'  '}It may be helpful to have books on other subjects at hand
        that you can dip into for specific facts, rather than reading them in advance. In{' '}
        <C id="commutative-algebra">commutative algebra</C>, <Cite k="E" /> is good for this. Other
        popular choices are <Cite k="AtM" /> and <Cite k="Mat2" />. The book <Cite k="Al" /> takes a
        point of view useful to algebraic geometry. For homological algebra, <Cite k="Weib" /> is
        simultaneously detailed and readable.
      </p>
      <p>
        Background from other parts of mathematics (topology, geometry, complex analysis, number
        theory, ...) will of course be helpful for intuition and grounding. Some previous exposure to
        topology is certainly essential.
      </p>

      <p id="n0.3.3" className="scroll-mt-24" style={{ textIndent: 0 }}>
        <RunIn>0.3.3.</RunIn>
        <em>Nonmathematical conventions.</em>{'  '}“Unimportant” means “unimportant for the current
        exposition”, <em>not</em> necessarily unimportant in the larger scheme of things. Other words
        may be used idiosyncratically as well.
      </p>
      <p>
        There are optional starred sections of topics worth knowing on a second or third (but not
        first) reading. They are marked with a star: ⋆. Starred sections are not necessarily harder,
        merely unimportant. You should not read double-starred sections (⋆⋆) unless you really really
        want to, but you should be aware of their existence. (It may be strange to have parts of a
        book that should <em>not</em> be read!)
      </p>
      <p>Let’s now find out if you are taking my advice about double-starred sections.</p>

      <Expand kind="widget" title="What the stars actually filter out">
        <p>
          Note the exact claim: the stars are not a difficulty rating, they are a{' '}
          <em>dependency</em> rating. A ⋆ section is one nothing later needs; a ⋆⋆ section is one the
          author would rather you skipped entirely, usually because it is a long standard proof
          included only so that the book owes nothing to an outside source. Some ⋆⋆ material is
          easier than the unstarred material around it.
        </p>
        <p>
          Here is a genuine sample of the book’s section list, with the two switches you are being
          offered.
        </p>
        <StarredSectionsWidget />
      </Expand>
    </Section>
  )
}
