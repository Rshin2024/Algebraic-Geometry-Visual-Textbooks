import {
  Section, M, MD, EqTag, C, Expand, Exercise, RunIn, Ref, Cite,
} from '@/ui'
import { GrassmannianChartWidget, PluckerWidget } from './widgets'

export default function S1607() {
  return (
    <Section num="16.7" title="⋆The Grassmannian as a moduli space">
      <p>
        We first defined projective space inelegantly in{' '}
        <Ref to="/ch04#n4.4.9">&sect;4.4.9</Ref>, and in{' '}
        <Ref to="/ch16#n16.4.2">&sect;16.4.2</Ref> we gave a clean (if perhaps surprising)
        functorial definition. Similarly, in <Ref to="/ch06#s6.7">&sect;6.7</Ref>, we gave a
        preliminary description of the <C id="grassmannian">Grassmannian</C>. We are now in a
        position to give a better definition.
      </p>

      <p>
        We describe the &ldquo;Grassmannian functor&rdquo; (which we also denote{' '}
        <M>{String.raw`G(k, n)`}</M>), then show that it is{' '}
        <C id="representable-functor">representable</C> (
        <Ref to="/ch06#n6.6.2">&sect;6.6.2</Ref>). The construction works over an arbitrary base
        scheme, so we work over the <C id="final-object">final object</C>{' '}
        <M>{String.raw`\Spec \Z`}</M>. (You should think through what to change if you wish to work
        with, for example, complex schemes.) The functor is defined as follows. To a scheme{' '}
        <M>{String.raw`B`}</M>, we associate the set of <em>locally free rank{' '}
        <M>{String.raw`k`}</M> quotients of the rank <M>{String.raw`n`}</M> free sheaf,</em>
      </p>

      <EqTag tag="16.7.0.1">{String.raw`\sO_B^{\oplus n} \onto \mathscr{Q}`}</EqTag>

      <p>
        <em>up to isomorphism</em>. An isomorphism of two such quotients{' '}
        <M>{String.raw`\phi \colon \sO_B^{\oplus n} \to \mathscr{Q} \to 0`}</M> and{' '}
        <M>{String.raw`\phi' \colon \sO_B^{\oplus n} \to \mathscr{Q}' \to 0`}</M> is an isomorphism{' '}
        <M>{String.raw`\sigma \colon \mathscr{Q} \to \mathscr{Q}'`}</M> such that the diagram
      </p>

      <MD>{String.raw`\begin{array}{ccc}
\sO^{\oplus n} & \overset{\phi}{\longrightarrow} & \mathscr{Q} \\
 & {\scriptstyle \phi'} \searrow & \Big\downarrow {\scriptstyle \sigma} \\
 & & \mathscr{Q}'
\end{array}`}</MD>

      <p>
        commutes. By <Ref to="/ch13#n13.5.B">Exercise 13.5.B(a)</Ref>,{' '}
        <M>{String.raw`\ker \phi`}</M> is locally free of rank <M>{String.raw`n - k`}</M>. (Thus if
        you prefer, you can extend (16.7.0.1), and instead consider the functor to take{' '}
        <M>{String.raw`B`}</M> to short exact sequences
      </p>

      <EqTag tag="16.7.0.2">{String.raw`0 \to \mathscr{S} \to \sO^{\oplus n} \to \mathscr{Q} \to 0`}</EqTag>

      <p>
        of locally free sheaves over <M>{String.raw`B`}</M>, of ranks{' '}
        <M>{String.raw`n - k`}</M>, <M>{String.raw`n`}</M>, and <M>{String.raw`k`}</M>{' '}
        respectively.)
      </p>

      <p>
        It may surprise you that we are considering rank <M>{String.raw`k`}</M>{' '}
        <em>quotients</em> of a rank <M>{String.raw`n`}</M> sheaf, not rank{' '}
        <M>{String.raw`k`}</M> <em>subobjects</em>, given that the Grassmannian should parametrize{' '}
        <M>{String.raw`k`}</M>-dimensional subspace of an <M>{String.raw`n`}</M>-dimensional space.
        This is done for several reasons. One is that the kernel of a surjective map of locally free
        sheaves must be locally free, while the <C id="cokernel">cokernel</C> of an injective map of
        locally free sheaves need not be locally free (Exercise 13.5.B(a) and (b) respectively).
        Another reason: we will see in <Ref to="/ch28#n28.3.3">&sect;28.3.3</Ref> that the geometric
        incarnation of this problem indeed translates to this. We can already see a key example
        here: if <M>{String.raw`k = 1`}</M>, our definition yields one-dimensional quotients{' '}
        <M>{String.raw`\sO^{\oplus n} \to \sL \to 0`}</M>. But this is precisely the data of{' '}
        <M>{String.raw`n`}</M> sections of <M>{String.raw`\sL`}</M>, with no common zeros, which by
        Theorem 16.4.1 (the functorial description of projective space) corresponds precisely to
        maps to <M>{String.raw`\P^n`}</M>, so the <M>{String.raw`k = 1`}</M> case parametrizes what
        we want.
      </p>

      <p>
        We now show that the Grassmannian functor is representable for given{' '}
        <M>{String.raw`n`}</M> and <M>{String.raw`k`}</M>.
      </p>

      <Exercise num="16.7.A">
        <p>
          Show that the Grassmannian functor is a Zariski sheaf (
          <Ref to="/ch09#n9.1.7">&sect;9.1.7</Ref>).
        </p>
      </Exercise>

      <p>
        Hence by <Ref to="/ch09#n9.1.I">Key Exercise 9.1.I</Ref>, to show that the Grassmannian
        functor is representable, we need only cover it with open subfunctors that are
        representable.
      </p>

      <p>
        Throughout the rest of this section, a <em><M>{String.raw`k`}</M>-subset</em> is a subset of{' '}
        <M>{String.raw`\{1, \dots, n\}`}</M> of size <M>{String.raw`k`}</M>.
      </p>

      <Exercise num="16.7.B">
        <p>
          (a) Suppose <M>{String.raw`I`}</M> is a <M>{String.raw`k`}</M>-subset. Make the following
          statement precise: there is an open subfunctor{' '}
          <M>{String.raw`G(k, n)_I`}</M> of <M>{String.raw`G(k, n)`}</M> where the{' '}
          <M>{String.raw`k`}</M> sections of <M>{String.raw`\mathscr{Q}`}</M> corresponding to{' '}
          <M>{String.raw`I`}</M> (of the <M>{String.raw`n`}</M> sections of{' '}
          <M>{String.raw`\mathscr{Q}`}</M> coming from the surjection{' '}
          <M>{String.raw`\phi \colon \sO^{\oplus n} \to \mathscr{Q}`}</M>) are linearly independent.
          Hint: in a trivializing open neighborhood of <M>{String.raw`\mathscr{Q}`}</M>, where we can
          choose an isomorphism{' '}
          <M>{String.raw`\mathscr{Q} \overset{\sim}{\longrightarrow} \sO^{\oplus k}`}</M>,{' '}
          <M>{String.raw`\phi`}</M> can be interpreted as a{' '}
          <M>{String.raw`k \times n`}</M> matrix <M>{String.raw`M`}</M>, and this locus is where the
          determinant of the <M>{String.raw`k \times k`}</M> matrix consisting of the{' '}
          <M>{String.raw`I`}</M> columns of <M>{String.raw`M`}</M> is nowhere zero. Show that this
          locus behaves well under transitions between trivializations.
        </p>
        <p>
          (b) Show that these open subfunctors <M>{String.raw`G(k, n)_I`}</M> cover the functor{' '}
          <M>{String.raw`G(k, n)`}</M> (as <M>{String.raw`I`}</M> runs through the{' '}
          <M>{String.raw`k`}</M>-subsets).
        </p>
      </Exercise>

      <p>
        Hence by <Ref to="/ch09#n9.1.I">Exercise 9.1.I</Ref>, to show{' '}
        <M>{String.raw`G(k, n)`}</M> is representable, we need only show that{' '}
        <M>{String.raw`G(k, n)_I`}</M> is representable for arbitrary <M>{String.raw`I`}</M>. After
        renaming the summands of <M>{String.raw`\sO^{\oplus n}`}</M>, without loss of generality we
        may assume <M>{String.raw`I = \{1, \dots, k\}`}</M>.
      </p>

      <Exercise num="16.7.C">
        <p>
          Show that <M>{String.raw`G(k, n)_{\{1\ldots,k\}}`}</M> is represented by{' '}
          <M>{String.raw`\A^{k(n-k)}`}</M> as follows. (You will have to make this precise.) Given a
          surjection <M>{String.raw`\phi \colon \sO^{\oplus n} \to \mathscr{Q}`}</M>, let{' '}
          <M>{String.raw`\phi_i \colon \sO \to \mathscr{Q}`}</M> be the map from the{' '}
          <M>{String.raw`i`}</M>th summand of <M>{String.raw`\sO^{\oplus n}`}</M>. (Really,{' '}
          <M>{String.raw`\phi_i`}</M> is just a section of <M>{String.raw`\mathscr{Q}`}</M>.) For
          the open subfunctor <M>{String.raw`G(k, n)_I`}</M>, show that
        </p>
        <MD>{String.raw`\phi_1 \oplus \cdots \oplus \phi_k \colon \sO^{\oplus k} \to \mathscr{Q}`}</MD>
        <p>
          is an isomorphism. For a scheme <M>{String.raw`B`}</M>, the bijection{' '}
          <M>{String.raw`G(k, n)_I(B) \leftrightarrow \Hom(B, \A^{k(n-k)})`}</M> is given as
          follows. Given an element <M>{String.raw`\phi \in G(k, n)_I(B)`}</M>, for{' '}
          <M>{String.raw`j \in \{k + 1, \dots, n\}`}</M>,{' '}
          <M>{String.raw`\phi_j = a_{1j}\phi_1 + a_{2j}\phi_2 + \cdots + a_{kj}\phi_k`}</M>, where{' '}
          <M>{String.raw`a_{ij}`}</M> are functions on <M>{String.raw`B`}</M>. But{' '}
          <M>{String.raw`k(n - k)`}</M> functions on <M>{String.raw`B`}</M> is the same as a map to{' '}
          <M>{String.raw`\A^{k(n-k)}`}</M> (<Ref to="/ch06#n6.6.E">Exercise 6.6.E</Ref>).
          Conversely, given <M>{String.raw`k(n - k)`}</M> functions{' '}
          <M>{String.raw`a_{ij}`}</M> (<M>{String.raw`1 \leq i \leq k < j \leq n`}</M>), define a
          surjection <M>{String.raw`\phi \colon \sO^{\oplus n} \to \sO^{\oplus k}`}</M> as follows:{' '}
          <M>{String.raw`(\phi_1 \dots, \phi_k)`}</M> is the identity, and{' '}
          <M>{String.raw`\phi_j = a_{1j}\phi_1 + a_{2j}\phi_2 + \cdots + a_{kj}\phi_k`}</M> for{' '}
          <M>{String.raw`j > k`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Row-reduce your way around the Grassmannian">
        <p>
          The chart <M>{String.raw`G(k,n)_I \iso \A^{k(n-k)}`}</M> is nothing more than reduced row
          echelon form. Fix which <M>{String.raw`k`}</M> columns you insist be independent; then
          every point of that chart has a unique matrix representative with the identity in those
          columns, and the remaining <M>{String.raw`k(n-k)`}</M> entries are free coordinates. Move
          them, and watch which of the <M>{String.raw`\binom{n}{k}`}</M> charts the point also lives
          in &mdash; that is exactly the covering of Exercise 16.7.B(b).
        </p>
        <GrassmannianChartWidget />
      </Expand>

      <p>
        You have now shown that <M>{String.raw`G(k, n)`}</M> is representable, by covering it with{' '}
        <M>{String.raw`\binom{n}{k}`}</M> copies of <M>{String.raw`\A^{k(n-k)}`}</M>. (You might
        wish to relate this to the description you gave in{' '}
        <Ref to="/ch06#s6.7">&sect;6.7</Ref>.) In particular, the Grassmannian over a field is{' '}
        <C id="smoothness">smooth</C>, and <C id="irreducible">irreducible</C> of dimension{' '}
        <M>{String.raw`k(n - k)`}</M>. (The Grassmannian over any base is smooth over that base,
        because <M>{String.raw`\A^{k(n-k)}_B \to B`}</M> is smooth, see{' '}
        <Ref to="/ch12#n12.6.2">&sect;12.6.2</Ref>.)
      </p>

      <p id="n16.7.1" className="scroll-mt-24">
        <RunIn>16.7.1. <em>The universal exact sequence over the Grassmannian.</em></RunIn>
        Note that we have a tautological exact sequence
      </p>

      <MD>{String.raw`0 \to \mathscr{S} \to \sO^{\oplus n} \to \mathscr{Q} \to 0.`}</MD>

      <p id="n16.7.2" className="scroll-mt-24">
        <RunIn>
          16.7.2. The <C id="plucker-embedding">Pl&uuml;cker embedding</C>.
        </RunIn>
      </p>

      <p>
        By applying <M>{String.raw`\wedge^k`}</M> to a surjection{' '}
        <M>{String.raw`\phi \colon \sO^{\oplus n} \to \mathscr{Q}`}</M> (over an arbitrary base{' '}
        <M>{String.raw`B`}</M>), we get a surjection
      </p>

      <MD>{String.raw`\wedge^k \phi \colon \sO^{\oplus \binom{n}{k}} \to \det \mathscr{Q}`}</MD>

      <p>
        (<Ref to="/ch13#n13.5.F">Exercise 13.5.F</Ref>). But a surjection from a rank{' '}
        <M>{String.raw`N`}</M> free sheaf to a line bundle is the same as a map to{' '}
        <M>{String.raw`\P^{N-1}`}</M> (Theorem 16.4.1).
      </p>

      <Exercise num="16.7.D">
        <p>
          Use this to describe a map{' '}
          <M>{String.raw`P \colon G(k, n) \to \P^{\binom{n}{k}-1}`}</M>. (This is just a tautology: a{' '}
          <C id="natural-transformation">natural transformation</C> of functors induces a map of the
          representing schemes. This is <C id="yoneda-lemma">Yoneda&rsquo;s Lemma</C>, although if
          you didn&rsquo;t do <Ref to="/ch01#n1.3.Z">Exercise 1.3.Z</Ref>, you may wish to do this
          exercise by hand. But once you do, you may as well go back to prove Yoneda&rsquo;s Lemma
          and do Exercise 1.3.Z, because the argument is just the same!)
        </p>
      </Exercise>

      <Exercise num="16.7.E">
        <p>
          The projective coordinate <M>{String.raw`x_I`}</M> on{' '}
          <M>{String.raw`\P^{\binom{n}{k}-1}`}</M> corresponding to the{' '}
          <M>{String.raw`I`}</M>th factor of{' '}
          <M>{String.raw`\sO^{\oplus \binom{n}{k}}`}</M> may be interpreted as the determinant of the
          map <M>{String.raw`\phi_I \colon \sO^{\oplus k} \to \mathscr{Q}`}</M>, where the{' '}
          <M>{String.raw`\sO^{\oplus k}`}</M> consists of the summands of{' '}
          <M>{String.raw`\sO^{\oplus n}`}</M> corresponding to <M>{String.raw`I`}</M>. Make this
          precise.
        </p>
      </Exercise>

      <Exercise num="16.7.F">
        <p>
          Show that the standard open set <M>{String.raw`U_I`}</M> of{' '}
          <M>{String.raw`\P^{\binom{n}{k}-1}`}</M> corresponding to{' '}
          <M>{String.raw`k`}</M>-subset <M>{String.raw`I`}</M> (i.e., where the corresponding
          coordinate <M>{String.raw`x_I`}</M> doesn&rsquo;t vanish) pulls back to the open subscheme{' '}
          <M>{String.raw`G(k, n)_I \subset G(k, n)`}</M>. Denote this map{' '}
          <M>{String.raw`P_I \colon G(k, n)_I \to U_I`}</M>.
        </p>
      </Exercise>

      <Exercise num="16.7.G">
        <p>
          Show that <M>{String.raw`P_I`}</M> is a closed embedding as follows. We may deal with the
          case <M>{String.raw`I = \{1, \dots, k\}`}</M>. Note that{' '}
          <M>{String.raw`G(k, n)_I`}</M> is affine &mdash; you described it{' '}
          <M>{String.raw`\Spec \Z[a_{ij}]_{1 \leq i \leq k < j \leq n}`}</M> in Exercise 16.7.C.
          Also, <M>{String.raw`U_I`}</M> is affine, with coordinates{' '}
          <M>{String.raw`x_{I'/I}`}</M>, as <M>{String.raw`I'`}</M> varies over the other{' '}
          <M>{String.raw`k`}</M>-subsets. You want to show that the map
        </p>
        <MD>{String.raw`P^\sharp_I \colon \Z[x_{I'/I}]_{I' \subset \{1,\dots,n\},\, |I'|=k\}}/(x_{I/I} - 1) \to \Z[a_{ij}]_{1 \leq i \leq k < j \leq n}`}</MD>
        <p>
          is a surjection. By interpreting the map{' '}
          <M>{String.raw`\phi \colon \sO^{\oplus n} \to \sO^{\oplus k}`}</M> as a{' '}
          <M>{String.raw`k \times n`}</M> matrix <M>{String.raw`M`}</M> whose left{' '}
          <M>{String.raw`k`}</M> columns are the identity matrix and whose remaining entries are{' '}
          <M>{String.raw`a_{ij}`}</M> (<M>{String.raw`1 \leq i \leq k < j \leq n`}</M>), interpret{' '}
          <M>{String.raw`P^\sharp_I`}</M> as taking <M>{String.raw`x_{I'/I}`}</M> to the determinant
          of the <M>{String.raw`k \times k`}</M> submatrix corresponding to the columns in{' '}
          <M>{String.raw`I'`}</M>. For each <M>{String.raw`(i, j)`}</M> (with{' '}
          <M>{String.raw`1 \leq i \leq k < j \leq n`}</M>), find some <M>{String.raw`I'`}</M> so
          that <M>{String.raw`x_{I'/I} \mapsto \pm a_{ij}`}</M>. (Let{' '}
          <M>{String.raw`I' = \{1, \dots, i - 1, i + 1, \dots, k, j\}`}</M>.)
        </p>
      </Exercise>

      <p>
        Hence <M>{String.raw`G(k, n) \to \P^{\binom{n}{k}-1}`}</M> is a closed embedding, so{' '}
        <M>{String.raw`G(k, n)`}</M> is projective over <M>{String.raw`\Z`}</M>.
      </p>

      <Exercise num="16.7.H" title="unimportant">
        <p>
          As an entertaining geometric consequence: if <M>{String.raw`V`}</M> is a vector space over
          a field, show that the &ldquo;pure tensors in{' '}
          <M>{String.raw`\wedge^k V`}</M> are pure in exactly one way&rdquo;: if{' '}
          <M>{String.raw`v_1 \wedge \cdots \wedge v_k = w_1 \wedge \cdots \wedge w_k \neq 0`}</M> in{' '}
          <M>{String.raw`\wedge^k V`}</M>, show that there is a{' '}
          <M>{String.raw`k \times k`}</M> matrix of determinant <M>{String.raw`1`}</M> relating the{' '}
          <M>{String.raw`v_i`}</M> to the <M>{String.raw`w_i`}</M>.
        </p>
      </Exercise>

      <p id="n16.7.3" className="scroll-mt-24">
        <RunIn>16.7.3. <em>The Pl&uuml;cker equations.</em></RunIn>
        The equations of <M>{String.raw`G(k, n) \to \P^{\binom{n}{k}-1}`}</M> are particularly nice.
        There are quadratic relations among the <M>{String.raw`k \times k`}</M> minors of a{' '}
        <M>{String.raw`k \times (n - k)`}</M> matrix, called the{' '}
        <strong>Pl&uuml;cker equations</strong>. By our construction, they are equations satisfied
        by <M>{String.raw`G(k, n)`}</M>. It turns out that these equations cut out{' '}
        <M>{String.raw`G(k, n)`}</M>, and in fact generate the{' '}
        <C id="homogeneous-ideal">homogeneous ideal</C> of <M>{String.raw`G(k, n)`}</M>, but this
        takes more work (see <Cite k="MS" at="§14.2" />). We explore this in one example.
      </p>

      <Exercise num="16.7.I">
        <p>
          Suppose <M>{String.raw`v_1, v_2, v_3`}</M>, and <M>{String.raw`v_4`}</M> are four vectors
          in a two-dimensional vector space <M>{String.raw`V`}</M> over some field. Show that
        </p>
        <MD>{String.raw`(v_1 \wedge v_2)(v_3 \wedge v_4) - (v_1 \wedge v_3)(v_2 \wedge v_4) + (v_1 \wedge v_4)(v_2 \wedge v_3) = 0.`}</MD>
        <p>
          The tricky part of this exercise is figuring out how to interpret multiplication (of
          Pl&uuml;cker coordinates) here.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the Plücker quadric stay zero">
        <p>
          For <M>{String.raw`G(2,4)`}</M> the chart of Exercise 16.7.C is a{' '}
          <M>{String.raw`2 \times 4`}</M> matrix with the identity in the first two columns and four
          free entries. Its six <M>{String.raw`2 \times 2`}</M> minors are the Pl&uuml;cker
          coordinates, and no matter how you set the four dials,{' '}
          <M>{String.raw`x_{12}x_{34} - x_{13}x_{24} + x_{14}x_{23}`}</M> is zero. That is Exercise
          16.7.J(a) &mdash; one half of it, at least; the hint warns you that vanishing on the chart
          is not yet a proof that the quadric <em>cuts out</em> the Grassmannian.
        </p>
        <PluckerWidget />
      </Expand>

      <Exercise num="16.7.J">
        <p>
          Note that the Pl&uuml;cker embedding embeds the Grassmannian{' '}
          <M>{String.raw`G(2, 4)`}</M> into <M>{String.raw`\P^5`}</M>.
        </p>
        <p>
          (a) Show that <M>{String.raw`G(2, 4)`}</M> is cut out by the quadratic equation{' '}
          <M>{String.raw`x_{12}x_{34} - x_{13}x_{24} + x_{14}x_{23} = 0`}</M>. (Hint: Use Exercise
          16.7.I to show that the quadratic vanishes on <M>{String.raw`G(2, 4)`}</M>. But that
          isn&rsquo;t enough.)
        </p>
        <p>
          (b) Show that every smooth quadric hypersurface in <M>{String.raw`\P^5`}</M> over an
          algebraically closed field <M>{String.raw`\overline{k}`}</M> of characteristic not{' '}
          <M>{String.raw`2`}</M> is isomorphic to the Grassmannian (over{' '}
          <M>{String.raw`\overline{k}`}</M>). (For comparison, every smooth quadric hypersurface in{' '}
          <M>{String.raw`\P^1_{\overline{k}}`}</M> is two points; every smooth quadric hypersurface
          in <M>{String.raw`\P^2_{\overline{k}}`}</M> is isomorphic to{' '}
          <M>{String.raw`\P^1_{\overline{k}}`}</M>, <Ref to="/ch06#n6.5.9">&sect;6.5.9</Ref>; and
          every smooth quadric hypersurface in <M>{String.raw`\P^3_{\overline{k}}`}</M> is
          isomorphic to{' '}
          <M>{String.raw`\P^1_{\overline{k}} \times_{\overline{k}} \P^1_{\overline{k}}`}</M>,{' '}
          <Ref to="/ch09#n9.6.2">Example 9.6.2</Ref>.)
        </p>
      </Exercise>

      <Exercise num="16.7.K" title="rulings on quadrics in P⁵">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M>. From{' '}
          <Ref to="/ch08#n8.2.10">Remark 8.2.10</Ref>, we expect two three-dimensional families of
          planes in <M>{String.raw`G(2, 4)`}</M> (interpreted as a hypersurface in{' '}
          <M>{String.raw`\P^5`}</M> via the Pl&uuml;cker embedding, see Exercise 16.7.I). One of
          them may be described as follows: for each point{' '}
          <M>{String.raw`p \in \P^3_k`}</M>, we have a two-dimensional family of lines through{' '}
          <M>{String.raw`p`}</M>; this is a plane in <M>{String.raw`G(2, 4)`}</M>. There is a
          three-dimensional family of planes corresponding to the choice of{' '}
          <M>{String.raw`p`}</M>. This is one of the two rulings. What is the other one? Prove (as
          rigorously as you can manage, given what you know) that these are both rulings.
        </p>
      </Exercise>

      <p id="n16.7.4" className="scroll-mt-24">
        <RunIn>16.7.4. <em>Further discussion.</em></RunIn>
      </p>

      <Exercise num="16.7.L">
        <p>
          Show that the group scheme <M>{String.raw`\mathrm{GL}_n`}</M> acts on the Grassmannian{' '}
          <M>{String.raw`G(k, n)`}</M>. (The <em>action</em> of a group scheme appeared earlier in{' '}
          <Ref to="/ch06#n6.6.S">Exercise 6.6.S(a)</Ref>.) Hint: this is much more easily done with
          the language of functors, <Ref to="/ch06#s6.6">&sect;6.6</Ref>, than with the description
          of the Grassmannian in terms of patches,{' '}
          <Ref to="/ch06#s6.7">&sect;6.7</Ref>. (Exercise 16.4.K was the special case of projective
          space.)
        </p>
      </Exercise>

      <Exercise num="16.7.M" star={2} title="Grassmannian bundles">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a rank <M>{String.raw`n`}</M> locally free sheaf on a
          scheme <M>{String.raw`X`}</M>. Define the{' '}
          <strong>Grassmannian bundle</strong> <M>{String.raw`G(k, \sF)`}</M> over{' '}
          <M>{String.raw`X`}</M>. Intuitively, if <M>{String.raw`\sF`}</M> is a varying family of{' '}
          <M>{String.raw`n`}</M>-dimensional vector spaces over <M>{String.raw`X`}</M>,{' '}
          <M>{String.raw`G(k, \sF)`}</M> should parametrize{' '}
          <M>{String.raw`k`}</M>-dimensional quotients of the fibers. You may want to define the
          functor first, and then show that it is representable. Your construction will behave well
          under base change.
        </p>
      </Exercise>

      <p id="n16.7.5" className="scroll-mt-24">
        <RunIn>16.7.5. <em>(Partial) flag varieties.</em></RunIn>
        The discussion here extends without change to partial flag varieties (
        <Ref to="/ch06#n6.7.1">&sect;6.7.1</Ref>), and the interested reader should think this
        through.
      </p>
    </Section>
  )
}
