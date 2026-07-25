import { useState } from 'react'
import {
  M, MD, Section, Exercise, C, Expand, RunIn, Fig, Cite,
  WidgetFrame, Row, Choice, Slider, Toggle, Readout, Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
  NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The family y² = x³ + tx, and two of its pullbacks. */
function PullbackFamilyWidget() {
  const [mode, setMode] = useState<'family' | 'uv' | 'fibre'>('family')
  const [t, setT] = useState(1)
  const [u, setU] = useState(1)
  const [v, setV] = useState(1)
  const tt = mode === 'uv' ? u * v : mode === 'fibre' ? 3 : t
  const f = (x: number) => x * x * x + tt * x
  return (
    <WidgetFrame
      title="Pulling back the family y² = x³ + tx"
      onReset={() => { setMode('family'); setT(1); setU(1); setV(1) }}
      caption={
        <>
          The whole family lives over <M>{String.raw`\Spec k[t]`}</M>. Pulling back along{' '}
          <M>{String.raw`\Spec k[u,v]\to\Spec k[t]`}</M>, <M>{String.raw`t\mapsto uv`}</M>, gives the
          family <M>{String.raw`y^2=x^3+uvx`}</M> over the <M>{String.raw`uv`}</M>-plane; pulling back
          along <M>{String.raw`\Spec k[t]/(t-3)\to\Spec k[t]`}</M> gives a single fiber.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'family', label: 'over k[t]' },
            { value: 'uv', label: 'pull back t = uv' },
            { value: 'fibre', label: 'set t = 3' },
          ]}
        />
        <Readout label="t" value={tt.toFixed(2)} />
      </Row>
      <Row>
        {mode === 'family' && (
          <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-4} max={4} step={0.1} />
        )}
        {mode === 'uv' && (
          <>
            <Slider label={<M>{String.raw`u`}</M>} value={u} onChange={setU} min={-3} max={3} step={0.1} />
            <Slider label={<M>{String.raw`v`}</M>} value={v} onChange={setV} min={-3} max={3} step={0.1} />
          </>
        )}
      </Row>
      <Plot xDomain={[-3, 4]} yDomain={[-4, 4]}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => (f(x) >= 0 ? Math.sqrt(f(x)) : NaN)} />
        <Curve f={(x) => (f(x) >= 0 ? -Math.sqrt(f(x)) : NaN)} />
        <Note x={-2.9} y={3.4}>y² = x³ + ({tt.toFixed(2)})x</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The four kinds of fiber of Spec Q[y] → Spec Q[x], x ↦ y². */
type FibKey = '1' | '0' | '-1' | 'gen'
const FIBERS: Record<FibKey, { at: string; answer: string; kind: string }> = {
  '1': {
    at: 'the point [(x − 1)]',
    answer: 'Spec Q[y]/(y − 1) ⊔ Spec Q[y]/(y + 1)',
    kind: 'two distinct reduced points',
  },
  '0': {
    at: 'the point [(x)]',
    answer: 'Spec Q[y]/(y²)',
    kind: 'one nonreduced point (a doubled point)',
  },
  '-1': {
    at: 'the point [(x + 1)]',
    answer: 'Spec Q[y]/(y² + 1) = Spec Q(i)',
    kind: 'one reduced point, residue field of degree 2',
  },
  gen: {
    at: 'the generic point [(0)]',
    answer: 'Spec Q(y) over Q(x) = Q(y²)',
    kind: 'one reduced point, residue field of degree 2',
  },
}

