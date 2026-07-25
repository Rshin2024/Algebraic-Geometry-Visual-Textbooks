import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Theorem, Lemma, Proof, Fig, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout, Stepper, Choice, Diagram,
  Plot, Axes, Curve, Dot, Seg, Note, Band,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The idempotent contradiction behind Zariski's Connectedness Lemma. */
function IdempotentWidget() {
  const [n, setN] = useState(2)
  const [split, setSplit] = useState(true)
  const fuzz = 0.05 + 0.035 * n
  return (
    <WidgetFrame
      title="Two idempotents in a local ring"
      onReset={() => { setN(2); setSplit(true) }}
      caption={
        <>
          If the fiber breaks as <M>{String.raw`X_1 \sqcup X_2`}</M>, then so does every formal
          neighborhood (they share a topological space), so the functions{' '}
          <M>{String.raw`e_1, e_2`}</M> survive into{' '}
          <M>{String.raw`\widehat{\sO_{Y,q}}`}</M>. But that ring is <em>local</em>{' '}
          (Exercise 29.5.A), and in a local ring <M>{String.raw`e_1e_2 = 0`}</M> forces both into the
          maximal ideal, so <M>{String.raw`e_1 + e_2 \neq 1`}</M>. Contradiction.
        </>
      }
    >
      <Row>
        <Slider label={<>order n</>} value={n} onChange={setN} min={0} max={6} />
        <Toggle label="fiber is disconnected" value={split} onChange={setSplit} />
        <Readout label="e₁ + e₂" value={split ? '1' : '—'} />
        <Readout label="e₁e₂" value={split ? '0' : '—'} />
        <Readout label="both in m?" value={split ? 'yes — contradiction' : 'no idempotents'} />
      </Row>
      <Plot xDomain={[-2.3, 2.3]} yDomain={[-1.9, 2.6]} height={250}>
        {split ? (
          <>
            <Band lo={() => 2.0 - fuzz} hi={() => 2.0 + fuzz} fill="#a78bfa55" />
            <Band lo={() => 1.1 - fuzz} hi={() => 1.1 + fuzz} fill="#5eead455" />
            <Dot x={0} y={2.0} label="X₁" />
            <Dot x={0} y={1.1} label="X₂" />
            <Note x={0.6} y={2.0}>e₁ = 1 here, 0 below</Note>
            <Note x={0.6} y={1.1}>e₂ = 1 here, 0 above</Note>
          </>
        ) : (
          <>
            <Band lo={() => 1.55 - fuzz} hi={() => 1.55 + fuzz} fill="#a78bfa55" />
            <Dot x={0} y={1.55} label="π⁻¹(q)" />
          </>
        )}
        <Seg from={[0, 0.85]} to={[0, -0.25]} stroke="#44403c" arrow />
        <Note x={0.12} y={0.3}>π</Note>
        <Curve f={(x) => -0.9 - 0.05 * x * x} stroke="#1c1917" width={1.6} />
        <Dot x={0} y={-0.9} label="q" labelDy={16} />
        <Note x={1.9} y={-0.7}>Y</Note>
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        The shaded fuzz is the <M>{String.raw`n`}</M>th order formal neighborhood. Thickening never
        reconnects the two pieces — that is exactly why the idempotents descend to the limit.
      </p>
    </WidgetFrame>
  )
}

