import { useState } from 'react'
import {
  M, MD, Section, C, Expand, Fig, RunIn, Cite, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Figure 4.2: how much of a polynomial survives in `C[x]/(x^n)`. */
function FuzzOnALine() {
  const [n, setN] = useState(2)
  const [c0, setC0] = useState(3)
  const [c1, setC1] = useState(-2)
  const [c2, setC2] = useState(1)
  const [c3, setC3] = useState(4)

  const c = [c0, c1, c2, c3]
  const term = (k: number, v: number) => {
    if (v === 0) return null
    const coef = k === 0 ? `${v}` : v === 1 ? '' : v === -1 ? '-' : `${v}`
    const pow = k === 0 ? '' : k === 1 ? 'x' : `x^{${k}}`
    return `${coef}${pow}`
  }
  const join = (ts: (string | null)[]) => {
    const kept = ts.filter((t): t is string => t != null)
    if (!kept.length) return '0'
    return kept.reduce((a, b) => (b.startsWith('-') ? `${a} ${b}` : `${a} + ${b}`))
  }
  const full = join(c.map((v, k) => term(k, v)))
  const image = join(c.slice(0, n).map((v, k) => term(k, v)))
  const derivatives = ['value at 0', 'first derivative', 'second derivative', 'third derivative']
    .slice(0, n)
    .join(', ')

  return (
    <WidgetFrame
      title="What C[x]/(xⁿ) remembers"
      onReset={() => { setN(2); setC0(3); setC1(-2); setC2(1); setC3(4) }}
      caption={
        <>
          At <M>{String.raw`n=1`}</M> the quotient is <M>{String.raw`\C`}</M> itself and the picture
          is a bare point. Each extra power of <M>{String.raw`x`}</M> you refuse to kill lets the
          quotient remember one more derivative, and the fuzz grows to match. The picture is nested
          exactly the way the ring maps are.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={4} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`c_0`}</M>} value={c0} onChange={setC0} min={-5} max={5} />
        <Slider label={<M>{String.raw`c_1`}</M>} value={c1} onChange={setC1} min={-5} max={5} />
        <Slider label={<M>{String.raw`c_2`}</M>} value={c2} onChange={setC2} min={-5} max={5} />
        <Slider label={<M>{String.raw`c_3`}</M>} value={c3} onChange={setC3} min={-5} max={5} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-0.9, 0.9]} height={140}>
        <Seg from={[-2.4, 0]} to={[2.4, 0]} stroke="#44403c" width={1.4} />
        {[1, 2, 3, 4].filter((k) => k <= n && k >= 2).map((k) => (
          <ParamCurve
            key={k}
            x={(t) => 0.11 * (k - 1) * Math.cos(t)}
            y={(t) => 0.11 * (k - 1) * Math.sin(t)}
            t0={0}
            t1={2 * Math.PI}
            stroke="#7c3aed"
            dash="3 3"
            closed
          />
        ))}
        <Dot x={0} y={0} r={3.5} />
        <Note x={0.22} y={0.55}>{`Spec C[x]/(x^${n})`}</Note>
        <Note x={1.6} y={-0.5}>{'Spec C[x] = A¹'}</Note>
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`f(x)=`}</M>} value={<M>{full}</M>} />
        <Readout label={<M>{String.raw`\text{image in }\C[x]/(x^{${n}})=`}</M>} value={<M>{image}</M>} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\dim_\C \C[x]/(x^{${n}})`}</M>} value={n} />
        <Readout label="remembers" value={derivatives} />
      </Row>
    </WidgetFrame>
  )
}

type FuzzKind = 'point' | 'circle' | 'bigcircle' | 'xline' | 'box' | 'wideslab' | 'widebox' | 'axisplusfuzz'

const FUZZ: Record<string, { label: string; kind: FuzzKind; basis: string; dim: string }> = {
  'm': { label: '(x, y)', kind: 'point', basis: String.raw`1`, dim: '1' },
  'm2': { label: '(x, y)²', kind: 'circle', basis: String.raw`1,\ x,\ y`, dim: '3' },
  'm3': { label: '(x, y)³', kind: 'bigcircle', basis: String.raw`1,\ x,\ y,\ x^2,\ xy,\ y^2`, dim: '6' },
  'x2y': { label: '(x², y)', kind: 'xline', basis: String.raw`1,\ x`, dim: '2' },
  'x2y2': { label: '(x², y²)', kind: 'box', basis: String.raw`1,\ x,\ y,\ xy`, dim: '4' },
  'y2': { label: '(y²)', kind: 'wideslab', basis: String.raw`x^a,\ x^ay\ (a\ge 0)`, dim: '∞' },
  'x5y3': { label: '(x⁵, y³)', kind: 'widebox', basis: String.raw`x^ay^b,\ a\le 4,\ b\le 2`, dim: '15' },
  'y2xy': { label: '(y², xy)', kind: 'axisplusfuzz', basis: String.raw`x^a\ (a\ge0),\ y`, dim: '∞' },
}

/** Figures 4.3 and 4.4: the shape of the fuzz cut out by a monomial-ish ideal. */
function FuzzShapes({ initial = 'm2' }: { initial?: string }) {
  const [id, setId] = useState(initial)
  const [showBasis, setShowBasis] = useState(true)
  const e = FUZZ[id]

  const dashed = '4 3'
  const picture = () => {
    switch (e.kind) {
      case 'point':
        return <Dot x={0} y={0} r={3.6} />
      case 'circle':
        return (
          <>
            <ParamCurve x={(t) => 0.45 * Math.cos(t)} y={(t) => 0.45 * Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#7c3aed" />
            <Dot x={0} y={0} r={3.2} />
          </>
        )
      case 'bigcircle':
        return (
          <>
            <ParamCurve x={(t) => 0.8 * Math.cos(t)} y={(t) => 0.8 * Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#7c3aed" />
            <Dot x={0} y={0} r={3.2} />
          </>
        )
      case 'xline':
        return (
          <>
            <Seg from={[-0.55, 0.16]} to={[0.55, 0.16]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-0.55, -0.16]} to={[0.55, -0.16]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-0.55, -0.16]} to={[-0.55, 0.16]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[0.55, -0.16]} to={[0.55, 0.16]} dash={dashed} stroke="#7c3aed" />
            <Dot x={0} y={0} r={3.2} />
          </>
        )
      case 'box':
        return (
          <>
            <Seg from={[-0.5, 0.5]} to={[0.5, 0.5]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-0.5, -0.5]} to={[0.5, -0.5]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-0.5, -0.5]} to={[-0.5, 0.5]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[0.5, -0.5]} to={[0.5, 0.5]} dash={dashed} stroke="#7c3aed" />
            <Dot x={0} y={0} r={3.2} />
          </>
        )
      case 'wideslab':
        return (
          <>
            <Seg from={[-1.9, 0.22]} to={[1.9, 0.22]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-1.9, -0.22]} to={[1.9, -0.22]} dash={dashed} stroke="#7c3aed" />
          </>
        )
      case 'widebox':
        return (
          <>
            <Seg from={[-1.1, 0.45]} to={[1.1, 0.45]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-1.1, -0.45]} to={[1.1, -0.45]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[-1.1, -0.45]} to={[-1.1, 0.45]} dash={dashed} stroke="#7c3aed" />
            <Seg from={[1.1, -0.45]} to={[1.1, 0.45]} dash={dashed} stroke="#7c3aed" />
            <Dot x={0} y={0} r={3.2} />
          </>
        )
      case 'axisplusfuzz':
        return (
          <>
            <Seg from={[-1.9, 0]} to={[1.9, 0]} stroke="#44403c" width={1.6} />
            <Dot x={0} y={0} r={7} fill="#a8a29e" />
          </>
        )
    }
  }

  return (
    <WidgetFrame
      title="Picturing quotients of C[x, y]"
      onReset={() => { setId(initial); setShowBasis(true) }}
      caption={
        <>
          &ldquo;Now it becomes more an art than a science&rdquo;: the shape of the fuzz records{' '}
          <em>which</em> derivatives the quotient keeps. Round fuzz privileges no direction; fuzz
          drawn only along <M>{String.raw`x`}</M> means only <M>{String.raw`\partial/\partial x`}</M>{' '}
          survives. The dimension count on the right is the number of monomials the quotient keeps.
        </>
      }
    >
      <Row>
        <Choice
          value={id}
          onChange={setId}
          options={Object.entries(FUZZ).map(([k, v]) => ({ value: k, label: v.label }))}
        />
      </Row>
      <Plot xDomain={[-2.1, 2.1]} yDomain={[-1.05, 1.05]} height={170}>
        <Axes ticks={false} />
        {picture()}
      </Plot>
      <Row>
        <Readout label={<M>{String.raw`\Spec\C[x,y]/`}</M>} value={e.label} />
        <Readout label={<M>{String.raw`\dim_\C`}</M>} value={e.dim} />
        <Toggle label="monomial basis" value={showBasis} onChange={setShowBasis} />
      </Row>
      {showBasis && (
        <p className="text-[13px] text-stone-600">
          A basis of the quotient: <M>{e.basis}</M>.
        </p>
      )}
    </WidgetFrame>
  )
}

/** Figure 4.5: two intersection points colliding into one double point. */
function ParabolaMeetsLine() {
  const [c100, setC100] = useState(60)
  const c = c100 / 100
  const roots = c > 0 ? [-Math.sqrt(c), Math.sqrt(c)] : c === 0 ? [0] : []
  const ideal = String.raw`(y-x^2,\ y-${c.toFixed(2)}) = (y-${c.toFixed(2)},\ x^2-${c.toFixed(2)})`

  return (
    <WidgetFrame
      title="The parabola meets a horizontal line"
      onReset={() => setC100(60)}
      caption={
        <>
          The scheme-theoretic intersection is{' '}
          <M>{String.raw`\Spec\C[x,y]/(y-x^2,\,y-c)\cong\Spec\C[x]/(x^2-c)`}</M>, which has{' '}
          <M>{String.raw`\dim_\C=2`}</M> for <em>every</em> value of <M>{String.raw`c`}</M>. For{' '}
          <M>{String.raw`c>0`}</M> that is two reduced points; at <M>{String.raw`c=0`}</M> the two
          points collide and the length-2 information survives as fuzz in the{' '}
          <M>{String.raw`x`}</M>-direction; for <M>{String.raw`c<0`}</M> there are no real points at
          all but the <M>{String.raw`\C`}</M>-points are still two.
        </>
      }
    >
      <Row>
        <Slider
          label={<>line <M>{String.raw`y=c`}</M></>}
          value={c100}
          onChange={setC100}
          min={-50}
          max={150}
          format={(v) => (v / 100).toFixed(2)}
        />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-0.6, 1.6]} height={220}>
        <Axes grid />
        <Curve f={(x) => x * x} stroke="#7c3aed" />
        <Seg from={[-1.6, c]} to={[1.6, c]} stroke="#0f766e" width={2} dash="6 3" />
        {roots.map((r, i) => (
          <Dot key={i} x={r} y={c} r={c === 0 ? 6 : 4} fill={c === 0 ? '#a8a29e' : '#1c1917'} />
        ))}
        {c === 0 && <Note x={0.15} y={0.18}>double point: fuzz along x</Note>}
      </Plot>
      <Row>
        <Readout label="ideal of the intersection" value={<M>{ideal}</M>} />
        <Readout label="real points" value={roots.length} />
        <Readout label={<M>{String.raw`\dim_\C`}</M>} value={2} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S42() {
  return (
    <Section num="4.2" title="Visualizing schemes II: nilpotents">
      <p className="italic text-stone-600">
        The price of metaphor is eternal vigilance.
      </p>
      <p className="text-right text-stone-600">
        — A. Rosenbluth and N. Wiener (attribution by <Cite k="Leo" at="p. 4" />)
      </p>

      <p>
        In §3.3, we discussed how to visualize the underlying set of schemes, adding in{' '}
        <C id="generic-point">generic points</C> to our previous intuition of &ldquo;classical&rdquo;
        (or <C id="closed-point">closed</C>) points. Our later discussion of the{' '}
        <C id="zariski-topology">Zariski topology</C> fit well with that picture. In our definition
        of the &ldquo;affine scheme&rdquo; <M>{String.raw`(\Spec A,\sO_{\Spec A})`}</M>, we have the
        additional information of <C id="nilpotent">nilpotents</C>, which are invisible on the level
        of points (§3.2.11), so now we figure out to picture them. We will then readily be able to
        glue them together to picture schemes in general, once we have made the appropriate
        definitions. As we are building intuition, we cannot be rigorous or precise.
      </p>
      <p>As motivation, note that we have incidence-reversing bijections</p>
      <MD>{String.raw`\begin{array}{rcll}
