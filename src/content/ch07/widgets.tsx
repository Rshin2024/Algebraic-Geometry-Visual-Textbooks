/**
 * Interactive widgets for Chapter 7, "Useful classes of morphisms of schemes".
 *
 * Each one is self-contained, deterministic, and drives a single mechanism from
 * the text: lying over, the determinant trick, the finiteness zoo, Chevalley's
 * constructible image, elimination theory.
 */
import { useState } from 'react'
import {
  WidgetFrame, Row, Readout, Slider, Toggle, Choice, Stepper,
  Plot, Axes, Curve, Dot, Seg, Note, Diagram, useFrame,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

/** All real solutions of `f(s) = a` on [lo, hi], found by sign change + bisection. */
function realRoots(f: (s: number) => number, a: number, lo = -2.4, hi = 2.4, n = 2400) {
  const out: number[] = []
  const g = (s: number) => f(s) - a
  let prev = g(lo)
  for (let i = 1; i <= n; i++) {
    const s = lo + ((hi - lo) * i) / n
    const cur = g(s)
    if (prev === 0) out.push(lo + ((hi - lo) * (i - 1)) / n)
    else if (prev * cur < 0) {
      let x0 = lo + ((hi - lo) * (i - 1)) / n
      let x1 = s
      for (let k = 0; k < 50; k++) {
        const mid = (x0 + x1) / 2
        if (g(x0) * g(mid) <= 0) x1 = mid
        else x0 = mid
      }
      out.push((x0 + x1) / 2)
    }
    prev = cur
  }
  return out
}

/** Exact integer determinant by cofactor expansion (n small). */
function det(m: number[][]): number {
  const n = m.length
  if (n === 0) return 1
  if (n === 1) return m[0][0]
  let s = 0
  for (let j = 0; j < n; j++) {
    const minor = m.slice(1).map((row) => row.filter((_, k) => k !== j))
    s += (j % 2 === 0 ? 1 : -1) * m[0][j] * det(minor)
  }
  return s
}

function Matrix({ rows, tone = '#1c1917' }: { rows: (number | string)[][]; tone?: string }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[12px]" style={{ color: tone }}>
      <span className="text-[26px] leading-none text-stone-400">(</span>
      <span className="inline-grid gap-x-2" style={{ gridTemplateColumns: `repeat(${rows[0]?.length ?? 1}, minmax(24px, auto))` }}>
        {rows.flatMap((r, i) => r.map((v, j) => (
          <span key={`${i}-${j}`} className="text-right tabular-nums">{v}</span>
        )))}
      </span>
      <span className="text-[26px] leading-none text-stone-400">)</span>
    </span>
  )
}

/* ============================================================ §7.1 widgets == */

const RHO = {
  id: { label: 'ρ(s) = s', f: (s: number) => s },
  sq: { label: 'ρ(s) = s²', f: (s: number) => s * s },
  cub: { label: 'ρ(s) = s³ − s', f: (s: number) => s * s * s - s },
} as const
type RhoKey = keyof typeof RHO

/** Property (iii): the base change of an open embedding along ρ is ρ⁻¹(U). */
export function OpenEmbeddingBaseChange() {
  const [key, setKey] = useState<RhoKey>('cub')
  const [a, setA] = useState(0.4)
  const f = RHO[key].f
  const roots = realRoots(f, a)
  return (
    <WidgetFrame
      title="Base change of an open embedding"
      onReset={() => { setKey('cub'); setA(0.4) }}
      caption={
        <>
          Take <em>Z</em> = 𝔸¹ with coordinate <em>t</em>, and let <em>U</em> = D(t − a) be the
          complement of the point t = a (hollow above). For any ρ: <em>Y</em> → <em>Z</em>, the
          fibered product U ×<sub>Z</sub> Y is just ρ⁻¹(U) — the complement of the finitely many
          points of Y over a — and it sits inside Y as an open embedding. Slide a through a
          critical value of ρ and watch two removed points collide into one.
        </>
      }
    >
      <Row>
        <Choice
          label="ρ"
          value={key}
          onChange={setKey}
          options={[
            { value: 'id', label: 's' },
            { value: 'sq', label: 's²' },
            { value: 'cub', label: 's³ − s' },
          ]}
        />
        <Slider label="a" value={a} onChange={setA} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="points removed from Y" value={roots.length} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-3, 3]} height={260}>
        <Axes grid xLabel="Y = 𝔸¹ (coordinate s)" yLabel="Z = 𝔸¹ (coordinate t)" />
        <Curve f={f} />
        <Seg from={[-2.4, a]} to={[2.4, a]} dash="4 3" stroke="#be123c" />
        <Dot x={-2.2} y={a} r={4} fill="#be123c" hollow label="t = a removed" labelDx={8} labelDy={-8} />
        {roots.map((r, i) => (
          <g key={i}>
            <Seg from={[r, a]} to={[r, 0]} dash="2 3" stroke="#be123c" width={1} />
            <Dot x={r} y={0} r={4.5} fill="#be123c" hollow />
          </g>
        ))}
        <Note x={-2.3} y={-2.7}>{`ρ⁻¹(U) = Y ∖ {${roots.map((r) => r.toFixed(2)).join(', ') || '∅'}}`}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Exercise 7.1.D: "open embedding" is not local on the source. */
export function NotLocalOnSource() {
  const [view, setView] = useState<'u1' | 'u2' | 'both'>('both')
  const w = 440
  const piece = (y: number, dim: boolean, name: string) => (
    <g opacity={dim ? 0.18 : 1}>
      <line x1={30} y1={y} x2={w - 30} y2={y} stroke="#7c3aed" strokeWidth={2} />
      <text x={w - 26} y={y + 4} fontSize={11} fill="#6d28d9">{name}</text>
    </g>
  )
  return (
    <WidgetFrame
      title="Open embedding is not local on the source"
      onReset={() => setView('both')}
      caption={
        <>
          X is a disjoint union of two copies of 𝔸¹, and π sends each copy isomorphically onto
          Y = 𝔸¹. On the open cover {'{'}U₁, U₂{'}'} of the <em>source</em>, each restriction
          π|<sub>U<sub>i</sub></sub> is an isomorphism — certainly an open embedding. But π itself
          is two-to-one, so it is not even injective. A property that can be checked on a cover of
          the target need not be checkable on a cover of the source.
        </>
      }
    >
      <Row>
        <Choice
          label="look at"
          value={view}
          onChange={setView}
          options={[
            { value: 'u1', label: 'U₁ only' },
            { value: 'u2', label: 'U₂ only' },
            { value: 'both', label: 'all of X' },
          ]}
        />
        <Readout label="π injective here?" value={view === 'both' ? 'no (2 : 1)' : 'yes'} />
        <Readout label="open embedding?" value={view === 'both' ? 'no' : 'yes'} />
      </Row>
      <svg viewBox={`0 0 ${w} 190`} className="mx-auto block h-auto w-full" style={{ maxWidth: w }}>
        <defs>
          <marker id="nlosArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#44403c" />
          </marker>
        </defs>
        <text x={30} y={18} fontSize={11} fill="#292524">X = U₁ ⊔ U₂</text>
        {piece(38, view === 'u2', 'U₁')}
        {piece(70, view === 'u1', 'U₂')}
        <line x1={w / 2} y1={90} x2={w / 2} y2={132} stroke="#44403c" strokeWidth={1.2} markerEnd="url(#nlosArrow)" />
        <text x={w / 2 + 8} y={114} fontSize={11} fill="#57534e">π</text>
        <line x1={30} y1={150} x2={w - 30} y2={150} stroke="#1c1917" strokeWidth={2} />
        <text x={w - 26} y={154} fontSize={11} fill="#292524">Y</text>
        {view === 'both' && (
          <text x={30} y={178} fontSize={11} fill="#be123c">
            every point of Y has two preimages — the map is not a bijection onto its image
          </text>
        )}
      </svg>
    </WidgetFrame>
  )
}

