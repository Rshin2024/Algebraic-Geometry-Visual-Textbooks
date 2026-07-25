import { useState } from 'react'
import {
  M, MD, Section, C, Expand, Ref, Example, Exercise, Definition, Aside,
  WidgetFrame, Row, Choice, Stepper, Toggle, Readout, Diagram, Plot, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * A category you can operate: pick a small category, then compose morphisms and
 * watch associativity and the identity laws do their (boring, essential) work.
 */
function ComposeWidget() {
  const [cat, setCat] = useState<'sets' | 'poset' | 'group'>('sets')
  const [f, setF] = useState(0)
  const [g, setG] = useState(1)

  // Sets: maps {1,2} -> {1,2}; poset: 0 <= 1 <= 2; group: Z/3 as a one-object category.
  const data = {
    sets: {
      names: ['id', 'swap', 'const 1', 'const 2'],
      compose: (a: number, b: number) => {
        const tab = [
          [0, 1, 2, 3],
          [1, 0, 3, 2],
          [2, 2, 2, 2],
          [3, 3, 3, 3],
        ]
        return tab[b][a]
      },
      note: 'Objects: the two-element set. Morphisms: all four maps to itself. g ∘ f means “do f, then g”.',
    },
    poset: {
      names: ['0 ≤ 0', '0 ≤ 1', '1 ≤ 2', '0 ≤ 2'],
      compose: (a: number, b: number) => (a === 1 && b === 2 ? 3 : a === 0 ? b : b === 0 ? a : -1),
      note: 'Objects: 0, 1, 2. At most one morphism between any two — composition is just transitivity, and “−” means the composite is not defined.',
    },
    group: {
      names: ['e', 'r', 'r²', 'r³ = e'],
      compose: (a: number, b: number) => (a % 3 + b % 3) % 3,
      note: 'One object; the morphisms are the elements of ℤ/3. Every morphism is invertible: this is a groupoid with one object, i.e., a group.',
    },
  }[cat]

  const res = data.compose(f, g)

  return (
    <WidgetFrame
      title="Composition, identities, associativity"
      onReset={() => { setCat('sets'); setF(0); setG(1) }}
      caption={<>{data.note}</>}
    >
      <Row>
        <Choice
          value={cat}
          onChange={setCat}
          options={[
            { value: 'sets', label: 'Sets' },
            { value: 'poset', label: 'a poset' },
            { value: 'group', label: 'a group' },
          ]}
        />
        <Stepper label="f =" value={f} onChange={setF} min={0} max={3} />
        <Stepper label="g =" value={g} onChange={setG} min={0} max={3} />
      </Row>
      <p className="mt-2 text-center font-mono text-[14px] text-stone-800">
        g ∘ f = {data.names[g]} ∘ {data.names[f]} = {res >= 0 ? data.names[res] : '—'}
      </p>
      <Diagram
        nodes={[
          { id: 'A', at: [0, 0], label: 'A' },
          { id: 'B', at: [1, 0], label: 'B' },
          { id: 'C', at: [2, 0], label: 'C' },
        ]}
        arrows={[
          { from: 'A', to: 'B', label: `f = ${data.names[f]}` },
          { from: 'B', to: 'C', label: `g = ${data.names[g]}` },
        ]}
      />
    </WidgetFrame>
  )
}

/** The Hasse-style picture of a poset viewed as a category. */
function PosetAsCategoryWidget() {
  const [n, setN] = useState(3)
  const [showAll, setShowAll] = useState(false)
  const [showId, setShowId] = useState(false)
  const idx = Array.from({ length: n }, (_, i) => i)
  const generating = idx.slice(0, -1).map((i) => [i, i + 1] as [number, number])
  const all: [number, number][] = []
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) all.push([i, j])
  const shown = showAll ? all : generating

  return (
    <WidgetFrame
      title="A partially ordered set is a category"
      onReset={() => { setN(3); setShowAll(false); setShowId(false) }}
      caption={
        <>
          The objects are the elements; there is exactly one morphism{' '}
          <M>{String.raw`x \to y`}</M> when <M>{String.raw`x \ge y`}</M>, and none otherwise.
          Reflexivity supplies the identity morphisms, transitivity supplies composition, and
          antisymmetry says two isomorphic objects are equal. Books draw only the
          “generating morphisms”; switch them on to see how many arrows are really there.
        </>
      }
    >
      <Row>
        <Stepper label="objects" value={n} onChange={setN} min={2} max={6} />
        <Toggle label="show every morphism" value={showAll} onChange={setShowAll} />
        <Toggle label="show identities" value={showId} onChange={setShowId} />
        <Readout label="non-identity arrows" value={shown.length} />
      </Row>
      <Plot xDomain={[-0.6, n - 0.4]} yDomain={[-0.9, 1.5]} height={170}>
        {shown.map(([i, j], k) => (
          <Seg
            key={k}
            from={[i, 0]}
            to={[j, 0]}
            arrow
            stroke={j - i === 1 ? '#7c3aed' : '#a8a29e'}
            width={j - i === 1 ? 1.8 : 1}
            dash={j - i === 1 ? undefined : '3 3'}
          />
        ))}
        {idx.map((i) => (
          <Dot key={i} x={i} y={0} r={5} label={`•${i}`} labelDx={-4} labelDy={16} />
        ))}
        {showId && idx.map((i) => (
          <Note key={`id${i}`} x={i} y={0.55} anchor="middle" fill="#0f766e">↺</Note>
        ))}
      </Plot>
    </WidgetFrame>
  )
}

