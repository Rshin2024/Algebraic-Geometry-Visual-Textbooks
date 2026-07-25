import { useState, type ReactNode } from 'react'
import {
  M, MD, Section, C, Expand, Ref, Exercise,
  WidgetFrame, Row, Choice, Stepper, Toggle, Readout, Diagram,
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

/** Tensor-hom adjunction, made countable. */
function TensorHomWidget() {
  const [m, setM] = useState(2)
  const [n, setN] = useState(2)
  const [p, setP] = useState(2)
  const [side, setSide] = useState<'left' | 'right'>('left')
  // Over a field k with |k| = 2, count k-linear maps between coordinate spaces.
  const q = 2
  const left = q ** (m * n * p)
  const right = q ** (m * (n * p))
  return (
    <WidgetFrame
      title="Hom(M ⊗ N, P) ↔ Hom(M, Hom(N, P))"
      onReset={() => { setM(2); setN(2); setP(2); setSide('left') }}
      caption={
        <>
          An adjunction is a bijection{' '}
          <M>{String.raw`\operatorname{Mor}_{\mathcal{B}}(F(A), B) \to \operatorname{Mor}_{\mathcal{A}}(A, G(B))`}</M>{' '}
          that is natural in both slots. The tensor-hom adjunction is the model case: a bilinear
          map out of <M>{String.raw`M \times N`}</M> is the same thing as a linear map from{' '}
          <M>{String.raw`M`}</M> into the space of linear maps out of <M>{String.raw`N`}</M>.
          Counting over <M>{String.raw`\F_2`}</M>, both sides have the same size, for every
          choice of dimensions.
        </>
      }
    >
      <Row>
        <Stepper label={<>dim <M>{String.raw`M`}</M></>} value={m} onChange={setM} min={1} max={3} />
        <Stepper label={<>dim <M>{String.raw`N`}</M></>} value={n} onChange={setN} min={1} max={3} />
        <Stepper label={<>dim <M>{String.raw`P`}</M></>} value={p} onChange={setP} min={1} max={3} />
        <Choice
          value={side}
          onChange={setSide}
          options={[
            { value: 'left', label: 'Hom(M⊗N, P)' },
            { value: 'right', label: 'Hom(M, Hom(N,P))' },
          ]}
        />
      </Row>
      <p className="mt-2 text-center text-[13px]">
        <M>{String.raw`\dim = ${m * n * p}`}</M>, so both sides have{' '}
        <M>{String.raw`2^{${m * n * p}} = ${side === 'left' ? left : right}`}</M> elements over{' '}
        <M>{String.raw`\F_2`}</M>.
      </p>
      <Diagram
        nodes={[
          { id: 'A', at: [0, 0], label: 'M' },
          { id: 'FA', at: [1, 0], label: 'M ⊗ N' },
          { id: 'GB', at: [0, 1], label: 'Hom(N, P)' },
          { id: 'B', at: [1, 1], label: 'P' },
        ]}
        arrows={[
          { from: 'FA', to: 'B', label: 'g' },
          { from: 'A', to: 'GB', label: 'τ(g)' },
          { from: 'A', to: 'FA', label: '⊗ N' },
          { from: 'B', to: 'GB', label: 'Hom(N, −)' },
        ]}
      />
    </WidgetFrame>
  )
}

/** Groupification: adjoin formal differences and watch what collapses. */
function GroupificationWidget() {
  const [example, setExample] = useState<'plus' | 'times' | 'already'>('plus')
  const [a, setA] = useState(3)
  const [b, setB] = useState(5)
  const info = {
    plus: {
      S: '(ℤ≥0, +)',
      G: 'ℤ',
      pair: `(${a}, ${b})`,
      value: `${a} − ${b} = ${a - b}`,
      note: 'Pairs (a,b) thought of as a − b, with (a,b) ∼ (c,d) when a + d + e = b + c + e for some e.',
    },
    times: {
      S: '(ℤ>0, ×)',
      G: 'ℚ>0',
      pair: `(${a}, ${b})`,
      value: `${a} / ${b}`,
      note: 'The same construction written multiplicatively: pairs (a,b) thought of as a/b.',
    },
    already: {
      S: '(ℤ, +)',
      G: 'ℤ',
      pair: `(${a}, ${b})`,
      value: `${a} − ${b} = ${a - b}`,
      note: 'If the semigroup is already a group, the identity morphism is a groupification (Exercise 1.5.F) — nothing new is created.',
    },
  }[example]

  return (
    <WidgetFrame
      title="Groupification"
      onReset={() => { setExample('plus'); setA(3); setB(5) }}
      caption={
        <>
          Groupification is the left adjoint of the forgetful functor from groups to abelian
          semigroups. That single sentence is the whole content of the construction: it is
          initial among maps to abelian groups, so anything you can do with{' '}
          <M>{String.raw`S`}</M> inside a group, you can already do inside{' '}
          <M>{String.raw`H(S)`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={example}
          onChange={setExample}
          options={[
            { value: 'plus', label: 'ℤ≥0 under +' },
            { value: 'times', label: 'ℤ>0 under ×' },
            { value: 'already', label: 'already a group' },
          ]}
        />
        <Stepper label="a" value={a} onChange={setA} min={1} max={9} />
        <Stepper label="b" value={b} onChange={setB} min={1} max={9} />
        <Readout label={`${info.S} ⇝`} value={info.G} />
      </Row>
      <p className="mt-2 text-center font-mono text-[13px] text-stone-800">
        {info.pair} ⟼ {info.value}
      </p>
      <Diagram
        nodes={[
          { id: 'S', at: [0, 0], label: 'S' },
          { id: 'G', at: [1, 0], label: 'H(S)' },
          { id: 'Gp', at: [1, 1], label: 'G′' },
        ]}
        arrows={[
          { from: 'S', to: 'G', label: 'π' },
          { from: 'S', to: 'Gp' },
          { from: 'G', to: 'Gp', label: '∃!', dash: true },
        ]}
      />
      <p className="mt-1 text-[12.5px] text-stone-600">{info.note}</p>
    </WidgetFrame>
  )
}

/** Unit and counit, and the two triangle identities. */
function UnitCounitWidget() {
  const [show, setShow] = useState<'unit' | 'counit'>('unit')
  const [tri, setTri] = useState(false)
  return (
    <WidgetFrame
      title="Unit, counit, and the two triangles"
      onReset={() => { setShow('unit'); setTri(false) }}
      caption={
        <>
          Every adjunction is packaged by two natural transformations:{' '}
          <M>{String.raw`\eta \colon \id_{\mathcal{A}} \to GF`}</M> and{' '}
          <M>{String.raw`\epsilon \colon FG \to \id_{\mathcal{B}}`}</M>. Exercise 1.5.B says the
          bijection <M>{String.raw`\tau`}</M> is just “compose with{' '}
          <M>{String.raw`\eta`}</M>” one way and “compose with <M>{String.raw`\epsilon`}</M>”
          the other; §1.5.1 says the two triangle identities recover the adjunction.
        </>
      }
    >
      <Row>
        <Choice
          value={show}
          onChange={setShow}
          options={[
            { value: 'unit', label: 'unit η' },
            { value: 'counit', label: 'counit ε' },
          ]}
        />
        <Toggle label="show the triangle identity" value={tri} onChange={setTri} />
      </Row>
      {show === 'unit' ? (
        <Diagram
          nodes={[
            { id: 'A', at: [0, 0], label: 'A' },
            { id: 'GFA', at: [1, 0], label: 'GF(A)' },
            { id: 'GB', at: [2, 0], label: 'G(B)' },
          ]}
          arrows={[
            { from: 'A', to: 'GFA', label: 'η_A' },
            { from: 'GFA', to: 'GB', label: 'Gg' },
          ]}
        />
      ) : (
        <Diagram
          nodes={[
            { id: 'FA', at: [0, 0], label: 'F(A)' },
            { id: 'FGB', at: [1, 0], label: 'FG(B)' },
            { id: 'B', at: [2, 0], label: 'B' },
          ]}
          arrows={[
            { from: 'FA', to: 'FGB', label: 'Ff' },
            { from: 'FGB', to: 'B', label: 'ε_B' },
          ]}
        />
      )}
      {tri && (
        <p className="text-center text-[13px]">
          <M>{String.raw`G\epsilon \circ \eta G = \id_G \qquad \text{and} \qquad \epsilon F \circ F\eta = \id_F`}</M>
        </p>
      )}
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S15() {
  return (
    <Section num="1.5" title="Adjoints">
      <p>
        We next come to a very useful notion closely related to universal properties. Just as a
        universal property “essentially” (up to unique isomorphism) determines an object in a
        category (assuming such an object exists), “<C id="adjoint-functor">adjoints</C>”
        essentially determine a functor (again, assuming it exists). Two covariant functors{' '}
        <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> and{' '}
        <M>{String.raw`G \colon \mathcal{B} \to \mathcal{A}`}</M> are{' '}
        <strong>adjoint</strong> if there is a natural bijection for all{' '}
        <M>{String.raw`A \in \mathcal{A}`}</M> and <M>{String.raw`B \in \mathcal{B}`}</M>
      </p>

      <Tagged tag="1.5.0.1">
        <MD>{String.raw`\tau_{AB} \colon \operatorname{Mor}_{\mathcal{B}}(F(A), B) \to \operatorname{Mor}_{\mathcal{A}}(A, G(B)).`}</MD>
      </Tagged>

      <p>
        We say that <M>{String.raw`(F, G)`}</M> form an <strong>adjoint pair</strong>, and that{' '}
        <M>{String.raw`F`}</M> is <strong>left-adjoint</strong> to <M>{String.raw`G`}</M> (and{' '}
        <M>{String.raw`G`}</M> is <strong>right-adjoint</strong> to <M>{String.raw`F`}</M>). We
        say <M>{String.raw`F`}</M> is a <strong>left adjoint</strong> (and{' '}
        <M>{String.raw`G`}</M> is a <strong>right adjoint</strong>). By “natural” we mean the
        following. For all <M>{String.raw`f \colon A \to A'`}</M> in{' '}
        <M>{String.raw`\mathcal{A}`}</M>, we require
      </p>

      <Tagged tag="1.5.0.2">
        <MD>{String.raw`\begin{array}{ccc}
\operatorname{Mor}_{\mathcal{B}}(F(A'), B) & \xrightarrow{\;Ff^*\;} & \operatorname{Mor}_{\mathcal{B}}(F(A), B) \\
{\scriptstyle \tau_{A'B}}\big\downarrow & & \big\downarrow{\scriptstyle \tau_{AB}} \\
\operatorname{Mor}_{\mathcal{A}}(A', G(B)) & \xrightarrow[\;f^*\;]{} & \operatorname{Mor}_{\mathcal{A}}(A, G(B))
\end{array}`}</MD>
      </Tagged>

      <p>
        to commute, and for all <M>{String.raw`g \colon B \to B'`}</M> in{' '}
        <M>{String.raw`\mathcal{B}`}</M> we want a similar commutative diagram to commute. (Here{' '}
        <M>{String.raw`f^*`}</M> is the map induced by <M>{String.raw`f \colon A \to A'`}</M>,
        and <M>{String.raw`Ff^*`}</M> is the map induced by{' '}
        <M>{String.raw`Ff \colon F(A) \to F(A')`}</M>.)
      </p>

      <Exercise num="1.5.A">
        <p>Write down what this diagram should be.</p>
      </Exercise>

      <Exercise num="1.5.B">
        <p>
          Show that the map <M>{String.raw`\tau_{AB}`}</M> (1.5.0.1) has the following
          properties. For each <M>{String.raw`A`}</M> there is a map{' '}
          <M>{String.raw`\eta_A \colon A \to GF(A)`}</M> so that for any{' '}
          <M>{String.raw`g \colon F(A) \to B`}</M>, the corresponding{' '}
          <M>{String.raw`\tau_{AB}(g) \colon A \to G(B)`}</M> is given by the composition
        </p>
        <MD>{String.raw`A \xrightarrow{\;\eta_A\;} GF(A) \xrightarrow{\;Gg\;} G(B).`}</MD>
        <p>
          Similarly, there is a map <M>{String.raw`\epsilon_B \colon FG(B) \to B`}</M> for each{' '}
          <M>{String.raw`B`}</M> so that for any <M>{String.raw`f \colon A \to G(B)`}</M>, the
          corresponding map <M>{String.raw`\tau^{-1}_{AB}(f) \colon F(A) \to B`}</M> is given by
          the composition
        </p>
        <MD>{String.raw`F(A) \xrightarrow{\;Ff\;} FG(B) \xrightarrow{\;\epsilon_B\;} B.`}</MD>
      </Exercise>

      <Expand kind="widget" title="Unit and counit: the two halves of an adjunction">
        <p>
          The bijection <M>{String.raw`\tau`}</M> looks like extra data, but it is generated by
          two universal maps. Flip between them below; each direction of{' '}
          <M>{String.raw`\tau`}</M> is nothing but a composition with one of them.
        </p>
        <UnitCounitWidget />
      </Expand>

      <p>Here is a key example of an adjoint pair.</p>

      <Exercise num="1.5.C">
        <p>
          Suppose <M>{String.raw`M`}</M>, <M>{String.raw`N`}</M>, and <M>{String.raw`P`}</M> are{' '}
          <M>{String.raw`A`}</M>-modules (where <M>{String.raw`A`}</M> is a ring). Describe a
          bijection{' '}
          <M>{String.raw`\Hom_A(M \otimes_A N, P) \leftrightarrow \Hom_A(M, \Hom_A(N, P))`}</M>.
          (Hint: try to use the universal property of <M>{String.raw`\otimes`}</M>.)
        </p>
      </Exercise>

      <Exercise num="1.5.D">
        <p>
          Show that <M>{String.raw`(\cdot) \otimes_A N`}</M> and{' '}
          <M>{String.raw`\Hom_A(N, \cdot)`}</M> are adjoint functors.
        </p>
      </Exercise>

      <Expand kind="widget" title="Count both sides of the tensor–hom adjunction">
        <p>
          Adjointness is a statement about hom-sets, so the cheapest way to believe it is to
          count them. Over a two-element field, both sides are finite and you can watch them
          match for every choice of dimensions.
        </p>
        <TensorHomWidget />
      </Expand>

      <Exercise num="1.5.E">
        <p>
          Suppose <M>{String.raw`B \to A`}</M> is a morphism of rings. If{' '}
          <M>{String.raw`M`}</M> is an <M>{String.raw`A`}</M>-module, you can create a{' '}
          <M>{String.raw`B`}</M>-module <M>{String.raw`M_B`}</M> by considering it as a{' '}
          <M>{String.raw`B`}</M>-module. This gives a functor{' '}
          <M>{String.raw`\cdot_B \colon \mathit{Mod}_A \to \mathit{Mod}_B`}</M>. Show that this
          functor is right-adjoint to <M>{String.raw`\cdot \otimes_B A`}</M>. In other words,
          describe a bijection
        </p>
        <MD>{String.raw`\Hom_A(N \otimes_B A, M) \cong \Hom_B(N, M_B)`}</MD>
        <p>
          functorial in both arguments. (This adjoint pair is very important, and is the key
          player in Chapter 16.)
        </p>
      </Exercise>

      <p id="n1.5.1">
        <strong>1.5.1.</strong> <em>⋆Fancier remarks we won’t use.</em> You can check that the
        left adjoint determines the right adjoint up to natural isomorphism, and vice versa. The
        maps <M>{String.raw`\eta_A`}</M> and <M>{String.raw`\epsilon_B`}</M> of Exercise 1.5.B
        are called the <strong>unit</strong> and <strong>counit</strong> of the adjunction. This
        leads to a different characterization of adjunction. Suppose functors{' '}
        <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M> and{' '}
        <M>{String.raw`G \colon \mathcal{B} \to \mathcal{A}`}</M> are given, along with natural
        transformations <M>{String.raw`\eta \colon \id_{\mathcal{A}} \to GF`}</M> and{' '}
        <M>{String.raw`\epsilon \colon FG \to \id_{\mathcal{B}}`}</M> with the property that{' '}
        <M>{String.raw`G\epsilon \circ \eta G = \id_G`}</M> (for each{' '}
        <M>{String.raw`B \in \mathcal{B}`}</M>, the composition of{' '}
        <M>{String.raw`\eta_{G(B)} \colon G(B) \to GFG(B)`}</M> and{' '}
        <M>{String.raw`G(\epsilon_B) \colon GFG(B) \to G(B)`}</M> is the identity) and{' '}
        <M>{String.raw`\epsilon F \circ F\eta = \id_F`}</M>. Then you can check that{' '}
        <M>{String.raw`F`}</M> is left-adjoint to <M>{String.raw`G`}</M>. These facts aren’t
        hard to check, so if you want to use them, you should verify everything for yourself.
      </p>

      <p id="n1.5.2">
        <strong>1.5.2.</strong> <em>Examples from other fields.</em> For those familiar with
        representation theory: Frobenius reciprocity may be understood in terms of adjoints.
        Suppose <M>{String.raw`V`}</M> is a finite-dimensional representation of a finite group{' '}
        <M>{String.raw`G`}</M>, and <M>{String.raw`W`}</M> is a representation of a subgroup{' '}
        <M>{String.raw`H < G`}</M>. Then induction and restriction are an adjoint pair{' '}
        <M>{String.raw`(\mathrm{Ind}^G_H, \mathrm{Res}^G_H)`}</M> between the category of{' '}
        <M>{String.raw`G`}</M>-modules and the category of <M>{String.raw`H`}</M>-modules.
      </p>

      <p>
        Topologists’ favorite adjoint pair may be the suspension functor and the loop space
        functor.
      </p>

      <p id="n1.5.3">
        <strong>1.5.3.</strong> <em>Example: groupification of abelian semigroups.</em> Here is
        another motivating example: getting an abelian group from an abelian semigroup. (An{' '}
        <strong><C id="abelian-semigroup">abelian semigroup</C></strong> is just like an abelian
        group, except we don’t require an identity or an inverse. Morphisms of abelian
        semigroups are maps of sets preserving the binary operation. One example is the
        non-negative integers <M>{String.raw`\Z_{\ge 0} = \{0, 1, 2, \ldots\}`}</M> under
        addition. Another is the positive integers <M>{String.raw`1, 2, \ldots`}</M> under
        multiplication. You may enjoy groupifying both.) From an abelian semigroup, you can
        create an abelian group. In our examples, from the nonnegative{' '}
        <M>{String.raw`(\Z_{\ge 0}, +)`}</M>, we create the integers <M>{String.raw`\Z`}</M>,
        and from the positive integers under multiplication{' '}
        <M>{String.raw`(\Z_{> 0}, \times)`}</M>, we create the positive rationals{' '}
        <M>{String.raw`\Q_{> 0}`}</M>. Here is a formalization of that notion. A{' '}
        <strong><C id="groupification">groupification</C></strong> of a semigroup{' '}
        <M>{String.raw`S`}</M> is a map of abelian semigroups{' '}
        <M>{String.raw`\pi \colon S \to G`}</M> such that <M>{String.raw`G`}</M> is an abelian
        group, and any map of abelian semigroups from <M>{String.raw`S`}</M> to an abelian group{' '}
        <M>{String.raw`G'`}</M> factors uniquely through <M>{String.raw`G`}</M>:
      </p>

      <Diagram
        nodes={[
          { id: 'S', at: [0, 0], label: 'S' },
          { id: 'G', at: [1, 0], label: 'G' },
          { id: 'Gp', at: [1, 1], label: 'G′' },
        ]}
        arrows={[
          { from: 'S', to: 'G', label: 'π' },
          { from: 'S', to: 'Gp' },
          { from: 'G', to: 'Gp', label: '∃!', dash: true },
        ]}
      />

      <p>
        (Perhaps “abelian groupification” would be more precise than “groupification”.)
      </p>

      <Exercise num="1.5.F" title="an abelian group is groupified by itself">
        <p>
          Show that if an abelian semigroup is already a group then the identity morphism is the
          groupification. (More correct: the identity morphism is a groupification.) Note that
          you don’t need to construct groupification (or even know that it exists in general) to
          solve this exercise.
        </p>
      </Exercise>

      <Exercise num="1.5.G">
        <p>
          Construct the “groupification functor” <M>{String.raw`H`}</M> from the category of
          nonempty abelian semigroups to the category of abelian groups. (One possible
          construction: given an abelian semigroup <M>{String.raw`S`}</M>, the elements of its
          groupification <M>{String.raw`H(S)`}</M> are ordered pairs{' '}
          <M>{String.raw`(a, b) \in S \times S`}</M>, which you may think of as{' '}
          <M>{String.raw`a - b`}</M>, with the equivalence that{' '}
          <M>{String.raw`(a, b) \sim (c, d)`}</M> if{' '}
          <M>{String.raw`a + d + e = b + c + e`}</M> for some <M>{String.raw`e \in S`}</M>.
          Describe addition in this group, and show that it satisfies the properties of an
          abelian group. Describe the abelian semigroup map{' '}
          <M>{String.raw`S \to H(S)`}</M>.) Let <M>{String.raw`F`}</M> be the forgetful functor
          from the category of abelian groups <M>{String.raw`\mathit{Ab}`}</M> to the category
          of abelian semigroups. Show that <M>{String.raw`H`}</M> is left-adjoint to{' '}
          <M>{String.raw`F`}</M>.
        </p>
      </Exercise>

      <p>
        (Here is the general idea for experts: We have a full subcategory of a category. We want
        to “project” from the category to the subcategory. We have
      </p>

      <MD>{String.raw`\operatorname{Mor}_{\text{category}}(S, H) = \operatorname{Mor}_{\text{subcategory}}(G, H)`}</MD>

      <p>
        automatically; thus we are describing the left adjoint to the forgetful functor. How the
        argument worked: we constructed something which was in the smaller category, which
        automatically satisfies the universal property.)
      </p>

      <Expand kind="widget" title="Groupify something by hand">
        <p>
          “Adjoint to a forgetful functor” is the pattern by which we will later get groups from
          semigroups, sheaves from presheaves, and localizations from rings. All of them work
          exactly like the widget below: you add the least amount of new material needed, and
          the universal property certifies that you added no more.
        </p>
        <GroupificationWidget />
      </Expand>

      <Exercise num="1.5.H" title="cf. Exercise 1.5.E">
        <p>
          The purpose of this exercise is to give you more practice with “adjoints of forgetful
          functors”, the means by which we get groups from semigroups, and sheaves from
          presheaves. Suppose <M>{String.raw`A`}</M> is a ring, and <M>{String.raw`S`}</M> is a
          multiplicative subset. Then <M>{String.raw`S^{-1}A`}</M>-modules are a fully faithful
          subcategory (<Ref to="/ch01#n1.2.15">§1.2.15</Ref>) of the category of{' '}
          <M>{String.raw`A`}</M>-modules (via the obvious inclusion{' '}
          <M>{String.raw`\mathit{Mod}_{S^{-1}A} \into \mathit{Mod}_A`}</M>). Then{' '}
          <M>{String.raw`\mathit{Mod}_A \to \mathit{Mod}_{S^{-1}A}`}</M> can be interpreted as
          an adjoint to the forgetful functor{' '}
          <M>{String.raw`\mathit{Mod}_{S^{-1}A} \to \mathit{Mod}_A`}</M>. State and prove the
          correct statements.
        </p>
        <p>
          (Here is the larger story. Every <M>{String.raw`S^{-1}A`}</M>-module is an{' '}
          <M>{String.raw`A`}</M>-module, and this is an injective map, so we have a covariant
          forgetful functor{' '}
          <M>{String.raw`F \colon \mathit{Mod}_{S^{-1}A} \to \mathit{Mod}_A`}</M>. In fact this
          is a fully faithful functor: it is injective on objects, and the morphisms between any
          two <M>{String.raw`S^{-1}A`}</M>-modules <em>as <M>{String.raw`A`}</M>-modules</em>{' '}
          are just the same when they are considered as{' '}
          <M>{String.raw`S^{-1}A`}</M>-modules. Then there is a functor{' '}
          <M>{String.raw`G \colon \mathit{Mod}_A \to \mathit{Mod}_{S^{-1}A}`}</M>, which might
          reasonably be called “localization with respect to <M>{String.raw`S`}</M>”, which is
          left-adjoint to the forgetful functor. Translation: If <M>{String.raw`M`}</M> is an{' '}
          <M>{String.raw`A`}</M>-module, and <M>{String.raw`N`}</M> is an{' '}
          <M>{String.raw`S^{-1}A`}</M>-module, then <M>{String.raw`\operatorname{Mor}(GM, N)`}</M>{' '}
          (morphisms as <M>{String.raw`S^{-1}A`}</M>-modules, which are the same as morphisms as{' '}
          <M>{String.raw`A`}</M>-modules) are in natural bijection with{' '}
          <M>{String.raw`\operatorname{Mor}(M, FN)`}</M> (morphisms as{' '}
          <M>{String.raw`A`}</M>-modules).)
        </p>
      </Exercise>

      <p>Here is a table of most of the adjoints that will come up for us.</p>

      <div className="my-4 overflow-x-auto">
        <table className="mx-auto border-collapse text-[12.5px] leading-snug">
          <thead>
            <tr className="bg-stone-100">
              <th className="border border-stone-400 px-2 py-1 text-left font-normal">situation</th>
              <th className="border border-stone-400 px-2 py-1 text-left font-normal">
                category <M>{String.raw`\mathcal{A}`}</M>
              </th>
              <th className="border border-stone-400 px-2 py-1 text-left font-normal">
                category <M>{String.raw`\mathcal{B}`}</M>
              </th>
              <th className="border border-stone-400 px-2 py-1 text-left font-normal">
                left adjoint <M>{String.raw`F \colon \mathcal{A} \to \mathcal{B}`}</M>
              </th>
              <th className="border border-stone-400 px-2 py-1 text-left font-normal">
                right adjoint <M>{String.raw`G \colon \mathcal{B} \to \mathcal{A}`}</M>
              </th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                <M>{String.raw`A`}</M>-modules (Ex. 1.5.D)
              </td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{Mod}_A`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{Mod}_A`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`(\cdot) \otimes_A N`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\Hom_A(N, \cdot)`}</M></td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                ring maps <M>{String.raw`B \to A`}</M> (Ex. 1.5.E)
              </td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{Mod}_B`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{Mod}_A`}</M></td>
              <td className="border border-stone-400 px-2 py-1">
                <M>{String.raw`(\cdot) \otimes_B A`}</M><br />(extension of scalars)
              </td>
              <td className="border border-stone-400 px-2 py-1">
                <M>{String.raw`M \mapsto M_B`}</M><br />(restriction of scalars)
              </td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                (pre)sheaves on a topological space <M>{String.raw`X`}</M> (Ex. 2.4.L)
              </td>
              <td className="border border-stone-400 px-2 py-1">
                presheaves on <M>{String.raw`X`}</M>
              </td>
              <td className="border border-stone-400 px-2 py-1">
                sheaves on <M>{String.raw`X`}</M>
              </td>
              <td className="border border-stone-400 px-2 py-1">sheafification</td>
              <td className="border border-stone-400 px-2 py-1">forgetful</td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">(semi)groups (§1.5.3)</td>
              <td className="border border-stone-400 px-2 py-1">semigroups</td>
              <td className="border border-stone-400 px-2 py-1">groups</td>
              <td className="border border-stone-400 px-2 py-1">groupification</td>
              <td className="border border-stone-400 px-2 py-1">forgetful</td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                sheaves, <M>{String.raw`\pi \colon X \to Y`}</M> (Ex. 2.7.B)
              </td>
              <td className="border border-stone-400 px-2 py-1">sheaves on <M>{String.raw`Y`}</M></td>
              <td className="border border-stone-400 px-2 py-1">sheaves on <M>{String.raw`X`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi^{-1}`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi_*`}</M></td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                sheaves of abelian groups or <M>{String.raw`\sO`}</M>-modules, open embeddings{' '}
                <M>{String.raw`\pi \colon U \into Y`}</M> (Ex. 2.7.G)
              </td>
              <td className="border border-stone-400 px-2 py-1">sheaves on <M>{String.raw`U`}</M></td>
              <td className="border border-stone-400 px-2 py-1">sheaves on <M>{String.raw`Y`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi_!`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi^{-1}`}</M></td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                quasicoherent sheaves, <M>{String.raw`\pi \colon X \to Y`}</M> (Prop. 16.3.6)
              </td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{QCoh}_Y`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{QCoh}_X`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi^*`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi_*`}</M></td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                ring maps <M>{String.raw`B \to A`}</M> (Ex. 30.3.A)
              </td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{Mod}_A`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{Mod}_B`}</M></td>
              <td className="border border-stone-400 px-2 py-1">
                <M>{String.raw`M \mapsto M_B`}</M><br />(restriction of scalars)
              </td>
              <td className="border border-stone-400 px-2 py-1">
                <M>{String.raw`N \mapsto \Hom_B(A, N)`}</M>
              </td>
            </tr>
            <tr>
              <td className="border border-stone-400 px-2 py-1">
                quasicoherent sheaves, affine <M>{String.raw`\pi \colon X \to Y`}</M> (Ex. 30.3.B(b))
              </td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{QCoh}_X`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\mathit{QCoh}_Y`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi_*`}</M></td>
              <td className="border border-stone-400 px-2 py-1"><M>{String.raw`\pi^!_{\mathrm{sh}}`}</M></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Other examples will also come up, such as the adjoint pair{' '}
        <M>{String.raw`(\sim, \Gamma_\bullet)`}</M> between graded modules over a graded ring,
        and quasicoherent sheaves on the corresponding projective scheme (§15.4).
      </p>

      <p id="n1.5.4">
        <strong>1.5.4.</strong> <em>Useful comment for experts.</em> One last comment only for
        people who have seen adjoints before: If <M>{String.raw`(F, G)`}</M> is an adjoint pair
        of functors, then <M>{String.raw`F`}</M> commutes with colimits, and{' '}
        <M>{String.raw`G`}</M> commutes with limits. Also, limits commute with limits and
        colimits commute with colimits. We will prove these facts (and a little more) in{' '}
        <Ref to="/ch01#n1.6.12">§1.6.12</Ref>.
      </p>
    </Section>
  )
}
