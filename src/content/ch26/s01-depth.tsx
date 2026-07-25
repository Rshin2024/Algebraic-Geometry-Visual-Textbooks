import {
  Section, M, MD, EqTag, C, Expand, Theorem, Lemma, Definition, Exercise, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  RegularSequenceWidget, DepthZeroWidget, DepthVsDimWidget, ExtDetectorWidget,
  DepthAlgorithmWidget, TwoPlanesWidget, IschebeckWidget,
} from './widgets'

export default function S26_1() {
  return (
    <Section num="26.1" title="Depth">
      <p>
        Recall the theory of <C id="regular-sequence">regular sequences</C> from{' '}
        <Ref to="/ch08#s8.4">§8.4.3</Ref>.
      </p>

      <Definition num="26.1.1">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a{' '}
          <C id="noetherian-local-ring">Noetherian local ring</C>, and <M>{String.raw`M`}</M> is a{' '}
          <C id="finitely-generated-module">finitely generated</C>{' '}
          <C id="module"><M>{String.raw`A`}</M>-module</C>. The{' '}
          <strong>depth of</strong> <M>{String.raw`M`}</M> (denoted{' '}
          <M>{String.raw`\depth M`}</M>) is the length of the longest{' '}
          <M>{String.raw`M`}</M>-regular sequence with elements in <M>{String.raw`\fm`}</M>. (More
          generally, if <M>{String.raw`R`}</M> is a{' '}
          <C id="noetherian-ring">Noetherian ring</C>, <M>{String.raw`I \subset R`}</M> is an{' '}
          <C id="ideal">ideal</C>, and <M>{String.raw`M`}</M> is a finitely generated{' '}
          <M>{String.raw`R`}</M>-module, then the <strong><M>{String.raw`I`}</M>-depth of</strong>{' '}
          <M>{String.raw`M`}</M>, denoted <M>{String.raw`\depth_I M`}</M>, is the length of the
          longest <M>{String.raw`M`}</M>-regular sequence with elements in{' '}
          <M>{String.raw`I`}</M>. We won&rsquo;t need this.)
        </p>
      </Definition>

      <Expand kind="widget" title="Build a regular sequence yourself">
        <p>
          A regular sequence is a machine you crank one element at a time: choose{' '}
          <M>{String.raw`x_1 \in \fm`}</M> that is a{' '}
          <C id="zerodivisor">non-zerodivisor</C> on <M>{String.raw`M`}</M>, pass to{' '}
          <M>{String.raw`M/x_1M`}</M>, and repeat. The depth is how far you can get. Below, each
          button divides out one element; illegal moves are refused, with the reason. Notice that in{' '}
          <M>{String.raw`k[x,y]`}</M> a foolish first move (<M>{String.raw`xy`}</M>) still lets you
          reach length <M>{String.raw`2`}</M>, while in the two planes of Exercise 26.1.G exactly one
          kind of first move exists, and then everything jams.
        </p>
        <RegularSequenceWidget />
      </Expand>

      <Exercise num="26.1.A" title="important">
        <p>
          Suppose <M>{String.raw`M`}</M> is a nonzero finitely generated module over a Noetherian
          local ring <M>{String.raw`(A, \fm)`}</M>. Show that <M>{String.raw`\depth M = 0`}</M> if
          and only if every element of <M>{String.raw`\fm`}</M> is a zerodivisor of{' '}
          <M>{String.raw`M`}</M> if and only if <M>{String.raw`\fm`}</M> is an{' '}
          <C id="associated-point">associated prime</C> of <M>{String.raw`M`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="What depth 0 looks like">
        <p>
          The two ends of this exercise are the same picture seen twice. If a single element of{' '}
          <M>{String.raw`M`}</M> is annihilated by all of <M>{String.raw`\fm`}</M>, then every
          element of <M>{String.raw`\fm`}</M> is a zerodivisor; conversely, that one element is what
          gives the injection <M>{String.raw`A/\fm \into M`}</M>, i.e. what puts{' '}
          <M>{String.raw`\fm`}</M> into <M>{String.raw`\Ass M`}</M>.
        </p>
        <DepthZeroWidget />
      </Expand>

      <Exercise num="26.1.B">
        <p>
          Suppose <M>{String.raw`M`}</M> is a finitely generated module over a Noetherian local ring{' '}
          <M>{String.raw`A`}</M>. Show that{' '}
          <M>{String.raw`\depth M \le \dim \Supp M`}</M>. In particular,
        </p>
        <EqTag tag="26.1.1.1">{String.raw`\depth A \le \dim A.`}</EqTag>
        <p>
          Hint: Krull&rsquo;s Principal Ideal Theorem{' '}
          <Ref to="/ch11#n11.3.3">11.3.3</Ref>. (We will improve this result in Theorem 26.1.6.)
        </p>
      </Exercise>

      <Expand kind="widget" title="How much slack is in depth ≤ dim?">
        <p>
          Every time you divide by a non-zerodivisor the dimension drops by exactly one (Krull), so
          a regular sequence of length <M>{String.raw`n`}</M> forces{' '}
          <M>{String.raw`\dim \ge n`}</M>. That is the whole
          proof — but the gap between the two numbers is where all the geometry lives.
        </p>
        <DepthVsDimWidget />
      </Expand>

      <p>
        At this point, it is hard to determine the depth of an <M>{String.raw`A`}</M>-module{' '}
        <M>{String.raw`M`}</M>. You can start trying to build an <M>{String.raw`M`}</M>-regular
        sequence by successively choosing <M>{String.raw`x_1`}</M>, <M>{String.raw`x_2`}</M>,{' '}
        <M>{String.raw`\ldots`}</M>, but how do you know you have made the right choices to find the{' '}
        <em>longest</em> one? The happy answer is that you can&rsquo;t go wrong; this is the content
        of the next result. (We then describe how to find the depth of a module{' '}
        <M>{String.raw`M`}</M> in practice, in <Ref to="/ch26#s26.1">§26.1.4</Ref>.)
      </p>

      <Theorem num="26.1.2">
        <p>
          Suppose <M>{String.raw`M`}</M> is a finitely generated module over a Noetherian local ring{' '}
          <M>{String.raw`(A, \fm)`}</M>. Then all maximal <M>{String.raw`M`}</M>-regular sequences
          contained in <M>{String.raw`\fm`}</M> (<M>{String.raw`M`}</M>-regular sequences{' '}
          <M>{String.raw`x_1, \ldots, x_n`}</M> in <M>{String.raw`\fm`}</M> that cannot be extended
          to <M>{String.raw`x_1, \ldots, x_{n+1}`}</M>) have the same length. Thus the depth of{' '}
          <M>{String.raw`M`}</M> is the length of any maximal{' '}
          <M>{String.raw`M`}</M>-regular sequence.
        </p>
      </Theorem>

      <p>
        We prove Theorem 26.1.2 by giving a cohomological criterion, Theorem 26.1.3, for a regular
        sequence to be maximal. (You will then prove Theorem 26.1.2 in Exercise 26.1.D.) We will
        also use this criterion to give a better bound on the depth in Theorem 26.1.6. Theorem
        26.1.2 is the key technical result of this Chapter. An important moral is that depth should
        be understood as a &ldquo;cohomological&rdquo; property.
      </p>

      <Theorem num="26.1.3" title="cohomological criterion for existence of regular sequences">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring, and{' '}
          <M>{String.raw`M`}</M> is a finitely generated <M>{String.raw`A`}</M>-module. The
          following are equivalent.
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <span className="mr-2 font-medium">(i)</span>
            For every finitely generated <M>{String.raw`A`}</M>-module <M>{String.raw`N`}</M> with{' '}
            <C id="support"><M>{String.raw`\Supp N`}</M></C> <M>{String.raw`= \{[\fm]\}`}</M> (i.e.,{' '}
            <M>{String.raw`N`}</M> has finite length),{' '}
            <C id="ext-functor"><M>{String.raw`\Ext^i_A(N, M)`}</M></C>{' '}
            <M>{String.raw`= 0`}</M> for all <M>{String.raw`i < n`}</M>.
          </li>
          <li>
            <span className="mr-2 font-medium">(ii)</span>
            <M>{String.raw`\Ext^i_A(A/\fm, M) = 0`}</M> for all <M>{String.raw`i < n`}</M>.
          </li>
          <li>
            <span className="mr-2 font-medium">(iii)</span>
            There exists an <M>{String.raw`M`}</M>-regular sequence in <M>{String.raw`\fm`}</M> of
            length <M>{String.raw`n`}</M>.
          </li>
        </ol>
      </Theorem>

      <p>
        This result can be extended in various ways, see for example{' '}
        <Cite k="Mat1" at="Thm. 28" />.
      </p>

      <Expand kind="widget" title="Ext as a depth meter">
        <p>
          Here is the gear that makes Theorem 26.1.2 work. Conditions (ii) and (iii) are equivalent,
          but (ii) mentions no sequence at all: it is a property of <M>{String.raw`M`}</M> alone.
          So &ldquo;there is a regular sequence of length <M>{String.raw`n`}</M>&rdquo; cannot depend
          on which elements you picked, and a maximal sequence must stop exactly where the{' '}
          <C id="ext-functor">Ext</C> groups stop vanishing.
        </p>
        <ExtDetectorWidget />
      </Expand>

      <div className="my-3 space-y-2 border-l border-stone-200 pl-4">
        <p>
          <span className="italic text-stone-600">Proof.</span> Clearly (i) implies (ii).
        </p>
      </div>

      <Exercise num="26.1.C">
        <p>
          Prove that (ii) implies (i). Hint: apply <Ref to="/ch05#n5.5.M">Exercise 5.5.M</Ref> to{' '}
          <M>{String.raw`N`}</M>, so that it admits a <C id="filtration">filtration</C> with each
          subquotient isomorphic to <M>{String.raw`A/\fm`}</M>, or see{' '}
          <Ref to="/ch18#n18.4.R">Exercise 18.4.R</Ref>. Use induction on the length of the
          filtration, and the <C id="long-exact-sequence">long exact sequence</C> for{' '}
          <M>{String.raw`\Ext^i_A(\cdot, M)`}</M>.
        </p>
      </Exercise>

      <div className="my-3 space-y-2 border-l border-stone-200 pl-4">
        <p>
          <span className="italic text-stone-600">Proof that (iii) implies (ii).</span>{' '}
          The case <M>{String.raw`n = 0`}</M> is vacuous. We inductively prove the result for all{' '}
          <M>{String.raw`n`}</M>. Suppose (iii) is satisfied, where <M>{String.raw`n \ge 1`}</M>, and
          assume that we know (ii) for &ldquo;all smaller <M>{String.raw`n`}</M>&rdquo;. Choose a
          regular sequence <M>{String.raw`x_1, \ldots, x_n`}</M> of length{' '}
          <M>{String.raw`n`}</M>. Then <M>{String.raw`x_1`}</M> is a non-zerodivisor on{' '}
          <M>{String.raw`M`}</M>, so we have an{' '}
          <C id="exact-sequence">exact sequence</C>
        </p>
        <EqTag tag="26.1.3.1">
          {String.raw`0 \longrightarrow M \xrightarrow{\ \times x_1\ } M \longrightarrow M/x_1M \longrightarrow 0.`}
        </EqTag>
        <p>
          Then <M>{String.raw`M/x_1M`}</M> has a regular sequence{' '}
          <M>{String.raw`x_2, \ldots, x_{n-1}`}</M> of length <M>{String.raw`n - 1`}</M>, so by the
          inductive hypothesis, <M>{String.raw`\Ext^i_A(A/\fm, M/x_1M) = 0`}</M> for{' '}
          <M>{String.raw`i < n - 1`}</M>. Taking the Ext long exact sequence for{' '}
          <M>{String.raw`\Ext^i_A(A/\fm, \cdot)`}</M> for (26.1.3.1), we find that
        </p>
        <MD>{String.raw`\Ext^i_A(A/\fm, M) \xrightarrow{\ \times x_1\ } \Ext^i_A(A/\fm, M)`}</MD>
        <p>
          is an injection for <M>{String.raw`i < n`}</M>. Now{' '}
          <M>{String.raw`\Ext^i_A(A/\fm, M)`}</M> can be computed by taking an{' '}
          <C id="injective-resolution">injective resolution</C> of <M>{String.raw`M`}</M>, and
          applying <M>{String.raw`\Hom_A(A/\fm, \cdot)`}</M>. Hence as <M>{String.raw`x_1`}</M> lies
          in <M>{String.raw`\fm`}</M> (and thus annihilates <M>{String.raw`A/\fm`}</M>),
          multiplication by <M>{String.raw`x_1`}</M> is the zero map. Thus (ii) holds for{' '}
          <M>{String.raw`n`}</M> as well.
        </p>
      </div>

      <div className="my-3 space-y-2 border-l border-stone-200 pl-4">
        <p>
          <span className="italic text-stone-600">Proof that (ii) implies (iii).</span>{' '}
          The case <M>{String.raw`n = 0`}</M> is vacuous.
        </p>
        <p>
          We deal next with the case <M>{String.raw`n = 1`}</M>, by showing the contrapositive.
          Assume that there are no non-zerodivisors in <M>{String.raw`\fm`}</M> on{' '}
          <M>{String.raw`M`}</M>, so by Exercise 26.1.A, <M>{String.raw`\fm`}</M> is an associated
          prime of <M>{String.raw`M`}</M>. Thus from <Ref to="/ch05#s5.5">§5.5.9</Ref> we have an
          injection <M>{String.raw`A/\fm \into M`}</M>, yielding{' '}
          <M>{String.raw`\Hom_A(A/\fm, M) \ne 0`}</M> as desired.
        </p>
        <p>
          We now inductively prove the result for all <M>{String.raw`n > 1`}</M>. Suppose (ii) is
          satisfied, where <M>{String.raw`n \ge 2`}</M>, and assume that we know (iii) for
          &ldquo;all smaller <M>{String.raw`n`}</M>&rdquo; . Then by the case{' '}
          <M>{String.raw`n = 1`}</M>, there exists a non-zerodivisor <M>{String.raw`x_1`}</M> on{' '}
          <M>{String.raw`M`}</M>, so we have a{' '}
          <C id="short-exact-sequence">short exact sequence</C> (26.1.3.1). A portion of the Ext long
          exact sequence for <M>{String.raw`\Ext^i_A(A/\fm, \cdot)`}</M> for (26.1.3.1) is
        </p>
        <MD>{String.raw`\Ext^i_A(A/\fm, M) \longrightarrow \Ext^i_A(A/\fm, M/x_1M) \longrightarrow \Ext^{i+1}_A(A/\fm, M).`}</MD>
        <p>
          By assumption, both <M>{String.raw`\Ext^i_A(A/\fm, M)`}</M> and{' '}
          <M>{String.raw`\Ext^{i+1}_A(A/\fm, M)`}</M> are <M>{String.raw`0`}</M> for{' '}
          <M>{String.raw`i < n - 1`}</M>, so <M>{String.raw`\Ext^i_A(A/\fm, M/x_1M) = 0`}</M> for{' '}
          <M>{String.raw`i < n - 1`}</M>, so by the inductive hypothesis, we have an{' '}
          <M>{String.raw`(M/x_1M)`}</M>-regular sequence <M>{String.raw`x_2, \ldots, x_n`}</M> of
          length <M>{String.raw`n - 1`}</M> in <M>{String.raw`\fm`}</M>. Adding{' '}
          <M>{String.raw`x_1`}</M> to the front of this sequence, we are done.
        </p>
        <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <Exercise num="26.1.D">
        <p>
          Prove Theorem 26.1.2. Hint: by Theorem 26.1.3 (notably, the equivalence of (ii) and
          (iii)), you have control of how long an <M>{String.raw`M`}</M>-regular sequence in{' '}
          <M>{String.raw`\fm`}</M> can be. Use the criterion, and the long exact sequence used in the
          proof of Theorem 26.1.3, to show that any <M>{String.raw`M`}</M>-regular sequence in{' '}
          <M>{String.raw`\fm`}</M> can be extended to this length.
        </p>
      </Exercise>

      <Exercise num="26.1.E">
        <p>
          Suppose <M>{String.raw`M`}</M> is a finitely generated module over a Noetherian local ring{' '}
          <M>{String.raw`(A, \fm)`}</M>. If <M>{String.raw`x`}</M> is a non-zerodivisor in{' '}
          <M>{String.raw`\fm`}</M>, show that{' '}
          <M>{String.raw`\depth(M/xM) = \depth M - 1`}</M>. Hint: Theorem 26.1.2.
        </p>
      </Exercise>

      <p>
        <RunIn>26.1.4. Finding the depth of a module.</RunIn> We can now compute the depth of{' '}
        <M>{String.raw`M`}</M> by successively finding non-zerodivisors, as follows. Is there a
        non-zerodivisor <M>{String.raw`x`}</M> on <M>{String.raw`M`}</M> in{' '}
        <M>{String.raw`\fm`}</M>?
      </p>
      <ol className="ml-8 list-none space-y-1">
        <li>
          <span className="mr-2 font-medium">(a)</span>
          If not, then <M>{String.raw`\depth M = 0`}</M> (Exercise 26.1.A).
        </li>
        <li>
          <span className="mr-2 font-medium">(b)</span>
          If so, then choose any such <M>{String.raw`x`}</M>, and (using the previous exercise)
          repeat the process with <M>{String.raw`M/xM`}</M>.
        </li>
      </ol>
      <p>The process must terminate by Exercise 26.1.B.</p>

      <Expand kind="widget" title="Run the algorithm">
        <p>
          This is the whole computational content of the section: a loop with one test and one
          division. Exercise 26.1.E is what makes the loop honest — dividing by a non-zerodivisor
          costs exactly one unit of depth, no more and no less — and Exercise 26.1.B is what makes it
          stop.
        </p>
        <DepthAlgorithmWidget />
      </Expand>

      <Exercise num="26.1.F" title="important">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a dimension <M>{String.raw`d`}</M> regular local
          ring. Show that{' '}
          <M>{String.raw`\depth A = d`}</M>. Hint: <Ref to="/ch12#n12.2.B">Exercise 12.2.B</Ref>.
        </p>
      </Exercise>

      <Exercise num="26.1.G" title="cf. Exercise 24.4.I">
        <p>
          Suppose <M>{String.raw`X = \Spec R`}</M>, where
        </p>
        <MD>{String.raw`R = k[w, x, y, z]/(wy, wz, xy, xz),`}</MD>
        <p>
          the union of two co-ordinate two-planes in <M>{String.raw`\A^4_k`}</M> meeting at the
          origin. Show that the depth of the local ring of{' '}
          <M>{String.raw`X`}</M> at the origin is <M>{String.raw`1`}</M>. Hint: Show that{' '}
          <M>{String.raw`w - y`}</M> is not a zerodivisor, and that{' '}
          <M>{String.raw`R/(w - y)`}</M> has an <C id="embedded-point">embedded point</C> at the
          origin.
        </p>
      </Exercise>

      <Expand kind="widget" title="Two planes meeting at a point, and the slice that jams">
        <p>
          This example is the chapter&rsquo;s recurring villain, so it is worth seeing move. The two
          planes are <M>{String.raw`V(w,x)`}</M> and <M>{String.raw`V(y,z)`}</M>, meeting only at the
          origin, so <M>{String.raw`R = k[w,x,y,z]/(w,x)(y,z)`}</M> has dimension{' '}
          <M>{String.raw`2`}</M>. Slicing by <M>{String.raw`w - y = t`}</M> cuts a line out of each
          plane; for <M>{String.raw`t \ne 0`}</M> the two lines miss each other, and at{' '}
          <M>{String.raw`t = 0`}</M> they meet — leaving behind an embedded point that no further
          element of <M>{String.raw`\fm`}</M> can get past.
        </p>
        <TwoPlanesWidget />
      </Expand>

      <p>
        <RunIn>26.1.5. Depth is bounded by the dimension of associated prime ideals.</RunIn>{' '}
        Theorem 26.1.3 can be used to give an important improvement of the bound (26.1.1.1) on depth
        by the dimension:
      </p>

      <Theorem num="26.1.6">
        <p>
          The depth of a module <M>{String.raw`M`}</M> is at most the smallest{' '}
          <M>{String.raw`\dim A/\fp`}</M> as <M>{String.raw`\fp`}</M> runs over the associated{' '}
          <C id="prime-ideal">prime ideals</C> of <M>{String.raw`M`}</M>.
        </p>
      </Theorem>

      <p>
        (The example of two planes meeting at a point in Exercise 26.1.G shows that this bound is
        not sharp.) The key step in the proof of Theorem 26.1.6 is the following result of
        Ischebeck.
      </p>

      <Expand kind="widget" title="Reading the bound geometrically">
        <p>
          The theorem says: no associated point of <M>{String.raw`M`}</M> may have a small closure.
          An embedded point sitting at the closed point of{' '}
          <M>{String.raw`\Spec A`}</M> gives <M>{String.raw`\dim A/\fp = 0`}</M> and so kills the
          depth outright, while components of full dimension impose no constraint at all. That is
          also why the bound is not sharp: the two planes have only big associated primes, yet
          collapse to depth <M>{String.raw`1`}</M>.
        </p>
        <IschebeckWidget />
      </Expand>

      <Lemma num="26.1.7">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring, and{' '}
          <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M> are nonzero finitely generated{' '}
          <M>{String.raw`A`}</M>-modules. Then <M>{String.raw`\Ext^i_A(N, M) = 0`}</M> for{' '}
          <M>{String.raw`i < \depth M - \dim \Supp N`}</M>.
        </p>
      </Lemma>

      <Proof>
        <p>Consider the following statements.</p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <span className="mr-2 italic">(general<sub>r</sub>)</span>
            Lemma 26.1.7 holds for <M>{String.raw`\dim \Supp N \le r`}</M>.
          </li>
          <li>
            <span className="mr-2 italic">(prime<sub>r</sub>)</span>
            Lemma 26.1.7 holds for <M>{String.raw`\dim \Supp N \le r`}</M> and{' '}
            <M>{String.raw`N = A/\fp`}</M> for some prime <M>{String.raw`\fp`}</M>.
          </li>
        </ol>
        <p>
          Note that <em>(general<sub>0</sub>)</em> (and hence <em>(prime<sub>0</sub>)</em>) is true,
          as in this case <M>{String.raw`\Supp N = \{[\fm]\}`}</M>, and the result follows from
          Theorem 26.1.3 (from &ldquo;(iii) implies (i)&rdquo;).
        </p>

        <Exercise num="26.1.H">
          <p>
            Use <Ref to="/ch05#n5.5.M">Exercise 5.5.M</Ref>, and{' '}
            <Ref to="/ch05#n5.5.L">Exercise 5.5.L</Ref> (or the easier fact that if{' '}
            <M>{String.raw`0 \to M' \to M \to M'' \to 0`}</M> is a short exact sequence of{' '}
            <M>{String.raw`A`}</M>-modules, then{' '}
            <M>{String.raw`\Supp M = \Supp M' \cup \Supp M''`}</M>), to show that{' '}
            <em>(prime<sub>r</sub>)</em> implies <em>(general<sub>r</sub>)</em>.
          </p>
        </Exercise>

        <p>
          We conclude the proof by showing that <em>(general<sub>r&minus;1</sub>)</em> implies{' '}
          <em>(prime<sub>r</sub>)</em> for <M>{String.raw`r \ge 1`}</M>. Fix a prime{' '}
          <M>{String.raw`\fp \subset A`}</M> with <M>{String.raw`\dim A/\fp = r`}</M>. Since{' '}
          <M>{String.raw`\dim A/\fp > 0`}</M>, we can choose{' '}
          <M>{String.raw`x \in \fm \setminus \fp`}</M>. Consider the exact sequence
        </p>
        <EqTag tag="26.1.7.1">
          {String.raw`0 \longrightarrow A/\fp \xrightarrow{\ \times x\ } A/\fp \longrightarrow A/(\fp + (x)) \longrightarrow 0,`}
        </EqTag>
        <p>
          noting that <M>{String.raw`\dim \Supp A/(\fp+(x)) \le r-1`}</M> (do you see why?). Then the
          Ext long exact sequence obtained by applying{' '}
          <M>{String.raw`\Hom_A(\cdot, M)`}</M> to (26.1.7.1), along with the vanishing of{' '}
          <M>{String.raw`\Ext^i_A(A/(\fp + (x))), M)`}</M> for{' '}
          <M>{String.raw`i < \depth M - r + 1`}</M> (by{' '}
          <em>(general<sub>r&minus;1</sub>)</em>), implies that
        </p>
        <MD>{String.raw`\Ext^i_A(A/\fp, M) \xrightarrow{\ \times x\ } \Ext^i_A(A/\fp, M)`}</MD>
        <p>
          is an <C id="isomorphism">isomorphism</C> for{' '}
          <M>{String.raw`i < \depth M - r`}</M>. But <M>{String.raw`\Ext^i_A(A/\fp, M)`}</M> is a
          finitely generated <M>{String.raw`A`}</M>-module (<Ref to="/ch23#n23.2.F">Exercise
          23.2.F</Ref>), so by <C id="nakayamas-lemma">Nakayama&rsquo;s Lemma</C>{' '}
          <Ref to="/ch07#n7.2.8">7.2.8</Ref>, <M>{String.raw`\Ext^i_A(A/\fp, M) = 0`}</M> for{' '}
          <M>{String.raw`i < \depth M - r`}</M>.
        </p>
      </Proof>

      <Exercise num="26.1.I" title="easy">
        <p>
          Prove Theorem 26.1.6. Hint: from <Ref to="/ch05#s5.5">§5.5.9</Ref>, if{' '}
          <M>{String.raw`\fp \in \Ass(M)`}</M>, then <M>{String.raw`\Hom_A(A/\fp, M) \ne 0`}</M>.
        </p>
      </Exercise>
    </Section>
  )
}
