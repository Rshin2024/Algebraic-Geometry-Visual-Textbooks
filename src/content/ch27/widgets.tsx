/**
 * Interactive machinery for Chapter 27, "Twenty-seven lines".
 *
 * Everything here is a turn-the-crank model for something the chapter asserts:
 * the incidence graph of the 27 lines, the dimension bookkeeping behind the two
 * incidence correspondences, Figure 27.2's chart on the Grassmannian, the
 * Sylvester matrix that *is* the proof of Theorem 27.3.1, the chord
 * construction of Exercise 27.4.A, and the six-points condition of §27.4.2.
 */
import { useMemo, useState } from 'react'
import {
  M, MD, WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Curve, Seg, Dot, Note,
} from '@/ui'

/* ================================================================ helpers == */

/** Determinant of a small square matrix, by Gaussian elimination with pivoting. */
function det(m: number[][]): number {
  const n = m.length
  const a = m.map((r) => r.slice())
  let sign = 1
  for (let i = 0; i < n; i++) {
    let piv = i
    for (let r = i + 1; r < n; r++) if (Math.abs(a[r][i]) > Math.abs(a[piv][i])) piv = r
    if (Math.abs(a[piv][i]) < 1e-12) return 0
    if (piv !== i) { const t = a[piv]; a[piv] = a[i]; a[i] = t; sign = -sign }
    for (let r = i + 1; r < n; r++) {
      const f = a[r][i] / a[i][i]
      for (let c = i; c < n; c++) a[r][c] -= f * a[i][c]
    }
  }
  let d = sign
  for (let i = 0; i < n; i++) d *= a[i][i]
  return d
}

/** Rank of a matrix, numerically. */
function rank(m: number[][], tol = 1e-9): number {
  const a = m.map((r) => r.slice())
  const rows = a.length, cols = a[0].length
  let r = 0
  for (let c = 0; c < cols && r < rows; c++) {
    let piv = r
    for (let i = r + 1; i < rows; i++) if (Math.abs(a[i][c]) > Math.abs(a[piv][c])) piv = i
    if (Math.abs(a[piv][c]) < tol) continue
    const t = a[piv]; a[piv] = a[r]; a[r] = t
    for (let i = 0; i < rows; i++) {
      if (i === r) continue
      const f = a[i][c] / a[r][c]
      for (let j = c; j < cols; j++) a[i][j] -= f * a[r][j]
    }
    r++
  }
  return r
}

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0
  let v = 1
  for (let i = 0; i < k; i++) v = (v * (n - i)) / (i + 1)
  return Math.round(v)
}

/* ============================================ 1. the 27 lines, and who meets whom */

type Kind = 'E' | 'L' | 'C'
type Line = { key: string; kind: Kind; idx: number[]; tex: string }

const LINES: Line[] = (() => {
  const out: Line[] = []
  for (let i = 1; i <= 6; i++) out.push({ key: `E${i}`, kind: 'E', idx: [i], tex: `E_${i}` })
  for (let i = 1; i <= 6; i++)
    for (let j = i + 1; j <= 6; j++)
      out.push({ key: `L${i}${j}`, kind: 'L', idx: [i, j], tex: `L_{${i}${j}}` })
  for (let i = 1; i <= 6; i++) out.push({ key: `C${i}`, kind: 'C', idx: [i], tex: `C_${i}` })
  return out
})()

const RANK: Record<Kind, number> = { E: 0, L: 1, C: 2 }

/** Intersection number of two of the 27 lines on the blow-up of the plane at six points. */
function meets(a: Line, b: Line): boolean {
  if (a.key === b.key) return false
  const [p, q] = RANK[a.kind] <= RANK[b.kind] ? [a, b] : [b, a]
  if (p.kind === 'E' && q.kind === 'E') return false
  if (p.kind === 'C' && q.kind === 'C') return false
  if (p.kind === 'E' && q.kind === 'L') return q.idx.includes(p.idx[0])
  if (p.kind === 'E' && q.kind === 'C') return p.idx[0] !== q.idx[0]
  if (p.kind === 'L' && q.kind === 'L') return !p.idx.some((i) => q.idx.includes(i))
  if (p.kind === 'L' && q.kind === 'C') return p.idx.includes(q.idx[0])
  return false
}

const KIND_LABEL: Record<Kind, string> = {
  E: 'exceptional divisors',
  L: 'lines through two points',
  C: 'conics through five points',
}