/* ============================================================ §7.2 widgets == */

/** Lemma 7.2.1: powers of an integral element stay in a f.g. module; powers of 1/2 do not. */
export function IntegralPowersWidget() {
  const [mode, setMode] = useState<'monic' | 'nonmonic'>('monic')
  const [b, setB] = useState(1)
  const [c, setC] = useState(1)
  const [k, setK] = useState(6)

  const rows: { k: number; text: string }[] = []
  if (mode === 'monic') {
    let p = 1, q = 0
    for (let j = 0; j <= k; j++) {
      rows.push({ k: j, text: `${p} · 1 ${q < 0 ? '−' : '+'} ${Math.abs(q)} · a` })
      const np = c * q
      const nq = p + b * q
      p = np; q = nq
    }
  } else {
    for (let j = 0; j <= k; j++) rows.push({ k: j, text: `1 / ${2 ** j}` })
  }

  return (
    <WidgetFrame
      title="Why 'integral' means 'monic'"
      onReset={() => { setMode('monic'); setB(1); setC(1); setK(6) }}
      caption={
        <>
          If a satisfies the <em>monic</em> equation a² = ba + c, every power of a falls back into
          the ℤ-module generated by 1 and a — a finitely generated module, exactly as in
          Lemma 7.2.1. If instead a only satisfies the non-monic 2a − 1 = 0, then a = 1/2 and the
          denominators 2<sup>k</sup> run away: no finitely generated ℤ-module can hold all the
          powers, so a is not integral.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'monic', label: 'monic: a² = ba + c' },
            { value: 'nonmonic', label: 'non-monic: 2a = 1' },
          ]}
        />
        {mode === 'monic' && <Slider label="b" value={b} onChange={setB} min={-3} max={3} />}
        {mode === 'monic' && <Slider label="c" value={c} onChange={setC} min={-3} max={3} />}
        <Slider label="up to k" value={k} onChange={setK} min={0} max={12} />
        <Readout label="integral over ℤ?" value={mode === 'monic' ? 'yes' : 'no'} />
      </Row>
      <div className="max-h-56 overflow-y-auto rounded border border-stone-200 bg-white p-2">
        <table className="w-full text-[12.5px]">
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="border-b border-stone-100 last:border-0">
                <td className="w-16 py-0.5 font-mono text-stone-500">a^{r.k}</td>
                <td className="py-0.5 font-mono text-stone-900">= {r.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {mode === 'monic'
          ? 'Every row lies in ℤ · 1 + ℤ · a — one fixed finitely generated module.'
          : 'Each row needs a strictly bigger denominator than the last, so no single finitely generated ℤ-module contains them all.'}
      </p>
    </WidgetFrame>
  )
}

/** The sneaky trick behind Lemma 7.2.1 and Nakayama 7.2.8: det(Id − Z) ≡ 1 (mod I). */
export function DeterminantTrickWidget() {
  const [n, setN] = useState(3)
  const [p, setP] = useState<'2' | '3' | '5'>('3')
  const [seed, setSeed] = useState(2)
  const P = Number(p)

  const Z: number[][] = []
  for (let i = 0; i < n; i++) {
    const row: number[] = []
    for (let j = 0; j < n; j++) row.push(P * (((seed + 2 * i + 3 * j) % 5) - 2))
    Z.push(row)
  }
  const IdZ = Z.map((r, i) => r.map((v, j) => (i === j ? 1 : 0) - v))
  const d = det(IdZ)
  const dmod = ((d % P) + P) % P

  return (
    <WidgetFrame
      title="The determinant trick"
      onReset={() => { setN(3); setP('3'); setSeed(2) }}
      caption={
        <>
          Every entry of Z lies in the ideal I = (p) ⊂ ℤ. Expanding det(Id<sub>n</sub> − Z), each
          term other than the product of the diagonal 1's picks up at least one factor from I, so
          the determinant is always ≡ 1 (mod I). That single observation proves both Lemma 7.2.1
          (there, with a Id − [b<sub>ij</sub>] in place of Id − Z) and Nakayama's Lemma 7.2.8.
        </>
      }
    >
      <Row>
        <Slider label="n" value={n} onChange={setN} min={1} max={4} />
        <Choice
          label="I = (p), p ="
          value={p}
          onChange={setP}
          options={[{ value: '2', label: '2' }, { value: '3', label: '3' }, { value: '5', label: '5' }]}
        />
        <Stepper label="shuffle" value={seed} onChange={setSeed} min={0} max={9} />
      </Row>
      <div className="flex flex-wrap items-center gap-4 py-1">
        <span className="text-[12.5px] text-stone-600">Z =</span>
        <Matrix rows={Z} tone="#6d28d9" />
        <span className="text-[12.5px] text-stone-600">Id − Z =</span>
        <Matrix rows={IdZ} />
      </div>
      <Row>
        <Readout label="det(Id − Z)" value={d} />
        <Readout label={`det mod ${P}`} value={dmod} />
        <Readout label="≡ 1 (mod I)?" value={dmod === 1 ? 'always' : 'never happens'} />
      </Row>
    </WidgetFrame>
  )
}

type LOEx = 'zi' | 'sqrt2' | 'loc'
const LO_DATA: Record<LOEx, { down: string[]; up: string[][]; title: string; integral: boolean }> = {
  zi: {
    title: 'ℤ ⊂ ℤ[i]  (integral extension)',
    integral: true,
    down: ['(2)', '(3)', '(5)', '(7)', '(11)', '(13)', '(17)', '(19)'],
    up: [['(1+i)'], ['(3)'], ['(2+i)', '(2−i)'], ['(7)'], ['(11)'], ['(3+2i)', '(3−2i)'], ['(4+i)', '(4−i)'], ['(19)']],
  },
  sqrt2: {
    title: 'ℤ ⊂ ℤ[√2]  (integral extension)',
    integral: true,
    down: ['(2)', '(3)', '(5)', '(7)', '(11)', '(13)', '(17)', '(19)'],
    up: [['(√2)'], ['(3)'], ['(5)'], ['(3+√2)', '(3−√2)'], ['(11)'], ['(13)'], ['(5+2√2)', '(5−2√2)'], ['(19)']],
  },
  loc: {
    title: 'k[t] ⊂ k[t, 1/t]  (not integral)',
    integral: false,
    down: ['(t)', '(t−1)', '(t−2)', '(t−3)', '(t−4)', '(t−5)', '(t−6)', '(t−7)'],
    up: [[], ['(t−1)'], ['(t−2)'], ['(t−3)'], ['(t−4)'], ['(t−5)'], ['(t−6)'], ['(t−7)']],
  },
}

