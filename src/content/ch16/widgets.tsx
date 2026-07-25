/**
 * Interactive machinery for Chapter 16.
 *
 * Everything here is self-contained, deterministic, and built only out of the
 * shared widget kit plus plain SVG.  Each one lives behind a collapsed
 * <Expand>, so a reader going straight down the page sees exactly the book.
 */
import { useState } from 'react'
import {
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Curve, ParamCurve, Dot, Seg, Note, Diagram, M,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const VIOLET = '#7c3aed'
const TEAL = '#0d9488'
const ROSE = '#be123c'

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

const divisors = (n: number) => {
  const d: number[] = []
  for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i)
  return d
}

function Bars({
  labels, series, height = 140, max,
}: {
  labels: string[]
  series: { name: string; color: string; values: number[] }[]
  height?: number
  max?: number
}) {
  const n = labels.length
  const W = 460
  const padL = 30, padB = 34, padT = 16
  const top = max ?? Math.max(1, ...series.flatMap((s) => s.values))
  const slot = (W - padL - 10) / n
  const bw = Math.max(4, (slot - 8) / series.length)
  const y = (v: number) => height - padB - (v / top) * (height - padB - padT)
  return (
    <svg viewBox={`0 0 ${W} ${height}`} className="mx-auto block h-auto w-full" style={{ maxWidth: W }}>
      <line x1={padL} y1={height - padB} x2={W - 6} y2={height - padB} stroke="#78716c" strokeWidth={1} />
      {series.map((s, si) =>
        s.values.map((v, i) => (
          <rect
            key={`${s.name}-${i}`}
            x={padL + i * slot + 4 + si * bw}
            y={y(v)}
            width={bw - 1.5}
            height={Math.max(0, height - padB - y(v))}
            fill={s.color}
            opacity={0.85}
          />
        )),
      )}
      {labels.map((l, i) => (
        <text key={l} x={padL + i * slot + slot / 2} y={height - padB + 13} fontSize={9.5} textAnchor="middle" fill="#57534e">
          {l}
        </text>
      ))}
      {series.map((s, si) => (
        <g key={s.name}>
          <rect x={padL + si * 170} y={height - 14} width={9} height={9} fill={s.color} opacity={0.85} />
          <text x={padL + si * 170 + 13} y={height - 6} fontSize={10} fill="#44403c">{s.name}</text>
        </g>
      ))}
    </svg>
  )
}

function Panel({ children }: { children: React.ReactNode }) {
  return <div className="space-y-1 rounded bg-white p-2 text-[13px] ring-1 ring-stone-200">{children}</div>
}

/* ------------------------------------------------------- 16.1  the adjunction */

