/**
 * Interactive figures for Chapter 10 (separated and proper morphisms).
 *
 * Everything here is a plain, deterministic React component built out of the
 * shared widget kit; each one is meant to be *turned by hand* until the
 * statement it illustrates stops being a formula and starts being a picture.
 */
import { useState } from 'react'
import {
  M, WidgetFrame, Row, Slider, Toggle, Choice, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, NumberLine, useFrame,
} from '@/ui'

/* ---------------------------------------------------------------- helpers -- */

function Rect({
  x0, y0, x1, y1, fill = '#a78bfa22', stroke = '#7c3aed', width = 1.2, dash,
}: {
  x0: number; y0: number; x1: number; y1: number
  fill?: string; stroke?: string; width?: number; dash?: string
}) {
  const f = useFrame()
  const X = Math.min(f.sx(x0), f.sx(x1))
  const Y = Math.min(f.sy(y0), f.sy(y1))
  return (
    <rect
      x={X} y={Y}
      width={Math.abs(f.sx(x1) - f.sx(x0))}
      height={Math.abs(f.sy(y1) - f.sy(y0))}
      fill={fill} stroke={stroke} strokeWidth={width} strokeDasharray={dash}
    />
  )
}

const yes = <span className="text-emerald-700">yes</span>
const no = <span className="text-rose-700">no</span>

/* ------------------------------------------------ 10.1.3 / Figure 10.1 ----- */

export function DiagonalCoverWidget() {
  const [n, setN] = useState(3)
  const [ov, setOv] = useState(0.08)
  const [offDiag, setOffDiag] = useState(false)

  const ivs: [number, number][] = Array.from({ length: n }, (_, i) => [
    Math.max(0, i / n - ov),
    Math.min(1, (i + 1) / n + ov),
  ])

  const N = 90
  let hit = 0
  for (let a = 0; a < N; a++) {
    for (let b = 0; b < N; b++) {
      const x = (a + 0.5) / N
      const y = (b + 0.5) / N
      if (ivs.some(([p, q]) => x >= p && x <= q && y >= p && y <= q)) hit++
    }
  }
  const pct = Math.round((100 * hit) / (N * N))

  return (
    <WidgetFrame
      title="An open neighbourhood of the diagonal"
      onReset={() => { setN(3); setOv(0.08); setOffDiag(false) }}
      caption={
        <>
          The square is <M>{String.raw`X \times_Y X`}</M>; the line from corner to corner is the
          image of the diagonal. Each violet box is one <M>{String.raw`U_{ij} \times_{V_i} U_{ij}`}</M>.
          However many charts you use, the boxes always swallow the whole diagonal — but they never
          fill the square. That is exactly why the proof of Proposition 10.1.3 gives a{' '}
          <em>locally</em> closed embedding and no more.
        </>
      }
    >
      <Row>
        <Slider label={<>charts <M>{String.raw`U_{ij}`}</M></>} value={n} onChange={setN} min={1} max={7} />
        <Slider label="overlap" value={ov} onChange={setOv} min={0} max={0.2} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="show an off-diagonal block" value={offDiag} onChange={setOffDiag} />
        <Readout label="square covered" value={`${pct}%`} />
        <Readout label="diagonal covered" value="100%" />
      </Row>
      <Plot xDomain={[-0.08, 1.08]} yDomain={[-0.08, 1.08]} height={310} pad={18}>
        <Rect x0={0} y0={0} x1={1} y1={1} fill="#ffffff" stroke="#44403c" width={1.4} />
        {offDiag && n > 1 && (
          <Rect x0={ivs[0][0]} y0={ivs[n - 1][0]} x1={ivs[0][1]} y1={ivs[n - 1][1]} fill="#f59e0b22" stroke="#d97706" dash="4 3" />
        )}
        {ivs.map(([p, q], i) => (
          <Rect key={i} x0={p} y0={p} x1={q} y1={q} />
        ))}
        <Seg from={[0, 0]} to={[1, 1]} stroke="#1c1917" width={1.6} />
        <Note x={0.62} y={0.5}>Δ</Note>
        {offDiag && n > 1 && (
          <Note x={0.02} y={ivs[n - 1][1] + 0.03} size={10}>U₁ × Uₙ misses Δ</Note>
        )}
      </Plot>
    </WidgetFrame>
  )
}

/* -------------------------------------------------------- Exercise 10.1.A -- */

export function HausdorffDiagonalWidget() {
  const [x, setX] = useState(0.3)
  const [y, setY] = useState(0.72)
  const [r, setR] = useState(0.12)

  const meetsDiagonal = Math.abs(x - y) <= 2 * r
  const disjoint = Math.abs(x - y) > 2 * r

  return (
    <WidgetFrame
      title="Hausdorff = the diagonal is closed"
      onReset={() => { setX(0.3); setY(0.72); setR(0.12) }}
      caption={
        <>
          A box <M>{String.raw`U \times V`}</M> around <M>{String.raw`(x,y)`}</M> misses the
          diagonal exactly when <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> are disjoint. So
          “every point off the diagonal has a basic open neighbourhood missing the diagonal” and
          “every two distinct points have disjoint neighbourhoods” are the same sentence.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`x`}</M>} value={x} onChange={setX} min={0.05} max={0.95} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`y`}</M>} value={y} onChange={setY} min={0.05} max={0.95} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label="radius" value={r} onChange={setR} min={0.02} max={0.3} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="U ∩ V = ∅" value={disjoint ? yes : no} />
        <Readout label="box meets Δ" value={meetsDiagonal ? yes : no} />
      </Row>
      <Plot xDomain={[-0.1, 1.1]} yDomain={[-0.1, 1.1]} height={300} pad={18}>
        <Rect x0={0} y0={0} x1={1} y1={1} fill="#ffffff" stroke="#44403c" width={1.4} />
        <Rect
          x0={x - r} y0={y - r} x1={x + r} y1={y + r}
          fill={meetsDiagonal ? '#f43f5e22' : '#10b98122'}
          stroke={meetsDiagonal ? '#e11d48' : '#059669'}
        />
        <Seg from={[0, 0]} to={[1, 1]} stroke="#1c1917" width={1.6} />
        <Dot x={x} y={y} r={3.5} label="(x, y)" />
        <Seg from={[x - r, -0.05]} to={[x + r, -0.05]} stroke="#7c3aed" width={3} />
        <Seg from={[-0.05, y - r]} to={[-0.05, y + r]} stroke="#0ea5e9" width={3} />
        <Note x={x} y={-0.095} anchor="middle" size={10} fill="#7c3aed">U</Note>
        <Note x={-0.075} y={y} anchor="middle" size={10} fill="#0ea5e9">V</Note>
        <Note x={0.72} y={0.6}>Δ</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* -------------------------------------------------------- Exercise 10.1.D -- */

