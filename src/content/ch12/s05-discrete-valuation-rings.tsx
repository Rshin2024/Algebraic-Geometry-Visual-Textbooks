import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Fig, Definition, Theorem, Proposition, Exercise, Proof,
  Remark, Example, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** v(x) for the three key examples of §12.5.5. */
function ValuationWidget() {
  const [which, setWhich] = useState<'five' | 'order' | 'degree'>('five')
  const [a, setA] = useState(35)
  const [b, setB] = useState(2)
  const [m, setM] = useState(3)
  const [n, setN] = useState(1)

  const v5 = (x: number) => {
    if (x === 0) return Infinity
    let k = 0, y = Math.abs(x)
    while (y % 5 === 0) { y /= 5; k++ }
    return k
  }
  let val = 0, expr = '', ring = '', desc = ''
  if (which === 'five') {
    val = v5(a) - v5(b)
    expr = `${a}/${b}`
    ring = 'ℤ₍₅₎ = { a/b : 5 ∤ b }'
    desc = 'the power of 5 appearing in r'
  } else if (which === 'order') {
    val = m - n
    expr = `xᵐ/xⁿ with m = ${m}, n = ${n}`
    ring = 'k[x]₍ₓ₎ = { f/g : x ∤ g }'
    desc = 'the power of x appearing in f'
  } else {
    val = -(m - n)
    expr = `deg = ${m - n}`
    ring = 'k[1/x]₍₁/ₓ₎ — the germ at ∞'
    desc = 'the negative of the degree'
  }
  return (
    <WidgetFrame
      title="Three discrete valuations"
      onReset={() => { setWhich('five'); setA(35); setB(2); setM(3); setN(1) }}
      caption={
        <>
          A discrete valuation is a surjective homomorphism{' '}
          <M>{String.raw`v \colon K^\times \to \Z`}</M> with{' '}
          <M>{String.raw`v(x+y) \geq \min(v(x),v(y))`}</M>. Its valuation ring{' '}
          <M>{String.raw`\sO_v = 0 \cup \{x : v(x) \geq 0\}`}</M> is exactly the familiar-looking
          dimension 1 Noetherian local ring shown — which is Exercise 12.5.B, and no coincidence at
          all (Theorem 12.5.6).
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'five', label: '(i) 5-adic' },
            { value: 'order', label: '(ii) order at 0' },
            { value: 'degree', label: '(iii) −degree' },
          ]}
        />
      </Row>
      {which === 'five' ? (
        <Row>
          <Slider label={<>numerator</>} value={a} onChange={setA} min={1} max={130} />
          <Slider label={<>denominator</>} value={b} onChange={setB} min={1} max={130} />
        </Row>
      ) : (
        <Row>
          <Stepper label={<>m</>} value={m} onChange={setM} min={0} max={8} />
          <Stepper label={<>n</>} value={n} onChange={setN} min={0} max={8} />
        </Row>
      )}
      <Row>
        <Readout label="element" value={expr} />
        <Readout label="v" value={Number.isFinite(val) ? String(val) : '∞'} />
        <Readout label="in 𝒪ᵥ?" value={val >= 0 ? 'yes' : 'no — it has a pole'} />
        <Readout label="valuation ring" value={ring} />
      </Row>
      <p className="text-[12.5px] text-stone-600">v measures {desc}.</p>
    </WidgetFrame>
  )
}

