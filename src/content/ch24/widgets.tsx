/**
 * Interactive machinery for Chapter 24 (Flatness).
 *
 * Every widget is self-contained, deterministic, free of timers and network,
 * and lives behind a collapsed <Expand> panel, so a reader going straight down
 * the page sees exactly the book.
 */
import { useState } from 'react'
import {
  M, MD,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, NumberLine, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/** A cheap axonometric projection, for the pictures in A^3. */
const proj = (x: number, y: number, z: number): [number, number] => [x - 0.55 * y, z - 0.34 * y]

function Verdict({ ok, yes, no }: { ok: boolean; yes: string; no: string }) {
  return (
    <p
      className={`mt-2 rounded px-2 py-1 text-[13px] ${
        ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
      }`}
    >
      {ok ? yes : no}
    </p>
  )
}

/** A tiny grouped bar chart, used for h^0/h^1/χ and for fiber dimensions. */
function Bars({
  groups, height = 150, max, unit = '',
}: {
  groups: { label: string; bars: { name: string; value: number; color: string }[] }[]
  height?: number
  max?: number
  unit?: string
}) {
  const W = 460
  const padL = 26, padB = 30, padT = 14
  const top = Math.max(1, max ?? Math.max(...groups.flatMap((g) => g.bars.map((b) => b.value))))
  const slot = (W - padL - 10) / groups.length
  const bw = Math.max(6, (slot - 14) / Math.max(1, groups[0]?.bars.length ?? 1))
  const y = (v: number) => height - padB - (v / top) * (height - padB - padT)
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
      <line x1={padL} y1={height - padB} x2={W - 6} y2={height - padB} stroke="#78716c" strokeWidth={1} />
      {groups.map((g, gi) =>
        g.bars.map((b, bi) => (
          <g key={`${g.label}-${b.name}`}>
            <rect
              x={padL + gi * slot + 7 + bi * bw}
              y={y(b.value)}
              width={bw - 2}
              height={Math.max(0, height - padB - y(b.value))}
              fill={b.color}
              opacity={0.85}
            />
            <text
              x={padL + gi * slot + 7 + bi * bw + (bw - 2) / 2}
              y={y(b.value) - 3}
              fontSize={9}
              textAnchor="middle"
              fill="#44403c"
            >
              {b.value}
              {unit}
            </text>
          </g>
        )),
      )}
      {groups.map((g, gi) => (
        <text
          key={g.label}
          x={padL + gi * slot + slot / 2}
          y={height - padB + 13}
          fontSize={9.5}
          textAnchor="middle"
          fill="#57534e"
        >
          {g.label}
        </text>
      ))}
    </svg>
  )
}

/* ================================================================== §24.1 == */

/** The outline of the chapter, as laid out in §24.1.1. */
export function ChapterMapWidget() {
  const [sec, setSec] = useState('24.2')
  const blurb: Record<string, string> = {
    '24.2': 'the easier facts, which are algebraic in nature',
    '24.3': 'Tor is used to understand flatness — meant to be read together with §24.4',
    '24.4': 'ideal-theoretic criteria for flatness, built on the Tor insights of §24.3',
    '24.5': 'topological aspects — relatively free-standing, and readable right after §24.2',
    '24.6': 'local criteria for flatness: the hardest section, profitably postponed',
    '24.7': 'the Euler characteristic is constant in flat families, and its many consequences',
  }
  const hard = ['24.6']
  return (
    <WidgetFrame
      title="Outline of Chapter 24"
      onReset={() => setSec('24.2')}
      caption={
        <>
          The solid arrows are the dependences Vakil flags: <M>{String.raw`\S24.3`}</M> and{' '}
          <M>{String.raw`\S24.4`}</M> are a single unit, <M>{String.raw`\S24.6`}</M> refines them,
          and <M>{String.raw`\S24.5`}</M> hangs off <M>{String.raw`\S24.2`}</M> alone.
        </>
      }
    >
      <Row>
        <Choice
          value={sec}
          onChange={setSec}
          options={Object.keys(blurb).map((k) => ({ value: k, label: k }))}
        />
        <Readout label="difficulty" value={hard.includes(sec) ? 'harder' : 'ordinary'} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">{blurb[sec]}</p>
      <Diagram
        cell={[96, 68]}
        nodes={[
          { id: 'a', at: [0, 0], label: '24.2' },
          { id: 'b', at: [1, 0], label: '24.3' },
          { id: 'c', at: [2, 0], label: '24.4' },
          { id: 'd', at: [3, 0], label: '24.7' },
          { id: 'e', at: [0, 1], label: '24.5' },
          { id: 'f', at: [2, 1], label: '24.6' },
        ]}
        arrows={[
          { from: 'a', to: 'b' },
          { from: 'b', to: 'c' },
          { from: 'c', to: 'd' },
          { from: 'a', to: 'e' },
          { from: 'c', to: 'f' },
        ]}
      />
    </WidgetFrame>
  )
}

