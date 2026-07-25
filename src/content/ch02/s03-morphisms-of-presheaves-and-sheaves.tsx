import { useState } from 'react'
import {
  M, MD, Section, Exercise, Aside, Env, C, Expand,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * A morphism of sheaves is a map on every open set that survives restriction.
 * Differentiation is the honest example: it is defined open set by open set, and
 * it is local, so the square commutes.
 */
function MorphismSquareWidget() {
  const [r, setR] = useState(1.4)
  const [which, setWhich] = useState('sin')
  const fns: Record<string, { f: (x: number) => number; d: (x: number) => number }> = {
    sin: { f: (x) => Math.sin(2 * x), d: (x) => 2 * Math.cos(2 * x) },
    cube: { f: (x) => 0.25 * x * x * x, d: (x) => 0.75 * x * x },
    gauss: { f: (x) => 2 * Math.exp(-x * x), d: (x) => -4 * x * Math.exp(-x * x) },
  }
  const { f, d } = fns[which]

  return (
    <WidgetFrame
      title="φ(U) ∘ res = res ∘ φ(V)"
      onReset={() => { setR(1.4); setWhich('sin') }}
      caption={
        <>
          Take <M>{String.raw`\sF`}</M> = differentiable functions,{' '}
          <M>{String.raw`\sG`}</M> = continuous functions, and{' '}
          <M>{String.raw`\varphi(U) = \frac{d}{dx}`}</M>. Differentiating and then
          restricting gives the same answer as restricting and then differentiating,
          because the derivative at a point only ever consulted the function near that
          point. That locality <em>is</em> the commuting square in the definition of a
          morphism of presheaves.
        </>
      }
    >
      <Row>
        <Choice
          label="section over V"
          value={which}
          onChange={setWhich}
          options={[
            { value: 'sin', label: 'sin 2x' },
            { value: 'cube', label: 'x³/4' },
            { value: 'gauss', label: '2e^{−x²}' },
          ]}
        />
        <Slider label={<>radius of <M>{String.raw`U`}</M></>} value={r} onChange={setR} min={0.2} max={2.6} step={0.1} format={(v) => v.toFixed(1)} />
      </Row>
      <Plot xDomain={[-2.8, 2.8]} yDomain={[-2.6, 2.6]} height={210}>
        <Axes grid />
        <Curve f={f} stroke="#a8a29e" dash="4 4" />
        <Curve f={d} stroke="#d6d3d1" width={5} />
        <Curve f={(x) => (Math.abs(x) <= r ? d(x) : NaN)} stroke="#7c3aed" width={4.5} />
        <Curve f={(x) => (Math.abs(x) <= r ? d(x) : NaN)} stroke="#0f766e" width={1.6} dash="4 4" />
        <Seg from={[-r, -2.4]} to={[r, -2.4]} stroke="#7c3aed" width={3} />
        <Note x={-2.7} y={2.3} fill="#78716c">f (a section of F over V)</Note>
        <Note x={-2.7} y={1.95} fill="#7c3aed">φ(f), then restricted to U</Note>
        <Note x={-2.7} y={1.6} fill="#0f766e">f restricted to U, then φ</Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * The exponential map is surjective on small discs and not on annuli: a
 * logarithm exists locally but the branch does not close up around 0.
 */
function LogarithmWidget() {
  const [c, setC] = useState(0)
  const [theta, setTheta] = useState(5.2)
  const [showBranch, setShowBranch] = useState(true)

  const px = (t: number) => c + Math.cos(t)
  const py = (t: number) => Math.sin(t)

  // continuously unwrapped argument along the path from t = 0 to t = theta
  let unwrapped = Math.atan2(py(0), px(0))
  let prev = unwrapped
  const N = 400
  for (let i = 1; i <= N; i++) {
    const t = (theta * i) / N
    let a = Math.atan2(py(t), px(t))
    while (a - prev > Math.PI) a -= 2 * Math.PI
    while (a - prev < -Math.PI) a += 2 * Math.PI
    unwrapped = a
    prev = a
  }
  const start = Math.atan2(py(0), px(0))
  const drift = unwrapped - start
  const encircles = Math.abs(c) < 1
  const closed = theta >= 2 * Math.PI - 1e-9

  return (
    <WidgetFrame
      title="A logarithm exists locally, but need not close up"
      onReset={() => { setC(0); setTheta(5.2); setShowBranch(true) }}
      caption={
        <>
          The loop is the circle of radius <M>{String.raw`1`}</M> centred at{' '}
          <M>{String.raw`c`}</M>. Walk around it, choosing{' '}
          <M>{String.raw`\log z`}</M> continuously. If the loop encircles the origin, the
          imaginary part has drifted by <M>{String.raw`2\pi`}</M> by the time you get back
          — so no single-valued logarithm exists on any neighbourhood of the loop, even
          though every small disc along the way carries one. That is exactly the failure of
          gluability for the presheaf of functions admitting a holomorphic logarithm.
        </>
      }
    >
      <Row>
        <Slider label={<>centre <M>{String.raw`c`}</M></>} value={c} onChange={setC} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label="how far around" value={theta} onChange={setTheta} min={0} max={2 * Math.PI} step={0.05} format={(v) => `${(v / Math.PI).toFixed(2)}π`} />
        <Toggle label="show the drifting branch" value={showBranch} onChange={setShowBranch} />
        <Readout label="winding number" value={encircles ? 1 : 0} />
        <Readout label="Δ arg" value={`${(drift / Math.PI).toFixed(2)}π`} />
        <Readout label="log closes up?" value={closed ? (encircles ? 'no' : 'yes') : '—'} />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-2, 2]} height={200}>
        <Axes grid />
        <ParamCurve x={px} y={py} t0={0} t1={2 * Math.PI} stroke="#d6d3d1" closed />
        <ParamCurve x={px} y={py} t0={0} t1={Math.max(theta, 0.001)} stroke="#7c3aed" width={3} />
        <Dot x={0} y={0} r={5} fill="#be123c" label="0" />
        <Dot x={px(theta)} y={py(theta)} r={5} fill="#7c3aed" />
        {showBranch && <Seg from={[0, 0]} to={[px(theta), py(theta)]} stroke="#a8a29e" dash="3 3" />}
      </Plot>
    </WidgetFrame>
  )
}

/**
 * The reason the cokernel cannot be computed open set by open set: the presheaf
 * cokernel of `exp` has a nonzero section over an annulus whose germs all vanish.
 */
function PresheafCokernelWidget() {
  const [mode, setMode] = useState('annulus')
  const annulus = mode === 'annulus'

  return (
    <WidgetFrame
      title="A section that is nonzero, yet zero near every point"
      onReset={() => setMode('annulus')}
      caption={
        <>
          For <M>{String.raw`\exp : \sO_X \to \sO_X^*`}</M>, the presheaf cokernel over an
          open set <M>{String.raw`U`}</M> is{' '}
          <M>{String.raw`\sO_X^*(U) / \exp \sO_X(U)`}</M>. Over a disc this is trivial —
          every nonvanishing function has a logarithm. Over an annulus the class of{' '}
          <M>{String.raw`z`}</M> is <em>not</em> trivial. But the annulus is covered by
          discs, on each of which the class dies. So the presheaf cokernel has a nonzero
          section all of whose restrictions to a cover vanish: the identity axiom fails,
          and no amount of care with restriction maps will fix it. This is precisely why
          sheafification has to be invented.
        </>
      }
    >
      <Row>
        <Choice
          label="open set U"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'disc', label: 'a disc missing 0' },
            { value: 'annulus', label: 'an annulus around 0' },
          ]}
        />
        <Readout label="class of z in coker^pre" value={annulus ? 'nonzero' : 'zero'} />
        <Readout label="class in every small disc" value="zero" />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2, 2]} height={190}>
        <Axes grid />
        {annulus ? (
          <>
            <ParamCurve x={(t) => 1.7 * Math.cos(t)} y={(t) => 1.7 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            <ParamCurve x={(t) => 0.55 * Math.cos(t)} y={(t) => 0.55 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const a = (k * Math.PI) / 3
              return (
                <ParamCurve
                  key={k}
                  x={(t) => 1.12 * Math.cos(a) + 0.55 * Math.cos(t)}
                  y={(t) => 1.12 * Math.sin(a) + 0.55 * Math.sin(t)}
                  t0={0} t1={2 * Math.PI} stroke="#0f766e" width={1.2} dash="3 3" closed
                />
              )
            })}
          </>
        ) : (
          <ParamCurve x={(t) => 1.3 + 1.0 * Math.cos(t)} y={(t) => 1.0 * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" closed />
        )}
        <Dot x={0} y={0} r={5} fill="#be123c" label="0" />
        <Note x={-2.9} y={1.75} fill="#0f766e">dashed: a cover by discs</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function Section23() {
  return (
    <Section num="2.3" title="Morphisms of presheaves and sheaves">
      <p id="n2.3.1">
        <strong>2.3.1. Definitions.</strong> Whenever one defines a new mathematical
        object, category theory teaches to try to understand maps between them. We now
        define morphisms of presheaves, and similarly for sheaves. In other words, we will
        describe the category of presheaves (of sets, abelian groups, etc.) and the
        category of sheaves.
      </p>

      <p>
        A <strong>morphism of presheaves of sets</strong> (or indeed of presheaves with
        values in any category) on <M>{String.raw`X`}</M>,{' '}
        <M>{String.raw`\varphi : \sF \to \sG`}</M>, is the data of maps{' '}
        <M>{String.raw`\varphi(U) : \sF(U) \to \sG(U)`}</M> for all{' '}
        <M>{String.raw`U`}</M> behaving well with respect to restriction: if{' '}
        <M>{String.raw`U \into V`}</M> then
      </p>

      <MD>{String.raw`
\begin{array}{ccc}
\sF(V) & \xrightarrow{\ \varphi(V)\ } & \sG(V) \\
{\scriptstyle \operatorname{res}_{V,U}}\big\downarrow & & \big\downarrow{\scriptstyle \operatorname{res}_{V,U}} \\
\sF(U) & \xrightarrow{\ \varphi(U)\ } & \sG(U)
\end{array}`}</MD>

      <p>
        commutes. (Notice: the underlying space of both <M>{String.raw`\sF`}</M> and{' '}
        <M>{String.raw`\sG`}</M> is <M>{String.raw`X`}</M>.)
      </p>

      <p>
        Morphisms of sheaves are defined identically: the morphisms from a sheaf{' '}
        <M>{String.raw`\sF`}</M> to a sheaf <M>{String.raw`\sG`}</M> are precisely the
        morphisms from <M>{String.raw`\sF`}</M> to <M>{String.raw`\sG`}</M> as presheaves.
        (Translation: The category of sheaves on <M>{String.raw`X`}</M> is a{' '}
        <C id="full-subcategory">full subcategory</C> of the category of presheaves on{' '}
        <M>{String.raw`X`}</M>.) If <M>{String.raw`(X, \sO_X)`}</M> is a ringed space, then
        morphisms of <M>{String.raw`\sO_X`}</M>-modules have the obvious definition. (Can
        you write it down?)
      </p>

      <p>
        An example of a morphism of sheaves is the map from the sheaf of differentiable
        functions on <M>{String.raw`\R`}</M> to the sheaf of continuous functions. This is
        a “forgetful map”: we are forgetting that these functions are differentiable, and
        remembering only that they are continuous.
      </p>

      <Expand kind="widget" title="A morphism has to survive restriction">
        <p>
          The whole content of the definition is the square. A rule that assigns to each
          open set a map <M>{String.raw`\sF(U) \to \sG(U)`}</M> is a morphism only if the
          rule commutes with shrinking the open set — that is, only if it is local.
        </p>
        <MorphismSquareWidget />
      </Expand>

      <Env kind="notation" num="2.3.2">
        <p>
          We may as well set some notation: let{' '}
          <M>{String.raw`\mathit{Sets}_X`}</M>, <M>{String.raw`\mathit{Ab}_X`}</M>, etc.
          denote the category of sheaves of sets, abelian groups, etc. on a topological
          space <M>{String.raw`X`}</M>. Let{' '}
          <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> denote the category of{' '}
          <M>{String.raw`\sO_X`}</M>-modules on a ringed space{' '}
          <M>{String.raw`(X, \sO_X)`}</M>. Let{' '}
          <M>{String.raw`\mathit{Sets}^{\mathrm{pre}}_X`}</M>, etc. denote the category of
          presheaves of sets, etc. on <M>{String.raw`X`}</M>.
        </p>
      </Env>

      <Aside num="2.3.3" title="for category-lovers">
        <p>
          If you interpret a presheaf on <M>{String.raw`X`}</M> as a contravariant functor
          (from the category of open sets), a morphism of presheaves on{' '}
          <M>{String.raw`X`}</M> is a{' '}
          <C id="natural-transformation">natural transformation</C> of functors (§1.2.21).
        </p>
      </Aside>

      <Exercise num="2.3.A" title="morphisms of (pre)sheaves induce morphisms of stalks">
        <p>
          If <M>{String.raw`\varphi : \sF \to \sG`}</M> is a morphism of presheaves on{' '}
          <M>{String.raw`X`}</M>, and <M>{String.raw`p \in X`}</M>, describe an induced
          morphism of stalks{' '}
          <M>{String.raw`\varphi_p : \sF_p \to \sG_p`}</M>. Translation: taking the stalk
          at <M>{String.raw`p`}</M> induces a functor{' '}
          <M>{String.raw`\mathit{Sets}_X \to \mathit{Sets}`}</M>. (Your proof will extend
          in obvious ways. For example, if <M>{String.raw`\varphi`}</M> is a morphism of{' '}
          <M>{String.raw`\sO_X`}</M>-modules, then <M>{String.raw`\varphi_p`}</M> is a map
          of <M>{String.raw`\sO_{X,p}`}</M>-modules.)
        </p>
      </Exercise>

      <Exercise num="2.3.B">
        <p>
          Suppose <M>{String.raw`\pi : X \to Y`}</M> is a continuous map of topological
          spaces (i.e., a morphism in the category of topological spaces). Show that
          pushforward gives a functor{' '}
          <M>{String.raw`\pi_* : \mathit{Sets}_X \to \mathit{Sets}_Y`}</M>. Here{' '}
          <M>{String.raw`\mathit{Sets}`}</M> can be replaced by other categories. (Watch
          out for some possible confusion: a presheaf is a functor, and presheaves form a
          category. It may be best to forget that presheaves are functors for now.)
        </p>
      </Exercise>

      <Exercise num="2.3.C" title="important exercise and definition: “sheaf Hom”">
        <p>
          Suppose <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> are two sheaves of
          sets on <M>{String.raw`X`}</M>. (In fact, it will suffice that{' '}
          <M>{String.raw`\sF`}</M> is a presheaf.) Let{' '}
          <M>{String.raw`\mathcal{H}om(\sF, \sG)`}</M> be the collection of data
        </p>
        <MD>{String.raw`\mathcal{H}om(\sF, \sG)(U) := \operatorname{Mor}(\sF|_U, \sG|_U).`}</MD>
        <p>
          (Recall the notation <M>{String.raw`\sF|_U`}</M>, the restriction of the sheaf to
          the open set <M>{String.raw`U`}</M>, Example 2.2.8.) Show that this is a sheaf of
          sets on <M>{String.raw`X`}</M>. (To avoid a common confusion: the right side does
          not say <M>{String.raw`\operatorname{Mor}(\sF(U), \sG(U))`}</M>.) This sheaf is
          called “<C id="sheaf-hom">sheaf Hom</C>”. (Strictly speaking, we should reserve{' '}
          <M>{String.raw`\Hom`}</M> for when we are in an additive category, so this should
          possibly be called “sheaf Mor”. But the terminology “sheaf Hom” is too
          established to uproot.) It will be clear from your construction that, like{' '}
          <M>{String.raw`\Hom`}</M>, <M>{String.raw`\mathcal{H}om`}</M> is a contravariant
          functor in its first argument and a covariant functor in its second argument.
        </p>
      </Exercise>

      <p>
        <em>Warning:</em> <M>{String.raw`\mathcal{H}om`}</M> does not commute with taking
        stalks. More precisely: it is not true that{' '}
        <M>{String.raw`\mathcal{H}om(\sF, \sG)_p`}</M> is isomorphic to{' '}
        <M>{String.raw`\Hom(\sF_p, \sG_p)`}</M>. (Can you think of a counterexample? There
        is at least a map from one of these to the other — in which direction?)
      </p>

      <p id="n2.3.4">
        <strong>2.3.4.</strong> We will use many variants of the definition of{' '}
        <M>{String.raw`\mathcal{H}om`}</M>. For example, if <M>{String.raw`\sF`}</M> and{' '}
        <M>{String.raw`\sG`}</M> are sheaves of abelian groups on{' '}
        <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`\mathcal{H}om_{\mathit{Ab}_X}(\sF, \sG)`}</M> is defined by taking{' '}
        <M>{String.raw`\mathcal{H}om_{\mathit{Ab}_X}(\sF, \sG)(U)`}</M> to be the maps as
        sheaves of abelian groups <M>{String.raw`\sF|_U \to \sG|_U`}</M>. (Note that{' '}
        <M>{String.raw`\mathcal{H}om_{\mathit{Ab}_X}(\sF, \sG)`}</M> has the structure of a
        sheaf of abelian groups in a natural way.) Similarly, if <M>{String.raw`\sF`}</M>{' '}
        and <M>{String.raw`\sG`}</M> are <M>{String.raw`\sO_X`}</M>-modules, we define{' '}
        <M>{String.raw`\mathcal{H}om_{\mathit{Mod}_{\sO_X}}(\sF, \sG)`}</M> in the
        analogous way (and it is an <M>{String.raw`\sO_X`}</M>-module). Obnoxiously, the
        subscripts <M>{String.raw`\mathit{Ab}_X`}</M> and{' '}
        <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M> are often dropped (here and in the
        literature), so be careful which category you are working in! We call{' '}
        <M>{String.raw`\mathcal{H}om_{\mathit{Mod}_{\sO_X}}(\sF, \sO_X)`}</M> the{' '}
        <C id="dual-sheaf">dual</C> of the <M>{String.raw`\sO_X`}</M>-module{' '}
        <M>{String.raw`\sF`}</M>, and denote it <M>{String.raw`\sF^\vee`}</M>.
      </p>

      <Exercise num="2.3.D" title="unimportant: reality check">
        <p>
          (a) If <M>{String.raw`\sF`}</M> is a sheaf of sets on <M>{String.raw`X`}</M>,
          then show that{' '}
          <M>{String.raw`\mathcal{H}om(\underline{\{p\}}, \sF) \cong \sF`}</M>, where{' '}
          <M>{String.raw`\underline{\{p\}}`}</M> is the constant sheaf associated to the
          one element set <M>{String.raw`\{p\}`}</M>.
        </p>
        <p>
          (b) If <M>{String.raw`\sF`}</M> is a sheaf of abelian groups on{' '}
          <M>{String.raw`X`}</M>, then show that{' '}
          <M>{String.raw`\mathcal{H}om_{\mathit{Ab}_X}(\underline{\Z}, \sF) \cong \sF`}</M>{' '}
          (an isomorphism of sheaves of abelian groups).
        </p>
        <p>
          (c) If <M>{String.raw`\sF`}</M> is an <M>{String.raw`\sO_X`}</M>-module, then
          show that{' '}
          <M>{String.raw`\mathcal{H}om_{\mathit{Mod}_{\sO_X}}(\sO_X, \sF) \cong \sF`}</M>{' '}
          (an isomorphism of <M>{String.raw`\sO_X`}</M>-modules).
        </p>
      </Exercise>

      <p>
        A key idea in (b) and (c) is that <M>{String.raw`1`}</M> “generates” (in some
        sense) <M>{String.raw`\underline{\Z}`}</M> (in (b)) and{' '}
        <M>{String.raw`\sO_X`}</M> (in (c)).
      </p>

      <p id="n2.3.5">
        <strong>
          2.3.5. Presheaves of abelian groups (and even “presheaf{' '}
          <M>{String.raw`\sO_X`}</M>-modules”) form an abelian category.
        </strong>
      </p>

      <p>
        We can make module-like constructions using presheaves of abelian groups on a
        topological space <M>{String.raw`X`}</M>. (Throughout this section, all
        (pre)sheaves are of abelian groups.) For example, we can clearly add maps of
        presheaves and get another map of presheaves: if{' '}
        <M>{String.raw`\varphi, \psi : \sF \to \sG`}</M>, then we define the map{' '}
        <M>{String.raw`\varphi + \psi`}</M> by{' '}
        <M>{String.raw`(\varphi + \psi)(V) = \varphi(V) + \psi(V)`}</M>. (There is
        something small to check here: that the result is indeed a map of presheaves.) In
        this way, presheaves of abelian groups form an{' '}
        <C id="additive-category">additive category</C> (Definition 1.6.1: the morphisms
        between any two presheaves of abelian groups form an abelian group; there is a{' '}
        <M>{String.raw`0`}</M>-object; and one can take finite products). For exactly the
        same reasons, sheaves of abelian groups also form an additive category.
      </p>

      <p>
        If <M>{String.raw`\varphi : \sF \to \sG`}</M> is a morphism of presheaves, define
        the <strong>presheaf kernel</strong>{' '}
        <M>{String.raw`\ker^{\mathrm{pre}} \varphi`}</M> by{' '}
        <M>{String.raw`(\ker^{\mathrm{pre}} \varphi)(U) := \ker \varphi(U)`}</M>.
      </p>

      <Exercise num="2.3.E">
        <p>
          Show that <M>{String.raw`\ker^{\mathrm{pre}} \varphi`}</M> is a presheaf. (Hint:
          if <M>{String.raw`U \into V`}</M>, define the restriction map by chasing the
          following diagram:
        </p>
        <MD>{String.raw`
\begin{array}{ccccccc}
0 & \to & \ker^{\mathrm{pre}} \varphi(V) & \to & \sF(V) & \to & \sG(V) \\
  &     & {\scriptstyle \exists !}\big\downarrow & & \big\downarrow{\scriptstyle \operatorname{res}_{V,U}} & & \big\downarrow{\scriptstyle \operatorname{res}_{V,U}} \\
0 & \to & \ker^{\mathrm{pre}} \varphi(U) & \to & \sF(U) & \to & \sG(U)
\end{array}`}</MD>
        <p>You should check that the restriction maps compose as desired.)</p>
      </Exercise>

      <p>
        Define the <strong>presheaf cokernel</strong>{' '}
        <M>{String.raw`\coker^{\mathrm{pre}} \varphi`}</M> similarly. It is a presheaf by
        essentially the same (dual) argument.
      </p>

      <Exercise num="2.3.F" title="the cokernel deserves its name">
        <p>
          Show that the presheaf cokernel satisfies the universal property of cokernels
          (Definition 1.6.3) in the category of presheaves.
        </p>
      </Exercise>

      <p>
        Similarly, <M>{String.raw`\ker^{\mathrm{pre}} \varphi \to \sF`}</M> satisfies the
        universal property for kernels in the category of presheaves.
      </p>

      <p>
        It is not too tedious to verify that presheaves of abelian groups form an{' '}
        <C id="abelian-category">abelian category</C>, and the reader is free to do so. The
        key idea is that all abelian-categorical notions may be defined and verified “open
        set by open set”. We needn’t worry about restriction maps — they “come along for
        the ride”. Hence we can define terms such as <strong>subpresheaf</strong>,{' '}
        <strong>image presheaf</strong> (or <strong>presheaf image</strong>), and{' '}
        <strong>quotient presheaf</strong> (or <strong>presheaf quotient</strong>), and
        they behave as you would expect. You construct kernels, quotients, cokernels, and
        images open set by open set. Homological algebra (exact sequences and so forth)
        works, and also “works open set by open set”. In particular:
      </p>

      <Exercise num="2.3.G" title="easy">
        <p>
          Show (or observe) that for a topological space <M>{String.raw`X`}</M> with open
          set <M>{String.raw`U`}</M>, <M>{String.raw`\sF \mapsto \sF(U)`}</M> gives a
          functor from presheaves of abelian groups on <M>{String.raw`X`}</M>,{' '}
          <M>{String.raw`\mathit{Ab}^{\mathrm{pre}}_X`}</M>, to abelian groups,{' '}
          <M>{String.raw`\mathit{Ab}`}</M>. Then show that this functor is{' '}
          <C id="exact-functor">exact</C>.
        </p>
      </Exercise>

      <Exercise num="2.3.H">
        <p>
          Show that a sequence of presheaves{' '}
          <M>{String.raw`0 \to \sF_1 \to \sF_2 \to \cdots \to \sF_n \to 0`}</M> is exact if
          and only if{' '}
          <M>{String.raw`0 \to \sF_1(U) \to \sF_2(U) \to \cdots \to \sF_n(U) \to 0`}</M> is
          exact for all <M>{String.raw`U`}</M>.
        </p>
      </Exercise>

      <p>
        The above discussion essentially carries over without change to presheaves with
        values in any abelian category. (Think this through if you wish.)
      </p>

      <p>
        However, we are interested in more geometric objects, sheaves, where things can be
        understood in terms of their local behavior, thanks to the identity and gluing
        axioms. We will soon see that sheaves of abelian groups also form an abelian
        category, but a complication will arise that will force the notion of
        sheafification on us. Sheafification will be the answer to many of our prayers. We
        just haven’t yet realized what we should be praying for.
      </p>

      <p>
        To begin with, sheaves <M>{String.raw`\mathit{Ab}_X`}</M> form an additive
        category, as described in the first paragraph of §2.3.5.
      </p>

      <p>Kernels work just as with presheaves:</p>

      <Exercise num="2.3.I" title="important">
        <p>
          Suppose <M>{String.raw`\varphi : \sF \to \sG`}</M> is a morphism of sheaves. Show
          that the presheaf kernel <M>{String.raw`\ker^{\mathrm{pre}} \varphi`}</M> is in
          fact a sheaf. Show that it satisfies the universal property of kernels
          (Definition 1.6.3). (Hint: the second question follows immediately from the fact
          that <M>{String.raw`\ker^{\mathrm{pre}} \varphi`}</M> satisfies the universal
          property in the category of presheaves.)
        </p>
      </Exercise>

      <p>
        Thus if <M>{String.raw`\varphi`}</M> is a morphism of sheaves, we define
      </p>

      <MD>{String.raw`\ker \varphi := \ker^{\mathrm{pre}} \varphi.`}</MD>

      <p>The problem arises with the cokernel.</p>

      <Expand kind="widget" title="Where the cokernel goes wrong">
        <p>
          Kernels are computed open set by open set and stay sheaves, because being in the
          kernel is a condition that can be checked locally. Being in the image is not such
          a condition — and the failure has a name and a picture.
        </p>
        <PresheafCokernelWidget />
      </Expand>

      <Exercise num="2.3.J" title="important">
        <p>
          Let <M>{String.raw`X`}</M> be <M>{String.raw`\C`}</M> with the classical topology,
          let <M>{String.raw`\underline{\Z}`}</M> be the constant sheaf on{' '}
          <M>{String.raw`X`}</M> associated to <M>{String.raw`\Z`}</M>,{' '}
          <M>{String.raw`\sO_X`}</M> the sheaf of holomorphic functions, and{' '}
          <M>{String.raw`\sF`}</M> the presheaf of functions admitting a holomorphic
          logarithm. Describe an exact sequence of presheaves on <M>{String.raw`X`}</M>:
        </p>
        <MD>{String.raw`0 \longrightarrow \underline{\Z} \longrightarrow \sO_X \longrightarrow \sF \longrightarrow 0`}</MD>
        <p>
          where <M>{String.raw`\underline{\Z} \to \sO_X`}</M> is the natural inclusion and{' '}
          <M>{String.raw`\sO_X \to \sF`}</M> is given by{' '}
          <M>{String.raw`f \mapsto \exp(2\pi i f)`}</M>. (Be sure to verify exactness.)
          Show that <M>{String.raw`\sF`}</M> is not a sheaf. (Hint: <M>{String.raw`\sF`}</M>{' '}
          does not satisfy the gluability axiom. The problem is that there are functions
          that don’t have a logarithm but locally have a logarithm.) This will come up
          again in Example 2.4.10.
        </p>
      </Exercise>

      <Expand kind="widget" title="Walk around the origin and watch the logarithm drift">
        <LogarithmWidget />
      </Expand>

      <p>
        We will have to put our hopes for understanding cokernels of sheaves on hold for a
        while. We will first learn to understand sheaves using stalks.
      </p>
    </Section>
  )
}
