import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Definition, Theorem, Proof, RunIn, Cite,
  WidgetFrame, Row, Choice, Toggle, Readout, Slider, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * The distinguished affine base: which opens and which inclusions are kept,
 * and why any two affine opens can still be compared through it.
 */
function DistinguishedBaseWidget() {
  const [keepAll, setKeepAll] = useState(false)
  const [showFiltered, setShowFiltered] = useState(true)

  const nodes = [
    { id: 'A', at: [0, 0] as [number, number], label: 'Spec A' },
    { id: 'B', at: [2, 0] as [number, number], label: 'Spec B' },
    { id: 'W', at: [1, 1] as [number, number], label: 'W = Spec A_f = Spec B_g' },
    { id: 'p', at: [1, 2] as [number, number], label: 'p' },
  ]
  const arrows = [
    { from: 'W', to: 'A', label: 'distinguished in Spec A' },
    { from: 'W', to: 'B', label: 'distinguished in Spec B' },
    ...(showFiltered ? [{ from: 'p', to: 'W', label: 'p ∈ W', dash: true }] : []),
    ...(keepAll
      ? [{ from: 'B', to: 'A', label: 'a “random” open embedding', dash: true }]
      : []),
  ]

  return (
    <WidgetFrame
      title="Which inclusions the distinguished affine base remembers"
      onReset={() => { setKeepAll(false); setShowFiltered(true) }}
      caption={
        <>
          Toggling on the “random” inclusion shows what we are deliberately throwing away: an open embedding of one
          affine open into another that is not distinguished. What survives is still enough, because of
          Proposition 5.3.1 — two affine opens always meet in something covered by sets distinguished in both, so
          the category of affine opens and distinguished inclusions is filtered, and stalks can be computed in it.
        </>
      }
    >
      <Row>
        <Toggle label="also keep non-distinguished inclusions" value={keepAll} onChange={setKeepAll} />
        <Toggle label="show a point p in the intersection" value={showFiltered} onChange={setShowFiltered} />
        <Readout label="base is filtered" value={showFiltered ? 'yes — W works for both' : '—'} />
      </Row>
      <Diagram nodes={nodes} arrows={arrows} cell={[190, 78]} />
    </WidgetFrame>
  )
}

/**
 * Exercise 13.3.D as a test you can run: is the map α an isomorphism?
 */
