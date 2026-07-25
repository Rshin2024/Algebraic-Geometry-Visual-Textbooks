import { Section, M, C, Expand, Exercise, Theorem, Ref } from '@/ui'
import { PushforwardModuleWidget, CoherencePushforwardWidget } from './widgets'

export default function S1602() {
  return (
    <Section num="16.2" title="Pushforwards of quasicoherent sheaves">
      <p>
        We begin with the pushforwards, for which we have already done much of the work.
      </p>

      <p>
        The main moral of this section is that in &ldquo;reasonable&rdquo; situations, the
        pushforward of a quasicoherent sheaf is quasicoherent, and that this can be understood in
        terms of one of the module constructions defined above. We begin with a motivating example:
      </p>

      <Exercise num="16.2.A">
        <p>
          Let <M>{String.raw`\pi \colon \Spec A \to \Spec B`}</M> be a morphism of{' '}
          <C id="affine-scheme">affine schemes</C>, and suppose <M>{String.raw`M`}</M> is an{' '}
          <M>{String.raw`A`}</M>-module, so <M>{String.raw`\widetilde{M}`}</M> is a quasicoherent
          sheaf on <M>{String.raw`\Spec A`}</M>. Give an isomorphism{' '}
          <M>{String.raw`\pi_* \widetilde{M} \to \widetilde{M_B}`}</M>. (Hint: There is only one
          reasonable way to proceed: look at <C id="distinguished-open-set">distinguished open
          sets</C>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Restriction of scalars, seen as a map of spaces">
        <p>
          Pushforward along <M>{String.raw`\pi \colon \Spec A \to \Spec B`}</M> does nothing at all
          to the module <M>{String.raw`M`}</M>: it is the same abelian group, remembered only as a{' '}
          <M>{String.raw`B`}</M>-module. What changes is the <em>space</em> it sits on, and the
          picture that goes with it. Take <M>{String.raw`B = k[y] \to A = k[x]`}</M> with{' '}
          <M>{String.raw`y \mapsto x^d`}</M>: the <M>{String.raw`d`}</M> points of{' '}
          <M>{String.raw`\Spec A`}</M> over a point of <M>{String.raw`\Spec B`}</M> get bundled into
          a single stalk downstairs, and that is exactly why{' '}
          <M>{String.raw`\pi_* \sO_X`}</M> has rank <M>{String.raw`d`}</M>.
        </p>
        <PushforwardModuleWidget />
      </Expand>

      <p>
        In particular, <M>{String.raw`\pi_* \widetilde{M}`}</M> is quasicoherent. Perhaps more
        important, this implies that the pushforward of a quasicoherent sheaf under an{' '}
        <C id="affine-morphism">affine morphism</C> is also quasicoherent.
      </p>

      <Exercise num="16.2.B">
        <p>
          If <M>{String.raw`\pi \colon X \to Y`}</M> is an affine morphism, show that{' '}
          <M>{String.raw`\pi_*`}</M> is an <C id="exact-functor">exact functor</C>{' '}
          <M>{String.raw`\mathit{QCoh}_X \to \mathit{QCoh}_Y`}</M>.
        </p>
      </Exercise>

      <p>
        The following result, proved earlier, generalizes the fact that the pushforward of a
        quasicoherent sheaf under an affine morphism is also quasicoherent.
      </p>

      <Theorem num="16.2.1" title="Exercise 13.3.F">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
            <C id="quasicompact">quasicompact</C> <C id="quasiseparated">quasiseparated</C>{' '}
            morphism, and <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on{' '}
            <M>{String.raw`X`}</M>. Then <M>{String.raw`\pi_* \sF`}</M> is a quasicoherent sheaf on{' '}
            <M>{String.raw`Y`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        <C id="coherent-sheaf">Coherent sheaves</C> do not always push forward to coherent sheaves.
        For example, consider the structure morphism{' '}
        <M>{String.raw`\pi \colon \A^1_k \to \Spec k`}</M>, corresponding to{' '}
        <M>{String.raw`k \to k[t]`}</M>. Then <M>{String.raw`\pi_* \sO_{\A^1_k}`}</M> is the
        quasicoherent sheaf corresponding to <M>{String.raw`k[t]`}</M>, which is not a finitely
        generated <M>{String.raw`k`}</M>-module. But in good situations, coherent sheaves do push
        forward. For example:
      </p>

      <Exercise num="16.2.C">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
          <C id="finite-morphism">finite morphism</C> of{' '}
          <C id="locally-noetherian-scheme">locally Noetherian schemes</C>. If{' '}
          <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M>, show that{' '}
          <M>{String.raw`\pi_* \sF`}</M> is a coherent sheaf. Hint: Show first that{' '}
          <M>{String.raw`\pi_* \sO_X`}</M> is <C id="finite-type-sheaf">finite type</C>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Which morphisms keep coherence, and why">
        <p>
          The contrast between the two examples above is entirely about how big a fiber is. For a
          finite morphism the pushforward of <M>{String.raw`\sO_X`}</M> is a{' '}
          <M>{String.raw`\sO_Y`}</M>-module of finite rank &mdash; you can list a basis. For{' '}
          <M>{String.raw`\A^1_k \to \Spec k`}</M> the &ldquo;fiber&rdquo; is the whole line, and the
          list <M>{String.raw`1, t, t^2, \dots`}</M> never ends. Turn the dial and watch which side
          of the divide you are on.
        </p>
        <CoherencePushforwardWidget />
      </Expand>

      <p>
        Once we define <C id="sheaf-cohomology">cohomology of quasicoherent sheaves</C>, we will
        quickly prove that if <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
        <M>{String.raw`\P^n_k`}</M>, then <M>{String.raw`\Gamma(\P^n_k, \sF)`}</M> is a
        finite-dimensional <M>{String.raw`k`}</M>-module, and more generally if{' '}
        <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`\Proj S_\bullet`}</M>, then{' '}
        <M>{String.raw`\Gamma(\Proj S_\bullet, \sF)`}</M> is a coherent{' '}
        <M>{String.raw`A`}</M>-module (where <M>{String.raw`S_0 = A`}</M>). This is a special case
        of the fact that the &ldquo;pushforwards of coherent sheaves by{' '}
        <C id="projective-morphism">projective morphisms</C> are also coherent sheaves&rdquo; (
        <Ref to="/ch18#n18.8.1">Theorem 18.8.1(d)</Ref>). (The notion of projective morphism, a
        relative version of <M>{String.raw`\Proj S_\bullet \to \Spec A`}</M>, will be defined in{' '}
        <Ref to="/ch17#s17.3">&sect;17.3</Ref>.)
      </p>

      <p>
        More generally, given <C id="noetherian-ring">Noetherian</C> hypotheses, pushforwards of
        coherent sheaves by <C id="proper-morphism">proper morphisms</C> are also coherent sheaves
        (Grothendieck&rsquo;s <Ref to="/ch18#n18.9.1">Coherence Theorem 18.9.1</Ref>).
      </p>
    </Section>
  )
}
