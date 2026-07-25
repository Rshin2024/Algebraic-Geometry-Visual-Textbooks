import { useState, type ReactNode } from 'react'
import {
  M, MD, Section, C, Expand, Ref, Cite, Exercise, Definition, Remark, Caution,
  Theorem, Proposition, Proof,
  WidgetFrame, Row, Choice, Slider, Stepper, Toggle, Readout, Diagram,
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

/** Kernel by universal property: any map killing f factors through ker f. */
function KernelWidget() {
  const [dimB, setDimB] = useState(3)
  const [rank, setRank] = useState(2)
  const r = Math.min(rank, dimB)
  return (
    <WidgetFrame
      title="ker f, cok f, im f, and the rank"
      onReset={() => { setDimB(3); setRank(2) }}
      caption={
        <>
          For a map of finite-dimensional vector spaces{' '}
          <M>{String.raw`f \colon B \to C`}</M>, the four members of the quartet{' '}
          <M>{String.raw`\{\ker, \operatorname{im}, \operatorname{coker}, H\}`}</M> are
          determined by two numbers. The definitions in §1.6.3 are stated by universal property,
          but this is the picture they are designed to reproduce:{' '}
          <M>{String.raw`\operatorname{im} f = \ker(\operatorname{coker} f)`}</M>, and{' '}
          <M>{String.raw`B \to \operatorname{im} f`}</M> is an epimorphism.
        </>
      }
    >
      <Row>
        <Slider label={<><M>{String.raw`\dim B`}</M></>} value={dimB} onChange={setDimB} min={0} max={6} />
        <Slider label={<>rank of <M>{String.raw`f`}</M></>} value={rank} onChange={setRank} min={0} max={6} />
        <Readout label="dim ker f" value={Math.max(dimB - r, 0)} />
        <Readout label="dim im f" value={Math.min(r, dimB)} />
      </Row>
      <Diagram
        nodes={[
          { id: 'Z', at: [0, 0], label: 'Z' },
          { id: 'A', at: [0, 1], label: 'ker f' },
          { id: 'B', at: [1, 1], label: 'B' },
          { id: 'Cc', at: [2, 1], label: 'C' },
        ]}
        arrows={[
          { from: 'Z', to: 'A', label: '∃!', dash: true },
          { from: 'Z', to: 'B' },
          { from: 'Z', to: 'Cc', label: '0' },
          { from: 'A', to: 'B', label: 'i' },
          { from: 'B', to: 'Cc', label: 'f' },
        ]}
      />
      <p className="mt-1 text-[12.5px] text-stone-600">
        Any <M>{String.raw`Z \to B`}</M> whose composite to <M>{String.raw`C`}</M> is{' '}
        <M>{String.raw`0`}</M> factors uniquely through{' '}
        <M>{String.raw`\ker f`}</M> — that, and nothing about elements, is the definition.
      </p>
    </WidgetFrame>
  )
}

/** Euler characteristic of a complex of vector spaces (Exercise 1.6.B). */
function EulerCharWidget() {
  const [dims, setDims] = useState([2, 5, 4, 1])
  const [ranks, setRanks] = useState([2, 3, 1])
  const n = dims.length
  const h = dims.map((d, i) => {
    const outR = i < n - 1 ? Math.min(ranks[i], d) : 0
    const inR = i > 0 ? Math.min(ranks[i - 1], dims[i - 1]) : 0
    return Math.max(d - outR - inR, 0)
  })
  const altDim = dims.reduce((s, d, i) => s + (i % 2 === 0 ? d : -d), 0)
  const altH = h.reduce((s, d, i) => s + (i % 2 === 0 ? d : -d), 0)

  return (
    <WidgetFrame
      title="Σ(−1)ⁱ dim Aⁱ = Σ(−1)ⁱ hⁱ"
      onReset={() => { setDims([2, 5, 4, 1]); setRanks([2, 3, 1]) }}
      caption={
        <>
          Exercise 1.6.B in action. Rank-nullity applied term by term makes the alternating sum
          of dimensions equal the alternating sum of the cohomology dimensions, whatever the
          differentials do. Drive the complex to exactness (make each rank as large as it can
          be) and both sums must be <M>{String.raw`0`}</M>.
        </>
      }
    >
      <Row>
        {dims.map((d, i) => (
          <Stepper
            key={`d${i}`}
            label={<M>{String.raw`\dim A^{${i + 1}}`}</M>}
            value={d}
            onChange={(v) => setDims((xs) => xs.map((x, j) => (j === i ? v : x)))}
            min={0}
            max={8}
          />
        ))}
      </Row>
      <Row>
        {ranks.map((r, i) => (
          <Stepper
            key={`r${i}`}
            label={<M>{String.raw`\rank d^{${i + 1}}`}</M>}
            value={r}
            onChange={(v) => setRanks((xs) => xs.map((x, j) => (j === i ? v : x)))}
            min={0}
            max={8}
          />
        ))}
      </Row>
      <Row>
        <Readout label="Σ(−1)ⁱ dim Aⁱ" value={altDim} />
        <Readout label="Σ(−1)ⁱ hⁱ" value={altH} />
        <Readout label="hⁱ" value={h.join(', ')} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {altDim === altH
          ? 'The two alternating sums agree, as they must.'
          : 'The ranks you chose are not compatible with d² = 0; lower one of them.'}
      </p>
    </WidgetFrame>
  )
}

/** Right-exact but not left-exact: tensor a short exact sequence with ℤ/2. */
function RightExactWidget() {
  const [tensorWith, setTensorWith] = useState(2)
  const [applied, setApplied] = useState(false)
  const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b))
  const coker = g(2, tensorWith)
  const injective = tensorWith % 2 !== 0
  return (
    <WidgetFrame
      title="Tensoring loses left-exactness"
      onReset={() => { setTensorWith(2); setApplied(false) }}
      caption={
        <>
          The sequence <M>{String.raw`0 \to \Z \xrightarrow{\times 2} \Z \to \Z/(2) \to 0`}</M>{' '}
          is exact. Tensor it with <M>{String.raw`\Z/(n)`}</M> and the right-hand end stays
          exact — that is Exercise 1.3.H — but the left-hand{' '}
          <M>{String.raw`0 \to`}</M> can fail. With <M>{String.raw`n = 2`}</M> the map{' '}
          <M>{String.raw`\times 2`}</M> becomes the zero map on{' '}
          <M>{String.raw`\Z/(2)`}</M>, so its kernel is everything.
        </>
      }
    >
      <Row>
        <Slider label={<>tensor with <M>{String.raw`\Z/(n)`}</M>, <M>{String.raw`n =`}</M></>} value={tensorWith} onChange={setTensorWith} min={1} max={8} />
        <Toggle label="apply ⊗ ℤ/(n)" value={applied} onChange={setApplied} />
        <Readout
          label="still injective on the left?"
          value={!applied ? '—' : injective ? 'yes' : 'no'}
        />
      </Row>
      <p className="mt-2 text-center text-[13px]">
        {applied ? (
          <M>{String.raw`\Z/(${tensorWith}) \xrightarrow{\;\times 2\;} \Z/(${tensorWith}) \longrightarrow \Z/(${coker}) \longrightarrow 0`}</M>
        ) : (
          <M>{String.raw`0 \longrightarrow \Z \xrightarrow{\;\times 2\;} \Z \longrightarrow \Z/(2) \longrightarrow 0`}</M>
        )}
      </p>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {applied && !injective
          ? `Multiplication by 2 on ℤ/(${tensorWith}) has a kernel of order 2, so the sequence is no longer injective on the left — right-exactness survives, left-exactness does not.`
          : applied
            ? `Multiplication by 2 is invertible on ℤ/(${tensorWith}), so nothing is lost here — try an even n.`
            : 'Toggle the functor on to see what survives.'}
      </p>
    </WidgetFrame>
  )
}

