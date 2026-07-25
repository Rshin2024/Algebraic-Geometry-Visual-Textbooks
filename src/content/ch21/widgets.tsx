/**
 * Interactive machinery for Chapter 21, "Differentials".
 *
 * Everything here is a gears-level model of something the chapter asserts:
 * the Leibniz rule as a machine you feed monomials to, the Jacobian cokernel,
 * the two exact sequences as rank bookkeeping, the transition function that
 * makes Ω_{P¹} into O(−2), and the Riemann–Hurwitz ledger.
 */
import { useState } from 'react'
import {
  M, MD,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, ParamCurve, Curve, Dot, Seg, Note, NumberLine, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ §21.1 -- */

/** Why m/m² is "more natural" than its dual: it is what the ring hands you. */
export function CotangentIsNaturalWidget() {
  const [which, setWhich] = useState<'plane' | 'parab' | 'node' | 'cusp' | 'line'>('plane')
  const cfg = {
    plane: { tex: String.raw`k[x,y]`, lin: '—', dim: 2, note: 'the whole plane: no relation at all' },
    line: { tex: String.raw`k[x,y]/(x)`, lin: 'x', dim: 1, note: 'a line through the origin' },
    parab: { tex: String.raw`k[x,y]/(y-x^2)`, lin: 'y', dim: 1, note: 'smooth at the origin' },
    node: { tex: String.raw`k[x,y]/(y^2-x^3-x^2)`, lin: '0', dim: 2, note: 'nodal: the relation has no linear term' },
    cusp: { tex: String.raw`k[x,y]/(y^2-x^3)`, lin: '0', dim: 2, note: 'cuspidal: the relation has no linear term' },
  }[which]
  return (
    <WidgetFrame
      title="m/m² is what the functions give you"
      onReset={() => setWhich('plane')}
      caption={
        <>
          The ring hands you <M>{String.raw`\fm/\fm^2`}</M> directly: take a function vanishing at
          the point and throw away everything of order two. Only afterwards do you dualise to get a
          tangent space. That asymmetry is exactly why the book builds the <em>cotangent</em> sheaf
          first and defines the tangent sheaf as its dual.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'plane', label: 'plane' },
            { value: 'line', label: 'line' },
            { value: 'parab', label: 'parabola' },
            { value: 'node', label: 'node' },
            { value: 'cusp', label: 'cusp' },
          ]}
        />
      </Row>
      <MD>{String.raw`A = ${cfg.tex}, \qquad \fm = (x,y)`}</MD>
      <Row>
        <Readout label="linear part of the relation" value={cfg.lin} />
        <Readout label="dim m/m²" value={cfg.dim} />
        <Readout label="dim (m/m²)^∨" value={cfg.dim} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">{cfg.note}</p>
    </WidgetFrame>
  )
}

