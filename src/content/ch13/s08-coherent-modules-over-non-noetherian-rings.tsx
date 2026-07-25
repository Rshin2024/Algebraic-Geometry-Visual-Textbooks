import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, RunIn, Cite,
  WidgetFrame, Row, Choice, Toggle, Readout,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Two-out-of-three for coherence in a short exact sequence. */
function TwoOutOfThreeWidget() {
  const [m, setM] = useState(true)
  const [n, setN] = useState(true)
  const [p, setP] = useState(false)
  const [prop, setProp] = useState<'coh' | 'fg'>('coh')

  const known = [m, n, p].filter(Boolean).length
  let verdict = 'select exactly two'
  let ref = ''
  if (known >= 2 && prop === 'coh') {
    if (m && n && !p) { verdict = 'P is coherent'; ref = 'Exercise 13.8.H (M finitely generated, N coherent)' }
    else if (n && p && !m) { verdict = 'M is coherent'; ref = 'Exercise 13.8.G' }
    else if (m && p && !n) { verdict = 'N is coherent'; ref = 'Exercise 13.8.I' }
    else { verdict = 'all three coherent'; ref = 'nothing left to prove' }
  } else if (known >= 2 && prop === 'fg') {
    if (m && n && !p) { verdict = 'P is finitely generated'; ref = 'Exercise 13.8.C (only N is needed)' }
    else if (n && p && !m) { verdict = 'M need NOT be finitely generated'; ref = 'Exercise 13.8.E: 0 → I → A → A/I → 0' }
    else if (m && p && !n) { verdict = 'N is finitely generated'; ref = 'Exercise 13.8.D' }
    else { verdict = 'all three finitely generated'; ref = '' }
  }

  return (
    <WidgetFrame
      title="Two out of three, for 0 → M → N → P → 0"
      onReset={() => { setM(true); setN(true); setP(false); setProp('coh') }}
      caption={
        <>
          This is the point of the whole section. For coherence the two-out-of-three principle holds without
          exception, which is exactly what makes coherent modules an abelian subcategory. For mere finite
          generation it fails in one of the three slots — and that single failure is why finite generation is not
          good enough.
        </>
      }
    >
      <Row>
        <Choice
          value={prop}
          onChange={setProp}
          options={[{ value: 'coh', label: 'coherent' }, { value: 'fg', label: 'finitely generated' }]}
        />
      </Row>
      <Row>
        <Toggle label="M is known" value={m} onChange={setM} />
        <Toggle label="N is known" value={n} onChange={setN} />
        <Toggle label="P is known" value={p} onChange={setP} />
      </Row>
      <Row>
        <Readout label="conclusion" value={verdict} />
      </Row>
      {ref && <p className="mt-1 text-[12.5px] text-stone-600">{ref}</p>}
    </WidgetFrame>
  )
}