/** Figure 7.1: over every prime downstairs there is a prime upstairs. */
export function LyingOverWidget() {
  const [ex, setEx] = useState<LOEx>('zi')
  const [sel, setSel] = useState(2)
  const data = LO_DATA[ex]
  const w = 470
  const x = (i: number) => 34 + (i * (w - 74)) / (data.down.length - 1)

  return (
    <WidgetFrame
      title="Lying over"
      onReset={() => { setEx('zi'); setSel(2) }}
      caption={
        <>
          Pick a prime downstairs and look straight up. For an integral extension the Lying Over
          Theorem 7.2.5 guarantees the column above it is never empty — that is exactly the
          statement that Spec A → Spec B is surjective. Switch to the localization k[t] ⊂ k[t, 1/t],
          which is <em>not</em> integral (1/t satisfies no monic equation over k[t]), and the point
          (t) downstairs loses its column.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'zi', label: 'ℤ ⊂ ℤ[i]' },
            { value: 'sqrt2', label: 'ℤ ⊂ ℤ[√2]' },
            { value: 'loc', label: 'k[t] ⊂ k[t,1/t]' },
          ]}
        />
        <Stepper label="fiber over point #" value={sel} onChange={setSel} min={0} max={data.down.length - 1} />
        <Readout label="fiber size" value={data.up[sel].length} />
        <Readout label="surjective?" value={data.integral ? 'yes' : 'no'} />
      </Row>
      <svg viewBox={`0 0 ${w} 176`} className="mx-auto block h-auto w-full" style={{ maxWidth: w }}>
        <text x={12} y={16} fontSize={11} fill="#292524">Spec A</text>
        <line x1={20} y1={52} x2={w - 20} y2={52} stroke="#44403c" strokeWidth={1.3} />
        <line x1={20} y1={128} x2={w - 20} y2={128} stroke="#44403c" strokeWidth={1.3} />
        <text x={12} y={158} fontSize={11} fill="#292524">Spec B</text>
        {data.down.map((lab, i) => {
          const hot = i === sel
          const ups = data.up[i]
          return (
            <g key={i}>
              {ups.map((u, j) => {
                const dx = ups.length === 1 ? 0 : (j === 0 ? -11 : 11)
                return (
                  <g key={j}>
                    <line
                      x1={x(i) + dx} y1={52} x2={x(i)} y2={128}
                      stroke={hot ? '#7c3aed' : '#d6d3d1'} strokeWidth={hot ? 1.6 : 1}
                    />
                    <circle cx={x(i) + dx} cy={52} r={hot ? 4.6 : 3.4} fill={hot ? '#6d28d9' : '#57534e'} />
                    {hot && <text x={x(i) + dx} y={38} fontSize={10} textAnchor="middle" fill="#6d28d9">{u}</text>}
                  </g>
                )
              })}
              {ups.length === 0 && hot && (
                <text x={x(i)} y={40} fontSize={10} textAnchor="middle" fill="#be123c">nothing above</text>
              )}
              <circle cx={x(i)} cy={128} r={hot ? 4.6 : 3.4} fill={hot ? '#6d28d9' : '#1c1917'} />
              <text x={x(i)} y={146} fontSize={10} textAnchor="middle" fill={hot ? '#6d28d9' : '#57534e'}>{lab}</text>
            </g>
          )
        })}
      </svg>
      <p className="text-[12.5px] text-stone-600">{data.title}</p>
    </WidgetFrame>
  )
}

/** Exercise 7.2.F: extend a partial lift of a chain of primes. */
export function GoingUpWidget() {
  const [m, setM] = useState(1)
  const qs = ['𝔮₁', '𝔮₂', '𝔮₃']
  const nodes = [
    ...qs.map((q, i) => ({ id: `q${i}`, at: [1, 2 - i] as [number, number], label: q })),
    ...qs.slice(0, m).map((_, i) => ({ id: `p${i}`, at: [0, 2 - i] as [number, number], label: `𝔭${'₁₂₃'[i]}` })),
    ...qs.slice(m).map((_, i) => ({ id: `n${i}`, at: [0, 2 - (i + m)] as [number, number], label: '?' })),
  ]
  const arrows = [
    { from: 'q0', to: 'q1', label: '⊂' },
    { from: 'q1', to: 'q2', label: '⊂' },
    ...qs.slice(0, m).map((_, i) => ({ from: `p${i}`, to: `q${i}`, label: 'lies over' })),
  ]
  return (
    <WidgetFrame
      title="Going up, one prime at a time"
      onReset={() => setM(1)}
      caption={
        <>
          Downstairs sits a chain 𝔮₁ ⊂ 𝔮₂ ⊂ 𝔮₃ in B. Suppose the first m of them have already been
          lifted to a chain in A. Exercise 7.2.F says the lift can always be continued: pass to
          A/𝔭<sub>m</sub> over B/𝔮<sub>m</sub>, which is again an integral extension, and apply
          Lying Over to the image of 𝔮<sub>m+1</sub>. Slide m to watch the chain climb.
        </>
      }
    >
      <Row>
        <Slider label="already lifted, m =" value={m} onChange={setM} min={1} max={3} />
        <Readout label="still to lift" value={3 - m} />
      </Row>
      <Diagram nodes={nodes} arrows={arrows} cell={[150, 60]} />
    </WidgetFrame>
  )
}

/** Nakayama version 2: the "finitely generated" hypothesis is doing real work. */
export function NakayamaWidget() {
  const [which, setWhich] = useState<'tors' | 'free' | 'q'>('tors')
  const [e, setE] = useState(3)
  const p = 3
  const info = {
    tors: { name: `M = ℤ/${p}^${e}`, fg: true, eq: false, zero: false, gens: 1 },
    free: { name: 'M = ℤ₍₃₎', fg: true, eq: false, zero: false, gens: 1 },
    q: { name: 'M = ℚ', fg: false, eq: true, zero: false, gens: 0 },
  }[which]
  return (
    <WidgetFrame
      title="Nakayama needs 'finitely generated'"
      onReset={() => { setWhich('tors'); setE(3) }}
      caption={
        <>
          Work over the local ring A = ℤ₍₃₎ with I = (3), its maximal ideal. Nakayama's Lemma
          version 2 says: if M is finitely generated and M = IM, then M = 0. Every finitely
          generated example here has M ≠ IM — the quotient M/IM is a nonzero vector space over the
          residue field. The one module with M = IM, namely ℚ, is not finitely generated, and it is
          certainly not zero.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'tors', label: 'ℤ/3^e' },
            { value: 'free', label: 'ℤ₍₃₎' },
            { value: 'q', label: 'ℚ' },
          ]}
        />
        {which === 'tors' && <Slider label="e" value={e} onChange={setE} min={1} max={6} />}
      </Row>
      <Row>
        <Readout label="module" value={info.name} />
        <Readout label="finitely generated?" value={info.fg ? 'yes' : 'no'} />
        <Readout label="M = IM?" value={info.eq ? 'yes' : 'no'} />
        <Readout label="dim M/IM" value={info.gens} />
        <Readout label="M = 0?" value={info.zero ? 'yes' : 'no'} />
      </Row>
      <p className="text-[12.5px] text-stone-600">
        {info.fg
          ? 'Finitely generated and M ≠ IM — no contradiction, and Nakayama says nothing.'
          : 'Here M = IM but M ≠ 0. The determinant trick breaks down: there is no finite generating set to feed into the matrix.'}
      </p>
    </WidgetFrame>
  )
}

/* ============================================================ §7.3 widgets == */

