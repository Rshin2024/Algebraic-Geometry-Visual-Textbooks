import { useState } from 'react'
import {
  Section, Definition, Theorem, Corollary, Exercise, M, MD, C, Expand, Fig, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Plot, Dot, Seg, Note, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

type ExKey = 'ex1' | 'ex2' | 'ex3' | 'ex4'

const EXAMPLES: Record<ExKey, {
  label: string; source: string; map: string; schemeImage: string; setImage: string; note: string
}> = {
  ex1: {
    label: 'Example 1',
    source: 'Spec k[ε]/(ε²)',
    map: 'x ↦ ε',
    schemeImage: 'Spec k[x]/(x²)',
    setImage: '{ [(x)] }',
    note: 'the image of the fuzzy point still has some fuzz',
  },
  ex2: {
    label: 'Example 2',
    source: 'Spec k[ε]/(ε²)',
    map: 'x ↦ 0',
    schemeImage: 'Spec k[x]/(x)',
    setImage: '{ [(x)] }',
    note: 'the fuzz is “collapsed” by π',
  },
  ex3: {
    label: 'Example 3',
    source: 'Spec k[t, t⁻¹]',
    map: 'u ↦ t',
    schemeImage: 'all of A¹',
    setImage: 'A¹ − {0}',
    note: 'the scheme-theoretic image is the closure of the set-theoretic image',
  },
  ex4: {
    label: 'Example 4',
    source: '⨿ₙ Spec k[εₙ]/(εₙⁿ)',
    map: 'x ↦ εₙ on the nth piece',
    schemeImage: 'all of A¹',
    setImage: '{ the origin }',
    note: 'yuck: the set-theoretic image is not even dense',
  },
}

function SchemeImageWidget() {
  const [k, setK] = useState<ExKey>('ex1')
  const e = EXAMPLES[k]
  const fat = k === 'ex1' ? 10 : k === 'ex2' ? 4 : 0
  return (
    <WidgetFrame
      title="The four examples, side by side"
      onReset={() => setK('ex1')}
      caption={
        <>
          In Examples 1–3 the underlying set of the scheme-theoretic image is the closure of the
          set-theoretic image. In Example 4 it is not — which is exactly why Theorem 8.3.4 needs a
          hypothesis.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={(['ex1', 'ex2', 'ex3', 'ex4'] as ExKey[]).map((v) => ({ value: v, label: EXAMPLES[v].label }))}
        />
      </Row>
      <Row>
        <Readout label="source" value={e.source} />
        <Readout label="π" value={e.map} />
      </Row>
      <Row>
        <Readout label="scheme-theoretic image" value={e.schemeImage} />
        <Readout label="set-theoretic image" value={e.setImage} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.2, 1.2]} height={150}>
        <Seg from={[-3, 0]} to={[3, 0]} stroke="#78716c" width={1.4} />
        {k === 'ex3' ? (
          <>
            <Seg from={[-3, 0]} to={[-0.07, 0]} stroke="#7c3aed" width={4} />
            <Seg from={[0.07, 0]} to={[3, 0]} stroke="#7c3aed" width={4} />
            <Dot x={0} y={0} r={4} hollow fill="#7c3aed" />
          </>
        ) : k === 'ex4' ? (
          <>
            <Seg from={[-3, 0]} to={[3, 0]} stroke="#7c3aed" width={4} />
            <Dot x={0} y={0} r={5} fill="#dc2626" />
          </>
        ) : (
          <>
            {fat > 4 && <Dot x={0} y={0} r={fat} fill="rgba(124,58,237,0.35)" />}
            <Dot x={0} y={0} r={4} fill="#7c3aed" />
          </>
        )}
        <Note x={-2.9} y={0.75}>{e.note}</Note>
        <Note x={2.9} y={-0.85} anchor="end">Y = A¹</Note>
      </Plot>
    </WidgetFrame>
  )
}