/** Figure 24.1: the family y^2 = x^3 + x^2 + tx over A^1_k = Spec k[t]. */
export function NodalDegenerationWidget() {
  const [t, setT] = useState(0.18)
  const cubic = (x: number) => x * x * x + x * x + t * x
  const up = (x: number) => { const v = cubic(x); return v >= 0 ? Math.sqrt(v) : NaN }
  const dn = (x: number) => { const v = cubic(x); return v >= 0 ? -Math.sqrt(v) : NaN }
  // y^2 = x(x^2 + x + t): the fiber is singular exactly when the cubic has a repeated root.
  const nodal = Math.abs(t) < 0.004
  const disc = 1 - 4 * t
  return (
    <WidgetFrame
      title="A flat family degenerating to a nodal curve"
      onReset={() => setT(0.18)}
      caption={
        <>
          Slide <M>{String.raw`t`}</M> to <M>{String.raw`0`}</M>. The oval and the branch collide,
          the curve acquires a node, and its (underlying analytic) topology changes — but nothing
          numerical does: the arithmetic genus of every fiber, node or no node, is{' '}
          <M>{String.raw`1`}</M>. That constancy is exactly what Theorem 24.7.1 will deliver, and it
          is the whole reason degeneration arguments work.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-0.3} max={0.3} step={0.002} format={(v) => v.toFixed(3)} />
        <Readout label="fiber" value={nodal ? 'nodal' : 'smooth'} />
        <Readout label="arithmetic genus" value="1" />
      </Row>
      <Plot xDomain={[-1.45, 0.75]} yDomain={[-1.0, 1.0]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={up} stroke="#7c3aed" />
        <Curve f={dn} stroke="#7c3aed" />
        {nodal && <Dot x={0} y={0} r={4} fill="#be123c" label="node" />}
        <Note x={-1.4} y={0.85}>{`y² = x³ + x² + ${t.toFixed(2)}x`}</Note>
      </Plot>
      <NumberLine
        label={<>A¹ₖ = Spec k[t]</>}
        points={[{ at: (t + 0.35) / 0.7, label: `t = ${t.toFixed(2)}`, kind: nodal ? 'fuzzy' : 'closed' }]}
      />
      <Row>
        <Readout label="1 − 4t" value={disc.toFixed(3)} />
        <Readout label="real components" value={t > 0 ? '2' : '1'} />
      </Row>
      <Verdict
        ok
        yes="Every fiber of this family has arithmetic genus 1 — the family is flat."
        no=""
      />
    </WidgetFrame>
  )
}

/* ================================================================== §24.2 == */

/** Observation 24.2.2 and the two key examples of §24.2.1: what ⊗M does to 0 → A → A. */
export function TensorExactnessWidget() {
  const [mod, setMod] = useState('free')
  const table: Record<string, { tex: string; kerTex: string; ker: string; flat: boolean; why: string }> = {
    free: {
      tex: String.raw`M = A^{\oplus 2}`,
      kerTex: String.raw`(M : x) = 0`,
      ker: '0',
      flat: true,
      why: 'Free modules are clearly flat (§24.2.1(i)).',
    },
    loc: {
      tex: String.raw`M = A_x = k[x, x^{-1}]`,
      kerTex: String.raw`(M : x) = 0`,
      ker: '0',
      flat: true,
      why: 'Localizations are flat, because localization is exact (§24.2.1(ii)).',
    },
    quot1: {
      tex: String.raw`M = A/(x)`,
      kerTex: String.raw`(M : x) = M`,
      ker: 'M',
      flat: false,
      why: 'Everything in M is killed by x, so ×x is as far from injective as possible.',
    },
    quot2: {
      tex: String.raw`M = A/(x^2)`,
      kerTex: String.raw`(M : x) = (x)/(x^2)`,
      ker: 'k',
      flat: false,
      why: 'x kills the class of x: a torsion element, so M is not flat.',
    },
    mix: {
      tex: String.raw`M = A \oplus A/(x)`,
      kerTex: String.raw`(M : x) = 0 \oplus A/(x)`,
      ker: 'k',
      flat: false,
      why: 'One free summand is not enough: a single torsion element ruins flatness.',
    },
  }
  const cur = table[mod]
  return (
    <WidgetFrame
      title="Observation 24.2.2: apply ⊗M to 0 → A → A"
      onReset={() => setMod('free')}
      caption={
        <>
          Take <M>{String.raw`A = k[x]`}</M> and the injection{' '}
          <M>{String.raw`0 \to A \xrightarrow{\times x} A`}</M>. Tensoring with{' '}
          <M>{String.raw`M`}</M> turns it into <M>{String.raw`M \xrightarrow{\times x} M`}</M>. If{' '}
          <M>{String.raw`M`}</M> is flat this must stay injective — so a single torsion element is a
          certificate of non-flatness. This is the cheapest test in the whole chapter, and we use it
          many times.
        </>
      }
    >
      <Row>
        <Choice
          value={mod}
          onChange={setMod}
          options={[
            { value: 'free', label: 'A⊕A' },
            { value: 'loc', label: 'A_x' },
            { value: 'quot1', label: 'A/(x)' },
            { value: 'quot2', label: 'A/(x²)' },
            { value: 'mix', label: 'A ⊕ A/(x)' },
          ]}
        />
      </Row>
      <MD>{cur.tex}</MD>
      <MD>{String.raw`0 \to A \xrightarrow{\ \times x\ } A \qquad\rightsquigarrow\qquad M \xrightarrow{\ \times x\ } M`}</MD>
      <Row>
        <Readout label="ker(×x)" value={cur.ker} />
        <Readout label="torsion-free" value={cur.flat ? 'yes' : 'no'} />
        <Readout label="flat" value={cur.flat ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">{cur.why}</p>
      <MD>{cur.kerTex}</MD>
    </WidgetFrame>
  )
}

/** Proposition 24.2.3: flatness is a stalk-local condition. */
export function StalkLocalFlatnessWidget() {
  const [mod, setMod] = useState('sky')
  const badPoints: Record<string, number[]> = { free: [], sky: [0], two: [0, 1], mixed: [0] }
  const label: Record<string, string> = {
    free: 'M = A',
    sky: 'M = A/(x)',
    two: 'M = A/(x(x−1))',
    mixed: 'M = A ⊕ A/(x)',
  }
  const bad = badPoints[mod]
  const pts = [-1, 0, 1, 2].map((c) => ({
    at: 0.12 + (c + 1) / 4.4,
    label: `(x − ${c})`,
    kind: (bad.includes(c) ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed',
  }))
  return (
    <WidgetFrame
      title="Flatness, prime by prime"
      onReset={() => setMod('sky')}
      caption={
        <>
          Proposition 24.2.3 says <M>{String.raw`M`}</M> is flat exactly when every{' '}
          <M>{String.raw`M_{\fp}`}</M> is <M>{String.raw`A_{\fp}`}</M>-flat, so non-flatness is
          always visible at some single prime. Here the shaded points are the primes where{' '}
          <M>{String.raw`M_{\fp}`}</M> fails to be flat. Notice that the failure locus is closed —
          a foretaste of Theorem 24.5.14, “flatness is an open condition”.
        </>
      }
    >
      <Row>
        <Choice
          value={mod}
          onChange={setMod}
          options={[
            { value: 'free', label: 'A' },
            { value: 'sky', label: 'A/(x)' },
            { value: 'two', label: 'A/(x(x−1))' },
            { value: 'mixed', label: 'A ⊕ A/(x)' },
          ]}
        />
        <Readout label="non-flat primes" value={bad.length === 0 ? 'none' : String(bad.length)} />
      </Row>
      <MD>{String.raw`A = k[x], \qquad ${label[mod].replace('M = ', 'M = ').replace('−', '-')}`}</MD>
      <NumberLine label={<>Spec k[x]</>} points={pts} generic={<>generic point (0)</>} />
      <Verdict
        ok={bad.length === 0}
        yes="Flat at every prime, hence flat."
        no="Flat at all but finitely many primes — and that is already enough to fail."
      />
    </WidgetFrame>
  )
}

/** Figure 24.2: three morphisms that are not flat (Exercise 24.2.K). */
export function NotFlatGalleryWidget() {
  const [which, setWhich] = useState('a')
  const [a, setA] = useState(0.7)
  const atOrigin = Math.abs(a) < 0.06
  const info: Record<string, { eq: string; dim: string; len: string; note: string }> = {
    a: {
      eq: String.raw`\Spec k[x,y]/(xy) \to \Spec k[x]`,
      dim: atOrigin ? '1' : '0',
      len: atOrigin ? '∞' : '1',
      note: 'Over x ≠ 0 the fiber is a single reduced point; over x = 0 it is the whole y-axis.',
    },
    b: {
      eq: String.raw`\Spec k[x,y]/(y^2, xy) \to \Spec k[x]`,
      dim: '0',
      len: atOrigin ? '2' : '1',
      note: 'The fiber never jumps in dimension, but at the origin it doubles in length: an embedded point.',
    },
    c: {
      eq: String.raw`\mathrm{Bl}_{(0,0)} \A^2_k \to \A^2_k`,
      dim: atOrigin ? '1' : '0',
      len: atOrigin ? '∞' : '1',
      note: 'The fiber over the origin is a whole P¹ — pull back to a line through the origin and you are looking at (a).',
    },
  }
  const cur = info[which]
  return (
    <WidgetFrame
      title="Three non-flat morphisms (Exercise 24.2.K)"
      onReset={() => { setWhich('a'); setA(0.7) }}
      caption={
        <>
          Drag the base point through the origin and watch the fiber misbehave. In (a) and (c) the
          fiber dimension jumps — forbidden by Proposition 24.5.6. In (b) it is subtler: the
          dimension is constant, but an <em>associated point</em> of the source sits over a
          non-associated point of the target, which Exercise 24.2.J forbids.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'a', label: '(a) xy = 0' },
            { value: 'b', label: '(b) (y², xy)' },
            { value: 'c', label: '(c) blow-up' },
          ]}
        />
        <Slider label="base point x" value={a} onChange={setA} min={-1.4} max={1.4} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <MD>{cur.eq}</MD>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.6, 1.6]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        {which === 'a' && <><Seg from={[-1.5, 0]} to={[1.5, 0]} stroke="#1c1917" width={2} /><Seg from={[0, -1.5]} to={[0, 1.5]} stroke="#1c1917" width={2} /></>}
        {which === 'b' && <><Seg from={[-1.5, 0]} to={[1.5, 0]} stroke="#1c1917" width={2} /><Dot x={0} y={0} r={8} fill="#a8a29e" /></>}
        {which === 'c' && (
          <>
            <Seg from={[-1.5, 0]} to={[1.5, 0]} stroke="#d6d3d1" width={1} />
            {[-1.2, -0.6, 0, 0.6, 1.2].map((s) => (
              <Seg key={s} from={[-1.4, -1.4 * s]} to={[1.4, 1.4 * s]} stroke="#c4b5fd" width={1} />
            ))}
            <Dot x={0} y={0} r={6} fill="#7c3aed" />
          </>
        )}
        <Seg from={[a, -1.5]} to={[a, 1.5]} stroke="#0d9488" width={1.5} dash="5 3" />
        <Note x={a + 0.06} y={1.25} fill="#0d9488">fiber</Note>
      </Plot>
      <Row>
        <Readout label="dim of fiber" value={cur.dim} />
        <Readout label="length of fiber" value={cur.len} />
        <Readout label="flat" value="no" />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">{cur.note}</p>
    </WidgetFrame>
  )
}