export function DoubledOriginDiagonalWidget() {
  const [t, setT] = useState(0.5)
  const e = 0.055

  const origins = [
    { x: -e, y: -e, label: '(0₁, 0₁)', on: true },
    { x: e, y: e, label: '(0₂, 0₂)', on: true },
    { x: -e, y: e, label: '(0₁, 0₂)', on: false },
    { x: e, y: -e, label: '(0₂, 0₁)', on: false },
  ]

  return (
    <WidgetFrame
      title="The diagonal of the line with doubled origin"
      onReset={() => setT(0.5)}
      caption={
        <>
          <M>{String.raw`X \times_k X`}</M> for the doubled line is a plane with <em>four</em>{' '}
          origins. Slide <M>{String.raw`t`}</M> to <M>{String.raw`0`}</M>: the point{' '}
          <M>{String.raw`(t,t)`}</M> of the diagonal has all four of them as limits, yet only the two
          filled ones lie on <M>{String.raw`\Delta`}</M>. So <M>{String.raw`\Delta`}</M> is not
          closed, and the doubled line is not separated.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="(t,t) ∈ Δ" value={t > 0 ? yes : <span className="text-amber-700">four choices</span>} />
        <Readout label="limits of Δ at 0" value="4" />
        <Readout label="in Δ" value="2" />
      </Row>
      <Plot xDomain={[-1.1, 1.1]} yDomain={[-1.1, 1.1]} height={300} pad={20}>
        <Axes grid />
        <Seg from={[-1, -1]} to={[-0.06, -0.06]} stroke="#1c1917" width={1.6} />
        <Seg from={[0.06, 0.06]} to={[1, 1]} stroke="#1c1917" width={1.6} />
        {origins.map((o, i) => (
          <Dot key={i} x={o.x} y={o.y} r={4.5} hollow={!o.on} fill={o.on ? '#1c1917' : '#e11d48'}
            label={o.label} labelDx={o.x > 0 ? 8 : -58} labelDy={o.y > 0 ? -8 : 14} />
        ))}
        {t > 0 && <Dot x={t} y={t} r={4} fill="#7c3aed" label="(t, t)" />}
        <Note x={-1.02} y={0.9} size={10}>X ×ₖ X</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------- Proposition 10.1.5, Proof 2 --- */

export function SegreVeroneseWidget() {
  const [n, setN] = useState(1)
  const [t, setT] = useState(1.2)

  const segre = n * n + 2 * n
  const ver = ((n + 2) * (n + 1)) / 2 - 1
  const f = (v: number) => (Math.abs(v) < 1e-9 ? '0' : v.toFixed(2))

  return (
    <WidgetFrame
      title="δ, then Segre = ν₂, then a linear map"
      onReset={() => { setN(1); setT(1.2) }}
      caption={
        <>
          For <M>{String.raw`n=1`}</M> the composite sends <M>{String.raw`[1,t]`}</M> to{' '}
          <M>{String.raw`[1,\,t,\,t,\,t^2]`}</M>: the two middle coordinates are forced equal, so the
          image lies in the linear subspace <M>{String.raw`z_1 = z_2`}</M>, which is exactly the
          Veronese <M>{String.raw`\P^2`}</M> drawn below. Because{' '}
          <M>{String.raw`L\circ\nu_2`}</M> is a closed embedding, so is{' '}
          <M>{String.raw`S\circ\delta`}</M> — and therefore <M>{String.raw`\delta`}</M> takes closed
          sets to closed sets.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />
        <Readout label="target of S" value={`P^${segre}`} />
        <Readout label="target of ν₂" value={`P^${ver}`} />
        <Readout label="codim of the linear space" value={segre - ver} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="ν₂[1,t]" value={`[1, ${f(t)}, ${f(t * t)}]`} />
        <Readout label="S∘δ[1,t]" value={`[1, ${f(t)}, ${f(t)}, ${f(t * t)}]`} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-0.4, 4.2]} height={250}>
        <Axes grid xLabel="t" yLabel="t²" />
        <Curve f={(x) => x * x} />
        <Dot x={t} y={t * t} r={4.5} fill="#7c3aed" label="ν₂[1, t]" />
      </Plot>
    </WidgetFrame>
  )
}

/* ---------------------------------- Small Proposition 10.1.6 / Figure 10.2 -- */

export function SmallPropositionWidget() {
  const [uc, setUc] = useState(0.36)
  const [vc, setVc] = useState(0.58)
  const [w, setW] = useState(0.2)

  const u0 = Math.max(0, uc - w), u1 = Math.min(1, uc + w)
  const v0 = Math.max(0, vc - w), v1 = Math.min(1, vc + w)
  const i0 = Math.max(u0, v0), i1 = Math.min(u1, v1)
  const empty = i1 <= i0

  return (
    <WidgetFrame
      title="Δ ∩ (U ×ᴀ V) ≅ U ∩ V"
      onReset={() => { setUc(0.36); setVc(0.58); setW(0.2) }}
      caption={
        <>
          The violet strip is <M>{String.raw`U \times X`}</M>, the blue strip is{' '}
          <M>{String.raw`X \times V`}</M>, and their intersection is the box{' '}
          <M>{String.raw`U \times_A V`}</M>. The piece of the diagonal inside that box is drawn in
          red, and its shadow on the bottom edge is <M>{String.raw`U\cap V`}</M> — the same length,
          always. Slide the two windows apart until they miss each other and the diagonal segment
          disappears too.
        </>
      }
    >
      <Row>
        <Slider label={<>centre of <M>{String.raw`U`}</M></>} value={uc} onChange={setUc} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<>centre of <M>{String.raw`V`}</M></>} value={vc} onChange={setVc} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label="width" value={w} onChange={setW} min={0.03} max={0.4} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="|U ∩ V|" value={empty ? '0' : (i1 - i0).toFixed(2)} />
      </Row>
      <Plot xDomain={[-0.12, 1.12]} yDomain={[-0.18, 1.1]} height={320} pad={18}>
        <Rect x0={0} y0={0} x1={1} y1={1} fill="#ffffff" stroke="#44403c" width={1.4} />
        <Rect x0={u0} y0={0} x1={u1} y1={1} fill="#7c3aed14" stroke="#7c3aed" width={1} dash="3 3" />
        <Rect x0={0} y0={v0} x1={1} y1={v1} fill="#0ea5e914" stroke="#0ea5e9" width={1} dash="3 3" />
        <Rect x0={u0} y0={v0} x1={u1} y1={v1} fill="#a78bfa33" stroke="#6d28d9" width={1.4} />
        <Seg from={[0, 0]} to={[1, 1]} stroke="#1c1917" width={1.5} />
        {!empty && <Seg from={[i0, i0]} to={[i1, i1]} stroke="#e11d48" width={3.4} />}
        {!empty && <Seg from={[i0, -0.09]} to={[i1, -0.09]} stroke="#e11d48" width={4} />}
        <Note x={0.5} y={1.03} anchor="middle" size={10} fill="#7c3aed">U × X</Note>
        <Note x={-0.1} y={0.5} size={10} fill="#0ea5e9">X × V</Note>
        <Note x={0.15} y={0.24}>Δ</Note>
        {!empty && <Note x={(i0 + i1) / 2} y={-0.16} anchor="middle" size={10} fill="#e11d48">U ∩ V</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------ Proposition 10.1.8 -- */

export function AffineIntersectionWidget() {
  const [mode, setMode] = useState<'p1' | 'dbl'>('p1')

  const MODES = [
    { value: 'p1', label: 'X = P¹ (separated)' },
    { value: 'dbl', label: 'X = doubled line' },
  ] as const

  return (
    <WidgetFrame
      title="Two affine charts, and their intersection"
      onReset={() => setMode('p1')}
      caption={
        <>
          Both schemes are glued from two copies of <M>{String.raw`\A^1_k`}</M> along{' '}
          <M>{String.raw`\A^1_k\setminus\{0\}`}</M>, and in both cases{' '}
          <M>{String.raw`U\cap V = \Spec k[t,1/t]`}</M> is affine. Only the first is separated —
          which is Vakil's warning that “<M>{String.raw`U\cap V`}</M> affine” does not
          <em> characterise</em> separatedness.
        </>
      }
    >
      <Row>
        <Choice value={mode} onChange={setMode} options={MODES} />
        <Readout label="U ∩ V" value="Spec k[t, 1/t]" />
        <Readout label="affine" value={yes} />
        <Readout label="separated" value={mode === 'p1' ? yes : no} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.1, 1.4]} height={230} pad={20}>
        <Seg from={[-2, 0.55]} to={[2, 0.55]} stroke="#7c3aed" width={2.4} />
        <Note x={-2.35} y={0.72} size={10} fill="#7c3aed">U = Spec k[t]</Note>
        {mode === 'p1' ? (
          <>
            <Seg from={[-2, -0.55]} to={[2, -0.55]} stroke="#0ea5e9" width={2.4} />
            <Note x={-2.35} y={-0.85} size={10} fill="#0ea5e9">V = Spec k[1/t]</Note>
            <Dot x={0} y={0.55} r={4} label="t = 0" />
            <Dot x={0} y={-0.55} r={4} label="1/t = 0" />
            <Note x={0} y={0.05} anchor="middle" size={10}>glued along t ≠ 0</Note>
          </>
        ) : (
          <>
            <Seg from={[-2, -0.55]} to={[2, -0.55]} stroke="#0ea5e9" width={2.4} />
            <Note x={-2.35} y={-0.85} size={10} fill="#0ea5e9">V = Spec k[t]</Note>
            <Dot x={0} y={0.55} r={4} fill="#e11d48" label="0₁" />
            <Dot x={0} y={-0.55} r={4} fill="#e11d48" label="0₂" />
            <Note x={0} y={0.05} anchor="middle" size={10}>glued along t ≠ 0 by the identity</Note>
          </>
        )}
        <Note x={1.35} y={1.15} size={10}>{mode === 'p1' ? 'one origin' : 'two origins'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------- Cancellation Theorem 10.1.19, in Sets -- */

export function CancellationSetsWidget() {
  const [pi, setPi] = useState<number[]>([0, 1, 2])
  const [rho, setRho] = useState<number[]>([0, 0, 1])

  const setAt = (arr: number[], i: number, v: number, put: (a: number[]) => void) => {
    const next = arr.slice()
    next[i] = v
    put(next)
  }

  const comp = pi.map((j) => rho[j])
  const inj = (a: number[]) => new Set(a).size === a.length
  const surj = (a: number[]) => new Set(a).size === 3

  const ys = [0, 1, 2]
  const yPos = (i: number) => 2.5 - i

  return (
    <WidgetFrame
      title="Cancellation, in the category of sets"
      onReset={() => { setPi([0, 1, 2]); setRho([0, 0, 1]) }}
      caption={
        <>
          Two harmless facts about maps of sets: if <M>{String.raw`\rho\circ\pi`}</M> is injective
          then so is <M>{String.raw`\pi`}</M>; and if <M>{String.raw`\rho\circ\pi`}</M> is surjective
          and <M>{String.raw`\rho`}</M> is injective then <M>{String.raw`\pi`}</M> is surjective.
          Break them if you can. The Cancellation Theorem is the same shape of argument, with
          “injective” replaced by a class <M>{String.raw`\mathrm P`}</M> and{' '}
          “<M>{String.raw`\rho`}</M> injective” replaced by “<M>{String.raw`\delta_\rho \in \mathrm P`}</M>”.
        </>
      }
    >
      <Row>
        {[0, 1, 2].map((i) => (
          <Choice
            key={`p${i}`}
            label={<M>{String.raw`\pi(x_${i + 1})`}</M>}
            value={String(pi[i])}
            onChange={(v) => setAt(pi, i, Number(v), setPi)}
            options={[{ value: '0', label: 'y₁' }, { value: '1', label: 'y₂' }, { value: '2', label: 'y₃' }]}
          />
        ))}
      </Row>
      <Row>
        {[0, 1, 2].map((j) => (
          <Choice
            key={`r${j}`}
            label={<M>{String.raw`\rho(y_${j + 1})`}</M>}
            value={String(rho[j])}
            onChange={(v) => setAt(rho, j, Number(v), setRho)}
            options={[{ value: '0', label: 'z₁' }, { value: '1', label: 'z₂' }, { value: '2', label: 'z₃' }]}
          />
        ))}
      </Row>
      <Plot xDomain={[-0.35, 2.6]} yDomain={[-0.2, 3.1]} height={220} pad={16}>
        {ys.map((i) => (
          <Seg key={`a${i}`} from={[0, yPos(i)]} to={[1, yPos(pi[i])]} stroke="#7c3aed" width={1.4} arrow />
        ))}
        {ys.map((j) => (
          <Seg key={`b${j}`} from={[1, yPos(j)]} to={[2, yPos(rho[j])]} stroke="#0ea5e9" width={1.4} arrow />
        ))}
        {ys.map((i) => <Dot key={`x${i}`} x={0} y={yPos(i)} r={4} label={`x${i + 1}`} labelDx={-22} labelDy={4} />)}
        {ys.map((j) => <Dot key={`y${j}`} x={1} y={yPos(j)} r={4} label={`y${j + 1}`} labelDx={-6} labelDy={-9} />)}
        {ys.map((k) => <Dot key={`z${k}`} x={2} y={yPos(k)} r={4} label={`z${k + 1}`} />)}
      </Plot>
      <Row>
        <Readout label="ρ∘π injective" value={inj(comp) ? yes : no} />
        <Readout label="⇒ π injective" value={inj(pi) ? yes : no} />
        <Readout label="ρ∘π surjective" value={surj(comp) ? yes : no} />
        <Readout label="ρ injective" value={inj(rho) ? yes : no} />
        <Readout label="⇒ π surjective" value={surj(pi) ? yes : no} />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------- Definition 10.1.17 / Figure 10.3 --- */

export function GraphMorphismWidget() {
  const [which, setWhich] = useState<'sq' | 'cub' | 'wig'>('wig')
  const [x, setX] = useState(0.4)

  const FNS = [
    { value: 'wig', label: 'π(x) = x³ − x' },
    { value: 'sq', label: 'π(x) = x²' },
    { value: 'cub', label: 'π(x) = sin-ish' },
  ] as const

  const fn = (v: number) =>
    which === 'sq' ? v * v - 1 : which === 'cub' ? 1.4 * Math.sin(2.2 * v) : v * v * v - v

  const y = fn(x)

  return (
    <WidgetFrame
      title="The graph morphism Γπ"
      onReset={() => { setWhich('wig'); setX(0.4) }}
      caption={
        <>
          <M>{String.raw`\Gamma_\pi = (\id,\pi)`}</M> lifts a point of <M>{String.raw`X`}</M>{' '}
          straight up onto the curve; <M>{String.raw`\mathrm{pr}_1`}</M> drops it back down (so{' '}
          <M>{String.raw`\mathrm{pr}_1\circ\Gamma_\pi = \id_X`}</M>, which is why{' '}
          <M>{String.raw`\Gamma_\pi`}</M> is an embedding), and{' '}
          <M>{String.raw`\mathrm{pr}_2`}</M> pushes it sideways onto <M>{String.raw`Y`}</M> — which
          is <M>{String.raw`\pi`}</M>. The graph is <em>closed</em> in the box precisely because{' '}
          <M>{String.raw`Y`}</M> is separated.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={setWhich} options={FNS} />
        <Slider label={<M>{String.raw`x`}</M>} value={x} onChange={setX} min={-1.6} max={1.6} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="π(x)" value={y.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.1, 2.6]} yDomain={[-2.6, 2.4]} height={310}>
        <Rect x0={-1.8} y0={-2} x1={1.8} y1={2} fill="#ffffff" stroke="#44403c" width={1.3} />
        <Curve f={(v) => Math.max(-2, Math.min(2, fn(v)))} />
        <Seg from={[-1.8, -2.35]} to={[1.8, -2.35]} stroke="#44403c" width={1.4} />
        <Seg from={[2.25, -2]} to={[2.25, 2]} stroke="#44403c" width={1.4} />
        <Seg from={[x, -2.35]} to={[x, y]} stroke="#7c3aed" width={1.3} dash="4 3" arrow />
        <Seg from={[x, y]} to={[2.25, y]} stroke="#0ea5e9" width={1.3} dash="4 3" arrow />
        <Dot x={x} y={y} r={4.5} fill="#7c3aed" />
        <Dot x={x} y={-2.35} r={3.5} />
        <Dot x={2.25} y={y} r={3.5} fill="#0ea5e9" />
        <Note x={-2.05} y={1.7} size={10}>X ×_Z Y</Note>
        <Note x={0} y={-2.55} anchor="middle" size={10}>X</Note>
        <Note x={2.4} y={1.9} size={10}>Y</Note>
        <Note x={x + 0.08} y={(y - 2.35) / 2} size={10} fill="#7c3aed">Γπ</Note>
        <Note x={(x + 2.25) / 2} y={y + 0.12} anchor="middle" size={10} fill="#0ea5e9">pr₂</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* --------------------------------------- Exercise 10.2.D / Figure 10.4 ------ */

export function TwoMapsAgreeWidget() {
  const [mode, setMode] = useState<'target' | 'source'>('target')
  const [t, setT] = useState(0.9)

  const MODES = [
    { value: 'target', label: 'target not separated' },
    { value: 'source', label: 'source not reduced' },
  ] as const

  const w = 0.45
  const h = 0.28
  const bulge = (v: number) => (Math.abs(v) >= w ? 0 : h * Math.cos((Math.PI * v) / (2 * w)))
  const up = 0.75 + bulge(t)
  const dn = 0.75 - bulge(t)
  const agree = Math.abs(t) >= w

  return (
    <WidgetFrame
      title="Two maps agreeing on a dense open set"
      onReset={() => { setMode('target'); setT(0.9) }}
      caption={
        mode === 'target' ? (
          <>
            <M>{String.raw`\pi`}</M> lands in the upper origin, <M>{String.raw`\pi'`}</M> in the
            lower one. Away from <M>{String.raw`t=0`}</M> the two branches are the same point, so the
            maps agree on the dense open set <M>{String.raw`D(t)`}</M>; at{' '}
            <M>{String.raw`t=0`}</M> they part company. Reducedness of the source is not the
            problem here — separatedness of the target is.
          </>
        ) : (
          <>
            Now the source <M>{String.raw`\Spec k[x,y]/(y^2,xy)`}</M> is a line with an embedded
            point at the origin (the fuzz), and the two maps <M>{String.raw`t\mapsto x`}</M>,{' '}
            <M>{String.raw`t\mapsto x+y`}</M> to <M>{String.raw`\Spec k[t]`}</M> agree on{' '}
            <M>{String.raw`D(x)`}</M> but differ on the fuzz, because{' '}
            <M>{String.raw`y \neq 0`}</M> in the ring.
          </>
        )
      }
    >
      <Row>
        <Choice value={mode} onChange={setMode} options={MODES} />
        {mode === 'target' && (
          <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.6} max={1.6} step={0.02} format={(v) => v.toFixed(2)} />
        )}
        <Readout label="π = π′ here" value={mode === 'target' ? (agree ? yes : no) : no} />
      </Row>
      {mode === 'target' ? (
        <Plot xDomain={[-1.8, 1.8]} yDomain={[-0.85, 1.3]} height={250} pad={18}>
          <Seg from={[-1.7, 0.75]} to={[-w, 0.75]} stroke="#1c1917" width={2} />
          <Seg from={[w, 0.75]} to={[1.7, 0.75]} stroke="#1c1917" width={2} />
          <ParamCurve x={(v) => v} y={(v) => 0.75 + bulge(v)} t0={-w} t1={w} stroke="#1c1917" width={2} />
          <ParamCurve x={(v) => v} y={(v) => 0.75 - bulge(v)} t0={-w} t1={w} stroke="#1c1917" width={2} />
          <Seg from={[-1.7, -0.55]} to={[1.7, -0.55]} stroke="#1c1917" width={2} />
          <Seg from={[t - 0.42, -0.5]} to={[t, up - 0.05]} stroke="#7c3aed" width={1.3} arrow />
          <Seg from={[t + 0.42, -0.5]} to={[t, dn - 0.05]} stroke="#0ea5e9" width={1.3} arrow />
          <Dot x={t} y={up} r={4} fill="#7c3aed" />
          <Dot x={t} y={dn} r={4} fill="#0ea5e9" />
          <Dot x={t} y={-0.55} r={3.5} label="t" />
          <Note x={t - 0.55} y={0.1} size={11} fill="#7c3aed">π</Note>
          <Note x={t + 0.45} y={0.1} size={11} fill="#0ea5e9">π′</Note>
          <Note x={-1.75} y={1.05} size={10}>line with doubled origin</Note>
          <Note x={-1.75} y={-0.78} size={10}>W = Spec k[t]</Note>
        </Plot>
      ) : (
        <Plot xDomain={[-1.8, 1.8]} yDomain={[-0.85, 1.3]} height={250} pad={18}>
          <Seg from={[-1.7, 0.75]} to={[1.7, 0.75]} stroke="#1c1917" width={2} />
          <Dot x={0} y={0.75} r={11} fill="#a8a29e" hollow />
          <Dot x={0} y={0.75} r={3.5} />
          <Note x={0.16} y={1} size={10}>embedded point (y)</Note>
          <Note x={-1.75} y={1.15} size={10}>Spec k[x, y]/(y², xy)</Note>
          <Seg from={[-1.7, -0.55]} to={[1.7, -0.55]} stroke="#1c1917" width={2} />
          <Note x={-1.75} y={-0.8} size={10}>Spec k[t]</Note>
          <Seg from={[-0.7, 0.6]} to={[-0.7, -0.4]} stroke="#7c3aed" width={1.3} arrow />
          <Seg from={[0.7, 0.6]} to={[0.7, -0.4]} stroke="#0ea5e9" width={1.3} arrow />
          <Note x={-1.1} y={0.05} size={11} fill="#7c3aed">t ↦ x</Note>
          <Note x={0.8} y={0.05} size={11} fill="#0ea5e9">t ↦ x + y</Note>
        </Plot>
      )}
    </WidgetFrame>
  )
}

/* ---------------------------------------------------- Exercise 10.2.A ------- */

export function AgreementLocusWidget() {
  const [which, setWhich] = useState<'x2' | 'x3' | 'x2x' | 'x'>('x2')

  const OPTS = [
    { value: 'x2', label: "π′ = x²" },
    { value: 'x3', label: "π′ = x³" },
    { value: 'x2x', label: "π′ = x² − x" },
    { value: 'x', label: "π′ = x" },
  ] as const

  const g = (v: number) =>
    which === 'x2' ? v * v : which === 'x3' ? v * v * v : which === 'x2x' ? v * v - v : v

  const info = {
    x2: { ideal: '(x²)', scheme: 'Spec k[x]/(x²)', len: '1 point, length 2' },
    x3: { ideal: '(x³)', scheme: 'Spec k[x]/(x³)', len: '1 point, length 3' },
    x2x: { ideal: '(x² − x)', scheme: 'Spec k[x]/(x² − x)', len: '2 reduced points' },
    x: { ideal: '(x)', scheme: 'Spec k[x]/(x)', len: '1 reduced point' },
  }[which]

  const roots = which === 'x2x' ? [0, 1] : [0]

  return (
    <WidgetFrame
      title="Where do two morphisms agree?"
      onReset={() => setWhich('x2')}
      caption={
        <>
          The agreement locus of <M>{String.raw`\pi = 0`}</M> and <M>{String.raw`\pi'`}</M> is cut
          out by <M>{String.raw`\pi' - \pi`}</M>, ideal and all. For{' '}
          <M>{String.raw`\pi' = x^2`}</M> the two maps agree only at the origin as sets, but they
          agree on the fat point <M>{String.raw`\Spec k[x]/(x^2)`}</M> as schemes — which is exactly
          the “epsilonically better” situation Vakil describes.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={setWhich} options={OPTS} />
        <Readout label="ideal" value={info.ideal} />
        <Readout label="agreement scheme" value={info.scheme} />
        <Readout label="as a set" value={info.len} />
      </Row>
      <Plot xDomain={[-1.4, 1.8]} yDomain={[-1.1, 1.6]} height={240}>
        <Axes grid xLabel="x" />
        <Curve f={() => 0} stroke="#0ea5e9" />
        <Curve f={g} stroke="#7c3aed" />
        {roots.map((r) => (
          <Dot key={r} x={r} y={0} r={which === 'x2x' || which === 'x' ? 4 : 7} fill={which === 'x2x' || which === 'x' ? '#1c1917' : '#e11d48'} />
        ))}
        <Note x={1.15} y={0.12} size={10} fill="#0ea5e9">π = 0</Note>
        <Note x={-1.35} y={1.3} size={10} fill="#7c3aed">π′</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* --------------------------- Consequence 2 of 10.2.2, and Exercise 10.2.F --- */

export function IndeterminacyWidget() {
  const [th, setTh] = useState(0.6)
  const [r, setR] = useState(0.9)

  const x = r * Math.cos(th)
  const y = r * Math.sin(th)
  const slope = Math.tan(th)

  return (
    <WidgetFrame
      title="A²  ⇢  P¹, (x, y) ↦ [x, y]"
      onReset={() => { setTh(0.6); setR(0.9) }}
      caption={
        <>
          Shrink <M>{String.raw`r`}</M> to zero: the point runs into the origin but its image{' '}
          <M>{String.raw`[x,y]`}</M> never moves. Turn <M>{String.raw`\theta`}</M> and the image
          moves anywhere you like. So no value at the origin can be continuous in every direction at
          once: the domain of definition is exactly{' '}
          <M>{String.raw`\A^2_k\setminus\{(0,0)\}`}</M>, and the origin is the locus of
          indeterminacy.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\theta`}</M>} value={th} onChange={setTh} min={0} max={3.14} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={0} max={1.4} step={0.01} format={(v) => v.toFixed(2)} />
        <Readout label="[x, y]" value={r === 0 ? 'undefined' : `[1, ${slope.toFixed(2)}]`} />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.6, 1.6]} height={260}>
        <Axes grid xLabel="x" yLabel="y" />
        <Seg from={[-1.5 * Math.cos(th), -1.5 * Math.sin(th)]} to={[1.5 * Math.cos(th), 1.5 * Math.sin(th)]} stroke="#a78bfa" width={1.2} dash="4 3" />
        <Dot x={0} y={0} r={5} fill="#e11d48" hollow />
        {r > 0 && <Dot x={x} y={y} r={4.5} fill="#7c3aed" label="(x, y)" />}
      </Plot>
      <NumberLine
        label="P¹, drawn by slope"
        generic="[0, 1]"
        points={[
          { at: 0.5 + Math.atan(slope) / Math.PI, kind: 'closed', label: `[1, ${slope.toFixed(2)}]` },
        ]}
      />
    </WidgetFrame>
  )
}

export function BlowUpGraphWidget() {
  const [m, setM] = useState(0.7)

  return (
    <WidgetFrame
      title="The graph of (x, y) ↦ [x, y] is the blow-up"
      onReset={() => setM(0.7)}
      caption={
        <>
          On the left is the chart <M>{String.raw`(x,m)`}</M> of the graph; on the right its image
          under <M>{String.raw`(x,m)\mapsto (x,mx)`}</M>. Every horizontal line on the left goes to
          a line through the origin on the right, and the whole vertical line{' '}
          <M>{String.raw`x=0`}</M> — the exceptional divisor — is crushed to the single origin. The
          graph <M>{String.raw`\Gamma_\pi \subset \A^2\times\P^1`}</M> separates the directions that
          the rational map could not decide between.
        </>
      }
    >
      <Row>
        <Slider label={<>slope <M>{String.raw`m`}</M></>} value={m} onChange={setM} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="line on the blow-up" value={`m = ${m.toFixed(2)}`} />
        <Readout label="image line" value={`y = ${m.toFixed(2)} x`} />
      </Row>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Plot xDomain={[-1.6, 1.6]} yDomain={[-2.3, 2.3]} width={230} height={210}>
          <Axes grid xLabel="x" yLabel="m" />
          <Seg from={[0, -2.2]} to={[0, 2.2]} stroke="#e11d48" width={2.2} />
          <Curve f={() => m} stroke="#7c3aed" />
          <Dot x={0} y={m} r={4} fill="#7c3aed" />
          <Note x={-1.5} y={1.9} size={10} fill="#e11d48">E</Note>
        </Plot>
        <Plot xDomain={[-1.6, 1.6]} yDomain={[-2.3, 2.3]} width={230} height={210}>
          <Axes grid xLabel="x" yLabel="y" />
          <Curve f={(v) => m * v} stroke="#7c3aed" />
          <Dot x={0} y={0} r={4.5} fill="#e11d48" />
          <Note x={-1.5} y={1.9} size={10} fill="#e11d48">origin</Note>
        </Plot>
      </div>
    </WidgetFrame>
  )
}

/* ---------------------------------------------------- Exercise 10.2.G ------- */

export function CartierExtensionWidget() {
  const [which, setWhich] = useState<'good' | 'bad'>('good')

  const OPTS = [
    { value: 'good', label: 'A = k[x], t = x' },
    { value: 'bad', label: 'A = k[x,y]/(y², xy), t = x' },
  ] as const

  const ok = which === 'good'

  return (
    <WidgetFrame
      title="Is A → Aₜ injective?"
      onReset={() => setWhich('good')}
      caption={
        <>
          The whole exercise turns on one line: if <M>{String.raw`t`}</M> is a non-zerodivisor —
          which is exactly what “<M>{String.raw`V(t)`}</M> is an effective Cartier divisor” means —
          then <M>{String.raw`A \to A_t`}</M> is injective, so <M>{String.raw`D(t)`}</M> is
          scheme-theoretically dense and a morphism can be extended over{' '}
          <M>{String.raw`D`}</M> in at most one way. Kill that hypothesis and{' '}
          <M>{String.raw`y`}</M> disappears in the localisation, taking the uniqueness with it.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={setWhich} options={OPTS} />
        <Readout label="t a non-zerodivisor" value={ok ? yes : no} />
        <Readout label="ker(A → Aₜ)" value={ok ? '0' : '(y)'} />
        <Readout label="D(t) dense in Spec A" value={ok ? yes : <span className="text-amber-700">only topologically</span>} />
      </Row>
      <Plot xDomain={[-1.8, 1.8]} yDomain={[-0.7, 0.9]} height={150} pad={16}>
        <Seg from={[-1.6, 0]} to={[1.6, 0]} stroke="#1c1917" width={2} />
        {!ok && <Dot x={0} y={0} r={11} fill="#a8a29e" hollow />}
        <Dot x={0} y={0} r={4} fill="#e11d48" />
        <Seg from={[0.12, -0.35]} to={[1.6, -0.35]} stroke="#7c3aed" width={3} />
        <Seg from={[-1.6, -0.35]} to={[-0.12, -0.35]} stroke="#7c3aed" width={3} />
        <Note x={0} y={0.35} anchor="middle" size={10} fill="#e11d48">D = V(t)</Note>
        <Note x={1.05} y={-0.62} anchor="middle" size={10} fill="#7c3aed">D(t)</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ---------------------------------------- §10.3 and Exercise 10.3.A --------- */

export function UniversallyClosedWidget() {
  const [compactify, setCompactify] = useState(false)
  const [c, setC] = useState(1)

  // A^1_x x A^1_y  ->  A^1_y ;  Z = V(xy - c).  Screen coordinate u = x/(1+|x|).
  const u = (x: number) => x / (1 + Math.abs(x))
  const branch = (sign: 1 | -1) => (s: number) => {
    // parametrise by y and read off x = c/y
    const yv = sign * Math.exp(-4 + 8 * s)
    return { x: c === 0 ? 0 : c / yv, y: yv }
  }

  return (
    <WidgetFrame
      title="Why “closed” is not enough: base change"
      onReset={() => { setCompactify(false); setC(1) }}
      caption={
        <>
          <M>{String.raw`\A^1_\C \to \Spec \C`}</M> is closed for stupid reasons. Base change it by{' '}
          <M>{String.raw`\A^1_\C`}</M> and the closed set <M>{String.raw`V(xy-c)`}</M> projects onto{' '}
          <M>{String.raw`\{y \neq 0\}`}</M>, which is not closed — the hyperbola runs off to
          infinity instead of meeting <M>{String.raw`y = 0`}</M>. Tick the box to replace the fibre{' '}
          <M>{String.raw`\A^1`}</M> by <M>{String.raw`\P^1`}</M>: the missing point at infinity is
          restored, the closure meets <M>{String.raw`y=0`}</M>, and the image becomes closed. That is
          properness.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={0} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="use P¹ as the fibre" value={compactify} onChange={setCompactify} />
        <Readout label="image of V(xy − c)" value={c === 0 ? 'everything' : compactify ? 'all of A¹' : 'A¹ ∖ {0}'} />
        <Readout label="closed" value={c === 0 || compactify ? yes : no} />
      </Row>
      <Plot xDomain={[-1.25, 1.25]} yDomain={[-2.4, 2.4]} height={300} pad={22}>
        <Axes xLabel={compactify ? 'P¹ fibre' : 'A¹ fibre'} yLabel="y" ticks={false} />
        {compactify && (
          <>
            <Seg from={[-1, -2.3]} to={[-1, 2.3]} stroke="#0ea5e9" width={1.6} dash="4 3" />
            <Seg from={[1, -2.3]} to={[1, 2.3]} stroke="#0ea5e9" width={1.6} dash="4 3" />
            <Note x={1.02} y={2} size={9} fill="#0ea5e9">∞</Note>
          </>
        )}
        {c > 0 ? (
          <>
            <ParamCurve x={(s) => u(branch(1)(s).x)} y={(s) => branch(1)(s).y} t0={0} t1={1} stroke="#7c3aed" width={2} />
            <ParamCurve x={(s) => u(branch(-1)(s).x)} y={(s) => branch(-1)(s).y} t0={0} t1={1} stroke="#7c3aed" width={2} />
            {compactify && <Dot x={1} y={0} r={4.5} fill="#059669" />}
            {compactify && <Dot x={-1} y={0} r={4.5} fill="#059669" />}
          </>
        ) : (
          <Seg from={[-1.15, 0]} to={[1.15, 0]} stroke="#7c3aed" width={2} />
        )}
        <Dot x={0} y={0} r={4.5} hollow={!compactify && c > 0} fill={compactify || c === 0 ? '#059669' : '#e11d48'} />
        <Note x={-1.2} y={2.1} size={10} fill="#7c3aed">V(xy − c)</Note>
        <Note x={0.08} y={0.12} size={10}>{compactify || c === 0 ? 'y = 0 is hit' : 'y = 0 is missed'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* -------------------------------------------------------------- §10.3.7 ---- */

export function ConstantFunctionsWidget() {
  const [pts, setPts] = useState(1)
  const [all, setAll] = useState(false)

  const closed = true
  const connected = all || pts === 1
  const insideA1 = !all
  const verdict = all
    ? 'π′ would have to be onto P¹ — impossible, the image lies in A¹'
    : pts === 1
      ? 'a single point: f is the constant it names'
      : 'not connected — impossible, X is connected'

  return (
    <WidgetFrame
      title="A function on a connected proper scheme has nowhere to go"
      onReset={() => { setPts(1); setAll(false) }}
      caption={
        <>
          A function <M>{String.raw`f`}</M> is a morphism <M>{String.raw`X\to\A^1`}</M>; compose with{' '}
          <M>{String.raw`\A^1\into\P^1`}</M> and properness makes the image closed, connectedness
          makes it connected. The closed subsets of <M>{String.raw`\P^1`}</M> are the finite sets and{' '}
          <M>{String.raw`\P^1`}</M> itself, so the only survivor is a single point.
        </>
      }
    >
      <Row>
        <Toggle label="image = all of P¹" value={all} onChange={setAll} />
        {!all && <Slider label="points in the image" value={pts} onChange={setPts} min={1} max={4} />}
        <Readout label="closed in P¹" value={closed ? yes : no} />
        <Readout label="connected" value={connected ? yes : no} />
        <Readout label="inside A¹" value={insideA1 ? yes : no} />
      </Row>
      <NumberLine
        label="P¹"
        generic="∞"
        points={
          all
            ? Array.from({ length: 13 }, (_, i) => ({ at: i / 12, kind: 'fuzzy' as const }))
            : Array.from({ length: pts }, (_, i) => ({ at: 0.2 + (0.6 * i) / Math.max(1, pts - 1 || 1), kind: 'closed' as const }))
        }
      />
      <p className="text-[13px] text-stone-700">{verdict}</p>
    </WidgetFrame>
  )
}

/* --------------------------------------- Rigidity Lemma 10.3.12 / 10.3.C ---- */

export function RigidityWidget() {
  const [proper, setProper] = useState(false)
  const [q, setQ] = useState(0.8)

  const constantOnFibre = proper || Math.abs(q) < 1e-9

  return (
    <WidgetFrame
      title="Rigidity needs properness"
      onReset={() => { setProper(false); setQ(0.8) }}
      caption={
        <>
          Take <M>{String.raw`\alpha(x,y) = xy`}</M> on <M>{String.raw`X\times Y`}</M> with{' '}
          <M>{String.raw`Y=\A^1`}</M>. It is constant on <M>{String.raw`X\times\{0\}`}</M>, but for{' '}
          <M>{String.raw`q\neq 0`}</M> it is wildly non-constant on{' '}
          <M>{String.raw`X\times\{q\}`}</M> — so the Rigidity Lemma fails for{' '}
          <M>{String.raw`X = \A^1`}</M>. Switch <M>{String.raw`X`}</M> to{' '}
          <M>{String.raw`\P^1`}</M> and <M>{String.raw`xy`}</M> is no longer even a morphism to{' '}
          <M>{String.raw`\A^1`}</M>: on a proper connected <M>{String.raw`X`}</M> every function is
          constant (§10.3.7), which is precisely the engine of the proof.
        </>
      }
    >
      <Row>
        <Toggle label="X proper (X = P¹)" value={proper} onChange={setProper} />
        <Slider label={<M>{String.raw`q`}</M>} value={q} onChange={setQ} min={-1.5} max={1.5} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="α constant on X × {q}" value={constantOnFibre ? yes : no} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.6, 2.6]} height={250}>
        <Axes grid xLabel="x ∈ X" yLabel="α(x, q)" />
        {proper ? (
          <Curve f={() => 0} stroke="#059669" width={2.4} />
        ) : (
          <Curve f={(x) => q * x} stroke="#7c3aed" width={2.4} />
        )}
        <Note x={-2.1} y={2.2} size={10}>
          {proper ? 'the only morphisms P¹ → A¹ are constants' : 'α(x, q) = qx'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/* -------------------------------------------------------------- §10.3.8 ---- */

export function QuasifiniteProperWidget() {
  const [d, setD] = useState(3)
  const [th, setTh] = useState(0.7)

  const targ = { x: Math.cos(th), y: Math.sin(th) }
  const roots = Array.from({ length: d }, (_, i) => {
    const a = (th + 2 * Math.PI * i) / d
    return { x: Math.cos(a), y: Math.sin(a) }
  })

  return (
    <WidgetFrame
      title="Quasifinite + proper = finite"
      onReset={() => { setD(3); setTh(0.7) }}
      caption={
        <>
          <M>{String.raw`\pi\colon \P^1 \to \P^1`}</M>,{' '}
          <M>{String.raw`[x,y]\mapsto[x^d,y^d]`}</M>, has finite fibres — drag the target point and
          count its preimages. Because <M>{String.raw`\P^1`}</M> is proper and{' '}
          <M>{String.raw`\P^1`}</M> is separated, the Cancellation Theorem makes{' '}
          <M>{String.raw`\pi`}</M> proper, and proper + quasifinite = finite. No computation with{' '}
          <M>{String.raw`f`}</M> and <M>{String.raw`g`}</M> required.
        </>
      }
    >
      <Row>
        <Slider label={<>degree <M>{String.raw`d`}</M></>} value={d} onChange={setD} min={1} max={6} />
        <Slider label="target point" value={th} onChange={setTh} min={0} max={6.28} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="#fibre" value={d} />
      </Row>
      <Plot xDomain={[-1.4, 3.6]} yDomain={[-1.4, 1.4]} height={230} pad={18}>
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#d6d3d1" width={1.4} closed />
        <ParamCurve x={(t) => 2.2 + Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#d6d3d1" width={1.4} closed />
        {roots.map((r, i) => (
          <Seg key={i} from={[r.x, r.y]} to={[2.2 + targ.x, targ.y]} stroke="#c4b5fd" width={0.9} dash="3 3" />
        ))}
        {roots.map((r, i) => <Dot key={`d${i}`} x={r.x} y={r.y} r={4} fill="#7c3aed" />)}
        <Dot x={2.2 + targ.x} y={targ.y} r={4.5} fill="#e11d48" />
        <Note x={-1.35} y={1.2} size={10}>source P¹</Note>
        <Note x={2.9} y={1.2} size={10}>target P¹</Note>
      </Plot>
    </WidgetFrame>
  )
}
