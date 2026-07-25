import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Definition, Proof, RunIn, Ref,
} from '@/ui'
import { HilbertPolynomialWidget, BezoutWidget } from './widgets'

export default function S1806() {
  return (
    <Section num="18.6" title="Hilbert functions, Hilbert polynomials, and genus">
      <p>
        If <M>{String.raw`\sF`}</M> is a coherent sheaf on a projective <M>{String.raw`k`}</M>-scheme{' '}
        <M>{String.raw`X \subset \P^n`}</M>, define the <strong>Hilbert function</strong> of{' '}
        <M>{String.raw`\sF`}</M> by
      </p>

      <MD>{String.raw`h_{\sF}(m) := h^0(X, \sF(m)).`}</MD>

      <p>
        The Hilbert function of <M>{String.raw`X`}</M> is the Hilbert function of the{' '}
        <C id="structure-sheaf">structure sheaf</C>. The ancients were aware that the Hilbert function is
        &ldquo;eventually polynomial&rdquo;, i.e., for large enough <M>{String.raw`m`}</M>, it agrees with some
        polynomial. This polynomial contains lots of interesting geometric information, as we will soon see. In
        modern language, we expect that this &ldquo;eventual polynomiality&rdquo; arises because the Euler
        characteristic should be a polynomial, and that for <M>{String.raw`m \gg 0`}</M>, the higher cohomology
        vanishes. This is indeed the case, as we now verify.
      </p>

      <Theorem num="18.6.1">
        <p>
          <em>
            If <M>{String.raw`\sF`}</M> is a coherent sheaf on a projective <M>{String.raw`k`}</M>-scheme{' '}
            <M>{String.raw`X \into \P^n_k`}</M>, <M>{String.raw`\chi(X, \sF(m))`}</M> is a polynomial of degree
            equal to <M>{String.raw`\dim \Supp \sF`}</M>. Hence by Serre vanishing (Theorem 18.1.4 (ii)), for{' '}
            <M>{String.raw`m \gg 0`}</M>, <M>{String.raw`h^0(X, \sF(m))`}</M> is a polynomial{' '}
            <M>{String.raw`p_{\sF}(m)`}</M> of degree <M>{String.raw`\dim \Supp \sF`}</M>. In particular, for{' '}
            <M>{String.raw`m \gg 0`}</M>, <M>{String.raw`h^0(X, \sO_X(m))`}</M> is polynomial with degree equal
            to <M>{String.raw`\dim X`}</M>.
          </em>
        </p>
      </Theorem>

      <Definition num="18.6.2">
        <p>
          The polynomial <M>{String.raw`p_{\sF}(m)`}</M> defined in Theorem 18.6.1 is called the{' '}
          <strong><C id="hilbert-polynomial">Hilbert polynomial</C></strong>. If{' '}
          <M>{String.raw`X \subset \P^n`}</M> is a projective <M>{String.raw`k`}</M>-scheme, define{' '}
          <M>{String.raw`p_X(m) := p_{\sO_X}(m)`}</M>.
        </p>
      </Definition>

      <p>
        In Theorem 18.6.1, <M>{String.raw`\sO_X(m)`}</M> is the restriction or pullback of{' '}
        <M>{String.raw`\sO_{\P^n_k}(m)`}</M>. Both the degree of the <M>{String.raw`0`}</M> polynomial and the
        dimension of the empty set are defined to be <M>{String.raw`-1`}</M>. In particular, the only coherent
        sheaf with Hilbert polynomial <M>{String.raw`0`}</M> is the zero-sheaf.
      </p>

      <p>
        This argument uses the notion of <C id="associated-point">associated points</C> of a coherent sheaf on a
        locally Noetherian scheme, §13.6.5. (The resolution given by the Hilbert Syzygy Theorem, §15.3.2, can
        give a shorter proof; but we haven&rsquo;t proved the Hilbert Syzygy Theorem.)
      </p>

      <Proof>
        <p>
          Define <M>{String.raw`p_{\sF}(m) = \chi(X, \sF(m))`}</M>. We will show that{' '}
          <M>{String.raw`p_{\sF}(m)`}</M> is a polynomial of the desired degree.
        </p>
        <p>
          We first use Exercise 18.2.H to reduce to the case where <M>{String.raw`k`}</M> is algebraically
          closed, and in particular infinite. (This is one of those cases where even if you are concerned with
          potentially arithmetic questions over some non-algebraically closed field like{' '}
          <M>{String.raw`\F_p`}</M>, you are forced to consider the &ldquo;geometric&rdquo; situation where the
          base field is algebraically closed.)
        </p>
        <p>
          The coherent sheaf <M>{String.raw`\sF`}</M> has a finite number of associated points. We show a useful
          fact that we will use again.
        </p>

        <Exercise num="18.6.A">
          <p>
            Suppose <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-scheme with{' '}
            <M>{String.raw`k`}</M> infinite, and <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
            <M>{String.raw`X`}</M>. Show that if <M>{String.raw`\sL`}</M> is a{' '}
            <C id="very-ample">very ample</C> invertible sheaf on <M>{String.raw`X`}</M>, then there is an
            effective Cartier divisor <M>{String.raw`D`}</M> on <M>{String.raw`X`}</M> with{' '}
            <M>{String.raw`\sL \cong \sO(D)`}</M>, and where <M>{String.raw`D`}</M> does not meet the associated
            points of <M>{String.raw`\sF`}</M>. (Hint: show that given any finite set of points of{' '}
            <M>{String.raw`\P^n_k`}</M>, there is a hyperplane not containing any of them. This is a variant of
            the key step in Exercise 11.3.C(c).)
          </p>
        </Exercise>

        <p>
          Thus there is a hyperplane <M>{String.raw`x = 0`}</M> (<M>{String.raw`x \in \Gamma(X, \sO(1))`}</M>)
          missing this finite number of points. (This is where we use the infinitude of{' '}
          <M>{String.raw`k`}</M>.)
        </p>

        <p>
          Then the map <M>{String.raw`\sF(-1) \xrightarrow{\ \times x\ } \sF`}</M> is injective (on any affine
          open subset, <M>{String.raw`\sF`}</M> corresponds to a module, and <M>{String.raw`x`}</M> is not a{' '}
          <C id="zerodivisor">zerodivisor</C> on that module, as it doesn&rsquo;t vanish at any associated point
          of that module, see Theorem 5.5.10(c)). Thus we have a short exact sequence
        </p>

        <EqTag tag="18.6.2.1">{String.raw`0 \longrightarrow \sF(-1) \longrightarrow \sF \longrightarrow \sG \longrightarrow 0`}</EqTag>

        <p>where <M>{String.raw`\sG`}</M> is a coherent sheaf.</p>

        <Exercise num="18.6.B">
          <p>
            Show that <M>{String.raw`\Supp \sG = (\Supp \sF) \cap V(x)`}</M>. (Hint: show that{' '}
            <M>{String.raw`\sF(-1) \to \sF`}</M> is an isomorphism away from <M>{String.raw`V(x)`}</M>, and
            hence <M>{String.raw`\sG = 0`}</M> on this locus. If <M>{String.raw`p \in V(x)`}</M>, show that the{' '}
            <M>{String.raw`\sF(-1)|_p \to \sF|_p`}</M> is the <M>{String.raw`0`}</M> map, and hence{' '}
            <M>{String.raw`\sF|_p \to \sG|_p`}</M> is an isomorphism.)
          </p>
        </Exercise>

        <p>
          Hence <M>{String.raw`V(x)`}</M> meets all positive-dimensional components of{' '}
          <M>{String.raw`\Supp \sF`}</M> (Exercise 11.3.C(a)), so{' '}
          <M>{String.raw`\dim \Supp \sG = \dim \Supp \sF - 1`}</M> by Krull&rsquo;s Principal Ideal Theorem
          11.3.3 unless <M>{String.raw`\sF = 0`}</M> (in which case we already know the result, so assume this
          is not the case). Twisting (18.6.2.1) by <M>{String.raw`\sO(m)`}</M> yields
        </p>

        <MD>{String.raw`0 \longrightarrow \sF(m-1) \longrightarrow \sF(m) \longrightarrow \sG(m) \longrightarrow 0`}</MD>

        <p>
          Euler characteristics are additive in exact sequences (Exercise 18.4.A), from which{' '}
          <M>{String.raw`p_{\sF}(m) - p_{\sF}(m-1) = p_{\sG}(m)`}</M>. Now <M>{String.raw`p_{\sG}(m)`}</M> is a
          polynomial of degree <M>{String.raw`\dim \Supp \sF - 1`}</M>.
        </p>

        <p>
          The result is then a consequence from the following elementary fact about polynomials in one variable.
        </p>

        <Exercise num="18.6.C">
          <p>
            Suppose <M>{String.raw`f`}</M> and <M>{String.raw`g`}</M> are functions on the integers,{' '}
            <M>{String.raw`f(m+1) - f(m) = g(m)`}</M> for all <M>{String.raw`m`}</M>, and{' '}
            <M>{String.raw`g(m)`}</M> is a polynomial of degree <M>{String.raw`d \geq 0`}</M>. Show that{' '}
            <M>{String.raw`f`}</M> is a polynomial of degree <M>{String.raw`d+1`}</M>.
          </p>
        </Exercise>
      </Proof>

      <p>
        <RunIn>Example 1.</RunIn>
        The Hilbert polynomial of projective space is{' '}
        <M>{String.raw`p_{\P^n}(m) = \binom{n+m}{m}`}</M>, where we interpret this as the polynomial{' '}
        <M>{String.raw`(m+1)\cdots(m+n)/n!`}</M>.
      </p>

      <p>
        <RunIn>Example 2.</RunIn>
        Suppose <M>{String.raw`H`}</M> is a degree <M>{String.raw`d`}</M> hypersurface in{' '}
        <M>{String.raw`\P^n`}</M>, with <M>{String.raw`i \colon H \into \P^n`}</M> the closed embedding. Then
        from the closed subscheme exact sequence
      </p>

      <MD>{String.raw`0 \longrightarrow \sO_{\P^n}(-d) \longrightarrow \sO_{\P^n} \longrightarrow i_* \sO_H \longrightarrow 0,`}</MD>

      <p>we have</p>

      <EqTag tag="18.6.2.2">{String.raw`p_H(m) = p_{\P^n}(m) - p_{\P^n}(m-d) = \binom{n+m}{n} - \binom{m+n-d}{n}.`}</EqTag>

      <p>
        (Implicit in this argument is the fact that{' '}
        <M>{String.raw`(i_* \sO_H) \otimes \sO_{\P^n}(m) \cong i_*(\sO_H \otimes i^* \sO_{\P^n}(m))`}</M>. This
        follows from the projection formula, Exercise 16.3.H(b). You can also show this directly with transition
        functions.)
      </p>

      <Expand kind="widget" title="Plug 0 into the Hilbert polynomial and out falls the genus">
        <p>
          A hypersurface&rsquo;s Hilbert polynomial is a difference of two binomial coefficients, and everything
          the ancients wanted from it is read off in two places: the leading coefficient gives the degree, and
          the value at <M>{String.raw`m = 0`}</M> — where the Hilbert <em>function</em> and the Hilbert{' '}
          <em>polynomial</em> disagree — gives <M>{String.raw`\chi(\sO_X)`}</M>, and hence the arithmetic genus.
        </p>
        <HilbertPolynomialWidget />
      </Expand>

      <Exercise num="18.6.D">
        <p>
          Show that the <C id="twisted-cubic">twisted cubic</C> (<M>{String.raw`\P^1`}</M> embedded in{' '}
          <M>{String.raw`\P^3`}</M> by the complete linear series{' '}
          <M>{String.raw`|\sO_{\P^1}(3)|`}</M>) has Hilbert polynomial <M>{String.raw`3m+1`}</M>. (The twisted
          cubic was defined in Exercise 8.2.A.)
        </p>
      </Exercise>

      <Exercise num="18.6.E">
        <p>
          More generally, find the Hilbert polynomial for the <M>{String.raw`d`}</M>th{' '}
          <C id="veronese-embedding">Veronese embedding</C> of <M>{String.raw`\P^n`}</M> (i.e., the closed
          embedding of <M>{String.raw`\P^n`}</M> in a bigger projective space by way of the line bundle{' '}
          <M>{String.raw`\sO(d)`}</M>, §8.2.6).
        </p>
      </Exercise>

      <Exercise num="18.6.F" title="to be used several times in Chapter 19">
        <p>Suppose</p>
        <MD>{String.raw`X \; \overset{i}{\into} \; Y \; \into \; \P^n_k`}</MD>
        <p>is a sequence of closed embeddings.</p>
        <p>
          (a) Show that <M>{String.raw`p_X(m) \leq p_Y(m)`}</M> for <M>{String.raw`m \gg 0`}</M>. Hint: let{' '}
          <M>{String.raw`\sI_{X/Y}`}</M> be the ideal sheaf of <M>{String.raw`X`}</M> in{' '}
          <M>{String.raw`Y`}</M>. Consider the exact sequence
        </p>
        <MD>{String.raw`0 \longrightarrow \sI_{X/Y}(m) \longrightarrow \sO_Y(m) \longrightarrow i_* \sO_X(m) \longrightarrow 0.`}</MD>
        <p>
          (b) If <M>{String.raw`p_X(m) = p_Y(m)`}</M> for <M>{String.raw`m \gg 0`}</M>, show that{' '}
          <M>{String.raw`X = Y`}</M>. Hint: Show that if the Hilbert polynomial of a coherent sheaf{' '}
          <M>{String.raw`\sF`}</M> is <M>{String.raw`0`}</M>, then <M>{String.raw`\sF = 0`}</M>. (Handy trick:
          For <M>{String.raw`m \gg 0`}</M>, <M>{String.raw`\sF(m)`}</M> is generated by global sections.) Apply
          this to <M>{String.raw`\sF = \sI_{X/Y}`}</M>.
        </p>
      </Exercise>

      <p>
        From the Hilbert polynomial, we can extract many invariants, of which two are particularly important.
        The first is the degree, and the second is the arithmetic genus (<Ref to="/ch18#s18.6">§18.6.6</Ref>).
        The <strong><C id="degree-of-a-variety">degree</C></strong> of a projective{' '}
        <M>{String.raw`k`}</M>-scheme of dimension <M>{String.raw`n`}</M> is defined to be leading coefficient
        of the Hilbert polynomial (the coefficient of <M>{String.raw`m^n`}</M>) times{' '}
        <M>{String.raw`n!`}</M>.
      </p>

      <p>
        Using the examples above, we see that the degree of <M>{String.raw`\P^n`}</M> in itself is{' '}
        <M>{String.raw`1`}</M>. The degree of the twisted cubic is <M>{String.raw`3`}</M>.
      </p>

      <Exercise num="18.6.G">
        <p>
          Show that the degree is always an integer. Hint: by induction, show that any polynomial in{' '}
          <M>{String.raw`m`}</M> of degree <M>{String.raw`k`}</M> taking on only integer values must have
          coefficient of <M>{String.raw`m^k`}</M> an integral multiple of <M>{String.raw`1/k!`}</M>. Hint for
          this: if <M>{String.raw`f(x)`}</M> takes on only integral values and is of degree{' '}
          <M>{String.raw`k`}</M>, then <M>{String.raw`f(x+1) - f(x)`}</M> takes on only integral values and is
          of degree <M>{String.raw`k-1`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.6.H">
        <p>
          Show that the degree of a degree <M>{String.raw`d`}</M> hypersurface (Definition 8.2.2) is{' '}
          <M>{String.raw`d`}</M> (preventing a notational crisis).
        </p>
      </Exercise>

      <Exercise num="18.6.I">
        <p>
          Suppose a curve <M>{String.raw`C`}</M> is embedded in projective space via an invertible sheaf of
          degree <M>{String.raw`d`}</M> (as defined in <Ref to="/ch18#s18.4">§18.4.4</Ref>). In other words,
          this line bundle determines a closed embedding. Show that the degree of <M>{String.raw`C`}</M> under
          this embedding is <M>{String.raw`d`}</M>, preventing another notational crisis. Hint: Riemann-Roch,
          Exercise 18.4.B. (A similar notational crisis was averted in Exercise 17.4.F.)
        </p>
      </Exercise>

      <Exercise num="18.6.J">
        <p>
          Show that the degree of the <M>{String.raw`d`}</M>th Veronese embedding of{' '}
          <M>{String.raw`\P^n`}</M> is <M>{String.raw`d^n`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.6.K" title="Bézout’s Theorem, generalizing Exercises 8.2.E and 16.4.I">
        <p>
          Suppose <M>{String.raw`X`}</M> is a projective scheme of dimension at least 1, and{' '}
          <M>{String.raw`H`}</M> is a hypersurface not containing any associated points of{' '}
          <M>{String.raw`X`}</M>. (For example, if <M>{String.raw`X`}</M> is reduced and thus has no embedded
          points, we are just requiring <M>{String.raw`H`}</M> not to contain any irreducible components of{' '}
          <M>{String.raw`X`}</M>.) Show that{' '}
          <M>{String.raw`\deg(H \cap X) = (\deg H)(\deg X)`}</M>. (As an example, we have{' '}
          <strong><C id="bezouts-theorem">Bézout&rsquo;s Theorem</C> for plane curves</strong>: if{' '}
          <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> are plane curves of degrees{' '}
          <M>{String.raw`m`}</M> and <M>{String.raw`n`}</M> respectively, with no common components, then{' '}
          <M>{String.raw`C`}</M> and <M>{String.raw`D`}</M> meet at <M>{String.raw`mn`}</M> points, counted with
          appropriate multiplicity.)
        </p>
      </Exercise>

      <p>
        <RunIn>18.6.3.</RunIn>
        This is a very handy result! For example: if two projective plane curves of degree{' '}
        <M>{String.raw`m`}</M> and degree <M>{String.raw`n`}</M> share no irreducible components, then they
        intersect in <M>{String.raw`mn`}</M> points, counted with appropriate multiplicity. (To apply Exercise
        18.6.K, you need to know that plane curves have no embedded points. You can either do this using
        Exercise 5.5.I, or save time by assuming that one of the curves is reduced.) The notion of{' '}
        <em>multiplicity of intersection</em> is just the degree of the intersection as a{' '}
        <M>{String.raw`k`}</M>-scheme.
      </p>

      <Expand kind="widget" title="Count the mn points">
        <p>
          The cheapest instance of Bézout is a union of <M>{String.raw`m`}</M> lines meeting a union of{' '}
          <M>{String.raw`n`}</M> lines. Nothing is hidden, and the count is manifestly{' '}
          <M>{String.raw`mn`}</M>; the content of the theorem is that this number is stable when the curves are
          bent into anything else of the same degrees, provided you count with multiplicity.
        </p>
        <BezoutWidget />
      </Expand>

      <Exercise num="18.6.L">
        <p>
          Suppose <M>{String.raw`C`}</M> is a degree 1 curve in <M>{String.raw`\P^3_k`}</M> (or more precisely,
          a degree 1 pure-one-dimensional closed subscheme of <M>{String.raw`\P^3_k`}</M>). Show that{' '}
          <M>{String.raw`C`}</M> is a line. Hint: reduce to the case{' '}
          <M>{String.raw`k = \overline{k}`}</M>. Suppose <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> are
          distinct closed points on <M>{String.raw`C`}</M>. Use Bézout&rsquo;s Theorem (Exercise 18.6.K) to show
          that any hyperplane containing <M>{String.raw`p`}</M> and <M>{String.raw`q`}</M> must contain{' '}
          <M>{String.raw`C`}</M>, and thus that <M>{String.raw`C \subset \overline{pq}`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.6.M" title="fun">
        <p>
          Let <M>{String.raw`k`}</M> be a field, which we assume to be algebraically closed for convenience
          (although you are free to remove this hypothesis if you wish). Suppose <M>{String.raw`C`}</M> is a
          degree <M>{String.raw`d`}</M> integral curve in <M>{String.raw`\P^N_k`}</M> with{' '}
          <M>{String.raw`N \geq d`}</M>. Show that <M>{String.raw`C`}</M> is contained in a linear{' '}
          <M>{String.raw`\P^d_k \subset \P^N_k`}</M>. (Exercise 18.6.L is not quite a special case of this
          problem, but the hint may still be helpful.)
        </p>
      </Exercise>

      <Exercise num="18.6.N" title="a form of Bézout’s Theorem">
        <p>
          Classically, the degree of a complex projective variety of dimension <M>{String.raw`n`}</M> was
          defined as follows. We slice the variety with <M>{String.raw`n`}</M> generally chosen hyperplanes.
          Then the intersection will be a finite number of reduced points, by Exercise 12.4.C (a consequence of
          Bertini&rsquo;s Theorem 12.4.2). The degree is this number of points. Use Bézout&rsquo;s Theorem to
          make sense of this in a way that agrees with our definition of degree. You will need to assume that{' '}
          <M>{String.raw`k`}</M> is infinite.
        </p>
      </Exercise>

      <p>
        Thus the classical definition of the degree, which involved making a choice and then showing that the
        result is independent of choice, has been replaced by making a cohomological definition involving Euler
        characteristics. This should remind you of how we got around to &ldquo;correctly&rdquo; understanding
        the degree of a line bundle. It was traditionally defined as the degree of a divisor of any nonzero
        rational section (Important Exercise 18.4.C), and we found a better definition in terms of Euler
        characteristics (<Ref to="/ch18#s18.4">§18.4.4</Ref>).
      </p>

      <p>
        <RunIn>
          18.6.4. ⋆⋆Aside: Connection to the topological definition of degree (for those with sufficient
          background).
        </RunIn>
        Another definition of degree of a dimension <M>{String.raw`d`}</M> complex projective variety{' '}
        <M>{String.raw`X \subset \P^n_{\C}`}</M> is as the number <M>{String.raw`d`}</M> such that{' '}
        <M>{String.raw`[X]`}</M> is <M>{String.raw`d`}</M> times the &ldquo;positive&rdquo; generator of{' '}
        <M>{String.raw`H_{2d}(\P^n_{\C}, \Z)`}</M>. over <M>{String.raw`\C`}</M>. You can show this by induction
        on <M>{String.raw`d`}</M> as follows. Suppose <M>{String.raw`X`}</M> is a complex projective variety of
        dimension <M>{String.raw`d`}</M>. For a generally chosen hyperplane,{' '}
        <M>{String.raw`H \cap X`}</M> is a complex projective variety of (complex) dimension{' '}
        <M>{String.raw`d-1`}</M>. (Do you see why?) Show that{' '}
        <M>{String.raw`[H \cap X] = c_1(\sO(1)) \cup [X]`}</M> in{' '}
        <M>{String.raw`H_{2(d-1)}(X, \Z)`}</M>, by suitably generalizing the solution to Exercise 18.4.G. (A
        further generalization is given in §20.1.7.) For this reason, <M>{String.raw`c_1(\sO(1))`}</M> is often
        called the &ldquo;hyperplane class&rdquo;.
      </p>

      <p>
        <RunIn>18.6.5. Revisiting an earlier example.</RunIn>
        We revisit the enlightening example of Example 9.3.3 and §17.4.9: let{' '}
        <M>{String.raw`k = \Q`}</M>, and consider the parabola <M>{String.raw`x = y^2`}</M>. We intersect it
        with the four lines, <M>{String.raw`x = 1`}</M>, <M>{String.raw`x = 0`}</M>,{' '}
        <M>{String.raw`x = -1`}</M>, and <M>{String.raw`x = 2`}</M>, and see that we get 2 each time (counted
        with the same convention as with the last time we saw this example).
      </p>

      <p>
        If we intersect it with <M>{String.raw`y = 2`}</M>, we only get one point — but that&rsquo;s because
        this isn&rsquo;t a projective curve, and we really should be doing this intersection on{' '}
        <M>{String.raw`\P^2_k`}</M>, and in this case, the conic meets the line in two points, one of which is
        &ldquo;at <M>{String.raw`\infty`}</M>&rdquo;.
      </p>

      <Exercise num="18.6.O">
        <p>
          Show that the degree of the <M>{String.raw`d`}</M>-fold Veronese embedding of{' '}
          <M>{String.raw`\P^n`}</M> is <M>{String.raw`d^n`}</M> in a different way from Exercise 18.6.J as
          follows. Let <M>{String.raw`v_d \colon \P^n \to \P^N`}</M> be the Veronese embedding. To find the
          degree of the image, we intersect it with <M>{String.raw`n`}</M> hyperplanes in{' '}
          <M>{String.raw`\P^N`}</M> (scheme-theoretically), and find the number of intersection points (counted
          with multiplicity). But the pullback of a hyperplane in <M>{String.raw`\P^N`}</M> to{' '}
          <M>{String.raw`\P^n`}</M> is a degree <M>{String.raw`d`}</M> hypersurface. Perform this intersection
          in <M>{String.raw`\P^n`}</M>, and use Bézout&rsquo;s theorem (Exercise 18.6.K).
        </p>
      </Exercise>

      <Exercise num="18.6.P" title="degree is additive for unions">
        <p>
          Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are two{' '}
          <M>{String.raw`d`}</M>-dimensional closed subschemes of <M>{String.raw`\P^n_k`}</M>, with no{' '}
          <M>{String.raw`d`}</M>-dimensional irreducible components in common. Show that{' '}
          <M>{String.raw`\deg X \cup Y = \deg X + \deg Y`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>18.6.6. Arithmetic genus, again.</RunIn>
      </p>

      <p>
        There is another central piece of information residing in the Hilbert polynomial. Notice that{' '}
        <M>{String.raw`1 - p_X(0) = 1 - \chi(X, \sO_X)`}</M> is the arithmetic genus (
        <Ref to="/ch18#s18.4">§18.4.2</Ref>), an intrinsic invariant of the scheme <M>{String.raw`X`}</M>,
        independent of the projective embedding.
      </p>

      <p>
        Imagine how amazing this must have seemed to the ancients: they defined the Hilbert function by counting
        how many &ldquo;functions of various degrees&rdquo; there are; then they noticed that when the degree
        gets large, it agrees with a polynomial; and then when they plugged 0 into the polynomial —
        extrapolating backwards, to where the Hilbert function and Hilbert polynomials didn&rsquo;t agree — they
        found a magic invariant! Furthermore, in the case when <M>{String.raw`X`}</M> is a complex curve, this
        invariant was basically the topological genus!
      </p>

      <p>
        We can now see a large family of curves over an algebraically closed field that is provably not{' '}
        <M>{String.raw`\P^1`}</M>! Note that the Hilbert polynomial of <M>{String.raw`\P^1`}</M> is{' '}
        <M>{String.raw`(m+1)/1 = m+1`}</M>, so <M>{String.raw`\chi(\sO_{\P^1}) = 1`}</M>. Suppose{' '}
        <M>{String.raw`C`}</M> is a degree <M>{String.raw`d`}</M> curve in <M>{String.raw`\P^2`}</M>. Then the
        Hilbert polynomial of <M>{String.raw`C`}</M> is
      </p>

      <MD>{String.raw`p_{\P^2}(m) - p_{\P^2}(m-d) = (m+1)(m+2)/2 - (m-d+1)(m-d+2)/2.`}</MD>

      <p>
        Plugging in <M>{String.raw`m = 0`}</M> gives us <M>{String.raw`-(d^2-3d)/2`}</M>. Thus when{' '}
        <M>{String.raw`d > 2`}</M>, we have a curve that cannot be isomorphic to{' '}
        <M>{String.raw`\P^1`}</M>! (And it is not hard to show that there exists a regular degree{' '}
        <M>{String.raw`d`}</M> curve, Exercise 12.3.E.)
      </p>

      <p>
        Now from <M>{String.raw`0 \to \sO_{\P^2}(-d) \to \sO_{\P^2} \to \sO_C \to 0`}</M>, using{' '}
        <M>{String.raw`h^1(\sO_{\P^2}(-d)) = 0`}</M>, we have that <M>{String.raw`h^0(C, \sO_C) = 1`}</M>. As{' '}
        <M>{String.raw`h^0 - h^1 = \chi`}</M>, we have
      </p>

      <EqTag tag="18.6.6.1">{String.raw`h^1(C, \sO_C) = (d-1)(d-2)/2.`}</EqTag>

      <p>
        We now revisit an interesting question we first saw in §6.5.10. If <M>{String.raw`k`}</M> is an
        algebraically closed field, is every finitely generated{' '}
        <C id="transcendence-degree">transcendence degree</C> 1 extension of <M>{String.raw`k`}</M> isomorphic
        to <M>{String.raw`k(x)`}</M>? In that section, we found ad hoc (but admittedly beautiful) examples
        showing that the answer is &ldquo;no&rdquo;. But we now have a better answer. The question initially
        looks like an algebraic question, but we now recognize it as a fundamentally geometric one. There is an
        integer-valued cohomological invariant of such field extensions that is has good geometric meaning: the
        genus.
      </p>

      <p>
        Equation (18.6.6.1) yields examples of curves of genus{' '}
        <M>{String.raw`0, 1, 3, 6, 10, ...`}</M>(corresponding to degree{' '}
        <M>{String.raw`1`}</M> or <M>{String.raw`2, 3, 4, 5, ...`}</M>). This begs some questions, such as: are
        there curves of other genera? (We will see soon, in §19.5.5, that the answer is yes.) Are there other
        genus 0 curves? (Not if <M>{String.raw`k`}</M> is algebraically closed, but sometimes yes otherwise —
        consider <M>{String.raw`x^2+y^2+z^2 = 0`}</M> in <M>{String.raw`\P^2_{\R}`}</M>, which has no{' '}
        <M>{String.raw`\R`}</M>-points and hence is not isomorphic to <M>{String.raw`\P^1_{\R}`}</M> — we will
        discuss this more in §19.3.) Do we have all the curves of genus 3? (Almost all, but not quite. We will
        see more in §19.7.) Do we have all the curves of genus 6? (We are missing &ldquo;most of them&rdquo;, as
        will be suggested by §19.8.3.)
      </p>

      <p>
        <strong>Caution:</strong> The Euler characteristic of the structure sheaf is an incomplete invariant. It
        doesn&rsquo;t always distinguish between isomorphism classes of irreducible smooth projective varieties.
        For example, <M>{String.raw`\P^2`}</M> and <M>{String.raw`\P^1 \times \P^1`}</M> both have structure
        sheaf Euler characteristic 1 (see Theorem 18.1.3 and Exercise 18.3.3), but are not isomorphic —{' '}
        <M>{String.raw`\Pic \P^2 \cong \Z`}</M> (§14.2.7) while{' '}
        <M>{String.raw`\Pic(\P^1 \times \P^1) \cong \Z \oplus \Z`}</M> (Exercise 14.2.O).
      </p>

      <p>
        <RunIn>18.6.7. Complete intersections.</RunIn>
      </p>

      <Exercise num="18.6.Q">
        <p>
          Find the genus of the <C id="complete-intersection">complete intersection</C> of 2 quadric surfaces in{' '}
          <M>{String.raw`\P^3_k`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.6.R">
        <p>
          More generally, find the genus of the complete intersection of a degree <M>{String.raw`m`}</M> surface
          with a degree <M>{String.raw`n`}</M> surface in <M>{String.raw`\P^3_k`}</M>. (If{' '}
          <M>{String.raw`m = 2`}</M> and <M>{String.raw`n = 3`}</M>, you should get genus 4. We will see in
          §19.8 that in some sense most genus 4 curves arise in this way. Note that Bertini&rsquo;s Theorem
          12.4.2 ensures that there are regular curves of this form.)
        </p>
      </Exercise>

      <Exercise num="18.6.S">
        <p>
          Show that the <C id="rational-normal-curve">rational normal curve</C> of degree{' '}
          <M>{String.raw`d`}</M> in <M>{String.raw`\P^d`}</M> is not a complete intersection if{' '}
          <M>{String.raw`d > 2`}</M>. (Hint: If it were the complete intersection of{' '}
          <M>{String.raw`d-1`}</M> hypersurfaces, what would the degree of the hypersurfaces be? Why could none
          of the degrees be 1?)
        </p>
      </Exercise>

      <Exercise num="18.6.T" title="positive-dimensional complete intersections are connected">
        <p>
          Show that complete intersections of positive dimension are connected. (Hint: show that{' '}
          <M>{String.raw`h^0(X, \sO_X) = 1`}</M>.) For experts: this argument will even show that they are
          geometrically connected (§9.5), as <M>{String.raw`h^0`}</M> is preserved by field extension (Exercise
          18.2.H).
        </p>
      </Exercise>

      <Exercise num="18.6.U">
        <p>
          Show that the union of two planes in <M>{String.raw`\P^4`}</M> meeting at a point is not a complete
          intersection. Hint: it is connected, but you can slice with another hyperplane and get something not
          connected (see Exercise 18.6.T).
        </p>
      </Exercise>
    </Section>
  )
}