\text{maximal ideals of }A & \longleftrightarrow & \text{closed points of }\Spec A & \text{(Exercise 3.6.I)}\\[6pt]
\text{prime ideals of }A & \longleftrightarrow & \text{irreducible closed subsets of }\Spec A & \text{(Exercise 3.7.E)}\\[6pt]
\text{radical ideals of }A & \longleftrightarrow & \text{closed subsets of }\Spec A & \text{(Theorem 3.7.1)}
\end{array}`}</MD>
      <p>
        If we take the things on the right as &ldquo;pictures&rdquo;, our goal is to figure out how
        to picture ideals that are not <C id="radical-ideal">radical</C>:
      </p>
      <MD>{String.raw`\text{ideals of }A\ \longleftrightarrow\ \text{???}`}</MD>
      <p>
        (We will later fill this in rigorously in a different way with the notion of a{' '}
        <em><C id="closed-subscheme">closed subscheme</C></em>, the scheme-theoretic version of
        closed subsets, <Ref to="/ch08">§8.1</Ref>. But our goal now is to create a picture.)
      </p>
      <p>
        As motivation, when we see the expression,{' '}
        <M>{String.raw`\Spec\C[x]/(x(x-1)(x-2))`}</M>, we immediately interpret it as a closed subset
        of <M>{String.raw`\A^1_\C`}</M>, namely <M>{String.raw`\{0,1,2\}`}</M>. In particular, that
        the map <M>{String.raw`\C[x]\to\C[x]/(x(x-1)(x-2))`}</M> can be interpreted (via the{' '}
        <C id="chinese-remainder-theorem">Chinese Remainder Theorem</C>) as: take a function on{' '}
        <M>{String.raw`\A^1`}</M>, and restrict it to the three points{' '}
        <M>{String.raw`0`}</M>, <M>{String.raw`1`}</M>, and <M>{String.raw`2`}</M>.
      </p>
      <p>
        This will guide us in how to visualize a nonradical ideal. The simplest example to consider
        is <M>{String.raw`\Spec\C[x]/(x^2)`}</M> (Exercise 3.2.A(a)). As a subset of{' '}
        <M>{String.raw`\A^1`}</M>, it is just the origin <M>{String.raw`0=[(x)]`}</M>, which we are
        used to thinking of as <M>{String.raw`\Spec\C[x]/(x)`}</M> (i.e., corresponding to the ideal{' '}
        <M>{String.raw`(x)`}</M>, not <M>{String.raw`(x^2)`}</M>). We want to enrich this picture in
        some way. We should picture <M>{String.raw`\C[x]/(x^2)`}</M> in terms of the information the{' '}
        <C id="quotient-ring">quotient</C> remembers. The image of a polynomial{' '}
        <M>{String.raw`f(x)`}</M> is the information of its value at <M>{String.raw`0`}</M>, and its
        derivative (cf. Exercise 3.2.T). We thus picture this as being the point, plus a little bit
        more — a little bit of infinitesimal &ldquo;fuzz&rdquo; on the point (see Figure 4.2). The
        sequence of restrictions <M>{String.raw`\C[x]\to\C[x]/(x^2)\to\C[x]/(x)`}</M> should be
        interpreted as nested pictures.
      </p>
      <MD>{String.raw`\begin{array}{ccc}