/** When does coherence of A itself buy you anything? */
function CoherentRingWidget() {
  const [ring, setRing] = useState<'noeth' | 'valuation' | 'restricted' | 'bad'>('noeth')
  const info = {
    noeth: {
      name: 'a Noetherian ring, e.g. k[x₁,…,xₙ]', coherent: true,
      note: 'Noetherian ⇒ coherent over itself; all three finiteness notions coincide (Proposition 13.6.2)',
    },
    valuation: {
      name: 'a valuation ring R of a non-discretely valued K', coherent: true,
      note: 'not Noetherian, but still coherent over itself',
    },
    restricted: {
      name: 'R⟨x₁,…,xₙ⟩, restricted power series', coherent: true,
      note: 'the example that matters for Tate’s non-archimedean analytic geometry',
    },
    bad: {
      name: 'a ring with a non-finitely-generated ideal I', coherent: false,
      note: 'A is not coherent over itself: the kernel of A → A/I is I, so coherence is a useless notion here',
    },
  }[ring]
  return (
    <WidgetFrame
      title="Rings that are coherent over themselves"
      onReset={() => setRing('noeth')}
      caption={
        <>
          “The notion of coherence of a module is only interesting in the case that a ring is coherent over
          itself.” When <M>{String.raw`A`}</M> is coherent, coherent and finitely presented coincide (Exercises
          13.6.B and 13.8.N); when it is not, the coherent modules are a strange small class and nobody gains
          anything.
        </>
      }
    >
      <Row>
        <Choice
          value={ring}
          onChange={setRing}
          options={[
            { value: 'noeth', label: 'Noetherian' },
            { value: 'valuation', label: 'valuation ring' },
            { value: 'restricted', label: 'R⟨x⟩' },
            { value: 'bad', label: 'bad ring' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="A" value={info.name} />
        <Readout label="coherent over itself?" value={info.coherent ? 'yes' : 'no'} />
        <Readout label="coherent = finitely presented?" value={info.coherent ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{info.note}</p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S08() {
  return (
    <Section num="13.8" title="⋆⋆Coherent modules over non-Noetherian rings">
      <p>
        This section is intended for people who might work with non-Noetherian rings, or who otherwise might want
        to understand coherent sheaves in a more general setting. Read this only if you really want to!
      </p>
      <p>
        Suppose <M>{String.raw`A`}</M> is a ring. Recall the definition of when an <M>{String.raw`A`}</M>-module{' '}
        <M>{String.raw`M`}</M> is finitely generated, finitely presented, and coherent. The reason we like
        coherence is that coherent modules form an abelian category. Here are some accessible exercises working out
        why these notions behave well. Some repeat earlier discussion in order to keep this section
        self-contained.
      </p>
      <p>
        The notion of coherence of a module is only interesting in the case that a ring is coherent over itself.
        Similarly, coherent sheaves on a scheme <M>{String.raw`X`}</M> will be interesting only when{' '}
        <M>{String.raw`\sO_X`}</M> is coherent (“over itself”). In this case, coherence is clearly the same as
        finite presentation. An example where non-Noetherian coherence comes up is the ring{' '}
        <M>{String.raw`R\langle x_1, \ldots, x_n \rangle`}</M> of “restricted power series” over a{' '}
        <C id="valuation-ring">valuation ring</C> <M>{String.raw`R`}</M> of a non-discretely valued{' '}
        <M>{String.raw`K`}</M> (for example, a <C id="completion">completion</C> of the{' '}
        <C id="algebraic-closure">algebraic closure</C> of <M>{String.raw`\Q_p`}</M>). This is relevant to Tate’s
        theory of <C id="non-archimedean-analytic-geometry">non-archimedean analytic geometry</C> over{' '}
        <M>{String.raw`K`}</M> (which you can read about in <Cite k="BCDKT" />, for example). The importance of the
        coherence of the structure sheaf underlines the importance of Oka’s Theorem in complex geometry (stated in
        §13.6.5).
      </p>

      <Expand kind="widget" title="Which rings are coherent over themselves?">
        <p>
          Everything in this section is powered by one hypothesis: that <M>{String.raw`A`}</M> is coherent as a
          module over itself. Noetherian rings are, but so are others — and the others are exactly the reason the
          section exists.
        </p>
        <CoherentRingWidget />
      </Expand>

      <Exercise num="13.8.A">
        <p>
          Show that coherent implies finitely presented implies finitely generated. (This was discussed at the
          start of §13.6.)
        </p>
      </Exercise>

      <Exercise num="13.8.B">
        <p>Show that 0 is coherent.</p>
      </Exercise>

      <p>Suppose for problems 13.8.C–13.8.I that</p>
      <EqTag tag="13.8.0.1">{String.raw`0 \to M \to N \to P \to 0`}</EqTag>
      <p>
        is an exact sequence of <M>{String.raw`A`}</M>-modules. In this series of problems, we will show that if
        two of <M>{String.raw`\{M, N, P\}`}</M> are coherent, the third is as well, which will prove very useful.
      </p>

      <p>
        <RunIn>13.8.1. Hint †.</RunIn>
        The following hint applies to several of the problems: try to write
      </p>
      <MD>{String.raw`
\begin{array}{ccccccccc}
0 & \longrightarrow & A^{\oplus p} & \longrightarrow & A^{\oplus (p+q)} & \longrightarrow & A^{\oplus q} & \longrightarrow & 0\\
 & & \downarrow & & \downarrow & & \downarrow & & \\
0 & \longrightarrow & M & \longrightarrow & N & \longrightarrow & P & \longrightarrow & 0
\end{array}`}</MD>
      <p>and possibly use the Snake Lemma 1.7.5.</p>

      <Exercise num="13.8.C">
        <p>
          Show that <M>{String.raw`N`}</M> finitely generated implies <M>{String.raw`P`}</M> finitely generated.
          (You will only need right-exactness of (13.8.0.1).)
        </p>
      </Exercise>

      <Exercise num="13.8.D">
        <p>
          Show that <M>{String.raw`M`}</M>, <M>{String.raw`P`}</M> finitely generated implies{' '}
          <M>{String.raw`N`}</M> finitely generated. Possible hint: †. (You will only need right-exactness of
          (13.8.0.1).)
        </p>
      </Exercise>

      <Exercise num="13.8.E">
        <p>
          Show that <M>{String.raw`N`}</M>, <M>{String.raw`P`}</M> finitely generated need not imply{' '}
          <M>{String.raw`M`}</M> finitely generated. (Hint: if <M>{String.raw`I`}</M> is an ideal, we have{' '}
          <M>{String.raw`0 \to I \to A \to A/I \to 0`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.8.F">
        <p>
          Show that <M>{String.raw`N`}</M> coherent, <M>{String.raw`M`}</M> finitely generated implies{' '}
          <M>{String.raw`M`}</M> coherent. (You will only need left-exactness of (13.8.0.1).)
        </p>
      </Exercise>

      <Exercise num="13.8.G">
        <p>
          Show that <M>{String.raw`N`}</M>, <M>{String.raw`P`}</M> coherent implies <M>{String.raw`M`}</M>{' '}
          coherent. Hint for (i) in the definition of coherence (§13.6.1):
        </p>
        <MD>{String.raw`
\begin{array}{ccccccccc}
 & & A^{\oplus q} & & & & & &\\
 & & \downarrow & \searrow & & & & &\\
 & & \downarrow & & A^{\oplus p} & & & &\\
 & & \downarrow & & \downarrow & \searrow & & &\\
0 & \longrightarrow & M & \longrightarrow & N & \longrightarrow & P & \longrightarrow & 0\\
 & & \downarrow & & \downarrow & & & \searrow &\\
 & & 0 & & 0 & & & & 0
\end{array}`}</MD>
        <p>(You will only need left-exactness of (13.8.0.1).)</p>
      </Exercise>

      <Exercise num="13.8.H">
        <p>
          Show that <M>{String.raw`M`}</M> finitely generated and <M>{String.raw`N`}</M> coherent implies{' '}
          <M>{String.raw`P`}</M> coherent. Hint for (ii) in the definition of coherence (§13.6.1) : †.
        </p>
      </Exercise>

      <Exercise num="13.8.I">
        <p>
          Show that <M>{String.raw`M`}</M>, <M>{String.raw`P`}</M> coherent implies <M>{String.raw`N`}</M>{' '}
          coherent. (Hint: †.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Two out of three, and where finite generation breaks">
        <p>
          Exercises 13.8.C–13.8.I are a single table with six entries. Fill it in yourself: pick which two of{' '}
          <M>{String.raw`M`}</M>, <M>{String.raw`N`}</M>, <M>{String.raw`P`}</M> you are given, and see what you
          are allowed to conclude. Then switch from coherence to finite generation and watch one entry of the table
          go red.
        </p>
        <TwoOutOfThreeWidget />
      </Expand>

      <Exercise num="13.8.J">
        <p>Show that a finite direct sum of coherent modules is coherent.</p>
      </Exercise>

      <Exercise num="13.8.K">
        <p>
          Suppose <M>{String.raw`M`}</M> is finitely generated, <M>{String.raw`N`}</M> coherent. Then if{' '}
          <M>{String.raw`\phi\colon M \to N`}</M> is any map, then show that{' '}
          <M>{String.raw`\mathrm{Im}\, \phi`}</M> is coherent.
        </p>
      </Exercise>

      <Exercise num="13.8.L">
        <p>Show that the kernel and cokernel of maps of coherent modules are coherent.</p>
      </Exercise>

      <p>
        At this point, we have verified that coherent <M>{String.raw`A`}</M>-modules form an abelian subcategory of
        the category of <M>{String.raw`A`}</M>-modules. (Things you have to check: 0 should be in this set; it
        should be closed under finite sums; and it should be closed under taking kernels and cokernels.)
      </p>

      <Exercise num="13.8.M">
        <p>
          Suppose <M>{String.raw`M`}</M> and <M>{String.raw`N`}</M> are coherent submodules of the coherent module{' '}
          <M>{String.raw`P`}</M>. Show that <M>{String.raw`M + N`}</M> and <M>{String.raw`M \cap N`}</M> are
          coherent. (Hint: consider the right map <M>{String.raw`M \oplus N \to P`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.8.N">
        <p>
          Show that if <M>{String.raw`A`}</M> is coherent (as an <M>{String.raw`A`}</M>-module) then finitely
          presented modules are coherent. (Of course, if finitely presented modules are coherent, then{' '}
          <M>{String.raw`A`}</M> is coherent, as <M>{String.raw`A`}</M> is finitely presented!)
        </p>
      </Exercise>

      <Exercise num="13.8.O">
        <p>
          If <M>{String.raw`M`}</M> is finitely presented and <M>{String.raw`N`}</M> is coherent, show that{' '}
          <M>{String.raw`\Hom(M, N)`}</M> is coherent. (Hint: <M>{String.raw`\Hom`}</M> is left-exact in its first
          argument.)
        </p>
      </Exercise>

      <Exercise num="13.8.P">
        <p>
          If <M>{String.raw`M`}</M> is finitely presented, and <M>{String.raw`N`}</M> is coherent, show that{' '}
          <M>{String.raw`M \otimes_A N`}</M> is coherent.
        </p>
      </Exercise>

      <Exercise num="13.8.Q">
        <p>
          If <M>{String.raw`f \in A`}</M>, show that if <M>{String.raw`M`}</M> is a finitely generated (resp.
          finitely presented, coherent) <M>{String.raw`A`}</M>-module, then <M>{String.raw`M_f`}</M> is a finitely
          generated (resp. finitely presented, coherent) <M>{String.raw`A_f`}</M>-module. (Hint: localization is
          exact, Exercise 1.6.F(a).) This exercise is repeated from Exercise 13.6.C to make this section
          self-contained.
        </p>
      </Exercise>

      <Exercise num="13.8.R">
        <p>
          Suppose <M>{String.raw`(f_1, \ldots, f_n) = A`}</M>. Show that if <M>{String.raw`M_{f_i}`}</M> is
          finitely generated for all <M>{String.raw`i`}</M>, then <M>{String.raw`M`}</M> is too. (Hint: Say{' '}
          <M>{String.raw`M_{f_i}`}</M> is generated by <M>{String.raw`m_{ij} \in M`}</M> as an{' '}
          <M>{String.raw`A_{f_i}`}</M>-module. Show that the <M>{String.raw`m_{ij}`}</M> generate{' '}
          <M>{String.raw`M`}</M>. To check surjectivity <M>{String.raw`\oplus_{i,j} A \to M`}</M>, it suffices to
          check “on <M>{String.raw`D(f_i)`}</M>” for all <M>{String.raw`i`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.8.S">
        <p>
          Suppose <M>{String.raw`(f_1, \ldots, f_n) = A`}</M>. Show that if <M>{String.raw`M_{f_i}`}</M> is
          coherent for all <M>{String.raw`i`}</M>, then <M>{String.raw`M`}</M> is too. (Hint: if{' '}
          <M>{String.raw`\phi\colon A^{\oplus p} \to M`}</M>, then{' '}
          <M>{String.raw`(\ker \phi)_{f_i} = \ker(\phi_{f_i})`}</M>, which is finitely generated for all{' '}
          <M>{String.raw`i`}</M>. Then apply the previous exercise.)
        </p>
      </Exercise>
    </Section>
  )
}
