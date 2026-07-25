import { C, Cite, Expand, Fig, M, Ref, Section } from '@/ui'
import { AffineVarietyWidget, ChapterGraphWidget, ThreeGeneralizationsWidget } from './widgets'

/** §0.1 “For the reader” (printed pages 12–16). */
export default function ForTheReader() {
  return (
    <Section num="0.1" title="For the reader">
      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 text-[15px] italic leading-relaxed text-stone-700">
        <p style={{ textIndent: 0 }}>
          This is your last chance. After this, there is no turning back. You take the blue pill, the
          story ends, you wake up in your bed and believe whatever you want to believe. You take the
          red pill, you stay in Wonderland and I show you how deep the rabbit-hole goes.
        </p>
        <p className="mt-1" style={{ textIndent: 0 }}>
          — Morpheus
        </p>
      </blockquote>

      <p>
        The contents of this book are intended to be a collection of communal wisdom, necessarily
        distilled through an imperfect filter. I wish to say a few words on how you might use it,
        although it is not clear to me if you should or will follow this advice.
      </p>
      <p>
        Before discussing details, I want to say clearly at the outset: the wonderful machine of
        modern algebraic geometry was created to understand basic and naive questions about geometry
        (broadly construed). The purpose of this book is to give you a thorough foundation in these
        powerful ideas. <em>Do not be seduced by the lotus-eaters into infatuation with untethered
        abstraction.</em> Hold tight to your geometric motivation as you learn the formal structures
        which have proved to be so effective in studying fundamental questions. When introduced to a
        new idea, always ask why you should care. Do not expect an answer right away, but demand an
        answer eventually. Try at least to apply any new abstraction to some concrete example you can
        understand well.
      </p>
      <p>
        Understanding algebraic geometry is often thought to be hard because it consists of large
        complicated pieces of machinery. In fact the opposite is true; to switch metaphors, rather
        than being narrow and deep, algebraic geometry is shallow but extremely broad. It is built
        out of a large number of very small parts, in keeping with Grothendieck’s vision of
        mathematics. It is a challenge to hold the entire organic structure, with its messy
        interconnections, in your head.
      </p>
      <p>
        A reasonable place to start is with the idea of “<C id="affine-variety">affine complex
        varieties</C>”: subsets of <M>{String.raw`\C^n`}</M> cut out by some polynomial equations.
        Your geometric intuition can immediately come into play — you may already have some ideas or
        questions about <C id="dimension">dimension</C>, or <C id="smoothness">smoothness</C>, or
        solutions over <C id="field">subfields</C> such as <M>{String.raw`\R`}</M> or{' '}
        <M>{String.raw`\Q`}</M>. Wiser heads would counsel spending time understanding complex
        varieties in some detail before learning about schemes. Instead, I encourage you to learn
        about schemes immediately, learning about affine complex varieties as the central (but not
        exclusive) example. This is not ideal, but can save time, and is surprisingly workable. An
        alternative is to learn about varieties elsewhere, and then come back later.
      </p>

      <Expand kind="widget" title="A first affine variety, with all the naive questions attached">
        <p>
          Take Vakil at his word and start concretely. One polynomial in two variables,{' '}
          <M>{String.raw`y^2 - x^3 - ax - b`}</M>, and the set of points of{' '}
          <M>{String.raw`\C^2`}</M> where it vanishes. That set is an affine complex variety, and
          essentially every question the rest of the book answers can already be asked about it.
        </p>
        <p>
          What is its dimension? (One: fix <M>{String.raw`x`}</M> and there are finitely many{' '}
          <M>{String.raw`y`}</M>.) Is it smooth? That depends on the coefficients, and there is a
          single polynomial in <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M> that decides — slide
          to make it vanish and a corner or a crossing appears out of nowhere. What are its real
          points, its rational points, its integer points? Three visibly different questions about
          one equation, and only the first of them is drawable.
        </p>
        <AffineVarietyWidget />
      </Expand>

      <p>
        The intuition for schemes can be built on the intuition for affine complex varieties. Allen
        Knutson and Terry Tao have pointed out that this involves three different simultaneous
        generalizations, which can be interpreted as three large themes in mathematics. (i) We allow{' '}
        <C id="nilpotent">nilpotents</C> in the <C id="ring">ring</C> of functions, which is
        basically analysis (looking at near-solutions of equations instead of exact solutions). (ii)
        We glue these <C id="affine-scheme">affine schemes</C> together, which is what we do in
        differential geometry (looking at <C id="manifold">manifolds</C> instead of coordinate
        patches). (iii) Instead of working over <M>{String.raw`\C`}</M> (or another{' '}
        <C id="algebraically-closed-field">algebraically closed field</C>), we work more generally
        over a ring that isn’t an algebraically closed field, or even a field at all, which is
        basically number theory (solving equations over <C id="number-field">number fields</C>,{' '}
        <C id="ring-of-integers">rings of integers</C>, etc.).
      </p>

      <Expand kind="widget" title="Turn the three knobs one at a time">
        <p>
          This is the single most useful sentence in the Preface, and it is worth operating rather
          than reading. Each generalization is a move you have probably already seen somewhere else.
          Allowing nilpotents means a nonzero function can vanish at every point — the algebra
          remembers a double root that the point set has forgotten. Gluing is the manifold
          construction, verbatim. Changing the base ring is what a number theorist does when
          “solution” stops meaning “complex solution”.
        </p>
        <p>
          Each is a modest step. Their conjunction is the notion of a scheme, and the striking thing
          is that taking all three at once costs almost nothing more than taking any one of them.
          That is why the book does not do varieties first and separately.
        </p>
        <ThreeGeneralizationsWidget />
      </Expand>

      <p>
        Because our goal is to be comprehensive, and to understand everything one should know after a
        first course, it will necessarily take longer to get to interesting sample applications. You
        may be misled into thinking that one has to work this hard to get to these applications — it
        is not true! You should deliberately keep an eye out for examples you would have cared about
        before. This will take some time and patience.
      </p>
      <p>
        As you learn algebraic geometry, you should pay attention to crucial stepping stones. Of
        course, the steps get bigger the farther you go.
      </p>

      <p>
        <em>Chapter 1.</em>{'  '}
        <C id="category">Category theory</C> is only language, but it is language with an embedded
        logic. Category theory is much easier once you realize that it is designed to formalize and
        abstract things you already know. The initial chapter on category theory prepares you to
        think cleanly. For example, when someone names something a “<C id="cokernel">cokernel</C>” or
        a “<C id="product">product</C>”, you should want to know why it deserves that name, and what
        the name really should mean. The conceptual advantages of thinking this way will gradually
        become apparent over time. <C id="yoneda-lemma">Yoneda’s Lemma</C> — and more generally, the
        idea of understanding an object through the maps to it — will play an important role.
      </p>

      <p>
        <em>Chapter 2.</em>{'  '}The theory of <C id="sheaf">sheaves</C> again abstracts something
        you already understand well (see the motivating example of{' '}
        <Ref to="/ch02#s2.1">§2.1</Ref>), and what is difficult is understanding how one best
        packages and works with the information of a sheaf (<C id="stalk">stalks</C>,{' '}
        <C id="sheafification">sheafification</C>,{' '}
        <C id="sheaf-on-a-base">sheaves on a base</C>, etc.).
      </p>

      <p>
        <em>
          Chapters 1 and 2 are a risky gamble, and they attempt a delicate balance.
        </em>{'  '}
        Attempts to explain algebraic geometry often leave such background to the reader, refer to
        other sources the reader won’t read, or punt it to a telegraphic appendix. Instead, this book
        attempts to explain everything necessary, but as little as possible, and tries to get across
        how you should think about (and work with) these fundamental ideas, and why they are more
        grounded than you might fear.
      </p>

      <p>
        <em>Chapters 3–5.</em>{'  '}Armed with this background, you will be able to think cleanly
        about various sorts of “spaces” studied in different parts of geometry (including
        differentiable real manifolds, <C id="topological-space">topological spaces</C>, and{' '}
        <C id="complex-manifold">complex manifolds</C>), as{' '}
        <C id="ringed-space">ringed spaces</C> that locally are of a certain form. A scheme is just
        another kind of “geometric space”, and we are then ready to transport lots of intuition from
        “classical geometry” to this new setting. (This also will set you up to later think about
        other geometric kinds of spaces in algebraic geometry, such as{' '}
        <C id="complex-analytic-space">complex analytic spaces</C>,{' '}
        <C id="algebraic-space">algebraic spaces</C>, <C id="orbifold">orbifolds</C>,{' '}
        <C id="stack">stacks</C>, <C id="rigid-analytic-space">rigid analytic spaces</C>, and{' '}
        <C id="formal-scheme">formal schemes</C>.) The ways in which schemes differ from your
        geometric intuition can be internalized, and your intuition can be expanded to accomodate
        them. There are many properties you will realize you will want, as well as other properties
        that will later prove important. These all deserve names. Take your time becoming familiar
        with them.
      </p>

      <p>
        <em>Chapters 6–10.</em>{'  '}Thinking categorically will lead you to ask about{' '}
        <C id="morphism-of-schemes">morphisms of schemes</C> (and other spaces in geometry). One of
        Grothendieck’s fundamental lessons is that the morphisms are central. Important geometric
        properties should really be understood as properties of morphisms. There are many classes of
        morphisms with special names, and in each case you should think through why that class
        deserves a name.
      </p>

      <p>
        <em>Chapters 11–12.</em>{'  '}You will then be in a good position to think about fundamental
        geometric properties of schemes: dimension and smoothness. You may be surprised that these
        are subtle ideas, but you should keep in mind that they are subtle everywhere in mathematics.
      </p>

      <p>
        <em>Chapters 13–21.</em>{'  '}
        <C id="vector-bundle">Vector bundles</C> are ubiquitous tools in geometry, and algebraic
        geometry is no exception. They lead us to the more general notion of{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C>, much as free{' '}
        <C id="module">modules</C> over a ring lead us to modules more generally. We study their
        properties next, including <C id="cohomology">cohomology</C>. Chapter{' '}
        <Ref to="/ch19">19</Ref>, applying these ideas to study <C id="curve">curves</C>, may help
        make clear how useful they are.
      </p>

      <p>
        <em>Chapters 23–30.</em>{'  '}With this in hand, you are ready to learn more advanced tools
        widely used in the subject. Many examples of what you can do are given, and the classical
        story of the 27 lines on a smooth <C id="cubic-surface">cubic surface</C> (Chapter{' '}
        <Ref to="/ch27">27</Ref>) is a good opportunity to see many ideas come together.
      </p>

      <p>
        The rough logical dependencies among the chapters are shown in Figure{' '}
        <Ref to="/preface#fig0.1">0.1</Ref>. (Caution: this should be taken with a grain of salt. For
        example, you can avoid using much of Chapter 19 on curves in later chapters, but it is a
        crucial source of examples, and a great way to consolidate your understanding. And Chapter 29
        on completions uses Chapters 19, 20 and 22 only in the discussion of Castelnuovo’s Criterion{' '}
        <Ref to="/ch29#n29.7.1">29.7.1</Ref>.)
      </p>
      <p>
        In general, I like having as few hypotheses as possible. Certainly a hypothesis that isn’t
        necessary to the proof is a red herring. But if a reasonable hypothesis can make the proof
        cleaner and more memorable, I am willing to include it.
      </p>
      <p>
        In particular, <C id="noetherian-ring">Noetherian</C> hypotheses are handy when necessary,
        but are otherwise misleading. Even Noetherian-minded readers (normal human beings) are better
        off having the right hypotheses, as they will make clearer why things are true.
      </p>
      <p>
        We often state results particular to <C id="variety">varieties</C>, especially when there are
        techniques unique to this situation that one should know. But restricting to algebraically
        closed fields is useful surprisingly rarely. Geometers needn’t be afraid of arithmetic
        examples or of algebraic examples; a central insight of algebraic geometry is that the same
        formalism applies without change.
      </p>

      <Fig id="0.1" />

      <Expand kind="widget" title="The dependency graph, one block at a time">
        <p>
          The figure is a directed graph, and the only two questions you ever want to ask it are “what
          must I have read before this?” and “what does this let me do?”. Both are one click away
          below. Select a block and its ancestors light up in amber, its descendants in teal.
        </p>
        <p>
          Two features are worth noticing. First, the graph is wide and shallow — it is the picture
          of the claim, a few paragraphs above, that algebraic geometry is “shallow but extremely
          broad”. Second, the dashed arrows are the ones the parenthetical Caution is about; turn
          them off and see how much freer the late chapters become.
        </p>
        <ChapterGraphWidget />
      </Expand>

      <p>
        Pathological examples are useful to know. On mountain highways, there are tall sticks on the
        sides of the road designed for bad weather. In winter, you cannot see the road clearly, and
        the sticks serve as warning signs: if you cross this line, you will die! Pathologies and
        (counter)examples serve a similar goal. They also serve as a reality check, when confronting a
        new statement, theorem, or conjecture, whose veracity you may doubt.
      </p>
      <p>
        When working through a book in algebraic geometry, it is particularly helpful to have other
        algebraic geometry books at hand, to see different approaches and to have alternate
        expositions when things become difficult. This book may serve as a good secondary book. If it
        is your primary source, then two other excellent books with what I consider a similar
        philosophy are <Cite k="Liu" /> and <Cite k="GW" />. De Jong’s encyclopedic online reference{' '}
        <Cite k="Stacks" /> is peerless. There are many other outstanding sources out there, perhaps
        one for each approach to the subject; you should browse around and find one you find
        sympathetic.
      </p>
      <p>
        If you are looking for a correct or complete history of the subject, you have come to the
        wrong place. This book is not intended to be a complete guide to the literature, and many
        important sources are ignored or left out, due to my own ignorance and laziness.
      </p>
      <p>
        Finally, if you attempt to read this without working through a significant number of
        exercises (see <Ref to="/preface#n0.0.1">§0.0.1</Ref>), I will come to your house and pummel
        you with <Cite k="Gr-EGA" /> until you beg for mercy. It is important to not just have a
        vague sense of what is true, but to be able to actually get your hands dirty. To quote Mark
        Kisin: “You can wave your hands all you want, but it still won’t make you fly.” Note: The
        hints may help you, but sometimes they may not.
      </p>
    </Section>
  )
}
