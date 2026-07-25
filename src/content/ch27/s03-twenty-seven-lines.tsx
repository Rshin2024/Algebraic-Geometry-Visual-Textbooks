import { M, MD, EqTag, Section, Theorem, Exercise, C, Expand, Fig, RunIn, Cite, Ref, Diagram } from '@/ui'
import {
  IncidenceDimensionWidget, NearbyLineWidget, SylvesterWidget, FiniteFlatWidget,
  ConfigurationWidget,
} from './widgets'

export default function S273() {
  return (
    <Section num="27.3" title="Every smooth cubic surface (over k̄) has 27 lines">
      <p>
        We are now ready to prove Theorem 27.1.1. Until Exercise 27.3.K, to avoid distraction, we
        assume <M>{String.raw`\operatorname{char} \overline{k} = 0`}</M>. (However, the following
        argument carries through without change if{' '}
        <M>{String.raw`\operatorname{char} \overline{k} \neq 3`}</M>. The one required check — and
        the reason for the restriction on the characteristic — is that Exercise 27.2.C works with{' '}
        <M>{String.raw`\C`}</M> replaced by any such <M>{String.raw`\overline{k}`}</M>.)
      </p>

      <Exercise num="27.3.A">
        <p>(Hint for both: recall the solution to Exercise 11.2.K.)</p>
        <p>
          (a) Define the incidence correspondence{' '}
          <M>{String.raw`Z \subset \P^{19} \times \mathbb{G}(1,3)`}</M> corresponding to the data of
          a line <M>{String.raw`\ell`}</M> in <M>{String.raw`\P^3`}</M> contained in a cubic surface{' '}
          <M>{String.raw`X`}</M>. (As in Exercise 27.2.D, this is part of the problem.) Let{' '}
          <M>{String.raw`\pi`}</M> be the projection <M>{String.raw`Z \to \P^{19}`}</M>.
        </p>
        <Diagram
          nodes={[
            { id: 'Z', at: [1, 0], label: 'Z' },
            { id: 'P19', at: [0, 1], label: 'ℙ¹⁹' },
            { id: 'G', at: [2, 1], label: '𝔾(1, 3)' },
          ]}
          arrows={[
            { from: 'Z', to: 'P19', label: 'π' },
            { from: 'Z', to: 'G', label: 'ℙ¹⁵-bundle' },
          ]}
          cell={[150, 80]}
        />
        <p>
          (b) Show that <M>{String.raw`Z`}</M> is an irreducible smooth variety of dimension 19, by
          describing it as a <M>{String.raw`\P^{15}`}</M>-bundle over the{' '}
          <C id="grassmannian">Grassmannian</C> <M>{String.raw`\mathbb{G}(1,3)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Z is one dimension bigger than Y — and that is the whole difference">
        <p>
          Run the same bookkeeping as for <M>{String.raw`Y`}</M>, but over the Grassmannian instead
          of over <M>{String.raw`\P^3`}</M>. The fibre is again a{' '}
          <M>{String.raw`\P^{15}`}</M>, but the base is now four dimensional rather than three, so{' '}
          <M>{String.raw`\dim Z = 19 = \dim \P^{19}`}</M>. That single extra dimension is why{' '}
          <M>{String.raw`\mu`}</M> drops onto a divisor while <M>{String.raw`\pi`}</M> stays
          surjective with finite fibres.
        </p>
        <IncidenceDimensionWidget />
      </Expand>

      <Exercise num="27.3.B">
        <p>
          Use the fact that there exists a cubic surface with a finite number of lines
          (Exercise 27.2.C), and the behavior of dimensions of{' '}
          <C id="fiber-of-a-morphism">fibers of morphisms</C> (Exercise 11.4.A or Theorem 11.4.1) to
          show the following.
        </p>
        <ul className="ml-6 list-disc space-y-1">
          <li>
            (a) Every cubic surface contains a line, i.e., <M>{String.raw`\pi`}</M> is surjective.
            (Hint: show that <M>{String.raw`\pi`}</M> is{' '}
            <C id="projective-morphism">projective</C>.)
          </li>
          <li>
            (b) &ldquo;Most cubic surfaces have a finite number of lines&rdquo;: there is a dense
            open subset <M>{String.raw`U \subset \P^{19}`}</M> such that the cubic surfaces
            parametrized by closed points of <M>{String.raw`U`}</M> have a positive finite number of
            lines. (Hint: <C id="upper-semicontinuous">upper semicontinuity</C> of fiber dimension,
            Theorem 11.4.2.)
          </li>
        </ul>
      </Exercise>

      <p>
        The following fact is the key result in the proof of Theorem 27.1.1, and one of the main
        miracles of the 27 lines, that ensures that the lines stay distinct on a smooth surface. It
        states, informally, that two lines can&rsquo;t come together without damaging the surface.
        This is really a result in deformation theory: we are explicitly showing that a line in a
        smooth cubic surface has no first-order deformations.
      </p>

      <Theorem num="27.3.1">
        <p>
          <em>
            If <M>{String.raw`\ell`}</M> is a line in a{' '}
            <C id="regular-scheme">regular</C> cubic surface <M>{String.raw`X`}</M>, then{' '}
            <M>{String.raw`\{\ell \subset X\}`}</M> is a{' '}
            <C id="reduced-scheme">reduced</C> isolated point of the fiber of{' '}
            <M>{String.raw`\pi : Z \to \P^{19}`}</M>.
          </em>
        </p>
      </Theorem>

      <p>Before proving Theorem 27.3.1, we use it to prove Theorem 27.1.1.</p>

      <div className="my-4 border-l border-stone-200 pl-4">
        <p>
          <strong className="text-stone-900">27.3.2.</strong>{' '}
          <em className="text-stone-700">Proof of Theorem 27.1.1.</em> Now{' '}
          <M>{String.raw`\pi`}</M> is a projective morphism, and over{' '}
          <M>{String.raw`\P^{19} \setminus \Delta`}</M>, <M>{String.raw`\pi`}</M> has{' '}
          <C id="relative-dimension">relative dimension</C> 0, and hence has finite fibers. Hence by
          Theorem 18.1.8, <M>{String.raw`\pi`}</M> is finite over{' '}
          <M>{String.raw`\P^{19} \setminus \Delta`}</M>.
        </p>
        <p>
          Furthermore, as <M>{String.raw`Z`}</M> is regular (hence{' '}
          <C id="cohen-macaulay">Cohen-Macaulay</C>, §26.2.5) and <M>{String.raw`\P^{19}`}</M> is
          regular, the Miracle Flatness Theorem 26.2.11 implies that <M>{String.raw`\pi`}</M> is
          flat over <M>{String.raw`\P^{19} \setminus \Delta`}</M>.
        </p>
        <p>
          Thus, over <M>{String.raw`\P^{19} \setminus \Delta`}</M>, <M>{String.raw`\pi`}</M> is a
          finite flat morphism, and so the fibers of <M>{String.raw`\pi`}</M> (again, away from{' '}
          <M>{String.raw`\Delta`}</M>) always have the same number of points, &ldquo;counted
          correctly&rdquo; (Remark 24.4.8). But by Theorem 27.3.1, above each closed point of{' '}
          <M>{String.raw`\P^{19} \setminus \Delta`}</M>, each point of the fiber of{' '}
          <M>{String.raw`\pi`}</M> counts with multiplicity one (here using{' '}
          <M>{String.raw`k = \overline{k}`}</M>). Finally, by Exercise 27.2.C, the Fermat cubic
          surface gives an example of one regular cubic surface with precisely 27 lines, so (as{' '}
          <M>{String.raw`\P^{19} \setminus \Delta`}</M> is{' '}
          <C id="connected">connected</C>) we are done.
        </p>
        <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <p>
        We have actually shown that away from <M>{String.raw`\Delta`}</M>,{' '}
        <M>{String.raw`Z \to \P^{19}`}</M> is a finite{' '}
        <C id="etale-morphism">étale</C> morphism of degree 27.
      </p>

      <Expand kind="widget" title="Slide across P¹⁹ and count the lines">
        <p>
          &ldquo;Finite and flat&rdquo; is the whole engine of the proof: it says the fibres of{' '}
          <M>{String.raw`\pi`}</M> are a locally free sheaf of some fixed rank, so the number of
          points counted with multiplicity is locally constant, and{' '}
          <M>{String.raw`\P^{19}\setminus\Delta`}</M> is connected. Theorem 27.3.1 is what converts
          &ldquo;counted with multiplicity&rdquo; into an honest count. Move the base point around
          and see what is allowed to happen, and where.
        </p>
        <FiniteFlatWidget />
      </Expand>

      <p>
        <RunIn>27.3.3. ⋆</RunIn>
        <em className="text-stone-700">Proof of Theorem 27.3.1.</em> Choose projective coordinates
        so that the line <M>{String.raw`\ell`}</M> is given, in a distinguished affine subset (with
        coordinates named <M>{String.raw`x, y, z`}</M>), by the <M>{String.raw`z`}</M>-axis. (We use
        affine coordinates to help visualize what we are doing, although this argument is better
        done in projective coordinates. On a second reading, you should translate this to a fully
        projective argument.)
      </p>

      <Exercise num="27.3.C">
        Consider the lines of the form{' '}
        <M>{String.raw`(x,y,z) = (a,b,0) + t(a',b',1)`}</M> (where{' '}
        <M>{String.raw`(a,b,a',b') \in \A^4`}</M> is fixed, and <M>{String.raw`t`}</M> varies in{' '}
        <M>{String.raw`\A^1`}</M>). Show that <M>{String.raw`a, b, a', b'`}</M> can be interpreted
        as the &ldquo;usual&rdquo; coordinates on one of the standard open subsets of the
        Grassmannian (see §6.7), with <M>{String.raw`[\ell]`}</M> as the origin.
      </Exercise>

      <p>
        Having set up local coordinates on the moduli space, we can get down to business. Suppose{' '}
        <M>{String.raw`f(x,y,z)`}</M> is the (affine version) of the equation for the cubic surface{' '}
        <M>{String.raw`X`}</M>. Because <M>{String.raw`X`}</M> contains the{' '}
        <M>{String.raw`z`}</M>-axis <M>{String.raw`\ell`}</M>,{' '}
        <M>{String.raw`f(x,y,z) \in (x,y)`}</M>. More generally, the line
      </p>

      <EqTag tag="27.3.3.1">{String.raw`(x,y,z) = (a,b,0) + t(a',b',1)`}</EqTag>

      <p>
        lies in <M>{String.raw`X`}</M> precisely when{' '}
        <M>{String.raw`f(a + ta', b + tb', t)`}</M> is 0 as a cubic polynomial in{' '}
        <M>{String.raw`t`}</M>. This is equivalent to four equations in{' '}
        <M>{String.raw`a`}</M>, <M>{String.raw`a'`}</M>, <M>{String.raw`b`}</M>, and{' '}
        <M>{String.raw`b'`}</M>, corresponding to the coefficients of{' '}
        <M>{String.raw`t^3`}</M>, <M>{String.raw`t^2`}</M>, <M>{String.raw`t`}</M>, and 1. This is
        better than just a set-theoretic statement:
      </p>

      <Fig id="27.2" />

      <Expand kind="widget" title="Move the nearby line and watch (a, b, a′, b′)">
        <p>
          The picture <em>is</em> the chart. A line close to <M>{String.raw`\ell`}</M> hits the
          plane <M>{String.raw`z = 0`}</M> once and the plane <M>{String.raw`z = 1`}</M> once, and
          those two punctures are four numbers. Sliding all four to zero slides the nearby line back
          onto <M>{String.raw`\ell`}</M>, which is why <M>{String.raw`[\ell]`}</M> sits at the
          origin. In the proof, the question &ldquo;is <M>{String.raw`[\ell]`}</M> an isolated
          reduced point of the fibre?&rdquo; becomes &ldquo;can these four numbers be made
          infinitesimally nonzero without leaving the fibre?&rdquo;
        </p>
        <NearbyLineWidget />
      </Expand>

      <Exercise num="27.3.D">
        Verify that these four equations are local equations for the scheme-theoretic fiber{' '}
        <M>{String.raw`\pi^{-1}([X])`}</M>.
      </Exercise>

      <p>
        Now we come to the crux of the argument, where we use the regularity of{' '}
        <M>{String.raw`X`}</M> (along <M>{String.raw`\ell`}</M>). We have a specific question in
        algebra. We have a cubic surface <M>{String.raw`X`}</M> given by{' '}
        <M>{String.raw`f = 0`}</M>, containing <M>{String.raw`\ell`}</M>, and we know that{' '}
        <M>{String.raw`X`}</M> is regular (including &ldquo;at{' '}
        <M>{String.raw`\infty`}</M>&rdquo;, i.e., in <M>{String.raw`\P^3`}</M>). To show that{' '}
        <M>{String.raw`[\ell] = V(a,a',b,b')`}</M> is a reduced isolated point in the fiber, we work
        in the ring <M>{String.raw`\overline{k}[a,a',b,b']/(a,a',b,b')^2`}</M>, i.e., we impose the
        equations
      </p>

      <EqTag tag="27.3.3.2">{String.raw`a^2 = aa' = \cdots = (b')^2 = 0,`}</EqTag>

      <p>
        and try to show that <M>{String.raw`a = a' = b = b' = 0`}</M>. (It is essential that you
        understand why we are setting <M>{String.raw`(a,a',b,b')^2 = 0`}</M>. You can also interpret
        this argument in terms of the derivatives of the functions involved — which after all can be
        interpreted as forgetting higher-order information and remembering only linear terms in the
        relevant variables, cf. Exercise 12.1.G. See <Cite k="Mu6" at="§8D" /> for a description of
        this calculation in terms of derivatives.)
      </p>

      <p>
        Suppose{' '}
        <M>{String.raw`f(x,y,z) = c_{x^3}x^3 + c_{x^2y}x^2y + \cdots + c_1 1 = 0`}</M>, where{' '}
        <M>{String.raw`c_{x^3}, c_{x^2y}, \cdots \in \overline{k}`}</M>. Because{' '}
        <M>{String.raw`\ell \subset X`}</M>, i.e., <M>{String.raw`f \in (x,y)`}</M>, we have{' '}
        <M>{String.raw`c_1 = c_z = c_{z^2} = c_{z^3} = 0`}</M>. We now substitute (27.3.3.1) into{' '}
        <M>{String.raw`f`}</M>, and then apply (27.3.3.2). Only the coefficients of{' '}
        <M>{String.raw`f`}</M> of monomials involving precisely one <M>{String.raw`x`}</M> or{' '}
        <M>{String.raw`y`}</M> survive:
      </p>

      <MD>{String.raw`\begin{aligned}
        &\ c_x(a + a't) + c_{xz}(a + a't)t + c_{xz^2}(a + a't)t^2 \\
        &+ c_y(b + b't) + c_{yz}(b + b't)t + c_{yz^2}(b + b't)t^2 \\
        =\ & (a + a't)(c_x + c_{xz}t + c_{xz^2}t^2) + (b + b't)(c_y + c_{yz}t + c_{yz^2}t^2)
      \end{aligned}`}</MD>

      <p>
        is required to be 0 as a polynomial in <M>{String.raw`t`}</M>. (Recall that{' '}
        <M>{String.raw`c_x, ..., c_{yz^2}`}</M> are fixed elements of{' '}
        <M>{String.raw`\overline{k}`}</M>.) Let{' '}
        <M>{String.raw`C_x(t) = c_x + c_{xz}t + c_{xz^2}t^2`}</M> and{' '}
        <M>{String.raw`C_y(t) = c_y + c_{yz}t + c_{yz^2}t^2`}</M> for convenience.
      </p>

      <p>
        Now <M>{String.raw`X`}</M> is regular at <M>{String.raw`(0,0,0)`}</M> precisely when{' '}
        <M>{String.raw`c_x`}</M> and <M>{String.raw`c_y`}</M> are not both 0 (as{' '}
        <M>{String.raw`c_z = 0`}</M>). More generally, <M>{String.raw`X`}</M> is regular at{' '}
        <M>{String.raw`(0,0,t_0)`}</M> precisely if{' '}
        <M>{String.raw`c_x + c_{xz}t_0 + c_{xz^2}t_0^2 = C_x(t_0)`}</M> and{' '}
        <M>{String.raw`c_y + c_{yz}t_0 + c_{yz^2}t_0^2 = C_y(t_0)`}</M> are not both zero. You
        should be able to quickly check that <M>{String.raw`X`}</M> is regular at the point of{' '}
        <M>{String.raw`\ell`}</M> &ldquo;at <M>{String.raw`\infty`}</M>&rdquo; precisely if{' '}
        <M>{String.raw`c_{xz^2}`}</M> and <M>{String.raw`c_{yz^2}`}</M> are not both zero. We
        summarize this as follows: <M>{String.raw`X`}</M> is regular at every point of{' '}
        <M>{String.raw`\ell`}</M> precisely if the two quadratics <M>{String.raw`C_x(t)`}</M> and{' '}
        <M>{String.raw`C_y(t)`}</M> have no common roots, including &ldquo;at{' '}
        <M>{String.raw`\infty`}</M>&rdquo;.
      </p>

      <p>
        We now use this to force <M>{String.raw`a = a' = b = b' = 0`}</M> using{' '}
        <M>{String.raw`(a + a't)C_x(t) + (b + b't)C_y(t) \equiv 0`}</M>.
      </p>

      <p>
        We deal first with the special case where <M>{String.raw`C_x`}</M> and{' '}
        <M>{String.raw`C_y`}</M> have two distinct roots, both finite (i.e.,{' '}
        <M>{String.raw`c_{xz^2}`}</M> and <M>{String.raw`c_{yz^2}`}</M> are nonzero). If{' '}
        <M>{String.raw`t_0`}</M> and <M>{String.raw`t_1`}</M> are the roots of{' '}
        <M>{String.raw`C_x(t)`}</M>, then substituting <M>{String.raw`t_0`}</M> and{' '}
        <M>{String.raw`t_1`}</M> into{' '}
        <M>{String.raw`(a + a't)C_x(t) + (b + b't)C_y(t)`}</M>, we obtain{' '}
        <M>{String.raw`b + b't_0 = 0`}</M>, and <M>{String.raw`b + b't_1 = 0`}</M>, from which{' '}
        <M>{String.raw`b = b' = 0`}</M>. Similarly, <M>{String.raw`a = a' = 0`}</M>.
      </p>

      <Expand kind="widget" title="The 4 × 4 matrix that is Theorem 27.3.1">
        <p>
          Write the condition{' '}
          <M>{String.raw`(a + a't)C_x(t) + (b + b't)C_y(t) \equiv 0`}</M> out coefficient by
          coefficient and it is a linear map{' '}
          <M>{String.raw`\overline{k}^4 \to \overline{k}^4`}</M> — the Sylvester matrix of{' '}
          <M>{String.raw`C_x`}</M> and <M>{String.raw`C_y`}</M>. Its kernel is the space of
          first-order deformations of <M>{String.raw`\ell`}</M> inside <M>{String.raw`X`}</M>, and
          its determinant is the resultant, which vanishes exactly when the two quadratics share a
          root — exactly when <M>{String.raw`X`}</M> is singular somewhere along{' '}
          <M>{String.raw`\ell`}</M>. Regularity and rigidity are the same determinant.
        </p>
        <SylvesterWidget />
      </Expand>

      <Exercise num="27.3.E">
        Deal with the remaining cases to conclude the proof of Theorem 27.3.1. (It is possible to do
        this quite cleverly. For example, you may be able to re-choose coordinates to ensure that{' '}
        <M>{String.raw`C_x`}</M> and <M>{String.raw`C_y`}</M> have finite roots.)
      </Exercise>

      <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>

      <p><RunIn>27.3.4. The configuration of lines.</RunIn></p>

      <p>
        By the &ldquo;configuration of lines&rdquo; on a cubic surface, we mean the data of which
        pairs of the 27 lines intersect. We can readily work this out in the special case of the
        Fermat cubic surface (Exercise 27.2.C). (It can be more enlightening to use the description
        of <M>{String.raw`X`}</M> as a blow-up of <M>{String.raw`\P^2`}</M>, see
        Exercise 27.4.E.) We now show that the configuration is the &ldquo;same&rdquo; (interpreted
        appropriately) for all smooth cubic surfaces.
      </p>

      <Exercise num="27.3.F">
        Construct a degree 27! finite étale map{' '}
        <M>{String.raw`W \to \P^{19} \setminus \Delta`}</M>, that parametrizes a cubic surface along
        with an <em>ordered list</em> of 27 distinct lines. Hint: let <M>{String.raw`W'`}</M> be the
        27th <C id="fibered-product">fibered power</C> of <M>{String.raw`Z`}</M> over{' '}
        <M>{String.raw`\P^{19} \setminus \Delta`}</M>, interpreted as parametrizing a cubic surface
        with an ordered list of 27 lines, not necessarily distinct. Let <M>{String.raw`W`}</M> be
        the subset corresponding to where the lines are distinct, and show that{' '}
        <M>{String.raw`W`}</M> is open and closed in <M>{String.raw`W'`}</M>, and thus a union of{' '}
        <C id="connected-component">connected components</C> of <M>{String.raw`W'`}</M>.
      </Exercise>

      <p>
        We now make sense of the statement that the configuration of lines on the Fermat cubic
        surface (call it <M>{String.raw`X_0`}</M>) is the &ldquo;same&rdquo; as the configuration on
        some other smooth cubic surface (call it <M>{String.raw`X_1`}</M>). Lift the point{' '}
        <M>{String.raw`[X_0]`}</M> to a point <M>{String.raw`w_0 \in W`}</M>. Let{' '}
        <M>{String.raw`W''`}</M> be the connected component of <M>{String.raw`W`}</M> containing{' '}
        <M>{String.raw`w_0`}</M>.
      </p>

      <Exercise num="27.3.G">
        Show that the morphism <M>{String.raw`W'' \to \P^{19} \setminus \Delta`}</M> is finite and
        étale (and surjective).
      </Exercise>

      <p>
        Choose a point <M>{String.raw`w_1 \in W''`}</M> mapping to <M>{String.raw`[X_1]`}</M>.
        Because <M>{String.raw`W`}</M> parametrizes a &ldquo;labeling&rdquo; or ordering of the 27
        lines on a surface, we now have chosen an identification of the lines on{' '}
        <M>{String.raw`X_0`}</M> with those of <M>{String.raw`X_1`}</M>. Let the lines be{' '}
        <M>{String.raw`\ell_1, ..., \ell_{27}`}</M> on <M>{String.raw`X_0`}</M>, and let the
        corresponding lines on <M>{String.raw`X_1`}</M> be{' '}
        <M>{String.raw`m_1, ..., m_{27}`}</M>.
      </p>

      <Exercise num="27.3.H" title="using starred Exercise 24.7.D">
        Show that{' '}
        <C id="intersection-number">
          <M>{String.raw`\ell_i \cdot \ell_j = m_i \cdot m_j`}</M>
        </C>{' '}
        for all <M>{String.raw`i`}</M> and <M>{String.raw`j`}</M>.
      </Exercise>

      <Exercise num="27.3.I">
        Show that for each smooth cubic surface{' '}
        <M>{String.raw`X \subset \P^3_{\overline{k}}`}</M>, each line on <M>{String.raw`X`}</M>
        {' '}meets exactly 10 other lines{' '}
        <M>{String.raw`\ell_1, \ell'_1, ..., \ell_5, \ell'_5`}</M> on <M>{String.raw`X`}</M>, where{' '}
        <M>{String.raw`\ell_i`}</M> and <M>{String.raw`\ell'_i`}</M> meet for each{' '}
        <M>{String.raw`i`}</M>, and no other pair of the lines meet.
      </Exercise>

      <Exercise num="27.3.J">
        Show that every smooth cubic surface contains two disjoint lines{' '}
        <M>{String.raw`\ell`}</M> and <M>{String.raw`\ell'`}</M>, such that there are precisely five
        other lines <M>{String.raw`\ell_1, ..., \ell_5`}</M> meeting both{' '}
        <M>{String.raw`\ell`}</M> and <M>{String.raw`\ell'`}</M>. (In fact, for any two disjoint
        lines <M>{String.raw`\ell`}</M> and <M>{String.raw`\ell'`}</M> in a smooth cubic surface,
        there are precise five other lines meeting them; but this is strictly harder than what the
        problem asks.)
      </Exercise>

      <Expand kind="widget" title="Check 27.3.I and 27.3.J by hand on the graph">
        <p>
          These two exercises are statements about one finite graph on 27 vertices, and the graph is
          completely determined by the naming scheme of Exercise 27.4.E. Pick a line and count its
          ten neighbours; check that they split into five meeting pairs. Then switch to two disjoint
          lines and count the common transversals — always five, exactly the five that get
          contracted in <Ref to="/ch27#s27.4">§27.4</Ref>.
        </p>
        <ConfigurationWidget />
      </Expand>

      <p>
        <RunIn>27.3.5.</RunIn>
        <em className="text-stone-700">
          Remark: The Weyl group <M>{String.raw`W(E_6)`}</M>.
        </em>{' '}
        The symmetry group of the configuration of lines — i.e., the subgroup of the permutations of
        the 27 lines preserving the intersection data — magically turns out to be the Weyl group of{' '}
        <M>{String.raw`E_6`}</M>, a group of order 51840. (You know enough to at least verify that
        the size of the group is 51840, using the Fermat surface of Exercise 27.2.C, but this takes
        some work.) It is no coincidence that the degree of <M>{String.raw`W''`}</M> over{' '}
        <M>{String.raw`\P^{19} \setminus \Delta`}</M> is 51840, and the{' '}
        <C id="galois-group">Galois group</C> of the{' '}
        <C id="galois-extension">Galois closure</C> of{' '}
        <C id="function-field"><M>{String.raw`K(Z)/K(\P^{19} \setminus \Delta)`}</M></C> is
        isomorphic to <M>{String.raw`W(E_6)`}</M> (see <Cite k="H1" at="III.3" />).
      </p>

      <Exercise num="27.3.K" star={2}>
        Prove Theorem 27.3.1 in arbitrary characteristic. Begin by figuring out the right statement
        of Exercise 27.3.A over <M>{String.raw`\Z`}</M>, and proving it. Then follow the argument
        given in this section, making changes when necessary.
      </Exercise>

      <p>
        <RunIn>27.3.6. ⋆ Fano varieties of lines, and Hilbert schemes.</RunIn>
        In Exercises 27.3.A and 27.3.K, you constructed a moduli space of lines contained in a{' '}
        <M>{String.raw`X`}</M>, as a scheme. Your argument can be generalized to any{' '}
        <M>{String.raw`X \subset \P^N`}</M>. This construction is called the{' '}
        <em>Fano variety of lines</em> of <M>{String.raw`X`}</M> (not to be confused with the notion
        of a <em><C id="fano-variety">Fano variety</C></em>, §21.5.5), and is an example of a{' '}
        <C id="hilbert-scheme">Hilbert scheme</C>.
      </p>
    </Section>
  )
}
