/**
 * Chapter 30 — widgets.
 *
 * Every one of these is a crank attached to a mechanism that the chapter
 * describes but never draws: a perfect pairing, the monomial bookkeeping behind
 * Serre duality on projective space, the residue puzzle, the way `Ext` is read
 * off a locally free resolution, the dual basis that makes `π^!_sh` tick, and
 * the slicing that turns the adjunction formula into a recipe.
 */
import { useState } from 'react'
import {
  M, WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------- helpers ---- */

function binom(a: number, b: number): number {
  if (b < 0 || a < 0 || b > a) return 0
  let r = 1
  for (let i = 0; i < b; i++) r = (r * (a - i)) / (i + 1)
  return Math.round(r)
}

/** h^i(P^n, O(m)), for n >= 1. */
function hLine(n: number, m: number, i: number): number {
  if (i === 0) return m >= 0 ? binom(m + n, n) : 0
  if (i === n) return m <= -n - 1 ? binom(-m - 1, n) : 0
  return 0
}

const cellBtn =
  'h-7 w-9 rounded border border-stone-300 bg-white text-center font-mono text-[12px] text-stone-800 hover:bg-violet-100'

/* ============================================================ 1. pairing == */

/**
 * What a *perfect* pairing is, as a machine: a bilinear map V × W → k is
 * perfect exactly when the induced V → W^∨ is an isomorphism.  Click the matrix
 * entries and watch the induced map degenerate.
 */
export function PerfectPairingWidget() {
  const [mtx, setMtx] = useState<number[][]>([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ])
  const cycle = (r: number, c: number) =>
    setMtx((m) => m.map((row, i) => row.map((v, j) => (i === r && j === c ? ((v + 2) % 4) - 1 : v))))

  // rank over Q by Gaussian elimination
  const rank = (() => {
    const a = mtx.map((r) => r.slice())
    let rk = 0
    for (let c = 0; c < 3 && rk < 3; c++) {
      let piv = -1
      for (let r = rk; r < 3; r++) if (Math.abs(a[r][c]) > 1e-9) { piv = r; break }
      if (piv < 0) continue
      const t = a[rk]; a[rk] = a[piv]; a[piv] = t
      for (let r = 0; r < 3; r++) {
        if (r === rk) continue
        const f = a[r][c] / a[rk][c]
        for (let j = 0; j < 3; j++) a[r][j] -= f * a[rk][j]
      }
      rk++
    }
    return rk
  })()

  const det =
    mtx[0][0] * (mtx[1][1] * mtx[2][2] - mtx[1][2] * mtx[2][1]) -
    mtx[0][1] * (mtx[1][0] * mtx[2][2] - mtx[1][2] * mtx[2][0]) +
    mtx[0][2] * (mtx[1][0] * mtx[2][1] - mtx[1][1] * mtx[2][0])

  return (
    <WidgetFrame
      title="When is a pairing perfect?"
      onReset={() => setMtx([[1, 0, 0], [0, 1, 0], [0, 0, 1]])}
      caption={
        <>
          Click an entry to cycle it through <M>{String.raw`-1, 0, 1, 2`}</M>. The matrix is the
          pairing <M>{String.raw`\langle v_i, w_j \rangle`}</M>; the pairing is <em>perfect</em> exactly
          when the induced map <M>{String.raw`V \to W^\vee`}</M> is an isomorphism, i.e. when the
          matrix is invertible. Definition 30.1.4 asks for exactly this, simultaneously for every
          coherent <M>{String.raw`\sF`}</M>, with <M>{String.raw`V = \Hom(\sF, \omega_X)`}</M> and{' '}
          <M>{String.raw`W = H^n(X, \sF)`}</M>. Knock the matrix down to rank 2 and the map{' '}
          <M>{String.raw`\Hom(\sF, \omega_X) \to H^n(X,\sF)^\vee`}</M> acquires a kernel — some
          nonzero morphism to <M>{String.raw`\omega_X`}</M> would pair to zero against all of{' '}
          <M>{String.raw`H^n`}</M>.
        </>
      }
    >
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div>
          <div className="mb-1 text-center text-[11.5px] text-stone-600">
            ⟨v<sub>i</sub>, w<sub>j</sub>⟩
          </div>
          <div className="inline-grid grid-cols-3 gap-1">
            {mtx.map((row, i) =>
              row.map((v, j) => (
                <button key={`${i}-${j}`} type="button" className={cellBtn} onClick={() => cycle(i, j)}>
                  {v}
                </button>
              )),
            )}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Readout label="rank" value={rank} />
          <Readout label="det" value={det} />
          <Readout label={<M>{String.raw`\dim \ker (V \to W^\vee)`}</M>} value={3 - rank} />
          <Readout label="perfect?" value={rank === 3 ? 'yes' : 'no'} />
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ================================================ 2. duality on P^n ======= */

/**
 * The whole of Serre duality for `P^n` is the statement that two binomial
 * coefficients agree.  Turn `n` and `m` and watch the two columns line up.
 */
export function ProjectiveDualityWidget() {
  const [n, setN] = useState(2)
  const [m, setM] = useState(3)
  const [showEff, setShowEff] = useState(false)

  const rows = Array.from({ length: n + 1 }, (_, i) => {
    const lhs = hLine(n, m, i)
    const rhs = hLine(n, -m - n - 1, n - i)
    return { i, lhs, rhs }
  })

  return (
    <WidgetFrame
      title="Serre duality for O(m) on Pⁿ, by hand"
      onReset={() => { setN(2); setM(3); setShowEff(false) }}
      caption={
        <>
          Exercise 30.1.B in numbers. With <M>{String.raw`\omega_{\P^n_k} = \sO(-n-1)`}</M>, the
          dual partner of <M>{String.raw`\sO(m)`}</M> is{' '}
          <M>{String.raw`\sO(m)^\vee \otimes \omega = \sO(-m-n-1)`}</M>. The left column is{' '}
          <M>{String.raw`h^i(\P^n, \sO(m))`}</M>, the right column is{' '}
          <M>{String.raw`h^{n-i}(\P^n, \sO(-m-n-1))`}</M>; they agree for every{' '}
          <M>{String.raw`i`}</M>, every <M>{String.raw`m`}</M>, every <M>{String.raw`n`}</M>. The
          pairing itself is monomial: <M>{String.raw`x_0^{a_0}\cdots x_n^{a_n}`}</M> in{' '}
          <M>{String.raw`H^0`}</M> pairs with the Čech monomial{' '}
          <M>{String.raw`x_0^{-a_0-1}\cdots x_n^{-a_n-1}`}</M> in <M>{String.raw`H^n`}</M>, and with
          nothing else — which is why the matrix of the pairing is a permutation matrix, hence
          invertible.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={-12} max={12} />
        <Toggle label="effaceability check (§30.1.10)" value={showEff} onChange={setShowEff} />
      </Row>
      <div className="mt-2 overflow-x-auto">
        <table className="mx-auto text-[12.5px]">
          <thead>
            <tr className="text-stone-600">
              <th className="px-3 py-1 font-normal">i</th>
              <th className="px-3 py-1 font-normal">hⁱ(Pⁿ, O(m))</th>
              <th className="px-3 py-1 font-normal">hⁿ⁻ⁱ(Pⁿ, O(−m−n−1))</th>
              <th className="px-3 py-1 font-normal"></th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {rows.map((r) => (
              <tr key={r.i} className={r.lhs || r.rhs ? 'bg-violet-100/60' : ''}>
                <td className="px-3 py-0.5 text-center">{r.i}</td>
                <td className="px-3 py-0.5 text-center">{r.lhs}</td>
                <td className="px-3 py-0.5 text-center">{r.rhs}</td>
                <td className="px-3 py-0.5 text-center text-emerald-700">{r.lhs === r.rhs ? '✓' : '✗'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showEff && (
        <div className="mt-3 border-t border-violet-200/70 pt-2">
          <p className="mb-1 text-[12.5px] text-stone-700">
            The universal <M>{String.raw`\delta`}</M>-functor argument needs{' '}
            <M>{String.raw`\Ext^i(\sO(-m), \omega_{\P^n}) = H^i(\P^n, \sO(m-n-1))`}</M> to vanish for{' '}
            <M>{String.raw`i > 0`}</M> once <M>{String.raw`m \gg 0`}</M>:
          </p>
          <Row>
            {Array.from({ length: n }, (_, k) => k + 1).map((i) => (
              <Readout
                key={i}
                label={<M>{String.raw`h^{${i}}(\sO(m-n-1))`}</M>}
                value={hLine(n, m - n - 1, i)}
              />
            ))}
          </Row>
        </div>
      )}
    </WidgetFrame>
  )
}

/* ================================================== 3. the residue puzzle = */

/**
 * §30.1.8.  Which Laurent terms `x^i dx` extend over `U_0`, which over `U_1`,
 * and what survives in `H^1`.  The point of the puzzle is that the two obvious
 * trace maps -- residue at 0 and residue at infinity -- differ by a sign.
 */
export function ResiduePuzzleWidget() {
  const exps = [-4, -3, -2, -1, 0, 1, 2]
  const [c, setC] = useState<Record<number, number>>({ '-4': 0, '-3': 1, '-2': 0, '-1': 2, '0': 0, '1': 0, '2': 3 })
  const set = (e: number, v: number) => setC((old) => ({ ...old, [e]: v }))

  const res0 = c[-1] ?? 0
  const resInf = -(c[-1] ?? 0)

  const label = (e: number) => (e === 0 ? 'dx' : `x^${e} dx`)
  const where = (e: number) =>
    e >= 0 ? 'extends over U₀' : e <= -2 ? 'extends over U₁' : 'survives in H¹'

  return (
    <WidgetFrame
      title="Which differentials survive in H¹(P¹, Ω)?"
      onReset={() => setC({ '-4': 0, '-3': 1, '-2': 0, '-1': 2, '0': 0, '1': 0, '2': 3 })}
      caption={
        <>
          Set the coefficients of a Laurent differential{' '}
          <M>{String.raw`f(x)\,dx`}</M> on <M>{String.raw`U_0 \cap U_1 = \Spec k[x,1/x]`}</M>. Terms
          with <M>{String.raw`i \ge 0`}</M> are already regular on{' '}
          <M>{String.raw`U_0 = \Spec k[x]`}</M>. Terms with <M>{String.raw`i \le -2`}</M> are regular
          on <M>{String.raw`U_1`}</M>: in the coordinate <M>{String.raw`y = 1/x`}</M> one has{' '}
          <M>{String.raw`x^i\,dx = -y^{-i-2}\,dy`}</M>. Only <M>{String.raw`x^{-1}dx`}</M> is left,
          so <M>{String.raw`H^1(\P^1,\Omega_{\P^1})`}</M> is one-dimensional. Now: the residue at{' '}
          <M>{String.raw`0`}</M> reads off <M>{String.raw`c_{-1}`}</M>, the residue at{' '}
          <M>{String.raw`\infty`}</M> reads off <M>{String.raw`-c_{-1}`}</M>, and there is no reason
          on earth to prefer one to the other. Which one is the trace?
        </>
      }
    >
      <Row>
        {exps.map((e) => (
          <Stepper
            key={e}
            label={<M>{String.raw`c_{${e}}`}</M>}
            value={c[e] ?? 0}
            onChange={(v) => set(e, v)}
            min={-4}
            max={4}
          />
        ))}
      </Row>
      <div className="mt-3 overflow-x-auto">
        <table className="mx-auto text-[12.5px]">
          <tbody>
            {exps.map((e) => {
              const v = c[e] ?? 0
              const live = e === -1 && v !== 0
              return (
                <tr key={e} className={v === 0 ? 'text-stone-400' : live ? 'bg-amber-100/70' : ''}>
                  <td className="px-3 py-0.5 text-right font-mono">{v === 0 ? '·' : v}</td>
                  <td className="px-2 py-0.5 font-mono">{label(e)}</td>
                  <td className="px-3 py-0.5">{where(e)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Row>
        <Readout label={<span>class in <M>{String.raw`H^1`}</M></span>} value={`${res0} · [x⁻¹dx]`} />
        <Readout label="residue at 0" value={res0} />
        <Readout label="residue at ∞" value={resInf} />
        <Readout label="sum" value={res0 + resInf} />
      </Row>
      <Plot xDomain={[-1.4, 1.4]} yDomain={[-0.75, 0.75]} width={430} height={130}>
        <Seg from={[-1.2, 0]} to={[1.2, 0]} stroke="#44403c" width={1.3} />
        <Seg from={[-1.2, 0.32]} to={[0.95, 0.32]} stroke="#7c3aed" width={3} />
        <Seg from={[-0.95, -0.32]} to={[1.2, -0.32]} stroke="#0d9488" width={3} />
        <Dot x={-1.2} y={0} r={4} fill="#1c1917" label="0" labelDy={16} />
        <Dot x={1.2} y={0} r={4} fill="#1c1917" label="∞" labelDy={16} />
        <Note x={-1.15} y={0.46} fill="#7c3aed">U₀ = Spec k[x]</Note>
        <Note x={0.05} y={-0.6} fill="#0d9488">U₁ = Spec k[1/x]</Note>
        <Note x={-0.55} y={0.05}>U₀ ∩ U₁</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ============================ 4. two planes meeting at a point (§30.1.12) = */

export function TwoPlanesWidget() {
  const [d, setD] = useState(2)
  const [slice, setSlice] = useState(true)

  const h0Z = slice ? 2 : 1 // Z is disconnected: one component in each plane

  return (
    <WidgetFrame
      title="Why Cohen-Macaulay is not decoration"
      onReset={() => { setD(2); setSlice(true) }}
      caption={
        <>
          <M>{String.raw`X`}</M> is two 2-planes in <M>{String.raw`\P^4_k`}</M> glued at the single
          point <M>{String.raw`p`}</M> — pure dimension 2, but not Cohen-Macaulay at{' '}
          <M>{String.raw`p`}</M>. Slice with a hyperplane <M>{String.raw`H`}</M> missing{' '}
          <M>{String.raw`p`}</M>: the slice <M>{String.raw`Z = dH \cap X`}</M> falls into two
          disjoint pieces, so <M>{String.raw`h^0(Z, \sO_Z) \ge 2`}</M>. Feed that into{' '}
          <M>{String.raw`0 \to \sO_X(-Z) \to \sO_X \to \sO_Z \to 0`}</M>: since{' '}
          <M>{String.raw`h^0(X,\sO_X) = 1`}</M> and <M>{String.raw`h^1(X,\sO_X)=0`}</M>, we get{' '}
          <M>{String.raw`h^1(X, \sO_X(-d)) = h^0(Z,\sO_Z) - 1 > 0`}</M> for every{' '}
          <M>{String.raw`d > 0`}</M>. A dualizing sheaf would force this to vanish for{' '}
          <M>{String.raw`d \gg 0`}</M>. So there isn't one.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={12} />
        <Toggle label="draw the slice Z = dH ∩ X" value={slice} onChange={setSlice} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`h^0(Z,\sO_Z)`}</M>} value={slice ? `≥ ${h0Z}` : '—'} />
        <Readout label={<M>{String.raw`h^0(X,\sO_X)`}</M>} value={1} />
        <Readout label={<M>{String.raw`h^1(X,\sO_X)`}</M>} value={0} />
        <Readout label={<M>{String.raw`h^1(X,\sO_X(-d))`}</M>} value={slice ? '≥ 1' : '≥ 1'} />
        <Readout label="Serre vanishing would give" value={0} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.8, 1.8]} width={440} height={250}>
        {/* plane 1 */}
        <ParamCurve
          x={(t) => [-2.2, 0, -0.4, -2.6, -2.2][Math.round(t)]}
          y={(t) => [1.4, 0, -1.5, -0.1, 1.4][Math.round(t)]}
          t0={0} t1={4} samples={4} stroke="#7c3aed" width={1.6}
        />
        {/* plane 2 */}
        <ParamCurve
          x={(t) => [2.2, 0, 0.4, 2.6, 2.2][Math.round(t)]}
          y={(t) => [1.4, 0, -1.5, -0.1, 1.4][Math.round(t)]}
          t0={0} t1={4} samples={4} stroke="#0d9488" width={1.6}
        />
        <Dot x={0} y={0} r={4.5} fill="#b45309" label="p" labelDx={-4} labelDy={-9} />
        {slice && (
          <>
            <Seg from={[-2.6, 0.85]} to={[2.6, 0.85]} stroke="#a8a29e" width={1.2} dash="5 4" />
            <Seg from={[-1.95, 0.85]} to={[-0.86, 0.85]} stroke="#b91c1c" width={4} />
            <Seg from={[0.86, 0.85]} to={[1.95, 0.85]} stroke="#b91c1c" width={4} />
            <Note x={2.05} y={1.0} anchor="end" fill="#78716c">H</Note>
            <Note x={-1.45} y={1.05} anchor="middle" fill="#b91c1c">Z₁</Note>
            <Note x={1.45} y={1.05} anchor="middle" fill="#b91c1c">Z₂</Note>
          </>
        )}
        <Note x={-2.5} y={-1.65} fill="#7c3aed">a 2-plane</Note>
        <Note x={2.5} y={-1.65} anchor="end" fill="#0d9488">another 2-plane</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ================================= 5. Ext from a locally free resolution == */

/**
 * The engine of Exercise 30.2.E, in the smallest possible case: `A = k[x]`,
 * `M = A/(x^a)`, resolved by `0 -> A --x^a--> A -> M -> 0`, and `Hom(-, N)`
 * applied.  Ext^0 is the kernel of multiplication by `x^a`, Ext^1 the cokernel.
 */
export function ExtByResolutionWidget() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(4)
  const [target, setTarget] = useState<'free' | 'torsion'>('torsion')

  const free = target === 'free'
  const len = free ? 9 : b // number of basis dots drawn for the target copy of G
  const srcLen = free ? Math.max(len - a, 0) : b
  const ext0 = free ? 0 : Math.min(a, b)
  const ext1 = free ? a : Math.min(a, b)

  // dot j of the source maps to dot j + a of the target
  const src = Array.from({ length: srcLen }, (_, j) => j)
  const tgt = Array.from({ length: len }, (_, j) => j)

  return (
    <WidgetFrame
      title="Ext, read off a free resolution"
      onReset={() => { setA(2); setB(4); setTarget('torsion') }}
      caption={
        <>
          Take <M>{String.raw`A = k[x]`}</M>, <M>{String.raw`\sF = \widetilde{A/(x^a)}`}</M>, and the
          length-one locally free resolution{' '}
          <M>{String.raw`0 \to \sO \xrightarrow{\ x^a\ } \sO \to \sF \to 0`}</M>. Truncate, apply{' '}
          <M>{String.raw`\mathscr{H}\!om(\cdot, \sG)`}</M>, and take cohomology: what is left is the
          kernel and the cokernel of multiplication by <M>{String.raw`x^a`}</M> on{' '}
          <M>{String.raw`\sG`}</M>. Each dot is a basis vector <M>{String.raw`x^j`}</M>; the arrows
          are multiplication by <M>{String.raw`x^a`}</M>. Dots with no arrow out die into{' '}
          <M>{String.raw`\mathscr{E}\!xt^{\,0}`}</M>; dots with no arrow in survive in{' '}
          <M>{String.raw`\mathscr{E}\!xt^{\,1}`}</M>. Notice that for{' '}
          <M>{String.raw`\sG = \sO`}</M> (torsion-free) the kernel is empty — that is Proposition
          30.4.4 in miniature: a codimension-1 subscheme sees nothing in{' '}
          <M>{String.raw`\mathscr{E}\!xt^{\,0}`}</M>, everything in{' '}
          <M>{String.raw`\mathscr{E}\!xt^{\,1}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={1} max={6} />
        <Choice
          label={<M>{String.raw`\sG`}</M>}
          value={target}
          onChange={setTarget}
          options={[
            { value: 'free', label: 'O (free)' },
            { value: 'torsion', label: 'O/(xᵇ)' },
          ]}
        />
        {!free && <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={1} max={8} />}
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\length \mathscr{E}\!xt^{\,0}(\sF,\sG)`}</M>} value={ext0} />
        <Readout label={<M>{String.raw`\length \mathscr{E}\!xt^{\,1}(\sF,\sG)`}</M>} value={ext1} />
      </Row>
      <Plot xDomain={[-0.6, 9.2]} yDomain={[-0.9, 1.9]} width={460} height={190}>
        {src.map((j) => {
          const hit = j + a < len
          return (
            <g key={`s${j}`}>
              <Dot x={j} y={1} r={4} fill={hit ? '#7c3aed' : '#d6d3d1'} />
              {hit ? (
                <Seg from={[j, 0.86]} to={[j + a, 0.14]} stroke="#a78bfa" width={1.2} arrow />
              ) : null}
            </g>
          )
        })}
        {tgt.map((j) => (
          <Dot key={`t${j}`} x={j} y={0} r={4} fill={j >= a ? '#0d9488' : '#b45309'} />
        ))}
        <Note x={-0.5} y={1.42}>source copy of G, multiplied by xᵃ</Note>
        <Note x={-0.5} y={-0.55}>target copy of G</Note>
        <Note x={-0.5} y={-0.85} fill="#b45309">orange = not in the image ⇒ Ext¹</Note>
        {!free && <Note x={-0.5} y={1.72} fill="#78716c">grey = killed ⇒ Ext⁰</Note>}
        {free && <Note x={9.1} y={0.9} anchor="end" fill="#78716c">…</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/* ================================ 6. local-to-global spectral sequence ==== */

/**
 * Exercise 30.2.K, as a page you can edit.  Click cells to raise
 * `dim H^j(X, Ext^i)`; the totals on the right are the `Ext^{i+j}` that the
 * sequence abuts to (when it degenerates).
 */
export function LocalToGlobalWidget() {
  const [g, setG] = useState<number[][]>([
    [1, 0, 0, 0],
    [0, 2, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 0],
  ])
  const [showD2, setShowD2] = useState(false)

  const bump = (i: number, j: number) =>
    setG((old) => old.map((row, r) => row.map((v, c) => (r === i && c === j ? (v + 1) % 4 : v))))

  // g[i][j] = dim H^j(X, Ext^i)
  const totals = Array.from({ length: 7 }, (_, k) => {
    let s = 0
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i + j === k) s += g[i][j]
    return s
  })
  const anyD2 = (() => {
    for (let i = 1; i < 4; i++) for (let j = 0; j < 2; j++) if (g[i][j] > 0 && g[i - 1][j + 2] > 0) return true
    return false
  })()

  return (
    <WidgetFrame
      title="The local-to-global spectral sequence for Ext"
      onReset={() => { setG([[1, 0, 0, 0], [0, 2, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]]); setShowD2(false) }}
      caption={
        <>
          The <M>{String.raw`E_2`}</M> page is{' '}
          <M>{String.raw`E_2^{j,i} = H^j(X, \mathscr{E}\!xt^{\,i}(\sF,\sG))`}</M>, abutting to{' '}
          <M>{String.raw`\Ext^{i+j}(\sF,\sG)`}</M>. Click a cell to raise its dimension. Two special
          shapes are worth producing by hand. If <M>{String.raw`\sF`}</M> is locally free, only the
          row <M>{String.raw`i=0`}</M> survives (Exercise 30.2.D) and{' '}
          <M>{String.raw`\Ext^k = H^k(X, \sF^\vee \otimes \sG)`}</M>. If <M>{String.raw`X`}</M> is
          affine, only the column <M>{String.raw`j=0`}</M> survives and{' '}
          <M>{String.raw`\Ext^k = \Gamma(\mathscr{E}\!xt^{\,k})`}</M>. In between, the totals shown are
          only correct when the differentials vanish — switch the arrows on to see where they could
          bite.
        </>
      }
    >
      <Row>
        <Toggle label="show d₂ : E₂^{j,i} → E₂^{j+2,i−1}" value={showD2} onChange={setShowD2} />
        <Readout label="a d₂ can be nonzero here?" value={anyD2 ? 'yes' : 'no'} />
      </Row>
      <div className="mt-2 flex flex-wrap items-start justify-center gap-6">
        <div>
          <div className="mb-1 text-center text-[11.5px] text-stone-600">
            rows: <M>{String.raw`i`}</M> (sheaf Ext) &nbsp;•&nbsp; columns: <M>{String.raw`j`}</M> (cohomology)
          </div>
          <div className="inline-grid" style={{ gridTemplateColumns: 'auto repeat(4, auto)', gap: '4px' }}>
            {[3, 2, 1, 0].flatMap((i) => [
              <div key={`lab${i}`} className="self-center pr-1 text-right font-mono text-[11px] text-stone-500">
                i={i}
              </div>,
              ...[0, 1, 2, 3].map((j) => (
                <button
                  key={`${i}-${j}`}
                  type="button"
                  className={`${cellBtn} ${g[i][j] > 0 ? 'bg-violet-200' : ''}`}
                  onClick={() => bump(i, j)}
                  title={`H^${j}(X, Ext^${i})`}
                >
                  {g[i][j]}
                </button>
              )),
            ])}
            <div />
            {[0, 1, 2, 3].map((j) => (
              <div key={`c${j}`} className="text-center font-mono text-[11px] text-stone-500">j={j}</div>
            ))}
          </div>
          {showD2 && (
            <p className="mt-2 max-w-[280px] text-[11.5px] text-stone-600">
              <M>{String.raw`d_2`}</M> moves two columns right and one row down; anything it hits is
              killed off before the abutment.
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          {totals.map((t, k) => (
            <Readout key={k} label={<M>{String.raw`\dim \Ext^{${k}}`}</M>} value={t} />
          ))}
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ================================================ 7. the dual basis ======= */

/**
 * `π^!_sh` for the simplest finite flat cover: `k[x] -> k[t]`, `x = t^d`.
 * `Hom_B(A,B)` is free of rank d over B with dual basis e_0, ..., e_{d-1}, and
 * multiplication by `t` shifts the dual basis down, wrapping with a factor of
 * `x`.  So it is free of rank one over A -- generated by `e_{d-1}`.
 */
export function DualBasisWidget() {
  const [d, setD] = useState(3)
  const [k, setK] = useState(0)
  const [table, setTable] = useState(false)

  const j = ((d - 1 - k) % d + d) % d
  const p = Math.floor(k / d)

  return (
    <WidgetFrame
      title="π!sh for the d-fold cover x = t^d"
      onReset={() => { setD(3); setK(0); setTable(false) }}
      caption={
        <>
          <M>{String.raw`B = k[x] \to A = k[t]`}</M>, <M>{String.raw`x = t^d`}</M>: a finite flat
          morphism <M>{String.raw`\pi`}</M> of degree <M>{String.raw`d`}</M>. Then{' '}
          <M>{String.raw`\pi^{!}_{\mathrm{sh}} \sO = \Hom_B(A,B)^\sim`}</M>, which as a{' '}
          <M>{String.raw`B`}</M>-module is free on the dual basis{' '}
          <M>{String.raw`e_0, \ldots, e_{d-1}`}</M> of <M>{String.raw`1, t, \ldots, t^{d-1}`}</M>.
          Its <M>{String.raw`A`}</M>-module structure is the interesting part:{' '}
          <M>{String.raw`t \cdot e_j = e_{j-1}`}</M> for <M>{String.raw`j \ge 1`}</M>, and{' '}
          <M>{String.raw`t \cdot e_0 = x\, e_{d-1}`}</M> (because{' '}
          <M>{String.raw`e_0(t^{d}) = e_0(x) = x`}</M>). Crank <M>{String.raw`t`}</M> and watch the
          highlight walk down and wrap: every <M>{String.raw`e_j`}</M> is hit, so{' '}
          <M>{String.raw`\Hom_B(A,B)`}</M> is free of rank <em>one</em> over{' '}
          <M>{String.raw`A`}</M>, generated by <M>{String.raw`e_{d-1}`}</M>. That is why{' '}
          <M>{String.raw`\pi^{!}_{\mathrm{sh}}`}</M> of an invertible sheaf stays invertible here.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={2} max={6} />
        <Slider label={<span>apply <M>{String.raw`t`}</M> this many times</span>} value={k} onChange={setK} min={0} max={18} />
        <Toggle label="show the defining table eⱼ(tⁱ) = δᵢⱼ" value={table} onChange={setTable} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`t^k \cdot e_{d-1}`}</M>} value={`${p === 0 ? '' : p === 1 ? 'x · ' : `x^${p} · `}e_${j}`} />
        <Readout label="generates over A?" value="yes" />
        <Readout label={<M>{String.raw`\rank_B`}</M>} value={d} />
        <Readout label={<M>{String.raw`\rank_A`}</M>} value={1} />
      </Row>
      <Plot xDomain={[-0.7, 6.2]} yDomain={[-0.9, 1.1]} width={440} height={140}>
        {Array.from({ length: d }, (_, i) => (
          <g key={i}>
            <Dot x={i} y={0} r={i === j ? 8 : 5} fill={i === j ? '#7c3aed' : '#d6d3d1'} />
            <Note x={i} y={-0.55} anchor="middle">e{i}</Note>
          </g>
        ))}
        {Array.from({ length: d - 1 }, (_, i) => (
          <Seg key={`a${i}`} from={[i + 1, 0.3]} to={[i + 0.08, 0.3]} stroke="#a78bfa" width={1.2} arrow />
        ))}
        <Seg from={[0, -0.3]} to={[d - 1.05, -0.3]} stroke="#0d9488" width={1.2} dash="4 3" arrow />
        <Note x={(d - 1) / 2} y={0.55} anchor="middle" fill="#7c3aed">multiplication by t</Note>
        <Note x={(d - 1) / 2} y={-0.85} anchor="middle" fill="#0d9488">…and the wrap: t·e₀ = x·e_{d - 1}</Note>
      </Plot>
      {table && (
        <div className="mt-2 overflow-x-auto">
          <table className="mx-auto text-[12px]">
            <thead>
              <tr className="text-stone-500">
                <th className="px-2 py-0.5 font-normal"></th>
                {Array.from({ length: d }, (_, i) => (
                  <th key={i} className="px-2 py-0.5 font-mono font-normal">t^{i}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: d }, (_, r) => (
                <tr key={r}>
                  <td className="px-2 py-0.5 font-mono text-stone-500">e{r}</td>
                  {Array.from({ length: d }, (_, cc) => (
                    <td key={cc} className="px-2 py-0.5 text-center font-mono">{r === cc ? 1 : 0}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </WidgetFrame>
  )
}

/* ============================================ 8. projection from a centre = */

/**
 * Proposition 30.3.6: project `X` from a linear space disjoint from it, and the
 * result is finite.  The reason the linear space must miss `X` is visible: put
 * the centre *on* `X` and the fibres lose a point.
 */
export function ProjectionWidget() {
  const [deg, setDeg] = useState(28)
  const [centre, setCentre] = useState<'off' | 'on'>('off')

  const th = (deg * Math.PI) / 180
  const cx = centre === 'off' ? 0 : 1
  const cy = 0
  // intersect the unit circle with the line through (cx,cy) with direction (cos, sin)
  const dx = Math.cos(th), dy = Math.sin(th)
  const bq = 2 * (cx * dx + cy * dy)
  const cq = cx * cx + cy * cy - 1
  const disc = bq * bq - 4 * cq
  const ts = disc >= 0 ? [(-bq + Math.sqrt(disc)) / 2, (-bq - Math.sqrt(disc)) / 2] : []
  const pts = ts.map((t) => [cx + t * dx, cy + t * dy] as [number, number])
  const fibre = centre === 'off' ? pts : pts.filter((q) => Math.hypot(q[0] - cx, q[1] - cy) > 1e-6)

  return (
    <WidgetFrame
      title="Projection from a centre, and why it must miss X"
      onReset={() => { setDeg(28); setCentre('off') }}
      caption={
        <>
          <M>{String.raw`X`}</M> is a conic; the centre of projection is a point (the{' '}
          <M>{String.raw`L`}</M> of the proof, in the smallest case{' '}
          <M>{String.raw`N = 2`}</M>, <M>{String.raw`n = 1`}</M>). The target{' '}
          <M>{String.raw`\P^1`}</M> is the pencil of lines through the centre; the fibre over a line
          is what that line cuts on <M>{String.raw`X`}</M>. With the centre off{' '}
          <M>{String.raw`X`}</M>, every fibre has <M>{String.raw`2 = \deg X`}</M> points and the map
          is finite and flat. Slide the centre onto <M>{String.raw`X`}</M> and the fibre drops to one
          point — the projection is no longer of constant degree, and the argument of Proposition
          30.3.6 (and with it the flatness of Proposition 30.3.6(b)) is exactly what a disjoint{' '}
          <M>{String.raw`L`}</M> buys you.
        </>
      }
    >
      <Row>
        <Slider label="line in the pencil" value={deg} onChange={setDeg} min={0} max={179} step={1} format={(v) => `${v}°`} />
        <Choice
          value={centre}
          onChange={setCentre}
          options={[
            { value: 'off', label: 'centre off X' },
            { value: 'on', label: 'centre on X' },
          ]}
        />
        <Readout label="points in the fibre" value={fibre.length} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.7, 1.7]} width={420} height={250}>
        <Axes grid />
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" width={2} closed />
        <Seg from={[cx - 3 * dx, cy - 3 * dy]} to={[cx + 3 * dx, cy + 3 * dy]} stroke="#0d9488" width={1.5} />
        <Dot x={cx} y={cy} r={5} fill="#b45309" label="centre" labelDx={8} labelDy={-8} />
        {fibre.map((q, i) => (
          <Dot key={i} x={q[0]} y={q[1]} r={5} fill="#1c1917" />
        ))}
        <Note x={-2.1} y={1.5} fill="#7c3aed">X (a conic)</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ======================== 9. the complex of injectives, and where it opens = */

/**
 * Lemma 30.4.5: the complex `0 -> π^!I^0 -> π^!I^1 -> ...` of injective
 * O_X-modules has cohomology `Ext^i(π_*O_X, ω_Y)`, which vanishes below the
 * codimension `r`.  So the first `r` terms split off, and what is left computes
 * `Hom(F, ω_X)`.
 */
export function InjectiveComplexWidget() {
  const [r, setR] = useState(2)
  const [split, setSplit] = useState(false)
  const n = r + 3

  return (
    <WidgetFrame
      title="Where the complex of injectives first opens up"
      onReset={() => { setR(2); setSplit(false) }}
      caption={
        <>
          Apply <M>{String.raw`\pi^{!}_{\mathrm{sh}}`}</M> to an injective resolution of{' '}
          <M>{String.raw`\omega_Y`}</M>. The result (30.4.5.2) is again a complex of injective{' '}
          <M>{String.raw`\sO_X`}</M>-modules (Exercise 30.3.C(c)), and its cohomology at step{' '}
          <M>{String.raw`i`}</M> is <M>{String.raw`\mathscr{E}\!xt^{\,i}_Y(\pi_*\sO_X, \omega_Y)`}</M>{' '}
          (Exercise 30.4.B). Proposition 30.4.4 says that is zero for{' '}
          <M>{String.raw`i < r`}</M>: the complex is exact until codimension{' '}
          <M>{String.raw`r`}</M>, and only then opens up. Because everything in sight is injective,
          the exact head splits off (Exercise 30.4.C):{' '}
          <M>{String.raw`\pi^{!}_{\mathrm{sh}}\sI^r = \mathscr{J} \oplus \mathscr{K}`}</M>, and{' '}
          <M>{String.raw`\ker(\mathscr{K} \to \pi^{!}_{\mathrm{sh}}\sI^{r+1})`}</M> is exactly the
          dualizing sheaf <M>{String.raw`\omega_X`}</M> (Exercise 30.4.D).
        </>
      }
    >
      <Row>
        <Slider label={<span>codimension <M>{String.raw`r`}</M></span>} value={r} onChange={setR} min={1} max={4} />
        <Toggle label="split off the exact head" value={split} onChange={setSplit} />
      </Row>
      <Plot xDomain={[-0.8, n + 0.4]} yDomain={[-1.5, 1.5]} width={460} height={200}>
        {Array.from({ length: n + 1 }, (_, i) => (
          <g key={i}>
            <Dot x={i} y={0.4} r={5} fill={split && i < r ? '#0d9488' : i === r ? '#b45309' : '#7c3aed'} />
            <Note x={i} y={0.75} anchor="middle">π!I{i === 0 ? '⁰' : i === 1 ? '¹' : i === 2 ? '²' : i === 3 ? '³' : i === 4 ? '⁴' : '⁵'}</Note>
            <Note x={i} y={-0.35} anchor="middle" fill={i < r ? '#78716c' : '#b45309'}>
              {i < r ? '0' : i === r ? 'Ext^r' : '?'}
            </Note>
            {i < n && <Seg from={[i + 0.12, 0.4]} to={[i + 0.88, 0.4]} stroke="#a8a29e" width={1.2} arrow />}
          </g>
        ))}
        <Note x={-0.75} y={-0.75}>cohomology at step i</Note>
        {split && (
          <>
            <Seg from={[-0.35, 1.0]} to={[r - 0.65, 1.0]} stroke="#0d9488" width={2} />
            <Note x={(r - 1) / 2} y={1.15} anchor="middle" fill="#0d9488">exact ⇒ splits off, ends in J</Note>
            <Note x={r} y={-0.75} anchor="middle" fill="#b45309">π!Iʳ = J ⊕ K</Note>
            <Note x={r + 0.1} y={-1.15} fill="#b45309">ω_X = ker(K → π!I^{r + 1})</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

/* ================================================ 10. slicing (§30.4.7) === */

/**
 * The adjunction formula as a machine: start with `P^n`, whose dualizing sheaf
 * is `O(-n-1)`, and cut by hypersurfaces one at a time.  Each cut twists the
 * dualizing sheaf up by the degree of the divisor and drops the dimension.
 */
export function SlicingWidget() {
  const [n, setN] = useState(3)
  const [degs, setDegs] = useState<number[]>([2, 3, 4])
  const [step, setStep] = useState(1)

  const used = degs.slice(0, Math.min(step, n))
  const dim = n - used.length
  const tw = -n - 1 + used.reduce((s, d) => s + d, 0)
  const setDeg = (i: number, v: number) => setDegs((old) => old.map((d, k) => (k === i ? v : d)))

  const kind = tw < 0 ? 'Fano-like (ω anti-ample)' : tw === 0 ? 'ω trivial (Calabi–Yau-like)' : 'ω ample (general type)'
  const genus = dim === 1 ? (tw + 2) / 2 : null

  return (
    <WidgetFrame
      title="Slicing Pⁿ, one hypersurface at a time"
      onReset={() => { setN(3); setDegs([2, 3, 4]); setStep(1) }}
      caption={
        <>
          Start with <M>{String.raw`\omega_{\P^n} = \sO(-n-1)`}</M> and cut by an effective Cartier
          divisor <M>{String.raw`X \subset Y`}</M>. Proposition 30.4.8 says{' '}
          <M>{String.raw`\omega_X = \omega_Y(X)|_X`}</M>: the twist goes up by{' '}
          <M>{String.raw`\deg X`}</M> and the dimension goes down by one. Iterate and you have
          Exercise 30.4.F: for a complete intersection of degrees{' '}
          <M>{String.raw`d_1, \ldots, d_r`}</M> in <M>{String.raw`\P^n`}</M>,{' '}
          <M>{String.raw`\omega_X \iso \sO_X(-n-1+\sum d_i)`}</M>. Every classical fact you know
          falls out of the readout: plane curves of degree <M>{String.raw`d`}</M> have{' '}
          <M>{String.raw`\omega = \sO(d-3)`}</M> and genus{' '}
          <M>{String.raw`\binom{d-1}{2}`}</M>; the quintic threefold in{' '}
          <M>{String.raw`\P^4`}</M> has <M>{String.raw`\omega`}</M> trivial; a quadric is Fano.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={5} />
        <Slider label="cuts made" value={step} onChange={setStep} min={0} max={3} />
      </Row>
      <Row>
        {[0, 1, 2].map((i) => (
          <Stepper
            key={i}
            label={<M>{String.raw`d_{${i + 1}}`}</M>}
            value={degs[i]}
            onChange={(v) => setDeg(i, v)}
            min={1}
            max={9}
          />
        ))}
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim X`}</M>} value={dim} />
        <Readout label={<M>{String.raw`\omega_X`}</M>} value={`O_X(${tw})`} />
        <Readout label={<M>{String.raw`\deg X`}</M>} value={used.reduce((s, d) => s * d, 1)} />
        <Readout label="type" value={kind} />
        {genus != null && <Readout label="genus" value={genus} />}
      </Row>
      <Plot xDomain={[-0.6, 4.4]} yDomain={[-1.3, 1.4]} width={460} height={170}>
        {Array.from({ length: Math.min(step, n) + 1 }, (_, i) => {
          const t = -n - 1 + degs.slice(0, i).reduce((s, d) => s + d, 0)
          return (
            <g key={i}>
              <Dot x={i} y={0.3} r={6} fill={i === Math.min(step, n) ? '#7c3aed' : '#d6d3d1'} />
              <Note x={i} y={0.65} anchor="middle">{i === 0 ? 'Pⁿ' : `X${i}`}</Note>
              <Note x={i} y={-0.15} anchor="middle" fill="#57534e">dim {n - i}</Note>
              <Note x={i} y={-0.6} anchor="middle" fill="#7c3aed">ω = O({t})</Note>
              {i < Math.min(step, n) && (
                <Seg from={[i + 0.14, 0.3]} to={[i + 0.86, 0.3]} stroke="#a8a29e" width={1.2} arrow />
              )}
              {i < Math.min(step, n) && (
                <Note x={i + 0.5} y={0.48} anchor="middle" fill="#78716c">⊗O({degs[i]})</Note>
              )}
            </g>
          )
        })}
        <Note x={-0.55} y={-1.15}>each cut: ω ↦ ω(X)|X</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ================================= 11. regular embeddings and det N ======= */

/**
 * Exercise 30.4.G/H/I: for a regular embedding, `Ext^i(π_*O_X, L)` is
 * concentrated in degree `r` and equals `det N_{X/Y} ⊗ L|_X`.  Koszul in
 * miniature: the resolution has length `r`, and the top exterior power is what
 * survives.
 */
export function KoszulWidget() {
  const [r, setR] = useState(2)
  const [i, setI] = useState(2)

  const dims = Array.from({ length: r + 1 }, (_, p) => binom(r, p))
  const nonzero = i === r

  return (
    <WidgetFrame
      title="A regular embedding: the Koszul resolution and det N"
      onReset={() => { setR(2); setI(2) }}
      caption={
        <>
          A codimension-<M>{String.raw`r`}</M> regular embedding is cut out, locally, by a regular
          sequence <M>{String.raw`f_1, \ldots, f_r`}</M>, and{' '}
          <M>{String.raw`\pi_*\sO_X`}</M> has the Koszul resolution shown: the{' '}
          <M>{String.raw`p`}</M>-th term is <M>{String.raw`\wedge^p`}</M> of a free module of rank{' '}
          <M>{String.raw`r`}</M>. Dualise it and the cohomology sits in a single spot, the top one,
          where it is <M>{String.raw`\wedge^r`}</M> of the conormal — i.e.{' '}
          <M>{String.raw`\det \mathscr{N}_{X/Y}`}</M>. That is Exercise 30.4.G, and with{' '}
          <M>{String.raw`Y = \P^n`}</M> and <M>{String.raw`\mathscr{L} = \omega_{\P^n}`}</M> it is
          Exercise 30.4.H: <M>{String.raw`\omega_X \iso (\det \mathscr{N}_{X/Y}) \otimes \omega_{\P^n}|_X`}</M>.
          Compare it with the adjunction formula for <M>{String.raw`\Omega`}</M> and Exercise 30.4.I
          follows: <M>{String.raw`\omega_X \iso K_X`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<span>codimension <M>{String.raw`r`}</M></span>} value={r} onChange={setR} min={1} max={5} />
        <Slider label={<M>{String.raw`i`}</M>} value={i} onChange={setI} min={0} max={5} />
        <Readout label={<M>{String.raw`\mathscr{E}\!xt^{\,i}(\pi_*\sO_X, \mathscr{L})`}</M>} value={nonzero ? 'det N ⊗ L|X' : '0'} />
      </Row>
      <Plot xDomain={[-0.7, 5.5]} yDomain={[-1.1, 1.1]} width={460} height={165}>
        {dims.map((dm, p) => (
          <g key={p}>
            <Dot x={p} y={0.25} r={5} fill="#7c3aed" />
            <Note x={p} y={0.6} anchor="middle">∧{p} O^r</Note>
            <Note x={p} y={-0.15} anchor="middle" fill="#57534e">rank {dm}</Note>
            {p < r && <Seg from={[p + 0.12, 0.25]} to={[p + 0.88, 0.25]} stroke="#a8a29e" width={1.2} arrow />}
          </g>
        ))}
        <Dot x={i} y={-0.7} r={6} fill={nonzero ? '#b45309' : '#d6d3d1'} />
        <Note x={i} y={-1.02} anchor="middle" fill={nonzero ? '#b45309' : '#a8a29e'}>
          {nonzero ? 'Ext here = det N ⊗ L|X' : 'Ext here = 0'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}
