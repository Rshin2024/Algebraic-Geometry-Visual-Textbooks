import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Example, RunIn, Ref, Cite,
} from '@/ui'
import { SerrePairingWidget, SplittingWidget, GenusWidget } from './widgets'

export default function S1805() {
  return (
    <Section num="18.5" title="A first glimpse of Serre duality">
      <p>
        A common version of Riemann-Roch involves <C id="serre-duality">Serre duality</C>, which unlike
        Riemann-Roch is hard.
      </p>

      <Theorem num="18.5.1" title="Serre duality for smooth projective varieties">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is a geometrically irreducible{' '}
            <C id="smooth-morphism">smooth</C> projective <M>{String.raw`k`}</M>-variety, of dimension{' '}
            <M>{String.raw`n`}</M>. Then there is an invertible sheaf <M>{String.raw`\omega_X`}</M> (or simply{' '}
            <M>{String.raw`\omega`}</M>) on <M>{String.raw`X`}</M> such that
          </em>
        </p>
        <MD>{String.raw`h^i(X, \sF) = h^{n-i}(X, \omega_X \otimes \sF^{\vee})`}</MD>
        <p>
          <em>
            for all <M>{String.raw`i \in \Z`}</M> and all finite rank{' '}
            <C id="locally-free-sheaf">locally free sheaves</C> <M>{String.raw`\sF`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        The invertible sheaf <M>{String.raw`\omega_X`}</M> is an example of a{' '}
        <C id="dualizing-sheaf">dualizing sheaf</C>, which will be formally defined in §30.1.4. We will see in
        Chapter 30 that Theorem 18.5.1 is a consequence of a perfect pairing
      </p>

      <EqTag tag="18.5.1.1">{String.raw`H^i(X, \sF) \times H^{n-i}(X, \omega_X \otimes \sF^{\vee}) \to H^n(X, \omega_X) \cong k,`}</EqTag>

      <p>and that smoothness can be relaxed somewhat.</p>

      <p>
        <RunIn>18.5.2. Further miracle: the sheaf of algebraic volume forms is Serre-dualizing.</RunIn>
        The invertible sheaf <M>{String.raw`\omega_X`}</M> turns out to be the{' '}
        <em><C id="canonical-bundle">canonical sheaf</C></em> (or <em>canonical bundle</em>){' '}
        <M>{String.raw`K_X`}</M>, which is defined as the determinant of the{' '}
        <C id="cotangent-bundle">cotangent bundle</C> <M>{String.raw`\Omega_{X/k}`}</M> of{' '}
        <M>{String.raw`X`}</M> (see §21.5.3); we will define the cotangent bundle in Chapter 21. We connect the
        dualizing sheaf to the canonical bundle in §30.4; see Desideratum 30.1.1.
      </p>

      <p>
        <RunIn>18.5.3. Back to Riemann-Roch.</RunIn>
        For the purposes of restating Riemann-Roch for a curve <M>{String.raw`C`}</M>, it suffices to note that{' '}
        <M>{String.raw`h^1(C, \sL) = h^0(C, \omega_C \otimes \sL^{\vee})`}</M>. Then the Riemann-Roch formula
        can be rewritten as
      </p>

      <MD>{String.raw`h^0(C, \sL) - h^0(C, \omega_C \otimes \sL^{\vee}) = \deg \sL - p_a(C) + 1.`}</MD>

      <Exercise num="18.5.A" title="assuming Serre duality">
        <p>
          Suppose <M>{String.raw`C`}</M> is a geometrically integral smooth projective curve over{' '}
          <M>{String.raw`k`}</M>.
        </p>
        <p>
          (a) Show that <M>{String.raw`h^0(C, \omega_C)`}</M> is the genus <M>{String.raw`g`}</M> of{' '}
          <M>{String.raw`C`}</M>. (The genus <M>{String.raw`g`}</M>, in the guise of the arithmetic genus{' '}
          <M>{String.raw`p_a`}</M>, was defined in <Ref to="/ch18#s18.4">§18.4.2–18.4.3</Ref>.)
        </p>
        <p>
          (b) Show that <M>{String.raw`\deg \omega_C = 2g - 2`}</M>. (Hint: Riemann-Roch for{' '}
          <M>{String.raw`\sL = \omega_C`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The three numbers a curve carries around">
        <p>
          Serre duality turns <M>{String.raw`h^1`}</M> into an <M>{String.raw`h^0`}</M>, and once you accept
          that, the genus is simultaneously the number of holes, the dimension of{' '}
          <M>{String.raw`H^1(\sO)`}</M>, the dimension of the space of global differentials{' '}
          <M>{String.raw`H^0(\omega)`}</M>, and half of <M>{String.raw`\deg \omega + 2`}</M>.
        </p>
        <GenusWidget />
      </Expand>

      <Example num="18.5.4">
        <p>
          If <M>{String.raw`C = \P^1_k`}</M>, Exercise 18.5.A implies that{' '}
          <M>{String.raw`\omega_C \cong \sO(-2)`}</M>. Moreover, we also have a natural perfect pairing (cf.
          (18.5.1.1))
        </p>
        <MD>{String.raw`H^0(\P^1, \sO(n)) \times H^1(\P^1, \sO(-2-n)) \to k \cong H^1(\P^1, \sO(-2)).`}</MD>
        <p>
          We can interpret this pairing as follows. If <M>{String.raw`n < 0`}</M>, both factors on the left are{' '}
          <M>{String.raw`0`}</M>, so we assume <M>{String.raw`n > 0`}</M>. Then{' '}
          <M>{String.raw`H^0(\P^1, \sO(n))`}</M> corresponds to homogeneous degree <M>{String.raw`n`}</M>{' '}
          polynomials in <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>, and{' '}
          <M>{String.raw`H^1(\P^1, \sO(-2-n))`}</M> corresponds to homogeneous degree{' '}
          <M>{String.raw`-2-n`}</M> Laurent polynomials in <M>{String.raw`x`}</M> and{' '}
          <M>{String.raw`y`}</M> so that the degrees of <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> are
          both at most <M>{String.raw`-1`}</M> (see Remark 18.3.1). You can quickly check that the dimension of
          both vector spaces are <M>{String.raw`n+1`}</M>. The pairing is given as follows: multiply the
          polynomial by the Laurent polynomial, to obtain a Laurent polynomial of degree{' '}
          <M>{String.raw`-2`}</M>. Read off the coefficient of <M>{String.raw`x^{-1}y^{-1}`}</M>. (This works
          more generally for <M>{String.raw`\P^n_A`}</M>; see the discussion after the statement of Theorem
          18.1.3.)
        </p>
      </Example>

      <Expand kind="widget" title="Perform the pairing">
        <p>
          This is duality you can carry out with a pencil: multiply the two monomials and look at one
          coefficient. Because the answer is nonzero exactly when the two indices agree, the matrix of the
          pairing is the identity, which is what &ldquo;perfect&rdquo; means.
        </p>
        <SerrePairingWidget />
      </Expand>

      <Exercise
        num="18.5.B"
        title="assuming Serre duality: ample divisors on a connected smooth projective variety are connected"
      >
        <p>
          Suppose <M>{String.raw`X`}</M> is a connected smooth projective <M>{String.raw`k`}</M>-variety of
          dimension at least 2, and <M>{String.raw`D`}</M> is an effective ample divisor. Show that{' '}
          <M>{String.raw`D`}</M> is connected. (Hint: Suppose <M>{String.raw`D = V(s)`}</M>, where{' '}
          <M>{String.raw`s`}</M> is a section of an ample invertible sheaf. Then{' '}
          <M>{String.raw`V(s^n) = V(s)`}</M> for all <M>{String.raw`n > 0`}</M>, so we may replace{' '}
          <M>{String.raw`\sL`}</M> with a high power of our choosing. Use the long exact sequence for{' '}
          <M>{String.raw`0 \to \sO_X(-nD) \to \sO_X \to \sO_{V(s^n)} \to 0`}</M> to show that for{' '}
          <M>{String.raw`n \gg 0`}</M>, <M>{String.raw`h^0(X, \sO_{V(s^n)}) = 1`}</M>.)
        </p>
      </Exercise>

      <p>
        Once we know that Serre duality holds for{' '}
        <C id="cohen-macaulay">Cohen-Macaulay</C> projective schemes (§30.3), this result will automatically
        extend to these schemes. (A related result is Exercise 18.6.T, which doesn&rsquo;t use Serre duality.)
        On the other hand, the result is false if <M>{String.raw`X`}</M> is the union of two 2-planes in{' '}
        <M>{String.raw`\P^4`}</M> meeting at a point (why?), so this will imply that this{' '}
        <M>{String.raw`X`}</M> is not Cohen-Macaulay. (We will show this in another way in Counterexample
        26.2.2.)
      </p>

      <p>
        <RunIn>18.5.5. ⋆Classification of vector bundles on <M>{String.raw`\P^1_k`}</M>.</RunIn>
      </p>

      <p>
        As promised in Example 17.2.4, we classify the vector bundles on <M>{String.raw`\P^1_k`}</M>. We discuss
        this in <Ref to="/ch18#s18.5">§18.5</Ref> because you might use Serre duality at one step (although you
        might not).
      </p>

      <Theorem num="18.5.6">
        <p>
          <em>
            If <M>{String.raw`\mathscr{E}`}</M> is a rank <M>{String.raw`r`}</M> vector bundle on{' '}
            <M>{String.raw`\P^1_k`}</M>, then{' '}
            <M>{String.raw`\mathscr{E} \cong \sO(a_1) \oplus \cdots \oplus \sO(a_r)`}</M>, for a unique
            nondecreasing sequence of integers <M>{String.raw`a_1, ..., a_r`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        This result was proved independently many times (see for example Dedekind and Weber&rsquo;s article{' '}
        <Cite k="DW" at="§22" />), and is a special case of a theorem of Grothendieck,{' '}
        <Cite k="Gr2" />. It is sometimes called <em>Grothendieck&rsquo;s Theorem</em>, because Grothendieck
        doesn&rsquo;t have enough theorems named after him.
      </p>

      <p>
        <RunIn>18.5.7.</RunIn>
        For <M>{String.raw`\P^n_k`}</M> more generally, the case <M>{String.raw`r = 1`}</M> was shown in
        §14.2.9, but the statement is false for <M>{String.raw`r > 1`}</M> and <M>{String.raw`n > 1`}</M>. A
        counterexample is given in Exercise 21.4.G. One true generalization is a theorem of Horrocks, which
        states that a finite rank locally free sheaf <M>{String.raw`\mathscr{E}`}</M> on{' '}
        <M>{String.raw`\P^n_k`}</M> splits precisely when &ldquo;all the middle cohomology of all of its twists
        is zero&rdquo; — when <M>{String.raw`H^i(\P^n_k, \mathscr{E}(m)) = 0`}</M> for{' '}
        <M>{String.raw`0 < i < n`}</M> and all <M>{String.raw`m \in \Z`}</M>. This has the surprising
        consequence that if <M>{String.raw`n \geq 2`}</M>, then a finite rank locally free sheaf on{' '}
        <M>{String.raw`\P^n_k`}</M> splits if and only if its restriction to some previously chosen 2-plane (
        <M>{String.raw`\P^2_k`}</M>) splits — all of the additional complication turns up already in dimension
        2. See <Cite k="OSS" at="§2.3" /> for more.
      </p>

      <p className="italic text-stone-600">Proof.</p>

      <p>
        Note that the classification makes no reference to cohomology, but the proof uses cohomology in an
        essential way. It is possible to prove Theorem 18.5.6 with no cohomological machinery (see for example{' '}
        <Cite k="HM" /> or <Cite k="GW" at="p. 314-5" />), or with more cohomological machinery (see for example{' '}
        <Cite k="Ha1" at="Ex. V.2.6" />).
      </p>

      <Exercise num="18.5.C">
        <p>
          Suppose that <M>{String.raw`\mathscr{E} \cong \sO(a_1) \oplus \cdots \oplus \sO(a_r)`}</M>, with{' '}
          <M>{String.raw`a_1 \leq \cdots \leq a_r`}</M>. Show that the <M>{String.raw`a_i`}</M> can be determined
          from the numbers <M>{String.raw`\dim_k \Hom(\sO(m), \mathscr{E})`}</M>, as <M>{String.raw`m`}</M>{' '}
          ranges over the integers. Use this to show the uniqueness part of Theorem 18.5.6.
        </p>
      </Exercise>

      <p>
        We now begin the proof, by induction on <M>{String.raw`r`}</M>. Fix a rank <M>{String.raw`r`}</M>{' '}
        locally free sheaf <M>{String.raw`\mathscr{E}`}</M>. The case <M>{String.raw`r = 1`}</M> was established
        in §14.2.9, so we assume <M>{String.raw`r > 1`}</M>.
      </p>

      <Exercise num="18.5.D">
        <p>
          Show that for <M>{String.raw`m \ll 0`}</M>,{' '}
          <M>{String.raw`\Hom(\sO(m), \mathscr{E}) \neq 0`}</M>, and that for <M>{String.raw`m \gg 0`}</M>,{' '}
          <M>{String.raw`\Hom(\sO(m), \mathscr{E}) = 0`}</M>. Hint: show that{' '}
          <M>{String.raw`\Hom(\sO(m), \mathscr{E}) = \mathscr{E}(-m)`}</M> using Exercise 13.1.F. Use Serre
          vanishing (Theorem 18.1.4(ii)) for the first part. Feel free to use Serre duality and Serre vanishing
          for the second part. But you may prefer to come up with an argument without Serre duality, to avoid
          invoking something we have not yet proved.
        </p>
      </Exercise>

      <p>
        Thus there is some <M>{String.raw`a_r`}</M> for which{' '}
        <M>{String.raw`\dim \Hom(\sO(a_r), \mathscr{E}) > 0`}</M>, but for which{' '}
        <M>{String.raw`\Hom(\sO(m), \mathscr{E}) = 0`}</M> for all <M>{String.raw`m > a_r`}</M>. Choose a
        nonzero map <M>{String.raw`\phi \colon \sO(a_r) \to \mathscr{E}`}</M>.
      </p>

      <Exercise num="18.5.E">
        <p>
          Show that <M>{String.raw`\phi`}</M> is an injection. (Hint: <M>{String.raw`\sO(a_r)`}</M> is{' '}
          <C id="torsion-free-module">torsion-free</C>, and thus the kernel is torsion-free.)
        </p>
      </Exercise>

      <Exercise num="18.5.F">
        <p>
          Let <M>{String.raw`\sF`}</M> be the cokernel of <M>{String.raw`\phi`}</M>. Show that{' '}
          <M>{String.raw`\sF`}</M> is locally free. Hint: Exercise 13.7.G(c) gives an exact sequence{' '}
          <M>{String.raw`0 \to \sF_{\mathrm{tors}} \to \sF \to \sF_{\mathrm{lf}} \to 0`}</M>, where{' '}
          <M>{String.raw`\sF_{\mathrm{lf}}`}</M> is locally free. Let <M>{String.raw`\sL`}</M> be the kernel of
          the surjection <M>{String.raw`\mathscr{E} \to \sF_{\mathrm{lf}}`}</M>. Show that{' '}
          <M>{String.raw`\sL`}</M> is locally free, and thus is isomorphic to <M>{String.raw`\sO(N)`}</M> for
          some <M>{String.raw`N`}</M>. Show that there is a nonzero map{' '}
          <M>{String.raw`\phi' \colon \sO(a_r) \to \sO(N)`}</M>. Show (using the same idea as the previous
          exercise) that this nonzero map <M>{String.raw`\phi'`}</M> must be an injection, so{' '}
          <M>{String.raw`a_r \leq N`}</M>. Show that <M>{String.raw`N \leq a_r`}</M> because there is a nonzero
          map <M>{String.raw`\sO(N) \to \mathscr{E}`}</M> (recall how <M>{String.raw`a_r`}</M> was chosen). Show
          that <M>{String.raw`\phi'`}</M> is an isomorphism, and thus that{' '}
          <M>{String.raw`\sF = \sF_{\mathrm{lf}}`}</M>.
        </p>
      </Exercise>

      <p>
        By our inductive hypothesis, we have{' '}
        <M>{String.raw`\sF = \sO(a_1) \oplus \cdots \oplus \sO(a_{r-1})`}</M>, where{' '}
        <M>{String.raw`a_1 \leq \cdots \leq a_{r-1}`}</M>, so we have a short exact sequence
      </p>

      <EqTag tag="18.5.7.1">{String.raw`0 \longrightarrow \sO(a_r) \longrightarrow \mathscr{E} \longrightarrow \sO(a_1) \oplus \cdots \oplus \sO(a_{r-1}) \longrightarrow 0.`}</EqTag>

      <p>
        We next show that <M>{String.raw`a_r \geq a_i`}</M> for <M>{String.raw`i < r`}</M>. We are motivated by
        the fact that for a quasicoherent sheaf <M>{String.raw`\sG`}</M> on <M>{String.raw`\P^1`}</M>,
      </p>

      <MD>{String.raw`\begin{array}{rcll}
\Hom_{\P^1}(\sO(a_r+1), \sG) & = & \Hom_{\P^1}(\sO, \sG(-a_r-1)) & \text{(Exercise 13.7.B)} \\[4pt]
& = & H^0(\P^1, \sG(-a_r-1)). &
\end{array}`}</MD>

      <p>
        Tensor (18.5.7.1) with <M>{String.raw`\sO(-a_r-1)`}</M> (preserving exactness, by Exercise 13.1.E), and
        take the long exact sequence in cohomology. Part of the long exact sequence is
      </p>

      <MD>{String.raw`H^0(\P^1, \mathscr{E}(-a_r-1)) \longrightarrow H^0(\P^1, \sF(-a_r-1)) \longrightarrow H^1(\P^1, \sO(-1)).`}</MD>

      <p>
        Notice that <M>{String.raw`H^0(\P^1, \mathscr{E}(-a_r-1)) = 0`}</M> (as{' '}
        <M>{String.raw`\Hom(\sO(a_r+1), \mathscr{E}) = 0`}</M>, by the definition of{' '}
        <M>{String.raw`a_r`}</M>), and <M>{String.raw`H^1(\P^1, \sO(-1)) = 0`}</M> (Theorem 18.1.3). Thus
      </p>

      <MD>{String.raw`\begin{array}{rcl}
0 & = & H^0(\P^1, \sF(-a_r-1)) \\[4pt]
& = & H^0(\P^1, \oplus_i \sO(a_i - a_r - 1)) \\[4pt]
& = & \oplus_i H^0(\P^1, \sO(a_i - a_r - 1)).
\end{array}`}</MD>

      <p>
        Hence <M>{String.raw`a_i - a_r - 1 < 0`}</M> (by Exercise 14.1.A), so{' '}
        <M>{String.raw`a_r \geq a_i`}</M> as desired.
      </p>

      <p>
        Finally, we wish to show that exact sequence (18.5.7.1) expresses <M>{String.raw`\mathscr{E}`}</M> as a
        direct sum (of the subsheaf and quotient sheaf). For simplicity, we focus on the case{' '}
        <M>{String.raw`r = 2`}</M>, and return to the general case in Exercise 18.5.I.
      </p>

      <Exercise num="18.5.G">
        <p>Show that the transition functions for the vector bundle, in appropriate coordinates, are given by</p>
        <MD>{String.raw`\begin{pmatrix} t^{-a_2} & \alpha(t) \\ 0 & t^{-a_1} \end{pmatrix},`}</MD>
        <p>
          where <M>{String.raw`\alpha(t)`}</M> is a Laurent polynomial in <M>{String.raw`t`}</M>.
          Hint/reminder: Recall that all vector bundles on <M>{String.raw`\A^1_k`}</M> are trivial, Exercise
          13.2.C. Transition matrices for extensions of one vector bundle (with known transition matrices) by
          another were discussed in Exercise 13.5.A.
        </p>
      </Exercise>

      <Exercise num="18.5.H">
        <p>
          Implicit in the above <M>{String.raw`2 \times 2`}</M> matrix is a choice of a basis of a rank 2 free
          module <M>{String.raw`M`}</M> over the ring <M>{String.raw`k[t]`}</M> corresponding to one of the
          standard affine open subsets <M>{String.raw`\Spec k[t]`}</M>, and a rank 2 free module{' '}
          <M>{String.raw`M'`}</M> over the ring <M>{String.raw`k[1/t]`}</M> over the other standard open subset.
          Show that by an appropriate &ldquo;upper-triangular&rdquo; change of basis of <M>{String.raw`M`}</M>,
          you can arrange for <M>{String.raw`\alpha(t)`}</M> to have no monomials of degree{' '}
          <M>{String.raw`\geq -a_2`}</M>. Show that by an appropriate &ldquo;upper-triangular&rdquo; change of
          basis of <M>{String.raw`M'`}</M>, you can arrange for <M>{String.raw`\alpha(t)`}</M> to have no
          monomials of degree <M>{String.raw`\leq -a_1`}</M>. Thus by choosing bases of{' '}
          <M>{String.raw`M`}</M> and <M>{String.raw`M'`}</M> appropriately, we can take{' '}
          <M>{String.raw`\alpha(t) = 0`}</M>. Show that this implies that{' '}
          <M>{String.raw`\mathscr{E} = \sO(a_1) \oplus \sO(a_2)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Two changes of basis, and the extension falls apart">
        <p>
          The proof turns on a single arithmetic fact: the degrees you can kill from one side are{' '}
          <M>{String.raw`\geq -a_2`}</M>, the degrees you can kill from the other are{' '}
          <M>{String.raw`\leq -a_1`}</M>, and since <M>{String.raw`a_1 \leq a_2`}</M> those two half-lines
          overlap and exhaust <M>{String.raw`\Z`}</M>. Move the two integers past each other and watch the gap
          that would obstruct splitting fail to open.
        </p>
        <SplittingWidget />
      </Expand>

      <Exercise num="18.5.I">
        <p>
          Finish the proof of Theorem 18.5.6 for arbitrary <M>{String.raw`r`}</M>. Hint: there are no new ideas
          beyond the case <M>{String.raw`r = 2`}</M>.
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>
    </Section>
  )
}
