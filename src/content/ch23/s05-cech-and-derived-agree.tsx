import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Remark, RunIn, Stars, Cite, Ref,
} from '@/ui'
import { TwoOrientationsWidget, InclusionExclusionWidget } from './widgets'

export default function S23_5() {
  return (
    <Section num="23.5" title="Čech cohomology and derived functor cohomology agree">
      <p>
        We next prove that Čech cohomology and derived functor cohomology agree, where the former is
        defined.
      </p>

      <Theorem num="23.5.1">
        <p>
          Suppose <M>{String.raw`X`}</M> is a quasicompact separated scheme, and{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf. Then the Čech cohomology of{' '}
          <M>{String.raw`\sF`}</M> agrees with the derived functor cohomology of{' '}
          <M>{String.raw`\sF`}</M>.
        </p>
      </Theorem>

      <p>
        This statement is not as precise as it should be. We would want to know that this isomorphism
        is functorial in <M>{String.raw`\sF`}</M>, and that it respects long exact sequences (so the
        connecting homomorphism defined for Čech cohomology agrees with that for derived functor
        cohomology). There is also an important extension to higher pushforwards. We leave these
        issues for the end of this section, §23.5.5
      </p>

      <p>
        In case you are curious: so long as it is defined appropriately, Čech cohomology agrees with
        derived functor cohomology in a wide variety of circumstances outside of scheme theory (if
        the underlying topological space is <C id="paracompact">paracompact</C>), but not always (see{' '}
        <Cite k="Gr1" at="§3.8" /> for a counterexample). Remark 23.5.6 is also related.
      </p>

      <p>
        The central idea in the proof (albeit with a twist) is a spectral sequence argument in the
        same style as those of <Ref to="/ch23#s23.3">§23.3</Ref>, and uses two
        &ldquo;cohomology-vanishing&rdquo; ingredients, one for each orientation of the spectral
        sequence.
      </p>

      <p>
        <strong>(A)</strong> If <M>{String.raw`(X, \sO_X)`}</M> is a ringed space,{' '}
        <M>{String.raw`\mathscr{Q}`}</M> is an injective <M>{String.raw`\sO_X`}</M>-module, and{' '}
        <M>{String.raw`X = \cup_i U_i`}</M> is a finite <C id="open-cover">open cover</C>, then{' '}
        <M>{String.raw`\mathscr{Q}`}</M> has no <M>{String.raw`i`}</M>th Čech cohomology with respect
        to this cover for <M>{String.raw`i > 0`}</M>.
      </p>

      <p>
        <strong>(B)</strong> If <M>{String.raw`X`}</M> is an{' '}
        <C id="affine-scheme">affine scheme</C>, and <M>{String.raw`\sF`}</M> is a quasicoherent
        sheaf on <M>{String.raw`X`}</M>, then <M>{String.raw`(R^i\Gamma)(\sF) = 0`}</M> for{' '}
        <M>{String.raw`i > 0`}</M>.
      </p>

      <p>
        Translation: <strong>(A)</strong> says that building blocks of derived functor cohomology
        have no Čech cohomology, and <strong>(B)</strong> says that building blocks of Čech
        cohomology have no derived functor cohomology.
      </p>

      <Exercise num="23.5.A" title="preliminary">
        <p>
          Suppose <M>{String.raw`(X, \sO_X)`}</M> is a ringed space,{' '}
          <M>{String.raw`\mathscr{Q}`}</M> is an injective <M>{String.raw`\sO`}</M>-module, and{' '}
          <M>{String.raw`i\colon U \into X`}</M> is an open subset. Show that{' '}
          <M>{String.raw`\mathscr{Q}|_U`}</M> is injective on <M>{String.raw`U`}</M>. Hint: use the
          fact that <M>{String.raw`i^{-1}`}</M> has an <em>exact</em> left{' '}
          <C id="adjoint-functor">adjoint</C> <M>{String.raw`i_!`}</M> (extension by zero), see{' '}
          <Ref to="/ch02#n2.7.G">Exercise 2.7.G</Ref>, and the following diagrams.
        </p>
        <MD>{String.raw`\begin{array}{ccccc}
0 & \longrightarrow & \mathscr{A} & \longrightarrow & \mathscr{B} \\
 & & \big\downarrow & \overset{?}{\swarrow} & \\
 & & \mathscr{Q}|_U & &
\end{array}
\qquad\qquad
\begin{array}{ccccc}
0 & \longrightarrow & i_!\mathscr{A} & \longrightarrow & i_!\mathscr{B} \\
 & & \big\downarrow & \overset{?}{\swarrow} & \\
 & & \mathscr{Q} & &
\end{array}`}</MD>
      </Exercise>

      <p>
        In the course of Exercise 23.5.A, you will have proved the following fact, which we shall use
        again in Exercise 30.3.C. (You can also use it to solve Exercise 23.4.A.)
      </p>

      <Exercise num="23.5.B" title="right adjoints to exact functors preserve injectives">
        <p>
          Show that if <M>{String.raw`(F, G)`}</M> is an adjoint pair of additive functors between
          abelian categories, and <M>{String.raw`F`}</M> is exact, then <M>{String.raw`G`}</M> sends
          injective elements to injective elements.
        </p>
      </Exercise>

      <p>
        <RunIn>
          23.5.2. <em>Proof of Theorem 23.5.1, assuming (A) and (B).</em>
        </RunIn>{' '}
        As with the facts proved in <Ref to="/ch23#s23.3">§23.3</Ref>, we take the only approach that
        is reasonable: we choose an injective resolution{' '}
        <M>{String.raw`0 \to \sF \to \mathscr{Q}_\bullet`}</M> of <M>{String.raw`\sF`}</M> and a Čech
        cover of <M>{String.raw`X`}</M>, mix these two types of information in a double complex, and
        toss it into our spectral sequence machine (<Ref to="/ch01#s1.7">§1.7</Ref>). More precisely,
        choose a finite <C id="affine-open">affine open cover</C>{' '}
        <M>{String.raw`X = \cup_i U_i`}</M> and an injective resolution
      </p>

      <MD>{String.raw`0 \to \sF \to \mathscr{Q}_0 \to \mathscr{Q}_1 \to \cdots.`}</MD>

      <p>Consider the double complex</p>

      <EqTag tag="23.5.2.1">{String.raw`\begin{array}{ccccccccc}
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & \oplus_i \mathscr{Q}_2(U_i) & \longrightarrow & \oplus_{i,j} \mathscr{Q}_2(U_{ij}) & \longrightarrow & \oplus_{i,j,k} \mathscr{Q}_2(U_{ijk}) & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & \oplus_i \mathscr{Q}_1(U_i) & \longrightarrow & \oplus_{i,j} \mathscr{Q}_1(U_{ij}) & \longrightarrow & \oplus_{i,j,k} \mathscr{Q}_1(U_{ijk}) & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & \oplus_i \mathscr{Q}_0(U_i) & \longrightarrow & \oplus_{i,j} \mathscr{Q}_0(U_{ij}) & \longrightarrow & \oplus_{i,j,k} \mathscr{Q}_0(U_{ijk}) & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & \cdots
\end{array}`}</EqTag>

      <p>
        We take this as the <M>{String.raw`E_0`}</M> term in a spectral sequence. First, we use the
        rightward filtration. As higher Čech cohomology of injective{' '}
        <M>{String.raw`\sO`}</M>-modules is <M>{String.raw`0`}</M> (assumption <strong>(A)</strong>),
        we get <M>{String.raw`0`}</M>&rsquo;s everywhere except in &ldquo;column{' '}
        <M>{String.raw`0`}</M>&rdquo;, where we get <M>{String.raw`\mathscr{Q}_i(X)`}</M> in row{' '}
        <M>{String.raw`i`}</M>:
      </p>

      <MD>{String.raw`\begin{array}{ccccc}
\vdots & \vdots & \vdots & \vdots & \\
0 & \mathscr{Q}_2(X) & 0 & 0 & \cdots \\
\big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow & \\
0 & \mathscr{Q}_1(X) & 0 & 0 & \cdots \\
\big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow & \\
0 & \mathscr{Q}_0(X) & 0 & 0 & \cdots \\
\big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow & \\
0 & 0 & 0 & 0 &
\end{array}`}</MD>

      <p>
        Then we take cohomology in the vertical direction, and we get derived functor cohomology of{' '}
        <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M> on the <M>{String.raw`E_2`}</M> page:
      </p>

      <MD>{String.raw`\begin{array}{ccccc}
\vdots & \vdots & \vdots & \vdots & \\
0 & R^2\Gamma(X, \sF) & 0 & 0 & \cdots \\
0 & R^1\Gamma(X, \sF) & 0 & 0 & \cdots \\
0 & \Gamma(X, \sF) & 0 & 0 & \cdots \\
0 & 0 & 0 & &
\end{array}`}</MD>

      <p>
        We then start over on the <M>{String.raw`E_0`}</M> page, and this time use the filtration
        corresponding to choosing the upward arrow first. By Proposition 23.5.A,{' '}
        <M>{String.raw`\mathscr{Q}_i|_{U_J}`}</M> is injective on <M>{String.raw`U_J`}</M>, so we are
        computing the derived functor cohomology of <M>{String.raw`\sF`}</M> on{' '}
        <M>{String.raw`U_J`}</M>. Then the higher derived functor cohomology of{' '}
        <M>{String.raw`\sF`}</M> on <M>{String.raw`U_J`}</M> is <M>{String.raw`0`}</M> (assumption{' '}
        <strong>(B)</strong>), so all entries are <M>{String.raw`0`}</M> except possibly on row{' '}
        <M>{String.raw`0`}</M>. Thus the <M>{String.raw`E_1`}</M> term is:
      </p>

      <EqTag tag="23.5.2.2">{String.raw`\begin{array}{ccccccccc}
0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & \cdots \\
0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & \cdots \\
0 & \longrightarrow & \oplus_i \Gamma(U_i, \sF) & \longrightarrow & \oplus_{i,j} \Gamma(U_{ij}, \sF) & \longrightarrow & \oplus_{i,j,k} \Gamma(U_{ijk}, \sF) & \longrightarrow & \cdots \\
0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & \cdots
\end{array}`}</EqTag>

      <p>
        Row <M>{String.raw`0`}</M> is precisely the Čech complex of <M>{String.raw`\sF`}</M>, so the
        spectral sequence converges at the <M>{String.raw`E_2`}</M> term, yielding the Čech
        cohomology. Since one orientation yields derived functor cohomology and one yields Čech
        cohomology, we are done.
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Run the same double complex both ways">
        <p>
          This is the whole proof in one picture, and it is worth turning the crank yourself. The
          grid is the same both times; only the order in which you take the two cohomologies changes.
          One order is starved by ingredient (A) and collapses onto a column; the other is starved by
          ingredient (B) and collapses onto a row. Since both compute the cohomology of one and the
          same total complex, the two collapses have to agree.
        </p>
        <TwoOrientationsWidget />
      </Expand>

      <p>So it remains to show <strong>(A)</strong> and <strong>(B)</strong>.</p>

      <p>
        <RunIn>23.5.3. Ingredient (A): injectives have no Čech cohomology.</RunIn>
      </p>

      <Exercise num="23.5.C">
        <p>
          Suppose <M>{String.raw`X = \cup_j U_j`}</M> is a finite cover of <M>{String.raw`X`}</M> by
          open sets, and <M>{String.raw`\sF`}</M> is a flasque sheaf (Definition 23.4.6) on{' '}
          <M>{String.raw`X`}</M>. Show that the Čech complex for <M>{String.raw`\sF`}</M> with
          respect to <M>{String.raw`\cup^n_{j=1} U_j`}</M> has no cohomology in positive degree,
          i.e., that it is exact except in degree <M>{String.raw`0`}</M> (where it has cohomology{' '}
          <M>{String.raw`\sF(X)`}</M>, by the sheaf axioms). Hint: use induction on{' '}
          <M>{String.raw`n`}</M>. Consider the short exact sequence of complexes (18.2.4.2) (see also
          (18.2.3.1)). The corresponding long exact sequence will immediately give the desired result
          for <M>{String.raw`i > 1`}</M>, and flasqueness will be used for{' '}
          <M>{String.raw`i = 1`}</M>.
        </p>
      </Exercise>

      <p>
        Thus flasque sheaves have no Čech cohomology, so injective{' '}
        <M>{String.raw`\sO`}</M>-modules in particular (Exercise 23.4.F) have none. This is all we
        need for our algebro-geometric applications, but to show you how general this machinery is,
        we give an entertaining application.
      </p>

      <Exercise num="23.5.D" title="unimportant: perverse proof of inclusion-exclusion through cohomology of sheaves">
        <p>
          The inclusion-exclusion principle is (equivalent to) the following: suppose that{' '}
          <M>{String.raw`X`}</M> is a finite set, and <M>{String.raw`U_i`}</M> (
          <M>{String.raw`1 \leq i \leq n`}</M>) are finite sets covering <M>{String.raw`X`}</M>. As
          usual, define <M>{String.raw`U_I = \cap_{i \in I} U_i`}</M> for{' '}
          <M>{String.raw`I \subset \{1, \ldots, n\}`}</M>. Then
        </p>
        <MD>{String.raw`|X| = \sum |U_i| - \sum_{|I| = 2} |U_{|I|}| + \sum_{|I| = 3} |U_{|I|}| - \sum_{|I| = 4} |U_{|I|}| + \cdots.`}</MD>
        <p>
          Prove this by endowing <M>{String.raw`X`}</M> with the{' '}
          <C id="discrete-topology">discrete topology</C>, showing that the constant sheaf{' '}
          <M>{String.raw`\underline{\Q}`}</M> is flasque, considering the Čech complex computing{' '}
          <M>{String.raw`H^i(X, \underline{\Q})`}</M> using the cover{' '}
          <M>{String.raw`\{U_i\}`}</M>, and using <Ref to="/ch01#n1.6.B">Exercise 1.6.B</Ref>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Inclusion–exclusion, one element at a time">
        <p>
          The alternating sum in the exercise is the Euler characteristic of a Čech complex, and
          Exercise 1.6.B says that the Euler characteristic of a complex equals that of its
          cohomology. The constant sheaf on a discrete space is flasque, so all higher cohomology
          vanishes and only <M>{String.raw`\check{H}^0 = \Q^{|X|}`}</M> is left. Re-assign elements
          and watch the two sides stay locked together.
        </p>
        <InclusionExclusionWidget />
      </Expand>

      <p>
        <RunIn>
          23.5.4. <Stars n={1} />Ingredient (B): quasicoherent sheaves on affine schemes have no
          derived functor cohomology.
        </RunIn>
      </p>

      <p>
        We show the following statement by induction on <M>{String.raw`k`}</M>. Suppose{' '}
        <M>{String.raw`X`}</M> is an affine scheme, and <M>{String.raw`\sF`}</M> is a quasicoherent
        sheaf on <M>{String.raw`X`}</M>. Then <M>{String.raw`R^i\Gamma(X, \sF) = 0`}</M> for{' '}
        <M>{String.raw`0 < i \leq k`}</M>.
      </p>

      <p>
        The result is vacuously true for <M>{String.raw`k = 0`}</M>; so suppose we know the result
        for all <M>{String.raw`0 < k' < k`}</M> (with <M>{String.raw`X`}</M> replaced by{' '}
        <em>any</em> affine scheme). Suppose{' '}
        <M>{String.raw`\alpha \in R^k\Gamma(X, \sF)`}</M>. We wish to show that{' '}
        <M>{String.raw`\alpha = 0`}</M>. Choose an injective resolution{' '}
        <em>by <M>{String.raw`\sO_X`}</M>-modules</em>
      </p>

      <MD>{String.raw`\begin{array}{c}
\vdots \\
\big\uparrow {\scriptstyle d_1} \\
\mathscr{Q}_1 \\
\big\uparrow {\scriptstyle d_0} \\
\mathscr{Q}_0 \\
\big\uparrow \\
\sF \\
\big\uparrow \\
0
\end{array}`}</MD>

      <p>
        Then <M>{String.raw`\alpha`}</M> has a representative <M>{String.raw`\alpha'`}</M> in{' '}
        <M>{String.raw`\mathscr{Q}_k(X) = \Gamma(X, \mathscr{Q}_k)`}</M>, such that{' '}
        <M>{String.raw`d\alpha' = 0`}</M>. Because the injective resolution is exact,{' '}
        <M>{String.raw`\alpha'`}</M> is locally a boundary. In other words, in the open neighborhood
        of any point <M>{String.raw`p \in X`}</M>, there is an open set{' '}
        <M>{String.raw`V_p`}</M> such that{' '}
        <M>{String.raw`\alpha|_{V_p} = d\alpha'`}</M> for some{' '}
        <M>{String.raw`\alpha' \in \mathscr{Q}_{k-1}(V_p)`}</M>. (Be sure you see why this is true!
        Recall that taking cokernel of a map of sheaves requires{' '}
        <C id="sheafification">sheafification</C>, see{' '}
        <Ref to="/ch02#n2.6.1">Proposition 2.6.1</Ref>.) By shrinking <M>{String.raw`V_p`}</M> if
        necessary, we can assume <M>{String.raw`V_p`}</M> is affine. By the quasicompactness of{' '}
        <M>{String.raw`X`}</M>, we can choose a finite number of the{' '}
        <M>{String.raw`V_p`}</M>&rsquo;s that cover <M>{String.raw`X`}</M>. Rename these as{' '}
        <M>{String.raw`U_i`}</M>, so we have an affine cover <M>{String.raw`X`}</M>. Consider the
        Čech cover of <M>{String.raw`X`}</M> with respect to <em>this</em> affine cover (<em>not</em>{' '}
        the affine cover you might have thought we would use — that of <M>{String.raw`X`}</M> by
        itself — but instead an affine cover tailored for our particular{' '}
        <M>{String.raw`\alpha`}</M>). Consider the double complex (23.5.2.1), as the{' '}
        <M>{String.raw`E_0`}</M> term in a spectral sequence.
      </p>

      <p>
        First consider the rightward orientation. As in the argument in §23.5.2, the spectral
        sequence converges at <M>{String.raw`E_2`}</M>, where we get <M>{String.raw`0`}</M>{' '}
        everywhere, except that the derived functor cohomology appears in the{' '}
        <M>{String.raw`0`}</M>th column.
      </p>

      <p>
        Next, start over again, choosing the upward filtration. On the <M>{String.raw`E_1`}</M> page,
        row <M>{String.raw`0`}</M> is the Čech complex, as in (23.5.2.2). All the rows between{' '}
        <M>{String.raw`1`}</M> and <M>{String.raw`k-1`}</M> are <M>{String.raw`0`}</M> by our
        inductive hypothesis, but we don&rsquo;t yet know anything about the higher rows. Because we
        are interested in the <M>{String.raw`k`}</M>th derived functor, we focus on the{' '}
        <M>{String.raw`k`}</M>th antidiagonal (<M>{String.raw`E^{p,k-p}_\bullet`}</M>). The only
        possibly nonzero terms in this antidiagonal are <M>{String.raw`E^{k,0}_1`}</M> and{' '}
        <M>{String.raw`E^{0,k}_1`}</M>. We look first at the term on the bottom row{' '}
        <M>{String.raw`E^{k,0}_1 = \prod_{|I| = k} \Gamma(U_I, \sF)`}</M>, which is part of the Čech
        complex:
      </p>

      <MD>{String.raw`\cdots \to \prod_{|I| = k-1} \Gamma(U_I, \sF) \to \prod_{|I| = k} \Gamma(U_I, \sF) \to \prod_{|I| = k+1} \Gamma(U_I, \sF) \to \cdots.`}</MD>

      <p>
        But we have already verified that the Čech cohomology of a quasicoherent sheaf on an affine
        scheme vanishes — this is the one spot where we use the quasicoherence of{' '}
        <M>{String.raw`\sF`}</M>. Thus this term vanishes by the <M>{String.raw`E_2`}</M> page (i.e.,{' '}
        <M>{String.raw`E^{k,0}_i = 0`}</M> for <M>{String.raw`i \geq 2`}</M>).
      </p>

      <p>
        So the only term of interest in the <M>{String.raw`k`}</M>th antidiagonal of{' '}
        <M>{String.raw`E_1`}</M> is <M>{String.raw`E^{0,k}_1`}</M>, which is the homology of
      </p>

      <EqTag tag="23.5.4.1">{String.raw`\prod_i \mathscr{Q}_{k-1}(U_i) \to \prod_i \mathscr{Q}_k(U_i) \to \prod_i \mathscr{Q}_{k+1}(U_i),`}</EqTag>

      <p>
        which is <M>{String.raw`\prod_i R^k\Gamma(U_i, \sF)`}</M> (using Preliminary
        Exercise 23.5.A which stated that the <M>{String.raw`\mathscr{Q}_j|_{U_i}`}</M> are injective
        on <M>{String.raw`U_i`}</M>, so they can be used to compute{' '}
        <M>{String.raw`R^k(\Gamma(U_i, \sF))`}</M>. So <M>{String.raw`E^{0,k}_2`}</M> is the homology
        of
      </p>

      <MD>{String.raw`0 \to \prod_i R^k\Gamma(U_i, \sF) \to \prod_{i,j} R^k\Gamma(U_{ij}, \sF)`}</MD>

      <p>
        and thereafter all differentials to and from the <M>{String.raw`E^{0,k}_\bullet`}</M> terms
        will be <M>{String.raw`0`}</M>, as the sources and targets of those arrows will be{' '}
        <M>{String.raw`0`}</M>. Consider now our lift of <M>{String.raw`\alpha'`}</M> of our original
        class <M>{String.raw`\alpha \in R^k\Gamma(X, \sF)`}</M> to{' '}
        <M>{String.raw`\prod_i R^k\Gamma(U_i, \sF)`}</M>. Its image in the homology of (23.5.4.1) is{' '}
        <em>zero</em> — this was how we chose our cover <M>{String.raw`U_i`}</M> to begin with! Thus{' '}
        <M>{String.raw`\alpha = 0`}</M> as desired, completing our proof.
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Exercise num="23.5.E" star={2}>
        <p>
          The proof is not quite complete. We have a class{' '}
          <M>{String.raw`\alpha \in R^k\Gamma(X, \sF)`}</M>, and we have interpreted{' '}
          <M>{String.raw`R^k\Gamma(X, \sF)`}</M> as
        </p>
        <MD>{String.raw`\ker \left( \prod_i R^k\Gamma(U_i, \sF) \to \prod_{i,j} R^k\Gamma(U_{ij}, \sF) \right).`}</MD>
        <p>
          We have two maps{' '}
          <M>{String.raw`R^k\Gamma(X, \sF) \to R^k\Gamma(U_i, \sF)`}</M>, one coming from the natural
          restriction (under which we can see that the image of <M>{String.raw`\alpha`}</M> is zero),
          and one coming from the actual spectral sequence machinery. Verify that they are the same
          map. (Possible hint: with the filtration used, the{' '}
          <M>{String.raw`E^{0,k}_\infty`}</M> term is indeed the quotient of the homology of the
          double complex, so the map goes the right way.)
        </p>
      </Exercise>

      <p>
        <RunIn>
          23.5.5. <Stars n={1} />Tying up loose ends.
        </RunIn>
      </p>

      <Exercise num="23.5.F" title="important">
        <p>
          State and prove the generalization of Theorem 23.5.1 to higher pushforwards{' '}
          <M>{String.raw`R^i\pi_*`}</M>, where <M>{String.raw`\pi\colon X \to Y`}</M> is a
          quasicompact separated morphism of schemes.
        </p>
      </Exercise>

      <Exercise num="23.5.G">
        <p>
          Show that the isomorphism of Theorem 23.5.1 is functorial in <M>{String.raw`\sF`}</M>,
          i.e., given a morphism <M>{String.raw`\sF \to \sG`}</M>, the diagram
        </p>
        <MD>{String.raw`\begin{array}{ccc}
H^i(X, \sF) & \longleftarrow & R^i\Gamma(X, \sF) \\
\big\downarrow & & \big\downarrow \\
H^i(X, \sG) & \longleftarrow & R^i\Gamma(X, \sG)
\end{array}`}</MD>
        <p>
          commutes, where the horizontal arrows are the isomorphisms of Theorem 23.5.1, and the
          vertical arrows come from functoriality of <M>{String.raw`H^i`}</M> and{' '}
          <M>{String.raw`R^i\Gamma`}</M>. (Hint: &ldquo;spectral sequences are functorial in{' '}
          <M>{String.raw`E_0`}</M>&rdquo;, which can be easily seen from the construction, although
          we haven&rsquo;t said it explicitly. See <Ref to="/ch01#n1.7.8">Remark 1.7.8</Ref>, on the
          functoriality of spectral sequences.)
        </p>
      </Exercise>

      <Exercise num="23.5.H">
        <p>
          Show that the isomorphisms of Theorem 23.5.1 induce isomorphisms of long exact sequences.
        </p>
      </Exercise>

      <Remark num="23.5.6">
        <p>
          If you wish, you can use the above argument to prove the following theorem of Leray.
          Suppose we have a sheaf of abelian groups <M>{String.raw`\sF`}</M> on a topological space{' '}
          <M>{String.raw`X`}</M>, and some covering <M>{String.raw`\{U_i\}`}</M> of{' '}
          <M>{String.raw`X`}</M> such that the (derived functor) cohomology of{' '}
          <M>{String.raw`\sF`}</M> in positive degree vanishes on every finite intersection of the{' '}
          <M>{String.raw`U_i`}</M>. Then the cohomology of <M>{String.raw`\sF`}</M> can be calculated
          by the Čech cohomology of the cover <M>{String.raw`\{U_i\}`}</M>; there is no need to pass
          to the inductive limit of all covers, as is the case for Čech cohomology in general.
        </p>
      </Remark>

      <Remark num="23.5.7" title="unimportant: Working in QCohₓ rather than Mod𝒪ₓ">
        <p>
          In our definition of derived functors of quasicoherent sheaves on{' '}
          <M>{String.raw`X`}</M>, we could have tried to work in the category of quasicoherent
          sheaves <M>{String.raw`\mathit{QCoh}_X`}</M> itself, rather than in the larger category{' '}
          <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M>. There are several reasons why this would require
          more effort. It is not hard to show that <M>{String.raw`\mathit{QCoh}_X`}</M> has enough
          injectives if <M>{String.raw`X`}</M> is Noetherian (see for example{' '}
          <Cite k="Ha1" at="Exer. III.3.6(a)" />). Because we don&rsquo;t have &ldquo;extension by
          zero&rdquo; (<Ref to="/ch02#n2.7.G">Exercise 2.7.G</Ref>) in{' '}
          <M>{String.raw`\mathit{QCoh}`}</M>, the proofs that injective quasicoherent sheaves on an
          open set <M>{String.raw`U`}</M> restrict to injective quasicoherent sheaves on smaller open
          subsets <M>{String.raw`V`}</M> (the analog of Exercise 23.5.A) and that injective
          quasicoherent sheaves are flasque (the analog of Exercise 23.4.F) are harder. You can use
          this to show that <M>{String.raw`H^i`}</M> and <M>{String.raw`R^i\pi_*`}</M> computed in{' '}
          <M>{String.raw`\mathit{QCoh}`}</M> are the same as those computed in{' '}
          <M>{String.raw`\mathit{Mod}_{\sO}`}</M> (once you make the statements precise). It is true
          that injective elements of <M>{String.raw`\mathit{QCoh}_X`}</M> (
          <M>{String.raw`X`}</M> Noetherian) are injective in{' '}
          <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M>, but this requires work (see{' '}
          <Cite k="Mur" at="Prop. 68" />).
        </p>
        <p>
          It is true that <M>{String.raw`\mathit{QCoh}_X`}</M> has enough injectives for{' '}
          <em>any</em> scheme <M>{String.raw`X`}</M>, but this is much harder, see{' '}
          <Cite k="EE" />. And as is clear from the previous paragraph, &ldquo;enough
          injectives&rdquo; is only the beginning of what we want.
        </p>
      </Remark>

      <Remark num="23.5.8" title="unimportant">
        <p>
          Theorem 23.5.1 implies that if <M>{String.raw`\pi\colon X \to Y`}</M> is quasicompact and
          separated, then <M>{String.raw`R^i\pi_*`}</M> sends{' '}
          <M>{String.raw`\mathit{QCoh}_X`}</M> to <M>{String.raw`\mathit{QCoh}_Y`}</M> (by showing an
          isomorphism with Čech cohomology). If <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are Noetherian, the hypothesis &ldquo;separated&rdquo; can be relaxed
          to &ldquo;<C id="quasiseparated">quasiseparated</C>&rdquo;, using the ideas of Unimportant
          Remark 23.5.7. But because morphisms from a{' '}
          <C id="noetherian-scheme">Noetherian scheme</C> are automatically quasiseparated (Easy
          Exercise 7.3.B(b)), we can then remove the redundant &ldquo;quasiseparated&rdquo;
          assumption. This sounds exciting, but it is not nearly as useful as the separated case,
          because without Čech cohomology, it is hard to compute anything.
        </p>
      </Remark>
    </Section>
  )
}
