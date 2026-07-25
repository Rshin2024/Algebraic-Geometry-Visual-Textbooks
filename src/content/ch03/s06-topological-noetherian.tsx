import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Definition, Proposition, Theorem, Remark, Proof, Fig,
  RunIn, Ref, Cite, Stars,
  WidgetFrame, Row, Choice, Slider, Stepper, Toggle, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, NumberLine,
} from '@/ui'

export default function Section36() {
  return (
    <Section num="3.6" title="Topological (and Noetherian) properties">
      <p>
        Many topological notions are useful when applied to the topological space{' '}
        <M>{String.raw`\Spec A`}</M>, and later, to schemes.
      </p>

      <p id="n3.6.1">
        <RunIn>
          3.6.1. Possible topological attributes of <M>{String.raw`\Spec A`}</M>: connectedness,
          irreducibility, quasicompactness.
        </RunIn>
      </p>

      <p id="n3.6.2">
        <RunIn>3.6.2.</RunIn><em>Connectedness.</em>
      </p>
      <p>
        A topological space <M>{String.raw`X`}</M> is{' '}
        <C id="connectedness"><strong>connected</strong></C> if it cannot be written as the disjoint
        union of two nonempty open sets. <Ref to="/ch03#n3.6.A">Exercise 3.6.A</Ref> below gives an
        example of a nonconnected <M>{String.raw`\Spec A`}</M>, and the subsequent remark explains
        that all examples are of this form.
      </p>

      <Exercise num="3.6.A">
        <p>
          If <M>{String.raw`A = A_1 \times A_2 \times \cdots \times A_n`}</M>, describe a
          homeomorphism{' '}
          <M>{String.raw`\Spec A_1 \amalg \Spec A_2 \amalg \cdots \amalg \Spec A_n \to \Spec A`}</M>{' '}
          for which each <M>{String.raw`\Spec A_i`}</M> is mapped onto a distinguished open subset{' '}
          <M>{String.raw`D(f_i)`}</M> of <M>{String.raw`\Spec A`}</M>. Thus{' '}
          <M>{String.raw`\Spec \prod_{i=1}^n A_i = \coprod_{i=1}^n \Spec A_i`}</M> as topological
          spaces. (Hint: reduce to <M>{String.raw`n = 2`}</M> for convenience. Let{' '}
          <M>{String.raw`f_1 = (1, 0)`}</M> and <M>{String.raw`f_2 = (0, 1)`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="A product of rings is a disjoint union of spectra">
        <p>
          The idempotents <M>{String.raw`(1,0)`}</M> and <M>{String.raw`(0,1)`}</M> are functions
          that are <M>{String.raw`1`}</M> on one piece and <M>{String.raw`0`}</M> on the other —
          which is only possible when the space falls apart. Add factors and watch the space break
          up.
        </p>
        <ProductRingWidget />
      </Expand>

      <Remark num="3.6.3">
        <p>
          An extension of <Ref to="/ch03#n3.6.A">Exercise 3.6.A</Ref> (that you can prove if you
          wish) is that <M>{String.raw`\Spec A`}</M> is not connected if and only if{' '}
          <M>{String.raw`A`}</M> is isomorphic to the product of nonzero rings{' '}
          <M>{String.raw`A_1`}</M> and <M>{String.raw`A_2`}</M>. The key idea is to show that both
          conditions are equivalent to there existing nonzero{' '}
          <M>{String.raw`a_1, a_2 \in A`}</M> for which{' '}
          <M>{String.raw`a_1^2 = a_1`}</M>, <M>{String.raw`a_2^2 = a_2`}</M>,{' '}
          <M>{String.raw`a_1 + a_2 = 1`}</M>, and hence <M>{String.raw`a_1 a_2 = 0`}</M>. An element{' '}
          <M>{String.raw`a \in A`}</M> satisfying <M>{String.raw`a^2 = a`}</M> is called an{' '}
          <C id="idempotent"><strong>idempotent</strong></C>. This will appear as Exercise 9.5.J.
        </p>
      </Remark>

      <p id="n3.6.4">
        <RunIn>3.6.4.</RunIn><em>Irreducibility.</em>
      </p>
      <p>
        A topological space is said to be{' '}
        <C id="irreducibility"><strong>irreducible</strong></C> if it is nonempty,
        and it is not the union of two proper closed subsets. In other words, a nonempty topological
        space <M>{String.raw`X`}</M> is irreducible if whenever{' '}
        <M>{String.raw`X = Y \cup Z`}</M> with <M>{String.raw`Y`}</M> and <M>{String.raw`Z`}</M>{' '}
        closed in <M>{String.raw`X`}</M>, we have <M>{String.raw`Y = X`}</M> or{' '}
        <M>{String.raw`Z = X`}</M>. This is a less useful notion in classical geometry —{' '}
        <M>{String.raw`\C^2`}</M> is <em>reducible</em> (i.e., not irreducible), but we will see
        that <M>{String.raw`\A^2_{\C}`}</M> is irreducible (
        <Ref to="/ch03#n3.6.C">Exercise 3.6.C</Ref>).
      </p>

      <Exercise num="3.6.B" title="easy">
        <p>
          (a) Show that in an irreducible topological space, any nonempty open set is{' '}
          <C id="dense-subset">dense</C>. (For this reason, you will see that unlike in the
          classical topology, in the Zariski topology, nonempty open sets are all “huge”.)
        </p>
        <p>
          (b) If <M>{String.raw`X`}</M> is a topological space, and <M>{String.raw`Z`}</M> (with the
          subspace topology) is an irreducible subset, then the{' '}
          <C id="closure">closure</C> <M>{String.raw`\overline{Z}`}</M> in <M>{String.raw`X`}</M> is
          irreducible as well.
        </p>
      </Exercise>

      <Exercise num="3.6.C" title="easy">
        <p>
          If <M>{String.raw`A`}</M> is an integral domain, show that <M>{String.raw`\Spec A`}</M> is
          irreducible. (Hint: pay attention to the generic point <M>{String.raw`[(0)]`}</M>.) We
          will generalize this in <Ref to="/ch03#n3.7.F">Exercise 3.7.F</Ref>.
        </p>
      </Exercise>

      <Exercise num="3.6.D">
        <p>Show that an irreducible topological space is connected.</p>
      </Exercise>

      <Exercise num="3.6.E">
        <p>
          Give (with proof!) an example of a ring <M>{String.raw`A`}</M> where{' '}
          <M>{String.raw`\Spec A`}</M> is connected but reducible. (Possible hint: a picture may
          help. The symbol “<M>{String.raw`\times`}</M>” has two “pieces” yet is connected.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Connected but reducible, and the difference between them">
        <p>
          Connectedness forbids splitting into two <em>disjoint</em> pieces; irreducibility forbids
          splitting into two closed pieces even if they overlap. The cross{' '}
          <M>{String.raw`V(xy)`}</M> is the standard example of the gap between the two.
        </p>
        <IrreducibleVsConnectedWidget />
      </Expand>

      <Exercise num="3.6.F" title="tricky">
        <p>
          (a) Suppose{' '}
          <M>{String.raw`I = (wz-xy, wy-x^2, xz-y^2) \subset k[w, x, y, z]`}</M>. Show that{' '}
          <M>{String.raw`\Spec k[w, x, y, z]/I`}</M> is irreducible, by showing that{' '}
          <M>{String.raw`k[w, x, y, z]/I`}</M> is an integral domain. (This is hard, so here is one
          of several possible hints: Show that <M>{String.raw`k[w, x, y, z]/I`}</M> is isomorphic to
          the subring of <M>{String.raw`k[a, b]`}</M> generated by monomials of degree divisible by
          3. There are other approaches as well, some of which we will see later. This is an example
          of a hard question: how do you tell if an ideal is prime?) We will later see this as the
          cone over the <em><C id="twisted-cubic">twisted cubic curve</C></em> (the twisted cubic
          curve is defined in Exercise 8.2.A, and is a special case of a Veronese embedding, §8.2.6).
        </p>
        <p>
          <Stars n={1} />
          (b) Note that the generators of the ideal of part (a) may be rewritten as the equations
          ensuring that
        </p>
        <MD>{String.raw`\rank \begin{pmatrix} w & x & y \\ x & y & z \end{pmatrix} \le 1,`}</MD>
        <p>
          i.e., as the determinants of the <M>{String.raw`2 \times 2`}</M> submatrices. Generalize
          part (a) to the ideal of rank one <M>{String.raw`2 \times n`}</M> matrices. This notion
          will correspond to the cone (§8.2.12) over the <em>degree <M>{String.raw`n`}</M> rational
          normal curve</em> (Exercise 8.2.J).
        </p>
      </Exercise>

      <Expand kind="widget" title="Rank one 2 × n matrices">
        <p>
          The <M>{String.raw`2 \times 2`}</M> minors vanish exactly when the two rows are
          proportional. Move the parameter and watch every minor stay zero — the locus is the image
          of a single parametrisation, which is why it is irreducible.
        </p>
        <RankOneWidget />
      </Expand>

      <p id="n3.6.5">
        <RunIn>3.6.5.</RunIn><em>Quasicompactness.</em>
      </p>
      <p>
        A topological space <M>{String.raw`X`}</M> is{' '}
        <C id="quasicompactness"><strong>quasicompact</strong></C> if given any cover{' '}
        <M>{String.raw`X = \cup_{i \in I} U_i`}</M> by open sets, there is a finite subset{' '}
        <M>{String.raw`S`}</M> of the index set <M>{String.raw`I`}</M> such that{' '}
        <M>{String.raw`X = \cup_{i \in S} U_i`}</M>. Informally: every open cover has a finite
        subcover. We will like this condition, because we are afraid of infinity. Depending on your
        definition of “compactness”, this is the definition of compactness, minus possibly a
        Hausdorff condition. However, this isn’t really the algebro-geometric analog of “compact”
        (we certainly wouldn’t want <M>{String.raw`\A^1_{\C}`}</M> to be compact) — the right analog
        is “properness” (§10.3).
      </p>

      <Exercise num="3.6.G">
        <p>
          (a) Show that <M>{String.raw`\Spec A`}</M> is quasicompact. (Hint:{' '}
          <Ref to="/ch03#n3.5.C">Exercise 3.5.C</Ref>.)
        </p>
        <p>
          <Stars n={1} />
          (b) (less important) Show that in general <M>{String.raw`\Spec A`}</M> can have
          nonquasicompact open sets. Possible hint: let{' '}
          <M>{String.raw`A = k[x_1, x_2, x_3, \ldots]`}</M> and{' '}
          <M>{String.raw`\fm = (x_1, x_2, \ldots) \subset A`}</M>, and consider the complement of{' '}
          <M>{String.raw`V(\fm)`}</M>. This example will be useful to construct other
          “counterexamples” later, e.g., Exercises 7.1.C and 5.1.J. In{' '}
          <Ref to="/ch03#n3.6.T">Exercise 3.6.T</Ref>, we will see that such weird behavior doesn’t
          happen for “suitably nice” (Noetherian) rings.
        </p>
      </Exercise>

      <Exercise num="3.6.H">
        <p>
          (a) If <M>{String.raw`X`}</M> is a topological space that is a finite union of
          quasicompact spaces, show that <M>{String.raw`X`}</M> is quasicompact.
        </p>
        <p>(b) Show that every closed subset of a quasicompact topological space is quasicompact.</p>
      </Exercise>

      <Expand kind="widget" title="Why Spec A always has a finite subcover">
        <p>
          A cover by distinguished opens is a set of functions with no common zero, i.e. generating
          the unit ideal; and an expression of <M>{String.raw`1`}</M> as a combination uses only
          finitely many of them. That single line is the whole proof of quasicompactness.
        </p>
        <QuasicompactWidget />
      </Expand>

      <Remark num="3.6.6" title="Fun but irrelevant remark" star={2}>
        <p>
          <Ref to="/ch03#n3.6.A">Exercise 3.6.A</Ref> shows that{' '}
          <M>{String.raw`\coprod_{i=1}^n \Spec A_i \cong \Spec \prod_{i=1}^n A_i`}</M>, but this{' '}
          <em>never</em> holds if “<M>{String.raw`n`}</M> is infinite” and all{' '}
          <M>{String.raw`A_i`}</M> are nonzero, as <M>{String.raw`\Spec`}</M> of any ring is
          quasicompact (<Ref to="/ch03#n3.6.G">Exercise 3.6.G(a)</Ref>). This leads to an
          interesting phenomenon. We show that{' '}
          <M>{String.raw`\Spec \prod_{i=1}^\infty A_i`}</M> is “strictly bigger” than{' '}
          <M>{String.raw`\coprod_{i=1}^\infty \Spec A_i`}</M> where each <M>{String.raw`A_i`}</M> is
          isomorphic to the field <M>{String.raw`k`}</M>. First, we have an inclusion of sets{' '}
          <M>{String.raw`\coprod_{i=1}^\infty \Spec A_i \into \Spec \prod_{i=1}^\infty A_i`}</M>, as
          there is a maximal ideal of <M>{String.raw`\prod A_i`}</M> corresponding to each{' '}
          <M>{String.raw`i`}</M> (precisely, those elements <M>{String.raw`0`}</M> in the{' '}
          <M>{String.raw`i`}</M>th component.) But there are other maximal ideals of{' '}
          <M>{String.raw`\prod A_i`}</M>. Hint: describe a proper ideal not contained in any of
          these maximal ideals. (One idea: consider elements <M>{String.raw`\prod a_i`}</M> that are
          “eventually zero”, i.e., <M>{String.raw`a_i = 0`}</M> for{' '}
          <M>{String.raw`i \gg 0`}</M>.) This leads to the notion of{' '}
          <C id="ultrafilter">ultrafilters</C>, which are very useful, but irrelevant to our current
          discussion.
        </p>
      </Remark>

      <p id="n3.6.7">
        <RunIn>
          3.6.7. Possible topological properties of points of <M>{String.raw`\Spec A`}</M>.
        </RunIn>
      </p>

      <Definition num="3.6.8">
        <p>
          A point of a topological space <M>{String.raw`p \in X`}</M> is said to be a{' '}
          <C id="closed-point"><strong>closed point</strong></C> if{' '}
          <M>{String.raw`\{p\}`}</M> is a closed subset. In the classical topology on{' '}
          <M>{String.raw`\C^n`}</M>, all points are closed. In <M>{String.raw`\Spec \Z`}</M> and{' '}
          <M>{String.raw`\Spec k[t]`}</M>, all the points are closed except for{' '}
          <M>{String.raw`[(0)]`}</M>.
        </p>
      </Definition>

      <Exercise num="3.6.I">
        <p>
          Show that the closed points of <M>{String.raw`\Spec A`}</M> correspond to the maximal
          ideals. (In particular, non-empty affine schemes <em>have</em> closed points, as nonzero
          rings have maximal ideals, §0.3.)
        </p>
      </Exercise>

      <p id="n3.6.9">
        <RunIn>3.6.9.</RunIn><em>Connection to the classical theory of varieties.</em> Hilbert’s
        Nullstellensatz lets us interpret the closed points of <M>{String.raw`\A^n_{\C}`}</M> as the{' '}
        <M>{String.raw`n`}</M>-tuples of complex numbers. More generally, the closed points of{' '}
        <M>{String.raw`\Spec \overline{k}[x_1, \ldots, x_n]/(f_1, \ldots, f_r)`}</M> are naturally
        interpreted as those points in <M>{String.raw`\overline{k}^n`}</M> satisfying the equations{' '}
        <M>{String.raw`f_1 = \cdots = f_r = 0`}</M> (see Exercises{' '}
        <Ref to="/ch03#n3.2.J">3.2.J</Ref> and <Ref to="/ch03#n3.2.N">3.2.N(a)</Ref> for example).
        Hence from now on we will say “closed point” instead of “traditional point” and “non-closed
        point” instead of “bonus” point when discussing subsets of{' '}
        <M>{String.raw`\A^n_{\overline{k}}`}</M>.
      </p>

      <Exercise num="3.6.J">
        <p>
          (a) Suppose that <M>{String.raw`k`}</M> is a field, and <M>{String.raw`A`}</M> is a
          finitely generated <M>{String.raw`k`}</M>-algebra. Show that closed points of{' '}
          <M>{String.raw`\Spec A`}</M> are dense, by showing that if <M>{String.raw`f \in A`}</M>,
          and <M>{String.raw`D(f)`}</M> is a nonempty (distinguished) open subset of{' '}
          <M>{String.raw`\Spec A`}</M>, then <M>{String.raw`D(f)`}</M> contains a closed point of{' '}
          <M>{String.raw`\Spec A`}</M>. Hint: note that <M>{String.raw`A_f`}</M> is{' '}
          <em>also</em> a finitely generated <M>{String.raw`k`}</M>-algebra. Use the Nullstellensatz{' '}
          <Ref to="/ch03#n3.2.5">3.2.5</Ref> to recognize closed points of{' '}
          <M>{String.raw`\Spec`}</M> of a finitely generated <M>{String.raw`k`}</M>-algebra{' '}
          <M>{String.raw`B`}</M> as those for which the residue field is a finite extension of{' '}
          <M>{String.raw`k`}</M>. Apply this to both <M>{String.raw`B = A`}</M> and{' '}
          <M>{String.raw`B = A_f`}</M>.
        </p>
        <p>
          (b) Show that if <M>{String.raw`A`}</M> is a <M>{String.raw`k`}</M>-algebra that is not
          finitely generated the closed points need not be dense. (Hint:{' '}
          <Ref to="/ch03#n3.4.K">Exercise 3.4.K</Ref>.)
        </p>
      </Exercise>

      <Exercise num="3.6.K">
        <p>
          Suppose <M>{String.raw`k`}</M> is an algebraically closed field, and{' '}
          <M>{String.raw`A = k[x_1, \ldots, x_n]/I`}</M> is a finitely generated{' '}
          <M>{String.raw`k`}</M>-algebra with <M>{String.raw`\mathfrak{N}(A) = \{0\}`}</M> (so the
          discussion of <Ref to="/ch03#n3.2.13">§3.2.13</Ref> applies). Consider the set{' '}
          <M>{String.raw`X = \Spec A`}</M> as a subset of <M>{String.raw`\A^n_k`}</M>. The space{' '}
          <M>{String.raw`\A^n_k`}</M> contains the “classical” points{' '}
          <M>{String.raw`k^n`}</M>. Show that functions on <M>{String.raw`X`}</M> are determined by
          their values on the closed points (by the weak Nullstellensatz{' '}
          <Ref to="/ch03#n3.2.4">3.2.4</Ref>, the “classical” points{' '}
          <M>{String.raw`k^n \cap \Spec A`}</M> of <M>{String.raw`\Spec A`}</M>). Hint: if{' '}
          <M>{String.raw`f`}</M> and <M>{String.raw`g`}</M> are different functions on{' '}
          <M>{String.raw`X`}</M>, then <M>{String.raw`f - g`}</M> is nowhere zero on an open subset
          of <M>{String.raw`X`}</M>. Use <Ref to="/ch03#n3.6.J">Exercise 3.6.J(a)</Ref>.
        </p>
      </Exercise>

      <p>
        Once we know what a variety is (Definition 10.1.7), this will immediately imply that{' '}
        <em>
          a function on a variety over an algebraically closed field is determined by its values on
          the “classical points”.
        </em>{' '}
        (Before the advent of scheme theory, functions on varieties — over algebraically closed
        fields — were thought of as functions on “classical” points, and{' '}
        <Ref to="/ch03#n3.6.K">Exercise 3.6.K</Ref> basically shows that there is no harm in
        thinking of “traditional” varieties as a particular flavor of schemes.)
      </p>

      <p id="n3.6.10">
        <RunIn>3.6.10.</RunIn><em>Specialization and generization.</em> Given two points{' '}
        <M>{String.raw`x, y`}</M> of a topological space <M>{String.raw`X`}</M>, we say that{' '}
        <M>{String.raw`x`}</M> is a <C id="specialization"><strong>specialization</strong></C> of{' '}
        <M>{String.raw`y`}</M>, and <M>{String.raw`y`}</M> is a{' '}
        <strong>generization</strong> of <M>{String.raw`x`}</M>, if{' '}
        <M>{String.raw`x \in \overline{\{y\}}`}</M>. This (and{' '}
        <Ref to="/ch03#n3.6.L">Exercise 3.6.L</Ref>) now makes precise our hand-waving about “one
        point containing another”. It is of course nonsense for a point to contain another. But it
        is not nonsense to say that the closure of a point contains another. For example, in{' '}
        <M>{String.raw`\A^2_{\C} = \Spec \C[x, y]`}</M>, <M>{String.raw`[(y - x^2)]`}</M> is a
        generization of <M>{String.raw`[(x - 2, y - 4)] = (2, 4) \in \C^2`}</M>, and{' '}
        <M>{String.raw`(2, 4)`}</M> is a specialization of <M>{String.raw`[(y - x^2)]`}</M> (see
        Figure 3.8).
      </p>

      <Fig id="3.8" />

      <Expand kind="widget" title="Specialize the generic point of a curve">
        <p>
          Taking the closure of the point <M>{String.raw`[(y-x^2)]`}</M> sweeps out the whole
          parabola; every closed point on it is a specialization. Drag along the curve to pick which
          specialization you land on.
        </p>
        <SpecializationWidget />
      </Expand>

      <Exercise num="3.6.L">
        <p>
          If <M>{String.raw`X = \Spec A`}</M>, show that <M>{String.raw`[\fq]`}</M> is a
          specialization of <M>{String.raw`[\fp]`}</M> if and only if{' '}
          <M>{String.raw`\fp \subset \fq`}</M>. Hence show that{' '}
          <M>{String.raw`V(\fp) = \overline{\{[\fp]\}}`}</M>.
        </p>
      </Exercise>

      <Definition num="3.6.11">
        <p>
          We say that a point <M>{String.raw`p \in X`}</M> is a{' '}
          <strong>generic point</strong> for a closed subset <M>{String.raw`K`}</M> if{' '}
          <M>{String.raw`\overline{\{p\}} = K`}</M>.
        </p>
      </Definition>

      <p>
        This important notion predates Grothendieck. The early twentieth-century Italian algebraic
        geometers had a notion of “generic points” of a variety, by which they meant points with no
        special properties, so that anything proved of “a generic point” was true of “almost all”
        the points on that variety. The modern “generic point” has the same intuitive meaning. If
        something is “generically” or “mostly” true for the points of an irreducible subset, in the
        sense of being true for a dense open subset (for “almost all points”), then it is true for
        the generic point, and vice versa. (This is a statement of principle, not of fact. An
        interesting case is “reducedness”, for which this principle <em>does</em> not hold in
        general, but does hold for “reasonable” schemes such as varieties, see Remark 5.2.2.) For
        example, a function has value zero at the generic point of an integral scheme if and only if
        it has the value zero at all points. (See Exercise 5.5.C and the paragraph following it,
        although you will be able to prove this yourself well before then.) You should keep an eye
        out for other examples of this.
      </p>
      <p>
        The phrase <strong>general point</strong> does not have the same meaning. The phrase “the
        general point of <M>{String.raw`K`}</M> satisfies such-and-such a property” means “every
        point of some dense open subset of <M>{String.raw`X`}</M> satisfies such-and-such a
        property”. Be careful not to confuse “general” and “generic”. But be warned that accepted
        terminology does not always follow this convention; witness “generic freeness” (see Lemma
        7.4.4), “generic flatness” (§24.5.9), and “generic smoothness” (§25.3, for example).
      </p>

      <Exercise num="3.6.M">
        <p>
          Verify that <M>{String.raw`[(y - x^2)] \in \A^2`}</M> is a generic point for{' '}
          <M>{String.raw`V(y - x^2)`}</M>.
        </p>
      </Exercise>

      <p>
        As more motivation for the terminology “generic”: we think of{' '}
        <M>{String.raw`[(y - x^2)]`}</M> as being some nonspecific point on the parabola (with the
        closed points <M>{String.raw`(a, a^2) \in \C^2`}</M>, i.e.,{' '}
        <M>{String.raw`(x - a, y - a^2)`}</M> for <M>{String.raw`a \in \C`}</M>, being “specific
        points”); it is “generic” in the conventional sense of the word. We might “specialize it” to
        a specific point of the parabola; hence for example <M>{String.raw`(2, 4)`}</M> is a
        specialization of <M>{String.raw`[(y - x^2)]`}</M>. (Again, see Figure 3.8.) To make this
        somewhat more precise:
      </p>

      <Exercise num="3.6.N" title="easy">
        <p>
          Suppose <M>{String.raw`p`}</M> is a generic point for the closed subset{' '}
          <M>{String.raw`K`}</M>. Show that it is “near every point <M>{String.raw`q`}</M> of{' '}
          <M>{String.raw`K`}</M>” (every neighborhood of <M>{String.raw`q`}</M> contains{' '}
          <M>{String.raw`p`}</M>), and “not near any point <M>{String.raw`r`}</M> not in{' '}
          <M>{String.raw`K`}</M>” (there is a neighborhood of <M>{String.raw`r`}</M> not containing{' '}
          <M>{String.raw`p`}</M>). (This idea was mentioned in{' '}
          <Ref to="/ch03#n3.2.3">§3.2.3</Ref> Example 1 and in{' '}
          <Ref to="/ch03#n3.4.G">Exercise 3.4.G</Ref>.)
        </p>
      </Exercise>

      <p>
        We will soon see (<Ref to="/ch03#n3.7.E">Exercise 3.7.E</Ref>) that there is a natural
        bijection between points of <M>{String.raw`\Spec A`}</M> and irreducible closed subsets of{' '}
        <M>{String.raw`\Spec A`}</M>, sending each point to its closure, and each irreducible closed
        subset to its (unique) generic point. You can prove this now, but we will wait until we have
        developed some convenient terminology.
      </p>

      <p id="n3.6.12">
        <RunIn>3.6.12. Irreducible and connected components, and Noetherian conditions.</RunIn>
      </p>
      <p>
        An <C id="irreducible-component"><strong>irreducible component</strong></C> of a topological
        space is a maximal irreducible subset (an irreducible subset not contained in any larger
        irreducible subset). irreducible components are <em>closed</em> (as the closure of
        irreducible subsets are irreducible, <Ref to="/ch03#n3.6.B">Exercise 3.6.B(b)</Ref>), and it
        can be helpful to think of irreducible components of a topological space{' '}
        <M>{String.raw`X`}</M> as maximal among the irreducible closed subsets of{' '}
        <M>{String.raw`X`}</M>. We think of these as the “pieces of <M>{String.raw`X`}</M>” (see
        Figure 3.9).
      </p>
      <p>
        Similarly, a subset <M>{String.raw`Y`}</M> of a topological space <M>{String.raw`X`}</M> is
        a <C id="connected-component"><strong>connected component</strong></C> if it is a maximal
        connected subset (a connected subset not contained in any larger connected subset).
      </p>

      <Exercise num="3.6.O" title="every topological space is the union of irreducible components">
        <p>
          Show that every point <M>{String.raw`x`}</M> of a topological space{' '}
          <M>{String.raw`X`}</M> is contained in an irreducible component of{' '}
          <M>{String.raw`X`}</M>. Hint: Zorn’s Lemma. More precisely, consider the partially ordered
          set <M>{String.raw`\mathscr{S}`}</M> of irreducible closed subsets of{' '}
          <M>{String.raw`X`}</M> containing <M>{String.raw`x`}</M>. Show that there exists a maximal
          totally ordered subset <M>{String.raw`\{Z_\alpha\}`}</M> of{' '}
          <M>{String.raw`\mathscr{S}`}</M>. Show that <M>{String.raw`\cup Z_\alpha`}</M> is
          irreducible.
        </p>
      </Exercise>

      <Remark num="3.6.13">
        <p>
          Every point is contained in a connected component, and connected components are always
          closed. You can prove this now, but we deliberately postpone this until we need it, in an
          optional starred section (Exercise 9.5.H). On the other hand, connected components need
          not be open, see <Cite k="Stacks" at="tag 004T" />. An example of an affine scheme with
          connected components that are not open is{' '}
          <M>{String.raw`\Spec(\prod_1^\infty \F_2)`}</M>.
        </p>
      </Remark>

      <Fig id="3.9" />

      <Expand kind="widget" title="Count the irreducible components">
        <p>
          A closed subset of the plane breaks into finitely many maximal irreducible pieces. Add and
          remove curves and points, and see the count — and the corresponding minimal primes —
          change.
        </p>
        <ComponentsWidget />
      </Expand>

      <p id="n3.6.14">
        <RunIn>3.6.14.</RunIn> In the examples we have considered, the spaces have naturally broken
        up into a finite number of irreducible components. For example, the locus{' '}
        <M>{String.raw`xy = 0`}</M> in <M>{String.raw`\A^2_{\C}`}</M> we think of as having two
        “pieces” — the two axes. The reason for this is that their underlying topological spaces (as
        we shall soon establish) are <em>Noetherian</em>. A topological space{' '}
        <M>{String.raw`X`}</M> is called{' '}
        <C id="noetherian-topological-space"><strong>Noetherian</strong></C> if it satisfies the{' '}
        <strong>descending chain condition</strong> for closed subsets: any sequence{' '}
        <M>{String.raw`Z_1 \supset Z_2 \supset \cdots \supset Z_n \supset \cdots`}</M> of closed
        subsets eventually stabilizes: there is an <M>{String.raw`r`}</M> such that{' '}
        <M>{String.raw`Z_r = Z_{r+1} = \cdots`}</M>. Here is a first example (which you should work
        out explicitly, not using Noetherian rings).
      </p>

      <Exercise num="3.6.P">
        <p>
          Show that <M>{String.raw`\A^2_{\C}`}</M> is a Noetherian topological space: any decreasing
          sequence of closed subsets of <M>{String.raw`\A^2_{\C} = \Spec \C[x, y]`}</M> must
          eventually stabilize. Note that it can take arbitrarily long to stabilize. (The closed
          subsets of <M>{String.raw`\A^2_{\C}`}</M> were described in{' '}
          <Ref to="/ch03#n3.4.3">§3.4.3</Ref>.) Show that <M>{String.raw`\C^2`}</M> with the
          classical topology is <em>not</em> a Noetherian topological space.
        </p>
      </Exercise>

      <Expand kind="widget" title="Descending chains that have to stop">
        <p>
          Each step of a strictly decreasing chain of closed subsets of the plane must lose a curve
          or a point, and there are only finitely many to lose. Run a chain and watch it grind to a
          halt — then try the same in the classical topology, where it never does.
        </p>
        <DescendingChainWidget />
      </Expand>

      <Proposition num="3.6.15">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is a Noetherian topological space. Then every nonempty
            closed subset <M>{String.raw`Z`}</M> can be expressed uniquely as a finite union{' '}
            <M>{String.raw`Z = Z_1 \cup \cdots \cup Z_n`}</M> of irreducible closed subsets, none
            contained in any other.
          </em>
        </p>
      </Proposition>

      <p>
        Translation: any closed subset <M>{String.raw`Z`}</M> has a finite number of “pieces”.
      </p>

      <Proof>
        <p>
          The following technique is called <strong>Noetherian induction</strong>, for reasons that
          will be clear. We will use it again, many times.
        </p>
        <p>
          Consider the collection of closed subsets of <M>{String.raw`X`}</M> that{' '}
          <em>cannot</em> be expressed as a finite union of irreducible closed subsets. We will show
          that it is empty. Otherwise, let <M>{String.raw`Y_1`}</M> be one such. If{' '}
          <M>{String.raw`Y_1`}</M> properly contains another such, then choose one, and call it{' '}
          <M>{String.raw`Y_2`}</M>. If <M>{String.raw`Y_2`}</M> properly contains another such, then
          choose one, and call it <M>{String.raw`Y_3`}</M>, and so on. By the descending chain
          condition, this must eventually stop, and we must have some <M>{String.raw`Y_r`}</M> that
          cannot be written as a finite union of irreducible closed subsets, but every closed subset
          properly contained in it can be so written. But then <M>{String.raw`Y_r`}</M> is not
          itself irreducible, so we can write{' '}
          <M>{String.raw`Y_r = Y' \cup Y''`}</M> where <M>{String.raw`Y'`}</M> and{' '}
          <M>{String.raw`Y''`}</M> are both proper closed subsets. Both of these by hypothesis can be
          written as the union of a finite number of irreducible subsets, and hence so can{' '}
          <M>{String.raw`Y_r`}</M>, yielding a contradiction. Thus each closed subset can be written
          as a finite union of irreducible closed subsets. We can assume that none of these
          irreducible closed subsets contain any others, by discarding some of them.
        </p>
        <p>We now show uniqueness. Suppose</p>
        <MD>{String.raw`Z = Z_1 \cup Z_2 \cup \cdots \cup Z_r = Z'_1 \cup Z'_2 \cup \cdots \cup Z'_s`}</MD>
        <p>
          are two such representations. Then{' '}
          <M>{String.raw`Z'_1 \subset Z_1 \cup Z_2 \cup \cdots \cup Z_r`}</M>, so{' '}
          <M>{String.raw`Z'_1 = (Z_1 \cap Z'_1) \cup \cdots \cup (Z_r \cap Z'_1)`}</M>. Now{' '}
          <M>{String.raw`Z'_1`}</M> is irreducible, so one of these is <M>{String.raw`Z'_1`}</M>{' '}
          itself, say (without loss of generality) <M>{String.raw`Z_1 \cap Z'_1`}</M>. Thus{' '}
          <M>{String.raw`Z'_1 \subset Z_1`}</M>. Similarly,{' '}
          <M>{String.raw`Z_1 \subset Z'_a`}</M> for some <M>{String.raw`a`}</M>; but because{' '}
          <M>{String.raw`Z'_1 \subset Z_1 \subset Z'_a`}</M>, and <M>{String.raw`Z'_1`}</M> is
          contained in no other <M>{String.raw`Z'_i`}</M>, we must have{' '}
          <M>{String.raw`a = 1`}</M>, and <M>{String.raw`Z'_1 = Z_1`}</M>. Thus each element of the
          list of <M>{String.raw`Z`}</M>’s is in the list of <M>{String.raw`Z'`}</M>’s, and vice
          versa, so they must be the same list.
        </p>
      </Proof>

      <Exercise num="3.6.Q">
        <p>
          Show that every connected component of a topological space <M>{String.raw`X`}</M> is the
          union of irreducible components of <M>{String.raw`X`}</M>. Show that any subset of{' '}
          <M>{String.raw`X`}</M> that is simultaneously open and closed must be the union of some of
          the connected components of <M>{String.raw`X`}</M>. If <M>{String.raw`X`}</M> is a
          Noetherian topological space, show that the union of any subset of the connected
          components of <M>{String.raw`X`}</M> is always open and closed in{' '}
          <M>{String.raw`X`}</M>. (In particular, connected components of Noetherian topological
          spaces are always open, which is not true for more general topological spaces, see Remark{' '}
          <Ref to="/ch03#n3.6.13">3.6.13</Ref>.)
        </p>
      </Exercise>

      <p id="n3.6.16">
        <RunIn>3.6.16. Noetherian rings.</RunIn> It turns out that all of the spectra we have
        considered (except in starred <Ref to="/ch03#n3.6.G">Exercise 3.6.G(b)</Ref>) are Noetherian
        topological spaces, but that isn’t true of the spectra of all rings. The key characteristic
        all of our examples have had in common is that the rings were{' '}
        <em>Noetherian</em>. A ring is{' '}
        <C id="noetherian-ring"><strong>Noetherian</strong></C> if every ascending sequence{' '}
        <M>{String.raw`I_1 \subset I_2 \subset \cdots`}</M> of ideals eventually stabilizes: there
        is an <M>{String.raw`r`}</M> such that <M>{String.raw`I_r = I_{r+1} = \cdots`}</M>. (This is
        called the <strong>ascending chain condition</strong> on ideals.)
      </p>
      <p>
        Here are some quick facts about Noetherian rings. You should be able to prove them all.
      </p>
      <ul>
        <li>
          Fields are Noetherian. <M>{String.raw`\Z`}</M> is Noetherian.
        </li>
        <li>
          <em>(Noetherianness is preserved by quotients.)</em> If <M>{String.raw`A`}</M> is
          Noetherian, and <M>{String.raw`I`}</M> is any ideal of <M>{String.raw`A`}</M>, then{' '}
          <M>{String.raw`A/I`}</M> is Noetherian.
        </li>
        <li>
          <em>(Noetherianness is preserved by localization.)</em> If <M>{String.raw`A`}</M> is
          Noetherian, and <M>{String.raw`S`}</M> is any multiplicative set, then{' '}
          <M>{String.raw`S^{-1}A`}</M> is Noetherian.
        </li>
      </ul>

      <Exercise num="3.6.R" title="important">
        <p>
          Show that a ring <M>{String.raw`A`}</M> is Noetherian if and only if every ideal of{' '}
          <M>{String.raw`A`}</M> is finitely generated.
        </p>
      </Exercise>

      <p>The next fact is nontrivial.</p>

      <Theorem num="3.6.17" title="The Hilbert Basis Theorem">
        <p>
          <em>
            If <M>{String.raw`A`}</M> is Noetherian, then so is <M>{String.raw`A[x]`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        Hilbert proved this in the epochal paper <Cite k="Hil" /> where he also proved the Hilbert
        Syzygy Theorem (§15.3.2), and defined Hilbert functions and showed that they are eventually
        polynomial (§18.6).
      </p>

      <p id="n3.6.18">
        <RunIn>3.6.18.</RunIn> By the results described above, any polynomial ring over any field,
        or over the integers, is Noetherian — and also any quotient or localization thereof. Hence
        for example any finitely generated algebra over <M>{String.raw`k`}</M> or{' '}
        <M>{String.raw`\Z`}</M>, or any localization thereof, is Noetherian. Most “nice” rings are
        Noetherian, but not all rings are Noetherian:{' '}
        <M>{String.raw`k[x_1, x_2, \ldots]`}</M> is not, because{' '}
        <M>{String.raw`(x_1) \subset (x_1, x_2) \subset (x_1, x_2, x_3) \subset \cdots`}</M> is a
        strictly ascending chain of ideals (cf.{' '}
        <Ref to="/ch03#n3.6.G">Exercise 3.6.G(b)</Ref>).
      </p>

      <Expand kind="widget" title="Chains of ideals that do and do not stabilise">
        <p>
          Noetherianness is exactly the promise that you cannot keep enlarging an ideal forever.
          Compare a polynomial ring in finitely many variables with one in infinitely many.
        </p>
        <AscendingChainWidget />
      </Expand>

      <p id="n3.6.19">
        <RunIn>3.6.19.</RunIn>
        <em>Proof of the Hilbert Basis Theorem <Ref to="/ch03#n3.6.17">3.6.17</Ref>.</em> We show
        that any ideal <M>{String.raw`I \subset A[x]`}</M> is finitely generated. We inductively
        produce a set of generators <M>{String.raw`f_1, \ldots`}</M> as follows. For{' '}
        <M>{String.raw`n > 0`}</M>, if <M>{String.raw`I \neq (f_1, \ldots, f_{n-1})`}</M>, let{' '}
        <M>{String.raw`f_n`}</M> be any nonzero element of{' '}
        <M>{String.raw`I - (f_1, \ldots, f_{n-1})`}</M> of lowest degree. Thus{' '}
        <M>{String.raw`f_1`}</M> is any element of <M>{String.raw`I`}</M> of lowest degree, assuming{' '}
        <M>{String.raw`I \neq (0)`}</M>. If this procedure terminates, we are done. Otherwise, let{' '}
        <M>{String.raw`a_n \in A`}</M> be the initial coefficient of <M>{String.raw`f_n`}</M> for{' '}
        <M>{String.raw`n > 0`}</M>. Then as <M>{String.raw`A`}</M> is Noetherian,{' '}
        <M>{String.raw`(a_1, a_2, \ldots) = (a_1, \ldots, a_N)`}</M> for some{' '}
        <M>{String.raw`N`}</M>. Say <M>{String.raw`a_{N+1} = \sum_{i=1}^N b_i a_i`}</M>. Then
      </p>
      <MD>{String.raw`f_{N+1} - \sum_{i=1}^{N} b_i f_i x^{\deg f_{N+1} - \deg f_i}`}</MD>
      <p>
        is an element of <M>{String.raw`I`}</M> that is nonzero (as{' '}
        <M>{String.raw`f_{N+1} \notin (f_1, \ldots, f_N)`}</M>), and of lower degree than{' '}
        <M>{String.raw`f_{N+1}`}</M>, yielding a contradiction.{' '}
        <span className="text-stone-400">□</span>
      </p>

      <Expand kind="widget" title="The degree-lowering trick in the Hilbert Basis Theorem">
        <p>
          The proof kills the leading term of <M>{String.raw`f_{N+1}`}</M> using the earlier
          generators, multiplied by powers of <M>{String.raw`x`}</M> to line up the degrees. Watch
          the cancellation happen.
        </p>
        <HilbertBasisWidget />
      </Expand>

      <p>We now connect Noetherian rings and Noetherian topological spaces.</p>

      <Exercise num="3.6.S">
        <p>
          If <M>{String.raw`A`}</M> is Noetherian, show that <M>{String.raw`\Spec A`}</M> is a
          Noetherian topological space. Describe a ring <M>{String.raw`A`}</M> such that{' '}
          <M>{String.raw`\Spec A`}</M> is not a Noetherian topological space. (Aside: if{' '}
          <M>{String.raw`\Spec A`}</M> is a Noetherian topological space, <M>{String.raw`A`}</M>{' '}
          need not be Noetherian. One example is{' '}
          <M>{String.raw`A = k[x_1, x_2, x_3, \ldots]/(x_1, x_2^2, x_3^3, \ldots)`}</M>. Then{' '}
          <M>{String.raw`\Spec A`}</M> has one point, so is Noetherian. But{' '}
          <M>{String.raw`A`}</M> is not Noetherian as{' '}
          <M>{String.raw`(x_1) \subsetneq (x_1, x_2) \subsetneq (x_1, x_2, x_3) \subsetneq \cdots`}</M>{' '}
          in <M>{String.raw`A`}</M>.)
        </p>
      </Exercise>

      <Exercise num="3.6.T" title="promised in Exercise 3.6.G(b)">
        <p>
          Show that every open subset of a Noetherian topological space is quasicompact. Hence if{' '}
          <M>{String.raw`A`}</M> is Noetherian, every open subset of <M>{String.raw`\Spec A`}</M> is
          quasicompact.
        </p>
      </Exercise>

      <p id="n3.6.20">
        <RunIn>3.6.20. For future use: Noetherian conditions for modules.</RunIn> An important
        related notion is that of a Noetherian <em>module</em>. Although we won’t use this notion
        for some time (§9.7.3), we will develop their most important properties, while Noetherian
        ideas are still fresh in your mind. If <M>{String.raw`A`}</M> is any ring, not necessarily
        Noetherian, we say <strong>an <M>{String.raw`A`}</M>-module is{' '}
        <C id="noetherian-module">Noetherian</C></strong> if it satisfies the ascending chain
        condition for submodules. Thus for example a ring <M>{String.raw`A`}</M> is Noetherian if
        and only if it is a Noetherian <M>{String.raw`A`}</M>-module.
      </p>

      <Exercise num="3.6.U" title="cf. important Exercise 3.6.R">
        <p>
          Show that if <M>{String.raw`M`}</M> is a Noetherian <M>{String.raw`A`}</M>-module, then
          any <C id="submodule">submodule</C> of <M>{String.raw`M`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module.
        </p>
      </Exercise>

      <Exercise num="3.6.V">
        <p>
          If <M>{String.raw`0 \to M' \to M \to M'' \to 0`}</M> is{' '}
          <C id="exact-sequence">exact</C>, show that <M>{String.raw`M'`}</M> and{' '}
          <M>{String.raw`M''`}</M> are Noetherian if and only if <M>{String.raw`M`}</M> is
          Noetherian. (Hint: Given an ascending chain in <M>{String.raw`M`}</M>, we get two
          simultaneous ascending chains in <M>{String.raw`M'`}</M> and <M>{String.raw`M''`}</M>.
          Possible further hint: prove that if
        </p>
        <MD>{String.raw`M' \longrightarrow M \xrightarrow{\ \phi\ } M''`}</MD>
        <p>
          is exact, and <M>{String.raw`N \subset N' \subset M`}</M>, and{' '}
          <M>{String.raw`N \cap M' = N' \cap M'`}</M> and{' '}
          <M>{String.raw`\phi(N) = \phi(N')`}</M>, then <M>{String.raw`N = N'`}</M>.)
        </p>
      </Exercise>

      <Exercise num="3.6.W">
        <p>
          Show that if <M>{String.raw`A`}</M> is a Noetherian ring, then{' '}
          <M>{String.raw`A^{\oplus n}`}</M> is a Noetherian <M>{String.raw`A`}</M>-module.
        </p>
      </Exercise>

      <Exercise num="3.6.X">
        <p>
          Show that if <M>{String.raw`A`}</M> is a Noetherian ring and <M>{String.raw`M`}</M> is a
          finitely generated <M>{String.raw`A`}</M>-module, then <M>{String.raw`M`}</M> is a
          Noetherian module. Hence by <Ref to="/ch03#n3.6.U">Exercise 3.6.U</Ref>, any submodule of
          a finitely generated module over a Noetherian ring is finitely generated.
        </p>
      </Exercise>

      <p id="n3.6.21">
        <RunIn>3.6.21. Why you should not worry about Noetherian hypotheses.</RunIn> Should you work
        hard to eliminate Noetherian hypotheses? Should you worry about Noetherian hypotheses?
        Should you stay up at night thinking about non-Noetherian rings? For the most part, the
        answer to these questions is “no”. Most people will never need to worry about non-Noetherian
        rings, but there are reasons to be open to them. First, they can actually come up. For
        example, fibered products of Noetherian schemes over Noetherian schemes (and even fibered
        products of Noetherian points over Noetherian points!) can be non-Noetherian (Warning
        9.1.4), and the normalization of Noetherian rings can be non-Noetherian (Warning 9.7.4). You
        can either work hard to show that the rings or schemes you care about don’t have this
        pathology, or you can just relax and not worry about it. Second, there is often no harm in
        working with schemes in general. Knowing when Noetherian conditions are needed will help you
        remember why results are true, because you will have some sense of where Noetherian
        conditions enter into arguments. Finally, for some people, non-Noetherian rings naturally
        come up. For example, adeles are not Noetherian. And many valuation rings that naturally
        arise in arithmetic and tropical geometry are not Noetherian.
      </p>
    </Section>
  )
}

/* ------------------------------------------------------------------ widgets */

function ProductRingWidget() {
  const [n, setN] = useState(2)
  return (
    <WidgetFrame
      title="Spec (A₁ × ⋯ × Aₙ)"
      onReset={() => setN(2)}
      caption={
        <>
          Each factor becomes a distinguished open <M>{String.raw`D(f_i)`}</M> which is also closed;
          the space is disconnected as soon as <M>{String.raw`n \ge 2`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label="factors" value={n} onChange={setN} min={1} max={5} />
        <Readout label="connected?" value={n === 1 ? 'yes' : 'no'} />
        <Readout label="idempotents" value={Math.pow(2, n)} />
      </Row>
      <Plot xDomain={[0, 10]} yDomain={[-1, 1]} height={120}>
        {Array.from({ length: n }, (_, i) => {
          const x0 = 0.6 + i * (9 / n)
          const x1 = x0 + 9 / n - 1.2
          return (
            <g key={i}>
              <Seg from={[x0, 0]} to={[x1, 0]} stroke="#7c3aed" width={4} />
              <Note x={(x0 + x1) / 2 - 0.5} y={0.35}>{`Spec A${i + 1}`}</Note>
            </g>
          )
        })}
      </Plot>
    </WidgetFrame>
  )
}

function IrreducibleVsConnectedWidget() {
  const [ex, setEx] = useState<'cross' | 'two' | 'plane'>('cross')
  const info = {
    cross: { ring: 'k[x,y]/(xy)', conn: true, irr: false, note: 'The two axes meet at the origin: connected, but the union of two proper closed subsets.' },
    two: { ring: 'k × k', conn: false, irr: false, note: 'Two disjoint points: neither connected nor irreducible.' },
    plane: { ring: 'k[x,y]', conn: true, irr: true, note: 'An integral domain, so the generic point (0) is dense: irreducible, hence connected.' },
  } as const
  const cur = info[ex]
  return (
    <WidgetFrame title="Connected? Irreducible?" onReset={() => setEx('cross')}>
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'cross', label: 'V(xy)' },
            { value: 'two', label: 'Spec (k × k)' },
            { value: 'plane', label: '𝔸²' },
          ]}
        />
        <Readout label="connected" value={cur.conn ? 'yes' : 'no'} />
        <Readout label="irreducible" value={cur.irr ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2, 2]} height={200}>
        <Axes xLabel="x" yLabel="y" />
        {ex === 'cross' && (
          <>
            <Seg from={[-2, 0]} to={[2, 0]} stroke="#7c3aed" width={2.5} />
            <Seg from={[0, -1.8]} to={[0, 1.8]} stroke="#0d9488" width={2.5} />
            <Dot x={0} y={0} r={4} />
          </>
        )}
        {ex === 'two' && (
          <>
            <Dot x={-1.2} y={0} r={5} fill="#7c3aed" />
            <Dot x={1.2} y={0} r={5} fill="#0d9488" />
          </>
        )}
        {ex === 'plane' && (
          <>
            <Dot x={0.8} y={0.9} r={14} fill="#a78bfa55" />
            <Note x={-2} y={1.5}>every nonempty open set is dense</Note>
          </>
        )}
      </Plot>
      <p className="text-[13px] text-stone-700">{cur.note}</p>
      <Readout label="ring" value={cur.ring} />
    </WidgetFrame>
  )
}

function RankOneWidget() {
  const [t, setT] = useState(1.2)
  const w = 1
  const x = t
  const y = t * t
  const z = t * t * t
  const minors = [
    { name: 'wz − xy', v: w * z - x * y },
    { name: 'wy − x²', v: w * y - x * x },
    { name: 'xz − y²', v: x * z - y * y },
  ]
  return (
    <WidgetFrame
      title="(w, x, y, z) = (1, t, t², t³)"
      onReset={() => setT(1.2)}
      caption={<>The cone over the twisted cubic: every point of the parametrised family satisfies all three equations, and irreducibility follows from having one parametrisation.</>}
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        {minors.map((m) => (
          <Readout key={m.name} label={m.name} value={Math.abs(m.v) < 1e-9 ? '0' : m.v.toFixed(3)} />
        ))}
      </Row>
      <Row>
        <Readout label="matrix" value={`[${w.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} ; ${x.toFixed(2)} ${y.toFixed(2)} ${z.toFixed(2)}]`} />
        <Readout label="rank" value={1} />
      </Row>
    </WidgetFrame>
  )
}

function QuasicompactWidget() {
  const [k, setK] = useState(3)
  const fs = ['x', 'x − 1', 'x − 2', 'x − 3', 'x − 4', 'x − 5']
  return (
    <WidgetFrame
      title="Extracting a finite subcover"
      onReset={() => setK(3)}
      caption={
        <>
          If <M>{String.raw`\cup_i D(f_i) = \Spec A`}</M> then{' '}
          <M>{String.raw`\sum a_i f_i = 1`}</M> for finitely many nonzero{' '}
          <M>{String.raw`a_i`}</M>, and those finitely many <M>{String.raw`D(f_i)`}</M> already
          cover.
        </>
      }
    >
      <Row>
        <Slider label="how many D(fᵢ)" value={k} onChange={setK} min={1} max={6} />
        <Readout label="cover?" value={k >= 2 ? 'yes' : 'no — [(x)] is missed'} />
        <Readout label="needed" value={k >= 2 ? 2 : '—'} />
      </Row>
      <p className="text-[13px] text-stone-700">
        Using <M>{String.raw`f_1 = x`}</M> and <M>{String.raw`f_2 = x-1`}</M> already gives{' '}
        <M>{String.raw`(-1)\cdot x + 1 \cdot (x-1) = -1`}</M>, a unit: two of the{' '}
        {k} sets suffice, no matter how many you started with.
      </p>
      <NumberLine
        points={fs.slice(0, k).map((f, i) => ({ at: 0.1 + i * 0.15, label: `D(${f})` }))}
        label="the sets you chose"
      />
    </WidgetFrame>
  )
}

function SpecializationWidget() {
  const [a, setA] = useState(2)
  return (
    <WidgetFrame
      title="Generization and specialization"
      onReset={() => setA(2)}
      caption={
        <>
          <M>{String.raw`[(y-x^2)] \subset (x-a, y-a^2)`}</M> as ideals, so the point of the plane
          goes the other way: <M>{String.raw`(a,a^2)`}</M> is a specialization of the generic point
          of the parabola.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="specialization" value={`(${a.toFixed(1)}, ${(a * a).toFixed(2)})`} />
        <Readout label="ideal containment" value="(y − x²) ⊂ (x − a, y − a²)" />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-0.8, 4.6]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(v) => v * v} />
        <Dot x={-1.7} y={2.9} r={9} fill="#a78bfa88" />
        <Note x={-2.5} y={4.1}>[(y − x²)], drawn anywhere</Note>
        <Seg from={[-1.7, 2.9]} to={[a, a * a]} stroke="#7c3aed" dash="3 3" arrow />
        <Dot x={a} y={a * a} r={4.5} />
      </Plot>
    </WidgetFrame>
  )
}

function ComponentsWidget() {
  const [pieces, setPieces] = useState<Record<string, boolean>>({
    parab: true, line: true, vert: true, pt: false,
  })
  const on = (k: string) => pieces[k]
  const set = (k: string, v: boolean) => setPieces((p) => ({ ...p, [k]: v }))
  const count = Object.values(pieces).filter(Boolean).length
  return (
    <WidgetFrame
      title="Irreducible components of a closed subset"
      onReset={() => setPieces({ parab: true, line: true, vert: true, pt: false })}
      caption={
        <>
          The components correspond to the minimal primes of the corresponding ring (
          <Ref to="/ch03#n3.7.F">Exercise 3.7.F</Ref>); Figure 3.9 shows a closed subset with six of
          them.
        </>
      }
    >
      <Row>
        <Toggle label="y = x²" value={on('parab')} onChange={(v) => set('parab', v)} />
        <Toggle label="y = 0" value={on('line')} onChange={(v) => set('line', v)} />
        <Toggle label="x = −1.5" value={on('vert')} onChange={(v) => set('vert', v)} />
        <Toggle label="the point (2, 3)" value={on('pt')} onChange={(v) => set('pt', v)} />
      </Row>
      <Row>
        <Readout label="# irreducible components" value={count} />
      </Row>
      <Plot xDomain={[-2.6, 2.8]} yDomain={[-1.4, 4]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        {on('parab') && <Curve f={(x) => x * x} />}
        {on('line') && <Curve f={() => 0} stroke="#0d9488" />}
        {on('vert') && <Seg from={[-1.5, -1.4]} to={[-1.5, 4]} stroke="#d97706" width={2} />}
        {on('pt') && <Dot x={2} y={3} r={4.5} fill="#be123c" />}
        {count === 0 && <Note x={-2.4} y={3.4}>the empty set has no components</Note>}
      </Plot>
    </WidgetFrame>
  )
}

function DescendingChainWidget() {
  const [step, setStep] = useState(0)
  const [classical, setClassical] = useState(false)
  const zariski = [
    'Z₀ = 𝔸²  (the whole plane)',
    'Z₁ = V(y − x²) ∪ V(y) ∪ V(x + 1)  (three curves)',
    'Z₂ = V(y − x²) ∪ V(y)  (two curves)',
    'Z₃ = V(y − x², y) = two points',
    'Z₄ = one point',
    'Z₅ = ∅ — and now nothing can shrink further',
  ]
  const cls = [
    'closed disc of radius 1',
    'closed disc of radius 1/2',
    'closed disc of radius 1/4',
    'closed disc of radius 1/8',
    'closed disc of radius 1/16',
    '… forever: no Noetherian condition here',
  ]
  const rows = classical ? cls : zariski
  return (
    <WidgetFrame
      title="Descending chain condition"
      onReset={() => { setStep(0); setClassical(false) }}
      caption={<>In the Zariski topology every strictly decreasing chain stops; in the classical topology it need not.</>}
    >
      <Row>
        <Toggle label="use the classical topology instead" value={classical} onChange={setClassical} />
        <Slider label="step" value={step} onChange={setStep} min={0} max={5} />
      </Row>
      <ol className="space-y-1">
        {rows.map((r, i) => (
          <li
            key={i}
            className={`rounded px-2 py-1 text-[13.5px] ${
              i === step ? 'bg-violet-100 text-stone-900' : i < step ? 'text-stone-400' : 'text-stone-300'
            }`}
          >
            {r}
          </li>
        ))}
      </ol>
      <Readout label="stabilises?" value={classical ? 'no' : 'yes, at step 5'} />
    </WidgetFrame>
  )
}

function AscendingChainWidget() {
  const [n, setN] = useState(3)
  const [infinite, setInfinite] = useState(true)
  const ideals = Array.from({ length: n }, (_, i) =>
    infinite
      ? `(x₁${i >= 1 ? ', x₂' : ''}${i >= 2 ? ', x₃' : ''}${i >= 3 ? ', …, x' + (i + 1) : ''})`
      : `(x^${Math.max(1, 5 - i)})`,
  )
  return (
    <WidgetFrame
      title="Ascending chains of ideals"
      onReset={() => { setN(3); setInfinite(true) }}
      caption={
        <>
          <M>{String.raw`k[x_1, x_2, \ldots]`}</M> is not Noetherian precisely because this chain
          never stabilises; <M>{String.raw`k[x]`}</M> is, because every ideal is generated by one
          element.
        </>
      }
    >
      <Row>
        <Toggle label="infinitely many variables" value={infinite} onChange={setInfinite} />
        <Slider label="length" value={n} onChange={setN} min={1} max={6} />
      </Row>
      <p className="font-mono text-[13px] text-stone-800">{ideals.join('  ⊊  ')}</p>
      <Row>
        <Readout label="ring" value={infinite ? 'k[x₁, x₂, …]' : 'k[x]'} />
        <Readout label="Noetherian?" value={infinite ? 'no' : 'yes'} />
      </Row>
    </WidgetFrame>
  )
}

function HilbertBasisWidget() {
  const [d, setD] = useState(4)
  return (
    <WidgetFrame
      title="f_{N+1} − ∑ bᵢ fᵢ x^(deg f_{N+1} − deg fᵢ)"
      onReset={() => setD(4)}
      caption={
        <>
          The subtracted term is chosen to have the same degree and the same leading coefficient, so
          the difference has strictly smaller degree — but it still lies in{' '}
          <M>{String.raw`I`}</M>, contradicting minimality.
        </>
      }
    >
      <Row>
        <Slider label="deg f_{N+1}" value={d} onChange={setD} min={2} max={8} />
      </Row>
      <table className="w-full text-[13px]">
        <tbody>
          <tr className="border-b border-stone-200">
            <td className="py-1 pr-2 text-stone-500">f_{'{N+1}'}</td>
            <td className="py-1 font-mono">a_{'{N+1}'} x^{d} + (lower)</td>
          </tr>
          <tr className="border-b border-stone-200">
            <td className="py-1 pr-2 text-stone-500">∑ bᵢ fᵢ x^(…)</td>
            <td className="py-1 font-mono">(∑ bᵢ aᵢ) x^{d} + (lower) = a_{'{N+1}'} x^{d} + (lower)</td>
          </tr>
          <tr>
            <td className="py-1 pr-2 text-stone-500">difference</td>
            <td className="py-1 font-mono text-violet-800">degree ≤ {d - 1}, still in I, still nonzero</td>
          </tr>
        </tbody>
      </table>
    </WidgetFrame>
  )
}
