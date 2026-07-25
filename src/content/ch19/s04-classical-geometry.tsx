import {
  Section, M, MD, C, Expand, Exercise, Proposition, Corollary, Theorem, Proof, Fig, Ref, Cite, RunIn,
} from '@/ui'
import { PappusWidget, PascalWidget } from './widgets'

export default function S1904() {
  return (
    <Section num="19.4" title="Classical geometry arising from curves of positive genus">
      <p>
        We will use the following Proposition and Corollary later, and we take this as an excuse to
        revisit some very classical geometry from a modern standpoint.
      </p>

      <Proposition num="19.4.1">
        <p>
          <em>
            Recall our standing assumptions for this chapter (§19.2.1), that{' '}
            <M>{String.raw`C`}</M> is a projective, geometrically regular, geometrically integral
            curve over a field <M>{String.raw`k`}</M>. Suppose <M>{String.raw`C`}</M> is not
            isomorphic to <M>{String.raw`\P^1_k`}</M> (with no assumptions on the genus of{' '}
            <M>{String.raw`C`}</M>), and <M>{String.raw`\sL`}</M> is an invertible sheaf of degree
            1. Then <M>{String.raw`h^0(C, \sL) < 2`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          Otherwise, let <M>{String.raw`s_1`}</M> and <M>{String.raw`s_2`}</M> be two (independent)
          sections. As the divisor of zeros of <M>{String.raw`s_i`}</M> is the degree of{' '}
          <M>{String.raw`\sL`}</M>, each vanishes at a single point <M>{String.raw`p_i`}</M> (to
          order 1). But <M>{String.raw`p_1 \neq p_2`}</M> (or else{' '}
          <M>{String.raw`s_1/s_2`}</M> has no poles or zeros, i.e., is a constant function, so{' '}
          <M>{String.raw`s_1`}</M> and <M>{String.raw`s_2`}</M> are linearly dependent). Thus{' '}
          <M>{String.raw`s_1`}</M> and <M>{String.raw`s_2`}</M> generate a base-point-free linear
          series, so we have an induced morphism <M>{String.raw`C \to \P^1`}</M>. This is a finite
          degree 1 morphism from one regular curve to another (
          <Ref to="/ch17#n17.4.F">Exercise 17.4.F</Ref>), which hence induces a degree 1 extension
          of <C id="function-field">function fields</C>, i.e., an isomorphism of function fields,
          which means that the curves are isomorphic (cf.{' '}
          <Ref to="/ch17#n17.4.3">Theorem 17.4.3</Ref>). But we assumed that{' '}
          <M>{String.raw`C`}</M> is not isomorphic to <M>{String.raw`\P^1_k`}</M>, so we have a
          contradiction.
        </p>
      </Proof>

      <Corollary num="19.4.2">
        <p>
          <em>
            If <M>{String.raw`C`}</M> is a projective, geometrically regular, geometrically integral
            curve over <M>{String.raw`k`}</M>, not isomorphic to <M>{String.raw`\P^1_k`}</M> and{' '}
            <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> are degree 1 points, then{' '}
            <M>{String.raw`\sO_C(p) \iso \sO_C(q)`}</M> if and only if{' '}
            <M>{String.raw`p = q`}</M>.
          </em>
        </p>
      </Corollary>

      <Exercise num="19.4.A">
        <p>
          Show that if <M>{String.raw`k`}</M> is algebraically closed, then{' '}
          <M>{String.raw`C`}</M> has genus 0 if and only if all degree 0 line bundles are trivial.
        </p>
      </Exercise>

      <Exercise num="19.4.B">
        <p>
          Suppose <M>{String.raw`C`}</M> is a regular plane curve of degree{' '}
          <M>{String.raw`e > 2`}</M>, and <M>{String.raw`D_1`}</M> and <M>{String.raw`D_2`}</M> are
          two plane curves of the same degree <M>{String.raw`d`}</M> not containing{' '}
          <M>{String.raw`C`}</M>. By <C id="bezouts-theorem">Bézout&rsquo;s Theorem</C> for plane
          curves (<Ref to="/ch18#s18.6">§18.6.3</Ref>), <M>{String.raw`D_i`}</M> meets{' '}
          <M>{String.raw`C`}</M> at <M>{String.raw`de`}</M> points, counted &ldquo;correctly&rdquo;.
          Suppose <M>{String.raw`D_1`}</M> and <M>{String.raw`D_2`}</M> meet{' '}
          <M>{String.raw`C`}</M> at <M>{String.raw`de-1`}</M> of the &ldquo;same points&rdquo;, plus
          one more. Show that the remaining points are the same as well. More precisely, suppose
          there is a divisor <M>{String.raw`E`}</M> on <M>{String.raw`C`}</M> of degree{' '}
          <M>{String.raw`de-1`}</M>, and degree 1 (<M>{String.raw`k`}</M>-valued) points{' '}
          <M>{String.raw`p_1`}</M> and <M>{String.raw`p_2`}</M> such that{' '}
          <M>{String.raw`D_i \cap C = E + p_i`}</M> (as divisors on <M>{String.raw`C`}</M>). Show
          that <M>{String.raw`p_1 = p_2`}</M>. (The case <M>{String.raw`d = e = 3`}</M> is
          Chasles&rsquo; Theorem, and is the first case of the Cayley-Bacharach Theorem, see{' '}
          <Cite k="EGH" />.)
        </p>
      </Exercise>

      <p>
        As an entertaining application of Exercise 19.4.B, we can prove two classical results. For
        convenience, in this discussion we will assume <M>{String.raw`k`}</M> is algebraically
        closed, although this assumption can be easily removed.
      </p>

      <Theorem num="19.4.3" title="Pappus's Theorem, Pappus of Alexandria">
        <p>
          <em>
            (See Figure 19.2.) Suppose <M>{String.raw`\ell`}</M> and <M>{String.raw`m`}</M> are
            distinct lines in the plane, and <M>{String.raw`\alpha`}</M>,{' '}
            <M>{String.raw`\beta`}</M>, <M>{String.raw`\gamma`}</M> are distinct points on{' '}
            <M>{String.raw`\ell`}</M>, and <M>{String.raw`\alpha'`}</M>,{' '}
            <M>{String.raw`\beta'`}</M>, and <M>{String.raw`\gamma'`}</M> are distinct points on{' '}
            <M>{String.raw`m`}</M>, and all six points are distinct from{' '}
            <M>{String.raw`\ell \cap m`}</M>. Then points{' '}
            <M>{String.raw`x = \overline{\alpha\beta'} \cap \overline{\alpha'\beta}`}</M>,{' '}
            <M>{String.raw`y = \overline{a\gamma} \cap \overline{\alpha\gamma'}`}</M>, and{' '}
            <M>{String.raw`z = \overline{\beta\gamma'} \cap \overline{\beta'\gamma}`}</M> are
            collinear.
          </em>
        </p>
      </Theorem>

      <Fig id="19.2" />

      <Expand kind="widget" title="Drag the six points and watch x, y, z stay collinear">
        <p>
          Six points, six cross-joins, three crossings — and the three crossings never leave a
          single line, no matter where you put the six. The proof in §19.4.5 explains why: the union
          of the two lines with the line <M>{String.raw`\overline{xy}`}</M> is a plane cubic, which
          has genus 1 even though each piece has genus 0.
        </p>
        <PappusWidget />
      </Expand>

      <p>
        Pascal&rsquo;s &ldquo;Mystical Hexagon&rdquo; Theorem was discovered by Pascal at age 16.
        (What were you doing at age 16?)
      </p>

      <Theorem num="19.4.4" title="Pascal's “Mystical Hexagon” Theorem">
        <p>
          <em>
            (See Figure 19.3.) If a hexagon{' '}
            <M>{String.raw`\alpha\gamma'\beta\alpha'\gamma\beta'`}</M> is inscribed in a smooth
            conic <M>{String.raw`K`}</M>, and opposite pairs of sides are extended until they meet,
            the three intersection points{' '}
            <M>{String.raw`x = \overline{\alpha\beta'} \cap \overline{\alpha'\beta}`}</M>,{' '}
            <M>{String.raw`y = \overline{\alpha'\gamma} \cap \overline{\alpha\gamma'}`}</M>, and{' '}
            <M>{String.raw`z = \overline{\beta\gamma'} \cap \overline{\beta'\gamma}`}</M> are
            collinear.
          </em>
        </p>
      </Theorem>

      <Fig id="19.3" />

      <Expand kind="widget" title="Slide the hexagon around the conic">
        <p>
          Move the six vertices anywhere on the conic and the three intersections of opposite sides
          stay on one line. Squash the conic and the statement degenerates towards Pappus&rsquo;
          Theorem, which is exactly the relationship described in the next paragraph.
        </p>
        <PascalWidget />
      </Expand>

      <p>
        Pappus&rsquo;s Theorem can be seen as a degeneration of Pascal&rsquo;s Theorem: the conic
        degenerates into the union of two lines, and the six points degenerate so that{' '}
        <M>{String.raw`\alpha`}</M>, <M>{String.raw`\beta`}</M>, and <M>{String.raw`\gamma`}</M> are
        on one, and <M>{String.raw`\alpha'`}</M>, <M>{String.raw`\beta'`}</M>, and{' '}
        <M>{String.raw`\gamma'`}</M> are on the other. We thus prove Pascal&rsquo;s Theorem, and you
        should check that the proof readily applies to prove Pappus&rsquo;s Theorem.
      </p>

      <Exercise num="19.4.C">
        <p>
          Suppose <M>{String.raw`\alpha`}</M>, <M>{String.raw`\beta`}</M>,{' '}
          <M>{String.raw`\gamma`}</M>, <M>{String.raw`\alpha'`}</M>, <M>{String.raw`\beta'`}</M> are
          five points in <M>{String.raw`\P^2_\R`}</M>, no three on a line. Show that there is a
          unique conic <M>{String.raw`C`}</M> passing through the five points. Show that{' '}
          <M>{String.raw`C`}</M> is regular. Explain how to construct the tangent to{' '}
          <M>{String.raw`C`}</M> at <M>{String.raw`\alpha`}</M> using only a straightedge. (Hint for
          the last part: apply Pascal&rsquo;s Theorem, taking{' '}
          <M>{String.raw`\gamma' = \alpha`}</M>. You may need to first figure out why you can apply
          Pascal&rsquo;s Theorem in this degenerate case.)
        </p>
      </Exercise>

      <p>
        In particular, given an ellipse <M>{String.raw`C \subset \R^2`}</M> and a point{' '}
        <M>{String.raw`\alpha \in C`}</M>, you will now be able to construct the tangent to{' '}
        <M>{String.raw`C`}</M> at <M>{String.raw`\alpha`}</M> using only a straightedge.
      </p>

      <p id="n19.4.5">
        <RunIn>19.4.5. Proof of Pascal&rsquo;s Theorem 19.4.4.</RunIn> We wish to show that the line{' '}
        <M>{String.raw`\overline{xy}`}</M> meets <M>{String.raw`\overline{\beta\gamma'}`}</M> and{' '}
        <M>{String.raw`\overline{\beta'\gamma}`}</M> at the same point. Let{' '}
        <M>{String.raw`C`}</M> be the curve that is the union of <M>{String.raw`X`}</M> and the line{' '}
        <M>{String.raw`\overline{xy}`}</M>. (Warning, cf. §19.2.1: for one time in this chapter, we
        are not assuming <M>{String.raw`C`}</M> to be regular!)
      </p>

      <p>
        Let <M>{String.raw`D_1`}</M> be the union of the three lines{' '}
        <M>{String.raw`\overline{\alpha\beta'}`}</M>, <M>{String.raw`\overline{\beta\gamma'}`}</M>,
        and <M>{String.raw`\overline{\gamma\alpha'}`}</M>, and let <M>{String.raw`D_2`}</M> be the
        union of the three lines <M>{String.raw`\overline{\alpha'\beta}`}</M>,{' '}
        <M>{String.raw`\overline{\beta'\gamma}`}</M>, and{' '}
        <M>{String.raw`\overline{\gamma'\alpha}`}</M>. Note that <M>{String.raw`D_1`}</M> meets{' '}
        <M>{String.raw`C`}</M> at the nine points <M>{String.raw`\alpha`}</M>,{' '}
        <M>{String.raw`\beta`}</M>, <M>{String.raw`\gamma`}</M>, <M>{String.raw`\alpha'`}</M>,{' '}
        <M>{String.raw`\beta'`}</M>, <M>{String.raw`\gamma'`}</M>, <M>{String.raw`x`}</M>,{' '}
        <M>{String.raw`y`}</M>, and{' '}
        <M>{String.raw`\overline{xy} \cap \overline{\beta\gamma'}`}</M>, and{' '}
        <M>{String.raw`D_2`}</M> meets <M>{String.raw`C`}</M> at the same nine points, except{' '}
        <M>{String.raw`\overline{xy} \cap \overline{\beta\gamma'}`}</M> is replaced by{' '}
        <M>{String.raw`\overline{xy} \cap \overline{\beta'\gamma}`}</M>. Thus if we knew Corollary
        19.4.2 so that it applied to our <M>{String.raw`C`}</M> (which is singular), then we would
        be done (cf. Exercise 19.4.B).
      </p>

      <p>
        So we extend Corollary 19.4.2 to our situation. So to do this, we extend Proposition 19.4.1
        to our situation. We have a plane cubic <M>{String.raw`C`}</M> which is the union of a line{' '}
        <M>{String.raw`L`}</M> and a conic <M>{String.raw`K`}</M>, and two points{' '}
        <M>{String.raw`p = \overline{xy} \cap \overline{\beta\gamma'}`}</M> and{' '}
        <M>{String.raw`q = \overline{xy} \cap \overline{\beta'\gamma}`}</M>, with{' '}
        <M>{String.raw`\sO(p) \iso \sO(q)`}</M>. (Reason: both are the restriction of{' '}
        <M>{String.raw`\sO_{\P^2}(3)`}</M> to <M>{String.raw`C`}</M>, twisted by{' '}
        <M>{String.raw`-(\alpha + \beta + \gamma + \alpha' + \beta' + \gamma' + x + y)`}</M>.) Call
        this invertible sheaf <M>{String.raw`\sL`}</M>. Suppose <M>{String.raw`p \neq q`}</M>. Then
        the two sections of <M>{String.raw`\sL`}</M> with zeros at <M>{String.raw`p`}</M> and{' '}
        <M>{String.raw`q`}</M> give a base-point-free linear series, and thus a morphism{' '}
        <M>{String.raw`\pi \colon C \to \P^1`}</M>, with{' '}
        <M>{String.raw`\pi^{-1}(0) = p`}</M> and <M>{String.raw`\pi^{-1}(\infty) = q`}</M>.
      </p>

      <p>
        By the argument in the proof of Proposition 19.4.1, <M>{String.raw`\pi`}</M> gives an
        isomorphism of <M>{String.raw`L`}</M> with <M>{String.raw`\P^1`}</M>. As{' '}
        <M>{String.raw`\pi`}</M> is <C id="proper-morphism">proper</C>,{' '}
        <M>{String.raw`\pi(K)`}</M> is closed, and as <M>{String.raw`K`}</M> is{' '}
        <C id="irreducible">irreducible</C>, <M>{String.raw`\pi(K)`}</M> is irreducible. As{' '}
        <M>{String.raw`\pi(K)`}</M> does not contain 0 (or <M>{String.raw`\infty`}</M>), it
        can&rsquo;t be all of <M>{String.raw`\P^1`}</M>. Hence <M>{String.raw`\pi(K)`}</M> is a
        point.
      </p>

      <p>
        The conic <M>{String.raw`K`}</M> meets the line <M>{String.raw`L`}</M> in two points with
        multiplicity (by Bézout&rsquo;s Theorem, <Ref to="/ch18#s18.6">§18.6.3</Ref>, or by simple
        algebra). If <M>{String.raw`K \cap L`}</M> consists of two points{' '}
        <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M>, we have a contradiction:{' '}
        <M>{String.raw`K`}</M> can&rsquo;t be contracted to both <M>{String.raw`\pi(a)`}</M> and{' '}
        <M>{String.raw`\pi(b)`}</M>. But what happens if <M>{String.raw`K`}</M> meets{' '}
        <M>{String.raw`L`}</M> at one point, i.e., if the conic is tangent to the line?
      </p>

      <Exercise num="19.4.D">
        <p>
          Finish the proof of Pascal&rsquo;s Theorem by dealing with this case. Hint:{' '}
          <C id="nilpotent">nilpotents</C> will come to the rescue. The intuition is as follows:{' '}
          <M>{String.raw`K \cap L`}</M> is a subscheme of <M>{String.raw`L`}</M> of length 2, but
          the <C id="scheme-theoretic-image">scheme theoretic image</C>{' '}
          <M>{String.raw`\pi(K)`}</M> can be shown to be a reduced closed point.
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p id="n19.4.6">
        <RunIn>19.4.6. Remark.</RunIn> The key motivating fact that makes our argument work,
        Proposition 19.4.1, is centrally about curves not of genus 0, yet all the curves involved in
        Pappus&rsquo;s Theorem and Pascal&rsquo;s Theorem have genus 0. The insight to keep in mind
        is that union of curves of genus 0 need not have genus 0. In our case, it mattered that
        cubic curves have genus 1, even if they are union of <M>{String.raw`\P^1`}</M>&rsquo;s.
      </p>
    </Section>
  )
}