/** Exercise 24.2.J: flat maps send associated points to associated points. */
export function AssociatedPointsWidget() {
  const [flat, setFlat] = useState(false)
  return (
    <WidgetFrame
      title="Where do associated points go?"
      onReset={() => setFlat(false)}
      caption={
        <>
          The embedded point of <M>{String.raw`\Spec k[x,y]/(y^2, xy)`}</M> is an associated point of
          the source; it maps to the closed point <M>{String.raw`[(x)]`}</M> of{' '}
          <M>{String.raw`\Spec k[x]`}</M>, which is <em>not</em> associated. Exercise 24.2.J says a
          flat morphism can never do this — a non-zerodivisor upstairs is pulled back from a
          non-zerodivisor downstairs. Toggle to see the flat comparison{' '}
          <M>{String.raw`\A^1 \times \A^1 \to \A^1`}</M>, where the only associated point is the
          generic one and it lands on the generic point.
        </>
      }
    >
      <Row>
        <Toggle label="replace by a flat morphism" value={flat} onChange={setFlat} />
        <Readout label="associated points of X" value={flat ? '1 (generic)' : '2'} />
        <Readout label="flat" value={flat ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-1.6, 2.2]} height={230}>
        <Seg from={[-1.6, 1.4]} to={[1.6, 1.4]} stroke="#1c1917" width={2} />
        {!flat && <Dot x={0} y={1.4} r={8} fill="#a8a29e" />}
        {!flat && <Dot x={0} y={1.4} r={3} fill="#be123c" label="embedded" labelDx={8} labelDy={-8} />}
        {flat && [-1.2, -0.6, 0, 0.6, 1.2].map((s) => (
          <Seg key={s} from={[s, 0.8]} to={[s, 2.0]} stroke="#c4b5fd" width={1} />
        ))}
        <Note x={-1.9} y={1.9}>X</Note>
        <Seg from={[0, 0.9]} to={[0, 0.1]} stroke="#44403c" width={1.4} arrow />
        <Note x={0.12} y={0.45}>π</Note>
        <Seg from={[-1.6, -0.4]} to={[1.6, -0.4]} stroke="#1c1917" width={2} />
        <Dot x={0} y={-0.4} r={3.4} fill={flat ? '#1c1917' : '#be123c'} label="[(x)]" labelDx={8} labelDy={16} />
        <Note x={-1.9} y={-0.9}>Y = Spec k[x]</Note>
      </Plot>
      <Verdict
        ok={flat}
        yes="Every associated point of X maps to an associated point of Y — consistent with flatness."
        no="An associated point of X lands on a non-associated point of Y: by Exercise 24.2.J, π is not flat."
      />
    </WidgetFrame>
  )
}

/** Exercise 24.2.N: pulling back an effective Cartier divisor along a flat map. */
export function CartierPullbackWidget() {
  const [n, setN] = useState(2)
  const [flat, setFlat] = useState(true)
  return (
    <WidgetFrame
      title="Pulling back an effective Cartier divisor"
      onReset={() => { setN(2); setFlat(true) }}
      caption={
        <>
          Let <M>{String.raw`D = [0]`}</M> on <M>{String.raw`Y = \A^1 = \Spec k[x]`}</M>, cut out by
          the non-zerodivisor <M>{String.raw`x`}</M>. Along the flat map{' '}
          <M>{String.raw`x \mapsto y^n`}</M> the pullback is <M>{String.raw`n[0]`}</M>: still cut
          out by a non-zerodivisor, still an effective Cartier divisor. Along the non-flat closed
          embedding <M>{String.raw`\Spec k \into \A^1`}</M> the pullback of{' '}
          <M>{String.raw`x`}</M> is <M>{String.raw`0`}</M>, which is a zerodivisor — the pullback is
          all of <M>{String.raw`\Spec k`}</M>, not a divisor at all.
        </>
      }
    >
      <Row>
        <Toggle label="π flat (x ↦ yⁿ)" value={flat} onChange={setFlat} />
        {flat && <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />}
        <Readout label="π*D" value={flat ? `${n}·[0]` : 'all of Spec k'} />
        <Readout label="effective Cartier" value={flat ? 'yes' : 'no'} />
      </Row>
      <MD>{flat
        ? String.raw`\pi^{\sharp}(x) = y^{${n}} \quad\text{a non-zerodivisor in } k[y]`
        : String.raw`\pi^{\sharp}(x) = 0 \quad\text{a zerodivisor in } k`}</MD>
      <NumberLine
        label={<>π⁻¹(D) ⊂ X</>}
        points={flat
          ? [{ at: 0.5, label: `y = 0, multiplicity ${n}`, kind: n > 1 ? 'fuzzy' : 'closed' }]
          : [{ at: 0.5, label: 'the whole scheme', kind: 'fuzzy' }]}
      />
    </WidgetFrame>
  )
}

/* ================================================================== §24.3 == */

