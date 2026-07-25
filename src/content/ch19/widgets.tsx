/**
 * Interactive machinery for Chapter 19, "Application: Curves".
 *
 * Everything here is self-contained, deterministic and built only from the
 * shared widget kit plus plain SVG.  Each widget lives behind a collapsed
 * <Expand>, so a reader going straight down the page sees exactly the book.
 */
import { useState, type ReactNode } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, PlayPause, useTicker,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, NumberLine, Diagram, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

type P2 = [number, number]

/** Intersection of the line through a,b with the line through c,d (null if parallel). */
function meet(a: P2, b: P2, c: P2, d: P2): P2 | null {
  const [x1, y1] = a, [x2, y2] = b, [x3, y3] = c, [x4, y4] = d
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
  if (Math.abs(den) < 1e-9) return null
  const t1 = x1 * y2 - y1 * x2
  const t2 = x3 * y4 - y3 * x4
  return [(t1 * (x3 - x4) - (x1 - x2) * t2) / den, (t1 * (y3 - y4) - (y1 - y2) * t2) / den]
}

/** How far c is from the line ab, in the ambient units of the picture. */
function offLine(a: P2, b: P2, c: P2): number {
  const dx = b[0] - a[0], dy = b[1] - a[1]
  const L = Math.hypot(dx, dy) || 1
  return Math.abs(dx * (a[1] - c[1]) - (a[0] - c[0]) * dy) / L
}

const fmt = (v: number, n = 2) => (Number.isFinite(v) ? v.toFixed(n) : '—')

const MODE_OPTS: { value: 'frob' | 'cusp'; label: ReactNode }[] = [
  { value: 'frob', label: 'Frobenius' },
  { value: 'cusp', label: 'cusp' },
]
const CONIC_OPTS: { value: 'circle' | 'empty'; label: ReactNode }[] = [
  { value: 'circle', label: 'x²+y²=z² (has a point)' },
  { value: 'empty', label: 'x²+y²+z²=0 (none over ℝ)' },
]

/* ------------------------------------------- 19.1  the closed embedding test */

/**
 * Figure 19.1 made movable: A^1 mapped to a nodal cubic, then one preimage of
 * the node erased.  Injective on points, injective on tangent vectors -- and
 * still not a closed embedding, because it is not projective.
 */
