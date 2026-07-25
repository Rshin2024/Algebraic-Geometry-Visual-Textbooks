import { useState } from 'react'
import {
  M, MD, EqTag, Section, Proposition, Proof, Exercise, Remark, Definition, Env,
  C, Expand, RunIn,
  WidgetFrame, Row, Slider, Stepper, Readout, Choice, Toggle, NumberLine,
  Plot, Axes, Curve, Dot, Note, Seg, Diagram,
} from '@/ui'

/** An arrow-with-a-bar, "↤", assembled out of base TeX so it always renders. */
const MAPSFROM = String.raw`\longleftarrow\!\!\mid`

/* ----------------------------------------------------------------- widgets -- */

/** div of a rational function on the affine line: zeros minus poles. */
function DivOfRationalFunctionWidget() {
  const [a, setA] = useState(3)   // order along (x)
  const [b, setB] = useState(-1)  // order along (x+1)
  const [c, setC] = useState(0)   // order along (x-1)

  const factor = (base: string, e: number) => (e === 0 ? '' : e === 1 ? base : `${base}^{${e}}`)
  const up = [
    a > 0 ? factor('x', a) : '',
    b > 0 ? factor('(x+1)', b) : '',
    c > 0 ? factor('(x-1)', c) : '',
  ].filter(Boolean).join('')
  const down = [
    a < 0 ? factor('x', -a) : '',
    b < 0 ? factor('(x+1)', -b) : '',
    c < 0 ? factor('(x-1)', -c) : '',
  ].filter(Boolean).join('')
  const tex = down ? String.raw`\dfrac{${up || '1'}}{${down}}` : (up || '1')

  const f = (x: number) => Math.pow(x, a) * Math.pow(x + 1, b) * Math.pow(x - 1, c)
  const term = (n: number, s: string) => (n === 0 ? '' : `${n > 0 ? '+' : '−'}${Math.abs(n)}[${s}]`)
  const divTex = [term(a, '(x)'), term(b, '(x+1)'), term(c, '(x-1)')].filter(Boolean).join(' ')

  return (
    <WidgetFrame
      title="div of a rational function on A¹"
      onReset={() => { setA(3); setB(-1); setC(0) }}
      caption={
        <>
          The starting position is the book&rsquo;s own{' '}
          <M>{String.raw`\div(x^3/(x+1)) = 3[(x)] - [(x+1)]`}</M>. Every closed point of{' '}
          <M>{String.raw`\A^1_k`}</M> is a codimension 1 irreducible closed subset, so a Weil divisor
          here is exactly a finite list of integers attached to points. The plot is only a real
          picture of the same bookkeeping: a positive order is a zero, a negative order a pole.
        </>
      }
    >
      <Row>
        <Slider label={<span>order at <M>{String.raw`(x)`}</M></span>} value={a} onChange={setA} min={-3} max={3} />
        <Slider label={<span>order at <M>{String.raw`(x+1)`}</M></span>} value={b} onChange={setB} min={-3} max={3} />
        <Slider label={<span>order at <M>{String.raw`(x-1)`}</M></span>} value={c} onChange={setC} min={-3} max={3} />
      </Row>
      <MD>{String.raw`f = ${tex} \qquad\qquad \div f = ${divTex || '0'}`}</MD>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-4, 4]} height={220}>
        <Axes grid xLabel="x" />
        <Curve f={f} />
        <Dot x={0} y={0} r={3} hollow />
        <Dot x={-1} y={0} r={3} hollow />
        <Dot x={1} y={0} r={3} hollow />
      </Plot>
      <NumberLine
        points={[
          { at: 0.2, label: `${b >= 0 ? '+' : '−'}${Math.abs(b)} at (x+1)` },
          { at: 0.5, label: `${a >= 0 ? '+' : '−'}${Math.abs(a)} at (x)` },
          { at: 0.8, label: `${c >= 0 ? '+' : '−'}${Math.abs(c)} at (x−1)` },
        ]}
        label={<>Spec k[x]</>}
      />
    </WidgetFrame>
  )
}

