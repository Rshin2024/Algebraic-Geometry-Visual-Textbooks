import {
  Section, M, MD, EqTag, C, Expand, Exercise, Proposition, Fig, Ref, Cite, RunIn,
} from '@/ui'
import {
  DegreeLadderWidget, EllipticDoubleCoverWidget, CrossRatioWidget, JLineWidget,
  WeierstrassWidget, ProjectionWidget, GroupLawWidget,
} from './widgets'

export default function S1909() {
  return (
    <Section num="19.9" title="Curves of genus 1">
      <p>
        Finally, we come to the very rich case of curves of genus 1. We will present the theory by
        discussing interesting things about line bundles of steadily increasing degree.
      </p>

      <p id="n19.9.1">
        <RunIn>19.9.1. <em>Line bundles of degree 0.</em></RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`C`}</M> is a genus 1 curve. Then{' '}
        <M>{String.raw`\deg \omega_C = 2g-2 = 0`}</M> and{' '}
        <M>{String.raw`h^0(C, \omega_C) = g = 1`}</M> (by Exercise 19.2.A). But the only degree 0
        invertible sheaf with a section is the <C id="structure-sheaf">structure sheaf</C>{' '}
        (§19.2.4), so we conclude that <M>{String.raw`\omega_C \iso \sO_C`}</M>. (If you know that
        complex genus 1 curves are of the form <M>{String.raw`\C`}</M> modulo a lattice, and{' '}
        <Ref to="/ch18#n18.5.2">Miracle 18.5.2</Ref> that the sheaf of{' '}
        <C id="differential">differentials</C> is dualizing, then you might not be surprised.)
      </p>

      <p>
        We move on to line bundles of higher degree. Next, note that if{' '}
        <M>{String.raw`\deg \sL > 0`}</M>, then Riemann-Roch and Serre duality (19.2.5.1) give
      </p>

      <MD>{String.raw`h^0(C, \sL) = \deg \sL - g + 1 = \deg \sL.`}</MD>

      <Expand kind="widget" title="The whole of §19.9, one degree at a time">
        <p>
          Because <M>{String.raw`\omega_C`}</M> is trivial, Riemann–Roch on a genus 1 curve says
          simply <M>{String.raw`h^0 = \deg`}</M>. Each rung of the ladder — degree 0, 1, 2, 3, 4 —
          gives a different piece of the theory, and each is a consequence of just that formula plus
          the thresholds <M>{String.raw`2g = 2`}</M> and <M>{String.raw`2g+1 = 3`}</M>.
        </p>
        <DegreeLadderWidget />
      </Expand>

      <p id="n19.9.2">
        <RunIn>19.9.2. <em>Line bundles of degree 1.</em></RunIn>
      </p>

      <p>
        Each degree 1 (<M>{String.raw`k`}</M>-valued) point <M>{String.raw`q`}</M> determines a line
        bundle <M>{String.raw`\sO(q)`}</M>, and two distinct points determine two distinct line
        bundles (as a degree 1 line bundle has only one section, up to scalar multiples).
        Conversely, any degree 1 line bundle <M>{String.raw`\sL`}</M> is of the form{' '}
        <M>{String.raw`\sO(q)`}</M> (as <M>{String.raw`\sL`}</M> has a section — then just take its
        divisor of zeros).
      </p>

      <p>
        Thus we have a canonical bijection between degree 1 line bundles and degree 1 (closed)
        points. (If <M>{String.raw`k`}</M> is algebraically closed, as all closed points have residue
        field <M>{String.raw`k`}</M>, this means that we have a canonical bijection between degree 1
        line bundles and closed points.)
      </p>

      <p>
        Define an <strong>elliptic curve</strong> to be a genus 1 curve <M>{String.raw`E`}</M> with
        a choice of <M>{String.raw`k`}</M>-valued point <M>{String.raw`p`}</M>. The choice of this
        point should always be considered part of the definition of an elliptic curve — &ldquo;
        elliptic curve&rdquo; is not a synonym for &ldquo;genus 1 curve&rdquo;. (Note: a genus 1
        curve need not have any <M>{String.raw`k`}</M>-valued points at all! For example, the genus
        1 curve &ldquo;compactifying&rdquo; <M>{String.raw`y^2 = -x^4 - 1`}</M> in{' '}
        <M>{String.raw`\A^2_\Q`}</M> has no <M>{String.raw`\R`}</M>-points, and hence no{' '}
        <M>{String.raw`\Q`}</M>-points. Of course, if{' '}
        <M>{String.raw`k = \overline{k}`}</M>, then any closed point is{' '}
        <M>{String.raw`k`}</M>-valued, by the{' '}
        <Ref to="/ch03#n3.2.4"><C id="nullstellensatz">Nullstellensatz</C> 3.2.4</Ref>.) We will
        often denote elliptic curves by <M>{String.raw`E`}</M> rather than{' '}
        <M>{String.raw`C`}</M>.
      </p>

      <p>
        If <M>{String.raw`(E, p)`}</M> is an elliptic curve, then there is a canonical bijection
        between the set of degree 0 invertible sheaves (up to isomorphism) and the set of degree 1
        points of <M>{String.raw`E`}</M>: simply the twist the degree 1 line bundles by{' '}
        <M>{String.raw`\sO(-p)`}</M>. Explicitly, the bijection is given by
      </p>

      <MD>{String.raw`\begin{array}{ccc}
\sL & \longmapsto & \div(\sL(p)) \\[8pt]
\sO(q-p) & \mathrel{\mid\!\!\longleftarrow} & q
\end{array}`}</MD>

      <p>
        But the degree 0 invertible sheaves form a group (under tensor product), so we have proved:
      </p>

      <Proposition num="19.9.3" title="the group law on the degree 1 points of an elliptic curve">
        <p>
          <em>
            The above bijection defines an abelian group structure on the degree 1 points of an
            elliptic curve, where <M>{String.raw`p`}</M> is the identity.
          </em>
        </p>
      </Proposition>

      <p>
        From now on, we will identify closed points of <M>{String.raw`E`}</M> with degree 0
        invertible sheaves on <M>{String.raw`E`}</M> without comment.
      </p>

      <p>
        For those familiar with the complex analytic picture, this is not surprising:{' '}
        <M>{String.raw`E`}</M> is isomorphic to the complex numbers modulo a lattice:{' '}
        <M>{String.raw`E \iso \C/\Lambda`}</M>. (We haven&rsquo;t shown this, of course.)
      </p>

      <p>
        Proposition 19.9.3 is currently just a bijection of sets. Given that <M>{String.raw`E`}</M>{' '}
        has a much richer structure (it has a <C id="generic-point">generic point</C>, and the
        structure of a variety), this is a sign that there should be a way of defining some{' '}
        <em>scheme</em> <C id="picard-group"><M>{String.raw`\Pic^0(E)`}</M></C>, and that this
        should be an isomorphism of schemes. We will soon show (Theorem 19.10.4) that this group
        structure on the degree 1 points of <M>{String.raw`E`}</M> comes from a group variety
        structure on <M>{String.raw`E`}</M>.
      </p>

      <p id="n19.9.4">
        <RunIn>19.9.4. <em>Aside: The Mordell-Weil Theorem, group, and rank.</em></RunIn> This is a
        good excuse to mention the <em><C id="mordell-weil-theorem">Mordell-Weil Theorem</C></em>:
        for any elliptic curve <M>{String.raw`E`}</M> over <M>{String.raw`\Q`}</M>, the{' '}
        <M>{String.raw`\Q`}</M>-points of <M>{String.raw`E`}</M> form a{' '}
        <em>finitely generated</em> abelian group, often called the{' '}
        <em>Mordell-Weil group</em>. By the classification of finitely generated abelian groups (a
        special case of the classification of finitely generated modules over a{' '}
        <C id="principal-ideal-domain">principal ideal domain</C>,{' '}
        <Ref to="/ch12#n12.5.14">Remark 12.5.14</Ref>), the <M>{String.raw`\Q`}</M>-points are a
        direct sum of a torsion part, and of a free <M>{String.raw`\Z`}</M>-module. The rank of the{' '}
        <M>{String.raw`\Z`}</M>-module is called the <em>Mordell-Weil rank</em>.
      </p>

      <p id="n19.9.5">
        <RunIn>19.9.5. <em>Line bundles of degree 2 (see Figure 19.4).</em></RunIn>
      </p>

      <p>
        Note that <M>{String.raw`\sO_E(2p)`}</M> has 2 sections, so <M>{String.raw`E`}</M> admits a
        double cover of <M>{String.raw`\P^1`}</M> (Exercise 19.5.B). One of the ramification points
        is <M>{String.raw`p`}</M>: one of the sections of <M>{String.raw`\sO_E(2p)`}</M> vanishes at{' '}
        <M>{String.raw`p`}</M> to order 2, so there is a point of <M>{String.raw`\P^1`}</M> whose
        preimage consists of <M>{String.raw`p`}</M> (with multiplicity 2). Assume now that{' '}
        <M>{String.raw`k = \overline{k}`}</M> and{' '}
        <M>{String.raw`\operatorname{char} k \neq 2`}</M>, so we can use the hyperelliptic
        Riemann-Hurwitz formula (Theorem 19.5.1), which implies that <M>{String.raw`E`}</M> has 4
        ramification points (<M>{String.raw`p`}</M> and three others). Conversely, given 4 points in{' '}
        <M>{String.raw`\P^1`}</M>, there exists a unique double cover branched at those 4 points
        (Proposition 19.5.2). Thus elliptic curves correspond to 4 distinct points in{' '}
        <M>{String.raw`\P^1`}</M>, where one is marked <M>{String.raw`p`}</M>, up to automorphisms
        of <M>{String.raw`\P^1`}</M>. Equivalently, by placing <M>{String.raw`p`}</M> at{' '}
        <M>{String.raw`\infty`}</M>, elliptic curves correspond to 3 points in{' '}
        <M>{String.raw`\A^1`}</M>, up to affine maps <M>{String.raw`x \mapsto ax + b`}</M>.
      </p>

      <Fig id="19.4" />

      <Expand kind="widget" title="Move the three branch points and watch the fibres">
        <p>
          Four branch points, one of them marked; the other three are the nonzero 2-torsion of the
          group law. Slide them around and every vertical line still meets the curve twice, except
          exactly over a branch point.
        </p>
        <EllipticDoubleCoverWidget />
      </Expand>

      <Exercise num="19.9.A">
        <p>
          Show that the other three ramification points are precisely the (non-identity) 2-torsion
          points in the group law. (Hint: if one of the points is <M>{String.raw`q`}</M>, show that{' '}
          <M>{String.raw`\sO(2q) \iso \sO(2p)`}</M>, but <M>{String.raw`\sO(q)`}</M> is not
          congruent to <M>{String.raw`\sO(p)`}</M>.)
        </p>
      </Exercise>

      <p>
        Thus (if <M>{String.raw`\operatorname{char} k \neq 2`}</M> and{' '}
        <M>{String.raw`k = \overline{k}`}</M>) every elliptic curve has precisely four 2-torsion
        points. If you are familiar with the complex picture{' '}
        <M>{String.raw`E \iso \C/\Lambda`}</M>, this isn&rsquo;t surprising.
      </p>

      <p id="n19.9.6">
        <RunIn>19.9.6. <em>Follow-up remark.</em></RunIn> An elliptic curve with{' '}
        <em>full <C id="level-structure">level <M>{String.raw`n`}</M> structure</C></em> is an
        elliptic curve with an isomorphism of its <M>{String.raw`n`}</M>-torsion points with{' '}
        <M>{String.raw`(\Z/n)^2`}</M>. (This notion has problems if <M>{String.raw`n`}</M> is
        divisible by <M>{String.raw`\operatorname{char} k`}</M>.) Thus an elliptic curve with{' '}
        <em>full level 2 structure</em> is the same thing as an elliptic curve with an ordering of
        the three other branch points in its degree 2 cover description. Thus (if{' '}
        <M>{String.raw`k = \overline{k}`}</M>) these objects are parametrized by the{' '}
        <M>{String.raw`\lambda`}</M>-line, which we discuss below.
      </p>

      <p>
        <em>Follow-up to the follow-up.</em> There is a notion of moduli spaces of elliptic curves
        with full level <M>{String.raw`n`}</M> structure. Such moduli spaces are smooth curves
        (where this is interpreted appropriately — they are stacks), and have smooth
        compactifications. A <em>weight <M>{String.raw`k`}</M> level <M>{String.raw`n`}</M>{' '}
        <C id="modular-form">modular form</C></em> is a section of{' '}
        <M>{String.raw`\omega_M^{\otimes k}`}</M> where <M>{String.raw`\omega_M`}</M> is the
        dualizing (or canonical) sheaf of this moduli space (&ldquo;modular curve&rdquo;).
      </p>

      <p id="n19.9.7">
        <RunIn>19.9.7. <em>The cross-ratio and the j-invariant.</em></RunIn> (We maintain the
        assumption that <M>{String.raw`k`}</M> is algebraically closed and characteristic not 2.) If
        the three other points are temporarily labeled <M>{String.raw`q_1, q_2, q_3`}</M>, there is
        a unique automorphism of <M>{String.raw`\P^1`}</M> taking{' '}
        <M>{String.raw`p, q_1, q_2`}</M> to <M>{String.raw`(\infty, 0, 1)`}</M> respectively (as{' '}
        <M>{String.raw`\Aut \P^1`}</M> is three-transitive,{' '}
        <Ref to="/ch16#n16.4.C">Exercise 16.4.C</Ref>). Suppose that <M>{String.raw`q_3`}</M> is
        taken to some number <M>{String.raw`\lambda`}</M> under this map, where necessarily{' '}
        <M>{String.raw`\lambda \neq 0, 1, \infty`}</M>.
      </p>

      <p>
        The value <M>{String.raw`\lambda`}</M> is called the{' '}
        <strong><C id="cross-ratio">cross-ratio</C></strong> of the four points{' '}
        <M>{String.raw`(p, q_1, q_2, q_3)`}</M> of <M>{String.raw`\P^1`}</M> (first defined by W.
        Clifford, but implicitly known since the time of classical Greece).
      </p>

      <Exercise num="19.9.B">
        <p>
          Show that isomorphism classes of four ordered distinct (closed) points on{' '}
          <M>{String.raw`\P^1`}</M> (over an algebraically closed field <M>{String.raw`k`}</M>), up
          to projective equivalence (automorphisms of <M>{String.raw`\P^1`}</M>), are classified by
          the cross-ratio.
        </p>
      </Exercise>

      <p>
        We have not defined the notion of <em>moduli space</em>, but the previous exercise
        illustrates the fact that <M>{String.raw`\P^1 - \{0, 1, \infty\}`}</M> (the image of the
        cross-ratio map) is the moduli space for four ordered distinct points of{' '}
        <M>{String.raw`\P^1`}</M> up to projective equivalence.
      </p>

      <p>Notice:</p>

      <ul className="ml-6 list-disc space-y-1">
        <li>
          If we had instead sent <M>{String.raw`p, q_2, q_1`}</M> to{' '}
          <M>{String.raw`(\infty, 0, 1)`}</M>, then <M>{String.raw`q_3`}</M> would have been sent to{' '}
          <M>{String.raw`1 - \lambda`}</M>.
        </li>
        <li>
          If we had instead sent <M>{String.raw`p, q_1, q_3`}</M> to{' '}
          <M>{String.raw`(\infty, 0, 1)`}</M>, then <M>{String.raw`q_2`}</M> would have been sent to{' '}
          <M>{String.raw`1/\lambda`}</M>.
        </li>
        <li>
          If we had instead sent <M>{String.raw`p, q_3, q_1`}</M> to{' '}
          <M>{String.raw`(\infty, 0, 1)`}</M>, then <M>{String.raw`q_2`}</M> would have been sent to{' '}
          <M>{String.raw`1 - 1/\lambda = (\lambda-1)/\lambda`}</M>.
        </li>
        <li>
          If we had instead sent <M>{String.raw`p, q_2, q_3`}</M> to{' '}
          <M>{String.raw`(\infty, 0, 1)`}</M>, then <M>{String.raw`q_1`}</M> would have been sent to{' '}
          <M>{String.raw`1/(1-\lambda)`}</M>.
        </li>
        <li>
          If we had instead sent <M>{String.raw`p, q_3, q_2`}</M> to{' '}
          <M>{String.raw`(\infty, 0, 1)`}</M>, then <M>{String.raw`q_1`}</M> would have been sent to{' '}
          <M>{String.raw`1 - 1/(1-\lambda) = \lambda/(\lambda-1)`}</M>.
        </li>
      </ul>

      <p>
        Thus these six values (which correspond to <M>{String.raw`S_3`}</M>, the symmetric group
        permuting <M>{String.raw`q_1`}</M>, <M>{String.raw`q_2`}</M>, and{' '}
        <M>{String.raw`q_3`}</M>) yield the same elliptic curve, and this elliptic curve will (upon
        choosing an ordering of the other 3 branch points) yield one of these six values.
      </p>

      <p>
        This is fairly satisfactory already. To check if two elliptic curves{' '}
        <M>{String.raw`(E, p)`}</M>, <M>{String.raw`(E', p')`}</M> over{' '}
        <M>{String.raw`k = \overline{k}`}</M> are isomorphic, we write both as double covers of{' '}
        <M>{String.raw`\P^1`}</M> ramified at <M>{String.raw`p`}</M> and{' '}
        <M>{String.raw`p'`}</M> respectively, then order the remaining branch points, then compute
        their respective <M>{String.raw`\lambda`}</M>&rsquo;s (say <M>{String.raw`\lambda`}</M> and{' '}
        <M>{String.raw`\lambda'`}</M> respectively), and see if they are related by one of the six
        expressions above:
      </p>

      <EqTag tag="19.9.7.1">{String.raw`\lambda' = \lambda,\ 1/\lambda,\ 1-\lambda,\ 1/(1-\lambda),\ (\lambda-1)/\lambda, \text{ or } \lambda/(\lambda-1).`}</EqTag>

      <Expand kind="widget" title="Turn the S₃-action on λ">
        <p>
          Six orderings of the three unmarked branch points, six values of{' '}
          <M>{String.raw`\lambda`}</M>, one curve. Slide <M>{String.raw`\lambda`}</M> and watch the
          orbit move; then check by hand that the product of the six is 1 and the sum is 3 — which
          is exactly why neither can serve as an invariant.
        </p>
        <CrossRatioWidget />
      </Expand>

      <p>
        It would be far more convenient if, instead of a &ldquo;six-valued invariant&rdquo;{' '}
        <M>{String.raw`\lambda`}</M>, there were a single invariant (let&rsquo;s call it{' '}
        <M>{String.raw`j`}</M>), such that <M>{String.raw`j(\lambda) = j(\lambda')`}</M> if and only
        if one of the equalities of (19.9.7.1) holds. This j-function should presumably be
        algebraic, so it would give a map <M>{String.raw`j`}</M> from the{' '}
        <M>{String.raw`\lambda`}</M>-line <M>{String.raw`\A^1 - \{0, 1\}`}</M> to the{' '}
        <M>{String.raw`\A^1`}</M>. By the{' '}
        <Ref to="/ch16#n16.5.1">Curve-to-Projective Extension Theorem 16.5.1</Ref>, this would
        extend to a morphism <M>{String.raw`j \colon \P^1 \to \P^1`}</M>. By{' '}
        <Ref to="/ch17#n17.4.D">Exercise 17.4.D</Ref>, because this is (for most{' '}
        <M>{String.raw`\lambda`}</M>) a 6-to-1 map, the degree of this cover is 6 (or more
        correctly, at least 6).
      </p>

      <p>
        We can make this dream more precise as follows. The elliptic curves over{' '}
        <M>{String.raw`k`}</M> correspond to <M>{String.raw`k`}</M>-valued points of{' '}
        <M>{String.raw`\P^1 - \{0, 1, \infty\}`}</M>, modulo the action of{' '}
        <M>{String.raw`S_3`}</M> on <M>{String.raw`\lambda`}</M> given above. Consider the subfield{' '}
        <M>{String.raw`K`}</M> of <M>{String.raw`k(\lambda)`}</M> fixed by{' '}
        <M>{String.raw`S_3`}</M>. Then the extension <M>{String.raw`k(\lambda)/K`}</M> is
        necessarily Galois (see for example <Cite k="DF" at="§14.2, Thm. 9" />), and degree 6. We
        are hoping that this subfield is of the form <M>{String.raw`k(j)`}</M>, and if so, we would
        obtain the j-map <M>{String.raw`\P^1 \to \P^1`}</M> as described above. One could show that{' '}
        <M>{String.raw`K`}</M> is finitely generated over <M>{String.raw`k`}</M>, and then invoke
        Lüroth&rsquo;s Theorem, which we will soon prove in{' '}
        <Ref to="/ch21#n21.7.6">Example 21.7.6</Ref>; but we won&rsquo;t need this.
      </p>

      <p>
        Instead, we will just hunt for such a <M>{String.raw`j`}</M>. Note that{' '}
        <M>{String.raw`\lambda`}</M> should satisfy a sextic polynomial over{' '}
        <M>{String.raw`k(\lambda)`}</M> (or more precisely given what we know right now, a
        polynomial of degree <em>at least</em> six), as for each j-invariant, there are six values of{' '}
        <M>{String.raw`\lambda`}</M> in general.
      </p>

      <p>
        As you are undoubtedly aware, there <em>is</em> such a j-invariant. Here is the formula for
        the j-invariant that everyone uses:
      </p>

      <EqTag tag="19.9.7.2">{String.raw`j = 2^8 \frac{(\lambda^2 - \lambda + 1)^3}{\lambda^2(\lambda-1)^2}.`}</EqTag>

      <p>
        You can readily check that{' '}
        <M>{String.raw`j(\lambda) = j(1/\lambda) = j(1-\lambda) = \cdots`}</M>, and that as{' '}
        <M>{String.raw`j`}</M> (in lowest terms) has a degree 6 numerator and degree{' '}
        <M>{String.raw`< 6`}</M> denominator, <M>{String.raw`j`}</M> indeeds determines a degree 6
        map from <M>{String.raw`\P^1`}</M> (with coordinate <M>{String.raw`\lambda`}</M>) to{' '}
        <M>{String.raw`\P^1`}</M> (with coordinate <M>{String.raw`j`}</M>). But this
        complicated-looking formula begs the question: where did this formula come from? How did
        someone think of it? We will largely answer this, but we will ignore the{' '}
        <M>{String.raw`2^8`}</M>. This, as you might imagine, arises from characteristic 2 issues,
        and in order to invoke the results of §19.5 we have been assuming{' '}
        <M>{String.raw`\operatorname{char} k \neq 2`}</M>. (To see why the{' '}
        <M>{String.raw`2^8`}</M> is forced upon us by characteristic 2, see{' '}
        <Cite k="De" at="p. 64" />. From a different, complex-analytic, point of view, the{' '}
        <M>{String.raw`2^8`}</M> comes from the fact that the q-expansion of{' '}
        <M>{String.raw`j`}</M> begins <M>{String.raw`j = q^{-1} + 744 + \cdots`}</M>: the{' '}
        <M>{String.raw`q^{-1}`}</M> term has coefficient 1; see{' '}
        <Cite k="Se5" at="p. 90, Rem. 2" />. These seemingly different explanations are related by
        the theory of the Tate curve, see <Cite k="Si2" at="Thm. V.3.1" />.)
      </p>

      <p>
        Rather than using the formula handed to us, let&rsquo;s try to guess what{' '}
        <M>{String.raw`j`}</M> is. We won&rsquo;t expect to get the same formula as (19.9.7.2), but
        our answer should differ by an automorphism of the j-line (<M>{String.raw`\P^1`}</M>) — we
        will get <M>{String.raw`j' = (aj+b)/(cj+d)`}</M> for some <M>{String.raw`a`}</M>,{' '}
        <M>{String.raw`b`}</M>, <M>{String.raw`c`}</M>, <M>{String.raw`d`}</M> (
        <Ref to="/ch16#n16.4.B">Exercise 16.4.B</Ref>).
      </p>

      <p>
        We are looking for some <M>{String.raw`j'(\lambda)`}</M> such that{' '}
        <M>{String.raw`j'(\lambda) = j'(1/\lambda) = \cdots`}</M>. Hence we want some expression in{' '}
        <M>{String.raw`\lambda`}</M> that is invariant under this{' '}
        <M>{String.raw`S_3`}</M>-action. A first possibility would be to take the product of the six
        numbers
      </p>

      <MD>{String.raw`\lambda \cdot (1-\lambda) \cdot \frac{1}{\lambda} \cdot \frac{\lambda-1}{\lambda} \cdot \frac{1}{1-\lambda} \cdot \frac{\lambda}{\lambda-1}`}</MD>

      <p>This is silly, as the product is obviously 1.</p>

      <p>A better idea is to add them all together:</p>

      <MD>{String.raw`\lambda + (1-\lambda) + \frac{1}{\lambda} + \frac{\lambda-1}{\lambda} + \frac{1}{1-\lambda} + \frac{\lambda}{\lambda-1}`}</MD>

      <p>
        This also doesn&rsquo;t work, as they add to 3 — the six terms come in pairs adding to 1.
      </p>

      <p>
        (Another reason you might realize this can&rsquo;t work: if you look at the sum, you will
        realize that you will get something of the form &ldquo;degree at most 3&rdquo; divided by
        &ldquo;degree at most 2&rdquo;. Then if <M>{String.raw`j' = p(\lambda)/q(\lambda)`}</M>,
        then <M>{String.raw`\lambda`}</M> is a root of a cubic over <M>{String.raw`j`}</M>. But we
        said that <M>{String.raw`\lambda`}</M> should satisfy a sextic over{' '}
        <M>{String.raw`j'`}</M>. The only way we avoid a contradiction is if{' '}
        <M>{String.raw`j' \in k`}</M>.)
      </p>

      <p>
        But you will undoubtedly have another idea immediately. One good idea is to take the second
        symmetric function in the six roots. An equivalent one that is easier to do by hand is to
        add up the squares of the six terms. Even before doing the calculation, we can see that this
        will work: it will clearly produce a fraction whose numerator and denominator have degree at
        most 6, and it is not constant, as when <M>{String.raw`\lambda`}</M> is some fixed small
        number (say <M>{String.raw`1/2`}</M>), the sum of squares is some small real number, while
        when <M>{String.raw`\lambda`}</M> is a large real number, the sum of squares will have to be
        some large real number (different from the value when{' '}
        <M>{String.raw`\lambda = 1/2`}</M>).
      </p>

      <p>
        When you add up the squares by hand (which is not hard), you will get
      </p>

      <MD>{String.raw`j' = \frac{2\lambda^6 - 6\lambda^5 + 9\lambda^4 - 8\lambda^3 + 9\lambda^2 - 6\lambda + 2}{\lambda^2(\lambda-1)^2}.`}</MD>

      <p>
        Indeed <M>{String.raw`k(j) \iso k(j')`}</M>: you can check (again by hand) that
      </p>

      <MD>{String.raw`2j/2^8 = \frac{2\lambda^6 - 6\lambda^5 + 12\lambda^4 - 14\lambda^3 + 12\lambda^2 - 6\lambda + 2}{\lambda^2(\lambda-1)^2}.`}</MD>

      <p>
        Thus <M>{String.raw`2j/2^8 - j' = 3`}</M>.
      </p>

      <Expand kind="widget" title="j as a six-to-one cover of the λ-line">
        <p>
          Drawing the graph of <M>{String.raw`j`}</M> makes the whole discussion visible at once: a
          horizontal line meets it six times, the six meeting points are the{' '}
          <M>{String.raw`S_3`}</M>-orbit, and the places where fewer than six appear are exactly the
          curves with extra automorphisms.
        </p>
        <JLineWidget />
      </Expand>

      <Exercise num="19.9.C">
        <p>
          Explain why genus 1 curves over an algebraically closed field of characteristic not 2 are
          classified (up to isomorphism) by j-invariant. (Caution: note that the problem says
          &ldquo;genus 1&rdquo;, not &ldquo;elliptic&rdquo;.)
        </p>
      </Exercise>

      <Exercise num="19.9.D">
        <p>
          Give (with proof) two elliptic curves over <M>{String.raw`\Q`}</M> with the same
          j-invariant that are not isomorphic. (Hint: §19.5.3.)
        </p>
      </Exercise>

      <p id="n19.9.8">
        <RunIn>19.9.8. <em>Line bundles of degree 3.</em></RunIn>
      </p>

      <p>
        In the discussion of degree 2 line bundles 19.9.5, we assumed{' '}
        <M>{String.raw`\operatorname{char} k \neq 2`}</M> and{' '}
        <M>{String.raw`k = \overline{k}`}</M>, in order to invoke the Riemann-Hurwitz formula. In
        this section, we will start with no assumptions, and add them as we need them. In this way,
        you will see what partial results hold with weaker assumptions.
      </p>

      <p>
        Consider the degree 3 invertible sheaf <M>{String.raw`\sO_E(3p)`}</M>. By Riemann-Roch
        (19.2.5.1), <M>{String.raw`h^0(E, \sO_E(3p)) = \deg(3p) - g + 1 = 3`}</M>. As{' '}
        <M>{String.raw`\deg E > 2g`}</M>, this gives a closed embedding (Remark 19.2.11 and Exercise
        19.2.D). Thus we have a closed embedding <M>{String.raw`E \into \P^2_k`}</M> as a cubic
        curve. Moreover, there is a line in <M>{String.raw`\P^2_k`}</M> meeting{' '}
        <M>{String.raw`E`}</M> at point <M>{String.raw`p`}</M> with multiplicity 3, corresponding to
        the section of <M>{String.raw`\sO(3p)`}</M> vanishing precisely at{' '}
        <M>{String.raw`p`}</M> with multiplicity 3. (A line in the plane meeting a smooth curve with
        multiplicity at least 2 is a <em>tangent line</em>, see{' '}
        <Ref to="/ch12#n12.3.2">Definition 12.3.2</Ref>. A line in the plane meeting a smooth curve
        with multiplicity at least 3 is said to be a <strong>flex line</strong>, and that point is a{' '}
        <strong>flex point</strong> or <strong><C id="flex">flex</C></strong> of the curve.) (See
        Figure 19.5.)
      </p>

      <Fig id="19.5" />

      <Expand kind="widget" title="Normalise the ten coefficients away, one at a time">
        <p>
          The Weierstrass form is what is left after four normalisations: put{' '}
          <M>{String.raw`p`}</M> at <M>{String.raw`[0,1,0]`}</M>, put its flex line at{' '}
          <M>{String.raw`z=0`}</M>, scale <M>{String.raw`x`}</M> and <M>{String.raw`z`}</M>, and
          complete the square and the cube in <M>{String.raw`y`}</M> and{' '}
          <M>{String.raw`x`}</M>. What survives is two parameters, and the discriminant{' '}
          <M>{String.raw`4a^3 + 27b^2`}</M> tells you when you still have a curve.
        </p>
        <WeierstrassWidget />
      </Expand>

      <p>
        Choose projective coordinates on <M>{String.raw`\P^2_k`}</M> so that{' '}
        <M>{String.raw`p`}</M> maps to <M>{String.raw`[0,1,0]`}</M>, and the flex line is the line
        at infinity <M>{String.raw`z = 0`}</M>. Then the cubic is of the following form:
      </p>

      <MD>{String.raw`\begin{array}{l}
?\,x^3 \quad + \quad 0\,x^2y \quad + \quad 0\,xy^2 \quad + \quad 0\,y^3 \\[10pt]
\quad + \quad ?\,x^2z \quad + \quad ?\,xyz \quad + \quad ?\,y^2z \qquad\qquad = \; 0 \\[10pt]
\qquad\quad + \quad ?\,xz^2 \quad + \quad ?\,yz^2 \\[10pt]
\qquad\qquad\quad + \quad ?\,z^3
\end{array}`}</MD>

      <p>
        The coefficient of <M>{String.raw`x^3`}</M> is not 0 (or else this cubic is divisible by{' '}
        <M>{String.raw`z`}</M>). Dividing the entire equation by this coefficient, we can assume
        that the coefficient of <M>{String.raw`x^3`}</M> is 1. The coefficient of{' '}
        <M>{String.raw`y^2z`}</M> is not 0 either (or else this cubic is singular at{' '}
        <M>{String.raw`x = z = 0`}</M>). We can scale <M>{String.raw`z`}</M> (i.e., replace{' '}
        <M>{String.raw`z`}</M> by a suitable multiple) so that the coefficient of{' '}
        <M>{String.raw`y^2z`}</M> is <M>{String.raw`-1`}</M>. If the characteristic of{' '}
        <M>{String.raw`k`}</M> is not 2, then we can then replace <M>{String.raw`y`}</M> by{' '}
        <M>{String.raw`y + ?x + ?z`}</M> so that the coefficients of <M>{String.raw`xyz`}</M> and{' '}
        <M>{String.raw`yz^2`}</M> are 0, and if the characteristic of <M>{String.raw`k`}</M> is not
        3, we can replace <M>{String.raw`x`}</M> by <M>{String.raw`x + ?z`}</M> so that the
        coefficient of <M>{String.raw`x^2z`}</M> is also 0. In conclusion, if{' '}
        <M>{String.raw`\operatorname{char} k \neq 2, 3`}</M>, the elliptic curve may be written as
      </p>

      <EqTag tag="19.9.8.1">{String.raw`y^2 z = x^3 + a x z^2 + b z^3.`}</EqTag>

      <p>
        This is called the{' '}
        <strong><C id="weierstrass-normal-form">Weierstrass normal form</C></strong> of the curve.
      </p>

      <p id="n19.9.9">
        <RunIn>19.9.9. <em>From the Weierstrass cubic to the double cover.</em></RunIn> We see the
        hyperelliptic (double cover) description of the curve by setting{' '}
        <M>{String.raw`z = 1`}</M>, or more precisely, by working in the distinguished open set{' '}
        <M>{String.raw`z \neq 0`}</M> and using inhomogeneous coordinates. Here is the geometric
        explanation of why the double cover description is visible in the cubic description. Project
        the cubic from <M>{String.raw`p = [0,1,0]`}</M> (see Figure 19.6). This is a map{' '}
        <M>{String.raw`E - p \to \P^1`}</M> (given by{' '}
        <M>{String.raw`[x, y, z] \dashrightarrow [x, z]`}</M>), and is basically the vertical
        projection of the cubic to the <M>{String.raw`x`}</M>-axis. (Figure 19.7 may help you
        visualize this.) By the{' '}
        <Ref to="/ch16#n16.5.1">Curve-to-Projective Extension Theorem 16.5.1</Ref>, the morphism{' '}
        <M>{String.raw`E - p \to \P^1`}</M> extends over <M>{String.raw`p`}</M>. If{' '}
        <M>{String.raw`\sL := \sO(3p)`}</M> is the line bundle giving the morphism{' '}
        <M>{String.raw`E \into \P^2`}</M> (via <Ref to="/ch16#n16.4.1">Theorem 16.4.1</Ref>{' '}
        describing maps to projective space in terms of line bundles), then the two sections{' '}
        <M>{String.raw`x`}</M> and <M>{String.raw`z`}</M> giving the map to{' '}
        <M>{String.raw`\P^1`}</M> vanish at <M>{String.raw`p`}</M> to order 1 and 3 respectively. To
        &ldquo;resolve&rdquo; the rational map into an honest morphism, we interpret{' '}
        <M>{String.raw`x`}</M> and <M>{String.raw`z`}</M> as sections of{' '}
        <M>{String.raw`\sL(-p) = \sO(2p)`}</M>, and now they generate a base-point-free linear
        series, and thus a morphism to <M>{String.raw`\P^1`}</M>. (You may be able to interpret this
        as implementing the proof of Theorem 16.4.1 in a different language.) A similar idea, applied
        to quartics rather than cubics, was used in Exercise 19.7.B.
      </p>

      <Fig id="19.6" />

      <Expand kind="widget" title="Project from p and get the double cover back">
        <p>
          Projection from the point at infinity is literally vertical projection of the affine
          cubic. Every vertical line hits the curve at <M>{String.raw`p`}</M> and two more points —
          which is exactly the statement that <M>{String.raw`\sO(2p)`}</M> gives the degree 2 map.
        </p>
        <ProjectionWidget />
      </Expand>

      <p>
        As a consequence, with a little sweat, we can compute the j-invariant as a function of{' '}
        <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M>:
      </p>

      <MD>{String.raw`j(a, b) = \frac{2^8 3^3 a^3}{4a^3 + 27 b^2}.`}</MD>

      <Exercise num="19.9.E">
        <p>
          Show that the flexes of the cubic are the 3-torsion points in the group{' '}
          <M>{String.raw`E`}</M>. (&ldquo;Flex&rdquo; was defined in §19.9.8: it is a point where
          the tangent line meets the curve with multiplicity at least 3 at that point. In fact, if{' '}
          <M>{String.raw`k`}</M> is algebraically closed and{' '}
          <M>{String.raw`\operatorname{char} k \neq 3`}</M>, there are nine of them. This won&rsquo;t
          be surprising if you are familiar with the complex story,{' '}
          <M>{String.raw`E \iso \C/\Lambda`}</M>.)
        </p>
      </Exercise>

      <p id="n19.9.10">
        <RunIn>19.9.10. <em>The group law, geometrically.</em></RunIn>
      </p>

      <p>
        The group law has a beautiful classical description in terms of the Weierstrass form.
        Consider Figure 19.7. In the Weierstrass coordinates, the origin <M>{String.raw`p`}</M> is
        the only point of <M>{String.raw`E`}</M> meeting the line at infinity (
        <M>{String.raw`z = 0`}</M>); in fact the line at infinity corresponds to the tautological
        section of <M>{String.raw`\sO(3p)`}</M>. If a line meets <M>{String.raw`E`}</M> at three
        points <M>{String.raw`p_1, p_2, p_3`}</M>, then
      </p>

      <MD>{String.raw`\sO(p_1 + p_2 + p_3) \iso \sO(3p)`}</MD>

      <p>
        from which (in the group law) <M>{String.raw`p_1 + p_2 + p_3 = 0`}</M>.
      </p>

      <p>
        Hence to find the inverse of a point <M>{String.raw`s`}</M>, we consider the intersection of{' '}
        <M>{String.raw`E`}</M> with the line <M>{String.raw`\overline{sp}`}</M>;{' '}
        <M>{String.raw`-s`}</M> is the third point of intersection. To find the sum of two points{' '}
        <M>{String.raw`q`}</M> and <M>{String.raw`r`}</M>, we consider the intersection of{' '}
        <M>{String.raw`E`}</M> with the line <M>{String.raw`\overline{qr}`}</M>, and call the third
        point <M>{String.raw`s`}</M>. We then compute <M>{String.raw`-s`}</M> by connecting{' '}
        <M>{String.raw`s`}</M> to <M>{String.raw`p`}</M>, obtaining{' '}
        <M>{String.raw`q + r`}</M>.
      </p>

      <Fig id="19.7" />

      <Expand kind="widget" title="Chord, then tangent: add two points yourself">
        <p>
          Pick <M>{String.raw`q`}</M> and <M>{String.raw`r`}</M>, draw the chord, find the third
          intersection <M>{String.raw`s`}</M>, then drop the vertical line (the line joining{' '}
          <M>{String.raw`s`}</M> to the point at infinity) to land on{' '}
          <M>{String.raw`q+r`}</M>. Every step is a consequence of{' '}
          <M>{String.raw`\sO(p_1+p_2+p_3) \iso \sO(3p)`}</M>.
        </p>
        <GroupLawWidget />
      </Expand>

      <p>
        We could give this description of a group law on a cubic curve in Weierstrass normal form to
        anyone familiar with the notion of projective space, and the notion of a group, but we would
        then have to prove that the construction we are giving indeed defines a group. In
        particular, we would have to prove associativity, which is not a priori clear. But in this
        case, we have already established that the degree 1 points form a group, by giving a
        bijection to <M>{String.raw`\Pic^0 E`}</M>, and we are merely interpreting the group law on{' '}
        <M>{String.raw`\Pic^0 E`}</M>.
      </p>

      <p>
        Note that this description works even in characteristic 2 and 3; we do not need the cubic to
        be in Weierstrass normal form, and we need only that <M>{String.raw`\sO(3p)`}</M> gives a
        closed embedding into <M>{String.raw`\P^2`}</M>.
      </p>

      <p id="n19.9.11">
        <RunIn>19.9.11. Degree 4 line bundles.</RunIn> You have probably forgotten that we began by
        studying line bundles degree by degree. The story doesn&rsquo;t stop in degree 3. In the
        same way that we showed that a canonically embedded nonhyperelliptic curve of genus 4 is the
        complete intersection in <M>{String.raw`\P^3_k`}</M> of a quadric surface and a cubic
        surface (§19.8), we can show the following.
      </p>

      <Exercise num="19.9.F">
        <p>
          Show that the complete linear series for <M>{String.raw`\sO(4p)`}</M> embeds{' '}
          <M>{String.raw`E`}</M> in <M>{String.raw`\P^3`}</M> as the complete intersection of two
          quadrics. Hint: Show the image of <M>{String.raw`E`}</M> is contained in at least 2
          linearly independent quadrics. Show that neither can be reducible, so they share no
          components. Use Bézout&rsquo;s Theorem (
          <Ref to="/ch18#n18.6.K">Exercise 18.6.K</Ref>) and{' '}
          <Ref to="/ch18#n18.6.F">Exercise 18.6.F</Ref>, as in §19.8.1.
        </p>
      </Exercise>

      <p>
        The beautiful structure doesn&rsquo;t stop with degree 4, but it gets more complicated. For
        example, the degree 5 embedding is not a complete intersection (of hypersurfaces), but is
        the complete intersection of <C id="grassmannian"><M>{String.raw`G(2,5)`}</M></C> under its{' '}
        <C id="plucker-embedding">Plücker embedding</C> with five hyperplanes (or perhaps better, a
        codimension 5 linear space). In seemingly different terminology, its equations are{' '}
        <M>{String.raw`4 \times 4`}</M> Pfaffians of a general <M>{String.raw`5 \times 5`}</M>{' '}
        skew-symmetric matrix of linear forms, although I won&rsquo;t say what this means.
      </p>
    </Section>
  )
}