/** Exercise 24.3.A: Tor_i(M, A/(x)) for A = Z. */
export function TorOfQuotientWidget() {
  const [n, setN] = useState(6)
  const [m, setM] = useState(4)
  const [free, setFree] = useState(false)
  const g = free ? 1 : gcd(n, m)
  const tor1 = free ? 0 : g
  return (
    <WidgetFrame
      title="Computing Tor from the two-term resolution"
      onReset={() => { setN(6); setM(4); setFree(false) }}
      caption={
        <>
          The resolution <M>{String.raw`0 \to A \xrightarrow{\times n} A \to A/(n) \to 0`}</M> makes{' '}
          <M>{String.raw`\Tor`}</M> completely computable: <M>{String.raw`\Tor_0 = M/nM`}</M>,{' '}
          <M>{String.raw`\Tor_1 = (M : n)`}</M>, and everything above vanishes. Over{' '}
          <M>{String.raw`A = \Z`}</M> with <M>{String.raw`M = \Z/m`}</M> both are{' '}
          <M>{String.raw`\Z/\gcd(n,m)`}</M>. This is where the name comes from:{' '}
          <M>{String.raw`\Tor`}</M> is short for <em>torsion</em> (Remark 24.3.1).
        </>
      }
    >
      <Row>
        <Toggle label="use M = Z instead (free)" value={free} onChange={setFree} />
        {!free && <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={12} />}
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
      </Row>
      <MD>{free
        ? String.raw`\Tor^{\Z}_0(\Z, \Z/${n}) = \Z/${n}, \qquad \Tor^{\Z}_1(\Z, \Z/${n}) = 0`
        : String.raw`\Tor^{\Z}_0(\Z/${m}, \Z/${n}) = \Z/${g}, \qquad \Tor^{\Z}_1(\Z/${m}, \Z/${n}) = (\Z/${m} : ${n}) = \Z/${g}`}</MD>
      <Bars
        groups={[
          { label: 'Tor₀', bars: [{ name: 'size', value: free ? n : g, color: '#7c3aed' }] },
          { label: 'Tor₁', bars: [{ name: 'size', value: tor1, color: '#be123c' }] },
          { label: 'Tor₂', bars: [{ name: 'size', value: 0, color: '#0d9488' }] },
          { label: 'Tor₃', bars: [{ name: 'size', value: 0, color: '#0d9488' }] },
        ]}
        max={12}
      />
      <Verdict
        ok={tor1 === 0}
        yes="Tor₁ vanishes for every n: M is torsion-free, and over the PID Z that means flat."
        no={`Tor₁ = Z/${g} ≠ 0, so M is not flat.`}
      />
    </WidgetFrame>
  )
}

/** Exercise 24.3.C: a short exact sequence with flat cokernel stays exact after ⊗M. */
export function ShortExactPullbackWidget() {
  const [seq, setSeq] = useState('torsion')
  const flatQuotient = seq === 'free'
  return (
    <WidgetFrame
      title="When does ⊗M keep a short exact sequence exact?"
      onReset={() => setSeq('torsion')}
      caption={
        <>
          Right-exactness is free; the only thing at risk is injectivity on the left, and that risk is
          measured by <M>{String.raw`\Tor_1(M, N'')`}</M>. So if the <em>right-hand</em> term is flat
          the sequence survives, no matter how bad <M>{String.raw`M`}</M> is (Exercise 24.3.C).
          Geometrically this is Exercise 24.3.D: closed subscheme exact sequences with locally free
          quotient pull back exactly, under <em>any</em> morphism.
        </>
      }
    >
      <Row>
        <Choice
          value={seq}
          onChange={setSeq}
          options={[
            { value: 'torsion', label: '0 → Z → Z → Z/2 → 0' },
            { value: 'free', label: '0 → Z → Z² → Z → 0' },
          ]}
        />
        <Readout label="N″ flat" value={flatQuotient ? 'yes' : 'no'} />
        <Readout label="Tor₁(M, N″)" value={flatQuotient ? '0' : 'Z/2'} />
      </Row>
      <MD>{seq === 'torsion'
        ? String.raw`0 \to \Z \xrightarrow{\times 2} \Z \to \Z/2 \to 0 \quad \otimes\, \Z/2 \quad\rightsquigarrow\quad \Z/2 \xrightarrow{\ 0\ } \Z/2 \to \Z/2 \to 0`
        : String.raw`0 \to \Z \xrightarrow{(1,0)} \Z^{\oplus 2} \to \Z \to 0 \quad \otimes\, \Z/2 \quad\rightsquigarrow\quad 0 \to \Z/2 \to (\Z/2)^{\oplus 2} \to \Z/2 \to 0`}</MD>
      <Verdict
        ok={flatQuotient}
        yes="The quotient is free, so tensoring with anything at all keeps the sequence exact."
        no="The left-hand map became zero: exactness on the left is destroyed, and Tor₁ is exactly the damage."
      />
    </WidgetFrame>
  )
}

/* ================================================================== §24.4 == */

/** Theorem 24.4.1 / Exercise 24.4.B: test flatness one ideal at a time, over Z. */
export function IdealCriterionWidget() {
  const [rank, setRank] = useState(1)
  const [m1, setM1] = useState(4)
  const [n, setN] = useState(6)
  const torsion = m1 > 1
  const g = torsion ? gcd(n, m1) : 1
  const injective = !torsion || g === 1
  return (
    <WidgetFrame
      title="I ⊗ M → M, one ideal at a time"
      onReset={() => { setRank(1); setM1(4); setN(6) }}
      caption={
        <>
          Over <M>{String.raw`\Z`}</M> every ideal is <M>{String.raw`(n)`}</M>, and{' '}
          <M>{String.raw`(n) \iso \Z`}</M>, so the test map{' '}
          <M>{String.raw`I \otimes_A M \to M`}</M> is nothing but{' '}
          <M>{String.raw`M \xrightarrow{\times n} M`}</M>. Theorem 24.4.1 says checking these — one
          for each ideal — is enough. Because <M>{String.raw`\Z`}</M> is a PID this collapses to
          Exercise 24.4.B: <em>flat = torsion-free</em>.
        </>
      }
    >
      <Row>
        <Stepper label="free rank of M" value={rank} onChange={setRank} min={0} max={4} />
        <Stepper label="torsion Z/m" value={m1} onChange={setM1} min={1} max={12} />
        <Slider label={<M>{String.raw`I = (n)`}</M>} value={n} onChange={setN} min={1} max={12} />
      </Row>
      <MD>{String.raw`M = \Z^{\oplus ${rank}} \oplus \Z/${m1}, \qquad I = (${n}) \subset \Z`}</MD>
      <MD>{String.raw`I \otimes_{\Z} M \;\cong\; M \xrightarrow{\ \times ${n}\ } M`}</MD>
      <Row>
        <Readout label="ker" value={injective ? '0' : `Z/${g}`} />
        <Readout label="Tor₁(M, Z/n)" value={injective ? '0' : `Z/${g}`} />
        <Readout label="torsion-free" value={torsion ? 'no' : 'yes'} />
        <Readout label="flat" value={torsion ? 'no' : 'yes'} />
      </Row>
      <Verdict
        ok={!torsion}
        yes="No torsion: every I ⊗ M → M is injective, so M is flat."
        no="Some n exhibits torsion, so the map I ⊗ M → M is not injective and M is not flat."
      />
    </WidgetFrame>
  )
}