/** The heart of the Qcqs Lemma: localization commutes with *finite* products. */
export function LocalizationVsProductWidget() {
  const [n, setN] = useState(4)
  const [inf, setInf] = useState(false)
  const shown = Math.min(n, 8)
  const tuple = Array.from({ length: shown }, (_, i) => (i === 0 ? '1' : `1/t^${i}`))
  return (
    <WidgetFrame
      title="Why 'quasicompact quasiseparated' is exactly the hypothesis"
      onReset={() => { setN(4); setInf(false) }}
      caption={
        <>
          The proof of the Qcqs Lemma 7.3.5 identifies Γ(X, 𝒪<sub>X</sub>)<sub>s</sub> and
          Γ(X<sub>s</sub>, 𝒪<sub>X</sub>) as the kernel of the <em>same</em> map — and that step
          needs localization to commute with the products, which is true only for finite products.
          Quasicompactness gives finitely many affines A<sub>i</sub>; quasiseparatedness gives
          finitely many affines A<sub>ijk</sub> in each overlap. Turn on "infinitely many factors"
          and the element below stops having a common denominator.
        </>
      }
    >
      <Row>
        <Slider label="number of factors" value={n} onChange={setN} min={1} max={8} />
        <Toggle label="infinitely many factors" value={inf} onChange={setInf} />
        <Readout label="clears denominators?" value={inf ? 'no single power of t works' : `t^${Math.max(0, n - 1)}`} />
      </Row>
      <div className="rounded border border-stone-200 bg-white p-2 font-mono text-[12.5px] text-stone-800">
        ( {tuple.join(' , ')}{inf ? ' , 1/t^8 , 1/t^9 , …' : ''} )
        <div className="mt-1 text-[12px] text-stone-500">
          {inf
            ? 'lies in ∏ (k[t])_t  but not in (∏ k[t])_t'
            : `= t^-${Math.max(0, n - 1)} · ( ${Array.from({ length: shown }, (_, i) => `t^${Math.max(0, n - 1 - i)}`).join(' , ')} ) ∈ (∏ k[t])_t`}
        </div>
      </div>
    </WidgetFrame>
  )
}

type ZooKey = 'branched' | 'closedemb' | 'punct1' | 'punct2' | 'qbar' | 'ct' | 'pn' | 'an'
const PROPS = [
  'quasicompact', 'quasiseparated', 'affine', 'finite', 'integral',
  'closed', 'locally of finite type', 'finite type', 'quasifinite', 'finite presentation',
] as const
const ZOO: Record<ZooKey, { name: string; bits: boolean[]; why: string }> = {
  branched: {
    name: 'Spec k[t] → Spec k[u],  u ↦ p(t)',
    bits: [true, true, true, true, true, true, true, true, true, true],
    why: 'k[t] is generated as a k[u]-module by 1, t, …, tⁿ⁻¹, so the morphism is finite — and finite morphisms have every finiteness property in the list.',
  },
  closedemb: {
    name: 'Spec k[t]/(t) → Spec k[t]',
    bits: [true, true, true, true, true, true, true, true, true, true],
    why: 'A/I is generated as an A-module by the single element 1, so this closed embedding is finite (Example 2 of §7.3.8).',
  },
  punct1: {
    name: '𝔸¹_ℂ ∖ {0} → 𝔸¹_ℂ',
    bits: [true, true, true, false, false, false, true, true, true, true],
    why: 'Affine, since 𝔸¹ ∖ {0} = Spec ℂ[t, 1/t]; but ℂ[t,1/t] is not a finite ℂ[t]-module, so the map is not finite (Exercise 7.3.L). Its image is not closed.',
  },
  punct2: {
    name: '𝔸²_k ∖ {(0,0)} → 𝔸²_k',
    bits: [true, true, false, false, false, false, true, true, true, true],
    why: 'Finite fibers, but 𝔸²_k ∖ {(0,0)} is not affine (§4.4.1), so this is not affine and hence not finite (Example 7.3.9).',
  },
  qbar: {
    name: 'Spec ℚ̄ → Spec ℚ',
    bits: [true, true, true, false, true, true, false, false, false, false],
    why: 'ℚ ↪ ℚ̄ is integral (every algebraic number is a root of a monic rational polynomial) but ℚ̄ is not a finite ℚ-module, and not even a finitely generated ℚ-algebra.',
  },
  ct: {
    name: 'Spec ℂ(t) → Spec ℂ',
    bits: [true, true, true, false, false, true, false, false, false, false],
    why: 'One point over one point, so the fibers are finite — but t is transcendental, so the map is neither integral nor of finite type, and therefore not quasifinite (§7.3.14).',
  },
  pn: {
    name: 'ℙⁿ_A → Spec A  (n ≥ 1)',
    bits: [true, true, false, false, false, true, true, true, false, true],
    why: 'Of finite type: covered by n + 1 copies of Spec A[x₁,…,xₙ]. Closed by the Fundamental Theorem of Elimination Theory 7.4.7. Not affine and not quasifinite, since the fibers are positive-dimensional.',
  },
  an: {
    name: '𝔸ⁿ_B → Spec B  (n ≥ 1)',
    bits: [true, true, true, false, false, false, true, true, false, true],
    why: 'Affine and of finite type, but the image of the closed set V(ux − 1) ⊂ 𝔸¹_{k[u]} is D(u), which is not closed. (This morphism is instead open — see §7.4.)',
  },
}

