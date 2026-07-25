/**
 * Interactive machinery for Chapter 17 — relative Spec, relative Proj, and
 * projective morphisms.
 *
 * Every widget is self-contained, deterministic, and built from the shared
 * widget kit plus plain SVG.  All of them are reached through collapsed
 * <Expand> panels, so a reader going straight down the page sees only the book.
 */
import { useState } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, Curve, Dot, Seg, Note, Diagram, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const VIOLET = '#7c3aed'
const TEAL = '#0d9488'
const ROSE = '#be123c'
const STONE = '#44403c'

function Bars({
  labels, series, height = 148, max, yLabel,
}: {
  labels: string[]
  series: { name: string; color: string; values: number[] }[]
  height?: number
  max?: number
  yLabel?: string
}) {
  const n = labels.length
  const W = 460
  const padL = 32, padB = 34, padT = 16
  const top = Math.max(1, max ?? Math.max(1, ...series.flatMap((s) => s.values)))
  const slot = (W - padL - 10) / n
  const bw = Math.max(4, (slot - 8) / series.length)
  const y = (v: number) => height - padB - (v / top) * (height - padB - padT)
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
      <line x1={padL} y1={height - padB} x2={W - 6} y2={height - padB} stroke="#78716c" strokeWidth={1} />
      {series.map((s, si) =>
        s.values.map((v, i) => (
          <rect
            key={`${s.name}-${i}`}
            x={padL + i * slot + 4 + si * bw}
            y={y(v)}
            width={bw - 1.5}
            height={Math.max(0, height - padB - y(v))}
            fill={s.color}
            opacity={0.85}
          />
        )),
      )}
      {labels.map((l, i) => (
        <text key={l} x={padL + i * slot + slot / 2} y={height - padB + 13} fontSize={9.5} textAnchor="middle" fill="#57534e">
          {l}
        </text>
      ))}
      {series.map((s, si) => (
        <g key={s.name}>
          <rect x={padL + si * 150} y={height - 14} width={9} height={9} fill={s.color} opacity={0.85} />
          <text x={padL + si * 150 + 13} y={height - 6} fontSize={10} fill="#44403c">{s.name}</text>
        </g>
      ))}
      {yLabel && <text x={2} y={padT + 4} fontSize={9.5} fill="#a8a29e">{yLabel}</text>}
    </svg>
  )
}

function Tick({ ok }: { ok: boolean }) {
  return (
    <span className={ok ? 'font-semibold text-emerald-700' : 'text-stone-400'}>
      {ok ? '✓' : '✗'}
    </span>
  )
}

/* ================================================================ §17.1 ==== */

/**
 * 17.1.1 — Spec of a sheaf of algebras, computed one affine chart at a time.
 * The reader turns the crank by choosing the algebra and sliding the base point.
 */
export function SpecOfSheafOfAlgebrasWidget() {
  const [which, setWhich] = useState<'sep' | 'branch' | 'imag' | 'triv'>('sep')
  const [u0, setU0] = useState(1.2)
  const [showFiber, setShowFiber] = useState(true)

  const data = {
    sep: { f: (u: number) => u * u - 1, tex: String.raw`y^2 - (u^2-1)`, name: 'y² = u² − 1' },
    branch: { f: (u: number) => u, tex: String.raw`y^2 - u`, name: 'y² = u' },
    imag: { f: (u: number) => u * u + 1, tex: String.raw`y^2 - (u^2+1)`, name: 'y² = u² + 1' },
    triv: { f: (u: number) => 1, tex: String.raw`y^2 - 1`, name: 'y² = 1' },
  }[which]

  const v = data.f(u0)
  const kind = Math.abs(v) < 1e-3 ? 'double' : v > 0 ? 'two real' : 'conjugate pair'
  const roots = v > 0 ? [Math.sqrt(v), -Math.sqrt(v)] : v < 0 ? [] : [0]

  return (
    <WidgetFrame
      title="Spec of a sheaf of algebras, one affine chart at a time"
      onReset={() => { setWhich('sep'); setU0(1.2); setShowFiber(true) }}
      caption={
        <>
          On the chart <M>{String.raw`\Spec A = \Spec k[u] \subset X`}</M> the sheaf{' '}
          <M>{String.raw`\mathscr{B}`}</M> has sections{' '}
          <M>{String.raw`B = \Gamma(\Spec A, \mathscr{B}) = k[u][y]/(`}</M>
          <M>{data.tex}</M><M>{String.raw`)`}</M>, and{' '}
          <M>{String.raw`\mathit{Spec}\,\mathscr{B}`}</M> is literally{' '}
          <M>{String.raw`\Spec B`}</M> there. Slide the base point: the fibre is always a
          two-dimensional <M>{String.raw`k`}</M>-algebra, but it can be two reduced points, one
          fat point, or a single point with a bigger residue field.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'sep', label: 'y² = u²−1' },
            { value: 'branch', label: 'y² = u' },
            { value: 'imag', label: 'y² = u²+1' },
            { value: 'triv', label: 'y² = 1' },
          ]}
        />
        <Toggle label="mark the fibre" value={showFiber} onChange={setShowFiber} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`u_0`}</M>} value={u0} onChange={setU0} min={-2.4} max={2.4} step={0.02} format={(x) => x.toFixed(2)} />
        <Readout label="fibre" value={kind} />
        <Readout label="dim_k B/(u−u₀)" value="2" />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.4, 2.4]} height={240}>
        <Axes grid xLabel="u" yLabel="y" />
        <Curve f={(u) => Math.sqrt(Math.max(0, data.f(u)))} stroke={VIOLET} />
        <Curve f={(u) => -Math.sqrt(Math.max(0, data.f(u)))} stroke={VIOLET} />
        {showFiber && <Seg from={[u0, -2.3]} to={[u0, 2.3]} stroke={ROSE} dash="4 3" width={1.2} />}
        {showFiber && roots.map((r, i) => <Dot key={i} x={u0} y={r} r={4.5} fill={ROSE} />)}
        {showFiber && roots.length === 0 && <Note x={u0 + 0.1} y={0.25} fill={ROSE}>no k-point</Note>}
        <Seg from={[-2.5, -2.25]} to={[2.5, -2.25]} stroke={STONE} width={1.4} />
        <Note x={-2.45} y={-2.05}>base chart Spec k[u]</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.1.2 / 17.1.3 — the four equivalent packagings of the same datum.
 */
