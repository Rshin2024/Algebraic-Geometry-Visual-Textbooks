import { useState } from 'react'
import {
  M, MD, Section, Exercise, C, Expand, RunIn,
  WidgetFrame, Row, Choice, Slider, Readout, Toggle, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

type Atom = 'open' | 'var' | 'quot' | 'loc'

const ATOMS: Record<Atom, { name: string; map: string; result: string; note: string }> = {
  open: {
    name: '(1) open embedding',
    map: 'B → B_f  (Spec B_f ⊂ Spec B open)',
    result: 'A ⊗_B B_f  ≅  A_{φ(f)}',
    note: 'Base change by an open embedding just restricts to the preimage open set — this is the case we used to build fibered products at all.',
  },
  var: {
    name: '(2) add a variable',
    map: 'B → B[t]',
    result: 'A ⊗_B B[t]  ≅  A[t]',
    note: 'Adjoining a variable upstairs adjoins the same variable downstairs: A^n is pulled back from Spec Z[x_1,…,x_n].',
  },
  quot: {
    name: '(3) take a quotient',
    map: 'B → B/I',
    result: 'A ⊗_B (B/I)  ≅  A/I^e',
    note: 'The ideal is extended along φ. So a closed subscheme pulls back to a closed subscheme: “closed embeddings are preserved by base change”.',
  },
  loc: {
    name: '(4) localize',
    map: 'B → S^{-1}B',
    result: 'A ⊗_B (S^{-1}B)  ≅  φ(S)^{-1}A',
    note: 'Inverting elements downstairs inverts their images upstairs. Taking S = {1, f, f², …} gives distinguished opens; taking S = B ∖ {0} in a domain gives the generic point.',
  },
}

function AtomicBaseChangeWidget() {
  const [atom, setAtom] = useState<Atom>('quot')
  const a = ATOMS[atom]
  return (
    <WidgetFrame
      title="The four atomic base changes"
      onReset={() => setAtom('quot')}
      caption={
        <>
          Any ring map <M>{String.raw`B\to A`}</M> can be written as{' '}
          <M>{String.raw`B\to B[t_1,\dots]/I`}</M>, so (2) and (3) already compute every tensor
          product in principle; (1) says the computation is local, and (4) makes it practical.
        </>
      }
    >
      <Row>
        <Choice
          value={atom}
          onChange={setAtom}
          options={(Object.keys(ATOMS) as Atom[]).map((k) => ({
            value: k,
            label: ATOMS[k].name.slice(0, 3),
          }))}
        />
        <Readout label="type" value={a.name} />
      </Row>
      <p className="mt-2 font-mono text-[13px] text-stone-800">B → C&nbsp;&nbsp;is&nbsp;&nbsp;{a.map}</p>
      <p className="font-mono text-[13px] text-violet-800">{a.result}</p>
      <p className="mt-1 text-[13.5px] text-stone-700">{a.note}</p>
    </WidgetFrame>
  )
}

/** L ⊗_K L for a degree-n Galois extension: n copies of Spec L, a torsor over G. */
function GaloisTensorWidget() {
  const [n, setN] = useState(2)
  const [labelled, setLabelled] = useState(true)
  const pts = Array.from({ length: n }, (_, i) => ({
    at: n === 1 ? 0.5 : 0.12 + (i * 0.76) / (n - 1),
    label: labelled ? (n === 2 && i === 0 ? 'x = i' : n === 2 ? 'x = −i' : `σ${i + 1}`) : undefined,
  }))
  return (
    <WidgetFrame
      title="Spec of L ⊗_K L"
      onReset={() => { setN(2); setLabelled(true) }}
      caption={
        <>
          For <M>{String.raw`n = 2`}</M> this is exactly Example 9.2.3:{' '}
          <M>{String.raw`\C\otimes_{\R}\C\cong\C\times\C`}</M>, and the two points record the two
          ways of matching the “<M>{String.raw`i`}</M>” in one copy with the “<M>{String.raw`i`}</M>”
          in the other. In general the points form a torsor over the Galois group.
        </>
      }
    >
      <Row>
        <Slider label={<>degree <M>{String.raw`|G|`}</M></>} value={n} onChange={setN} min={1} max={8} />
        <Toggle label="label the points" value={labelled} onChange={setLabelled} />
        <Readout label="points" value={n} />
      </Row>
      <NumberLine points={pts} label={<>Spec (L ⊗_K L) ≅ Spec L^{n} — {n} disjoint copies of Spec L</>} />
    </WidgetFrame>
  )
}

/** Extending the base field: how Spec R[x]/(f) changes when you enlarge the field. */
type Poly = 'x2+1' | 'x2-2' | 'x2' | 'x3-x'
const POLYS: Record<Poly, { tex: string; overQ: string[]; overC: string[] }> = {
  'x2+1': { tex: 'x^2+1', overQ: ['one point, κ = Q(i)'], overC: ['x = i', 'x = −i'] },
  'x2-2': { tex: 'x^2-2', overQ: ['one point, κ = Q(√2)'], overC: ['x = √2', 'x = −√2'] },
  x2: { tex: 'x^2', overQ: ['one doubled point'], overC: ['one doubled point'] },
  'x3-x': { tex: 'x^3-x', overQ: ['x = 0', 'x = 1', 'x = −1'], overC: ['x = 0', 'x = 1', 'x = −1'] },
}

function BaseFieldWidget() {
  const [poly, setPoly] = useState<Poly>('x2+1')
  const [ext, setExt] = useState(false)
  const p = POLYS[poly]
  const list = ext ? p.overC : p.overQ
  const pts = list.map((lab, i) => ({
    at: list.length === 1 ? 0.5 : 0.15 + (i * 0.7) / (list.length - 1),
    label: lab,
    kind: (lab.includes('doubled') ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed',
  }))
  return (
    <WidgetFrame
      title="Extending the base field"
      onReset={() => { setPoly('x2+1'); setExt(false) }}
      caption={
        <>
          <M>{String.raw`X_\ell = X\times_{\Spec k}\Spec\ell`}</M>. Enlarging the field can only split
          points apart or enlarge residue fields; it never merges anything. Notice that nonreducedness
          (<M>{String.raw`x^2`}</M>) survives the extension — that is Proposition 9.5.20 at work.
        </>
      }
    >
      <Row>
        <Choice
          value={poly}
          onChange={setPoly}
          options={(Object.keys(POLYS) as Poly[]).map((k) => ({ value: k, label: POLYS[k].tex }))}
        />
        <Toggle label="base change Q ⟶ C" value={ext} onChange={setExt} />
        <Readout label="points" value={list.length} />
      </Row>
      <NumberLine points={pts} label={<>Spec {ext ? 'C' : 'Q'}[x]/({p.tex})</>} />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S02() {
  return (
    <Section num="9.2" title="Computing fibered products in practice">
      <p>
        Before giving some examples, we first see how to compute fibered products in practice. There
        are four types of morphisms <strong>(1)</strong>–<strong>(4)</strong> that it is particularly
        easy to take fibered products with, and all morphisms can be built from these atomic
        components. More precisely, <strong>(1)</strong> will imply that we can compute fibered
        products locally on the source and target. Thus to understand fibered products in general, it
        suffices to understand them on the level of affine sets, i.e., to be able to compute{' '}
        <M>{String.raw`A\otimes_B C`}</M> given ring maps <M>{String.raw`B\to A`}</M> and{' '}
        <M>{String.raw`B\to C`}</M>. Any map <M>{String.raw`B\to A`}</M> (and similarly{' '}
        <M>{String.raw`B\to C`}</M>) may be expressed as{' '}
        <M>{String.raw`B\to B[t_1,\dots]/I`}</M>, so if we know how to base change by “adding
        variables” <strong>(2)</strong> and “taking quotients” <strong>(3)</strong>, we can “compute”
        any fibered product (at least in theory). The fourth type of morphism <strong>(4)</strong>,
        corresponding to <C id="localization">localization</C>, is useful to understand explicitly as
        well.
      </p>

      <p>
        <RunIn>(1) Base change by open embeddings.</RunIn>
      </p>
      <p>
        We have already done this (Exercise 7.1.B), and we used it in the proof that fibered products
        of schemes exist.
      </p>

      <p>
        <RunIn>(2) Adding an extra variable.</RunIn>
      </p>

      <Exercise num="9.2.A" title="easy algebra">
        <p>
          Show that <M>{String.raw`A\otimes_B B[t]\cong A[t]`}</M>, so the following is a fibered
          diagram. (Your argument might naturally extend to allow the addition of infinitely many
          variables, but we won’t need this generality.) Hint: show that <M>{String.raw`A[t]`}</M>{' '}
          satisfies an appropriate <C id="universal-property">universal property</C>.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
\Spec A[t] & \longrightarrow & \Spec B[t]\\[2pt]
\big\downarrow & & \big\downarrow\\[2pt]
\Spec A & \longrightarrow & \Spec B
\end{array}`}</MD>
      </Exercise>

      <p>
        <RunIn>9.2.1. Definition (affine space over an arbitrary scheme).</RunIn> If{' '}
        <M>{String.raw`X`}</M> is any scheme, we define{' '}
        <C id="affine-space"><M>{String.raw`\A^n_X`}</M></C> as{' '}
        <M>{String.raw`X\times_{\Z}\Spec\Z[x_1,\dots,x_n]`}</M>. Clearly{' '}
        <M>{String.raw`\A^n_{\Spec A}`}</M> is canonically the same as <M>{String.raw`\A^n_A`}</M> as
        defined in Example 8 of §3.2.3.
      </p>

      <p>
        <RunIn>(3) Base change by closed embeddings.</RunIn>
      </p>

      <Exercise num="9.2.B">
        <p>
          Suppose <M>{String.raw`\phi\colon B\to A`}</M> is a ring morphism, and{' '}
          <M>{String.raw`I\subset B`}</M> is an <C id="ideal">ideal</C>. Let{' '}
          <M>{String.raw`I^e := \langle\phi(i)\rangle_{i\in I}\subset A`}</M> be the{' '}
          <strong>extension of <M>{String.raw`I`}</M> to <M>{String.raw`A`}</M></strong>. Describe a
          natural isomorphism <M>{String.raw`A/I^e\cong A\otimes_B (B/I)`}</M>. (Hint: consider{' '}
          <M>{String.raw`I\to B\to B/I\to 0`}</M>, and use the right-exactness of{' '}
          <M>{String.raw`\otimes_B A`}</M>, Exercise 1.3.H.)
        </p>
      </Exercise>

      <p>
        <RunIn>9.2.2.</RunIn> As an immediate consequence: the fibered product with a{' '}
        <C id="closed-subscheme">closed subscheme</C> is a closed subscheme of the fibered product in
        the obvious way. We say that “<C id="closed-embedding">closed embeddings</C> are preserved by
        base change”.
      </p>

      <Exercise num="9.2.C">
        <p>
          (a) Interpret the intersection of two closed embeddings into <M>{String.raw`X`}</M> (cf.
          Exercise 8.1.J) as their fibered product over <M>{String.raw`X`}</M>.
        </p>
        <p>(b) Show that “locally closed embeddings” are preserved by base change.</p>
        <p>
          (c) Define the <strong>intersection of <M>{String.raw`n`}</M> locally closed embeddings</strong>{' '}
          <M>{String.raw`X_i\hookrightarrow Z`}</M> (<M>{String.raw`1\le i\le n`}</M>) by the fibered
          product of the <M>{String.raw`X_i`}</M> over <M>{String.raw`Z`}</M> (mapping to{' '}
          <M>{String.raw`Z`}</M>). Show that the intersection of (a finite number of) locally closed
          embeddings is also a locally closed embedding.
        </p>
      </Exercise>

      <Expand kind="widget" title="Pick an atom, get a formula">
        <p>
          These four rules are the whole toolkit. Every base change you will ever compute by hand is a
          composite of them.
        </p>
        <AtomicBaseChangeWidget />
      </Expand>

      <p>
        As an application of Exercise 9.2.B, we can compute tensor products of finitely generated{' '}
        <M>{String.raw`k`}</M>-algebras over <M>{String.raw`k`}</M>. For example, we have
      </p>
      <MD>{String.raw`k[x_1,x_2]/(x_1^2-x_2)\otimes_k k[y_1,y_2]/(y_1^3+y_2^3)\cong k[x_1,x_2,y_1,y_2]/(x_1^2-x_2,\ y_1^3+y_2^3).`}</MD>

      <Exercise num="9.2.D">
        <p>
          Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are locally of finite type{' '}
          <M>{String.raw`A`}</M>-schemes. Show that <M>{String.raw`X\times_A Y`}</M> is also locally of
          finite type over <M>{String.raw`A`}</M>. Prove the same thing with “locally” removed from both
          the hypothesis and conclusion.
        </p>
      </Exercise>

      <p>
        <RunIn>9.2.3. Example.</RunIn> We can use these ideas to compute{' '}
        <M>{String.raw`\C\otimes_{\R}\C`}</M>:
      </p>
      <MD>{String.raw`\begin{array}{rcll}
\C\otimes_{\R}\C & \cong & \C\otimes_{\R}\left(\R[x]/(x^2+1)\right) & \\[2pt]
 & \cong & \left(\C\otimes_{\R}\R[x]\right)/(x^2+1) & \text{by §9.2(3)}\\[2pt]
 & \cong & \C[x]/(x^2+1) & \text{by §9.2(2)}\\[2pt]
 & \cong & \C[x]/\left((x-i)(x+i)\right) & \\[2pt]
 & \cong & \C[x]/(x-i)\times\C[x]/(x+i) & \text{by the Chinese Remainder Theorem}\\[2pt]
 & \cong & \C\times\C &
\end{array}`}</MD>
      <p>
        Thus{' '}
        <M>{String.raw`\Spec\C\times_{\R}\Spec\C\cong\Spec\C\coprod\Spec\C`}</M>. This example is the
        first example of many different behaviors. Notice for example that two points somehow
        correspond to the <C id="galois-group">Galois group</C> of <M>{String.raw`\C`}</M> over{' '}
        <M>{String.raw`\R`}</M>; for one of them, <M>{String.raw`x`}</M> (the “<M>{String.raw`i`}</M>”
        in one of the copies of <M>{String.raw`\C`}</M>) equals <M>{String.raw`i`}</M> (the “
        <M>{String.raw`i`}</M>” in the other copy of <M>{String.raw`\C`}</M>), and in the other,{' '}
        <M>{String.raw`x = -i`}</M>.
      </p>

      <p>
        <RunIn>9.2.4. ⋆Remark.</RunIn> Here is a clue that there is something deep going on behind
        Example 9.2.3. If <M>{String.raw`L/K`}</M> is a (finite){' '}
        <C id="galois-extension">Galois extension</C> with Galois group <M>{String.raw`G`}</M>, then{' '}
        <M>{String.raw`L\otimes_K L`}</M> is isomorphic to <M>{String.raw`L^G`}</M> (the product of{' '}
        <M>{String.raw`|G|`}</M> copies of <M>{String.raw`L`}</M>). This turns out to be a restatement
        of the classical form of linear independence of characters! In the language of schemes,{' '}
        <M>{String.raw`\Spec L\times_K\Spec L`}</M> is a union of a number of copies of{' '}
        <M>{String.raw`\Spec L`}</M> that naturally form a torsor over the Galois group{' '}
        <M>{String.raw`G`}</M>; but we will not define torsor here.
      </p>

      <Expand kind="widget" title="Watch a Galois group turn into points">
        <p>
          Increase the degree and the fibered product breaks into more and more copies of{' '}
          <M>{String.raw`\Spec L`}</M> — one for each element of the Galois group.
        </p>
        <GaloisTensorWidget />
      </Expand>

      <Exercise
        num="9.2.E"
        star={1}
        title="hard but fascinating, for those familiar with Gal(Q̄/Q)"
      >
        <p>
          Show that the points of{' '}
          <M>{String.raw`\Spec\overline{\Q}\otimes_{\Q}\overline{\Q}`}</M> are in natural bijection
          with <M>{String.raw`\mathrm{Gal}(\overline{\Q}/\Q)`}</M>, and the{' '}
          <C id="zariski-topology">Zariski topology</C> on the former agrees with the profinite
          topology on the latter. (Some hints: first do the case of finite Galois extensions. Relate
          the topology on <M>{String.raw`\Spec`}</M> of a direct limit of rings to the inverse limit of{' '}
          <M>{String.raw`\Spec`}</M>s. Can you see which point corresponds to the identity of the
          Galois group?)
        </p>
      </Exercise>

      <p>
        At this point, we can compute any <M>{String.raw`A\otimes_B C`}</M> (where{' '}
        <M>{String.raw`A`}</M> and <M>{String.raw`C`}</M> are <M>{String.raw`B`}</M>-algebras): any map
        of rings <M>{String.raw`\phi\colon B\to A`}</M> can be interpreted by adding variables (perhaps
        infinitely many) to <M>{String.raw`B`}</M>, and then imposing relations. But in practice{' '}
        <strong>(4)</strong> is useful, as we will see in examples.
      </p>

      <p>
        <RunIn>(4) Base change of affine schemes by localization.</RunIn>
      </p>

      <Exercise num="9.2.F">
        <p>
          Suppose <M>{String.raw`\phi\colon B\to A`}</M> is a ring morphism, and{' '}
          <M>{String.raw`S\subset B`}</M> is a multiplicative subset of <M>{String.raw`B`}</M>, which
          implies that <M>{String.raw`\phi(S)`}</M> is a multiplicative subset of{' '}
          <M>{String.raw`A`}</M>. Describe a natural isomorphism{' '}
          <M>{String.raw`\phi(S)^{-1}A\cong A\otimes_B (S^{-1}B)`}</M>.
        </p>
      </Exercise>

      <p>
        Informal translation: “the fibered product with a localization is the localization of the
        fibered product in the obvious way”. We say that “localizations are preserved by base change”.
        This is handy if the localization is of the form <M>{String.raw`B\hookrightarrow B_f`}</M>{' '}
        (corresponding to taking <C id="distinguished-open-set">distinguished open sets</C>) or (if{' '}
        <M>{String.raw`B`}</M> is an <C id="integral-domain">integral domain</C>){' '}
        <M>{String.raw`B\hookrightarrow K(B)`}</M> (corresponding to taking the generic point), and
        various things in between.
      </p>

      <p>
        <RunIn>9.2.5. Examples.</RunIn> These four facts let you calculate lots of things in practice,
        and we will use them freely.
      </p>

      <Exercise num="9.2.G" title="the three important types of monomorphisms of schemes">
        <p>
          Show that the following are <C id="monomorphism">monomorphisms</C> (Definition 1.3.9): open
          embeddings, closed embeddings, and localization of affine schemes. As monomorphisms are
          closed under composition, Exercise 1.3.V, compositions of the above are also monomorphisms —
          for example, locally closed embeddings, or maps from “<M>{String.raw`\Spec`}</M> of{' '}
          <C id="stalk">stalks</C> at points of <M>{String.raw`X`}</M>” to <M>{String.raw`X`}</M>.
          (Caution: if <M>{String.raw`p`}</M> is a point of a scheme <M>{String.raw`X`}</M>, the natural
          morphism <M>{String.raw`\Spec\sO_{X,p}\to X`}</M>, cf. Exercise 6.3.K, is a monomorphism but
          is not in general an open embedding.)
        </p>
      </Exercise>

      <Exercise num="9.2.H">
        <p>
          Prove that <M>{String.raw`\A^n_A\cong\A^n_{\Z}\times_{\Spec\Z}\Spec A`}</M>. Prove that{' '}
          <C id="projective-space"><M>{String.raw`\P^n_A`}</M></C>{' '}
          <M>{String.raw`\cong\P^n_{\Z}\times_{\Spec\Z}\Spec A`}</M>. Thus affine space and projective
          space are pulled back from their “universal manifestation” over the final object{' '}
          <M>{String.raw`\Spec\Z`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>9.2.6. Extending the base field.</RunIn> One special case of base change is called{' '}
        <strong>extending the base field</strong>: if <M>{String.raw`X`}</M> is a{' '}
        <M>{String.raw`k`}</M>-scheme, and <M>{String.raw`\ell`}</M> is a{' '}
        <C id="field-extension">field extension</C> (often <M>{String.raw`\ell`}</M> is the algebraic
        closure of <M>{String.raw`k`}</M>), then <M>{String.raw`X\times_{\Spec k}\Spec\ell`}</M>{' '}
        (sometimes informally written <M>{String.raw`X\times_k\ell`}</M> or{' '}
        <M>{String.raw`X_\ell`}</M>) is an <M>{String.raw`\ell`}</M>-scheme. Often properties of{' '}
        <M>{String.raw`X`}</M> can be checked by verifying them instead on{' '}
        <M>{String.raw`X_\ell`}</M>. This is the subject of <em>descent</em> — certain properties
        “descend” from <M>{String.raw`X_\ell`}</M> to <M>{String.raw`X`}</M>. We have already seen that
        the property of being the <M>{String.raw`\Spec`}</M> of a{' '}
        <C id="normal-ring">normal</C> integral domain descends in this way (Exercise 5.4.M). Exercises
        9.2.I and 9.2.J give other examples of properties which descend: the property of two morphisms
        being equal, and the property of a(n affine) morphism being a closed embedding, both descend in
        this way. Those interested in schemes over non-algebraically closed fields will use this
        repeatedly, to reduce results to the algebraically closed case.
      </p>

      <Expand kind="widget" title="Enlarge the field, watch the points move">
        <p>
          Descent is the art of reading properties of <M>{String.raw`X`}</M> off{' '}
          <M>{String.raw`X_\ell`}</M>. First get a feel for what the extension actually does to the
          points.
        </p>
        <BaseFieldWidget />
      </Expand>

      <Exercise num="9.2.I">
        <p>
          Suppose <M>{String.raw`\pi\colon X\to Y`}</M> and <M>{String.raw`\rho\colon X\to Y`}</M> are
          morphisms of <M>{String.raw`k`}</M>-schemes, <M>{String.raw`\ell/k`}</M> is a field extension,
          and <M>{String.raw`\pi_\ell\colon X\times_{\Spec k}\Spec\ell\to Y\times_{\Spec k}\Spec\ell`}</M>{' '}
          and{' '}
          <M>{String.raw`\rho_\ell\colon X\times_{\Spec k}\Spec\ell\to Y\times_{\Spec k}\Spec\ell`}</M>{' '}
          are the induced maps of <M>{String.raw`\ell`}</M>-schemes. (Be sure you understand what this
          means!) Show that if <M>{String.raw`\pi_\ell=\rho_\ell`}</M> then{' '}
          <M>{String.raw`\pi=\rho`}</M>. (Hint: show that <M>{String.raw`\pi`}</M> and{' '}
          <M>{String.raw`\rho`}</M> are the same on the level of sets. To do this, you may use that{' '}
          <M>{String.raw`X\times_{\Spec k}\Spec\ell\to X`}</M> is surjective, which we will soon prove
          in Exercise 9.4.D. Then reduce to the case where <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are affine.)
        </p>
      </Exercise>

      <Exercise num="9.2.J" title="easy">
        <p>
          Suppose <M>{String.raw`\pi\colon X\to Y`}</M> is an <C id="affine-morphism">affine
          morphism</C> over <M>{String.raw`k`}</M>, and <M>{String.raw`\ell/k`}</M> is a field
          extension. Show that <M>{String.raw`\pi`}</M> is a closed embedding if and only if{' '}
          <M>{String.raw`\pi\times_k\ell\colon X\times_k\ell\to Y\times_k\ell`}</M> is. (The affine
          hypothesis is not necessary for this result, but it makes the proof easier, and this is the
          situation in which we will most need it.)
        </p>
      </Exercise>

      <Exercise num="9.2.K" title="unimportant but fun">
        <p>
          Show that <M>{String.raw`\Spec\Q(t)\otimes_{\Q}\C`}</M> has closed points in natural
          correspondence with the transcendental complex numbers. (If the description{' '}
          <M>{String.raw`\Spec\Q(t)\otimes_{\Q[t]}\C[t]`}</M> is more striking, you can use that
          instead.) This scheme doesn’t come up in nature, but it is certainly neat! A related idea
          comes up in Remark 11.2.16.
        </p>
      </Exercise>
    </Section>
  )
}