/** The FHHF theorem: which way does the comparison map go? */
function FHHFWidget() {
  const [kind, setKind] = useState<'right' | 'left' | 'exact'>('right')
  const label = {
    right: 'FH• ⟶ H•F',
    left: 'H•F ⟶ FH•',
    exact: 'FH• ⟶ H•F  (an isomorphism)',
  }[kind]
  return (
    <WidgetFrame
      title="Which way does the FHHF map go?"
      onReset={() => setKind('right')}
      caption={
        <>
          The whole content of Exercise 1.6.H is a direction. A right-exact functor preserves
          cokernels, so it maps <em>out of</em> <M>{String.raw`FH^\bullet`}</M>; a left-exact
          functor preserves kernels, so it maps <em>into</em> it; an exact functor does both, and
          the two maps are inverse.
        </>
      }
    >
      <Row>
        <Choice
          value={kind}
          onChange={setKind}
          options={[
            { value: 'right', label: 'F right-exact' },
            { value: 'left', label: 'F left-exact' },
            { value: 'exact', label: 'F exact' },
          ]}
        />
        <Readout label="natural map" value={label} />
      </Row>
      <Diagram
        nodes={[
          { id: 'L', at: [0, 0], label: 'F H•(C•)' },
          { id: 'R', at: [1, 0], label: 'H•(F C•)' },
        ]}
        arrows={[
          kind === 'left'
            ? { from: 'R', to: 'L' }
            : { from: 'L', to: 'R', label: kind === 'exact' ? '∼' : undefined },
        ]}
      />
      <p className="mt-1 text-[12.5px] text-stone-600">
        {kind === 'right'
          ? 'Right-exact: F coker dⁱ ≅ coker F dⁱ, which produces F im dⁱ ↠ im F dⁱ and then the map on cohomology.'
          : kind === 'left'
            ? 'Left-exact: F ker dⁱ ≅ ker F dⁱ, and the comparison runs the other way.'
            : 'Exact: both constructions apply and are mutually inverse — so cohomology may be computed before or after applying F.'}
      </p>
    </WidgetFrame>
  )
}