function SquaringFibersWidget() {
  const [k, setK] = useState<FibKey>('1')
  const fib = FIBERS[k]
  const marks =
    k === '1'
      ? [{ at: 0.35, label: 'y = 1' }, { at: 0.65, label: 'y = −1' }]
      : k === '0'
        ? [{ at: 0.5, kind: 'fuzzy' as const, label: 'y² = 0' }]
        : [{ at: 0.5, kind: 'generic' as const, label: 'degree 2 over the residue field' }]
  return (
    <WidgetFrame
      title="Every fiber of y ↦ y² has “size 2”"
      onReset={() => setK('1')}
      caption={
        <>
          Count to two in three different ways: two points, one doubled point, or one point with a
          degree-2 residue field. In each case the fiber is a 2-dimensional vector space over the
          residue field of the point below.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={[
            { value: '1', label: 'over 1' },
            { value: '0', label: 'over 0' },
            { value: '-1', label: 'over −1' },
            { value: 'gen', label: 'generic' },
          ]}
        />
        <Readout label="length" value={2} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={220}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={(s) => s * s} y={(s) => s} t0={-2} t1={2} />
        {k === '1' && <><Dot x={1} y={1} label="y = 1" /><Dot x={1} y={-1} label="y = −1" /></>}
        {k === '0' && <Dot x={0} y={0} r={6} fill="#a8a29e" label="doubled" />}
        {k === '-1' && <Dot x={-1} y={0} hollow label="±i" />}
        {k === 'gen' && <Note x={-2} y={1.9}>the generic point of the parabola</Note>}
      </Plot>
      <NumberLine points={marks} label={<>fiber over {fib.at}</>} />
      <p className="text-center font-mono text-[12.5px] text-violet-800">{fib.answer}</p>
      <p className="text-center text-[12.5px] text-stone-600">{fib.kind}</p>
    </WidgetFrame>
  )
}

/** Bl(0,0) A² ⊂ A² ×k P¹, cut out by xv = yu. */
function BlowUpWidget() {
  const [th, setTh] = useState(0.6)
  const [showAll, setShowAll] = useState(false)
  const u = Math.cos(th), v = Math.sin(th)
  return (
    <WidgetFrame
      title="Bl(0,0) A² = {xv = yu} ⊂ A² × P¹"
      onReset={() => { setTh(0.6); setShowAll(false) }}
      caption={
        <>
          A point of <M>{String.raw`\P^1_k`}</M> is a line <M>{String.raw`\ell`}</M> through the
          origin; the fiber of <M>{String.raw`\mathrm{Bl}_{(0,0)}\A^2_k\to\P^1_k`}</M> over it is that
          whole line. Over every point of <M>{String.raw`\A^2_k`}</M> other than the origin there is
          exactly one line, so the blow-up is an isomorphism there; over the origin sits the whole{' '}
          <M>{String.raw`\P^1`}</M>, the exceptional divisor.
        </>
      }
    >
      <Row>
        <Slider
          label={<>[u, v] ∈ P¹</>}
          value={th}
          onChange={setTh}
          min={0}
          max={Math.PI}
          step={0.01}
          format={(x) => `${Math.cos(x).toFixed(2)}:${Math.sin(x).toFixed(2)}`}
        />
        <Toggle label="show the whole family of lines" value={showAll} onChange={setShowAll} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.4, 2.4]} height={260}>
        <Axes grid xLabel="x" yLabel="y" />
        {showAll &&
          Array.from({ length: 18 }, (_, i) => {
            const a = (i * Math.PI) / 18
            return (
              <Seg
                key={i}
                from={[-2.3 * Math.cos(a), -2.3 * Math.sin(a)]}
                to={[2.3 * Math.cos(a), 2.3 * Math.sin(a)]}
                stroke="#d6d3d1"
              />
            )
          })}
        <Seg from={[-2.3 * u, -2.3 * v]} to={[2.3 * u, 2.3 * v]} stroke="#7c3aed" width={2.2} />
        <Dot x={0} y={0} r={4.5} />
        <Dot x={1.4 * u} y={1.4 * v} r={4} fill="#7c3aed" label="p" />
        <Note x={-2.3} y={2.1}>xv = yu with [u, v] = [{u.toFixed(2)} : {v.toFixed(2)}]</Note>
      </Plot>
      <NumberLine
        points={[{ at: th / Math.PI, kind: 'closed', label: 'the chosen line ℓ' }]}
        label={<>the exceptional divisor: P¹ over (0, 0)</>}
      />
    </WidgetFrame>
  )
}