function QuasicoherenceTestWidget() {
  const [ex, setEx] = useState<'triv' | 'sky0' | 'skyt' | 'nilp'>('triv')
  const info = {
    triv: {
      name: 'O_X on Spec k[t]',
      gamma: 'k[t]',
      gammaf: 'k[t]_f',
      alpha: 'isomorphism',
      qc: 'quasicoherent',
    },
    sky0: {
      name: 'skyscraper k(t) at the generic point',
      gamma: 'k(t)',
      gammaf: 'k(t)',
      alpha: 'isomorphism (k(t) is already f-local)',
      qc: 'quasicoherent (Exercise 13.2.A(b))',
    },
    skyt: {
      name: 'skyscraper k(t) at the origin [(t)]',
      gamma: 'k(t)',
      gammaf: '0 for f = t',
      alpha: 'not an isomorphism: k(t)_t = k(t) ≠ 0',
      qc: 'not quasicoherent (Exercise 13.2.A(a))',
    },
    nilp: {
      name: 'sheaf of nilpotents on Spec A',
      gamma: '𝔑(A)',
      gammaf: '𝔑(A_f) = 𝔑(A)_f',
      alpha: 'isomorphism',
      qc: 'quasicoherent (Exercise 13.3.G)',
    },
  }[ex]

  return (
    <WidgetFrame
      title="Exercise 13.3.D as a test you can run"
      onReset={() => setEx('triv')}
      caption={
        <>
          Quasicoherence has become a single equation: the restriction to{' '}
          <M>{String.raw`\Spec A_f`}</M> must be <em>exactly</em> the localisation of the sections over{' '}
          <M>{String.raw`\Spec A`}</M>. Every pathological example in this chapter fails precisely this test.
        </>
      }
    >
      <Row>
        <Choice
          value={ex}
          onChange={setEx}
          options={[
            { value: 'triv', label: 'O_X' },
            { value: 'sky0', label: 'skyscraper at (0)' },
            { value: 'skyt', label: 'skyscraper at (t)' },
            { value: 'nilp', label: 'nilpotents' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="sheaf" value={info.name} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\Gamma(\Spec A,\sF)`}</M>} value={info.gamma} />
        <Readout label={<M>{String.raw`\Gamma(\Spec A_f,\sF)`}</M>} value={info.gammaf} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\alpha`}</M>} value={info.alpha} />
        <Readout label="verdict" value={info.qc} />
      </Row>
    </WidgetFrame>
  )
}

/** Exercise 13.3.H: clearing denominators by multiplying by a power of s. */
function ExtendBySWidget() {
  const [n, setN] = useState(0)
  const pole = 3
  const extends_ = n >= pole
  return (
    <WidgetFrame
      title="Extending a section by multiplying by a power of s"
      onReset={() => setN(0)}
      caption={
        <>
          A section over <M>{String.raw`X_s`}</M> is allowed to blow up along the vanishing locus of{' '}
          <M>{String.raw`s`}</M>. Multiplying by <M>{String.raw`s^n`}</M> kills the pole as soon as{' '}
          <M>{String.raw`n`}</M> is large enough — which is exactly the statement that{' '}
          <M>{String.raw`\Gamma(X_s, \sF)`}</M> is the degree-zero part of the localisation of{' '}
          <M>{String.raw`\oplus_{n \ge 0}\Gamma(X, \sF \otimes \sL^{\otimes n})`}</M> at{' '}
          <M>{String.raw`s`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={6} />
        <Readout label="section" value={`t / s^${pole}`} />
        <Readout label={<M>{String.raw`s^n \cdot (\text{section})`}</M>} value={n >= pole ? (n === pole ? 't' : `t · s^${n - pole}`) : `t / s^${pole - n}`} />
        <Readout label="extends over all of X?" value={extends_ ? 'yes' : 'no — still has a pole'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S03() {
  return (
    <Section num="13.3" title="Characterizing quasicoherence using the distinguished affine base">
      <p>
        Because quasicoherent sheaves are locally of a very special form, in order to “know” a quasicoherent sheaf,
        we need only know what the sections are over every affine open set, and how to restrict sections from an
        affine open set <M>{String.raw`U`}</M> to a <em>distinguished</em> affine open subset of{' '}
        <M>{String.raw`U`}</M>. We
        make this precise by defining what I will call the <em>distinguished affine base</em> of the{' '}
        <C id="zariski-topology">Zariski topology</C> — not a <C id="base-of-a-topology">base</C> in the usual
        sense. The point of this discussion is to give a useful characterization of quasicoherence, but you may
        wish to just jump to §13.3.3.
      </p>
      <p>
        The open sets of the distinguished affine base are the affine open subsets of <M>{String.raw`X`}</M>. We
        have already observed that this forms a base. But forget that fact. We like distinguished open sets{' '}
        <M>{String.raw`\Spec A_f \into \Spec A`}</M>, and we don’t really understand open embeddings of one random
        affine open subset in another. So we just remember the “nice” inclusions.
      </p>

      <Definition num="13.3.1">
        <p>
          The <strong>distinguished affine base</strong> of a scheme <M>{String.raw`X`}</M> is the data of the
          affine open sets and the distinguished inclusions.
        </p>
      </Definition>

      <p>
        In other words, we remember only some of the open sets (the affine open sets), and <em>only some of the
        morphisms between them</em> (the distinguished morphisms). For experts: if you think of a topology as a category
        (the category of open sets), we have described a subcategory.
      </p>
      <p>
        We can define a sheaf on the distinguished affine base in the obvious way: we have a set (or abelian group,
        or ring) for each affine open set, and we know how to restrict to distinguished open sets. (You should
        think through the statement of the identity and gluability axioms yourself.)
      </p>
      <p>
        Given a sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>, we get a sheaf on the distinguished
        affine base. You can guess where we are going: we will show that all the information of the sheaf is
        contained in the information of the sheaf on the distinguished affine base.
      </p>
      <p>
        As a warm-up, we can recover stalks as follows. (We will be implicitly using only the following fact. We
        have a collection of open subsets, and <em>some</em> inclusions among these subsets, such that if we have any{' '}
        <M>{String.raw`p \in U, V`}</M> where <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> are in our
        collection of open sets, there is some <M>{String.raw`W`}</M> containing <M>{String.raw`p`}</M>, and
        contained in <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> such that{' '}
        <M>{String.raw`W \into U`}</M> and <M>{String.raw`W \into V`}</M> are both in our collection of
        inclusions. In the case we are considering here, this is the key Proposition 5.3.1 that given any two
        affine open sets <M>{String.raw`\Spec A`}</M>, <M>{String.raw`\Spec B`}</M> in <M>{String.raw`X`}</M>,{' '}
        <M>{String.raw`\Spec A \cap \Spec B`}</M> could be covered by affine open sets that were simultaneously
        distinguished in <M>{String.raw`\Spec A`}</M> and <M>{String.raw`\Spec B`}</M>. In fancy language: the
        category of affine open sets, and distinguished inclusions, forms a{' '}
        <C id="filtered-set">filtered set</C>.)
      </p>

      <Expand kind="widget" title="What the distinguished affine base keeps, and what it throws away">
        <p>
          The base is a machine with a deliberately restricted set of moving parts: only affine opens, and only
          distinguished inclusions between them. The claim that nothing is lost turns entirely on the filtration
          property below — that any two affine opens can be compared inside a third that is distinguished in both.
        </p>
        <DistinguishedBaseWidget />
      </Expand>

      <p>
        The stalk <M>{String.raw`\sF_p`}</M> is the colimit{' '}
        <M>{String.raw`\varinjlim (f \in \sF(U))`}</M> where the colimit is over all open sets contained in{' '}
        <M>{String.raw`X`}</M>. We compare this to <M>{String.raw`\varinjlim (f \in \sF(U))`}</M> where the colimit
        is over all affine open sets, and all distinguished inclusions. You can check that the elements of one
        correspond to elements of the other. (Think carefully about this!)
      </p>

      <Exercise num="13.3.A">
        <p>
          Show that a section of a sheaf on the distinguished affine base is determined by the section’s{' '}
          <C id="germ">germs</C>.
        </p>
      </Exercise>

      <Theorem num="13.3.2">
        <ul className="ml-6 list-outside space-y-1.5">
          <li>
            (a) A sheaf on the distinguished affine base <M>{String.raw`\sF^b`}</M> determines a unique (up to
            unique isomorphism) sheaf <M>{String.raw`\sF`}</M> which when restricted to the affine base is{' '}
            <M>{String.raw`\sF^b`}</M>. (Hence if you start with a sheaf, and take the sheaf on the distinguished
            affine base, and then take the induced sheaf, you get the sheaf you started with.)
          </li>
          <li>
            (b) A morphism of sheaves on a distinguished affine base uniquely determines a morphism of sheaves.
          </li>
          <li>
            (c) An <M>{String.raw`\sO_X`}</M>-module “on the distinguished affine base” yields an{' '}
            <M>{String.raw`\sO_X`}</M>-module.
          </li>
        </ul>
      </Theorem>

      <p>
        This proof is identical to our argument of §2.5 showing that sheaves are (essentially) the same as sheaves
        on a base, using the “sheaf of compatible germs” construction. The main reason for repeating it is to let
        you see that all that is needed is for the open sets to form a filtered set (or in the current case, that
        the category of open sets and distinguished inclusions is filtered).
      </p>
      <p>
        For experts: (a) and (b) are describing an <C id="equivalence-of-categories">equivalence of categories</C>{' '}
        between sheaves on the Zariski topology of <M>{String.raw`X`}</M> and sheaves on the distinguished affine
        base of <M>{String.raw`X`}</M>.
      </p>

      <Proof>
        <p>
          (a) Suppose <M>{String.raw`\sF^b`}</M> is a sheaf on the distinguished affine base. Then we can define
          stalks.
        </p>
        <p>
          For <em>any</em> open set <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M>, define the sheaf of
          compatible germs
        </p>
        <MD>{String.raw`
\sF(U) \ :=\ \left\{ (f_p \in \sF^b_p)_{p \in U} :
\begin{array}{l}
\text{for all } p \in U,\\
\text{there exists } U_p \text{ with } p \in U_p \subset U,\ F^p \in \sF^b(U_p)\\
\text{such that } F^p_q = f_q \text{ for all } q \in U_p
\end{array}\right\}`}</MD>
        <p>
          where each <M>{String.raw`U_p`}</M> is in our base, and <M>{String.raw`F^p_q`}</M> means “the germ of{' '}
          <M>{String.raw`F^p`}</M> at <M>{String.raw`q`}</M>”. (As usual, those who want to worry about the empty
          set are welcome to.)
        </p>
        <p>
          This really is a sheaf: convince yourself that we have restriction maps, identity, and gluability, really
          quite easily.
        </p>
        <p>
          I next claim that if <M>{String.raw`U`}</M> is in our base, that{' '}
          <M>{String.raw`\sF(U) = \sF^b(U)`}</M>. We clearly have a map{' '}
          <M>{String.raw`\sF^b(U) \to \sF(U)`}</M>. This is an isomorphism on stalks, and hence an isomorphism by
          Exercise 2.4.E.
        </p>

        <Exercise num="13.3.B">
          <p>Prove (b) (cf. Exercise 2.5.C).</p>
        </Exercise>

        <Exercise num="13.3.C">
          <p>Prove (c) (cf. Remark 2.5.3).</p>
        </Exercise>

        <p>The proof of Theorem 13.3.2 is now complete.</p>
      </Proof>

      <p>
        <RunIn>13.3.3. A characterization of quasicoherent sheaves in terms of distinguished inclusions.</RunIn>
        We use this perspective to give a useful characterization of quasicoherent sheaves among{' '}
        <M>{String.raw`\sO_X`}</M>-modules. Suppose <M>{String.raw`\sF`}</M> is an{' '}
        <M>{String.raw`\sO_X`}</M>-module, and{' '}
        <M>{String.raw`\Spec A_f \into \Spec A \subset X`}</M> is a distinguished open subscheme of an affine open
        subscheme of <M>{String.raw`X`}</M>. Let{' '}
        <M>{String.raw`\phi\colon \Gamma(\Spec A, \sF) \to \Gamma(\Spec A_f, \sF)`}</M> be the restriction map. The
        source of <M>{String.raw`\phi`}</M> is an <M>{String.raw`A`}</M>-module, and the target is an{' '}
        <M>{String.raw`A_f`}</M>-module, so by the <C id="universal-property">universal property</C> of
        localization (Exercise 1.3.D), <M>{String.raw`\phi`}</M> naturally factors as:
      </p>
      <MD>{String.raw`
\begin{array}{ccc}
\Gamma(\Spec A, \sF) & \xrightarrow{\ \ \phi\ \ } & \Gamma(\Spec A_f, \sF)\\[2pt]
{\scriptstyle \otimes_A A_f}\searrow & & \nearrow{\scriptstyle \alpha}\\[2pt]
 & \Gamma(\Spec A, \sF)_f &
\end{array}`}</MD>

      <Exercise num="13.3.D" title="very important exercise">
        <p>
          Show that an <M>{String.raw`\sO_X`}</M>-module <M>{String.raw`\sF`}</M> is quasicoherent if and only if
          for each such distinguished <M>{String.raw`\Spec A_f \into \Spec A`}</M>, <M>{String.raw`\alpha`}</M> is
          an isomorphism.
        </p>
      </Exercise>

      <Expand kind="widget" title="Run the quasicoherence test on four sheaves">
        <p>
          Exercise 13.3.D turns a definition involving “for every affine open there exists a module” into something
          you can check by hand: one map, and the question of whether it is an isomorphism. Watch the skyscraper at
          a closed point fail it.
        </p>
        <QuasicoherenceTestWidget />
      </Expand>

      <p>
        Thus a quasicoherent sheaf is (equivalent to) the data of one module for each affine open subset (a module
        over the corresponding ring), such that the module over a distinguished open set{' '}
        <M>{String.raw`\Spec A_f`}</M> is given by localizing the module over <M>{String.raw`\Spec A`}</M>. The
        next exercise shows that this will be an easy criterion to check.
      </p>

      <Exercise num="13.3.E" title="important exercise; cf. the QCQS Lemma 7.3.5">
        <p>
          Suppose <M>{String.raw`X`}</M> is a <C id="quasicompact">quasicompact</C> and{' '}
          <C id="quasiseparated">quasiseparated</C> scheme (i.e., covered by a finite number of affine open sets,
          the pairwise intersection of which is also covered by a finite number of affine open sets). Suppose{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>, and let{' '}
          <M>{String.raw`f \in \Gamma(X, \sO_X)`}</M> be a function on <M>{String.raw`X`}</M>. Show that the
          restriction map
        </p>
        <MD>{String.raw`\mathrm{res}_{X_f \subset X}\colon \Gamma(X, \sF) \to \Gamma(X_f, \sF)`}</MD>
        <p>
          (here <M>{String.raw`X_f`}</M> is the open subset of <M>{String.raw`X`}</M> where{' '}
          <M>{String.raw`f`}</M> doesn’t vanish) is precisely localization. In other words show that there is an
          isomorphism <M>{String.raw`\Gamma(X, \sF)_f \to \Gamma(X_f, \sF)`}</M> making the following diagram
          commute.
        </p>
        <MD>{String.raw`
\begin{array}{ccc}
\Gamma(X, \sF) & \xrightarrow{\ \ \mathrm{res}_{X_f \subset X}\ \ } & \Gamma(X_f, \sF)\\[2pt]
{\scriptstyle \otimes_{\Gamma(X,\sO_X)}(\Gamma(X,\sO_X)_f)}\searrow & & \nearrow{\scriptstyle \sim}\\[2pt]
 & \Gamma(X, \sF)_f &
\end{array}`}</MD>
        <p>
          (Hint: Apply the exact functor <M>{String.raw`\otimes_{\Gamma(X,\sO_X)}\Gamma(X, \sO_X)_f`}</M> to the
          exact sequence
        </p>
        <MD>{String.raw`0 \to \Gamma(X, \sF) \to \oplus_i \Gamma(U_i, \sF) \to \oplus \Gamma(U_{ijk}, \sF)`}</MD>
        <p>
          where the <M>{String.raw`U_i`}</M> form a finite affine cover of <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`U_{ijk}`}</M> form a finite affine cover of <M>{String.raw`U_i \cap U_j`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.3.F" title="important exercise, corollary to Exercise 13.3.E: pushforwards of quasicoherent sheaves are quasicoherent in reasonable circumstances">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a quasicompact quasiseparated morphism, and{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>. Show that{' '}
          <C id="pushforward-sheaf"><M>{String.raw`\pi_* \sF`}</M></C> is a quasicoherent sheaf on{' '}
          <M>{String.raw`Y`}</M>.
        </p>
      </Exercise>

      <Exercise num="13.3.G" title="good practice: the sheaf of nilpotents">
        <p>
          If <M>{String.raw`A`}</M> is a ring, and <M>{String.raw`f \in A`}</M>, show that{' '}
          <M>{String.raw`\mathfrak{N}(A_f) \iso \mathfrak{N}(A)_f`}</M>. Use this to define/construct the
          quasicoherent <strong>sheaf of nilpotents</strong> on any scheme <M>{String.raw`X`}</M>. This is an
          example of an <C id="ideal-sheaf">ideal sheaf</C> (of <M>{String.raw`\sO_X`}</M>).
        </p>
      </Exercise>

      <Exercise num="13.3.H" title="important exercise, to be used repeatedly">
        <p>
          Generalize Exercise 13.3.E as follows. Suppose <M>{String.raw`X`}</M> is a quasicompact quasiseparated
          scheme, <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M> with section{' '}
          <M>{String.raw`s`}</M>, and <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on{' '}
          <M>{String.raw`X`}</M>. As in Exercise 13.3.E, let <M>{String.raw`X_s`}</M> be the open subset of{' '}
          <M>{String.raw`X`}</M> where <M>{String.raw`s`}</M> doesn’t vanish. Show that any section of{' '}
          <M>{String.raw`\sF`}</M> over <M>{String.raw`X_s`}</M> can be interpreted as the quotient of a global
          section of <M>{String.raw`\sF \otimes_{\sO_X} \sL^{\otimes n}`}</M> by <M>{String.raw`s^n`}</M>. In
          other words, any section of <M>{String.raw`\sF`}</M> over <M>{String.raw`X_s`}</M> can be extended over
          all of <M>{String.raw`X`}</M>, once you multiply it by a large enough power of <M>{String.raw`s`}</M>.
          More precisely: note that <M>{String.raw`\oplus_{n \ge 0}\Gamma(X, \sL^{\otimes n})`}</M> is a{' '}
          <C id="graded-ring">graded ring</C>, and we interpret <M>{String.raw`s`}</M> as a degree 1 element of it.
          Note also that{' '}
          <M>{String.raw`\oplus_{n \ge 0}\Gamma(X, \sF \otimes_{\sO_X} \sL^{\otimes n})`}</M> is a graded module
          over this ring. Describe a natural map
        </p>
        <MD>{String.raw`\left(\left(\oplus_{n \ge 0}\Gamma(X, \sF \otimes_{\sO_X} \sL^{\otimes n})\right)_s\right)_0 \to \Gamma(X_s, \sF)`}</MD>
        <p>
          and show that it is an isomorphism. (Hint: after showing the existence of the natural map, show it is an
          isomorphism in the affine case.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Clearing a pole with a power of s">
        <p>
          Exercises 13.3.E and 13.3.H are the same gear at two settings. A section defined only where{' '}
          <M>{String.raw`s`}</M> is invertible is a fraction; multiplying by enough copies of{' '}
          <M>{String.raw`s`}</M> clears the denominator and produces an honest global section — of a twisted sheaf,
          which is why the invertible sheaf <M>{String.raw`\sL`}</M> has to come along for the ride.
        </p>
        <ExtendBySWidget />
      </Expand>

      <Exercise num="13.3.I" title="less important exercise">
        <p>
          Give a counterexample to show that Exercise 13.3.E need not hold without the quasicompactness hypothesis.
          (Possible hint: take an infinite disjoint union of affine schemes. The key idea is that infinite direct
          products do not commute with localization.)
        </p>
      </Exercise>

      <p>
        <RunIn>13.3.4. ⋆⋆Grothendieck topologies.</RunIn>
        The distinguished affine base isn’t a topology in the usual sense — the union of two affine sets isn’t
        necessarily affine, for example. It is however a first new example of a generalization of a topology — the
        notion of a <strong><C id="site">site</C></strong> or a{' '}
        <strong><C id="grothendieck-topology">Grothendieck topology</C></strong>. We give the definition to satisfy
        the curious, but we certainly won’t use this notion. (For a clean statement, see{' '}
        <Cite k="Stacks" at="tag 00VH" />; this is intended only as motivation.) The idea is that we should
        abstract away only those notions we need to define sheaves. We need the notion of open set, but it turns
        out that we won’t even need an underlying set, i.e., we won’t even need the notion of points! Let’s think
        through how little we need. For our discussion of sheaves to work, we needed to know what the open sets
        were, and what the (allowed) inclusions were, and these should “behave well”, and in particular the data of
        the open sets and inclusions should form a category. (For example, the composition of an allowed inclusion
        with another allowed inclusion should be an allowed inclusion — in the distinguished affine base, a
        distinguished open set of a distinguished open set is a distinguished open set.) So we just require the
        data of <em>this category</em>. At this point, we can already define <C id="presheaf">presheaf</C> (as just
        a contravariant functor from this category of “open sets”). We saw this idea earlier in Exercise 2.2.A.
      </p>
      <p>
        In order to extend this definition to that of a sheaf, we need to know more information. We want two open
        subsets of an open set to intersect in an open set, so <em>we want the category to be closed under{' '}
        <C id="fibered-product">fibered products</C></em> (cf. Exercise 1.3.O). For the identity and gluability
        axioms, we need to know <em>when some open sets cover another</em>, so we also remember this as part of the
        data of a Grothendieck topology. The data of the coverings satisfy some obvious properties. Every open set
        covers itself (i.e., <em>the identity map in the category of open sets is a covering</em>). Coverings pull
        back: <em>if we have a map <M>{String.raw`Y \to X`}</M>, then any cover of <M>{String.raw`X`}</M> pulls
        back to a cover of <M>{String.raw`Y`}</M></em>. Finally, <em>a cover of a cover should be a cover</em>.
        Such data (satisfying these axioms) is called a <em>Grothendieck topology</em> or a <em>site</em>. (There
        are useful variants of this definition in the literature. Again, we are following <Cite k="Stacks" />.) We
        can define the notion of a sheaf on a Grothendieck topology in the usual way, with no change. A{' '}
        <strong><C id="topos">topos</C></strong> is a scary name for a category of sheaves of sets on a
        Grothendieck topology.
      </p>
      <p>
        Grothendieck topologies are used in a wide variety of contexts in and near algebraic geometry.{' '}
        <C id="etale-cohomology">Étale cohomology</C> (using the étale topology), a generalization of Galois
        cohomology, is a central tool, as are more general <C id="flat-topology">flat topologies</C>, such as the
        smooth topology. The definition of a <C id="algebraic-stack">Deligne-Mumford or Artin stack</C> uses the
        étale and smooth topology, respectively. Tate developed a good theory of non-archimedean analytic geometry
        over totally disconnected ground fields such as <M>{String.raw`\Q_p`}</M> using a suitable Grothendieck
        topology. Work in <C id="k-theory">K-theory</C> (related for example to Voevodsky’s work) uses exotic
        topologies.
      </p>
    </Section>
  )
}