/** The nested chain A ⊃ m ⊃ m² ⊃ ... with nothing in between (Theorem 12.5.4). */
function IdealChainWidget() {
  const [n, setN] = useState(3)
  const [tryInsert, setTryInsert] = useState(false)
  return (
    <WidgetFrame
      title="There is no room for any other ideal"
      onReset={() => { setN(3); setTryInsert(false) }}
      caption={
        <>
          In a regular local ring of dimension <M>{String.raw`1`}</M> with uniformizer{' '}
          <M>{String.raw`t`}</M>, we have <M>{String.raw`\fm^n = (t^n)`}</M> and each{' '}
          <M>{String.raw`\fm^n/\fm^{n+1}`}</M> is one-dimensional, while{' '}
          <M>{String.raw`\cap \fm^i = (0)`}</M> (Proposition 12.5.2). So the chain is “separated by
          dimension one” with “no room at the end”: any nonzero ideal{' '}
          <M>{String.raw`I`}</M> sits between some <M>{String.raw`\fm^{n+1}`}</M> and{' '}
          <M>{String.raw`\fm^n`}</M>, and Nakayama forces{' '}
          <M>{String.raw`I = \fm^n`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<>show up to mⁿ</>} value={n} onChange={setN} min={1} max={7} />
        <Toggle label="try to insert an ideal I with mⁿ⁺¹ ⊊ I ⊊ mⁿ" value={tryInsert} onChange={setTryInsert} />
      </Row>
      <div className="my-2 space-y-1">
        {Array.from({ length: n + 1 }, (_, i) => (
          <div key={i} className="flex items-center gap-2 text-[12px]">
            <span className="w-16 shrink-0 text-right font-mono text-stone-600">
              {i === 0 ? 'A' : i === 1 ? 'm' : `m^${i}`}
            </span>
            <span className="h-3 rounded bg-violet-500" style={{ width: `${Math.max(8, 240 - i * 32)}px` }} />
            <span className="font-mono text-stone-500">= (t^{i})</span>
          </div>
        ))}
        <div className="flex items-center gap-2 text-[12px]">
          <span className="w-16 shrink-0 text-right font-mono text-stone-600">⋂ mⁱ</span>
          <span className="h-3 w-1 rounded bg-stone-400" />
          <span className="font-mono text-stone-500">= (0)</span>
        </div>
      </div>
      {tryInsert && (
        <p className="rounded bg-rose-50 px-2 py-1 text-[12.5px] text-rose-800">
          Impossible: choose <M>{String.raw`u \in I - \fm^{n+1}`}</M>. Then{' '}
          <M>{String.raw`u`}</M> generates <M>{String.raw`\fm^n/\fm^{n+1}`}</M>, hence by Nakayama
          generates <M>{String.raw`\fm^n`}</M>, so <M>{String.raw`\fm^n \subset I \subset \fm^n`}</M>.
        </p>
      )}
    </WidgetFrame>
  )
}

/** Order of vanishing: zeros and poles of a rational function on A^1. */
function ZerosAndPolesWidget() {
  const [zeroOrder, setZeroOrder] = useState(2)
  const [poleOrder, setPoleOrder] = useState(4)
  const f = (x: number) => (Math.pow(x - 2, zeroOrder) * x) / Math.pow(x - 3, poleOrder)
  return (
    <WidgetFrame
      title="(x − 2)²x/(x − 3)⁴"
      onReset={() => { setZeroOrder(2); setPoleOrder(4) }}
      caption={
        <>
          At the codimension 1 point <M>{String.raw`x = 2`}</M> the local ring{' '}
          <M>{String.raw`\sO_{\A^1_\C, [x-2]}`}</M> is a discrete valuation ring, and{' '}
          <M>{String.raw`v(f)`}</M> is the order of the zero. At{' '}
          <M>{String.raw`x = 3`}</M> the valuation is negative and{' '}
          <M>{String.raw`-v(f)`}</M> is the order of the pole. Exercise 12.5.G says only finitely
          many points can have <M>{String.raw`v(f) \neq 0`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<>order of zero at 2</>} value={zeroOrder} onChange={setZeroOrder} min={0} max={5} />
        <Stepper label={<>order of pole at 3</>} value={poleOrder} onChange={setPoleOrder} min={0} max={5} />
      </Row>
      <Row>
        <Readout label="v at [x−2]" value={zeroOrder} />
        <Readout label="v at [x]" value={1} />
        <Readout label="v at [x−3]" value={-poleOrder} />
      </Row>
      <Plot xDomain={[-1, 5]} yDomain={[-4, 4]} height={230}>
        <Axes grid xLabel="x" yLabel="f" />
        <Curve f={f} samples={900} />
        <Dot x={2} y={0} />
        <Seg from={[3, -4]} to={[3, 4]} stroke="#e11d48" dash="4 3" width={1.2} />
        <Note x={3.1} y={3.2}>pole</Note>
      </Plot>
      <NumberLine
        label={<>Spec ℂ[x]: where f has zeros and poles</>}
        generic={<>(0)</>}
        points={[
          { at: 0.18, label: `[x]  v = 1` },
          { at: 0.46, label: `[x−2]  v = ${zeroOrder}` },
          { at: 0.74, label: `[x−3]  v = ${-poleOrder}` },
        ]}
      />
    </WidgetFrame>
  )
}

/** factorial ⇒ normal ⇒ regular in codimension 1, and the strictness of each. */
function ImplicationsWidget() {
  const [pick, setPick] = useState<'reg' | 'quad' | 'pinch'>('reg')
  const rows = {
    reg: { name: 'a regular local ring', f: true, n: true, r1: true, note: 'everything holds (Fact 12.8.5)' },
    quad: { name: 'k[w,x,y,z]/(wz − xy)', f: false, n: true, r1: true, note: 'normal but not factorial — §12.5.13, Exercise 12.1.E' },
    pinch: { name: 'the pinched plane k[x³, x², xy, y]', f: false, n: false, r1: true, note: 'regular in codimension 1, but not integrally closed — Exercise 12.5.I' },
  }[pick]
  const chip = (ok: boolean) => (ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800')
  return (
    <WidgetFrame
      title="factorial ⟹ normal ⟹ regular in codimension 1"
      onReset={() => setPick('reg')}
      caption={<>Both implications are strict, and §12.5.12 supplies exactly one example for each gap. {rows.note}</>}
    >
      <Row>
        <Choice
          value={pick}
          onChange={setPick}
          options={[
            { value: 'reg', label: 'regular' },
            { value: 'quad', label: 'the quadric cone' },
            { value: 'pinch', label: 'the pinched plane' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="ring" value={rows.name} />
      </Row>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
        {[['factorial', rows.f], ['normal', rows.n], ['regular in codim 1', rows.r1]].map(([l, ok], i) => (
          <span key={i} className="flex items-center gap-2">
            <span className={`rounded px-2 py-0.5 font-medium ${chip(ok as boolean)}`}>{l as string}</span>
            {i < 2 && <span className="text-stone-400">⟹</span>}
          </span>
        ))}
      </div>
    </WidgetFrame>
  )
}

/** Finitely generated modules over a DVR: A^a ⊕ ⊕ A/(t^{r_i}). */
function DVRModuleWidget() {
  const [free, setFree] = useState(2)
  const [tors, setTors] = useState([1, 3])
  const setR = (i: number, v: number) => setTors((t) => t.map((x, j) => (j === i ? v : x)))
  return (
    <WidgetFrame
      title="Every finitely generated module over a DVR"
      onReset={() => { setFree(2); setTors([1, 3]) }}
      caption={
        <>
          A discrete valuation ring is a principal ideal domain, so finitely generated modules are
          finite direct sums of cyclic ones: some copies of <M>{String.raw`A`}</M> and some{' '}
          <M>{String.raw`A/(t^r)`}</M> (Remark 12.5.14). The <M>{String.raw`A/(t^r)`}</M> summands
          are “fat points” of length <M>{String.raw`r`}</M> sitting on the closed point.
        </>
      }
    >
      <Row>
        <Stepper label={<>free rank</>} value={free} onChange={setFree} min={0} max={4} />
        <Stepper label={<>r₁</>} value={tors[0]} onChange={(v) => setR(0, v)} min={0} max={5} />
        <Stepper label={<>r₂</>} value={tors[1]} onChange={(v) => setR(1, v)} min={0} max={5} />
      </Row>
      <Row>
        <Readout
          label="M ≅"
          value={
            [
              free > 0 ? `A^${free}` : '',
              ...tors.filter((r) => r > 0).map((r) => `A/(t^${r})`),
            ].filter(Boolean).join(' ⊕ ') || '0'
          }
        />
        <Readout label="rank" value={free} />
        <Readout label="torsion length" value={tors.reduce((s, r) => s + r, 0)} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S125() {
  return (
    <Section num="12.5" title="Another (co)dimension one miracle: Discrete valuation rings">
      <p>
        The case of (co)dimension <M>{String.raw`1`}</M> is important, because if you understand how
        prime ideals behave that are separated by dimension <M>{String.raw`1`}</M>, then you can use
        induction to prove facts in arbitrary dimension. This is one reason why Krull’s Principal
        Ideal Theorem 11.3.3 is so useful.
      </p>
      <p>
        A dimension <M>{String.raw`1`}</M> Noetherian regular local ring can be thought of as a
        “<C id="germ">germ</C> of a smooth curve” (see Figure 12.4). Two examples to keep in mind are{' '}
        <M>{String.raw`k[x]_{(x)} = \{f(x)/g(x) : x \nmid g(x)\}`}</M> and{' '}
        <M>{String.raw`\Z_{(5)} = \{a/b : 5 \nmid b\}`}</M>. The first example is “geometric” and the
        second is “arithmetic”, but hopefully it is clear that they have something fundamental in
        common.
      </p>

      <Fig id="12.4" />

      <Expand kind="widget" title="Feel the valuation">
        <p>
          A germ of a smooth curve carries exactly one number per function: how many times the
          function vanishes there. Run the three examples of §12.5.5 and watch the same integer come
          out of a geometric and an arithmetic situation.
        </p>
        <ValuationWidget />
      </Expand>

      <p>
        The purpose of this section is to give a long series of equivalent definitions of these
        rings. Before beginning, we quickly sketch these seven definitions. There are a number of
        ways a Noetherian local ring can be “nice”. It can be regular, or a principal ideal domain,
        or a unique factorization domain, or normal. In dimension <M>{String.raw`1`}</M>, these are
        the same. Also equivalent are nice properties of ideals: if <M>{String.raw`\fm`}</M> is
        principal; or if <em>all</em> ideals are either powers of the maximal ideal, or{' '}
        <M>{String.raw`0`}</M>. Finally, the ring can have a{' '}
        <em><C id="discrete-valuation">discrete valuation</C></em>, a measure of “size” of elements
        that behaves particularly well.
      </p>

      <Theorem num="12.5.1">
        <p>
          Suppose <M>{String.raw`(A,\fm)`}</M> is a Noetherian local ring of dimension{' '}
          <M>{String.raw`1`}</M>. Then the following are equivalent.
        </p>
        <p>(a) <M>{String.raw`(A,\fm)`}</M> is regular.</p>
        <p>(b) <M>{String.raw`\fm`}</M> is principal.</p>
      </Theorem>

      <Proof>
        <p>
          Here is why (a) implies (b). If <M>{String.raw`A`}</M> is regular, then{' '}
          <M>{String.raw`\fm/\fm^2`}</M> is one-dimensional. Choose any element{' '}
          <M>{String.raw`t \in \fm - \fm^2`}</M>. Then <M>{String.raw`t`}</M> generates{' '}
          <M>{String.raw`\fm/\fm^2`}</M>, so generates <M>{String.raw`\fm`}</M> by Nakayama’s
          Lemma 7.2.H (<M>{String.raw`\fm`}</M> is finitely generated by the Noetherian hypothesis).
          We call such an element a <strong><C id="uniformizer">uniformizer</C></strong>.
        </p>
        <p>
          Conversely, if <M>{String.raw`\fm`}</M> is generated by one element{' '}
          <M>{String.raw`t`}</M> over <M>{String.raw`A`}</M>, then{' '}
          <M>{String.raw`\fm/\fm^2`}</M> is generated by one element <M>{String.raw`t`}</M> over{' '}
          <M>{String.raw`A/\fm = k`}</M>. Since{' '}
          <M>{String.raw`\dim_k \fm/\fm^2 \geq 1`}</M> by Theorem 12.2.1, we have{' '}
          <M>{String.raw`\dim_k \fm/\fm^2 = 1`}</M>, so <M>{String.raw`(A,\fm)`}</M> is regular.
        </p>
      </Proof>

      <p>
        We will soon use a useful fact, which is geometrically motivated, and is a special case of an
        important result, the <C id="artin-rees-lemma">Artin-Rees Lemma</C> 12.9.3. We will prove it
        in <Ref to="/ch12#s12.9">§12.9</Ref>.
      </p>

      <Proposition num="12.5.2">
        <p>
          If <M>{String.raw`(A,\fm)`}</M> is a Noetherian local ring, then{' '}
          <M>{String.raw`\cap_i \fm^i = 0`}</M>.
        </p>
      </Proposition>

      <p>
        <RunIn>12.5.3.</RunIn> The geometric intuition for this is that any function that is
        analytically zero at a point (vanishes to all orders) actually vanishes in an open
        neighborhood of that point. (Exercise 12.9.B will make this precise.) The geometric intuition
        also suggests an example showing that Noetherianness is necessary: consider the function{' '}
        <M>{String.raw`e^{-1/x^2}`}</M> in the germs of <M>{String.raw`C^\infty`}</M>-functions on{' '}
        <M>{String.raw`\R`}</M> at the origin. (In particular, this implies that the ring of{' '}
        <M>{String.raw`C^\infty`}</M>-functions on <M>{String.raw`\R`}</M>, localized at the origin,
        is not Noetherian!)
      </p>
      <p>It is tempting to argue that</p>
      <EqTag tag="12.5.3.1">{String.raw`\fm(\cap_i \fm^i) = \cap_i \fm^i,`}</EqTag>
      <p>
        and then to use Nakayama’s Lemma 7.2.9 to argue that{' '}
        <M>{String.raw`\cap_i \fm^i = 0`}</M>. Unfortunately, it is not obvious that this first
        equality is true: product does not commute with infinite descending intersections in general.
        (Aside: product also doesn’t commute with finite intersections in general, as for example{' '}
        <M>{String.raw`k[x,y,z]/(xz-yz)`}</M>,{' '}
        <M>{String.raw`(z)((x) \cap (y)) \neq (xz) \cap (yz)`}</M>.) We will establish
        Proposition 12.5.2 in Exercise 12.9.A(b). (We could do it directly right now without too much
        effort.)
      </p>

      <Theorem num="12.5.4">
        <p>
          Suppose <M>{String.raw`(A,\fm)`}</M> is a Noetherian local ring of dimension{' '}
          <M>{String.raw`1`}</M>. Then (a) and (b) are equivalent to:
        </p>
        <p>
          (c) all ideals are of the form <M>{String.raw`\fm^n`}</M> (for{' '}
          <M>{String.raw`n \geq 0`}</M>) or <M>{String.raw`(0)`}</M>.
        </p>
      </Theorem>

      <Proof>
        <p>
          Assume (a): suppose <M>{String.raw`(A,\fm,k)`}</M> is a Noetherian regular local ring of
          dimension <M>{String.raw`1`}</M>. Then I claim that{' '}
          <M>{String.raw`\fm^n \neq \fm^{n+1}`}</M> for any <M>{String.raw`n`}</M>. Otherwise, by
          Nakayama’s Lemma, <M>{String.raw`\fm^n = 0`}</M>, from which{' '}
          <M>{String.raw`t^n = 0`}</M>. But <M>{String.raw`A`}</M> is an integral domain (by
          Theorem 12.2.13), so <M>{String.raw`t = 0`}</M>, from which{' '}
          <M>{String.raw`A = A/\fm`}</M> is a field, which doesn’t have dimension{' '}
          <M>{String.raw`1`}</M>, contradiction.
        </p>
        <p>
          I next claim that <M>{String.raw`\fm^n/\fm^{n+1}`}</M> is dimension{' '}
          <M>{String.raw`1`}</M>. Reason: <M>{String.raw`\fm^n = (t^n)`}</M>. So{' '}
          <M>{String.raw`\fm^n`}</M> is generated as an a <M>{String.raw`A`}</M>-module by one
          element, and <M>{String.raw`\fm^n/(\fm\fm^n)`}</M> is generated as a{' '}
          <M>{String.raw`(A/\fm = k)`}</M>-module by <M>{String.raw`1`}</M> element (nonzero by the
          previous paragraph), so it is a one-dimensional vector space.
        </p>
        <p>
          So we have a chain of ideals{' '}
          <M>{String.raw`A \supset \fm \supset \fm^2 \supset \fm^3 \supset \cdots`}</M> with{' '}
          <M>{String.raw`\cap \fm^i = (0)`}</M> (Proposition 12.5.2). We want to say that there is no
          room for any ideal besides these, because each pair is “separated by dimension{' '}
          <M>{String.raw`1`}</M>”, and there is “no room at the end”. Proof: suppose{' '}
          <M>{String.raw`I \subset A`}</M> is an ideal. If <M>{String.raw`I \neq (0)`}</M>, then there
          is some <M>{String.raw`n`}</M> such that <M>{String.raw`I \subset \fm^n`}</M> but{' '}
          <M>{String.raw`I \not\subset \fm^{n+1}`}</M>. Choose some{' '}
          <M>{String.raw`u \in I - \fm^{n+1}`}</M>. Then <M>{String.raw`(u) \subset I`}</M>. But{' '}
          <M>{String.raw`u`}</M> generates <M>{String.raw`\fm^n/\fm^{n+1}`}</M>, hence by Nakayama it
          generates <M>{String.raw`\fm^n`}</M>, so we have{' '}
          <M>{String.raw`\fm^n \subset I \subset \fm^n`}</M>, so we are done: (c) holds.
        </p>
        <p>
          We now show that (c) implies (a). Assume (a) does not hold: suppose we have a dimension{' '}
          <M>{String.raw`1`}</M> Noetherian local integral domain that is not regular, so{' '}
          <M>{String.raw`\fm/\fm^2`}</M> has dimension at least <M>{String.raw`2`}</M>. Choose any{' '}
          <M>{String.raw`u \in \fm - \fm^2`}</M>. Then <M>{String.raw`(u,\fm^2)`}</M> is an ideal, but{' '}
          <M>{String.raw`\fm^2 \subsetneq (u,\fm^2) \subsetneq \fm`}</M>.
        </p>
      </Proof>

      <Expand kind="widget" title="The ladder of ideals, with no rungs missing">
        <p>
          The proof of Theorem 12.5.4 is a single geometric picture: a ladder{' '}
          <M>{String.raw`A \supset \fm \supset \fm^2 \supset \cdots`}</M> whose rungs are one
          dimension apart and whose bottom is <M>{String.raw`0`}</M>. Try to slip an extra ideal in
          between two rungs.
        </p>
        <IdealChainWidget />
      </Expand>

      <Exercise num="12.5.A" title="easy">
        <p>
          Suppose <M>{String.raw`(A,\fm)`}</M> is a Noetherian dimension <M>{String.raw`1`}</M> local
          ring. Show that (a)–(c) above are equivalent to:
        </p>
        <p>(d) <M>{String.raw`A`}</M> is a principal ideal domain.</p>
      </Exercise>

      <p>
        <RunIn>12.5.5. Discrete valuation rings.</RunIn> We next define the notion of a discrete
        valuation ring. Suppose <M>{String.raw`K`}</M> is a field. A{' '}
        <strong>discrete valuation</strong> on <M>{String.raw`K`}</M> is a surjective homomorphism{' '}
        <M>{String.raw`v \colon K^\times \to \Z`}</M> (in particular,{' '}
        <M>{String.raw`v(xy) = v(x) + v(y)`}</M>) satisfying
      </p>
      <MD>{String.raw`v(x+y) \geq \min(v(x), v(y))`}</MD>
      <p>
        except if <M>{String.raw`x + y = 0`}</M> (in which case the left side is undefined). (Such a
        valuation is called <em>non-archimedean</em>, although we will not use that term.) It is
        often convenient to say <M>{String.raw`v(0) = \infty`}</M>. More generally, a{' '}
        <strong><C id="valuation">valuation</C></strong> is a surjective homomorphism{' '}
        <M>{String.raw`v : K^\times \to G`}</M> to a totally ordered abelian group{' '}
        <M>{String.raw`G`}</M>, although this isn’t so important to us.
      </p>
      <p>Here are three key examples.</p>
      <p>
        (i) <em>(the <M>{String.raw`5`}</M>-adic valuation)</em>{' '}
        <M>{String.raw`K = \Q`}</M>, <M>{String.raw`v(r)`}</M> is the “power of{' '}
        <M>{String.raw`5`}</M> appearing in <M>{String.raw`r`}</M>”, e.g.,{' '}
        <M>{String.raw`v(35/2) = 1`}</M>, <M>{String.raw`v(27/125) = -3`}</M>.
      </p>
      <p>
        (ii) <M>{String.raw`K = k(x)`}</M>, <M>{String.raw`v(f)`}</M> is the “power of{' '}
        <M>{String.raw`x`}</M> appearing in <M>{String.raw`f`}</M>.”
      </p>
      <p>
        (iii) <M>{String.raw`K = k(x)`}</M>, <M>{String.raw`v(f)`}</M> is the negative of the degree.
        This is really the same as (ii), with <M>{String.raw`x`}</M> replaced by{' '}
        <M>{String.raw`1/x`}</M>.
      </p>
      <p>
        Then <M>{String.raw`0 \cup \{x \in K^\times : v(x) \geq 0\}`}</M> is a ring, which we denote{' '}
        <M>{String.raw`\sO_v`}</M>. It is called the <strong>valuation ring</strong> of{' '}
        <M>{String.raw`v`}</M>. (Not every valuation is discrete. Consider the ring of{' '}
        <em><C id="puiseux-series">Puiseux series</C></em> over a field <M>{String.raw`k`}</M>,{' '}
        <M>{String.raw`K = \cup_{n \geq 1} k((x^{1/n}))`}</M>, with{' '}
        <M>{String.raw`v \colon K^\times \to \Q`}</M> given by{' '}
        <M>{String.raw`v(x^q) = q`}</M>.)
      </p>

      <Exercise num="12.5.B">
        <p>
          Describe the valuation rings in the three examples (i)–(iii) above. (You will notice that
          they are familiar-looking dimension <M>{String.raw`1`}</M> Noetherian local rings. What a
          coincidence!)
        </p>
      </Exercise>

      <Exercise num="12.5.C">
        <p>
          Show that <M>{String.raw`\{0\} \cup \{x \in K^\times : v(x) > 0\}`}</M> is the unique
          maximal ideal of the valuation ring. (Hint: show that everything in the complement is
          invertible.) Thus the valuation ring is a local ring.
        </p>
      </Exercise>

      <p>
        An integral domain <M>{String.raw`A`}</M> is called a{' '}
        <strong>discrete valuation ring</strong> (or <strong>DVR</strong>) if there exists a discrete
        valuation <M>{String.raw`v`}</M> on its{' '}
        <C id="fraction-field">fraction field</C> <M>{String.raw`K = K(A)`}</M> for which{' '}
        <M>{String.raw`\sO_v = A`}</M>. Similarly, <M>{String.raw`A`}</M> is a{' '}
        <strong>valuation ring</strong> if there exists a valuation <M>{String.raw`v`}</M> on{' '}
        <M>{String.raw`K`}</M> for which <M>{String.raw`\sO_v = A`}</M>.
      </p>
      <p>
        Now if <M>{String.raw`A`}</M> is a Noetherian regular local ring of dimension{' '}
        <M>{String.raw`1`}</M>, and <M>{String.raw`t`}</M> is a uniformizer (a generator of{' '}
        <M>{String.raw`\fm`}</M> as an ideal, or equivalently of <M>{String.raw`\fm/\fm^2`}</M> as a{' '}
        <M>{String.raw`k`}</M>-vector space) then any nonzero element <M>{String.raw`r`}</M> of{' '}
        <M>{String.raw`A`}</M> lies in some <M>{String.raw`\fm^n - \fm^{n+1}`}</M>, so{' '}
        <M>{String.raw`r = t^n u`}</M> where <M>{String.raw`u`}</M> is invertible (as{' '}
        <M>{String.raw`t^n`}</M> generates <M>{String.raw`\fm^n`}</M> by Nakayama, and so does{' '}
        <M>{String.raw`r`}</M>), so <M>{String.raw`K(A) = A_t = A[1/t]`}</M>. So{' '}
        <em>any element of <M>{String.raw`K(A)^\times`}</M> can be written uniquely as{' '}
        <M>{String.raw`ut^n`}</M></em> where <M>{String.raw`u`}</M> is invertible and{' '}
        <M>{String.raw`n \in \Z`}</M>. Thus we can define a valuation <M>{String.raw`v`}</M> by{' '}
        <M>{String.raw`v(ut^n) = n`}</M>.
      </p>

      <Exercise num="12.5.D">
        <p>Show that <M>{String.raw`v`}</M> is a discrete valuation.</p>
      </Exercise>

      <Exercise num="12.5.E">
        <p>
          Conversely, suppose <M>{String.raw`(A,\fm)`}</M> is a discrete valuation ring. Show that{' '}
          <M>{String.raw`(A,\fm)`}</M> is a Noetherian regular local ring of dimension{' '}
          <M>{String.raw`1`}</M>. (Hint: Show that the ideals are all of the form{' '}
          <M>{String.raw`(0)`}</M> or <M>{String.raw`I_n = \{r \in A : v(r) \geq n\}`}</M>, and{' '}
          <M>{String.raw`(0)`}</M> and <M>{String.raw`I_1`}</M> are the only prime ideals. Thus we
          have Noetherianness, and dimension <M>{String.raw`1`}</M>. Show that{' '}
          <M>{String.raw`I_1/I_2`}</M> is generated by the image of any element of{' '}
          <M>{String.raw`I_1 - I_2`}</M>.)
        </p>
      </Exercise>

      <p>Hence we have proved:</p>

      <Theorem num="12.5.6">
        <p>
          An integral domain <M>{String.raw`A`}</M> is a Noetherian local ring of dimension{' '}
          <M>{String.raw`1`}</M> satisfying (a)–(d) if and only if
        </p>
        <p>(e) <M>{String.raw`A`}</M> is a discrete valuation ring.</p>
      </Theorem>

      <Exercise num="12.5.F">
        <p>
          Show that there is only one discrete valuation on a discrete valuation ring.
        </p>
      </Exercise>

      <Definition num="12.5.7">
        <p>
          Thus any Noetherian regular local ring of dimension <M>{String.raw`1`}</M> comes with a
          unique valuation on its fraction field. If the valuation of an element is{' '}
          <M>{String.raw`n > 0`}</M>, we say that the element has a{' '}
          <strong>zero of order <M>{String.raw`n`}</M></strong>. If the valuation is{' '}
          <M>{String.raw`-n < 0`}</M>, we say that the element has a{' '}
          <strong>pole of order <M>{String.raw`n`}</M></strong>. We will come back to this shortly,
          after dealing with (f) and (g).
        </p>
      </Definition>

      <Theorem num="12.5.8">
        <p>
          Suppose <M>{String.raw`(A,\fm)`}</M> is a Noetherian local ring of dimension{' '}
          <M>{String.raw`1`}</M>. Then (a)–(e) are equivalent to:
        </p>
        <p>(f) <M>{String.raw`A`}</M> is a unique factorization domain, and</p>
        <p>
          (g) <M>{String.raw`A`}</M> is an integral domain, integrally closed in its fraction field{' '}
          <M>{String.raw`K = K(A)`}</M>.
        </p>
      </Theorem>

      <Proof>
        <p>
          (a)–(e) clearly imply (f), because we have the following stupid unique factorization: each
          nonzero element of <M>{String.raw`A`}</M> can be written uniquely as{' '}
          <M>{String.raw`ut^n`}</M> where <M>{String.raw`n \in \Z^{\geq 0}`}</M> and{' '}
          <M>{String.raw`u`}</M> is invertible.
        </p>
        <p>
          Now (f) implies (g), because unique factorization domains are integrally closed in their
          fraction fields (Exercise 5.4.F).
        </p>
        <p>
          It remains to check that (g) implies (a)–(e). We will show that (g) implies (b).
        </p>
        <p>
          Suppose <M>{String.raw`(A,\fm)`}</M> is a Noetherian local integral domain of dimension{' '}
          <M>{String.raw`1`}</M>, integrally closed in its fraction field{' '}
          <M>{String.raw`K = K(A)`}</M>. Choose any nonzero <M>{String.raw`r \in \fm`}</M>. Then{' '}
          <M>{String.raw`S = A/(r)`}</M> is a Noetherian local ring of dimension{' '}
          <M>{String.raw`0`}</M> — its only prime is the image of <M>{String.raw`\fm`}</M>, which we
          denote <M>{String.raw`\fn`}</M> to avoid confusion. Then <M>{String.raw`\fn`}</M> is
          finitely generated, and each generator is nilpotent (the intersection of all the prime
          ideals in any ring are the nilpotents, Theorem 3.2.12). Then{' '}
          <M>{String.raw`\fn^N = 0`}</M>, where <M>{String.raw`N`}</M> is sufficiently large. Hence
          there is some <M>{String.raw`n`}</M> such that <M>{String.raw`\fn^n = 0`}</M> but{' '}
          <M>{String.raw`\fn^{n-1} \neq 0`}</M>.
        </p>
        <p>
          Now comes the crux of the argument. Thus in <M>{String.raw`A`}</M>,{' '}
          <M>{String.raw`\fm^n \subset (r)`}</M> but{' '}
          <M>{String.raw`\fm^{n-1} \not\subset (r)`}</M>. Choose{' '}
          <M>{String.raw`s \in \fm^{n-1} - (r)`}</M>. Consider{' '}
          <M>{String.raw`s/r \in K(A)`}</M>. As <M>{String.raw`s \notin (r)`}</M>,{' '}
          <M>{String.raw`s/r \notin A`}</M>, so as <M>{String.raw`A`}</M> is integrally closed,{' '}
          <M>{String.raw`s/r`}</M> is not integral over <M>{String.raw`A`}</M>.
        </p>
        <p>
          Now (inside <M>{String.raw`K(A)`}</M>){' '}
          <M>{String.raw`\tfrac{s}{r}\fm \not\subset \fm`}</M> (or else{' '}
          <M>{String.raw`\tfrac{s}{r}\fm \subset \fm`}</M> would imply that{' '}
          <M>{String.raw`\fm`}</M> is a faithful{' '}
          <M>{String.raw`A[\tfrac{s}{r}]`}</M>-module, contradicting Exercise 7.2.I). But{' '}
          <M>{String.raw`s\fm \subset \fm^n \subset rA`}</M>, so{' '}
          <M>{String.raw`\tfrac{s}{r}\fm \subset A`}</M>. Thus{' '}
          <M>{String.raw`\tfrac{s}{r}\fm = A`}</M>, from which{' '}
          <M>{String.raw`\fm = \tfrac{r}{s}A`}</M>, so <M>{String.raw`\fm`}</M> is principal.
        </p>
      </Proof>

      <p>
        <RunIn>12.5.9. Geometry of normal Noetherian schemes.</RunIn> We can finally make precise
        (and generalize) the fact that the function{' '}
        <M>{String.raw`(x-2)^2x/(x-3)^4`}</M> on <M>{String.raw`\A^1_\C`}</M> has a double zero at{' '}
        <M>{String.raw`x = 2`}</M> and a quadruple pole at <M>{String.raw`x = 3`}</M>. Furthermore,
        we can say that <M>{String.raw`75/34`}</M> has a double zero at <M>{String.raw`5`}</M>, and a
        single pole at <M>{String.raw`2`}</M>. (What are the zeros and poles of{' '}
        <M>{String.raw`x^3(x+y)/(x^2+xy)^3`}</M> on <M>{String.raw`\A^2`}</M>?) Suppose{' '}
        <M>{String.raw`X`}</M> is a locally Noetherian scheme. Then for any regular codimension{' '}
        <M>{String.raw`1`}</M> point <M>{String.raw`p`}</M> (i.e., any point{' '}
        <M>{String.raw`p`}</M> where <M>{String.raw`\sO_{X,p}`}</M> is a regular local ring of
        dimension <M>{String.raw`1`}</M>), we have a discrete valuation <M>{String.raw`v`}</M>. If{' '}
        <M>{String.raw`f`}</M> is any nonzero element of the fraction field of{' '}
        <M>{String.raw`\sO_{X,p}`}</M> (e.g., if <M>{String.raw`X`}</M> is integral, and{' '}
        <M>{String.raw`f`}</M> is a nonzero element of the{' '}
        <C id="function-field">function field</C> of <M>{String.raw`X`}</M>), then if{' '}
        <M>{String.raw`v(f) > 0`}</M>, we say that the element has a{' '}
        <strong>zero of order <M>{String.raw`v(f)`}</M></strong> at <M>{String.raw`p`}</M>, and if{' '}
        <M>{String.raw`v(f) < 0`}</M>, we say that the element has a{' '}
        <strong>pole of order <M>{String.raw`-v(f)`}</M></strong> at <M>{String.raw`p`}</M>. (We are
        not yet allowed to discuss order of vanishing at a point that is not regular and codimension{' '}
        <M>{String.raw`1`}</M>. One can make a definition, but it doesn’t behave as well as it does
        when have you have a discrete valuation.)
      </p>

      <Expand kind="widget" title="Zeros and poles, counted by the valuation">
        <p>
          Once every codimension one point carries a discrete valuation, “order of vanishing” becomes
          an honest integer-valued function on the points of the scheme — and it is zero at all but
          finitely many of them.
        </p>
        <ZerosAndPolesWidget />
      </Expand>

      <Exercise num="12.5.G" title="finiteness of zeros and poles on Noetherian schemes">
        <p>
          Suppose <M>{String.raw`X`}</M> is an integral Noetherian scheme, and{' '}
          <M>{String.raw`f \in K(X)^\times`}</M> is a nonzero element of its function field. Show
          that <M>{String.raw`f`}</M> has a finite number of zeros and poles. (Hint: reduce to{' '}
          <M>{String.raw`X = \Spec A`}</M>. If <M>{String.raw`f = f_1/f_2`}</M>, where{' '}
          <M>{String.raw`f_i \in A`}</M>, prove the result for <M>{String.raw`f_i`}</M>.)
        </p>
      </Exercise>

      <p>
        Suppose <M>{String.raw`A`}</M> is a Noetherian integrally closed domain. Then it is{' '}
        <strong>regular in codimension <M>{String.raw`1`}</M></strong> (translation: its points of
        codimension at most <M>{String.raw`1`}</M> are regular). If <M>{String.raw`A`}</M> is
        dimension <M>{String.raw`1`}</M>, then obviously <M>{String.raw`A`}</M> is regular.
      </p>

      <Exercise num="12.5.H">
        <p>
          If <M>{String.raw`f`}</M> is a nonzero rational function on a locally Noetherian normal
          scheme, and <M>{String.raw`f`}</M> has no poles, show that <M>{String.raw`f`}</M> is
          regular. (Hint: <C id="algebraic-hartogs-lemma">Algebraic Hartogs’s Lemma</C> 11.3.11.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.5.10.</RunIn> For example (cf. Exercise 12.3.M),{' '}
        <M>{String.raw`\Spec \Z[i]`}</M> is regular, because it is dimension{' '}
        <M>{String.raw`1`}</M>, and <M>{String.raw`\Z[i]`}</M> is a unique factorization domain.
        Hence <M>{String.raw`\Z[i]`}</M> is normal, so all its closed (codimension{' '}
        <M>{String.raw`1`}</M>) points are regular. Its <C id="generic-point">generic point</C> is
        also regular, as <M>{String.raw`\Z[i]`}</M> is an integral domain.
      </p>

      <Remark num="12.5.11">
        <p>
          A (Noetherian) scheme can be singular in codimension <M>{String.raw`2`}</M> and still be
          normal. For example, you have shown that the cone <M>{String.raw`x^2+y^2=z^2`}</M> in{' '}
          <M>{String.raw`\A^3`}</M> in characteristic not <M>{String.raw`2`}</M> is normal
          (Exercise 5.4.I(b)), but it is singular at the origin (the Zariski tangent space is visibly
          three-dimensional).
        </p>
        <p>
          But singularities of normal schemes are not so bad in some ways: we have Algebraic
          Hartogs’s Lemma 11.3.11 for Noetherian normal schemes, which states that you can extend
          functions over codimension <M>{String.raw`2`}</M> sets.
        </p>
      </Remark>

      <Remark num="12.5.12">
        <p>We know that for Noetherian rings we have implications</p>
        <MD>{String.raw`\text{unique factorization domain} \implies \text{integrally closed} \implies \text{regular in codimension 1.}`}</MD>
        <p>Hence for locally Noetherian schemes, we have similar implications:</p>
        <MD>{String.raw`\text{factorial} \implies \text{normal} \implies \text{regular in codimension 1.}`}</MD>
        <p>Here are two examples to show you that these inclusions are strict.</p>
      </Remark>

      <Exercise num="12.5.I" title="the pinched plane">
        <p>
          Let <M>{String.raw`A`}</M> be the subring{' '}
          <M>{String.raw`k[x^3, x^2, xy, y]`}</M> of <M>{String.raw`k[x,y]`}</M>. (Informally, we
          allow all polynomials that don’t include a nonzero multiple of the monomial{' '}
          <M>{String.raw`x`}</M>.) Show that{' '}
          <M>{String.raw`\Spec k[x,y] \to \Spec A`}</M> is a normalization. Show that{' '}
          <M>{String.raw`A`}</M> is not integrally closed. Show that <M>{String.raw`\Spec A`}</M> is
          regular in codimension <M>{String.raw`1`}</M>. (Hint for the last part: show it is
          dimension <M>{String.raw`2`}</M>, and when you throw out the origin you get something
          regular, by inverting <M>{String.raw`x^2`}</M> and <M>{String.raw`y`}</M> respectively, and
          considering <M>{String.raw`A_{x^2}`}</M> and <M>{String.raw`A_y`}</M>.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.5.13. Example (the quadric once again).</RunIn> Suppose{' '}
        <M>{String.raw`k`}</M> is algebraically closed of characteristic not{' '}
        <M>{String.raw`2`}</M>. Then <M>{String.raw`k[w,x,y,z]/(wz-xy)`}</M> is integrally closed,
        but not a unique factorization domain, see Exercise 5.4.L (and Exercise 12.1.E).
      </p>

      <Expand kind="widget" title="Where each implication breaks">
        <p>
          Two arrows, two counterexamples. Flip between them and watch exactly one badge turn red at
          a time.
        </p>
        <ImplicationsWidget />
      </Expand>

      <p>
        <RunIn>12.5.14. Important remark: Finitely generated modules over a discrete valuation
        ring.</RunIn> We record a useful fact for future reference. Recall that finitely generated
        modules over a principal ideal domain are finite direct sums of cyclic modules (see for
        example <Cite k="DF" at="§12.1, Thm. 5" />). Hence any finitely generated module over a
        discrete valuation ring <M>{String.raw`A`}</M> with uniformizer <M>{String.raw`t`}</M> is a
        finite direct sum of terms <M>{String.raw`A`}</M> and <M>{String.raw`A/(t^r)`}</M> (for
        various <M>{String.raw`r`}</M>). See Proposition 13.7.3 for an immediate consequence.
      </p>

      <Expand kind="widget" title="Build a module over a DVR">
        <p>
          The classification is so rigid that you can dial the whole module up out of two integers
          and a list. Everything about coherent sheaves on a curve near a point is controlled by this
          list.
        </p>
        <DVRModuleWidget />
      </Expand>

      <p>
        <RunIn>12.5.15. Aside: Dedekind domains.</RunIn> A{' '}
        <strong><C id="dedekind-domain">Dedekind domain</C></strong> is a Noetherian integral domain
        of dimension at most one that is normal (integrally closed in its fraction field). The
        localization of a Dedekind domain at any prime but <M>{String.raw`(0)`}</M> (i.e., a
        codimension one prime) is hence a discrete valuation ring. This is an important notion, but
        we won’t use it much. Rings of integers of number fields are examples, see{' '}
        <Ref to="/ch09#s9.7">§9.7.1</Ref>. In particular, if <M>{String.raw`n`}</M> is a square-free
        integer congruent to <M>{String.raw`3 \pmod 4`}</M>, then{' '}
        <M>{String.raw`\Z[\sqrt{n}]`}</M> is a Dedekind domain, by Exercise 5.4.I(a). If you wish you
        can prove <em>unique factorization of ideals in a Dedekind domain</em>: any nonzero ideal in
        a Dedekind domain can be uniquely factored into prime ideals.
      </p>
    </Section>
  )
}
