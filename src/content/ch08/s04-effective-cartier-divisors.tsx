import { useState } from 'react'
import {
  Section, Definition, Theorem, Exercise, Caution, M, MD, EqTag, C, Expand, Fig, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Stepper, Plot, Dot, Seg, Note, useFrame,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

function Poly({ pts, stroke = '#7c3aed', width = 1.6, fill = 'none', dash }: {
  pts: [number, number][]; stroke?: string; width?: number; fill?: string; dash?: string
}) {
  const f = useFrame()
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${f.sx(p[0]).toFixed(2)},${f.sy(p[1]).toFixed(2)}`).join(' ')
  return <path d={d + (fill === 'none' ? '' : ' Z')} fill={fill} stroke={stroke} strokeWidth={width} strokeDasharray={dash} />
}

/* ------------------------------------------------------------------ widgets */

type TKey = 'x' | 'y' | 'xy' | 'xm1'

const CANDIDATES: Record<TKey, { label: string; zerodiv: boolean; why: string; cartier: boolean }> = {
  x: {
    label: 't = x',
    zerodiv: true,
    why: 'x · y = 0 in k[x,y]/(xy), and y ≠ 0 — so x kills something',
    cartier: false,
  },
  y: {
    label: 't = y',
    zerodiv: true,
    why: 'y · x = 0 in k[x,y]/(xy), and x ≠ 0',
    cartier: false,
  },
  xy: {
    label: 't = x + y',
    zerodiv: false,
    why: 'x + y vanishes only at the origin, which is not an associated point of either axis',
    cartier: true,
  },
  xm1: {
    label: 't = x − 1',
    zerodiv: false,
    why: 'x − 1 vanishes only on part of one axis, missing both associated points',
    cartier: true,
  },
}

function EffectiveCartierWidget() {
  const [k, setK] = useState<TKey>('x')
  const c = CANDIDATES[k]
  return (
    <WidgetFrame
      title="Locally principal, but is it effective Cartier?"
      onReset={() => setK('x')}
      caption={
        <>
          On <M>{String.raw`\Spec k[x,y]/(xy)`}</M> — the union of the two axes — every{' '}
          <M>{String.raw`V(t)`}</M> is locally principal by construction. It is an effective Cartier
          divisor exactly when <M>{String.raw`t`}</M> is a non-zerodivisor, which by Exercise 8.4.B
          means exactly that <M>{String.raw`t`}</M> misses every associated point.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={(Object.keys(CANDIDATES) as TKey[]).map((v) => ({ value: v, label: CANDIDATES[v].label }))}
        />
        <Readout label="zerodivisor?" value={c.zerodiv ? 'yes' : 'no'} />
        <Readout label="effective Cartier?" value={c.cartier ? 'yes' : 'no'} />
      </Row>
      <p className="text-[12.5px] text-stone-600">{c.why}</p>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.6, 2.6]} height={220}>
        <Seg from={[-2.6, 0]} to={[2.6, 0]} stroke="#a8a29e" width={3} />
        <Seg from={[0, -2.6]} to={[0, 2.6]} stroke="#a8a29e" width={3} />
        {k === 'x' && <Seg from={[0, -2.6]} to={[0, 2.6]} stroke="#dc2626" width={3.4} />}
        {k === 'y' && <Seg from={[-2.6, 0]} to={[2.6, 0]} stroke="#dc2626" width={3.4} />}
        {k === 'xy' && <Dot x={0} y={0} r={5} fill="#7c3aed" />}
        {k === 'xm1' && <Dot x={1} y={0} r={5} fill="#7c3aed" />}
        <Note x={-2.5} y={2.2}>{c.cartier ? 'V(t) is a divisor: codimension 1, no component swallowed' : 'V(t) swallows a whole component'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

function OrderMattersWidget() {
  const [order, setOrder] = useState<'good' | 'bad'>('good')
  const [step, setStep] = useState(0)
  const good = order === 'good'
  const first = good ? 'x' : '(x − 1)y'
  const second = good ? '(x − 1)y' : 'x'
  const verdict = good
    ? ['start: X = V((x−1)z), two planes', 'x is a non-zerodivisor: X′ = V(x) ⊂ X is integral', '(x−1)y is a non-zerodivisor on X′ — regular sequence']
    : ['start: X = V((x−1)z), two planes', '(x−1)y vanishes on the whole plane x = 1 — a zerodivisor!', 'not a regular sequence']
  // oblique projection of (x, y, z)
  const P = (x: number, y: number, z: number): [number, number] => [x - 0.42 * y, z - 0.34 * y]
  const planeZ0: [number, number][] = [P(-2, -2, 0), P(2.4, -2, 0), P(2.4, 2, 0), P(-2, 2, 0)]
  const planeX1: [number, number][] = [P(1, -2, -2), P(1, 2, -2), P(1, 2, 2.2), P(1, -2, 2.2)]
  return (
    <WidgetFrame
      title="Order matters — but only because of nonlocality"
      onReset={() => { setOrder('good'); setStep(0) }}
      caption={
        <>
          Imposing <M>{String.raw`x = 0`}</M> first deletes the plane{' '}
          <M>{String.raw`x = 1`}</M> on which <M>{String.raw`(x-1)y`}</M> vanishes identically, so
          the trouble disappears. Near <M>{String.raw`x = y = z = 0`}</M> there was never any
          trouble — which is Theorem 8.4.6 in embryo.
        </>
      }
    >
      <Row>
        <Choice
          value={order}
          onChange={(v) => { setOrder(v); setStep(0) }}
          options={[{ value: 'good', label: 'x, (x−1)y' }, { value: 'bad', label: '(x−1)y, x' }]}
        />
        <Stepper label="step" value={step} onChange={(v) => setStep(Math.min(2, v))} min={0} max={2} />
        <Readout label="first" value={first} />
        <Readout label="second" value={second} />
        <Readout label="regular?" value={good ? 'yes' : 'no'} />
      </Row>
      <p className="text-[12.5px] text-stone-600">{verdict[step]}</p>
      <Plot xDomain={[-2.8, 3]} yDomain={[-2.6, 2.8]} height={230}>
        <Poly pts={planeZ0} fill="rgba(168,162,158,0.20)" stroke="#a8a29e" />
        <Poly pts={planeX1} fill="rgba(168,162,158,0.20)" stroke="#a8a29e" />
        {(good ? step >= 1 : step >= 2) && (
          <Poly pts={[P(0, -2, 0), P(0, 2, 0)]} stroke="#7c3aed" width={3} />
        )}
        {good && step >= 2 && <Dot x={P(0, 0, 0)[0]} y={P(0, 0, 0)[1]} r={5} fill="#7c3aed" />}
        {!good && step >= 1 && (
          <Poly pts={planeX1} fill="rgba(220,38,38,0.25)" stroke="#dc2626" width={2} />
        )}
        <Note x={-2.7} y={2.4}>x = 1 plane and z = 0 plane</Note>
      </Plot>
    </WidgetFrame>
  )
}

function KoszulPagesWidget() {
  const [dir, setDir] = useState<'right' | 'up'>('right')
  const [page, setPage] = useState(1)
  const grids: Record<string, string[][]> = {
    'right-1': [['(0 : (x))', 'M/xM'], ['(0 : (x))', 'M/xM']],
    'right-2': [['0', 'M/(x, y)M'], ['0', '0']],
    'up-1': [['M/yM', 'M/yM'], ['(0 : (y))', '(0 : (y))']],
    'up-2': [['0', 'M/(x, y)M'], ['0', '0']],
  }
  const g = grids[`${dir}-${page}`]
  return (
    <WidgetFrame
      title="Two orientations, one answer"
      onReset={() => { setDir('right'); setPage(1) }}
      caption={
        <>
          Both spectral sequences converge to the cohomology of the same double complex. Running it
          rightward uses that <M>{String.raw`x`}</M> is a non-zerodivisor on{' '}
          <M>{String.raw`M`}</M>; running it upward then <em>forces</em>{' '}
          <M>{String.raw`(0 : (y)) = 0`}</M> by Nakayama, i.e. forces{' '}
          <M>{String.raw`y`}</M> to be a non-zerodivisor on <M>{String.raw`M`}</M>. That is the
          whole <M>{String.raw`r = 2`}</M> proof.
        </>
      }
    >
      <Row>
        <Choice
          value={dir}
          onChange={setDir}
          options={[{ value: 'right', label: 'rightward' }, { value: 'up', label: 'upward' }]}
        />
        <Slider label="page" value={page} onChange={setPage} min={1} max={2} />
        <Readout label="converges to" value="M/(x, y)M in degree 2" />
      </Row>
      <div className="mx-auto w-fit rounded border border-stone-200 bg-white p-3 text-[13px]">
        <table>
          <tbody>
            {g.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className="px-5 py-2 text-center font-mono text-stone-800">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[12.5px] text-stone-600">
        {dir === 'right'
          ? page === 1
            ? 'first page: horizontal homology; the (0 : (x)) column is 0 because x is a non-zerodivisor on M'
            : 'second page: vertical homology; only M/(x, y)M survives, in degree 2'
          : page === 1
            ? 'first page: vertical homology; the rows are ×(−x) on M/yM and ×x on (0 : (y))'
            : 'to match, ×x must be injective on M/yM and an isomorphism on (0 : (y)); Nakayama then gives (0 : (y)) = 0'}
      </p>
    </WidgetFrame>
  )
}

function RegularEmbeddingWidget() {
  const [r, setR] = useState(1)
  const [local, setLocal] = useState(true)
  const eqns = ['f_1', 'f_2', 'f_3'].slice(0, r).join(', ')
  return (
    <WidgetFrame
      title="Cutting down by a regular sequence"
      onReset={() => { setR(1); setLocal(true) }}
      caption={
        <>
          A regular embedding of codimension <M>{String.raw`r`}</M> is one that, in the local ring
          at each point, is cut out by <M>{String.raw`r`}</M> equations forming a regular sequence.
          Each new equation is an effective Cartier divisor on what is left — one honest dimension
          at a time. At <M>{String.raw`r = 1`}</M> this is exactly “effective Cartier divisor”
          (Exercise 8.4.H).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={1} max={3} />
        <Toggle label="work in the local ring O_{Y,p}" value={local} onChange={setLocal} />
        <Readout label="ideal" value={`(${eqns})`} />
        <Readout label="codimension" value={r} />
        <Readout label="r = 1 means" value="effective Cartier divisor" />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-2.4, 2.4]} height={200}>
        <Seg from={[-3.2, 1.6]} to={[3.2, 1.6]} stroke="#d6d3d1" width={16} />
        {r >= 1 && <Seg from={[-3.2, 0.5]} to={[3.2, 0.5]} stroke="#a78bfa" width={11} />}
        {r >= 2 && <Seg from={[-3.2, -0.6]} to={[3.2, -0.6]} stroke="#8b5cf6" width={7} />}
        {r >= 3 && <Seg from={[-3.2, -1.7]} to={[3.2, -1.7]} stroke="#6d28d9" width={4} />}
        <Note x={-3.1} y={2.1}>Y</Note>
        <Note x={3.1} y={1.9} anchor="end">{local ? 'localised at p' : 'globally'}</Note>
        {r >= 1 && <Note x={-3.1} y={0.95}>V(f₁)</Note>}
        {r >= 2 && <Note x={-3.1} y={-0.15}>V(f₁, f₂)</Note>}
        {r >= 3 && <Note x={-3.1} y={-1.25}>V(f₁, f₂, f₃)</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S84() {
  return (
    <Section num="8.4" title="Effective Cartier divisors, regular sequences and regular embeddings">
      <p>
        We now introduce <C id="regular-embedding">regular embeddings</C>, an important class of
        locally closed embeddings. Locally closed embeddings of regular schemes in regular schemes
        are one important example of regular embeddings (
        <Ref to="/ch12#n12.2.L">Exercise 12.2.L(b)</Ref>). Effective Cartier divisors, basically the
        codimension 1 case, will turn out to be repeatedly useful as well — to see <em>how</em>{' '}
        useful, notice how often it appears in the index. We begin with this case.
      </p>

      <p>
        <RunIn>8.4.1. Locally principal closed subschemes, and effective Cartier divisors.</RunIn>
        (The motivating example to keep in mind of a locally principal closed subscheme is the
        closed subscheme cut out by <M>{String.raw`x^2 = 0`}</M> in <M>{String.raw`\P^2`}</M>,
        defined in Example 8.2.1.) A closed subscheme is{' '}
        <strong><C id="locally-principal-closed-subscheme">locally principal</C></strong> if on each
        open set in a small enough open cover it is cut out by a single equation (i.e., by a{' '}
        <C id="principal-ideal">principal ideal</C>, hence the terminology). More specifically, a
        locally principal closed subscheme is a closed embedding{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> for which there is an open cover{' '}
        <M>{String.raw`\{U_i : i \in I\}`}</M> of <M>{String.raw`Y`}</M> for which for each{' '}
        <M>{String.raw`i`}</M>, the restricted morphism{' '}
        <M>{String.raw`\pi^{-1}(U_i) \to U_i`}</M> is (isomorphic as a{' '}
        <M>{String.raw`U_i`}</M>-scheme to) the closed subscheme <M>{String.raw`V(s_i)`}</M> of{' '}
        <M>{String.raw`U_i`}</M> for some{' '}
        <M>{String.raw`s_i \in \Gamma(U_i, \sO_X)`}</M>. In particular, if{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> is a locally principal closed subscheme, then the
        open cover of <M>{String.raw`Y`}</M> can be chosen to be affine opens: Simply cover each
        open set <M>{String.raw`U_i`}</M> by open affines, and restrict each{' '}
        <M>{String.raw`s_i`}</M> to each affine open subset.
      </p>

      <p>
        For example, hypersurfaces in <M>{String.raw`\P^n_k`}</M> (Definition 8.2.2) are locally
        principal: each homogeneous polynomial in <M>{String.raw`n+1`}</M> variables defines a
        locally principal closed subscheme of <M>{String.raw`\P^n_A`}</M>. (Warning: unlike “local
        principality”, “principality” is not an affine-local condition, see{' '}
        <Ref to="/ch19#s19.11">§19.11.10</Ref>! Also, the example of a projective hypersurface,{' '}
        <Ref to="/ch08#s8.2">§8.2.1</Ref>, shows that a locally principal closed subscheme need not
        be cut out by a globally-defined function.)
      </p>

      <p>
        If the ideal sheaf is locally generated near every point by a function that is not a{' '}
        <C id="zerodivisor">zerodivisor</C>, we call the closed subscheme an{' '}
        <em><C id="effective-cartier-divisor">effective Cartier divisor</C></em>. More precisely: if{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> is a closed embedding, and there is a cover{' '}
        <M>{String.raw`Y`}</M> by <em>affine</em> open subsets{' '}
        <M>{String.raw`\Spec A_i \subset Y`}</M>, and there exist non-zerodivisors{' '}
        <M>{String.raw`t_i \in A_i`}</M> with{' '}
        <M>{String.raw`V(t_i) = X|_{\Spec A_i}`}</M> (scheme-theoretically — i.e., the ideal sheaf
        of <M>{String.raw`X`}</M> over <M>{String.raw`\Spec A_i`}</M> is generated by{' '}
        <M>{String.raw`t_i`}</M>), then we say that <M>{String.raw`X`}</M> is an{' '}
        <strong>effective Cartier divisor</strong> on <M>{String.raw`Y`}</M>. (We will not explain
        the origin of the phrase, as it is not relevant for this point of view.)
      </p>

      <Expand kind="widget" title="Which principal subschemes are divisors?">
        <p>
          On a reducible scheme, cutting by one equation can swallow a whole component instead of
          cutting down by one dimension. That is exactly the failure of the generator to be a
          non-zerodivisor.
        </p>
        <EffectiveCartierWidget />
      </Expand>

      <Exercise num="8.4.A">
        <p>
          Suppose <M>{String.raw`t \in A`}</M> is a non-zerodivisor. Show that{' '}
          <M>{String.raw`t`}</M> is a non-zerodivisor in <M>{String.raw`A_{\fp}`}</M> for each{' '}
          <C id="prime-ideal">prime</C> <M>{String.raw`\fp`}</M>.
        </p>
      </Exercise>

      <Caution num="8.4.2">
        <p>
          If <M>{String.raw`D`}</M> is an effective Cartier divisor on an affine scheme{' '}
          <M>{String.raw`\Spec A`}</M>, it is not necessarily true that{' '}
          <M>{String.raw`D = V(t)`}</M> for some <M>{String.raw`t \in A`}</M> (see{' '}
          <Ref to="/ch14#n14.2.M">Exercise 14.2.M</Ref> — <Ref to="/ch19#s19.11">§19.11.10</Ref>{' '}
          gives a different flavor of example). In other words, the condition of a closed subscheme
          being an effective Cartier divisor can be verified on <em>an</em> affine cover, but cannot
          be checked on an <em>arbitrary</em> affine cover — it is not an affine-local condition in
          this obvious a way.
        </p>
      </Caution>

      <Exercise num="8.4.B">
        <p>
          Suppose <M>{String.raw`X`}</M> is a locally Noetherian scheme, and{' '}
          <M>{String.raw`t \in \Gamma(X, \sO_X)`}</M> is a function on it. Show that{' '}
          <M>{String.raw`t`}</M> (or more precisely the closed subscheme{' '}
          <M>{String.raw`V(t)`}</M>) is an effective Cartier divisor if and only if it doesn’t
          vanish on any associated point of <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <Exercise num="8.4.C" title="Unimportant">
        <p>
          Suppose <M>{String.raw`V(t) = V(t') \into \Spec A`}</M> is an effective Cartier divisor,
          with <M>{String.raw`t`}</M> and <M>{String.raw`t'`}</M> non-zerodivisors in{' '}
          <M>{String.raw`A`}</M>. Show that <M>{String.raw`t`}</M> is an invertible function times{' '}
          <M>{String.raw`t'`}</M>.
        </p>
      </Exercise>

      <p>
        The idea of an effective Cartier divisor leads us to the notion of regular sequences. (We
        will close the loop in Exercise 8.4.H, where we will interpret effective Cartier divisors on
        any reasonable scheme as regular embeddings of codimension 1.)
      </p>

      <p>
        <RunIn>8.4.3. Regular sequences.</RunIn>
      </p>
      <p>
        The notion of “regular sequence”, like so much else, is due to Serre,{' '}
        <Cite k="Se2" />. The definition of regular sequence is the algebraic version of the
        following geometric idea: locally, we take an effective Cartier divisor (a non-zerodivisor);
        then an effective Cartier divisor on that; then an effective Cartier divisor on that; and so
        on, a finite number of times. A little care is necessary; for example, we might want this to
        be independent of the order of the equations imposed, and this is true only when we say this
        in the right way.
      </p>
      <p>
        We make the definition of regular sequence for a ring <M>{String.raw`A`}</M>, and more
        generally for an <C id="module">A-module</C> <M>{String.raw`M`}</M>.
      </p>

      <Definition num="8.4.4">
        <p>
          If <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module, a sequence{' '}
          <M>{String.raw`x_1, \dots, x_r \in A`}</M> is called an{' '}
          <strong><M>{String.raw`M`}</M>-<C id="regular-sequence">regular sequence</C></strong> (or
          a <strong>regular sequence for <M>{String.raw`M`}</M></strong>) if the following two
          conditions are satisfied.
        </p>
        <p style={{ paddingLeft: '1.5rem' }}>
          (i) For each <M>{String.raw`i`}</M>, <M>{String.raw`x_i`}</M> is not a zerodivisor for{' '}
          <M>{String.raw`M/(x_1, \dots, x_{i-1})M`}</M>. (The case <M>{String.raw`i = 1`}</M> should
          be interpreted as: “<M>{String.raw`x_1`}</M> is not a zerodivisor of{' '}
          <M>{String.raw`M`}</M>.” Recall that zerodivisors were defined in{' '}
          <Ref to="/ch01#n1.3.C">Exercise 1.3.C</Ref>.)
        </p>
        <p style={{ paddingLeft: '1.5rem' }}>
          (ii) We have a proper inclusion{' '}
          <M>{String.raw`(x_1, \dots, x_r)M \subsetneq M`}</M>.
        </p>
      </Definition>

      <p>
        In the case most relevant to us, when <M>{String.raw`M = A`}</M>, this should be seen as a
        reasonable approximation of a “complete intersection”, and indeed we will use this as the
        definition (<Ref to="/ch08#s8.4">§8.4.7</Ref>). An <M>{String.raw`A`}</M>-regular sequence
        is just called a <strong>regular sequence</strong>.
      </p>

      <Exercise num="8.4.D">
        <p>
          If <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module, show that an{' '}
          <M>{String.raw`M`}</M>-regular sequence continues to satisfy condition (i) of the
          Definition 8.4.4 of regular sequence upon any{' '}
          <C id="localization">localization</C>.
        </p>
      </Exercise>

      <Exercise num="8.4.E">
        <p>
          If <M>{String.raw`x, y`}</M> is an <M>{String.raw`M`}</M>-regular sequence, show that{' '}
          <M>{String.raw`x^N, y`}</M> is an <M>{String.raw`M`}</M>-regular sequence. Hint: the
          difficult part is showing that <M>{String.raw`y`}</M> <em>is</em> not a zerodivisor of{' '}
          <M>{String.raw`M/(x^N M)`}</M>. Show this by induction on <M>{String.raw`N`}</M>. If{' '}
          <M>{String.raw`y`}</M> <em>is</em> a zerodivisor of <M>{String.raw`M/(x^N M)`}</M>, then{' '}
          <M>{String.raw`ym \equiv 0 \pmod{x^N}`}</M> for some{' '}
          <M>{String.raw`m \in M \setminus x^N M`}</M>. Hence{' '}
          <M>{String.raw`ym = x^N k`}</M> for some <M>{String.raw`k \in M`}</M>. Use the fact that{' '}
          <M>{String.raw`x, y`}</M> is a regular sequence to show that <M>{String.raw`m`}</M> is a
          multiple of <M>{String.raw`x`}</M>. (Your argument will easily extend to show more
          generally that if <M>{String.raw`x_1, \dots, x_n`}</M> is a regular sequence, and{' '}
          <M>{String.raw`a_1, \dots, a_n \in \Z^+`}</M>, then{' '}
          <M>{String.raw`x_1^{a_1}, \dots, x_n^{a_n}`}</M> is a regular sequence.)
        </p>
      </Exercise>

      <p>
        <RunIn>8.4.5.</RunIn>
        <em>Interesting example.</em> We now give an example (
        <Cite k="E" at="Example 17.3" />) showing that the order of a regular sequence matters.
        Suppose <M>{String.raw`A = k[x,y,z]/(x-1)z`}</M>, so <M>{String.raw`X = \Spec A`}</M> is the
        union of the <M>{String.raw`z = 0`}</M> plane and the <M>{String.raw`x = 1`}</M> plane —{' '}
        <M>{String.raw`X`}</M> is reduced and has two components (see Figure 8.5). You can readily
        verify that <M>{String.raw`x`}</M> is a non-zerodivisor of <M>{String.raw`A`}</M> (
        <M>{String.raw`x = 0`}</M> misses one component of <M>{String.raw`X`}</M>, and doesn’t
        vanish entirely on the other), and that the corresponding effective Cartier divisor{' '}
        <M>{String.raw`X' = \Spec k[x,y,z]/(x,z)`}</M> (on <M>{String.raw`X`}</M>) is{' '}
        <C id="integral-scheme">integral</C>. Then <M>{String.raw`(x-1)y`}</M> gives an effective
        Cartier divisor on <M>{String.raw`X'`}</M> (it doesn’t vanish entirely on{' '}
        <M>{String.raw`X'`}</M>), so <M>{String.raw`x, (x-1)y`}</M> is a regular sequence for{' '}
        <M>{String.raw`A`}</M>. However, <M>{String.raw`(x-1)y`}</M> is <em>not</em> a
        non-zerodivisor of <M>{String.raw`A`}</M>, as it <em>does</em> vanish entirely on one of the
        two components. Thus <M>{String.raw`(x-1)y, x`}</M> is <em>not</em> a regular sequence. The
        reason that reordering the
        regular sequence <M>{String.raw`x, (x-1)y`}</M> ruins regularity is clear: there is a locus
        on which <M>{String.raw`(x-1)y`}</M> isn’t effective Cartier, but it disappears if we
        enforce <M>{String.raw`x = 0`}</M> first. The problem is one of “nonlocality” — “near”{' '}
        <M>{String.raw`x = y = z = 0`}</M> there is no problem. This may motivate the fact that in
        the (Noetherian) local situation, this problem disappears. We now make this precise.
      </p>

      <Fig id="8.5" />

      <Expand kind="widget" title="Impose the equations in either order">
        <p>
          Step through the two orders. In one, the first cut removes the offending component before
          it can cause trouble; in the other, the trouble is there from the start.
        </p>
        <OrderMattersWidget />
      </Expand>

      <Theorem num="8.4.6">
        <p>
          Suppose <M>{String.raw`(A, \fm)`}</M> is a{' '}
          <C id="noetherian-local-ring">Noetherian local ring</C>, and <M>{String.raw`M`}</M> is a
          finitely generated <M>{String.raw`A`}</M>-module. Then any{' '}
          <M>{String.raw`M`}</M>-regular sequence <M>{String.raw`(x_1, \dots, x_r)`}</M> in{' '}
          <M>{String.raw`\fm`}</M> remains a regular sequence upon any reordering.
        </p>
      </Theorem>

      <p>
        (In <Cite k="Di" />, Dieudonné gives a half-page example showing that Noetherian hypotheses
        are necessary in Theorem 8.4.6.)
      </p>

      <p>
        Before proving Theorem 8.4.6 (in Exercise 8.4.F), we prove the first nontrivial case, when{' '}
        <M>{String.raw`r = 2`}</M>. This discussion is secretly a baby case of the{' '}
        <C id="koszul-complex">Koszul complex</C>.
      </p>

      <p>
        Suppose <M>{String.raw`x, y \in \fm`}</M>, and <M>{String.raw`x, y`}</M> is an{' '}
        <M>{String.raw`M`}</M>-regular sequence. Translation: <M>{String.raw`x \in \fm`}</M> is a
        non-zerodivisor on <M>{String.raw`M`}</M>, and <M>{String.raw`y \in \fm`}</M> is a
        non-zerodivisor on <M>{String.raw`M/xM`}</M>.
      </p>

      <p>Consider the double complex</p>

      <EqTag tag="8.4.6.1">{String.raw`\begin{array}{ccc}
M & \xrightarrow{\ \times(-x)\ } & M \\[2pt]
\Big\uparrow{\scriptstyle \times y} & & \Big\uparrow{\scriptstyle \times y} \\[2pt]
M & \xrightarrow{\ \times x\ } & M
\end{array}`}</EqTag>

      <p>
        where the bottom left is considered to be in position <M>{String.raw`(0,0)`}</M>. (The only
        reason for the minus sign in the top row is solely our arbitrary preference for
        anti-commuting rather than commuting squares in <Ref to="/ch01#s1.7">§1.7.1</Ref>, but it
        really doesn’t matter.)
      </p>

      <p>
        We compute the cohomology of the total complex using a (simple){' '}
        <C id="spectral-sequence">spectral sequence</C>, beginning with the rightward orientation.
        (The gratuitous use of spectral sequences here, as in many of our other applications, is
        overkill; we do this partially in order to get practice with the machine.) On the first
        page, we have
      </p>

      <MD>{String.raw`\begin{array}{ccc}
(0 : (x)) & \qquad & M/xM \\[2pt]
\Big\uparrow{\scriptstyle \times y} & & \Big\uparrow{\scriptstyle \times y} \\[2pt]
(0 : (x)) & \qquad & M/xM
\end{array}`}</MD>

      <p>
        The entries <M>{String.raw`(0 : (x))`}</M> in the first column are 0, as{' '}
        <M>{String.raw`x`}</M> is a non-zerodivisor on <M>{String.raw`M`}</M>. Taking homology in
        the vertical direction to obtain the second page, we find
      </p>

      <EqTag tag="8.4.6.2">{String.raw`\begin{array}{ccc}
0 & \qquad & M/(x,y)M \\[6pt]
0 & \qquad & 0
\end{array}`}</EqTag>

      <p>
        using the fact that <M>{String.raw`y`}</M> is a non-zerodivisor on{' '}
        <M>{String.raw`M/xM`}</M>. The sequence clearly converges here. Thus the original double
        complex (8.4.6.1) only has nonzero cohomology in degree 2, where it is{' '}
        <M>{String.raw`M/(x,y)M`}</M>.
      </p>

      <p>
        Now we run the spectral sequence on (8.4.6.1) using the upward orientation. The first page
        of the sequence is:
      </p>

      <MD>{String.raw`\begin{array}{ccc}
M/yM & \xrightarrow{\ \times(-x)\ } & M/yM \\[16pt]
(0 : (y)) & \xrightarrow{\ \times x\ } & (0 : (y))
\end{array}`}</MD>

      <p>
        The sequence must converge to (8.4.6.2) after the next step. From the top row, we see that
        multiplication by <M>{String.raw`x`}</M> must be injective on <M>{String.raw`M/yM`}</M>, so{' '}
        <M>{String.raw`x`}</M> is a non-zerodivisor on <M>{String.raw`M/yM`}</M>. From the bottom
        row, multiplication by <M>{String.raw`x`}</M> gives an isomorphism of{' '}
        <M>{String.raw`(0 : (y))`}</M> with itself. As <M>{String.raw`x \in \fm`}</M>, by version 2
        of <C id="nakayama">Nakayama’s Lemma</C> (
        <Ref to="/ch07#n7.2.9">Lemma 7.2.9</Ref>), this implies that{' '}
        <M>{String.raw`(0 : (y)) = 0`}</M>, so <M>{String.raw`y`}</M> is a non-zerodivisor on{' '}
        <M>{String.raw`M`}</M>. Thus we have shown that <M>{String.raw`y, x`}</M> is a regular
        sequence on <M>{String.raw`M`}</M> — the <M>{String.raw`r = 2`}</M> case of Theorem 8.4.6.
      </p>

      <Expand kind="widget" title="Turn the two spectral sequences by hand">
        <p>
          The same double complex, read in two directions. One direction tells you the answer; the
          other, forced to agree, hands you the theorem.
        </p>
        <KoszulPagesWidget />
      </Expand>

      <Exercise num="8.4.F" title="Easy">
        <p>
          Prove Theorem 8.4.6. (Hint: show it first in the case of a reordering where only two
          adjacent <M>{String.raw`x_i`}</M> are swapped, using the <M>{String.raw`r = 2`}</M> case
          just discussed.) Where are the Noetherian hypotheses used?
        </p>
      </Exercise>

      <p>
        <RunIn>8.4.7. Regular embeddings.</RunIn>
      </p>
      <p>
        Suppose <M>{String.raw`\pi\colon X \into Y`}</M> is a locally closed embedding. We say that{' '}
        <M>{String.raw`\pi`}</M> is a{' '}
        <strong>regular embedding (of codimension <M>{String.raw`r`}</M>) at a point{' '}
        <M>{String.raw`p \in X`}</M></strong> if in the{' '}
        <C id="local-ring">local ring</C> <M>{String.raw`\sO_{Y,p}`}</M>, the ideal of{' '}
        <M>{String.raw`X`}</M> is generated by a regular sequence (of length{' '}
        <M>{String.raw`r`}</M>). We say that <M>{String.raw`\pi`}</M> is a{' '}
        <strong>regular embedding (of codimension <M>{String.raw`r`}</M>)</strong> if it is a
        regular embedding (of codimension <M>{String.raw`r`}</M>) at all{' '}
        <M>{String.raw`p \in X`}</M>. (Another reasonable name for a regular embedding might be
        “local complete intersection”. Unfortunately, “local complete intersection morphism”, or
        “lci morphism”, is already used for a related notion, see{' '}
        <Cite k="Stacks" at="tag 068E" />.)
      </p>

      <p>
        Our terminology uses the word “codimension”, which we have not defined as a word on its own.
        The reason for using this word will become clearer once you meet Krull’s Principal Ideal
        Theorem <Ref to="/ch11#n11.3.3">11.3.3</Ref> and Krull’s Height Theorem{' '}
        <Ref to="/ch11#n11.3.7">11.3.7</Ref>.
      </p>

      <Expand kind="widget" title="One equation at a time">
        <p>
          Increase <M>{String.raw`r`}</M> and watch the subscheme drop one dimension per equation.
          Regularity of the sequence is exactly the promise that no step ever swallows a component
          instead.
        </p>
        <RegularEmbeddingWidget />
      </Expand>

      <Exercise
        num="8.4.G"
        title="The condition of a locally closed embedding being a regular embedding is open"
      >
        <p>
          Show that if a locally closed embedding{' '}
          <M>{String.raw`\pi\colon X \into Y`}</M> of locally Noetherian schemes is a regular
          embedding at <M>{String.raw`p`}</M>, then it is a regular embedding in some open
          neighborhood of <M>{String.raw`p`}</M> in <M>{String.raw`X`}</M>. Hint: reduce to the case
          where <M>{String.raw`\pi`}</M> is a closed embedding, and then where{' '}
          <M>{String.raw`Y`}</M> (hence <M>{String.raw`X`}</M>) is affine — say{' '}
          <M>{String.raw`Y = \Spec B`}</M>, <M>{String.raw`X = \Spec B/I`}</M>, and{' '}
          <M>{String.raw`p = [\fp]`}</M> — and there are{' '}
          <M>{String.raw`f_1, \dots, f_r`}</M> such that in <M>{String.raw`\sO_{Y,p}`}</M>, the
          images of the <M>{String.raw`f_i`}</M> are a regular sequence generating{' '}
          <M>{String.raw`I_{\fp}`}</M>. We wish to show that{' '}
          <M>{String.raw`(f_1, \dots, f_r) = I`}</M> “in an open neighborhood of{' '}
          <M>{String.raw`p`}</M>”. Prove the following fact in algebra: if{' '}
          <M>{String.raw`I`}</M> and <M>{String.raw`J`}</M> are ideals of a{' '}
          <C id="noetherian-ring">Noetherian ring</C> <M>{String.raw`A`}</M>, and{' '}
          <M>{String.raw`\fp \subset A`}</M> is a prime ideal such that{' '}
          <M>{String.raw`I_{\fp} = J_{\fp}`}</M>, show that there exists{' '}
          <M>{String.raw`a \in A \setminus \fp`}</M> such that{' '}
          <M>{String.raw`I_a = J_a`}</M> in <M>{String.raw`A_a`}</M>. To do this, show that it
          suffices to consider the special case <M>{String.raw`I \subset J`}</M>, by considering{' '}
          <M>{String.raw`I \cap J`}</M> and <M>{String.raw`J`}</M> instead of{' '}
          <M>{String.raw`I`}</M> and <M>{String.raw`J`}</M>. To show this special case, let{' '}
          <M>{String.raw`K = J/I`}</M>, a finitely generated module, and show that if{' '}
          <M>{String.raw`K_{\fp} = 0`}</M> then <M>{String.raw`K_a = 0`}</M> for some{' '}
          <M>{String.raw`a \in A \setminus \fp`}</M>.
        </p>
      </Exercise>

      <p>
        Hence if <M>{String.raw`X`}</M> is quasicompact, then to check that a closed embedding{' '}
        <M>{String.raw`\pi`}</M> is a regular embedding it suffices to check at closed points of{' '}
        <M>{String.raw`X`}</M>.
      </p>

      <p>
        <Ref to="/ch12#n12.1.F">Exercise 12.1.F(b)</Ref> will show that not all closed embeddings
        are regular embeddings.
      </p>

      <Exercise num="8.4.H">
        <p>
          Show that a closed embedding <M>{String.raw`X \into Y`}</M> of locally Noetherian schemes
          is a regular embedding of codimension 1 if and only if <M>{String.raw`X`}</M> is an
          effective Cartier divisor on <M>{String.raw`Y`}</M>. Unimportant remark: the Noetherian
          hypotheses can be replaced by requiring <M>{String.raw`\sO_Y`}</M> to be{' '}
          <C id="coherent-sheaf">coherent</C>, and essentially the same argument applies. It is
          interesting to note that “effective Cartier divisor” implies “regular embedding of
          codimension 1” always, but that the converse argument requires Noetherian(-like)
          assumptions. (See <Cite k="MO129242" /> for a counterexample to the converse.)
        </p>
      </Exercise>

      <Definition num="8.4.8">
        <p>
          A <strong>codimension <M>{String.raw`r`}</M>{' '}
          <C id="complete-intersection">complete intersection</C></strong> in a scheme{' '}
          <M>{String.raw`Y`}</M> is a closed subscheme <M>{String.raw`X`}</M> that can be written as
          the scheme-theoretic intersection of <M>{String.raw`r`}</M> effective Cartier divisors{' '}
          <M>{String.raw`D_1, \dots, D_r`}</M>, such that at every point{' '}
          <M>{String.raw`p \in X`}</M>, the equations corresponding to{' '}
          <M>{String.raw`D_1, \dots, D_r`}</M> form a regular sequence. The phrase{' '}
          <strong>complete intersection</strong> means “codimension <M>{String.raw`r`}</M> complete
          intersection for some <M>{String.raw`r`}</M>”.
        </p>
      </Definition>
    </Section>
  )
}
