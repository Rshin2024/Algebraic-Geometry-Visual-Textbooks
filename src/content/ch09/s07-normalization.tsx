import { useState } from 'react'
import {
  M, MD, Section, Theorem, Exercise, C, Expand, RunIn, Fig, Cite,
  WidgetFrame, Row, Choice, Slider, Toggle, Readout, Plot, Axes, ParamCurve, Dot, Note, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

type CurveKey = 'node' | 'cusp' | 'tacnode'
const CURVES: Record<
  CurveKey,
  { name: string; eq: string; x: (t: number) => number; y: (t: number) => number; t0: number; t1: number; second?: boolean; note: string }
> = {
  node: {
    name: 'nodal cubic',
    eq: 'y² = x²(x + 1)',
    x: (t) => t * t - 1,
    y: (t) => t * (t * t - 1),
    t0: -1.7,
    t1: 1.7,
    note: 'ν(t) = (t² − 1, t(t² − 1)). The two parameters t = 1 and t = −1 both land on the node (0, 0); upstairs they are two honest, separate points. The guess t = y/x is the whole idea.',
  },
  cusp: {
    name: 'cusp',
    eq: 'y² = x³',
    x: (t) => t * t,
    y: (t) => t * t * t,
    t0: -1.5,
    t1: 1.5,
    note: 'ν(t) = (t², t³). Only one parameter maps to the cusp, but the map is not an isomorphism there: k[t] is strictly bigger than k[t², t³].',
  },
  tacnode: {
    name: 'tacnode',
    eq: 'y² = x⁴',
    x: (t) => t,
    y: (t) => t * t,
    t0: -1.5,
    t1: 1.5,
    second: true,
    note: 'y² − x⁴ = (y − x²)(y + x²): two smooth branches meeting tangentially. The normalization pulls them apart into two disjoint lines.',
  },
}

function NormalizationWidget() {
  const [key, setKey] = useState<CurveKey>('cusp')
  const [t, setT] = useState(0.9)
  const [branch, setBranch] = useState(false)
  const c = CURVES[key]
  const sgn = c.second && branch ? -1 : 1
  const px = c.x(t), py = sgn * c.y(t)
  return (
    <WidgetFrame
      title="Normalization: pull the singular point apart"
      onReset={() => { setKey('cusp'); setT(0.9); setBranch(false) }}
      caption={
        <>
          Downstairs is the singular affine curve; upstairs is{' '}
          <M>{String.raw`\Spec k[t]`}</M>, a line. Drag <M>{String.raw`t`}</M> and watch the point
          walk along the curve. In dimension one, normalization always “resolves” the singularities.
        </>
      }
    >
      <Row>
        <Choice
          value={key}
          onChange={(k) => { setKey(k); setT(0.9) }}
          options={[
            { value: 'node', label: 'node' },
            { value: 'cusp', label: 'cusp' },
            { value: 'tacnode', label: 'tacnode' },
          ]}
        />
        <Readout label="curve" value={c.eq} />
        {c.second && <Toggle label="other branch" value={branch} onChange={setBranch} />}
      </Row>
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={c.t0} max={c.t1} step={0.01} />
        <Readout label="ν(t)" value={`(${px.toFixed(2)}, ${py.toFixed(2)})`} />
      </Row>
      <NumberLine
        points={[{ at: (t - c.t0) / (c.t1 - c.t0), label: `t = ${t.toFixed(2)}` }]}
        label={<>the normalization, Spec k[t]</>}
      />
      <Plot xDomain={[-2.2, 2.6]} yDomain={[-2.4, 2.4]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={c.x} y={c.y} t0={c.t0} t1={c.t1} />
        {c.second && (
          <ParamCurve x={c.x} y={(s) => -c.y(s)} t0={c.t0} t1={c.t1} stroke="#0d9488" />
        )}
        <Dot x={px} y={py} r={5} fill="#1c1917" label="ν(t)" />
        <Dot x={0} y={0} r={3.4} hollow />
        <Note x={-2.1} y={2.1}>{c.eq}</Note>
      </Plot>
      <p className="text-[13px] text-stone-700">{c.note}</p>
    </WidgetFrame>
  )
}

/** Primes in Z[i]: split, inert, ramified. */
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]
function GaussianPrimesWidget() {
  const [i, setI] = useState(2)
  const p = PRIMES[i]
  const kind = p === 2 ? 'ramified' : p % 4 === 1 ? 'split' : 'inert'
  const pts =
    kind === 'split'
      ? [{ at: 0.35, label: '𝔭' }, { at: 0.65, label: '𝔭̄' }]
      : kind === 'inert'
        ? [{ at: 0.5, kind: 'closed' as const, label: 'one point, residue field F_{p²}' }]
        : [{ at: 0.5, kind: 'fuzzy' as const, label: '(1 + i)², a doubled point' }]
  return (
    <WidgetFrame
      title="The fiber of Spec Z[i] → Spec Z over (p)"
      onReset={() => setI(2)}
      caption={
        <>
          Exactly the four behaviors of Example 9.3.3, in arithmetic dress:{' '}
          <M>{String.raw`p\equiv 1\ (4)`}</M> splits into two points,{' '}
          <M>{String.raw`p\equiv 3\ (4)`}</M> stays one point with a degree-2 residue field, and{' '}
          <M>{String.raw`p=2`}</M> ramifies into one nonreduced point. In every case the fiber has
          length 2 over <M>{String.raw`\F_p`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`p`}</M>} value={i} onChange={setI} min={0} max={PRIMES.length - 1} format={() => String(p)} />
        <Readout label="p mod 4" value={p % 4} />
        <Readout label="behavior" value={kind} />
        <Readout label="length" value={2} />
      </Row>
      <NumberLine points={pts} label={<>fiber over (p) = ({p})</>} />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S07() {
  return (
    <Section num="9.7" title="Normalization">
      <p>
        We discuss normalization now only because the central construction gives practice with the
        central idea behind the construction in §9.1 of the fibered product (see Exercises 9.7.B and
        9.7.I).
      </p>
      <p>
        <C id="normalization">Normalization</C> is a means of turning a <em>reduced</em> scheme into a{' '}
        <C id="normal-scheme">normal scheme</C>. (Unimportant remark: reducedness is not a necessary
        hypothesis, and is included only to avoid distraction. If you care, you can follow through the
        construction, and realize that the normalization of a scheme factors through the reduction, and
        is the normalization of the reduction.) A <em>normalization</em> of a reduced scheme{' '}
        <M>{String.raw`X`}</M> is a morphism{' '}
        <M>{String.raw`\nu\colon\widetilde{X}\to X`}</M> from a normal scheme, where{' '}
        <M>{String.raw`\nu`}</M> induces a bijection of irreducible components of{' '}
        <M>{String.raw`\widetilde{X}`}</M> and <M>{String.raw`X`}</M>, and <M>{String.raw`\nu`}</M>{' '}
        gives a <C id="birational-morphism">birational morphism</C> on each of the irreducible
        components. It will satisfy a universal property, and hence it will be unique up to unique
        isomorphism. Figure 7.4 is an example of a normalization.
      </p>
      <p>
        We begin with the case where <M>{String.raw`X`}</M> is irreducible, and hence (by Exercise
        5.2.F) integral. (We will then deal with a more general case, and also discuss normalization in
        a function field extension.) In this case of irreducible <M>{String.raw`X`}</M>, the{' '}
        <strong>normalization</strong> <M>{String.raw`\nu\colon\widetilde{X}\to X`}</M> is a{' '}
        <C id="dominant-morphism">dominant morphism</C> (not just dominant rational map!) from an
        irreducible normal scheme to <M>{String.raw`X`}</M>, such that any other such morphism factors
        through <M>{String.raw`\nu`}</M>:
      </p>
      <MD>{String.raw`\begin{array}{ccccc}
\text{normal} & \quad Y & \stackrel{\exists!}{\dashrightarrow} & \widetilde{X}\quad & \text{normal}\\[4pt]
 & \ \ \searrow{\scriptstyle\ \text{dominant}} & & \swarrow{\scriptstyle\nu\ \text{dominant}}\ \ & \\[4pt]
 & & X & &
\end{array}`}</MD>
      <p>
        Thus if the normalization exists, then it is unique up to unique isomorphism. We now have to
        show that it exists, and we do this in a way that will look familiar. We deal first with the
        case where <M>{String.raw`X`}</M> is affine, say <M>{String.raw`X=\Spec A`}</M>, where{' '}
        <M>{String.raw`A`}</M> is an integral domain. Then let <M>{String.raw`\widetilde{A}`}</M> be
        the <C id="integral-closure">integral closure</C> of <M>{String.raw`A`}</M> in its fraction
        field <M>{String.raw`K(A)`}</M>.
      </p>

      <Exercise num="9.7.A">
        <p>
          (Recall that <M>{String.raw`A`}</M> is an integral domain.) Show that{' '}
          <M>{String.raw`\nu\colon\Spec\widetilde{A}\to\Spec A`}</M> satisfies the universal property of
          normalization. (En route, you might show that the global sections of an irreducible normal
          scheme are also “normal”, i.e., integrally closed.)
        </p>
      </Exercise>

      <Exercise num="9.7.B" title="important, but surprisingly easy">
        <p>
          Show that normalizations of integral schemes exist in general. (Hint: Ideas from the existence
          of fibered products, §9.1, may help.)
        </p>
      </Exercise>

      <Exercise num="9.7.C" title="easy">
        <p>
          Show that normalizations are integral and surjective. (Hint for surjectivity: the{' '}
          <C id="lying-over">Lying Over Theorem</C>, see §7.2.6.)
        </p>
      </Exercise>

      <p>
        We will soon see that normalization of integral finite type <M>{String.raw`k`}</M>-schemes is
        always a birational morphism, in Exercise 9.7.N.
      </p>

      <Exercise num="9.7.D">
        <p>
          Explain (by defining a universal property) how to extend the notion of normalization to the
          case where <M>{String.raw`X`}</M> is a reduced scheme, with possibly more than one component,
          but under the hypothesis that every affine open subset of <M>{String.raw`X`}</M> has finitely
          many irreducible components. Note that this includes all locally Noetherian schemes. (If you
          wish, you can show that the normalization exists in this case. See{' '}
          <Cite k="Stacks" at="tag 035Q" /> for more.)
        </p>
      </Exercise>

      <p>Here are some examples.</p>

      <Exercise num="9.7.E" title="normalization of the nodal cubic">
        <p>
          Suppose that <M>{String.raw`\operatorname{char} k\neq 2`}</M>. Show that{' '}
          <M>{String.raw`\Spec k[t]\to\Spec k[x,y]/(y^2-x^2(x+1))`}</M> given by{' '}
          <M>{String.raw`(x,y)\mapsto(t^2-1, t(t^2-1))`}</M> (see Figure 7.4) is a normalization. The
          target curve is called the <strong>nodal cubic curve</strong>. (Hint: show that{' '}
          <M>{String.raw`k[t]`}</M> and <M>{String.raw`k[x,y]/(y^2-x^2(x+1))`}</M> have the same
          fraction field. Show that <M>{String.raw`k[t]`}</M> is integrally closed. Show that{' '}
          <M>{String.raw`k[t]`}</M> is contained in the integral closure of{' '}
          <M>{String.raw`k[x,y]/(y^2-x^2(x+1))`}</M>.)
        </p>
      </Exercise>

      <p>
        You will see from the previous exercise that once we guess what the normalization is, it isn’t
        hard to verify that it is indeed the normalization. Perhaps a few words are in order as to where
        the polynomials <M>{String.raw`t^2-1`}</M> and <M>{String.raw`t(t^2-1)`}</M> arose in the
        previous exercise. The key idea is to guess <M>{String.raw`t=y/x`}</M>. (Then{' '}
        <M>{String.raw`t^2=x+1`}</M> and <M>{String.raw`y=xt`}</M> quickly.) This idea comes from three
        possible places. We begin by sketching the curve, and noticing the “node” at the origin. (“Node”
        will be formally defined in §29.3.1.) (a) The function <M>{String.raw`y/x`}</M> is well-defined
        away from the node, and at the node, the two branches have “values”{' '}
        <M>{String.raw`y/x=1`}</M> and <M>{String.raw`y/x=-1`}</M>. (b) We can also note that if{' '}
        <M>{String.raw`t=y/x`}</M>, then <M>{String.raw`t^2`}</M> is a polynomial, so we will need to
        adjoin <M>{String.raw`t`}</M> in order to obtain the normalization. (c) The curve is cubic, so we
        expect a general line to meet the cubic in three points, counted with multiplicity. (We will make
        this precise when we discuss Bézout’s Theorem, Exercise 18.6.K, but in this case we have already
        gotten a hint of this in Exercise 6.5.G.) There is a <M>{String.raw`\P^1`}</M> parametrizing
        lines through the origin (with coordinate equal to the slope of the line,{' '}
        <M>{String.raw`y/x`}</M>), and most such lines meet the curve with multiplicity two at the
        origin, and hence meet the curve at precisely one other point of the curve. So this
        “coordinatizes” most of the curve, and we try adding in this coordinate.
      </p>

      <Exercise num="9.7.F">
        <p>
          Find the normalization of the <em>cusp</em> <M>{String.raw`y^2=x^3`}</M> (see Figure 9.4).
          (“Cusp” will be formally defined in Definition 29.3.3.)
        </p>
      </Exercise>

      <Exercise num="9.7.G">
        <p>
          Suppose <M>{String.raw`\operatorname{char} k\neq 2`}</M>. Find the normalization of the{' '}
          <em>tacnode</em> <M>{String.raw`y^2=x^4`}</M>, and draw a picture analogous to Figure 9.4.
          (“Tacnode” will be formally defined in Definition 29.3.3.)
        </p>
      </Exercise>

      <Fig id="9.4" />

      <Expand kind="widget" title="Walk the parameter along the curve">
        <p>
          Figure 9.4 shows the line above and the cusp below. Choose a singularity, then drag{' '}
          <M>{String.raw`t`}</M> along the line upstairs and watch <M>{String.raw`\nu(t)`}</M> trace the
          curve downstairs.
        </p>
        <NormalizationWidget />
      </Expand>

      <p>
        (Although we haven’t defined “singularity”, “smooth”, “curve”, or “dimension”, you should still
        read this.) Notice that in the previous examples, normalization “resolves” the singularities
        (“non-smooth” points) of the curve. In general, it will do so in dimension one (in reasonable
        Noetherian circumstances, as normal local Noetherian integral domains of dimension one are all{' '}
        <C id="discrete-valuation-ring">discrete valuation rings</C>, §12.5), but won’t do so in higher
        dimension (the cone <M>{String.raw`z^2=x^2+y^2`}</M> over a field <M>{String.raw`k`}</M> of
        characteristic not 2 is normal, Exercise 5.4.I(b)).
      </p>

      <Exercise num="9.7.H">
        <p>
          Suppose <M>{String.raw`X=\Spec\Z[15i]`}</M>. Describe the normalization{' '}
          <M>{String.raw`\widetilde{X}\to X`}</M>. (Hint: <M>{String.raw`\Z[i]`}</M> is a{' '}
          <C id="ufd">unique factorization domain</C>, §5.4.6(0), and hence is integrally closed by
          Exercise 5.4.F.) Over what points of <M>{String.raw`X`}</M> is the normalization not an
          isomorphism?
        </p>
      </Exercise>

      <p>
        Another exercise in a similar vein is the normalization of the “pinched plane”, Exercise 12.5.I.
      </p>

      <Exercise
        num="9.7.I"
        title="normalization in a function field extension, an important generalization"
      >
        <p>
          Suppose <M>{String.raw`X`}</M> is an integral scheme. The{' '}
          <strong>
            normalization <M>{String.raw`\nu\colon\widetilde{X}\to X`}</M> of{' '}
            <M>{String.raw`X`}</M> in a given algebraic field extension <M>{String.raw`L`}</M> of the
            function field <M>{String.raw`K(X)`}</M> of
          </strong>{' '}
          <M>{String.raw`X`}</M> is a dominant morphism from a normal integral scheme{' '}
          <M>{String.raw`\widetilde{X}`}</M> with <C id="function-field">function field</C>{' '}
          <M>{String.raw`L`}</M>, such that <M>{String.raw`\nu`}</M> induces the inclusion{' '}
          <M>{String.raw`K(X)\hookrightarrow L`}</M>, and that is universal with respect to this
          property.
        </p>
        <MD>{String.raw`\begin{array}{ccccccc}
\Spec L & = & \Spec K(Y) & \longrightarrow & Y & \qquad & \text{normal}\\[2pt]
 & \searrow & \big\downarrow{\scriptstyle\wr} & & \big\downarrow{\scriptstyle\exists!} & &\\[2pt]
 & & \Spec K(\widetilde{X}) & \longrightarrow & \widetilde{X} & \qquad & \text{normal}\\[2pt]
 & & \big\downarrow & & \big\downarrow{\scriptstyle\nu} & &\\[2pt]
 & & \Spec K(X) & \longrightarrow & X & &
\end{array}`}</MD>
        <p>Show that the normalization in a finite extension of fields exists.</p>
      </Exercise>

      <p>
        The following two examples, one arithmetic and one geometric, show that this is an interesting
        construction.
      </p>

      <Exercise num="9.7.J">
        <p>
          Suppose <M>{String.raw`X=\Spec\Z`}</M> (with function field <M>{String.raw`\Q`}</M>). Find its
          integral closure in the field extension <M>{String.raw`\Q(i)`}</M>. (There is no “geometric”
          way to do this; it is purely an algebraic problem, although the answer should be understood
          geometrically.)
        </p>
      </Exercise>

      <Expand kind="widget" title="How primes behave in Z[i]">
        <p>
          The integral closure of <M>{String.raw`\Z`}</M> in <M>{String.raw`\Q(i)`}</M> is{' '}
          <M>{String.raw`\Z[i]`}</M>. Step through the primes and watch the same four behaviors from
          §9.3.3 reappear.
        </p>
        <GaussianPrimesWidget />
      </Expand>

      <p>
        <RunIn>9.7.1. Remark: Rings of integers in number fields.</RunIn> A finite extension{' '}
        <M>{String.raw`K`}</M> of <M>{String.raw`\Q`}</M> is called a{' '}
        <strong><C id="number-field">number field</C></strong>, and the integral closure of{' '}
        <M>{String.raw`\Z`}</M> in <M>{String.raw`K`}</M> the{' '}
        <strong>ring of integers in</strong> <M>{String.raw`K`}</M>, denoted{' '}
        <M>{String.raw`\sO_K`}</M>. (This notation is awkward given our other use of the symbol{' '}
        <M>{String.raw`\sO`}</M>.)
      </p>
      <MD>{String.raw`\begin{array}{ccc}
\Spec K & \longrightarrow & \Spec\sO_K\\[2pt]
\big\downarrow & & \big\downarrow\\[2pt]
\Spec\Q & \longrightarrow & \Spec\Z
\end{array}`}</MD>
      <p>
        By the previous exercises, <M>{String.raw`\sO_K`}</M> is a normal integral domain, and we will
        see soon (Theorem 9.7.3(a)) that it is Noetherian, and later (Exercise 11.1.F) that it has
        “dimension 1”. This is an example of a <em><C id="dedekind-domain">Dedekind domain</C></em>, see
        §12.5.15. We will think of it as a “smooth” curve as soon as we define what “smooth” (really,
        regular) and “curve” mean.
      </p>

      <Exercise num="9.7.K">
        <p>
          Find the ring of integers in <M>{String.raw`\Q(\sqrt{n})`}</M>, where <M>{String.raw`n`}</M>{' '}
          is square-free and <M>{String.raw`n\equiv 3\pmod 4`}</M>. (Hint: Exercise 5.4.I(a), where you
          will also be able to figure out the answer for square-free <M>{String.raw`n`}</M> in general.)
        </p>
      </Exercise>

      <Exercise num="9.7.L">
        <p>
          Suppose <M>{String.raw`\operatorname{char} k\neq 2`}</M> for convenience (although it isn’t
          necessary).
        </p>
        <p>
          (a) Suppose <M>{String.raw`X=\Spec k[x]`}</M> (with function field{' '}
          <M>{String.raw`k(x)`}</M>). Find its normalization in the field extension{' '}
          <M>{String.raw`k(y)`}</M>, where <M>{String.raw`y^2=x^2+x`}</M>. (Again we get a Dedekind
          domain.) Hint: this can be done without too much pain. Show that{' '}
          <M>{String.raw`\Spec k[x,y]/(x^2+x-y^2)`}</M> is normal, possibly by identifying it as an open
          subset of <M>{String.raw`\P^1_k`}</M>, or possibly using Exercise 5.4.H.
        </p>
        <p>
          (b) Suppose <M>{String.raw`X=\P^1`}</M>, with distinguished open{' '}
          <M>{String.raw`\Spec k[x]`}</M>. Find its normalization in the field extension{' '}
          <M>{String.raw`k(x,y)`}</M>, where <M>{String.raw`y^2=x^2+x`}</M>. (Part (a) involves computing
          the normalization over one affine open set; now figure out what happens over the “other” affine
          open set, and how to glue.)
        </p>
      </Exercise>

      <p>
        <RunIn>9.7.2. Fancy fact: Finiteness of integral closure.</RunIn>
      </p>
      <p>The following fact is useful.</p>

      <Theorem num="9.7.3" title="finiteness of integral closure">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is a Noetherian integral domain,{' '}
            <M>{String.raw`K=K(A)`}</M>, <M>{String.raw`L/K`}</M> is a finite extension of fields, and{' '}
            <M>{String.raw`B`}</M> is the integral closure of <M>{String.raw`A`}</M> in{' '}
            <M>{String.raw`L`}</M> (“the integral closure of <M>{String.raw`A`}</M> in the field
            extension <M>{String.raw`L/K`}</M>”, i.e., those elements of <M>{String.raw`L`}</M> integral
            over <M>{String.raw`A`}</M>).
          </em>
        </p>
        <p>
          <em>
            (a) If <M>{String.raw`A`}</M> is integrally closed and <M>{String.raw`L/K`}</M> is
            separable, then <M>{String.raw`B`}</M> is a finitely generated{' '}
            <M>{String.raw`A`}</M>-module.
          </em>
        </p>
        <p>
          <em>
            (b) (E. Noether) If <M>{String.raw`A`}</M> is a finitely generated{' '}
            <M>{String.raw`k`}</M>-algebra, then <M>{String.raw`B`}</M> is a finitely generated{' '}
            <M>{String.raw`A`}</M>-module.
          </em>
        </p>
      </Theorem>

      <p>
        Eisenbud gives a proof in a page and a half: (a) is <Cite k="E" at="Prop. 13.14" /> and (b) is{' '}
        <Cite k="E" at="Cor. 13.13" />. A sketch is given in §9.7.5.
      </p>

      <p>
        <RunIn>9.7.4. Warning.</RunIn> Part (b) does <em>not</em> hold for Noetherian{' '}
        <M>{String.raw`A`}</M> in general. In fact, the integral closure of a Noetherian ring need not be
        Noetherian (see <Cite k="E" at="p. 299" /> for some discussion). This is alarming. The existence
        of such an example is a sign that Theorem 9.7.3 is not easy.
      </p>

      <Exercise num="9.7.M">
        <p>
          (a) Show that if <M>{String.raw`X`}</M> is an integral finite type{' '}
          <M>{String.raw`k`}</M>-scheme, then its normalization{' '}
          <M>{String.raw`\nu\colon\widetilde{X}\to X`}</M> is a finite morphism.
        </p>
        <p>
          (b) Suppose <M>{String.raw`X`}</M> is a locally Noetherian integral scheme. Show that if{' '}
          <M>{String.raw`X`}</M> is normal, then the normalization in a <em>finite</em> separable field
          extension is a finite morphism. Show that if <M>{String.raw`X`}</M> is an integral finite type{' '}
          <M>{String.raw`k`}</M>-scheme, then the normalization in a finite extension of fields is a
          finite morphism. In particular, once we define “variety” (Definition 10.1.7), you will see that
          this implies that the normalization of a variety (including in a finite field extension) is a
          variety.
        </p>
      </Exercise>

      <Exercise num="9.7.N">
        <p>
          Show that if <M>{String.raw`X`}</M> is an integral finite type <M>{String.raw`k`}</M>-scheme,
          then the normalization morphism is birational. (Hint: Proposition 6.5.7; or solve Exercise
          9.7.O first.)
        </p>
      </Exercise>

      <Exercise num="9.7.O">
        <p>
          Suppose that <M>{String.raw`X`}</M> is an integral finite type <M>{String.raw`k`}</M>-scheme.
          Show that the normalization map of <M>{String.raw`X`}</M> is an isomorphism on an open dense
          subset of <M>{String.raw`X`}</M>. Hint: Proposition 6.5.5.
        </p>
      </Exercise>

      <Exercise num="9.7.P">
        <p>
          Suppose <M>{String.raw`\rho\colon Z\to X`}</M> is a finite birational morphism from an
          irreducible variety to an irreducible <em>normal</em> variety. Show that{' '}
          <M>{String.raw`\rho`}</M> extends to an isomorphism.
        </p>
      </Exercise>

      <p>
        <RunIn>
          9.7.5. ⋆⋆Sketch of proof of finiteness of integral closure, Theorem 9.7.3.
        </RunIn>{' '}
        Here is a sketch to show the structure of the argument. It uses commutative algebra ideas from
        Chapter 11, so you should only glance at this to see that nothing fancy is going on.{' '}
        <em>Part (a)</em>: reduce to the case where <M>{String.raw`L/K`}</M> is Galois, with group{' '}
        <M>{String.raw`\{\sigma_1,\dots,\sigma_n\}`}</M>. Choose{' '}
        <M>{String.raw`b_1,\dots,b_n\in B`}</M> forming a <M>{String.raw`K`}</M>-vector space basis of{' '}
        <M>{String.raw`L`}</M>. Let <M>{String.raw`M`}</M> be the matrix (familiar from Galois theory)
        with <M>{String.raw`ij`}</M>th entry <M>{String.raw`\sigma_i b_j`}</M>, and let{' '}
        <M>{String.raw`d=\det M`}</M>. Show that the entries of <M>{String.raw`M`}</M> lie in{' '}
        <M>{String.raw`B`}</M>, and that <M>{String.raw`d^2\in K`}</M> (as <M>{String.raw`d^2`}</M> is
        Galois-fixed). Show that <M>{String.raw`d\neq 0`}</M> using linear independence of characters.
        Then complete the proof by showing that{' '}
        <M>{String.raw`B\subset d^{-2}(Ab_1+\cdots+Ab_n)`}</M> (submodules of finitely generated modules
        over Noetherian rings are also Noetherian, Exercise 3.6.X) as follows. Suppose{' '}
        <M>{String.raw`b\in B`}</M>, and write <M>{String.raw`b=\sum c_ib_i`}</M> (
        <M>{String.raw`c_i\in K`}</M>). If <M>{String.raw`c`}</M> is the column vector with entries{' '}
        <M>{String.raw`c_i`}</M>, show that the <M>{String.raw`i`}</M>th entry of the column vector{' '}
        <M>{String.raw`Mc`}</M> is <M>{String.raw`\sigma_i b\in B`}</M>. Multiplying{' '}
        <M>{String.raw`Mc`}</M> on the left by <M>{String.raw`\operatorname{adj} M`}</M> (see the trick
        of the proof of Lemma 7.2.1), show that <M>{String.raw`dc_i\in B`}</M>. Thus{' '}
        <M>{String.raw`d^2c_i\in B\cap K=A`}</M> (as <M>{String.raw`A`}</M> is integrally closed), as
        desired.
      </p>
      <p>
        For <em>(b)</em>, use the <C id="noether-normalization">Noether Normalization Lemma</C> 11.2.4
        to reduce to the case <M>{String.raw`A=k[x_1,\dots,x_n]`}</M>. Reduce to the case where{' '}
        <M>{String.raw`L`}</M> is normally closed over <M>{String.raw`K`}</M>. Let{' '}
        <M>{String.raw`L'`}</M> be the subextension of <M>{String.raw`L/K`}</M> so that{' '}
        <M>{String.raw`L/L'`}</M> is Galois and <M>{String.raw`L'/K`}</M> is purely inseparable. Use part
        (a) to reduce to the case <M>{String.raw`L=L'`}</M>. If <M>{String.raw`L'\neq K`}</M>, then for
        some <M>{String.raw`q`}</M>, <M>{String.raw`L'`}</M> is generated over <M>{String.raw`K`}</M> by
        the <M>{String.raw`q`}</M>th root of a finite set of rational functions. Reduce to the case{' '}
        <M>{String.raw`L'=k'(x_1^{1/q},\dots,x_n^{1/q})`}</M> where <M>{String.raw`k'/k`}</M> is a
        finite purely inseparable extension. In this case, show that{' '}
        <M>{String.raw`B=k'[x_1^{1/q},\dots,x_n^{1/q}]`}</M>, which is indeed finite over{' '}
        <M>{String.raw`k[x_1,\dots,x_n]`}</M>. <span className="text-stone-400">□</span>
      </p>
    </Section>
  )
}
