import { useState } from 'react'
import {
  M, MD, EqTag, Section, Aside, Example, Exercise, Proposition, Proof, Definition,
  C, Expand, Fig, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Stepper,
  Plot, Axes, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** §4.4.1: `A_x ∩ A_y = A` inside `k(x, y)`. */
function PlaneMinusOrigin() {
  const [a, setA] = useState(-2)
  const [b, setB] = useState(1)
  const inAx = b >= 0
  const inAy = a >= 0
  const inA = a >= 0 && b >= 0
  const mono = `x^{${a}}y^{${b}}`

  return (
    <WidgetFrame
      title="Gluing functions across D(x) ∪ D(y)"
      onReset={() => { setA(-2); setB(1) }}
      caption={
        <>
          A Laurent monomial lives on <M>{String.raw`D(x)`}</M> exactly when its{' '}
          <M>{String.raw`y`}</M>-exponent is <M>{String.raw`\ge 0`}</M>, and on{' '}
          <M>{String.raw`D(y)`}</M> exactly when its <M>{String.raw`x`}</M>-exponent is. To be a
          section on <M>{String.raw`U=D(x)\cup D(y)`}</M> it must be both — that is, a polynomial.
          Every negative exponent you dial in gets rejected by one side or the other, which is
          exactly <M>{String.raw`A_x\cap A_y=A`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<>exponent of <M>{String.raw`x`}</M></>} value={a} onChange={setA} min={-4} max={4} />
        <Slider label={<>exponent of <M>{String.raw`y`}</M></>} value={b} onChange={setB} min={-4} max={4} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.8, 1.8]} height={190}>
        <Axes ticks={false} />
        <Seg from={[0, -1.8]} to={[0, 1.8]} stroke={inAx ? '#a8a29e' : '#e11d48'} width={2} />
        <Seg from={[-2.4, 0]} to={[2.4, 0]} stroke={inAy ? '#a8a29e' : '#e11d48'} width={2} />
        <Dot x={0} y={0} r={5} hollow fill="#78716c" />
        <Note x={0.14} y={0.2}>origin removed</Note>
        <Note x={-2.3} y={1.5}>{inA ? 'a section on all of U' : 'blows up on the red locus'}</Note>
      </Plot>
      <Row>
        <Readout label="the monomial" value={<M>{mono}</M>} />
        <Readout label={<M>{String.raw`\in A_x=k[x,y,1/x]?`}</M>} value={inAx ? 'yes' : 'no'} />
        <Readout label={<M>{String.raw`\in A_y=k[x,y,1/y]?`}</M>} value={inAy ? 'yes' : 'no'} />
        <Readout label={<M>{String.raw`\in\Gamma(U,\sO)?`}</M>} value={inA ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 4.6: the affine line with doubled origin, and why no two opens separate the origins. */
function DoubledOrigin() {
  const [eps100, setEps100] = useState(80)
  const [separate, setSeparate] = useState(false)
  const eps = eps100 / 100

  return (
    <WidgetFrame
      title="The affine line with doubled origin"
      onReset={() => { setEps100(80); setSeparate(false) }}
      caption={
        <>
          Two copies of <M>{String.raw`\A^1`}</M> agreeing away from the origin. Every open set
          containing the upper origin contains all but finitely many points of the line, and the same
          is true of the lower one — so the two origins can never be separated. That is the failure
          the notion of <em>separatedness</em> will outlaw.
        </>
      }
    >
      <Row>
        <Slider
          label={<>a point at <M>{String.raw`t=\varepsilon`}</M></>}
          value={eps100}
          onChange={setEps100}
          min={2}
          max={200}
          format={(v) => (v / 100).toFixed(2)}
        />
        <Toggle label="try to separate the two origins" value={separate} onChange={setSeparate} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1, 1]} height={160}>
        <Seg from={[-2.2, 0]} to={[2.2, 0]} stroke="#44403c" width={1.4} />
        {separate && (
          <>
            <Seg from={[-1.05, 0.42]} to={[1.05, 0.42]} stroke="#7c3aed" width={7} />
            <Seg from={[-1.05, -0.42]} to={[1.05, -0.42]} stroke="#0f766e" width={7} />
            <Note x={1.15} y={0.38} fill="#6d28d9">open around origin ①</Note>
            <Note x={1.15} y={-0.48} fill="#0f766e">open around origin ②</Note>
          </>
        )}
        <Dot x={0} y={0.16} r={4} fill="#6d28d9" />
        <Dot x={0} y={-0.16} r={4} fill="#0f766e" />
        <Note x={-2.3} y={0.3}>origin ①</Note>
        <Note x={-2.3} y={-0.45}>origin ②</Note>
        <Dot x={eps} y={0} r={3.4} />
        <Note x={eps + 0.08} y={-0.34}>ε</Note>
      </Plot>
      <Row>
        <Readout label="ε lies in chart X = Spec k[t]" value="yes" />
        <Readout label="ε lies in chart Y = Spec k[u]" value={eps !== 0 ? 'yes — same point' : '—'} />
        <Readout
          label="do the two open sets meet?"
          value={separate ? 'yes, in every point 0 < |t| < 1' : '—'}
        />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 4.7: gluing by `t ↔ 1/u` produces the projective line. */
function ProjectiveLineGluing() {
  const [a100, setA100] = useState(50)
  const a = a100 / 100
  const u = a === 0 ? null : 1 / a
  const theta = 2 * Math.atan(a)

  return (
    <WidgetFrame
      title="t ↔ 1/u : the projective line"
      onReset={() => setA100(50)}
      caption={
        <>
          Slide <M>{String.raw`a`}</M> out towards <M>{String.raw`\pm\infty`}</M> on the{' '}
          <M>{String.raw`t`}</M>-line and its partner <M>{String.raw`1/a`}</M> slides in towards the
          origin of the <M>{String.raw`u`}</M>-line. The one point the{' '}
          <M>{String.raw`t`}</M>-chart never reaches — <M>{String.raw`u=0`}</M> — is the point at
          infinity, and <M>{String.raw`\P^1`}</M> closes up into the circle of Figure 4.7. Compare
          the doubled origin, where the gluing was <M>{String.raw`t\leftrightarrow u`}</M>, and the
          missing point was duplicated rather than added.
        </>
      }
    >
      <Row>
        <Slider
          label={<M>{String.raw`a`}</M>}
          value={a100}
          onChange={setA100}
          min={-400}
          max={400}
          format={(v) => (v / 100).toFixed(2)}
        />
      </Row>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-1.3, 1.3]} height={230}>
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#44403c" />
        <Dot x={Math.cos(theta)} y={Math.sin(theta)} r={5} fill="#7c3aed" />
        <Dot x={-1} y={0} r={4} hollow fill="#0f766e" />
        <Note x={-1.45} y={0.12} fill="#0f766e">u = 0</Note>
        <Note x={1.02} y={0.1}>t = 0</Note>
        <Note x={-1.45} y={1.05}>the t-chart misses only u = 0</Note>
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`\text{on the }t\text{-line}`}</M>} value={a.toFixed(2)} />
        <Readout
          label={<M>{String.raw`\text{on the }u\text{-line}`}</M>}
          value={u == null ? 'not in this chart' : u.toFixed(3)}
        />
        <Readout label="homogeneous coordinates" value={`[${a.toFixed(2)}, 1]`} />
      </Row>
    </WidgetFrame>
  )
}

