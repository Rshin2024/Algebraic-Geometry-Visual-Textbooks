import {
  Section, M, MD, EqTag, C, Expand, Exercise, Proposition, Proof, Remark, Caution, Ref,
} from '@/ui'
import {
  TorOfCyclicWidget, TorLongExactWidget, ResolutionIndependenceWidget, HorseshoeWidget,
} from './widgets'

export default function S23_1() {
  return (
    <Section num="23.1" title="The Tor functors">
      <p>
        We begin with a warm-up: the case of <C id="tor">Tor</C>. This is a hands-on example, but
        if you understand it well, you will understand <C id="derived-functor">derived functors</C>{' '}
        in general. Tor will be useful to prove facts about{' '}
        <C id="flat-module">flatness</C>, which we will discuss in{' '}
        <Ref to="/ch24#s24.3">§24.3</Ref>. Tor is short for &ldquo;torsion&rdquo; (see
        Remark 24.3.1).
      </p>

      <p>
        If you have never seen this notion before, you may want to just remember its properties. But
        I will prove everything anyway — it is surprisingly easy.
      </p>

      <p>
        The idea behind Tor is as follows. Whenever we see a{' '}
        <C id="right-exact-functor">right-exact functor</C>, we always hope that it is the end of a{' '}
        <C id="long-exact-sequence">long exact sequence</C>. Informally, given a{' '}
        <C id="short-exact-sequence">short exact sequence</C>
      </p>

      <EqTag tag="23.1.0.1">{String.raw`0 \longrightarrow N' \longrightarrow N \longrightarrow N'' \longrightarrow 0,`}</EqTag>

      <p>
        we hope <M>{String.raw`M \otimes_A N' \to M \otimes_A N \to M \otimes_A N'' \to 0`}</M> will
        extend to a long exact sequence
      </p>

      <EqTag tag="23.1.0.2">{String.raw`\begin{aligned}
\cdots &\longrightarrow \Tor^A_i(M, N') \longrightarrow \Tor^A_i(M, N) \longrightarrow \Tor^A_i(M, N'') \longrightarrow \cdots \\
&\longrightarrow \Tor^A_1(M, N') \longrightarrow \Tor^A_1(M, N) \longrightarrow \Tor^A_1(M, N'') \\
&\longrightarrow M \otimes_A N' \longrightarrow M \otimes_A N \longrightarrow M \otimes_A N'' \longrightarrow 0.
\end{aligned}`}</EqTag>

      <p>
        More precisely, we are hoping for <em>covariant functors</em>{' '}
        <M>{String.raw`\Tor^A_i(M, \cdot)`}</M> from <C id="a-module"><M>{String.raw`A`}</M>-modules</C>{' '}
        to <M>{String.raw`A`}</M>-modules (<C id="functor">functoriality</C> giving 2/3 of the
        morphisms in (23.1.0.2)), with <M>{String.raw`\Tor^A_0(M, N) \equiv M \otimes_A N`}</M>, and
        natural <C id="connecting-homomorphism">connecting homomorphisms</C>{' '}
        <M>{String.raw`\delta\colon \Tor^A_{i+1}(M, N'') \to \Tor^A_i(M, N')`}</M> for every short
        exact sequence (23.1.0.1) giving the long exact sequence (23.1.0.2). (&ldquo;Natural&rdquo;
        means: given a morphism of short exact sequences, the natural square you would write down
        involving the <M>{String.raw`\delta`}</M>-morphism must commute.)
      </p>

      <p>
        It turns out to be not too hard to make this work, and this will also motivate derived
        functors. Let&rsquo;s now define <M>{String.raw`\Tor^A_i(M, N)`}</M>.
      </p>

      <p>
        Take any <C id="resolution">resolution</C> <M>{String.raw`\mathscr{R}`}</M> of{' '}
        <M>{String.raw`N`}</M> by <C id="free-module">free modules</C>:
      </p>

      <MD>{String.raw`\cdots \longrightarrow A^{\oplus n_2} \longrightarrow A^{\oplus n_1} \longrightarrow A^{\oplus n_0} \longrightarrow N \longrightarrow 0.`}</MD>

      <p>
        More precisely, build this resolution from right to left. Start by choosing generators of{' '}
        <M>{String.raw`N`}</M> as an <M>{String.raw`A`}</M>-module, giving us{' '}
        <M>{String.raw`A^{\oplus n_0} \to N \to 0`}</M>. Then choose generators of the kernel, and
        so on. Note that we are not requiring the <M>{String.raw`n_i`}</M> to be finite (although we
        could, if <M>{String.raw`N`}</M> is a{' '}
        <C id="finitely-generated-module">finitely generated module</C> and{' '}
        <M>{String.raw`A`}</M> is <C id="noetherian-ring">Noetherian</C>). Truncate the resolution,
        by stripping off the last term <M>{String.raw`N`}</M> (replacing{' '}
        <M>{String.raw`\to N \to 0`}</M> with <M>{String.raw`\to 0`}</M>). Then{' '}
        <C id="tensor-product">tensor</C> with <M>{String.raw`M`}</M> (which does not preserve
        exactness). Note that <M>{String.raw`M \otimes (A^{\oplus n_i}) = M^{\oplus n_i}`}</M>, as
        tensoring with <M>{String.raw`M`}</M> commutes with arbitrary{' '}
        <C id="direct-sum">direct sums</C> (<Ref to="/ch01#n1.3.M">Exercise 1.3.M</Ref>). Let{' '}
        <M>{String.raw`\Tor^A_i(M, N)_{\mathscr{R}}`}</M> be the{' '}
        <C id="homology">homology</C> of this <C id="complex">complex</C> at the{' '}
        <M>{String.raw`i`}</M>th stage (<M>{String.raw`i \geq 0`}</M>). The subscript{' '}
        <M>{String.raw`\mathscr{R}`}</M> reminds us that our construction depends on the resolution,
        although we will soon see that it is independent of <M>{String.raw`\mathscr{R}`}</M>.
      </p>

      <Expand kind="widget" title="Compute Tor over Z with your hands">
        <p>
          Everything in the definition can be watched happening in the smallest possible example.
          Take <M>{String.raw`A = \Z`}</M>, <M>{String.raw`N = \Z/n`}</M> and{' '}
          <M>{String.raw`M = \Z/m`}</M>. The resolution is as short as it could be, the truncation
          leaves a single map, and tensoring turns that map into multiplication by{' '}
          <M>{String.raw`n`}</M> on <M>{String.raw`\Z/m`}</M>. The homology at stage{' '}
          <M>{String.raw`0`}</M> is its cokernel and the homology at stage <M>{String.raw`1`}</M> is
          its kernel — nothing more mysterious than that.
        </p>
        <TorOfCyclicWidget />
      </Expand>

      <p>We make some quick observations.</p>

      <ul className="ml-5 list-disc space-y-2">
        <li>
          <M>{String.raw`\Tor^A_0(M, N)_{\mathscr{R}} \cong M \otimes_A N`}</M>, canonically.
          Reason: as tensoring is right-exact, and{' '}
          <M>{String.raw`A^{\oplus n_1} \to A^{\oplus n_0} \to N \to 0`}</M> is exact, we have that{' '}
          <M>{String.raw`M^{\oplus n_1} \to M^{\oplus n_0} \to M \otimes_A N \to 0`}</M> is exact,
          and hence that the homology of the truncated complex{' '}
          <M>{String.raw`M^{\oplus n_1} \to M^{\oplus n_0} \to 0`}</M> is{' '}
          <M>{String.raw`M \otimes_A N`}</M>.
        </li>
        <li>
          If <M>{String.raw`M \otimes \cdot`}</M> is exact (i.e., <M>{String.raw`M`}</M> is{' '}
          <em>flat</em>, <Ref to="/ch01#s1.6">§1.6.11</Ref>), then{' '}
          <M>{String.raw`\Tor^A_i(M, N)_{\mathscr{R}} = 0`}</M> for all{' '}
          <M>{String.raw`i > 0`}</M>. (This characterizes flatness, see Exercise 23.1.D.)
        </li>
      </ul>

      <p>
        Now given two modules <M>{String.raw`N`}</M> and <M>{String.raw`N'`}</M> and resolutions{' '}
        <M>{String.raw`\mathscr{R}`}</M> and <M>{String.raw`\mathscr{R}'`}</M> of{' '}
        <M>{String.raw`N`}</M> and <M>{String.raw`N'`}</M>, we can &ldquo;lift&rdquo; any morphism{' '}
        <M>{String.raw`N \to N'`}</M> to a morphism of the two resolutions:
      </p>

      <MD>{String.raw`\begin{array}{ccccccccccccc}
\cdots & \longrightarrow & A^{\oplus n_i} & \longrightarrow & \cdots & \longrightarrow & A^{\oplus n_1} & \longrightarrow & A^{\oplus n_0} & \longrightarrow & N & \longrightarrow & 0 \\
 & & \big\downarrow & & & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & A^{\oplus n'_i} & \longrightarrow & \cdots & \longrightarrow & A^{\oplus n'_1} & \longrightarrow & A^{\oplus n'_0} & \longrightarrow & N' & \longrightarrow & 0
\end{array}`}</MD>

      <p>
        We do this inductively on <M>{String.raw`i`}</M>. Here we use the freeness of{' '}
        <M>{String.raw`A^{\oplus n_i}`}</M>: if <M>{String.raw`a_1, \ldots, a_{n_i}`}</M> are
        generators of <M>{String.raw`A^{\oplus n_i}`}</M>, to lift the map{' '}
        <M>{String.raw`b\colon A^{\oplus n_i} \to A^{\oplus n'_{i-1}}`}</M> (the composition of the{' '}
        <C id="differential">differential</C>{' '}
        <M>{String.raw`A^{\oplus n_i} \to A^{\oplus n_{i-1}}`}</M> with the previously constructed{' '}
        <M>{String.raw`A^{\oplus n_{i-1}} \to A^{\oplus n'_{i-1}}`}</M>) to{' '}
        <M>{String.raw`c\colon A^{\oplus n_i} \to A^{\oplus n'_i}`}</M>, we arbitrarily lift{' '}
        <M>{String.raw`b(a_j)`}</M> from <M>{String.raw`A^{\oplus n'_{i-1}}`}</M> to{' '}
        <M>{String.raw`A^{\oplus n'_i}`}</M>, and declare this to be{' '}
        <M>{String.raw`c(a_j)`}</M>. (Warning for people who care about such things: we are using
        the <C id="axiom-of-choice">Axiom of Choice</C> here.)
      </p>

      <p>
        Denote the choice of lifts by{' '}
        <M>{String.raw`\mathscr{R} \to \mathscr{R}'`}</M>. Now truncate both complexes (remove
        column <M>{String.raw`N \to N'`}</M>) and tensor with <M>{String.raw`M`}</M>. Maps of
        complexes induce maps of homology (<Ref to="/ch01#n1.6.D">Exercise 1.6.D</Ref>), so we have
        described maps (a priori depending on{' '}
        <M>{String.raw`\mathscr{R} \to \mathscr{R}'`}</M>)
      </p>

      <MD>{String.raw`\Tor^A_i(M, N)_{\mathscr{R}} \to \Tor^A_i(M, N')_{\mathscr{R}'}.`}</MD>

      <p>
        We say two maps of complexes{' '}
        <M>{String.raw`f\colon C_\bullet \to C'_\bullet`}</M> and{' '}
        <M>{String.raw`g\colon C_\bullet \to C'_\bullet`}</M> are{' '}
        <strong><C id="homotopy">homotopic</C></strong> if there is a sequence of maps{' '}
        <M>{String.raw`w\colon C_i \to C'_{i+1}`}</M> such that{' '}
        <M>{String.raw`f - g = dw + wd`}</M>.
      </p>

      <Exercise num="23.1.A">
        <p>Show that two homotopic maps give the same map on homology.</p>
      </Exercise>

      <Exercise num="23.1.B" title="crucial">
        <p>
          Show that any two lifts <M>{String.raw`\mathscr{R} \to \mathscr{R}'`}</M> are homotopic.
        </p>
      </Exercise>

      <p>
        We now pull these observations together. (Be sure to digest these completely!)
      </p>

      <p>
        (1) We get a map of <M>{String.raw`A`}</M>-modules{' '}
        <M>{String.raw`\Tor^A_i(M, N)_{\mathscr{R}} \to \Tor^A_i(M, N')_{\mathscr{R}'}`}</M>,
        independent of the lift <M>{String.raw`\mathscr{R} \to \mathscr{R}'`}</M>.
      </p>

      <p>
        (2) Hence for any two resolutions <M>{String.raw`\mathscr{R}`}</M> and{' '}
        <M>{String.raw`\mathscr{R}'`}</M> of an <M>{String.raw`A`}</M>-module{' '}
        <M>{String.raw`N`}</M>, we get a <em>canonical</em> isomorphism{' '}
        <M>{String.raw`\Tor^A_i(M, N)_{\mathscr{R}} \cong \Tor^A_i(M, N)_{\mathscr{R}'}`}</M>.
        Here&rsquo;s why. Choose lifts <M>{String.raw`\mathscr{R} \to \mathscr{R}'`}</M> and{' '}
        <M>{String.raw`\mathscr{R}' \to \mathscr{R}`}</M>. The composition{' '}
        <M>{String.raw`\mathscr{R} \to \mathscr{R}' \to \mathscr{R}`}</M> is homotopic to the
        identity (as it is a lift of the identity map <M>{String.raw`N \to N`}</M>). Thus if{' '}
        <M>{String.raw`f_{\mathscr{R} \to \mathscr{R}'}\colon \Tor^A_i(M, N)_{\mathscr{R}} \to \Tor^A_i(M, N)_{\mathscr{R}'}`}</M>{' '}
        is the map induced by <M>{String.raw`\mathscr{R} \to \mathscr{R}'`}</M>, and similarly{' '}
        <M>{String.raw`f_{\mathscr{R}' \to \mathscr{R}}`}</M> is the map induced by{' '}
        <M>{String.raw`\mathscr{R}' \to \mathscr{R}`}</M>, then{' '}
        <M>{String.raw`f_{\mathscr{R}' \to \mathscr{R}} \circ f_{\mathscr{R} \to \mathscr{R}'}`}</M>{' '}
        is the identity, and similarly{' '}
        <M>{String.raw`f_{\mathscr{R} \to \mathscr{R}'} \circ f_{\mathscr{R}' \to \mathscr{R}}`}</M>{' '}
        is the identity.
      </p>

      <p>
        (3) Hence <M>{String.raw`\Tor^A_i(M, \cdot)`}</M> doesn&rsquo;t depend on the choice of
        resolution. It is a covariant functor{' '}
        <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_A`}</M>.
      </p>

      <Expand kind="widget" title="Pad the resolution and watch nothing happen">
        <p>
          Point (2) is the load-bearing one, and it is easy to believe only once you have watched a
          resolution be changed and the answer refuse to move. Padding a free resolution with copies
          of the &ldquo;identity&rdquo; complex <M>{String.raw`A \xrightarrow{\ =\ } A`}</M> is the
          cheapest way to change it: the ranks grow, but kernel and cokernel are untouched, before
          and after tensoring.
        </p>
        <ResolutionIndependenceWidget />
      </Expand>

      <Remark num="23.1.1">
        <p>
          Note that if <M>{String.raw`N`}</M> is a free module, then{' '}
          <M>{String.raw`\Tor^A_i(M, N) = 0`}</M> for all <M>{String.raw`M`}</M> and all{' '}
          <M>{String.raw`i > 0`}</M>, as <M>{String.raw`N`}</M> has the trivial resolution{' '}
          <M>{String.raw`0 \to N \to N \to 0`}</M> (it is &ldquo;its own resolution&rdquo;).
        </p>
      </Remark>

      <p>Finally, we get long exact sequences:</p>

      <Proposition num="23.1.2">
        <p>
          For any short exact sequence (23.1.0.1) we get a long exact sequence of Tor&rsquo;s
          (23.1.0.2).
        </p>
      </Proposition>

      <Proof>
        <p>
          Given a short exact sequence (23.1.0.1), choose resolutions of{' '}
          <M>{String.raw`N'`}</M> and <M>{String.raw`N''`}</M>. Then use these to get a resolution
          for <M>{String.raw`N`}</M> as follows.
        </p>

        <EqTag tag="23.1.2.1">{String.raw`\begin{array}{ccccccccc}
 & & 0 & & 0 & & 0 & & \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & A^{\oplus n'_1} & \longrightarrow & A^{\oplus n'_0} & \longrightarrow & N' & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & A^{\oplus (n'_1 + n''_1)} & \longrightarrow & A^{\oplus (n'_0 + n''_0)} & \longrightarrow & N & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & A^{\oplus n''_1} & \longrightarrow & A^{\oplus n''_0} & \longrightarrow & N'' & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
 & & 0 & & 0 & & 0 & &
\end{array}`}</EqTag>

        <p>
          The map{' '}
          <M>{String.raw`A^{\oplus (n'_{i+1} + n''_{i+1})} \to A^{\oplus (n'_i + n''_i)}`}</M> is
          the composition{' '}
          <M>{String.raw`A^{\oplus n'_{i+1}} \to A^{\oplus n'_i} \into A^{\oplus (n'_i + n''_i)}`}</M>{' '}
          along with a lift of{' '}
          <M>{String.raw`A^{\oplus n''_{i+1}} \to A^{\oplus n''_i}`}</M> to{' '}
          <M>{String.raw`A^{\oplus (n'_i + n''_i)}`}</M> ensuring that the middle row is a{' '}
          <em>complex</em>.
        </p>

        <Exercise num="23.1.C">
          <p>
            Verify that it is possible to choose such a lift of{' '}
            <M>{String.raw`A^{\oplus n''_{i+1}} \to A^{\oplus n''_i}`}</M> to{' '}
            <M>{String.raw`A^{\oplus (n'_i + n''_i)}`}</M>.
          </p>
        </Exercise>

        <p>
          Hence the middle row of (23.1.2.1) is <em>exact</em> (not just a complex), using the long
          exact sequence in <C id="cohomology">cohomology</C> (
          <Ref to="/ch01#n1.6.6">Theorem 1.6.6</Ref>), and the fact that the top and bottom rows are
          exact. Thus the middle row is a resolution, and (23.1.2.1) is a short exact sequence of
          resolutions. (This is sometimes called the <em>horseshoe construction</em>, as the filling
          in of the middle row looks like filling in the middle of a horseshoe.) It may be helpful
          to notice that the columns other than the &ldquo;<M>{String.raw`N`}</M>-column&rdquo; are
          all &ldquo;direct sum exact sequences&rdquo;, and the horizontal maps in the middle row are
          &ldquo;block upper triangular&rdquo;.
        </p>

        <p>
          Then truncate (removing the right column{' '}
          <M>{String.raw`0 \to N' \to N \to N'' \to 0`}</M>), tensor with{' '}
          <M>{String.raw`M`}</M> (obtaining a short exact sequence of complexes) and take cohomology,
          yielding the desired long exact sequence.
        </p>
      </Proof>

      <Expand kind="widget" title="Fill in the middle of the horseshoe">
        <p>
          The horseshoe is a genuine mechanism: the two legs are handed to you, and the middle row is
          then completely determined up to one choice — the lift of Exercise 23.1.C, which becomes
          the off-diagonal block of a block upper triangular matrix. Slide the ranks of the two legs
          and watch the middle row and the shape of its differential respond.
        </p>
        <HorseshoeWidget />
      </Expand>

      <Expand kind="widget" title="Count your way along the long exact sequence">
        <p>
          Once Proposition 23.1.2 is available, the long exact sequence for a concrete short exact
          sequence of abelian groups is a finite list of finite groups, and exactness can be checked
          by multiplying orders. The <M>{String.raw`\Tor_1`}</M> term is exactly the amount by which
          the naive right-exact sequence fails to be exact on the left.
        </p>
        <TorLongExactWidget />
      </Expand>

      <Exercise num="23.1.D">
        <p>
          Show that the following are equivalent conditions on an <M>{String.raw`A`}</M>-module{' '}
          <M>{String.raw`M`}</M>.
        </p>
        <p>(i) <M>{String.raw`M`}</M> is flat.</p>
        <p>
          (ii) <M>{String.raw`\Tor^A_i(M, N) = 0`}</M> for all <M>{String.raw`i > 0`}</M> and all{' '}
          <M>{String.raw`A`}</M>-modules <M>{String.raw`N`}</M>.
        </p>
        <p>
          (iii) <M>{String.raw`\Tor^A_1(M, N) = 0`}</M> for all <M>{String.raw`A`}</M>-modules{' '}
          <M>{String.raw`N`}</M>.
        </p>
      </Exercise>

      <Caution num="23.1.3">
        <p>
          Given that free modules are immediately seen to be flat, you might think that
          Exercise 23.1.D implies Remark 23.1.1. This would follow if we knew that{' '}
          <M>{String.raw`\Tor^A_i(M, N) \cong \Tor^A_i(N, M)`}</M>, which is clear for{' '}
          <M>{String.raw`i = 0`}</M> (as <M>{String.raw`\otimes`}</M> is symmetric), but we
          won&rsquo;t know this about <M>{String.raw`\Tor_i`}</M> when <M>{String.raw`i > 0`}</M>{' '}
          until Exercise 23.3.A.
        </p>
      </Caution>

      <Exercise num="23.1.E">
        <p>
          Show that the connecting homomorphism <M>{String.raw`\delta`}</M> constructed above is
          independent of all of choices (of resolutions, etc.). Try to do this with as little
          annoyance as possible. (Possible hint: given two sets of choices used to build (23.1.2.1),
          build a map — a three-dimensional diagram — from one version of (23.1.2.1) to the other
          version.)
        </p>
      </Exercise>

      <Exercise num="23.1.F" title="unimportant">
        <p>
          Show that <M>{String.raw`\Tor^A_i(M, \cdot)`}</M> is an <em>additive</em>{' '}
          <C id="additive-functor">functor</C> (<Ref to="/ch01#n1.6.1">Definition 1.6.1</Ref>). (We
          won&rsquo;t use this later, so feel free to skip it.)
        </p>
      </Exercise>

      <p>We have thus established the foundations of Tor.</p>
    </Section>
  )
}
