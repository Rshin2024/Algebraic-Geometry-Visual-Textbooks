/**
 * Interactive machinery for Chapter 20 (a glimpse of intersection theory).
 *
 * Every widget is self-contained, deterministic, and built only from the shared
 * widget kit plus plain SVG.  They all live behind collapsed <Expand> panels, so
 * a reader going straight down the page sees exactly the book.
 */
import { useState } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, Curve, Dot, Seg, Note, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

const fact = (n: number) => {
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

/* ============================================================ §20.1.1 ===== */

/**
 * The signed sum (20.1.1.1) over the 2^n subsets of {1,...,n}, and the pairwise
 * cancellation that proves Exercise 20.1.A.
 */
export function IntersectionSumWidget() {
  const [n, setN] = useState(3)
  const [trivial, setTrivial] = useState(false)

  const subsets: number[][] = []
  for (let mask = 0; mask < 1 << n; mask++) {
    const s: number[] = []
    for (let i = 0; i < n; i++) if (mask & (1 << i)) s.push(i + 1)
    subsets.push(s)
  }
  subsets.sort((a, b) => a.length - b.length || a.join().localeCompare(b.join()))

  const term = (s: number[]) =>
    s.length === 0
      ? String.raw`\chi(X, \mathscr{F})`
      : String.raw`\chi(X, ` +
        s.map((i) => String.raw`\mathscr{L}_{${i}}^\vee \otimes `).join('') +
        String.raw`\mathscr{F})`

  const pairKey = (s: number[]) => s.filter((i) => i !== 1).join(',')
  const palette = ['#ede9fe', '#dcfce7', '#fef3c7', '#e0f2fe', '#fae8ff', '#fee2e2', '#e7e5e4', '#ccfbf1']
  const keys = [...new Set(subsets.map(pairKey))]

  return (
    <WidgetFrame
      title="The 2ⁿ terms of the intersection product"
      onReset={() => { setN(3); setTrivial(false) }}
      caption={
        <>
          Each subset <M>{String.raw`\{i_1,\dots,i_m\} \subset \{1,\dots,n\}`}</M> contributes one
          Euler characteristic, with sign <M>{String.raw`(-1)^m`}</M>. Turning on{' '}
          <M>{String.raw`\mathscr{L}_1 \iso \sO_X`}</M> makes{' '}
          <M>{String.raw`\mathscr{L}_1^\vee \otimes -`}</M> do nothing, so the terms fall into
          matching pairs (shaded alike) whose signs are opposite: the whole sum is{' '}
          <M>{String.raw`0`}</M>. That is Exercise 20.1.A.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
        <Toggle label={<span>assume <M>{String.raw`\mathscr{L}_1 \iso \sO_X`}</M></span>} value={trivial} onChange={setTrivial} />
        <Readout label="terms" value={1 << n} />
        <Readout label="sum" value={trivial ? '0' : '(ℒ₁⋯ℒₙ·ℱ)'} />
      </Row>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {subsets.map((s, i) => (
          <span
            key={i}
            className="inline-flex items-baseline gap-1 rounded border border-stone-200 px-1.5 py-1 text-[12px]"
            style={{ background: trivial ? palette[keys.indexOf(pairKey(s)) % palette.length] : '#fff' }}
          >
            <span className={s.length % 2 ? 'font-mono text-rose-700' : 'font-mono text-emerald-700'}>
              {s.length % 2 ? '−' : '+'}
            </span>
            <M>{term(s)}</M>
          </span>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* ============================================================ §20.1.B ===== */

/** Bézout: d₁ lines meet d₂ lines in d₁d₂ points. */
export function BezoutWidget() {
  const [d1, setD1] = useState(2)
  const [d2, setD2] = useState(3)

  const A = Array.from({ length: d1 }, (_, i) => ({ m: 0.55 + 0.28 * i, c: -1.4 + 1.1 * i }))
  const B = Array.from({ length: d2 }, (_, j) => ({ m: -0.5 - 0.33 * j, c: 1.2 - 0.9 * j }))

  const pts: { x: number; y: number; inside: boolean }[] = []
  for (const a of A) for (const b of B) {
    const x = (b.c - a.c) / (a.m - b.m)
    const y = a.m * x + a.c
    pts.push({ x, y, inside: Math.abs(x) <= 3.4 && Math.abs(y) <= 3.4 })
  }
  const visible = pts.filter((p) => p.inside).length

  return (
    <WidgetFrame
      title="Bézout by hand: a curve of degree d₁ meets one of degree d₂"
      onReset={() => { setD1(2); setD2(3) }}
      caption={
        <>
          Take <M>{String.raw`C`}</M> to be a union of <M>{String.raw`d_1`}</M> lines and{' '}
          <M>{String.raw`D`}</M> a union of <M>{String.raw`d_2`}</M> lines — honest plane curves of
          degrees <M>{String.raw`d_1`}</M> and <M>{String.raw`d_2`}</M>. Every line of the first
          family meets every line of the second exactly once, so there are{' '}
          <M>{String.raw`d_1 d_2`}</M> intersection points. Exercise 20.1.B(b) says the intersection
          product <M>{String.raw`(\sO(H_1) \cdots \sO(H_n) \cdot Y)`}</M> reproduces exactly this
          count. Some of the points may wander outside the visible window; Bézout counts them all
          (and, over <M>{String.raw`\C`}</M>, the ones at infinity and the complex ones too).
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`d_1`}</M>} value={d1} onChange={setD1} min={1} max={5} />
        <Stepper label={<M>{String.raw`d_2`}</M>} value={d2} onChange={setD2} min={1} max={5} />
        <Readout label="d₁·d₂" value={d1 * d2} />
        <Readout label="visible" value={visible} />
      </Row>
      <Plot xDomain={[-3.4, 3.4]} yDomain={[-3.4, 3.4]} height={280}>
        <Axes grid />
        {A.map((a, i) => (
          <Curve key={`a${i}`} f={(x) => a.m * x + a.c} stroke="#7c3aed" width={1.6} />
        ))}
        {B.map((b, j) => (
          <Curve key={`b${j}`} f={(x) => b.m * x + b.c} stroke="#0d9488" width={1.6} />
        ))}
        {pts.filter((p) => p.inside).map((p, i) => (
          <Dot key={`p${i}`} x={p.x} y={p.y} r={3.6} fill="#be123c" />
        ))}
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.1.I ===== */

/**
 * Asymptotic Riemann-Roch: χ(X, L^{⊗m} ⊗ F) is a polynomial in m of degree ≤ n
 * whose leading coefficient is (L^n · F)/n!.
 */
export function AsymptoticRRWidget() {
  const [n, setN] = useState(2)
  const [top, setTop] = useState(3)
  const [lower, setLower] = useState(-4)
  const [m, setM] = useState(6)

  const chi = (x: number) => (top / fact(n)) * Math.pow(x, n) + lower * Math.pow(x, Math.max(0, n - 1)) + 1
  const ratio = (x: number) => (x <= 0 ? NaN : chi(x) / (Math.pow(x, n) / fact(n)))

  return (
    <WidgetFrame
      title="Watch the leading term emerge"
      onReset={() => { setN(2); setTop(3); setLower(-4); setM(6) }}
      caption={
        <>
          The purple curve is <M>{String.raw`\chi(X, \sL^{\otimes m} \otimes \sF)`}</M> divided by{' '}
          <M>{String.raw`m^n/n!`}</M>. Exercise 20.1.I says the numerator is a polynomial of degree
          at most <M>{String.raw`n`}</M> with leading coefficient{' '}
          <M>{String.raw`(\sL^n \cdot \sF)/n!`}</M>, so this ratio must converge to the intersection
          number <M>{String.raw`(\sL^n \cdot \sF)`}</M> — the dashed line. Push{' '}
          <M>{String.raw`m`}</M> out and the lower-order coefficients stop mattering. For{' '}
          <M>{String.raw`n = 1`}</M> this is just <M>{String.raw`\chi(Y,\sL^{\otimes m}) = m \deg_Y \sL + \chi(Y,\sO_Y)`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={3} />
        <Slider label={<M>{String.raw`(\sL^n \cdot \sF)`}</M>} value={top} onChange={setTop} min={1} max={8} />
        <Slider label="next coefficient" value={lower} onChange={setLower} min={-8} max={8} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={40} />
        <Readout label="χ(m)" value={chi(m).toFixed(1)} />
        <Readout label="χ(m)/(mⁿ/n!)" value={ratio(m).toFixed(3)} />
      </Row>
      <Plot xDomain={[0.5, 40]} yDomain={[0, Math.max(2, 2 * top)]} height={220}>
        <Axes ticks={false} xLabel="m" />
        <Curve f={(x) => ratio(x)} stroke="#7c3aed" width={2} />
        <Seg from={[0.5, top]} to={[40, top]} stroke="#0d9488" dash="5 4" />
        <Dot x={m} y={Math.min(Math.max(ratio(m), 0), 2 * top)} r={4} fill="#be123c" />
        <Note x={2} y={top * 1.12}>{`(ℒⁿ·ℱ) = ${top}`}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.1.J ===== */

/** The projection formula: pulling back along a degree-d map multiplies by d. */
export function ProjectionFormulaWidget() {
  const [d, setD] = useState(3)
  const [base, setBase] = useState(4)

  const basePts = Array.from({ length: base }, (_, i) => -2.4 + (4.8 * i) / Math.max(1, base - 1))

  return (
    <WidgetFrame
      title="A degree-d cover multiplies intersection numbers by d"
      onReset={() => { setD(3); setBase(4) }}
      caption={
        <>
          Below: <M>{String.raw`X_2`}</M> with <M>{String.raw`(\sL_1 \cdots \sL_n)`}</M> realised as
          a finite set of points. Above: <M>{String.raw`X_1`}</M>, a degree-<M>{String.raw`d`}</M>
          {' '}cover, in which each of those points has <M>{String.raw`d`}</M> preimages. Exercise
          20.1.J is the statement that the count upstairs is{' '}
          <M>{String.raw`\deg(X_1/X_2)`}</M> times the count downstairs — provided you choose the
          sections so that everything happens over the dense open set where{' '}
          <M>{String.raw`\pi`}</M> is finite and flat, i.e. has &ldquo;genuine degree{' '}
          <M>{String.raw`d`}</M>&rdquo;.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`d = \deg \pi`}</M>} value={d} onChange={setD} min={1} max={5} />
        <Stepper label={<M>{String.raw`(\sL_1 \cdots \sL_n)`}</M>} value={base} onChange={setBase} min={1} max={6} />
        <Readout label="upstairs" value={d * base} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.6, 2.6]} height={230}>
        <Seg from={[-2.9, -1]} to={[2.9, -1]} stroke="#44403c" />
        <Seg from={[-2.9, 1.9]} to={[2.9, 1.9]} stroke="#44403c" />
        <Note x={-2.9} y={-1.5}>X₂</Note>
        <Note x={-2.9} y={2.2}>X₁</Note>
        <Seg from={[2.5, 1.6]} to={[2.5, -0.7]} stroke="#78716c" arrow />
        <Note x={2.6} y={0.4}>π</Note>
        {basePts.map((x, i) => (
          <Dot key={`b${i}`} x={x} y={-1} r={4} fill="#0d9488" />
        ))}
        {basePts.map((x, i) =>
          Array.from({ length: d }, (_, j) => (
            <Dot
              key={`u${i}-${j}`}
              x={x + (j - (d - 1) / 2) * 0.16}
              y={1.9}
              r={3.2}
              fill="#7c3aed"
            />
          )),
        )}
        {basePts.map((x, i) => (
          <Seg key={`l${i}`} from={[x, 1.75]} to={[x, -0.85]} stroke="#d6d3d1" dash="3 3" width={1} />
        ))}
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.1.8 ===== */

/** Additive versus multiplicative notation for invertible sheaves. */
export function AdditiveNotationWidget() {
  const [additive, setAdditive] = useState(true)

  const rows: [string, string][] = [
    [String.raw`\sL \otimes \sL'`, String.raw`\sL + \sL'`],
    [String.raw`\sL^{\otimes m}`, String.raw`m\sL`],
    [String.raw`\sL^\vee`, String.raw`-\sL`],
    [String.raw`\sO_X`, String.raw`0`],
    [String.raw`\sA \otimes \sB^\vee`, String.raw`\sA - \sB`],
    [String.raw`\omega_X \otimes \sM^\vee`, String.raw`K_X - \sM`],
    [String.raw`((\sL \otimes \sL') \cdot \sL_2 \cdots \sL_n \cdot \sF)`,
      String.raw`((\sL + \sL') \cdot \sL_2 \cdots \sL_n \cdot \sF)`],
  ]

  return (
    <WidgetFrame
      title="The same statements, written both ways"
      onReset={() => setAdditive(true)}
      caption={
        <>
          Remark 20.1.8 is a notation switch, not a theorem: because the intersection product is
          multilinear, tensor product of invertible sheaves behaves like addition, and the book
          writes it that way from here on. The confusion it saves is real —{' '}
          <M>{String.raw`(\sL^n \cdot Y)`}</M> already does <em>not</em> mean{' '}
          <M>{String.raw`\sL^{\otimes n}`}</M>. The confusion it creates is also real: flip the
          switch a few times and check you can read both columns fluently.
        </>
      }
    >
      <Row>
        <Choice
          label="notation"
          value={additive ? 'add' : 'mult'}
          onChange={(v) => setAdditive(v === 'add')}
          options={[{ value: 'mult', label: 'multiplicative' }, { value: 'add', label: 'additive' }] as const}
        />
      </Row>
      <div className="mt-2 grid grid-cols-1 gap-1">
        {rows.map(([mult, add], i) => (
          <div key={i} className="rounded bg-white px-2 py-1 text-[13px] ring-1 ring-stone-200">
            <M>{additive ? add : mult}</M>
          </div>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.3 ===== */

/**
 * The local picture of an intersection number: y = x² meets y = c in a length-2
 * scheme, however the line moves.
 */
export function LocalMultiplicityWidget() {
  const [c, setC] = useState(0)

  const real = c > 1e-9 ? 2 : c < -1e-9 ? 0 : 1
  const roots = c > 0 ? [Math.sqrt(c), -Math.sqrt(c)] : c === 0 ? [0] : []

  return (
    <WidgetFrame
      title="h⁰(𝒪_{C∩D}) does not move"
      onReset={() => setC(0)}
      caption={
        <>
          <M>{String.raw`C: y - x^2 = 0`}</M> and <M>{String.raw`D: y - c = 0`}</M> inside{' '}
          <M>{String.raw`\A^2_k`}</M>. The scheme-theoretic intersection is{' '}
          <M>{String.raw`\Spec k[x,y]/(y-x^2, y-c) = \Spec k[x]/(x^2-c)`}</M>, a{' '}
          <M>{String.raw`k`}</M>-algebra of dimension <M>{String.raw`2`}</M> for every{' '}
          <M>{String.raw`c`}</M>. At <M>{String.raw`c = 0`}</M> the two points collide into one
          fat point — the book&rsquo;s example of the <M>{String.raw`x`}</M>-axis meeting{' '}
          <M>{String.raw`y = x^2`}</M> with multiplicity <M>{String.raw`2`}</M>. For{' '}
          <M>{String.raw`c < 0`}</M> nothing is visible over <M>{String.raw`\R`}</M>, and{' '}
          <M>{String.raw`h^0`}</M> still refuses to change.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-1.5} max={2.5} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="real points" value={real} />
        <Readout label="h⁰(𝒪_{C∩D})" value={2} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.8, 3.2]} height={250}>
        <Axes grid />
        <Curve f={(x) => x * x} stroke="#7c3aed" width={2} />
        <Seg from={[-2.1, c]} to={[2.1, c]} stroke="#0d9488" width={2} />
        {roots.map((r, i) => (
          <Dot key={i} x={r} y={c} r={c === 0 ? 7 : 4.4} fill={c === 0 ? '#be123c' : '#be123c'} />
        ))}
        {c === 0 && <Note x={0.18} y={0.35}>length 2</Note>}
        <Note x={-2.05} y={2.9}>C : y = x²</Note>
        <Note x={1.15} y={c + 0.18}>D : y = c</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.C-D === */

/** The intersection form on Pic of P¹×P¹ and of Bl_p P². */
export function IntersectionFormWidget() {
  const [surface, setSurface] = useState<'quadric' | 'blowup'>('quadric')
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  const [c, setC] = useState(1)
  const [d, setD] = useState(0)

  const quadric = surface === 'quadric'
  // basis (ℓ, m) with ℓ²=m²=0, ℓ·m=1   /   basis (ℓ, e) with ℓ²=1, e²=-1, ℓ·e=0
  const pair = (x1: number, y1: number, x2: number, y2: number) =>
    quadric ? x1 * y2 + y1 * x2 : x1 * x2 - y1 * y2

  const g2 = quadric ? 'm' : 'e'

  return (
    <WidgetFrame
      title="Two surfaces, two intersection matrices"
      onReset={() => { setSurface('quadric'); setA(1); setB(1); setC(1); setD(0) }}
      caption={
        <>
          On <M>{String.raw`\P^1 \times \P^1`}</M> the matrix is{' '}
          <M>{String.raw`\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}`}</M> (Exercise 20.2.C); the
          diagonal is <M>{String.raw`\ell + m`}</M>, with self-intersection{' '}
          <M>{String.raw`2`}</M>. On <M>{String.raw`\mathrm{Bl}_p \P^2`}</M> it is{' '}
          <M>{String.raw`\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}`}</M> (Exercise 20.2.D); the
          proper transform of a line through <M>{String.raw`p`}</M> is{' '}
          <M>{String.raw`m = \ell - e`}</M>, and the widget will confirm Hint 20.2.6:{' '}
          <M>{String.raw`\ell \cdot m = e \cdot m = 1`}</M> and <M>{String.raw`m \cdot m = 0`}</M>.
          The two lattices are abstractly different: only one of them represents{' '}
          <M>{String.raw`-1`}</M>, which is Exercise 20.2.E.
        </>
      }
    >
      <Row>
        <Choice
          label="surface"
          value={surface}
          onChange={setSurface}
          options={[
            { value: 'quadric', label: 'P¹×P¹' },
            { value: 'blowup', label: 'Bl_p P²' },
          ] as const}
        />
      </Row>
      <Row>
        <Stepper label={<span>D = a·ℓ + b·{g2}, a</span>} value={a} onChange={setA} min={-4} max={4} />
        <Stepper label="b" value={b} onChange={setB} min={-4} max={4} />
        <Stepper label={<span>D′ = c·ℓ + d·{g2}, c</span>} value={c} onChange={setC} min={-4} max={4} />
        <Stepper label="d" value={d} onChange={setD} min={-4} max={4} />
      </Row>
      <Row>
        <Readout label="D · D′" value={pair(a, b, c, d)} />
        <Readout label="D · D" value={pair(a, b, a, b)} />
        <Readout label="D′ · D′" value={pair(c, d, c, d)} />
        <Readout label={`ℓ · ℓ`} value={pair(1, 0, 1, 0)} />
        <Readout label={`${g2} · ${g2}`} value={pair(0, 1, 0, 1)} />
        <Readout label={`ℓ · ${g2}`} value={pair(1, 0, 0, 1)} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">
        {quadric
          ? 'Diagonal Δ = ℓ + m: Δ·Δ = 2, Δ·ℓ = Δ·m = 1.'
          : 'Proper transform m = ℓ − e: m·m = 0, ℓ·m = 1, e·m = 1 — exactly Hint 20.2.6.'}
      </p>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.6 ===== */

/** The blow-up separates the pencil of lines through p; e·e = −1. */
export function BlowUpPencilWidget() {
  const [theta, setTheta] = useState(0.6)
  const [showAll, setShowAll] = useState(true)

  const angles = Array.from({ length: 9 }, (_, i) => (Math.PI * i) / 9)
  const t = Math.max(0, Math.min(Math.PI - 1e-3, theta))
  const param = t / Math.PI // where the proper transform meets e

  return (
    <WidgetFrame
      title="Blowing up: the pencil through p comes apart"
      onReset={() => { setTheta(0.6); setShowAll(true) }}
      caption={
        <>
          Left: lines through the origin <M>{String.raw`p \in \P^2`}</M>; they all meet each other
          at <M>{String.raw`p`}</M>. Right: the exceptional divisor{' '}
          <M>{String.raw`e`}</M> of <M>{String.raw`\mathrm{Bl}_p \P^2`}</M>, one point for each
          direction, so the proper transforms <M>{String.raw`m`}</M> now meet{' '}
          <M>{String.raw`e`}</M> at <em>different</em> points and no longer meet each other.
          Numerically, <M>{String.raw`\ell = e + m`}</M>, so{' '}
          <M>{String.raw`m \cdot m = (\ell - e)^2 = 1 - 1 = 0`}</M>: the proper transforms of a
          pencil of lines are disjoint. The price is{' '}
          <M>{String.raw`e \cdot e = -1`}</M> — and by Remark 20.2.1 a curve of negative
          self-intersection can never be moved off itself.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\theta`}</M>} value={theta} onChange={setTheta} min={0} max={3.1} step={0.02} format={(v) => v.toFixed(2)} />
        <Toggle label="show the whole pencil" value={showAll} onChange={setShowAll} />
      </Row>
      <Plot xDomain={[-3.6, 3.6]} yDomain={[-2.2, 2.2]} height={230}>
        <Seg from={[0.15, -2.1]} to={[0.15, 2.1]} stroke="#d6d3d1" dash="4 4" width={1} />
        {showAll && angles.map((ang, i) => (
          <Seg
            key={`p${i}`}
            from={[-1.8 - 1.6 * Math.cos(ang), -1.6 * Math.sin(ang)]}
            to={[-1.8 + 1.6 * Math.cos(ang), 1.6 * Math.sin(ang)]}
            stroke="#d8b4fe"
            width={1.2}
          />
        ))}
        <Seg
          from={[-1.8 - 1.6 * Math.cos(t), -1.6 * Math.sin(t)]}
          to={[-1.8 + 1.6 * Math.cos(t), 1.6 * Math.sin(t)]}
          stroke="#7c3aed"
          width={2.2}
        />
        <Dot x={-1.8} y={0} r={4.5} fill="#be123c" label="p" />
        <Note x={-3.4} y={1.85}>P²</Note>

        <Seg from={[1.2, -1.6]} to={[1.2, 1.6]} stroke="#0d9488" width={2.4} />
        <Note x={1.3} y={1.7}>e</Note>
        {showAll && angles.map((ang, i) => {
          const y = -1.5 + 3 * (ang / Math.PI)
          return <Seg key={`q${i}`} from={[1.2, y]} to={[3.3, y]} stroke="#d8b4fe" width={1.2} />
        })}
        <Seg from={[1.2, -1.5 + 3 * param]} to={[3.3, -1.5 + 3 * param]} stroke="#7c3aed" width={2.2} />
        <Dot x={1.2} y={-1.5 + 3 * param} r={4} fill="#be123c" />
        <Note x={2.9} y={-1.5 + 3 * param + 0.16}>m</Note>
        <Note x={3.4} y={1.85}>Bl_p P²</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.8 ===== */

/** Fibres of π: X → B move, and distinct fibres are disjoint, so F·F = 0. */
export function FibreSelfIntersectionWidget() {
  const [b1, setB1] = useState(-1.2)
  const [b2, setB2] = useState(1.1)
  const [second, setSecond] = useState(true)

  const meet = Math.abs(b1 - b2) < 0.05

  return (
    <WidgetFrame
      title="The self-intersection of a fibre is 0"
      onReset={() => { setB1(-1.2); setB2(1.1); setSecond(true) }}
      caption={
        <>
          <M>{String.raw`\pi: X \to B`}</M> from a regular projective surface to a regular curve.
          Two fibres over different closed points are disjoint, so their intersection number is{' '}
          <M>{String.raw`0`}</M>; and <M>{String.raw`\sO_X(F) = \pi^* \sO_B(b)`}</M> depends only on
          <M>{String.raw`\ \sO_B(b)`}</M>, whose class does not depend on{' '}
          <M>{String.raw`b`}</M>. So <M>{String.raw`F \cdot F = F \cdot F' = 0`}</M>. Slide the two
          fibres together: even when they coincide the number stays{' '}
          <M>{String.raw`0`}</M>, because <M>{String.raw`\sO_X(F)|_F \iso \sO_F`}</M> has degree{' '}
          <M>{String.raw`0`}</M>. This is the one situation in which the &ldquo;moving lemma&rdquo;
          intuition of topology really is available.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`b`}</M>} value={b1} onChange={setB1} min={-2.4} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="second fibre" value={second} onChange={setSecond} />
        {second && (
          <Slider label={<M>{String.raw`b'`}</M>} value={b2} onChange={setB2} min={-2.4} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
        )}
        <Readout label="F · F′" value={0} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2.2, 2.6]} height={240}>
        <Seg from={[-2.8, -1.7]} to={[2.8, -1.7]} stroke="#44403c" />
        <Note x={-2.9} y={-2.1}>B</Note>
        <Note x={-2.9} y={2.2}>X</Note>
        <Seg from={[-2.6, 2.0]} to={[2.6, 2.0]} stroke="#e7e5e4" />
        <Seg from={[-2.6, -0.6]} to={[2.6, -0.6]} stroke="#e7e5e4" />
        <Curve f={(x) => 0.7 + 0.35 * Math.sin(1.4 * x)} stroke="#e7e5e4" width={1} />
        <Seg from={[b1, -0.7]} to={[b1, 2.05]} stroke="#7c3aed" width={2.4} />
        <Dot x={b1} y={-1.7} r={4} fill="#7c3aed" label="b" />
        {second && <Seg from={[b2, -0.7]} to={[b2, 2.05]} stroke="#0d9488" width={2.4} />}
        {second && <Dot x={b2} y={-1.7} r={4} fill="#0d9488" label="b′" />}
        {second && meet && <Note x={-2.6} y={2.35}>the fibres coincide — and F·F is still 0</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.9 ===== */

/**
 * The Hirzebruch surface F_n: Pic = ZE ⊕ ZF with E² = −n, E·F = 1, F² = 0,
 * together with its effective and nef cones.
 */
export function HirzebruchConeWidget() {
  const [n, setN] = useState(2)
  const [a, setA] = useState(1)
  const [b, setB] = useState(3)

  // D = aE + bF.  E·E = −n, E·F = 1, F·F = 0.
  const dot = (a1: number, b1: number, a2: number, b2: number) => -n * a1 * a2 + a1 * b2 + b1 * a2
  const self = dot(a, b, a, b)
  const dE = dot(a, b, 1, 0)
  const dF = dot(a, b, 0, 1)
  const effective = a >= 0 && b >= 0
  const nef = dF >= 0 && dE >= 0
  const ample = dF > 0 && dE > 0

  const S = 5.2 // half-width of the (a,b) window
  const cLine = (x: number) => n * x // b = na, the ray through C = E + nF

  return (
    <WidgetFrame
      title="Effective and nef cones of the Hirzebruch surface Fₙ"
      onReset={() => { setN(2); setA(1); setB(3) }}
      caption={
        <>
          Coordinates are <M>{String.raw`(a,b)`}</M> for the class{' '}
          <M>{String.raw`D = aE + bF`}</M>. The intersection form is{' '}
          <M>{String.raw`E \cdot E = -n`}</M>, <M>{String.raw`E \cdot F = 1`}</M>,{' '}
          <M>{String.raw`F \cdot F = 0`}</M> (Exercise 20.2.M), so{' '}
          <M>{String.raw`D^2 = -na^2 + 2ab`}</M>. Green is the effective cone{' '}
          <M>{String.raw`\langle E, F\rangle`}</M> (Exercise 20.2.P); blue is the nef cone{' '}
          <M>{String.raw`\langle C, F\rangle`}</M> with <M>{String.raw`C = E + nF`}</M> (Exercise
          20.2.S); the ample cone is the interior of the blue one. Set{' '}
          <M>{String.raw`n = 0`}</M> and the two cones agree, which is{' '}
          <M>{String.raw`\P^1 \times \P^1`}</M>. Crank <M>{String.raw`n`}</M> up and the blue cone
          tips over: the cones see <M>{String.raw`n`}</M>, which is how Exercise 20.2.Q
          distinguishes the <M>{String.raw`\mathbb{F}_n`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={4} />
        <Stepper label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-4} max={4} />
        <Stepper label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-4} max={8} />
      </Row>
      <Row>
        <Readout label="D²" value={self} />
        <Readout label="D·E" value={dE} />
        <Readout label="D·F" value={dF} />
        <Readout label="effective" value={effective ? 'yes' : 'no'} />
        <Readout label="nef" value={nef ? 'yes' : 'no'} />
        <Readout label="ample" value={ample ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-S, S]} yDomain={[-S, S + 1]} height={280}>
        {/* effective cone: a ≥ 0, b ≥ 0 */}
        <Seg from={[0, 0]} to={[S, 0]} stroke="#16a34a" width={2.6} />
        <Seg from={[0, 0]} to={[0, S]} stroke="#16a34a" width={2.6} />
        {/* nef cone: a ≥ 0, b ≥ na */}
        <Seg from={[0, 0]} to={[S, cLine(S)]} stroke="#2563eb" width={2.2} dash="6 4" />
        <Axes grid />
        <Dot x={1} y={0} r={4} fill="#16a34a" label="E" />
        <Dot x={0} y={1} r={4} fill="#16a34a" label="F" />
        <Dot x={1} y={n} r={4} fill="#2563eb" label="C" />
        <Dot x={a} y={b} r={5.4} fill="#be123c" label="D" />
        <Note x={-S + 0.2} y={S + 0.4}>green: effective ⟨E,F⟩ · blue dashed: nef ⟨C,F⟩</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.11 ==== */

/** Hodge Index: on H^⊥ the intersection form is negative. */
export function HodgeIndexWidget() {
  const [s, setS] = useState(0.35)
  const [t, setT] = useState(1.2)

  // Work in an orthogonal basis where the form is q((x,y)) = x² − y², i.e.
  // signature (1, 1).  H = (1, s) has H·H = 1 − s² > 0 for |s| < 1.
  const pair = (x1: number, y1: number, x2: number, y2: number) => x1 * x2 - y1 * y2
  const H: [number, number] = [1, s]
  const L: [number, number] = [s * t, t]
  const HH = pair(H[0], H[1], H[0], H[1])
  const LH = pair(L[0], L[1], H[0], H[1])
  const LL = pair(L[0], L[1], L[0], L[1])

  return (
    <WidgetFrame
      title="Everything orthogonal to an ample class is negative"
      onReset={() => { setS(0.35); setT(1.2) }}
      caption={
        <>
          A model of <M>{String.raw`N^1_{\R}(X)`}</M> with{' '}
          <M>{String.raw`\rho(X) = 2`}</M>: the form is{' '}
          <M>{String.raw`(x,y)\cdot(x',y') = xx' - yy'`}</M>, of index{' '}
          <M>{String.raw`(1,1)`}</M> as Exercise 20.2.U predicts. The grey lines{' '}
          <M>{String.raw`y = \pm x`}</M> are the null cone. Any{' '}
          <M>{String.raw`\sH`}</M> with <M>{String.raw`\sH \cdot \sH > 0`}</M> lies inside it, and
          then the whole orthogonal line <M>{String.raw`\sH^{\perp}`}</M> lies outside — so every{' '}
          <M>{String.raw`\sL`}</M> on it has <M>{String.raw`\sL \cdot \sL \le 0`}</M>, with equality
          only at the origin. That is the Hodge Index Theorem 20.2.11 in miniature. Slide{' '}
          <M>{String.raw`s \to \pm 1`}</M> and watch <M>{String.raw`\sH`}</M> degenerate onto the
          cone, where the theorem&rsquo;s hypothesis fails.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`\sH = (1,s)`}</M></span>} value={s} onChange={setS} min={-0.95} max={0.95} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<span><M>{String.raw`\sL`}</M> along <M>{String.raw`\sH^{\perp}`}</M></span>} value={t} onChange={setT} min={-2.4} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="ℋ·ℋ" value={HH.toFixed(3)} />
        <Readout label="ℒ·ℋ" value={LH.toFixed(3)} />
        <Readout label="ℒ·ℒ" value={LL.toFixed(3)} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2.4, 2.4]} height={250}>
        <Axes grid />
        <Curve f={(x) => x} stroke="#a8a29e" dash="5 4" width={1.4} />
        <Curve f={(x) => -x} stroke="#a8a29e" dash="5 4" width={1.4} />
        <Seg from={[-3 * s, -3]} to={[3 * s, 3]} stroke="#0d9488" width={1.2} dash="3 3" />
        <Seg from={[0, 0]} to={[H[0], H[1]]} stroke="#7c3aed" width={2.4} arrow />
        <Seg from={[0, 0]} to={[L[0], L[1]]} stroke="#be123c" width={2.4} arrow />
        <Dot x={H[0]} y={H[1]} r={3.4} fill="#7c3aed" label="ℋ" />
        <Dot x={L[0]} y={L[1]} r={3.4} fill="#be123c" label="ℒ" />
        <Note x={2.0} y={2.1}>q &gt; 0</Note>
        <Note x={-0.15} y={2.1}>q &lt; 0</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.3 ======= */

/** The dimension filtration on K(X), and c₁(ℒ)∩ as a downward shift. */
export function KFiltrationWidget() {
  const [dim, setDim] = useState(3)
  const [applied, setApplied] = useState(0)

  const level = Math.max(-1, dim - applied)
  const rows = Array.from({ length: dim + 1 }, (_, i) => dim - i)

  return (
    <WidgetFrame
      title="c₁(ℒ)∩ walks down the filtration"
      onReset={() => { setDim(3); setApplied(0) }}
      caption={
        <>
          <M>{String.raw`K(X)`}</M> is filtered by dimension of support,{' '}
          <M>{String.raw`K(X)_{\le 0} \subset K(X)_{\le 1} \subset \cdots`}</M>, and Exercise 20.3.A
          says <M>{String.raw`\sL \cdot [\sF] = [\sF] - [\sL^\vee \otimes \sF]`}</M> pushes you down
          one step. Apply it <M>{String.raw`n`}</M> times to a class supported in dimension{' '}
          <M>{String.raw`n`}</M> and you land in <M>{String.raw`K(X)_{\le 0}`}</M>, where{' '}
          <M>{String.raw`\chi`}</M> is the only invariant left — and its value is the intersection
          number <M>{String.raw`(\sL_1 \cdots \sL_n \cdot \sF)`}</M>. Apply it once more and you
          fall out of the filtration altogether: that is Exercise 20.1.H.
        </>
      }
    >
      <Row>
        <Stepper label={<span><M>{String.raw`\dim \Supp \sF`}</M></span>} value={dim} onChange={setDim} min={0} max={4} />
        <Stepper label="apply c₁(ℒ)∩" value={applied} onChange={setApplied} min={0} max={dim + 1} />
        <Readout label="lands in" value={level >= 0 ? `K(X)≤${level}` : '0'} />
      </Row>
      <div className="mt-2 space-y-1">
        {rows.map((d) => (
          <div
            key={d}
            className={`flex items-center gap-2 rounded px-2 py-1 text-[12.5px] ring-1 ${
              d === level ? 'bg-violet-100 ring-violet-400' : 'bg-white ring-stone-200'
            }`}
            style={{ marginLeft: (dim - d) * 14 }}
          >
            <span className="font-mono">K(X)≤{d}</span>
            <span className="text-stone-500">
              A′<sub>{d}</sub>(X) = K(X)<sub>≤{d}</sub>/K(X)<sub>≤{d - 1}</sub>
            </span>
            {d === level && <span className="ml-auto text-violet-800">← [ℱ] is here</span>}
          </div>
        ))}
        <div
          className={`flex items-center gap-2 rounded px-2 py-1 text-[12.5px] ring-1 ${
            level < 0 ? 'bg-rose-100 ring-rose-400' : 'bg-white ring-stone-200'
          }`}
          style={{ marginLeft: (dim + 1) * 14 }}
        >
          <span className="font-mono">0</span>
          <span className="text-stone-500">one step too far — the product vanishes</span>
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ============================================================ §20.4 ======= */

/** Ample cone open, nef cone closed, and the two ε-arguments of Exercise 20.4.B. */
export function AmpleNefConeWidget() {
  const [eps, setEps] = useState(0.4)
  const [where, setWhere] = useState<'boundary' | 'inside' | 'outside'>('boundary')

  // Nef cone: the closed cone spanned by u = (1,0) and v = (1,2).
  const H: [number, number] = [1.6, 1.4] // an ample class, strictly inside
  const base: Record<typeof where, [number, number]> =
    { boundary: [2, 0], inside: [2, 1.4], outside: [2, -0.8] }
  const L = base[where]
  const P: [number, number] = [L[0] + eps * H[0], L[1] + eps * H[1]]

  const inNef = (p: [number, number]) => p[1] >= -1e-9 && p[1] <= 2 * p[0] + 1e-9 && p[0] >= -1e-9
  const inAmple = (p: [number, number]) => p[1] > 1e-9 && p[1] < 2 * p[0] - 1e-9

  return (
    <WidgetFrame
      title="Ample is the interior, nef is the closure"
      onReset={() => { setEps(0.4); setWhere('boundary') }}
      caption={
        <>
          A cartoon of <M>{String.raw`N^1_{\Q}(X)`}</M>. The shaded wedge is the nef cone, closed
          (Exercise 18.4.W); its interior is the ample cone, open (Proposition 20.4.3). Exercise
          20.4.B(a) reads off the left edge of the picture: if{' '}
          <M>{String.raw`\sL + \epsilon\sH`}</M> is ample for all small{' '}
          <M>{String.raw`\epsilon > 0`}</M>, let <M>{String.raw`\epsilon \to 0`}</M> and{' '}
          <M>{String.raw`\sL`}</M> is nef. Exercise 20.4.B(b) reads off the right: nef plus a
          positive multiple of ample is ample. Together they are Kleiman&rsquo;s criterion,
          Theorem 20.4.7. Put <M>{String.raw`\sL`}</M> outside the cone and no amount of{' '}
          <M>{String.raw`\epsilon`}</M> is small enough to keep the argument honest.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`\sL`}</M>}
          value={where}
          onChange={setWhere}
          options={[
            { value: 'boundary', label: 'nef, not ample' },
            { value: 'inside', label: 'ample' },
            { value: 'outside', label: 'not nef' },
          ] as const}
        />
        <Slider label={<M>{String.raw`\epsilon`}</M>} value={eps} onChange={setEps} min={0} max={1.5} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="ℒ nef" value={inNef(L) ? 'yes' : 'no'} />
        <Readout label="ℒ ample" value={inAmple(L) ? 'yes' : 'no'} />
        <Readout label="ℒ+εℋ ample" value={inAmple(P) ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-1, 5]} yDomain={[-2, 6]} height={260}>
        <Seg from={[0, 0]} to={[5, 0]} stroke="#2563eb" width={2.4} />
        <Seg from={[0, 0]} to={[3, 6]} stroke="#2563eb" width={2.4} />
        {Array.from({ length: 11 }, (_, i) => {
          const f = i / 10
          return <Seg key={i} from={[0, 0]} to={[5 - 2 * f, 10 * f * (1 - 0.5 * f)]} stroke="#bfdbfe" width={1} />
        })}
        <Axes grid />
        <Seg from={[0, 0]} to={[H[0], H[1]]} stroke="#16a34a" width={2} arrow />
        <Dot x={H[0]} y={H[1]} r={3.6} fill="#16a34a" label="ℋ" />
        <Dot x={L[0]} y={L[1]} r={4.6} fill="#be123c" label="ℒ" />
        <Seg from={[L[0], L[1]]} to={[P[0], P[1]]} stroke="#7c3aed" width={2} arrow />
        <Dot x={P[0]} y={P[1]} r={4.2} fill="#7c3aed" label="ℒ+εℋ" />
        <Note x={3.6} y={4.4}>nef cone (closed)</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.4.6 ===== */

/**
 * The polynomial P(t) = ((L + tH)^n · X) at the heart of Kleiman's Theorem, and
 * the contradiction P(t₀) = Q(t₀) + R(t₀) > 0.
 */
export function KleimanPolynomialWidget() {
  const [n, setN] = useState(3)
  const [top, setTop] = useState(-2)
  const [mid, setMid] = useState(1)

  // a[k] = (L^k · H^{n−k} · X).  a[n] = (L^n · X) is the one we are assuming < 0;
  // Exercise 20.4.D makes a[k] ≥ 0 for k < n.
  const a = Array.from({ length: n + 1 }, (_, k) => (k === n ? top : k === 0 ? 3 : mid))
  const P = (t: number) => a.reduce((s, ak, k) => s + binom(n, n - k) * Math.pow(t, n - k) * ak, 0)
  const Q = (t: number) =>
    Array.from({ length: n }, (_, j) => binom(n - 1, j) * Math.pow(t, j) * a[n - j]).reduce((x, y) => x + y, 0)
  const R = (t: number) => P(t) - Q(t)

  // largest positive root of P, by bisection on a bracketing interval
  let t0 = NaN
  if (P(0) < 0) {
    let lo = 0
    let hi = 1
    while (P(hi) < 0 && hi < 1e4) { lo = hi; hi *= 2 }
    if (P(hi) >= 0) {
      for (let i = 0; i < 60; i++) {
        const mAt = (lo + hi) / 2
        if (P(mAt) < 0) lo = mAt
        else hi = mAt
      }
      t0 = (lo + hi) / 2
    }
  }

  const span = Number.isFinite(t0) ? Math.max(1.5, t0 * 1.8) : 4
  const yMax = Math.min(400, Math.max(4, Math.abs(P(span)) * 0.5))

  return (
    <WidgetFrame
      title="Where Kleiman's proof breaks the assumption"
      onReset={() => { setN(3); setTop(-2); setMid(1) }}
      caption={
        <>
          <M>{String.raw`P(t) = ((\sL + t\sH)^n \cdot X)`}</M>, expanded by multilinearity into{' '}
          <M>{String.raw`\sum_k \binom{n}{k}(\sL^{n-k} \cdot \sH^k \cdot X)\,t^k`}</M>. Exercise
          20.4.D makes every coefficient except the constant one non-negative, so once you
          <em> assume</em> <M>{String.raw`P(0) = (\sL^n \cdot X) < 0`}</M> there is exactly one
          positive root <M>{String.raw`t_0`}</M>. Split{' '}
          <M>{String.raw`P = Q + R`}</M> with{' '}
          <M>{String.raw`Q(t) = (\sL \cdot (\sL + t\sH)^{n-1} \cdot X)`}</M> and{' '}
          <M>{String.raw`R(t) = (t\sH \cdot (\sL + t\sH)^{n-1} \cdot X)`}</M>: Exercise 20.4.F gives{' '}
          <M>{String.raw`Q(t_0) \ge 0`}</M> and Exercise 20.4.G gives{' '}
          <M>{String.raw`R(t_0) > 0`}</M>, so <M>{String.raw`P(t_0) > 0`}</M>. But{' '}
          <M>{String.raw`t_0`}</M> is a root. Read the numbers at <M>{String.raw`t_0`}</M> below and
          the contradiction is right there.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={4} />
        <Slider label={<M>{String.raw`(\sL^n \cdot X)`}</M>} value={top} onChange={setTop} min={-8} max={-1} />
        <Slider label={<span>the mixed <M>{String.raw`(\sL^k \cdot \sH^{n-k} \cdot X)`}</M></span>} value={mid} onChange={setMid} min={0} max={5} />
      </Row>
      <Row>
        <Readout label="P(0)" value={P(0).toFixed(2)} />
        <Readout label="t₀" value={Number.isFinite(t0) ? t0.toFixed(3) : '—'} />
        <Readout label="Q(t₀)" value={Number.isFinite(t0) ? Q(t0).toFixed(2) : '—'} />
        <Readout label="R(t₀)" value={Number.isFinite(t0) ? R(t0).toFixed(2) : '—'} />
        <Readout label="P(t₀)" value={Number.isFinite(t0) ? P(t0).toFixed(2) : '—'} />
      </Row>
      <Plot xDomain={[0, span]} yDomain={[-yMax, yMax]} height={250}>
        <Axes ticks={false} xLabel="t" />
        <Curve f={P} stroke="#7c3aed" width={2.2} />
        <Curve f={Q} stroke="#0d9488" width={1.6} dash="5 4" />
        <Curve f={R} stroke="#d97706" width={1.6} dash="2 3" />
        {Number.isFinite(t0) && <Seg from={[t0, -yMax]} to={[t0, yMax]} stroke="#be123c" dash="4 4" width={1} />}
        {Number.isFinite(t0) && <Dot x={t0} y={0} r={4} fill="#be123c" label="t₀" />}
        <Note x={span * 0.04} y={yMax * 0.86}>P purple · Q teal · R amber</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================================================ §20.2.B ===== */

/**
 * Riemann-Roch for surfaces and the adjunction formula, on the book's two
 * worked examples.
 */
export function SurfaceRRWidget() {
  const [surface, setSurface] = useState<'quadric' | 'blowup'>('quadric')
  const [a, setA] = useState(2)
  const [b, setB] = useState(1)

  const quadric = surface === 'quadric'
  const pair = (x1: number, y1: number, x2: number, y2: number) =>
    quadric ? x1 * y2 + y1 * x2 : x1 * x2 - y1 * y2
  // K_X in the chosen basis: (-2,-2) on P¹×P¹, (-3, 1) on Bl_p P² (basis ℓ, e).
  const K: [number, number] = quadric ? [-2, -2] : [-3, 1]

  const D2 = pair(a, b, a, b)
  const DK = pair(a, b, K[0], K[1])
  const chi = (D2 - DK) / 2 + 1
  const pa = (D2 + DK) / 2 + 1
  const g2 = quadric ? 'm' : 'e'

  return (
    <WidgetFrame
      title="Riemann-Roch and adjunction, on two surfaces"
      onReset={() => { setSurface('quadric'); setA(2); setB(1) }}
      caption={
        <>
          Exercise 20.2.B(b) says{' '}
          <M>{String.raw`\chi(X, \sO_X(D)) = D \cdot (D - K_X)/2 + \chi(X, \sO_X)`}</M>, and both
          of these surfaces have <M>{String.raw`\chi(X, \sO_X) = 1`}</M>. Exercise 20.2.B(a) says{' '}
          <M>{String.raw`D \cdot (K_X + D) = 2p_a(D) - 2`}</M>, so the same two numbers{' '}
          <M>{String.raw`D^2`}</M> and <M>{String.raw`D \cdot K_X`}</M> also give the arithmetic
          genus. On <M>{String.raw`\P^1 \times \P^1`}</M>, with{' '}
          <M>{String.raw`K_X = -2\ell - 2m`}</M>, you should get{' '}
          <M>{String.raw`\chi = (a+1)(b+1)`}</M> and{' '}
          <M>{String.raw`p_a = (a-1)(b-1)`}</M>. On <M>{String.raw`\mathrm{Bl}_p \P^2`}</M>, with{' '}
          <M>{String.raw`K_X = -3\ell + e`}</M>, take <M>{String.raw`b = 0`}</M> and you recover the
          plane-curve formula <M>{String.raw`p_a = (a-1)(a-2)/2`}</M>. Every entry here is an
          intersection number and nothing else &mdash; that is the payoff of &sect;20.1.
        </>
      }
    >
      <Row>
        <Choice
          label="surface"
          value={surface}
          onChange={setSurface}
          options={[
            { value: 'quadric', label: 'P¹×P¹' },
            { value: 'blowup', label: 'Bl_p P²' },
          ] as const}
        />
        <Stepper label={<span>D = a·ℓ + b·{g2}, a</span>} value={a} onChange={setA} min={-4} max={6} />
        <Stepper label="b" value={b} onChange={setB} min={-4} max={6} />
      </Row>
      <Row>
        <Readout label="D²" value={D2} />
        <Readout label={`K_X`} value={quadric ? '−2ℓ−2m' : '−3ℓ+e'} />
        <Readout label="D·K" value={DK} />
        <Readout label="χ(𝒪(D))" value={chi} />
        <Readout label="p_a(D)" value={pa} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">
        χ = (D² − D·K)/2 + 1 &nbsp;·&nbsp; p<sub>a</sub> = (D² + D·K)/2 + 1
      </p>
    </WidgetFrame>
  )
}

/* ============================================================ §20.3.1 ===== */

/**
 * K(X) for X = P¹: every class is [𝒪] plus a multiple of a point class, forced
 * by the short exact sequences that define the group.
 */
export function GrothendieckP1Widget() {
  const [n, setN] = useState(2)

  const steps = Array.from({ length: Math.abs(n) }, (_, i) => (n > 0 ? i + 1 : -i))

  return (
    <WidgetFrame
      title="Building a class in K(P¹) out of exact sequences"
      onReset={() => setN(2)}
      caption={
        <>
          The only relations in <M>{String.raw`K(X)`}</M> are the ones forced by short exact
          sequences, so to compute in it you look for sequences. On{' '}
          <M>{String.raw`\P^1`}</M> the sequence{' '}
          <M>{String.raw`0 \to \sO(j-1) \to \sO(j) \to \sO_p \to 0`}</M> gives{' '}
          <M>{String.raw`[\sO(j)] = [\sO(j-1)] + [\sO_p]`}</M>, and stacking{' '}
          <M>{String.raw`n`}</M> of them gives{' '}
          <M>{String.raw`[\sO(n)] = [\sO] + n[\sO_p]`}</M>. The two invariants of §20.3.1 read this
          off at once: rank is <M>{String.raw`1`}</M> for every{' '}
          <M>{String.raw`n`}</M> (a point contributes <M>{String.raw`0`}</M>), while{' '}
          <M>{String.raw`\chi`}</M> climbs by <M>{String.raw`1`}</M> each step. Note also that{' '}
          <M>{String.raw`[\sO_p] \in K(X)_{\le 0}`}</M> and{' '}
          <M>{String.raw`[\sO(n)] \in K(X)_{\le 1}`}</M>: the filtration of §20.3.2 is visible in the
          two rows of readouts.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-4} max={5} />
        <Readout label="rank[𝒪(n)]" value={1} />
        <Readout label="χ(𝒪(n))" value={n + 1} />
        <Readout label="class" value={n === 0 ? '[𝒪]' : `[𝒪] ${n > 0 ? '+' : '−'} ${Math.abs(n)}[𝒪ₚ]`} />
      </Row>
      <div className="mt-2 space-y-1">
        {steps.length === 0 && (
          <div className="rounded bg-white px-2 py-1 text-[12.5px] ring-1 ring-stone-200">
            <M>{String.raw`[\sO(0)] = [\sO]`}</M> &mdash; nothing to do.
          </div>
        )}
        {steps.map((j) => (
          <div key={j} className="rounded bg-white px-2 py-1 text-[12.5px] ring-1 ring-stone-200">
            <M>{String.raw`0 \to \sO(${j - 1}) \to \sO(${j}) \to \sO_p \to 0`}</M>
            <span className="mx-2 text-stone-400">so</span>
            <M>{String.raw`[\sO(${j})] = [\sO(${j - 1})] + [\sO_p]`}</M>
          </div>
        ))}
      </div>
    </WidgetFrame>
  )
}
