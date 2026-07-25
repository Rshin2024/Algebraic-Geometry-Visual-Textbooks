import { Section, M, MD, C, Expand, Definition, Exercise, RunIn, Ref } from '@/ui'
import { ParabolaPullbackWidget, NotLocallyRingedWidget } from './widgets'

export default function S62() {
  return (
    <Section num="6.2" title="Morphisms of ringed spaces">
      <Definition num="6.2.1">
        <p>
          A <strong>morphism of ringed spaces</strong> <M>{String.raw`\pi\colon X \to Y`}</M> is a
          continuous map of topological spaces (which we unfortunately also call{' '}
          <M>{String.raw`\pi`}</M>) along with a map{' '}
          <M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M>, which we think of as a “pullback map”. By{' '}
          <C id="adjoint-functor">adjointness</C> (<Ref to="/ch02#s2.7">§2.7.1</Ref>), this is the
          same as a map{' '}
          <C id="inverse-image-sheaf"><M>{String.raw`\pi^{-1}\sO_Y \to \sO_X`}</M></C>. (It can be
          convenient to package this information as in the diagram (
          <Ref to="/ch02#s2.7">2.7.2.1</Ref>).) There is an obvious notion of composition of
          morphisms, so ringed spaces form a category. Hence we have notion of automorphisms and
          isomorphisms. You can easily verify that an isomorphism of ringed spaces means the same
          thing as it did before (<Ref to="/ch04#n4.3.1">Definition 4.3.1</Ref>).
        </p>
      </Definition>

      <p>
        If <M>{String.raw`U \subset Y`}</M> is an open subset, then there is a natural morphism of
        ringed spaces{' '}
        <M>{String.raw`(U, \sO_Y|_U) \to (Y, \sO_Y)`}</M> (which implicitly appeared earlier in{' '}
        <Ref to="/ch02#n2.7.G">Exercise 2.7.G</Ref>). More precisely, if{' '}
        <M>{String.raw`U \to Y`}</M> is an isomorphism of <M>{String.raw`U`}</M> with an open subset{' '}
        <M>{String.raw`V`}</M> of <M>{String.raw`Y`}</M>, and we are given an isomorphism{' '}
        <M>{String.raw`(U, \sO_U) \cong (V, \sO_Y|_V)`}</M> (via the isomorphism{' '}
        <M>{String.raw`U \cong V`}</M>), then the resulting map of ringed spaces is called an{' '}
        <strong><C id="open-embedding">open embedding</C></strong> (or{' '}
        <strong>open immersion</strong>) of ringed spaces, and the morphism{' '}
        <M>{String.raw`U \to Y`}</M> is often written <M>{String.raw`U \hookrightarrow Y`}</M>.
      </p>

      <Exercise num="6.2.A" title="morphisms of ringed spaces glue">
        <p>
          Suppose <M>{String.raw`(X, \sO_X)`}</M> and <M>{String.raw`(Y, \sO_Y)`}</M> are ringed
          spaces, <M>{String.raw`X = \cup_i U_i`}</M> is an open cover of{' '}
          <M>{String.raw`X`}</M>, and we have morphisms of ringed spaces{' '}
          <M>{String.raw`\pi_i \colon U_i \to Y`}</M> that “agree on the overlaps”, i.e.,{' '}
          <M>{String.raw`\pi_i|_{U_i \cap U_j} = \pi_j|_{U_i \cap U_j}`}</M>. Show that there is a
          unique morphism of ringed spaces <M>{String.raw`\pi\colon X \to Y`}</M> such that{' '}
          <M>{String.raw`\pi|_{U_i} = \pi_i`}</M>. (
          <Ref to="/ch02#n2.2.F">Exercise 2.2.F</Ref> essentially showed this for topological
          spaces.)
        </p>
      </Exercise>

      <Exercise num="6.2.B" title="easy important: O-modules push forward">
        <p>
          Given a morphism of ringed spaces <M>{String.raw`\pi\colon X \to Y`}</M>, show that sheaf
          pushforward induces a <C id="functor">functor</C>{' '}
          <C id="o-module"><M>{String.raw`\mathit{Mod}_{\sO_X} \to \mathit{Mod}_{\sO_Y}`}</M></C>.
        </p>
      </Exercise>

      <Exercise num="6.2.C" title="easy important">
        <p>
          Given a morphism of ringed spaces <M>{String.raw`\pi\colon X \to Y`}</M> with{' '}
          <M>{String.raw`\pi(p) = q`}</M>, show that there is a map of{' '}
          <C id="stalk">stalks</C> <M>{String.raw`(\sO_Y)_q \to (\sO_X)_p`}</M>.
        </p>
      </Exercise>

      <Exercise num="6.2.D" title="key">
        <p>
          Suppose <M>{String.raw`\pi^\sharp\colon B \to A`}</M> is a morphism of rings. Define a
          morphism of ringed spaces <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M> as follows.
          The map of topological spaces was given in{' '}
          <Ref to="/ch03#n3.4.H">Exercise 3.4.H</Ref>. To describe a morphism of sheaves{' '}
          <M>{String.raw`\sO_{\Spec B} \to \pi_*\sO_{\Spec A}`}</M> on{' '}
          <M>{String.raw`\Spec B`}</M>, it suffices to describe a morphism of sheaves on the{' '}
          <C id="distinguished-open-set">distinguished base</C> of{' '}
          <M>{String.raw`\Spec B`}</M>. On <M>{String.raw`D(g) \subset \Spec B`}</M>, we define
        </p>
        <MD>{String.raw`\sO_{\Spec B}(D(g)) \to \sO_{\Spec A}(\pi^{-1}D(g)) = \sO_{\Spec A}(D(\pi^\sharp g))`}</MD>
        <p>
          by <C id="localization"><M>{String.raw`B_g \to A_{\pi^\sharp g}`}</M></C>. Verify that
          this makes sense (e.g., is independent of <M>{String.raw`g`}</M>), and that this describes
          a morphism of sheaves on the distinguished base. (This is the third in a series of
          exercises. We saw that a morphism of rings induces a map of sets in{' '}
          <Ref to="/ch03#s3.2">§3.2.9</Ref>, a map of topological spaces in{' '}
          <Ref to="/ch03#n3.4.H">Exercise 3.4.H</Ref>, and now a map of ringed spaces here.)
        </p>
      </Exercise>

      <p>
        The map of ringed spaces of Key Exercise 6.2.D is really not complicated. Here is an
        example. Consider the ring map <M>{String.raw`\C[y] \to \C[x]`}</M> given by{' '}
        <M>{String.raw`y \mapsto x^2`}</M> (see <Ref to="/ch03#fig3.6">Figure 3.6</Ref>). We are
        mapping the affine line with coordinate <M>{String.raw`x`}</M> to the affine line with
        coordinate <M>{String.raw`y`}</M>. The map is (on closed points){' '}
        <M>{String.raw`a \mapsto a^2`}</M>. For example, where does{' '}
        <M>{String.raw`[(x - 3)]`}</M> go to? Answer: <M>{String.raw`[(y - 9)]`}</M>, i.e.,{' '}
        <M>{String.raw`3 \mapsto 9`}</M>. What is the preimage of{' '}
        <M>{String.raw`[(y - 4)]`}</M>? Answer: those{' '}
        <C id="prime-ideal">prime ideals</C> in <M>{String.raw`\C[x]`}</M> containing{' '}
        <M>{String.raw`[(x^2 - 4)]`}</M>, i.e., <M>{String.raw`[(x-2)]`}</M> and{' '}
        <M>{String.raw`[(x+2)]`}</M>, so the preimage of <M>{String.raw`4`}</M> is indeed{' '}
        <M>{String.raw`\pm 2`}</M>. This is just about the map of sets, which is old news (
        <Ref to="/ch03#s3.2">§3.2.9</Ref>), so let’s now think about functions pulling back. What is
        the pullback of the function <M>{String.raw`3/(y - 4)`}</M> on{' '}
        <M>{String.raw`D([(y-4)]) = \A^1 - \{4\}`}</M>? Of course it is{' '}
        <M>{String.raw`3/(x^2 - 4)`}</M> on <M>{String.raw`\A^1 - \{-2, 2\}`}</M>.
      </p>

      <Expand kind="widget" title="Push a point forwards, pull a function backwards">
        <p>
          The example is the whole chapter in miniature. Points move one way; functions move the
          other; and the two poles of the pulled-back function sit exactly over the one pole
          upstairs.
        </p>
        <ParabolaPullbackWidget />
      </Expand>

      <p>
        The construction of Key Exercise 6.2.D will soon be an example of morphism of schemes! In
        fact we could make that definition right now. Before we do, we point out (via the next
        exercise) that not every morphism of ringed spaces between affine schemes is of the form of
        Key Exercise 6.2.D. (In the language of <Ref to="/ch06#s6.3">§6.3</Ref>, this morphism of
        ringed spaces is not a morphism of{' '}
        <C id="locally-ringed-space">locally ringed spaces</C>.)
      </p>

      <Exercise num="6.2.E" title="unimportant">
        <p>
          Recall (<Ref to="/ch03#n3.4.K">Exercise 3.4.K</Ref>) that{' '}
          <M>{String.raw`\Spec k[y]_{(y)}`}</M> has two points,{' '}
          <M>{String.raw`[(0)]`}</M> and <M>{String.raw`[(y)]`}</M>, where the second point is
          closed, and the first is not. Describe a map <em>of ringed spaces</em>{' '}
          <M>{String.raw`\Spec k(x) \to \Spec k[y]_{(y)}`}</M> sending the unique point of{' '}
          <M>{String.raw`\Spec k(x)`}</M> to the closed point <M>{String.raw`[(y)]`}</M>, where the
          pullback map on global sections sends <M>{String.raw`k`}</M> to{' '}
          <M>{String.raw`k`}</M> by the identity, and sends <M>{String.raw`y`}</M> to{' '}
          <M>{String.raw`x`}</M>. Show that this map of ringed spaces is not of the form described in
          Key Exercise 6.2.D.
        </p>
      </Exercise>

      <Expand kind="widget" title="The map that is ringed but not locally ringed">
        <p>
          This is the counterexample that forces the definition in the next section. Send the single
          point of <M>{String.raw`\Spec k(x)`}</M> to the closed point and the pullback map takes a
          function vanishing at the target to a function <em>not</em> vanishing at the source — the
          one thing geometry will not tolerate.
        </p>
        <NotLocallyRingedWidget />
      </Expand>

      <p>
        <RunIn>
          6.2.2. Tentative Definition we won’t use (cf. Motivation 6.1.1 in{' '}
          <Ref to="/ch06#s6.1">§6.1</Ref>).
        </RunIn>{' '}
        A morphism of schemes <M>{String.raw`\pi\colon (X, \sO_X) \to (Y, \sO_Y)`}</M> is a morphism
        of ringed spaces that “locally looks like” the maps of affine schemes described in Key
        Exercise 6.2.D. Precisely, for each choice of affine open sets{' '}
        <M>{String.raw`\Spec A \subset X`}</M>, <M>{String.raw`\Spec B \subset Y`}</M>, such that{' '}
        <M>{String.raw`\pi(\Spec A) \subset \Spec B`}</M>, the induced map of ringed spaces should
        be of the form shown in Key Exercise 6.2.D.
      </p>

      <p>
        We would like this definition to be checkable on an affine cover, and we might hope to use
        the <C id="affine-communication-lemma">Affine Communication Lemma</C> to develop the theory
        in this way. This works, but it will be more convenient to use a clever trick: in the next
        section, we will use the notion of locally ringed spaces, and then once we have used it, we
        will discard it like yesterday’s garbage.
      </p>
    </Section>
  )
}
