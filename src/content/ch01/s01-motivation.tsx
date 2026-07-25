import { useState, type ReactNode } from 'react'
import {
  M, Section, C, Expand, Cite, Ref,
  WidgetFrame, Row, Choice, Stepper, Toggle, Readout, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

/** A displayed diagram carrying the book's right-hand equation tag. */
function Tagged({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <div className="my-3 flex items-center gap-3">
      <div className="min-w-0 flex-1">{children}</div>
      <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">({tag})</div>
    </div>
  )
}

/* ------------------------------------------------------------------ widgets */

/**
 * Two rival constructions of the same product, side by side, with the "obvious
 * bijection" between them made explicit -- the gears behind "obviously the same".
 */
function TwoModelsOfProductWidget() {
  const [nM, setNM] = useState(2)
  const [nN, setNN] = useState(3)
  const [model, setModel] = useState<'pairs' | 'symbols'>('pairs')
  const [showIso, setShowIso] = useState(false)

  const Ms = Array.from({ length: nM }, (_, i) => 'abcd'[i])
  const Ns = Array.from({ length: nN }, (_, j) => String(j + 1))

  return (
    <WidgetFrame
      title="Two constructions, one product"
      onReset={() => { setNM(2); setNN(3); setModel('pairs'); setShowIso(false) }}
      caption={
        <>
          One culture builds <M>{String.raw`M \times N`}</M> out of ordered pairs; another
          builds it out of stacked symbols. Nothing about the two sets is literally equal —
          but each one carries maps <M>{String.raw`\mu`}</M> and <M>{String.raw`\nu`}</M> to{' '}
          <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M>, and there is exactly one
          bijection between them respecting both maps. That is what “obviously the same”
          means, and the universal property is what turns it into a theorem.
        </>
      }
    >
      <Row>
        <Stepper label={<>size of <M>{String.raw`M`}</M></>} value={nM} onChange={setNM} min={1} max={4} />
        <Stepper label={<>size of <M>{String.raw`N`}</M></>} value={nN} onChange={setNN} min={1} max={4} />
        <Choice
          value={model}
          onChange={setModel}
          options={[
            { value: 'pairs', label: 'ordered pairs' },
            { value: 'symbols', label: 'stacked symbols' },
          ]}
        />
        <Toggle label="show the bijection" value={showIso} onChange={setShowIso} />
        <Readout label="elements" value={nM * nN} />
      </Row>
      <div className="mt-2 overflow-x-auto">
        <table className="mx-auto border-collapse text-[13px]">
          <tbody>
            {Ms.map((u) => (
              <tr key={u}>
                {Ns.map((v) => (
                  <td key={v} className="border border-stone-300 bg-white px-3 py-1.5 text-center font-mono">
                    {model === 'pairs' ? `(${u}, ${v})` : (
                      <span className="inline-flex flex-col leading-none">
                        <span>{u}</span>
                        <span>{v}</span>
                      </span>
                    )}
                    {showIso && (
                      <span className="ml-1 text-[11px] text-violet-700">
                        {model === 'pairs' ? `↦ ${u}/${v}` : `↦ (${u}, ${v})`}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-center text-[12.5px] text-stone-600">
        <M>{String.raw`\mu`}</M> reads off the row label, <M>{String.raw`\nu`}</M> reads off the
        column label — and the bijection is forced to commute with both.
      </p>
    </WidgetFrame>
  )
}

/**
 * The uniqueness argument of §1.1, one step at a time: f, then g, then the two
 * candidate maps h, then the conclusion.
 */
function UniqueIsoWidget() {
  const [step, setStep] = useState(1)

  const base = [
    { id: 'P1', at: [0, 0] as [number, number], label: 'P₁' },
    { id: 'P2', at: [2, 0] as [number, number], label: 'P₂' },
    { id: 'M', at: [1, 1] as [number, number], label: 'M' },
    { id: 'N', at: [1, 2] as [number, number], label: 'N' },
  ]
  const structural = [
    { from: 'P1', to: 'M', label: 'μ₁' },
    { from: 'P1', to: 'N', label: 'ν₁' },
    { from: 'P2', to: 'M', label: 'μ₂' },
    { from: 'P2', to: 'N', label: 'ν₂' },
  ]
  const extra = [
    step >= 1 ? { from: 'P1', to: 'P2', label: '∃! f', dash: true, bend: -34 } : null,
    step >= 2 ? { from: 'P2', to: 'P1', label: '∃! g', dash: true, bend: 34 } : null,
  ].filter(Boolean) as { from: string; to: string; label?: string; dash?: boolean; bend?: number }[]

  const text = [
    'My product P₂ is universal, so your (P₁, μ₁, ν₁) factors through it: there is a unique f with μ₁ = μ₂ ∘ f and ν₁ = ν₂ ∘ f.',
    'Your product P₁ is universal too, so symmetrically there is a unique g: P₂ → P₁.',
    'Now feed (P₂, μ₂, ν₂) into its own universal property, in both roles. There is a unique h: P₂ → P₂ compatible with μ₂ and ν₂.',
    'But idₚ₂ and f ∘ g both do the job. Uniqueness forces f ∘ g = idₚ₂; symmetrically g ∘ f = idₚ₁. So f is a bijection, and it is the only one respecting the product structure.',
  ][step - 1]

  return (
    <WidgetFrame
      title="Any two products are uniquely isomorphic"
      onReset={() => setStep(1)}
      caption={
        <>
          The argument uses the universal property three times: twice to produce maps, and
          once — with the <em>same</em> object in both roles — to show that two maps you can
          name must be equal. Nothing about sets is used, which is why the argument will
          apply verbatim in any category.
        </>
      }
    >
      <Row>
        <Stepper label="step" value={step} onChange={setStep} min={1} max={4} />
        <Readout label="conclusion so far" value={step < 4 ? 'maps exist' : 'P₁ ≅ P₂, uniquely'} />
      </Row>
      <Diagram
        nodes={step >= 3 && step < 4
          ? [...base, { id: 'H', at: [2, 1] as [number, number], label: 'h = ?' }]
          : base}
        arrows={step >= 3 && step < 4
          ? [...structural, ...extra, { from: 'P2', to: 'H', label: '', dash: true }]
          : [...structural, ...extra]}
      />
      <p className="mt-1 text-[13px] text-stone-700">{text}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S11() {
  return (
    <Section num="1.1" title="Motivation">
      <p>
        Before we get to any interesting geometry, we need to develop a language to
        discuss things cleanly and effectively. This is best done in the language of{' '}
        <C id="category">categories</C>. There is not much to know about categories to
        get started; it is just a very useful language. Like all mathematical languages,
        category theory comes with an embedded logic, which allows us to abstract
        intuitions in settings we know well to far more general situations.
      </p>

      <p>
        Our motivation is as follows. We will be creating some new mathematical objects
        (such as <C id="scheme">schemes</C>, and certain kinds of{' '}
        <C id="sheaf">sheaves</C>), and we expect them to act like objects we have seen
        before. We could try to nail down precisely what we mean by “act like”, and what
        minimal set of things we have to check in order to verify that they act the way we
        expect. Fortunately, we don’t have to — other people have done this before us, by
        defining key notions, such as <em><C id="abelian-category">abelian categories</C></em>,
        which behave like <C id="module">modules</C> over a <C id="ring">ring</C>.
      </p>

      <p>
        Our general approach will be as follows. I will try to tell you what you need to
        know, and no more. (This I promise: if I use the word “topoi”, you can shoot me.)
        I will begin by telling you things you already know, and describing what is
        essential about the examples, in a way that we can abstract a more general
        definition. We will then see this definition in less familiar settings, and get
        comfortable with using it to solve problems and prove theorems.
      </p>

      <p>
        For example, we will define the notion of <em>product</em> of schemes. We could
        just give a definition of product, but then you should want to know why this
        precise definition deserves the name of “product”. As a motivation, we revisit the
        notion of product in a situation we know well: (the category of) sets. One way to
        define the product of sets <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> is as
        the set of ordered pairs{' '}
        <M>{String.raw`\{(u, v) \; : \; u \in U, v \in V\}`}</M>. But someone from a
        different mathematical culture might reasonably define it as the set of symbols{' '}
        <M>{String.raw`\{\,{}^{u}_{v} \; : \; u \in U, v \in V\}`}</M>. These notions are
        “obviously the same”. Better: there is “an obvious bijection between the two”.
      </p>

      <Expand kind="widget" title="Two cultures, one product">
        <p>
          The two constructions produce genuinely different sets — one is made of ordered
          pairs, the other of stacked symbols — and yet nobody hesitates to call both “the
          product”. Build them both below and watch what the two projection maps do; the
          bijection is not chosen, it is <em>forced</em>.
        </p>
        <TwoModelsOfProductWidget />
      </Expand>

      <p>
        This can be made precise by giving a better definition of product, in terms of a{' '}
        <em><C id="universal-property">universal property</C></em>. Given two sets{' '}
        <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M>, a product is a set{' '}
        <M>{String.raw`P`}</M>, along with maps <M>{String.raw`\mu \colon P \to M`}</M> and{' '}
        <M>{String.raw`\nu \colon P \to N`}</M>, such that for <em>any set{' '}
        <M>{String.raw`P'`}</M> with maps <M>{String.raw`\mu' \colon P' \to M`}</M> and{' '}
        <M>{String.raw`\nu' \colon P' \to N`}</M></em>, these maps must factor{' '}
        <em>uniquely</em> through <M>{String.raw`P`}</M>:
      </p>

      <Tagged tag="1.1.0.1">
        <Diagram
          nodes={[
            { id: 'Pp', at: [0, 0], label: 'P′' },
            { id: 'P', at: [1, 1], label: 'P' },
            { id: 'N', at: [2, 1], label: 'N' },
            { id: 'M', at: [1, 2], label: 'M' },
          ]}
          arrows={[
            { from: 'Pp', to: 'P', label: '∃!', dash: true },
            { from: 'Pp', to: 'N', label: 'ν′' },
            { from: 'Pp', to: 'M', label: 'μ′' },
            { from: 'P', to: 'N', label: 'ν' },
            { from: 'P', to: 'M', label: 'μ' },
          ]}
        />
      </Tagged>

      <p>
        (The symbol <M>{String.raw`\exists`}</M> means “there exists”, and the symbol{' '}
        <M>{String.raw`!`}</M> here means “unique”.) Thus a <strong>product</strong> is a{' '}
        <em>diagram</em>
      </p>

      <Diagram
        nodes={[
          { id: 'P', at: [0, 0], label: 'P' },
          { id: 'N', at: [1, 0], label: 'N' },
          { id: 'M', at: [0, 1], label: 'M' },
        ]}
        arrows={[
          { from: 'P', to: 'N', label: 'ν' },
          { from: 'P', to: 'M', label: 'μ' },
        ]}
      />

      <p>
        and not just a set <M>{String.raw`P`}</M>, although the maps{' '}
        <M>{String.raw`\mu`}</M> and <M>{String.raw`\nu`}</M> are often left implicit.
      </p>

      <p>
        This definition agrees with the traditional definition, with one twist: there isn’t
        just a single product; but any two products come with a <em>unique</em>{' '}
        <C id="isomorphism">isomorphism</C> between them. In other words, the product is
        unique up to unique isomorphism. Here is why: if you have a product
      </p>

      <Diagram
        nodes={[
          { id: 'P1', at: [0, 0], label: 'P₁' },
          { id: 'N', at: [1, 0], label: 'N' },
          { id: 'M', at: [0, 1], label: 'M' },
        ]}
        arrows={[
          { from: 'P1', to: 'N', label: 'ν₁' },
          { from: 'P1', to: 'M', label: 'μ₁' },
        ]}
      />

      <p>and I have a product</p>

      <Diagram
        nodes={[
          { id: 'P2', at: [0, 0], label: 'P₂' },
          { id: 'N', at: [1, 0], label: 'N' },
          { id: 'M', at: [0, 1], label: 'M' },
        ]}
        arrows={[
          { from: 'P2', to: 'N', label: 'ν₂' },
          { from: 'P2', to: 'M', label: 'μ₂' },
        ]}
      />

      <p>
        then by the universal property of my product (letting{' '}
        <M>{String.raw`(P_2, \mu_2, \nu_2)`}</M> play the role of{' '}
        <M>{String.raw`(P, \mu, \nu)`}</M>, and <M>{String.raw`(P_1, \mu_1, \nu_1)`}</M>{' '}
        play the role of <M>{String.raw`(P', \mu', \nu')`}</M> in (1.1.0.1)), there is a
        unique map <M>{String.raw`f \colon P_1 \to P_2`}</M> making the appropriate diagram
        commute (i.e., <M>{String.raw`\mu_1 = \mu_2 \circ f`}</M> and{' '}
        <M>{String.raw`\nu_1 = \nu_2 \circ f`}</M>). Similarly by the universal property of
        your product, there is a unique map <M>{String.raw`g \colon P_2 \to P_1`}</M> making
        the appropriate diagram commute. Now consider the universal property of my product,
        this time letting <M>{String.raw`(P_2, \mu_2, \nu_2)`}</M> play the role of both{' '}
        <M>{String.raw`(P, \mu, \nu)`}</M> and <M>{String.raw`(P', \mu', \nu')`}</M> in
        (1.1.0.1). There is a unique map <M>{String.raw`h \colon P_2 \to P_2`}</M> such that
      </p>

      <Diagram
        nodes={[
          { id: 'T', at: [0, 0], label: 'P₂' },
          { id: 'P', at: [1, 1], label: 'P₂' },
          { id: 'N', at: [2, 1], label: 'N' },
          { id: 'M', at: [1, 2], label: 'M' },
        ]}
        arrows={[
          { from: 'T', to: 'P', label: 'h' },
          { from: 'T', to: 'N', label: 'ν₂' },
          { from: 'T', to: 'M', label: 'μ₂' },
          { from: 'P', to: 'N', label: 'ν₂' },
          { from: 'P', to: 'M', label: 'μ₂' },
        ]}
      />

      <p>
        commutes. However, I can name two such maps: the identity map{' '}
        <M>{String.raw`\id_{P_2}`}</M>, and <M>{String.raw`f \circ g`}</M>. Thus{' '}
        <M>{String.raw`f \circ g = \id_{P_2}`}</M>. Similarly,{' '}
        <M>{String.raw`g \circ f = \id_{P_1}`}</M>. Thus the maps <M>{String.raw`f`}</M> and{' '}
        <M>{String.raw`g`}</M> arising from the universal property are bijections. In short,
        there is a unique bijection between <M>{String.raw`P_1`}</M> and{' '}
        <M>{String.raw`P_2`}</M> preserving the “product structure” (the maps to{' '}
        <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M>). This gives us the right to name
        any such product <M>{String.raw`M \times N`}</M>, since any two such products are
        uniquely identified.
      </p>

      <Expand kind="widget" title="Turn the crank: the uniqueness argument, one step at a time">
        <p>
          This four-line argument is the single most reused piece of machinery in the book.
          It is worth operating it by hand once: the only inputs are “a universal object
          receives a unique map from every candidate” and “a map you can name twice must be
          the same map”.
        </p>
        <UniqueIsoWidget />
      </Expand>

      <p>
        This definition has the advantage that it works in many circumstances, and once we
        define categories, we will soon see that the above argument applies verbatim in any
        category to show that products, if they exist, are unique up to unique isomorphism.
        Even if you haven’t seen the definition of category before, you can verify that this
        agrees with your notion of product in some category that you have seen before (such
        as the category of vector spaces, where the maps are taken to be linear maps; or the
        category of differentiable <C id="manifold">manifolds</C>, where the maps are taken
        to be <em><C id="submersion">submersions</C></em>, i.e., differentiable maps whose
        differential is everywhere surjective).
      </p>

      <p>
        This is handy even in cases that you understand. For example, one way of defining the
        product of two manifolds <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M> is to cut
        them both up into charts, then take products of charts, then glue them together. But
        if I cut up the manifolds in one way, and you cut them up in another, how do we know
        our resulting manifolds are the “same”? We could wave our hands, or make an annoying
        argument about refining covers, but instead, we should just show that they are
        “categorical products” and hence canonically the “same” (i.e., isomorphic). We will
        formalize this argument in <Ref to="/ch01#s1.3">§1.3</Ref>.
      </p>

      <p>
        Another set of notions we will abstract are categories that “behave like modules”. We
        will want to define <C id="kernel">kernels</C> and <C id="cokernel">cokernels</C> for
        new notions, and we should make sure that these notions behave the way we expect them
        to. This leads us to the definition of <em>abelian categories</em>, first defined by
        Grothendieck in his Tôhoku paper <Cite k="Gr1" />.
      </p>

      <p>
        In this chapter, we will give an informal introduction to these and related notions,
        in the hope of giving just enough familiarity to comfortably use them in practice.
      </p>
    </Section>
  )
}
