import { Section, M, MD, C, Expand, Exercise, Ref, RunIn } from '@/ui'
import { ModuliDimensionWidget } from './widgets'

export default function S1908() {
  return (
    <Section num="19.8" title="Curves of genus 4 and 5">
      <p>We begin with two exercises in general genus, then specialize to genus 4.</p>

      <Exercise num="19.8.A">
        <p>
          Assume <M>{String.raw`k = \overline{k}`}</M> (purely to avoid distraction — feel free to
          remove this hypothesis). Suppose <M>{String.raw`C`}</M> is a genus{' '}
          <M>{String.raw`g`}</M> curve, with <M>{String.raw`g > 1`}</M>. Show that if{' '}
          <M>{String.raw`C`}</M> is not hyperelliptic, then the dualizing invertible sheaf gives a
          closed embedding <M>{String.raw`C \into \P^{g-1}`}</M>. (In the hyperelliptic case, we
          have already seen that the dualizing sheaf gives us a double cover of a rational normal
          curve.) Hint: follow the genus 3 case. Such a curve is called a{' '}
          <strong><C id="canonical-curve">canonical curve</C></strong>, and this closed embedding is
          called the <strong><C id="canonical-embedding">canonical embedding</C></strong> of{' '}
          <M>{String.raw`C`}</M>.
        </p>
      </Exercise>

      <Exercise num="19.8.B">
        <p>
          Suppose <M>{String.raw`C`}</M> is a curve of genus <M>{String.raw`g > 1`}</M>, over a
          field <M>{String.raw`k`}</M> that is not necessarily algebraically closed. Show that{' '}
          <M>{String.raw`C`}</M> has a closed point of degree at most <M>{String.raw`2g-2`}</M> over
          the base field. (For comparison: if <M>{String.raw`g = 1`}</M>, for any{' '}
          <M>{String.raw`n`}</M>, there is a genus 1 curve over <M>{String.raw`\Q`}</M> with no
          point of degree less than <M>{String.raw`n`}</M>!)
        </p>
      </Exercise>

      <p>
        We next consider nonhyperelliptic curves <M>{String.raw`C`}</M> of genus 4. Note that{' '}
        <M>{String.raw`\deg \omega_C = 6`}</M> and <M>{String.raw`h^0(C, \omega_C) = 4`}</M>, so the
        canonical map expresses <M>{String.raw`C`}</M> as a sextic curve in{' '}
        <M>{String.raw`\P^3`}</M>. Let <M>{String.raw`i \colon C \into \P^3`}</M> be the canonical
        (closed) embedding. We shall see that all such <M>{String.raw`C`}</M> are{' '}
        <C id="complete-intersection">complete intersections</C> of{' '}
        <C id="quadric-surface">quadric surfaces</C> and{' '}
        <C id="cubic-surface">cubic surfaces</C>, and conversely all regular complete intersections
        of quadric surfaces and cubic surfaces are genus 4 nonhyperelliptic curves, canonically
        embedded.
      </p>

      <p>By (19.2.5.1) (Riemann-Roch and Serre duality),</p>

      <MD>{String.raw`h^0(C, i^* \sO_{\P^3}(2)) = h^0(C, \omega_C^{\otimes 2}) = \deg \omega_C^{\otimes 2} - g + 1 = 12 - 4 + 1 = 9.`}</MD>

      <p>
        On the other hand, <M>{String.raw`h^0(\P^3, \sO_{\P^3}(2)) = \binom{3+2}{2} = 10`}</M>. Thus
        the restriction map
      </p>

      <MD>{String.raw`H^0(\P^3, \sO_{\P^3}(2)) \to H^0(C, i^* \sO_{\P^3}(2))`}</MD>

      <p>
        must have a nontrivial kernel, so there is at least one quadric surface{' '}
        <M>{String.raw`Q`}</M> in <M>{String.raw`\P^3`}</M> that contains our curve{' '}
        <M>{String.raw`C`}</M>. Now quadric surfaces are either double planes, or the union of two
        planes, or cones, or regular quadrics. (They correspond to quadric forms of rank 1, 2, 3,
        and 4 respectively. The rank of a <C id="quadratic-form">quadratic form</C> was defined in{' '}
        <Ref to="/ch05#n5.4.J">Exercise 5.4.J</Ref>.) But <M>{String.raw`C`}</M> can&rsquo;t lie in
        a plane, so <M>{String.raw`Q`}</M> must be a cone or regular. In particular,{' '}
        <M>{String.raw`Q`}</M> is irreducible.
      </p>

      <p>
        Now <M>{String.raw`C`}</M> can&rsquo;t lie on <em>two</em> (distinct) such quadrics, say{' '}
        <M>{String.raw`Q`}</M> and <M>{String.raw`Q'`}</M>. Otherwise, as <M>{String.raw`Q`}</M> and{' '}
        <M>{String.raw`Q'`}</M> have no common components (they are irreducible and not the same!),{' '}
        <M>{String.raw`Q \cap Q'`}</M> is a curve (not necessarily reduced or irreducible). By
        Bézout&rsquo;s Theorem (<Ref to="/ch18#n18.6.K">Exercise 18.6.K</Ref>),{' '}
        <M>{String.raw`Q \cap Q'`}</M> is a curve of degree 4. Thus our curve{' '}
        <M>{String.raw`C`}</M>, being of degree 6, cannot be contained in{' '}
        <M>{String.raw`Q \cap Q'`}</M>. (If you don&rsquo;t see why directly,{' '}
        <Ref to="/ch18#n18.6.F">Exercise 18.6.F</Ref> might help.)
      </p>

      <p id="n19.8.1">
        <RunIn>19.8.1.</RunIn> We next consider cubic surfaces. By (19.2.5.1) again,
      </p>

      <MD>{String.raw`h^0(C, \omega_C^{\otimes 3}) = \deg \omega_C^{\otimes 3} - g + 1 = 18 - 4 + 1 = 15.`}</MD>

      <p>
        Now <M>{String.raw`\Sym^3 \Gamma(C, \omega_C)`}</M> has dimension{' '}
        <M>{String.raw`\binom{4+2}{3} = 20`}</M>. Thus <M>{String.raw`C`}</M> lies on at least a
        5-dimensional vector space of cubics. Now a 4-dimensional subspace comes from multiplying
        the quadratic form <M>{String.raw`Q`}</M> by a linear form{' '}
        <M>{String.raw`(?w + ?x + ?y + ?z)`}</M>. But hence there is still one cubic{' '}
        <M>{String.raw`K`}</M> whose underlying form is not divisible by the quadric form{' '}
        <M>{String.raw`Q`}</M> (i.e., <M>{String.raw`K`}</M> doesn&rsquo;t contain{' '}
        <M>{String.raw`Q`}</M>.) Then <M>{String.raw`K`}</M> and <M>{String.raw`Q`}</M> share no
        component, so <M>{String.raw`K \cap Q`}</M> is a complete intersection containing{' '}
        <M>{String.raw`C`}</M> as a closed subscheme. Now <M>{String.raw`K \cap Q`}</M> and{' '}
        <M>{String.raw`C`}</M> are both degree 6 (the former by Bézout&rsquo;s Theorem,{' '}
        <Ref to="/ch18#n18.6.K">Exercise 18.6.K</Ref>, and the latter because{' '}
        <M>{String.raw`C`}</M> is embedded by a degree 6 line bundle,{' '}
        <Ref to="/ch18#n18.6.I">Exercise 18.6.I</Ref>). Also, <M>{String.raw`K \cap Q`}</M> and{' '}
        <M>{String.raw`C`}</M> both have arithmetic genus 4 (the former by{' '}
        <Ref to="/ch18#n18.6.R">Exercise 18.6.R</Ref>). These two invariants determine the (linear){' '}
        <C id="hilbert-polynomial">Hilbert polynomial</C>, so <M>{String.raw`K \cap Q`}</M> and{' '}
        <M>{String.raw`C`}</M> have the same Hilbert polynomial. Hence{' '}
        <M>{String.raw`C = K \cap Q`}</M> by <Ref to="/ch18#n18.6.F">Exercise 18.6.F</Ref>.
      </p>

      <p>
        We now show the converse, and that any regular complete intersection{' '}
        <M>{String.raw`C`}</M> of a quadric surface with a cubic surface is a canonically embedded
        genus 4 curve. By <Ref to="/ch18#n18.6.R">Exercise 18.6.R</Ref>, such a complete
        intersection has genus 4.
      </p>

      <Exercise num="19.8.C">
        <p>
          Show that <M>{String.raw`\sO_C(1)`}</M> has at least 4 sections. (Translation:{' '}
          <M>{String.raw`C`}</M> doesn&rsquo;t lie in a hyperplane.)
        </p>
      </Exercise>

      <p>
        The only degree <M>{String.raw`2g-2`}</M> invertible sheaf with (at least){' '}
        <M>{String.raw`g`}</M> sections is the dualizing sheaf (Exercise 19.2.A), so{' '}
        <M>{String.raw`\sO_C(1) \iso \omega_C`}</M>, and <M>{String.raw`C`}</M> is indeed
        canonically embedded.
      </p>

      <Exercise num="19.8.D">
        <p>
          Give a heuristic argument suggesting that the nonhyperelliptic curves of genus 4 &ldquo;
          form a family of dimension 9&rdquo;.
        </p>
      </Exercise>

      <p>On to genus 5!</p>

      <Exercise num="19.8.E">
        <p>
          Suppose <M>{String.raw`C`}</M> is a nonhyperelliptic genus 5 curve. Show that the
          canonical curve is degree 8 in <M>{String.raw`\P^4`}</M>. Show that it lies on a
          three-dimensional vector space of quadrics (i.e., it lies on 3 linearly independent
          independent quadrics). Show that a regular complete intersection of 3 quadrics is a
          canonical(ly embedded) genus 5 curve.
        </p>
      </Exercise>

      <p>
        Unfortunately, not all canonical genus 5 curves are the complete intersection of 3 quadrics
        in <M>{String.raw`\P^4`}</M>. But in the same sense that most genus 3 curves can be
        described as plane quartics, most canonical genus 5 curves are complete intersections of 3
        quadrics, and most genus 5 curves are nonhyperelliptic. The correct way to say this is that
        there is a dense <C id="zariski-open">Zariski-open</C> locus in the moduli space of genus 5
        curves consisting of nonhyperelliptic curves whose canonical embedding is cut out by 3
        quadrics.
      </p>

      <p>
        (Those nonhyperelliptic genus 5 canonical curves not cut out by a three-dimensional vector
        space of quadrics are precisely the trigonal curves, see Exercise 19.7.B. The triplets of
        points mapping to the same point of <M>{String.raw`\P^1`}</M> under the trigonal map turn
        out to lie on a line in the canonical map. Any quadric vanishing along those 3 points must
        vanish along the line — basically, any quadratic polynomial with three zeros must be the
        zero polynomial.)
      </p>

      <Exercise num="19.8.F">
        <p>
          Assuming the discussion above, count complete intersections of three quadrics to give a
          heuristic argument suggesting that the curves of genus 5 &ldquo;form a family of dimension
          12&rdquo;.
        </p>
      </Exercise>

      <p id="n19.8.2">
        <RunIn>19.8.2.</RunIn> We have now understood curves of genus 3 through 5 by thinking of
        canonical curves as complete intersections. Sadly our luck has run out.
      </p>

      <Exercise num="19.8.G">
        <p>
          Show that if <M>{String.raw`C \subset \P^{g-1}`}</M> is a canonical curve of genus{' '}
          <M>{String.raw`g \geq 6`}</M>, then <M>{String.raw`C`}</M> is <em>not</em> a complete
          intersection. (Hint: Bézout&rsquo;s Theorem,{' '}
          <Ref to="/ch18#n18.6.K">Exercise 18.6.K</Ref>.)
        </p>
      </Exercise>

      <p id="n19.8.3">
        <RunIn>19.8.3. <em>Some discussion on curves of general genus.</em></RunIn> However, we
        still have some data. If <M>{String.raw`\mathscr{M}_g`}</M> is this ill-defined &ldquo;
        moduli space of genus <M>{String.raw`g`}</M> curves&rdquo;, we have heuristics to find its
        dimension for low <M>{String.raw`g`}</M>. In genus 0, over an algebraically closed field,
        there is only genus 0 curve (Proposition 19.3.1), so it appears that{' '}
        <M>{String.raw`\dim \mathscr{M}_0 = 0`}</M>. In genus 1, over an algebraically closed field,
        we will soon see that the elliptic curves are classified by the{' '}
        <C id="j-invariant">j-invariant</C> (Exercise 19.9.C), so it appears that{' '}
        <M>{String.raw`\dim \mathscr{M}_1 = 1`}</M>. We have also informally computed{' '}
        <M>{String.raw`\dim \mathscr{M}_2 = 3`}</M>,{' '}
        <M>{String.raw`\dim \mathscr{M}_3 = 6`}</M>,{' '}
        <M>{String.raw`\dim \mathscr{M}_4 = 9`}</M>,{' '}
        <M>{String.raw`\dim \mathscr{M}_5 = 12`}</M>. What is the pattern? In fact in some strong
        sense it was known by Riemann that <M>{String.raw`\dim \mathscr{M}_g = 3g-3`}</M> for{' '}
        <M>{String.raw`g > 1`}</M>. What goes wrong in genus 0 and genus 1? As a clue, recall our
        insight when discussing Hilbert functions (<Ref to="/ch18#s18.6">§18.6</Ref>) that whenever
        some function is &ldquo;eventually polynomial&rdquo;, we should assume that it &ldquo;wants
        to be polynomial&rdquo;, and there is some better function (usually an{' '}
        <C id="euler-characteristic">Euler characteristic</C>) that <em>is</em> polynomial, and that
        cohomology-vanishing ensures that the original function and the better function &ldquo;
        eventually agree&rdquo;. Making sense of this in the case of{' '}
        <M>{String.raw`\mathscr{M}_g`}</M> is far beyond the scope of our current discussion, so we
        will content ourselves by observing the following facts. <em>Every</em> regular curve of
        genus greater than 1 has a finite number of automorphisms — a zero-dimensional automorphism
        group. <em>Every</em> regular curve of genus 1 has a one-dimensional automorphism group (see
        Question 19.10.6). And the only regular curve of genus 0 has a three-dimensional
        automorphism group (<Ref to="/ch16#n16.4.C">Exercise 16.4.C</Ref>). (See{' '}
        <Ref to="/ch21#n21.5.12">Aside 21.5.12</Ref> for more discussion.) So notice that for all{' '}
        <M>{String.raw`g \geq 0`}</M>,
      </p>

      <MD>{String.raw`\dim \mathscr{M}_g - \dim \Aut C_g = 3g - 3`}</MD>

      <p>
        where <M>{String.raw`\Aut C_g`}</M> means the automorphism group of any curve of genus{' '}
        <M>{String.raw`g`}</M>.
      </p>

      <p>
        In fact, in the language of <C id="stack">stacks</C> (or{' '}
        <C id="orbifold">orbifolds</C>), it makes sense to say that the dimension of the moduli
        space of (smooth projective geometrically irreducible) genus 0 curves is{' '}
        <M>{String.raw`-3`}</M>, and the dimension of the moduli space of genus 1 curves is 0.
      </p>

      <Expand kind="widget" title="Why the moduli count is 3g − 3 (and why 0 and 1 look wrong)">
        <p>
          The heuristic counts <M>{String.raw`0, 1, 3, 6, 9, 12`}</M> are not an arithmetic
          progression, but <M>{String.raw`\dim \mathscr{M}_g - \dim \Aut C_g`}</M> is. The
          automorphism group is the part of the moduli problem that the naive count forgets; put it
          back and the pattern is uniform for every <M>{String.raw`g \geq 0`}</M>.
        </p>
        <ModuliDimensionWidget />
      </Expand>
    </Section>
  )
}
