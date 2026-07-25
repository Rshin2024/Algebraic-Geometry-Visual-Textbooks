import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, RunIn, Stars, Ref,
} from '@/ui'
import { SpectralPageWidget, CartanEilenbergWidget } from './widgets'

export default function S23_3() {
  return (
    <Section num="23.3" title="Derived functors and spectral sequences">
      <p>
        A number of useful facts can be easily proved using{' '}
        <C id="spectral-sequence">spectral sequences</C>. By doing these exercises, you will lose any
        fear of spectral sequence arguments in similar situations, as you will realize they are all
        the same.
      </p>

      <p>
        Before you read this section, you should read <Ref to="/ch01#s1.7">§1.7</Ref> on spectral
        sequences.
      </p>

      <p><RunIn>23.3.1. Symmetry of <M>{String.raw`\Tor`}</M>.</RunIn></p>

      <Exercise num="23.3.A" title="symmetry of Tor">
        <p>
          Show that there is an isomorphism{' '}
          <M>{String.raw`\Tor^A_i(M, N) \cong \Tor^A_i(N, M)`}</M>. (Hint: take a free resolution of{' '}
          <M>{String.raw`M`}</M> and a free resolution of <M>{String.raw`N`}</M>. Take their
          &ldquo;product&rdquo; to somehow produce a{' '}
          <C id="double-complex">double complex</C>. Use both orientations of the obvious spectral
          sequence and see what you get.)
        </p>
      </Exercise>

      <p>On a related note:</p>

      <Exercise num="23.3.B">
        <p>
          Show that the two definitions of <M>{String.raw`\Ext^i(M, N)`}</M> given in
          Exercises 23.2.D and 23.2.E agree.
        </p>
      </Exercise>

      <p>
        <RunIn>23.3.2. Derived functors can be computed using acyclic resolutions.</RunIn> Suppose{' '}
        <M>{String.raw`F\colon \mathscr{A} \to \mathscr{B}`}</M> is a right-exact additive functor of
        abelian categories, and that <M>{String.raw`\mathscr{A}`}</M> has enough projectives. (In
        other words, the hypotheses ensure the existence of left derived functors of{' '}
        <M>{String.raw`F`}</M>. Analogous facts will hold with the other types of derived functors,
        Exercise 23.2.C(b).) We say that <M>{String.raw`A \in \mathscr{A}`}</M> is{' '}
        <M>{String.raw`F`}</M>-<strong><C id="acyclic-object">acyclic</C></strong> (or just{' '}
        <strong>acyclic</strong> if the <M>{String.raw`F`}</M> is clear from context) if{' '}
        <M>{String.raw`L_iF\, A = 0`}</M> for <M>{String.raw`i > 0`}</M>.
      </p>

      <p>
        The following exercise is a good opportunity to learn a useful trick (Hint 23.3.3).
      </p>

      <Exercise num="23.3.C">
        <p>
          Show that you can also compute the derived functors of an objects{' '}
          <M>{String.raw`B`}</M> of <M>{String.raw`\mathscr{A}`}</M> using{' '}
          <strong>acyclic resolutions</strong> (not just projective resolutions), i.e., by taking a
          resolution
        </p>
        <MD>{String.raw`\cdots \longrightarrow A_2 \longrightarrow A_1 \longrightarrow A_0 \longrightarrow B \longrightarrow 0`}</MD>
        <p>
          by <M>{String.raw`F`}</M>-acyclic objects <M>{String.raw`A_i`}</M>, truncating, applying{' '}
          <M>{String.raw`F`}</M>, and taking homology. Hence{' '}
          <M>{String.raw`\Tor_i(M, N)`}</M> can be computed with a flat resolution of{' '}
          <M>{String.raw`M`}</M> or <M>{String.raw`N`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>
          23.3.3. <em>Hint for Exercise 23.3.C (and a useful trick: building a &ldquo;projective
          resolution of a complex&rdquo;)</em>.
        </RunIn>{' '}
        Show that you can construct a double complex
      </p>

      <EqTag tag="23.3.3.1">{String.raw`\begin{array}{ccccccccccc}
 & & \vdots & & \vdots & & \vdots & & \vdots & & \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & P_{2,1} & \longrightarrow & P_{1,1} & \longrightarrow & P_{0,1} & \longrightarrow & P_1 & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & P_{2,0} & \longrightarrow & P_{1,0} & \longrightarrow & P_{0,0} & \longrightarrow & P_0 & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & A_2 & \longrightarrow & A_1 & \longrightarrow & A_0 & \longrightarrow & B & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
 & & 0 & & 0 & & 0 & & 0 & &
\end{array}`}</EqTag>

      <p>
        where the rows and columns are exact and the <M>{String.raw`P_?`}</M>&rsquo;s are projective.
        Do this by constructing the <M>{String.raw`P_?`}</M>&rsquo;s inductively from the bottom
        right. Remove the bottom row, and the right-most nonzero column, and then apply{' '}
        <M>{String.raw`F`}</M>, to obtain a new double complex. Use a spectral sequence argument to
        show that (i) the double complex has homology equal to <M>{String.raw`L_iF\, B`}</M>, and
        (ii) the homology of the double complex agrees with the construction given in the statement
        of the exercise. If this is too confusing, read more about the Cartan-Eilenberg resolution
        below.
      </p>

      <p>
        <RunIn>23.3.4. The Grothendieck composition-of-functors spectral sequence.</RunIn>
      </p>

      <p>
        Suppose <M>{String.raw`\mathscr{A}`}</M>, <M>{String.raw`\mathscr{B}`}</M>, and{' '}
        <M>{String.raw`\mathscr{C}`}</M> are abelian categories,{' '}
        <M>{String.raw`F\colon \mathscr{A} \to \mathscr{B}`}</M> and{' '}
        <M>{String.raw`G\colon \mathscr{B} \to \mathscr{C}`}</M> are a left-exact additive covariant
        functors, and <M>{String.raw`\mathscr{A}`}</M> and <M>{String.raw`\mathscr{B}`}</M> have
        enough injectives. Thus right derived functors of <M>{String.raw`F`}</M>,{' '}
        <M>{String.raw`G`}</M>, and <M>{String.raw`G \circ F`}</M> exist. A reasonable question is:
        how are they related?
      </p>

      <Theorem num="23.3.5" title="Grothendieck composition-of-functors spectral sequence">
        <p>
          Suppose <M>{String.raw`F\colon \mathscr{A} \to \mathscr{B}`}</M> and{' '}
          <M>{String.raw`G\colon \mathscr{B} \to \mathscr{C}`}</M> are left-exact additive covariant
          functors, and <M>{String.raw`\mathscr{A}`}</M> and <M>{String.raw`\mathscr{B}`}</M> have
          enough injectives. Suppose further that <M>{String.raw`F`}</M> sends injective elements of{' '}
          <M>{String.raw`\mathscr{A}`}</M> to <M>{String.raw`G`}</M>-acyclic elements of{' '}
          <M>{String.raw`\mathscr{B}`}</M>. Then for each{' '}
          <M>{String.raw`X \in \mathscr{A}`}</M>, there is a spectral sequence with{' '}
          <M>{String.raw`{}_{\to}E^{p,q}_2 = R^qG(R^pF(X))`}</M> converging to{' '}
          <M>{String.raw`R^{p+q}(G \circ F)(X)`}</M>.
        </p>
      </Theorem>

      <p>
        We will soon see the <C id="leray-spectral-sequence">Leray spectral sequence</C> as an
        application (Theorem 23.4.5).
      </p>

      <Expand kind="widget" title="Two functors, two axes, one answer">
        <p>
          The composition-of-functors spectral sequence is the archetype of a{' '}
          <em>gears-level</em> device: the two functors you are composing are put on the two axes of
          a grid, and the pages of the spectral sequence grind the grid down until only what
          contributes to <M>{String.raw`R^{n}(G \circ F)`}</M> survives on the antidiagonal{' '}
          <M>{String.raw`p + q = n`}</M>. Move the page number and watch the knight&rsquo;s-move
          differential lengthen until it runs off the grid, which is why the process terminates.
        </p>
        <SpectralPageWidget />
      </Expand>

      <p>
        There is more one might want to extract from the proof of Theorem 23.3.5. For example,
        although <M>{String.raw`E_0`}</M> page of the spectral sequence will depend on some choices
        (of injective resolutions), the <M>{String.raw`E_2`}</M> page will be independent of choice.
        For our applications, we won&rsquo;t need this refinement.
      </p>

      <p>
        We will have to work to establish Theorem 23.3.5, so the proof is possibly best skipped on a
        first reading.
      </p>

      <p>
        <RunIn>
          23.3.6. <Stars n={1} />Proving Theorem 23.3.5.
        </RunIn>
      </p>

      <p>
        Before we give the proof (in §23.3.8), we begin with some preliminaries to motivate it. In
        order to discuss derived functors applied to <M>{String.raw`X`}</M>, we choose an{' '}
        <C id="injective-resolution">injective resolution</C> of <M>{String.raw`X`}</M>:
      </p>

      <MD>{String.raw`0 \longrightarrow X \longrightarrow I^0 \longrightarrow I^1 \longrightarrow \cdots.`}</MD>

      <p>
        To compute the derived functors <M>{String.raw`R^pF(X)`}</M>, we apply{' '}
        <M>{String.raw`F`}</M> to the injective resolution <M>{String.raw`I^\bullet`}</M>:
      </p>

      <MD>{String.raw`0 \longrightarrow F(I^0) \longrightarrow F(I^1) \longrightarrow F(I^2) \longrightarrow \cdots.`}</MD>

      <p>
        Note that <M>{String.raw`F(I^p)`}</M> is <M>{String.raw`G`}</M>-acyclic, by hypothesis of
        Theorem 23.3.5. If we were to follow our nose, we might take simultaneous injective
        resolutions <M>{String.raw`I^{\bullet,\bullet}`}</M> of the terms in the above complex{' '}
        <M>{String.raw`F(I^\bullet)`}</M> (the &ldquo;dual&rdquo; of Hint 23.3.3 — note that only the
        columns are required to be exact), and apply <M>{String.raw`G`}</M>, and consider the
        resulting double complex:
      </p>

      <EqTag tag="23.3.6.1">{String.raw`\begin{array}{ccccccccc}
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & G(I^{0,2}) & \longrightarrow & G(I^{1,2}) & \longrightarrow & G(I^{2,2}) & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & G(I^{0,1}) & \longrightarrow & G(I^{1,1}) & \longrightarrow & G(I^{2,1}) & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & G(I^{0,0}) & \longrightarrow & G(I^{1,0}) & \longrightarrow & G(I^{2,0}) & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
 & & 0 & & 0 & & 0 & &
\end{array}`}</EqTag>

      <Exercise num="23.3.D">
        <p>
          Consider the spectral sequence with upward orientation, starting with (23.3.6.1) as page{' '}
          <M>{String.raw`E_0`}</M>. Show that <M>{String.raw`E^{p,q}_2`}</M> is{' '}
          <M>{String.raw`R^p(G \circ F)(X)`}</M> if <M>{String.raw`q = 0`}</M>, and{' '}
          <M>{String.raw`0`}</M> otherwise.
        </p>
      </Exercise>

      <p>
        We now see half of the terms in the conclusion of Theorem 23.3.5; we are halfway there. To
        complete the proof, we would want to consider another spectral sequence, with rightward
        orientation, but we need to know more about (23.3.6.1); we will build it more carefully.
      </p>

      <p><RunIn>23.3.7. <em>Cartan-Eilenberg resolutions.</em></RunIn></p>

      <p>
        Suppose{' '}
        <M>{String.raw`\cdots \to C^{p-1} \to C^p \to C^{p+1} \to \cdots`}</M> is a complex in an
        abelian category <M>{String.raw`\mathscr{B}`}</M>. We will build an injective resolution of{' '}
        <M>{String.raw`C^\bullet`}</M>
      </p>

      <EqTag tag="23.3.7.1">{String.raw`\begin{array}{ccccccccc}
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & I^{0,2} & \longrightarrow & I^{1,2} & \longrightarrow & I^{2,2} & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & I^{0,1} & \longrightarrow & I^{1,1} & \longrightarrow & I^{2,1} & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & I^{0,0} & \longrightarrow & I^{1,0} & \longrightarrow & I^{2,0} & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & C^0 & \longrightarrow & C^1 & \longrightarrow & C^2 & \longrightarrow & \cdots \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
 & & 0 & & 0 & & 0 & &
\end{array}`}</EqTag>

      <p>satisfying some further properties.</p>

      <p>We first define some notation for functions on a complex.</p>

      <ul className="ml-5 list-disc space-y-2">
        <li>
          Let <M>{String.raw`Z^p(K^\bullet)`}</M> be the <C id="kernel">kernel</C> of the{' '}
          <M>{String.raw`p`}</M>th differential of a complex <M>{String.raw`K^\bullet`}</M>.
        </li>
        <li>
          Let <M>{String.raw`B^{p+1}(K^\bullet)`}</M> be the image of the{' '}
          <M>{String.raw`p`}</M>th differential of a complex <M>{String.raw`K^\bullet`}</M>. (The
          superscript is chosen so that{' '}
          <M>{String.raw`B^{p+1}(K^\bullet) \subset K^{p+1}`}</M>.)
        </li>
        <li>
          As usual, let <M>{String.raw`H^p(K^\bullet)`}</M> be the homology at the{' '}
          <M>{String.raw`p`}</M>th step of a complex <M>{String.raw`K^\bullet`}</M>.
        </li>
      </ul>

      <p>For each <M>{String.raw`p`}</M>, we have complexes</p>

      <EqTag tag="23.3.7.2">{String.raw`\begin{array}{ccccc}
\vdots & & \vdots & & \vdots \\
\big\uparrow & & \big\uparrow & & \big\uparrow \\
Z^p(I^{\bullet,1}) & & B^p(I^{\bullet,1}) & & H^p(I^{\bullet,1}) \\
\big\uparrow & & \big\uparrow & & \big\uparrow \\
Z^p(I^{\bullet,0}) & & B^p(I^{\bullet,0}) & & H^p(I^{\bullet,0}) \\
\big\uparrow & & \big\uparrow & & \big\uparrow \\
Z^p(C^\bullet) & & B^p(C^\bullet) & & H^p(C^\bullet) \\
\big\uparrow & & \big\uparrow & & \big\uparrow \\
0 & & 0 & & 0
\end{array}`}</EqTag>

      <p>
        We will construct (23.3.7.1) so that the three complexes (23.3.7.2) are all injective
        resolutions (of their first nonzero terms). We begin by choosing injective resolutions{' '}
        <M>{String.raw`B^{p,*}`}</M> of <M>{String.raw`B^p(C^\bullet)`}</M> and{' '}
        <M>{String.raw`H^{p,*}`}</M> of <M>{String.raw`H^p(C^\bullet)`}</M>; these will eventually be
        the last two lines of (23.3.7.2).
      </p>

      <Exercise num="23.3.E">
        <p>
          Describe an injective resolution <M>{String.raw`Z^{p,*}`}</M> of{' '}
          <M>{String.raw`Z^p(C^\bullet)`}</M> (the first line of (23.3.7.2)) making the following
          diagram a short exact sequence of complexes.
        </p>
        <EqTag tag="23.3.7.3">{String.raw`\begin{array}{ccccccccc}
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & B^{p,1} & \longrightarrow & Z^{p,1} & \longrightarrow & H^{p,1} & \longrightarrow & 0 \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & B^{p,0} & \longrightarrow & Z^{p,0} & \longrightarrow & H^{p,0} & \longrightarrow & 0 \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & B^p(C^\bullet) & \longrightarrow & Z^p(C^\bullet) & \longrightarrow & H^p(C^\bullet) & \longrightarrow & 0 \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
 & & 0 & & 0 & & 0 & &
\end{array}`}</EqTag>
        <p>
          Hint: the &ldquo;dual&rdquo; problem was solved in (23.1.2.1), by a &ldquo;horseshoe
          construction&rdquo;.
        </p>
      </Exercise>

      <Exercise num="23.3.F">
        <p>
          Describe an injective resolution <M>{String.raw`I^{p,*}`}</M> of{' '}
          <M>{String.raw`C^p`}</M> making the following diagram a short exact sequence of complexes.
        </p>
        <EqTag tag="23.3.7.4">{String.raw`\begin{array}{ccccccccc}
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & Z^{p,1} & \longrightarrow & I^{p,1} & \longrightarrow & B^{p+1,1} & \longrightarrow & 0 \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & Z^{p,0} & \longrightarrow & I^{p,0} & \longrightarrow & B^{p+1,0} & \longrightarrow & 0 \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
0 & \longrightarrow & Z^p(C^\bullet) & \longrightarrow & C^p & \longrightarrow & B^{p+1}(C^\bullet) & \longrightarrow & 0 \\
 & & \big\uparrow & & \big\uparrow & & \big\uparrow & & \\
 & & 0 & & 0 & & 0 & &
\end{array}`}</EqTag>
        <p>
          (The hint for the previous problem applies again. We remark that the first nonzero columns
          of (23.3.7.3) and (23.3.7.4) appeared in (1.6.5.3).)
        </p>
      </Exercise>

      <Exercise num="23.3.G" title="and definition">
        <p>
          Build an injective resolution (23.3.7.1) of <M>{String.raw`C^\bullet`}</M> such that{' '}
          <M>{String.raw`Z^{p,*} = Z^p(I^{\bullet,*})`}</M>,{' '}
          <M>{String.raw`B^{p,*} = B^p(I^{\bullet,*})`}</M>,{' '}
          <M>{String.raw`H^{p,*} = H^p(I^{\bullet,*})`}</M>, so the three complexes (23.3.7.2) are
          injective resolutions. This is called a{' '}
          <strong><C id="cartan-eilenberg-resolution">Cartan-Eilenberg resolution</C></strong> of{' '}
          <M>{String.raw`C^\bullet`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="What the Cartan–Eilenberg conditions buy you">
        <p>
          Resolving a complex is not hard; resolving it <em>compatibly</em> is the trick. The three
          conditions of Exercise 23.3.G say that the operations &ldquo;kernel&rdquo;,
          &ldquo;image&rdquo; and &ldquo;homology&rdquo; performed along the rows produce, when read
          up the columns, injective resolutions again. Flip between the four views and see what each
          column is resolving.
        </p>
        <CartanEilenbergWidget />
      </Expand>

      <p>
        <RunIn>
          23.3.8. <em>Proof of the Grothendieck spectral sequence, Theorem 23.3.5.</em>
        </RunIn>{' '}
        We pick up where we left off before our digression on Cartan-Eilenberg resolutions. Choose an
        injective resolution <M>{String.raw`I^\bullet`}</M> of <M>{String.raw`X`}</M>. Apply the
        functor <M>{String.raw`F`}</M>, then take a Cartan-Eilenberg resolution{' '}
        <M>{String.raw`I^{\bullet,\bullet}`}</M> of <M>{String.raw`FI^\bullet`}</M>, and then apply{' '}
        <M>{String.raw`G`}</M>, to obtain (23.3.6.1).
      </p>

      <div className="space-y-3">
        <p>
          Exercise 23.3.D describes what happens when we take (23.3.6.1) as{' '}
          <M>{String.raw`E_0`}</M> in a spectral sequence with upward orientation. So we now consider
          the rightward orientation.
        </p>

        <p>
          From our construction of the Cartan-Eilenberg resolution, we have injective resolutions
          (23.3.7.2), and short exact sequences
        </p>

        <EqTag tag="23.3.8.1">{String.raw`0 \longrightarrow B^p(I^{\bullet,q}) \longrightarrow Z^p(I^{\bullet,q}) \longrightarrow H^p(I^{\bullet,q}) \longrightarrow 0`}</EqTag>

        <EqTag tag="23.3.8.2">{String.raw`0 \longrightarrow Z^p(I^{\bullet,q}) \longrightarrow I^{p,q} \longrightarrow B^{p+1}(I^{\bullet,q}) \longrightarrow 0`}</EqTag>

        <p>
          of <em>injective</em> objects (from the columns of (23.3.7.3) and (23.3.7.4)). This means
          that both are <em>split</em> exact sequences (the central term can be expressed as a direct
          sum of the outer two terms), so upon application of <M>{String.raw`G`}</M>, both exact
          sequences remain exact.
        </p>

        <p>Applying the left-exact functor <M>{String.raw`G`}</M> to</p>

        <MD>{String.raw`0 \longrightarrow Z^p(I^{\bullet,q}) \longrightarrow I^{p,q} \longrightarrow I^{p+1,q},`}</MD>

        <p>
          we find that{' '}
          <M>{String.raw`GZ^p(I^{\bullet,q}) = \ker(GI^{p,q} \to GI^{p+1,q})`}</M>. But this kernel
          is the <em>definition</em> of <M>{String.raw`Z^p(GI^{\bullet,q})`}</M>, so we have an
          induced isomorphism{' '}
          <M>{String.raw`GZ^p(I^{\bullet,q}) = Z^p(GI^{\bullet,q})`}</M> (&ldquo;
          <M>{String.raw`G`}</M> and <M>{String.raw`Z^p`}</M> commute&rdquo;). From the exactness of
          (23.3.8.2) upon application of <M>{String.raw`G`}</M>, we see that{' '}
          <M>{String.raw`GB^{p+1}(I^{\bullet,q}) = B^{p+1}(GI^{\bullet,q})`}</M> (both are{' '}
          <M>{String.raw`\coker(GZ^p(I^{\bullet,q}) \to GI^{p,q})`}</M>). From the exactness of
          (23.3.8.1) upon application of <M>{String.raw`G`}</M>, we see that{' '}
          <M>{String.raw`GH^p(I^{\bullet,q}) = H^p(GI^{\bullet,q})`}</M> (both are{' '}
          <M>{String.raw`\coker(GB^p(I^{\bullet,q}) \to GZ^p(I^{\bullet,q}))`}</M> — so &ldquo;
          <M>{String.raw`G`}</M> and <M>{String.raw`H^p`}</M> commute&rdquo;).
        </p>

        <p>
          We return to considering the rightward-oriented spectral sequence with (23.3.6.1) as{' '}
          <M>{String.raw`E_0`}</M>. Taking cohomology in the rightward direction, we find{' '}
          <M>{String.raw`E^{p,q}_1 = H^p(GI^{\bullet,q}) = GH^p(I^{\bullet,q})`}</M> (as{' '}
          <M>{String.raw`G`}</M> and <M>{String.raw`H^p`}</M> commute). Now{' '}
          <M>{String.raw`H^p(I^{\bullet,q})`}</M> is an injective resolution of{' '}
          <M>{String.raw`(R^pF)(X)`}</M> (the last resolution of (23.3.7.2)). Thus when we compute{' '}
          <M>{String.raw`E_2`}</M> by using the vertical arrows, we find{' '}
          <M>{String.raw`E^{p,q}_2 = R^qG(R^pF(X))`}</M>.
        </p>

        <p>
          You should now verify yourself that this (combined with Exercise 23.3.D) concludes the
          proof of Theorem 23.3.5.
        </p>
        <p className="text-right text-stone-400" aria-label="end of proof">□</p>
      </div>
    </Section>
  )
}
