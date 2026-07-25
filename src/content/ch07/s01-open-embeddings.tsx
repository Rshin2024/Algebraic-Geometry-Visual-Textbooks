import { M, MD, Section, Exercise, C, Expand, RunIn } from '@/ui'
import { OpenEmbeddingBaseChange, NotLocalOnSource } from './widgets'

export default function S71() {
  return (
    <Section num="7.1" title="An example of a reasonable class of morphisms: Open embeddings">
      <p>
        <RunIn>7.1.1. What to expect of any “reasonable” type of morphism.</RunIn> You will notice
        that essentially all classes of morphisms have three properties.
      </p>
      <ol className="ml-6 list-none space-y-2">
        <li>
          (i) They are <strong>local on the target</strong>. In other words, (a) if{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is in the class, then for any{' '}
          <C id="open-set">open subset</C> <M>{String.raw`V`}</M> of <M>{String.raw`Y`}</M>, the
          restricted morphism <M>{String.raw`\pi^{-1}(V) \to V`}</M> is in the class; and (b) for a
          morphism <M>{String.raw`\pi\colon X \to Y`}</M>, if there is an{' '}
          <C id="open-cover">open cover</C> <M>{String.raw`\{V_i\}`}</M> of <M>{String.raw`Y`}</M>{' '}
          for which each restricted morphism <M>{String.raw`\pi^{-1}(V_i) \to V_i`}</M> is in the
          class, then <M>{String.raw`\pi`}</M> is in the class. In particular, as schemes are built
          out of <C id="affine-scheme">affine schemes</C>, it should be possible to check on an
          affine cover, as described in §7.0.1.
        </li>
        <li>
          (ii) They are closed under composition: if <M>{String.raw`\pi\colon X \to Y`}</M> and{' '}
          <M>{String.raw`\rho\colon Y \to Z`}</M> are both in this class, then so is{' '}
          <M>{String.raw`\rho \circ \pi`}</M>.
        </li>
        <li>
          (iii) They are closed under “<C id="base-change">base change</C>” or “pullback” or
          “fibered product”. We will discuss fibered products of schemes in Chapter 9.1.
        </li>
      </ol>

      <p>
        When anyone tells you a new class of morphism, you should immediately ask yourself (or them)
        whether these three properties hold. And it is essentially true that a class of morphism is
        “reasonable” if and only if it satisfies these three properties. Here is a first example.
      </p>

      <p>
        An <strong><C id="open-embedding">open embedding</C></strong> (or{' '}
        <strong>open immersion</strong>) of schemes is defined to be an open embedding as{' '}
        <C id="ringed-space">ringed spaces</C> (§6.2.1). In other words, a morphism{' '}
        <M>{String.raw`\pi\colon (X, \sO_X) \to (Y, \sO_Y)`}</M> of schemes is an open embedding if{' '}
        <M>{String.raw`\pi`}</M> factors as
      </p>
      <MD>{String.raw`(X, \sO_X) \; \xrightarrow[\ \sim\ ]{\ \rho\ } \; (U, \sO_Y|_U) \; \overset{\tau}{\lhook\joinrel\longrightarrow} \; (Y, \sO_Y)`}</MD>
      <p>
        where <M>{String.raw`\rho`}</M> is an <C id="isomorphism">isomorphism</C>, and{' '}
        <M>{String.raw`\tau\colon U \into Y`}</M> is an inclusion of an open set. It is immediate
        that isomorphisms are open embeddings. The symbol <M>{String.raw`\into`}</M> is often used
        to indicate that a morphism is an open embedding (or more generally, a locally closed
        embedding, see §8.1.2).
      </p>

      <p>
        If <M>{String.raw`X`}</M> is actually a subset of <M>{String.raw`Y`}</M> (and{' '}
        <M>{String.raw`\pi`}</M> is the inclusion, i.e., <M>{String.raw`\rho`}</M> is the identity),
        then we say <M>{String.raw`(X, \sO_X)`}</M> is an{' '}
        <em><C id="open-subscheme">open subscheme</C></em> of <M>{String.raw`(Y, \sO_Y)`}</M>. This
        is a bit confusing, and not too important: at the level of sets, open subschemes are
        subsets, while open embeddings are bijections onto subsets.
      </p>

      <p>
        “Open subschemes” are scheme-theoretic analogs of open subsets. “
        <C id="closed-subscheme">Closed subschemes</C>” are scheme-theoretic analogs of closed
        subsets, but they have a surprisingly different flavor, as we will see in §8.1.
      </p>

      <Exercise num="7.1.A" title="properties (i) and (ii)">
        <p>Verify that the class of open embeddings satisfies properties (i) and (ii) of §7.1.1.</p>
      </Exercise>

      <Exercise num="7.1.B" title="important but easy — property (iii)">
        <p>
          Verify that the class of open embeddings satisfies property (iii) of §7.1.1. More
          specifically: suppose <M>{String.raw`i\colon U \to Z`}</M> is an open embedding, and{' '}
          <M>{String.raw`\rho\colon Y \to Z`}</M> is any morphism. Show that{' '}
          <M>{String.raw`U \times_Z Y`}</M> exists and <M>{String.raw`U \times_Z Y \to Y`}</M> is an
          open embedding. (Hint: I’ll even tell you what <M>{String.raw`U \times_Z Y`}</M> is:{' '}
          <M>{String.raw`(\rho^{-1}(U), \sO_Y|_{\rho^{-1}(U)})`}</M>.) In particular, if{' '}
          <M>{String.raw`U \into Z`}</M> and <M>{String.raw`V \into Z`}</M> are open embeddings,{' '}
          <M>{String.raw`U \times_Z V \cong U \cap V`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch a base change of an open embedding">
        <p>
          Property (iii) is the one that looks most like magic and is in fact the most concrete: the
          fibered product of an open embedding along any morphism is just a preimage. Choose a
          morphism <M>{String.raw`\rho`}</M> and a point to delete downstairs, and see which points
          get deleted upstairs.
        </p>
        <OpenEmbeddingBaseChange />
      </Expand>

      <Exercise num="7.1.C" title="easy">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is an open embedding. Show that if{' '}
          <M>{String.raw`Y`}</M> is <C id="locally-noetherian">locally Noetherian</C>, then{' '}
          <M>{String.raw`X`}</M> is too. Show that if <M>{String.raw`Y`}</M> is{' '}
          <C id="noetherian-scheme">Noetherian</C>, then <M>{String.raw`X`}</M> is too. However,
          show that if <M>{String.raw`Y`}</M> is quasicompact, <M>{String.raw`X`}</M> need not be.
          (Hint: let <M>{String.raw`Y`}</M> be affine but not Noetherian, see Exercise 3.6.G(b).)
        </p>
      </Exercise>

      <p>
        <RunIn>7.1.2.</RunIn>
        <em>Definition.</em> In analogy with “local on the target” (§7.1.1), we define what it means
        for a property P of morphisms to be <strong>local on the source</strong>: to check if a
        morphism <M>{String.raw`\pi\colon X \to Y`}</M> has P, it suffices to check on any open
        cover <M>{String.raw`\{U_i\}`}</M> of <M>{String.raw`X`}</M>. We then define{' '}
        <strong>affine-local on the source</strong> (and{' '}
        <strong>affine-local on the target</strong>) in the obvious way: it suffices to check on any
        affine cover of the source (resp. target). The use of “affine-local” rather than “local” is
        to emphasize that the criterion on affine schemes is simple to describe. (Clearly the Affine
        Communication Lemma 5.3.2 will be very handy.)
      </p>

      <Exercise num="7.1.D" title="practice with the concept">
        <p>Show that the notion of “open embedding” is not local on the source.</p>
      </Exercise>

      <Expand kind="widget" title="Why the source is different from the target">
        <p>
          Being an open embedding is a statement about the map as a whole — it must be injective —
          and injectivity is exactly the sort of thing that cannot be seen one piece of the source
          at a time. Here is the smallest counterexample, assembled and taken apart.
        </p>
        <NotLocalOnSource />
      </Expand>
    </Section>
  )
}