export function SpecUniversalPropertyWidget() {
  const [step, setStep] = useState(0)
  const lines = [
    <>an <M>{String.raw`X`}</M>-morphism <M>{String.raw`W \to \mathit{Spec}\,\mathscr{B}`}</M></>,
    <>a map of sheaves of algebras <M>{String.raw`\mathscr{B} \to \mu_* \sO_W`}</M></>,
    <>by the universal property of pullback (<M>{String.raw`\S 16.3.4`}</M>), a map{' '}
      <M>{String.raw`\mu^*\mathscr{B} \to \sO_W`}</M></>,
    <>the same map read on <M>{String.raw`U`}</M>: <M>{String.raw`(\mu|_U)^*\mathscr{B} \to \sO_W`}</M></>,
    <>by adjointness again, <M>{String.raw`\mathscr{B}|_U \to (\mu|_U)_* \sO_W`}</M></>,
  ]
  return (
    <WidgetFrame
      title="Turning the same datum four times"
      onReset={() => setStep(0)}
      caption={
        <>
          This is exactly the chain in the proof of Proposition 17.1.3. Nothing is being
          constructed; each step is an adjunction or a restriction, and the last line is the
          universal property for <M>{String.raw`(U, \mathscr{B}|_U)`}</M>. That is why{' '}
          <M>{String.raw`\mathit{Spec}`}</M> may be computed affine-locally, and why the gluing
          argument of Exercise 17.1.B goes through.
        </>
      }
    >
      <Row>
        <Stepper label="reveal" value={step} onChange={setStep} min={0} max={4} />
        <Readout label="step" value={`${step + 1} / 5`} />
      </Row>
      <Diagram
        nodes={[
          { id: 'OX', at: [1, 0], label: '𝒪_X' },
          { id: 'B', at: [0, 1], label: 'ℬ' },
          { id: 'mu', at: [2, 1], label: 'µ∗𝒪_W' },
        ]}
        arrows={[
          { from: 'OX', to: 'B' },
          { from: 'OX', to: 'mu' },
          { from: 'B', to: 'mu', label: 'α' },
        ]}
      />
      <ol className="ml-5 list-decimal space-y-1 text-[13.5px] text-stone-700">
        {lines.slice(0, step + 1).map((l, i) => <li key={i}>{l}</li>)}
      </ol>
    </WidgetFrame>
  )
}

/**
 * 17.1.4 / 17.1.G — the total space of a locally free sheaf, and its twist.
 */
export function TotalSpaceWidget() {
  const [rank, setRank] = useState(1)
  const [twist, setTwist] = useState(0)
  const N = 22
  const segs: { a: [number, number]; b: [number, number] }[] = []
  for (let i = 0; i < N; i++) {
    const th = (2 * Math.PI * i) / N
    const cx = 1.9 * Math.cos(th)
    const cy = 1.0 * Math.sin(th)
    const phi = (twist * th) / 2
    const dx = 0.55 * Math.sin(phi) * 0.9
    const dy = 0.55 * Math.cos(phi)
    segs.push({ a: [cx - dx, cy - dy], b: [cx + dx, cy + dy] })
  }
  return (
    <WidgetFrame
      title="The total space Spec(Sym• ℱ∨) is a vector bundle"
      onReset={() => { setRank(1); setTwist(0) }}
      caption={
        <>
          Over a small enough <M>{String.raw`U`}</M> the total space is just{' '}
          <M>{String.raw`\A^n_U`}</M>: a copy of <M>{String.raw`n`}</M>-space glued to every
          point of the base. The only thing that is <em>not</em> local is how neighbouring
          copies are matched — the transition functions. Crank the twist to see a rank{' '}
          <M>{String.raw`1`}</M> bundle over a circle become a Möbius band when the twist is
          odd: the fibres are unchanged, only the gluing moved.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`\operatorname{rank}\mathscr{F} = n`}</M>} value={rank} onChange={setRank} min={1} max={4} />
        <Slider label="twist of the gluing" value={twist} onChange={setTwist} min={-2} max={2} step={1} />
        <Readout label="local model" value={`A^${rank}_U`} />
        <Readout label="dim of total space" value={`dim X + ${rank}`} />
      </Row>
      <Plot xDomain={[-2.8, 2.8]} yDomain={[-1.9, 1.9]} height={230}>
        {segs.map((s, i) => (
          <Seg key={i} from={s.a} to={s.b} stroke={i % 2 ? VIOLET : '#a78bfa'} width={rank >= 2 ? 3 : 1.6} />
        ))}
        <Note x={-2.7} y={1.6}>base X (a circle of affine charts)</Note>
        <Note x={-2.7} y={-1.8}>{twist % 2 === 0 ? 'even twist: trivialisable' : 'odd twist: Möbius — not trivial'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.1.H — the tautological bundle on P^n.
 */
export function TautologicalBundleWidget() {
  const [t, setT] = useState(0.35)
  const [sweep, setSweep] = useState(false)
  const th = Math.PI * t
  const c = Math.cos(th), s = Math.sin(th)
  const lines: number[] = []
  for (let i = 0; i < 16; i++) lines.push((Math.PI * i) / 16)
  return (
    <WidgetFrame
      title="The tautological bundle: over each point of Pⁿ, its own line"
      onReset={() => { setT(0.35); setSweep(false) }}
      caption={
        <>
          The point <M>{String.raw`l = [x_0 : \cdots : x_n] \in \P^n`}</M> <em>is</em> a line in{' '}
          <M>{String.raw`\A^{n+1}`}</M>; the incidence variety <M>{String.raw`X`}</M> hands that
          very line back as the fibre of <M>{String.raw`\pi \colon X \to \P^n`}</M>. Sweeping{' '}
          <M>{String.raw`l`}</M> sweeps the lines out over all of{' '}
          <M>{String.raw`\A^{n+1}`}</M> — except that the origin lies on every one of them, which
          is exactly why <M>{String.raw`X \to \A^{n+1}`}</M> is the blow-up at the origin.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`l \in \P^1`}</M>} value={t} onChange={setT} min={0} max={1} step={0.005} format={(x) => `${(x * 180).toFixed(0)}°`} />
        <Toggle label="sweep all of P¹" value={sweep} onChange={setSweep} />
        <Readout label="fibre π⁻¹(l)" value="a line ≅ A¹" />
        <Readout label="π: X → Pⁿ" value="𝒪(−1)" />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.7, 1.7]} height={220}>
        <Axes grid xLabel="x₀" yLabel="x₁" />
        {sweep && lines.map((a, i) => (
          <Seg key={i} from={[-2.1 * Math.cos(a), -2.1 * Math.sin(a)]} to={[2.1 * Math.cos(a), 2.1 * Math.sin(a)]} stroke="#c4b5fd" width={1} />
        ))}
        <Seg from={[-2.1 * c, -2.1 * s]} to={[2.1 * c, 2.1 * s]} stroke={VIOLET} width={2.4} />
        <Dot x={1.4 * c} y={1.4 * s} r={4.5} fill={ROSE} label="scalar multiples of (x₀,x₁)" labelDx={-6} labelDy={-10} />
        <Dot x={0} y={0} r={4} hollow fill={STONE} label="origin: on every line" labelDx={8} labelDy={14} />
      </Plot>
    </WidgetFrame>
  )
}

/* ================================================================ §17.2 ==== */

/**
 * 17.2.B — the gluing recipe: schemes over each affine open, matched on overlaps.
 */
