import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout, Plot, Axes, Dot, Seg, Note, Band, Curve,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The nth order formal neighborhood of a fiber: same points, fatter functions. */
function ThickeningWidget() {
  const [n, setN] = useState(1)
  const [showY, setShowY] = useState(true)
  const fuzz = 0.055 * (n + 1)
  return (
    <WidgetFrame
      title="Xₙ: the nth order formal neighborhood of a fiber"
      onReset={() => { setN(1); setShowY(true) }}
      caption={
        <>
          If <M>{String.raw`Z \subset W`}</M> is cut out by <M>{String.raw`\sI`}</M>, the closed
          subscheme cut out by <M>{String.raw`\sI^{n+1}`}</M> is the{' '}
          <M>{String.raw`n`}</M>th order formal neighborhood. Every{' '}
          <M>{String.raw`X_n`}</M> has the <em>same underlying topological space</em> as the fiber —
          only the structure sheaf grows. So <M>{String.raw`H^i(X_n, \sF|_{X_n})`}</M> is a sequence
          of groups on one fixed space, and the Theorem on Formal Functions computes its limit.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={6} />
        <Toggle label="show the base Y" value={showY} onChange={setShowY} />
        <Readout label="cut out by" value={`m^${n + 1}`} />
        <Readout label="underlying space" value="unchanged" />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.6, 2.4]} height={240}>
        <Band lo={() => 1.2 - fuzz} hi={() => 1.2 + fuzz} fill="#a78bfa55" />
        <Seg from={[-2, 1.2]} to={[2, 1.2]} stroke="#7c3aed" width={2} />
        <Note x={-2.1} y={1.85}>X (the fiber sits inside)</Note>
        <Note x={1.05} y={1.35}>Xₙ</Note>
        <Seg from={[0, 1.1]} to={[0, 0.1]} stroke="#44403c" arrow />
        <Note x={0.12} y={0.55}>π</Note>
        {showY && (
          <>
            <Curve f={(x) => -0.6 - 0.06 * x * x} stroke="#1c1917" width={1.6} />
            <Dot x={0} y={-0.6} label="q" />
            <Note x={1.9} y={-0.45}>Y</Note>
          </>
        )}
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        The purple line is the fiber; the shaded fuzz is the extra nilpotent information carried by{' '}
        <M>{String.raw`\sO_{X_n}`}</M>. Push <M>{String.raw`n`}</M> up and the fuzz thickens, but
        never spreads sideways.
      </p>
    </WidgetFrame>
  )
}

/**
 * The warning after Theorem 29.4.2: the finite-level maps (29.4.1.1) can be
 * badly behaved, yet the limit map (29.4.1.2) is an isomorphism.
 */
