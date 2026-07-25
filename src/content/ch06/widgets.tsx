/**
 * Interactive widgets for Chapter 6, "Morphisms of schemes".
 *
 * Every one of these is a crank the reader can turn: the point of the chapter is
 * that a morphism of schemes is *more data* than a map of sets, and the only way
 * to feel that is to move the parts and watch what refuses to move with them.
 */
import { useState } from 'react'
import {
  M, WidgetFrame, Row, Readout, Slider, Toggle, Choice, Stepper,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, NumberLine, Diagram,
} from '@/ui'

const fmt = (x: number, d = 2) => (Object.is(x, -0) ? 0 : x).toFixed(d)

/* ------------------------------------------------------------------ §6.1 -- */

/** The three layers of the definition: sets, then topology, then sheaves. */
export function MorphismLayersWidget() {
  const [layer, setLayer] = useState<'set' | 'top' | 'sheaf'>('set')
  const pts = [2.2, 3.2, 4.2, 5.2, 6.0]
  const f = (x: number) => 1.4 + (x - 1.2) * 0.6

  return (
    <WidgetFrame
      title="A morphism in three layers"
      onReset={() => setLayer('set')}
      caption={
        <>
          Layer (i) is a map of sets. Layer (ii) demands that the preimage of an open set is open.
          Layer (iii) is the part that is genuinely <em>extra data</em> on a scheme: a pullback{' '}
          <M>{String.raw`\pi^\sharp\colon \sO_Y \to \pi_*\sO_X`}</M>, which cannot be recovered from
          the map of topological spaces.
        </>
      }
    >
      <Row>
        <Choice
          value={layer}
          onChange={setLayer}
          options={[
            { value: 'set', label: '(i) sets' },
            { value: 'top', label: '(ii) continuous' },
            { value: 'sheaf', label: '(iii) sheaves' },
          ]}
        />
      </Row>
      <Plot xDomain={[0, 7]} yDomain={[0, 5]} height={250}>
        <Seg from={[0.5, 4]} to={[6.6, 4]} stroke="#44403c" />
        <Seg from={[0.5, 1]} to={[6.6, 1]} stroke="#44403c" />
        <Note x={0.5} y={4.3}>X</Note>
        <Note x={0.5} y={1.3}>Y</Note>
        {layer !== 'set' && (
          <>
            <Seg from={[2.0, 1]} to={[3.8, 1]} stroke="#7c3aed" width={6} />
            <Seg from={[2.2, 4]} to={[5.2, 4]} stroke="#a78bfa" width={6} />
            <Note x={2.9} y={0.5} anchor="middle">U open</Note>
            <Note x={3.7} y={4.3} anchor="middle">{'π⁻¹(U) open'}</Note>
          </>
        )}
        {pts.map((x, i) => (
          <Dot key={`s${i}`} x={x} y={4} r={3.2} />
        ))}
        {pts.map((x, i) => (
          <Dot key={`t${i}`} x={f(x)} y={1} r={3.2} />
        ))}
        {pts.map((x, i) => (
          <Seg key={`a${i}`} from={[x, 3.85]} to={[f(x), 1.18]} arrow dash="3 3" stroke="#a8a29e" />
        ))}
        {layer === 'sheaf' && (
          <>
            <Seg from={[5.9, 1.35]} to={[5.9, 3.7]} arrow stroke="#0f766e" />
            <Note x={6.05} y={2.4} fill="#0f766e">{'π♯'}</Note>
          </>
        )}
      </Plot>
      {layer === 'sheaf' && (
        <p className="text-[13px] text-stone-600">
          The extra datum runs <em>backwards</em>:{' '}
          <M>{String.raw`\Gamma(U,\sO_Y) \longrightarrow \Gamma(\pi^{-1}(U),\sO_X)`}</M>, compatibly
          with restriction to smaller open sets.
        </p>
      )}
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §6.2 -- */

/**
 * The worked example of Key Exercise 6.2.D: `C[y] -> C[x]`, `y |-> x^2`.
 * Points go forwards, functions come back.
 */
export function ParabolaPullbackWidget() {
  const [mode, setMode] = useState<'points' | 'preimage' | 'functions'>('points')
  const [a, setA] = useState(1.5)
  const [b, setB] = useState(4)

  return (
    <WidgetFrame
      title="Spec C[x] → Spec C[y], y ↦ x²"
      onReset={() => { setMode('points'); setA(1.5); setB(4) }}
      caption={
        <>
          On closed points the map is <M>{String.raw`a \mapsto a^2`}</M>; the preimage of{' '}
          <M>{String.raw`[(y-4)]`}</M> is <M>{String.raw`\{[(x-2)],[(x+2)]\}`}</M>. Functions travel
          the other way: <M>{String.raw`3/(y-4)`}</M> pulls back to{' '}
          <M>{String.raw`3/(x^2-4)`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'points', label: 'a ↦ a²' },
            { value: 'preimage', label: 'preimage of b' },
            { value: 'functions', label: 'pull back 3/(y−4)' },
          ]}
        />
      </Row>
      {mode === 'points' && (
        <>
          <Row>
            <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={3} step={0.05} format={(v) => fmt(v)} />
            <Readout label="image" value={fmt(a * a)} />
          </Row>
          <Plot xDomain={[-3.3, 3.3]} yDomain={[-1, 9.6]} height={280}>
            <Axes grid xLabel="x  (source)" yLabel="y  (target)" />
            <Curve f={(x) => x * x} />
            <Seg from={[a, 0]} to={[a, a * a]} dash="4 3" stroke="#a8a29e" />
            <Seg from={[0, a * a]} to={[a, a * a]} dash="4 3" stroke="#a8a29e" />
            <Dot x={a} y={0} r={4} fill="#0f766e" label="a" />
            <Dot x={0} y={a * a} r={4} fill="#b45309" label="a²" />
            <Dot x={a} y={a * a} r={3.5} hollow />
          </Plot>
        </>
      )}
      {mode === 'preimage' && (
        <>
          <Row>
            <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-1} max={9} step={0.05} format={(v) => fmt(v)} />
            <Readout label="preimage" value={b < 0 ? '∅ (over ℝ)' : `±${fmt(Math.sqrt(b))}`} />
          </Row>
          <Plot xDomain={[-3.3, 3.3]} yDomain={[-1, 9.6]} height={280}>
            <Axes grid xLabel="x" yLabel="y" />
            <Curve f={(x) => x * x} />
            <Seg from={[-3.3, b]} to={[3.3, b]} stroke="#b45309" dash="5 3" />
            <Dot x={0} y={b} r={4} fill="#b45309" label="b" />
            {b >= 0 && <Dot x={Math.sqrt(b)} y={0} r={4} fill="#0f766e" />}
            {b >= 0 && <Dot x={-Math.sqrt(b)} y={0} r={4} fill="#0f766e" />}
            {b >= 0 && <Note x={0} y={-0.7} anchor="middle">{`preimage: x = ±${fmt(Math.sqrt(b))}`}</Note>}
          </Plot>
        </>
      )}
      {mode === 'functions' && (
        <>
          <p className="text-[13px] text-stone-600">
            Top: the function <M>{String.raw`3/(y-4)`}</M> on{' '}
            <M>{String.raw`D([(y-4)]) = \A^1 - \{4\}`}</M>. Bottom: its pullback{' '}
            <M>{String.raw`3/(x^2-4)`}</M> on <M>{String.raw`\A^1 - \{-2,2\}`}</M>. One pole becomes
            two.
          </p>
          <Plot xDomain={[-1, 9] as [number, number]} yDomain={[-6, 6]} height={170}>
            <Axes xLabel="y" />
            <Curve f={(y) => 3 / (y - 4)} stroke="#b45309" />
            <Dot x={4} y={0} r={3.5} hollow fill="#b45309" label="4" />
          </Plot>
          <Plot xDomain={[-3.3, 3.3]} yDomain={[-6, 6]} height={170}>
            <Axes xLabel="x" />
            <Curve f={(x) => 3 / (x * x - 4)} stroke="#0f766e" />
            <Dot x={2} y={0} r={3.5} hollow fill="#0f766e" label="2" />
            <Dot x={-2} y={0} r={3.5} hollow fill="#0f766e" label="−2" />
          </Plot>
        </>
      )}
    </WidgetFrame>
  )
}

