import { useState } from 'react'
import {
  M, MD, Section, Exercise, C, Expand, RunIn,
  WidgetFrame, Row, Choice, Toggle, Readout, Diagram, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

const PROPS: { key: string; name: string; ok: boolean; why: string }[] = [
  { key: 'oe', name: 'open embedding', ok: true, why: 'ψ⁻¹(Y) ⊂ X does the job (Exercise 7.1.B).' },
  { key: 'ce', name: 'closed embedding', ok: true, why: 'A ⊗_B (B/I) = A/Iᵉ (§9.2 (3)).' },
  { key: 'qc', name: 'quasicompact', ok: true, why: 'Exercise 9.4.B(a).' },
  { key: 'qs', name: 'quasiseparated', ok: true, why: 'Exercise 9.4.B(b).' },
  { key: 'aff', name: 'affine morphism', ok: true, why: 'Exercise 9.4.B(c).' },
  { key: 'fin', name: 'finite', ok: true, why: 'Exercise 9.4.B(d).' },
  { key: 'int', name: 'integral', ok: true, why: 'Exercise 9.4.B(e).' },
  { key: 'lft', name: 'locally of finite type', ok: true, why: 'Exercise 9.4.B(f).' },
  { key: 'ft', name: 'finite type', ok: true, why: 'Exercise 9.4.B(g).' },
  { key: 'qf', name: 'quasifinite', ok: true, why: 'Exercise 9.4.C — even though “finite fibers” alone is not preserved!' },
  { key: 'sur', name: 'surjective', ok: true, why: 'Exercise 9.4.D: k₁ ⊗_{k₃} k₂ ≠ 0.' },
  { key: 'ff', name: 'finite fibers', ok: false, why: 'Spec Q̄ → Spec Q has one point in each fiber; after base change by itself the fiber is all of Gal(Q̄/Q).' },
  { key: 'inj', name: 'injective', ok: false, why: 'Spec C → Spec R is a bijection, but its base change by itself is Spec C ⊔ Spec C → Spec C. Fixed in §9.5.24 by “universally injective”.' },
  { key: 'irrf', name: 'irreducible fibers', ok: false, why: 'Same example: the fibers break up. Fixed in §9.5 by passing to geometric fibers.' },
  { key: 'redf', name: 'reduced fibers', ok: false, why: 'k(u) ⊗_{k(uᵖ)} k(u) in characteristic p (Exercise 9.5.A).' },
]

function PreservedPropertiesWidget() {
  const [key, setKey] = useState('inj')
  const p = PROPS.find((q) => q.key === key)!
  const [onlyBad, setOnlyBad] = useState(false)
  const shown = onlyBad ? PROPS.filter((q) => !q.ok) : PROPS
  return (
    <WidgetFrame
      title="Preserved, or not, by base change"
      onReset={() => { setKey('inj'); setOnlyBad(false) }}
      caption={
        <>
          Vakil’s slogan: a property of morphisms “cannot be reasonable if it is not preserved by base
          change”. The four red entries are exactly the ones §9.5 goes back and repairs.
        </>
      }
    >
      <Row>
        <Toggle label="show only the failures" value={onlyBad} onChange={setOnlyBad} />
        <Readout label="verdict" value={p.ok ? 'preserved' : 'NOT preserved'} />
      </Row>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {shown.map((q) => (
          <button
            key={q.key}
            type="button"
            onClick={() => setKey(q.key)}
            className={`rounded border px-2 py-0.5 text-[12px] ${
              q.key === key
                ? 'border-violet-500 bg-violet-600 text-white'
                : q.ok
                  ? 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                  : 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100'
            }`}
          >
            {q.name}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[13.5px] text-stone-700">{p.why}</p>
    </WidgetFrame>
  )
}

/** Spec C → Spec R loses injectivity after base change by itself. */
function InjectivityLostWidget() {
  const [pulled, setPulled] = useState(false)
  return (
    <WidgetFrame
      title="Injectivity is not preserved"
      onReset={() => setPulled(false)}
      caption={
        <>
          <M>{String.raw`\Spec\C\to\Spec\R`}</M> is a bijection of one-point sets. Base change it by
          itself and the source becomes two points over one — the map is no longer injective. The
          repair is Definition 9.5.24.
        </>
      }
    >
      <Row>
        <Toggle label="base change by Spec C → Spec R" value={pulled} onChange={setPulled} />
        <Readout label="injective?" value={pulled ? 'no' : 'yes'} />
      </Row>
      <Diagram
        nodes={
          pulled
            ? [
                { id: 'A', at: [0, 0], label: 'Spec C ⊔ Spec C' },
                { id: 'B', at: [1, 0], label: 'Spec C' },
                { id: 'C', at: [0, 1], label: 'Spec C' },
                { id: 'D', at: [1, 1], label: 'Spec R' },
              ]
            : [
                { id: 'C', at: [0, 0], label: 'Spec C' },
                { id: 'D', at: [1, 0], label: 'Spec R' },
              ]
        }
        arrows={
          pulled
            ? [
                { from: 'A', to: 'B' },
                { from: 'A', to: 'C' },
                { from: 'B', to: 'D' },
                { from: 'C', to: 'D' },
              ]
            : [{ from: 'C', to: 'D', label: 'bijection' }]
        }
      />
      <NumberLine
        points={
          pulled
            ? [{ at: 0.32, label: 'x = i' }, { at: 0.68, label: 'x = −i' }]
            : [{ at: 0.5, label: 'the unique point' }]
        }
        label={<>the source, as a set</>}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S04() {
  return (
    <Section num="9.4" title="Properties preserved by base change">
      <p>
        All reasonable properties of morphisms are preserved under base change. (In fact, one might say
        that a property of morphisms cannot be reasonable if it is not preserved by base change, cf.
        §7.1.1.) We discuss this, and in §9.5 we will explain how to fix those that don’t fit this
        pattern.
      </p>
      <p>
        We have already shown that the notion of “open embedding” is preserved by base change (Exercise
        7.1.B). We did this by explicitly describing what the fibered product of an open embedding is:
        if <M>{String.raw`Y\hookrightarrow Z`}</M> is an open embedding, and{' '}
        <M>{String.raw`\psi\colon X\to Z`}</M> is any morphism, then we checked that the open subscheme{' '}
        <M>{String.raw`\psi^{-1}(Y)`}</M> of <M>{String.raw`X`}</M> satisfies the universal property of
        fibered products.
      </p>
      <p>
        We have also shown that the notion of “closed embedding” is preserved by base change (§9.2{' '}
        <strong>(3)</strong>). In other words, given a Cartesian diagram
      </p>
      <MD>{String.raw`\begin{array}{ccc}
W & \longrightarrow & Y\\[2pt]
\big\downarrow & & \big\uparrow{\scriptstyle\text{cl. emb.}}\\[2pt]
X & \longrightarrow & Z
\end{array}`}</MD>
      <p>
        where <M>{String.raw`Y\hookrightarrow Z`}</M> is a closed embedding,{' '}
        <M>{String.raw`W\to X`}</M> is as well.
      </p>

      <Exercise num="9.4.A" title="easy">
        <p>
          Show that locally principal closed subschemes (Definition 8.4.1) pull back to locally
          principal closed subschemes.
        </p>
      </Exercise>

      <p>Similarly, other important properties are preserved by base change.</p>

      <Exercise num="9.4.B">
        <p>Show that the following properties of morphisms are preserved by base change.</p>
        <ul className="ml-6 list-none space-y-0.5">
          <li>(a) quasicompact</li>
          <li>(b) <C id="quasiseparated">quasiseparated</C></li>
          <li>(c) affine morphism</li>
          <li>(d) finite</li>
          <li>(e) <C id="integral-morphism">integral</C></li>
          <li>(f) locally of finite type</li>
          <li>(g) finite type</li>
          <li>⋆⋆(h) locally of finite presentation</li>
          <li>⋆⋆(i) finite presentation</li>
        </ul>
      </Exercise>

      <Exercise num="9.4.C" star={1}>
        <p>
          Show that the notion of “<C id="quasifinite-morphism">quasifinite morphism</C>” (finite type +
          finite fibers, Definition 7.3.14) is preserved by base change. (Warning: the notion of “finite
          fibers” is not preserved by base change. <M>{String.raw`\Spec\overline{\Q}\to\Spec\Q`}</M>{' '}
          has finite fibers, but{' '}
          <M>{String.raw`\Spec\overline{\Q}\otimes_{\Q}\overline{\Q}\to\Spec\overline{\Q}`}</M> has one
          point for each element of <M>{String.raw`\mathrm{Gal}(\overline{\Q}/\Q)`}</M>, see Exercise
          9.2.E.) Hint: reduce to the case <M>{String.raw`\Spec A\to\Spec B`}</M>. Reduce to the case{' '}
          <M>{String.raw`\phi\colon\Spec A\to\Spec k`}</M>. By Exercise 7.4.D, such{' '}
          <M>{String.raw`\phi`}</M> are actually finite, and finiteness is preserved by base change.
        </p>
      </Exercise>

      <Exercise num="9.4.D">
        <p>
          Show that surjectivity is preserved by base change. (<strong>Surjectivity</strong> has its
          usual meaning: surjective as a map of sets.) You may end up showing that for any fields{' '}
          <M>{String.raw`k_1`}</M> and <M>{String.raw`k_2`}</M> containing <M>{String.raw`k_3`}</M>,{' '}
          <M>{String.raw`k_1\otimes_{k_3}k_2`}</M> is nonzero, and using the Axiom of Choice to find a{' '}
          <C id="maximal-ideal">maximal ideal</C> in <M>{String.raw`k_1\otimes_{k_3}k_2`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>9.4.1.</RunIn> On the other hand, injectivity is not preserved by base change — witness
        the bijection <M>{String.raw`\Spec\C\to\Spec\R`}</M>, which loses injectivity upon base change
        by <M>{String.raw`\Spec\C\to\Spec\R`}</M> (see Example 9.2.3). This can be rectified (see
        §9.5.24).
      </p>

      <Expand kind="widget" title="Watch injectivity break">
        <p>
          One switch: base change the bijection <M>{String.raw`\Spec\C\to\Spec\R`}</M> along itself and
          count points.
        </p>
        <InjectivityLostWidget />
      </Expand>

      <Exercise num="9.4.E" title="cf. Exercise 9.2.D">
        <p>
          Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are{' '}
          <C id="integral-scheme">integral</C> finite type{' '}
          <M>{String.raw`\overline{k}`}</M>-schemes. Show that{' '}
          <M>{String.raw`X\times_{\overline{k}}Y`}</M> is an integral finite type{' '}
          <M>{String.raw`\overline{k}`}</M>-scheme. (Once we define “<C id="variety">variety</C>”, this
          will become the important fact that the product of irreducible varieties over an algebraically
          closed field is an irreducible variety, Exercise 10.1.E. The fact that the base field{' '}
          <M>{String.raw`\overline{k}`}</M> is algebraically closed is important, see §9.5. See Exercise
          9.5.M for an improvement.) Hint: reduce to the case where <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are both affine, say <M>{String.raw`X=\Spec A`}</M> and{' '}
          <M>{String.raw`Y=\Spec B`}</M> with <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> integral
          domains. You might flip ahead to Easy Exercise 9.5.L to see how to do this. Suppose{' '}
          <M>{String.raw`\left(\sum a_i\otimes b_i\right)\left(\sum a'_j\otimes b'_j\right)=0`}</M> in{' '}
          <M>{String.raw`A\otimes_{\overline{k}}B`}</M> with{' '}
          <M>{String.raw`a_i, a'_j\in A`}</M>, <M>{String.raw`b_i, b'_j\in B`}</M>, where both{' '}
          <M>{String.raw`\{b_i\}`}</M> and <M>{String.raw`\{b'_j\}`}</M> are linearly independent over{' '}
          <M>{String.raw`\overline{k}`}</M>, and <M>{String.raw`a_1`}</M> and{' '}
          <M>{String.raw`a'_1`}</M> are nonzero. Show that{' '}
          <M>{String.raw`D(a_1a'_1)\subset\Spec A`}</M> is nonempty. By the Weak Nullstellensatz 3.2.4,
          there is a maximal <M>{String.raw`\fm\subset A`}</M> in{' '}
          <M>{String.raw`D(a_1a'_1)`}</M> with <M>{String.raw`A/\fm=\overline{k}`}</M>. By reducing
          modulo <M>{String.raw`\fm`}</M>, deduce{' '}
          <M>{String.raw`\left(\sum \overline{a_i}\otimes b_i\right)\left(\sum \overline{a'}_j\otimes b'_j\right)=0`}</M>{' '}
          in <M>{String.raw`B`}</M>, where the overline indicates residue modulo{' '}
          <M>{String.raw`\fm`}</M>. Show that this contradicts the fact that <M>{String.raw`B`}</M> is
          an integral domain.
        </p>
      </Exercise>

      <Exercise num="9.4.F">
        <p>
          If <M>{String.raw`P`}</M> is a property of morphisms preserved by base change and composition,
          and <M>{String.raw`X\to Y`}</M> and <M>{String.raw`X'\to Y'`}</M> are two morphisms of{' '}
          <M>{String.raw`S`}</M>-schemes with property <M>{String.raw`P`}</M>, show that{' '}
          <M>{String.raw`X\times_S X'\to Y\times_S Y'`}</M> has property <M>{String.raw`P`}</M> as well.
        </p>
      </Exercise>

      <Expand kind="widget" title="The scorecard">
        <p>
          Click through the properties this section certifies, and the four that need §9.5’s repairs.
        </p>
        <PreservedPropertiesWidget />
      </Expand>
    </Section>
  )
}