export function NodalImageWidget() {
  const [t, setT] = useState(0.7)
  const [erase, setErase] = useState(true)
  // Nodal cubic  y^2 = x^2(x+1), parametrised by  t |-> (t^2 - 1, t(t^2 - 1)).
  const X = (s: number) => s * s - 1
  const Y = (s: number) => s * (s * s - 1)
  const deleted = -1 // the parameter we throw away
  const hidden = erase && Math.abs(t - deleted) < 0.06

  return (
    <WidgetFrame
      title="Injective, unramified — and still not a closed embedding"
      onReset={() => { setT(0.7); setErase(true) }}
      caption={
        <>
          The parameter line maps onto a curve with one node; the node is hit twice, at{' '}
          <M>{String.raw`t = \pm 1`}</M>. Erase the point <M>{String.raw`t = -1`}</M> and what is
          left is injective on points and on tangent vectors, yet the image is not closed near the
          node — the map is not a homeomorphism onto its image. Projectivity is exactly what rules
          this out.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.8} max={1.8} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="erase the preimage t = −1" value={erase} onChange={setErase} />
      </Row>
      <Plot xDomain={[-2.2, 2.4]} yDomain={[-2.4, 2.4]} height={250}>
        <Axes />
        <Seg from={[-2, 2.05]} to={[2.1, 2.05]} stroke="#a8a29e" />
        <Note x={-2.1} y={2.2}>the source (an affine line, minus a point)</Note>
        {!hidden && <Dot x={t} y={2.05} r={4} fill="#7c3aed" />}
        {erase && <Dot x={deleted} y={2.05} r={4} hollow fill="#dc2626" />}
        <ParamCurve x={X} y={Y} t0={-1.75} t1={1.75} samples={500} />
        <Dot x={0} y={0} r={3.5} fill="#0f766e" label="node" />
        {!hidden && <Dot x={X(t)} y={Y(t)} r={4.5} fill="#7c3aed" />}
        <Seg from={[t, 1.95]} to={[X(t), Y(t)]} dash="3 3" stroke="#a8a29e" arrow />
      </Plot>
      <Row>
        <Readout label="image" value={`(${fmt(X(t))}, ${fmt(Y(t))})`} />
        <Readout label="node hit at" value="t = ±1" />
        <Readout label="injective?" value={erase ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/**
 * Exercises 19.1.A and 19.1.B: two maps that are bijective on closed points and
 * yet kill tangent vectors.
 */
export function TangentMapWidget() {
  const [mode, setMode] = useState<'frob' | 'cusp'>('frob')
  const [p, setP] = useState(3)
  const [t, setT] = useState(0.8)

  const residues = Array.from({ length: p }, (_, i) => i)
  const powers = residues.map((a) => {
    let r = 1
    for (let i = 0; i < p; i++) r = (r * a) % p
    return r
  })

  return (
    <WidgetFrame
      title="Bijective on points, but the tangent map dies"
      onReset={() => { setMode('frob'); setP(3); setT(0.8) }}
      caption={
        <>
          Frobenius <M>{String.raw`x \mapsto x^p`}</M> permutes the points of{' '}
          <M>{String.raw`\A^1_{\F_p}`}</M> (indeed it fixes every one of the{' '}
          <M>{String.raw`\F_p`}</M>-points) and is an isomorphism on residue fields, but{' '}
          <M>{String.raw`d(x^p) = p\,x^{p-1}\,dx = 0`}</M>. The normalisation of the cusp{' '}
          <M>{String.raw`t \mapsto (t^2, t^3)`}</M> is a bijection too, and its derivative{' '}
          <M>{String.raw`(2t, 3t^2)`}</M> vanishes at <M>{String.raw`t = 0`}</M>. Neither is a
          closed embedding.
        </>
      }
    >
      <Row>
        <Choice value={mode} onChange={setMode} options={MODE_OPTS} />
        {mode === 'frob' ? (
          <Choice
            label={<M>{String.raw`p`}</M>}
            value={String(p)}
            onChange={(v) => setP(Number(v))}
            options={[{ value: '2', label: '2' }, { value: '3', label: '3' }, { value: '5', label: '5' }, { value: '7', label: '7' }]}
          />
        ) : (
          <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-1.3} max={1.3} step={0.01} format={(v) => v.toFixed(2)} />
        )}
      </Row>
      {mode === 'frob' ? (
        <>
          <NumberLine
            label={<>x</>}
            points={residues.map((a) => ({ at: (a + 0.5) / p, label: String(a) }))}
          />
          <NumberLine
            label={<>x^p</>}
            points={powers.map((a, i) => ({ at: (residues[i] + 0.5) / p, label: String(a) }))}
          />
          <Row>
            <Readout label="bijection on 𝔽ₚ-points" value="yes" />
            <Readout label="d(xᵖ)" value="0" />
          </Row>
        </>
      ) : (
        <>
          <Plot xDomain={[-0.4, 1.9]} yDomain={[-1.6, 1.6]} height={230}>
            <Axes />
            <ParamCurve x={(s) => s * s} y={(s) => s * s * s} t0={-1.25} t1={1.25} samples={400} />
            <Dot x={t * t} y={t * t * t} r={4.5} fill="#7c3aed" />
            <Seg
              from={[t * t, t * t * t]}
              to={[t * t + 0.35 * 2 * t, t * t * t + 0.35 * 3 * t * t]}
              arrow
              stroke="#0f766e"
            />
            <Note x={0.05} y={-1.35}>velocity (2t, 3t²) → 0 as t → 0</Note>
          </Plot>
          <Row>
            <Readout label="point" value={`(${fmt(t * t)}, ${fmt(t * t * t)})`} />
            <Readout label="|velocity|" value={fmt(Math.hypot(2 * t, 3 * t * t))} />
          </Row>
        </>
      )}
    </WidgetFrame>
  )
}

/* ------------------------------------------------ 19.2  the crucial tools -- */

/**
 * The whole of §19.2 on one dial: fix the genus, slide the degree, and watch
 * h^0 and the three thresholds (2g-2, 2g, 2g+1) go past.
 */
export function CrucialToolsWidget() {
  const [g, setG] = useState(3)
  const [d, setD] = useState(4)

  const known = d > 2 * g - 2
  const h0known = d - g + 1
  let h0: string
  if (d < 0) h0 = '0'
  else if (d === 0) h0 = '0 or 1'
  else if (known) h0 = String(h0known)
  else h0 = `≥ ${Math.max(0, d - g + 1)} (Riemann–Roch gives only a bound)`

  const rows: [string, boolean, string][] = [
    ['deg 𝓛 < 0 ⟹ h⁰ = 0', d < 0, '§19.2.3'],
    ['deg 𝓛 = 0 ⟹ h⁰ = 0 or 1, and h⁰ = 1 ⟺ 𝓛 ≅ 𝒪_C', d === 0, '§19.2.4'],
    ['deg 𝓛 > 2g − 2 ⟹ h⁰ = deg 𝓛 − g + 1', known, '§19.2.5'],
    ['deg 𝓛 ≥ 2g ⟹ base-point-free', d >= 2 * g, '§19.2.11'],
    ['deg 𝓛 ≥ 2g + 1 ⟹ very ample (closed embedding)', d >= 2 * g + 1, '§19.2.11'],
    ['deg 𝓛 > 0 ⟺ ample', d > 0, 'Exercise 19.2.C'],
  ]

  return (
    <WidgetFrame
      title="The crucial tools, on one dial"
      onReset={() => { setG(3); setD(4) }}
      caption={
        <>
          The dualizing sheaf sits at <M>{String.raw`\deg \omega_C = 2g-2`}</M> — exactly the last
          degree at which <M>{String.raw`h^0`}</M> is not determined by the degree. Push one step
          past it and Serre duality kills <M>{String.raw`h^1`}</M>; push to{' '}
          <M>{String.raw`2g`}</M> and every point stops being a base point; push to{' '}
          <M>{String.raw`2g+1`}</M> and every pair of points (and every tangent vector) gets
          separated.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`g`}</M>} value={g} onChange={setG} min={0} max={8} />
        <Slider label={<M>{String.raw`\deg\sL`}</M>} value={d} onChange={setD} min={-4} max={22} />
      </Row>
      <Row>
        <Readout label="h⁰(C, 𝓛)" value={h0} />
        <Readout label="2g − 2" value={2 * g - 2} />
        <Readout label="2g" value={2 * g} />
        <Readout label="2g + 1" value={2 * g + 1} />
      </Row>
      <NumberLine
        width={460}
        label={<>degree axis</>}
        points={[
          { at: 0.02, label: '0' },
          { at: Math.min(0.97, Math.max(0.03, (2 * g - 2 + 4) / 26)), kind: 'fuzzy', label: 'ω_C' },
          { at: Math.min(0.97, Math.max(0.03, (2 * g + 4) / 26)), label: 'bpf' },
          { at: Math.min(0.98, Math.max(0.03, (2 * g + 1 + 4) / 26)), label: 'v. ample' },
          { at: Math.min(1, Math.max(0, (d + 4) / 26)), kind: 'generic', label: 'deg 𝓛' },
        ]}
      />
      <ul className="mt-1 space-y-1 text-[12.5px]">
        {rows.map(([txt, on, where]) => (
          <li key={txt} className={on ? 'text-emerald-800' : 'text-stone-400'}>
            <span className="mr-1">{on ? '●' : '○'}</span>
            {txt} <span className="text-stone-400">({where})</span>
          </li>
        ))}
      </ul>
    </WidgetFrame>
  )
}

/**
 * §§19.2.6-19.2.9: twisting down by one point, by two points, or by 2p, and
 * what each drop of 1 in h^0 buys you geometrically.
 */
export function TwistDownWidget() {
  const [g, setG] = useState(2)
  const [d, setD] = useState(5)
  const [same, setSame] = useState(false)

  const h0 = (deg: number) => (deg > 2 * g - 2 ? deg - g + 1 : deg < 0 ? 0 : Math.max(0, deg - g + 1))
  const a = h0(d), b = h0(d - 1), c = h0(d - 2)
  const drop2 = a - c

  return (
    <WidgetFrame
      title="Twisting down by p, by q, by 2p"
      onReset={() => { setG(2); setD(5); setSame(false) }}
      caption={
        <>
          Each twist by a degree 1 point can drop <M>{String.raw`h^0`}</M> by at most 1, because{' '}
          <M>{String.raw`0 \to \sL(-p) \to \sL \to \sL|_p \to 0`}</M> has a one-dimensional
          right-hand term. Two full drops means the linear series separates{' '}
          <M>{String.raw`p`}</M> from <M>{String.raw`q`}</M> (or separates the tangent vector at{' '}
          <M>{String.raw`p`}</M>, when <M>{String.raw`q = p`}</M>) — and that is exactly the
          hypothesis of the closed embedding test of §19.2.10.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`g`}</M>} value={g} onChange={setG} min={0} max={6} />
        <Slider label={<M>{String.raw`\deg\sL`}</M>} value={d} onChange={setD} min={0} max={16} />
        <Toggle label="take q = p (tangent vectors)" value={same} onChange={setSame} />
      </Row>
      <Diagram
        cell={[140, 62]}
        nodes={[
          { id: 'A', at: [0, 0], label: `h⁰(𝓛) = ${a}` },
          { id: 'B', at: [1, 0], label: `h⁰(𝓛(−${same ? 'p' : 'p'})) = ${b}` },
          { id: 'C', at: [2, 0], label: `h⁰(𝓛(−${same ? '2p' : 'p−q'})) = ${c}` },
        ]}
        arrows={[
          { from: 'A', to: 'B', label: `−${a - b}` },
          { from: 'B', to: 'C', label: `−${b - c}` },
        ]}
      />
      <Row>
        <Readout label="total drop" value={drop2} />
        <Readout
          label={same ? 'separates tangent vectors at p' : 'separates p and q'}
          value={drop2 === 2 ? 'yes' : 'not guaranteed'}
        />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------------------- 19.3  curves of genus 0 */

/**
 * A genus 0 curve with a rational point is P^1; without one it need not be.
 * Sweep the line through the rational point and read off the parametrisation
 * (which is exactly the Pythagorean-triple machine of §6.5.8).
 */
export function Genus0Widget() {
  const [slope, setSlope] = useState(0.5)
  const [conic, setConic] = useState<'circle' | 'empty'>('circle')

  // x^2 + y^2 = 1 with the rational point (-1, 0): the line y = m(x+1) meets it again at
  //   x = (1-m^2)/(1+m^2),  y = 2m/(1+m^2).
  const m = slope
  const x1 = (1 - m * m) / (1 + m * m)
  const y1 = (2 * m) / (1 + m * m)

  return (
    <WidgetFrame
      title="A k-point turns a genus 0 curve into P¹"
      onReset={() => { setSlope(0.5); setConic('circle') }}
      caption={
        <>
          With a degree 1 point <M>{String.raw`p`}</M> in hand, <M>{String.raw`\sO(p)`}</M> has
          degree 1 and (Remark 19.2.5) two sections, which embed the curve in{' '}
          <M>{String.raw`\P^1_k`}</M> — hence isomorphically. Geometrically that is just: sweep the
          pencil of lines through <M>{String.raw`p`}</M>, and each line meets the conic in one
          further point. The conic <M>{String.raw`x^2+y^2+z^2=0`}</M> in{' '}
          <M>{String.raw`\P^2_\R`}</M> has no such <M>{String.raw`p`}</M>, and indeed no degree 1
          line bundle at all.
        </>
      }
    >
      <Row>
        <Choice value={conic} onChange={setConic} options={CONIC_OPTS} />
        {conic === 'circle' && (
          <Slider label={<M>{String.raw`m`}</M>} value={slope} onChange={setSlope} min={-3} max={3} step={0.01} format={(v) => v.toFixed(2)} />
        )}
      </Row>
      {conic === 'circle' ? (
        <>
          <Plot xDomain={[-2, 2]} yDomain={[-1.6, 1.6]} height={230}>
            <Axes grid />
            <ParamCurve x={(s) => Math.cos(s)} y={(s) => Math.sin(s)} t0={0} t1={2 * Math.PI} closed />
            <Seg from={[-1, 0]} to={[2, m * 3]} stroke="#0f766e" dash="4 3" />
            <Dot x={-1} y={0} r={4.5} fill="#dc2626" label="p" />
            <Dot x={x1} y={y1} r={4.5} fill="#7c3aed" />
          </Plot>
          <Row>
            <Readout label="second point" value={`(${fmt(x1, 3)}, ${fmt(y1, 3)})`} />
            <Readout label="triple" value={`(1−m², 2m, 1+m²)`} />
          </Row>
        </>
      ) : (
        <>
          <Plot xDomain={[-2, 2]} yDomain={[-1.6, 1.6]} height={230}>
            <Axes grid />
            <Note x={-1.9} y={0.9}>x² + y² + z² = 0 has no real points at all,</Note>
            <Note x={-1.9} y={0.55}>so nothing to draw — and no ℝ-valued point,</Note>
            <Note x={-1.9} y={0.2}>hence no isomorphism with P¹_ℝ.</Note>
            <Note x={-1.9} y={-0.35}>It still has genus 0, and Claim 19.3.2 still</Note>
            <Note x={-1.9} y={-0.7}>presents it as a conic, via 𝓛 = ω_C^∨ of degree 2.</Note>
          </Plot>
          <Row>
            <Readout label="deg ω_C" value="−2" />
            <Readout label="deg ω_C^∨" value="2 ≥ 2g+1" />
            <Readout label="embeds in" value="P²" />
          </Row>
        </>
      )}
    </WidgetFrame>
  )
}

/* -------------------------------------- 19.4  Pappus and Pascal, interactive */

function CollinearFrame({
  title, caption, children, x, y, z,
}: {
  title: string
  caption: ReactNode
  children: ReactNode
  x: P2 | null
  y: P2 | null
  z: P2 | null
}) {
  const err = x && y && z ? offLine(x, y, z) : NaN
  return (
    <WidgetFrame title={title} caption={caption}>
      {children}
      <Row>
        <Readout label="x" value={x ? `(${fmt(x[0])}, ${fmt(x[1])})` : '—'} />
        <Readout label="y" value={y ? `(${fmt(y[0])}, ${fmt(y[1])})` : '—'} />
        <Readout label="z" value={z ? `(${fmt(z[0])}, ${fmt(z[1])})` : '—'} />
        <Readout label="distance of z from line xy" value={fmt(err, 6)} />
      </Row>
    </WidgetFrame>
  )
}

export function PappusWidget() {
  const [a1, setA1] = useState(-1.6)
  const [a2, setA2] = useState(0.1)
  const [a3, setA3] = useState(1.7)
  const [b1, setB1] = useState(-1.9)
  const [b2, setB2] = useState(-0.2)
  const [b3, setB3] = useState(1.4)
  const [tilt, setTilt] = useState(0.25)

  const al: P2 = [a1, 1 + tilt * a1], be: P2 = [a2, 1 + tilt * a2], ga: P2 = [a3, 1 + tilt * a3]
  const al2: P2 = [b1, -1], be2: P2 = [b2, -1], ga2: P2 = [b3, -1]

  const x = meet(al, be2, al2, be)
  const y = meet(al, ga2, al2, ga)
  const z = meet(be, ga2, be2, ga)

  const chords: [P2, P2][] = [[al, be2], [al2, be], [al, ga2], [al2, ga], [be, ga2], [be2, ga]]

  return (
    <CollinearFrame
      title="Pappus' Theorem (Figure 19.2)"
      caption={
        <>
          Three points on a line <M>{String.raw`\ell`}</M>, three on a line{' '}
          <M>{String.raw`m`}</M>, six cross-joins — and the three crossings always land on one
          line. The reason, per §19.4.5, is that <M>{String.raw`\ell \cup m \cup \overline{xy}`}</M>{' '}
          is a plane <em>cubic</em>, which has genus 1, so Proposition 19.4.1 applies to it even
          though every piece has genus 0.
        </>
      }
      x={x} y={y} z={z}
    >
      <Row>
        <Slider label="α" value={a1} onChange={setA1} min={-2.2} max={2.2} step={0.01} format={(v) => v.toFixed(1)} />
        <Slider label="β" value={a2} onChange={setA2} min={-2.2} max={2.2} step={0.01} format={(v) => v.toFixed(1)} />
        <Slider label="γ" value={a3} onChange={setA3} min={-2.2} max={2.2} step={0.01} format={(v) => v.toFixed(1)} />
      </Row>
      <Row>
        <Slider label="α′" value={b1} onChange={setB1} min={-2.2} max={2.2} step={0.01} format={(v) => v.toFixed(1)} />
        <Slider label="β′" value={b2} onChange={setB2} min={-2.2} max={2.2} step={0.01} format={(v) => v.toFixed(1)} />
        <Slider label="γ′" value={b3} onChange={setB3} min={-2.2} max={2.2} step={0.01} format={(v) => v.toFixed(1)} />
      </Row>
      <Row>
        <Slider label="tilt of ℓ" value={tilt} onChange={setTilt} min={-0.5} max={0.5} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.8, 2]} height={260}>
        <Seg from={[-3, 1 - 3 * tilt]} to={[3, 1 + 3 * tilt]} stroke="#1c1917" />
        <Seg from={[-3, -1]} to={[3, -1]} stroke="#1c1917" />
        {chords.map((c, i) => <Seg key={i} from={c[0]} to={c[1]} stroke="#a8a29e" width={1} />)}
        {x && y && <Seg from={[x[0] - 4 * (y[0] - x[0]), x[1] - 4 * (y[1] - x[1])]} to={[x[0] + 4 * (y[0] - x[0]), x[1] + 4 * (y[1] - x[1])]} stroke="#7c3aed" dash="5 3" />}
        <Dot x={al[0]} y={al[1]} r={3.5} label="α" />
        <Dot x={be[0]} y={be[1]} r={3.5} label="β" />
        <Dot x={ga[0]} y={ga[1]} r={3.5} label="γ" />
        <Dot x={al2[0]} y={al2[1]} r={3.5} label="α′" />
        <Dot x={be2[0]} y={be2[1]} r={3.5} label="β′" />
        <Dot x={ga2[0]} y={ga2[1]} r={3.5} label="γ′" />
        {x && <Dot x={x[0]} y={x[1]} r={4} fill="#7c3aed" label="x" />}
        {y && <Dot x={y[0]} y={y[1]} r={4} fill="#7c3aed" label="y" />}
        {z && <Dot x={z[0]} y={z[1]} r={4} fill="#7c3aed" label="z" />}
      </Plot>
    </CollinearFrame>
  )
}