function FiniteLevelWarningWidget() {
  const [n, setN] = useState(2)
  const [wellBehaved, setWellBehaved] = useState(false)
  // stylised "sizes" of the two sides at each level
  const left = (k: number) => 3 + k
  const right = (k: number) => (wellBehaved ? 3 + k : 3 + k + (k % 3 === 1 ? 2 : 0))
  return (
    <WidgetFrame
      title="Finite level versus the limit"
      onReset={() => { setN(2); setWellBehaved(false) }}
      caption={
        <>
          The base change maps (29.4.1.1) at each finite <M>{String.raw`n`}</M> need not be
          isomorphisms — that is the explicit warning after Theorem 29.4.2, and it is why
          Chapter 28 was necessary at all. What the Theorem on Formal Functions asserts is that after
          passing to <M>{String.raw`\varprojlim`}</M>, the discrepancies cancel and (29.4.1.2)
          <em> is</em> an isomorphism.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={7} />
        <Toggle label="pretend the finite levels agree" value={wellBehaved} onChange={setWellBehaved} />
        <Readout label="(29.4.1.1) at this n" value={left(n) === right(n) ? 'iso' : 'not iso'} />
        <Readout label="(29.4.1.2) in the limit" value="iso — Theorem 29.4.2" />
      </Row>
      <div className="mt-2 space-y-1">
        {Array.from({ length: 8 }, (_, k) => (
          <div key={k} className={`flex items-center gap-2 text-[12px] ${k === n ? 'font-semibold' : 'opacity-60'}`}>
            <span className="w-6 shrink-0 text-right font-mono text-stone-600">{k}</span>
            <span className="h-3 rounded bg-violet-500" style={{ width: `${left(k) * 16}px` }} />
            <span className="text-stone-400">→</span>
            <span className="h-3 rounded bg-teal-500" style={{ width: `${right(k) * 16}px` }} />
            <span className="font-mono text-[11px] text-stone-500">
              {left(k) === right(k) ? 'iso' : 'not iso'}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Purple: <M>{String.raw`H^i(X_B,\sF|_{X_B})/\fm^n H^i(X_B,\sF|_{X_B})`}</M>. Teal:{' '}
        <M>{String.raw`H^i(X_n, \sF|_{X_n})`}</M>.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S294() {
  return (
    <Section num="29.4" title="The Theorem on Formal Functions">
      <p>
        Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is{' '}
        <C id="proper-morphism">proper morphism</C> of{' '}
        <C id="locally-noetherian-scheme">locally Noetherian schemes</C>, and{' '}
        <M>{String.raw`\sF`}</M> is a <C id="coherent-sheaf">coherent sheaf</C> on{' '}
        <M>{String.raw`X`}</M>, so <C id="higher-direct-image"><M>{String.raw`R^i\pi_*\sF`}</M></C>{' '}
        is a coherent sheaf (Grothendieck’s Coherence Theorem 18.9.1). Fix a point{' '}
        <M>{String.raw`q \in Y`}</M>. We already have a sense that there is an imperfect relationship
        between the <C id="fiber-of-a-sheaf">fiber</C> of <M>{String.raw`R^i\pi_*\sF`}</M> at{' '}
        <M>{String.raw`q`}</M> and the <C id="sheaf-cohomology">cohomology</C> of{' '}
        <M>{String.raw`\sF`}</M> “on the fiber <M>{String.raw`X_q`}</M>”, and much of Chapter 28 was
        devoted to making this precise.
      </p>
      <p>
        The Theorem on Formal Functions deals with this issue in a different way. Rather than
        comparing the fiber of <M>{String.raw`R^i\pi_*\sF`}</M> with the cohomology of{' '}
        <M>{String.raw`\sF`}</M> restricted to the fiber, it gives a precise isomorphism between
        information on “infinitesimal thickenings” of the situation.
      </p>

      <p>
        <RunIn>29.4.1.</RunIn> We now make this more precise. If <M>{String.raw`Z`}</M> is a{' '}
        <C id="closed-subscheme">closed subscheme</C> of <M>{String.raw`W`}</M> cut out by{' '}
        <C id="ideal-sheaf">ideal sheaf</C> <M>{String.raw`\sI`}</M>, we say that the closed
        subscheme cut out by <M>{String.raw`\sI^{n+1}`}</M> is the{' '}
        <strong><M>{String.raw`n`}</M>th order formal</strong> (or{' '}
        <strong>infinitesimal</strong>) <strong>neighborhood</strong> (or{' '}
        <strong>thickening</strong>) of <M>{String.raw`Z`}</M> (in <M>{String.raw`W`}</M>). The
        phrase “formal neighborhood” without mention of an “order” refers to the information
        contained in all of these neighborhoods at once, often in the form of a limit of the sort we
        will soon describe. (This also leads us to the notion of{' '}
        <em><C id="formal-scheme">formal schemes</C></em>, an important notion we will nonetheless
        not need.)
      </p>

      <Expand kind="widget" title="Thicken a fiber, one order at a time">
        <p>
          The whole theorem is a statement about one tower of thickenings, so it pays to see it
          moving. Note the key structural fact: all the <M>{String.raw`X_n`}</M> share a single
          underlying topological space, so the groups <M>{String.raw`H^i(X_n, \sF|_{X_n})`}</M> form
          an honest inverse system of sheaf cohomologies on <em>one</em> space.
        </p>
        <ThickeningWidget />
      </Expand>

      <p>
        We turn now to our situation of interest. Rather than the fiber of{' '}
        <M>{String.raw`R^i\pi_*\sF`}</M> at <M>{String.raw`q`}</M>, we consider its completion: we
        take the <C id="stalk">stalk</C> at <M>{String.raw`q`}</M>, and complete it at{' '}
        <M>{String.raw`\fm_{Y,q}`}</M>. Rather than the cohomology of <M>{String.raw`\sF`}</M> along
        the fiber, we consider the cohomology of <M>{String.raw`\sF`}</M> when restricted to the{' '}
        <M>{String.raw`n`}</M>th formal neighborhood <M>{String.raw`X_n`}</M> of the fiber, and take
        the limit. The Theorem of Formal Functions says that these are canonically identified.
      </p>
      <p>
        Before we state the Theorem on Formal Functions, we need to be precise about what these
        limits are, and how they are defined. To concentrate on the essential, we do this in the
        special case where <M>{String.raw`q`}</M> is a <em>closed</em> point of{' '}
        <M>{String.raw`Y`}</M>, and leave the (mild) extension to the general case to you
        (Exercise 29.4.A).
      </p>
      <p>
        We deal first with <M>{String.raw`R^i\pi_*\sF`}</M>. It is helpful to note that by
        Exercise 29.2.B, we can compute the restriction to the <M>{String.raw`n`}</M>th formal
        neighborhood either by restricting/tensoring to the stalk{' '}
        <M>{String.raw`\Spec \sO_{Y,q}`}</M>, or in any affine open neighborhood of{' '}
        <M>{String.raw`q \in Y`}</M>.
      </p>
      <p>
        For convenience, we pick an <C id="affine-open">affine open neighborhood</C>{' '}
        <M>{String.raw`\Spec B \subset Y`}</M> of <M>{String.raw`q`}</M>. (Again, by
        Exercise 29.2.B, it won’t matter which affine open subset we take.) Define{' '}
        <M>{String.raw`X_B := \pi^{-1}(\Spec B)`}</M> for convenience. Let{' '}
        <M>{String.raw`\fm \subset B`}</M> be the maximal ideal corresponding to{' '}
        <M>{String.raw`q`}</M>. Then <M>{String.raw`\widehat{R^i\pi_*(\sF)}_q`}</M> is canonically
        the completion of the coherent <M>{String.raw`B`}</M>-module{' '}
        <M>{String.raw`H^i(X_B, \sF|_{X_B})`}</M> at <M>{String.raw`\fm`}</M>:
      </p>
      <MD>{String.raw`\widehat{R^i\pi_*(\sF)}_q = \varprojlim H^i(X_B, \sF|_{X_B})/\fm^n H^i(X_B, \sF|_{X_B}).`}</MD>
      <p>
        We turn next to the cohomology of <M>{String.raw`\sF`}</M> on thickenings of the fiber. We
        have <C id="closed-embedding">closed embeddings</C>{' '}
        <M>{String.raw`X_n \into X_{n+1}`}</M>, and thus maps of cohomology groups{' '}
        <M>{String.raw`H^i(X_{n+1}, \sF|_{X_{n+1}}) \to H^i(X_n, \sF|_{X_n})`}</M>. We have base
        change maps
      </p>
      <EqTag tag="29.4.1.1">{String.raw`H^i(X_B, \sF|_{X_B})/\fm^n H^i(X_B, \sF|_{X_B}) \to H^i(X_n, \sF|_{X_n})`}</EqTag>
      <p>(see (28.1.0.3)) such that the square</p>
      <MD>{String.raw`\begin{array}{ccc}
H^i(X_B, \sF|_{X_B})/\fm^{n+1} H^i(X_B, \sF|_{X_B}) & \longrightarrow & H^i(X_{n+1}, \sF|_{X_{n+1}}) \\[2pt]
\Big\downarrow & & \Big\downarrow \\[2pt]
H^i(X_B, \sF|_{X_B})/\fm^{n} H^i(X_B, \sF|_{X_B}) & \longrightarrow & H^i(X_{n}, \sF|_{X_{n}})
\end{array}`}</MD>
      <p>
        commutes. (Do you see why? Basically, this is again because they are base change maps.) Thus
        we have an induced map of limits:
      </p>
      <EqTag tag="29.4.1.2">{String.raw`\widehat{R^i\pi_*(\sF)}_q \to \varprojlim H^i(X_n, \sF|_{X_n}).`}</EqTag>

      <Exercise num="29.4.A">
        <p>
          Extend the previous discussion to the case where <M>{String.raw`q`}</M> is not closed.
        </p>
      </Exercise>

      <p>The Theorem on Formal Functions states that this is an isomorphism.</p>

      <Theorem num="29.4.2" title="Theorem on Formal Functions">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a proper morphism of locally
            Noetherian schemes, <M>{String.raw`\sF`}</M> is a coherent sheaf on{' '}
            <M>{String.raw`X`}</M>, and <M>{String.raw`q \in Y`}</M>. Then (29.4.1.2) is an
            isomorphism for all <M>{String.raw`i \geq 0`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        Warning: the Theorem on Formal Functions does <em>not</em> imply anything about the maps “at
        finite level”, i.e., about (29.4.1.1) for “finite <M>{String.raw`n`}</M>”.
      </p>

      <Expand kind="widget" title="Why the warning matters">
        <p>
          It is tempting to read Theorem 29.4.2 as saying that the base change maps (29.4.1.1) are
          isomorphisms. They are not. The theorem only controls the inverse limit. Toggle the
          switch to see the difference between the two claims.
        </p>
        <FiniteLevelWarningWidget />
      </Expand>

      <p>
        The proof of Theorem 29.4.2 is quite subtle, and is postponed to the double-starred{' '}
        <Ref to="/ch29#s29.8">§29.8</Ref>. We first give some important applications.
      </p>
    </Section>
  )
}
