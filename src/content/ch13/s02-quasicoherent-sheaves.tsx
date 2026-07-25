import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, Definition, Theorem, RunIn, Proof,
  WidgetFrame, Row, Choice, Readout, Toggle, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Localise a module: watch M ↦ M_f on the distinguished open D(f) ⊂ Spec Z. */
function TildeWidget() {
  const [f, setF] = useState<'2' | '3' | '5' | '6'>('2')
  const [mod, setMod] = useState<'12' | 'Z' | 'q'>('12')

  const fN = Number(f)
  // (Z/12)_f  =  Z/12 with the primes dividing f inverted.
  const killedPrimes = (n: number) => {
    const out: number[] = []
    for (const p of [2, 3]) if (n % p === 0) out.push(p)
    return out
  }
  const localise12 = () => {
    // 12 = 2^2 * 3.  Inverting 2 kills the 2-part; inverting 3 kills the 3-part.
    const k = killedPrimes(fN)
    let m = 12
    if (k.includes(2)) m /= 4
    if (k.includes(3)) m /= 3
    return m === 1 ? '0' : `ℤ/${m}`
  }
  const value =
    mod === '12' ? localise12()
    : mod === 'Z' ? `ℤ[1/${f}]`
    : 'ℚ'
  const src = mod === '12' ? 'ℤ/12' : mod === 'Z' ? 'ℤ' : 'ℚ'

  const primes = [2, 3, 5, 7, 11, 13]
  const pts = primes.map((p, i) => ({
    at: 0.08 + (i * 0.8) / (primes.length - 1),
    label: `(${p})`,
    kind: (fN % p === 0 ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed',
  }))

  return (
    <WidgetFrame
      title="What ~M does on distinguished opens"
      onReset={() => { setF('2'); setMod('12') }}
      caption={
        <>
          <M>{String.raw`\widetilde{M}`}</M> is not a construction you sheafify: its value on{' '}
          <M>{String.raw`D(f)`}</M> is decreed to be <M>{String.raw`M_f`}</M>. Removing the points of{' '}
          <M>{String.raw`\Spec A`}</M> where <M>{String.raw`f`}</M> vanishes (greyed out below) is exactly the
          same operation as inverting <M>{String.raw`f`}</M> in <M>{String.raw`M`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`M`}</M>}
          value={mod}
          onChange={setMod}
          options={[
            { value: '12', label: 'Z/12' },
            { value: 'Z', label: 'Z' },
            { value: 'q', label: 'Q' },
          ]}
        />
        <Choice
          label={<M>{String.raw`f`}</M>}
          value={f}
          onChange={setF}
          options={[
            { value: '2', label: '2' },
            { value: '3', label: '3' },
            { value: '5', label: '5' },
            { value: '6', label: '6' },
          ]}
        />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\Gamma(\Spec \Z, \widetilde{M})`}</M>} value={src} />
        <Readout label={<M>{String.raw`\Gamma(D(f), \widetilde{M}) = M_f`}</M>} value={value} />
      </Row>
      <NumberLine points={pts} label={`Spec Z, with the vanishing locus of f = ${f} removed`} generic="(0)" />
    </WidgetFrame>
  )
}

/** The Affine Communication Lemma, run as a machine on a two-patch cover. */
function CommunicationWidget() {
  const [n, setN] = useState<'2' | '3'>('2')
  const [cocycle, setCocycle] = useState(true)
  const k = Number(n)
  const pairs: string[] = []
  for (let i = 1; i <= k; i++) for (let j = i + 1; j <= k; j++) pairs.push(`${i}${j}`)
  const triples: string[] = []
  for (let i = 1; i <= k; i++) for (let j = i + 1; j <= k; j++) for (let l = j + 1; l <= k; l++) triples.push(`${i}${j}${l}`)

  return (
    <WidgetFrame
      title="Gluing modules along a distinguished cover"
      onReset={() => { setN('2'); setCocycle(true) }}
      caption={
        <>
          The proof of Theorem 13.2.1 builds <M>{String.raw`M`}</M> as the kernel of the difference map{' '}
          <M>{String.raw`\gamma`}</M> in (13.2.3.2) — the elements of{' '}
          <M>{String.raw`M_1 \times \cdots \times M_n`}</M> that agree on overlaps. Without the cocycle condition
          on triple overlaps the identifications need not be consistent and there is no reason for{' '}
          <M>{String.raw`M`}</M> to localise back to the <M>{String.raw`M_i`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`n`}</M>}
          value={n}
          onChange={setN}
          options={[{ value: '2', label: '2 patches' }, { value: '3', label: '3 patches' }]}
        />
        <Toggle label="cocycle condition (13.1.1.1) imposed" value={cocycle} onChange={setCocycle} />
      </Row>
      <Row>
        <Readout label="modules" value={Array.from({ length: k }, (_, i) => `M${i + 1}`).join(', ')} />
        <Readout label="gluing isomorphisms φij" value={pairs.length} />
        <Readout label="triple overlaps to check" value={triples.length || 'none'} />
        <Readout label="glues to a single module?" value={cocycle || triples.length === 0 ? 'yes' : 'not necessarily'} />
      </Row>
      <p className="mt-2 text-[12.5px] text-stone-600">
        Overlaps: {pairs.map((p) => `Spec A_{f${p[0]}f${p[1]}}`).join(', ')}
        {triples.length > 0 && <> — triple overlaps: {triples.map((t) => `f${t[0]}f${t[1]}f${t[2]}`).join(', ')}</>}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S02() {
  return (
    <Section num="13.2" title="Quasicoherent sheaves">
      <p>
        We now define the notion of <em>quasicoherent sheaf</em>. In the same way that a scheme is defined by “gluing
        together rings”, a quasicoherent sheaf over that scheme is obtained by “gluing together{' '}
        <C id="module">modules</C> over those rings”. Given an <C id="a-module"><M>{String.raw`A`}</M>-module</C>{' '}
        <M>{String.raw`M`}</M>, we defined an <M>{String.raw`\sO`}</M>-module{' '}
        <C id="m-tilde"><M>{String.raw`\widetilde{M}`}</M></C> on <M>{String.raw`\Spec A`}</M> long ago (Exercise
        4.1.D) — the sections over <C id="distinguished-open-set"><M>{String.raw`D(f)`}</M></C> were{' '}
        <C id="localization"><M>{String.raw`M_f`}</M></C>.
      </p>

      <Expand kind="widget" title="What ~M actually assigns to a distinguished open set">
        <p>
          The whole of the rest of this chapter rests on one mechanism: shrinking from{' '}
          <M>{String.raw`\Spec A`}</M> to <M>{String.raw`D(f)`}</M> on the space side is inverting{' '}
          <M>{String.raw`f`}</M> on the module side. Try it with a module that has torsion — inverting{' '}
          <M>{String.raw`f`}</M> can annihilate part of the module, which is what makes the picture of a
          quasicoherent sheaf so much richer than a vector bundle.
        </p>
        <TildeWidget />
      </Expand>

      <Theorem num="13.2.1">
        <p>
          Let <M>{String.raw`X`}</M> be a scheme, and <M>{String.raw`\sF`}</M> an{' '}
          <M>{String.raw`\sO_X`}</M>-module. Suppose <M>{String.raw`P`}</M> is the property of{' '}
          <C id="affine-open">affine open subschemes</C> <M>{String.raw`\Spec A`}</M> of{' '}
          <M>{String.raw`X`}</M> that <M>{String.raw`\sF|_{\Spec A} \iso \widetilde{M}`}</M> for some{' '}
          <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>. Then <M>{String.raw`P`}</M> satisfies the two
          hypotheses of the <C id="affine-communication-lemma">Affine Communication Lemma</C> 5.3.2.
        </p>
      </Theorem>

      <p>We prove this in a moment.</p>

      <Definition num="13.2.2">
        <p>
          If <M>{String.raw`X`}</M> is a scheme, then an <M>{String.raw`\sO_X`}</M>-module{' '}
          <M>{String.raw`\sF`}</M> is <strong>quasicoherent</strong> if for every affine open subset{' '}
          <M>{String.raw`\Spec A \subset X`}</M>, <M>{String.raw`\sF|_{\Spec A} \iso \widetilde{M}`}</M> for some{' '}
          <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>. By Theorem 13.2.1, it suffices to check this for a
          collection of affine open sets covering <M>{String.raw`X`}</M>. For example,{' '}
          <M>{String.raw`\widetilde{M}`}</M> is a quasicoherent sheaf on <M>{String.raw`\Spec A`}</M>, and all
          locally free sheaves on <M>{String.raw`X`}</M> are quasicoherent.
        </p>
      </Definition>

      <Exercise num="13.2.A" title="unimportant exercise — not every OX-module is a quasicoherent sheaf">
        <p>
          (a) Suppose <M>{String.raw`X = \Spec k[t]`}</M>. Let <M>{String.raw`\sF`}</M> be the{' '}
          <C id="skyscraper-sheaf">skyscraper sheaf</C> supported at the origin <M>{String.raw`[(t)]`}</M>, with
          group <M>{String.raw`k(t)`}</M> and the usual <M>{String.raw`k[t]`}</M>-module structure. Show that this
          is an <M>{String.raw`\sO_X`}</M>-module that is not a quasicoherent sheaf. (More generally, if{' '}
          <M>{String.raw`X`}</M> is an <C id="integral-scheme">integral scheme</C>, and{' '}
          <M>{String.raw`p \in X`}</M> is not the <C id="generic-point">generic point</C>, we could take the
          skyscraper sheaf at <M>{String.raw`p`}</M> with group the <C id="function-field">function field</C> of{' '}
          <M>{String.raw`X`}</M>. Except in silly circumstances, this sheaf won’t be quasicoherent.) See Exercises
          8.1.F and 13.3.I for more (pathological) examples of <M>{String.raw`\sO_X`}</M>-modules that are not
          quasicoherent.
        </p>
        <p>
          (b) Suppose <M>{String.raw`X = \Spec k[t]`}</M>. Let <M>{String.raw`\sF`}</M> be the skyscraper sheaf
          supported at the generic point <M>{String.raw`[(0)]`}</M>, with group <M>{String.raw`k(t)`}</M>. Give
          this the structure of an <M>{String.raw`\sO_X`}</M>-module. Show that this is a quasicoherent sheaf.
          Describe the restriction maps in the distinguished topology of <M>{String.raw`X`}</M>. (Remark: Your
          argument will apply more generally, for example when <M>{String.raw`X`}</M> is an integral scheme with
          generic point <M>{String.raw`\eta`}</M>, and <M>{String.raw`\sF`}</M> is the skyscraper sheaf{' '}
          <M>{String.raw`i_{\eta,*}K(X)`}</M>.)
        </p>
      </Exercise>

      <Exercise num="13.2.B" title="unimportant exercise — not every quasicoherent sheaf is locally free">
        <p>
          Use the example of Exercise 13.2.A(b) to show that not every quasicoherent sheaf is locally free.
        </p>
      </Exercise>

      <Exercise num="13.2.C">
        <p>
          Show that every (finite) rank <M>{String.raw`n`}</M> vector bundle on <M>{String.raw`\A^1_k`}</M> is
          trivial of rank <M>{String.raw`n`}</M>. Hint: finitely generated modules over a{' '}
          <C id="principal-ideal-domain">principal ideal domain</C> are finite direct sums of cyclic modules, as
          mentioned in Remark 12.5.14. See the aside in §14.2.8 for the difficult generalization to{' '}
          <M>{String.raw`\A^n_k`}</M>.
        </p>
      </Exercise>

      <p>
        <span className="font-semibold text-stone-900">13.2.3.</span>{' '}
        <em>Proof of Theorem 13.2.1.</em>{' '}
        Clearly if <M>{String.raw`\Spec A`}</M> has property <M>{String.raw`P`}</M>, then so does the
        distinguished open <M>{String.raw`\Spec A_f`}</M>: if <M>{String.raw`M`}</M> is an{' '}
        <M>{String.raw`A`}</M>-module, then{' '}
        <M>{String.raw`\widetilde{M}|_{\Spec A_f} \iso \widetilde{M_f}`}</M> as sheaves of{' '}
        <M>{String.raw`\sO_{\Spec A_f}`}</M>-modules (both sides agree on the level of distinguished open sets and
        their restriction maps).
      </p>
      <p>
        We next show the second hypothesis of the Affine Communication Lemma 5.3.2. Suppose we have modules{' '}
        <M>{String.raw`M_1, \ldots, M_n`}</M>, where <M>{String.raw`M_i`}</M> is an{' '}
        <M>{String.raw`A_{f_i}`}</M>-module, along with isomorphisms{' '}
        <M>{String.raw`\phi_{ij}\colon (M_i)_{f_j} \to (M_j)_{f_i}`}</M> of{' '}
        <M>{String.raw`A_{f_i f_j}`}</M>-modules, satisfying the cocycle condition (13.1.1.1). We want to construct
        an <M>{String.raw`M`}</M> such that <M>{String.raw`\widetilde{M}`}</M> gives us{' '}
        <M>{String.raw`\widetilde{M_i}`}</M> on <M>{String.raw`D(f_i) = \Spec A_{f_i}`}</M>, or equivalently,
        isomorphisms <M>{String.raw`\rho_i\colon \Gamma(D(f_i), \widetilde{M}) \to M_i`}</M>, so that the bottom
        triangle of
      </p>
      <EqTag tag="13.2.3.1">{String.raw`
\begin{array}{ccccc}
 & & M & & \\[2pt]
 & \swarrow{\scriptstyle \otimes A_{f_i}} & & {\scriptstyle \otimes A_{f_j}}\searrow & \\[2pt]
 & M_{f_i} & & M_{f_j} & \\[2pt]
{\scriptstyle \rho_i}\swarrow\ \ \searrow{\scriptstyle \otimes A_{f_j}} & & &
  {\scriptstyle \otimes A_{f_i}}\swarrow\ \ \searrow{\scriptstyle \rho_j} & \\[2pt]
M_i & & M_{f_i f_j} & & M_j\\[2pt]
 & {\scriptstyle \otimes A_{f_j}}\searrow\ \ \swarrow{\scriptstyle \sim} & &
  {\scriptstyle \sim}\searrow\ \ \swarrow{\scriptstyle \otimes A_{f_i}} & \\[2pt]
 & (M_i)_{f_j} & \xrightarrow[\ \sim\ ]{\ \phi_{ij}\ } & (M_j)_{f_i} &
\end{array}`}</EqTag>
      <p>commutes.</p>

      <Exercise num="13.2.D">
        <p>
          Why does this suffice to prove the result? In other words, why does this imply that{' '}
          <M>{String.raw`\sF|_{\Spec A} \iso \widetilde{M}`}</M>?
        </p>
      </Exercise>

      <p>
        We already know that <M>{String.raw`M`}</M> should be <M>{String.raw`\Gamma(\Spec A, \sF)`}</M>, as{' '}
        <M>{String.raw`\sF`}</M> is a sheaf. Consider elements of{' '}
        <M>{String.raw`M_1 \times \cdots \times M_n`}</M> that “agree on overlaps”; let this set be{' '}
        <M>{String.raw`M`}</M>. In other words,
      </p>
      <EqTag tag="13.2.3.2">{String.raw`0 \longrightarrow M \longrightarrow M_1 \times \cdots \times M_n \stackrel{\gamma}{\longrightarrow} M_{12} \times M_{13} \times \cdots \times M_{(n-1)n}`}</EqTag>
      <p>
        is an exact sequence (where <M>{String.raw`M_{ij} = (M_i)_{f_j} \iso (M_j)_{f_i}`}</M>, and the map{' '}
        <M>{String.raw`\gamma`}</M> is the “difference” map). So <M>{String.raw`M`}</M> is a kernel of a morphism
        of <M>{String.raw`A`}</M>-modules, hence an <M>{String.raw`A`}</M>-module. We are left to show that{' '}
        <M>{String.raw`M_i \iso M_{f_i}`}</M> (and that this isomorphism satisfies (13.2.3.1)). (At this point, we
        may proceed in a number of ways, and the reader may wish to find their own route rather than reading on.)
      </p>
      <p>
        For convenience assume <M>{String.raw`i = 1`}</M>. Localization is exact (Exercise 1.6.F(a)), so tensoring
        (13.2.3.2) by <M>{String.raw`A_{f_1}`}</M> yields
      </p>
      <EqTag tag="13.2.3.3">{String.raw`
\begin{array}{l}
0 \longrightarrow M_{f_1} \longrightarrow (M_1)_{f_1} \times (M_2)_{f_1} \times \cdots \times (M_n)_{f_1}\\[6pt]
\qquad \longrightarrow M_{12} \times \cdots \times M_{1n} \times (M_{23})_{f_1} \times \cdots \times (M_{(n-1)n})_{f_1}
\end{array}`}</EqTag>
      <p>
        is an exact sequence of <M>{String.raw`A_{f_1}`}</M>-modules.
      </p>
      <p>
        We now identify many of the modules appearing in (13.2.3.3) in terms of <M>{String.raw`M_1`}</M>. First of
        all, <M>{String.raw`f_1`}</M> is invertible in <M>{String.raw`A_{f_1}`}</M>, so{' '}
        <M>{String.raw`(M_1)_{f_1}`}</M> is canonically <M>{String.raw`M_1`}</M>. Also,{' '}
        <M>{String.raw`(M_j)_{f_1} \iso (M_1)_{f_j}`}</M> via <M>{String.raw`\phi_{1j}`}</M>. Hence if{' '}
        <M>{String.raw`i, j \neq 1`}</M>, <M>{String.raw`(M_{ij})_{f_1} \iso (M_1)_{f_i f_j}`}</M> via{' '}
        <M>{String.raw`\phi_{1i}`}</M> and <M>{String.raw`\phi_{1j}`}</M> (here the cocycle condition is implicitly
        used). Furthermore, <M>{String.raw`(M_{1i})_{f_1} \iso (M_1)_{f_i}`}</M> via{' '}
        <M>{String.raw`\phi_{1i}`}</M>. Thus we can write (13.2.3.3) as
      </p>
      <EqTag tag="13.2.3.4">{String.raw`
\begin{array}{l}
0 \longrightarrow M_{f_1} \longrightarrow M_1 \times (M_1)_{f_2} \times \cdots \times (M_1)_{f_n}\\[6pt]
\qquad \stackrel{\alpha}{\longrightarrow} (M_1)_{f_2} \times \cdots \times (M_1)_{f_n} \times (M_1)_{f_2 f_3} \times \cdots \times (M_1)_{f_{n-1} f_n}
\end{array}`}</EqTag>
      <p>
        By assumption, <M>{String.raw`\sF|_{\Spec A_{f_1}} \iso \widetilde{M_1}`}</M> for some{' '}
        <M>{String.raw`M_1`}</M>, so by considering the cover
      </p>
      <MD>{String.raw`\Spec A_{f_1} = \Spec A_{f_1} \cup \Spec A_{f_1 f_2} \cup \Spec A_{f_1 f_3} \cup \cdots \cup \Spec A_{f_1 f_n}`}</MD>
      <p>
        (notice the “redundant” first term), and identifying sections of <M>{String.raw`\sF`}</M> over{' '}
        <M>{String.raw`\Spec A_{f_1}`}</M> in terms of sections over the open sets in the cover and their pairwise
        overlaps, we have an exact sequence of <M>{String.raw`A_{f_1}`}</M>-modules
      </p>
      <MD>{String.raw`
\begin{array}{l}
0 \longrightarrow M_1 \longrightarrow M_1 \times (M_1)_{f_2} \times \cdots \times (M_1)_{f_n}\\[6pt]
\qquad \stackrel{\beta}{\longrightarrow} (M_1)_{f_2} \times \cdots \times (M_1)_{f_n} \times (M_1)_{f_2 f_3} \times \cdots \times (M_1)_{f_{n-1} f_n}
\end{array}`}</MD>
      <p>
        which is very similar to (13.2.3.4). Indeed, the final map <M>{String.raw`\beta`}</M> of the above sequence
        is the same as the map <M>{String.raw`\alpha`}</M> of (13.2.3.4), so{' '}
        <M>{String.raw`\ker \alpha = \ker \beta`}</M>, i.e., we have an isomorphism{' '}
        <M>{String.raw`M_1 \iso M_{f_1}`}</M>.
      </p>

      <Exercise num="13.2.E">
        <p>
          Finally, show that the bottom triangle of (13.2.3.1) is commutative, perhaps by showing that each vertex
          of the triangle can be identified with the sections of <M>{String.raw`\sF`}</M> over{' '}
          <M>{String.raw`\Spec A_{f_1 f_2}`}</M>.
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <Expand kind="widget" title="Run the gluing machine yourself">
        <p>
          The proof is a machine with three inputs — a distinguished cover, a module on each patch, and gluing
          isomorphisms on the overlaps — and one output, a single module whose localisations reproduce the inputs.
          The cocycle condition is the gear that makes the overlaps of overlaps consistent; drop it and the machine
          jams.
        </p>
        <CommunicationWidget />
      </Expand>
    </Section>
  )
}
