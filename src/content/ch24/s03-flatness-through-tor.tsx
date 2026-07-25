import { Section, M, MD, C, Expand, Remark, Exercise, RunIn } from '@/ui'
import { TorOfQuotientWidget, ShortExactPullbackWidget } from './widgets'

export default function S24_3() {
  return (
    <Section num="24.3" title="Flatness through Tor">
      <p>
        We defined the <M>{String.raw`\Tor`}</M> (bi-)functor in §23.1:{' '}
        <M>{String.raw`\Tor^A_i(M, N)`}</M> is obtained by taking a free{' '}
        <C id="resolution">resolution</C> of <M>{String.raw`N`}</M>, removing the{' '}
        <M>{String.raw`N`}</M>, tensoring it with <M>{String.raw`M`}</M>, and taking{' '}
        <C id="homology">homology</C>. Exercise 23.1.D characterized flatness in terms of{' '}
        <M>{String.raw`\Tor`}</M>: <M>{String.raw`M`}</M> is <M>{String.raw`A`}</M>-flat if{' '}
        <M>{String.raw`\Tor^A_1(M, N) = 0`}</M> for all <M>{String.raw`N`}</M>. In this section, we
        reap the easier benefits of this characterization, recalling key properties of{' '}
        <M>{String.raw`\Tor`}</M> when needed. In §24.4, we work harder to extract more from{' '}
        <M>{String.raw`\Tor`}</M>.
      </p>

      <p>
        It is sometimes possible to compute <M>{String.raw`\Tor`}</M> from its definition, as shown
        in the following exercise that we will use repeatedly.
      </p>

      <Exercise num="24.3.A">
        <p>
          Define <M>{String.raw`(M : x)`}</M> as{' '}
          <M>{String.raw`\{ m \in M : xm = 0 \} \subset M`}</M> — it consists of the elements of{' '}
          <M>{String.raw`M`}</M> annihilated by <M>{String.raw`x`}</M>. If <M>{String.raw`x`}</M> is
          not a <C id="zerodivisor">zerodivisor</C>, show that
        </p>
        <MD>{String.raw`\Tor^A_i(M, A/(x)) = \begin{cases} M/xM & \text{if } i = 0; \\ (M : x) & \text{if } i = 1; \\ 0 & \text{if } i > 1. \end{cases}`}</MD>
        <p>Hint: use the resolution</p>
        <MD>{String.raw`0 \to A \xrightarrow{\ \times x\ } A \to A/(x) \to 0`}</MD>
        <p>of <M>{String.raw`A/(x)`}</M>.</p>
      </Exercise>

      <Remark num="24.3.1">
        <p>
          As a corollary of Exercise 24.3.A, we see again that flat modules over an integral domain
          are torsion-free (and more generally, Observation 24.2.2). Also, Exercise 24.3.A gives the
          reason for the notation <M>{String.raw`\Tor`}</M> — it is short for <em>torsion</em>.
        </p>
      </Remark>

      <Expand kind="widget" title="Compute Tor by hand from the two-term resolution">
        <p>
          Over <M>{String.raw`\Z`}</M> everything in Exercise 24.3.A becomes a greatest common
          divisor, so you can watch <M>{String.raw`\Tor_1`}</M> switch on and off as you change the
          module and the ideal.
        </p>
        <TorOfQuotientWidget />
      </Expand>

      <Exercise num="24.3.B">
        <p>
          If <M>{String.raw`B`}</M> is <M>{String.raw`A`}</M>-flat, use the FHHF Theorem (Exercise
          1.6.H(c)) to give an isomorphism{' '}
          <M>{String.raw`B \otimes_A \Tor^A_i(M, N) \iso \Tor^B_i(B \otimes M, B \otimes N)`}</M>.
        </p>
      </Exercise>

      <p>
        Recall that the <M>{String.raw`\Tor`}</M> functor is symmetric in its entries (there is an
        isomorphism <M>{String.raw`\Tor^A_i(M, N) \leftrightarrow \Tor^A_i(N, M)`}</M>, Exercise
        23.3.A). This gives us a quick but very useful result.
      </p>

      <Exercise num="24.3.C" title="easy exercise">
        <p>
          If <M>{String.raw`0 \to N' \to N \to N'' \to 0`}</M> is an exact sequence of{' '}
          <M>{String.raw`A`}</M>-modules, and <M>{String.raw`N''`}</M> is flat (e.g., free), show
          that{' '}
          <M>{String.raw`0 \to M \otimes_A N' \to M \otimes_A N \to M \otimes_A N'' \to 0`}</M> is
          exact for any <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>.
        </p>
      </Exercise>

      <p>
        We would have cared about this result long before seeing <M>{String.raw`\Tor`}</M>, so it
        gives some motivation for learning about <M>{String.raw`\Tor`}</M>. (Unimportant side
        question: Can you prove this without <M>{String.raw`\Tor`}</M>, using a diagram chase?)
      </p>

      <Exercise num="24.3.D" title="important consequence of Exercise 24.3.C">
        <p>
          Suppose <M>{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</M> is a short exact sequence of
          quasicoherent sheaves on a scheme <M>{String.raw`Y`}</M>, and <M>{String.raw`\sF''`}</M> is
          flat (e.g., locally free). Show that if <M>{String.raw`\pi \colon X \to Y`}</M> is any
          morphism of schemes, the pulled back sequence{' '}
          <M>{String.raw`0 \to \pi^* \sF' \to \pi^* \sF \to \pi^* \sF'' \to 0`}</M> remains exact.
        </p>
      </Exercise>

      <Expand kind="widget" title="Which short exact sequences survive ⊗?">
        <p>
          The obstruction is <M>{String.raw`\Tor_1`}</M> of the right-hand term, and nothing else.
          Flip between a sequence with flat cokernel and one without.
        </p>
        <ShortExactPullbackWidget />
      </Expand>

      <Exercise num="24.3.E" title="cf. Exercise 13.5.B for the analogous facts about vector bundles">
        <p>
          Suppose <M>{String.raw`0 \to M' \to M \to M'' \to 0`}</M> is an exact sequence of{' '}
          <M>{String.raw`A`}</M>-modules.
        </p>
        <p>
          (a) If <M>{String.raw`M`}</M> and <M>{String.raw`M''`}</M> are both flat, show that{' '}
          <M>{String.raw`M'`}</M> is too. (Hint: Recall the{' '}
          <C id="long-exact-sequence">long exact sequence</C> for <M>{String.raw`\Tor`}</M>,
          Proposition 23.1.2. Also, use that <M>{String.raw`N`}</M> is flat if and only if{' '}
          <M>{String.raw`\Tor_i(N, N') = 0`}</M> for all <M>{String.raw`i > 0`}</M> and all{' '}
          <M>{String.raw`N'`}</M>, Exercise 23.1.D.)
        </p>
        <p>
          (b) If <M>{String.raw`M'`}</M> and <M>{String.raw`M''`}</M> are both flat, show that{' '}
          <M>{String.raw`M`}</M> is too. (Same hint.)
        </p>
        <p>
          (c) If <M>{String.raw`M'`}</M> and <M>{String.raw`M`}</M> are both flat, show that{' '}
          <M>{String.raw`M''`}</M> need not be flat.
        </p>
      </Exercise>

      <Exercise num="24.3.F">
        <p>
          If <M>{String.raw`0 \to M_0 \to M_1 \to \cdots \to M_n \to 0`}</M> is an exact sequence of
          flat <M>{String.raw`A`}</M>-modules, show that it remains exact upon tensoring with any
          other <M>{String.raw`A`}</M>-module. (Hint: as always, break the exact sequence into short
          exact sequences.)
        </p>
      </Exercise>

      <Exercise num="24.3.G" title="easy exercise">
        <p>
          If <M>{String.raw`0 \to M_0 \to M_1 \to \cdots \to M_n \to 0`}</M> is an exact sequence, and{' '}
          <M>{String.raw`M_i`}</M> is flat for <M>{String.raw`i > 0`}</M>, show that{' '}
          <M>{String.raw`M_0`}</M> is flat too. (Hint: as always, break the exact sequence into short
          exact sequences.)
        </p>
      </Exercise>

      <p>We will use the Exercises 24.3.F and 24.3.G later in this chapter.</p>

      <p id="n24.3.2" className="scroll-mt-24">
        <RunIn>
          24.3.2. Pulling back quasicoherent ideal sheaves of flat closed subschemes by arbitrary
          morphisms (promised in §24.2.9).
        </RunIn>
        Suppose
      </p>

      <MD>{String.raw`\begin{array}{ccc}
W & \xrightarrow{\ \alpha\ } & X \\
\big\downarrow & & \big\downarrow \\
Y & \xrightarrow{\ \beta\ } & Z
\end{array}`}</MD>

      <p>
        is a <C id="fibered-product">fibered product</C>, and <M>{String.raw`V \into X`}</M> is a
        closed subscheme. Then <M>{String.raw`Y \times_Z V`}</M> is a closed subscheme of{' '}
        <M>{String.raw`W`}</M> (§9.2.2). There are two possible senses in which{' '}
        <M>{String.raw`\sI_{V/X}`}</M> can be “pulled back” to <M>{String.raw`W`}</M>: as a
        quasicoherent sheaf <M>{String.raw`\alpha^* \sI_{V/X}`}</M>, and as the ideal of the “pulled
        back” closed subscheme <M>{String.raw`\sI_{Y \times_Z V / W}`}</M>. As pointed out in Remark
        16.3.9, these are not necessarily the same, but they are the same if{' '}
        <M>{String.raw`\beta`}</M> is flat. We now give another important case in which they are the
        same.
      </p>

      <Exercise num="24.3.H">
        <p>
          If <M>{String.raw`V`}</M> is flat over <M>{String.raw`Z`}</M> (with no hypotheses on{' '}
          <M>{String.raw`\beta`}</M>), show that{' '}
          <M>{String.raw`\alpha^* \sI_{V/X} \iso \sI_{Y \times_Z V / W}`}</M>. Hint: Easy Exercise
          24.3.C.
        </p>
      </Exercise>
    </Section>
  )
}
