import { Section, M, C, Expand, Exercise, Proposition, Proof, Ref } from '@/ui'
import { NamedEnv } from './named'
import { Genus0Widget } from './widgets'

export default function S1903() {
  return (
    <Section num="19.3" title="Curves of genus 0">
      <p>
        We are now ready to (in some form) answer the question: what are the curves of genus 0?
      </p>

      <p>
        In <Ref to="/ch06#s6.5">§6.5.9</Ref>, we saw a genus 0 curve (over a field{' '}
        <M>{String.raw`k`}</M>) that was <em>not</em> isomorphic to <M>{String.raw`\P^1`}</M>:{' '}
        <M>{String.raw`x^2 + y^2 + z^2 = 0`}</M> in <M>{String.raw`\P^2_\R`}</M>. (It has genus 0 by{' '}
        <Ref to="/ch18#s18.6">(18.6.6.1)</Ref>.) We have already observed that this curve is{' '}
        <em>not</em> isomorphic to <M>{String.raw`\P^1_\R`}</M>, because it doesn&rsquo;t have an{' '}
        <M>{String.raw`\R`}</M>-valued point. On the other hand, we haven&rsquo;t seen a genus 0
        curve over an algebraically closed field with this property. This is no coincidence: the
        lack of an existence of a <M>{String.raw`k`}</M>-valued point is the only obstruction to a
        genus 0 curve being <M>{String.raw`\P^1`}</M>.
      </p>

      <Proposition num="19.3.1">
        <p>
          <em>
            Suppose <M>{String.raw`C`}</M> is genus 0, and <M>{String.raw`C`}</M> has a{' '}
            <M>{String.raw`k`}</M>-valued (degree 1) point. Then{' '}
            <M>{String.raw`C \iso \P^1_k`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        Thus we see that all genus 0 (integral, regular, projective) curves over an algebraically
        closed field are isomorphic to <M>{String.raw`\P^1`}</M>.
      </p>

      <Proof>
        <p>
          Let <M>{String.raw`p`}</M> be the point, and consider{' '}
          <M>{String.raw`\sL = \sO(p)`}</M>. Then <M>{String.raw`\deg \sL = 1`}</M>, so we can apply
          what we know above: first, <M>{String.raw`h^0(C, \sL) = 2`}</M> (Remark 19.2.5), and
          second, these two sections give a closed embedding into <M>{String.raw`\P^1_k`}</M>{' '}
          (Remark 19.2.11). But the only closed embedding of a curve into the integral curve{' '}
          <M>{String.raw`\P^1_k`}</M> is an isomorphism!
        </p>
      </Proof>

      <Expand kind="widget" title="Sweep the pencil of lines through a rational point">
        <p>
          A single <M>{String.raw`k`}</M>-valued point is the whole difference. Once you have one,
          the lines through it sweep out an isomorphism with{' '}
          <M>{String.raw`\P^1`}</M> — which is exactly the classical way of generating Pythagorean
          triples. Without one (as for{' '}
          <M>{String.raw`x^2+y^2+z^2 = 0`}</M> over <M>{String.raw`\R`}</M>) there is nothing to
          sweep from, and the curve stays a conic in <M>{String.raw`\P^2`}</M>.
        </p>
        <Genus0Widget />
      </Expand>

      <p>
        As a bonus, Proposition 19.3.1 implies that <M>{String.raw`x^2+y^2+z^2 = 0`}</M> in{' '}
        <M>{String.raw`\P^2_\R`}</M> has no <em>line bundles of degree 1 over</em>{' '}
        <M>{String.raw`\R`}</M>; otherwise, we could just apply the above argument to the
        corresponding line bundle. This example shows us that over a non-algebraically closed field,
        there can be genus 0 curves that are not isomorphic to <M>{String.raw`\P^1_k`}</M>. The next
        result lets us get our hands on them as well.
      </p>

      <NamedEnv num="19.3.2" label="Claim">
        <p>
          <em>
            All genus 0 curves can be described as <C id="conic">conics</C> in{' '}
            <M>{String.raw`\P^2_k`}</M>.
          </em>
        </p>
      </NamedEnv>

      <Proof>
        <p>
          Any genus 0 curve has a degree <M>{String.raw`-2`}</M> line bundle — the dualizing sheaf{' '}
          <M>{String.raw`\omega_C`}</M>. Thus any genus 0 curve has a degree 2 line bundle:{' '}
          <M>{String.raw`\sL = \omega_C^\vee`}</M>. We apply Remark 19.2.11:{' '}
          <M>{String.raw`\deg \sL = 2 \geq 2g+1`}</M>, so this line bundle gives a closed embedding
          into <M>{String.raw`\P^2`}</M>.
        </p>
      </Proof>

      <Exercise num="19.3.A">
        <p>
          Suppose <M>{String.raw`C`}</M> is a genus 0 curve (projective, geometrically integral and
          regular). Show that <M>{String.raw`C`}</M> has a point of degree at most 2. (The degree of
          a point was defined in <Ref to="/ch05#s5.3">§5.3.8</Ref>.)
        </p>
      </Exercise>

      <p>
        The geometric means of finding Pythagorean triples presented in{' '}
        <Ref to="/ch06#s6.5">§6.5.8</Ref> looked quite different, but was really the same. There was
        a genus 0 curve <M>{String.raw`C`}</M> (a plane conic) with a{' '}
        <M>{String.raw`k`}</M>-valued point <M>{String.raw`p`}</M>, and we proved that it was
        isomorphic to <M>{String.raw`\P^1_k`}</M>. The line bundle used to show the isomorphism
        wasn&rsquo;t the degree 1 line bundle <M>{String.raw`\sO_C(p)`}</M>; it was the degree 1
        line bundle <M>{String.raw`\sO_{\P^2}(1)|_C \otimes \sO_C(-p)`}</M>.
      </p>
    </Section>
  )
}