export function ConfigurationWidget() {
  const [mode, setMode] = useState<'one' | 'two'>('one')
  const [selA, setSelA] = useState('E1')
  const [selB, setSelB] = useState('C1')

  const A = LINES.find((l) => l.key === selA)!
  const B = LINES.find((l) => l.key === selB)!

  const metByA = LINES.filter((l) => meets(A, l))
  const metByB = LINES.filter((l) => meets(B, l))
  const common = metByA.filter((l) => metByB.some((m) => m.key === l.key))

  // Split the ten lines meeting A into the five pairs {ℓ_i, ℓ'_i} of Exercise 27.3.I.
  const pairs: [Line, Line][] = []
  const used = new Set<string>()
  for (const l of metByA) {
    if (used.has(l.key)) continue
    const partner = metByA.find((m) => !used.has(m.key) && m.key !== l.key && meets(l, m))
    if (partner) { used.add(l.key); used.add(partner.key); pairs.push([l, partner]) }
  }

  const chipClass = (l: Line) => {
    if (mode === 'two') {
      if (l.key === selA) return 'bg-violet-600 text-white ring-violet-600'
      if (l.key === selB) return 'bg-sky-600 text-white ring-sky-600'
      if (common.some((c) => c.key === l.key)) return 'bg-amber-200 text-amber-900 ring-amber-400'
      return 'bg-white text-stone-400 ring-stone-200'
    }
    if (l.key === selA) return 'bg-violet-600 text-white ring-violet-600'
    if (metByA.some((m) => m.key === l.key)) return 'bg-amber-200 text-amber-900 ring-amber-400'
    return 'bg-white text-stone-400 ring-stone-200'
  }

  const firstDisjoint = (l: Line) =>
    LINES.find((m) => m.key !== l.key && !meets(l, m))!.key

  const click = (l: Line) => {
    if (mode === 'two') {
      if (l.key === selA) return
      if (meets(A, l)) { setSelA(l.key); setSelB(firstDisjoint(l)); return }
      setSelB(l.key)
    } else setSelA(l.key)
  }

  return (
    <WidgetFrame
      title="The incidence structure of the 27 lines"
      onReset={() => { setMode('one'); setSelA('E1'); setSelB('C1') }}
      caption={
        <>
          Naming the lines through the blow-up description (Exercise 27.4.E): the six exceptional
          divisors <M>{String.raw`E_i`}</M>, the fifteen proper transforms{' '}
          <M>{String.raw`L_{ij}`}</M> of the lines <M>{String.raw`p_ip_j`}</M>, and the six proper
          transforms <M>{String.raw`C_i`}</M> of the conics through the five points other than{' '}
          <M>{String.raw`p_i`}</M>. Two curves meet exactly when their plane models meet away from
          the blown-up points. Every line meets exactly ten others, which fall into five meeting
          pairs (Exercise 27.3.I); and a disjoint pair has exactly five common transversals
          (Exercise 27.3.J) — the five that get contracted in §27.4.
        </>
      }
    >
      <Row>
        <Choice
          label="select"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'one', label: 'one line' },
            { value: 'two', label: 'two disjoint lines' },
          ]}
        />
        <Readout label="total lines" value={LINES.length} />
        {mode === 'one'
          ? <Readout label="lines met" value={metByA.length} />
          : <Readout label="common transversals" value={common.length} />}
        {mode === 'two' && <Readout label="ℓ · ℓ′" value={meets(A, B) ? 1 : 0} />}
      </Row>

      {(['E', 'L', 'C'] as Kind[]).map((k) => (
        <div key={k} className="mt-2">
          <div className="mb-1 text-[11px] uppercase tracking-wide text-stone-500">
            {KIND_LABEL[k]}
          </div>
          <div className="flex flex-wrap gap-1">
            {LINES.filter((l) => l.kind === k).map((l) => (
              <button
                key={l.key}
                type="button"
                onClick={() => click(l)}
                className={`rounded px-1.5 py-0.5 font-mono text-[11.5px] ring-1 ${chipClass(l)}`}
              >
                {l.key}
              </button>
            ))}
          </div>
        </div>
      ))}

      {mode === 'one' ? (
        <div className="mt-3 text-[12.5px] text-stone-700">
          The ten lines meeting <span className="font-mono">{A.key}</span> pair up as{' '}
          {pairs.map(([x, y], i) => (
            <span key={i} className="font-mono">
              {i > 0 ? ', ' : ''}
              {'{'}{x.key},{y.key}{'}'}
            </span>
          ))}
          .
        </div>
      ) : (
        <div className="mt-3 text-[12.5px] text-stone-700">
          {meets(A, B)
            ? <>Those two lines <em>meet</em> — pick a second line that is not highlighted.</>
            : <>
                <span className="font-mono">{A.key}</span> and{' '}
                <span className="font-mono">{B.key}</span> are disjoint, and the lines meeting both
                are{' '}
                {common.map((l, i) => (
                  <span key={l.key} className="font-mono">{i > 0 ? ', ' : ''}{l.key}</span>
                ))}
                .
              </>}
        </div>
      )}
    </WidgetFrame>
  )
}

/* ==================================== 2. how big is the space of cubic surfaces? == */

