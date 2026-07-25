import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Definition, RunIn, Stars, Cite, Ref,
} from '@/ui'
import { FlasqueWidget, NoProjectivesWidget, SpectralPageWidget } from './widgets'

export default function S23_4() {
  return (
    <Section num="23.4" title="Derived functor cohomology of O-modules">
      <p>
        We wish to apply the machinery of derived functors to define{' '}
        <C id="sheaf-cohomology">cohomology</C> of{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaves</C> on a scheme{' '}
        <M>{String.raw`X`}</M>. Rather than working in the category{' '}
        <M>{String.raw`\mathit{QCoh}_X`}</M>, for a number of reasons it is simpler to work in the
        larger category <C id="o-module"><M>{String.raw`\mathit{Mod}_{\sO_X}`}</M></C> (but see
        Unimportant Remark 23.5.7).
      </p>

      <Theorem num="23.4.1">
        <p>
          Suppose <M>{String.raw`(X, \sO_X)`}</M> is a{' '}
          <C id="ringed-space">ringed space</C>. Then the category of{' '}
          <M>{String.raw`\sO_X`}</M>-modules <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> has enough
          injectives.
        </p>
      </Theorem>

      <p>
        As a side benefit (of use to others more than us), taking{' '}
        <M>{String.raw`\sO_X = \Z`}</M>, we see that the category of{' '}
        <C id="sheaf">sheaves</C> of abelian groups on a fixed{' '}
        <C id="topological-space">topological space</C> have enough injectives.
      </p>

      <p>
        <RunIn>23.4.2. <em>Proof.</em></RunIn> We prove Theorem 23.4.1 in a series of exercises,
        following Godement, <Cite k="GrS" at="p. 27-28" />. Suppose <M>{String.raw`\sF`}</M> is an{' '}
        <M>{String.raw`\sO_X`}</M>-module. We will exhibit an injection{' '}
        <M>{String.raw`\sF \into \mathscr{Q}'`}</M> into an injective{' '}
        <M>{String.raw`\sO_X`}</M>-module. For each <M>{String.raw`p \in X`}</M>, choose an
        inclusion <M>{String.raw`\sF_p \into Q_p`}</M> into an injective{' '}
        <M>{String.raw`\sO_{X,p}`}</M>-module (possible as the category of{' '}
        <M>{String.raw`\sO_{X,p}`}</M>-modules has enough injectives, Exercise 23.2.K).
      </p>

      <Exercise num="23.4.A">
        <p>
          Show that the <C id="skyscraper-sheaf">skyscraper sheaf</C>{' '}
          <M>{String.raw`\mathscr{Q}_p := i_{p,*}Q_p`}</M>, with module{' '}
          <M>{String.raw`Q_p`}</M> at point <M>{String.raw`p \in X`}</M>, is an injective{' '}
          <M>{String.raw`\sO_X`}</M>-module. (You can cleverly do this by abstract nonsense, using
          Exercise 23.5.B, but it is just as quick to do it by hand.)
        </p>
      </Exercise>

      <Exercise num="23.4.B" title="easy">
        <p>
          Show that the direct product (possibly infinite) of injective objects in an abelian
          category is also injective.
        </p>
      </Exercise>

      <p>
        By the previous two exercises,{' '}
        <M>{String.raw`\mathscr{Q}' := \prod_{p \in X} \mathscr{Q}_p`}</M> is an injective{' '}
        <M>{String.raw`\sO_X`}</M>-module.
      </p>

      <Exercise num="23.4.C" title="easy">
        <p>
          By considering <C id="stalk">stalks</C>, show that the natural map{' '}
          <M>{String.raw`\sF \to \mathscr{Q}'`}</M> is an injection.
        </p>
      </Exercise>

      <p>This completes the proof of Theorem 23.4.1.</p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>We can now make a number of definitions.</p>

      <Definition num="23.4.3">
        <p>
          If <M>{String.raw`(X, \sO_X)`}</M> is a ringed space, and <M>{String.raw`\sF`}</M> is an{' '}
          <M>{String.raw`\sO_X`}</M>-module, define <M>{String.raw`H^i(X, \sF)`}</M> as{' '}
          <M>{String.raw`R^i\Gamma(X, \sF)`}</M>. If furthermore{' '}
          <M>{String.raw`\pi\colon (X, \sO_X) \to (Y, \sO_Y)`}</M> is a map of ringed spaces, we have{' '}
          <strong><C id="higher-pushforward">higher pushforwards</C></strong> (or{' '}
          <strong>derived pushforwards</strong>){' '}
          <M>{String.raw`R^i\pi_*\colon \mathit{Mod}_{\sO_X} \to \mathit{Mod}_{\sO_Y}`}</M>.
        </p>
      </Definition>

      <p>
        We have defined these notions earlier in special cases, for quasicoherent sheaves on
        quasicompact separated schemes (for <M>{String.raw`H^i`}</M>), or for quasicompact separated
        morphisms of schemes (for <M>{String.raw`R^i\pi_*`}</M>), in{' '}
        <Ref to="/ch18">Chapter 18</Ref>. We will soon (<Ref to="/ch23#s23.5">§23.5</Ref>) show that
        these older definitions agree with Definition 23.4.3. Thus the derived functor definition
        applies much more generally than our Čech definition. But it is worthwhile to note that
        almost everything we use will come out of the Čech definition. A notable exception is the
        Leray spectral sequence, which we now discuss.
      </p>

      <p><RunIn>23.4.4. The Leray spectral sequence.</RunIn></p>

      <Theorem num="23.4.5" title="Leray spectral sequence">
        <p>
          Suppose <M>{String.raw`\pi\colon (X, \sO_X) \to (Y, \sO_Y)`}</M> is a morphism of ringed
          spaces. Show that for any <M>{String.raw`\sO_X`}</M>-module <M>{String.raw`\sF`}</M>, there
          is a spectral sequence with <M>{String.raw`E_2`}</M> term given by{' '}
          <M>{String.raw`H^q(Y, R^p\pi_*\sF)`}</M> abutting to{' '}
          <M>{String.raw`H^{p+q}(X, \sF)`}</M>.
        </p>
      </Theorem>

      <Expand kind="widget" title="Leray, on the same grid as Grothendieck">
        <p>
          The Leray spectral sequence is Theorem 23.3.5 with{' '}
          <M>{String.raw`F = \pi_*`}</M> and <M>{String.raw`G = \Gamma(Y, \cdot)`}</M>, so it lives
          on exactly the same grid: the horizontal axis measures how far{' '}
          <M>{String.raw`\pi_*`}</M> is from exact (the fibres of{' '}
          <M>{String.raw`\pi`}</M> having cohomology), and the vertical axis measures the cohomology
          of <M>{String.raw`Y`}</M>. Switch the preset and watch only the labels change.
        </p>
        <SpectralPageWidget />
      </Expand>

      <p>
        This is an immediate consequence of the Grothendieck composition-of-functors spectral
        sequence (Theorem 23.3.5) once we prove that the{' '}
        <C id="pushforward">pushforward</C> of an injective{' '}
        <M>{String.raw`\sO`}</M>-module is an acyclic <M>{String.raw`\sO`}</M>-module. We do this
        now.
      </p>

      <Definition num="23.4.6">
        <p>
          We make an intermediate definition that is independently important. A sheaf{' '}
          <M>{String.raw`\sF`}</M> on a topological space is{' '}
          <strong><C id="flasque-sheaf">flasque</C></strong> (also sometimes called{' '}
          <em>flabby</em>) if all <C id="restriction-map">restriction maps</C> are surjective, i.e.,
          if <M>{String.raw`\mathrm{res}_{U \subset V}\colon \sF(V) \to \sF(U)`}</M> is surjective for
          all <M>{String.raw`U \subset V`}</M>.
        </p>
      </Definition>

      <Expand kind="widget" title="Which sheaves are flasque, and why it is a strong condition">
        <p>
          Flasqueness asks for something a sheaf of functions almost never has: that <em>every</em>{' '}
          local section extends. Two of the smallest sheaves in the book sit on opposite sides of the
          line, and the reason is entirely visible — a constant sheaf notices when an open set breaks
          into pieces, a skyscraper cannot notice anything away from its point.
        </p>
        <FlasqueWidget />
      </Expand>

      <Exercise num="23.4.D">
        <p>Suppose <M>{String.raw`(X, \sO_X)`}</M> is a ringed space.</p>
        <p>(a) Show that if</p>
        <EqTag tag="23.4.6.1">{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</EqTag>
        <p>
          is an exact sequence of <M>{String.raw`\sO_X`}</M>-modules, and{' '}
          <M>{String.raw`\sF'`}</M> is flasque, then (23.4.6.1) is exact on sections over any open
          set <M>{String.raw`U`}</M>, i.e.{' '}
          <M>{String.raw`0 \to \sF'(U) \to \sF(U) \to \sF''(U) \to 0`}</M> is exact.
        </p>
        <p>
          (b) Given an exact sequence (23.4.6.1), if <M>{String.raw`\sF'`}</M> is flasque, show that{' '}
          <M>{String.raw`\sF`}</M> is flasque if and only if <M>{String.raw`\sF''`}</M> is flasque.
        </p>
      </Exercise>

      <Exercise num="23.4.E" title="easy: pushforward of flasques are flasque">
        <p>
          (a) Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a{' '}
          <C id="continuous-map">continuous map</C> of topological spaces, and{' '}
          <M>{String.raw`\sF`}</M> is a flasque sheaf of sets on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\pi_*\sF`}</M> is a flasque sheaf on <M>{String.raw`Y`}</M>.
        </p>
        <p>
          (b) Suppose <M>{String.raw`\pi\colon (X, \sO_X) \to (Y, \sO_Y)`}</M> is a morphism of ringed
          spaces, and <M>{String.raw`\sF`}</M> is a flasque{' '}
          <M>{String.raw`\sO_X`}</M>-module. Show that <M>{String.raw`\pi_*\sF`}</M> is a flasque{' '}
          <M>{String.raw`\sO_Y`}</M>-module.
        </p>
      </Exercise>

      <Exercise num="23.4.F" title="injective sheaves are flasque">
        <p>
          Suppose <M>{String.raw`(X, \sO_X)`}</M> is a ringed space, and{' '}
          <M>{String.raw`\mathscr{Q}`}</M> is an injective <M>{String.raw`\sO_X`}</M>-module. Show
          that <M>{String.raw`\mathscr{Q}`}</M> is flasque. Hint: If{' '}
          <M>{String.raw`U \subset V \subset X`}</M>, then describe an injection of{' '}
          <M>{String.raw`\sO_X`}</M>-modules{' '}
          <M>{String.raw`0 \to (i_V)_! \sO_V \to (i_U)_! \sO_U`}</M>, where{' '}
          <M>{String.raw`i_U\colon U \into X`}</M> and{' '}
          <M>{String.raw`i_V\colon V \into X`}</M> are the obvious{' '}
          <C id="open-embedding">open embeddings</C>. Apply the exact contravariant functor{' '}
          <M>{String.raw`\Hom(\cdot, \mathscr{Q})`}</M>. (The morphisms{' '}
          <M>{String.raw`(i_V)_!`}</M> and <M>{String.raw`(i_U)_!`}</M> are{' '}
          <C id="extension-by-zero">extensions by zero</C>, see{' '}
          <Ref to="/ch02#n2.7.G">Exercise 2.7.G</Ref>. Now might be a good time to do that Exercise.)
        </p>
      </Exercise>

      <Exercise num="23.4.G" title="flasque implies Γ-acyclic">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a flasque{' '}
          <M>{String.raw`\sO_X`}</M>-module. Show that <M>{String.raw`\sF`}</M> is{' '}
          <M>{String.raw`\Gamma`}</M>-acyclic (that <M>{String.raw`H^i(X, \sF) = 0`}</M> for{' '}
          <M>{String.raw`i > 0`}</M>, §23.3.2) as follows. As{' '}
          <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> has enough injectives, choose an inclusion of{' '}
          <M>{String.raw`\sF`}</M> into some injective <M>{String.raw`\sI`}</M>, and call its{' '}
          <C id="cokernel">cokernel</C> <M>{String.raw`\sG`}</M>:
        </p>
        <MD>{String.raw`0 \to \sF \to \sI \to \sG \to 0.`}</MD>
        <p>
          Then <M>{String.raw`\sI`}</M> is flasque by Exercise 23.4.F, so{' '}
          <M>{String.raw`\sG`}</M> is flasque by Exercise 23.4.D(b). Take the long exact sequence in
          (derived functor) cohomology, and show that{' '}
          <M>{String.raw`H^1(X, \sF) = 0`}</M>. Your argument works for <em>any</em> flasque sheaf{' '}
          <M>{String.raw`\sF`}</M>, so <M>{String.raw`H^1(X, \sG) = 0`}</M> as well. Show that{' '}
          <M>{String.raw`H^2(X, \sF) = 0`}</M>. Turn this into an induction.
        </p>
      </Exercise>

      <p>
        Thus if <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of ringed spaces, and{' '}
        <M>{String.raw`\sI`}</M> is an injective <M>{String.raw`\sO_X`}</M>-module, then{' '}
        <M>{String.raw`\sI`}</M> is flasque (Exercise 23.4.F), so <M>{String.raw`\pi_*\sI`}</M> is
        flasque (Exercise 23.4.E(b)), so <M>{String.raw`\pi_*\sI`}</M> is acyclic for the functor{' '}
        <M>{String.raw`\Gamma`}</M> (Exercise 23.4.G), so this completes the proof of the Leray
        spectral sequence (Theorem 23.4.5).
      </p>
      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Exercise num="23.4.H">
        <p>
          Extend the Leray spectral sequence (Theorem 23.4.5) to deal with a composition of higher
          pushforwards for
        </p>
        <MD>{String.raw`(X, \sO_X) \xrightarrow{\ \pi\ } (Y, \sO_Y) \xrightarrow{\ \rho\ } (Z, \sO_Z).`}</MD>
      </Exercise>

      <p>
        <RunIn>
          23.4.7. <Stars n={2} />The category of <M>{String.raw`\sO_X`}</M>-modules need not have
          enough projectives.
        </RunIn>{' '}
        In contrast to Theorem 23.4.1, the category of <M>{String.raw`\sO_X`}</M>-modules need not
        have enough projectives. For example, let <M>{String.raw`X`}</M> be{' '}
        <M>{String.raw`\P^1_k`}</M> with the <C id="zariski-topology">Zariski-topology</C> (in fact
        we will need very little about <M>{String.raw`X`}</M> — only that it is not an{' '}
        <em>Alexandrov space</em>), but take <M>{String.raw`\sO_X`}</M> to be the{' '}
        <C id="constant-sheaf">constant sheaf</C> <M>{String.raw`\underline{\Z}`}</M>. We will see
        that <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> — i.e., the category of sheaves of abelian
        groups on <M>{String.raw`X`}</M> — does not have enough projectives. If{' '}
        <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> had enough projectives, then there would be a
        surjection <M>{String.raw`\psi\colon \mathscr{P} \to \underline{\Z}`}</M> from a projective
        sheaf. Fix a <C id="closed-point">closed point</C> <M>{String.raw`q \in X`}</M>. We will show
        that the map on stalks{' '}
        <M>{String.raw`\psi_q\colon \mathscr{P}_q \to \underline{\Z}_q`}</M> is the zero map,
        contradicting the surjectivity of <M>{String.raw`\psi`}</M>. For each open subset{' '}
        <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M>, denote by{' '}
        <M>{String.raw`\underline{\Z}_U`}</M> the extension to <M>{String.raw`X`}</M> of the constant
        sheaf associated to <M>{String.raw`\Z`}</M> on <M>{String.raw`U`}</M> by{' '}
        <M>{String.raw`0`}</M> (<Ref to="/ch02#n2.7.G">Exercise 2.7.G</Ref> —{' '}
        <M>{String.raw`\underline{\Z}_U(V) = \Z`}</M> if <M>{String.raw`V \subset U`}</M>, and{' '}
        <M>{String.raw`\underline{\Z}_U(V) = 0`}</M> otherwise). For each open neighborhood{' '}
        <M>{String.raw`V`}</M> of <M>{String.raw`q`}</M>, let <M>{String.raw`W`}</M> be a strictly
        smaller open neighborhood. Consider the surjection{' '}
        <M>{String.raw`\underline{\Z}_{X-q} \oplus \underline{\Z}_W \to \underline{\Z}`}</M>. By
        projectivity of <M>{String.raw`\mathscr{P}`}</M>, the surjection{' '}
        <M>{String.raw`\psi`}</M> lifts to{' '}
        <M>{String.raw`\mathscr{P} \to \underline{\Z}_{X-q} \oplus \underline{\Z}_W`}</M>. The map{' '}
        <M>{String.raw`\mathscr{P}(V) \to \underline{\Z}(V)`}</M> factors through{' '}
        <M>{String.raw`\underline{\Z}_{X-q}(V) \oplus \underline{\Z}_W(V) = 0`}</M>, and hence must
        be the zero map. Thus the map{' '}
        <M>{String.raw`\psi_q\colon \mathscr{P}_q \to \underline{\Z}_q`}</M> map is zero as well (do
        you see why?) as desired.
      </p>

      <Expand kind="widget" title="Squeeze the neighbourhood until the map dies">
        <p>
          The argument is a squeeze, and the squeezing is the mechanism. The two summands are chosen
          so that a fixed neighbourhood <M>{String.raw`V`}</M> of <M>{String.raw`q`}</M> is contained
          in neither of them: not in <M>{String.raw`X - q`}</M> because it contains{' '}
          <M>{String.raw`q`}</M>, and not in <M>{String.raw`W`}</M> because{' '}
          <M>{String.raw`W`}</M> was chosen strictly smaller. So both groups of sections are{' '}
          <M>{String.raw`0`}</M>, the lift has nowhere to go, and passing to the limit over{' '}
          <M>{String.raw`V`}</M> kills the map on stalks.
        </p>
        <NoProjectivesWidget />
      </Expand>
    </Section>
  )
}
