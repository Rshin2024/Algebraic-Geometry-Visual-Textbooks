import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Proof, RunIn, Ref, Cite,
} from '@/ui'
import { CechComplexWidget, CechSignWidget, RefinementWidget } from './widgets'

export default function S1802() {
  return (
    <Section num="18.2" title="Definitions and proofs of key properties">
      <p>
        This section could be read much later; the facts we will use are all stated in the previous section.
        However, the arguments are not complicated, so you want to read this right away. As you read this, you
        should go back and check off all the facts in the previous section, to assure yourself that you
        understand everything promised.
      </p>

      <p>
        <RunIn>18.2.1. Čech cohomology.</RunIn>
        <C id="cech-cohomology">Čech cohomology</C> in general settings is defined using a limit over finer and
        finer covers of a space. In our algebro-geometric setting, the situation is much cleaner, and we can use
        a single cover.
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> is quasicompact and separated, which is true for example if{' '}
        <M>{String.raw`X`}</M> is quasiprojective over <M>{String.raw`A`}</M>. In particular,{' '}
        <M>{String.raw`X`}</M> may be covered by a finite number of affine open sets, and the intersection of
        any two affine open sets is also an affine open set (by separatedness, Proposition 10.1.8). We will use
        quasicompactness and separatedness only in order to ensure these two nice properties.
      </p>

      <p>
        Suppose <M>{String.raw`\sF`}</M> is a quasicoherent sheaf, and{' '}
        <M>{String.raw`\mathscr{U} = \{U_i\}_{i=1}^n`}</M> is a finite collection of affine open sets covering{' '}
        <M>{String.raw`X`}</M>. For <M>{String.raw`I \subset \{1, \dots, n\}`}</M> define{' '}
        <M>{String.raw`U_I = \cap_{i \in I} U_i`}</M>, which is affine by the separated hypothesis. (Here is a
        strong analogy for those who have seen cohomology in other contexts: cover a{' '}
        <C id="topological-space">topological space</C> <M>{String.raw`X`}</M> with a finite number of open sets{' '}
        <M>{String.raw`U_i`}</M>, such that all intersections <M>{String.raw`\cap_{i \in I} U_i`}</M> are
        contractible.) Consider the <strong>Čech complex</strong>
      </p>

      <EqTag tag="18.2.1.1">{String.raw`0 \to \prod_{\substack{|I| = 1 \\ I \subset \{1,\dots,n\}}} \sF(U_I) \to \cdots \to \prod_{\substack{|I| = i \\ I \subset \{1,\dots,n\}}} \sF(U_I) \to \prod_{\substack{|I| = i+1 \\ I \subset \{1,\dots,n\}}} \sF(U_I) \to \cdots .`}</EqTag>

      <p>
        The maps are defined as follows. The map from <M>{String.raw`\sF(U_I) \to \sF(U_J)`}</M> is{' '}
        <M>{String.raw`0`}</M> unless <M>{String.raw`I \subset J`}</M>, i.e.,{' '}
        <M>{String.raw`J = I \cup \{j\}`}</M>. If <M>{String.raw`j`}</M> is the <M>{String.raw`k`}</M>th element
        of <M>{String.raw`J`}</M>, then the map is <M>{String.raw`(-1)^{k-1}`}</M> times the restriction map{' '}
        <M>{String.raw`\operatorname{res}_{U_I, U_J}`}</M>.
      </p>

      <Expand kind="widget" title="Count the terms; the complex runs out on its own">
        <p>
          The <M>{String.raw`i`}</M>th term is indexed by the <M>{String.raw`i`}</M>-element subsets of a set of
          size <M>{String.raw`n`}</M>, so there are <M>{String.raw`\binom{n}{i}`}</M> factors and there is
          simply nothing to write down once <M>{String.raw`i > n`}</M>. Everything property (vi) claims is
          visible in this one count.
        </p>
        <CechComplexWidget />
      </Expand>

      <Exercise num="18.2.A" title="easy — for those who haven’t seen anything like the Čech complex before">
        <p>
          Show that the Čech complex is indeed a <C id="complex">complex</C>, i.e., that the composition of two
          consecutive arrows is <M>{String.raw`0`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn the signs yourself">
        <p>
          The alternating signs are the entire content of the exercise: adding two indices in the two possible
          orders produces the same <M>{String.raw`J`}</M>, and the two positions differ by one, so the two
          contributions cancel. Pick a subset and read the signs off.
        </p>
        <CechSignWidget />
      </Expand>

      <p>
        Define <M>{String.raw`H^i_{\mathscr{U}}(X, \sF)`}</M> to be the <M>{String.raw`i`}</M>th cohomology
        group of the complex (18.2.1.1). (The indexing starts with <M>{String.raw`i = 0`}</M>.) Note that if{' '}
        <M>{String.raw`X`}</M> is an <M>{String.raw`A`}</M>-scheme, then{' '}
        <M>{String.raw`H^i_{\mathscr{U}}(X, \sF)`}</M> is an <M>{String.raw`A`}</M>-module. We have almost
        succeeded in defining the Čech cohomology group <M>{String.raw`H^i`}</M>, except our definition a priori
        depends on a choice of a cover <M>{String.raw`\mathscr{U}`}</M>. Note that{' '}
        <M>{String.raw`H^i_{\mathscr{U}}(X, \cdot)`}</M> is clearly a covariant functor{' '}
        <M>{String.raw`\operatorname{QCoh}_X \to \operatorname{Mod}_A`}</M>.
      </p>

      <Exercise num="18.2.B" title="easy">
        <p>
          Identify <M>{String.raw`H^0_{\mathscr{U}}(X, \sF)`}</M> with{' '}
          <M>{String.raw`\Gamma(X, \sF)`}</M>. (Hint: use the sheaf axioms for <M>{String.raw`\sF`}</M>.)
        </p>
      </Exercise>

      <Exercise num="18.2.C">
        <p>Suppose</p>
        <EqTag tag="18.2.1.2">{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</EqTag>
        <p>
          is a short exact sequence of sheaves of abelian groups on a topological space, and{' '}
          <M>{String.raw`\mathscr{U}`}</M> is a finite open cover such that on any intersection{' '}
          <M>{String.raw`U_I`}</M> of open subsets in <M>{String.raw`\mathscr{U}`}</M>, the map{' '}
          <M>{String.raw`\Gamma(U_I, \sG) \to \Gamma(U_I, \sH)`}</M> is surjective. Show that we get a
          &ldquo;long exact sequence of cohomology for <M>{String.raw`H^i_{\mathscr{U}}`}</M>&rdquo; (where we
          take the same definition of <M>{String.raw`H^i_{\mathscr{U}}`}</M>). In our situation, where{' '}
          <M>{String.raw`X`}</M> is a quasicompact separated <M>{String.raw`A`}</M>-scheme, and (18.2.1.2) is a
          short exact sequence of quasicoherent sheaves on <M>{String.raw`X`}</M>, show that we get a long exact
          sequence for the <M>{String.raw`A`}</M>-modules <M>{String.raw`H^i_{\mathscr{U}}`}</M>.
        </p>
      </Exercise>

      <p>
        In the proof of Theorems 18.2.4 and 18.8.1, we will make use of the fact that your construction of the
        connecting homomorphism will &ldquo;commute with{' '}
        <C id="localization">localization</C> of <M>{String.raw`A`}</M>&rdquo;. More precisely, we will need the
        following.
      </p>

      <Exercise num="18.2.D">
        <p>
          Suppose we are given a short exact sequence (18.2.1.2) of quasicoherent sheaves on a quasicompact
          separated <M>{String.raw`A`}</M>-scheme <M>{String.raw`\pi \colon X \to \Spec A`}</M>, a cover{' '}
          <M>{String.raw`\mathscr{U}`}</M> of <M>{String.raw`X`}</M> by affine open sets, and some{' '}
          <M>{String.raw`f \in A`}</M>. The restriction of the sets of <M>{String.raw`\mathscr{U}`}</M> to{' '}
          <M>{String.raw`X_f`}</M> yields an affine open cover <M>{String.raw`\mathscr{U}'`}</M> of{' '}
          <M>{String.raw`X_f = \pi^{-1}(D(f))`}</M>. Identify the long exact sequence associated to (18.2.1.2)
          using <M>{String.raw`H^i_{\mathscr{U}}`}</M>, localized at <M>{String.raw`f`}</M>, with the long exact
          sequence associated to the restriction of (18.2.1.2) to <M>{String.raw`X_f`}</M>, using the affine
          open cover <M>{String.raw`\mathscr{U}'`}</M>. (First check that the maps such as{' '}
          <M>{String.raw`H^i_{\mathscr{U}}(\sF) \to H^i_{\mathscr{U}}(\sG)`}</M> given by covariance
          &ldquo;commute with localization&rdquo;, and then check that the connecting homomorphisms do as well.)
        </p>
      </Exercise>

      <p>
        <RunIn>18.2.2. Theorem/Definition. —</RunIn>
        <em>
          Our standing assumption is that <M>{String.raw`X`}</M> is quasicompact and separated.{' '}
          <M>{String.raw`H^i_{\mathscr{U}}(X, \sF)`}</M> is independent of the choice of (finite) cover{' '}
          <M>{String.raw`\{U_i\}`}</M>. More precisely, for any two covers{' '}
          <M>{String.raw`\{U_i\} \subset \{V_i\}`}</M>, the maps{' '}
          <M>{String.raw`H^i_{\{V_i\}}(X, \sF) \to H^i_{\{U_i\}}(X, \sF)`}</M> induced by the natural map of
          Čech complexes (18.2.1.1) are isomorphisms. Define the <strong>Čech cohomology group</strong>{' '}
          <M>{String.raw`H^i(X, \sF)`}</M> to be this group.
        </em>
      </p>

      <p>
        If you are unsure of what the &ldquo;natural map of Čech complexes&rdquo; is, by (18.2.3.1) it should
        become clear.
      </p>

      <p>
        <RunIn>18.2.3.</RunIn>
        For experts: maps of complexes inducing isomorphisms on cohomology groups are called{' '}
        <strong><C id="quasiisomorphism">quasiisomorphisms</C></strong>. We are actually getting a finer
        invariant than cohomology out of this construction; we are getting an element of the{' '}
        <C id="derived-category">derived category</C> of <M>{String.raw`A`}</M>-modules.
      </p>

      <Proof>
        <p>
          We need only prove the result when <M>{String.raw`|\{V_i\}| = |\{U_i\}| + 1`}</M>. We will show that
          if <M>{String.raw`\{U_i\}_{1 \leq i \leq n}`}</M> is a cover of <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`U_0`}</M> is any other affine open set, then the map{' '}
          <M>{String.raw`H^i_{\{U_i\}_{0 \leq i \leq n}}(X, \sF) \to H^i_{\{U_i\}_{1 \leq i \leq n}}(X, \sF)`}</M>{' '}
          is an isomorphism. Consider the exact sequence of complexes
        </p>

        <EqTag tag="18.2.3.1">{String.raw`\begin{array}{ccccccccc}
&& 0 && 0 && 0 && \\
&& \downarrow && \downarrow && \downarrow && \\
\cdots & \longrightarrow & \displaystyle\prod_{\substack{|I| = i-1 \\ 0 \in I}} \sF(U_I) & \longrightarrow & \displaystyle\prod_{\substack{|I| = i \\ 0 \in I}} \sF(U_I) & \longrightarrow & \displaystyle\prod_{\substack{|I| = i+1 \\ 0 \in I}} \sF(U_I) & \longrightarrow & \cdots \\
&& \downarrow && \downarrow && \downarrow && \\
\cdots & \longrightarrow & \displaystyle\prod_{|I| = i-1} \sF(U_I) & \longrightarrow & \displaystyle\prod_{|I| = i} \sF(U_I) & \longrightarrow & \displaystyle\prod_{|I| = i+1} \sF(U_I) & \longrightarrow & \cdots \\
&& \downarrow && \downarrow && \downarrow && \\
\cdots & \longrightarrow & \displaystyle\prod_{\substack{|I| = i-1 \\ 0 \notin I}} \sF(U_I) & \longrightarrow & \displaystyle\prod_{\substack{|I| = i \\ 0 \notin I}} \sF(U_I) & \longrightarrow & \displaystyle\prod_{\substack{|I| = i+1 \\ 0 \notin I}} \sF(U_I) & \longrightarrow & \cdots \\
&& \downarrow && \downarrow && \downarrow && \\
&& 0 && 0 && 0 &&
\end{array}`}</EqTag>

        <p>
          Throughout, <M>{String.raw`I \subset \{0, \dots, n\}`}</M>. The bottom two rows are Čech complexes
          with respect to two covers, and the map between them induces the desired map on cohomology. We get a
          long exact sequence of cohomology from this short exact sequence of complexes (Exercise 1.6.C). Thus
          we wish to show that the top row is exact and thus has vanishing cohomology. (Note that{' '}
          <M>{String.raw`U_0 \cap U_j`}</M> is affine by our separatedness hypothesis, Proposition 10.1.8.) But
          the <M>{String.raw`i`}</M>th cohomology of the top row is precisely{' '}
          <M>{String.raw`H^{i-1}_{\{U_j \cap U_0\}_{j > 0}}(U_0, \sF)`}</M> except at step{' '}
          <M>{String.raw`0`}</M>, where we get <M>{String.raw`0`}</M> (because the complex starts off{' '}
          <M>{String.raw`0 \to \sF(U_0) \to \prod_{j=1}^n \sF(U_0 \cap U_j)`}</M>). So it suffices to show that
          higher Čech groups of affine schemes are <M>{String.raw`0`}</M>. Hence we are done by the following
          result.
        </p>
      </Proof>

      <Expand kind="widget" title="Pascal's rule is the engine of this proof">
        <p>
          The three rows of (18.2.3.1) sort the subsets of <M>{String.raw`\{0, \dots, n\}`}</M> by whether they
          contain <M>{String.raw`0`}</M>. That the row counts add up is Pascal&rsquo;s rule; that the top row is
          the Čech complex of <M>{String.raw`U_0`}</M> (shifted) is the reason Theorem 18.2.4 finishes the job.
        </p>
        <RefinementWidget />
      </Expand>

      <Theorem num="18.2.4">
        <p>
          <em>
            The higher Čech cohomology <M>{String.raw`H^i_{\mathscr{U}}(X, \sF)`}</M> of an affine{' '}
            <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M> vanishes (for any affine cover{' '}
            <M>{String.raw`\mathscr{U}`}</M>, <M>{String.raw`i > 0`}</M>, and quasicoherent{' '}
            <M>{String.raw`\sF`}</M>).
          </em>
        </p>
      </Theorem>

      <p>
        This is another &ldquo;partition of unity&rdquo; argument, in the spirit of the proof of Theorem 4.1.2.
      </p>

      <Proof>
        <p>
          (The following argument can be made shorter using{' '}
          <C id="spectral-sequence">spectral sequences</C>, but we avoid them for the sake of clarity.) We want
          to show that the &ldquo;extended&rdquo; complex
        </p>

        <EqTag tag="18.2.4.1">{String.raw`0 \to \sF(X) \to \prod_{|I|=1} \sF(U_I) \to \prod_{|I|=2} \sF(U_I) \to \cdots`}</EqTag>

        <p>
          (where the global sections <M>{String.raw`\sF(X)`}</M> have been appended to the start) has no
          cohomology, i.e., is exact. We do this with a trick.
        </p>

        <p>
          Suppose first that some <M>{String.raw`U_i`}</M>, say <M>{String.raw`U_0`}</M>, is{' '}
          <M>{String.raw`X`}</M>. Then the complex is the middle row of the following short exact sequence of
          complexes.
        </p>

        <EqTag tag="18.2.4.2">{String.raw`\begin{array}{ccccccccc}
0 & \longrightarrow & 0 & \longrightarrow & \displaystyle\prod_{|I|=1, 0 \in I} \sF(U_I) & \longrightarrow & \displaystyle\prod_{|I|=2, 0 \in I} \sF(U_I) & \longrightarrow & \cdots \\
&& \downarrow && \downarrow && \downarrow && \\
0 & \longrightarrow & \sF(X) & \longrightarrow & \displaystyle\prod_{|I|=1} \sF(U_I) & \longrightarrow & \displaystyle\prod_{|I|=2} \sF(U_I) & \longrightarrow & \cdots \\
&& \downarrow && \downarrow && \downarrow && \\
0 & \longrightarrow & \sF(X) & \longrightarrow & \displaystyle\prod_{|I|=1, 0 \notin I} \sF(U_I) & \longrightarrow & \displaystyle\prod_{|I|=2, 0 \notin I} \sF(U_I) & \longrightarrow & \cdots
\end{array}`}</EqTag>

        <p>
          The top row is the same as the bottom row, slid over by 1. The corresponding long exact sequence of
          cohomology shows that the central row has vanishing cohomology. (You should show that the
          &ldquo;connecting homomorphism&rdquo; on cohomology is indeed an isomorphism.) This might remind you
          of the <em>mapping cone</em> construction (Exercise 1.7.E).
        </p>

        <p>
          We next prove the general case by sleight of hand. Say <M>{String.raw`X = \Spec R`}</M>. We wish to
          show that the complex of <M>{String.raw`A`}</M>-modules (18.2.4.1) is exact. It is also a complex of{' '}
          <M>{String.raw`R`}</M>-modules, so we wish to show that the complex of <M>{String.raw`R`}</M>-modules
          (18.2.4.1) is exact. To show that it is exact, it suffices to show that for a cover of{' '}
          <M>{String.raw`\Spec R`}</M> by <C id="distinguished-open">distinguished open sets</C>{' '}
          <M>{String.raw`D(f_i)`}</M> (<M>{String.raw`1 \leq i \leq r`}</M>) (i.e.,{' '}
          <M>{String.raw`(f_1, \dots, f_r) = 1`}</M> in <M>{String.raw`R`}</M>) the complex is exact.
          (Translation: exactness of a sequence of sheaves may be checked locally.) We choose a cover so that
          each <M>{String.raw`D(f_i)`}</M> is contained in some{' '}
          <M>{String.raw`U_j = \Spec A_j`}</M>. Consider the complex localized at{' '}
          <M>{String.raw`f_i`}</M>. As
        </p>

        <MD>{String.raw`\Gamma(\Spec A, \sF)_{f_i} = \Gamma(\Spec (A_j)_{f_i}, \sF)`}</MD>

        <p>
          (by quasicoherence of <M>{String.raw`\sF`}</M>, Exercise 13.3.D), as{' '}
          <M>{String.raw`U_j \cap D(f_i) = D(f_i)`}</M>, we are in the situation where one of the{' '}
          <M>{String.raw`U_i`}</M>&rsquo;s is <M>{String.raw`X`}</M>, so we are done.
        </p>
      </Proof>

      <p>
        We have now proved properties <strong>(i)</strong>–<strong>(iii)</strong> of the previous section. The
        &ldquo;affine cover cohomology vanishing&rdquo; property <strong>(vi)</strong> is also straightforward:
        if <M>{String.raw`X`}</M> is covered by <M>{String.raw`n`}</M> affine open sets, use these as the cover{' '}
        <M>{String.raw`\mathscr{U}`}</M>, and notice that the Čech complex ends by the{' '}
        <M>{String.raw`n`}</M>th step.
      </p>

      <Exercise num="18.2.E" title="property (v)">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is an affine morphism, and <M>{String.raw`Y`}</M> is a
          quasicompact and separated <M>{String.raw`A`}</M>-scheme (and hence <M>{String.raw`X`}</M> is too, as
          affine morphisms are both quasicompact and separated). If <M>{String.raw`\sF`}</M> is a quasicoherent
          sheaf on <M>{String.raw`X`}</M>, describe a natural isomorphism{' '}
          <M>{String.raw`H^i(Y, \pi_* \sF) \cong H^i(X, \sF)`}</M>. (Hint: if{' '}
          <M>{String.raw`\mathscr{U}`}</M> is an affine cover of <M>{String.raw`Y`}</M>,{' '}
          &ldquo;<M>{String.raw`\pi^{-1}(\mathscr{U})`}</M>&rdquo; is an affine cover of{' '}
          <M>{String.raw`X`}</M>. Use these covers to compute the cohomology of <M>{String.raw`\sF`}</M>.)
        </p>
      </Exercise>

      <Exercise num="18.2.F" title="property (iv)">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is any quasicompact separated morphism,{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`Y`}</M> is a quasicompact separated <M>{String.raw`A`}</M>-scheme. The hypotheses on{' '}
          <M>{String.raw`\pi`}</M> ensure that <M>{String.raw`\pi_* \sF`}</M> is a quasicoherent sheaf on{' '}
          <M>{String.raw`Y`}</M>. Describe a natural morphism{' '}
          <M>{String.raw`H^i(Y, \pi_* \sF) \to H^i(X, \sF)`}</M> extending{' '}
          <M>{String.raw`\Gamma(Y, \pi_* \sF) \to \Gamma(X, \sF)`}</M>. (Aside: this morphism is an isomorphism
          for <M>{String.raw`i = 0`}</M>, but need not be an isomorphism for higher <M>{String.raw`i`}</M>:
          consider <M>{String.raw`i = 1`}</M>, <M>{String.raw`X = \P^1_k`}</M>,{' '}
          <M>{String.raw`\sF = \sO(-2)`}</M>, and let <M>{String.raw`Y`}</M> be a point{' '}
          <M>{String.raw`\Spec k`}</M>.)
        </p>
      </Exercise>

      <Exercise num="18.2.G">
        <p>
          Prove Property <strong>(vii)</strong> of the previous section. (This can be done by hand. Hint: in the
          category of modules over a ring, taking the colimit over a filtered sets is an exact functor, §1.6.12.)
        </p>
      </Exercise>

      <p>
        We have now proved all of the properties of the previous section, except for <strong>(viii)</strong>,
        which we will get to in <Ref to="/ch18#s18.3">§18.3</Ref>.
      </p>

      <p>
        <RunIn>18.2.5. Useful facts about cohomology for <M>{String.raw`k`}</M>-schemes.</RunIn>
      </p>

      <Exercise num="18.2.H" title="cohomology and change of base field">
        <p>
          Suppose <M>{String.raw`X`}</M> is a quasicompact separated <M>{String.raw`k`}</M>-scheme, and{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>. Give an isomorphism
        </p>
        <MD>{String.raw`H^i(X, \sF) \otimes_k K \cong H^i(X \times_{\Spec k} \Spec K, \sF \otimes_k K)`}</MD>
        <p>
          for all <M>{String.raw`i`}</M>, where <M>{String.raw`K/k`}</M> is any field extension. Here{' '}
          <M>{String.raw`\sF \otimes_k K`}</M> means the pullback of <M>{String.raw`\sF`}</M> to{' '}
          <M>{String.raw`X \times_{\Spec k} \Spec K`}</M>. Hence{' '}
          <M>{String.raw`h^i(X, \sF) = h^i(X \times_{\Spec k} \Spec K, \sF \otimes_k K)`}</M>. If{' '}
          <M>{String.raw`i = 0`}</M> (taking <M>{String.raw`H^0 = \Gamma`}</M>), show the result without the
          quasicompact and separated hypotheses. (This is useful for relating facts about{' '}
          <M>{String.raw`k`}</M>-schemes to facts about schemes over algebraically closed fields. Your proof
          might use vector spaces — i.e., linear algebra — in a fundamental way. If it doesn&rsquo;t, you may
          prove something more general, if <M>{String.raw`k \to K`}</M> is replaced by a{' '}
          <C id="flatness">flat</C> ring map <M>{String.raw`B \to A`}</M>. Recall that{' '}
          <M>{String.raw`B \to A`}</M> is flat if <M>{String.raw`\otimes_B A`}</M> is an exact functor{' '}
          <M>{String.raw`\operatorname{Mod}_B \to \operatorname{Mod}_A`}</M>. A hint for this harder exercise:
          the FHHF Theorem, Exercise 1.6.H. See Exercise 18.8.B(b) for the next generalization of this.)
        </p>
      </Exercise>

      <Exercise num="18.2.I" title="base-point-freeness is independent of extension of base field">
        <p>
          Suppose <M>{String.raw`X`}</M> is a scheme over a field <M>{String.raw`k`}</M>,{' '}
          <M>{String.raw`\sL`}</M> is an <C id="invertible-sheaf">invertible sheaf</C> on{' '}
          <M>{String.raw`X`}</M>, and <M>{String.raw`K/k`}</M> is a field extension. Show that{' '}
          <M>{String.raw`\sL`}</M> is <C id="base-point-free">base-point-free</C> if and only if its pullback to{' '}
          <M>{String.raw`X \times_{\Spec k} \Spec K`}</M> is base-point-free. (Hint: Exercise 18.2.H with{' '}
          <M>{String.raw`i = 0`}</M> implies that a basis of sections of <M>{String.raw`\sL`}</M> over{' '}
          <M>{String.raw`k`}</M> becomes, after tensoring with <M>{String.raw`K`}</M>, a basis of sections of{' '}
          <M>{String.raw`\sL \otimes_k K`}</M>.)
        </p>
      </Exercise>

      <Theorem num="18.2.6" title="dimensional cohomology vanishing for quasicoherent sheaves on projective k-schemes">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-scheme, and{' '}
            <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>. Then{' '}
            <M>{String.raw`H^i(X, \sF) = 0`}</M> for <M>{String.raw`i > \dim X`}</M>.
          </em>
        </p>
      </Theorem>

      <p>In other words, cohomology vanishes above the dimension of <M>{String.raw`X`}</M>.</p>

      <Proof>
        <p>
          Suppose <M>{String.raw`X \into \P^N`}</M>, and let <M>{String.raw`n = \dim X`}</M>. We show that{' '}
          <M>{String.raw`X`}</M> may be covered by <M>{String.raw`n+1`}</M> affine open sets. Exercise 11.3.C
          shows that there are <M>{String.raw`n+1`}</M>{' '}
          <C id="effective-cartier-divisor">effective Cartier divisors</C> on <M>{String.raw`\P^N`}</M> such
          that their complements <M>{String.raw`U_0, \dots, U_n`}</M> cover <M>{String.raw`X`}</M>. Then{' '}
          <M>{String.raw`U_i`}</M> is affine, so <M>{String.raw`U_i \cap X`}</M> is affine, and thus we have
          covered <M>{String.raw`X`}</M> with <M>{String.raw`n+1`}</M> affine open sets.
        </p>
      </Proof>

      <p>
        (It turns out that <M>{String.raw`n+1`}</M> affine open sets are always necessary. One way of proving
        this is by showing that the complement of a dense affine open subset is always pure{' '}
        <C id="codimension">codimension</C> 1, see for example <Cite k="RV" at="Lem. 2.3" />.)
      </p>

      <p>
        <RunIn>18.2.7. ⋆Dimensional cohomology vanishing more generally.</RunIn>
        Using the theory of blowing up, Theorem 18.2.6 can be extended to quasiprojective{' '}
        <M>{String.raw`k`}</M>-schemes, see §22.4.15. Dimensional cohomology vanishing is even true in much
        greater generality. To state it, we need to define cohomology with the more general machinery of derived
        functors (Chapter 23). If <M>{String.raw`X`}</M> is a{' '}
        <C id="noetherian-topological-space">Noetherian topological space</C> (§3.6.14) and{' '}
        <M>{String.raw`\sF`}</M> is any sheaf of abelian groups on <M>{String.raw`X`}</M>, we have{' '}
        <M>{String.raw`H^i(X, \sF) = 0`}</M> for all <M>{String.raw`i > \dim X`}</M>. (Grothendieck sketches his
        elegant proof in <Cite k="GrS" at="p. 29-30" />; see <Cite k="Ha1" at="Theorem III.2.7" /> for a more
        detailed explanation.) In particular, if <M>{String.raw`X`}</M> is a{' '}
        <M>{String.raw`k`}</M>-<C id="variety">variety</C> of dimension <M>{String.raw`n`}</M>, we always have
        dimensional cohomology vanishing, even for crazy varieties that can&rsquo;t be covered with{' '}
        <M>{String.raw`n+1`}</M> affine open subsets (see §22.4.15).
      </p>

      <p>
        <RunIn>18.2.8. The Künneth formula.</RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are quasicompact separated{' '}
        <M>{String.raw`k`}</M>-schemes, and <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> are
        quasicoherent sheaves on <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> respectively. Let{' '}
        <M>{String.raw`\pi_x \colon X \times_k Y \to X`}</M> and{' '}
        <M>{String.raw`\pi_Y \colon X \times_k Y \to Y`}</M> be the two projections. Recall the definition{' '}
        <M>{String.raw`\sF \boxtimes \sG := \pi_X^* \sF \otimes \pi_Y^* \sG`}</M> (§16.4.8). Then we have an
        isomorphism
      </p>

      <MD>{String.raw`H^m(X \times_k Y, \sF \boxtimes \sG) \cong \oplus_{p+q=m} H^p(X, \sF) \otimes_k H^q(Y, \sG).`}</MD>

      <p>
        To show this, choose affine covers of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>, and produce the
        Čech complexes for <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M>. Show that the{' '}
        <C id="tensor-product">tensor product</C> of these two complexes (the total complex associated to the
        double complex) is the Čech complex for <M>{String.raw`\sF \boxtimes \sG`}</M> (with respect to the
        products of the affine covers of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>). Finally, show that
        the cohomology of the tensor product of two complexes over <M>{String.raw`k`}</M> is the tensor products
        of the cohomologies, a result known as the Eilenberg-Zilber Theorem.
      </p>

      <p>
        <RunIn>18.2.9. The cup product.</RunIn>
        The cup product in Čech cohomology can be defined in a simple way; see{' '}
        <Cite k="Liu" at="Exer. 2.17" /> for a particularly elegant description. We will not need this
        construction.
      </p>
    </Section>
  )
}