\C[x] & \longrightarrow\ \C[x]/(x^2)\ \longrightarrow & \C[x]/(x)\\[10pt]
f(x) & \longmapsto & f(0),
\end{array}`}</MD>
      <p>
        Similarly, <M>{String.raw`\C[x]/(x^3)`}</M> remembers even more information — the second
        derivative as well. Thus we picture this as the point <M>{String.raw`0`}</M> with even more
        fuzz.
      </p>

      <Fig id="4.2" />
      <Expand kind="widget" title="Grow the fuzz one derivative at a time">
        <p>
          The gears: a quotient map is a forgetting machine, and{' '}
          <M>{String.raw`\C[x]\to\C[x]/(x^n)`}</M> forgets everything about a polynomial except its
          first <M>{String.raw`n`}</M> Taylor coefficients at the origin. Turn{' '}
          <M>{String.raw`n`}</M> up and watch both the surviving data and the drawn fuzz grow
          together.
        </p>
        <FuzzOnALine />
      </Expand>

      <p>
        More subtleties arise in two dimensions (see Figure 4.3). Consider
      </p>
      <MD>{String.raw`\Spec\C[x,y]/(x,y)^2,`}</MD>
      <p>which is sandwiched between two rings we know well:</p>
      <MD>{String.raw`\begin{array}{ccc}