/** Exercise 6.2.E: a map of ringed spaces that is not one of locally ringed spaces. */
export function NotLocallyRingedWidget() {
  const [target, setTarget] = useState<'closed' | 'generic'>('closed')
  const ok = target === 'generic'
  return (
    <WidgetFrame
      title="Ringed versus locally ringed"
      onReset={() => setTarget('closed')}
      caption={
        <>
          <M>{String.raw`\Spec k(x)`}</M> is a single point whose local ring is a field: nothing
          nonzero vanishes there. So a morphism of <em>locally</em> ringed spaces must land where
          the maximal ideal pulls back into the maximal ideal — and the pullback of{' '}
          <M>{String.raw`y`}</M> is <M>{String.raw`x \ne 0`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={target}
          onChange={setTarget}
          options={[
            { value: 'closed', label: 'send it to [(y)]' },
            { value: 'generic', label: 'send it to [(0)]' },
          ]}
        />
        <Readout label="ringed space map?" value="yes" />
        <Readout label="locally ringed?" value={ok ? 'yes' : 'no'} />
      </Row>
      <NumberLine
        label={<>{'Spec k[y]₍y₎'}</>}
        points={[
          { at: 0.28, label: '[(y)] closed', kind: 'closed' },
          { at: 0.72, label: '[(0)] generic', kind: 'generic' },
        ]}
      />
      <NumberLine
        label={<>{'Spec k(x)'}</>}
        points={[{ at: target === 'closed' ? 0.28 : 0.72, label: 'the unique point', kind: 'closed' }]}
      />
      <p className="text-[13px] text-stone-600">
        Pullback on global sections: <M>{String.raw`k[y]_{(y)} \to k(x)`}</M>,{' '}
        <M>{String.raw`y \mapsto x`}</M>. The maximal ideal <M>{String.raw`(y)`}</M> is sent to{' '}
        <M>{String.raw`(x)`}</M>, which is the <em>unit</em> ideal in{' '}
        <M>{String.raw`k(x)`}</M>{' '}
        {target === 'closed'
          ? '— so the maximal ideal does not go into the maximal ideal, and this is not a morphism of locally ringed spaces.'
          : '— which is exactly what the generic point wants, and this map does come from the ring map.'}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §6.3 -- */

/** "Where a function vanishes pulls back to where the pulled back function vanishes." */
export function VanishingPullsBackWidget() {
  const [a, setA] = useState(1.5)
  const [c, setC] = useState(2.25)
  const gAtQ = a * a - c
  const eps = 1e-9
  return (
    <WidgetFrame
      title="Vanishing pulls back to vanishing"
      onReset={() => { setA(1.5); setC(2.25) }}
      caption={
        <>
          Take <M>{String.raw`\pi^\sharp\colon \C[y]\to\C[x]`}</M>,{' '}
          <M>{String.raw`y\mapsto x^2`}</M>, so <M>{String.raw`p=[(x-a)]`}</M> maps to{' '}
          <M>{String.raw`q=[(y-a^2)]`}</M>. Slide until the two readouts hit zero together: they
          always do, and that is the condition <M>{String.raw`\pi^\sharp(\fm_q)\subset\fm_p`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-2.5} max={2.5} step={0.05} format={(v) => fmt(v)} />
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-1} max={6} step={0.05} format={(v) => fmt(v)} />
      </Row>
      <Row>
        <Readout label="g(q), g = y − c" value={fmt(gAtQ)} />
        <Readout label="(π♯g)(p) = a² − c" value={fmt(gAtQ)} />
        <Readout label="both vanish?" value={Math.abs(gAtQ) < 5e-2 + eps ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2.8, 2.8]} yDomain={[-1.5, 6.5]} height={260}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => x * x} />
        <Seg from={[-2.8, c]} to={[2.8, c]} stroke="#b45309" dash="5 3" />
        <Note x={-2.7} y={c + 0.3} fill="#b45309">g = y − c vanishes here</Note>
        <Seg from={[a, -1.5]} to={[a, 6.5]} stroke="#0f766e" dash="5 3" />
        <Dot x={a} y={a * a} r={4} />
        <Dot x={a} y={0} r={3.5} fill="#0f766e" label="p" />
        <Dot x={0} y={a * a} r={3.5} fill="#44403c" label="q" />
      </Plot>
    </WidgetFrame>
  )
}

/** The localization square in the proof of Key Proposition 6.3.2. */
export function LocalizationSquareWidget() {
  const [b, setB] = useState<'y' | 'y-4' | 'y2+1'>('y')
  const rows = {
    y: { b: 'y', pi: 'x²', Bb: 'ℂ[y][1/y]', Ab: 'ℂ[x][1/x²]' },
    'y-4': { b: 'y − 4', pi: 'x² − 4', Bb: 'ℂ[y][1/(y−4)]', Ab: 'ℂ[x][1/(x²−4)]' },
    'y2+1': { b: 'y² + 1', pi: 'x⁴ + 1', Bb: 'ℂ[y][1/(y²+1)]', Ab: 'ℂ[x][1/(x⁴+1)]' },
  }[b]
  return (
    <WidgetFrame
      title="The square that forces the sheaf map"
      onReset={() => setB('y')}
      caption={
        <>
          The vertical maps are localizations, so the bottom row is <em>determined</em> by the top
          row. That is the whole proof: a morphism of locally ringed spaces between affine schemes
          cannot carry any information beyond its map on global sections.
        </>
      }
    >
      <Row>
        <Choice
          value={b}
          onChange={setB}
          options={[
            { value: 'y', label: 'b = y' },
            { value: 'y-4', label: 'b = y − 4' },
            { value: 'y2+1', label: 'b = y² + 1' },
          ]}
        />
      </Row>
      <Diagram
        cell={[180, 80]}
        nodes={[
          { id: 'B', at: [0, 0], label: 'ℂ[y]' },
          { id: 'A', at: [1, 0], label: 'ℂ[x]' },
          { id: 'Bb', at: [0, 1], label: rows.Bb },
          { id: 'Ab', at: [1, 1], label: rows.Ab },
        ]}
        arrows={[
          { from: 'B', to: 'A', label: 'π♯ : y ↦ x²' },
          { from: 'B', to: 'Bb', label: 'res' },
          { from: 'A', to: 'Ab', label: 'res' },
          { from: 'Bb', to: 'Ab', label: 'π♯ on D(b)' },
        ]}
      />
      <Row>
        <Readout label="b" value={rows.b} />
        <Readout label="π♯b" value={rows.pi} />
        <Readout label="π⁻¹D(b)" value={`D(${rows.pi})`} />
      </Row>
    </WidgetFrame>
  )
}

/** Exercise 6.3.E / Example 6.3.11: `A^2 - 0 -> P^1`, chart by chart. */
export function ProjectiveChartsWidget() {
  const [x0, setX0] = useState(1)
  const [x1, setX1] = useState(0.6)
  const zero = Math.abs(x0) < 1e-9 && Math.abs(x1) < 1e-9
  return (
    <WidgetFrame
      title="A² − 0 → P¹, chart by chart"
      onReset={() => { setX0(1); setX1(0.6) }}
      caption={
        <>
          A point of <M>{String.raw`\P^1`}</M> is a line through the origin. On the chart{' '}
          <M>{String.raw`x_0 \ne 0`}</M> the coordinate is <M>{String.raw`x_1/x_0`}</M>; on{' '}
          <M>{String.raw`x_1 \ne 0`}</M> it is <M>{String.raw`x_0/x_1`}</M>. The two agree, by
          inversion, exactly where both are defined — which is why the charts glue.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`x_0`}</M>} value={x0} onChange={setX0} min={-2} max={2} step={0.05} format={(v) => fmt(v)} />
        <Slider label={<M>{String.raw`x_1`}</M>} value={x1} onChange={setX1} min={-2} max={2} step={0.05} format={(v) => fmt(v)} />
      </Row>
      <Row>
        <Readout label="image" value={zero ? 'not defined' : `[${fmt(x0)} : ${fmt(x1)}]`} />
        <Readout label="on x₀ ≠ 0" value={Math.abs(x0) < 1e-9 ? '—' : fmt(x1 / x0)} />
        <Readout label="on x₁ ≠ 0" value={Math.abs(x1) < 1e-9 ? '—' : fmt(x0 / x1)} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.4, 2.4]} height={280}>
        <Axes grid xLabel="x₀" yLabel="x₁" />
        {!zero && (
          <Seg
            from={[-3 * x0, -3 * x1]}
            to={[3 * x0, 3 * x1]}
            stroke="#7c3aed"
          />
        )}
        <Dot x={x0} y={x1} r={4.5} fill="#0f766e" label="(x₀, x₁)" />
        <Dot x={0} y={0} r={4} hollow fill="#b91c1c" label="0 removed" />
      </Plot>
    </WidgetFrame>
  )
}

