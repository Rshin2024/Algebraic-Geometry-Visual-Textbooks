import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Aside, RunIn, Ref,
  WidgetFrame, Row, Choice, Slider, Readout, Plot, Axes, Curve, Dot, Note, Seg,
} from '@/ui'

export default function Section31() {
  return (
    <Section num="3.1" title="Toward schemes">
      <p>
        We are now ready to consider the notion of a <C id="scheme">scheme</C>, which is the type
        of geometric space central to algebraic geometry. We should first think through what we
        mean by “geometric space”. You have likely seen the notion of a{' '}
        <C id="manifold">manifold</C>, and we wish to abstract this notion so that it can be
        generalized to other settings, notably so that we can deal with nonsmooth and arithmetic
        objects.
      </p>
      <p>
        The key insight behind this generalization is the following: we can understand a geometric
        space (such as a manifold) well by understanding the functions on this space. More
        precisely, we will understand it through the <C id="sheaf">sheaf</C> of functions on the
        space. If we are interested in differentiable manifolds, we will consider differentiable
        functions; if we are interested in smooth manifolds, we will consider smooth functions; and
        so on.
      </p>
      <p>Thus we will define a <em>scheme</em> to be the following data</p>
      <ul>
        <li><em>The set:</em> the points of the scheme</li>
        <li><em>The topology:</em> the open sets of the scheme</li>
        <li>
          <em>The structure sheaf:</em> the sheaf of “algebraic functions” (a sheaf of rings) on
          the scheme.
        </li>
      </ul>
      <p>
        Recall that a <C id="topological-space">topological space</C> with a sheaf of rings is
        called a <C id="ringed-space"><em>ringed space</em></C> (§2.2.13).
      </p>

      <Expand kind="widget" title="Turn the three layers on one at a time">
        <p>
          A scheme is assembled in three passes over the same object: first the bare set of points,
          then a topology telling you which subsets are closed, then a sheaf of functions living on
          the open sets. Each pass sees more than the last. The control below adds the layers one at
          a time on the simplest example, the affine line.
        </p>
        <ThreeLayersWidget />
      </Expand>

      <p>
        We will try to draw pictures throughout. Pictures can help develop geometric intuition,
        which can guide the algebraic development (and, eventually, vice versa). Some people find
        pictures very helpful, while others are repulsed or confused.
      </p>
      <p>
        We will try to make all three notions as intuitive as possible. For the set, in the key
        example of complex (affine) <C id="variety">varieties</C> (roughly, things cut out in{' '}
        <M>{String.raw`\C^n`}</M> by polynomials), we will see that the points are the “traditional
        points” (<M>{String.raw`n`}</M>-tuples of complex numbers), plus some extra points that
        will be handy to have around. For the topology, we will require that “the subset where an
        algebraic function vanishes must be closed”, and require nothing else. For the sheaf of
        algebraic functions (the <C id="structure-sheaf">structure sheaf</C>), we will expect that
        in the complex plane, <M>{String.raw`(3x^2+y^2)/(2x+4xy+1)`}</M> should be an algebraic
        function on the open set consisting of points where the denominator doesn’t vanish, and
        this will largely motivate our definition.
      </p>

      <p id="n3.1.1">
        <RunIn>3.1.1. Example: Differentiable manifolds.</RunIn> As motivation, we return to our
        example of differentiable manifolds, reinterpreting them in this light. We will be quite
        informal in this discussion. Suppose <M>{String.raw`X`}</M> is a differentiable manifold. It
        is a topological space, and has a <em>sheaf of differentiable functions</em>{' '}
        <C id="sheaf-of-functions"><M>{String.raw`\sO_X`}</M></C> (see §2.1). This gives{' '}
        <M>{String.raw`X`}</M> the structure of a ringed space. We have observed that evaluation at
        a point <M>{String.raw`p \in X`}</M> gives a surjective map from the{' '}
        <C id="stalk">stalk</C> to <M>{String.raw`\R`}</M>
      </p>
      <MD>{String.raw`\sO_{X,p} \onto \R,`}</MD>
      <p>
        so the kernel, the (<C id="germ">germs</C> of) functions vanishing at{' '}
        <M>{String.raw`p`}</M>, is a <C id="maximal-ideal">maximal ideal</C>{' '}
        <M>{String.raw`\fm_{X,p}`}</M> (see §2.1.1).
      </p>

      <Expand kind="widget" title="Evaluation, and the maximal ideal at a point">
        <p>
          Fix a point <M>{String.raw`p`}</M>. Every function has a value there, and the functions
          whose value is <M>{String.raw`0`}</M> are exactly the ones in the kernel of the evaluation
          map — the maximal ideal <M>{String.raw`\fm_{X,p}`}</M>. Slide{' '}
          <M>{String.raw`p`}</M> along the line and watch which of the three functions belong to{' '}
          <M>{String.raw`\fm_{X,p}`}</M>: the ideal is not a fixed set of functions, it changes as
          the point moves.
        </p>
        <EvaluationWidget />
      </Expand>

      <p>
        We could <em>define</em> a differentiable real manifold as a topological space{' '}
        <M>{String.raw`X`}</M> with a sheaf of rings. We would require that there is a cover of{' '}
        <M>{String.raw`X`}</M> by open sets such that on each open set the ringed space is
        isomorphic to a ball around the origin in <M>{String.raw`\R^n`}</M> (with the sheaf of
        differentiable functions on that ball). With this definition, the ball is the basic patch,
        and a general manifold is obtained by gluing these patches together. (Admittedly, a great
        deal of geometry comes from how one chooses to patch the balls together!) In the algebraic
        setting, the basic patch is the notion of an{' '}
        <C id="affine-scheme"><em>affine scheme</em></C>, which we will discuss soon. (In the
        definition of manifold, there is an additional requirement that the topological space be{' '}
        <C id="hausdorff">Hausdorff</C>, to avoid pathologies. Schemes are often required to be
        “separated” to avoid essentially the same pathologies. Separatedness will be discussed in
        Chapter 10.)
      </p>
      <p>
        <em>Functions are determined by their values at points.</em> This is an obvious statement,
        but won’t be true for schemes in general. We will see an example in{' '}
        <Ref to="/ch03#n3.2.A">Exercise 3.2.A(a)</Ref>, and discuss this behavior further in{' '}
        <Ref to="/ch03#n3.2.11">§3.2.11</Ref>.
      </p>
      <p>
        <em>Morphisms of manifolds.</em> How can we describe differentiable maps of manifolds{' '}
        <M>{String.raw`\pi: X \to Y`}</M>? They are certainly continuous maps — but which ones? We
        can pull back functions along continuous maps. Differentiable functions pull back to
        differentiable functions. More formally, we have a map{' '}
        <M>{String.raw`\pi^{-1}\sO_Y \to \sO_X`}</M>. (The{' '}
        <C id="inverse-image-sheaf">inverse image sheaf</C> <M>{String.raw`\pi^{-1}`}</M> was
        defined in §2.7.) Inverse image is <C id="adjoint-functor">left-adjoint</C> to{' '}
        <C id="pushforward-sheaf">pushforward</C>, so we also get a map{' '}
        <M>{String.raw`\pi^\sharp: \sO_Y \to \pi_*\sO_X`}</M>.
      </p>
      <p>
        Certainly given a differentiable map of differentiable manifolds, differentiable functions
        pull back to differentiable functions. It is less obvious that{' '}
        <em>this is a sufficient condition for a continuous function to be differentiable</em>.
      </p>

      <Exercise num="3.1.A" title="important, for those with a little experience with manifolds">
        <p>
          Suppose that <M>{String.raw`\pi: X \to Y`}</M> is a continuous map of differentiable
          manifolds (as topological spaces — not a priori differentiable). Show that{' '}
          <M>{String.raw`\pi`}</M> is differentiable if differentiable functions pull back to
          differentiable functions, i.e., if pullback by <M>{String.raw`\pi`}</M> gives a map{' '}
          <M>{String.raw`\sO_Y \to \pi_*\sO_X`}</M>. (Hint: check this on small patches. Once you
          figure out what you are trying to show, you will realize that the result is immediate.)
        </p>
      </Exercise>

      <Exercise num="3.1.B">
        <p>
          Show that a morphism of differentiable manifolds <M>{String.raw`\pi: X \to Y`}</M> with{' '}
          <M>{String.raw`\pi(p) = q`}</M> induces a morphism of stalks{' '}
          <M>{String.raw`\pi^\sharp: \sO_{Y,q} \to \sO_{X,p}`}</M>. Show that{' '}
          <M>{String.raw`\pi^\sharp(\fm_{Y,q}) \subset \fm_{X,p}`}</M>. In other words, if you pull
          back a function that vanishes at <M>{String.raw`q`}</M>, you get a function that vanishes
          at <M>{String.raw`p`}</M> — not a huge surprise. (In §6.3, we formalize this by saying
          that maps of differentiable manifolds are maps of locally ringed spaces.)
        </p>
      </Exercise>

      <Aside num="3.1.2">
        <p>
          Here is a little more for experts: Notice that <M>{String.raw`\pi`}</M> induces a map on{' '}
          <C id="tangent-space">tangent spaces</C> (see Aside 2.1.2)
        </p>
        <MD>{String.raw`(\fm_{X,p}/\fm_{X,p}^2)^\vee \to (\fm_{Y,q}/\fm_{Y,q}^2)^\vee.`}</MD>
        <p>
          This is the tangent map you would geometrically expect. Again, it is interesting that the
          cotangent map <M>{String.raw`\fm_{Y,q}/\fm_{Y,q}^2 \to \fm_{X,p}/\fm_{X,p}^2`}</M> is
          algebraically more natural than the tangent map (there are no “duals”).
        </p>
        <p>
          Experts are now free to try to interpret other differential-geometric information using
          only the map of topological spaces and map of sheaves. For example: how can one check if{' '}
          <M>{String.raw`\pi`}</M> is a submersion of manifolds? How can one check if{' '}
          <M>{String.raw`f`}</M> is an immersion? (We will see that the algebro-geometric version of
          these notions are <C id="smooth-morphism"><em>smooth morphism</em></C> and{' '}
          <C id="unramified-morphism"><em>unramified morphism</em></C>; see Chapter 25, although
          they will be defined earlier, in Definition 12.6.2 and §21.6, respectively.)
        </p>
      </Aside>

      <Expand kind="widget" title="The cotangent map is the natural one">
        <p>
          A map of manifolds pulls functions <em>backwards</em>, so it pulls the maximal ideal at{' '}
          <M>{String.raw`q`}</M> back into the maximal ideal at <M>{String.raw`p`}</M>, and hence
          pushes <M>{String.raw`\fm_{Y,q}/\fm_{Y,q}^2`}</M> forwards to{' '}
          <M>{String.raw`\fm_{X,p}/\fm_{X,p}^2`}</M>. Only after dualising do you get the tangent
          map you expected. Step through the arrows to see which direction each object travels.
        </p>
        <DualityDirectionWidget />
      </Expand>

      <p id="n3.1.3">
        <RunIn>3.1.3.</RunIn><em>Side Remark.</em> Manifolds are covered by disks that are all
        isomorphic. This isn’t true for schemes (even for “smooth complex varieties”). There are
        examples of two “smooth complex curves” (the algebraic version of{' '}
        <C id="riemann-surface">Riemann surfaces</C>) <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> so that no nonempty open subset of <M>{String.raw`X`}</M> is
        isomorphic to a nonempty open subset of <M>{String.raw`Y`}</M> (see Exercise 6.5.K). And
        there is a Riemann surface <M>{String.raw`X`}</M> such that no two open subsets of{' '}
        <M>{String.raw`X`}</M> are isomorphic (see Exercise 19.7.D). Informally, this is because in
        the <C id="zariski-topology">Zariski topology</C> on schemes, all nonempty open sets are
        “huge” and have more “structure”.
      </p>

      <p id="n3.1.4">
        <RunIn>3.1.4. Other examples.</RunIn> If you are interested in differential geometry, you
        will be interested in differentiable manifolds, on which the functions under consideration
        are differentiable functions. Similarly, if you are interested in topology, you will be
        interested in topological spaces, on which you will consider the continuous function. If you
        are interested in complex geometry, you will be interested in{' '}
        <C id="complex-manifold">complex manifolds</C> (or possibly “complex analytic varieties”),
        on which the functions are <C id="holomorphic-function">holomorphic functions</C>. In each
        of these cases of interesting “geometric spaces”, the topological space and sheaf of
        functions is clear. The notion of scheme fits naturally into this family.
      </p>

      <Expand kind="widget" title="One recipe, four geometries">
        <p>
          Every geometry in this list is “a topological space plus a sheaf of the functions you care
          about”. Change the class of functions and you change the geometry — nothing else about the
          recipe moves. Flip between them and watch only the third row change.
        </p>
        <GeometryFamilyWidget />
      </Expand>
    </Section>
  )
}

