/**
 * Interactive machinery for Chapter 18 (Čech cohomology of quasicoherent sheaves).
 *
 * Every widget is self-contained, deterministic, and built only out of the
 * shared widget kit plus plain SVG.  They all live behind collapsed <Expand>
 * panels, so a reader going straight down the page sees exactly the book.
 */
import { useState, type ReactNode } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Readout,
  Plot, Axes, Dot, Seg, Note, Diagram, useFrame, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

/** Ordinary binomial coefficient, 0 outside the triangle. */
export const binom = (n: number, k: number) => {
  if (k < 0 || n < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

/** The *polynomial* x(x-1)...(x-n+1)/n!, valid for negative x too. */
export const binomPoly = (x: number, n: number) => {
  let r = 1
  for (let j = 0; j < n; j++) r = (r * (x - j)) / (j + 1)
  return r
}

/** h^i(P^n_A, O(m)) — the rank over A given by Theorem 18.1.3. */
export const hPn = (n: number, m: number, i: number): number => {
  if (i === 0) return m >= 0 ? binom(n + m, m) : 0
  if (i === n) return m <= -n - 1 ? binom(-m - 1, -n - m - 1) : 0
  return 0
}

function Chip({ tone = 'stone', children }: { tone?: 'stone' | 'violet' | 'emerald' | 'rose'; children: ReactNode }) {
  const cls = {
    stone: 'bg-stone-100 text-stone-600 ring-stone-200',
    violet: 'bg-violet-100 text-violet-800 ring-violet-300',
    emerald: 'bg-emerald-100 text-emerald-800 ring-emerald-300',
    rose: 'bg-rose-100 text-rose-800 ring-rose-300',
  }[tone]
  return <span className={`inline-block rounded px-1.5 py-0.5 text-[12px] ring-1 ${cls}`}>{children}</span>
}

function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="my-1 w-full border-collapse text-[12.5px]">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className="border-b border-stone-300 px-2 py-1 text-left font-semibold text-stone-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="odd:bg-white/60">
              {r.map((c, j) => (
                <td key={j} className="border-b border-stone-200 px-2 py-1 font-mono text-stone-900">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A filled axis-aligned rectangle in *maths* coordinates, for shading cones. */
function ShadedBox({ x0, x1, y0, y1, fill = '#a78bfa33' }: {
  x0: number; x1: number; y0: number; y1: number; fill?: string
}) {
  const f = useFrame()
  const px = Math.min(f.sx(x0), f.sx(x1))
  const py = Math.min(f.sy(y0), f.sy(y1))
  return (
    <rect x={px} y={py} width={Math.abs(f.sx(x1) - f.sx(x0))} height={Math.abs(f.sy(y1) - f.sy(y0))} fill={fill} />
  )
}

/* ------------------------------------------ 18.1  the long exact sequence -- */

export function LongExactSequenceWidget() {
  const [n, setN] = useState(3)
  const [step, setStep] = useState(3)
  const rows: { i: number; cells: string[] }[] = []
  for (let i = 0; i <= n + 1; i++) rows.push({ i, cells: ['\\sF', '\\sG', '\\sH'] })
  const total = 3 * (n + 1)
  const shown = Math.min(step, total)
  return (
    <WidgetFrame
      title="Walking along the long exact sequence"
      onReset={() => { setN(3); setStep(3) }}
      caption={
        <>
          Property (iii) says a short exact sequence <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> unrolls
          into one infinite staircase. Property (vi) says the staircase stops: if <M>{String.raw`X`}</M> is covered
          by <M>{String.raw`n`}</M> affine open sets, every group with <M>{String.raw`i \geq n`}</M> is zero. Step
          through the sequence and watch it die.
        </>
      }
    >
      <Row>
        <Slider label={<>affines in the cover <M>{String.raw`n`}</M></>} value={n} onChange={setN} min={1} max={5} />
        <Slider label="reveal" value={step} onChange={setStep} min={0} max={3 * 7} />
      </Row>
      <div className="flex flex-wrap items-center gap-1.5 py-1">
        <Chip>0</Chip>
        {rows.flatMap((r) =>
          r.cells.map((c, j) => {
            const idx = r.i * 3 + j
            if (idx >= shown) return null
            const dead = r.i >= n
            return (
              <span key={`${r.i}-${j}`} className="inline-flex items-center gap-1.5">
                <span className="text-stone-400">→</span>
                <Chip tone={dead ? 'stone' : 'violet'}>
                  {dead ? <M>{String.raw`0`}</M> : <M>{String.raw`H^{${r.i}}(X, ${c})`}</M>}
                </Chip>
              </span>
            )
          }),
        )}
        {shown < total && <span className="text-stone-400">→ ⋯</span>}
      </div>
      <Row>
        <Readout label="first vanishing degree" value={`i = ${n}`} />
        <Readout label="groups that can be nonzero" value={`H^0 … H^${n - 1}`} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------------- 18.1.3  cohomology of O(m) on P^n */

export function CohomologyOfOWidget() {
  const [n, setN] = useState(2)
  const [m, setM] = useState(0)
  const dual = -n - 1 - m
  const rows: ReactNode[][] = []
  for (let i = 0; i <= n; i++) {
    rows.push([<M key={`i${i}`}>{String.raw`H^{${i}}`}</M>, String(hPn(n, m, i))])
  }
  const euler = Array.from({ length: n + 1 }, (_, i) => (i % 2 === 0 ? 1 : -1) * hPn(n, m, i)).reduce((a, b) => a + b, 0)
  return (
    <WidgetFrame
      title="Theorem 18.1.3, as a machine"
      onReset={() => { setN(2); setM(0) }}
      caption={
        <>
          Two ranks, and nothing in between. Slide <M>{String.raw`m`}</M> down past{' '}
          <M>{String.raw`-n-1`}</M> and watch <M>{String.raw`H^0`}</M> hand over to{' '}
          <M>{String.raw`H^n`}</M>; the Euler characteristic never notices the handover, which is exactly the moral
          of <M>{String.raw`\S 18.4`}</M>. The dual twist <M>{String.raw`-n-1-m`}</M> is the partner in Serre
          duality.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-14} max={14} />
      </Row>
      <Table head={[<M key="h">{String.raw`i`}</M>, 'rank over A']} rows={rows} />
      <Row>
        <Readout label={<M>{String.raw`\chi`}</M>} value={euler} />
        <Readout label="dual twist" value={dual} />
        <Readout label={<M>{String.raw`h^{n}(\P^n, \sO(-n-1-m))`}</M>} value={hPn(n, dual, n)} />
        <Readout label={<M>{String.raw`h^0(\P^n, \sO(m))`}</M>} value={hPn(n, m, 0)} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------- 18.1  affine cover vanishing, on examples ---- */

export function AffineCoverWidget() {
  const [which, setWhich] = useState<'pn' | 'punctured' | 'affine'>('pn')
  const [n, setN] = useState(2)
  const data = {
    pn: { name: 'P^n_A with the standard cover', count: n + 1, note: 'D(x_0), …, D(x_n)' },
    punctured: { name: 'A^2_k minus the origin', count: 2, note: 'D(x), D(y)' },
    affine: { name: 'an affine scheme', count: 1, note: 'Spec A itself' },
  }[which]
  return (
    <WidgetFrame
      title="How many affines, how much cohomology"
      onReset={() => { setWhich('pn'); setN(2) }}
      caption={
        <>
          The Čech complex of a cover by <M>{String.raw`n`}</M> affines has no terms past the{' '}
          <M>{String.raw`n`}</M>th, so <M>{String.raw`H^i = 0`}</M> for <M>{String.raw`i \geq n`}</M> — for
          free, with no computation. The punctured plane is the interesting case: two affines force everything
          above <M>{String.raw`H^1`}</M> to vanish, and Exercise 18.3.A shows <M>{String.raw`H^1 \neq 0`}</M>,
          so it cannot be affine.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'pn', label: <M>{String.raw`\P^n`}</M> },
            { value: 'punctured', label: <M>{String.raw`\A^2 \setminus 0`}</M> },
            { value: 'affine', label: <M>{String.raw`\Spec A`}</M> },
          ]}
        />
        {which === 'pn' && <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />}
      </Row>
      <Row>
        <Readout label="affines in the cover" value={data.count} />
        <Readout label="cover" value={data.note} />
        <Readout label="vanishing" value={`H^i = 0 for i ≥ ${data.count}`} />
      </Row>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {Array.from({ length: 7 }, (_, i) => (
          <Chip key={i} tone={i >= data.count ? 'stone' : 'violet'}>
            <M>{String.raw`H^{${i}}`}</M>
          </Chip>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* -------------------------------------------- 18.2.1  the Čech complex ----- */

export function CechComplexWidget() {
  const [n, setN] = useState(4)
  const terms = Array.from({ length: n + 1 }, (_, i) => binom(n, i))
  const alt = terms.map((t, i) => (i % 2 === 0 ? t : -t)).slice(1).reduce((a, b) => a + b, 0)
  return (
    <WidgetFrame
      title="Counting the terms of the Čech complex"
      onReset={() => setN(4)}
      caption={
        <>
          The <M>{String.raw`i`}</M>th term of (18.2.1.1) is a product over the subsets{' '}
          <M>{String.raw`I \subset \{1,\dots,n\}`}</M> with <M>{String.raw`|I| = i`}</M>, so it has{' '}
          <M>{String.raw`\binom{n}{i}`}</M> factors. There is no subset of size <M>{String.raw`n+1`}</M>: the
          complex simply runs out, which is all &ldquo;affine cover cohomology vanishing&rdquo; ever was.
        </>
      }
    >
      <Row>
        <Slider label={<>opens in the cover <M>{String.raw`n`}</M></>} value={n} onChange={setN} min={1} max={7} />
      </Row>
      <svg viewBox="0 0 460 130" className="mx-auto block h-auto w-full" style={{ maxWidth: 460 }}>
        <line x1={16} y1={100} x2={444} y2={100} stroke="#78716c" strokeWidth={1} />
        {terms.slice(1).map((t, k) => {
          const i = k + 1
          const slot = 428 / Math.max(1, n)
          const x = 16 + (i - 1) * slot + 4
          const h = (t / Math.max(...terms)) * 72
          return (
            <g key={i}>
              <rect x={x} y={100 - h} width={Math.max(6, slot - 10)} height={h} fill="#7c3aed" opacity={0.8} />
              <text x={x + (slot - 10) / 2} y={113} fontSize={10} textAnchor="middle" fill="#57534e">{`|I|=${i}`}</text>
              <text x={x + (slot - 10) / 2} y={96 - h} fontSize={10} textAnchor="middle" fill="#44403c">{t}</text>
            </g>
          )
        })}
        <text x={16} y={16} fontSize={11} fill="#292524">factors in each term</text>
      </svg>
      <Row>
        <Readout label="length of the complex" value={n} />
        <Readout label="alternating sum" value={alt} />
        <Readout label="vanishing" value={`H^i = 0 for i ≥ ${n}`} />
      </Row>
    </WidgetFrame>
  )
}

/** Signs in the Čech differential, and why d∘d = 0. */
export function CechSignWidget() {
  const [n] = useState(4)
  const [inI, setInI] = useState<boolean[]>([true, false, true, false])
  const I = inI.map((b, i) => (b ? i + 1 : 0)).filter((x) => x > 0)
  const outs = Array.from({ length: n }, (_, i) => i + 1).filter((j) => !I.includes(j))
  return (
    <WidgetFrame
      title="Signs in the Čech differential"
      onReset={() => setInI([true, false, true, false])}
      caption={
        <>
          The map <M>{String.raw`\sF(U_I) \to \sF(U_J)`}</M> is zero unless{' '}
          <M>{String.raw`J = I \cup \{j\}`}</M>, in which case it is{' '}
          <M>{String.raw`(-1)^{k-1}`}</M> times restriction, where <M>{String.raw`j`}</M> is the{' '}
          <M>{String.raw`k`}</M>th element of <M>{String.raw`J`}</M>. Adding two different indices in the two
          possible orders produces the same <M>{String.raw`J`}</M> with opposite signs — that is the whole
          content of Exercise 18.2.A.
        </>
      }
    >
      <Row>
        {inI.map((b, i) => (
          <Toggle
            key={i}
            label={<M>{String.raw`${i + 1} \in I`}</M>}
            value={b}
            onChange={(v) => setInI(inI.map((x, k) => (k === i ? v : x)))}
          />
        ))}
      </Row>
      <Readout label="I" value={`{${I.join(', ')}}`} />
      <Table
        head={['j', 'J = I ∪ {j}', 'position k of j in J', 'sign']}
        rows={outs.map((j) => {
          const J = [...I, j].sort((a, b) => a - b)
          const k = J.indexOf(j) + 1
          return [String(j), `{${J.join(', ')}}`, String(k), (-1) ** (k - 1) > 0 ? '+1' : '−1']
        })}
      />
      {outs.length >= 2 && (
        <p className="text-[12.5px] text-stone-600">
          Adding {outs[0]} then {outs[1]} and adding {outs[1]} then {outs[0]} both land in{' '}
          <span className="font-mono">{`{${[...I, outs[0], outs[1]].sort((a, b) => a - b).join(', ')}}`}</span>, with
          signs that cancel. Hence <M>{String.raw`d \circ d = 0`}</M>.
        </p>
      )}
    </WidgetFrame>
  )
}

/** Pascal's rule is the engine of the cover-independence proof (Theorem 18.2.2). */
export function RefinementWidget() {
  const [n, setN] = useState(4)
  const [i, setI] = useState(2)
  const top = binom(n, i - 1)
  const bottom = binom(n, i)
  const middle = binom(n + 1, i)
  return (
    <WidgetFrame
      title="Adding one open set to the cover"
      onReset={() => { setN(4); setI(2) }}
      caption={
        <>
          The three rows of (18.2.3.1) split the subsets <M>{String.raw`I \subset \{0,\dots,n\}`}</M> with{' '}
          <M>{String.raw`|I| = i`}</M> into those that contain <M>{String.raw`0`}</M> and those that do not.
          The count is Pascal&rsquo;s rule; the top row is (up to a shift) the Čech complex of{' '}
          <M>{String.raw`U_0`}</M> for the induced cover, and Theorem 18.2.4 kills it.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={7} />
        <Slider label={<M>{String.raw`i`}</M>} value={i} onChange={setI} min={0} max={8} />
      </Row>
      <Table
        head={['row', 'subsets counted', 'number of factors']}
        rows={[
          ['top', `|I| = ${i}, 0 ∈ I`, String(top)],
          ['middle', `|I| = ${i} in {0,…,n}`, String(middle)],
          ['bottom', `|I| = ${i}, 0 ∉ I`, String(bottom)],
        ]}
      />
      <Row>
        <Readout label="top + bottom" value={top + bottom} />
        <Readout label="middle" value={middle} />
        <Readout label="short exact?" value={top + bottom === middle ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------ 18.3.2  the Čech complex of ⊕O(m) on P^2, degree */

const PAIRS: [number, number][] = [[0, 1], [1, 2], [0, 2]]

export function MultidegreeWidget() {
  const [a0, setA0] = useState(1)
  const [a1, setA1] = useState(1)
  const [a2, setA2] = useState(1)
  const a = [a0, a1, a2]
  const neg = a.filter((x) => x < 0).length
  const alive = (I: number[]) => [0, 1, 2].every((i) => I.includes(i) || a[i] >= 0)
  const label = (I: number[]) => (alive(I) ? 'A' : '0') + (I.length ? I.join('') : '')
  const caseName = ['“0 negative exponent”', '“1 negative exponent”', '“2 negative exponents”', '“3 negative exponents”'][neg]
  return (
    <WidgetFrame
      title="One monomial at a time"
      onReset={() => { setA0(1); setA1(1); setA2(1) }}
      caption={
        <>
          The maps of (18.3.2.2) preserve multidegree, so the whole computation splits into one tiny complex per
          monomial <M>{String.raw`x_0^{a_0}x_1^{a_1}x_2^{a_2}`}</M>. A factor{' '}
          <M>{String.raw`A_I`}</M> survives exactly when every <M>{String.raw`x_i`}</M> with{' '}
          <M>{String.raw`i \notin I`}</M> already has non-negative exponent. Turn the exponents negative one at a
          time and watch the four cases of the proof march past; only when all three are negative does anything
          survive, and then only at <M>{String.raw`U_{012}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a_0`}</M>} value={a0} onChange={setA0} min={-4} max={4} />
        <Slider label={<M>{String.raw`a_1`}</M>} value={a1} onChange={setA1} min={-4} max={4} />
        <Slider label={<M>{String.raw`a_2`}</M>} value={a2} onChange={setA2} min={-4} max={4} />
      </Row>
      <div className="flex flex-wrap items-center gap-1.5 py-1 font-mono text-[13px]">
        <Chip>0</Chip>
        <span className="text-stone-400">→</span>
        <Chip tone={alive([]) ? 'violet' : 'stone'}>{alive([]) ? 'A' : '0'}<sub>H⁰</sub></Chip>
        <span className="text-stone-400">→</span>
        {[0, 1, 2].map((i, k) => (
          <span key={i} className="inline-flex items-center gap-1">
            {k > 0 && <span className="text-stone-400">×</span>}
            <Chip tone={alive([i]) ? 'violet' : 'stone'}>{label([i])}</Chip>
          </span>
        ))}
        <span className="text-stone-400">→</span>
        {PAIRS.map((p, k) => (
          <span key={k} className="inline-flex items-center gap-1">
            {k > 0 && <span className="text-stone-400">×</span>}
            <Chip tone={alive(p) ? 'violet' : 'stone'}>{label(p)}</Chip>
          </span>
        ))}
        <span className="text-stone-400">→</span>
        <Chip tone="emerald">A₀₁₂</Chip>
        <span className="text-stone-400">→</span>
        <Chip>0</Chip>
      </div>
      <Row>
        <Readout label="case" value={caseName} />
        <Readout label="degree m" value={a0 + a1 + a2} />
        <Readout
          label="cohomology"
          value={neg === 3 ? 'one A, at U₀₁₂ (i.e. H²)' : neg === 0 ? 'exact; the class lives in H⁰' : 'exact'}
        />
      </Row>
    </WidgetFrame>
  )
}

/* -------------------------------------------------- 18.3.3  Künneth ------- */

export function KunnethWidget() {
  const [m, setM] = useState(1)
  const [n, setN] = useState(1)
  const [a, setA] = useState(0)
  const [b, setB] = useState(-2)
  const rows: ReactNode[][] = []
  for (let i = 0; i <= m + n; i++) {
    let tot = 0
    const parts: string[] = []
    for (let j = 0; j <= i; j++) {
      const x = hPn(m, a, j)
      const y = hPn(n, b, i - j)
      if (x * y !== 0) parts.push(`h^${j}·h^${i - j} = ${x}·${y}`)
      tot += x * y
    }
    rows.push([<M key={i}>{String.raw`H^{${i}}`}</M>, String(tot), parts.join('  +  ') || '—'])
  }
  return (
    <WidgetFrame
      title="Künneth on a product of projective spaces"
      onReset={() => { setM(1); setN(1); setA(0); setB(-2) }}
      caption={
        <>
          Cohomology of a box-product is the tensor product of the cohomologies, degree by degree. Try{' '}
          <M>{String.raw`m = n = 1`}</M>, <M>{String.raw`a = 0`}</M>, <M>{String.raw`b = -2`}</M>: the only
          surviving pair is <M>{String.raw`H^0 \otimes H^1`}</M>, so all of the cohomology of{' '}
          <M>{String.raw`\sO(0,-2)`}</M> on <M>{String.raw`\P^1 \times \P^1`}</M> sits in degree 1.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={3} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={3} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-8} max={6} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-8} max={6} />
      </Row>
      <Table head={[<M key="i">{String.raw`i`}</M>, 'dimension', 'contributions']} rows={rows} />
    </WidgetFrame>
  )
}

/* ---------------------------------- 18.4  Euler characteristics behave ---- */

export function EulerCharacteristicWidget() {
  const [n, setN] = useState(2)
  const ms = Array.from({ length: 21 }, (_, k) => k - 12)
  return (
    <WidgetFrame
      title="h⁰ breaks; χ does not"
      onReset={() => setN(2)}
      caption={
        <>
          <M>{String.raw`h^0(\P^n, \sO(m))`}</M> agrees with the polynomial{' '}
          <M>{String.raw`(m+1)\cdots(m+n)/n!`}</M> only for <M>{String.raw`m \geq -n`}</M>; below that it flatlines
          at <M>{String.raw`0`}</M> while the polynomial dives. The Euler characteristic keeps following the
          polynomial exactly, because the missing dimensions reappear in <M>{String.raw`h^n`}</M>. That is the
          &ldquo;one lesson&rdquo; of <M>{String.raw`\S 18.4`}</M>, drawn.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
      </Row>
      <Plot xDomain={[-12, 8]} yDomain={[-12, 24]} height={260}>
        <Axes grid xLabel="m" yLabel="dim" />
        {ms.map((m) => (
          <Dot key={`c${m}`} x={m} y={Math.max(-12, Math.min(24, binomPoly(n + m, n)))} r={3} fill="#7c3aed" />
        ))}
        {ms.map((m) => (
          <Dot key={`h${m}`} x={m} y={Math.min(24, hPn(n, m, 0))} r={2.6} fill="#0d9488" hollow />
        ))}
        <Note x={-11.5} y={22}>filled = χ, hollow = h⁰</Note>
      </Plot>
      <Row>
        <Readout label="agree for" value={`m ≥ ${-n}`} />
        <Readout label="degree of χ in m" value={n} />
        <Readout label="leading term" value={`m^${n}/${n}!`} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------ 18.4.B  Riemann-Roch ---- */

export function RiemannRochWidget() {
  const [g, setG] = useState(3)
  const [d, setD] = useState(4)
  const chi = d + 1 - g
  const safe = d > 2 * g - 2
  return (
    <WidgetFrame
      title="Riemann-Roch as a bookkeeping identity"
      onReset={() => { setG(3); setD(4) }}
      caption={
        <>
          Adding one point to <M>{String.raw`D`}</M> multiplies the sheaf by{' '}
          <M>{String.raw`\sO(p)`}</M> and adds <M>{String.raw`\deg p`}</M> to the Euler characteristic — that
          single move, iterated, is the whole proof of Exercise 18.4.B. Note that{' '}
          <M>{String.raw`\chi`}</M> is pinned down for every degree, while the split into{' '}
          <M>{String.raw`h^0`}</M> and <M>{String.raw`h^1`}</M> is only forced once{' '}
          <M>{String.raw`\deg \sL > 2g-2`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<>genus <M>{String.raw`g`}</M></>} value={g} onChange={setG} min={0} max={6} />
        <Slider label={<>degree <M>{String.raw`\deg \sL`}</M></>} value={d} onChange={setD} min={-4} max={14} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\chi(C,\sL) = \deg \sL - g + 1`}</M>} value={chi} />
        <Readout label={<M>{String.raw`\deg \omega_C = 2g-2`}</M>} value={2 * g - 2} />
        <Readout label={<M>{String.raw`h^1 = 0`}</M>} value={safe ? 'forced' : 'not forced'} />
        <Readout label={<M>{String.raw`h^0`}</M>} value={safe ? Math.max(0, chi) : `≥ ${Math.max(0, chi)}`} />
      </Row>
      <svg viewBox="0 0 460 96" className="mx-auto block h-auto w-full" style={{ maxWidth: 460 }}>
        <line x1={20} y1={60} x2={440} y2={60} stroke="#44403c" strokeWidth={1.3} />
        {Array.from({ length: Math.max(0, Math.min(14, d)) }, (_, k) => (
          <circle key={k} cx={40 + k * 28} cy={60} r={4} fill="#7c3aed" />
        ))}
        {Array.from({ length: Math.max(0, Math.min(4, -d)) }, (_, k) => (
          <circle key={`n${k}`} cx={40 + k * 28} cy={60} r={4} fill="#fff" stroke="#be123c" strokeWidth={1.6} />
        ))}
        <text x={20} y={26} fontSize={11} fill="#292524">
          {d >= 0 ? `D = p₁ + ⋯ + p_${d}` : `D = −(q₁ + ⋯ + q_${-d})`}
        </text>
        <text x={20} y={84} fontSize={10.5} fill="#57534e">each point pushes χ up by one</text>
      </svg>
    </WidgetFrame>
  )
}

/* ------------------------------------------------- Figure 18.1  genus ----- */

export function GenusWidget() {
  const [g, setG] = useState(3)
  const holes = Array.from({ length: g }, (_, k) => k)
  const W = 460, H = 190
  return (
    <WidgetFrame
      title="Counting holes, counting h¹"
      onReset={() => setG(3)}
      caption={
        <>
          Figure 18.1 is a picture of an integer. For a regular irreducible projective complex curve the number of
          holes of the associated Riemann surface equals <M>{String.raw`p_a = 1 - \chi(X, \sO_X)`}</M>, and since{' '}
          <M>{String.raw`h^0(X, \sO_X) = 1`}</M> that integer is exactly{' '}
          <M>{String.raw`h^1(X, \sO_X)`}</M>. Drag the handle count and read the invariants off the right.
        </>
      }
    >
      <Row>
        <Slider label={<>genus <M>{String.raw`g`}</M></>} value={g} onChange={setG} min={0} max={5} />
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
        <path
          d={`M 40 ${H / 2} C 40 40, ${W - 40} 30, ${W - 40} ${H / 2} C ${W - 40} ${H - 30}, 40 ${H - 40}, 40 ${H / 2} Z`}
          fill="#ede9fe"
          stroke="#5b21b6"
          strokeWidth={1.6}
        />
        {holes.map((k) => {
          const cx = 90 + (k * (W - 190)) / Math.max(1, g - 1 || 1)
          const cy = H / 2 + (k % 2 === 0 ? -8 : 14)
          return (
            <g key={k}>
              <ellipse cx={cx} cy={cy} rx={26} ry={13} fill="#fff" stroke="#5b21b6" strokeWidth={1.4} />
              <path d={`M ${cx - 16} ${cy + 3} q 16 12 32 0`} fill="none" stroke="#5b21b6" strokeWidth={1.2} />
            </g>
          )
        })}
        <text x={16} y={20} fontSize={11} fill="#292524">{`genus ${g}`}</text>
      </svg>
      <Row>
        <Readout label={<M>{String.raw`h^0(X,\sO_X)`}</M>} value={1} />
        <Readout label={<M>{String.raw`h^1(X,\sO_X)`}</M>} value={g} />
        <Readout label={<M>{String.raw`\chi(X,\sO_X)`}</M>} value={1 - g} />
        <Readout label={<M>{String.raw`p_a`}</M>} value={g} />
        <Readout label={<M>{String.raw`\deg \omega_X`}</M>} value={2 * g - 2} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------- 18.4.7  length --- */

export function LengthWidget() {
  const [mode, setMode] = useState<'z' | 'kt'>('z')
  const [n, setN] = useState(12)
  const [r, setR] = useState(3)
  const factor = (x: number) => {
    const f: number[] = []
    let v = x
    for (let p = 2; p * p <= v; p++) while (v % p === 0) { f.push(p); v /= p }
    if (v > 1) f.push(v)
    return f
  }
  const primes = factor(n)
  const len = mode === 'z' ? primes.length : r
  const chain =
    mode === 'z'
      ? ['0', ...primes.map((_, k) => `(${primes.slice(0, primes.length - k).reduce((a, b) => a * b, 1)})/(${n})`).reverse(), `Z/(${n})`]
      : ['0', ...Array.from({ length: r }, (_, k) => `(t^${r - k - 1})`).reverse().map((s) => `${s}/(t^${r})`), `k[t]/(t^${r})`]
  return (
    <WidgetFrame
      title="Length: how many simple pieces"
      onReset={() => { setMode('z'); setN(12); setR(3) }}
      caption={
        <>
          Length is dimension for modules that are not vector spaces: the longest strictly increasing chain of
          submodules. For <M>{String.raw`\Z/(n)`}</M> it counts the prime factors of{' '}
          <M>{String.raw`n`}</M> with multiplicity; for <M>{String.raw`k[t]/(t^r)`}</M> it is{' '}
          <M>{String.raw`r`}</M>, and every subquotient is a copy of <M>{String.raw`k`}</M>, as Exercise
          18.4.R predicts.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'z', label: <M>{String.raw`\Z/(n)`}</M> },
            { value: 'kt', label: <M>{String.raw`k[t]/(t^r)`}</M> },
          ]}
        />
        {mode === 'z'
          ? <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={72} />
          : <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={0} max={8} />}
      </Row>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[12px]">
        {chain.map((c, k) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            {k > 0 && <span className="text-stone-400">⊊</span>}
            <Chip tone={k === chain.length - 1 ? 'violet' : 'stone'}>{c}</Chip>
          </span>
        ))}
      </div>
      <Row>
        <Readout label="ℓ(M)" value={len} />
        {mode === 'z' && <Readout label="factorisation" value={primes.length ? primes.join(' · ') : '1'} />}
        <Readout label="simple subquotients" value={len} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------------------------- 18.4.9  nef cone ---- */

export function NefConeWidget() {
  const [which, setWhich] = useState<'p1p1' | 'p2'>('p1p1')
  const [a, setA] = useState(2)
  const [b, setB] = useState(1)
  const nef = which === 'p1p1' ? a >= 0 && b >= 0 : a >= 0
  const ample = which === 'p1p1' ? a > 0 && b > 0 : a > 0
  return (
    <WidgetFrame
      title="The nef cone, by hand"
      onReset={() => { setWhich('p1p1'); setA(2); setB(1) }}
      caption={
        <>
          For <M>{String.raw`\P^1 \times \P^1`}</M> the group{' '}
          <M>{String.raw`N^1_{\Q}`}</M> is two-dimensional, and{' '}
          <M>{String.raw`\sO(a,b)`}</M> has degree <M>{String.raw`b`}</M> on one ruling and{' '}
          <M>{String.raw`a`}</M> on the other, so the nef cone is the closed first quadrant and the ample cone
          is its interior. Walk to a boundary wall and the corresponding linear series contracts one of the two{' '}
          <M>{String.raw`\P^1`}</M>&rsquo;s.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'p1p1', label: <M>{String.raw`\P^1 \times \P^1`}</M> },
            { value: 'p2', label: <M>{String.raw`\P^2`}</M> },
          ]}
        />
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={4} />
        {which === 'p1p1' && <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-3} max={4} />}
      </Row>
      <Plot xDomain={[-3.4, 4.4]} yDomain={[-3.4, 4.4]} height={260}>
        {which === 'p1p1'
          ? <ShadedBox x0={0} x1={4.4} y0={0} y1={4.4} />
          : <ShadedBox x0={0} x1={4.4} y0={-0.16} y1={0.16} fill="#a78bfa66" />}
        <Axes grid xLabel="deg on the first ruling" yLabel="" />
        <Dot x={a} y={which === 'p1p1' ? b : 0} r={5} fill={ample ? '#059669' : nef ? '#7c3aed' : '#be123c'} label={<>L</>} />
        <Note x={-3.2} y={4} anchor="start">shaded: nef</Note>
      </Plot>
      <Row>
        <Readout label="nef" value={nef ? 'yes' : 'no'} />
        <Readout label="ample" value={ample ? 'yes' : 'no'} />
        <Readout label="on the boundary" value={nef && !ample ? 'contracts a ruling' : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------- 18.5.4  the Serre duality pairing */

export function SerrePairingWidget() {
  const [n, setN] = useState(2)
  const [i, setI] = useState(1)
  const [j, setJ] = useState(1)
  const ii = Math.min(i, n)
  const jj = Math.min(j, n)
  const ex = ii - jj - 1
  const ey = jj - ii - 1
  const hit = ex === -1 && ey === -1
  return (
    <WidgetFrame
      title="Multiply, then read off the coefficient of x⁻¹y⁻¹"
      onReset={() => { setN(2); setI(1); setJ(1) }}
      caption={
        <>
          <M>{String.raw`H^0(\P^1, \sO(n))`}</M> is the degree <M>{String.raw`n`}</M> polynomials in{' '}
          <M>{String.raw`x, y`}</M>; <M>{String.raw`H^1(\P^1, \sO(-2-n))`}</M> is the degree{' '}
          <M>{String.raw`-2-n`}</M> Laurent polynomials in which both exponents are at most{' '}
          <M>{String.raw`-1`}</M>. Both have dimension <M>{String.raw`n+1`}</M>. Multiply a basis vector from
          each side: the answer is <M>{String.raw`x^{-1}y^{-1}`}</M> exactly when the two indices match, so the
          matrix of the pairing is the identity — it is perfect.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={5} />
        <Slider label={<>polynomial <M>{String.raw`i`}</M></>} value={i} onChange={setI} min={0} max={5} />
        <Slider label={<>Laurent <M>{String.raw`j`}</M></>} value={j} onChange={setJ} min={0} max={5} />
      </Row>
      <div className="space-y-1 text-[13px]">
        <p>
          <M>{String.raw`x^{${ii}}y^{${n - ii}} \; \in \; H^0(\P^1,\sO(${n}))`}</M>
        </p>
        <p>
          <M>{String.raw`x^{${-1 - jj}}y^{${-1 - n + jj}} \; \in \; H^1(\P^1,\sO(${-2 - n}))`}</M>
        </p>
        <p>
          product: <M>{String.raw`x^{${ex}}y^{${ey}}`}</M>{' '}
          {hit ? <Chip tone="emerald">coefficient of x⁻¹y⁻¹ is 1</Chip> : <Chip>coefficient of x⁻¹y⁻¹ is 0</Chip>}
        </p>
      </div>
      <div className="overflow-x-auto pt-1">
        <table className="border-collapse text-[12px]">
          <tbody>
            {Array.from({ length: n + 1 }, (_, r) => (
              <tr key={r}>
                {Array.from({ length: n + 1 }, (_, c) => (
                  <td
                    key={c}
                    className={`border border-stone-300 px-2 py-0.5 text-center font-mono ${
                      r === c ? 'bg-violet-100 text-violet-900' : 'text-stone-400'
                    }`}
                  >
                    {r === c ? 1 : 0}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Readout label="dim of each side" value={n + 1} />
    </WidgetFrame>
  )
}

/* ------------------------------- 18.5.5  splitting vector bundles on P^1 -- */

export function SplittingWidget() {
  const [a1, setA1] = useState(-1)
  const [a2, setA2] = useState(2)
  const lo = Math.min(a1, a2), hi = Math.max(a1, a2)
  const degs = Array.from({ length: 15 }, (_, k) => k - 7)
  const covers = -hi <= -lo
  return (
    <WidgetFrame
      title="Clearing the off-diagonal entry"
      onReset={() => { setA1(-1); setA2(2) }}
      caption={
        <>
          A rank 2 bundle on <M>{String.raw`\P^1_k`}</M> is glued from two free modules by a matrix{' '}
          <M>{String.raw`\begin{pmatrix} t^{-a_2} & \alpha(t) \\ 0 & t^{-a_1}\end{pmatrix}`}</M>. Changing basis on
          one side deletes all monomials of <M>{String.raw`\alpha`}</M> of degree{' '}
          <M>{String.raw`\geq -a_2`}</M>; changing basis on the other deletes those of degree{' '}
          <M>{String.raw`\leq -a_1`}</M>. Because <M>{String.raw`a_2 \geq a_1`}</M> the two ranges overlap and
          cover every integer, so <M>{String.raw`\alpha`}</M> can be made <M>{String.raw`0`}</M> — the extension
          splits.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a_1`}</M>} value={a1} onChange={setA1} min={-4} max={4} />
        <Slider label={<M>{String.raw`a_2`}</M>} value={a2} onChange={setA2} min={-4} max={4} />
      </Row>
      <p className="text-[13px]">
        <M>{String.raw`\mathscr{E} \cong \sO(${lo}) \oplus \sO(${hi})`}</M>, transition matrix{' '}
        <M>{String.raw`\begin{pmatrix} t^{${-hi}} & \alpha(t) \\ 0 & t^{${-lo}}\end{pmatrix}`}</M>
      </p>
      <div className="flex flex-wrap items-center gap-1 pt-1">
        {degs.map((d) => {
          const byM = d >= -hi
          const byMp = d <= -lo
          return (
            <span
              key={d}
              className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-mono ring-1 ${
                byM && byMp
                  ? 'bg-emerald-100 text-emerald-800 ring-emerald-300'
                  : byM
                    ? 'bg-violet-100 text-violet-800 ring-violet-300'
                    : byMp
                      ? 'bg-sky-100 text-sky-800 ring-sky-300'
                      : 'bg-rose-100 text-rose-800 ring-rose-300'
              }`}
              title={byM && byMp ? 'removable either way' : byM ? 'removable on M' : byMp ? 'removable on M′' : 'stuck'}
            >
              t^{d}
            </span>
          )
        })}
      </div>
      <Row>
        <Readout label="removable on M" value={`deg ≥ ${-hi}`} />
        <Readout label="removable on M′" value={`deg ≤ ${-lo}`} />
        <Readout label="α can be cleared" value={covers ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------- 18.6  Hilbert function, polynomial, and genus -- */

export function HilbertPolynomialWidget() {
  const [n, setN] = useState(2)
  const [d, setD] = useState(3)
  const pAmb = (m: number) => binomPoly(n + m, n)
  const pH = (m: number) => pAmb(m) - binomPoly(m + n - d, n)
  const rows = Array.from({ length: 9 }, (_, m) => [
    String(m),
    String(Math.round(pH(m))),
    String(Math.max(0, Math.round(pAmb(m)) - Math.round(binomPoly(m + n - d, n)))),
  ])
  const genus = 1 - pH(0)
  const deg = Math.round(binomPoly(0, 0) * d)
  return (
    <WidgetFrame
      title="Plug 0 into the Hilbert polynomial"
      onReset={() => { setN(2); setD(3) }}
      caption={
        <>
          The Hilbert polynomial of a degree <M>{String.raw`d`}</M> hypersurface in{' '}
          <M>{String.raw`\P^n`}</M> is <M>{String.raw`\binom{n+m}{n} - \binom{m+n-d}{n}`}</M>. Its leading
          coefficient times <M>{String.raw`(n-1)!`}</M> is the degree; evaluating at{' '}
          <M>{String.raw`m=0`}</M>, where the Hilbert function and the Hilbert polynomial no longer agree, gives{' '}
          <M>{String.raw`\chi(\sO_X)`}</M> and hence the arithmetic genus. For{' '}
          <M>{String.raw`n = 2`}</M> you should read off <M>{String.raw`(d-1)(d-2)/2`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={4} />
        <Slider label={<>degree <M>{String.raw`d`}</M></>} value={d} onChange={setD} min={1} max={7} />
      </Row>
      <Table head={['m', 'p_H(m)', 'h⁰ (for m ≫ 0 the same)']} rows={rows} />
      <Row>
        <Readout label="degree of H" value={deg} />
        <Readout label="p_H(0)" value={Math.round(pH(0))} />
        <Readout label="arithmetic genus" value={Math.round(genus)} />
        {n === 2 && <Readout label="(d−1)(d−2)/2" value={((d - 1) * (d - 2)) / 2} />}
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------ 18.6.K  Bézout ---- */

export function BezoutWidget() {
  const [m, setM] = useState(2)
  const [n, setN] = useState(3)
  const A = Array.from({ length: m }, (_, i) => ({ s: 0.38 + 0.55 * i, c: -1.35 + 0.85 * i }))
  const B = Array.from({ length: n }, (_, j) => ({ s: -0.42 - 0.5 * j, c: 0.95 - 0.62 * j }))
  const pts: [number, number][] = []
  A.forEach((l) => B.forEach((k) => {
    const x = (k.c - l.c) / (l.s - k.s)
    pts.push([x, l.s * x + l.c])
  }))
  return (
    <WidgetFrame
      title="Bézout, counted"
      onReset={() => { setM(2); setN(3) }}
      caption={
        <>
          Take the plane curve of degree <M>{String.raw`m`}</M> to be a union of{' '}
          <M>{String.raw`m`}</M> lines and the one of degree <M>{String.raw`n`}</M> a union of{' '}
          <M>{String.raw`n`}</M> lines. They share no component, and every pair of lines meets once, so the
          intersection is <M>{String.raw`mn`}</M> points — which is what{' '}
          <M>{String.raw`\deg (H \cap X) = (\deg H)(\deg X)`}</M> says. Degenerate the picture in your head and
          the points collide but the count, with multiplicity, does not change.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={4} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-3, 3]} height={280}>
        <Axes grid />
        {A.map((l, i) => (
          <Seg key={`a${i}`} from={[-3, l.s * -3 + l.c]} to={[3, l.s * 3 + l.c]} stroke="#7c3aed" width={1.6} />
        ))}
        {B.map((l, j) => (
          <Seg key={`b${j}`} from={[-3, l.s * -3 + l.c]} to={[3, l.s * 3 + l.c]} stroke="#0d9488" width={1.6} />
        ))}
        {pts.map((p, k) => (
          <Dot key={k} x={p[0]} y={p[1]} r={3.6} fill="#be123c" />
        ))}
      </Plot>
      <Row>
        <Readout label="deg C" value={m} />
        <Readout label="deg D" value={n} />
        <Readout label="intersection points" value={m * n} />
      </Row>
    </WidgetFrame>
  )
}

/* -------------------------------- 18.7  Serre vanishing, twist by twist --- */

export function SerreVanishingWidget() {
  const [a, setA] = useState(-5)
  const [t, setT] = useState(0)
  const m = a + t
  const h0 = hPn(2, m, 0), h1 = 0, h2 = hPn(2, m, 2)
  const n0 = Math.max(0, -2 - a)
  return (
    <WidgetFrame
      title="Twist until the higher cohomology dies"
      onReset={() => { setA(-5); setT(0) }}
      caption={
        <>
          Take <M>{String.raw`X = \P^2_k`}</M>, <M>{String.raw`\sF = \sO(a)`}</M> and{' '}
          <M>{String.raw`\sL = \sO(1)`}</M>. Serre vanishing promises some{' '}
          <M>{String.raw`n_0`}</M> beyond which every <M>{String.raw`H^i(X, \sF \otimes \sL^{\otimes n})`}</M>{' '}
          with <M>{String.raw`i>0`}</M> is zero, and here you can watch <M>{String.raw`h^2`}</M> tick down to{' '}
          <M>{String.raw`0`}</M> and <M>{String.raw`h^0`}</M> take over. Theorem 18.7.1 says this behaviour is
          not merely a consequence of ampleness — it characterises it.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-10} max={4} />
        <Slider label={<>twist <M>{String.raw`n`}</M></>} value={t} onChange={setT} min={0} max={14} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`h^0`}</M>} value={h0} />
        <Readout label={<M>{String.raw`h^1`}</M>} value={h1} />
        <Readout label={<M>{String.raw`h^2`}</M>} value={h2} />
        <Readout label={<M>{String.raw`n_0`}</M>} value={n0} />
        <Readout label="higher cohomology" value={t >= n0 ? 'all zero' : 'still alive'} />
      </Row>
      <svg viewBox="0 0 460 70" className="mx-auto block h-auto w-full" style={{ maxWidth: 460 }}>
        {Array.from({ length: 15 }, (_, k) => {
          const dead = hPn(2, a + k, 2) === 0
          return (
            <g key={k}>
              <rect x={12 + k * 29} y={20} width={24} height={24} rx={3}
                fill={dead ? '#d1fae5' : '#fecdd3'} stroke={dead ? '#059669' : '#be123c'} strokeWidth={k === t ? 2 : 0.8} />
              <text x={24 + k * 29} y={36} fontSize={10} textAnchor="middle" fill="#44403c">{k}</text>
            </g>
          )
        })}
        <text x={12} y={60} fontSize={10.5} fill="#57534e">green: h² = 0</text>
      </svg>
    </WidgetFrame>
  )
}

/* ---------------------------- 18.8  higher pushforwards and fibre dimension */

export function FiberDimensionWidget() {
  const [k, setK] = useState(0)
  const qs = Array.from({ length: 17 }, (_, i) => -2 + i * 0.25)
  const dimAt = (q: number) => (Math.abs(q) < 1e-9 ? 2 : Math.abs(q - 1) < 1e-9 ? 0 : 1)
  const jump = qs.filter((q) => dimAt(q) > k)
  return (
    <WidgetFrame
      title="Where the fibres get fat"
      onReset={() => setK(0)}
      caption={
        <>
          Upper semicontinuity (Exercise 18.1.B) says <M>{String.raw`\{q : \dim \pi^{-1}(q) > k\}`}</M> is closed:
          fibre dimension can only jump up over closed subsets. Theorem 18.8.5 is the same picture read
          cohomologically — <M>{String.raw`R^i\pi_*\sF`}</M> vanishes above the largest fibre dimension, because
          near each point the preimage is covered by that many affines plus one.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`k`}</M>} value={k} onChange={setK} min={-1} max={2} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-0.4, 2.6]} height={220}>
        <Axes xLabel="q ∈ Y" yLabel="dim π⁻¹(q)" />
        {qs.map((q) => (
          <Seg key={q} from={[q, 0]} to={[q, dimAt(q)]} stroke={dimAt(q) > k ? '#7c3aed' : '#d6d3d1'} width={dimAt(q) > k ? 2.4 : 1.6} />
        ))}
        <Note x={-2.3} y={2.4} anchor="start">violet: the closed locus dim &gt; k</Note>
      </Plot>
      <Row>
        <Readout label="max fibre dimension" value={2} />
        <Readout label="locus is" value={jump.length === 0 ? '∅ (closed)' : jump.length === 1 ? 'a point (closed)' : 'all of Y (closed)'} />
        <Readout label={<M>{String.raw`R^i\pi_*\sF = 0`}</M>} value="for i > 2" />
      </Row>
    </WidgetFrame>
  )
}

export function HigherPushforwardWidget() {
  return (
    <WidgetFrame
      title="The relative picture"
      caption={
        <>
          Everything in <M>{String.raw`\S 18.1`}</M> was cohomology over a point; higher pushforwards run the
          same Čech complex over each affine <M>{String.raw`\Spec A \subset Y`}</M> at once. The one thing that
          has to be checked is that the construction commutes with localisation at{' '}
          <M>{String.raw`f \in A`}</M> — Exercise 18.2.D — and then the sheaf axioms of{' '}
          <M>{String.raw`\S 13.3.3`}</M> do the rest.
        </>
      }
    >
      <Diagram
        nodes={[
          { id: 'W', at: [0, 0], label: 'W' },
          { id: 'X', at: [1, 0], label: 'X' },
          { id: 'Z', at: [0, 1], label: 'Z' },
          { id: 'Y', at: [1, 1], label: 'Y' },
        ]}
        arrows={[
          { from: 'W', to: 'X', label: 'ψ′' },
          { from: 'W', to: 'Z', label: 'π′' },
          { from: 'X', to: 'Y', label: 'π' },
          { from: 'Z', to: 'Y', label: 'ψ' },
        ]}
      />
      <p className="text-[12.5px] text-stone-600">
        Exercise 18.8.B builds <M>{String.raw`\psi^*(R^i\pi_*\sF) \to R^i\pi'_*(\psi')^*\sF`}</M> from this square,
        and Exercise 18.8.D specialises it to a point: the fibre of the pushforward always maps to the cohomology
        of the fibre, though not always isomorphically.
      </p>
    </WidgetFrame>
  )
}

/* --------------------------------------------- 18.9  the Chow induction --- */

export function ChowInductionWidget() {
  const [d, setD] = useState(3)
  const steps = Array.from({ length: d + 2 }, (_, k) => d - k)
  return (
    <WidgetFrame
      title="Descending the support"
      onReset={() => setD(3)}
      caption={
        <>
          Grothendieck&rsquo;s Coherence Theorem is proved by induction on{' '}
          <M>{String.raw`\dim \Supp \sF`}</M>, with base case <M>{String.raw`-1`}</M>, i.e.{' '}
          <M>{String.raw`\sF = 0`}</M>. Chow&rsquo;s Lemma supplies a projective{' '}
          <M>{String.raw`\mu \colon X' \to X`}</M> which is an isomorphism over a dense open{' '}
          <M>{String.raw`U`}</M>; the kernel and cokernel of{' '}
          <M>{String.raw`\sF \to \mu_*\mu^*\sF`}</M> then live on <M>{String.raw`X \setminus U`}</M>, which is
          strictly smaller. Step down the ladder and see the induction bottom out.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\dim \Supp \sF`}</M>} value={d} onChange={setD} min={0} max={5} />
      </Row>
      <div className="flex flex-wrap items-center gap-1.5">
        {steps.map((s) => (
          <span key={s} className="inline-flex items-center gap-1.5">
            <Chip tone={s === -1 ? 'emerald' : 'violet'}>{s === -1 ? 'ℱ = 0' : `dim Supp = ${s}`}</Chip>
            {s > -1 && <span className="text-stone-400">→</span>}
          </span>
        ))}
      </div>
      <Diagram
        nodes={[
          { id: 'Xp', at: [0.4, 0], label: 'X′' },
          { id: 'P', at: [0, 1], label: 'X ×_A ∏ Ūᵢ' },
          { id: 'X', at: [1, 1], label: 'X' },
          { id: 'U', at: [0, 2], label: '∏ Ūᵢ' },
          { id: 'S', at: [1, 2], label: 'Spec A' },
        ]}
        arrows={[
          { from: 'Xp', to: 'P', label: 'cl. emb.' },
          { from: 'Xp', to: 'X', label: 'µ' },
          { from: 'P', to: 'X', label: 'proj.' },
          { from: 'P', to: 'U', label: 'proper' },
          { from: 'X', to: 'S', label: 'proper' },
          { from: 'U', to: 'S', label: 'proj.' },
        ]}
        cell={[170, 78]}
      />
    </WidgetFrame>
  )
}