/** A tour of the gazillion finiteness conditions of §7.3. */
export function MorphismZoo() {
  const [k, setK] = useState<ZooKey>('branched')
  const e = ZOO[k]
  return (
    <WidgetFrame
      title="The gazillion conditions, on eight morphisms"
      onReset={() => setK('branched')}
      caption={
        <>
          Every class in §7.3 is local on the target, closed under composition, and closed under
          base change. Here are eight morphisms run through the whole list at once. Note how
          "finite" sits at the top (finite = integral + finite type, Exercise 7.3.P) and how the two
          punctured examples show that finite fibers are not enough.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={[
            { value: 'branched', label: 'branched cover' },
            { value: 'closedemb', label: 'closed embedding' },
            { value: 'punct1', label: '𝔸¹ ∖ 0' },
            { value: 'punct2', label: '𝔸² ∖ 0' },
            { value: 'qbar', label: 'ℚ̄/ℚ' },
            { value: 'ct', label: 'ℂ(t)/ℂ' },
            { value: 'pn', label: 'ℙⁿ_A' },
            { value: 'an', label: '𝔸ⁿ_B' },
          ]}
        />
      </Row>
      <p className="py-1 font-mono text-[13px] text-stone-900">{e.name}</p>
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
        {PROPS.map((p, i) => (
          <span
            key={p}
            className={`rounded px-2 py-0.5 text-[12px] ring-1 ${
              e.bits[i] ? 'bg-emerald-50 text-emerald-900 ring-emerald-200' : 'bg-rose-50 text-rose-900 ring-rose-200'
            }`}
          >
            {e.bits[i] ? '✓' : '✗'} {p}
          </span>
        ))}
      </div>
      <p className="mt-2 text-[12.5px] text-stone-600">{e.why}</p>
    </WidgetFrame>
  )
}

/** Figure 7.2: the branched cover 𝔸¹ → 𝔸¹, u ↦ p(t). */
export function BranchedCoverWidget() {
  const [n, setN] = useState(3)
  const [lam, setLam] = useState(1.6)
  const [u, setU] = useState(0.3)
  const p = (t: number) => t ** n - lam * t
  const fiber = realRoots(p, u, -1.9, 1.9)
  return (
    <WidgetFrame
      title="A branched cover"
      onReset={() => { setN(3); setLam(1.6); setU(0.3) }}
      caption={
        <>
          The horizontal line is the fiber over the point u of the "u-line"; the hollow dots below
          are its preimages on the "t-line". Over a general u there are exactly n of them (counted
          over k̄, with multiplicity); over the branch points two of them merge. Whatever u does,
          k[t] stays generated as a k[u]-module by 1, t, …, t<sup>n−1</sup>, so the morphism is
          finite — and, as promised in §7.3.8, finite-to-one and closed.
        </>
      }
    >
      <Row>
        <Slider label="deg p = n" value={n} onChange={setN} min={2} max={5} />
        <Slider label="λ" value={lam} onChange={setLam} min={0} max={3} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label="u" value={u} onChange={setU} min={-3} max={3} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="p(t)" value={`t^${n} − ${lam.toFixed(2)} t`} />
        <Readout label="real preimages" value={fiber.length} />
        <Readout label="over k̄, with multiplicity" value={n} />
      </Row>
      <Plot xDomain={[-1.9, 1.9]} yDomain={[-3, 3]} height={270}>
        <Axes grid xLabel="t-line" yLabel="u-line" />
        <Curve f={p} />
        <Seg from={[-1.9, u]} to={[1.9, u]} dash="4 3" stroke="#be123c" />
        {fiber.map((r, i) => (
          <g key={i}>
            <Seg from={[r, u]} to={[r, 0]} dash="2 3" stroke="#be123c" width={1} />
            <Dot x={r} y={0} r={4.5} fill="#be123c" hollow />
          </g>
        ))}
        <Note x={-1.85} y={u + 0.18} fill="#be123c">u</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Figure 7.3: Spec k[t]/I → Spec k[t] for a fat point. */
export function ClosedEmbeddingWidget() {
  const [a, setA] = useState(0)
  const [m, setM] = useState(1)
  const [second, setSecond] = useState(false)
  const [bq, setBq] = useState(1.5)
  const [nn, setNn] = useState(1)
  const dim = m + (second ? nn : 0)
  const ideal = `(t ${a < 0 ? '+' : '−'} ${Math.abs(a).toFixed(1)})${m > 1 ? `^${m}` : ''}` +
    (second ? ` (t ${bq < 0 ? '+' : '−'} ${Math.abs(bq).toFixed(1)})${nn > 1 ? `^${nn}` : ''}` : '')
  return (
    <WidgetFrame
      title="A closed embedding is finite"
      onReset={() => { setA(0); setM(1); setSecond(false); setBq(1.5); setNn(1) }}
      caption={
        <>
          Figure 7.3 is the case I = (t): a single reduced point sitting inside the t-line. Raise
          the multiplicity and the point gets fat (the halo), but the quotient k[t]/I is still
          generated as a k[t]-module by the single element 1 — that is all "finite" asks for. The
          readout is dim<sub>k</sub> k[t]/I, the number of points counted with multiplicity.
        </>
      }
    >
      <Row>
        <Slider label="a" value={a} onChange={setA} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label="multiplicity m" value={m} onChange={setM} min={1} max={5} />
        <Toggle label="add a second point" value={second} onChange={setSecond} />
      </Row>
      {second && (
        <Row>
          <Slider label="b" value={bq} onChange={setBq} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
          <Slider label="multiplicity n" value={nn} onChange={setNn} min={1} max={5} />
        </Row>
      )}
      <Row>
        <Readout label="I" value={ideal} />
        <Readout label="dim_k k[t]/I" value={dim} />
        <Readout label="module generators" value={1} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-0.6, 0.6]} height={130}>
        <Axes ticks xLabel="Spec k[t]" />
        <Dot x={a} y={0} r={3 + 3 * m} fill="#a78bfa66" />
        <Dot x={a} y={0} r={3.6} fill="#1c1917" />
        {second && <Dot x={bq} y={0} r={3 + 3 * nn} fill="#a78bfa66" />}
        {second && <Dot x={bq} y={0} r={3.6} fill="#1c1917" />}
      </Plot>
    </WidgetFrame>
  )
}

/** Figure 7.4: the normalization of the nodal cubic. */
export function NodalNormalizationWidget() {
  const [t, setT] = useState(0.7)
  const [restrict, setRestrict] = useState(false)
  const x = t * t - 1
  const y = t * t * t - t
  const atNode = Math.abs(t * t - 1) < 0.02
  return (
    <WidgetFrame
      title="Normalizing the nodal cubic"
      onReset={() => { setT(0.7); setRestrict(false) }}
      caption={
        <>
          The map t ↦ (t² − 1, t³ − t) sweeps the line onto the curve y² = x² + x³. It is finite:
          k[t] is generated as a k[x,y]/(y² − x² − x³)-module by 1 and t. It is injective except at
          t = ±1, which both land on the node. Switch on the restriction and the map becomes an
          isomorphism D(t² − 1) → D(x) — this is the "away from the node" claim in the text.
        </>
      }
    >
      <Row>
        <Slider label="t" value={t} onChange={setT} min={-2} max={2} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="restrict to D(t² − 1) → D(x)" value={restrict} onChange={setRestrict} />
        <Readout label="(x, y)" value={`(${x.toFixed(2)}, ${y.toFixed(2)})`} />
        <Readout label="fiber size" value={atNode ? 2 : 1} />
      </Row>
      <Plot xDomain={[-1.6, 2.2]} yDomain={[-2.2, 2.2]} height={280}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamNodal restrict={restrict} />
        {!restrict && <Dot x={0} y={0} r={4} fill="#be123c" label="node" labelDx={8} labelDy={-6} />}
        <Dot x={x} y={y} r={5} fill="#6d28d9" />
        {atNode && <Note x={0.12} y={0.3} fill="#be123c">t = +1 and t = −1 both land here</Note>}
      </Plot>
      <Plot xDomain={[-2.1, 2.1]} yDomain={[-0.5, 0.5]} height={110}>
        <Axes ticks xLabel="Spec k[t]" />
        {restrict && <Dot x={1} y={0} r={4.5} fill="#be123c" hollow />}
        {restrict && <Dot x={-1} y={0} r={4.5} fill="#be123c" hollow />}
        <Dot x={t} y={0} r={5} fill="#6d28d9" label="t" labelDx={7} labelDy={-8} />
      </Plot>
    </WidgetFrame>
  )
}

function ParamNodal({ restrict }: { restrict: boolean }) {
  const f = useFrame()
  const pts: string[] = []
  for (let i = 0; i <= 600; i++) {
    const tt = -2 + (4 * i) / 600
    if (restrict && Math.abs(tt * tt - 1) < 0.06) { pts.push('') ; continue }
    const px = f.sx(tt * tt - 1), py = f.sy(tt * tt * tt - tt)
    pts.push(`${pts.length === 0 || pts[pts.length - 1] === '' ? 'M' : 'L'}${px.toFixed(2)},${py.toFixed(2)}`)
  }
  return <path d={pts.filter(Boolean).join(' ')} fill="none" stroke="#7c3aed" strokeWidth={2} />
}

const FIN_FACTORS = [
  { key: 'f8', name: '𝔽₈', deg: 3, len: 1, dim2: 3 },
  { key: 'f4xy', name: '𝔽₄[x,y]/(x²,y⁴)', deg: 2, len: 8, dim2: 16 },
  { key: 'f4t', name: '𝔽₄[t]/(t⁹)', deg: 2, len: 9, dim2: 18 },
  { key: 'f2', name: '𝔽₂', deg: 1, len: 1, dim2: 1 },
] as const

/** Figure 7.5: a finite morphism to Spec k is a finite discrete set of fat points. */
export function FiniteOverFieldWidget() {
  const [on, setOn] = useState<boolean[]>([true, true, true, true])
  const chosen = FIN_FACTORS.filter((_, i) => on[i])
  const total = chosen.reduce((s, f) => s + f.dim2, 0)
  const w = 440
  return (
    <WidgetFrame
      title="Finite over a field"
      onReset={() => setOn([true, true, true, true])}
      caption={
        <>
          Exercise 7.3.H: a scheme finite over Spec k is a finite discrete set of points, each with
          residue field a finite extension of k. The example in the text is
          Spec(𝔽₈ × 𝔽₄[x,y]/(x²,y⁴) × 𝔽₄[t]/(t⁹) × 𝔽₂) → Spec 𝔽₂. Following the caption of
          Figure 7.5, the <em>dot</em> size shows the size of the residue field, while the halo
          shows the length — the nilpotent fuzz that the picture cannot otherwise see.
        </>
      }
    >
      <Row>
        {FIN_FACTORS.map((f, i) => (
          <Toggle
            key={f.key}
            label={f.name}
            value={on[i]}
            onChange={(v) => setOn((o) => o.map((x, j) => (j === i ? v : x)))}
          />
        ))}
      </Row>
      <Row>
        <Readout label="points" value={chosen.length} />
        <Readout label="dim over 𝔽₂" value={total} />
      </Row>
      <svg viewBox={`0 0 ${w} 170`} className="mx-auto block h-auto w-full" style={{ maxWidth: w }}>
        <defs>
          <marker id="fofArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#44403c" />
          </marker>
        </defs>
        {chosen.map((f, i) => {
          const cx = 60 + (i * (w - 160)) / Math.max(1, chosen.length - 1 || 1)
          return (
            <g key={f.key}>
              <circle cx={cx} cy={44} r={4 + 1.8 * f.len} fill="#a78bfa44" />
              <circle cx={cx} cy={44} r={2 + 2.2 * f.deg} fill="#1c1917" />
              <text x={cx} y={16} fontSize={10} textAnchor="middle" fill="#57534e">{f.name}</text>
            </g>
          )
        })}
        <line x1={w / 2} y1={92} x2={w / 2} y2={126} stroke="#44403c" strokeWidth={1.2} markerEnd="url(#fofArrow)" />
        <circle cx={w / 2} cy={142} r={4} fill="#1c1917" />
        <text x={w / 2 + 12} y={146} fontSize={11} fill="#292524">Spec 𝔽₂</text>
      </svg>
    </WidgetFrame>
  )
}

const FT_CASES = {
  poly: { name: 'A = k[t]', alg: '1 (namely t)', mod: '∞', finite: false, ft: true },
  trunc: { name: 'A = k[t]/(tⁿ)', alg: '1 (namely t)', mod: 'n', finite: true, ft: true },
  loc: { name: 'A = k[t, 1/t]', alg: '2 (t and 1/t)', mod: '∞', finite: false, ft: true },
  frac: { name: 'A = k(t)', alg: '∞', mod: '∞', finite: false, ft: false },
} as const
type FTKey = keyof typeof FT_CASES

/** Finite (module) vs finite type (algebra). */
export function FiniteVsFiniteTypeWidget() {
  const [k, setK] = useState<FTKey>('poly')
  const [n, setN] = useState(4)
  const c = FT_CASES[k]
  const basis =
    k === 'trunc' ? Array.from({ length: n }, (_, i) => (i === 0 ? '1' : `t^${i}`))
      : k === 'poly' ? ['1', 't', 't²', 't³', 't⁴', '…']
        : k === 'loc' ? ['…', '1/t²', '1/t', '1', 't', 't²', '…']
          : ['1', 't', '1/(t−1)', '1/(t²+1)', '…']
  return (
    <WidgetFrame
      title="Finite vs. finite type"
      onReset={() => { setK('poly'); setN(4) }}
      caption={
        <>
          "Finite" means finitely generated as a <em>module</em>; "finite type" means finitely
          generated as an <em>algebra</em>. The warning in §7.3.8 is that the first is much stronger
          than the second. k[t] needs only one algebra generator over k but infinitely many module
          generators, so 𝔸¹<sub>k</sub> → Spec k is of finite type and not finite.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={[
            { value: 'poly', label: 'k[t]' },
            { value: 'trunc', label: 'k[t]/(tⁿ)' },
            { value: 'loc', label: 'k[t,1/t]' },
            { value: 'frac', label: 'k(t)' },
          ]}
        />
        {k === 'trunc' && <Slider label="n" value={n} onChange={setN} min={1} max={8} />}
      </Row>
      <Row>
        <Readout label="algebra generators over k" value={c.alg} />
        <Readout label="dim_k A" value={k === 'trunc' ? n : c.mod} />
        <Readout label="finite?" value={c.finite ? 'yes' : 'no'} />
        <Readout label="finite type?" value={c.ft ? 'yes' : 'no'} />
      </Row>
      <div className="flex flex-wrap gap-1 rounded border border-stone-200 bg-white p-2 font-mono text-[12px]">
        {basis.map((b, i) => (
          <span key={i} className="rounded bg-violet-50 px-1.5 py-0.5 text-violet-900 ring-1 ring-violet-200">{b}</span>
        ))}
      </div>
    </WidgetFrame>
  )
}

/** Exercise 7.3.R: Frobenius permutes k̄-points in orbits, but fixes closed points. */
export function FrobeniusWidget() {
  const [p, setP] = useState<'2' | '3' | '5'>('2')
  const [d, setD] = useState(4)
  const P = Number(p)
  const w = 400, cx = w / 2, cy = 110, R = 74
  return (
    <WidgetFrame
      title="Frobenius on points"
      onReset={() => { setP('2'); setD(4) }}
      caption={
        <>
          Over K = 𝔽̄<sub>p</sub>, the Frobenius F sends the point α to α<sup>p</sup>. An α of degree
          d over 𝔽<sub>p</sub> sits in an orbit of exactly d points, so F<sup>d</sup> fixes it but no
          smaller power does. Since 𝔽̄<sub>p</sub> contains elements of every degree, <em>no</em>
          power of F is the identity on the set of points — part (c) of Exercise 7.3.R. Over
          k = 𝔽<sub>q</sub> with q = p<sup>r</sup> the closed points <em>are</em> these orbits, and
          F<sup>r</sup> fixes each one: that is part (a), where F<sup>r</sup> is the identity on
          sets but not the identity morphism.
        </>
      }
    >
      <Row>
        <Choice
          label="p"
          value={p}
          onChange={setP}
          options={[{ value: '2', label: '2' }, { value: '3', label: '3' }, { value: '5', label: '5' }]}
        />
        <Slider label="degree d" value={d} onChange={setD} min={1} max={7} />
        <Readout label="orbit size" value={d} />
        <Readout label="smallest m with F^m = id here" value={d} />
      </Row>
      <svg viewBox={`0 0 ${w} 220`} className="mx-auto block h-auto w-full" style={{ maxWidth: w }}>
        <defs>
          <marker id="frobArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#6d28d9" />
          </marker>
        </defs>
        {Array.from({ length: d }, (_, i) => {
          const th = -Math.PI / 2 + (2 * Math.PI * i) / d
          const th2 = -Math.PI / 2 + (2 * Math.PI * ((i + 1) % d)) / d
          const x1 = cx + R * Math.cos(th), y1 = cy + R * Math.sin(th)
          const x2 = cx + R * Math.cos(th2), y2 = cy + R * Math.sin(th2)
          const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1
          return (
            <g key={i}>
              {d > 1 && (
                <line
                  x1={x1 + (dx / L) * 13} y1={y1 + (dy / L) * 13}
                  x2={x2 - (dx / L) * 13} y2={y2 - (dy / L) * 13}
                  stroke="#6d28d9" strokeWidth={1.2} markerEnd="url(#frobArrow)"
                />
              )}
              <circle cx={x1} cy={y1} r={4.5} fill="#1c1917" />
              <text x={cx + (R + 18) * Math.cos(th)} y={cy + (R + 18) * Math.sin(th) + 4} fontSize={10.5} textAnchor="middle" fill="#44403c">
                {i === 0 ? 'α' : `α^${P}${i > 1 ? `^${i}` : ''}`}
              </text>
            </g>
          )
        })}
        {d === 1 && <text x={cx} y={cy + 32} fontSize={11} textAnchor="middle" fill="#57534e">F fixes this point</text>}
        <text x={cx} y={206} fontSize={11} textAnchor="middle" fill="#57534e">
          one closed point of 𝔸¹ over 𝔽{P}, of degree {d}
        </text>
      </svg>
    </WidgetFrame>
  )
}

/* ============================================================ §7.4 widgets == */

function ImageShade() {
  const f = useFrame()
  return (
    <g>
      <rect x={f.pad} y={f.pad} width={f.w - 2 * f.pad} height={f.h - 2 * f.pad} fill="#a78bfa2e" />
      <line x1={f.sx(0)} y1={f.pad} x2={f.sx(0)} y2={f.h - f.pad} stroke="#fff" strokeWidth={7} />
    </g>
  )
}

/** Figure 7.6: the image of (x, y) ↦ (x, xy). */
export function ChevalleyImageWidget() {
  const [x, setX] = useState(0.8)
  const [y, setY] = useState(1.2)
  const [shade, setShade] = useState(true)
  const collapsed = Math.abs(x) < 1e-9
  return (
    <WidgetFrame
      title="The image of (x, y) ↦ (x, xy)"
      onReset={() => { setX(0.8); setY(1.2); setShade(true) }}
      caption={
        <>
          Slide x. For x ≠ 0 the vertical line {'{'}x{'}'} × 𝔸¹ maps <em>onto</em> the vertical line
          u = x. At x = 0 the whole line collapses to the single point (0,0). So the image is
          {' '}{'{'}u ≠ 0{'}'} ∪ {'{'}(0,0){'}'} — an open set union a closed point, a constructible
          set that is neither open nor closed nor locally closed.
        </>
      }
    >
      <Row>
        <Slider label="x" value={x} onChange={setX} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
        <Slider label="y" value={y} onChange={setY} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
        <Toggle label="shade the image" value={shade} onChange={setShade} />
        <Readout label="(u, v)" value={`(${x.toFixed(2)}, ${(x * y).toFixed(2)})`} />
      </Row>
      <div className="flex flex-wrap justify-center gap-2">
        <div>
          <p className="text-center text-[12px] text-stone-500">source 𝔸²  (x, y)</p>
          <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} width={228} height={228} pad={20}>
            <Axes grid xLabel="x" yLabel="y" />
            <Seg from={[x, -2.2]} to={[x, 2.2]} stroke="#7c3aed" width={2} />
            <Dot x={x} y={y} r={5} fill="#6d28d9" />
          </Plot>
        </div>
        <div>
          <p className="text-center text-[12px] text-stone-500">target 𝔸²  (u, v)</p>
          <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} width={228} height={228} pad={20}>
            {shade && <ImageShade />}
            <Axes grid xLabel="u" yLabel="v" />
            {collapsed
              ? <Dot x={0} y={0} r={5.5} fill="#be123c" />
              : <Seg from={[x, -2.2]} to={[x, 2.2]} stroke="#7c3aed" width={2} />}
            <Dot x={0} y={0} r={4} fill="#be123c" />
            <Dot x={x} y={x * y} r={5} fill="#6d28d9" />
          </Plot>
        </div>
      </div>
      <p className="text-[12.5px] text-stone-600">
        {collapsed
          ? 'x = 0: the entire line is crushed onto the origin, which is why the origin is back in the image.'
          : `x = ${x.toFixed(2)} ≠ 0: the line maps isomorphically onto u = ${x.toFixed(2)}.`}
      </p>
    </WidgetFrame>
  )
}

