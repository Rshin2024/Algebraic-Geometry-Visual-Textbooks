import {
  Section, M, MD, C, Expand, Fig, Theorem, Lemma, Proposition, Exercise, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  KrullPrincipalWidget, UFDWidget, SystemOfParametersWidget, PathologyWidget, HartogsWidget,
  ProjectiveMeetWidget,
} from './widgets'

export default function S11_3() {
  return (
    <Section num="11.3" title="Codimension one miracles: Krull’s and Hartogs’s Theorems">
      <p>
        In this section, we will explore a number of results related to codimension one. We
        introduce two results that apply in more general situations, and link functions and the
        codimension one points where they vanish: Krull’s Principal Ideal Theorem 11.3.3, and
        Algebraic Hartogs’s Lemma 11.3.11. We will find these two theorems very useful. For
        example, Krull’s Principal Ideal Theorem will help us compute codimensions, and will
        show us that codimension can behave oddly, and Algebraic Hartogs’s Lemma will give us a
        useful characterization of unique factorization domains (Proposition 11.3.5). The
        results in this section will require (locally) Noetherian hypotheses. They are harder,
        in that the proofs are technical, and don’t shed much light on the uses of the results.
        Thus it is more important to understand how to use these results than to be familiar
        with their proofs.
      </p>

      <p>
        <RunIn>11.3.1. Krull’s Principal Ideal Theorem.</RunIn> In a vector space, a single
        linear equation always cuts out a subspace of codimension 0 or 1 (and codimension 0
        occurs only when the equation is 0). The Principal Ideal Theorem, due to W. Krull,
        generalizes this linear algebra fact.
      </p>

      <Theorem num="11.3.2" title="Krull’s Principal Ideal Theorem, geometric version">
        <p>
          Suppose <M>{String.raw`X`}</M> is a locally Noetherian scheme, and{' '}
          <M>{String.raw`f`}</M> is a function. The irreducible components of{' '}
          <M>{String.raw`V(f)`}</M> are codimension 0 or 1.
        </p>
      </Theorem>

      <p>
        This is clearly a consequence of the following algebraic statement. You know enough to
        prove it for varieties (see Exercise 11.3.H), which is where we will use it most often.
        The full proof is technical, and included in <Ref to="/ch11#s11.5">§11.5</Ref> (see
        §11.5.2) only to show you that it isn’t excessively long.
      </p>

      <Theorem num="11.3.3" title="Krull’s Principal Ideal Theorem, algebraic version">
        <p>
          Suppose <M>{String.raw`A`}</M> is a Noetherian ring, and{' '}
          <M>{String.raw`f \in A`}</M>. Then every prime <M>{String.raw`\fp`}</M> minimal among
          those containing <M>{String.raw`f`}</M> has codimension at most 1. If furthermore{' '}
          <M>{String.raw`f`}</M> is not a zerodivisor, then every such prime{' '}
          <M>{String.raw`\fp`}</M> containing <M>{String.raw`f`}</M> has codimension precisely
          1.
        </p>
      </Theorem>

      <p>
        For example, locally principal closed subschemes have “codimension 0 or 1”, and{' '}
        <C id="effective-cartier-divisor">effective Cartier divisors</C> have “pure codimension
        1”. Here is another example, that you could certainly prove directly, without the
        Principal Ideal Theorem.
      </p>

      <Expand kind="widget" title="One equation, one step of codimension">
        <p>
          Krull’s theorem is the exact analogue of the linear algebra statement that one linear
          equation cuts a subspace down by at most one. The content lies in “at most”: a single
          equation may cut nothing at all (if it is <M>{String.raw`0`}</M>), and it may cut out
          several components at once, but it can never carve out something two steps deep in one
          go.
        </p>
        <KrullPrincipalWidget />
      </Expand>

      <Exercise num="11.3.A">
        <p>
          Show that an irreducible homogeneous polynomial in <M>{String.raw`n + 1`}</M>{' '}
          variables over a field <M>{String.raw`k`}</M> describes an integral scheme of
          dimension <M>{String.raw`n - 1`}</M> in <M>{String.raw`\P^n_k`}</M>.
        </p>
      </Exercise>

      <Exercise num="11.3.B">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring, and{' '}
          <M>{String.raw`f \in \fm`}</M>. Show that{' '}
          <M>{String.raw`\dim A/(f) \ge \dim A - 1`}</M>.
        </p>
      </Exercise>

      <Exercise num="11.3.C" title="important, to be used repeatedly">
        <p>This is a cool argument.</p>
        <p>
          (a){' '}
          <em>
            (Hypersurfaces meet everything of dimension at least 1 in projective space, unlike in
            affine space.)
          </em>{' '}
          Suppose <M>{String.raw`X`}</M> is a closed subset of <M>{String.raw`\P^n_k`}</M> of
          dimension at least 1, and <M>{String.raw`H`}</M> is a nonempty hypersurface in{' '}
          <M>{String.raw`\P^n_k`}</M>. Show that <M>{String.raw`H`}</M> meets{' '}
          <M>{String.raw`X`}</M>. (Hint: note that the affine cone over <M>{String.raw`H`}</M>{' '}
          contains the origin in <M>{String.raw`\A^{n+1}_k`}</M>. Apply Krull’s Principal Ideal
          Theorem 11.3.3 to the cone over <M>{String.raw`X`}</M>.)
        </p>
        <p>
          (b) Suppose <M>{String.raw`X \into \P^n_k`}</M> is a closed subset of dimension{' '}
          <M>{String.raw`r`}</M>. Show that any codimension <M>{String.raw`r`}</M> linear space
          meets <M>{String.raw`X`}</M>. Hint: Refine your argument in (a). (Exercise 11.3.F
          generalizes this to show that any two things in projective space that you would expect
          to meet for dimensional reasons do in fact meet.)
        </p>
        <p>
          (c) Show further that there is an intersection of <M>{String.raw`r+1`}</M> nonempty
          hypersurfaces missing <M>{String.raw`X`}</M>. (The key step: show that there is a
          hypersurface of sufficiently high degree that doesn’t contain any generic point of{' '}
          <M>{String.raw`X`}</M>. Show this by induction on the number of generic points. To get
          from <M>{String.raw`m`}</M> to <M>{String.raw`m + 1`}</M>: take a hypersurface not
          vanishing on <M>{String.raw`p_1, \ldots, p_m`}</M>. If it doesn’t vanish on{' '}
          <M>{String.raw`p_{m+1}`}</M>, we are done. Otherwise, call this hypersurface{' '}
          <M>{String.raw`f_{m+1}`}</M>. Do something similar with{' '}
          <M>{String.raw`m + 1`}</M> replaced by <M>{String.raw`i`}</M> for each{' '}
          <M>{String.raw`1 \le i \le m`}</M>. Then consider{' '}
          <M>{String.raw`\sum_i f_1 \cdots \widehat{f_i} \cdots f_{m+1}`}</M>.) If{' '}
          <M>{String.raw`k`}</M> is infinite, show that there is a codimension{' '}
          <M>{String.raw`r + 1`}</M> <em>linear subspace</em> missing <M>{String.raw`X`}</M>.
          (The key step: show that there is a hyperplane not containing any generic point of a
          component of <M>{String.raw`X`}</M>.)
        </p>
        <p>
          (d) If <M>{String.raw`k`}</M> is an infinite field, show that there is an intersection
          of <M>{String.raw`r`}</M> hyperplanes meeting <M>{String.raw`X`}</M> in a finite
          number of points. (We will see in Exercise 12.4.C that if{' '}
          <M>{String.raw`k = \overline{k}`}</M>, for “most” choices of these{' '}
          <M>{String.raw`r`}</M> hyperplanes, this intersection is reduced, and in Exercise
          18.6.N that the number of points is the “degree” of <M>{String.raw`X`}</M>. But first
          of course we must define “degree”.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Parallel lines, and where they really meet">
        <p>
          Part (a) is the projective-space miracle in its purest form. Two parallel lines in the
          affine plane miss each other; pass to the cones over them in{' '}
          <M>{String.raw`\A^3`}</M> and they are two planes through the origin, which always
          share a line. Krull’s theorem is exactly the tool that guarantees the cone stays big
          enough for that to happen.
        </p>
        <ProjectiveMeetWidget />
      </Expand>

      <p>
        The following exercise has nothing to do with the Principal Ideal Theorem, but its
        solution is similar to that of Exercise 11.3.C(c) (and you may wish to solve it first).
      </p>

      <Exercise num="11.3.D">
        <p>
          Prove Proposition 11.2.13 (prime avoidance). Hint: by induction on{' '}
          <M>{String.raw`n`}</M>. Don’t look in the literature — you might find a much longer
          argument.
        </p>
      </Exercise>

      <Exercise num="11.3.E" title="bound on codimension of intersections in 𝔸ⁿ_k">
        <p>
          Let <M>{String.raw`k`}</M> be a field. Suppose <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are equidimensional closed subvarieties (possibly singular) of
          codimension <M>{String.raw`m`}</M> and <M>{String.raw`n`}</M> respectively in{' '}
          <M>{String.raw`\A^d_k`}</M>. Show that every component of{' '}
          <M>{String.raw`X \cap Y`}</M> has codimension at most <M>{String.raw`m + n`}</M> in{' '}
          <M>{String.raw`\A^d_k`}</M> as follows. Show that the diagonal{' '}
          <M>{String.raw`\A^d_k \cong \Delta \subset \A^d_k \times_k \A^d_k`}</M> is a{' '}
          <C id="regular-embedding">regular embedding</C> of codimension{' '}
          <M>{String.raw`d`}</M>. (You will quickly guess the <M>{String.raw`d`}</M> equations
          for <M>{String.raw`\Delta`}</M>.) Figure out how to identify the intersection of{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> in <M>{String.raw`\A^d`}</M> with
          the intersection of <M>{String.raw`X \times Y`}</M> with{' '}
          <M>{String.raw`\Delta`}</M> in{' '}
          <M>{String.raw`\A^d \times_k \A^d_k`}</M>. Then show that locally,{' '}
          <M>{String.raw`X \cap Y`}</M> is cut out in <M>{String.raw`X \times Y`}</M> by{' '}
          <M>{String.raw`d`}</M> equations. Use Krull’s Principal Ideal Theorem 11.3.3. You will
          also need Exercise 11.2.E. (See Exercise 12.2.M for a generalization.)
        </p>
      </Exercise>

      <Exercise num="11.3.F" title="fun: generalizing Exercise 11.3.C(b)">
        <p>
          Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are equidimensional
          subvarieties of <M>{String.raw`\P^n`}</M> of codimensions <M>{String.raw`d`}</M> and{' '}
          <M>{String.raw`e`}</M> respectively, and <M>{String.raw`d + e \le n`}</M>. Show that{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> intersect. Hint: apply Exercise
          11.3.E to the affine cones of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>.
          Recall the argument you used in Exercise 11.3.C(a) or (b).
        </p>
      </Exercise>

      <Exercise num="11.3.G" title="useful">
        <p>
          Suppose <M>{String.raw`f`}</M> is an element of a Noetherian ring{' '}
          <M>{String.raw`A`}</M>, contained in no codimension zero or one prime ideals. Show
          that <M>{String.raw`f`}</M> is invertible. (Hint: if a function vanishes nowhere, it
          is invertible, by Exercise 4.3.G(b).)
        </p>
      </Exercise>

      <p>
        <RunIn>11.3.4. A useful characterization of unique factorization domains.</RunIn>
      </p>
      <p>
        We can use Krull’s Principal Ideal Theorem to prove one of the four useful criteria for
        unique factorization domains, promised in §5.4.6.
      </p>

      <Proposition num="11.3.5">
        <p>
          Suppose that <M>{String.raw`A`}</M> is a Noetherian integral domain. Then{' '}
          <M>{String.raw`A`}</M> is a unique factorization domain if and only if all codimension
          1 prime ideals are principal.
        </p>
      </Proposition>

      <p>
        This contains Lemma 11.1.6 and (in some sense) its converse. (In fact this result is
        true even without Noetherian hypotheses, without much more work; see{' '}
        <Cite k="Ka" at="Thm. 5, p. 4" />.)
      </p>

      <Proof>
        <p>
          One direction is Lemma 11.1.6: if <M>{String.raw`A`}</M> is a unique factorization
          domain, then all codimension 1 prime ideals are principal. So we assume conversely
          that all codimension 1 prime ideals of <M>{String.raw`A`}</M> are principal, and we
          will show that <M>{String.raw`A`}</M> is a unique factorization domain. Now each
          codimension one prime ideal, being principal, is generated by a prime element, which
          is unique up to multiplication by a unit. All prime elements of a ring are
          irreducible, by the usual argument. (Suppose <M>{String.raw`p \in A`}</M> is prime,
          and <M>{String.raw`p = ab`}</M>, with{' '}
          <M>{String.raw`a, b \in A \setminus \{0\}`}</M>. Then by primality of the ideal{' '}
          <M>{String.raw`(p)`}</M>, either <M>{String.raw`a`}</M> or <M>{String.raw`b`}</M> is
          in <M>{String.raw`(p)`}</M>, say without loss of generality{' '}
          <M>{String.raw`a = kp`}</M>. Then <M>{String.raw`p = kpb`}</M>, from which{' '}
          <M>{String.raw`1 = bk`}</M>, from which <M>{String.raw`b`}</M> is unit. Thus{' '}
          <M>{String.raw`p`}</M> is irreducible.) Conversely, if{' '}
          <M>{String.raw`a \in A`}</M> is irreducible, then by the Principal Ideal Theorem
          11.3.3, <M>{String.raw`V(a)`}</M> contains some codimension one point{' '}
          <M>{String.raw`[(p)]`}</M>, so <M>{String.raw`a \in (p)`}</M>, say{' '}
          <M>{String.raw`a = kp`}</M>. But by irreducibility of <M>{String.raw`a`}</M>, as{' '}
          <M>{String.raw`p`}</M> is not a unit, <M>{String.raw`k`}</M> must be a unit, from
          which <M>{String.raw`(a) = (p)`}</M>, so <M>{String.raw`a`}</M> is prime. Thus we have
          shown that the prime elements are the irreducible elements (and incidentally, that
          they are, up to multiplicative units, in correspondence with the codimension one prime
          ideals).
        </p>
        <p>
          Finally, <M>{String.raw`A`}</M> is a unique factorization domain by the usual
          argument: each nonunit nonzero element can be factored into a finite number of
          irreducibles, and the uniqueness of such a factorization can be shown using the fact
          that those irreducibles are also prime.
        </p>
      </Proof>

      <Expand kind="widget" title="Unique factorization, seen in codimension one">
        <p>
          The proposition converts a statement about factoring elements into a statement about
          the geometry of codimension 1 subsets. The quadric cone is the standard place to watch
          it fail: the ruling <M>{String.raw`x = z = 0`}</M> is a codimension 1 subset that no
          single equation cuts out, which is the same thing as the two factorizations{' '}
          <M>{String.raw`xy = z \cdot z`}</M>.
        </p>
        <UFDWidget />
      </Expand>

      <p>
        <RunIn>11.3.6. Generalizing Krull to more equations.</RunIn> The following
        generalization of Krull’s Principal Ideal Theorem looks like it might follow by
        induction from Krull, but it is more subtle. A proof is given in §11.5.3.
      </p>

      <Theorem num="11.3.7" title="Krull’s Height Theorem">
        <p>
          Suppose <M>{String.raw`X = \Spec A`}</M> where <M>{String.raw`A`}</M> is Noetherian,
          and <M>{String.raw`Z`}</M> is an irreducible component of{' '}
          <M>{String.raw`V(r_1, \ldots, r_\ell)`}</M>, where{' '}
          <M>{String.raw`r_1, \ldots, r_\ell \in A`}</M>. Then the codimension of{' '}
          <M>{String.raw`Z`}</M> is at most <M>{String.raw`\ell`}</M>.
        </p>
      </Theorem>

      <p>
        (As mentioned in §11.1.4, <em>height</em> is another common word for{' '}
        <em>codimension</em>.)
      </p>

      <Exercise num="11.3.H">
        <p>
          Prove Krull’s Height Theorem 11.3.7 (and hence Krull’s Principal Ideal Theorem 11.3.3)
          in the special case where <M>{String.raw`X`}</M> is an irreducible affine variety,
          i.e., if <M>{String.raw`A`}</M> is finitely generated domain over some field{' '}
          <M>{String.raw`k`}</M>. Show that <M>{String.raw`\dim Z \ge \dim X - \ell`}</M>. Hint:
          Theorem 11.2.9. It can help to localize <M>{String.raw`A`}</M> so that{' '}
          <M>{String.raw`Z = V(r_1, \ldots, r_\ell)`}</M>.
        </p>
      </Exercise>

      <Exercise num="11.3.I" title="important">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring.
        </p>
        <p>
          (a){' '}
          <em>(Noetherian local rings have finite dimension, promised in Remark 11.1.8)</em> Use
          Krull’s Height Theorem 11.3.7 to prove that if there are{' '}
          <M>{String.raw`g_1, \ldots, g_\ell`}</M> such that{' '}
          <M>{String.raw`V(g_1, \ldots, g_\ell) = \{[\fm]\}`}</M>, then{' '}
          <M>{String.raw`\dim A \le \ell`}</M>. Hence show that <M>{String.raw`A`}</M> has
          finite dimension. (For comparison, Noetherian rings in general may have infinite
          dimension, see Exercise 11.1.K.)
        </p>
        <p>
          (b) Let <M>{String.raw`d = \dim A`}</M>. Show that there exist{' '}
          <M>{String.raw`g_1, \ldots, g_d \in A`}</M> such that{' '}
          <M>{String.raw`V(g_1, \ldots, g_d) = \{[\fm]\}`}</M>. Hint: use induction on{' '}
          <M>{String.raw`d`}</M>. Find an equation <M>{String.raw`g_d`}</M> knocking the
          dimension down by 1, i.e.,{' '}
          <M>{String.raw`\dim A/(g_d) = \dim A - 1`}</M>. Suppose{' '}
          <M>{String.raw`\fp_1, \ldots \fp_n`}</M> correspond to the irreducible components of{' '}
          <M>{String.raw`\Spec A`}</M> of dimension <M>{String.raw`d`}</M>, and{' '}
          <M>{String.raw`\fq_i \supset \fp_i`}</M> are prime ideals corresponding to irreducible
          closed subsets of codimension 1 <em>and</em> dimension{' '}
          <M>{String.raw`d - 1`}</M>. Use prime avoidance (Proposition 11.2.13) to find{' '}
          <M>{String.raw`h_i \in \fq_i \setminus \cup_{j=1}^{n} \fp_j`}</M>. Let{' '}
          <M>{String.raw`g_d = \prod_{i=1}^{n} h_i`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>11.3.8.</RunIn> <em>Definition.</em> The geometric translation of the above
        exercise is the following. Given a <M>{String.raw`d`}</M>-dimensional “germ of a
        reasonable space” around a point <M>{String.raw`p`}</M>, <M>{String.raw`p`}</M> can be
        cut out set-theoretically by <M>{String.raw`d`}</M> equations, and we always need at
        least <M>{String.raw`d`}</M> equations. These <M>{String.raw`d`}</M> elements of{' '}
        <M>{String.raw`A`}</M> are called a{' '}
        <strong><C id="system-of-parameters">system of parameters</C></strong> for the
        Noetherian local ring <M>{String.raw`(A, \fm)`}</M>.
      </p>

      <Expand kind="widget" title="Cutting a point out, one equation at a time">
        <p>
          Krull’s Height Theorem is the “no faster than one step at a time” half; part (b) of
          Exercise 11.3.I is the “you can always go that fast” half. Together they say that the
          number of equations needed to isolate the closed point is exactly the dimension —
          which is a perfectly good alternative definition of dimension, and the one that
          generalises best.
        </p>
        <SystemOfParametersWidget />
      </Expand>

      <p>
        <RunIn>11.3.9. ⋆ Pathologies of the notion of “codimension”.</RunIn> We can use Krull’s
        Principal Ideal Theorem to produce the example of pathology in the notion of codimension
        promised earlier this chapter. Let <M>{String.raw`A = k[x]_{(x)}[t]`}</M>. In other
        words, elements of <M>{String.raw`A`}</M> are polynomials in <M>{String.raw`t`}</M>,
        whose coefficients are quotients of polynomials in <M>{String.raw`x`}</M>, where no
        factors of <M>{String.raw`x`}</M> appear in the denominator. (Warning:{' '}
        <M>{String.raw`A`}</M> is not <M>{String.raw`k[x,t]_{(x)}`}</M>.) Clearly,{' '}
        <M>{String.raw`A`}</M> is an integral domain, so <M>{String.raw`xt - 1`}</M> is not a
        zero divisor. You can verify that{' '}
        <M>{String.raw`A/(xt-1) \cong k[x]_{(x)}[1/x] \cong k(x)`}</M> — “in{' '}
        <M>{String.raw`k[x]_{(x)}`}</M>, we may divide by everything but <M>{String.raw`x`}</M>,
        and now we are allowed to divide by <M>{String.raw`x`}</M> as well” — so{' '}
        <M>{String.raw`A/(xt-1)`}</M> is a field. Thus <M>{String.raw`(xt-1)`}</M> is not just
        prime but also maximal. By Krull’s theorem, <M>{String.raw`(xt-1)`}</M> is codimension
        1. Thus <M>{String.raw`(0) \subset (xt-1)`}</M> is a maximal chain. However,{' '}
        <M>{String.raw`A`}</M> has dimension at least 2:{' '}
        <M>{String.raw`(0) \subset (t) \subset (x,t)`}</M> is a chain of prime ideals of length
        2. (In fact, <M>{String.raw`A`}</M> has dimension precisely 2, although we don’t need
        this fact in order to observe the pathology.) Thus we have a codimension 1 prime in a
        dimension 2 ring that is dimension 0. Here is a picture of this partially ordered set of
        ideals.
      </p>

      <MD>{String.raw`\begin{array}{ccc}
& (x,t) & \\[2pt]
& \big\vert & \\[2pt]
(t) & & (xt-1)\\[2pt]
\ \ \diagdown & & \diagup\ \ \\[2pt]
& (0) &
\end{array}`}</MD>

      <p>
        This example comes from geometry, and it is enlightening to draw a picture, see Figure
        11.2. <M>{String.raw`\Spec k[x]_{(x)}`}</M> corresponds to a “germ” of{' '}
        <M>{String.raw`\A^1_k`}</M> near the origin, and{' '}
        <M>{String.raw`\Spec k[x]_{(x)}[t]`}</M> corresponds to “this{' '}
        <M>{String.raw`\times`}</M> the affine line”. You may be able to see from the picture
        some motivation for this pathology — <M>{String.raw`V(xt-1)`}</M> doesn’t meet{' '}
        <M>{String.raw`V(x)`}</M>, so it can’t have any specialization on{' '}
        <M>{String.raw`V(x)`}</M>, and there is nowhere else for{' '}
        <M>{String.raw`V(xt-1)`}</M> to specialize. It is disturbing that this misbehavior turns
        up even in a relatively benign-looking ring.
      </p>

      <Fig id="11.2" />

      <Expand kind="widget" title="Why V(xt − 1) has nowhere to fall">
        <p>
          The surface is a germ of a line, thickened by a whole affine line of{' '}
          <M>{String.raw`t`}</M>’s. The hyperbola <M>{String.raw`xt = 1`}</M> runs off to
          infinity as <M>{String.raw`x \to 0`}</M>, so it never meets{' '}
          <M>{String.raw`V(x)`}</M> — and every other point of the base has been deleted by the
          localisation. There is therefore nothing for it to specialise to, and a closed point
          ends up only one step above the generic point.
        </p>
        <PathologyWidget />
      </Expand>

      <p>
        <RunIn>11.3.10. Algebraic Hartogs’s Lemma for Noetherian normal schemes.</RunIn>
      </p>
      <p>
        Hartogs’s Lemma in several complex variables states (informally) that a{' '}
        <C id="holomorphic-function">holomorphic function</C> defined away from a codimension
        two set can be extended over that. We now describe an algebraic analog, for Noetherian
        normal schemes. (It may also be profitably compared to the Second Riemann Extension
        Theorem.) We will use this repeatedly and relentlessly when connecting{' '}
        <C id="line-bundle">line bundles</C> and <C id="divisor">divisors</C>.
      </p>

      <Lemma num="11.3.11" title="Algebraic Hartogs’s Lemma">
        <p>
          Suppose <M>{String.raw`A`}</M> is a integrally closed Noetherian integral domain. Then
        </p>
        <MD>{String.raw`A = \cap_{\fp\ \text{codimension } 1} A_\fp.`}</MD>
      </Lemma>

      <p>
        The equality takes place in <M>{String.raw`K(A)`}</M>; recall that any localization of
        an integral domain <M>{String.raw`A`}</M> is naturally a subset of{' '}
        <M>{String.raw`K(A)`}</M> (Exercise 1.3.C). Warning: few people call this Algebraic
        Hartogs’s Lemma. I call it this because it parallels the statement in complex geometry.
      </p>

      <p>
        One might say that if <M>{String.raw`f \in K(A)`}</M> does not lie in{' '}
        <M>{String.raw`A_\fp`}</M> where <M>{String.raw`\fp`}</M> has codimension 1, then{' '}
        <M>{String.raw`f`}</M> has a pole at <M>{String.raw`[\fp]`}</M>, and if{' '}
        <M>{String.raw`f \in K(A)`}</M> lies in <M>{String.raw`\fp A_\fp`}</M> where{' '}
        <M>{String.raw`\fp`}</M> has codimension 1, then <M>{String.raw`f`}</M> has a zero at{' '}
        <M>{String.raw`[\fp]`}</M>. It is worth <em>geometrically</em> interpreting Algebraic
        Hartogs’s Lemma as saying that{' '}
        <em>
          a rational function on a Noetherian normal scheme with no poles is in fact regular
        </em>{' '}
        (an element of <M>{String.raw`A`}</M>). Informally:{' '}
        <em>“Noetherian normal schemes have the Hartogs property.”</em> (We will properly define
        zeros and poles in §12.5.7, see also Exercise 12.5.H.)
      </p>

      <p>
        One can state Algebraic Hartogs’s Lemma more generally in the case that{' '}
        <M>{String.raw`\Spec A`}</M> is a Noetherian normal scheme, meaning that{' '}
        <M>{String.raw`A`}</M> is a product of Noetherian normal integral domains; the reader
        may wish to do so.
      </p>

      <p>
        Another generalization (and something closer to the “right” statement) is that if{' '}
        <M>{String.raw`A`}</M> is a subring of a field <M>{String.raw`K`}</M>, then the integral
        closure of <M>{String.raw`A`}</M> in <M>{String.raw`K`}</M> is the intersection of all{' '}
        <C id="valuation-ring">valuation rings</C> of <M>{String.raw`K`}</M> containing{' '}
        <M>{String.raw`A`}</M>; see <Cite k="AtM" at="Cor. 5.22" /> for explanation and proof.
      </p>

      <Expand kind="widget" title="Everything bad happens in codimension one">
        <p>
          The lemma says the ring <M>{String.raw`A`}</M> can be recovered from its behaviour at
          codimension 1 points alone. Equivalently: a rational function cannot misbehave only at
          the origin of the plane — if it is regular along every curve, it is regular. Compare
          the complex-analytic statement, where a holomorphic function on{' '}
          <M>{String.raw`\C^2`}</M> minus a point extends across the point.
        </p>
        <HartogsWidget />
      </Expand>

      <p>
        <RunIn>11.3.12. ⋆⋆</RunIn> <em>Proof.</em> (This proof may be stated completely
        algebraically, but we state it as geometrically as possible, at the expense of making it
        longer. See <Cite k="Stacks" at="tag 031T" /> for another proof using Serre’s criterion
        for normality, which we prove in §26.3.) The left side is obviously contained in the
        right, so assume some <M>{String.raw`x`}</M> lies in every <M>{String.raw`A_\fp`}</M>{' '}
        but not in <M>{String.raw`A`}</M>. As in the proof of Proposition 5.4.2, we measure the
        failure of <M>{String.raw`x`}</M> to be a function (an element of{' '}
        <M>{String.raw`\Spec A`}</M>) with the “ideal of denominators” <M>{String.raw`I`}</M> of{' '}
        <M>{String.raw`x`}</M>:
      </p>

      <MD>{String.raw`I := \{r \in A \ :\ rx \in A\}.`}</MD>

      <p>
        (As an important remark not necessary for the proof: it is helpful to interpret the
        ideal of denominators as scheme-theoretically measuring the failure of{' '}
        <M>{String.raw`x`}</M> to be regular, or better, giving a scheme-theoretic structure to
        the locus where <M>{String.raw`x`}</M> is not regular.) As{' '}
        <M>{String.raw`1 \notin I`}</M>, we have <M>{String.raw`I \neq A`}</M>. Choose a minimal
        prime <M>{String.raw`\fq`}</M> containing <M>{String.raw`I`}</M>.
      </p>

      <p>
        Our second step in obtaining a contradiction is to focus near the point{' '}
        <M>{String.raw`[\fq]`}</M>, i.e., focus attention on <M>{String.raw`A_\fq`}</M> rather
        than <M>{String.raw`A`}</M>, and as a byproduct notice that{' '}
        <M>{String.raw`\codim \fq > 1`}</M>. The construction of the ideal of denominators
        behaves well with respect to localization — if <M>{String.raw`\fp`}</M> is any prime,
        then the ideal of denominators of <M>{String.raw`x`}</M> in{' '}
        <M>{String.raw`A_\fp`}</M> is <M>{String.raw`I_\fp`}</M>, and it again measures “the
        failure of Algebraic Hartogs’s Lemma for <M>{String.raw`x`}</M>,” this time in{' '}
        <M>{String.raw`A_\fp`}</M>. But Algebraic Hartogs’s Lemma is vacuously true for
        dimension 1 rings, so no codimension 1 prime contains <M>{String.raw`I`}</M>. Thus{' '}
        <M>{String.raw`\fq`}</M> has codimension at least 2. By localizing at{' '}
        <M>{String.raw`\fq`}</M>, we can assume that <M>{String.raw`A`}</M> is a local ring with
        maximal ideal <M>{String.raw`\fq`}</M>, and that <M>{String.raw`\fq`}</M> is the{' '}
        <em>only</em> prime containing <M>{String.raw`I`}</M>.
      </p>

      <p>
        In the third step, we construct a suitable multiple <M>{String.raw`z`}</M> of{' '}
        <M>{String.raw`x`}</M> that is still not a function on{' '}
        <M>{String.raw`\Spec A`}</M>, such that multiplying <M>{String.raw`z`}</M> by anything
        vanishing at <M>{String.raw`[\fq]`}</M> results in a function. (Translation:{' '}
        <M>{String.raw`z \notin A`}</M>, but <M>{String.raw`z\fq \subset A`}</M>.) As{' '}
        <M>{String.raw`\fq`}</M> is the only prime containing <M>{String.raw`I`}</M>,{' '}
        <M>{String.raw`\sqrt I = \fq`}</M> (Exercise 3.4.F), so as <M>{String.raw`\fq`}</M> is
        finitely generated, there is some <M>{String.raw`n`}</M> with{' '}
        <M>{String.raw`I \supset \fq^n`}</M> (do you see why?). Take the minimal such{' '}
        <M>{String.raw`n`}</M>, so <M>{String.raw`I \not\supset \fq^{n-1}`}</M>, and choose any{' '}
        <M>{String.raw`y \in \fq^{n-1} - I`}</M>. Let <M>{String.raw`z = yx`}</M>. As{' '}
        <M>{String.raw`y \notin I`}</M>, <M>{String.raw`z \notin A`}</M>. On the other hand,{' '}
        <M>{String.raw`y\fq \subset \fq^n \subset I`}</M>, so{' '}
        <M>{String.raw`z\fq \subset Ix \subset A`}</M>, so <M>{String.raw`z\fq`}</M> is an ideal
        of <M>{String.raw`A`}</M>, completing this step.
      </p>

      <p>
        Finally, we have two cases: either there is function vanishing on{' '}
        <M>{String.raw`[\fq]`}</M> that, when multiplied by <M>{String.raw`z`}</M>, doesn’t
        vanish on <M>{String.raw`[\fq]`}</M>; or else every function vanishing on{' '}
        <M>{String.raw`[\fq]`}</M>, multiplied by <M>{String.raw`z`}</M>, still vanishes on{' '}
        <M>{String.raw`[\fq]`}</M>. Translation: (i) either <M>{String.raw`z\fq`}</M> is
        contained in <M>{String.raw`\fq`}</M>, or (ii) it is not.
      </p>

      <p>
        (i) If <M>{String.raw`z\fq \subset \fq`}</M>, then we would have a finitely generated{' '}
        <M>{String.raw`A`}</M>-module (namely <M>{String.raw`\fq`}</M>) with a faithful{' '}
        <M>{String.raw`A[z]`}</M>-action, forcing <M>{String.raw`z`}</M> to be integral over{' '}
        <M>{String.raw`A`}</M> (and hence in <M>{String.raw`A`}</M>, as{' '}
        <M>{String.raw`A`}</M> is integrally closed) by Exercise 7.2.I, yielding a
        contradiction.
      </p>

      <p>
        (ii) If <M>{String.raw`z\fq`}</M> is an ideal of <M>{String.raw`A`}</M> not contained in
        the unique maximal ideal <M>{String.raw`\fq`}</M>, then it must be{' '}
        <M>{String.raw`A`}</M>! Thus <M>{String.raw`z\fq = A`}</M> from which{' '}
        <M>{String.raw`\fq = A(1/z)`}</M>, from which <M>{String.raw`\fq`}</M> is principal. But
        then{' '}
        <M>{String.raw`\codim \fq = \dim A \le \dim_{A/\fq} \fq/\fq^2 \le 1`}</M> (the
        inequality coming from principality of <M>{String.raw`\fq`}</M>), contradicting{' '}
        <M>{String.raw`\codim \fq \ge 2`}</M>. <span className="text-stone-400">□</span>
      </p>

      <p>
        <RunIn>11.3.13. ⋆ Lines on hypersurfaces, part 2.</RunIn> (Part 1 was §11.2.17.) We now
        give a geometric application of Krull’s Principal Ideal Theorem 11.3.3, applied through
        Exercise 11.3.C(a). Throughout, we work over an algebraically closed field{' '}
        <M>{String.raw`\overline{k}`}</M>.
      </p>

      <Exercise num="11.3.J">
        <p>(a) Suppose</p>
        <MD>{String.raw`f(x_0, \ldots, x_n) = f_d(x_1, \ldots, x_n) + x_0 f_{d-1}(x_1, \ldots, x_n) + \cdots + x_0^{d-1} f_1(x_1, \ldots, x_n)`}</MD>
        <p>
          is a homogeneous degree <M>{String.raw`d`}</M> polynomial (so{' '}
          <M>{String.raw`\deg f_i = i`}</M>) cutting out a hypersurface{' '}
          <M>{String.raw`X`}</M> in <M>{String.raw`\P^n`}</M> containing{' '}
          <M>{String.raw`p := [1, 0, \ldots, 0]`}</M>. Show that there is a line through{' '}
          <M>{String.raw`p`}</M> contained in <M>{String.raw`X`}</M> if and only if{' '}
          <M>{String.raw`f_1 = f_2 = \cdots = f_d = 0`}</M> has a common zero in{' '}
          <M>{String.raw`\P^{n-1} = \Proj \overline{k}[x_1, \ldots, x_n]`}</M>. (Hint: given a
          common zero <M>{String.raw`[a_1, \ldots, a_n] \in \P^{n-1}`}</M>, show that line
          joining <M>{String.raw`p`}</M> to <M>{String.raw`[0, a_1, \ldots, a_n]`}</M> is
          contained in <M>{String.raw`X`}</M>.)
        </p>
        <p>
          (b) If <M>{String.raw`d \le n - 1`}</M>, show that through any point{' '}
          <M>{String.raw`p \in X`}</M>, there is a line contained in <M>{String.raw`X`}</M>.
          Hint: Exercise 11.3.C(a).
        </p>
        <p>
          (c) If <M>{String.raw`d \ge n`}</M>, show that for “most hypersurfaces”{' '}
          <M>{String.raw`X`}</M> of degree <M>{String.raw`d`}</M> in{' '}
          <M>{String.raw`\P^n`}</M> (for all hypersurfaces whose corresponding point in the
          parameter space <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M> — cf. Remark 4.5.3 and
          Exercise 8.2.K — lies in some nonempty Zariski-open subset), “most points{' '}
          <M>{String.raw`p \in X`}</M>” (all points in a nonempty dense Zariski-open subset of{' '}
          <M>{String.raw`X`}</M>) have no lines in <M>{String.raw`X`}</M> passing through them.
          (Hint: first show that there is a single <M>{String.raw`p`}</M> in a single{' '}
          <M>{String.raw`X`}</M> contained in no line. Chevalley’s Theorem 7.4.2 may help.)
        </p>
      </Exercise>

      <p>
        <RunIn>11.3.14.</RunIn> <em>Remark.</em> A projective (or proper){' '}
        <M>{String.raw`\overline{k}`}</M>-variety <M>{String.raw`X`}</M> is{' '}
        <strong>uniruled</strong> if every point <M>{String.raw`p \in X`}</M> is contained in
        some <M>{String.raw`\P^1 \subset X`}</M>. (We won’t use this word beyond this remark.)
        Part (b) shows that all hypersurfaces of degree at most{' '}
        <M>{String.raw`n - 1`}</M> are uniruled. One can show (using methods beyond what we know
        now, see <Cite k="Ko1" at="Cor. IV.1.11" />) that if{' '}
        <M>{String.raw`\operatorname{char} \overline{k} = 0`}</M>, then every smooth
        hypersurface of degree at least <M>{String.raw`n + 1`}</M> in{' '}
        <M>{String.raw`\P^n_{\overline{k}}`}</M> is <em>not</em> uniruled (thus making the open
        set in (c) explicit). Furthermore, smooth hypersurfaces of degree{' '}
        <M>{String.raw`n`}</M> <em>are</em> uniruled, but covered by conics rather than lines.
        Thus there is a strong difference in how hypersurfaces, behave depending on how the
        degree relates to <M>{String.raw`n + 1`}</M>. This is true in many other ways as well.
        Smooth hypersurfaces of degree less than <M>{String.raw`n + 1`}</M> are examples of{' '}
        <em><C id="fano-variety">Fano</C></em> varieties; smooth hypersurfaces of degree{' '}
        <M>{String.raw`n + 1`}</M> are examples of{' '}
        <em><C id="calabi-yau-variety">Calabi-Yau</C></em> varieties (with the possible
        exception of <M>{String.raw`n = 1`}</M>, depending on the definition); and smooth
        hypersurfaces of degree greater than <M>{String.raw`n + 1`}</M> are examples of{' '}
        <em><C id="general-type-variety">general type</C></em> varieties. We define these terms
        in §21.5.5.
      </p>
    </Section>
  )
}