export function PascalWidget() {
  const [ang, setAng] = useState<number[]>([0.4, 1.3, 2.2, 3.1, 4.0, 5.2])
  const set = (i: number) => (v: number) => setAng((a) => a.map((x, j) => (j === i ? v : x)))
  const [ecc, setEcc] = useState(0.7)

  const pt = (i: number): P2 => [1.6 * Math.cos(ang[i]), 1.6 * ecc * Math.sin(ang[i])]
  // the hexagon is  α γ' β α' γ β'
  const al = pt(0), ga2 = pt(1), be = pt(2), al2 = pt(3), ga = pt(4), be2 = pt(5)

  const x = meet(al, be2, al2, be)
  const y = meet(al2, ga, al, ga2)
  const z = meet(be, ga2, be2, ga)

  const sides: [P2, P2][] = [[al, ga2], [ga2, be], [be, al2], [al2, ga], [ga, be2], [be2, al]]

  return (
    <CollinearFrame
      title="Pascal's “Mystical Hexagon” Theorem (Figure 19.3)"
      caption={
        <>
          Slide the six vertices anywhere around the conic: the three points where opposite sides
          meet stay on a line. Pappus' Theorem is the degeneration in which the conic falls apart
          into two lines — try squashing the conic and you can watch the two statements approach
          each other.
        </>
      }
      x={x} y={y} z={z}
    >
      <Row>
        {['α', 'γ′', 'β', 'α′', 'γ', 'β′'].map((lab, i) => (
          <Slider key={lab} label={lab} value={ang[i]} onChange={set(i)} min={0} max={6.28} step={0.01} format={(v) => v.toFixed(2)} />
        ))}
      </Row>
      <Row>
        <Slider label="conic shape" value={ecc} onChange={setEcc} min={0.15} max={1} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-3.4, 3.4]} yDomain={[-2.4, 2.4]} height={260}>
        <ParamCurve x={(s) => 1.6 * Math.cos(s)} y={(s) => 1.6 * ecc * Math.sin(s)} t0={0} t1={2 * Math.PI} closed stroke="#1c1917" />
        {sides.map((c, i) => (
          <Seg key={i} from={[c[0][0] + 2.2 * (c[0][0] - c[1][0]), c[0][1] + 2.2 * (c[0][1] - c[1][1])]} to={[c[1][0] - 2.2 * (c[0][0] - c[1][0]), c[1][1] - 2.2 * (c[0][1] - c[1][1])]} stroke="#d6d3d1" width={1} />
        ))}
        {sides.map((c, i) => <Seg key={`s${i}`} from={c[0]} to={c[1]} stroke="#78716c" width={1.2} />)}
        {([['α', al], ['γ′', ga2], ['β', be], ['α′', al2], ['γ', ga], ['β′', be2]] as [string, P2][]).map(([lab, q]) => (
          <Dot key={lab} x={q[0]} y={q[1]} r={3.5} label={lab} />
        ))}
        {x && y && <Seg from={[x[0] - 4 * (y[0] - x[0]), x[1] - 4 * (y[1] - x[1])]} to={[x[0] + 4 * (y[0] - x[0]), x[1] + 4 * (y[1] - x[1])]} stroke="#7c3aed" dash="5 3" />}
        {x && <Dot x={x[0]} y={x[1]} r={4} fill="#7c3aed" label="x" />}
        {y && <Dot x={y[0]} y={y[1]} r={4} fill="#7c3aed" label="y" />}
        {z && <Dot x={z[0]} y={z[1]} r={4} fill="#7c3aed" label="z" />}
      </Plot>
    </CollinearFrame>
  )
}

/* ------------------------------------------------- 19.5  hyperelliptic curves */

/**
 * The double cover y^2 = f(x): choose the branch points, read off the genus
 * r/2 - 1 from the hyperelliptic Riemann-Hurwitz formula.
 */