/** Constructible subsets of 𝔸¹, and Exercise 7.4.B. */
export function ConstructibleWidget() {
  const N = 12
  const [pts, setPts] = useState<boolean[]>(() => Array.from({ length: N }, (_, i) => i < 3))
  const [eta, setEta] = useState(false)
  const [tail, setTail] = useState(false)

  const finite = !eta && !tail
  const cofinite = eta && tail
  const constructible = finite || cofinite
  const isOpen = (!eta && !tail && pts.every((b) => !b)) || (eta && tail)
  const isClosed = (!eta && !tail) || (eta && tail && pts.every((b) => b))

  return (
    <WidgetFrame
      title="Which subsets of 𝔸¹ are constructible?"
      onReset={() => { setPts(Array.from({ length: N }, (_, i) => i < 3)); setEta(false); setTail(false) }}
      caption={
        <>
          On 𝔸¹<sub>k</sub> the closed sets are the finite sets of closed points (and everything),
          so the locally closed sets — and hence the constructible sets — are exactly the finite
          sets of closed points and the cofinite sets containing the generic point η. Press
          "η only" to see Exercise 7.4.B: {'{'}η{'}'} misses infinitely many closed points and
          contains η, so it is neither, and it is not constructible.
        </>
      }
    >
      <Row>
        <button
          type="button"
          className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[12px] hover:bg-stone-100"
          onClick={() => { setPts(Array(N).fill(false)); setEta(true); setTail(false) }}
        >
          η only
        </button>
        <button
          type="button"
          className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[12px] hover:bg-stone-100"
          onClick={() => { setPts(Array(N).fill(true)); setEta(true); setTail(true) }}
        >
          everything
        </button>
        <button
          type="button"
          className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[12px] hover:bg-stone-100"
          onClick={() => { setPts(Array(N).fill(true)); setEta(true); setTail(true); setPts((q) => q.map((b, i) => (i === 0 ? false : b))) }}
        >
          complement of a point
        </button>
      </Row>
      <div className="flex flex-wrap items-center gap-1.5 py-2">
        {pts.map((b, i) => (
          <button
            key={i}
            type="button"
            aria-label={`closed point ${i + 1}`}
            onClick={() => setPts((q) => q.map((v, j) => (j === i ? !v : v)))}
            className={`h-5 w-5 rounded-full border ${b ? 'border-violet-700 bg-violet-600' : 'border-stone-300 bg-white'}`}
          />
        ))}
        <button
          type="button"
          onClick={() => setTail((v) => !v)}
          className={`rounded px-2 py-0.5 text-[11.5px] ring-1 ${tail ? 'bg-violet-600 text-white ring-violet-700' : 'bg-white text-stone-600 ring-stone-300'}`}
        >
          … the other infinitely many closed points
        </button>
        <button
          type="button"
          onClick={() => setEta((v) => !v)}
          className={`rounded px-2 py-0.5 text-[11.5px] ring-1 ${eta ? 'bg-violet-600 text-white ring-violet-700' : 'bg-white text-stone-600 ring-stone-300'}`}
        >
          η (generic point)
        </button>
      </div>
      <Row>
        <Readout label="constructible?" value={constructible ? 'yes' : 'no'} />
        <Readout label="open?" value={isOpen ? 'yes' : 'no'} />
        <Readout label="closed?" value={isClosed ? 'yes' : 'no'} />
        <Readout label="locally closed?" value={constructible ? 'yes' : 'no'} />
      </Row>
      <p className="text-[12.5px] text-stone-600">
        {constructible
          ? (finite ? 'A finite set of closed points: closed, hence locally closed, hence constructible.'
            : 'Cofinite and contains η: open, hence constructible.')
          : 'Infinitely many closed points are missing, yet η is present (or η is absent while infinitely many closed points are present): this is not a finite union of locally closed sets.'}
      </p>
    </WidgetFrame>
  )
}

