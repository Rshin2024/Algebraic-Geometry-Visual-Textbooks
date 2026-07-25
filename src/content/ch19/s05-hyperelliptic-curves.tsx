import {
  Section, M, MD, EqTag, C, Expand, Exercise, Proposition, Theorem, Proof, Ref, RunIn,
} from '@/ui'
import { HyperellipticWidget, TwistsWidget } from './widgets'

export default function S1905() {
  return (
    <Section num="19.5" title="Hyperelliptic curves">
      <p>
        We next discuss an important class of curves, the hyperelliptic curves. In this section,{' '}
        <em>we assume <M>{String.raw`k`}</M> is algebraically closed of characteristic not 2.</em>{' '}
        (These hypotheses can be relaxed, at some cost.)
      </p>

      <p>
        A (projective regular integral) genus <M>{String.raw`g`}</M> curve{' '}
        <M>{String.raw`C`}</M> is <strong><C id="hyperelliptic-curve">hyperelliptic</C></strong> if
        it admits a <C id="double-cover">double cover</C> of (i.e., degree 2, necessarily finite,
        morphism to) <M>{String.raw`\P^1_k`}</M>. For convenience, when we say{' '}
        <M>{String.raw`C`}</M> is hyperelliptic, we will implicitly have in mind a{' '}
        <em>choice</em> of double cover <M>{String.raw`\pi \colon C \to \P^1`}</M>. (We will later
        see that if <M>{String.raw`g \geq 2`}</M>, then there is at most one such double cover,
        Proposition 19.5.7, so this is not a huge assumption.) The map <M>{String.raw`\pi`}</M> is
        called the <strong>hyperelliptic map</strong>.
      </p>

      <p>
        By <Ref to="/ch17#n17.4.D">Exercise 17.4.D</Ref>, the preimage of any closed point{' '}
        <M>{String.raw`p`}</M> of <M>{String.raw`\P^1`}</M> consists of either one or two points. If{' '}
        <M>{String.raw`\pi^{-1}(p)`}</M> is a single point, we say <M>{String.raw`p`}</M> is a{' '}
        <strong><C id="branch-point">branch point</C></strong>, and{' '}
        <M>{String.raw`\pi^{-1}(p)`}</M> is a{' '}
        <strong><C id="ramification-point">ramification point</C></strong> of{' '}
        <M>{String.raw`\pi`}</M>. (The notion of ramification will be defined more generally in{' '}
        <Ref to="/ch21#s21.6">§21.6</Ref>.)
      </p>

      <Theorem num="19.5.1" title="hyperelliptic Riemann-Hurwitz formula">
        <p>
          <em>
            Suppose <M>{String.raw`k = \overline{k}`}</M> and{' '}
            <M>{String.raw`\operatorname{char} k \neq 2`}</M>,{' '}
            <M>{String.raw`\pi \colon C \to \P^1_k`}</M> is a double cover by a projective regular
            irreducible genus <M>{String.raw`g`}</M> curve over <M>{String.raw`k`}</M>. Then{' '}
            <M>{String.raw`\pi`}</M> has <M>{String.raw`2g+2`}</M> branch points.
          </em>
        </p>
      </Theorem>

      <p>
        This is a special case of the{' '}
        <C id="riemann-hurwitz-formula">Riemann-Hurwitz formula</C>, which we will state and prove
        in <Ref to="/ch21#s21.7">§21.7</Ref>. You may have already heard about genus 1 complex
        curves double covering <M>{String.raw`\P^1`}</M>, branched over 4 points.
      </p>

      <p>To prove Theorem 19.5.1, we first prove the following.</p>

      <Proposition num="19.5.2">
        <p>
          <em>
            Assume <M>{String.raw`\operatorname{char} k \neq 2`}</M> and{' '}
            <M>{String.raw`k = \overline{k}`}</M>. Given <M>{String.raw`r`}</M> distinct points{' '}
            <M>{String.raw`p_1, \dots, p_r \in \P^1`}</M>, there is precisely one double cover
            branched at precisely these points if <M>{String.raw`r`}</M> is even, and none if{' '}
            <M>{String.raw`r`}</M> is odd.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          Pick points 0 and <M>{String.raw`\infty`}</M> of <M>{String.raw`\P^1`}</M> distinct from
          the <M>{String.raw`r`}</M> branch points. All <M>{String.raw`r`}</M> branch points are in{' '}
          <M>{String.raw`\P^1 - \infty = \A^1 = \Spec k[x]`}</M>. Suppose we have a double cover of{' '}
          <M>{String.raw`\A^1`}</M>, <M>{String.raw`C' \to \A^1`}</M>, where{' '}
          <M>{String.raw`x`}</M> is the coordinate on <M>{String.raw`\A^1`}</M>. This induces a
          quadratic <C id="field-extension">field extension</C> <M>{String.raw`K`}</M> over{' '}
          <M>{String.raw`k(x)`}</M>. As <M>{String.raw`\operatorname{char} k \neq 2`}</M>, this
          extension is <C id="galois-extension">Galois</C>. Let{' '}
          <M>{String.raw`\sigma \colon K \to K`}</M> be the Galois involution. Let{' '}
          <M>{String.raw`y`}</M> be a nonzero element of <M>{String.raw`K`}</M> such that{' '}
          <M>{String.raw`\sigma(y) = -y`}</M>, so 1 and <M>{String.raw`y`}</M> form a basis for{' '}
          <M>{String.raw`K`}</M> over the field <M>{String.raw`k(x)`}</M>, and are eigenvectors of{' '}
          <M>{String.raw`\sigma`}</M>. Now <M>{String.raw`\sigma(y^2) = y^2`}</M>, so{' '}
          <M>{String.raw`y^2 \in k(x)`}</M>. We can replace <M>{String.raw`y`}</M> by an appropriate{' '}
          <M>{String.raw`k(x)`}</M>-multiple so that <M>{String.raw`y^2`}</M> is a polynomial, with
          no repeated factors, and monic. (This is where we use the hypothesis that{' '}
          <M>{String.raw`k`}</M> is algebraically closed, to get leading coefficient 1.)
        </p>

        <p>
          Thus <M>{String.raw`y^2 = x^N + a_{N-1}x^{N-1} + \cdots + a_0`}</M>, where the polynomial
          on the right (call it <M>{String.raw`f(x)`}</M>) has no repeated roots. The{' '}
          <C id="jacobian-criterion">Jacobian criterion</C> (in the guise of{' '}
          <Ref to="/ch12#n12.2.E">Exercise 12.2.E</Ref>) implies that this curve{' '}
          <M>{String.raw`C'_0`}</M> in <M>{String.raw`\A^2 = \Spec k[x,y]`}</M> is regular. Then{' '}
          <M>{String.raw`C'_0`}</M> is <C id="normal-scheme">normal</C> and has the same function
          field as <M>{String.raw`C'`}</M>. Thus <M>{String.raw`C'_0`}</M> and{' '}
          <M>{String.raw`C'`}</M> are both normalizations of <M>{String.raw`\A^1`}</M> in the finite
          extension of fields generated by <M>{String.raw`y`}</M>, and hence are isomorphic. Thus we
          have identified <M>{String.raw`C'`}</M> in terms of an explicit equation.
        </p>

        <p>
          The branch points correspond to those values of <M>{String.raw`x`}</M> for which there is
          exactly one value of <M>{String.raw`y`}</M>, i.e., the roots of{' '}
          <M>{String.raw`f(x)`}</M>. In particular, <M>{String.raw`N = r`}</M>, and
        </p>

        <MD>{String.raw`f(x) = (x - p_1) \cdots (x - p_r),`}</MD>

        <p>
          where the <M>{String.raw`p_i`}</M> are interpreted as elements of{' '}
          <M>{String.raw`\overline{k}`}</M>.
        </p>

        <p>
          Having mastered the situation over <M>{String.raw`\A^1`}</M>, we return to the situation
          over <M>{String.raw`\P^1`}</M>. We will examine the branched cover over the affine open
          set <M>{String.raw`\P^1 \setminus \{0\} = \Spec k[u]`}</M>, where{' '}
          <M>{String.raw`u = 1/x`}</M>. The previous argument applied to{' '}
          <M>{String.raw`\Spec k[u]`}</M> rather than <M>{String.raw`\Spec k[x]`}</M> shows that any
          such double cover must be of the form
        </p>

        <MD>{String.raw`\begin{array}{rcl}
C'' & = & \Spec k[z, u] / \bigl( z^2 - (u - 1/p_1) \cdots (u - 1/p_r) \bigr) \\[4pt]
 & = & \Spec k[z, u] / \Bigl( \bigl(\textstyle\prod p_i\bigr) z^2 - (-u)^r f(1/u) \Bigr) \\[4pt]
 & \to & \Spec k[u] = \A^1.
\end{array}`}</MD>

        <p>
          So if there is a double cover over all of <M>{String.raw`\P^1`}</M>, it must be obtained
          by gluing <M>{String.raw`C''`}</M> to <M>{String.raw`C'`}</M>, &ldquo;over&rdquo; the
          gluing of <M>{String.raw`\Spec k[x]`}</M> to <M>{String.raw`\Spec k[u]`}</M> to obtain{' '}
          <M>{String.raw`\P^1`}</M>.
        </p>

        <p>
          Thus in <M>{String.raw`K(C)`}</M>, we must have
        </p>

        <MD>{String.raw`z^2 = u^r f(1/u) = f(x)/x^r = y^2/x^r`}</MD>

        <p>
          from which <M>{String.raw`z^2 = y^2/x^r`}</M>.
        </p>

        <p>
          If <M>{String.raw`r`}</M> is even, considering <M>{String.raw`K(C)`}</M> as generated by{' '}
          <M>{String.raw`y`}</M> and <M>{String.raw`x`}</M>, there are two possible values of{' '}
          <M>{String.raw`z`}</M>: <M>{String.raw`z = \pm y/x^{r/2}`}</M>. After renaming{' '}
          <M>{String.raw`z`}</M> by <M>{String.raw`-z`}</M> if necessary, there is a single way of
          gluing these two patches together (we choose the positive square root).
        </p>

        <p>
          If <M>{String.raw`r`}</M> is odd, the result follows from Exercise 19.5.A below.
        </p>
      </Proof>

      <Exercise num="19.5.A">
        <p>
          Suppose <M>{String.raw`\operatorname{char} k \neq 2`}</M>. Show that{' '}
          <M>{String.raw`x`}</M> does not have a square root in the field{' '}
          <M>{String.raw`k(x)[y]/(y^2 - f(x))`}</M>, where <M>{String.raw`f`}</M> is a polynomial
          with nonzero roots <M>{String.raw`p_1, \dots, p_r`}</M>. (Possible hint: why is{' '}
          <M>{String.raw`\sqrt{3} \notin \Q(\sqrt{2})`}</M>?) Explain how this proves Proposition
          19.5.2 in the case where <M>{String.raw`r`}</M> is odd.
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>
        For future reference, we collect here our explicit (two-affine) description of the
        hyperelliptic cover <M>{String.raw`C \to \P^1`}</M>.
      </p>

      <EqTag tag="19.5.2.1">{String.raw`\begin{array}{ccc}
\Spec k[x,y]/(y^2 - f(x)) & \underset{y=z/u^{r/2}}{\overset{z=y/x^{r/2}}{\longleftrightarrow}} & \Spec k[u,z]/(z^2 - u^r f(1/u)) \\[4pt]
\Big\downarrow & & \Big\downarrow \\[4pt]
\Spec k[x] & \underset{x=1/u}{\overset{u=1/x}{\longleftrightarrow}} & \Spec k[u]
\end{array}`}</EqTag>

      <Expand kind="widget" title="Choose the branch points, read off the genus">
        <p>
          The gears of §19.5 are: an even number of marked points on{' '}
          <M>{String.raw`\P^1`}</M>, the two sheets <M>{String.raw`\pm\sqrt{f(x)}`}</M> that swap as
          you circle a marked point, and the single gluing{' '}
          <M>{String.raw`z = y/x^{r/2}`}</M> that closes the surface up over{' '}
          <M>{String.raw`\infty`}</M>. Only an even <M>{String.raw`r`}</M> lets that last gear
          mesh — and once it does, the genus is forced to be{' '}
          <M>{String.raw`r/2 - 1`}</M>.
        </p>
        <HyperellipticWidget />
      </Expand>

      <p id="n19.5.3">
        <RunIn>19.5.3. <em>If <M>{String.raw`k`}</M> is not algebraically closed.</em></RunIn> If{' '}
        <M>{String.raw`k`}</M> is not algebraically closed (but of characteristic not 2), the above
        argument shows that if we have a double cover of <M>{String.raw`\A^1`}</M>, then it is of
        the form <M>{String.raw`y^2 = af(x)`}</M>, where <M>{String.raw`f`}</M> is monic (and{' '}
        <M>{String.raw`a \neq 0`}</M>). Furthermore, if <M>{String.raw`a`}</M> and{' '}
        <M>{String.raw`a'`}</M> differ (multiplicatively) by an element of{' '}
        <M>{String.raw`(k^\times)^2`}</M>, then <M>{String.raw`y^2 = af(x)`}</M> is isomorphic to{' '}
        <M>{String.raw`y^2 = a'f(x)`}</M>. You may be able to use this to show that (assuming that{' '}
        <M>{String.raw`k^\times \neq (k^\times)^2`}</M>) a double cover is{' '}
        <em>not</em> determined by its branch points. Moreover, this failure is classified by{' '}
        <M>{String.raw`k^\times/(k^\times)^2`}</M>. Thus we have lots of curves that are not
        isomorphic over <M>{String.raw`k`}</M>, but become isomorphic over{' '}
        <M>{String.raw`\overline{k}`}</M>. These are often called <em>twists</em> of each other.
      </p>

      <p>
        (In particular, once we define elliptic curves, you will be able to show that there exist
        two elliptic curves over <M>{String.raw`\Q`}</M> with the same j-invariant, that are not
        isomorphic, see Exercise 19.9.D.)
      </p>

      <Expand kind="widget" title="Same branch points, non-isomorphic curves">
        <p>
          The extra parameter is a single scalar <M>{String.raw`a`}</M>, and only its class in{' '}
          <M>{String.raw`k^\times/(k^\times)^2`}</M> matters. Over{' '}
          <M>{String.raw`\R`}</M> that group has two elements, so there are exactly two curves with
          any given set of branch points — and you can see the difference in their real points.
        </p>
        <TwistsWidget />
      </Expand>

      <p id="n19.5.4">
        <RunIn>19.5.4.</RunIn> <em>
          Back to proving the hyperelliptic Riemann-Hurwitz formula, Theorem 19.5.1.
        </em>{' '}
        Our explicit description of the unique double cover of <M>{String.raw`\P^1`}</M> branched
        over <M>{String.raw`r`}</M> different points will allow us to compute the genus, thereby
        completing the proof of Theorem 19.5.1.
      </p>

      <p>
        We continue the notation (19.5.2.1) of the proof of Proposition 19.5.2. Suppose{' '}
        <M>{String.raw`\P^1`}</M> has affine cover by <M>{String.raw`\Spec k[x]`}</M> and{' '}
        <M>{String.raw`\Spec k[u]`}</M>, with <M>{String.raw`u = 1/x`}</M>, as usual. Suppose{' '}
        <M>{String.raw`C \to \P^1`}</M> is a double cover, given by{' '}
        <M>{String.raw`y^2 = f(x)`}</M> over <M>{String.raw`\Spec k[x]`}</M>, where{' '}
        <M>{String.raw`f`}</M> has degree <M>{String.raw`r`}</M>, and{' '}
        <M>{String.raw`z^2 = u^r f(1/u)`}</M>. Then <M>{String.raw`C`}</M> has an affine open cover
        by <M>{String.raw`\Spec k[x,y]/(y^2 - f(x))`}</M> and{' '}
        <M>{String.raw`\Spec k[u,z]/(z^2 - u^r f(1/u))`}</M>. The corresponding{' '}
        <C id="cech-cohomology">Čech</C> complex for <M>{String.raw`\sO_C`}</M> is
      </p>

      <MD>{String.raw`0 \longrightarrow k[x,y]/(y^2 - f(x)) \times k[u,z]/(z^2 - u^r f(1/u)) \xrightarrow{\ d\ } \bigl( k[x,y]/(y^2 - f(x)) \bigr)_x \longrightarrow 0.`}</MD>

      <p>
        The second (and last) nonzero part of the complex has basis consisting of monomials{' '}
        <M>{String.raw`x^n y^\epsilon`}</M>, where <M>{String.raw`n \in \Z`}</M> and{' '}
        <M>{String.raw`\epsilon = 0`}</M> or 1. To compute the genus{' '}
        <M>{String.raw`g = h^1(C, \sO_C)`}</M>, we must compute{' '}
        <M>{String.raw`\coker d`}</M>. We can use the first factor{' '}
        <M>{String.raw`k[x,y]/(y^2 - f(x))`}</M> to hit the monomials{' '}
        <M>{String.raw`x^n y^\epsilon`}</M> where <M>{String.raw`n \in \Z^{\geq 0}`}</M>, and{' '}
        <M>{String.raw`\epsilon = 0`}</M> or 1. The image of the second factor is generated by
        elements of the form <M>{String.raw`u^m z^\epsilon`}</M>, where{' '}
        <M>{String.raw`m \geq 0`}</M> and <M>{String.raw`\epsilon = 0`}</M> or 1. But{' '}
        <M>{String.raw`u^m z^\epsilon = x^{-m}(y/x^{r/2})^\epsilon`}</M>. By inspection, the
        cokernel has basis generated by monomials{' '}
        <M>{String.raw`x^{-1}y, x^{-2}y, \dots, x^{-r/2+1}y`}</M>, and thus has dimension{' '}
        <M>{String.raw`r/2 - 1`}</M>. Hence <M>{String.raw`g = r/2 - 1`}</M>, from which Theorem
        19.5.1 follows. <span aria-label="end of proof">□</span>
      </p>

      <p id="n19.5.5">
        <RunIn>19.5.5. Curves of every genus.</RunIn> As a consequence of the hyperelliptic
        Riemann-Hurwitz formula (Theorem 19.5.1), we see that there are curves of every genus{' '}
        <M>{String.raw`g \geq 0`}</M> over an algebraically closed field of characteristic not 2: to
        get a curve of genus <M>{String.raw`g`}</M>, consider the branched cover branched over{' '}
        <M>{String.raw`2g+2`}</M> distinct points. The unique genus 0 curve is of this form, and we
        will see in §19.6.2 that every genus 2 curve is of this form. We will soon see that every
        genus 1 curve (reminder: over an algebraically closed field!) is too (§19.9.5). But it is
        too much to hope that all curves are of this form, and we will soon see (§19.7.2) that there
        are genus 3 curves that are <em>not</em> hyperelliptic, and we will even get heuristic
        evidence that &ldquo;most&rdquo; genus 3 curves are not hyperelliptic. We will later give
        vague evidence (that can be made precise) that &ldquo;most&rdquo; genus{' '}
        <M>{String.raw`g`}</M> curves are not hyperelliptic if <M>{String.raw`g > 2`}</M> (§19.8.3).
      </p>

      <Exercise num="19.5.B">
        <p>
          Verify that a curve <M>{String.raw`C`}</M> of genus at least 1 admits a degree 2 cover of{' '}
          <M>{String.raw`\P^1`}</M> if and only if it admits a degree 2 invertible sheaf{' '}
          <M>{String.raw`\sL`}</M> with <M>{String.raw`h^0(C, \sL) = 2`}</M>. Possibly in the course
          of doing this, verify that if <M>{String.raw`C`}</M> is a curve of genus at least 1, and{' '}
          <M>{String.raw`C`}</M> has a degree 2 invertible sheaf <M>{String.raw`\sL`}</M> with at
          least 2 (linearly independent) sections, then <M>{String.raw`\sL`}</M> has precisely two
          sections, and that this <M>{String.raw`\sL`}</M> is base-point-free and gives a
          hyperelliptic map.
        </p>
      </Exercise>

      <Proposition num="19.5.6">
        <p>
          <em>
            Assume <M>{String.raw`g \geq 2`}</M>. If <M>{String.raw`\sL`}</M> corresponds to a
            hyperelliptic cover <M>{String.raw`C \to \P^1`}</M>, then{' '}
            <M>{String.raw`\sL^{\otimes(g-1)} \iso \omega_C`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          Compose the hyperelliptic map with the <M>{String.raw`(g-1)`}</M>th Veronese map:
        </p>

        <EqTag tag="19.5.6.1">{String.raw`C \xrightarrow{\ \ |\sL|\ \ } \P^1 \xrightarrow{\ \ |\sO_{\P^1}(g-1)|\ \ } \P^{g-1}.`}</EqTag>

        <p>
          The composition corresponds to <M>{String.raw`\sL^{\otimes(g-1)}`}</M>. This invertible
          sheaf has degree <M>{String.raw`2g-2`}</M> (by{' '}
          <Ref to="/ch18#n18.4.F">Exercise 18.4.F</Ref>). The pullback{' '}
          <M>{String.raw`H^0(\P^{g-1}, \sO(1)) \to H^0(C, \sL^{\otimes(g-1)})`}</M> is injective
          because the image of <M>{String.raw`C`}</M> in <M>{String.raw`\P^{g-1}`}</M> (a{' '}
          <C id="rational-normal-curve">rational normal curve</C>) is nondegenerate: if there were a
          hyperplane <M>{String.raw`s \in H^0(\P^{g-1}, \sO(1))`}</M> that pulled back to 0 on{' '}
          <M>{String.raw`C`}</M>, then the image of <M>{String.raw`C`}</M> would lie in that
          hyperplane, yet a rational normal curve cannot. Thus{' '}
          <M>{String.raw`\sL^{\otimes(g-1)}`}</M> has at least <M>{String.raw`g`}</M> sections. But
          by Exercise 19.2.A, the only invertible sheaf of degree{' '}
          <M>{String.raw`2g-2`}</M> with (at least) <M>{String.raw`g`}</M> sections is the dualizing
          sheaf.
        </p>
      </Proof>

      <p>
        As an added bonus, we see that the composition of (19.5.6.1) is the{' '}
        <em>complete</em> linear series <M>{String.raw`|\sL^{\otimes(g-1)}|`}</M> — all sections of{' '}
        <M>{String.raw`\sL^{\otimes(g-1)}`}</M> come up in this way.
      </p>

      <Proposition num="19.5.7" title="a genus ≥ 2 curve can be hyperelliptic in only one way">
        <p>
          <em>
            Any curve <M>{String.raw`C`}</M> of genus at least 2 admits at most one double cover of{' '}
            <M>{String.raw`\P^1`}</M>. More precisely, if <M>{String.raw`\sL`}</M> and{' '}
            <M>{String.raw`\sM`}</M> are two degree two line bundles yielding maps{' '}
            <M>{String.raw`C \to \P^1`}</M>, then <M>{String.raw`\sL \iso \sM`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          If <M>{String.raw`C`}</M> is hyperelliptic, then we can recover the hyperelliptic map by
          considering the canonical linear series given by <M>{String.raw`\omega_C`}</M> (the{' '}
          <em>canonical map</em>, which we will use again repeatedly in the next few sections): it
          is a double cover of a degree <M>{String.raw`g-1`}</M> rational normal curve (by the
          previous proposition), which is isomorphic to <M>{String.raw`\P^1`}</M>. This double cover
          is the hyperelliptic cover (also by the proof of the previous proposition). Thus we have
          uniquely recovered the map <M>{String.raw`C \to \P^1`}</M>, and this map must be induced
          by both <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M>, from which we have{' '}
          <M>{String.raw`\sL \iso \sM`}</M> (using{' '}
          <Ref to="/ch16#n16.4.1">Theorem 16.4.1</Ref>, relating maps to projective space and line
          bundles).
        </p>
      </Proof>

      <p id="n19.5.8">
        <RunIn>19.5.8. <em>The &ldquo;space of hyperelliptic curves&rdquo;.</em></RunIn> Thanks to
        Proposition 19.5.7, we can now classify hyperelliptic curves of genus at least 2.
        Hyperelliptic curves of genus <M>{String.raw`g \geq 2`}</M> correspond to precisely{' '}
        <M>{String.raw`2g+2`}</M> distinct points on <M>{String.raw`\P^1`}</M> modulo{' '}
        <M>{String.raw`S_{2g+2}`}</M>, and modulo automorphisms of{' '}
        <M>{String.raw`\P^1`}</M>. Thus &ldquo;the space of hyperelliptic curves&rdquo; has
        dimension
      </p>

      <MD>{String.raw`2g + 2 - \dim \Aut \P^1 = 2g - 1.`}</MD>

      <p>
        This is not a well-defined statement, because we haven&rsquo;t rigorously defined &ldquo;the
        space of hyperelliptic curves&rdquo; — it is an example of a{' '}
        <em><C id="moduli-space">moduli space</C></em>. For now, take this as a plausibility
        statement. It is also plausible that this space is irreducible and reduced — it is the image
        of something irreducible and reduced.
      </p>
    </Section>
  )
}