/** §6.3.10: A-valued points of `Spec Z[x,y]/(x^2+y^2-16)`. */
export function AValuedPointsWidget() {
  const [ring, setRing] = useState<'mod' | 'Z' | 'Q'>('mod')
  const [n, setN] = useState(13)
  const [m, setM] = useState(2)

  const sols: { x: number; y: number }[] = []
  if (ring === 'mod') {
    for (let x = 0; x < n; x++) {
      for (let y = 0; y < n; y++) {
        if ((x * x + y * y - 16) % n === 0) sols.push({ x, y })
      }
    }
  }
  const qx = (4 * (m * m - 1)) / (m * m + 1)
  const qy = (-8 * m) / (m * m + 1)

  return (
    <WidgetFrame
      title="A-valued points of x² + y² = 16"
      onReset={() => { setRing('mod'); setN(13); setM(2) }}
      caption={
        <>
          An <M>{String.raw`A`}</M>-valued point of{' '}
          <M>{String.raw`\Spec \Z[x,y]/(x^2+y^2-16)`}</M> <em>is</em> a solution of{' '}
          <M>{String.raw`x^2+y^2=16`}</M> in <M>{String.raw`A`}</M>. Change the ring and the set of
          points changes completely, while the scheme does not move at all.
        </>
      }
    >
      <Row>
        <Choice
          value={ring}
          onChange={setRing}
          options={[
            { value: 'mod', label: 'A = ℤ/n' },
            { value: 'Z', label: 'A = ℤ' },
            { value: 'Q', label: 'A = ℚ' },
          ]}
        />
      </Row>
      {ring === 'mod' && (
        <>
          <Row>
            <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={30} />
            <Readout label="solutions" value={sols.length} />
          </Row>
          <Plot xDomain={[-0.7, n - 0.3]} yDomain={[-0.7, n - 0.3]} height={300} pad={18}>
            {sols.map((s, i) => (
              <Dot key={i} x={s.x} y={s.y} r={Math.max(1.8, 90 / n)} fill="#7c3aed" />
            ))}
            <Note x={-0.5} y={n - 0.9}>{`ℤ/${n} × ℤ/${n}`}</Note>
          </Plot>
        </>
      )}
      {ring === 'Z' && (
        <>
          <Row>
            <Readout label="solutions" value={4} />
          </Row>
          <Plot xDomain={[-5.5, 5.5]} yDomain={[-5.5, 5.5]} height={280}>
            <Axes grid xLabel="x" yLabel="y" />
            <ParamCurve x={(t) => 4 * Math.cos(t)} y={(t) => 4 * Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#a8a29e" />
            <Dot x={4} y={0} r={4} fill="#7c3aed" label="(4,0)" />
            <Dot x={-4} y={0} r={4} fill="#7c3aed" label="(−4,0)" />
            <Dot x={0} y={4} r={4} fill="#7c3aed" label="(0,4)" />
            <Dot x={0} y={-4} r={4} fill="#7c3aed" label="(0,−4)" />
          </Plot>
        </>
      )}
      {ring === 'Q' && (
        <>
          <Row>
            <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-4} max={4} step={0.05} format={(v) => fmt(v)} />
            <Readout label="point" value={`(${fmt(qx)}, ${fmt(qy)})`} />
          </Row>
          <Plot xDomain={[-5.5, 5.5]} yDomain={[-5.5, 5.5]} height={280}>
            <Axes grid xLabel="x" yLabel="y" />
            <ParamCurve x={(t) => 4 * Math.cos(t)} y={(t) => 4 * Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#a8a29e" />
            <Seg from={[4, 0]} to={[qx, qy]} stroke="#0f766e" />
            <Dot x={4} y={0} r={4} fill="#0f766e" label="(4,0)" />
            <Dot x={qx} y={qy} r={4} fill="#7c3aed" />
          </Plot>
          <p className="text-[13px] text-stone-600">
            Every rational <M>{String.raw`m`}</M> gives a rational point, and every rational point
            arises this way — the same sweep that produces Pythagorean triples in §6.5.8.
          </p>
        </>
      )}
    </WidgetFrame>
  )
}

/** §6.3.13: what a map does to a tangent vector when a nilpotent is around. */
export function CrushedTangentVectorWidget() {
  const [a, setA] = useState(1.2)
  const crushed = Math.abs(a) < 1e-9
  return (
    <WidgetFrame
      title="x ↦ aε: a tangent vector, possibly crushed"
      onReset={() => setA(1.2)}
      caption={
        <>
          <M>{String.raw`\Spec \C[\epsilon]/(\epsilon^2)`}</M> is a point carrying a tangent vector.
          The ring map <M>{String.raw`\C[x]\to\C[\epsilon]/(\epsilon^2)`}</M>,{' '}
          <M>{String.raw`x\mapsto a\epsilon`}</M>, sends the point to the origin and scales the
          vector by <M>{String.raw`a`}</M>. At <M>{String.raw`a=0`}</M> the vector is crushed and
          the map factors through the reduced point.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-2} max={2} step={0.05} format={(v) => fmt(v)} />
        <Readout label="image vector" value={crushed ? '0 (crushed)' : `${fmt(a)}·∂/∂x`} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[0, 4]} height={210}>
        <Seg from={[-2.4, 3]} to={[2.4, 3]} stroke="#e7e5e4" width={1} />
        <Dot x={0} y={3} r={4.5} />
        <Seg from={[0, 3]} to={[1.2, 3]} arrow stroke="#7c3aed" width={2} />
        <Note x={-2.4} y={3.4}>{'Spec ℂ[ε]/(ε²)'}</Note>
        <Seg from={[-2.4, 1]} to={[2.4, 1]} stroke="#44403c" />
        <Note x={-2.4} y={1.4}>{'A¹ = Spec ℂ[x]'}</Note>
        <Dot x={0} y={1} r={4.5} fill={crushed ? '#b91c1c' : '#1c1917'} />
        {!crushed && <Seg from={[0, 1]} to={[a, 1]} arrow stroke="#7c3aed" width={2.5} />}
        {crushed && <Note x={0.2} y={0.5} fill="#b91c1c">vector crushed to a point</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §6.4 -- */

/** Example 6.4.1: `[s,t] |-> [s^d, s^{d-k} t^k, t^d]`, seen in the chart `x != 0`. */
export function MonomialProjMapWidget() {
  const [d, setD] = useState(20)
  const [k, setK] = useState(11)
  const kk = Math.min(k, d - 1)
  return (
    <WidgetFrame
      title="P¹ → P², [s,t] ↦ [sᵈ, s^{d−k}t^k, t^d]"
      onReset={() => { setD(20); setK(11) }}
      caption={
        <>
          On the chart <M>{String.raw`x\ne 0`}</M>, with{' '}
          <M>{String.raw`u=t/s`}</M>, the image is the monomial curve{' '}
          <M>{String.raw`u\mapsto(u^{k},u^{d})`}</M>. The book's map is{' '}
          <M>{String.raw`d=20`}</M>, <M>{String.raw`k=11`}</M>. All three monomials must have the
          same degree <M>{String.raw`d`}</M> or the map is not well defined.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={2} max={20} />
        <Slider label={<M>{String.raw`k`}</M>} value={kk} onChange={setK} min={1} max={Math.max(1, d - 1)} />
      </Row>
      <Row>
        <Readout label="map" value={`[s^${d}, s^${d - kk}t^${kk}, t^${d}]`} />
        <Readout label="chart curve" value={`(u^${kk}, u^${d})`} />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.6, 1.6]} height={280}>
        <Axes grid xLabel="y/x" yLabel="z/x" />
        <ParamCurve
          x={(u) => Math.pow(u, kk)}
          y={(u) => Math.pow(u, d)}
          t0={-1.45}
          t1={1.45}
          samples={600}
        />
      </Plot>
    </WidgetFrame>
  )
}

/** Example 6.4.2: `[x,y,z] |-> [x,y]` has no chance at the point `x = y = 0`. */
export function UndefinedLocusWidget() {
  const [r, setR] = useState(1.2)
  const [theta, setTheta] = useState(0.9)
  const x = r * Math.cos(theta)
  const y = r * Math.sin(theta)
  const gone = r < 1e-6
  return (
    <WidgetFrame
      title="[x, y, z] ↦ [x, y] near x = y = 0"
      onReset={() => { setR(1.2); setTheta(0.9) }}
      caption={
        <>
          Drive <M>{String.raw`r`}</M> to zero along different directions: the image{' '}
          <M>{String.raw`[x,y]`}</M> keeps whatever direction you came in on. There is no value that
          works at <M>{String.raw`x=y=0`}</M>, which is exactly the failure of hypothesis (6.4.0.1).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={0} max={2} step={0.02} format={(v) => fmt(v)} />
        <Slider label={<M>{String.raw`\theta`}</M>} value={theta} onChange={setTheta} min={0} max={6.28} step={0.02} format={(v) => fmt(v)} />
      </Row>
      <Row>
        <Readout label="point" value={`(${fmt(x)}, ${fmt(y)})`} />
        <Readout label="image [x : y]" value={gone ? 'undefined' : `[${fmt(Math.cos(theta))} : ${fmt(Math.sin(theta))}]`} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={280}>
        <Axes grid xLabel="x" yLabel="y" />
        <Seg from={[0, 0]} to={[2.1 * Math.cos(theta), 2.1 * Math.sin(theta)]} stroke="#a78bfa" dash="4 3" />
        <Dot x={x} y={y} r={4.5} fill="#7c3aed" />
        <Dot x={0} y={0} r={5} hollow fill="#b91c1c" label="undefined" />
      </Plot>
    </WidgetFrame>
  )
}

/** §6.4.4: which degrees survive in the nth Veronese subring. */
export function VeroneseWidget() {
  const [n, setN] = useState(3)
  const maxDeg = 18
  const pts = []
  for (let dGr = 0; dGr <= maxDeg; dGr++) {
    const keep = dGr % n === 0
    pts.push({
      at: dGr / maxDeg,
      label: keep ? String(dGr) : '',
      kind: keep ? ('closed' as const) : ('generic' as const),
    })
  }
  const newPts = []
  for (let j = 0; j * n <= maxDeg; j++) newPts.push({ at: (j * n) / maxDeg, label: String(j), kind: 'closed' as const })
  return (
    <WidgetFrame
      title="The nth Veronese subring keeps every nth degree"
      onReset={() => setN(3)}
      caption={
        <>
          <M>{String.raw`S_{n\bullet}=\oplus_{j\ge 0}S_{nj}`}</M>: the old degree{' '}
          <M>{String.raw`n`}</M> becomes the new degree <M>{String.raw`1`}</M>. Nothing is lost
          geometrically — Exercise 6.4.D says <M>{String.raw`\Proj`}</M> does not notice.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={6} />
        <Readout label="kept degrees" value={`0, ${n}, ${2 * n}, ${3 * n}, …`} />
      </Row>
      <NumberLine label={<>old degrees (hollow = discarded)</>} points={pts} />
      <NumberLine label={<>new degrees</>} points={newPts} />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §6.5 -- */

/** Figure 6.1, made to move: sweep the slope and read off Pythagorean triples. */
export function PythagorasWidget() {
  const [m1, setM1] = useState(2)
  const [m2, setM2] = useState(1)
  const m = m2 === 0 ? Infinity : m1 / m2
  const finite = Number.isFinite(m)
  const qx = finite ? (m * m - 1) / (m * m + 1) : 1
  const qy = finite ? (-2 * m) / (m * m + 1) : 0
  const a = Math.abs(m1 * m1 - m2 * m2)
  const b = Math.abs(2 * m1 * m2)
  const c = m1 * m1 + m2 * m2
  return (
    <WidgetFrame
      title="Sweeping the line through p = (1, 0)"
      onReset={() => { setM1(2); setM2(1) }}
      caption={
        <>
          Every rational slope <M>{String.raw`m=m_1/m_2`}</M> gives a rational point{' '}
          <M>{String.raw`q=\bigl((m^2-1)/(m^2+1),\,-2m/(m^2+1)\bigr)`}</M>, and clearing
          denominators gives the triple{' '}
          <M>{String.raw`(m_1^2-m_2^2,\;2m_1m_2,\;m_1^2+m_2^2)`}</M>. That is the classical formula,
          read off a birational map.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`m_1`}</M>} value={m1} onChange={setM1} min={0} max={12} />
        <Stepper label={<M>{String.raw`m_2`}</M>} value={m2} onChange={setM2} min={0} max={12} />
        <Readout label="m" value={finite ? fmt(m) : '∞'} />
      </Row>
      <Row>
        <Readout label="q" value={`(${fmt(qx, 3)}, ${fmt(qy, 3)})`} />
        <Readout label="triple" value={`${a}, ${b}, ${c}`} />
        <Readout label="a² + b² = c²?" value={a * a + b * b === c * c && c > 0 ? 'yes' : '—'} />
      </Row>
      <Plot xDomain={[-1.8, 1.8]} yDomain={[-1.5, 1.5]} height={260}>
        <Axes xLabel="x" yLabel="y" />
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#44403c" />
        <Note x={-1.15} y={-0.85}>C</Note>
        {finite && <Seg from={[1.7, m * (1.7 - 1)]} to={[-1.7, m * (-1.7 - 1)]} stroke="#7c3aed" />}
        <Dot x={1} y={0} r={4.5} fill="#0f766e" label="p" />
        <Dot x={qx} y={qy} r={4.5} fill="#b45309" label="q" />
        {finite && <Note x={1.05} y={-0.55} fill="#7c3aed">slope m</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/** The two formulas for the same rational map, and where each one dies. */
export function DomainOfDefinitionWidget() {
  const [theta, setTheta] = useState(1.1)
  const x = Math.cos(theta)
  const y = Math.sin(theta)
  const f1Dead = Math.abs(y) < 1e-3 && Math.abs(x - 1) < 1e-3
  const f2Dead = Math.abs(y) < 1e-3 && Math.abs(x + 1) < 1e-3
  const val = (u: number, v: number) =>
    Math.abs(u) < 1e-9 && Math.abs(v) < 1e-9 ? 'undefined' : `[${fmt(u, 3)} : ${fmt(v, 3)}]`
  return (
    <WidgetFrame
      title="Two formulas, one rational map"
      onReset={() => setTheta(1.1)}
      caption={
        <>
          <M>{String.raw`[y,\,x-1]`}</M> dies only at <M>{String.raw`p=(1,0)`}</M>;{' '}
          <M>{String.raw`[x+1,\,-y]`}</M> dies only at <M>{String.raw`(-1,0)`}</M>. Where both live
          they agree, so between them they define the map everywhere on{' '}
          <M>{String.raw`C`}</M>. This is the Curve-to-Projective Extension Theorem in miniature.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\theta`}</M>} value={theta} onChange={setTheta} min={0} max={6.283} step={0.001} format={(v) => fmt(v)} />
      </Row>
      <Row>
        <Readout label="[y, x−1]" value={f1Dead ? 'undefined' : val(y, x - 1)} />
        <Readout label="[x+1, −y]" value={f2Dead ? 'undefined' : val(x + 1, -y)} />
      </Row>
      <Plot xDomain={[-1.8, 1.8]} yDomain={[-1.4, 1.4]} height={240}>
        <Axes xLabel="x" yLabel="y" />
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#44403c" />
        <Dot x={1} y={0} r={5} hollow fill="#b91c1c" label="p" />
        <Dot x={-1} y={0} r={5} hollow fill="#b45309" label="(−1,0)" />
        <Dot x={x} y={y} r={4.5} fill="#7c3aed" />
      </Plot>
      <p className="text-[13px] text-stone-600">
        Ratio check: <M>{String.raw`[y,\,x-1] = [x+1,\,-y]`}</M> because{' '}
        <M>{String.raw`y\cdot(-y) = -y^2 = x^2-1 = (x-1)(x+1)`}</M> on the circle.
      </p>
    </WidgetFrame>
  )
}

/** Exercise 6.5.G: projecting the nodal cubic `y^2 = x^3 + x^2` from its node. */
export function NodalCubicWidget() {
  const [t, setT] = useState(1.6)
  const px = t * t - 1
  const py = t * (t * t - 1)
  const atNode = Math.abs(px) < 1e-6 && Math.abs(py) < 1e-6
  return (
    <WidgetFrame
      title="Projecting y² = x³ + x² from the node"
      onReset={() => setT(1.6)}
      caption={
        <>
          Setting <M>{String.raw`y=tx`}</M> gives{' '}
          <M>{String.raw`x=t^2-1,\ y=t(t^2-1)`}</M>: a birational map from{' '}
          <M>{String.raw`\A^1`}</M> with coordinate <M>{String.raw`t`}</M>. Both{' '}
          <M>{String.raw`t=1`}</M> and <M>{String.raw`t=-1`}</M> land on the node, which is why the
          inverse rational map cannot be extended over it.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2.2} max={2.2} step={0.01} format={(v) => fmt(v)} />
        <Readout label="point" value={`(${fmt(px)}, ${fmt(py)})`} />
        <Readout label="at the node?" value={atNode ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-1.6, 4.2]} yDomain={[-4, 4]} height={280}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={(s) => s * s - 1} y={(s) => s * (s * s - 1)} t0={-2.2} t1={2.2} samples={500} />
        <Seg from={[-1.6, -1.6 * t]} to={[4.2, 4.2 * t]} stroke="#a78bfa" dash="4 3" />
        <Dot x={0} y={0} r={5} hollow fill="#b91c1c" label="node" />
        <Dot x={px} y={py} r={4.5} fill="#7c3aed" />
      </Plot>
    </WidgetFrame>
  )
}

/** Exercise 6.5.I: the Cremona transformation on the chart `z = 1`. */
export function CremonaWidget() {
  const [m, setM] = useState(1)
  const [c, setC] = useState(1)
  const [x0, setX0] = useState(1.5)
  const y0 = m * x0 + c
  return (
    <WidgetFrame
      title="The Cremona transformation, (x, y) ↦ (1/x, 1/y)"
      onReset={() => { setM(1); setC(1); setX0(1.5) }}
      caption={
        <>
          <M>{String.raw`[x,y,z]\mapsto[1/x,1/y,1/z]=[yz,xz,xy]`}</M>. In the second form it is
          visibly defined wherever two of <M>{String.raw`x,y,z`}</M> are nonzero, so it dies only at
          the three coordinate points. Lines go to conics through those points.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-3} max={3} step={0.05} format={(v) => fmt(v)} />
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-3} max={3} step={0.05} format={(v) => fmt(v)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`x`}</M>} value={x0} onChange={setX0} min={-3} max={3} step={0.02} format={(v) => fmt(v)} />
        <Readout label="source" value={`(${fmt(x0)}, ${fmt(y0)})`} />
        <Readout label="image" value={Math.abs(x0) < 1e-6 || Math.abs(y0) < 1e-6 ? 'off this chart' : `(${fmt(1 / x0)}, ${fmt(1 / y0)})`} />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-3.2, 3.2]} height={290}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => m * x + c} stroke="#0f766e" />
        <Curve f={(X) => X / (m + c * X)} stroke="#7c3aed" />
        <Dot x={x0} y={y0} r={4} fill="#0f766e" />
        {Math.abs(x0) > 1e-6 && Math.abs(y0) > 1e-6 && (
          <Dot x={1 / x0} y={1 / y0} r={4} fill="#7c3aed" />
        )}
        <Note x={-3.05} y={2.85} fill="#0f766e">line y = mx + c</Note>
        <Note x={-3.05} y={2.45} fill="#7c3aed">its image</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §6.6 -- */

/** §6.6.1: a map to `A^1` *is* a function. */
export function MapsToA1Widget() {
  const [c0, setC0] = useState(0)
  const [c1, setC1] = useState(1)
  const [c2, setC2] = useState(0.5)
  const [a, setA] = useState(1)
  const f = (x: number) => c0 + c1 * x + c2 * x * x
  return (
    <WidgetFrame
      title="Maps to A¹ correspond to functions"
      onReset={() => { setC0(0); setC1(1); setC2(0.5); setA(1) }}
      caption={
        <>
          By Exercise 6.3.F, a morphism <M>{String.raw`X\to\A^1_{\Z}`}</M> is the same as a ring map{' '}
          <M>{String.raw`\Z[t]\to\Gamma(X,\sO_X)`}</M>, and a ring map out of{' '}
          <M>{String.raw`\Z[t]`}</M> is just a choice of where <M>{String.raw`t`}</M> goes. So the
          data of the morphism <em>is</em> the function <M>{String.raw`\pi^\sharp(t)`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`c_0`}</M>} value={c0} onChange={setC0} min={-2} max={2} step={0.1} format={(v) => fmt(v, 1)} />
        <Slider label={<M>{String.raw`c_1`}</M>} value={c1} onChange={setC1} min={-2} max={2} step={0.1} format={(v) => fmt(v, 1)} />
        <Slider label={<M>{String.raw`c_2`}</M>} value={c2} onChange={setC2} min={-2} max={2} step={0.1} format={(v) => fmt(v, 1)} />
      </Row>
      <Row>
        <Readout label="π♯(t)" value={`${fmt(c0, 1)} + ${fmt(c1, 1)}x + ${fmt(c2, 1)}x²`} />
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={3} step={0.05} format={(v) => fmt(v)} />
        <Readout label="a ↦" value={fmt(f(a))} />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-4, 6]} height={260}>
        <Axes grid xLabel="X = A¹ (source)" yLabel="A¹ (target)" />
        <Curve f={f} />
        <Seg from={[a, 0]} to={[a, f(a)]} dash="4 3" stroke="#a8a29e" />
        <Seg from={[0, f(a)]} to={[a, f(a)]} dash="4 3" stroke="#a8a29e" />
        <Dot x={a} y={0} r={4} fill="#0f766e" />
        <Dot x={0} y={f(a)} r={4} fill="#b45309" />
      </Plot>
    </WidgetFrame>
  )
}

/** §6.6.4 / Exercise 6.6.G: the group axioms, checked on points. */
export function GroupSchemeWidget() {
  const [which, setWhich] = useState<'Ga' | 'Gm'>('Ga')
  const [a, setA] = useState(1.5)
  const [b, setB] = useState(-0.5)
  const ga = which === 'Ga'
  const safe = (v: number) => (Math.abs(v) < 0.1 ? (v < 0 ? -0.1 : 0.1) : v)
  const A = ga ? a : safe(a)
  const B = ga ? b : safe(b)
  const m = ga ? A + B : A * B
  const inv = ga ? -A : 1 / A
  const e = ga ? 0 : 1
  return (
    <WidgetFrame
      title="Group schemes: A¹ and Gm"
      onReset={() => { setWhich('Ga'); setA(1.5); setB(-0.5) }}
      caption={
        <>
          <M>{String.raw`\A^1_{\Z}`}</M> is a group scheme under addition;{' '}
          <M>{String.raw`\G_m=\Spec\Z[t,t^{-1}]`}</M> is one under multiplication. The three
          structure morphisms are <M>{String.raw`m`}</M>, <M>{String.raw`i`}</M> and{' '}
          <M>{String.raw`e`}</M>, and the axioms are exactly the diagrams above, read on{' '}
          <M>{String.raw`Z`}</M>-valued points.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'Ga', label: 'A¹, t ↦ t₁ + t₂' },
            { value: 'Gm', label: 'Gm, t ↦ t₁t₂' },
          ]}
        />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={3} step={0.05} format={(v) => fmt(v)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-3} max={3} step={0.05} format={(v) => fmt(v)} />
      </Row>
      <Row>
        <Readout label="m(a, b)" value={fmt(m)} />
        <Readout label="i(a)" value={fmt(inv)} />
        <Readout label="e" value={String(e)} />
        <Readout label="m(a, i(a))" value={fmt(ga ? A + -A : A * (1 / A))} />
      </Row>
      <Diagram
        cell={[160, 78]}
        nodes={[
          { id: 'x3', at: [0, 0], label: 'X × X × X' },
          { id: 'x2a', at: [1, 0], label: 'X × X' },
          { id: 'x2b', at: [0, 1], label: 'X × X' },
          { id: 'x', at: [1, 1], label: 'X' },
        ]}
        arrows={[
          { from: 'x3', to: 'x2a', label: '(m, id)' },
          { from: 'x3', to: 'x2b', label: '(id, m)' },
          { from: 'x2a', to: 'x', label: 'm' },
          { from: 'x2b', to: 'x', label: 'm' },
        ]}
      />
      <p className="text-[13px] text-stone-600">
        Associativity says the two ways round this square agree; on{' '}
        <M>{String.raw`Z`}</M>-valued points it is the familiar{' '}
        <M>{String.raw`(a\cdot b)\cdot c = a\cdot(b\cdot c)`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Exercise 6.6.P: `mu_n` is nonreduced in characteristic dividing n. */
export function MuNWidget() {
  const [n, setN] = useState(6)
  const [p, setP] = useState<'0' | '2' | '3' | '5'>('0')
  const char = p === '0' ? 0 : Number(p)
  let e = 0
  let m = n
  if (char > 0) while (m % char === 0) { m /= char; e++ }
  const distinct = char === 0 ? n : m
  const mult = char === 0 ? 1 : Math.pow(char, e)
  return (
    <WidgetFrame
      title="μₙ = ker(·n), reduced or not"
      onReset={() => { setN(6); setP('0') }}
      caption={
        <>
          <M>{String.raw`\mu_n = \Spec k[t]/(t^n-1)`}</M>. In characteristic{' '}
          <M>{String.raw`0`}</M> that ring is reduced with{' '}
          <M>{String.raw`n`}</M> points. If <M>{String.raw`p\mid n`}</M>, write{' '}
          <M>{String.raw`n=p^e m`}</M>; then <M>{String.raw`t^n-1=(t^m-1)^{p^e}`}</M> and the scheme
          has only <M>{String.raw`m`}</M> points, each fattened <M>{String.raw`p^e`}</M>-fold.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={12} />
        <Choice
          value={p}
          onChange={setP}
          options={[
            { value: '0', label: 'char 0' },
            { value: '2', label: 'char 2' },
            { value: '3', label: 'char 3' },
            { value: '5', label: 'char 5' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="points" value={distinct} />
        <Readout label="multiplicity" value={mult} />
        <Readout label="reduced?" value={mult === 1 ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-1.3, 1.3]} height={250}>
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#d6d3d1" />
        {Array.from({ length: distinct }, (_, j) => {
          const ang = (2 * Math.PI * j) / distinct
          return (
            <Dot
              key={j}
              x={Math.cos(ang)}
              y={Math.sin(ang)}
              r={mult === 1 ? 4.5 : 4.5 + 2.5 * Math.log2(mult)}
              fill={mult === 1 ? '#7c3aed' : '#7c3aed88'}
            />
          )
        })}
        <Note x={-1.45} y={1.1}>{mult === 1 ? 'n distinct roots of unity' : 'fewer points, each thickened'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ §6.7 -- */

/** §6.7: the open Schubert cell, drawn as a matrix in row reduced echelon form. */
export function GrassmannianWidget() {
  const [n, setN] = useState(5)
  const [k, setK] = useState(2)
  const kk = Math.min(k, n)
  const dim = kk * (n - kk)
  return (
    <WidgetFrame
      title="The open Schubert cell of G(k, n)"
      onReset={() => { setN(5); setK(2) }}
      caption={
        <>
          Rows span the <M>{String.raw`k`}</M>-plane; the identity block is forced by row reduction,
          and every remaining entry <M>{String.raw`a_{ji}`}</M> is a free coordinate. Counting them
          gives <M>{String.raw`\dim G(k,n)=k(n-k)`}</M>, and the cell is an{' '}
          <M>{String.raw`\A^{k(n-k)}_A`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={7} />
        <Slider label={<M>{String.raw`k`}</M>} value={kk} onChange={setK} min={1} max={7} />
        <Readout label="dim" value={`${kk}·(${n}−${kk}) = ${dim}`} />
      </Row>
      <div className="overflow-x-auto">
        <table className="mx-auto border-separate border-spacing-1 font-mono text-[11.5px]">
          <tbody>
            {Array.from({ length: kk }, (_, j) => (
              <tr key={j}>
                {Array.from({ length: n }, (_, i) => {
                  const free = i >= kk
                  return (
                    <td
                      key={i}
                      className={`w-11 rounded px-1 py-1 text-center ${
                        free ? 'bg-violet-200 text-violet-900' : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {free ? `a${j + 1}${i + 1}` : i === j ? '1' : '0'}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[13px] text-stone-600">
        {n - kk < 0
          ? 'Take k ≤ n.'
          : `Shaded cells are the ${dim} free coordinates; the unshaded block is the identity, the normal form that makes the description unique.`}
      </p>
    </WidgetFrame>
  )
}

/** §6.7.1: partial flag varieties, and where the Grassmannian sits among them. */
export function FlagVarietyWidget() {
  const [n, setN] = useState(4)
  const [chosen, setChosen] = useState<Record<number, boolean>>({ 2: true })
  const dims = Array.from({ length: n - 1 }, (_, i) => i + 1).filter((d) => chosen[d])
  let dim = 0
  let prev = 0
  for (const a of [...dims, n]) {
    dim += (a - prev) * prev
    prev = a
  }
  return (
    <WidgetFrame
      title="Flags: nested subspaces of n-space"
      onReset={() => { setN(4); setChosen({ 2: true }) }}
      caption={
        <>
          Choosing a single dimension gives a Grassmannian; choosing all of{' '}
          <M>{String.raw`1,\dots,n-1`}</M> gives the full flag variety. Everything in between is a
          partial flag variety, and §6.7 generalizes to all of them verbatim.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={6} />
      </Row>
      <Row>
        {Array.from({ length: n - 1 }, (_, i) => i + 1).map((d) => (
          <Toggle
            key={d}
            label={<M>{String.raw`\dim = ${d}`}</M>}
            value={!!chosen[d]}
            onChange={(v) => setChosen((s) => ({ ...s, [d]: v }))}
          />
        ))}
      </Row>
      <Row>
        <Readout label="flag" value={dims.length ? dims.join(' ⊂ ') + ` ⊂ ${n}` : `(nothing) ⊂ ${n}`} />
        <Readout label="dim" value={dim} />
      </Row>
      <Plot xDomain={[0, n + 0.6]} yDomain={[0, 3]} height={150} pad={16}>
        {dims.map((d, i) => (
          <Seg key={d} from={[0.2, 2.4 - i * 0.45]} to={[0.2 + d, 2.4 - i * 0.45]} stroke="#7c3aed" width={7} />
        ))}
        <Seg from={[0.2, 0.5]} to={[0.2 + n, 0.5]} stroke="#44403c" width={7} />
        <Note x={0.3 + n} y={0.4}>{`n = ${n}`}</Note>
      </Plot>
    </WidgetFrame>
  )
}