const gcdAll = (n: number, f: number) => {
  let m = n
  for (let d = 2; d <= 64; d++) {
    if (f % d !== 0) continue
    while (m % d === 0) m /= d
  }
  return m
}

/** Generic Freeness 7.4.4, and the rank dichotomy of Exercise 7.4.L. */
export function GenericFreenessWidget() {
  const [r, setR] = useState(1)
  const [n1, setN1] = useState(6)
  const [n2, setN2] = useState(10)
  const [f, setF] = useState(2)
  const m1 = gcdAll(n1, f)
  const m2 = gcdAll(n2, f)
  const free = m1 === 1 && m2 === 1
  return (
    <WidgetFrame
      title="Generic freeness, and the rank dichotomy"
      onReset={() => { setR(1); setN1(6); setN2(10); setF(2) }}
      caption={
        <>
          Take B = ℤ and M = ℤ<sup>r</sup> ⊕ ℤ/n₁ ⊕ ℤ/n₂. Inverting a single well-chosen f kills
          exactly the torsion supported at the primes dividing f. Once f is divisible by every prime
          dividing n₁ and n₂, M<sub>f</sub> is a free ℤ[1/f]-module — which is what the Generic
          Freeness Lemma 7.4.4 promises. Exercise 7.4.L then reads off the rank: rank 0 means the
          image misses D(f) entirely, positive rank means the image contains all of D(f).
        </>
      }
    >
      <Row>
        <Slider label="free rank r" value={r} onChange={setR} min={0} max={3} />
        <Stepper label="n₁" value={n1} onChange={setN1} min={1} max={30} />
        <Stepper label="n₂" value={n2} onChange={setN2} min={1} max={30} />
        <Stepper label="invert f =" value={f} onChange={setF} min={2} max={30} />
      </Row>
      <Row>
        <Readout label="M_f" value={`ℤ[1/${f}]^${r} ⊕ ℤ/${m1} ⊕ ℤ/${m2}`} />
        <Readout label="free?" value={free ? 'yes' : 'no'} />
        <Readout label="rank" value={free ? r : '—'} />
      </Row>
      <p className="text-[12.5px] text-stone-600">
        {!free
          ? `Still torsion left (ℤ/${m1}, ℤ/${m2}): choose an f divisible by every prime dividing n₁ and n₂.`
          : r === 0
            ? 'Rank zero: Mf = 0, so the corresponding morphism misses D(f) altogether.'
            : `Rank ${r} > 0: the corresponding morphism contains all of D(f) in its image.`}
      </p>
    </WidgetFrame>
  )
}

