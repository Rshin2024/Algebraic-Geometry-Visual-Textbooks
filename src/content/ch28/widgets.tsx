/**
 * Interactive machinery for Chapter 28 -- cohomology and base change.
 *
 * The chapter has no figures, so every widget here sits behind a collapsed
 * <Expand> after the paragraph that introduces the mechanism it models.  All of
 * them are deterministic, self-contained, and built only from the shared kit.
 *
 * The recurring "gear" of the chapter is Mumford's Key Theorem 28.2.1: the
 * pushforward of a proper flat family is computed by one fixed complex of free
 * modules, so every question about cohomology and base change becomes a
 * question about the ranks of matrices.  Several widgets below let the reader
 * turn exactly that crank.
 */
import { useState } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Dot, Seg, Note, Diagram, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const VIOLET = '#7c3aed'
const RED = '#dc2626'
const TEAL = '#0d9488'
const STONE = '#57534e'

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

function Verdict({ ok, yes = 'isomorphism', no = 'not an isomorphism' }: {
  ok: boolean; yes?: string; no?: string
}) {
  return (
    <span className={ok ? 'font-medium text-emerald-700' : 'font-medium text-rose-700'}>
      {ok ? yes : no}
    </span>
  )
}

/* ============================================================ 28.1.2  jumping */

/**
 * The example of §28.1.2: L on E x E, pushed forward along the second
 * projection.  h^0 of the fibre is 0 away from p_0 and 1 at p_0, while the
 * Euler characteristic never moves.
 */
