import { Section, M, MD, C, Expand, Exercise, Proof, Ref, Cite, RunIn } from '@/ui'
import { NamedEnv } from './named'
import { CanonicalMapWidget } from './widgets'

export default function S1907() {
  return (
    <Section num="19.7" title="Curves of genus 3">
      <p>
        Suppose <M>{String.raw`C`}</M> is a curve of genus 3. Then <M>{String.raw`\omega_C`}</M> has
        degree <M>{String.raw`2g-2 = 4`}</M>, and has <M>{String.raw`g = 3`}</M> sections.
      </p>

      <NamedEnv num="19.7.1" label="Claim">
        <p>
          <em>
            The invertible sheaf <M>{String.raw`\omega_C`}</M> is base-point-free, and hence gives a
            map to <M>{String.raw`\P^2`}</M>.
          </em>
        </p>
      </NamedEnv>

      <Proof>
        <p>
          We check base-point-freeness by working over the{' '}
          <C id="algebraic-closure">algebraic closure</C> <M>{String.raw`\overline{k}`}</M> (which
          we can, by <Ref to="/ch18#n18.2.I">Exercise 18.2.I</Ref>). For any point{' '}
          <M>{String.raw`p`}</M>, by Riemann-Roch,
        </p>

        <MD>{String.raw`h^0(C, \omega_C(-p)) - h^0(C, \sO(p)) = \deg(\omega_C(-p)) - g + 1 = 3 - 3 + 1 = 1.`}</MD>

        <p>
          But <M>{String.raw`h^0(C, \sO(p)) = 1`}</M> by Proposition 19.4.1, so
        </p>

        <MD>{String.raw`h^0(C, \omega_C(-p)) = 2 = h^0(C, \omega_C) - 1.`}</MD>

        <p>
          Thus <M>{String.raw`p`}</M> is not a base point of <M>{String.raw`\omega_C`}</M> for any{' '}
          <M>{String.raw`p`}</M>, so by Criterion 19.2.7 <M>{String.raw`\omega_C`}</M> is
          base-point-free.
        </p>
      </Proof>

      <p>
        The next natural question is: Is this a closed embedding? Again, we can check over the
        algebraic closure. We use our &ldquo;closed embedding test&rdquo; of §19.1. If it{' '}
        <em>isn&rsquo;t</em> a closed embedding, then we can find two points{' '}
        <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> (possibly identical) such that
      </p>

      <MD>{String.raw`h^0(C, \omega_C) - h^0(C, \omega_C(-p-q)) = 1 \text{ or } 0,`}</MD>

      <p>
        i.e., <M>{String.raw`h^0(C, \omega_C(-p-q)) = 2`}</M>. But by Serre duality, this means that{' '}
        <M>{String.raw`h^0(C, \sO(p+q)) = 2`}</M>. We have found a degree 2 divisor with 2 sections,
        so <M>{String.raw`C`}</M> is hyperelliptic. Conversely, if <M>{String.raw`C`}</M> is
        hyperelliptic, then we already know that <M>{String.raw`\omega_C`}</M> gives a double cover
        of a regular conic in <M>{String.raw`\P^2`}</M>, and hence <M>{String.raw`\omega_C`}</M>{' '}
        does not give a closed embedding.
      </p>

      <p>
        Thus we conclude that if (and only if) <M>{String.raw`C`}</M> is not hyperelliptic, then the
        canonical map describes <M>{String.raw`C`}</M> as a degree 4 curve in{' '}
        <M>{String.raw`\P^2`}</M>.
      </p>

      <p>
        Conversely, any quartic plane curve is canonically embedded. Reason: the curve has genus 3
        (see <Ref to="/ch18#s18.6">(18.6.6.1)</Ref>), and is mapped by an invertible sheaf of degree
        4 with 3 sections. But by Exercise 19.2.A, the only invertible sheaf of degree{' '}
        <M>{String.raw`2g-2`}</M> with <M>{String.raw`g`}</M> sections is{' '}
        <M>{String.raw`\omega_C`}</M>.
      </p>

      <p>
        In particular, each nonhyperelliptic genus 3 curve can be described as a quartic plane curve
        in only one way (up to automorphisms of <M>{String.raw`\P^2`}</M>, which were described in{' '}
        <Ref to="/ch16#n16.4.B">Exercise 16.4.B</Ref>).
      </p>

      <p>
        In conclusion, there is a bijection between nonhyperelliptic genus 3 curves, and plane
        quartic curves up to projective linear transformations.
      </p>

      <Expand kind="widget" title="Where the canonical map takes you, genus by genus">
        <p>
          The canonical map is the same machine at every genus: degree{' '}
          <M>{String.raw`2g-2`}</M>, <M>{String.raw`g`}</M> sections, target{' '}
          <M>{String.raw`\P^{g-1}`}</M>. The only question is whether the two-point test of §19.2.10
          passes — and it fails exactly for the hyperelliptic curves, where the map folds{' '}
          <M>{String.raw`C`}</M> two-to-one onto a rational normal curve instead.
        </p>
        <CanonicalMapWidget />
      </Expand>

      <p id="n19.7.2">
        <RunIn>19.7.2. Remark.</RunIn> In particular, as there exist regular plane quartics (
        <Ref to="/ch12#n12.3.E">Exercise 12.3.E</Ref>), there exist nonhyperelliptic genus 3 curves.
      </p>

      <Exercise num="19.7.A" title="cf. §19.5.8">
        <p>
          Give a heuristic (non-rigorous) argument that the nonhyperelliptic curves of genus 3 form
          a family of dimension 6. (Hint: Count the dimension of the family of regular quartic
          curves, and quotient by <M>{String.raw`\Aut \P^2 = PGL(3)`}</M>.)
        </p>
      </Exercise>

      <p>
        The genus 3 curves thus seem to come in two families: the hyperelliptic curves (a family of
        dimension 5), and the nonhyperelliptic curves (a family of dimension 6). This is misleading
        — they actually come in a single family of dimension 6.
      </p>

      <p>
        In fact, hyperelliptic curves are naturally limits of nonhyperelliptic curves. We can write
        down an explicit family. (This explanation necessarily requires some hand-waving, as it
        involves topics we haven&rsquo;t seen yet.) Suppose we have a hyperelliptic curve branched
        over <M>{String.raw`2g+2 = 8`}</M> points of <M>{String.raw`\P^1`}</M>. Choose an
        isomorphism of <M>{String.raw`\P^1`}</M> with a conic in <M>{String.raw`\P^2`}</M>. There is
        a regular quartic meeting the conic at precisely those 8 points. (This requires a short
        argument using <Ref to="/ch12#n12.4.2">Bertini&rsquo;s Theorem 12.4.2</Ref>, which we omit.)
        Then if <M>{String.raw`f`}</M> is the equation of the conic, and <M>{String.raw`g`}</M> is
        the equation of the quartic, then <M>{String.raw`f^2 + t^2 g`}</M> is a family of quartics
        that are smooth for most <M>{String.raw`t`}</M> (smoothness is an open condition in{' '}
        <M>{String.raw`t`}</M>, as we will see in{' '}
        <Ref to="/ch25#n25.3.3">Theorem 25.3.3</Ref> on generic smoothness). The{' '}
        <M>{String.raw`t = 0`}</M> case is a double conic. Then it is a fact that if you normalize
        the total space of the family, the central fiber (above <M>{String.raw`t = 0`}</M>) turns
        into our hyperelliptic curve. Thus we have expressed our hyperelliptic curve as a limit of
        nonhyperelliptic curves.
      </p>

      <Exercise num="19.7.B" title="unimportant">
        <p>
          A (projective) curve (over a field <M>{String.raw`k`}</M>) admitting a degree 3 cover of{' '}
          <M>{String.raw`\P^1`}</M> is called <strong><C id="trigonal">trigonal</C></strong>. Show
          that every nonhyperelliptic genus 3 complex curve is trigonal, by taking the quartic model
          in <M>{String.raw`\P^2`}</M>, and projecting to <M>{String.raw`\P^1`}</M> from any point
          on the curve. Do this by choosing coordinates on <M>{String.raw`\P^2`}</M> so that{' '}
          <M>{String.raw`p`}</M> is at <M>{String.raw`[0,0,1]`}</M>. (The same idea, applied to
          cubics rather than quartics, will be used in §19.9.9.)
        </p>
      </Exercise>

      <p id="n19.7.3">
        <RunIn>
          <span className="mr-1 text-amber-600">⋆</span>19.7.3. A genus 3 curve with no nontrivial
          automorphisms.
        </RunIn>
      </p>

      <p>
        We have seen that a (smooth projective integral) curve of genus at most 2 always has
        nontrivial automorphisms. It turns out that there are genus 3 curves with no nontrivial
        automorphisms.
      </p>

      <Exercise num="19.7.C">
        <p>
          Suppose <M>{String.raw`C' \subset \P^2`}</M> is a smooth plane quartic curve (over any
          field <M>{String.raw`k`}</M>). Show that there is bijection between automorphisms of{' '}
          <M>{String.raw`C'`}</M> and automorphisms of <M>{String.raw`\P^2`}</M> preserving{' '}
          <M>{String.raw`C'`}</M> (as a set).
        </p>
      </Exercise>

      <p>
        Thus to find a genus 3 curve with no nontrivial automorphisms, we need only find a smooth
        quartic plane curve <M>{String.raw`C'`}</M> such that the only automorphism of{' '}
        <M>{String.raw`\P^2`}</M> fixing <M>{String.raw`C'`}</M> as a set must be the identity. Your
        intuition may (correctly) tell you that most quartics have this property. But exhibiting a
        specific <M>{String.raw`C'`}</M> (with proof) requires rolling up our sleeves and getting to
        work. Poonen gives automorphism free curves over any field in <Cite k="P1" />; an example in
        characteristic 0 is
      </p>

      <MD>{String.raw`y^3 z - 3yz^3 = 3x^4 - 4x^3 z + z^4.`}</MD>

      <Exercise num="19.7.D">
        <p>
          Suppose <M>{String.raw`C`}</M> is a smooth projective curve with no nontrivial
          automorphisms. Show that no two distinct open subsets of <M>{String.raw`C`}</M> are
          isomorphic.
        </p>
      </Exercise>

      <p id="n19.7.4">
        <RunIn>19.7.4. <em>Genus 3 curves with nontrivial automorphisms.</em></RunIn>
      </p>

      <p>
        Certainly genus 3 curves can have automorphisms: witness hyperelliptic curves. More
        impressive is the Klein quartic
      </p>

      <MD>{String.raw`x^3 y + y^3 z + z^3 x = 0`}</MD>

      <p>
        in <M>{String.raw`\P^2_\C`}</M>, which has 168 automorphisms. (Can you find them all?) In
        fact, the automorphism group of the Klein quartic is the unique finite simple group of order
        168 (the second-smallest nonabelian finite simple group). In{' '}
        <Ref to="/ch21#s21.7">§21.7.8</Ref>, we will see that no genus 3 curve can have more
        automorphisms (assuming the hard fact that curves of genus greater than 1 have finite
        automorphism groups).
      </p>
    </Section>
  )
}
