import {
  Section, M, MD, C, Expand, Theorem, Lemma, Proposition, Exercise, Env, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  TranscendenceWidget, NagataProjectionWidget, GoingDownWidget, LinesOnHypersurfacesWidget,
} from './widgets'

export default function S11_2() {
  return (
    <Section num="11.2" title="Dimension, transcendence degree, and Noether normalization">
      <p>
        We now give a powerful alternative interpretation for dimension for irreducible
        varieties, in terms of transcendence degree. The proof will involve a classical
        construction, <em><C id="noether-normalization">Noether normalization</C></em>, which
        will be useful in other ways as well. In case you haven’t seen transcendence theory,
        here is a lightning introduction.
      </p>

      <Env kind="exercise" num="11.2.A" title="and definition">
        <p>
          Recall that an <em>element</em> of a <C id="field-extension">field extension</C>{' '}
          <M>{String.raw`E/F`}</M> is <em>algebraic over</em> <M>{String.raw`F`}</M> if it is
          integral over <M>{String.raw`F`}</M>. Recall also that a <em>field extension</em>{' '}
          <M>{String.raw`E/F`}</M> is an{' '}
          <em><C id="algebraic-extension">algebraic extension</C></em> if it is an integral
          extension (if all elements of <M>{String.raw`E`}</M> are algebraic over{' '}
          <M>{String.raw`F`}</M>). The composition of two algebraic extensions is algebraic, by
          Exercise 7.2.C. If <M>{String.raw`E/F`}</M> is a field extension, and{' '}
          <M>{String.raw`F'`}</M> and <M>{String.raw`F''`}</M> are two intermediate field
          extensions, then we write <M>{String.raw`F' \sim F''`}</M> if{' '}
          <M>{String.raw`F'F''`}</M> is algebraic over both <M>{String.raw`F'`}</M> and{' '}
          <M>{String.raw`F''`}</M>. Here <M>{String.raw`F'F''`}</M> is the{' '}
          <em>compositum</em> of <M>{String.raw`F'`}</M> and <M>{String.raw`F''`}</M>, the
          smallest field extension in <M>{String.raw`E`}</M> containing{' '}
          <M>{String.raw`F'`}</M> and <M>{String.raw`F''`}</M>.{' '}
          <em>
            (a) Show that <M>{String.raw`\sim`}</M> is an equivalence relation on subextensions
            of <M>{String.raw`E/F`}</M>.
          </em>{' '}
          A <strong>transcendence basis</strong> of <M>{String.raw`E/F`}</M> is a set of
          elements <M>{String.raw`\{x_i\}`}</M> that are algebraically independent over{' '}
          <M>{String.raw`F`}</M> (there is no nontrivial polynomial relation among the{' '}
          <M>{String.raw`x_i`}</M> with coefficients in <M>{String.raw`F`}</M>) such that{' '}
          <M>{String.raw`F(\{x_i\}) \sim E`}</M>.{' '}
          <em>
            (b) Show that if <M>{String.raw`E/F`}</M> has two transcendence bases, and one has
            cardinality <M>{String.raw`n`}</M>, then both have cardinality{' '}
            <M>{String.raw`n`}</M>.
          </em>{' '}
          (Hint: show that you can substitute elements from the one basis into the other one at
          a time.) The size of any transcendence basis is called the{' '}
          <strong><C id="transcendence-degree">transcendence degree</C></strong> (which may be{' '}
          <M>{String.raw`\infty`}</M>), and is denoted{' '}
          <M>{String.raw`\operatorname{tr.\,deg}`}</M>. Any finitely generated field extension
          necessarily has finite transcendence degree. (Remark: A related result was mentioned
          in Algebraic Fact 9.5.16.)
        </p>
      </Env>

      <Theorem num="11.2.1" title="dimension = transcendence degree">
        <p>
          Suppose <M>{String.raw`A`}</M> is a{' '}
          <strong>finitely generated domain over a field</strong> <M>{String.raw`k`}</M>{' '}
          (i.e., a finitely generated{' '}
          <C id="finitely-generated-algebra"><M>{String.raw`k`}</M>-algebra</C> that is an
          integral domain). Then{' '}
          <M>{String.raw`\dim \Spec A = \operatorname{tr.\,deg} K(A)/k`}</M>. Hence if{' '}
          <M>{String.raw`X`}</M> is an irreducible <M>{String.raw`k`}</M>-variety, then{' '}
          <M>{String.raw`\dim X = \operatorname{tr.\,deg} K(X)/k`}</M>.
        </p>
      </Theorem>

      <p>
        We will prove Theorem 11.2.1 shortly (§11.2.7). We first show that it is useful by
        giving some immediate consequences. We seem to have immediately{' '}
        <M>{String.raw`\dim \A^n_k = n`}</M>. However, our proof of Theorem 11.2.1 will go{' '}
        <em>through</em> this fact, so it isn’t really a consequence.
      </p>

      <p>
        A more substantive consequence is the following. If <M>{String.raw`X`}</M> is an
        irreducible <M>{String.raw`k`}</M>-variety, then <M>{String.raw`\dim X`}</M> is the
        transcendence degree of the <C id="function-field">function field</C> (the{' '}
        <C id="stalk">stalk</C> at the generic point) <M>{String.raw`\sO_{X,\eta}`}</M> over{' '}
        <M>{String.raw`k`}</M>. Thus (as the generic point lies in all nonempty open sets) the
        dimension can be computed in any open set of <M>{String.raw`X`}</M>. (Warning: this is
        false without the <C id="finite-type">finite type</C> hypothesis, even in quite
        reasonable circumstances: let <M>{String.raw`X`}</M> be the two-point space{' '}
        <M>{String.raw`\Spec k[x]_{(x)}`}</M>, and let <M>{String.raw`U`}</M> consist of only
        the generic point, see Exercise 3.4.K.)
      </p>

      <Expand kind="widget" title="Dimension as a count of free parameters">
        <p>
          Theorem 11.2.1 replaces an unbounded search over chains of primes with a finite
          bookkeeping problem: choose as many coordinates on <M>{String.raw`X`}</M> as you can
          before relations set in. Notice the case of the cone over the twisted cubic, where
          three equations in four-space still leave two free parameters.
        </p>
        <TranscendenceWidget />
      </Expand>

      <p>Another consequence is a second proof of the Nullstellensatz 3.2.5.</p>

      <Exercise num="11.2.B" title="the Nullstellensatz from dimension theory">
        <p>
          Suppose <M>{String.raw`A = k[x_1, \ldots, x_n]/I`}</M>. Show that the residue field of
          any maximal ideal of <M>{String.raw`A`}</M> is a finite extension of{' '}
          <M>{String.raw`k`}</M>. (Hint: the maximal ideals correspond to dimension 0 points,
          which correspond to transcendence degree 0 finitely generated extensions of{' '}
          <M>{String.raw`k`}</M>, i.e., finite extensions of <M>{String.raw`k`}</M>.)
        </p>
      </Exercise>

      <p>Yet another consequence is geometrically believable.</p>

      <Exercise num="11.2.C">
        <p>
          If <M>{String.raw`\pi\colon X \to Y`}</M> is a{' '}
          <C id="dominant-morphism">dominant</C> morphism of irreducible{' '}
          <M>{String.raw`k`}</M>-varieties, then{' '}
          <M>{String.raw`\dim X \ge \dim Y`}</M>. (This is false more generally: consider the
          inclusion of the generic point into an irreducible curve.)
        </p>
      </Exercise>

      <Exercise num="11.2.D" title="practice with the concept">
        <p>Show that the three equations</p>
        <MD>{String.raw`wz - xy = 0, \qquad wy - x^2 = 0, \qquad xz - y^2 = 0`}</MD>
        <p>
          cut out an integral <em>surface</em> <M>{String.raw`S`}</M> in{' '}
          <M>{String.raw`\A^4_k`}</M>. (You may recognize these equations from Exercises 3.6.F
          and 8.2.A.) You might expect <M>{String.raw`S`}</M> to be a curve, because it is cut
          out by three equations in four-space. One of many ways to proceed: cut{' '}
          <M>{String.raw`S`}</M> into pieces. For example, show that{' '}
          <M>{String.raw`D(w) \cong \Spec k[x,w]_w`}</M>. (You may recognize{' '}
          <M>{String.raw`S`}</M> as the <C id="affine-cone">affine cone</C> over the{' '}
          <C id="twisted-cubic">twisted cubic</C>. The twisted cubic was defined in Exercise
          8.2.A.) It turns out that you need three equations to cut out this surface. The first
          equation cuts out a threefold in <M>{String.raw`\A^4_k`}</M> (by{' '}
          <Ref to="/ch11#n11.3.3">Krull’s Principal Ideal Theorem 11.3.3</Ref>, which we will
          meet soon). The second equation cuts out a surface: our surface, along with another
          surface. The third equation cuts out our surface, and removes the “extraneous
          component”. One last aside: notice once again that the cone over the quadric surface{' '}
          <M>{String.raw`k[w,x,y,z]/(wz - xy)`}</M> makes an appearance.)
        </p>
      </Exercise>

      <p>
        <RunIn>11.2.2.</RunIn>{' '}
        <em>Definition: degree of a rational map of irreducible varieties.</em> If{' '}
        <M>{String.raw`\pi\colon X \dashrightarrow Y`}</M> is a dominant{' '}
        <C id="rational-map">rational map</C> of irreducible (hence integral){' '}
        <M>{String.raw`k`}</M>-varieties of the same dimension, the degree of the field
        extension is called the <strong>degree</strong> of the rational map. This readily
        extends if <M>{String.raw`X`}</M> is reducible: we add up the degrees on each of the
        components of <M>{String.raw`X`}</M>. If <M>{String.raw`\pi`}</M> is a rational map of
        integral affine <M>{String.raw`k`}</M>-varieties of the same dimension that is{' '}
        <em>not</em> dominant we say the degree is 0. We will interpret this degree in terms of
        counting preimages of general points of <M>{String.raw`Y`}</M> in §24.5.10. Note that
        degree is multiplicative under composition: if{' '}
        <M>{String.raw`\rho\colon Y \dashrightarrow Z`}</M> is a rational map of integral{' '}
        <M>{String.raw`k`}</M>-varieties of the same dimension, then{' '}
        <M>{String.raw`\deg(\rho \circ \pi) = \deg(\rho)\deg(\pi)`}</M>, as degrees of field
        extensions are multiplicative in towers.
      </p>

      <p>
        <RunIn>11.2.3. Noether normalization.</RunIn>
      </p>
      <p>
        Our proof of Theorem 11.2.1 will use another important classical notion, Noether
        normalization.
      </p>

      <Lemma num="11.2.4" title="Noether Normalization">
        <p>
          Suppose <M>{String.raw`A`}</M> is an integral domain, finitely generated over a field{' '}
          <M>{String.raw`k`}</M>. If{' '}
          <M>{String.raw`\operatorname{tr.\,deg}_k K(A) = n`}</M>, then there are elements{' '}
          <M>{String.raw`x_1, \ldots, x_n \in A`}</M>, algebraically independent over{' '}
          <M>{String.raw`k`}</M>, such that <M>{String.raw`A`}</M> is a{' '}
          <C id="finite-morphism">finite</C> (hence integral by Corollary 7.2.2) extension of{' '}
          <M>{String.raw`k[x_1, \ldots, x_n]`}</M>.
        </p>
      </Lemma>

      <p>
        The geometric content behind this result is that given any integral finite type affine{' '}
        <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M>, we can find a surjective finite
        morphism <M>{String.raw`X \to \A^n_k`}</M>, where <M>{String.raw`n`}</M> is the
        transcendence degree of the function field of <M>{String.raw`X`}</M> (over{' '}
        <M>{String.raw`k`}</M>). Surjectivity follows from the{' '}
        <C id="lying-over-theorem">Lying Over Theorem</C> 7.2.5, in particular Exercise 11.1.E.
        This interpretation is sometimes called <em>geometric Noether normalization</em>. (See
        Remark 30.3.7 for a projective version of Noether normalization.)
      </p>

      <p>
        <RunIn>11.2.5.</RunIn>{' '}
        <em>Nagata’s proof of the Noether Normalization Lemma 11.2.4.</em> Suppose we can write{' '}
        <M>{String.raw`A = k[y_1, \ldots, y_m]/\fp`}</M>, i.e., that <M>{String.raw`A`}</M> can
        be chosen to have <M>{String.raw`m`}</M> generators. Note that{' '}
        <M>{String.raw`m \ge n`}</M>. We show the result by induction on{' '}
        <M>{String.raw`m`}</M>. The base case <M>{String.raw`m = n`}</M> is immediate.
      </p>

      <p>
        Assume now that <M>{String.raw`m > n`}</M>, and that we have proved the result for
        smaller <M>{String.raw`m`}</M>. We will find <M>{String.raw`m - 1`}</M> elements{' '}
        <M>{String.raw`z_1, \ldots, z_{m-1}`}</M> of <M>{String.raw`A`}</M> such that{' '}
        <M>{String.raw`A`}</M> is finite over{' '}
        <M>{String.raw`k[z_1, \ldots, z_{m-1}]/\fq`}</M> (i.e., the subring of{' '}
        <M>{String.raw`A`}</M> generated by <M>{String.raw`z_1, \ldots, z_{m-1}`}</M>, where the{' '}
        <M>{String.raw`z_i`}</M> satisfy the relations given by the ideal{' '}
        <M>{String.raw`\fq`}</M>). Then by the inductive hypothesis,{' '}
        <M>{String.raw`k[z_1, \ldots, z_{m-1}]/\fq`}</M> is finite over some{' '}
        <M>{String.raw`k[x_1, \ldots, x_n]`}</M>, and <M>{String.raw`A`}</M> is finite over{' '}
        <M>{String.raw`k[z_1, \ldots, z_{m-1}]`}</M>, so by Exercise 7.3.I,{' '}
        <M>{String.raw`A`}</M> is finite over <M>{String.raw`k[x_1, \ldots, x_n]`}</M>.
      </p>

      <MD>{String.raw`\begin{array}{c}
A = k[y_1, \ldots, y_m]/\fp\\[2pt]
\Big\vert\ {\scriptstyle \text{finite}}\\[2pt]
k[z_1, \ldots, z_{m-1}]/\fq\\[2pt]
\Big\vert\ {\scriptstyle \text{finite}}\\[2pt]
k[x_1, \ldots, x_n]
\end{array}`}</MD>

      <p>
        As <M>{String.raw`y_1, \ldots, y_m`}</M> are algebraically dependent in{' '}
        <M>{String.raw`A`}</M>, there is some nonzero algebraic relation{' '}
        <M>{String.raw`f(y_1, \ldots, y_m) = 0`}</M> among them (where{' '}
        <M>{String.raw`f`}</M> is a polynomial in <M>{String.raw`m`}</M> variables over{' '}
        <M>{String.raw`k`}</M>).
      </p>

      <p>
        Let{' '}
        <M>{String.raw`z_1 = y_1 - y_m^{r_1}, z_2 = y_2 - y_m^{r_2}, \ldots, z_{m-1} = y_{m-1} - y_m^{r_{m-1}}`}</M>
        , where <M>{String.raw`r_1, \ldots, r_{m-1}`}</M> are positive integers to be chosen
        shortly. Then
      </p>

      <MD>{String.raw`f(z_1 + y_m^{r_1}, z_2 + y_m^{r_2}, \ldots, z_{m-1} + y_m^{r_{m-1}}, y_m) = 0.`}</MD>

      <p>
        Then upon expanding this out, each monomial in <M>{String.raw`f`}</M> (as a polynomial
        in <M>{String.raw`m`}</M> variables) will yield a single term that is a constant times a
        power of <M>{String.raw`y_m`}</M> (with no <M>{String.raw`z_i`}</M> factors). By
        choosing the <M>{String.raw`r_i`}</M> so that{' '}
        <M>{String.raw`0 \ll r_1 \ll r_2 \ll \cdots \ll r_{m-1}`}</M>, we can ensure that the
        powers of <M>{String.raw`y_m`}</M> appearing are all distinct, and so that in particular
        there is a leading term <M>{String.raw`y_m^N`}</M>, and all other terms (including those
        with factors of <M>{String.raw`z_i`}</M>) are of smaller degree in{' '}
        <M>{String.raw`y_m`}</M>. Thus we have described an integral dependence of{' '}
        <M>{String.raw`y_m`}</M> on <M>{String.raw`z_1, \ldots, z_{m-1}`}</M> as desired.{' '}
        <span className="text-stone-400">□</span>
      </p>

      <p>
        <RunIn>11.2.6.</RunIn> <em>The geometry behind Nagata’s proof.</em> Here is the
        geometric intuition behind Nagata’s argument. Suppose we have an{' '}
        <M>{String.raw`n`}</M>-dimensional variety in <M>{String.raw`\A^m_k`}</M> with{' '}
        <M>{String.raw`n < m`}</M>, for example <M>{String.raw`xy = 1`}</M> in{' '}
        <M>{String.raw`\A^2`}</M>. One approach is to hope the projection to a hyperplane is a
        finite morphism. In the case of <M>{String.raw`xy = 1`}</M>, if we projected to the{' '}
        <M>{String.raw`x`}</M>-axis, it wouldn’t be finite, roughly speaking because the
        asymptote <M>{String.raw`x = 0`}</M> prevents the map from being closed (cf. Exercise
        7.3.L). If we instead projected to a random line, we might hope that we would get rid of
        this problem, and indeed we usually can: this problem arises for only a finite number of
        directions. But we might have a problem if the field were finite: perhaps the finite
        number of directions in which to project each have a problem. (You can show that if{' '}
        <M>{String.raw`k`}</M> is an infinite field, then the substitution in the above proof{' '}
        <M>{String.raw`z_i = y_i - y_m^{r_i}`}</M> can be replaced by the linear substitution{' '}
        <M>{String.raw`z_i = y_i - a_i y_m`}</M> where <M>{String.raw`a_i \in k`}</M>, and that
        for a nonempty <C id="zariski-open">Zariski-open</C> choice of{' '}
        <M>{String.raw`a_i`}</M>, we indeed obtain a finite morphism.) Nagata’s trick in general
        is to “jiggle” the variables in a nonlinear way, and this jiggling kills the
        nonfiniteness of the map.
      </p>

      <Expand kind="widget" title="Tilt the projection until it becomes finite">
        <p>
          This is the whole mechanism in one picture. Project the hyperbola{' '}
          <M>{String.raw`xy = 1`}</M> straight down and one fiber is empty — the map is not
          closed, so not finite. Tilt the direction of projection by any nonzero amount and
          every fiber suddenly has exactly two points. Nagata’s substitution{' '}
          <M>{String.raw`z_i = y_i - y_m^{r_i}`}</M> achieves the same effect by a nonlinear
          change of coordinates, which is why it survives over a finite field where there might
          be no good linear direction available.
        </p>
        <NagataProjectionWidget />
      </Expand>

      <p>
        <RunIn>11.2.7.</RunIn>{' '}
        <em>Proof of Theorem 11.2.1 on dimension and transcendence degree.</em> Suppose{' '}
        <M>{String.raw`X`}</M> is an integral affine <M>{String.raw`k`}</M>-scheme of finite
        type. We show that <M>{String.raw`\dim X`}</M> equals the transcendence degree{' '}
        <M>{String.raw`n`}</M> of its function field, by induction on <M>{String.raw`n`}</M>.
        (The idea is that we reduce from <M>{String.raw`X`}</M> to <M>{String.raw`\A^n`}</M> to
        a hypersurface in <M>{String.raw`\A^n`}</M> to <M>{String.raw`\A^{n-1}`}</M>.) Assume
        the result is known for all transcendence degrees less than <M>{String.raw`n`}</M>.
      </p>

      <p>
        By the Noether Normalization Lemma 11.2.4, there exists a surjective finite morphism{' '}
        <M>{String.raw`X \to \A^n_k`}</M>. By Exercise 11.1.E,{' '}
        <M>{String.raw`\dim X = \dim \A^n_k`}</M>. If <M>{String.raw`n = 0`}</M>, we are done,
        as <M>{String.raw`\dim \A^0_k = 0`}</M>.
      </p>

      <p>
        We now show that <M>{String.raw`\dim \A^n_k = n`}</M> for <M>{String.raw`n > 0`}</M>, by
        induction. Clearly <M>{String.raw`\dim \A^n_k \ge n`}</M>, as we can describe a chain of
        irreducible subsets of length <M>{String.raw`n`}</M>: if{' '}
        <M>{String.raw`x_1, \ldots, x_n`}</M> are coordinates on <M>{String.raw`\A^n`}</M>,
        consider the chain of ideals
      </p>

      <MD>{String.raw`(0) \subset (x_1) \subset \cdots \subset (x_1, \ldots, x_n)`}</MD>

      <p>
        in <M>{String.raw`k[x_1, \ldots, x_n]`}</M>. Suppose we have a chain of prime ideals of
        length at least <M>{String.raw`n + 1`}</M>:
      </p>

      <MD>{String.raw`(0) = \fp_0 \subset \cdots \subset \fp_m.`}</MD>

      <p>
        Choose any nonzero element <M>{String.raw`g`}</M> of <M>{String.raw`\fp_1`}</M>, and let{' '}
        <M>{String.raw`f`}</M> be any irreducible factor of <M>{String.raw`g`}</M> lying in{' '}
        <M>{String.raw`\fp_1`}</M>. Then replace <M>{String.raw`\fp_1`}</M> by{' '}
        <M>{String.raw`(f)`}</M>. (Of course, <M>{String.raw`\fp_1`}</M> may have been{' '}
        <M>{String.raw`(f)`}</M> to begin with.) Then{' '}
        <M>{String.raw`K(k[x_1, \ldots, x_n]/(f(x_1, \ldots, x_n)))`}</M> has transcendence
        degree <M>{String.raw`n - 1`}</M>, so by induction,
      </p>

      <MD>{String.raw`\dim k[x_1, \ldots, x_n]/(f) = n - 1,`}</MD>

      <p>
        so <M>{String.raw`\dim k[x_1, \ldots, x_n] \le n`}</M>, completing the proof.{' '}
        <span className="text-stone-400">□</span>
      </p>

      <Exercise num="11.2.E" title="dimension is additive for products of finite type k-schemes">
        <p>
          If <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are irreducible{' '}
          <M>{String.raw`k`}</M>-varieties, show that{' '}
          <M>{String.raw`\dim X \times_k Y = \dim X + \dim Y`}</M>. (Hint: If we had surjective
          finite morphisms <M>{String.raw`X \to \A^{\dim X}_k`}</M> and{' '}
          <M>{String.raw`Y \to \A^{\dim Y}_k`}</M>, we could construct a surjective finite
          morphism <M>{String.raw`X \times_k Y \to \A^{\dim X + \dim Y}_k`}</M>.)
        </p>
      </Exercise>

      <p>
        <RunIn>
          11.2.8. Codimension is the difference of dimensions for irreducible varieties.
        </RunIn>
      </p>
      <p>
        Noether normalization will help us show that codimension is the difference of dimensions
        for irreducible varieties, i.e., that the inequality (11.1.4.1) is always an equality.
      </p>

      <Theorem num="11.2.9">
        <p>
          Suppose <M>{String.raw`X`}</M> is a pure-dimensional <M>{String.raw`k`}</M> scheme
          locally of finite type (for example, an irreducible{' '}
          <M>{String.raw`k`}</M>-variety), <M>{String.raw`Y`}</M> is an irreducible closed
          subset, and <M>{String.raw`\eta`}</M> is the generic point of{' '}
          <M>{String.raw`Y`}</M>. Then{' '}
          <M>{String.raw`\dim Y + \dim \sO_{X,\eta} = \dim X`}</M>. Hence by Exercise 11.1.I,{' '}
          <M>{String.raw`\dim Y + \codim_X Y = \dim X`}</M> — inequality (11.1.4.1) is always an
          equality.
        </p>
      </Theorem>

      <Expand kind="why" title="What the equality buys you">
        <p>
          Inequality (11.1.4.1) was free; the equality here is not. Once you know{' '}
          <M>{String.raw`\dim Y + \codim_X Y = \dim X`}</M> for varieties, “codimension” and
          “how many equations did I impose” become interchangeable, and the whole of §11.4 —
          where the dimension of a fiber is computed as{' '}
          <M>{String.raw`\dim X - \dim Y`}</M> — becomes available.
        </p>
        <p>
          It really is a hypothesis and not a triviality. The example of §11.3.9 is a Noetherian
          integral domain of dimension 2 with a closed point of codimension 1, so there{' '}
          <M>{String.raw`\dim Y + \codim_X Y = 0 + 1 < 2`}</M>. The widget in §11.3.9 lets you
          watch that happen; the reason it cannot happen for a variety is Noether normalization
          plus the Going-Down Theorem, which is what the next few pages set up.
        </p>
      </Expand>

      <p>
        Proving this will give us an excuse to introduce some useful notions, such as the
        Going-Down Theorem for finite extensions of integrally closed domains (Theorem 11.2.12).
        Before we begin the proof, we give an algebraic translation.
      </p>

      <Exercise num="11.2.F">
        <p>
          A ring <M>{String.raw`A`}</M> is called <strong>catenary</strong> if for every nested
          pair of prime ideals <M>{String.raw`\fp \subset \fq \subset A`}</M>, all maximal
          chains of prime ideals between <M>{String.raw`\fp`}</M> and <M>{String.raw`\fq`}</M>{' '}
          have the same length. (We will not use this term in any serious way later.) Show that
          if <M>{String.raw`A`}</M> is a <C id="localization">localization</C> of a finitely
          generated ring over a field <M>{String.raw`k`}</M>, then <M>{String.raw`A`}</M> is
          catenary.
        </p>
      </Exercise>

      <p>
        <RunIn>11.2.10.</RunIn> <em>Remark.</em> Most rings arising naturally in algebraic
        geometry are catenary. Important examples include: localizations of finitely generated{' '}
        <M>{String.raw`\Z`}</M>-algebras; complete Noetherian local rings;{' '}
        <C id="dedekind-domain">Dedekind domains</C>; and{' '}
        <C id="cohen-macaulay">Cohen-Macaulay</C> rings (see §26.2.13). It is hard to give an
        example of a noncatenary ring; see for example{' '}
        <Cite k="Stacks" at="tag 02JE" /> or <Cite k="He" />.
      </p>

      <p>
        <RunIn>11.2.11.</RunIn> <em>Proof of Theorem 11.2.9.</em>
      </p>

      <Exercise num="11.2.G">
        <p>
          Reduce the proof of Theorem 11.2.9 to the following problem. If{' '}
          <M>{String.raw`X`}</M> is an irreducible affine <M>{String.raw`k`}</M>-variety and{' '}
          <M>{String.raw`Z`}</M> is a closed irreducible subset maximal among those smaller than{' '}
          <M>{String.raw`X`}</M> (the only larger closed irreducible subset is{' '}
          <M>{String.raw`X`}</M>), then <M>{String.raw`\dim Z = \dim X - 1`}</M>.
        </p>
      </Exercise>

      <p>
        Let <M>{String.raw`d = \dim X`}</M> for convenience. By Noether normalization 11.2.4, we
        have a finite morphism <M>{String.raw`\pi\colon X \to \A^d`}</M> corresponding to a
        finite extension of rings. Then <M>{String.raw`\pi(Z)`}</M> is an irreducible closed
        subset of <M>{String.raw`\A^d`}</M> (finite morphisms are closed, Exercise 7.3.M).
      </p>

      <Exercise num="11.2.H">
        <p>
          Show that it suffices to show that <M>{String.raw`\pi(Z)`}</M> is a hypersurface.
          (Hint: the dimension of any hypersurface is <M>{String.raw`d - 1`}</M> by Theorem
          11.2.1 on dimension and transcendence degree. Exercise 11.1.E implies that{' '}
          <M>{String.raw`\dim \pi^{-1}(\pi(Z)) = \dim \pi(Z)`}</M>. But be careful:{' '}
          <M>{String.raw`Z`}</M> is not <M>{String.raw`\pi^{-1}(\pi(Z))`}</M> in general.)
        </p>
      </Exercise>

      <p>
        Now if <M>{String.raw`\pi(Z)`}</M> is not a hypersurface, then it is properly contained
        in an irreducible hypersurface <M>{String.raw`H`}</M>, so by the Going-Down Theorem
        11.2.12 for finite extensions of integrally closed domains (which we shall now prove),
        there is some closed irreducible subset <M>{String.raw`Z'`}</M> of{' '}
        <M>{String.raw`X`}</M> properly containing <M>{String.raw`Z`}</M>, contradicting the
        maximality of <M>{String.raw`Z`}</M>. <span className="text-stone-400">□</span>
      </p>

      <Theorem
        num="11.2.12"
        title="Going-Down Theorem for finite extensions of integrally closed domains"
      >
        <p>
          Suppose <M>{String.raw`\varphi\colon B \into A`}</M> is a finite extension of rings
          (so <M>{String.raw`A`}</M> is a finite <M>{String.raw`B`}</M>-module),{' '}
          <M>{String.raw`B`}</M> is an{' '}
          <C id="integrally-closed-domain">integrally closed domain</C>, and{' '}
          <M>{String.raw`A`}</M> is an integral domain. Then given nested prime ideals{' '}
          <M>{String.raw`\fq \subset \fq'`}</M> of <M>{String.raw`B`}</M>, and a prime{' '}
          <M>{String.raw`\fp'`}</M> of <M>{String.raw`A`}</M> lying over{' '}
          <M>{String.raw`\fq'`}</M> (i.e., <M>{String.raw`\fp' \cap B = \fq'`}</M>), there
          exists a prime <M>{String.raw`\fp`}</M> of <M>{String.raw`A`}</M> contained in{' '}
          <M>{String.raw`\fp'`}</M>, lying over <M>{String.raw`\fq`}</M>.
        </p>
      </Theorem>

      <p>
        As usual, you should sketch a geometric picture of the statement. This theorem is
        usually stated about extending a chain of ideals, in the same way as the Going-Up
        Theorem (Exercise 7.2.F), and you may want to think this through. (Another Going-Down
        Theorem, for <C id="flat-morphism">flat</C> morphisms, will be given in Exercise
        24.5.E.)
      </p>

      <Expand kind="widget" title="Going up, going down">
        <p>
          Going-Up lets you climb a chain of primes upstairs once you have a starting point over
          the smallest prime. Going-Down is the reverse motion, and it is what the proof of
          Theorem 11.2.9 needs: <M>{String.raw`\pi(Z)`}</M> sits inside a hypersurface{' '}
          <M>{String.raw`H`}</M> downstairs, and we must produce something upstairs sitting over{' '}
          <M>{String.raw`H`}</M> and containing <M>{String.raw`Z`}</M>.
        </p>
        <GoingDownWidget />
      </Expand>

      <p>
        This theorem is true more generally with “finite” replaced by “integral”; see{' '}
        <Cite k="E" at="p. 291" /> (“Completion of the proof of 13.9”) for the extension of
        Theorem 11.2.12, or else see <Cite k="AtM" at="Thm. 5.16" /> or{' '}
        <Cite k="Mat1" at="Thm. 5(v)" /> for completely different proofs. See{' '}
        <Cite k="E" at="Fig. 10.4" /> for an example (in the form of a picture) of why the
        “integrally closed” hypothesis on <M>{String.raw`B`}</M> cannot be removed.
      </p>

      <p>
        In the course of the proof, we will need the following fact. It is not hard, and we
        could prove it now, but we leave it until Exercise 11.3.D, because the proof uses a
        trick arising in Exercise 11.3.C.
      </p>

      <Proposition num="11.2.13" title="prime avoidance">
        <p>
          Suppose <M>{String.raw`\fp_1, \ldots, \fp_n`}</M> are prime ideals of a ring{' '}
          <M>{String.raw`A`}</M>, and <M>{String.raw`I`}</M> is another ideal of{' '}
          <M>{String.raw`A`}</M> not contained in any <M>{String.raw`\fp_i`}</M>. Then{' '}
          <M>{String.raw`I`}</M> is not contained in <M>{String.raw`\cup \fp_i`}</M>: there is
          an element <M>{String.raw`f \in I`}</M> not in any of the{' '}
          <M>{String.raw`\fp_i`}</M>.
        </p>
      </Proposition>

      <p>
        (Can you give a geometric interpretation of this result? Can you figure out why it is
        called “prime avoidance”?)
      </p>

      <p>
        <RunIn>11.2.14.</RunIn>{' '}
        <em>
          Proof of Theorem 11.2.12 (Going-Down Theorem for finite extensions of integrally
          closed domains).
        </em>{' '}
        The proof uses <C id="galois-theory">Galois theory</C>. Let <M>{String.raw`L`}</M> be
        the normal closure of <M>{String.raw`K(A)/K(B)`}</M> (the smallest subfield of{' '}
        <M>{String.raw`\overline{K(B)}`}</M> containing <M>{String.raw`K(A)`}</M>, and that is
        mapped to itself by any automorphism over{' '}
        <M>{String.raw`\overline{K(B)}/K(B)`}</M>). Let <M>{String.raw`C`}</M> be the integral
        closure of <M>{String.raw`B`}</M> in <M>{String.raw`L`}</M> (discussed in Exercise
        9.7.I). Because <M>{String.raw`A \into C`}</M> is an integral extension, there is a
        prime <M>{String.raw`Q`}</M> of <M>{String.raw`C`}</M> lying over{' '}
        <M>{String.raw`\fq \subset B`}</M> (by the Lying Over Theorem 7.2.5), and a prime{' '}
        <M>{String.raw`Q'`}</M> of <M>{String.raw`C`}</M> containing <M>{String.raw`Q`}</M>{' '}
        lying over <M>{String.raw`\fq'`}</M> (by the Going-Up Theorem, Exercise 7.2.F).
        Similarly, there is a prime <M>{String.raw`P'`}</M> of <M>{String.raw`C`}</M> lying over{' '}
        <M>{String.raw`\fp' \subset A`}</M> (and thus over{' '}
        <M>{String.raw`\fq' \subset B`}</M>). We would be done if{' '}
        <M>{String.raw`P' = Q'`}</M> (just take <M>{String.raw`\fp = Q \cap A`}</M>), but this
        needn’t be the case. However, Lemma 11.2.15 below shows there is an automorphism{' '}
        <M>{String.raw`\sigma`}</M> of <M>{String.raw`C`}</M> over <M>{String.raw`B`}</M>, that
        sends <M>{String.raw`Q'`}</M> to <M>{String.raw`P'`}</M>, and then the image of{' '}
        <M>{String.raw`\sigma(Q)`}</M> in <M>{String.raw`A`}</M> will do the trick, completing
        the proof. The following diagram, in geometric terms, may help.
      </p>

      <MD>{String.raw`\begin{array}{ccccccc}
\Spec C/P' & & & & & & \\[2pt]
\big\uparrow{\scriptstyle \sigma} & & \searrow & & & & \\[2pt]
\Spec C/Q' & \into & \Spec C/Q & \into & \Spec C & & L\\[2pt]
\big\downarrow & & \big\downarrow & & \big\downarrow & & \big\uparrow\\[2pt]
\Spec A/\fp' & \into & ? & \into & \Spec A & & K(A)\\[2pt]
\big\downarrow & & \big\downarrow & & \big\downarrow & & \big\uparrow\\[2pt]
\Spec B/\fq' & \into & \Spec B/\fq & \into & \Spec B & & K(B)
\end{array}`}</MD>

      <Lemma num="11.2.15">
        <p>
          Suppose <M>{String.raw`B`}</M> is an integrally closed domain,{' '}
          <M>{String.raw`L/K(B)`}</M> is a finite normal field extension, and{' '}
          <M>{String.raw`C`}</M> is the integral closure of <M>{String.raw`B`}</M> in{' '}
          <M>{String.raw`L`}</M>. If <M>{String.raw`\fq'`}</M> is a prime ideal of{' '}
          <M>{String.raw`B`}</M>, then automorphisms of <M>{String.raw`L/K(B)`}</M> act
          transitively on the prime ideals of <M>{String.raw`C`}</M> lying over{' '}
          <M>{String.raw`\fq'`}</M>.
        </p>
      </Lemma>

      <p>
        This result is often first seen in number theory, with <M>{String.raw`B = \Z`}</M> and{' '}
        <M>{String.raw`L`}</M> a Galois extension of <M>{String.raw`\Q`}</M>.
      </p>

      <Proof>
        <p>
          Let <M>{String.raw`P`}</M> and <M>{String.raw`Q_1`}</M> be two prime ideals of{' '}
          <M>{String.raw`C`}</M> lying over <M>{String.raw`\fq'`}</M>, and let{' '}
          <M>{String.raw`Q_2, \ldots, Q_n`}</M> be the prime ideals of <M>{String.raw`C`}</M>{' '}
          conjugate to <M>{String.raw`Q_1`}</M> (the image of <M>{String.raw`Q_1`}</M> under{' '}
          <M>{String.raw`\Aut(L/K(B))`}</M>). If <M>{String.raw`P`}</M> is not one of the{' '}
          <M>{String.raw`Q_i`}</M>, then <M>{String.raw`P`}</M> is not contained in any of the{' '}
          <M>{String.raw`Q_i`}</M>. (Do you see why? Hint: Exercise 11.1.D or 11.1.E.) Hence by
          prime avoidance (Proposition 11.2.13), <M>{String.raw`P`}</M> is not contained in
          their union, so there is some <M>{String.raw`a \in P`}</M> not contained in any{' '}
          <M>{String.raw`Q_i`}</M>. Thus no conjugate of <M>{String.raw`a`}</M> can be contained
          in <M>{String.raw`Q_1`}</M>, so the norm{' '}
          <M>{String.raw`N_{L/K(B)}(a) \in B`}</M> is not contained in{' '}
          <M>{String.raw`Q_1 \cap B = \fq'`}</M>. (Recall: If <M>{String.raw`L/K(B)`}</M> is
          separable, the norm is just the product of the conjugates. But even if{' '}
          <M>{String.raw`L/K(B)`}</M> is not separable, the norm is the product of conjugates to
          the appropriate power, because we can factor <M>{String.raw`L/K(B)`}</M> as a
          separable extension followed by a purely inseparable extension, or because we can take
          an explicit basis for the extension and calculate the norm of{' '}
          <M>{String.raw`a`}</M>.) But since <M>{String.raw`a \in P`}</M>, its norm lies in{' '}
          <M>{String.raw`P`}</M>, but also in <M>{String.raw`B`}</M>, and hence in{' '}
          <M>{String.raw`P \cap B = \fq'`}</M>, yielding a contradiction.
        </p>
      </Proof>

      <p>We end with three exercises which may give you practice and enlightenment.</p>

      <Env kind="exercise" num="11.2.I" title="and definition">
        <p>
          Suppose <M>{String.raw`p`}</M> is a closed point of a locally finite type{' '}
          <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M>. Show that the following three
          integers are the same:
        </p>
        <p>
          (a) the largest dimension of an irreducible component of <M>{String.raw`X`}</M>{' '}
          containing <M>{String.raw`p`}</M>;
          <br />
          (b) <M>{String.raw`\dim \sO_{X,p}`}</M>;
          <br />
          (c) <M>{String.raw`\codim_p X`}</M>.
        </p>
        <p>
          We call this the <strong>dimension of <M>{String.raw`X`}</M> at</strong>{' '}
          <M>{String.raw`p`}</M>. Use (a) to show that this function on <M>{String.raw`X`}</M>{' '}
          is an upper semicontinuous function on the <em>closed points</em> of{' '}
          <M>{String.raw`X`}</M>. (The{' '}
          <strong>Zariski topology on the closed points of a finite type</strong>{' '}
          <M>{String.raw`k`}</M>-<strong>scheme</strong> in the obvious way: closed subsets are
          cut out by equations. A case of this already arose in §7.4.5.)
        </p>
      </Env>

      <Exercise
        num="11.2.J"
        title="the dimension of a locally finite type k-scheme is preserved by any field extension, cf. Exercise 11.1.G(a)"
      >
        <p>
          Suppose <M>{String.raw`X`}</M> is a locally finite type{' '}
          <M>{String.raw`k`}</M>-scheme of pure dimension <M>{String.raw`n`}</M>, and{' '}
          <M>{String.raw`K/k`}</M> is a field extension (not necessarily algebraic). Show that{' '}
          <M>{String.raw`X_K`}</M> has pure dimension <M>{String.raw`n`}</M>. Hint: Reduce to
          the case where <M>{String.raw`X`}</M> is affine, so say{' '}
          <M>{String.raw`X = \Spec A`}</M>. Reduce to the case where <M>{String.raw`A`}</M> is
          an integral domain. Show (using the axiom of choice) that <M>{String.raw`K/k`}</M> can
          be written as an algebraic extension of a purely transcendental extension. Hence by
          Exercise 11.1.G(a), it suffices to deal with the case where{' '}
          <M>{String.raw`K/k`}</M> is purely transcendental, say with transcendence basis{' '}
          <M>{String.raw`\{e_i\}_{i \in I}`}</M> (possibly infinite). Show that{' '}
          <M>{String.raw`A' := A \otimes_k K`}</M> is an integral domain, by interpreting it as
          a certain localization of the domain <M>{String.raw`A[\{e_i\}]`}</M>. If{' '}
          <M>{String.raw`t_1, \ldots, t_d`}</M> is a transcendence basis for{' '}
          <M>{String.raw`K(A)/k`}</M>, show that{' '}
          <M>{String.raw`\{e_i\} \cup \{t_j\}`}</M> is a transcendence basis for{' '}
          <M>{String.raw`K(A')/k`}</M>. Show that <M>{String.raw`\{t_j\}`}</M> is a
          transcendence basis for <M>{String.raw`K(A')/K`}</M>.
        </p>
      </Exercise>

      <p>
        Exercise 11.2.J is conceptually very useful. For example, if <M>{String.raw`X`}</M> is
        described by some equations with <M>{String.raw`\Q`}</M>-coefficients, the dimension of{' '}
        <M>{String.raw`X`}</M> doesn’t depend on whether we consider it as a{' '}
        <M>{String.raw`\Q`}</M>-scheme or as a <M>{String.raw`\C`}</M>-scheme.
      </p>

      <p>
        <RunIn>11.2.16.</RunIn> <em>Remark.</em> Unlike Exercise 11.1.G, Exercise 11.2.J has
        finite type hypotheses on <M>{String.raw`X`}</M>. It is not true that if{' '}
        <M>{String.raw`X`}</M> is an arbitrary <M>{String.raw`k`}</M>-scheme of pure dimension{' '}
        <M>{String.raw`n`}</M>, and <M>{String.raw`K/k`}</M> is an arbitrary extension, then{' '}
        <M>{String.raw`X_k`}</M> necessarily has pure dimension <M>{String.raw`n`}</M>. For
        example, you can show that{' '}
        <M>{String.raw`\dim k(x) \otimes_k k(y) = 1`}</M> using the same ideas as in Exercise
        9.2.K.
      </p>

      <p>
        <RunIn>11.2.17. ⋆ Lines on hypersurfaces, part 1.</RunIn> Notice: although dimension
        theory is not central to the following statement, it is essential to the proof.
      </p>

      <Exercise
        num="11.2.K"
        title="enlightening, strenuous: most surfaces in three-space of degree d > 3 have no lines"
      >
        <p>
          In this exercise, we work over an algebraically closed field{' '}
          <M>{String.raw`\overline{k}`}</M>. For any <M>{String.raw`d > 3`}</M>, show that most
          degree <M>{String.raw`d`}</M> surfaces in <M>{String.raw`\P^3`}</M> contain no lines.
          Here, “most” means “all closed points of a Zariski-open subset of the parameter space
          for degree <M>{String.raw`d`}</M> homogeneous polynomials in 4 variables, up to
          scalars”. As there are <M>{String.raw`\binom{d+3}{3}`}</M> such monomials, the degree{' '}
          <M>{String.raw`d`}</M> hypersurfaces are parametrized by{' '}
          <M>{String.raw`\P^{\binom{d+3}{3}-1}`}</M> (see Remark 4.5.3). Hint: Construct an
          incidence correspondence
        </p>
        <MD>{String.raw`X = \{(\ell, H) : [\ell] \in \G(1,3),\ [H] \in \P^{\binom{d+3}{3}-1},\ \ell \subset H\},`}</MD>
        <p>
          parametrizing lines in <M>{String.raw`\P^3`}</M> contained in a hypersurface: define a
          closed subscheme <M>{String.raw`X`}</M> of{' '}
          <M>{String.raw`\P^{\binom{d+3}{3}-1} \times \G(1,3)`}</M> that makes this notion
          precise. (Recall that <M>{String.raw`\G(1,3)`}</M> is a{' '}
          <C id="grassmannian">Grassmannian</C>.) Show that <M>{String.raw`X`}</M> is a{' '}
          <M>{String.raw`\P^{\binom{d+3}{3}-1-(d+1)}`}</M>-bundle over{' '}
          <M>{String.raw`\G(1,3)`}</M>. (Possible hint for this: how many degree{' '}
          <M>{String.raw`d`}</M> hypersurfaces contain the line{' '}
          <M>{String.raw`x = y = 0`}</M>?) Show that <M>{String.raw`\dim \G(1,3) = 4`}</M> (see
          §6.7: <M>{String.raw`\G(1,3)`}</M> has an open cover by{' '}
          <M>{String.raw`\A^4`}</M>’s). Show that{' '}
          <M>{String.raw`\dim X = \binom{d+3}{3} - 1 - (d+1) + 4`}</M>. Show that the image of
          the projection{' '}
          <M>{String.raw`X \to \P^{\binom{d+3}{3}-1}`}</M> must lie in a proper closed subset.
          The following diagram may help.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
& \dim \binom{d+3}{3} - 1 - (d+1) + 4 & \\[2pt]
& X & \\[2pt]
\swarrow & & \searrow\ {\scriptstyle \P^{\binom{d+3}{3}-1-(d+1)}}\\[2pt]
\P^{\binom{d+3}{3}-1} & & \G(1,3)\qquad \dim 4
\end{array}`}</MD>
        <p>
          (The argument readily generalizes to show that if{' '}
          <M>{String.raw`d > 2n - 3`}</M>, then “most” degree <M>{String.raw`d`}</M>{' '}
          hypersurfaces in <M>{String.raw`\P^n`}</M> have no lines. The case{' '}
          <M>{String.raw`n = 1`}</M> and <M>{String.raw`n = 2`}</M> are trivial but worth
          thinking through.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Run the dimension count yourself">
        <p>
          The whole exercise is a comparison of two numbers. The incidence variety{' '}
          <M>{String.raw`X`}</M> is built to be transparent — it fibers over the Grassmannian
          with linear fibers — so its dimension is immediate. If that dimension is smaller than
          the dimension of the parameter space, the projection has to miss a dense open set.
          Slide <M>{String.raw`d`}</M> past the threshold and watch the verdict flip.
        </p>
        <LinesOnHypersurfacesWidget />
      </Expand>

      <p>
        <RunIn>11.2.18.</RunIn> <em>Side Remark.</em> If you do the previous Exercise, your
        dimension count will suggest the true facts that degree 1 hypersurfaces — i.e.,
        hyperplanes — have 2-dimensional families of lines, and that most degree 2 hypersurfaces
        have 1-dimensional families (rulings) of lines, as shown in Exercise 8.2.M. They will
        also suggest that most degree 3 hypersurfaces contain a finite number of lines, which
        reflects the celebrated fact that regular cubic surfaces over an algebraically closed
        field always contain 27 lines (Theorem 27.1.1), and we will use this “incidence
        correspondence” or “incidence variety” to prove it (§27.4). The statement about quartic
        surfaces generalizes to the Noether-Lefschetz Theorem implying that a very general
        surface of degree <M>{String.raw`d`}</M> at least 4 contains no curves that are not the
        intersection of the surface with a hypersurface, see <Cite k="Lef" at="GH2" />.{' '}
        <strong>“Very general”</strong> means that in the parameter space (in
        this case, the projective space parametrizing surfaces of degree{' '}
        <M>{String.raw`d`}</M>), the statement is true away from a countable union of proper
        Zariski-closed subsets. Like “general”, (which was defined in §9.3.6), “very general” is
        a weaker version of the phrase “almost every”.
      </p>
    </Section>
  )
}