/** Exercise 24.4.D: flatness over the dual numbers. */
export function DualNumbersCriterionWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  const dimM = 2 * a + b
  const dimQuot = a + b   // dim M/tM
  const dimTM = a         // dim tM
  const iso = b === 0
  return (
    <WidgetFrame
      title="Flatness over k[t]/(t²)"
      onReset={() => { setA(1); setB(1) }}
      caption={
        <>
          Write <M>{String.raw`M = (k[t]/(t^2))^{\oplus a} \oplus k^{\oplus b}`}</M>, where{' '}
          <M>{String.raw`t`}</M> acts as <M>{String.raw`0`}</M> on the second summand. Then{' '}
          <M>{String.raw`\dim M/tM = a + b`}</M> and <M>{String.raw`\dim tM = a`}</M>, so the
          multiplication map <M>{String.raw`M/tM \to tM`}</M> of Exercise 24.4.D is an isomorphism
          exactly when <M>{String.raw`b = 0`}</M>, i.e. exactly when{' '}
          <M>{String.raw`M`}</M> is free. Every non-free summand is an infinitesimal direction the
          module refuses to deform along — which is why this fact is the engine of deformation
          theory.
        </>
      }
    >
      <Row>
        <Stepper label="free summands a" value={a} onChange={setA} min={0} max={4} />
        <Stepper label="k summands b" value={b} onChange={setB} min={0} max={4} />
      </Row>
      <MD>{String.raw`M = \left(k[t]/(t^2)\right)^{\oplus ${a}} \oplus k^{\oplus ${b}}`}</MD>
      <Bars
        groups={[
          { label: 'dim M', bars: [{ name: 'M', value: dimM, color: '#7c3aed' }] },
          { label: 'dim M/tM', bars: [{ name: 'q', value: dimQuot, color: '#0d9488' }] },
          { label: 'dim tM', bars: [{ name: 't', value: dimTM, color: '#be123c' }] },
        ]}
        max={10}
      />
      <Verdict
        ok={iso}
        yes="M/tM → tM is an isomorphism: M is flat (indeed free) over the dual numbers."
        no="M/tM → tM is not an isomorphism, so M is not flat over k[t]/(t²)."
      />
    </WidgetFrame>
  )
}

/** Exercises 24.4.G, 24.4.H and Remark 24.4.8: finite flat means locally constant degree. */
export function FiniteFlatDegreeWidget() {
  const [ex, setEx] = useState('double')
  const [m, setM] = useState(1.3)
  // Normalization of the node: t ↦ (t²−1, t³−t).
  const nx = (t: number) => t * t - 1
  const ny = (t: number) => t * t * t - t
  const nearNode = Math.abs(Math.abs(m) - 1) < 0.08
  const rank = ex === 'double' ? 2 : nearNode ? 2 : 1
  return (
    <WidgetFrame
      title="Is the degree locally constant?"
      onReset={() => { setEx('double'); setM(1.3) }}
      caption={
        <>
          Exercise 24.4.G: for a finite morphism to a reduced locally Noetherian base, flatness is
          exactly local constancy of <M>{String.raw`\rank \pi_* \sO_X`}</M>. The double cover{' '}
          <M>{String.raw`y \mapsto x^2`}</M> passes; the normalization of the node fails, because two
          preimages collide into one over the node and the rank drops from{' '}
          <M>{String.raw`2`}</M> to <M>{String.raw`1`}</M> off it. That is Exercise 24.4.H, and it is
          why nontrivial normalizations are never flat.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'double', label: 'A¹ → A¹, x ↦ y²' },
            { value: 'node', label: 'normalization of the node' },
          ]}
        />
        <Slider label="parameter" value={m} onChange={setM} min={-1.9} max={1.9} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="rank of π∗O_X" value={String(rank)} />
      </Row>
      {ex === 'double' ? (
        <Plot xDomain={[-2, 2]} yDomain={[-0.6, 3.4]} height={230}>
          <Axes grid xLabel="y" yLabel="x" />
          <Curve f={(y) => y * y} stroke="#7c3aed" />
          <Dot x={m} y={m * m} r={4} />
          <Dot x={-m} y={m * m} r={4} />
          <Seg from={[-2, m * m]} to={[2, m * m]} stroke="#0d9488" width={1} dash="4 3" />
          <Note x={-1.9} y={3.1}>two preimages for every value of x, including x = 0 (doubled)</Note>
        </Plot>
      ) : (
        <Plot xDomain={[-1.4, 3.2]} yDomain={[-2.4, 2.4]} height={230}>
          <Axes grid xLabel="x" yLabel="y" />
          <ParamCurve x={nx} y={ny} t0={-1.9} t1={1.9} stroke="#7c3aed" />
          <Dot x={nx(m)} y={ny(m)} r={4} />
          <Dot x={nx(-m)} y={ny(-m)} r={4} hollow />
          <Dot x={0} y={0} r={3.4} fill="#be123c" label="node" />
          <Note x={-1.3} y={2.1}>the two branches meet: one point below, two above</Note>
        </Plot>
      )}
      <Verdict
        ok={ex === 'double'}
        yes="Rank 2 everywhere: locally constant, so the finite morphism is flat."
        no="The rank jumps at the node, so this finite morphism is not flat."
      />
    </WidgetFrame>
  )
}

