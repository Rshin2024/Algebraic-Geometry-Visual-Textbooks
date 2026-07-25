/**
 * Interactive apparatus for Chapter 25 — "Smooth and étale morphisms, and flatness".
 *
 * Every widget here is a hand-cranked version of a mechanism that appears in the
 * chapter's prose: the rank of a tangent map, the two sheets of the parabola over
 * the x-line, the "horrible" non-flat family of Figure 25.2, the lifting criterion
 * of [Gr-EGA], the bad loci X_r, and a general translate in Kleiman-Bertini.
 */
import { useState } from 'react'
import {
  M, WidgetFrame, Row, Slider, Toggle, Choice, Readout, Stepper,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, NumberLine, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ 25.1 -- */

/**
 * The differential-geometric trichotomy of Figure 25.1: a linear map between
 * tangent spaces is surjective, bijective, or injective.
 */
export function TangentRankWidget() {
  const [m, setM] = useState(3)
  const [n, setN] = useState(2)
  const [r, setR] = useState(2)
  const rank = Math.min(r, m, n)
  const surj = rank === n
  const inj = rank === m
  const dg = surj && inj ? 'local isomorphism' : surj ? 'submersion' : inj ? 'immersion' : 'none of the three'
  const ag = surj && inj ? 'étale morphism' : surj ? 'smooth morphism' : inj ? 'unramified morphism' : '—'

  const ys = (k: number, i: number) => 5.5 - ((5.5 - 1) * i) / Math.max(1, k - 1) - (k === 1 ? 2.2 : 0)

  return (
    <WidgetFrame
      title="Figure 25.1, as linear algebra"
      onReset={() => { setM(3); setN(2); setR(2) }}
      caption={
        <>
          The whole of Figure 25.1 is the rank of one linear map{' '}
          <M>{String.raw`d\pi_p \colon T_pX \to T_{\pi(p)}Y`}</M>. Surjective everywhere is a
          submersion (algebraically: smooth); bijective is a local isomorphism (étale); injective is
          an immersion (unramified). Note that <em>étale</em> is exactly the overlap of the other
          two.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\dim T_pX = m`}</M>} value={m} onChange={setM} min={1} max={5} />
        <Slider label={<M>{String.raw`\dim T_{\pi(p)}Y = n`}</M>} value={n} onChange={setN} min={1} max={5} />
        <Slider label={<M>{String.raw`\rank d\pi_p`}</M>} value={r} onChange={setR} min={0} max={5} />
      </Row>
      <Row>
        <Readout label="rank" value={rank} />
        <Readout label="surjective" value={surj ? 'yes' : 'no'} />
        <Readout label="injective" value={inj ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[0, 4]} yDomain={[0, 6.5]} height={230}>
        <Note x={0.9} y={6.1}>T_p X</Note>
        <Note x={3.1} y={6.1} anchor="end">T_π(p) Y</Note>
        {Array.from({ length: m }, (_, i) => {
          const y = ys(m, i)
          const hit = i < rank
          return (
            <g key={`s${i}`}>
              <Dot x={1} y={y} r={4} fill={hit ? '#7c3aed' : '#a8a29e'} />
              {hit ? (
                <Seg from={[1, y]} to={[3, ys(n, i)]} arrow stroke="#7c3aed" width={1.4} />
              ) : (
                <Seg from={[1, y]} to={[3, 0.45]} arrow stroke="#d6d3d1" width={1.2} dash="3 3" />
              )}
            </g>
          )
        })}
        {Array.from({ length: n }, (_, j) => (
          <Dot key={`t${j}`} x={3} y={ys(n, j)} r={4} fill={j < rank ? '#0f766e' : '#a8a29e'} hollow={j >= rank} />
        ))}
        <Note x={3.05} y={0.35}>0</Note>
      </Plot>
      <Row>
        <Readout label="differential geometry" value={dg} />
        <Readout label="algebraic geometry" value={ag} />
      </Row>
    </WidgetFrame>
  )
}

/**
 * §25.1.1 — the parabola x = y² projecting to the x-axis. Two sheets away from
 * the origin, one (doubled) sheet over it, and a degree-2 field extension at the
 * generic point.
 */
export function ParabolaEtaleWidget() {
  const [a, setA] = useState(2)
  const [generic, setGeneric] = useState(false)
  const root = Math.sqrt(Math.max(a, 0))
  const nPre = a > 1e-9 ? 2 : 1

  return (
    <WidgetFrame
      title="x = y² over the x-line"
      onReset={() => { setA(2); setGeneric(false) }}
      caption={
        <>
          Away from <M>{String.raw`a = 0`}</M> the fibre is two reduced points and the projection is
          an isomorphism near each of them <em>on tangent spaces</em> — yet no Zariski-open set of the
          source maps isomorphically to a Zariski-open set of the target. Over the generic point the
          fibre is <M>{String.raw`\Spec \C(y)`}</M>, a degree-<M>{String.raw`2`}</M> separable
          extension of <M>{String.raw`\C(y^2)`}</M>: a &ldquo;covering space&rdquo;, not an
          isomorphism.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={0} max={4} step={0.02} format={(v) => v.toFixed(2)} />
        <Toggle label="look at the generic point" value={generic} onChange={setGeneric} />
      </Row>
      <Row>
        <Readout label="fibre over x = a" value={nPre === 2 ? 'two points' : 'one double point'} />
        <Readout label="étale at those points" value={nPre === 2 ? 'yes' : 'no'} />
        <Readout label="deg of fibre" value={2} />
      </Row>
      <Plot xDomain={[-0.6, 4.4]} yDomain={[-2.3, 2.3]} height={250}>
        <Axes xLabel="x" yLabel="y" />
        <ParamCurve x={(t) => t * t} y={(t) => t} t0={-2.15} t1={2.15} stroke="#7c3aed" />
        <Seg from={[a, -2.15]} to={[a, 2.15]} dash="4 3" stroke="#a8a29e" />
        <Dot x={a} y={0} r={4} fill="#0f766e" label="a" />
        {a > 1e-9 ? (
          <>
            <Dot x={a} y={root} r={4.5} fill="#b91c1c" />
            <Dot x={a} y={-root} r={4.5} fill="#b91c1c" />
          </>
        ) : (
          <Dot x={0} y={0} r={7} fill="#b91c1c" />
        )}
        {generic && <Note x={2.0} y={1.95}>generic point: C(y) / C(y²), degree 2, separable</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Figure 25.2 — a family that we do *not* want to call smooth, next to one that
 * we do. Re-roll the "horrible" family and watch the fibre change with no
 * continuity whatsoever.
 */
export function HorribleFamilyWidget() {
  const [mode, setMode] = useState<'horrible' | 'fibration' | 'jump'>('horrible')
  const [seed, setSeed] = useState(3)
  const [t, setT] = useState(0.5)

  const rnd = (i: number, s: number) => {
    const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453
    return v - Math.floor(v)
  }
  const N = 26
  const base = (x: number) => 0.16 + 0.05 * Math.sin(3.1 * x + 0.4) - 0.02 * x
  const seg = (i: number): [number, number] => {
    const x = i / (N - 1)
    if (mode === 'fibration') return [0.48, 0.86]
    if (mode === 'jump') return Math.abs(x - 0.5) < 0.02 ? [0.48, 0.86] : [0.66, 0.68]
    const lo = 0.44 + 0.16 * rnd(i, seed)
    const hi = lo + 0.16 + 0.26 * rnd(i + 50, seed)
    return [lo, hi]
  }
  const near = Math.round(t * (N - 1))
  const fibre =
    mode === 'fibration' ? 'the same variety, always'
      : mode === 'jump' ? (Math.abs(t - 0.5) < 0.03 ? 'a whole line' : 'a single point')
        : 'a brand-new variety'
  const flat = mode === 'fibration'

  return (
    <WidgetFrame
      title="Why flatness has to be in the definition"
      onReset={() => { setMode('horrible'); setSeed(3); setT(0.5) }}
      caption={
        <>
          Every fibre here is a perfectly good smooth variety, so &ldquo;locally finitely presented
          with smooth fibres&rdquo; is satisfied by all three pictures. Only flatness rules out the
          first two: it is the hypothesis that makes the fibres vary <em>continuously</em>.
        </>
      }
    >
      <Row>
        <Choice
          label="family"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'horrible', label: 'a different variety over each point' },
            { value: 'jump', label: 'dimension jumps once' },
            { value: 'fibration', label: 'an honest fibration' },
          ]}
        />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        {mode === 'horrible' && <Slider label="re-roll" value={seed} onChange={setSeed} min={0} max={20} />}
      </Row>
      <Row>
        <Readout label="fibre over t" value={fibre} />
        <Readout label="flat" value={flat ? 'yes' : 'no'} />
        <Readout label="smooth morphism" value={flat ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-0.08, 1.08]} yDomain={[0, 1]} height={250}>
        {Array.from({ length: N }, (_, i) => {
          const x = i / (N - 1)
          const [lo, hi] = seg(i)
          return (
            <Seg
              key={i}
              from={[x, lo]}
              to={[x, hi]}
              stroke={i === near ? '#b91c1c' : '#1c1917'}
              width={i === near ? 2.6 : 1.4}
            />
          )
        })}
        <Seg from={[0.5, 0.4]} to={[0.5, 0.24]} arrow stroke="#1c1917" width={1.6} />
        <Curve f={base} stroke="#1c1917" width={1.8} />
        <Dot x={t} y={base(t)} r={4} fill="#b91c1c" label="t" />
        <Note x={-0.05} y={0.06}>Y</Note>
        <Note x={-0.05} y={0.92}>X</Note>
      </Plot>
    </WidgetFrame>
  )
}

type DefRow = {
  label: string
  lfp: boolean
  flat: boolean
  omega: string
  omegaOK: 'smooth' | 'etale' | 'no'
  verdict: string
}

/** §25.1.5 — run the three "desired" conditions against a shelf of examples. */
export function DesiredDefinitionsWidget() {
  const rows: Record<string, DefRow> = {
    an: {
      label: 'A^n_Y → Y',
      lfp: true, flat: true, omega: 'free of rank n', omegaOK: 'smooth',
      verdict: 'smooth of relative dimension n',
    },
    sq: {
      label: 'Spec C[y] → Spec C[x], x ↦ y²',
      lfp: true, flat: true, omega: 'C[y] dy / (2y dy) ≠ 0', omegaOK: 'no',
      verdict: 'flat and finitely presented, but ramified at the origin',
    },
    sqinv: {
      label: 'Spec C[y, y⁻¹] → Spec C[x], x ↦ y²',
      lfp: true, flat: true, omega: '0', omegaOK: 'etale',
      verdict: 'étale',
    },
    eps: {
      label: 'Spec k → Spec k[ε]/(ε²)',
      lfp: true, flat: false, omega: '0', omegaOK: 'etale',
      verdict: 'not flat, so not smooth — and not surjective on tangent spaces',
    },
    fat: {
      label: 'Spec k[x]/(x²) → Spec k',
      lfp: true, flat: true, omega: 'k[x]/(x²) dx / (2x dx) ≠ 0', omegaOK: 'no',
      verdict: 'the fibre is not a smooth variety',
    },
    frob: {
      label: 'Spec F_p(t) → Spec F_p(t^p)',
      lfp: true, flat: true, omega: 'F_p(t) dt ≠ 0', omegaOK: 'no',
      verdict: 'a purely inseparable extension: not étale',
    },
    disj: {
      label: '⊔_{z ∈ C} Spec C → A¹_C',
      lfp: false, flat: true, omega: '0', omegaOK: 'etale',
      verdict: 'unramified, but not locally of finite presentation. Such is life.',
    },
  }
  const [k, setK] = useState('an')
  const row = rows[k]

  return (
    <WidgetFrame
      title="Desired Alternate Definitions 25.1.5, tested"
      onReset={() => setK('an')}
      caption={
        <>
          Conditions (i), (ii), (iii) of <M>{String.raw`\S25.1.5`}</M> are independent: each example
          fails a different one. Theorem 25.2.2 says that when all three hold you really do have
          Definition 12.6.2&rsquo;s notion of smoothness.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={Object.entries(rows).map(([key, v]) => ({ value: key, label: v.label }))}
        />
      </Row>
      <Row>
        <Readout label="(i) locally f.p." value={row.lfp ? '✓' : '✗'} />
        <Readout label="(ii) flat" value={row.flat ? '✓' : '✗'} />
        <Readout label="(iii) Ω" value={row.omega} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">{row.verdict}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 25.2 -- */

/** The cycle of implications that constitutes the proof of Theorem 25.2.2. */
export function TheoremCycleWidget() {
  const [step, setStep] = useState('i-ii')
  const why: Record<string, string> = {
    'i-ii': 'Local finite presentation is clear from §12.6.2; flatness is Exercise 25.2.A; and the sheaf of relative differentials is locally free of rank n by Exercise 21.2.Q.',
    'ii-iii': 'The hypotheses of (ii) survive base change, so we may assume Y = Spec k. Then X is smooth by the equivalent Definition 21.3.1.',
    'iii-iv': 'Exercise 12.2.G: smoothness over a field is preserved by field extension, so the geometric fibres are smooth too.',
    'iv-i': 'The main part of the argument (§25.2.4): choose f₁, …, f_r in I cutting out the Zariski tangent space of the geometric fibre at p̄, and use flatness twice (via §24.3.2) plus Nakayama to show that I = (f₁, …, f_r) near p.',
  }
  return (
    <WidgetFrame
      title="Theorem 25.2.2 is a four-cycle"
      onReset={() => setStep('i-ii')}
      caption={
        <>
          Only one of the four arrows is hard. Everything before <M>{String.raw`\S25.2.4`}</M> is
          consequences of the theorem; the section&rsquo;s real work is{' '}
          <em>(iv) implies (i)</em>.
        </>
      }
    >
      <Row>
        <Choice
          value={step}
          onChange={setStep}
          options={[
            { value: 'i-ii', label: '(i) ⇒ (ii)' },
            { value: 'ii-iii', label: '(ii) ⇒ (iii)' },
            { value: 'iii-iv', label: '(iii) ⇒ (iv)' },
            { value: 'iv-i', label: '(iv) ⇒ (i)' },
          ]}
        />
      </Row>
      <Diagram
        cell={[150, 78]}
        nodes={[
          { id: 'i', at: [0, 0], label: '(i) smooth' },
          { id: 'ii', at: [1, 0], label: '(ii) flat + Ω free' },
          { id: 'iii', at: [1, 1], label: '(iii) smooth fibres' },
          { id: 'iv', at: [0, 1], label: '(iv) smooth geom. fibres' },
        ]}
        arrows={[
          { from: 'i', to: 'ii', dash: step !== 'i-ii' },
          { from: 'ii', to: 'iii', dash: step !== 'ii-iii' },
          { from: 'iii', to: 'iv', dash: step !== 'iii-iv' },
          { from: 'iv', to: 'i', dash: step !== 'iv-i' },
        ]}
      />
      <p className="mt-1 text-[13px] text-stone-700">{why[step]}</p>
    </WidgetFrame>
  )
}

/** Exercise 25.2.C — what an étale fibre looks like, before and after base change. */
export function EtaleFibreWidget() {
  const [ex, setEx] = useState('sep')
  const [geom, setGeom] = useState(false)
  const data: Record<string, {
    label: string; deg: number; sep: boolean; red: boolean; pts: number; gpts: number; note: string
  }> = {
    split: {
      label: 'Spec Q[x]/(x²−1) → Spec Q',
      deg: 2, sep: true, red: true, pts: 2, gpts: 2,
      note: 'Two copies of Spec Q; after base change to Q̄ still two reduced points. Étale.',
    },
    sep: {
      label: 'Spec Q[x]/(x²−2) → Spec Q',
      deg: 2, sep: true, red: true, pts: 1, gpts: 2,
      note: 'One point with residue field Q(√2), a finite separable extension. It splits into two reduced points over Q̄. Étale.',
    },
    insep: {
      label: 'Spec F_p(t)[x]/(x^p−t) → Spec F_p(t)',
      deg: 5, sep: false, red: true, pts: 1, gpts: 1,
      note: 'One point, residue field purely inseparable of degree p. Over the algebraic closure it becomes a single point of multiplicity p — not a disjoint union of copies of q̄. Not étale.',
    },
    fat: {
      label: 'Spec Q[x]/(x²) → Spec Q',
      deg: 2, sep: true, red: false, pts: 1, gpts: 1,
      note: 'The fibre is not even reduced, so it is not Spec of a field. Not étale.',
    },
  }
  const d = data[ex]
  const shown = geom ? d.gpts : d.pts
  const pts = Array.from({ length: shown }, (_, i) => ({
    at: shown === 1 ? 0.5 : 0.28 + (0.44 * i) / (shown - 1),
    label: geom ? 'q̄' : 'Spec K',
    kind: (d.red ? 'closed' : 'fuzzy') as 'closed' | 'fuzzy',
  }))

  return (
    <WidgetFrame
      title="Fibres of an étale morphism"
      onReset={() => { setEx('sep'); setGeom(false) }}
      caption={
        <>
          Exercise 25.2.C(d) and (e) are two views of the same picture: over{' '}
          <M>{String.raw`q`}</M> the fibre is a disjoint union of{' '}
          <M>{String.raw`\Spec K`}</M> for finite <em>separable</em> <M>{String.raw`K/\kappa(q)`}</M>;
          over a geometric point <M>{String.raw`\overline q`}</M> it is a disjoint union of copies of{' '}
          <M>{String.raw`\overline q`}</M>. Separability is exactly what makes the second picture
          have the right number of points; non-reducedness is what makes it fail entirely.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={Object.entries(data).map(([k, v]) => ({ value: k, label: v.label }))}
        />
      </Row>
      <Row>
        <Toggle label="base change to the algebraic closure" value={geom} onChange={setGeom} />
        <Readout label="degree of fibre" value={d.deg} />
        <Readout label="reduced" value={d.red ? 'yes' : 'no'} />
        <Readout label="separable" value={d.sep ? 'yes' : 'no'} />
        <Readout label="étale" value={d.sep && d.red ? 'yes' : 'no'} />
      </Row>
      <NumberLine points={pts} label={geom ? 'π⁻¹(q̄)' : 'π⁻¹(q)'} />
      <p className="mt-1 text-[13px] text-stone-700">{d.note}</p>
    </WidgetFrame>
  )
}

/**
 * The observation of §24.3.2 that gets used twice in the proof of Theorem 25.2.2:
 * for a *flat* closed subscheme, pulling back the ideal and taking the ideal of
 * the pullback agree. Break flatness and they part company.
 */
export function FlatPullbackWidget() {
  const [flat, setFlat] = useState(false)
  const [t, setT] = useState(0.7)
  const zero = Math.abs(t) < 0.02
  const idealPull = flat ? '(x)' : zero ? '(0)' : '(x)'
  const idealFibre = flat ? '(x)' : zero ? '(0)' : '(x)'
  const fibre = flat ? 'one point' : zero ? 'the whole line' : 'one point'

  return (
    <WidgetFrame
      title="§24.3.2: pulling back the ideal, versus the ideal of the pullback"
      onReset={() => { setFlat(false); setT(0.7) }}
      caption={
        <>
          Take <M>{String.raw`B = k[t]`}</M> inside{' '}
          <M>{String.raw`\A^1_B = \Spec k[t,x]`}</M>. The closed subscheme cut out by{' '}
          <M>{String.raw`I = (tx)`}</M> is <em>not</em> flat over <M>{String.raw`B`}</M>: its fibre
          jumps from a point to a line at <M>{String.raw`t = 0`}</M>, and there{' '}
          <M>{String.raw`I \otimes_B \kappa(0) = (0)`}</M> while the ideal of the fibre is also{' '}
          <M>{String.raw`(0)`}</M> — but the <em>subscheme</em> has changed dimension. Switching to{' '}
          <M>{String.raw`I = (x)`}</M> makes the family flat and every fibre a single reduced point.
          This is exactly the identification the proof of Theorem 25.2.2 uses to write{' '}
          <M>{String.raw`I_{\overline k} = I \otimes_B \overline k`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label="subscheme"
          value={flat ? 'flat' : 'bad'}
          onChange={(v) => setFlat(v === 'flat')}
          options={[
            { value: 'bad', label: 'V(tx) — not flat' },
            { value: 'flat', label: 'V(x) — flat' },
          ]}
        />
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.4} max={1.4} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="I ⊗ κ(t)" value={idealPull} />
        <Readout label="ideal of fibre" value={idealFibre} />
        <Readout label="fibre" value={fibre} />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.6, 1.6]} height={240}>
        <Axes xLabel="t" yLabel="x" grid />
        <Seg from={[-1.55, 0]} to={[1.55, 0]} stroke="#7c3aed" width={3} />
        {!flat && <Seg from={[0, -1.55]} to={[0, 1.55]} stroke="#7c3aed" width={3} />}
        <Seg from={[t, -1.55]} to={[t, 1.55]} dash="4 3" stroke="#b91c1c" width={1.4} />
        {zero && !flat
          ? <Note x={0.1} y={1.2}>the whole fibre lies in the subscheme</Note>
          : <Dot x={t} y={0} r={5} fill="#b91c1c" />}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * §25.2.6 — the lifting criterion, run over the square-zero thickening
 * Spec k ⊂ Spec k[ε]/(ε²) of a point of the base.
 */
export function LiftingCriterionWidget() {
  const [ex, setEx] = useState('par')
  const [t0, setT0] = useState(1)
  const [branch, setBranch] = useState(1)
  const [b, setB] = useState(0)

  const curves: Record<string, {
    label: string
    roots: (t: number) => number[]
    fx: (t: number, x: number) => number
    ft: (t: number, x: number) => number
    param: { x: (s: number) => number; y: (s: number) => number; s0: number; s1: number }
  }> = {
    par: {
      label: 'x² − t',
      roots: (t) => (t >= 0 ? [Math.sqrt(t), -Math.sqrt(t)] : []),
      fx: (_t, x) => 2 * x,
      ft: () => -1,
      param: { x: (s) => s * s, y: (s) => s, s0: -1.6, s1: 1.6 },
    },
    cub: {
      label: 'x³ − t',
      roots: (t) => [Math.cbrt(t)],
      fx: (_t, x) => 3 * x * x,
      ft: () => -1,
      param: { x: (s) => s * s * s, y: (s) => s, s0: -1.4, s1: 1.4 },
    },
    node: {
      label: 'x² − t²',
      roots: (t) => [t, -t],
      fx: (_t, x) => 2 * x,
      ft: (t) => -2 * t,
      param: { x: (s) => s, y: (s) => s, s0: -1.6, s1: 1.6 },
    },
    sec: {
      label: 'x − t²',
      roots: (t) => [t * t],
      fx: () => 1,
      ft: (t) => -2 * t,
      param: { x: (s) => s, y: (s) => s * s, s0: -1.6, s1: 1.6 },
    },
  }
  const c = curves[ex]
  const rs = c.roots(t0)
  const a = rs.length ? rs[Math.min(branch, rs.length - 1)] : 0
  const fx = rs.length ? c.fx(t0, a) : 0
  const ft = rs.length ? c.ft(t0, a) : 0
  const lifts = !rs.length ? '—' : Math.abs(fx) > 1e-9 ? 'exactly one' : Math.abs(ft) > 1e-9 ? 'none' : 'a whole line of them'
  const verdict = !rs.length ? 'no point in this fibre'
    : Math.abs(fx) > 1e-9 ? 'bijective here: formally étale'
      : Math.abs(ft) > 1e-9 ? 'not surjective: not formally smooth'
        : 'surjective but not injective: formally smooth, not formally unramified'

  return (
    <WidgetFrame
      title="Solving the lifting problem by hand"
      onReset={() => { setEx('par'); setT0(1); setBranch(1); setB(0) }}
      caption={
        <>
          Take <M>{String.raw`Y = \Spec k[t]`}</M>,{' '}
          <M>{String.raw`X = \Spec k[t,x]/(f)`}</M>,{' '}
          <M>{String.raw`Z = \Spec k[\epsilon]/(\epsilon^2)`}</M> mapping to{' '}
          <M>{String.raw`Y`}</M> by <M>{String.raw`t \mapsto t_0 + \epsilon`}</M>, and{' '}
          <M>{String.raw`Z_0 = \Spec k`}</M> its square-zero subscheme. A lift{' '}
          <M>{String.raw`x \mapsto a + b\epsilon`}</M> exists exactly when{' '}
          <M>{String.raw`f_t + f_x\, b = 0`}</M>. Unique lift = étale; no lift = not smooth;
          a line of lifts = smooth but not unramified. That is Definition 25.2.6, in coordinates.
        </>
      }
    >
      <Row>
        <Choice
          label="f"
          value={ex}
          onChange={setEx}
          options={Object.entries(curves).map(([k, v]) => ({ value: k, label: v.label }))}
        />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`t_0`}</M>} value={t0} onChange={setT0} min={-1.5} max={1.5} step={0.02} format={(v) => v.toFixed(2)} />
        {rs.length > 1 && <Stepper label="branch" value={branch} onChange={setBranch} min={0} max={rs.length - 1} />}
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="f_x(t₀,a)" value={rs.length ? fx.toFixed(2) : '—'} />
        <Readout label="f_t(t₀,a)" value={rs.length ? ft.toFixed(2) : '—'} />
        <Readout label="lifts" value={lifts} />
      </Row>
      <Plot xDomain={[-1.7, 1.7]} yDomain={[-1.7, 1.7]} height={240}>
        <Axes xLabel="t" yLabel="x" />
        <ParamCurve x={c.param.x} y={c.param.y} t0={c.param.s0} t1={c.param.s1} stroke="#7c3aed" />
        {ex === 'node' && <ParamCurve x={(s) => s} y={(s) => -s} t0={-1.6} t1={1.6} stroke="#7c3aed" />}
        <Seg from={[t0, -1.65]} to={[t0, 1.65]} dash="4 3" stroke="#a8a29e" />
        {rs.length > 0 && (
          <>
            <Dot x={t0} y={a} r={4.5} fill="#b91c1c" label="(t₀, a)" />
            <Seg from={[t0, a]} to={[t0 + 0.35, a + 0.35 * b]} arrow stroke="#0f766e" width={2} />
          </>
        )}
      </Plot>
      <Diagram
        cell={[130, 70]}
        nodes={[
          { id: 'z0', at: [0, 0], label: 'Z₀' },
          { id: 'x', at: [1, 0], label: 'X' },
          { id: 'z', at: [0, 1], label: 'Z' },
          { id: 'y', at: [1, 1], label: 'Y' },
        ]}
        arrows={[
          { from: 'z0', to: 'x' },
          { from: 'z0', to: 'z', label: 'nilpotent ideal' },
          { from: 'z', to: 'y' },
          { from: 'x', to: 'y', label: 'π' },
          { from: 'z', to: 'x', label: '?', dash: true },
        ]}
      />
      <p className="mt-1 text-[13px] text-stone-700">{verdict}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ 25.3 -- */

/** Theorem 25.3.1 and Example 25.3.2 — and why characteristic 0 is essential. */
export function GenericSmoothnessWidget() {
  const [ex, setEx] = useState('sq')
  const [t, setT] = useState(0.8)
  const [p, setP] = useState(3)

  if (ex === 'frob') {
    return (
      <WidgetFrame
        title="Generic smoothness, and its characteristic-p failure"
        onReset={() => { setEx('sq'); setT(0.8); setP(3) }}
        caption={
          <>
            For <M>{String.raw`u \mapsto t^p`}</M> the derivative is identically{' '}
            <M>{String.raw`p\,t^{p-1} = 0`}</M>, so <M>{String.raw`\Omega_{X/Y}`}</M> has rank{' '}
            <M>{String.raw`1`}</M> at <em>every</em> point although{' '}
            <M>{String.raw`\dim X - \dim Y = 0`}</M>. There is no dense open set on which the map is
            smooth: Theorem 25.3.1 really does need <M>{String.raw`\operatorname{char} k = 0`}</M>.
          </>
        }
      >
        <Row>
          <Choice
            label="π"
            value={ex}
            onChange={setEx}
            options={[
              { value: 'sq', label: 't ↦ t²' },
              { value: 'cub', label: 't ↦ t³ − t' },
              { value: 'frob', label: 'u ↦ t^p (char p)' },
            ]}
          />
          <Stepper label="p" value={p} onChange={setP} min={2} max={7} />
        </Row>
        <Row>
          <Readout label="derivative" value="≡ 0" />
          <Readout label="rank Ω" value={1} />
          <Readout label="good locus" value="empty" />
        </Row>
        <NumberLine
          points={Array.from({ length: 9 }, (_, i) => ({ at: 0.08 + (0.84 * i) / 8, kind: 'fuzzy' as const }))}
          label="A¹_k = Spec k[t] — every point is a bad point"
        />
      </WidgetFrame>
    )
  }

  const f = ex === 'sq' ? (x: number) => x * x : (x: number) => x * x * x - x
  const df = ex === 'sq' ? (x: number) => 2 * x : (x: number) => 3 * x * x - 1
  const bad = ex === 'sq' ? [0] : [-Math.sqrt(1 / 3), Math.sqrt(1 / 3)]
  const good = Math.abs(df(t)) > 1e-6

  return (
    <WidgetFrame
      title="Generic smoothness, and its characteristic-p failure"
      onReset={() => { setEx('sq'); setT(0.8); setP(3) }}
      caption={
        <>
          For <M>{String.raw`\pi \colon \A^1_k \to \A^1_k`}</M> given by a polynomial{' '}
          <M>{String.raw`u \mapsto \pi(t)`}</M>, the sheaf{' '}
          <M>{String.raw`\Omega_{X/Y}`}</M> is <M>{String.raw`k[t]\,dt/(\pi'(t)\,dt)`}</M>: it has
          rank <M>{String.raw`0`}</M> — the right rank for{' '}
          <M>{String.raw`\dim X - \dim Y = 0`}</M> — away from the finitely many zeros of{' '}
          <M>{String.raw`\pi'`}</M>. That finite bad set is closed, so the good set is dense and
          open, exactly as Theorem 25.3.1 asserts.
        </>
      }
    >
      <Row>
        <Choice
          label="π"
          value={ex}
          onChange={setEx}
          options={[
            { value: 'sq', label: 't ↦ t²' },
            { value: 'cub', label: 't ↦ t³ − t' },
            { value: 'frob', label: 'u ↦ t^p (char p)' },
          ]}
        />
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.6} max={1.6} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="π′(t)" value={df(t).toFixed(2)} />
        <Readout label="rank Ω at t" value={good ? 0 : 1} />
        <Readout label="smooth at t" value={good ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-1.7, 1.7]} yDomain={[-1.7, 1.7]} height={240}>
        <Axes xLabel="t" yLabel="u" grid />
        <Curve f={f} stroke="#7c3aed" />
        {bad.map((x, i) => <Dot key={i} x={x} y={f(x)} r={5} fill="#b91c1c" hollow />)}
        <Dot x={t} y={f(t)} r={4.5} fill="#0f766e" />
        <Seg from={[t - 0.4, f(t) - 0.4 * df(t)]} to={[t + 0.4, f(t) + 0.4 * df(t)]} stroke="#0f766e" width={1.6} />
      </Plot>
    </WidgetFrame>
  )
}

