import { useState } from 'react'
import {
  M, MD, EqTag, Section, Theorem, Proof, Exercise, Definition, Remark,
  C, Expand, Fig, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout,
  Plot, Axes, Seg, Dot, Note, useFrame,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * Definition 4.1.1 made concrete: which rational functions on `A^2` survive as
 * sections over a distinguished open set `D(f)`?
 */
function SectionsOnDistinguishedOpen() {
  const [f, setF] = useState<'x' | 'y' | 'xy' | 'x2y'>('xy')
  const [p, setP] = useState(7)
  const [q, setQ] = useState(3)

  const invertsX = f !== 'y'
  const invertsY = f !== 'x'
  const ok = (p === 0 || invertsX) && (q === 0 || invertsY)

  const fTex = { x: 'x', y: 'y', xy: 'xy', x2y: 'x^2y' }[f]
  const ringTex = {
    x: String.raw`k[x,y,1/x]`,
    y: String.raw`k[x,y,1/y]`,
    xy: String.raw`k[x,y,1/(xy)]`,
    x2y: String.raw`k[x,y,1/(x^2y)]`,
  }[f]

  return (
    <WidgetFrame
      title="Sections over D(f)"
      onReset={() => { setF('xy'); setP(7); setQ(3) }}
      caption={
        <>
          The shaded lines are <M>{String.raw`V(f)`}</M>, thrown away; what is left is{' '}
          <M>{String.raw`D(f)`}</M>. By Exercise 4.1.A the sections over{' '}
          <M>{String.raw`D(f)`}</M> are exactly <M>{String.raw`A_f`}</M> — you may divide by{' '}
          <M>{fTex}</M> and by nothing else. Vakil&rsquo;s example{' '}
          <M>{String.raw`(3x^4+y+4)/x^7y^3`}</M> is the setting <M>{String.raw`p=7`}</M>,{' '}
          <M>{String.raw`q=3`}</M>, <M>{String.raw`f=xy`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`f=`}</M>}
          value={f}
          onChange={setF}
          options={[
            { value: 'x', label: 'x' },
            { value: 'y', label: 'y' },
            { value: 'xy', label: 'xy' },
            { value: 'x2y', label: 'x²y' },
          ]}
        />
      </Row>
      <Row>
        <Slider label={<>power of <M>{String.raw`x`}</M> below</>} value={p} onChange={setP} min={0} max={8} />
        <Slider label={<>power of <M>{String.raw`y`}</M> below</>} value={q} onChange={setQ} min={0} max={8} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.8, 1.8]} height={200}>
        <Axes ticks={false} />
        {invertsX && <Seg from={[0, -1.8]} to={[0, 1.8]} stroke="#e11d48" width={3} />}
        {invertsY && <Seg from={[-2.4, 0]} to={[2.4, 0]} stroke="#e11d48" width={3} />}
        {invertsX && <Note x={0.12} y={1.45} fill="#e11d48">V(x)</Note>}
        {invertsY && <Note x={1.75} y={0.18} fill="#e11d48">V(y)</Note>}
        <Dot x={1.3} y={0.9} r={3} />
        <Note x={1.42} y={0.95}>a point of D(f)</Note>
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`\sO_{\Spec A}(D(f))=A_f=`}</M>} value={<M>{ringTex}</M>} />
        <Readout
          label={<M>{String.raw`\dfrac{3x^4+y+4}{x^{${p}}y^{${q}}}\in A_f\,?`}</M>}
          value={ok ? 'yes' : 'no'}
        />
      </Row>
    </WidgetFrame>
  )
}

