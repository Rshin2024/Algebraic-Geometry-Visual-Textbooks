import { useState, type ReactNode } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Example, Exercise, Remark, Theorem, RunIn, Ref, Stars,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Plot, Axes, Curve, Dot, Note, Seg,
} from '@/ui'

/* ------------------------------------------------------- a starred proof --- */

/** The book prints “⋆⋆ Proof.”; the shared <Proof> has no slot for stars. */
function StarredProof({ stars, children }: { stars: 1 | 2; children: ReactNode }) {
  return (
    <div className="my-3 border-l border-stone-200 pl-4">
      <p className="mb-1 italic text-stone-600"><Stars n={stars} />Proof.</p>
      <div className="space-y-2">{children}</div>
      <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
    </div>
  )
}

/* ------------------------------------------------------------------ widgets */

/**
 * Completion as an inverse limit of truncations: an element of the completion
 * *is* the compatible sequence of its truncations.
 */
function TruncationTowerWidget() {
  const [n, setN] = useState(4)
  const [which, setWhich] = useState<'geom' | 'sqrt' | 'exp'>('geom')
  // coefficient of x^k in the chosen series
  const coef = (k: number): number => {
    if (which === 'geom') return 1
    if (which === 'exp') return 1 / factorial(k)
    // (1+x)^{1/2}
    let c = 1
    for (let i = 0; i < k; i++) c *= (0.5 - i) / (i + 1)
    return c
  }
  const fn = (x: number) =>
    which === 'geom' ? 1 / (1 - x) : which === 'exp' ? Math.exp(x) : Math.sqrt(1 + x)
  const trunc = (x: number) => {
    let s = 0
    for (let k = 0; k < n; k++) s += coef(k) * Math.pow(x, k)
    return s
  }
  const label: Record<string, string> = {
    geom: '1/(1 − x)', sqrt: '(1 + x)^{1/2}', exp: 'exp(x)',
  }
  return (
    <WidgetFrame
      title="A power series is the tower of its truncations"
      onReset={() => { setN(4); setWhich('geom') }}
      caption={
        <>
          An element of <M>{String.raw`\varprojlim k[x]/(x^n)`}</M> is exactly a compatible sequence
          of truncations: cut the purple curve off at order <M>{String.raw`n`}</M> and you get the
          image in <M>{String.raw`k[x]/(x^n)`}</M>. Nothing is lost by remembering all of them at
          once — that is the content of “no information is lost by completing”.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'geom', label: '1/(1−x)' },
            { value: 'sqrt', label: '√(1+x)' },
            { value: 'exp', label: 'exp x' },
          ]}
        />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={10} />
        <Readout label="lives in" value={`k[x]/(x^${n})`} />
      </Row>
      <Plot xDomain={[-0.95, 0.95]} yDomain={[-0.5, 3.2]} height={210}>
        <Axes grid xLabel="x" />
        <Curve f={fn} stroke="#a8a29e" width={2.5} />
        <Curve f={trunc} stroke="#7c3aed" width={2} />
        <Dot x={0} y={fn(0)} label="p" />
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        Grey: the honest function <M>{String.raw`f`}</M> ({label[which]}). Purple: its class in{' '}
        <M>{String.raw`k[x]/(x^{n})`}</M>, i.e. the truncation to degree{' '}
        <M>{String.raw`< n`}</M>. The transition map{' '}
        <M>{String.raw`k[x]/(x^{n+1}) \to k[x]/(x^{n})`}</M> just throws away the top coefficient.
      </p>
    </WidgetFrame>
  )
}
function factorial(k: number): number { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r }