export function AdjointPairWidget() {
  const [m, setM] = useState(12)
  const [a, setA] = useState(8)
  const [bi, setBi] = useState(2)

  const divs = divisors(m)
  const b = divs[Math.min(bi, divs.length - 1)]
  const ext = gcd(a, m)          // N ⊗_B A = Z/gcd(a,m)
  const left = gcd(ext, b)       // Hom_A(N ⊗ A, M)
  const right = gcd(a, b)        // Hom_B(N, M_B)

  return (
    <WidgetFrame
      title="Hom_A(N ⊗B A, M) ≅ Hom_B(N, M_B)"
      onReset={() => { setM(12); setA(8); setBi(2) }}
      caption={
        <>
          <M>{String.raw`B = \Z \to A = \Z/m`}</M>, <M>{String.raw`N = \Z/a`}</M> a{' '}
          <M>{String.raw`B`}</M>-module and <M>{String.raw`M = \Z/b`}</M> an{' '}
          <M>{String.raw`A`}</M>-module (so <M>{String.raw`b`}</M> must divide{' '}
          <M>{String.raw`m`}</M>). Extension of scalars sends{' '}
          <M>{String.raw`N`}</M> to <M>{String.raw`\Z/\gcd(a,m)`}</M>; restriction of scalars sends{' '}
          <M>{String.raw`M`}</M> to the same abelian group <M>{String.raw`\Z/b`}</M>, now only a{' '}
          <M>{String.raw`\Z`}</M>-module. Both Hom-groups come out as{' '}
          <M>{String.raw`\Z/\gcd(a,b)`}</M>, whatever you do to the dials. In Chapter 16 the left
          adjoint becomes pullback and the right adjoint becomes pushforward.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={(v) => { setM(v); setBi(0) }} min={2} max={16} />
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={1} max={16} />
        <Slider
          label={<span>which divisor <M>{String.raw`b \mid m`}</M></span>}
          value={Math.min(bi, divs.length - 1)}
          onChange={setBi}
          min={0}
          max={divs.length - 1}
          format={() => String(b)}
        />
      </Row>
      <Panel>
        <p>
          <span className="text-stone-500">extension of scalars: </span>
          <M>{String.raw`N \otimes_B A = \Z/${a} \otimes_\Z \Z/${m} = \Z/${ext}`}</M>
        </p>
        <p>
          <span className="text-stone-500">restriction of scalars: </span>
          <M>{String.raw`M_B = \Z/${b}`}</M>
          <span className="text-stone-500"> (same group, fewer scalars)</span>
        </p>
      </Panel>
      <Row>
        <Readout label={<M>{String.raw`|\Hom_A(N \otimes_B A, M)|`}</M>} value={String(left)} />
        <Readout label={<M>{String.raw`|\Hom_B(N, M_B)|`}</M>} value={String(right)} />
        <Readout label="equal?" value={left === right ? 'always' : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* -------------------------------------------------- 16.2.A  pushforward of ~M */

export function PushforwardModuleWidget() {
  const [d, setD] = useState(3)
  const [c, setC] = useState(1)

  const roots: number[] = []
  if (d % 2 === 1) roots.push(Math.sign(c) * Math.pow(Math.abs(c), 1 / d))
  else if (c > 0) { roots.push(Math.pow(c, 1 / d), -Math.pow(c, 1 / d)) }
  else if (c === 0) roots.push(0)

  const basis = Array.from({ length: d }, (_, i) => (i === 0 ? '1' : i === 1 ? 'x' : `x^{${i}}`)).join(',\\; ')

  return (
    <WidgetFrame
      title="π∗ along Spec k[x] → Spec k[y], y ↦ x^d"
      onReset={() => { setD(3); setC(1) }}
      caption={
        <>
          Exercise 16.2.A says <M>{String.raw`\pi_* \widetilde{M} = \widetilde{M_B}`}</M>: the module
          is untouched, only its ring of scalars shrinks. With{' '}
          <M>{String.raw`M = A = k[x]`}</M> and <M>{String.raw`B = k[y]`}</M> acting through{' '}
          <M>{String.raw`y = x^d`}</M>, the restricted module is free over{' '}
          <M>{String.raw`B`}</M> of rank <M>{String.raw`d`}</M>. That rank is the number of points
          in a fiber, which is why the pushforward under a{' '}
          <M>{String.raw`d`}</M>-to-one map is a rank <M>{String.raw`d`}</M> bundle downstairs. Only
          the real points of the fiber are drawn.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={5} />
        <Slider label={<M>{String.raw`y = c`}</M>} value={c} onChange={setC} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.7, 1.7]} yDomain={[-2.3, 2.3]} height={230}>
        <Seg from={[-1.7, 0]} to={[1.7, 0]} stroke="#d6d3d1" />
        <Seg from={[0, -2.3]} to={[0, 2.3]} stroke="#d6d3d1" />
        <Curve f={(x) => Math.pow(x, d)} stroke={VIOLET} />
        <Seg from={[-1.7, c]} to={[1.7, c]} stroke={TEAL} dash="4 3" />
        {roots.map((r, i) => <Dot key={i} x={r} y={c} r={5} fill={ROSE} />)}
        <Note x={-1.65} y={2.0}>{`y = x^${d}`}</Note>
        <Note x={0.9} y={c + 0.12} fill={TEAL}>y = c</Note>
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`\rank_B \pi_* \sO_X`}</M>} value={String(d)} />
        <Readout label="real points in the fiber" value={String(roots.length)} />
        <Readout label="quasicoherent?" value="yes" />
      </Row>
      <Panel>
        <p>
          <span className="text-stone-500">basis of </span>
          <M>{String.raw`\pi_* \sO_X`}</M>
          <span className="text-stone-500"> over </span>
          <M>{String.raw`B`}</M>
          <span className="text-stone-500">: </span>
          <M>{basis}</M>
        </p>
      </Panel>
    </WidgetFrame>
  )
}

/* ---------------------------------------- 16.2.C  when does coherence survive? */

type PushKey = 'finite' | 'line'

export function CoherencePushforwardWidget() {
  const [key, setKey] = useState<PushKey>('finite')
  const [d, setD] = useState(3)

  const finite = key === 'finite'
  const gens = finite
    ? Array.from({ length: d }, (_, i) => (i === 0 ? '1' : i === 1 ? 't' : `t^{${i}}`))
    : ['1', 't', 't^{2}', 't^{3}', 't^{4}', '\\cdots']

  return (
    <WidgetFrame
      title="π∗OX: finitely generated, or not"
      onReset={() => { setKey('finite'); setD(3) }}
      caption={
        <>
          Coherence is about finite generation, and pushforward preserves it exactly when the fibers
          are finite. For the finite morphism <M>{String.raw`y \mapsto t^d`}</M> the module{' '}
          <M>{String.raw`\pi_* \sO_X`}</M> is generated by{' '}
          <M>{String.raw`1, t, \dots, t^{d-1}`}</M>. For{' '}
          <M>{String.raw`\pi \colon \A^1_k \to \Spec k`}</M> it is{' '}
          <M>{String.raw`k[t]`}</M> itself, and no finite list of polynomials generates{' '}
          <M>{String.raw`k[t]`}</M> as a <M>{String.raw`k`}</M>-vector space. That single difference
          is Exercise 16.2.C versus the counterexample just before it.
        </>
      }
    >
      <Row>
        <Choice
          label="morphism"
          value={key}
          onChange={setKey}
          options={[
            { value: 'finite', label: 'finite: Spec k[t] → Spec k[y], y = t^d' },
            { value: 'line', label: 'A¹ₖ → Spec k' },
          ]}
        />
        {finite && <Stepper label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />}
      </Row>
      <div className="flex flex-wrap items-center gap-1.5 rounded bg-white p-2 text-[13px] ring-1 ring-stone-200">
        <span className="text-stone-500">generators of π∗O over the base:</span>
        {gens.map((g, i) => (
          <span key={i} className="rounded border border-violet-300 bg-violet-50 px-1.5 py-0.5">
            <M>{g}</M>
          </span>
        ))}
      </div>
      <Row>
        <Readout label="number of generators" value={finite ? String(d) : '∞'} />
        <Readout label="finite type?" value={finite ? 'yes' : 'no'} />
        <Readout label="π∗F coherent?" value={finite ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------------------- 16.3.2 / Figure 16.1  pullback */

type PullKey = 'structure' | 'sky'

export function PullbackModuleWidget() {
  const [key, setKey] = useState<PullKey>('sky')
  const [d, setD] = useState(3)
  const [c, setC] = useState(1)

  // the d complex d-th roots of the real number c
  const r = Math.pow(Math.abs(c), 1 / d)
  const theta0 = c < 0 ? Math.PI : 0
  const pts = Array.from({ length: d }, (_, j) => {
    const th = (theta0 + 2 * Math.PI * j) / d
    return { x: r * Math.cos(th), y: r * Math.sin(th) }
  })
  const collapsed = Math.abs(c) < 1e-9

  return (
    <WidgetFrame
      title="N ⊗B A for k[y] → k[x], y ↦ x^d"
      onReset={() => { setKey('sky'); setD(3); setC(1) }}
      caption={
        <>
          The plane drawn is <M>{String.raw`\Spec A = \Spec k[x]`}</M> (real axis horizontal,
          imaginary vertical), and downstairs is{' '}
          <M>{String.raw`\Spec B = \Spec k[y]`}</M> with the chosen point{' '}
          <M>{String.raw`y = c`}</M>. For <M>{String.raw`N = B/(y-c)`}</M>, formula (16.3.2.1) gives{' '}
          <M>{String.raw`\Gamma(\Spec A, \pi^*\sG) = N \otimes_B A = k[x]/(x^d - c)`}</M> — a scheme
          of length <M>{String.raw`d`}</M> supported exactly on the preimage of{' '}
          <M>{String.raw`c`}</M>. Slide <M>{String.raw`c`}</M> to <M>{String.raw`0`}</M> and the{' '}
          <M>{String.raw`d`}</M> reduced points fuse into one point with a length-
          <M>{String.raw`d`}</M> fat structure. For <M>{String.raw`N = B`}</M> the answer is
          Theorem 16.3.7(1): <M>{String.raw`\pi^*\sO_Y = \sO_X`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`\sG = \widetilde{N}`}</M>}
          value={key}
          onChange={setKey}
          options={[
            { value: 'sky', label: 'N = B/(y − c)' },
            { value: 'structure', label: 'N = B  (i.e. G = O_Y)' },
          ]}
        />
        <Stepper label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-2} max={2} step={0.02} format={(v) => v.toFixed(2)} />
      </Row>
      {key === 'sky' ? (
        <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.3, 1.3]} height={220}>
          <Seg from={[-1.6, 0]} to={[1.6, 0]} stroke="#d6d3d1" />
          <Seg from={[0, -1.3]} to={[0, 1.3]} stroke="#d6d3d1" />
          <ParamCurve
            x={(t) => r * Math.cos(t)}
            y={(t) => r * Math.sin(t)}
            t0={0}
            t1={2 * Math.PI}
            stroke="#d8b4fe"
            width={1}
            dash="3 3"
          />
          {pts.map((p, i) => (
            <Dot key={i} x={p.x} y={p.y} r={collapsed ? 8 : 5} fill={collapsed ? '#a8a29e' : ROSE} />
          ))}
          <Note x={-1.55} y={1.1}>{`Spec k[x]/(x^${d} − c)`}</Note>
          {collapsed && <Note x={0.14} y={0.18} fill={ROSE}>{`one point, length ${d}`}</Note>}
        </Plot>
      ) : (
        <Panel>
          <p>
            <M>{String.raw`N \otimes_B A = B \otimes_B A = A`}</M>
            <span className="text-stone-500">, i.e. </span>
            <M>{String.raw`\pi^* \sO_Y \iso \sO_X`}</M>
            <span className="text-stone-500"> — Theorem 16.3.7(1).</span>
          </p>
        </Panel>
      )}
      <Row>
        <Readout label={<M>{String.raw`\dim_k N \otimes_B A`}</M>} value={key === 'sky' ? String(d) : '∞'} />
        <Readout label="distinct points of support" value={key === 'sky' ? (collapsed ? '1' : String(d)) : 'all of Spec A'} />
        <Readout label="length is constant?" value={key === 'sky' ? 'yes — π is flat here' : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------------- 16.3.4  counting the adjunction */

export function PullbackAdjunctionWidget() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(3)
  const [d, setD] = useState(2)
  const dim = Math.min(a * d, b)

  return (
    <WidgetFrame
      title="Hom(π*G, F) ↔ Hom(G, π∗F), counted"
      onReset={() => { setA(2); setB(3); setD(2) }}
      caption={
        <>
          <M>{String.raw`\pi \colon \Spec k[x] \to \Spec k[y]`}</M>,{' '}
          <M>{String.raw`y \mapsto x^d`}</M>;{' '}
          <M>{String.raw`\sG = \widetilde{k[y]/(y^a)}`}</M> and{' '}
          <M>{String.raw`\sF = \widetilde{k[x]/(x^b)}`}</M>. Pulling back multiplies the length of
          the fat point by <M>{String.raw`d`}</M>, giving{' '}
          <M>{String.raw`\pi^*\sG = \widetilde{k[x]/(x^{ad})}`}</M>; pushing forward changes nothing
          but the scalars. A homomorphism out of{' '}
          <M>{String.raw`k[x]/(x^{ad})`}</M> into <M>{String.raw`k[x]/(x^{b})`}</M> is determined by
          the image of <M>{String.raw`1`}</M>, which must be killed by{' '}
          <M>{String.raw`x^{ad}`}</M>: dimension <M>{String.raw`\min(ad, b)`}</M>. On the other side
          you look for elements of <M>{String.raw`k[x]/(x^b)`}</M> killed by{' '}
          <M>{String.raw`y^a = x^{ad}`}</M> — the same subspace. The bijection is not a coincidence;
          it is the universal property.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={1} max={6} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={1} max={12} />
        <Stepper label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={4} />
      </Row>
      <Panel>
        <p><M>{String.raw`\pi^*\sG = \widetilde{k[x]/(x^{${a * d}})}`}</M></p>
        <p><M>{String.raw`\pi_*\sF = k[x]/(x^{${b}}) \text{ as a } k[y]\text{-module}`}</M></p>
      </Panel>
      <Row>
        <Readout label={<M>{String.raw`\dim \Hom_{\sO_X}(\pi^*\sG, \sF)`}</M>} value={String(dim)} />
        <Readout label={<M>{String.raw`\dim \Hom_{\sO_Y}(\sG, \pi_*\sF)`}</M>} value={String(dim)} />
        <Readout label={<M>{String.raw`\min(ad, b)`}</M>} value={String(dim)} />
      </Row>
      <Bars
        labels={Array.from({ length: 9 }, (_, i) => `b=${i + 1}`)}
        series={[
          { name: 'Hom(π*G, F)', color: VIOLET, values: Array.from({ length: 9 }, (_, i) => Math.min(a * d, i + 1)) },
          { name: 'Hom(G, π∗F)', color: TEAL, values: Array.from({ length: 9 }, (_, i) => Math.min(a * d, i + 1)) },
        ]}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------- 16.3.7(3)  pulling back transition data */

export function TransitionPullbackWidget() {
  const [n, setN] = useState(2)
  const [e, setE] = useState(2)
  const ne = n * e

  return (
    <WidgetFrame
      title="π*O(n) = O(ne) under [u:v] ↦ [u^e : v^e]"
      onReset={() => { setN(2); setE(2) }}
      caption={
        <>
          <M>{String.raw`\sO(n)`}</M> on the target <M>{String.raw`\P^1`}</M> is glued from{' '}
          <M>{String.raw`\sO`}</M> on <M>{String.raw`D(x_0)`}</M> and{' '}
          <M>{String.raw`D(x_1)`}</M> by the transition function{' '}
          <M>{String.raw`(x_1/x_0)^n`}</M>. Theorem 16.3.7(3) says: pull back the open cover, pull
          back the transition function, done. Since{' '}
          <M>{String.raw`\pi^*(x_1/x_0) = (v/u)^e`}</M>, the new transition function is{' '}
          <M>{String.raw`(v/u)^{ne}`}</M> — so the answer is{' '}
          <M>{String.raw`\sO(ne)`}</M>, with no computation of sections anywhere. Note that the rank
          never changes, only the twisting.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-4} max={4} />
        <Stepper label={<M>{String.raw`e`}</M>} value={e} onChange={setE} min={1} max={5} />
      </Row>
      <Panel>
        <p>
          <span className="text-stone-500">on <M>{String.raw`Y = \P^1`}</M>: </span>
          <M>{String.raw`T_{01} = (x_1/x_0)^{${n}}`}</M>
        </p>
        <p>
          <span className="text-stone-500">pull back: </span>
          <M>{String.raw`\pi^*T_{01} = \left((v/u)^{${e}}\right)^{${n}} = (v/u)^{${ne}}`}</M>
        </p>
        <p>
          <span className="text-stone-500">so </span>
          <M>{String.raw`\pi^*\sO(${n}) \iso \sO(${ne})`}</M>
        </p>
      </Panel>
      <Row>
        <Readout label={<M>{String.raw`\rank \pi^*\sO(n)`}</M>} value="1" />
        <Readout label={<M>{String.raw`\dim_k \Gamma(\P^1, \sO(n))`}</M>} value={String(Math.max(0, n + 1))} />
        <Readout label={<M>{String.raw`\dim_k \Gamma(\P^1, \pi^*\sO(n))`}</M>} value={String(Math.max(0, ne + 1))} />
      </Row>
      <Bars
        labels={Array.from({ length: 9 }, (_, i) => `${i - 4}`)}
        series={[
          { name: 'dim Γ(O(m))', color: TEAL, values: Array.from({ length: 9 }, (_, i) => Math.max(0, i - 4 + 1)) },
          { name: `dim Γ(π*O(m)) = dim Γ(O(${e}m))`, color: VIOLET, values: Array.from({ length: 9 }, (_, i) => Math.max(0, (i - 4) * e + 1)) },
        ]}
      />
    </WidgetFrame>
  )
}

/* --------------------------------------- 16.3.F  pullback is not left exact */

export function PullbackNotLeftExactWidget() {
  const [s, setS] = useState(1)
  const atOrigin = Math.abs(s) < 1e-9
  const dimSky = atOrigin ? 1 : 0

  return (
    <WidgetFrame
      title="Restricting 0 → O(−p) → O → i∗O|p → 0 to a point"
      onReset={() => setS(1)}
      caption={
        <>
          On <M>{String.raw`\A^1_k = \Spec k[t]`}</M> the sequence is{' '}
          <M>{String.raw`0 \to tk[t] \to k[t] \to k \to 0`}</M>. Restricting to the point{' '}
          <M>{String.raw`t = s`}</M> means tensoring with{' '}
          <M>{String.raw`k[t]/(t-s)`}</M>. The first map takes the generator{' '}
          <M>{String.raw`t`}</M> of <M>{String.raw`\sO(-p)`}</M> to the function{' '}
          <M>{String.raw`t`}</M>, whose value at <M>{String.raw`s`}</M> is{' '}
          <M>{String.raw`s`}</M>: an isomorphism of one-dimensional fibers away from the origin, and
          the zero map at the origin. The right-hand end stays exact no matter what — that is
          Theorem 16.3.7(10) — but injectivity on the left is lost exactly at{' '}
          <M>{String.raw`p`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`s`}</M>} value={s} onChange={setS} min={-1.5} max={1.5} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.7, 1.7]} yDomain={[-0.7, 0.7]} height={110}>
        <Seg from={[-1.7, 0]} to={[1.7, 0]} stroke="#44403c" />
        <Dot x={0} y={0} r={5} fill={ROSE} label="p" labelDx={-4} labelDy={-10} />
        <Dot x={s} y={0} r={5} fill={VIOLET} label="s" labelDx={-3} labelDy={16} />
        <Note x={-1.65} y={0.42}>A¹ₖ</Note>
      </Plot>
      <Panel>
        <p>
          <M>{String.raw`0 \to k \overset{\times ${atOrigin ? '0' : s.toFixed(2)}}{\longrightarrow} k \to ${atOrigin ? 'k' : '0'} \to 0`}</M>
        </p>
      </Panel>
      <Row>
        <Readout label={<M>{String.raw`\dim (\sO(-p))|_s`}</M>} value="1" />
        <Readout label={<M>{String.raw`\dim \sO|_s`}</M>} value="1" />
        <Readout label={<M>{String.raw`\dim (i_*\sO|_p)|_s`}</M>} value={String(dimSky)} />
      </Row>
      <Row>
        <Readout label="left map injective?" value={atOrigin ? 'no' : 'yes'} />
        <Readout label="right-exact?" value="always" />
        <Readout label="left-exact?" value={atOrigin ? 'fails' : 'holds here'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------- 16.3.G  the push-pull map */

const PUSHPULL_STEPS = [
  {
    title: 'the unit of the adjunction upstairs',
    tex: String.raw`\sF \longrightarrow \psi'_* (\psi')^* \sF`,
    note: 'Every sheaf maps to the pushforward of its own pullback; this is the unit of the adjunction for ψ′.',
  },
  {
    title: 'push it down by π∗',
    tex: String.raw`\pi_* \sF \longrightarrow \pi_* \psi'_* (\psi')^* \sF`,
    note: 'π∗ is a functor, so it carries the previous arrow along.',
  },
  {
    title: 'use commutativity of the square',
    tex: String.raw`\pi_* \psi'_* (\psi')^* \sF \;=\; \psi_* \pi'_* (\psi')^* \sF`,
    note: 'π ∘ ψ′ = ψ ∘ π′, and pushforward is functorial in the morphism, so the two composites agree.',
  },
  {
    title: 'take the adjoint of the composite',
    tex: String.raw`\psi^* \pi_* \sF \longrightarrow \pi'_* (\psi')^* \sF`,
    note: 'A map G → ψ∗H is the same as a map ψ*G → H. That is the morphism asked for.',
  },
]

export function PushPullWidget() {
  const [step, setStep] = useState(1)
  const shown = PUSHPULL_STEPS.slice(0, step)

  return (
    <WidgetFrame
      title="Constructing ψ*π∗F → π′∗(ψ′)*F"
      onReset={() => setStep(1)}
      caption={
        <>
          Nothing in this construction requires a choice: each arrow is the unit or counit of an
          adjunction, or the functoriality of pushforward. That is what &ldquo;natural
          morphism&rdquo; means. Taking <M>{String.raw`Z`}</M> to be a single point{' '}
          <M>{String.raw`q`}</M> of <M>{String.raw`Y`}</M> turns the result into (16.3.7.3), the
          comparison between the fiber of the pushforward and the sections over the fiber.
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
      <Row>
        <Stepper label="steps shown" value={step} onChange={setStep} min={1} max={4} />
        <Readout label="choices made" value="none" />
      </Row>
      <div className="space-y-2">
        {shown.map((s, i) => (
          <div key={i} className="rounded bg-white p-2 ring-1 ring-stone-200">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-violet-800">
              {i + 1}. {s.title}
            </p>
            <M>{s.tex}</M>
            <p className="text-[12.5px] text-stone-600">{s.note}</p>
          </div>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* --------------------------------------------- 16.3.H  the projection formula */

export function ProjectionFormulaWidget() {
  const [r, setR] = useState(3)
  const boxes = Array.from({ length: r }, (_, i) => i)

  return (
    <WidgetFrame
      title="(π∗F) ⊗ G ≅ π∗(F ⊗ π*G) when G is free"
      onReset={() => setR(3)}
      caption={
        <>
          With <M>{String.raw`\sG = \sO_Y^{\oplus r}`}</M> the left side is{' '}
          <M>{String.raw`(\pi_*\sF)^{\oplus r}`}</M>. On the right,{' '}
          <M>{String.raw`\pi^*\sO_Y^{\oplus r} = \sO_X^{\oplus r}`}</M> by Theorem 16.3.7(1) and
          (5), so <M>{String.raw`\sF \otimes \pi^*\sG = \sF^{\oplus r}`}</M>, and pushforward
          commutes with finite direct sums. The two stacks are the same height for every{' '}
          <M>{String.raw`r`}</M>. For locally free <M>{String.raw`\sG`}</M> you run this argument on
          a trivializing cover and glue, which is Exercise 16.3.H(b).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`r = \rank \sG`}</M>} value={r} onChange={setR} min={1} max={6} />
      </Row>
      <div className="flex items-center justify-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <div className="flex flex-col-reverse gap-0.5">
            {boxes.map((i) => (
              <div key={i} className="h-5 w-24 rounded-sm bg-violet-300/70 ring-1 ring-violet-400" />
            ))}
          </div>
          <span className="text-[12px] text-stone-600"><M>{String.raw`(\pi_*\sF) \otimes \sG`}</M></span>
        </div>
        <span className="text-[18px] text-stone-500">≅</span>
        <div className="flex flex-col items-center gap-1">
          <div className="flex flex-col-reverse gap-0.5">
            {boxes.map((i) => (
              <div key={i} className="h-5 w-24 rounded-sm bg-teal-300/70 ring-1 ring-teal-500" />
            ))}
          </div>
          <span className="text-[12px] text-stone-600"><M>{String.raw`\pi_*(\sF \otimes \pi^*\sG)`}</M></span>
        </div>
      </div>
      <Row>
        <Readout label="copies on the left" value={String(r)} />
        <Readout label="copies on the right" value={String(r)} />
        <Readout label="π affine needed?" value="no, if G is locally free" />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------- 16.3.9  pulling back ideal sheaves */

export function IdealSheafPullbackWidget() {
  const [s, setS] = useState(0.8)
  const atOrigin = Math.abs(s) < 1e-9

  return (
    <WidgetFrame
      title="μ*IX/Y → IX′/Y′ need not be injective"
      onReset={() => setS(0.8)}
      caption={
        <>
          <M>{String.raw`Y = \A^1_k`}</M>, <M>{String.raw`X = V(t)`}</M> the origin, so{' '}
          <M>{String.raw`\sI_{X/Y} = (t)`}</M> is free of rank one. Let{' '}
          <M>{String.raw`Y'`}</M> be a reduced point mapping to <M>{String.raw`t = s`}</M>. Then{' '}
          <M>{String.raw`\mu^*\sI_{X/Y}`}</M> is one-dimensional for every{' '}
          <M>{String.raw`s`}</M>, and the map to <M>{String.raw`\sO_{Y'}`}</M> is multiplication by{' '}
          <M>{String.raw`s`}</M>. Away from the origin it is an isomorphism onto{' '}
          <M>{String.raw`\sI_{X'/Y'} = \sO_{Y'}`}</M> (as <M>{String.raw`X'`}</M> is empty); at the
          origin <M>{String.raw`X' = Y'`}</M>, so <M>{String.raw`\sI_{X'/Y'} = 0`}</M> and the map
          dies. The <em>image</em> is always right, which is exactly the conclusion of
          Remark 16.3.9.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`s`}</M>} value={s} onChange={setS} min={-1.5} max={1.5} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.7, 1.7]} yDomain={[-0.7, 0.7]} height={110}>
        <Seg from={[-1.7, 0]} to={[1.7, 0]} stroke="#44403c" />
        <Dot x={0} y={0} r={6} fill={ROSE} label="X = V(t)" labelDx={-18} labelDy={-10} />
        <Dot x={s} y={0} r={5} fill={VIOLET} label="μ(Y′)" labelDx={-10} labelDy={17} />
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`X' = X \times_Y Y'`}</M>} value={atOrigin ? "Y′" : '∅'} />
        <Readout label={<M>{String.raw`\dim \mu^*\sI_{X/Y}`}</M>} value="1" />
        <Readout label={<M>{String.raw`\dim \sI_{X'/Y'}`}</M>} value={atOrigin ? '0' : '1'} />
      </Row>
      <Row>
        <Readout label="the map is" value={atOrigin ? 'multiplication by 0' : `multiplication by ${s.toFixed(2)}`} />
        <Readout label="injective?" value={atOrigin ? 'no' : 'yes'} />
        <Readout label="image = the ideal?" value="always" />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------------------- 16.3.1  three definitions, sorted */

type DefKey = 'a' | 'b' | 'c'

const DEFS: Record<DefKey, { name: string; gives: string; costs: string; proves: string }> = {
  a: {
    name: '(a) affine-local, N ⊗B A',
    gives: 'Γ(Spec A, π*G) = N ⊗B A, so every module-theoretic fact is available at once.',
    costs: 'Turning it into a definition when the target is not affine needs a tedious gluing.',
    proves: 'quasicoherence; finite type; tensor products; stalks and fibers; right-exactness',
  },
  b: {
    name: '(b) by universal property',
    gives: 'Hom(π*G, F) ↔ Hom(G, π∗F), functorially — so π*G is unique up to unique isomorphism.',
    costs: 'Existence still has to be proved, and it lives in O-modules, not obviously in QCoh.',
    proves: 'uniqueness; locality on the target; functoriality; the push-pull and projection maps',
  },
  c: {
    name: '(c) π−1G ⊗π−1OY OX',
    gives: 'A short formula that makes sense on any ringed space, and visibly satisfies (b).',
    costs: 'It is not obvious that it takes quasicoherent sheaves to quasicoherent sheaves.',
    proves: 'existence, on ringed spaces in general',
  },
}

export function ThreeDefinitionsWidget() {
  const [key, setKey] = useState<DefKey>('a')
  const d = DEFS[key]
  return (
    <WidgetFrame
      title="Which definition of π* proves what"
      onReset={() => setKey('a')}
      caption={
        <>
          The logic of <M>{String.raw`\S 16.3`}</M> is a triangle: (c) proves the pullback{' '}
          <em>exists</em>, (b) proves it is <em>unique</em> and local on the target, and (a) proves
          it is <em>quasicoherent</em> and computes it. Vakil&rsquo;s remark that
          &ldquo;together they give a good understanding&rdquo; is exactly the observation that no
          single one of the three does all three jobs.
        </>
      }
    >
      <Row>
        <Choice
          label="definition"
          value={key}
          onChange={setKey}
          options={[
            { value: 'a', label: '(a) affines' },
            { value: 'b', label: '(b) universal property' },
            { value: 'c', label: '(c) explicit' },
          ]}
        />
      </Row>
      <Panel>
        <p className="font-semibold text-stone-800">{d.name}</p>
        <p><span className="text-stone-500">gives you: </span>{d.gives}</p>
        <p><span className="text-stone-500">costs you: </span>{d.costs}</p>
        <p><span className="text-stone-500">used to prove: </span>{d.proves}</p>
      </Panel>
    </WidgetFrame>
  )
}

/* --------------------------------- 16.4.1  sections of a line bundle ↦ a morphism */

export function SectionsToMapWidget() {
  const [d, setD] = useState(2)
  const [chosen, setChosen] = useState<number[]>([0, 1, 2])
  const [theta, setTheta] = useState(0.7)

  const idx = Array.from({ length: d + 1 }, (_, i) => i)
  const inSeries = idx.filter((i) => chosen.includes(i))
  const toggle = (i: number) =>
    setChosen((c) => (c.includes(i) ? c.filter((j) => j !== i) : [...c, i].sort((a, b) => a - b)))

  const cx = Math.cos(theta), cy = Math.sin(theta)
  const val = (i: number) => Math.pow(cx, d - i) * Math.pow(cy, i)
  const vals = inSeries.map(val)
  const maxAbs = Math.max(...vals.map((v) => Math.abs(v)), 1e-12)
  const normalized = vals.map((v) => (v / maxAbs).toFixed(3)).join(' : ')

  const iMin = inSeries.length ? Math.min(...inSeries) : 0
  const iMax = inSeries.length ? Math.max(...inSeries) : d
  const base10 = inSeries.length === 0 || iMin > 0
  const base01 = inSeries.length === 0 || iMax < d
  const baseText =
    inSeries.length === 0 ? 'all of P¹'
      : base10 && base01 ? '{[1:0], [0:1]}'
        : base10 ? '{[1:0]}'
          : base01 ? '{[0:1]}' : '∅'

  // ratio check for the two extreme chosen indices
  const i0 = iMax, j0 = iMin
  const lhs = inSeries.length > 1 ? val(i0) / val(j0) : NaN
  const rhs = inSeries.length > 1 ? Math.pow(cy / cx, i0 - j0) : NaN

  return (
    <WidgetFrame
      title="[s0 : ⋯ : sn] on P¹, with L = O(d)"
      onReset={() => { setD(2); setChosen([0, 1, 2]); setTheta(0.7) }}
      caption={
        <>
          The sections switched on are the monomials{' '}
          <M>{String.raw`x^{d-i}y^{i}`}</M>, all of them global sections of{' '}
          <M>{String.raw`\sO(d)`}</M>. Where they have no common zero they give a morphism to{' '}
          <M>{String.raw`\P^n`}</M>; where they all vanish there is only a rational map (Remark
          16.4.3). The last two readouts are the identity{' '}
          <M>{String.raw`s_i/s_j = \pi^*(x_i/x_j)`}</M> which the proof of Theorem 16.4.1 turns on:
          the left one is computed from the sections upstairs, the right one by pulling back a
          coordinate ratio from <M>{String.raw`\P^n`}</M>.
        </>
      }
    >
      <Row>
        <Stepper
          label={<M>{String.raw`d`}</M>}
          value={d}
          onChange={(v) => { setD(v); setChosen((c) => c.filter((i) => i <= v)) }}
          min={1}
          max={5}
        />
        <Slider label={<span>point p, angle</span>} value={theta} onChange={setTheta} min={0.05} max={Math.PI - 0.05} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        {idx.map((i) => (
          <Toggle
            key={i}
            label={<M>{String.raw`x^{${d - i}}y^{${i}}`}</M>}
            value={chosen.includes(i)}
            onChange={() => toggle(i)}
          />
        ))}
      </Row>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-0.45, 1.45]} height={180}>
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={Math.PI} stroke="#44403c" width={1.4} />
        <Dot x={1} y={0} r={6} fill={base10 ? ROSE : TEAL} label="[1:0]" labelDx={-14} labelDy={16} />
        <Dot x={-1} y={0} r={6} fill={base01 ? ROSE : TEAL} label="[0:1]" labelDx={-12} labelDy={16} />
        <Dot x={cx} y={cy} r={5} fill={VIOLET} label="p" />
        <Note x={-1.45} y={1.28}>real points of P¹; red = base point</Note>
      </Plot>
      <Row>
        <Readout label="number of sections" value={String(inSeries.length)} />
        <Readout label="target" value={inSeries.length ? `P^${inSeries.length - 1}` : '—'} />
        <Readout label="base locus" value={baseText} />
      </Row>
      <Panel>
        <p><span className="text-stone-500">image of p: </span><span className="font-mono">[{normalized || '—'}]</span></p>
        <p>
          <span className="text-stone-500">
            <M>{String.raw`s_i/s_j`}</M> from the sections:{' '}
          </span>
          <span className="font-mono">{Number.isFinite(lhs) ? lhs.toFixed(4) : '—'}</span>
          <span className="text-stone-500">
            {'  '}<M>{String.raw`\pi^*(x_i/x_j)`}</M> from the target:{' '}
          </span>
          <span className="font-mono">{Number.isFinite(rhs) ? rhs.toFixed(4) : '—'}</span>
        </p>
      </Panel>
    </WidgetFrame>
  )
}

/* ------------------------------------ 16.4.B / 16.4.C  fractional linear maps */

export function FractionalLinearWidget() {
  const [p1, setP1] = useState(-1.5)
  const [p2, setP2] = useState(0.5)
  const [p3, setP3] = useState(2)
  const [z, setZ] = useState(1)

  const det = (p2 - p3) * (p2 - p1) * (p1 - p3)
  const distinct = Math.abs(p1 - p2) > 1e-6 && Math.abs(p2 - p3) > 1e-6 && Math.abs(p1 - p3) > 1e-6
  const phi = (t: number) => ((t - p1) * (p2 - p3)) / ((t - p3) * (p2 - p1))
  const fz = phi(z)

  return (
    <WidgetFrame
      title="The unique automorphism of P¹ taking (p₁,p₂,p₃) to (0,1,∞)"
      onReset={() => { setP1(-1.5); setP2(0.5); setP3(2); setZ(1) }}
      caption={
        <>
          By Exercise 16.4.B every automorphism of <M>{String.raw`\P^1_k`}</M> is a matrix in{' '}
          <M>{String.raw`\mathrm{PGL}_2(k)`}</M>, acting by{' '}
          <M>{String.raw`z \mapsto (az+b)/(cz+d)`}</M>. Three points determine it: the map above is{' '}
          <M>{String.raw`z \mapsto \dfrac{(z-p_1)(p_2-p_3)}{(z-p_3)(p_2-p_1)}`}</M>, the cross
          ratio, and composing two such gives Exercise 16.4.C&rsquo;s strict three-transitivity. The
          determinant is <M>{String.raw`(p_2-p_3)(p_2-p_1)(p_1-p_3)`}</M>: it vanishes exactly when
          two of the points collide, which is precisely when &ldquo;precisely one
          automorphism&rdquo; breaks down.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`p_1`}</M>} value={p1} onChange={setP1} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`p_2`}</M>} value={p2} onChange={setP2} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`p_3`}</M>} value={p3} onChange={setP3} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`z`}</M>} value={z} onChange={setZ} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-3.4, 3.4]} yDomain={[-1.6, 1.6]} height={150}>
        <Seg from={[-3.4, 0.7]} to={[3.4, 0.7]} stroke="#44403c" />
        <Seg from={[-3.4, -0.7]} to={[3.4, -0.7]} stroke="#44403c" />
        <Dot x={p1} y={0.7} r={5} fill={VIOLET} label="p₁" labelDy={-9} />
        <Dot x={p2} y={0.7} r={5} fill={TEAL} label="p₂" labelDy={-9} />
        <Dot x={p3} y={0.7} r={5} fill={ROSE} label="p₃" labelDy={-9} />
        <Dot x={0} y={-0.7} r={5} fill={VIOLET} label="0" labelDy={17} />
        <Dot x={1} y={-0.7} r={5} fill={TEAL} label="1" labelDy={17} />
        <Note x={2.6} y={-0.62} fill={ROSE}>p₃ ↦ ∞</Note>
        <Dot x={z} y={0.7} r={4} hollow fill="#57534e" label="z" labelDx={4} labelDy={-9} />
        {Number.isFinite(fz) && Math.abs(fz) < 3.3 && (
          <Dot x={fz} y={-0.7} r={4} hollow fill="#57534e" label="φ(z)" labelDx={4} labelDy={17} />
        )}
        <Note x={-3.3} y={1.15}>source P¹</Note>
        <Note x={-3.3} y={-1.35}>target P¹</Note>
      </Plot>
      <Row>
        <Readout label="det" value={det.toFixed(3)} />
        <Readout label="invertible?" value={distinct ? 'yes' : 'no — points collided'} />
        <Readout label="φ(z)" value={Number.isFinite(fz) ? fz.toFixed(3) : '∞'} />
      </Row>
    </WidgetFrame>
  )
}

