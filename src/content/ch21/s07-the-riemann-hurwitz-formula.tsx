import {
  M, MD, EqTag, Section, Theorem, Proposition, Remark, Exercise, Proof,
  C, Expand, Fig, RunIn, Cite, Diagram,
} from '@/ui'
import {
  RamificationOrderWidget, RiemannHurwitzWidget, HurwitzBoundWidget, DiscriminantDegreeWidget,
} from './widgets'

export default function S217() {
  return (
    <Section num="21.7" title="The Riemann-Hurwitz Formula">
      <p>
        The <C id="riemann-hurwitz-formula">Riemann-Hurwitz formula</C> generalizes our calculation
        of the genus <M>{String.raw`g`}</M> of a double cover of <M>{String.raw`\P^1`}</M> branched
        at <M>{String.raw`2g+2`}</M> points, Theorem 19.5.1, to higher degree covers, and to higher
        genus target curves.
      </p>

      <p>
        <RunIn>21.7.1. Definition.</RunIn> A <C id="finite-morphism">finite morphism</C> between
        integral schemes <M>{String.raw`X \to Y`}</M> is said to be{' '}
        <b><C id="separable-morphism">separable</C></b> if it is{' '}
        <C id="dominant-morphism">dominant</C>, and the induced extension of{' '}
        <C id="function-field">function fields</C> <M>{String.raw`K(X)/K(Y)`}</M> is a separable
        extension. Similarly, a generically finite morphism is{' '}
        <b>generically separable</b> if it is dominant, and the induced extension of function fields
        is a separable extension. Note that finite morphisms of integral schemes are automatically
        separable in characteristic 0.
      </p>

      <Proposition num="21.7.2">
        <p>
          If <M>{String.raw`\pi\colon X \to Y`}</M> is a generically separable morphism of
          irreducible smooth varieties of the same dimension <M>{String.raw`n`}</M>, then the
          relative cotangent sequence (Theorem 21.2.25) is exact on the left as well:
        </p>
        <EqTag tag="21.7.2.1">{String.raw`0 \longrightarrow \pi^*\Omega_{Y/k} \xrightarrow{\ \varphi\ } \Omega_{X/k} \longrightarrow \Omega_{X/Y} \longrightarrow 0.`}</EqTag>
      </Proposition>

      <p>
        This is an example of left-exactness of the relative cotangent sequence in the presence of
        appropriate &ldquo;smoothness&rdquo;, see Remark 21.2.10.
      </p>

      <Proof>
        We must check that <M>{String.raw`\varphi`}</M> is injective. Now{' '}
        <M>{String.raw`\Omega_{Y/k}`}</M> is a rank <M>{String.raw`n`}</M> locally free sheaf on{' '}
        <M>{String.raw`Y`}</M>, so <M>{String.raw`\pi^*\Omega_{Y/k}`}</M> is a rank{' '}
        <M>{String.raw`n`}</M> locally free sheaf on <M>{String.raw`X`}</M>. A locally free sheaf on
        an integral scheme (such as <M>{String.raw`\pi^*\Omega_{Y/k}`}</M>) is{' '}
        <C id="torsion-free-module">torsion-free</C> (any section over any open set is nonzero at the
        generic point, see §13.5.5), so if a subsheaf of it (such as{' '}
        <M>{String.raw`\ker \varphi`}</M>) is nonzero, it is nonzero at the generic point. Thus to
        show the injectivity of <M>{String.raw`\varphi`}</M>, we need only check that{' '}
        <M>{String.raw`\varphi`}</M> is an inclusion at the generic point. We thus tensor with{' '}
        <M>{String.raw`\sO_\eta`}</M> where <M>{String.raw`\eta`}</M> is the generic point of{' '}
        <M>{String.raw`X`}</M>. Tensoring with <M>{String.raw`\sO_\eta`}</M> is an{' '}
        <C id="exact-functor">exact functor</C> (localization is exact, Exercise 1.6.F), and{' '}
        <M>{String.raw`\sO_\eta \tensor \Omega_{X/Y} = 0`}</M> (as{' '}
        <M>{String.raw`K(X)/K(Y)`}</M> is a separable extension by hypothesis, and{' '}
        <M>{String.raw`\Omega`}</M> for separable field extensions is 0 by Exercise 21.2.F(a)). Also,{' '}
        <M>{String.raw`\sO_\eta \tensor \pi^*\Omega_{Y/k}`}</M> and{' '}
        <M>{String.raw`\sO_\eta \tensor \Omega_{X/k}`}</M> are both{' '}
        <M>{String.raw`n`}</M>-dimensional <M>{String.raw`\sO_\eta`}</M>-vector spaces (they are the
        stalks of rank <M>{String.raw`n`}</M> locally free sheaves at the generic point). Thus by
        considering
        <MD>{String.raw`\sO_\eta \tensor \pi^*\Omega_{Y/k} \to \sO_\eta \tensor \Omega_{X/k} \to \sO_\eta \tensor \Omega_{X/Y} \to 0`}</MD>
        (which is{' '}
        <M>{String.raw`\sO_\eta^{\oplus n} \to \sO_\eta^{\oplus n} \to 0 \to 0`}</M>) we see that{' '}
        <M>{String.raw`\sO_\eta \tensor \pi^*\Omega_{Y/k} \to \sO_\eta \tensor \Omega_{X/k}`}</M> is
        injective, and thus that{' '}
        <M>{String.raw`\pi^*\Omega_{Y/k} \to \Omega_{X/k}`}</M> is injective.
      </Proof>

      <p>
        People not confined to characteristic 0 should note what goes wrong for non-separable
        morphisms. For example, suppose <M>{String.raw`k`}</M> is a field of characteristic{' '}
        <M>{String.raw`p`}</M>, and consider the map{' '}
        <M>{String.raw`\pi\colon \A^1_k = \Spec k[t] \to \A^1_k = \Spec k[u]`}</M> given by{' '}
        <M>{String.raw`u = t^p`}</M>. Then <M>{String.raw`\Omega_\pi`}</M> is the trivial invertible
        sheaf generated by <M>{String.raw`dt`}</M>. As another (similar but different) example, if{' '}
        <M>{String.raw`K = k(x)`}</M> and <M>{String.raw`K' = k(x^p)`}</M>, then the inclusion{' '}
        <M>{String.raw`K' \into K`}</M> induces{' '}
        <M>{String.raw`\pi\colon \Spec K[t] \to \Spec K'[t]`}</M>. Once again,{' '}
        <M>{String.raw`\Omega_\pi`}</M> is an invertible sheaf, generated by{' '}
        <M>{String.raw`dx`}</M> (which in this case is pulled back from{' '}
        <M>{String.raw`\Omega_{K/K'}`}</M> on <M>{String.raw`\Spec K`}</M>). In both of these cases,
        we have maps from one affine line to another, and there are vertical tangent vectors.
      </p>

      <Exercise num="21.7.A">
        If <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are smooth varieties of dimension{' '}
        <M>{String.raw`n`}</M>, and <M>{String.raw`\pi\colon X \to Y`}</M> is generically separable,
        show that the ramification locus is pure codimension 1, and has a natural interpretation as
        an effective <C id="divisor">divisor</C>, as follows. Interpret <M>{String.raw`\varphi`}</M>{' '}
        as an <M>{String.raw`n \times n`}</M> Jacobian matrix (12.1.6.1) in appropriate local
        coordinates, and hence interpret the locus where <M>{String.raw`\varphi`}</M> is not an
        isomorphism as (locally) the <C id="vanishing-scheme">vanishing scheme</C> of the determinant
        of an <M>{String.raw`n \times n`}</M> matrix. Hence the branch locus is also pure codimension
        1. Hence we use the terms <b><C id="ramification-divisor">ramification divisor</C></b> and{' '}
        <b>branch divisor</b>.
      </Exercise>

      <p>
        Before getting down to our case of interest, dimension 1, we begin with something (literally)
        small but fun. Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a surjective{' '}
        <M>{String.raw`k`}</M>-morphism from a smooth <M>{String.raw`k`}</M>-scheme that contracts a
        subset of codimension greater than 1. More precisely, suppose <M>{String.raw`\pi`}</M> is an
        isomorphism over an open subset of <M>{String.raw`Y`}</M>, from an open subset{' '}
        <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M> whose complement has codimension greater
        than 1. Then by Exercise 21.7.A, <M>{String.raw`Y`}</M> cannot be smooth. (
        <C id="small-resolution">Small resolutions</C>, to be defined in Exercise 22.4.N, are
        examples of such <M>{String.raw`\pi`}</M>. In particular, you can find an example there.)
      </p>

      <p>
        Suppose now that <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are dimension 1. Then the
        ramification locus is a finite set (<b>ramification points</b>) of{' '}
        <M>{String.raw`X`}</M>, and the branch locus is a finite set (<b>branch points</b>) of{' '}
        <M>{String.raw`Y`}</M>. (Figure 21.4 shows a morphism with two ramification points and one
        branch point.) Now assume that <M>{String.raw`k = \overline{k}`}</M>. We examine{' '}
        <M>{String.raw`\Omega_{X/Y}`}</M> near a point <M>{String.raw`p \in X`}</M>.
      </p>

      <Fig id="21.4" />

      <Expand kind="widget" title="Ramification index, tame and wild">
        <p>
          The figure shows two ramification points sitting over a single branch point, and the branch
          divisor picking up multiplicity 2. Locally every such point looks like{' '}
          <M>{String.raw`t \mapsto us^n`}</M>, and the single line{' '}
          <M>{String.raw`dt = n\,u\,s^{n-1}\,ds + s^n\,du`}</M> tells you everything: order{' '}
          <M>{String.raw`n-1`}</M> when the characteristic misses <M>{String.raw`n`}</M>, and at
          least <M>{String.raw`n`}</M> when it does not.
        </p>
        <RamificationOrderWidget />
      </Expand>

      <p>
        As motivation for what we will see, we note that in complex geometry, nonconstant maps from
        (complex) curves to curves may be written in appropriate local coordinates as{' '}
        <M>{String.raw`x \mapsto x^m = y`}</M>, from which we see that <M>{String.raw`dy`}</M> pulls
        back to <M>{String.raw`mx^{m-1}dx`}</M>, so <M>{String.raw`\Omega_{X/Y}`}</M> locally looks
        like functions times <M>{String.raw`dx`}</M> modulo multiples of{' '}
        <M>{String.raw`mx^{m-1}dx`}</M>.
      </p>

      <p>
        Consider now our map <M>{String.raw`\pi\colon X \to Y`}</M>, and fix{' '}
        <M>{String.raw`p \in X`}</M>, and <M>{String.raw`q = \pi(p)`}</M>. Because the construction of{' '}
        <M>{String.raw`\Omega`}</M> behaves well under base change (Theorem 21.2.27(b)), we may
        replace <M>{String.raw`Y`}</M> with <M>{String.raw`\Spec`}</M> of the local ring{' '}
        <M>{String.raw`\sO_{Y,q}`}</M> at <M>{String.raw`q`}</M>, i.e., we may assume{' '}
        <M>{String.raw`Y = \Spec B`}</M>, where <M>{String.raw`B`}</M> is a discrete valuation ring
        (as <M>{String.raw`Y`}</M> is a regular curve), with residue field{' '}
        <M>{String.raw`k = \overline{k}`}</M> corresponding to <M>{String.raw`q`}</M>. Then as{' '}
        <M>{String.raw`\pi`}</M> is finite, <M>{String.raw`X`}</M> is affine too. Similarly, as the
        construction of <M>{String.raw`\Omega`}</M> behaves well with respect to localization
        (Exercise 21.2.8), we may replace <M>{String.raw`X`}</M> by{' '}
        <M>{String.raw`\Spec \sO_{X,p}`}</M>, and thus assume{' '}
        <M>{String.raw`X = \Spec A`}</M>, where <M>{String.raw`A`}</M> is a discrete valuation ring,
        and <M>{String.raw`\pi`}</M> corresponds to <M>{String.raw`B \to A`}</M>, inducing an
        isomorphism of residue fields (with <M>{String.raw`k`}</M>).
      </p>

      <p>
        Suppose their uniformizers are <M>{String.raw`s`}</M> and <M>{String.raw`t`}</M>{' '}
        respectively, with <M>{String.raw`t \mapsto us^n`}</M> where <M>{String.raw`u`}</M> is an
        invertible element of <M>{String.raw`A`}</M>.
      </p>

      <Diagram
        nodes={[
          { id: 'X', at: [0, 0], label: 'X' },
          { id: 'A', at: [1, 0], label: 'A' },
          { id: 'usn', at: [2, 0], label: 'usⁿ' },
          { id: 'Y', at: [0, 1], label: 'Y' },
          { id: 'B', at: [1, 1], label: 'B' },
          { id: 't', at: [2, 1], label: 't' },
        ]}
        arrows={[
          { from: 'X', to: 'Y' },
          { from: 'B', to: 'A' },
          { from: 't', to: 'usn' },
        ]}
        cell={[110, 74]}
      />

      <p>
        Recall that the differentials of a discrete valuation ring over <M>{String.raw`k`}</M> are
        generated by <M>{String.raw`d`}</M> of the uniformizer (Exercise 21.4.D). Then
      </p>

      <MD>{String.raw`dt = d(us^n) = uns^{n-1}\,ds + s^n\,du.`}</MD>

      <p>
        This differential on <M>{String.raw`\Spec A`}</M> vanishes to order at least{' '}
        <M>{String.raw`n-1`}</M>, and precisely <M>{String.raw`n-1`}</M> if{' '}
        <M>{String.raw`n`}</M> is not divisible by the characteristic. The former case is called{' '}
        <b><C id="tame-ramification">tame ramification</C></b>, and the latter is called{' '}
        <b>wild ramification</b>. We call this order the{' '}
        <b>ramification order</b> at this point of <M>{String.raw`X`}</M>.
      </p>

      <Exercise num="21.7.B">
        Show that the degree of <M>{String.raw`\Omega_{X/Y}`}</M> at <M>{String.raw`p \in X`}</M> is
        precisely the ramification order of <M>{String.raw`\pi`}</M> at <M>{String.raw`p`}</M>. (The
        degree of a coherent sheaf on a curve was defined in §18.4.4. To do this exercise, you will
        have to explain why a coherent sheaf <M>{String.raw`\sF`}</M> supported on a finite set of
        points has a &ldquo;degree&rdquo; at each of these points, which sum to the total degree of{' '}
        <M>{String.raw`\sF`}</M>.)
      </Exercise>

      <Exercise num="21.7.C" title="interpreting the ramification divisor in terms of number of preimages">
        For this exercise, we take the base field <M>{String.raw`k`}</M> to be algebraically closed.
        Suppose all the ramification above <M>{String.raw`q \in Y`}</M> is tame (which is always true
        in characteristic 0). Show that the degree of the branch divisor at{' '}
        <M>{String.raw`q`}</M> is <M>{String.raw`\deg \pi - |\pi^{-1}(q)|`}</M>. Thus the
        multiplicity of the branch divisor counts the extent to which the number of preimages is less
        than the degree (see Figure 21.4).
      </Exercise>

      <Theorem num="21.7.3" title="the Riemann-Hurwitz formula">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a finite separable morphism of projective
          regular curves, of pure degree <M>{String.raw`n`}</M>. Let <M>{String.raw`R`}</M> be the
          ramification divisor. Then
        </p>
        <EqTag tag="21.7.3.1">{String.raw`2g(X) - 2 = n(2g(Y) - 2) + \deg R.`}</EqTag>
      </Theorem>

      <Exercise num="21.7.D">
        Prove the Riemann-Hurwitz formula. Hint: Apply the fact that degree is additive in exact
        sequences (Exercise 18.4.I) to (21.7.2.1). Recall that degrees of line bundles pull back well
        under finite morphisms of integral projective curves, Exercise 18.4.F. A torsion coherent
        sheaf on a reduced curve (such as <M>{String.raw`\Omega_\pi`}</M>) is supported in dimension 0
        (Exercise 13.7.G(b)), so <M>{String.raw`\chi(\Omega_\pi) = h^0(\Omega_\pi)`}</M>. Show that
        the degree of <M>{String.raw`R`}</M> as a divisor is the same as its degree in the sense of{' '}
        <M>{String.raw`h^0`}</M>.
      </Exercise>

      <Expand kind="widget" title="The ledger, with every entry adjustable">
        <p>
          Riemann-Hurwitz is a single equation with four quantities in it; fixing three determines
          the fourth. Drive the degree, the genus of the target, and the individual ramification
          indices, and watch <M>{String.raw`g(X)`}</M> respond. Notice that some settings give a
          non-integer answer — those covers simply do not exist.
        </p>
        <RiemannHurwitzWidget />
      </Expand>

      <p>Here are some applications of the Riemann-Hurwitz formula.</p>

      <p>
        <RunIn>21.7.4. Example.</RunIn> The degree of <M>{String.raw`R`}</M> is always even: any cover
        of a curve must be branched over an even number of points (counted with appropriate
        multiplicity).
      </p>

      <Exercise num="21.7.E" title="easy exercise">
        Show that there is no nonconstant map from a smooth projective irreducible genus 2 curve to a
        smooth projective irreducible genus 3 curve. (Hint: <M>{String.raw`\deg R \ge 0`}</M>.)
      </Exercise>

      <p>
        <RunIn>21.7.5. Example (“<M>{String.raw`\P^1_k`}</M> is simply connected”).</RunIn> If{' '}
        <M>{String.raw`k = \overline{k}`}</M>, the only connected unbranched finite separable cover of{' '}
        <M>{String.raw`\P^1_k`}</M> is the isomorphism, for the following reason. Suppose{' '}
        <M>{String.raw`X`}</M> is <C id="connected">connected</C> and{' '}
        <M>{String.raw`X \to \P^1_k`}</M> is unramified. Then <M>{String.raw`X`}</M> is a curve, and
        regular by Exercise 25.2.E(a). Applying the Riemann-Hurwitz theorem, using that the
        ramification divisor is 0, we have <M>{String.raw`2 - 2g_X = 2d`}</M> with{' '}
        <M>{String.raw`d \ge 1`}</M> and <M>{String.raw`g_X \ge 0`}</M>, from which{' '}
        <M>{String.raw`d = 1`}</M> and <M>{String.raw`g_X = 0`}</M>.
      </p>

      <Exercise num="21.7.F" title="“in characteristic 0, A¹_k is simply connected”">
        Show that if <M>{String.raw`k = \overline{k}`}</M> has characteristic 0, the only connected
        unbranched cover of <M>{String.raw`\A^1_k`}</M> is itself. (Aside: in characteristic{' '}
        <M>{String.raw`p`}</M>, this needn&rsquo;t hold;{' '}
        <M>{String.raw`\Spec k[x,y]/(y^p - y - x) \to \Spec k[x]`}</M> is such a map, as you can show
        yourself. Once the theory of the algebraic{' '}
        <C id="fundamental-group">fundamental group</C> is developed, this translates to:
        &ldquo;<M>{String.raw`\A^1`}</M> is not simply connected in characteristic{' '}
        <M>{String.raw`p`}</M>.&rdquo; This cover is an example of an{' '}
        <C id="artin-schreier-cover">Artin-Schreier cover</C>. Fun fact: the group{' '}
        <M>{String.raw`\Z/p`}</M> acts on this cover via the map{' '}
        <M>{String.raw`y \mapsto y + 1`}</M>. This is an example of a{' '}
        <C id="galois-extension">Galois cover</C>; you can check that the extension of function
        fields is Galois.)
      </Exercise>

      <Exercise num="21.7.G" title="unimportant exercise">
        Extend Example 21.7.5 and Exercise 21.7.F, by removing the{' '}
        <M>{String.raw`k = \overline{k}`}</M> hypothesis, and changing &ldquo;connected&rdquo; to
        &ldquo;geometrically connected&rdquo;.
      </Exercise>

      <p>
        <RunIn>21.7.6. Example: Lüroth&rsquo;s Theorem.</RunIn> Continuing the notation of
        Theorem 21.7.3, suppose <M>{String.raw`g(X) = 0`}</M>. Then from the Riemann-Hurwitz formula
        (21.7.3.1), <M>{String.raw`g(Y) = 0`}</M>. (Otherwise, if <M>{String.raw`g(Y)`}</M> were at
        least 1, then the right side of the Riemann-Hurwitz formula would be non-negative, and thus
        couldn&rsquo;t be <M>{String.raw`-2`}</M>, which is the left side.) Informally: the only maps
        from a genus 0 curve to a curve of positive genus are the constant maps. This has a nonobvious
        algebraic consequence, by our identification of covers of curves with field extensions
        (Theorem 17.4.3): all subfields of <M>{String.raw`k(x)`}</M> containing{' '}
        <M>{String.raw`k`}</M> are of the form <M>{String.raw`k(y)`}</M> where{' '}
        <M>{String.raw`y = f(x)`}</M> for some <M>{String.raw`f \in k(x)`}</M>.
      </p>

      <Diagram
        nodes={[
          { id: 'kx', at: [0, 0], label: 'k(x)' },
          { id: 'P1', at: [1, 0], label: 'P¹' },
          { id: 'KC', at: [0, 1], label: 'K(C)' },
          { id: 'C', at: [1, 1], label: 'C = P¹' },
        ]}
        arrows={[
          { from: 'KC', to: 'kx' },
          { from: 'P1', to: 'C' },
        ]}
        cell={[130, 74]}
      />

      <p>
        (It turns out that the hypotheses <M>{String.raw`\operatorname{char} k = 0`}</M> and{' '}
        <M>{String.raw`k = \overline{k}`}</M> are not necessary.) This is{' '}
        <C id="luroth-theorem">Lüroth&rsquo;s Theorem</C>.
      </p>

      <Exercise num="21.7.H">
        Use Lüroth&rsquo;s Theorem to give new geometric solutions to Exercises 6.5.J and 6.5.L.
        (These arguments will be less ad hoc, and more suitable for generalization, than the algebraic
        solutions suggested in the hints to those exercises.)
      </Exercise>

      <Exercise num="21.7.I" star={1} title="geometric genus equals topological genus">
        This exercise is intended for those with some complex background, who know that the
        Riemann-Hurwitz formula holds in the complex analytic category. Suppose{' '}
        <M>{String.raw`C`}</M> is an irreducible regular projective complex curve. Show that there is
        an algebraic nonconstant map <M>{String.raw`\pi\colon C \to \P^1_\C`}</M>. Describe the
        corresponding map of <C id="riemann-surface">Riemann surfaces</C>. Use the Riemann-Hurwitz
        formula to show that the algebraic notion of genus (as computed using the branched cover{' '}
        <M>{String.raw`\pi`}</M>) agrees with the topological notion of genus (using the same
        branched cover). (Recall that assuming Miracle 18.5.2 — that the canonical bundle is
        Serre-dualizing — we know that the geometric genus equals the arithmetic genus,
        Exercise 21.5.C.)
      </Exercise>

      <Exercise num="21.7.J" title="unimportant exercise">
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a dominant morphism of regular curves, and{' '}
        <M>{String.raw`R`}</M> is the ramification divisor of <M>{String.raw`\pi`}</M>. Show that{' '}
        <M>{String.raw`\Omega_X(-R) \iso \pi^*\Omega_Y`}</M>. (This exercise is geometrically
        pleasant, but we won&rsquo;t use it.) Hint: This says that we can interpret the invertible
        sheaf <M>{String.raw`\pi^*\Omega_Y`}</M> over an open set <M>{String.raw`U`}</M> of{' '}
        <M>{String.raw`X`}</M> as precisely those differentials on <M>{String.raw`U`}</M> vanishing
        along the ramification divisor.
      </Exercise>

      <p>
        <RunIn>
          21.7.7. Informal example: The degree of the discriminant of degree{' '}
          <M>{String.raw`d`}</M> polynomials in one variable.
        </RunIn>{' '}
        You may be aware that there is a degree <M>{String.raw`2d-2`}</M> polynomial in the
        coefficients <M>{String.raw`a_d, \ldots, a_0`}</M> of the degree <M>{String.raw`d`}</M>{' '}
        polynomial
      </p>

      <MD>{String.raw`f(x) = a_dx^d + a_{d-1}x^{d-1} + \cdots + a_0 = 0`}</MD>

      <p>
        that vanishes precisely when <M>{String.raw`f(x)`}</M> has a multiple root. For example, when{' '}
        <M>{String.raw`d = 2`}</M>, the <C id="discriminant-ideal">discriminant</C> is{' '}
        <M>{String.raw`a_1^2 - 4a_0a_2`}</M>. We can &ldquo;compute&rdquo; this degree{' '}
        <M>{String.raw`2d-2`}</M> using the Riemann-Hurwitz formula as follows. (You should try to
        make sense of the following informal and imprecise discussion.) We work over an algebraically
        closed field <M>{String.raw`k`}</M> of characteristic 0 for the sake of simplicity. If we take
        two general degree <M>{String.raw`d`}</M> polynomials, <M>{String.raw`g(x)`}</M> and{' '}
        <M>{String.raw`h(x)`}</M>, the degree of the discriminant &ldquo;should be&rdquo; the number
        of <M>{String.raw`\lambda \in k`}</M> for which{' '}
        <M>{String.raw`g(x) - \lambda h(x)`}</M> has a double root. Consider the morphism{' '}
        <M>{String.raw`\P^1 \to \P^1`}</M> given by{' '}
        <M>{String.raw`x \mapsto [g(x), h(x)]`}</M>. (Here we use &ldquo;affine coordinates&rdquo; on
        the source <M>{String.raw`\P^1`}</M>: by <M>{String.raw`x`}</M> we mean{' '}
        <M>{String.raw`[x,1]`}</M>.) Then this morphism has degree <M>{String.raw`d`}</M>. A
        ramification point <M>{String.raw`a`}</M> mapping to the branch point{' '}
        <M>{String.raw`[\lambda, 1]`}</M> in the target <M>{String.raw`\P^1`}</M> corresponds to{' '}
        <M>{String.raw`a`}</M> being a double root of{' '}
        <M>{String.raw`g(x) - \lambda h(x)`}</M>. Thus the number of branch points should be the
        desired degree of the discriminant. By the Riemann-Hurwitz formula there are{' '}
        <M>{String.raw`2d-2`}</M> branch points (admittedly, with multiplicity). It is possible to
        turn this into a proof, and it is interesting to do so.
      </p>

      <Expand kind="widget" title="Reading 2d − 2 off the formula">
        <p>
          A pencil of degree <M>{String.raw`d`}</M> polynomials is a degree{' '}
          <M>{String.raw`d`}</M> map <M>{String.raw`\P^1 \to \P^1`}</M>, and a double root is a
          ramification point. Both curves have genus <M>{String.raw`0`}</M>, so the formula reads{' '}
          <M>{String.raw`-2 = -2d + \deg R`}</M> and the answer falls out.
        </p>
        <DiscriminantDegreeWidget />
      </Expand>

      <p>
        <RunIn>21.7.8. Bounds on automorphism groups of curves.</RunIn>
      </p>

      <p>
        It is a nontrivial fact that irreducible smooth projective curves of genus{' '}
        <M>{String.raw`g \ge 2`}</M> have finite <C id="automorphism">automorphism groups</C>. (See{' '}
        <Cite k="FK" at="§5.1" /> for a proof over <M>{String.raw`\C`}</M>. See{' '}
        <Cite k="Schm" /> for the first proof in arbitrary characteristic, although better approaches
        are now available.) Granting this fact, we can show that in characteristic 0, the
        automorphism group has order at most <M>{String.raw`84(g-1)`}</M> (Hurwitz&rsquo;s
        Automorphisms Theorem), as follows.
      </p>

      <p>
        Suppose <M>{String.raw`C`}</M> is an irreducible smooth projective curve over an algebraically
        closed field <M>{String.raw`k = \overline{k}`}</M> of characteristic 0, of genus{' '}
        <M>{String.raw`g \ge 2`}</M>. Suppose that <M>{String.raw`G`}</M> is a finite{' '}
        <C id="group">group</C> of automorphisms of <M>{String.raw`C`}</M>. We now show that{' '}
        <M>{String.raw`|G| \le 84(g-1)`}</M>. (The case where <M>{String.raw`k`}</M> is not
        algebraically closed is quickly dispatched by base-changing to{' '}
        <M>{String.raw`\overline{k}`}</M>.)
      </p>

      <Exercise num="21.7.K">
        <p>
          (a) Let <M>{String.raw`C'`}</M> be the smooth projective curve corresponding to the field
          extension <M>{String.raw`K(C)^G`}</M> of <M>{String.raw`k`}</M> (via Theorem 17.4.3). (
          <M>{String.raw`K(C)^G`}</M> means the <M>{String.raw`G`}</M>-invariants of{' '}
          <M>{String.raw`K(C)`}</M>.) Describe a morphism{' '}
          <M>{String.raw`\pi\colon C \to C'`}</M> of degree <M>{String.raw`|G|`}</M>, as well as a
          faithful <M>{String.raw`G`}</M>-action on <M>{String.raw`C`}</M> that commutes with{' '}
          <M>{String.raw`\pi`}</M>.
        </p>
        <p>
          (b) Show that above each branch point of <M>{String.raw`\pi`}</M>, the preimages are all
          ramified to the same order (as <M>{String.raw`G`}</M> acts transitively on them). Suppose
          there are <M>{String.raw`n`}</M> branch points and the <M>{String.raw`i`}</M>th one has
          ramification <M>{String.raw`r_i`}</M> (each <M>{String.raw`|G|/r_i`}</M> times).
        </p>
        <p>(c) Use the Riemann-Hurwitz formula to show that</p>
        <MD>{String.raw`(2g - 2) = |G|\left(2g(C') - 2 + \sum_{i=1}^n \frac{r_i - 1}{r_i}\right)`}</MD>
      </Exercise>

      <p>To maximize <M>{String.raw`|G|`}</M>, we wish to minimize</p>

      <EqTag tag="21.7.8.1">{String.raw`2g(C') - 2 + \sum_{i=1}^n \frac{r_i - 1}{r_i}`}</EqTag>

      <p>
        subject to (21.7.8.1) being positive. Note that <M>{String.raw`1/42`}</M> is possible: take{' '}
        <M>{String.raw`g(C') = 0`}</M>, <M>{String.raw`n = 3`}</M>, and{' '}
        <M>{String.raw`(r_1, r_2, r_3) = (2,3,7)`}</M>.
      </p>

      <Expand kind="widget" title="Hunting for the smallest positive value">
        <p>
          The whole of Exercises 21.7.L and 21.7.M is an optimisation over a discrete set. Try to
          beat <M>{String.raw`1/42`}</M>: raise the genus of <M>{String.raw`C'`}</M>, add branch
          points, push the <M>{String.raw`r_i`}</M> up or down. Every configuration either gives a
          value at least <M>{String.raw`1/42`}</M> or drops to zero or below, where the bound is
          vacuous.
        </p>
        <HurwitzBoundWidget />
      </Expand>

      <Exercise num="21.7.L">
        <p>
          Show that you can&rsquo;t do better than <M>{String.raw`1/42`}</M> by considering the
          following cases separately:
        </p>
        <p>(a) <M>{String.raw`g(C') > 1`}</M>,</p>
        <p>(b) <M>{String.raw`g(C') = 1`}</M>,</p>
        <p>(c) <M>{String.raw`g(C') = 0`}</M> and <M>{String.raw`n \ge 5`}</M>,</p>
        <p>(d) <M>{String.raw`g(C') = 0`}</M> and <M>{String.raw`n = 4`}</M>, and</p>
        <p>(e) <M>{String.raw`g(C') = 0`}</M> and <M>{String.raw`n = 3`}</M>.</p>
      </Exercise>

      <Exercise num="21.7.M">
        Use the fact that (21.7.8.1) is at least <M>{String.raw`1/42`}</M> to prove the result.
      </Exercise>

      <Remark num="21.7.9">
        In positive characteristic, there can be many more automorphisms. For example,{' '}
        <Cite k="Stic" />, in characteristic <M>{String.raw`p`}</M>, if{' '}
        <M>{String.raw`p^n`}</M> is a prime power that is not 2, then the{' '}
        <C id="completion">completion</C> of the affine curve{' '}
        <M>{String.raw`y^{p^n} = x + x^{p^n+1}`}</M> has genus{' '}
        <M>{String.raw`g = p^n(p^n-1)/2`}</M> and automorphism group of order{' '}
        <M>{String.raw`p^{3n}(p^{3n}+1)(p^{2n}-1)`}</M>.
      </Remark>
    </Section>
  )
}