/** Filtered limits need not be exact (Caution 1.6.13). */
function FilteredLimitFailsWidget() {
  const [n, setN] = useState(3)
  const p = 2
  return (
    <WidgetFrame
      title="A filtered limit that is not exact"
      onReset={() => setN(3)}
      caption={
        <>
          Each <M>{String.raw`\Z \to \Z/(p^n) \to 0`}</M> is exact. But the maps at the left are
          all the identity on <M>{String.raw`\Z`}</M>, so the limit of the left column is{' '}
          <M>{String.raw`\Z`}</M> while the limit of the middle column is{' '}
          <M>{String.raw`\Z_p`}</M> — and <M>{String.raw`\Z \to \Z_p`}</M> is very far from
          surjective. Filtered <em>colimits</em> in{' '}
          <M>{String.raw`\mathit{Mod}_A`}</M> are exact; filtered limits, and colimits in a
          general abelian category, need not be.
        </>
      }
    >
      <Row>
        <Slider label="levels n" value={n} onChange={setN} min={1} max={8} />
        <Readout label="ℤ/(2ⁿ)" value={`ℤ/${p ** n}`} />
      </Row>
      <div className="mt-2 space-y-0.5 text-center font-mono text-[12.5px] text-stone-800">
        {Array.from({ length: n }, (_, k) => n - k).map((k) => (
          <div key={k}>ℤ ⟶ ℤ/{p ** k} ⟶ 0</div>
        ))}
        <div className="pt-1 text-violet-800">ℤ ⟶ ℤ₂ ⟶ 0 &nbsp; (not exact)</div>
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S16() {
  return (
    <Section num="1.6" title="An introduction to abelian categories">
      <p className="italic text-stone-600">
        Ton papier sur l’Algèbre homologique a été lu soigneusement, et a converti tout le monde
        (même Dieudonné, qui semble complètement fonctorisé!) à ton point de vue.
      </p>
      <p className="italic text-stone-600">
        Your paper on homological algebra was read carefully and converted everyone (even
        Dieudonné, who seems to be completely functorised!) to your point of view.
      </p>
      <p className="text-stone-600">
        — J.-P. Serre, letter to A. Grothendieck, Jul 13, 1955 <Cite k="GrS" at="p. 17-18" />
      </p>

      <p>
        Since learning linear algebra, you have been familiar with the notions and behaviors of
        kernels, cokernels, etc. Later in your life you saw them in the category of abelian
        groups, and later still in the category of <M>{String.raw`A`}</M>-modules.
      </p>

      <p>
        We will soon define some new categories (certain sheaves) that will have
        familiar-looking behavior, reminiscent of that of modules over a ring. The notions of
        kernels, cokernels, images, and more will make sense, and they will behave “the way we
        expect” from our experience with modules. This can be made precise through the notion of
        an <em>abelian category</em>. Abelian categories are the right general setting in which
        one can do “<C id="homological-algebra">homological algebra</C>”, in which notions of
        kernel, cokernel, and so on are used, and one can work with{' '}
        <C id="complex">complexes</C> and <C id="exact-sequence">exact sequences</C>.
      </p>

      <p>
        We will see enough to motivate the definitions that we will see in general: monomorphism
        (and subobject), epimorphism, kernel, cokernel, and image. But in this book we will
        avoid having to show that they behave “the way we expect” in a general abelian category
        because the examples we will see are directly interpretable in terms of modules over
        rings. In particular, it is not worth memorizing the definition of abelian category.
      </p>

      <p>
        Two central examples of an abelian category are the category{' '}
        <M>{String.raw`\mathit{Ab}`}</M> of abelian groups, and the category{' '}
        <M>{String.raw`\mathit{Mod}_A`}</M> of <M>{String.raw`A`}</M>-modules. The first is a
        special case of the second (just take <M>{String.raw`A = \Z`}</M>). As we give the
        definitions, you should verify that <M>{String.raw`\mathit{Mod}_A`}</M> is an abelian
        category.
      </p>

      <p>
        We first define the notion of <em><C id="additive-category">additive category</C></em>.
        We will use it only as a stepping stone to the notion of an abelian category. Two
        examples you can keep in mind while reading the definition: the category of free{' '}
        <M>{String.raw`A`}</M>-modules (where <M>{String.raw`A`}</M> is a ring), and real (or
        complex) Banach spaces.
      </p>

      <Definition num="1.6.1">
        <p>
          A category <M>{String.raw`\mathcal{C}`}</M> is said to be{' '}
          <strong>additive</strong> if it satisfies the following properties.
        </p>
        <p>
          <strong>Ad1.</strong> For each <M>{String.raw`A, B \in \mathcal{C}`}</M>,{' '}
          <M>{String.raw`\operatorname{Mor}(A, B)`}</M> is an abelian group, such that
          composition of morphisms distributes over addition. (You should think about what this
          means — it translates to two distinct statements.)
        </p>
        <p>
          <strong>Ad2.</strong> <M>{String.raw`\mathcal{C}`}</M> has a zero object, denoted{' '}
          <M>{String.raw`0`}</M>. (This is an object that is simultaneously an initial object
          and a final object, Definition 1.3.2.)
        </p>
        <p>
          <strong>Ad3.</strong> It has products of two objects (a product{' '}
          <M>{String.raw`A \times B`}</M> for any pair of objects), and hence by induction,
          products of any finite number of objects.
        </p>
      </Definition>

      <p>
        In an additive category, the morphisms are often called{' '}
        <strong>homomorphisms</strong>, and <M>{String.raw`\operatorname{Mor}`}</M> is denoted
        by <M>{String.raw`\Hom`}</M>. In fact, this notation <M>{String.raw`\Hom`}</M> is a good
        indication that you’re working in an additive category. A functor between additive
        categories preserving the additive structure of <M>{String.raw`\Hom`}</M>, is called an{' '}
        <strong>additive functor</strong>.
      </p>

      <Remark num="1.6.2">
        <p>
          It is a consequence of the definition of additive category that finite direct products
          are also finite direct sums (coproducts) — the details don’t matter to us. The symbol{' '}
          <M>{String.raw`\oplus`}</M> is used for this notion. Also, it is quick to show that
          additive functors send zero objects to zero objects (show that{' '}
          <M>{String.raw`Z`}</M> is a <M>{String.raw`0`}</M>-object if and only if{' '}
          <M>{String.raw`\id_Z = 0_Z`}</M>; additive functors preserve both{' '}
          <M>{String.raw`\id`}</M> and <M>{String.raw`0`}</M>), and preserve products.
        </p>
        <p>
          One motivation for the name <M>{String.raw`0`}</M>-object is that the{' '}
          <M>{String.raw`0`}</M>-morphism in the abelian group{' '}
          <M>{String.raw`\Hom(A, B)`}</M> is the composition{' '}
          <M>{String.raw`A \to 0 \to B`}</M>. (We also remark that the notion of{' '}
          <M>{String.raw`0`}</M>-morphism thus makes sense in any category with a{' '}
          <M>{String.raw`0`}</M>-object.)
        </p>
      </Remark>

      <p>
        The category of <M>{String.raw`A`}</M>-modules <M>{String.raw`\mathit{Mod}_A`}</M> is
        clearly an additive category, but it has even more structure, which we now formalize as
        an example of an abelian category.
      </p>

      <Definition num="1.6.3">
        <p>
          Let <M>{String.raw`\mathcal{C}`}</M> be a category with a{' '}
          <M>{String.raw`0`}</M>-object (and thus <M>{String.raw`0`}</M>-morphisms). A{' '}
          <strong>kernel</strong> of a morphism <M>{String.raw`f \colon B \to C`}</M> is a map{' '}
          <M>{String.raw`i \colon A \to B`}</M> such that{' '}
          <M>{String.raw`f \circ i = 0`}</M>, and that is universal with respect to this
          property. Diagramatically:
        </p>
        <Diagram
          nodes={[
            { id: 'Z', at: [0, 0], label: 'Z' },
            { id: 'A', at: [0, 1], label: 'A' },
            { id: 'B', at: [1, 1], label: 'B' },
            { id: 'Cc', at: [2, 1], label: 'C' },
          ]}
          arrows={[
            { from: 'Z', to: 'A', label: '∃!', dash: true },
            { from: 'Z', to: 'B' },
            { from: 'Z', to: 'Cc', label: '0' },
            { from: 'A', to: 'B', label: 'i' },
            { from: 'B', to: 'Cc', label: 'f' },
          ]}
        />
        <p>
          (Note that the kernel is not just an object; it is a morphism of an object to{' '}
          <M>{String.raw`B`}</M>.) Hence it is unique up to unique isomorphism by universal
          property nonsense. The kernel is written{' '}
          <M>{String.raw`\ker f \to B`}</M>. A <strong>cokernel</strong> (denoted{' '}
          <M>{String.raw`\coker f`}</M>) is defined dually by reversing the arrows — do this
          yourself. The kernel of <M>{String.raw`f \colon B \to C`}</M> is the limit (
          <Ref to="/ch01#s1.4">§1.4</Ref>) of the diagram
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`\begin{array}{ccc}
 & & 0 \\
 & & \big\downarrow \\
B & \xrightarrow{\;f\;} & C
\end{array}`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.6.3.1)</div>
        </div>
        <p>
          and similarly the cokernel is a colimit (see (2.6.0.1)).
        </p>
        <p>
          If <M>{String.raw`i \colon A \to B`}</M> is a monomorphism, then we say that{' '}
          <M>{String.raw`A`}</M> is a <strong><C id="subobject">subobject</C></strong> of{' '}
          <M>{String.raw`B`}</M>, where the map <M>{String.raw`i`}</M> is implicit. There is
          also the notion of <strong>quotient object</strong>, defined dually to subobject.
        </p>
        <p>
          An <strong>abelian category</strong> is an additive category satisfying three
          additional properties.
        </p>
        <p>(1) Every map has a kernel and cokernel.</p>
        <p>(2) Every monomorphism is the kernel of its cokernel.</p>
        <p>(3) Every epimorphism is the cokernel of its kernel.</p>
        <p>
          It is a nonobvious (and imprecisely stated) fact that every property you want to be
          true about kernels, cokernels, etc. follows from these three. (Warning: in part of the
          literature, additional hypotheses are imposed as part of the definition.)
        </p>
      </Definition>

      <Expand kind="widget" title="Kernels and cokernels, before and after the universal property">
        <p>
          Every statement in §1.6.3 is designed so that, in{' '}
          <M>{String.raw`\mathit{Mod}_A`}</M>, it reproduces exactly the linear algebra you
          already know. Set the rank of a map below and watch the four objects{' '}
          <M>{String.raw`\ker`}</M>, <M>{String.raw`\operatorname{im}`}</M>,{' '}
          <M>{String.raw`\coker`}</M> respond.
        </p>
        <KernelWidget />
      </Expand>

      <p>
        The <strong>image</strong> of a morphism <M>{String.raw`f \colon A \to B`}</M> is defined
        as <M>{String.raw`\im(f) = \ker(\coker f)`}</M> whenever it exists (e.g., in every
        abelian category). The morphism <M>{String.raw`f \colon A \to B`}</M> factors uniquely
        through <M>{String.raw`\im f \to B`}</M> whenever <M>{String.raw`\im f`}</M> exists, and{' '}
        <M>{String.raw`A \to \im f`}</M> is an epimorphism and a cokernel of{' '}
        <M>{String.raw`\ker f \to A`}</M> in every abelian category. The reader may want to
        verify this as a (hard!) exercise.
      </p>

      <p>
        The cokernel of a monomorphism is called the <strong>quotient</strong>. The quotient of
        a monomorphism <M>{String.raw`A \to B`}</M> is often denoted{' '}
        <M>{String.raw`B/A`}</M> (with the map from <M>{String.raw`B`}</M> implicit).
      </p>

      <p>
        We will leave the foundations of abelian categories untouched. The key thing to remember
        is that if you understand kernels, cokernels, images and so on in the category of
        modules over a given ring, you can manipulate objects in any abelian category. This is
        made precise by Freyd-Mitchell Embedding Theorem (Remark 1.6.4).
      </p>

      <p>
        However, the abelian categories we will come across will obviously be related to
        modules, and our intuition will clearly carry over, so we needn’t invoke a theorem whose
        proof we haven’t read. For example, we will show that sheaves of abelian groups on a
        topological space <M>{String.raw`X`}</M> form an abelian category (§2.6), and the
        interpretation in terms of “compatible <C id="germ">germs</C>” will connect notions of
        kernels, cokernels etc. of sheaves of abelian groups to the corresponding notions of
        abelian groups.
      </p>

      <p id="n1.6.4">
        <strong>1.6.4.</strong> <em>Small remark on chasing diagrams.</em> It is useful to prove
        facts (and solve exercises) about abelian categories by chasing elements. This can be
        justified by the <strong>Freyd-Mitchell Embedding Theorem</strong>: If{' '}
        <M>{String.raw`\mathcal{C}`}</M> is an abelian category such that{' '}
        <M>{String.raw`\Hom(X, Y)`}</M> is a set for all{' '}
        <M>{String.raw`X, Y \in \mathcal{C}`}</M>, then there is a ring{' '}
        <M>{String.raw`A`}</M> and an exact, fully faithful functor from{' '}
        <M>{String.raw`\mathcal{C}`}</M> into <M>{String.raw`\mathit{Mod}_A`}</M>, which embeds{' '}
        <M>{String.raw`\mathcal{C}`}</M> as a full subcategory. (Unfortunately, the ring{' '}
        <M>{String.raw`A`}</M> need not be commutative.) A proof is sketched in{' '}
        <Cite k="Weib" at="§1.6" />, and references to a complete proof are given there. A proof
        is also given in <Cite k="KS1" at="§9.7" />. The upshot is that to prove something about
        a diagram in some abelian category, we may assume that it is a diagram of modules over
        some ring, and we may then “diagram-chase” elements. Moreover, any fact about kernels,
        cokernels, and so on that holds in <M>{String.raw`\mathit{Mod}_A`}</M> holds in any
        abelian category.
      </p>

      <p>
        If invoking a theorem whose proof you haven’t read bothers you, a short alternative is
        Mac Lane’s “elementary rules for chasing diagrams”, <Cite k="Mac" at="Thm. 3, p. 200" />;{' '}
        <Cite k="Mac" at="Lem. 4, p. 201" /> gives a proof of the Five Lemma (Exercise 1.7.6) as
        an example.
      </p>

      <p>
        But in any case, do what you need to do to put your mind at ease, so you can move
        forward. Do as little as your conscience will allow.
      </p>

      <p id="n1.6.5">
        <strong>1.6.5. Complexes, exactness, and homology.</strong>
      </p>

      <p>
        (In this entire discussion, we assume we are working in an abelian category.) We say a
        sequence
      </p>

      <Tagged tag="1.6.5.1">
        <MD>{String.raw`\cdots \longrightarrow A \xrightarrow{\;f\;} B \xrightarrow{\;g\;} C \longrightarrow \cdots`}</MD>
      </Tagged>

      <p>
        is a <strong>complex at <M>{String.raw`B`}</M></strong> if{' '}
        <M>{String.raw`g \circ f = 0`}</M>, and is{' '}
        <strong>exact at <M>{String.raw`B`}</M></strong> if{' '}
        <M>{String.raw`\ker g = \im f`}</M>. (More specifically, <M>{String.raw`g`}</M> has a
        kernel that is an image of <M>{String.raw`f`}</M>. Exactness at{' '}
        <M>{String.raw`B`}</M> implies being a complex at <M>{String.raw`B`}</M> — do you see
        why?) A sequence is a <strong>complex</strong> (resp. <strong>exact</strong>) if it is a
        complex (resp. exact) at each (internal) term. A{' '}
        <strong><C id="short-exact-sequence">short exact sequence</C></strong> is an exact
        sequence with five terms, the first and last of which are zeros — in other words, an
        exact sequence of the form
      </p>

      <MD>{String.raw`0 \longrightarrow A \longrightarrow B \longrightarrow C \longrightarrow 0.`}</MD>

      <p>
        For example, <M>{String.raw`0 \longrightarrow A \longrightarrow 0`}</M> is exact if and
        only if <M>{String.raw`A = 0`}</M>;
      </p>

      <MD>{String.raw`0 \longrightarrow A \xrightarrow{\;f\;} B`}</MD>

      <p>
        is exact if and only if <M>{String.raw`f`}</M> is a monomorphism (with a similar
        statement for{' '}
        <M>{String.raw`A \xrightarrow{\;f\;} B \longrightarrow 0`}</M>);
      </p>

      <MD>{String.raw`0 \longrightarrow A \xrightarrow{\;f\;} B \longrightarrow 0`}</MD>

      <p>is exact if and only if <M>{String.raw`f`}</M> is an isomorphism; and</p>

      <MD>{String.raw`0 \longrightarrow A \xrightarrow{\;f\;} B \xrightarrow{\;g\;} C`}</MD>

      <p>
        is exact if and only if <M>{String.raw`f`}</M> is a kernel of{' '}
        <M>{String.raw`g`}</M> (with a similar statement for{' '}
        <M>{String.raw`A \xrightarrow{\;f\;} B \xrightarrow{\;g\;} C \longrightarrow 0`}</M>). To
        show some of these facts it may be helpful to prove that (1.6.5.1) is exact at{' '}
        <M>{String.raw`B`}</M> if and only if the cokernel of <M>{String.raw`f`}</M> is a
        cokernel of the kernel of <M>{String.raw`g`}</M>.
      </p>

      <p>
        If you would like practice in playing with these notions before thinking about homology,
        you can prove the Snake Lemma (stated in Example 1.7.5, with a stronger version in
        Exercise 1.7.B), or the Five Lemma (stated in Example 1.7.6, with a stronger version in
        Exercise 1.7.C). (I would do this in the category of{' '}
        <M>{String.raw`A`}</M>-modules, but see{' '}
        <Cite k="KS1" at="Lem. 12.1.1, Lem. 8.3.13" /> for proofs in general.)
      </p>

      <p>
        If (1.6.5.1) is a complex at <M>{String.raw`B`}</M>, then its{' '}
        <strong>homology at <M>{String.raw`B`}</M></strong> (often denoted by{' '}
        <M>{String.raw`H`}</M>) is <M>{String.raw`\ker g / \im f`}</M>. (More precisely, there is
        some monomorphism <M>{String.raw`\im f \into \ker g`}</M>, and that{' '}
        <M>{String.raw`H`}</M> is the cokernel of this monomorphism.) Therefore, (1.6.5.1) is
        exact at <M>{String.raw`B`}</M> if and only if its homology at <M>{String.raw`B`}</M> is{' '}
        <M>{String.raw`0`}</M>. We say that elements of <M>{String.raw`\ker g`}</M> (assuming
        the objects of the category are sets with some additional structure) are the{' '}
        <strong>cycles</strong>, and elements of <M>{String.raw`\im f`}</M> are the{' '}
        <strong>boundaries</strong> (so homology is “cycles mod boundaries”). If the complex is
        indexed in decreasing order, the indices are often written as subscripts, and{' '}
        <M>{String.raw`H_i`}</M> is the homology at{' '}
        <M>{String.raw`A_{i+1} \to A_i \to A_{i-1}`}</M>. If the complex is indexed in
        increasing order, the indices are often written as superscripts, and the homology{' '}
        <M>{String.raw`H^i`}</M> at{' '}
        <M>{String.raw`A^{i-1} \to A^i \to A^{i+1}`}</M> is often called{' '}
        <strong>cohomology</strong>.
      </p>

      <p>An exact sequence</p>

      <Tagged tag="1.6.5.2">
        <MD>{String.raw`A^\bullet : \qquad \cdots \longrightarrow A^{i-1} \xrightarrow{\;f^{i-1}\;} A^i \xrightarrow{\;f^i\;} A^{i+1} \xrightarrow{\;f^{i+1}\;} \cdots`}</MD>
      </Tagged>

      <p>can be “factored” into short exact sequences</p>

      <MD>{String.raw`0 \longrightarrow \ker f^i \longrightarrow A^i \longrightarrow \ker f^{i+1} \longrightarrow 0`}</MD>

      <p>
        which is helpful in proving facts about long exact sequences by reducing them to facts
        about short exact sequences.
      </p>

      <p>
        More generally, if (1.6.5.2) is assumed only to be a complex, then it can be “factored”
        into short exact sequences.
      </p>

      <Tagged tag="1.6.5.3">
        <MD>{String.raw`\begin{array}{c}
0 \longrightarrow \ker f^i \longrightarrow A^i \longrightarrow \im f^i \longrightarrow 0 \\[6pt]
0 \longrightarrow \im f^{i-1} \longrightarrow \ker f^i \longrightarrow H^i(A^\bullet) \longrightarrow 0
\end{array}`}</MD>
      </Tagged>

      <Exercise num="1.6.A">
        <p>Describe exact sequences</p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`\begin{array}{c}
0 \longrightarrow \im f^i \longrightarrow A^{i+1} \longrightarrow \coker f^i \longrightarrow 0 \\[6pt]
0 \longrightarrow H^i(A^\bullet) \longrightarrow \coker f^{i-1} \longrightarrow \im f^i \longrightarrow 0
\end{array}`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.6.5.4)</div>
        </div>
        <p>
          (These are somehow dual to (1.6.5.3). In fact in some mirror universe this might have
          been given as the standard definition of homology.) Assume the category is that of
          modules over a fixed ring for convenience, but be aware that the result is true for any
          abelian category.
        </p>
      </Exercise>

      <Exercise num="1.6.B" title="and important definition">
        <p>Suppose</p>
        <MD>{String.raw`0 \xrightarrow{\;d^0\;} A^1 \xrightarrow{\;d^1\;} \cdots \xrightarrow{\;d^{n-1}\;} A^n \xrightarrow{\;d^n\;} 0`}</MD>
        <p>
          is a complex of finite-dimensional <M>{String.raw`k`}</M>-vector spaces (often called{' '}
          <M>{String.raw`A^\bullet`}</M> for short). Define{' '}
          <M>{String.raw`h^i(A^\bullet) := \dim H^i(A^\bullet)`}</M>. Show that{' '}
          <M>{String.raw`\sum (-1)^i \dim A^i = \sum (-1)^i h^i(A^\bullet)`}</M>. In particular,
          if <M>{String.raw`A^\bullet`}</M> is exact, then{' '}
          <M>{String.raw`\sum (-1)^i \dim A^i = 0`}</M>. (If you haven’t dealt much with
          cohomology, this will give you some practice.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Euler characteristics do not care about the maps">
        <p>
          This is the first appearance of a phenomenon that runs through the whole book: an
          alternating sum is far more robust than the individual terms. Move the ranks around
          and watch the two totals stay locked together.
        </p>
        <EulerCharWidget />
      </Expand>

      <Exercise num="1.6.C" title="important">
        <p>
          Suppose <M>{String.raw`\mathcal{C}`}</M> is an abelian category. Define the category{' '}
          <M>{String.raw`\mathit{Com}_{\mathcal{C}}`}</M> of complexes as follows. The objects
          are infinite complexes
        </p>
        <MD>{String.raw`A^\bullet : \qquad \cdots \longrightarrow A^{i-1} \xrightarrow{\;f^{i-1}\;} A^i \xrightarrow{\;f^i\;} A^{i+1} \xrightarrow{\;f^{i+1}\;} \cdots`}</MD>
        <p>
          in <M>{String.raw`\mathcal{C}`}</M>, and the morphisms{' '}
          <M>{String.raw`A^\bullet \to B^\bullet`}</M> are commuting diagrams
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`\begin{array}{ccccccccc}
\cdots & \longrightarrow & A^{i-1} & \xrightarrow{\;f^{i-1}\;} & A^i & \xrightarrow{\;f^i\;} & A^{i+1} & \xrightarrow{\;f^{i+1}\;} & \cdots \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
\cdots & \longrightarrow & B^{i-1} & \xrightarrow{\;g^{i-1}\;} & B^i & \xrightarrow{\;g^i\;} & B^{i+1} & \xrightarrow{\;g^{i+1}\;} & \cdots
\end{array}`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.6.5.5)</div>
        </div>
        <p>
          Show that <M>{String.raw`\mathit{Com}_{\mathcal{C}}`}</M> is an abelian category. Feel
          free to deal with the special case of modules over a fixed ring. (Remark for experts:
          Essentially the same argument shows that the{' '}
          <M>{String.raw`\mathcal{C}^{\mathcal{I}}`}</M> is an abelian category for any small
          category <M>{String.raw`\mathcal{I}`}</M> and any abelian category{' '}
          <M>{String.raw`\mathcal{C}`}</M>. This immediately implies that the category of{' '}
          <C id="presheaf">presheaves</C> on a topological space <M>{String.raw`X`}</M> with
          values in an abelian category <M>{String.raw`\mathcal{C}`}</M> is automatically an
          abelian category, cf. §2.3.5.)
        </p>
      </Exercise>

      <Exercise num="1.6.D" title="important">
        <p>
          Show that (1.6.5.5) induces a map of homology{' '}
          <M>{String.raw`H^i(A^\bullet) \to H^i(B^\bullet)`}</M>. Show furthermore that{' '}
          <M>{String.raw`H^i`}</M> is a covariant functor{' '}
          <M>{String.raw`\mathit{Com}_{\mathcal{C}} \to \mathcal{C}`}</M>. (Again, feel free to
          deal with the special case <M>{String.raw`\mathit{Mod}_A`}</M>.)
        </p>
      </Exercise>

      <p>
        We will later define when two maps of complexes are <em>homotopic</em> (§23.1), and show
        that homotopic maps induce the same map on cohomology (Exercise 23.1.A), but we won’t
        need that any time soon.
      </p>

      <Theorem num="1.6.6" title="Long exact sequence">
        <p>A short exact sequence of complexes</p>
        <MD>{String.raw`\begin{array}{ccccccccccc}
0^\bullet & : & \cdots & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & \cdots \\
\big\downarrow & & & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
A^\bullet & : & \cdots & \longrightarrow & A^{i-1} & \xrightarrow{\;f^{i-1}\;} & A^i & \xrightarrow{\;f^i\;} & A^{i+1} & \xrightarrow{\;f^{i+1}\;} & \cdots \\
\big\downarrow & & & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
B^\bullet & : & \cdots & \longrightarrow & B^{i-1} & \xrightarrow{\;g^{i-1}\;} & B^i & \xrightarrow{\;g^i\;} & B^{i+1} & \xrightarrow{\;g^{i+1}\;} & \cdots \\
\big\downarrow & & & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
C^\bullet & : & \cdots & \longrightarrow & C^{i-1} & \xrightarrow{\;h^{i-1}\;} & C^i & \xrightarrow{\;h^i\;} & C^{i+1} & \xrightarrow{\;h^{i+1}\;} & \cdots \\
\big\downarrow & & & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
0^\bullet & : & \cdots & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & 0 & \longrightarrow & \cdots
\end{array}`}</MD>
        <p>induces a <strong>long exact sequence in cohomology</strong></p>
        <MD>{String.raw`\ldots \longrightarrow H^{i-1}(C^\bullet) \longrightarrow H^i(A^\bullet) \longrightarrow H^i(B^\bullet) \longrightarrow H^i(C^\bullet) \longrightarrow H^{i+1}(A^\bullet) \longrightarrow \cdots`}</MD>
      </Theorem>

      <p>
        (This requires a definition of the{' '}
        <strong><C id="connecting-homomorphism">connecting homomorphism</C></strong>{' '}
        <M>{String.raw`H^{i-1}(C^\bullet) \to H^i(A^\bullet)`}</M>, which is “natural” in an
        appropriate sense.) In the category of modules over a ring, Theorem 1.6.6 will come out
        of our discussion of spectral sequences, see Exercise 1.7.F, but this is a somewhat
        perverse way of proving it. For a proof in general, see{' '}
        <Cite k="KS1" at="Theorem 12.3.3" />. You may want to prove it yourself, by first
        proving a weaker version of the Snake Lemma (Example 1.7.5), where in the hypotheses
        (1.7.5.1), the <M>{String.raw`0`}</M>’s in the bottom left and top right are removed, and
        in the conclusion (1.7.5.2), the first and last <M>{String.raw`0`}</M>’s are removed.
      </p>

      <p id="n1.6.7">
        <strong>1.6.7.</strong> <em>Exactness of functors.</em> If{' '}
        <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> is a covariant additive
        functor from one abelian category to another, we say that <M>{String.raw`F`}</M> is{' '}
        <strong>right-exact</strong> if the exactness of
      </p>

      <MD>{String.raw`A' \longrightarrow A \longrightarrow A'' \longrightarrow 0,`}</MD>

      <p>in <M>{String.raw`\mathcal{A}`}</M> implies that</p>

      <MD>{String.raw`F(A') \longrightarrow F(A) \longrightarrow F(A'') \longrightarrow 0`}</MD>

      <p>
        is also exact. Dually, we say that <M>{String.raw`F`}</M> is{' '}
        <strong><C id="left-exact-functor">left-exact</C></strong> if the exactness of
      </p>

      <MD>{String.raw`0 \longrightarrow A' \longrightarrow A \longrightarrow A''`}</MD>

      <p>implies</p>

      <MD>{String.raw`0 \longrightarrow F(A') \longrightarrow F(A) \longrightarrow F(A'')`}</MD>

      <p>is exact.</p>

      <p>A contravariant functor is <strong>left-exact</strong> if the exactness of</p>

      <MD>{String.raw`A' \longrightarrow A \longrightarrow A'' \longrightarrow 0`}</MD>

      <p>implies</p>

      <MD>{String.raw`0 \longrightarrow F(A'') \longrightarrow F(A) \longrightarrow F(A')`}</MD>

      <p>is exact.</p>

      <p>
        The reader should be able to deduce what it means for a contravariant functor to be{' '}
        <strong>right-exact</strong>.
      </p>

      <p>
        A covariant or contravariant functor is <strong>exact</strong> if it is both left-exact
        and right-exact.
      </p>

      <Exercise num="1.6.E">
        <p>
          Suppose <M>{String.raw`F`}</M> is an exact functor. Show that applying{' '}
          <M>{String.raw`F`}</M> to an exact sequence preserves exactness. For example, if{' '}
          <M>{String.raw`F`}</M> is covariant, and{' '}
          <M>{String.raw`A' \to A \to A''`}</M> is exact, then{' '}
          <M>{String.raw`FA' \to FA \to FA''`}</M> is exact. (This will be generalized in
          Exercise 1.6.H(c).)
        </p>
      </Exercise>

      <Exercise num="1.6.F">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring, <M>{String.raw`S \subset A`}</M> is a
          multiplicative subset, and <M>{String.raw`M`}</M> is an{' '}
          <M>{String.raw`A`}</M>-module.
        </p>
        <p>
          (a) Show that localization of <M>{String.raw`A`}</M>-modules{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_{S^{-1}A}`}</M> is an exact covariant
          functor.
        </p>
        <p>
          (b) Show that <M>{String.raw`(\cdot) \otimes_A M`}</M> is a right-exact covariant
          functor <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_A`}</M>. (This is a repeat of
          Exercise 1.3.H.)
        </p>
        <p>
          (c) Show that <M>{String.raw`\Hom(M, \cdot)`}</M> is a left-exact covariant functor{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_A`}</M>. If{' '}
          <M>{String.raw`\mathcal{C}`}</M> is any abelian category, and{' '}
          <M>{String.raw`C \in \mathcal{C}`}</M>, show that{' '}
          <M>{String.raw`\Hom(C, \cdot)`}</M> is a left-exact covariant functor{' '}
          <M>{String.raw`\mathcal{C} \to \mathit{Ab}`}</M>.
        </p>
        <p>
          (d) Show that <M>{String.raw`\Hom(\cdot, M)`}</M> is a left-exact contravariant functor{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_A`}</M>. If{' '}
          <M>{String.raw`\mathcal{C}`}</M> is any abelian category, and{' '}
          <M>{String.raw`C \in \mathcal{C}`}</M>, show that{' '}
          <M>{String.raw`\Hom(\cdot, C)`}</M> is a left-exact contravariant functor{' '}
          <M>{String.raw`\mathcal{C} \to \mathit{Ab}`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch left-exactness fail">
        <p>
          Right-exact and left-exact are not decoration: they say which end of a short exact
          sequence a functor is allowed to damage. This is the smallest example, and the one the
          text points at just after Exercise 1.3.H.
        </p>
        <RightExactWidget />
      </Expand>

      <Exercise num="1.6.G">
        <p>
          Suppose <M>{String.raw`M`}</M> is a{' '}
          <strong><C id="finitely-presented-module">finitely presented</C>{' '}
          <M>{String.raw`A`}</M>-module</strong>: <M>{String.raw`M`}</M> has a finite number of
          generators, and with these generators it has a finite number of relations; or usefully
          equivalently, fits in an exact sequence
        </p>
        <Tagged tag="1.6.7.1">
          <MD>{String.raw`A^{\oplus q} \to A^{\oplus p} \to M \to 0`}</MD>
        </Tagged>
        <p>
          Use (1.6.7.1) and the left-exactness of <M>{String.raw`\Hom`}</M> to describe an
          isomorphism
        </p>
        <MD>{String.raw`S^{-1} \Hom_A(M, N) \cong \Hom_{S^{-1}A}(S^{-1}M, S^{-1}N).`}</MD>
        <p>
          (You might be able to interpret this in light of a variant of Exercise 1.6.H below,
          for left-exact contravariant functors rather than right-exact covariant functors.)
        </p>
      </Exercise>

      <p id="n1.6.8">
        <strong>1.6.8.</strong>{' '}
        <em>Example: <M>{String.raw`\Hom`}</M> doesn’t always commute with localization.</em> In
        the language of Exercise 1.6.G, take{' '}
        <M>{String.raw`A = N = \Z`}</M>, <M>{String.raw`M = \Q`}</M>, and{' '}
        <M>{String.raw`S = \Z \setminus \{0\}`}</M>.
      </p>

      <p id="n1.6.9">
        <strong>1.6.9. ⋆Two useful facts in homological algebra.</strong>
      </p>

      <p>
        We now come to two (sets of) facts I wish I had learned as a child, as they would have
        saved me lots of grief. They encapsulate what is best and worst of abstract nonsense.
        The statements are so general as to be nonintuitive. The proofs are very short. They
        generalize some specific behavior it is easy to prove on an ad hoc basis. Once they are
        second nature to you, many subtle facts will become obvious to you as special cases. And
        you will see that they will get used (implicitly or explicitly) repeatedly.
      </p>

      <p id="n1.6.10">
        <strong>1.6.10.</strong>{' '}
        <em>⋆Interaction of homology and (right/left-)exact functors.</em>
      </p>

      <p>
        You might wait to prove this until you learn about cohomology in Chapter 18, when it
        will first be used in a serious way.
      </p>

      <Exercise num="1.6.H" title="important: the FHHF Theorem">
        <p>
          This result can take you far, and perhaps for that reason it has sometimes been called
          the Fernbahnhof (FernbaHnHoF) Theorem, notably in{' '}
          <Cite k="Vak" at="Exer. 1.6.H" />. Suppose{' '}
          <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> is a covariant functor of
          abelian categories, and <M>{String.raw`C^\bullet`}</M> is a complex in{' '}
          <M>{String.raw`\mathcal{A}`}</M>.
        </p>
        <p>
          (a) (<em>F right-exact yields{' '}
          <M>{String.raw`FH^\bullet \longrightarrow H^\bullet F`}</M></em>) If{' '}
          <M>{String.raw`F`}</M> is right-exact, describe a natural morphism{' '}
          <M>{String.raw`FH^\bullet \to H^\bullet F`}</M>. (More precisely, for each{' '}
          <M>{String.raw`i`}</M>, the left side is <M>{String.raw`F`}</M> applied to the
          cohomology at piece <M>{String.raw`i`}</M> of <M>{String.raw`C^\bullet`}</M>, while
          the right side is the cohomology at piece <M>{String.raw`i`}</M> of{' '}
          <M>{String.raw`FC^\bullet`}</M>.)
        </p>
        <p>
          (b) (<em>F left-exact yields{' '}
          <M>{String.raw`FH^\bullet \longleftarrow H^\bullet F`}</M></em>) If{' '}
          <M>{String.raw`F`}</M> is left-exact, describe a natural morphism{' '}
          <M>{String.raw`H^\bullet F \to FH^\bullet`}</M>.
        </p>
        <p>
          (c) (<em>F exact yields{' '}
          <M>{String.raw`FH^\bullet \overset{\sim}{\longleftrightarrow} H^\bullet F`}</M></em>)
          If <M>{String.raw`F`}</M> is exact, show that the morphisms of (a) and (b) are
          inverses and thus isomorphisms.
        </p>
        <p>
          Hint for (a): use{' '}
          <M>{String.raw`C^i \xrightarrow{\;d^i\;} C^{i+1} \longrightarrow \coker d^i \longrightarrow 0`}</M>{' '}
          to give an isomorphism{' '}
          <M>{String.raw`F \coker d^i \cong \coker F d^i`}</M>. Then use the first line of
          (1.6.5.4) to give a epimorphism{' '}
          <M>{String.raw`F \im d^i \onto \im F d^i`}</M>. Then use the second line of (1.6.5.4)
          to give the desired map{' '}
          <M>{String.raw`F H^i C^\bullet \longrightarrow H^i F C^\bullet`}</M>. While you are at
          it, you may as well describe a map for the fourth member of the quartet{' '}
          <M>{String.raw`\{\coker, \im, H, \ker\}`}</M>:{' '}
          <M>{String.raw`F \ker d^i \longrightarrow \ker F d^i`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="The FHHF theorem is a statement about a direction">
        <p>
          There is nothing to memorise here except which way the arrow points, and that is
          decided entirely by whether your functor preserves kernels or cokernels.
        </p>
        <FHHFWidget />
      </Expand>

      <p id="n1.6.11">
        <strong>1.6.11.</strong> If this makes your head spin, you may prefer to think of it in
        the following specific case, where both <M>{String.raw`\mathcal{A}`}</M> and{' '}
        <M>{String.raw`\mathcal{B}`}</M> are the category of <M>{String.raw`A`}</M>-modules, and{' '}
        <M>{String.raw`F`}</M> is <M>{String.raw`(\cdot) \otimes N`}</M> for some fixed{' '}
        <M>{String.raw`N`}</M>-module. Your argument in this case will translate without change
        to yield a solution to Exercise 1.6.H(a) and (c) in general. If{' '}
        <M>{String.raw`\otimes N`}</M> is exact, then <M>{String.raw`N`}</M> is called a{' '}
        <strong><C id="flat-module">flat</C> <M>{String.raw`A`}</M>-module</strong>. (The notion
        of flatness will turn out to be very important, and is discussed in detail in Chapter
        24.)
      </p>

      <p>
        For example, localization is exact (Exercise 1.6.F(a)), so <M>{String.raw`S^{-1}A`}</M>{' '}
        is a <em>flat</em> <M>{String.raw`A`}</M>-algebra for all multiplicative sets{' '}
        <M>{String.raw`S`}</M>. Thus taking cohomology of a complex of{' '}
        <M>{String.raw`A`}</M>-modules commutes with localization — something you could verify
        directly.
      </p>

      <p id="n1.6.12">
        <strong>1.6.12.</strong>{' '}
        <em>Interaction of adjoints, (co)limits, and (left- and right-) exactness.</em>
      </p>

      <p>A surprising number of arguments boil down to the statement:</p>

      <p className="italic text-stone-700">
        Limits commute with limits and right adjoints. In particular, in an abelian category,
        because kernels are limits, both right adjoints and limits are left-exact.
      </p>

      <p>as well as its dual:</p>

      <p className="italic text-stone-700">
        Colimits commute with colimits and left adjoints. In particular, because cokernels are
        colimits, both left adjoints and colimits are right-exact.
      </p>

      <p>
        These statements were promised in <Ref to="/ch01#n1.5.4">§1.5.4</Ref>, and will be
        proved below. The latter has a useful extension:
      </p>

      <p className="italic text-stone-700">
        In <M>{String.raw`\mathit{Mod}_A`}</M>, colimits over filtered index categories are
        exact. “Filtered” was defined in <Ref to="/ch01#n1.4.7">§1.4.7</Ref>.
      </p>

      <Caution num="1.6.13" star={2}>
        <p>
          It is not true that in abelian categories in general, colimits over filtered index
          categories are exact. (Grothendieck realized the desirability of such colimits being
          exact, and formalized this as his “AB5” axiom, see for example{' '}
          <Cite k="Stacks" at="tag 079A" />.) Here is a counterexample. Because the axioms of
          abelian categories are self-dual, it suffices to give an example in which a filtered{' '}
          <em>limit</em> fails to be exact, and we do this. Fix a prime{' '}
          <M>{String.raw`p`}</M>. In the category <M>{String.raw`\mathit{Ab}`}</M> of abelian
          groups, for each positive integer <M>{String.raw`n`}</M>, we have an exact sequence{' '}
          <M>{String.raw`\Z \to \Z/(p^n) \to 0`}</M>. Taking the limit over all{' '}
          <M>{String.raw`n`}</M> in the obvious way, we obtain{' '}
          <M>{String.raw`\Z \to \Z_p \to 0`}</M>, which is certainly not exact.)
        </p>
      </Caution>

      <Expand kind="widget" title="The counterexample, level by level">
        <p>
          Each level of this tower is exact and the passage to the limit destroys that — the
          reason the “AB5” axiom is an axiom and not a theorem.
        </p>
        <FilteredLimitFailsWidget />
      </Expand>

      <p>
        See Unimportant Remark 1.6.16 for another dashed hope.
      </p>

      <p id="n1.6.14">
        <strong>1.6.14.</strong> If you want to use these statements (for example, later in this
        book), you will have to prove them. Let’s now make them precise.
      </p>

      <Exercise num="1.6.I" title="kernels commute with limits">
        <p>
          Suppose <M>{String.raw`\mathcal{C}`}</M> is an abelian category, and{' '}
          <M>{String.raw`a \colon \mathcal{I} \to \mathcal{C}`}</M> and{' '}
          <M>{String.raw`b \colon \mathcal{I} \to \mathcal{C}`}</M> are two diagrams in{' '}
          <M>{String.raw`\mathcal{C}`}</M> indexed by <M>{String.raw`\mathcal{I}`}</M>. For
          convenience, let <M>{String.raw`A_i = a(i)`}</M> and{' '}
          <M>{String.raw`B_i = b(i)`}</M> be the objects in those two diagrams. Let{' '}
          <M>{String.raw`h_i \colon A_i \to B_i`}</M> be maps commuting with the maps in the
          diagram. (Translation: <M>{String.raw`h`}</M> is a natural transformation of functors{' '}
          <M>{String.raw`a \to b`}</M>, see <Ref to="/ch01#n1.2.21">§1.2.21</Ref>.) Then the{' '}
          <M>{String.raw`\ker h_i`}</M> form another diagram in{' '}
          <M>{String.raw`\mathcal{C}`}</M> indexed by <M>{String.raw`\mathcal{I}`}</M>. Describe
          a canonical isomorphism{' '}
          <M>{String.raw`\varprojlim \ker h_i \cong \ker(\varprojlim A_i \to \varprojlim B_i)`}</M>,
          assuming the limits exist.
        </p>
      </Exercise>

      <p>
        Implicit in the previous exercise is the idea that limits should somehow be understood
        as functors.
      </p>

      <Exercise num="1.6.J">
        <p>
          Make sense of the statement that “limits commute with limits” in a general category,
          and prove it. (Hint: recall that kernels are limits. The previous exercise should be a
          corollary of this one.)
        </p>
      </Exercise>

      <Proposition num="1.6.15" title="right adjoints commute with limits">
        <p>
          Suppose{' '}
          <M>{String.raw`(F \colon \mathcal{C} \to \mathcal{D}, G \colon \mathcal{D} \to \mathcal{C})`}</M>{' '}
          is a pair of adjoint functors. If <M>{String.raw`A = \varprojlim A_i`}</M> is a limit
          in <M>{String.raw`\mathcal{D}`}</M> of a diagram indexed by{' '}
          <M>{String.raw`\mathcal{I}`}</M>, then{' '}
          <M>{String.raw`GA = \varprojlim GA_i`}</M> (with the corresponding maps{' '}
          <M>{String.raw`GA \to GA_i`}</M>) is a limit in <M>{String.raw`\mathcal{C}`}</M>.
        </p>
      </Proposition>

      <Proof>
        <p>
          We must show that <M>{String.raw`GA \to GA_i`}</M> satisfies the universal property of
          limits. Suppose we have maps <M>{String.raw`W \to GA_i`}</M> commuting with the maps
          of <M>{String.raw`\mathcal{I}`}</M>. We wish to show that there exists a unique{' '}
          <M>{String.raw`W \to GA`}</M> extending the <M>{String.raw`W \to GA_i`}</M>. By
          adjointness of <M>{String.raw`F`}</M> and <M>{String.raw`G`}</M>, we can restate this
          as: Suppose we have maps <M>{String.raw`FW \to A_i`}</M> commuting with the maps of{' '}
          <M>{String.raw`\mathcal{I}`}</M>. We wish to show that there exists a unique{' '}
          <M>{String.raw`FW \to A`}</M> extending the <M>{String.raw`FW \to A_i`}</M>. But this
          is precisely the universal property of the limit.
        </p>
      </Proof>

      <p>
        Of course, the dual statements to Exercise 1.6.J and Proposition 1.6.15 hold by the dual
        arguments.
      </p>

      <p>
        If <M>{String.raw`F`}</M> and <M>{String.raw`G`}</M> are additive functors between
        abelian categories, and <M>{String.raw`(F, G)`}</M> is an adjoint pair, then (as kernels
        are limits and cokernels are colimits) <M>{String.raw`G`}</M> is left-exact and{' '}
        <M>{String.raw`F`}</M> is right-exact.
      </p>

      <Exercise num="1.6.K">
        <p>
          Show that in <M>{String.raw`\mathit{Mod}_A`}</M>, colimits over filtered index
          categories are exact. (Your argument will apply without change to any abelian category
          whose objects can be interpreted as “sets with additional structure”.) Right-exactness
          follows from the above discussion, so the issue is left-exactness. (Possible hint:
          After you show that localization is exact, Exercise 1.6.F(a), or stalkification is
          exact, Exercise 2.6.D, in a hands-on way, you will be easily able to prove this.
          Conversely, if you do this exercise, those two will be easy.)
        </p>
      </Exercise>

      <Exercise num="1.6.L">
        <p>
          Show that filtered colimits commute with homology in{' '}
          <M>{String.raw`\mathit{Mod}_A`}</M>. Hint: use the FHHF Theorem (Exercise 1.6.H), and
          the previous Exercise.
        </p>
      </Exercise>

      <p>
        In light of Exercise 1.6.L, you may want to think about how limits (and colimits)
        commute with homology in general, and which way maps go. The statement of the FHHF
        Theorem should suggest the answer. (Are limits analogous to left-exact functors, or
        right-exact functors?) We won’t directly use this insight.
      </p>

      <p>
        Just as colimits are exact (not just right-exact) in especially good circumstances,
        limits are exact (not just left-exact) too. The following will be used twice in Chapter
        29.
      </p>

      <Exercise num="1.6.M">
        <p>Suppose</p>
        <MD>{String.raw`\begin{array}{ccccccccc}
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
0 & \longrightarrow & A_{n+1} & \longrightarrow & B_{n+1} & \longrightarrow & C_{n+1} & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
0 & \longrightarrow & A_n & \longrightarrow & B_n & \longrightarrow & C_n & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
 & & \vdots & & \vdots & & \vdots & & \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
0 & \longrightarrow & A_0 & \longrightarrow & B_0 & \longrightarrow & C_0 & \longrightarrow & 0 \\
 & & \big\downarrow & & \big\downarrow & & \big\downarrow & & \\
 & & 0 & & 0 & & 0 & &
\end{array}`}</MD>
        <p>
          is an inverse system of exact sequences of modules over a ring, such that the maps{' '}
          <M>{String.raw`A_{n+1} \to A_n`}</M> are surjective. (We say: “transition maps of the
          left term are surjective”.) Show that the limit
        </p>
        <Tagged tag="1.6.15.1">
          <MD>{String.raw`0 \longrightarrow \varprojlim A_n \longrightarrow \varprojlim B_n \longrightarrow \varprojlim C_n \longrightarrow 0`}</MD>
        </Tagged>
        <p>
          is also exact. (You will need to define the maps in (1.6.15.1).)
        </p>
      </Exercise>

      <Remark num="1.6.16" title="unimportant">
        <p>
          Based on these ideas, you may suspect that right-exact functors always commute with
          colimits. The fact that tensor product commutes with infinite direct sums (Exercise
          1.3.M) may reinforce this idea. Unfortunately, it is not true — “double dual”{' '}
          <M>{String.raw`\cdot^{\vee\vee} \colon \mathit{Vec}_k \to \mathit{Vec}_k`}</M> is
          covariant and right exact (why is it right-exact?), but does not commute with infinite
          direct sums, as <M>{String.raw`\oplus_{i=1}^{\infty}(k^{\vee\vee})`}</M> is not
          isomorphic to <M>{String.raw`(\oplus_{i=1}^{\infty} k)^{\vee\vee}`}</M>.
        </p>
      </Remark>

      <p id="n1.6.17">
        <strong>1.6.17.</strong> <em>⋆Dreaming of <C id="derived-functor">derived
        functors</C>.</em> When you see a left-exact functor, you should always dream that you
        are seeing the end of a long exact sequence. If
      </p>

      <MD>{String.raw`0 \to M' \to M \to M'' \to 0`}</MD>

      <p>
        is an exact sequence in abelian category <M>{String.raw`\mathcal{A}`}</M>, and{' '}
        <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> is a left-exact functor, then
      </p>

      <MD>{String.raw`0 \to FM' \to FM \to FM''`}</MD>

      <p>
        is exact, and you should always dream that it should continue in some natural way. For
        example, the next term should depend only on <M>{String.raw`M'`}</M>, call it{' '}
        <M>{String.raw`R^1FM'`}</M>, and if it is zero, then{' '}
        <M>{String.raw`FM \to FM''`}</M> is an epimorphism. This remark holds true for
        left-exact and contravariant functors too. In good cases, such a continuation exists,
        and is incredibly useful. We will discuss this in Chapter 23.
      </p>
    </Section>
  )
}