/** Exercise 24.4.L: the flat limit of two lines coming together. */
export function FlatLimitLinesWidget() {
  const [t, setT] = useState(0.9)
  const [showLimit, setShowLimit] = useState(true)
  const meeting = t < 0.02
  const P = (x: number, y: number, z: number) => proj(x, y, z)
  const L1a = P(-1.6, 0, 0), L1b = P(1.6, 0, 0)          // the x-axis
  const L2a = P(0, -1.6, t), L2b = P(0, 1.6, t)          // the y-axis, raised by t
  return (
    <WidgetFrame
      title="The flat limit of two lines"
      onReset={() => { setT(0.9); setShowLimit(true) }}
      caption={
        <>
          For <M>{String.raw`t \neq 0`}</M> the two lines <M>{String.raw`y = z = 0`}</M> and{' '}
          <M>{String.raw`x = z - t = 0`}</M> are disjoint. Slide <M>{String.raw`t`}</M> to{' '}
          <M>{String.raw`0`}</M>: set-theoretically they meet at the origin, but the flat limit is{' '}
          <em>not</em> the union of the two axes. It carries an extra embedded point at the origin,
          whose fuzz points out of the plane <M>{String.raw`z = 0`}</M> containing them — the
          ideal is <M>{String.raw`(xy, z^2, xz, yz)`}</M>, not <M>{String.raw`(xy, z)`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={0} max={1.4} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="show the embedded point" value={showLimit} onChange={setShowLimit} />
        <Readout label="lines meet" value={meeting ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.6, 2.0]} height={230}>
        <Seg from={[-2.1, 0]} to={[2.1, 0]} stroke="#e7e5e4" width={1} />
        <Seg from={P(0, -1.9, 0)} to={P(0, 1.9, 0)} stroke="#e7e5e4" width={1} />
        <Seg from={P(0, 0, -1.2)} to={P(0, 0, 1.8)} stroke="#e7e5e4" width={1} />
        <Note x={1.9} y={0.12} fill="#a8a29e">x</Note>
        <Note x={-1.2} y={-0.75} fill="#a8a29e">y</Note>
        <Note x={0.08} y={1.7} fill="#a8a29e">z</Note>
        <Seg from={L1a} to={L1b} stroke="#7c3aed" width={2.2} />
        <Seg from={L2a} to={L2b} stroke="#0d9488" width={2.2} />
        {meeting && showLimit && (
          <>
            <Dot x={0} y={0} r={7} fill="#a8a29e" />
            <Seg from={[0, 0]} to={[0, 0.55]} stroke="#be123c" width={1.6} arrow />
            <Note x={0.1} y={0.72} fill="#be123c">embedded point, sticking out in z</Note>
          </>
        )}
      </Plot>
      <MD>{meeting
        ? String.raw`I_0 = (xy,\ z^2,\ xz,\ yz) \subsetneq (xy,\ z)`
        : String.raw`I_t = (y, z) \cap (x, z-t)`}</MD>
      <Verdict
        ok={!meeting}
        yes="Two disjoint lines: two points in every hyperplane section, nothing hidden."
        no="The naive limit (xy, z) is too small a scheme — the flat limit is nonreduced at the node."
      />
    </WidgetFrame>
  )
}

/** §24.4.14: the dynamic projection (x, y, m) ↦ (x, y, tm) of the normalized nodal cubic. */
export function DynamicProjectionWidget() {
  const [t, setT] = useState(1)
  const collapsed = t < 0.02
  const pts: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const s = -1.75 + (3.5 * i) / 220
    const x = s * s - 1, y = s * s * s - s, m = t * s
    pts.push(proj(0.75 * x, 0.75 * m, 0.55 * y))
  }
  return (
    <WidgetFrame
      title="Projecting the normalization onto the nodal cubic"
      onReset={() => setT(1)}
      caption={
        <>
          At time <M>{String.raw`1`}</M> we see the normalization{' '}
          <M>{String.raw`\widetilde{C} = \{(m^2 - 1,\ m^3 - m,\ m)\}`}</M>, an honest smooth curve
          living out of the <M>{String.raw`xy`}</M>-plane. The map{' '}
          <M>{String.raw`(x,y,m) \mapsto (x,y,tm)`}</M> squashes the{' '}
          <M>{String.raw`m`}</M>-direction. As <M>{String.raw`t \to 0`}</M> the two branches over the
          node are pressed together; the flat limit remembers the collision as the nonreduced
          structure <M>{String.raw`(m^2,\ mx)`}</M> at the origin.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="fiber" value={collapsed ? 'nodal cubic + fuzz' : 'smooth'} />
      </Row>
      <Plot xDomain={[-2.4, 2.6]} yDomain={[-1.8, 1.8]} height={250}>
        <Seg from={[-2.3, 0]} to={[2.5, 0]} stroke="#e7e5e4" width={1} />
        <Seg from={[0, -1.7]} to={[0, 1.7]} stroke="#e7e5e4" width={1} />
        {pts.slice(0, -1).map((p, i) => (
          <Seg key={i} from={p} to={pts[i + 1]} stroke="#7c3aed" width={2} />
        ))}
        {collapsed && <Dot x={0} y={0} r={6} fill="#a8a29e" />}
        {collapsed && <Dot x={0} y={0} r={3} fill="#be123c" label="node with fuzz" labelDx={8} labelDy={-8} />}
        <Note x={-2.3} y={1.5}>{collapsed ? 'the limit t = 0' : `φ_t(C̃), t = ${t.toFixed(2)}`}</Note>
      </Plot>
      <MD>{collapsed
        ? String.raw`\Spec k[x,y,m]/(m^2,\ mx,\ y^2 - x^2 - x^3)`
        : String.raw`\Spec k[x,y,m]/\!\left(m^2 - t^2(x+1),\ ty - mx\right)`}</MD>
      <Verdict
        ok={!collapsed}
        yes="A smooth curve isomorphic to P¹ after completing: (h⁰, h¹) = (1, 0)."
        no="The special fiber picks up a length-1 embedded point: (h⁰, h¹) = (2, 1), but χ is still 1."
      />
    </WidgetFrame>
  )
}

/* ================================================================== §24.5 == */

/** Exercise 24.5.E: the Going-Down Theorem for flat morphisms. */
export function GoingDownWidget() {
  const [flat, setFlat] = useState(true)
  return (
    <WidgetFrame
      title="Going down"
      onReset={() => setFlat(true)}
      caption={
        <>
          Start with <M>{String.raw`\fq \subset \fq'`}</M> downstairs and a prime{' '}
          <M>{String.raw`\fp'`}</M> upstairs over <M>{String.raw`\fq'`}</M>. Going-Down produces{' '}
          <M>{String.raw`\fp \subset \fp'`}</M> over <M>{String.raw`\fq`}</M>. The mechanism is
          faithful flatness: <M>{String.raw`B_{\fq'} \to A_{\fp'}`}</M> is a flat local
          homomorphism, hence faithfully flat (Exercise 24.5.D(b)), hence surjective on spectra —
          so the prime we want is there for the taking.
        </>
      }
    >
      <Row>
        <Toggle label="π flat" value={flat} onChange={setFlat} />
        <Readout label="p exists" value={flat ? 'yes' : 'not guaranteed'} />
      </Row>
      <Diagram
        cell={[130, 72]}
        nodes={[
          { id: 'p', at: [0, 0], label: flat ? 'p' : 'p?' },
          { id: 'pp', at: [1, 0], label: "p′" },
          { id: 'q', at: [0, 1], label: 'q' },
          { id: 'qp', at: [1, 1], label: "q′" },
        ]}
        arrows={[
          { from: 'p', to: 'pp', label: '⊂', dash: !flat },
          { from: 'q', to: 'qp', label: '⊂' },
          { from: 'p', to: 'q', label: 'π', dash: !flat },
          { from: 'pp', to: 'qp', label: 'π' },
        ]}
      />
      <Plot xDomain={[-2, 2]} yDomain={[-1.7, 2.3]} height={210}>
        <Seg from={[-1.7, 1.5]} to={[1.7, 1.5]} stroke="#d6d3d1" width={1} />
        {flat && <ParamCurve x={(s) => s} y={(s) => 1.5 + 0.35 * Math.sin(2 * s)} t0={-1.7} t1={1.7} stroke="#7c3aed" />}
        <Dot x={0.6} y={1.5} r={4} fill="#7c3aed" label="p′" />
        <Note x={-1.95} y={2.05}>Spec A</Note>
        <Seg from={[0, 1.05]} to={[0, 0.25]} stroke="#44403c" width={1.4} arrow />
        <Seg from={[-1.7, -0.3]} to={[1.7, -0.3]} stroke="#d6d3d1" width={1} />
        <ParamCurve x={(s) => s} y={(s) => -0.3 + 0.3 * Math.sin(2 * s)} t0={-1.7} t1={1.7} stroke="#0d9488" />
        <Dot x={0.6} y={-0.3 + 0.3 * Math.sin(1.2)} r={4} fill="#0d9488" label="q′" />
        <Note x={-1.6} y={0.35} fill="#0d9488">V(q)</Note>
        <Note x={-1.95} y={-1.2}>Spec B</Note>
      </Plot>
      <Verdict
        ok={flat}
        yes="The curve V(q) lifts through p′: a prime p ⊂ p′ over q exists."
        no="Without flatness nothing forces V(q) to lift — the chain upstairs can simply stop."
      />
    </WidgetFrame>
  )
}

/** Proposition 24.5.6 and Definition 24.5.7: fiber dimension in a flat family. */
export function FiberDimensionWidget() {
  const [ex, setEx] = useState('plane')
  const [a, setA] = useState(0.8)
  const atOrigin = Math.abs(a) < 0.06
  const data: Record<string, { tex: string; dimX: number; dimY: number; fiber: number; flat: boolean }> = {
    plane: { tex: String.raw`\A^2_k \to \A^1_k`, dimX: 2, dimY: 1, fiber: 1, flat: true },
    cross: { tex: String.raw`\Spec k[x,y]/(xy) \to \Spec k[x]`, dimX: 1, dimY: 1, fiber: atOrigin ? 1 : 0, flat: false },
    blow: { tex: String.raw`\mathrm{Bl}_{(0,0)} \A^2_k \to \A^2_k`, dimX: 2, dimY: 2, fiber: atOrigin ? 1 : 0, flat: false },
  }
  const cur = data[ex]
  const predicted = cur.dimX - cur.dimY
  return (
    <WidgetFrame
      title="No jumping of fiber dimension"
      onReset={() => { setEx('plane'); setA(0.8) }}
      caption={
        <>
          Proposition 24.5.6 says a flat morphism satisfies{' '}
          <M>{String.raw`\codim_X p = \codim_Y q + \codim_{\pi^{-1}(q)} p`}</M>: the fiber dimension
          is <M>{String.raw`\dim X - \dim Y`}</M>, everywhere. Without flatness only{' '}
          <M>{String.raw`\le`}</M> holds (Exercise 11.4.A), and the discrepancy is exactly the
          jumping you can watch here.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'plane', label: 'A² → A¹' },
            { value: 'cross', label: 'xy = 0 → A¹' },
            { value: 'blow', label: 'blow-up' },
          ]}
        />
        <Slider label="base point" value={a} onChange={setA} min={-1.4} max={1.4} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <MD>{cur.tex}</MD>
      <Bars
        groups={[
          { label: 'dim X', bars: [{ name: 'x', value: cur.dimX, color: '#7c3aed' }] },
          { label: 'dim Y', bars: [{ name: 'y', value: cur.dimY, color: '#0d9488' }] },
          { label: 'predicted fiber', bars: [{ name: 'p', value: predicted, color: '#a8a29e' }] },
          { label: 'actual fiber', bars: [{ name: 'f', value: cur.fiber, color: cur.fiber === predicted ? '#0d9488' : '#be123c' }] },
        ]}
        max={3}
      />
      <Verdict
        ok={cur.fiber === predicted}
        yes="Fiber dimension = dim X − dim Y: consistent with flatness of relative dimension n."
        no="The fiber jumps above the predicted dimension, so this morphism cannot be flat."
      />
    </WidgetFrame>
  )
}