\C[x,y] & \longrightarrow\ \C[x,y]/(x,y)^2\ \longrightarrow & \C[x,y]/(x,y)\\[10pt]
f(x,y) & \longmapsto & f(0).
\end{array}`}</MD>
      <p>
        Again, taking the quotient by <M>{String.raw`(x,y)^2`}</M> remembers the first derivative,
        &ldquo;in all directions&rdquo;. We picture this as fuzz around the point, in the shape of a
        circle (no direction is privileged). Similarly, <M>{String.raw`(x,y)^3`}</M> remembers the
        second derivative &ldquo;in all directions&rdquo; — bigger circular fuzz.
      </p>
      <p>
        Consider instead the ideal <M>{String.raw`(x^2,y)`}</M>. What it remembers is the derivative
        only in the <M>{String.raw`x`}</M> direction — given a polynomial, we remember its value at{' '}
        <M>{String.raw`0`}</M>, and the coefficient of <M>{String.raw`x`}</M>. We remember this by
        picturing the fuzz only in the <M>{String.raw`x`}</M> direction.
      </p>
      <p>
        This gives us some handle on picturing more things of this sort, but now it becomes more an
        art than a science. For example, <M>{String.raw`\Spec\C[x,y]/(x^2,y^2)`}</M> we might picture
        as a fuzzy square around the origin. (Could you believe that this square is circumscribed by
        the circular fuzz <M>{String.raw`\Spec\C[x,y]/(x,y)^3`}</M>, and inscribed by the circular
        fuzz <M>{String.raw`\Spec\C[x,y]/(x,y)^2`}</M>?) One feature of this example is that given
        two ideals <M>{String.raw`I`}</M> and <M>{String.raw`J`}</M> of a ring{' '}
        <M>{String.raw`A`}</M> (such as <M>{String.raw`\C[x,y]`}</M>), your fuzzy picture of{' '}
        <M>{String.raw`\Spec A/(I,J)`}</M> should be the &ldquo;intersection&rdquo; of your picture
        of <M>{String.raw`\Spec A/I`}</M> and <M>{String.raw`\Spec A/J`}</M> in{' '}
        <M>{String.raw`\Spec A`}</M>. (You will make this precise in Exercise 8.1.J(a).) For example,{' '}
        <M>{String.raw`\Spec\C[x,y]/(x^2,y^2)`}</M> should be the intersection of two thickened
        lines. (How would you picture <M>{String.raw`\Spec\C[x,y]/(x^5,y^3)`}</M>?{' '}
        <M>{String.raw`\Spec\C[x,y,z]/(x^3,y^4,z^5,(x+y+z)^2)`}</M>?{' '}
        <M>{String.raw`\Spec\C[x,y]/((x,y)^5,y^3)`}</M>?)
      </p>

      <Fig id="4.3" />
      <Expand kind="widget" title="Choose an ideal, watch the fuzz change shape">
        <p>
          Two knobs are really being turned at once here: which monomials survive in the quotient,
          and which directions the surviving derivatives point in. Compare{' '}
          <M>{String.raw`(x,y)^2`}</M> (round) with <M>{String.raw`(x^2,y)`}</M> (flat along{' '}
          <M>{String.raw`x`}</M>) with <M>{String.raw`(x^2,y^2)`}</M> (the square that is
          simultaneously inside <M>{String.raw`(x,y)^3`}</M>&rsquo;s circle and outside{' '}
          <M>{String.raw`(x,y)^2`}</M>&rsquo;s).
        </p>
        <FuzzShapes />
      </Expand>

      <p>
        One final example that will motivate us in <Ref to="/ch05">§5.5</Ref> is{' '}
        <M>{String.raw`\Spec\C[x,y]/(y^2,xy)`}</M>. Knowing what a polynomial in{' '}
        <M>{String.raw`\C[x,y]`}</M> is modulo <M>{String.raw`(y^2,xy)`}</M> is the same as knowing
        its value on the <M>{String.raw`x`}</M>-axis, as well as first-order differential information
        around the origin. This is worth thinking through carefully: do you see how this information
        is captured (however imperfectly) in Figure 4.4?
      </p>

      <Fig id="4.4" />
      <Expand kind="widget" title="The x-axis with a fat point at the origin">
        <p>
          Set <M>{String.raw`\C[x,y]/(y^2,xy)`}</M> beside its neighbours in the same widget. A
          monomial <M>{String.raw`x^ay^b`}</M> survives iff it is not in the ideal: here everything{' '}
          <M>{String.raw`x^a`}</M> survives (the whole <M>{String.raw`x`}</M>-axis) and{' '}
          <M>{String.raw`y`}</M> survives too, but <M>{String.raw`xy`}</M> and{' '}
          <M>{String.raw`y^2`}</M> do not — one lone extra dimension of information, sitting at the
          origin. That is the blob in the figure.
        </p>
        <FuzzShapes initial="y2xy" />
      </Expand>

      <p>
        Our pictures capture useful information that you already have some intuition for. For
        example, consider the intersection of the parabola <M>{String.raw`y=x^2`}</M> and the{' '}
        <M>{String.raw`x`}</M>-axis (in the <M>{String.raw`xy`}</M>-plane), see Figure 4.5. You
        already have a sense that the intersection has multiplicity two. In terms of this
        visualization, we interpret this as intersecting (in <M>{String.raw`\Spec\C[x,y]`}</M>):
      </p>
      <MD>{String.raw`\begin{array}{rcl}