/** General fiber vs generic fiber. */
function GenericVsGeneralWidget() {
  const [p, setP] = useState(0.5)
  const bad = Math.abs(p - 0.5) < 0.035 || Math.abs(p - 0.82) < 0.035
  return (
    <WidgetFrame
      title="Generic fiber vs. general fiber"
      onReset={() => setP(0.5)}
      caption={
        <>
          The <em>generic</em> fiber is the single fiber over the generic point. A{' '}
          <em>general</em> fiber is one over an unspecified point of some dense open subset. Something
          can hold generically and still fail at every closed point of a proper closed subset — drag
          onto one of the two bad points to see it happen.
        </>
      }
    >
      <Row>
        <Slider label="point of Y" value={p} onChange={setP} min={0} max={1} step={0.005} format={() => ''} />
        <Readout label="this fiber" value={bad ? 'special' : 'general'} />
      </Row>
      <NumberLine
        points={[
          { at: 0.5, kind: 'fuzzy', label: 'bad' },
          { at: 0.82, kind: 'fuzzy', label: 'bad' },
          { at: p, label: 'chosen point' },
          { at: 0.97, kind: 'generic', label: 'η' },
        ]}
        label={<>Y (irreducible)</>}
        generic={<>generic point η</>}
      />
      <p className="text-center text-[13px] text-stone-700">
        {bad
          ? 'A special fiber: the property may fail here, and that is compatible with holding at the generic point.'
          : 'A general fiber: it lies in the dense open subset where the property holds.'}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S03() {
  return (
    <Section num="9.3" title="Interpretations: Pulling back families, and fibers of morphisms">
      <p>
        <RunIn>9.3.1. Pulling back families.</RunIn>
      </p>
      <p>
        We can informally interpret fibered product in the following geometric way. Suppose{' '}
        <M>{String.raw`Y\to Z`}</M> is a morphism. We interpret this as a “family of schemes
        parametrized by a <strong>base scheme</strong> (or just plain <strong>base</strong>){' '}
        <M>{String.raw`Z`}</M>.” Then if we have another morphism{' '}
        <M>{String.raw`\psi\colon X\to Z`}</M>, we interpret the induced map{' '}
        <M>{String.raw`X\times_Z Y\to X`}</M> as the “pulled back family” (see Figure 9.1).
      </p>
      <MD>{String.raw`\begin{array}{ccc}
X\times_Z Y & \longrightarrow & Y\\[2pt]
{\scriptstyle\text{pulled back family}}\big\downarrow & & \big\downarrow{\scriptstyle\text{family}}\\[2pt]
X & \stackrel{\psi}{\longrightarrow} & Z
\end{array}`}</MD>
      <p>
        We sometimes say that <M>{String.raw`X\times_Z Y`}</M> is the{' '}
        <strong>scheme-theoretic pullback</strong> of <M>{String.raw`Y`}</M>,{' '}
        <strong>scheme-theoretic inverse image</strong>, or{' '}
        <strong>inverse image scheme</strong> of <M>{String.raw`Y`}</M>. (Our forthcoming discussion of
        fibers may give some motivation for this.) For this reason, fibered product is often called{' '}
        <strong><C id="base-change">base change</C></strong> or <strong>change of base</strong> or{' '}
        <strong>pullback</strong>. In addition to the various names for a Cartesian diagram given in
        §1.3.6, in algebraic geometry it is often called a <strong>base change diagram</strong> or a{' '}
        <strong>pullback diagram</strong>, and <M>{String.raw`X\times_Z Y\to X`}</M> is called the{' '}
        <strong>pullback</strong> of <M>{String.raw`Y\to Z`}</M> by <M>{String.raw`\psi`}</M>, and{' '}
        <M>{String.raw`X\times_Z Y`}</M> is called the <strong>pullback</strong> of{' '}
        <M>{String.raw`Y`}</M> by <M>{String.raw`\psi`}</M>. One often uses the phrase “over{' '}
        <M>{String.raw`X`}</M>” or “above <M>{String.raw`X`}</M>” when discussing{' '}
        <M>{String.raw`X\times_Z Y`}</M>, especially if <M>{String.raw`X`}</M> is a locally closed
        subscheme of <M>{String.raw`Z`}</M>. (Random side remark: scheme-theoretic pullback always
        makes sense, while the notion of scheme-theoretic image is somehow problematic, as discussed in
        §8.3.1.)
      </p>

      <Fig id="9.1" />

      <Expand kind="widget" title="Pull a family back along a map of bases">
        <p>
          The two pictures upstairs in Figure 9.1 are the same family seen over two different bases.
          Change the base point, or change the base itself, and watch the fibers move.
        </p>
        <PullbackFamilyWidget />
      </Expand>

      <p>
        Before making any definitions, we give a motivating informal example. Consider the “family of
        curves” <M>{String.raw`y^2=x^3+tx`}</M> in the <M>{String.raw`xy`}</M>-plane parametrized by{' '}
        <M>{String.raw`t`}</M>. Translation: consider{' '}
        <M>{String.raw`\Spec k[x,y,t]/(y^2-x^3-tx)\to\Spec k[t]`}</M>. If we pull back to a family
        parametrized by the <M>{String.raw`uv`}</M>-plane via <M>{String.raw`uv=t`}</M> (i.e.,{' '}
        <M>{String.raw`\Spec k[u,v]\to\Spec k[t]`}</M> given by <M>{String.raw`t\mapsto uv`}</M>), we
        get <M>{String.raw`y^2=x^3+uvx`}</M>, i.e.,{' '}
        <M>{String.raw`\Spec k[x,y,u,v]/(y^2-x^3-uvx)\to\Spec k[u,v]`}</M>. If instead we set{' '}
        <M>{String.raw`t`}</M> to 3 (i.e., pull back by{' '}
        <M>{String.raw`\Spec k[t]/(t-3)\to\Spec k[t]`}</M>, we get the curve{' '}
        <M>{String.raw`y^2=x^3+3x`}</M> (i.e.,{' '}
        <M>{String.raw`\Spec k[x,y]/(y^2-x^3-3x)\to\Spec k`}</M>), which we interpret as the fiber of
        the original family above <M>{String.raw`t=3`}</M>. We will soon be able to interpret these
        constructions in terms of fibered products.
      </p>

      <p>
        <RunIn>9.3.2. Fibers of morphisms.</RunIn>
      </p>
      <p>
        (If you did Exercise 7.3.K, that <C id="finite-morphism">finite morphisms</C> have finite
        fibers, you will not find the following discussion surprising.) A special case of pullback is
        the notion of a fiber of a morphism. We motivate this with the notion of fiber in the category
        of topological spaces.
      </p>

      <Exercise num="9.3.A">
        <p>
          Show that if <M>{String.raw`Y\to Z`}</M> is a continuous map of topological spaces, and{' '}
          <M>{String.raw`X`}</M> is a point <M>{String.raw`p`}</M> of <M>{String.raw`Z`}</M>, then the
          fiber of <M>{String.raw`Y`}</M> over <M>{String.raw`p`}</M> (the set-theoretic fiber, with the
          induced topology) is naturally identified with <M>{String.raw`X\times_Z Y`}</M>.
        </p>
      </Exercise>

      <p>
        More generally, for any <M>{String.raw`\pi\colon X\to Z`}</M>, the fiber of{' '}
        <M>{String.raw`X\times_Z Y\to X`}</M> over a point <M>{String.raw`p`}</M> of{' '}
        <M>{String.raw`X`}</M> is naturally identified with the fiber of <M>{String.raw`Y\to Z`}</M>{' '}
        over <M>{String.raw`\pi(p)`}</M>.
      </p>
      <p>
        Motivated by topology, we return to the category of schemes. Suppose{' '}
        <M>{String.raw`p\to Z`}</M> is the inclusion of a point (not necessarily closed). More
        precisely, if <M>{String.raw`p`}</M> is a point with <C id="residue-field">residue field</C>{' '}
        <M>{String.raw`K`}</M>, consider the map <M>{String.raw`\Spec K\to Z`}</M> sending{' '}
        <M>{String.raw`\Spec K`}</M> to <M>{String.raw`p`}</M>, with the natural isomorphism of residue
        fields. Then if <M>{String.raw`g\colon Y\to Z`}</M> is any morphism, the base change with{' '}
        <M>{String.raw`p\to Z`}</M> is called the (scheme-theoretic){' '}
        <strong><C id="fiber-of-a-morphism">fiber</C></strong> (or <em>fibre</em>) of{' '}
        <M>{String.raw`g`}</M> <strong>above</strong> <M>{String.raw`p`}</M> or the
        (scheme-theoretic) <strong>preimage of</strong> <M>{String.raw`p`}</M>, and is denoted{' '}
        <M>{String.raw`g^{-1}(p)`}</M>. If <M>{String.raw`Z`}</M> is{' '}
        <C id="irreducible">irreducible</C>, the fiber above the generic point of{' '}
        <M>{String.raw`Z`}</M> is called the <strong>generic fiber</strong> (of{' '}
        <M>{String.raw`g`}</M>). In an affine open subscheme <M>{String.raw`\Spec A`}</M> containing{' '}
        <M>{String.raw`p`}</M>, <M>{String.raw`p`}</M> corresponds to some{' '}
        <C id="prime-ideal">prime ideal</C> <M>{String.raw`\fp`}</M>, and the morphism{' '}
        <M>{String.raw`\Spec K\to Z`}</M> corresponds to the ring map{' '}
        <M>{String.raw`A\to A_{\fp}/\fp A_{\fp}`}</M>. This is the composition of localization and
        closed embedding, and thus can be computed by the tricks above. (Note that{' '}
        <M>{String.raw`p\to Z`}</M> is a monomorphism, by Exercise 9.2.G.)
      </p>

      <Exercise num="9.3.B">
        <p>
          Show that the underlying topological space of the (scheme-theoretic) fiber of{' '}
          <M>{String.raw`X\to Y`}</M> above a point <M>{String.raw`p`}</M> is naturally identified with
          the topological fiber of <M>{String.raw`X\to Y`}</M> above <M>{String.raw`p`}</M>.
        </p>
      </Exercise>

      <Exercise num="9.3.C" title="analog of Exercise 9.3.A">
        <p>
          Suppose that <M>{String.raw`\pi\colon Y\to Z`}</M> and{' '}
          <M>{String.raw`\tau\colon X\to Z`}</M> are morphisms, and <M>{String.raw`p\in X`}</M> is a
          point. Show that the fiber of <M>{String.raw`X\times_Z Y\to X`}</M> over{' '}
          <M>{String.raw`p`}</M> is (isomorphic to) the base change to <M>{String.raw`p`}</M> of the
          fiber of <M>{String.raw`\pi\colon Y\to Z`}</M> over <M>{String.raw`\tau(p)`}</M>.
        </p>
      </Exercise>

      <Fig id="9.2" />

      <Expand kind="widget" title="Four fibers of one very small map">
        <p>
          Figure 9.2 draws the parabola sideways so that the projection to the{' '}
          <M>{String.raw`x`}</M>-axis is visible. Step through the four points of the base and watch
          the fiber change character while its “size” stays 2.
        </p>
        <SquaringFibersWidget />
      </Expand>

      <p>
        <RunIn>9.3.3. Example (enlightening in several ways).</RunIn> Consider the projection of the
        parabola <M>{String.raw`y^2=x`}</M> to the <M>{String.raw`x`}</M>-axis over{' '}
        <M>{String.raw`\Q`}</M>, corresponding to the map of rings{' '}
        <M>{String.raw`\Q[x]\to\Q[y]`}</M>, with <M>{String.raw`x\mapsto y^2`}</M>. If{' '}
        <M>{String.raw`\Q`}</M> alarms you, replace it with your favorite field and see what happens.
        (You should look at Figure 9.2, which is a flipped version of the parabola of Figure 3.6, and
        figure out how to edit it to reflect what we glean here.) Writing <M>{String.raw`\Q[y]`}</M> as{' '}
        <M>{String.raw`\Q[x,y]/(y^2-x)`}</M> helps us interpret the morphism conveniently.
      </p>
      <p>(i) Then the preimage of 1 is two points:</p>
      <MD>{String.raw`\begin{array}{rcl}
\Spec\Q[x,y]/(y^2-x)\otimes_{\Q[x]}\Q[x]/(x-1) & \cong & \Spec\Q[x,y]/(y^2-x,\,x-1)\\[2pt]
 & \cong & \Spec\Q[y]/(y^2-1)\\[2pt]
 & \cong & \Spec\Q[y]/(y-1)\ \coprod\ \Spec\Q[y]/(y+1).
\end{array}`}</MD>
      <p>(ii) The preimage of 0 is one nonreduced point:</p>
      <MD>{String.raw`\Spec\Q[x,y]/(y^2-x,\,x)\cong\Spec\Q[y]/(y^2).`}</MD>
      <p>
        (iii) The preimage of <M>{String.raw`-1`}</M> is one reduced point, but of “size 2 over the
        base field”.
      </p>
      <MD>{String.raw`\Spec\Q[x,y]/(y^2-x,\,x+1)\cong\Spec\Q[y]/(y^2+1)\cong\Spec\Q[i]=\Spec\Q(i).`}</MD>
      <p>
        (iv) The preimage of the generic point is again one reduced point, but of “size 2 over the
        residue field”, as we verify now.
      </p>
      <MD>{String.raw`\Spec\Q[x,y]/(y^2-x)\otimes_{\Q[x]}\Q(x)\cong\Spec\Q[y]\otimes_{\Q[y^2]}\Q(y^2)`}</MD>
      <p>
        i.e., (informally) the <M>{String.raw`\Spec`}</M> of the ring of polynomials in{' '}
        <M>{String.raw`y`}</M> divided by polynomials in <M>{String.raw`y^2`}</M>. A little thought
        shows you that in this ring you may invert <em>any</em> polynomial in <M>{String.raw`y`}</M>,
        as if <M>{String.raw`f(y)`}</M> is any polynomial in <M>{String.raw`y`}</M>, then
      </p>
      <MD>{String.raw`\frac{1}{f(y)}=\frac{f(-y)}{f(y)f(-y)},`}</MD>
      <p>
        and the latter denominator is a polynomial in <M>{String.raw`y^2`}</M>. Thus
      </p>
      <MD>{String.raw`\Q[x,y]/(y^2-x)\otimes_{\Q[x]}\Q(x)\cong\Q(y)`}</MD>
      <p>
        which is a degree 2 field extension of <M>{String.raw`\Q(x)`}</M> (note that{' '}
        <M>{String.raw`\Q(x)=\Q(y^2)`}</M>).
      </p>
      <p>
        (You might want to work through the preimages of other points of{' '}
        <M>{String.raw`\A^1_{\Q}`}</M>, such as <M>{String.raw`[(x^3-4)]`}</M> and{' '}
        <M>{String.raw`[(x^2-2)]`}</M>.)
      </p>
      <p>
        Notice the following interesting fact: in each of the four cases, the number of preimages can
        be interpreted as 2, where you count to two in several ways: you can count points (as in the
        case of the preimage of 1); you can get nonreduced behavior (as in the case of the preimage of
        0); or you can have a field extension of degree 2 (as in the case of the preimage of{' '}
        <M>{String.raw`-1`}</M> or the generic point). In each case, the fiber is an affine scheme
        whose dimension as a vector space over the residue field of the point is 2. Number theoretic
        readers may have seen this behavior before. We will discuss this example again in §17.4.9. This
        is going to be symptomatic of a very important kind of morphism (a finite{' '}
        <C id="flat-morphism">flat</C> morphism, see Remark 24.4.8 and §24.4.12).
      </p>
      <p>
        Try to draw a picture of this morphism if you can, so you can develop a pictorial shorthand for
        what is going on. A good first approximation is the parabola of Figure 9.2, but you will want
        to somehow depict the peculiarities of (iii) and (iv).
      </p>

      <p>
        <RunIn>9.3.4. Remark: Finite morphisms have finite fibers.</RunIn> If you haven’t done Exercise
        7.3.K, that finite morphisms have finite fibers, now would be a good time to do it, as you will
        find it more straightforward given what you know now.
      </p>

      <Exercise num="9.3.D" title="important for those with more arithmetic background">
        <p>
          What is the scheme-theoretic fiber of <M>{String.raw`\Spec\Z[i]\to\Spec\Z`}</M> over the
          prime <M>{String.raw`(p)`}</M>? Your answer will depend on <M>{String.raw`p`}</M>, and there
          are four cases, corresponding to the four cases of Example 9.3.3. (Can you draw a picture?)
        </p>
      </Exercise>

      <Exercise num="9.3.E">
        <p>
          (This exercise will give you practice in computing a fibered product over something that is
          not a field.) Consider the morphism of schemes{' '}
          <M>{String.raw`X=\Spec k[t]\to Y=\Spec k[u]`}</M> corresponding to{' '}
          <M>{String.raw`k[u]\to k[t]`}</M>, <M>{String.raw`u\mapsto t^2`}</M>, where{' '}
          <M>{String.raw`\operatorname{char} k\neq 2`}</M>. Show that{' '}
          <M>{String.raw`X\times_Y X`}</M> has two <C id="irreducible-component">irreducible
          components</C>. (What happens if <M>{String.raw`\operatorname{char} k=2`}</M>? See Exercise
          9.5.A for a clue.)
        </p>
      </Exercise>

      <p>
        <RunIn>9.3.5. A first view of a blow-up.</RunIn>
      </p>

      <Exercise num="9.3.F" title="important concrete">
        <p>
          (The discussion here immediately generalizes to <M>{String.raw`\A^n_A`}</M>.) Define a closed
          subscheme <M>{String.raw`\mathrm{Bl}_{(0,0)}\A^2_k`}</M> of{' '}
          <M>{String.raw`\A^2_k\times_k\P^1_k`}</M> as follows (see Figure 9.3). If the coordinates on{' '}
          <M>{String.raw`\A^2_k`}</M> are <M>{String.raw`x, y`}</M>, and the projective coordinates on{' '}
          <M>{String.raw`\P^1_k`}</M> are <M>{String.raw`u, v`}</M>, this subscheme is cut out in{' '}
          <M>{String.raw`\A^2_k\times_k\P^1_k`}</M> by the single equation{' '}
          <M>{String.raw`xv = yu`}</M>. (You may wish to interpret{' '}
          <M>{String.raw`\mathrm{Bl}_{(0,0)}\A^2_k`}</M> as follows. The <M>{String.raw`\P^1_k`}</M>{' '}
          parametrizes lines through the origin. The <C id="blow-up">blow-up</C> corresponds to ordered
          pairs of (point <M>{String.raw`p`}</M>, line <M>{String.raw`\ell`}</M>) such that{' '}
          <M>{String.raw`(0,0)`}</M> and <M>{String.raw`p`}</M> both lie on <M>{String.raw`\ell`}</M>.)
          Describe the fiber of the morphism{' '}
          <M>{String.raw`\mathrm{Bl}_{(0,0)}\A^2_k\to\P^1_k`}</M> over each closed point of{' '}
          <M>{String.raw`\P^1_k`}</M>. Show that the morphism{' '}
          <M>{String.raw`\mathrm{Bl}_{(0,0)}\A^2_k\to\A^2_k`}</M> is an isomorphism away from{' '}
          <M>{String.raw`(0,0)\in\A^2_k`}</M>. Show that the fiber over <M>{String.raw`(0,0)`}</M> is
          an <C id="effective-cartier-divisor">effective Cartier divisor</C> (§8.4.1, a closed subscheme
          that is locally cut out by a single equation, which is not a zerodivisor). It is called the{' '}
          <strong>exceptional divisor</strong>. We will discuss blow-ups in Chapter 22. This particular
          example will come up in the motivating example of §22.1, and in Exercise 20.2.D.
        </p>
      </Exercise>

      <Fig id="9.3" />

      <Expand kind="widget" title="Separate the lines through the origin">
        <p>
          The blow-up is the incidence variety of pairs (point, line through the origin containing it).
          Turn the line and watch the point above the origin move along the exceptional{' '}
          <M>{String.raw`\P^1`}</M>.
        </p>
        <BlowUpWidget />
      </Expand>

      <p>
        We haven’t yet discussed regularity, but here is a hand-waving argument suggesting that the{' '}
        <M>{String.raw`\mathrm{Bl}_{(0,0)}\A^2_k`}</M> is “smooth”: the preimage above either standard
        open set <M>{String.raw`U_i\subset\P^1`}</M> is isomorphic to <M>{String.raw`\A^2`}</M>. Thus
        “the blow-up is a surgery that takes the smooth surface <M>{String.raw`\A^2_k`}</M>, cuts out a
        point, and glues back in a <M>{String.raw`\P^1`}</M>, in such a way that the outcome is another
        smooth surface.”
      </p>

      <p>
        <RunIn>9.3.6. General fibers, generic fibers, generically finite morphisms.</RunIn>
      </p>
      <p>
        The phrases “generic fiber” and “general fiber” parallel the phrases “generic point” and
        “general point” (Definition 3.6.11). Suppose <M>{String.raw`\pi\colon X\to Y`}</M> is a
        morphism of schemes. When one says the <strong>general fiber</strong> (or{' '}
        <em>a</em> general fiber) of <M>{String.raw`\pi`}</M> a has a certain property, this means that
        there exists a dense open subset <M>{String.raw`U\subset Y`}</M> such that the fibers above any
        point in <M>{String.raw`U`}</M> have that property.
      </p>
      <p>
        When one says <strong>the generic fiber</strong> of <M>{String.raw`\pi\colon X\to Y`}</M>, this
        implicitly means that <M>{String.raw`Y`}</M> is irreducible, and the phrase refers to the fiber
        over the generic point. <em>General fiber</em> and <em>generic fiber</em> are not the same
        thing! Clearly if something holds for the general fiber, then it holds for the generic fiber,
        but the converse is not always true. However, in good circumstances, it can be — properties of
        the generic fiber extend to an honest open neighborhood. For example, if{' '}
        <M>{String.raw`Y`}</M> is irreducible and <C id="noetherian-ring">Noetherian</C>, and{' '}
        <M>{String.raw`\pi`}</M> is finite type, then if the generic fiber of{' '}
        <M>{String.raw`\pi`}</M> is empty (resp. nonempty), then the general fiber is empty (resp.
        nonempty), by <C id="chevalleys-theorem">Chevalley’s Theorem</C> 7.4.2 (or more simply, by
        Exercise 7.4.L).
      </p>
      <p>
        If <M>{String.raw`\pi\colon X\to Y`}</M> is finite type, we say <M>{String.raw`\pi`}</M> is{' '}
        <strong>generically finite</strong> if <M>{String.raw`\pi`}</M> is finite after base change to
        the generic point of each irreducible component (or equivalently, by Exercise 7.4.D, if the
        preimage of the generic point of each irreducible component of <M>{String.raw`Y`}</M> is a
        finite set). (The notion of generic finiteness can be defined in more general circumstances, see{' '}
        <Cite k="Stacks" at="tag 073A" />.)
      </p>

      <Expand kind="widget" title="Generic is not general">
        <p>
          Slide the chosen point of the base past the two special points to feel the difference between
          a statement about the generic point and a statement about a dense open set.
        </p>
        <GenericVsGeneralWidget />
      </Expand>

      <Exercise num="9.3.G" title="“generically finite” usually means “generally finite”">
        <p>
          Suppose <M>{String.raw`\pi\colon X\to Y`}</M> is an affine, finite type, generically finite
          morphism of locally Noetherian schemes, and <M>{String.raw`Y`}</M> is{' '}
          <C id="reduced-scheme">reduced</C>. Show that there is an open neighborhood of each generic
          point of <M>{String.raw`Y`}</M> over which <M>{String.raw`\pi`}</M> is actually finite. (The
          hypotheses can be weakened considerably, see <Cite k="Stacks" at="tag 02NW" />.) Hint: reduce
          to the case where <M>{String.raw`Y`}</M> is <M>{String.raw`\Spec B`}</M>, where{' '}
          <M>{String.raw`B`}</M> is an integral domain. Then <M>{String.raw`X`}</M> is affine, say{' '}
          <M>{String.raw`X=\Spec A`}</M>. Write <M>{String.raw`A=B[x_1,\dots,x_n]/I`}</M>. Now{' '}
          <M>{String.raw`A\otimes_B K(B)`}</M> is a finite <M>{String.raw`K(B)`}</M>-
          <C id="module">module</C> (finite-dimensional vector space) by hypothesis, so there are monic
          polynomials <M>{String.raw`f_i(t)\in K(B)[t]`}</M> such that{' '}
          <M>{String.raw`f_i(x_i)=0`}</M> in <M>{String.raw`A\otimes_B K(B)`}</M>. Let{' '}
          <M>{String.raw`b`}</M> be the product of the (finite number of) denominators appearing in the
          coefficients in the <M>{String.raw`f_i(x)`}</M>. By replacing <M>{String.raw`B`}</M> by{' '}
          <M>{String.raw`B_b`}</M>, argue that you can assume that{' '}
          <M>{String.raw`f_i(t)\in B[t]`}</M>. Then <M>{String.raw`f_i(x_i)=0`}</M> in{' '}
          <M>{String.raw`A\otimes_B K(B)`}</M>, meaning that <M>{String.raw`f_i(x_i)`}</M> is
          annihilated by some nonzero element of <M>{String.raw`B`}</M>. By replacing{' '}
          <M>{String.raw`B`}</M> by its localization at the product of these <M>{String.raw`n`}</M>{' '}
          nonzero elements (“shrinking <M>{String.raw`\Spec B`}</M> further”), argue that{' '}
          <M>{String.raw`f_i(x_i)=0`}</M> in <M>{String.raw`A`}</M>. Then conclude.
        </p>
      </Exercise>

      <p>
        <RunIn>
          9.3.7. ⋆⋆Finitely presented families (morphisms) are locally pullbacks of particularly nice
          families.
        </RunIn>{' '}
        If you are macho and are embarrassed by Noetherian rings, the following exercise can be used to
        extend results from the Noetherian case to locally finitely presented situations. Exercise
        9.3.I, an extension of Chevalley’s Theorem 7.4.2, is a good example.
      </p>

      <Exercise num="9.3.H">
        <p>
          Suppose <M>{String.raw`\pi\colon X\to\Spec B`}</M> is a{' '}
          <C id="finite-presentation">finitely presented</C> morphism. Show that there exists a base
          change diagram of the form
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X & \longrightarrow & X'\\[2pt]
{\scriptstyle\pi}\big\downarrow & & \big\downarrow{\scriptstyle\pi'}\\[2pt]
\Spec B & \stackrel{\rho}{\longrightarrow} & \Spec\Z[x_1,\dots,x_N]
\end{array}`}</MD>
        <p>
          where <M>{String.raw`N`}</M> is some integer, and <M>{String.raw`\pi'`}</M> is finitely
          presented (= finite type as the target is Noetherian, see §7.3.17). Thus each finitely
          presented morphism is locally (on the base) a pullback of a finite type morphism to a
          Noetherian scheme. Hence any result proved for Noetherian schemes and stable under base change
          is automatically proved for locally finitely presented morphisms to arbitrary schemes. Hint:
          think about the case where <M>{String.raw`X`}</M> is affine first. If{' '}
          <M>{String.raw`X=\Spec A`}</M>, then{' '}
          <M>{String.raw`A=B[y_1,\dots,y_n]/(f_1,\dots,f_r)`}</M>. Choose one variable{' '}
          <M>{String.raw`x_i`}</M> for each coefficient of{' '}
          <M>{String.raw`f_i\in B[y_1,\dots,y_n]`}</M>. What is <M>{String.raw`X'`}</M> in this case?
          Then consider the case where <M>{String.raw`X`}</M> is the union of two affine open sets, that
          intersect in an affine open set. Then consider more general cases until you solve the full
          problem. You will need to use every part of the definition of finite presentation. (Exercise
          28.2.L extends this result.)
        </p>
      </Exercise>

      <Exercise num="9.3.I" title="Chevalley’s Theorem for locally finitely presented morphisms">
        <p>
          (a) Suppose that <M>{String.raw`A`}</M> is a finitely presented <M>{String.raw`B`}</M>-algebra
          (<M>{String.raw`B`}</M> not necessarily Noetherian), so{' '}
          <M>{String.raw`A=B[x_1,\dots,x_n]/(f_1,\dots,f_r)`}</M>. Show that the image of{' '}
          <M>{String.raw`\Spec A\to\Spec B`}</M> is a finite union of locally closed subsets of{' '}
          <M>{String.raw`\Spec B`}</M>. Hint: Exercise 9.3.H (the simpler affine case).
        </p>
        <p>
          (b) Show that if <M>{String.raw`\pi\colon X\to Y`}</M> is a{' '}
          <C id="quasicompact">quasicompact</C> locally finitely presented morphism, and{' '}
          <M>{String.raw`Y`}</M> is quasicompact, then <M>{String.raw`\pi(X)`}</M> is a finite union of
          locally closed subsets. (For hardened experts only:{' '}
          <Cite k="Gr-EGA" at="0III.9.1" /> gives a definition of <em>local constructibility</em>, and
          of constructibility in more generality. The general form of Chevalley’s Constructibility
          Theorem <Cite k="Gr-EGA" at="IV1.1.8.4" /> is that the image of a locally constructible
          subset, under a finitely presented map, is also locally constructible.)
        </p>
      </Exercise>
    </Section>
  )
}
