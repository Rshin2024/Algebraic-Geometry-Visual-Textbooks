import { useState } from 'react'
import {
  M, MD, EqTag, Section, Definition, Example, Exercise, C, Expand, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout,
  Plot, Axes, Curve, Dot, Seg, Note, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * A presheaf is a *rule* attached to the poset of open sets. Here the poset is
 * three nested intervals and the reader watches the restriction maps fire.
 */
function PresheafPosetWidget() {
  const [value, setValue] = useState('sin')
  const fns: Record<string, (x: number) => number> = {
    sin: (x) => Math.sin(2 * x),
    poly: (x) => 0.4 * x * x - 1,
    exp: (x) => Math.exp(0.5 * x) - 1.5,
  }
  const f = fns[value]
  const rows = [
    { name: 'W = (−3, 3)', r: 3, tone: '#d6d3d1' },
    { name: 'V = (−1.8, 1.8)', r: 1.8, tone: '#a8a29e' },
    { name: 'U = (−0.7, 0.7)', r: 0.7, tone: '#7c3aed' },
  ]

  return (
    <WidgetFrame
      title="A presheaf assigns a set to each open, and a map to each inclusion"
      onReset={() => setValue('sin')}
      caption={
        <>
          Pick a section of <M>{String.raw`\sO`}</M> over the biggest open{' '}
          <M>{String.raw`W`}</M>. Its images under{' '}
          <M>{String.raw`\operatorname{res}_{W,V}`}</M> and{' '}
          <M>{String.raw`\operatorname{res}_{W,U}`}</M> are shown below it. The data of a
          presheaf is precisely: one set per open, one map per inclusion, composing
          correctly. Nothing yet says the sets are determined by small opens — that is
          what the two sheaf axioms will add.
        </>
      }
    >
      <Row>
        <Choice
          label="section over W"
          value={value}
          onChange={setValue}
          options={[
            { value: 'sin', label: 'sin 2x' },
            { value: 'poly', label: '0.4x² − 1' },
            { value: 'exp', label: 'e^{x/2} − 1.5' },
          ]}
        />
      </Row>
      {rows.map((row) => (
        <div key={row.name} className="mt-1">
          <p className="text-[12px] text-stone-600">{row.name}</p>
          <Plot xDomain={[-3.2, 3.2]} yDomain={[-2.6, 2.6]} height={100} pad={12}>
            <Seg from={[-3.2, 0]} to={[3.2, 0]} stroke="#e7e5e4" />
            <Curve f={(x) => (Math.abs(x) <= row.r ? f(x) : NaN)} stroke={row.tone} width={2.5} />
          </Plot>
        </div>
      ))}
    </WidgetFrame>
  )
}

/**
 * The stalk as a filtered colimit: shrink the neighbourhood and watch what
 * information survives.
 */
function StalkColimitWidget() {
  const [n, setN] = useState(3)
  const radii = [2.4, 1.6, 1.0, 0.6, 0.35, 0.2]
  const r = radii[Math.min(n, radii.length - 1)]

  return (
    <WidgetFrame
      title="F_p = colim over neighbourhoods of p"
      onReset={() => setN(3)}
      caption={
        <>
          The index set is the collection of open sets containing{' '}
          <M>{String.raw`p`}</M>, ordered by reverse inclusion. It is{' '}
          <em>filtered</em>: any two neighbourhoods contain a third. The colimit takes the
          disjoint union of all the <M>{String.raw`\sF(U)`}</M> and identifies two sections
          as soon as they agree on some smaller <M>{String.raw`U`}</M> — which is exactly
          the hands-on description of germs.
        </>
      }
    >
      <Row>
        <Stepper label="shrink the neighbourhood" value={n} onChange={setN} min={0} max={5} />
        <Readout label="radius" value={r.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.4, 1.4]} height={170}>
        <Axes />
        {radii.map((rr, i) => (
          <Seg key={i} from={[-rr, 1.15 - i * 0.22]} to={[rr, 1.15 - i * 0.22]} stroke={i <= n ? '#7c3aed' : '#e7e5e4'} width={i === n ? 3.5 : 1.6} />
        ))}
        <Dot x={0} y={0} r={4} label="p" />
        <Note x={-2.5} y={-0.9} fill="#57534e">every one of these opens contributes sections</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * The bounded-functions presheaf: identity holds, gluability fails. Boundedness
 * is not a local condition, and you can watch the sup run away.
 */
function BoundedNotSheafWidget() {
  const [n, setN] = useState(3)
  const bound = Math.pow(2, n)

  return (
    <WidgetFrame
      title="Bounded functions do not glue"
      onReset={() => setN(3)}
      caption={
        <>
          On each disc <M>{String.raw`U_n = \{|z| < 2^n\}`}</M> the function{' '}
          <M>{String.raw`f(z) = z`}</M> is bounded, and these agree on overlaps. But the
          union of the <M>{String.raw`U_n`}</M> is all of <M>{String.raw`\C`}</M>, and{' '}
          <M>{String.raw`z`}</M> is not bounded there — so the compatible local sections
          have no global section restricting to them. Gluability fails. (The identity
          axiom does hold: two bounded functions agreeing on a cover are equal.)
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={8} />
        <Readout label="sup |f| on U_n" value={bound.toFixed(0)} />
        <Readout label="bounded on U_n?" value="yes" />
        <Readout label="bounded on ⋃ U_n = C?" value="no" />
      </Row>
      <NumberLine
        width={430}
        label="radii of the cover"
        points={Array.from({ length: 9 }, (_, i) => ({
          at: i / 8,
          kind: i <= n ? ('closed' as const) : ('generic' as const),
          label: i <= n ? `2^${i}` : undefined,
        }))}
        generic="→ ∞"
      />
    </WidgetFrame>
  )
}

/** The skyscraper sheaf: sections over `U` depend only on whether `p ∈ U`. */
function SkyscraperWidget() {
  const [a, setA] = useState(1.5)
  const [b, setB] = useState(5.5)
  const p = 4
  const lo = Math.min(a, b), hi = Math.max(a, b)
  const contains = p > lo && p < hi

  return (
    <WidgetFrame
      title="i_{p,*}S: one storey everywhere, a skyscraper at p"
      onReset={() => { setA(1.5); setB(5.5) }}
      caption={
        <>
          Drag the ends of <M>{String.raw`U`}</M>. The set of sections is{' '}
          <M>{String.raw`S`}</M> the instant <M>{String.raw`U`}</M> swallows{' '}
          <M>{String.raw`p`}</M>, and the one-element set <M>{String.raw`\{e\}`}</M>{' '}
          otherwise; the restriction maps are the identity or the unique map to{' '}
          <M>{String.raw`\{e\}`}</M>. Both sheaf axioms are immediate, because a cover of{' '}
          <M>{String.raw`U`}</M> contains <M>{String.raw`p`}</M> in at least one piece
          exactly when <M>{String.raw`U`}</M> does.
        </>
      }
    >
      <Row>
        <Slider label="left end of U" value={a} onChange={setA} min={0} max={8} step={0.25} format={(v) => v.toFixed(2)} />
        <Slider label="right end of U" value={b} onChange={setB} min={0} max={8} step={0.25} format={(v) => v.toFixed(2)} />
        <Readout label="i_{p,*}S(U)" value={contains ? 'S' : '{e}'} />
      </Row>
      <Plot xDomain={[-0.4, 8.4]} yDomain={[-1, 3]} height={170}>
        <Seg from={[-0.2, 0]} to={[8.2, 0]} stroke="#44403c" />
        <Seg from={[lo, 0]} to={[hi, 0]} stroke="#7c3aed" width={5} />
        <Seg from={[p, 0]} to={[p, 2.4]} stroke="#be123c" width={3} />
        <Dot x={p} y={0} r={4} fill="#be123c" />
        <Note x={p + 0.15} y={2.5} fill="#be123c">stalk S</Note>
        <Note x={(lo + hi) / 2} y={-0.6} anchor="middle" fill="#7c3aed">U</Note>
        <Note x={-0.3} y={2.5} fill="#57534e">X</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Constant presheaf vs. constant sheaf on the two-point discrete space -- the
 * smallest place gluability breaks.
 */
function ConstantSheafWidget() {
  const [s, setS] = useState('0')
  const [t, setT] = useState('1')
  const agree = s === t

  return (
    <WidgetFrame
      title="Two points, two values"
      onReset={() => { setS('0'); setT('1') }}
      caption={
        <>
          <M>{String.raw`X = \{x, y\}`}</M> with the discrete topology, covered by{' '}
          <M>{String.raw`\{x\}`}</M> and <M>{String.raw`\{y\}`}</M>, which do not meet — so
          the compatibility condition on overlaps is vacuous. The constant presheaf offers
          only the single set <M>{String.raw`S`}</M> over <M>{String.raw`X`}</M>, so it can
          glue the pair only when the two chosen values already agree: gluability fails.
          Locally constant functions have no such trouble.
        </>
      }
    >
      <Row>
        <Choice label="value on {x}" value={s} onChange={setS} options={[{ value: '0', label: '0' }, { value: '1', label: '1' }, { value: '2', label: '2' }]} />
        <Choice label="value on {y}" value={t} onChange={setT} options={[{ value: '0', label: '0' }, { value: '1', label: '1' }, { value: '2', label: '2' }]} />
      </Row>
      <div className="mt-2 grid gap-2 text-[13px] sm:grid-cols-2">
        <div className={`rounded border p-2 ${agree ? 'border-emerald-300 bg-emerald-50/60' : 'border-rose-300 bg-rose-50/60'}`}>
          <p className="font-medium">
            constant presheaf <M>{String.raw`\underline{S}^{\mathrm{pre}}`}</M>
          </p>
          <p className="text-stone-700">
            {agree
              ? `glues: the element ${s} of S restricts to both`
              : 'cannot glue: no single element of S restricts to two different values'}
          </p>
        </div>
        <div className="rounded border border-emerald-300 bg-emerald-50/60 p-2">
          <p className="font-medium">
            constant sheaf <M>{String.raw`\underline{S}`}</M>
          </p>
          <p className="text-stone-700">
            glues: the function <M>{String.raw`x \mapsto`}</M> {s},{' '}
            <M>{String.raw`y \mapsto`}</M> {t} is locally constant
          </p>
        </div>
      </div>
    </WidgetFrame>
  )
}

/** The espace étalé: stalks stacked over the base, sections as horizontal sheets. */
function EspaceEtaleWidget() {
  const [sheets, setSheets] = useState(3)
  const [showSection, setShowSection] = useState(true)
  const idx = Array.from({ length: sheets }, (_, i) => i)

  return (
    <WidgetFrame
      title="The space of sections, drawn"
      onReset={() => { setSheets(3); setShowSection(true) }}
      caption={
        <>
          The set <M>{String.raw`\mathbf{F}`}</M> is the disjoint union of all the stalks,
          fibred over <M>{String.raw`X`}</M> by <M>{String.raw`\pi`}</M>. Each section{' '}
          <M>{String.raw`s \in \sF(U)`}</M> sweeps out the subset{' '}
          <M>{String.raw`\{(x, s_x) : x \in U\}`}</M>, and these sets are declared open.
          Over the open set they cover, <M>{String.raw`\pi`}</M> is a homeomorphism — which
          is why the picture looks like a stack of sheets, one for each germ.
        </>
      }
    >
      <Row>
        <Stepper label="sheets" value={sheets} onChange={setSheets} min={1} max={5} />
        <Toggle label="highlight one section over U" value={showSection} onChange={setShowSection} />
      </Row>
      <Plot xDomain={[-0.3, 6.3]} yDomain={[-1.2, 3.4]} height={210}>
        <Seg from={[-0.1, -0.9]} to={[6.1, -0.9]} stroke="#44403c" width={1.6} />
        <Note x={6.0} y={-1.15} anchor="end" fill="#57534e">X</Note>
        {idx.map((i) => (
          <Curve
            key={i}
            f={(x) => 0.4 + i * 0.75 + 0.25 * Math.sin(1.3 * x + i)}
            stroke={showSection && i === 1 ? '#7c3aed' : '#d6d3d1'}
            width={showSection && i === 1 ? 3 : 1.8}
          />
        ))}
        {showSection && <Seg from={[1.4, -0.9]} to={[4.6, -0.9]} stroke="#7c3aed" width={4} />}
        {showSection && <Note x={3.0} y={-1.15} anchor="middle" fill="#7c3aed">U</Note>}
        {[1, 2.4, 3.8, 5.2].map((x) => (
          <Seg key={x} from={[x, -0.85]} to={[x, 3.1]} stroke="#e7e5e4" dash="3 4" />
        ))}
        <Note x={0} y={3.2} fill="#57534e">F (the espace étalé)</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Pushforward: `π_*F(V) = F(π^{-1} V)`, with a fold map so preimages are interesting. */
function PushforwardWidget() {
  const [a, setA] = useState(0.4)
  const [b, setB] = useState(1.6)
  const lo = Math.min(a, b), hi = Math.max(a, b)
  // π: X = [-3,3] -> Y = [0,3], π(x) = |x|
  const preimages: [number, number][] = [[-hi, -lo], [lo, hi]]

  return (
    <WidgetFrame
      title="π_*F(V) = F(π⁻¹(V))"
      onReset={() => { setA(0.4); setB(1.6) }}
      caption={
        <>
          Here <M>{String.raw`\pi : X = [-3,3] \to Y = [0,3]`}</M> is{' '}
          <M>{String.raw`x \mapsto |x|`}</M>. Choose an open{' '}
          <M>{String.raw`V \subset Y`}</M> and its preimage lights up in{' '}
          <M>{String.raw`X`}</M>: two intervals, so a section of{' '}
          <M>{String.raw`\pi_* \sF`}</M> over <M>{String.raw`V`}</M> is a pair of sections
          of <M>{String.raw`\sF`}</M>. Because <M>{String.raw`\pi^{-1}`}</M> turns covers
          of <M>{String.raw`V`}</M> into covers of <M>{String.raw`\pi^{-1}(V)`}</M>, the
          two sheaf axioms transfer for free.
        </>
      }
    >
      <Row>
        <Slider label="left end of V" value={a} onChange={setA} min={0} max={3} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label="right end of V" value={b} onChange={setB} min={0} max={3} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="components of π⁻¹(V)" value={lo <= 0 ? 1 : 2} />
      </Row>
      <Plot xDomain={[-3.4, 3.4]} yDomain={[-0.6, 3.4]} height={220}>
        <Curve f={(x) => Math.abs(x)} stroke="#a8a29e" />
        <Seg from={[-3.3, 0]} to={[3.3, 0]} stroke="#44403c" />
        {preimages.map(([u, v], i) => (
          <Seg key={i} from={[u, 0]} to={[v, 0]} stroke="#7c3aed" width={5} />
        ))}
        <Seg from={[-3.3, lo]} to={[3.3, lo]} stroke="#e7e5e4" dash="3 3" />
        <Seg from={[-3.3, hi]} to={[3.3, hi]} stroke="#e7e5e4" dash="3 3" />
        <Note x={-3.3} y={(lo + hi) / 2} fill="#be123c">V</Note>
        <Note x={3.3} y={-0.45} anchor="end" fill="#7c3aed">π⁻¹(V) ⊂ X</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The O_X-module square (2.2.13.1): multiply then restrict = restrict then multiply. */
function OXModuleSquareWidget() {
  const [r, setR] = useState(1.2)
  const f = (x: number) => 0.6 + 0.35 * Math.cos(2 * x)
  const s = (x: number) => Math.sin(1.6 * x)

  return (
    <WidgetFrame
      title="Multiply then restrict, or restrict then multiply"
      onReset={() => setR(1.2)}
      caption={
        <>
          <M>{String.raw`f \in \sO_X(V)`}</M> acts on <M>{String.raw`s \in \sF(V)`}</M>.
          The two ways around the square (2.2.13.1) both produce the dashed curve over{' '}
          <M>{String.raw`U`}</M>. There is nothing to prove here — it is a
          <em> requirement</em> on the data, and it is what makes the stalks{' '}
          <M>{String.raw`\sF_p`}</M> modules over <M>{String.raw`\sO_{X,p}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<>radius of <M>{String.raw`U`}</M></>} value={r} onChange={setR} min={0.2} max={2.8} step={0.1} format={(v) => v.toFixed(1)} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.6, 1.6]} height={200}>
        <Axes grid />
        <Curve f={f} stroke="#0891b2" dash="3 4" />
        <Curve f={s} stroke="#a8a29e" dash="3 4" />
        <Curve f={(x) => f(x) * s(x)} stroke="#d6d3d1" width={5} />
        <Curve f={(x) => (Math.abs(x) <= r ? f(x) * s(x) : NaN)} stroke="#7c3aed" width={4} />
        <Curve f={(x) => (Math.abs(x) <= r ? f(x) * s(x) : NaN)} stroke="#0f766e" width={1.6} dash="4 4" />
        <Seg from={[-r, -1.45]} to={[r, -1.45]} stroke="#7c3aed" width={3} />
        <Note x={-2.9} y={1.35} fill="#0891b2">f</Note>
        <Note x={-2.9} y={1.05} fill="#78716c">s</Note>
        <Note x={-2.9} y={0.75} fill="#7c3aed">fs, restricted to U</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section22() {
  return (
    <Section num="2.2" title="Definition of sheaf and presheaf">
      <p>
        We now formalize these notions, by defining{' '}
        <C id="presheaf">presheaves</C> and sheaves. Presheaves are simpler to define, and
        notions such as kernel and <C id="cokernel">cokernel</C> are straightforward.
        Sheaves are more complicated to define, and some notions such as cokernel require
        more thought. But sheaves are more useful because they are in some vague sense more
        geometric; you can get information about a sheaf locally.
      </p>

      <p id="n2.2.1">
        <strong>
          2.2.1. Definition of sheaf and presheaf on a topological space{' '}
          <M>{String.raw`X`}</M>.
        </strong>
      </p>

      <p>
        To be concrete, we will define sheaves of sets. However, in the definition the{' '}
        <C id="category">category</C> <M>{String.raw`\mathit{Sets}`}</M> can be replaced by
        any category, and other important examples are{' '}
        <C id="abelian-group">abelian groups</C> <M>{String.raw`\mathit{Ab}`}</M>,{' '}
        <M>{String.raw`k`}</M>-vector spaces <M>{String.raw`\mathit{Vec}_k`}</M>, rings{' '}
        <M>{String.raw`\mathit{Rings}`}</M>, modules over a ring{' '}
        <M>{String.raw`\mathit{Mod}_A`}</M>, and more. (You may have to think more when
        dealing with a category of objects that aren’t “sets with additional structure”,
        but there aren’t any new complications. In any case, this won’t be relevant for us,
        although people who want to do this should start by solving Exercise 2.2.C.)
        Sheaves (and presheaves) are often written in calligraphic font. The fact that{' '}
        <M>{String.raw`\sF`}</M> is a sheaf on a topological space{' '}
        <M>{String.raw`X`}</M> is often written as
      </p>

      <MD>{String.raw`\begin{array}{c} \sF \\ \Big| \\ X \end{array}`}</MD>

      <Definition num="2.2.2" title="Presheaf">
        <p>
          A presheaf <M>{String.raw`\sF`}</M> on a topological space{' '}
          <M>{String.raw`X`}</M> is the following data.
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            To each open set <M>{String.raw`U \subset X`}</M>, we have a set{' '}
            <M>{String.raw`\sF(U)`}</M> (e.g., the set of differentiable functions in our
            motivating example). (<em>Notational warning:</em> Several notations are in
            use, for various good reasons:{' '}
            <M>{String.raw`\sF(U) = \Gamma(U, \sF) = H^0(U, \sF)`}</M>. We will use them
            all.) The elements of <M>{String.raw`\sF(U)`}</M> are called{' '}
            <strong>sections</strong> of <M>{String.raw`\sF`}</M> over{' '}
            <M>{String.raw`U`}</M>. (§2.2.11 combined with Exercise 2.2.G gives a
            motivation for this terminology, although this isn’t so important for us.)
            <p className="mt-2">
              By convention, if the “<M>{String.raw`U`}</M>” is omitted, it is implicitly
              taken to be <M>{String.raw`X`}</M>: “sections of <M>{String.raw`\sF`}</M>”
              means “sections of <M>{String.raw`\sF`}</M> over <M>{String.raw`X`}</M>”.
              These are also called <C id="global-sections">global sections</C>.
            </p>
          </li>
          <li>
            For each inclusion <M>{String.raw`U \into V`}</M> of open sets, we have a{' '}
            <strong>restriction map</strong>{' '}
            <M>{String.raw`\operatorname{res}_{V,U} : \sF(V) \to \sF(U)`}</M> (just as we
            did for differentiable functions).
          </li>
        </ul>
        <p>The data is required to satisfy the following two conditions.</p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            The map <M>{String.raw`\operatorname{res}_{U,U}`}</M> is the identity:{' '}
            <M>{String.raw`\operatorname{res}_{U,U} = \id_{\sF(U)}`}</M>.
          </li>
          <li>
            If <M>{String.raw`U \into V \into W`}</M> are inclusions of open sets, then the
            restriction maps commute, i.e.,
            <MD>{String.raw`
\begin{array}{ccc}
\sF(W) & \xrightarrow{\ \operatorname{res}_{W,V}\ } & \sF(V) \\
 & \searrow{\scriptstyle \operatorname{res}_{W,U}} & \big\downarrow{\scriptstyle \operatorname{res}_{V,U}} \\
 & & \sF(U)
\end{array}`}</MD>
            commutes.
          </li>
        </ul>
      </Definition>

      <Expand kind="widget" title="Operate a presheaf: sets on opens, maps on inclusions">
        <p>
          A presheaf has exactly two moving parts, and both are visible here: what you get
          over each open set, and what happens when you slide down an inclusion. Nothing in
          the definition yet forces the big sets to be reconstructible from the small ones.
        </p>
        <PresheafPosetWidget />
      </Expand>

      <Exercise
        num="2.2.A"
        title="for category-lovers: “a presheaf is the same as a contravariant functor”"
      >
        <p>
          Given any topological space <M>{String.raw`X`}</M>, we have a “category of open
          sets” (Example 1.2.9), where the objects are the open sets and the morphisms are
          inclusions. Verify that the data of a presheaf is precisely the data of a{' '}
          <C id="contravariant-functor">contravariant functor</C> from the category of open
          sets of <M>{String.raw`X`}</M> to the category of sets. (This interpretation is
          surprisingly useful.)
        </p>
      </Exercise>

      <Definition num="2.2.3" title="Stalks and germs">
        <p>
          We define the stalk of a presheaf at a point in two equivalent ways. One will be
          hands-on, and the other will be as a colimit.
        </p>
      </Definition>

      <p id="n2.2.4">
        <strong>2.2.4.</strong> Define the <strong>stalk</strong> of a presheaf{' '}
        <M>{String.raw`\sF`}</M> at a point <M>{String.raw`p`}</M> to be the set of germs
        of <M>{String.raw`\sF`}</M> at <M>{String.raw`p`}</M>, denoted{' '}
        <M>{String.raw`\sF_p`}</M>, as in the example of §2.1.1. Germs correspond to
        sections over some open set containing <M>{String.raw`p`}</M>, and two of these
        sections are considered the same if they agree on some smaller open set. More
        precisely: the stalk is
      </p>

      <MD>{String.raw`\{(f, \text{open } U) : p \in U,\ f \in \sF(U)\}`}</MD>

      <p>
        modulo the relation that <M>{String.raw`(f, U) \sim (g, V)`}</M> if there is some
        open set <M>{String.raw`W \subset U, V`}</M> where <M>{String.raw`p \in W`}</M> and{' '}
        <M>{String.raw`\operatorname{res}_{U,W} f = \operatorname{res}_{V,W} g`}</M>. (To
        explain the agricultural terminology: the French name “germe” is meant to suggest a
        tiny shoot sprouting from a seed, cf. “germinate”.)
      </p>

      <p id="n2.2.5">
        <strong>2.2.5.</strong> A useful equivalent definition of a stalk is as a colimit
        of all <M>{String.raw`\sF(U)`}</M> over all open sets <M>{String.raw`U`}</M>{' '}
        containing <M>{String.raw`p`}</M>:
      </p>

      <MD>{String.raw`\sF_p = \varinjlim \sF(U).`}</MD>

      <p>
        The index category is a <C id="filtered-set">filtered set</C> (given any two such
        open sets, there is a third such set contained in both), so these two definitions
        are the same by Exercise 1.4.D. Hence we can define stalks for sheaves of sets,
        groups, rings, and other things for which colimits exist for directed sets. It is
        very helpful to keep both definitions of stalk in mind at the same time.
      </p>

      <Expand kind="widget" title="Watch the colimit filter down to a point">
        <StalkColimitWidget />
      </Expand>

      <p>
        If <M>{String.raw`p \in U`}</M>, and <M>{String.raw`f \in \sF(U)`}</M>, then the
        image of <M>{String.raw`f`}</M> in <M>{String.raw`\sF_p`}</M> is called the{' '}
        <strong>germ</strong> of <M>{String.raw`f`}</M> at <M>{String.raw`p`}</M>.
        (Warning: unlike the example of §2.1.1, in general, the value of a section at a
        point doesn’t make sense.)
      </p>

      <Definition num="2.2.6" title="Sheaf">
        <p>
          A presheaf is a <strong>sheaf</strong> if it satisfies two more axioms. Notice
          that these axioms use the additional information of when some open sets cover
          another.
        </p>
        <p>
          <strong>Identity axiom.</strong> If <M>{String.raw`\{U_i\}_{i \in I}`}</M> is an
          open cover of <M>{String.raw`U`}</M>, and{' '}
          <M>{String.raw`f_1, f_2 \in \sF(U)`}</M>, and{' '}
          <M>{String.raw`\operatorname{res}_{U,U_i} f_1 = \operatorname{res}_{U,U_i} f_2`}</M>{' '}
          for all <M>{String.raw`i`}</M>, then <M>{String.raw`f_1 = f_2`}</M>.
        </p>
        <p>
          (A presheaf satisfying the identity axiom is called a{' '}
          <strong>separated presheaf</strong>, but we will not use that notation in any
          essential way.)
        </p>
        <p>
          <strong>Gluability axiom.</strong> If <M>{String.raw`\{U_i\}_{i \in I}`}</M> is
          an open cover of <M>{String.raw`U`}</M>, then given{' '}
          <M>{String.raw`f_i \in \sF(U_i)`}</M> for all <M>{String.raw`i`}</M>, such that{' '}
          <M>{String.raw`\operatorname{res}_{U_i, U_i \cap U_j} f_i = \operatorname{res}_{U_j, U_i \cap U_j} f_j`}</M>{' '}
          for all <M>{String.raw`i, j`}</M>, then there is some{' '}
          <M>{String.raw`f \in \sF(U)`}</M> such that{' '}
          <M>{String.raw`\operatorname{res}_{U,U_i} f = f_i`}</M> for all{' '}
          <M>{String.raw`i`}</M>.
        </p>
      </Definition>

      <p>
        In mathematics, definitions often come paired: “at most one” and “at least one”. In
        this case, identity means there is at most one way to glue, and gluability means
        that there is at least one way to glue.
      </p>

      <p>
        (For experts and scholars of the empty set only: an additional axiom sometimes
        included is that <M>{String.raw`\sF(\emptyset)`}</M> is a one-element set, and in
        general, for a sheaf with values in a category,{' '}
        <M>{String.raw`\sF(\emptyset)`}</M> is required to be the{' '}
        <C id="final-object">final object</C> in the category. This actually follows from
        the above definitions, assuming that the empty product is appropriately defined as
        the final object.)
      </p>

      <p>
        <em>Example.</em> If <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> are
        disjoint, then{' '}
        <M>{String.raw`\sF(U \cup V) = \sF(U) \times \sF(V)`}</M>. Here we use the fact
        that <M>{String.raw`\sF(\emptyset)`}</M> is the final object.
      </p>

      <p>
        The stalk of a sheaf at a point is just its stalk as a presheaf — the same
        definition applies — and similarly for the germs of a section of a sheaf.
      </p>

      <Exercise num="2.2.B" title="unimportant: presheaves that are not sheaves">
        <p>
          Show that the following are presheaves on <M>{String.raw`\C`}</M> (with the{' '}
          <C id="classical-topology">classical topology</C>), but not sheaves: (a) bounded
          functions, (b) <C id="holomorphic-function">holomorphic functions</C> admitting a
          holomorphic square root.
        </p>
      </Exercise>

      <Expand kind="widget" title="Why boundedness refuses to be local">
        <p>
          Both failures in Exercise 2.2.B have the same shape: the defining condition is
          not local, so a family of local sections that is perfectly consistent can fail to
          come from anything global. Boundedness is the easier of the two to watch.
        </p>
        <BoundedNotSheafWidget />
      </Expand>

      <p>
        Both of the presheaves in the previous Exercise satisfy the identity axiom. A
        “natural” example failing even the identity axiom is implicit in Remark 2.5.5.
      </p>

      <p>We now make a couple of points intended only for category-lovers.</p>

      <p id="n2.2.7">
        <strong>2.2.7. Interpretation in terms of the equalizer exact sequence.</strong> The
        two axioms for a presheaf to be a sheaf can be interpreted as “
        <C id="exact-sequence">exactness</C>” of the “equalizer exact sequence”:{' '}
        <M>{String.raw`\cdot \longrightarrow \sF(U) \longrightarrow \prod \sF(U_i) \rightrightarrows \prod \sF(U_i \cap U_j)`}</M>
        . Identity is exactness at <M>{String.raw`\sF(U)`}</M>, and gluability is exactness
        at <M>{String.raw`\prod \sF(U_i)`}</M>. I won’t make this precise, or even explain
        what the double right arrow means. (What is an exact sequence of sets?!) But you
        may be able to figure it out from the context.
      </p>

      <Exercise num="2.2.C">
        <p>
          The identity and gluability axioms may be interpreted as saying that{' '}
          <M>{String.raw`\sF(\cup_{i \in I} U_i)`}</M> is a certain{' '}
          <C id="limit">limit</C>. What is that limit?
        </p>
      </Exercise>

      <p>Here are a number of examples of sheaves.</p>

      <Exercise num="2.2.D">
        <p>
          (a) Verify that the examples of §2.1 are indeed sheaves (of differentiable
          functions, or continuous functions, or smooth functions, or functions on a
          manifold or <M>{String.raw`\R^n`}</M>).
        </p>
        <p>
          (b) Show that real-valued continuous functions on (open sets of) a topological
          space <M>{String.raw`X`}</M> form a sheaf.
        </p>
      </Exercise>

      <Example num="2.2.8" title="Important: Restriction of a sheaf">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a sheaf on <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`U`}</M> is an open subset of <M>{String.raw`X`}</M>. Define the{' '}
          <strong>restriction of <M>{String.raw`\sF`}</M> to <M>{String.raw`U`}</M></strong>
          , denoted <M>{String.raw`\sF|_U`}</M>, to be the collection{' '}
          <M>{String.raw`\sF|_U(V) = \sF(V)`}</M> for all open subsets{' '}
          <M>{String.raw`V \subset U`}</M>. Clearly this is a sheaf on{' '}
          <M>{String.raw`U`}</M>. (Unimportant but fun fact: §2.7 will tell us how to
          restrict sheaves to arbitrary subsets.)
        </p>
      </Example>

      <Example num="2.2.9" title="Important: the skyscraper sheaf">
        <p>
          Suppose <M>{String.raw`X`}</M> is a topological space, with{' '}
          <M>{String.raw`p \in X`}</M>, and <M>{String.raw`S`}</M> is a set. Let{' '}
          <M>{String.raw`i_p : p \to X`}</M> be the inclusion. Then{' '}
          <M>{String.raw`i_{p,*}S`}</M> defined by
        </p>
        <MD>{String.raw`i_{p,*}S(U) = \begin{cases} S & \text{if } p \in U, \text{ and} \\ \{e\} & \text{if } p \notin U \end{cases}`}</MD>
        <p>
          forms a sheaf. Here <M>{String.raw`\{e\}`}</M> is any one-element set. (Check
          this if it isn’t clear to you — what are the restriction maps?) This is called a{' '}
          <C id="skyscraper-sheaf">skyscraper sheaf</C>, because the informal picture of it
          looks like a skyscraper at <M>{String.raw`p`}</M>. (Mild caution: this informal
          picture suggests that the only nontrivial stalk of a skyscraper sheaf is at{' '}
          <M>{String.raw`p`}</M>, which isn’t the case. Exercise 13.2.A(b) gives an example,
          although it certainly isn’t the simplest one.) There is an analogous definition
          for sheaves of abelian groups, except{' '}
          <M>{String.raw`i_{p,*}(S)(U) = \{0\}`}</M> if <M>{String.raw`p \notin U`}</M>;
          and for sheaves with values in a category more generally,{' '}
          <M>{String.raw`i_{p,*}S(U)`}</M> should be a final object.
        </p>
        <p>
          (This notation is admittedly hideous, and the alternative{' '}
          <M>{String.raw`(i_p)_*S`}</M> is equally bad. In §2.2.12 we explain this
          notation.)
        </p>
      </Example>

      <Expand kind="widget" title="Slide U past p and watch the sections switch">
        <SkyscraperWidget />
      </Expand>

      <p id="n2.2.10">
        <strong>2.2.10. Constant presheaves and constant sheaves.</strong> Let{' '}
        <M>{String.raw`X`}</M> be a topological space, and <M>{String.raw`S`}</M> a set.
        Define <M>{String.raw`\underline{S}^{\mathrm{pre}}(U) = S`}</M> for all open sets{' '}
        <M>{String.raw`U`}</M>. You will readily verify that{' '}
        <M>{String.raw`\underline{S}^{\mathrm{pre}}`}</M> forms a presheaf (with
        restriction maps the identity). This is called the{' '}
        <strong>constant presheaf</strong> associated to <M>{String.raw`S`}</M>. This isn’t
        (in general) a sheaf. (It may be distracting to say why. Lovers of the empty set
        will insist that the sheaf axioms force the sections over the empty set to be the
        final object in the category, i.e., a one-element set. But even if we patch the
        definition by setting{' '}
        <M>{String.raw`\underline{S}^{\mathrm{pre}}(\emptyset) = \{e\}`}</M>, if{' '}
        <M>{String.raw`S`}</M> has more than one element, and <M>{String.raw`X`}</M> is the
        two-point space with the <C id="discrete-topology">discrete topology</C>, i.e.,
        where every subset is open, you can check that{' '}
        <M>{String.raw`\underline{S}^{\mathrm{pre}}`}</M> fails gluability.)
      </p>

      <Exercise num="2.2.E" title="constant sheaves">
        <p>
          Now let <M>{String.raw`\sF(U)`}</M> be the maps to <M>{String.raw`S`}</M> that
          are <em>locally constant</em>, i.e., for any point <M>{String.raw`p`}</M> in{' '}
          <M>{String.raw`U`}</M>, there is an open neighborhood of <M>{String.raw`p`}</M>{' '}
          where the function is constant. Show that this is a sheaf. (A better description
          is this: endow <M>{String.raw`S`}</M> with the discrete topology, and let{' '}
          <M>{String.raw`\sF(U)`}</M> be the continuous maps{' '}
          <M>{String.raw`U \to S`}</M>.) This is called the{' '}
          <C id="constant-sheaf">constant sheaf</C> (associated to{' '}
          <M>{String.raw`S`}</M>); do not confuse it with the constant presheaf. We denote
          this sheaf <M>{String.raw`\underline{S}`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="The smallest space where the constant presheaf breaks">
        <ConstantSheafWidget />
      </Expand>

      <Exercise num="2.2.F" title="“morphisms glue”">
        <p>
          Suppose <M>{String.raw`Y`}</M> is a topological space. Show that “
          <C id="continuous-map">continuous maps</C> to <M>{String.raw`Y`}</M>” form a
          sheaf of sets on <M>{String.raw`X`}</M>. More precisely, to each open set{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M>, we associate the set of
          continuous maps of <M>{String.raw`U`}</M> to <M>{String.raw`Y`}</M>. Show that
          this forms a sheaf. (Exercise 2.2.D(b), with <M>{String.raw`Y = \R`}</M>, and
          Exercise 2.2.E, with <M>{String.raw`Y = S`}</M> with the discrete topology, are
          both special cases.)
        </p>
      </Exercise>

      <Exercise num="2.2.G">
        <p>This is a fancier version of the previous exercise.</p>
        <p>
          (a) <em>(sheaf of sections of a map)</em> Suppose we are given a continuous map{' '}
          <M>{String.raw`\mu : Y \to X`}</M>. Show that “sections of{' '}
          <M>{String.raw`\mu`}</M>” form a sheaf. More precisely, to each open set{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M>, associate the set of continuous
          maps <M>{String.raw`s : U \to Y`}</M> such that{' '}
          <M>{String.raw`\mu \circ s = \id|_U`}</M>. Show that this forms a sheaf. (For
          those who have heard of <C id="vector-bundle">vector bundles</C>, these are a
          good example.) This is motivation for the phrase “section of a sheaf”.
        </p>
        <p>
          (b) (This exercise is for those who know what a{' '}
          <C id="topological-group">topological group</C> is. If you don’t know what a
          topological group is, you might be able to guess.) Suppose that{' '}
          <M>{String.raw`Y`}</M> is a topological group. Show that continuous maps to{' '}
          <M>{String.raw`Y`}</M> form a sheaf of groups.
        </p>
      </Exercise>

      <p id="n2.2.11">
        <strong>
          2.2.11. ⋆The space of sections (espace étalé) of a (pre)sheaf.
        </strong>{' '}
        Depending on your background, you may prefer the following perspective on sheaves.
        Suppose <M>{String.raw`\sF`}</M> is a presheaf (e.g., a sheaf) on a topological
        space <M>{String.raw`X`}</M>. Construct a topological space{' '}
        <M>{String.raw`\mathbf{F}`}</M> along with a continuous map{' '}
        <M>{String.raw`\pi : \mathbf{F} \to X`}</M> as follows: as a set,{' '}
        <M>{String.raw`\mathbf{F}`}</M> is the disjoint union of all the stalks of{' '}
        <M>{String.raw`\sF`}</M>. This naturally gives a map of sets{' '}
        <M>{String.raw`\pi : \mathbf{F} \to X`}</M>. Topologize{' '}
        <M>{String.raw`\mathbf{F}`}</M> as follows. Each <M>{String.raw`s`}</M> in{' '}
        <M>{String.raw`\sF(U)`}</M> determines a subset{' '}
        <M>{String.raw`\{(x, s_x) : x \in U\}`}</M> of <M>{String.raw`\mathbf{F}`}</M>. The
        topology on <M>{String.raw`\mathbf{F}`}</M> is the weakest topology such that these
        subsets are open. (These subsets form a base of the topology. For each{' '}
        <M>{String.raw`y \in \mathbf{F}`}</M>, there is an open neighborhood{' '}
        <M>{String.raw`V`}</M> of <M>{String.raw`y`}</M> and an open neighborhood{' '}
        <M>{String.raw`U`}</M> of <M>{String.raw`\pi(y)`}</M> such that{' '}
        <M>{String.raw`\pi|_V`}</M> is a <C id="homeomorphism">homeomorphism</C> from{' '}
        <M>{String.raw`V`}</M> to <M>{String.raw`U`}</M>. Do you see why these facts are
        true?) The topological space <M>{String.raw`\mathbf{F}`}</M> could be thought of as
        the space of sections of <M>{String.raw`\sF`}</M> (and in French is called the{' '}
        <strong>espace étalé</strong> of <M>{String.raw`\sF`}</M>). We will not discuss
        this construction at any length, but it can have some advantages: (a) It is always
        better to know as many ways as possible of thinking about a concept. (b) Pullback
        has a natural interpretation in this language (mentioned briefly in Exercise
        2.7.C). (c) Sheafification has a natural interpretation in this language (see
        Remark 2.4.8).
      </p>

      <Expand kind="widget" title="Stack the stalks and see the sheets">
        <EspaceEtaleWidget />
      </Expand>

      <Exercise
        num="2.2.H"
        title="important exercise/definition: the pushforward sheaf or direct image sheaf"
      >
        <p>
          Suppose <M>{String.raw`\pi : X \to Y`}</M> is a continuous map, and{' '}
          <M>{String.raw`\sF`}</M> is a presheaf on <M>{String.raw`X`}</M>. Then define{' '}
          <M>{String.raw`\pi_* \sF`}</M> by{' '}
          <M>{String.raw`\pi_* \sF(V) = \sF(\pi^{-1}(V))`}</M>, where{' '}
          <M>{String.raw`V`}</M> is an open subset of <M>{String.raw`Y`}</M>. Show that{' '}
          <M>{String.raw`\pi_* \sF`}</M> is a presheaf on <M>{String.raw`Y`}</M>, and is a
          sheaf if <M>{String.raw`\sF`}</M> is. This is called the{' '}
          <C id="pushforward-sheaf">pushforward</C> or <strong>direct image</strong> of{' '}
          <M>{String.raw`\sF`}</M>. More precisely, <M>{String.raw`\pi_* \sF`}</M> is
          called the pushforward of <M>{String.raw`\sF`}</M> by{' '}
          <M>{String.raw`\pi`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Preimages of opens, and why the axioms come along">
        <PushforwardWidget />
      </Expand>

      <p id="n2.2.12">
        <strong>2.2.12.</strong> As the notation suggests, the skyscraper sheaf (Example
        2.2.9) can be interpreted as the pushforward of the constant sheaf{' '}
        <M>{String.raw`\underline{S}`}</M> on a one-point space <M>{String.raw`p`}</M>,
        under the inclusion morphism <M>{String.raw`i_p : \{p\} \to X`}</M>.
      </p>

      <p>
        Once we realize that sheaves form a category, we will see that the pushforward is a{' '}
        <C id="functor">functor</C> from sheaves on <M>{String.raw`X`}</M> to sheaves on{' '}
        <M>{String.raw`Y`}</M> (Exercise 2.3.B).
      </p>

      <Exercise num="2.2.I" title="pushforward induces maps of stalks">
        <p>
          Suppose <M>{String.raw`\pi : X \to Y`}</M> is a continuous map, and{' '}
          <M>{String.raw`\sF`}</M> is a sheaf of sets (or rings or{' '}
          <M>{String.raw`A`}</M>-modules) on <M>{String.raw`X`}</M>. If{' '}
          <M>{String.raw`\pi(p) = q`}</M>, describe the natural morphism of stalks{' '}
          <M>{String.raw`(\pi_* \sF)_q \to \sF_p`}</M>. (You can use the explicit definition
          of stalk using representatives, §2.2.4, or the{' '}
          <C id="universal-property">universal property</C>, §2.2.5. If you prefer one way,
          you should try the other.)
        </p>
      </Exercise>

      <Example num="2.2.13" title="Important: Ringed spaces, and OX-modules">
        <p>
          Suppose <M>{String.raw`\sO_X`}</M> is a sheaf of rings on a topological space{' '}
          <M>{String.raw`X`}</M> (i.e., a sheaf on <M>{String.raw`X`}</M> with values in the
          category of <M>{String.raw`\mathit{Rings}`}</M>). Then{' '}
          <M>{String.raw`(X, \sO_X)`}</M> is called a{' '}
          <C id="ringed-space">ringed space</C>. The sheaf of rings is often denoted by{' '}
          <M>{String.raw`\sO_X`}</M>, pronounced “oh-X”. This sheaf is called the{' '}
          <C id="structure-sheaf">structure sheaf</C> of the ringed space. Sections of the
          structure sheaf <M>{String.raw`\sO_X`}</M> over an open subset{' '}
          <M>{String.raw`U`}</M> are called <strong>functions</strong> on{' '}
          <M>{String.raw`U`}</M>. (<em>Caution:</em> what we call “functions”, others
          sometimes call “regular functions”. Furthermore, we will later define “rational
          functions” on schemes in <Ref to="/ch05#s5.5">§5.5.6</Ref>, which are not
          precisely functions in this sense; they are a particular type of
          “partially-defined function”.)
        </p>
        <p>
          The symbol <M>{String.raw`\sO_X`}</M> will always refer to the structure sheaf of
          a ringed space <M>{String.raw`X`}</M>. The restriction{' '}
          <M>{String.raw`\sO_X|_U`}</M> of <M>{String.raw`\sO_X`}</M> to an open subset{' '}
          <M>{String.raw`U \subset X`}</M> is denoted <M>{String.raw`\sO_U`}</M>. (We will
          later call <M>{String.raw`(U, \sO_U) \to (X, \sO_X)`}</M> an open embedding of
          ringed spaces, see Definition 6.2.1.) The stalk of <M>{String.raw`\sO_X`}</M> at
          a point <M>{String.raw`p`}</M> is written “<M>{String.raw`\sO_{X,p}`}</M>”,
          because this looks less hideous than “<M>{String.raw`\sO_{X_p}`}</M>”.
        </p>
        <p>
          Just as we have modules over a ring, we have{' '}
          <C id="ox-module"><M>{String.raw`\sO_X`}</M>-modules</C> over a sheaf of rings{' '}
          <M>{String.raw`\sO_X`}</M>. There is only one possible definition that could go
          with the name <M>{String.raw`\sO_X`}</M>-module — a sheaf of abelian groups{' '}
          <M>{String.raw`\sF`}</M> with the following additional structure. For each{' '}
          <M>{String.raw`U`}</M>, <M>{String.raw`\sF(U)`}</M> is an{' '}
          <M>{String.raw`\sO_X(U)`}</M>-module. Furthermore, this structure should behave
          well with respect to restriction maps: if <M>{String.raw`U \subset V`}</M>, then
        </p>
        <EqTag tag="2.2.13.1">{String.raw`
\begin{array}{ccc}
\sO_X(V) \times \sF(V) & \xrightarrow{\ \text{action}\ } & \sF(V) \\
{\scriptstyle \operatorname{res}_{V,U} \times\, \operatorname{res}_{V,U}}\big\downarrow & & \big\downarrow{\scriptstyle \operatorname{res}_{V,U}} \\
\sO_X(U) \times \sF(U) & \xrightarrow{\ \text{action}\ } & \sF(U)
\end{array}`}</EqTag>
        <p>
          commutes. (You should convince yourself that I haven’t forgotten anything.)
        </p>
      </Example>

      <Expand kind="widget" title="Both ways round the square">
        <OXModuleSquareWidget />
      </Expand>

      <p>
        Recall that the notion of <M>{String.raw`A`}</M>-module generalizes the notion of
        abelian group, because an abelian group is the same thing as a{' '}
        <M>{String.raw`\Z`}</M>-module. Similarly, the notion of{' '}
        <M>{String.raw`\sO_X`}</M>-module generalizes the notion of sheaf of abelian groups,
        because the latter is the same thing as a{' '}
        <M>{String.raw`\underline{\Z}`}</M>-module, where{' '}
        <M>{String.raw`\underline{\Z}`}</M> is the constant sheaf associated to{' '}
        <M>{String.raw`\Z`}</M>. Hence when we are proving things about{' '}
        <M>{String.raw`\sO_X`}</M>-modules, we are also proving things about sheaves of
        abelian groups.
      </p>

      <Exercise num="2.2.J">
        <p>
          If <M>{String.raw`(X, \sO_X)`}</M> is a ringed space, and{' '}
          <M>{String.raw`\sF`}</M> is an <M>{String.raw`\sO_X`}</M>-module, describe how
          for each <M>{String.raw`p \in X`}</M>, <M>{String.raw`\sF_p`}</M> is an{' '}
          <M>{String.raw`\sO_{X,p}`}</M>-module.
        </p>
      </Exercise>

      <p id="n2.2.14">
        <strong>2.2.14. For those who know about vector bundles.</strong> The motivating
        example of <M>{String.raw`\sO_X`}</M>-modules is the sheaf of sections of a vector
        bundle. If <M>{String.raw`(X, \sO_X)`}</M> is a differentiable manifold (so{' '}
        <M>{String.raw`\sO_X`}</M> is the sheaf of differentiable functions), and{' '}
        <M>{String.raw`\pi : V \to X`}</M> is a vector bundle over{' '}
        <M>{String.raw`X`}</M>, then the sheaf of differentiable sections{' '}
        <M>{String.raw`\sigma : X \to V`}</M> is an <M>{String.raw`\sO_X`}</M>-module.
        Indeed, given a section <M>{String.raw`s`}</M> of <M>{String.raw`\pi`}</M> over an
        open subset <M>{String.raw`U \subset X`}</M>, and a function{' '}
        <M>{String.raw`f`}</M> on <M>{String.raw`U`}</M>, we can multiply{' '}
        <M>{String.raw`s`}</M> by <M>{String.raw`f`}</M> to get a new section{' '}
        <M>{String.raw`fs`}</M> of <M>{String.raw`\pi`}</M> over <M>{String.raw`U`}</M>.
        Moreover, if <M>{String.raw`U'`}</M> is a smaller subset, then we could multiply{' '}
        <M>{String.raw`f`}</M> by <M>{String.raw`s`}</M> and then restrict to{' '}
        <M>{String.raw`U'`}</M>, or we could restrict both <M>{String.raw`f`}</M> and{' '}
        <M>{String.raw`s`}</M> to <M>{String.raw`U'`}</M> and then multiply, and we would
        get the same answer. That is precisely the commutativity of (2.2.13.1).
      </p>
    </Section>
  )
}
