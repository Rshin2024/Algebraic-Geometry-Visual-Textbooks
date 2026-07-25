import { useState, type ReactNode } from 'react'
import {
  M, MD, Section, C, Expand, Ref, Cite, Exercise, Definition,
  WidgetFrame, Row, Choice, Slider, Stepper, Toggle, Readout, Diagram, Plot, Dot, Seg, Note,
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

/* ------------------------------------------------------------------ widgets */

/**
 * The p-adics as a limit: a compatible family of residues, one per level, and
 * what happens when you truncate.
 */
function PadicLimitWidget() {
  const [p, setP] = useState(5)
  const [levels, setLevels] = useState(4)
  const [digits, setDigits] = useState([2, 3, 2, 0, 1, 4])

  const partial = (k: number) =>
    digits.slice(0, k + 1).reduce((s, d, i) => s + d * p ** i, 0)

  return (
    <WidgetFrame
      title="ℤ_p as a limit of ℤ/pⁿ"
      onReset={() => { setP(5); setLevels(4); setDigits([2, 3, 2, 0, 1, 4]) }}
      caption={
        <>
          An element of a limit is a <em>compatible family</em>: one residue at each level, each
          one reducing to the previous. That is exactly Exercise 1.4.B. Change a low-order
          digit and every level moves; change a high-order digit and only the deep levels
          notice — the tower never finishes, which is why{' '}
          <M>{String.raw`\Z_p`}</M> is bigger than <M>{String.raw`\Z`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={String(p)}
          onChange={(v) => setP(Number(v))}
          options={[2, 3, 5, 7].map((q) => ({ value: String(q), label: `p = ${q}` }))}
        />
        <Stepper label="levels shown" value={levels} onChange={setLevels} min={1} max={6} />
      </Row>
      <Row>
        {digits.slice(0, levels).map((d, i) => (
          <Slider
            key={i}
            label={<M>{String.raw`a_{${i}}`}</M>}
            value={d}
            onChange={(v) => setDigits((ds) => ds.map((x, j) => (j === i ? Math.min(v, p - 1) : x)))}
            min={0}
            max={p - 1}
          />
        ))}
      </Row>
      <div className="mt-2 space-y-1 font-mono text-[12.5px] text-stone-800">
        {Array.from({ length: levels }, (_, k) => levels - 1 - k).map((k) => (
          <div key={k}>
            ℤ/{p}<sup>{k + 1}</sup> : {partial(k) % p ** (k + 1)}
            <span className="ml-2 text-stone-500">
              = {digits.slice(0, k + 1).map((d, i) => (i === 0 ? `${d}` : `${d}·${p}^${i}`)).join(' + ')}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Each line reduces to the one below it: that compatibility <em>is</em> the limit
        condition <M>{String.raw`F(m)(a_j) = a_k`}</M>.
      </p>
    </WidgetFrame>
  )
}

/**
 * A filtered colimit: 5^{-i}ℤ, and the fact that every element of the colimit
 * already lives at some finite stage.
 */
function FilteredColimitWidget() {
  const [stage, setStage] = useState(3)
  const [num, setNum] = useState(17)
  const [den, setDen] = useState(3) // exponent of 5 in denominator
  const visible = den <= stage
  return (
    <WidgetFrame
      title="5^{−∞}ℤ as a colimit"
      onReset={() => { setStage(3); setNum(17); setDen(3) }}
      caption={
        <>
          An element of a colimit “has a representative that is” an element of a{' '}
          <em>single</em> object of the diagram — but you cannot say in advance which one.{' '}
          <M>{String.raw`17/125`}</M> lives in <M>{String.raw`5^{-3}\Z`}</M> (or{' '}
          <M>{String.raw`5^{-4}\Z`}</M>, or later ones), but not{' '}
          <M>{String.raw`5^{-2}\Z`}</M>. Slide the stage up until your fraction appears.
        </>
      }
    >
      <Row>
        <Slider label="stage i" value={stage} onChange={setStage} min={0} max={6} />
        <Slider label="numerator" value={num} onChange={setNum} min={1} max={30} />
        <Slider label="5^k in denominator, k =" value={den} onChange={setDen} min={0} max={6} />
        <Readout label="in 5^{−i}ℤ?" value={visible ? 'yes' : 'not yet'} />
      </Row>
      <Plot xDomain={[-0.5, 6.5]} yDomain={[-1, 1.6]} height={150}>
        {Array.from({ length: 7 }, (_, i) => i).slice(0, 6).map((i) => (
          <Seg key={i} from={[i, 0]} to={[i + 1, 0]} arrow stroke="#7c3aed" />
        ))}
        {Array.from({ length: 7 }, (_, i) => i).map((i) => (
          <Dot
            key={i}
            x={i}
            y={0}
            r={i <= stage ? 5 : 3.5}
            fill={i <= stage ? '#1c1917' : '#d6d3d1'}
            label={`5⁻${i}ℤ`}
            labelDx={-12}
            labelDy={18}
          />
        ))}
        <Note x={den} y={0.7} anchor="middle" fill={visible ? '#0f766e' : '#be123c'}>
          {`${num}/5^${den}`}
        </Note>
      </Plot>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {visible
          ? `${num}/5^${den} is already an element of the object at stage ${den} ≤ ${stage}.`
          : `${num}/5^${den} is not yet in any object up to stage ${stage} — push the stage further along the diagram.`}
      </p>
    </WidgetFrame>
  )
}

/** Filtered or not: the condition that makes ∼ an equivalence relation. */
function FilteredConditionWidget() {
  const [filtered, setFiltered] = useState(true)
  return (
    <WidgetFrame
      title="Why “filtered” is exactly what is needed"
      onReset={() => setFiltered(true)}
      caption={
        <>
          To glue <M>{String.raw`a_i \in A_i`}</M> and <M>{String.raw`a_j \in A_j`}</M> you
          need somewhere downstream to compare them. If every pair of objects has a common
          target, <M>{String.raw`\sim`}</M> is transitive and the naive description of the
          colimit works. Without it, <M>{String.raw`a_i \sim a_j`}</M> and{' '}
          <M>{String.raw`a_j \sim a_l`}</M> need not give{' '}
          <M>{String.raw`a_i \sim a_l`}</M>, and you must fall back on Exercise 1.4.G.
        </>
      }
    >
      <Row>
        <Toggle label="index category is filtered" value={filtered} onChange={setFiltered} />
        <Readout label="∼ transitive?" value={filtered ? 'yes' : 'not necessarily'} />
      </Row>
      <Diagram
        nodes={filtered
          ? [
              { id: 'i', at: [0, 0], label: 'A_i' },
              { id: 'j', at: [1, 0], label: 'A_j' },
              { id: 'l', at: [2, 0], label: 'A_l' },
              { id: 'k', at: [1, 1], label: 'A_k' },
              { id: 'm', at: [1, 2], label: 'A_m' },
            ]
          : [
              { id: 'i', at: [0, 0], label: 'A_i' },
              { id: 'j', at: [1, 0], label: 'A_j' },
              { id: 'l', at: [2, 0], label: 'A_l' },
              { id: 'k', at: [0, 1], label: 'A_k' },
              { id: 'k2', at: [2, 1], label: 'A_{k′}' },
            ]}
        arrows={filtered
          ? [
              { from: 'i', to: 'k' },
              { from: 'j', to: 'k' },
              { from: 'l', to: 'k' },
              { from: 'k', to: 'm' },
            ]
          : [
              { from: 'i', to: 'k' },
              { from: 'j', to: 'k' },
              { from: 'j', to: 'k2' },
              { from: 'l', to: 'k2' },
            ]}
      />
      <p className="mt-1 text-[12.5px] text-stone-600">
        {filtered
          ? 'Everything can be pushed into a single later object, so identifications compose.'
          : 'A_i and A_j agree in A_k, and A_j and A_l agree in A_{k′}, but there is nowhere to compare A_i with A_l.'}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S14() {
  return (
    <Section num="1.4" title="Limits and colimits">
      <p>
        <C id="limit">Limits</C> and <C id="colimit">colimits</C> are two important definitions
        determined by universal properties. They generalize a number of familiar constructions.
        I will give the definition first, and then show you why it is familiar. For example,
        fractions will be motivating examples of colimits (Exercise 1.4.C(a)), and the{' '}
        <M>{String.raw`p`}</M>-adic integers (Example 1.4.3) will be motivating examples of
        limits.
      </p>

      <p id="n1.4.1"><strong>1.4.1.</strong> <em>Limits.</em></p>

      <p>
        We say that a category is a <strong><C id="small-category">small category</C></strong>{' '}
        if the objects and the morphisms are sets. (This is a technical condition intended only
        for experts.) Suppose <M>{String.raw`\mathcal{I}`}</M> is any small category, and{' '}
        <M>{String.raw`\mathcal{C}`}</M> is any category. Then a functor{' '}
        <M>{String.raw`F \colon \mathcal{I} \to \mathcal{C}`}</M> (i.e., with an object{' '}
        <M>{String.raw`A_i \in \mathcal{C}`}</M> for each element{' '}
        <M>{String.raw`i \in \mathcal{I}`}</M>, and appropriate commuting morphisms dictated by{' '}
        <M>{String.raw`\mathcal{I}`}</M>) is said to be a <strong>diagram</strong> indexed by{' '}
        <M>{String.raw`\mathcal{I}`}</M>. We call <M>{String.raw`\mathcal{I}`}</M> an{' '}
        <strong>index category</strong>. Our index categories will usually be partially ordered
        sets (Example 1.2.8), in which in particular there is at most one morphism between any
        two objects. (But other examples are sometimes useful.) For example, if{' '}
        <M>{String.raw`\square`}</M> is the category
      </p>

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

      <p>
        and <M>{String.raw`\mathcal{A}`}</M> is a category, then a functor{' '}
        <M>{String.raw`\square \to \mathcal{A}`}</M> is precisely the data of a commuting square
        in <M>{String.raw`\mathcal{A}`}</M>.
      </p>

      <p>
        Then the <strong>limit</strong> of the diagram is an object{' '}
        <M>{String.raw`\varprojlim_{\mathcal{I}} A_i`}</M> of <M>{String.raw`\mathcal{C}`}</M>{' '}
        along with morphisms{' '}
        <M>{String.raw`f_j \colon \varprojlim_{\mathcal{I}} A_i \to A_j`}</M> for each{' '}
        <M>{String.raw`j \in \mathcal{I}`}</M>, such that if{' '}
        <M>{String.raw`m \colon j \to k`}</M> is a morphism in{' '}
        <M>{String.raw`\mathcal{I}`}</M>, then
      </p>

      <Tagged tag="1.4.1.1">
        <MD>{String.raw`\begin{array}{ccc}
\varprojlim_{\mathcal{I}} A_i & & \\
{\scriptstyle f_j}\big\downarrow & \searrow{\scriptstyle f_k} & \\
A_j & \xrightarrow{\;F(m)\;} & A_k
\end{array}`}</MD>
      </Tagged>

      <p>
        commutes, and this object and maps to each <M>{String.raw`A_i`}</M> are universal
        (final) with respect to this property. More precisely, given any other object{' '}
        <M>{String.raw`W`}</M> along with maps <M>{String.raw`g_i \colon W \to A_i`}</M>{' '}
        commuting with the <M>{String.raw`F(m)`}</M> (if{' '}
        <M>{String.raw`m \colon j \to k`}</M> is a morphism in{' '}
        <M>{String.raw`\mathcal{I}`}</M>, then{' '}
        <M>{String.raw`g_k = F(m) \circ g_j`}</M>), then there is a unique map
      </p>

      <MD>{String.raw`g \colon W \to \varprojlim_{\mathcal{I}} A_i`}</MD>

      <p>
        so that <M>{String.raw`g_i = f_i \circ g`}</M> for all <M>{String.raw`i`}</M>. (In some
        cases, the limit is sometimes called the <strong>inverse limit</strong> or{' '}
        <strong>projective limit</strong>. We won’t use this language.) By the usual universal
        property argument, if the limit exists, it is unique up to unique isomorphism.
      </p>

      <p id="n1.4.2"><strong>1.4.2.</strong> <em>Examples: products.</em> For example, if{' '}
        <M>{String.raw`\mathcal{I}`}</M> is the partially ordered set</p>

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

      <p>we obtain the fibered product.</p>

      <p>If <M>{String.raw`\mathcal{I}`}</M> is</p>

      <MD>{String.raw`\begin{array}{c} \bullet \\[2pt] \bullet \end{array}`}</MD>

      <p>we obtain the product.</p>

      <p>
        If <M>{String.raw`\mathcal{I}`}</M> is a set (i.e., the only morphisms are the identity
        maps), then the limit is called the <strong>product</strong> of the{' '}
        <M>{String.raw`A_i`}</M>, and is denoted <M>{String.raw`\prod_i A_i`}</M>. The special
        case where <M>{String.raw`\mathcal{I}`}</M> has two elements is the example of the
        previous paragraph.
      </p>

      <Exercise num="1.4.A" title="reality check">
        <p>
          Suppose that the partially ordered set <M>{String.raw`\mathcal{I}`}</M> has an initial
          object <M>{String.raw`e`}</M>. Show that the limit of any diagram indexed by{' '}
          <M>{String.raw`\mathcal{I}`}</M> exists.
        </p>
      </Exercise>

      <p id="n1.4.3">
        <strong>1.4.3.</strong> <em>Example: the <C id="p-adic-integers">p-adic
        integers</C>.</em> For a prime number <M>{String.raw`p`}</M>, the{' '}
        <strong><M>{String.raw`p`}</M>-adic integers</strong> (or more informally,{' '}
        <strong><M>{String.raw`p`}</M>-adics</strong>), <M>{String.raw`\Z_p`}</M>, are often
        described informally (and somewhat unnaturally) as being of the form{' '}
        <M>{String.raw`\Z_p = a_0 + a_1 p + a_2 p^2 + \cdots`}</M> (where{' '}
        <M>{String.raw`0 \le a_i < p`}</M>). They are an example of a limit in the category of
        rings:
      </p>

      <Diagram
        nodes={[
          { id: 'Zp', at: [0, 0], label: 'ℤ_p' },
          { id: 'dots', at: [0, 1], label: '⋯' },
          { id: 'A3', at: [1, 1], label: 'ℤ/p³' },
          { id: 'A2', at: [2, 1], label: 'ℤ/p²' },
          { id: 'A1', at: [3, 1], label: 'ℤ/p' },
        ]}
        arrows={[
          { from: 'Zp', to: 'A3' },
          { from: 'Zp', to: 'A2' },
          { from: 'Zp', to: 'A1' },
          { from: 'dots', to: 'A3' },
          { from: 'A3', to: 'A2' },
          { from: 'A2', to: 'A1' },
        ]}
      />

      <p>
        (Warning: <M>{String.raw`\Z_p`}</M> is sometimes is used to denote the integers modulo{' '}
        <M>{String.raw`p`}</M>, but <M>{String.raw`\Z/(p)`}</M> or{' '}
        <M>{String.raw`\Z/p\Z`}</M> is better to use for this, to avoid confusion. Worse: by{' '}
        <Ref to="/ch01#n1.3.3">§1.3.3</Ref>, <M>{String.raw`\Z_p`}</M> also denotes those
        rationals whose denominators are a power of <M>{String.raw`p`}</M>. Hopefully the
        meaning of <M>{String.raw`\Z_p`}</M> will be clear from the context.) The{' '}
        <M>{String.raw`p`}</M>-adic integers are an example of a{' '}
        <C id="completion">completion</C>, the topic of Chapter 29.
      </p>

      <p>
        Limits do not always exist for any index category <M>{String.raw`\mathcal{I}`}</M>.
        However, you can often easily check that limits exist if the objects of your category
        can be interpreted as sets with additional structure, and arbitrary products exist
        (respecting the set-like structure).
      </p>

      <Exercise num="1.4.B" title="important">
        <p>Show that in the category <M>{String.raw`\mathit{Sets}`}</M>,</p>
        <MD>{String.raw`\left\{ (a_i)_{i \in \mathcal{I}} \in \prod_i A_i \; : \; F(m)(a_j) = a_k \text{ for all } m \in \operatorname{Mor}_{\mathcal{I}}(j, k) \in \operatorname{Mor}(\mathcal{I}) \right\},`}</MD>
        <p>
          along with the obvious projection maps to each <M>{String.raw`A_i`}</M>, is the limit{' '}
          <M>{String.raw`\varprojlim_{\mathcal{I}} A_i`}</M>.
        </p>
      </Exercise>

      <p>
        This clearly also works in the category <M>{String.raw`\mathit{Mod}_A`}</M> of{' '}
        <M>{String.raw`A`}</M>-modules (in particular <M>{String.raw`\mathit{Vec}_k`}</M> and{' '}
        <M>{String.raw`\mathit{Ab}`}</M>), as well as <M>{String.raw`\mathit{Rings}`}</M>.
      </p>

      <p>
        From this point of view,{' '}
        <M>{String.raw`2 + 3p + 2p^2 + \cdots \in \Z_p`}</M> can be understood as the sequence{' '}
        <M>{String.raw`(2, 2 + 3p, 2 + 3p + 2p^2, \ldots)`}</M>.
      </p>

      <Expand kind="widget" title="Build an element of a limit by hand">
        <p>
          An element of a limit is a family of elements, one in each object of the diagram,
          compatible with every arrow. The <M>{String.raw`p`}</M>-adics are the cleanest place
          to feel this: the tower of rings <M>{String.raw`\Z/p^n`}</M> never terminates, and a
          consistent choice all the way up is a genuinely new number.
        </p>
        <PadicLimitWidget />
      </Expand>

      <p id="n1.4.4">
        <strong>1.4.4.</strong> <em>Colimits.</em> More immediately relevant for us will be the
        dual (arrow-reversed version) of the notion of limit (or inverse limit). We just flip
        the arrows <M>{String.raw`f_i`}</M> in (1.4.1.1), and get the notion of a{' '}
        <strong>colimit</strong>, which is denoted{' '}
        <M>{String.raw`\varinjlim_{\mathcal{I}} A_i`}</M>. (You should draw the corresponding
        diagram.) Again, if it exists, it is unique up to unique isomorphism. (In some cases,
        the colimit is sometimes called the <strong>direct limit</strong>,{' '}
        <strong>inductive limit</strong>, or <strong>injective limit</strong>. We won’t use this
        language. I prefer using limit/colimit in analogy with kernel/cokernel and
        product/coproduct. This is more than analogy, as kernels and products may be
        interpreted as limits, and similarly with cokernels and coproducts. Also, I remember
        that kernels “map to”, and cokernels are “mapped to”, which reminds me that a limit
        maps to all the objects in the big commutative diagram indexed by{' '}
        <M>{String.raw`\mathcal{I}`}</M>; and a colimit has a map from all the objects.)
      </p>

      <p id="n1.4.5">
        <strong>1.4.5.</strong> <em>Joke.</em> A comathematician is a device for turning
        cotheorems into ffee.
      </p>

      <p>
        Even though we have just flipped the arrows, colimits behave quite differently from
        limits.
      </p>

      <p id="n1.4.6">
        <strong>1.4.6.</strong> <em>Example.</em> The set{' '}
        <M>{String.raw`5^{-\infty}\Z`}</M> of rational numbers whose denominators are powers of{' '}
        <M>{String.raw`5`}</M> is a colimit{' '}
        <M>{String.raw`\varinjlim 5^{-i}\Z`}</M>. More precisely,{' '}
        <M>{String.raw`5^{-\infty}\Z`}</M> is the colimit of the diagram
      </p>

      <MD>{String.raw`\Z \longrightarrow 5^{-1}\Z \longrightarrow 5^{-2}\Z \longrightarrow \cdots`}</MD>

      <p>
        The colimit over an index <em>set</em> <M>{String.raw`I`}</M> is called the{' '}
        <strong>coproduct</strong>, denoted <M>{String.raw`\coprod_i A_i`}</M>, and is the dual
        (arrow-reversed) notion to the product.
      </p>

      <Exercise num="1.4.C">
        <p>
          (a) Interpret the statement “<M>{String.raw`\Q = \varinjlim \tfrac{1}{n}\Z`}</M>”.
        </p>
        <p>
          (b) Interpret the union of some subsets of a given set as a colimit. (Dually, the
          intersection can be interpreted as a limit.) The objects of the category in question
          are the subsets of the given set.
        </p>
      </Exercise>

      <p>
        Colimits do not always exist, but there are two useful large classes of examples for
        which they do.
      </p>

      <Definition num="1.4.7">
        <p>
          A nonempty partially ordered set <M>{String.raw`(S, \ge)`}</M> is{' '}
          <strong><C id="filtered-category">filtered</C></strong> (or is said to be a{' '}
          <strong>filtered set</strong>) if for each <M>{String.raw`x, y \in S`}</M>, there is a{' '}
          <M>{String.raw`z`}</M> such that <M>{String.raw`x \ge z`}</M> and{' '}
          <M>{String.raw`y \ge z`}</M>. More generally, a nonempty category{' '}
          <M>{String.raw`\mathcal{I}`}</M> is <strong>filtered</strong> if:
        </p>
        <p>
          (i) for each <M>{String.raw`x, y \in \mathcal{I}`}</M>, there is a{' '}
          <M>{String.raw`z \in \mathcal{I}`}</M> and arrows <M>{String.raw`x \to z`}</M> and{' '}
          <M>{String.raw`y \to z`}</M>, and
        </p>
        <p>
          (ii) for every two arrows <M>{String.raw`u \colon x \to y`}</M> and{' '}
          <M>{String.raw`v \colon x \to y`}</M>, there is an arrow{' '}
          <M>{String.raw`w \colon y \to z`}</M> such that{' '}
          <M>{String.raw`w \circ u = w \circ v`}</M>.
        </p>
        <p>
          (Other terminologies are also commonly used, such as “directed partially ordered set”
          and “filtered index category”, respectively.)
        </p>
      </Definition>

      <Exercise num="1.4.D">
        <p>
          Suppose <M>{String.raw`\mathcal{I}`}</M> is filtered. (We will almost exclusively use
          the case where <M>{String.raw`\mathcal{I}`}</M> is a filtered set.) Recall the symbol{' '}
          <M>{String.raw`\coprod`}</M> for disjoint union of sets. Show that any diagram in{' '}
          <M>{String.raw`\mathit{Sets}`}</M> indexed by <M>{String.raw`\mathcal{I}`}</M> has the
          following, with the obvious maps to it, as a colimit:
        </p>
        <MD>{String.raw`\left\{ (a_i, i) \in \coprod_{i \in \mathcal{I}} A_i \right\} \Big/ \left( \begin{array}{l} (a_i, i) \sim (a_j, j) \text{ if and only if there are } f \colon A_i \to A_k \text{ and} \\ g \colon A_j \to A_k \text{ in the diagram for which } f(a_i) = g(a_j) \text{ in } A_k \end{array} \right)`}</MD>
        <p>
          (You will see that the “filtered” hypothesis is there is to ensure that{' '}
          <M>{String.raw`\sim`}</M> is an equivalence relation.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Where does “filtered” actually get used?">
        <p>
          The filtered condition is not decoration: it is precisely what makes the relation{' '}
          <M>{String.raw`\sim`}</M> in Exercise 1.4.D transitive. Turn it off and watch the
          argument break in the smallest possible way.
        </p>
        <FilteredConditionWidget />
      </Expand>

      <p>
        For example, in Example 1.4.6, each element of the colimit is an element of something
        upstairs, but you can’t say in advance what it is an element of. For instance,{' '}
        <M>{String.raw`17/125`}</M> is an element of the <M>{String.raw`5^{-3}\Z`}</M> (or{' '}
        <M>{String.raw`5^{-4}\Z`}</M>, or later ones), but not <M>{String.raw`5^{-2}\Z`}</M>.
      </p>

      <Expand kind="widget" title="An element of a colimit lives at a finite stage">
        <p>
          Limits and colimits have identical definitions with the arrows reversed, and utterly
          different feel. Here is the colimit side made mechanical: pick a fraction, then hunt
          for the first stage of the diagram that contains it.
        </p>
        <FilteredColimitWidget />
      </Expand>

      <p>
        This idea applies to many categories whose objects can be interpreted as sets with
        additional structure (such as abelian groups, <M>{String.raw`A`}</M>-modules, groups,
        etc.). For example, the colimit <M>{String.raw`\varinjlim M_i`}</M> in the category of{' '}
        <M>{String.raw`A`}</M>-modules <M>{String.raw`\mathit{Mod}_A`}</M> can be described as
        follows. The set underlying <M>{String.raw`\varinjlim M_i`}</M> is defined as in
        Exercise 1.4.D. To add the elements <M>{String.raw`m_i \in M_i`}</M> and{' '}
        <M>{String.raw`m_j \in M_j`}</M>, choose an{' '}
        <M>{String.raw`\ell \in \mathcal{I}`}</M> with arrows{' '}
        <M>{String.raw`u \colon i \to \ell`}</M> and{' '}
        <M>{String.raw`v \colon j \to \ell`}</M>, and then define the sum of{' '}
        <M>{String.raw`m_i`}</M> and <M>{String.raw`m_j`}</M> to be{' '}
        <M>{String.raw`F(u)(m_i) + F(v)(m_j) \in M_\ell`}</M>. The element{' '}
        <M>{String.raw`m_i \in M_i`}</M> is <M>{String.raw`0`}</M> if and only if there is some
        arrow <M>{String.raw`u \colon i \to k`}</M> for which{' '}
        <M>{String.raw`F(u)(m_i) = 0`}</M>, i.e., if it becomes <M>{String.raw`0`}</M> “later in
        the diagram”. Last, multiplication by an element of <M>{String.raw`A`}</M> is defined in
        the obvious way. (You can now reinterpret Example 1.4.6 as a colimit of groups, not just
        of sets.)
      </p>

      <Exercise num="1.4.E">
        <p>
          Verify that the <M>{String.raw`A`}</M>-module described above is indeed the colimit.
          (Make sure you verify that addition is well-defined, i.e., is independent of the
          choice of representatives <M>{String.raw`m_i`}</M> and <M>{String.raw`m_j`}</M>, the
          choice of <M>{String.raw`\ell`}</M>, and the choice of arrows{' '}
          <M>{String.raw`u`}</M> and <M>{String.raw`v`}</M>. Similarly, make sure that scalar
          multiplication is well-defined.)
        </p>
      </Exercise>

      <Exercise num="1.4.F" title="useful: localization as a colimit">
        <p>
          Generalize Exercise 1.4.C(a) to interpret localization of an integral domain as a
          colimit over a filtered set: suppose <M>{String.raw`S`}</M> is a multiplicative set of{' '}
          <M>{String.raw`A`}</M>, and interpret{' '}
          <M>{String.raw`S^{-1}A = \varinjlim \tfrac{1}{s}A`}</M> where the limit is over{' '}
          <M>{String.raw`s \in S`}</M>, and in the category of <M>{String.raw`A`}</M>-modules.
          (Aside: Can you make some version of this work even if <M>{String.raw`A`}</M> isn’t an
          integral domain, e.g., <M>{String.raw`S^{-1}A = \varinjlim A_s`}</M>? This will work
          in the category of <M>{String.raw`A`}</M>-algebras.)
        </p>
      </Exercise>

      <p>
        A variant of this construction works without the filtered condition, if you have another
        means of “connecting elements in different objects of your diagram”. For example:
      </p>

      <Exercise num="1.4.G" title="colimits of A-modules without the filtered condition">
        <p>
          Suppose you are given a diagram of <M>{String.raw`A`}</M>-modules indexed by{' '}
          <M>{String.raw`\mathcal{I}`}</M>:{' '}
          <M>{String.raw`F \colon \mathcal{I} \to \mathit{Mod}_A`}</M>, where we let{' '}
          <M>{String.raw`M_i := F(i)`}</M>. Show that the colimit is{' '}
          <M>{String.raw`\oplus_{i \in \mathcal{I}} M_i`}</M> modulo the relations{' '}
          <M>{String.raw`m_i - F(n)(m_i)`}</M> for every{' '}
          <M>{String.raw`n \colon i \to j`}</M> in <M>{String.raw`\mathcal{I}`}</M> (i.e., for
          every arrow in the diagram). (Somewhat more precisely: “modulo” means “quotiented by
          the submodule generated by”.)
        </p>
      </Exercise>

      <p id="n1.4.8">
        <strong>1.4.8.</strong> <em>Summary.</em> One useful thing to informally keep in mind is
        the following. In a category where the objects are “set-like”, an element of a limit can
        be thought of as a family of elements of each object in the diagram, that are
        “compatible” (Exercise 1.4.B). And an element of a colimit can be thought of (“has a
        representative that is”) an element of a single object in the diagram (Exercise 1.4.D).
        Even though the definitions of limit and colimit are the same, just with arrows
        reversed, these interpretations are quite different.
      </p>

      <p id="n1.4.9">
        <strong>1.4.9.</strong> <em>Small remark.</em> In fact, colimits exist in the category of
        sets for all reasonable (“small”) index categories (see for example{' '}
        <Cite k="E" at="Thm. A6.1" />), but that won’t matter to us.
      </p>
    </Section>
  )
}