/** Exercise 24.5.G with the follow-ups of §24.5.4, plus generic flatness (Exercise 24.5.M). */
export function OpenAndGenericWidget() {
  const [ex, setEx] = useState('open')
  const data: Record<string, { tex: string; flat: string; open: string; note: string }> = {
    open: {
      tex: String.raw`\A^2_k \to \A^1_k`,
      flat: 'yes',
      open: 'yes',
      note: 'Locally of finite type and flat over a locally Noetherian base: open, by Exercise 24.5.G.',
    },
    nilp: {
      tex: String.raw`\Spec k[t]/(t) \to \Spec k[t]/(t^2)`,
      flat: 'no',
      open: 'yes',
      note: 'A homeomorphism, so certainly open — but not flat. Open does not imply flat (§24.5.4(i)).',
    },
    gen: {
      tex: String.raw`\Spec k(t) \to \Spec k[t]`,
      flat: 'yes',
      open: 'no',
      note: 'A localization, hence flat; but its image is the single generic point, which is not open (§24.5.4(ii)).',
    },
    generic: {
      tex: String.raw`\Spec k[x,y]/(xy) \to \Spec k[x]`,
      flat: 'only over x ≠ 0',
      open: 'yes',
      note: 'Generic flatness (Exercise 24.5.M): there is always a dense open subset of the base over which things are flat.',
    },
  }
  const cur = data[ex]
  return (
    <WidgetFrame
      title="Flat, open, and generically flat"
      onReset={() => setEx('open')}
      caption={
        <>
          The two properties are genuinely independent, and the follow-ups in{' '}
          <M>{String.raw`\S24.5.4`}</M> give a counterexample in each direction. The last entry is
          generic flatness: however bad a finite type morphism is, it is flat over a dense open piece
          of the base.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'open', label: 'A² → A¹' },
            { value: 'nilp', label: 'k[t]/(t) → k[t]/(t²)' },
            { value: 'gen', label: 'k(t) → k[t]' },
            { value: 'generic', label: 'generic flatness' },
          ]}
        />
      </Row>
      <MD>{cur.tex}</MD>
      <Row>
        <Readout label="flat" value={cur.flat} />
        <Readout label="open" value={cur.open} />
      </Row>
      <NumberLine
        label={<>image in the base</>}
        points={
          ex === 'gen'
            ? [{ at: 0.9, label: 'generic point only', kind: 'generic' }]
            : ex === 'generic'
              ? [{ at: 0.5, label: 'x = 0 is the bad point', kind: 'fuzzy' }]
              : [0.2, 0.35, 0.5, 0.65, 0.8].map((p) => ({ at: p, kind: 'closed' as const }))
        }
      />
      <p className="mt-1 text-[13px] text-stone-700">{cur.note}</p>
    </WidgetFrame>
  )
}

/* ================================================================== §24.6 == */

/** Theorem 24.6.1: only the maximal ideal needs testing. */
export function LocalCriterionWidget() {
  const [free, setFree] = useState(1)
  const [tors, setTors] = useState(1)
  const [fg, setFg] = useState(true)
  const tor1 = fg ? tors : 0
  return (
    <WidgetFrame
      title="One ideal suffices"
      onReset={() => { setFree(1); setTors(1); setFg(true) }}
      caption={
        <>
          Over a Noetherian local ring <M>{String.raw`(A, \fm)`}</M>, a finitely generated{' '}
          <M>{String.raw`M`}</M> is flat as soon as <M>{String.raw`\Tor^A_1(M, A/\fm) = 0`}</M> —
          all of <M>{String.raw`\Spec A`}</M> is controlled by the closed point. Here{' '}
          <M>{String.raw`A = k[t]_{(t)}`}</M> and{' '}
          <M>{String.raw`M = A^{\oplus a} \oplus \bigoplus_i A/(t)`}</M>; every torsion summand
          contributes one dimension to <M>{String.raw`\Tor_1`}</M>. Turn off finite generation and
          the criterion breaks: that is exactly the caution after Theorem 24.6.1.
        </>
      }
    >
      <Row>
        <Stepper label="free summands" value={free} onChange={setFree} min={0} max={4} />
        <Stepper label="A/(t) summands" value={tors} onChange={setTors} min={0} max={4} />
        <Toggle label="M finitely generated" value={fg} onChange={setFg} />
      </Row>
      <MD>{fg
        ? String.raw`M = A^{\oplus ${free}} \oplus \left(A/(t)\right)^{\oplus ${tors}}, \qquad \dim_k \Tor^A_1(M, A/\fm) = ${tor1}`
        : String.raw`A = k[x,y]_{(x,y)}, \qquad M = k(x) \ \text{with}\ y \cdot (-) = 0`}</MD>
      <Row>
        <Readout label="Tor₁(M, A/m)" value={fg ? String(tor1) : '0'} />
        <Readout label="flat" value={fg ? (tor1 === 0 ? 'yes' : 'no') : 'no'} />
      </Row>
      <Verdict
        ok={fg && tor1 === 0}
        yes="Tor₁ against the residue field vanishes and M is finitely generated: M is flat."
        no={fg
          ? 'Tor₁ against the residue field is nonzero, so M is not flat.'
          : 'Here Tor₁ vanishes but M is not flat — finite generation is not optional.'}
      />
    </WidgetFrame>
  )
}