/** The bookkeeping of the base-gluability proof, one notational simplification at a time. */
function GluabilityStages() {
  const [stage, setStage] = useState<'a' | 'b' | 'c' | 'd' | 'r'>('a')
  const [l1, setL1] = useState(2)
  const [l2, setL2] = useState(3)
  const [m, setM] = useState(1)

  const rows: Record<typeof stage, { left: string; right: string; overlap: string; note: string }> = {
    a: {
      left: String.raw`\dfrac{a_1}{f_1^{${l1}}}\in A_{f_1}`,
      right: String.raw`\dfrac{a_2}{f_2^{${l2}}}\in A_{f_2}`,
      overlap: String.raw`\text{they agree in }A_{f_1f_2}`,
      note: 'The raw data: one section on each piece of the cover, agreeing where the pieces meet.',
    },
    b: {
      left: String.raw`\dfrac{a_1}{g_1}\in A_{g_1},\quad g_1=f_1^{${l1}}`,
      right: String.raw`\dfrac{a_2}{g_2}\in A_{g_2},\quad g_2=f_2^{${l2}}`,
      overlap: String.raw`\text{they agree in }A_{g_1g_2}`,
      note: 'D(f_i) = D(g_i), so nothing has changed except the names: every denominator is now a single element.',
    },
    c: {
      left: String.raw`\dfrac{a_1}{g_1}`,
      right: String.raw`\dfrac{a_2}{g_2}`,
      overlap: String.raw`(g_1g_2)^{${m}}(g_2a_1-g_1a_2)=0`,
      note: '"Agreeing on the overlap" is an equation in A once you clear denominators; m = max m_ij makes one exponent do for all pairs. This is where finiteness of I is used.',
    },
    d: {
      left: String.raw`\dfrac{b_1}{h_1},\quad b_1=a_1g_1^{${m}},\ h_1=g_1^{${m + 1}}`,
      right: String.raw`\dfrac{b_2}{h_2},\quad b_2=a_2g_2^{${m}},\ h_2=g_2^{${m + 1}}`,
      overlap: String.raw`h_2b_1=h_1b_2`,
      note: 'Absorbing the correction factor into numerator and denominator turns the overlap condition into a single clean identity, with no denominators at all.',
    },
    r: {
      left: String.raw`1=r_1h_1+r_2h_2`,
      right: String.raw`r=r_1b_1+r_2b_2\in A`,
      overlap: String.raw`rh_2=r_1b_1h_2+r_2b_2h_2=r_1h_1b_2+r_2h_2b_2=b_2`,
      note: 'The partition of unity. One global element r of A restricts to each b_j/h_j — which is exactly gluability.',
    },
  }

  const row = rows[stage]

  return (
    <WidgetFrame
      title="Turning the crank of Figure 4.1"
      onReset={() => { setStage('a'); setL1(2); setL2(3); setM(1) }}
      caption={
        <>
          Two of the <M>{String.raw`D(f_i)`}</M> are drawn as the two circles of Figure 4.1. Step
          through (a)–(d) and watch the data stay the same while the notation gets simpler; the last
          panel builds <M>{String.raw`r`}</M> of (4.1.3.3).
        </>
      }
    >
      <Row>
        <Choice
          value={stage}
          onChange={setStage}
          options={[
            { value: 'a', label: '(a)' },
            { value: 'b', label: '(b)' },
            { value: 'c', label: '(c)' },
            { value: 'd', label: '(d)' },
            { value: 'r', label: 'glue' },
          ]}
        />
        <Slider label={<M>{String.raw`\ell_1`}</M>} value={l1} onChange={setL1} min={0} max={5} />
        <Slider label={<M>{String.raw`\ell_2`}</M>} value={l2} onChange={setL2} min={0} max={5} />
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={0} max={5} />
      </Row>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded border border-stone-200 bg-white px-3 py-2 text-center">
          <p className="mb-1 text-[11px] uppercase tracking-wide text-stone-400">on D(f₁)</p>
          <M>{row.left}</M>
        </div>
        <div className="rounded border border-stone-200 bg-white px-3 py-2 text-center">
          <p className="mb-1 text-[11px] uppercase tracking-wide text-stone-400">on D(f₂)</p>
          <M>{row.right}</M>
        </div>
      </div>
      <div className="rounded border border-violet-200 bg-white px-3 py-2 text-center">
        <p className="mb-1 text-[11px] uppercase tracking-wide text-stone-400">
          {stage === 'r' ? 'and then' : 'on the overlap'}
        </p>
        <M>{row.overlap}</M>
      </div>
      <p className="text-[13px] text-stone-600">{row.note}</p>
    </WidgetFrame>
  )
}

