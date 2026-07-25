import { Section, M, C, Expand, Fig, RunIn, Cite } from '@/ui'
import { ChapterMapWidget, NodalDegenerationWidget } from './widgets'

export default function S24_1() {
  return (
    <Section num="24.1" title="Introduction">
      <p>
        We come next to the important concept of <C id="flatness">flatness</C> (first introduced in
        §16.3.8). We could have discussed flatness at length as soon as we had discussed{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C> and{' '}
        <C id="morphism-of-schemes">morphisms</C>. But it is an unexpected idea, and the algebra and
        geometry are not obviously connected, so we have left it for relatively late. “Exact” seems
        more descriptive terminology than “flat” (so we would have “exact modules” and “exact
        morphisms”), but this has not caught on.
      </p>

      <p>
        Serre has stated that he introduced flatness purely for reasons of algebra in his landmark
        “GAGA” paper <Cite k="Se3" />, and that it was Grothendieck who recognized its geometric
        significance.
      </p>

      <p>
        A <C id="flat-morphism">flat morphism</C> <M>{String.raw`\pi \colon X \to Y`}</M> is the
        right notion of a “nice”, or “nicely varying” family over <M>{String.raw`Y`}</M>. For
        example, if <M>{String.raw`\pi`}</M> is a{' '}
        <C id="projective-morphism">projective</C> flat family over a{' '}
        <C id="connected">connected</C> <C id="noetherian-scheme">Noetherian</C> base (translation:{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is a projective flat morphism, with{' '}
        <M>{String.raw`Y`}</M> connected and Noetherian), we will see that various numerical
        invariants of <C id="fiber-of-a-morphism">fibers</C> are constant, including the{' '}
        <C id="dimension">dimension</C> (§24.5.5), and numbers interpretable in terms of an{' '}
        <C id="euler-characteristic">Euler characteristic</C> (see §24.7):
      </p>

      <ol className="ml-6 list-none space-y-1">
        <li>(a) the <C id="hilbert-polynomial">Hilbert polynomial</C> (Corollary 24.7.2),</li>
        <li>(b) the <C id="degree-of-a-variety">degree</C> (in <C id="projective-space">projective space</C>) (Exercise 24.7.B(a)),</li>
        <li>
          (b’) (as a special case of (b)) if <M>{String.raw`\pi`}</M> is{' '}
          <C id="finite-morphism">finite</C>, the degree of <M>{String.raw`\pi`}</M> (recovering and
          extending the fact that the degree of a projective map between{' '}
          <C id="regular-scheme">regular</C> <C id="curve">curves</C> is constant, §17.4.4, see
          Exercise 24.4.G and §24.4.12),
        </li>
        <li>(c) the <C id="arithmetic-genus">arithmetic genus</C> (Exercise 24.7.B(b)),</li>
        <li>
          (d) the degree of a <C id="line-bundle">line bundle</C> if the fiber is a curve (Corollary
          24.7.3), and
        </li>
        <li>(e) intersections of <C id="divisor">divisors</C> and line bundles (Exercise 24.7.D).</li>
      </ol>

      <p>
        One might think that the right hypothesis might be <C id="smoothness">smoothness</C>, or more
        generally some sort of equisingularity, but we only need something weaker. And this is a good
        thing: branched covers are not <C id="fibration">fibrations</C> in any traditional sense, yet
        they still behave well — the double cover{' '}
        <M>{String.raw`\A^1 \to \A^1`}</M> given by <M>{String.raw`y \mapsto x^2`}</M> has constant
        degree <M>{String.raw`2`}</M> (§9.3.3, revisited in §17.4.9). Another key example is that of
        a family of smooth curves degenerating to a <C id="node">nodal curve</C> (Figure 24.1) — the
        topology of the (underlying analytic) curve changes, but the arithmetic genus remains
        constant. One can prove things about regular curves by first proving them about a nodal
        degeneration, and then showing that the result behaves well in flat families. Degeneration
        techniques such as this are ubiquitous in algebraic geometry.
      </p>

      <Fig id="24.1" />

      <Expand kind="widget" title="Turn the crank: watch the smooth curves acquire a node">
        <p>
          The figure is a family over <M>{String.raw`\A^1_k = \Spec k[t]`}</M>, and the whole point
          is what does <em>not</em> change as you move the base point. Slide{' '}
          <M>{String.raw`t`}</M> through <M>{String.raw`0`}</M> and watch the oval collide with the
          branch.
        </p>
        <NodalDegenerationWidget />
      </Expand>

      <p>
        Given the cohomological nature of the constancy of Euler characteristic result, you should not
        be surprised that the hypothesis needed (flatness) is cohomological in nature — it can be
        characterized by vanishing of <C id="tor">Tor</C> (Exercise 23.1.D), which we use to great
        effect in §24.3.
      </p>

      <p>
        But flatness is important for other reasons too. As a start: as this is the right notion of a
        “nice family”, it allows us to correctly define the notion of{' '}
        <C id="moduli-space">moduli space</C>. For example, the{' '}
        <C id="hilbert-scheme">Hilbert scheme</C> of <M>{String.raw`\P^n`}</M> “parametrizes{' '}
        <C id="closed-subscheme">closed subschemes</C> of <M>{String.raw`\P^n`}</M>”. Maps from a{' '}
        <C id="scheme">scheme</C> <M>{String.raw`B`}</M> to the Hilbert scheme correspond to
        (<C id="finite-presentation">finitely presented</C>) closed subschemes of{' '}
        <M>{String.raw`\P^n_B`}</M> flat over <M>{String.raw`B`}</M>. By{' '}
        <C id="universal-property">universal property</C> nonsense, this defines the Hilbert scheme up
        to unique isomorphism (although we of course must show that it exists, which takes some effort
        — see Theorem 28.3.1 for more). The moduli space of smooth projective curves is defined by the
        universal property that maps to the moduli space correspond to projective flat (finitely
        presented) families whose <C id="geometric-fiber">geometric fibers</C> are smooth curves.
        (Sadly, this moduli space does not exist...) On a related note, flatness is central in{' '}
        <C id="deformation-theory">deformation theory</C>: it is key to understanding how schemes (and
        other geometric objects, such as <C id="vector-bundle">vector bundles</C>) can deform (cf.
        §21.5.12). Finally, the notion of <C id="galois-descent">Galois descent</C> generalizes to
        (faithfully) “<C id="flat-descent">flat descent</C>”, which allows us to “glue” in more exotic{' '}
        <C id="grothendieck-topology">Grothendieck topologies</C> in the same way we do in the{' '}
        <C id="zariski-topology">Zariski topology</C> (or more classical topologies); but this is
        beyond the scope of our current discussion.
      </p>

      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 italic text-stone-700">
        <p>
          Happy families are all alike; every unhappy family is unhappy in its own way. (See, for
          example, Figure 24.2, and Exercises 24.2.G(d), 24.2.K, and 24.4.H.)
        </p>
        <p className="text-[13.5px] text-stone-600">
          — L. Tolstoy, <em>Anna Karenina</em>, <Cite k="To" at="l. 1" />
        </p>
      </blockquote>

      <p id="n24.1.1" className="scroll-mt-24">
        <RunIn>24.1.1. Structure of the chapter.</RunIn>
      </p>

      <p>
        Flatness has many aspects of different flavors, and it is easy to lose sight of the forest for
        the trees. Because the algebra of flatness seems so unrelated to the geometry, it can be
        nonintuitive. We will necessarily begin with algebraic foundations, but you should focus on
        the following points: methods of showing things are flat (both general criteria and explicit
        examples), and classification of flat modules over particular kinds of rings. You should try
        every exercise dealing with explicit examples such as these.
      </p>

      <p>Here is an outline of the chapter, to help focus your attention.</p>

      <ul className="ml-6 list-disc space-y-1">
        <li>In §24.2, we discuss some of the easier facts, which are algebraic in nature.</li>
        <li>
          §24.3, §24.4, and §24.6 give ideal-theoretic criteria for flatness. §24.3 and §24.4 should
          be read together. The first uses Tor to understand flatness, and the second uses these
          insights to develop ideal-theoretic criteria for flatness. §24.6, on local criteria for
          flatness, is harder.
        </li>
        <li>
          §24.5 is relatively free-standing, and could be read immediately after §24.2. It deals with
          topological aspects of flatness, such as the fact that flat morphisms are open in good
          situations.
        </li>
        <li>
          In §24.7, we explain fact that “the Euler characteristic of quasicoherent sheaves is
          constant in flat families” (with appropriate hypotheses), and its many happy consequences.
          This section is surprisingly easy given its utility.
        </li>
      </ul>

      <Expand kind="widget" title="A map of the chapter">
        <p>
          Vakil tells you the dependency graph outright; it is worth having it in front of you before
          you start, because the algebra of §24.3–§24.4 and the topology of §24.5 really are separate
          strands.
        </p>
        <ChapterMapWidget />
      </Expand>

      <p>
        You should focus on what flatness implies and how to “picture” it, but also on explicit
        criteria for flatness in different situations, such as for{' '}
        <C id="integral-domain">integral domains</C> (Observation 24.2.2),{' '}
        <C id="principal-ideal-domain">principal ideal domains</C> (Exercise 24.4.B),{' '}
        <C id="discrete-valuation-ring">discrete valuation rings</C> (Exercise 24.4.C), the{' '}
        <C id="dual-numbers">dual numbers</C> (Exercise 24.4.D), and{' '}
        <C id="local-ring">local rings</C> (Theorem 24.4.5).
      </p>
    </Section>
  )
}