export function ParameterSpaceWidget() {
  const [d, setD] = useState(3)
  const [n, setN] = useState(3)
  const dim = binom(d + n, n)
  return (
    <WidgetFrame
      title="Counting the forms"
      onReset={() => { setD(3); setN(3) }}
      caption={
        <>
          A degree <M>{String.raw`d`}</M> form in <M>{String.raw`n+1`}</M> variables is a linear
          combination of the <M>{String.raw`\binom{d+n}{n}`}</M> monomials of degree{' '}
          <M>{String.raw`d`}</M>, and two forms cut out the same hypersurface exactly when they
          differ by a scalar. So the degree <M>{String.raw`d`}</M> hypersurfaces in{' '}
          <M>{String.raw`\P^n`}</M> are themselves the closed points of a projective space. For
          cubic surfaces, <M>{String.raw`d = 3`}</M> and <M>{String.raw`n = 3`}</M>: twenty
          monomials, and <M>{String.raw`\P^{19}`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<span>degree <M>{String.raw`d`}</M></span>} value={d} onChange={setD} min={1} max={6} />
        <Stepper label={<span>ambient <M>{String.raw`\P^n`}</M>, <M>{String.raw`n =`}</M></span>} value={n} onChange={setN} min={1} max={5} />
      </Row>
      <MD>{String.raw`\dim_k \{\text{degree } ${d} \text{ forms in } ${n + 1} \text{ variables}\} = \binom{${d + n}}{${n}} = ${dim}`}</MD>
      <Row>
        <Readout label="monomials" value={dim} />
        <Readout label="parameter space" value={`P^${dim - 1}`} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================== 3. the 27 lines on the Fermat cubic surface == */

const OMEGA = ['1', '\\omega', '\\omega^2']

export function FermatLinesWidget() {
  const [i, setI] = useState(1)
  const [p, setP] = useState(0)
  const [q, setQ] = useState(0)
  const rest = [1, 2, 3].filter((m) => m !== i)
  const j = rest[0], k = rest[1]
  return (
    <WidgetFrame
      title="All 27 lines on x₀³ + x₁³ + x₂³ + x₃³ = 0"
      onReset={() => { setI(1); setP(0); setQ(0) }}
      caption={
        <>
          Three choices of which variable pairs with <M>{String.raw`x_0`}</M>, times three cube
          roots <M>{String.raw`\omega`}</M>, times three cube roots{' '}
          <M>{String.raw`\omega'`}</M>: <M>{String.raw`3 \cdot 3 \cdot 3 = 27`}</M>. Each such line
          lies on the Fermat cubic for a one-line reason: on it{' '}
          <M>{String.raw`x_0 = -\omega x_i`}</M> and <M>{String.raw`x_j = -\omega' x_k`}</M>, so{' '}
          <M>{String.raw`x_0^3 + x_i^3 = -\omega^3x_i^3 + x_i^3 = 0`}</M> and likewise{' '}
          <M>{String.raw`x_j^3 + x_k^3 = 0`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label={<span><M>{String.raw`i`}</M></span>}
          value={String(i)}
          onChange={(v) => setI(Number(v))}
          options={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]}
        />
        <Choice
          label={<span><M>{String.raw`\omega`}</M></span>}
          value={String(p)}
          onChange={(v) => setP(Number(v))}
          options={[{ value: '0', label: '1' }, { value: '1', label: 'ω' }, { value: '2', label: 'ω²' }]}
        />
        <Choice
          label={<span><M>{String.raw`\omega'`}</M></span>}
          value={String(q)}
          onChange={(v) => setQ(Number(v))}
          options={[{ value: '0', label: '1' }, { value: '1', label: 'ω' }, { value: '2', label: 'ω²' }]}
        />
      </Row>
      <MD>{String.raw`x_0 + ${OMEGA[p]}\,x_${i} \;=\; x_${j} + ${OMEGA[q]}\,x_${k} \;=\; 0
        \qquad (\{i,j,k\} = \{${i},${j},${k}\},\ j<k)`}</MD>
      <MD>{String.raw`x_0^3 + x_${i}^3 \;=\; (-${OMEGA[p]})^3x_${i}^3 + x_${i}^3 \;=\; 0,
        \qquad x_${j}^3 + x_${k}^3 \;=\; (-${OMEGA[q]})^3x_${k}^3 + x_${k}^3 \;=\; 0`}</MD>
      <Row>
        <Readout label="choices of i" value={3} />
        <Readout label="× cube roots ω" value={3} />
        <Readout label="× cube roots ω′" value={3} />
        <Readout label="= lines" value={27} />
      </Row>
    </WidgetFrame>
  )
}

/* =========================== 4. brute force on the four equations (27.2.0.2) == */

type Cx = [number, number]
const cAdd = (u: Cx, v: Cx): Cx => [u[0] + v[0], u[1] + v[1]]
const cMul = (u: Cx, v: Cx): Cx => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]]
const cAbs = (u: Cx) => Math.hypot(u[0], u[1])

/** 0, the cube roots of 1, and the cube roots of −1. */
const VALUES: { label: string; z: Cx }[] = [
  { label: '0', z: [0, 0] },
  { label: '1', z: [1, 0] },
  { label: 'ω', z: [Math.cos((2 * Math.PI) / 3), Math.sin((2 * Math.PI) / 3)] },
  { label: 'ω²', z: [Math.cos((4 * Math.PI) / 3), Math.sin((4 * Math.PI) / 3)] },
  { label: '−1', z: [-1, 0] },
  { label: '−ω', z: [-Math.cos((2 * Math.PI) / 3), -Math.sin((2 * Math.PI) / 3)] },
  { label: '−ω²', z: [-Math.cos((4 * Math.PI) / 3), -Math.sin((4 * Math.PI) / 3)] },
]

function fourEquations(a: Cx, b: Cx, c: Cx, d: Cx): Cx[] {
  const cube = (z: Cx) => cMul(cMul(z, z), z)
  const one: Cx = [1, 0]
  return [
    cAdd(cAdd(cube(a), cube(c)), one),
    cAdd(cAdd(cube(b), cube(d)), one),
    cAdd(cMul(cMul(a, a), b), cMul(cMul(c, c), d)),
    cAdd(cMul(a, cMul(b, b)), cMul(c, cMul(d, d))),
  ]
}

export function FermatEquationsWidget() {
  const [ia, setIa] = useState(5)
  const [ib, setIb] = useState(0)
  const [ic, setIc] = useState(0)
  const [id, setId] = useState(5)

  const vals = fourEquations(VALUES[ia].z, VALUES[ib].z, VALUES[ic].z, VALUES[id].z)
  const ok = vals.every((v) => cAbs(v) < 1e-9)

  const solutions = useMemo(() => {
    const found: string[] = []
    let allNonzero = 0
    for (let A = 0; A < VALUES.length; A++)
      for (let B = 0; B < VALUES.length; B++)
        for (let Cc = 0; Cc < VALUES.length; Cc++)
          for (let D = 0; D < VALUES.length; D++) {
            const v = fourEquations(VALUES[A].z, VALUES[B].z, VALUES[Cc].z, VALUES[D].z)
            if (v.every((w) => cAbs(w) < 1e-9)) {
              found.push(`(${VALUES[A].label}, ${VALUES[B].label}, ${VALUES[Cc].label}, ${VALUES[D].label})`)
              if (A && B && Cc && D) allNonzero++
            }
          }
    return { found, allNonzero }
  }, [])

  const picker = (label: string, v: number, set: (n: number) => void) => (
    <Choice
      label={<span className="font-mono">{label}</span>}
      value={String(v)}
      onChange={(x) => set(Number(x))}
      options={VALUES.map((w, n) => ({ value: String(n), label: w.label }))}
    />
  )

  return (
    <WidgetFrame
      title="The four equations (27.2.0.2)"
      onReset={() => { setIa(5); setIb(0); setIc(0); setId(5) }}
      caption={
        <>
          Search over <M>{String.raw`0`}</M> and the six cube roots of{' '}
          <M>{String.raw`\pm 1`}</M> and you find {solutions.found.length} solutions, and{' '}
          <strong>not one of them has all four of <M>{String.raw`a,b,c,d`}</M> nonzero</strong> —
          which is the last step of the hint in Exercise 27.2.C. Each solution is a line{' '}
          <M>{String.raw`x_0 = ax_2 + bx_3,\ x_1 = cx_2+dx_3`}</M> on the Fermat surface. That is 18
          of the 27; the other nine are the lines of the form{' '}
          <M>{String.raw`x_0 + \omega x_1 = x_2 + \omega' x_3 = 0`}</M>, which are not of this shape
          and only appear after permuting coordinates.
        </>
      }
    >
      <Row>
        {picker('a', ia, setIa)}
        {picker('b', ib, setIb)}
      </Row>
      <Row>
        {picker('c', ic, setIc)}
        {picker('d', id, setId)}
      </Row>
      <MD>{String.raw`a^3 + c^3 + 1 = b^3 + d^3 + 1 = a^2b + c^2d = ab^2 + cd^2 = 0`}</MD>
      <Row>
        {['a³+c³+1', 'b³+d³+1', 'a²b+c²d', 'ab²+cd²'].map((nm, n) => (
          <Readout key={nm} label={nm} value={cAbs(vals[n]) < 1e-9 ? '0 ✓' : '≠ 0'} />
        ))}
      </Row>
      <Row>
        <Readout label="line on the surface?" value={ok ? 'yes' : 'no'} />
        <Readout label="solutions found" value={solutions.found.length} />
        <Readout label="with a,b,c,d all nonzero" value={solutions.allNonzero} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================ 5. the two incidence correspondences, by dimension */

export function IncidenceDimensionWidget() {
  const [which, setWhich] = useState<'sing' | 'line'>('line')
  const cfg = which === 'sing'
    ? {
      base: '\\P^3', baseDim: 3, conditions: 4, name: 'Y',
      what: 'a singular point p ∈ X',
      why: 'p ∈ X singular means f(p) = 0 and all four partials vanish at p; by the Euler relation that is four independent linear conditions on the 20 coefficients of f.',
      map: '\\mu',
    }
    : {
      base: '\\mathbb{G}(1,3)', baseDim: 4, conditions: 4, name: 'Z',
      what: 'a line ℓ ⊂ X',
      why: 'ℓ ⊂ X means f restricted to ℓ ≅ P¹ is the zero cubic form; a cubic form on P¹ has four coefficients, so that is four linear conditions on the 20 coefficients of f.',
      map: '\\pi',
    }
  const fiber = 19 - cfg.conditions
  const total = cfg.baseDim + fiber
  return (
    <WidgetFrame
      title="Dimension bookkeeping for an incidence correspondence"
      onReset={() => setWhich('line')}
      caption={
        <>
          Both incidence correspondences are built the same way: fix the geometric datum first, and
          the cubics containing it form a <em>linear</em> subspace of the space of all cubics, hence
          a <M>{String.raw`\P^{15}`}</M>. That makes the correspondence a projective bundle over the
          space of data — irreducible and smooth for free — and its dimension is just
          base <M>{String.raw`+`}</M> fibre. Compare the answer with{' '}
          <M>{String.raw`\dim \P^{19} = 19`}</M>: one short means the image is a divisor
          (§27.2.1), equal means the projection has finite fibres (§27.3).
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'sing', label: 'Y: cubic + singular point' },
            { value: 'line', label: 'Z: cubic + line' },
          ]}
        />
      </Row>
      <p className="text-[12.5px] text-stone-600">
        {cfg.name} parametrises a cubic surface <M>{String.raw`X`}</M> together with {cfg.what}.{' '}
        {cfg.why}
      </p>
      <MD>{String.raw`\dim ${cfg.name} \;=\; \underbrace{${cfg.baseDim}}_{\dim ${cfg.base}}
        \;+\; \underbrace{${fiber}}_{\dim \P^{${fiber}} \text{ fibre}} \;=\; ${total}`}</MD>
      <Row>
        <Readout label="base" value={which === 'sing' ? 'P³' : 'G(1,3)'} />
        <Readout label="dim base" value={cfg.baseDim} />
        <Readout label="linear conditions" value={cfg.conditions} />
        <Readout label="fibre" value={`P^${fiber}`} />
        <Readout label={`dim ${cfg.name}`} value={total} />
        <Readout label="dim P¹⁹ − dim" value={19 - total} />
      </Row>
      <p className="text-[12.5px] text-stone-700">
        {which === 'sing'
          ? 'One less than 19: the image ∆ of µ is a hypersurface, the discriminant.'
          : 'Exactly 19: π has relative dimension 0, so away from ∆ its fibres are finite.'}
      </p>
    </WidgetFrame>
  )
}

/* ===================================== 6. Figure 27.2: the chart on the Grassmannian */

/** A fixed axonometric projection of (x, y, z) onto the drawing plane. */
const proj = (x: number, y: number, z: number): [number, number] => [x + 0.55 * y, 1.55 * z + 0.5 * y]

export function NearbyLineWidget() {
  const [a, setA] = useState(0.5)
  const [b, setB] = useState(-0.4)
  const [ap, setAp] = useState(0.6)
  const [bp, setBp] = useState(0.3)

  const plane = (z: number, col: string, key: string) => {
    const c: [number, number, number][] = [
      [-1.5, -1.0, z], [1.5, -1.0, z], [1.5, 1.0, z], [-1.5, 1.0, z],
    ]
    const pts = c.map(([x, y, zz]) => proj(x, y, zz))
    return (
      <g key={key}>
        {pts.map((p, i) => (
          <Seg key={i} from={p} to={pts[(i + 1) % 4]} stroke={col} width={1.2} />
        ))}
      </g>
    )
  }

  // ℓ is the z-axis; the nearby line passes through (a,b,0) and (a+a′, b+b′, 1).
  const lo = -0.45, hi = 1.45
  const ell0 = proj(0, 0, lo), ell1 = proj(0, 0, hi)
  const nb = (t: number) => proj(a + ap * t, b + bp * t, t)

  return (
    <WidgetFrame
      title="Figure 27.2, live: (a, b, a′, b′) as coordinates on the Grassmannian"
      onReset={() => { setA(0.5); setB(-0.4); setAp(0.6); setBp(0.3) }}
      caption={
        <>
          A line near <M>{String.raw`\ell`}</M> is pinned down by two points: where it punctures{' '}
          <M>{String.raw`z = 0`}</M>, namely <M>{String.raw`(a,b,0)`}</M>, and where it punctures{' '}
          <M>{String.raw`z = 1`}</M>, namely <M>{String.raw`(a+a', b+b', 1)`}</M>. Four numbers,
          four dimensions — the Grassmannian <M>{String.raw`\mathbb{G}(1,3)`}</M> is four
          dimensional, and <M>{String.raw`(a,a',b,b') = (0,0,0,0)`}</M> is the origin of this
          chart, i.e. <M>{String.raw`[\ell]`}</M> itself. Setting all four sliders to zero puts the
          nearby line back on top of <M>{String.raw`\ell`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-1.2} max={1.2} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-0.9} max={0.9} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`a'`}</M>} value={ap} onChange={setAp} min={-1.2} max={1.2} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`b'`}</M>} value={bp} onChange={setBp} min={-0.9} max={0.9} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.3, 2.7]} yDomain={[-1.1, 2.9]} width={470} height={300}>
        {plane(0, '#a8a29e', 'p0')}
        {plane(1, '#a8a29e', 'p1')}
        <Seg from={ell0} to={ell1} stroke="#1c1917" width={1.8} />
        <Seg from={nb(lo)} to={nb(hi)} stroke="#7c3aed" width={1.8} />
        <Dot x={proj(0, 0, 0)[0]} y={proj(0, 0, 0)[1]} r={3.4} />
        <Dot x={proj(0, 0, 1)[0]} y={proj(0, 0, 1)[1]} r={3.4} />
        <Dot x={proj(a, b, 0)[0]} y={proj(a, b, 0)[1]} r={3.4} fill="#7c3aed" />
        <Dot x={proj(a + ap, b + bp, 1)[0]} y={proj(a + ap, b + bp, 1)[1]} r={3.4} fill="#7c3aed" />
        <Note x={proj(0, 0, 1)[0] - 0.1} y={proj(0, 0, 1)[1] + 0.16} anchor="end">(0, 0, 1)</Note>
        <Note x={proj(a + ap, b + bp, 1)[0] + 0.1} y={proj(a + ap, b + bp, 1)[1] + 0.16}>
          (a+a′, b+b′, 1)
        </Note>
        <Note x={proj(0, 0, 0)[0] - 0.1} y={proj(0, 0, 0)[1] - 0.28} anchor="end">(0, 0, 0)</Note>
        <Note x={proj(a, b, 0)[0] + 0.1} y={proj(a, b, 0)[1] - 0.28}>(a, b, 0)</Note>
        <Note x={-0.32} y={0.75} anchor="end" fill="#1c1917">ℓ</Note>
        <Note x={1.15} y={1.05} fill="#7c3aed">“nearby line”</Note>
        <Note x={2.35} y={1.95} anchor="end">z = 1</Note>
        <Note x={2.35} y={-0.62} anchor="end">z = 0</Note>
      </Plot>
      <Row>
        <Readout label="(a, a′, b, b′)" value={`(${a.toFixed(2)}, ${ap.toFixed(2)}, ${b.toFixed(2)}, ${bp.toFixed(2)})`} />
        <Readout label="equals [ℓ]?" value={Math.max(Math.abs(a), Math.abs(b), Math.abs(ap), Math.abs(bp)) < 1e-9 ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ============================ 7. the crux: (a+a′t)C_x(t) + (b+b′t)C_y(t) ≡ 0 == */

export function SylvesterWidget() {
  const [cx, setCx] = useState(1)
  const [cxz, setCxz] = useState(0)
  const [cxz2, setCxz2] = useState(-1)
  const [cy, setCy] = useState(0)
  const [cyz, setCyz] = useState(1)
  const [cyz2, setCyz2] = useState(0)
  const [showPlot, setShowPlot] = useState(true)

  const Cxf = (t: number) => cx + cxz * t + cxz2 * t * t
  const Cyf = (t: number) => cy + cyz * t + cyz2 * t * t

  // Rows are the coefficients of t^0 … t^3; columns are a, a′, b, b′.
  const Mx = [
    [cx, 0, cy, 0],
    [cxz, cx, cyz, cy],
    [cxz2, cxz, cyz2, cyz],
    [0, cxz2, 0, cyz2],
  ]
  const D = det(Mx)
  const r = rank(Mx)
  const solDim = 4 - r
  const regular = Math.abs(D) > 1e-9

  const poly = (u: number, v: number, w: number, s: string) => {
    const bits: string[] = []
    if (u) bits.push(`${u}`)
    if (v) bits.push(`${v === 1 ? '' : v === -1 ? '-' : v}t`)
    if (w) bits.push(`${w === 1 ? '' : w === -1 ? '-' : w}t^2`)
    return `C_${s}(t) = ${bits.length ? bits.join(' + ').replace(/\+ -/g, '- ') : '0'}`
  }

  return (
    <WidgetFrame
      title="Why a line on a regular cubic surface cannot wiggle"
      onReset={() => { setCx(1); setCxz(0); setCxz2(-1); setCy(0); setCyz(1); setCyz2(0); setShowPlot(true) }}
      caption={
        <>
          The whole of Theorem 27.3.1 is this <M>{String.raw`4 \times 4`}</M> matrix. Its columns
          are the four first-order deformations <M>{String.raw`a, a', b, b'`}</M> of{' '}
          <M>{String.raw`\ell`}</M>; its rows are the coefficients of{' '}
          <M>{String.raw`t^0, t^1, t^2, t^3`}</M> in{' '}
          <M>{String.raw`(a+a't)C_x(t) + (b+b't)C_y(t)`}</M>. It is exactly the Sylvester matrix of
          the two quadratics, so its determinant is their resultant: nonzero precisely when{' '}
          <M>{String.raw`C_x`}</M> and <M>{String.raw`C_y`}</M> have no common root, including at{' '}
          <M>{String.raw`\infty`}</M> — precisely when <M>{String.raw`X`}</M> is regular along{' '}
          <M>{String.raw`\ell`}</M>. Drag a coefficient until the two parabolas share a root and
          watch the determinant hit zero: at that instant the fibre of{' '}
          <M>{String.raw`\pi`}</M> acquires a tangent vector, the line starts to wiggle — and the
          surface has become singular.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`c_x`}</M>} value={cx} onChange={setCx} min={-3} max={3} />
        <Stepper label={<M>{String.raw`c_{xz}`}</M>} value={cxz} onChange={setCxz} min={-3} max={3} />
        <Stepper label={<M>{String.raw`c_{xz^2}`}</M>} value={cxz2} onChange={setCxz2} min={-3} max={3} />
      </Row>
      <Row>
        <Stepper label={<M>{String.raw`c_y`}</M>} value={cy} onChange={setCy} min={-3} max={3} />
        <Stepper label={<M>{String.raw`c_{yz}`}</M>} value={cyz} onChange={setCyz} min={-3} max={3} />
        <Stepper label={<M>{String.raw`c_{yz^2}`}</M>} value={cyz2} onChange={setCyz2} min={-3} max={3} />
      </Row>
      <MD>{String.raw`${poly(cx, cxz, cxz2, 'x')}, \qquad ${poly(cy, cyz, cyz2, 'y')}`}</MD>

      <div className="my-2 flex items-center justify-center gap-3 text-[12.5px]">
        <span className="text-stone-500">
          <M>{String.raw`(a,a',b,b') \mapsto (t^0,t^1,t^2,t^3)`}</M>
        </span>
        <table className="border-collapse font-mono">
          <tbody>
            {Mx.map((row, ri) => (
              <tr key={ri}>
                {row.map((v, ci) => (
                  <td
                    key={ci}
                    className={`border border-stone-300 px-2 py-0.5 text-center ${v === 0 ? 'text-stone-300' : 'text-stone-900'}`}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Row>
        <Toggle label="plot the two quadratics" value={showPlot} onChange={setShowPlot} />
        <Readout label="det (= resultant)" value={D.toFixed(0)} />
        <Readout label="rank" value={r} />
        <Readout label="dim of solutions (a,a′,b,b′)" value={solDim} />
      </Row>

      {showPlot && (
        <Plot xDomain={[-3, 3]} yDomain={[-4, 4]} width={430} height={230}>
          <Seg from={[-3, 0]} to={[3, 0]} stroke="#d6d3d1" width={1} />
          <Seg from={[0, -4]} to={[0, 4]} stroke="#d6d3d1" width={1} />
          <Curve f={Cxf} stroke="#7c3aed" />
          <Curve f={Cyf} stroke="#0ea5e9" />
          <Note x={-2.8} y={3.3} fill="#7c3aed">C_x</Note>
          <Note x={-2.8} y={2.5} fill="#0ea5e9">C_y</Note>
        </Plot>
      )}

      <p className="text-[12.5px] text-stone-700">
        {regular
          ? 'No common root: the only solution is a = a′ = b = b′ = 0, so [ℓ] is a reduced isolated point of the fibre, and X is regular at every point of ℓ.'
          : 'The determinant vanishes: C_x and C_y share a root (possibly at ∞), X is singular somewhere along ℓ, and the fibre of π is fat there — the line can be deformed to first order.'}
      </p>
    </WidgetFrame>
  )
}

/* ============================== 8. a finite flat degree-27 cover, and what ∆ does == */

export function FiniteFlatWidget() {
  const [t, setT] = useState(0.72)
  const [showMult, setShowMult] = useState(true)
  const dta = Math.abs(t - 0.35)
  const gap = Math.min(0.9, dta * 2.6)
  const merged = dta < 1e-3

  const W = 470, H = 250
  const bx = (u: number) => 40 + u * (W - 80)
  const by = H - 34
  const fibreY = (i: number) => 30 + i * 5.6

  const dots = Array.from({ length: 27 }, (_, i) => {
    let y = fibreY(i)
    if (i === 12) y = fibreY(12) + (1 - gap) * 2.8
    if (i === 13) y = fibreY(13) - (1 - gap) * 2.8
    return y
  })

  return (
    <WidgetFrame
      title="Finite and flat ⇒ the fibre count never changes"
      onReset={() => { setT(0.72); setShowMult(true) }}
      caption={
        <>
          Over <M>{String.raw`\P^{19}\setminus\Delta`}</M>, <M>{String.raw`\pi`}</M> is finite and
          flat, so every fibre has the same number of points counted with multiplicity
          (Remark 24.4.8). Theorem 27.3.1 says each of those points is reduced, so &ldquo;counted
          with multiplicity&rdquo; and &ldquo;counted&rdquo; agree — and the Fermat surface, where
          you can literally list 27 lines, fixes the constant. Slide onto the discriminant{' '}
          <M>{String.raw`\Delta`}</M> and two lines are allowed to collide; slide off it and they
          must separate again.
        </>
      }
    >
      <Row>
        <Slider label={<span>point of <M>{String.raw`\P^{19}`}</M></span>} value={t} onChange={setT} min={0.03} max={0.97} step={0.005} format={(v) => v.toFixed(2)} />
        <Toggle label="count with multiplicity" value={showMult} onChange={setShowMult} />
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
        <line x1={40} y1={by} x2={W - 40} y2={by} stroke="#44403c" strokeWidth={1.4} />
        <circle cx={bx(0.35)} cy={by} r={4} fill="#e11d48" />
        <text x={bx(0.35)} y={by + 17} fontSize={11} textAnchor="middle" fill="#be123c">Δ</text>
        <text x={W - 42} y={by + 17} fontSize={11} textAnchor="end" fill="#57534e">P¹⁹</text>
        <line x1={bx(t)} y1={by - 4} x2={bx(t)} y2={22} stroke="#a8a29e" strokeDasharray="3 3" />
        <circle cx={bx(t)} cy={by} r={3.4} fill="#7c3aed" />
        {dots.map((y, i) => (
          <circle
            key={i}
            cx={bx(t)}
            cy={y}
            r={i === 12 || i === 13 ? 3.4 : 2.6}
            fill={i === 12 || i === 13 ? '#7c3aed' : '#1c1917'}
          />
        ))}
        <text x={bx(t) + 12} y={fibreY(13) + 4} fontSize={10.5} fill="#7c3aed">
          {merged ? 'two lines have collided' : ''}
        </text>
        <text x={40} y={18} fontSize={11} fill="#292524">
          fibre of π (the lines on that cubic surface)
        </text>
      </svg>
      <Row>
        <Readout label="distinct points in the fibre" value={merged ? 26 : 27} />
        <Readout label={showMult ? 'counted correctly' : 'naive count'} value={showMult ? 27 : merged ? 26 : 27} />
        <Readout label="surface" value={merged ? 'singular' : 'smooth'} />
        <Readout label="degree of Z → P¹⁹ ∖ Δ" value={27} />
      </Row>
    </WidgetFrame>
  )
}

/* ==================== 10. the chord construction: X ⇢ ℓ′ × ℓ is birational (27.4.A) */

export function ChordWidget() {
  const [s, setS] = useState(0.8)
  const [u, setU] = useState(1.4)

  // ℓ  : the z-axis, {x = y = 0};  ℓ′ : the line {y = 1, z = 0}. They are skew.
  // f  = xz(y − 1) + y(y − 1)(z − 1) vanishes on both, and is a cubic.
  // Chord from p = (s, 1, 0) ∈ ℓ′ to q = (0, 0, u) ∈ ℓ, parametrised by τ:
  //   f(P(τ)) = −τ(1 − τ)[u(s + 1)τ − 1], so the third point is at τ = 1/(u(s+1)).
  const tau3 = 1 / (u * (s + 1))
  const P = (t: number): [number, number, number] => [s * (1 - t), 1 - t, u * t]
  const inView = Number.isFinite(tau3) && Math.abs(tau3) < 2.4

  const pp = P(0), qq = P(1), xx = P(Math.max(-2.4, Math.min(2.4, tau3)))

  return (
    <WidgetFrame
      title="Three points on every chord"
      onReset={() => { setS(0.8); setU(1.4) }}
      caption={
        <>
          Take the two skew lines <M>{String.raw`\ell = \{x=y=0\}`}</M> and{' '}
          <M>{String.raw`\ell' = \{y=1, z=0\}`}</M>, and the cubic{' '}
          <M>{String.raw`f = xz(y-1) + y(y-1)(z-1)`}</M>, which vanishes on both. A point{' '}
          <M>{String.raw`p \in \ell'`}</M> and a point <M>{String.raw`q \in \ell`}</M> span a line;
          restricting <M>{String.raw`f`}</M> to it gives{' '}
          <M>{String.raw`-\tau(1-\tau)\bigl(u(s+1)\tau - 1\bigr)`}</M>, a cubic in{' '}
          <M>{String.raw`\tau`}</M> with the two known roots <M>{String.raw`\tau = 0`}</M> (that is{' '}
          <M>{String.raw`p`}</M>) and <M>{String.raw`\tau = 1`}</M> (that is{' '}
          <M>{String.raw`q`}</M>). Bézout hands you the third root for free, and{' '}
          <M>{String.raw`(p,q) \mapsto x`}</M> is the inverse of{' '}
          <M>{String.raw`\rho`}</M>. Push the sliders until the third root runs off to infinity and
          you are looking at one of the five lines <M>{String.raw`\ell_i`}</M> that{' '}
          <M>{String.raw`\rho`}</M> contracts.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`p = (s,1,0) \in \ell'`}</M></span>} value={s} onChange={setS} min={-0.4} max={2.2} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<span><M>{String.raw`q = (0,0,u) \in \ell`}</M></span>} value={u} onChange={setU} min={0.3} max={2.6} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.6, 3.4]} yDomain={[-1.2, 3.4]} width={470} height={290}>
        <Seg from={proj(0, 0, -0.5)} to={proj(0, 0, 2.9)} stroke="#1c1917" width={1.8} />
        <Seg from={proj(-1.0, 1, 0)} to={proj(2.6, 1, 0)} stroke="#0ea5e9" width={1.8} />
        <Seg from={proj(...P(-0.6))} to={proj(...P(inView ? Math.max(1.5, tau3 + 0.4) : 2.0))} stroke="#7c3aed" width={1.5} dash="5 3" />
        <Dot x={proj(...pp)[0]} y={proj(...pp)[1]} r={4} fill="#0ea5e9" label="p" />
        <Dot x={proj(...qq)[0]} y={proj(...qq)[1]} r={4} fill="#1c1917" label="q" />
        {inView && <Dot x={proj(...xx)[0]} y={proj(...xx)[1]} r={4.5} fill="#7c3aed" label="x" />}
        <Note x={proj(0, 0, 2.9)[0] - 0.15} y={proj(0, 0, 2.9)[1]} anchor="end" fill="#1c1917">ℓ</Note>
        <Note x={proj(2.6, 1, 0)[0] + 0.1} y={proj(2.6, 1, 0)[1]} fill="#0ea5e9">ℓ′</Note>
      </Plot>
      <Row>
        <Readout label="τ of the third point" value={Number.isFinite(tau3) ? tau3.toFixed(3) : '∞'} />
        <Readout label="third point x" value={inView ? `(${xx[0].toFixed(2)}, ${xx[1].toFixed(2)}, ${xx[2].toFixed(2)})` : 'off the chart'} />
        <Readout label="ρ(x)" value={`(p, q)`} />
      </Row>
    </WidgetFrame>
  )
}

/* ==================== 11. which six points of P² may be blown up (Exercise 27.4.D) */

type Pt = [number, number]

/** The conic through five points, as coefficients of Ax² + Bxy + Cy² + Dx + Ey + F. */
function conicThrough(ps: Pt[]): number[] {
  const rows = ps.map(([x, y]) => [x * x, x * y, y * y, x, y, 1])
  const co: number[] = []
  for (let j = 0; j < 6; j++) {
    const minor = rows.map((r) => r.filter((_, c) => c !== j))
    co.push(((j % 2 === 0) ? 1 : -1) * det(minor))
  }
  return co
}

export function SixPointsWidget() {
  const [mode, setMode] = useState<'conic' | 'line' | 'general'>('general')
  const [t, setT] = useState(0)

  const base: Pt[] = [[-2.1, -1.3], [-0.7, 1.6], [1.1, 1.9], [2.2, 0.2], [1.4, -1.6], [-0.2, -0.5]]
  const pts: Pt[] = base.map((p) => [...p] as Pt)

  if (mode === 'conic') {
    // Drag p6 onto the conic through p1 … p5, along the vertical line x = −0.2.
    const co = conicThrough(base.slice(0, 5))
    const [A, B, Cc, D, E, F] = co
    const x = -0.2
    const qa = Cc, qb = B * x + E, qc = A * x * x + D * x + F
    const disc = qb * qb - 4 * qa * qc
    const yOn = disc >= 0 ? (-qb - Math.sqrt(disc)) / (2 * qa) : base[5][1]
    pts[5] = [x, base[5][1] + t * (yOn - base[5][1])]
  } else if (mode === 'line') {
    // Drag p3 onto the line p1p2.
    const [x1, y1] = base[0], [x2, y2] = base[1]
    const [x3, y3] = base[2]
    const dx = x2 - x1, dy = y2 - y1
    const lam = ((x3 - x1) * dx + (y3 - y1) * dy) / (dx * dx + dy * dy)
    const foot: Pt = [x1 + lam * dx, y1 + lam * dy]
    pts[2] = [x3 + t * (foot[0] - x3), y3 + t * (foot[1] - y3)]
  }

  // How close are the three most nearly collinear points?
  let worstTriple = Infinity
  let triple: [number, number, number] = [0, 1, 2]
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) {
    const d = Math.abs(det([
      [pts[i][0], pts[i][1], 1],
      [pts[j][0], pts[j][1], 1],
      [pts[k][0], pts[k][1], 1],
    ]))
    if (d < worstTriple) { worstTriple = d; triple = [i, j, k] }
  }

  const conicDet = det(pts.map(([x, y]) => [x * x, x * y, y * y, x, y, 1]))
  const collinear = worstTriple < 0.06
  const onConic = Math.abs(conicDet) < 0.6
  const good = !collinear && !onConic

  const co5 = conicThrough(pts.slice(0, 5))
  const branch = (sgn: number) => (x: number) => {
    const [A, B, Cc, D, E, F] = co5
    const qa = Cc, qb = B * x + E, qc = A * x * x + D * x + F
    if (Math.abs(qa) < 1e-9) return NaN
    const disc = qb * qb - 4 * qa * qc
    if (disc < 0) return NaN
    return (-qb + sgn * Math.sqrt(disc)) / (2 * qa)
  }

  return (
    <WidgetFrame
      title="Six points you are allowed to blow up"
      onReset={() => { setMode('general'); setT(0) }}
      caption={
        <>
          The anticanonical embedding forces <M>{String.raw`(\sK_X \cdot C) < 0`}</M> for every
          curve on <M>{String.raw`X`}</M>, and Exercise 27.4.D finds an offending curve as soon as
          three of the points line up or all six sit on a conic. The two tests are two
          determinants: <M>{String.raw`\det\begin{pmatrix} x&y&1\end{pmatrix}`}</M> over a triple,
          and the <M>{String.raw`6\times 6`}</M> determinant of{' '}
          <M>{String.raw`(x^2, xy, y^2, x, y, 1)`}</M> over all six. Drive either one to zero and
          the blow-up stops being a cubic surface.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={(m) => { setMode(m); setT(0) }}
          options={[
            { value: 'general', label: 'general position' },
            { value: 'line', label: 'push p₃ onto p₁p₂' },
            { value: 'conic', label: 'push p₆ onto the conic' },
          ]}
        />
        {mode !== 'general' && (
          <Slider label="drag" value={t} onChange={setT} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        )}
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2.4, 2.6]} width={460} height={270}>
        {pts.flatMap((p, i) => pts.slice(i + 1).map((q, j) => (
          <Seg key={`${i}-${i + 1 + j}`} from={p} to={q} stroke="#e7e5e4" width={1} />
        )))}
        <Curve f={branch(1)} stroke="#0ea5e9" width={1.4} />
        <Curve f={branch(-1)} stroke="#0ea5e9" width={1.4} />
        {collinear && (
          <Seg from={pts[triple[0]]} to={pts[triple[2]]} stroke="#e11d48" width={1.6} />
        )}
        {pts.map((p, i) => (
          <Dot key={i} x={p[0]} y={p[1]} r={4} fill={i === 5 ? '#7c3aed' : '#1c1917'} label={`p${i + 1}`} />
        ))}
      </Plot>
      <Row>
        <Readout label="smallest triple determinant" value={worstTriple.toFixed(3)} />
        <Readout label="6×6 conic determinant" value={conicDet.toFixed(2)} />
        <Readout label="three collinear?" value={collinear ? 'yes' : 'no'} />
        <Readout label="all six on a conic?" value={onConic ? 'yes' : 'no'} />
      </Row>
      <p className={`text-[12.5px] ${good ? 'text-emerald-800' : 'text-rose-800'}`}>
        {good
          ? 'No three on a line, not all six on a conic: the blow-up is anticanonically embedded in P³ as a smooth cubic surface, with 27 lines.'
          : collinear
            ? 'Three points are collinear: the proper transform of that line is a curve C ≅ P¹ with (K_X · C) ≥ 0, so the anticanonical map is no longer an embedding.'
            : 'All six lie on a conic: the proper transform of that conic is a curve C ≅ P¹ with (K_X · C) ≥ 0, and again the anticanonical map fails to embed.'}
      </p>
    </WidgetFrame>
  )
}

