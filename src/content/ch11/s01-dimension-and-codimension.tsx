import {
  Section, M, MD, EqTag, C, Expand, Fig, Lemma, Exercise, Remark, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  KrullChainWidget, CodimensionFigureWidget, NagataInfiniteWidget, ReducibleDimensionWidget,
} from './widgets'

export default function S11_1() {
  return (
    <Section num="11.1" title="Dimension and codimension">
      <blockquote className="border-l-2 border-stone-300 pl-4 italic text-stone-700">
        <p>
          Everyone knows what a curve is, until he has studied enough mathematics to become
          confused ...
        </p>
        <p className="text-[13.5px] text-stone-600">
          — F. Klein, <Cite k="RS" at="p. 90" />
        </p>
      </blockquote>

      <p>
        At this point, you know a fair bit about <C id="scheme">schemes</C>, but there are some
        fundamental notions you cannot yet define. In particular, you cannot use the phrase
        “smooth surface”, as it involves the notion of dimension and of{' '}
        <C id="smoothness">smoothness</C>. You may be surprised that we have gotten so far
        without using these ideas. You may also be disturbed to find that these notions can be
        subtle, but you should keep in mind that they are subtle in all parts of mathematics.
      </p>

      <p>
        In this chapter, we will address the first notion, that of dimension of schemes. This
        should agree with, and generalize, our geometric intuition. Although we think of
        dimension as a basic notion in geometry, it is a slippery concept, as it is throughout
        mathematics. Even in linear algebra, the definition of dimension of a vector space is
        surprising the first time you see it, even though it quickly becomes second nature. The
        definition of dimension for <C id="manifold">manifolds</C> is equally nontrivial. For
        example, how do we know that there isn’t an isomorphism between some 2-dimensional
        manifold and some 3-dimensional manifold? Your answer will likely use{' '}
        <C id="topological-space">topology</C>, and hence you should not be surprised that the
        notion of dimension is often quite topological in nature.
      </p>

      <p>
        A caution for those thinking over the complex numbers: our dimensions will be algebraic,
        and hence half that of the “real” picture. For example, we will see very shortly that{' '}
        <C id="affine-space"><M>{String.raw`\A^1_\C`}</M></C>, which you may picture as the
        complex numbers (plus one <C id="generic-point">generic point</C>), has dimension 1.
      </p>

      <p>
        <RunIn>11.1.1.</RunIn> <em>Definition(s): dimension.</em> Surprisingly, the right
        definition is purely topological — it just depends on the{' '}
        <C id="topological-space">topological space</C>, and not on the{' '}
        <C id="structure-sheaf">structure sheaf</C>. We define the <strong>dimension</strong> of
        a topological space <M>{String.raw`X`}</M> (denoted <M>{String.raw`\dim X`}</M>) as the
        supremum of lengths of chains of closed <C id="irreducible">irreducible</C> sets,
        starting the indexing of the closed irreducible sets with <M>{String.raw`0`}</M>. (The
        dimension may be infinite.) Scholars of the empty set can take the dimension of the
        empty set to be <M>{String.raw`-\infty`}</M>. (An analogy from linear algebra: the
        dimension of a vector space is the supremum of the length of chains of subspaces.)
        Define the <strong>dimension</strong> of a <C id="ring">ring</C> as the supremum of the
        lengths of the chains of nested <C id="prime-ideal">prime ideals</C> (where indexing
        starts at zero). These two definitions of dimension are sometimes called{' '}
        <strong><C id="krull-dimension">Krull dimension</C></strong>. (You might think a{' '}
        <C id="noetherian-ring">Noetherian ring</C> has finite dimension because all chains of
        prime ideals are finite, but this isn’t necessarily true — see Exercise 11.1.K.)
      </p>

      <Expand kind="widget" title="Build a chain of primes and read off the dimension">
        <p>
          The definition is a supremum over chains, which sounds unusable until you realise that
          for the rings we actually meet you can write the longest chain down. Notice the
          off-by-one: a chain with <M>{String.raw`n+1`}</M> primes has length{' '}
          <M>{String.raw`n`}</M>, so <M>{String.raw`\Spec`}</M> of a field — one prime — has
          dimension <M>{String.raw`0`}</M>, not <M>{String.raw`1`}</M>.
        </p>
        <KrullChainWidget />
      </Expand>

      <Exercise num="11.1.A" title="easy">
        <p>
          Show that <M>{String.raw`\dim \Spec A = \dim A`}</M>. (Hint: Exercise 3.7.E gives a
          bijection between irreducible closed subsets of <M>{String.raw`\Spec A`}</M> and prime
          ideals of <M>{String.raw`A`}</M>. It is “inclusion-reversing”.)
        </p>
      </Exercise>

      <p>
        The homeomorphism between <M>{String.raw`\Spec A`}</M> and{' '}
        <M>{String.raw`\Spec A/\mathfrak{N}(A)`}</M> (§3.4.5: the{' '}
        <C id="zariski-topology">Zariski topology</C> disregards{' '}
        <C id="nilpotent">nilpotents</C>) implies that{' '}
        <M>{String.raw`\dim \Spec A = \dim \Spec A/\mathfrak{N}(A)`}</M>.
      </p>

      <p>
        <RunIn>11.1.2.</RunIn> <em>Examples.</em> We have identified all the prime ideals of{' '}
        <M>{String.raw`k[t]`}</M> (they are <M>{String.raw`0`}</M>, and{' '}
        <M>{String.raw`(f(t))`}</M> for irreducible polynomials <M>{String.raw`f(t)`}</M>),{' '}
        <M>{String.raw`\Z`}</M> (<M>{String.raw`(0)`}</M> and <M>{String.raw`(p)`}</M>),{' '}
        <M>{String.raw`k`}</M> (only <M>{String.raw`(0)`}</M>), and{' '}
        <M>{String.raw`k[x]/(x^2)`}</M> (only <M>{String.raw`(x)`}</M>), so we can quickly check
        that <M>{String.raw`\dim \A^1_k = \dim \Spec \Z = 1`}</M>,{' '}
        <M>{String.raw`\dim \Spec k = 0`}</M>, <M>{String.raw`\dim \Spec k[x]/(x^2) = 0`}</M>.
      </p>

      <p>
        <RunIn>11.1.3.</RunIn> We must be careful with the notion of dimension for reducible
        spaces. If <M>{String.raw`Z`}</M> is the union of two closed subsets{' '}
        <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>, then{' '}
        <M>{String.raw`\dim Z = \max(\dim X, \dim Y)`}</M>. Thus dimension is not a “local”
        characteristic of a space. This sometimes bothers us, so we try to only talk about
        dimensions of irreducible topological spaces. We say a topological space is{' '}
        <strong><C id="equidimensional">equidimensional</C></strong> or{' '}
        <strong>pure dimensional</strong> (resp. <strong>equidimensional of dimension</strong>{' '}
        <M>{String.raw`n`}</M> or <strong>pure dimension</strong> <M>{String.raw`n`}</M>) if
        each of its <C id="irreducible-component">irreducible components</C> has the same
        dimension (resp. they are all of dimension <M>{String.raw`n`}</M>). An equidimensional
        dimension 1 (resp. 2, <M>{String.raw`n`}</M>) topological space is said to be a{' '}
        <strong>curve</strong> (resp. <strong>surface</strong>,{' '}
        <strong><M>{String.raw`n`}</M>-fold</strong>).
      </p>

      <Expand kind="widget" title="Why dimension is not a local invariant">
        <p>
          Assemble a space out of pieces and watch the single number{' '}
          <M>{String.raw`\dim`}</M> report only the largest one. A point sitting on its own
          beside a surface is a point of a 2-dimensional space, which is why the codimension of
          that point is a useless <M>{String.raw`\dim X - \dim Y = 2`}</M> and why §11.1.4 has to
          define codimension a different way.
        </p>
        <ReducibleDimensionWidget />
      </Expand>

      <Exercise num="11.1.B">
        <p>
          Show that a scheme has dimension <M>{String.raw`n`}</M> if and only if it admits an
          open cover by <C id="affine-open">affine open subsets</C> of dimension at most{' '}
          <M>{String.raw`n`}</M>, where equality is achieved for some affine open subset. Hint:
          You may find it helpful, here and later, to show the following. For any topological
          space <M>{String.raw`X`}</M> and open subset <M>{String.raw`U \subset X`}</M>, there
          is a bijection between irreducible closed subsets of <M>{String.raw`U`}</M>, and
          irreducible closed subsets of <M>{String.raw`X`}</M> that meet <M>{String.raw`U`}</M>.
        </p>
      </Exercise>

      <Exercise num="11.1.C" title="easy">
        <p>
          Show that a <C id="noetherian-scheme">Noetherian scheme</C> of dimension 0 has a
          finite number of points.
        </p>
      </Exercise>

      <Exercise num="11.1.D" title="fibers of integral morphisms, promised in §7.3.11">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is an{' '}
          <C id="integral-morphism">integral morphism</C>. Show that every (nonempty){' '}
          <C id="fiber">fiber</C> of <M>{String.raw`\pi`}</M> has dimension 0. Hint: As integral
          morphisms are preserved by <C id="base-change">base change</C>, we assume that{' '}
          <M>{String.raw`Y = \Spec k`}</M>. Hence we must show that if{' '}
          <M>{String.raw`\varphi\colon k \to A`}</M> is an{' '}
          <C id="integral-extension">integral extension</C>, then{' '}
          <M>{String.raw`\dim A = 0`}</M>. Outline of proof: Suppose{' '}
          <M>{String.raw`\fp \subset \fm`}</M> are two prime ideals of{' '}
          <M>{String.raw`A`}</M>. Mod out by <M>{String.raw`\fp`}</M>, so we can assume that{' '}
          <M>{String.raw`A`}</M> is an <C id="integral-domain">integral domain</C>. I claim that
          any nonzero element is invertible: Say <M>{String.raw`x \in A`}</M>, and{' '}
          <M>{String.raw`x \neq 0`}</M>. Then the minimal monic polynomial for{' '}
          <M>{String.raw`x`}</M> has nonzero constant term. But then <M>{String.raw`x`}</M> is
          invertible — recall the coefficients are in a <C id="field">field</C>.
        </p>
      </Exercise>

      <Exercise num="11.1.E" title="important">
        <p>
          Show that if <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M> corresponds to an
          integral <em>extension</em> of rings, then{' '}
          <M>{String.raw`\dim \Spec A = \dim \Spec B`}</M>. Hint: show that a chain of prime
          ideals downstairs gives a chain upstairs of the same length, by the{' '}
          <C id="going-up-theorem">Going-Up Theorem</C> (Exercise 7.2.F). Conversely, a chain
          upstairs gives a chain downstairs. Use Exercise 11.1.D to show that no two elements of
          the chain upstairs go to the same element{' '}
          <M>{String.raw`[\fq] \in \Spec B`}</M> of the chain downstairs.
        </p>
      </Exercise>

      <Exercise num="11.1.F">
        <p>
          Show that if <M>{String.raw`\nu\colon \widetilde X \to X`}</M> is the{' '}
          <C id="normalization">normalization</C> of a scheme (possibly in a finite extension of
          fields), then <M>{String.raw`\dim \widetilde X = \dim X`}</M>. Feel free to assume
          that <M>{String.raw`X`}</M> is integral for convenience.
        </p>
      </Exercise>

      <Exercise num="11.1.G">
        <p>
          Suppose <M>{String.raw`X`}</M> is an affine <M>{String.raw`k`}</M>-scheme, and{' '}
          <M>{String.raw`K/k`}</M> is an <em>algebraic</em>{' '}
          <C id="field-extension">field extension</C>.
        </p>
        <p>
          (a) Suppose <M>{String.raw`X`}</M> has pure dimension <M>{String.raw`n`}</M>. Show
          that <M>{String.raw`X_K := X \times_k K`}</M> has pure dimension{' '}
          <M>{String.raw`n`}</M>. (See Exercise 24.5.F for a generalization, which for example
          removes the affine hypothesis. Also, see Exercise 11.2.J and Remark 11.2.16 for the
          fate of possible generalizations to arbitrary field extensions.) Hint: If{' '}
          <M>{String.raw`X = \Spec A`}</M>, reduce to the case where <M>{String.raw`A`}</M> is
          an integral domain. An irreducible component of <M>{String.raw`X'`}</M> corresponds to
          a minimal prime <M>{String.raw`\fp`}</M> of{' '}
          <M>{String.raw`A' := A \otimes_k K`}</M>. Suppose{' '}
          <M>{String.raw`a \in \ker(A \to A'/\fp)`}</M>. Show that{' '}
          <M>{String.raw`a = 0`}</M>, using the fact that <M>{String.raw`a`}</M> lies in a
          minimal prime <M>{String.raw`\fp`}</M> of <M>{String.raw`A'`}</M> (and is hence a
          zerodivisor, by Remark 5.5.12), and <M>{String.raw`A'`}</M> is a free{' '}
          <M>{String.raw`A`}</M>-<C id="module">module</C> (so multiplication in{' '}
          <M>{String.raw`A'`}</M> by <M>{String.raw`a \in A`}</M> is injective if{' '}
          <M>{String.raw`a`}</M> is nonzero). Thus <M>{String.raw`A \to A'/\fp`}</M> is
          injective. Then use Exercise 11.1.E.
        </p>
        <p>
          (b) Prove the converse to (a): show that if <M>{String.raw`X_K`}</M> has pure
          dimension <M>{String.raw`n`}</M>, then <M>{String.raw`X`}</M> has pure dimension{' '}
          <M>{String.raw`n`}</M>.
        </p>
      </Exercise>

      <Exercise num="11.1.H">
        <p>
          Show that <M>{String.raw`\dim \Z[x] = 2`}</M>. (Hint: The prime ideals of{' '}
          <M>{String.raw`\Z[x]`}</M> were implicitly determined in Exercise 3.2.Q.)
        </p>
      </Exercise>

      <p>
        <RunIn>11.1.4. Codimension.</RunIn> Because dimension behaves oddly for disjoint unions,
        we need some care when defining codimension, and in using the phrase. For example, if{' '}
        <M>{String.raw`Y`}</M> is a closed subset of <M>{String.raw`X`}</M>, we might define the
        codimension to be <M>{String.raw`\dim X - \dim Y`}</M>, but this behaves badly. For
        example, if <M>{String.raw`X`}</M> is the disjoint union of a point{' '}
        <M>{String.raw`Y`}</M> and a curve <M>{String.raw`Z`}</M>, then{' '}
        <M>{String.raw`\dim X - \dim Y = 1`}</M>, but this has nothing to do with the local
        behavior of <M>{String.raw`X`}</M> near <M>{String.raw`Y`}</M>.
      </p>

      <p>
        A better definition is as follows. In order to avoid excessive pathology, we define the
        codimension of <M>{String.raw`Y`}</M> in <M>{String.raw`X`}</M>{' '}
        <em>only when <M>{String.raw`Y`}</M> is irreducible</em>. (Use extreme caution when
        using this word in any other setting.) Define the{' '}
        <strong><C id="codimension">codimension of an irreducible subset</C></strong>{' '}
        <M>{String.raw`Y \subset X`}</M> of a topological space as the supremum of lengths of{' '}
        <em>increasing</em> chains of irreducible closed subsets starting with{' '}
        <M>{String.raw`\overline{Y}`}</M> (where indexing starts at 0 — recall that the{' '}
        <C id="closure">closure</C> of an irreducible set is irreducible, Exercise 3.6.B(b)). In
        particular, the <strong>codimension of a point</strong> is the codimension of its
        closure. The codimension of <M>{String.raw`Y`}</M> in <M>{String.raw`X`}</M> is denoted
        by <M>{String.raw`\codim_X Y`}</M>.
      </p>

      <p>
        We say that a prime ideal <M>{String.raw`\fp`}</M> in a ring has{' '}
        <strong>codimension</strong> equal to the supremum of lengths of the chains of
        decreasing prime ideals starting at <M>{String.raw`\fp`}</M>, with indexing starting at
        0. Thus in an integral domain, the ideal <M>{String.raw`(0)`}</M> has codimension 0; and
        in <M>{String.raw`\Z`}</M>, the ideal <M>{String.raw`(23)`}</M> has codimension 1. Note
        that the codimension of the prime ideal <M>{String.raw`\fp`}</M> in{' '}
        <M>{String.raw`A`}</M> is <M>{String.raw`\dim A_\fp`}</M> (see §3.2.8). (This notion is
        often called <strong><C id="height">height</C></strong>.) Thus the codimension of{' '}
        <M>{String.raw`\fp`}</M> in <M>{String.raw`A`}</M> is the codimension of{' '}
        <M>{String.raw`[\fp]`}</M> in <M>{String.raw`\Spec A`}</M>.
      </p>

      <p>
        (Continuing an analogy with linear algebra: the codimension of a vector subspace{' '}
        <M>{String.raw`Y \subset X`}</M> is the supremum of lengths of increasing chains of
        subspaces starting with <M>{String.raw`Y`}</M>. This is a better definition than{' '}
        <M>{String.raw`\dim X - \dim Y`}</M>, because it works even when{' '}
        <M>{String.raw`\dim X = \infty`}</M>. You might prefer to define{' '}
        <M>{String.raw`\codim_X Y`}</M> as <M>{String.raw`\dim(X/Y)`}</M>; that is analogous to
        defining the codimension of <M>{String.raw`\fp`}</M> in <M>{String.raw`A`}</M> as the
        dimension of <M>{String.raw`A_\fp`}</M> — see the previous paragraph.)
      </p>

      <Exercise num="11.1.I">
        <p>
          Show that if <M>{String.raw`Y`}</M> is an irreducible closed subset of a scheme{' '}
          <M>{String.raw`X`}</M>, and <M>{String.raw`\eta`}</M> is the generic point of{' '}
          <M>{String.raw`Y`}</M>, then the codimension of <M>{String.raw`Y`}</M> is the
          dimension of the <C id="local-ring">local ring</C>{' '}
          <M>{String.raw`\sO_{X,\eta}`}</M>.
        </p>
      </Exercise>

      <p>
        Notice that <M>{String.raw`Y`}</M> is codimension 0 in <M>{String.raw`X`}</M> if it is
        an irreducible component of <M>{String.raw`X`}</M>. Similarly,{' '}
        <M>{String.raw`Y`}</M> is codimension 1 if it is not an irreducible component, and for
        every irreducible component <M>{String.raw`Y'`}</M> it is contained in, there is no
        irreducible subset strictly between <M>{String.raw`Y`}</M> and{' '}
        <M>{String.raw`Y'`}</M>. (See Figure 11.1 for examples.) A closed subset all of whose
        irreducible components are codimension 1 in some ambient space <M>{String.raw`X`}</M> is
        said to be a <strong><C id="hypersurface">hypersurface</C></strong> in{' '}
        <M>{String.raw`X`}</M>.
      </p>

      <Fig id="11.1" />

      <Expand kind="widget" title="Turn the figure over: dimension down, codimension up">
        <p>
          The picture is deliberately reducible. Dimension counts how far you can descend
          <em> below</em> a subset; codimension counts how far you can ascend <em>above</em> it.
          The point <M>{String.raw`q`}</M> is the interesting one: it has codimension 2 measured
          through the plane, and yet the only thing strictly between it and the component{' '}
          <M>{String.raw`C`}</M> is nothing at all.
        </p>
        <CodimensionFigureWidget />
      </Expand>

      <Exercise num="11.1.J" title="easy">
        <p>
          If <M>{String.raw`Y`}</M> is an irreducible closed subset of a scheme{' '}
          <M>{String.raw`X`}</M>, show that
        </p>
        <EqTag tag="11.1.4.1">{String.raw`\codim_X Y + \dim Y \le \dim X.`}</EqTag>
      </Exercise>

      <p>
        We will soon see that equality always holds if <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> are <C id="variety">varieties</C> (
        <Ref to="/ch11#n11.2.9">Theorem 11.2.9</Ref>), but equality doesn’t hold in general
        (§11.3.9).
      </p>

      <p>
        <em>Warning.</em> The notion of codimension still can behave slightly oddly. For
        example, consider Figure 11.1. (You should think of this as an intuitive sketch.) Here
        the total space <M>{String.raw`X`}</M> has dimension 2, but point{' '}
        <M>{String.raw`p`}</M> is dimension 0, and codimension 1. We also have an example of a
        codimension 2 subset <M>{String.raw`q`}</M> contained in a codimension 0 subset{' '}
        <M>{String.raw`C`}</M> with no codimension 1 subset “in between”.
      </p>

      <p>
        Worse things can happen; we will soon see an example of a closed point in an{' '}
        <em>irreducible</em> surface that is nonetheless codimension 1, not 2, in §11.3.9.
        However, for irreducible <em>varieties</em> this can’t happen, and inequality (11.1.4.1)
        must be an equality (<Ref to="/ch11#n11.2.9">Theorem 11.2.9</Ref>).
      </p>

      <p>
        <RunIn>
          11.1.5. In unique factorization domains, codimension 1 prime ideals are principal.
        </RunIn>{' '}
        For the sake of further applications, we make a short observation.
      </p>

      <Lemma num="11.1.6">
        <p>
          In a <C id="unique-factorization-domain">unique factorization domain</C>{' '}
          <M>{String.raw`A`}</M>, all codimension 1 prime ideals are principal.
        </p>
      </Lemma>

      <p>
        This is a first glimpse of the fact that codimension one is rather special — this theme
        will continue in <Ref to="/ch11#s11.3">§11.3</Ref>. We will see that the converse of
        Lemma 11.1.6 holds as well (when <M>{String.raw`A`}</M> is a Noetherian integral domain,
        Proposition 11.3.5).
      </p>

      <Proof>
        <p>
          Suppose <M>{String.raw`\fp`}</M> is a codimension 1 prime. Choose any{' '}
          <M>{String.raw`f \neq 0`}</M> in <M>{String.raw`\fp`}</M>, and let{' '}
          <M>{String.raw`g`}</M> be any irreducible/prime factor of <M>{String.raw`f`}</M> that
          is in <M>{String.raw`\fp`}</M> (there is at least one). Then{' '}
          <M>{String.raw`(g)`}</M> is a nonzero prime ideal contained in{' '}
          <M>{String.raw`\fp`}</M>, so <M>{String.raw`(0) \subset (g) \subset \fp`}</M>. As{' '}
          <M>{String.raw`\fp`}</M> is codimension 1, we must have{' '}
          <M>{String.raw`\fp = (g)`}</M>, and thus <M>{String.raw`\fp`}</M> is principal.
        </p>
      </Proof>

      <p>
        <RunIn>11.1.7. A fun but unimportant counterexample.</RunIn> We end this introductory
        section with a fun pathology. As a Noetherian ring has no infinite chain of prime
        ideals, you may think that Noetherian rings must have finite dimension. Nagata, the
        master of counterexamples, shows you otherwise with the following example.
      </p>

      <Exercise num="11.1.K" star={2} title="an infinite-dimensional Noetherian ring">
        <p>
          Let <M>{String.raw`A = k[x_1, x_2, \ldots]`}</M>. Choose an increasing sequence of
          positive integers <M>{String.raw`m_1, m_2, \ldots`}</M> whose <em>differences</em> are
          also increasing (<M>{String.raw`m_{i+1} - m_i > m_i - m_{i-1}`}</M>). Let{' '}
          <M>{String.raw`\fp_i = (x_{m_i+1}, \ldots, x_{m_{i+1}})`}</M> and{' '}
          <M>{String.raw`S = A - \cup_i \fp_i`}</M>.
        </p>
        <p>(a) Show that <M>{String.raw`S`}</M> is a multiplicative set.</p>
        <p>
          (b) Show that <M>{String.raw`S^{-1}\fp_i`}</M> in <M>{String.raw`S^{-1}A`}</M> is the
          largest prime ideal in a chain of prime ideals of length{' '}
          <M>{String.raw`m_{i+1} - m_i`}</M>. Hence conclude that{' '}
          <M>{String.raw`\dim S^{-1}A = \infty`}</M>.
        </p>
        <p>
          (c) Suppose <M>{String.raw`B`}</M> is a ring such that (i) for every{' '}
          <C id="maximal-ideal">maximal ideal</C> <M>{String.raw`\fm`}</M>,{' '}
          <M>{String.raw`B_\fm`}</M> is Noetherian, and (ii) every nonzero{' '}
          <M>{String.raw`b \in B`}</M> is contained in finitely many maximal ideals. Show that{' '}
          <M>{String.raw`B`}</M> is Noetherian. (One possible approach: show that for any{' '}
          <M>{String.raw`x_1, x_2, \ldots`}</M>, <M>{String.raw`(x_1, x_2, \ldots)`}</M> is
          finitely generated.)
        </p>
        <p>
          (d) Use (c) to show that <M>{String.raw`S^{-1}A`}</M> is Noetherian.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the chains get longer without ever being infinite">
        <p>
          Nothing here is infinite except a supremum. Each{' '}
          <M>{String.raw`\fp_i`}</M> is generated by a finite block of variables, so the chain it
          sits at the top of is finite; but the blocks grow, so no single number bounds them all.
          The localisation at <M>{String.raw`S`}</M> is exactly what makes the whole thing
          Noetherian while keeping every one of these chains.
        </p>
        <NagataInfiniteWidget />
      </Expand>

      <p>
        <RunIn>11.1.8.</RunIn>{' '}
        <em>Remark: Noetherian local rings have finite dimension.</em> However, we shall see in
        Exercise 11.3.I(a) that Noetherian <em>local</em> rings always have finite dimension.
        (This requires a surprisingly hard fact,{' '}
        <Ref to="/ch11#n11.3.7">Krull’s Height Theorem 11.3.7</Ref>.) Thus points of locally
        Noetherian schemes always have finite codimension.
      </p>
    </Section>
  )
}