/** §4.4.9: the `n + 1` standard charts on `P^n` and the transition maps between them. */
function ProjectiveCharts() {
  const [n, setN] = useState(2)
  const [coords, setCoords] = useState<number[]>([1, 2, 3, 4])
  const set = (k: number, v: number) =>
    setCoords((c) => c.map((x, i) => (i === k ? v : x)))
  const a = coords.slice(0, n + 1)

  return (
    <WidgetFrame
      title="The charts U_i of Pⁿ"
      onReset={() => { setN(2); setCoords([1, 2, 3, 4]) }}
      caption={
        <>
          The <M>{String.raw`i`}</M>th chart is{' '}
          <M>{String.raw`\Spec k[x_{0/i},\dots,x_{n/i}]/(x_{i/i}-1)`}</M>: you have divided every
          coordinate by <M>{String.raw`x_i`}</M>, which is legal exactly where{' '}
          <M>{String.raw`x_i\neq 0`}</M>. The transition{' '}
          <M>{String.raw`x_{k/i}=x_{k/j}/x_{i/j}`}</M> is nothing but dividing again — and that is
          the whole content of Exercise 4.4.D.
        </>
      }
    >
      <Row>
        <Stepper label="n" value={n} onChange={setN} min={1} max={3} />
      </Row>
      <Row>
        {Array.from({ length: n + 1 }, (_, k) => (
          <Slider
            key={k}
            label={<M>{String.raw`a_{${k}}`}</M>}
            value={coords[k]}
            onChange={(v) => set(k, v)}
            min={-4}
            max={4}
          />
        ))}
      </Row>
      <div className="overflow-x-auto">
        <table className="w-full text-[12.5px]">
          <thead>
            <tr className="text-stone-500">
              <th className="py-1 text-left font-normal">chart</th>
              <th className="py-1 text-left font-normal">contains the point?</th>
              <th className="py-1 text-left font-normal">affine coordinates there</th>
            </tr>
          </thead>
          <tbody>
            {a.map((ai, i) => (
              <tr key={i} className="border-t border-stone-200">
                <td className="py-1 pr-2 font-mono">U{i}</td>
                <td className="py-1 pr-2">{ai !== 0 ? 'yes' : 'no — x_i vanishes'}</td>
                <td className="py-1 font-mono">
                  {ai !== 0
                    ? a.map((ak, k) => (k === i ? null : `x_{${k}/${i}} = ${(ak / ai).toFixed(2)}`))
                        .filter(Boolean)
                        .join(',  ')
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Row>
        <Readout label="homogeneous coordinates" value={`[${a.join(', ')}]`} />
        <Readout label="charts covering it" value={a.filter((v) => v !== 0).length} />
        <Readout label="all zero?" value={a.every((v) => v === 0) ? 'not a point of Pⁿ!' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Figure 4.8: `Spec Z/(N)`, its points, its fuzz, and the Chinese Remainder Theorem. */
function SpecZmodN() {
  const [N, setN] = useState(60)
  const factor = (m: number) => {
    const out: [number, number][] = []
    let x = m
    for (let p = 2; p * p <= x; p++) {
      let e = 0
      while (x % p === 0) { x /= p; e++ }
      if (e) out.push([p, e])
    }
    if (x > 1) out.push([x, 1])
    return out
  }
  const fs = factor(N)

  return (
    <WidgetFrame
      title="Spec Z/(N) and the Chinese Remainder Theorem"
      onReset={() => setN(60)}
      caption={
        <>
          The points are the primes dividing <M>{String.raw`N`}</M>; all are closed, so the topology
          is discrete and every point is its own open set. Global sections are therefore just the
          product of the stalks — which is the Chinese Remainder Theorem, read geometrically. A prime
          appearing to a power greater than one gets fuzz.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`N`}</M>} value={N} onChange={setN} min={2} max={200} />
      </Row>
      <Plot xDomain={[-0.5, 5.5]} yDomain={[-1, 1]} height={120}>
        {fs.map(([p, e], i) => (
          <Dot key={p} x={i} y={0} r={e === 1 ? 4 : 3 + 2.4 * e} fill={e === 1 ? '#1c1917' : '#a8a29e'} />
        ))}
        {fs.map(([p], i) => (
          <Note key={`l${p}`} x={i} y={-0.55} anchor="middle">{`[(${p})]`}</Note>
        ))}
      </Plot>
      <Row>
        <Readout label="points" value={fs.length} />
        <Readout label="stalks" value={fs.map(([p, e]) => `Z/${p ** e}`).join(' , ')} />
      </Row>
      <p className="text-center">
        <M>{String.raw`\Z/${N}\ \longrightarrow\ ${fs.map(([p, e]) => `\\Z/${p ** e}`).join(' \\times ')}`}</M>
      </p>
    </WidgetFrame>
  )
}

/** §4.4.12: `z/y` on `D(y)` and `x/w` on `D(w)` agree, but no single fraction works. */
function QuadricConeFunction() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(3)
  const [c, setC] = useState(1)
  const [d, setD] = useState(4)
  // The cone wz = xy is parametrised by (w, x, y, z) = (ac, ad, bc, bd).
  const w = a * c, x = a * d, y = b * c, z = b * d
  const onDy = y !== 0, onDw = w !== 0
  const v1 = onDy ? z / y : null
  const v2 = onDw ? x / w : null

  return (
    <WidgetFrame
      title="One section, two formulas"
      onReset={() => { setA(2); setB(3); setC(1); setD(4) }}
      caption={
        <>
          Every point drawn here satisfies <M>{String.raw`wz=xy`}</M>, so it lies on{' '}
          <M>{String.raw`X`}</M>. Wherever both formulas are defined they agree; wherever one breaks
          down, the other still works. Together they define a single section on{' '}
          <M>{String.raw`D(y)\cup D(w)`}</M> that no single ratio of polynomials can express.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={3} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-3} max={3} />
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-3} max={3} />
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={-3} max={3} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`(w,x,y,z)`}</M>} value={`(${w}, ${x}, ${y}, ${z})`} />
        <Readout label={<M>{String.raw`wz-xy`}</M>} value={w * z - x * y} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`z/y\ \text{on }D(y)`}</M>} value={v1 == null ? 'not defined here' : v1.toFixed(3)} />
        <Readout label={<M>{String.raw`x/w\ \text{on }D(w)`}</M>} value={v2 == null ? 'not defined here' : v2.toFixed(3)} />
        <Readout
          label="agree?"
          value={v1 != null && v2 != null ? (Math.abs(v1 - v2) < 1e-9 ? 'yes' : 'no') : 'only one chart applies'}
        />
      </Row>
      <p className="text-[13px] text-stone-600">
        Set <M>{String.raw`c=0`}</M> to sit on <M>{String.raw`V(y)\cap V(w)`}</M>: <em>both</em>{' '}
        formulas fail at once, and this locus — the cone over the line{' '}
        <M>{String.raw`\ell`}</M> — is where any putative single expression would have to read{' '}
        <M>{String.raw`0/0`}</M>.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S44() {
  return (
    <Section num="4.4" title="Three examples">
      <p>
        We now give three extended examples. Our short-term goal is to see that we can really work
        with the structure sheaf, and can compute the ring of sections of interesting open sets that
        aren&rsquo;t just distinguished open sets of affine schemes. Our long-term goal is to meet
        interesting examples that will come up repeatedly in the future.
      </p>

      <p>
        <RunIn>4.4.1. First example: The plane minus the origin.</RunIn>This example will show you
        that the distinguished base is something that you can work with. Let{' '}
        <M>{String.raw`A=k[x,y]`}</M>, so <M>{String.raw`\Spec A=\A^2_k`}</M>. Let&rsquo;s work out
        the space of functions on the open set{' '}
        <M>{String.raw`U=\A^2-\{(0,0)\}=\A^2-\{[(x,y)]\}`}</M>.
      </p>
      <p>
        It is not immediately obvious whether this is a distinguished open set. (In fact it is not —
        you may be able to figure out why within a few paragraphs, if you can&rsquo;t right now. It
        is not enough to show that <M>{String.raw`(x,y)`}</M> is not a principal ideal.) But in any
        case, we can describe it as the union of two things which <em>are</em> distinguished open
        sets: <M>{String.raw`U=D(x)\cup D(y)`}</M>. We will find the functions on{' '}
        <M>{String.raw`U`}</M> by gluing together functions on <M>{String.raw`D(x)`}</M> and{' '}
        <M>{String.raw`D(y)`}</M>.
      </p>
      <p>
        The functions on <M>{String.raw`D(x)`}</M> are, by Definition 4.1.1,{' '}
        <M>{String.raw`A_x=k[x,y,1/x]`}</M>. The functions on <M>{String.raw`D(y)`}</M> are{' '}
        <M>{String.raw`A_y=k[x,y,1/y]`}</M>. Note that <M>{String.raw`A`}</M> injects into its
        localizations (if <M>{String.raw`0`}</M> is not inverted), as it is an{' '}
        <C id="integral-domain">integral domain</C> (Exercise 1.3.C), so <M>{String.raw`A`}</M>{' '}
        injects into both <M>{String.raw`A_x`}</M> and <M>{String.raw`A_y`}</M>, and both inject into{' '}
        <M>{String.raw`A_{xy}`}</M> (and indeed <M>{String.raw`k(x,y)=K(A)`}</M>). So we are looking
        for functions on <M>{String.raw`D(x)`}</M> and <M>{String.raw`D(y)`}</M> that agree on{' '}
        <M>{String.raw`D(x)\cap D(y)=D(xy)`}</M>, i.e., we are interpreting{' '}
        <M>{String.raw`A_x\cap A_y`}</M> in <M>{String.raw`A_{xy}`}</M> (or in{' '}
        <M>{String.raw`k(x,y)`}</M>). Clearly those rational functions with only powers of{' '}
        <M>{String.raw`x`}</M> in the denominator, and also with only powers of{' '}
        <M>{String.raw`y`}</M> in the denominator, are the polynomials. Translation:{' '}
        <M>{String.raw`A_x\cap A_y=A`}</M>. Thus we conclude:
      </p>
      <EqTag tag="4.4.1.1">{String.raw`\Gamma(U,\sO_{\A^2})\equiv k[x,y].`}</EqTag>
      <p>
        In other words, we get no extra functions by removing the origin. Notice how easy that was to
        calculate!
      </p>

      <Expand kind="widget" title="Dial an exponent and watch one chart reject it">
        <p>
          The computation <M>{String.raw`A_x\cap A_y=A`}</M> is the whole example, and it is a
          two-gear mechanism: inverting <M>{String.raw`x`}</M> permits negative powers of{' '}
          <M>{String.raw`x`}</M> only, inverting <M>{String.raw`y`}</M> permits negative powers of{' '}
          <M>{String.raw`y`}</M> only, and a section on the union must survive both.
        </p>
        <PlaneMinusOrigin />
      </Expand>

      <Aside num="4.4.2">
        <p>
          Notice that any function on <M>{String.raw`\A^2-\{(0,0)\}`}</M> extends over all of{' '}
          <M>{String.raw`\A^2`}</M>. This is an analog of{' '}
          <em><C id="hartogs-lemma">Hartogs&rsquo;s Lemma</C></em> in complex geometry: you can
          extend a <C id="holomorphic-function">holomorphic function</C> defined on the complement of
          a set of <C id="codimension">codimension</C> at least two on a complex{' '}
          <C id="manifold">manifold</C> over the missing set. This will work more generally in the
          algebraic setting: you can extend over points in codimension at least 2 not only if they
          are &ldquo;smooth&rdquo;, but also if they are mildly singular — what we will call{' '}
          <em><C id="normal-scheme">normal</C></em>. We will make this precise in{' '}
          <Ref to="/ch11">§11.3.11</Ref>. This fact will be very useful for us.
        </p>
      </Aside>

      <p>
        <RunIn>4.4.3.</RunIn>We now show an interesting fact:{' '}
        <M>{String.raw`(U,\sO_{\A^2}|_U)`}</M> is a scheme, but it is not an affine scheme. (This is
        confusing, so you will have to pay attention.) Here&rsquo;s why: otherwise, if{' '}
        <M>{String.raw`(U,\sO_{\A^2}|_U)=(\Spec A,\sO_{\Spec A})`}</M>, then we can recover{' '}
        <M>{String.raw`A`}</M> by taking global sections:
      </p>
      <MD>{String.raw`A=\Gamma(U,\sO_{\A^2}|_U),`}</MD>
      <p>
        which we have already identified in (4.4.1.1) as <M>{String.raw`k[x,y]`}</M>. So if{' '}
        <M>{String.raw`U`}</M> is affine, then <M>{String.raw`U\cong\A^2_k`}</M>. But this bijection
        between prime ideals in a ring and points of the spectrum is more constructive than that:{' '}
        <em>
          given the prime ideal <M>{String.raw`I`}</M>, you can recover the point as the generic
          point of the closed subset cut out by <M>{String.raw`I`}</M>, i.e.,{' '}
          <M>{String.raw`V(I)`}</M>, and given the point <M>{String.raw`p`}</M>, you can recover the
          ideal as those functions vanishing at <M>{String.raw`p`}</M>, i.e.,{' '}
          <M>{String.raw`I(p)`}</M>.
        </em>{' '}
        In particular, the prime ideal <M>{String.raw`(x,y)`}</M> of <M>{String.raw`A`}</M> should
        cut out a point of <M>{String.raw`\Spec A`}</M>. But on <M>{String.raw`U`}</M>,{' '}
        <M>{String.raw`V(x)\cap V(y)=\emptyset`}</M>. Conclusion: <M>{String.raw`U`}</M> is{' '}
        <em>not</em> an affine scheme. (If you are ever looking for a counterexample to something,
        and you are expecting one involving a non-affine scheme, keep this example in mind!)
      </p>

      <Expand kind="why" title="The missing point is the whole argument">
        <p>
          Run the reasoning backwards to see the mechanism. In an affine scheme every prime ideal of
          the ring of global sections <em>is</em> a point. Here the ring of global sections is{' '}
          <M>{String.raw`k[x,y]`}</M> and the prime <M>{String.raw`(x,y)`}</M> is sitting right
          there — but the point it should name has been deleted. The ring did not notice the
          surgery; the space did. So the two cannot be matched, and{' '}
          <M>{String.raw`U`}</M> is not affine. This is also the promised answer to &ldquo;why is{' '}
          <M>{String.raw`U`}</M> not a distinguished open?&rdquo;: a distinguished open{' '}
          <M>{String.raw`D(f)`}</M> <em>is</em> affine, namely <M>{String.raw`\Spec A_f`}</M>.
        </p>
      </Expand>

      <p>
        <RunIn>4.4.4. Gluing two copies of <M>{String.raw`\A^1`}</M> together in two different
        ways.</RunIn>
        We have now seen two examples of non-affine schemes: an infinite disjoint union of nonempty
        schemes (Exercise 4.3.E) and <M>{String.raw`\A^2-\{(0,0)\}`}</M>. I want to give you two more
        examples. They are important because they are the first examples of fundamental behavior, the
        first pathological, and the second central.
      </p>
      <p>
        First, I need to tell you how to glue two schemes together. Before that, you should review
        how to glue topological spaces together along isomorphic open sets. Given two topological
        spaces <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>, and open subsets{' '}
        <M>{String.raw`U\subset X`}</M> and <M>{String.raw`V\subset Y`}</M> along with a
        homeomorphism <M>{String.raw`U\xrightarrow{\ \sim\ }V`}</M>, we can create a new topological
        space <M>{String.raw`W`}</M>, that we think of as gluing <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> together along <M>{String.raw`U\xrightarrow{\ \sim\ }V`}</M>. It is
        the quotient of the disjoint union <M>{String.raw`X\coprod Y`}</M> by the equivalence
        relation <M>{String.raw`U\sim V`}</M>, where the quotient is given the quotient topology.
        Then <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are naturally (identified with) open
        subsets of <M>{String.raw`W`}</M>, and indeed cover <M>{String.raw`W`}</M>. Can you restate
        this cleanly with an arbitrary (not necessarily finite) number of topological spaces?
      </p>
      <p>
        Now that we have discussed gluing topological spaces, let&rsquo;s glue schemes together.
        (This applies without change more generally to ringed spaces.) Suppose you have two schemes{' '}
        <M>{String.raw`(X,\sO_X)`}</M> and <M>{String.raw`(Y,\sO_Y)`}</M>, and open subsets{' '}
        <M>{String.raw`U\subset X`}</M> and <M>{String.raw`V\subset Y`}</M>, along with a
        homeomorphism <M>{String.raw`\pi\colon U\xrightarrow{\ \sim\ }V`}</M>, and an isomorphism of
        structure sheaves <M>{String.raw`\sO_V\xrightarrow{\ \sim\ }\pi_*\sO_U`}</M> (i.e., an
        isomorphism <em>of schemes</em>{' '}
        <M>{String.raw`(U,\sO_X|_U)\cong(V,\sO_Y|_V)`}</M>). Then we can glue these together to get a
        single scheme. Reason: let <M>{String.raw`W`}</M> be <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> glued together using the isomorphism{' '}
        <M>{String.raw`U\cong V`}</M>. Then Exercise 2.5.D shows that the structure sheaves can be
        glued together to get a sheaf of rings. Note that this is indeed a scheme: any point has an
        open neighborhood that is an affine scheme. (Do you see why?)
      </p>

      <Exercise num="4.4.A" title="Essential exercise, cf. Exercise 2.5.D">
        <p>Show that you can glue an arbitrary collection of schemes together. Suppose we are given:</p>
        <ul className="ml-6 list-disc space-y-1">
          <li>
            schemes <M>{String.raw`X_i`}</M> (as <M>{String.raw`i`}</M> runs over some index set{' '}
            <M>{String.raw`I`}</M>, not necessarily finite),
          </li>
          <li>
            open subschemes <M>{String.raw`X_{ij}\subset X_i`}</M> with{' '}
            <M>{String.raw`X_{ii}=X_i`}</M>,
          </li>
          <li>
            isomorphisms <M>{String.raw`f_{ij}\colon X_{ij}\to X_{ji}`}</M> with{' '}
            <M>{String.raw`f_{ii}`}</M> the identity
          </li>
        </ul>
        <p>such that</p>
        <ul className="ml-6 list-disc space-y-1">
          <li>
            (the <C id="cocycle-condition">cocycle condition</C>) the isomorphisms &ldquo;agree on
            triple intersections&rdquo;, i.e.,{' '}
            <M>{String.raw`f_{ik}|_{X_{ij}\cap X_{ik}}=f_{jk}|_{X_{ji}\cap X_{jk}}\circ f_{ij}|_{X_{ij}\cap X_{ik}}`}</M>{' '}
            (so implicitly, to make sense of the right side,{' '}
            <M>{String.raw`f_{ij}(X_{ik}\cap X_{ij})\subset X_{jk}`}</M>).
          </li>
        </ul>
        <p>
          (The cocycle condition ensures that <M>{String.raw`f_{ij}`}</M> and{' '}
          <M>{String.raw`f_{ji}`}</M> are inverses. In fact, the hypothesis that{' '}
          <M>{String.raw`f_{ii}`}</M> is the identity also follows from the cocycle condition.) Show
          that there is a unique scheme <M>{String.raw`X`}</M> (up to unique isomorphism) along with
          open subsets isomorphic to the <M>{String.raw`X_i`}</M> respecting this gluing data in the
          obvious sense. (Hint: what is <M>{String.raw`X`}</M> as a set? What is the topology on this
          set? In terms of your description of the open sets of <M>{String.raw`X`}</M>, what are the
          sections of this sheaf over each open set?)
        </p>
      </Exercise>

      <p>
        I will now give you two non-affine schemes. Both are handy to know. In both cases, I will
        glue together two copies of the affine line <M>{String.raw`\A^1_k`}</M>. Let{' '}
        <M>{String.raw`X=\Spec k[t]`}</M>, and <M>{String.raw`Y=\Spec k[u]`}</M>. Let{' '}
        <M>{String.raw`U=D(t)=\Spec k[t,1/t]\subset X`}</M> and{' '}
        <M>{String.raw`V=D(u)=\Spec k[u,1/u]\subset Y`}</M>. We will get both examples by gluing{' '}
        <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> together along <M>{String.raw`U`}</M> and{' '}
        <M>{String.raw`V`}</M>. The difference will be in how we glue.
      </p>

      <p>
        <RunIn>4.4.5. Second example: the affine line with the doubled origin.</RunIn>Consider the
        isomorphism <M>{String.raw`U\cong V`}</M> via the isomorphism{' '}
        <M>{String.raw`k[t,1/t]\cong k[u,1/u]`}</M> given by{' '}
        <M>{String.raw`t\leftrightarrow u`}</M> (cf. Exercise 4.3.A). The resulting scheme is called
        the <strong>affine line with doubled origin</strong>. Figure 4.6 is a picture of it.
      </p>
      <p>
        As the picture suggests, intuitively this is an analog of a failure of Hausdorffness. Now{' '}
        <M>{String.raw`\A^1`}</M> itself is not <C id="hausdorff">Hausdorff</C>, so we can&rsquo;t
        say that it is a failure of Hausdorffness.
      </p>

      <Fig id="4.6" />
      <Expand kind="widget" title="Two origins that cannot be told apart by open sets">
        <p>
          The mechanism to feel here is that Zariski opens are enormous — the complement of a finite
          set. Two such sets always meet. So the pathology is not that the origins are close; it is
          that the topology is far too coarse to separate anything, and only the diagonal
          (separatedness, Chapter 10) can detect the difference.
        </p>
        <DoubledOrigin />
      </Expand>

      <p>
        We see this as weird and bad, so we will want to make a definition that will prevent this
        from happening. This will be the notion of{' '}
        <em><C id="separated-morphism">separatedness</C></em> (to be discussed in{' '}
        <Ref to="/ch10">Chapter 10</Ref>).(In fact, in some sense, separatedness is the{' '}
        <em>right</em> definition of Hausdorfness!) This will answer other of our prayers as well.
        For example, on a separated scheme, the &ldquo;affine base of the Zariski topology&rdquo; is
        nice — the intersection of two affine open sets will be affine (Proposition 10.1.8).
      </p>

      <Exercise num="4.4.B">
        <p>
          Show that the affine line with doubled origin is not affine. Hint: calculate the ring of
          global sections, and look back at the argument for{' '}
          <M>{String.raw`\A^2-\{(0,0)\}`}</M>.
        </p>
      </Exercise>

      <Exercise num="4.4.C" title="Easy exercise">
        <p>
          Do the same construction with <M>{String.raw`\A^1`}</M> replaced by{' '}
          <M>{String.raw`\A^2`}</M>. You will have defined the{' '}
          <strong>affine plane with doubled origin</strong>. Describe two affine open subsets of this
          scheme whose intersection is not an affine open subset. (An
          &ldquo;infinite-dimensional&rdquo; version comes up in Exercise 5.1.J.)
        </p>
      </Exercise>

      <p>
        <RunIn>4.4.6. Third example: the projective line.</RunIn>Consider the isomorphism{' '}
        <M>{String.raw`U\cong V`}</M> via the isomorphism{' '}
        <M>{String.raw`k[t,1/t]\cong k[u,1/u]`}</M> given by <M>{String.raw`t\leftrightarrow 1/u`}</M>.
        Figure 4.7 is a suggestive picture of this gluing. The resulting scheme is called the{' '}
        <strong><C id="projective-line">projective line over the field</C></strong>{' '}
        <M>{String.raw`k`}</M>, and is denoted <M>{String.raw`\P^1_k`}</M>.
      </p>

      <Fig id="4.7" />
      <Expand kind="widget" title="Slide a point out to infinity in one chart and in from zero in the other">
        <p>
          Exactly the same two charts, exactly the same overlap — only the identification changed,
          from <M>{String.raw`t\leftrightarrow u`}</M> to{' '}
          <M>{String.raw`t\leftrightarrow 1/u`}</M> — and the result went from pathological to the
          single most important compact object in the subject. Turn the crank and watch where each
          point goes.
        </p>
        <ProjectiveLineGluing />
      </Expand>

      <p>
        Notice how the points glue. Let me assume that <M>{String.raw`k`}</M> is algebraically closed
        for convenience. (You can think about how this changes otherwise.) On the first affine line,
        we have the closed (&ldquo;traditional&rdquo;) points <M>{String.raw`[(t-a)]`}</M>, which we
        think of as &ldquo;<M>{String.raw`a`}</M> on the <M>{String.raw`t`}</M>-line&rdquo;, and we
        have the generic point <M>{String.raw`[(0)]`}</M>. On the second affine line, we have closed
        points that are &ldquo;<M>{String.raw`b`}</M> on the <M>{String.raw`u`}</M>-line&rdquo;, and
        the generic point. Then <M>{String.raw`a`}</M> on the <M>{String.raw`t`}</M>-line is glued to{' '}
        <M>{String.raw`1/a`}</M> on the <M>{String.raw`u`}</M>-line (if{' '}
        <M>{String.raw`a\neq 0`}</M> of course), and the generic point is glued to the generic point
        (the ideal <M>{String.raw`(0)`}</M> of <M>{String.raw`k[t]`}</M> becomes the ideal{' '}
        <M>{String.raw`(0)`}</M> of <M>{String.raw`k[t,1/t]`}</M> upon localization, and the ideal{' '}
        <M>{String.raw`(0)`}</M> of <M>{String.raw`k[u]`}</M> becomes the ideal{' '}
        <M>{String.raw`(0)`}</M> of <M>{String.raw`k[u,1/u]`}</M>. And <M>{String.raw`(0)`}</M> in{' '}
        <M>{String.raw`k[t,1/t]`}</M> is <M>{String.raw`(0)`}</M> in{' '}
        <M>{String.raw`k[u,1/u]`}</M> under the isomorphism{' '}
        <M>{String.raw`t\leftrightarrow 1/u`}</M>).
      </p>

      <p>
        <RunIn>4.4.7.</RunIn>If <M>{String.raw`k`}</M> is algebraically closed, we can interpret the
        closed points of <M>{String.raw`\P^1_k`}</M> in the following way, which may make this sound
        closer to the way you have seen projective space defined earlier. The points are of the form{' '}
        <M>{String.raw`[a,b]`}</M>, where <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M> are not
        both zero, and <M>{String.raw`[a,b]`}</M> is identified with <M>{String.raw`[ac,bc]`}</M>{' '}
        where <M>{String.raw`c\in k^\times`}</M>. Then if <M>{String.raw`b\neq 0`}</M>, this is
        identified with <M>{String.raw`a/b`}</M> on the <M>{String.raw`t`}</M>-line, and if{' '}
        <M>{String.raw`a\neq 0`}</M>, this is identified with <M>{String.raw`b/a`}</M> on the{' '}
        <M>{String.raw`u`}</M>-line.
      </p>

      <Proposition num="4.4.8">
        <p><em><M>{String.raw`\P^1_k`}</M> is not affine.</em></p>
      </Proposition>

      <Proof>
        <p>
          We do this by calculating the ring of global sections. The global sections correspond to
          sections over <M>{String.raw`X`}</M> and sections over <M>{String.raw`Y`}</M> that agree on
          the overlap. A section on <M>{String.raw`X`}</M> is a polynomial{' '}
          <M>{String.raw`f(t)`}</M>. A section on <M>{String.raw`Y`}</M> is a polynomial{' '}
          <M>{String.raw`g(u)`}</M>. If we restrict <M>{String.raw`f(t)`}</M> to the overlap, we get
          something we can still call <M>{String.raw`f(t)`}</M>; and similarly for{' '}
          <M>{String.raw`g(u)`}</M>. Now we want them to be equal:{' '}
          <M>{String.raw`f(t)=g(1/t)`}</M>. But the only polynomials in <M>{String.raw`t`}</M> that
          are at the same time polynomials in <M>{String.raw`1/t`}</M> are the constants{' '}
          <M>{String.raw`k`}</M>. Thus <M>{String.raw`\Gamma(\P^1,\sO_{\P^1})=k`}</M>. If{' '}
          <M>{String.raw`\P^1`}</M> were affine, then it would be{' '}
          <M>{String.raw`\Spec\Gamma(\P^1,\sO_{\P^1})=\Spec k`}</M>, i.e., one point. But it
          isn&rsquo;t — it has lots of points.
        </p>
      </Proof>

      <p>
        We have proved an analog of an important theorem: the only holomorphic functions on{' '}
        <M>{String.raw`\C\P^1`}</M> are the constants! (See §10.3.7 for a serious yet easy
        generalization.)
      </p>

      <Example num="4.4.9" title="Important example: Projective space">
        <p>
          We now make a preliminary definition of{' '}
          <strong><C id="projective-space">projective <M>{String.raw`n`}</M>-space over a field</C></strong>{' '}
          <M>{String.raw`k`}</M>, denoted <M>{String.raw`\P^n_k`}</M>, by gluing together{' '}
          <M>{String.raw`n+1`}</M> open sets each isomorphic to <M>{String.raw`\A^n_k`}</M>.
          Judicious choice of notation for these open sets will make our life easier. Our motivation
          is as follows. In the construction of <M>{String.raw`\P^1`}</M> above, we thought of points
          of projective space as <M>{String.raw`[x_0,x_1]`}</M>, where{' '}
          <M>{String.raw`(x_0,x_1)`}</M> are only determined up to scalars, i.e.,{' '}
          <M>{String.raw`(x_0,x_1)`}</M> is considered the same as{' '}
          <M>{String.raw`(\lambda x_0,\lambda x_1)`}</M>. Then the first patch can be interpreted by
          taking the locus where <M>{String.raw`x_0\neq 0`}</M>, and then we consider the points{' '}
          <M>{String.raw`[1,t]`}</M>, and we think of <M>{String.raw`t`}</M> as{' '}
          <M>{String.raw`x_1/x_0`}</M>; even though <M>{String.raw`x_0`}</M> and{' '}
          <M>{String.raw`x_1`}</M> are not well-defined, <M>{String.raw`x_1/x_0`}</M> <em>is</em>.
          The second corresponds to where <M>{String.raw`x_1\neq 0`}</M>, and we consider the points{' '}
          <M>{String.raw`[u,1]`}</M>, and we think of <M>{String.raw`u`}</M> as{' '}
          <M>{String.raw`x_0/x_1`}</M>. It will be useful to instead use the notation{' '}
          <M>{String.raw`x_{1/0}`}</M> for <M>{String.raw`t`}</M> and <M>{String.raw`x_{0/1}`}</M>{' '}
          for <M>{String.raw`u`}</M>.
        </p>
        <p>
          For <M>{String.raw`\P^n`}</M>, we glue together <M>{String.raw`n+1`}</M> open sets, one for
          each of <M>{String.raw`i=0,\dots,n`}</M>. The <M>{String.raw`i`}</M>th open set{' '}
          <M>{String.raw`U_i`}</M> will have coordinates{' '}
          <M>{String.raw`x_{0/i},\ \dots,\ x_{(i-1)/i},\ x_{(i+1)/i},\ \dots,\ x_{n/i}`}</M>. It will
          be convenient to write this as
        </p>
        <EqTag tag="4.4.9.1">{String.raw`\Spec k[x_{0/i},x_{1/i},\dots,x_{n/i}]/(x_{i/i}-1)`}</EqTag>
        <p>
          (so we have introduced a &ldquo;dummy variable&rdquo; <M>{String.raw`x_{i/i}`}</M> which we
          immediately set to 1). We glue the distinguished open set <M>{String.raw`D(x_{j/i})`}</M>{' '}
          of <M>{String.raw`U_i`}</M> to the distinguished open set <M>{String.raw`D(x_{i/j})`}</M>{' '}
          of <M>{String.raw`U_j`}</M>, by identifying these two schemes by describing the
          identification of rings
        </p>
        <MD>{String.raw`\begin{array}{l}
\Spec k[x_{0/i},x_{1/i},\dots,x_{n/i},1/x_{j/i}]/(x_{i/i}-1)\cong\\[4pt]
\qquad\Spec k[x_{0/j},x_{1/j},\dots,x_{n/j},1/x_{i/j}]/(x_{j/j}-1)
\end{array}`}</MD>
        <p>
          via <M>{String.raw`x_{k/i}=x_{k/j}/x_{i/j}`}</M> and{' '}
          <M>{String.raw`x_{k/j}=x_{k/i}/x_{j/i}`}</M> (which implies{' '}
          <M>{String.raw`x_{i/j}x_{j/i}=1`}</M>). We need to check that this gluing information
          agrees over triple overlaps.
        </p>
      </Example>

      <Exercise num="4.4.D">
        <p>
          Check this, as painlessly as possible. (Possible hint: the triple intersection is affine;
          describe the corresponding ring.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Where does one point live in all n + 1 charts at once?">
        <p>
          Projective space is an atlas, and the atlas is the definition. Give the widget a set of
          homogeneous coordinates and it will tell you which charts see the point and what its affine
          coordinates are in each — that ratio <M>{String.raw`a_k/a_i`}</M> is literally{' '}
          <M>{String.raw`x_{k/i}`}</M>, and the compatibility{' '}
          <M>{String.raw`(a_k/a_j)/(a_i/a_j)=a_k/a_i`}</M> is Exercise 4.4.D in one line.
        </p>
        <ProjectiveCharts />
      </Expand>

      <Definition num="4.4.10" title="Pⁿ_A">
        <p>
          Note that our definition does not use the fact that <M>{String.raw`k`}</M> is a field.
          Hence we may as well define <M>{String.raw`\P^n_A`}</M> for any <em>ring</em>{' '}
          <M>{String.raw`A`}</M>. This will be useful later.
        </p>
      </Definition>

      <Exercise num="4.4.E">
        <p>
          Show that the only functions on <M>{String.raw`\P^n_k`}</M> are constants{' '}
          (<M>{String.raw`\Gamma(\P^n_k,\sO)\cong k`}</M>), and hence that{' '}
          <M>{String.raw`\P^n_k`}</M> is not affine if <M>{String.raw`n>0`}</M>. Hint: you might fear
          that you will need some delicate interplay among all of your affine open sets, but you will
          only need two of your open sets to see this. There is even some geometric intuition behind
          this: the complement of the union of two open sets has codimension 2. But
          &ldquo;Algebraic Hartogs&rsquo;s Lemma&rdquo; (discussed informally in §4.4.2, and to be
          stated rigorously in Theorem 11.3.11) says that any function defined on this union extends
          to be a function on all of projective space. Because we are expecting to see only constants
          as functions on all of projective space, we should already see this for this union of our
          two affine open sets.
        </p>
      </Exercise>

      <Exercise num="4.4.F" title="Generalizing §4.4.7">
        <p>
          Show that if <M>{String.raw`k`}</M> is algebraically closed, the closed points of{' '}
          <M>{String.raw`\P^n_k`}</M> may be interpreted in the traditional way: the points are of
          the form <M>{String.raw`[a_0,\dots,a_n]`}</M>, where the <M>{String.raw`a_i`}</M> are not
          all zero, and <M>{String.raw`[a_0,\dots,a_n]`}</M> is identified with{' '}
          <M>{String.raw`[\lambda a_0,\dots,\lambda a_n]`}</M> where{' '}
          <M>{String.raw`\lambda\in k^\times`}</M>.
        </p>
      </Exercise>

      <p>
        We will later give other definitions of projective space (Definition 4.5.8, §16.4.2). Our
        first definition here will often be handy for computing things. But there is something
        unnatural about it — projective space is highly symmetric, and that isn&rsquo;t clear from
        our current definition. Furthermore, as noted by Herman Weyl <Cite k="Wey" at="p. 90" />,
        &ldquo;The introduction of numbers as coordinates is an act of violence.&rdquo;
      </p>

      <p>
        <RunIn>
          4.4.11. Fun aside: The Chinese Remainder Theorem is a <em>geometric</em> fact.
        </RunIn>
        The Chinese Remainder Theorem is embedded in what we have done. We will see this in a single
        example, but you should then figure out the general statement. The Chinese Remainder Theorem
        says that knowing an integer modulo 60 is the same as knowing an integer modulo 3, 4, and 5.
        Here is how to see this in the language of schemes. What is{' '}
        <M>{String.raw`\Spec\Z/(60)`}</M>? What are the prime ideals of this ring? Answer: those
        prime ideals containing <M>{String.raw`(60)`}</M>, i.e., those primes dividing 60, i.e.,{' '}
        <M>{String.raw`(2)`}</M>, <M>{String.raw`(3)`}</M>, and <M>{String.raw`(5)`}</M>. Figure 4.8
        is a sketch of <M>{String.raw`\Spec\Z/(60)`}</M>. They are all closed points, as these are
        all maximal ideals, so the topology is the discrete topology. What are the stalks? You can
        check that they are <M>{String.raw`\Z/4`}</M>, <M>{String.raw`\Z/3`}</M>, and{' '}
        <M>{String.raw`\Z/5`}</M>. The nilpotents &ldquo;at <M>{String.raw`(2)`}</M>&rdquo; are
        indicated by the &ldquo;fuzz&rdquo; on that point. (We discussed visualizing nilpotents with
        &ldquo;infinitesimal fuzz&rdquo; in §4.2.) So what are global sections on this scheme? They
        are sections on this open set <M>{String.raw`(2)`}</M>, this other open set{' '}
        <M>{String.raw`(3)`}</M>, and this third open set <M>{String.raw`(5)`}</M>. In other words,
        we have a natural isomorphism of rings
      </p>
      <MD>{String.raw`\Z/60\ \longrightarrow\ \Z/4\times\Z/3\times\Z/5.`}</MD>

      <Fig id="4.8" />
      <Expand kind="widget" title="Factor a number and read off its scheme">
        <p>
          Three separate facts move together as you slide <M>{String.raw`N`}</M>: which points exist
          (the primes dividing <M>{String.raw`N`}</M>), how fuzzy each is (the exponent), and what
          the global sections are (the product of the stalks). The Chinese Remainder Theorem is the
          statement that a scheme whose points are isolated has no gluing to do.
        </p>
        <SpecZmodN />
      </Expand>

      <Example num="4.4.12" star={1}>
        <p>
          Here is an example of a function on an open subset of a scheme with some surprising
          behavior. On <M>{String.raw`X=\Spec k[w,x,y,z]/(wz-xy)`}</M>, consider the open subset{' '}
          <M>{String.raw`D(y)\cup D(w)`}</M>. Clearly the function <M>{String.raw`z/y`}</M> on{' '}
          <M>{String.raw`D(y)`}</M> agrees with <M>{String.raw`x/w`}</M> on{' '}
          <M>{String.raw`D(w)`}</M> on the overlap <M>{String.raw`D(y)\cap D(w)`}</M>. Hence they
          glue together to give a section. You may have seen this before when thinking about analytic
          continuation in complex geometry — we have a &ldquo;holomorphic&rdquo; function which has
          the description <M>{String.raw`z/y`}</M> on an open set, and this description breaks down
          elsewhere, but you can still &ldquo;analytically continue&rdquo; it by giving the function a
          different definition on different parts of the space.
        </p>
        <p>
          <em>Follow-up for curious experts.</em> This function has no &ldquo;single
          description&rdquo; as a well-defined expression in terms of{' '}
          <M>{String.raw`w,x,y,z`}</M>! There is a lot of interesting geometry here, and this scheme
          will be a constant source of (counter)examples for us (look in the index under
          &ldquo;cone over smooth <C id="quadric-surface">quadric surface</C>&rdquo;). Here is a
          glimpse, in terms of words we have not yet defined. The space{' '}
          <M>{String.raw`\Spec k[w,x,y,z]`}</M> is <M>{String.raw`\A^4`}</M>, and is, not
          surprisingly, 4-dimensional. We are working with the subset <M>{String.raw`X`}</M>, which
          is a <C id="hypersurface">hypersurface</C>, and is 3-dimensional. It is a cone over a
          smooth quadric surface in <M>{String.raw`\P^3`}</M> (flip to Figure 8.2). The open subset{' '}
          <M>{String.raw`D(y)\subset X`}</M> is <M>{String.raw`X`}</M> minus some hypersurface, so we
          are throwing away a codimension 1 locus. <M>{String.raw`D(w)`}</M> involves throwing away
          another codimension 1 locus. You might think that the intersection of these two discarded
          loci is then codimension 2, and that failure of extending this weird function to a global
          polynomial comes because of a failure of our Hartogs&rsquo;s Lemma-type theorem. But
          that&rsquo;s not true — <M>{String.raw`V(y)\cap V(w)`}</M> is in fact codimension 1. Here is
          what is actually going on. The space <M>{String.raw`V(y)`}</M> is obtained by throwing away
          the (cone over the) union of two lines <M>{String.raw`\ell`}</M> and{' '}
          <M>{String.raw`m_1`}</M>, one in each &ldquo;ruling&rdquo; of the surface, and{' '}
          <M>{String.raw`V(w)`}</M> also involves throwing away the (cone over the) union of two
          lines <M>{String.raw`\ell`}</M> and <M>{String.raw`m_2`}</M>. The intersection is the (cone
          over the) line <M>{String.raw`\ell`}</M>, which is a codimension 1 set. Remarkably, despite
          being &ldquo;pure codimension 1&rdquo; the cone over <M>{String.raw`\ell`}</M> is not cut
          out even set-theoretically by a single equation (see Exercise 14.2.R). This means that any
          expression <M>{String.raw`f(w,x,y,z)/g(w,x,y,z)`}</M> for our function cannot correctly
          describe our function on <M>{String.raw`D(y)\cup D(w)`}</M> — at some point of{' '}
          <M>{String.raw`D(y)\cup D(w)`}</M> it must be <M>{String.raw`0/0`}</M>. Here&rsquo;s why.
          Our function can&rsquo;t be defined on <M>{String.raw`V(y)\cap V(w)`}</M>, so{' '}
          <M>{String.raw`g`}</M> must vanish here. But <M>{String.raw`g`}</M> can&rsquo;t vanish just
          on the cone over <M>{String.raw`\ell`}</M> — it must vanish elsewhere too.
        </p>
      </Example>

      <Expand kind="widget" title="Check that z/y and x/w really are the same section">
        <p>
          The quadric cone <M>{String.raw`wz=xy`}</M> is swept out by{' '}
          <M>{String.raw`(w,x,y,z)=(ac,ad,bc,bd)`}</M>. On that parametrisation both formulas equal{' '}
          <M>{String.raw`d/c`}</M> — which is why they agree — and both break down exactly when{' '}
          <M>{String.raw`c=0`}</M>. That common breakdown locus is the cone over{' '}
          <M>{String.raw`\ell`}</M>, and the fact that it is not cut out by one equation is what
          stops the section from having a single formula.
        </p>
        <QuadricConeFunction />
      </Expand>
    </Section>
  )
}
