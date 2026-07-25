import {
  Section, M, MD, C, Expand, Exercise, Proposition, Theorem, Proof, Fig, Ref, Cite, RunIn,
} from '@/ui'
import { NamedEnv } from './named'
import { PonceletWidget, EllipseOrbitWidget } from './widgets'

export default function S1910() {
  return (
    <Section num="19.10" title="Elliptic curves are group varieties">
      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 text-[14.5px] italic text-stone-700">
        <p>
          Ever since 1949, I considered the construction of an algebraic theory of the Picard
          variety as the task of greatest urgency in abstract algebraic geometry.
        </p>
        <p className="not-italic">— A. Weil <Cite k="Weil" at="p. 537" /></p>
      </blockquote>

      <p>
        We initially described the group law on the degree 1 points of an algebraic curve in a
        rather abstract way. From that definition, it was not clear that over{' '}
        <M>{String.raw`\C`}</M> the group operations (addition, inverse) are continuous. But the
        explicit description in terms of the Weierstrass cubic makes this clear. In fact we can
        observe even more: addition and inverse are algebraic in general. Better yet, elliptic
        curves are <C id="group-variety">group varieties</C>. (Thus they are{' '}
        <C id="abelian-variety">abelian varieties</C>, see{' '}
        <Ref to="/ch10#n10.3.11">Definition 10.3.11</Ref>.)
      </p>

      <p id="n19.10.1">
        <RunIn>19.10.1.</RunIn> (This is a clue that <M>{String.raw`\Pic^0(E)`}</M> really wants to
        be a scheme, and not just a group. Once the notion of &ldquo;moduli space of line bundles on
        a variety&rdquo; is made precise, this can be shown, see for example{' '}
        <Cite k="FGIKNV" at="Part 5" />.)
      </p>

      <p>We begin with the &ldquo;group inverse&rdquo; morphism, as a warm-up.</p>

      <Proposition num="19.10.2">
        <p>
          <em>
            If <M>{String.raw`\operatorname{char} k \neq 2, 3`}</M>, there is a morphism of{' '}
            <M>{String.raw`k`}</M>-varieties <M>{String.raw`E \to E`}</M> sending a (degree 1) point
            to its inverse, and this construction behaves well under field extension of{' '}
            <M>{String.raw`k`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        In other words, the &ldquo;inverse map&rdquo; in the group law actually arises from a
        morphism of schemes — it isn&rsquo;t just a set map. (You are welcome to think through the
        two remaining characteristics, and to see that essentially the same proof applies. But the
        proof of Theorem 19.10.4 will give you a better sense of how to proceed.)
      </p>

      <Proof>
        <p>
          Consider the map (the hyperelliptic involution) <M>{String.raw`y \mapsto -y`}</M> of the
          Weierstrass normal form.
        </p>
      </Proof>

      <p>
        The algebraic description of addition would be a big mess if we were to write it down. We
        will be able to show algebraicity by a trick — not by writing it down explicitly, but by
        thinking through how we <em>could</em> write it down explicitly. The main part of the trick
        is the following proposition. We give it in some generality just because it can be useful,
        but you may prefer to assume that <M>{String.raw`k = \overline{k}`}</M> and{' '}
        <M>{String.raw`C`}</M> is a regular cubic.
      </p>

      <Proposition num="19.10.3">
        <p>
          <em>
            Suppose <M>{String.raw`C \subset \P^2_k`}</M> is a geometrically integral cubic curve
            (so in particular <M>{String.raw`C`}</M> contains no lines). Let{' '}
            <M>{String.raw`C^{reg}`}</M> be the regular points of <M>{String.raw`C`}</M>. There is a
            unique morphism{' '}
            <M>{String.raw`t \colon C^{reg} \times C^{reg} \to C^{reg}`}</M> such that
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <em>
              (a) if <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> are distinct regular{' '}
              <M>{String.raw`k`}</M>-valued points of <M>{String.raw`C`}</M>, then{' '}
              <M>{String.raw`t(p, q)`}</M> is obtained by intersecting the line{' '}
              <M>{String.raw`\overline{pq}`}</M> with <M>{String.raw`C`}</M>, and taking the third
              &ldquo;residual&rdquo; point of intersection with <M>{String.raw`C`}</M>. More
              precisely, <M>{String.raw`\overline{pq}`}</M> will meet <M>{String.raw`C`}</M> at
              three points with multiplicity (<Ref to="/ch08#n8.2.E">Exercise 8.2.E</Ref>),
              including <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M>;{' '}
              <M>{String.raw`t(p,q)`}</M> is the third point; and
            </em>
          </li>
          <li>
            <em>
              (b) this property remains true after extension to{' '}
              <M>{String.raw`\overline{k}`}</M>.
            </em>
          </li>
        </ol>
        <p>
          <em>
            Furthermore, if <M>{String.raw`p`}</M> is a <M>{String.raw`k`}</M>-valued point of{' '}
            <M>{String.raw`C^{reg}`}</M>, then <M>{String.raw`t(p,p)`}</M> is where the tangent line{' '}
            <M>{String.raw`\ell`}</M> to <M>{String.raw`C`}</M> at <M>{String.raw`p`}</M> meets{' '}
            <M>{String.raw`C`}</M> again. More precisely, <M>{String.raw`\ell`}</M> will meet{' '}
            <M>{String.raw`C`}</M> at three points with multiplicity, which includes{' '}
            <M>{String.raw`p`}</M> with multiplicity 2; <M>{String.raw`t(p,p)`}</M> is the third
            point.
          </em>
        </p>
      </Proposition>

      <p>
        We will need property (b) because <M>{String.raw`C`}</M> may have few enough{' '}
        <M>{String.raw`k`}</M>-valued points (perhaps none!) that the morphism{' '}
        <M>{String.raw`t`}</M> can not be determined by its behavior on them. In the course of the
        proof, we will see that (b) can be extended to &ldquo;this property remains true after any
        field extension of <M>{String.raw`k`}</M>&rdquo;.
      </p>

      <Proof>
        <p>
          We first show (in this paragraph) that if <M>{String.raw`p`}</M> and{' '}
          <M>{String.raw`q`}</M> are distinct regular points, then the third point{' '}
          <M>{String.raw`r`}</M> of intersection of <M>{String.raw`\overline{pq}`}</M> with{' '}
          <M>{String.raw`C`}</M> is also regular. If <M>{String.raw`r = p`}</M> or{' '}
          <M>{String.raw`r = q`}</M>, we are done. Otherwise, the cubic obtained by restricting{' '}
          <M>{String.raw`C`}</M> to <M>{String.raw`\overline{pq}`}</M> has three distinct (hence
          reduced, i.e., multiplicity 1) roots, <M>{String.raw`p`}</M>, <M>{String.raw`q`}</M>, and{' '}
          <M>{String.raw`r`}</M>. Thus <M>{String.raw`C \cap \overline{pq}`}</M> is regular at{' '}
          <M>{String.raw`r`}</M>, so <M>{String.raw`r`}</M> is a regular point of{' '}
          <M>{String.raw`C`}</M> by the slicing criterion for regularity,{' '}
          <Ref to="/ch12#n12.2.C">Exercise 12.2.C</Ref>.
        </p>

        <p>
          We now assume that <M>{String.raw`k = \overline{k}`}</M>, and leave the general case to
          the end. Fix <M>{String.raw`p`}</M>, <M>{String.raw`q`}</M>, and{' '}
          <M>{String.raw`r`}</M>, where <M>{String.raw`p \neq q`}</M>, and{' '}
          <M>{String.raw`r`}</M> is the &ldquo;third&rdquo; point of intersection of{' '}
          <M>{String.raw`\overline{pq}`}</M> with <M>{String.raw`C`}</M>. We will describe a
          morphism <M>{String.raw`t_{p,q}`}</M> in an open neighborhood of{' '}
          <M>{String.raw`(p,q) \in C^{reg} \times C^{reg}`}</M>. By{' '}
          <Ref to="/ch10#n10.2.B">Exercise 10.2.B</Ref>, showing that morphisms of varieties over{' '}
          <M>{String.raw`\overline{k}`}</M> are determined by their behavior on closed (
          <M>{String.raw`\overline{k}`}</M>-valued) points, these morphisms glue together (uniquely)
          to give a morphism <M>{String.raw`t`}</M>, completing the proof in the case{' '}
          <M>{String.raw`k = \overline{k}`}</M>.
        </p>

        <p>
          Choose projective coordinates on <M>{String.raw`\P^2`}</M> in such a way that{' '}
          <M>{String.raw`U_0 \iso \Spec k[x_1, x_2]`}</M> contains <M>{String.raw`p`}</M>,{' '}
          <M>{String.raw`q`}</M>, and <M>{String.raw`r`}</M>, and the line{' '}
          <M>{String.raw`\overline{pq}`}</M> is not &ldquo;vertical&rdquo;. More precisely, in{' '}
          <M>{String.raw`\Spec k[x_1,x_2]`}</M>, say <M>{String.raw`p = (p_1, p_2)`}</M> (in terms
          of &ldquo;classical coordinates&rdquo; — more pedantically,{' '}
          <M>{String.raw`p = [(x_1 - p_1, x_2 - p_2)]`}</M>),{' '}
          <M>{String.raw`q = (q_1, q_2)`}</M>, <M>{String.raw`r = (r_1, r_2)`}</M>, and{' '}
          <M>{String.raw`p_1 \neq q_1`}</M>. In these coordinates, the curve{' '}
          <M>{String.raw`C`}</M> is cut out by some cubic, which we also sloppily denote{' '}
          <M>{String.raw`C`}</M>: <M>{String.raw`C(x_1, x_2) = 0`}</M>.
        </p>

        <p>
          Now suppose <M>{String.raw`P = (P_1, P_2)`}</M> and <M>{String.raw`Q = (Q_1, Q_2)`}</M>{' '}
          are two points of <M>{String.raw`C \cap U_0`}</M> (not necessarily our{' '}
          <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M>). We attempt to compute the third point
          of intersection of <M>{String.raw`\overline{PQ}`}</M> with <M>{String.raw`C`}</M>, in a
          way that works on an open subset of <M>{String.raw`C \times C`}</M> that includes{' '}
          <M>{String.raw`(p,q)`}</M>. To do this explicitly requires ugly high school algebra, but
          because we know how it looks, we will be able to avoid dealing with any details!
        </p>

        <p>
          The line <M>{String.raw`\overline{PQ}`}</M> is given by{' '}
          <M>{String.raw`x_2 = m x_1 + b`}</M>, where{' '}
          <M>{String.raw`m = \frac{P_2 - Q_2}{P_1 - Q_1}`}</M> and{' '}
          <M>{String.raw`b = P_2 - m P_1`}</M> are both rational functions of{' '}
          <M>{String.raw`P`}</M> and <M>{String.raw`Q`}</M>. Then <M>{String.raw`m`}</M> and{' '}
          <M>{String.raw`b`}</M> are defined for all <M>{String.raw`P`}</M> and{' '}
          <M>{String.raw`Q`}</M> such that <M>{String.raw`P_1 \neq Q_1`}</M> (and hence for an open
          neighborhood of <M>{String.raw`(p,q)`}</M>, as <M>{String.raw`p_1 \neq q_1`}</M>, and as{' '}
          <M>{String.raw`P_1 \neq Q_1`}</M> is an open condition).
        </p>

        <p>
          Now we solve for <M>{String.raw`C \cap \overline{PQ}`}</M>, by substituting{' '}
          <M>{String.raw`x_2 = m x_1 + b`}</M> into <M>{String.raw`C`}</M>, to get{' '}
          <M>{String.raw`C(x_1, m x_1 + b)`}</M>. This is a cubic in <M>{String.raw`x_1`}</M>, say
        </p>

        <MD>{String.raw`\gamma(x_1) = A x_1^3 + B x_1^2 + C x_1 + D = 0.`}</MD>

        <p>
          The coefficients of <M>{String.raw`\gamma`}</M> are rational functions of{' '}
          <M>{String.raw`P_1`}</M>, <M>{String.raw`P_2`}</M>, <M>{String.raw`Q_1`}</M>, and{' '}
          <M>{String.raw`Q_2`}</M>. The cubic <M>{String.raw`\gamma`}</M> has 3 roots (with
          multiplicity) so long as <M>{String.raw`A \neq 0`}</M>, which is a Zariski-open condition
          on <M>{String.raw`m`}</M> and <M>{String.raw`b`}</M>, and hence a Zariski-open condition
          on <M>{String.raw`P_1, P_2, Q_1, Q_2`}</M>. As{' '}
          <M>{String.raw`P, Q \in C \cap \overline{PQ} \cap U_0`}</M>, <M>{String.raw`P_1`}</M> and{' '}
          <M>{String.raw`Q_1`}</M> are two of the roots of <M>{String.raw`\gamma(x_1) = 0`}</M>. The
          sum of the roots of <M>{String.raw`\gamma(x_1) = 0`}</M> is <M>{String.raw`-B/A`}</M> (by
          Viète&rsquo;s formula), so the third root of <M>{String.raw`\gamma`}</M> is{' '}
          <M>{String.raw`R_1 := -B/A - P_1 - Q_1`}</M>. Thus if we take{' '}
          <M>{String.raw`R_2 = m R_1 + b`}</M>, we have found the third point of intersection of{' '}
          <M>{String.raw`\overline{PQ}`}</M> with <M>{String.raw`C`}</M> (which happily lies in{' '}
          <M>{String.raw`U_0`}</M>) We have thus described a morphism from the open subset of{' '}
          <M>{String.raw`(C^{reg} \cap U_0) \times (C^{reg} \cap U_0)`}</M>, containing{' '}
          <M>{String.raw`(p,q)`}</M>, that does what we want. (Precisely, the open subset is defined
          by <M>{String.raw`A \neq 0`}</M>, which can be explicitly unwound.) We have thus completed
          the proof of Proposition 19.10.3 (except for the last paragraph) for{' '}
          <M>{String.raw`k = \overline{k}`}</M>. (Those who believe they are interested only in
          algebraically closed fields can skip ahead.)
        </p>

        <p>
          We extend this to Proposition 19.10.3 for every field <M>{String.raw`k`}</M> except{' '}
          <M>{String.raw`\F_2`}</M>. Suppose{' '}
          <M>{String.raw`U_0^{[x_1, x_2]} = \Spec k[x_1, x_2]`}</M> is any affine open subset of{' '}
          <M>{String.raw`\P^2_k`}</M>, along with choice of coordinates. (The awkward superscript
          &ldquo;<M>{String.raw`[x_1, x_2]`}</M>&rdquo; is there to emphasize that the particular
          coordinates are used in the construction.) Then the construction above gives a morphism{' '}
          <em>defined over</em> <M>{String.raw`k`}</M> from an open subset of{' '}
          <M>{String.raw`(C^{reg} \cap U_0^{[x_1,x_2]}) \times (C^{reg} \cap U_0^{[x_1,x_2]})`}</M>{' '}
          (note that all of the hypothetical algebra was done over <M>{String.raw`k`}</M>), that
          sends <M>{String.raw`P`}</M> and <M>{String.raw`Q`}</M> to the third point of intersection
          of <M>{String.raw`\overline{PQ}`}</M> with <M>{String.raw`C`}</M>. Note that this
          construction commutes with any field extension, as the construction is insensitive to the
          field we are working over. Thus after base change to the algebraic closure, the map also
          has the property that it takes as input two points, and spits out the third point of
          intersection of the line with the cubic. Furthermore, all of these maps (as{' '}
          <M>{String.raw`U_0^{[x_1,x_2]}`}</M> varies over all complements{' '}
          <M>{String.raw`U_0`}</M> of lines &ldquo;with{' '}
          <M>{String.raw`k`}</M>-coefficients&rdquo;, and choices of coordinates on{' '}
          <M>{String.raw`U_0`}</M>) can be glued together: they agree on their pairwise overlaps (as
          after base change to <M>{String.raw`\overline{k}`}</M> they are the same, by our previous
          discussion, and two maps that are the same after base change to{' '}
          <M>{String.raw`\overline{k}`}</M> were the same to begin with by{' '}
          <Ref to="/ch09#n9.2.I">Exercise 9.2.I</Ref>), and this is what is required to glue them
          together (<Ref to="/ch06#n6.2.A">Exercise 6.2.A</Ref>).
        </p>

        <p>
          We can geometrically interpret the open subset{' '}
          <M>{String.raw`(C^{reg} \cap U_0^{[x_1,x_2]}) \times (C^{reg} \cap U_0^{[x_1,x_2]})`}</M>{' '}
          by examining the construction: it is defined in the locus{' '}
          <M>{String.raw`\{P = (P_1, P_2), Q = (Q_1, Q_2)\}`}</M> where (i){' '}
          <M>{String.raw`P_1 \neq Q_1`}</M>, and (ii) the third point of intersection{' '}
          <M>{String.raw`R`}</M> of <M>{String.raw`\overline{PQ}`}</M> with{' '}
          <M>{String.raw`C`}</M> also lies in <M>{String.raw`U_0`}</M>.
        </p>

        <p>
          So which points <M>{String.raw`(P, Q)`}</M> of{' '}
          <M>{String.raw`C^{reg} \times C^{reg}`}</M> are missed? Condition (i) isn&rsquo;t
          important; if <M>{String.raw`(P, Q)`}</M> satisfies (ii) but not (i), we can swap the roles
          of <M>{String.raw`x_1`}</M> and <M>{String.raw`x_2`}</M>, and <M>{String.raw`(P, Q)`}</M>{' '}
          will then satisfy (i). The only way <M>{String.raw`(P, Q)`}</M> can not be covered by one
          of these open sets is if there is <em>no</em> <M>{String.raw`U_0`}</M> (a complement of a
          line defined over <M>{String.raw`k`}</M>) that includes <M>{String.raw`P`}</M>,{' '}
          <M>{String.raw`Q`}</M>, and <M>{String.raw`R`}</M>.
        </p>
      </Proof>

      <Exercise num="19.10.A">
        <p>
          Use <M>{String.raw`|k| > 2`}</M> to show that there is a linear form on{' '}
          <M>{String.raw`\P^2`}</M> with coefficients in <M>{String.raw`k`}</M> that misses{' '}
          <M>{String.raw`P`}</M>, <M>{String.raw`Q`}</M>, and <M>{String.raw`R`}</M>. (This is sadly{' '}
          <em>not</em> true if <M>{String.raw`k = \F_2`}</M> — do you see why?)
        </p>
      </Exercise>

      <Exercise num="19.10.B">
        <p>Prove the last statement of Proposition 19.10.3.</p>
      </Exercise>

      <Exercise num="19.10.C" star={2} title="unimportant">
        <p>
          Complete the proof by dealing with the case <M>{String.raw`k = \F_2`}</M>. Hint: first
          produce the morphism <M>{String.raw`t`}</M> over <M>{String.raw`\F_4`}</M>. The goal is
          then to show that this <M>{String.raw`t`}</M> is really &ldquo;defined over&rdquo;{' '}
          <M>{String.raw`\F_2`}</M> (&ldquo;descends to&rdquo; <M>{String.raw`\F_2`}</M>). The
          morphism <M>{String.raw`t`}</M> is initially described locally by considering the
          complement of a line defined over <M>{String.raw`\F_4`}</M> (and then letting the line
          vary). Instead, look at the map by looking at the complement of a line and its &ldquo;
          conjugate&rdquo;. The complement of the line and its conjugate is an affine{' '}
          <M>{String.raw`\F_2`}</M>-variety. The partially-defined map <M>{String.raw`t`}</M> on
          this affine variety is a priori defined over <M>{String.raw`\F_4`}</M>, and is preserved
          by conjugation. Show that this partially defined map is &ldquo;really&rdquo; defined over{' '}
          <M>{String.raw`\F_2`}</M>. (If you figure out what all of this means, you will have an
          important initial insight into the theory of &ldquo;descent&rdquo;.)
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>We can now use this to define the group variety structure on <M>{String.raw`E`}</M>.</p>

      <Theorem num="19.10.4">
        <p>
          <em>
            Suppose <M>{String.raw`(E, p)`}</M> is an elliptic curve (a regular genus 1 curve over{' '}
            <M>{String.raw`k`}</M>, with a <M>{String.raw`k`}</M>-valued point{' '}
            <M>{String.raw`p`}</M>). Take the Weierstrass embedding of <M>{String.raw`E`}</M> in{' '}
            <M>{String.raw`\P^2_k`}</M>, via the complete linear series{' '}
            <M>{String.raw`|\sO_E(3p)|`}</M>. Define the <M>{String.raw`k`}</M>-morphism{' '}
            <M>{String.raw`e \colon \Spec k \to E`}</M> by sending <M>{String.raw`\Spec k`}</M> to{' '}
            <M>{String.raw`p`}</M>. Define the <M>{String.raw`k`}</M>-morphism{' '}
            <M>{String.raw`i \colon E \to E`}</M> via <M>{String.raw`q \mapsto t(p, q)`}</M>, or
            more precisely, as the composition
          </em>
        </p>

        <MD>{String.raw`E \xrightarrow{\ (\id, e)\ } E \times E \xrightarrow{\ \ t\ \ } E.`}</MD>

        <p>
          <em>
            Define the <M>{String.raw`k`}</M>-morphism{' '}
            <M>{String.raw`m \colon E \times E \to E`}</M> via{' '}
            <M>{String.raw`(q, r) \mapsto t(p, t(q, r))`}</M>. Then{' '}
            <M>{String.raw`(E, e, i, m)`}</M> is a group variety over <M>{String.raw`k`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        By the construction of <M>{String.raw`t`}</M>, all of these morphisms &ldquo;commute with
        arbitrary base extension&rdquo;.
      </p>

      <Proof>
        <p>
          We need to check that various pairs of morphisms described in axioms (i)–(iii) of{' '}
          <Ref to="/ch06#s6.6">§6.6.4</Ref> are equal. For example, in axiom (iii), we need to show
          that <M>{String.raw`m \circ (i, \id) = m \circ (\id, i)`}</M>; all of the axioms are
          clearly of this sort.
        </p>

        <p>
          Assume first that <M>{String.raw`k = \overline{k}`}</M>. Then each of these pairs of
          morphisms agree as maps of <M>{String.raw`\overline{k}`}</M>-points:{' '}
          <M>{String.raw`\Pic E`}</M> is a group, and under the bijection between{' '}
          <M>{String.raw`\Pic E`}</M> and <M>{String.raw`E`}</M> of Proposition 19.9.3, the group
          operations translate into the maps described in the statement of Theorem 19.10.4 by the
          discussion of §19.9.10.
        </p>

        <p>
          But morphisms of <M>{String.raw`\overline{k}`}</M>-varieties are determined by their maps
          on the level of <M>{String.raw`\overline{k}`}</M>-points (
          <Ref to="/ch10#n10.2.B">Exercise 10.2.B</Ref>), so each of these pairs of morphisms are
          the same.
        </p>

        <p>
          For general <M>{String.raw`k`}</M>, we note that from the{' '}
          <M>{String.raw`\overline{k}`}</M> case, these morphisms agree after base change to the
          algebraic closure. Then by <Ref to="/ch09#n9.2.I">Exercise 9.2.I</Ref>, they must agree to
          begin with.
        </p>
      </Proof>

      <p id="n19.10.5">
        <RunIn>19.10.5. <em>Features of this construction.</em></RunIn> The most common derivation
        of the properties of an elliptic curve is to describe it as a cubic, and then to describe
        addition using the explicit construction with lines. Then one has to work to prove that the
        multiplication described is associative.
      </p>

      <p>
        Instead, we started with something that was patently a group (the degree 0 line bundles). We
        interpreted the maps used in the definition of the group (addition and inverse)
        geometrically using our cubic interpretation of elliptic curves. This allowed us to see that
        these maps were algebraic.
      </p>

      <p>
        As a bonus, we see that in some vague sense, the Picard group of an elliptic curve wants to
        be an algebraic variety.
      </p>

      <Exercise num="19.10.D">
        <p>
          Suppose <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> are{' '}
          <M>{String.raw`k`}</M>-points of a genus 1 curve <M>{String.raw`E`}</M>. Show that there
          is an automorphism of <M>{String.raw`E`}</M> sending <M>{String.raw`p`}</M> to{' '}
          <M>{String.raw`q`}</M>.
        </p>
      </Exercise>

      <Exercise num="19.10.E">
        <p>
          Suppose <M>{String.raw`(E, p)`}</M> is an elliptic curve over an algebraically closed
          field <M>{String.raw`k`}</M> of characteristic not 2 or 3. Show that the automorphism
          group of <M>{String.raw`(E, p)`}</M> is isomorphic to <M>{String.raw`\Z/2`}</M>,{' '}
          <M>{String.raw`\Z/4`}</M>, or <M>{String.raw`\Z/6`}</M>. (An automorphism of an elliptic
          curve <M>{String.raw`(E, p)`}</M> over <M>{String.raw`k = \overline{k}`}</M> is an
          automorphism of <M>{String.raw`E`}</M> fixing <M>{String.raw`p`}</M>
          scheme-theoretically, or equivalently, fixing the <M>{String.raw`k`}</M>-valued point{' '}
          <M>{String.raw`p`}</M> by <Ref to="/ch10#n10.2.B">Exercise 10.2.B</Ref>.) Hint: reduce to
          the question of automorphisms of <M>{String.raw`\P^1`}</M> fixing a point{' '}
          <M>{String.raw`\infty`}</M> and a set of distinct three points{' '}
          <M>{String.raw`\{p_1, p_2, p_3\} \in \P^1 \setminus \{\infty\}`}</M>. (The algebraic
          closure of <M>{String.raw`k`}</M> is not essential, so feel free to remove this hypothesis,
          using <Ref to="/ch09#n9.2.I">Exercise 9.2.I</Ref>. What happens if the characteristic is
          3?)
        </p>
      </Exercise>

      <p id="n19.10.6">
        <RunIn>19.10.6. <em>Vague question.</em></RunIn> What are the possible automorphism groups
        of a genus 1 curve over an algebraically closed <M>{String.raw`k`}</M> of characteristic not
        2? You should be able to convince yourself that the group has &ldquo;dimension 1&rdquo;.
      </p>

      <Exercise num="19.10.F" title="important: a degenerate elliptic curve">
        <p>
          Consider the genus 1 curve <M>{String.raw`C \subset \P^2_k`}</M> given by{' '}
          <M>{String.raw`y^2 z = x^3 + x^2 z`}</M>, with the point{' '}
          <M>{String.raw`p = [0,1,0]`}</M>. Emulate the above argument to show that{' '}
          <M>{String.raw`C \setminus \{[0,0,1]\}`}</M> is a group variety (where the operation is
          that given by tensoring line bundles). Show that it is isomorphic to{' '}
          <C id="multiplicative-group"><M>{String.raw`\G_m`}</M></C> (the multiplicative group
          scheme <M>{String.raw`\Spec k[t, t^{-1}]`}</M>, see{' '}
          <Ref to="/ch06#n6.6.E">Exercise 6.6.E</Ref>) with coordinate{' '}
          <M>{String.raw`t = y/x`}</M>, by showing an isomorphism of schemes, and showing that
          multiplication and inverse in both group varieties agree under this isomorphism.
        </p>
      </Exercise>

      <Exercise num="19.10.G" title="an even more degenerate elliptic curve">
        <p>
          Consider the genus 1 curve <M>{String.raw`C \subset \P^2_k`}</M> given by{' '}
          <M>{String.raw`y^2 z = x^3`}</M>, with the point <M>{String.raw`p = [0,1,0]`}</M>. Emulate
          the above argument to show that <M>{String.raw`C \setminus \{[0,0,1]\}`}</M> is a group
          variety. Show that it is isomorphic to <M>{String.raw`\A^1`}</M> (with additive group
          structure) with coordinate <M>{String.raw`t = x/y`}</M>, by showing an isomorphism of
          schemes, and showing that multiplication/addition and inverse in both group varieties
          agree under this isomorphism.
        </p>
      </Exercise>

      <p id="n19.10.7">
        <RunIn>
          19.10.7. <span className="mr-1 text-amber-600">⋆</span>Towards Poncelet&rsquo;s Porism.
        </RunIn>
      </p>

      <p>
        These ideas lead to a beautiful classical fact, Poncelet&rsquo;s Porism. (A{' '}
        <em>porism</em> is an archaic name for a type of mathematical result.)
      </p>

      <Fig id="19.8" />

      <Expand kind="widget" title="Close the chain once, and it closes from everywhere">
        <p>
          Tune the two conics until the chain of tangent lines closes up, then move the starting
          point: it stays closed. The reason is that the step map is a translation on a hidden
          elliptic curve, and a translation that is periodic at one point is periodic at all of them.
        </p>
        <PonceletWidget />
      </Expand>

      <NamedEnv num="19.10.8" label="Poncelet's Porism">
        <p>
          <em>
            Suppose <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> are two ellipses in{' '}
            <M>{String.raw`\R^2`}</M>, with <M>{String.raw`C`}</M> containing{' '}
            <M>{String.raw`D`}</M>. Choose any point <M>{String.raw`p_0`}</M> on{' '}
            <M>{String.raw`C`}</M>. Choose one of the two tangents <M>{String.raw`\ell_1`}</M> from{' '}
            <M>{String.raw`p_0`}</M> to <M>{String.raw`D`}</M>. Then <M>{String.raw`\ell_1`}</M>{' '}
            meets <M>{String.raw`C`}</M> at two points in total: <M>{String.raw`p_0`}</M> and
            another point <M>{String.raw`p_1`}</M>. From <M>{String.raw`p_1`}</M>, there are two
            tangents to <M>{String.raw`D`}</M>, <M>{String.raw`\ell_1`}</M> and another line{' '}
            <M>{String.raw`\ell_2`}</M>. The line <M>{String.raw`\ell_2`}</M> meets{' '}
            <M>{String.raw`C`}</M> at some other point <M>{String.raw`p_2`}</M>. Continue this to
            get a sequence of points <M>{String.raw`p_0, p_1, p_2, \dots`}</M>. Suppose this sequence
            starting with <M>{String.raw`p_0`}</M> is periodic, i.e.,{' '}
            <M>{String.raw`p_0 = p_n`}</M> for some <M>{String.raw`n`}</M>. Then it is periodic with{' '}
            <em>any</em> starting point <M>{String.raw`p \in C`}</M> (see Figure 19.8).
          </em>
        </p>
      </NamedEnv>

      <p>
        It is possible to prove Poncelet&rsquo;s Porism in an elementary manner, but a proof
        involving elliptic curves is quite beautiful, and gives connections to more sophisticated
        ideas. Rather than proving Poncelet&rsquo;s Porism, we discuss some related facts.
      </p>

      <Exercise num="19.10.H">
        <p>
          Suppose <M>{String.raw`E`}</M> is a smooth degree 3 projective plane curve over an
          algebraically closed field, <M>{String.raw`q, r \in E`}</M>, and <M>{String.raw`n`}</M> is
          a positive integer. Let <M>{String.raw`F \colon E \to E`}</M> be the morphism{' '}
          <M>{String.raw`x \mapsto t(r, t(q, x))`}</M>. Suppose that{' '}
          <M>{String.raw`F^n(p) = p`}</M> for some closed point <M>{String.raw`p \in E`}</M>. Show
          that <M>{String.raw`F^n(x) = x`}</M> for all points <M>{String.raw`x \in E`}</M>.
        </p>
      </Exercise>

      <p>
        You should feel the urge to improve this result. (Can you show that if{' '}
        <M>{String.raw`F^n(p) = p`}</M> for some <M>{String.raw`p \in E`}</M>, then{' '}
        <M>{String.raw`F^n`}</M> is the identity morphism on <M>{String.raw`E`}</M>? Can you extend
        this to the case where the base field is not algebraically closed?)
      </p>

      <Exercise num="19.10.I">
        <p>
          Suppose <M>{String.raw`E`}</M> is an ellipse in <M>{String.raw`\R^2`}</M>. For each point{' '}
          <M>{String.raw`(x, y) \in E`}</M>, there is another point{' '}
          <M>{String.raw`G(x,y) := (x, y')`}</M> (possibly the same), with the same first
          coordinate, corresponding to the &ldquo;other&rdquo; intersection of the vertical line
          through <M>{String.raw`(x,y)`}</M> with <M>{String.raw`E`}</M>. Similarly, there is
          another point <M>{String.raw`H(x,y) := (x', y)`}</M>, with the same second coordinate. Let{' '}
          <M>{String.raw`F = G \circ H`}</M>. Show that if{' '}
          <M>{String.raw`F^{17}(p) = p`}</M> for some point <M>{String.raw`p \in E`}</M>, then{' '}
          <M>{String.raw`F^{17}(x) = x`}</M> for all points <M>{String.raw`x \in E`}</M>. (See
          Figure 19.9, where 17 is replaced by 3.) Hint: this might be best done not using any fancy
          methods from algebraic geometry.
        </p>
      </Exercise>

      <p>
        Again, you should wish to improve this. To what extent is this dependent on the real
        numbers? What if the ellipse was instead a different conic section? (And what does this have
        to do with elliptic curves? Why is the conic called <M>{String.raw`E`}</M>?!)
      </p>

      <Fig id="19.9" />

      <Expand kind="widget" title="Run the staircase G ∘ H around an ellipse">
        <p>
          Each of <M>{String.raw`G`}</M> and <M>{String.raw`H`}</M> is an involution given by
          &ldquo;the other root of a quadratic&rdquo;, so each is visibly algebraic — the sum of the
          two roots is a linear function of the other coordinate. Their composite is a translation,
          and the whole of Exercise 19.10.I is the statement that a translation cannot be periodic at
          just one point.
        </p>
        <EllipseOrbitWidget />
      </Expand>

      <Exercise num="19.10.J" star={2}>
        <p>
          Let <M>{String.raw`k`}</M> be a field, algebraically closed purely for convenience.
          Suppose <M>{String.raw`Q`}</M> is a smooth quadric surface in{' '}
          <M>{String.raw`\P^3_k`}</M>, and <M>{String.raw`K`}</M> is a cone (a rank 3 quadric) in{' '}
          <M>{String.raw`\P^3`}</M>, such that <M>{String.raw`E = Q \cap K`}</M> is a smooth curve.
        </p>
        <p>(a) Show that <M>{String.raw`E`}</M> has genus 1.</p>
        <p>
          (b) If <M>{String.raw`\ell`}</M> is a line on <M>{String.raw`Q`}</M>, show that{' '}
          <M>{String.raw`E`}</M> meets <M>{String.raw`\ell`}</M> at two points (with multiplicity).
        </p>
        <p>
          (c) Fix one of the <C id="ruling">rulings</C> (family of lines) of{' '}
          <M>{String.raw`Q`}</M>. Show that there exists a morphism{' '}
          <M>{String.raw`G \colon E \to E`}</M> that takes a closed point <M>{String.raw`p`}</M> of{' '}
          <M>{String.raw`E`}</M>, and sends it to the other point of <M>{String.raw`E`}</M> on the
          line <M>{String.raw`\ell`}</M> in the ruling containing <M>{String.raw`p`}</M>.
        </p>
        <p>
          (d) Define <M>{String.raw`H \colon E \to E`}</M> similarly, using the other ruling of{' '}
          <M>{String.raw`Q`}</M>. Fix a positive integer <M>{String.raw`n`}</M>. Let{' '}
          <M>{String.raw`F = G \circ H`}</M>. Show that if <M>{String.raw`F^n(p) = p`}</M> for one
          closed point <M>{String.raw`p \in E`}</M>, then <M>{String.raw`F^n(x) = x`}</M> for all{' '}
          <M>{String.raw`x \in E`}</M>.
        </p>
      </Exercise>

      <p>
        We now connect Exercise 19.10.J to Poncelet&rsquo;s Porism 19.10.8. Let{' '}
        <M>{String.raw`v`}</M> be the cone point of <M>{String.raw`K`}</M>. Then{' '}
        <M>{String.raw`v \notin Q`}</M>, as otherwise <M>{String.raw`v`}</M> would be a singular
        point of <M>{String.raw`Q \cap K`}</M> (do you see why?). It is a fact that projection from{' '}
        <M>{String.raw`v`}</M> gives a morphism <M>{String.raw`Q \to \P^2_k`}</M> that is branched
        over a smooth conic <M>{String.raw`D`}</M>. (You may be able to make this precise, and prove
        it, after reading <Ref to="/ch21#s21.1">Chapter 21</Ref>.) The lines on{' '}
        <M>{String.raw`Q`}</M> project to tangent lines to <M>{String.raw`D`}</M> in{' '}
        <M>{String.raw`\P^2_k`}</M>. The projection from <M>{String.raw`v`}</M> contracts{' '}
        <M>{String.raw`K \setminus \{v\}`}</M> to a conic <M>{String.raw`C`}</M>. You may be able to
        interpret the statement of Poncelet&rsquo;s Porism 19.10.8 (for this <M>{String.raw`C`}</M>{' '}
        and <M>{String.raw`D`}</M>) in terms of Exercise 19.10.J. (Caution: the field is not
        algebraically closed in Poncelet&rsquo;s Porism 19.10.8, and <em>is</em> algebraically
        closed in Exercise 19.10.J.) You may even be able to take an arbitrary{' '}
        <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> as in Poncelet&rsquo;s Porism 19.10.8, and
        reverse-engineer <M>{String.raw`K`}</M> and <M>{String.raw`Q`}</M> as in Exercise 19.10.J,
        thereby proving Poncelet&rsquo;s Porism (and discovering why there is an elliptic curve
        hidden in its statement).
      </p>
    </Section>
  )
}
