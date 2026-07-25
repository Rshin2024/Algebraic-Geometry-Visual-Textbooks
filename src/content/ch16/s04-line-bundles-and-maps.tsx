import {
  Section, M, MD, C, Expand, Exercise, Theorem, Proof, Fig, RunIn, Ref, Stars,
} from '@/ui'
import {
  SectionsToMapWidget, FractionalLinearWidget, VeroneseWidget, SegreBoxWidget,
  GlueP3Widget, FiberedProductRingWidget,
} from './widgets'

export default function S1604() {
  return (
    <Section num="16.4" title="Line bundles and maps to projective schemes">
      <p>
        Theorem 16.4.1, the converse or completion to{' '}
        <Ref to="/ch15#n15.3.F">Exercise 15.3.F</Ref>, will give one reason why{' '}
        <C id="line-bundle">line bundles</C> are crucially important: they tell us about maps to{' '}
        <C id="projective-space">projective space</C>, and more generally, to{' '}
        <C id="quasiprojective-scheme">quasiprojective <M>{String.raw`A`}</M>-schemes</C>. Given
        that we have had a hard time naming any non-quasiprojective schemes, they tell us about maps
        to essentially all schemes that are interesting to us.
      </p>

      <Theorem num="16.4.1" title="important">
        <p>
          <em>
            For a fixed scheme <M>{String.raw`X`}</M>, morphisms{' '}
            <M>{String.raw`X \to \P^n`}</M> are in bijection with the data{' '}
            <M>{String.raw`(\sL, s_0, \dots, s_n)`}</M>, where <M>{String.raw`\sL`}</M> is an
            invertible sheaf and <M>{String.raw`s_0, \dots, s_n`}</M> are sections of{' '}
            <M>{String.raw`\sL`}</M> with no common zeros, up to isomorphism of these data.
          </em>
        </p>
      </Theorem>

      <p>
        (This works over <M>{String.raw`\Z`}</M>, or indeed any base.) Informally: morphisms to{' '}
        <M>{String.raw`\P^n`}</M> correspond to <M>{String.raw`n + 1`}</M> sections of a line
        bundle, not all vanishing at any point, modulo global sections of{' '}
        <M>{String.raw`\sO_X^*`}</M>, as multiplication by an invertible function gives an{' '}
        <C id="automorphism">automorphism</C> of <M>{String.raw`\sL`}</M>. This is one of those
        important theorems in algebraic geometry that is easy to prove, but quite subtle in its
        effect on how one should think. It takes some time to properly digest. A
        &ldquo;coordinate-free&rdquo; version is given in Exercise 16.4.E.
      </p>

      <Expand kind="widget" title="Turn n + 1 sections into a map, and read the map back off">
        <p>
          The theorem is a dictionary, and the only way to believe a dictionary is to translate in
          both directions. Below, <M>{String.raw`X = \P^1`}</M>,{' '}
          <M>{String.raw`\sL = \sO(d)`}</M>, and you choose which degree-<M>{String.raw`d`}</M>{' '}
          monomials to use as sections. Sliding the point <M>{String.raw`p`}</M> moves its image{' '}
          <M>{String.raw`[s_0(p) : \cdots : s_n(p)]`}</M> in the target; the readouts show that the
          ratio <M>{String.raw`s_i/s_j`}</M> computed upstairs is exactly the pullback{' '}
          <M>{String.raw`\pi^*(x_i/x_j)`}</M> computed downstairs, which is the one identity the
          proof turns on. Switch off enough monomials and a common zero appears: the map is then
          only defined away from it.
        </p>
        <SectionsToMapWidget />
      </Expand>

      <p id="n16.4.2" className="scroll-mt-24">
        <RunIn>16.4.2.</RunIn>
        Theorem 16.4.1 describes all morphisms to projective space, and hence by the{' '}
        <C id="yoneda-lemma">Yoneda</C> philosophy, this can be taken as the <em>definition</em> of
        projective space: it defines projective space up to unique isomorphism.{' '}
        <em>
          Projective space <M>{String.raw`\P^n`}</M> (over <M>{String.raw`\Z`}</M>) is the{' '}
          <C id="moduli-space">moduli space</C> of line bundles <M>{String.raw`\sL`}</M> along with{' '}
          <M>{String.raw`n+1`}</M> sections of <M>{String.raw`\sL`}</M> with no common zeros.
        </em>{' '}
        (Can you give an analogous definition of projective space over <M>{String.raw`X`}</M>,
        denoted <M>{String.raw`\P^n_X`}</M>?)
      </p>

      <p>
        Every time you see a map to projective space, you should immediately simultaneously keep in
        mind the invertible sheaf and sections.
      </p>

      <p>
        Maps to projective schemes can be described similarly. For example, if{' '}
        <M>{String.raw`Y \into \P^2_k`}</M> is the curve{' '}
        <M>{String.raw`x_2^2 x_0 = x_1^3 - x_1 x_0^2`}</M>, then maps from a scheme{' '}
        <M>{String.raw`X`}</M> to <M>{String.raw`Y`}</M> are given by an invertible sheaf on{' '}
        <M>{String.raw`X`}</M> along with three sections{' '}
        <M>{String.raw`s_0, s_1, s_2`}</M>, with no common zeros, satisfying{' '}
        <M>{String.raw`s_2^2 s_0 - s_1^3 + s_1 s_0^2 = 0`}</M>.
      </p>

      <p>
        Here more precisely is the correspondence of Theorem 16.4.1. Any{' '}
        <M>{String.raw`n + 1`}</M> sections of <M>{String.raw`\sL`}</M> with no common zeros
        determine a morphism to <M>{String.raw`\P^n`}</M>, by Exercise 15.3.F. Conversely, if you
        have a map to projective space <M>{String.raw`\pi \colon X \to \P^n`}</M>, then we have{' '}
        <M>{String.raw`n + 1`}</M> sections of <M>{String.raw`\sO_{\P^n}(1)`}</M>, corresponding to
        the hyperplane sections, <M>{String.raw`x_0, ..., x_n`}</M>. Then{' '}
        <M>{String.raw`\pi^* x_0, ..., \pi^* x_n`}</M> are sections of{' '}
        <M>{String.raw`\pi^* \sO_{\P^n}(1)`}</M>, and they have no common zero. (Reminder: it is
        helpful to think of pulling back invertible sheaves in terms of pulling back transition
        functions, see Theorem 16.3.7(3).)
      </p>

      <p>
        So to prove Theorem 16.4.1, we just need to show that these two constructions compose to
        give the identity in either direction.
      </p>

      <Proof of="Important Theorem 16.4.1">
        <p>
          Suppose we are given <M>{String.raw`n + 1`}</M> sections{' '}
          <M>{String.raw`s_0, ..., s_n`}</M> of an invertible sheaf <M>{String.raw`\sL`}</M>, with
          no common zeros, which (via Exercise 15.3.F) induce a morphism{' '}
          <M>{String.raw`\pi \colon X \to \P^n`}</M>. For each <M>{String.raw`s_i`}</M>, we get a
          trivialization of <M>{String.raw`\sL`}</M> on the open set{' '}
          <M>{String.raw`X_{s_i}`}</M> where <M>{String.raw`s_i`}</M> doesn&rsquo;t vanish. (More
          precisely, we have an isomorphism{' '}
          <M>{String.raw`(\sL, s_i) \iso (\sO, 1)`}</M>, cf.{' '}
          <Ref to="/ch14#n14.2.E">Important Exercise 14.2.E(a)</Ref>.) The transition functions for{' '}
          <M>{String.raw`\sL`}</M> are precisely <M>{String.raw`s_i/s_j`}</M> on{' '}
          <M>{String.raw`X_{s_i} \cap X_{s_j}`}</M>. As <M>{String.raw`\sO(1)`}</M> is trivial on
          the standard affine open sets <M>{String.raw`D(x_i)`}</M> of{' '}
          <M>{String.raw`\P^n`}</M>, <M>{String.raw`\pi^*(\sO(1))`}</M> is trivial on{' '}
          <M>{String.raw`X_{s_i} = \pi^{-1}(D(x_i))`}</M>. Moreover,{' '}
          <M>{String.raw`s_i/s_j = \pi^*(x_i/x_j)`}</M> (directly from the construction of{' '}
          <M>{String.raw`\pi`}</M> in Exercise 15.3.F). This gives an isomorphism{' '}
          <M>{String.raw`\sL \iso \pi^* \sO(1)`}</M> &mdash; the two invertible sheaves have the
          same transition functions.
        </p>

        <Exercise num="16.4.A">
          <p>
            Show that this isomorphism can be chosen so that{' '}
            <M>{String.raw`(\sL, s_0, \dots, s_n) \iso (\pi^* \sO(1), \pi^* x_0, \dots, \pi^* x_n)`}</M>
            , thereby completing one of the two implications of the theorem.
          </p>
        </Exercise>

        <p>
          For the other direction, suppose we are given a map{' '}
          <M>{String.raw`\pi \colon X \to \P^n`}</M>. Let{' '}
          <M>{String.raw`s_i = \pi^* x_i \in \Gamma(X, \pi^*(\sO(1)))`}</M>. As the{' '}
          <M>{String.raw`x_i`}</M>&rsquo;s have no common zeros on <M>{String.raw`\P^n`}</M>, the{' '}
          <M>{String.raw`s_i`}</M>&rsquo;s have no common zeros on <M>{String.raw`X`}</M>. The map{' '}
          <M>{String.raw`[s_0, \dots, s_n]`}</M> is the same as the map{' '}
          <M>{String.raw`\pi`}</M>. We see this as follows. The preimage of{' '}
          <M>{String.raw`D(x_i)`}</M> (by the morphism <M>{String.raw`[s_0, \dots, s_n]`}</M>) is{' '}
          <M>{String.raw`D(s_i) = D(\pi^* x_i) = \pi^{-1} D(x_i)`}</M>, so &ldquo;the right open
          sets go to the right open sets&rdquo;. To show the two morphisms{' '}
          <M>{String.raw`D(s_i) \to D(x_i)`}</M> (induced from{' '}
          <M>{String.raw`(s_1, \dots, s_n)`}</M> and <M>{String.raw`\pi`}</M>) are the same, we use
          the fact that maps to an affine scheme <M>{String.raw`D(x_i)`}</M> are determined by their
          maps of global sections in the opposite direction (
          <Ref to="/ch06#n6.3.F">Essential Exercise 6.3.F</Ref>). Both morphisms{' '}
          <M>{String.raw`D(s_i) \to D(x_i)`}</M> corresponds to the ring map{' '}
          <M>{String.raw`\pi^\sharp \colon x_{j/i} = x_j/x_i \mapsto s_j/s_i`}</M>.
        </p>
      </Proof>

      <p id="n16.4.3" className="scroll-mt-24">
        <RunIn>16.4.3. Remark: Extending Theorem 16.4.1 to rational maps.</RunIn>
        Suppose <M>{String.raw`s_0, ..., s_n`}</M> are sections of an invertible sheaf{' '}
        <M>{String.raw`\sL`}</M> on a scheme <M>{String.raw`X`}</M>. Then Theorem 16.4.1 yields a
        morphism <M>{String.raw`X - V(s_0, \dots, s_n) \to \P^n`}</M>. In particular, if{' '}
        <M>{String.raw`X`}</M> is <C id="integral-scheme">integral</C>, and the{' '}
        <M>{String.raw`s_i`}</M> are not all <M>{String.raw`0`}</M>, these data yield a{' '}
        <C id="rational-map">rational map</C> <M>{String.raw`X \dashrightarrow \P^n`}</M>.
      </p>

      <p id="n16.4.4" className="scroll-mt-24">
        <RunIn>16.4.4. Examples and applications.</RunIn>
      </p>

      <Exercise num="16.4.B" title="automorphisms of projective space">
        <p>
          Show that all the automorphisms of projective space <M>{String.raw`\P^n_k`}</M> (fixing{' '}
          <M>{String.raw`k`}</M>) correspond to{' '}
          <M>{String.raw`(n + 1) \times (n + 1)`}</M> invertible matrices over{' '}
          <M>{String.raw`k`}</M>, modulo scalars (also known as{' '}
          <M>{String.raw`\mathrm{PGL}_{n+1}(k)`}</M>). (Hint: Suppose{' '}
          <M>{String.raw`\pi \colon \P^n_k \to \P^n_k`}</M> is an automorphism. Show that{' '}
          <M>{String.raw`\pi^* \sO(1) \iso \sO(1)`}</M>. Show that{' '}
          <M>{String.raw`\pi^* \colon \Gamma(\P^n, \sO(1)) \to \Gamma(\P^n, \sO(1))`}</M> is an
          isomorphism.)
        </p>
      </Exercise>

      <p>
        Exercise 16.4.B will be useful later, especially for the case{' '}
        <M>{String.raw`n = 1`}</M>. In this case, these automorphisms are called{' '}
        <strong>fractional linear transformations</strong>. (For experts: why was Exercise 16.4.B
        not stated over an arbitrary base ring <M>{String.raw`A`}</M>? Where does the argument go
        wrong in that case? For what rings <M>{String.raw`A`}</M> does the result still work?)
      </p>

      <Exercise num="16.4.C">
        <p>
          Show that <M>{String.raw`\Aut(\P^1_k)`}</M> is strictly three-transitive on{' '}
          <M>{String.raw`k`}</M>-valued points, i.e., given two triplets{' '}
          <M>{String.raw`(p_1, p_2, p_3)`}</M> and <M>{String.raw`(q_1, q_2, q_3)`}</M> each of
          distinct <M>{String.raw`k`}</M>-valued points of <M>{String.raw`\P^1`}</M>, there is
          precisely one automorphism of <M>{String.raw`\P^1`}</M> sending{' '}
          <M>{String.raw`p_i`}</M> to <M>{String.raw`q_i`}</M>{' '}
          (<M>{String.raw`i = 1, 2, 3`}</M>).
        </p>
      </Exercise>

      <Expand kind="widget" title="Three points, one automorphism">
        <p>
          A <M>{String.raw`2 \times 2`}</M> invertible matrix acts on{' '}
          <M>{String.raw`\P^1`}</M> by <M>{String.raw`z \mapsto (az+b)/(cz+d)`}</M>, and scalars act
          trivially, so <M>{String.raw`\Aut(\P^1_k) = \mathrm{PGL}_2(k)`}</M> is
          three-dimensional. Three points is exactly the amount of data such a group can absorb;
          drag them and watch the unique automorphism carrying them to{' '}
          <M>{String.raw`0, 1, \infty`}</M> follow along. Push two of them together and the matrix
          degenerates &mdash; the &ldquo;precisely one&rdquo; in Exercise 16.4.C needs the points to
          be distinct.
        </p>
        <FractionalLinearWidget />
      </Expand>

      <p>Here are more examples of these ideas in action.</p>

      <p id="n16.4.5" className="scroll-mt-24">
        <RunIn>
          16.4.5. <em>Example: the Veronese embedding is <M>{String.raw`|\sO_{\P^n_k}(d)|`}</M>.</em>
        </RunIn>
        Consider the line bundle <M>{String.raw`\sO_{\P^n_k}(d)`}</M> on{' '}
        <M>{String.raw`\P^n_k`}</M>. We have checked that the sections of this line bundle form a
        vector space of dimension <M>{String.raw`\binom{n+d}{d}`}</M>, with a basis corresponding to{' '}
        <C id="homogeneous-polynomial">homogeneous degree <M>{String.raw`d`}</M> polynomials</C> in
        the projective coordinates for <M>{String.raw`\P^n_k`}</M>. Also, they have no common zeros
        (as for example the subset of sections{' '}
        <M>{String.raw`x_0^d, x_1^d, ..., x_n^d`}</M> have no common zeros). Thus the complete{' '}
        <C id="linear-series">linear series</C> is <C id="base-point-free">base-point-free</C>, and
        determines a morphism{' '}
        <M>{String.raw`\P^n \to \P^{\binom{n+d}{d}-1}`}</M>. This is the{' '}
        <C id="veronese-embedding">Veronese embedding</C> (
        <Ref to="/ch08#n8.2.8">Definition 8.2.8</Ref>). For example, if{' '}
        <M>{String.raw`n = 2`}</M> and <M>{String.raw`d = 2`}</M>, we get a map{' '}
        <M>{String.raw`\P^2_k \to \P^5_k`}</M>.
      </p>

      <p>
        In <Ref to="/ch08#n8.2.8">&sect;8.2.8</Ref>, we saw that this is a closed embedding. The
        following is a more general method of checking that maps to projective space are closed
        embeddings.
      </p>

      <Expand kind="widget" title="Count the Veronese: which projective space are we mapping to?">
        <p>
          The Veronese is the tautological example of Theorem 16.4.1: take{' '}
          <M>{String.raw`\sL = \sO(d)`}</M> and use <em>all</em> of its sections. The only arithmetic
          in it is the binomial coefficient, which is where the target dimension comes from. Turn{' '}
          <M>{String.raw`n`}</M> and <M>{String.raw`d`}</M> and the rational normal curve of degree{' '}
          <M>{String.raw`d`}</M> draws itself in the <M>{String.raw`n = 1`}</M> case.
        </p>
        <VeroneseWidget />
      </Expand>

      <Exercise num="16.4.D" title="less important">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to \P^n_A`}</M> corresponds to an invertible sheaf{' '}
          <M>{String.raw`\sL`}</M> on <M>{String.raw`X`}</M>, and sections{' '}
          <M>{String.raw`s_0, \dots, s_n`}</M>. Show that <M>{String.raw`\pi`}</M> is a closed
          embedding if and only if
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            (i) each open set <M>{String.raw`X_{s_i}`}</M> is affine, and
          </li>
          <li>
            (ii) for each <M>{String.raw`i`}</M>, the map of rings{' '}
            <M>{String.raw`A[y_0, \dots, y_n] \to \Gamma(X_{s_i}, \sO)`}</M> given by{' '}
            <M>{String.raw`y_j \mapsto s_j/s_i`}</M> is surjective.
          </li>
        </ol>
      </Exercise>

      <p id="n16.4.6" className="scroll-mt-24">
        <RunIn>16.4.6. Special case of Example 16.4.5.</RunIn>
        Recall that the image of the Veronese embedding when <M>{String.raw`n = 1`}</M> is called a{' '}
        <em>rational normal curve of degree</em> <M>{String.raw`d`}</M> (
        <Ref to="/ch08#n8.2.J">Exercise 8.2.J</Ref>). Our map is{' '}
        <M>{String.raw`\P^1_k \to \P^d_k`}</M> given by{' '}
        <M>{String.raw`[x, y] \mapsto [x^d, x^{d-1}y, \dots, xy^{d-1}, y^d]`}</M>.
      </p>

      <Exercise num="16.4.E">
        <p>
          Show that a (finite-dimensional) base-point-free linear series <M>{String.raw`V`}</M> on{' '}
          <M>{String.raw`X`}</M> corresponding to <M>{String.raw`\sL`}</M> induces a morphism to
          projective space
        </p>
        <MD>{String.raw`\phi_V \colon X \longrightarrow \P V^\vee .`}</MD>
        <p>(This should be seen as a coordinate-free version of Theorem 16.4.1.)</p>
      </Exercise>

      <Exercise num="16.4.F">
        <p>
          (For this exercise, we work over a field <M>{String.raw`k`}</M>.) Suppose we have a
          morphism <M>{String.raw`\pi \colon X \to \P^n`}</M>, corresponding to the base-point-free
          linear series{' '}
          <M>{String.raw`\Gamma(\P^n, \sO(1)) \to \Gamma(X, \sL)`}</M> (so{' '}
          <M>{String.raw`\sL = \pi^* \sO(1)`}</M>). If the{' '}
          <C id="scheme-theoretic-image">scheme-theoretic image</C> of <M>{String.raw`X`}</M> in{' '}
          <M>{String.raw`\P^n`}</M> lies in a hyperplane, we say that the linear series (or{' '}
          <M>{String.raw`X`}</M> itself) is <strong>degenerate</strong> (and otherwise,{' '}
          <strong>nondegenerate</strong>). Show that a base-point-free linear series{' '}
          <M>{String.raw`V \to \Gamma(X, \sL)`}</M> is nondegenerate if and only if the map{' '}
          <M>{String.raw`V \to \Gamma(X, \sL)`}</M> is an inclusion. In particular, a complete linear
          series is always nondegenerate.
        </p>
      </Exercise>

      <Exercise num="16.4.G">
        <p>
          Suppose we are given a map{' '}
          <M>{String.raw`\pi \colon \P^1_k \to \P^n_k`}</M> where the corresponding invertible sheaf
          on <M>{String.raw`\P^1_k`}</M> is <M>{String.raw`\sO(d)`}</M>. (This can reasonably be
          called a <em>degree <M>{String.raw`d`}</M> map</em>, cf.{' '}
          <Ref to="/ch17#n17.4.F">Exercises 17.4.F</Ref> and{' '}
          <Ref to="/ch18#n18.6.I">18.6.I</Ref>.) Show that if{' '}
          <M>{String.raw`d < n`}</M>, then the image is degenerate. Show that if{' '}
          <M>{String.raw`d = n`}</M> and the image is nondegenerate, then the image is isomorphic
          (via an automorphism of projective space, Exercise 16.4.B) to a rational normal curve.
        </p>
      </Exercise>

      <Exercise num="16.4.H">
        <p>
          Define the <C id="graded-ring">graded rings</C>{' '}
          <M>{String.raw`R_\bullet = k[u, v, w]/(uw - v^2)`}</M> and{' '}
          <M>{String.raw`S_\bullet = k[x, y]`}</M> (with all variables having degree{' '}
          <M>{String.raw`1`}</M>). By <Ref to="/ch08#n8.2.I">Exercise 8.2.I</Ref>, we have an
          isomorphism <M>{String.raw`\Proj R_\bullet \iso \Proj S_\bullet`}</M> (via the Veronese
          embedding <M>{String.raw`\nu_2`}</M>). Show that this isomorphism is not induced by a map
          of graded rings <M>{String.raw`S_\bullet \to R_\bullet`}</M>.
        </p>
      </Exercise>

      <p id="n16.4.7" className="scroll-mt-24">
        <RunIn>16.4.7. Remark.</RunIn>
        You may be able to show that after &ldquo;regrading&rdquo;, the isomorphism{' '}
        <M>{String.raw`\Proj R_\bullet \iso \Proj S_\bullet`}</M> <em>does</em> arise from a map of
        graded rings (<M>{String.raw`S_{2\bullet} \to R_\bullet`}</M>).{' '}
        <Ref to="/ch19#n19.11.B">Exercise 19.11.B</Ref> gives an example where it is not possible to
        patch the lack of maps of graded rings by just regrading.
      </p>

      <Exercise num="16.4.I" title="an early look at intersection theory, related to Bézout's Theorem">
        <p>
          A classical definition of the degree of a curve in projective space is as follows:
          intersect it with a &ldquo;general&rdquo; hyperplane, and count the number of points of
          intersection, with appropriate multiplicity. We interpret this in the case of{' '}
          <M>{String.raw`\pi \colon \P^1_k \to \P^n_k`}</M>. Show that there is a hyperplane{' '}
          <M>{String.raw`H`}</M> of <M>{String.raw`\P^n_k`}</M> not containing{' '}
          <M>{String.raw`\pi(\P^1_k)`}</M>. Equivalently,{' '}
          <M>{String.raw`\pi^* H \in \Gamma(\P^1, \sO_{\P^1}(d))`}</M> (interpreted as the pullback
          of a section of <M>{String.raw`\sO_{\P^n}(1)`}</M>) is not <M>{String.raw`0`}</M>. Show
          that the number of zeros of <M>{String.raw`\pi^* H`}</M> is precisely{' '}
          <M>{String.raw`d`}</M>. (You will have to define &ldquo;appropriate
          multiplicity&rdquo;. What does it mean geometrically if <M>{String.raw`\pi`}</M> is a
          closed embedding, and <M>{String.raw`\pi^* H`}</M> has a double zero? Aside: Can you make
          sense of this even if <M>{String.raw`\pi`}</M> is not a closed embedding?) Thus this
          classical notion of degree agrees with the notion of degree in Exercise 16.4.G. (See{' '}
          <Ref to="/ch08#n8.2.E">Exercise 8.2.E</Ref> for another case of{' '}
          <C id="bezouts-theorem">B&eacute;zout&rsquo;s Theorem</C>. Here we intersect a degree{' '}
          <M>{String.raw`d`}</M> curve with a degree <M>{String.raw`1`}</M> hyperplane; there we
          intersect a degree <M>{String.raw`1`}</M> curve with a degree{' '}
          <M>{String.raw`d`}</M> <C id="hypersurface">hypersurface</C>.{' '}
          <Ref to="/ch18#n18.6.K">Exercise 18.6.K</Ref> will give a common generalization.)
        </p>
      </Exercise>

      <p id="n16.4.8" className="scroll-mt-24">
        <RunIn>16.4.8. <em>Example: The Segre embedding revisited.</em></RunIn>
        The <C id="segre-embedding">Segre embedding</C> can also be interpreted in this way. This is
        a useful excuse to define some notation. Suppose <M>{String.raw`\sF`}</M> is a quasicoherent
        sheaf on a <M>{String.raw`Z`}</M>-scheme <M>{String.raw`X`}</M>, and{' '}
        <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on a <M>{String.raw`Z`}</M>-scheme{' '}
        <M>{String.raw`Y`}</M>. Let <M>{String.raw`\pi_X, \pi_Y`}</M> be the projections from{' '}
        <M>{String.raw`X \times_Z Y`}</M> to <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> respectively. Then <M>{String.raw`\sF \boxtimes \sG`}</M>{' '}
        (pronounced &ldquo;<M>{String.raw`\sF`}</M> box-times <M>{String.raw`\sG`}</M>&rdquo;) is
        defined to be <M>{String.raw`\pi_X^* \sF \otimes \pi_Y^* \sG`}</M>. In particular,{' '}
        <M>{String.raw`\sO_{\P^m \times \P^n}(a, b)`}</M> is defined to be{' '}
        <M>{String.raw`\sO_{\P^m}(a) \boxtimes \sO_{\P^n}(b)`}</M> (over any base{' '}
        <M>{String.raw`Z`}</M>). The Segre embedding{' '}
        <M>{String.raw`\P^m \times \P^n \to \P^{mn+m+n}`}</M> corresponds to the complete linear
        series for the invertible sheaf <M>{String.raw`\sO(1, 1)`}</M>.
      </p>

      <p>
        When we first saw the Segre embedding in <Ref to="/ch09#s9.6">&sect;9.6</Ref>, we saw (in
        different language) that this complete linear series is base-point-free. We also checked by
        hand (<Ref to="/ch09#n9.6.1">&sect;9.6.1</Ref>) that it is a closed embedding, essentially
        by Exercise 16.4.D.
      </p>

      <p>
        Recall that if <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M> are both
        base-point-free invertible sheaves on a scheme <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`\sL \otimes \sM`}</M> is also base-point-free (
        <Ref to="/ch15#n15.3.B">Exercise 15.3.B</Ref>, see also{' '}
        <Ref to="/ch15#n15.3.4">Definition 15.3.4</Ref>). We may interpret this fact using the Segre
        embedding (under reasonable hypotheses on <M>{String.raw`X`}</M>). If{' '}
        <M>{String.raw`\phi_{\sL} \colon X \to \P^M`}</M> is a morphism corresponding to a
        (base-point-free) linear series based on <M>{String.raw`\sL`}</M>, and{' '}
        <M>{String.raw`\phi_{\sM} \colon X \to \P^N`}</M> is a morphism corresponding to a linear
        series on <M>{String.raw`\sM`}</M>, then the Segre embedding yields a morphism{' '}
        <M>{String.raw`X \to \P^M \times \P^N \to \P^{(M+1)(N+1)-1}`}</M>, which corresponds to a
        base-point-free series of sections of <M>{String.raw`\sL \otimes \sM`}</M>.
      </p>

      <Expand kind="widget" title="Box-times, and the arithmetic of the Segre embedding">
        <p>
          <M>{String.raw`\sF \boxtimes \sG`}</M> is just &ldquo;pull each sheaf up to the product
          and tensor&rdquo;, and once you believe that, the Segre embedding becomes an exercise in
          multiplying two numbers: sections of <M>{String.raw`\sO(a,b)`}</M> are products of a
          degree-<M>{String.raw`a`}</M> form in one set of variables with a degree-
          <M>{String.raw`b`}</M> form in the other. Check the identity{' '}
          <M>{String.raw`(m+1)(n+1) - 1 = mn + m + n`}</M> for yourself on the dials.
        </p>
        <SegreBoxWidget />
      </Expand>

      <Exercise num="16.4.J" title="fun">
        <p>
          Suppose <M>{String.raw`X`}</M> is a quasiprojective <M>{String.raw`k`}</M>-scheme, and{' '}
          <M>{String.raw`\pi \colon \P^n_k \to X`}</M> is any morphism (over{' '}
          <M>{String.raw`k`}</M>). Show that either the image of <M>{String.raw`\pi`}</M> has
          dimension <M>{String.raw`n`}</M>, or <M>{String.raw`\pi`}</M> contracts{' '}
          <M>{String.raw`\P^n_k`}</M> to a point. In particular, there are no nonconstant maps from
          projective space to a smaller-dimensional quasi-projective{' '}
          <C id="variety">variety</C>. Hint: if <M>{String.raw`X \subset \P^N`}</M>, define{' '}
          <M>{String.raw`d`}</M> by{' '}
          <M>{String.raw`\pi^* \sO_{\P^N}(1) \iso \sO_{\P^n_k}(d)`}</M>. Try to show that{' '}
          <M>{String.raw`d = 0`}</M>. To do that, show that if{' '}
          <M>{String.raw`m \leq n`}</M> then <M>{String.raw`m`}</M> nonempty hypersurfaces in{' '}
          <M>{String.raw`\P^n`}</M> have nonempty intersection. For this, use the fact that any
          nonempty hypersurface in <M>{String.raw`\P^n_k`}</M> has nonempty intersection with any
          subscheme of dimension at least <M>{String.raw`1`}</M> (
          <Ref to="/ch11#n11.3.C">Exercise 11.3.C(a)</Ref>).
        </p>
      </Exercise>

      <Exercise num="16.4.K">
        <p>
          Explain how <M>{String.raw`\mathrm{GL}_n`}</M> acts (nontrivially!) on{' '}
          <M>{String.raw`\P^{n-1}`}</M> (over <M>{String.raw`\Z`}</M>, or over a field of your
          choice). (The <C id="group-scheme">group scheme</C>{' '}
          <M>{String.raw`\mathrm{GL}_n`}</M> was defined in{' '}
          <Ref to="/ch06#n6.6.N">Exercise 6.6.N</Ref>. The <em>action</em> of a group scheme
          appeared earlier in <Ref to="/ch06#n6.6.S">Exercise 6.6.S(a)</Ref>.) Hint: this is much
          more easily done with the language of functors,{' '}
          <Ref to="/ch06#s6.6">&sect;6.6</Ref>, using our functorial description of projective space
          (<Ref to="/ch16#n16.4.2">&sect;16.4.2</Ref>), than with our old description of projective
          space in terms of patches. (A generalization to the{' '}
          <C id="grassmannian">Grassmannian</C> will be given in Exercise 16.7.L.)
        </p>
      </Exercise>

      <p id="n16.4.9" className="scroll-mt-24">
        <RunIn>16.4.9. Remark.</RunIn>
        Over an <C id="algebraically-closed-field">algebraically closed field</C>{' '}
        <M>{String.raw`\overline{k}`}</M>, <M>{String.raw`\mathrm{GL}_n`}</M> acts transitively on
        the closed points of <M>{String.raw`\P^n_{\overline{k}}`}</M>, and the stabilizer of the
        point <M>{String.raw`[1, 0, \cdots , 0]`}</M> consists of the subgroup{' '}
        <M>{String.raw`P`}</M> of matrices with <M>{String.raw`0`}</M>&rsquo;s in the first column
        below the first row. (Side Remark: the point is better written as a column vector, so the{' '}
        <M>{String.raw`\mathrm{GL}_n`}</M>-action can be interpreted as matrix multiplication in the
        usual way.) This suggests that <M>{String.raw`\P^{n-1}_{\overline{k}}`}</M> is the quotient{' '}
        <M>{String.raw`\mathrm{GL}_n/P`}</M>. This is largely true; but we first would have to make
        sense of the notion of group quotient.
      </p>

      <p id="n16.4.10" className="scroll-mt-24">
        <RunIn>
          16.4.10. <Stars n={2} />A proper nonprojective <M>{String.raw`k`}</M>-variety &mdash; and
          gluing schemes along closed subschemes.
        </RunIn>
      </p>

      <p>
        We conclude by using what we have developed to describe an example of a scheme that is
        proper but not projective (promised in{' '}
        <Ref to="/ch10#n10.3.6">Remark 10.3.6</Ref>). We use a construction that looks so
        fundamental that you may be surprised to find that we won&rsquo;t use it in any meaningful
        way later.
      </p>

      <p>
        Fix an algebraically closed field <M>{String.raw`k`}</M>. For{' '}
        <M>{String.raw`i = 1, 2`}</M>, let <M>{String.raw`X_i \iso \P^3_k`}</M>,{' '}
        <M>{String.raw`Z_i`}</M> be a line in <M>{String.raw`X_i`}</M>, and{' '}
        <M>{String.raw`Z'_i`}</M> be a regular conic in <M>{String.raw`X_i`}</M> disjoint from{' '}
        <M>{String.raw`Z_i`}</M> (both <M>{String.raw`Z_i`}</M> and{' '}
        <M>{String.raw`Z'_i`}</M> isomorphic to <M>{String.raw`\P^1_k`}</M>). The construction of{' '}
        <Ref to="/ch16#n16.4.11">&sect;16.4.11</Ref> will allow us to glue{' '}
        <M>{String.raw`X_1`}</M> to <M>{String.raw`X_2`}</M> so that{' '}
        <M>{String.raw`Z_1`}</M> is identified with <M>{String.raw`Z'_2`}</M> and{' '}
        <M>{String.raw`Z'_1`}</M> is identified with <M>{String.raw`Z_2`}</M>, see Figure 16.2. (You
        will be able to make this precise after reading{' '}
        <Ref to="/ch16#n16.4.11">&sect;16.4.11</Ref>.) The result, call it{' '}
        <M>{String.raw`X`}</M>, is proper, by Exercise 16.4.O.
      </p>

      <Fig id="16.2" />

      <Expand kind="widget" title="Why the glued pair of P³'s can never be embedded">
        <p>
          Figure 16.2 is a bookkeeping trap laid with degrees. A putative embedding gives a line
          bundle <M>{String.raw`\sL`}</M> that restricts to{' '}
          <M>{String.raw`\sO_{X_1}(n_1)`}</M> and <M>{String.raw`\sO_{X_2}(n_2)`}</M>, with both{' '}
          <M>{String.raw`n_i > 0`}</M>. A line has degree <M>{String.raw`1`}</M> and a conic has
          degree <M>{String.raw`2`}</M>, so restricting <M>{String.raw`\sL`}</M> to the four curves
          gives <M>{String.raw`n_1, 2n_1, n_2, 2n_2`}</M>. The gluing forces the line of one{' '}
          <M>{String.raw`\P^3`}</M> to <em>be</em> the conic of the other, and two positive integers
          cannot satisfy <M>{String.raw`n_1 = 2n_2`}</M> and <M>{String.raw`2n_1 = n_2`}</M>. Turn
          the dials and try.
        </p>
        <GlueP3Widget />
      </Expand>

      <p>
        Then <M>{String.raw`X`}</M> is not projective. For if it were, then it would be embedded in
        projective space by some invertible sheaf <M>{String.raw`\sL`}</M>. If{' '}
        <M>{String.raw`X`}</M> is embedded, then <M>{String.raw`X_1`}</M> is too, so{' '}
        <M>{String.raw`\sL`}</M> must restrict to an invertible sheaf on{' '}
        <M>{String.raw`X_1`}</M> of the form <M>{String.raw`\sO_{X_1}(n_1)`}</M>, where{' '}
        <M>{String.raw`n_1 > 0`}</M>. You can check that the restriction of{' '}
        <M>{String.raw`\sL`}</M> to <M>{String.raw`Z_1`}</M> is{' '}
        <M>{String.raw`\sO_{Z_1}(n_1)`}</M>, and the restriction of <M>{String.raw`\sL`}</M> to{' '}
        <M>{String.raw`Z'_1`}</M> is <M>{String.raw`\sO_{Z'_1}(2n_1)`}</M>. Symmetrically, the
        restriction of <M>{String.raw`\sL`}</M> to <M>{String.raw`Z_2`}</M> is{' '}
        <M>{String.raw`\sO_{Z_2}(n_2)`}</M> for some <M>{String.raw`n_2 > 0`}</M>, and the
        restriction of <M>{String.raw`\sL`}</M> to <M>{String.raw`Z'_2`}</M> is{' '}
        <M>{String.raw`\sO_{Z'_2}(2n_2)`}</M>. But after gluing,{' '}
        <M>{String.raw`Z_1 = Z'_2`}</M>, and <M>{String.raw`Z'_1 = Z_2`}</M>, so we have{' '}
        <M>{String.raw`n_1 = 2n_2`}</M> and <M>{String.raw`2n_1 = n_2`}</M>, which is impossible.
      </p>

      <p id="n16.4.11" className="scroll-mt-24">
        <RunIn>
          16.4.11. <em>Gluing two schemes together along isomorphic closed subschemes.</em>
        </RunIn>
      </p>

      <p>
        It is straightforward to show that you can <C id="gluing">glue</C> two schemes along
        isomorphic <C id="open-subscheme">open subschemes</C>. (More precisely, if{' '}
        <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are schemes, with open subschemes{' '}
        <M>{String.raw`U_1`}</M> and <M>{String.raw`U_2`}</M> respectively, and an isomorphism{' '}
        <M>{String.raw`U_1 \iso U_2`}</M>, you can make sense of gluing{' '}
        <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> along{' '}
        <M>{String.raw`U_1 \iso U_2`}</M>. You should think this through.) You can similarly glue
        two schemes along isomorphic <em><C id="closed-subscheme">closed</C></em> subschemes. We now
        make this precise. Suppose <M>{String.raw`Z_1 \into X_1`}</M> and{' '}
        <M>{String.raw`Z_2 \into X_2`}</M> are closed embeddings, and{' '}
        <M>{String.raw`\phi \colon Z_1 \overset{\sim}{\longrightarrow} Z_2`}</M> is an isomorphism.
        We will explain how to glue <M>{String.raw`X_1`}</M> to <M>{String.raw`X_2`}</M> along{' '}
        <M>{String.raw`\phi`}</M>. The result will be called{' '}
        <M>{String.raw`X_1 \coprod_\phi X_2`}</M>.
      </p>

      <p id="n16.4.12" className="scroll-mt-24">
        <RunIn>16.4.12. <em>Motivating example.</em></RunIn>
        Our motivating example is if <M>{String.raw`X_i = \Spec A_i`}</M> and{' '}
        <M>{String.raw`Z_i = \Spec A_i/I_i`}</M>, and <M>{String.raw`\phi`}</M> corresponds to{' '}
        <M>{String.raw`\phi^\sharp \colon A_2/I_2 \overset{\sim}{\longrightarrow} A_1/I_1`}</M>.
        Then the result will be <M>{String.raw`\Spec R`}</M>, where <M>{String.raw`R`}</M> is the
        ring of consisting of ordered pairs{' '}
        <M>{String.raw`(a_1, a_2) \in A_1 \times A_2`}</M> that &ldquo;agree via{' '}
        <M>{String.raw`\phi`}</M>&rdquo;. More precisely, this is a fibered product of rings:
      </p>

      <MD>{String.raw`R := A_1 \times_{\phi^\sharp \,\colon\, A_1/I_1 \to A_2/I_2} A_2.`}</MD>

      <Expand kind="widget" title="Glue two lines at a point and get a node">
        <p>
          The smallest instance of the fibered product of rings is worth building by hand. Take{' '}
          <M>{String.raw`A_1 = k[x]`}</M>, <M>{String.raw`A_2 = k[y]`}</M>,{' '}
          <M>{String.raw`I_1 = (x)`}</M>, <M>{String.raw`I_2 = (y)`}</M>, so{' '}
          <M>{String.raw`Z_1`}</M> and <M>{String.raw`Z_2`}</M> are both the origin. A pair{' '}
          <M>{String.raw`(a_1(x), a_2(y))`}</M> lies in <M>{String.raw`R`}</M> exactly when the two
          constant terms agree, and <M>{String.raw`R \iso k[x,y]/(xy)`}</M>: two axes meeting at a
          point. Turning the constant terms is enough to see the whole condition.
        </p>
        <FiberedProductRingWidget />
      </Expand>

      <p id="n16.4.13" className="scroll-mt-24">
        <RunIn>16.4.13. <em>The general construction, as a locally ringed space.</em></RunIn>
        In our general situation, we might wish to cover <M>{String.raw`X_1`}</M> and{' '}
        <M>{String.raw`X_2`}</M> by open charts of this form. We would then have to worry about
        gluing and choices, so to avoid this, we instead first construct{' '}
        <M>{String.raw`X_1 \coprod_\phi X_2`}</M> as a{' '}
        <C id="locally-ringed-space">locally ringed space</C>. As a topological space, the
        definition is clear: we glue the underlying sets together along the underlying sets of{' '}
        <M>{String.raw`Z_1 \iso Z_2`}</M>, and topologize it so that a subset of{' '}
        <M>{String.raw`X_1 \coprod_\phi X_2`}</M> is open if and only if its restrictions to{' '}
        <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are both open. For convenience, let{' '}
        <M>{String.raw`Z`}</M> be the image of <M>{String.raw`Z_1`}</M> (or equivalently{' '}
        <M>{String.raw`Z_2`}</M>) in <M>{String.raw`X_1 \coprod_\phi X_2`}</M>. We next define the
        stalk of the structure sheaf at any point{' '}
        <M>{String.raw`p \in X_1 \coprod_\phi X_2`}</M>. If{' '}
        <M>{String.raw`p \in X_i \setminus Z = (X_1 \coprod_\phi X_2) \setminus X_{3-i}`}</M>{' '}
        (hopefully the meaning of this is clear), we define the stalk as{' '}
        <M>{String.raw`\sO_{X_i,p}`}</M>. If <M>{String.raw`p \in X_1 \cap X_2`}</M>, we define the
        stalk to consist of elements{' '}
        <M>{String.raw`(s_1, s_2) \in \sO_{X_1,p} \times \sO_{X_2,p}`}</M> which agree in{' '}
        <M>{String.raw`\sO_{Z_1,p} \iso \sO_{Z_2,p}`}</M>. The meaning of everything in this
        paragraph will be clear to you if you can do the following.
      </p>

      <Exercise num="16.4.L">
        <p>
          Define the structure sheaf of{' '}
          <M>{String.raw`\sO_{X_1 \coprod_\phi X_2}`}</M> in terms of compatible germs. (What should
          it mean for germs to be compatible? Hint: for <M>{String.raw`z \in Z`}</M>, suppose we
          have open subsets <M>{String.raw`U_1`}</M> of <M>{String.raw`X_1`}</M> and{' '}
          <M>{String.raw`U_2`}</M> of <M>{String.raw`X_2`}</M>, with{' '}
          <M>{String.raw`U_1 \cap Z = U_2 \cap Z`}</M>, so <M>{String.raw`U_1`}</M> and{' '}
          <M>{String.raw`U_2`}</M> glue together to give an open subset{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`X_1 \coprod_\phi X_2`}</M>. Suppose we also have
          functions <M>{String.raw`f_1`}</M> on <M>{String.raw`U_1`}</M> and{' '}
          <M>{String.raw`f_2`}</M> on <M>{String.raw`U_2`}</M> that &ldquo;agree on{' '}
          <M>{String.raw`U \cap Z`}</M>&rdquo; &mdash; what does that mean? Then we declare that the
          germs of the &ldquo;function on <M>{String.raw`U`}</M> obtained by gluing together{' '}
          <M>{String.raw`f_1`}</M> and <M>{String.raw`f_2`}</M>&rdquo; are compatible.) Show that
          the resulting ringed space is a locally ringed space.
        </p>
      </Exercise>

      <p>
        We next want to show that the locally ringed space{' '}
        <M>{String.raw`X_1 \coprod_\phi X_2`}</M> is a scheme. Clearly it is a scheme away from{' '}
        <M>{String.raw`Z`}</M>. We first verify a special case.
      </p>

      <Exercise num="16.4.M">
        <p>
          Show that in Example 16.4.12 the construction of{' '}
          <Ref to="/ch16#n16.4.13">&sect;16.4.13</Ref> indeed yields{' '}
          <M>{String.raw`\Spec(A_1 \times_{\phi^\sharp} A_2)`}</M>.
        </p>
      </Exercise>

      <Exercise num="16.4.N">
        <p>
          In the general case, suppose <M>{String.raw`x \in Z`}</M>. Show that there is an affine
          open subset <M>{String.raw`\Spec A_i \subset X_i`}</M> such that{' '}
          <M>{String.raw`Z \cap \Spec A_1 = Z \cap \Spec A_2`}</M>. Then use Exercise 16.4.L to show
          that <M>{String.raw`X_1 \coprod_\phi X_2`}</M> is a scheme in an open neighborhood of{' '}
          <M>{String.raw`x`}</M>, and thus a scheme.
        </p>
      </Exercise>

      <p id="n16.4.14" className="scroll-mt-24">
        <RunIn>16.4.14. <em>Remarks.</em></RunIn>
      </p>

      <p>
        (a) As the notation suggests, this is a fibered <C id="coproduct">coproduct</C> in the
        category of schemes, and indeed in the category of locally ringed spaces. We won&rsquo;t
        need this fact, but you can prove it if you wish; it isn&rsquo;t hard. Unlike the situation
        for products, fibered coproducts don&rsquo;t exist in general in the category of schemes.
        Miraculously (and for reasons that are specific to schemes), the resulting cofibered diagram
        is <em>also</em> a <em>fibered</em> diagram. This has pleasant ramifications. For example,
        this construction &ldquo;behaves well with respect to&rdquo; (or &ldquo;commutes
        with&rdquo;) <C id="base-change">base change</C>; this can help with Exercise 16.4.O(a), but
        if you use it, you have to prove it.
      </p>

      <p>
        (b) Here are some interesting questions to think through: Can we recover the gluing locus
        from the &ldquo;glued scheme&rdquo; <M>{String.raw`X_1 \coprod_\phi X_2`}</M> and the two
        closed subschemes <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M>? (Yes.) When is a
        scheme <M>{String.raw`X`}</M> the gluing of two closed subschemes{' '}
        <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> along their{' '}
        <C id="scheme-theoretic-intersection">scheme-theoretic intersection</C>? (Answer: When the
        scheme-theoretic union of <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> is the
        entire scheme <M>{String.raw`X`}</M>.)
      </p>

      <p>
        (c) You might hope that if you have a single scheme <M>{String.raw`X`}</M> with two disjoint
        closed subschemes <M>{String.raw`W'`}</M> and <M>{String.raw`W''`}</M>, and an isomorphism{' '}
        <M>{String.raw`W' \to W''`}</M>, then you should be able to glue{' '}
        <M>{String.raw`X`}</M> to itself along <M>{String.raw`W' \to W''`}</M>. This construction
        doesn&rsquo;t work, and indeed it may not be possible. You can still make sense of the
        quotient as an <em><C id="algebraic-space">algebraic space</C></em>, which we will not
        define here.
      </p>

      <Exercise num="16.4.O">
        <p>
          We continue to use the notation <M>{String.raw`X_i`}</M>,{' '}
          <M>{String.raw`\phi`}</M>, etc. Suppose we are working in the category of{' '}
          <M>{String.raw`A`}</M>-schemes.
        </p>
        <p>
          (a) If <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are universally closed, show
          that <M>{String.raw`X_1 \coprod_\phi X_2`}</M> is as well.
        </p>
        <p>
          (b) If <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are{' '}
          <C id="separated">separated</C>, show that{' '}
          <M>{String.raw`X_1 \coprod_\phi X_2`}</M> is as well.
        </p>
        <p>
          (c) If <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are finite type over a{' '}
          <em>Noetherian</em> ring <M>{String.raw`A`}</M>, show that{' '}
          <M>{String.raw`X_1 \coprod_\phi X_2`}</M> is as well. (Hint: Reduce to the
          &ldquo;affine&rdquo; case of the Motivating Example 16.4.12. Choose generators{' '}
          <M>{String.raw`x_1, ..., x_n`}</M> of <M>{String.raw`A_1`}</M>, and{' '}
          <M>{String.raw`y_1, ..., y_n`}</M>, such that <M>{String.raw`x_i`}</M> modulo{' '}
          <M>{String.raw`I_1`}</M> agrees with <M>{String.raw`y_i`}</M> modulo{' '}
          <M>{String.raw`I_2`}</M> via <M>{String.raw`\phi`}</M>. Choose generators{' '}
          <M>{String.raw`g_1, \dots, g_m`}</M> of <M>{String.raw`I_2`}</M> &mdash; here use
          Noetherianness of <M>{String.raw`A`}</M>. Show that{' '}
          <M>{String.raw`(x_i, y_i)`}</M> and <M>{String.raw`(0, g_i)`}</M> generate{' '}
          <M>{String.raw`R \subset A_1 \times A_2`}</M>, as follows. Suppose{' '}
          <M>{String.raw`(a_1, a_2) \in R`}</M>. Then there is some polynomial{' '}
          <M>{String.raw`m`}</M> such that{' '}
          <M>{String.raw`a_1 = m(x_1, \dots, x_n)`}</M>. Hence{' '}
          <M>{String.raw`(a_1, a_2) - m((x_1, y_1), \dots, (x_n, y_n)) = (0, a'_2)`}</M> for some{' '}
          <M>{String.raw`a'_2 \in I_2`}</M>. Then <M>{String.raw`a'_2`}</M> can be written as{' '}
          <M>{String.raw`\sum_{i=1}^m \ell_i(y_1, \dots, y_n) g_i`}</M>. But then{' '}
          <M>{String.raw`(0, a'_2) = \sum_{i=1}^m \ell_i((x_1, y_1), \dots, (x_n, y_n))(0, g_i)`}</M>
          .)
        </p>
      </Exercise>

      <p>
        Thus if <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are proper, so is{' '}
        <M>{String.raw`X_1 \coprod_\phi X_2`}</M>.
      </p>

      <p>
        On the other hand, we have just seen (<Ref to="/ch16#n16.4.10">&sect;16.4.10</Ref>) that if{' '}
        <M>{String.raw`X_1`}</M> and <M>{String.raw`X_2`}</M> are <em>projective</em>, then{' '}
        <M>{String.raw`X_1 \coprod_\phi X_2`}</M> needn&rsquo;t be projective.
      </p>
    </Section>
  )
}