function YuckWidget() {
  const [n, setN] = useState(4)
  return (
    <WidgetFrame
      title="Why Example 4 is yuck"
      onReset={() => setN(4)}
      caption={
        <>
          Each component only detects the Taylor expansion up to its own order. Truncate the
          disjoint union at any finite stage and the scheme-theoretic image is a fat point; take all
          of them and the only function killed is 0, so the image is all of{' '}
          <M>{String.raw`Y`}</M> — even though the set-theoretic image never leaves the origin.
        </>
      }
    >
      <Row>
        <Slider label="components used" value={n} onChange={setN} min={1} max={9} />
        <Readout label="functions killed" value={`(x^${n})`} />
        <Readout label="image of the truncation" value={`Spec k[x]/(x^${n})`} />
        <Readout label="image of all of X" value="V(0) = Y" />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1.6, 4.2]} height={230}>
        {Array.from({ length: n }, (_, i) => (
          <Dot key={i} x={-1.4} y={0.4 * i + 0.6} r={2 + 1.5 * i} fill="rgba(124,58,237,0.35)" />
        ))}
        {Array.from({ length: n }, (_, i) => (
          <Dot key={`c${i}`} x={-1.4} y={0.4 * i + 0.6} r={2.4} fill="#7c3aed" />
        ))}
        <Note x={-0.6} y={0.4 * n + 0.3}>X = ⨿ Spec k[εₙ]/(εₙⁿ)</Note>
        <Seg from={[-1.4, 0.45]} to={[-1.4, -0.75]} arrow stroke="#44403c" />
        <Seg from={[-3, -1.1]} to={[3, -1.1]} stroke="#44403c" width={1.6} />
        <Note x={2.9} y={-1.5} anchor="end">Y = Spec k[x]</Note>
        <Dot x={-1.4} y={-1.1} r={4} fill="#dc2626" />
      </Plot>
    </WidgetFrame>
  )
}