export function HyperellipticWidget() {
  const [r, setR] = useState(6)
  const [spread, setSpread] = useState(1)

  const roots = Array.from({ length: r }, (_, i) => spread * (-1.6 + (3.2 * i) / Math.max(1, r - 1)))
  const f = (x: number) => roots.reduce((acc, p) => acc * (x - p), 1)
  const even = r % 2 === 0
  const g = even ? r / 2 - 1 : null

  return (
    <WidgetFrame
      title="y² = f(x): branch points and genus"
      onReset={() => { setR(6); setSpread(1) }}
      caption={
        <>
          Over each <M>{String.raw`x`}</M> with <M>{String.raw`f(x) \neq 0`}</M> there are two
          points <M>{String.raw`\pm\sqrt{f(x)}`}</M>; over a root of <M>{String.raw`f`}</M> the two
          collide. Proposition 19.5.2 says the cover exists exactly when the number of branch points
          is even, and the Čech computation of §19.5.4 turns{' '}
          <M>{String.raw`x^{-1}y,\dots,x^{-r/2+1}y`}</M> into a basis of{' '}
          <M>{String.raw`H^1(C,\sO_C)`}</M> — so <M>{String.raw`g = r/2 - 1`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={1} max={10} />
        <Slider label="spread" value={spread} onChange={setSpread} min={0.5} max={1.4} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.2, 2.2]} height={240}>
        <Axes />
        <Curve f={(x) => Math.sqrt(f(x))} samples={900} />
        <Curve f={(x) => -Math.sqrt(f(x))} samples={900} />
        {roots.map((p, i) => <Dot key={i} x={p} y={0} r={3.6} fill="#dc2626" />)}
        <Note x={-2.3} y={1.9}>red dots = branch points</Note>
      </Plot>
      <Row>
        <Readout label="branch points r" value={r} />
        <Readout label="r even?" value={even ? 'yes — a cover exists, uniquely' : 'no — no such cover (19.5.A)'} />
        <Readout label="genus r/2 − 1" value={g === null ? '—' : g} />
        <Readout label="dim of the family 2g − 1" value={g === null ? '—' : 2 * g - 1} />
      </Row>
    </WidgetFrame>
  )
}

/**
 * §19.5.3: over a non-closed field the branch points do not determine the
 * cover -- the twists are classified by k^x/(k^x)^2.
 */
export function TwistsWidget() {
  const [a, setA] = useState(1)
  const roots = [-1.4, -0.4, 0.6, 1.5]
  const f = (x: number) => roots.reduce((acc, p) => acc * (x - p), 1)

  return (
    <WidgetFrame
      title="Same branch points, different curve"
      onReset={() => setA(1)}
      caption={
        <>
          <M>{String.raw`y^2 = a f(x)`}</M> and <M>{String.raw`y^2 = a' f(x)`}</M> are isomorphic
          exactly when <M>{String.raw`a/a'`}</M> is a square. Over{' '}
          <M>{String.raw`\R`}</M>, <M>{String.raw`\R^\times/(\R^\times)^2`}</M> has two elements,
          and the two curves have visibly different real points — even though they have the same
          branch points and become isomorphic over <M>{String.raw`\C`}</M>. These are{' '}
          <em>twists</em> of each other.
        </>
      }
    >
      <Row>
        <Choice
          value={a > 0 ? 'pos' : 'neg'}
          onChange={(v) => setA(v === 'pos' ? 1 : -1)}
          options={[{ value: 'pos', label: 'a = 1' }, { value: 'neg', label: 'a = −1' }]}
        />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2, 2]} height={220}>
        <Axes />
        <Curve f={(x) => Math.sqrt(a * f(x))} samples={900} />
        <Curve f={(x) => -Math.sqrt(a * f(x))} samples={900} />
        {roots.map((p, i) => <Dot key={i} x={p} y={0} r={3.4} fill="#dc2626" />)}
      </Plot>
      <Row>
        <Readout label="branch points" value="−1.4, −0.4, 0.6, 1.5" />
        <Readout label="isomorphic over ℝ?" value="no" />
        <Readout label="isomorphic over ℂ?" value="yes" />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------------------- 19.6-19.8  the genus ladder */

export function TrichotomyWidget() {
  const [g, setG] = useState(1)
  const kind = g === 0 ? 'positively curved' : g === 1 ? 'flat' : 'negatively curved'
  const aut = g === 0 ? 3 : g === 1 ? 1 : 0
  const rational = g === 0 ? 'lots and lots' : g === 1 ? 'lots' : 'finitely many (Faltings)'

  return (
    <WidgetFrame
      title="The genus trichotomy"
      onReset={() => setG(1)}
      caption={
        <>
          Everything about a curve reorganises itself around{' '}
          <M>{String.raw`g = 0`}</M>, <M>{String.raw`g = 1`}</M>,{' '}
          <M>{String.raw`g \geq 2`}</M>: curvature, the size of the automorphism group,
          and the supply of rational points all switch at the same two places. The moduli count{' '}
          <M>{String.raw`\dim \mathscr{M}_g - \dim \Aut C_g = 3g-3`}</M> of §19.8.3 holds across
          all three regimes.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`g`}</M>} value={g} onChange={setG} min={0} max={7} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.5, 1.5]} height={170}>
        {g === 0 && <ParamCurve x={(s) => 1.1 * Math.cos(s)} y={(s) => 1.1 * Math.sin(s)} t0={0} t1={2 * Math.PI} closed />}
        {g >= 1 && Array.from({ length: g }, (_, i) => {
          const cx = -1.9 + (3.8 * i) / Math.max(1, g - 1 || 1)
          return (
            <g key={i}>
              <ParamCurve x={(s) => cx + 0.62 * Math.cos(s)} y={(s) => 0.62 * Math.sin(s)} t0={0} t1={2 * Math.PI} closed />
              <ParamCurve x={(s) => cx + 0.26 * Math.cos(s)} y={(s) => 0.16 * Math.sin(s)} t0={0} t1={2 * Math.PI} closed stroke="#a8a29e" />
            </g>
          )
        })}
        <Note x={-2.5} y={1.25}>{`genus ${g}`}</Note>
      </Plot>
      <Row>
        <Readout label="curvature" value={kind} />
        <Readout label="dim Aut" value={aut} />
        <Readout label="rational points" value={rational} />
        <Readout label="dim 𝓜_g" value={3 * g - 3 + aut} />
      </Row>
    </WidgetFrame>
  )
}

/**
 * The canonical map, genus by genus: degree 2g-2 into P^{g-1}, a double cover
 * of a rational normal curve in the hyperelliptic case and a closed embedding
 * otherwise, with the complete-intersection descriptions for g = 3, 4, 5.
 */
export function CanonicalMapWidget() {
  const [g, setG] = useState(3)
  const [hyper, setHyper] = useState(false)

  const target = g - 1
  const deg = 2 * g - 2
  const description = hyper
    ? `a double cover of a rational normal curve of degree ${g - 1} in P^${target}`
    : g === 2
      ? 'a double cover of P¹ — every genus 2 curve is hyperelliptic'
      : g === 3
        ? 'a plane quartic in P²'
        : g === 4
          ? 'a (2,3) complete intersection in P³'
          : g === 5
            ? 'usually the intersection of 3 quadrics in P⁴'
            : `a canonical curve in P^${target}, never a complete intersection (19.8.G)`

  return (
    <WidgetFrame
      title="The canonical map, genus by genus"
      onReset={() => { setG(3); setHyper(false) }}
      caption={
        <>
          <M>{String.raw`\omega_C`}</M> has degree <M>{String.raw`2g-2`}</M> and{' '}
          <M>{String.raw`g`}</M> sections, so it maps to{' '}
          <M>{String.raw`\P^{g-1}`}</M>. Exercise 19.8.A: when{' '}
          <M>{String.raw`g > 1`}</M> and <M>{String.raw`C`}</M> is not hyperelliptic the map is a
          closed embedding — the canonical embedding. When it is hyperelliptic the map factors
          through the double cover and lands on a rational normal curve.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`g`}</M>} value={g} onChange={setG} min={2} max={8} />
        <Toggle label="hyperelliptic" value={hyper} onChange={setHyper} />
      </Row>
      {hyper ? (
        <Diagram
          cell={[130, 62]}
          nodes={[
            { id: 'C', at: [0, 0], label: 'C' },
            { id: 'P1', at: [1, 0], label: 'P¹' },
            { id: 'Pg', at: [2, 0], label: `P^${target}` },
          ]}
          arrows={[
            { from: 'C', to: 'P1', label: '|𝓛|, degree 2' },
            { from: 'P1', to: 'Pg', label: `|𝒪(${g - 1})|` },
          ]}
        />
      ) : (
        <Diagram
          cell={[150, 62]}
          nodes={[
            { id: 'C', at: [0, 0], label: 'C' },
            { id: 'Pg', at: [1, 0], label: `P^${target}` },
          ]}
          arrows={[{ from: 'C', to: 'Pg', label: `|ω_C|, degree ${deg}` }]}
        />
      )}
      <Row>
        <Readout label="deg ω_C" value={deg} />
        <Readout label="h⁰(ω_C)" value={g} />
        <Readout label="target" value={`P^${target}`} />
        <Readout label="dim 𝓜_g" value={3 * g - 3} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{description}</p>
      {hyper && (
        <p className="text-[12.5px] text-stone-500">
          Family of dimension {2 * g - 1}, inside a moduli space of dimension {3 * g - 3}.
        </p>
      )}
    </WidgetFrame>
  )
}

/**
 * §19.8: the dimension counts that produce dim M_g = 3g - 3, and the two
 * exceptional genera where the automorphism group soaks up the difference.
 */