/** Stein factorization: contract the connected parts of the fibers. */
function SteinFactorizationWidget() {
  const [q, setQ] = useState(0.9)
  const near = Math.abs(q) < 0.28
  return (
    <WidgetFrame
      title="Stein factorization contracts the continuous parts of fibers"
      onReset={() => setQ(0.9)}
      caption={
        <>
          <M>{String.raw`Y' = \mathit{Spec}\,\pi_*\sO_X`}</M> is finite over{' '}
          <M>{String.raw`Y`}</M>, and its points over <M>{String.raw`q`}</M> are precisely the
          connected components of <M>{String.raw`\pi^{-1}(q)`}</M>. So{' '}
          <M>{String.raw`\alpha`}</M> squashes each connected component to a point (it is{' '}
          <M>{String.raw`\sO`}</M>-connected) and <M>{String.raw`\beta`}</M> merely remembers how
          many components there were.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`q`}</M>} value={q} onChange={setQ} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="π⁻¹(q)" value={near ? 'a P¹ and a point' : 'two points'} />
        <Readout label="# components" value={2} />
        <Readout label="# points of β⁻¹(q)" value={2} />
      </Row>
      <Plot xDomain={[-2.3, 2.3]} yDomain={[-2.4, 2.9]} height={280}>
        {/* X, upstairs */}
        <Curve f={(x) => 2.1 + 0.12 * Math.sin(2 * x)} stroke="#7c3aed" width={2} />
        <Curve f={(x) => 1.25 + 0.1 * Math.cos(1.7 * x)} stroke="#0d9488" width={2} />
        <Seg from={[0, 1.25]} to={[0, 2.1]} stroke="#0d9488" width={2} />
        <Note x={-2.25} y={2.55}>X</Note>
        <Seg from={[q, -0.05]} to={[q, 2.75]} stroke="#d6d3d1" dash="3 3" />
        <Dot x={q} y={2.1 + 0.12 * Math.sin(2 * q)} />
        {near
          ? <Seg from={[q, 1.25 + 0.1 * Math.cos(1.7 * q)]} to={[q, 2.1 + 0.12 * Math.sin(2 * q)]} stroke="#0d9488" width={3.5} />
          : <Dot x={q} y={1.25 + 0.1 * Math.cos(1.7 * q)} />}
        {/* Y', middle */}
        <Curve f={(x) => 0.15 + 0.06 * Math.sin(2 * x)} stroke="#44403c" width={1.6} />
        <Curve f={(x) => -0.45 + 0.05 * Math.cos(1.7 * x)} stroke="#44403c" width={1.6} />
        <Note x={-2.25} y={0.55}>Y′</Note>
        <Seg from={[q, -1.35]} to={[q, 0.3]} stroke="#d6d3d1" dash="3 3" />
        <Dot x={q} y={0.15 + 0.06 * Math.sin(2 * q)} r={3.4} />
        <Dot x={q} y={-0.45 + 0.05 * Math.cos(1.7 * q)} r={3.4} />
        {/* Y, downstairs */}
        <Curve f={() => -1.7} stroke="#1c1917" width={1.6} />
        <Note x={-2.25} y={-1.35}>Y</Note>
        <Dot x={q} y={-1.7} label="q" labelDy={16} />
        <Note x={1.35} y={0.95}>β finite</Note>
        <Note x={1.35} y={2.65}>α is O-connected</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Desingularizing a curve by repeated blow-ups, watching pₐ fall. */
function DesingularizeWidget() {
  const [steps, setSteps] = useState(0)
  const [profile, setProfile] = useState<'nodes' | 'mixed'>('nodes')
  // each entry is the δ cost of a singularity, resolved one blow-up at a time
  const sings = profile === 'nodes' ? [1, 1, 1, 1] : [1, 1, 2, 1]
  const total = sings.reduce((a, b) => a + b, 0)
  const geometric = 2
  const resolved = Math.min(steps, total)
  const pa = geometric + total - resolved
  return (
    <WidgetFrame
      title="Blow up, and watch the arithmetic genus fall"
      onReset={() => { setSteps(0); setProfile('nodes') }}
      caption={
        <>
          The termination argument of <Ref to="/ch29#s29.5">§29.5.4</Ref> is exactly this counter:{' '}
          <M>{String.raw`p_a`}</M> is a non-negative integer, blowing up a singular point strictly
          decreases it, and <M>{String.raw`p_a(\widetilde{C})`}</M> is a floor. So the loop must
          stop, and when it stops the curve is nonsingular.
        </>
      }
    >
      <Row>
        <Choice
          value={profile}
          onChange={setProfile}
          options={[{ value: 'nodes', label: '4 nodes' }, { value: 'mixed', label: '3 nodes + a tacnode' }]}
        />
        <Stepper label="blow-ups" value={steps} onChange={setSteps} min={0} max={total} />
      </Row>
      <Row>
        <Readout label="pₐ(C)" value={pa} />
        <Readout label="pₐ(C̃)" value={geometric} />
        <Readout label="δ remaining" value={total - resolved} />
        <Readout label="status" value={resolved === total ? 'nonsingular — stop' : 'still singular'} />
      </Row>
      <div className="mt-2 space-y-1">
        {Array.from({ length: total + 1 }, (_, k) => (
          <div key={k} className={`flex items-center gap-2 text-[12px] ${k === resolved ? '' : 'opacity-50'}`}>
            <span className="w-16 shrink-0 text-right font-mono text-stone-600">step {k}</span>
            <span className="h-3 rounded bg-violet-500" style={{ width: `${(geometric + total - k) * 26}px` }} />
            <span className="font-mono text-stone-500">pₐ = {geometric + total - k}</span>
          </div>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S295() {
  return (
    <Section num="29.5" title="Zariski’s Connectedness Lemma and Stein Factorization">
      <p>
        We now state and prove Zariski’s Connectedness Lemma, which was mentioned in{' '}
        <Ref to="/ch28#s28.1">§28.1.8</Ref>.
      </p>

      <Lemma num="29.5.1" title="Zariski’s Connectedness Lemma">
        <p>
          <em>
            If a proper morphism <M>{String.raw`\pi \colon X \to Y`}</M> of locally Noetherian
            schemes is <M>{String.raw`\sO`}</M>-connected (see{' '}
            <Ref to="/ch28#s28.1">§28.1.7</Ref>), then <M>{String.raw`\pi^{-1}(q)`}</M> is connected
            for every <M>{String.raw`q \in Y`}</M>.
          </em>
        </p>
      </Lemma>

      <p>The proof requires the following result.</p>

      <Exercise num="29.5.A" title="easy — the completion of a local ring is a local ring">
        <p>
          Suppose <M>{String.raw`(A,\fm)`}</M> is a Noetherian local ring. Show that the completion
          of <M>{String.raw`A`}</M> along <M>{String.raw`\fm`}</M>,{' '}
          <M>{String.raw`\widehat{A} := \varprojlim A/\fm^n`}</M>, is a local ring, with maximal
          ideal <M>{String.raw`\fm\widehat{A}`}</M>. Hint: show that any element of{' '}
          <M>{String.raw`\widehat{A}`}</M> not in <M>{String.raw`\fm\widehat{A}`}</M> is invertible.
        </p>
      </Exercise>

      <Proof>
        <p>
          Assume otherwise that there is some <M>{String.raw`q \in Y`}</M> such that{' '}
          <M>{String.raw`\pi^{-1}(q)`}</M> is not connected, say{' '}
          <M>{String.raw`\pi^{-1}(q) = X_1 \coprod X_2`}</M> (where <M>{String.raw`X_1`}</M> and{' '}
          <M>{String.raw`X_2`}</M> are nonempty open subsets of the fiber, see Figure 29.3). Then the{' '}
          <M>{String.raw`n`}</M>th order formal neighborhood of <M>{String.raw`\pi^{-1}(q)`}</M>,
          having the same topological space, is also disconnected. We use the useful trick of{' '}
          <C id="idempotent">idempotents</C> (Remark 3.6.3). Let <M>{String.raw`e_1`}</M> be the
          function <M>{String.raw`1`}</M> on <M>{String.raw`X_1`}</M> and{' '}
          <M>{String.raw`0`}</M> on <M>{String.raw`X_2`}</M>, and let <M>{String.raw`e_2`}</M> be the
          function <M>{String.raw`1`}</M> on <M>{String.raw`X_2`}</M> and{' '}
          <M>{String.raw`0`}</M> on <M>{String.raw`X_1`}</M>. These functions make sense for any
          order formal neighborhood, and they have natural images in the inverse limit. Thus we get
          nonzero elements{' '}
          <M>{String.raw`e_1, e_2 \in \widehat{\sO_{Y,q}}`}</M> with{' '}
          <M>{String.raw`e_1 + e_2 = 1`}</M>, <M>{String.raw`e_1e_2 = 0`}</M>. Now,{' '}
          <M>{String.raw`\widehat{\sO_{Y,q}}`}</M> is a local ring (Exercise 29.5.A). But{' '}
          <M>{String.raw`e_1e_2 = 0`}</M> implies that neither <M>{String.raw`e_1`}</M> nor{' '}
          <M>{String.raw`e_2`}</M> is invertible (or else the other one would be{' '}
          <M>{String.raw`0`}</M>), so both <M>{String.raw`e_1`}</M> and <M>{String.raw`e_2`}</M> are
          in the maximal ideal, and hence <M>{String.raw`e_1 + e_2`}</M> can’t be{' '}
          <M>{String.raw`1`}</M>. We thus have a contradiction.
        </p>
      </Proof>

      <Fig id="29.3" />

      <Expand kind="widget" title="Run the idempotent argument">
        <p>
          The proof is a one-line collision between topology (a disconnected fiber gives two
          orthogonal idempotents) and algebra (a local ring has none). The only subtle step is that
          the idempotents survive the passage to the limit, and they do so because thickening does
          not change the underlying space.
        </p>
        <IdempotentWidget />
      </Expand>

      <p>
        <RunIn>29.5.2. Stein factorization.</RunIn> We next show the existence of a Stein
        factorization. We could have given this construction long before, but now Zariski’s
        Connectedness Lemma 29.5.1 will give us some impressive consequences.
      </p>

      <Theorem num="29.5.3" title="Stein Factorization Theorem">
        <p>
          <em>
            Any proper morphism <M>{String.raw`\pi \colon X \to Y`}</M> of locally Noetherian schemes
            can be factored into <M>{String.raw`\beta \circ \alpha`}</M>, where{' '}
            <M>{String.raw`\alpha \colon X \to Y'`}</M> is proper and{' '}
            <M>{String.raw`\sO`}</M>-connected (hence has connected fibers, by Zariski’s
            Connectedness Lemma 29.5.1), and <M>{String.raw`\beta \colon Y' \to Y`}</M> is a{' '}
            <C id="finite-morphism">finite morphism</C>.
          </em>
        </p>
      </Theorem>

      <Fig id="29.4" />

      <Expand kind="widget" title="Squash the fibers, then count them">
        <p>
          Stein factorization is a two-stroke machine: <M>{String.raw`\alpha`}</M> crushes each
          connected component of a fiber to a point, and <M>{String.raw`\beta`}</M> is the finite map
          recording how many components there were. Slide the base point and watch a fiber degenerate
          without ever changing the number of components.
        </p>
        <SteinFactorizationWidget />
      </Expand>

      <p>
        We note that by the Cancellation Theorem 10.1.19 for{' '}
        <C id="projective-morphism">projective morphisms</C>, if <M>{String.raw`\pi`}</M> is
        projective, then so is <M>{String.raw`\alpha`}</M> (as <M>{String.raw`\delta_\beta`}</M>,
        being a closed embedding, is projective).
      </p>
      <p>
        Although it is not in the statement of the theorem, the proof produces a{' '}
        <em>specific</em> factorization, which is called <em>the</em>{' '}
        <strong>Stein factorization</strong> of <M>{String.raw`\pi`}</M>. The picture to have in mind
        is that the Stein factorization (roughly) contracts the continuous parts of the fibers, in
        some canonical way; see Figure 29.4.
      </p>
      <p>
        As usual, the Noetherian hypotheses can be removed (see{' '}
        <Ref to="/bibliography#Stacks">[Stacks, tag 03H2]</Ref>).
      </p>

      <Proof of="the Stein Factorization Theorem 29.5.3">
        <p>
          By Grothendieck’s Coherence Theorem 18.9.1, <M>{String.raw`\pi_*\sO_X`}</M> is a coherent
          sheaf (of algebras) on <M>{String.raw`Y`}</M>. Define{' '}
          <M>{String.raw`Y' := \mathit{Spec}\,\pi_*\sO_X`}</M>, so (as{' '}
          <M>{String.raw`\pi_*\sO_X`}</M> is finite type) the{' '}
          <C id="structure-morphism">structure morphism</C>{' '}
          <M>{String.raw`\beta \colon Y' \to Y`}</M> is finite. We have a factorization
        </p>
        <Diagram
          cell={[150, 84]}
          nodes={[
            { id: 'X', at: [0, 0], label: 'X' },
            { id: 'Yp', at: [1, 0], label: 'Y′' },
            { id: 'Y', at: [0.5, 1], label: 'Y' },
          ]}
          arrows={[
            { from: 'X', to: 'Yp', label: 'α' },
            { from: 'X', to: 'Y', label: 'π' },
            { from: 'Yp', to: 'Y', label: 'β finite' },
          ]}
        />
        <p>
          Finally, we show that <M>{String.raw`\alpha`}</M> is <M>{String.raw`\sO`}</M>-connected. By
          the <C id="quasicoherent-sheaf">quasicoherence</C> of both{' '}
          <M>{String.raw`\sO_{Y'}`}</M> and <M>{String.raw`\alpha_*\sO_X`}</M>, it suffices to check
          on an affine cover of <M>{String.raw`Y'`}</M>. We choose as our affine cover of{' '}
          <M>{String.raw`Y'`}</M> the pullback of an affine cover of <M>{String.raw`Y`}</M>. If{' '}
          <M>{String.raw`U`}</M> is an affine open subset of <M>{String.raw`Y'`}</M>, then on{' '}
          <M>{String.raw`\beta^{-1}(U)`}</M>, on the level of rings,{' '}
          <M>{String.raw`\sO_{Y'} \to \alpha_*\sO_X`}</M> is precisely the isomorphism{' '}
          <M>{String.raw`\Gamma(U, \pi_*\sO_X) \to \Gamma(U, \pi_*\sO_X)`}</M>.
        </p>
      </Proof>

      <Exercise num="29.5.B">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism of locally Noetherian
          schemes, that is an isomorphism over a{' '}
          <C id="dense-open-subset">dense open subset</C> of <M>{String.raw`Y`}</M>. Suppose further
          that <M>{String.raw`Y`}</M> is <C id="normal-scheme">normal</C>. Show that{' '}
          <M>{String.raw`\pi`}</M> is <M>{String.raw`\sO`}</M>-connected. (This applies, for example,
          to blow-ups of smooth varieties under smooth centers.) Hence, by Zariski’s Connectedness
          Lemma 29.5.1, for every <M>{String.raw`q \in Y`}</M>,{' '}
          <M>{String.raw`\pi^{-1}(q)`}</M> is connected. This is called{' '}
          <strong><C id="zariskis-main-theorem">Zariski’s Main Theorem</C></strong> (the version for{' '}
          <C id="birational-morphism">birational morphisms</C>). Hint: Exercise 9.7.P.
        </p>
      </Exercise>

      <Exercise num="29.5.C">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> and{' '}
          <M>{String.raw`\pi' \colon X \to Y'`}</M> are two proper morphisms of locally Noetherian
          schemes, each contracting the same <em>connected</em> set of <M>{String.raw`X`}</M> (and an
          isomorphism elsewhere), and suppose <M>{String.raw`Y`}</M> and <M>{String.raw`Y'`}</M> are
          normal. Show that <M>{String.raw`\pi`}</M> and <M>{String.raw`\pi'`}</M> are the same (or
          more precisely, that there is an isomorphism{' '}
          <M>{String.raw`i \colon Y \to Y'`}</M> such that{' '}
          <M>{String.raw`\pi' = i \circ \pi`}</M>). Informal translation: If{' '}
          <M>{String.raw`X \to Y`}</M> has connected fibers, then <M>{String.raw`Y`}</M> is
          determined by just knowing the locus contracted on <M>{String.raw`X`}</M>. Hint: Identify{' '}
          <M>{String.raw`Y`}</M> and <M>{String.raw`Y'`}</M> as topological spaces, and then identify{' '}
          <M>{String.raw`\pi`}</M> and <M>{String.raw`\pi'`}</M> as maps of topological spaces. Use
          Stein factorization to recover the <C id="structure-sheaf">structure sheaf</C> as{' '}
          <M>{String.raw`\pi_*\sO_X`}</M>.
        </p>
      </Exercise>

      <Exercise num="29.5.D">
        <p>
          Show that the construction of the Stein factorization of a morphism{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> of locally Noetherian schemes commutes with any
          flat base change <M>{String.raw`Z \to Y`}</M> of locally Noetherian schemes.
        </p>
      </Exercise>

      <p>
        <RunIn>29.5.4. Resolution of singularities of curves.</RunIn>
      </p>
      <p>
        If <M>{String.raw`C`}</M> is a reduced projective curve over a{' '}
        <C id="field">field</C> <M>{String.raw`k`}</M>, then we can{' '}
        <C id="resolution-of-singularities">resolve its singularities</C> by normalization:{' '}
        <M>{String.raw`\nu \colon \widetilde{C} \to C`}</M>. (See Remark 22.4.6 for some discussion
        of resolution of singularities, and Theorem 12.5.8 for the reason why normal curves are
        nonsingular.) But as we have seen from examples, it requires luck and insight to figure out
        how to take an <C id="integral-closure">integral closure</C>, and I often have neither. We
        now take the (inspired) guesswork out of desingularization by explaining how to desingularize
        by blowing up. The algorithm is simple: we find a singular point, then blow it up, then look
        for more singular points to repeat the process. Clearly if there are no singular points to be
        found, then we are done; the problem is to show that this is guaranteed to terminate. We do
        this by making use of an integer invariant: the arithmetic genus. We must show (i) that if{' '}
        <M>{String.raw`p_a(C) = p_a(\widetilde{C})`}</M>, then <M>{String.raw`\nu`}</M> is an
        isomorphism — <M>{String.raw`C`}</M> is already nonsingular; (ii) if{' '}
        <M>{String.raw`C' \to C`}</M> is a birational morphism, then{' '}
        <M>{String.raw`p_a(C') \leq p_a(C)`}</M> (so <M>{String.raw`p_a(\widetilde{C})`}</M> will be
        a lower bound for the arithmetic genus throughout the process); and (iii) that blowing up a
        singular point decreases the arithmetic genus.
      </p>
      <p>
        To set up these results, we consider the following situation. Suppose{' '}
        <M>{String.raw`\pi \colon C' \to C`}</M> is a finite morphism (where{' '}
        <M>{String.raw`C`}</M> is as described in the previous paragraph, and{' '}
        <M>{String.raw`C'`}</M> is a reduced curve), that is an isomorphism away from a finite closed
        subset of <M>{String.raw`C`}</M>. Then the pullback map{' '}
        <M>{String.raw`\sO_C \to \pi_*\sO_{C'}`}</M> has no kernel, as <M>{String.raw`C`}</M> is
        reduced, and the map is an isomorphism on the <C id="generic-point">generic points</C> of the
        components of <M>{String.raw`C`}</M>. The cokernel <M>{String.raw`\sG`}</M> is{' '}
        <C id="support-of-a-sheaf">supported</C> on a finite set of closed points, and thus{' '}
        <M>{String.raw`H^i(C, \sG) = 0`}</M> for <M>{String.raw`i > 0`}</M>, and if{' '}
        <M>{String.raw`H^0(C, \sG) = 0`}</M>, then <M>{String.raw`\sG = 0`}</M>. From the exact
        sequence
      </p>
      <MD>{String.raw`0 \to \sO_C \to \pi_*\sO_{C'} \to \sG \to 0,`}</MD>
      <p>
        and the fact that <M>{String.raw`\pi`}</M> is <C id="affine-morphism">affine</C>,{' '}
        <M>{String.raw`\chi(C', \sO_{C'}) = \chi(C, \sO_C) + \chi(C, \sG)`}</M>, from which{' '}
        <M>{String.raw`p_a(C) \geq p_a(C')`}</M>, with equality if and only if{' '}
        <M>{String.raw`\pi`}</M> is <M>{String.raw`\sO`}</M>-connected (i.e.,{' '}
        <M>{String.raw`\sG = 0`}</M>).
      </p>

      <Exercise num="29.5.E">
        <p>
          Show that if <M>{String.raw`\pi`}</M> is <M>{String.raw`\sO`}</M>-connected, then{' '}
          <M>{String.raw`\pi`}</M> is an isomorphism. Hint: use Zariski’s Connectedness Lemma 29.5.1
          to show that the fibers are connected, and hence that <M>{String.raw`\pi`}</M> is
          bijective. Identify <M>{String.raw`C`}</M> and <M>{String.raw`C'`}</M> as topological
          spaces. Then use the isomorphism{' '}
          <M>{String.raw`\sO_C \to \pi_*\sO_C`}</M> to identify <M>{String.raw`C`}</M> and{' '}
          <M>{String.raw`C'`}</M> as <C id="ringed-space">ringed spaces</C>.
        </p>
      </Exercise>

      <p>
        To complete our strategy, it remains to show that if{' '}
        <M>{String.raw`\beta \colon C' \to C`}</M> is the blow-up of <M>{String.raw`C`}</M> at a
        point <M>{String.raw`p`}</M>, and <M>{String.raw`\beta`}</M> is an isomorphism, then{' '}
        <M>{String.raw`C`}</M> is already nonsingular at that point. But if{' '}
        <M>{String.raw`\beta`}</M> is an isomorphism, then <M>{String.raw`p`}</M> is the exceptional
        divisor, and hence <C id="effective-cartier-divisor">effective Cartier</C>, and hence cut out
        locally by a singular equation. But then{' '}
        <M>{String.raw`\fm_{C,p} \subset \sO_{C,p}`}</M> is{' '}
        <C id="principal-ideal">principal</C>, so <M>{String.raw`\sO_{C,p}`}</M> is a regular local
        ring of dimension <M>{String.raw`1`}</M>.
      </p>
      <p>
        (You should verify that we have completed our strategy. Can you extend this argument to the
        case where <M>{String.raw`C`}</M> is not projective?)
      </p>

      <Expand kind="widget" title="The termination counter">
        <p>
          The algorithm — find a singular point, blow it up, repeat — only works because there is a
          strictly decreasing non-negative integer attached to it. Step the counter and watch the
          genus fall to its floor.
        </p>
        <DesingularizeWidget />
      </Expand>

      <p>
        Resolution of singularities for surfaces will be briefly discussed in{' '}
        <Ref to="/ch29#s29.7">§29.7.4</Ref>.
      </p>
    </Section>
  )
}