/* ============= 12. counting (−1)-curves after n blow-ups, and the Weyl groups == */

const WEYL: Record<number, { name: string; order: number }> = {
  4: { name: 'W(A₄)', order: 120 },
  5: { name: 'W(D₅)', order: 1920 },
  6: { name: 'W(E₆)', order: 51840 },
  7: { name: 'W(E₇)', order: 2903040 },
  8: { name: 'W(E₈)', order: 696729600 },
}
const TOTALS: Record<number, number> = { 0: 0, 1: 1, 2: 3, 3: 6, 4: 10, 5: 16, 6: 27, 7: 56, 8: 240 }

export function MinusOneCountWidget() {
  const [n, setN] = useState(6)
  const exc = n
  const lines = binom(n, 2)
  const conics = binom(n, 5)
  const formula = exc + lines + conics
  const total = TOTALS[n]
  const w = WEYL[n]
  return (
    <WidgetFrame
      title="How 27 is 6 + 15 + 6"
      onReset={() => setN(6)}
      caption={
        <>
          For <M>{String.raw`n \le 6`}</M> the <M>{String.raw`(-1)`}</M>-curves on the blow-up of{' '}
          <M>{String.raw`\P^2`}</M> at <M>{String.raw`n`}</M> general points are exactly the{' '}
          <M>{String.raw`n`}</M> exceptional divisors, the <M>{String.raw`\binom{n}{2}`}</M> lines
          through two of the points, and the <M>{String.raw`\binom{n}{5}`}</M> conics through five
          of them (Exercise 27.4.E). At <M>{String.raw`n = 6`}</M> that is{' '}
          <M>{String.raw`6 + 15 + 6 = 27`}</M>. For <M>{String.raw`n = 7, 8`}</M> new families
          appear (nodal cubics and worse) and the totals jump to 56 and 240. In every case{' '}
          <M>{String.raw`4 \le n \le 8`}</M> the symmetry group of the configuration is a Weyl
          group, and the orbit–stabiliser count for <M>{String.raw`n = 6`}</M> reads{' '}
          <M>{String.raw`27 \times 1920 = 51840`}</M>: the stabiliser of one line is{' '}
          <M>{String.raw`W(D_5)`}</M>, the Weyl group of the five-point blow-up left behind after
          contracting it.
        </>
      }
    >
      <Row>
        <Slider label={<span>points blown up, <M>{String.raw`n`}</M></span>} value={n} onChange={setN} min={0} max={8} />
      </Row>
      <MD>{String.raw`\underbrace{${exc}}_{E_i} \;+\; \underbrace{${lines}}_{L_{ij}} \;+\;
        \underbrace{${conics}}_{C_i} \;=\; ${formula}`}</MD>
      <Row>
        <Readout label="exceptional divisors" value={exc} />
        <Readout label="lines pᵢpⱼ" value={lines} />
        <Readout label="conics through five" value={conics} />
        <Readout label="all (−1)-curves" value={total} />
        <Readout label="symmetry group" value={w ? w.name : '—'} />
        <Readout label="its order" value={w ? w.order.toLocaleString('en-US') : '—'} />
      </Row>
      {n === 6 && (
        <p className="text-[12.5px] text-stone-700">
          27 lines × 1,920 = 51,840 = |W(E₆)|, exactly the degree of W″ over P¹⁹ ∖ Δ in
          Remark 27.3.5.
        </p>
      )}
      {n > 6 && (
        <p className="text-[12.5px] text-stone-700">
          The three families above no longer exhaust the (−1)-curves: at n = 7 one adds the seven
          nodal cubics through all seven points, and at n = 8 several more families, for 240 in all.
        </p>
      )}
    </WidgetFrame>
  )
}