/** The bad loci X_r of §25.3.3, and the bound dim π(X_r) ≤ r of Lemma 25.3.4. */
export function BadLocusWidget() {
  const [ex, setEx] = useState<'a' | 'b'>('b')
  const [r, setR] = useState(1)

  // (a) (x,y) ↦ (x², y):  rank ≤ 1 on x = 0.
  // (b) (x,y) ↦ (x², y³): rank ≤ 1 on x = 0 or y = 0; rank ≤ 0 at the origin.
  const desc = ex === 'a'
    ? { map: '(x, y) ↦ (x², y)', sets: ['∅', 'the line x = 0', 'all of X'], dims: [-1, 1, 2], img: ['∅', 'the line x = 0', 'all of Y'], idims: [-1, 1, 2] }
    : { map: '(x, y) ↦ (x², y³)', sets: ['the origin', 'the two axes', 'all of X'], dims: [0, 1, 2], img: ['the origin', 'the two axes', 'all of Y'], idims: [0, 1, 2] }

  return (
    <WidgetFrame
      title="X_r, and dim π(X_r) ≤ r"
      onReset={() => { setEx('b'); setR(1) }}
      caption={
        <>
          <M>{String.raw`X_r`}</M> is where the cotangent map{' '}
          <M>{String.raw`\pi^*\Omega_{Y/k} \to \Omega_{X/k}`}</M> has rank at most{' '}
          <M>{String.raw`r`}</M>; Exercise 25.3.A says it is closed (it is cut out by the{' '}
          <M>{String.raw`(r+1) \times (r+1)`}</M> minors of the Jacobian). Lemma 25.3.4 says its
          image can only be <M>{String.raw`r`}</M>-dimensional — which is what lets us throw{' '}
          <M>{String.raw`\pi(X_{n-1})`}</M> away from an <M>{String.raw`n`}</M>-dimensional{' '}
          <M>{String.raw`Y`}</M> and still have a dense open set left.
        </>
      }
    >
      <Row>
        <Choice
          label="π"
          value={ex}
          onChange={setEx}
          options={[
            { value: 'a', label: '(x, y) ↦ (x², y)' },
            { value: 'b', label: '(x, y) ↦ (x², y³)' },
          ]}
        />
        <Stepper label="r" value={r} onChange={setR} min={0} max={2} />
      </Row>
      <Row>
        <Readout label="X_r" value={desc.sets[r]} />
        <Readout label="dim π(X_r)" value={desc.idims[r] < 0 ? '—' : desc.idims[r]} />
        <Readout label="≤ r ?" value={desc.idims[r] <= r ? '✓' : '✗'} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={230}>
        <Axes xLabel="x" yLabel="y" grid />
        {r >= 2 && <Note x={-2.0} y={1.9}>X₂ = all of X</Note>}
        {ex === 'a' && r >= 1 && <Seg from={[0, -2.1]} to={[0, 2.1]} stroke="#b91c1c" width={3.4} />}
        {ex === 'b' && r >= 1 && (
          <>
            <Seg from={[0, -2.1]} to={[0, 2.1]} stroke="#b91c1c" width={3.4} />
            <Seg from={[-2.1, 0]} to={[2.1, 0]} stroke="#b91c1c" width={3.4} />
          </>
        )}
        {ex === 'b' && r >= 0 && <Dot x={0} y={0} r={6} fill="#b91c1c" />}
        <Note x={-2.0} y={-2.0}>source X = A²</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Kleiman-Bertini 25.3.7: a general translate meets the other subvariety transversely. */
export function KleimanBertiniWidget() {
  const [s, setS] = useState(0.3)
  const [show, setShow] = useState(true)
  const tangent = Math.abs(Math.abs(s) - 1) < 0.02
  const npts = Math.abs(s) < 1 - 1e-9 ? 2 : tangent ? 1 : 0
  const half = Math.sqrt(Math.max(0, 1 - s * s))

  return (
    <WidgetFrame
      title="A general translate meets Z transversely"
      onReset={() => { setS(0.3); setShow(true) }}
      caption={
        <>
          Here <M>{String.raw`X = \A^2`}</M>, <M>{String.raw`G`}</M> is its group of translations
          (acting transitively, so <M>{String.raw`X`}</M> is a homogeneous space),{' '}
          <M>{String.raw`Z`}</M> is the circle and <M>{String.raw`Y`}</M> is a line. Then{' '}
          <M>{String.raw`\dim Y + \dim Z - \dim X = 1 + 1 - 2 = 0`}</M>, so{' '}
          <M>{String.raw`Y \times_X Z`}</M> should be smooth of dimension{' '}
          <M>{String.raw`0`}</M> — a finite set of reduced points. That fails exactly at the two
          tangential translates <M>{String.raw`\sigma = \pm 1`}</M>, a closed subset of{' '}
          <M>{String.raw`G`}</M>; its complement is the nonempty open{' '}
          <M>{String.raw`V \subset G`}</M> of the theorem. (Note that the empty intersection is
          also &ldquo;smooth of dimension 0&rdquo;.)
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\sigma`}</M>} value={s} onChange={setS} min={-1.8} max={1.8} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="show Y before translation" value={show} onChange={setShow} />
      </Row>
      <Row>
        <Readout label="|σ ⋅ Y ∩ Z|" value={npts} />
        <Readout label="transverse" value={tangent ? 'no' : 'yes'} />
        <Readout label="σ ∈ V" value={tangent ? 'no' : 'yes'} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.0, 2.0]} height={240}>
        <Axes grid />
        <ParamCurve x={(u) => Math.cos(u)} y={(u) => Math.sin(u)} t0={0} t1={2 * Math.PI} closed stroke="#7c3aed" width={2.2} />
        {show && <Seg from={[-2.1, 0]} to={[2.1, 0]} stroke="#d6d3d1" dash="4 3" />}
        <Seg from={[-2.1, s]} to={[2.1, s]} stroke="#0f766e" width={2.2} />
        {npts === 2 && (
          <>
            <Dot x={half} y={s} r={5} fill="#b91c1c" />
            <Dot x={-half} y={s} r={5} fill="#b91c1c" />
          </>
        )}
        {npts === 1 && <Dot x={0} y={s} r={7} fill="#b91c1c" />}
        <Note x={-2.05} y={1.7}>Z</Note>
        <Note x={1.5} y={s + 0.12}>σ · Y</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * The closing counterexample: the linear series {pQ : Q ∈ P¹} in characteristic p,
 * whose every member is non-reduced.
 */
export function PQSeriesWidget() {
  const [p, setP] = useState(3)
  const [q, setQ] = useState(0.5)
  const [charZero, setCharZero] = useState(false)
  const mult = charZero ? 1 : p

  return (
    <WidgetFrame
      title="{pQ : Q ∈ P¹} — a base-point-free series with no reduced member"
      onReset={() => { setP(3); setQ(0.5); setCharZero(false) }}
      caption={
        <>
          In characteristic <M>{String.raw`p`}</M> the map{' '}
          <M>{String.raw`Q \mapsto pQ`}</M> is a morphism{' '}
          <M>{String.raw`\P^1 \to \P^1`}</M> (it is the Frobenius), so{' '}
          <M>{String.raw`\{pQ : Q \in \P^1\}`}</M> is a one-dimensional base-point-free linear
          series — and <em>every</em> member is <M>{String.raw`p`}</M> times a point, hence never
          reduced. That is why Exercise 25.3.D needs characteristic{' '}
          <M>{String.raw`0`}</M>; it is essentially Example 25.3.2 again.
        </>
      }
    >
      <Row>
        <Toggle label="pretend we are in characteristic 0" value={charZero} onChange={setCharZero} />
        {!charZero && <Stepper label="p" value={p} onChange={setP} min={2} max={7} />}
        <Slider label={<M>{String.raw`Q`}</M>} value={q} onChange={setQ} min={0.08} max={0.92} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="divisor" value={charZero ? 'Q' : `${p}·Q`} />
        <Readout label="multiplicity" value={mult} />
        <Readout label="reduced" value={mult === 1 ? 'yes' : 'no'} />
      </Row>
      <NumberLine
        points={[{ at: q, kind: mult === 1 ? 'closed' : 'fuzzy', label: mult === 1 ? 'Q' : `${mult}Q` }]}
        label="P¹"
        generic={mult === 1 ? 'a reduced member' : 'never reduced'}
      />
    </WidgetFrame>
  )
}
