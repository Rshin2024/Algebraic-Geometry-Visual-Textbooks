import {
  M, MD, EqTag, Section, Lemma, Corollary, Theorem, Exercise, Proof, Fig, C, Expand, RunIn, Cite,
  Stars,
} from '@/ui'
import {
  IntegralPowersWidget, DeterminantTrickWidget, LyingOverWidget, GoingUpWidget, NakayamaWidget,
} from './widgets'

export default function S72() {
  return (
    <Section num="7.2" title="Algebraic interlude: Lying Over and Nakayama">
      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 text-[15px] italic text-stone-700">
        <p>
          Algebra is the offer made by the devil to the mathematician. The devil says: I will give
          you this powerful machine, it will answer any question you like. All you need to do is
          give me your soul: give up geometry and you will have this marvelous machine.
        </p>
        <p className="not-italic text-stone-600">
          — M. Atiyah, <Cite k="At2" at="p. 659" />; <em>but see the Atiyah quote at the start of
          §0.3</em>
        </p>
      </blockquote>

      <p>
        To set up our discussion in the next section on integral morphisms, we develop some
        algebraic preliminaries. A clever trick we use can also be used to show{' '}
        <C id="nakayama">Nakayama’s Lemma</C>, so we discuss this as well.
      </p>

      <p>
        Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is a{' '}
        <C id="ring-homomorphism">ring morphism</C>. We say <M>{String.raw`a \in A`}</M> is{' '}
        <strong><C id="integral-element">integral</C></strong> over <M>{String.raw`B`}</M> if{' '}
        <M>{String.raw`a`}</M> satisfies some monic polynomial
      </p>
      <MD>{String.raw`a^n + ?a^{n-1} + \cdots + ? = 0`}</MD>
      <p>
        where the coefficients lie in <M>{String.raw`\varphi(B)`}</M>. A ring{' '}
        <em>homomorphism</em> <M>{String.raw`\varphi\colon B \to A`}</M> is{' '}
        <strong><C id="integral-homomorphism">integral</C></strong> if every element of{' '}
        <M>{String.raw`A`}</M> is integral over <M>{String.raw`\varphi(B)`}</M>. An integral ring
        morphism <M>{String.raw`\varphi`}</M> is an{' '}
        <strong><em><C id="integral-extension">integral extension</C></em></strong> if{' '}
        <M>{String.raw`\varphi`}</M> is an <em>inclusion</em> of rings. You should think of integral
        homomorphisms and integral extensions as ring-theoretic generalizations of the notion of{' '}
        <C id="algebraic-extension">algebraic extensions of fields</C>.
      </p>

      <Expand kind="widget" title="What “monic” buys you">
        <p>
          The whole force of the definition is in the leading coefficient <M>{String.raw`1`}</M>.
          A monic relation lets you rewrite <M>{String.raw`a^n`}</M> in terms of lower powers, so
          the powers of <M>{String.raw`a`}</M> never escape a fixed finitely generated module — the
          content of Lemma 7.2.1 below. Drop “monic” and the powers run away.
        </p>
        <IntegralPowersWidget />
      </Expand>

      <Exercise num="7.2.A">
        <p>
          Show that if <M>{String.raw`\varphi\colon B \to A`}</M> is a ring morphism,{' '}
          <M>{String.raw`(b_1, \ldots, b_n) = 1`}</M> in <M>{String.raw`B`}</M>, and{' '}
          <M>{String.raw`B_{b_i} \to A_{\varphi(b_i)}`}</M> is integral for all{' '}
          <M>{String.raw`i`}</M>, then <M>{String.raw`\varphi`}</M> is integral. Hint: replace{' '}
          <M>{String.raw`B`}</M> by <M>{String.raw`\varphi(B)`}</M> to reduce to the case where{' '}
          <M>{String.raw`B`}</M> is a subring of <M>{String.raw`A`}</M>. Suppose{' '}
          <M>{String.raw`a \in A`}</M>. Show that there is some <M>{String.raw`t`}</M> and{' '}
          <M>{String.raw`m`}</M> such that{' '}
          <M>{String.raw`b_i^t a^m \in B + Ba + Ba^2 + \cdots + Ba^{m-1}`}</M> for some{' '}
          <M>{String.raw`t`}</M> and <M>{String.raw`m`}</M> independent of <M>{String.raw`i`}</M>.
          Use a “partition of unity” argument as in the proof of Theorem 4.1.2 to show that{' '}
          <M>{String.raw`a^m \in B + Ba + Ba^2 + \cdots + Ba^{m-1}`}</M>.
        </p>
      </Exercise>

      <Exercise num="7.2.B">
        <p>
          (a) Show that the property of a <em>homomorphism</em>{' '}
          <M>{String.raw`\varphi\colon B \to A`}</M> being integral is always preserved by{' '}
          <C id="localization">localization</C> and <C id="quotient-ring">quotient</C> of{' '}
          <M>{String.raw`B`}</M>, and quotient of <M>{String.raw`A`}</M>, but not localization of{' '}
          <M>{String.raw`A`}</M>. More precisely: suppose <M>{String.raw`\varphi`}</M> is integral.
          Show that the induced maps <M>{String.raw`T^{-1}B \to \varphi(T)^{-1}A`}</M>,{' '}
          <M>{String.raw`B/J \to A/\varphi(J)A`}</M>, and <M>{String.raw`B \to A/I`}</M> are
          integral (where <M>{String.raw`T`}</M> is a{' '}
          <C id="multiplicative-set">multiplicative subset</C> of <M>{String.raw`B`}</M>,{' '}
          <M>{String.raw`J`}</M> is an <C id="ideal">ideal</C> of <M>{String.raw`B`}</M>, and{' '}
          <M>{String.raw`I`}</M> is an ideal of <M>{String.raw`A`}</M>), but{' '}
          <M>{String.raw`B \to S^{-1}A`}</M> need not be integral (where <M>{String.raw`S`}</M> is a
          multiplicative subset of <M>{String.raw`A`}</M>). (Hint for the latter: show that{' '}
          <M>{String.raw`k[t] \to k[t]`}</M> is an integral homomorphism, but{' '}
          <M>{String.raw`k[t] \to k[t]_{(t)}`}</M> is not.)
        </p>
        <p>
          (b) Show that the property of <M>{String.raw`\varphi`}</M> being an integral{' '}
          <em>extension</em> is preserved by localization of <M>{String.raw`B`}</M>, but not
          localization or quotient of <M>{String.raw`A`}</M>. (Hint for the latter:{' '}
          <M>{String.raw`k[t] \to k[t]`}</M> is an integral extension, but{' '}
          <M>{String.raw`k[t] \to k[t]/(t)`}</M> is not.)
        </p>
        <p>
          (c) In fact the property of <M>{String.raw`\varphi`}</M> being an integral{' '}
          <em>extension</em> (as opposed to integral <em>homomorphism</em>) is not preserved by
          taking quotients of <M>{String.raw`B`}</M> either. (Let{' '}
          <M>{String.raw`B = k[x,y]/(y^2)`}</M> and <M>{String.raw`A = k[x,y,z]/(z^2, xz - y)`}</M>.
          Then <M>{String.raw`B`}</M> injects into <M>{String.raw`A`}</M>, but{' '}
          <M>{String.raw`B/(x)`}</M> doesn’t inject into <M>{String.raw`A/(x)`}</M>.) But it is in
          some cases. Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is an integral extension,
          and <M>{String.raw`J \subset B`}</M> is the restriction of an ideal{' '}
          <M>{String.raw`I \subset A`}</M>. (Side Remark: you can show that this holds if{' '}
          <M>{String.raw`J`}</M> is prime.) Show that the induced map{' '}
          <M>{String.raw`B/J \to A/JA`}</M> is an integral extension. (Hint: show that the
          composition <M>{String.raw`B/J \to A/JA \to A/I`}</M> is an injection.)
        </p>
      </Exercise>

      <p>The following lemma uses a useful but sneaky trick.</p>

      <Lemma num="7.2.1">
        <p>
          Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is a ring homomorphism. Then{' '}
          <M>{String.raw`a \in A`}</M> is integral over <M>{String.raw`B`}</M> if and only if it is
          contained in a subalgebra of <M>{String.raw`A`}</M> that is a{' '}
          <C id="finitely-generated-module">finitely generated</C>{' '}
          <M>{String.raw`B`}</M>-<C id="module">module</C>.
        </p>
      </Lemma>

      <Proof>
        <p>
          If <M>{String.raw`a`}</M> satisfies a monic polynomial equation of degree{' '}
          <M>{String.raw`n`}</M>, then the <M>{String.raw`B`}</M>-submodule of{' '}
          <M>{String.raw`A`}</M> generated by <M>{String.raw`1, a, \ldots, a^{n-1}`}</M> is closed
          under multiplication, and hence a{' '}
          <C id="algebra-over-a-ring">subalgebra</C> of <M>{String.raw`A`}</M>.
        </p>
        <p>
          Assume conversely that <M>{String.raw`a`}</M> is contained in a subalgebra{' '}
          <M>{String.raw`A'`}</M> of <M>{String.raw`A`}</M> that is a finitely generated{' '}
          <M>{String.raw`B`}</M>-module. Choose a finite generating set{' '}
          <M>{String.raw`m_1, \ldots, m_n`}</M> of <M>{String.raw`A'`}</M> (as a{' '}
          <M>{String.raw`B`}</M>-module). Then <M>{String.raw`am_i = \sum b_{ij} m_j`}</M>, for some{' '}
          <M>{String.raw`b_{ij} \in B`}</M>. Thus
        </p>
        <EqTag tag="7.2.1.1">{String.raw`(a\,\mathrm{Id}_{n \times n} - [b_{ij}]_{ij}) \begin{pmatrix} m_1 \\ \vdots \\ m_n \end{pmatrix} = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix},`}</EqTag>
        <p>
          where <M>{String.raw`\mathrm{Id}_n`}</M> is the <M>{String.raw`n \times n`}</M> identity
          matrix in <M>{String.raw`A`}</M>. We can’t invert the matrix{' '}
          <M>{String.raw`(a\,\mathrm{Id}_{n \times n} - [b_{ij}]_{ij})`}</M>, but we almost can.
          Recall that an <M>{String.raw`n \times n`}</M> matrix <M>{String.raw`M`}</M> has an{' '}
          <em>adjugate matrix</em> <M>{String.raw`\mathrm{adj}(M)`}</M> such that{' '}
          <M>{String.raw`\mathrm{adj}(M)M = \det(M)\mathrm{Id}_n`}</M>. (The{' '}
          <M>{String.raw`(i,j)`}</M>th entry of <M>{String.raw`\mathrm{adj}(M)`}</M> is the
          determinant of the matrix obtained from <M>{String.raw`M`}</M> by deleting the{' '}
          <M>{String.raw`i`}</M>th column and <M>{String.raw`j`}</M>th row, times{' '}
          <M>{String.raw`(-1)^{i+j}`}</M>. You have likely seen this in the form of a formula for{' '}
          <M>{String.raw`M^{-1}`}</M> when there <em>is</em> an inverse; see for example{' '}
          <Cite k="DF" at="p. 440" />.) The coefficients of <M>{String.raw`\mathrm{adj}(M)`}</M> are
          polynomials in the coefficients of <M>{String.raw`M`}</M>. Multiplying (7.2.1.1) by{' '}
          <M>{String.raw`\mathrm{adj}(a\,\mathrm{Id}_{n \times n} - [b_{ij}]_{ij})`}</M>, we get
        </p>
        <MD>{String.raw`\det(a\,\mathrm{Id}_{n \times n} - [b_{ij}]_{ij}) \begin{pmatrix} m_1 \\ \vdots \\ m_n \end{pmatrix} = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}.`}</MD>
        <p>
          So <M>{String.raw`\det(aI - [b_{ij}])`}</M> annihilates the generating elements{' '}
          <M>{String.raw`m_i`}</M>, and hence every element of <M>{String.raw`A'`}</M>, i.e.,{' '}
          <M>{String.raw`\det(aI - [b_{ij}]) = 0`}</M>. But expanding the determinant yields an
          integral equation for <M>{String.raw`a`}</M> with coefficients in <M>{String.raw`B`}</M>.
        </p>
      </Proof>

      <Expand kind="widget" title="Turn the crank on the determinant trick">
        <p>
          The same three lines prove Lemma 7.2.1 and Nakayama’s Lemma 7.2.8. Everything hinges on
          one fact: if every entry of a matrix <M>{String.raw`Z`}</M> lies in an ideal{' '}
          <M>{String.raw`I`}</M>, then <M>{String.raw`\det(\mathrm{Id} - Z) \equiv 1`}</M>{' '}
          <M>{String.raw`(\mathrm{mod}\ I)`}</M>, because every term of the expansion except the
          product of the diagonal <M>{String.raw`1`}</M>’s drags in a factor from{' '}
          <M>{String.raw`I`}</M>. Shuffle the matrix and check.
        </p>
        <DeterminantTrickWidget />
      </Expand>

      <Corollary num="7.2.2" title="finite implies integral">
        <p>
          If <M>{String.raw`A`}</M> is a finite <M>{String.raw`B`}</M>-algebra (a finitely generated{' '}
          <M>{String.raw`B`}</M>-module), then <M>{String.raw`\varphi`}</M> is an integral
          homomorphism.
        </p>
      </Corollary>

      <p>
        The converse is false: integral does not imply finite, as{' '}
        <M>{String.raw`\Q \into \overline{\Q}`}</M> is an integral homomorphism, but{' '}
        <M>{String.raw`\overline{\Q}`}</M> is not a finite <M>{String.raw`\Q`}</M>-module. (A{' '}
        <C id="field-extension">field extension</C> is integral if it is algebraic.)
      </p>

      <Exercise num="7.2.C">
        <p>
          Show that if <M>{String.raw`C \to B`}</M> and <M>{String.raw`B \to A`}</M> are both
          integral homomorphisms, then so is their composition.
        </p>
      </Exercise>

      <Exercise num="7.2.D">
        <p>
          Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is a ring morphism. Show that the
          elements of <M>{String.raw`A`}</M> integral over <M>{String.raw`B`}</M> form a subalgebra
          of <M>{String.raw`A`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>7.2.3.</RunIn>
        <em>Remark: Transcendence theory.</em> These ideas lead to the main facts about{' '}
        <C id="transcendence-degree">transcendence theory</C> we will need for a discussion of
        dimension of varieties, see Exercise/Definition 11.2.A.
      </p>

      <p>
        <RunIn>7.2.4. The Lying Over and Going-Up Theorems.</RunIn> The Lying Over Theorem is a
        useful property of integral extensions.
      </p>

      <Theorem num="7.2.5" title="The Lying Over Theorem">
        <p>
          Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is an integral extension. Then for any{' '}
          <C id="prime-ideal">prime ideal</C> <M>{String.raw`\fq \subset B`}</M>, there is a prime
          ideal <M>{String.raw`\fp \subset A`}</M> such that{' '}
          <M>{String.raw`\fp \cap B = \fq`}</M>.
        </p>
      </Theorem>

      <p>
        To be clear on how weak the hypotheses are: <M>{String.raw`B`}</M> need not be{' '}
        <C id="noetherian-ring">Noetherian</C>, and <M>{String.raw`A`}</M> need not be finitely
        generated over <M>{String.raw`B`}</M>.
      </p>

      <p>
        <RunIn>7.2.6.</RunIn> Geometric translation:{' '}
        <C id="spec"><M>{String.raw`\Spec A \to \Spec B`}</M></C> is surjective. (A map of schemes is{' '}
        <strong>surjective</strong> if the underlying map of sets is surjective.)
      </p>

      <p>
        Although this is a theorem in algebra, the name can be interpreted geometrically: the
        theorem asserts that the corresponding morphism of schemes is surjective, and that “above”
        every prime <M>{String.raw`\fq`}</M> “downstairs”, there is a prime{' '}
        <M>{String.raw`\fp`}</M> “upstairs”, see Figure 7.1. (For this reason, it is often said that{' '}
        <M>{String.raw`\fp`}</M> “lies over” <M>{String.raw`\fq`}</M> if{' '}
        <M>{String.raw`\fp \cap B = \fq`}</M>.) The following exercise sets up the proof.
      </p>

      <Fig id="7.1" />
      <Expand kind="widget" title="Look up the column over each prime">
        <p>
          Figure 7.1 draws one curve above another; the content is that no vertical column is empty.
          Here are two genuine integral extensions of <M>{String.raw`\Z`}</M> — where the column
          over a prime has one or two points depending on whether the prime splits — and one
          localization, which is not integral and does lose a column.
        </p>
        <LyingOverWidget />
      </Expand>

      <Exercise num="7.2.E" star={1}>
        <p>
          Show that the special case where <M>{String.raw`A`}</M> is a{' '}
          <C id="field">field</C> translates to: if <M>{String.raw`B \subset A`}</M> is a subring
          with <M>{String.raw`A`}</M> integral over <M>{String.raw`B`}</M>, then{' '}
          <M>{String.raw`B`}</M> is a field. Prove this. (Hint: you must show that all nonzero
          elements in <M>{String.raw`B`}</M> have inverses in <M>{String.raw`B`}</M>. Here is the
          start: If <M>{String.raw`b \in B`}</M>, then <M>{String.raw`1/b \in A`}</M>, and this
          satisfies some integral equation over <M>{String.raw`B`}</M>.)
        </p>
      </Exercise>

      <Proof of="the Lying Over Theorem 7.2.5">
        <p>
          <Stars n={1} />
          We first make a reduction: by localizing at <M>{String.raw`\fq`}</M> (preserving
          integrality by Exercise 7.2.B(b)), we can assume that{' '}
          <M>{String.raw`(B, \fq)`}</M> is a <C id="local-ring">local ring</C>. Then let{' '}
          <M>{String.raw`\fp`}</M> be any <em><C id="maximal-ideal">maximal</C></em> ideal of{' '}
          <M>{String.raw`A`}</M>. Consider the following diagram.
        </p>
        <MD>{String.raw`\begin{array}{ccccl}
A & \onto & A/\fp & \quad & \text{field} \\[2pt]
\big\uparrow & & \big\uparrow & & \\[2pt]
B & \longrightarrow & B/(\fp \cap B) & &
\end{array}`}</MD>
        <p>
          The right vertical arrow is an integral extension by Exercise 7.2.B(c). By Exercise 7.2.E,{' '}
          <M>{String.raw`B/(\fp \cap B)`}</M> is a field too, so{' '}
          <M>{String.raw`\fp \cap B`}</M> is a maximal ideal, hence it is <M>{String.raw`\fq`}</M>.
        </p>
      </Proof>

      <Exercise num="7.2.F" title="important — the Going-Up Theorem">
        <p>
          (a) Suppose <M>{String.raw`\varphi\colon B \to A`}</M> is an integral{' '}
          <em>homomorphism</em> (not necessarily an integral extension). Show that if{' '}
          <M>{String.raw`\fq_1 \subset \fq_2 \subset \cdots \subset \fq_n`}</M> is a chain of prime
          ideals of <M>{String.raw`B`}</M>, and{' '}
          <M>{String.raw`\fp_1 \subset \cdots \subset \fp_m`}</M> is a chain of prime ideals of{' '}
          <M>{String.raw`A`}</M> such that <M>{String.raw`\fp_i`}</M> “lies over”{' '}
          <M>{String.raw`\fq_i`}</M> (and <M>{String.raw`1 \leq m < n`}</M>), then the second chain
          can be extended to <M>{String.raw`\fp_1 \subset \cdots \subset \fp_n`}</M> so that this
          remains true. (Hint: reduce to the case <M>{String.raw`m = 1, n = 2`}</M>; reduce to the
          case where <M>{String.raw`\fq_1 = (0)`}</M> and <M>{String.raw`\fp_1 = (0)`}</M>; use the
          Lying Over Theorem 7.2.5.)
        </p>
        <p>(b) Draw a picture of this theorem (akin to Figure 7.1).</p>
      </Exercise>

      <Expand kind="widget" title="Extend the chain one prime at a time">
        <p>
          Going Up is Lying Over applied over and over, each time to the integral extension you get
          by quotienting out what you have already lifted.
        </p>
        <GoingUpWidget />
      </Expand>

      <p>
        There are analogous “Going-Down” results (requiring quite different hypotheses); see for
        example Theorem 11.2.12 and Exercise 24.5.E.
      </p>

      <p>
        <RunIn>7.2.7. Nakayama’s Lemma.</RunIn>
      </p>
      <p>
        The trick in the proof of Lemma 7.2.1 can be used to quickly prove Nakayama’s Lemma, which
        we will use repeatedly in the future. This name is used for several different but related
        results, which we discuss here. (A geometric interpretation will be given in
        Exercise 13.7.E.) We may as well prove it while the trick is fresh in our minds.
      </p>

      <Lemma num="7.2.8" title="Nakayama’s Lemma version 1">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring, <M>{String.raw`I`}</M> is an ideal of{' '}
          <M>{String.raw`A`}</M>, and <M>{String.raw`M`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module, such that <M>{String.raw`M = IM`}</M>. Then there exists an{' '}
          <M>{String.raw`a \in A`}</M> with <M>{String.raw`a \equiv 1 \ (\mathrm{mod}\ I)`}</M> with{' '}
          <M>{String.raw`aM = 0`}</M>. (Equivalently, there is some <M>{String.raw`i \in I`}</M> for
          which multiplication by <M>{String.raw`i`}</M> induces the identity on{' '}
          <M>{String.raw`M`}</M>: <M>{String.raw`im = m`}</M> for all{' '}
          <M>{String.raw`m \in M`}</M>.)
        </p>
      </Lemma>

      <Proof>
        <p>
          Say <M>{String.raw`M`}</M> is generated by <M>{String.raw`m_1, \ldots, m_n`}</M>. Then as{' '}
          <M>{String.raw`M = IM`}</M>, we have{' '}
          <M>{String.raw`m_i = \sum_j a_{ij} m_j`}</M> for some{' '}
          <M>{String.raw`a_{ij} \in I`}</M>. Thus
        </p>
        <EqTag tag="7.2.8.1">{String.raw`(\mathrm{Id}_n - Z) \begin{pmatrix} m_1 \\ \vdots \\ m_n \end{pmatrix} = 0`}</EqTag>
        <p>
          where <M>{String.raw`Z = (a_{ij})`}</M>. Multiplying both sides of (7.2.8.1) on the left
          by <M>{String.raw`\mathrm{adj}(\mathrm{Id}_n - Z)`}</M>, we obtain
        </p>
        <MD>{String.raw`\det(\mathrm{Id}_n - Z) \begin{pmatrix} m_1 \\ \vdots \\ m_n \end{pmatrix} = 0.`}</MD>
        <p>
          But when you expand out <M>{String.raw`\det(\mathrm{Id}_n - Z)`}</M>, as{' '}
          <M>{String.raw`Z`}</M> has entries in <M>{String.raw`I`}</M>, you get something that is{' '}
          <M>{String.raw`1 \ (\mathrm{mod}\ I)`}</M>.
        </p>
      </Proof>

      <p>
        Here is why you care. Suppose <M>{String.raw`I`}</M> is contained in all maximal ideals of{' '}
        <M>{String.raw`A`}</M>. (The intersection of all the maximal ideals is called the{' '}
        <strong><C id="jacobson-radical">Jacobson radical</C></strong>, but we won’t use this
        phrase. For comparison, recall that the <C id="nilradical">nilradical</C> was the
        intersection of the <em>prime ideals</em> of <M>{String.raw`A`}</M>.) Then any{' '}
        <M>{String.raw`a \equiv 1 \ (\mathrm{mod}\ I)`}</M> is invertible. (We are not using
        Nakayama yet!) Reason: otherwise <M>{String.raw`(a) \neq A`}</M>, so the ideal{' '}
        <M>{String.raw`(a)`}</M> is contained in some maximal ideal <M>{String.raw`\fm`}</M> — but{' '}
        <M>{String.raw`a \equiv 1 \ (\mathrm{mod}\ \fm)`}</M>, contradiction. As{' '}
        <M>{String.raw`a`}</M> is invertible, we have the following.
      </p>

      <Lemma num="7.2.9" title="Nakayama’s Lemma version 2">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring, <M>{String.raw`I`}</M> is an ideal of{' '}
          <M>{String.raw`A`}</M> contained in all maximal ideals, and <M>{String.raw`M`}</M> is a
          finitely generated <M>{String.raw`A`}</M>-module. (The most interesting case is when{' '}
          <M>{String.raw`A`}</M> is a local ring, and <M>{String.raw`I`}</M> is the maximal ideal.)
          Suppose <M>{String.raw`M = IM`}</M>. Then <M>{String.raw`M = 0`}</M>.
        </p>
      </Lemma>

      <Expand kind="widget" title="Where the hypotheses bite">
        <p>
          Nakayama is one of those statements that looks like it should be false. Feed it modules
          over the local ring <M>{String.raw`\Z_{(3)}`}</M> and watch which hypothesis is doing the
          work.
        </p>
        <NakayamaWidget />
      </Expand>

      <Exercise num="7.2.G" title="Nakayama’s Lemma version 3">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring, and <M>{String.raw`I`}</M> is an ideal of{' '}
          <M>{String.raw`A`}</M> contained in all maximal ideals. Suppose <M>{String.raw`M`}</M> is
          a <em>finitely generated</em> <M>{String.raw`A`}</M>-module, and{' '}
          <M>{String.raw`N \subset M`}</M> is a submodule. If{' '}
          <M>{String.raw`N/IN \to M/IM`}</M> is surjective, then <M>{String.raw`M = N`}</M>.
        </p>
      </Exercise>

      <Exercise num="7.2.H" title="important — Nakayama’s Lemma version 4: generators of M/𝔪M lift to generators of M">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a local ring. Suppose <M>{String.raw`M`}</M> is a
          finitely generated <M>{String.raw`A`}</M>-module, and{' '}
          <M>{String.raw`f_1, \ldots, f_n \in M`}</M>, with (the images of){' '}
          <M>{String.raw`f_1, \ldots, f_n`}</M> generating <M>{String.raw`M/\fm M`}</M>. Then{' '}
          <M>{String.raw`f_1, \ldots, f_n`}</M> generate <M>{String.raw`M`}</M>. (In particular,
          taking <M>{String.raw`M = \fm`}</M>, if we have generators of{' '}
          <M>{String.raw`\fm/\fm^2`}</M>, they also generate <M>{String.raw`\fm`}</M>.)
        </p>
      </Exercise>

      <Exercise num="7.2.I" title="important — generalizing Lemma 7.2.1">
        <p>
          Recall that a <M>{String.raw`B`}</M>-module <M>{String.raw`N`}</M> is said to be{' '}
          <strong><C id="faithful-module">faithful</C></strong> if the only element of{' '}
          <M>{String.raw`B`}</M> acting on <M>{String.raw`N`}</M> by the identity is{' '}
          <M>{String.raw`1`}</M> (or equivalently, if the only element of <M>{String.raw`B`}</M>{' '}
          acting as the <M>{String.raw`0`}</M>-map on <M>{String.raw`N`}</M> is{' '}
          <M>{String.raw`0`}</M>). Suppose <M>{String.raw`S`}</M> is a subring of a ring{' '}
          <M>{String.raw`A`}</M>, and <M>{String.raw`r \in A`}</M>. Suppose there is a faithful{' '}
          <M>{String.raw`S[r]`}</M>-module <M>{String.raw`M`}</M> that is finitely generated as an{' '}
          <M>{String.raw`S`}</M>-module. Show that <M>{String.raw`r`}</M> is integral over{' '}
          <M>{String.raw`S`}</M>. (Hint: change a few words in the proof of version 1 of Nakayama,
          Lemma 7.2.8.)
        </p>
      </Exercise>

      <Exercise num="7.2.J">
        <p>
          Suppose <M>{String.raw`A`}</M> is an <C id="integral-domain">integral domain</C>, and{' '}
          <M>{String.raw`\widetilde{A}`}</M> is the{' '}
          <strong><C id="integral-closure">integral closure</C></strong> of{' '}
          <M>{String.raw`A`}</M> in <C id="fraction-field"><M>{String.raw`K(A)`}</M></C>, i.e.,
          those elements of <M>{String.raw`K(A)`}</M> integral over <M>{String.raw`A`}</M>, which
          form a subalgebra by Exercise 7.2.D. Show that <M>{String.raw`\widetilde{A}`}</M> is{' '}
          <C id="integrally-closed">integrally closed</C> in{' '}
          <M>{String.raw`K(\widetilde{A}) = K(A)`}</M>.
        </p>
      </Exercise>
    </Section>
  )
}
