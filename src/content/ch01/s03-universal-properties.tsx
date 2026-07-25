import { useState, type ReactNode } from 'react'
import {
  M, MD, Section, C, Expand, Ref, Exercise, Definition, Remark,
  WidgetFrame, Row, Choice, Slider, Stepper, Toggle, Readout, Diagram, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

function Tagged({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <div className="my-3 flex items-center gap-3">
      <div className="min-w-0 flex-1">{children}</div>
      <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">({tag})</div>
    </div>
  )
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

/* ------------------------------------------------------------------ widgets */

/** Initial and final objects in a handful of categories. */
function InitialFinalWidget() {
  const [cat, setCat] = useState<'sets' | 'rings' | 'top' | 'subsets'>('sets')
  const table = {
    sets: { initial: '∅', final: 'any one-element set {∗}', zero: 'none', note: 'From ∅ there is exactly one (empty) map to any set; to {∗} there is exactly one map from any set.' },
    rings: { initial: 'ℤ', final: 'the 0-ring', zero: 'none', note: 'A ring map out of ℤ is forced by 1 ↦ 1; the 0-ring receives exactly one map from every ring, because 1 = 0 there.' },
    top: { initial: '∅', final: 'the one-point space', zero: 'none', note: 'Same as for sets, since the unique maps are automatically continuous.' },
    subsets: { initial: '∅', final: 'X itself', zero: 'none', note: 'In the poset of subsets of X ordered by inclusion, ∅ is below everything and X is above everything.' },
  }[cat]

  return (
    <WidgetFrame
      title="Initial, final, zero"
      onReset={() => setCat('sets')}
      caption={
        <>
          An <em>initial</em> object has precisely one map <em>to</em> every object; a{' '}
          <em>final</em> object has precisely one map <em>from</em> every object; a{' '}
          <em>zero</em> object is both. The universal-property argument of §1.1 applies word
          for word, so each is unique up to unique isomorphism — which is why we may say
          “<em>the</em> initial object”.
        </>
      }
    >
      <Row>
        <Choice
          value={cat}
          onChange={setCat}
          options={[
            { value: 'sets', label: 'Sets' },
            { value: 'rings', label: 'Rings' },
            { value: 'top', label: 'Top' },
            { value: 'subsets', label: 'subsets of X' },
          ]}
        />
      </Row>
      <div className="mt-2 grid grid-cols-3 gap-2 text-[12.5px]">
        <div className="rounded border border-stone-200 bg-white p-2">
          <div className="text-stone-500">initial</div>
          <div className="font-mono text-stone-900">{table.initial}</div>
        </div>
        <div className="rounded border border-stone-200 bg-white p-2">
          <div className="text-stone-500">final</div>
          <div className="font-mono text-stone-900">{table.final}</div>
        </div>
        <div className="rounded border border-stone-200 bg-white p-2">
          <div className="text-stone-500">zero</div>
          <div className="font-mono text-stone-900">{table.zero}</div>
        </div>
      </div>
      <p className="mt-2 text-[12.5px] text-stone-600">{table.note}</p>
    </WidgetFrame>
  )
}

/**
 * Localization as a machine: choose the multiplicative set and watch which
 * elements become invertible, and which elements get killed.
 */
function LocalizationWidget() {
  const [mode, setMode] = useState<'f' | 'p'>('f')
  const [f, setF] = useState(2)
  const [p, setP] = useState(3)
  const n = 12
  const primes = [2, 3, 5, 7, 11]

  const points = primes.map((q) => ({
    at: (primes.indexOf(q) + 1) / (primes.length + 1),
    label: `(${q})`,
    kind: (mode === 'f' ? (f % q === 0 ? 'fuzzy' : 'closed') : q === p ? 'closed' : 'fuzzy') as
      'closed' | 'fuzzy',
  }))

  return (
    <WidgetFrame
      title="What localization does to a ring"
      onReset={() => { setMode('f'); setF(2); setP(3) }}
      caption={
        <>
          Two flavours of multiplicative set. Taking{' '}
          <M>{String.raw`S = \{1, f, f^2, \ldots\}`}</M> gives{' '}
          <M>{String.raw`A_f`}</M>: you may now divide by <M>{String.raw`f`}</M>, and every
          prime containing <M>{String.raw`f`}</M> is destroyed. Taking{' '}
          <M>{String.raw`S = A - \fp`}</M> gives <M>{String.raw`A_\fp`}</M>: you may divide by
          everything <em>outside</em> <M>{String.raw`\fp`}</M>, and only the primes inside{' '}
          <M>{String.raw`\fp`}</M> survive. Here{' '}
          <M>{String.raw`A = \Z`}</M>; hollow dots are the primes that disappear.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'f', label: 'S = {1, f, f², …}' },
            { value: 'p', label: 'S = A − 𝔭' },
          ]}
        />
        {mode === 'f'
          ? <Stepper label="f =" value={f} onChange={setF} min={2} max={12} />
          : <Choice
              value={String(p)}
              onChange={(v) => setP(Number(v))}
              options={primes.map((q) => ({ value: String(q), label: `𝔭 = (${q})` }))}
            />}
        <Readout
          label="ring"
          value={mode === 'f' ? `ℤ[1/${f}]` : `ℤ_(${p})`}
        />
      </Row>
      <NumberLine points={points} label={mode === 'f' ? `Spec ℤ_${f}` : `Spec ℤ_(${p})`} />
      <p className="mt-1 text-[12.5px] text-stone-600">
        {mode === 'f'
          ? `Every power of ${f} is now a unit, so the primes dividing ${f} are gone.`
          : `Everything outside (${p}) is now a unit, so only (${p}) and (0) survive.`}
      </p>
    </WidgetFrame>
  )
}

