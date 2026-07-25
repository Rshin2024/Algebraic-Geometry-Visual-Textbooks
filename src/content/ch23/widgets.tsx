/**
 * Interactive machinery for Chapter 23 — Derived functors.
 *
 * Every widget here is self-contained, deterministic, and built only out of the
 * shared widget kit plus plain SVG/CSS.  They are all reached through collapsed
 * <Expand> panels, so the straight-down-the-page reading of the book is
 * untouched.
 */
import { useId, useState, type ReactNode } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

type Tone = 'zero' | 'live' | 'hot' | 'warm' | 'dim'

const TONE: Record<Tone, string> = {
  zero: 'bg-stone-50 text-stone-400 ring-stone-200',
  live: 'bg-white text-stone-800 ring-stone-300',
  hot: 'bg-violet-100 text-violet-900 ring-violet-400',
  warm: 'bg-amber-50 text-amber-900 ring-amber-300',
  dim: 'bg-stone-100 text-stone-500 ring-stone-200',
}

/**
 * A page of a spectral sequence, or any (p, q)-indexed grid: column index p
 * increases to the right, row index q increases *upward*, exactly as the book
 * draws its double complexes.
 */
function PQGrid({
  cols, rows, cell, colLabel = 'p', rowLabel = 'q',
}: {
  cols: number
  rows: number
  cell: (p: number, q: number) => { body: ReactNode; tone?: Tone }
  colLabel?: string
  rowLabel?: string
}) {
  const qs = Array.from({ length: rows }, (_, i) => rows - 1 - i)
  const ps = Array.from({ length: cols }, (_, i) => i)
  return (
    <div className="overflow-x-auto">
      <table className="mx-auto border-separate border-spacing-1 text-[11.5px]">
        <tbody>
          {qs.map((q) => (
            <tr key={q}>
              <th className="pr-1 text-right font-normal text-stone-500">
                {rowLabel}&thinsp;=&thinsp;{q}
              </th>
              {ps.map((p) => {
                const c = cell(p, q)
                return (
                  <td key={p}>
                    <div
                      className={`flex h-11 min-w-[86px] items-center justify-center rounded px-1.5 text-center ring-1 ${
                        TONE[c.tone ?? 'live']
                      }`}
                    >
                      {c.body}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
          <tr>
            <th />
            {ps.map((p) => (
              <th key={p} className="pt-0.5 font-normal text-stone-500">
                {colLabel}&thinsp;=&thinsp;{p}
              </th>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

/* ============================================================ §23.1  Tor === */

/**
 * Tor over Z, computed by hand from the free resolution 0 → Z --·n--> Z → Z/n → 0.
 * The wheel shows multiplication by n on Z/m: its kernel is Tor_1 and its
 * cokernel is Tor_0 = Z/m ⊗ Z/n.
 */
export function TorOfCyclicWidget() {
  const [m, setM] = useState(6)
  const [n, setN] = useState(4)
  const uid = useId().replace(/:/g, '')
  const g = gcd(m, n)
  const W = 300, H = 232
  const cx = 150, cy = 112, R = 84
  const at = (i: number): [number, number] => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / m
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)]
  }
  const idx = Array.from({ length: m }, (_, i) => i)

  return (
    <WidgetFrame
      title="Tor over Z, from a free resolution"
      onReset={() => { setM(6); setN(4) }}
      caption={
        <>
          The resolution <M>{String.raw`0 \to \Z \xrightarrow{\ \cdot n\ } \Z \to \Z/n \to 0`}</M>{' '}
          is truncated to <M>{String.raw`\Z \xrightarrow{\ \cdot n\ } \Z \to 0`}</M> and tensored
          with <M>{String.raw`\Z/m`}</M>. Everything about{' '}
          <M>{String.raw`\Tor^{\Z}_i(\Z/m, \Z/n)`}</M> is visible in one map: multiplication by{' '}
          <M>{String.raw`n`}</M> on the wheel <M>{String.raw`\Z/m`}</M>. Its kernel (filled dots)
          is <M>{String.raw`\Tor_1`}</M>; its cokernel is <M>{String.raw`\Tor_0`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={2} max={12} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
        <defs>
          <marker id={`t${uid}`} viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#a78bfa" />
          </marker>
        </defs>
        {idx.map((i) => {
          const j = (i * n) % m
          if (i === j) return null
          const [x1, y1] = at(i)
          const [x2, y2] = at(j)
          const qx = cx + ((x1 + x2) / 2 - cx) * 0.4
          const qy = cy + ((y1 + y2) / 2 - cy) * 0.4
          return (
            <path
              key={`a${i}`}
              d={`M${x1.toFixed(1)},${y1.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`}
              fill="none"
              stroke="#c4b5fd"
              strokeWidth={1.1}
              markerEnd={`url(#t${uid})`}
            />
          )
        })}
        {idx.map((i) => {
          const [x, y] = at(i)
          const inKer = (i * n) % m === 0
          return (
            <g key={`d${i}`}>
              <circle cx={x} cy={y} r={inKer ? 8 : 6} fill={inKer ? '#7c3aed' : '#fff'} stroke="#44403c" strokeWidth={1.2} />
              <text x={x} y={y + 3.4} fontSize={9} textAnchor="middle" fill={inKer ? '#fff' : '#44403c'}>{i}</text>
            </g>
          )
        })}
        <text x={cx} y={H - 12} fontSize={11} textAnchor="middle" fill="#57534e">
          {`x ↦ ${n}x  on  Z/${m}`}
        </text>
      </svg>
      <Row>
        <Readout label={<M>{String.raw`\gcd(m,n)`}</M>} value={g} />
        <Readout label={<>#&thinsp;kernel</>} value={g} />
        <Readout label={<>#&thinsp;image</>} value={m / g} />
        <Readout label={<M>{String.raw`\Tor_0`}</M>} value={g === 1 ? '0' : `Z/${g}`} />
        <Readout label={<M>{String.raw`\Tor_1`}</M>} value={g === 1 ? '0' : `Z/${g}`} />
        <Readout label={<M>{String.raw`\Tor_{i\geq 2}`}</M>} value="0" />
      </Row>
    </WidgetFrame>
  )
}

/**
 * The long exact sequence (23.1.0.2) made completely explicit for
 * 0 → Z --·n--> Z → Z/n → 0 tensored with M = Z/m: every group is finite, so
 * exactness can be checked by counting.
 */
export function TorLongExactWidget() {
  const [m, setM] = useState(6)
  const [n, setN] = useState(4)
  const g = gcd(m, n)
  const terms: { label: ReactNode; order: number; tone: Tone }[] = [
    { label: <M>{String.raw`\Tor_1(M,\Z)`}</M>, order: 1, tone: 'zero' },
    { label: <M>{String.raw`\Tor_1(M,\Z)`}</M>, order: 1, tone: 'zero' },
    { label: <M>{String.raw`\Tor_1(M,\Z/n)`}</M>, order: g, tone: 'hot' },
    { label: <M>{String.raw`M\otimes\Z`}</M>, order: m, tone: 'live' },
    { label: <M>{String.raw`M\otimes\Z`}</M>, order: m, tone: 'live' },
    { label: <M>{String.raw`M\otimes\Z/n`}</M>, order: g, tone: 'warm' },
    { label: <M>{String.raw`0`}</M>, order: 1, tone: 'zero' },
  ]
  // Exactness of a finite exact sequence <=> alternating product of orders is 1.
  let alt = 1
  terms.forEach((t, i) => { alt *= i % 2 === 0 ? t.order : 1 / t.order })

  return (
    <WidgetFrame
      title="A long exact sequence you can count"
      onReset={() => { setM(6); setN(4) }}
      caption={
        <>
          With <M>{String.raw`M = \Z/m`}</M> and the short exact sequence{' '}
          <M>{String.raw`0 \to \Z \xrightarrow{\cdot n} \Z \to \Z/n \to 0`}</M>, every term of
          (23.1.0.2) is a finite group. A finite complex is exact exactly when the alternating
          product of the orders is <M>{String.raw`1`}</M> — drag <M>{String.raw`m`}</M> and{' '}
          <M>{String.raw`n`}</M> and watch it stay there. Notice that the sequence would
          <em> fail</em> to be exact if <M>{String.raw`\Tor_1`}</M> were replaced by{' '}
          <M>{String.raw`0`}</M> whenever <M>{String.raw`\gcd(m,n) > 1`}</M>: that missing group
          is precisely what <M>{String.raw`\Tor`}</M> was invented to supply.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={2} max={12} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
      </Row>
      <div className="flex flex-wrap items-stretch justify-center gap-1">
        {terms.map((t, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className={`flex min-w-[92px] flex-col items-center rounded px-2 py-1 ring-1 ${TONE[t.tone]}`}>
              <span className="text-[11.5px]">{t.label}</span>
              <span className="font-mono text-[11px]">order {t.order}</span>
            </div>
            {i < terms.length - 1 && <span className="text-stone-400">→</span>}
          </div>
        ))}
      </div>
      <Row>
        <Readout label="alternating product of orders" value={alt.toFixed(3)} />
        <Readout label="exact?" value={Math.abs(alt - 1) < 1e-9 ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/**
 * Independence of the resolution: pad the free resolution of Z/n with k copies
 * of the acyclic complex Z --=--> Z and watch Tor refuse to move.
 */
export function ResolutionIndependenceWidget() {
  const [k, setK] = useState(0)
  const [m, setM] = useState(6)
  const [n, setN] = useState(4)
  const g = gcd(m, n)
  return (
    <WidgetFrame
      title="Different resolutions, same Tor"
      onReset={() => { setK(0); setM(6); setN(4) }}
      caption={
        <>
          The resolution <M>{String.raw`\mathscr R_k`}</M> of <M>{String.raw`\Z/n`}</M> uses
          rank-<M>{String.raw`(1+k)`}</M> free modules with differential{' '}
          <M>{String.raw`\mathrm{diag}(n, 1, \ldots, 1)`}</M>. It really is a resolution for every{' '}
          <M>{String.raw`k`}</M>: the identity blocks contribute nothing to kernel or cokernel.
          Tensoring with <M>{String.raw`\Z/m`}</M> keeps that true, which is exactly point (2) of
          the &ldquo;pull these observations together&rdquo; list — the answer is canonically
          independent of <M>{String.raw`\mathscr R`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={2} max={12} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
        <Stepper label={<M>{String.raw`k`}</M>} value={k} onChange={setK} min={0} max={4} />
      </Row>
      <div className="rounded bg-white p-2 ring-1 ring-stone-200">
        <M>{String.raw`0 \longrightarrow A^{\oplus ${1 + k}} \xrightarrow{\ \mathrm{diag}(${n}${
          k ? ', 1'.repeat(k) : ''
        })\ } A^{\oplus ${1 + k}} \longrightarrow \Z/${n} \longrightarrow 0`}</M>
      </div>
      <div className="rounded bg-white p-2 ring-1 ring-stone-200">
        <M>{String.raw`(\Z/${m})^{\oplus ${1 + k}} \xrightarrow{\ \mathrm{diag}(${n}${
          k ? ', 1'.repeat(k) : ''
        })\ } (\Z/${m})^{\oplus ${1 + k}} \longrightarrow 0`}</M>
      </div>
      <Row>
        <Readout label="ranks used" value={`${1 + k}, ${1 + k}`} />
        <Readout label={<M>{String.raw`\Tor_0`}</M>} value={g === 1 ? '0' : `Z/${g}`} />
        <Readout label={<M>{String.raw`\Tor_1`}</M>} value={g === 1 ? '0' : `Z/${g}`} />
      </Row>
    </WidgetFrame>
  )
}

/** The horseshoe construction (23.1.2.1): fill in the middle row. */
export function HorseshoeWidget() {
  const [a, setA] = useState(2)   // rank n'_i
  const [b, setB] = useState(3)   // rank n''_i
  const [block, setBlock] = useState(true)
  const rows = [
    { name: <M>{String.raw`N'`}</M>, ranks: [a, a, a], tone: 'live' as Tone },
    { name: <M>{String.raw`N`}</M>, ranks: [a + b, a + b, a + b], tone: 'hot' as Tone },
    { name: <M>{String.raw`N''`}</M>, ranks: [b, b, b], tone: 'live' as Tone },
  ]
  const size = a + b
  return (
    <WidgetFrame
      title="Filling in the horseshoe"
      onReset={() => { setA(2); setB(3); setBlock(true) }}
      caption={
        <>
          The two legs of the horseshoe — resolutions of <M>{String.raw`N'`}</M> and{' '}
          <M>{String.raw`N''`}</M> — are given. The middle is forced: term by term it is the direct
          sum, and the differential is block upper triangular, with the top-left block the
          differential of <M>{String.raw`\mathscr R'`}</M>, the bottom-right block that of{' '}
          <M>{String.raw`\mathscr R''`}</M>, and the top-right block the lift produced by Exercise
          23.1.C. Every column other than the <M>{String.raw`N`}</M>-column is a &ldquo;direct sum
          exact sequence&rdquo;, which is why the columns stay exact after applying any additive
          functor.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n'_i`}</M>} value={a} onChange={setA} min={1} max={4} />
        <Slider label={<M>{String.raw`n''_i`}</M>} value={b} onChange={setB} min={1} max={4} />
        <Toggle label="show the block upper triangular differential" value={block} onChange={setBlock} />
      </Row>
      <table className="mx-auto border-separate border-spacing-1 text-[11.5px]">
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              <td className="pr-1 text-right text-stone-500">⋯ →</td>
              {r.ranks.map((rk, ci) => (
                <td key={ci}>
                  <div className={`flex h-10 min-w-[92px] items-center justify-center rounded ring-1 ${TONE[r.tone]}`}>
                    <M>{String.raw`A^{\oplus ${rk}}`}</M>
                  </div>
                </td>
              ))}
              <td>
                <div className={`flex h-10 min-w-[52px] items-center justify-center rounded ring-1 ${TONE[r.tone]}`}>
                  {r.name}
                </div>
              </td>
              <td className="pl-1 text-stone-500">→ 0</td>
            </tr>
          ))}
        </tbody>
      </table>
      {block && (
        <div className="mt-1 flex flex-col items-center gap-1">
          <M>{String.raw`d = \begin{pmatrix} d' & \ast \\ 0 & d'' \end{pmatrix}`}</M>
          <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${size}, 16px)` }}>
            {Array.from({ length: size * size }, (_, t) => {
              const r = Math.floor(t / size), c = t % size
              const cls =
                r < a && c < a ? 'bg-violet-400'
                  : r >= a && c >= a ? 'bg-teal-400'
                    : r < a && c >= a ? 'bg-amber-300'
                      : 'bg-stone-200'
              return <div key={t} className={`h-4 w-4 ${cls}`} />
            })}
          </div>
          <p className="text-[11.5px] text-stone-600">
            violet <M>{String.raw`d'`}</M> &middot; teal <M>{String.raw`d''`}</M> &middot; amber the
            chosen lift &middot; grey forced to be <M>{String.raw`0`}</M>
          </p>
        </div>
      )}
    </WidgetFrame>
  )
}

/* ================================================ §23.2  Derived functors === */

/** The lifting property (23.2.1.1), tested on Z ↠ Z/n and P = Z^r or Z/d. */
export function ProjectiveLiftWidget() {
  const [kind, setKind] = useState<'free' | 'cyclic'>('cyclic')
  const [r, setR] = useState(1)
  const [d, setD] = useState(4)
  const [n, setN] = useState(6)
  const g = gcd(d, n)
  const total = kind === 'free' ? `${n}^${r}` : `${g}`
  const lifting = kind === 'free' ? `${n}^${r}` : '1'
  const projective = kind === 'free' || g === 1
  return (
    <WidgetFrame
      title="Does every map lift?"
      onReset={() => { setKind('cyclic'); setR(1); setD(4); setN(6) }}
      caption={
        <>
          Fix the surjection <M>{String.raw`\Z \twoheadrightarrow \Z/n`}</M>. A map{' '}
          <M>{String.raw`P \to \Z/n`}</M> lifts to <M>{String.raw`P \to \Z`}</M> exactly when the
          dotted arrow of (23.2.1.1) can be filled in. For a free{' '}
          <M>{String.raw`P = \Z^{\oplus r}`}</M> you just choose an integer preimage of each
          generator — every map lifts, and choosing is where the Axiom of Choice enters. For{' '}
          <M>{String.raw`P = \Z/d`}</M> the only map that lifts is the zero map, since{' '}
          <M>{String.raw`\Hom(\Z/d, \Z) = 0`}</M>; so <M>{String.raw`\Z/d`}</M> is projective only
          when it has no nonzero maps to <M>{String.raw`\Z/n`}</M> at all.
        </>
      }
    >
      <Row>
        <Choice
          value={kind}
          onChange={setKind}
          options={[
            { value: 'free', label: <M>{String.raw`P = \Z^{\oplus r}`}</M> },
            { value: 'cyclic', label: <M>{String.raw`P = \Z/d`}</M> },
          ]}
        />
        {kind === 'free'
          ? <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={1} max={3} />
          : <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={2} max={12} />}
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={12} />
      </Row>
      <div className="rounded bg-white p-2 text-center ring-1 ring-stone-200">
        <M>{String.raw`\begin{array}{ccc} & & P \\ & \overset{\text{exists?}}{\swarrow} & \downarrow \\ \Z & \twoheadrightarrow & \Z/n \end{array}`}</M>
      </div>
      <Row>
        <Readout label={<M>{String.raw`\#\Hom(P,\Z/n)`}</M>} value={total} />
        <Readout label="of which lift" value={lifting} />
        <Readout label="projective?" value={projective ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Exercise 23.2.H: injective Z-modules are exactly the divisible ones. */
export function DivisibleInjectiveWidget() {
  const [grp, setGrp] = useState<'Z' | 'Q' | 'QZ' | 'Zn'>('Z')
  const [n, setN] = useState(2)
  const [mod, setMod] = useState(6)
  const label: Record<typeof grp, ReactNode> = {
    Z: <M>{String.raw`\Z`}</M>,
    Q: <M>{String.raw`\Q`}</M>,
    QZ: <M>{String.raw`\Q/\Z`}</M>,
    Zn: <M>{String.raw`\Z/${mod}`}</M>,
  }
  // Divisibility: Z fails for |n|>1; Q and Q/Z always divisible; Z/mod is divisible by n iff gcd(n,mod)=1.
  const divisible =
    grp === 'Z' ? n === 1
      : grp === 'Q' || grp === 'QZ' ? true
        : gcd(n, mod) === 1
  const witness =
    grp === 'Z' ? (n === 1 ? 'q itself' : 'no integer q′ with nq′ = 1')
      : grp === 'Q' ? 'q′ = q/n'
        : grp === 'QZ' ? 'q′ = q/n (mod Z)'
          : gcd(n, mod) === 1 ? `q′ = n⁻¹q (n invertible mod ${mod})` : `n kills a subgroup of Z/${mod}`
  return (
    <WidgetFrame
      title="Divisible = injective, for abelian groups"
      onReset={() => { setGrp('Z'); setN(2); setMod(6) }}
      caption={
        <>
          Exercise 23.2.H says a <M>{String.raw`\Z`}</M>-module is injective if and only if it is
          divisible. Divisibility is a purely mechanical test: given{' '}
          <M>{String.raw`q`}</M> and <M>{String.raw`n \neq 0`}</M>, can you always solve{' '}
          <M>{String.raw`nq' = q`}</M>? <M>{String.raw`\Z`}</M> fails at the very first step, which
          is why Exercise 23.2.I has to enlarge <M>{String.raw`M`}</M> to{' '}
          <M>{String.raw`(F \otimes_{\Z} \Q)/K`}</M> before it can find an injective containing it.
        </>
      }
    >
      <Row>
        <Choice
          value={grp}
          onChange={setGrp}
          options={[
            { value: 'Z', label: <M>{String.raw`\Z`}</M> },
            { value: 'Q', label: <M>{String.raw`\Q`}</M> },
            { value: 'QZ', label: <M>{String.raw`\Q/\Z`}</M> },
            { value: 'Zn', label: <M>{String.raw`\Z/m`}</M> },
          ]}
        />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={9} />
        {grp === 'Zn' && <Slider label={<M>{String.raw`m`}</M>} value={mod} onChange={setMod} min={2} max={12} />}
      </Row>
      <Row>
        <Readout label={<>group <M>{String.raw`Q`}</M></>} value={label[grp]} />
        <Readout label={<>can we solve <M>{String.raw`nq'=q`}</M>?</>} value={divisible ? 'always' : 'not always'} />
        <Readout label="witness" value={witness} />
        <Readout label="injective?" value={divisible ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Property (i) + (ii) of a δ-functor: the long exact sequence and its ladder. */
export function DeltaFunctorLadderWidget() {
  const [i, setI] = useState(1)
  const [ladder, setLadder] = useState(false)
  const chain: { t: string; arg: string; delta?: boolean }[] = [
    { t: `${i - 1}`, arg: `A''`, delta: true },
    { t: `${i}`, arg: `A'` },
    { t: `${i}`, arg: `A` },
    { t: `${i}`, arg: `A''`, delta: true },
    { t: `${i + 1}`, arg: `A'` },
  ]
  return (
    <WidgetFrame
      title="A δ-functor is a machine with a crank"
      onReset={() => { setI(1); setLadder(false) }}
      caption={
        <>
          Property (i) says the crank turns forever: each short exact sequence produces one infinite
          exact sequence, and <M>{String.raw`\delta^i`}</M> is the tooth that carries you from
          degree <M>{String.raw`i`}</M> up to degree <M>{String.raw`i+1`}</M>. Property (ii) says
          the crank is bolted down: a morphism of short exact sequences makes every square,{' '}
          <em>including</em> the ones containing a <M>{String.raw`\delta`}</M>, commute. Step{' '}
          <M>{String.raw`i`}</M> and watch the same shape reappear at every degree.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`i`}</M>} value={i} onChange={setI} min={1} max={6} />
        <Toggle label="show a morphism of short exact sequences" value={ladder} onChange={setLadder} />
      </Row>
      <div className="flex flex-wrap items-center justify-center gap-1">
        <span className="text-stone-400">⋯ →</span>
        {chain.map((c, k) => (
          <div key={k} className="flex items-center gap-1">
            <div className={`rounded px-2 py-1 ring-1 ${TONE[ladder ? 'dim' : 'live']}`}>
              <M>{String.raw`T^{${c.t}}(${c.arg})`}</M>
            </div>
            {k < chain.length - 1 && (
              <span className={c.delta ? 'text-violet-700' : 'text-stone-400'}>
                {c.delta ? '—δ→' : '→'}
              </span>
            )}
          </div>
        ))}
        <span className="text-stone-400">→ ⋯</span>
      </div>
      {ladder && (
        <div className="mt-2 flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <div className="rounded bg-violet-100 px-2 py-1 text-violet-900 ring-1 ring-violet-400">
              <M>{String.raw`T^{${i}}(a'')`}</M>
            </div>
            <span className="text-violet-700">—δ→</span>
            <div className="rounded bg-violet-100 px-2 py-1 text-violet-900 ring-1 ring-violet-400">
              <M>{String.raw`T^{${i + 1}}(a')`}</M>
            </div>
          </div>
          <div className="flex items-center gap-2 text-stone-400">
            <span className="w-[110px] text-center">↓</span>
            <span className="w-[24px]" />
            <span className="w-[110px] text-center">↓</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded bg-white px-2 py-1 ring-1 ring-stone-300">
              <M>{String.raw`T^{${i}}(A'')`}</M>
            </div>
            <span className="text-violet-700">—δ→</span>
            <div className="rounded bg-white px-2 py-1 ring-1 ring-stone-300">
              <M>{String.raw`T^{${i + 1}}(A')`}</M>
            </div>
          </div>
        </div>
      )}
    </WidgetFrame>
  )
}

/* ========================================= §23.3  Spectral sequence pages === */

/**
 * The E_2 page of the Grothendieck composition-of-functors spectral sequence,
 * and of its special case, Leray.  Move the differential and the antidiagonal.
 */
export function SpectralPageWidget() {
  const [preset, setPreset] = useState<'groth' | 'leray'>('groth')
  const [r, setR] = useState(2)
  const [p0, setP0] = useState(0)
  const [q0, setQ0] = useState(1)
  const [tot, setTot] = useState(2)
  const cols = 5, rows = 4
  const entry = (p: number, q: number) =>
    preset === 'groth'
      ? String.raw`R^{${q}}G(R^{${p}}F X)`
      : String.raw`H^{${q}}(Y, R^{${p}}\pi_*\sF)`
  const target: [number, number] = [p0 + r, q0 - r + 1]
  const source: [number, number] = [p0 - r, q0 + r - 1]
  return (
    <WidgetFrame
      title="Turning the pages of a spectral sequence"
      onReset={() => { setPreset('groth'); setR(2); setP0(0); setQ0(1); setTot(2) }}
      caption={
        <>
          The <M>{String.raw`E_2`}</M> page carries the two functors on two different axes:{' '}
          <M>{String.raw`p`}</M> counts the derived functors of <M>{String.raw`F`}</M> and{' '}
          <M>{String.raw`q`}</M> those of <M>{String.raw`G`}</M>. The differential on page{' '}
          <M>{String.raw`r`}</M> is a knight&rsquo;s move{' '}
          <M>{String.raw`d_r\colon E_r^{p,q} \to E_r^{p+r,\,q-r+1}`}</M> — pick a square and watch
          where it points, and note that it eventually points off the grid, so the page stabilises.
          What survives on the antidiagonal <M>{String.raw`p+q = n`}</M> assembles (as the graded
          pieces of a filtration) into <M>{String.raw`R^{n}(G\circ F)(X)`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={preset}
          onChange={setPreset}
          options={[
            { value: 'groth', label: 'Grothendieck' },
            { value: 'leray', label: 'Leray' },
          ]}
        />
        <Slider label={<>page <M>{String.raw`r`}</M></>} value={r} onChange={setR} min={2} max={5} />
        <Slider label={<>total degree <M>{String.raw`n`}</M></>} value={tot} onChange={setTot} min={0} max={cols + rows - 2} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`p`}</M>} value={p0} onChange={setP0} min={0} max={cols - 1} />
        <Slider label={<M>{String.raw`q`}</M>} value={q0} onChange={setQ0} min={0} max={rows - 1} />
      </Row>
      <PQGrid
        cols={cols}
        rows={rows}
        cell={(p, q) => {
          const isSel = p === p0 && q === q0
          const isTgt = p === target[0] && q === target[1]
          const isSrc = p === source[0] && q === source[1]
          const onDiag = p + q === tot
          return {
            body: <M>{entry(p, q)}</M>,
            tone: isSel ? 'hot' : isTgt || isSrc ? 'warm' : onDiag ? 'live' : 'dim',
          }
        }}
      />
      <Row>
        <Readout
          label={<M>{String.raw`d_{${r}}`}</M>}
          value={
            target[0] < cols && target[1] >= 0
              ? `(${p0},${q0}) → (${target[0]},${target[1]})`
              : `(${p0},${q0}) → 0 (off the page)`
          }
        />
        <Readout
          label="abuts to"
          value={preset === 'groth' ? `R^${tot}(G∘F)(X)` : `H^${tot}(X, F)`}
        />
      </Row>
    </WidgetFrame>
  )
}

/**
 * A Cartan–Eilenberg resolution (23.3.7.1): the rows resolve C^•, and the three
 * derived complexes Z^p, B^p, H^p are themselves injective resolutions.
 */
export function CartanEilenbergWidget() {
  const [p, setP] = useState(1)
  const [show, setShow] = useState<'I' | 'Z' | 'B' | 'H'>('I')
  const cols = 4, rows = 3
  const name = (q: number) =>
    show === 'I' ? String.raw`I^{p,${q}}`
      : show === 'Z' ? String.raw`Z^{p}(I^{\bullet,${q}})`
        : show === 'B' ? String.raw`B^{p}(I^{\bullet,${q}})`
          : String.raw`H^{p}(I^{\bullet,${q}})`
  const base =
    show === 'I' ? String.raw`C^{p}`
      : show === 'Z' ? String.raw`Z^{p}(C^\bullet)`
        : show === 'B' ? String.raw`B^{p}(C^\bullet)`
          : String.raw`H^{p}(C^\bullet)`
  return (
    <WidgetFrame
      title="What a Cartan–Eilenberg resolution guarantees"
      onReset={() => { setP(1); setShow('I') }}
      caption={
        <>
          Resolving each <M>{String.raw`C^p`}</M> separately is easy; the content of
          Exercise 23.3.G is that you can do it <em>compatibly</em>, so that taking kernels, images
          and homology along a row and then reading up the column again gives injective
          resolutions. That is the whole reason the proof of Theorem 23.3.5 can say &ldquo;
          <M>{String.raw`G`}</M> and <M>{String.raw`H^p`}</M> commute&rdquo;: the sequences
          (23.3.8.1) and (23.3.8.2) are sequences of injectives, hence split, hence survive{' '}
          <M>{String.raw`G`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={show}
          onChange={setShow}
          options={[
            { value: 'I', label: <M>{String.raw`I^{p,q}`}</M> },
            { value: 'Z', label: <M>{String.raw`Z^p`}</M> },
            { value: 'B', label: <M>{String.raw`B^p`}</M> },
            { value: 'H', label: <M>{String.raw`H^p`}</M> },
          ]}
        />
        <Slider label={<M>{String.raw`p`}</M>} value={p} onChange={setP} min={0} max={cols - 1} />
      </Row>
      <PQGrid
        cols={cols}
        rows={rows}
        cell={(pp, q) => ({
          body: <M>{show === 'I' ? String.raw`I^{${pp},${q}}` : name(q).replace('{p}', `{${pp}}`)}</M>,
          tone: pp === p ? 'hot' : 'dim',
        })}
      />
      <div className="mt-1 flex flex-wrap items-center justify-center gap-2 text-[12.5px] text-stone-700">
        <span>the highlighted column is an injective resolution of</span>
        <span className="rounded bg-white px-2 py-1 ring-1 ring-stone-300">
          <M>{base.replace('{p}', `{${p}}`)}</M>
        </span>
      </div>
    </WidgetFrame>
  )
}

/* ================================================= §23.4  O-module widgets == */

/** Flasque or not: constant sheaves fail, skyscrapers succeed. */
export function FlasqueWidget() {
  const [kind, setKind] = useState<'constant' | 'skyscraper'>('constant')
  const [split, setSplit] = useState(true)
  const [p, setP] = useState(3)
  const W = 460, H = 128
  const sx = (t: number) => 30 + (t / 10) * (W - 60)
  const pieces: [number, number][] = split ? [[0.6, 4.0], [6.0, 9.4]] : [[0.6, 9.4]]
  const inU = pieces.some(([l, r]) => p >= l && p <= r)
  const FV = kind === 'constant' ? 'Z' : 'Q'
  const FU = kind === 'constant'
    ? (split ? 'Z ⊕ Z' : 'Z')
    : (inU ? 'Q' : '0')
  const onto = kind === 'constant' ? !split : true
  return (
    <WidgetFrame
      title="Is the restriction map onto?"
      onReset={() => { setKind('constant'); setSplit(true); setP(3) }}
      caption={
        <>
          Flasqueness is the crudest possible condition on a sheaf: every section on a smaller open
          set is already the restriction of a section on a bigger one. A constant sheaf fails it as
          soon as the smaller open set falls apart into two pieces — a locally constant function can
          take different values on the two pieces, and no single global constant restricts to it. A
          skyscraper cannot fail: away from its point everything is <M>{String.raw`0`}</M>, and near
          its point the restriction is an isomorphism. This is why injective &rArr; flasque &rArr;{' '}
          <M>{String.raw`\Gamma`}</M>-acyclic is the ladder used in Exercises 23.4.F and 23.4.G.
        </>
      }
    >
      <Row>
        <Choice
          value={kind}
          onChange={setKind}
          options={[
            { value: 'constant', label: <>constant <M>{String.raw`\underline{\Z}`}</M></> },
            { value: 'skyscraper', label: <>skyscraper <M>{String.raw`\Q`}</M> at <M>{String.raw`p`}</M></> },
          ]}
        />
        <Toggle label="break U into two pieces" value={split} onChange={setSplit} />
        {kind === 'skyscraper' && <Slider label={<M>{String.raw`p`}</M>} value={p} onChange={setP} min={0} max={10} step={0.1} format={(v) => v.toFixed(1)} />}
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
        <text x={26} y={26} fontSize={11} fill="#57534e">V = X</text>
        <line x1={sx(0)} y1={40} x2={sx(10)} y2={40} stroke="#44403c" strokeWidth={3} strokeLinecap="round" />
        <text x={26} y={80} fontSize={11} fill="#57534e">U</text>
        {pieces.map(([l, r], i) => (
          <line key={i} x1={sx(l)} y1={94} x2={sx(r)} y2={94} stroke="#7c3aed" strokeWidth={5} strokeLinecap="round" />
        ))}
        {kind === 'skyscraper' && (
          <g>
            <circle cx={sx(p)} cy={40} r={4.5} fill="#0d9488" />
            <circle cx={sx(p)} cy={94} r={4.5} fill={inU ? '#0d9488' : '#fff'} stroke="#0d9488" strokeWidth={1.4} />
            <text x={sx(p)} y={116} fontSize={10.5} textAnchor="middle" fill="#0f766e">p</text>
          </g>
        )}
      </svg>
      <Row>
        <Readout label={<M>{String.raw`\sF(V)`}</M>} value={FV} />
        <Readout label={<M>{String.raw`\sF(U)`}</M>} value={FU} />
        <Readout label="restriction surjective?" value={onto ? 'yes' : 'no'} />
        <Readout label="flasque?" value={kind === 'skyscraper' ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** §23.4.7: why there is no projective sheaf surjecting onto the constant sheaf Z. */
export function NoProjectivesWidget() {
  const [v, setV] = useState(4)
  const [w, setW] = useState(2)
  const W = 460, H = 138
  const sx = (t: number) => 30 + (t / 10) * (W - 60)
  const q = 5
  const wOk = w < v
  // Z_{X-q}(V) = Z iff V ⊂ X−q, and V always contains q here; Z_W(V) = Z iff V ⊂ W.
  const zXq = false
  const zW = !wOk
  return (
    <WidgetFrame
      title="The stalk that has to be zero"
      onReset={() => { setV(4); setW(2) }}
      caption={
        <>
          <M>{String.raw`\underline{\Z}_U`}</M> has sections only over open sets contained in{' '}
          <M>{String.raw`U`}</M>. Shrink <M>{String.raw`W`}</M> strictly inside{' '}
          <M>{String.raw`V`}</M>: then <M>{String.raw`V`}</M> is contained neither in{' '}
          <M>{String.raw`X - q`}</M> (it contains <M>{String.raw`q`}</M>) nor in{' '}
          <M>{String.raw`W`}</M>, so both groups of sections vanish and any lift is forced to send{' '}
          <M>{String.raw`P(V)`}</M> to <M>{String.raw`0`}</M>. Since this happens for{' '}
          <em>every</em> neighbourhood <M>{String.raw`V`}</M> of <M>{String.raw`q`}</M>, the map on
          stalks at <M>{String.raw`q`}</M> is zero, and <M>{String.raw`\psi`}</M> was not surjective
          after all.
        </>
      }
    >
      <Row>
        <Slider label={<>radius of <M>{String.raw`V`}</M></>} value={v} onChange={setV} min={1} max={5} step={0.5} />
        <Slider label={<>radius of <M>{String.raw`W`}</M></>} value={w} onChange={setW} min={0.5} max={5} step={0.5} />
      </Row>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
        <line x1={sx(0)} y1={40} x2={sx(10)} y2={40} stroke="#44403c" strokeWidth={2} strokeLinecap="round" />
        <text x={26} y={24} fontSize={11} fill="#57534e">X</text>
        <circle cx={sx(q)} cy={40} r={4} fill="#b91c1c" />
        <text x={sx(q)} y={28} fontSize={10.5} textAnchor="middle" fill="#b91c1c">q</text>
        <line x1={sx(q - v)} y1={72} x2={sx(q + v)} y2={72} stroke="#7c3aed" strokeWidth={5} strokeLinecap="round" />
        <text x={sx(q - v) - 6} y={76} fontSize={11} textAnchor="end" fill="#6d28d9">V</text>
        <line x1={sx(q - w)} y1={98} x2={sx(q + w)} y2={98} stroke="#0d9488" strokeWidth={5} strokeLinecap="round" />
        <text x={sx(q - w) - 6} y={102} fontSize={11} textAnchor="end" fill="#0f766e">W</text>
        <line x1={sx(0)} y1={124} x2={sx(q) - 8} y2={124} stroke="#a8a29e" strokeWidth={4} strokeLinecap="round" />
        <line x1={sx(q) + 8} y1={124} x2={sx(10)} y2={124} stroke="#a8a29e" strokeWidth={4} strokeLinecap="round" />
        <text x={sx(10)} y={118} fontSize={10.5} textAnchor="end" fill="#57534e">X − q</text>
      </svg>
      <Row>
        <Readout label={<M>{String.raw`W \subsetneq V`}</M>} value={wOk ? 'yes' : 'no — shrink W'} />
        <Readout label={<M>{String.raw`\underline{\Z}_{X-q}(V)`}</M>} value={zXq ? 'Z' : '0'} />
        <Readout label={<M>{String.raw`\underline{\Z}_{W}(V)`}</M>} value={zW ? 'Z' : '0'} />
        <Readout label={<M>{String.raw`P(V) \to \underline{\Z}(V)`}</M>} value={wOk ? 'zero map' : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* ============================================ §23.5  Čech vs derived functor */

/**
 * The double complex (23.5.2.1), read in the two orientations.  One collapses
 * to derived functor cohomology, the other to Čech cohomology.
 */
export function TwoOrientationsWidget() {
  const [dir, setDir] = useState<'right' | 'up'>('right')
  const [page, setPage] = useState(0)
  const cols = 4, rows = 3
  const multi = (p: number) => (p === 0 ? 'i' : p === 1 ? 'ij' : p === 2 ? 'ijk' : 'ijkl')
  const cell = (p: number, q: number): { body: ReactNode; tone?: Tone } => {
    if (page === 0) {
      return {
        body: <M>{String.raw`\oplus\, \mathscr{Q}_{${q}}(U_{${multi(p)}})`}</M>,
        tone: 'live',
      }
    }
    if (dir === 'right') {
      if (p !== 0) return { body: <M>{String.raw`0`}</M>, tone: 'zero' }
      return page === 1
        ? { body: <M>{String.raw`\mathscr{Q}_{${q}}(X)`}</M>, tone: 'hot' }
        : { body: <M>{q === 0 ? String.raw`\Gamma(X,\sF)` : String.raw`R^{${q}}\Gamma(X,\sF)`}</M>, tone: 'hot' }
    }
    if (q !== 0) return { body: <M>{String.raw`0`}</M>, tone: 'zero' }
    return page === 1
      ? {
        body: <M>{String.raw`\oplus\, \Gamma(U_{${multi(p)}}, \sF)`}</M>,
        tone: 'warm',
      }
      : { body: <M>{String.raw`\check{H}^{${p}}(X,\sF)`}</M>, tone: 'warm' }
  }
  return (
    <WidgetFrame
      title="One double complex, two answers"
      onReset={() => { setDir('right'); setPage(0) }}
      caption={
        <>
          The whole proof of Theorem 23.5.1 is this picture. Filter rightwards first and ingredient
          (A) — injectives have no Čech cohomology — flattens everything into column{' '}
          <M>{String.raw`0`}</M>, where taking vertical cohomology leaves derived functor
          cohomology. Filter upwards first and ingredient (B) — quasicoherent sheaves on affines
          have no derived functor cohomology — flattens everything into row{' '}
          <M>{String.raw`0`}</M>, which is exactly the Čech complex. Both orientations compute the
          cohomology of the same total complex, so the two answers agree.
        </>
      }
    >
      <Row>
        <Choice
          value={dir}
          onChange={setDir}
          options={[
            { value: 'right', label: 'rightward filtration' },
            { value: 'up', label: 'upward filtration' },
          ]}
        />
        <Choice
          value={String(page) as '0' | '1' | '2'}
          onChange={(v) => setPage(Number(v))}
          options={[
            { value: '0', label: <M>{String.raw`E_0`}</M> },
            { value: '1', label: <M>{String.raw`E_1`}</M> },
            { value: '2', label: <M>{String.raw`E_2`}</M> },
          ]}
        />
      </Row>
      <PQGrid cols={cols} rows={rows} cell={cell} colLabel="Čech p" rowLabel="resolution q" />
      <Row>
        <Readout
          label="what survives"
          value={
            page === 0 ? 'nothing yet'
              : dir === 'right' ? 'column 0'
                : 'row 0'
          }
        />
        <Readout
          label="reads off"
          value={page < 2 ? '—' : dir === 'right' ? 'R^iΓ(X, F)' : 'Ȟ^i(X, F)'}
        />
      </Row>
    </WidgetFrame>
  )
}

/** Exercise 23.5.D: inclusion–exclusion, one clickable element at a time. */
export function InclusionExclusionWidget() {
  const PATTERNS = [1, 2, 4, 3, 5, 6, 7]  // bitmasks for nonempty subsets of {1,2,3}
  const [cells, setCells] = useState<number[]>(
    () => [1, 2, 4, 3, 5, 6, 7, 1, 2, 4, 3, 5, 6, 7, 1, 2],
  )
  const has = (c: number, i: number) => (c >> i) & 1
  const size1 = [0, 1, 2].map((i) => cells.filter((c) => has(c, i)).length)
  const size2 = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => cells.filter((c) => has(c, a) && has(c, b)).length)
  const size3 = cells.filter((c) => c === 7).length
  const s1 = size1.reduce((a, b) => a + b, 0)
  const s2 = size2.reduce((a, b) => a + b, 0)
  const alt = s1 - s2 + size3
  const NAMES = ['1', '2', '3']
  return (
    <WidgetFrame
      title="Inclusion–exclusion is a Čech complex"
      onReset={() => setCells([1, 2, 4, 3, 5, 6, 7, 1, 2, 4, 3, 5, 6, 7, 1, 2])}
      caption={
        <>
          Click a cell to change which of <M>{String.raw`U_1, U_2, U_3`}</M> contain that element
          (the <M>{String.raw`U_i`}</M> must cover <M>{String.raw`X`}</M>, so no cell may be empty).
          The alternating sum is the Euler characteristic of the Čech complex of the constant sheaf{' '}
          <M>{String.raw`\underline{\Q}`}</M>. The sheaf is flasque, so that complex has no higher
          cohomology and its Euler characteristic is just{' '}
          <M>{String.raw`\dim \check{H}^0 = |X|`}</M> — which is Exercise 1.6.B applied to a very
          concrete complex.
        </>
      }
    >
      <div className="mx-auto grid max-w-[320px] grid-cols-4 gap-1">
        {cells.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCells((cs) => {
              const next = [...cs]
              const k = PATTERNS.indexOf(c)
              next[i] = PATTERNS[(k + 1) % PATTERNS.length]
              return next
            })}
            className="flex h-11 items-center justify-center gap-0.5 rounded bg-white text-[11px] ring-1 ring-stone-300 hover:bg-stone-100"
          >
            {[0, 1, 2].map((b) => (
              <span
                key={b}
                className={`inline-flex h-5 w-5 items-center justify-center rounded-sm ${
                  has(c, b) ? 'bg-violet-500 text-white' : 'bg-stone-100 text-stone-300'
                }`}
              >
                {NAMES[b]}
              </span>
            ))}
          </button>
        ))}
      </div>
      <Row>
        <Readout label={<M>{String.raw`|X|`}</M>} value={cells.length} />
        <Readout label={<M>{String.raw`\sum |U_i|`}</M>} value={s1} />
        <Readout label={<M>{String.raw`\sum_{|I|=2}`}</M>} value={s2} />
        <Readout label={<M>{String.raw`\sum_{|I|=3}`}</M>} value={size3} />
        <Readout label="alternating sum" value={alt} />
        <Readout label="equal?" value={alt === cells.length ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}
