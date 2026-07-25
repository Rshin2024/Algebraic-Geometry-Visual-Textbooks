import {
  Section, M, MD, C, Expand, Theorem, Proposition, Definition, Exercise, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  DimensionOneCMWidget, SlicingWidget, InductiveCMWidget, AFBGWidget,
  MiracleFlatnessWidget, FiberJumpWidget, TwoOutOfThreeWidget,
} from './widgets'

export default function S26_2() {
  return (
    <Section num="26.2" title="Cohen-Macaulay rings and schemes">
      <Definition num="26.2.1">
        <p>
          A Noetherian local ring <M>{String.raw`(A, \fm)`}</M> is{' '}
          <strong>Cohen-Macaulay</strong> (or often{' '}
          <strong>CM</strong> for short) if <M>{String.raw`\depth A = \dim A`}</M>, i.e., if
          equality holds in (26.1.1.1). (One may define{' '}
          <strong>Cohen-Macaulay module</strong> similarly, but we won&rsquo;t need this concept.) A{' '}
          <C id="locally-noetherian-scheme">locally Noetherian scheme</C> is{' '}
          <strong>Cohen-Macaulay</strong> if all of its local rings are Cohen-Macaulay.
        </p>
      </Definition>

      <Exercise num="26.2.A">
        <p>
          Show that every locally Noetherian scheme of dimension <M>{String.raw`0`}</M> is
          Cohen-Macaulay. Show that a locally Noetherian scheme of dimension{' '}
          <M>{String.raw`1`}</M> is Cohen-Macaulay if and only if it has no embedded points.
        </p>
      </Exercise>

      <Expand kind="widget" title="Cohen-Macaulayness in dimensions 0 and 1">
        <p>
          These are the two cases where the condition is completely transparent. In dimension{' '}
          <M>{String.raw`0`}</M> there is nothing to ask: both sides are{' '}
          <M>{String.raw`0`}</M>. In dimension <M>{String.raw`1`}</M> the only way for depth to fall
          short is for <M>{String.raw`\fm`}</M> to be associated, i.e. for an embedded point to sit
          there — so &ldquo;Cohen-Macaulay curve&rdquo; and &ldquo;curve without embedded
          points&rdquo; say the same thing.
        </p>
        <DimensionOneCMWidget />
      </Expand>

      <p>
        <RunIn>26.2.2. (Counter)example.</RunIn> Let <M>{String.raw`X`}</M> be the example of
        Exercise 26.1.G — two planes meeting at a point. By Exercise 26.1.G,{' '}
        <M>{String.raw`X`}</M> is not Cohen-Macaulay.
      </p>

      <Exercise num="26.2.B">
        <p>
          Suppose <M>{String.raw`A`}</M> is Cohen-Macaulay Noetherian local ring. Use Theorem 26.1.6
          to show that <M>{String.raw`\Spec A`}</M> is{' '}
          <C id="equidimensional">equidimensional</C>, and has no embedded points. (It is not true
          that Noetherian local rings of pure dimension having no embedded prime ideals are
          Cohen-Macaulay, see Example 26.2.2.)
        </p>
      </Exercise>

      <Theorem num="26.2.3" title="slicing criterion for Cohen-Macaulayness">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring, and{' '}
          <M>{String.raw`x \in \fm`}</M> is a non-zerodivisor. Then{' '}
          <M>{String.raw`(A, \fm)`}</M> is Cohen-Macaulay if and only if{' '}
          <M>{String.raw`(A/x, \fm)`}</M> is Cohen-Macaulay.
        </p>
      </Theorem>

      <p>
        Compare this to the slicing criteria for regularity and flatness (
        <Ref to="/ch12#n12.2.C">Exercise 12.2.C</Ref> and{' '}
        <Ref to="/ch24#n24.6.5">Theorem 24.6.5</Ref> respectively).
      </p>

      <p>
        <RunIn>26.2.4. Geometric interpretation of the slicing criterion.</RunIn> Suppose{' '}
        <M>{String.raw`X`}</M> is a locally Noetherian scheme, and <M>{String.raw`D`}</M> is an{' '}
        <C id="effective-cartier-divisor">effective Cartier divisor</C>. If{' '}
        <M>{String.raw`X`}</M> is Cohen-Macaulay, then so is <M>{String.raw`D`}</M>. If{' '}
        <M>{String.raw`D`}</M> is Cohen-Macaulay, then <M>{String.raw`X`}</M> is Cohen-Macaulay at
        the points of <M>{String.raw`D`}</M>.
      </p>

      <Expand kind="widget" title="Slicing keeps the gap constant">
        <p>
          Here is the mechanism behind both statements. Cutting by a non-zerodivisor lowers the
          dimension by exactly one (Krull) and the depth by exactly one (Exercise 26.1.E). So the
          difference <M>{String.raw`\dim A - \depth A`}</M> — the amount by which
          Cohen-Macaulayness fails — is a conserved quantity. Slicing can neither create nor destroy
          it, which is why the criterion runs in both directions.
        </p>
        <SlicingWidget />
      </Expand>

      <Exercise num="26.2.C">
        <p>
          Prove Theorem 26.2.3, using Theorem 26.1.2, the fact that maximal regular sequences (in{' '}
          <M>{String.raw`\fm`}</M>) all have the same length.
        </p>
      </Exercise>

      <Exercise num="26.2.D">
        <p>
          Show that if <M>{String.raw`(A, \fm)`}</M> is Cohen-Macaulay, then a set of elements{' '}
          <M>{String.raw`x_1, \ldots, x_r \in \fm`}</M> is a regular sequence (for{' '}
          <M>{String.raw`A`}</M>) if and only if{' '}
          <M>{String.raw`\dim A/(x_1, \ldots, x_r) = \dim A - r`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>26.2.5.</RunIn> By Exercise 26.1.F, regular local rings (Noetherian by definition) are
        Cohen-Macaulay. In particular, as{' '}
        <C id="smooth-over-a-field">smooth schemes over a field</C> <M>{String.raw`k`}</M> are
        regular (<Ref to="/ch12#n12.2.10">Theorem 12.2.10(b)</Ref>), we see that smooth{' '}
        <M>{String.raw`k`}</M>-schemes are Cohen-Macaulay. (In combination with Exercise 26.2.B,
        this explains why effective Cartier divisors on smooth{' '}
        varieties have no embedded points, which justifies a comment made in
        Aside <Ref to="/ch20#s20.2">20.2.2</Ref>.) Combining this with Exercise 26.2.D or{' '}
        <Ref to="/ch26#s26.2">§26.2.4</Ref>, we have the following.
      </p>

      <Proposition num="26.2.6">
        <p>
          Regular embeddings in smooth{' '}
          <M>{String.raw`k`}</M>-schemes are Cohen-Macaulay.
        </p>
      </Proposition>

      <p>
        <RunIn>26.2.7.</RunIn> As a consequence of Proposition 26.2.6 and the fact that
        Cohen-Macaulay schemes have no embedded points (Exercise 26.2.B), we see that regular
        embeddings in smooth <M>{String.raw`k`}</M>-schemes (in <M>{String.raw`\A^n_k`}</M> or{' '}
        <M>{String.raw`\P^n_k`}</M> for example) have no embedded points, generalizing{' '}
        <Ref to="/ch05#n5.5.I">Exercise 5.5.I</Ref> (the{' '}
        <C id="hypersurface">hypersurface</C> in <M>{String.raw`\A^n_k`}</M> case). This is not
        clear without the theory of Cohen-Macaulayness! (This fact was used in{' '}
        <Ref to="/ch25#n25.2.A">Exercise 25.2.A</Ref>, see <Ref to="/ch25#s25.2">§25.2.1</Ref>.)
      </p>

      <p>
        <RunIn>26.2.8. Alternate definition of Cohen-Macaulayness.</RunIn> The slicing criterion
        (Theorem 26.2.3) gives an enlightening alternative inductive definition of
        Cohen-Macaulayness in terms of effective Cartier divisors, in the spirit of the method of{' '}
        <Ref to="/ch26#s26.1">§26.1.4</Ref> for computing depth. Suppose as before that{' '}
        <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring.
      </p>
      <ol className="ml-8 list-none space-y-1">
        <li>
          <span className="mr-2 font-medium">(i)</span>
          If <M>{String.raw`\dim A = 0`}</M>, then <M>{String.raw`A`}</M> is Cohen-Macaulay
          (Exercise 26.2.A).
        </li>
        <li>
          <span className="mr-2 font-medium">(iia)</span>
          If <M>{String.raw`\dim A > 0`}</M>, and every element of <M>{String.raw`\fm`}</M> is a
          zerodivisor, then <M>{String.raw`A`}</M> is <em>not</em> Cohen-Macaulay (by Exercise
          26.1.A).
        </li>
        <li>
          <span className="mr-2 font-medium">(iib)</span>
          Otherwise, choose <em>any</em> non-zerodivisor <M>{String.raw`x`}</M> in{' '}
          <M>{String.raw`\fm`}</M>. Then <M>{String.raw`A`}</M> is Cohen-Macaulay if and only if{' '}
          <M>{String.raw`A/(x)`}</M> (necessarily of dimension <M>{String.raw`\dim A - 1`}</M> by
          Krull&rsquo;s Principal Ideal Theorem <Ref to="/ch11#n11.3.3">11.3.3</Ref>) is
          Cohen-Macaulay.
        </li>
      </ol>

      <Expand kind="widget" title="The inductive definition, walked">
        <p>
          The force of &ldquo;choose <em>any</em>&rdquo; in (iib) is Theorem 26.1.2 again: no branch
          of this recursion depends on which non-zerodivisor you happened to pick. Watch where the
          two failure modes live — a dimension that refuses to drop, versus an{' '}
          <M>{String.raw`\fm`}</M> made entirely of zerodivisors.
        </p>
        <InductiveCMWidget />
      </Expand>

      <p>
        The following example could have been stated (but not proved) before we knew any algebraic
        geometry at all. (We work over <M>{String.raw`\C`}</M> rather than over an arbitrary field
        simply to ensure that the statement requires as little background as possible.)
      </p>

      <Exercise num="26.2.E" title="fun: Max Noether’s AF + BG Theorem">
        <p>
          Suppose <M>{String.raw`f, g \in \C[x_0, x_1, x_2]`}</M> are two{' '}
          <C id="homogeneous-polynomial">homogeneous polynomials</C>, cutting out two curves in{' '}
          <M>{String.raw`\P^2_{\C}`}</M> that meet &ldquo;transversely&rdquo;, i.e., at a finite
          number of reduced points. Suppose <M>{String.raw`h \in \C[x_0, x_1, x_2]`}</M> is a
          homogeneous polynomial vanishing at these points. Show that{' '}
          <M>{String.raw`h \in (f, g)`}</M>. Hint: show that the intersection of the{' '}
          <C id="affine-cone">affine cones</C> <M>{String.raw`V(f)`}</M> and{' '}
          <M>{String.raw`V(g)`}</M> in <M>{String.raw`\A^3`}</M> has no embedded points. (This
          problem is quite nontrivial to do without the theory developed in this chapter! As a sign
          that this is subtle: you can easily construct <em>three</em> quadratics{' '}
          <M>{String.raw`e, f, g \in \C[x_0, x_1, x_2]`}</M> cutting out precisely the two points{' '}
          <M>{String.raw`[1, 0, 0]`}</M> and <M>{String.raw`[0, 1, 0] \in \P^2_{\C}`}</M>, yet the
          line <M>{String.raw`z = 0`}</M> is not in the ideal <M>{String.raw`(e, f, g)`}</M> for
          degree reasons.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The pencil through the base points">
        <p>
          The easy half of <M>{String.raw`AF + BG`}</M> is visible immediately: every combination{' '}
          <M>{String.raw`\alpha f + \beta g`}</M> vanishes wherever both{' '}
          <M>{String.raw`f`}</M> and <M>{String.raw`g`}</M> do, so the whole pencil sweeps through
          the intersection points. The theorem is the converse, and the hint says why it is true:
          the affine cone over a transverse intersection is a regular embedding in{' '}
          <M>{String.raw`\A^3`}</M>, hence Cohen-Macaulay, hence free of embedded points, so nothing
          can hide there.
        </p>
        <AFBGWidget />
      </Expand>

      <p>
        <RunIn>26.2.9. Miracle flatness.</RunIn>
      </p>
      <p>
        We conclude with a remarkably simple and useful criterion for{' '}
        <C id="flat-morphism">flatness</C>, which we shall use in the proof of Serre duality. The
        main content is the following algebraic result.
      </p>

      <Theorem num="26.2.10" title="Miracle Flatness Theorem, algebraic version">
        <p>
          Suppose <M>{String.raw`\phi \colon (B, \fn) \to (A, \fm)`}</M> is a (local){' '}
          <C id="ring-homomorphism">homomorphism</C> of Noetherian local rings, such that{' '}
          <M>{String.raw`A`}</M> is Cohen-Macaulay, and <M>{String.raw`B`}</M> is regular, and{' '}
          <M>{String.raw`A/\fn A = A \otimes_B (B/\fn)`}</M> (the ring corresponding to the{' '}
          <C id="fiber-of-a-morphism">fiber</C>) has pure dimension{' '}
          <M>{String.raw`\dim A - \dim B`}</M>. Then <M>{String.raw`\phi`}</M> is flat.
        </p>
      </Theorem>

      <Proof>
        <p>
          We prove Theorem 26.2.10 by induction on <M>{String.raw`\dim B`}</M>. If{' '}
          <M>{String.raw`\dim B = 0`}</M>, then <M>{String.raw`B`}</M> is a{' '}
          <C id="field">field</C> (<Ref to="/ch12#n12.2.A">Exercise 12.2.A</Ref>), so the result is
          immediate, as everything is flat over a field (
          <Ref to="/ch24#n24.2.A">Exercise 24.2.A(a)</Ref>). Assume next that{' '}
          <M>{String.raw`\dim B > 0`}</M>, and we have proved the result for all &ldquo;
          <M>{String.raw`B`}</M> of smaller dimension&rdquo;. Choose{' '}
          <M>{String.raw`x \in \fn - \fn^2`}</M>, so <M>{String.raw`B/x`}</M> is a regular local ring
          of dimension <M>{String.raw`\dim B - 1`}</M> . Then
        </p>
        <MD>{String.raw`\begin{array}{rcll}
\dim A/xA & \le & \dim B/(x) + \dim A/\fn A & \text{(Key Exercise 11.4.A)} \\[2pt]
 & = & \dim B - 1 + \dim A/\fn A & \text{(Krull's Principal Ideal Theorem 11.3.3)} \\[2pt]
 & = & \dim A - 1 & \text{(by hypothesis of Theorem 26.2.10).}
\end{array}`}</MD>
        <p>
          By Krull&rsquo;s Principal Ideal Theorem 11.3.3,{' '}
          <M>{String.raw`\dim A/xA \ge \dim A - 1`}</M>, so we have{' '}
          <M>{String.raw`\dim A/xA = \dim B/(x) + \dim A/\fn A = \dim A - 1`}</M>. By Exercise
          26.2.D, <M>{String.raw`A/xA`}</M> is a Cohen-Macaulay ring, and <M>{String.raw`x`}</M> is a
          non-zerodivisor on <M>{String.raw`A`}</M>. The inductive hypothesis then applies to{' '}
          <M>{String.raw`(B/(x), \fn) \to (A/xA, \fm)`}</M>, so <M>{String.raw`A/xA`}</M> is flat
          over <M>{String.raw`B/(x)`}</M>. Then by the local slicing criterion for flatness (
          <Ref to="/ch24#n24.6.5">Theorem 24.6.5</Ref>), <M>{String.raw`B \to A`}</M> is flat, as
          desired.
        </p>
      </Proof>

      <Theorem num="26.2.11" title="Miracle Flatness Theorem">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
          <C id="morphism-of-schemes">morphism</C> of equidimensional{' '}
          <C id="finite-type">finite type</C> <M>{String.raw`k`}</M>-schemes, where{' '}
          <M>{String.raw`X`}</M> is Cohen-Macaulay, <M>{String.raw`Y`}</M> is{' '}
          regular, and the fibers of <M>{String.raw`\pi`}</M> have
          dimension <M>{String.raw`\dim X - \dim Y`}</M>. Then <M>{String.raw`\pi`}</M> is flat.
        </p>
      </Theorem>

      <Expand kind="widget" title="Why constant fiber dimension is enough">
        <p>
          Flatness is usually checked by a homological computation; here it is bought with a
          dimension count. Watch the family <M>{String.raw`xy = t`}</M>: the fibers degenerate
          badly — a smooth conic breaks into two lines — but they never change dimension, and that is
          all the theorem asks. Break the dimension count instead, and flatness goes with it.
        </p>
        <MiracleFlatnessWidget />
      </Expand>

      <Exercise num="26.2.F">
        <p>
          Prove the Miracle Flatness Theorem 26.2.11. (Do not forget that schemes usually have
          non-closed points!)
        </p>
      </Exercise>

      <p>
        The geometric situation in the Miracle Flatness Theorem 26.2.11 is part of the following
        pretty package.
      </p>

      <Exercise num="26.2.G">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a map of locally finite type{' '}
          <M>{String.raw`k`}</M>-schemes, where both <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are equidimensional, and <M>{String.raw`Y`}</M> is regular. Show
          that if any two of the following hold, then the third does as well:
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <span className="mr-2 font-medium">(i)</span>
            <M>{String.raw`\pi`}</M> is flat of relative dimension{' '}
            <M>{String.raw`\dim X - \dim Y`}</M>.
          </li>
          <li>
            <span className="mr-2 font-medium">(ii)</span>
            <M>{String.raw`X`}</M> is Cohen-Macaulay.
          </li>
          <li>
            <span className="mr-2 font-medium">(iii)</span>
            Every fiber <M>{String.raw`X_y`}</M> is Cohen-Macaulay of pure dimension{' '}
            <M>{String.raw`\dim X - \dim Y`}</M>.
          </li>
        </ol>
        <p>
          Hint: if <M>{String.raw`\phi \colon B \to A`}</M> is a flat ring map, then{' '}
          <M>{String.raw`\phi`}</M> sends non-zerodivisors to non-zerodivisors (
          <Ref to="/ch24#s24.2">Observation 24.2.2</Ref>).
        </p>
      </Exercise>

      <Expand kind="widget" title="Any two give the third">
        <p>
          Flatness, Cohen-Macaulayness of the total space, and Cohen-Macaulayness of the fibers form
          a three-way interlock over a regular base. Switch any two on and the third is determined —
          which is what makes Example 26.2.12 work in either direction.
        </p>
        <TwoOutOfThreeWidget />
      </Expand>

      <p>
        The statement of Exercise 26.2.G can be improved, at the expense of killing the symmetry. In
        the implication (ii) and (iii) imply (i), the Cohen-Macaulay hypotheses in (iii) are not
        needed.
      </p>

      <p>
        <RunIn>26.2.12. Example.</RunIn> As an example of Exercise 26.2.G in action, we consider the
        example of two planes meeting a point, continuing the notation of Exercise 26.1.G. Consider
        the morphism <M>{String.raw`\pi \colon X \to Y := \A^2`}</M> given by{' '}
        <M>{String.raw`(w - y, x - z)`}</M>. Then <M>{String.raw`Y`}</M> is regular (by the
        Smoothness-Regularity Comparison Theorem{' '}
        <Ref to="/ch12#n12.2.10">12.2.10(b)</Ref>). But <M>{String.raw`X`}</M> is not Cohen-Macaulay
        (Exercise 26.1.G) and <M>{String.raw`\pi`}</M> is not flat (
        <Ref to="/ch24#n24.4.I">Exercise 24.4.I</Ref>), so by Exercise 26.2.G, you can use either of
        these to prove the other.
      </p>

      <Expand kind="widget" title="Watch the fiber length jump">
        <p>
          Here is the failure, made visible. Over a general point of{' '}
          <M>{String.raw`Y = \A^2`}</M> the fiber is two reduced points, one on each plane. Over the
          origin the two points collide and the fiber acquires an extra unit of length. Flatness over
          a reduced base forbids exactly that, so <M>{String.raw`\pi`}</M> is not flat — and by
          Exercise 26.2.G this is the same statement as <M>{String.raw`X`}</M> not being
          Cohen-Macaulay.
        </p>
        <FiberJumpWidget />
      </Expand>

      <p>
        <RunIn>26.2.13. Fancy properties of Cohen-Macaulayness.</RunIn>
      </p>
      <p>
        We mention a few additional properties of Cohen-Macaulayness without proof. They are worth
        seeing, but we will not use them.
      </p>
      <p>
        If <M>{String.raw`X`}</M> is a locally Noetherian scheme, the locus of Cohen-Macaulay points
        is open, see <Cite k="Mat2" at="Thm 24.5" /> (and also{' '}
        <Cite k="Stacks" at="tag 00RD" />). In particular:
      </p>

      <p>
        <RunIn>26.2.14. Fact (cf. Fact 12.8.5).</RunIn> — <em>Any{' '}
        <C id="localization">localization</C> of a Cohen-Macaulay Noetherian local ring at a prime
        ideal is also Cohen-Macaulay.</em>
      </p>

      <p>
        (See <Cite k="Stacks" at="tag 00NB" />, <Cite k="E" at="Prop. 18.8" />,{' '}
        <Cite k="Mat2" at="Thm. 17.3(iii)" />, or <Cite k="Mat1" at="Thm. 30" /> for a direct
        proof.) In particular, for <C id="quasicompact">quasicompact</C> schemes,
        Cohen-Macaulayness may be checked at <C id="closed-point">closed points</C>. The fact that
        Cohen-Macaulayness is preserved by localization can be used to quickly show that
        Cohen-Macaulay local rings are <C id="catenary">catenary</C> (see{' '}
        <Cite k="E" at="Cor. 18.10" />, <Cite k="Mat1" at="Thm. 31(ii)" />, or{' '}
        <Cite k="Mat2" at="Thm. 17.9" />). A ring <M>{String.raw`A`}</M> is Cohen-Macaulay if and
        only if <M>{String.raw`A[x]`}</M> is Cohen-Macaulay (<Cite k="E" at="Prop 18.9" />,{' '}
        <Cite k="Mat2" at="Thm 17.7" />, <Cite k="Mat1" at="Thm. 33" />), if and only{' '}
        <M>{String.raw`A[[x]]`}</M> is <Cite k="Mat2" at="p. 137" />. A local ring is
        Cohen-Macaulay if and only if its <C id="completion">completion</C> is Cohen-Macaulay (
        <Cite k="E" at="Prop. 18.8" />, <Cite k="Mat2" at="Thm 17.5" />).
      </p>
    </Section>
  )
}
