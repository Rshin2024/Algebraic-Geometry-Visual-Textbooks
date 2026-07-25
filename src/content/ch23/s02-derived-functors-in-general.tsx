import {
  Section, M, MD, EqTag, C, Expand, Exercise, Definition, Theorem, Corollary, Proof,
  Remark, Env, RunIn, Stars, Cite, Ref,
} from '@/ui'
import { ProjectiveLiftWidget, DivisibleInjectiveWidget, DeltaFunctorLadderWidget } from './widgets'

export default function S23_2() {
  return (
    <Section num="23.2" title="Derived functors in general">
      <p>
        <RunIn>23.2.1. Projective resolutions.</RunIn> We used very little about free modules in the
        above construction of Tor — in fact we used only that free modules are{' '}
        <strong><C id="projective-module">projective</C></strong>, i.e., those modules{' '}
        <M>{String.raw`P`}</M> such that for any surjection{' '}
        <M>{String.raw`M \onto N`}</M>, it is possible to lift any morphism{' '}
        <M>{String.raw`P \to N`}</M> to <M>{String.raw`P \to M`}</M>:
      </p>

      <EqTag tag="23.2.1.1">{String.raw`\begin{array}{ccc}
 & & P \\
 & \overset{\text{exists}}{\swarrow} & \big\downarrow \\
M & \onto & N
\end{array}`}</EqTag>

      <p>
        (As noted in <Ref to="/ch23#s23.1">§23.1</Ref>, this uses the axiom of choice.) Equivalently,{' '}
        <M>{String.raw`\Hom(P, \cdot)`}</M> is an <C id="exact-functor">exact functor</C> (recall
        that <M>{String.raw`\Hom(Q, \cdot)`}</M> is always{' '}
        <C id="left-exact-functor">left-exact</C> for any <M>{String.raw`Q`}</M>). More generally,
        the same idea yields the definition of a{' '}
        <strong>projective object in any <C id="abelian-category">abelian category</C></strong>.
        Hence by following through our entire argument with projective modules replacing free modules
        throughout, (i) we can compute <M>{String.raw`\Tor^A_i(M, N)`}</M> by taking any projective
        resolution of <M>{String.raw`N`}</M>, and (ii) <M>{String.raw`\Tor^A_i(M, N) = 0`}</M> for
        any projective <M>{String.raw`A`}</M>-module <M>{String.raw`N`}</M>.
      </p>

      <Expand kind="widget" title="Try to fill in the dotted arrow">
        <p>
          The dotted arrow of (23.2.1.1) is the entire content of projectivity, and whether it can be
          drawn is decided by an utterly concrete calculation. Test it on{' '}
          <M>{String.raw`\Z \onto \Z/n`}</M>: for a free module you lift generator by generator,
          which is why free modules are projective (and where the Axiom of Choice enters); for a
          cyclic torsion module every nonzero map is an obstruction.
        </p>
        <ProjectiveLiftWidget />
      </Expand>

      <Exercise num="23.2.A">
        <p>
          Show that an object <M>{String.raw`P`}</M> is projective if and only if every short exact
          sequence <M>{String.raw`0 \to Q \to R \to P \to 0`}</M> splits. Hence show that an{' '}
          <M>{String.raw`A`}</M>-module <M>{String.raw`P`}</M> is projective if and only if{' '}
          <M>{String.raw`P`}</M> is a direct summand of a free module.
        </p>
      </Exercise>

      <Exercise num="23.2.B">
        <p>
          Show that projective modules are flat. Hint: Exercise 23.2.A. Be careful if you want to use
          Exercise 23.1.D; see Caution 23.1.3. (In fact, finitely generated projective modules over{' '}
          <C id="local-ring">local rings</C> are even free, see Remark 24.4.6.)
        </p>
      </Exercise>

      <Definition num="23.2.2" title="Derived functors">
        <p>
          The above description was low-tech, but immediately generalizes drastically. All we are
          using is that <M>{String.raw`M \otimes_A \cdot`}</M> is a right-exact functor, and that for
          any <M>{String.raw`A`}</M>-module <M>{String.raw`N`}</M>, we can find a surjection{' '}
          <M>{String.raw`P \onto N`}</M> from a projective module. In general, if{' '}
          <M>{String.raw`F`}</M> is <em>any</em> right-exact covariant functor from the category of{' '}
          <M>{String.raw`A`}</M>-modules to any abelian category, this construction will define a
          sequence of functors <M>{String.raw`L_iF`}</M> such that{' '}
          <M>{String.raw`L_0F = F`}</M> and the <M>{String.raw`L_iF`}</M>&rsquo;s give a long exact
          sequence. We can make this more general still. We say that an abelian category{' '}
          <strong><C id="enough-projectives">has enough projectives</C></strong> if for any object{' '}
          <M>{String.raw`N`}</M> there is a surjection onto it from a projective object. Then if{' '}
          <M>{String.raw`F`}</M> is any right-exact covariant functor from an abelian category with
          enough projectives to any abelian category, then we can define the{' '}
          <strong>left derived functors</strong> to <M>{String.raw`F`}</M>, denoted{' '}
          <M>{String.raw`L_iF`}</M> (<M>{String.raw`i \geq 0`}</M>). You should reread{' '}
          <Ref to="/ch23#s23.1">§23.1</Ref> and see that throughout we only use the fact we have a
          projective resolution (repeatedly lifting maps as in (23.2.1.1)), as well as the fact that{' '}
          <M>{String.raw`F`}</M> sends products to products (a consequence of additivity of the
          functor, see <Ref to="/ch01#n1.6.2">Remark 1.6.2</Ref>) to show that{' '}
          <M>{String.raw`F`}</M> applied to (23.1.2.1) preserves the exactness of the columns.
        </p>
      </Definition>

      <Exercise num="23.2.C">
        <p>
          The notion of an <strong><C id="injective-object">injective object</C></strong> in an
          abelian category is dual to the notion of a projective object.
        </p>
        <p>(a) State precisely the definition of an injective object.</p>
        <p>
          (b) Define derived functors for (i) covariant left-exact functors (these are called{' '}
          <strong>right derived functors</strong>), (ii){' '}
          <C id="contravariant-functor">contravariant</C> left-exact functors (also called{' '}
          <strong>right derived functors</strong>), and (iii) contravariant right-exact functors
          (these are called <strong>left derived functors</strong>), making explicit the necessary
          assumptions of the category having enough injectives or projectives.
        </p>
      </Exercise>

      <Env kind="notation" num="23.2.3">
        <p>
          Recall from Definition 23.2.2 that if <M>{String.raw`F`}</M> is a right-exact functor, its
          (left) derived functors are denoted <M>{String.raw`L_iF`}</M> (
          <M>{String.raw`i \geq 0`}</M>, with <M>{String.raw`L_0F = F`}</M>). Similarly, if{' '}
          <M>{String.raw`F`}</M> is a left-exact functor, its (right-) derived functors are denoted{' '}
          <M>{String.raw`R^iF`}</M>. The <M>{String.raw`i`}</M> is a superscript, to indicate that
          the long exact sequence is &ldquo;ascending in <M>{String.raw`i`}</M>&rdquo;.
        </p>
      </Env>

      <p><RunIn>23.2.4. The <M>{String.raw`\Ext`}</M> functors.</RunIn></p>

      <Exercise num="23.2.D" title="easy exercise and definition: Ext functors for A-modules, first version">
        <p>
          As <M>{String.raw`\Hom(\cdot, N)`}</M> is a contravariant left-exact functor in{' '}
          <M>{String.raw`\mathit{Mod}_A`}</M>, which has enough projectives, define{' '}
          <C id="ext-functor"><M>{String.raw`\Ext^i_A(M, N)`}</M></C> as the{' '}
          <M>{String.raw`i`}</M>th right derived functor of{' '}
          <M>{String.raw`\Hom(\cdot, N)`}</M>, applied to <M>{String.raw`M`}</M>. State the
          corresponding long exact sequence for <M>{String.raw`\Ext`}</M>-modules.
        </p>
      </Exercise>

      <Exercise num="23.2.E" title="easy exercise and definition: Ext functors for A-modules, second version">
        <p>
          The category <M>{String.raw`\mathit{Mod}_A`}</M> has{' '}
          <C id="enough-injectives">enough injectives</C> (see §23.2.5). As{' '}
          <M>{String.raw`\Hom(M, \cdot)`}</M> is a covariant left-exact functor in{' '}
          <M>{String.raw`\mathit{Mod}_A`}</M>, define <M>{String.raw`\Ext^i_A(M, N)`}</M> as the{' '}
          <M>{String.raw`i`}</M>th right derived functor of{' '}
          <M>{String.raw`\Hom(M, \cdot)`}</M>, applied to <M>{String.raw`N`}</M>. State the
          corresponding long exact sequence for <M>{String.raw`\Ext`}</M>-modules.
        </p>
      </Exercise>

      <p>
        We seem to have a problem with the previous two exercises: we have defined{' '}
        <M>{String.raw`\Ext^i(M, N)`}</M> twice, and we have two different long exact sequences!
        Fortunately, these two definitions of <M>{String.raw`\Ext`}</M> agree (see
        Exercise 23.3.B), and two long exact sequences for <M>{String.raw`\Ext`}</M> are better than
        one.
      </p>

      <Exercise num="23.2.F" title="easy">
        <p>
          Use the definition of <M>{String.raw`\Ext`}</M> in Exercise 23.2.D to show that if{' '}
          <M>{String.raw`A`}</M> is a Noetherian ring, and <M>{String.raw`M`}</M> and{' '}
          <M>{String.raw`N`}</M> are finitely generated <M>{String.raw`A`}</M>-modules, then{' '}
          <M>{String.raw`\Ext^i_A(M, N)`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module.
        </p>
      </Exercise>

      <p>
        <M>{String.raw`\Ext`}</M>-functors (for sheaves) will play a key role in the proof of{' '}
        <C id="serre-duality">Serre duality</C>, see <Ref to="/ch30#s30.2">§30.2</Ref>.
      </p>

      <p>
        <RunIn>
          23.2.5. <Stars n={1} />The category of <M>{String.raw`A`}</M>-modules has enough
          injectives.
        </RunIn>{' '}
        We will need the fact that <M>{String.raw`\mathit{Mod}_A`}</M> has enough injectives, but the
        details of the proof won&rsquo;t come up again, so feel free to skip this discussion.
      </p>

      <Exercise num="23.2.G">
        <p>
          Suppose <M>{String.raw`Q`}</M> is an <M>{String.raw`A`}</M>-module, such that for every{' '}
          <C id="ideal">ideal</C> <M>{String.raw`I \subset A`}</M>, every{' '}
          <C id="homomorphism">homomorphism</C> <M>{String.raw`I \to Q`}</M> extends to{' '}
          <M>{String.raw`A \to Q`}</M>. Show that <M>{String.raw`Q`}</M> is an injective{' '}
          <M>{String.raw`A`}</M>-module. Hint: suppose <M>{String.raw`N \subset M`}</M> is an
          inclusion of <M>{String.raw`A`}</M>-modules, and we are given{' '}
          <M>{String.raw`\beta\colon N \to Q`}</M>. We wish to show that{' '}
          <M>{String.raw`\beta`}</M> extends to <M>{String.raw`M \to Q`}</M>. Use the Axiom of Choice
          to show that among those <M>{String.raw`A`}</M>-modules <M>{String.raw`N'`}</M> with{' '}
          <M>{String.raw`N \subset N' \subset M`}</M>, such that <M>{String.raw`\beta`}</M> extends
          to <M>{String.raw`N'`}</M>, there is a maximal one. If this <M>{String.raw`N'`}</M> is not{' '}
          <M>{String.raw`M`}</M>, give an extension of <M>{String.raw`\beta`}</M> to{' '}
          <M>{String.raw`N' + Am`}</M>, where <M>{String.raw`m \in M \setminus N'`}</M>, obtaining a
          contradiction.
        </p>
      </Exercise>

      <Exercise num="23.2.H" title="easy, using the Axiom of Choice, in the guise of Zorn’s Lemma">
        <p>
          Show that a <M>{String.raw`\Z`}</M>-module (i.e.,{' '}
          <C id="abelian-group">abelian group</C>) <M>{String.raw`Q`}</M> is injective if and only if
          it is <strong><C id="divisible-group">divisible</C></strong> (i.e., for every{' '}
          <M>{String.raw`q \in Q`}</M> and <M>{String.raw`n \in \Z^{\neq 0}`}</M>, there is{' '}
          <M>{String.raw`q' \in Q`}</M> with <M>{String.raw`nq' = q`}</M>). Hence show that any
          quotient of an injective <M>{String.raw`\Z`}</M>-module is also injective.
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn the divisibility crank">
        <p>
          Injectivity looks abstract and divisibility looks like arithmetic, and Exercise 23.2.H says
          they are the same thing for abelian groups. The test has exactly one moving part: pick a
          group, pick <M>{String.raw`n`}</M>, and ask whether every element can be divided by{' '}
          <M>{String.raw`n`}</M> inside the group.
        </p>
        <DivisibleInjectiveWidget />
      </Expand>

      <Exercise num="23.2.I">
        <p>
          Show that the category of <M>{String.raw`\Z`}</M>-modules{' '}
          <M>{String.raw`\mathit{Mod}_{\Z} = \mathit{Ab}`}</M> has enough injectives. (Hint: if{' '}
          <M>{String.raw`M`}</M> is a <M>{String.raw`\Z`}</M>-module, then write it as the quotient
          of a free <M>{String.raw`\Z`}</M>-module <M>{String.raw`F`}</M> by some{' '}
          <M>{String.raw`K`}</M>. Show that <M>{String.raw`M`}</M> is contained in the divisible
          group <M>{String.raw`(F \otimes_{\Z} \Q)/K`}</M>.)
        </p>
      </Exercise>

      <Exercise num="23.2.J">
        <p>
          Suppose <M>{String.raw`Q`}</M> is an injective <M>{String.raw`\Z`}</M>-module, and{' '}
          <M>{String.raw`A`}</M> is a <C id="ring">ring</C>. Show that{' '}
          <M>{String.raw`\Hom_{\Z}(A, Q)`}</M> is an injective <M>{String.raw`A`}</M>-module. Hint:
          First describe the <M>{String.raw`A`}</M>-module structure on{' '}
          <M>{String.raw`\Hom_{\Z}(A, Q)`}</M>. You will only use the fact that{' '}
          <M>{String.raw`\Z`}</M> is a ring, and that <M>{String.raw`A`}</M> is an{' '}
          <C id="algebra-over-a-ring">algebra</C> over that ring.
        </p>
      </Exercise>

      <Exercise num="23.2.K">
        <p>
          Show that <M>{String.raw`\mathit{Mod}_A`}</M> has enough injectives. Hint: suppose{' '}
          <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module. By Exercise 23.2.I, we can find
          an inclusion <em>of <M>{String.raw`\Z`}</M>-modules</em>{' '}
          <M>{String.raw`M \into Q`}</M> where <M>{String.raw`Q`}</M> is an injective{' '}
          <em><M>{String.raw`\Z`}</M>-module</em>. Describe a sequence of inclusions of{' '}
          <M>{String.raw`A`}</M>-modules
        </p>
        <MD>{String.raw`M \into \Hom_{\Z}(A, M) \into \Hom_{\Z}(A, Q).`}</MD>
        <p>
          (The <M>{String.raw`A`}</M>-module structure on{' '}
          <M>{String.raw`\Hom_{\Z}(A, M)`}</M> is via the <M>{String.raw`A`}</M>-action on the left
          argument <M>{String.raw`A`}</M>, not via the <M>{String.raw`A`}</M>-action on the right
          argument <M>{String.raw`M`}</M>.) The right term is injective by the previous
          Exercise 23.2.J.
        </p>
      </Exercise>

      <p>
        <RunIn>
          23.2.6. <Stars n={1} />Universal <M>{String.raw`\delta`}</M>-functors.
        </RunIn>
      </p>

      <p>
        (This discussion is best skipped on a first reading; you should move directly to{' '}
        <Ref to="/ch23#s23.3">§23.3</Ref>.) We now describe a more general variant of derived
        functors, as you may use them in the discussion of Serre duality in{' '}
        <Ref to="/ch30">Chapter 30</Ref>. The advantage of the notion of universal{' '}
        <M>{String.raw`\delta`}</M>-functor is that we can apply it even in cases where{' '}
        <M>{String.raw`\mathscr{A}`}</M> does not have enough injectives.
      </p>

      <p>
        Abstracting key properties of derived functors, we define the data of a (cohomological){' '}
        <M>{String.raw`\delta`}</M>-functor, from an abelian category{' '}
        <M>{String.raw`\mathscr{A}`}</M> to another abelian category{' '}
        <M>{String.raw`\mathscr{B}`}</M>. A{' '}
        <strong><C id="delta-functor"><M>{String.raw`\delta`}</M>-functor</C></strong> is a
        collection of <C id="additive-functor">additive functors</C>{' '}
        <M>{String.raw`T^i\colon \mathscr{A} \to \mathscr{B}`}</M> (where{' '}
        <M>{String.raw`T^i`}</M> is taken to be <M>{String.raw`0`}</M> if{' '}
        <M>{String.raw`i < 0`}</M>), along with morphisms{' '}
        <M>{String.raw`\delta^i\colon T^i(A'') \to T^{i+1}(A')`}</M> for each short exact sequence
      </p>

      <EqTag tag="23.2.6.1">{String.raw`0 \to A' \to A \to A'' \to 0`}</EqTag>

      <p>
        in <M>{String.raw`\mathscr{A}`}</M>, satisfying two properties:
      </p>

      <div className="ml-5 space-y-2">
        <p>
          (i) <em>(short exact sequences yield long exact sequences)</em> For each short exact
          sequence (23.2.6.1), the sequence
        </p>
        <MD>{String.raw`\cdots \longrightarrow T^{i-1}(A'') \xrightarrow{\ \delta^{i-1}\ } T^i(A') \longrightarrow T^i(A) \longrightarrow T^i(A'') \xrightarrow{\ \delta^i\ } T^{i+1}(A') \longrightarrow \cdots`}</MD>
        <p>
          (where the unlabeled maps come from the covariance of the <M>{String.raw`T^i`}</M>) is
          exact. In particular, <M>{String.raw`T^0`}</M> is left-exact.
        </p>
        <p>
          (ii) <em>(functoriality of (i))</em> For each morphism of short exact sequences in{' '}
          <M>{String.raw`\mathscr{A}`}</M>
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
0 & \longrightarrow & a' & \longrightarrow & a & \longrightarrow & a'' & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
0 & \longrightarrow & A' & \longrightarrow & A & \longrightarrow & A'' & \longrightarrow & 0
\end{array}`}</MD>
        <p>
          (where the squares commute), the <M>{String.raw`\delta^i`}</M>&rsquo;s give a commutative
          diagram
        </p>
        <MD>{String.raw`\begin{array}{ccc}
T^i(a'') & \xrightarrow{\ \delta^i\ } & T^{i+1}(a') \\
\big\downarrow & & \big\downarrow \\
T^i(A'') & \xrightarrow{\ \delta^i\ } & T^{i+1}(A')
\end{array}`}</MD>
        <p>
          (where the vertical arrows come from the covariance of <M>{String.raw`T^i`}</M> and{' '}
          <M>{String.raw`T^{i+1}`}</M>).
        </p>
      </div>

      <Expand kind="widget" title="The crank and the bolt">
        <p>
          A <M>{String.raw`\delta`}</M>-functor is defined by exactly two demands, and both are
          mechanical. Property (i) is the crank: every short exact sequence must produce one
          unending exact sequence, with <M>{String.raw`\delta`}</M> as the tooth that lifts you a
          degree. Property (ii) is the bolt that stops the machine from rattling: everything must be
          natural, including the <M>{String.raw`\delta`}</M> squares.
        </p>
        <DeltaFunctorLadderWidget />
      </Expand>

      <p>
        Derived functor cohomology is clearly an example of a <M>{String.raw`\delta`}</M>-functor;{' '}
        <C id="cech-cohomology">Čech cohomology</C> of sheaves on{' '}
        <C id="quasicompact">quasicompact</C> <C id="separated">separated</C>{' '}
        <C id="scheme">schemes</C> is another. (You can make these statements precise if you wish.)
      </p>

      <Exercise num="23.2.L">
        <p>
          Figure out the right definition of{' '}
          <strong>morphism of <M>{String.raw`\delta`}</M>-functors</strong>{' '}
          <M>{String.raw`\mathscr{A} \to \mathscr{B}`}</M>. (It should then be clear that the{' '}
          <M>{String.raw`\delta`}</M>-functors from <M>{String.raw`\mathscr{A}`}</M> to{' '}
          <M>{String.raw`\mathscr{B}`}</M> form a <C id="category">category</C>.)
        </p>
      </Exercise>

      <Definition num="23.2.7">
        <p>
          A (cohomological) <M>{String.raw`\delta`}</M>-functor{' '}
          <M>{String.raw`(T^i, \delta^i)`}</M> is{' '}
          <strong><C id="universal-delta-functor">universal</C></strong> if for any other{' '}
          <M>{String.raw`\delta`}</M>-functor <M>{String.raw`(T'^i, \delta'^i)`}</M>, and any{' '}
          <C id="natural-transformation">natural transformation</C> of functors{' '}
          <M>{String.raw`\alpha\colon T^0 \to T'^0`}</M>, there is a unique morphism of{' '}
          <M>{String.raw`\delta`}</M>-functors{' '}
          <M>{String.raw`(T^i, \delta^i) \to (T'^i, \delta'^i)`}</M> extending{' '}
          <M>{String.raw`\alpha`}</M>. By <C id="universal-property">universal property</C> nonsense
          (and Exercise 23.2.L), given any covariant left-exact functor{' '}
          <M>{String.raw`F\colon \mathscr{A} \to \mathscr{B}`}</M>, there is at most one universal{' '}
          <M>{String.raw`\delta`}</M>-functor <M>{String.raw`(T^i, \delta^i)`}</M> extending{' '}
          <M>{String.raw`F`}</M> (i.e., with a natural isomorphism{' '}
          <M>{String.raw`T^0 \cong F`}</M>). The key fact about universal{' '}
          <M>{String.raw`\delta`}</M>-functors is the following.
        </p>
      </Definition>

      <Theorem num="23.2.8">
        <p>
          Suppose <M>{String.raw`(T^i, \delta^i)`}</M> is a covariant{' '}
          <M>{String.raw`\delta`}</M>-functor from <M>{String.raw`\mathscr{A}`}</M> to{' '}
          <M>{String.raw`\mathscr{B}`}</M>, and for all{' '}
          <M>{String.raw`A \in \mathscr{A}`}</M>, there exists a{' '}
          <C id="monomorphism">monomorphism</C> <M>{String.raw`A \to J`}</M> with{' '}
          <M>{String.raw`T^i J = 0`}</M> for all <M>{String.raw`i > 0`}</M>. Then{' '}
          <M>{String.raw`(T^i, \delta^i)`}</M> is universal.
        </p>
      </Theorem>

      <Exercise num="23.2.M" star={2}>
        <p>
          Prove Theorem 23.2.8. Partial hint: motivated by Corollary 23.2.10 below, follow our
          discussion of derived functors. Better hint (because this exercise is hard): follow the
          hints in <Cite k="Weib" at="Exercise 2.4.5" />, or follow the proof of{' '}
          <Cite k="Lan" at="Ch. XX, Thm. 7.1" />.
        </p>
      </Exercise>

      <Remark num="23.2.9">
        <p>
          An additive functor <M>{String.raw`F\colon \mathscr{A} \to \mathscr{B}`}</M> is said to be{' '}
          <strong><C id="effaceable-functor">effaceable</C></strong> if for every{' '}
          <M>{String.raw`A \in \mathscr{A}`}</M>, there is a monomorphism{' '}
          <M>{String.raw`A \to J`}</M> with <M>{String.raw`F(J) = 0`}</M>. The hypotheses of
          Theorem 23.2.8 can be weakened to require only that <M>{String.raw`T^i`}</M> is effaceable
          for each <M>{String.raw`i > 0`}</M>, and you are welcome to prove that instead. (Indeed,{' '}
          <Cite k="Weib" at="Exercise 2.4.5" />, <Cite k="Lan" at="Ch. XX, Thm. 7.1" />, and the
          original source <Cite k="Gr1" at="II.2.2.1" /> deal with this case.) We give the statement
          of Theorem 23.2.8 for simplicity, as we will only use this version.
        </p>
      </Remark>

      <Corollary num="23.2.10">
        <p>
          If <M>{String.raw`\mathscr{A}`}</M> has enough injectives, and <M>{String.raw`F`}</M> is a
          left-exact covariant functor <M>{String.raw`\mathscr{A} \to \mathscr{B}`}</M>, then the{' '}
          <M>{String.raw`R^iF`}</M> (with the <M>{String.raw`\delta^i`}</M> that accompany them) form
          a universal <M>{String.raw`\delta`}</M>-functor.
        </p>
      </Corollary>

      <Proof>
        <p>
          Each element of <M>{String.raw`\mathscr{A}`}</M> admits a monomorphism into an injective
          element; this is just the definition of &ldquo;enough injectives&rdquo; (Exercise 23.2.C).
          Higher derived functors of an injective elements <M>{String.raw`I`}</M> are always{' '}
          <M>{String.raw`0`}</M>: just compute the higher derived functor by taking the injective
          resolution of <M>{String.raw`I`}</M> &ldquo;by itself&rdquo;.
        </p>
      </Proof>
    </Section>
  )
}
