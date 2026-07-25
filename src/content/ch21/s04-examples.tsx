import {
  M, MD, EqTag, Section, Theorem, Remark, Exercise,
  C, Expand, RunIn, Cite,
} from '@/ui'
import {
  P1CotangentWidget, HyperellipticWidget, DVRDifferentialsWidget, EulerSequenceWidget,
} from './widgets'

const Tomb = () => <p className="text-right text-stone-400" aria-label="end of proof">□</p>

export default function S214() {
  return (
    <Section num="21.4" title="Examples">
      <p>The examples below are organized by topic, not by difficulty.</p>

      <p>
        <RunIn>21.4.1. The geometric genus of a curve.</RunIn> A regular irreducible projective
        curve <M>{String.raw`C`}</M> (over a field <M>{String.raw`k`}</M>) has{' '}
        <b><C id="geometric-genus">geometric genus</C></b>{' '}
        <M>{String.raw`h^0(C, \Omega_{C/k})`}</M>. (This will be generalized to higher dimension in
        §21.5.3.) This is always finite, as <M>{String.raw`\Omega_{C/k}`}</M> is coherent
        (Exercise 21.2.P), and coherent sheaves on projective <M>{String.raw`k`}</M>-schemes have
        finite-dimensional spaces of sections (Theorem 18.1.4(i)). (The geometric genus is also
        called the <b>first algebraic <C id="de-rham-cohomology">de Rham cohomology</C> group</b>, in
        analogy with de Rham cohomology in the differentiable setting.) Sadly, this isn&rsquo;t
        really a new invariant. We will see in Exercise 21.5.C that this agrees with our earlier
        definition of <C id="genus">genus</C>, i.e.,{' '}
        <M>{String.raw`h^0(C, \Omega_{C/k}) = h^1(C, \sO_C)`}</M>.
      </p>

      <p>Now let&rsquo;s compute some differentials!</p>

      <p>
        <RunIn>21.4.2. The projective line.</RunIn> As an important first example, consider{' '}
        <M>{String.raw`\P^1_k`}</M>, with the usual projective coordinates{' '}
        <M>{String.raw`x_0`}</M> and <M>{String.raw`x_1`}</M>. As usual, the first patch corresponds
        to <M>{String.raw`x_0 \ne 0`}</M>, and is of the form{' '}
        <M>{String.raw`\Spec k[x_{1/0}]`}</M> where <M>{String.raw`x_{1/0} = x_1/x_0`}</M>. The
        second patch corresponds to <M>{String.raw`x_1 \ne 0`}</M>, and is of the form{' '}
        <M>{String.raw`\Spec k[x_{0/1}]`}</M> where <M>{String.raw`x_{0/1} = x_0/x_1`}</M>.
      </p>

      <p>
        Both patches are isomorphic to <M>{String.raw`\A^1_k`}</M>, and{' '}
        <M>{String.raw`\Omega_{\A^1_k} \iso \sO_{\A^1_k}`}</M>. (More precisely,{' '}
        <M>{String.raw`\Omega_{k[x]/k} = k[x]\,dx`}</M>.) Thus{' '}
        <M>{String.raw`\Omega_{\P^1_k}`}</M> is an invertible sheaf (a line bundle). The invertible
        sheaves on <M>{String.raw`\P^1_k`}</M> are of the form <M>{String.raw`\sO(m)`}</M>. So which
        invertible sheaf is <M>{String.raw`\Omega_{\P^1/k}`}</M>?
      </p>

      <p>
        Let&rsquo;s take a section, <M>{String.raw`dx_{1/0}`}</M> on the first patch. It has no zeros
        or poles there, so let&rsquo;s check what happens on the other patch. As{' '}
        <M>{String.raw`x_{1/0} = 1/x_{0/1}`}</M>, we have{' '}
        <M>{String.raw`dx_{1/0} = -(1/x^2_{0/1})\,dx_{0/1}`}</M>. Thus this section has a double{' '}
        <C id="pole">pole</C> where <M>{String.raw`x_{0/1} = 0`}</M>. Hence
      </p>

      <MD>{String.raw`\Omega_{\P^1_k/k} \iso \sO(-2).`}</MD>

      <Expand kind="widget" title="One transition function, and the answer is −2">
        <p>
          Nothing else is involved: a nowhere-zero section on one patch, rewritten on the other,
          picks up a factor of <M>{String.raw`-1/x_{0/1}^2`}</M>. Two poles and no zeros means total
          degree <M>{String.raw`-2`}</M>. Try guessing a different{' '}
          <M>{String.raw`m`}</M> and see it fail.
        </p>
        <P1CotangentWidget />
      </Expand>

      <p>
        Note that the above argument works equally well if <M>{String.raw`k`}</M> were replaced by{' '}
        <M>{String.raw`\Z`}</M>: our theory of <C id="weil-divisor">Weil divisors</C> and line
        bundles of Chapter 14 applies (<M>{String.raw`\P^1_\Z`}</M> is{' '}
        <C id="factorial">factorial</C>), so the previous argument essentially without change shows
        that <M>{String.raw`\Omega_{\P^1_\Z/\Z} \iso \sO(-2)`}</M>. And because{' '}
        <M>{String.raw`\Omega`}</M> behaves well with respect to base change
        (Theorem 21.2.27(b)), and any scheme maps to <M>{String.raw`\Spec \Z`}</M>, this implies that{' '}
        <M>{String.raw`\Omega_{\P^1_B/B} \iso \sO_{\P^1_B}(-2)`}</M> for any base scheme{' '}
        <M>{String.raw`B`}</M>.
      </p>

      <p>
        (Also, as suggested by §18.5.2, this shows that <M>{String.raw`\Omega_{\P^1/k}`}</M> is the{' '}
        <C id="dualizing-sheaf">dualizing sheaf</C> for <M>{String.raw`\P^1_k`}</M>; see also
        Example 18.5.4. But given that we haven&rsquo;t yet proved{' '}
        <C id="serre-duality">Serre duality</C>, this isn&rsquo;t so meaningful.)
      </p>

      <p>
        Side Remark: the fact that the degree of the tangent bundle is 2 is related to the
        &ldquo;Hairy Ball Theorem&rdquo; (the dimension 2 case of{' '}
        <Cite k="Hat" at="Thm. 2.28" />).
      </p>

      <p>
        <RunIn>21.4.3. Hyperelliptic curves.</RunIn> Throughout this discussion of{' '}
        <C id="hyperelliptic-curve">hyperelliptic curves</C>, we suppose that{' '}
        <M>{String.raw`k = \overline{k}`}</M> and <M>{String.raw`\operatorname{char} k \ne 2`}</M>,
        so we may apply the discussion of §19.5. Consider a double cover{' '}
        <M>{String.raw`\pi\colon C \to \P^1_k`}</M> by a regular projective curve{' '}
        <M>{String.raw`C`}</M>, branched over <M>{String.raw`2g+2`}</M> distinct points. We will use
        the explicit coordinate description of hyperelliptic curves of (19.5.2.1). By
        Theorem 19.5.1, <M>{String.raw`C`}</M> has genus <M>{String.raw`g`}</M>.
      </p>

      <Exercise num="21.4.A" title="differentials on hyperelliptic curves">
        What is the degree of the invertible sheaf <M>{String.raw`\Omega_{C/k}`}</M>? (Hint: let{' '}
        <M>{String.raw`x`}</M> be a coordinate on one of the coordinate patches of{' '}
        <M>{String.raw`\P^1_k`}</M>. Consider <M>{String.raw`\pi^*dx`}</M> on{' '}
        <M>{String.raw`C`}</M>, and count poles and zeros. Use the explicit coordinates of §19.5. You
        should find that <M>{String.raw`\pi^*dx`}</M> has <M>{String.raw`2g+2`}</M> zeros and{' '}
        <M>{String.raw`4`}</M> poles (counted with multiplicity), for a total of{' '}
        <M>{String.raw`2g-2`}</M>.) Doing this exercise will set you up well for the
        Riemann-Hurwitz formula, in §21.7.
      </Exercise>

      <Exercise num="21.4.B" title="“the first algebraic de Rham cohomology group of a hyperelliptic curve”">
        <p>
          Show that <M>{String.raw`h^0(C, \Omega_{C/k}) = g`}</M> as follows.
        </p>
        <p>
          (a) Show that <M>{String.raw`\frac{dx}{y}`}</M> is a (regular) differential on{' '}
          <M>{String.raw`\Spec k[x,y]/(y^2 - f(x))`}</M> (i.e., an element of{' '}
          <M>{String.raw`\Omega_{(k[x,y]/(y^2-f(x)))/k}`}</M>).
        </p>
        <p>
          (b) Show that for <M>{String.raw`0 \le i < g`}</M>,{' '}
          <M>{String.raw`x^i(dx)/y`}</M> extends to a global differential{' '}
          <M>{String.raw`\omega_i`}</M> on <M>{String.raw`C`}</M> (i.e., with no poles).
        </p>
        <p>
          (c) Show that the <M>{String.raw`\omega_i`}</M> (<M>{String.raw`0 \le i < g`}</M>) are
          linearly independent differentials. (Hint: Show that the{' '}
          <C id="valuation">valuation</C> of <M>{String.raw`\omega_i`}</M> at{' '}
          <M>{String.raw`x = 0`}</M> is <M>{String.raw`i`}</M>. If{' '}
          <M>{String.raw`\omega := \sum_{j=i}^{g-1} a_j\omega_j`}</M> is a nontrivial linear
          combination, with <M>{String.raw`a_j \in k`}</M>, and <M>{String.raw`a_i \ne 0`}</M>, show
          that the valuation of <M>{String.raw`\omega`}</M> at <M>{String.raw`x = 0`}</M> is{' '}
          <M>{String.raw`i`}</M>, and hence <M>{String.raw`\omega \ne 0`}</M>.)
        </p>
        <p>
          ⋆(d) Show that the <M>{String.raw`\omega_i`}</M> form a basis for the differentials. (Hint:
          consider the order of zeros of the <M>{String.raw`\omega_i`}</M> at{' '}
          <M>{String.raw`\pi^{-1}(\infty)`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Counting zeros and poles of x^i dx / y">
        <p>
          The whole of Exercises 21.4.A and 21.4.B is a bookkeeping exercise about where{' '}
          <M>{String.raw`\pi^*dx`}</M> vanishes and where it blows up. Slide the genus and watch the{' '}
          <M>{String.raw`2g+2`}</M> branch points and the four poles balance to{' '}
          <M>{String.raw`2g-2`}</M>; then step <M>{String.raw`i`}</M> past{' '}
          <M>{String.raw`g-1`}</M> and see regularity fail.
        </p>
        <HyperellipticWidget />
      </Expand>

      <Exercise num="21.4.C" star={1} title="toward Serre duality">
        <p>
          (a) Show that <M>{String.raw`h^1(C, \Omega_{C/k}) = 1`}</M>. Interpret a generator of{' '}
          <M>{String.raw`H^1(C, \Omega_{C/k})`}</M> as <M>{String.raw`x^{-1}dx`}</M>. (In
          particular, the pullback map{' '}
          <M>{String.raw`H^1(\P^1, \Omega_{\P^1/k}) \to H^1(C, \Omega_{C/k})`}</M> is an
          isomorphism.)
        </p>
        <p>(b) Describe a natural perfect pairing</p>
        <MD>{String.raw`H^0(C, \Omega_{C/k}) \times H^1(C, \sO_C) \to H^1(C, \Omega_{C/k}).`}</MD>
        <p>
          In terms of our explicit coordinates, you might interpret it as follows. Recall from the
          proof of the hyperelliptic Riemann-Hurwitz formula (Theorem 19.5.1) that{' '}
          <M>{String.raw`H^1(C, \sO_C)`}</M> can be interpreted as
        </p>
        <MD>{String.raw`\left\langle \frac{y}{x},\ \frac{y}{x^2},\ \ldots,\ \frac{y}{x^g}\right\rangle.`}</MD>
        <p>Then the pairing</p>
        <MD>{String.raw`\left\langle \frac{dx}{y},\ \frac{x\,dx}{y},\ \ldots,\ \frac{x^{g-1}\,dx}{y}\right\rangle \times \left\langle \frac{y}{x},\ \frac{y}{x^2},\ \ldots,\ \frac{y}{x^g}\right\rangle \to \left\langle x^{-1}dx \right\rangle`}</MD>
        <p>
          is basically &ldquo;multiply and read off the <M>{String.raw`x^{-1}dx`}</M> term&rdquo;. Or
          in fancier terms: &ldquo;multiply and take the residue&rdquo;. (You may want to compare this
          to Example 18.5.4.)
        </p>
      </Exercise>

      <p>
        <RunIn>21.4.4. Discrete valuation rings.</RunIn> The following exercise is used in the proof
        of the Riemann-Hurwitz formula, §21.7.
      </p>

      <Exercise num="21.4.D">
        <p>
          Suppose that the{' '}
          <C id="discrete-valuation-ring">discrete valuation ring</C>{' '}
          <M>{String.raw`(A, \fm, k)`}</M> is a localization of a finitely generated{' '}
          <M>{String.raw`k`}</M>-algebra. Let <M>{String.raw`t`}</M> be a{' '}
          <C id="uniformizer">uniformizer</C> of <M>{String.raw`A`}</M>. Show that the differentials
          are free of rank one and generated by <M>{String.raw`dt`}</M>, i.e.,{' '}
          <M>{String.raw`\Omega_{A/k} = A\,dt`}</M>, as follows. (It is also possible to show this
          using the ideas from §21.5.)
        </p>
        <p>
          (a) Show that <M>{String.raw`\Omega_{A/k}`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module.
        </p>
        <p>
          (b) Show that <M>{String.raw`\langle dt \rangle = \Omega_{A/k}`}</M>, i.e., that{' '}
          <M>{String.raw`\times dt\colon A \to \Omega_{A/k}`}</M> is a surjection, as follows. Let{' '}
          <M>{String.raw`\pi`}</M> be the projection <M>{String.raw`A \to A/\fm = k`}</M>, so for{' '}
          <M>{String.raw`a \in A`}</M>, <M>{String.raw`a - \pi(a) \in \fm`}</M>. Define{' '}
          <M>{String.raw`\sigma(a) = (a - \pi(a))/t`}</M>. Show that{' '}
          <M>{String.raw`\Omega_{A/k} = \langle dt\rangle + \fm\Omega_{A/k}`}</M>, using the fact
          that for every <M>{String.raw`a \in A`}</M>,
        </p>
        <MD>{String.raw`da = \sigma(a)\,dt + t\,d\sigma(a).`}</MD>
        <p>
          Apply <C id="nakayamas-lemma">Nakayama&rsquo;s Lemma</C> version 3 (Exercise 7.2.G) to{' '}
          <M>{String.raw`\langle dt\rangle \subset \Omega_{A/k}`}</M>. (This argument, with
          essentially no change, can be used to show that if{' '}
          <M>{String.raw`(A, \fm, k)`}</M> is a localization of a finitely generated algebra over{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`t_1, \ldots, t_n`}</M> generate{' '}
          <M>{String.raw`\fm`}</M>, then <M>{String.raw`dt_1, \ldots, dt_n`}</M> generate{' '}
          <M>{String.raw`\Omega_{A/k}`}</M>.)
        </p>
        <p>
          (c) By part (b), <M>{String.raw`\Omega_{A/k}`}</M> is a principal{' '}
          <M>{String.raw`A`}</M>-module. Show that <M>{String.raw`\times dt`}</M> is an injection as
          follows. By the classification of finite generated modules over discrete valuation rings
          (Remark 12.5.14), it suffices to show that <M>{String.raw`t^m\,dt \ne 0`}</M> for all{' '}
          <M>{String.raw`m`}</M>. The surjection{' '}
          <M>{String.raw`A \to A/(t^N)`}</M> induces a map{' '}
          <M>{String.raw`\Omega_{A/k} \to \Omega_{(A/(t^N))/k}`}</M>, so it suffices to show that{' '}
          <M>{String.raw`t^m\,dt`}</M> is nonzero in{' '}
          <M>{String.raw`\Omega_{(A/(t^N))/k}`}</M>. Show that{' '}
          <M>{String.raw`A/(t^N) \iso k[t]/(t^N)`}</M>. The usual differentiation rule for
          polynomials gives a map{' '}
          <M>{String.raw`k[t]/(t^N) \to k[t]/(t^{N-1})`}</M> which is a derivation of{' '}
          <M>{String.raw`k[t]/(t^N)`}</M> over <M>{String.raw`k`}</M>, and{' '}
          <M>{String.raw`t^m\,dt`}</M> will not map to <M>{String.raw`0`}</M> so long as{' '}
          <M>{String.raw`N`}</M> is sufficiently large. Put the pieces together and complete the
          proof. (An extension of these ideas can show that if{' '}
          <M>{String.raw`(A, \fm, k)`}</M> is a localization of a finitely generated algebra over{' '}
          <M>{String.raw`k`}</M> that is a regular local ring, then{' '}
          <M>{String.raw`\Omega_{A/k}`}</M> is free of rank <M>{String.raw`\dim A`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The recursion that Nakayama finishes off">
        <p>
          Part (b) is a small machine: <M>{String.raw`da`}</M> equals something times{' '}
          <M>{String.raw`dt`}</M> plus <M>{String.raw`t`}</M> times a differential you have not
          identified yet. Apply the rule again to that leftover and it gets multiplied by another{' '}
          <M>{String.raw`t`}</M>. Every application pushes the unknown one step further into{' '}
          <M>{String.raw`\fm`}</M>, which is exactly the hypothesis Nakayama needs.
        </p>
        <DVRDifferentialsWidget />
      </Expand>

      <p>
        <RunIn>21.4.5. Projective space and the Euler exact sequence.</RunIn> We next examine the
        differentials of <C id="projective-space">projective space</C>{' '}
        <M>{String.raw`\P^n_k`}</M>, or more generally <M>{String.raw`\P^n_A`}</M> where{' '}
        <M>{String.raw`A`}</M> is an arbitrary ring. As projective space is covered by affine open
        sets of the form <M>{String.raw`\A^n`}</M>, on which the differentials form a rank{' '}
        <M>{String.raw`n`}</M> locally free sheaf, <M>{String.raw`\Omega_{\P^n_A/A}`}</M> is also a
        rank <M>{String.raw`n`}</M> locally free sheaf.
      </p>

      <Theorem num="21.4.6" title="the Euler exact sequence">
        <p>
          The sheaf of differentials <M>{String.raw`\Omega_{\P^n_A/A}`}</M> satisfies the following
          exact sequence
        </p>
        <MD>{String.raw`0 \longrightarrow \Omega_{\P^n_A/A} \longrightarrow \sO_{\P^n_A}(-1)^{\oplus(n+1)} \xrightarrow{\ \varphi\ } \sO_{\P^n_A} \longrightarrow 0.`}</MD>
      </Theorem>

      <p>
        This is handy, because you can get a hold of <M>{String.raw`\Omega_{\P^n_A/A}`}</M> in a
        concrete way. See Exercise 21.5.Q for an application. By dualizing this exact sequence, we
        have an exact sequence{' '}
        <M>{String.raw`0 \to \sO_{\P^n_A} \to \sO_{\P^n_A}(1)^{\oplus(n+1)} \to T_{\P^n_A/A} \to 0`}</M>.
      </p>

      <Expand kind="widget" title="Ranks, and what the Euler sequence buys you">
        <p>
          The <C id="euler-exact-sequence">Euler exact sequence</C> is the standard handle on{' '}
          <M>{String.raw`\Omega_{\P^n}`}</M>: it presents a sheaf you cannot write down directly as
          the kernel of a completely explicit map between sheaves you can. Its dual immediately
          computes <M>{String.raw`h^0(T_{\P^n})`}</M>, which had better be the dimension of{' '}
          <M>{String.raw`\Aut \P^n`}</M> — and it is.
        </p>
        <EulerSequenceWidget />
      </Expand>

      <p>
        <RunIn>21.4.7. ⋆Proof of Theorem 21.4.6.</RunIn> (What is really going on in this proof is
        that we consider those differentials on{' '}
        <M>{String.raw`\A^{n+1}_A \setminus \{0\}`}</M> that are pullbacks of differentials on{' '}
        <M>{String.raw`\P^n_A`}</M>. For a different explanation, in terms of the{' '}
        <C id="koszul-complex">Koszul complex</C>, see <Cite k="E" at="§17.5" />.)
      </p>

      <p>
        We first describe a map{' '}
        <M>{String.raw`\varphi\colon \sO(-1)^{\oplus(n+1)} \to \sO`}</M>, and later identify the
        kernel with <M>{String.raw`\Omega_{X/Y}`}</M>. The map is given by
      </p>

      <MD>{String.raw`\varphi\colon (s_0, s_1, \ldots, s_n) \mapsto x_0s_0 + x_1s_1 + \cdots + x_ns_n.`}</MD>

      <p>
        (Do you see why?) You should think of this as a &ldquo;degree 1&rdquo; map, as each{' '}
        <M>{String.raw`x_i`}</M> has degree 1.
      </p>

      <Remark num="21.4.8">
        The dual{' '}
        <M>{String.raw`\varphi^\vee\colon \sO \to \sO(1)^{\oplus(n+1)}`}</M> of{' '}
        <M>{String.raw`\varphi`}</M> gives a map{' '}
        <M>{String.raw`\P^n \to \P^n`}</M> via Important Theorem 16.4.1 on maps to projective space.
        This map is the identity, and this is one way of describing <M>{String.raw`\varphi`}</M> in a
        &ldquo;natural&rdquo; (coordinate-free) manner.
      </Remark>

      <Exercise num="21.4.E" title="easy exercise">
        Show that <M>{String.raw`\varphi`}</M> is surjective, by checking on the open set{' '}
        <M>{String.raw`D(x_i)`}</M>. (There is a one-line solution.)
      </Exercise>

      <p>
        Now we must identify the kernel of <M>{String.raw`\varphi`}</M> with the differentials, and
        we can do this on each <M>{String.raw`D(x_i)`}</M>, so long as we do it in a way that works
        simultaneously for each open set. So we consider the open set{' '}
        <M>{String.raw`U_0`}</M>, where <M>{String.raw`x_0 \ne 0`}</M>, and we have the usual
        coordinates <M>{String.raw`x_{j/0} = x_j/x_0`}</M> (<M>{String.raw`1 \le j \le n`}</M>).
        Given a differential
      </p>

      <MD>{String.raw`f_1(x_{1/0}, \ldots, x_{n/0})\,dx_{1/0} + \cdots + f_n(x_{1/0}, \ldots, x_{n/0})\,dx_{n/0}`}</MD>

      <p>
        we must produce <M>{String.raw`n+1`}</M> sections of <M>{String.raw`\sO(-1)`}</M>. As
        motivation, we just look at the first term, and pretend that the projective coordinates are
        actual coordinates.
      </p>

      <MD>{String.raw`\begin{aligned}
f_1\,dx_{1/0} &= f_1\,d(x_1/x_0)\\
 &= f_1\,\frac{x_0\,dx_1 - x_1\,dx_0}{x_0^2}\\
 &= \frac{-x_1}{x_0^2}f_1\,dx_0 + \frac{f_1}{x_0}\,dx_1
\end{aligned}`}</MD>

      <p>
        Note that <M>{String.raw`x_0`}</M> times the &ldquo;coefficient of{' '}
        <M>{String.raw`dx_0`}</M>&rdquo; plus <M>{String.raw`x_1`}</M> times the &ldquo;coefficient
        of <M>{String.raw`dx_1`}</M>&rdquo; is 0, and also both coefficients are of homogeneous
        degree <M>{String.raw`-1`}</M>. Motivated by this, we take:
      </p>

      <EqTag tag="21.4.8.1">{String.raw`f_1\,dx_{1/0} + \cdots + f_n\,dx_{n/0} \mapsto \left(\frac{-x_1}{x_0^2}f_1 - \cdots - \frac{x_n}{x_0^2}f_n,\ \frac{f_1}{x_0},\ \frac{f_2}{x_0},\ \ldots,\ \frac{f_n}{x_0}\right)`}</EqTag>

      <p>
        Note that over <M>{String.raw`U_0`}</M>, this indeed gives an injection of{' '}
        <M>{String.raw`\Omega_{\P^n_A/A}`}</M> to <M>{String.raw`\sO(-1)^{\oplus(n+1)}`}</M> that
        surjects onto the kernel of{' '}
        <M>{String.raw`\sO(-1)^{\oplus(n+1)} \to \sO_X`}</M> (if{' '}
        <M>{String.raw`(g_0, \ldots, g_n)`}</M> is in the kernel, take{' '}
        <M>{String.raw`f_i = x_0g_i`}</M> for <M>{String.raw`i > 0`}</M>).
      </p>

      <p>
        Let&rsquo;s make sure this construction, applied to two different coordinate patches (say{' '}
        <M>{String.raw`U_0`}</M> and <M>{String.raw`U_1`}</M>) gives the same answer. (This
        verification is best ignored on a first reading.) Note that
      </p>

      <MD>{String.raw`\begin{aligned}
f_1\,dx_{1/0} + f_2\,dx_{2/0} + \cdots
 &= f_1\,d\frac{1}{x_{0/1}} + f_2\,d\frac{x_{2/1}}{x_{0/1}} + \cdots\\
 &= \frac{-f_1}{x_{0/1}^2}\,dx_{0/1} + \frac{f_2}{x_{0/1}}\,dx_{2/1} - \frac{f_2x_{2/1}}{x_{0/1}^2}\,dx_{0/1} + \cdots\\
 &= \frac{-f_1 + f_2x_{2/1} + \cdots}{x_{0/1}^2}\,dx_{0/1} + \frac{f_2x_1}{x_0}\,dx_{2/1} + \cdots.
\end{aligned}`}</MD>

      <p>
        Under this map, the <M>{String.raw`dx_{2/1}`}</M> term goes to the second factor (where the
        factors are indexed 0 through <M>{String.raw`n`}</M>) in{' '}
        <M>{String.raw`\sO(-1)^{\oplus(n+1)}`}</M>, and yields{' '}
        <M>{String.raw`f_2/x_0`}</M> as desired (and similarly for{' '}
        <M>{String.raw`dx_{j/1}`}</M> for <M>{String.raw`j > 2`}</M>). Also, the{' '}
        <M>{String.raw`dx_{0/1}`}</M> term goes to the &ldquo;zero&rdquo; factor, and yields
      </p>

      <MD>{String.raw`\left(\sum_{i=1}^n f_i(x_i/x_1)/(x_0/x_1)^2\right)\Big/ x_1 = f_ix_i/x_0^2`}</MD>

      <p>
        as desired. Finally, the &ldquo;first&rdquo; factor must be correct because the sum over{' '}
        <M>{String.raw`i`}</M> of <M>{String.raw`x_i`}</M> times the{' '}
        <M>{String.raw`i`}</M>th factor is 0.
      </p>

      <Exercise num="21.4.F">
        Finish the proof of Theorem 21.4.6, by verifying that this map{' '}
        <M>{String.raw`\Omega_{\P^n_A/A} \to \sO_{\P^n_A}(-1)^{\oplus(n+1)}`}</M> identifies{' '}
        <M>{String.raw`\Omega_{\P^n_A/A}`}</M> with <M>{String.raw`\ker \varphi`}</M>.
      </Exercise>

      <Tomb />

      <Exercise num="21.4.G" title="promised in §18.5.7">
        Show that <M>{String.raw`h^1(\P^2_k, \Omega_{\P^2_k/k}) > 0`}</M>. Show that{' '}
        <M>{String.raw`\Omega_{\P^2_k/k}`}</M> is not the direct sum of line bundles. Show that
        Theorem 18.5.6 (that all finite rank vector bundles on <M>{String.raw`\P^1`}</M> split into
        line bundles) cannot be extended to rank 2 vector bundles on <M>{String.raw`\P^2_k`}</M>.
      </Exercise>

      <p>
        <RunIn>21.4.9. Generalizations of the Euler exact sequence.</RunIn> Generalizations of the
        Euler exact sequence are quite useful. We won&rsquo;t use them later, so no proofs will be
        given. First, the argument generalizes readily if <M>{String.raw`\Spec A`}</M> is replaced by
        an arbitrary base scheme. The Euler exact sequence generalizes further in a number of ways.
        As a first step, suppose <M>{String.raw`V`}</M> is a rank <M>{String.raw`n+1`}</M> locally
        free sheaf (or vector bundle) on a scheme <M>{String.raw`X`}</M>. Then{' '}
        <M>{String.raw`\Omega_{\P V/X}`}</M> sits in an Euler exact sequence:
      </p>

      <MD>{String.raw`0 \to \Omega_{\P V/X} \to \sO(-1) \tensor V^\vee \to \sO_X \to 0`}</MD>

      <p>
        If <M>{String.raw`\pi\colon \P V \to X`}</M>, the map{' '}
        <M>{String.raw`\sO(-1) \tensor V^\vee \to \sO_X`}</M> is induced by{' '}
        <M>{String.raw`V^\vee \tensor \pi_*\sO(1) \iso (V^\vee \tensor V) \tensor \sO_X \to \sO_X`}</M>,
        where <M>{String.raw`V^\vee \tensor V \to \sO_X`}</M> is the trace map (§13.7.1). (You may
        wish to compare this to Remark 21.4.8.)
      </p>

      <p>
        It is not obvious that this is useful, but we have already implicitly seen it in the case of{' '}
        <M>{String.raw`\P^1`}</M>-bundles over curves, in Exercise 20.2.J, where the normal bundle to
        a section was identified in this way.
      </p>

      <p>
        <RunIn>21.4.10. ⋆⋆Generalization to the Grassmannian.</RunIn> For another generalization, fix
        a base field <M>{String.raw`k`}</M>, and let <M>{String.raw`G(m, n+1)`}</M> be the space of
        sub-vector spaces of dimension <M>{String.raw`m`}</M> in an{' '}
        <M>{String.raw`(n+1)`}</M>-dimensional vector space <M>{String.raw`V`}</M> (the{' '}
        <C id="grassmannian">Grassmannian</C>, §16.7). Over <M>{String.raw`G(m, n+1)`}</M> we have a
        short exact sequence of locally free sheaves
      </p>

      <MD>{String.raw`0 \to \mathscr{S} \to \sO_{G(m,n+1)} \tensor V^\vee \to \mathscr{Q} \to 0`}</MD>

      <p>
        where <M>{String.raw`\sO_{G(m,n+1)} \tensor V^\vee`}</M> is the &ldquo;trivial bundle whose
        fibers are <M>{String.raw`V^\vee`}</M>&rdquo; (do you understand what that means?), and{' '}
        <M>{String.raw`\mathscr{S}`}</M> is the &ldquo;universal vector bundle&rdquo; or
        &ldquo;<C id="tautological-bundle">tautological vector (sub)bundle</C>&rdquo;. Then there is
        a canonical isomorphism
      </p>

      <EqTag tag="21.4.10.1">{String.raw`\Omega_{G(m,n+1)/k} \iso \Hom(\mathscr{Q}, \mathscr{S}).`}</EqTag>

      <Exercise num="21.4.H">
        Recall that in the case of projective space, i.e., <M>{String.raw`m = 1`}</M>,{' '}
        <M>{String.raw`\mathscr{S} = \sO(-1)`}</M> (Exercise 17.1.H). Verify (21.4.10.1) in this case
        using the Euler exact sequence (Theorem 21.4.6).
      </Exercise>

      <Exercise num="21.4.I">
        Prove (21.4.10.1), and explain how it generalizes Exercise 20.2.I. (The hint to
        Exercise 20.2.I may help.)
      </Exercise>

      <p>
        This Grassmannian fact generalizes further to Grassmannian bundles, and to{' '}
        <C id="flag-variety">flag varieties</C>, and to flag bundles.
      </p>
    </Section>
  )
}