/** Figure 21.1 made movable: the relative tangent space is tangent to the fibre. */
export function RelativeTangentWidget() {
  const [a, setA] = useState(0.4)
  const [h, setH] = useState(0.55)
  const [showFull, setShowFull] = useState(true)

  // "Total space" X drawn as a band of vertical fibres over the base Y.
  const lo = (x: number) => -1.1 + 0.25 * Math.sin(1.7 * x)
  const hi = (x: number) => 1.3 + 0.35 * Math.cos(1.1 * x + 0.6)
  const py = lo(a) + h * (hi(a) - lo(a))

  const fibres = [-2, -1.4, -0.8, -0.2, 0.4, 1, 1.6, 2.2]

  return (
    <WidgetFrame
      title="Relative tangent space of π: X → Y"
      onReset={() => { setA(0.4); setH(0.55); setShowFull(true) }}
      caption={
        <>
          The violet arrow is the <em>relative</em> (vertical) tangent vector at{' '}
          <M>{String.raw`p`}</M>: it is tangent to the fibre{' '}
          <M>{String.raw`\pi^{-1}(\pi(p))`}</M>, and it dies under{' '}
          <M>{String.raw`d\pi`}</M>. The grey arrow is a tangent vector of the total space that does
          not: it pushes forward to a nonzero tangent vector of <M>{String.raw`Y`}</M>. Sliding{' '}
          <M>{String.raw`p`}</M> shows these vertical lines fitting together into a bundle — the
          relative tangent bundle, whose dual is <M>{String.raw`\Omega_{X/Y}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span>base point <M>{String.raw`\pi(p)`}</M></span>} value={a} onChange={setA} min={-2} max={2.4} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<span>height of <M>{String.raw`p`}</M> in its fibre</span>} value={h} onChange={setH} min={0.05} max={0.95} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="show a non-vertical tangent vector" value={showFull} onChange={setShowFull} />
      </Row>
      <Plot xDomain={[-2.6, 3]} yDomain={[-3.2, 2.2]} height={300}>
        {/* the total space, as a stack of fibres */}
        {fibres.map((x) => (
          <Seg key={x} from={[x, lo(x)]} to={[x, hi(x)]} stroke="#d6d3d1" width={6} />
        ))}
        <Curve f={hi} stroke="#78716c" width={1.4} />
        <Curve f={lo} stroke="#78716c" width={1.4} />
        {/* the marked fibre */}
        <Seg from={[a, lo(a)]} to={[a, hi(a)]} stroke="#a78bfa" width={3} />
        {/* the base */}
        <Seg from={[-2.5, -2.6]} to={[2.9, -2.6]} stroke="#44403c" width={1.6} />
        <Dot x={a} y={-2.6} r={3.5} />
        <Note x={2.5} y={-2.35}>Y</Note>
        <Note x={2.5} y={1.6}>X</Note>
        <Note x={a + 0.08} y={-3.0}>π(p)</Note>
        <Seg from={[a, lo(a) - 0.15]} to={[a, -2.45]} stroke="#a8a29e" width={1} dash="3 3" arrow />
        {/* tangent vectors at p */}
        <Dot x={a} y={py} r={4} />
        <Note x={a + 0.12} y={py + 0.12}>p</Note>
        <Seg from={[a, py]} to={[a, py + 0.85]} stroke="#7c3aed" width={2.4} arrow />
        {showFull && <Seg from={[a, py]} to={[a + 0.8, py + 0.35]} stroke="#78716c" width={2} arrow />}
        {showFull && <Seg from={[a, -2.6]} to={[a + 0.8, -2.6]} stroke="#78716c" width={2} arrow />}
      </Plot>
      <Row>
        <Readout label="dπ(violet)" value="0" />
        <Readout label="dπ(grey)" value="≠ 0" />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §21.2 -- */

/** The three rules (i)–(iii), run as a machine on a monomial. */
export function LeibnizMachineWidget() {
  const [c, setC] = useState(3)
  const [i, setI] = useState(1)
  const [j, setJ] = useState(2)
  const [base, setBase] = useState<'k' | 'kx' | 'ky'>('k')

  const mono = (a: number, b: number) => {
    const px = a === 0 ? '' : a === 1 ? 'x' : `x^{${a}}`
    const py = b === 0 ? '' : b === 1 ? 'y' : `y^{${b}}`
    return px + py === '' ? '1' : px + py
  }
  const dxTerm = base === 'kx' || i === 0 ? null : `${c * i === 1 ? '' : c * i}${mono(i - 1, j)}\\,dx`
  const dyTerm = base === 'ky' || j === 0 ? null : `${c * j === 1 ? '' : c * j}${mono(i, j - 1)}\\,dy`
  const rhs = [dxTerm, dyTerm].filter(Boolean).join(' + ') || '0'
  const baseTex = { k: 'k', kx: 'k[x]', ky: 'k[y]' }[base]

  return (
    <WidgetFrame
      title="d, applied by hand"
      onReset={() => { setC(3); setI(1); setJ(2); setBase('k') }}
      caption={
        <>
          Rule (i) makes <M>{String.raw`d`}</M> additive, rule (ii) is the Leibniz rule, and rule
          (iii) kills everything pulled back from the base. Switching the base ring from{' '}
          <M>{String.raw`k`}</M> to <M>{String.raw`k[x]`}</M> is exactly rule (iii) firing:{' '}
          <M>{String.raw`dx`}</M> becomes <M>{String.raw`0`}</M> and the answer collapses. That is
          Example 21.2.5 in miniature.
        </>
      }
    >
      <Row>
        <Choice
          label={<span><M>{String.raw`B = `}</M></span>}
          value={base}
          onChange={setBase}
          options={[
            { value: 'k', label: 'k' },
            { value: 'kx', label: 'k[x]' },
            { value: 'ky', label: 'k[y]' },
          ]}
        />
        <Stepper label="coefficient" value={c} onChange={setC} min={1} max={9} />
        <Stepper label={<span>exponent of <M>{String.raw`x`}</M></span>} value={i} onChange={setI} min={0} max={5} />
        <Stepper label={<span>exponent of <M>{String.raw`y`}</M></span>} value={j} onChange={setJ} min={0} max={5} />
      </Row>
      <MD>{String.raw`A = k[x,y], \quad B = ${baseTex} \qquad d\bigl(${c === 1 ? '' : c}${mono(i, j)}\bigr) = ${rhs}`}</MD>
      <Row>
        <Readout label="dx" value={base === 'kx' ? '0' : 'free'} />
        <Readout label="dy" value={base === 'ky' ? '0' : 'free'} />
        <Readout label="rank of Ω_{A/B}" value={base === 'k' ? 2 : 1} />
      </Row>
    </WidgetFrame>
  )
}

/** §21.2.7: where dx vanishes on y² = x³ − x. */
export function PlaneCurveDifferentialWidget() {
  const [branch, setBranch] = useState<'oval' | 'inf'>('oval')
  const [s, setS] = useState(0.5)
  const [upper, setUpper] = useState(true)

  const x = branch === 'oval' ? -1 + s : 1 + 1.35 * s
  const rad = Math.max(0, x * x * x - x)
  const y = (upper ? 1 : -1) * Math.sqrt(rad)
  const twoY = 2 * y
  const disc = 3 * x * x - 1
  const gen = Math.abs(twoY) > 1e-6 ? 'dx' : 'dy'

  const half = (sgn: number, t0: number, t1: number) => ({
    x: (t: number) => t0 + (t1 - t0) * t,
    y: (t: number) => sgn * Math.sqrt(Math.max(0, (t0 + (t1 - t0) * t) ** 3 - (t0 + (t1 - t0) * t))),
  })
  const oU = half(1, -1, 0), oL = half(-1, -1, 0)
  const iU = half(1, 1, 2.4), iL = half(-1, 1, 2.4)

  return (
    <WidgetFrame
      title="dx and dy on y² = x³ − x"
      onReset={() => { setBranch('oval'); setS(0.5); setUpper(true) }}
      caption={
        <>
          The single relation is <M>{String.raw`2y\,dy = (3x^2-1)\,dx`}</M>. Wherever{' '}
          <M>{String.raw`2y \ne 0`}</M> you can solve for <M>{String.raw`dy`}</M>, so{' '}
          <M>{String.raw`dx`}</M> generates; wherever <M>{String.raw`3x^2-1 \ne 0`}</M> you can
          solve for <M>{String.raw`dx`}</M>, so <M>{String.raw`dy`}</M> generates. Drag the point
          onto one of the three hollow markers — the places with a vertical tangent — and watch{' '}
          <M>{String.raw`dx`}</M> stop generating: <M>{String.raw`dx = 0`}</M> there.
        </>
      }
    >
      <Row>
        <Choice
          value={branch}
          onChange={setBranch}
          options={[
            { value: 'oval', label: 'oval (−1 ≤ x ≤ 0)' },
            { value: 'inf', label: 'unbounded (x ≥ 1)' },
          ]}
        />
        <Slider label="move along the branch" value={s} onChange={setS} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="upper half" value={upper} onChange={setUpper} />
      </Row>
      <Plot xDomain={[-1.6, 2.6]} yDomain={[-3.2, 3.2]} height={280}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={oU.x} y={oU.y} t0={0} t1={1} />
        <ParamCurve x={oL.x} y={oL.y} t0={0} t1={1} />
        <ParamCurve x={iU.x} y={iU.y} t0={0} t1={1} />
        <ParamCurve x={iL.x} y={iL.y} t0={0} t1={1} />
        <Dot x={-1} y={0} r={5} hollow fill="#dc2626" />
        <Dot x={0} y={0} r={5} hollow fill="#dc2626" />
        <Dot x={1} y={0} r={5} hollow fill="#dc2626" />
        <Dot x={x} y={y} r={4.5} fill="#7c3aed" label="p" />
      </Plot>
      <Row>
        <Readout label="2y" value={twoY.toFixed(3)} />
        <Readout label="3x² − 1" value={disc.toFixed(3)} />
        <Readout label="generator of Ω" value={gen} />
        <Readout label="dx vanishes?" value={Math.abs(twoY) < 1e-6 ? 'yes' : 'no'} />
      </Row>
      <MD>{String.raw`dx = \frac{2y}{3x^2-1}\,dy`}</MD>
    </WidgetFrame>
  )
}

/** Exercise 21.2.E: Ω as the cokernel of the Jacobian. */
export function JacobianCokernelWidget() {
  const [which, setWhich] = useState<'smooth' | 'node' | 'cusp' | 'two'>('smooth')
  const [t, setT] = useState(0.6)

  // Each curve is given by f, its partials, and a parametrisation of the real locus.
  const cfg = {
    smooth: {
      tex: String.raw`f = y - x^2`,
      fx: (x: number) => -2 * x, fy: () => 1,
      px: (u: number) => u, py: (u: number) => u * u,
      dom: [-1.5, 1.5] as [number, number],
    },
    node: {
      tex: String.raw`f = y^2 - x^3 - x^2`,
      fx: (x: number) => -3 * x * x - 2 * x, fy: (_x: number, y: number) => 2 * y,
      px: (u: number) => u * u - 1, py: (u: number) => u * (u * u - 1),
      dom: [-1.7, 1.7] as [number, number],
    },
    cusp: {
      tex: String.raw`f = y^2 - x^3`,
      fx: (x: number) => -3 * x * x, fy: (_x: number, y: number) => 2 * y,
      px: (u: number) => u * u, py: (u: number) => u * u * u,
      dom: [-1.4, 1.4] as [number, number],
    },
    two: {
      tex: String.raw`f = xy`,
      fx: (_x: number, y: number) => y, fy: (x: number) => x,
      px: (u: number) => (u < 0 ? u : 0), py: (u: number) => (u < 0 ? 0 : u),
      dom: [-1.8, 1.8] as [number, number],
    },
  }[which]

  const u = cfg.dom[0] + (cfg.dom[1] - cfg.dom[0]) * t
  const X = cfg.px(u), Y = cfg.py(u)
  const a = cfg.fx(X, Y), b = cfg.fy(X, Y)
  const rankJ = Math.abs(a) > 1e-9 || Math.abs(b) > 1e-9 ? 1 : 0
  const cok = 2 - rankJ

  return (
    <WidgetFrame
      title="Ω = coker(Jacobian)"
      onReset={() => { setWhich('smooth'); setT(0.6) }}
      caption={
        <>
          With <M>{String.raw`A = k[x,y]/(f)`}</M>, the Jacobian is the single row{' '}
          <M>{String.raw`J = (\partial f/\partial x,\ \partial f/\partial y)`}</M>, viewed as{' '}
          <M>{String.raw`A^{\oplus 1} \to A^{\oplus 2}`}</M>, and{' '}
          <M>{String.raw`\Omega_{A/k} = \coker J`}</M>. At a point where{' '}
          <M>{String.raw`J`}</M> has rank <M>{String.raw`1`}</M> the fibre of{' '}
          <M>{String.raw`\Omega`}</M> is one-dimensional; where both partials vanish nothing is
          killed and the fibre jumps to rank <M>{String.raw`2`}</M>. That jump is the singularity.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'smooth', label: 'y − x²' },
            { value: 'node', label: 'node' },
            { value: 'cusp', label: 'cusp' },
            { value: 'two', label: 'xy' },
          ]}
        />
        <Slider label="move the point" value={t} onChange={setT} min={0} max={1} step={0.005} format={(v) => v.toFixed(3)} />
      </Row>
      <MD>{String.raw`${cfg.tex} \qquad J = \bigl(${a.toFixed(2)},\ ${b.toFixed(2)}\bigr)`}</MD>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={250}>
        <Axes grid />
        <ParamCurve x={cfg.px} y={cfg.py} t0={cfg.dom[0]} t1={cfg.dom[1]} />
        <Dot x={X} y={Y} r={4.5} fill="#7c3aed" />
      </Plot>
      <Row>
        <Readout label="rank J" value={rankJ} />
        <Readout label="dim of fibre of Ω" value={cok} />
        <Readout label="smooth here?" value={cok === 1 ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 21.2: rank bookkeeping in the relative cotangent sequence. */
export function RelativeCotangentSequenceWidget() {
  const [dx, setDx] = useState(2)
  const [dy, setDy] = useState(1)
  const [smooth, setSmooth] = useState(true)
  const fib = Math.max(0, dx - dy)
  return (
    <WidgetFrame
      title="0 → π*Ω_{Y/Z} → Ω_{X/Z} → Ω_{X/Y} → 0"
      onReset={() => { setDx(2); setDy(1); setSmooth(true) }}
      caption={
        <>
          Read the picture from the middle outwards: the tangent space of{' '}
          <M>{String.raw`X`}</M> at <M>{String.raw`p`}</M> contains the tangent space of the fibre,
          and the quotient is the pullback of <M>{String.raw`T_Y`}</M> at{' '}
          <M>{String.raw`\pi(p)`}</M>. Dualising flips the arrows, which is the sequence of
          Theorem 21.2.9. Turn off smoothness and the leftmost <M>{String.raw`0`}</M> is no longer
          guaranteed — that missing term is where André–Quillen homology lives.
        </>
      }
    >
      <Row>
        <Stepper label={<span><M>{String.raw`\dim X`}</M></span>} value={dx} onChange={setDx} min={0} max={5} />
        <Stepper label={<span><M>{String.raw`\dim Y`}</M></span>} value={dy} onChange={setDy} min={0} max={5} />
        <Toggle label="π and ρ smooth" value={smooth} onChange={setSmooth} />
      </Row>
      <MD>{smooth
        ? String.raw`0 \to \underset{\textstyle ${Math.min(dy, dx)}}{\pi^*\Omega_{Y/Z}} \to \underset{\textstyle ${dx}}{\Omega_{X/Z}} \to \underset{\textstyle ${fib}}{\Omega_{X/Y}} \to 0`
        : String.raw`\underset{\textstyle ${Math.min(dy, dx)}}{\pi^*\Omega_{Y/Z}} \to \underset{\textstyle ${dx}}{\Omega_{X/Z}} \to \underset{\textstyle ${fib}}{\Omega_{X/Y}} \to 0`}</MD>
      <Diagram
        nodes={[
          { id: 'a', at: [0, 0], label: '0' },
          { id: 'b', at: [1, 0], label: 'T_{X/Y}' },
          { id: 'c', at: [2, 0], label: 'T_{X/Z}' },
          { id: 'd', at: [3, 0], label: 'π*T_{Y/Z}' },
          { id: 'e', at: [4, 0], label: '0' },
        ]}
        arrows={[
          { from: 'a', to: 'b' },
          { from: 'b', to: 'c', label: `${fib} ↪ ${dx}` },
          { from: 'c', to: 'd', label: `${dx} ↠ ${Math.min(dy, dx)}` },
          { from: 'd', to: 'e' },
        ]}
        cell={[112, 70]}
      />
      <Row>
        <Readout label="rank π*Ω_Y" value={Math.min(dy, dx)} />
        <Readout label="rank Ω_X" value={dx} />
        <Readout label="rank Ω_{X/Y}" value={fib} />
        <Readout label="left-exact?" value={smooth ? 'yes' : 'not guaranteed'} />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 21.3: the conormal sequence for X ⊂ Y, drawn on a curve in the plane. */
export function ConormalSequenceWidget() {
  const [t, setT] = useState(0.45)
  const [dY, setDY] = useState(2)
  const [dX, setDX] = useState(1)
  const cod = Math.max(0, dY - dX)

  const fx = (u: number) => u
  const fy = (u: number) => 0.35 * u * u * u - 0.9 * u
  const u = -1.9 + 3.8 * t
  const px = fx(u), py = fy(u)
  const dxdu = 1, dydu = 1.05 * u * u - 0.9
  const nrm = Math.hypot(dxdu, dydu)
  const tx = dxdu / nrm, ty = dydu / nrm

  return (
    <WidgetFrame
      title="0 → N∨ → i*Ω_Y → Ω_X → 0"
      onReset={() => { setT(0.45); setDY(2); setDX(1) }}
      caption={
        <>
          At <M>{String.raw`p \in X`}</M> the tangent line to <M>{String.raw`X`}</M> (violet) sits
          inside the tangent plane to <M>{String.raw`Y`}</M>, and the quotient is the normal
          direction (orange). Dualising gives the conormal sequence, and the conormal space is what
          the ideal actually hands you: <M>{String.raw`I/I^2`}</M>.
        </>
      }
    >
      <Row>
        <Slider label="move p along X" value={t} onChange={setT} min={0} max={1} step={0.01} format={(v) => v.toFixed(2)} />
        <Stepper label={<span><M>{String.raw`\dim Y`}</M></span>} value={dY} onChange={setDY} min={1} max={5} />
        <Stepper label={<span><M>{String.raw`\dim X`}</M></span>} value={dX} onChange={setDX} min={0} max={5} />
      </Row>
      <Plot xDomain={[-2.3, 2.3]} yDomain={[-2, 2]} height={230}>
        <Axes grid />
        <ParamCurve x={fx} y={fy} t0={-1.9} t1={1.9} />
        <Dot x={px} y={py} r={4.5} />
        <Seg from={[px, py]} to={[px + 0.9 * tx, py + 0.9 * ty]} stroke="#7c3aed" width={2.4} arrow />
        <Seg from={[px, py]} to={[px - 0.9 * ty, py + 0.9 * tx]} stroke="#ea580c" width={2.4} arrow />
        <Note x={-2.1} y={1.7}>Y = the plane</Note>
        <Note x={1.1} y={-1.8}>X</Note>
      </Plot>
      <MD>{String.raw`0 \to \underset{\textstyle ${cod}}{\mathscr{N}^\vee_{X/Y}} \to \underset{\textstyle ${dY}}{i^*\Omega_{Y/k}} \to \underset{\textstyle ${dX}}{\Omega_{X/k}} \to 0`}</MD>
      <Row>
        <Readout label="codim X in Y" value={cod} />
        <Readout label="rank N∨" value={cod} />
      </Row>
    </WidgetFrame>
  )
}

/** §21.2.14: I/I² for the z-axis in A³, and coordinate planes in general. */
export function ConormalModuleWidget() {
  const [dA, setDA] = useState(2)
  const [dB, setDB] = useState(0)
  const [k, setK] = useState(1)
  const [n, setN] = useState(3)
  const poly = (d: number, name: string) =>
    Array.from({ length: d + 1 }, (_, i) => (i === 0 ? `${name}_0` : `${name}_${i}z^{${i}}`)).join(' + ')
  return (
    <WidgetFrame
      title="I/I² as the conormal module"
      onReset={() => { setDA(2); setDB(0); setK(1); setN(3) }}
      caption={
        <>
          For the <M>{String.raw`z`}</M>-axis in <M>{String.raw`\A^3_k`}</M> cut out by{' '}
          <M>{String.raw`I=(x,y)`}</M>, an element of <M>{String.raw`I/I^2`}</M> is exactly{' '}
          <M>{String.raw`\alpha(z)x + \beta(z)y`}</M>: two coefficient functions varying along the
          axis. That is a rank-2 bundle of linear forms in the two normal directions — the conormal
          bundle. Raise the ambient dimension and the rank tracks the codimension.
        </>
      }
    >
      <Row>
        <Stepper label={<span><M>{String.raw`\deg \alpha`}</M></span>} value={dA} onChange={setDA} min={0} max={4} />
        <Stepper label={<span><M>{String.raw`\deg \beta`}</M></span>} value={dB} onChange={setDB} min={0} max={4} />
      </Row>
      <MD>{String.raw`(${poly(dA, '\\alpha')})\,x + (${poly(dB, '\\beta')})\,y \ \in\ I/I^2`}</MD>
      <Row>
        <Stepper label={<span>plane dimension <M>{String.raw`k`}</M></span>} value={k} onChange={setK} min={0} max={5} />
        <Stepper label={<span>ambient <M>{String.raw`n`}</M></span>} value={n} onChange={setN} min={1} max={6} />
        <Readout label="rank of I/I²" value={Math.max(0, n - k)} />
      </Row>
    </WidgetFrame>
  )
}

/** §21.2.22–21.2.24: the diagonal ideal I, and 1⊗a − a⊗1 modulo I². */
export function DiagonalIdealWidget() {
  const [m, setM] = useState(3)
  return (
    <WidgetFrame
      title="1 ⊗ a − a ⊗ 1, modulo I²"
      onReset={() => setM(3)}
      caption={
        <>
          Take <M>{String.raw`A = k[x]`}</M>, <M>{String.raw`B=k`}</M>, so{' '}
          <M>{String.raw`A\tensor_B A = k[x_1,x_2]`}</M> and the diagonal ideal is{' '}
          <M>{String.raw`I = (x_1-x_2)`}</M>. Write <M>{String.raw`u = 1\tensor x - x\tensor 1`}</M>.
          Expanding <M>{String.raw`1\tensor x^m - x^m \tensor 1`}</M> and discarding everything in{' '}
          <M>{String.raw`I^2`}</M> leaves <M>{String.raw`m\,x^{m-1}u`}</M> — the derivative,
          produced by the diagonal and nothing else. This is why{' '}
          <M>{String.raw`\Omega_{A/B} \iso I/I^2`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`m`}</M></span>} value={m} onChange={setM} min={1} max={8} />
      </Row>
      <MD>{String.raw`1\tensor x^m - x^m\tensor 1 \;=\; \sum_{i=0}^{${m - 1}} x^{i}\,u\,x^{${m - 1}-i} \;\equiv\; ${m}\,x^{${m - 1}}u \pmod{I^2}`}</MD>
      <MD>{String.raw`d(x^{${m}}) = ${m}x^{${m - 1}}\,dx`}</MD>
      <Diagram
        nodes={[
          { id: 'a', at: [0, 0], label: 'A' },
          { id: 'b', at: [1, 0], label: 'A ⊗_B A' },
          { id: 'c', at: [2, 0], label: 'I/I²' },
        ]}
        arrows={[
          { from: 'a', to: 'b', label: 'a ↦ 1⊗a − a⊗1' },
          { from: 'b', to: 'c', label: 'mod I²' },
        ]}
        cell={[150, 66]}
      />
    </WidgetFrame>
  )
}

/** Exercise 21.2.F: separable kills Ω, inseparable does not. */
export function FieldExtensionWidget() {
  const [p, setP] = useState(3)
  const [mode, setMode] = useState<'sep' | 'insep' | 'transc'>('sep')
  const body = {
    sep: {
      tex: String.raw`K = k[\alpha],\ f(\alpha)=0,\ f'(\alpha)\ne 0`,
      line: String.raw`0 = d\bigl(f(\alpha)\bigr) = f'(\alpha)\,d\alpha \;\Longrightarrow\; d\alpha = 0`,
      dim: 0,
      note: 'separable algebraic: every generator is killed, so Ω = 0.',
    },
    insep: {
      tex: String.raw`K = k(t^{${p}}) \into L = k(t),\quad \operatorname{char} k = ${p}`,
      line: String.raw`d(t^{${p}}) = ${p}\,t^{${p - 1}}\,dt = 0 \quad\text{in characteristic } ${p}`,
      dim: 1,
      note: 'purely inseparable: the relation d(tᵖ)=0 is vacuous, so dt survives.',
    },
    transc: {
      tex: String.raw`k \into k(t)`,
      line: String.raw`\Omega_{k(t)/k} = k(t)\,dt`,
      dim: 1,
      note: 'transcendental: dt is genuinely free.',
    },
  }[mode]
  return (
    <WidgetFrame
      title="Differentials of a field extension"
      onReset={() => { setP(3); setMode('sep') }}
      caption={
        <>
          Mapping a reduced point to a reduced point can still produce vertical tangent vectors.
          The whole difference is whether <M>{String.raw`f'`}</M> survives: in characteristic{' '}
          <M>{String.raw`p`}</M>, differentiating <M>{String.raw`t^p`}</M> gives{' '}
          <M>{String.raw`p\,t^{p-1} = 0`}</M> and the relation imposes nothing.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'sep', label: 'separable' },
            { value: 'insep', label: 'k(tᵖ) ⊂ k(t)' },
            { value: 'transc', label: 'k ⊂ k(t)' },
          ]}
        />
        {mode === 'insep' && <Slider label={<span><M>{String.raw`p`}</M></span>} value={p} onChange={setP} min={2} max={7} />}
      </Row>
      <MD>{body.tex}</MD>
      <MD>{body.line}</MD>
      <Row>
        <Readout label="dim Ω" value={body.dim} />
        <Readout label="unramified?" value={body.dim === 0 ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{body.note}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §21.3 -- */

/** Generic smoothness: the bad locus is closed, and rank is upper semicontinuous. */
export function GenericSmoothnessWidget() {
  const [a, setA] = useState(-1)
  const eps = 1e-3
  const sing = Math.abs(a) < eps
  const f = (x: number) => x * x * x + a * x
  const upper = (x: number) => Math.sqrt(Math.max(0, f(x)))
  const lower = (x: number) => -Math.sqrt(Math.max(0, f(x)))
  return (
    <WidgetFrame
      title="Smooth on a dense open set"
      onReset={() => setA(-1)}
      caption={
        <>
          The curve <M>{String.raw`y^2 = x^3 + ax`}</M> is smooth for every{' '}
          <M>{String.raw`a \ne 0`}</M>. At <M>{String.raw`a = 0`}</M> a cusp appears at the origin
          and the fibre of <M>{String.raw`\Omega`}</M> jumps from rank{' '}
          <M>{String.raw`1`}</M> to rank <M>{String.raw`2`}</M> — but only at that one point. The
          rank can only go <em>up</em> on closed subsets: that is the upper semicontinuity used in
          the proof of Theorem 21.3.5 and in Exercise 21.2.J.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`a`}</M></span>} value={a} onChange={setA} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="singular?" value={sing ? 'yes, at (0,0)' : 'no'} />
        <Readout label="rank of Ω at (0,0)" value={sing ? 2 : 1} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-3, 3]} height={250}>
        <Axes grid />
        <Curve f={upper} samples={700} />
        <Curve f={lower} samples={700} />
        {sing && <Dot x={0} y={0} r={5} hollow fill="#dc2626" />}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §21.4 -- */

/** §21.4.2: dx_{1/0} = −x_{0/1}^{−2} dx_{0/1}, hence Ω_{P¹} ≅ O(−2). */
export function P1CotangentWidget() {
  const [z, setZ] = useState(0.7)
  const [m, setM] = useState(-2)
  const coeff = -1 / (z * z)
  return (
    <WidgetFrame
      title="Ω on P¹, patch by patch"
      onReset={() => { setZ(0.7); setM(-2) }}
      caption={
        <>
          The section <M>{String.raw`dx_{1/0}`}</M> has neither zero nor pole on the first patch. On
          the second patch, <M>{String.raw`x_{1/0} = 1/x_{0/1}`}</M> forces{' '}
          <M>{String.raw`dx_{1/0} = -(1/x_{0/1}^2)\,dx_{0/1}`}</M> — a double pole at{' '}
          <M>{String.raw`x_{0/1}=0`}</M>, i.e. at <M>{String.raw`\infty`}</M>. A section of{' '}
          <M>{String.raw`\sO(m)`}</M> has total degree <M>{String.raw`m`}</M>, so{' '}
          <M>{String.raw`m = -2`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`x_{0/1}`}</M></span>} value={z} onChange={setZ} min={0.08} max={2} step={0.01} format={(v) => v.toFixed(2)} />
        <Stepper label={<span>guess <M>{String.raw`m`}</M> in <M>{String.raw`\sO(m)`}</M></span>} value={m} onChange={setM} min={-4} max={2} />
      </Row>
      <MD>{String.raw`dx_{1/0} = -\frac{1}{x_{0/1}^{2}}\,dx_{0/1} = ${coeff.toFixed(3)}\,dx_{0/1}`}</MD>
      <NumberLine
        points={[
          { at: 0.12, label: 'x₀/₁ = 0  (∞)', kind: 'fuzzy' },
          { at: 0.12 + 0.4 * Math.min(z, 2) / 2 + 0.2, label: 'x₀/₁' },
          { at: 0.94, label: 'x₁/₀ = 0  (0)' },
        ]}
        label={<>P¹, glued from two copies of A¹</>}
      />
      <Row>
        <Readout label="zeros of dx₁/₀" value="0" />
        <Readout label="poles of dx₁/₀" value="2 (at ∞)" />
        <Readout label="deg" value={-2} />
        <Readout label="your guess correct?" value={m === -2 ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Exercises 21.4.A/B: the hyperelliptic ledger. */
export function HyperellipticWidget() {
  const [g, setG] = useState(3)
  const [i, setI] = useState(0)
  const iOk = i < g
  return (
    <WidgetFrame
      title="Differentials on a hyperelliptic curve"
      onReset={() => { setG(3); setI(0) }}
      caption={
        <>
          <M>{String.raw`\pi^*dx`}</M> acquires a zero at each of the{' '}
          <M>{String.raw`2g+2`}</M> branch points and a pole of order{' '}
          <M>{String.raw`2`}</M> at each of the two points over{' '}
          <M>{String.raw`\infty`}</M>: <M>{String.raw`(2g+2) - 4 = 2g-2`}</M>. Dividing by{' '}
          <M>{String.raw`y`}</M> and multiplying by <M>{String.raw`x^i`}</M> gives the{' '}
          <M>{String.raw`g`}</M> regular differentials <M>{String.raw`\omega_0,\dots,\omega_{g-1}`}</M>,
          whose valuations at <M>{String.raw`x=0`}</M> are <M>{String.raw`0,1,\dots,g-1`}</M> — so
          they are independent.
        </>
      }
    >
      <Row>
        <Slider label={<span>genus <M>{String.raw`g`}</M></span>} value={g} onChange={setG} min={1} max={7} />
        <Stepper label={<span><M>{String.raw`i`}</M></span>} value={i} onChange={setI} min={0} max={8} />
      </Row>
      <MD>{String.raw`\omega_{${i}} = \frac{x^{${i}}\,dx}{y}, \qquad y^2 = f(x),\ \deg f = ${2 * g + 2}`}</MD>
      <NumberLine
        points={[
          ...Array.from({ length: 2 * g + 2 }, (_, j) => ({
            at: 0.06 + (0.78 * j) / Math.max(1, 2 * g + 1),
            label: j === 0 ? 'branch points' : undefined,
          })),
          { at: 0.95, kind: 'generic' as const, label: '∞' },
        ]}
        label={<>the base P¹</>}
      />
      <Row>
        <Readout label="zeros of π*dx" value={2 * g + 2} />
        <Readout label="poles of π*dx" value={4} />
        <Readout label="deg Ω_{C/k}" value={2 * g - 2} />
        <Readout label="ord of ω_i at x=0" value={i} />
        <Readout label="ω_i regular?" value={iOk ? 'yes' : 'no'} />
        <Readout label="h⁰(C, Ω)" value={g} />
      </Row>
    </WidgetFrame>
  )
}

/** Exercise 21.4.D: Ω_{A/k} = A dt for a DVR, via da = σ(a) dt + t dσ(a). */
export function DVRDifferentialsWidget() {
  const [coeffs, setCoeffs] = useState([2, 3, 1, 4])
  const [steps, setSteps] = useState(0)
  const shifted = coeffs.slice(steps)
  const show = (cs: number[]) =>
    cs.length === 0
      ? '0'
      : cs.map((c, i) => (i === 0 ? `${c}` : `${c}t^{${i}}`)).join(' + ')
  return (
    <WidgetFrame
      title="Nakayama, one σ at a time"
      onReset={() => { setCoeffs([2, 3, 1, 4]); setSteps(0) }}
      caption={
        <>
          Writing <M>{String.raw`\sigma(a) = (a-\pi(a))/t`}</M> and using{' '}
          <M>{String.raw`da = \sigma(a)\,dt + t\,d\sigma(a)`}</M> pushes the unknown part of{' '}
          <M>{String.raw`da`}</M> one power of <M>{String.raw`t`}</M> deeper each time. So{' '}
          <M>{String.raw`\Omega_{A/k} = \langle dt\rangle + \fm\Omega_{A/k}`}</M>, and Nakayama
          finishes the job: <M>{String.raw`\Omega_{A/k} = A\,dt`}</M>.
        </>
      }
    >
      <Row>
        {coeffs.map((c, i) => (
          <Stepper
            key={i}
            label={<span><M>{String.raw`a_{${i}}`}</M></span>}
            value={c}
            onChange={(v) => setCoeffs(coeffs.map((x, j) => (j === i ? v : x)))}
            min={0}
            max={9}
          />
        ))}
      </Row>
      <MD>{String.raw`a = ${show(coeffs)}`}</MD>
      <MD>{String.raw`\sigma^{${steps}}(a) = ${show(shifted)} \qquad da \in \langle dt\rangle + \fm^{${steps}}\Omega_{A/k}`}</MD>
      <Row>
        <Stepper label="apply σ" value={steps} onChange={setSteps} min={0} max={coeffs.length} />
        <Readout label="remaining unknown" value={shifted.length === 0 ? 'none' : `order ${steps}`} />
        <Readout label="Ω_{A/k}" value="A dt" />
      </Row>
    </WidgetFrame>
  )
}

/** Theorem 21.4.6: the Euler exact sequence, as ranks and as consequences. */
export function EulerSequenceWidget() {
  const [n, setN] = useState(2)
  return (
    <WidgetFrame
      title="The Euler exact sequence"
      onReset={() => setN(2)}
      caption={
        <>
          The map <M>{String.raw`\varphi(s_0,\dots,s_n) = x_0s_0+\cdots+x_ns_n`}</M> is surjective,
          and its kernel is <M>{String.raw`\Omega_{\P^n_A/A}`}</M>. The ranks always balance:{' '}
          <M>{String.raw`n + 1 = (n+1)`}</M>. Dualising gives{' '}
          <M>{String.raw`0 \to \sO \to \sO(1)^{\oplus(n+1)} \to T \to 0`}</M>, from which{' '}
          <M>{String.raw`h^0(T_{\P^n}) = (n+1)^2 - 1`}</M> — precisely the dimension of the
          automorphism group of <M>{String.raw`\P^n`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`n`}</M></span>} value={n} onChange={setN} min={1} max={6} />
      </Row>
      <MD>{String.raw`0 \to \underset{\textstyle ${n}}{\Omega_{\P^n_A/A}} \to \underset{\textstyle ${n + 1}}{\sO_{\P^n_A}(-1)^{\oplus ${n + 1}}} \xrightarrow{\ \varphi\ } \underset{\textstyle 1}{\sO_{\P^n_A}} \to 0`}</MD>
      <MD>{String.raw`0 \to \sO_{\P^n_A} \to \sO_{\P^n_A}(1)^{\oplus ${n + 1}} \to T_{\P^n_A/A} \to 0`}</MD>
      <Row>
        <Readout label="rank Ω" value={n} />
        <Readout label="h⁰(O(1)^{n+1})" value={(n + 1) * (n + 1)} />
        <Readout label="h⁰(T)" value={(n + 1) * (n + 1) - 1} />
        <Readout label="dim Aut(Pⁿ)" value={(n + 1) * (n + 1) - 1} />
        <Readout label="K_{Pⁿ}" value={`O(${-n - 1})`} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §21.5 -- */

/** Exercise 21.5.H: the trichotomy for smooth complete intersections. */
export function CompleteIntersectionWidget() {
  const [N, setN] = useState(4)
  const [degs, setDegs] = useState<number[]>([2, 3])
  const sum = degs.reduce((s, d) => s + d, 0)
  const e = -N - 1 + sum
  const dim = N - degs.length
  const cls = e < 0 ? 'Fano' : e === 0 ? 'Calabi–Yau' : 'general type'
  return (
    <WidgetFrame
      title="Fano / Calabi–Yau / general type"
      onReset={() => { setN(4); setDegs([2, 3]) }}
      caption={
        <>
          The adjunction formula, applied one hypersurface at a time, gives{' '}
          <M>{String.raw`K_X \iso \sO(-N-1+d_1+\cdots+d_n)|_X`}</M>. A single integer therefore
          decides which of the three classes <M>{String.raw`X`}</M> falls into. Notice how few
          Calabi–Yau complete intersections of dimension at most <M>{String.raw`3`}</M> there are —
          try to find them all.
        </>
      }
    >
      <Row>
        <Stepper label={<span><M>{String.raw`N`}</M></span>} value={N} onChange={setN} min={1} max={9} />
        <Stepper
          label="number of hypersurfaces"
          value={degs.length}
          onChange={(v) =>
            setDegs((d) => (v > d.length ? [...d, 2] : d.slice(0, Math.max(1, v))))
          }
          min={1}
          max={5}
        />
      </Row>
      <Row>
        {degs.map((d, i) => (
          <Stepper
            key={i}
            label={<span><M>{String.raw`d_{${i + 1}}`}</M></span>}
            value={d}
            onChange={(v) => setDegs(degs.map((x, j) => (j === i ? Math.max(1, v) : x)))}
            min={1}
            max={9}
          />
        ))}
      </Row>
      <MD>{String.raw`K_X \iso \sO(${e})|_X, \qquad \dim X = ${dim}`}</MD>
      <Row>
        <Readout label="−N−1+Σdᵢ" value={e} />
        <Readout label="dim X" value={dim} />
        <Readout label="class" value={dim >= 0 ? cls : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/** The Hodge diamond, with its two symmetries. */
export function HodgeDiamondWidget() {
  const [mode, setMode] = useState<'curve' | 'pn' | 'p1p1' | 'surface'>('curve')
  const [g, setG] = useState(3)
  const [n, setN] = useState(2)
  const [pg, setPg] = useState(1)
  const [q, setQ] = useState(0)
  const [h11, setH11] = useState(20)

  let rows: number[][]
  let label: string
  if (mode === 'curve') {
    rows = [[1], [g, g], [1]]
    label = `genus ${g} curve`
  } else if (mode === 'pn') {
    rows = Array.from({ length: 2 * n + 1 }, (_, m) => {
      const len = m <= n ? m + 1 : 2 * n + 1 - m
      return Array.from({ length: len }, (_, t) => {
        const i = m <= n ? t : t + (m - n)
        const j = m - i
        return i === j ? 1 : 0
      })
    })
    label = `P^${n}`
  } else if (mode === 'p1p1') {
    rows = [[1], [0, 0], [0, 2, 0], [0, 0], [1]]
    label = 'P¹ × P¹'
  } else {
    rows = [[1], [q, q], [pg, h11, pg], [q, q], [1]]
    label = 'a surface'
  }

  return (
    <WidgetFrame
      title="Hodge diamond"
      onReset={() => { setMode('curve'); setG(3); setN(2); setPg(1); setQ(0); setH11(20) }}
      caption={
        <>
          Serre duality reflects the diamond through its centre,{' '}
          <M>{String.raw`h^{p,q} = h^{n-p,n-q}`}</M>; over{' '}
          <M>{String.raw`\C`}</M>, complex conjugation reflects it across the vertical axis,{' '}
          <M>{String.raw`h^{i,j} = h^{j,i}`}</M>. Compare <M>{String.raw`\P^2`}</M> with{' '}
          <M>{String.raw`\P^1\times\P^1`}</M>: both are rational surfaces, but their{' '}
          <M>{String.raw`h^{1,1}`}</M> differ, so <M>{String.raw`h^{1,1}`}</M> is not a birational
          invariant.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'curve', label: 'curve' },
            { value: 'pn', label: 'Pⁿ' },
            { value: 'p1p1', label: 'P¹×P¹' },
            { value: 'surface', label: 'surface' },
          ]}
        />
        {mode === 'curve' && <Slider label={<span><M>{String.raw`g`}</M></span>} value={g} onChange={setG} min={0} max={6} />}
        {mode === 'pn' && <Slider label={<span><M>{String.raw`n`}</M></span>} value={n} onChange={setN} min={1} max={5} />}
        {mode === 'surface' && (
          <>
            <Stepper label={<span><M>{String.raw`p_g`}</M></span>} value={pg} onChange={setPg} min={0} max={9} />
            <Stepper label={<span><M>{String.raw`q`}</M></span>} value={q} onChange={setQ} min={0} max={9} />
            <Stepper label={<span><M>{String.raw`h^{1,1}`}</M></span>} value={h11} onChange={setH11} min={0} max={30} />
          </>
        )}
      </Row>
      <div className="my-2 flex flex-col items-center gap-1">
        {rows.map((row, r) => (
          <div key={r} className="flex justify-center gap-3">
            {row.map((v, c) => (
              <span
                key={c}
                className={`inline-flex h-7 w-9 items-center justify-center rounded font-mono text-[12.5px] ${
                  v === 0 ? 'bg-stone-100 text-stone-400' : 'bg-violet-100 text-violet-900'
                }`}
              >
                {v}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Row>
        <Readout label="shown" value={label} />
        <Readout label="Σ of row m" value={`b_m`} />
      </Row>
    </WidgetFrame>
  )
}

/** Plurigenera and the Kodaira dimension: watch h⁰(K^{⊗j}) grow. */
export function KodairaDimensionWidget() {
  const [kappa, setKappa] = useState(1)
  const [jMax, setJMax] = useState(8)
  const val = (j: number) => (kappa < 0 ? 0 : Math.round(1 + Math.pow(j, kappa)))
  return (
    <WidgetFrame
      title="Plurigenera and κ(X)"
      onReset={() => { setKappa(1); setJMax(8) }}
      caption={
        <>
          <M>{String.raw`\kappa(X)`}</M> is the smallest{' '}
          <M>{String.raw`k`}</M> for which <M>{String.raw`h^0(X,K_X^{\otimes j})/j^k`}</M> stays
          bounded. Since each plurigenus is a birational invariant (Exercise 21.5.E), so is{' '}
          <M>{String.raw`\kappa`}</M>. If every plurigenus vanishes we set{' '}
          <M>{String.raw`\kappa(X) = -1`}</M>; if <M>{String.raw`\kappa(X)=\dim X`}</M>, then{' '}
          <M>{String.raw`X`}</M> is of general type.
        </>
      }
    >
      <Row>
        <Stepper label={<span><M>{String.raw`\kappa`}</M></span>} value={kappa} onChange={setKappa} min={-1} max={3} />
        <Slider label={<span>up to <M>{String.raw`j`}</M></span>} value={jMax} onChange={setJMax} min={3} max={14} />
      </Row>
      <div className="overflow-x-auto">
        <table className="mx-auto border-collapse font-mono text-[12px]">
          <tbody>
            <tr>
              <td className="px-2 py-0.5 text-stone-500">j</td>
              {Array.from({ length: jMax }, (_, t) => (
                <td key={t} className="border border-stone-200 px-2 py-0.5 text-center">{t + 1}</td>
              ))}
            </tr>
            <tr>
              <td className="px-2 py-0.5 text-stone-500">h⁰(K^⊗j)</td>
              {Array.from({ length: jMax }, (_, t) => (
                <td key={t} className="border border-stone-200 px-2 py-0.5 text-center">{val(t + 1)}</td>
              ))}
            </tr>
            <tr>
              <td className="px-2 py-0.5 text-stone-500">÷ j^κ</td>
              {Array.from({ length: jMax }, (_, t) => (
                <td key={t} className="border border-stone-200 px-2 py-0.5 text-center">
                  {kappa < 0 ? '0' : (val(t + 1) / Math.pow(t + 1, Math.max(0, kappa))).toFixed(2)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Row>
        <Readout label="bounded?" value="yes, at k = κ" />
        <Readout label="general type when" value="κ = dim X" />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §21.6 -- */

/** Node vs cusp: unramified or not. */
export function UnramifiedWidget() {
  const [which, setWhich] = useState<'node' | 'cusp'>('node')
  const [t, setT] = useState(0.6)
  const u = -1.6 + 3.2 * t
  const pt = which === 'node'
    ? { x: u * u - 1, y: u * (u * u - 1) }
    : { x: u * u, y: u * u * u }
  const dxdt = which === 'node' ? 2 * u : 2 * u
  const dydt = which === 'node' ? 3 * u * u - 1 : 3 * u * u
  const ram = Math.abs(dxdt) < 1e-6 && Math.abs(dydt) < 1e-6
  return (
    <WidgetFrame
      title="Is the normalisation unramified?"
      onReset={() => { setWhich('node'); setT(0.6) }}
      caption={
        <>
          For the node, <M>{String.raw`(x,y) = (t^2-1,\,t^3-t)`}</M> and{' '}
          <M>{String.raw`(dx,dy) = (2t,\,3t^2-1)\,dt`}</M> never both vanish, so{' '}
          <M>{String.raw`\Omega_\pi = 0`}</M> and the map is unramified. For the cusp,{' '}
          <M>{String.raw`(x,y) = (t^2,t^3)`}</M> and both <M>{String.raw`2t`}</M> and{' '}
          <M>{String.raw`3t^2`}</M> vanish at <M>{String.raw`t = 0`}</M>:{' '}
          <M>{String.raw`\Omega_\pi`}</M> is supported there, so the map is ramified. Injectivity on
          tangent vectors fails at exactly that point.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'node', label: 'node' },
            { value: 'cusp', label: 'cusp' },
          ]}
        />
        <Slider label={<span><M>{String.raw`t`}</M></span>} value={t} onChange={setT} min={0} max={1} step={0.005} format={() => u.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2, 2.6]} yDomain={[-2.6, 2.6]} height={250}>
        <Axes grid />
        <ParamCurve
          x={(v) => (which === 'node' ? v * v - 1 : v * v)}
          y={(v) => (which === 'node' ? v * (v * v - 1) : v * v * v)}
          t0={-1.6}
          t1={1.6}
        />
        <Dot x={pt.x} y={pt.y} r={4.5} fill="#7c3aed" />
        {which === 'cusp' && <Dot x={0} y={0} r={5} hollow fill="#dc2626" />}
      </Plot>
      <MD>{String.raw`(dx,\,dy) = (${dxdt.toFixed(2)},\ ${dydt.toFixed(2)})\,dt`}</MD>
      <Row>
        <Readout label="dπ injective?" value={ram ? 'no' : 'yes'} />
        <Readout label="Ω_π here" value={ram ? '≠ 0' : '0'} />
        <Readout label="unramified?" value={which === 'node' ? 'yes' : 'no (at the origin)'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §21.7 -- */

/** Figure 21.4 / §21.7: local ramification, tame and wild. */
export function RamificationOrderWidget() {
  const [n, setN] = useState(3)
  const [charP, setCharP] = useState(0)
  const wild = charP > 0 && n % charP === 0
  return (
    <WidgetFrame
      title="dt = d(usⁿ) = n u sⁿ⁻¹ ds + sⁿ du"
      onReset={() => { setN(3); setCharP(0) }}
      caption={
        <>
          Everything about the local picture is in one line. When the characteristic does not divide{' '}
          <M>{String.raw`n`}</M>, the first term survives and{' '}
          <M>{String.raw`dt`}</M> vanishes to order exactly{' '}
          <M>{String.raw`n-1`}</M> — <em>tame</em> ramification. When it does, the first term dies
          and the order jumps to at least <M>{String.raw`n`}</M> — <em>wild</em> ramification.
        </>
      }
    >
      <Row>
        <Slider label={<span>ramification index <M>{String.raw`n`}</M></span>} value={n} onChange={setN} min={1} max={9} />
        <Choice
          label={<span><M>{String.raw`\operatorname{char} k`}</M></span>}
          value={String(charP) as '0' | '2' | '3' | '5'}
          onChange={(v) => setCharP(Number(v))}
          options={[
            { value: '0', label: '0' },
            { value: '2', label: '2' },
            { value: '3', label: '3' },
            { value: '5', label: '5' },
          ]}
        />
      </Row>
      <MD>{String.raw`t \mapsto u s^{${n}}, \qquad dt = ${n}\,u\,s^{${n - 1}}\,ds + s^{${n}}\,du`}</MD>
      <Plot xDomain={[-1.4, 1.4]} yDomain={[-1.4, 1.4]} height={220}>
        <Axes grid xLabel="s" yLabel="t = sⁿ" />
        <Curve f={(s) => Math.pow(s, n)} />
        <Dot x={0} y={0} r={4.5} fill="#dc2626" />
        <Note x={-1.25} y={1.15}>{`n = ${n}`}</Note>
      </Plot>
      <Row>
        <Readout label="n mod char" value={charP === 0 ? 'n' : String(n % charP)} />
        <Readout label="ramification order" value={wild ? `≥ ${n}` : n - 1} />
        <Readout label="type" value={n === 1 ? 'unramified' : wild ? 'wild' : 'tame'} />
      </Row>
    </WidgetFrame>
  )
}

/** Theorem 21.7.3: the Riemann–Hurwitz ledger. */
export function RiemannHurwitzWidget() {
  const [deg, setDeg] = useState(2)
  const [gY, setGY] = useState(0)
  const [orders, setOrders] = useState<number[]>([2, 2, 2, 2, 2, 2])
  const degR = orders.reduce((s, r) => s + (r - 1), 0)
  const twogX = deg * (2 * gY - 2) + degR + 2
  const gX = twogX / 2
  const integral = Number.isInteger(gX) && gX >= 0
  return (
    <WidgetFrame
      title="2g(X) − 2 = n(2g(Y) − 2) + deg R"
      onReset={() => { setDeg(2); setGY(0); setOrders([2, 2, 2, 2, 2, 2]) }}
      caption={
        <>
          Every ramification point contributes <M>{String.raw`e-1`}</M> to{' '}
          <M>{String.raw`\deg R`}</M> (tamely). Since{' '}
          <M>{String.raw`2g(X)-2`}</M> and <M>{String.raw`n(2g(Y)-2)`}</M> are both even,{' '}
          <M>{String.raw`\deg R`}</M> must be even too: a cover of a curve is always branched over
          an even number of points, counted with multiplicity. Set{' '}
          <M>{String.raw`n=2`}</M>, <M>{String.raw`g(Y)=0`}</M> and six simple branch points and you
          recover the hyperelliptic count of Theorem 19.5.1.
        </>
      }
    >
      <Row>
        <Stepper label={<span>degree <M>{String.raw`n`}</M></span>} value={deg} onChange={setDeg} min={1} max={8} />
        <Stepper label={<span><M>{String.raw`g(Y)`}</M></span>} value={gY} onChange={setGY} min={0} max={5} />
        <Stepper
          label="ramification points"
          value={orders.length}
          onChange={(v) => setOrders((o) => (v > o.length ? [...o, 2] : o.slice(0, Math.max(0, v))))}
          min={0}
          max={10}
        />
      </Row>
      <Row>
        {orders.map((r, i) => (
          <Stepper
            key={i}
            label={<span><M>{String.raw`e_{${i + 1}}`}</M></span>}
            value={r}
            onChange={(v) => setOrders(orders.map((x, j) => (j === i ? Math.max(1, v) : x)))}
            min={1}
            max={9}
          />
        ))}
      </Row>
      <MD>{String.raw`2g(X) - 2 = ${deg}\bigl(2\cdot ${gY} - 2\bigr) + ${degR} = ${twogX - 2}`}</MD>
      <Row>
        <Readout label="deg R" value={degR} />
        <Readout label="deg R even?" value={degR % 2 === 0 ? 'yes' : 'no'} />
        <Readout label="g(X)" value={integral ? gX : 'impossible'} />
      </Row>
    </WidgetFrame>
  )
}

/** §21.7.8: minimising 2g(C′) − 2 + Σ(rᵢ−1)/rᵢ, and the 84(g−1) bound. */
export function HurwitzBoundWidget() {
  const [gC, setGC] = useState(0)
  const [rs, setRs] = useState<number[]>([2, 3, 7])
  const [g, setG] = useState(3)
  const sum = rs.reduce((s, r) => s + (r - 1) / r, 0)
  const val = 2 * gC - 2 + sum
  const bound = val > 0 ? (2 * g - 2) / val : Infinity
  return (
    <WidgetFrame
      title="Why 84(g − 1)?"
      onReset={() => { setGC(0); setRs([2, 3, 7]); setG(3) }}
      caption={
        <>
          Riemann–Hurwitz for <M>{String.raw`C \to C/G`}</M> gives{' '}
          <M>{String.raw`2g-2 = |G|\bigl(2g(C')-2+\sum (r_i-1)/r_i\bigr)`}</M>, so making{' '}
          <M>{String.raw`|G|`}</M> large means making that bracket small — but positive. The
          smallest positive value it can take is <M>{String.raw`1/42`}</M>, achieved by{' '}
          <M>{String.raw`g(C')=0`}</M> and <M>{String.raw`(r_1,r_2,r_3)=(2,3,7)`}</M>. Hence{' '}
          <M>{String.raw`|G| \le 42(2g-2) = 84(g-1)`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<span><M>{String.raw`g(C')`}</M></span>} value={gC} onChange={setGC} min={0} max={4} />
        <Stepper
          label={<span>branch points <M>{String.raw`n`}</M></span>}
          value={rs.length}
          onChange={(v) => setRs((o) => (v > o.length ? [...o, 2] : o.slice(0, Math.max(0, v))))}
          min={0}
          max={6}
        />
        <Stepper label={<span><M>{String.raw`g`}</M></span>} value={g} onChange={setG} min={2} max={12} />
      </Row>
      <Row>
        {rs.map((r, i) => (
          <Stepper
            key={i}
            label={<span><M>{String.raw`r_{${i + 1}}`}</M></span>}
            value={r}
            onChange={(v) => setRs(rs.map((x, j) => (j === i ? Math.max(2, v) : x)))}
            min={2}
            max={12}
          />
        ))}
      </Row>
      <MD>{String.raw`2g(C')-2+\sum_{i=1}^{${rs.length}}\frac{r_i-1}{r_i} = ${val.toFixed(6)}`}</MD>
      <Row>
        <Readout label="value" value={val.toFixed(6)} />
        <Readout label="1/42 =" value={(1 / 42).toFixed(6)} />
        <Readout label="positive?" value={val > 0 ? 'yes' : 'no'} />
        <Readout label="|G| ≤" value={Number.isFinite(bound) ? Math.floor(bound + 1e-9) : '∞'} />
        <Readout label="84(g−1)" value={84 * (g - 1)} />
      </Row>
    </WidgetFrame>
  )
}

/** §21.7.7: the degree 2d − 2 of the discriminant, read off a pencil. */
export function DiscriminantDegreeWidget() {
  const [d, setD] = useState(3)
  return (
    <WidgetFrame
      title="deg(discriminant) = 2d − 2"
      onReset={() => setD(3)}
      caption={
        <>
          The pencil <M>{String.raw`g(x) - \lambda h(x)`}</M> is the fibre over{' '}
          <M>{String.raw`[\lambda,1]`}</M> of the degree <M>{String.raw`d`}</M> map{' '}
          <M>{String.raw`x \mapsto [g(x),h(x)]`}</M>. A double root is exactly a ramification point,
          so the number of <M>{String.raw`\lambda`}</M> with a double root is the number of branch
          points, which Riemann–Hurwitz counts as{' '}
          <M>{String.raw`2d-2`}</M>: apply <M>{String.raw`2\cdot 0 - 2 = d(2\cdot 0 - 2) + \deg R`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`d`}</M></span>} value={d} onChange={setD} min={2} max={9} />
      </Row>
      <MD>{String.raw`-2 = ${d}\cdot(-2) + \deg R \quad\Longrightarrow\quad \deg R = ${2 * d - 2}`}</MD>
      <Row>
        <Readout label="deg of map" value={d} />
        <Readout label="branch points" value={2 * d - 2} />
        <Readout label="d = 2 check" value="a₁² − 4a₀a₂" />
      </Row>
    </WidgetFrame>
  )
}
