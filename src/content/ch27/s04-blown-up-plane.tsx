import { M, Section, Proposition, Exercise, C, Expand, RunIn, Ref } from '@/ui'
import { ChordWidget, SixPointsWidget, MinusOneCountWidget, ConfigurationWidget } from './widgets'

export default function S274() {
  return (
    <Section num="27.4" title="Every smooth cubic surface (over k̄) is a blown up plane">
      <p>
        We now prove Theorem 27.1.2. As stated in §27.1.3, this section is remarkably independent
        from the previous one; all we will need is Exercise 27.3.J, and it is possible to prove this
        in other ways.
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> is a smooth cubic surface (over{' '}
        <M>{String.raw`\overline{k}`}</M>). Suppose <M>{String.raw`\ell`}</M> is a line on{' '}
        <M>{String.raw`X`}</M>, and choose coordinates on the ambient <M>{String.raw`\P^3`}</M> so
        that <M>{String.raw`\ell`}</M> is cut out by <M>{String.raw`x_0`}</M> and{' '}
        <M>{String.raw`x_1`}</M>. Projection from <M>{String.raw`\ell`}</M> gives a{' '}
        <C id="rational-map">rational map</C>{' '}
        <M>{String.raw`\P^3 \dashrightarrow \P^1`}</M> (given by{' '}
        <M>{String.raw`[x_0, x_1, x_2, x_3] \mapsto [x_0, x_1]`}</M>), which extends to a morphism
        on <M>{String.raw`X`}</M>. The reason is that this rational map is resolved by blowing up
        the <C id="closed-subscheme">closed subscheme</C> <M>{String.raw`V(x_0, x_1)`}</M>
        {' '}(Exercise 22.4.L). But <M>{String.raw`(x_0, x_1)`}</M> cuts out the{' '}
        <C id="effective-cartier-divisor">effective Cartier divisor</C>{' '}
        <M>{String.raw`\ell`}</M> on <M>{String.raw`X`}</M>, and blowing up an effective Cartier
        divisor does not change <M>{String.raw`X`}</M> (Observation 22.2.1).
      </p>

      <p>
        Now choose two disjoint lines <M>{String.raw`\ell`}</M> and <M>{String.raw`\ell'`}</M> as in
        Exercise 27.3.J, and consider the morphism{' '}
        <M>{String.raw`\rho \colon X \to \P^1 \times \P^1`}</M>, where the map to the first{' '}
        <M>{String.raw`\P^1`}</M> is projection from <M>{String.raw`\ell`}</M>, and the map to the
        second <M>{String.raw`\P^1`}</M> is the projection from <M>{String.raw`\ell'`}</M>. The
        first <M>{String.raw`\P^1`}</M> can then be identified with{' '}
        <M>{String.raw`\ell'`}</M>, and the second with <M>{String.raw`\ell`}</M>.
      </p>

      <Exercise num="27.4.A">
        Show that the morphism <M>{String.raw`\rho`}</M> is{' '}
        <C id="birational">birational</C>. Hint: given a general point of{' '}
        <M>{String.raw`(p,q) \in \ell' \times \ell`}</M>, we obtain a point of{' '}
        <M>{String.raw`X`}</M> as follows: the line <M>{String.raw`pq`}</M> in{' '}
        <M>{String.raw`\P^3`}</M> meets the cubic <M>{String.raw`X`}</M> at three points by{' '}
        <C id="bezouts-theorem">Bézout&rsquo;s Theorem 8.2.E</C>: <M>{String.raw`p`}</M>,{' '}
        <M>{String.raw`q`}</M>, and some third point <M>{String.raw`x \in X`}</M>; send{' '}
        <M>{String.raw`(p,q)`}</M> to <M>{String.raw`x`}</M>. (This idea appeared earlier in the
        development of the group law on the cubic curve, see Proposition 19.10.3.) Given a general
        point <M>{String.raw`x \in X`}</M>, we obtain a point{' '}
        <M>{String.raw`(p,q) \in \ell' \times \ell`}</M> by projecting from{' '}
        <M>{String.raw`\ell'`}</M> and <M>{String.raw`\ell`}</M>.
      </Exercise>

      <Expand kind="widget" title="Every chord of two skew lines hands you a third point">
        <p>
          Here is the inverse of <M>{String.raw`\rho`}</M>, made out of nothing but Bézout. Two skew
          lines on the surface, one point on each, and the line joining them: it already meets the
          cubic twice, so it meets it a third time. That third point is the point of{' '}
          <M>{String.raw`X`}</M> over <M>{String.raw`(p,q)`}</M>. Where the construction breaks
          down — where the third root runs away — is exactly along the five lines{' '}
          <M>{String.raw`\ell_i`}</M> that <M>{String.raw`\rho`}</M> contracts.
        </p>
        <ChordWidget />
      </Expand>

      <p>
        In particular, we have shown for the first time that every smooth cubic surface over{' '}
        <M>{String.raw`\overline{k}`}</M> is <C id="rational-variety">rational</C>.
      </p>

      <Exercise num="27.4.B" title="ρ contracts precisely ℓ₁, . . . , ℓ₅">
        Show that <M>{String.raw`\rho`}</M> is an isomorphism away from the{' '}
        <M>{String.raw`\ell_i`}</M> mentioned in Exercise 27.3.J, and that each{' '}
        <M>{String.raw`\rho(\ell_i)`}</M> is a point{' '}
        <M>{String.raw`p_i \in \ell' \times \ell`}</M>.
      </Exercise>

      <Proposition num="27.4.1">
        <p>
          <em>
            The morphism <M>{String.raw`\rho \colon X \to \P^1 \times \P^1`}</M> is the blow-up at{' '}
            <M>{String.raw`\P^1 \times \P^1`}</M> at the five <M>{String.raw`p_i`}</M>.
          </em>
        </p>
      </Proposition>

      <div className="my-3 border-l border-stone-200 pl-4">
        <p className="mb-1 italic text-stone-600">Proof.</p>
        <p>
          By Castelnuovo&rsquo;s Criterion (Theorem 29.7.1), as the lines{' '}
          <M>{String.raw`\ell_i`}</M> are <M>{String.raw`(-1)`}</M>-curves (Exercise 27.2.B), they
          can be contracted. More precisely, there is a morphism{' '}
          <M>{String.raw`\beta \colon X \to X'`}</M> that is the blow-up of{' '}
          <M>{String.raw`X'`}</M> at five closed points{' '}
          <M>{String.raw`p'_1, ..., p'_5`}</M>, such that <M>{String.raw`\ell_i`}</M> is the{' '}
          <C id="exceptional-divisor">exceptional divisor</C> at <M>{String.raw`p'_i`}</M>. We wish
          to show that <M>{String.raw`X'`}</M> is <M>{String.raw`\P^1 \times \P^1`}</M>.
        </p>
        <p>
          The morphism <M>{String.raw`\rho \colon X \to \P^1 \times \P^1`}</M> yields a morphism{' '}
          <M>{String.raw`\rho' \colon X' \setminus \{p'_1, \ldots p'_5\} \to \P^1 \times \P^1`}</M>.
          We now show that <M>{String.raw`\rho'`}</M> extends over <M>{String.raw`p'_i`}</M> for
          each <M>{String.raw`i`}</M>, sending <M>{String.raw`p'_i`}</M> to{' '}
          <M>{String.raw`p_i`}</M>. Choose an open neighborhood of{' '}
          <M>{String.raw`p_i \in \P^1 \times \P^1`}</M> isomorphic to <M>{String.raw`\A^2`}</M>,
          with coordinates <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>. Then both{' '}
          <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> pull back to functions on a punctured
          open neighborhoods of <M>{String.raw`p'_i`}</M> (i.e., there is some open neighborhood{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`p'_i`}</M> such that <M>{String.raw`x`}</M> and{' '}
          <M>{String.raw`y`}</M> are functions on{' '}
          <M>{String.raw`U \setminus \{p'_i\}`}</M>). By{' '}
          <C id="algebraic-hartogs-lemma">Algebraic Hartogs&rsquo;s Lemma 11.3.11</C>, they extend
          over <M>{String.raw`p'_i`}</M>, and this extension is unique as{' '}
          <M>{String.raw`\P^1 \times \P^1`}</M> is <C id="separated">separated</C> — use the
          Reduced-to-Separated Theorem 10.2.2 if you really need to. Thus{' '}
          <M>{String.raw`\rho'`}</M> extends over <M>{String.raw`p'_i`}</M>. (Do you see why{' '}
          <M>{String.raw`\rho'(p'_i) = p_i`}</M>?)
        </p>

        <Exercise num="27.4.C">
          Show that the birational morphism{' '}
          <M>{String.raw`\rho' \colon X' \to \P^1 \times \P^1`}</M> is invertible. Hint: you can use
          Zariski&rsquo;s Main Theorem (in the guise of Exercise 29.6.D), but you needn&rsquo;t use
          something so powerful. Instead, note that the birational map{' '}
          <M>{String.raw`\rho'^{-1}`}</M> is a morphism away from{' '}
          <M>{String.raw`p_1, \ldots, p_5`}</M>. Use essentially the same argument as in the last
          paragraph to extend <M>{String.raw`\rho'^{-1}`}</M> over each <M>{String.raw`p_i`}</M>.
        </Exercise>

        <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <p>
        As a consequence we see that <M>{String.raw`X`}</M> is the blow-up of{' '}
        <M>{String.raw`\P^1 \times \P^1`}</M> at 5 points. Because the blow-up of{' '}
        <M>{String.raw`\P^1 \times \P^1`}</M> at one point is isomorphic to the blow-up of{' '}
        <M>{String.raw`\P^2`}</M> at two points (Exercise 22.4.K), Theorem 27.1.2 then follows.
      </p>

      <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Five contractions, and the graph that predicts them">
        <p>
          Proposition 27.4.1 says <M>{String.raw`\rho`}</M> squashes exactly five lines. In the
          combinatorial model those five are the common transversals of the disjoint pair{' '}
          <M>{String.raw`\ell, \ell'`}</M>: choose two disjoint lines in the panel below and the
          five contracted lines light up. Contracting them leaves{' '}
          <M>{String.raw`\P^1\times\P^1`}</M>; blowing one more point up and back down turns that
          into <M>{String.raw`\P^2`}</M> blown up at six points, which is Theorem 27.1.2.
        </p>
        <ConfigurationWidget />
      </Expand>

      <p>
        <RunIn>27.4.2. Reversing the process.</RunIn>
      </p>

      <p>
        (This is a more precise version of 22.4.10(iii).) The process can be reversed: we can
        blow-up <M>{String.raw`\P^2`}</M> at six points, and embed it in{' '}
        <M>{String.raw`\P^3`}</M>. We first explain why we can&rsquo;t blow up{' '}
        <M>{String.raw`\P^2`}</M> at just any six points and hope to embed the result in{' '}
        <M>{String.raw`\P^3`}</M>. Because the cubic surface is embedded anticanonically
        (Exercise 27.2.A), we see that any curve <M>{String.raw`C`}</M> in{' '}
        <M>{String.raw`X`}</M> must satisfy <M>{String.raw`(\sK_X \cdot C) < 0`}</M>.
      </p>

      <Exercise num="27.4.D">
        <p>
          Suppose <M>{String.raw`\P^2`}</M> is sequentially blown up at{' '}
          <M>{String.raw`p_1, ..., p_6`}</M>, resulting in a smooth surface{' '}
          <M>{String.raw`X`}</M>.
        </p>
        <p>
          (a) If <M>{String.raw`p_i`}</M> lies on the exceptional divisor of the blow-up at{' '}
          <M>{String.raw`p_j`}</M> (<M>{String.raw`i > j`}</M>), then show that there is a curve{' '}
          <M>{String.raw`C \subset X`}</M> isomorphic to <M>{String.raw`\P^1`}</M>, with{' '}
          <M>{String.raw`(\sK_X \cdot C) \geq 0`}</M>.
        </p>
        <p>
          (b) If the <M>{String.raw`p_i`}</M> are distinct points on <M>{String.raw`\P^2`}</M>, and
          three of them are collinear, show that there is a curve{' '}
          <M>{String.raw`C \subset X`}</M> isomorphic to <M>{String.raw`\P^1`}</M>, with{' '}
          <M>{String.raw`(\sK_X \cdot C) \geq 0`}</M>.
        </p>
        <p>
          (c) If the six <M>{String.raw`p_i`}</M> are distinct points on a smooth conic, show that
          there is a curve <M>{String.raw`C \subset X`}</M> isomorphic to{' '}
          <M>{String.raw`\P^1`}</M>, with <M>{String.raw`(\sK_X \cdot C) \geq 0`}</M>.
        </p>
      </Exercise>

      <p>
        Thus the only chance we have of obtaining a smooth cubic surface by blowing up six points on{' '}
        <M>{String.raw`\P^2`}</M> is by blowing up six distinct points, no three on a line and not
        all on a conic.
      </p>

      <Expand kind="widget" title="Move the six points until the cubic surface breaks">
        <p>
          Both forbidden configurations are the vanishing of a determinant, and both are easy to
          walk into by accident. Drag the points and watch the two tests: the smallest
          three-by-three determinant over all twenty triples, and the six-by-six determinant that
          detects a conic through all six. As either crosses zero, a curve appears on the blow-up
          with <M>{String.raw`(\sK_X \cdot C) \geq 0`}</M>, and the anticanonical map stops being an
          embedding.
        </p>
        <SixPointsWidget />
      </Expand>

      <Proposition num="27.4.3">
        <p>
          <em>
            The anticanonical map of <M>{String.raw`\P^2`}</M> blown up at six distinct points, no
            three on a line and not all on a conic, gives a{' '}
            <C id="closed-embedding">closed embedding</C> into <M>{String.raw`\P^3`}</M>, as a cubic
            surface.
          </em>
        </p>
      </Proposition>

      <p>
        Because we won&rsquo;t use this, we only describe the main steps of the proof: first count
        sections of the <em>anticanonical bundle</em>{' '}
        <M>{String.raw`\sK_{\P^2}^{\vee} \iso \sO_{\P^2}(3)`}</M> (there is a 4-dimensional vector
        space of cubics on <M>{String.raw`\P^2`}</M> vanishing at the six points, and these
        correspond to sections of the anticanonical bundle of the blow-up via
        Exercise 22.4.S(a)). Then show that these sections separate points and{' '}
        <C id="tangent-space">tangent vectors</C> of <M>{String.raw`X`}</M>, thus showing that the
        anticanonical linear series gives a closed embedding, Theorem 19.1.1. Judicious use of the
        Cremona transformation (Exercise 6.5.I) can reduce the amount of tedious case-checking in
        this step.
      </p>

      <Exercise num="27.4.E">
        Suppose <M>{String.raw`X`}</M> is the blow-up of{' '}
        <M>{String.raw`\P^2_{\overline{k}}`}</M> at six distinct points{' '}
        <M>{String.raw`p_1, ..., p_6`}</M>, no three on a line and not all on a conic. Verify that
        the only <M>{String.raw`(-1)`}</M>-curves on <M>{String.raw`X`}</M> are the six exceptional
        divisors, the <C id="proper-transform">proper transforms</C> of the 15 lines{' '}
        <M>{String.raw`p_ip_j`}</M>, and the proper transforms of the six conics through five of the
        six points, for a total of 27.
      </Exercise>

      <Expand kind="widget" title="6 + 15 + 6, and what happens for other numbers of points">
        <p>
          Exercise 27.4.E is a complete list, and the list is short enough to count. Slide the number
          of blown-up points and watch the three families; at <M>{String.raw`n = 6`}</M> they total
          27, and the symmetry group of the resulting configuration is the{' '}
          <M>{String.raw`W(E_6)`}</M> of Remark 27.3.5.
        </p>
        <MinusOneCountWidget />
      </Expand>

      <Exercise num="27.4.F">
        Solve Exercises 27.3.I and 27.3.J again, this time using the description of{' '}
        <M>{String.raw`X`}</M> as a blow-up of <M>{String.raw`\P^2`}</M>.
      </Exercise>

      <p>
        <RunIn>27.4.4. Remark.</RunIn>
        If you blow-up <M>{String.raw`4 \leq n \leq 8`}</M> points on <M>{String.raw`\P^2`}</M>,
        with no three on a line and no six on a conic, then the symmetry group of the configuration
        of lines is a Weyl group, as shown in the following table.
      </p>

      <div className="my-4 flex justify-center">
        <table className="border-collapse text-[14px]">
          <tbody>
            <tr>
              <td className="border-r-2 border-stone-400 px-3 py-1 text-center">
                <M>{String.raw`n`}</M>
              </td>
              {[4, 5, 6, 7, 8].map((n) => (
                <td key={n} className="border border-stone-300 px-3 py-1 text-center">{n}</td>
              ))}
            </tr>
            <tr>
              <td className="border-r-2 border-stone-400 px-3 py-1" />
              {['W(A_4)', 'W(D_5)', 'W(E_6)', 'W(E_7)', 'W(E_8)'].map((w) => (
                <td key={w} className="border border-stone-300 px-3 py-1 text-center">
                  <M>{String.raw`${w}`}</M>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        (If you know about <C id="dynkin-diagram">Dynkin diagrams</C>, you may see the pattern, and
        may be able to interpret what happens for <M>{String.raw`n = 3`}</M> and{' '}
        <M>{String.raw`n = 9`}</M>.) This generalizes part of Remark 27.3.5, and the rest of it can
        similarly be generalized.
      </p>
    </Section>
  )
}
