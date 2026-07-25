import {
  Section, M, MD, C, Expand, Fig, Definition, Proposition, Corollary, Theorem,
  Exercise, Proof, RunIn, Ref, Stars,
} from '@/ui'
import {
  DiagonalCoverWidget, HausdorffDiagonalWidget, DoubledOriginDiagonalWidget,
  SegreVeroneseWidget, SmallPropositionWidget, AffineIntersectionWidget,
  CancellationSetsWidget, GraphMorphismWidget,
} from './widgets'
import { NamedProof, TaggedDisplay } from './parts'

export default function S101() {
  return (
    <Section num="10.1" title="Separated morphisms (and quasiseparatedness done properly)">
      <p>
        <C id="separated-morphism">Separatedness</C> is a fundamental notion. It is the analog of
        the <C id="hausdorff">Hausdorff</C> condition for <C id="manifold">manifolds</C> (see
        Exercise <Ref to="/ch10#n10.1.A">10.1.A</Ref>), and as with Hausdorffness, this
        geometrically intuitive notion ends up being just the right hypothesis to make theorems
        work. Although the definition initially looks odd, in retrospect it is just perfect.
      </p>

      <p id="n10.1.1">
        <RunIn>10.1.1. Motivation.</RunIn>
        Let’s review why we like Hausdorffness. Recall that a{' '}
        <C id="topological-space">topological space</C> is <strong>Hausdorff</strong> if for every
        two points <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>, there are disjoint open
        neighborhoods of <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M>. The real line is
        Hausdorff, but the “real line with doubled origin” (of which Figure{' '}
        <Ref to="/ch04#fig4.6">4.6</Ref> may be taken as a sketch) is not. Many proofs and results
        about manifolds use Hausdorffness in an essential way. For example, the classification of
        compact one-dimensional manifolds is very simple, but if the Hausdorff condition were
        removed, we would have a very wild set.
      </p>

      <p>
        So once armed with this definition, we can cheerfully exclude the line with doubled origin
        from civilized discussion, and we can (finally) define the notion of a <em>variety</em>, in
        a way that corresponds to the classical definition.
      </p>

      <p>
        With our motivation from manifolds, we shouldn’t be surprised that all of our affine and
        projective <C id="scheme">schemes</C> are separated: certainly, in the land of manifolds,
        the Hausdorff condition comes for free for “subsets” of manifolds. (More precisely, if{' '}
        <M>{String.raw`Y`}</M> is a manifold, and <M>{String.raw`X`}</M> is a subset that satisfies
        all the hypotheses of a manifold except possibly Hausdorffness, then Hausdorffness comes for
        free. Similarly, we will see that{' '}
        <C id="locally-closed-embedding">locally closed embeddings</C> in something separated are
        also separated: combine Exercise <Ref to="/ch10#n10.1.B">10.1.B</Ref> and Proposition{' '}
        <Ref to="/ch10#n10.1.13">10.1.13</Ref>(a).)
      </p>

      <p>
        As an unexpected added bonus, a separated morphism to an{' '}
        <C id="affine-scheme">affine scheme</C> has the property that the intersection of two affine
        open sets in the source is affine (Proposition <Ref to="/ch10#n10.1.8">10.1.8</Ref>). This
        will make <C id="cech-cohomology">Čech cohomology</C> work very easily on{' '}
        (<C id="quasicompact">quasicompact</C>) schemes (Chapter <Ref to="/ch18">18</Ref>). You
        might consider this an analog of the fact that in <M>{String.raw`\R^n`}</M>, the
        intersection of two convex sets is also convex. As affine schemes are trivial from the point
        of view of quasicoherent cohomology, just as convex sets in <M>{String.raw`\R^n`}</M> have
        no cohomology, this metaphor is apt.
      </p>

      <p>
        A lesson arising from the construction is the importance of the{' '}
        <em>diagonal morphism</em>. More precisely, given a{' '}
        <C id="morphism-of-schemes">morphism</C> <M>{String.raw`\pi: X \to Y`}</M>, good
        consequences can be leveraged from good behavior of the{' '}
        <strong><C id="diagonal-morphism">diagonal morphism</C></strong>{' '}
        <M>{String.raw`\delta_\pi : X \to`}</M>{' '}
        <C id="fibered-product"><M>{String.raw`X \times_Y X`}</M></C> (the product of the identity
        morphism <M>{String.raw`X \to X`}</M> with itself), usually through fun diagram chases. This
        lesson applies across many fields of geometry. (Another nice gift of the diagonal morphism:
        it will give us a good algebraic definition of differentials, in Chapter{' '}
        <Ref to="/ch21">21</Ref>.)
      </p>

      <p>
        Grothendieck taught us that one should try to define properties of morphisms, not of
        objects; then we can say that an object has that property if its morphism to the final
        object has that property. We discussed this briefly at the start of Chapter{' '}
        <Ref to="/ch07">7</Ref>. In this spirit, separatedness will be a property of morphisms, not
        schemes.
      </p>

      <Expand kind="why" title="Why the diagonal, of all things?">
        <p>
          The diagonal <M>{String.raw`\Delta \subset X\times X`}</M> is the locus where the two
          coordinates of a pair of points of <M>{String.raw`X`}</M> are equal. Asking that it be
          closed is asking that “being equal” is a <em>closed condition</em>: if a family of pairs
          of points becomes equal in the limit, the pair was already there. That is the content of
          Hausdorffness, of uniqueness of limits, of the Reduced-to-Separated Theorem{' '}
          <Ref to="/ch10#n10.2.2">10.2.2</Ref>, and — once you allow the diagonal to be
          <em> fat</em> rather than merely closed — of the definition of differentials in Chapter{' '}
          <Ref to="/ch21">21</Ref>.
        </p>
        <p>
          The reason it is worth stating as a condition on a <em>morphism</em>{' '}
          <M>{String.raw`\pi: X \to Y`}</M> rather than on <M>{String.raw`X`}</M> alone is
          Grothendieck’s: every statement then automatically comes with a relative version, and the
          absolute version is recovered by taking <M>{String.raw`Y`}</M> to be the final object{' '}
          <M>{String.raw`\Spec \Z`}</M> (Exercise <Ref to="/ch10#n10.1.J">10.1.J</Ref>).
        </p>
      </Expand>

      <p id="n10.1.2">
        <RunIn>10.1.2. Defining separatedness.</RunIn>
        Before we define separatedness, we make an observation about all diagonal morphisms.
      </p>

      <Proposition num="10.1.3">
        <p>
          <em>
            Let <M>{String.raw`\pi: X \to Y`}</M> be a morphism of schemes. Then the diagonal
            morphism <M>{String.raw`\delta: X \to X\times_Y X`}</M> is a locally closed embedding.
          </em>
        </p>
      </Proposition>

      <p>
        We will often use <M>{String.raw`\delta`}</M> to denote a diagonal morphism. The
        corresponding <C id="locally-closed-subscheme">locally closed subscheme</C> of{' '}
        <M>{String.raw`X\times_Y X`}</M> (which we also call the <strong>diagonal</strong>) will be
        denoted <M>{String.raw`\Delta`}</M>.
      </p>

      <Proof>
        <p>
          We will describe a union of open subsets of <M>{String.raw`X\times_Y X`}</M> covering the
          image of <M>{String.raw`X`}</M>, such that the image of <M>{String.raw`X`}</M> is a closed
          embedding in this union.
        </p>
        <p>
          Say <M>{String.raw`Y`}</M> is covered with{' '}
          <C id="affine-open-set">affine open sets</C> <M>{String.raw`V_i`}</M> and{' '}
          <M>{String.raw`X`}</M> is covered with affine open sets <M>{String.raw`U_{ij}`}</M>, with{' '}
          <M>{String.raw`\pi: U_{ij} \to V_i`}</M>. Note that{' '}
          <M>{String.raw`U_{ij}\times_{V_i} U_{ij}`}</M> is an affine open subscheme of the product{' '}
          <M>{String.raw`X\times_Y X`}</M> (basically this is how we constructed the product, by
          gluing together affine building blocks). Then the diagonal is covered by these affine open
          subsets <M>{String.raw`U_{ij}\times_{V_i} U_{ij}`}</M>. (Any point{' '}
          <M>{String.raw`p \in X`}</M> lies in some <M>{String.raw`U_{ij}`}</M>; then{' '}
          <M>{String.raw`\delta(p) \in U_{ij}\times_{V_i} U_{ij}`}</M>. Figure{' '}
          <Ref to="/ch10#fig10.1">10.1</Ref> may be helpful.) Note that{' '}
          <M>{String.raw`\delta^{-1}(U_{ij}\times_{V_i} U_{ij}) = U_{ij}`}</M>: clearly{' '}
          <M>{String.raw`U_{ij} \subset \delta^{-1}(U_{ij}\times_{V_i} U_{ij})`}</M>, and because{' '}
          <M>{String.raw`\mathrm{pr}_1 \circ \delta = \id_X`}</M> (where{' '}
          <M>{String.raw`\mathrm{pr}_1`}</M> is the first projection),{' '}
          <M>{String.raw`\delta^{-1}(U_{ij}\times_{V_i} U_{ij}) \subset U_{ij}`}</M>. Finally, we
          check that <M>{String.raw`U_{ij} \to U_{ij}\times_{V_i} U_{ij}`}</M> is a{' '}
          <C id="closed-embedding">closed embedding</C>. Say{' '}
          <M>{String.raw`V_i = `}</M><C id="spec"><M>{String.raw`\Spec B`}</M></C> and{' '}
          <M>{String.raw`U_{ij} = \Spec A`}</M>. Then this corresponds to the natural{' '}
          <C id="ring-homomorphism">ring map</C>{' '}
          <C id="tensor-product"><M>{String.raw`A\otimes_B A`}</M></C>{' '}
          <M>{String.raw`\to A`}</M> (<M>{String.raw`a_1\otimes a_2 \mapsto a_1a_2`}</M>), which is
          obviously surjective.
        </p>
      </Proof>

      <p>
        The open subsets we described may not cover <M>{String.raw`X\times_Y X`}</M>, so we have not
        shown that <M>{String.raw`\delta`}</M> is a closed embedding.
      </p>

      <Definition num="10.1.4">
        <p>
          A morphism <M>{String.raw`\pi: X \to Y`}</M> is <strong>separated</strong> if the diagonal
          morphism <M>{String.raw`\delta_\pi : X \to X\times_Y X`}</M> is a closed embedding. An{' '}
          <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M> is said to be{' '}
          <strong>separated over</strong> <M>{String.raw`A`}</M> if the{' '}
          <C id="structure-morphism">structure morphism</C>{' '}
          <M>{String.raw`X \to \Spec A`}</M> is separated. When people say that a scheme (rather
          than a morphism) <M>{String.raw`X`}</M> is separated, they mean implicitly that some
          “structure morphism” is separated. For example, if they are talking about{' '}
          <M>{String.raw`A`}</M>-schemes, they mean that <M>{String.raw`X`}</M> is separated over{' '}
          <M>{String.raw`A`}</M>.
        </p>
      </Definition>

      <p>
        Thanks to Proposition <Ref to="/ch10#n10.1.3">10.1.3</Ref> (and once you show that a locally
        closed embedding whose image is closed is actually a closed embedding), a morphism is
        separated if and only if the diagonal <M>{String.raw`\Delta`}</M> is a closed subset — a
        purely topological condition on the diagonal. This is reminiscent of a definition of
        Hausdorff, as the next exercise shows.
      </p>

      <Exercise num="10.1.A" title="Unimportant; for those seeking topological motivation">
        <p>
          Show that a topological space <M>{String.raw`X`}</M> is Hausdorff if and only if the
          diagonal is a closed subset of <M>{String.raw`X \times X`}</M>. (The reason separatedness
          of schemes doesn’t give Hausdorffness — i.e., that for any two open points{' '}
          <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> there aren’t necessarily disjoint open
          neighborhoods — is that in the category of schemes, the topological space{' '}
          <M>{String.raw`X \times X`}</M> is not in general the product of the topological space{' '}
          <M>{String.raw`X`}</M> with itself, see <Ref to="/ch09#s9.1">§9.1.2</Ref>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Move two points and watch the diagonal">
        <HausdorffDiagonalWidget />
      </Expand>

      <Fig id="10.1" />

      <Expand kind="widget" title="Cover the diagonal with charts U_ij × U_ij">
        <p>
          The picture in Figure <Ref to="/ch10#fig10.1">10.1</Ref> is the whole proof of
          Proposition <Ref to="/ch10#n10.1.3">10.1.3</Ref>: the boxes always cover the diagonal, and
          they generally do not cover the square.
        </p>
        <DiagonalCoverWidget />
      </Expand>

      <Exercise num="10.1.B" title="Important, easy">
        <p>
          Show locally closed embeddings (and in particular{' '}
          <C id="open-embedding">open</C> and closed embeddings) are separated. (Hint: Do this by
          hand. Alternatively, show that <C id="monomorphism">monomorphisms</C> are separated. Open
          and closed embeddings are monomorphisms, by Exercise{' '}
          <Ref to="/ch09#n9.2.G">9.2.G</Ref>.)
        </p>
      </Exercise>

      <Exercise num="10.1.C" title="Important, easy">
        <p>
          Show that every morphism of affine schemes is separated. (Hint: this was essentially done
          in the proof of Proposition <Ref to="/ch10#n10.1.3">10.1.3</Ref>.)
        </p>
      </Exercise>

      <Exercise num="10.1.D">
        <p>
          Show that the line with doubled origin (Example{' '}
          <Ref to="/ch04#n4.4.5">4.4.5</Ref>) is not separated, by verifying that the image of the
          diagonal morphism is not closed. (Another argument is given below, in Exercise{' '}
          <Ref to="/ch10#n10.2.C">10.2.C</Ref>. A fancy argument is given in Exercise{' '}
          <Ref to="/ch12#n12.7.C">12.7.C</Ref>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Four origins, two of them on the diagonal">
        <DoubledOriginDiagonalWidget />
      </Expand>

      <p>
        We next come to our first example of something separated but not affine. The following
        single calculation will imply that all{' '}
        <C id="quasiprojective">quasiprojective</C> <M>{String.raw`A`}</M>-schemes are
        separated (once we know that the composition of separated morphisms are separated,
        Proposition <Ref to="/ch10#n10.1.13">10.1.13</Ref>).
      </p>

      <Proposition num="10.1.5">
        <p>
          <em>
            The morphism <C id="projective-space"><M>{String.raw`\P^n_A`}</M></C>{' '}
            <M>{String.raw`\to \Spec A`}</M> is separated.
          </em>
        </p>
      </Proposition>

      <p>
        We give two proofs. The first is by direct calculation. The second requires no calculation,
        and just requires that you remember some classical constructions described earlier.
      </p>

      <NamedProof lead="Proof 1: Direct calculation.">
        <p>
          We cover <M>{String.raw`\P^n_A \times_A \P^n_A`}</M> with open sets of the form{' '}
          <M>{String.raw`U_i \times_A U_j`}</M>, where <M>{String.raw`U_0, \ldots, U_n`}</M> form
          the “usual” affine open cover. The case <M>{String.raw`i = j`}</M> was taken care of
          before, in the proof of Proposition <Ref to="/ch10#n10.1.3">10.1.3</Ref>. If{' '}
          <M>{String.raw`i \neq j`}</M> then
        </p>
        <MD>{String.raw`U_i \times_A U_j \cong \Spec A[x_{0/i}, \ldots, x_{n/i}, y_{0/j}, \ldots, y_{n/j}]/(x_{i/i} - 1, y_{j/j} - 1).`}</MD>
        <p>
          Now the restriction of the diagonal <M>{String.raw`\Delta`}</M> is contained in{' '}
          <M>{String.raw`U_i`}</M> (as the diagonal morphism composed with projection to the first
          factor is the identity), and similarly is contained in <M>{String.raw`U_j`}</M>. Thus the
          diagonal morphism over <M>{String.raw`U_i \times_A U_j`}</M> is{' '}
          <M>{String.raw`U_i \cap U_j \to U_i \times_A U_j`}</M>. This is a closed embedding, as the
          corresponding map of rings
        </p>
        <MD>{String.raw`A[x_{0/i}, \ldots, x_{n/i}, y_{0/j}, \ldots, y_{n/j}] \to A[x_{0/i}, \ldots, x_{n/i}, x^{-1}_{j/i}]/(x_{i/i} - 1)`}</MD>
        <p>
          (given by <M>{String.raw`x_{k/i} \mapsto x_{k/i}`}</M>,{' '}
          <M>{String.raw`y_{k/j} \mapsto x_{k/i}/x_{j/i}`}</M>) is clearly a surjection (as each
          generator of the ring on the right is clearly in the image — note that{' '}
          <M>{String.raw`x^{-1}_{j/i}`}</M> is the image of <M>{String.raw`y_{i/j}`}</M>).
        </p>
      </NamedProof>

      <NamedProof lead="Proof 2: Classical geometry.">
        <p>
          Note that the diagonal morphism{' '}
          <M>{String.raw`\delta: \P^n_A \to \P^n_A \times_A \P^n_A`}</M> followed by the{' '}
          <C id="segre-embedding">Segre embedding</C>{' '}
          <M>{String.raw`S : \P^n_A \times_A \P^n_A \to \P^{n^2+2n}`}</M> (
          <Ref to="/ch09#s9.6">§9.6</Ref>, a closed embedding) can also be factored as the second{' '}
          <C id="veronese-embedding">Veronese embedding</C>{' '}
          <M>{String.raw`\nu_2 : \P^n_A \to \P^{\binom{n+2}{2}-1}`}</M> (
          <Ref to="/ch08#s8.2">§8.2.6</Ref>) followed by a linear map{' '}
          <M>{String.raw`L: \P^{\binom{n+2}{2}-1} \to \P^{n^2+2n}`}</M> (another closed embedding,
          Exercise <Ref to="/ch08#n8.2.D">8.2.D</Ref>), both of which are closed embeddings.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
 & \P^n_A \times_A \P^n_A & \\[2pt]
{\scriptstyle \delta}\nearrow\ {\scriptstyle \text{l. (?) cl. emb.}} & & {\scriptstyle \text{cl. emb.}}\ \searrow{\scriptstyle S} \\[2pt]
\P^n_A & & \P^{n^2+2n} \\[2pt]
{\scriptstyle \nu_2}\searrow\ {\scriptstyle \text{cl. emb.}} & & {\scriptstyle \text{cl. emb.}}\ \nearrow{\scriptstyle L} \\[2pt]
 & \P^{\binom{n+2}{2}-1} &
\end{array}`}</MD>
        <p>Informally, in coordinates:</p>
        <MD>{String.raw`\begin{array}{ccc}
 & ([x_0, x_1, \ldots, x_n],\, [x_0, x_1, \ldots, x_n]) & \\[2pt]
{\scriptstyle \delta}\nearrow & & \searrow{\scriptstyle S} \\[2pt]
[x_0, x_1, \ldots, x_n] & & \begin{bmatrix}
x_0^2, & x_0x_1, & \cdots & x_0x_n, \\
x_1x_0, & x_1^2, & \cdots & x_1x_n, \\
\vdots & \vdots & \ddots & \vdots \\
x_nx_0, & x_nx_1, & \cdots & x_n^2
\end{bmatrix} \\[2pt]
{\scriptstyle \nu_2}\searrow & & \nearrow{\scriptstyle L} \\[2pt]
 & [x_0^2, x_0x_1, \ldots, x_{n-1}x_n, x_n^2] &
\end{array}`}</MD>
        <p>
          The composed map <M>{String.raw`\P^n_A`}</M> may be written as{' '}
          <M>{String.raw`[x_0, \ldots, x_n] \mapsto [x_0^2, x_0x_1, x_0x_2, \ldots, x_n^2]`}</M>,
          where the subscripts on the right run over all ordered pairs{' '}
          <M>{String.raw`(i,j)`}</M> where <M>{String.raw`0 \leq i, j \leq n`}</M>.) This forces{' '}
          <M>{String.raw`\delta`}</M> to send closed sets to closed sets (or else{' '}
          <M>{String.raw`S \circ \delta`}</M> won’t, but <M>{String.raw`L \circ \nu_2`}</M> does).
        </p>
      </NamedProof>

      <Expand kind="widget" title="Watch δ, S, ν₂ and L line up">
        <SegreVeroneseWidget />
      </Expand>

      <p>
        We note for future reference a minor result proved in the course of Proof 1.
      </p>

      <Proposition num="10.1.6" title="Small">
        <p>
          <em>
            If <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> are open subsets of an{' '}
            <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M>, then{' '}
            <M>{String.raw`\Delta \cap (U \times_A V) \cong U \cap V`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        Figure <Ref to="/ch10#fig10.2">10.2</Ref> may help show why this is natural. You could also
        interpret this statement as
      </p>
      <MD>{String.raw`X \times_{(X\times_A X)} (U \times_A V) \cong U \times_X V`}</MD>
      <p>
        which follows from the magic diagram, Exercise <Ref to="/ch01#n1.3.S">1.3.S</Ref>.
      </p>

      <Fig id="10.2" />

      <Expand kind="widget" title="Slide the two windows U and V">
        <SmallPropositionWidget />
      </Expand>

      <Definition num="10.1.7" title="Important, finally!">
        <p>
          A <strong><C id="variety">variety</C></strong> over a{' '}
          <C id="field">field</C> <M>{String.raw`k`}</M>, or{' '}
          <strong><M>{String.raw`k`}</M>-variety</strong>, is a{' '}
          <C id="reduced-scheme">reduced</C>, separated scheme of{' '}
          <C id="finite-type">finite type</C> over <M>{String.raw`k`}</M>. For example, a
          reduced finite type affine <M>{String.raw`k`}</M>-scheme is a variety. (Do you see why
          separatedness holds?) The notion of variety generalizes our earlier notion of affine
          variety (<Ref to="/ch05#s5.3">§5.3.7</Ref>) and projective variety (
          <Ref to="/ch05#n5.3.E">§5.3.E</Ref>, see Proposition{' '}
          <Ref to="/ch10#n10.1.14">10.1.14</Ref>). (Notational caution: In some sources, the
          additional condition of <C id="irreducible">irreducibility</C> is imposed. Also, it is
          often assumed that <M>{String.raw`k`}</M> is{' '}
          <C id="algebraically-closed-field">algebraically closed</C>.)
        </p>
      </Definition>

      <p>
        Varieties over <M>{String.raw`k`}</M> form a <C id="category">category</C>: morphisms of{' '}
        <M>{String.raw`k`}</M>-varieties are just morphisms as <M>{String.raw`k`}</M>-schemes. We
        will shortly see (in Exercise <Ref to="/ch10#n10.1.L">10.1.L</Ref>) that such morphisms are
        automatically finite type and separated. (Of course, the category of varieties over an
        algebraically closed field <M>{String.raw`k`}</M> long predates modern scheme theory.)
      </p>

      <p>
        A <strong>subvariety</strong> of a variety <M>{String.raw`X`}</M> is a <em>reduced</em>{' '}
        locally closed subscheme of <M>{String.raw`X`}</M> (which you can quickly check is a variety
        itself). An open subvariety of <M>{String.raw`X`}</M> is an{' '}
        <C id="open-subscheme">open subscheme</C> of <M>{String.raw`X`}</M>. (Reducedness is
        automatic in this case.) A closed subvariety of <M>{String.raw`X`}</M> is a reduced{' '}
        <C id="closed-subscheme">closed subscheme</C> of <M>{String.raw`X`}</M>.
      </p>

      <p>
        If you have read the double-starred section on group objects in a category (
        <Ref to="/ch06#s6.6">§6.6.4</Ref>), you will automatically have the notion of a{' '}
        <strong><C id="group-variety">group variety</C></strong>. We will discuss this a bit more in{' '}
        <Ref to="/ch10#n10.3.9">§10.3.9</Ref>.
      </p>

      <Exercise num="10.1.E" title="Products of irreducible varieties over k̄ are irreducible varieties">
        <p>
          Use Exercise <Ref to="/ch09#n9.4.E">9.4.E</Ref> and properties of separatedness to show
          that the product of two irreducible <M>{String.raw`\overline{k}`}</M>-varieties is an
          irreducible <M>{String.raw`\overline{k}`}</M>-variety.
        </p>
      </Exercise>

      <Exercise
        num="10.1.F"
        star={2}
        title="Complex algebraic varieties yield complex analytic varieties; for those with sufficient background"
      >
        <p>
          Show that the <C id="analytification">analytification</C> (Exercises{' '}
          <Ref to="/ch05#n5.3.G">5.3.G</Ref> and <Ref to="/ch06#n6.3.N">6.3.N</Ref>) of a complex
          algebraic variety is a complex analytic variety.
        </p>
      </Exercise>

      <p>Here is a very handy consequence of separatedness.</p>

      <Proposition num="10.1.8">
        <p>
          <em>
            Suppose <M>{String.raw`X \to \Spec A`}</M> is a separated morphism to an affine scheme,
            and <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> are affine open subsets of{' '}
            <M>{String.raw`X`}</M>. Then <M>{String.raw`U \cap V`}</M> is an affine open subset of{' '}
            <M>{String.raw`X`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        Before proving this, we state a consequence that is otherwise nonobvious. If{' '}
        <M>{String.raw`X = \Spec A`}</M>, then the intersection of any two affine open subsets of{' '}
        <M>{String.raw`A`}</M> is an affine open subset. This is certainly not an obvious fact! We
        know the intersection of two{' '}
        <C id="distinguished-open-set">distinguished affine open sets</C> is affine (from{' '}
        <M>{String.raw`D(f) \cap D(g) = D(fg)`}</M>), but we have little handle on affine open sets
        in general.
      </p>

      <p>
        Warning: this property does not characterize separatedness. For example, if{' '}
        <M>{String.raw`A = \Spec k`}</M> and <M>{String.raw`X`}</M> is the line with doubled origin
        over <M>{String.raw`k`}</M>, then <M>{String.raw`X`}</M> also has this property.
      </p>

      <Proof>
        <p>
          By Proposition <Ref to="/ch10#n10.1.6">10.1.6</Ref>,{' '}
          <M>{String.raw`(U\times_A V)\cap \Delta \cong U\cap V`}</M>, where{' '}
          <M>{String.raw`\Delta`}</M> is the diagonal. But <M>{String.raw`U\times_A V`}</M> is
          affine (the fibered product of two affine schemes over an affine scheme is affine, Step 1
          of our construction of fibered products, Theorem{' '}
          <Ref to="/ch09#n9.1.1">9.1.1</Ref>), and <M>{String.raw`(U\times_A V)\cap\Delta`}</M> is a
          closed subscheme of the affine scheme <M>{String.raw`U\times_A V`}</M>, and hence{' '}
          <M>{String.raw`U\cap V`}</M> is affine.
        </p>
      </Proof>

      <Expand kind="widget" title="Affine ∩ affine, on P¹ and on the doubled line">
        <AffineIntersectionWidget />
      </Expand>

      <p id="n10.1.9">
        <RunIn>10.1.9. Redefinition: Quasiseparated morphisms.</RunIn>
      </p>
      <p>
        We say a morphism <M>{String.raw`\pi: X \to Y`}</M> is{' '}
        <strong><C id="quasiseparated">quasiseparated</C></strong> if the diagonal morphism{' '}
        <M>{String.raw`\delta_\pi: X \to X\times_Y X`}</M> is quasicompact.
      </p>

      <Exercise num="10.1.G">
        <p>
          Show that this agrees with our earlier definition of quasiseparated (
          <Ref to="/ch07#s7.3">§7.3.1</Ref>): show that <M>{String.raw`\pi: X \to Y`}</M> is
          quasiseparated if and only if for any affine open <M>{String.raw`\Spec A`}</M> of{' '}
          <M>{String.raw`Y`}</M>, and two affine open subsets <M>{String.raw`U`}</M> and{' '}
          <M>{String.raw`V`}</M> of <M>{String.raw`X`}</M> mapping to{' '}
          <M>{String.raw`\Spec A`}</M>, <M>{String.raw`U\cap V`}</M> is a <em>finite</em> union of
          affine open sets. (Possible hint: compare this to Proposition{' '}
          <Ref to="/ch10#n10.1.8">10.1.8</Ref>. Another possible hint: the magic diagram, Exercise{' '}
          <Ref to="/ch01#n1.3.S">1.3.S</Ref>.)
        </p>
      </Exercise>

      <p>Here are two large classes of morphisms that are quasiseparated.</p>

      <Exercise num="10.1.H" title="Easy">
        <p>
          Show that separated morphisms are quasiseparated. (Hint: closed embeddings are affine,
          hence quasicompact.)
        </p>
      </Exercise>

      <p>
        Second, any morphism from a locally <C id="noetherian-ring">Noetherian</C> scheme is
        quasiseparated, see Exercise <Ref to="/ch07#n7.3.B">7.3.B</Ref>(b), so (locally) Noetherian
        people need never worry about this issue.
      </p>

      <p>
        We now give four quick propositions showing that separatedness and quasiseparatedness behave
        well, just as many other classes of morphisms did.
      </p>

      <Proposition num="10.1.10">
        <p>
          <em>
            Both separatedness and quasiseparatedness are preserved by{' '}
            <C id="base-change">base change</C>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>Suppose</p>
        <MD>{String.raw`\begin{array}{ccc}
W & \longrightarrow & X\\
\big\downarrow & & \big\downarrow\\
Y & \longrightarrow & Z
\end{array}`}</MD>
        <p>
          is a <C id="cartesian-diagram">Cartesian diagram</C>. We will show that if{' '}
          <M>{String.raw`Y \to Z`}</M> is separated or quasiseparated, then so is{' '}
          <M>{String.raw`W \to X`}</M>. Then you can quickly verify that
        </p>
        <MD>{String.raw`\begin{array}{ccc}
W & \overset{\delta_W}{\longrightarrow} & W\times_X W\\
\big\downarrow & & \big\downarrow\\
Y & \overset{\delta_Y}{\longrightarrow} & Y\times_Z Y
\end{array}`}</MD>
        <p>
          is a Cartesian diagram. (This is true in any category with fibered products.) As the
          property of being a closed embedding is preserved by base change (
          <Ref to="/ch09#s9.2">§9.2 (3)</Ref>), if <M>{String.raw`\delta_Y`}</M> is a closed
          embedding, so is <M>{String.raw`\delta_W`}</M>.
        </p>
        <p>
          The quasiseparatedness case follows in the identical manner, as quasicompactness is also
          preserved by base change (Exercise <Ref to="/ch09#n9.4.B">9.4.B</Ref>(a)).
        </p>
      </Proof>

      <Proposition num="10.1.11">
        <p>
          <em>
            The condition of being separated is local on the target. Precisely, a morphism{' '}
            <M>{String.raw`\pi: X \to Y`}</M> is separated if and only if for any cover of{' '}
            <M>{String.raw`Y`}</M> by open subsets <M>{String.raw`U_i`}</M>,{' '}
            <M>{String.raw`\pi^{-1}(U_i) \to U_i`}</M> is separated for each{' '}
            <M>{String.raw`i`}</M>.
          </em>
        </p>
      </Proposition>

      <p id="n10.1.12">
        <RunIn>10.1.12.</RunIn>
        Hence <C id="affine-morphism">affine morphisms</C> are separated, as every morphism of
        affine schemes is separated (Exercise <Ref to="/ch10#n10.1.C">10.1.C</Ref>). In particular,{' '}
        <C id="finite-morphism">finite morphisms</C> are separated.
      </p>

      <Proof>
        <p>
          If <M>{String.raw`\pi: X \to Y`}</M> is separated, then for any{' '}
          <M>{String.raw`U_i \into Y`}</M>, <M>{String.raw`\pi^{-1}(U_i) \to U_i`}</M> is separated,
          as separatedness is preserved by base change (Theorem{' '}
          <Ref to="/ch10#n10.1.10">10.1.10</Ref>). Conversely, to check if{' '}
          <M>{String.raw`\Delta \into X\times_Y X`}</M> is a closed subset, it suffices to check
          this on an open cover of <M>{String.raw`X\times_Y X`}</M>. Let{' '}
          <M>{String.raw`\rho: X\times_Y X \to Y`}</M> be the natural map. We will use the open
          cover <M>{String.raw`\rho^{-1}(U_i)`}</M>, which by construction of the fibered product is{' '}
          <M>{String.raw`\pi^{-1}(U_i)\times_{U_i}\pi^{-1}(U_i)`}</M>. As{' '}
          <M>{String.raw`\pi^{-1}(U_i) \to U_i`}</M> is separated,{' '}
          <M>{String.raw`\pi^{-1}(U_i) \to \pi^{-1}(U_i)\times_{U_i}\pi^{-1}(U_i)`}</M> is a closed
          embedding by definition of separatedness.
        </p>
      </Proof>

      <Exercise num="10.1.I">
        <p>
          Prove that the condition of being quasiseparated is local on the target. (Hint: the
          condition of being quasicompact is local on the target by Exercise{' '}
          <Ref to="/ch07#n7.3.C">7.3.C</Ref>(a); use a similar argument as in Proposition{' '}
          <Ref to="/ch10#n10.1.11">10.1.11</Ref>.)
        </p>
      </Exercise>

      <Proposition num="10.1.13">
        <p>
          <em>
            (a) The condition of being separated is closed under composition. In other words, if{' '}
            <M>{String.raw`\pi: X \to Y`}</M> is separated and <M>{String.raw`\rho: Y \to Z`}</M> is
            separated, then <M>{String.raw`\rho\circ\pi: X \to Z`}</M> is separated.
          </em>
        </p>
        <p>
          <em>(b) The condition of being quasiseparated is closed under composition.</em>
        </p>
      </Proposition>

      <Proof>
        <p>
          (a) Let <M>{String.raw`\tau = \rho\circ\pi`}</M>. We are given that{' '}
          <M>{String.raw`\delta_\pi: X \into X\times_Y X`}</M> and{' '}
          <M>{String.raw`\delta_\rho: Y \into Y\times_Z Y`}</M> are closed embeddings, and we wish
          to show that <M>{String.raw`\delta_\tau: X \to X\times_Z X`}</M> is a closed embedding.
          Consider the diagram
        </p>
        <MD>{String.raw`\begin{array}{ccccc}
X & \overset{\delta_\pi}{\hookrightarrow} & X\times_Y X & \overset{\psi}{\longrightarrow} & X\times_Z X\\
 & & \big\downarrow & & \big\downarrow\\
 & & Y & \overset{\delta_\rho}{\hookrightarrow} & Y\times_Z Y.
\end{array}`}</MD>
        <p>
          The square is the magic diagram (Exercise <Ref to="/ch01#n1.3.S">1.3.S</Ref>). As{' '}
          <M>{String.raw`\delta_\rho`}</M> is a closed embedding, <M>{String.raw`\psi`}</M> is too
          (closed embeddings are preserved by base change, <Ref to="/ch09#s9.2">§9.2 (3)</Ref>).
          Thus <M>{String.raw`\psi\circ\delta_\pi`}</M> is a closed embedding (the composition of two
          closed embeddings is also a closed embedding, Exercise{' '}
          <Ref to="/ch08#n8.1.C">8.1.C</Ref>).
        </p>
        <p>
          (b) The identical argument (with “closed embedding” replaced by “quasicompact”) shows that
          the condition of being quasiseparated is closed under composition.
        </p>
      </Proof>

      <Corollary num="10.1.14">
        <p>
          <em>
            Every quasiprojective <M>{String.raw`A`}</M>-scheme is separated over{' '}
            <M>{String.raw`A`}</M>. In particular, every reduced quasiprojective{' '}
            <M>{String.raw`k`}</M>-scheme is a <M>{String.raw`k`}</M>-variety.
          </em>
        </p>
      </Corollary>

      <Proof>
        <p>
          Suppose <M>{String.raw`X \to \Spec A`}</M> is a quasiprojective{' '}
          <M>{String.raw`A`}</M>-scheme. The structure morphism can be factored into an open
          embedding composed with a closed embedding followed by{' '}
          <M>{String.raw`\P^n_A \to \Spec A`}</M>. Open embeddings and closed embeddings are
          separated (Exercise <Ref to="/ch10#n10.1.B">10.1.B</Ref>), and{' '}
          <M>{String.raw`\P^n_A \to \Spec A`}</M> is separated (Proposition{' '}
          <Ref to="/ch10#n10.1.5">10.1.5</Ref>). Compositions of separated morphisms are separated
          (Proposition <Ref to="/ch10#n10.1.13">10.1.13</Ref>), so we are done.
        </p>
      </Proof>

      <Proposition num="10.1.15">
        <p>
          <em>
            Suppose <M>{String.raw`\pi: X \to Y`}</M> and{' '}
            <M>{String.raw`\pi' : X' \to Y'`}</M> are separated (resp. quasiseparated) morphisms of{' '}
            <M>{String.raw`S`}</M>-schemes (where <M>{String.raw`S`}</M> is a scheme). Then the
            product morphism{' '}
            <M>{String.raw`\pi \times \pi' : X\times_S X' \to Y\times_S Y'`}</M> is separated (resp.
            quasiseparated).
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>Apply Exercise <Ref to="/ch09#n9.4.F">9.4.F</Ref>.</p>
      </Proof>

      <p id="n10.1.16">
        <RunIn>10.1.16. Applications.</RunIn>
      </p>
      <p>As a first application, we define the graph of a morphism.</p>

      <Definition num="10.1.17">
        <p>
          Suppose <M>{String.raw`\pi: X \to Y`}</M> is a morphism of{' '}
          <M>{String.raw`Z`}</M>-schemes. The morphism{' '}
          <M>{String.raw`\Gamma_\pi : X \to X\times_Z Y`}</M> given by{' '}
          <M>{String.raw`\Gamma_\pi = (\id, \pi)`}</M> is called the{' '}
          <strong><C id="graph-morphism">graph morphism</C></strong>. Then{' '}
          <M>{String.raw`\pi`}</M> factors as{' '}
          <M>{String.raw`\mathrm{pr}_2 \circ \Gamma_\pi`}</M>, where{' '}
          <M>{String.raw`\mathrm{pr}_2`}</M> is the second projection (see Figure{' '}
          <Ref to="/ch10#fig10.3">10.3</Ref>). The diagram of Figure{' '}
          <Ref to="/ch10#fig10.3">10.3</Ref> is often called the{' '}
          <strong>graph of a morphism</strong>. (We will discuss graphs of rational maps in{' '}
          <Ref to="/ch10#n10.2.4">§10.2.4</Ref>.)
        </p>
      </Definition>

      <Proposition num="10.1.18">
        <p>
          <em>
            The graph morphism <M>{String.raw`\Gamma`}</M> is always a locally closed embedding. If{' '}
            <M>{String.raw`Y`}</M> is a separated <M>{String.raw`Z`}</M>-scheme (i.e., the structure
            morphism <M>{String.raw`Y \to Z`}</M> is separated), then <M>{String.raw`\Gamma`}</M> is
            a closed embedding. If <M>{String.raw`Y`}</M> is a quasiseparated{' '}
            <M>{String.raw`Z`}</M>-scheme, then <M>{String.raw`\Gamma`}</M> is quasicompact.
          </em>
        </p>
      </Proposition>

      <p>
        This will be generalized in Exercise <Ref to="/ch10#n10.1.M">10.1.M</Ref>.
      </p>

      <Fig id="10.3" />

      <Expand kind="widget" title="Lift a point to the graph, then project it twice">
        <GraphMorphismWidget />
      </Expand>

      <NamedProof lead="Proof by Cartesian diagram.">
        <p>
          A special case of the magic diagram (Exercise <Ref to="/ch01#n1.3.S">1.3.S</Ref>) is:
        </p>
        <div id="n10.1.18.1">
          <TaggedDisplay tag="10.1.18.1">
            <MD>{String.raw`\begin{array}{ccc}
X & \overset{\Gamma_\pi}{\longrightarrow} & X\times_Z Y\\
{\scriptstyle \pi}\big\downarrow & & \big\downarrow\\
Y & \overset{\delta}{\longrightarrow} & Y\times_Z Y.
\end{array}`}</MD>
          </TaggedDisplay>
        </div>
        <p>
          The notions of locally closed embedding and closed embedding are preserved by base change,
          so if the bottom arrow <M>{String.raw`\delta`}</M> has one of these properties, so does the
          top. The same argument establishes the last sentence of Proposition{' '}
          <Ref to="/ch10#n10.1.18">10.1.18</Ref>.
        </p>
      </NamedProof>

      <p>
        We next come to a strange-looking, but very useful, result. Like the magic diagram, this
        result is unexpectedly ubiquitous.
      </p>

      <Theorem num="10.1.19" title="Cancellation Theorem for a Property P of Morphisms">
        <p>
          <em>
            Let <M>{String.raw`\mathrm P`}</M> be a class of morphisms that is preserved by base
            change and composition. (Any “reasonable” class of morphisms will satisfy this, see{' '}
            <Ref to="/ch07#s7.1">§7.1.1</Ref>.) Suppose
          </em>
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X & \overset{\pi}{\longrightarrow} & Y\\
{\scriptstyle \tau}\searrow & & \swarrow{\scriptstyle \rho}\\
 & Z &
\end{array}`}</MD>
        <p>
          <em>
            is a commuting diagram of schemes. Suppose that the diagonal morphism{' '}
            <M>{String.raw`\delta_\rho: Y \to Y\times_Z Y`}</M> is in{' '}
            <M>{String.raw`\mathrm P`}</M> and <M>{String.raw`\tau: X \to Z`}</M> is in{' '}
            <M>{String.raw`\mathrm P`}</M>. Then <M>{String.raw`\pi: X \to Y`}</M> is in{' '}
            <M>{String.raw`\mathrm P`}</M>. In particular:
          </em>
        </p>
        <p>
          <em>
            (i) Suppose that locally closed embeddings are in <M>{String.raw`\mathrm P`}</M>. If{' '}
            <M>{String.raw`\tau`}</M> is in <M>{String.raw`\mathrm P`}</M>, then{' '}
            <M>{String.raw`\pi`}</M> is in <M>{String.raw`\mathrm P`}</M>.
          </em>
        </p>
        <p>
          <em>
            (ii) Suppose that closed embeddings are in <M>{String.raw`\mathrm P`}</M> (e.g.,{' '}
            <M>{String.raw`\mathrm P`}</M> could be finite morphisms, morphisms of finite type,
            closed embeddings, affine morphisms). If <M>{String.raw`\tau`}</M> is in{' '}
            <M>{String.raw`\mathrm P`}</M> and <M>{String.raw`\rho`}</M> is separated, then{' '}
            <M>{String.raw`\pi`}</M> is in <M>{String.raw`\mathrm P`}</M>.
          </em>
        </p>
        <p>
          <em>
            (iii) Suppose that quasicompact morphisms are in <M>{String.raw`\mathrm P`}</M>. If{' '}
            <M>{String.raw`\tau`}</M> is in <M>{String.raw`\mathrm P`}</M> and{' '}
            <M>{String.raw`\rho`}</M> is quasiseparated, then <M>{String.raw`\pi`}</M> is in{' '}
            <M>{String.raw`\mathrm P`}</M>.
          </em>
        </p>
      </Theorem>

      <p>The following diagram summarizes this important theorem:</p>
      <MD>{String.raw`\begin{array}{ccc}
X & \overset{\therefore\, \in\, \mathrm P}{\longrightarrow} & Y\\
{\scriptstyle \in\, \mathrm P}\searrow & & \swarrow{\scriptstyle \delta\, \in\, \mathrm P}\\
 & Z &
\end{array}`}</MD>

      <p>
        When you plug in different <M>{String.raw`\mathrm P`}</M>, you get very different-looking
        (and nonobvious) consequences, the first of which are given in Exercise{' '}
        <Ref to="/ch10#n10.1.J">10.1.J</Ref>. (Here are some facts you can prove easily, but which
        can be interpreted as applications of the Cancellation Theorem in <em>Sets</em>, and which
        may thus shed light on how the Cancellation Theorem works. If{' '}
        <M>{String.raw`\pi: X \to Y`}</M> and <M>{String.raw`\rho: Y \to Z`}</M> are maps of sets,
        and <M>{String.raw`\rho\circ\pi`}</M> is injective, then so is <M>{String.raw`\pi`}</M>; and
        if <M>{String.raw`\rho\circ\pi`}</M> is surjective and <M>{String.raw`\rho`}</M> is
        injective, then <M>{String.raw`\pi`}</M> is surjective.)
      </p>

      <Expand kind="widget" title="Turn the crank on the set-theoretic version">
        <CancellationSetsWidget />
      </Expand>

      <Proof>
        <p>
          By the graph Cartesian diagram (<Ref to="/ch10#n10.1.18">10.1.18.1</Ref>)
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X & \overset{\Gamma_\pi}{\longrightarrow} & X\times_Z Y\\
{\scriptstyle \pi}\big\downarrow & & \big\downarrow\\
Y & \overset{\delta_\rho}{\longrightarrow} & Y\times_Z Y
\end{array}`}</MD>
        <p>
          we see that the graph morphism{' '}
          <M>{String.raw`\Gamma_\pi: X \to X\times_Z Y`}</M> is in{' '}
          <M>{String.raw`\mathrm P`}</M> (Definition <Ref to="/ch10#n10.1.17">10.1.17</Ref>), as{' '}
          <M>{String.raw`\mathrm P`}</M> is preserved by base change. By the Cartesian square
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X\times_Z Y & \overset{\tau'}{\longrightarrow} & Y\\
\big\downarrow & & \big\downarrow{\scriptstyle \rho}\\
X & \overset{\tau}{\longrightarrow} & Z
\end{array}`}</MD>
        <p>
          the projection <M>{String.raw`\tau': X\times_Z Y \to Y`}</M> is in{' '}
          <M>{String.raw`\mathrm P`}</M> as well. Thus{' '}
          <M>{String.raw`\pi = \tau'\circ\Gamma_\pi`}</M> is in <M>{String.raw`\mathrm P`}</M>
        </p>
      </Proof>

      <Expand kind="reading" title="The Cancellation Theorem as a slogan">
        <p>
          Every application has the same three moving parts. You want to know that the{' '}
          <em>upper</em> arrow <M>{String.raw`\pi`}</M> of a commuting triangle has property{' '}
          <M>{String.raw`\mathrm P`}</M>. You are handed the <em>long</em> arrow{' '}
          <M>{String.raw`\tau`}</M>, which does have it. The theorem lets you cancel{' '}
          <M>{String.raw`\rho`}</M> off the composite, at the price of one hypothesis on{' '}
          <M>{String.raw`\rho`}</M> — and that hypothesis is always a statement about{' '}
          <M>{String.raw`\delta_\rho`}</M>, i.e. about how badly <M>{String.raw`\rho`}</M> fails to
          be a monomorphism.
        </p>
        <p>
          So: “<M>{String.raw`\rho`}</M> separated” buys you every <M>{String.raw`\mathrm P`}</M>{' '}
          containing the closed embeddings; “<M>{String.raw`\rho`}</M> quasiseparated” buys you the
          quasicompact ones; and nothing at all is needed when locally closed embeddings are already
          in <M>{String.raw`\mathrm P`}</M>. The proof is two Cartesian squares: the graph square (
          <Ref to="/ch10#n10.1.18.1">10.1.18.1</Ref>) turns <M>{String.raw`\delta_\rho`}</M> into{' '}
          <M>{String.raw`\Gamma_\pi`}</M>, and the base-change square turns{' '}
          <M>{String.raw`\tau`}</M> into <M>{String.raw`\tau'`}</M>.
        </p>
      </Expand>

      <p>Here now are some fun and useful exercises.</p>

      <Exercise num="10.1.J" title="Less important">
        <p>
          Show that an <M>{String.raw`A`}</M>-scheme is separated (over{' '}
          <M>{String.raw`A`}</M>) if and only if it is separated over <M>{String.raw`\Z`}</M>. In
          particular, a complex scheme is separated over <M>{String.raw`\C`}</M> if and only if it
          is separated over <M>{String.raw`\Z`}</M>, so complex geometers and arithmetic geometers
          can discuss separated schemes without confusion.
        </p>
      </Exercise>

      <Exercise num="10.1.K" title="Easy">
        <p>
          Suppose we have morphisms{' '}
          <M>{String.raw`X \overset{\pi}{\longrightarrow} Y \overset{\rho}{\longrightarrow} Z`}</M>.
        </p>
        <p>
          (a) Show that if <M>{String.raw`\rho\circ\pi`}</M> is a locally closed embedding (resp.
          locally of finite type, separated), then so is <M>{String.raw`\pi`}</M>.
        </p>
        <p>
          (b) If <M>{String.raw`\rho\circ\pi`}</M> is quasicompact, and <M>{String.raw`Y`}</M> is
          Noetherian, show that <M>{String.raw`\pi`}</M> is quasicompact. Hint: Exercise{' '}
          <Ref to="/ch07#n7.3.B">7.3.B</Ref>(a).
        </p>
        <p>
          (c) If <M>{String.raw`\rho\circ\pi`}</M> is quasiseparated, show that{' '}
          <M>{String.raw`\pi`}</M> is quasiseparated. Hint: Exercise{' '}
          <Ref to="/ch07#n7.3.B">7.3.B</Ref>(b).
        </p>
      </Exercise>

      <Exercise num="10.1.L" title="Easy">
        <p>
          Show that morphisms of <M>{String.raw`k`}</M>-varieties (i.e., morphisms as{' '}
          <M>{String.raw`k`}</M>-schemes, see <Ref to="/ch10#n10.1.7">§10.1.7</Ref>) are finite type
          and separated.
        </p>
      </Exercise>

      <Exercise num="10.1.M">
        <p>
          Suppose <M>{String.raw`\mu: Z \to X`}</M> is a morphism, and{' '}
          <M>{String.raw`\sigma: X \to Z`}</M> is a{' '}
          <strong><C id="section-of-a-morphism">section</C></strong> of{' '}
          <M>{String.raw`\mu`}</M>, i.e., <M>{String.raw`\mu\circ\sigma`}</M> is the identity on{' '}
          <M>{String.raw`X`}</M>.
        </p>
        <MD>{String.raw`\begin{array}{c}
Z\\
{\scriptstyle \mu}\big\downarrow\ \big\uparrow{\scriptstyle \sigma}\\
X
\end{array}`}</MD>
        <p>
          Show that <M>{String.raw`\sigma`}</M> is a locally closed embedding. Show that if{' '}
          <M>{String.raw`\mu`}</M> is separated, then <M>{String.raw`\sigma`}</M> is a closed
          embedding. (This generalizes Proposition <Ref to="/ch10#n10.1.18">10.1.18</Ref>.) Give an
          example to show that <M>{String.raw`\sigma`}</M> need not be a closed embedding if{' '}
          <M>{String.raw`\mu`}</M> is not separated.
        </p>
      </Exercise>

      <Exercise num="10.1.N" title="Less important">
        <p>
          Suppose <M>{String.raw`\mathrm P`}</M> is a class of morphisms such that closed embeddings
          are in <M>{String.raw`\mathrm P`}</M>, and <M>{String.raw`\mathrm P`}</M> is preserved by
          fibered product and composition. Show that if <M>{String.raw`\pi: X \to Y`}</M> is in{' '}
          <M>{String.raw`\mathrm P`}</M> then{' '}
          <M>{String.raw`\pi^{\mathrm{red}}: X^{\mathrm{red}} \to Y^{\mathrm{red}}`}</M> is in{' '}
          <M>{String.raw`\mathrm P`}</M>. (Two examples are the classes of separated morphisms and
          quasiseparated morphisms.) Hint:
        </p>
        <MD>{String.raw`\begin{array}{ccccc}
 & & \overset{\pi^{\mathrm{red}}}{\longrightarrow} & & \\
X^{\mathrm{red}} & \longrightarrow & X\times_Y Y^{\mathrm{red}} & \longrightarrow & Y^{\mathrm{red}}\\
 & \searrow & \big\downarrow & & \big\downarrow\\
 & & X & \overset{\pi}{\longrightarrow} & Y
\end{array}`}</MD>
      </Exercise>

      <p id="n10.1.20">
        <RunIn>10.1.20. <Stars n={2} />Universally injective morphisms and the diagonal.</RunIn>
      </p>

      <Exercise num="10.1.O" title="Easy">
        <p>
          If <M>{String.raw`\pi: X \to Y`}</M> and <M>{String.raw`\rho: Y \to Z`}</M> are morphisms,
          and <M>{String.raw`\rho\circ\pi`}</M> is{' '}
          <C id="universally-injective-morphism">universally injective</C>, show that{' '}
          <M>{String.raw`\pi`}</M> is universally injective.
        </p>
      </Exercise>

      <Exercise num="10.1.P">
        <p>
          (a) Show that <M>{String.raw`\pi: X \to Y`}</M> is universally injective if and only if
          the diagonal morphism <M>{String.raw`\delta_\pi: X \to X\times_Y X`}</M> is surjective.
          (Note that <M>{String.raw`\delta_\pi`}</M> is always injective, as it is a locally closed
          embedding, by Proposition <Ref to="/ch10#n10.1.3">10.1.3</Ref>.)
        </p>
        <p>(b) Show that universally injective morphisms are separated.</p>
        <p>
          (c) Show that a map between finite type schemes over an algebraically closed field{' '}
          <M>{String.raw`\overline{k}`}</M> is universally injective if and only if it is injective
          on closed points.
        </p>
      </Exercise>
    </Section>
  )
}