/** Theorem 24.6.5: slicing by a non-zerodivisor on the base. */
export function SlicingCriterionWidget() {
  const [ex, setEx] = useState('good')
  const data: Record<string, { tex: string; nzd: boolean; quotFlat: boolean }> = {
    good: { tex: String.raw`M = B[x]/(x^2 - t)`, nzd: true, quotFlat: true },
    bad: { tex: String.raw`M = B[x]/(tx)`, nzd: false, quotFlat: true },
    jump: { tex: String.raw`M = B/(t)`, nzd: false, quotFlat: true },
  }
  const cur = data[ex]
  const flat = cur.nzd && cur.quotFlat
  return (
    <WidgetFrame
      title="Slicing the base by t"
      onReset={() => setEx('good')}
      caption={
        <>
          With <M>{String.raw`B = k[t]_{(t)}`}</M> and <M>{String.raw`t`}</M> a non-zerodivisor on{' '}
          the base, Theorem 24.6.5 splits flatness into two visible conditions: no{' '}
          <M>{String.raw`t`}</M>-torsion in <M>{String.raw`M`}</M>, and flatness of the slice{' '}
          <M>{String.raw`M/tM`}</M> over <M>{String.raw`B/(t)`}</M>. Here the base slice is a field,
          so the second condition is automatic and everything rides on the first — which is precisely
          the criterion for flatness over a discrete valuation ring (Exercise 24.4.C).
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'good', label: 'x² = t' },
            { value: 'bad', label: 'tx = 0' },
            { value: 'jump', label: 'B/(t)' },
          ]}
        />
      </Row>
      <MD>{String.raw`B = k[t]_{(t)}, \qquad ` + cur.tex}</MD>
      <Row>
        <Readout label="(i) t a non-zerodivisor on M" value={cur.nzd ? 'yes' : 'no'} />
        <Readout label="(ii) M/tM flat over B/(t)" value={cur.quotFlat ? 'yes' : 'no'} />
        <Readout label="flat" value={flat ? 'yes' : 'no'} />
      </Row>
      <Verdict
        ok={flat}
        yes="Both conditions hold, so M is B-flat: the family has no component sitting inside the special fiber."
        no="t kills something in M: part of the module lives only over the closed point, and flatness fails."
      />
    </WidgetFrame>
  )
}

/* ================================================================== §24.7 == */

/** Theorem 24.7.1 and §24.4.14: cohomology jumps, the Euler characteristic does not. */
export function EulerCharacteristicWidget() {
  const [t, setT] = useState(1)
  const special = t < 0.02
  const h0 = special ? 2 : 1
  const h1 = special ? 1 : 0
  return (
    <WidgetFrame
      title="Cohomology jumps; χ does not"
      onReset={() => setT(1)}
      caption={
        <>
          In the family of <M>{String.raw`\S24.4.14`}</M> the general member is a twisted cubic,
          isomorphic to <M>{String.raw`\P^1`}</M>, with{' '}
          <M>{String.raw`(h^0(\sO), h^1(\sO)) = (1, 0)`}</M>. The flat limit is a nodal cubic with a
          length-<M>{String.raw`1`}</M> embedded point, and{' '}
          <M>{String.raw`(h^0(\sO), h^1(\sO)) = (2, 1)`}</M>. Both jumped up — the Semicontinuity
          Theorem 28.1.1 — yet their difference did not: that is Theorem 24.7.1, and with it the
          Hilbert polynomial, the degree, and the arithmetic genus all stay put.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="fiber" value={special ? 'flat limit' : 'twisted cubic'} />
        <Readout label="Hilbert polynomial" value="3m + 1" />
      </Row>
      <Bars
        groups={[
          { label: 'h⁰(O)', bars: [{ name: 'h0', value: h0, color: '#7c3aed' }] },
          { label: 'h¹(O)', bars: [{ name: 'h1', value: h1, color: '#be123c' }] },
          { label: 'χ(O)', bars: [{ name: 'chi', value: h0 - h1, color: '#0d9488' }] },
        ]}
        max={3}
      />
      <MD>{String.raw`\chi(X_q, \sO_{X_q}) = h^0 - h^1 = ${h0} - ${h1} = ${h0 - h1}`}</MD>
      <Verdict
        ok
        yes="χ = 1 for every member of the family — locally constant, exactly as Theorem 24.7.1 promises."
        no=""
      />
    </WidgetFrame>
  )
}

/** §24.7.6, Figure 24.3: Hironaka's proper nonprojective smooth threefold. */
export function HironakaWidget() {
  const [a, setA] = useState(3)   // deg_{Y_1} L
  const [b, setB] = useState(1)   // deg_{Z_1} L
  const [d, setD] = useState(1)   // deg_{Z_2} L
  const c = a + b                 // forced: deg_{Y_2} L = deg_{Y_1} L + deg_{Z_1} L
  const lhs = a
  const rhs = c + d
  return (
    <WidgetFrame
      title="Why Hironaka's threefold carries no ample line bundle"
      onReset={() => { setA(3); setB(1); setD(1) }}
      caption={
        <>
          Suppose <M>{String.raw`\sL`}</M> were very ample, so it has strictly positive degree on
          every curve. Flatness of <M>{String.raw`\overline{E_i} \to C_i`}</M> plus constancy of
          degree in flat families (Exercise 24.7.D) forces{' '}
          <M>{String.raw`\deg_{Y_i} \sL = \deg_{Y_{3-i}} \sL + \deg_{Z_{3-i}} \sL`}</M> for both{' '}
          <M>{String.raw`i`}</M>. Add the two relations and{' '}
          <M>{String.raw`\deg_{Z_1}\sL + \deg_{Z_2}\sL = 0`}</M> — impossible for positive numbers.
          No choice of the sliders can ever close the loop.
        </>
      }
    >
      <Row>
        <Stepper label="deg_{Y₁} L" value={a} onChange={setA} min={1} max={9} />
        <Stepper label="deg_{Z₁} L" value={b} onChange={setB} min={1} max={9} />
        <Stepper label="deg_{Z₂} L" value={d} onChange={setD} min={1} max={9} />
      </Row>
      <MD>{String.raw`\deg_{Y_2}\sL = \deg_{Y_1}\sL + \deg_{Z_1}\sL = ${a} + ${b} = ${c}`}</MD>
      <MD>{String.raw`\deg_{Y_1}\sL \overset{?}{=} \deg_{Y_2}\sL + \deg_{Z_2}\sL: \qquad ${lhs} \ne ${rhs}`}</MD>
      <Diagram
        cell={[118, 66]}
        nodes={[
          { id: 'y1', at: [0, 0], label: 'Y₁' },
          { id: 'z1', at: [1, 0], label: 'Z₁' },
          { id: 'y2', at: [0, 1], label: 'Y₂' },
          { id: 'z2', at: [1, 1], label: 'Z₂' },
        ]}
        arrows={[
          { from: 'y1', to: 'y2', label: '+' },
          { from: 'z1', to: 'y2', label: '+' },
          { from: 'y2', to: 'y1', label: '+', bend: 26 },
          { from: 'z2', to: 'y1', label: '+' },
        ]}
      />
      <Row>
        <Readout label="deg_{Z₁} + deg_{Z₂}" value={String(b + d)} />
        <Readout label="forced to be" value="0" />
      </Row>
      <Verdict
        ok={false}
        yes=""
        no={`The two relations force ${b} + ${d} = 0. Contradiction: X carries no very ample line bundle, so X is proper, smooth, and not projective.`}
      />
    </WidgetFrame>
  )
}