function QuasicompactWidget() {
  const [mode, setMode] = useState<'reduced' | 'affine' | 'qc' | 'bad'>('reduced')
  const info = {
    reduced: { m: '1', ok: true, why: 'π⁻¹(Spec B) is reduced, so m = 1 always works' },
    affine: { m: 'the m from Spec A', ok: true, why: 'π⁻¹(Spec B) = Spec A: r′(g′)ᵐ = 0 for some m' },
    qc: { m: 'max(m₁, …, m_k)', ok: true, why: 'finitely many affines in the cover, so take the max' },
    bad: { m: 'no finite m', ok: false, why: 'infinitely many affines, each demanding a larger m' },
  }[mode]
  const bars = mode === 'bad' ? [1, 2, 3, 4, 5, 6, 7, 8] : mode === 'qc' ? [1, 3, 2, 4] : [1]
  return (
    <WidgetFrame
      title="Where quasicompactness earns its keep"
      onReset={() => setMode('reduced')}
      caption={
        <>
          The whole content of Theorem 8.3.4 is the search for a single{' '}
          <M>{String.raw`m`}</M> with <M>{String.raw`rg^m = 0`}</M> that works on every affine in a
          cover of <M>{String.raw`\pi^{-1}(\Spec B)`}</M>. Finitely many demands have a maximum;
          infinitely many need not.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'reduced', label: '(i) reduced' },
            { value: 'affine', label: '(ii) affine' },
            { value: 'qc', label: '(ii)′ quasicompact' },
            { value: 'bad', label: 'not quasicompact' },
          ]}
        />
        <Readout label="m" value={info.m} />
        <Readout label="works?" value={info.ok ? 'yes' : 'no'} />
      </Row>
      <p className="text-[12.5px] text-stone-600">{info.why}</p>
      <Plot xDomain={[0, 9]} yDomain={[0, 9]} height={170}>
        {bars.map((b, i) => (
          <Seg key={i} from={[i + 0.6, 0.3]} to={[i + 0.6, b + 0.3]} stroke={info.ok ? '#7c3aed' : '#dc2626'} width={9} />
        ))}
        <Seg from={[0.2, 0.3]} to={[8.9, 0.3]} stroke="#78716c" />
        <Note x={0.4} y={8.2}>{info.ok ? 'each affine demands an mᵢ — take the max' : 'the mᵢ are unbounded'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

function ReductionWidget() {
  const [n, setN] = useState(3)
  const [glob, setGlob] = useState(false)
  return (
    <WidgetFrame
      title="Shearing off the fuzz"
      onReset={() => { setN(3); setGlob(false) }}
      caption={
        <>
          On an affine open the reduction just quotients by the nilradical. But globally, sections
          of <M>{String.raw`\sO_{Y^{\mathrm{red}}}`}</M> are <em>not</em> sections of{' '}
          <M>{String.raw`\sO_Y`}</M> modulo nilpotents: on{' '}
          <M>{String.raw`\coprod_n \Spec k[x]/(x^n)`}</M> the function{' '}
          <M>{String.raw`x`}</M> is only <em>locally</em> nilpotent. That is Caution 8.3.11.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={6} />
        <Toggle label="look at the whole disjoint union ⨿ₙ Spec k[x]/(xⁿ)" value={glob} onChange={setGlob} />
      </Row>
      <Row>
        <Readout label="ring" value={glob ? '∏ₙ k[x]/(xⁿ)' : `k[x]/(x^${n})`} />
        <Readout label="x nilpotent?" value={glob ? 'no — only locally' : 'yes'} />
        <Readout label="x zero on Y_red?" value="yes" />
      </Row>
      <NumberLine
        label={glob ? '⨿ₙ Spec k[x]/(xⁿ) and its reduction' : `Spec k[x]/(x^${n}) and its reduction`}
        points={
          glob
            ? [0, 1, 2, 3, 4].flatMap((i) => [
                { at: 0.12 + 0.19 * i, kind: 'fuzzy' as const },
                { at: 0.12 + 0.19 * i, kind: 'closed' as const, label: `n = ${i + 1}` },
              ])
            : [
                { at: 0.5, kind: 'fuzzy' as const },
                { at: 0.5, kind: 'closed' as const, label: 'the one point' },
              ]
        }
        generic="grey halo = fuzz that the reduction removes"
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S83() {
  return (
    <Section num="8.3" title="The (closed sub)scheme-theoretic image">
      <p>
        We now define a series of notions that are all of the form “the smallest closed subscheme
        such that something or other is true”. One example will be the notion of scheme-theoretic
        closure of a locally closed embedding, which will allow us to interpret locally closed
        embeddings in three equivalent ways (open subscheme intersect closed subscheme; open
        subscheme of closed subscheme; and closed subscheme of open subscheme — cf. Exercise 8.1.M).
      </p>

      <p>
        <RunIn>8.3.1. Scheme-theoretic image.</RunIn>
      </p>
      <p>
        We start with the notion of{' '}
        <C id="scheme-theoretic-image">scheme-theoretic image</C>. Set-theoretic images are badly
        behaved in general (<Ref to="/ch07#s7.4">§7.4.1</Ref>), and even with reasonable hypotheses
        such as those in <Ref to="/ch07#n7.4.2">Chevalley’s Theorem 7.4.2</Ref>, things can be
        confusing. For example, there is no reasonable way to impose a scheme structure on the image
        of <M>{String.raw`\A^2_k \to \A^2_k`}</M> given by{' '}
        <M>{String.raw`(x,y) \mapsto (x, xy)`}</M>. It will be useful (e.g., Exercise 8.3.C) to
        define a notion of a closed subscheme of the target that “best approximates” the image. This
        will incorporate the notion that the image of something with nonreduced structure (“fuzz”)
        can also have nonreduced structure. As usual, we will need to impose reasonable hypotheses
        to make this notion behave well (see Theorem 8.3.4 and Corollary 8.3.5).
      </p>

      <Definition num="8.3.2">
        <p>
          Suppose <M>{String.raw`i\colon Z \into Y`}</M> is a closed subscheme, giving an exact
          sequence <M>{String.raw`0 \to \sI_{Z/Y} \to \sO_Y \to i_* \sO_Z \to 0`}</M>. We say that{' '}
          <strong>the image of</strong> <M>{String.raw`\pi\colon X \to Y`}</M>{' '}
          <strong>lies in</strong> <M>{String.raw`Z`}</M> if the composition{' '}
          <M>{String.raw`\sI_{Z/Y} \to \sO_Y \to \pi_* \sO_X`}</M> is zero. Informally, locally,
          functions vanishing on <M>{String.raw`Z`}</M> pull back to the zero function on{' '}
          <M>{String.raw`X`}</M>. If the image of <M>{String.raw`\pi`}</M> lies in some subschemes{' '}
          <M>{String.raw`Z_j`}</M> (as <M>{String.raw`j`}</M> runs over some index set), it clearly
          lies in their intersection (cf. Exercise 8.1.J(a) on intersections of closed subschemes).
          We then define the <strong>scheme-theoretic image of</strong> <M>{String.raw`\pi`}</M>, a
          closed subscheme of <M>{String.raw`Y`}</M>, as the “smallest closed subscheme containing
          the image”, i.e., the intersection of all closed subschemes containing the image. In
          particular (and in our first examples), if <M>{String.raw`Y`}</M> is affine, the
          scheme-theoretic image is cut out by functions on <M>{String.raw`Y`}</M> that are 0 when
          pulled back to <M>{String.raw`X`}</M>.
        </p>
      </Definition>

      <p>
        <em>Example 1.</em> Consider{' '}
        <M>{String.raw`\pi\colon \Spec k[\epsilon]/(\epsilon^2) \to \Spec k[x] = \A^1_k`}</M> given
        by <M>{String.raw`x \mapsto \epsilon`}</M>. Then the scheme-theoretic image of{' '}
        <M>{String.raw`\pi`}</M> is given by <M>{String.raw`\Spec k[x]/(x^2)`}</M> (the polynomials
        pulling back to 0 are precisely multiples of <M>{String.raw`x^2`}</M>). Thus the image of
        the fuzzy point still has some fuzz.
      </p>

      <p>
        <em>Example 2.</em> Consider{' '}
        <M>{String.raw`\pi\colon \Spec k[\epsilon]/(\epsilon^2) \to \Spec k[x] = \A^1_k`}</M> given
        by <M>{String.raw`x \mapsto 0`}</M>. Then the scheme-theoretic image is given by{' '}
        <M>{String.raw`\Spec k[x]/(x)`}</M>: the image is reduced. In this picture, the fuzz is
        “collapsed” by <M>{String.raw`\pi`}</M>.
      </p>

      <p>
        <em>Example 3.</em> Consider{' '}
        <M>{String.raw`\pi\colon \Spec k[t,t^{-1}] = \A^1 - \{0\} \to \A^1 = \Spec k[u]`}</M> given
        by <M>{String.raw`u \mapsto t`}</M>. Any function <M>{String.raw`g(u)`}</M> which pulls back
        to 0 as a function of <M>{String.raw`t`}</M> must be the zero-function. Thus the
        scheme-theoretic image is everything. The set-theoretic image, on the other hand, is the
        distinguished open set <M>{String.raw`\A^1 - \{0\}`}</M>. Thus in not-too-pathological
        cases, the underlying set of the scheme-theoretic image is not the set-theoretic image. But
        the situation isn’t terrible: the underlying set of the scheme-theoretic image must be
        closed, and indeed it is the closure of the set-theoretic image. We might imagine that in
        reasonable cases this will be true, and in even nicer cases, the underlying set of the
        scheme-theoretic image will be set-theoretic image. We will later see that this is indeed
        the case (<Ref to="/ch08#s8.3">§8.3.6</Ref>).
      </p>

      <p>
        But sadly pathologies can sometimes happen in, well, pathological situations.
      </p>

      <p>
        <em>Example 4</em> (see Figure 8.4). Let{' '}
        <M>{String.raw`X = \coprod \Spec k[\epsilon_n]/((\epsilon_n)^n)`}</M> (a scheme which
        appeared in the hint to <Ref to="/ch05#n5.2.E">Exercise 5.2.E</Ref>) and{' '}
        <M>{String.raw`Y = \Spec k[x]`}</M>, and define <M>{String.raw`X \to Y`}</M> by{' '}
        <M>{String.raw`x \to \epsilon_n`}</M> on the <M>{String.raw`n`}</M>th component of{' '}
        <M>{String.raw`X`}</M>. If a function <M>{String.raw`g(x)`}</M> on{' '}
        <M>{String.raw`Y`}</M> pulls back to 0 on <M>{String.raw`X`}</M>, then its Taylor expansion
        is 0 to order <M>{String.raw`n`}</M> (by examining the pullback to the{' '}
        <M>{String.raw`n`}</M>th component of <M>{String.raw`X`}</M>) for all{' '}
        <M>{String.raw`n`}</M>, so <M>{String.raw`g(x)`}</M> must be 0. (This argument will be
        vastly generalized in <Ref to="/ch12#n12.9.A">Exercise 12.9.A(b)</Ref>.) Thus the
        scheme-theoretic image is <M>{String.raw`V(0)`}</M> on <M>{String.raw`Y`}</M>, i.e.,{' '}
        <M>{String.raw`Y`}</M> itself, while the set-theoretic image is easily seen to be just the
        origin (the closed point 0). (This morphism implicitly arises in Caution/Example 8.3.11.)
      </p>

      <Fig id="8.4" />

      <Expand kind="widget" title="Stack up the fat points and watch the image blow up">
        <p>
          Each component of <M>{String.raw`X`}</M> sits over the single point{' '}
          <M>{String.raw`0`}</M>, but the <M>{String.raw`n`}</M>th one can detect Taylor
          coefficients up to order <M>{String.raw`n`}</M>. Together they detect everything.
        </p>
        <YuckWidget />
      </Expand>

      <Expand kind="widget" title="All four examples in one place">
        <p>
          Flip between the four examples of Definition 8.3.2 and compare the scheme-theoretic image
          with the set-theoretic one.
        </p>
        <SchemeImageWidget />
      </Expand>

      <p>
        <RunIn>8.3.3.</RunIn>
        <em>Criteria for computing scheme-theoretic images affine-locally.</em> Example 4 clearly is
        weird though, and we can show that in “reasonable circumstances” such pathology doesn’t
        occur.
      </p>

      <p>
        In the special case where the target <M>{String.raw`Y`}</M> is affine (which covers Examples
        1 through 3), say <M>{String.raw`Y = \Spec B`}</M>, almost by definition the
        scheme-theoretic image of <M>{String.raw`\pi\colon X \to Y`}</M> is cut out by the ideal{' '}
        <M>{String.raw`I \subset B`}</M> of functions on <M>{String.raw`Y`}</M> which pull back to
        zero on <M>{String.raw`X`}</M>.
      </p>

      <p>
        It would be great to use this to compute the scheme-theoretic image affine by affine
        (affine-locally). On the affine open set <M>{String.raw`\Spec B \subset Y`}</M>, define the
        ideal <M>{String.raw`I(B) \subset B`}</M> of functions which pull back to 0 on{' '}
        <M>{String.raw`X`}</M>. Formally,{' '}
        <M>{String.raw`I(B) := \ker(B \to \Gamma(\Spec B, \pi_*(\sO_X))`}</M>. Then if for each such{' '}
        <M>{String.raw`B`}</M>, and each <M>{String.raw`g \in B`}</M>,{' '}
        <M>{String.raw`I(B) \tensor_B B_g \to I(B_g)`}</M> is an isomorphism, then we will have
        defined the scheme-theoretic image as a closed subscheme (see Exercise 8.1.H). Clearly each
        function on <M>{String.raw`\Spec B`}</M> that vanishes when pulled back to{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M> also vanishes when restricted to{' '}
        <M>{String.raw`D(g)`}</M> and then pulled back to{' '}
        <M>{String.raw`\pi^{-1}(D(g))`}</M>. So the question is: given a function{' '}
        <M>{String.raw`r/g^n`}</M> on <M>{String.raw`D(g)`}</M> that pulls back to zero on{' '}
        <M>{String.raw`\pi^{-1}(D(g))`}</M>, is it true that for some <M>{String.raw`m`}</M>,{' '}
        <M>{String.raw`rg^m = 0`}</M> when pulled back to{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M>? Here are three cases where the answer is “yes”. (I
        would like to add a picture here, but I can’t think of one that would enlighten more people
        than it would confuse. So you should try to draw one that suits you.) For each affine in the
        source, there is some <M>{String.raw`m`}</M> which works. There is one that works for all
        affines in a cover (i) if <M>{String.raw`m = 1`}</M> always works, or (ii) if there are only
        a finite number of affines in the cover.
      </p>

      <p>
        (i) The answer is yes if <M>{String.raw`\pi^{-1}(\Spec B)`}</M> is{' '}
        <C id="reduced-scheme">reduced</C>: we simply take <M>{String.raw`m = 1`}</M> (as{' '}
        <M>{String.raw`r`}</M> vanishes on <M>{String.raw`\Spec B_g`}</M> and{' '}
        <M>{String.raw`g`}</M> vanishes on <M>{String.raw`V(g)`}</M>, so{' '}
        <M>{String.raw`rg`}</M> vanishes on{' '}
        <M>{String.raw`\Spec B = \Spec B_g \cup V(g)`}</M>.)
      </p>

      <p>
        (ii) The answer is also yes if <M>{String.raw`\pi^{-1}(\Spec B)`}</M> is affine, say{' '}
        <M>{String.raw`\Spec A`}</M>: if <M>{String.raw`r' = \pi^{\sharp} r`}</M> and{' '}
        <M>{String.raw`g' = \pi^{\sharp} g`}</M> in <M>{String.raw`A`}</M>, then if{' '}
        <M>{String.raw`r' = 0`}</M> on <M>{String.raw`D(g')`}</M>, then there is an{' '}
        <M>{String.raw`m`}</M> such that <M>{String.raw`r'(g')^m = 0`}</M> (as the statement{' '}
        <M>{String.raw`r' = 0`}</M> in <M>{String.raw`D(g')`}</M> means precisely this fact — the
        functions on <M>{String.raw`D(g')`}</M> are <M>{String.raw`A_{g'}`}</M>).
      </p>

      <p>
        (ii)’ More generally, the answer is yes if <M>{String.raw`\pi^{-1}(\Spec B)`}</M> is{' '}
        <C id="quasicompact">quasicompact</C>: cover <M>{String.raw`\pi^{-1}(\Spec B)`}</M> with
        finitely many affine open sets. For each one there will be some{' '}
        <M>{String.raw`m_i`}</M> so that <M>{String.raw`rg^{m_i} = 0`}</M> when pulled back to this
        open set. Then let <M>{String.raw`m = \max(m_i)`}</M>. (We see again that quasicompactness
        is our friend!)
      </p>

      <Expand kind="widget" title="Chasing a single exponent m">
        <p>
          The three cases (i), (ii), (ii)′ are three different reasons that one exponent can be made
          to serve for the whole cover. Switch between them, and then switch off quasicompactness to
          see the argument break.
        </p>
        <QuasicompactWidget />
      </Expand>

      <p>In conclusion, we have proved the following (subtle) theorem.</p>

      <Theorem num="8.3.4">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of schemes. If{' '}
          <M>{String.raw`X`}</M> is reduced or <M>{String.raw`\pi`}</M> is quasicompact, then the
          scheme-theoretic image of <M>{String.raw`\pi`}</M> may be computed affine-locally: on{' '}
          <M>{String.raw`\Spec A \subset Y`}</M>, it is cut out by the functions (elements of{' '}
          <M>{String.raw`A`}</M>) that pull back to the function 0 (on{' '}
          <M>{String.raw`\pi^{-1}(\Spec A)`}</M>).
        </p>
      </Theorem>

      <Corollary num="8.3.5">
        <p>
          Under the hypotheses of Theorem 8.3.4, the closure of the set-theoretic image of{' '}
          <M>{String.raw`\pi`}</M> is the underlying set of the scheme-theoretic image.
        </p>
      </Corollary>

      <p>(Example 4 above shows that we cannot excise these hypotheses.)</p>

      <p>
        <RunIn>8.3.6.</RunIn> In particular, if the set-theoretic image is closed (e.g., if{' '}
        <M>{String.raw`\pi`}</M> is finite or projective), the set-theoretic image is the underlying
        set of the scheme-theoretic image, as promised in Example 3 above.
      </p>

      <p>
        <RunIn>8.3.7. Proof of Corollary 8.3.5.</RunIn> The set-theoretic image is in the underlying
        set of the scheme-theoretic image. (Check this!) The underlying set of the scheme-theoretic
        image is closed, so the closure of the set-theoretic image is contained in the underlying
        set of the scheme-theoretic image. On the other hand, if <M>{String.raw`U`}</M> is the
        complement of the closure of the set-theoretic image,{' '}
        <M>{String.raw`\pi^{-1}(U) = \emptyset`}</M>. Under these hypotheses, the scheme theoretic
        image can be computed locally, so the scheme-theoretic image is the empty set on{' '}
        <M>{String.raw`U`}</M>.{' '}
        <span className="text-stone-400" aria-label="end of proof">□</span>
      </p>

      <p>We conclude with a few stray remarks.</p>

      <Exercise num="8.3.A" title="Easy">
        <p>
          If <M>{String.raw`X`}</M> is reduced, show that the scheme-theoretic image of{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is also reduced.
        </p>
      </Exercise>

      <p>
        More generally, you might expect there to be no unnecessary nonreduced structure on the
        image not forced by nonreduced structure on the source. We make this precise in the locally
        Noetherian case, when we can talk about{' '}
        <C id="associated-point">associated points</C>.
      </p>

      <Exercise num="8.3.B" star={1} title="Unimportant">
        <p>
          If <M>{String.raw`\pi\colon X \to Y`}</M> is a <em>quasicompact</em> morphism of{' '}
          <C id="locally-noetherian">locally Noetherian</C> schemes, show that the associated
          points of the image subscheme are a subset of the image of the associated points of{' '}
          <M>{String.raw`X`}</M>. (The example of{' '}
          <M>{String.raw`\coprod_{a \in \C} \Spec \C[t]/(t-a) \to \Spec \C[t]`}</M> shows what can go
          wrong if you give up quasicompactness — note that reducedness of the source doesn’t help.)
          Hint: reduce to the case where <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are
          affine. (Can you develop your geometric intuition so that this becomes plausible to you?)
        </p>
      </Exercise>

      <p>
        <RunIn>8.3.8. Scheme-theoretic closure of a locally closed subscheme.</RunIn>
      </p>
      <p>
        We define the <strong>scheme-theoretic closure</strong> of a locally closed embedding{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> as the scheme-theoretic image of{' '}
        <M>{String.raw`\pi`}</M>. (A shorter phrase for this is <em>schematic closure</em>, although
        this more elegant nomenclature has not caught on.)
      </p>

      <Exercise num="8.3.C">
        <p>
          If a locally closed embedding <M>{String.raw`V \to X`}</M> is quasicompact (e.g., if{' '}
          <M>{String.raw`V`}</M> is Noetherian,{' '}
          <Ref to="/ch07#n7.3.B">Exercise 7.3.B(a)</Ref>), or if <M>{String.raw`V`}</M> is reduced,
          show that (iii) implies (i) and (ii) in Exercise 8.1.M. Thus in this fortunate situation, a
          locally closed embedding can be thought of in three different ways, whichever is
          convenient. (Hint: Corollary 8.3.5.)
        </p>
      </Exercise>

      <Exercise num="8.3.D" title="Unimportant exercise, useful for intuition">
        <p>
          If <M>{String.raw`\pi\colon X \to Y`}</M> is a locally closed embedding into a locally
          Noetherian scheme (so <M>{String.raw`X`}</M> is also locally Noetherian), then the
          associated points of the scheme-theoretic closure are (naturally in bijection with) the
          associated points of <M>{String.raw`X`}</M>. (Hint: Exercise 8.3.B.) Informally, we get no
          nonreduced structure on the scheme-theoretic closure not “forced by” that on{' '}
          <M>{String.raw`X`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>8.3.9. The (reduced) subscheme structure on a closed subset.</RunIn>
      </p>
      <p>
        Suppose <M>{String.raw`X^{\text{set}}`}</M> is a closed subset of a scheme{' '}
        <M>{String.raw`Y`}</M>. Then we can define a canonical scheme structure{' '}
        <M>{String.raw`X`}</M> on <M>{String.raw`X^{\text{set}}`}</M> that is reduced. We could
        describe it as being cut out by those functions whose values are zero at all the points of{' '}
        <M>{String.raw`X^{\text{set}}`}</M>. On the affine open set <M>{String.raw`\Spec B`}</M> of{' '}
        <M>{String.raw`Y`}</M>, if the set <M>{String.raw`X^{\text{set}}`}</M> corresponds to the{' '}
        <C id="radical-ideal">radical ideal</C>{' '}
        <M>{String.raw`I = I(X^{\text{set}})`}</M> (recall the{' '}
        <M>{String.raw`I(\cdot)`}</M> function from <Ref to="/ch03#s3.7">§3.7</Ref>), the scheme{' '}
        <M>{String.raw`X`}</M> corresponds to <M>{String.raw`\Spec B/I`}</M>. You can quickly check
        that this behaves well with respect to any distinguished inclusion{' '}
        <M>{String.raw`\Spec B_f \into \Spec B`}</M>. We could also consider this construction as an
        example of a scheme-theoretic image in the following crazy way: let{' '}
        <M>{String.raw`W`}</M> be the scheme that is a disjoint union of all the points of{' '}
        <M>{String.raw`X^{\text{set}}`}</M>, where the point corresponding to{' '}
        <M>{String.raw`p`}</M> in <M>{String.raw`X^{\text{set}}`}</M> is{' '}
        <M>{String.raw`\Spec`}</M> of the <C id="residue-field">residue field</C> of{' '}
        <M>{String.raw`\sO_{Y,p}`}</M>. Let <M>{String.raw`\rho\colon W \to Y`}</M> be the
        “canonical” map sending “<M>{String.raw`p`}</M> to <M>{String.raw`p`}</M>”, and giving an
        isomorphism on residue fields. Then the scheme structure on <M>{String.raw`X`}</M> is the
        scheme-theoretic image of <M>{String.raw`\rho`}</M>. A third definition: it is the smallest
        closed subscheme whose underlying set contains{' '}
        <M>{String.raw`X^{\text{set}}`}</M>.
      </p>

      <Exercise num="8.3.E">
        <p>Show that all three definitions are the same.</p>
      </Exercise>

      <p>
        This construction is called the{' '}
        <strong>(induced) <C id="reduced-subscheme-structure">reduced subscheme structure</C></strong>{' '}
        on the closed subset <M>{String.raw`X^{\text{set}}`}</M>. (Vague exercise: Make a definition
        of the reduced subscheme structure precise and rigorous to your satisfaction.)
      </p>

      <Exercise num="8.3.F">
        <p>
          Show that the underlying set of the induced reduced subscheme{' '}
          <M>{String.raw`X \to Y`}</M> is indeed the closed subset{' '}
          <M>{String.raw`X^{\text{set}}`}</M>. Show that <M>{String.raw`X`}</M> is reduced.
        </p>
      </Exercise>

      <p>
        <RunIn>8.3.10. Reduced version of a scheme.</RunIn>
      </p>
      <p>
        In the main interesting case where <M>{String.raw`X^{\text{set}}`}</M> is all of{' '}
        <M>{String.raw`Y`}</M>, we obtain a reduced closed subscheme{' '}
        <M>{String.raw`Y^{\text{red}} \to Y`}</M>, called the{' '}
        <strong><C id="reduction-of-a-scheme">reduction</C></strong> of{' '}
        <M>{String.raw`Y`}</M>. On the affine open subset{' '}
        <M>{String.raw`\Spec B \into Y`}</M>, <M>{String.raw`Y^{\text{red}} \into Y`}</M>{' '}
        corresponds to the <C id="nilradical">nilradical</C> <M>{String.raw`\mathfrak{N}(B)`}</M> of{' '}
        <M>{String.raw`B`}</M>. The reduction of a scheme is the “reduced version” of the scheme,
        and informally corresponds to “shearing off the fuzz”.
      </p>

      <p>
        An alternative equivalent definition: on the affine open subset{' '}
        <M>{String.raw`\Spec B \into Y`}</M>, the reduction of <M>{String.raw`Y`}</M> corresponds to
        the ideal <M>{String.raw`\mathfrak{N}(B) \subset B`}</M> of{' '}
        <C id="nilpotent">nilpotents</C>. As for any <M>{String.raw`f \in B`}</M>,{' '}
        <M>{String.raw`\mathfrak{N}(B)_f = \mathfrak{N}(B_f)`}</M>, by Exercise 8.1.H this defines a
        closed subscheme.
      </p>

      <Exercise num="8.3.G">
        <p>
          Show that this alternative definition is indeed equivalent to the actual one.
        </p>
      </Exercise>

      <Expand kind="widget" title="Shear off the fuzz — and see where it goes wrong globally">
        <p>
          Affine-locally, reduction is a quotient by nilpotents. Switch to the infinite disjoint
          union and the global sections stop matching, which is exactly Caution 8.3.11 below.
        </p>
        <ReductionWidget />
      </Expand>

      <p>
        <RunIn>8.3.11. ⋆Caution/Example.</RunIn> It is not true that for every open subset{' '}
        <M>{String.raw`U \subset Y`}</M>,{' '}
        <M>{String.raw`\Gamma(U, \sO_{Y^{\text{red}}})`}</M> is{' '}
        <M>{String.raw`\Gamma(U, \sO_Y)`}</M> modulo its nilpotents. For example, on{' '}
        <M>{String.raw`Y = \coprod \Spec k[x]/(x^n)`}</M>, the function <M>{String.raw`x`}</M> is
        not nilpotent, but is 0 on <M>{String.raw`Y^{\text{red}}`}</M>, as it is “locally
        nilpotent”. This may remind you of Example 4 after Definition 8.3.2.
      </p>

      <p>
        <RunIn>8.3.12. Scheme-theoretic support of a quasicoherent sheaf.</RunIn> Similar ideas are
        used in the definition of the <strong>scheme-theoretic support</strong> of a quasicoherent
        sheaf, see <Ref to="/ch18#n18.9.B">Exercise 18.9.B</Ref>.
      </p>
    </Section>
  )
}
