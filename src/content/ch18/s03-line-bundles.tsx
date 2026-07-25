import {
  Section, M, MD, EqTag, C, Expand, Exercise, Remark, RunIn, Ref,
} from '@/ui'
import { MultidegreeWidget, KunnethWidget, AffineCoverWidget } from './widgets'

export default function S1803() {
  return (
    <Section num="18.3" title="Cohomology of line bundles on projective space">
      <p>
        We now finally prove the last promised basic fact about cohomology, property <strong>(viii)</strong> of{' '}
        <Ref to="/ch18#s18.1">§18.1</Ref>, Theorem 18.1.3, on the cohomology of{' '}
        <C id="line-bundle">line bundles</C> on projective space. More correctly, we will do one case and you
        will do the rest.
      </p>

      <p>
        We begin with a warm-up that will let you (implicitly) see some of the structure that will arise in the
        proof. It also gives good practice in computing cohomology groups.
      </p>

      <Exercise num="18.3.A">
        <p>
          Compute the cohomology groups <M>{String.raw`H^i(\A^2_k \setminus \{(0,0)\}, \sO)`}</M>. (Hint: the
          case <M>{String.raw`i = 0`}</M> was done in Example 4.4.1. The case <M>{String.raw`i > 1`}</M> is
          clear from &ldquo;affine cover cohomology vanishing&rdquo;, property <strong>(vi)</strong> above.) In
          particular, show that <M>{String.raw`H^1(\A^2_k \setminus \{(0,0)\}, \sO) \neq 0`}</M>, and thus give
          another proof (see §4.4.3) of the fact that <M>{String.raw`\A^2_k \setminus \{(0,0)\}`}</M> is not
          affine. (Cf. Serre&rsquo;s cohomological criterion for affineness, Remark 18.1.1.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Two affines, one surviving H¹">
        <p>
          The punctured plane is covered by the two affines <M>{String.raw`D(x)`}</M> and{' '}
          <M>{String.raw`D(y)`}</M>, so everything from <M>{String.raw`H^2`}</M> up is zero before you compute
          anything. The exercise is then entirely about the single map{' '}
          <M>{String.raw`k[x,y]_x \times k[y,x]_y \to k[x,y]_{xy}`}</M>, whose cokernel is spanned by the
          monomials <M>{String.raw`x^a y^b`}</M> with both <M>{String.raw`a, b < 0`}</M> — the same
          &ldquo;all exponents negative&rdquo; pattern that runs the whole of this section.
        </p>
        <AffineCoverWidget />
      </Expand>

      <Remark num="18.3.1">
        <p>
          Essential Exercise 14.1.C and the ensuing discussion showed that{' '}
          <M>{String.raw`H^0(\P^n_A, \sO_{\P^n_A}(m))`}</M> should be interpreted as the homogeneous degree{' '}
          <M>{String.raw`m`}</M> polynomials in <M>{String.raw`x_0, ..., x_n`}</M> (with{' '}
          <M>{String.raw`A`}</M>-coefficients). Similarly,{' '}
          <M>{String.raw`H^n(\P^n_A, \sO_{\P^n_A}(m))`}</M> should be interpreted as the homogeneous degree{' '}
          <M>{String.raw`m`}</M> <C id="laurent-polynomial">Laurent polynomials</C> in{' '}
          <M>{String.raw`x_0, ..., x_n`}</M>, where in each monomial, each <M>{String.raw`x_i`}</M> appears with
          degree at most <M>{String.raw`-1`}</M>.
        </p>
      </Remark>

      <p>
        <RunIn>18.3.2. Proof of Theorem 18.1.3.</RunIn>
        We take the standard cover <M>{String.raw`U_0 = D(x_0)`}</M>, ...,{' '}
        <M>{String.raw`U_n = D(x_n)`}</M> of <M>{String.raw`\P^n_A`}</M>.
      </p>

      <Exercise num="18.3.B" title="essential for the proof of Theorem 18.1.3; cf. Remark 18.3.1 above">
        <p>
          If <M>{String.raw`I \subset \{0, \dots, n\}`}</M>, then give an isomorphism (of{' '}
          <M>{String.raw`A`}</M>-modules) of <M>{String.raw`\Gamma(U_I, \sO(m))`}</M> with the homogeneous
          degree <M>{String.raw`m`}</M> Laurent monomials (in <M>{String.raw`x_0, ..., x_n`}</M>, with
          coefficients in <M>{String.raw`A`}</M>) where each <M>{String.raw`x_i`}</M> for{' '}
          <M>{String.raw`i \notin I`}</M> appears with non-negative degree. Your construction should be such that
          the restriction map{' '}
          <M>{String.raw`\Gamma(U_I, \sO(m)) \to \Gamma(U_J, \sO(m))`}</M> (<M>{String.raw`I \subset J`}</M>)
          corresponds to the natural inclusion: a Laurent polynomial in{' '}
          <M>{String.raw`\Gamma(U_I, \sO(m))`}</M> maps to the <em>same</em> Laurent polynomial in{' '}
          <M>{String.raw`\Gamma(U_J, \sO(m))`}</M>.
        </p>
      </Exercise>

      <p>
        The Čech complex for <M>{String.raw`\sO(m)`}</M> is the degree <M>{String.raw`m`}</M> part of
      </p>

      <EqTag tag="18.3.2.1">{String.raw`\begin{array}{c}
0 \longrightarrow A[x_0,x_1,x_2,x_0^{-1}] \times A[x_0,x_1,x_2,x_1^{-1}] \times A[x_0,x_1,x_2,x_2^{-1}] \longrightarrow \\[6pt]
A[x_0,x_1,x_2,x_0^{-1},x_1^{-1}] \times A[x_0,x_1,x_2,x_1^{-1},x_2^{-1}] \times A[x_0,x_1,x_2,x_0^{-1},x_2^{-1}] \\[6pt]
\longrightarrow A[x_0,x_1,x_2,x_0^{-1},x_1^{-1},x_2^{-1}] \longrightarrow 0.
\end{array}`}</EqTag>

      <p>
        Rather than consider <M>{String.raw`\sO(m)`}</M> for each <M>{String.raw`m`}</M> independently, it is
        notationally simpler to consider them all at once, by considering{' '}
        <M>{String.raw`\sF = \oplus_{m \in \Z} \sO(m)`}</M>: the Čech complex for <M>{String.raw`\sF`}</M> is
        (18.3.2.1). It is useful to write which <M>{String.raw`U_I`}</M> corresponds to which factor (see
        (18.3.2.2) below). The maps (from one factor of one term to one factor of the next) are all natural
        inclusions, or negative of natural inclusions, and in particular preserve degree.
      </p>

      <p>
        We extend (18.3.2.1) by replacing the <M>{String.raw`0 \to`}</M> on the left by{' '}
        <M>{String.raw`0 \to A[x_0,x_1,x_2] \to`}</M>:
      </p>

      <EqTag tag="18.3.2.2">{String.raw`\begin{array}{ccccccccccc}
 & & \scriptstyle H^0 & & \scriptstyle U_0\; U_1\; U_2 & & & & \scriptstyle U_{012} & & \\
0 & \longrightarrow & A[x_0,x_1,x_2] & \longrightarrow & \cdots & \longrightarrow & \cdots & \longrightarrow & A[x_0,x_1,x_2,x_0^{-1},x_1^{-1}x_2^{-1}] & \longrightarrow & 0.
\end{array}`}</EqTag>

      <Exercise num="18.3.C">
        <p>
          Show that if (18.3.2.2) is exact, except that at <M>{String.raw`U_{012}`}</M> the
          cohomology/cokernel is
        </p>
        <MD>{String.raw`x_0^{-1} x_1^{-1} x_2^{-1} A[x_0^{-1}, x_1^{-1}, x_2^{-1}],`}</MD>
        <p>
          then Theorem 18.1.3 holds for <M>{String.raw`n = 2`}</M>. (Hint: Remark 18.3.1.)
        </p>
      </Exercise>

      <p>
        Because the maps in (18.3.2.2) preserve multidegree (degrees of each <M>{String.raw`x_i`}</M>{' '}
        independently), we can study exactness of (18.3.2.2) monomial by monomial.
      </p>

      <Expand kind="widget" title="Run the proof monomial by monomial">
        <p>
          Everything that follows is four small complexes, one for each number of negative exponents. Set the
          three exponents yourself and watch which Čech factors are present: a factor{' '}
          <M>{String.raw`A_I`}</M> survives exactly when every variable <em>outside</em>{' '}
          <M>{String.raw`I`}</M> already has non-negative degree. Only the &ldquo;all three
          negative&rdquo; setting leaves anything behind, and it leaves it at the very top.
        </p>
        <MultidegreeWidget />
      </Expand>

      <p>
        <em>The &ldquo;3 negative exponents&rdquo; case.</em> Consider first the monomial{' '}
        <M>{String.raw`x_0^{a_0} x_1^{a_1} x_2^{a_2}`}</M>, where the exponents <M>{String.raw`a_i`}</M> are all
        negative. Then (18.3.2.2) in this multidegree is:
      </p>

      <MD>{String.raw`0 \longrightarrow 0_{H^0} \longrightarrow 0_0 \times 0_1 \times 0_2 \longrightarrow 0_{01} \times 0_{12} \times 0_{02} \longrightarrow A_{012} \longrightarrow 0.`}</MD>

      <p>
        Here the subscripts serve only to remind us which &ldquo;Čech&rdquo; terms the factors correspond to.
        (For example, <M>{String.raw`A_{012}`}</M> corresponds to the coefficient of{' '}
        <M>{String.raw`x_0^{a_0} x_1^{a_1} x_2^{a_2}`}</M> in{' '}
        <M>{String.raw`A[x_0,x_1,x_2,x_0^{-1},x_1^{-1},x_2^{-1}]`}</M>.) Clearly this complex only has
        (co)homology at the <M>{String.raw`U_{012}`}</M> spot, as desired.
      </p>

      <p>
        <em>The &ldquo;2 negative exponents&rdquo; case.</em> Consider next the case where two of the exponents,
        say <M>{String.raw`a_0`}</M> and <M>{String.raw`a_1`}</M>, are negative. Then the complex in this
        multidegree is
      </p>

      <MD>{String.raw`0 \longrightarrow 0_{H^0} \longrightarrow 0_0 \times 0_1 \times 0_2 \longrightarrow A_{01} \times 0_{12} \times 0_{02} \longrightarrow A_{012} \longrightarrow 0,`}</MD>

      <p>which is clearly exact.</p>

      <p>
        <em>The &ldquo;1 negative exponent&rdquo; case.</em> We next consider the case where one of the
        exponents, say <M>{String.raw`a_0`}</M>, is negative. Then the complex in this multidegree is
      </p>

      <MD>{String.raw`0 \longrightarrow 0_{H^0} \longrightarrow A_0 \times 0_1 \times 0_2 \longrightarrow A_{01} \times 0_{12} \times A_{02} \longrightarrow A_{012} \longrightarrow 0`}</MD>

      <p>
        With a little thought (paying attention to the signs on the arrows{' '}
        <M>{String.raw`A \to A`}</M>), you will see that it is exact. (The subscripts, by reminding us of the
        subscripts in the original Čech complex, remind us what signs to take in the maps.)
      </p>

      <p>
        <em>The &ldquo;0 negative exponent&rdquo; case.</em> Finally, consider the case where none of the
        exponents are negative. Then the complex in this multidegree is
      </p>

      <MD>{String.raw`0 \longrightarrow A_{H^0} \longrightarrow A_0 \times A_1 \times A_2 \longrightarrow A_{01} \times A_{12} \times A_{02} \longrightarrow A_{012} \longrightarrow 0`}</MD>

      <p>
        We wish to show that this is exact. We write this complex as the middle of a short exact sequence of
        complexes:
      </p>

      <EqTag tag="18.3.2.3">{String.raw`\begin{array}{ccccccccccc}
0 & \longrightarrow & 0 & \longrightarrow & A_2 & \longrightarrow & A_{02} \times A_{12} & \longrightarrow & A_{012} & \longrightarrow & 0 \\
&& \downarrow && \downarrow && \downarrow && \downarrow && \\
0 & \longrightarrow & A_{H^0} & \longrightarrow & A_0 \times A_1 \times A_2 & \longrightarrow & A_{01} \times A_{12} \times A_{02} & \longrightarrow & A_{012} & \longrightarrow & 0 \\
&& \downarrow && \downarrow && \downarrow && \downarrow && \\
0 & \longrightarrow & A_{H^0} & \longrightarrow & A_0 \times A_1 & \longrightarrow & A_{01} & \longrightarrow & 0 & \longrightarrow & 0
\end{array}`}</EqTag>

      <p>
        Thus we get a long exact sequence in cohomology (Theorem 1.6.6). But the top and bottom rows are exact
        (basically from the &ldquo;1-negative&rdquo; case), i.e., cohomology-free, so the middle row must be
        exact too.
      </p>

      <Exercise num="18.3.D">
        <p>
          Prove Theorem 18.1.3 for general <M>{String.raw`n`}</M>. (I could of course just have given you the
          proof for general <M>{String.raw`n`}</M>, but seeing the argument in action may be enlightening. In
          particular, your argument may be much shorter. For example, the &ldquo;2-negative&rdquo; case could be
          done in the same way as the &ldquo;1-negative&rdquo; case, so you will not need{' '}
          <M>{String.raw`n+1`}</M> separate cases if you set things up carefully.)
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>
        <RunIn>18.3.3. Remarks.</RunIn>
        <em>(i)</em> In fact we don&rsquo;t really need the exactness of the top and bottom rows of (18.3.2.3);
        we just need that they are the same, just as with (18.2.4.2).
      </p>

      <p>
        <em>(ii)</em> This argument is basically the proof that the reduced homology of the boundary of a
        simplex <M>{String.raw`S`}</M> (known in some circles as a &ldquo;sphere&rdquo;) is{' '}
        <M>{String.raw`0`}</M>, unless <M>{String.raw`S`}</M> is the empty set, in which case it is
        one-dimensional. The &ldquo;empty set&rdquo; case corresponds to the &ldquo;3-negative&rdquo; case.
      </p>

      <p>
        Show that{' '}
        <M>{String.raw`H^i(\P^m_k \times_k \P^n_k, \sO(a,b)) = \sum_{j=0}^{i} H^j(\P^m_k, \sO(a)) \otimes_k H^{i-j}(\P^n_k, \sO(b))`}</M>.
        (Can you generalize this Künneth-type formula further?)
      </p>

      <Expand kind="widget" title="Künneth, degree by degree">
        <p>
          On a product, the cohomology of a box product is assembled out of the two factors&rsquo; cohomology.
          Since each factor has cohomology only in degree <M>{String.raw`0`}</M> or top, the sum has at most one
          surviving term — which is why <M>{String.raw`\P^1 \times \P^1`}</M> has such a clean answer, and why{' '}
          <M>{String.raw`\chi(\sO_{\P^1 \times \P^1}) = 1`}</M> just like{' '}
          <M>{String.raw`\chi(\sO_{\P^2})`}</M>.
        </p>
        <KunnethWidget />
      </Expand>
    </Section>
  )
}
