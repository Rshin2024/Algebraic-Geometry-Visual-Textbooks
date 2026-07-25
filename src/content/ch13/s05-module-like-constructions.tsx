import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, RunIn, Cite,
  WidgetFrame, Row, Slider, Choice, Readout, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const binom = (n: number, k: number) => {
  if (k < 0 || k > n) return 0
  let r = 1
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1)
  return Math.round(r)
}

/* ------------------------------------------------------------------ widgets */

/** Ranks of T^n, Sym^n and ∧^n of a locally free sheaf of rank m. */
function TensorAlgebraRankWidget() {
  const [m, setM] = useState(3)
  const [n, setN] = useState(2)
  return (
    <WidgetFrame
      title="Ranks of T^n, Sym^n and ∧^n"
      onReset={() => { setM(3); setN(2) }}
      caption={
        <>
          <M>{String.raw`\wedge^n`}</M> dies as soon as <M>{String.raw`n`}</M> exceeds the rank — which is why{' '}
          <M>{String.raw`\wedge^{\rank \sF}\sF`}</M> is the <em>last</em> nonzero exterior power, and is a line
          bundle: the determinant bundle <M>{String.raw`\det \sF`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m = \rank \sF`}</M>} value={m} onChange={setM} min={1} max={6} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={8} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\rank T^n \sF = m^n`}</M>} value={Math.pow(m, n)} />
        <Readout label={<M>{String.raw`\rank \Sym^n \sF = \binom{m+n-1}{n}`}</M>} value={binom(m + n - 1, n)} />
        <Readout label={<M>{String.raw`\rank \wedge^n \sF = \binom{m}{n}`}</M>} value={binom(m, n)} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\det \sF = \wedge^m \sF`}</M>} value="rank 1 — an invertible sheaf" />
        <Readout label={<M>{String.raw`\wedge^n \sF`}</M>} value={n > m ? '0' : n === m ? 'det F' : 'nonzero'} />
      </Row>
    </WidgetFrame>
  )
}

/** The filtration of Sym^r F / ∧^r F attached to a short exact sequence. */
function FiltrationWidget() {
  const [p, setP] = useState(2)
  const [q, setQ] = useState(2)
  const [r, setR] = useState(3)
  const [which, setWhich] = useState<'sym' | 'wedge'>('wedge')
  const sub = (i: number) =>
    which === 'sym'
      ? binom(p + i - 1, i) * binom(q + (r - i) - 1, r - i)
      : binom(p, i) * binom(q, r - i)
  const parts = Array.from({ length: r + 1 }, (_, i) => sub(i))
  const total = parts.reduce((a, b) => a + b, 0)
  const whole = which === 'sym' ? binom(p + q + r - 1, r) : binom(p + q, r)
  return (
    <WidgetFrame
      title="Subquotients of the filtration of Exercises 13.5.E and 13.5.F"
      onReset={() => { setP(2); setQ(2); setR(3); setWhich('wedge') }}
      caption={
        <>
          The filtration is not a direct sum decomposition of sheaves — only locally, after trivialising — but the
          ranks must still add up. That the total matches <M>{String.raw`\rank`}</M> of the whole is a sanity check
          you can perform at every setting, and at <M>{String.raw`p + q = r`}</M> the exterior case collapses to
          the single identity <M>{String.raw`\det \sF = (\det \sF')\otimes(\det \sF'')`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[{ value: 'wedge', label: '∧^r (13.5.F)' }, { value: 'sym', label: 'Sym^r (13.5.E)' }]}
        />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`\rank \sF' = p`}</M>} value={p} onChange={setP} min={0} max={5} />
        <Slider label={<M>{String.raw`\rank \sF'' = q`}</M>} value={q} onChange={setQ} min={0} max={5} />
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={0} max={8} />
      </Row>
      <Row>
        {parts.map((v, i) => (
          <Readout key={i} label={<M>{String.raw`\sG^{${i}}/\sG^{${i + 1}}`}</M>} value={v} />
        ))}
      </Row>
      <Row>
        <Readout label="sum of subquotient ranks" value={total} />
        <Readout label={which === 'sym' ? 'rank Sym^r F' : 'rank ∧^r F'} value={whole} />
        <Readout label="agree?" value={total === whole ? 'yes' : 'no'} />
      </Row>
    </WidgetFrame>
  )
}