/* ------------------------------------------------------------------ widgets */

function ThreeLayersWidget() {
  const [layer, setLayer] = useState<'set' | 'top' | 'sheaf'>('set')
  const pts = [-2, -1, 0, 1, 2]
  return (
    <WidgetFrame
      title="Set, topology, structure sheaf"
      caption={
        <>
          The same affine line seen three times. The hollow dot on the right is the extra
          “generic” point we will meet in §3.2; it comes along for the ride in all three layers.
        </>
      }
      onReset={() => setLayer('set')}
    >
      <Row>
        <Choice
          value={layer}
          onChange={setLayer}
          options={[
            { value: 'set', label: 'the set' },
            { value: 'top', label: '+ topology' },
            { value: 'sheaf', label: '+ structure sheaf' },
          ]}
        />
      </Row>
      <Plot xDomain={[-3, 3.4]} yDomain={[-1, 1.6]} height={180}>
        <Seg from={[-2.8, 0]} to={[3.2, 0]} stroke="#78716c" />
        {layer !== 'set' && (
          <>
            <Seg from={[-2.8, 0]} to={[-0.08, 0]} stroke="#7c3aed" width={5} />
            <Seg from={[0.08, 0]} to={[0.92, 0]} stroke="#7c3aed" width={5} />
            <Seg from={[1.08, 0]} to={[3.2, 0]} stroke="#7c3aed" width={5} />
            <Note x={-2.8} y={0.45}>
              U = X ∖ {'{0, 1}'} is open: it misses only a finite set
            </Note>
          </>
        )}
        {pts.map((x) => (
          <Dot key={x} x={x} y={0} r={3.6} label={String(x)} labelDx={-4} labelDy={16} />
        ))}
        <Dot x={2.9} y={0} r={4} hollow label="generic" labelDx={-18} labelDy={16} />
        {layer === 'sheaf' && (
          <>
            <Note x={-2.8} y={1.25}>
              𝒪(U) ∋ 1 / (x(x−1)) — a function on U, undefined off it
            </Note>
            <Note x={-2.8} y={-0.7}>
              value at the point 2 is 1/2; value at 0 and 1: no such thing
            </Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

const EVAL_FNS = {
  a: { label: 'f = x² − 1', f: (x: number) => x * x - 1 },
  b: { label: 'f = x', f: (x: number) => x },
  c: { label: 'f = x³ − 3x', f: (x: number) => x * x * x - 3 * x },
} as const

function EvaluationWidget() {
  const [p, setP] = useState(0.7)
  const reset = () => setP(0.7)
  return (
    <WidgetFrame
      title="Evaluation at p"
      onReset={reset}
      caption={
        <>
          The functions vanishing at <M>{String.raw`p`}</M> form the maximal ideal{' '}
          <M>{String.raw`\fm_{X,p}`}</M>, the kernel of{' '}
          <M>{String.raw`\sO_{X,p} \onto \R`}</M>. Every function is either in it or invertible near{' '}
          <M>{String.raw`p`}</M> — that is exactly what “maximal” buys you.
        </>
      }
    >
      <Row>
        <Slider
          label={<M>{String.raw`p`}</M>}
          value={p}
          onChange={setP}
          min={-2.4}
          max={2.4}
          step={0.01}
          format={(v) => v.toFixed(2)}
        />
      </Row>
      <Row>
        {(Object.keys(EVAL_FNS) as (keyof typeof EVAL_FNS)[]).map((k) => (
          <Readout
            key={k}
            label={EVAL_FNS[k].label}
            value={
              Math.abs(EVAL_FNS[k].f(p)) < 0.02
                ? `0 — in 𝔪`
                : EVAL_FNS[k].f(p).toFixed(2)
            }
          />
        ))}
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-3, 3]} height={230}>
        <Axes grid xLabel="x" />
        <Curve f={EVAL_FNS.a.f} stroke="#7c3aed" />
        <Curve f={EVAL_FNS.b.f} stroke="#0d9488" />
        <Curve f={EVAL_FNS.c.f} stroke="#d97706" />
        <Seg from={[p, -3]} to={[p, 3]} stroke="#57534e" dash="3 3" />
        <Dot x={p} y={0} r={4} />
        <Dot x={p} y={EVAL_FNS.a.f(p)} r={3} fill="#7c3aed" />
        <Dot x={p} y={EVAL_FNS.b.f(p)} r={3} fill="#0d9488" />
        <Dot x={p} y={EVAL_FNS.c.f(p)} r={3} fill="#d97706" />
        <Note x={p + 0.1} y={2.6}>
          p
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

function DualityDirectionWidget() {
  const [step, setStep] = useState(0)
  const rows: { title: string; body: string }[] = [
    { title: 'π : X → Y', body: 'The map of spaces goes forwards, from X to Y.' },
    { title: 'π♯ : 𝒪_Y → π∗𝒪_X', body: 'Functions pull back: the map of sheaves goes backwards.' },
    { title: 'π♯ : 𝔪_{Y,q} → 𝔪_{X,p}', body: 'A function vanishing at q pulls back to one vanishing at p.' },
    { title: '𝔪_{Y,q}/𝔪²_{Y,q} → 𝔪_{X,p}/𝔪²_{X,p}', body: 'The cotangent map. No dual has been taken yet — this is the natural one.' },
    { title: '(𝔪_{X,p}/𝔪²_{X,p})^∨ → (𝔪_{Y,q}/𝔪²_{Y,q})^∨', body: 'Dualise, and only now do you recover the familiar tangent map, pointing forwards again.' },
  ]
  return (
    <WidgetFrame
      title="Which way does each arrow point?"
      onReset={() => setStep(0)}
      caption={<>Steps 1–3 all point backwards; the dual in step 5 turns the arrow around.</>}
    >
      <Row>
        <Slider
          label="step"
          value={step}
          onChange={setStep}
          min={0}
          max={rows.length - 1}
          step={1}
          format={(v) => `${v + 1}/${rows.length}`}
        />
      </Row>
      <ol className="space-y-1">
        {rows.map((r, i) => (
          <li
            key={i}
            className={`rounded px-2 py-1 text-[13.5px] ${
              i === step ? 'bg-violet-100 text-stone-900' : 'text-stone-400'
            }`}
          >
            <span className="font-mono">{r.title}</span>
            {i === step && <span className="ml-2">{r.body}</span>}
          </li>
        ))}
      </ol>
    </WidgetFrame>
  )
}

const GEOMETRIES = {
  top: { label: 'topology', space: 'a topological space', fns: 'continuous functions' },
  diff: { label: 'differential', space: 'a differentiable manifold', fns: 'differentiable functions' },
  cx: { label: 'complex', space: 'a complex manifold', fns: 'holomorphic functions' },
  alg: { label: 'algebraic', space: 'a scheme', fns: '“algebraic functions” — the structure sheaf' },
} as const

function GeometryFamilyWidget() {
  const [g, setG] = useState<keyof typeof GEOMETRIES>('diff')
  const cur = GEOMETRIES[g]
  return (
    <WidgetFrame
      title="Same recipe, different functions"
      onReset={() => setG('diff')}
      caption={<>Only the class of functions changes; the shape of the definition never does.</>}
    >
      <Row>
        <Choice
          value={g}
          onChange={setG}
          options={(Object.keys(GEOMETRIES) as (keyof typeof GEOMETRIES)[]).map((k) => ({
            value: k,
            label: GEOMETRIES[k].label,
          }))}
        />
      </Row>
      <table className="mt-2 w-full text-[13.5px]">
        <tbody>
          <tr className="border-b border-stone-200">
            <td className="py-1 pr-3 text-stone-500">object</td>
            <td className="py-1">{cur.space}</td>
          </tr>
          <tr className="border-b border-stone-200">
            <td className="py-1 pr-3 text-stone-500">underlying</td>
            <td className="py-1">a topological space</td>
          </tr>
          <tr>
            <td className="py-1 pr-3 text-stone-500">sheaf of</td>
            <td className="py-1 font-medium text-violet-800">{cur.fns}</td>
          </tr>
        </tbody>
      </table>
    </WidgetFrame>
  )
}