/** A shaded polygon in plot coordinates. */
function Poly({ pts, fill = '#a78bfa33', stroke = '#7c3aed' }: {
  pts: [number, number][]; fill?: string; stroke?: string
}) {
  const f = useFrame()
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${f.sx(p[0])},${f.sy(p[1])}`).join(' ') + ' Z'
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={1.2} />
}

/** Remark 4.1.5: the locally constant function that no single localisation produces. */
function TwoPlanesGluedWidget() {
  const [shape, setShape] = useState<'planes' | 'lines'>('planes')
  const [showFn, setShowFn] = useState(true)

  return (
    <WidgetFrame
      title="Two planes glued at a point"
      onReset={() => { setShape('planes'); setShowFn(true) }}
      caption={
        <>
          Delete the glued point. With two <em>planes</em>, what is left is still connected on each
          side but the two sides no longer touch, so the function that is{' '}
          <M>{String.raw`1`}</M> on one and <M>{String.raw`0`}</M> on the other is a perfectly good
          section over <M>{String.raw`U`}</M> — yet no element of any localisation of{' '}
          <M>{String.raw`A`}</M> equals it. With two <em>lines</em>, deleting the point disconnects
          each line as well, and the punctured pieces are themselves distinguished opens; that is
          the follow-up question at the end of Remark 4.1.5.
        </>
      }
    >
      <Row>
        <Choice
          value={shape}
          onChange={setShape}
          options={[
            { value: 'planes', label: 'two planes' },
            { value: 'lines', label: 'two lines' },
          ]}
        />
        <Toggle label="delete the origin, show the function" value={showFn} onChange={setShowFn} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2, 2]} height={230}>
        {shape === 'planes' ? (
          <>
            <Poly pts={[[-2.9, 0], [-1.5, 1.5], [0, 1.5], [-1.4, 0]]} />
            <Poly pts={[[0, -1.4], [1.4, 0], [2.9, 0], [1.5, -1.5]]} fill="#34d39933" stroke="#059669" />
          </>
        ) : (
          <>
            <Seg from={[-2.9, 0.9]} to={[0, 0]} stroke="#7c3aed" width={2.4} />
            <Seg from={[0, 0]} to={[2.9, -0.9]} stroke="#059669" width={2.4} />
          </>
        )}
        {showFn ? (
          <Dot x={0} y={0} r={5} hollow fill="#78716c" />
        ) : (
          <Dot x={0} y={0} r={4} fill="#1c1917" />
        )}
        {showFn && (
          <>
            <Note x={-2.6} y={1.15} fill="#6d28d9">the function is 1 here</Note>
            <Note x={0.5} y={-1.75} fill="#047857">and 0 here</Note>
          </>
        )}
        <Note x={0.12} y={0.18} size={10}>{showFn ? 'origin(s) removed' : 'the glued point'}</Note>
      </Plot>
      <Row>
        <Readout
          label="is the function a section over U?"
          value={showFn ? 'yes' : '—'}
        />
        <Readout
          label="is it a single fraction from A?"
          value={showFn ? (shape === 'planes' ? 'no' : 'yes') : '—'}
        />
      </Row>
    </WidgetFrame>
  )
}

/** Remark 4.1.4: M injects into the product of its localisations, though not into any one of them. */
function ProductInclusionWidget() {
  const [n, setN] = useState(2)
  const [killed, setKilled] = useState(1)

  // A = Z/12, M = A, f_1 = 2, f_2 = 3, ... : localising at f kills the part of M
  // annihilated by a power of f, so no single localisation is injective.
  const mods = [4, 3, 5, 7]
  const parts = mods.slice(0, n)
  const survives = (t: number, mod: number) => t % mod
  const image = parts.map((mod) => survives(killed, mod))
  const injective = parts.length > 1

  return (
    <WidgetFrame
      title="M → ∏ M_{f_i} is an inclusion, one factor at a time"
      onReset={() => { setN(2); setKilled(1) }}
      caption={
        <>
          Here <M>{String.raw`A=M=\Z/60`}</M> and the cover is by the distinguished opens at{' '}
          <M>{String.raw`2,3,5`}</M>. Each single localisation loses information — the map to it has
          a kernel — but taken together they lose nothing, which is exactly the exactness of the
          sequence in Remark 4.1.4.
        </>
      }
    >
      <Row>
        <Slider label="how many f_i" value={n} onChange={setN} min={1} max={3} />
        <Slider label={<M>{String.raw`m\in M`}</M>} value={killed} onChange={setKilled} min={0} max={59} />
      </Row>
      <Row>
        {parts.map((mod, i) => (
          <Readout key={i} label={<M>{String.raw`M_{f_{${i + 1}}}=\Z/${mod}`}</M>} value={image[i]} />
        ))}
      </Row>
      <Row>
        <Readout label="does this m survive?" value={image.some((v) => v !== 0) || killed === 0 ? 'yes' : 'no'} />
        <Readout label="is the combined map injective?" value={injective ? 'closer…' : 'no'} />
      </Row>
      <p className="text-[13px] text-stone-600">
        Slide <M>{String.raw`m`}</M> to 20: it dies in <M>{String.raw`\Z/4`}</M> and in{' '}
        <M>{String.raw`\Z/5`}</M> is 0 as well, but it is visible in <M>{String.raw`\Z/3`}</M>. Only
        the full product sees every element.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S41() {
  return (
    <Section num="4.1" title="The structure sheaf of an affine scheme">
      <p>
        The final ingredient in the definition of an <C id="affine-scheme">affine scheme</C> is the{' '}
        <em><C id="structure-sheaf">structure sheaf</C></em> <M>{String.raw`\sO_{\Spec A}`}</M>,
        which we think of as the &ldquo;<C id="sheaf">sheaf</C> of algebraic functions&rdquo;. You
        should keep in your mind the example of &ldquo;algebraic functions&rdquo; on{' '}
        <M>{String.raw`\C^n`}</M>, which you understand well. For example, in{' '}
        <C id="affine-space"><M>{String.raw`\A^2`}</M></C>, we expect that on the open set{' '}
        <C id="distinguished-open-set"><M>{String.raw`D(xy)`}</M></C> (away from the two axes),{' '}
        <M>{String.raw`(3x^4+y+4)/x^7y^3`}</M> should be an algebraic function.
      </p>
      <p>
        These functions will have values at points, but won&rsquo;t be determined by their values at
        points. But like all sections of sheaves, they will be determined by their{' '}
        <C id="germ">germs</C> (see §4.3.5).
      </p>
      <p>
        It suffices to describe the structure sheaf as a sheaf (of <C id="ring">rings</C>) on the{' '}
        <C id="base-of-a-topology">base</C> of distinguished open sets (Theorem 2.5.1 and
        Exercise 3.5.A).
      </p>

      <Definition num="4.1.1">
        <p>
          Define <M>{String.raw`\sO_{\Spec A}(D(f))`}</M> to be the{' '}
          <C id="localization">localization</C> of <M>{String.raw`A`}</M> at the{' '}
          <C id="multiplicative-set">multiplicative set</C> of all functions that do not vanish
          outside of <C id="vanishing-set"><M>{String.raw`V(f)`}</M></C> (i.e., those{' '}
          <M>{String.raw`g\in A`}</M> such that <M>{String.raw`V(g)\subset V(f)`}</M>, or
          equivalently <M>{String.raw`D(f)\subset D(g)`}</M>, cf. Exercise 3.5.E). This depends only
          on <M>{String.raw`D(f)`}</M>, and not on <M>{String.raw`f`}</M> itself. (Scholars of the
          empty set might notice that by Exercise 3.5.F, we have that{' '}
          <M>{String.raw`\sO_{\Spec A}(\emptyset)=\{0\}`}</M>.)
        </p>
      </Definition>

      <Exercise num="4.1.A" title="Great exercise">
        <p>
          Show that the natural map <M>{String.raw`A_f\to\sO_{\Spec A}(D(f))`}</M> is an
          isomorphism. (Possible hint: Exercise 3.5.E.)
        </p>
      </Exercise>

      <Expand kind="widget" title="What does inverting f actually let you write down?">
        <p>
          Definition 4.1.1 is a machine with one lever: the element <M>{String.raw`f`}</M>. Pull the
          lever and you throw away the closed set <M>{String.raw`V(f)`}</M> and simultaneously gain
          the right to divide by <M>{String.raw`f`}</M>. Exercise 4.1.A says the two moves match
          exactly.
        </p>
        <SectionsOnDistinguishedOpen />
      </Expand>

      <p>
        If <M>{String.raw`D(f')\subset D(f)`}</M>, define the restriction map
      </p>
      <MD>{String.raw`\mathrm{res}_{D(f),D(f')}\colon \sO_{\Spec A}(D(f))\to\sO_{\Spec A}(D(f'))`}</MD>
      <p>
        in the obvious way: the latter ring is a further localization of the former ring. The
        restriction maps obviously commute: this is a &ldquo;presheaf on the distinguished
        base&rdquo;.
      </p>

      <Theorem num="4.1.2">
        <p>
          <em>
            The data just described give a sheaf on the distinguished base, and hence determine a
            sheaf on the <C id="topological-space">topological space</C>{' '}
            <M>{String.raw`\Spec A`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        <RunIn>4.1.3.</RunIn>This sheaf is called the <strong>structure sheaf</strong>, and will be
        denoted <M>{String.raw`\sO_{\Spec A}`}</M>, or sometimes <M>{String.raw`\sO`}</M> if the
        subscript is clear from the context. Such a topological space, with sheaf, will be called an{' '}
        <strong>affine scheme</strong> (Definition 4.3.1). The notation{' '}
        <C id="spec"><M>{String.raw`\Spec A`}</M></C> will hereafter denote the data of a topological
        space with a structure sheaf. An important lesson of Theorem 4.1.2 is not just that{' '}
        <M>{String.raw`\sO_{\Spec A}`}</M> is a sheaf, but also that the distinguished base provides
        a good way of working with <M>{String.raw`\sO_{\Spec A}`}</M>. Notice also that we have
        justified interpreting elements of <M>{String.raw`A`}</M> as functions on{' '}
        <M>{String.raw`\Spec A`}</M>.
      </p>

      <Proof>
        <p>
          We must show the base identity and base gluability axioms hold (§2.5). We show that they
          both hold for the open set that is the entire space <M>{String.raw`\Spec A`}</M>, and leave
          to you the trick which extends them to arbitrary distinguished open sets
          (Exercises 4.1.B and 4.1.C). Suppose{' '}
          <M>{String.raw`\Spec A=\cup_{i\in I}D(f_i)`}</M>, or equivalently (Exercise 3.5.B) the{' '}
          <C id="ideal">ideal</C> generated by the <M>{String.raw`f_i`}</M> is the entire ring{' '}
          <M>{String.raw`A`}</M>.
        </p>
        <p>
          (Aside: experts familiar with the equalizer exact sequence of §2.2.7 will realize that we
          are showing <C id="exact-sequence">exactness</C> of
        </p>
        <EqTag tag="4.1.3.1">{String.raw`0\to A\to\prod_{i\in I}A_{f_i}\to\prod_{i\neq j\in I}A_{f_if_j}`}</EqTag>
        <p>
          where <M>{String.raw`\{f_i\}_{i\in I}`}</M> is a set of functions with{' '}
          <M>{String.raw`(f_i)_{i\in I}=A`}</M>. Signs are involved in the right-hand map: the map{' '}
          <M>{String.raw`A_{f_i}\to A_{f_if_j}`}</M> is the &ldquo;obvious one&rdquo; if{' '}
          <M>{String.raw`i<j`}</M>, and negative of the &ldquo;obvious one&rdquo; if{' '}
          <M>{String.raw`i>j`}</M>. Base identity corresponds to injectivity at{' '}
          <M>{String.raw`A`}</M>, and gluability corresponds to exactness at{' '}
          <M>{String.raw`\prod_i A_{f_i}`}</M>.)
        </p>
        <p>
          We check identity on the base. Suppose that{' '}
          <M>{String.raw`\Spec A=\cup_{i\in I}D(f_i)`}</M> where <M>{String.raw`i`}</M> runs over
          some index set <M>{String.raw`I`}</M>. Then there is some finite subset of{' '}
          <M>{String.raw`I`}</M>, which we name <M>{String.raw`\{1,\dots,n\}`}</M>, such that{' '}
          <M>{String.raw`\Spec A=\cup_{i=1}^n D(f_i)`}</M>, i.e.,{' '}
          <M>{String.raw`(f_1,\dots,f_n)=A`}</M> (<C id="quasicompact">quasicompactness</C> of{' '}
          <M>{String.raw`\Spec A`}</M>, Exercise 3.5.C). Suppose we are given{' '}
          <M>{String.raw`s\in A`}</M> such that{' '}
          <M>{String.raw`\mathrm{res}_{\Spec A,D(f_i)}\,s=0`}</M> in <M>{String.raw`A_{f_i}`}</M> for
          all <M>{String.raw`i`}</M>. We wish to show that <M>{String.raw`s=0`}</M>. The fact that{' '}
          <M>{String.raw`\mathrm{res}_{\Spec A,D(f_i)}\,s=0`}</M> in <M>{String.raw`A_{f_i}`}</M>{' '}
          implies that there is some <M>{String.raw`m`}</M> such that for each{' '}
          <M>{String.raw`i\in\{1,\dots,n\}`}</M>, <M>{String.raw`f_i^m s=0`}</M>. Now{' '}
          <M>{String.raw`(f_1^m,\dots,f_n^m)=A`}</M> (for example, from{' '}
          <M>{String.raw`\Spec A=\cup D(f_i)=\cup D(f_i^m)`}</M>), so there are{' '}
          <M>{String.raw`r_i\in A`}</M> with <M>{String.raw`\sum_{i=1}^n r_if_i^m=1`}</M> in{' '}
          <M>{String.raw`A`}</M>, from which
        </p>
        <MD>{String.raw`s=\left(\sum r_if_i^m\right)s=\sum r_i(f_i^m s)=0.`}</MD>
        <p>
          Thus we have checked the &ldquo;base identity&rdquo; axiom for{' '}
          <M>{String.raw`\Spec A`}</M>.
        </p>

        <Exercise num="4.1.B">
          <p>
            Make tiny changes to the above argument to show base identity for any distinguished open{' '}
            <M>{String.raw`D(f)`}</M>. (Hint: judiciously replace <M>{String.raw`A`}</M> by{' '}
            <M>{String.raw`A_f`}</M> in the above argument.)
          </p>
        </Exercise>

        <p>
          We next show base gluability. (Serre has described this as a &ldquo;partition of
          unity&rdquo; argument, and if you look at it in the right way, his insight is very
          enlightening.) Suppose again <M>{String.raw`\cup_{i\in I}D(f_i)=\Spec A`}</M>, where{' '}
          <M>{String.raw`I`}</M> is an index set (possibly horribly infinite). Suppose we are given
          elements in each <M>{String.raw`A_{f_i}`}</M> that agree on the overlaps{' '}
          <M>{String.raw`A_{f_if_j}`}</M>. Note that intersections of distinguished open sets are
          also distinguished open sets.
        </p>
        <p>
          Assume first that <M>{String.raw`I`}</M> is finite, say{' '}
          <M>{String.raw`I=\{1,\dots,n\}`}</M>. We have elements{' '}
          <M>{String.raw`a_i/f_i^{\ell_i}\in A_{f_i}`}</M> agreeing on overlaps{' '}
          <M>{String.raw`A_{f_if_j}`}</M> (see Figure 4.1(a)). Letting{' '}
          <M>{String.raw`g_i=f_i^{\ell_i}`}</M>, using <M>{String.raw`D(f_i)=D(g_i)`}</M>, we can
          simplify notation by considering our elements as of the form{' '}
          <M>{String.raw`a_i/g_i\in A_{g_i}`}</M> (Figure 4.1(b)).
        </p>

        <Fig id="4.1" />
        <Expand kind="widget" title="Step through the four panels of Figure 4.1">
          <p>
            Nothing at all happens in panels (a) to (d) except renaming; the whole content of
            gluability is squeezed into the very last step, where a partition of unity{' '}
            <M>{String.raw`1=\sum r_ih_i`}</M> converts local data into one global element.
          </p>
          <GluabilityStages />
        </Expand>

        <p>
          The fact that <M>{String.raw`a_i/g_i`}</M> and <M>{String.raw`a_j/g_j`}</M> &ldquo;agree on
          the overlap&rdquo; (i.e., in <M>{String.raw`A_{g_ig_j}`}</M>) means that for some{' '}
          <M>{String.raw`m_{ij}`}</M>,
        </p>
        <MD>{String.raw`(g_ig_j)^{m_{ij}}(g_ja_i-g_ia_j)=0`}</MD>
        <p>
          in <M>{String.raw`A`}</M>. By taking <M>{String.raw`m=\max m_{ij}`}</M> (here we use the
          finiteness of <M>{String.raw`I`}</M>), we can simplify notation:
        </p>
        <MD>{String.raw`(g_ig_j)^{m}(g_ja_i-g_ia_j)=0`}</MD>
        <p>
          for all <M>{String.raw`i,j`}</M> (Figure 4.1(c)). Let{' '}
          <M>{String.raw`b_i=a_ig_i^m`}</M> for all <M>{String.raw`i`}</M>, and{' '}
          <M>{String.raw`h_i=g_i^{m+1}`}</M> (so <M>{String.raw`D(h_i)=D(g_i)`}</M>). Then we can
          simplify notation even more (Figure 4.1(d)): on each <M>{String.raw`D(h_i)`}</M>, we have a
          function <M>{String.raw`b_i/h_i`}</M>, and the overlap condition is
        </p>
        <EqTag tag="4.1.3.2">{String.raw`h_jb_i=h_ib_j.`}</EqTag>
        <p>
          Now <M>{String.raw`\cup_i D(h_i)=\Spec A`}</M>, implying that{' '}
          <M>{String.raw`1=\sum_{i=1}^n r_ih_i`}</M> for some <M>{String.raw`r_i\in A`}</M>. Define
        </p>
        <EqTag tag="4.1.3.3">{String.raw`r=\sum r_ib_i.`}</EqTag>
        <p>
          This will be the element of <M>{String.raw`A`}</M> that restricts to each{' '}
          <M>{String.raw`b_j/h_j`}</M>. Indeed, from the overlap condition (4.1.3.2),
        </p>
        <MD>{String.raw`rh_j=\sum_i r_ib_ih_j=\sum_i r_ih_ib_j=b_j.`}</MD>
        <p>
          We next deal with the case where <M>{String.raw`I`}</M> is infinite. Choose a finite subset{' '}
          <M>{String.raw`\{1,\dots,n\}\subset I`}</M> with <M>{String.raw`(f_1,\dots,f_n)=A`}</M> (or
          equivalently, use quasicompactness of <M>{String.raw`\Spec A`}</M> to choose a finite
          subcover by <M>{String.raw`D(f_i)`}</M>). Construct <M>{String.raw`r`}</M> as above, using
          (4.1.3.3). We will show that for any <M>{String.raw`z\in I-\{1,\dots,n\}`}</M>,{' '}
          <M>{String.raw`r`}</M> restricts to the desired element <M>{String.raw`a_z`}</M> of{' '}
          <M>{String.raw`A_{f_z}`}</M>. Repeat the entire process above with{' '}
          <M>{String.raw`\{1,\dots,n,z\}`}</M> in place of <M>{String.raw`\{1,\dots,n\}`}</M>, to
          obtain <M>{String.raw`r'\in A`}</M> which restricts to <M>{String.raw`a_i`}</M> for{' '}
          <M>{String.raw`i\in\{1,\dots,n,z\}`}</M>. Then by the base identity axiom,{' '}
          <M>{String.raw`r'=r`}</M>. (Note that we use base identity to <em>prove</em> base
          gluability. This is an example of how the identity axiom is somehow &ldquo;prior&rdquo; to
          the gluability axiom.) Hence <M>{String.raw`r`}</M> restricts to{' '}
          <M>{String.raw`a_z/f_z^{\ell_z}`}</M> as desired.
        </p>

        <Exercise num="4.1.C">
          <p>
            Alter this argument appropriately to show base gluability for any distinguished open{' '}
            <M>{String.raw`D(f)`}</M>.
          </p>
        </Exercise>

        <p>We have now completed the proof of Theorem 4.1.2.</p>
      </Proof>

      <p>
        The following generalization of Theorem 4.1.2 will be essential in the definition of a{' '}
        <em><C id="quasicoherent-sheaf">quasicoherent sheaf</C></em> in{' '}
        <Ref to="/ch13">Chapter 13</Ref>.
      </p>

      <Exercise num="4.1.D" title="Important exercise/definition">
        <p>
          Suppose <M>{String.raw`M`}</M> is an <C id="module"><M>{String.raw`A`}</M>-module</C>. Show
          that the following construction describes a sheaf <M>{String.raw`\widetilde{M}`}</M> on the
          distinguished base. Define <M>{String.raw`\widetilde{M}(D(f))`}</M> to be the localization
          of <M>{String.raw`M`}</M> at the multiplicative set of all functions that do not vanish
          outside of <M>{String.raw`V(f)`}</M>. Define restriction maps{' '}
          <M>{String.raw`\mathrm{res}_{D(f),D(g)}`}</M> in the analogous way to{' '}
          <M>{String.raw`\sO_{\Spec A}`}</M>. Show that this defines a sheaf on the distinguished
          base, and hence a sheaf on <M>{String.raw`\Spec A`}</M>. Then show that this is an{' '}
          <C id="o-module"><M>{String.raw`\sO_{\Spec A}`}</M>-module</C>.
        </p>
      </Exercise>

      <Remark num="4.1.4">
        <p>
          In the course of answering the previous exercise, you will show that if{' '}
          <M>{String.raw`(f_i)_{i\in I}=A`}</M>,
        </p>
        <MD>{String.raw`0\to M\to\prod_{i\in I}M_{f_i}\to\prod_{i\neq j\in I}M_{f_if_j}`}</MD>
        <p>
          (cf. (4.1.3.1)) is exact. In particular, <M>{String.raw`M`}</M> can be identified with a
          specific submodule of <M>{String.raw`M_{f_1}\times\cdots\times M_{f_r}`}</M>. Even though{' '}
          <M>{String.raw`M\to M_{f_i}`}</M> may not be an inclusion for any{' '}
          <M>{String.raw`f_i`}</M>, <M>{String.raw`M\to M_{f_1}\times\cdots\times M_{f_r}`}</M>{' '}
          <em>is</em> an inclusion. This will be useful later: we will want to show that if{' '}
          <M>{String.raw`M`}</M> has some nice property, then <M>{String.raw`M_f`}</M> does too,
          which will be easy. We will also want to show that if{' '}
          <M>{String.raw`(f_1,\dots,f_n)=A`}</M>, and the <M>{String.raw`M_{f_i}`}</M> have this
          property, then <M>{String.raw`M`}</M> does too. This idea will be made precise in the
          Affine Communication Lemma 5.3.2.
        </p>
      </Remark>

      <Expand kind="widget" title="One localisation forgets; all of them together forget nothing">
        <p>
          This is the mechanism that makes &ldquo;check it on an affine cover&rdquo; a legal move for
          the rest of the book. The individual restriction maps may each have a kernel; the
          product map does not.
        </p>
        <ProductInclusionWidget />
      </Expand>

      <Remark num="4.1.5" star={1}>
        <p>
          Definition 4.1.1 and Theorem 4.1.2 suggests a potentially slick way of describing sections
          of <M>{String.raw`\sO_{\Spec A}`}</M> over <em>any</em> open subset: perhaps{' '}
          <M>{String.raw`\sO_{\Spec A}(U)`}</M> is the localization of <M>{String.raw`A`}</M> at the
          multiplicative set of all functions that do not vanish at any point of{' '}
          <M>{String.raw`U`}</M>. This is not true. A counterexample (that you will later be able to
          make precise): let <M>{String.raw`\Spec A`}</M> be two copies of{' '}
          <M>{String.raw`\A^2_k`}</M> glued together at their origins (see (24.4.8.1) for explicit
          equations) and let <M>{String.raw`U`}</M> be the complement of the origin(s). Then the
          function which is <M>{String.raw`1`}</M> on the first copy of{' '}
          <M>{String.raw`\A^2_k\setminus\{(0,0)\}`}</M> and <M>{String.raw`0`}</M> on the second copy
          of <M>{String.raw`\A^2_k\setminus\{(0,0)\}`}</M> is not of this form. (Follow-up question:
          why would this discussion not work for two copies of <M>{String.raw`\A^1_k`}</M> glued at a
          point?)
        </p>
      </Remark>

      <Expand kind="widget" title="Why the slick description fails: two planes glued at a point">
        <p>
          The gears here: a section is a <em>compatible family</em>, not a single formula. Deleting a
          point from a plane leaves it connected, so the two punctured planes are two separate
          connected pieces, and a section may take unrelated values on them. Deleting a point from a
          line splits it in two, and the halves are themselves distinguished opens — which is why
          the counterexample needs dimension two.
        </p>
        <TwoPlanesGluedWidget />
      </Expand>

      <p id="n4.1.6">
        <RunIn>4.1.6. List of five recurring (counter)examples.</RunIn>The example of two planes
        meeting at a point will appear many times as an example or a counterexample. This is as good
        a time as any to collect a list of those examples that will repeatedly come up (often in
        counterexamples). Many of these you will not have the language to understand yet, but you can
        come back to this list later.
      </p>
      <p>
        <em>
          (The cone over) the quadric surface, <M>{String.raw`\Spec A`}</M> and{' '}
          <M>{String.raw`\Proj A`}</M> where <M>{String.raw`A=k[w,x,y,z]/(wz-xy)`}</M>:
        </em>{' '}
        §4.4.12, Exercise 5.4.D, Exercise 5.4.I, Exercise 5.4.L, Exercise 6.5.H, §8.2.2, §8.2.9,
        §9.6.2, Exercise 11.2.D, §12.1.D, Exercise 12.1.E, §12.2.14, Exercise 12.3.D, §12.5.13,
        Exercise 14.2.O, Exercise 14.2.R, Exercise 14.2.U, Exercise 19.8.B, Exercise 19.10.J,
        §19.10.7, Exercise 22.4.N, §22.4.11 .
      </p>
      <p>
        <em>Two planes meeting at a point:</em> §4.1.5, Exercise 18.5.B, Exercise 18.6.U,
        Exercise 24.4.I, §24.4.10, Exercise 24.6.E, Exercise 26.1.G, §26.1.6, §26.2.2, §26.2.12,
        §26.3.2, §26.3.4.
      </p>
      <p>
        <em>
          Affine space minus the origin: <M>{String.raw`\A^n-0`}</M>; its inclusion in{' '}
          <M>{String.raw`\A^n`}</M>; and <M>{String.raw`\A^n`}</M> with doubled origin; each with{' '}
          <M>{String.raw`n=1,2,\infty`}</M>:
        </em>{' '}
        Exercise 3.6.G, §3.6.18, §4.4.1, §4.4.3, §4.4.5, Exercise 4.4.B, Exercise 4.4.C,
        Exercise 5.1.J, §7.3.9, §10.1.1, Exercise 10.1.D, §10.1.8, Exercise 10.2.C, Exercise 10.2.D,
        Exercise 12.7.B, Exercise 12.7.C, Exercise 18.3.A.
      </p>
      <p>
        <em>
          Infinite disjoint unions of schemes (especially{' '}
          <M>{String.raw`\coprod\Spec k[x]/(x^n)`}</M>):
        </em>{' '}
        Exercise 4.3.E, §4.4.4, Exercise 5.2.E, Example 4 of §8.3.2, Caution/example 8.3.11,
        Exercise 13.3.I, §29.2.7.
      </p>
      <p>
        <em>
          <M>{String.raw`\Spec\overline{\Q}\to\Spec\Q`}</M>:
        </em>{' '}
        comment after Corollary 7.2.2, §7.3.10, §7.3.14, Warning 9.1.4, Exercise 9.2.E,
        Exercise 9.4.C.
      </p>
    </Section>
  )
}