export function FiberJumpWidget() {
  const [p, setP] = useState(0.5)
  const at0 = p === 0
  const h0 = at0 ? 1 : 0
  const grid: number[] = []
  for (let i = -4; i <= 4; i++) grid.push(i / 4)

  return (
    <WidgetFrame
      title="Cohomology jumping in a flat family"
      onReset={() => setP(0.5)}
      caption={
        <>
          The family is <M>{String.raw`\pi \colon E \times E \to E`}</M> (second projection) with{' '}
          <M>{String.raw`\sL = \sO(\Delta - p_0 \times E)`}</M>. Every fibre{' '}
          <M>{String.raw`\sL|_p`}</M> is a degree <M>{String.raw`0`}</M> line bundle on a genus{' '}
          <M>{String.raw`1`}</M> curve, so <M>{String.raw`\chi = 0`}</M> always &mdash; but{' '}
          <M>{String.raw`\sL|_p`}</M> is trivial exactly when <M>{String.raw`p = p_0`}</M>, and
          there and only there does <M>{String.raw`h^0`}</M> jump to{' '}
          <M>{String.raw`1`}</M>. The set where <M>{String.raw`h^0 \geq 1`}</M> is the closed
          point <M>{String.raw`\{p_0\}`}</M>: that is upper semicontinuity. And{' '}
          <M>{String.raw`\pi_*\sL = 0`}</M>, so the pushforward does <em>not</em> glue these
          numbers together.
        </>
      }
    >
      <Row>
        <Slider
          label={<M>{String.raw`p \in E`}</M>}
          value={p} onChange={setP} min={-1} max={1} step={0.25}
          format={(v) => (v === 0 ? 'p₀' : v.toFixed(2))}
        />
        <Readout label={<M>{String.raw`h^0(E, \sL|_p)`}</M>} value={h0} />
        <Readout label={<M>{String.raw`h^1(E, \sL|_p)`}</M>} value={h0} />
        <Readout label={<M>{String.raw`\chi`}</M>} value={0} />
        <Readout label={<M>{String.raw`\pi_*\sL`}</M>} value="0" />
      </Row>
      <Plot xDomain={[-1.25, 1.25]} yDomain={[-0.75, 1.8]} height={200}>
        <Seg from={[-1.2, 0]} to={[1.2, 0]} stroke="#a8a29e" />
        {grid.filter((g) => g !== 0).map((g) => (
          <Dot key={g} x={g} y={0} r={3} fill={STONE} />
        ))}
        <Dot x={0} y={1} r={4.5} fill={RED} />
        <Dot x={0} y={0} r={4} fill={RED} hollow />
        <Seg from={[p, -0.6]} to={[p, 1.6]} stroke={VIOLET} dash="3 3" />
        <Dot x={p} y={h0} r={5.5} fill={VIOLET} />
        <Note x={-1.2} y={1.5}>graph of p ↦ h⁰(E, ℒ|ₚ)</Note>
        <Note x={0} y={-0.55} anchor="middle">p₀</Note>
        <Note x={1.2} y={-0.55} anchor="end">the base E</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ====================================================== 28.1.0  base change */

const PSI_CASES = [
  { value: 'point', label: 'ψ: q → Y' },
  { value: 'general', label: 'ψ: Z → Y' },
  { value: 'flat', label: 'ψ flat' },
] as const
type PsiCase = (typeof PSI_CASES)[number]['value']

/** The two Cartesian squares (28.1.0.1) and (28.1.0.2), and what φ becomes. */
export function BaseChangeSquareWidget() {
  const [mode, setMode] = useState<PsiCase>('point')
  const isPoint = mode === 'point'
  const W = isPoint ? 'X_q' : 'W'
  const Z = isPoint ? 'q' : 'Z'

  return (
    <WidgetFrame
      title="One square, three questions"
      onReset={() => setMode('point')}
      caption={
        <>
          Property <b>(a)</b> is the square with <M>{String.raw`Z = \Spec \kappa(q)`}</M>: it asks
          whether the fibre of the pushforward is the cohomology of the fibre. Property{' '}
          <b>(b)</b> is the same square with an arbitrary <M>{String.raw`\psi`}</M>. When{' '}
          <M>{String.raw`\psi`}</M> is flat there is nothing to prove &mdash; cohomology commutes
          with flat base change (Theorem 24.2.8). The whole chapter is about the two cases where
          there <em>is</em> something to prove.
        </>
      }
    >
      <Row>
        <Choice value={mode} onChange={setMode} options={PSI_CASES} label="base change" />
      </Row>
      <Diagram
        nodes={[
          { id: 'W', at: [0, 0], label: W },
          { id: 'X', at: [1, 0], label: 'X' },
          { id: 'Z', at: [0, 1], label: Z },
          { id: 'Y', at: [1, 1], label: 'Y' },
        ]}
        arrows={[
          { from: 'W', to: 'X', label: 'ψ′' },
          { from: 'W', to: 'Z', label: 'π′' },
          { from: 'X', to: 'Y', label: 'π' },
          { from: 'Z', to: 'Y', label: 'ψ' },
        ]}
      />
      <div className="mt-2 space-y-1 text-[13.5px] text-stone-700">
        {isPoint ? (
          <p>
            <M>{String.raw`\varphi^p_q \colon R^p\pi_*\sF \otimes \kappa(q) \to H^p(X_q, \sF|_{X_q})`}</M>{' '}
            &mdash; this is property (a).
          </p>
        ) : (
          <p>
            <M>{String.raw`\varphi^p_Z \colon \psi^*(R^p\pi_*\sF) \to R^p\pi'_*(\psi')^*\sF`}</M>{' '}
            &mdash; this is property (b).
          </p>
        )}
        <p>
          Guaranteed to be an isomorphism with no further hypotheses?{' '}
          <Verdict ok={mode === 'flat'} yes="yes, Theorem 24.2.8" no="no — see Exercise 28.1.A" />
        </p>
      </div>
    </WidgetFrame>
  )
}

/* ============================================ 28.2.1  the complex of free modules */

type Fac = 'one' | 't' | 't1' | 'zero'
const FAC_OPTS = [
  { value: 'one', label: '1' },
  { value: 't', label: 't' },
  { value: 't1', label: 't−1' },
  { value: 'zero', label: '0' },
] as const
const facTeX: Record<Fac, string> = { one: '1', t: 't', t1: 't-1', zero: '0' }
const vanishesAt = (f: Fac, a: number) =>
  f === 'zero' || (f === 't' && a === 0) || (f === 't1' && a === 1)
const isZeroFac = (f: Fac) => f === 'zero'

/**
 * Mumford's Key Theorem 28.2.1, made completely explicit.  Take
 * B = k[t], K^0 = K^1 = B^2 and delta = diag(f_1, f_2); everything the chapter
 * discusses -- semicontinuity, Grauert, cohomology and base change -- can be
 * read off the two entries.
 */
export function KeyComplexWidget() {
  const [f1, setF1] = useState<Fac>('t')
  const [f2, setF2] = useState<Fac>('one')
  const [a, setA] = useState(0.5)

  const fs: Fac[] = [f1, f2]
  const zAt = (x: number) => fs.filter((f) => vanishesAt(f, x)).length
  const z = zAt(a)
  const m0 = fs.filter(isZeroFac).length

  const h0fib = z
  const h1fib = z
  const h0glob = m0
  const h1glob = z
  const phi0 = m0 === z
  const h1LocallyFree = fs.every((f) => f === 'one' || f === 'zero')

  const grid: number[] = []
  for (let i = -4; i <= 8; i++) grid.push(i / 4)

  return (
    <WidgetFrame
      title="Everything is in the matrix δ"
      onReset={() => { setF1('t'); setF2('one'); setA(0.5) }}
      caption={
        <>
          Here <M>{String.raw`B = k[t]`}</M>, the complex of Key Theorem 28.2.1 is{' '}
          <M>{String.raw`0 \to B^{\oplus 2} \xrightarrow{\ \delta\ } B^{\oplus 2} \to 0`}</M> in
          degrees <M>{String.raw`0`}</M> and <M>{String.raw`1`}</M>, and{' '}
          <M>{String.raw`\delta = \operatorname{diag}(f_1, f_2)`}</M>. Cohomology of the fibre over{' '}
          <M>{String.raw`q = (t-a)`}</M> is the cohomology of{' '}
          <M>{String.raw`\delta`}</M> evaluated at <M>{String.raw`a`}</M>; cohomology of the
          pushforward is the cohomology of <M>{String.raw`\delta`}</M> over{' '}
          <M>{String.raw`B`}</M>, then tensored down. Watch{' '}
          <M>{String.raw`\varphi^1`}</M> stay an isomorphism no matter what (the top cohomology
          always commutes with base change) while <M>{String.raw`\varphi^0`}</M> fails exactly
          where a factor vanishes without vanishing identically.
        </>
      }
    >
      <Row>
        <Choice value={f1} onChange={setF1} options={FAC_OPTS} label={<M>{String.raw`f_1 =`}</M>} />
        <Choice value={f2} onChange={setF2} options={FAC_OPTS} label={<M>{String.raw`f_2 =`}</M>} />
      </Row>
      <Row>
        <Slider
          label={<M>{String.raw`q = (t-a),\ a =`}</M>}
          value={a} onChange={setA} min={-1} max={2} step={0.25}
        />
      </Row>

      <div className="my-2 text-center">
        <M>{String.raw`\delta = \begin{pmatrix} ` + facTeX[f1] + String.raw` & 0 \\ 0 & ` + facTeX[f2] + String.raw` \end{pmatrix}, \qquad \delta(a) = \begin{pmatrix} ` +
          (f1 === 'one' ? '1' : f1 === 'zero' ? '0' : f1 === 't' ? a.toFixed(2) : (a - 1).toFixed(2)) +
          String.raw` & 0 \\ 0 & ` +
          (f2 === 'one' ? '1' : f2 === 'zero' ? '0' : f2 === 't' ? a.toFixed(2) : (a - 1).toFixed(2)) +
          String.raw` \end{pmatrix}`}</M>
      </div>

      <table className="mx-auto my-2 text-[13px]">
        <thead>
          <tr className="text-stone-500">
            <th className="px-3 text-left font-medium">p</th>
            <th className="px-3 font-medium">dim (H<sup>p</sup>K<sup>•</sup>) ⊗ κ(q)</th>
            <th className="px-3 font-medium">dim H<sup>p</sup>(K<sup>•</sup> ⊗ κ(q))</th>
            <th className="px-3 font-medium">φ<sup>p</sup><sub>q</sub></th>
          </tr>
        </thead>
        <tbody className="font-mono">
          <tr>
            <td className="px-3">0</td>
            <td className="px-3 text-center">{h0glob}</td>
            <td className="px-3 text-center">{h0fib}</td>
            <td className="px-3 text-center font-sans"><Verdict ok={phi0} yes="iso" no="fails" /></td>
          </tr>
          <tr>
            <td className="px-3">1</td>
            <td className="px-3 text-center">{h1glob}</td>
            <td className="px-3 text-center">{h1fib}</td>
            <td className="px-3 text-center font-sans"><Verdict ok yes="iso" /></td>
          </tr>
        </tbody>
      </table>

      <Plot xDomain={[-1.25, 2.25]} yDomain={[-0.7, 2.6]} height={180}>
        <Seg from={[-1.2, 0]} to={[2.2, 0]} stroke="#a8a29e" />
        {grid.map((g) => (
          <Dot key={g} x={g} y={zAt(g)} r={3} fill={g === a ? VIOLET : STONE} />
        ))}
        <Seg from={[a, -0.55]} to={[a, 2.4]} stroke={VIOLET} dash="3 3" />
        <Note x={-1.2} y={2.35}>a ↦ dim H⁰ of the fibre (upper semicontinuous)</Note>
      </Plot>

      <Row>
        <Readout label={<M>{String.raw`R^1\pi_*\sF`}</M>} value={h1LocallyFree ? 'locally free' : 'has torsion'} />
        <Readout label="h⁰ locally constant?" value={m0 === zAt(0.5) && m0 === zAt(0) && m0 === zAt(1) ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ==================================================== 28.2.4  ranks of minors */

const MAT_OPTS = [
  { value: 'diag', label: 'diag(t, t−1, 1)' },
  { value: 'jordan', label: 'Jordan block' },
  { value: 'scalar', label: 't · I' },
] as const
type MatKey = (typeof MAT_OPTS)[number]['value']

function matAt(kind: MatKey, t: number): number[][] {
  if (kind === 'diag') return [[t, 0, 0], [0, t - 1, 0], [0, 0, 1]]
  if (kind === 'jordan') return [[t, 1, 0], [0, t, 1], [0, 0, t]]
  return [[t, 0, 0], [0, t, 0], [0, 0, t]]
}

function rank3(m: number[][]) {
  const a = m.map((r) => r.slice())
  let r = 0
  for (let c = 0; c < 3 && r < 3; c++) {
    let piv = r
    for (let i = r; i < 3; i++) if (Math.abs(a[i][c]) > Math.abs(a[piv][c])) piv = i
    if (Math.abs(a[piv][c]) < 1e-9) continue
    const tmp = a[r]; a[r] = a[piv]; a[piv] = tmp
    for (let i = r + 1; i < 3; i++) {
      const f = a[i][c] / a[r][c]
      for (let j = c; j < 3; j++) a[i][j] -= f * a[r][j]
    }
    r++
  }
  return r
}

/**
 * The engine of the proof of the Semicontinuity Theorem in §28.2.4: the rank of
 * a matrix of functions drops on closed subsets, so the kernel and cokernel
 * dimensions jump up on closed subsets.
 */
export function MinorsWidget() {
  const [kind, setKind] = useState<MatKey>('diag')
  const [t, setT] = useState(0.5)
  const m = matAt(kind, t)
  const r = rank3(m)

  const grid: number[] = []
  for (let i = -6; i <= 8; i++) grid.push(i / 4)

  return (
    <WidgetFrame
      title="Rank drops on closed sets"
      onReset={() => { setKind('diag'); setT(0.5) }}
      caption={
        <>
          The differentials of the complex <M>{String.raw`K^\bullet`}</M> are matrices with
          entries in <M>{String.raw`B`}</M>. The locus where{' '}
          <M>{String.raw`\dim_{\kappa(q)} \im (\delta^p \otimes_B \kappa(q)) < N`}</M> is cut out
          by the <M>{String.raw`N \times N`}</M> minors, hence is closed: rank is <em>lower</em>{' '}
          semicontinuous. Formula (28.2.4.1) writes{' '}
          <M>{String.raw`\dim H^p`}</M> as a constant minus two such ranks, which is why it is{' '}
          <em>upper</em> semicontinuous.
        </>
      }
    >
      <Row>
        <Choice value={kind} onChange={setKind} options={MAT_OPTS} label="δ =" />
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.5} max={2} step={0.25} />
      </Row>
      <div className="my-2 text-center">
        <M>{String.raw`\delta(t) = \begin{pmatrix}` +
          m.map((row) => row.map((x) => (Math.abs(x) < 1e-9 ? '0' : x.toFixed(2))).join(' & ')).join(String.raw` \\ `) +
          String.raw`\end{pmatrix}`}</M>
      </div>
      <Row>
        <Readout label="rank δ(t)" value={r} />
        <Readout label="dim ker" value={3 - r} />
        <Readout label="dim coker" value={3 - r} />
      </Row>
      <Plot xDomain={[-1.7, 2.2]} yDomain={[-0.7, 3.6]} height={200}>
        <Seg from={[-1.6, 0]} to={[2.15, 0]} stroke="#a8a29e" />
        {grid.map((g) => (
          <Dot key={`r${g}`} x={g} y={rank3(matAt(kind, g))} r={3} fill={TEAL} />
        ))}
        {grid.map((g) => (
          <Dot key={`k${g}`} x={g} y={3 - rank3(matAt(kind, g))} r={3} fill={RED} />
        ))}
        <Seg from={[t, -0.6]} to={[t, 3.4]} stroke={VIOLET} dash="3 3" />
        <Note x={-1.6} y={3.35} fill={TEAL}>rank (lower semicontinuous)</Note>
        <Note x={2.15} y={3.35} anchor="end" fill={RED}>dim ker (upper semicontinuous)</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ================================================ 28.2.5  Euler characteristic */

const K_RANKS = [5, 8, 6, 3, 1]  // K^0 ... K^4
const J_MINUS_1 = 2              // rank of J^{-1} = ker(K^0 -> K^1)

/** The truncation trick of §28.2.5 that makes the alternating sum finite. */
export function TruncationWidget() {
  const [truncate, setTruncate] = useState(false)
  const [a, setA] = useState(0.5)
  const jump = a === 0 ? 1 : 0
  const h = [jump, 1 + jump, 0]
  const chi = h[0] - h[1] + h[2]
  const chiFromJ = -J_MINUS_1 + K_RANKS.reduce((s, v, i) => s + (i % 2 === 0 ? v : -v), 0)

  const degrees = [-4, -3, -2, -1, 0, 1, 2, 3, 4]

  return (
    <WidgetFrame
      title="Chopping K• off on the left"
      onReset={() => { setTruncate(false); setA(0.5) }}
      caption={
        <>
          <M>{String.raw`K^\bullet`}</M> runs off to the left forever, so{' '}
          <M>{String.raw`\sum (-1)^p \rank K^p`}</M> is meaningless. Replacing everything below
          degree <M>{String.raw`0`}</M> by the single module{' '}
          <M>{String.raw`J^{-1} = \ker(K^0 \to K^1)`}</M> changes no cohomology, and{' '}
          <M>{String.raw`J^{-1}`}</M> turns out to be flat, hence locally free. Now the
          alternating sum is a finite sum of ranks of vector bundles, so it is locally constant
          &mdash; even while the individual <M>{String.raw`h^p`}</M> jump.
        </>
      }
    >
      <Row>
        <Toggle label={<>replace <M>{String.raw`K^\bullet`}</M> by <M>{String.raw`J^\bullet`}</M></>} value={truncate} onChange={setTruncate} />
        <Slider label={<M>{String.raw`q = (t-a),\ a =`}</M>} value={a} onChange={setA} min={-1} max={1} step={0.25} />
      </Row>

      <div className="my-3 flex flex-wrap items-end justify-center gap-1.5">
        {degrees.map((d) => {
          const hidden = truncate && d < -1
          const isJ = truncate && d === -1
          const rank = d >= 0 ? (K_RANKS[d] ?? 0) : isJ ? J_MINUS_1 : 4
          return (
            <div key={d} className="flex flex-col items-center gap-1">
              <div
                className={`flex h-10 w-14 items-center justify-center rounded border text-[12px] font-mono ${
                  hidden
                    ? 'border-dashed border-stone-200 bg-white text-stone-300'
                    : isJ
                      ? 'border-violet-400 bg-violet-100 text-violet-900'
                      : 'border-stone-300 bg-white text-stone-800'
                }`}
              >
                {hidden ? '0' : `B^${rank}`}
              </div>
              <span className="text-[10.5px] text-stone-500">
                {isJ ? 'J⁻¹' : `${truncate ? 'J' : 'K'}${d < 0 ? `⁻${-d}` : `${d}`}`}
              </span>
            </div>
          )
        })}
      </div>

      <Row>
        <Readout label={<M>{String.raw`h^0`}</M>} value={h[0]} />
        <Readout label={<M>{String.raw`h^1`}</M>} value={h[1]} />
        <Readout label={<M>{String.raw`h^2`}</M>} value={h[2]} />
        <Readout label={<M>{String.raw`\chi = \sum (-1)^p h^p`}</M>} value={chi} />
        <Readout
          label={<M>{String.raw`\sum (-1)^p \rank`}</M>}
          value={truncate ? chiFromJ : 'divergent'}
        />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================== 28.2.G  the flatness cascade */

const CASCADE: { text: string; note: string }[] = [
  { text: 'Assume coker εᵖ = 0.', note: 'this is the hypothesis “φᵖ_q is surjective”' },
  { text: 'coker αᵖ = 0,  ker βᵖ⁺¹ = 0,  R¹F Wᵖ⁺¹K• = 0.', note: 'read off the boxed snake of 28.2.D(b), then 28.2.C(b)' },
  { text: 'Wᵖ⁺¹K• is flat at q,  Bᵖ⁺¹K• is flat at q,  ZᵖK• is flat at q.', note: 'local criterion for flatness (Theorem 24.6.2), then (28.2.6.4) shifted, then (28.2.6.3)' },
  { text: 'R¹F Bᵖ⁺¹K• = 0.', note: 'flatness again, now for B' },
  { text: 'ker αᵖ = 0,  ker εᵖ = 0.', note: 'back up the snakes of 28.2.C(b) and 28.2.D(b)' },
  { text: 'φᵖ_q is an isomorphism.', note: 'part of part (i) of Theorem 28.1.6' },
]

/** Exercise 28.2.G, one domino at a time. */
export function CascadeWidget() {
  const [step, setStep] = useState(0)
  return (
    <WidgetFrame
      title="The dominoes of Exercise 28.2.G"
      onReset={() => setStep(0)}
      caption={
        <>
          Each line is forced by the previous one together with one of the boxed snake sequences
          of §28.2.6 and the local criterion for flatness. The remarkable thing is the direction of
          travel: an assumption made at a single (reduced) point{' '}
          <M>{String.raw`q`}</M> ends up proving flatness of modules on a whole neighbourhood.
        </>
      }
    >
      <Row>
        <Stepper label="reveal" value={step} onChange={setStep} min={0} max={CASCADE.length - 1} />
      </Row>
      <ol className="mt-2 space-y-2">
        {CASCADE.map((c, i) => (
          <li
            key={c.text}
            className={`rounded border px-3 py-1.5 text-[13.5px] transition-opacity ${
              i <= step
                ? 'border-violet-200 bg-violet-50/60 text-stone-800 opacity-100'
                : 'border-stone-200 bg-white text-stone-400 opacity-50'
            }`}
          >
            <span className="font-mono">{c.text}</span>
            {i <= step && <span className="block text-[11.5px] text-stone-500">{c.note}</span>}
          </li>
        ))}
      </ol>
    </WidgetFrame>
  )
}

/* ============================================== 28.1.7  O-connected morphisms */

const OC_OPTS = [
  { value: 'id', label: 'identity' },
  { value: 'blowup', label: 'blow-up' },
  { value: 'double', label: 'double cover' },
  { value: 'disjoint', label: 'two copies' },
] as const
type OCKey = (typeof OC_OPTS)[number]['value']

const OC_DATA: Record<OCKey, {
  desc: string; rank: number; h0: string; connected: boolean; oconn: boolean
}> = {
  id: { desc: 'X = Y, π = id', rank: 1, h0: '1', connected: true, oconn: true },
  blowup: { desc: 'X = Bl₀ 𝔸², Y = 𝔸²', rank: 1, h0: '1', connected: true, oconn: true },
  double: { desc: 'X = Spec k[x,y]/(y² − x), Y = Spec k[x]', rank: 2, h0: '2 (1 over x = 0)', connected: false, oconn: false },
  disjoint: { desc: 'X = Y ⊔ Y', rank: 2, h0: '2', connected: false, oconn: false },
}

/** §28.1.7: what "𝒪_Y → π_*𝒪_X is an isomorphism" is really detecting. */
export function OConnectedWidget() {
  const [k, setK] = useState<OCKey>('blowup')
  const d = OC_DATA[k]
  return (
    <WidgetFrame
      title="Is 𝒪_Y → π∗𝒪_X an isomorphism?"
      onReset={() => setK('blowup')}
      caption={
        <>
          <M>{String.raw`h^0(X_q, \sO_{X_q}) = 1`}</M> says the fibre is connected <em>and</em>{' '}
          carries no extra functions; Exercise 28.1.H upgrades that pointwise statement to the
          global statement <M>{String.raw`\sO_Y \iso \pi_*\sO_X`}</M> using cohomology and base
          change. Notice that the double cover fails even though its fibre over{' '}
          <M>{String.raw`x = 0`}</M> is a single (non-reduced) point: what matters is{' '}
          <M>{String.raw`h^0`}</M>, not the number of points.
        </>
      }
    >
      <Row>
        <Choice value={k} onChange={setK} options={OC_OPTS} label="π" />
      </Row>
      <p className="text-[13.5px] text-stone-700">{d.desc}</p>
      <Row>
        <Readout label={<M>{String.raw`\rank \pi_*\sO_X`}</M>} value={d.rank} />
        <Readout label={<M>{String.raw`h^0(X_q, \sO_{X_q})`}</M>} value={d.h0} />
        <Readout label="fibres connected" value={d.connected ? 'yes' : 'no'} />
        <Readout label="𝒪-connected" value={d.oconn ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ============================================== 28.1.12  projective bundles, Pic */

/** Exercises 28.1.J and 28.1.K: Pic(X × Pⁿ) ≅ Pic X × Z. */
export function PicProductWidget() {
  const [d, setD] = useState(1)
  const [m, setM] = useState(0)
  const pulledBack = m === 0
  return (
    <WidgetFrame
      title="Splitting a line bundle on X × Pⁿ"
      onReset={() => { setD(1); setM(0) }}
      caption={
        <>
          Take <M>{String.raw`X`}</M> to be a curve, so that{' '}
          <M>{String.raw`\Pic X = \Z`}</M> by degree. A line bundle on{' '}
          <M>{String.raw`X \times \P^n`}</M> is{' '}
          <M>{String.raw`\mathrm{pr}_1^*\sL \otimes \mathrm{pr}_2^*\sO(m)`}</M>, and{' '}
          <M>{String.raw`m`}</M> is exactly its degree on each fibre of{' '}
          <M>{String.raw`\mathrm{pr}_1`}</M>. Exercise 28.1.J says that when{' '}
          <M>{String.raw`m = 0`}</M> the bundle is pulled back from{' '}
          <M>{String.raw`X`}</M>, and the pushforward{' '}
          <M>{String.raw`(\mathrm{pr}_1)_*`}</M> recovers <M>{String.raw`\sL`}</M>; Exercise
          28.1.K packages that as <M>{String.raw`\Pic(X \times \P^n) \iso \Pic X \times \Z`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`\deg \sL`}</M>} value={d} onChange={setD} min={-4} max={4} />
        <Stepper label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-4} max={4} />
      </Row>
      <div className="my-2 text-center">
        <M>{String.raw`\mathrm{pr}_1^*\sL \otimes \mathrm{pr}_2^*\sO(` + m + String.raw`) \ \longleftrightarrow\ (` + d + ', ' + m + String.raw`) \in \Pic X \times \Z`}</M>
      </div>
      <Row>
        <Readout label="degree on each fibre of pr₁" value={m} />
        <Readout label={<M>{String.raw`(\mathrm{pr}_1)_*`}</M>} value={pulledBack ? 'invertible' : m > 0 ? `rank ${binom(m + 1, 1)}…` : '0'} />
        <Readout label="pulled back from X" value={pulledBack ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================== 28.1.N  the Hodge bundle */

/** Exercise 28.1.N: π∗Ω_{X/Y} is locally free of rank g. */
export function HodgeBundleWidget() {
  const [g, setG] = useState(3)
  const [q, setQ] = useState(0.5)
  const fibers = [0, 0.25, 0.5, 0.75, 1]
  return (
    <WidgetFrame
      title="A rank-g bundle glued from H⁰(Ω)"
      onReset={() => { setG(3); setQ(0.5) }}
      caption={
        <>
          For a family of regular irreducible curves of genus <M>{String.raw`g`}</M>, every fibre
          has <M>{String.raw`h^0(X_q, \Omega_{X_q}) = g`}</M> and{' '}
          <M>{String.raw`h^1(X_q, \Omega_{X_q}) = 1`}</M> &mdash; both constant, and{' '}
          <M>{String.raw`h^2 = 0`}</M>. Applying the Cohomology and Base Change Theorem 28.1.6
          first with <M>{String.raw`p = 2`}</M> and then with{' '}
          <M>{String.raw`p = 1`}</M> shows that these vector spaces are the fibres of a locally
          free sheaf on <M>{String.raw`Y`}</M>, and that the construction survives base change.
          Nothing jumps here; that is the whole point.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`g`}</M>} value={g} onChange={setG} min={0} max={6} />
        <Slider label={<M>{String.raw`q \in Y`}</M>} value={q} onChange={setQ} min={0} max={1} step={0.25} />
        <Readout label={<M>{String.raw`h^0(\Omega)`}</M>} value={g} />
        <Readout label={<M>{String.raw`h^1(\Omega)`}</M>} value={1} />
        <Readout label={<M>{String.raw`\rank \pi_*\Omega_{X/Y}`}</M>} value={g} />
      </Row>
      <Plot xDomain={[-0.15, 1.15]} yDomain={[-0.6, 7]} height={220}>
        <Seg from={[-0.1, 0]} to={[1.1, 0]} stroke="#a8a29e" />
        {fibers.map((x) => (
          <g key={x}>
            {Array.from({ length: g }, (_, i) => (
              <Seg
                key={i}
                from={[x, 0.4 + i]}
                to={[x, 1.2 + i]}
                stroke={x === q ? VIOLET : '#c4b5fd'}
                width={x === q ? 2.4 : 1.6}
                arrow
              />
            ))}
            <Dot x={x} y={0} r={x === q ? 5 : 3.5} fill={x === q ? VIOLET : STONE} />
          </g>
        ))}
        <Note x={-0.1} y={6.6}>each fibre contributes a g-dimensional space H⁰(X_q, Ω)</Note>
        <Note x={1.1} y={-0.45} anchor="end">Y</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ================================================== 28.3.3  the Grassmannian */

/** §28.3.3: the geometric functor G′(k,n) and the exact sequence that inverts it. */
export function GrassmannianWidget() {
  const [n, setN] = useState(4)
  const [k, setK] = useState(2)
  const kk = Math.min(k, n - 1)
  return (
    <WidgetFrame
      title="From a family of Pᵏ⁻¹'s to a quotient of 𝒪ᵇ⊕ⁿ"
      onReset={() => { setN(4); setK(2) }}
      caption={
        <>
          A point of <M>{String.raw`G'(k,n)`}</M> over a scheme{' '}
          <M>{String.raw`B`}</M> is a flat family of linearly embedded{' '}
          <M>{String.raw`\P^{k-1}`}</M>&rsquo;s inside{' '}
          <M>{String.raw`\P^{n-1}_B`}</M>. Pushing forward the twisted closed subscheme sequence
          turns it into a surjection{' '}
          <M>{String.raw`\sO_B^{\oplus n} \onto \pi_*\sO_X(1)`}</M> onto a rank{' '}
          <M>{String.raw`k`}</M> locally free sheaf &mdash; a point of{' '}
          <M>{String.raw`G(k,n)`}</M>. Cohomology and base change is what guarantees that{' '}
          <M>{String.raw`\pi_*\sO_X(1)`}</M> is locally free of the right rank, and that the
          higher pushforwards vanish.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={7} />
        <Slider label={<M>{String.raw`k`}</M>} value={kk} onChange={setK} min={1} max={Math.max(1, n - 1)} />
      </Row>
      <div className="my-2 text-center">
        <M>{String.raw`0 \to \pi_*\sI_X(1) \to \sO_B^{\oplus ` + n + String.raw`} \to \pi_*\sO_X(1) \to 0`}</M>
      </div>
      <Row>
        <Readout label="fibre" value={`P^${kk - 1} ⊂ P^${n - 1}`} />
        <Readout label="ranks" value={`${n - kk}, ${n}, ${kk}`} />
        <Readout label={<M>{String.raw`\dim G(k,n)`}</M>} value={kk * (n - kk)} />
      </Row>
      <Plot xDomain={[-1.3, 1.3]} yDomain={[-1.1, 1.3]} height={190}>
        <Seg from={[-1.2, -1]} to={[1.2, -1]} stroke="#a8a29e" />
        <Note x={1.2} y={-1.05} anchor="end">B</Note>
        {[-0.8, 0, 0.8].map((c) => (
          <g key={c}>
            <Dot x={c} y={-1} r={3.5} fill={STONE} />
            <Seg from={[c - 0.28, 0.15]} to={[c + 0.28, 0.15]} stroke="#a8a29e" dash="3 3" />
            <Seg
              from={[c - 0.22, 0.15 - 0.16 * (kk - 1)]}
              to={[c + 0.22, 0.15 + 0.16 * (kk - 1)]}
              stroke={VIOLET}
              width={2.2}
            />
            <Seg from={[c, -0.9]} to={[c, 0.0]} stroke="#d6d3d1" dash="2 3" />
          </g>
        ))}
        <Note x={-1.2} y={1.05}>fibrewise: a linearly embedded Pᵏ⁻¹ (violet) inside Pⁿ⁻¹</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* =================================================== 28.3.5  hypersurfaces */

const VARS = ['x_0', 'x_1', 'x_2', 'x_3', 'x_4']

function monomials(n: number, d: number): string[] {
  // all degree-d monomials in x_0 ... x_n
  const out: string[] = []
  const rec = (i: number, left: number, acc: number[]) => {
    if (i === n) { rec2([...acc, left]); return }
    for (let e = left; e >= 0; e--) rec(i + 1, left - e, [...acc, e])
  }
  const rec2 = (exps: number[]) => {
    const parts = exps
      .map((e, i) => (e === 0 ? '' : e === 1 ? VARS[i] : `${VARS[i]}^{${e}}`))
      .filter(Boolean)
    out.push(parts.length ? parts.join('') : '1')
  }
  rec(0, d, [])
  return out
}

/** §28.3.5: degree d hypersurfaces in Pⁿ are parametrized by a projective space. */
export function HypersurfaceWidget() {
  const [n, setN] = useState(2)
  const [d, setD] = useState(2)
  const N = binom(n + d, d)
  const mons = N <= 24 ? monomials(n, d) : []
  return (
    <WidgetFrame
      title="The parameter space of degree d hypersurfaces"
      onReset={() => { setN(2); setD(2) }}
      caption={
        <>
          A degree <M>{String.raw`d`}</M> form in{' '}
          <M>{String.raw`n+1`}</M> variables has{' '}
          <M>{String.raw`\binom{n+d}{d}`}</M> coefficients, and scaling it does not change the
          hypersurface &mdash; hence <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M>. Exercise 28.3.G
          produces this space from a family: the middle term{' '}
          <M>{String.raw`\pi_*\sO_{\P^n_B}(d)`}</M> is the free sheaf on these monomials, and the
          rank <M>{String.raw`1`}</M> subsheaf <M>{String.raw`\pi_*\sI_X(d)`}</M> is
          &ldquo;the equation of <M>{String.raw`X`}</M>&rdquo;.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />
        <Readout label={<M>{String.raw`\binom{n+d}{d}`}</M>} value={N} />
        <Readout label="parameter space" value={`P^${N - 1}`} />
      </Row>
      {mons.length > 0 ? (
        <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
          {mons.map((s) => (
            <span key={s} className="rounded bg-white px-1.5 py-0.5 text-[12px] ring-1 ring-stone-200">
              <M>{s}</M>
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-2 text-center text-[12.5px] text-stone-500">
          ({N} monomials — too many to list)
        </p>
      )}
      <div className="mt-3 text-center">
        <M>{String.raw`0 \to \pi_*\sI_X(d) \to \sO_B^{\oplus ` + N + String.raw`} \to \pi_*\sO_X(d) \to 0`}</M>
      </div>
    </WidgetFrame>
  )
}