/** §7.4.6: the resultant, and the 3 × 3 determinant, as elimination in action. */
export function EliminationWidget() {
  const [mode, setMode] = useState<'res' | 'det'>('res')
  const [a, setA] = useState(-1)
  const [b, setB] = useState(-2)
  const [c, setC] = useState(0)
  const [d, setD] = useState(-4)
  const f = (x: number) => x * x + a * x + b
  const g = (x: number) => x * x + c * x + d
  const res = det([
    [1, a, b, 0],
    [0, 1, a, b],
    [1, c, d, 0],
    [0, 1, c, d],
  ])
  const M3 = [[a, b, 1], [c, d, 1], [1, 1, 1]]
  const d3 = det(M3)
  return (
    <WidgetFrame
      title="Elimination theory by hand"
      onReset={() => { setMode('res'); setA(-1); setB(-2); setC(0); setD(-4) }}
      caption={
        <>
          Both examples of §7.4.6 are the Fundamental Theorem of Elimination Theory 7.4.7 in
          miniature: the locus in the coefficient space Spec A where a system of homogeneous
          equations has a nontrivial solution is cut out by polynomial equations in the
          coefficients. For three linear forms that polynomial is the determinant; for two binary
          forms it is the resultant.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'res', label: 'two binary quadratics → resultant' },
            { value: 'det', label: 'three linear forms → determinant' },
          ]}
        />
      </Row>
      {mode === 'res' ? (
        <>
          <Row>
            <Slider label="a" value={a} onChange={setA} min={-4} max={4} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="b" value={b} onChange={setB} min={-4} max={4} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="c" value={c} onChange={setC} min={-4} max={4} step={0.05} format={(v) => v.toFixed(2)} />
            <Slider label="d" value={d} onChange={setD} min={-4} max={4} step={0.05} format={(v) => v.toFixed(2)} />
          </Row>
          <Row>
            <Readout label="Res(f, g)" value={res.toFixed(3)} />
            <Readout label="common root?" value={Math.abs(res) < 0.02 ? 'yes' : 'no'} />
          </Row>
          <Plot xDomain={[-4, 4]} yDomain={[-6, 8]} height={250}>
            <Axes grid xLabel="x" />
            <Curve f={f} stroke="#7c3aed" />
            <Curve f={g} stroke="#0f766e" />
            {realRoots(f, 0, -4, 4).map((x, i) => <Dot key={`f${i}`} x={x} y={0} r={4} fill="#7c3aed" />)}
            {realRoots(g, 0, -4, 4).map((x, i) => <Dot key={`g${i}`} x={x} y={0} r={4} fill="#0f766e" hollow />)}
            <Note x={-3.9} y={7}>{`f = x² + ${a.toFixed(2)}x + ${b.toFixed(2)},  g = x² + ${c.toFixed(2)}x + ${d.toFixed(2)}`}</Note>
          </Plot>
        </>
      ) : (
        <>
          <Row>
            <Slider label="a" value={a} onChange={setA} min={-4} max={4} step={1} />
            <Slider label="b" value={b} onChange={setB} min={-4} max={4} step={1} />
            <Slider label="c" value={c} onChange={setC} min={-4} max={4} step={1} />
            <Slider label="d" value={d} onChange={setD} min={-4} max={4} step={1} />
          </Row>
          <div className="flex items-center gap-3 py-1">
            <span className="text-[12.5px] text-stone-600">coefficient matrix</span>
            <Matrix rows={M3} />
          </div>
          <Row>
            <Readout label="determinant" value={d3} />
            <Readout label="nontrivial solution in ℙ²?" value={d3 === 0 ? 'yes' : 'no'} />
          </Row>
          <p className="text-[12.5px] text-stone-600">
            The three forms ax + by + z, cx + dy + z, x + y + z have a common zero in ℙ² exactly when
            this one polynomial in the coefficients vanishes — a Zariski-closed condition on Spec A.
          </p>
        </>
      )}
    </WidgetFrame>
  )
}