export function ModuliDimensionWidget() {
  const [g, setG] = useState(4)
  const aut = g === 0 ? 3 : g === 1 ? 1 : 0
  const dimM = 3 * g - 3 + aut
  const known: Record<number, string> = {
    0: 'only one curve (Proposition 19.3.1)',
    1: 'classified by the j-invariant (Exercise 19.9.C)',
    2: 'six branch points on P¹, mod Aut P¹',
    3: 'plane quartics mod PGL(3) (Exercise 19.7.A)',
    4: '(2,3) complete intersections in P³ (Exercise 19.8.D)',
    5: 'three quadrics in P⁴ (Exercise 19.8.F)',
  }

  return (
    <WidgetFrame
      title="Counting moduli"
      onReset={() => setG(4)}
      caption={
        <>
          Vakil's heuristics give <M>{String.raw`\dim \mathscr{M}_0 = 0`}</M>,{' '}
          <M>{String.raw`\dim \mathscr{M}_1 = 1`}</M>, then{' '}
          <M>{String.raw`3, 6, 9, 12`}</M> — arithmetic progression with difference 3, but shifted
          in the first two entries. The uniform statement is{' '}
          <M>{String.raw`\dim \mathscr{M}_g - \dim \Aut C_g = 3g-3`}</M>, which is why in the
          language of stacks the genus 0 moduli space has dimension{' '}
          <M>{String.raw`-3`}</M> and the genus 1 one has dimension <M>{String.raw`0`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`g`}</M>} value={g} onChange={setG} min={0} max={8} />
      </Row>
      <Plot xDomain={[-0.5, 8.5]} yDomain={[-4, 22]} height={220}>
        <Axes grid xLabel="g" yLabel="dim" />
        {Array.from({ length: 9 }, (_, i) => {
          const a = i === 0 ? 3 : i === 1 ? 1 : 0
          return <Dot key={i} x={i} y={3 * i - 3 + a} r={i === g ? 5 : 3} fill={i === g ? '#7c3aed' : '#1c1917'} />
        })}
        {Array.from({ length: 9 }, (_, i) => (
          <Dot key={`s${i}`} x={i} y={3 * i - 3} r={2.5} hollow fill="#0f766e" />
        ))}
        <Note x={4.4} y={6}>hollow: 3g − 3 (the stacky count)</Note>
      </Plot>
      <Row>
        <Readout label="dim 𝓜_g" value={dimM} />
        <Readout label="dim Aut C_g" value={aut} />
        <Readout label="3g − 3" value={3 * g - 3} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{known[g] ?? 'beyond the reach of the complete-intersection method'}</p>
    </WidgetFrame>
  )
}

/* --------------------------------------------------- 19.9  curves of genus 1 */

/** Degree by degree, what a line bundle on an elliptic curve does. */
export function DegreeLadderWidget() {
  const [d, setD] = useState(3)
  const facts: Record<number, [string, string]> = {
    0: ['h⁰ = 0 or 1', 'the trivial bundle is the only one with a section; Pic⁰ is the group'],
    1: ['h⁰ = 1', 'degree 1 line bundles ↔ degree 1 points; this is the group law'],
    2: ['h⁰ = 2', 'a double cover of P¹, branched at p and the three 2-torsion points'],
    3: ['h⁰ = 3', 'a closed embedding as a plane cubic — the Weierstrass form'],
    4: ['h⁰ = 4', 'a closed embedding in P³ as the intersection of two quadrics'],
    5: ['h⁰ = 5', 'in P⁴: not a complete intersection, but a linear section of G(2,5)'],
  }
  const [h0, what] = facts[d] ?? [`h⁰ = ${d}`, 'the pattern continues, less pleasantly']

  return (
    <WidgetFrame
      title="Climbing the degrees on an elliptic curve"
      onReset={() => setD(3)}
      caption={
        <>
          On a genus 1 curve <M>{String.raw`\deg\omega_C = 0`}</M> and{' '}
          <M>{String.raw`h^0(\omega_C) = 1`}</M>, so <M>{String.raw`\omega_C \iso \sO_C`}</M>, and
          Riemann–Roch collapses to <M>{String.raw`h^0(\sL) = \deg \sL`}</M> as soon as the degree
          is positive. §19.9 is exactly the walk up this ladder.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`\deg\sL`}</M>} value={d} onChange={setD} min={0} max={6} />
        <Readout label="h⁰" value={h0} />
        <Readout label="2g = 2" value={d >= 2 ? 'base-point-free' : '—'} />
        <Readout label="2g+1 = 3" value={d >= 3 ? 'very ample' : '—'} />
      </Row>
      <p className="text-[13px] text-stone-700">{what}</p>
      <NumberLine
        points={[0, 1, 2, 3, 4, 5, 6].map((k) => ({
          at: 0.04 + k * 0.155,
          label: String(k),
          kind: k === d ? 'generic' : 'closed',
        }))}
        label={<>degree</>}
      />
    </WidgetFrame>
  )
}

/**
 * Figure 19.4: an elliptic curve as a double cover of P^1, branched at p and
 * the three nonzero 2-torsion points.
 */
export function EllipticDoubleCoverWidget() {
  const [q1, setQ1] = useState(-1.3)
  const [q2, setQ2] = useState(-0.1)
  const [q3, setQ3] = useState(1.4)
  const [x, setX] = useState(0.6)

  const f = (s: number) => (s - q1) * (s - q2) * (s - q3)
  const val = f(x)
  const fiber = val > 1e-9 ? 2 : Math.abs(val) <= 1e-9 ? 1 : 0

  return (
    <WidgetFrame
      title="An elliptic curve double covering P¹ (Figure 19.4)"
      onReset={() => { setQ1(-1.3); setQ2(-0.1); setQ3(1.4); setX(0.6) }}
      caption={
        <>
          Place <M>{String.raw`p`}</M> at <M>{String.raw`\infty`}</M> and the three other branch
          points at <M>{String.raw`q_1,q_2,q_3`}</M>. Exercise 19.9.A: those three are precisely the
          nonzero 2-torsion points of the group law, since{' '}
          <M>{String.raw`\sO(2q) \iso \sO(2p)`}</M> while{' '}
          <M>{String.raw`\sO(q) \not\iso \sO(p)`}</M>. Move the vertical line and watch the fibre
          drop from two points to one exactly over a branch point.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`q_1`}</M>} value={q1} onChange={setQ1} min={-2} max={2} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`q_2`}</M>} value={q2} onChange={setQ2} min={-2} max={2} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`q_3`}</M>} value={q3} onChange={setQ3} min={-2} max={2} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`x`}</M>} value={x} onChange={setX} min={-2.4} max={2.4} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.4, 2.4]} height={250}>
        <Axes />
        <Curve f={(s) => Math.sqrt(f(s))} samples={900} />
        <Curve f={(s) => -Math.sqrt(f(s))} samples={900} />
        <Seg from={[x, -2.3]} to={[x, 2.3]} stroke="#0f766e" dash="4 3" />
        {val >= 0 && <Dot x={x} y={Math.sqrt(val)} r={4} fill="#7c3aed" />}
        {val > 0 && <Dot x={x} y={-Math.sqrt(val)} r={4} fill="#7c3aed" />}
        {[q1, q2, q3].map((q, i) => <Dot key={i} x={q} y={0} r={3.6} fill="#dc2626" label={`q${i + 1}`} />)}
      </Plot>
      <Row>
        <Readout label="points above x" value={fiber} />
        <Readout label="branch points" value="q₁, q₂, q₃ and p = ∞" />
        <Readout label="2g + 2" value="4 ✓" />
      </Row>
    </WidgetFrame>
  )
}

