import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, Proposition, Remark, RunIn,
  WidgetFrame, Row, Slider, Choice, Readout, NumberLine, Plot, Axes, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Rank of a coherent sheaf on A¹, including at the generic point. */
function RankWidget() {
  const [sheaf, setSheaf] = useState<'skyscraper' | 'sum' | 'ideal' | 'free2'>('skyscraper')
  const [where, setWhere] = useState<'origin' | 'other' | 'generic'>('origin')

  const table = {
    skyscraper: { name: 'k[t]/(t)', origin: 1, other: 0, generic: 0 },
    sum: { name: 'k[t] ⊕ k[t]/(t)', origin: 2, other: 1, generic: 1 },
    ideal: { name: '(t) ⊂ k[t]', origin: 1, other: 1, generic: 1 },
    free2: { name: 'k[t]^⊕2', origin: 2, other: 2, generic: 2 },
  }[sheaf]
  const r = table[where]
  const constant = table.origin === table.other && table.other === table.generic

  const pts = [
    { at: 0.3, label: 'origin', kind: (where === 'origin' ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed' },
    { at: 0.55, label: '[(t−1)]', kind: (where === 'other' ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed' },
    { at: 0.92, label: '[(0)]', kind: 'generic' as const },
  ]

  return (
    <WidgetFrame
      title="Rank at a point — don't forget the generic point"
      onReset={() => { setSheaf('skyscraper'); setWhere('origin') }}
      caption={
        <>
          The rank is <M>{String.raw`\dim_{\kappa(p)} \sF_p/\fm\sF_p`}</M>: the dimension of the fibre. It is upper
          semicontinuous — it can only jump <em>up</em> on closed subsets — and it is constant exactly for the
          locally free sheaves on a reduced scheme (Exercise 13.7.K(a)).
        </>
      }
    >
      <Row>
        <Choice
          value={sheaf}
          onChange={setSheaf}
          options={[
            { value: 'skyscraper', label: 'k[t]/(t)' },
            { value: 'sum', label: 'k[t] ⊕ k[t]/(t)' },
            { value: 'ideal', label: '(t)' },
            { value: 'free2', label: 'k[t]²' },
          ]}
        />
        <Choice
          label="at"
          value={where}
          onChange={setWhere}
          options={[
            { value: 'origin', label: 'the origin [(t)]' },
            { value: 'other', label: 'another closed point' },
            { value: 'generic', label: 'the generic point [(0)]' },
          ]}
        />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\sF`}</M>} value={table.name} />
        <Readout label={<M>{String.raw`\rank_p \sF`}</M>} value={r} />
        <Readout label="rank constant?" value={constant ? 'yes — locally free' : 'no — jumps at the origin'} />
        <Readout label="rank F (by convention)" value={table.generic} />
      </Row>
      <NumberLine points={pts} label="A¹_k = Spec k[t]" generic="generic point at the right" />
    </WidgetFrame>
  )
}

/** Geometric Nakayama: generators at a point generate nearby. */
function GeometricNakayamaWidget() {
  const [p, setP] = useState(1)
  const [n, setN] = useState(1)
  const generatesAt = (x: number) => (n >= 1 && Math.abs(x) > 1e-9) || n >= 2
  const ok = generatesAt(p)
  return (
    <WidgetFrame
      title="Geometric Nakayama: generators spread outwards"
      onReset={() => { setP(1); setN(1) }}
      caption={
        <>
          Take <M>{String.raw`\sF`}</M> the sheaf on <M>{String.raw`\A^1`}</M> attached to{' '}
          <M>{String.raw`k[t] \oplus k[t]/(t)`}</M>, and take the single section{' '}
          <M>{String.raw`a_1 = (1,0)`}</M>. Away from the origin its image generates the fibre, so by Exercise
          13.7.E it generates the sheaf on a whole neighbourhood. At the origin the fibre is 2-dimensional and one
          section cannot generate it — you need a second.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`p`}</M>} value={p} onChange={setP} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label="number of sections n" value={n} onChange={setN} min={1} max={2} />
      </Row>
      <Row>
        <Readout label="fibre dimension at p" value={Math.abs(p) < 1e-9 ? 2 : 1} />
        <Readout label="generate the fibre?" value={ok ? 'yes' : 'no'} />
        <Readout label="conclusion of 13.7.E" value={ok ? 'they generate on a neighbourhood of p' : '—'} />
      </Row>
      <Plot xDomain={[-2.3, 2.3]} yDomain={[-0.6, 2.6]} height={200}>
        <Axes xLabel="p" />
        {Array.from({ length: 25 }, (_, i) => -2 + i * (4 / 24)).map((x, i) => (
          <Seg key={i} from={[x, 0]} to={[x, Math.abs(x) < 1e-9 ? 2 : 1]} stroke={Math.abs(x) < 1e-9 ? '#e11d48' : '#c4b5fd'} width={Math.abs(x) < 1e-9 ? 3 : 1.5} />
        ))}
        <Seg from={[0, 0]} to={[0, 2]} stroke="#e11d48" width={3} />
        <Dot x={p} y={Math.abs(p) < 1e-9 ? 2 : 1} r={4} />
        <Note x={-2.2} y={2.4}>fibre dimension of k[t] ⊕ k[t]/(t)</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Structure of a finitely generated module over a DVR. */
function DVRStructureWidget() {
  const [free, setFree] = useState(1)
  const [tors, setTors] = useState(1)
  const [k, setK] = useState(2)
  return (
    <WidgetFrame
      title="Finitely generated modules over a discrete valuation ring"
      onReset={() => { setFree(1); setTors(1); setK(2) }}
      caption={
        <>
          Every finitely generated module over a <C id="discrete-valuation-ring">discrete valuation ring</C> is{' '}
          <M>{String.raw`A^{\oplus a} \oplus \bigoplus A/\fm^{k_i}`}</M>. Torsion-free means no summands of the
          second kind — which for a finitely generated module is the same as free (Proposition 13.7.3). This is the
          whole content of Exercise 13.7.G.
        </>
      }
    >
      <Row>
        <Slider label="free summands a" value={free} onChange={setFree} min={0} max={3} />
        <Slider label="torsion summands" value={tors} onChange={setTors} min={0} max={3} />
        <Slider label={<M>{String.raw`k`}</M>} value={k} onChange={setK} min={1} max={4} />
      </Row>
      <Row>
        <Readout
          label={<M>{String.raw`M`}</M>}
          value={`${free ? `A^${free}` : ''}${free && tors ? ' ⊕ ' : ''}${tors ? `(A/m^${k})^${tors}` : ''}${!free && !tors ? '0' : ''}`}
        />
        <Readout label="torsion-free?" value={tors === 0 ? 'yes' : 'no'} />
        <Readout label="free?" value={tors === 0 ? 'yes' : 'no'} />
        <Readout label="torsion?" value={free === 0 && tors > 0 ? 'yes' : 'no'} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\sF_{\mathrm{tors}}`}</M>} value={tors ? `(A/m^${k})^${tors}` : '0'} />
        <Readout label={<M>{String.raw`\sF_{lf}`}</M>} value={free ? `A^${free}` : '0'} />
      </Row>
    </WidgetFrame>
  )
}

/** Degree of a finite morphism, and how it can jump or stay constant. */
function FiniteDegreeWidget() {
  const [ex, setEx] = useState<'point' | 'square' | 'sep'>('square')
  const [a, setA] = useState(1)
  const info = {
    point: {
      name: 'Spec k → A¹, t ↦ 0',
      degAt: (x: number) => (Math.abs(x) < 1e-9 ? 1 : 0),
      note: 'the degree jumps from 0 to 1 at the image point',
    },
    square: {
      name: 'A¹ → A¹, t ↦ t²  (char ≠ 2)',
      degAt: () => 2,
      note: 'always 2 — two points away from the origin, one double point over it',
    },
    sep: {
      name: 'Spec k[x]/(x²−a) → Spec k[a]',
      degAt: () => 2,
      note: 'still 2, but the 2 is obtained in different ways (Exercise 9.3.3)',
    },
  }[ex]
  const d = info.degAt(a)
  return (
    <WidgetFrame
      title="Degree of a finite morphism at a point"
      onReset={() => { setEx('square'); setA(1) }}
      caption={
        <>
          The degree at <M>{String.raw`p`}</M> is the rank of <M>{String.raw`\pi_*\sO_X`}</M> at{' '}
          <M>{String.raw`p`}</M>, equivalently the dimension of the functions on the scheme-theoretic preimage of{' '}
          <M>{String.raw`p`}</M> over <M>{String.raw`\kappa(p)`}</M> (Exercise 13.7.L). It is upper
          semicontinuous, so it jumps up on closed sets — and it is zero exactly where the fibre is empty.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'point', label: 'a point in a line' },
            { value: 'square', label: 't ↦ t²' },
            { value: 'sep', label: 'x² − a' },
          ]}
        />
        <Slider label={<M>{String.raw`p`}</M>} value={a} onChange={setA} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Readout label="morphism" value={info.name} />
        <Readout label="degree at p" value={d} />
        <Readout label="fibre empty?" value={d === 0 ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{info.note}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S07() {
  return (
    <Section num="13.7" title="Pleasant properties of finite type and coherent sheaves">
      <p>
        We begin with an exercise that <M>{String.raw`\mathscr{H}\!om`}</M> behaves reasonably if the source is
        coherent.
      </p>

      <Exercise num="13.7.A">
        <p>
          (a) Suppose <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\mathscr{H}\!om(\sF, \sG)`}</M> is a quasicoherent sheaf. Hint: Describe it on affine open
          sets, and show that it behaves well with respect to localization with respect to{' '}
          <M>{String.raw`f`}</M>. To show that{' '}
          <M>{String.raw`\Hom_A(M, N)_f \iso \Hom_{A_f}(M_f, N_f)`}</M>, use Exercise 1.6.G. Up to here, you need
          only the fact that <M>{String.raw`\sF`}</M> is finitely presented. (Aside: For an example of
          quasicoherent sheaves <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> on a scheme{' '}
          <M>{String.raw`X`}</M> such that <M>{String.raw`\mathscr{H}\!om(\sF, \sG)`}</M> is not quasicoherent,
          let <M>{String.raw`A`}</M> be a discrete valuation ring with{' '}
          <C id="uniformizer">uniformizer</C> <M>{String.raw`t`}</M>, let{' '}
          <M>{String.raw`X = \Spec A`}</M>, let <M>{String.raw`\sF = \widetilde{M}`}</M> and{' '}
          <M>{String.raw`\sG = \widetilde{N}`}</M> with{' '}
          <M>{String.raw`M = \oplus_{i=1}^{\infty} A`}</M> and <M>{String.raw`N = A`}</M>. Then{' '}
          <M>{String.raw`M_t = \oplus_{i=1}^{\infty} A_t`}</M>, and of course{' '}
          <M>{String.raw`N_t = A_t`}</M>. Consider the homomorphism{' '}
          <M>{String.raw`\phi\colon M_t \to N_t`}</M> sending 1 in the <M>{String.raw`i`}</M>th factor of{' '}
          <M>{String.raw`M_t`}</M> to <M>{String.raw`1/t^i`}</M>. Then <M>{String.raw`\phi`}</M> is not the
          localization of any element of <M>{String.raw`\Hom_A(M, N)`}</M>.)
        </p>
        <p>
          (b) If further <M>{String.raw`\sG`}</M> is coherent and <M>{String.raw`\sO_X`}</M> is coherent, show that{' '}
          <M>{String.raw`\mathscr{H}\!om(\sF, \sG)`}</M> is also coherent.
        </p>
        <p>
          (c) Suppose <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\mathscr{H}\!om(\sF, \cdot)`}</M> is a left-exact covariant functor{' '}
          <M>{String.raw`\mathit{QCoh}_X \to \mathit{QCoh}_X`}</M>, and that{' '}
          <M>{String.raw`\mathscr{H}\!om(\cdot, \sG)`}</M> is a left-exact contravariant functor{' '}
          <M>{String.raw`\mathit{Coh}_X \to \mathit{QCoh}_X`}</M> (cf. Exercise 2.6.H). (In fact left-exactness has
          nothing to do with coherence or quasicoherence — it is true even for{' '}
          <M>{String.raw`\sO_X`}</M>-modules, as remarked in §2.6.4. But the result is easier in the category of
          quasicoherent sheaves.)
        </p>
      </Exercise>

      <p>
        <span className="font-semibold text-stone-900">13.7.1.</span>{' '}
        <em>Duals of coherent sheaves.</em>{' '}
        From Exercise 13.7.A(b), assuming <M>{String.raw`\sO_X`}</M> is coherent, if <M>{String.raw`\sF`}</M> is
        coherent, its dual <M>{String.raw`\sF^\vee := \mathscr{H}\!om(\sF, \sO_X)`}</M> (see §2.3.4) is too. This
        generalizes the notion of duals of vector bundles in Exercise 13.1.C. Your argument there generalizes to
        show that there is always a natural “double dual” morphism{' '}
        <M>{String.raw`\sF \to (\sF^\vee)^\vee`}</M>. Unlike in the vector bundle case, this is not always an
        isomorphism. (For an example, let <M>{String.raw`\sF`}</M> be the coherent sheaf associated to{' '}
        <M>{String.raw`k[t]/(t)`}</M> on <M>{String.raw`\A^1 = \Spec k[t]`}</M>, and show that{' '}
        <M>{String.raw`\sF^\vee = 0`}</M>.) Coherent sheaves for which the “double dual” morphism is an isomorphism
        are called <strong><C id="reflexive-sheaf">reflexive sheaves</C></strong>, but we won’t use this notion.
        The canonical map <M>{String.raw`\sF \otimes \sF^\vee \to \sO_X`}</M> is called the{' '}
        <em>trace</em> map — can you see why?
      </p>

      <Exercise num="13.7.B">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a finite rank locally free sheaf, and <M>{String.raw`\sG`}</M> is a
          quasicoherent sheaf. Describe an isomorphism{' '}
          <M>{String.raw`\mathscr{H}\!om(\sF, \sG) \iso \sF^\vee \otimes \sG`}</M>. (This holds more generally if{' '}
          <M>{String.raw`\sG`}</M> is an <M>{String.raw`\sO`}</M>-module, but we won’t use that, so you may as
          well prove the simpler result given in this exercise.)
        </p>
      </Exercise>

      <Exercise num="13.7.C">
        <p>Suppose</p>
        <EqTag tag="13.7.1.1">{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</EqTag>
        <p>
          is an exact sequence of quasicoherent sheaves on a scheme <M>{String.raw`X`}</M>, where{' '}
          <M>{String.raw`\sH`}</M> is a locally free quasicoherent sheaf, and suppose{' '}
          <M>{String.raw`\mathscr{E}`}</M> is a quasicoherent sheaf. By left-exactness of{' '}
          <M>{String.raw`\mathscr{H}\!om`}</M> (Exercise 2.6.H),
        </p>
        <MD>{String.raw`0 \to \mathscr{H}\!om(\sH, \mathscr{E}) \to \mathscr{H}\!om(\sG, \mathscr{E}) \to \mathscr{H}\!om(\sF, \mathscr{E}) \to 0`}</MD>
        <p>
          is exact except possibly on the right. Show that it is also exact on the right. (Hint: this is local, so
          you can assume that <M>{String.raw`X`}</M> is affine, say <M>{String.raw`\Spec A`}</M>, and{' '}
          <M>{String.raw`\sH = \widetilde{A^{\oplus n}}`}</M>, so (13.7.1.1) can be written as{' '}
          <M>{String.raw`0 \to M \to N \to A^{\oplus n} \to 0`}</M>. Show that this exact sequence splits, so we
          can write <M>{String.raw`N = M \oplus A^{\oplus n}`}</M> in a way that respects the exact sequence.) In
          particular, if <M>{String.raw`\sF`}</M>, <M>{String.raw`\sG`}</M>, <M>{String.raw`\sH`}</M>, and{' '}
          <M>{String.raw`\sO_X`}</M> are all coherent, and <M>{String.raw`\sH`}</M> is locally free, then we have
          an exact sequence of coherent sheaves
        </p>
        <MD>{String.raw`0 \to \sH^\vee \to \sG^\vee \to \sF^\vee \to 0.`}</MD>
      </Exercise>

      <Exercise num="13.7.D" title="the support of a finite type quasicoherent sheaf is closed">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a sheaf of abelian groups. Recall Definition 2.4.2 of the{' '}
          <em><C id="support">support</C></em> of a section <M>{String.raw`s`}</M> of{' '}
          <M>{String.raw`\sF`}</M>, and the definition (cf. Exercise 2.7.F(b)) of the <em>support</em> of{' '}
          <M>{String.raw`\sF`}</M>. (Support is a stalk-local notion, and hence behaves well with respect to
          restriction to open sets, or to stalks. Warning: Support is where the <em>germ(s)</em> are nonzero, not
          where the <em>value(s)</em> are nonzero.) Show that the support of a finite type quasicoherent sheaf on a
          scheme <M>{String.raw`X`}</M> is a closed subset. (Hint: Reduce to the case <M>{String.raw`X`}</M>{' '}
          affine. Choose a finite set of generators of the corresponding module.) Show that the support of a
          quasicoherent sheaf need not be closed. (Hint: If <M>{String.raw`A = \C[t]`}</M>, then{' '}
          <M>{String.raw`\C[t]/(t-a)`}</M> is an <M>{String.raw`A`}</M>-module supported at{' '}
          <M>{String.raw`a`}</M>. Consider <M>{String.raw`\oplus_{a \in \C}\C[t]/(t-a)`}</M>. Be careful: this
          example won’t work if <M>{String.raw`\oplus`}</M> is replaced by <M>{String.raw`\prod`}</M>.)
        </p>
      </Exercise>

      <Remark num="13.7.2">
        <p>
          In particular, if <M>{String.raw`X`}</M> is a locally Noetherian scheme, the sheaf of nilpotents
          (Exercise 13.3.G) is coherent and hence finite type, and thus has closed support. This makes precise the
          statement promised in §4.2.1, that in good (Noetherian) situations, the fuzz on a scheme is supported on
          a closed subset. Also, as promised in Remark 5.2.2, if <M>{String.raw`X`}</M> is a locally Noetherian
          scheme, the reduced locus forms an open subset. (We already knew all of this as of Remark 5.5.5, but now
          we know it twice as well.)
        </p>
      </Remark>
      <p>
        We next come to a geometric interpretation of <C id="nakayama">Nakayama’s Lemma</C>, which is why
        Nakayama’s Lemma should be considered a geometric fact (with an algebraic proof).
      </p>

      <Exercise num="13.7.E" title="useful exercise: Geometric Nakayama — generators of a fiber generate a finite type quasicoherent sheaf nearby">
        <p>
          Suppose <M>{String.raw`X`}</M> is a scheme, and <M>{String.raw`\sF`}</M> is a finite type quasicoherent
          sheaf. Show that if <M>{String.raw`U \subset X`}</M> is an open neighborhood of{' '}
          <M>{String.raw`p \in X`}</M> and <M>{String.raw`a_1, \ldots, a_n \in \sF(U)`}</M> so that their images{' '}
          <M>{String.raw`a_1|_p, \ldots, a_n|_p`}</M> generate the fiber{' '}
          <C id="fiber-of-a-sheaf"><M>{String.raw`\sF|_p`}</M></C> (defined as{' '}
          <M>{String.raw`\sF_p \otimes \kappa(p)`}</M>, §4.3.7), then there is an affine open neighborhood{' '}
          <M>{String.raw`p \in \Spec A \subset U`}</M> of <M>{String.raw`p`}</M> such that “
          <M>{String.raw`a_1|_{\Spec A}, \ldots, a_n|_{\Spec A}`}</M> generate{' '}
          <M>{String.raw`\sF|_{\Spec A}`}</M>” in the following senses:
        </p>
        <ul className="ml-6 list-outside space-y-1.5">
          <li>
            (i) <M>{String.raw`a_1|_{\Spec A}, \ldots, a_n|_{\Spec A}`}</M> generate{' '}
            <M>{String.raw`\sF(\Spec A)`}</M> as an <M>{String.raw`A`}</M>-module;
          </li>
          <li>
            (ii) for any <M>{String.raw`q \in \Spec A`}</M>, <M>{String.raw`a_1, \ldots, a_n`}</M> generate the
            stalk <M>{String.raw`\sF_q`}</M> as an <M>{String.raw`\sO_{X,q}`}</M>-module (and hence for any{' '}
            <M>{String.raw`q \in \Spec A`}</M>, the fibers <M>{String.raw`a_1|_q, \ldots, a_n|_q`}</M> generate the
            fiber <M>{String.raw`\sF|_q`}</M> as a <C id="residue-field"><M>{String.raw`\kappa(q)`}</M></C>-vector
            space).
          </li>
        </ul>
        <p>
          In particular, if <M>{String.raw`\sF_p \otimes \kappa(p) = 0`}</M>, then there exists an open
          neighborhood <M>{String.raw`V`}</M> of <M>{String.raw`p`}</M> such that{' '}
          <M>{String.raw`\sF|_V = 0`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Push a generator around and watch it keep generating">
        <p>
          Nakayama, read geometrically, is a spreading-out machine: information about a single fibre — a vector
          space over one residue field — propagates to a whole neighbourhood. The catch is the direction. Enough
          generators at <M>{String.raw`p`}</M> stay enough nearby; too few at <M>{String.raw`p`}</M> says nothing
          about elsewhere.
        </p>
        <GeometricNakayamaWidget />
      </Expand>

      <Exercise num="13.7.F" title="useful exercise: local freeness of a finitely presented sheaf is a stalk-local property; and free stalks imply local freeness nearby">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a finitely presented sheaf on a scheme <M>{String.raw`X`}</M>. Show
          that if <M>{String.raw`\sF_p`}</M> is a free <M>{String.raw`\sO_{X,p}`}</M>-module for some{' '}
          <M>{String.raw`p \in X`}</M>, then <M>{String.raw`\sF`}</M> is locally free in some open neighborhood of{' '}
          <M>{String.raw`p`}</M>. Hence <M>{String.raw`\sF`}</M> is locally free if and only if{' '}
          <M>{String.raw`\sF_p`}</M> is a free <M>{String.raw`\sO_{X,p}`}</M>-module for all{' '}
          <M>{String.raw`p \in X`}</M>. Hint: Find an open neighborhood <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`p`}</M>, and <M>{String.raw`n`}</M> elements of <M>{String.raw`\sF(U)`}</M> that generate{' '}
          <M>{String.raw`\sF_p`}</M>. Using Geometric Nakayama, Exercise 13.7.E, show that the sections generate{' '}
          <M>{String.raw`\sF_q`}</M> for all <M>{String.raw`q`}</M> in some open neighborhood{' '}
          <M>{String.raw`Y`}</M> of <M>{String.raw`p`}</M> in <M>{String.raw`U`}</M>. Thus you have described a
          surjection <M>{String.raw`\sO_Y^{\oplus n} \to \sF|_Y`}</M>. Show that the kernel of this map is finite
          type, and hence has closed support (say <M>{String.raw`Z \subset Y`}</M>), which does not contain{' '}
          <M>{String.raw`p`}</M>. Thus{' '}
          <M>{String.raw`\sO^{\oplus n}_{Y \setminus Z} \to \sF|_{Y \setminus Z}`}</M> is an isomorphism.
        </p>
      </Exercise>

      <p>
        This is enlightening in a number of ways. It shows that for finitely presented sheaves, local freeness is a
        stalk-local condition. Furthermore, on an integral scheme, any coherent sheaf <M>{String.raw`\sF`}</M> is
        automatically free over the generic point (do you see why?), so every finitely presented sheaf on an
        integral scheme is locally free over a <C id="dense-subset">dense open subset</C>. And any finitely
        presented sheaf that is 0 at the generic point of an <C id="irreducible-scheme">irreducible</C> scheme is
        necessarily 0 on a dense open subset. The last two sentences show the utility of generic points; such
        statements would have been more mysterious in classical algebraic geometry.
      </p>

      <Exercise num="13.7.G">
        <p>(Torsion-free and torsion sheaves were defined in §13.5.5.)</p>
        <p>
          (a) Show that torsion-free coherent sheaves on a <C id="regular-scheme">regular</C> (hence implicitly
          locally Noetherian) curve are locally free.
        </p>
        <p>
          (b) Show that torsion coherent sheaves on a quasicompact regular integral curve are supported at a finite
          number of closed points.
        </p>
        <p>
          (c) Suppose <M>{String.raw`\sF`}</M> is a coherent sheaf on a quasicompact (for convenience) regular
          curve. Describe a canonical short exact sequence{' '}
          <M>{String.raw`0 \to \sF_{\mathrm{tors}} \to \sF \to \sF_{lf} \to 0`}</M>, where{' '}
          <M>{String.raw`\sF_{\mathrm{tor}}`}</M> is a torsion sheaf, and <M>{String.raw`\sF_{lf}`}</M> is locally
          free.
        </p>
      </Exercise>

      <p>
        To answer Exercise 13.7.G, use Useful Exercise 13.7.F (local freeness can be checked at stalks) to reduce
        to the discrete valuation ring case, and recall Remark 12.5.14, the structure theorem for finitely
        generated modules over a principal ideal domain <M>{String.raw`A`}</M>: any such module can be written as
        the direct sum of principal modules <M>{String.raw`A/(a)`}</M>. For discrete valuation rings, this means
        that the summands are of the form <M>{String.raw`A`}</M> or <M>{String.raw`A/\fm^k`}</M>. Hence:
      </p>

      <Proposition num="13.7.3">
        <p>
          If <M>{String.raw`M`}</M> is a finitely generated module over a discrete valuation ring, then{' '}
          <M>{String.raw`M`}</M> is torsion-free if and only if <M>{String.raw`M`}</M> is free.
        </p>
      </Proposition>

      <p>(Exercise 24.2.B is closely related.)</p>
      <p>
        Proposition 13.7.3 is false without the finite generation hypothesis: consider{' '}
        <M>{String.raw`M = K(A)`}</M> for a suitably general ring <M>{String.raw`A`}</M>. It is also false if we
        give up the “dimension 1” hypothesis: consider <M>{String.raw`(x, y) \subset \C[x,y]`}</M>. And it is false
        if we give up the “regular” hypothesis: consider{' '}
        <M>{String.raw`(x, y) \subset \C[x,y]/(xy)`}</M>. (These examples require some verification.) Hence
        Exercise 13.7.G(a) is false if we give up the “dimension 1” or “regular” hypothesis.
      </p>

      <Expand kind="widget" title="Take a module over a DVR apart">
        <p>
          On a regular curve every local ring is a discrete valuation ring, and there the classification is
          complete: free part plus torsion part. Exercise 13.7.G(c) is nothing but this decomposition, made to work
          globally. Set the torsion summands to zero and the module becomes free — that is Proposition 13.7.3.
        </p>
        <DVRStructureWidget />
      </Expand>

      <p><RunIn>13.7.4. Rank of a quasicoherent sheaf at a point.</RunIn></p>
      <p>
        Suppose <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on a scheme <M>{String.raw`X`}</M>, and{' '}
        <M>{String.raw`p`}</M> is a point of <M>{String.raw`X`}</M>. The vector space{' '}
        <M>{String.raw`\sF|_p := \sF_p/\fm\sF_p = \sF_p \otimes_{\sO_{X,p}} \kappa(p)`}</M> can be interpreted as
        the <em>fiber</em> of the sheaf at the point, where <M>{String.raw`\fm`}</M> is the maximal ideal of{' '}
        <M>{String.raw`\sO_{X,p}`}</M>, and <M>{String.raw`\kappa(p)`}</M> is as usual the residue field{' '}
        <M>{String.raw`\sO_{X,p}/\fm`}</M> at <M>{String.raw`p`}</M>. A section of <M>{String.raw`\sF`}</M> over an
        open set containing <M>{String.raw`p`}</M> can be said to take on a value at that point, which is an
        element of this vector space. The <strong>rank</strong> of a quasicoherent sheaf{' '}
        <M>{String.raw`\sF`}</M> at a point <M>{String.raw`p`}</M> is{' '}
        <M>{String.raw`\dim_{\kappa(p)} \sF_p/\fm\sF_p`}</M> (possibly infinite). More explicitly, on any affine
        set <M>{String.raw`\Spec A`}</M> where <M>{String.raw`p = [\fp]`}</M> and{' '}
        <M>{String.raw`\sF(\Spec A) = M`}</M>, then the rank is{' '}
        <M>{String.raw`\dim_{K(A/\fp)} M_{\fp}/\fp M_{\fp}`}</M>. Note that this definition of rank is consistent
        with the notion of rank of a locally free sheaf. In the locally free case, the rank is a (locally) constant
        function of the point. The converse is sometimes true, see Exercise 13.7.K below.
      </p>
      <p>
        If <M>{String.raw`X`}</M> is irreducible, and <M>{String.raw`\sF`}</M> is a quasicoherent (usually
        coherent) sheaf on <M>{String.raw`X`}</M>, then <M>{String.raw`\rank \sF`}</M> (with no mention of a point)
        by convention means at the generic point. (For example, a rank 0 quasicoherent sheaf on an integral scheme
        is a torsion quasicoherent sheaf, see Definition 13.5.6.)
      </p>

      <Exercise num="13.7.H">
        <p>
          Consider the coherent sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`\A^1_k = \Spec k[t]`}</M>{' '}
          corresponding to the module <M>{String.raw`k[t]/(t)`}</M>. Find the rank of <M>{String.raw`\sF`}</M> at
          every point of <M>{String.raw`\A^1`}</M>. Don’t forget the generic point!
        </p>
      </Exercise>

      <Expand kind="widget" title="Rank at every point, generic point included">
        <p>
          The rank is a function on the topological space of the scheme, and the whole art is remembering that the
          space has non-closed points. Watch what happens to the rank of a skyscraper: 1 at the origin, 0
          everywhere else — including at the generic point, which is why it is a <em>torsion</em> sheaf.
        </p>
        <RankWidget />
      </Expand>

      <Exercise num="13.7.I">
        <p>
          Show that at any point,{' '}
          <M>{String.raw`\rank(\sF \oplus \sG) = \rank(\sF) + \rank(\sG)`}</M> and{' '}
          <M>{String.raw`\rank(\sF \otimes \sG) = \rank \sF \, \rank \sG`}</M>. (Hint: Show that direct sums and
          tensor products commute with ring quotients and localizations, i.e.,{' '}
          <M>{String.raw`(M \oplus N) \otimes_R (R/I) \iso M/IM \oplus N/IN`}</M>,{' '}
          <M>{String.raw`(M \otimes_R N) \otimes_R (R/I) \iso (M \otimes_R R/I) \otimes_{R/I} (N \otimes_R R/I) \iso M/IM \otimes_{R/I} N/IM`}</M>,
          etc.)
        </p>
      </Exercise>

      <p>
        If <M>{String.raw`\sF`}</M> is a finite type quasicoherent sheaf, then the rank of <M>{String.raw`\sF`}</M>{' '}
        at <M>{String.raw`p`}</M> is finite, and by Nakayama’s Lemma, the rank is the minimal number of generators
        of <M>{String.raw`M_{\fp}`}</M> as an <M>{String.raw`A_{\fp}`}</M>-module.
      </p>

      <Exercise num="13.7.J" title="important exercise">
        <p>
          If <M>{String.raw`\sF`}</M> is a finite type quasicoherent sheaf on <M>{String.raw`X`}</M>, show that{' '}
          <M>{String.raw`\rank(\sF)`}</M> is an <C id="upper-semicontinuous">upper semicontinuous</C> function on{' '}
          <M>{String.raw`X`}</M>. Hint: generators at a point <M>{String.raw`p`}</M> are generators nearby by
          Geometric Nakayama’s Lemma, Exercise 13.7.E. (The example in Exercise 13.7.D shows the necessity of the
          finite type hypothesis.)
        </p>
      </Exercise>

      <Exercise num="13.7.K" title="important hard exercise">
        <p>
          (a) If <M>{String.raw`X`}</M> is reduced, <M>{String.raw`\sF`}</M> is a finite type quasicoherent sheaf
          on <M>{String.raw`X`}</M>, and the rank is constant, show that <M>{String.raw`\sF`}</M> is locally free.
          Then use upper semicontinuity of rank (Exercise 13.7.J) to show that finite type quasicoherent sheaves on
          an integral scheme are locally free on a dense open set. (By examining your proof, you will see that the
          integrality hypothesis can be relaxed. In fact, reducedness is all that is necessary.) Hint: Reduce to
          the case where <M>{String.raw`X`}</M> is affine. Then show it in an open neighborhood of an arbitrary
          point <M>{String.raw`p`}</M> as follows. Suppose <M>{String.raw`n = \rank \sF`}</M>. Choose{' '}
          <M>{String.raw`n`}</M> generators of the fiber <M>{String.raw`\sF|_p`}</M> (a basis as an{' '}
          <M>{String.raw`\kappa(p)`}</M>-vector space). By Geometric Nakayama’s Lemma 13.7.E, we can find a smaller
          open neighborhood <M>{String.raw`p \in \Spec A \subset X`}</M>, with{' '}
          <M>{String.raw`\sF|_{\Spec A} = \widetilde{M}`}</M>, so that the chosen generators{' '}
          <M>{String.raw`\sF|_p`}</M> lift to generators <M>{String.raw`m_1, \ldots, m_n`}</M> of{' '}
          <M>{String.raw`M`}</M>. Let <M>{String.raw`\phi\colon A^{\oplus n} \to M`}</M> with{' '}
          <M>{String.raw`(r_1, \ldots, r_n) \mapsto \sum r_i m_i`}</M>. If <M>{String.raw`\ker \phi \neq 0`}</M>,
          then suppose <M>{String.raw`(r_1, \ldots, r_n)`}</M> is in the kernel, with{' '}
          <M>{String.raw`r_1 \neq 0`}</M>. As <M>{String.raw`r_1 \neq 0`}</M>, there is some{' '}
          <M>{String.raw`\fp`}</M> where <M>{String.raw`r_1 \notin \fp`}</M> — here we use the reduced hypothesis.
          Then <M>{String.raw`r_1`}</M> is invertible in <M>{String.raw`A_{\fp}`}</M>, so{' '}
          <M>{String.raw`M_{\fp}`}</M> has fewer than <M>{String.raw`n`}</M> generators, contradicting the
          constancy of rank.
        </p>
        <p>
          (b) Show that part (a) can be false without the condition of <M>{String.raw`X`}</M> being reduced. (Hint:
          Consider <M>{String.raw`A = k[x]/(x^2)`}</M>, <M>{String.raw`M = k`}</M>.)
        </p>
      </Exercise>

      <p>
        You can use the notion of rank to help visualize finite type quasicoherent sheaves, or even quasicoherent
        sheaves. For example, I think of a coherent sheaf as generalizing a finite rank vector bundle as follows:
        to each point there is an associated vector space, and although the ranks can jump, they fit together in
        families as well as one might hope. You might try to visualize the example of Example 13.7.H.
        Nonreducedness can fit into the picture as well — how would you picture the coherent sheaf on{' '}
        <M>{String.raw`\Spec k[\epsilon]/(\epsilon^2)`}</M> corresponding to{' '}
        <M>{String.raw`k[\epsilon]/(\epsilon)`}</M>? How about{' '}
        <M>{String.raw`k[\epsilon]/(\epsilon^2) \oplus k[\epsilon]/(\epsilon)`}</M>?
      </p>

      <p>
        <span className="font-semibold text-stone-900">13.7.5.</span>{' '}
        <em>Degree of a finite morphism at a point.</em> Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a{' '}
        <C id="finite-morphism">finite morphism</C>. Then <M>{String.raw`\pi_* \sO_X`}</M> is a finite type
        (quasicoherent) sheaf on <M>{String.raw`Y`}</M>, and the rank of this sheaf at a point{' '}
        <M>{String.raw`p`}</M> is called the <strong>degree</strong> of the finite morphism at{' '}
        <M>{String.raw`p`}</M>. By Exercise 13.7.J, the degree of <M>{String.raw`\pi`}</M> is a upper
        semicontinuous function on <M>{String.raw`Y`}</M>. The degree can jump: consider the closed embedding of a
        point into a line corresponding to <M>{String.raw`k[t] \to k`}</M> given by{' '}
        <M>{String.raw`t \mapsto 0`}</M>. It can also be constant in cases that you might initially find surprising
        — see Exercise 9.3.3, where the degree is always 2, but the 2 is obtained in a number of different ways.
      </p>

      <Exercise num="13.7.L">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a finite morphism. By unwinding the definition, verify
          that the degree of <M>{String.raw`\pi`}</M> at <M>{String.raw`p`}</M> is the dimension of the space of
          functions of the scheme-theoretic preimage of <M>{String.raw`p`}</M>, considered as a vector space over
          the residue field <M>{String.raw`\kappa(p)`}</M>. In particular, the degree is zero if and only if{' '}
          <M>{String.raw`\pi^{-1}(p)`}</M> is empty.
        </p>
      </Exercise>

      <Expand kind="widget" title="Degrees that jump and degrees that don't">
        <p>
          The degree is just the rank of a particular finite type sheaf, so everything already proved applies: it
          is upper semicontinuous, and it can be computed fibre by fibre. What is worth turning over yourself is
          how a constant degree can be assembled from genuinely different-looking fibres — two reduced points, one
          double point, or one point with a bigger residue field.
        </p>
        <FiniteDegreeWidget />
      </Expand>
    </Section>
  )
}
