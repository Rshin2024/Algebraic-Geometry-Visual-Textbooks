import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Proposition, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  FiberJumpWidget,
  BaseChangeSquareWidget,
  OConnectedWidget,
  PicProductWidget,
  HodgeBundleWidget,
} from './widgets'

export default function S2801() {
  return (
    <Section num="28.1" title="Statements and applications">
      <p>
        <C id="higher-pushforward">Higher pushforwards</C> are easy to define, but it is hard to get
        a geometric sense of what they are, or how they behave. For example, given a{' '}
        <C id="morphism-of-schemes">morphism</C> <M>{String.raw`\pi \colon X \to Y`}</M>, and a{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaf</C> <M>{String.raw`\sF`}</M> on{' '}
        <M>{String.raw`X`}</M>, you might reasonably hope that the{' '}
        <C id="fiber-of-a-sheaf">fibers</C> of <M>{String.raw`R^i \pi_* \sF`}</M> are the{' '}
        <C id="sheaf-cohomology">cohomologies</C> of <M>{String.raw`\sF`}</M> along the{' '}
        <C id="fiber-of-a-morphism">fibers</C>. More precisely, given{' '}
        <M>{String.raw`\psi \colon q \to Y`}</M> corresponding to the inclusion of a point (better:{' '}
        <C id="residue-field"><M>{String.raw`\psi \colon \Spec \kappa(q) \to Y`}</M></C>), yielding
        the <C id="cartesian-diagram">fibered diagram</C>
      </p>

      <EqTag tag="28.1.0.1">{String.raw`\begin{array}{ccc}
X_q & \xrightarrow{\ \ \psi'\ \ } & X \\[2pt]
{\scriptstyle \pi'}\big\downarrow & & \big\downarrow{\scriptstyle \pi} \\[2pt]
q & \xrightarrow{\ \ \psi\ \ } & Y,
\end{array}`}</EqTag>

      <p>one might hope that the morphism</p>

      <MD>{String.raw`\boxed{\ \varphi^p_q \colon \psi^*(R^p\pi_*\sF) \to H^p(X_q, (\psi')^*\sF)\ }`}</MD>

      <p>
        (given in <Ref to="/ch18#n18.8.C">Exercise 18.8.C</Ref>) is an isomorphism. (Note:{' '}
        <M>{String.raw`\sF|_{X_q}`}</M> and <M>{String.raw`(\psi')^*\sF`}</M> are symbols for the
        same thing. The first is often preferred, but we sometimes use the second because we will
        consider more general <M>{String.raw`\psi`}</M> and <M>{String.raw`\psi'`}</M>.) We could
        then picture <M>{String.raw`R^i\pi_*\sF`}</M> as somehow fitting together the cohomology
        groups of fibers into a <C id="coherent-sheaf">coherent sheaf</C>. (Warning: this is too
        much to hope for, see Exercise 28.1.A.)
      </p>

      <p>
        It would also be nice if <M>{String.raw`h^p(X_q, (\psi')^*\sF)`}</M> was constant, and{' '}
        <M>{String.raw`\varphi^p_q`}</M> put them together into a nice{' '}
        <C id="locally-free-sheaf">locally free sheaf</C> (<C id="vector-bundle">vector bundle</C>){' '}
        <M>{String.raw`\pi_*\sF`}</M>.
      </p>

      <p>
        There is no reason to imagine that the particular choice of{' '}
        <C id="base-change">base change</C> <M>{String.raw`\psi \colon q \to Y`}</M> should be
        special. As long as we are dreaming, we may as well hope that in good circumstances, given a
        Cartesian diagram (18.8.4.1)
      </p>

      <EqTag tag="28.1.0.2">{String.raw`\begin{array}{ccc}
W & \xrightarrow{\ \ \psi'\ \ } & X \\[2pt]
{\scriptstyle \pi'}\big\downarrow & & \big\downarrow{\scriptstyle \pi} \\[2pt]
Z & \xrightarrow{\ \ \psi\ \ } & Y,
\end{array}`}</EqTag>

      <p>the natural morphism</p>

      <EqTag tag="28.1.0.3">{String.raw`\boxed{\ \varphi^p_Z \colon \psi^*(R^p\pi_*\sF) \to R^p\pi'_*(\psi')^*\sF\ }`}</EqTag>

      <p>
        of sheaves on <M>{String.raw`Z`}</M> (<Ref to="/ch18#n18.8.B">Exercise 18.8.B</Ref>(a)) is an
        isomorphism. (In some cases, we can already address this question. For example, cohomology
        commutes with <C id="flat-morphism">flat</C> base change,{' '}
        <Ref to="/ch24#n24.2.8">Theorem 24.2.8</Ref>, so the result holds if{' '}
        <M>{String.raw`\psi`}</M> is flat. Also related: if <M>{String.raw`\sF`}</M> is flat over{' '}
        <M>{String.raw`Y`}</M>, then the <C id="euler-characteristic">Euler characteristic</C> of{' '}
        <M>{String.raw`\sF`}</M> on fibers is locally constant,{' '}
        <Ref to="/ch24#n24.7.1">Theorem 24.7.1</Ref>.)
      </p>

      <Expand kind="widget" title="One square, three questions">
        <p>
          The two squares (28.1.0.1) and (28.1.0.2) are the same square; only the bottom-left corner
          changes. Switch between them below and watch which of the three properties you are
          looking at, and which cases are already settled by what we know.
        </p>
        <BaseChangeSquareWidget />
      </Expand>

      <p>
        There is no point in dreaming if we are not going to try to make our dreams come true. So
        let&rsquo;s formalize them. Suppose <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
        <M>{String.raw`X`}</M>, <M>{String.raw`\pi \colon X \to Y`}</M> is{' '}
        <C id="proper-morphism">proper</C>, <M>{String.raw`Y`}</M> (hence{' '}
        <M>{String.raw`X`}</M>) is <C id="noetherian-scheme">Noetherian</C>, and{' '}
        <M>{String.raw`\sF`}</M> is flat over <M>{String.raw`Y`}</M>. We formalize our dreams into
        three nice properties that we might wish in this situation. We will see that they are
        closely related.
      </p>

      <ol className="ml-6 list-none space-y-1">
        <li>
          (a) Given a Cartesian square (28.1.0.1), is{' '}
          <M>{String.raw`\varphi^p_q \colon R^p\pi_*\sF \otimes \kappa(q) \to H^p(X_q, \sF|_{X_q})`}</M>{' '}
          an isomorphism?
        </li>
        <li>
          (b) Given a Cartesian square (28.1.0.2), is{' '}
          <M>{String.raw`\varphi^p_Z \colon \psi^*(R^p\pi_*\sF) \to R^p\pi'_*(\psi')^*\sF`}</M> an
          isomorphism?
        </li>
        <li>
          (c) Is <M>{String.raw`R^p\pi_*\sF`}</M> locally free?
        </li>
      </ol>

      <p>
        We turn first to property (a). The dimension of the left side{' '}
        <M>{String.raw`R^p\pi_*\sF \otimes \kappa(q)`}</M> is an{' '}
        <C id="upper-semicontinuous">upper semicontinuous</C> function of{' '}
        <M>{String.raw`q \in Y`}</M> by upper semicontinuity of rank of{' '}
        <C id="finite-type-sheaf">finite type</C> quasicoherent sheaves (
        <Ref to="/ch13#n13.7.J">Exercise 13.7.J</Ref>). The Semicontinuity Theorem states that the
        dimension of the right is also upper semicontinuous. More formally:
      </p>

      <Theorem num="28.1.1" title="Semicontinuity Theorem">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism of Noetherian
            schemes, and <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M> flat
            over <M>{String.raw`Y`}</M>. Then for each <M>{String.raw`p \geq 0`}</M>, the function{' '}
            <M>{String.raw`Y \to \Z`}</M> given by{' '}
            <M>{String.raw`q \mapsto \dim_{\kappa(q)} H^p(X_q, \sF|_{X_q})`}</M> is an upper
            semicontinuous function of <M>{String.raw`q \in Y`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        Translation: ranks of cohomology groups are upper semicontinuous in proper flat families. (A
        proof will be given in <Ref to="/ch28#n28.2.4">§28.2.4</Ref>.)
      </p>

      <p>
        <RunIn>28.1.2.</RunIn> <em>Example.</em> You may already have seen an example of cohomology
        groups jumping, in <Ref to="/ch24#s24.4">§24.4.14</Ref>. Here is a simpler example, albeit
        not of the <C id="structure-sheaf">structure sheaf</C>. Let{' '}
        <M>{String.raw`(E, p_0)`}</M> be an <C id="elliptic-curve">elliptic curve</C> over a{' '}
        <C id="field">field</C> <M>{String.raw`k`}</M>, and consider the second projection{' '}
        <M>{String.raw`\pi \colon E \times E \to E`}</M>. Let <M>{String.raw`\sL`}</M> be the{' '}
        <C id="invertible-sheaf">invertible sheaf</C> (<C id="line-bundle">line bundle</C>) on{' '}
        <M>{String.raw`E \times E`}</M> corresponding to the{' '}
        <C id="divisor">divisor</C> that is the diagonal, minus the section of{' '}
        <M>{String.raw`p_0 \times E`}</M> of <M>{String.raw`\pi`}</M> (where{' '}
        <M>{String.raw`p_0 \in E`}</M>). Then <M>{String.raw`\sL|_{p_0}`}</M> (i.e.,{' '}
        <M>{String.raw`\sL|_{p_0 \times E}`}</M>) is trivial, but <M>{String.raw`\sL|_p`}</M> is
        non-trivial for any <M>{String.raw`p \neq p_0`}</M> (as we showed in our study of{' '}
        <C id="genus">genus</C> 1 curves, in <Ref to="/ch19#s19.9">§19.9</Ref>). Thus{' '}
        <M>{String.raw`h^0(E, \sL|_p)`}</M> is 0 in general, but jumps to 1 for{' '}
        <M>{String.raw`p = p_0`}</M>.
      </p>

      <Exercise num="28.1.A">
        <p>
          Show that <M>{String.raw`\pi_*\sL = 0`}</M>. Thus we cannot picture{' '}
          <M>{String.raw`\pi_*\sL`}</M> as &ldquo;gluing together&rdquo;{' '}
          <M>{String.raw`h^0`}</M> of the fibers; in this example, cohomology does not commute with
          &ldquo;base change&rdquo; or &ldquo;taking fibers&rdquo;.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch h⁰ jump while χ stands still">
        <p>
          Example 28.1.2 is the whole difficulty of the chapter in one picture. Slide the point{' '}
          <M>{String.raw`p`}</M> around the base <M>{String.raw`E`}</M>. Away from{' '}
          <M>{String.raw`p_0`}</M> the line bundle <M>{String.raw`\sL|_p`}</M> has no sections at
          all; exactly at <M>{String.raw`p_0`}</M> it becomes trivial and{' '}
          <M>{String.raw`h^0`}</M> jumps. The jump happens on a <em>closed</em> subset &mdash;
          Semicontinuity Theorem 28.1.1 &mdash; and the Euler characteristic, which is a locally
          constant function by Theorem 24.7.1, never notices, because{' '}
          <M>{String.raw`h^0`}</M> and <M>{String.raw`h^1`}</M> jump together.
        </p>
        <FiberJumpWidget />
      </Expand>

      <p>
        <RunIn>28.1.3.</RunIn> <em>Side Remark.</em> In{' '}
        <C id="characteristic-of-a-field">characteristic</C> 0, the cohomology of{' '}
        <M>{String.raw`\sO`}</M> doesn&rsquo;t jump in <C id="smooth-morphism">smooth</C> families.
        Over <M>{String.raw`\C`}</M>, this is because{' '}
        <C id="betti-number">Betti numbers</C> are constant in connected families, and (21.5.11.1)
        (from <C id="hodge-theory">Hodge theory</C>) expresses the Betti constants{' '}
        <M>{String.raw`h^k_{\mathrm{Betti}}`}</M> as sums (over{' '}
        <M>{String.raw`i + j = k`}</M>) of upper semicontinuous functions{' '}
        <M>{String.raw`h^j(\Omega^i)`}</M>, so the Hodge numbers{' '}
        <M>{String.raw`h^j(\Omega^i)`}</M> must in fact be constant. The general characteristic 0
        case can be reduced to <M>{String.raw`\C`}</M> by an application of the{' '}
        <C id="lefschetz-principle">Lefschetz principle</C> (which also arose in{' '}
        <Ref to="/ch21#s21.5">§21.5.9</Ref>). But ranks of cohomology groups of{' '}
        <M>{String.raw`\sO`}</M> for smooth families of <C id="variety">varieties</C> <em>can</em>{' '}
        jump in positive characteristic (see for example <Cite k="MO70920" />). Also, the example of{' '}
        <Ref to="/ch24#s24.4">§24.4.14</Ref> shows that the &ldquo;smoothness&rdquo; hypothesis
        cannot be removed.
      </p>

      <p>
        <RunIn>28.1.4. Grauert&rsquo;s Theorem.</RunIn> If <M>{String.raw`R^p\pi_*\sF`}</M> is
        locally free (property (c)) and <M>{String.raw`\varphi^p_q`}</M> is an isomorphism (property
        (a)), then <M>{String.raw`h^p(X_q, \sF|_{X_q})`}</M> is clearly locally constant. The
        following is a partial converse.
      </p>

      <Theorem num="28.1.5" title="Grauert’s Theorem">
        <p>
          <em>
            If <M>{String.raw`\pi \colon X \to Y`}</M> is proper, <M>{String.raw`Y`}</M> is{' '}
            <C id="reduced-scheme">reduced</C> and <C id="locally-noetherian">locally Noetherian</C>,{' '}
            <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M> flat over{' '}
            <M>{String.raw`Y`}</M>, and <M>{String.raw`h^p(X_q, \sF|_{X_q})`}</M> is a locally
            constant function of <M>{String.raw`q \in Y`}</M>, then{' '}
            <M>{String.raw`R^p\pi_*\sF`}</M> is locally free, and{' '}
            <M>{String.raw`\varphi^p_Z`}</M> is an isomorphism for all{' '}
            <M>{String.raw`\psi \colon Z \to Y`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        In other words, if cohomology groups of fibers have locally constant dimension (over a
        reduced base), then they can be fit together to form a vector bundle, and the fiber of the
        pushforward is identified with the cohomology of the fiber. (No Noetherian hypotheses are
        needed.)
      </p>

      <p>
        We further note that if <M>{String.raw`Y`}</M> is <C id="integral-scheme">integral</C>,{' '}
        <M>{String.raw`\pi`}</M> is proper, and <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
        <M>{String.raw`X`}</M> flat over <M>{String.raw`Y`}</M>, then by the Semicontinuity
        Theorem 28.1.1 there is a <C id="dense-subset">dense</C> open subset of{' '}
        <M>{String.raw`Y`}</M> on which <M>{String.raw`R^p\pi_*\sF`}</M> is locally free (and on
        which the fiber of the <M>{String.raw`p`}</M>th higher pushforward is the{' '}
        <M>{String.raw`p`}</M>th cohomology of the fiber).
      </p>

      <p>The following statement is even more magical than Grauert&rsquo;s Theorem 28.1.5.</p>

      <Theorem num="28.1.6" title="Cohomology and Base Change Theorem">
        <p>
          <em>
            Suppose <M>{String.raw`\pi`}</M> is proper, <M>{String.raw`Y`}</M> is locally
            Noetherian, <M>{String.raw`\sF`}</M> is coherent over <M>{String.raw`X`}</M> and flat
            over <M>{String.raw`Y`}</M>, and <M>{String.raw`\varphi^p_q`}</M> is surjective. Then
            the following hold.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <em>
              (i) There is an open neighborhood <M>{String.raw`U`}</M> of{' '}
              <M>{String.raw`q`}</M> such that for any <M>{String.raw`\psi \colon Z \to U`}</M>,{' '}
              <M>{String.raw`\varphi^p_Z`}</M> is an isomorphism. In particular,{' '}
              <M>{String.raw`\varphi^p_q`}</M> is an isomorphism.
            </em>
          </li>
          <li>
            <em>
              (ii) Furthermore, <M>{String.raw`\varphi^{p-1}_q`}</M> is surjective (hence an
              isomorphism by (i)) if and only if <M>{String.raw`R^p\pi_*\sF`}</M> is locally free in
              some open neighborhood of <M>{String.raw`q`}</M> (or equivalently,{' '}
              <M>{String.raw`(R^p\pi_*\sF)_q`}</M> is a <C id="free-module">free</C>{' '}
              <C id="local-ring"><M>{String.raw`\sO_{Y,q}`}</M></C>-module,{' '}
              <Ref to="/ch13#n13.7.F">Exercise 13.7.F</Ref>). This in turn implies that{' '}
              <M>{String.raw`h^p`}</M> is constant in an open neighborhood of{' '}
              <M>{String.raw`q`}</M>.
            </em>
          </li>
        </ol>
      </Theorem>

      <p>
        (Proofs of Theorems 28.1.5 and 28.1.6 will be given in{' '}
        <Ref to="/ch28#s28.2">§28.2</Ref>. Note in (ii) that if <M>{String.raw`p = 0`}</M>,{' '}
        <M>{String.raw`\varphi^{p-1}_q`}</M> is automatically surjective, as the codomain of{' '}
        <M>{String.raw`\varphi^{-1}_q`}</M> is <M>{String.raw`H^{-1}(X_q, \sF|_{X_q})`}</M>, which
        is 0 by definition.)
      </p>

      <p>
        This is amazing: the hypothesis that <M>{String.raw`\varphi^p_q`}</M> is surjective involves
        what happens only over <em>reduced</em> points, and it has implications over the (possibly
        nonreduced) scheme as a whole! This might remind you of the{' '}
        <C id="local-criterion-for-flatness">local criterion for flatness</C> (
        <Ref to="/ch24#n24.6.2">Theorem 24.6.2</Ref>), and indeed that is the key technical
        ingredient of the proof.
      </p>

      <p>Here are some consequences.</p>

      <Exercise num="28.1.B">
        <p>
          Use Theorem 28.1.6 to give a second solution to{' '}
          <Ref to="/ch24#n24.4.E">Exercise 24.4.E</Ref>. (This is a big weapon to bring to bear on
          this problem, but it is still enlightening; the original solution to Exercise 24.4.E
          foreshadowed the proof of the Cohomology and Base Change Theorem 28.1.6.)
        </p>
      </Exercise>

      <Exercise num="28.1.C">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is proper, <M>{String.raw`Y`}</M> is
          locally Noetherian, and <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
          <M>{String.raw`X`}</M>, flat over <M>{String.raw`Y`}</M>. Suppose further that{' '}
          <M>{String.raw`H^p(X_q, \sF|_{X_q}) = 0`}</M> for some <M>{String.raw`q \in Y`}</M>. Show
          that there is an open neighborhood <M>{String.raw`U`}</M> of <M>{String.raw`q`}</M> such
          that <M>{String.raw`(R^p\pi_*\sF)|_U = 0`}</M>.
        </p>
      </Exercise>

      <Exercise num="28.1.D">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is proper, <M>{String.raw`Y`}</M> is
          locally Noetherian, and <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
          <M>{String.raw`X`}</M>, flat over <M>{String.raw`Y`}</M>. Suppose further that{' '}
          <M>{String.raw`H^p(X_q, \sF|_{X_q}) = 0`}</M> for all <M>{String.raw`q \in Y`}</M>. Show
          that the <M>{String.raw`(p-1)`}</M>st cohomology commutes with arbitrary base change:{' '}
          <M>{String.raw`\varphi^{p-1}_Z`}</M> is an isomorphism for all{' '}
          <M>{String.raw`\psi \colon Z \to Y`}</M>.
        </p>
      </Exercise>

      <Exercise num="28.1.E">
        <p>
          Suppose <M>{String.raw`\pi`}</M> is proper, <M>{String.raw`Y`}</M> is locally Noetherian,
          and <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M> flat over{' '}
          <M>{String.raw`Y`}</M>. Suppose further that <M>{String.raw`R^p\pi_*\sF = 0`}</M> for{' '}
          <M>{String.raw`p \geq p_0`}</M>. Show that{' '}
          <M>{String.raw`H^p(X_q, \sF|_{X_q}) = 0`}</M> for all <M>{String.raw`q \in Y`}</M>,{' '}
          <M>{String.raw`p \geq p_0`}</M>.
        </p>
      </Exercise>

      <Exercise num="28.1.F">
        <p>
          Suppose <M>{String.raw`\pi`}</M> is proper, <M>{String.raw`Y`}</M> is locally Noetherian,
          and <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M>, flat over{' '}
          <M>{String.raw`Y`}</M>. Suppose further that <M>{String.raw`Y`}</M> is reduced. Show that
          there exists a dense open subset <M>{String.raw`U`}</M> of <M>{String.raw`Y`}</M> such
          that <M>{String.raw`\varphi^p_Z`}</M> is an isomorphism for all{' '}
          <M>{String.raw`\psi \colon Z \to U`}</M> and all <M>{String.raw`p`}</M>. (Hint: find
          suitable open neighborhoods of the <C id="generic-point">generic points</C> of{' '}
          <M>{String.raw`Y`}</M>. See <Ref to="/ch24#n24.2.M">Exercise 24.2.M</Ref> and the
          paragraph following it.)
        </p>
      </Exercise>

      <p>
        <RunIn>
          28.1.7. An important class of morphisms: Proper, <M>{String.raw`\sO`}</M>-connected
          morphisms <M>{String.raw`\pi \colon X \to Y`}</M> of locally Noetherian schemes.
        </RunIn>
      </p>

      <p>
        If a morphism <M>{String.raw`\pi \colon X \to Y`}</M> satisfies the property that the
        natural map <M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M> is an isomorphism, we say that{' '}
        <M>{String.raw`\pi`}</M> is <C id="o-connected"><b><M>{String.raw`\sO`}</M>-connected</b></C>.
      </p>

      <Exercise num="28.1.G" title="easy exercise">
        <p>
          Show that proper <M>{String.raw`\sO`}</M>-connected morphisms of locally Noetherian
          schemes are surjective.
        </p>
      </Exercise>

      <p>
        <RunIn>28.1.8.</RunIn> We will soon meet Zariski&rsquo;s Connectedness Lemma 29.5.1, which
        shows that proper, <M>{String.raw`\sO`}</M>-connected morphisms of locally Noetherian
        schemes have <C id="connected">connected</C> fibers. In some sense, this class of morphisms
        is really the right class of morphisms capturing what we might want by &ldquo;connected
        fibers&rdquo;; this is the motivation for the terminology. The following result gives some
        evidence for this point of view, in the flat context.
      </p>

      <Exercise num="28.1.H" title="important exercise">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a proper <em>flat</em> morphism of
          locally Noetherian schemes, whose fibers satisfy{' '}
          <M>{String.raw`h^0(X_q, \sO_{X_q}) = 1`}</M>. (Important remark: this is satisfied if{' '}
          <M>{String.raw`\pi`}</M> has{' '}
          <C id="geometrically-connected">geometrically connected</C> and{' '}
          <C id="geometrically-reduced">geometrically reduced</C> fibers, by{' '}
          <Ref to="/ch10#s10.3">§10.3.7</Ref>.) Show that <M>{String.raw`\pi`}</M> is{' '}
          <M>{String.raw`\sO`}</M>-connected. Hint: consider
        </p>
        <MD>{String.raw`\sO_Y \otimes \kappa(q) \longrightarrow (\pi_*\sO_X) \otimes \kappa(q) \xrightarrow{\ \ \varphi^0_q\ \ } H^0(X_q, \sO_{X_q}) \cong \kappa(q) .`}</MD>
        <p>
          The composition is surjective, hence <M>{String.raw`\varphi^0_q`}</M> is surjective, hence
          it is an isomorphism by the Cohomology and Base Change Theorem 28.1.6(i). Then by the
          Cohomology and Base Change Theorem 28.1.6(ii), <M>{String.raw`\pi_*\sO_X`}</M> is locally
          free, thus of rank 1. Perhaps use <C id="nakayamas-lemma">Nakayama&rsquo;s Lemma</C> to
          show that a map of invertible sheaves <M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M> that is an
          isomorphism on fibers over <C id="closed-point">closed points</C> points is necessarily an
          isomorphism of sheaves.
        </p>
      </Exercise>

      <Expand kind="widget" title="What 𝒪_Y → π∗𝒪_X is really measuring">
        <p>
          The condition <M>{String.raw`h^0(X_q, \sO_{X_q}) = 1`}</M> is a statement about one fibre
          at a time; being <M>{String.raw`\sO`}</M>-connected is a statement about sheaves on all of{' '}
          <M>{String.raw`Y`}</M>. Exercise 28.1.H turns the first into the second, and the machine
          that does the turning is Theorem 28.1.6. Try the examples below and watch which ones pass.
        </p>
        <OConnectedWidget />
      </Expand>

      <p>
        <RunIn>28.1.9. ⋆<em>Unimportant remark.</em></RunIn> This class of proper,{' '}
        <M>{String.raw`\sO`}</M>-connected morphisms is not preserved by arbitrary base change, and
        thus is not &ldquo;reasonable&rdquo; in the sense of <Ref to="/ch07#s7.1">§7.1.1</Ref>. But
        you can show that they are preserved by <em>flat</em> base change, using the fact that
        cohomology commutes with flat base change, Theorem 24.2.8. Furthermore, the conditions of
        Exercise 28.1.H behave well under base change, and Noetherian hypotheses can be removed from
        the Cohomology and Base Change Theorem 28.1.6 (at the expense of{' '}
        <C id="finite-presentation">finitely presented</C> hypotheses, see{' '}
        <Ref to="/ch28#n28.2.9">§28.2.9</Ref>), so the class of morphisms{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> that are proper, finitely presented, and flat, with
        geometrically connected and geometrically reduced fibers, <em>is</em>{' '}
        &ldquo;reasonable&rdquo; (and useful).
      </p>

      <p>
        <RunIn>28.1.10.</RunIn> We next address the following question. Suppose{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of schemes. Given an invertible sheaf{' '}
        <M>{String.raw`\sL`}</M> on <M>{String.raw`X`}</M>, we ask when it is the{' '}
        <C id="pullback-of-sheaves">pullback</C> of an invertible sheaf{' '}
        <M>{String.raw`\sM`}</M> on <M>{String.raw`Y`}</M>. For this to be true, we certainly need
        that <M>{String.raw`\sL`}</M> is trivial on the fibers. We will see that if{' '}
        <M>{String.raw`\pi`}</M> is a proper <M>{String.raw`\sO`}</M>-connected morphism of locally
        Noetherian schemes, then this often suffices. Given <M>{String.raw`\sL`}</M>, we recover{' '}
        <M>{String.raw`\sM`}</M> as <M>{String.raw`\pi_*\sL`}</M>; the fibers of{' '}
        <M>{String.raw`\sM`}</M> are one-dimensional, and glue together to form a line bundle. We now
        begin to make this precise.
      </p>

      <Exercise num="28.1.I">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a proper,{' '}
          <M>{String.raw`\sO`}</M>-connected morphism of locally Noetherian schemes. Show that if{' '}
          <M>{String.raw`\sM`}</M> is any invertible sheaf on <M>{String.raw`Y`}</M>, then the
          natural morphism <M>{String.raw`\sM \to \pi_*\pi^*\sM`}</M> is an isomorphism. In
          particular, we can recover <M>{String.raw`\sM`}</M> from <M>{String.raw`\pi^*\sM`}</M> by
          applying the <C id="pushforward">pushforward</C> <M>{String.raw`\pi_*`}</M>.
        </p>
      </Exercise>

      <Proposition num="28.1.11">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a <b>flat</b>, proper,{' '}
            <M>{String.raw`\sO`}</M>-connected morphism of locally Noetherian schemes. Suppose also
            that <M>{String.raw`Y`}</M> is reduced, and <M>{String.raw`\sL`}</M> is an invertible
            sheaf on <M>{String.raw`X`}</M> that is trivial on the fibers of{' '}
            <M>{String.raw`\pi`}</M> (i.e., <M>{String.raw`\sL_q`}</M> is a trivial invertible sheaf
            on <M>{String.raw`X_q`}</M> for all <M>{String.raw`q \in Y`}</M>). Then{' '}
            <M>{String.raw`\pi_*\sL`}</M> is an invertible sheaf on <M>{String.raw`Y`}</M> (call it{' '}
            <M>{String.raw`\sM`}</M>), and the natural map{' '}
            <M>{String.raw`\pi^*\sM \to \sL`}</M> is an isomorphism.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          By Grauert&rsquo;s Theorem 28.1.5, <M>{String.raw`\pi_*\sL`}</M> is locally free of rank 1
          (again, call it <M>{String.raw`\sM`}</M>), and{' '}
          <M>{String.raw`\sM \otimes_{\sO_Y} \kappa(q) \to H^0(X_q, \sL_q)`}</M> is an isomorphism.
          We have a natural map of invertible sheaves{' '}
          <M>{String.raw`\pi^*\sM = \pi^*\pi_*\sL \to \sL`}</M>. To show that it is an isomorphism,
          we need only show that it is surjective. (Do you see why? If <M>{String.raw`A`}</M> is a
          ring, and <M>{String.raw`\varphi \colon A \to A`}</M> is a surjection of{' '}
          <M>{String.raw`A`}</M>-modules, why is <M>{String.raw`\varphi`}</M> an isomorphism?) For
          this, it suffices to show that it is surjective on the fibers of{' '}
          <M>{String.raw`\pi`}</M>. (Do you see why? Hint: if the{' '}
          <C id="cokernel">cokernel</C> of the map is not 0, then it is not 0 above some point of{' '}
          <M>{String.raw`Y`}</M>.) But this follows from the hypotheses.
        </p>
      </Proof>

      <p>
        Proposition 28.1.11 has some pleasant consequences. For example, if you have two invertible
        sheaves <M>{String.raw`\mathscr{A}`}</M> and <M>{String.raw`\mathscr{B}`}</M> on{' '}
        <M>{String.raw`X`}</M> that are isomorphic on every fiber of <M>{String.raw`\pi`}</M>, then
        they differ by a pullback of an invertible sheaf on <M>{String.raw`Y`}</M>: just apply
        Proposition 28.1.11 to{' '}
        <M>{String.raw`\mathscr{A} \otimes \mathscr{B}^\vee`}</M>. But Proposition 28.1.11 has the
        unpleasant hypothesis that the target must be reduced. We can get rid of this hypothesis by
        replacing the use of Grauert&rsquo;s Theorem with the Cohomology and Base Change
        Theorem 28.1.6. We do this now.
      </p>

      <p>
        <RunIn>28.1.12. Projective bundles.</RunIn>
      </p>

      <Exercise num="28.1.J">
        <p>
          Let <M>{String.raw`X`}</M> be a locally Noetherian scheme, and let{' '}
          <M>{String.raw`\mathrm{pr}_1 \colon X \times \P^n \to X`}</M> be the projection onto the
          first factor. Suppose <M>{String.raw`\sL`}</M> is a line bundle on{' '}
          <M>{String.raw`X \times \P^n`}</M>, whose degree on every fiber of{' '}
          <M>{String.raw`\mathrm{pr}_1`}</M> is zero. Use the Cohomology and Base Change
          Theorem 28.1.6 to show that <M>{String.raw`(\mathrm{pr}_1)_*\sL`}</M> is an invertible
          sheaf on <M>{String.raw`X`}</M>. Use Nakayama&rsquo;s Lemma (in some guise) to show that
          the natural map{' '}
          <M>{String.raw`\mathrm{pr}_1^*((\mathrm{pr}_1)_*\sL) \to \sL`}</M> is an isomorphism.
        </p>
      </Exercise>

      <p>
        Your argument will apply just as well to the situation where{' '}
        <M>{String.raw`\mathrm{pr}_1 \colon X \times \P^n \to X`}</M> is replaced by a{' '}
        <C id="projective-bundle"><M>{String.raw`\P^n`}</M>-bundle</C> over <M>{String.raw`X`}</M>,{' '}
        <M>{String.raw`\mathrm{pr}_1 \colon Z \to X`}</M>; or by{' '}
        <M>{String.raw`\mathrm{pr}_1 \colon Z \to X`}</M> which is a smooth morphism whose geometric
        fibers are integral <C id="curve">curves</C> of genus 0.
      </p>

      <p>
        Furthermore, the locally Noetherian hypotheses can be removed, see{' '}
        <Ref to="/ch28#n28.2.9">§28.2.9</Ref>.
      </p>

      <Exercise num="28.1.K">
        <p>
          Suppose <M>{String.raw`X`}</M> is a connected Noetherian scheme. Show that{' '}
          <M>{String.raw`\Pic(X \times \P^n) \cong \Pic X \times \Z`}</M>. Hint: the map{' '}
          <M>{String.raw`\Pic X \times \Pic \P^n \to \Pic(X \times \P^n)`}</M> is given by{' '}
          <M>{String.raw`(\sL, \sO(m)) \mapsto \mathrm{pr}_1^*\sL \otimes \mathrm{pr}_2^*\sO(m)`}</M>,
          where <M>{String.raw`\mathrm{pr}_1 \colon X \times \P^n \to X`}</M> and{' '}
          <M>{String.raw`\mathrm{pr}_2 \colon X \times \P^n \to \P^n`}</M> are the projections from{' '}
          <M>{String.raw`X \times \P^n`}</M> to its factors. (The notation{' '}
          <M>{String.raw`\boxtimes`}</M> is often used for this construction, see{' '}
          <Ref to="/ch16#s16.4">§16.4.8</Ref>.)
        </p>
      </Exercise>

      <p>
        A very similar argument will show that if <M>{String.raw`Z`}</M> is a{' '}
        <M>{String.raw`\P^n`}</M>-bundle over <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`\Pic Z \cong \Pic X \times \Z`}</M>. You will undoubtedly also be able to
        figure out the right statement if <M>{String.raw`X`}</M> is not connected.
      </p>

      <Expand kind="widget" title="Splitting off the fibre direction">
        <p>
          Exercises 28.1.J and 28.1.K are one mechanism seen twice. A line bundle on{' '}
          <M>{String.raw`X \times \P^n`}</M> carries one integer of fibrewise information &mdash;
          its degree <M>{String.raw`m`}</M> on the fibres of{' '}
          <M>{String.raw`\mathrm{pr}_1`}</M>. Kill that integer and cohomology and base change hands
          you back a line bundle on <M>{String.raw`X`}</M>; keep it, and you have exactly the extra{' '}
          <M>{String.raw`\Z`}</M> factor of <M>{String.raw`\Pic`}</M>.
        </p>
        <PicProductWidget />
      </Expand>

      <p>
        <RunIn>28.1.13.</RunIn> <em>Remark.</em> As mentioned in{' '}
        <Ref to="/ch19#s19.10">§19.10.1</Ref>, the <C id="picard-group">Picard group</C> of a scheme
        often &ldquo;wants to be a scheme&rdquo;. You may be able to make this precise in the case
        of <M>{String.raw`\Pic \P^n_{\Z}`}</M>. In this case, the <em>scheme</em>{' '}
        <M>{String.raw`\Pic \P^n_{\Z}`}</M> is &ldquo;<M>{String.raw`\Z`}</M> copies of{' '}
        <M>{String.raw`\Spec \Z`}</M>&rdquo;, with the &ldquo;obvious&rdquo;{' '}
        <C id="group-scheme">group scheme</C> structure. Can you figure out what functor it{' '}
        <C id="representable-functor">represents</C>? Can you show that it represents this functor?
        This will require extending Exercise 28.1.K out of the Noetherian setting, using{' '}
        <Ref to="/ch28#n28.2.9">§28.2.9</Ref>.
      </p>

      <Exercise num="28.1.L">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
          <C id="projective-morphism">projective</C> flat morphism over a Noetherian integral
          scheme, all of whose <C id="geometric-point">geometric</C> fibers are isomorphic to{' '}
          <M>{String.raw`\P^n`}</M> (over the appropriate field). Show that{' '}
          <M>{String.raw`\pi`}</M> is a projective bundle if and only if there is an invertible sheaf{' '}
          <M>{String.raw`\sL`}</M> on <M>{String.raw`X`}</M> that restricts to{' '}
          <M>{String.raw`\sO(1)`}</M> on all the geometric fibers. (One direction is clear: if it is
          a projective bundle, then it has a <M>{String.raw`\sO(1)`}</M> which comes from the{' '}
          <C id="projectivization">projectivization</C>, see{' '}
          <Ref to="/ch17#n17.2.D">Exercise 17.2.D</Ref>. In the other direction, the candidate
          vector bundle is <M>{String.raw`\pi_*\sL`}</M>. Show that it is indeed a locally free sheaf
          of the desired rank. Show that its projectivization is indeed{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M>.)
        </p>
      </Exercise>

      <p>
        Caution: the map{' '}
        <M>{String.raw`\pi \colon \Proj \R[x,y,z]/(x^2+y^2+z^2) \to \Spec \R`}</M> shows that not
        every projective flat morphism over a Noetherian integral scheme, all of whose geometric
        fibers are isomorphic to <M>{String.raw`\P^n`}</M>, is necessarily a{' '}
        <M>{String.raw`\P^n`}</M>-bundle. However, <C id="tsens-theorem"><em>Tsen&rsquo;s
        Theorem</em></C> implies that <em>if the target is a smooth curve over an{' '}
        <C id="algebraically-closed-field">algebraically closed field</C></em>, then the morphism{' '}
        <em>is</em> a <M>{String.raw`\P^n`}</M>-bundle (see <Cite k="GS" at="Thm. 6.2.8" />).
        Example 18.4.5 shows that &ldquo;curve&rdquo; cannot be replaced by
        &ldquo;5-fold&rdquo; in this statement &mdash; the &ldquo;universal smooth plane conic&rdquo;
        is not a <M>{String.raw`\P^1`}</M>-bundle over the parameter space{' '}
        <M>{String.raw`U \subset \P^5`}</M> of smooth plane conics. If you wish, you can extend
        Example 18.4.5 to show that &ldquo;curve&rdquo; cannot even be replaced by
        &ldquo;surface&rdquo;. (Just replace the <M>{String.raw`\P^5`}</M> of all conics with a
        generally chosen <M>{String.raw`\P^2`}</M> of conics &mdash; but then figure out what goes
        wrong if you try to replace it with a generally chosen <M>{String.raw`\P^1`}</M> of conics.)
      </p>

      <Exercise num="28.1.M">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is the projectivization of a vector bundle{' '}
          <M>{String.raw`\sF`}</M> over a locally Noetherian scheme (i.e.,{' '}
          <M>{String.raw`X \cong \mathit{Proj}\, \Sym^\bullet \sF`}</M>). Recall from{' '}
          <Ref to="/ch17#s17.2">§17.2.3</Ref> that for any invertible sheaf{' '}
          <M>{String.raw`\sL`}</M> on <M>{String.raw`Y`}</M>,{' '}
          <M>{String.raw`X \cong \mathit{Proj}\, \Sym^\bullet(\sF \otimes \sL))`}</M>. Show that
          these are the only ways in which it is the projectivization of a vector bundle. (Hint:
          recover <M>{String.raw`\sF`}</M> by pushing forward{' '}
          <M>{String.raw`\sO(1)`}</M>.)
        </p>
      </Exercise>

      <p>
        <RunIn>28.1.14. The Hodge bundle.</RunIn>
      </p>

      <Exercise num="28.1.N" title="the Hodge bundle">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a flat proper morphism of locally
          Noetherian schemes, and the fibers of <M>{String.raw`\pi`}</M> are{' '}
          <C id="regular-scheme">regular</C> <C id="irreducible-scheme">irreducible</C> curves of
          genus <M>{String.raw`g`}</M>. Show that{' '}
          <C id="sheaf-of-differentials"><M>{String.raw`\pi_*\Omega_{X/Y}`}</M></C> is a locally free
          sheaf on <M>{String.raw`Y`}</M> of rank <M>{String.raw`g`}</M>, and that the construction
          of <M>{String.raw`\pi`}</M> commutes with base change: given a Cartesian square
        </p>
        <EqTag tag="28.1.14.1">{String.raw`\begin{array}{ccc}
X' & \xrightarrow{\ \ \psi'\ \ } & X \\[2pt]
{\scriptstyle \pi'}\big\downarrow & & \big\downarrow{\scriptstyle \pi} \\[2pt]
Y' & \xrightarrow{\ \ \psi\ \ } & Y,
\end{array}`}</EqTag>
        <p>there is a canonical isomorphism</p>
        <MD>{String.raw`\left( \pi'_* \Omega_{X'/Y'} \right) \cong \psi^* \left( \pi_* \Omega_{X/Y} \right).`}</MD>
        <p>
          (The locally free sheaf <M>{String.raw`\pi_*\Omega_{X/Y}`}</M> is called the{' '}
          <C id="hodge-bundle"><b>Hodge bundle</b></C>.) Hint: use the Cohomology and Base Change
          Theorem 28.1.6 twice, once with <M>{String.raw`p = 2`}</M>, and once with{' '}
          <M>{String.raw`p = 1`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Gluing H⁰(Ω) into a bundle">
        <p>
          The Hodge bundle is the happy case: nothing jumps. Every fibre of a family of genus{' '}
          <M>{String.raw`g`}</M> curves has{' '}
          <M>{String.raw`h^0(\Omega) = g`}</M>, <M>{String.raw`h^1(\Omega) = 1`}</M>,{' '}
          <M>{String.raw`h^2(\Omega) = 0`}</M>, all constant. Feeding{' '}
          <M>{String.raw`p = 2`}</M> into Theorem 28.1.6 makes <M>{String.raw`\varphi^1`}</M> an
          isomorphism, and then <M>{String.raw`p = 1`}</M> makes{' '}
          <M>{String.raw`\varphi^0`}</M> an isomorphism and{' '}
          <M>{String.raw`\pi_*\Omega_{X/Y}`}</M> locally free. Turn the genus dial and watch the
          rank of the bundle follow.
        </p>
        <HodgeBundleWidget />
      </Expand>
    </Section>
  )
}
