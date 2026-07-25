import {
  Section, M, MD, EqTag, C, Expand, Exercise, Definition, Fig, RunIn, Ref, Cite, Diagram,
} from '@/ui'
import {
  EulerCharacteristicWidget, RiemannRochWidget, GenusWidget, LengthWidget, NefConeWidget,
} from './widgets'

export default function S1804() {
  return (
    <Section num="18.4" title="Riemann-Roch, degrees of coherent sheaves, and arithmetic genus">
      <p>
        We have seen some powerful uses of Čech cohomology, to prove things about spaces of global sections, and
        to prove Serre vanishing. We will now see some classical constructions come out very quickly and
        cheaply.
      </p>

      <p>
        In this section, we will work over a field <M>{String.raw`k`}</M>. Suppose <M>{String.raw`\sF`}</M> is a
        coherent sheaf on a projective <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M>. Recall the notation
        (<Ref to="/ch18#s18.1">§18.1</Ref>) <M>{String.raw`h^i(X, \sF) := \dim_k H^i(X, \sF)`}</M>. By Theorem
        18.1.4, <M>{String.raw`h^i(X, \sF)`}</M> is finite. (The arguments in this section will extend without
        change to proper <M>{String.raw`X`}</M> once we have this finiteness for proper morphisms, by
        Grothendieck&rsquo;s Coherence Theorem 18.9.1.) Define the{' '}
        <strong><C id="euler-characteristic">Euler characteristic</C></strong> of <M>{String.raw`\sF`}</M> by
      </p>

      <MD>{String.raw`\chi(X, \sF) := \sum_{i=0}^{\dim X} (-1)^i h^i(X, \sF).`}</MD>

      <p>
        We will see repeatedly here and later that Euler characteristics behave better than individual
        cohomology groups. As one sign, notice that for fixed <M>{String.raw`n`}</M>, and{' '}
        <M>{String.raw`m \geq 0`}</M>,
      </p>

      <MD>{String.raw`h^0(\P^n_k, \sO(m)) = \binom{n+m}{m} = \frac{(m+1)(m+2)\cdots(m+n)}{n!}.`}</MD>

      <p>
        Notice that the expression on the right is a polynomial in <M>{String.raw`m`}</M> of degree{' '}
        <M>{String.raw`n`}</M>. (For later reference, notice also that the leading term is{' '}
        <M>{String.raw`m^n/n!`}</M>.) But it is not true that
      </p>

      <MD>{String.raw`h^0(\P^n_k, \sO(m)) = \frac{(m+1)(m+2)\cdots(m+n)}{n!}`}</MD>

      <p>
        for all <M>{String.raw`m`}</M> — it breaks down for <M>{String.raw`m \leq -n-1`}</M>. Still, you can
        check (using Theorem 18.1.3) that
      </p>

      <MD>{String.raw`\chi(\P^n_k, \sO(m)) = \frac{(m+1)(m+2)\cdots(m+n)}{n!}.`}</MD>

      <p>
        So one lesson is this: if one cohomology group (usually the top or bottom) behaves well in a certain
        range, and then messes up, likely it is because (i) it is actually the Euler characteristic which behaves
        well always, and (ii) the other cohomology groups vanish in that certain range.
      </p>

      <Expand kind="widget" title="Where h⁰ breaks and χ does not">
        <p>
          Plot the two functions against each other. They agree exactly as long as the top cohomology is
          asleep; the moment <M>{String.raw`h^n`}</M> wakes up, <M>{String.raw`h^0`}</M> flatlines at{' '}
          <M>{String.raw`0`}</M> and the polynomial keeps going — and the difference is precisely{' '}
          <M>{String.raw`(-1)^n h^n`}</M>.
        </p>
        <EulerCharacteristicWidget />
      </Expand>

      <p>
        In fact, we will see that it is often hard to calculate cohomology groups (even{' '}
        <M>{String.raw`h^0`}</M>), but it can be easier calculating Euler characteristics. So one important way
        of getting a hold of cohomology groups is by computing the Euler characteristic, and then showing that
        all the other cohomology groups vanish. Hence the ubiquity and importance of <em>vanishing theorems</em>.
        (A vanishing theorem usually states that a certain cohomology group vanishes under certain conditions.)
        We will see this in action when discussing curves. (One of the first applications will be (19.2.5.1).)
      </p>

      <p>
        The following exercise shows another way in which Euler characteristic behaves well: it is additive in
        exact sequences.
      </p>

      <Exercise num="18.4.A">
        <p>
          Show that if <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> is an exact sequence of coherent
          sheaves on a projective <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M>, then{' '}
          <M>{String.raw`\chi(X, \sG) = \chi(X, \sF) + \chi(X, \sH)`}</M>. (Hint: consider the long exact
          sequence in cohomology.) More generally, if
        </p>
        <MD>{String.raw`0 \to \sF_1 \to \cdots \to \sF_n \to 0`}</MD>
        <p>is an exact sequence of coherent sheaves, show that</p>
        <MD>{String.raw`\sum_{i=1}^{n} (-1)^i \chi(X, \sF_i) = 0.`}</MD>
        <p>
          (This exercise both generalizes the &ldquo;exact&rdquo; case of Exercise 1.6.B — consider the case
          where <M>{String.raw`X = \Spec k`}</M> — and uses it in the proof.)
        </p>
      </Exercise>

      <p>
        <RunIn>
          18.4.1. The Riemann-Roch Theorem for line bundles on a regular projective curve.
        </RunIn>
        Suppose <M>{String.raw`D := \sum_{p \in C} a_p [p]`}</M> is a{' '}
        <C id="divisor">divisor</C> on a <C id="regular-scheme">regular</C> projective{' '}
        <C id="curve">curve</C> <M>{String.raw`C`}</M> over a field <M>{String.raw`k`}</M> (where{' '}
        <M>{String.raw`a_p \in \Z`}</M>, and all but finitely many <M>{String.raw`a_p`}</M> are{' '}
        <M>{String.raw`0`}</M>). Define the <strong>degree</strong> of <M>{String.raw`D`}</M> by
      </p>

      <MD>{String.raw`\deg D = \sum a_p \deg p.`}</MD>

      <p>
        (The degree of a point <M>{String.raw`p`}</M> was defined in §5.3.8, as the degree of the field
        extension of the <C id="residue-field">residue field</C> over <M>{String.raw`k`}</M>.)
      </p>

      <Exercise num="18.4.B" title="essential — the Riemann-Roch Theorem for line bundles on a regular projective curve">
        <p>Show that</p>
        <MD>{String.raw`\chi(C, \sO_C(D)) = \deg D + \chi(C, \sO_C)`}</MD>
        <p>
          by induction on <M>{String.raw`\sum |a_p|`}</M> (where <M>{String.raw`D = \sum a_p[p]`}</M> as above).
          Hint: to show that <M>{String.raw`\chi(C, \sO_C(D)) = \deg p + \chi(C, \sO_C(D-p))`}</M>, tensor the
          closed subscheme exact sequence
        </p>
        <MD>{String.raw`0 \to \sO_C(-p) \to \sO_C \to \sO|_p \to 0`}</MD>
        <p>
          (where <M>{String.raw`\sO|_p`}</M> is the structure sheaf of the scheme <M>{String.raw`p`}</M>, not
          the <C id="stalk">stalk</C> <M>{String.raw`\sO_{C,p}`}</M>) by <M>{String.raw`\sO_C(D)`}</M>, and use
          additivity of Euler characteristics in exact sequences (Exercise 18.4.A).
        </p>
      </Exercise>

      <Expand kind="widget" title="One point at a time">
        <p>
          The induction has exactly one move in it: add a point to <M>{String.raw`D`}</M>, and{' '}
          <M>{String.raw`\chi`}</M> goes up by <M>{String.raw`\deg p`}</M>. Everything else in this section —
          degrees of line bundles, the arithmetic genus, the classical Riemann-Roch formula — is that move,
          rearranged.
        </p>
        <RiemannRochWidget />
      </Expand>

      <p>
        As every invertible sheaf <M>{String.raw`\sL`}</M> is of the form <M>{String.raw`\sO_C(D)`}</M> for some{' '}
        <M>{String.raw`D`}</M> (see §14.2), this exercise is very powerful.
      </p>

      <Exercise num="18.4.C" title="important, easy — and definition">
        <p>
          Suppose <M>{String.raw`\sL`}</M> is an invertible sheaf on a regular projective curve{' '}
          <M>{String.raw`C`}</M> over <M>{String.raw`k`}</M>. Define the <strong>degree</strong> of{' '}
          <M>{String.raw`\sL`}</M> (denoted <M>{String.raw`\deg \sL`}</M> or{' '}
          <M>{String.raw`\deg_C \sL`}</M>) as <M>{String.raw`\chi(C, \sL) - \chi(C, \sO_C)`}</M>. Let{' '}
          <M>{String.raw`s`}</M> be a nonzero <C id="rational-section">rational section</C> of{' '}
          <M>{String.raw`\sL`}</M> on <M>{String.raw`C`}</M>. Let <M>{String.raw`D`}</M> be the divisor of zeros
          and poles of <M>{String.raw`s`}</M>:
        </p>
        <MD>{String.raw`D := \sum_{p \in C} v_p(s)[p].`}</MD>
        <p>
          Show that <M>{String.raw`\deg \sL = \deg D`}</M>. In particular, the degree can be computed by counting
          zeros and poles of any section not vanishing on a component of <M>{String.raw`C`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.4.D">
        <p>
          Give a new solution to Exercise 17.4.E (a nonzero rational function on a projective curve has the same
          number of zeros and poles, counted appropriately) using the ideas above.
        </p>
      </Exercise>

      <Exercise num="18.4.E">
        <p>
          If <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M> are two line bundles on a regular projective
          curve <M>{String.raw`C`}</M>, show that{' '}
          <M>{String.raw`\deg \sL \otimes \sM = \deg \sL + \deg \sM`}</M>. (Hint: choose nonzero rational
          sections of <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M>.)
        </p>
      </Exercise>

      <Exercise num="18.4.F">
        <p>
          Suppose <M>{String.raw`\pi \colon C \to C'`}</M> is a degree <M>{String.raw`d`}</M> morphism of
          integral projective regular curves, and <M>{String.raw`\sL`}</M> is an invertible sheaf on{' '}
          <M>{String.raw`C'`}</M>. Show that{' '}
          <M>{String.raw`\deg_C \pi^* \sL = d \deg_{C'} \sL`}</M>. Hint: compute{' '}
          <M>{String.raw`\deg_{C'} \sL`}</M> using any nonzero rational section <M>{String.raw`s`}</M> of{' '}
          <M>{String.raw`\sL`}</M>, and compute <M>{String.raw`\deg_C \pi^* \sL`}</M> using the rational section{' '}
          <M>{String.raw`\pi^* s`}</M> of <M>{String.raw`\pi^* \sL`}</M>. Note that zeros pull back to zeros,
          and poles pull back to poles. Reduce to the case where <M>{String.raw`\sL = \sO(p)`}</M> for a single
          point <M>{String.raw`p`}</M>. Use Exercise 17.4.D.
        </p>
      </Exercise>

      <Exercise
        num="18.4.G"
        star={2}
        title="complex-analytic interpretation of degree; only for those with sufficient analytic background"
      >
        <p>
          Suppose <M>{String.raw`X`}</M> is a connected regular projective complex curve. Show that the degree
          map is the composition of group homomorphisms
        </p>
        <MD>{String.raw`\Pic X \longrightarrow \Pic X_{\mathrm{an}} \xrightarrow{\ c_1\ } H^2(X_{\mathrm{an}}, \Z) \xrightarrow{\ \cap [X_{\mathrm{an}}]\ } H_0(X_{\mathrm{an}}, \Z) \cong \Z.`}</MD>
        <p>
          Hint: show it for a generator <M>{String.raw`\sO(p)`}</M> of the group{' '}
          <C id="picard-group"><M>{String.raw`\Pic X`}</M></C>, using explicit{' '}
          <C id="transition-functions">transition functions</C>. (The first map was discussed in Exercise
          13.1.L. The second map takes a line bundle to its first{' '}
          <C id="chern-class">Chern class</C>, and can be interpreted as follows. The transition functions for a
          line bundle yield a Čech 1-cycle for <M>{String.raw`\sO^*_{X_{\mathrm{an}}}`}</M>; this yields a map{' '}
          <M>{String.raw`\Pic X_{\mathrm{an}} \to H^1(X_{\mathrm{an}}, \sO^*_{X_{\mathrm{an}}})`}</M>. Combining
          this with the map{' '}
          <M>{String.raw`H^1(X_{\mathrm{an}}, \sO^*_{X_{\mathrm{an}}}) \to H^2(X_{\mathrm{an}}, \Z)`}</M> from
          the long exact sequence in cohomology corresponding to the exponential exact sequence (2.4.10.1)
          yields the first Chern class map.)
        </p>
      </Exercise>

      <p>
        <RunIn>18.4.2. Arithmetic genus.</RunIn>
      </p>

      <p>
        Motivated by geometry (Miracle 18.4.3 below), we define the{' '}
        <strong><C id="arithmetic-genus">arithmetic genus</C></strong> of a scheme <M>{String.raw`X`}</M> as{' '}
        <M>{String.raw`1 - \chi(X, \sO_X)`}</M>. This is sometimes denoted <M>{String.raw`p_a(X)`}</M>. For
        integral projective curves over an <C id="algebraically-closed-field">algebraically closed field</C>,{' '}
        <M>{String.raw`h^0(X, \sO_X) = 1`}</M> (§10.3.7), so{' '}
        <M>{String.raw`p_a(X) = h^1(X, \sO_X)`}</M>. (In higher dimension, this is a less natural notion.)
      </p>

      <p>We can restate the Riemann-Roch formula for curves (Exercise 18.4.B) as:</p>

      <EqTag tag="18.4.2.1">{String.raw`h^0(C, \sL) - h^1(C, \sL) = \deg \sL - p_a(C) + 1.`}</EqTag>

      <p>This is the most common formulation of the Riemann-Roch formula.</p>

      <p>
        <RunIn>18.4.3. Miracle.</RunIn>
        If <M>{String.raw`C`}</M> is a regular irreducible projective complex curve, then the corresponding
        complex-analytic object, a compact <em><C id="riemann-surface">Riemann surface</C></em>, has a notion
        called the <em><C id="genus">genus</C></em> <M>{String.raw`g`}</M>, which is (informally speaking) the
        number of holes (see Figure 18.1). Miraculously, <M>{String.raw`g = p_a`}</M> in this case (see Exercise
        21.7.I), and for this reason, we will often write <M>{String.raw`g`}</M> for{' '}
        <M>{String.raw`p_a`}</M> when discussing regular (projective irreducible) curves, over any field. We
        will discuss genus further in <Ref to="/ch18#s18.6">§18.6.6</Ref>, when we will be able to compute it in
        many interesting cases. (Warning: the arithmetic genus of <M>{String.raw`\P^1_{\C}`}</M> as an{' '}
        <M>{String.raw`\R`}</M>-variety is <M>{String.raw`-1`}</M>!)
      </p>

      <Fig id="18.1" />

      <Expand kind="widget" title="Add a handle, add a dimension to H¹">
        <p>
          The picture and the algebra are the same integer. Turn the handle count up and down and watch{' '}
          <M>{String.raw`\chi(X, \sO_X) = 1 - g`}</M>, <M>{String.raw`h^1(X, \sO_X) = g`}</M> and{' '}
          <M>{String.raw`\deg \omega_X = 2g-2`}</M> move with it. Genus <M>{String.raw`0`}</M> is the sphere,{' '}
          <M>{String.raw`\P^1`}</M>; genus <M>{String.raw`1`}</M> is the torus, where{' '}
          <M>{String.raw`\deg \omega = 0`}</M> and the canonical bundle is trivial.
        </p>
        <GenusWidget />
      </Expand>

      <p>
        <RunIn>18.4.4. Degree and rank of a coherent sheaf.</RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`C`}</M> is an irreducible reduced curve (possibly singular), over a field{' '}
        <M>{String.raw`k`}</M>. If <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`C`}</M>,
        recall (from §13.7.4) that the <em>rank</em> of <M>{String.raw`\sF`}</M>, denoted{' '}
        <M>{String.raw`\rank \sF`}</M>, is its rank at the <C id="generic-point">generic point</C> of{' '}
        <M>{String.raw`C`}</M>.
      </p>

      <Exercise num="18.4.H" title="easy">
        <p>Show that the rank is additive in exact sequences: if</p>
        <MD>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</MD>
        <p>is an exact sequence of coherent sheaves, show that</p>
        <MD>{String.raw`\rank \sF - \rank \sG + \rank \sH = 0.`}</MD>
        <p>
          Hint: localization is exact. (Caution: your argument will use the fact that the rank is at the generic
          point; the example
        </p>
        <MD>{String.raw`0 \longrightarrow \widetilde{k[t]} \xrightarrow{\ \times t\ } \widetilde{k[t]} \longrightarrow \widetilde{k[t]/(t)} \longrightarrow 0`}</MD>
        <p>
          on <M>{String.raw`\A^1_k`}</M> shows that rank at a closed point is not additive in exact sequences.)
        </p>
      </Exercise>

      <p>
        If <M>{String.raw`C`}</M> is projective, define the <strong>degree</strong> of{' '}
        <M>{String.raw`\sF`}</M> by
      </p>

      <EqTag tag="18.4.4.1">{String.raw`\deg \sF = \chi(C, \sF) - (\rank \sF) \cdot \chi(C, \sO_C).`}</EqTag>

      <p>
        If <M>{String.raw`\sF`}</M> is an invertible sheaf (or if more generally the rank is the same on each
        irreducible component), we can drop the irreducibility hypothesis. Thus this generalizes the notion of
        the degree of a line bundle on a regular curve (Important Exercise 18.4.C). We now study the behavior of
        this notion. (In Exercise 21.7.B, you will show that if <M>{String.raw`\sF`}</M> is supported at a
        finite number of points, the degree of <M>{String.raw`\sF`}</M> splits up into a contribution from each
        point.)
      </p>

      <Exercise num="18.4.I" title="easy">
        <p>
          Show that degree (as a function of coherent sheaves on a fixed curve <M>{String.raw`C`}</M>) is
          additive in exact sequences.
        </p>
      </Exercise>

      <Exercise num="18.4.J">
        <p>
          Show that the degree of a <C id="vector-bundle">vector bundle</C> is the degree of its{' '}
          <C id="determinant-line-bundle">determinant bundle</C>. Hint: Exercise 13.5.H.
        </p>
      </Exercise>

      <p>
        The statement (18.4.4.1) is often called <strong>Riemann-Roch for coherent sheaves</strong> (or vector
        bundles) on a projective curve.
      </p>

      <Exercise num="18.4.K">
        <p>
          If <M>{String.raw`C`}</M> is a projective curve, and <M>{String.raw`\sL`}</M> is an{' '}
          <C id="ample-line-bundle">ample line bundle</C> on <M>{String.raw`C`}</M>, show that{' '}
          <M>{String.raw`\deg \sL > 0`}</M>. (Hint: show it if <M>{String.raw`\sL`}</M> is <em>very</em> ample.)
        </p>
      </Exercise>

      <Exercise num="18.4.L">
        <p>
          Suppose <M>{String.raw`\sL`}</M> is a base-point-free invertible sheaf on a proper variety{' '}
          <M>{String.raw`X`}</M>, and hence induces some morphism{' '}
          <M>{String.raw`\phi \colon X \to \P^n`}</M>. Then <M>{String.raw`\sL`}</M> is ample if and only if{' '}
          <M>{String.raw`\phi`}</M> is finite. (Hint: if <M>{String.raw`\phi`}</M> is finite, use Exercise
          16.6.G. If <M>{String.raw`\phi`}</M> is not finite, show that there is a curve{' '}
          <M>{String.raw`C`}</M> contracted by <M>{String.raw`\phi`}</M>, using Theorem 18.1.8. Show that{' '}
          <M>{String.raw`\sL`}</M> has degree <M>{String.raw`0`}</M> on <M>{String.raw`C`}</M>.)
        </p>
      </Exercise>

      <p>
        <RunIn>18.4.5. Extended example: the universal plane conic has no rational sections.</RunIn>
      </p>

      <p>
        We use the theory of the degree to get an interesting consequence. We work over a fixed field{' '}
        <M>{String.raw`k`}</M>. We consider the following diagram.
      </p>

      <Diagram
        nodes={[
          { id: 'C', at: [0, 0], label: '𝒞' },
          { id: 'PP', at: [1, 0], label: 'P² × P⁵' },
          { id: 'P2', at: [2, 0], label: 'P²' },
          { id: 'P5', at: [1, 1], label: 'P⁵' },
        ]}
        arrows={[
          { from: 'C', to: 'PP', label: 'cl. emb.' },
          { from: 'PP', to: 'P2' },
          { from: 'PP', to: 'P5' },
          { from: 'C', to: 'P5' },
        ]}
      />

      <p>
        If the <M>{String.raw`\P^2`}</M> has projective coordinates{' '}
        <M>{String.raw`x_0, x_1, x_2`}</M>, then <M>{String.raw`\P^5`}</M> has coordinates{' '}
        <M>{String.raw`a_{00}, a_{01}, a_{11}, a_{02}, a_{12}, a_{22}`}</M>, and{' '}
        <M>{String.raw`\mathscr{C}`}</M> is cut out by the single equation
      </p>

      <MD>{String.raw`a_{00} x_0^2 + a_{01} x_0 x_1 + \cdots + a_{22} x_2^2 = 0.`}</MD>

      <p>
        We interpret <M>{String.raw`\P^5`}</M> as the parameter space of conics (in{' '}
        <M>{String.raw`\P^2`}</M>), and <M>{String.raw`\mathscr{C}`}</M> as the <em>universal conic</em> over{' '}
        <M>{String.raw`\P^5`}</M> (parametrizing a conic <M>{String.raw`C`}</M> along with a point{' '}
        <M>{String.raw`p \in C`}</M>), which comes with a canonical projection{' '}
        <M>{String.raw`\mathscr{C} \to \P^2`}</M>.
      </p>

      <Exercise num="18.4.M">
        <p>
          By interpreting <M>{String.raw`\mathscr{C}`}</M> as a <M>{String.raw`\P^4`}</M>-bundle over{' '}
          <M>{String.raw`\P^2`}</M>, show that <M>{String.raw`\mathscr{C}`}</M> is a smooth sixfold, and that{' '}
          <M>{String.raw`\Pic \mathscr{C} \cong \Z \times \Z`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.4.N">
        <p>
          Fix a line <M>{String.raw`\ell \subset \P^2`}</M> and a <M>{String.raw`k`}</M>-valued point{' '}
          <M>{String.raw`q \in \P^2`}</M>. Let <M>{String.raw`D_{\ell}`}</M> be the divisor on{' '}
          <M>{String.raw`\mathscr{C}`}</M> corresponding to <M>{String.raw`(C, p)`}</M> with{' '}
          <M>{String.raw`p`}</M> lying on <M>{String.raw`\ell`}</M>. Let <M>{String.raw`D_q`}</M> be the divisor
          on <M>{String.raw`\mathscr{C}`}</M> corresponding to <M>{String.raw`(C, p)`}</M> with{' '}
          <M>{String.raw`q \in C`}</M>. Using your description of <M>{String.raw`\mathscr{C}`}</M> as a{' '}
          <M>{String.raw`\P^4`}</M>-bundle over <M>{String.raw`\P^2`}</M>, show that{' '}
          <M>{String.raw`D_{\ell}`}</M> and <M>{String.raw`D_q`}</M> generate{' '}
          <M>{String.raw`\Pic \mathscr{C}`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.4.O">
        <p>
          Suppose <M>{String.raw`K`}</M> is a fiber of <M>{String.raw`\mathscr{C} \to \P^5`}</M> over a point{' '}
          <M>{String.raw`r \in \P^5`}</M> — i.e., a conic in <M>{String.raw`\P^2`}</M> over the field{' '}
          <M>{String.raw`\kappa(r)`}</M>. Suppose further that neither <M>{String.raw`q`}</M> nor{' '}
          <M>{String.raw`\ell`}</M> are contained in <M>{String.raw`K`}</M>. (This hypothesis is unnecessary,
          but simplifies the problem.) Show that <M>{String.raw`D_q \cdot K = 0`}</M> and{' '}
          <M>{String.raw`D_{\ell} \cdot K = 2`}</M>. Hence show that if <M>{String.raw`\sL`}</M> is any
          invertible sheaf on <M>{String.raw`\mathscr{C}`}</M>, then <M>{String.raw`\sL \cdot K`}</M> is even.
        </p>
      </Exercise>

      <Exercise num="18.4.P">
        <p>
          Show that there is no rational section to the projection{' '}
          <M>{String.raw`\pi \colon \mathscr{C} \to \P^5`}</M>. Hint: if there were a regular section over an
          open subset <M>{String.raw`U`}</M> of <M>{String.raw`\P^5`}</M>, it would be a divisor on{' '}
          <M>{String.raw`\pi^{-1}(U)`}</M>; let <M>{String.raw`D`}</M> be its closure in{' '}
          <M>{String.raw`\mathscr{C}`}</M>. Show that <M>{String.raw`D`}</M> meets any fiber of{' '}
          <M>{String.raw`\pi`}</M> over <M>{String.raw`U`}</M> in multiplicity 1. Use Exercise 18.4.O to obtain a
          contradiction.
        </p>
      </Exercise>

      <p>
        We can restate Exercise 18.4.P in the following dramatic way: there is no way to write down three
        rational functions <M>{String.raw`X_0, X_1, X_2`}</M> in{' '}
        <M>{String.raw`a_{00}, ..., a_{22}`}</M> such that
      </p>

      <MD>{String.raw`a_{00} X_0^2 + a_{01} X_0 X_1 + \cdots + a_{22} X_2^2 = 0`}</MD>

      <p>without <M>{String.raw`X_0 = X_1 = X_2 = 0`}</M>.</p>

      <p>
        The question of a rational point on a conic is one of arithmetic. (Think:{' '}
        <M>{String.raw`x^2 + y^2 = z^2`}</M>.) Our solution was topological. The unification of topology and
        arithmetic in this example is the beginning of a long and fruitful story in algebraic geometry.
      </p>

      <p>
        <RunIn>18.4.6. Length, and Riemann-Roch for nonreduced curves.</RunIn>
      </p>

      <p>
        In order to state Riemann-Roch for nonreduced curves (Exercise 18.4.S), we need the notion of the length
        of a module. This is more fundamental than might be suggested by our small discussion here, which is why
        this section is not starred, while the less important Riemann Roch for nonreduced curves (Exercise
        18.4.S) is. Length is a measure of a module&rsquo;s size, generalizing the notion of dimension of a
        vector space over a field. Modules of finite length share many properties with finite-dimensional vector
        spaces. (They play an important but implicit role in the proof of Krull&rsquo;s Principal Ideal Theorem
        given in §11.5.)
      </p>

      <Definition num="18.4.7">
        <p>
          The <strong><C id="length-of-a-module">length</C></strong> of an <M>{String.raw`A`}</M>-module{' '}
          <M>{String.raw`M`}</M>, denoted <M>{String.raw`\ell(M)`}</M>, is the length of the longest strictly
          increasing chain of submodules of <M>{String.raw`M`}</M>, where the indexing (as usual) starts with{' '}
          <M>{String.raw`0`}</M>. For example, the length of the <M>{String.raw`0`}</M>-module is{' '}
          <M>{String.raw`0`}</M>. And if <M>{String.raw`A = \Z`}</M> and <M>{String.raw`n \neq 0`}</M>, then the
          length of <M>{String.raw`\Z/(n)`}</M> is the number of prime factors of <M>{String.raw`n`}</M>.
        </p>
      </Definition>

      <p>
        <RunIn>18.4.8.</RunIn>
        A maximal strictly increasing chain of submodules of <M>{String.raw`M`}</M> is called a{' '}
        <strong><C id="composition-series">composition series</C></strong> for <M>{String.raw`M`}</M>. Clearly
        the subquotients of a composition series are all <C id="simple-module">simple modules</C> (i.e., they
        contain no nontrivial submodules, and are thus isomorphic to <M>{String.raw`A/\fm`}</M> for some{' '}
        <C id="maximal-ideal">maximal ideal</C> <M>{String.raw`\fm`}</M>).
      </p>

      <Expand kind="widget" title="Build a composition series by hand">
        <p>
          Length counts how many simple pieces a module is made of, in the same way that dimension counts how
          many basis vectors a vector space is made of. The two examples worth internalising are{' '}
          <M>{String.raw`\Z/(n)`}</M> and <M>{String.raw`k[t]/(t^r)`}</M>.
        </p>
        <LengthWidget />
      </Expand>

      <Exercise num="18.4.Q">
        <p>
          Suppose <M>{String.raw`M`}</M> has a finite composition series, of length <M>{String.raw`n`}</M>. Show
          that every composition series of <M>{String.raw`M`}</M> has length <M>{String.raw`n`}</M>, and in
          particular <M>{String.raw`\ell(M) = n`}</M>. Possible hint: this parallels other composition series
          results you have seen in other contexts, such as for finite groups. (If absolutely necessary, see{' '}
          <Cite k="E" at="Thm. 2.13" /> for an argument.)
        </p>
      </Exercise>

      <Exercise num="18.4.R">
        <p>
          Suppose <M>{String.raw`(A, \fm, k)`}</M> is a{' '}
          <C id="noetherian-local-ring">Noetherian local ring</C>, and <M>{String.raw`M`}</M> is a finitely
          generated <M>{String.raw`A`}</M>-module. Show that <M>{String.raw`M`}</M> has finite length if and
          only if <M>{String.raw`\fm^n M = 0`}</M> for some <M>{String.raw`n`}</M>. Thus by §18.4.8, if{' '}
          <M>{String.raw`M`}</M> has finite length, then the quotients in any composition series are all
          isomorphic (as <M>{String.raw`A`}</M>-modules) to <M>{String.raw`k = A/\fm`}</M>. (Informal
          translation: &ldquo;An <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> has finite length if and
          only if it can be built out of finitely many copies of <M>{String.raw`k`}</M>.&rdquo;) Hint: show that{' '}
          <M>{String.raw`\fm^n M = \fm^{n+1} M`}</M> if and only if <M>{String.raw`\fm^n M = 0`}</M>.
        </p>
      </Exercise>

      <p>
        You can use Exercise 18.4.R to show that <M>{String.raw`M`}</M> has finite length if and only if it is{' '}
        <C id="artinian">Artinian</C> (i.e., satisfies the descending chain condition, §11.5). (More generally,
        an arbitrary module <M>{String.raw`M`}</M> over an arbitrary ring <M>{String.raw`A`}</M> has finite
        length if and only if it is Artinian and Noetherian, <Cite k="E" at="Thm. 2.13" />.)
      </p>

      <Exercise num="18.4.S" star={1} title="Riemann-Roch for nonreduced curves">
        <p>
          Suppose <M>{String.raw`C`}</M> is a projective curve over a field <M>{String.raw`k`}</M>, and{' '}
          <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`C`}</M>. Show that{' '}
          <M>{String.raw`\chi(\sL \otimes \sF) - \chi(\sF)`}</M> is the sum over the irreducible components{' '}
          <M>{String.raw`C_i`}</M> of <M>{String.raw`C`}</M> of the degree of <M>{String.raw`\sL`}</M> on{' '}
          <M>{String.raw`C_i^{\mathrm{red}}`}</M> times the length of <M>{String.raw`\sF`}</M> at the generic
          point <M>{String.raw`\eta_i`}</M> of <M>{String.raw`C_i`}</M> (the length of{' '}
          <M>{String.raw`\sF_{\eta_i}`}</M> as an <M>{String.raw`\sO_{\eta_i}`}</M>-module). Hints: (1) First
          reduce to the case where <M>{String.raw`\sF`}</M> is scheme-theoretically supported on{' '}
          <M>{String.raw`C^{\mathrm{red}}`}</M>, by showing that both sides of the alleged equality are additive
          in short exact sequences, and using the filtration
        </p>
        <MD>{String.raw`0 = \sI^r \sF \subset \sI^{r-1} \sF \subset \cdots \subset \sI \sF \subset \sF`}</MD>
        <p>
          of <M>{String.raw`\sF`}</M>, where <M>{String.raw`\sI`}</M> is the ideal sheaf cutting out{' '}
          <M>{String.raw`C^{\mathrm{red}}`}</M> in <M>{String.raw`C`}</M>. Thus we need only consider the case
          where <M>{String.raw`C`}</M> is reduced. (2) As <M>{String.raw`\sL`}</M> is projective, we can write{' '}
          <M>{String.raw`\sL \cong \sO(\sum n_j p_j)`}</M> where the <M>{String.raw`p_j`}</M> are regular points
          distinct from the associated points of <M>{String.raw`\sF`}</M>. Use this avatar of{' '}
          <M>{String.raw`\sL`}</M>, and perhaps induction on the number of <M>{String.raw`p_j`}</M>.
        </p>
      </Exercise>

      <p>
        In fact, all proper curves over <M>{String.raw`k`}</M> are projective (Remark 18.7.2), so
        &ldquo;projective&rdquo; can be replaced by &ldquo;proper&rdquo; in Exercise 18.4.S. In this guise, we
        will use Exercise 18.4.S when discussing intersection theory in Chapter 20.
      </p>

      <p>
        <RunIn>
          18.4.9. ⋆Numerical equivalence, the Néron-Severi group, nef line bundles, and the nef and ample cones.
        </RunIn>
      </p>

      <p>
        The notion of a degree on a line bundle leads to important and useful notions. Suppose{' '}
        <M>{String.raw`X`}</M> is a proper <M>{String.raw`k`}</M>-variety, and <M>{String.raw`\sL`}</M> is an
        invertible sheaf on <M>{String.raw`X`}</M>. If <M>{String.raw`i \colon C \into X`}</M> is a
        one-dimensional closed reduced subscheme of <M>{String.raw`X`}</M>, define the <strong>degree of{' '}
        <M>{String.raw`\sL`}</M> on <M>{String.raw`C`}</M></strong> by{' '}
        <M>{String.raw`\deg_C \sL := \deg_C i^* \sL`}</M>. If <M>{String.raw`\deg_C \sL = 0`}</M> for all{' '}
        <M>{String.raw`C`}</M>, we say that <M>{String.raw`\sL`}</M> is{' '}
        <strong>numerically trivial</strong>.
      </p>

      <Exercise num="18.4.T">
        <p>
          (a) Show that <M>{String.raw`\sL`}</M> is numerically trivial if and only if{' '}
          <M>{String.raw`\deg_C \sL = 0`}</M> for all integral curves <M>{String.raw`C`}</M> in{' '}
          <M>{String.raw`X`}</M>.
        </p>
        <p>
          (b) Show that if <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism, and{' '}
          <M>{String.raw`\sL`}</M> is a numerically trivial invertible sheaf on <M>{String.raw`Y`}</M>, then{' '}
          <M>{String.raw`\pi^* \sL`}</M> is numerically trivial on <M>{String.raw`X`}</M>.
        </p>
        <p>
          (c) Show that <M>{String.raw`\sL`}</M> is numerically trivial if and only if{' '}
          <M>{String.raw`\sL`}</M> is numerically trivial on each of the irreducible components of{' '}
          <M>{String.raw`X`}</M>.
        </p>
        <p>
          (d) Show that if <M>{String.raw`\sL`}</M> and <M>{String.raw`\sL'`}</M> are numerically trivial, then{' '}
          <M>{String.raw`\sL \otimes \sL'`}</M> and <M>{String.raw`\sL^{\vee}`}</M> are both numerically
          trivial.
        </p>
      </Exercise>

      <p>
        <RunIn>18.4.10. Numerical equivalence.</RunIn>
        By part (d), the numerically trivial invertible sheaves form a subgroup of{' '}
        <M>{String.raw`\Pic X`}</M>, denoted <M>{String.raw`\Pic^{\tau} X`}</M>. The resulting equivalence on
        line bundles is called <strong><C id="numerical-equivalence">numerical equivalence</C></strong>. Two
        lines bundles equivalent modulo the subgroup of numerically trivial line bundles are called{' '}
        <strong>numerically equivalent</strong>. A property of invertible sheaves stable under numerical
        equivalence is said to be a <em>numerical property</em>. We will see that &ldquo;nefness&rdquo; and
        ampleness are numerical properties (Definition 18.4.11 and Remark 20.4.2 respectively).
      </p>

      <p>
        We will later define the <em><C id="neron-severi-group">Néron-Severi group</C></em>{' '}
        <M>{String.raw`\mathrm{NS}(X)`}</M> of <M>{String.raw`X`}</M> as <M>{String.raw`\Pic X`}</M> modulo{' '}
        <em>algebraic equivalence</em> (Exercise 24.7.5). (We will define algebraic equivalence once we have
        discussed flatness.) The highly nontrivial <strong>Néron-Severi Theorem</strong> (or{' '}
        <strong>Theorem of the Base</strong>) states that <M>{String.raw`\mathrm{NS}(X)`}</M> is a finitely
        generated group. (The proof is quite difficult; see <Cite k="Kl1" at="p. 334, Prop. 3" />. For a simpler
        proof over <M>{String.raw`\C`}</M>, see <Cite k="GH1" at="p. 462" />.) The group{' '}
        <M>{String.raw`\Pic X / \Pic^{\tau} X`}</M> is denoted <M>{String.raw`N^1(X)`}</M>. We will see (in
        §24.7.5) that it is a quotient of <M>{String.raw`\mathrm{NS}(X)`}</M>, so it is also finitely generated.
        As the group <M>{String.raw`N^1(X)`}</M> is clearly abelian and torsion-free, it is finite free{' '}
        <M>{String.raw`\Z`}</M>-module (by the classification of finitely generated modules over a{' '}
        <C id="principal-ideal-domain">principal ideal domain</C>, see §0.3). The rank of{' '}
        <M>{String.raw`N^1(X)`}</M> is called the <strong><C id="picard-number">Picard number</C></strong>, and
        is denoted <M>{String.raw`\rho(X)`}</M> (although we won&rsquo;t have need of this notion, except in our
        discussion of the Hodge Index Theorem in §20.2.10). For example,{' '}
        <M>{String.raw`\rho(\P^n) = 1`}</M> and <M>{String.raw`\rho((\P^1)^n) = n`}</M>. We define{' '}
        <M>{String.raw`N^1_{\Q}(X) := N^1(X) \otimes_{\Z} \Q`}</M> (so{' '}
        <M>{String.raw`\rho(X) = \dim_{\Q} N^1_{\Q}(X)`}</M>), and call the elements of this group{' '}
        <strong><M>{String.raw`\Q`}</M>-line bundles</strong>, for lack of any common term in the literature.
      </p>

      <Exercise
        num="18.4.U"
        star={2}
        title="finiteness of Picard number in the complex case, only for those with sufficient background"
      >
        <p>
          Show (without the Néron-Severi Theorem) that if <M>{String.raw`X`}</M> is a complex proper variety,
          then <M>{String.raw`\rho(X)`}</M> is finite, by interpreting it as a subquotient of{' '}
          <M>{String.raw`H^2(X, \Z)`}</M>. Hint: show that the image of <M>{String.raw`(\sL, C)`}</M> under the
          map <M>{String.raw`H^2(X, \Z) \times H_2(X, \Z) \to H_0(X, \Z) \to \Z`}</M> is{' '}
          <M>{String.raw`\deg_C \sL`}</M>. Hint: figure out how to reduce to the case where{' '}
          <M>{String.raw`C`}</M> is a smooth projective curve, then use Exercise 18.4.G.
        </p>
      </Exercise>

      <Definition num="18.4.11">
        <p>
          We say that an invertible sheaf <M>{String.raw`\sL`}</M> is <strong>numerically effective</strong>, or{' '}
          <strong><C id="nef-line-bundle">nef</C></strong> if for all such <M>{String.raw`C`}</M>,{' '}
          <M>{String.raw`\deg_C \sL \geq 0`}</M>. Clearly nefness is a numerical property.
        </p>
      </Definition>

      <Exercise num="18.4.V" title="easy — cf. Exercise 18.4.T">
        <p>
          (a) Show that <M>{String.raw`\sL`}</M> is nef if and only if{' '}
          <M>{String.raw`\deg_C \sL \geq 0`}</M> for all integral curves <M>{String.raw`C`}</M> in{' '}
          <M>{String.raw`X`}</M>.
        </p>
        <p>
          (b) Show that if <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism, and{' '}
          <M>{String.raw`\sL`}</M> is a nef invertible sheaf on <M>{String.raw`Y`}</M>, then{' '}
          <M>{String.raw`\pi^* \sL`}</M> is nef on <M>{String.raw`X`}</M>. (Hint: Exercise 18.4.F will be
          needed.)
        </p>
        <p>
          (c) Show that <M>{String.raw`\sL`}</M> is nef if and only if <M>{String.raw`\sL`}</M> is nef on each
          of the irreducible components of <M>{String.raw`X`}</M>.
        </p>
        <p>
          (d) Show that if <M>{String.raw`\sL`}</M> and <M>{String.raw`\sL'`}</M> are nef, then{' '}
          <M>{String.raw`\sL \otimes \sL'`}</M> is nef. Thus the nef elements of <M>{String.raw`\Pic X`}</M>{' '}
          form a semigroup.
        </p>
        <p>(e) Show that ample invertible sheaves are nef.</p>
        <p>
          (f) Suppose <M>{String.raw`n \in \Z_{>0}`}</M>. Show that <M>{String.raw`\sL`}</M> is nef if and only
          if <M>{String.raw`\sL^{\otimes n}`}</M> is nef.
        </p>
      </Exercise>

      <Exercise num="18.4.W">
        <p>
          Define what it means for a <M>{String.raw`\Q`}</M>-line bundle to be nef. Show that the nef{' '}
          <M>{String.raw`\Q`}</M>-line bundles form a closed cone in <M>{String.raw`N^1_{\Q}(X)`}</M>. This is
          called the <strong>nef cone</strong>.
        </p>
      </Exercise>

      <Exercise num="18.4.X">
        <p>
          Describe the nef cones of <M>{String.raw`\P^2_k`}</M> and{' '}
          <M>{String.raw`\P^1_k \times_k \P^1_k`}</M>. (Notice in the latter case that the two boundaries of the
          cone correspond to linear series contracting one of the <M>{String.raw`\P^1`}</M>&rsquo;s. This is
          true in general: informally speaking, linear series corresponding to the boundaries of the cone give
          interesting contractions. Another example will be given in Exercise 20.2.F.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Stand inside the nef cone">
        <p>
          A line bundle on <M>{String.raw`\P^1 \times \P^1`}</M> is a pair of integers, and being nef just means
          both are non-negative. Walk to a wall of the cone and one of the two rulings acquires degree{' '}
          <M>{String.raw`0`}</M> — the linear series contracts it.
        </p>
        <NefConeWidget />
      </Expand>

      <p>
        It is a surprising fact that whether an invertible sheaf <M>{String.raw`\sL`}</M> on{' '}
        <M>{String.raw`X`}</M> is ample depends only on its class in{' '}
        <M>{String.raw`N^1_{\Q}(X)`}</M>, i.e., on how it intersects the curves in <M>{String.raw`X`}</M>.
        Because of this (as for any <M>{String.raw`n \in \Z_{\geq 0}`}</M>, <M>{String.raw`\sL`}</M> is ample if
        and only if <M>{String.raw`\sL^{\otimes n}`}</M> is ample, see Theorem 16.6.2), it makes sense to define
        when a <M>{String.raw`\Q`}</M>-line bundle is ample. Then by Exercise 16.6.H, the ample divisors form a
        cone in <M>{String.raw`N^1_{\Q}(X)`}</M>, necessarily contained in the nef cone by Exercise 18.4.V(e).
        It turns out that if <M>{String.raw`X`}</M> is projective, the ample divisors are precisely the interior
        of the nef cone. The new facts in this paragraph are a consequence of Kleiman&rsquo;s numerical
        criterion for ampleness, Theorem 20.4.6.
      </p>
    </Section>
  )
}