/* ---------------------------------------- 16.4.5 / 16.4.6  the Veronese embedding */

export function VeroneseWidget() {
  const [n, setN] = useState(2)
  const [d, setD] = useState(2)
  const dim = binom(n + d, d)

  return (
    <WidgetFrame
      title="The Veronese |O(d)| : Pⁿ → P^(binom(n+d,d)−1)"
      onReset={() => { setN(2); setD(2) }}
      caption={
        <>
          The complete linear series of <M>{String.raw`\sO_{\P^n_k}(d)`}</M> has{' '}
          <M>{String.raw`\binom{n+d}{d}`}</M> members, one for each degree-
          <M>{String.raw`d`}</M> monomial, and the subset{' '}
          <M>{String.raw`x_0^d, \dots, x_n^d`}</M> already has no common zero — so the series is
          base-point-free and Theorem 16.4.1 hands us a morphism. For{' '}
          <M>{String.raw`n = 1`}</M> the image is the rational normal curve of degree{' '}
          <M>{String.raw`d`}</M>, drawn here in the chart <M>{String.raw`x = 1`}</M> by its first
          and last affine coordinates <M>{String.raw`(t, t^d)`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
        <Stepper label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={6} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim_k \Gamma(\P^n,\sO(d))`}</M>} value={String(dim)} />
        <Readout label="target" value={`P^${dim - 1}`} />
        <Readout label="base-point-free?" value="yes" />
        <Readout label="closed embedding?" value="yes (§8.2.8)" />
      </Row>
      {n === 1 && (
        <Plot xDomain={[-1.5, 1.5]} yDomain={[-1.6, 1.6]} height={190}>
          <Seg from={[-1.5, 0]} to={[1.5, 0]} stroke="#d6d3d1" />
          <Seg from={[0, -1.6]} to={[0, 1.6]} stroke="#d6d3d1" />
          <Curve f={(t) => Math.pow(t, d)} stroke={VIOLET} />
          <Note x={-1.45} y={1.35}>{`(x_1/x_0 , x_d/x_0) = (t, t^${d})`}</Note>
        </Plot>
      )}
      <Bars
        labels={Array.from({ length: 6 }, (_, i) => `d=${i + 1}`)}
        series={[{ name: `dim Γ(P^${n}, O(d))`, color: VIOLET, values: Array.from({ length: 6 }, (_, i) => binom(n + i + 1, i + 1)) }]}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------- 16.4.8  box-times and Segre counting */

export function SegreBoxWidget() {
  const [m, setM] = useState(1)
  const [n, setN] = useState(1)
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)

  const dimA = binom(a + m, m)
  const dimB = binom(b + n, n)
  const target = m * n + m + n
  const check = (m + 1) * (n + 1) - 1

  return (
    <WidgetFrame
      title="O(a,b) = O(a) ⊠ O(b) on Pᵐ × Pⁿ"
      onReset={() => { setM(1); setN(1); setA(1); setB(1) }}
      caption={
        <>
          <M>{String.raw`\sF \boxtimes \sG = \pi_X^*\sF \otimes \pi_Y^*\sG`}</M>: pull both sheaves
          up to the product and multiply. Its sections are spanned by products of a degree-
          <M>{String.raw`a`}</M> form in the first set of variables with a degree-
          <M>{String.raw`b`}</M> form in the second, so the count is a product of binomials. Setting{' '}
          <M>{String.raw`a = b = 1`}</M> gives the complete linear series of{' '}
          <M>{String.raw`\sO(1,1)`}</M>, of dimension{' '}
          <M>{String.raw`(m+1)(n+1)`}</M>, whence the Segre target{' '}
          <M>{String.raw`\P^{mn+m+n}`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={4} />
        <Stepper label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
        <Stepper label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={0} max={4} />
        <Stepper label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={0} max={4} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim \Gamma(\P^m,\sO(a))`}</M>} value={String(dimA)} />
        <Readout label={<M>{String.raw`\dim \Gamma(\P^n,\sO(b))`}</M>} value={String(dimB)} />
        <Readout label={<M>{String.raw`\dim \Gamma(\sO(a,b))`}</M>} value={String(dimA * dimB)} />
      </Row>
      <Row>
        <Readout label="Segre target" value={`P^${target}`} />
        <Readout label={<M>{String.raw`(m+1)(n+1)-1`}</M>} value={String(check)} />
        <Readout label="agree?" value={check === target ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------- 16.4.10 / Figure 16.2  the proper nonprojective X */

export function GlueP3Widget() {
  const [n1, setN1] = useState(1)
  const [n2, setN2] = useState(1)
  const eq1 = n1 === 2 * n2
  const eq2 = 2 * n1 === n2

  return (
    <WidgetFrame
      title="Gluing two P³'s: n₁ = 2n₂ and 2n₁ = n₂"
      onReset={() => { setN1(1); setN2(1) }}
      caption={
        <>
          A line in <M>{String.raw`\P^3`}</M> has degree <M>{String.raw`1`}</M> and a conic has
          degree <M>{String.raw`2`}</M>, so restricting{' '}
          <M>{String.raw`\sO_{X_i}(n_i)`}</M> to <M>{String.raw`Z_i`}</M> and{' '}
          <M>{String.raw`Z'_i`}</M> gives <M>{String.raw`\sO(n_i)`}</M> and{' '}
          <M>{String.raw`\sO(2n_i)`}</M>. The gluing declares{' '}
          <M>{String.raw`Z_1 = Z'_2`}</M> and <M>{String.raw`Z'_1 = Z_2`}</M>, forcing the two
          equations below. Substituting one into the other gives{' '}
          <M>{String.raw`n_1 = 4n_1`}</M>, so <M>{String.raw`n_1 = 0`}</M> — but a very ample sheaf
          needs <M>{String.raw`n_1 > 0`}</M>. There is no invertible sheaf to embed{' '}
          <M>{String.raw`X`}</M> with, so <M>{String.raw`X`}</M> is proper but not projective.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n_1`}</M>} value={n1} onChange={setN1} min={1} max={8} />
        <Slider label={<M>{String.raw`n_2`}</M>} value={n2} onChange={setN2} min={1} max={8} />
      </Row>
      <svg viewBox="0 0 460 180" className="mx-auto block h-auto w-full" style={{ maxWidth: 460 }}>
        <ellipse cx="105" cy="90" rx="88" ry="62" fill="none" stroke="#44403c" strokeWidth="1.3" />
        <ellipse cx="355" cy="90" rx="88" ry="62" fill="none" stroke="#44403c" strokeWidth="1.3" />
        <text x="26" y="34" fontSize="12" fill="#1c1917">X₁ ≅ P³</text>
        <text x="392" y="34" fontSize="12" fill="#1c1917">X₂ ≅ P³</text>
        <line x1="70" y1="66" x2="100" y2="52" stroke={VIOLET} strokeWidth="2" />
        <text x="44" y="62" fontSize="11" fill={VIOLET}>Z₁ : O({n1})</text>
        <ellipse cx="88" cy="120" rx="18" ry="11" fill="none" stroke={TEAL} strokeWidth="2" />
        <text x="20" y="124" fontSize="11" fill={TEAL}>Z′₁ : O({2 * n1})</text>
        <line x1="330" y1="128" x2="360" y2="114" stroke={VIOLET} strokeWidth="2" />
        <text x="336" y="146" fontSize="11" fill={VIOLET}>Z₂ : O({n2})</text>
        <ellipse cx="356" cy="58" rx="18" ry="11" fill="none" stroke={TEAL} strokeWidth="2" />
        <text x="380" y="56" fontSize="11" fill={TEAL}>Z′₂ : O({2 * n2})</text>
        <line x1="300" y1="60" x2="200" y2="60" stroke={eq1 ? TEAL : ROSE} strokeWidth="1.4" />
        <line x1="200" y1="118" x2="300" y2="118" stroke={eq2 ? TEAL : ROSE} strokeWidth="1.4" />
        <text x="250" y="52" fontSize="10.5" textAnchor="middle" fill={eq1 ? TEAL : ROSE}>
          Z₁ = Z′₂ : {n1} = 2·{n2}?
        </text>
        <text x="250" y="134" fontSize="10.5" textAnchor="middle" fill={eq2 ? TEAL : ROSE}>
          Z′₁ = Z₂ : 2·{n1} = {n2}?
        </text>
        <text x="250" y="90" fontSize="12" textAnchor="middle" fill="#57534e" fontStyle="italic">glue</text>
      </svg>
      <Row>
        <Readout label="n₁ = 2n₂" value={eq1 ? 'holds' : 'fails'} />
        <Readout label="2n₁ = n₂" value={eq2 ? 'holds' : 'fails'} />
        <Readout label="both, with n₁, n₂ > 0" value="impossible" />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------ 16.4.12  the fibered product of two rings */

export function FiberedProductRingWidget() {
  const [c1, setC1] = useState(1)
  const [c2, setC2] = useState(1)
  const inR = c1 === c2

  return (
    <WidgetFrame
      title="R = A₁ ×(A₁/I₁ → A₂/I₂) A₂"
      onReset={() => { setC1(1); setC2(1) }}
      caption={
        <>
          With <M>{String.raw`A_1 = k[x]`}</M>, <M>{String.raw`A_2 = k[y]`}</M> and{' '}
          <M>{String.raw`I_1 = (x)`}</M>, <M>{String.raw`I_2 = (y)`}</M>, both{' '}
          <M>{String.raw`A_i/I_i`}</M> are <M>{String.raw`k`}</M>, and{' '}
          <M>{String.raw`\phi^\sharp`}</M> is the identity. So a pair{' '}
          <M>{String.raw`(a_1(x), a_2(y))`}</M> lies in <M>{String.raw`R`}</M> exactly when{' '}
          <M>{String.raw`a_1(0) = a_2(0)`}</M>. That subring is generated by{' '}
          <M>{String.raw`(1,1)`}</M>, <M>{String.raw`(x,0)`}</M> and{' '}
          <M>{String.raw`(0,y)`}</M> with the single relation{' '}
          <M>{String.raw`(x,0)\cdot(0,y) = 0`}</M>: it is{' '}
          <M>{String.raw`k[x,y]/(xy)`}</M>, and <M>{String.raw`\Spec R`}</M> is the two lines glued
          at the origin drawn below. Exercise 16.4.M says the general locally ringed space
          construction gives back exactly this.
        </>
      }
    >
      <Row>
        <Slider label={<span><M>{String.raw`a_1(0)`}</M></span>} value={c1} onChange={setC1} min={-3} max={3} />
        <Slider label={<span><M>{String.raw`a_2(0)`}</M></span>} value={c2} onChange={setC2} min={-3} max={3} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={190}>
        <Seg from={[-2.1, 0]} to={[2.1, 0]} stroke={VIOLET} width={2.2} />
        <Seg from={[0, -2.1]} to={[0, 2.1]} stroke={TEAL} width={2.2} />
        <Dot x={0} y={0} r={6} fill={inR ? TEAL : ROSE} />
        <Note x={1.3} y={0.2} fill={VIOLET}>Spec A₁ = Spec k[x]</Note>
        <Note x={0.16} y={1.85} fill={TEAL}>Spec A₂ = Spec k[y]</Note>
        <Note x={0.16} y={-0.45}>Z₁ = Z₂ glued here</Note>
      </Plot>
      <Row>
        <Readout label="(a₁, a₂) ∈ R?" value={inR ? 'yes' : 'no'} />
        <Readout label="condition" value="a₁(0) = a₂(0)" />
        <Readout label="Spec R" value="k[x,y]/(xy)" />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------ 16.5.2  clearing the denominators */

type ClearKey = 'book1' | 'book2' | 'custom'

export function ClearDenominatorsWidget() {
  const [key, setKey] = useState<ClearKey>('book1')
  const [v0, setV0] = useState(-3)
  const [v1, setV1] = useState(-2)

  const preset: Record<ClearKey, { f0: string; f1: string; a: number; b: number } | null> = {
    book1: { f0: String.raw`t^4 + t^{-3}`, f1: String.raw`t^{-2} + 4t`, a: -3, b: -2 },
    book2: { f0: String.raw`t^2 + t^3`, f1: String.raw`t^2 + t^4`, a: 2, b: 2 },
    custom: null,
  }
  const p = preset[key]
  const a = p ? p.a : v0
  const b = p ? p.b : v1
  const N = Math.min(a, b)
  const cleared: Record<ClearKey, { g0: string; g1: string } | null> = {
    book1: { g0: String.raw`t^7 + 1`, g1: String.raw`t + 4t^4` },
    book2: { g0: String.raw`1 + t`, g1: String.raw`1 + t^2` },
    custom: null,
  }
  const cl = cleared[key]
  const at0 = a < b ? '[1 : 0]' : b < a ? '[0 : 1]' : '[∗ : ∗], both nonzero'

  return (
    <WidgetFrame
      title="Multiply by t^(−N), where N = min val_p f_i"
      onReset={() => { setKey('book1'); setV0(-3); setV1(-2) }}
      caption={
        <>
          A map to <M>{String.raw`\P^n`}</M> is a list of functions up to a common scalar, so
          multiplying every coordinate by <M>{String.raw`t^{-N}`}</M> gives the <em>same</em>{' '}
          morphism away from <M>{String.raw`p`}</M>. Choosing{' '}
          <M>{String.raw`N = \min_i(\mathrm{val}_p f_i)`}</M> makes every coordinate regular at{' '}
          <M>{String.raw`p`}</M> and at least one of them nonvanishing there, which is exactly
          &ldquo;<M>{String.raw`n+1`}</M> functions with no common zeros&rdquo; — and Theorem 16.4.1
          converts that back into a morphism defined at <M>{String.raw`p`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label="example"
          value={key}
          onChange={setKey}
          options={[
            { value: 'book1', label: 'clear denominators' },
            { value: 'book2', label: 'divide out t²' },
            { value: 'custom', label: 'set the valuations' },
          ]}
        />
      </Row>
      {key === 'custom' && (
        <Row>
          <Slider label={<M>{String.raw`\mathrm{val}_p f_0`}</M>} value={v0} onChange={setV0} min={-5} max={5} />
          <Slider label={<M>{String.raw`\mathrm{val}_p f_1`}</M>} value={v1} onChange={setV1} min={-5} max={5} />
        </Row>
      )}
      <Panel>
        {p && (
          <p>
            <span className="text-stone-500">given: </span>
            <M>{String.raw`t \mapsto [\, ${p.f0} \, , \, ${p.f1} \,]`}</M>
          </p>
        )}
        <p>
          <span className="text-stone-500">valuations at </span><M>{String.raw`p`}</M>
          <span className="text-stone-500">: </span>
          <M>{String.raw`(${a},\, ${b})`}</M>
          <span className="text-stone-500">, so </span><M>{String.raw`N = ${N}`}</M>
        </p>
        {cl && (
          <p>
            <span className="text-stone-500">after multiplying by </span>
            <M>{String.raw`t^{${-N}}`}</M>
            <span className="text-stone-500">: </span>
            <M>{String.raw`t \mapsto [\, ${cl.g0} \, , \, ${cl.g1} \,]`}</M>
          </p>
        )}
        <p>
          <span className="text-stone-500">new valuations: </span>
          <M>{String.raw`(${a - N},\, ${b - N})`}</M>
        </p>
      </Panel>
      <Row>
        <Readout label="N" value={String(N)} />
        <Readout label="common zero at p?" value="no" />
        <Readout label="extended value at t = 0" value={at0} />
      </Row>
    </WidgetFrame>
  )
}

/* --------------------------------- 16.5.A  each hypothesis is really necessary */

type FailKey = 'a' | 'b' | 'c'

export function ExtensionFailsWidget() {
  const [key, setKey] = useState<FailKey>('a')
  const [m, setM] = useState(1)
  const [u, setU] = useState(0.8)

  return (
    <WidgetFrame
      title="Exercise 16.5.A: dropping one hypothesis at a time"
      onReset={() => { setKey('a'); setM(1); setU(0.8) }}
      caption={
        <>
          (a) <M>{String.raw`t \mapsto 1/t`}</M> has nowhere to go in{' '}
          <M>{String.raw`\A^1`}</M>: projectivity of the target is what supplies the missing point.
          (b) On <M>{String.raw`\A^2`}</M> the value <M>{String.raw`[x:y]`}</M> along the line{' '}
          <M>{String.raw`y = mx`}</M> is the constant <M>{String.raw`[1:m]`}</M>, so every point of{' '}
          <M>{String.raw`\P^1`}</M> is a limit at the origin: one-dimensionality is what makes the
          limit unique. (c) On the cuspidal cubic{' '}
          <M>{String.raw`(x,y) = (u^2, u^3)`}</M> the ratio{' '}
          <M>{String.raw`y/x = u`}</M> lies in the fraction field but <em>not</em> in the local ring
          at the cusp, which is not a discrete valuation ring — so there is no{' '}
          <M>{String.raw`\mathrm{val}_p`}</M> to minimise and no uniformizer to clear with.
        </>
      }
    >
      <Row>
        <Choice
          label="case"
          value={key}
          onChange={setKey}
          options={[
            { value: 'a', label: '(a) Y not projective' },
            { value: 'b', label: '(b) C not a curve' },
            { value: 'c', label: '(c) C singular' },
          ]}
        />
        {key === 'b' && <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-3} max={3} step={0.05} format={(v) => v.toFixed(2)} />}
        {key === 'c' && <Slider label={<M>{String.raw`u`}</M>} value={u} onChange={setU} min={-1.4} max={1.4} step={0.02} format={(v) => v.toFixed(2)} />}
      </Row>

      {key === 'a' && (
        <>
          <Plot xDomain={[-2.2, 2.2]} yDomain={[-4, 4]} height={200}>
            <Seg from={[-2.2, 0]} to={[2.2, 0]} stroke="#d6d3d1" />
            <Seg from={[0, -4]} to={[0, 4]} stroke="#d6d3d1" />
            <Curve f={(t) => 1 / t} stroke={VIOLET} />
            <Dot x={0} y={0} r={5} fill={ROSE} label="p = 0" labelDx={6} labelDy={16} />
            <Note x={-2.1} y={3.3}>t ↦ 1/t</Note>
          </Plot>
          <Row>
            <Readout label="limit as t → 0" value="∞" />
            <Readout label="∞ ∈ A¹?" value="no" />
            <Readout label="∞ ∈ P¹?" value="yes — so the theorem needs Y projective" />
          </Row>
        </>
      )}

      {key === 'b' && (
        <>
          <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={200}>
            <Seg from={[-2.2, 0]} to={[2.2, 0]} stroke="#d6d3d1" />
            <Seg from={[0, -2.2]} to={[0, 2.2]} stroke="#d6d3d1" />
            <Seg from={[-2, -2 * m]} to={[2, 2 * m]} stroke={VIOLET} width={2} />
            <Dot x={0} y={0} r={5} fill={ROSE} label="p = (0,0)" labelDx={7} labelDy={16} />
            <Dot x={1} y={m} r={4} fill={TEAL} />
            <Note x={-2.1} y={1.9}>{`along y = ${m.toFixed(2)}x the image is constant`}</Note>
          </Plot>
          <Row>
            <Readout label="image along the line" value={`[1 : ${m.toFixed(2)}]`} />
            <Readout label="depends on m?" value="yes" />
            <Readout label="limit at p" value="not well defined" />
          </Row>
        </>
      )}

      {key === 'c' && (
        <>
          <Plot xDomain={[-0.6, 2.2]} yDomain={[-2.2, 2.2]} height={200}>
            <Seg from={[-0.6, 0]} to={[2.2, 0]} stroke="#d6d3d1" />
            <Seg from={[0, -2.2]} to={[0, 2.2]} stroke="#d6d3d1" />
            <ParamCurve x={(t) => t * t} y={(t) => t * t * t} t0={-1.45} t1={1.45} stroke={VIOLET} width={2} />
            <Dot x={0} y={0} r={5} fill={ROSE} label="cusp p" labelDx={6} labelDy={-8} />
            <Dot x={u * u} y={u * u * u} r={5} fill={TEAL} />
            <Note x={0.75} y={1.85}>y² = x³</Note>
          </Plot>
          <Row>
            <Readout label="y/x at the marked point" value={u.toFixed(3)} />
            <Readout label={<M>{String.raw`y/x \in \sO_{C,p}`}</M>} value="no" />
            <Readout label={<M>{String.raw`\sO_{C,p}`}</M>} value="not a DVR" />
          </Row>
        </>
      )}
    </WidgetFrame>
  )
}

/* -------------------------------------------- 16.6.2  ample versus very ample */

export function AmpleVeryAmpleWidget() {
  const [d, setD] = useState(1)
  const [n, setN] = useState(1)
  const nd = n * d
  const dim = Math.max(0, nd + 1)

  return (
    <WidgetFrame
      title="L = O(d) on P¹: when is L^⊗n very ample?"
      onReset={() => { setD(1); setN(1) }}
      caption={
        <>
          <M>{String.raw`\sL^{\otimes n} = \sO(nd)`}</M> has{' '}
          <M>{String.raw`nd + 1`}</M> sections when <M>{String.raw`nd \geq 0`}</M> and none at all
          when <M>{String.raw`nd < 0`}</M>. Its complete linear series is base-point-free exactly
          when <M>{String.raw`nd \geq 0`}</M>, and embeds <M>{String.raw`\P^1`}</M> as a rational
          normal curve exactly when <M>{String.raw`nd \geq 1`}</M>. So condition (a) of
          Theorem 16.6.2 holds precisely for <M>{String.raw`d \geq 1`}</M> — and then (a&rsquo;)
          holds too, illustrating the last line of the proof.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={-3} max={4} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={6} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\sL^{\otimes n}`}</M>} value={`O(${nd})`} />
        <Readout label={<M>{String.raw`\dim_k \Gamma`}</M>} value={String(dim)} />
        <Readout label="base-point-free?" value={nd >= 0 ? 'yes' : 'no'} />
        <Readout label="very ample?" value={nd >= 1 ? 'yes' : 'no'} />
      </Row>
      <Row>
        <Readout label="L ample? (some power very ample)" value={d >= 1 ? 'yes' : 'no'} />
        <Readout label="smallest N with L^⊗N very ample" value={d >= 1 ? '1' : '—'} />
      </Row>
      <Bars
        labels={Array.from({ length: 6 }, (_, i) => `n=${i + 1}`)}
        series={[{ name: `dim Γ(P¹, O(nd)), d = ${d}`, color: VIOLET, values: Array.from({ length: 6 }, (_, i) => Math.max(0, (i + 1) * d + 1)) }]}
      />
    </WidgetFrame>
  )
}

/* -------------------------------------- 16.6.2(c)  the Xf form a base for the topology */

export function AmpleBaseTopologyWidget() {
  const [count, setCount] = useState(2)
  const [offset, setOffset] = useState(0.4)

  const angles = Array.from({ length: count }, (_, j) => offset + (j * Math.PI) / (count + 0.5))
  const factors = angles
    .map((th) => {
      const s = Math.sin(th).toFixed(2)
      const c = Math.cos(th).toFixed(2)
      return `(${s}\\,x - ${c}\\,y)`
    })
    .join('')

  return (
    <WidgetFrame
      title="Removing points from P¹ with a section of O(n)"
      onReset={() => { setCount(2); setOffset(0.4) }}
      caption={
        <>
          Condition (c) of Theorem 16.6.2 asks that the sets{' '}
          <M>{String.raw`X_f = \{p : f(p) \neq 0\}`}</M> be a base for the topology. On{' '}
          <M>{String.raw`\P^1`}</M>, a closed set is a finite set of points; to avoid exactly those
          points take <M>{String.raw`f`}</M> to be the product of the corresponding linear forms, a
          section of <M>{String.raw`\sO(n)`}</M> with <M>{String.raw`n`}</M> the number of points.
          Each such <M>{String.raw`X_f`}</M> is affine, so condition (c&rsquo;) holds as well —
          which is the first, and easiest, implication of the proof.
        </>
      }
    >
      <Row>
        <Stepper label="points removed" value={count} onChange={setCount} min={1} max={4} />
        <Slider label="rotate" value={offset} onChange={setOffset} min={0} max={Math.PI} step={0.01} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-0.45, 1.45]} height={175}>
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={Math.PI} stroke={TEAL} width={2.4} />
        {angles.map((th, i) => (
          <Dot key={i} x={Math.cos(th)} y={Math.sin(th)} r={5} fill={ROSE} />
        ))}
        <Note x={-1.45} y={1.28}>teal = Xf, red = the zeros of f</Note>
      </Plot>
      <Panel>
        <p>
          <span className="text-stone-500">a section of </span>
          <M>{String.raw`\sO(${count})`}</M>
          <span className="text-stone-500">: </span>
          <M>{String.raw`f = ${factors}`}</M>
        </p>
      </Panel>
      <Row>
        <Readout label="n" value={String(count)} />
        <Readout label="Xf affine?" value="yes" />
        <Readout label="base for the topology?" value="yes" />
      </Row>
    </WidgetFrame>
  )
}

