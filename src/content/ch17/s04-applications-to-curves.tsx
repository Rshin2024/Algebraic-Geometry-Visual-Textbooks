import {
  Section, M, MD, C, Expand, Fig, Exercise, Theorem, Proposition, Definition, Remark, Proof,
  RunIn, Ref, Diagram,
} from '@/ui'
import {
  FiniteCoverOfP1Widget,
  CompactifyAndNormaliseWidget,
  ParabolaFiberWidget,
  DegreeSumWidget,
  ZerosAndPolesWidget,
  TorsionSummandWidget,
} from './widgets'

const CT1 = 'C̃₁'
const CT2 = 'C̃₂'

export default function S1704() {
  return (
    <Section num="17.4" title="Applications to curves">
      <p>We now apply what we have learned to curves.</p>

      <Theorem num="17.4.1" title="every integral curve has a birational model that is regular and projective">
        <p>
          <em>
            If <M>{String.raw`C`}</M> is an <C id="integral-scheme">integral</C> curve of finite type
            over a field <M>{String.raw`k`}</M>, then there exists a{' '}
            <C id="regular-scheme">regular</C> projective <M>{String.raw`k`}</M>-curve{' '}
            <M>{String.raw`C'`}</M> <C id="birational">birational</C> to{' '}
            <M>{String.raw`C`}</M>.
          </em>
        </p>
      </Theorem>

      <Fig id="17.1" />

      <Expand kind="widget" title="Slide along the base of the finite cover">
        <p>
          The picture is the whole proof in one image: a curve <M>{String.raw`C'`}</M> laid out as a
          finite cover of <M>{String.raw`\P^1`}</M>. Choosing{' '}
          <M>{String.raw`x \in K(C) \setminus k`}</M> with{' '}
          <M>{String.raw`K(C)/k(x)`}</M> finite <em>is</em> choosing this map; normalizing{' '}
          <M>{String.raw`\P^1`}</M> in <M>{String.raw`K(C)`}</M> builds the sheets. Slide the base
          point and count: the number of preimages, taken with multiplicity, never changes — that
          constant is the degree of the field extension, and §17.4.4 will make it a theorem.
        </p>
        <FiniteCoverOfP1Widget />
      </Expand>

      <Proof>
        <p>
          We can assume <M>{String.raw`C`}</M> is affine. By the{' '}
          <C id="noether-normalization">Noether Normalization Lemma</C>{' '}
          <Ref to="/ch11#n11.2.4">11.2.4</Ref> (or using{' '}
          <C id="transcendence-degree">transcendence</C> theory, see{' '}
          <Ref to="/ch11#n11.2.A">Exercise 11.2.A</Ref>), we can find some{' '}
          <M>{String.raw`x \in K(C) \setminus k`}</M> with{' '}
          <M>{String.raw`K(C)/k(x)`}</M> a finite extension of fields. By identifying a standard
          open of <M>{String.raw`\P^1_k`}</M> with <M>{String.raw`\Spec k[x]`}</M>, and taking the{' '}
          <C id="normalization">normalization</C> of <M>{String.raw`\P^1`}</M> in the{' '}
          <C id="function-field">function field</C> <M>{String.raw`K(C)`}</M> (
          <Ref to="/ch09#n9.7.I">Definition 9.7.I</Ref>), we obtain a finite morphism{' '}
          <M>{String.raw`C' \to \P^1`}</M>, where <M>{String.raw`C'`}</M> is a curve (finiteness by{' '}
          <Ref to="/ch09#n9.7.M">Exercise 9.7.M</Ref>,{' '}
          <M>{String.raw`\dim C' = \dim \P^1`}</M> by{' '}
          <Ref to="/ch11#n11.1.F">Exercise 11.1.F</Ref>), and regular (it is reduced hence regular
          at the <C id="generic-point">generic point</C>, and regular at the closed points by the
          main theorem on <C id="discrete-valuation-ring">discrete valuation rings</C> in{' '}
          <Ref to="/ch12#s12.5">§12.5</Ref>). Also, <M>{String.raw`C'`}</M> is birational to{' '}
          <M>{String.raw`C`}</M> as they have isomorphic function fields (
          <Ref to="/ch06#n6.5.D">Exercise 6.5.D</Ref>).
        </p>
        <p>
          Finally, <M>{String.raw`C' \to \P^1_k`}</M> is finite hence projective (Exercise 17.3.C),
          and <M>{String.raw`\P^1_k \to \Spec k`}</M> is projective, so as composition of projective
          morphisms (to a quasicompact target) are projective (Exercise 17.3.B),{' '}
          <M>{String.raw`C' \to \Spec k`}</M> is projective.
        </p>
      </Proof>

      <Theorem num="17.4.2">
        <p>
          <em>
            If <M>{String.raw`C`}</M> is an irreducible separated regular curve, finite type over a
            field <M>{String.raw`k`}</M>, then there is an open embedding{' '}
            <M>{String.raw`C \into C'`}</M> into some projective regular curve{' '}
            <M>{String.raw`C'`}</M> (over <M>{String.raw`k`}</M>).
          </em>
        </p>
      </Theorem>

      <Proof>
        <p>
          We first prove the result in the case where <M>{String.raw`C`}</M> is affine. Then we have
          a closed embedding <M>{String.raw`C \into \A^n`}</M>, and we consider{' '}
          <M>{String.raw`\A^n`}</M> as a standard open subset of <M>{String.raw`\P^n`}</M>. Taking
          the <C id="scheme-theoretic-closure">scheme-theoretic closure</C> of{' '}
          <M>{String.raw`C`}</M> in <M>{String.raw`\P^n`}</M>, we obtain a projective integral curve{' '}
          <M>{String.raw`\overline{C}`}</M>, containing <M>{String.raw`C`}</M> as an open subset.
          The normalization <M>{String.raw`\widetilde{\overline{C}}`}</M> of{' '}
          <M>{String.raw`\overline{C}`}</M> is a finite morphism (finiteness of{' '}
          <C id="integral-closure">integral closure</C>,{' '}
          <Ref to="/ch09#n9.7.3">Theorem 9.7.3(b)</Ref>), so{' '}
          <M>{String.raw`\widetilde{\overline{C}}`}</M> is Noetherian, and regular (as normal
          Noetherian dimension 1 local rings are discrete valuation rings,{' '}
          <Ref to="/ch12#s12.5">§12.5</Ref>). Moreover, by the universal property of normalization,
          normalization of <M>{String.raw`\overline{C}`}</M> doesn&rsquo;t affect the normal open set{' '}
          <M>{String.raw`C`}</M>, so we have an open embedding{' '}
          <M>{String.raw`C \into \widetilde{\overline{C}}`}</M>. Finally,{' '}
          <M>{String.raw`\widetilde{\overline{C}} \to \overline{C}`}</M> is finite hence projective,
          and <M>{String.raw`\overline{C} \to \Spec k`}</M> is projective, so (by Exercise 17.3.B){' '}
          <M>{String.raw`\widetilde{\overline{C}}`}</M> is projective.
        </p>
        <p>
          We next consider the case of general <M>{String.raw`C`}</M>. Let{' '}
          <M>{String.raw`C_1`}</M> by any nonempty affine open subset of{' '}
          <M>{String.raw`C`}</M>. By the discussion in the previous paragraph, we have a regular
          projective compactification <M>{String.raw`\widetilde{C_1}`}</M>. The{' '}
          <Ref to="/ch16#n16.5.1">Curve-to-Projective Extension Theorem 16.5.1</Ref> (applied
          successively to the finite number of points{' '}
          <M>{String.raw`C \setminus C_1`}</M>) implies that the morphism{' '}
          <M>{String.raw`C_1 \into \widetilde{C_1}`}</M> extends to a birational morphism{' '}
          <M>{String.raw`C \to \widetilde{C_1}`}</M>. Because points of a regular curve are
          determined by their <C id="valuation">valuation</C> (
          <Ref to="/ch12#n12.7.B">Exercise 12.7.B</Ref>), this is an inclusion of sets. Because the
          topology on curves is stupid (cofinite), it expresses <M>{String.raw`C`}</M> as an open
          subset of <M>{String.raw`\widetilde{C_1}`}</M>. But why is it an open embedding of
          schemes?
        </p>
        <p>
          We show it is an open embedding near a point <M>{String.raw`p \in C`}</M> as follows. Let{' '}
          <M>{String.raw`C_2`}</M> be an affine open neighborhood of <M>{String.raw`p`}</M> in{' '}
          <M>{String.raw`C`}</M>. We repeat the construction we used on{' '}
          <M>{String.raw`C_1`}</M>, to obtain the following diagram, with open embeddings marked.
        </p>
        <Diagram
          nodes={[
            { id: 'C1', at: [0, 0], label: 'C₁' },
            { id: 'C2', at: [2, 0], label: 'C₂' },
            { id: 'C', at: [1, 1], label: 'C' },
            { id: 'T1', at: [0, 2], label: CT1 },
            { id: 'T2', at: [2, 2], label: CT2 },
          ]}
          arrows={[
            { from: 'C1', to: 'C' },
            { from: 'C2', to: 'C' },
            { from: 'C1', to: 'T1' },
            { from: 'C2', to: 'T2' },
            { from: 'C', to: 'T1' },
            { from: 'C', to: 'T2' },
          ]}
        />
        <p>
          By the <Ref to="/ch16#n16.5.1">Curve-to-Projective Extension Theorem 16.5.1</Ref>, the map{' '}
          <M>{String.raw`C_1 \to \widetilde{C_2}`}</M> extends to{' '}
          <M>{String.raw`\pi_{12} \colon \widetilde{C_1} \to \widetilde{C_2}`}</M>, and we similarly
          have a morphism{' '}
          <M>{String.raw`\pi_{21} \colon \widetilde{C_2} \to \widetilde{C_1}`}</M>, extending{' '}
          <M>{String.raw`C_2 \to \widetilde{C_1}`}</M>. The composition{' '}
          <M>{String.raw`\pi_{21} \circ \pi_{12}`}</M> is the identity morphism (as it is the
          identity rational map, see <Ref to="/ch10#n10.2.2">Theorem 10.2.2</Ref>). The same is true
          for <M>{String.raw`\pi_{12} \circ \pi_{21}`}</M>, so{' '}
          <M>{String.raw`\pi_{12}`}</M> and <M>{String.raw`\pi_{21}`}</M> are isomorphisms. The
          enhanced diagram
        </p>
        <Diagram
          nodes={[
            { id: 'C1', at: [0, 0], label: 'C₁' },
            { id: 'C2', at: [2, 0], label: 'C₂' },
            { id: 'C', at: [1, 1], label: 'C' },
            { id: 'T1', at: [0, 2], label: CT1 },
            { id: 'T2', at: [2, 2], label: CT2 },
          ]}
          arrows={[
            { from: 'C1', to: 'C' },
            { from: 'C2', to: 'C' },
            { from: 'C1', to: 'T1' },
            { from: 'C2', to: 'T2' },
            { from: 'C', to: 'T1' },
            { from: 'C', to: 'T2' },
            { from: 'T1', to: 'T2', label: '≅' },
          ]}
        />
        <p>
          commutes (by <Ref to="/ch10#n10.2.2">Theorem 10.2.2</Ref> again, implying that morphisms
          of reduced separated schemes are determined by their behavior on dense open sets). But{' '}
          <M>{String.raw`C_2 \to \widetilde{C_1}`}</M> is an open embedding (in particular, at{' '}
          <M>{String.raw`p`}</M>), so <M>{String.raw`C \to \widetilde{C_1}`}</M> is an open embedding
          there as well.
        </p>
      </Proof>

      <Expand kind="widget" title="Compactify, then normalise">
        <p>
          The affine case of the proof is a two-move mechanism, and the moves do not commute:
          closing up in <M>{String.raw`\P^n`}</M> makes the curve projective but can create
          singularities, and normalizing repairs the singularities without disturbing the part that
          was already regular. Step through the two moves and watch <M>{String.raw`C`}</M> survive
          intact as an open subset of the result.
        </p>
        <CompactifyAndNormaliseWidget />
      </Expand>

      <Exercise num="17.4.A">
        <p>
          Show that all regular proper curves over <M>{String.raw`k`}</M> are projective.
        </p>
      </Exercise>

      <Theorem num="17.4.3" title="various categories of curves are the same">
        <p><em>The following categories are equivalent.</em></p>
        <ol className="ml-6 list-none space-y-1 italic">
          <li>
            (i) irreducible regular projective curves over <M>{String.raw`k`}</M>, and surjective{' '}
            <M>{String.raw`k`}</M>-morphisms.
          </li>
          <li>
            (ii) irreducible regular projective curves over <M>{String.raw`k`}</M>, and{' '}
            <C id="dominant-morphism">dominant</C> <M>{String.raw`k`}</M>-morphisms.
          </li>
          <li>
            (iii) irreducible regular projective curves over <M>{String.raw`k`}</M>, and dominant{' '}
            <C id="rational-map">rational maps</C> over <M>{String.raw`k`}</M>.
          </li>
          <li>
            (iv) integral curves of finite type over <M>{String.raw`k`}</M>, and dominant rational
            maps over <M>{String.raw`k`}</M>.
          </li>
          <li>
            (v) the <C id="opposite-category">opposite category</C> of finitely generated fields of
            transcendence degree 1 over <M>{String.raw`k`}</M>, and{' '}
            <M>{String.raw`k`}</M>-homomorphisms.
          </li>
        </ol>
      </Theorem>

      <p>
        All morphisms and maps in the following discussion are assumed to be defined over{' '}
        <M>{String.raw`k`}</M>.
      </p>

      <p>
        (Aside: The interested reader can tweak the proof below to show the following variation of
        the theorem: in (i)–(iv), consider only geometrically irreducible curves, and in (v),
        consider only fields <M>{String.raw`K`}</M> such that{' '}
        <M>{String.raw`K \cap k^s = k`}</M> in <M>{String.raw`\overline{K}`}</M>. This variation
        allows us to exclude &ldquo;weird&rdquo; curves we may not want to consider. For example, if{' '}
        <M>{String.raw`k = \R`}</M>, then we are allowing curves such as{' '}
        <M>{String.raw`\P^1_\C`}</M> which are not geometrically irreducible, as{' '}
        <M>{String.raw`\P^1_\C \times_\R \Spec \C \iso \P^1_\C \coprod \P^1_\C`}</M>.)
      </p>

      <Proof>
        <p>
          Every surjective morphism is a dominant morphism, and every dominant morphism is a
          dominant rational map, and each integral regular projective curve is a quasiprojective
          curve, so we have shown (informally speaking) how to get from (i) to (ii) to (iii) to
          (iv). To get from (iv) to (i), suppose we have a dominant rational map{' '}
          <M>{String.raw`C_1 \dashrightarrow C_2`}</M> of integral curves. Replace{' '}
          <M>{String.raw`C_1`}</M> by a dense open set so the rational map is a morphism{' '}
          <M>{String.raw`C_1 \to C_2`}</M>. This induces a map of normalizations{' '}
          <M>{String.raw`\widetilde{C_1} \to \widetilde{C_2}`}</M> of regular irreducible curves.
          Let <M>{String.raw`\overline{\widetilde{C_i}}`}</M> be a regular projective
          compactification of <M>{String.raw`\widetilde{C_i}`}</M> (for{' '}
          <M>{String.raw`i = 1, 2`}</M>), as in Theorem 17.4.2. Then the morphism{' '}
          <M>{String.raw`\widetilde{C_1} \to \overline{\widetilde{C_2}}`}</M> extends to a morphism{' '}
          <M>{String.raw`\overline{\widetilde{C_1}} \to \overline{\widetilde{C_2}}`}</M> by the{' '}
          <Ref to="/ch16#n16.5.1">Curve-to-Projective Extension Theorem 16.5.1</Ref>. This morphism
          is surjective (do you see why?), so we have produced a morphism in category (i).
        </p>

        <Exercise num="17.4.B">
          <p>
            Put the above pieces together to describe equivalences of categories (i) through (iv).
          </p>
        </Exercise>

        <p>
          It remains to connect (v). This is essentially the content of{' '}
          <Ref to="/ch06#n6.5.D">Exercise 6.5.D</Ref>; details are left to the reader.
        </p>
      </Proof>

      <p>
        Theorem 17.4.3 has a number of implications. For example, each quasiprojective reduced curve
        is birational to precisely one projective regular curve. Here is another interesting
        consequence, promised in <Ref to="/ch03#s3.1">Side Remark 3.1.3</Ref>.
      </p>

      <p>
        <RunIn>17.4.4. Degree of a projective morphism from a curve to a regular curve.</RunIn>
      </p>

      <p>
        You might already have a reasonable sense that a map of compact{' '}
        <C id="riemann-surface">Riemann surfaces</C> has a well-behaved degree, that the number of
        preimages of a point of <M>{String.raw`C'`}</M> is constant, so long as the preimages are
        counted with appropriate multiplicity. For example, if <M>{String.raw`f`}</M> locally looks
        like <M>{String.raw`z \mapsto z^m = y`}</M>, then near <M>{String.raw`y = 0`}</M> and{' '}
        <M>{String.raw`z = 0`}</M> (but not <em>at</em> <M>{String.raw`z = 0`}</M>), each point has
        precisely <M>{String.raw`m`}</M> preimages, but as <M>{String.raw`y`}</M> goes to{' '}
        <M>{String.raw`0`}</M>, the <M>{String.raw`m`}</M> preimages coalesce. Enlightening{' '}
        <Ref to="/ch09#n9.3.3">Example 9.3.3</Ref> showed this phenomenon in a more complicated
        context.
      </p>

      <p>
        We now show the algebraic version of this fact. Suppose{' '}
        <M>{String.raw`\pi \colon C \to C'`}</M> is a surjective (or equivalently, dominant) map of
        regular projective curves. We will show that <M>{String.raw`\pi`}</M> has a well-behaved
        degree, in a sense that we will now make precise.
      </p>

      <p>
        First we show that <M>{String.raw`\pi`}</M> is finite.{' '}
        <Ref to="/ch18#n18.1.8">Theorem 18.1.8</Ref> (finite = projective + finite fibers) implies
        this, but we haven&rsquo;t proved it yet. So instead we show the finiteness of{' '}
        <M>{String.raw`\pi`}</M> as follows. Let <M>{String.raw`C''`}</M> be the normalization of{' '}
        <M>{String.raw`C'`}</M> in the function field of <M>{String.raw`C`}</M>. Then we have an
        isomorphism <M>{String.raw`K(C) \iso K(C'')`}</M> (really, equality) which leads to
        birational maps{' '}
        <M>{String.raw`C \ \dashleftarrow\!\!\dashrightarrow\ C''`}</M> which extend to morphisms as
        both <M>{String.raw`C`}</M> and <M>{String.raw`C''`}</M> are regular and projective (by the{' '}
        <Ref to="/ch16#n16.5.1">Curve-to-Projective Extension Theorem 16.5.1</Ref>). Thus this
        yields an isomorphism of <M>{String.raw`C`}</M> and <M>{String.raw`C''`}</M>. But{' '}
        <M>{String.raw`C'' \to C'`}</M> is a finite morphism by the finiteness of integral closure (
        <Ref to="/ch09#n9.7.3">Theorem 9.7.3</Ref>).
      </p>

      <Proposition num="17.4.5">
        <p>
          <em>
            Suppose that <M>{String.raw`\pi \colon C \to C'`}</M> is a finite morphism, where{' '}
            <M>{String.raw`C`}</M> is a (pure dimension 1) curve with no{' '}
            <C id="embedded-point">embedded points</C> (the most important case:{' '}
            <M>{String.raw`C`}</M> is reduced), and <M>{String.raw`C'`}</M> is a regular curve. Then{' '}
            <M>{String.raw`\pi_*\sO_C`}</M> is locally free of finite rank.
          </em>
        </p>
      </Proposition>

      <p>
        The &ldquo;no embedded points&rdquo; hypothesis is the same as requiring that every{' '}
        <C id="associated-point">associated point</C> of <M>{String.raw`C`}</M> maps to a generic
        point of (some component of) <M>{String.raw`C'`}</M>. Notice that if{' '}
        <M>{String.raw`C`}</M> is reduced, then there are no restrictions on how bad the
        singularities of <M>{String.raw`C`}</M> can be!
      </p>

      <p>
        We will prove Proposition 17.4.5 in §17.4.10, after showing how useful it is. The regularity
        hypothesis on <M>{String.raw`C'`}</M> is necessary: the normalization of a{' '}
        <C id="node">nodal</C> curve (<Ref to="/ch07#fig7.4">Figure 7.4</Ref>) is an example where
        most points have one preimage, and one point (the &ldquo;node&rdquo;) has two. (We will later
        see, in <Ref to="/ch24#n24.4.8">Remark 24.4.8</Ref> and{' '}
        <Ref to="/ch24#s24.4">§24.4.12</Ref>, that what matters in the hypotheses of Proposition
        17.4.5 is that the morphism is finite and <em><C id="flat-morphism">flat</C></em>.)
      </p>

      <Definition num="17.4.6">
        <p>
          If <M>{String.raw`C'`}</M> is irreducible, the rank of this locally free sheaf is the{' '}
          <strong><C id="degree-of-a-morphism">degree</C></strong> of <M>{String.raw`\pi`}</M>.
        </p>
      </Definition>

      <Exercise num="17.4.C">
        <p>
          Recall that the degree of a rational map from one integral curve to another is defined as
          the degree of the function field extension (<Ref to="/ch11#n11.2.2">Definition 11.2.2</Ref>
          ). Show that (with the notation of Proposition 17.4.5) if <M>{String.raw`C`}</M> and{' '}
          <M>{String.raw`C'`}</M> are integral, the degree of <M>{String.raw`\pi`}</M> as a rational
          map is the same as the rank of <M>{String.raw`\pi_*\sO_C`}</M>.
        </p>
      </Exercise>

      <Remark num="17.4.7" title="for those with complex-analytic background (algebraic degree = analytic degree)">
        <p>
          If <M>{String.raw`C \to C'`}</M> is a finite map of regular complex algebraic curves,
          Proposition 17.4.5 establishes that algebraic degree as defined above is the same as
          analytic degree (counting preimages, with multiplicity).
        </p>
      </Remark>

      <Exercise num="17.4.D">
        <p>
          We continue the notation and hypotheses of Proposition 17.4.5. Suppose{' '}
          <M>{String.raw`p`}</M> is a closed point of <M>{String.raw`C'`}</M>. The scheme-theoretic
          preimage <M>{String.raw`\pi^*(p)`}</M> of <M>{String.raw`p`}</M> is a dimension 0 scheme
          over <M>{String.raw`k`}</M>.
        </p>
        <p>
          (a) Suppose <M>{String.raw`C'`}</M> is finite type over a field{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`n`}</M> is the dimension of the{' '}
          <M>{String.raw`k`}</M>-vector space of global sections of the structure sheaf of{' '}
          <M>{String.raw`\pi^*(p)`}</M>. Show that{' '}
          <M>{String.raw`n = (\deg \pi)(\deg p)`}</M>. (The degree of a point was defined in{' '}
          <Ref to="/ch05#s5.3">§5.3.8</Ref>.)
        </p>
        <p>
          (b) Suppose that <M>{String.raw`C`}</M> is regular, and{' '}
          <M>{String.raw`\pi^{-1}(p) = \{p_1, \ldots, p_m\}`}</M>. Suppose{' '}
          <M>{String.raw`t`}</M> is a <C id="uniformizer">uniformizer</C> of the discrete valuation
          ring <M>{String.raw`\sO_{C',p}`}</M>. Show that
        </p>
        <MD>{String.raw`\deg \pi = \sum_{i=1}^{m} (\operatorname{val}_{p_i} \pi^* t) \deg(\kappa(p_i)/\kappa(p)),`}</MD>
        <p>
          where <M>{String.raw`\deg(\kappa(p_i)/\kappa(p))`}</M> denotes the degree of the field
          extension of the <C id="residue-field">residue fields</C>. (Can you extend (a) to remove
          the hypotheses of working over a field? If you are a number theorist, can you recognize (b)
          in terms of splitting prime ideals in extensions of{' '}
          <C id="ring-of-integers">rings of integers</C> in{' '}
          <C id="number-field">number fields</C>?)
        </p>
      </Exercise>

      <Expand kind="widget" title="Two ways to count more than once">
        <p>
          Ramification and residue-field growth are independent gears, and the degree is their
          product summed over the preimages. Turn them separately: raise{' '}
          <M>{String.raw`e_i`}</M> and the preimage <M>{String.raw`p_i`}</M> gets fatter; raise{' '}
          <M>{String.raw`f_i`}</M> and it stays a single reduced point but with a bigger residue
          field. Either way the total is the same for every <M>{String.raw`p`}</M> — which is exactly
          what &ldquo;<M>{String.raw`\pi_*\sO_C`}</M> is locally free&rdquo; buys you.
        </p>
        <DegreeSumWidget />
      </Expand>

      <Exercise num="17.4.E">
        <p>
          Suppose that <M>{String.raw`C`}</M> is an irreducible regular projective curve over{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`s`}</M> is a nonzero{' '}
          <C id="rational-function">rational function</C> on <M>{String.raw`C`}</M>. Show that the
          number of zeros of <M>{String.raw`s`}</M> (counted with appropriate multiplicity) equals
          the number of poles. Hint: recognize this as the degree of a morphism{' '}
          <M>{String.raw`s \colon C \to \P^1_k`}</M>. (In the complex category, this is an important
          consequence of the Residue Theorem.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Zeros balance poles">
        <p>
          The exercise is a bookkeeping identity that becomes obvious once{' '}
          <M>{String.raw`s`}</M> is read as a <em>morphism</em> to{' '}
          <M>{String.raw`\P^1`}</M>: the zeros are the fibre over{' '}
          <M>{String.raw`0`}</M>, the poles are the fibre over{' '}
          <M>{String.raw`\infty`}</M>, and Proposition 17.4.5 says all fibres have the same length.
          Move the zeros and the pole around below, and switch off the point at infinity to watch the
          accounting fail.
        </p>
        <ZerosAndPolesWidget />
      </Expand>

      <Remark num="17.4.8">
        <p>
          In <Ref to="/ch18#n18.4.D">Exercise 18.4.D</Ref>, we will see that the number of zeros (and
          poles) in the previous exercise is the <em>degree</em> of the line bundle giving the map to{' '}
          <M>{String.raw`\P^1`}</M> (via{' '}
          <Ref to="/ch16#n16.4.1">Important Theorem 16.4.1</Ref>).
        </p>
      </Remark>

      <Exercise num="17.4.F">
        <p>
          Suppose <M>{String.raw`s_1`}</M> and <M>{String.raw`s_2`}</M> are two sections of a degree{' '}
          <M>{String.raw`d`}</M> line bundle <M>{String.raw`\mathscr{L}`}</M> on an irreducible
          regular curve <M>{String.raw`C`}</M>, with no common zeros. Then{' '}
          <M>{String.raw`s_1`}</M> and <M>{String.raw`s_2`}</M> determine a morphism{' '}
          <M>{String.raw`\pi \colon C \to \P^1_k`}</M>. Show that the degree of{' '}
          <M>{String.raw`\pi`}</M> is <M>{String.raw`d`}</M>. (Translation: a two-dimensional
          base-point-free degree <M>{String.raw`d`}</M> <C id="linear-series">linear system</C> on{' '}
          <M>{String.raw`C`}</M> defines a degree <M>{String.raw`d`}</M> cover of{' '}
          <M>{String.raw`\P^1`}</M>.)
        </p>
      </Exercise>

      <p>
        <RunIn>17.4.9.</RunIn> <em>Revisiting Example 9.3.3.</em> Proposition 17.4.5 and Exercise
        17.4.D make precise what general behavior we observed in{' '}
        <Ref to="/ch09#n9.3.3">Example 9.3.3</Ref>. Suppose <M>{String.raw`C'`}</M> is irreducible,
        and that <M>{String.raw`d`}</M> is the rank of this allegedly locally free sheaf. Then the
        fiber over any point of <M>{String.raw`C`}</M> with residue field{' '}
        <M>{String.raw`K`}</M> is the Spec of an algebra of dimension <M>{String.raw`d`}</M> over{' '}
        <M>{String.raw`K`}</M>. This means that the number of points in the fiber, counted with
        appropriate multiplicity, is always <M>{String.raw`d`}</M>.
      </p>

      <p>
        As a motivating example, we revisit{' '}
        <Ref to="/ch09#n9.3.3">Example 9.3.3</Ref>, the map{' '}
        <M>{String.raw`\Q[y] \to \Q[x]`}</M> given by{' '}
        <M>{String.raw`x \mapsto y^2`}</M>, the projection of the parabola{' '}
        <M>{String.raw`x = y^2`}</M> to the <M>{String.raw`x`}</M>-axis. We observed the following.
      </p>

      <ol className="ml-6 list-none space-y-1">
        <li>
          (i) The fiber over <M>{String.raw`x = 1`}</M> is{' '}
          <M>{String.raw`\Q[y]/(y^2-1)`}</M>, so we get 2 points.
        </li>
        <li>
          (ii) The fiber over <M>{String.raw`x = 0`}</M> is <M>{String.raw`\Q[y]/(y^2)`}</M> — we get
          one point, with multiplicity 2, arising because of the nonreducedness.
        </li>
        <li>
          (iii) The fiber over <M>{String.raw`x = -1`}</M> is{' '}
          <M>{String.raw`\Q[y]/(y^2+1) \iso \Q(i)`}</M> — we get one point, with multiplicity 2,
          arising because of the field extension.
        </li>
        <li>
          (iv) Finally, the fiber over the generic point <M>{String.raw`\Spec \Q(x)`}</M> is{' '}
          <M>{String.raw`\Spec \Q(y)`}</M>, which is one point, with multiplicity 2, arising again
          because of the field extension (as <M>{String.raw`\Q(y)/\Q(x)`}</M> is a degree 2
          extension).
        </li>
      </ol>

      <p>
        We thus see three sorts of behaviors ((iii) and (iv) are really the same). Note that even if
        you only work with <C id="algebraically-closed-field">algebraically closed</C> fields, you
        will still be forced to deal with this third type of behavior, because residue fields at
        generic points are usually not algebraically closed (witness case (iv) above).
      </p>

      <Expand kind="widget" title="Four fibres of the parabola, all of length two">
        <p>
          This is the smallest example in which all three phenomena appear, and it is worth clicking
          through all four fibres before reading the proof of Proposition 17.4.5. The rank of{' '}
          <M>{String.raw`\pi_*\sO_C`}</M> is <M>{String.raw`2`}</M> because{' '}
          <M>{String.raw`\Q[y]`}</M> is free over <M>{String.raw`\Q[x]`}</M> on{' '}
          <M>{String.raw`1, y`}</M>; the four fibres spend that{' '}
          <M>{String.raw`2`}</M> in three different currencies.
        </p>
        <ParabolaFiberWidget />
      </Expand>

      <p>
        <RunIn>17.4.10.</RunIn> <em>Proof of Proposition 17.4.5.</em> The key idea, useful in other
        circumstances, is to reduce to a fact about discrete valuation rings.
      </p>

      <p>
        The question is local on the target, so we may assume that <M>{String.raw`C'`}</M> is affine.
        By <Ref to="/ch05#n5.4.B">Exercise 5.4.B</Ref>, we may also assume{' '}
        <M>{String.raw`C'`}</M> is integral.
      </p>

      <p>
        By Important <Ref to="/ch13#n13.7.K">Exercise 13.7.K</Ref>, if the rank of the finite type
        quasicoherent sheaf <M>{String.raw`\pi_*\sO_C`}</M> is constant, then (as{' '}
        <M>{String.raw`C'`}</M> is reduced) <M>{String.raw`\pi_*\sO_C`}</M> is locally free. We will
        show this by showing the rank at any closed point <M>{String.raw`p`}</M> of{' '}
        <M>{String.raw`C'`}</M> is the same as the rank at the generic point.
      </p>

      <p>
        Suppose <M>{String.raw`C' = \Spec A'`}</M>, where <M>{String.raw`A'`}</M> is an{' '}
        <C id="integral-domain">integral domain</C>, and{' '}
        <M>{String.raw`p = [\fm]`}</M>. As <M>{String.raw`\pi`}</M> is an affine morphism,{' '}
        <M>{String.raw`C`}</M> is an affine scheme as well; say{' '}
        <M>{String.raw`C = \Spec A`}</M>.
      </p>

      <p>
        We wish to show that (i) <M>{String.raw`\dim_{A'/\fm}(A/\fm)`}</M> (the rank of{' '}
        <M>{String.raw`\pi_*\sO_C`}</M> at <M>{String.raw`p`}</M>) equals (ii){' '}
        <M>{String.raw`\dim_{K(A')}({A'}^{\times})^{-1}A`}</M> (the rank of{' '}
        <M>{String.raw`\pi_*\sO_C`}</M> at the generic point). In other words, we take{' '}
        <M>{String.raw`A`}</M> (considered as an <M>{String.raw`A'`}</M>-module), and (i) quotient
        by <M>{String.raw`\fm`}</M>, and (ii) invert all nonzero elements of{' '}
        <M>{String.raw`A'`}</M>, and in each case compute the result&rsquo;s dimension over the
        appropriate field.
      </p>

      <p>
        Both (i) and (ii) factor through <C id="localization">localizing</C> at{' '}
        <M>{String.raw`\fm`}</M>, so it suffices to show that <M>{String.raw`A_\fm`}</M> is a finite
        rank free <M>{String.raw`A'_\fm`}</M>-module, of rank <M>{String.raw`d`}</M>, say, as the
        answers to both (i) and (ii) will then be <M>{String.raw`d`}</M>.
      </p>

      <p>
        Now <M>{String.raw`A'_\fm`}</M> is a discrete valuation ring; let{' '}
        <M>{String.raw`t`}</M> be its uniformizer. We can assume that{' '}
        <M>{String.raw`t \in A'`}</M> (as otherwise, we replace <M>{String.raw`A'`}</M> by a suitable
        localization, at the &ldquo;denominators&rdquo; of <M>{String.raw`t`}</M>). Then{' '}
        <M>{String.raw`A_\fm`}</M> is a finitely generated{' '}
        <M>{String.raw`A'_\fm`}</M>-module, and hence by{' '}
        <Ref to="/ch12#n12.5.14">Remark 12.5.14</Ref> is a finite sum of principal modules, of the
        form <M>{String.raw`A'_\fm`}</M> or <M>{String.raw`A'_\fm/(t^n)`}</M> (for various{' '}
        <M>{String.raw`n`}</M>). We wish to show that there are no summands of the latter type. But
        if there were, then <M>{String.raw`t`}</M> (interpreted as an element of{' '}
        <M>{String.raw`A_\fm`}</M>) would be a <C id="zerodivisor">zerodivisor</C> of{' '}
        <M>{String.raw`A_\fm`}</M>, and thus (interpreted as an element of{' '}
        <M>{String.raw`A`}</M>) a zerodivisor of <M>{String.raw`A`}</M>. But then by{' '}
        <Ref to="/ch05#s5.5">§5.5 <strong>(C)</strong></Ref>, there is an associated point of{' '}
        <M>{String.raw`C`}</M> in <M>{String.raw`\pi^{-1}(p)`}</M>, contradicting the hypotheses that{' '}
        <M>{String.raw`C`}</M> has no embedded points.
      </p>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Where the “no embedded points” hypothesis is spent">
        <p>
          Over a discrete valuation ring the classification of finitely generated modules is
          complete: free summands plus torsion summands{' '}
          <M>{String.raw`A'_\fm/(t^n)`}</M>. Everything in the proof turns on whether any torsion is
          present. Add a torsion summand below and three things happen at once —{' '}
          <M>{String.raw`t`}</M> becomes a zerodivisor, the rank jumps at the closed point, and{' '}
          <M>{String.raw`C`}</M> acquires an embedded point over <M>{String.raw`p`}</M>. Remove it
          and the ranks agree, which by Exercise 13.7.K is local freeness.
        </p>
        <TorsionSummandWidget />
      </Expand>
    </Section>
  )
}