/** §19.9.7: the six values of the cross-ratio, and the j-invariant that fuses them. */
export function CrossRatioWidget() {
  const [lam, setLam] = useState(2)
  const six = [lam, 1 / lam, 1 - lam, 1 / (1 - lam), (lam - 1) / lam, lam / (lam - 1)]
  const names = ['λ', '1/λ', '1 − λ', '1/(1 − λ)', '(λ − 1)/λ', 'λ/(λ − 1)']
  const j = (l: number) => (256 * Math.pow(l * l - l + 1, 3)) / (l * l * (l - 1) * (l - 1))
  const jp = (l: number) =>
    (2 * l ** 6 - 6 * l ** 5 + 9 * l ** 4 - 8 * l ** 3 + 9 * l ** 2 - 6 * l + 2) /
    (l * l * (l - 1) * (l - 1))

  return (
    <WidgetFrame
      title="Six λ's, one j"
      onReset={() => setLam(2)}
      caption={
        <>
          The three unmarked branch points can be ordered in{' '}
          <M>{String.raw`3! = 6`}</M> ways, so <M>{String.raw`\lambda`}</M> is only defined up to
          the <M>{String.raw`S_3`}</M>-action shown here. Any symmetric function of the six values
          would do as an invariant; the sum is <M>{String.raw`3`}</M> and the product is{' '}
          <M>{String.raw`1`}</M>, so Vakil takes the sum of the <em>squares</em>, getting{' '}
          <M>{String.raw`j'`}</M>, and <M>{String.raw`2j/2^8 - j' = 3`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\lambda`}</M>} value={lam} onChange={setLam} min={-4} max={5} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[12.5px] sm:grid-cols-3">
        {six.map((v, i) => (
          <span key={names[i]} className="flex justify-between rounded bg-white px-2 py-0.5 ring-1 ring-stone-200">
            <span className="text-stone-500">{names[i]}</span>
            <span className="font-mono">{fmt(v, 3)}</span>
          </span>
        ))}
      </div>
      <Row>
        <Readout label="sum" value={fmt(six.reduce((a, b) => a + b, 0), 4)} />
        <Readout label="product" value={fmt(six.reduce((a, b) => a * b, 1), 4)} />
        <Readout label="sum of squares = j′" value={fmt(six.reduce((a, b) => a + b * b, 0), 3)} />
        <Readout label="j′ (formula)" value={fmt(jp(lam), 3)} />
        <Readout label="j = 2⁸(λ²−λ+1)³/λ²(λ−1)²" value={fmt(j(lam), 1)} />
        <Readout label="2j/2⁸ − j′" value={fmt(2 * (j(lam) / 256) - jp(lam), 4)} />
      </Row>
    </WidgetFrame>
  )
}

/** The j-line as a degree 6 cover of the λ-line. */
export function JLineWidget() {
  const [lam, setLam] = useState(2)
  const j = (l: number) => (256 * Math.pow(l * l - l + 1, 3)) / (l * l * (l - 1) * (l - 1))
  const six = [lam, 1 / lam, 1 - lam, 1 / (1 - lam), (lam - 1) / lam, lam / (lam - 1)]

  return (
    <WidgetFrame
      title="j as a degree 6 map from the λ-line"
      onReset={() => setLam(2)}
      caption={
        <>
          The graph of <M>{String.raw`j(\lambda)`}</M> meets a generic horizontal line in six
          points, and those six points are exactly the <M>{String.raw`S_3`}</M>-orbit of{' '}
          <M>{String.raw`\lambda`}</M>. The two visible critical values{' '}
          <M>{String.raw`j = 0`}</M> (at <M>{String.raw`\lambda`}</M> a primitive sixth root of
          unity) and <M>{String.raw`j = 1728`}</M> (at{' '}
          <M>{String.raw`\lambda = -1, 2, 1/2`}</M>) are where the orbit degenerates — those are the
          elliptic curves with extra automorphisms of Exercise 19.10.E.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\lambda`}</M>} value={lam} onChange={setLam} min={-3} max={4} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-3, 4]} yDomain={[-500, 4000]} height={250}>
        <Axes ticks={false} xLabel="λ" yLabel="j" />
        <Curve f={j} samples={2000} />
        <Seg from={[-3, j(lam)]} to={[4, j(lam)]} stroke="#0f766e" dash="4 3" />
        {six.filter((v) => Number.isFinite(v) && v > -3 && v < 4).map((v, i) => (
          <Dot key={i} x={v} y={j(lam)} r={3.6} fill="#7c3aed" />
        ))}
        <Seg from={[-3, 1728]} to={[4, 1728]} stroke="#d6d3d1" />
        <Note x={-2.9} y={1830}>j = 1728</Note>
      </Plot>
      <Row>
        <Readout label="j(λ)" value={fmt(j(lam), 1)} />
        <Readout label="preimages shown" value={six.filter((v) => Number.isFinite(v) && v > -3 && v < 4).length} />
        <Readout label="degree of j" value="6" />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------ Weierstrass pictures */

const disc = (a: number, b: number) => 4 * a ** 3 + 27 * b ** 2

/** Figure 19.5: the Weierstrass normal form, with its flex at infinity. */
export function WeierstrassWidget() {
  const [a, setA] = useState(-1)
  const [b, setB] = useState(0.3)
  const D = disc(a, b)

  return (
    <WidgetFrame
      title="The Weierstrass normal form (Figure 19.5)"
      onReset={() => { setA(-1); setB(0.3) }}
      caption={
        <>
          <M>{String.raw`\sO(3p)`}</M> has three sections, so <M>{String.raw`E`}</M> becomes a
          plane cubic; put <M>{String.raw`p`}</M> at <M>{String.raw`[0,1,0]`}</M> and its flex line
          at <M>{String.raw`z=0`}</M> and the ten coefficients collapse, one normalisation at a
          time, to <M>{String.raw`y^2z = x^3 + axz^2 + bz^3`}</M>. The curve is regular exactly when{' '}
          <M>{String.raw`4a^3 + 27b^2 \neq 0`}</M>; drag <M>{String.raw`a`}</M> and{' '}
          <M>{String.raw`b`}</M> onto that locus and watch a node or cusp appear (Exercises 19.10.F
          and 19.10.G).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={2} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-2} max={2} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-3, 3]} height={250}>
        <Axes />
        <Curve f={(x) => Math.sqrt(x ** 3 + a * x + b)} samples={1200} />
        <Curve f={(x) => -Math.sqrt(x ** 3 + a * x + b)} samples={1200} />
        <Seg from={[-2.5, 2.85]} to={[2.5, 2.85]} stroke="#a8a29e" dash="5 4" />
        <Note x={-2.5} y={2.55}>the line at infinity z = 0 — it meets E only at p, to order 3</Note>
      </Plot>
      <Row>
        <Readout label="4a³ + 27b²" value={fmt(D, 3)} />
        <Readout label="regular?" value={Math.abs(D) < 1e-6 ? 'no — singular' : 'yes'} />
        <Readout label="j(a,b) = 2⁸3³a³/(4a³+27b²)" value={Math.abs(D) < 1e-6 ? '∞' : fmt((6912 * a ** 3) / D, 1)} />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 19.6: projecting the Weierstrass cubic from p recovers the double cover. */