/** Covariant vs contravariant: watch the arrows flip. */
function VarianceWidget() {
  const [contra, setContra] = useState(false)
  return (
    <WidgetFrame
      title="Covariant or contravariant?"
      onReset={() => setContra(false)}
      caption={
        <>
          A covariant functor carries <M>{String.raw`A_1 \to A_2`}</M> to{' '}
          <M>{String.raw`F(A_1) \to F(A_2)`}</M> and satisfies{' '}
          <M>{String.raw`F(m_2 \circ m_1) = F(m_2) \circ F(m_1)`}</M>. A contravariant one
          reverses everything, so{' '}
          <M>{String.raw`F(m_2 \circ m_1) = F(m_1) \circ F(m_2)`}</M>. Taking duals of vector
          spaces, or functions on a topological space, are contravariant: you pull back along
          a map instead of pushing forward.
        </>
      }
    >
      <Row>
        <Toggle label="contravariant" value={contra} onChange={setContra} />
        <Readout
          label="composition rule"
          value={contra ? 'F(m₂∘m₁) = F(m₁)∘F(m₂)' : 'F(m₂∘m₁) = F(m₂)∘F(m₁)'}
        />
      </Row>
      <Diagram
        nodes={[
          { id: 'A1', at: [0, 0], label: 'A₁' },
          { id: 'A2', at: [1, 0], label: 'A₂' },
          { id: 'A3', at: [2, 0], label: 'A₃' },
          { id: 'F1', at: [0, 1], label: 'F(A₁)' },
          { id: 'F2', at: [1, 1], label: 'F(A₂)' },
          { id: 'F3', at: [2, 1], label: 'F(A₃)' },
        ]}
        arrows={[
          { from: 'A1', to: 'A2', label: 'm₁' },
          { from: 'A2', to: 'A3', label: 'm₂' },
          contra
            ? { from: 'F2', to: 'F1', label: 'F(m₁)' }
            : { from: 'F1', to: 'F2', label: 'F(m₁)' },
          contra
            ? { from: 'F3', to: 'F2', label: 'F(m₂)' }
            : { from: 'F2', to: 'F3', label: 'F(m₂)' },
        ]}
      />
    </WidgetFrame>
  )
}