/** Two decreasing chains of ideals that interleave — Exercise 29.2.A. */
function CofinalWidget() {
  const [shift, setShift] = useState(2)
  const [scale, setScale] = useState(2)
  const N = 6
  // J_n = (x^n); J'_n = (x^{scale*n + shift}). Interleaving is visible as nesting.
  const jExp = (n: number) => n
  const jpExp = (n: number) => scale * n + shift
  return (
    <WidgetFrame
      title="Cofinal chains of ideals give the same completion"
      onReset={() => { setShift(2); setScale(2) }}
      caption={
        <>
          Take <M>{String.raw`A = k[x]`}</M>, <M>{String.raw`J_n = (x^{n})`}</M> and{' '}
          <M>{String.raw`J'_n = (x^{an+b})`}</M>. However you set{' '}
          <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M>, each chain eventually sinks below the
          other: that is cofinality, and Exercise 29.2.A says the two limits agree. Only the
          “cofinal equivalence class” of the chain matters.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={scale} onChange={setScale} min={1} max={4} />
        <Slider label={<M>{String.raw`b`}</M>} value={shift} onChange={setShift} min={0} max={5} />
        <Readout label="J′ₙ" value={`(x^{${scale}n+${shift}})`} />
      </Row>
      <div className="my-2 space-y-1">
        {Array.from({ length: N }, (_, i) => i + 1).map((n) => (
          <div key={n} className="flex items-center gap-2 text-[12px]">
            <span className="w-8 shrink-0 text-right font-mono text-stone-600">n={n}</span>
            <span className="h-3 rounded bg-violet-500" style={{ width: `${20 + jExp(n) * 22}px` }} />
            <span className="font-mono text-stone-500">J{n} = (x^{jExp(n)})</span>
          </div>
        ))}
      </div>
      <div className="my-2 space-y-1">
        {Array.from({ length: N }, (_, i) => i + 1).map((n) => (
          <div key={n} className="flex items-center gap-2 text-[12px]">
            <span className="w-8 shrink-0 text-right font-mono text-stone-600">n={n}</span>
            <span className="h-3 rounded bg-teal-500" style={{ width: `${20 + jpExp(n) * 22}px` }} />
            <span className="font-mono text-stone-500">J′{n} = (x^{jpExp(n)})</span>
          </div>
        ))}
      </div>
      <p className="text-[12.5px] text-stone-600">
        Longer bar = deeper ideal = smaller quotient ring. For every purple bar there is a teal bar
        at least as long, and vice versa.
      </p>
    </WidgetFrame>
  )
}

/** m^n/m^{n+1} = Sym^n(m/m^2): counting monomials, the engine of Exercise 29.2.D. */
function MonomialCountWidget() {
  const [d, setD] = useState(2)
  const [n, setN] = useState(2)
  const binom = (a: number, b: number) => {
    let r = 1
    for (let i = 0; i < b; i++) r = (r * (a - i)) / (i + 1)
    return Math.round(r)
  }
  const dim = binom(n + d - 1, d - 1)
  const monomials: string[] = []
  const rec = (i: number, left: number, acc: number[]) => {
    if (i === d) { if (left === 0) monomials.push(acc.map((e, j) => (e ? `x${j + 1}${e > 1 ? `^${e}` : ''}` : '')).filter(Boolean).join('') || '1'); return }
    for (let e = 0; e <= left; e++) rec(i + 1, left - e, [...acc, e])
  }
  rec(0, n, [])
  return (
    <WidgetFrame
      title="mⁿ/mⁿ⁺¹ = Symⁿ(m/m²), at a regular point"
      onReset={() => { setD(2); setN(2) }}
      caption={
        <>
          At a regular point of codimension <M>{String.raw`d`}</M>, the graded pieces of the maximal
          ideal are exactly the degree-<M>{String.raw`n`}</M> monomials in{' '}
          <M>{String.raw`d`}</M> variables — so the surjection{' '}
          <M>{String.raw`k[[t_1,\dots,t_d]] \to \widehat{\sO_{X,p}}`}</M> of (29.2.2.1) matches
          dimensions in every degree, and therefore has no kernel.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={4} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={5} />
        <Readout label="dim mⁿ/mⁿ⁺¹" value={dim} />
      </Row>
      <div className="mt-1 flex flex-wrap gap-1">
        {monomials.map((m) => (
          <span key={m} className="rounded bg-white px-1.5 py-0.5 font-mono text-[11.5px] ring-1 ring-stone-200">{m}</span>
        ))}
      </div>
    </WidgetFrame>
  )
}

/**
 * The étale double cover t ↦ u²: no Zariski neighborhood is carried
 * isomorphically, but the completions match — the square root exists formally.
 */
function FormalImplicitFunctionWidget() {
  const [n, setN] = useState(3)
  const [other, setOther] = useState(false)
  // sqrt(t) expanded at t = 1: u = 1 + (1/2)s - (1/8)s^2 + ... , s = t - 1
  const coef = (k: number) => {
    let c = 1
    for (let i = 0; i < k; i++) c *= (0.5 - i) / (i + 1)
    return c
  }
  const approx = (t: number) => {
    const s = t - 1
    let v = 0
    for (let k = 0; k < n; k++) v += coef(k) * Math.pow(s, k)
    return v
  }
  return (
    <WidgetFrame
      title="The implicit function theorem, formally locally"
      onReset={() => { setN(3); setOther(false) }}
      caption={
        <>
          <M>{String.raw`\pi \colon \Spec k[u,1/u] \to \Spec k[t]`}</M>,{' '}
          <M>{String.raw`t \mapsto u^2`}</M>, is étale at <M>{String.raw`p`}</M>{' '}
          (<M>{String.raw`u = 1`}</M>) over <M>{String.raw`q`}</M> (<M>{String.raw`t = 1`}</M>). No
          Zariski-open neighborhood of <M>{String.raw`p`}</M> maps isomorphically to one of{' '}
          <M>{String.raw`q`}</M> — Zariski opens are cofinite, so they always drag the second sheet
          along. But an inverse <em>does</em> exist as a power series in{' '}
          <M>{String.raw`t - 1`}</M>: that is Exercise 29.2.E.
        </>
      }
    >
      <Row>
        <Slider label={<>terms</>} value={n} onChange={setN} min={1} max={9} />
        <Toggle label="show the other sheet u = −√t" value={other} onChange={setOther} />
        <Readout label="π" value="u ↦ u² = t" />
      </Row>
      <Plot xDomain={[0, 2.4]} yDomain={[-1.7, 1.9]} height={220}>
        <Axes grid xLabel="t" yLabel="u" />
        <Curve f={(t) => (t >= 0 ? Math.sqrt(t) : NaN)} stroke="#a8a29e" width={2.5} />
        {other && <Curve f={(t) => (t >= 0 ? -Math.sqrt(t) : NaN)} stroke="#a8a29e" width={2.5} dash="4 3" />}
        <Curve f={approx} stroke="#7c3aed" width={2} />
        <Dot x={1} y={1} label="p" />
        {other && <Dot x={1} y={-1} label="the other preimage of q" labelDx={-140} labelDy={16} />}
        <Seg from={[1, -1.7]} to={[1, 1.9]} stroke="#d6d3d1" dash="3 3" />
        <Note x={1.05} y={-1.5}>q lives down here on the t-line</Note>
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        Purple is the truncation of <M>{String.raw`\sqrt{t}`}</M> to{' '}
        <M>{String.raw`n`}</M> terms — an element of{' '}
        <M>{String.raw`\widehat{\sO_{Y,q}} = k[[t-1]]`}</M>. Push the term count up and it hugs the
        upper sheet ever more tightly near <M>{String.raw`q`}</M>, but it never sees the lower one.
      </p>
    </WidgetFrame>
  )
}

/** The k[t]-module counterexample: completion is not exact. */
function CompletionNotExactWidget() {
  const [rows, setRows] = useState(6)
  return (
    <WidgetFrame
      title="Where completion loses exactness"
      onReset={() => setRows(6)}
      caption={
        <>
          The element <M>{String.raw`(t^2, t^3, t^4, \dots)`}</M> does lie in the completed middle
          term (at each finite level only finitely many entries survive), and it dies in the third
          term. Its only possible preimage is <M>{String.raw`(t,t,t,\dots)`}</M>, which has
          infinitely many nonzero entries at <em>every</em> level, so it is not in the completion of
          the first term. Exactness in the middle fails.
        </>
      }
    >
      <Row>
        <Slider label={<>rows shown</>} value={rows} onChange={setRows} min={3} max={10} />
      </Row>
      <table className="mt-1 w-full text-left font-mono text-[12px]">
        <thead className="text-stone-500">
          <tr>
            <th className="py-1 pr-3">n</th>
            <th className="py-1 pr-3">×tⁿ</th>
            <th className="py-1 pr-3">element</th>
            <th className="py-1 pr-3">image in k[t]/(tⁿ)</th>
            <th className="py-1">forced preimage</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, i) => i + 1).map((n) => (
            <tr key={n} className="border-t border-stone-200">
              <td className="py-0.5 pr-3">{n}</td>
              <td className="py-0.5 pr-3 text-stone-500">t^{n}</td>
              <td className="py-0.5 pr-3 text-violet-700">t^{n + 1}</td>
              <td className="py-0.5 pr-3 text-stone-500">0</td>
              <td className="py-0.5 text-rose-700">t</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Red column: never finitely supported. That is the whole failure.
      </p>
    </WidgetFrame>
  )
}

/** Artin-Rees: I^j M is cofinal with M ∩ I^j N. */
function ArtinReesCofinalWidget() {
  const [s, setS] = useState(2)
  const [j, setJ] = useState(3)
  const clamp = (v: number) => Math.max(0, v)
  return (
    <WidgetFrame
      title="IʲM ⊂ M ∩ IʲN ⊂ Iʲ⁻ˢM"
      onReset={() => { setS(2); setJ(3) }}
      caption={
        <>
          Exercise 29.2.I. The easy inclusion is <M>{String.raw`I^jM \subset M \cap I^jN`}</M>; the
          Artin-Rees Lemma supplies a fixed <M>{String.raw`s`}</M> going the other way, with a
          bounded delay. A bounded delay does not change the limit — the two chains are cofinal, so{' '}
          <M>{String.raw`\varprojlim M/(M \cap I^jN) = \widehat{M}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`s`}</M>} value={s} onChange={setS} min={0} max={4} />
        <Slider label={<M>{String.raw`j`}</M>} value={j} onChange={setJ} min={0} max={8} />
      </Row>
      <div className="my-2 space-y-1.5">
        {[
          { k: 'IʲM', depth: j, cls: 'bg-violet-500' },
          { k: 'M ∩ IʲN', depth: clamp(j - 0.5), cls: 'bg-teal-500' },
          { k: 'Iʲ⁻ˢM', depth: clamp(j - s), cls: 'bg-amber-500' },
        ].map((r) => (
          <div key={r.k} className="flex items-center gap-2 text-[12px]">
            <span className="w-20 shrink-0 text-right font-mono text-stone-600">{r.k}</span>
            <span className={`h-3 rounded ${r.cls}`} style={{ width: `${240 * Math.pow(0.72, r.depth) + 8}px` }} />
          </div>
        ))}
      </div>
      <p className="text-[12.5px] text-stone-600">
        Shorter bar = smaller submodule. The teal bar is always trapped between the other two.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S292() {
  return (
    <Section num="29.2" title="Algebraic preliminaries">
      <p>
        Suppose <M>{String.raw`A`}</M> is a <C id="ring">ring</C>, and{' '}
        <M>{String.raw`J_1 \supset J_2 \supset \cdots`}</M> is a decreasing sequence of{' '}
        <C id="ideal">ideals</C>. Then we may take the{' '}
        <C id="limit">limit</C> <M>{String.raw`\varprojlim A/J_n`}</M>. This ring is often denoted{' '}
        <M>{String.raw`\widehat{A}`}</M>, and is called the <strong>completion</strong> of{' '}
        <M>{String.raw`A`}</M> (for this sequence of ideals); the sequence of ideals is left
        implicit. The most important case of completion is if{' '}
        <M>{String.raw`J_n = I^n`}</M>, where <M>{String.raw`I`}</M> is an ideal of{' '}
        <M>{String.raw`A`}</M>. The limit <M>{String.raw`\varprojlim A/I^n`}</M> is called the{' '}
        <strong><M>{String.raw`I`}</M>-adic completion of</strong> <M>{String.raw`A`}</M>, or{' '}
        <strong>the completion of</strong> <M>{String.raw`A`}</M> <strong>along</strong>{' '}
        <M>{String.raw`I`}</M> or <strong>at</strong> <M>{String.raw`I`}</M>.
      </p>

      <Example num="29.2.1">
        <p>
          We define <M>{String.raw`k[[x_1,\dots,x_n]]`}</M> as the completion of{' '}
          <M>{String.raw`k[x_1,\dots,x_n]`}</M> at the <C id="maximal-ideal">maximal ideal</C>{' '}
          <M>{String.raw`(x_1,\dots,x_n)`}</M>. This is the ring of{' '}
          <strong>formal power series</strong> in <M>{String.raw`n`}</M> variables over{' '}
          <M>{String.raw`k`}</M>.
        </p>
      </Example>

      <p>
        The <C id="p-adic-numbers"><M>{String.raw`p`}</M>-adic numbers</C> (Example 1.4.3) are
        another example.
      </p>

      <Expand kind="widget" title="Turn the crank: completion as a tower of truncations">
        <p>
          Completion is a machine with one moving part: the tower{' '}
          <M>{String.raw`\cdots \to A/J_3 \to A/J_2 \to A/J_1`}</M>, and an element of{' '}
          <M>{String.raw`\widehat{A}`}</M> is a choice of element at every floor, compatible under
          the maps down. For <M>{String.raw`k[x]`}</M> at <M>{String.raw`(x)`}</M>, the floor
          <M>{String.raw`\ n`}</M> data is exactly the truncation of a power series to degree{' '}
          <M>{String.raw`< n`}</M>.
        </p>
        <TruncationTowerWidget />
      </Expand>

      <Exercise num="29.2.A">
        <p>
          Suppose that <M>{String.raw`J'_1 \supset J'_2 \supset \cdots`}</M> is a decreasing series
          of ideals that is <strong>cofinal</strong> with <M>{String.raw`J_n`}</M>. In other words,
          for every <M>{String.raw`J_n`}</M>, there is some <M>{String.raw`J'_N`}</M> with{' '}
          <M>{String.raw`J_n \supset J'_N`}</M>, and for every <M>{String.raw`J'_n`}</M>, there is
          some <M>{String.raw`J_N`}</M> with <M>{String.raw`J'_n \supset J_N`}</M>. Show that there
          is a canonical isomorphism{' '}
          <M>{String.raw`\varprojlim A/J'_n \cong \varprojlim A/J_n`}</M>. Thus what matters is less
          the specific sequence of ideals than the “cofinal” equivalence class.
        </p>
      </Exercise>

      <Expand kind="widget" title="Interleave two chains of ideals">
        <p>
          Cofinality is the only invariant of the chain that the completion can see. Slide the two
          chains past each other and watch them interleave.
        </p>
        <CofinalWidget />
      </Expand>

      <p>
        <strong>29.2.2.</strong> <em>Preliminary remarks.</em> We have an obvious morphism{' '}
        <M>{String.raw`A \to \widehat{A}`}</M>.
      </p>
      <p>
        If we put the <C id="discrete-topology">discrete topology</C> on{' '}
        <M>{String.raw`A/J_n`}</M>, then <M>{String.raw`\widehat{A}`}</M> naturally has the
        structure of a <strong><C id="topological-ring">topological ring</C></strong> (a ring that
        is a <C id="topological-space">topological space</C>, where all the ring operations are{' '}
        <C id="continuous-map">continuous</C>, or equivalently, a ring object in the{' '}
        <C id="category">category</C> of topological spaces). We then can have the notion of a{' '}
        <strong><C id="topological-module">topological module</C></strong>{' '}
        <M>{String.raw`M`}</M> over a topological ring <M>{String.raw`A'`}</M> — a{' '}
        <C id="module">module</C> over the underlying ring <M>{String.raw`A'`}</M>, with a topology,
        such that the action of <M>{String.raw`A'`}</M> on <M>{String.raw`M`}</M> is continuous.
      </p>
      <p>
        In the case of completion at an ideal <M>{String.raw`I`}</M>, if{' '}
        <M>{String.raw`A \to \widehat{A}`}</M> is an injection, we say that{' '}
        <M>{String.raw`A`}</M> is <strong><M>{String.raw`I`}</M>-adically separated</strong> or{' '}
        <strong>complete with respect to</strong> <M>{String.raw`I`}</M>, if the map is an
        isomorphism? although we won’t use this phrase. (For example, the{' '}
        <C id="krull-intersection-theorem">Krull Intersection Theorem</C> implies that if{' '}
        <M>{String.raw`I`}</M> is a proper ideal of a <C id="noetherian-ring">Noetherian</C>{' '}
        <C id="integral-domain">integral domain</C> or a{' '}
        <C id="noetherian-local-ring">Noetherian local ring</C>, then <M>{String.raw`A`}</M> is{' '}
        <M>{String.raw`I`}</M>-adically separated, see Exercise 12.9.A(b).)
      </p>

      <Exercise num="29.2.B">
        <p>
          Suppose <M>{String.raw`\fm`}</M> is a maximal ideal of a ring{' '}
          <M>{String.raw`A`}</M>. Show that the completion of <M>{String.raw`A`}</M> at{' '}
          <M>{String.raw`\fm`}</M> is canonically isomorphic to the completion of{' '}
          <M>{String.raw`A_\fm`}</M> at <M>{String.raw`\fm`}</M>.
        </p>
      </Exercise>

      <p>
        If <M>{String.raw`(A,\fm)`}</M> is a Noetherian <C id="local-ring">local ring</C>, then the
        natural map <M>{String.raw`A \to \widehat{A}`}</M> is an injection: anything in the kernel
        must lie in <M>{String.raw`\cap \fm^i`}</M>, which is <M>{String.raw`0`}</M> by the Krull
        Intersection Theorem (Exercise 12.9.A(b)). Thus “no information is lost by completing”, just
        as analytic functions are (locally) determined by their power series expansion.
      </p>

      <Exercise num="29.2.C">
        <p>
          Suppose that <M>{String.raw`(A,\fm)`}</M> is Noetherian local ring containing its{' '}
          <C id="residue-field">residue field</C> <M>{String.raw`k`}</M> (i.e., it is a{' '}
          <C id="algebra-over-a-ring"><M>{String.raw`k`}</M>-algebra</C>), of{' '}
          <C id="krull-dimension">dimension</C> <M>{String.raw`d`}</M>. Let{' '}
          <M>{String.raw`x_1, \dots, x_n`}</M> be elements of <M>{String.raw`A`}</M> whose images
          are a basis for <M>{String.raw`\fm/\fm^2`}</M>. Show that the map of{' '}
          <M>{String.raw`k`}</M>-algebras
        </p>
        <EqTag tag="29.2.2.1">{String.raw`k[[t_1,\dots,t_n]] \to \widehat{A}`}</EqTag>
        <p>
          defined by <M>{String.raw`t_i \mapsto x_i`}</M> is a surjection. (First explain why there{' '}
          <em>is</em> such a map!) As usual, for local rings, the completion is assumed to be at the
          maximal ideal.
        </p>
      </Exercise>

      <p>
        Exercise 29.2.C is a special case of the <em>Cohen Structure Theorem</em>. (See{' '}
        <Ref to="/bibliography#E">[E, §7.4]</Ref> for more on this topic.)
      </p>

      <Exercise num="29.2.D">
        <p>
          Let <M>{String.raw`X`}</M> be a{' '}
          <C id="locally-noetherian-scheme">locally Noetherian scheme</C> over{' '}
          <M>{String.raw`k`}</M>, let <M>{String.raw`p \in X`}</M> be a rational{' '}
          (<M>{String.raw`k`}</M>-valued) point. Suppose <M>{String.raw`p \in X`}</M> is{' '}
          <C id="regular-scheme">regular</C> of <C id="codimension">codimension</C>{' '}
          <M>{String.raw`d`}</M> (i.e., <M>{String.raw`\dim \sO_{X,p} = d`}</M>). Describe an
          isomorphism <M>{String.raw`\widehat{\sO_{X,p}} \cong k[[x_1,\dots,x_d]]`}</M> as
          topological rings. (Hint: As in Exercise 29.2.C, choose <M>{String.raw`d`}</M> elements of{' '}
          <M>{String.raw`\fm`}</M> that restrict to a basis of{' '}
          <M>{String.raw`\fm/\fm^2`}</M>; these will be your{' '}
          <M>{String.raw`x_1, \dots, x_d`}</M>. Show that the map (29.2.2.1) has no kernel. It may
          help to identify <M>{String.raw`\fm^n/\fm^{n+1}`}</M> with{' '}
          <M>{String.raw`\Sym^n(\fm/\fm^2)`}</M> using Theorem 22.3.8.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Why the surjection (29.2.2.1) has no kernel">
        <p>
          The hint in Exercise 29.2.D is a counting argument, and it is worth doing the count by
          hand. The map <M>{String.raw`k[[t_1,\dots,t_d]] \to \widehat{\sO_{X,p}}`}</M> is graded in
          the sense that it sends degree-<M>{String.raw`n`}</M> forms to{' '}
          <M>{String.raw`\fm^n/\fm^{n+1}`}</M>; at a regular point both sides have the same
          dimension in every degree, so a surjection is an isomorphism.
        </p>
        <MonomialCountWidget />
      </Expand>

      <p>
        The converse also holds: if <M>{String.raw`(A,\fm,k)`}</M> is a Noetherian local ring that
        is a <M>{String.raw`k`}</M>-algebra, and{' '}
        <M>{String.raw`\widehat{A} \cong k[[x_1,\dots,x_d]]`}</M>, then <M>{String.raw`A`}</M> is a{' '}
        <C id="regular-local-ring">regular local ring</C> of dimension <M>{String.raw`d`}</M>; see{' '}
        <Ref to="/bibliography#AtM">[AtM, Prop. 11.24]</Ref> for the key step.
      </p>

      <Remark num="29.2.3">
        <p>
          Suppose <M>{String.raw`p`}</M> is a <C id="smooth-over-a-field">smooth</C> rational{' '}
          (<M>{String.raw`k`}</M>-valued) point of a <C id="variety"><M>{String.raw`k`}</M>-variety</C>{' '}
          of dimension <M>{String.raw`d`}</M>, and <M>{String.raw`f \in \sO_{X,p}`}</M>{' '}
          (<M>{String.raw`f`}</M> is a “local function”). By way of the isomorphism of
          Exercise 29.2.D, we can interpret <M>{String.raw`f`}</M> as an element of{' '}
          <M>{String.raw`k[[x_1,\dots,x_d]]`}</M>. This should be interpreted as the “power series
          expansion of <M>{String.raw`f`}</M> at <M>{String.raw`p`}</M>”, in the “local coordinates{' '}
          <M>{String.raw`x_1, \dots, x_d`}</M>”.
        </p>
      </Remark>

      <p>
        <RunIn>29.2.4. Aside: Some more geometric motivation.</RunIn>
      </p>
      <p>
        Exercise 29.2.D may give some motivation for completion: “in the completion, regular schemes
        look like <C id="affine-space">affine space</C>”. This is often stated in the suggestive
        language of “formally locally, regular schemes are isomorphic to affine space”; this will be
        made somewhat more precise in <Ref to="/ch29#s29.4">§29.4.1</Ref>.
      </p>
      <p>
        We now give a little more geometric motivation for completion, that we will not use later
        on. Recall from <Ref to="/ch12#s12.6">§12.6.1</Ref> that{' '}
        <C id="etale-morphism">étale morphisms</C> are designed to look like “local isomorphisms”
        in differential geometry. But Exercise 12.6.F showed that this metaphor badly fails in one
        important way. More precisely, let <M>{String.raw`Y = \Spec k[t]`}</M>, and{' '}
        <M>{String.raw`X = \Spec k[u,1/u]`}</M>, and let <M>{String.raw`p \in X`}</M> be given by{' '}
        <M>{String.raw`u = 1`}</M>, and <M>{String.raw`q \in Y`}</M> be given by{' '}
        <M>{String.raw`t = 1`}</M>. The morphism <M>{String.raw`\pi \colon X \to Y`}</M> induced
        by <M>{String.raw`t \mapsto u^2`}</M> is étale, and{' '}
        <M>{String.raw`\pi(p) = q`}</M>. But there is no open neighborhood of{' '}
        <M>{String.raw`p`}</M> that <M>{String.raw`\pi`}</M> maps isomorphically onto an open
        neighborhood of <M>{String.raw`q`}</M>. However, the following Exercise shows that{' '}
        <M>{String.raw`\pi`}</M> induces an isomorphism of completions (an isomorphism of “formal
        neighborhoods”).
      </p>

      <Exercise num="29.2.E">
        <p>
          Continuing the notation of the previous paragraph, show that <M>{String.raw`\pi`}</M>{' '}
          induces an isomorphism of completions{' '}
          <M>{String.raw`\widehat{\sO_{Y,q}} \to \widehat{\sO_{X,p}}`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="No Zariski neighborhood works — but a power series does">
        <p>
          This is the single most persuasive picture in the section. Zariski-open sets are far too
          big to isolate one sheet of a double cover; formal neighborhoods are small enough. Crank up
          the number of terms and watch the formal inverse appear out of nothing.
        </p>
        <FormalImplicitFunctionWidget />
      </Expand>

      <Exercise num="29.2.F">
        <p>
          Suppose <M>{String.raw`Y = \Spec A`}</M>, and{' '}
          <M>{String.raw`X = \Spec A[t]/(f(t))`}</M>, and{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is the morphism induced by{' '}
          <M>{String.raw`A \to A[t]/(f(t))`}</M>. Suppose <M>{String.raw`p \in X`}</M> is a{' '}
          <C id="closed-point">closed point</C>, <M>{String.raw`q \in Y`}</M> is a closed point,{' '}
          <M>{String.raw`\pi(p) = q`}</M>, and <M>{String.raw`\pi`}</M> is étale at{' '}
          <M>{String.raw`p`}</M> and induces an isomorphism of residue fields. Show that{' '}
          <M>{String.raw`\pi`}</M> induces an isomorphism of completions{' '}
          <M>{String.raw`\widehat{\sO_{Y,q}} \to \widehat{\sO_{X,p}}`}</M>. (If you are not familiar
          with <C id="hensels-lemma">Hensel’s Lemma</C>, you will rediscover its central idea in the
          course of solving this exercise.)
        </p>
      </Exercise>

      <p>
        With a little more care, you can show more generally that if{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is an étale morphism,{' '}
        <M>{String.raw`\pi(p) = q`}</M>, and <M>{String.raw`\pi`}</M> induces an isomorphism of
        residue fields at <M>{String.raw`p`}</M>, then <M>{String.raw`\pi`}</M> induces an
        isomorphism of completions{' '}
        <M>{String.raw`\widehat{\sO_{Y,q}} \to \widehat{\sO_{X,p}}`}</M>. (You may even wish to
        think about how to remove the hypothesis of isomorphism of residue fields.)
      </p>
      <p>
        These ideas are close to the definition of “formal étaleness” discussed in{' '}
        <Ref to="/ch25#s25.2">§25.2.6</Ref>.
      </p>
      <p>
        You can interpret these results as a statement that “the{' '}
        <C id="implicit-function-theorem">implicit function theorem</C> works formally locally”, even
        though it doesn’t work Zariski-locally. (The <C id="etale-cohomology">étale topology</C> is
        somewhere between these two; it is partially designed so that the implicit function theorem
        in this sense always holds, essentially by fiat. But this is not the place to discuss the
        étale topology.)
      </p>

      <p>
        <RunIn>29.2.5. Completion and exactness.</RunIn>
      </p>
      <p>We conclude this section with an interesting and useful statement.</p>

      <Theorem num="29.2.6">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is a Noetherian ring, and{' '}
            <M>{String.raw`I \subset A`}</M> is an ideal. For any{' '}
            <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>, let{' '}
            <M>{String.raw`\widehat{M} = \varprojlim M/I^jM`}</M> be the completion of{' '}
            <M>{String.raw`M`}</M> with respect to <M>{String.raw`I`}</M>.
          </em>
        </p>
        <p>
          <em>
            (a) The completion <M>{String.raw`\widehat{A}`}</M> (of <M>{String.raw`A`}</M> with
            respect to <M>{String.raw`I`}</M>) is <C id="flat-module">flat</C> over{' '}
            <M>{String.raw`A`}</M>.
          </em>
        </p>
        <p>
          <em>
            (b) If <M>{String.raw`M`}</M> is{' '}
            <C id="finitely-generated-module">finitely generated</C>, then the natural map{' '}
            <M>{String.raw`\widehat{A} \otimes_A M \to \widehat{M}`}</M> is an isomorphism.
          </em>
        </p>
        <p>
          <em>
            (c) If <M>{String.raw`0 \to M \to N \to P \to 0`}</M> is a{' '}
            <C id="short-exact-sequence">short exact sequence</C> of finitely generated{' '}
            <M>{String.raw`A`}</M>-modules, then{' '}
            <M>{String.raw`0 \to \widehat{M} \to \widehat{N} \to \widehat{P} \to 0`}</M> is exact.
            (Thus completion preserves exact sequences of finitely generated modules, by
            Exercise 1.6.E.)
          </em>
        </p>
      </Theorem>

      <p>
        We will use (a) in <Ref to="/ch29#s29.3">§29.3</Ref>, and (b) in{' '}
        <Ref to="/ch29#s29.8">§29.8</Ref>.
      </p>

      <Remark num="29.2.7">
        <p>
          Before proving Theorem 29.2.6, we make some remarks. Parts (a) and (b) together clearly
          imply part (c), but we will use (c) to prove (a) and (b). Also, note a delicate distinction
          (which helps me remember the statement): if{' '}
          <M>{String.raw`0 \to M \to N \to P \to 0`}</M> is an exact sequence of{' '}
          <M>{String.raw`A`}</M>-modules, <em>not necessarily finitely generated</em>, then
        </p>
        <EqTag tag="29.2.7.1">{String.raw`0 \to \widehat{A} \otimes_A M \to \widehat{A} \otimes_A N \to \widehat{A} \otimes_A P \to 0`}</EqTag>
        <p>is <em>always</em> exact, but</p>
        <EqTag tag="29.2.7.2">{String.raw`0 \to \widehat{M} \to \widehat{N} \to \widehat{P} \to 0`}</EqTag>
        <p>
          need <em>not</em> be exact — and when it <em>is</em> exact, it is often because the modules
          are finitely generated, and thus (29.2.7.2) is really (29.2.7.1).
        </p>
        <p>
          Caution: completion is not always exact. Consider the exact sequence of{' '}
          <M>{String.raw`k[t]`}</M>-modules
        </p>
        <MD>{String.raw`0 \longrightarrow \oplus_{n=1}^{\infty} k[t] \xrightarrow{\ \times(t,t^2,t^3,\dots)\ } \oplus_{n=1}^{\infty} k[t] \longrightarrow \oplus_{n=1}^{\infty} k[t]/(t^n) \longrightarrow 0.`}</MD>
        <p>
          After completion with respect to the ideal{' '}
          <M>{String.raw`((t,t,t,\dots))`}</M>, the sequence is no longer exact in the middle:{' '}
          <M>{String.raw`(t^2,t^3,t^4,\dots)`}</M> maps to <M>{String.raw`0`}</M>, but is not in the
          image of the completion of the previous term.
        </p>
      </Remark>

      <Expand kind="widget" title="Watch exactness break">
        <p>
          The counterexample is entirely mechanical, and it is worth reading off the columns
          yourself: the element in the middle, its (zero) image on the right, and the unique
          candidate preimage on the left that fails to be finitely supported.
        </p>
        <CompletionNotExactWidget />
      </Expand>

      <StarredProof stars={2}>
        <p>
          The key step is to prove (c), which we do through a series of exercises. Suppose that{' '}
          <M>{String.raw`0 \to M \to N \to P \to 0`}</M> is a short exact sequence of finitely
          generated <M>{String.raw`A`}</M>-modules.
        </p>

        <Exercise num="29.2.G">
          <p>
            Show that <M>{String.raw`\widehat{N} \to \widehat{P}`}</M> is surjective. Hint: consider
            an element of <M>{String.raw`\widehat{P}`}</M> as a sequence{' '}
            <M>{String.raw`(p_j \in P/I^jP)_{j \geq 0}`}</M>, where the image of{' '}
            <M>{String.raw`p_{j+1}`}</M> is <M>{String.raw`p_j`}</M>, cf. Exercise 1.4.B. Build a
            preimage <M>{String.raw`(n_j \in N/I^jN)_{j \geq 0}`}</M> by induction on{' '}
            <M>{String.raw`j`}</M>.
          </p>
        </Exercise>

        <p>
          We now wish to identify{' '}
          <M>{String.raw`\ker(\widehat{N} \to \widehat{P})`}</M> with{' '}
          <M>{String.raw`\widehat{M}`}</M>.
        </p>

        <Exercise num="29.2.H">
          <p>Show that for each <M>{String.raw`j \geq 0`}</M>,</p>
          <EqTag tag="29.2.7.3">{String.raw`0 \to M/(M \cap I^jN) \to N/I^jN \to P/I^jP \to 0`}</EqTag>
          <p>
            is exact. (Possible hint: show that{' '}
            <M>{String.raw`0 \to M \cap I^jN \to M \to N/I^jN \to P/I^jP \to 0`}</M> is exact.)
          </p>
        </Exercise>

        <p>
          The short exact sequences (29.2.7.3) form an inverse system as <M>{String.raw`j`}</M>{' '}
          varies. Its limit is <C id="left-exact">left-exact</C> (because limits always are), but it
          is also right-exact by Exercise 1.6.M, as the “transition maps on the left”{' '}
          <M>{String.raw`M/(M \cap I^{j+1}N) \to M/(M \cap I^jN)`}</M> are clearly surjective. Thus
        </p>
        <EqTag tag="29.2.7.4">{String.raw`0 \to \varprojlim M/(M \cap I^jN) \to \widehat{N} \to \widehat{P} \to 0`}</EqTag>
        <p>
          is exact. To complete the proof of (c), it suffices (by Exercise 29.2.A) to show that the
          sequence of submodules <M>{String.raw`I^jM`}</M> is cofinal with the sequence{' '}
          <M>{String.raw`M \cap I^jN`}</M>, so that the term{' '}
          <M>{String.raw`\varprojlim M/(M \cap I^jN)`}</M> on the left of (29.2.7.4) is naturally
          identified with <M>{String.raw`\widehat{M}`}</M>.
        </p>

        <Exercise num="29.2.I">
          <p>
            Prove this. Hint: clearly <M>{String.raw`I^jM \subset M \cap I^jN`}</M>. By
            Corollary 12.9.4 to the <C id="artin-rees-lemma">Artin-Rees Lemma</C> 12.9.3, for some
            integer <M>{String.raw`s`}</M>,{' '}
            <M>{String.raw`M \cap I^{j+s}N = I^j(M \cap I^sN)`}</M> for all{' '}
            <M>{String.raw`j \geq 0`}</M>, and clearly{' '}
            <M>{String.raw`I^j(M \cap I^sN) \subset I^jM`}</M>.
          </p>
        </Exercise>

        <Expand kind="widget" title="The bounded delay that Artin-Rees supplies">
          <p>
            Everything in the proof of (c) turns on one squeeze. Move <M>{String.raw`s`}</M> and{' '}
            <M>{String.raw`j`}</M> and watch the middle chain stay trapped.
          </p>
          <ArtinReesCofinalWidget />
        </Expand>

        <p>This completes the proof of part (c) of Theorem 29.2.6.</p>
        <p>For part (b), present <M>{String.raw`M`}</M> as</p>
        <EqTag tag="29.2.7.5">{String.raw`A^{\oplus m} \xrightarrow{\ \alpha\ } A^{\oplus n} \longrightarrow M \longrightarrow 0`}</EqTag>
        <p>
          where <M>{String.raw`\alpha`}</M> is an <M>{String.raw`m \times n`}</M> matrix with
          coefficients in <M>{String.raw`A`}</M>. Completion is exact in this case by part (c), and
          clearly commutes with finite direct sums, so
        </p>
        <MD>{String.raw`\widehat{A}^{\oplus m} \longrightarrow \widehat{A}^{\oplus n} \longrightarrow \widehat{M} \longrightarrow 0`}</MD>
        <p>
          is exact. <C id="tensor-product">Tensor product</C> is{' '}
          <C id="right-exact-functor">right-exact</C>, and commutes with direct sums
          (Exercise 1.3.M), so
        </p>
        <MD>{String.raw`\widehat{A}^{\oplus m} \longrightarrow \widehat{A}^{\oplus n} \longrightarrow \widehat{A} \otimes_A M \longrightarrow 0`}</MD>
        <p>
          is exact as well. Notice that the maps from{' '}
          <M>{String.raw`\widehat{A}^{\oplus m}`}</M> to{' '}
          <M>{String.raw`\widehat{A}^{\oplus n}`}</M> in both right-exact sequences are the same;
          they are both <M>{String.raw`\alpha`}</M>. Thus their{' '}
          <C id="cokernel">cokernels</C> are identified, and (b) follows.
        </p>
        <p>
          Finally, to prove (a), we need to extend the ideal-theoretic criterion for{' '}
          <C id="flatness">flatness</C> (Theorem 24.4.1) slightly. Recall (§24.4.2) that it is
          equivalent to the fact that an <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is
          flat if and only if for all ideals <M>{String.raw`I`}</M>, the natural map{' '}
          <M>{String.raw`I \otimes_A M \to M`}</M> is an injection.
        </p>

        <Exercise num="29.2.J" title="STRONGER FORM OF THE IDEAL-THEORETIC CRITERION FOR FLATNESS">
          <p>
            Show that an <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is flat if and only if
            for all <em>finitely generated ideals</em> <M>{String.raw`I`}</M>, the natural map{' '}
            <M>{String.raw`I \otimes_A M \to M`}</M> is an injection. (Hint: if there is a
            counterexample for an ideal <M>{String.raw`J`}</M> that is not finitely generated, use it
            to find another counterexample for an ideal <M>{String.raw`I`}</M> that{' '}
            <em>is</em> finitely generated.)
          </p>
        </Exercise>

        <p>
          By this criterion, to prove (a) it suffices to prove that the multiplication map{' '}
          <M>{String.raw`I \otimes_A \widehat{A} \to \widehat{A}`}</M> is an injection for all
          finitely generated ideals <M>{String.raw`I`}</M>. But by part (b), this is the same showing
          that <M>{String.raw`\widehat{I} \to \widehat{A}`}</M> is an injection; and this follows
          from part (c).
        </p>
      </StarredProof>
    </Section>
  )
}
