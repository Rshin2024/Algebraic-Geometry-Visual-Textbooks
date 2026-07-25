import {
  M, MD, EqTag, Section, Proposition, Lemma, Exercise, Fig, C, Expand, RunIn, Cite, Diagram,
} from '@/ui'
import {
  LocalizationVsProductWidget, BranchedCoverWidget, ClosedEmbeddingWidget,
  NodalNormalizationWidget, FiniteOverFieldWidget, FiniteVsFiniteTypeWidget, FrobeniusWidget,
} from './widgets'

export default function S73() {
  return (
    <Section num="7.3" title="A gazillion finiteness conditions on morphisms">
      <p>
        By the end of this section, you will have seen the following types of morphisms:
        quasicompact, quasiseparated, affine, finite, integral, closed, (locally) of finite type,
        quasifinite — and possibly, (locally) of finite presentation.
      </p>

      <p>
        <RunIn>7.3.1. Quasicompact and quasiseparated morphisms.</RunIn>
      </p>
      <p>
        A morphism <M>{String.raw`\pi\colon X \to Y`}</M> of schemes is{' '}
        <strong>quasicompact</strong> if for every open affine subset <M>{String.raw`U`}</M> of{' '}
        <M>{String.raw`Y`}</M>, <M>{String.raw`\pi^{-1}(U)`}</M> is quasicompact. (Equivalently, the
        preimage of any quasicompact open subset is quasicompact. This is the right definition in
        other parts of geometry.)
      </p>
      <p>
        We will like this notion because (i) finite sets have advantages over infinite sets (e.g., a
        finite set of integers has a maximum; also, things can be proved inductively), and (ii) most
        reasonable schemes will be quasicompact.
      </p>
      <p>
        Along with quasicompactness comes the weird notion of quasiseparatedness. A morphism{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> is <strong>quasiseparated</strong> if for every
        affine open subset <M>{String.raw`U`}</M> of <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(U)`}</M> is a quasiseparated scheme (§5.1.1). This will be a useful
        hypothesis in theorems, usually in conjunction with quasicompactness. (For this reason,
        “quasicompact and quasiseparated” are often abbreviated as <strong>qcqs</strong>, as we do
        in the name of the Qcqs Lemma 7.3.5.) Various interesting kinds of morphisms (locally
        Noetherian source, affine, separated, see Exercises 7.3.B(b), 7.3.D, and 10.1.H resp.) are
        quasiseparated, and having the word “quasiseparated” will allow us to state theorems more
        succinctly.
      </p>

      <Exercise num="7.3.A" title="easy">
        <p>
          Show that the composition of two quasicompact morphisms is quasicompact. (It is also true
          — but not easy — that the composition of two quasiseparated morphisms is quasiseparated.
          This is not impossible to show directly, but will in any case follow easily once we
          understand it in a more sophisticated way, see Proposition 10.1.13(b).)
        </p>
      </Exercise>

      <Exercise num="7.3.B" title="easy">
        <p>(a) Show that any morphism from a Noetherian scheme is quasicompact.</p>
        <p>
          (b) Show that any morphism from a quasiseparated scheme is quasiseparated. Thus by
          Exercise 5.3.A, any morphism from a locally Noetherian scheme is quasiseparated. Thus
          readers working only with locally Noetherian schemes may take quasiseparatedness as a
          standing hypothesis.
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.2.</RunIn>
        <em>Caution.</em> The two parts of the Exercise 7.3.B may lead you to suspect that any
        morphism <M>{String.raw`\pi\colon X \to Y`}</M> with quasicompact source and target is
        necessarily quasicompact. This is false, and you may verify that the following is a
        counterexample. Let <M>{String.raw`Z`}</M> be the nonquasiseparated scheme constructed in
        Exercise 5.1.J, and let <M>{String.raw`X = \Spec k[x_1, x_2, \ldots]`}</M> as in
        Exercise 5.1.J. The obvious open embedding{' '}
        <M>{String.raw`\pi\colon X \to Z`}</M> (identifying <M>{String.raw`X`}</M> with one of the
        two pieces glued together to get <M>{String.raw`Z`}</M>) is not quasicompact. (But once you
        see the Cancellation Theorem 10.1.19, you will quickly see that any morphism from a
        quasicompact source to a <em>quasiseparated</em> target is necessarily quasicompact.)
      </p>

      <Exercise num="7.3.C">
        <p>(Obvious hint for both parts: the Affine Communication Lemma 5.3.2.)</p>
        <p>
          (a) (<em>quasicompactness is affine-local on the target</em>) Show that a morphism{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is quasicompact if there is a cover of{' '}
          <M>{String.raw`Y`}</M> by affine open sets <M>{String.raw`U_i`}</M> such that{' '}
          <M>{String.raw`\pi^{-1}(U_i)`}</M> is quasicompact.
        </p>
        <p>
          (b) (<em>quasiseparatedness is affine-local on the target</em>) Show that a morphism{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is quasiseparated if there is a cover of{' '}
          <M>{String.raw`Y`}</M> by affine open sets <M>{String.raw`U_i`}</M> such that{' '}
          <M>{String.raw`\pi^{-1}(U_i)`}</M> is quasiseparated.
        </p>
      </Exercise>

      <p>
        Following Grothendieck’s philosophy of thinking that the important notions are properties of
        morphisms, not of objects (§7.0.1), we can restate the definition of quasicompact (resp.
        quasiseparated) scheme as a scheme that is quasicompact (resp. quasiseparated) over the
        final object <M>{String.raw`\Spec \Z`}</M> in the category of schemes (Exercise 6.3.I).
      </p>

      <p>
        <RunIn>7.3.3. Affine morphisms.</RunIn>
      </p>
      <p>
        A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is <strong>affine</strong> if for every
        affine open set <M>{String.raw`U`}</M> of <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(U)`}</M> (interpreted as an open subscheme of{' '}
        <M>{String.raw`X`}</M>) is an affine scheme. Trivially, the composition of two affine
        morphisms is affine.
      </p>

      <Exercise num="7.3.D" title="fast">
        <p>
          Show that affine morphisms are quasicompact and quasiseparated. (Hint for the second:
          Exercise 5.1.G.)
        </p>
      </Exercise>

      <Proposition num="7.3.4" title="the property of “affineness” of a morphism is affine-local on the target">
        <p>
          A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is affine if there is a cover of{' '}
          <M>{String.raw`Y`}</M> by affine open sets <M>{String.raw`U`}</M> such that{' '}
          <M>{String.raw`\pi^{-1}(U)`}</M> is affine.
        </p>
      </Proposition>

      <p>
        This proof is the hardest part of this section. For part of the proof (which will start in
        §7.3.7), it will be handy to have a lemma.
      </p>

      <Lemma num="7.3.5" title="Qcqs Lemma">
        <p>
          If <M>{String.raw`X`}</M> is a quasicompact quasiseparated scheme and{' '}
          <M>{String.raw`s \in`}</M>{' '}
          <C id="global-sections"><M>{String.raw`\Gamma(X, \sO_X)`}</M></C>, then the natural map{' '}
          <M>{String.raw`\Gamma(X, \sO_X)_s \to \Gamma(X_s, \sO_X)`}</M> is an isomorphism.
        </p>
      </Lemma>

      <p>
        Here <M>{String.raw`X_s`}</M> means the locus on <M>{String.raw`X`}</M> where{' '}
        <M>{String.raw`s`}</M> doesn’t vanish. (By Exercise 4.3.G(a), <M>{String.raw`X_s`}</M> is
        open.) We avoid the notation <M>{String.raw`D(s)`}</M> to avoid any suggestion that{' '}
        <M>{String.raw`X`}</M> is affine. (If <M>{String.raw`X`}</M> is affine, then{' '}
        <M>{String.raw`X_s`}</M> is <M>{String.raw`D(s)`}</M>, and we already know the theorem is
        true — do you see why?)
      </p>

      <Exercise num="7.3.E" title="reality check">
        <p>
          What is the natural map{' '}
          <M>{String.raw`\Gamma(X, \sO_X)_s \to \Gamma(X_s, \sO_X)`}</M> of the Qcqs Lemma 7.3.5?
          (Hint: the <C id="universal-property">universal property</C> of localization,
          Exercise 1.3.D.)
        </p>
      </Exercise>

      <p>
        To repeat the earlier reassuring comment on the “quasicompact quasiseparated” hypothesis:
        this just means that <M>{String.raw`X`}</M> can be covered by a finite number of affine open
        subsets, any two of which have intersection also covered by a finite number of affine open
        subsets (Exercise 5.1.H). The hypothesis applies in lots of interesting situations, such as
        if <M>{String.raw`X`}</M> is affine (Exercise 5.1.G) or Noetherian (Exercise 5.3.A). And
        conversely, whenever you see quasicompact quasiseparated hypotheses (e.g.,
        Exercises 13.3.E, 13.3.H), they are most likely there because of this lemma. To remind
        ourselves of this fact, we call it the Qcqs Lemma.
      </p>

      <p>
        <RunIn>7.3.6.</RunIn>
        <em>Proof of the Qcqs Lemma 7.3.5.</em> Cover <M>{String.raw`X`}</M> with finitely many
        affine open sets <M>{String.raw`U_i = \Spec A_i`}</M>. Let{' '}
        <M>{String.raw`U_{ij} = U_i \cap U_j`}</M>. Then
      </p>
      <MD>{String.raw`0 \to \Gamma(X, \sO_X) \to \prod_i A_i \to \prod_{\{i,j\}} \Gamma(U_{ij}, \sO_X)`}</MD>
      <p>
        is <C id="exact-sequence">exact</C>. (See the discussion after (4.1.3.1) for the signs
        arising in the last map.) By the quasiseparated hypotheses, we can cover each{' '}
        <M>{String.raw`U_{ij}`}</M> with a finite number of affine open sets{' '}
        <M>{String.raw`U_{ijk} = \Spec A_{ijk}`}</M>, so we have that
      </p>
      <MD>{String.raw`0 \to \Gamma(X, \sO_X) \to \prod_i A_i \to \prod_{\{i,j\},k} A_{ijk}`}</MD>
      <p>
        is exact. Localizing at <M>{String.raw`s`}</M> (an{' '}
        <C id="exact-functor">exact functor</C>, Exercise 1.6.F(a)) gives
      </p>
      <MD>{String.raw`0 \to \Gamma(X, \sO_X)_s \to \left( \prod_i A_i \right)_s \to \left( \prod_{\{i,j\},k} A_{ijk} \right)_s`}</MD>
      <p>
        As localization commutes with <em>finite</em> products (Exercise 1.3.F(a)),
      </p>
      <EqTag tag="7.3.6.1">{String.raw`0 \to \Gamma(X, \sO_X)_s \to \prod_i (A_i)_{s_i} \to \prod_{\{i,j\},k} (A_{ijk})_{s_{ijk}}`}</EqTag>
      <p>
        is exact, where the global function <M>{String.raw`s`}</M> induces functions{' '}
        <M>{String.raw`s_i \in A_i`}</M> and <M>{String.raw`s_{ijk} \in A_{ijk}`}</M>.
      </p>
      <p>
        But similarly, the scheme <M>{String.raw`X_s`}</M> can be covered by affine opens{' '}
        <M>{String.raw`\Spec (A_i)_{s_i}`}</M>, and{' '}
        <M>{String.raw`\Spec (A_i)_{s_i} \cap \Spec (A_j)_{s_j}`}</M> are covered by a finite number
        of affine opens <M>{String.raw`\Spec (A_{ijk})_{s_{ijk}}`}</M>, so we have
      </p>
      <EqTag tag="7.3.6.2">{String.raw`0 \to \Gamma(X_s, \sO_X) \to \prod_i (A_i)_{s_i} \to \prod_{\{i,j\},k} (A_{ijk})_{s_{ijk}}.`}</EqTag>
      <p>
        Notice that the maps{' '}
        <M>{String.raw`\prod_i (A_i)_{s_i} \to \prod_{\{i,j\},k} (A_{ijk})_{s_{ijk}}`}</M> in
        (7.3.6.1) and (7.3.6.2) are the same, and we have described the kernel of the map in two
        ways, so <M>{String.raw`\Gamma(X, \sO_X)_s \to \Gamma(X_s, \sO_X)`}</M> is indeed an
        isomorphism. (Notice how the quasicompact and quasiseparated hypotheses were used in an easy
        way: to obtain finite products, which would commute with localization.)
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Finite products are the whole trick">
        <p>
          Both hypotheses in the Qcqs Lemma exist for one reason: to make every product in the proof
          finite, so that localization passes through it. Watch what breaks when it does not.
        </p>
        <LocalizationVsProductWidget />
      </Expand>

      <p>
        <RunIn>7.3.7.</RunIn>
        <em>Proof of Proposition 7.3.4.</em> As usual, we use the Affine Communication
        Lemma 5.3.2. (We apply it to the condition “<M>{String.raw`\pi`}</M> is affine over”.) We
        check our two criteria. First, suppose <M>{String.raw`\pi\colon X \to Y`}</M> is affine over{' '}
        <M>{String.raw`\Spec B`}</M>, i.e., <M>{String.raw`\pi^{-1}(\Spec B) = \Spec A`}</M>. Then
        for any <M>{String.raw`s \in B`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(\Spec B_s) = \Spec A_{\pi^\sharp s}`}</M>.
      </p>
      <p>
        Second, suppose we are given <M>{String.raw`\pi\colon X \to \Spec B`}</M> and{' '}
        <M>{String.raw`(s_1, \ldots, s_n) = B`}</M> with{' '}
        <M>{String.raw`X_{\pi^\sharp s_i}`}</M> affine (<M>{String.raw`\Spec A_i`}</M>, say). (As in
        the statement of the Qcqs Lemma 7.3.5, <M>{String.raw`X_{\pi^\sharp s_i}`}</M> is the subset
        of <M>{String.raw`X`}</M> where <M>{String.raw`\pi^\sharp s_i`}</M> doesn’t vanish.) We wish
        to show that <M>{String.raw`X`}</M> is affine too. Let{' '}
        <M>{String.raw`A = \Gamma(X, \sO_X)`}</M>. Then <M>{String.raw`X \to \Spec B`}</M> factors
        through the tautological map <M>{String.raw`\alpha\colon X \to \Spec A`}</M> (arising from
        the (iso)morphism <M>{String.raw`A \to \Gamma(X, \sO_X)`}</M>, Exercise 6.3.F).
      </p>
      <Diagram
        nodes={[
          { id: 'X', at: [0, 0], label: '∪ᵢXπ♯sᵢ = X' },
          { id: 'A', at: [2, 0], label: 'Spec A' },
          { id: 'B', at: [1, 1], label: '∪ᵢD(sᵢ) = Spec B' },
        ]}
        arrows={[
          { from: 'X', to: 'A', label: 'α' },
          { from: 'X', to: 'B', label: 'π' },
          { from: 'A', to: 'B', label: 'β' },
        ]}
        cell={[150, 80]}
      />
      <p>
        Then{' '}
        <M>{String.raw`\beta^{-1}(D(s_i)) = D(\beta^\sharp s_i) \cong \Spec A_{\beta^\sharp s_i}`}</M>{' '}
        (the preimage of a <C id="distinguished-open-set">distinguished open set</C> is a distinguished
        open set), and <M>{String.raw`\pi^{-1}(D(s_i)) = \Spec A_i`}</M>. Now{' '}
        <M>{String.raw`X`}</M> is quasicompact and quasiseparated by the affine-locality of these
        notions (Exercise 7.3.C), so the hypotheses of the Qcqs Lemma 7.3.5 are satisfied. Hence we
        have an induced isomorphism of{' '}
        <M>{String.raw`A_{\beta^\sharp s_i} = \Gamma(X, \sO_X)_{\beta^\sharp s_i} \cong \Gamma(X_{\beta^\sharp s_i}, \sO_X) = A_i`}</M>.
        Thus <M>{String.raw`\alpha`}</M> induces an isomorphism{' '}
        <M>{String.raw`\Spec A_i \to \Spec A_{\beta^\sharp s_i}`}</M> (an isomorphism of rings
        induces an isomorphism of affine schemes, Exercise 4.3.A). Thus <M>{String.raw`\alpha`}</M>{' '}
        is an isomorphism over each <M>{String.raw`\Spec A_{\beta^\sharp s_i}`}</M>, which cover{' '}
        <M>{String.raw`\Spec A`}</M>, and thus <M>{String.raw`\alpha`}</M> is an isomorphism. Hence{' '}
        <M>{String.raw`X \cong \Spec A`}</M>, so is affine as desired.
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>
        The affine-locality of affine morphisms (Proposition 7.3.4) has some nonobvious
        consequences, as shown in the next exercise.
      </p>

      <Exercise num="7.3.F" title="useful">
        <p>
          Suppose <M>{String.raw`Z`}</M> is a closed subset of an affine scheme{' '}
          <M>{String.raw`\Spec A`}</M> locally cut out by one equation. (In other words,{' '}
          <M>{String.raw`\Spec A`}</M> can be covered by smaller open sets, and on each such set{' '}
          <M>{String.raw`Z`}</M> is cut out by one equation.) Show that the complement{' '}
          <M>{String.raw`Y`}</M> of <M>{String.raw`Z`}</M> is affine. (This is clear if{' '}
          <M>{String.raw`Z`}</M> is globally cut out by one equation <M>{String.raw`f`}</M>, even
          set-theoretically; then <M>{String.raw`Y = \Spec A_f`}</M>. However,{' '}
          <M>{String.raw`Z`}</M> is not always of this form, see §19.11.10.)
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.8. Finite and integral morphisms.</RunIn>
      </p>
      <p>
        Before defining finite and integral morphisms, we give an example to keep in mind. If{' '}
        <M>{String.raw`L/K`}</M> is a field extension, then{' '}
        <M>{String.raw`\Spec L \to \Spec K`}</M> (i) is always affine; (ii) is integral if{' '}
        <M>{String.raw`L/K`}</M> is algebraic; and (iii) is finite if <M>{String.raw`L/K`}</M> is
        finite.
      </p>
      <p>
        A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is{' '}
        <strong><C id="finite-morphism">finite</C></strong> if for every affine open set{' '}
        <M>{String.raw`\Spec B`}</M> of <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M> is the spectrum of a <M>{String.raw`B`}</M>-algebra
        that is a finitely generated <em><M>{String.raw`B`}</M>-module</em>. By definition, finite
        morphisms are affine. Warning about terminology (finite vs. finitely generated): Recall that
        if we have a ring morphism <M>{String.raw`B \to A`}</M> such that <M>{String.raw`A`}</M> is
        a finitely generated <M>{String.raw`B`}</M>-<em>module</em> then we say that{' '}
        <M>{String.raw`A`}</M> is a <strong>finite</strong> <M>{String.raw`B`}</M>-algebra. This is
        stronger than being a finitely generated <M>{String.raw`B`}</M>-<em>algebra</em>.
      </p>

      <Exercise num="7.3.G" title="the property of finiteness is affine-local on the target">
        <p>
          Show that a morphism <M>{String.raw`\pi\colon X \to Y`}</M> is finite if there is a cover
          of <M>{String.raw`Y`}</M> by affine open sets <M>{String.raw`\Spec A`}</M> such that{' '}
          <M>{String.raw`\pi^{-1}(\Spec A)`}</M> is the spectrum of a finite{' '}
          <M>{String.raw`A`}</M>-algebra.
        </p>
      </Exercise>

      <p>
        The following four examples will give you some feeling for finite morphisms. In each
        example, you will notice two things. In each case, the maps are always finite-to-one (as
        maps of sets). We will verify this in general in Exercise 7.3.K. You will also notice that
        the morphisms are <strong>closed</strong> as maps of topological spaces, i.e., the images of
        closed sets are closed. We will show that finite morphisms are always closed in
        Exercise 7.3.M (and give a second proof in §8.2.5). Intuitively, you should think of finite
        as being closed plus finite fibers, although this isn’t quite true. We will make this
        precise in Theorem 29.6.2.
      </p>

      <p>
        <em>Example 1: Branched covers.</em> Consider the morphism{' '}
        <M>{String.raw`\Spec k[t] \to \Spec k[u]`}</M> given by{' '}
        <M>{String.raw`u \mapsto p(t)`}</M>, where <M>{String.raw`p(t) \in k[t]`}</M> is a degree{' '}
        <M>{String.raw`n`}</M> polynomial (see Figure 7.2). This is finite:{' '}
        <M>{String.raw`k[t]`}</M> is generated as a <M>{String.raw`k[u]`}</M>-module by{' '}
        <M>{String.raw`1, t, t^2, \ldots, t^{n-1}`}</M>.
      </p>

      <Fig id="7.2" />
      <Expand kind="widget" title="Move the point downstairs and watch the sheets collide">
        <p>
          The sheets of the cover are the roots of <M>{String.raw`p(t) - u`}</M>. Over a general{' '}
          <M>{String.raw`u`}</M> there are <M>{String.raw`n`}</M> of them; over a branch point two
          come together, which is exactly the pinch drawn in Figure 7.2.
        </p>
        <BranchedCoverWidget />
      </Expand>

      <p>
        <em>Example 2: Closed embeddings (to be defined soon, in §8.1.1).</em> If{' '}
        <M>{String.raw`I`}</M> is an ideal of a ring <M>{String.raw`A`}</M>, consider the morphism{' '}
        <M>{String.raw`\Spec A/I \to \Spec A`}</M> given by the obvious map{' '}
        <M>{String.raw`A \to A/I`}</M> (see Figure 7.3 for an example, with{' '}
        <M>{String.raw`A = k[t]`}</M>, <M>{String.raw`I = (t)`}</M>). This is a finite morphism
        (<M>{String.raw`A/I`}</M> is generated as a <M>{String.raw`A`}</M>-module by the element{' '}
        <M>{String.raw`1 \in A/I`}</M>).
      </p>

      <Fig id="7.3" />
      <Expand kind="widget" title="Fatten the point">
        <p>
          One generator is all a finite morphism needs. Thickening the point — replacing{' '}
          <M>{String.raw`(t)`}</M> by <M>{String.raw`(t^m)`}</M> — changes the length of the algebra
          but not the number of module generators.
        </p>
        <ClosedEmbeddingWidget />
      </Expand>

      <p>
        <em>Example 3: Normalization (to be defined in §9.7).</em> Consider the morphism{' '}
        <M>{String.raw`\Spec k[t] \to \Spec k[x,y]/(y^2 - x^2 - x^3)`}</M> corresponding to{' '}
        <M>{String.raw`k[x,y]/(y^2 - x^2 - x^3) \to k[t]`}</M> given by{' '}
        <M>{String.raw`x \mapsto t^2 - 1`}</M>, <M>{String.raw`y \mapsto t^3 - t`}</M> (check that
        this is a well-defined ring map!), see Figure 7.4. This is a finite morphism, as{' '}
        <M>{String.raw`k[t]`}</M> is generated as a{' '}
        <M>{String.raw`(k[x,y]/(y^2 - x^2 - x^3))`}</M>-module by <M>{String.raw`1`}</M> and{' '}
        <M>{String.raw`t`}</M>. (The figure suggests that this is an isomorphism away from the
        “node” of the target. You can verify this, by checking that it induces an isomorphism
        between <M>{String.raw`D(t^2 - 1)`}</M> in the source and <M>{String.raw`D(x)`}</M> in the
        target. We will meet this example again!)
      </p>

      <Fig id="7.4" />
      <Expand kind="widget" title="Drive the parameter along the nodal cubic">
        <p>
          Slide <M>{String.raw`t`}</M> and watch the point trace the curve. Everything is one-to-one
          except at <M>{String.raw`t = \pm 1`}</M>, where the line crosses itself at the node — the
          only place where the two module generators <M>{String.raw`1`}</M> and{' '}
          <M>{String.raw`t`}</M> are really needed.
        </p>
        <NodalNormalizationWidget />
      </Expand>

      <Exercise num="7.3.H" title="important — Example 4, finite morphisms to Spec k">
        <p>
          Show that if <M>{String.raw`X \to \Spec k`}</M> is a finite morphism, then{' '}
          <M>{String.raw`X`}</M> is a finite union of points with the{' '}
          <C id="discrete-topology">discrete topology</C>, each point with{' '}
          <C id="residue-field">residue field</C> a finite extension of <M>{String.raw`k`}</M>, see
          Figure 7.5. (An example is{' '}
          <M>{String.raw`\Spec(\F_8 \times \F_4[x,y]/(x^2, y^4) \times \F_4[t]/(t^9) \times \F_2) \to \Spec \F_2`}</M>.)
          Do <em>not</em> just quote some fancy theorem! Possible approach: By Exercise 3.2.G, any
          integral domain which is a finite <M>{String.raw`k`}</M>-algebra must be a field. If{' '}
          <M>{String.raw`X = \Spec A`}</M>, show that every prime <M>{String.raw`\fp`}</M> of{' '}
          <M>{String.raw`A`}</M> is maximal. Show that the{' '}
          <C id="irreducible-component">irreducible components</C> of{' '}
          <M>{String.raw`\Spec A`}</M> are <C id="closed-point">closed points</C>. Show{' '}
          <M>{String.raw`\Spec A`}</M> is discrete and hence finite. Show that the residue fields{' '}
          <M>{String.raw`K(A/\fp)`}</M> of <M>{String.raw`A`}</M> are finite extensions of{' '}
          <M>{String.raw`k`}</M>. (See Exercise 7.4.D for an extension to quasifinite morphisms.)
        </p>
      </Exercise>

      <Fig id="7.5" />
      <Expand kind="widget" title="Assemble a finite k-scheme out of its factors">
        <p>
          Toggle the factors of the example in the exercise on and off. The picture is a finite set
          of points; the size of a dot records how big its residue field is, and the halo records
          the nilpotent thickening that the topology cannot see.
        </p>
        <FiniteOverFieldWidget />
      </Expand>

      <Exercise num="7.3.I" title="easy — cf. Exercise 7.2.C">
        <p>Show that the composition of two finite morphisms is also finite.</p>
      </Exercise>

      <Exercise num="7.3.J" title="“finite morphisms to Spec A are projective”">
        <p>
          If <M>{String.raw`R`}</M> is an <M>{String.raw`A`}</M>-algebra, define a{' '}
          <C id="graded-ring">graded ring</C> <M>{String.raw`S_\bullet`}</M> by{' '}
          <M>{String.raw`S_0 = A`}</M>, and <M>{String.raw`S_n = R`}</M> for{' '}
          <M>{String.raw`n > 0`}</M>. (What is the multiplicative structure? Hint: you know how to
          multiply elements of <M>{String.raw`R`}</M> together, and how to multiply elements of{' '}
          <M>{String.raw`A`}</M> with elements of <M>{String.raw`R`}</M>.) Describe an isomorphism{' '}
          <C id="proj"><M>{String.raw`\Proj S_\bullet`}</M></C>{' '}
          <M>{String.raw`\cong \Spec R`}</M>. Show that if <M>{String.raw`R`}</M> is
          a <em>finite</em> <M>{String.raw`A`}</M>-algebra (finitely generated as an{' '}
          <M>{String.raw`A`}</M>-module) then <M>{String.raw`S_\bullet`}</M> is a finitely generated
          graded ring over <M>{String.raw`A`}</M>, and hence that <M>{String.raw`\Spec R`}</M> is a{' '}
          <C id="projective-scheme">projective <M>{String.raw`A`}</M>-scheme</C> (§4.5.9).
        </p>
      </Exercise>

      <Exercise num="7.3.K" title="important">
        <p>
          Show that finite morphisms have finite fibers. (This is a useful exercise, because you
          will have to figure out how to get at points in a fiber of a morphism: given{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M>, and <M>{String.raw`q \in Y`}</M>, what are the
          points of <M>{String.raw`\pi^{-1}(q)`}</M>? This will be easier to do once we discuss
          fibers in greater detail, see Remark 9.3.4, but it will be enlightening to do it now.)
          Hint: if <M>{String.raw`X = \Spec A`}</M> and <M>{String.raw`Y = \Spec B`}</M> are both
          affine, and <M>{String.raw`q = [\fq]`}</M>, then we can throw out everything in{' '}
          <M>{String.raw`B`}</M> outside <M>{String.raw`\overline{q}`}</M> by modding out by{' '}
          <M>{String.raw`\fq`}</M>; show that the preimage is{' '}
          <M>{String.raw`\Spec(A/\pi^\sharp \fq A)`}</M>. Then you have reduced to the case where{' '}
          <M>{String.raw`Y`}</M> is the <M>{String.raw`\Spec`}</M> of an integral domain{' '}
          <M>{String.raw`B`}</M>, and <M>{String.raw`[\fq] = [(0)]`}</M> is the{' '}
          <C id="generic-point">generic point</C>. We can throw out the rest of the points of{' '}
          <M>{String.raw`B`}</M> by localizing at <M>{String.raw`(0)`}</M>. Show that the preimage
          is <M>{String.raw`\Spec`}</M> of <M>{String.raw`A`}</M> localized at{' '}
          <M>{String.raw`\pi^\sharp(B \setminus \{0\})`}</M>. Show that the condition of finiteness
          is preserved by the constructions you have done, and thus reduce the problem to
          Exercise 7.3.H.
        </p>
      </Exercise>

      <p>
        There is more to finiteness than finite fibers, as is shown by the following two examples.
      </p>

      <p>
        <RunIn>7.3.9.</RunIn>
        <em>Example.</em> The open embedding{' '}
        <M>{String.raw`\A^2_k - \{(0,0)\} \to`}</M>{' '}
        <C id="affine-space"><M>{String.raw`\A^2_k`}</M></C> has finite fibers, but is not affine
        (as <M>{String.raw`\A^2_k - \{(0,0)\}`}</M> isn’t affine, §4.4.1) and hence not finite.
      </p>

      <Exercise num="7.3.L" title="easy">
        <p>
          Show that the open embedding <M>{String.raw`\A^1_\C - \{0\} \to \A^1_\C`}</M> has finite
          fibers and is affine, but is not finite.
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.10.</RunIn>
        <em>Definition.</em> A morphism <M>{String.raw`\pi\colon X \to Y`}</M> of schemes is{' '}
        <strong><C id="integral-morphism">integral</C></strong> if <M>{String.raw`\pi`}</M> is
        affine, and for every affine open subset <M>{String.raw`\Spec B \subset Y`}</M>, with{' '}
        <M>{String.raw`\pi^{-1}(\Spec B) = \Spec A`}</M>, the induced map{' '}
        <M>{String.raw`B \to A`}</M> is an integral ring morphism. This is an affine-local condition
        by Exercises 7.2.A and 7.2.B, and the Affine Communication Lemma 5.3.2. It is closed under
        composition by Exercise 7.2.C. Integral morphisms are mostly useful because finite morphisms
        are integral by Corollary 7.2.2. Note that the converse implication doesn’t hold (witness{' '}
        <M>{String.raw`\Spec \overline{\Q} \to \Spec \Q`}</M>, as discussed after the statement of
        Corollary 7.2.2).
      </p>

      <Exercise num="7.3.M">
        <p>
          Prove that integral morphisms are closed, i.e., that the image of closed subsets are
          closed. (Hence finite morphisms are closed. A second proof will be given in §8.2.5.) Hint:
          Reduce to the affine case. If <M>{String.raw`\pi^\sharp\colon B \to A`}</M> is a ring map,
          inducing the integral morphism <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M>, then
          suppose <M>{String.raw`I \subset A`}</M> cuts out a closed set of{' '}
          <M>{String.raw`\Spec A`}</M>, and <M>{String.raw`J = (\pi^\sharp)^{-1}(I)`}</M>, then note
          that <M>{String.raw`B/J \subset A/I`}</M>, and apply the Lying Over Theorem 7.2.5 here.
        </p>
      </Exercise>

      <Exercise num="7.3.N" title="unimportant">
        <p>
          Suppose <M>{String.raw`B \to A`}</M> is integral. Show that for any ring homomorphism{' '}
          <M>{String.raw`B \to C`}</M>, the induced map{' '}
          <M>{String.raw`C \to A \tensor_B C`}</M> is integral. (Hint: We wish to show that any{' '}
          <M>{String.raw`\sum_{i=1}^n a_i \tensor c_i \in A \tensor_B C`}</M> is integral over{' '}
          <M>{String.raw`C`}</M>. Use the fact that each of the finitely many{' '}
          <M>{String.raw`a_i`}</M> are integral over <M>{String.raw`B`}</M>, and then
          Exercise 7.2.D.) Once we know what “base change” is, this will imply that the property of
          integrality of a morphism is preserved by base change, Exercise 9.4.B(e).
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.11.</RunIn>
        <em>Fibers of integral morphisms.</em> Unlike finite morphisms (Exercise 7.3.K), integral
        morphisms don’t always have finite fibers. (Can you think of an example?) However, once we
        make sense of fibers as topological spaces (or even schemes) in §9.3.2, you can check
        (Exercise 11.1.D) that the fibers have the property that no point is in the closure of any
        other point.
      </p>

      <p>
        <RunIn>7.3.12. Morphisms (locally) of finite type.</RunIn>
      </p>
      <p>
        A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is{' '}
        <strong><C id="locally-of-finite-type">locally of finite type</C></strong> if for every
        affine open set <M>{String.raw`\Spec B`}</M> of <M>{String.raw`Y`}</M>, and every affine
        open subset <M>{String.raw`\Spec A`}</M> of <M>{String.raw`\pi^{-1}(\Spec B)`}</M>, the
        induced morphism <M>{String.raw`B \to A`}</M> expresses <M>{String.raw`A`}</M> as a{' '}
        <C id="finitely-generated-algebra">finitely generated <M>{String.raw`B`}</M>-algebra</C>. By
        the affine-locality of finite-typeness of <M>{String.raw`B`}</M>-schemes
        (Proposition 5.3.3(b)), this is equivalent to:{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M> can be covered by affine open subsets{' '}
        <M>{String.raw`\Spec A_i`}</M> so that each <M>{String.raw`A_i`}</M> is a finitely generated{' '}
        <M>{String.raw`B`}</M>-algebra.
      </p>
      <p>
        A morphism <M>{String.raw`\pi`}</M> is{' '}
        <strong><C id="finite-type">of finite type</C></strong> if it is locally of
        finite type and quasicompact. Translation: for every affine open set{' '}
        <M>{String.raw`\Spec B`}</M> of <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M> can be covered with <em>a finite number of</em> open
        sets <M>{String.raw`\Spec A_i`}</M> so that the induced morphism{' '}
        <M>{String.raw`B \to A_i`}</M> expresses <M>{String.raw`A_i`}</M> as a finitely generated{' '}
        <M>{String.raw`B`}</M>-algebra.
      </p>

      <Expand kind="widget" title="Finitely generated as a module, or as an algebra?">
        <p>
          The warning in §7.3.8 is the single most common place to slip. A finitely generated
          algebra can be an enormous module.
        </p>
        <FiniteVsFiniteTypeWidget />
      </Expand>

      <p>
        <RunIn>7.3.13.</RunIn>
        <em>Linguistic side remark.</em> It is a common practice to name properties as follows: P
        equals locally P plus quasicompact. Two exceptions are “ringed space” (§6.3) and “finite
        presentation” (§7.3.17).
      </p>

      <Exercise num="7.3.O" title="the notions “locally finite type” and “finite type” are affine-local on the target">
        <p>
          Show that a morphism <M>{String.raw`\pi\colon X \to Y`}</M> is locally of finite type if
          there is a cover of <M>{String.raw`Y`}</M> by affine open sets{' '}
          <M>{String.raw`\Spec B_i`}</M> such that <M>{String.raw`\pi^{-1}(\Spec B_i)`}</M> is
          locally finite type over <M>{String.raw`B_i`}</M>.
        </p>
      </Exercise>

      <p>
        Example: the “<C id="structure-morphism">structure morphism</C>”{' '}
        <M>{String.raw`\P^n_A \to \Spec A`}</M> is of finite type, as{' '}
        <C id="projective-space"><M>{String.raw`\P^n_A`}</M></C> is covered by{' '}
        <M>{String.raw`n + 1`}</M> open sets of the form{' '}
        <M>{String.raw`\Spec A[x_1, \ldots, x_n]`}</M>.
      </p>
      <p>
        Our earlier definition of schemes of “finite type over <M>{String.raw`k`}</M>” (or “finite
        type <M>{String.raw`k`}</M>-schemes”) from §5.3.6 is now a special case of this more general
        notion: the phrase “a scheme <M>{String.raw`X`}</M> is of finite type over{' '}
        <M>{String.raw`k`}</M>” means that we are given a morphism{' '}
        <M>{String.raw`X \to \Spec k`}</M> (the “structure morphism”) that is of finite type.
      </p>
      <p>Here are some properties enjoyed by morphisms of finite type.</p>

      <Exercise num="7.3.P" title="finite = integral + finite type">
        <p>(a) (easier) Show that finite morphisms are of finite type.</p>
        <p>(b) Show that a morphism is finite if and only if it is integral and of finite type.</p>
      </Exercise>

      <Exercise num="7.3.Q" title="not hard, but important">
        <p>
          (a) Show that every open embedding is locally of finite type, and hence that every
          quasicompact open embedding is of finite type. Show that every open embedding into a
          locally Noetherian scheme is of finite type.
        </p>
        <p>
          (b) Show that the composition of two morphisms locally of finite type is locally of finite
          type. (Hence as the composition of two quasicompact morphisms is quasicompact, Easy
          Exercise 7.3.A, the composition of two morphisms of finite type is of finite type.)
        </p>
        <p>
          (c) Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is locally of finite type, and{' '}
          <M>{String.raw`Y`}</M> is locally Noetherian. Show that <M>{String.raw`X`}</M> is also
          locally Noetherian. If <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of finite
          type, and <M>{String.raw`Y`}</M> is Noetherian, show that <M>{String.raw`X`}</M> is
          Noetherian.
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.14.</RunIn>
        <em>Definition.</em> A morphism <M>{String.raw`\pi`}</M> is{' '}
        <strong><C id="quasifinite-morphism">quasifinite</C></strong> if it is of finite type, and
        for all <M>{String.raw`q \in Y`}</M>, <M>{String.raw`\pi^{-1}(q)`}</M> is a finite set. The
        main point of this definition is the “finite fiber” part; the “finite type” hypothesis will
        ensure that this notion is “preserved by fibered product,” Exercise 9.4.C.
      </p>
      <p>
        Combining Exercise 7.3.K with Exercise 7.3.P(a), we see that finite morphisms are
        quasifinite. There are quasifinite morphisms which are not finite, such as{' '}
        <M>{String.raw`\A^2_k - \{(0,0)\} \to \A^2_k`}</M> (Example 7.3.9). However, we will soon
        see that quasifinite morphisms to <M>{String.raw`\Spec k`}</M> are finite
        (Exercise 7.4.D). A key example of a morphism with finite fibers that is not quasifinite is{' '}
        <M>{String.raw`\Spec \C(t) \to \Spec \C`}</M>. Another is{' '}
        <M>{String.raw`\Spec \overline{\Q} \to \Spec \Q`}</M>. (For interesting behavior caused by
        the fact that <M>{String.raw`\Spec \overline{\Q} \to \Spec \Q`}</M> is not of finite type,
        see Warning 9.1.4.)
      </p>

      <p>
        <RunIn>7.3.15.</RunIn>
        <em>How to picture quasifinite morphisms.</em> If <M>{String.raw`\pi\colon X \to Y`}</M> is
        a finite morphism of locally Noetherian schemes, then for any quasicompact open subset{' '}
        <M>{String.raw`U \subset X`}</M>, the induced morphism{' '}
        <M>{String.raw`\pi|_U\colon U \to Y`}</M> is quasifinite. In fact <em>every</em> reasonable
        quasifinite morphism arises in this way. (This simple-sounding statement is in fact a deep
        and important result — a form of Zariski’s Main Theorem, see Exercise 29.6.E.) Thus the
        right way to visualize quasifiniteness is as a finite map with some (closed locus of) points
        removed.
      </p>

      <p>
        <RunIn>7.3.16. Frobenius.</RunIn>
      </p>

      <Exercise num="7.3.R">
        <p>
          Suppose <M>{String.raw`p`}</M> is prime and <M>{String.raw`r \in \Z^+`}</M>. Let{' '}
          <M>{String.raw`q = p^r`}</M>, and <M>{String.raw`k = \F_q`}</M>. Define{' '}
          <M>{String.raw`\varphi\colon k[x_1, \ldots, x_n] \to k[x_1, \ldots, x_n]`}</M> by{' '}
          <M>{String.raw`\varphi(x_i) = x_i^p`}</M> for each <M>{String.raw`i`}</M>, and let{' '}
          <M>{String.raw`F\colon \A^n_k \to \A^n_k`}</M> be the map of schemes corresponding to{' '}
          <M>{String.raw`\varphi`}</M>.
        </p>
        <p>
          (a) Show that <M>{String.raw`F^r`}</M> is the identity on the level of sets, but is not
          the identity morphism.
        </p>
        <p>(b) Show that <M>{String.raw`F`}</M> is a bijection, but is not an isomorphism of schemes.</p>
        <p>
          (c) If <M>{String.raw`K = \overline{\F_p}`}</M>, show that the morphism{' '}
          <M>{String.raw`F\colon \A^n_K \to \A^n_K`}</M> of <M>{String.raw`K`}</M>-schemes
          corresponding to <M>{String.raw`x_i \mapsto x_i^p`}</M> is a bijection, but no power of{' '}
          <M>{String.raw`F`}</M> is the identity on the level of sets.
        </p>
      </Exercise>

      <Expand kind="widget" title="Frobenius orbits">
        <p>
          Bijective, identity on points, and yet not an isomorphism — Frobenius is the standard
          example of how far a morphism of schemes is from being determined by its map on points.
        </p>
        <FrobeniusWidget />
      </Expand>

      <Exercise num="7.3.S">
        <p>
          Suppose <M>{String.raw`X`}</M> is a scheme over <M>{String.raw`\F_p`}</M>. Explain how to
          define (without choice) an endomorphism <M>{String.raw`F\colon X \to X`}</M> such that for
          each affine open subset <M>{String.raw`\Spec A \subset X`}</M>, <M>{String.raw`F`}</M>{' '}
          corresponds to the map <M>{String.raw`A \to A`}</M> given by{' '}
          <M>{String.raw`f \mapsto f^p`}</M> for all <M>{String.raw`f \in A`}</M>. (The morphism{' '}
          <M>{String.raw`F`}</M> is called the{' '}
          <strong><C id="frobenius">absolute Frobenius morphism</C></strong>.)
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.17. ⋆Morphisms (locally) of finite presentation.</RunIn>
      </p>
      <p>
        There is a variant often useful to non-Noetherian people. A ring <M>{String.raw`A`}</M> is a{' '}
        <strong><C id="finite-presentation">finitely presented</C></strong>{' '}
        <M>{String.raw`B`}</M>-algebra (or <M>{String.raw`B \to A`}</M> is{' '}
        <strong>finitely presented</strong>) if
      </p>
      <MD>{String.raw`A \cong B[x_1, \ldots, x_n]/(r_1(x_1, \ldots, x_n), \ldots, r_j(x_1, \ldots, x_n))`}</MD>
      <p>
        (“<M>{String.raw`A`}</M> has a finite number of generators and a finite number of relations
        over <M>{String.raw`B`}</M>”). If <M>{String.raw`B`}</M> is Noetherian, then finitely
        presented is the same as finite type, as the “finite number of relations” comes for free, so
        most of you will not care. A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is{' '}
        <strong>locally of finite presentation</strong> (or{' '}
        <strong>locally finitely presented</strong>) if for each affine open set{' '}
        <M>{String.raw`\Spec B`}</M> of <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\pi^{-1}(\Spec B) = \cup_i \Spec A_i`}</M> with{' '}
        <M>{String.raw`B \to A_i`}</M> finitely presented. A morphism is{' '}
        <strong>of finite presentation</strong> (or <strong>finitely presented</strong>) if it is
        locally of finite presentation and quasicompact and quasiseparated. If{' '}
        <M>{String.raw`Y`}</M> is locally Noetherian, then locally of finite presentation is the
        same as locally of finite type, and finite presentation is the same as finite type. So if
        you are a Noetherian person, you don’t need to worry about this notion.
      </p>
      <p>
        This definition is a violation of the general principle that erasing “locally” is the same
        as adding “quasicompact and” (Remark 7.3.13). But it is well motivated: finite presentation
        means “finite in all possible ways” (the algebra corresponding to each affine open set has a
        finite number of generators, and a finite number of relations, and a finite number of such
        affine open sets cover, and their intersections are also covered by a finite number affine
        open sets) — it is all you would hope for in a scheme without it actually being Noetherian.
        Exercise 9.3.H makes this precise, and explains how this notion often arises in practice.
      </p>

      <Exercise num="7.3.T">
        <p>
          Show that the notion of “locally of finite presentation” is affine-local on the target.
        </p>
      </Exercise>

      <Exercise num="7.3.U" star={2} title="hard — but reassuring to know">
        <p>
          Show that if <M>{String.raw`\pi\colon X \to Y`}</M> is locally of finite presentation,
          then for <em>any</em> affine open subscheme <M>{String.raw`\Spec B`}</M> of{' '}
          <M>{String.raw`Y`}</M> and <em>any</em> affine open subscheme{' '}
          <M>{String.raw`\Spec A`}</M> of <M>{String.raw`X`}</M> with{' '}
          <M>{String.raw`\pi(\Spec A) \subset \Spec B`}</M>, <M>{String.raw`A`}</M> is a finitely
          presented <M>{String.raw`B`}</M>-algebra. In particular, the notion of “locally of finite
          presentation” is affine-local on the source.
        </p>
      </Exercise>

      <Exercise num="7.3.V">
        <p>Show that open embeddings are locally finitely presented.</p>
      </Exercise>

      <Exercise num="7.3.W">
        <p>
          Show that the composition of two locally finitely presented morphisms is locally finitely
          presented. (Then once we show that the composition of two quasiseparated morphisms is
          quasiseparated in Proposition 10.1.13(b), we will know that the composition of two
          finitely presented morphisms is finitely presented — recall that the composition of two
          quasicompact morphisms is quasicompact, by Easy Exercise 7.3.A.)
        </p>
      </Exercise>

      <p>
        <RunIn>7.3.18. ⋆⋆</RunIn>
        <em>Remark.</em> A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is locally of finite
        presentation if and only if for every projective system of{' '}
        <M>{String.raw`Y`}</M>-schemes <M>{String.raw`\{S_\lambda\}_{\lambda \in I}`}</M> with each{' '}
        <M>{String.raw`S_\lambda`}</M> an affine scheme, the natural map
      </p>
      <MD>{String.raw`\varinjlim_\lambda \Hom_Y(S_\lambda, X) \to \Hom_Y(\varprojlim_\lambda S_\lambda, X)`}</MD>
      <p>
        is a bijection (see <Cite k="Gr-EGA" at="IV₃.8.14.2" />). This characterization of locally
        finitely presented morphisms as “limit-preserving” can be useful.
      </p>
    </Section>
  )
}