export function ProjectionWidget() {
  const [a, setA] = useState(-1)
  const [b, setB] = useState(0.3)
  const [x, setX] = useState(0.9)
  const v = x ** 3 + a * x + b

  return (
    <WidgetFrame
      title="From the cubic to the double cover (Figure 19.6)"
      onReset={() => { setA(-1); setB(0.3); setX(0.9) }}
      caption={
        <>
          Projection from <M>{String.raw`p = [0,1,0]`}</M> is{' '}
          <M>{String.raw`[x,y,z] \dashrightarrow [x,z]`}</M> — vertical projection, once you set{' '}
          <M>{String.raw`z=1`}</M>. Every vertical line meets the cubic at{' '}
          <M>{String.raw`p`}</M> and two more points, so the map is 2-to-1. The rational map is
          resolved by regarding <M>{String.raw`x`}</M> and <M>{String.raw`z`}</M> as sections of{' '}
          <M>{String.raw`\sL(-p) = \sO(2p)`}</M>, where they generate a base-point-free series.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={2} step={0.01} format={(v2) => v2.toFixed(2)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-2} max={2} step={0.01} format={(v2) => v2.toFixed(2)} />
        <Slider label={<M>{String.raw`x`}</M>} value={x} onChange={setX} min={-2.4} max={2.4} step={0.01} format={(v2) => v2.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-3.4, 3]} height={260}>
        <Curve f={(s) => Math.sqrt(s ** 3 + a * s + b)} samples={1200} />
        <Curve f={(s) => -Math.sqrt(s ** 3 + a * s + b)} samples={1200} />
        <Seg from={[x, -2.6]} to={[x, 2.8]} stroke="#0f766e" dash="4 3" />
        {v >= 0 && <Dot x={x} y={Math.sqrt(v)} r={4} fill="#7c3aed" />}
        {v > 0 && <Dot x={x} y={-Math.sqrt(v)} r={4} fill="#7c3aed" />}
        <Seg from={[-2.4, -3]} to={[2.4, -3]} stroke="#1c1917" />
        <Dot x={x} y={-3} r={3.6} fill="#0f766e" />
        <Note x={-2.5} y={-2.75}>the target P¹, coordinate x</Note>
      </Plot>
      <Row>
        <Readout label="fibre size" value={v > 1e-9 ? 2 : Math.abs(v) <= 1e-9 ? 1 : 0} />
        <Readout label="ramified where" value="x³ + ax + b = 0, and at p" />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 19.7: the chord-and-tangent group law. */
export function GroupLawWidget() {
  const [a, setA] = useState(-1.2)
  const [b, setB] = useState(0.5)
  const [xq, setXq] = useState(-1.0)
  const [xr, setXr] = useState(1.3)
  const [signQ, setSignQ] = useState(true)
  const [signR, setSignR] = useState(true)

  const F = (x: number) => x ** 3 + a * x + b
  const okQ = F(xq) >= 0, okR = F(xr) >= 0
  const yq = (signQ ? 1 : -1) * Math.sqrt(Math.max(0, F(xq)))
  const yr = (signR ? 1 : -1) * Math.sqrt(Math.max(0, F(xr)))

  let lam: number
  if (Math.abs(xq - xr) < 1e-6 && Math.abs(yq - yr) < 1e-6) lam = (3 * xq * xq + a) / (2 * yq)
  else lam = (yr - yq) / (xr - xq)
  const xs = lam * lam - xq - xr
  const ys = lam * (xs - xq) + yq // this is s = the third intersection
  const sum: P2 = [xs, -ys]

  return (
    <WidgetFrame
      title="The group law, geometrically (Figure 19.7)"
      onReset={() => { setA(-1.2); setB(0.5); setXq(-1.0); setXr(1.3); setSignQ(true); setSignR(true) }}
      caption={
        <>
          A line meets <M>{String.raw`E`}</M> at <M>{String.raw`p_1,p_2,p_3`}</M> exactly when{' '}
          <M>{String.raw`\sO(p_1+p_2+p_3) \iso \sO(3p)`}</M>, i.e. exactly when{' '}
          <M>{String.raw`p_1+p_2+p_3 = 0`}</M> in the group. So: join{' '}
          <M>{String.raw`q`}</M> to <M>{String.raw`r`}</M>, get{' '}
          <M>{String.raw`s`}</M>, then join <M>{String.raw`s`}</M> to{' '}
          <M>{String.raw`p = [0,1,0]`}</M> — a vertical line — to land on{' '}
          <M>{String.raw`-s = q+r`}</M>. Associativity comes for free, because we defined the group
          as <M>{String.raw`\Pic^0 E`}</M> first.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-2} max={2} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`x_q`}</M>} value={xq} onChange={setXq} min={-2.4} max={2.4} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="q on upper branch" value={signQ} onChange={setSignQ} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`x_r`}</M>} value={xr} onChange={setXr} min={-2.4} max={2.4} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="r on upper branch" value={signR} onChange={setSignR} />
      </Row>
      <Plot xDomain={[-2.8, 2.8]} yDomain={[-3.4, 3.4]} height={280}>
        <Axes />
        <Curve f={(x) => Math.sqrt(F(x))} samples={1400} />
        <Curve f={(x) => -Math.sqrt(F(x))} samples={1400} />
        {okQ && okR && Number.isFinite(lam) && (
          <>
            <Seg from={[-2.8, yq + lam * (-2.8 - xq)]} to={[2.8, yq + lam * (2.8 - xq)]} stroke="#0f766e" />
            <Seg from={[xs, ys]} to={[xs, -ys]} stroke="#7c3aed" dash="4 3" />
            <Dot x={xs} y={ys} r={4} fill="#0f766e" label="s" />
            <Dot x={sum[0]} y={sum[1]} r={4.5} fill="#7c3aed" label="q + r" />
          </>
        )}
        {okQ && <Dot x={xq} y={yq} r={4} label="q" />}
        {okR && <Dot x={xr} y={yr} r={4} label="r" />}
      </Plot>
      <Row>
        <Readout label="q" value={okQ ? `(${fmt(xq)}, ${fmt(yq)})` : 'off the real curve'} />
        <Readout label="r" value={okR ? `(${fmt(xr)}, ${fmt(yr)})` : 'off the real curve'} />
        <Readout label="q + r" value={okQ && okR ? `(${fmt(sum[0])}, ${fmt(sum[1])})` : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------- 19.10.7-19.10.9  Poncelet games */

/** Figure 19.8: Poncelet's Porism for two circles. */
export function PonceletWidget() {
  const [rIn, setRIn] = useState(0.42)
  const [dx, setDx] = useState(0.12)
  const [start, setStart] = useState(0.6)
  const [n, setN] = useState(7)
  const [running, setRunning] = useState(false)
  const [t] = useTicker(running, 0.35)

  const theta = running ? start + t : start
  const R = 1
  const C: P2 = [dx, 0]

  const pts: P2[] = []
  let cur: P2 = [R * Math.cos(theta), R * Math.sin(theta)]
  pts.push(cur)
  for (let i = 0; i < n; i++) {
    const vx = C[0] - cur[0], vy = C[1] - cur[1]
    const D = Math.hypot(vx, vy)
    if (!(D > rIn)) break
    const al = Math.asin(Math.min(1, rIn / D))
    // rotate the direction towards the centre by +alpha to get a tangent direction
    const ux = vx / D, uy = vy / D
    const dxx = ux * Math.cos(al) - uy * Math.sin(al)
    const dyy = ux * Math.sin(al) + uy * Math.cos(al)
    const tt = -2 * (cur[0] * dxx + cur[1] * dyy)
    const nxt: P2 = [cur[0] + tt * dxx, cur[1] + tt * dyy]
    pts.push(nxt)
    cur = nxt
  }
  const closed = pts.length > 1 ? Math.hypot(pts[pts.length - 1][0] - pts[0][0], pts[pts.length - 1][1] - pts[0][1]) : NaN

  return (
    <WidgetFrame
      title="Poncelet's Porism (Figure 19.8)"
      onReset={() => { setRIn(0.42); setDx(0.12); setStart(0.6); setN(7); setRunning(false) }}
      caption={
        <>
          Tune <M>{String.raw`r`}</M> and the offset until the chain closes up after{' '}
          <M>{String.raw`n`}</M> steps, then press play: the chain stays closed from{' '}
          <em>every</em> starting point. That is the porism. Exercise 19.10.J explains it: the pair
          of conics is the shadow of a genus 1 curve <M>{String.raw`E = Q \cap K`}</M> on a quadric
          surface, and the step map is <M>{String.raw`F = G \circ H`}</M>, a translation on{' '}
          <M>{String.raw`E`}</M> — and a translation is periodic at one point exactly when it is
          periodic everywhere.
        </>
      }
    >
      <Row>
        <Slider label="inner radius" value={rIn} onChange={setRIn} min={0.1} max={0.85} step={0.005} format={(v) => v.toFixed(3)} />
        <Slider label="offset" value={dx} onChange={setDx} min={-0.35} max={0.35} step={0.005} format={(v) => v.toFixed(3)} />
      </Row>
      <Row>
        <Slider label="start" value={start} onChange={setStart} min={0} max={6.28} step={0.01} format={(v) => v.toFixed(2)} />
        <Stepper label="steps n" value={n} onChange={setN} min={2} max={16} />
        <PlayPause running={running} onChange={setRunning} />
      </Row>
      <Plot xDomain={[-1.35, 1.35]} yDomain={[-1.25, 1.25]} height={280}>
        <ParamCurve x={(s) => Math.cos(s)} y={(s) => Math.sin(s)} t0={0} t1={2 * Math.PI} closed stroke="#1c1917" />
        <ParamCurve x={(s) => C[0] + rIn * Math.cos(s)} y={(s) => C[1] + rIn * Math.sin(s)} t0={0} t1={2 * Math.PI} closed stroke="#1c1917" />
        {pts.slice(0, -1).map((q, i) => <Seg key={i} from={q} to={pts[i + 1]} stroke="#7c3aed" width={1.3} />)}
        {pts.map((q, i) => <Dot key={`d${i}`} x={q[0]} y={q[1]} r={i === 0 ? 4.2 : 3} fill={i === 0 ? '#dc2626' : '#1c1917'} />)}
      </Plot>
      <Row>
        <Readout label="closing error |pₙ − p₀|" value={fmt(closed, 4)} />
        <Readout label="closed?" value={closed < 0.01 ? 'yes' : 'not yet'} />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 19.9: the map F = G ∘ H on an ellipse in the plane (Exercise 19.10.I). */
export function EllipseOrbitWidget() {
  const [A, setA] = useState(1.5)
  const [B, setB] = useState(0.95)
  const [phi, setPhi] = useState(0.55)
  const [n, setN] = useState(3)
  const [th0, setTh0] = useState(0.9)

  const c = Math.cos(phi), s = Math.sin(phi)
  // rotated ellipse  a x^2 + b xy + c2 y^2 = 1
  const ca = (c * c) / (A * A) + (s * s) / (B * B)
  const cb = 2 * c * s * (1 / (A * A) - 1 / (B * B))
  const cc = (s * s) / (A * A) + (c * c) / (B * B)
  const G = (q: P2): P2 => [q[0], -(cb * q[0]) / cc - q[1]]
  const H = (q: P2): P2 => [-(cb * q[1]) / ca - q[0], q[1]]

  const start: P2 = [A * Math.cos(th0) * c - B * Math.sin(th0) * s, A * Math.cos(th0) * s + B * Math.sin(th0) * c]
  const orbit: P2[] = [start]
  const mids: P2[] = []
  let q = start
  for (let i = 0; i < n; i++) {
    const h = H(q)
    mids.push(h)
    const gq = G(h)
    orbit.push(gq)
    q = gq
  }
  const err = Math.hypot(orbit[orbit.length - 1][0] - start[0], orbit[orbit.length - 1][1] - start[1])

  return (
    <WidgetFrame
      title="F = G ∘ H on an ellipse (Figure 19.9)"
      onReset={() => { setA(1.5); setB(0.95); setPhi(0.55); setN(3); setTh0(0.9) }}
      caption={
        <>
          <M>{String.raw`H`}</M> slides horizontally to the other point with the same{' '}
          <M>{String.raw`y`}</M>; <M>{String.raw`G`}</M> slides vertically to the other point with
          the same <M>{String.raw`x`}</M>. Both are involutions of the conic, so{' '}
          <M>{String.raw`F = G \circ H`}</M> is “translation by a fixed amount” — the sums of roots
          of the two quadratics are linear in the other coordinate, which is why the formulas are so
          simple. Tune the ellipse until the staircase closes.
        </>
      }
    >
      <Row>
        <Slider label="semi-axis A" value={A} onChange={setA} min={0.8} max={2} step={0.005} format={(v) => v.toFixed(3)} />
        <Slider label="semi-axis B" value={B} onChange={setB} min={0.4} max={2} step={0.005} format={(v) => v.toFixed(3)} />
      </Row>
      <Row>
        <Slider label="tilt φ" value={phi} onChange={setPhi} min={0} max={1.5} step={0.005} format={(v) => v.toFixed(3)} />
        <Slider label="start" value={th0} onChange={setTh0} min={0} max={6.28} step={0.01} format={(v) => v.toFixed(2)} />
        <Stepper label="steps n" value={n} onChange={setN} min={1} max={12} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2, 2]} height={270}>
        <Axes />
        <ParamCurve
          x={(u) => A * Math.cos(u) * c - B * Math.sin(u) * s}
          y={(u) => A * Math.cos(u) * s + B * Math.sin(u) * c}
          t0={0} t1={2 * Math.PI} closed stroke="#78716c"
        />
        {orbit.slice(0, -1).map((p0, i) => (
          <g key={i}>
            <Seg from={p0} to={mids[i]} stroke="#0f766e" width={1.2} />
            <Seg from={mids[i]} to={orbit[i + 1]} stroke="#7c3aed" width={1.2} />
          </g>
        ))}
        {orbit.map((p0, i) => <Dot key={`p${i}`} x={p0[0]} y={p0[1]} r={i === 0 ? 4.2 : 3.2} fill={i === 0 ? '#dc2626' : '#1c1917'} label={`p${i}`} />)}
      </Plot>
      <Row>
        <Readout label="|Fⁿ(p₀) − p₀|" value={fmt(err, 4)} />
        <Readout label="closed?" value={err < 0.01 ? 'yes — and then for every start' : 'not yet'} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------- 19.11  counterexamples using elliptic curves */

/**
 * §19.11.4-19.11.8: iterate a point under the group law and watch a torsion
 * point close up while a non-torsion point wanders forever.
 */
export function TorsionWidget() {
  const [alpha, setAlpha] = useState(0.2)
  const [beta, setBeta] = useState(0.35)
  const [n, setN] = useState(9)
  const [torsion, setTorsion] = useState(false)

  // Work on the complex model E = C / <1, tau> in the standard fundamental domain.
  const tau: P2 = [0.25, 1.05]
  const gen: P2 = torsion ? [1 / 5, 2 / 7] : [alpha, beta]
  const pts: P2[] = []
  for (let k = 1; k <= n; k++) {
    let u = (k * gen[0]) % 1, v = (k * gen[1]) % 1
    if (u < 0) u += 1
    if (v < 0) v += 1
    pts.push([u + v * tau[0], v * tau[1]])
  }
  const back = pts.some((_, i) => i > 0 && Math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1]) < 0.01)

  return (
    <WidgetFrame
      title="Torsion or not"
      onReset={() => { setAlpha(0.2); setBeta(0.35); setN(9); setTorsion(false) }}
      caption={
        <>
          Proposition 19.11.6: <M>{String.raw`[n]`}</M> has positive degree, so there are only
          finitely many <M>{String.raw`n`}</M>-torsion points for each{' '}
          <M>{String.raw`n`}</M> — hence only countably many torsion points in total. Over an
          uncountable field there are uncountably many closed points, so a non-torsion point exists
          (Corollary 19.11.7). Every counterexample in §19.11 is built by feeding one such point
          into a construction.
        </>
      }
    >
      <Row>
        <Toggle label="use a torsion point (rational coordinates)" value={torsion} onChange={setTorsion} />
        <Stepper label="multiples" value={n} onChange={setN} min={1} max={40} />
      </Row>
      {!torsion && (
        <Row>
          <Slider label="Re" value={alpha} onChange={setAlpha} min={0} max={1} step={0.0001} format={(v) => v.toFixed(4)} />
          <Slider label="Im" value={beta} onChange={setBeta} min={0} max={1} step={0.0001} format={(v) => v.toFixed(4)} />
        </Row>
      )}
      <Plot xDomain={[-0.15, 1.45]} yDomain={[-0.15, 1.25]} height={230}>
        <Seg from={[0, 0]} to={[1, 0]} stroke="#78716c" />
        <Seg from={[0, 0]} to={[tau[0], tau[1]]} stroke="#78716c" />
        <Seg from={[1, 0]} to={[1 + tau[0], tau[1]]} stroke="#78716c" />
        <Seg from={[tau[0], tau[1]]} to={[1 + tau[0], tau[1]]} stroke="#78716c" />
        {pts.map((p0, i) => <Dot key={i} x={p0[0]} y={p0[1]} r={i === 0 ? 4.2 : 3} fill={i === 0 ? '#dc2626' : '#7c3aed'} />)}
        <Note x={-0.1} y={1.15}>E ≅ ℂ/Λ, with the multiples of one point marked</Note>
      </Plot>
      <Row>
        <Readout label="returns to the start?" value={back ? 'yes — torsion' : 'not within n steps'} />
        <Readout label="torsion points" value="countably many" />
        <Readout label="closed points over ℂ" value="uncountably many" />
      </Row>
    </WidgetFrame>
  )
}

/**
 * §19.11.10: E - p is affine, q is locally cut out by one equation, but
 * E - p - q is not a distinguished open subset -- because p - q is non-torsion.
 */
export function DistinguishedOpenWidget() {
  const [d, setD] = useState(3)
  const [tors, setTors] = useState(false)

  return (
    <WidgetFrame
      title="An affine open that is not distinguished"
      onReset={() => { setD(3); setTors(false) }}
      caption={
        <>
          If <M>{String.raw`E-p-q`}</M> were <M>{String.raw`D(f)`}</M> inside the affine scheme{' '}
          <M>{String.raw`E-p`}</M>, then <M>{String.raw`f`}</M> would be a rational function with
          divisor <M>{String.raw`d(q-p)`}</M> for some <M>{String.raw`d>0`}</M>, forcing{' '}
          <M>{String.raw`d(p-q)=0`}</M> in <M>{String.raw`\Pic^0 E`}</M>. Choose{' '}
          <M>{String.raw`q`}</M> with <M>{String.raw`q-p`}</M> non-torsion and every{' '}
          <M>{String.raw`d`}</M> fails at once.
        </>
      }
    >
      <Row>
        <Toggle label="make q − p torsion" value={tors} onChange={setTors} />
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={12} />
      </Row>
      <Diagram
        cell={[150, 66]}
        nodes={[
          { id: 'f', at: [0, 0], label: 'f on E − p' },
          { id: 'div', at: [1, 0], label: `div f = ${d}q − ${d}p` },
          { id: 'pic', at: [2, 0], label: `${d}(p − q) = 0 ?` },
        ]}
        arrows={[
          { from: 'f', to: 'div', label: 'zeros − poles' },
          { from: 'div', to: 'pic', label: 'in Pic⁰ E' },
        ]}
      />
      <Row>
        <Readout label="d(p − q) = 0?" value={tors ? (d % 5 === 0 ? 'yes (5-torsion)' : 'no') : 'no, for every d'} />
        <Readout
          label="E − p − q distinguished?"
          value={tors ? (d % 5 === 0 ? 'possible' : 'not for this d') : 'never'}
        />
      </Row>
    </WidgetFrame>
  )
}

/**
 * §19.11.13: the bigraded ring R = ⊕ H^0(E, N^m ⊗ P^n) with N of degree 0 and
 * non-torsion -- nonzero only on a half-plane plus the single corner.
 */
export function NonFinitelyGeneratedWidget() {
  const [N, setN] = useState(5)
  const cells: { m: number; n: number; on: boolean }[] = []
  for (let n = 0; n <= N; n++) for (let m = 0; m <= N; m++) cells.push({ m, n, on: n > 0 || (m === 0 && n === 0) })
  const size = 26

  return (
    <WidgetFrame
      title="Why R = ⊕ H⁰(E, 𝒩ᵐ ⊗ 𝒫ⁿ) is not finitely generated"
      onReset={() => setN(5)}
      caption={
        <>
          <M>{String.raw`\mathscr{N}`}</M> has degree 0 and is non-torsion, so{' '}
          <M>{String.raw`\mathscr{N}^m`}</M> is nontrivial of degree 0 for every{' '}
          <M>{String.raw`m > 0`}</M> and has no sections; but{' '}
          <M>{String.raw`\mathscr{N}^m \otimes \mathscr{P}^n`}</M> has positive degree as soon as{' '}
          <M>{String.raw`n>0`}</M>, so it does. Any finite set of generators uses only finitely many{' '}
          <M>{String.raw`m`}</M> in the row <M>{String.raw`n=1`}</M>, and products of things with{' '}
          <M>{String.raw`n \geq 1`}</M> land in <M>{String.raw`n \geq 2`}</M> — so the row{' '}
          <M>{String.raw`n=1`}</M> can never be filled out.
        </>
      }
    >
      <Row>
        <Slider label="grid size" value={N} onChange={setN} min={3} max={9} />
      </Row>
      <svg viewBox={`0 0 ${(N + 2) * size} ${(N + 2) * size}`} className="mx-auto block h-auto w-full" style={{ maxWidth: 320 }}>
        {cells.map(({ m, n, on }) => (
          <rect
            key={`${m}-${n}`}
            x={size * (m + 1)}
            y={size * (N - n + 0.2)}
            width={size - 3}
            height={size - 3}
            fill={on ? '#7c3aed' : '#f5f5f4'}
            stroke="#d6d3d1"
          />
        ))}
        <text x={4} y={size * (N + 0.9)} fontSize={11} fill="#57534e">n</text>
        <text x={size * (N + 1)} y={size * (N + 1.7)} fontSize={11} fill="#57534e">m</text>
      </svg>
      <Row>
        <Readout label="nonzero when" value="n > 0, or m = n = 0" />
        <Readout label="finitely generated?" value="no" />
      </Row>
    </WidgetFrame>
  )
}