/** Sections of O_X(D): rational functions with zeros and poles constrained by D. */
function ODWidget() {
  const [d0, setD0] = useState(-2)
  const [d1, setD1] = useState(1)
  const [d2, setD2] = useState(1)
  const [t0, setT0] = useState(3)
  const [t1, setT1] = useState(-1)
  const [t2, setT2] = useState(0)

  const rows = [
    { pt: '(x)', tex: 'x', label: 'x = 0', d: d0, t: t0 },
    { pt: '(x-1)', tex: '(x-1)', label: 'x = 1', d: d1, t: t1 },
    { pt: '(x-2)', tex: '(x-2)', label: 'x = 2', d: d2, t: t2 },
  ]
  const ok = rows.every((r) => r.t + r.d >= 0)

  const factor = (base: string, e: number) => (e === 0 ? '' : e === 1 ? base : `${base}^{${e}}`)
  const up = rows.map((r) => (r.t > 0 ? factor(r.tex, r.t) : '')).filter(Boolean).join('')
  const down = rows.map((r) => (r.t < 0 ? factor(r.tex, -r.t) : '')).filter(Boolean).join('')
  const tTex = down ? String.raw`\dfrac{${up || '1'}}{${down}}` : (up || '1')
  const sign = (n: number) => (n >= 0 ? `+${n}` : `${n}`)
  const dTex = rows.map((r) => `${sign(r.d)}[${r.pt}]`).join(' ').replace(/^\+/, '')

  return (
    <WidgetFrame
      title="Is t a section of O(D)?"
      onReset={() => { setD0(-2); setD1(1); setD2(1); setT0(3); setT1(-1); setT2(0) }}
      caption={
        <>
          <M>{String.raw`D`}</M> is a licence, not an obligation: a positive coefficient{' '}
          <em>allows</em> a pole of that order, a negative coefficient <em>demands</em> a zero of
          that order. Set <M>{String.raw`D = -2[(x)]+[(x-1)]+[(x-2)]`}</M> and{' '}
          <M>{String.raw`t = x^3/(x-1)`}</M> to reproduce the book&rsquo;s example, then try to break
          it. Away from <M>{String.raw`\Supp D`}</M> nothing is constrained at all — that is why{' '}
          <M>{String.raw`\sO(D)`}</M> agrees with the structure sheaf there.
        </>
      }
    >
      <p className="mb-2 text-[12.5px] font-medium text-stone-600">the divisor D</p>
      <Row>
        <Stepper label={<span>at <M>{String.raw`(x)`}</M></span>} value={d0} onChange={setD0} min={-4} max={4} />
        <Stepper label={<span>at <M>{String.raw`(x-1)`}</M></span>} value={d1} onChange={setD1} min={-4} max={4} />
        <Stepper label={<span>at <M>{String.raw`(x-2)`}</M></span>} value={d2} onChange={setD2} min={-4} max={4} />
      </Row>
      <p className="mb-2 mt-3 text-[12.5px] font-medium text-stone-600">the rational function t</p>
      <Row>
        <Stepper label={<span>order at <M>{String.raw`(x)`}</M></span>} value={t0} onChange={setT0} min={-4} max={4} />
        <Stepper label={<span>order at <M>{String.raw`(x-1)`}</M></span>} value={t1} onChange={setT1} min={-4} max={4} />
        <Stepper label={<span>order at <M>{String.raw`(x-2)`}</M></span>} value={t2} onChange={setT2} min={-4} max={4} />
      </Row>
      <MD>{String.raw`D = ${dTex} \qquad t = ${tTex}`}</MD>
      <table className="w-full text-[12.5px]">
        <thead className="text-stone-500">
          <tr>
            <th className="py-1 text-left font-normal">point</th>
            <th className="py-1 text-right font-normal">ord t</th>
            <th className="py-1 text-right font-normal">coeff of D</th>
            <th className="py-1 text-right font-normal">sum</th>
            <th className="py-1 text-right font-normal">≥ 0 ?</th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {rows.map((r) => (
            <tr key={r.pt} className="border-t border-stone-200">
              <td className="py-1">{r.label}</td>
              <td className="py-1 text-right">{r.t}</td>
              <td className="py-1 text-right">{r.d}</td>
              <td className="py-1 text-right">{r.t + r.d}</td>
              <td className={`py-1 text-right ${r.t + r.d >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {r.t + r.d >= 0 ? '✓' : '✗'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-2">
        <Readout label="t ∈ Γ(A¹, O(D))" value={ok ? 'yes' : 'no'} />
      </div>
    </WidgetFrame>
  )
}

/** The hyperplane class: div(x₀^m) = mH, and O(mD) ≅ O(m). */
function HyperplaneClassWidget() {
  const [m, setM] = useState(1)
  const [n, setN] = useState(2)
  const offs = Array.from({ length: Math.abs(m) }, (_, i) => (i - (Math.abs(m) - 1) / 2) * 0.22)
  return (
    <WidgetFrame
      title="The hyperplane class"
      onReset={() => { setM(1); setN(2) }}
      caption={
        <>
          <M>{String.raw`x_0`}</M> is not a function on <M>{String.raw`\P^n`}</M>, but it is a
          section of <M>{String.raw`\sO(1)`}</M>, and it vanishes on the hyperplane{' '}
          <M>{String.raw`H : x_0 = 0`}</M>. Its <M>{String.raw`m`}</M>th power vanishes there to
          order <M>{String.raw`m`}</M>, drawn here as <M>{String.raw`m`}</M> infinitesimally close
          copies of <M>{String.raw`H`}</M>. So <M>{String.raw`\div(x_0^m) = mH`}</M>, and the
          canonical rational section of <M>{String.raw`\sO(mH)`}</M> is <M>{String.raw`x_0^m`}</M> —
          which is why <M>{String.raw`\sO(1)`}</M> is called the hyperplane class and why{' '}
          <M>{String.raw`[H]`}</M> generates <M>{String.raw`\operatorname{Cl}\P^n_k \iso \Z`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-3} max={4} />
      </Row>
      <MD>{String.raw`\sigma(1) = x_0^{${m}} \qquad \div(x_0^{${m}}) = ${m}H \qquad \sO(${m}H) \iso \sO(${m})`}</MD>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.2, 1.2]} height={190}>
        {offs.map((o, i) => (
          <Seg
            key={i}
            from={[o - 0.5, -1.05]}
            to={[o + 0.5, 1.05]}
            stroke={m >= 0 ? '#7c3aed' : '#be123c'}
            width={2}
            dash={m >= 0 ? undefined : '4 3'}
          />
        ))}
        <Note x={-1.55} y={1.0}>{`P^${n}`}</Note>
        <Note x={0.65} y={0.85}>{m === 0 ? 'no zeros: the section is 1' : `H with multiplicity ${m}`}</Note>
      </Plot>
      <Row>
        <Readout label="degree of the section" value={m} />
        <Readout label="class in Cl Pⁿ" value={`${m}·[H]`} />
      </Row>
    </WidgetFrame>
  )
}

/** The excision sequence Z --×d--> Cl X --> Cl(X − Z) --> 0. */
function ExcisionWidget() {
  const [d, setD] = useState(3)
  const [k, setK] = useState(4)
  const cls = ((k % d) + d) % d
  return (
    <WidgetFrame
      title="Excision: Z → Cl X → Cl(X − Z) → 0"
      onReset={() => { setD(3); setK(4) }}
      caption={
        <>
          Take <M>{String.raw`X = \P^n_k`}</M> with{' '}
          <M>{String.raw`\operatorname{Cl}X \iso \Z`}</M> generated by a hyperplane{' '}
          <M>{String.raw`H`}</M>, and throw away an irreducible hypersurface{' '}
          <M>{String.raw`Y`}</M> of degree <M>{String.raw`d`}</M>, whose class is{' '}
          <M>{String.raw`d[H]`}</M>. Excision says exactly one thing: in the complement,{' '}
          <M>{String.raw`d[H]`}</M> becomes zero. So the surviving classes are the integers modulo{' '}
          <M>{String.raw`d`}</M>, and <M>{String.raw`\Pic(\P^n_k - Y) \iso \Z/(d)`}</M>. Set{' '}
          <M>{String.raw`d = 1`}</M> (a hyperplane) and everything collapses — that is{' '}
          <M>{String.raw`\Pic \A^n = 0`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span>degree <M>{String.raw`d`}</M> of <M>{String.raw`Y`}</M></span>} value={d} onChange={setD} min={1} max={6} />
        <Slider label={<span>class <M>{String.raw`k[H]`}</M> upstairs</span>} value={k} onChange={setK} min={-6} max={9} />
      </Row>
      <MD>{String.raw`\Z \xrightarrow{\ 1 \mapsto ${d}[H]\ } \operatorname{Cl}\P^n_k = \Z \longrightarrow \Z/(${d}) \longrightarrow 0`}</MD>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-1.35, 1.35]} height={200}>
        {Array.from({ length: d }, (_, i) => {
          const th = Math.PI / 2 - (2 * Math.PI * i) / d
          return (
            <Dot
              key={i}
              x={Math.cos(th)}
              y={Math.sin(th)}
              r={i === cls ? 6 : 4}
              fill={i === cls ? '#7c3aed' : '#a8a29e'}
              label={`${i}`}
            />
          )
        })}
        <Seg from={[0, 0]} to={[Math.cos(Math.PI / 2 - (2 * Math.PI * cls) / d), Math.sin(Math.PI / 2 - (2 * Math.PI * cls) / d)]} arrow stroke="#7c3aed" />
        <Note x={-1.45} y={1.2}>{`Cl(P^n − Y) = Z/(${d})`}</Note>
      </Plot>
      <Row>
        <Readout label="image of k[H]" value={`${cls} mod ${d}`} />
        <Readout label="trivial downstairs?" value={cls === 0 ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** A guided tour of diagram (14.2.7.1). */
function ClassGroupDiagramWidget() {
  const [step, setStep] = useState<'all' | 'top' | 'quot' | 'bot'>('all')
  const [labels, setLabels] = useState(true)

  const nodes = [
    { id: 'Ls', at: [0, 0] as [number, number], label: '{(L,s)}/iso.' },
    { id: 'LP', at: [1, 0] as [number, number], label: 'LocPrin X' },
    { id: 'W', at: [2, 0] as [number, number], label: 'Weil X' },
    { id: 'L', at: [0, 1] as [number, number], label: 'Pic X = {L}/iso.' },
    { id: 'LPP', at: [1, 1] as [number, number], label: 'LocPrin X / Prin X' },
    { id: 'Cl', at: [2, 1] as [number, number], label: 'Cl X' },
  ]

  const all = [
    { from: 'Ls', to: 'LP', label: 'div, ≅', row: 'top' },
    { from: 'LP', to: 'W', label: '⊂', row: 'top' },
    { from: 'Ls', to: 'L', label: '', row: 'quot' },
    { from: 'LP', to: 'LPP', label: '/ Prin X', row: 'quot' },
    { from: 'W', to: 'Cl', label: '/ Prin X', row: 'quot' },
    { from: 'L', to: 'LPP', label: '≅', row: 'bot' },
    { from: 'LPP', to: 'Cl', label: '⊂', row: 'bot' },
  ]
  const arrows = all
    .filter((a) => step === 'all' || a.row === step)
    .map((a) => ({ from: a.from, to: a.to, label: labels ? a.label : undefined }))

  const gloss = {
    all: 'The whole diagram: pairs (line bundle, rational section) on the left, divisors on the right.',
    top: 'Top row: div is an isomorphism onto the locally principal divisors, which sit inside all Weil divisors.',
    quot: 'Down the columns: forget the rational section on the left, quotient by principal divisors on the right.',
    bot: 'Bottom row: what survives is Pic X ↪ Cl X — line bundles are exactly the locally principal divisor classes.',
  }[step]

  return (
    <WidgetFrame
      title="Diagram (14.2.7.1), one row at a time"
      onReset={() => { setStep('all'); setLabels(true) }}
      caption={gloss}
    >
      <Row>
        <Choice
          value={step}
          onChange={setStep}
          options={[
            { value: 'all', label: 'all' },
            { value: 'top', label: 'top row' },
            { value: 'quot', label: 'columns' },
            { value: 'bot', label: 'bottom row' },
          ]}
        />
        <Toggle label="arrow labels" value={labels} onChange={setLabels} />
      </Row>
      <Diagram nodes={nodes} arrows={arrows} cell={[170, 90]} />
    </WidgetFrame>
  )
}

/** Slices of the quadric cone xy = z², showing div(x) = 2D. */
function ConeWidget() {
  const [c, setC] = useState(1)
  // On {x = c} the cone xy = z² becomes cy = z², i.e. z = ±sqrt(cy).
  const up = (y: number) => (c * y >= 0 ? Math.sqrt(c * y) : NaN)
  const dn = (y: number) => (c * y >= 0 ? -Math.sqrt(c * y) : NaN)
  return (
    <WidgetFrame
      title="Slicing the cone xy = z² by the planes x = c"
      onReset={() => setC(1)}
      caption={
        <>
          For <M>{String.raw`c \neq 0`}</M> the slice <M>{String.raw`\{x=c\}`}</M> is a single smooth
          conic. Drive <M>{String.raw`c`}</M> to <M>{String.raw`0`}</M> and the two branches slam
          together onto the line <M>{String.raw`z = x = 0`}</M>: the plane{' '}
          <M>{String.raw`x = 0`}</M> is tangent to the cone along <M>{String.raw`D`}</M>, so it meets
          it doubly. That is the whole content of <M>{String.raw`\div(x) = 2D`}</M>, and hence of{' '}
          <M>{String.raw`\operatorname{Cl}X \iso \Z/2`}</M>: <M>{String.raw`[D]`}</M> is not zero,
          but <M>{String.raw`2[D]`}</M> is.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="slice" value={Math.abs(c) < 1e-9 ? 'z² = 0 — a doubled line' : 'a smooth conic'} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2.4, 2.4]} height={240}>
        <Axes grid xLabel="y" yLabel="z" />
        <Curve f={up} />
        <Curve f={dn} />
        <Seg from={[-3, 0]} to={[3, 0]} stroke="#be123c" width={2} dash="5 3" />
        <Note x={-2.9} y={2.0} fill="#be123c">D : z = x = 0</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** A gallery of class groups and Picard groups computed in this section. */
function ClassGroupGalleryWidget() {
  const [which, setWhich] = useState<'an' | 'pn' | 'comp' | 'cone' | 'quad'>('pn')
  const [n, setN] = useState(2)
  const [d, setD] = useState(3)

  const data = {
    an: { X: String.raw`\A^{${n}}_k`, cl: '0', pic: '0', why: 'k[x₁,…,xₙ] is a UFD, so every Weil divisor is principal (§14.2.8).' },
    pn: { X: String.raw`\P^{${n}}_k`, cl: String.raw`\Z`, pic: String.raw`\Z`, why: 'Excision along a hyperplane: Z → Cl Pⁿ → Cl Aⁿ = 0, and [Z] is not torsion (§14.2.9).' },
    comp: { X: String.raw`\P^{${n}}_k - Y`, cl: String.raw`\Z/(${d})`, pic: String.raw`\Z/(${d})`, why: 'Y a hypersurface of degree d: excision kills d·[Z], Exercise 14.2.K.' },
    cone: { X: String.raw`\Spec k[x,y,z]/(xy-z^2)`, cl: String.raw`\Z/2`, pic: '0', why: 'The ruling [Z] is not locally principal, but 2[Z] = div(x), Exercise 14.2.Q.' },
    quad: { X: String.raw`\P^1_k \times_k \P^1_k`, cl: String.raw`\Z \oplus \Z`, pic: String.raw`\Z \oplus \Z`, why: 'The two rulings L and M generate, Exercise 14.2.O.' },
  }[which]

  return (
    <WidgetFrame
      title="Class group vs. Picard group"
      onReset={() => { setWhich('pn'); setN(2); setD(3) }}
      caption={
        <>
          <M>{String.raw`\Pic X \into \operatorname{Cl} X`}</M> always; the two agree as soon as{' '}
          <M>{String.raw`X`}</M> is factorial. The cone is the smallest place in this section where
          they come apart — and note that it is also the example where removing a single point (a
          locus of codimension 2) changes <M>{String.raw`\Pic`}</M> while leaving{' '}
          <M>{String.raw`\operatorname{Cl}`}</M> alone.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'an', label: 'Aⁿ' },
            { value: 'pn', label: 'Pⁿ' },
            { value: 'comp', label: 'Pⁿ − Y' },
            { value: 'cone', label: 'cone' },
            { value: 'quad', label: 'P¹×P¹' },
          ]}
        />
        {(which === 'an' || which === 'pn' || which === 'comp') && (
          <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />
        )}
        {which === 'comp' && <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />}
      </Row>
      <MD>{String.raw`X = ${data.X} \qquad \operatorname{Cl}X = ${data.cl} \qquad \Pic X = ${data.pic}`}</MD>
      <p className="text-[12.5px] text-stone-600">{data.why}</p>
      {which === 'comp' && (
        <Plot xDomain={[-1.4, 1.4]} yDomain={[-1.4, 1.4]} height={190}>
          {Array.from({ length: Math.max(d, 1) }, (_, i) => {
            const th = (2 * Math.PI * i) / Math.max(d, 1) + Math.PI / 2
            return <Dot key={i} x={Math.cos(th)} y={Math.sin(th)} r={i === 0 ? 6 : 4} fill={i === 0 ? '#7c3aed' : '#1c1917'} label={`${i}`} />
          })}
          <Note x={0} y={-0.05} anchor="middle">Z/({d})</Note>
        </Plot>
      )}
    </WidgetFrame>
  )
}

/** Divisor classes on P¹ × P¹ as bidegrees. */
function QuadricSurfaceWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(0)
  const lines = (k: number) => Array.from({ length: Math.abs(k) }, (_, i) => (i + 1) / (Math.abs(k) + 1))
  return (
    <WidgetFrame
      title="Divisor classes on P¹ × P¹"
      onReset={() => { setA(1); setB(0) }}
      caption={
        <>
          The square is <M>{String.raw`\P^1 \times \P^1`}</M>; vertical lines are copies of{' '}
          <M>{String.raw`L = \{\infty\}\times_k\P^1`}</M> and horizontal lines copies of{' '}
          <M>{String.raw`M = \P^1\times_k\{\infty\}`}</M>. Restricting{' '}
          <M>{String.raw`\sO(aL+bM)`}</M> to a horizontal line counts its meetings with the vertical
          ones, giving <M>{String.raw`\sO(a)`}</M>; restricting to a vertical line gives{' '}
          <M>{String.raw`\sO(b)`}</M>. Two independent integers, hence{' '}
          <M>{String.raw`\Pic \iso \Z\oplus\Z`}</M> — and since{' '}
          <M>{String.raw`\Pic\P^2 \iso \Z`}</M>, the two surfaces cannot be isomorphic.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`a`}</M> (copies of L)</span>} value={a} onChange={setA} min={-3} max={3} />
        <Slider label={<span><M>{String.raw`b`}</M> (copies of M)</span>} value={b} onChange={setB} min={-3} max={3} />
      </Row>
      <Plot xDomain={[-0.15, 1.15]} yDomain={[-0.15, 1.15]} height={250}>
        <Seg from={[0, 0]} to={[1, 0]} stroke="#78716c" />
        <Seg from={[1, 0]} to={[1, 1]} stroke="#78716c" />
        <Seg from={[1, 1]} to={[0, 1]} stroke="#78716c" />
        <Seg from={[0, 1]} to={[0, 0]} stroke="#78716c" />
        {lines(a).map((t) => (
          <Seg key={`v${t}`} from={[t, 0]} to={[t, 1]} stroke={a > 0 ? '#7c3aed' : '#be123c'} width={2} dash={a > 0 ? undefined : '4 3'} />
        ))}
        {lines(b).map((t) => (
          <Seg key={`h${t}`} from={[0, t]} to={[1, t]} stroke={b > 0 ? '#0d9488' : '#be123c'} width={2} dash={b > 0 ? undefined : '4 3'} />
        ))}
        <Note x={0.02} y={1.08}>vertical = L, horizontal = M (dashed = negative coefficient)</Note>
      </Plot>
      <Row>
        <Readout label="class" value={`${a}L + ${b}M`} />
        <Readout label="restriction to M" value={`O(${a})`} />
        <Readout label="restriction to L" value={`O(${b})`} />
      </Row>
    </WidgetFrame>
  )
}

/* ----------------------------------------------------------------- section -- */

export default function S142() {
  return (
    <Section num="14.2" title="Line bundles and Weil divisors">
      <p>
        The notion of Weil divisors gives a great way of understanding and classifying line bundles,
        at least on <C id="noetherian-scheme">Noetherian</C> <C id="normal-scheme">normal</C>{' '}
        schemes. Some of what we discuss will apply in more general circumstances, and the expert is
        invited to consider generalizations by judiciously weakening hypotheses in various
        statements. Before we get started, you should be warned: this is one of those topics in
        algebraic geometry that is hard to digest — learning it changes the way in which you think
        about line bundles. But once you become comfortable with the imperfect dictionary to
        divisors, it becomes second nature.
      </p>

      <p>
        For the rest of this section, we consider only <em>Noetherian schemes</em>. We do this
        because we will use finite decomposition into{' '}
        <C id="irreducible-component">irreducible components</C> (Exercise 5.3.B), and Algebraic
        Hartogs&rsquo;s Lemma 11.3.11.
      </p>

      <p>
        Define a <strong>Weil divisor</strong> as a formal <M>{String.raw`\Z`}</M>-linear
        combination of codimension 1 irreducible closed subsets of <M>{String.raw`X`}</M>. In other
        words, a Weil divisor is defined to be an object of the form
      </p>

      <MD>{String.raw`\sum_{Y \subset X \text{ codimension } 1} n_Y[Y]`}</MD>

      <p>
        where the <M>{String.raw`n_Y`}</M> are integers, all but a finite number of which are zero.
        Weil divisors obviously form an <C id="abelian-group">abelian group</C>, denoted{' '}
        <M>{String.raw`\operatorname{Weil} X`}</M>. For example, if <M>{String.raw`X`}</M> is a{' '}
        <C id="curve">curve</C>, the Weil divisors are linear combinations of closed points.
      </p>

      <p>
        We say that <M>{String.raw`[Y]`}</M> is an <strong>irreducible</strong> (Weil) divisor. A
        Weil divisor <M>{String.raw`D = \sum n_Y[Y]`}</M> is said to be{' '}
        <strong>effective</strong> if <M>{String.raw`n_Y \ge 0`}</M> for all{' '}
        <M>{String.raw`Y`}</M>. In this case we say <M>{String.raw`D \ge 0`}</M>, and by{' '}
        <M>{String.raw`D_1 \ge D_2`}</M> we mean <M>{String.raw`D_1 - D_2 \ge 0`}</M>. The{' '}
        <strong>support</strong> of a Weil divisor <M>{String.raw`D`}</M>, denoted{' '}
        <M>{String.raw`\Supp D`}</M>, is the subset{' '}
        <M>{String.raw`\cup_{n_Y \neq 0} Y`}</M>. If <M>{String.raw`U \subset X`}</M> is an open
        set, we define the <strong>restriction map</strong>{' '}
        <M>{String.raw`\operatorname{Weil} X \to \operatorname{Weil} U`}</M> by{' '}
        <M>{String.raw`\sum n_Y[Y] \mapsto \sum_{Y \cap U \neq \emptyset} n_Y[Y \cap U]`}</M>.
      </p>

      <p>
        Suppose now that <M>{String.raw`X`}</M> is <em>regular in codimension</em>{' '}
        <M>{String.raw`1`}</M>. We add this hypothesis because we will use properties of{' '}
        <C id="discrete-valuation-ring">discrete valuation rings</C>. Assume also that{' '}
        <M>{String.raw`X`}</M> is <em><C id="reduced-scheme">reduced</C></em>. (This is only so we
        can talk about <C id="rational-function">rational functions</C> without worrying about them
        being defined at <C id="embedded-point">embedded points</C>. Feel free to relax this
        hypothesis.) Suppose that <M>{String.raw`\sL`}</M> is an invertible sheaf, and{' '}
        <M>{String.raw`s`}</M> a <C id="rational-section">rational section</C> not vanishing
        everywhere on any irreducible component of <M>{String.raw`X`}</M>. (Rational sections are
        given by a section over a dense open subset of <M>{String.raw`X`}</M>, with the obvious
        equivalence, §13.1.7.) Then <M>{String.raw`s`}</M> determines a Weil divisor
      </p>

      <MD>{String.raw`\div(s) := \sum_Y \operatorname{val}_Y(s)[Y]`}</MD>

      <p>
        where the summation runs over all irreducible divisors <M>{String.raw`Y`}</M> of{' '}
        <M>{String.raw`X`}</M>. We call <M>{String.raw`\div(s)`}</M> the{' '}
        <strong>divisor of zeros and poles</strong> of the rational section <M>{String.raw`s`}</M>{' '}
        (cf. Definition 12.5.7). To determine the{' '}
        <C id="valuation">valuation</C> <M>{String.raw`\operatorname{val}_Y(s)`}</M> of{' '}
        <M>{String.raw`s`}</M> along <M>{String.raw`Y`}</M>, take any open set{' '}
        <M>{String.raw`U`}</M> containing the <C id="generic-point">generic point</C> of{' '}
        <M>{String.raw`Y`}</M> where <M>{String.raw`\sL`}</M> is trivializable, along with any{' '}
        <C id="trivialization">trivialization</C> over <M>{String.raw`U`}</M>; under this
        trivialization, <M>{String.raw`s`}</M> is a nonzero rational function on{' '}
        <M>{String.raw`U`}</M>, which thus has a valuation. Any two such trivializations differ by
        an invertible function (transition functions are invertible), so this valuation is
        well-defined. Note that <M>{String.raw`\operatorname{val}_Y(s) = 0`}</M> for all but finitely
        many <M>{String.raw`Y`}</M>, by Exercise 12.5.G.
      </p>

      <p>
        Now consider the set <M>{String.raw`\{(\sL,s)\}`}</M> of pairs of line bundles{' '}
        <M>{String.raw`\sL`}</M> with nonzero rational sections <M>{String.raw`s`}</M> of{' '}
        <M>{String.raw`\sL`}</M>, <em>up to isomorphism</em>. This set (after taking quotient by
        isomorphism) forms an abelian group under{' '}
        <C id="tensor-product">tensor product</C> <M>{String.raw`\tensor`}</M>, with identity{' '}
        <M>{String.raw`(\sO_X, 1)`}</M>. (Tricky question: what is the inverse of{' '}
        <M>{String.raw`(\sL,s)`}</M> in this group?) It is important to notice that if{' '}
        <M>{String.raw`t`}</M> is an invertible function on <M>{String.raw`X`}</M>, then
        multiplication by <M>{String.raw`t`}</M> gives an isomorphism{' '}
        <M>{String.raw`(\sL,s) \iso (\sL, st)`}</M>. Similarly,{' '}
        <M>{String.raw`(\sL,s)/(\sL,u) = (\sO, s/u)`}</M>. The map <M>{String.raw`\div`}</M> yields
        a <C id="group-homomorphism">group homomorphism</C>
      </p>

      <EqTag tag="14.2.0.1">{String.raw`\div\colon \{(\sL,s)\}/\text{isomorphism} \to \operatorname{Weil} X.`}</EqTag>

      <Exercise num="14.2.A" title="easier">
        <p>
          (a) (<em>divisors of rational functions</em>) Verify that on{' '}
          <M>{String.raw`\A^1_k`}</M>,{' '}
          <M>{String.raw`\div(x^3/(x+1)) = 3[(x)] - [(x+1)]`}</M> (&ldquo;
          <M>{String.raw`= 3[0] - [-1]`}</M>&rdquo;).
        </p>
        <p>
          (b) (<em>divisor of rational sections of a nontrivial invertible sheaf</em>) On{' '}
          <M>{String.raw`\P^1_k`}</M>, there is a rational section of <M>{String.raw`\sO(1)`}</M>{' '}
          &ldquo;corresponding to&rdquo; <M>{String.raw`x^2/(x+y)`}</M>. Figure out what this means,
          and calculate <M>{String.raw`\div(x^2/(x+y))`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Zeros minus poles, one point at a time">
        <p>
          On the affine line every codimension 1 irreducible closed subset is a single closed point,
          so <M>{String.raw`\div`}</M> is nothing but &ldquo;record the order of vanishing at each
          point&rdquo;. Move the three orders and watch the divisor and the graph move together.
        </p>
        <DivOfRationalFunctionWidget />
      </Expand>

      <p>
        The homomorphism (14.2.0.1) will be the key to determining all the line bundles on many{' '}
        <M>{String.raw`X`}</M>. (Note that any invertible sheaf will have such a rational section.
        For each irreducible component, take a nonempty open set not meeting any other irreducible
        component; then shrink it so that <M>{String.raw`\sL`}</M> is trivial; choose a
        trivialization; then take the union of all these open sets, and choose the section on this
        union corresponding to <M>{String.raw`1`}</M> under the trivialization.) We will see that in
        reasonable situations, this map <M>{String.raw`\div`}</M> will be injective, and often an
        isomorphism. Thus by forgetting the rational section (i.e., taking an appropriate quotient),
        we will have described the <C id="picard-group">Picard group</C> of all line bundles.
        Let&rsquo;s put this strategy into action.
      </p>

      <Proposition num="14.2.1">
        — <em>If <M>{String.raw`X`}</M> is normal and Noetherian then the map{' '}
        <M>{String.raw`\div`}</M> is injective.</em>
      </Proposition>

      <Proof>
        <p>
          Suppose <M>{String.raw`\div(\sL,s) = 0`}</M>. Then <M>{String.raw`s`}</M> has no poles. By
          Exercise 13.1.K, <M>{String.raw`s`}</M> is a regular section. We now show that the
          morphism <M>{String.raw`\times s\colon \sO_X \to \sL`}</M> is in fact an isomorphism; this
          will prove the Proposition, as it will give an isomorphism{' '}
          <M>{String.raw`(\sO_X,1) \iso (\sL,s)`}</M>.
        </p>
        <p>
          It suffices to show that <M>{String.raw`\times s`}</M> is an isomorphism on an open subset{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M> where <M>{String.raw`\sL`}</M> is
          trivial, as <M>{String.raw`X`}</M> is covered by trivializing open neighborhoods of{' '}
          <M>{String.raw`\sL`}</M> (as <M>{String.raw`\sL`}</M> is locally trivial). Choose an
          isomorphism <M>{String.raw`i\colon \sL|_U \to \sO_U`}</M>. Composing{' '}
          <M>{String.raw`\times s`}</M> with <M>{String.raw`i`}</M> yields a map{' '}
          <M>{String.raw`\times s'\colon \sO_U \to \sO_U`}</M> that is multiplication by a rational
          function <M>{String.raw`s' = i(s)`}</M> that has no zeros and no poles. The rational
          function <M>{String.raw`s'`}</M> is regular because it has no poles (Exercise 12.5.H), and{' '}
          <M>{String.raw`1/s'`}</M> is regular for the same reason. Thus <M>{String.raw`s'`}</M> is
          an invertible function on <M>{String.raw`U`}</M>, so <M>{String.raw`\times s'`}</M> is an
          isomorphism. Hence <M>{String.raw`\times s`}</M> is an isomorphism over{' '}
          <M>{String.raw`U`}</M>.
        </p>
      </Proof>

      <p>
        Motivated by this, we try to find an inverse to <M>{String.raw`\div`}</M>, or at least to
        determine the image of <M>{String.raw`\div`}</M>.
      </p>

      <Definition num="14.2.2" title="Important">
        <p>
          Assume now that <M>{String.raw`X`}</M> is irreducible (purely to avoid making (14.2.2.1)
          look uglier — but feel free to relax this, see Exercise 14.2.B).{' '}
          <strong>Assume also that <M>{String.raw`X`}</M> is normal</strong> — this will be a
          standing assumption for the rest of this section. Suppose <M>{String.raw`D`}</M> is a Weil
          divisor. Define the sheaf <M>{String.raw`\sO_X(D)`}</M> by
        </p>
        <EqTag tag="14.2.2.1">{String.raw`\Gamma(U, \sO_X(D)) := \{ t \in K(X)^{\times} \;:\; \div|_U t + D|_U \ge 0 \} \cup \{0\}.`}</EqTag>
        <p>
          Here <M>{String.raw`\div|_U t`}</M> means take the divisor of <M>{String.raw`t`}</M>{' '}
          considered as a rational function on <M>{String.raw`U`}</M>, i.e., consider just the
          irreducible divisors of <M>{String.raw`U`}</M>. (The subscript <M>{String.raw`X`}</M> in{' '}
          <M>{String.raw`\sO_X(D)`}</M> is omitted when it is clear from context.) The sections of{' '}
          <M>{String.raw`\sO_X(D)`}</M> over <M>{String.raw`U`}</M> are the rational functions on{' '}
          <M>{String.raw`U`}</M> that have poles and zeros &ldquo;constrained by{' '}
          <M>{String.raw`D`}</M>&rdquo;: a positive coefficient in <M>{String.raw`D`}</M> allows a
          pole of that order; a negative coefficient demands a zero of that order. Away from the
          support of <M>{String.raw`D`}</M>, this is (isomorphic to) the{' '}
          <C id="structure-sheaf">structure sheaf</C> (by Algebraic Hartogs&rsquo;s Lemma 11.3.11).
        </p>
      </Definition>

      <Expand kind="widget" title="A licence to have poles">
        <p>
          The definition (14.2.2.1) is a per-point inequality and nothing more. Set a divisor, set a
          candidate rational function, and check the inequality at each of the three points by hand
          — then let the widget agree with you.
        </p>
        <ODWidget />
      </Expand>

      <Remark num="14.2.3">
        It will be helpful to note that <M>{String.raw`\sO_X(D)`}</M> comes along with a canonical
        &ldquo;rational section&rdquo; corresponding to{' '}
        <M>{String.raw`1 \in K(X)^{\times}`}</M>. (It is a rational section in the sense that it is
        a section over a dense open set, namely the complement of <M>{String.raw`\Supp D`}</M>.)
      </Remark>

      <Exercise num="14.2.B" title="less important">
        Generalize the definition of <M>{String.raw`\sO_X(D)`}</M> to the case when{' '}
        <M>{String.raw`X`}</M> is not necessarily irreducible. (This is just a question of language.
        Once you have done this, feel free to drop this hypothesis in the rest of this section.)
      </Exercise>

      <Exercise num="14.2.C" title="easy">
        Verify that <M>{String.raw`\sO_X(D)`}</M> is a{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaf</C>. (Hint: the distinguished affine
        criterion for quasicoherence of Exercise 13.3.D.)
      </Exercise>

      <p>
        In good situations, <M>{String.raw`\sO_X(D)`}</M> is an invertible sheaf. For example, let{' '}
        <M>{String.raw`X = \A^1_k`}</M>. Consider
      </p>

      <MD>{String.raw`\sO_X\left(-2[(x)] + [(x-1)] + [(x-2)]\right),`}</MD>

      <p>
        often written <M>{String.raw`\sO(-2[0] + [1] + [2])`}</M> for convenience. Then{' '}
        <M>{String.raw`3x^3/(x-1)`}</M> is a global section; it has the required two zeros at{' '}
        <M>{String.raw`x = 0`}</M> (and even one to spare), and takes advantage of the allowed pole
        at <M>{String.raw`x = 1`}</M>, and doesn&rsquo;t have a pole at <M>{String.raw`x = 2`}</M>,
        even though one is allowed. (Unimportant aside: the statement remains true in characteristic
        2, although the explanation requires editing.)
      </p>

      <Exercise num="14.2.D" title="easy">
        <p>
          (This is a consequence of later discussion as well, but you should be able to do this by
          hand.)
        </p>
        <p>
          (a) Show that any global section of{' '}
          <M>{String.raw`\sO_{\A^1_k}(-2[(x)] + [(x-1)] + [(x-2)])`}</M> is a{' '}
          <M>{String.raw`k[x]`}</M>-multiple of <M>{String.raw`x^2/(x-1)(x-2)`}</M>.
        </p>
        <p>(b) Extend the argument of (a) to give an isomorphism</p>
        <MD>{String.raw`\sO_{\A^1_k}\left(-2[(x)] + [(x-1)] + [(x-2)]\right) \iso \sO_{\A^1_k}.`}</MD>
      </Exercise>

      <p>
        In the next several exercises, we show that in good circumstances,{' '}
        <M>{String.raw`\sO_X(D)`}</M> is an invertible sheaf. (In fact the{' '}
        <M>{String.raw`\sO_X(D)`}</M> construction can be useful even if{' '}
        <M>{String.raw`\sO_X(D)`}</M> is <em>not</em> an invertible sheaf, but this won&rsquo;t
        concern us here. An example of an <M>{String.raw`\sO_X(D)`}</M> that is not an invertible
        sheaf is given in Exercise 14.2.H.)
      </p>

      <Exercise num="14.2.E" title="hard but important">
        <p>
          Suppose <M>{String.raw`\sL`}</M> is an invertible sheaf, and <M>{String.raw`s`}</M> is a
          nonzero rational section of <M>{String.raw`\sL`}</M>.
        </p>
        <p>
          (a) Describe an isomorphism <M>{String.raw`\sO(\div s) \iso \sL`}</M>. (You will use the
          normality hypothesis!) Hint: show that those open subsets <M>{String.raw`U`}</M> for which{' '}
          <M>{String.raw`\sO(\div s)|_U \iso \sO_U`}</M> form a base for the{' '}
          <C id="zariski-topology">Zariski topology</C>. For each such <M>{String.raw`U`}</M>,
          define <M>{String.raw`\varphi_U\colon \sO(\div s)(U) \to \sL(U)`}</M> sending a rational
          function <M>{String.raw`t`}</M> (with zeros and poles &ldquo;constrained by{' '}
          <M>{String.raw`\div s`}</M>&rdquo;) to <M>{String.raw`st`}</M>. Show that{' '}
          <M>{String.raw`\varphi_U`}</M> is an isomorphism (with the obvious inverse map, division
          by <M>{String.raw`s`}</M>). Argue that this map induces an isomorphism of sheaves{' '}
          <M>{String.raw`\varphi\colon \sO(\div s) \to \sL`}</M>.
        </p>
        <p>
          (b) Let <M>{String.raw`\sigma`}</M> be the map from <M>{String.raw`K(X)`}</M> to the
          rational sections of <M>{String.raw`\sL`}</M>, where <M>{String.raw`\sigma(t)`}</M> is the
          rational section of <M>{String.raw`\sO_X(D) \iso \sL`}</M> defined via (14.2.2.1) (as
          described in Remark 14.2.3). Show that the isomorphism of (a) can be chosen such that{' '}
          <M>{String.raw`\sigma(1) = s`}</M>. (Hint: the map in part (a) sends{' '}
          <M>{String.raw`1`}</M> to <M>{String.raw`s`}</M>.)
        </p>
      </Exercise>

      <Exercise num="14.2.F" title="the example of §14.1">
        Suppose <M>{String.raw`X = \P^n_k`}</M>, <M>{String.raw`\sL = \sO(1)`}</M>,{' '}
        <M>{String.raw`s`}</M> is the section of <M>{String.raw`\sO(1)`}</M> corresponding to{' '}
        <M>{String.raw`x_0`}</M>, and <M>{String.raw`D = \div s`}</M>. Verify that{' '}
        <M>{String.raw`\sO(mD) \iso \sO(m)`}</M>, and the canonical rational section of{' '}
        <M>{String.raw`\sO(mD)`}</M> is precisely <M>{String.raw`s^m`}</M>. (Watch out for possible
        confusion: <M>{String.raw`1`}</M> has no pole along <M>{String.raw`x_0 = 0`}</M>, but{' '}
        <M>{String.raw`\sigma(1) = s^m`}</M> <em>does</em> have a zero if{' '}
        <M>{String.raw`m > 0`}</M>.) For this reason, <M>{String.raw`\sO(1)`}</M> is sometimes
        called the <strong>hyperplane class</strong> in <M>{String.raw`\Pic X`}</M>. (Of course,{' '}
        <M>{String.raw`x_0`}</M> can be replaced by any linear form.)
      </Exercise>

      <Expand kind="widget" title="Why O(1) is called the hyperplane class">
        <p>
          This exercise is the bridge between §14.1 and §14.2: the line bundle{' '}
          <M>{String.raw`\sO(1)`}</M>, built out of transition functions, is the same object as the
          divisor class of a single hyperplane. Raise the power and watch the hyperplane thicken.
        </p>
        <HyperplaneClassWidget />
      </Expand>

      <Definition num="14.2.4">
        If <M>{String.raw`D`}</M> is a Weil divisor on
        (Noetherian normal irreducible) <M>{String.raw`X`}</M> such that{' '}
        <M>{String.raw`D = \div f`}</M> for some rational <em>function</em>{' '}
        <M>{String.raw`f`}</M>, we say that <M>{String.raw`D`}</M> is{' '}
        <strong><C id="principal-divisor">principal</C></strong>. Principal divisors clearly form a
        subgroup of <M>{String.raw`\operatorname{Weil} X`}</M>; denote this group of principal
        divisors <M>{String.raw`\operatorname{Prin} X`}</M>. Note that <M>{String.raw`\div`}</M>{' '}
        induces a group homomorphism{' '}
        <M>{String.raw`K(X)^{\times} \to \operatorname{Prin} X`}</M>. If <M>{String.raw`X`}</M> can
        be covered with open sets <M>{String.raw`U_i`}</M> such that on <M>{String.raw`U_i`}</M>,{' '}
        <M>{String.raw`D`}</M> is principal, we say that <M>{String.raw`D`}</M> is{' '}
        <strong>locally principal</strong>. Locally principal divisors form a subgroup of{' '}
        <M>{String.raw`\operatorname{Weil} X`}</M>, which we denote{' '}
        <M>{String.raw`\operatorname{LocPrin} X`}</M>. (This notation is not standard.)
      </Definition>

      <Env kind="observation" num="14.2.5" title="important">
        As a consequence of Exercise
        14.2.E(a) (taking <M>{String.raw`\sL = \sO`}</M>), if <M>{String.raw`D`}</M> is principal
        (and <M>{String.raw`X`}</M> is normal, a standing hypothesis), then{' '}
        <M>{String.raw`\sO(D) \iso \sO`}</M>. (Diagram (14.2.7.1) will imply that the converse
        holds: if <M>{String.raw`\sO(D) \iso \sO`}</M>, then <M>{String.raw`D`}</M> is principal.)
        Thus if <M>{String.raw`D`}</M> is <em>locally</em> principal,{' '}
        <M>{String.raw`\sO_X(D)`}</M> is <em>locally</em> isomorphic to <M>{String.raw`\sO_X`}</M> —{' '}
        <M>{String.raw`\sO_X(D)`}</M> is an invertible sheaf.
      </Env>

      <Exercise num="14.2.G" title="important">
        <p>Suppose <M>{String.raw`\sO_X(D)`}</M> is an invertible sheaf.</p>
        <p>
          (a) Show that <M>{String.raw`\div(\sigma(1)) = D`}</M>, where <M>{String.raw`\sigma`}</M>{' '}
          was defined in Exercise 14.2.E(b).
        </p>
        <p>(b) Show the converse to Observation 14.2.5: show that <M>{String.raw`D`}</M> is locally principal.</p>
      </Exercise>

      <Remark num="14.2.6">
        In definition (14.2.2.1), it may seem cleaner to consider those <M>{String.raw`s`}</M> such
        that <M>{String.raw`\div s \ge D|_U`}</M>. The reason for the convention comes from our
        desire that <M>{String.raw`\div \sigma(1) = D`}</M>. (Taking the &ldquo;opposite&rdquo;
        convention would yield the dual bundle, in the case where <M>{String.raw`D`}</M> is locally
        principal.)
      </Remark>

      <Exercise num="14.2.H" title="less important: a Weil divisor that is not locally principal">
        <p>
          Let <M>{String.raw`X = \Spec k[x,y,z]/(xy - z^2)`}</M>, a cone, and let{' '}
          <M>{String.raw`D`}</M> be the line <M>{String.raw`z = x = 0`}</M> (see Figure 12.1).
        </p>
        <p>
          (a) Show that <M>{String.raw`D`}</M> is not locally principal. (Hint: consider the{' '}
          <C id="stalk">stalk</C> at the origin. Use the{' '}
          <C id="zariski-tangent-space">Zariski tangent space</C>, see Problem 12.1.3.) In
          particular <M>{String.raw`\sO_X(D)`}</M> is not an invertible sheaf.
        </p>
        <p>
          (b) Show that <M>{String.raw`\div(x) = 2D`}</M>. This corresponds to the fact that the
          plane <M>{String.raw`x = 0`}</M> is tangent to the cone <M>{String.raw`X`}</M> along{' '}
          <M>{String.raw`D`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the plane x = 0 meet the cone twice">
        <p>
          Slide the slicing plane towards the vertex. Two branches of a conic ride down and merge
          into a single line — the order of vanishing of <M>{String.raw`x`}</M> along that line is{' '}
          <M>{String.raw`2`}</M>, not <M>{String.raw`1`}</M>, and this single fact is why{' '}
          <M>{String.raw`D`}</M> can fail to be principal while <M>{String.raw`2D`}</M> succeeds.
        </p>
        <ConeWidget />
      </Expand>

      <Exercise num="14.2.I" title="important">
        If <M>{String.raw`X`}</M> is Noetherian and <C id="factorial">factorial</C>, show that
        for any Weil divisor <M>{String.raw`D`}</M>, <M>{String.raw`\sO(D)`}</M> is an invertible
        sheaf. (Hint: It suffices to deal with the case where <M>{String.raw`D`}</M> is irreducible,
        say <M>{String.raw`D = [Y]`}</M>, and to cover <M>{String.raw`X`}</M> by open sets so that
        on each open set <M>{String.raw`U`}</M> there is a function whose divisor is{' '}
        <M>{String.raw`[Y \cap U]`}</M>. One open set will be <M>{String.raw`X - Y`}</M>. Next, we
        find an open set <M>{String.raw`U`}</M> containing an arbitrary{' '}
        <M>{String.raw`p \in Y`}</M>, and a function on <M>{String.raw`U`}</M>. As{' '}
        <M>{String.raw`\sO_{X,p}`}</M> is a{' '}
        <C id="unique-factorization-domain">unique factorization domain</C>, the{' '}
        <C id="prime-ideal">prime</C> corresponding to <M>{String.raw`Y`}</M> is codimension 1 and
        hence principal by Lemma 11.1.6. Let <M>{String.raw`f`}</M> be a generator of this prime
        ideal, interpreted as an element of <M>{String.raw`K(X)`}</M>. It is regular at{' '}
        <M>{String.raw`p`}</M>, it has a finite number of zeros and poles, and through{' '}
        <M>{String.raw`p`}</M>, <M>{String.raw`[Y]`}</M> is the &ldquo;only zero&rdquo; (the only
        component of the divisor of zeros). Let <M>{String.raw`U`}</M> be <M>{String.raw`X`}</M>{' '}
        minus all the other zeros and poles.)
      </Exercise>

      <p>
        <RunIn>14.2.7. The class group.</RunIn> We can now get a handle on the Picard group of a
        normal Noetherian scheme. Define the <strong><C id="class-group">class group</C></strong> of{' '}
        <M>{String.raw`X`}</M>, <M>{String.raw`\operatorname{Cl} X`}</M>, by{' '}
        <M>{String.raw`\operatorname{Weil} X/\operatorname{Prin} X`}</M>. By taking the quotient of
        the inclusion (14.2.0.1) by <M>{String.raw`\operatorname{Prin} X`}</M>, we have the
        inclusion <M>{String.raw`\Pic X \into \operatorname{Cl} X`}</M>. This is summarized in the
        convenient and enlightening diagram.
      </p>

      <EqTag tag="14.2.7.1">{String.raw`
\begin{array}{ccccc}
 & \overset{(\sO(D),\sigma(1))\,${MAPSFROM}\,D}{\longleftarrow} & & & \\
\{(\sL ,s)\}/\text{iso.} & \xrightarrow[\ \div\ ]{\ \sim\ } & \operatorname{LocPrin} X & \hookrightarrow & \operatorname{Weil} X \\
\Big\downarrow & & \Big\downarrow\ {\scriptstyle /\operatorname{Prin} X} & & \Big\downarrow\ {\scriptstyle /\operatorname{Prin} X} \\
\Pic X \; = \; \{\sL\}/\text{iso.} & \xrightarrow{\ \sim\ } & \operatorname{LocPrin} X/\operatorname{Prin} X & \hookrightarrow & \operatorname{Cl} X \\
 & \underset{\sO(D)\,${MAPSFROM}\,D}{\longleftarrow} & & &
\end{array}`}</EqTag>

      <p>
        This diagram is very important, and although it is short to state, it takes time to digest.
      </p>

      <Expand kind="widget" title="Take the diagram apart">
        <p>
          Four moving parts: the isomorphism <M>{String.raw`\div`}</M> along the top, the inclusion
          of locally principal divisors into all Weil divisors, the two quotients by{' '}
          <M>{String.raw`\operatorname{Prin} X`}</M> going down, and the resulting inclusion{' '}
          <M>{String.raw`\Pic X \into \operatorname{Cl} X`}</M> along the bottom. Show them one group
          at a time.
        </p>
        <ClassGroupDiagramWidget />
      </Expand>

      <p>
        In particular, if <M>{String.raw`A`}</M> is a unique factorization domain, then all Weil
        divisors on <M>{String.raw`\Spec A`}</M> are principal by Lemma 11.1.6, so{' '}
        <M>{String.raw`\operatorname{Cl}\Spec A = 0`}</M>, and hence{' '}
        <M>{String.raw`\Pic \Spec A = 0`}</M>.
      </p>

      <p>
        <RunIn>14.2.8.</RunIn> As <M>{String.raw`k[x_1,\dots,x_n]`}</M> has unique factorization,{' '}
        <M>{String.raw`\operatorname{Cl}(\A^n_k) = 0`}</M>, so{' '}
        <M>{String.raw`\boxed{\Pic(\A^n_k) = 0}`}</M>. Geometers might find this believable —
        &ldquo;<M>{String.raw`\C^n`}</M> is a contractible{' '}
        <C id="manifold">manifold</C>, and hence should have no nontrivial line bundles&rdquo; — even
        if some caution is in order, as the kinds of line bundles being considered are entirely
        different: <C id="holomorphic-function">holomorphic</C> vs. topological or{' '}
        <M>{String.raw`C^{\infty}`}</M>. (Aside: for this reason, you might expect that{' '}
        <M>{String.raw`\A^n_k`}</M> also has no nontrivial{' '}
        <C id="vector-bundle">vector bundles</C>. This is the Quillen-Suslin Theorem, formerly known
        as Serre&rsquo;s Conjecture, part of Quillen&rsquo;s work leading to his 1978 Fields Medal.
        The case <M>{String.raw`n = 1`}</M> was Exercise 13.2.C. For a short proof by Vaserstein,
        see [Lan, p. 850].)
      </p>

      <p>
        Removing a closed subset of <M>{String.raw`X`}</M> of codimension greater than 1
        doesn&rsquo;t change the class group, as it doesn&rsquo;t change the Weil divisor group or
        the principal divisors. (Warning: it <em>can</em> affect the Picard group, see Exercise
        14.2.Q.)
      </p>

      <p>
        Removing a subset of codimension 1 changes the Weil divisor group in a controllable way.
        Suppose <M>{String.raw`Z`}</M> is an <em>irreducible</em> codimension 1 subset of{' '}
        <M>{String.raw`X`}</M>. Then we clearly have an{' '}
        <C id="exact-sequence">exact sequence</C>:
      </p>

      <MD>{String.raw`0 \longrightarrow \Z \xrightarrow{\ 1 \mapsto [Z]\ } \operatorname{Weil} X \longrightarrow \operatorname{Weil}(X-Z) \longrightarrow 0.`}</MD>

      <p>
        When we take the quotient by principal divisors, taking into account the fact that we may
        lose exactness on the left, we get an{' '}
        <strong>excision exact sequence for class groups</strong>:
      </p>

      <EqTag tag="14.2.8.1">{String.raw`\Z \xrightarrow{\ 1 \mapsto [Z]\ } \operatorname{Cl} X \longrightarrow \operatorname{Cl}(X-Z) \longrightarrow 0.`}</EqTag>

      <p>(Do you see why?)</p>

      <Expand kind="widget" title="What excision actually does to a class group">
        <p>
          The sequence has exactly one moving part: the class of the thing you removed becomes
          zero. Everything else is forced. Turn the degree up and down and watch{' '}
          <M>{String.raw`\Z`}</M> collapse into <M>{String.raw`\Z/(d)`}</M>.
        </p>
        <ExcisionWidget />
      </Expand>

      <p>
        For example, if <M>{String.raw`U`}</M> is an open subscheme of{' '}
        <M>{String.raw`X = \A^n`}</M>, <M>{String.raw`\Pic U = \{0\}`}</M>.
      </p>

      <p>
        As another application, let <M>{String.raw`X = \P^n_k`}</M>, and <M>{String.raw`Z`}</M> be
        the hyperplane <M>{String.raw`x_0 = 0`}</M>. We have
      </p>

      <MD>{String.raw`\Z \longrightarrow \operatorname{Cl}\P^n_k \longrightarrow \operatorname{Cl}\A^n_k \longrightarrow 0`}</MD>

      <p>
        from which <M>{String.raw`\operatorname{Cl}\P^n_k`}</M> is generated by the class{' '}
        <M>{String.raw`[Z]`}</M>, and <M>{String.raw`\Pic \P^n_k`}</M> is a subgroup of this.
      </p>

      <p>
        <RunIn>14.2.9.</RunIn> By Exercise 14.2.F, <M>{String.raw`[Z] \mapsto \sO(1)`}</M>, and as{' '}
        <M>{String.raw`\sO(n)`}</M> is nontrivial for <M>{String.raw`n \neq 0`}</M> (Exercise
        14.1.B), <M>{String.raw`[Z]`}</M> is not torsion in{' '}
        <M>{String.raw`\operatorname{Cl}\P^n_k`}</M>. Hence{' '}
        <M>{String.raw`\Pic(\P^n_k) \into \operatorname{Cl}(\P^n_k)`}</M> is an isomorphism, and{' '}
        <M>{String.raw`\boxed{\Pic(\P^n_k) \iso \Z}`}</M>, with generator{' '}
        <M>{String.raw`\sO(1)`}</M>. The <strong>degree</strong> of an invertible sheaf on{' '}
        <M>{String.raw`\P^n`}</M> is defined using this: define <M>{String.raw`\deg \sO(d)`}</M> to
        be <M>{String.raw`d`}</M>.
      </p>

      <Expand kind="widget" title="A scoreboard of class groups">
        <p>
          Everything computed in this section, side by side. Note the one row where{' '}
          <M>{String.raw`\Pic`}</M> and <M>{String.raw`\operatorname{Cl}`}</M> disagree.
        </p>
        <ClassGroupGalleryWidget />
      </Expand>

      <p>
        We have gotten good mileage from the fact that the Picard group of the spectrum of a unique
        factorization domain is trivial. More generally, Exercise 14.2.I gives us:
      </p>

      <Proposition num="14.2.10">
        — <em>If <M>{String.raw`X`}</M> is Noetherian and factorial, then for any Weil divisor{' '}
        <M>{String.raw`D`}</M>, <M>{String.raw`\sO(D)`}</M> is invertible, and hence the map{' '}
        <M>{String.raw`\Pic X \to \operatorname{Cl} X`}</M> is an isomorphism.</em>
      </Proposition>

      <p>
        This can be used to make the connection to the class group in number theory precise, see
        Exercise 13.1.M; see also §14.2.13.
      </p>

      <p>
        <RunIn>14.2.11.</RunIn>{' '}
        <em>Mild but important generalization: twisting line bundles by divisors.</em> The above
        constructions can be extended, with <M>{String.raw`\sO_X`}</M> replaced by an arbitrary
        invertible sheaf, as follows. Let <M>{String.raw`\sL`}</M> be an invertible sheaf on a
        normal Noetherian scheme <M>{String.raw`X`}</M>. Then define <M>{String.raw`\sL(D)`}</M> by{' '}
        <M>{String.raw`\sO_X(D) \tensor \sL`}</M>.
      </p>

      <Exercise num="14.2.J" title="easy">
        <p>
          (a) Assume for convenience that <M>{String.raw`X`}</M> is irreducible. Show that sections
          of <M>{String.raw`\sL(D)`}</M> can be interpreted as rational sections of{' '}
          <M>{String.raw`\sL`}</M> with zeros and poles constrained by <M>{String.raw`D`}</M>, just
          as in (14.2.2.1):
        </p>
        <MD>{String.raw`\Gamma(U, \sL(D)) := \{ t \text{ nonzero rational section of } \sL \;:\; \div|_U t + D|_U \ge 0 \} \cup \{0\}.`}</MD>
        <p>
          (b) Suppose <M>{String.raw`D_1`}</M> and <M>{String.raw`D_2`}</M> are locally principal.
          Show that
        </p>
        <MD>{String.raw`(\sO(D_1))(D_2) \iso \sO(D_1 + D_2).`}</MD>
      </Exercise>

      <p>
        <RunIn>14.2.12. Fun examples.</RunIn>
      </p>

      <p>
        We can now actually calculate some Picard and class groups. First, a useful observation:
        notice that you can restrict invertible sheaves on <M>{String.raw`Y`}</M> to any subscheme{' '}
        <M>{String.raw`X`}</M>, and this can be a handy way of checking that an invertible sheaf is
        not trivial. <C id="effective-cartier-divisor">Effective Cartier divisors</C> (§8.4.1)
        sometimes restrict too: if you have an effective Cartier divisor on{' '}
        <M>{String.raw`Y`}</M>, then it restricts to a{' '}
        <C id="closed-subscheme">closed subscheme</C> on <M>{String.raw`X`}</M>, locally cut out
        scheme-theoretically by one equation. If you are fortunate and this equation doesn&rsquo;t
        vanish on any <C id="associated-point">associated point</C> of <M>{String.raw`X`}</M>{' '}
        (§13.6.5), then you get an effective Cartier divisor on <M>{String.raw`X`}</M>. You can
        check that the restriction of effective Cartier divisors corresponds to restriction of
        invertible sheaves (in the sense of Exercise 13.1.H).
      </p>

      <Exercise num="14.2.K" title="a torsion Picard group">
        Suppose that <M>{String.raw`Y`}</M> is a <C id="hypersurface">hypersurface</C> in{' '}
        <M>{String.raw`\P^n_k`}</M> corresponding to an irreducible degree <M>{String.raw`d`}</M>{' '}
        polynomial. Show that{' '}
        <M>{String.raw`\Pic(\P^n_k - Y) \iso \Z/(d)`}</M>. (For differential geometers: this is
        related to the fact that <M>{String.raw`\pi_1(\P^n_k - Y) \iso \Z/(d)`}</M>.) Hint:
        (14.2.8.1).
      </Exercise>

      <p>
        The next two exercises explore consequences of Exercise 14.2.K, and provide us with some
        examples promised in Exercise 5.4.N.
      </p>

      <Exercise num="14.2.L" title="generalizing Exercise 5.4.N">
        Keeping the same notation, assume <M>{String.raw`d > 1`}</M> (so{' '}
        <M>{String.raw`\Pic(\P^n - Y) \neq 0`}</M>), and let{' '}
        <M>{String.raw`H_0, \dots, H_n`}</M> be the <M>{String.raw`n+1`}</M> coordinate hyperplanes
        on <M>{String.raw`\P^n`}</M>. Show that <M>{String.raw`\P^n - Y`}</M> is{' '}
        <C id="affine-scheme">affine</C>, and <M>{String.raw`\P^n - Y - H_i`}</M> is a{' '}
        <C id="distinguished-open-set">distinguished open subset</C> of it. Show that the{' '}
        <M>{String.raw`\P^n - Y - H_i`}</M> form an open cover of <M>{String.raw`\P^n - Y`}</M>.
        Show that <M>{String.raw`\Pic(\P^n - Y - H_i) = 0`}</M>. Then by Exercise 14.2.T, each{' '}
        <M>{String.raw`\P^n - Y - H_i`}</M> is the <M>{String.raw`\Spec`}</M> of a unique
        factorization domain, but <M>{String.raw`\P^n - Y`}</M> is not. Thus the property of being a
        unique factorization domain is not an affine-local property — it satisfies only one of the
        two hypotheses of the Affine Communication Lemma 5.3.2.
      </Exercise>

      <Exercise num="14.2.M">
        Keeping the same notation as the previous exercise, show that on{' '}
        <M>{String.raw`\P^n - Y`}</M>, <M>{String.raw`H_i`}</M> (restricted to this open set) is an
        effective Cartier divisor that is not cut out by a single equation. (Hint: Otherwise it
        would give a trivial element of the class group.)
      </Exercise>

      <Exercise num="14.2.N">
        Show that <M>{String.raw`A := \R[x,y]/(x^2+y^2-1)`}</M> is not a unique factorization
        domain, but <M>{String.raw`A \tensor_{\R} \C`}</M> is. Hint: Exercise 14.2.L.
      </Exercise>

      <Exercise num="14.2.O" title="Picard group of P¹ × P¹">
        <p>Consider</p>
        <MD>{String.raw`X = \P^1_k \times_k \P^1_k \iso \Proj k[w,x,y,z]/(wz-xy),`}</MD>
        <p>
          a smooth quadric surface (see Figure 8.2, and Example 9.6.2). Show that{' '}
          <M>{String.raw`\Pic X \iso \Z \oplus \Z`}</M> as follows: Show that if{' '}
          <M>{String.raw`L = \{\infty\} \times_k \P^1 \subset X`}</M> and{' '}
          <M>{String.raw`M = \P^1 \times_k \{\infty\} \subset X`}</M>, then{' '}
          <M>{String.raw`X - L - M \iso \A^2`}</M>. This will give you a surjection{' '}
          <M>{String.raw`\Z \oplus \Z \onto \operatorname{Cl} X`}</M>. Show that{' '}
          <M>{String.raw`\sO(L)`}</M> restricts to <M>{String.raw`\sO`}</M> on{' '}
          <M>{String.raw`L`}</M> and <M>{String.raw`\sO(1)`}</M> on <M>{String.raw`M`}</M>. Show
          that <M>{String.raw`\sO(M)`}</M> restricts to <M>{String.raw`\sO`}</M> on{' '}
          <M>{String.raw`M`}</M> and <M>{String.raw`\sO(1)`}</M> on <M>{String.raw`L`}</M>. (This
          exercise takes some time, but is enlightening.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Two rulings, two integers">
        <p>
          A divisor class on <M>{String.raw`\P^1 \times \P^1`}</M> is a pair of integers: how many
          vertical rulings, how many horizontal ones. Slide them independently and read off the two
          restrictions the exercise asks you to compute.
        </p>
        <QuadricSurfaceWidget />
      </Expand>

      <Exercise num="14.2.P">
        Show that irreducible smooth projective surfaces (over <M>{String.raw`k`}</M>) can be{' '}
        <C id="birational">birational</C> but not isomorphic. Hint: show <M>{String.raw`\P^2`}</M>{' '}
        is not isomorphic to <M>{String.raw`\P^1 \times \P^1`}</M> using the Picard group. (Aside:
        we will see in Exercise 20.2.D that the Picard group of the &ldquo;blown up plane&rdquo; is{' '}
        <M>{String.raw`\Z^2`}</M>, but in Exercise 20.2.E we will see that the blown up plane is not
        isomorphic to <M>{String.raw`\P^1 \times \P^1`}</M>, using a little more information in the
        Picard group.)
      </Exercise>

      <p>
        This is unlike the case for curves: birational irreducible smooth projective curves (over{' '}
        <M>{String.raw`k`}</M>) must be isomorphic, as we will see in Theorem 17.4.3. Nonetheless,
        any two surfaces are related in a simple way: if <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`X'`}</M> are projective, regular, and birational, then{' '}
        <M>{String.raw`X`}</M> can be sequentially <C id="blow-up">blown up</C> at judiciously
        chosen points, and <M>{String.raw`X'`}</M> can too, such that the two results are isomorphic
        (see [Ha1, Thm. V.5.5]; blowing up will be discussed in Chapter 22).
      </p>

      <Exercise num="14.2.Q" title="Picard group of the cone">
        Let <M>{String.raw`X = \Spec k[x,y,z]/(xy-z^2)`}</M>, a cone, where{' '}
        <M>{String.raw`\operatorname{char} k \neq 2`}</M>. (The characteristic hypothesis is not
        necessary for the result, but is included so you can use Exercise 5.4.H to show normality of{' '}
        <M>{String.raw`X`}</M>.) Show that <M>{String.raw`\Pic X = 0`}</M>, and{' '}
        <M>{String.raw`\operatorname{Cl} X \iso \Z/2`}</M>. Hint: show that the class of{' '}
        <M>{String.raw`Z = \{x = z = 0\}`}</M> (the &ldquo;affine cone over a line&rdquo;) generates{' '}
        <M>{String.raw`\operatorname{Cl} X`}</M> by showing that its complement{' '}
        <M>{String.raw`D(x)`}</M> is isomorphic to an open subset of{' '}
        <M>{String.raw`\A^2_k`}</M>. Show that <M>{String.raw`2[Z] = \div(x)`}</M> and hence
        principal, and that <M>{String.raw`Z`}</M> is not principal, Exercise 14.2.H. (Remark: You
        know enough to show that <M>{String.raw`X - \{(0,0,0)\}`}</M> is factorial. So although the
        class group is insensitive to removing loci of codimension greater than 1, §14.2.8, this is
        not true of the Picard group.)
      </Exercise>

      <p>
        A Weil divisor (on a normal scheme) with a nonzero multiple corresponding to a line bundle
        is called{' '}
        <strong>
          <C id="q-cartier">
            <M>{String.raw`\Q`}</M>-Cartier
          </C>
        </strong>. (We won&rsquo;t use this
        terminology beyond the next exercise.) Exercise 14.2.Q gives an example of a Weil divisor
        that does not correspond to a line bundle, but is nonetheless{' '}
        <M>{String.raw`\Q`}</M>-Cartier. We now give an example of a Weil divisor that is{' '}
        <em>not</em> <M>{String.raw`\Q`}</M>-Cartier.
      </p>

      <Exercise num="14.2.R" title="a non-Q-Cartier divisor">
        On the cone over the smooth quadric surface{' '}
        <M>{String.raw`X = \Spec k[w,x,y,z]/(wz-xy)`}</M>, let <M>{String.raw`Z`}</M> be the Weil
        divisor cut out by <M>{String.raw`w = x = 0`}</M>. Exercise 12.1.D showed that{' '}
        <M>{String.raw`Z`}</M> is not cut out scheme-theoretically by a single equation. Show more:
        that if <M>{String.raw`n \neq 0`}</M>, then <M>{String.raw`n[Z]`}</M> is not locally
        principal. Hint: show that the complement of an effective Cartier divisor on an affine
        scheme is also affine, using Proposition 7.3.4. Then if some multiple of{' '}
        <M>{String.raw`Z`}</M> were locally principal, then the closed subscheme of the complement
        of <M>{String.raw`Z`}</M> cut out by <M>{String.raw`y = z = 0`}</M> would be affine — any
        closed subscheme of an affine scheme is affine. But this is the scheme{' '}
        <M>{String.raw`y = z = 0`}</M> (also known as the <em>wx</em>-plane) minus the point{' '}
        <M>{String.raw`w = x = 0`}</M>, which we have seen is non-affine, §4.4.1.
      </Exercise>

      <Exercise num="14.2.S" star={1} title="for those with sufficient arithmetic background">
        Identify the (ideal) class group of the{' '}
        <C id="ring-of-integers">ring of integers</C> <M>{String.raw`\sO_K`}</M> in a{' '}
        <C id="number-field">number field</C> <M>{String.raw`K`}</M>, as defined in Exercise 13.1.M,
        with the class group of <M>{String.raw`\Spec \sO_K`}</M>, as defined in this section. In
        particular, you will recover the common description of the class group as formal sums of
        prime ideals, modulo an equivalence relation coming from principal fractional ideals.
      </Exercise>

      <p>
        <RunIn>14.2.13. More on class groups and unique factorization.</RunIn>
      </p>

      <p>
        As mentioned in §5.4.6, there are few commonly used means of checking that a ring is a
        unique factorization domain. The next exercise is one of them, and it is useful. For
        example, it implies the classical fact that for rings of integers in number fields, the
        class group is the obstruction to unique factorization (see Exercise 13.1.M and Proposition
        14.2.10).
      </p>

      <Exercise num="14.2.T">
        Suppose that <M>{String.raw`A`}</M> is a Noetherian{' '}
        <C id="integral-domain">integral domain</C>. Show that <M>{String.raw`A`}</M> is a unique
        factorization domain if and only if <M>{String.raw`A`}</M> is{' '}
        <C id="integrally-closed">integrally closed</C> and{' '}
        <M>{String.raw`\operatorname{Cl}\Spec A = 0`}</M>. (One direction is easy: we have already
        shown that unique factorization domains are integrally closed in their{' '}
        <C id="fraction-field">fraction fields</C>. Also, Lemma 11.1.6 shows that all codimension 1
        prime ideals of a unique factorization domain are principal, so that implies that{' '}
        <M>{String.raw`\operatorname{Cl}\Spec A = 0`}</M>. It remains to show that if{' '}
        <M>{String.raw`A`}</M> is integrally closed and{' '}
        <M>{String.raw`\operatorname{Cl}\Spec A = 0`}</M>, then all codimension 1 prime ideals are
        principal, as this characterizes unique factorization domains (Proposition 11.3.5).
        Algebraic Hartogs&rsquo;s Lemma 11.3.11, may arise in your argument.) This is the third
        important characterization of unique factorization domains promised in §5.4.6.
      </Exercise>

      <p>
        My final favorite method of checking that a ring is a unique factorization domain (§5.4.6)
        is Nagata&rsquo;s Lemma. It is also the least useful.
      </p>

      <Exercise num="14.2.U" star={2} title="Nagata's Lemma">
        <p>
          Suppose <M>{String.raw`A`}</M> is a Noetherian domain,{' '}
          <M>{String.raw`x \in A`}</M> an element such that <M>{String.raw`(x)`}</M> is prime and{' '}
          <M>{String.raw`A_x = A[1/x]`}</M> is a unique factorization domain. Then{' '}
          <M>{String.raw`A`}</M> is a unique factorization domain. (Hint: Exercise 14.2.T. Use the
          short exact sequence
        </p>
        <MD>{String.raw`\Z[(x)] \to \operatorname{Cl}\Spec A \to \operatorname{Cl}\Spec A_x \to 0`}</MD>
        <p>
          (14.2.8.1) to show that <M>{String.raw`\operatorname{Cl}\Spec A = 0`}</M>. Prove that{' '}
          <M>{String.raw`A[1/x]`}</M> is integrally closed, then show that <M>{String.raw`A`}</M> is
          integrally closed as follows. Suppose{' '}
          <M>{String.raw`T^n + a_{n-1}T^{n-1} + \cdots + a_0 = 0`}</M>, where{' '}
          <M>{String.raw`a_i \in A`}</M>, and <M>{String.raw`T \in K(A)`}</M>. Then by integral
          closedness of <M>{String.raw`A_x`}</M>, we have that <M>{String.raw`T = r/x^m`}</M>, where
          if <M>{String.raw`m > 0`}</M>, then <M>{String.raw`r \notin (x)`}</M>. Then we quickly get
          a contradiction if <M>{String.raw`m > 0`}</M>.)
        </p>
      </Exercise>

      <p>
        This leads to a fun algebra fact promised in Remark 12.8.6. Suppose <M>{String.raw`k`}</M>{' '}
        is an algebraically closed field of characteristic not 2. Let{' '}
        <M>{String.raw`A = k[x_1,\dots,x_n]/(x_1^2 + \cdots + x_m^2)`}</M> where{' '}
        <M>{String.raw`m \le n`}</M>. When <M>{String.raw`m \le 2`}</M>, we get some special
        behavior. (If <M>{String.raw`m = 0`}</M>, we get affine space; if{' '}
        <M>{String.raw`m = 1`}</M>, we get a nonreduced scheme; if <M>{String.raw`m = 2`}</M>, we
        get a reducible scheme that is the union of two affine spaces.)
      </p>

      <p>
        If <M>{String.raw`m \ge 3`}</M>, we have verified that <M>{String.raw`\Spec A`}</M> is
        normal, in Exercise 5.4.I(b). In fact, if <M>{String.raw`m \ge 3`}</M>, then{' '}
        <M>{String.raw`A`}</M> is a unique factorization domain <em>unless</em>{' '}
        <M>{String.raw`m = 3`}</M> or <M>{String.raw`m = 4`}</M> (Exercise 5.4.L; see also Exercise
        12.1.E). For the case <M>{String.raw`m = 3`}</M>:
      </p>

      <MD>{String.raw`A = k[x,y,z,w_1,\dots,w_{n-3}]/(x^2+y^2-z^2)`}</MD>

      <p>
        is not a unique factorization domain, as it is has nonzero class group (by essentially the
        same argument as for Exercise 14.2.Q).
      </p>

      <p>
        The failure at 4 comes from the geometry of the quadric surface: we have checked that in{' '}
        <M>{String.raw`\Spec k[w,x,y,z]/(wz-xy)`}</M>, there is a codimension 1 irreducible subset —
        the cone over a line in a ruling — that is not principal.
      </p>

      <Exercise num="14.2.V" title="the case m ≥ 5">
        <p>
          Suppose that <M>{String.raw`k`}</M> is algebraically closed of characteristic not 2. Show
          that if <M>{String.raw`\ell \ge 3`}</M>, then
        </p>
        <MD>{String.raw`A = k[a,b,x_1,\dots,x_n]/(ab - x_1^2 - \cdots - x_{\ell}^2)`}</MD>
        <p>is a unique factorization domain, by using Nagata&rsquo;s Lemma with <M>{String.raw`x = a`}</M>.</p>
      </Exercise>
    </Section>
  )
}