/* -------------------------------- 16.6.E / 16.6.F  differences of very ample bundles */

export function AmplePowersWidget() {
  const [d, setD] = useState(-2)
  const [n, setN] = useState(3)
  const mDeg = n
  const nDeg = n - d
  const ok = mDeg >= 1 && nDeg >= 1

  return (
    <WidgetFrame
      title="L ≅ M ⊗ N∨ with M, N very ample"
      onReset={() => { setD(-2); setN(3) }}
      caption={
        <>
          Take <M>{String.raw`X = \P^1`}</M> and <M>{String.raw`\sL = \sO(d)`}</M> for any{' '}
          <M>{String.raw`d`}</M>, positive or not. Put{' '}
          <M>{String.raw`\sM = \sO(n)`}</M> and{' '}
          <M>{String.raw`\mathscr{N} = \sO(n - d)`}</M>; then{' '}
          <M>{String.raw`\sM \otimes \mathscr{N}^\vee = \sO(d) = \sL`}</M>, and both are very ample
          as soon as <M>{String.raw`n \geq \max(1, d+1)`}</M>. Exercise 16.6.F is this move in
          general, with &ldquo;<M>{String.raw`n`}</M> large&rdquo; supplied by Exercise 16.6.E.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={-5} max={5} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-2} max={8} />
      </Row>
      <Panel>
        <p>
          <M>{String.raw`\sM = \sO(${mDeg}) \, , \qquad \mathscr{N} = \sO(${nDeg}) \, , \qquad \sM \otimes \mathscr{N}^\vee = \sO(${mDeg - nDeg}) = \sL`}</M>
        </p>
      </Panel>
      <Row>
        <Readout label="M very ample?" value={mDeg >= 1 ? 'yes' : 'no'} />
        <Readout label="N very ample?" value={nDeg >= 1 ? 'yes' : 'no'} />
        <Readout label="works?" value={ok ? 'yes' : `take n ≥ ${Math.max(1, d + 1)}`} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------ 16.7.C  a chart of G(2, 4) */

const PAIRS: [number, number][] = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

function minors(a13: number, a14: number, a23: number, a24: number) {
  // M = [[1, 0, a13, a14], [0, 1, a23, a24]]; columns 1..4
  const col = [
    [1, 0],
    [0, 1],
    [a13, a23],
    [a14, a24],
  ]
  const det2 = (i: number, j: number) => col[i][0] * col[j][1] - col[j][0] * col[i][1]
  return PAIRS.map(([i, j]) => ({ i, j, v: det2(i - 1, j - 1) }))
}

export function GrassmannianChartWidget() {
  const [a13, setA13] = useState(1)
  const [a14, setA14] = useState(0)
  const [a23, setA23] = useState(0)
  const [a24, setA24] = useState(1)

  const ms = minors(a13, a14, a23, a24)
  const charts = ms.filter((m) => Math.abs(m.v) > 1e-9)

  return (
    <WidgetFrame
      title="G(2,4){1,2} ≅ A⁴, and the six charts"
      onReset={() => { setA13(1); setA14(0); setA23(0); setA24(1) }}
      caption={
        <>
          Exercise 16.7.C says that on the open subfunctor where columns{' '}
          <M>{String.raw`I = \{1,2\}`}</M> are independent, every quotient{' '}
          <M>{String.raw`\sO^{\oplus 4} \onto \mathscr{Q}`}</M> has a unique matrix representative
          with the identity in those columns. The remaining{' '}
          <M>{String.raw`k(n-k) = 4`}</M> entries are the coordinates on{' '}
          <M>{String.raw`\A^4`}</M>. The <M>{String.raw`\binom{4}{2} = 6`}</M> minors tell you which
          of the six charts your point also lies in; every point of{' '}
          <M>{String.raw`G(2,4)`}</M> lies in at least one, which is Exercise 16.7.B(b).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a_{13}`}</M>} value={a13} onChange={setA13} min={-3} max={3} step={0.5} format={(v) => v.toFixed(1)} />
        <Slider label={<M>{String.raw`a_{14}`}</M>} value={a14} onChange={setA14} min={-3} max={3} step={0.5} format={(v) => v.toFixed(1)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`a_{23}`}</M>} value={a23} onChange={setA23} min={-3} max={3} step={0.5} format={(v) => v.toFixed(1)} />
        <Slider label={<M>{String.raw`a_{24}`}</M>} value={a24} onChange={setA24} min={-3} max={3} step={0.5} format={(v) => v.toFixed(1)} />
      </Row>
      <Panel>
        <M>{String.raw`M = \begin{pmatrix} 1 & 0 & ${a13} & ${a14} \\ 0 & 1 & ${a23} & ${a24} \end{pmatrix}`}</M>
      </Panel>
      <div className="flex flex-wrap gap-1.5">
        {ms.map((mm) => (
          <span
            key={`${mm.i}${mm.j}`}
            className={`rounded px-1.5 py-0.5 text-[12px] ring-1 ${
              Math.abs(mm.v) > 1e-9
                ? 'bg-teal-50 text-teal-900 ring-teal-300'
                : 'bg-stone-100 text-stone-500 ring-stone-300'
            }`}
          >
            x<sub>{mm.i}{mm.j}</sub> = {mm.v.toFixed(2)}
          </span>
        ))}
      </div>
      <Row>
        <Readout label="charts containing this point" value={String(charts.length)} />
        <Readout label="total charts" value={String(binom(4, 2))} />
        <Readout label="dim G(2,4)" value={String(2 * (4 - 2))} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------- 16.7.I / 16.7.J  the Plücker quadric */

export function PluckerWidget() {
  const [a13, setA13] = useState(1)
  const [a14, setA14] = useState(-1)
  const [a23, setA23] = useState(2)
  const [a24, setA24] = useState(0.5)

  const ms = minors(a13, a14, a23, a24)
  const get = (i: number, j: number) => ms.find((m) => m.i === i && m.j === j)!.v
  const q = get(1, 2) * get(3, 4) - get(1, 3) * get(2, 4) + get(1, 4) * get(2, 3)

  return (
    <WidgetFrame
      title="x₁₂x₃₄ − x₁₃x₂₄ + x₁₄x₂₃ on the chart"
      onReset={() => { setA13(1); setA14(-1); setA23(2); setA24(0.5) }}
      caption={
        <>
          The six <M>{String.raw`2 \times 2`}</M> minors of the matrix are the Pl&uuml;cker
          coordinates of the point of <M>{String.raw`G(2,4) \subset \P^5`}</M>. Exercise 16.7.I is
          the algebraic identity behind the vanishing you see below, and Exercise 16.7.J(a) asks for
          the converse: that this single quadric <em>cuts out</em> the Grassmannian, which the
          numerical check here does not give you. Note that{' '}
          <M>{String.raw`x_{12} = 1`}</M> identically on this chart — that is Exercise 16.7.F,
          identifying <M>{String.raw`G(2,4)_{\{1,2\}}`}</M> with the standard open{' '}
          <M>{String.raw`U_{\{1,2\}}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a_{13}`}</M>} value={a13} onChange={setA13} min={-3} max={3} step={0.25} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`a_{14}`}</M>} value={a14} onChange={setA14} min={-3} max={3} step={0.25} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`a_{23}`}</M>} value={a23} onChange={setA23} min={-3} max={3} step={0.25} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`a_{24}`}</M>} value={a24} onChange={setA24} min={-3} max={3} step={0.25} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        {ms.map((mm) => (
          <Readout key={`${mm.i}${mm.j}`} label={<>x<sub>{mm.i}{mm.j}</sub></>} value={mm.v.toFixed(3)} />
        ))}
      </Row>
      <Row>
        <Readout label="x₁₂x₃₄ − x₁₃x₂₄ + x₁₄x₂₃" value={Math.abs(q) < 1e-9 ? '0' : q.toExponential(1)} />
        <Readout label="on the quadric?" value="always" />
      </Row>
    </WidgetFrame>
  )
}