export function GluingOverAffinesWidget() {
  const [mid, setMid] = useState(0.5)
  const [cocycle, setCocycle] = useState(true)
  const [iso, setIso] = useState(true)
  const uR = mid + 0.22, vL = mid - 0.22
  return (
    <WidgetFrame
      title="Gluing the Z_U together"
      onReset={() => { setMid(0.5); setCocycle(true); setIso(true) }}
      caption={
        <>
          Condition (a) says the identification <M>{String.raw`\rho^U_V`}</M> matches{' '}
          <M>{String.raw`Z_V`}</M> with <em>exactly</em> the part of{' '}
          <M>{String.raw`Z_U`}</M> lying over <M>{String.raw`V`}</M>; condition (b) is the cocycle
          condition on triple overlaps. Switch either off and the pieces stop assembling into a
          single <M>{String.raw`X`}</M>-scheme. This is the same machine that built the fibered
          product and the normalisation.
        </>
      }
    >
      <Row>
        <Slider label="where the charts overlap" value={mid} onChange={setMid} min={0.3} max={0.7} step={0.01} format={(x) => x.toFixed(2)} />
        <Toggle label="(a) ρ hits π_U⁻¹(V)" value={iso} onChange={setIso} />
        <Toggle label="(b) cocycle on triples" value={cocycle} onChange={setCocycle} />
      </Row>
      <Row>
        <Readout label="Z exists?" value={iso && cocycle ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[0, 1]} yDomain={[0, 1]} height={210} pad={18}>
        <Seg from={[0.02, 0.12]} to={[0.98, 0.12]} stroke={STONE} width={1.6} />
        <Note x={0.02} y={0.03}>X</Note>
        <Seg from={[0.04, 0.16]} to={[uR, 0.16]} stroke={TEAL} width={3} />
        <Seg from={[vL, 0.08]} to={[0.96, 0.08]} stroke={VIOLET} width={3} />
        <Note x={0.06} y={0.2}>U</Note>
        <Note x={0.9} y={0.2}>V</Note>

        <Seg from={[0.04, 0.62]} to={[uR, 0.62]} stroke={TEAL} width={2} />
        <Seg from={[0.04, 0.78]} to={[uR, 0.78]} stroke={TEAL} width={2} />
        <Note x={0.05} y={0.85}>Z_U</Note>
        <Seg from={[vL, 0.38]} to={[0.96, 0.38]} stroke={VIOLET} width={2} />
        <Seg from={[vL, 0.5]} to={[0.96, 0.5]} stroke={VIOLET} width={2} />
        <Note x={0.86} y={0.28}>Z_V</Note>

        {iso ? (
          <>
            <Seg from={[vL + 0.02, 0.5]} to={[uR - 0.02, 0.62]} stroke={ROSE} dash="4 3" width={1.2} arrow />
            <Seg from={[vL + 0.02, 0.38]} to={[uR - 0.02, 0.78]} stroke={ROSE} dash="4 3" width={1.2} arrow />
            <Note x={(vL + uR) / 2 - 0.02} y={0.55} fill={ROSE}>ρ</Note>
          </>
        ) : (
          <Note x={(vL + uR) / 2 - 0.16} y={0.55} fill={ROSE}>ρ misses part of π_U⁻¹(V)</Note>
        )}
        {!cocycle && <Note x={0.3} y={0.93} fill={ROSE}>triple overlap inconsistent — no glue</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.2.1 — what "generated in degree 1" buys you.
 */
export function GeneratedInDegreeOneWidget() {
  const [which, setWhich] = useState<'poly' | 'weighted' | 'even'>('poly')
  const degs = [0, 1, 2, 3, 4, 5, 6]

  const dimS = (n: number) => {
    if (which === 'poly') return n + 1
    if (which === 'weighted') return Math.floor(n / 2) + 1
    return n % 2 === 0 ? n + 1 : 0
  }
  const dimImage = (n: number) => {
    if (which === 'poly') return n + 1
    if (which === 'weighted') return 1
    return n === 0 ? 1 : 0
  }
  const generated = degs.every((n) => dimImage(n) === dimS(n))
  const s1 = dimS(1)

  const name = {
    poly: 'k[x₀,x₁], usual grading',
    weighted: 'k[x,y], deg x = 1, deg y = 2',
    even: 'k[x,y] with only even degrees kept',
  }[which]

  return (
    <WidgetFrame
      title="Is Sym• 𝒮₁ → 𝒮• surjective?"
      onReset={() => setWhich('poly')}
      caption={
        <>
          The standing hypotheses 17.2.1 are exactly the two readouts below: degree{' '}
          <M>{String.raw`1`}</M> must be finite type, and it must generate everything above it.
          The weighted example fails because <M>{String.raw`y`}</M> is never a product of linear
          forms; the even example fails more crudely, since{' '}
          <M>{String.raw`\mathscr{S}_1 = 0`}</M> has nothing to generate with. Both can be
          handled — see Remark 15.2.2 — but the book chooses not to.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'poly', label: 'k[x₀,x₁]' },
            { value: 'weighted', label: 'weighted' },
            { value: 'even', label: 'even part' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="𝒮•" value={name} />
        <Readout label="dim 𝒮₁" value={String(s1)} />
        <Readout label="generated in degree 1" value={generated ? 'yes' : 'no'} />
      </Row>
      <Bars
        labels={degs.map((n) => `n=${n}`)}
        series={[
          { name: 'dim 𝒮ₙ', color: VIOLET, values: degs.map(dimS) },
          { name: 'image of Symⁿ 𝒮₁', color: TEAL, values: degs.map(dimImage) },
        ]}
        yLabel="dim"
      />
    </WidgetFrame>
  )
}

/**
 * 17.2.G / 17.2.4 — twisting 𝒪(1) by ℒ leaves the Proj alone.
 */
export function TwistTheOOneWidget() {
  const [n1, setN1] = useState(0)
  const [n2, setN2] = useState(2)
  const [e, setE] = useState(0)
  const d = Math.abs((n2 + e) - (n1 + e))
  return (
    <WidgetFrame
      title="Twist by ℒ: the Proj is the same, the 𝒪(1) moves"
      onReset={() => { setN1(0); setN2(2); setE(0) }}
      caption={
        <>
          Exercise 17.2.G says <M>{String.raw`\mathit{Proj}\,\mathscr{S}'_\bullet \iso \mathit{Proj}\,\mathscr{S}_\bullet`}</M>{' '}
          while <M>{String.raw`\sO(1)`}</M> picks up a factor of{' '}
          <M>{String.raw`\beta^*\mathscr{L}`}</M>. Applied to{' '}
          <M>{String.raw`\P(\sO(n_1) \oplus \sO(n_2))`}</M> with{' '}
          <M>{String.raw`\mathscr{L} = \sO(e)`}</M>, both summands shift together, so only{' '}
          <M>{String.raw`n_2 - n_1`}</M> survives — and every Hirzebruch surface is some{' '}
          <M>{String.raw`\mathbb{F}_n`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n_1`}</M>} value={n1} onChange={setN1} min={-4} max={4} step={1} />
        <Slider label={<M>{String.raw`n_2`}</M>} value={n2} onChange={setN2} min={-4} max={4} step={1} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`\mathscr{L} = \sO(e)`}</M>} value={e} onChange={setE} min={-4} max={4} step={1} />
        <Readout label="ℙ(𝒪(n₁+e) ⊕ 𝒪(n₂+e))" value={`𝔽${d}`} />
        <Readout label="n₂ − n₁" value={String(n2 - n1)} />
      </Row>
      <Plot xDomain={[-9, 9]} yDomain={[-1.4, 1.4]} height={150}>
        <Seg from={[-8.6, 0.5]} to={[8.6, 0.5]} stroke={STONE} width={1.2} />
        <Seg from={[-8.6, -0.5]} to={[8.6, -0.5]} stroke={STONE} width={1.2} />
        <Dot x={n1} y={0.5} r={5} fill={VIOLET} label="n₁" />
        <Dot x={n2} y={0.5} r={5} fill={TEAL} label="n₂" />
        <Dot x={n1 + e} y={-0.5} r={5} fill={VIOLET} label="n₁+e" />
        <Dot x={n2 + e} y={-0.5} r={5} fill={TEAL} label="n₂+e" />
        <Seg from={[Math.min(n1, n2), 0.5]} to={[Math.max(n1, n2), 0.5]} stroke={ROSE} width={3} />
        <Seg from={[Math.min(n1, n2) + e, -0.5]} to={[Math.max(n1, n2) + e, -0.5]} stroke={ROSE} width={3} />
        <Note x={-8.6} y={0.9}>before twisting</Note>
        <Note x={-8.6} y={-1.2}>after twisting by 𝒪(e) — same gap</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.2.3 / 17.2.4 — a Pⁿ-bundle, and the two sections of a ruled surface.
 */
export function RuledSurfaceWidget() {
  const [n, setN] = useState(1)
  const [twist, setTwist] = useState(1)
  const [showSections, setShowSections] = useState(true)
  const K = 17
  const fibres: { x: number; lo: number; hi: number }[] = []
  for (let i = 0; i < K; i++) {
    const x = -2.4 + (4.8 * i) / (K - 1)
    const bend = (twist * (x * x)) / 12
    fibres.push({ x, lo: -1.1 + bend * 0.4, hi: 1.1 + bend })
  }
  return (
    <WidgetFrame
      title="ℙℱ: a Pⁿ-bundle over a curve"
      onReset={() => { setN(1); setTwist(1); setShowSections(true) }}
      caption={
        <>
          <M>{String.raw`\P\mathscr{F} \to X`}</M> replaces each fibre of the vector bundle by
          its projective space, so a rank <M>{String.raw`2`}</M> sheaf over a regular curve gives
          a surface swept out by <M>{String.raw`\P^1`}</M>&rsquo;s — a ruled surface. A section{' '}
          <M>{String.raw`s \colon X \to \P\mathscr{F}`}</M> chooses one point in each fibre, and
          Exercise 17.2.I says such choices are the same thing as surjections{' '}
          <M>{String.raw`\mathscr{F} \to \mathscr{L} \to 0`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`\operatorname{rank}\mathscr{F} = n+1`}</M>} value={n + 1} onChange={(v) => setN(v - 1)} min={2} max={4} />
        <Slider label="twist n of 𝒪 ⊕ 𝒪(n)" value={twist} onChange={setTwist} min={0} max={4} step={1} />
        <Toggle label="show two disjoint sections" value={showSections} onChange={setShowSections} />
      </Row>
      <Row>
        <Readout label="fibre" value={`P^${n}`} />
        <Readout label="dim ℙℱ" value={`1 + ${n}`} />
        <Readout label="surface" value={twist === 0 ? 'P¹ × P¹ = 𝔽₀' : `𝔽${twist}`} />
      </Row>
      <Plot xDomain={[-2.8, 2.8]} yDomain={[-2, 3]} height={220}>
        {fibres.map((f, i) => (
          <Seg key={i} from={[f.x, f.lo]} to={[f.x, f.hi]} stroke={i % 2 ? VIOLET : '#a78bfa'} width={n >= 2 ? 3 : 1.5} />
        ))}
        {showSections && <Curve f={(x) => 1.1 + (twist * x * x) / 12} stroke={ROSE} width={2} />}
        {showSections && <Curve f={(x) => -1.1 + ((twist * x * x) / 12) * 0.4} stroke={TEAL} width={2} />}
        <Seg from={[-2.6, -1.8]} to={[2.6, -1.8]} stroke={STONE} width={1.4} />
        <Note x={-2.7} y={-1.65}>base curve C</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.2.I — sections of PF versus invertible quotients of F.
 */
export function SectionsVsQuotientsWidget() {
  const [t, setT] = useState(0.3)
  const th = Math.PI * t
  const a = Math.cos(th), b = Math.sin(th)
  return (
    <WidgetFrame
      title="A section of ℙℱ is an invertible quotient of ℱ"
      onReset={() => setT(0.3)}
      caption={
        <>
          Work one fibre at a time with <M>{String.raw`\mathscr{F}`}</M> of rank{' '}
          <M>{String.raw`2`}</M>. A point of <M>{String.raw`\P\mathscr{F}`}</M> over{' '}
          <M>{String.raw`x`}</M> is a one-dimensional <em>quotient</em>{' '}
          <M>{String.raw`\mathscr{F} \to \mathscr{L} \to 0`}</M>, equivalently its kernel, a line
          in the fibre. Rotate the quotient and the kernel rotates with it; doing this
          consistently over all of <M>{String.raw`X`}</M> is a section.
        </>
      }
    >
      <Row>
        <Slider label="the quotient ℱ → ℒ" value={t} onChange={setT} min={0} max={1} step={0.005} format={(x) => `${(x * 180).toFixed(0)}°`} />
        <Readout label="quotient map" value={`(u,v) ↦ ${a.toFixed(2)}u + ${b.toFixed(2)}v`} />
        <Readout label="kernel" value="a line ⊂ ℱ" />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-1.6, 1.6]} height={200}>
        <Axes grid />
        <Seg from={[-1.9 * -b, -1.9 * a]} to={[1.9 * -b, 1.9 * a]} stroke={TEAL} width={2.4} />
        <Seg from={[0, 0]} to={[1.3 * a, 1.3 * b]} stroke={ROSE} width={2} arrow />
        <Note x={1.35 * a} y={1.35 * b} fill={ROSE}>ℒ direction</Note>
        <Note x={-1.85} y={1.35} fill={TEAL}>kernel</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ================================================================ §17.3 ==== */

/**
 * 17.3.5 — closed embedding ⟹ finite ⟹ projective ⟹ proper, tested on examples.
 */
export function ImplicationChainWidget() {
  const [which, setWhich] = useState<'ce' | 'fin' | 'proj' | 'propNotProj' | 'affine'>('fin')
  const rows = {
    ce: { name: 'Spec k[x]/(x²) → 𝔸¹', ce: true, fin: true, proj: true, prop: true },
    fin: { name: 'Spec k[x] → Spec k[x²]', ce: false, fin: true, proj: true, prop: true },
    proj: { name: 'ℙ¹_k → Spec k', ce: false, fin: false, proj: true, prop: true },
    propNotProj: { name: 'the surface of §16.4.9', ce: false, fin: false, proj: false, prop: true },
    affine: { name: '𝔸¹_k → Spec k', ce: false, fin: false, proj: false, prop: false },
  }[which]
  return (
    <WidgetFrame
      title="closed embedding ⟹ finite ⟹ projective ⟹ proper"
      onReset={() => setWhich('fin')}
      caption={
        <>
          Each implication is strict, and the examples show why. The double cover{' '}
          <M>{String.raw`\Spec k[x] \to \Spec k[x^2]`}</M> is finite but not a closed embedding;{' '}
          <M>{String.raw`\P^1_k \to \Spec k`}</M> is projective with infinite fibres;{' '}
          <M>{String.raw`\A^1_k \to \Spec k`}</M> fails at the last step, being neither
          universally closed nor projective.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'ce', label: 'closed emb.' },
            { value: 'fin', label: 'double cover' },
            { value: 'proj', label: 'P¹ → pt' },
            { value: 'propNotProj', label: 'proper, not proj.' },
            { value: 'affine', label: 'A¹ → pt' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="morphism" value={rows.name} />
      </Row>
      <div className="flex flex-wrap gap-4 text-[13px] text-stone-700">
        <span>closed embedding <Tick ok={rows.ce} /></span>
        <span>finite <Tick ok={rows.fin} /></span>
        <span>projective <Tick ok={rows.proj} /></span>
        <span>proper <Tick ok={rows.prop} /></span>
      </div>
      <Plot xDomain={[0, 4]} yDomain={[0, 1]} height={90} pad={14}>
        <Seg from={[0.25, 0.5]} to={[1.05, 0.5]} stroke={rows.ce ? VIOLET : '#d6d3d1'} width={3} arrow />
        <Seg from={[1.35, 0.5]} to={[2.15, 0.5]} stroke={rows.fin ? VIOLET : '#d6d3d1'} width={3} arrow />
        <Seg from={[2.45, 0.5]} to={[3.25, 0.5]} stroke={rows.proj ? VIOLET : '#d6d3d1'} width={3} arrow />
        <Note x={0.2} y={0.65} size={10}>cl. emb.</Note>
        <Note x={1.15} y={0.65} size={10}>finite</Note>
        <Note x={2.25} y={0.65} size={10}>projective</Note>
        <Note x={3.35} y={0.65} size={10}>proper</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.3.B — the big commutative diagram, revealed one closed embedding at a time.
 */
export function CompositionOfProjectivesWidget() {
  const [step, setStep] = useState(1)
  const nodes = [
    { id: 'X', at: [0, 0] as [number, number], label: 'X' },
    { id: 'PE', at: [1, 0] as [number, number], label: 'ℙℰ' },
    { id: 'PY', at: [2, 0] as [number, number], label: 'ℙⁿ⁻¹_Z ×_Z Y' },
    { id: 'PPF', at: [3, 0] as [number, number], label: 'ℙⁿ⁻¹_Z ×_Z ℙℱ' },
    { id: 'Seg', at: [4, 0] as [number, number], label: 'ℙ(ℱ⊕ⁿ)' },
    { id: 'Y', at: [1, 1] as [number, number], label: 'Y' },
    { id: 'PF', at: [3, 1] as [number, number], label: 'ℙℱ' },
    { id: 'Z', at: [2, 2] as [number, number], label: 'Z' },
  ]
  const arrows = [
    { from: 'X', to: 'PE', label: '' },
    { from: 'PE', to: 'PY', label: '(†)' },
    { from: 'PY', to: 'PPF', label: '' },
    { from: 'PPF', to: 'Seg', label: 'Segre' },
    { from: 'X', to: 'Y', label: 'π' },
    { from: 'Y', to: 'PF', label: '' },
    { from: 'Y', to: 'Z', label: 'ρ' },
    { from: 'PF', to: 'Z', label: '' },
  ]
  return (
    <WidgetFrame
      title="Composing two projective morphisms"
      onReset={() => setStep(1)}
      caption={
        <>
          Reveal the arrows one at a time. The route along the top is a chain of closed
          embeddings; when it reaches <M>{String.raw`\P(\mathscr{F}^{\oplus n})`}</M> you have
          exhibited <M>{String.raw`X`}</M> as a closed subscheme of a projectivised finite type
          sheaf on <M>{String.raw`Z`}</M>, which by Exercise 17.3.A(a) is what &ldquo;projective
          over <M>{String.raw`Z`}</M>&rdquo; means. Quasicompactness of{' '}
          <M>{String.raw`Z`}</M> enters only at the very end, when the affine case is patched
          over a finite cover.
        </>
      }
    >
      <Row>
        <Stepper label="arrows shown" value={step} onChange={setStep} min={1} max={8} />
        <Readout label="closed embedding into" value={step >= 4 ? 'ℙ(ℱ⊕ⁿ)' : step >= 3 ? 'ℙⁿ⁻¹_Z ×_Z ℙℱ' : step >= 2 ? 'ℙⁿ⁻¹_Z ×_Z Y' : 'ℙℰ'} />
      </Row>
      <Diagram nodes={nodes} arrows={arrows.slice(0, step)} cell={[112, 66]} />
    </WidgetFrame>
  )
}

/**
 * 17.3.9 — ample vs. very ample vs. relatively globally generated.
 */
export function AmpleVsVeryAmpleWidget() {
  const [n, setN] = useState(1)
  const [degF, setDegF] = useState(-3)
  const dimH0 = Math.max(0, degF + n + 1)
  const gg = degF + n >= 0
  return (
    <WidgetFrame
      title="Twist enough and everything is generated"
      onReset={() => { setN(1); setDegF(-3) }}
      caption={
        <>
          Take <M>{String.raw`X = \P^1_k \to \Spec k`}</M>,{' '}
          <M>{String.raw`\mathscr{L} = \sO(1)`}</M> and{' '}
          <M>{String.raw`\mathscr{F} = \sO(d)`}</M>. Condition (b) of Theorem 17.3.9 asks for an{' '}
          <M>{String.raw`n_0`}</M> beyond which <M>{String.raw`\mathscr{F} \tensor \mathscr{L}^{\otimes n}`}</M>{' '}
          is relatively globally generated; here <M>{String.raw`n_0 = -d`}</M>, and you can watch
          the sections appear one at a time as you turn <M>{String.raw`n`}</M> up.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={8} step={1} />
        <Slider label={<M>{String.raw`d`}</M> } value={degF} onChange={setDegF} min={-6} max={2} step={1} />
      </Row>
      <Row>
        <Readout label="ℱ ⊗ ℒ⊗ⁿ" value={`𝒪(${degF + n})`} />
        <Readout label="dim H⁰" value={String(dimH0)} />
        <Readout label="globally generated" value={gg ? 'yes' : 'no'} />
        <Readout label="n₀" value={String(-degF)} />
      </Row>
      <Bars
        labels={Array.from({ length: 9 }, (_, i) => `n=${i}`)}
        series={[{ name: 'dim H⁰(𝒪(d+n))', color: VIOLET, values: Array.from({ length: 9 }, (_, i) => Math.max(0, degF + i + 1)) }]}
        yLabel="dim"
        max={12}
      />
    </WidgetFrame>
  )
}

/**
 * 17.3.11 — quasiaffine schemes.
 */
export function QuasiaffineWidget() {
  const [which, setWhich] = useState<'punctured' | 'punctline' | 'affine'>('punctured')
  const info = {
    punctured: {
      name: '𝔸²∖{origin}',
      gamma: 'k[x,y]',
      openEmbedding: 'yes, into 𝔸²',
      affine: 'no',
      note: 'Γ does not see the puncture (Hartogs), so X → Spec Γ(X,𝒪) is a proper open embedding.',
    },
    punctline: {
      name: '𝔸¹∖{0}',
      gamma: 'k[x, 1/x]',
      openEmbedding: 'yes, into 𝔸¹',
      affine: 'yes',
      note: 'Here Γ grows: X → Spec Γ(X,𝒪) is an isomorphism, so X is honestly affine.',
    },
    affine: {
      name: '𝔸²',
      gamma: 'k[x,y]',
      openEmbedding: 'trivially',
      affine: 'yes',
      note: 'Every affine scheme is quasiaffine; the canonical map is the identity.',
    },
  }[which]
  const punctured = which === 'punctured'
  const line = which === 'punctline'
  return (
    <WidgetFrame
      title="Quasiaffine: an open piece of an affine scheme"
      onReset={() => setWhich('punctured')}
      caption={
        <>
          Exercise 17.3.H says a quasiaffine scheme has a <em>canonical</em> quasicompact open
          embedding into an affine scheme, namely{' '}
          <M>{String.raw`X \to \Spec \Gamma(X, \sO_X)`}</M>. The punctured plane is the standard
          example where that map is an open embedding but not an isomorphism; the punctured line
          is the standard example where it is an isomorphism after all.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'punctured', label: 'A²∖0' },
            { value: 'punctline', label: 'A¹∖0' },
            { value: 'affine', label: 'A²' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="X" value={info.name} />
        <Readout label="Γ(X,𝒪ₓ)" value={info.gamma} />
        <Readout label="X → Spec Γ" value={info.openEmbedding} />
        <Readout label="affine?" value={info.affine} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.6, 1.6]} height={190}>
        <Axes grid xLabel="x" yLabel="y" />
        {line ? (
          <>
            <Seg from={[-2, 0]} to={[-0.06, 0]} stroke={VIOLET} width={4} />
            <Seg from={[0.06, 0]} to={[2, 0]} stroke={VIOLET} width={4} />
            <Dot x={0} y={0} r={4} hollow fill={ROSE} />
          </>
        ) : (
          <>
            <Seg from={[-1.9, -1.35]} to={[1.9, -1.35]} stroke="#c4b5fd" width={2} />
            <Seg from={[-1.9, 1.35]} to={[1.9, 1.35]} stroke="#c4b5fd" width={2} />
            <Seg from={[-1.9, -1.35]} to={[-1.9, 1.35]} stroke="#c4b5fd" width={2} />
            <Seg from={[1.9, -1.35]} to={[1.9, 1.35]} stroke="#c4b5fd" width={2} />
            {punctured && <Dot x={0} y={0} r={5} hollow fill={ROSE} label="removed" />}
          </>
        )}
      </Plot>
      <p className="text-[13px] text-stone-600">{info.note}</p>
    </WidgetFrame>
  )
}

/* ================================================================ §17.4 ==== */

/**
 * Figure 17.1 — a curve realised as a finite cover of P¹.
 */
export function FiniteCoverOfP1Widget() {
  const [d, setD] = useState(3)
  const [x0, setX0] = useState(0.35)
  const [showBranch, setShowBranch] = useState(true)

  const branch = [0.18, 0.62, 0.85]
  const J = Math.min(branch.length, d - 1)
  const sheetY = (i: number, x: number) => {
    let y = 0.35 + 0.55 * (i - (d - 1) / 2)
    for (let j = 0; j < J; j++) {
      const g = Math.exp(-((x - branch[j]) * (x - branch[j])) / 0.004)
      if (i === j) y += 0.275 * g
      if (i === j + 1) y -= 0.275 * g
    }
    return y
  }
  const sheets = Array.from({ length: d }, (_, i) => sheetY(i, x0))
  const collapsed = branch.slice(0, J).some((b) => Math.abs(x0 - b) < 0.02)

  return (
    <WidgetFrame
      title="A regular projective model as a finite cover of P¹"
      onReset={() => { setD(3); setX0(0.35); setShowBranch(true) }}
      caption={
        <>
          Choosing <M>{String.raw`x \in K(C) \setminus k`}</M> with{' '}
          <M>{String.raw`K(C)/k(x)`}</M> finite is exactly choosing this map to{' '}
          <M>{String.raw`\P^1`}</M>; normalising <M>{String.raw`\P^1`}</M> in{' '}
          <M>{String.raw`K(C)`}</M> produces the sheets. The number of preimages, counted with
          multiplicity, is the degree of the field extension — constant, even where sheets
          collide.
        </>
      }
    >
      <Row>
        <Stepper label="degree of K(C)/k(x)" value={d} onChange={setD} min={2} max={5} />
        <Slider label="point of P¹" value={x0} onChange={setX0} min={0.03} max={0.97} step={0.005} format={(v) => v.toFixed(2)} />
        <Toggle label="mark branch points" value={showBranch} onChange={setShowBranch} />
      </Row>
      <Row>
        <Readout label="preimages with multiplicity" value={String(d)} />
        <Readout label="distinct preimages" value={String(collapsed ? d - 1 : d)} />
      </Row>
      <Plot xDomain={[0, 1]} yDomain={[-0.9, 1.7]} height={220} pad={18}>
        <Seg from={[0.03, -0.6]} to={[0.97, -0.6]} stroke={STONE} width={1.6} />
        <Note x={0.0} y={-0.62}>P¹</Note>
        {sheets.map((_, i) => (
          <Curve
            key={i}
            f={(x) => (x < 0.03 || x > 0.97 ? NaN : sheetY(i, x))}
            stroke={VIOLET}
            width={1.8}
          />
        ))}
        <Note x={0.0} y={1.45}>C′</Note>
        <Seg from={[x0, 1.5]} to={[x0, -0.55]} stroke={ROSE} dash="4 3" width={1.1} />
        {sheets.map((y, i) => <Dot key={i} x={x0} y={y} r={4} fill={ROSE} />)}
        <Dot x={x0} y={-0.6} r={4} fill={ROSE} />
        {showBranch && branch.slice(0, Math.max(0, d - 1)).map((b, i) => (
          <Dot key={i} x={b} y={-0.6} r={3} hollow fill={TEAL} />
        ))}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.4.2 — compactify, then normalise.
 */
export function CompactifyAndNormaliseWidget() {
  const [step, setStep] = useState(0)
  const captions = [
    'C, an affine regular curve, closed in 𝔸ⁿ.',
    'Take the scheme-theoretic closure in ℙⁿ: a projective integral curve C̄ ⊇ C, possibly singular at the points added at infinity — or anywhere else.',
    'Normalise: C̃ → C̄ is finite (finiteness of integral closure), so C̃ is Noetherian, and regular because normal Noetherian dimension 1 local rings are discrete valuation rings.',
    'Normalisation changes nothing over the normal open set C, so C ↪ C̃ is an open embedding into a regular projective curve.',
  ]
  return (
    <WidgetFrame
      title="Compactify, then normalise"
      onReset={() => setStep(0)}
      caption={<>{captions[step]}</>}
    >
      <Row>
        <Stepper label="step" value={step} onChange={setStep} min={0} max={3} />
        <Readout label="stage" value={['C', 'C̄', 'C̃ → C̄', 'C ↪ C̃'][step]} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2, 2]} height={230}>
        <Axes grid />
        {step === 0 && (
          <>
            <Curve f={(x) => Math.sqrt(Math.max(0, x * x * (x + 1)))} stroke={VIOLET} />
            <Curve f={(x) => -Math.sqrt(Math.max(0, x * x * (x + 1)))} stroke={VIOLET} />
            <Note x={-2.3} y={1.7}>C affine</Note>
          </>
        )}
        {step >= 1 && step <= 2 && (
          <>
            <Curve f={(x) => Math.sqrt(Math.max(0, x * x * (x + 1)))} stroke={VIOLET} />
            <Curve f={(x) => -Math.sqrt(Math.max(0, x * x * (x + 1)))} stroke={VIOLET} />
            <Dot x={0} y={0} r={5} fill={ROSE} label="node" />
            <Dot x={2.2} y={1.8} r={4} hollow fill={TEAL} label="∞" />
            <Note x={-2.3} y={1.7}>{step === 1 ? 'C̄ projective, singular' : 'normalising separates the node'}</Note>
          </>
        )}
        {step === 3 && (
          <>
            <Curve f={(x) => 0.6 + 0.5 * Math.sin(1.5 * x)} stroke={VIOLET} />
            <Curve f={(x) => -0.6 - 0.5 * Math.sin(1.5 * x)} stroke={VIOLET} />
            <Note x={-2.3} y={1.7}>C̃ regular projective</Note>
            <Seg from={[-1.2, 0.6]} to={[1.2, 0.6]} stroke={TEAL} width={4} />
            <Note x={-1.2} y={0.25} fill={TEAL}>C sits inside as an open subset</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.4.9 / Example 9.3.3 — the parabola over the x-axis: three sorts of behaviour.
 */
export function ParabolaFiberWidget() {
  const [which, setWhich] = useState<'one' | 'zero' | 'minus' | 'generic'>('one')
  const info = {
    one: { label: 'x = 1', ring: 'ℚ[y]/(y²−1)', points: '2 points', why: 'y² − 1 = (y−1)(y+1) splits', xs: 1 },
    zero: { label: 'x = 0', ring: 'ℚ[y]/(y²)', points: '1 point, multiplicity 2', why: 'nonreducedness', xs: 0 },
    minus: { label: 'x = −1', ring: 'ℚ[y]/(y²+1) ≅ ℚ(i)', points: '1 point, multiplicity 2', why: 'a field extension', xs: -1 },
    generic: { label: 'generic point', ring: 'Spec ℚ(y) over Spec ℚ(x)', points: '1 point, multiplicity 2', why: 'ℚ(y)/ℚ(x) has degree 2', xs: 1.7 },
  }[which]
  const x = info.xs
  const r = x > 0 ? Math.sqrt(x) : 0
  return (
    <WidgetFrame
      title="Three sorts of fibre, always of total length 2"
      onReset={() => setWhich('one')}
      caption={
        <>
          The map is <M>{String.raw`\Q[x] \to \Q[y]`}</M>,{' '}
          <M>{String.raw`x \mapsto y^2`}</M> — the projection of the parabola{' '}
          <M>{String.raw`x = y^2`}</M> to the <M>{String.raw`x`}</M>-axis. Proposition 17.4.5 says{' '}
          <M>{String.raw`\pi_* \sO_C`}</M> is locally free; here it is free of rank{' '}
          <M>{String.raw`2`}</M>, with basis <M>{String.raw`1, y`}</M>. Every fibre is the{' '}
          <M>{String.raw`\Spec`}</M> of a two-dimensional algebra, however differently that
          two-dimensionality is spent.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'one', label: 'x = 1' },
            { value: 'zero', label: 'x = 0' },
            { value: 'minus', label: 'x = −1' },
            { value: 'generic', label: 'generic' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="fibre ring" value={info.ring} />
        <Readout label="points" value={info.points} />
        <Readout label="total length" value="2" />
      </Row>
      <Plot xDomain={[-1.6, 2.6]} yDomain={[-1.9, 1.9]} height={210}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(t) => Math.sqrt(Math.max(0, t))} stroke={VIOLET} />
        <Curve f={(t) => -Math.sqrt(Math.max(0, t))} stroke={VIOLET} />
        <Seg from={[x, -1.85]} to={[x, 1.85]} stroke={ROSE} dash="4 3" width={1.1} />
        {which === 'one' && (<><Dot x={1} y={1} r={5} fill={ROSE} /><Dot x={1} y={-1} r={5} fill={ROSE} /></>)}
        {which === 'zero' && <Dot x={0} y={0} r={8} fill="#be123c66" label="fat point" />}
        {which === 'minus' && <Note x={-1.35} y={0.15} fill={ROSE}>no ℚ-point; one point with residue field ℚ(i)</Note>}
        {which === 'generic' && (
          <>
            <Dot x={1.7} y={r} r={5} hollow fill={ROSE} />
            <Dot x={1.7} y={-r} r={5} hollow fill={ROSE} />
            <Note x={0.05} y={1.55} fill={ROSE}>one point, residue field ℚ(y) ⊃ ℚ(x)</Note>
          </>
        )}
        <Note x={-1.55} y={-1.75}>reason: {info.why}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.4.D(b) — Σ eᵢ fᵢ = deg π.
 */
export function DegreeSumWidget() {
  const [e, setE] = useState([2, 1, 1])
  const [f, setF] = useState([1, 2, 1])
  const [m, setM] = useState(2)
  const total = Array.from({ length: m }, (_, i) => e[i] * f[i]).reduce((a, b) => a + b, 0)
  const set = (arr: number[], i: number, v: number, put: (a: number[]) => void) => {
    const c = arr.slice()
    c[i] = v
    put(c)
  }
  return (
    <WidgetFrame
      title="deg π = Σ (val_{pᵢ} π*t) · deg(κ(pᵢ)/κ(p))"
      onReset={() => { setE([2, 1, 1]); setF([1, 2, 1]); setM(2) }}
      caption={
        <>
          Two independent ways for a preimage to &ldquo;count more than once&rdquo;: the
          uniformiser <M>{String.raw`t`}</M> can pull back to a higher power (ramification), or
          the residue field can grow. Their product, summed over the preimages, is the degree —
          which is the same for every closed point <M>{String.raw`p`}</M> of{' '}
          <M>{String.raw`C'`}</M>. A number theorist will recognise{' '}
          <M>{String.raw`\sum e_i f_i = n`}</M> for a prime splitting in a degree{' '}
          <M>{String.raw`n`}</M> extension of number fields.
        </>
      }
    >
      <Row>
        <Stepper label="number of preimages m" value={m} onChange={setM} min={1} max={3} />
        <Readout label="deg π" value={String(total)} />
      </Row>
      {Array.from({ length: m }, (_, i) => (
        <Row key={i}>
          <Slider label={<M>{String.raw`e_${i + 1} = \operatorname{val}_{p_${i + 1}} \pi^* t`}</M>} value={e[i]} onChange={(v) => set(e, i, v, setE)} min={1} max={4} step={1} />
          <Slider label={<M>{String.raw`f_${i + 1} = [\kappa(p_${i + 1}) : \kappa(p)]`}</M>} value={f[i]} onChange={(v) => set(f, i, v, setF)} min={1} max={4} step={1} />
          <Readout label={`e${i + 1}f${i + 1}`} value={String(e[i] * f[i])} />
        </Row>
      ))}
      <Plot xDomain={[0, 4]} yDomain={[0, 1]} height={130} pad={16}>
        <Seg from={[0.2, 0.18]} to={[3.8, 0.18]} stroke={STONE} width={1.5} />
        <Dot x={2} y={0.18} r={5} fill={ROSE} label="p" labelDy={16} />
        <Note x={0.15} y={0.05}>C′</Note>
        <Seg from={[0.2, 0.82]} to={[3.8, 0.82]} stroke={STONE} width={1.5} />
        <Note x={0.15} y={0.92}>C</Note>
        {Array.from({ length: m }, (_, i) => {
          const px = 2 + (i - (m - 1) / 2) * 1.1
          return (
            <g key={i}>
              <Dot x={px} y={0.82} r={2 + e[i] * f[i]} fill={VIOLET} label={`p${i + 1}`} labelDy={-9} />
              <Seg from={[px, 0.76]} to={[2, 0.26]} stroke="#a8a29e" width={1} arrow />
            </g>
          )
        })}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.4.E — zeros balance poles.
 */
export function ZerosAndPolesWidget() {
  const [a, setA] = useState(-1)
  const [b, setB] = useState(1)
  const [c, setC] = useState(0)
  const [showInfinity, setShowInfinity] = useState(true)
  const zeros = 2
  const finitePoles = 1
  const poleAtInfinity = showInfinity ? 1 : 0
  return (
    <WidgetFrame
      title="Zeros = poles, once you remember the point at infinity"
      onReset={() => { setA(-1); setB(1); setC(0); setShowInfinity(true) }}
      caption={
        <>
          Take <M>{String.raw`s = (x-a)(x-b)/(x-c)`}</M> on{' '}
          <M>{String.raw`C = \P^1_k`}</M>. Reading <M>{String.raw`s`}</M> as a morphism{' '}
          <M>{String.raw`s \colon C \to \P^1_k`}</M>, the number of zeros is{' '}
          <M>{String.raw`\deg s`}</M> and so is the number of poles: they are the fibres over{' '}
          <M>{String.raw`0`}</M> and over <M>{String.raw`\infty`}</M>, and Proposition 17.4.5
          says all fibres have the same length. Forget the pole at{' '}
          <M>{String.raw`\infty`}</M> and the bookkeeping breaks.
        </>
      }
    >
      <Row>
        <Slider label="zero a" value={a} onChange={setA} min={-2.4} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label="zero b" value={b} onChange={setB} min={-2.4} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label="pole c" value={c} onChange={setC} min={-2.4} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="count the point at ∞" value={showInfinity} onChange={setShowInfinity} />
      </Row>
      <Row>
        <Readout label="zeros" value={String(zeros)} />
        <Readout label="poles" value={String(finitePoles + poleAtInfinity)} />
        <Readout label="balanced" value={zeros === finitePoles + poleAtInfinity ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2.8, 2.8]} yDomain={[-3, 3]} height={210}>
        <Axes grid xLabel="x" />
        <Curve f={(x) => ((x - a) * (x - b)) / (x - c)} stroke={VIOLET} />
        <Dot x={a} y={0} r={4.5} fill={TEAL} label="zero" labelDy={-8} />
        <Dot x={b} y={0} r={4.5} fill={TEAL} label="zero" labelDy={-8} />
        <Seg from={[c, -2.9]} to={[c, 2.9]} stroke={ROSE} dash="3 3" width={1.1} />
        <Note x={c + 0.08} y={2.5} fill={ROSE}>pole</Note>
        {showInfinity && <Note x={1.6} y={-2.7} fill={ROSE}>+ one pole at ∞</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * 17.4.10 — why "no embedded points" is exactly the right hypothesis.
 */
export function TorsionSummandWidget() {
  const [free, setFree] = useState(2)
  const [torsion, setTorsion] = useState(0)
  const [n, setN] = useState(2)
  const rankAtM = free + torsion
  const rankAtGeneric = free
  const locallyFree = torsion === 0
  return (
    <WidgetFrame
      title="A torsion summand is an embedded point"
      onReset={() => { setFree(2); setTorsion(0); setN(2) }}
      caption={
        <>
          Over the discrete valuation ring <M>{String.raw`A'_{\fm}`}</M> every finitely generated
          module is a sum of copies of <M>{String.raw`A'_{\fm}`}</M> and of{' '}
          <M>{String.raw`A'_{\fm}/(t^n)`}</M>. A torsion summand makes{' '}
          <M>{String.raw`t`}</M> a zerodivisor, hence produces an associated point of{' '}
          <M>{String.raw`C`}</M> inside <M>{String.raw`\pi^{-1}(p)`}</M> — an embedded point. It
          also makes the rank jump at <M>{String.raw`\fm`}</M>. Kill the torsion and the two
          ranks agree, which by Exercise 13.7.K is exactly local freeness.
        </>
      }
    >
      <Row>
        <Stepper label="free summands A′ₘ" value={free} onChange={setFree} min={0} max={4} />
        <Stepper label="torsion summands A′ₘ/(tⁿ)" value={torsion} onChange={setTorsion} min={0} max={3} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} step={1} />
      </Row>
      <Row>
        <Readout label="rank at 𝔪 (closed point)" value={String(rankAtM)} />
        <Readout label="rank at generic point" value={String(rankAtGeneric)} />
        <Readout label="t a zerodivisor?" value={torsion > 0 ? 'yes' : 'no'} />
        <Readout label="π∗𝒪_C locally free" value={locallyFree ? 'yes' : 'no'} />
      </Row>
      <Bars
        labels={['at 𝔪', 'at generic pt']}
        series={[
          { name: 'from free part', color: VIOLET, values: [free, free] },
          { name: 'from torsion part', color: ROSE, values: [torsion, 0] },
        ]}
        max={6}
        yLabel="rank"
      />
      <p className="text-[13px] text-stone-600">
        {torsion > 0
          ? 'The fibre over 𝔪 is too big: C has an embedded point sitting over p, and the hypothesis of Proposition 17.4.5 fails.'
          : 'Constant rank on a reduced base ⟹ locally free. This is the whole proof.'}
      </p>
    </WidgetFrame>
  )
}