/** The double dual, and why the natural isomorphism needs no choice of basis. */
function DoubleDualWidget() {
  const [n, setN] = useState(2)
  const [basis, setBasis] = useState(false)
  return (
    <WidgetFrame
      title="V, V∨, V∨∨ — which identification is canonical?"
      onReset={() => { setN(2); setBasis(false) }}
      caption={
        <>
          A map <M>{String.raw`V \to V^\vee`}</M> exists once you pick a basis, and a different
          basis gives a different map — so it is not natural. But{' '}
          <M>{String.raw`v \mapsto (\ell \mapsto \ell(v))`}</M> uses nothing but the definitions,
          so it commutes with every linear map, and that is exactly the statement that{' '}
          <M>{String.raw`(\cdot)^{\vee\vee}`}</M> is naturally isomorphic to the identity
          functor on finite-dimensional vector spaces.
        </>
      }
    >
      <Row>
        <Stepper label={<><M>{String.raw`\dim V`}</M></>} value={n} onChange={setN} min={1} max={5} />
        <Toggle label="use a chosen basis" value={basis} onChange={setBasis} />
        <Readout label="natural?" value={basis ? 'no' : 'yes'} />
      </Row>
      <Diagram
        nodes={[
          { id: 'V', at: [0, 0], label: 'V' },
          { id: 'W', at: [1, 0], label: 'W' },
          { id: 'VV', at: [0, 1], label: 'V∨∨' },
          { id: 'WW', at: [1, 1], label: 'W∨∨' },
        ]}
        arrows={[
          { from: 'V', to: 'W', label: 'f' },
          { from: 'V', to: 'VV', label: basis ? 'depends on basis' : 'm_V' },
          { from: 'W', to: 'WW', label: basis ? 'depends on basis' : 'm_W' },
          { from: 'VV', to: 'WW', label: 'f∨∨' },
        ]}
      />
      <p className="mt-1 text-center text-[12.5px] text-stone-600">
        {basis
          ? 'With a chosen basis the square need not commute: change the basis on V only, and the two ways around differ.'
          : 'The square commutes for every f, and each m is an isomorphism — a natural isomorphism.'}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S12() {
  return (
    <Section num="1.2" title="Categories and functors">
      <p className="italic text-stone-600">
        Before functoriality, people lived in caves. — B. Conrad
      </p>

      <p>We begin with an informal definition of categories and functors.</p>

      <p id="n1.2.1"><strong>1.2.1.</strong> <em>Categories.</em></p>

      <p>
        A <strong>category</strong> consists of a collection of <strong>objects</strong>, and
        for each pair of objects, a set of <strong><C id="morphism">morphisms</C></strong> (or{' '}
        <strong>arrows</strong>) between them. (For experts: technically, this is the
        definition of a <em>locally small</em> category. In the correct definition, the
        morphisms need only form a class, not necessarily a set, but see{' '}
        <Ref to="/preface#n0.3.1">Caution 0.3.1</Ref>.) Morphisms are often informally called{' '}
        <strong>maps</strong>. The collection of objects of a category{' '}
        <M>{String.raw`\mathcal{C}`}</M> is often denoted{' '}
        <M>{String.raw`\operatorname{obj}(\mathcal{C})`}</M>, but we will usually denote the
        collection also by <M>{String.raw`\mathcal{C}`}</M>. If{' '}
        <M>{String.raw`A, B \in \mathcal{C}`}</M>, then the set of morphisms from{' '}
        <M>{String.raw`A`}</M> to <M>{String.raw`B`}</M> is denoted{' '}
        <C id="mor-set"><M>{String.raw`\operatorname{Mor}(A, B)`}</M></C>. A morphism is often
        written <M>{String.raw`f \colon A \to B`}</M>, and <M>{String.raw`A`}</M> is said to be
        the <strong>source</strong> of <M>{String.raw`f`}</M>, and <M>{String.raw`B`}</M> the{' '}
        <strong>target</strong> of <M>{String.raw`f`}</M>. (Of course,{' '}
        <M>{String.raw`\operatorname{Mor}(A, B)`}</M> is taken to be disjoint from{' '}
        <M>{String.raw`\operatorname{Mor}(A', B')`}</M> unless <M>{String.raw`A = A'`}</M> and{' '}
        <M>{String.raw`B = B'`}</M>.) Morphisms compose as expected: there is a composition{' '}
        <M>{String.raw`\operatorname{Mor}(B, C) \times \operatorname{Mor}(A, B) \to \operatorname{Mor}(A, C)`}</M>,
        and if <M>{String.raw`f \in \operatorname{Mor}(A, B)`}</M> and{' '}
        <M>{String.raw`g \in \operatorname{Mor}(B, C)`}</M>, then their composition is denoted{' '}
        <M>{String.raw`g \circ f`}</M>. Composition is associative: if{' '}
        <M>{String.raw`f \in \operatorname{Mor}(A, B)`}</M>,{' '}
        <M>{String.raw`g \in \operatorname{Mor}(B, C)`}</M>, and{' '}
        <M>{String.raw`h \in \operatorname{Mor}(C, D)`}</M>, then{' '}
        <M>{String.raw`h \circ (g \circ f) = (h \circ g) \circ f`}</M>. For each object{' '}
        <M>{String.raw`A \in \mathcal{C}`}</M>, there is always an{' '}
        <strong>identity morphism</strong> <M>{String.raw`\id_A \colon A \to A`}</M>, such
        that when you (left- or right-)compose a morphism with the identity, you get the same
        morphism. More precisely, for any morphisms <M>{String.raw`f \colon A \to B`}</M> and{' '}
        <M>{String.raw`g \colon B \to C`}</M>, <M>{String.raw`\id_B \circ f = f`}</M> and{' '}
        <M>{String.raw`g \circ \id_B = g`}</M>. (If you wish, you may check that “identity
        morphisms are unique”: there is only one morphism deserving the name{' '}
        <M>{String.raw`\id_A`}</M>.) This ends the definition of a category.
      </p>

      <Expand kind="widget" title="Operate a category: compose, and check the laws">
        <p>
          A category is not a structure you look at, it is a structure you <em>use</em>: the
          only operations are composing two morphisms and inserting an identity. Three very
          different-looking examples are below; in each one, composition is a table you can
          read off, and associativity and the identity laws are visibly satisfied.
        </p>
        <ComposeWidget />
      </Expand>

      <p>
        We have a notion of <strong>isomorphism</strong> between two objects of a category (a
        morphism <M>{String.raw`f \colon A \to B`}</M> such that there exists some —
        necessarily unique — morphism <M>{String.raw`g \colon B \to A`}</M>, where{' '}
        <M>{String.raw`f \circ g`}</M> and <M>{String.raw`g \circ f`}</M> are the identity on{' '}
        <M>{String.raw`B`}</M> and <M>{String.raw`A`}</M> respectively), and a notion of{' '}
        <strong><C id="automorphism">automorphism</C></strong> of an object (an isomorphism of
        the object with itself).
      </p>

      <Example num="1.2.2">
        <p>
          The prototypical example to keep in mind is the category of sets, denoted{' '}
          <M>{String.raw`\mathit{Sets}`}</M>. The objects are sets, and the morphisms are maps
          of sets. (Because Russell’s paradox shows that there is no set of all sets, we did
          not say earlier that there is a <em>set</em> of all objects. But as stated in{' '}
          <Ref to="/preface#s0.3">§0.3</Ref>, we are deliberately omitting all set-theoretic
          issues.)
        </p>
      </Example>

      <Example num="1.2.3">
        <p>
          Another good example is the category <M>{String.raw`\mathit{Vec}_k`}</M> of vector
          spaces over a given <C id="field">field</C> <M>{String.raw`k`}</M>. The objects are{' '}
          <M>{String.raw`k`}</M>-vector spaces, and the morphisms are linear transformations.
          (What are the isomorphisms?)
        </p>
      </Example>

      <Exercise num="1.2.A" title="unimportant">
        <p>
          A category in which each morphism is an isomorphism is called a{' '}
          <strong><C id="groupoid">groupoid</C></strong>. (This notion is not important in
          what we will discuss. The point of this exercise is to give you some practice with
          categories, by relating them to an object you know well.)
        </p>
        <p>
          (a) A perverse definition of a <C id="group">group</C> is: a groupoid with one
          object. Make sense of this.
        </p>
        <p>(b) Describe a groupoid that is not a group.</p>
      </Exercise>

      <Exercise num="1.2.B">
        <p>
          If <M>{String.raw`A`}</M> is an object in a category{' '}
          <M>{String.raw`\mathcal{C}`}</M>, show that the invertible elements of{' '}
          <M>{String.raw`\operatorname{Mor}(A, A)`}</M> form a group (called the{' '}
          <strong>automorphism group</strong> of <M>{String.raw`A`}</M>, denoted{' '}
          <M>{String.raw`\Aut(A)`}</M>). What are the automorphism groups of the objects in
          Examples 1.2.2 and 1.2.3? Show that two isomorphic objects have isomorphic
          automorphism groups. (For readers with a topological background: if{' '}
          <M>{String.raw`X`}</M> is a <C id="topological-space">topological space</C>, then the{' '}
          <strong>fundamental groupoid</strong> is the category where the objects are points
          of <M>{String.raw`X`}</M>, and the morphisms <M>{String.raw`x \to y`}</M> are paths
          from <M>{String.raw`x`}</M> to <M>{String.raw`y`}</M>, up to{' '}
          <C id="homotopy">homotopy</C>. Then the automorphism group of{' '}
          <M>{String.raw`x_0`}</M> is the (pointed){' '}
          <C id="fundamental-group">fundamental group</C>{' '}
          <M>{String.raw`\pi_1(X, x_0)`}</M>. In the case where <M>{String.raw`X`}</M> is{' '}
          <C id="connected">connected</C>, and <M>{String.raw`\pi_1(X)`}</M> is not abelian,
          this illustrates the fact that for a connected groupoid — whose definition you can
          guess — the automorphism groups of the objects are all isomorphic, but not
          canonically isomorphic.)
        </p>
      </Exercise>

      <Example num="1.2.4" title="abelian groups">
        <p>
          The <C id="abelian-group">abelian groups</C>, along with group{' '}
          <C id="homomorphism">homomorphisms</C>, form a category{' '}
          <M>{String.raw`\mathit{Ab}`}</M>.
        </p>
      </Example>

      <Example num="1.2.5" title="important: modules over a ring">
        <p>
          If <M>{String.raw`A`}</M> is a ring, then the <M>{String.raw`A`}</M>-modules form a
          category <M>{String.raw`\mathit{Mod}_A`}</M>. (This category has additional
          structure; it will be the prototypical example of an abelian category, see{' '}
          <Ref to="/ch01#s1.6">§1.6</Ref>.) Taking <M>{String.raw`A = k`}</M>, we obtain
          Example 1.2.3; taking <M>{String.raw`A = \Z`}</M>, we obtain Example 1.2.4.
        </p>
      </Example>

      <Example num="1.2.6" title="rings">
        <p>
          There is a category <M>{String.raw`\mathit{Rings}`}</M>, where the objects are rings,
          and the morphisms are maps of rings in the usual sense (maps of sets which respect
          addition and multiplication, and which send <M>{String.raw`1`}</M> to{' '}
          <M>{String.raw`1`}</M> by our conventions, <Ref to="/preface#s0.3">§0.3</Ref>).
        </p>
      </Example>

      <Example num="1.2.7" title="topological spaces">
        <p>
          The topological spaces, along with <C id="continuous-map">continuous maps</C>, form a
          category <M>{String.raw`\mathit{Top}`}</M>. The isomorphisms are{' '}
          <C id="homeomorphism">homeomorphisms</C>.
        </p>
      </Example>

      <p>
        In all of the above examples, the objects of the categories were in obvious ways sets
        with additional structure (a <strong>concrete category</strong>, although we won’t use
        this terminology). This needn’t be the case, as the next example shows.
      </p>

      <Example num="1.2.8" title="partially ordered sets">
        <p>
          A <strong><C id="partially-ordered-set">partially ordered set</C></strong>, (or{' '}
          <strong>poset</strong>), is a set <M>{String.raw`S`}</M> along with a binary relation{' '}
          <M>{String.raw`\ge`}</M> on <M>{String.raw`S`}</M> satisfying:
        </p>
        <p>(i) <M>{String.raw`x \ge x`}</M> (reflexivity),</p>
        <p>(ii) <M>{String.raw`x \ge y`}</M> and <M>{String.raw`y \ge z`}</M> imply{' '}
          <M>{String.raw`x \ge z`}</M> (transitivity), and</p>
        <p>(iii) if <M>{String.raw`x \ge y`}</M> and <M>{String.raw`y \ge x`}</M> then{' '}
          <M>{String.raw`x = y`}</M> (antisymmetry).</p>
        <p>
          A partially ordered set <M>{String.raw`(S, \ge)`}</M> can be interpreted as a
          category whose objects are the elements of <M>{String.raw`S`}</M>, and with a single
          morphism from <M>{String.raw`x`}</M> to <M>{String.raw`y`}</M> if and only if{' '}
          <M>{String.raw`x \ge y`}</M> (and no morphism otherwise).
        </p>
        <p>
          A trivial example is <M>{String.raw`(S, \ge)`}</M> where <M>{String.raw`x \ge y`}</M>{' '}
          if and only if <M>{String.raw`x = y`}</M>. Another example is
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <Diagram
              nodes={[
                { id: 'tr', at: [1, 0], label: '•' },
                { id: 'bl', at: [0, 1], label: '•' },
                { id: 'br', at: [1, 1], label: '•' },
              ]}
              arrows={[
                { from: 'tr', to: 'br' },
                { from: 'bl', to: 'br' },
              ]}
            />
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.2.8.1)</div>
        </div>
        <p>
          Here there are three objects. The identity morphisms are omitted for convenience,
          and the two non-identity morphisms are depicted. A third example is
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <Diagram
              nodes={[
                { id: 'tl', at: [0, 0], label: '•' },
                { id: 'tr', at: [1, 0], label: '•' },
                { id: 'bl', at: [0, 1], label: '•' },
                { id: 'br', at: [1, 1], label: '•' },
              ]}
              arrows={[
                { from: 'tl', to: 'tr' },
                { from: 'tl', to: 'bl' },
                { from: 'tr', to: 'br' },
                { from: 'bl', to: 'br' },
              ]}
            />
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.2.8.2)</div>
        </div>
        <p>
          Here the “obvious” morphisms are again omitted: the identity morphisms, and the
          morphism from the upper left to the lower right. Similarly,
        </p>
        <MD>{String.raw`\cdots \longrightarrow \bullet \longrightarrow \bullet \longrightarrow \bullet`}</MD>
        <p>
          depicts a partially ordered set, where again, only the “generating morphisms” are
          depicted.
        </p>
      </Example>

      <Expand kind="widget" title="A poset, drawn as a category">
        <p>
          The trick of §1.2.8 is that a category need not be “sets with structure” at all: the
          objects can be bare elements and the morphisms mere assertions that{' '}
          <M>{String.raw`x \ge y`}</M>. Everything that makes a category a category is then
          supplied by the order axioms. Crank up the number of objects and reveal every arrow
          to see how much a “generating morphisms” picture is hiding.
        </p>
        <PosetAsCategoryWidget />
      </Expand>

      <Example
        num="1.2.9"
        title="the category of subsets of a set, and the category of open subsets of a topological space"
      >
        <p>
          If <M>{String.raw`X`}</M> is a set, then the subsets form a partially ordered set,
          where the order is given by inclusion. Informally, if{' '}
          <M>{String.raw`U \subset V`}</M>, then we have exactly one morphism{' '}
          <M>{String.raw`U \to V`}</M> in the category (and otherwise none). Similarly, if{' '}
          <M>{String.raw`X`}</M> is a topological space, then the{' '}
          <C id="open-set">open sets</C> form a partially ordered set, where the order is given
          by inclusion.
        </p>
      </Example>

      <Definition num="1.2.10">
        <p>
          A <strong><C id="subcategory">subcategory</C></strong>{' '}
          <M>{String.raw`\mathcal{A}`}</M> of a category <M>{String.raw`\mathcal{B}`}</M> has
          as its objects some of the objects of <M>{String.raw`\mathcal{B}`}</M>, and some of
          the morphisms, such that the morphisms of <M>{String.raw`\mathcal{A}`}</M> include
          the identity morphisms of the objects of <M>{String.raw`\mathcal{A}`}</M>, and are
          closed under composition. (For example, (1.2.8.1) is in an obvious way a subcategory
          of (1.2.8.2). Also, we have an obvious “inclusion functor”{' '}
          <M>{String.raw`i \colon \mathcal{A} \to \mathcal{B}`}</M>.)
        </p>
      </Definition>

      <p id="n1.2.11"><strong>1.2.11.</strong> <em>Functors.</em></p>

      <p>
        A <strong>covariant <C id="functor">functor</C></strong> <M>{String.raw`F`}</M> from a
        category <M>{String.raw`\mathcal{A}`}</M> to a category{' '}
        <M>{String.raw`\mathcal{B}`}</M>, denoted{' '}
        <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M>, is the following data. It is
        a map of objects{' '}
        <M>{String.raw`F \colon \operatorname{obj}(\mathcal{A}) \to \operatorname{obj}(\mathcal{B})`}</M>,
        and for each <M>{String.raw`A_1`}</M>, <M>{String.raw`A_2 \in \mathcal{A}`}</M>, and
        morphism <M>{String.raw`m \colon A_1 \to A_2`}</M>, a morphism{' '}
        <M>{String.raw`F(m) \colon F(A_1) \to F(A_2)`}</M> in <M>{String.raw`\mathcal{B}`}</M>.
        We require that <M>{String.raw`F`}</M> preserves identity morphisms (for{' '}
        <M>{String.raw`A \in \mathcal{A}`}</M>,{' '}
        <M>{String.raw`F(\id_A) = \id_{F(A)}`}</M>), and that <M>{String.raw`F`}</M> preserves
        composition (<M>{String.raw`F(m_2 \circ m_1) = F(m_2) \circ F(m_1)`}</M>). (You may
        wish to verify that covariant functors send isomorphisms to isomorphisms.) A trivial
        example is the identity functor{' '}
        <M>{String.raw`\id \colon \mathcal{A} \to \mathcal{A}`}</M>, whose definition you can
        guess. Here are some less trivial examples.
      </p>

      <Example num="1.2.12" title="a forgetful functor">
        <p>
          Consider the functor from the category of vector spaces (over a field{' '}
          <M>{String.raw`k`}</M>) <M>{String.raw`\mathit{Vec}_k`}</M> to{' '}
          <M>{String.raw`\mathit{Sets}`}</M>, that associates to each vector space its
          underlying set. The functor sends a linear transformation to its underlying map of
          sets. This is an example of a <strong><C id="forgetful-functor">forgetful
          functor</C></strong>, where some additional structure is forgotten. Another example
          of a forgetful functor is{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Ab}`}</M> from{' '}
          <M>{String.raw`A`}</M>-modules to abelian groups, remembering only the abelian group
          structure of the <M>{String.raw`A`}</M>-module.
        </p>
      </Example>

      <p id="n1.2.13"><strong>1.2.13.</strong> <em>Topological examples.</em></p>

      <p>
        Examples of covariant functors include the fundamental group functor{' '}
        <M>{String.raw`\pi_1`}</M>, which sends a topological space <M>{String.raw`X`}</M> with
        choice of a point <M>{String.raw`x_0 \in X`}</M> to a group{' '}
        <M>{String.raw`\pi_1(X, x_0)`}</M> (what are the objects and morphisms of the source
        category?), and the <M>{String.raw`i`}</M>th <C id="homology">homology</C> functor{' '}
        <M>{String.raw`\mathit{Top} \to \mathit{Ab}`}</M>, which sends a topological space{' '}
        <M>{String.raw`X`}</M> to its <M>{String.raw`i`}</M>th homology group{' '}
        <M>{String.raw`H_i(X, \Z)`}</M>. The covariance corresponds to the fact that a
        (continuous) morphism of pointed topological spaces{' '}
        <M>{String.raw`\phi \colon X \to Y`}</M> with{' '}
        <M>{String.raw`\phi(x_0) = y_0`}</M> induces a map of fundamental groups{' '}
        <M>{String.raw`\pi_1(X, x_0) \to \pi_1(Y, y_0)`}</M>, and similarly for homology
        groups.
      </p>

      <Example num="1.2.14">
        <p>
          Suppose <M>{String.raw`A`}</M> is an object in a category{' '}
          <M>{String.raw`\mathcal{C}`}</M>. Then there is a functor{' '}
          <M>{String.raw`h^A \colon \mathcal{C} \to \mathit{Sets}`}</M> sending{' '}
          <M>{String.raw`B \in \mathcal{C}`}</M> to{' '}
          <M>{String.raw`\operatorname{Mor}(A, B)`}</M>, and sending{' '}
          <M>{String.raw`f \colon B_1 \to B_2`}</M> to{' '}
          <M>{String.raw`\operatorname{Mor}(A, B_1) \to \operatorname{Mor}(A, B_2)`}</M>{' '}
          described by
        </p>
        <MD>{String.raw`[g \colon A \to B_1] \mapsto [f \circ g \colon A \to B_1 \to B_2].`}</MD>
        <p>
          This seemingly silly functor ends up surprisingly being an important concept.
        </p>
      </Example>

      <Definition num="1.2.15">
        <p>
          If <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> and{' '}
          <M>{String.raw`G \colon \mathcal{B} \to \mathcal{C}`}</M> are covariant functors,
          then we define a functor{' '}
          <M>{String.raw`G \circ F \colon \mathcal{A} \to \mathcal{C}`}</M> (the{' '}
          <strong>composition</strong> of <M>{String.raw`G`}</M> and <M>{String.raw`F`}</M>) in
          the obvious way. Composition of functors is associative in an evident sense.
        </p>
        <p>
          A covariant functor <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> is{' '}
          <strong>faithful</strong> if for all <M>{String.raw`A, A' \in \mathcal{A}`}</M>, the
          map{' '}
          <M>{String.raw`\operatorname{Mor}_{\mathcal{A}}(A, A') \to \operatorname{Mor}_{\mathcal{B}}(F(A), F(A'))`}</M>{' '}
          is injective, and <strong>full</strong> if it is surjective. A functor that is full
          and faithful is <strong><C id="fully-faithful-functor">fully faithful</C></strong>. A
          subcategory <M>{String.raw`i \colon \mathcal{A} \to \mathcal{B}`}</M> is a{' '}
          <strong>full subcategory</strong> if <M>{String.raw`i`}</M> is full. (Inclusions are
          always faithful, so there is no need for the phrase “faithful subcategory”.) Thus a
          subcategory <M>{String.raw`\mathcal{A}'`}</M> of <M>{String.raw`\mathcal{A}`}</M> is
          full if and only if for all{' '}
          <M>{String.raw`A, B \in \operatorname{obj}(\mathcal{A}')`}</M>,{' '}
          <M>{String.raw`\operatorname{Mor}_{\mathcal{A}'}(A, B) = \operatorname{Mor}_{\mathcal{A}}(A, B)`}</M>.
          For example, the forgetful functor{' '}
          <M>{String.raw`\mathit{Vec}_k \to \mathit{Sets}`}</M> is faithful, but not full; and
          if <M>{String.raw`A`}</M> is a ring, the category of finitely generated{' '}
          <M>{String.raw`A`}</M>-modules is a full subcategory of the category{' '}
          <M>{String.raw`\mathit{Mod}_A`}</M> of <M>{String.raw`A`}</M>-modules.
        </p>
      </Definition>

      <Definition num="1.2.16">
        <p>
          A <strong>contravariant functor</strong> is defined in the same way as a covariant
          functor, except the arrows switch directions: in the above language,{' '}
          <M>{String.raw`F(A_1 \to A_2)`}</M> is now an arrow from <M>{String.raw`F(A_2)`}</M>{' '}
          to <M>{String.raw`F(A_1)`}</M>. (Thus{' '}
          <M>{String.raw`F(m_2 \circ m_1) = F(m_1) \circ F(m_2)`}</M>, not{' '}
          <M>{String.raw`F(m_2) \circ F(m_1)`}</M>.)
        </p>
      </Definition>

      <p>
        It is wise to state whether a functor is covariant or contravariant, unless the context
        makes it very clear. If it is not stated (and the context does not make it clear), the
        functor is often assumed to be covariant.
      </p>

      <p>
        (Sometimes people describe a contravariant functor{' '}
        <M>{String.raw`\mathcal{C} \to \mathcal{D}`}</M> as a covariant functor{' '}
        <M>{String.raw`\mathcal{C}^{\mathrm{opp}} \to \mathcal{D}`}</M>, where{' '}
        <M>{String.raw`\mathcal{C}^{\mathrm{opp}}`}</M> is the same category as{' '}
        <M>{String.raw`\mathcal{C}`}</M> except that the arrows go in the opposite direction.
        Here <M>{String.raw`\mathcal{C}^{\mathrm{opp}}`}</M> is said to be the{' '}
        <strong><C id="opposite-category">opposite category</C></strong> to{' '}
        <M>{String.raw`\mathcal{C}`}</M>.) One can define fullness, etc. for contravariant
        functors, and you should do so.
      </p>

      <Expand kind="widget" title="Watch the arrows turn around">
        <p>
          Variance is the only real choice in the definition of a functor, and it is decided by
          one question: does your construction push forward along a map, or pull back along it?
          Functions, duals, and cohomology all pull back; points, homology and fundamental
          groups push forward.
        </p>
        <VarianceWidget />
      </Expand>

      <p id="n1.2.17"><strong>1.2.17.</strong> <em>Linear algebra example.</em></p>

      <p>
        If <M>{String.raw`\mathit{Vec}_k`}</M> is the category of{' '}
        <M>{String.raw`k`}</M>-vector spaces (introduced in Example 1.2.3), then taking{' '}
        <C id="dual-vector-space">duals</C> gives a contravariant functor{' '}
        <M>{String.raw`(\cdot)^\vee \colon \mathit{Vec}_k \to \mathit{Vec}_k`}</M>. Indeed, to
        each linear transformation <M>{String.raw`f \colon V \to W`}</M>, we have a dual
        transformation <M>{String.raw`f^\vee \colon W^\vee \to V^\vee`}</M>, and{' '}
        <M>{String.raw`(f \circ g)^\vee = g^\vee \circ f^\vee`}</M>.
      </p>

      <p id="n1.2.18">
        <strong>1.2.18.</strong>{' '}
        <em>Topological example (cf. Example 1.2.13) for those who have seen cohomology.</em>{' '}
        The <M>{String.raw`i`}</M>th <C id="cohomology">cohomology</C> functor{' '}
        <M>{String.raw`H^i(\cdot, \Z) \colon \mathit{Top} \to \mathit{Ab}`}</M> is a
        contravariant functor.
      </p>

      <Example num="1.2.19">
        <p>
          There is a contravariant functor{' '}
          <M>{String.raw`\mathit{Top} \to \mathit{Rings}`}</M> taking a topological space{' '}
          <M>{String.raw`X`}</M> to the ring of real-valued continuous functions on{' '}
          <M>{String.raw`X`}</M>. A morphism of topological spaces{' '}
          <M>{String.raw`X \to Y`}</M> (a continuous map) induces the{' '}
          <C id="pullback-of-functions">pullback map</C> from functions on{' '}
          <M>{String.raw`Y`}</M> to functions on <M>{String.raw`X`}</M>.
        </p>
      </Example>

      <Example num="1.2.20" title="the functor of points, cf. Example 1.2.14">
        <p>
          Suppose <M>{String.raw`A`}</M> is an object of a category{' '}
          <M>{String.raw`\mathcal{C}`}</M>. Then there is a contravariant functor{' '}
          <M>{String.raw`h_A \colon \mathcal{C} \to \mathit{Sets}`}</M> sending{' '}
          <M>{String.raw`B \in \mathcal{C}`}</M> to{' '}
          <M>{String.raw`\operatorname{Mor}(B, A)`}</M>, and sending the morphism{' '}
          <M>{String.raw`f \colon B_1 \to B_2`}</M> to the morphism{' '}
          <M>{String.raw`\operatorname{Mor}(B_2, A) \to \operatorname{Mor}(B_1, A)`}</M> via
        </p>
        <MD>{String.raw`[g \colon B_2 \to A] \mapsto [g \circ f \colon B_1 \to B_2 \to A].`}</MD>
        <p>
          This example initially looks weird and different, but Examples 1.2.17 and 1.2.19 may
          be interpreted as special cases; do you see how? What is <M>{String.raw`A`}</M> in
          each case? This functor might reasonably be called the functor of maps (to{' '}
          <M>{String.raw`A`}</M>), but is actually known as the{' '}
          <strong><C id="functor-of-points">functor of points</C></strong>. We will meet this
          functor again in <Ref to="/ch01#n1.3.10">§1.3.10</Ref> and (in the category of
          schemes) in Definition 6.3.9.
        </p>
      </Example>

      <p id="n1.2.21">
        <strong>1.2.21.</strong>{' '}
        <em>
          ⋆<C id="natural-transformation">Natural transformations</C> (and natural
          isomorphisms) of covariant functors, and equivalences of categories.
        </em>
      </p>

      <p>
        (This notion won’t come up in an essential way until at least Chapter 6, so you
        shouldn’t read this section until then.) Suppose <M>{String.raw`F`}</M> and{' '}
        <M>{String.raw`G`}</M> are two covariant functors from <M>{String.raw`\mathcal{A}`}</M>{' '}
        to <M>{String.raw`\mathcal{B}`}</M>. A <strong>natural transformation of covariant
        functors</strong> <M>{String.raw`F \to G`}</M> is the data of a morphism{' '}
        <M>{String.raw`m_A \colon F(A) \to G(A)`}</M> for each{' '}
        <M>{String.raw`A \in \mathcal{A}`}</M> such that for each{' '}
        <M>{String.raw`f \colon A \to A'`}</M> in <M>{String.raw`\mathcal{A}`}</M>, the diagram
      </p>

      <MD>{String.raw`\begin{array}{ccc}
F(A) & \xrightarrow{\;F(f)\;} & F(A') \\
{\scriptstyle m_A}\big\downarrow & & \big\downarrow{\scriptstyle m_{A'}} \\
G(A) & \xrightarrow[\;G(f)\;]{} & G(A')
\end{array}`}</MD>

      <p>
        commutes. A <strong>natural isomorphism of functors</strong> is a natural
        transformation such that each <M>{String.raw`m_A`}</M> is an isomorphism. (We make
        analogous definitions when <M>{String.raw`F`}</M> and <M>{String.raw`G`}</M> are both
        contravariant.)
      </p>

      <p>
        The data of functors{' '}
        <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> and{' '}
        <M>{String.raw`F' \colon \mathcal{B} \to \mathcal{A}`}</M> such that{' '}
        <M>{String.raw`F \circ F'`}</M> is naturally isomorphic to the identity functor{' '}
        <M>{String.raw`\id_{\mathcal{B}}`}</M> on <M>{String.raw`\mathcal{B}`}</M> and{' '}
        <M>{String.raw`F' \circ F`}</M> is naturally isomorphic to{' '}
        <M>{String.raw`\id_{\mathcal{A}}`}</M> is said to be an{' '}
        <strong><C id="equivalence-of-categories">equivalence of categories</C></strong>.
        “Equivalence of categories” is an equivalence relation on categories. The right notion
        of when two categories are “essentially the same” is not isomorphism (a functor giving
        bijections of objects and morphisms) but equivalence. Exercises 1.2.C and 1.2.D might
        give you some vague sense of this. Later exercises (for example, that “rings” and
        “affine schemes” are essentially the same, once arrows are reversed, Exercise 6.3.D)
        may help too.
      </p>

      <p>
        Two examples might make this strange concept more comprehensible. The double dual of a
        finite-dimensional vector space <M>{String.raw`V`}</M> is not <M>{String.raw`V`}</M>,
        but we learn early to say that it is canonically isomorphic to <M>{String.raw`V`}</M>.
        We can make that precise as follows. Let <M>{String.raw`\mathit{f.d.Vec}_k`}</M> be the
        category of finite-dimensional vector spaces over <M>{String.raw`k`}</M>. Note that
        this category contains oodles of vector spaces of each dimension.
      </p>

      <Exercise num="1.2.C">
        <p>
          Let{' '}
          <M>{String.raw`(\cdot)^{\vee\vee} \colon \mathit{f.d.Vec}_k \to \mathit{f.d.Vec}_k`}</M>{' '}
          be the double dual functor from the category of finite-dimensional vector spaces over{' '}
          <M>{String.raw`k`}</M> to itself. Show that <M>{String.raw`(\cdot)^{\vee\vee}`}</M>{' '}
          is naturally isomorphic to the identity functor on{' '}
          <M>{String.raw`\mathit{f.d.Vec}_k`}</M>. (Without the finite-dimensionality
          hypothesis, we only get a natural transformation of functors from{' '}
          <M>{String.raw`\id`}</M> to <M>{String.raw`(\cdot)^{\vee\vee}`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Why the double dual is canonical and the single dual is not">
        <p>
          “Natural” has a precise meaning, and this is the example that fixes it: a family of
          maps, one for each object, that commutes with every morphism. Toggle the
          basis-dependent map below and watch the square fail to commute.
        </p>
        <DoubleDualWidget />
      </Expand>

      <p>
        Let <M>{String.raw`\mathcal{V}`}</M> be the category whose objects are the{' '}
        <M>{String.raw`k`}</M>-vector spaces <M>{String.raw`k^n`}</M> for each{' '}
        <M>{String.raw`n \ge 0`}</M> (there is one vector space for each{' '}
        <M>{String.raw`n`}</M>), and whose morphisms are linear transformations. The objects of{' '}
        <M>{String.raw`\mathcal{V}`}</M> can be thought of as vector spaces with bases, and the
        morphisms as matrices. There is an obvious functor{' '}
        <M>{String.raw`\mathcal{V} \to \mathit{f.d.Vec}_k`}</M>, as each{' '}
        <M>{String.raw`k^n`}</M> is a finite-dimensional vector space.
      </p>

      <Exercise num="1.2.D">
        <p>
          Show that <M>{String.raw`\mathcal{V} \to \mathit{f.d.Vec}_k`}</M> gives an equivalence
          of categories, by describing an “inverse” functor. (Recall that we are being cavalier
          about set-theoretic assumptions, see{' '}
          <Ref to="/preface#n0.3.1">Caution 0.3.1</Ref>, so feel free to simultaneously choose
          bases for each vector space in <M>{String.raw`\mathit{f.d.Vec}_k`}</M>. To make this
          precise, you will need to use Gödel-Bernays set theory or else replace{' '}
          <M>{String.raw`\mathit{f.d.Vec}_k`}</M> with a very similar small category, but we
          won’t worry about this.)
        </p>
      </Exercise>

      <Aside num="1.2.22" star={2} title="for experts">
        <p>
          Your argument for Exercise 1.2.D will show that (modulo set-theoretic issues) this
          definition of equivalence of categories is the same as another one commonly given: a
          covariant functor <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> is an
          equivalence of categories if it is fully faithful and every object of{' '}
          <M>{String.raw`\mathcal{B}`}</M> is isomorphic to an object of the form{' '}
          <M>{String.raw`F(A)`}</M> for some <M>{String.raw`A \in \mathcal{A}`}</M> (
          <M>{String.raw`F`}</M> is <strong>essentially surjective</strong>, a term we will not
          need). Indeed, one can show that such a functor has a{' '}
          <strong>quasiinverse</strong> (another term we will not use later), i.e., a functor{' '}
          <M>{String.raw`G \colon \mathcal{B} \to \mathcal{A}`}</M> (necessarily also an
          equivalence and unique up to unique isomorphism) for which{' '}
          <M>{String.raw`G \circ F \cong \id_{\mathcal{A}}`}</M> and{' '}
          <M>{String.raw`F \circ G \cong \id_{\mathcal{B}}`}</M>, and conversely, any functor
          that has a quasiinverse is an equivalence.
        </p>
      </Aside>
    </Section>
  )
}