/** Z/(10) ⊗ Z/(12) ≅ Z/(2): the gcd appears out of the relations. */
function TensorWidget() {
  const [a, setA] = useState(10)
  const [b, setB] = useState(12)
  const g = gcd(a, b)
  return (
    <WidgetFrame
      title="ℤ/(a) ⊗ ℤ/(b)"
      onReset={() => { setA(10); setB(12) }}
      caption={
        <>
          In <M>{String.raw`\Z/(a) \otimes_{\Z} \Z/(b)`}</M> the symbol{' '}
          <M>{String.raw`1 \otimes 1`}</M> generates, and the relations force{' '}
          <M>{String.raw`a(1 \otimes 1) = 0`}</M> and <M>{String.raw`b(1 \otimes 1) = 0`}</M>,
          hence <M>{String.raw`\gcd(a,b) \cdot (1 \otimes 1) = 0`}</M> by Bézout. Nothing more
          is forced, so the answer is <M>{String.raw`\Z/(\gcd(a,b))`}</M>. Setting{' '}
          <M>{String.raw`a = 10`}</M>, <M>{String.raw`b = 12`}</M> gives Exercise 1.3.G.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={1} max={24} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={1} max={24} />
        <Readout label="tensor product" value={g === 1 ? '0' : `ℤ/(${g})`} />
      </Row>
      <p className="mt-1 text-center text-[13px]">
        <M>{String.raw`\Z/(${a}) \otimes_{\Z} \Z/(${b}) \;\cong\; \Z/(${g})`}</M>
      </p>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Slide <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M> to coprime values and the whole
        tensor product collapses to <M>{String.raw`0`}</M> — a good reminder that{' '}
        <M>{String.raw`M \otimes N`}</M> can vanish without <M>{String.raw`M`}</M> or{' '}
        <M>{String.raw`N`}</M> doing so, and that <M>{String.raw`\otimes`}</M> is not
        left-exact.
      </p>
    </WidgetFrame>
  )
}

/** Fibered products of sets: the fibre-by-fibre picture. */
function FiberedProductWidget() {
  const [nZ, setNZ] = useState(2)
  const [showPairs, setShowPairs] = useState(true)
  // X has 4 elements, Y has 3; alpha and beta are "mod nZ"-style maps.
  const X = [0, 1, 2, 3]
  const Y = [0, 1, 2]
  const alpha = (x: number) => x % nZ
  const beta = (y: number) => y % nZ
  const pairs = X.flatMap((x) => Y.filter((y) => alpha(x) === beta(y)).map((y) => [x, y]))

  return (
    <WidgetFrame
      title="X ×_Z Y in Sets"
      onReset={() => { setNZ(2); setShowPairs(true) }}
      caption={
        <>
          <M>{String.raw`X \times_Z Y = \{(x,y) \in X \times Y : \alpha(x) = \beta(y)\}`}</M>. So
          the fibered product is assembled fibre by fibre: over each point of{' '}
          <M>{String.raw`Z`}</M> you take the honest product of the two fibres. Shrink{' '}
          <M>{String.raw`Z`}</M> to a point and you recover the plain product — which is
          Exercise 1.3.P.
        </>
      }
    >
      <Row>
        <Stepper label={<>points of <M>{String.raw`Z`}</M></>} value={nZ} onChange={setNZ} min={1} max={4} />
        <Toggle label="list the pairs" value={showPairs} onChange={setShowPairs} />
        <Readout label="|X ×_Z Y|" value={pairs.length} />
      </Row>
      <Diagram
        nodes={[
          { id: 'P', at: [0, 0], label: 'X ×_Z Y' },
          { id: 'Y', at: [1, 0], label: 'Y' },
          { id: 'X', at: [0, 1], label: 'X' },
          { id: 'Z', at: [1, 1], label: 'Z' },
        ]}
        arrows={[
          { from: 'P', to: 'Y', label: 'pr_Y' },
          { from: 'P', to: 'X', label: 'pr_X' },
          { from: 'Y', to: 'Z', label: 'β' },
          { from: 'X', to: 'Z', label: 'α' },
        ]}
      />
      {showPairs && (
        <p className="text-center font-mono text-[12.5px] text-stone-700">
          {pairs.map(([x, y]) => `(${x},${y})`).join('  ')}
        </p>
      )}
      <p className="mt-1 text-[12.5px] text-stone-600">
        Here <M>{String.raw`X = \{0,1,2,3\}`}</M>, <M>{String.raw`Y = \{0,1,2\}`}</M> and both
        maps are “reduce mod {nZ}”. With <M>{String.raw`|Z| = 1`}</M> every pair qualifies and{' '}
        <M>{String.raw`X \times_Z Y = X \times Y`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Yoneda: probe an object with maps in, and read off the object. */
function YonedaWidget() {
  const [probe, setProbe] = useState<'point' | 'two' | 'arrow'>('point')
  const [obj, setObj] = useState<'A' | 'Ap'>('A')
  // Toy: objects are finite sets A = {1,2,3}, A' = {a,b,c}; probes count maps in.
  const size = 3
  const counts = { point: size, two: size * size, arrow: size * size }
  return (
    <WidgetFrame
      title="Probing an object by maps into it"
      onReset={() => { setProbe('point'); setObj('A') }}
      caption={
        <>
          Yoneda’s Lemma says the whole functor{' '}
          <M>{String.raw`h_A = \operatorname{Mor}(\cdot, A)`}</M> pins <M>{String.raw`A`}</M>{' '}
          down up to unique isomorphism. The proof is the one move available: plug{' '}
          <M>{String.raw`C = A`}</M> into <M>{String.raw`i_C`}</M> and see where{' '}
          <M>{String.raw`\id_A`}</M> goes. Whatever it goes to <em>is</em> the morphism{' '}
          <M>{String.raw`g \colon A \to A'`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={probe}
          onChange={setProbe}
          options={[
            { value: 'point', label: 'probe with {∗}' },
            { value: 'two', label: 'probe with {∗,∗}' },
            { value: 'arrow', label: 'probe with A itself' },
          ]}
        />
        <Choice
          value={obj}
          onChange={setObj}
          options={[{ value: 'A', label: 'A' }, { value: 'Ap', label: 'A′' }]}
        />
        <Readout label="maps in" value={counts[probe]} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">
        {probe === 'point'
          ? 'Maps from a one-point set are exactly the elements: the probe recovers the underlying set of the object.'
          : probe === 'two'
            ? 'Maps from a two-point set are ordered pairs of elements — the probe now sees Mor(C, A) = A × A.'
            : 'Probing with A itself is the crucial case: the identity morphism lives in Mor(A, A), and its image under i_A is the promised g: A → A′.'}
      </p>
      <Diagram
        nodes={[
          { id: 'C', at: [0, 0], label: 'C' },
          { id: 'A', at: [1, 0], label: 'A' },
          { id: 'Ap', at: [2, 0], label: 'A′' },
        ]}
        arrows={[
          { from: 'C', to: 'A', label: 'u' },
          { from: 'A', to: 'Ap', label: 'g', dash: probe !== 'arrow' },
        ]}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S13() {
  return (
    <Section num="1.3" title="Universal properties determine an object up to unique isomorphism">
      <p>
        Given some category that we come up with, we often will have ways of producing new
        objects from old. In good circumstances, such a definition can be made using the notion
        of a universal property. Informally, we wish that there were an object with some
        property. We first show that if it exists, then it is essentially unique, or more
        precisely, is unique up to unique isomorphism. Then we go about constructing an example
        of such an object to show existence.
      </p>

      <p>
        Explicit constructions are sometimes easier to work with than universal properties, but
        with a little practice, universal properties are useful in proving things quickly and
        slickly. Indeed, when learning the subject, people often find explicit constructions
        more appealing, and use them more often in proofs, but as they become more experienced,
        they find universal property arguments more elegant and insightful.
      </p>

      <p id="n1.3.1">
        <strong>1.3.1.</strong> <em>Products were defined by a universal property.</em> We have
        seen one important example of a universal property argument already in{' '}
        <Ref to="/ch01#s1.1">§1.1</Ref>: products. You should go back and verify that our
        discussion there gives a notion of product in any category, and shows that products, if
        they exist, are unique up to unique isomorphism.
      </p>

      <p id="n1.3.2">
        <strong>1.3.2.</strong> <em>Initial, final, and zero objects.</em> Here are some simple
        but useful concepts that will give you practice with universal property arguments. An
        object of a category <M>{String.raw`\mathcal{C}`}</M> is an{' '}
        <strong><C id="initial-object">initial object</C></strong> if it has precisely one map
        to every object. It is a <strong><C id="final-object">final object</C></strong> if it
        has precisely one map from every object. It is a{' '}
        <strong><C id="zero-object">zero object</C></strong> if it is both an initial object
        and a final object.
      </p>

      <Exercise num="1.3.A">
        <p>
          Show that any two initial objects are uniquely isomorphic. Show that any two final
          objects are uniquely isomorphic.
        </p>
      </Exercise>

      <p>
        In other words, if an initial object exists, it is unique up to unique isomorphism, and
        similarly for final objects. This (partially) justifies the phrase “the initial object”
        rather than “an initial object”, and similarly for “the final object” and “the zero
        object”. (Convention: we often say “the”, not “a”, for anything defined up to unique
        isomorphism.)
      </p>

      <Exercise num="1.3.B">
        <p>
          What are the initial and final objects in <M>{String.raw`\mathit{Sets}`}</M>,{' '}
          <M>{String.raw`\mathit{Rings}`}</M>, and <M>{String.raw`\mathit{Top}`}</M> (if they
          exist)? How about in the two examples of{' '}
          <Ref to="/ch01#n1.2.9">§1.2.9</Ref>?
        </p>
      </Exercise>

      <Expand kind="widget" title="Find the initial and final objects yourself">
        <p>
          These two notions are the smallest universal properties there are, and they already
          carry the whole uniqueness argument. Flip between categories and check the defining
          condition each time: exactly one arrow out (initial), exactly one arrow in (final).
        </p>
        <InitialFinalWidget />
      </Expand>

      <p id="n1.3.3">
        <strong>1.3.3.</strong> <em><C id="localization">Localization</C> of rings and
        modules.</em> Another important example of a definition by universal property is the
        notion of localization of a ring. We first review a constructive definition, and then
        reinterpret the notion in terms of universal property. A{' '}
        <strong><C id="multiplicative-set">multiplicative subset</C></strong>{' '}
        <M>{String.raw`S`}</M> of a ring <M>{String.raw`A`}</M> is a subset closed under
        multiplication containing <M>{String.raw`1`}</M>. We define a ring{' '}
        <M>{String.raw`S^{-1}A`}</M>. The elements of <M>{String.raw`S^{-1}A`}</M> are of the
        form <M>{String.raw`a/s`}</M> where <M>{String.raw`a \in A`}</M> and{' '}
        <M>{String.raw`s \in S`}</M>, and where <M>{String.raw`a_1/s_1 = a_2/s_2`}</M> if (and
        only if) for some <M>{String.raw`s \in S`}</M>,{' '}
        <M>{String.raw`s(s_2 a_1 - s_1 a_2) = 0`}</M>. We define{' '}
        <M>{String.raw`(a_1/s_1) + (a_2/s_2) = (s_2 a_1 + s_1 a_2)/(s_1 s_2)`}</M>, and{' '}
        <M>{String.raw`(a_1/s_1) \times (a_2/s_2) = (a_1 a_2)/(s_1 s_2)`}</M>. (If you wish,
        you may check that this equality of fractions really is an equivalence relation and the
        two binary operations on fractions are well-defined on equivalence classes and make{' '}
        <M>{String.raw`S^{-1}A`}</M> into a ring.) We have a canonical ring map
      </p>

      <Tagged tag="1.3.3.1">
        <MD>{String.raw`A \to S^{-1}A`}</MD>
      </Tagged>

      <p>
        given by <M>{String.raw`a \mapsto a/1`}</M>. Note that if{' '}
        <M>{String.raw`0 \in S`}</M>, <M>{String.raw`S^{-1}A`}</M> is the{' '}
        <M>{String.raw`0`}</M>-ring.
      </p>

      <p>
        There are two particularly important flavors of multiplicative subsets. The first is{' '}
        <M>{String.raw`\{1, f, f^2, \ldots\}`}</M>, where <M>{String.raw`f \in A`}</M>. This
        localization is denoted <M>{String.raw`A_f`}</M>. The second is{' '}
        <M>{String.raw`A - \fp`}</M>, where <M>{String.raw`\fp`}</M> is a{' '}
        <C id="prime-ideal">prime ideal</C>. This localization{' '}
        <M>{String.raw`S^{-1}A`}</M> is denoted <M>{String.raw`A_\fp`}</M>. (Notational
        warning: If <M>{String.raw`\fp`}</M> is a prime ideal, then{' '}
        <M>{String.raw`A_\fp`}</M> means you’re allowed to divide by elements{' '}
        <em>not</em> in <M>{String.raw`\fp`}</M>. However, if <M>{String.raw`f \in A`}</M>,{' '}
        <M>{String.raw`A_f`}</M> means you’re allowed to divide by <M>{String.raw`f`}</M>. This
        can be confusing. For example, if <M>{String.raw`(f)`}</M> is a prime ideal, then{' '}
        <M>{String.raw`A_f \ne A_{(f)}`}</M>.)
      </p>

      <p>
        Warning: sometimes localization is first introduced in the special case where{' '}
        <M>{String.raw`A`}</M> is an <C id="integral-domain">integral domain</C> and{' '}
        <M>{String.raw`0 \notin S`}</M>. In that case,{' '}
        <M>{String.raw`A \into S^{-1}A`}</M>, but this isn’t always true, as shown by the
        following exercise. (But we will see that noninjective localizations needn’t be
        pathological, and we can sometimes understand them geometrically, see Exercise 3.2.L.)
      </p>

      <Exercise num="1.3.C">
        <p>
          Show that <M>{String.raw`A \to S^{-1}A`}</M> is injective if and only if{' '}
          <M>{String.raw`S`}</M> contains no zerodivisors. (A{' '}
          <strong><C id="zerodivisor">zerodivisor</C></strong> of a ring{' '}
          <M>{String.raw`A`}</M> is an element <M>{String.raw`a`}</M> such that there is a
          nonzero element <M>{String.raw`b`}</M> with <M>{String.raw`ab = 0`}</M>. The other
          elements of <M>{String.raw`A`}</M> are called{' '}
          <strong>non-zerodivisors</strong>. For example, an invertible element is never a
          zerodivisor. Counter-intuitively, <M>{String.raw`0`}</M> is a zerodivisor in every
          ring but the <M>{String.raw`0`}</M>-ring. More generally, if{' '}
          <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module, then{' '}
          <M>{String.raw`a \in A`}</M> is a <strong>zerodivisor for{' '}
          <M>{String.raw`M`}</M></strong> if there is a nonzero <M>{String.raw`m \in M`}</M>{' '}
          with <M>{String.raw`am = 0`}</M>. The other elements of <M>{String.raw`A`}</M> are
          called <strong>non-zerodivisors for <M>{String.raw`M`}</M></strong>.)
        </p>
      </Exercise>

      <p>
        If <M>{String.raw`A`}</M> is an integral domain and{' '}
        <M>{String.raw`S = A - \{0\}`}</M>, then <M>{String.raw`S^{-1}A`}</M> is called the{' '}
        <strong><C id="fraction-field">fraction field</C></strong> of{' '}
        <M>{String.raw`A`}</M>, which we denote <M>{String.raw`K(A)`}</M>. The previous
        exercise shows that <M>{String.raw`A`}</M> is a subring of its fraction field{' '}
        <M>{String.raw`K(A)`}</M>. We now return to the case where <M>{String.raw`A`}</M> is a
        general (commutative) ring.
      </p>

      <Exercise num="1.3.D">
        <p>
          Verify that <M>{String.raw`A \to S^{-1}A`}</M> satisfies the following universal
          property: <M>{String.raw`S^{-1}A`}</M> is initial among{' '}
          <M>{String.raw`A`}</M>-<C id="algebra-over-a-ring">algebras</C>{' '}
          <M>{String.raw`B`}</M> where every element of <M>{String.raw`S`}</M> is sent to an
          invertible element in <M>{String.raw`B`}</M>. (Recall: the data of “an{' '}
          <M>{String.raw`A`}</M>-algebra <M>{String.raw`B`}</M>” and “a ring map{' '}
          <M>{String.raw`A \to B`}</M>” are the same.) Translation: any map{' '}
          <M>{String.raw`A \to B`}</M> where every element of <M>{String.raw`S`}</M> is sent to
          an invertible element must factor uniquely through{' '}
          <M>{String.raw`A \to S^{-1}A`}</M>. Another translation: a ring map out of{' '}
          <M>{String.raw`S^{-1}A`}</M> is the same thing as a ring map from{' '}
          <M>{String.raw`A`}</M> that sends every element of <M>{String.raw`S`}</M> to an
          invertible element. Furthermore, an <M>{String.raw`S^{-1}A`}</M>-module is the same
          thing as an <M>{String.raw`A`}</M>-module for which{' '}
          <M>{String.raw`s \times \cdot \colon M \to M`}</M> is an{' '}
          <M>{String.raw`A`}</M>-module isomorphism for all <M>{String.raw`s \in S`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn the crank on a localization">
        <p>
          Localization is a machine with one lever: you name a set of elements you insist on
          inverting, and the machine returns the smallest ring in which they are invertible.
          Watching which primes survive is the geometric shadow of the same operation, and it
          is worth seeing now, long before <M>{String.raw`\Spec`}</M> is defined.
        </p>
        <LocalizationWidget />
      </Expand>

      <p>
        In fact, it is cleaner to define <M>{String.raw`A \to S^{-1}A`}</M> by the universal
        property, and to show that it exists, and to use the universal property to check
        various properties <M>{String.raw`S^{-1}A`}</M> has. Let’s get some practice with this
        by defining localizations of modules by universal property. Suppose{' '}
        <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module. We define the{' '}
        <M>{String.raw`A`}</M>-module map{' '}
        <M>{String.raw`\varphi \colon M \to S^{-1}M`}</M> as being initial among{' '}
        <M>{String.raw`A`}</M>-module maps <M>{String.raw`M \to N`}</M> such that elements of{' '}
        <M>{String.raw`S`}</M> are invertible in <M>{String.raw`N`}</M> (
        <M>{String.raw`s \times \cdot \colon N \to N`}</M> is an isomorphism for all{' '}
        <M>{String.raw`s \in S`}</M>). More precisely, any such map{' '}
        <M>{String.raw`\alpha \colon M \to N`}</M> factors uniquely through{' '}
        <M>{String.raw`\varphi`}</M>:
      </p>

      <Diagram
        nodes={[
          { id: 'M', at: [0, 0], label: 'M' },
          { id: 'SM', at: [1, 0], label: 'S⁻¹M' },
          { id: 'N', at: [1, 1], label: 'N' },
        ]}
        arrows={[
          { from: 'M', to: 'SM', label: 'φ' },
          { from: 'M', to: 'N', label: 'α' },
          { from: 'SM', to: 'N', label: '∃!', dash: true },
        ]}
      />

      <p>
        (Translation: <M>{String.raw`M \to S^{-1}M`}</M> is universal (initial) among{' '}
        <M>{String.raw`A`}</M>-module maps from <M>{String.raw`M`}</M> to modules that are
        actually <M>{String.raw`S^{-1}A`}</M>-modules. Can you make this precise by defining
        clearly the objects and morphisms in this category?)
      </p>

      <p>
        Notice: (i) this determines <M>{String.raw`\varphi \colon M \to S^{-1}M`}</M> up to
        unique isomorphism (you should think through what this means); (ii) we are defining not
        only <M>{String.raw`S^{-1}M`}</M>, but also the map <M>{String.raw`\varphi`}</M> at the
        same time; and (iii) essentially by definition the <M>{String.raw`A`}</M>-module
        structure on <M>{String.raw`S^{-1}M`}</M> extends to an{' '}
        <M>{String.raw`S^{-1}A`}</M>-module structure.
      </p>

      <Exercise num="1.3.E">
        <p>
          Show that <M>{String.raw`\varphi \colon M \to S^{-1}M`}</M> exists, by constructing
          something satisfying the universal property. Hint: define elements of{' '}
          <M>{String.raw`S^{-1}M`}</M> to be of the form <M>{String.raw`m/s`}</M> where{' '}
          <M>{String.raw`m \in M`}</M> and <M>{String.raw`s \in S`}</M>, and{' '}
          <M>{String.raw`m_1/s_1 = m_2/s_2`}</M> if and only if for some{' '}
          <M>{String.raw`s \in S`}</M>, <M>{String.raw`s(s_2 m_1 - s_1 m_2) = 0`}</M>. Define
          the additive structure by{' '}
          <M>{String.raw`(m_1/s_1) + (m_2/s_2) = (s_2 m_1 + s_1 m_2)/(s_1 s_2)`}</M>, and the{' '}
          <M>{String.raw`S^{-1}A`}</M>-module structure (and hence the{' '}
          <M>{String.raw`A`}</M>-module structure) is given by{' '}
          <M>{String.raw`(a_1/s_1) \cdot (m_2/s_2) = (a_1 m_2)/(s_1 s_2)`}</M>.
        </p>
      </Exercise>

      <Exercise num="1.3.F">
        <p>
          (a) Show that localization commutes with finite products, or equivalently, with
          finite direct sums. In other words, if <M>{String.raw`M_1, ..., M_n`}</M> are{' '}
          <M>{String.raw`A`}</M>-modules, describe an isomorphism (of{' '}
          <M>{String.raw`A`}</M>-modules, and of <M>{String.raw`S^{-1}A`}</M>-modules){' '}
          <M>{String.raw`S^{-1}(M_1 \times \cdots \times M_n) \to S^{-1}M_1 \times \cdots \times S^{-1}M_n`}</M>.
        </p>
        <p>(b) Show that localization commutes with arbitrary direct sums.</p>
        <p>
          (c) Show that “localization does not necessarily commute with infinite products”: the
          obvious map{' '}
          <M>{String.raw`S^{-1}\!\left(\prod_i M_i\right) \to \prod_i S^{-1}M_i`}</M> induced
          by the universal property of localization is not always an isomorphism. (Hint:{' '}
          <M>{String.raw`(1, 1/2, 1/3, 1/4, \ldots) \in \Q \times \Q \times \cdots`}</M>.)
        </p>
      </Exercise>

      <Remark num="1.3.4">
        <p>
          Localization does not always commute with <M>{String.raw`\Hom`}</M>, see Example
          1.6.8. But Exercise 1.6.G will show that in good situations (if the first argument of{' '}
          <M>{String.raw`\Hom`}</M> is finitely presented), localization does commute with{' '}
          <M>{String.raw`\Hom`}</M>.
        </p>
      </Remark>

      <p id="n1.3.5">
        <strong>1.3.5.</strong> <em><C id="tensor-product">Tensor products</C>.</em> Another
        important example of a universal property construction is the notion of a tensor
        product of <M>{String.raw`A`}</M>-modules
      </p>

      <MD>{String.raw`\begin{array}{rcl}
\otimes_A \colon \; \operatorname{obj}(\mathit{Mod}_A) \times \operatorname{obj}(\mathit{Mod}_A) & \longrightarrow & \operatorname{obj}(\mathit{Mod}_A) \\
(M, N) & \longmapsto & M \otimes_A N
\end{array}`}</MD>

      <p>
        The subscript <M>{String.raw`A`}</M> is often suppressed when it is clear from context.
        The tensor product is often defined as follows. Suppose you have two{' '}
        <M>{String.raw`A`}</M>-modules <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M>. Then
        elements of the tensor product <M>{String.raw`M \otimes_A N`}</M> are finite{' '}
        <M>{String.raw`A`}</M>-linear combinations of symbols{' '}
        <M>{String.raw`m \otimes n`}</M> (<M>{String.raw`m \in M`}</M>,{' '}
        <M>{String.raw`n \in N`}</M>), subject to relations{' '}
        <M>{String.raw`(m_1 + m_2) \otimes n = m_1 \otimes n + m_2 \otimes n`}</M>,{' '}
        <M>{String.raw`m \otimes (n_1 + n_2) = m \otimes n_1 + m \otimes n_2`}</M>,{' '}
        <M>{String.raw`a(m \otimes n) = (am) \otimes n = m \otimes (an)`}</M> (where{' '}
        <M>{String.raw`a \in A`}</M>, <M>{String.raw`m_1, m_2 \in M`}</M>,{' '}
        <M>{String.raw`n_1, n_2 \in N`}</M>). More formally,{' '}
        <M>{String.raw`M \otimes_A N`}</M> is the free <M>{String.raw`A`}</M>-module generated
        by <M>{String.raw`M \times N`}</M>, quotiented by the submodule generated by{' '}
        <M>{String.raw`(m_1 + m_2, n) - (m_1, n) - (m_2, n)`}</M>,{' '}
        <M>{String.raw`(m, n_1 + n_2) - (m, n_1) - (m, n_2)`}</M>,{' '}
        <M>{String.raw`a(m, n) - (am, n)`}</M>, and{' '}
        <M>{String.raw`a(m, n) - (m, an)`}</M> for <M>{String.raw`a \in A`}</M>,{' '}
        <M>{String.raw`m, m_1, m_2 \in M`}</M>,{' '}
        <M>{String.raw`n, n_1, n_2 \in N`}</M>. The image of <M>{String.raw`(m, n)`}</M> in
        this quotient is <M>{String.raw`m \otimes n`}</M>.
      </p>

      <p>
        If <M>{String.raw`A`}</M> is a field <M>{String.raw`k`}</M>, we recover the tensor
        product of vector spaces.
      </p>

      <Exercise num="1.3.G" title="if you haven’t seen tensor products before">
        <p>
          Show that{' '}
          <M>{String.raw`\Z/(10) \otimes_{\Z} \Z/(12) \cong \Z/(2)`}</M>. (This exercise is
          intended to give some hands-on practice with tensor products.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Feel the relations bite">
        <p>
          The relations in a tensor product are easy to write and hard to feel. Here is the
          smallest place where they visibly do something: two cyclic groups, and only their
          greatest common divisor survives.
        </p>
        <TensorWidget />
      </Expand>

      <Exercise num="1.3.H" title="important: right-exactness of (·) ⊗_A N">
        <p>
          Show that <M>{String.raw`(\cdot) \otimes_A N`}</M> gives a covariant functor{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_A`}</M>. Show that{' '}
          <M>{String.raw`(\cdot) \otimes_A N`}</M> is a{' '}
          <C id="right-exact-functor">right-exact</C> functor, i.e., if
        </p>
        <MD>{String.raw`M' \to M \to M'' \to 0`}</MD>
        <p>
          is an <C id="exact-sequence">exact sequence</C> of <M>{String.raw`A`}</M>-modules
          (which means <M>{String.raw`f \colon M \to M''`}</M> is surjective, and{' '}
          <M>{String.raw`M'`}</M> surjects onto the kernel of <M>{String.raw`f`}</M>; see{' '}
          <Ref to="/ch01#s1.6">§1.6</Ref>), then the induced sequence
        </p>
        <MD>{String.raw`M' \otimes_A N \to M \otimes_A N \to M'' \otimes_A N \to 0`}</MD>
        <p>
          is also exact. This exercise is repeated in Exercise 1.6.F, but you may get a lot out
          of doing it now. (You will be reminded of the definition of right-exactness in{' '}
          <Ref to="/ch01#n1.6.5">§1.6.5</Ref>.)
        </p>
      </Exercise>

      <p>
        In contrast, you can quickly check that tensor product is not left-exact: tensor the
        exact sequence of <M>{String.raw`\Z`}</M>-modules
      </p>

      <MD>{String.raw`0 \longrightarrow \Z \overset{\times 2}{\longrightarrow} \Z \longrightarrow \Z/(2) \longrightarrow 0`}</MD>

      <p>with <M>{String.raw`\Z/(2)`}</M>.</p>

      <p>
        The constructive definition <M>{String.raw`\otimes`}</M> is a weird definition, and
        really the “wrong” definition. To motivate a better one: notice that there is a natural{' '}
        <M>{String.raw`A`}</M>-bilinear map{' '}
        <M>{String.raw`M \times N \to M \otimes_A N`}</M>. (If{' '}
        <M>{String.raw`M, N, P \in \mathit{Mod}_A`}</M>, a map{' '}
        <M>{String.raw`f \colon M \times N \to P`}</M> is{' '}
        <strong><M>{String.raw`A`}</M>-bilinear</strong> if{' '}
        <M>{String.raw`f(m_1 + m_2, n) = f(m_1, n) + f(m_2, n)`}</M>,{' '}
        <M>{String.raw`f(m, n_1 + n_2) = f(m, n_1) + f(m, n_2)`}</M>, and{' '}
        <M>{String.raw`f(am, n) = f(m, an) = a f(m, n)`}</M>.) Any{' '}
        <M>{String.raw`A`}</M>-bilinear map <M>{String.raw`M \times N \to P`}</M> factors
        through the tensor product uniquely:{' '}
        <M>{String.raw`M \times N \to M \otimes_A N \to P`}</M>. (Think this through!)
      </p>

      <p>
        We can take this as the definition of the tensor product as follows. It is an{' '}
        <M>{String.raw`A`}</M>-module <M>{String.raw`T`}</M> along with an{' '}
        <M>{String.raw`A`}</M>-bilinear map <M>{String.raw`t \colon M \times N \to T`}</M>,
        such that given any <M>{String.raw`A`}</M>-bilinear map{' '}
        <M>{String.raw`t' \colon M \times N \to T'`}</M>, there is a unique{' '}
        <M>{String.raw`A`}</M>-linear map <M>{String.raw`f \colon T \to T'`}</M> such that{' '}
        <M>{String.raw`t' = f \circ t`}</M>.
      </p>

      <Diagram
        nodes={[
          { id: 'MN', at: [0, 0], label: 'M × N' },
          { id: 'T', at: [1, 0], label: 'T' },
          { id: 'Tp', at: [1, 1], label: 'T′' },
        ]}
        arrows={[
          { from: 'MN', to: 'T', label: 't' },
          { from: 'MN', to: 'Tp', label: 't′' },
          { from: 'T', to: 'Tp', label: '∃!f', dash: true },
        ]}
      />

      <Exercise num="1.3.I">
        <p>
          Show that <M>{String.raw`(T, t \colon M \times N \to T)`}</M> is unique up to unique
          isomorphism. Hint: first figure out what “unique up to unique isomorphism” means for
          such pairs, using a category of pairs <M>{String.raw`(T, t)`}</M>. Then follow the
          analogous argument for the product.
        </p>
      </Exercise>

      <p>
        In short: given <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M>, there is an{' '}
        <M>{String.raw`A`}</M>-bilinear map{' '}
        <M>{String.raw`t \colon M \times N \to M \otimes_A N`}</M>, unique up to unique
        isomorphism, defined by the following universal property: for any{' '}
        <M>{String.raw`A`}</M>-bilinear map{' '}
        <M>{String.raw`t' \colon M \times N \to T'`}</M> there is a unique{' '}
        <M>{String.raw`A`}</M>-linear map{' '}
        <M>{String.raw`f \colon M \otimes_A N \to T'`}</M> such that{' '}
        <M>{String.raw`t' = f \circ t`}</M>.
      </p>

      <p>
        As with all universal property arguments, this argument shows uniqueness assuming
        existence. To show existence, we need an explicit construction.
      </p>

      <Exercise num="1.3.J">
        <p>
          Show that the construction of <Ref to="/ch01#n1.3.5">§1.3.5</Ref> satisfies the
          universal property of tensor product.
        </p>
      </Exercise>

      <p>
        The three exercises below are useful facts about tensor products with which you should
        be familiar.
      </p>

      <Exercise num="1.3.K" title="important">
        <p>
          (a) If <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module and{' '}
          <M>{String.raw`A \to B`}</M> is a morphism of rings, give{' '}
          <M>{String.raw`B \otimes_A M`}</M> the structure of a <M>{String.raw`B`}</M>-module
          (this is part of the exercise). Show that this describes a functor{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_B`}</M>.
        </p>
        <p>
          (b) If further <M>{String.raw`A \to C`}</M> is another morphism of rings, show that{' '}
          <M>{String.raw`B \otimes_A C`}</M> has a natural structure of a ring. Hint:
          multiplication will be given by{' '}
          <M>{String.raw`(b_1 \otimes c_1)(b_2 \otimes c_2) = (b_1 b_2) \otimes (c_1 c_2)`}</M>.
          (Exercise 1.3.U will interpret this construction as a fibered coproduct.)
        </p>
      </Exercise>

      <Exercise num="1.3.L" title="important">
        <p>
          If <M>{String.raw`S`}</M> is a multiplicative subset of <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module, describe a natural
          isomorphism{' '}
          <M>{String.raw`(S^{-1}A) \otimes_A M \cong S^{-1}M`}</M> (as{' '}
          <M>{String.raw`S^{-1}A`}</M>-modules and as <M>{String.raw`A`}</M>-modules).
        </p>
      </Exercise>

      <Exercise num="1.3.M" title="⊗ commutes with ⊕">
        <p>
          Show that tensor products commute with arbitrary direct sums: if{' '}
          <M>{String.raw`M`}</M> and <M>{String.raw`\{N_i\}_{i \in I}`}</M> are all{' '}
          <M>{String.raw`A`}</M>-modules, describe an isomorphism
        </p>
        <MD>{String.raw`M \otimes (\oplus_{i \in I} N_i) \overset{\sim}{\longrightarrow} \oplus_{i \in I} (M \otimes N_i).`}</MD>
      </Exercise>

      <p id="n1.3.6">
        <strong>1.3.6.</strong>{' '}
        <em>Essential Example: <C id="fibered-product">Fibered products</C>.</em> Suppose we
        have morphisms <M>{String.raw`\alpha \colon X \to Z`}</M> and{' '}
        <M>{String.raw`\beta \colon Y \to Z`}</M> (in any category). Then the{' '}
        <strong>fibered product</strong> (or <strong>fibred product</strong>) is an object{' '}
        <M>{String.raw`X \times_Z Y`}</M> along with morphisms{' '}
        <M>{String.raw`\mathrm{pr}_X \colon X \times_Z Y \to X`}</M> and{' '}
        <M>{String.raw`\mathrm{pr}_Y \colon X \times_Z Y \to Y`}</M>, where the two
        compositions{' '}
        <M>{String.raw`\alpha \circ \mathrm{pr}_X, \beta \circ \mathrm{pr}_Y \colon X \times_Z Y \to Z`}</M>{' '}
        agree, such that given any object <M>{String.raw`W`}</M> with maps to{' '}
        <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> (whose compositions to{' '}
        <M>{String.raw`Z`}</M> agree), these maps factor through some unique{' '}
        <M>{String.raw`W \to X \times_Z Y`}</M>:
      </p>

      <Diagram
        nodes={[
          { id: 'W', at: [0, 0], label: 'W' },
          { id: 'P', at: [1, 1], label: 'X ×_Z Y' },
          { id: 'Y', at: [2, 1], label: 'Y' },
          { id: 'X', at: [1, 2], label: 'X' },
          { id: 'Z', at: [2, 2], label: 'Z' },
        ]}
        arrows={[
          { from: 'W', to: 'P', label: '∃!', dash: true },
          { from: 'W', to: 'Y' },
          { from: 'W', to: 'X' },
          { from: 'P', to: 'Y', label: 'pr_Y' },
          { from: 'P', to: 'X', label: 'pr_X' },
          { from: 'Y', to: 'Z', label: 'β' },
          { from: 'X', to: 'Z', label: 'α' },
        ]}
      />

      <p>
        (Warning: the definition of the fibered product depends on <M>{String.raw`\alpha`}</M>{' '}
        and <M>{String.raw`\beta`}</M>, even though they are omitted from the notation{' '}
        <M>{String.raw`X \times_Z Y`}</M>.)
      </p>

      <p>
        By the usual universal property argument, if it exists, it is unique up to unique
        isomorphism. (You should think this through until it is clear to you.) Thus the use of
        the phrase “the fibered product” (rather than “a fibered product”) is reasonable, and
        we should reasonably be allowed to give it the name{' '}
        <M>{String.raw`X \times_Z Y`}</M>. We know what maps to it are: they are precisely maps
        to <M>{String.raw`X`}</M> and maps to <M>{String.raw`Y`}</M> that agree as maps to{' '}
        <M>{String.raw`Z`}</M>.
      </p>

      <p>Depending on your religion, the diagram</p>

      <Diagram
        nodes={[
          { id: 'P', at: [0, 0], label: 'X ×_Z Y' },
          { id: 'Y', at: [1, 0], label: 'Y' },
          { id: 'X', at: [0, 1], label: 'X' },
          { id: 'Z', at: [1, 1], label: 'Z' },
        ]}
        arrows={[
          { from: 'P', to: 'Y', label: 'pr_Y' },
          { from: 'P', to: 'X', label: 'pr_X' },
          { from: 'Y', to: 'Z', label: 'β' },
          { from: 'X', to: 'Z', label: 'α' },
        ]}
      />

      <p>
        is called a <strong>fibered/pullback/Cartesian diagram/square</strong> (six
        possibilities — even more are possible if you prefer “fibred” to “fibered”).
      </p>

      <p>
        The right way to interpret the notion of fibered product is first to think about what
        it means in the category of sets.
      </p>

      <Exercise num="1.3.N" title="fibered products of sets">
        <p>Show that in <M>{String.raw`\mathit{Sets}`}</M>,</p>
        <MD>{String.raw`X \times_Z Y = \{(x, y) \in X \times Y : \alpha(x) = \beta(y)\}.`}</MD>
        <p>
          More precisely, show that the right side, equipped with its evident maps to{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M>, satisfies the universal property
          of the fibered product. (This will help you build intuition for fibered products.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Assemble a fibered product fibre by fibre">
        <p>
          Fibered products are the single most-used construction in the rest of the book, and
          the whole intuition comes from the case of sets: keep only those pairs that agree
          downstairs. Change how many points <M>{String.raw`Z`}</M> has and watch the answer
          interpolate between <M>{String.raw`X \times Y`}</M> and something much smaller.
        </p>
        <FiberedProductWidget />
      </Expand>

      <Exercise num="1.3.O">
        <p>
          If <M>{String.raw`X`}</M> is a topological space, show that fibered products always
          exist in the category of open sets of <M>{String.raw`X`}</M>, by describing what a
          fibered product is. (Hint: it has a one-word description.)
        </p>
      </Exercise>

      <Exercise num="1.3.P">
        <p>
          If <M>{String.raw`Z`}</M> is the final object in a category{' '}
          <M>{String.raw`\mathcal{C}`}</M>, and <M>{String.raw`X, Y \in \mathcal{C}`}</M>, show
          that “<M>{String.raw`X \times_Z Y = X \times Y`}</M>”: “the” fibered product over{' '}
          <M>{String.raw`Z`}</M> is uniquely isomorphic to “the” product. Assume all relevant
          (fibered) products exist. (This is an exercise about unwinding the definition.)
        </p>
      </Exercise>

      <Exercise num="1.3.Q" title="useful: towers of Cartesian diagrams are Cartesian diagrams">
        <p>
          If the two squares in the following commutative diagram are Cartesian diagrams, show
          that the “outside rectangle” (involving <M>{String.raw`U`}</M>,{' '}
          <M>{String.raw`V`}</M>, <M>{String.raw`Y`}</M>, and <M>{String.raw`Z`}</M>) is also a
          Cartesian diagram.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
U & \longrightarrow & V \\
\big\downarrow & & \big\downarrow \\
W & \longrightarrow & X \\
\big\downarrow & & \big\downarrow \\
Y & \longrightarrow & Z
\end{array}`}</MD>
      </Exercise>

      <Exercise num="1.3.R">
        <p>
          Given morphisms <M>{String.raw`X_1 \to Y`}</M>, <M>{String.raw`X_2 \to Y`}</M>, and{' '}
          <M>{String.raw`Y \to Z`}</M>, show that there is a natural morphism{' '}
          <M>{String.raw`X_1 \times_Y X_2 \to X_1 \times_Z X_2`}</M>, assuming that both
          fibered products exist. (This is trivial once you figure out what it is saying. The
          point of this exercise is to see why it is trivial.)
        </p>
      </Exercise>

      <Exercise num="1.3.S" title="useful: the magic diagram">
        <p>
          Suppose we are given morphisms <M>{String.raw`X_1, X_2 \to Y`}</M> and{' '}
          <M>{String.raw`Y \to Z`}</M>. Show that the following diagram is a Cartesian square.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
X_1 \times_Y X_2 & \longrightarrow & X_1 \times_Z X_2 \\
\big\downarrow & & \big\downarrow \\
Y & \longrightarrow & Y \times_Z Y
\end{array}`}</MD>
        <p>
          Assume all relevant (fibered) products exist. This diagram is surprisingly useful —
          so useful that we will call it the <strong>magic diagram</strong>.
        </p>
      </Exercise>

      <p id="n1.3.7">
        <strong>1.3.7.</strong> <em><C id="coproduct">Coproducts</C>.</em> Define{' '}
        <strong>coproduct</strong> in a category by reversing all the arrows in the definition
        of product. Define <strong>fibered coproduct</strong> in a category by reversing all
        the arrows in the definition of fibered product.
      </p>

      <Exercise num="1.3.T">
        <p>
          Show that coproduct for <M>{String.raw`\mathit{Sets}`}</M> is disjoint union. This is
          why we use the notation <M>{String.raw`\coprod`}</M> for disjoint union.
        </p>
      </Exercise>

      <Exercise num="1.3.U">
        <p>
          Suppose <M>{String.raw`A \to B`}</M> and <M>{String.raw`A \to C`}</M> are two ring
          morphisms, so in particular <M>{String.raw`B`}</M> and <M>{String.raw`C`}</M> are{' '}
          <M>{String.raw`A`}</M>-modules. Recall (Exercise 1.3.K) that{' '}
          <M>{String.raw`B \otimes_A C`}</M> has a ring structure. Show that there is a natural
          morphism <M>{String.raw`B \to B \otimes_A C`}</M> given by{' '}
          <M>{String.raw`b \mapsto b \otimes 1`}</M>. (This is not necessarily an inclusion;
          see Exercise 1.3.G.) Similarly, there is a natural morphism{' '}
          <M>{String.raw`C \to B \otimes_A C`}</M>. Show that this gives a fibered coproduct on
          rings, i.e., that
        </p>
        <Diagram
          nodes={[
            { id: 'BC', at: [0, 0], label: 'B ⊗_A C' },
            { id: 'C', at: [1, 0], label: 'C' },
            { id: 'B', at: [0, 1], label: 'B' },
            { id: 'A', at: [1, 1], label: 'A' },
          ]}
          arrows={[
            { from: 'C', to: 'BC' },
            { from: 'B', to: 'BC' },
            { from: 'A', to: 'C' },
            { from: 'A', to: 'B' },
          ]}
        />
        <p>satisfies the universal property of fibered coproduct.</p>
      </Exercise>

      <p id="n1.3.8">
        <strong>1.3.8. Monomorphisms and epimorphisms.</strong>
      </p>

      <Definition num="1.3.9">
        <p>
          A morphism <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
          <strong><C id="monomorphism">monomorphism</C></strong> if any two morphisms{' '}
          <M>{String.raw`\mu_1 \colon Z \to X`}</M> and{' '}
          <M>{String.raw`\mu_2 \colon Z \to X`}</M> such that{' '}
          <M>{String.raw`\pi \circ \mu_1 = \pi \circ \mu_2`}</M> must satisfy{' '}
          <M>{String.raw`\mu_1 = \mu_2`}</M>. In other words, there is at most one way of
          filling in the dotted arrow so that the diagram
        </p>
        <Diagram
          nodes={[
            { id: 'Z', at: [0, 0], label: 'Z' },
            { id: 'X', at: [0, 1], label: 'X' },
            { id: 'Y', at: [1, 1], label: 'Y' },
          ]}
          arrows={[
            { from: 'Z', to: 'X', label: '≤1', dash: true },
            { from: 'Z', to: 'Y' },
            { from: 'X', to: 'Y', label: 'π' },
          ]}
        />
        <p>
          commutes — for any object <M>{String.raw`Z`}</M>, the natural map{' '}
          <M>{String.raw`\operatorname{Mor}(Z, X) \to \operatorname{Mor}(Z, Y)`}</M> is an
          injection. Intuitively, it is the categorical version of an injective map, and indeed
          this notion generalizes the familiar notion of injective maps of sets. (The reason we
          don’t use the word “injective” is that in some contexts, “injective” will have an
          intuitive meaning which may not agree with “monomorphism”. One example: in the
          category of divisible groups, the map <M>{String.raw`\Q \to \Q/\Z`}</M> is a
          monomorphism but not injective. This is also the case with “epimorphism” (to be
          defined shortly) vs. “surjective”.)
        </p>
      </Definition>

      <Exercise num="1.3.V">
        <p>Show that the composition of two monomorphisms is a monomorphism.</p>
      </Exercise>

      <Exercise num="1.3.W">
        <p>
          Prove that a morphism <M>{String.raw`\pi \colon X \to Y`}</M> is a monomorphism if
          and only if the fibered product <M>{String.raw`X \times_Y X`}</M> exists, and the
          induced morphism <M>{String.raw`X \to X \times_Y X`}</M> is an isomorphism. We may
          then take this as the definition of monomorphism. (Monomorphisms aren’t central to
          future discussions, although they will come up again. This exercise is just good
          practice.)
        </p>
      </Exercise>

      <Exercise num="1.3.X" title="easy">
        <p>
          We use the notation of Exercise 1.3.R. Show that if <M>{String.raw`Y \to Z`}</M> is a
          monomorphism, then the morphism{' '}
          <M>{String.raw`X_1 \times_Y X_2 \to X_1 \times_Z X_2`}</M> you described in Exercise
          1.3.R is an isomorphism. (Hint: for any object <M>{String.raw`V`}</M>, give a natural
          bijection between maps from <M>{String.raw`V`}</M> to the first and maps from{' '}
          <M>{String.raw`V`}</M> to the second. It is also possible to use the magic diagram,
          Exercise 1.3.S.)
        </p>
      </Exercise>

      <p>
        The notion of an <strong><C id="epimorphism">epimorphism</C></strong> is “dual” to the
        definition of monomorphism, where all the arrows are reversed. This concept will not be
        central for us, although it turns up in the definition of an abelian category.
        Intuitively, it is the categorical version of a surjective map. (But be careful when
        working with categories of objects that are sets with additional structure, as
        epimorphisms need not be surjective. Example: in the category{' '}
        <M>{String.raw`\mathit{Rings}`}</M>, <M>{String.raw`\Z \to \Q`}</M> is an epimorphism,
        but obviously not surjective.)
      </p>

      <p id="n1.3.10">
        <strong>1.3.10. <C id="representable-functor">Representable functors</C> and{' '}
        <C id="yoneda-lemma">Yoneda’s Lemma</C>.</strong> Much of our discussion about
        universal properties can be cleanly expressed in terms of representable functors, under
        the rubric of “Yoneda’s Lemma”. Yoneda’s lemma is an easy fact stated in a complicated
        way. Informally speaking, you can essentially recover an object in a category by
        knowing the maps into it. For example, we have seen that the data of maps to{' '}
        <M>{String.raw`X \times Y`}</M> are naturally (canonically) the data of maps to{' '}
        <M>{String.raw`X`}</M> and to <M>{String.raw`Y`}</M>. Indeed, we have now taken this as
        the <em>definition</em> of <M>{String.raw`X \times Y`}</M>.
      </p>

      <p>
        Recall Example 1.2.20. Suppose <M>{String.raw`A`}</M> is an object of category{' '}
        <M>{String.raw`\mathcal{C}`}</M>. For any object{' '}
        <M>{String.raw`C \in \mathcal{C}`}</M>, we have a set of morphisms{' '}
        <M>{String.raw`\operatorname{Mor}(C, A)`}</M>. If we have a morphism{' '}
        <M>{String.raw`f \colon B \to C`}</M>, we get a map of sets
      </p>

      <Tagged tag="1.3.10.1">
        <MD>{String.raw`\operatorname{Mor}(C, A) \to \operatorname{Mor}(B, A),`}</MD>
      </Tagged>

      <p>
        by composition: given a map from <M>{String.raw`C`}</M> to <M>{String.raw`A`}</M>, we
        get a map from <M>{String.raw`B`}</M> to <M>{String.raw`A`}</M> by precomposing with{' '}
        <M>{String.raw`f \colon B \to C`}</M>. Hence this gives a contravariant functor{' '}
        <M>{String.raw`h_A \colon \mathcal{C} \to \mathit{Sets}`}</M>. Yoneda’s Lemma states
        that the functor <M>{String.raw`h_A`}</M> determines <M>{String.raw`A`}</M> up to
        unique isomorphism. More precisely:
      </p>

      <Exercise
        num="1.3.Y"
        title="important exercise that you should do once in your life (Yoneda’s Lemma)"
      >
        <p>
          (a) Suppose you have two objects <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`A'`}</M> in a category <M>{String.raw`\mathcal{C}`}</M>, and morphisms
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`i_C \colon \operatorname{Mor}(C, A) \to \operatorname{Mor}(C, A')`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.3.10.2)</div>
        </div>
        <p>
          that commute with the maps (1.3.10.1). Show that the <M>{String.raw`i_C`}</M> (as{' '}
          <M>{String.raw`C`}</M> ranges over the objects of <M>{String.raw`\mathcal{C}`}</M>)
          are induced from a unique morphism <M>{String.raw`g \colon A \to A'`}</M>. More
          precisely, show that there is a unique morphism{' '}
          <M>{String.raw`g \colon A \to A'`}</M> such that for all{' '}
          <M>{String.raw`C \in \mathcal{C}`}</M>, <M>{String.raw`i_C`}</M> is{' '}
          <M>{String.raw`u \mapsto g \circ u`}</M>.
        </p>
        <p>
          (b) If furthermore the <M>{String.raw`i_C`}</M> are all bijections, show that the
          resulting <M>{String.raw`g`}</M> is an isomorphism. (Hint for both: This is much
          easier than it looks. This statement is so general that there are really only a
          couple of things that you could possibly try. For example, if you’re hoping to find a
          morphism <M>{String.raw`A \to A'`}</M>, where will you find it? Well, you are looking
          for an element <M>{String.raw`\operatorname{Mor}(A, A')`}</M>. So just plug in{' '}
          <M>{String.raw`C = A`}</M> to (1.3.10.2), and see where the identity goes.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Probe an object until it gives itself up">
        <p>
          Yoneda’s Lemma is the formal version of “you know a thing by what maps into it”. The
          proof has exactly one idea in it, and the widget below isolates it: probe with the
          object itself, and follow the identity morphism.
        </p>
        <YonedaWidget />
      </Expand>

      <p>
        There is an analogous statement with the arrows reversed, where instead of maps into{' '}
        <M>{String.raw`A`}</M>, you think of maps from <M>{String.raw`A`}</M>. The role of the
        contravariant functor <M>{String.raw`h_A`}</M> of Example 1.2.20 is played by the
        covariant functor <M>{String.raw`h^A`}</M> of Example 1.2.14. Because the proof is the
        same (with the arrows reversed), you needn’t think it through.
      </p>

      <p>
        The phrase “Yoneda’s Lemma” properly refers to a more general statement. Although it
        looks more complicated, it is no harder to prove.
      </p>

      <Exercise num="1.3.Z" star={1}>
        <p>
          (a) Suppose <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> are objects in a
          category <M>{String.raw`\mathcal{C}`}</M>. Give a bijection between the natural
          transformations <M>{String.raw`h^A \to h^B`}</M> of covariant functors{' '}
          <M>{String.raw`\mathcal{C} \to \mathit{Sets}`}</M> (see Example 1.2.14 for the
          definition) and the morphisms <M>{String.raw`B \to A`}</M>.
        </p>
        <p>
          (b) State and prove the corresponding fact for contravariant functors{' '}
          <M>{String.raw`h_A`}</M> (see Example 1.2.20). Remark: A contravariant functor{' '}
          <M>{String.raw`F`}</M> from <M>{String.raw`\mathcal{C}`}</M> to{' '}
          <M>{String.raw`\mathit{Sets}`}</M> is said to be <strong>representable</strong> if
          there is a natural isomorphism
        </p>
        <MD>{String.raw`\xi \colon F \overset{\sim}{\longrightarrow} h_A .`}</MD>
        <p>
          Thus the <strong>representing object</strong> <M>{String.raw`A`}</M> is determined up
          to unique isomorphism by the pair <M>{String.raw`(F, \xi)`}</M>. There is a similar
          definition for covariant functors. (We will revisit this in{' '}
          <Ref to="/ch06#s6.6">§6.6</Ref>, and this problem will appear again as Exercise
          6.6.C. The element <M>{String.raw`\xi^{-1}(\id_A) \in F(A)`}</M> is often called the
          “universal object”; do you see why?)
        </p>
        <p>
          (c) <strong>Yoneda’s Lemma.</strong> Suppose <M>{String.raw`F`}</M> is a covariant
          functor <M>{String.raw`\mathcal{C} \to \mathit{Sets}`}</M>, and{' '}
          <M>{String.raw`A \in \mathcal{C}`}</M>. Give a bijection between the natural
          transformations <M>{String.raw`h^A \to F`}</M> and <M>{String.raw`F(A)`}</M>. (The
          corresponding fact for contravariant functors is essentially Exercise 9.1.C.)
        </p>
      </Exercise>

      <p>
        In fancy terms, Yoneda’s lemma states the following. Given a category{' '}
        <M>{String.raw`\mathcal{C}`}</M>, we can produce a new category, called the{' '}
        <strong>functor category</strong> of <M>{String.raw`\mathcal{C}`}</M>, where the
        objects are contravariant functors{' '}
        <M>{String.raw`\mathcal{C} \to \mathit{Sets}`}</M>, and the morphisms are natural
        transformations of such functors. We have a functor (which we can usefully call{' '}
        <M>{String.raw`h`}</M>) from <M>{String.raw`\mathcal{C}`}</M> to its functor category,
        which sends <M>{String.raw`A`}</M> to <M>{String.raw`h_A`}</M>. Yoneda’s Lemma states
        that this is a fully faithful functor, called the{' '}
        <strong>Yoneda embedding</strong>. (Fully faithful functors were defined in{' '}
        <Ref to="/ch01#n1.2.15">§1.2.15</Ref>.)
      </p>

      <p id="n1.3.11">
        <strong>1.3.11.</strong> <em>Joke.</em> The Yoda embedding, contravariant it is.
      </p>
    </Section>
  )
}