\Spec\C[x,y]/(y-x^2)\cap\Spec\C[x,y]/(y) &=& \Spec\C[x,y]/(y-x^2,y)\\[4pt]
&=& \Spec\C[x,y]/(y,x^2)
\end{array}`}</MD>
      <p>
        which we interpret as the fact that the parabola and line not just meet with multiplicity
        two, but that the &ldquo;multiplicity 2&rdquo; part is in the direction of the{' '}
        <M>{String.raw`x`}</M>-axis. You will make this example precise in Exercise 8.1.J(b).
      </p>

      <Fig id="4.5" />
      <Expand kind="widget" title="Slide the line and watch two points become one fat point">
        <p>
          This is the single best advertisement for nilpotents. Move the line and count: away from
          tangency you see two honest points; at tangency you see one point, but the algebra still
          reports length two, and it reports <em>in which direction</em> the missing point went.
          Nothing jumps — that continuity is what schemes buy you.
        </p>
        <ParabolaMeetsLine />
      </Expand>

      <p>
        <RunIn>4.2.1.</RunIn>We will later make the location of the fuzz somewhat more precise when
        we discuss <C id="associated-point">associated points</C> (<Ref to="/ch05">§5.5</Ref>). We
        will see that in reasonable circumstances, the fuzz is concentrated on closed subsets
        (Remark 13.7.2).
      </p>

      <p className="italic text-stone-600">
        On a bien souvent répété que la Géométrie est l&rsquo;art de bien raisonner sur des figures
        mal faites; encore ces figures, pour ne pas nous tromper, doivent-elles satisfaire à
        certaines conditions; les proportions peuvent être grossièrement altérées, mais les positions
        relatives des diverses parties ne doivent pas être bouleversées.
      </p>
      <p className="italic text-stone-600">
        It is often said that geometry is the art of reasoning well from badly made figures; however,
        these figures, if they are not to deceive us, must satisfy certain conditions; the
        proportions may be grossly altered, but the relative positions of the different parts must
        not be upset.
      </p>
      <p className="text-right text-stone-600">
        — H. Poincaré, <Cite k="Po1" at="p. 2" /> (see J. Stillwell&rsquo;s translation{' '}
        <Cite k="Po2" at="p. ix" />)
      </p>
    </Section>
  )
}