/** Torsion, torsion-free, and the sheaf of ideals of a closed point. */
function TorsionWidget() {
  const [example, setExample] = useState<'ideal' | 'skyscraper' | 'sum' | 'field'>('ideal')
  const info = {
    ideal: {
      module: 'I = (t) ⊂ k[t]', tors: '0', free: 'yes (rank 1)', torsionSheaf: 'no',
      caption: 'the ideal sheaf of the origin — the left-hand term of the closed subscheme exact sequence',
      pts: [{ at: 0.35, label: 'origin', kind: 'closed' as const }],
    },
    skyscraper: {
      module: 'k[t]/(t)', tors: 'everything', free: 'no', torsionSheaf: 'yes',
      caption: 'the structure sheaf of the origin — the right-hand term',
      pts: [{ at: 0.35, label: 'origin', kind: 'fuzzy' as const }],
    },
    sum: {
      module: 'k[t] ⊕ k[t]/(t)', tors: 'k[t]/(t)', free: 'no', torsionSheaf: 'no',
      caption: 'neither torsion nor torsion-free; Exercise 13.7.G(c) splits it',
      pts: [{ at: 0.35, label: 'origin', kind: 'fuzzy' as const }],
    },
    field: {
      module: 'k(t)', tors: '0', free: 'no (not finitely generated)', torsionSheaf: 'no',
      caption: 'the skyscraper at the generic point of Exercise 13.2.A(b)',
      pts: [{ at: 0.92, label: 'generic point', kind: 'generic' as const }],
    },
  }[example]

  return (
    <WidgetFrame
      title="Torsion and torsion-freeness on the affine line"
      onReset={() => setExample('ideal')}
      caption={<>{info.caption}</>}
    >
      <Row>
        <Choice
          value={example}
          onChange={setExample}
          options={[
            { value: 'ideal', label: '(t)' },
            { value: 'skyscraper', label: 'k[t]/(t)' },
            { value: 'sum', label: 'k[t] ⊕ k[t]/(t)' },
            { value: 'field', label: 'k(t)' },
          ]}
        />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`M`}</M>} value={info.module} />
        <Readout label={<M>{String.raw`M_{\mathrm{tors}}`}</M>} value={info.tors} />
        <Readout label="locally free?" value={info.free} />
        <Readout label="torsion sheaf?" value={info.torsionSheaf} />
      </Row>
      <NumberLine points={info.pts} label="A¹_k = Spec k[t]" generic="(0)" />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S05() {
  return (
    <Section num="13.5" title="Module-like constructions">
      <p>
        In a similar way, basically any nice construction involving modules extends to quasicoherent sheaves. (One
        exception: the <M>{String.raw`\Hom`}</M> of two <M>{String.raw`A`}</M>-modules is an{' '}
        <M>{String.raw`A`}</M>-module, but the <M>{String.raw`\mathscr{H}\!om`}</M> of two quasicoherent sheaves is
        quasicoherent only in “reasonable” circumstances, see Exercise 13.7.A. The failure of “niceness” is the
        failure of <M>{String.raw`\Hom`}</M> to commute with localization — see the aside in Exercise 13.7.A(a) for
        an example.)
      </p>

      <p>
        <span className="font-semibold text-stone-900">13.5.1.</span>{' '}
        <em>Locally free sheaves from free modules.</em>
      </p>

      <Exercise num="13.5.A" title="possible help for later problems">
        <p>(a) Suppose</p>
        <EqTag tag="13.5.1.1">{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</EqTag>
        <p>
          is a short exact sequence of quasicoherent sheaves on <M>{String.raw`X`}</M>. Suppose{' '}
          <M>{String.raw`U = \Spec A`}</M> is an affine open set where <M>{String.raw`\sF'`}</M>,{' '}
          <M>{String.raw`\sF''`}</M> are free, say{' '}
          <M>{String.raw`\sF'|_{\Spec A} = \widetilde{A}^{\oplus a}`}</M>,{' '}
          <M>{String.raw`\sF''|_{\Spec A} = \widetilde{A}^{\oplus b}`}</M>. (Here <M>{String.raw`a`}</M> and{' '}
          <M>{String.raw`b`}</M> are assumed to be finite for convenience, but this is not necessary, so feel free
          to generalize to the infinite rank case.) Show that <M>{String.raw`\sF`}</M> is also free on{' '}
          <M>{String.raw`\Spec A`}</M>, and that <M>{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</M> can be
          interpreted as coming from the tautological exact sequence{' '}
          <M>{String.raw`0 \to A^{\oplus a} \to A^{\oplus (a+b)} \to A^{\oplus b} \to 0`}</M>. (As a consequence,
          given an exact sequence of quasicoherent sheaves (13.5.1.1) where <M>{String.raw`\sF'`}</M> and{' '}
          <M>{String.raw`\sF''`}</M> are locally free, <M>{String.raw`\sF`}</M> must also be locally free.)
        </p>
        <p>
          (b) In the finite rank case, show that given an open covering by trivializing affine open sets (of the
          form described in (a)), the transition functions (really, matrices) of <M>{String.raw`\sF`}</M> may be
          interpreted as block upper triangular matrices, where the top left{' '}
          <M>{String.raw`a \times a`}</M> blocks are transition functions for <M>{String.raw`\sF'`}</M>, and the
          bottom <M>{String.raw`b \times b`}</M> blocks are transition functions for <M>{String.raw`\sF''`}</M>.
        </p>
      </Exercise>

      <Exercise num="13.5.B">
        <p>
          Suppose (13.5.1.1) is a short exact sequence of quasicoherent sheaves on <M>{String.raw`X`}</M>. By
          Exercise 13.5.A(a), if <M>{String.raw`\sF'`}</M> and <M>{String.raw`\sF''`}</M> are locally free, then{' '}
          <M>{String.raw`\sF`}</M> is too.
        </p>
        <p>
          (a) If <M>{String.raw`\sF`}</M> and <M>{String.raw`\sF''`}</M> are locally free <em>of finite rank</em>,
          show that <M>{String.raw`\sF'`}</M> is too. Hint: Reduce to the case <M>{String.raw`X = \Spec A`}</M>{' '}
          and <M>{String.raw`\sF`}</M> and <M>{String.raw`\sF''`}</M> free. Interpret the map{' '}
          <M>{String.raw`\phi\colon \sF \to \sF''`}</M> as an <M>{String.raw`n \times m`}</M> matrix{' '}
          <M>{String.raw`M`}</M> with values in <M>{String.raw`A`}</M>, with <M>{String.raw`m`}</M> the rank of{' '}
          <M>{String.raw`\sF`}</M> and <M>{String.raw`n`}</M> the rank of <M>{String.raw`\sF''`}</M>. For each
          point <M>{String.raw`p`}</M> of <M>{String.raw`X`}</M>, show that there exist <M>{String.raw`n`}</M>{' '}
          columns <M>{String.raw`\{c_1, \ldots, c_n\}`}</M> of <M>{String.raw`M`}</M> that are linearly independent
          at <M>{String.raw`p`}</M> and hence near <M>{String.raw`p`}</M> (as linear independence is given by
          nonvanishing of the appropriate <M>{String.raw`n \times n`}</M> determinant). Thus{' '}
          <M>{String.raw`X`}</M> can be covered by distinguished open subsets in bijection with the choices of{' '}
          <M>{String.raw`n`}</M> columns of <M>{String.raw`M`}</M>. Restricting to one subset and renaming columns,
          reduce to the case where the determinant of the first <M>{String.raw`n`}</M> columns of{' '}
          <M>{String.raw`M`}</M> is invertible. Then change coordinates on{' '}
          <M>{String.raw`A^{\oplus m} = \sF(\Spec A)`}</M> so that <M>{String.raw`M`}</M> with respect to the new
          coordinates is the identity matrix in the first <M>{String.raw`n`}</M> columns, and 0 thereafter.
          Finally, in this case interpret <M>{String.raw`\sF'`}</M> as{' '}
          <M>{String.raw`\widetilde{A^{\oplus (m-n)}}`}</M>.
        </p>
        <p>
          (b) If <M>{String.raw`\sF'`}</M> and <M>{String.raw`\sF`}</M> are both locally free, show that{' '}
          <M>{String.raw`\sF''`}</M> need not be. (Hint: consider (13.4.1.1), which we will soon interpret as the
          closed subscheme exact sequence (13.5.4.1) for a point on <M>{String.raw`\A^1`}</M>.)
        </p>
      </Exercise>

      <p>
        <span className="font-semibold text-stone-900">13.5.2.</span> <em>Tensor products.</em> Another important
        example is tensor products.
      </p>

      <Exercise num="13.5.C">
        <p>
          If <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> are quasicoherent sheaves, show that{' '}
          <M>{String.raw`\sF \otimes \sG`}</M> is a quasicoherent sheaf described by the following information: If{' '}
          <M>{String.raw`\Spec A`}</M> is an affine open, and{' '}
          <M>{String.raw`\Gamma(\Spec A, \sF) = M`}</M> and <M>{String.raw`\Gamma(\Spec A, \sG) = N`}</M>, then{' '}
          <M>{String.raw`\Gamma(\Spec A, \sF \otimes \sG) = M \otimes_A N`}</M>, and the restriction map{' '}
          <M>{String.raw`\Gamma(\Spec A, \sF \otimes \sG) \to \Gamma(\Spec A_f, \sF \otimes \sG)`}</M> is precisely
          the localization map{' '}
          <M>{String.raw`M \otimes_A N \to (M \otimes_A N)_f \iso M_f \otimes_{A_f} N_f`}</M>. (We are using the
          algebraic fact that <M>{String.raw`(M \otimes_A N)_f \iso M_f \otimes_{A_f} N_f`}</M>. You can prove this
          by universal property if you want, or by using the explicit construction.)
        </p>
      </Exercise>

      <p>
        Note that thanks to the machinery behind the distinguished affine base,{' '}
        <C id="sheafification">sheafification</C> is taken care of. This is a feature we will use often:
        constructions involving quasicoherent sheaves that involve sheafification for general sheaves don’t require
        sheafification when considered on the distinguished affine base. Along with the fact that injectivity,
        surjectivity, kernels and so on may be computed on affine opens, this is the reason that it is particularly
        convenient to think about quasicoherent sheaves in terms of affine open sets.
      </p>
      <p>
        Given a section <M>{String.raw`s`}</M> of <M>{String.raw`\sF`}</M> and a section <M>{String.raw`t`}</M> of{' '}
        <M>{String.raw`\sG`}</M>, we have a section <M>{String.raw`s \otimes t`}</M> of{' '}
        <M>{String.raw`\sF \otimes \sG`}</M>. If <M>{String.raw`\sF`}</M> is an invertible sheaf, this section is
        often denoted <M>{String.raw`st`}</M>.
      </p>

      <p>
        <span className="font-semibold text-stone-900">13.5.3.</span> <em>Tensor algebra constructions.</em>
      </p>
      <p>
        For the next exercises, recall the following. If <M>{String.raw`M`}</M> is an{' '}
        <M>{String.raw`A`}</M>-module, then the <strong><C id="tensor-algebra">tensor algebra</C>{' '}
        <M>{String.raw`T^\bullet(M)`}</M></strong> is a noncommutative algebra, graded by{' '}
        <M>{String.raw`\Z^{\ge 0}`}</M>, defined as follows. <M>{String.raw`T^0(M) = A`}</M>,{' '}
        <M>{String.raw`T^n(M) = M \otimes_A \cdots \otimes_A M`}</M> (where <M>{String.raw`n`}</M> terms appear in
        the product), and multiplication is what you expect.
      </p>
      <p>
        The <strong><C id="symmetric-algebra">symmetric algebra</C> <M>{String.raw`\Sym^\bullet M`}</M></strong> is
        a symmetric algebra, graded by <M>{String.raw`\Z^{\ge 0}`}</M>, defined as the quotient of{' '}
        <M>{String.raw`T^\bullet(M)`}</M> by the (two-sided) ideal generated by all elements of the form{' '}
        <M>{String.raw`x \otimes y - y \otimes x`}</M> for all <M>{String.raw`x, y \in M`}</M>. Thus{' '}
        <M>{String.raw`\Sym^n M`}</M> is the quotient of <M>{String.raw`M \otimes \cdots \otimes M`}</M> by the
        relations of the form{' '}
        <M>{String.raw`m_1 \otimes \cdots \otimes m_n - m'_1 \otimes \cdots \otimes m'_n`}</M> where{' '}
        <M>{String.raw`(m'_1, \ldots, m'_n)`}</M> is a rearrangement of <M>{String.raw`(m_1, \ldots, m_n)`}</M>.
      </p>
      <p>
        The <strong><C id="exterior-algebra">exterior algebra</C> <M>{String.raw`\wedge^\bullet M`}</M></strong> is
        defined to be the quotient of <M>{String.raw`T^\bullet M`}</M> by the (two-sided) ideal generated by all
        elements of the form <M>{String.raw`x \otimes x`}</M> for all <M>{String.raw`x \in M`}</M>. Expanding{' '}
        <M>{String.raw`(a+b) \otimes (a+b)`}</M>, we see that <M>{String.raw`a \otimes b = -b \otimes a`}</M> in{' '}
        <M>{String.raw`\wedge^2 M`}</M>. This implies that if 2 is invertible in <M>{String.raw`A`}</M> (e.g., if{' '}
        <M>{String.raw`A`}</M> is a field of characteristic not 2), <M>{String.raw`\wedge^n M`}</M> is the quotient
        of <M>{String.raw`M \otimes \cdots \otimes M`}</M> by the relations of the form{' '}
        <M>{String.raw`m_1 \otimes \cdots \otimes m_n - (-1)^{\mathrm{sgn}(\sigma)} m_{\sigma(1)} \otimes \cdots \otimes m_{\sigma(n)}`}</M>{' '}
        where <M>{String.raw`\sigma`}</M> is a permutation of <M>{String.raw`\{1, \ldots, n\}`}</M>. The exterior
        algebra is a “skew-commutative” <M>{String.raw`A`}</M>-algebra.
      </p>
      <p>
        Better: both <M>{String.raw`\Sym`}</M> and <M>{String.raw`\wedge`}</M> can be defined by universal
        properties. For example, any map of <M>{String.raw`A`}</M>-modules{' '}
        <M>{String.raw`M^{\otimes n} \to N`}</M> that is symmetric in the <M>{String.raw`n`}</M> entries factors
        uniquely through <M>{String.raw`\Sym^n_A(M)`}</M>.
      </p>
      <p>
        It is most correct to write <M>{String.raw`T^\bullet_A(M)`}</M>,{' '}
        <M>{String.raw`\Sym^\bullet_A(M)`}</M>, and <M>{String.raw`\wedge^\bullet_A(M)`}</M>, but the “base ring”{' '}
        <M>{String.raw`A`}</M> is usually omitted for convenience.
      </p>

      <Exercise num="13.5.D">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is a quasicoherent sheaf. Define the quasicoherent sheaves{' '}
          <M>{String.raw`T^n \sF`}</M>, <M>{String.raw`\Sym^n \sF`}</M>, and <M>{String.raw`\wedge^n \sF`}</M>.
          (One possibility: describe them on each affine open set, and use the characterization of Important
          Exercise 13.3.D.) If <M>{String.raw`\sF`}</M> is locally free of rank <M>{String.raw`m`}</M>, show that{' '}
          <M>{String.raw`T^n \sF`}</M>, <M>{String.raw`\Sym^n \sF`}</M>, and <M>{String.raw`\wedge^n \sF`}</M> are
          locally free, and find their ranks. (Remark: These constructions can be defined for{' '}
          <M>{String.raw`\sO`}</M>-modules on an arbitrary ringed space.) We note that in this case,{' '}
          <M>{String.raw`\wedge^{\rank \sF}\sF`}</M> is denoted <M>{String.raw`\det \sF`}</M>, and is called the{' '}
          <strong><C id="determinant-line-bundle">determinant (line) bundle</C></strong> or (both better and worse)
          the <strong>determinant locally free sheaf</strong>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn the rank dials on T^n, Sym^n and ∧^n">
        <p>
          These three constructions are three different quotients of the same tensor power, and the only thing you
          have to know about them locally is how big they are. Push <M>{String.raw`n`}</M> past the rank and watch{' '}
          <M>{String.raw`\wedge^n`}</M> vanish while <M>{String.raw`\Sym^n`}</M> keeps growing.
        </p>
        <TensorAlgebraRankWidget />
      </Expand>

      <p>
        You can also define the sheaf of noncommutative algebras <M>{String.raw`T^\bullet \sF`}</M>, the sheaf of
        commutative algebras <M>{String.raw`\Sym^\bullet \sF`}</M>, and the sheaf of skew-commutative algebras{' '}
        <M>{String.raw`\wedge^\bullet \sF`}</M>.
      </p>

      <Exercise num="13.5.E">
        <p>
          Suppose <M>{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</M> is an exact sequence of locally free
          sheaves. Show that for any <M>{String.raw`r`}</M>, there is a filtration of{' '}
          <M>{String.raw`\Sym^r \sF`}</M>
        </p>
        <MD>{String.raw`\Sym^r \sF = \sG^0 \supset \sG^1 \supset \cdots \supset \sG^r \supset \sG^{r+1} = 0`}</MD>
        <p>with subquotients</p>
        <MD>{String.raw`\sG^p/\sG^{p+1} \iso (\Sym^p \sF') \otimes (\Sym^{r-p} \sF'').`}</MD>
        <p>
          (Here are two different possible hints for this and Exercise 13.5.F: (1) Interpret the transition
          matrices for <M>{String.raw`\sF`}</M> as block upper triangular, with two blocks, where one diagonal
          block gives the transition matrices for <M>{String.raw`\sF'`}</M>, and the other gives the transition
          matrices for <M>{String.raw`\sF''`}</M> (cf. Exercise 13.5.1.1(b)). Then appropriately interpret the
          transition matrices for <M>{String.raw`\Sym^r \sF`}</M> as block upper triangular, with{' '}
          <M>{String.raw`r + 1`}</M> blocks. (2) It suffices to consider a small enough affine open set{' '}
          <M>{String.raw`\Spec A`}</M>, where <M>{String.raw`\sF'`}</M>, <M>{String.raw`\sF`}</M>,{' '}
          <M>{String.raw`\sF''`}</M> are free, and to show that your construction behaves well with respect to
          localization at an element <M>{String.raw`f \in A`}</M>. In such an open set, the sequence is{' '}
          <M>{String.raw`0 \to A^{\oplus p} \to A^{\oplus (p+q)} \to A^{\oplus q} \to 0`}</M> by the Exercise
          13.5.A. Let <M>{String.raw`e_1, \ldots, e_p`}</M> be the standard basis of{' '}
          <M>{String.raw`A^{\oplus p}`}</M>, and <M>{String.raw`f_1, \ldots, f_q`}</M> be the the standard basis of{' '}
          <M>{String.raw`A^{\oplus q}`}</M>. Let <M>{String.raw`e'_1, \ldots, e'_p`}</M> be denote the images of{' '}
          <M>{String.raw`e_1, \ldots, e_p`}</M> in <M>{String.raw`A^{\oplus (p+q)}`}</M>. Let{' '}
          <M>{String.raw`f'_1, \ldots, f'_q`}</M> be any lifts of <M>{String.raw`f_1, \ldots, f_q`}</M> to{' '}
          <M>{String.raw`A^{\oplus (p+q)}`}</M>. Note that <M>{String.raw`f'_i`}</M> is well-defined modulo{' '}
          <M>{String.raw`e'_1, \ldots, e'_p`}</M>. Note that
        </p>
        <MD>{String.raw`\Sym^r \sF|_{\Spec A} \iso \oplus_{i=0}^{r} \Sym^i \sF'|_{\Spec A} \otimes_{\sO_{\Spec A}} \Sym^{r-i}\sF''|_{\Spec A}.`}</MD>
        <p>
          Show that{' '}
          <M>{String.raw`\sG^p := \oplus_{i=p}^{r} \Sym^i \sF'|_{\Spec A} \otimes_{\sO_{\Spec A}} \Sym^{r-i}\sF''|_{\Spec A}`}</M>{' '}
          gives a well-defined (locally free) subsheaf that is independent of the choices made, e.g., of the basis{' '}
          <M>{String.raw`e_1, \ldots, e_p`}</M>, <M>{String.raw`f_1, \ldots, f_q`}</M>, and the lifts{' '}
          <M>{String.raw`f'_1, \ldots, f'_q`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.5.F" title="useful exercise">
        <p>
          Suppose <M>{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</M> is an exact sequence of locally free
          sheaves. Show that for any <M>{String.raw`r`}</M>, there is a filtration of{' '}
          <M>{String.raw`\wedge^r \sF`}</M>:
        </p>
        <MD>{String.raw`\wedge^r \sF = \sG^0 \supset \sG^1 \supset \cdots \supset \sG^r \supset \sG^{r+1} = 0`}</MD>
        <p>with subquotients</p>
        <MD>{String.raw`\sG^p/\sG^{p+1} \iso (\wedge^p \sF') \otimes (\wedge^{r-p}\sF'')`}</MD>
        <p>
          for each <M>{String.raw`p`}</M>. In particular, if the sheaves have finite rank, then{' '}
          <M>{String.raw`\det \sF = (\det \sF') \otimes (\det \sF'')`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Check the bookkeeping of the filtration">
        <p>
          The mechanism here is the block upper triangular transition matrix of Exercise 13.5.A(b): each block of
          the filtration collects the terms of one bidegree, and the “upper triangular” part is precisely what
          stops the filtration from splitting globally. Only the ranks are canonical — check that they add up.
        </p>
        <FiltrationWidget />
      </Expand>

      <Exercise num="13.5.G">
        <p>
          Suppose <M>{String.raw`\sF`}</M> is locally free of rank <M>{String.raw`n`}</M>. Describe a map{' '}
          <M>{String.raw`\wedge^r \sF \times \wedge^{n-r}\sF \to \wedge^n \sF`}</M> that induces an isomorphism{' '}
          <M>{String.raw`\wedge^r \sF \to (\wedge^{n-r}\sF)^\vee \otimes \wedge^n \sF`}</M>. This is called a{' '}
          <strong>perfect pairing of vector bundles</strong>. (If you know about perfect pairings of vector spaces,
          do you see why this is a generalization?) You might use this later in showing duality of Hodge numbers of
          regular varieties over algebraically closed fields, Exercise 21.5.L.
        </p>
      </Exercise>

      <Exercise num="13.5.H" title="determinant line bundles behave well in exact sequences">
        <p>
          Suppose <M>{String.raw`0 \to \sF_1 \to \cdots \to \sF_n \to 0`}</M> is an exact sequence of finite rank
          locally free sheaves on <M>{String.raw`X`}</M>. Show that “the alternating product of determinant bundles
          is trivial”:
        </p>
        <MD>{String.raw`\det(\sF_1) \otimes \det(\sF_2)^\vee \otimes \det(\sF_3) \otimes \det(\sF_4)^\vee \otimes \cdots \otimes \det(\sF_n)^{(-1)^n} \iso \sO_X.`}</MD>
        <p>
          (Hint: break the exact sequence into short exact sequences. Use Exercise 13.5.B(a) to show that they are
          short exact sequences of <em>finite rank locally free sheaves</em>. Then use Exercise 13.5.F.)
        </p>
      </Exercise>

      <p>
        <RunIn>13.5.4. Important: Quasicoherent sheaves of ideals correspond to closed subschemes.</RunIn>
        Recall that if <M>{String.raw`i\colon X \into Y`}</M> is a <C id="closed-embedding">closed embedding</C>,
        then we have a surjection of sheaves on <M>{String.raw`Y`}</M>:{' '}
        <M>{String.raw`\sO_Y \onto i_* \sO_X`}</M> (§8.1). (The <M>{String.raw`i_*`}</M> is often omitted, as we
        are considering the sheaf on <M>{String.raw`X`}</M> as being a sheaf on <M>{String.raw`Y`}</M>.) The kernel{' '}
        <M>{String.raw`\sI_{X/Y}`}</M> is a “sheaf of ideals” in <M>{String.raw`Y`}</M>: for each open subset{' '}
        <M>{String.raw`U`}</M> of <M>{String.raw`Y`}</M>, the sections form an ideal in the ring of functions on{' '}
        <M>{String.raw`U`}</M>.
      </p>
      <p>
        Compare (hard) Exercise 8.1.H and the characterization of quasicoherent sheaves given in (possibly hard)
        Exercise 13.3.D. You will see that a sheaf of ideals is quasicoherent if and only if it comes from a closed
        subscheme. (An example of a non-quasicoherent sheaf of ideals was given in Exercise 8.1.F.) We call
      </p>
      <EqTag tag="13.5.4.1">{String.raw`0 \to \sI_{X/Y} \to \sO_Y \to i_* \sO_X \to 0`}</EqTag>
      <p>
        the <strong>closed subscheme exact sequence</strong> corresponding to <M>{String.raw`X \into Y`}</M>. See
        (13.4.1.1) for an example.
      </p>

      <p>
        <RunIn>13.5.5. Torsion-free sheaves (a stalk-local condition) and torsion sheaves.</RunIn>
        An <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is said to be{' '}
        <strong><C id="torsion-free-module">torsion-free</C></strong> if <M>{String.raw`am = 0`}</M> implies that
        either <M>{String.raw`a`}</M> is a <C id="zerodivisor">zerodivisor</C> in <M>{String.raw`A`}</M> or{' '}
        <M>{String.raw`m = 0`}</M>.
      </p>
      <p>
        In the case where <M>{String.raw`A`}</M> is an <C id="integral-domain">integral domain</C>, which is
        basically the only context in which we will use this concept, the definition of torsion-freeness can be
        restated as <M>{String.raw`am = 0`}</M> only if <M>{String.raw`a = 0`}</M> or{' '}
        <M>{String.raw`m = 0`}</M>. In this case, the <strong>torsion submodule</strong> of{' '}
        <M>{String.raw`M`}</M>, denoted <M>{String.raw`M_{\mathrm{tors}}`}</M>, consists of those elements of{' '}
        <M>{String.raw`M`}</M> annihilated by some nonzero element of <M>{String.raw`A`}</M>. (If{' '}
        <M>{String.raw`A`}</M> is not an integral domain, this construction needn’t yield an{' '}
        <M>{String.raw`A`}</M>-module.) Clearly <M>{String.raw`M`}</M> is torsion-free if and only if{' '}
        <M>{String.raw`M_{\mathrm{tors}} = 0`}</M>. We say a module <M>{String.raw`M`}</M> over an integral domain{' '}
        <M>{String.raw`A`}</M> is <strong>torsion</strong> if{' '}
        <M>{String.raw`M = M_{\mathrm{tors}}`}</M>; this is equivalent to{' '}
        <M>{String.raw`M \otimes_A K(A) = 0`}</M>.
      </p>
      <p>
        If <M>{String.raw`X`}</M> is a scheme, then an <M>{String.raw`\sO_X`}</M>-module <M>{String.raw`\sF`}</M>{' '}
        is said to be <strong>torsion-free</strong> if <M>{String.raw`\sF_p`}</M> is a torsion-free{' '}
        <M>{String.raw`\sO_{X,p}`}</M>-module for all <M>{String.raw`p`}</M>. (Caution:{' '}
        <Cite k="Gr-EGA" /> calls this “strictly torsion-free”.)
      </p>

      <p>
        <span className="font-semibold text-stone-900">13.5.6.</span>{' '}
        <em>Definition: torsion quasicoherent sheaves on reduced schemes.</em> Motivated by the definition of{' '}
        <M>{String.raw`M_{\mathrm{tors}}`}</M> above, we say that a quasicoherent sheaf on a{' '}
        <em><C id="reduced-scheme">reduced</C></em> scheme is <strong>torsion</strong> if its stalk at the generic
        point of every <C id="irreducible-component">irreducible component</C> is 0. We will mainly use this for
        coherent sheaves on regular curves, where this notion is very simple indeed (see Exercise 13.7.G(b)), but
        in the literature it comes up in more general situations.
      </p>

      <Expand kind="widget" title="Torsion, torsion-free, and the two ends of the closed subscheme sequence">
        <p>
          The sequence <M>{String.raw`0 \to \sI_{X/Y} \to \sO_Y \to i_*\sO_X \to 0`}</M> has a torsion-free sheaf
          on the left and a torsion sheaf on the right whenever <M>{String.raw`X`}</M> is a point of a curve.
          Flipping between the four modules below shows how much of a quasicoherent sheaf can hide over a single
          closed point, and how the generic stalk is the thing that decides “torsion”.
        </p>
        <TorsionWidget />
      </Expand>
    </Section>
  )
}
