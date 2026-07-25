import { useState } from 'react'
import {
  M, MD, EqTag, Section, Definition, Remark, Exercise, C, Expand, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Stepper,
  NumberLine, Plot, Axes, Curve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

function gcd(a: number, b: number): number {
  a = Math.abs(a); b = Math.abs(b)
  while (b) { [a, b] = [b, a % b] }
  return a || 1
}
function frac(n: number, d: number) {
  if (d === 0) return '\\text{undefined}'
  const g = gcd(n, d)
  let nn = n / g, dd = d / g
  if (dd < 0) { nn = -nn; dd = -dd }
  return dd === 1 ? `${nn}` : `\\dfrac{${nn}}{${dd}}`
}
/** Modular inverse, or null if not invertible. */
function inv(a: number, p: number): number | null {
  a = ((a % p) + p) % p
  if (a === 0) return null
  for (let i = 1; i < p; i++) if ((a * i) % p === 1) return i
  return null
}

/* ------------------------------------------------------------------ widgets */

/** Exercise 4.3.B: `D(f)` inside `Spec Z` really is `Spec Z_f`, points and all. */
function DistinguishedOpenIsASpec() {
  const [f, setF] = useState(6)
  const kept = PRIMES.filter((p) => f % p !== 0)
  const gone = PRIMES.filter((p) => f % p === 0)

  return (
    <WidgetFrame
      title="D(f) ⊂ Spec Z is the scheme Spec Z_f"
      onReset={() => setF(6)}
      caption={
        <>
          Removing <M>{String.raw`V(f)`}</M> from the space and inverting <M>{String.raw`f`}</M> in
          the ring are the same operation seen from two sides. Exercise 4.3.B says the structure
          sheaf comes along for the ride: the distinguished opens of{' '}
          <M>{String.raw`\Spec A_f`}</M> were already distinguished opens of{' '}
          <M>{String.raw`\Spec A`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`f`}</M>} value={f} onChange={setF} min={1} max={60} />
      </Row>
      <NumberLine
        label="Spec Z"
        points={[
          { at: 0.03, kind: 'generic', label: '(0)' },
          ...PRIMES.map((p, i) => ({
            at: 0.13 + (i * 0.86) / PRIMES.length,
            kind: (f % p === 0 ? 'fuzzy' : 'closed') as 'closed' | 'fuzzy',
            label: `(${p})`,
          })),
        ]}
        generic="…"
      />
      <Row>
        <Readout label={<M>{String.raw`\sO(D(f))=\Z_f=`}</M>} value={<M>{String.raw`\Z[1/${f}]`}</M>} />
        <Readout label="primes thrown away" value={gone.length ? gone.join(', ') : 'none'} />
        <Readout label="primes remaining (shown)" value={kept.join(', ')} />
      </Row>
      <p className="text-[13px] text-stone-600">
        The greyed points are <M>{String.raw`V(f)`}</M>; the generic point{' '}
        <M>{String.raw`[(0)]`}</M> is never removed unless <M>{String.raw`f=0`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Exercise 4.3.E(b): an infinite disjoint union fails quasicompactness. */
function DisjointUnionWidget() {
  const [n, setN] = useState(3)
  const [infinite, setInfinite] = useState(false)
  const count = infinite ? 12 : n

  return (
    <WidgetFrame
      title="Disjoint unions, finite and infinite"
      onReset={() => { setN(3); setInfinite(false) }}
      caption={
        <>
          A finite disjoint union of affines is affine —{' '}
          <M>{String.raw`\Spec A_1\sqcup\cdots\sqcup\Spec A_n=\Spec(A_1\times\cdots\times A_n)`}</M>.
          An infinite one is not, because the cover by the individual pieces has no finite subcover,
          while every <M>{String.raw`\Spec`}</M> is quasicompact.
        </>
      }
    >
      <Row>
        <Stepper label="pieces" value={n} onChange={setN} min={1} max={8} />
        <Toggle label="let it run forever" value={infinite} onChange={setInfinite} />
      </Row>
      <Plot xDomain={[-0.4, 12.6]} yDomain={[-1, 1]} height={110}>
        {Array.from({ length: count }, (_, i) => (
          <Dot key={i} x={i} y={0} r={5} fill={infinite && i > 7 ? '#a8a29e' : '#7c3aed'} />
        ))}
        {infinite && <Note x={10.6} y={0.35}>…</Note>}
        <Note x={-0.3} y={-0.7}>{infinite ? 'no finite subcover' : `A_1 × ⋯ × A_${n}`}</Note>
      </Plot>
      <Row>
        <Readout label="quasicompact?" value={infinite ? 'no' : 'yes'} />
        <Readout label="affine?" value={infinite ? 'no' : 'yes'} />
      </Row>
    </WidgetFrame>
  )
}

/** Exercise 4.3.F: the stalk at `[(p)]` of `O_{Spec Z}` is `Z_(p)`. */
function StalkWidget() {
  const [p, setP] = useState(5)
  const [num, setNum] = useState(27)
  const [den, setDen] = useState(4)
  const inStalk = den !== 0 && den % p !== 0
  const isUnit = inStalk && num % p !== 0

  return (
    <WidgetFrame
      title="The stalk of O at [(p)]"
      onReset={() => { setP(5); setNum(27); setDen(4) }}
      caption={
        <>
          <M>{String.raw`\Z_{(p)}`}</M> consists of the fractions whose denominator is <em>not</em>{' '}
          divisible by <M>{String.raw`p`}</M>. It is a local ring: everything with numerator prime
          to <M>{String.raw`p`}</M> is invertible, and what is left — the non-units — is exactly the
          ideal <M>{String.raw`p\Z_{(p)}`}</M>. Quotienting by that maximal ideal is evaluation, and
          lands in <M>{String.raw`\kappa(p)=\F_p`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`p=`}</M>}
          value={String(p)}
          onChange={(v) => setP(Number(v))}
          options={[2, 3, 5, 7, 11].map((q) => ({ value: String(q), label: String(q) }))}
        />
        <Slider label="numerator" value={num} onChange={setNum} min={-40} max={40} />
        <Slider label="denominator" value={den} onChange={setDen} min={1} max={40} />
      </Row>
      <Row>
        <Readout label="the fraction" value={<M>{frac(num, den)}</M>} />
        <Readout label={<M>{String.raw`\in\Z_{(${p})}\,?`}</M>} value={inStalk ? 'yes' : 'no — pole here'} />
        <Readout label="a unit in the stalk?" value={inStalk ? (isUnit ? 'yes' : 'no, it is in m_p') : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/** §4.3.6: the value of a function at a point, in the residue field κ(p). */
function ResidueFieldWidget() {
  const [mode, setMode] = useState<'Z' | 'A2'>('Z')

  // --- Spec Z, the function 27/4 ---
  const [zp, setZp] = useState<string>('5')
  const p = Number(zp)
  const zGeneric = zp === '0'
  let zValue: string
  if (zGeneric) zValue = String.raw`27/4\in\Q`
  else {
    const i = inv(4, p)
    zValue = i == null
      ? String.raw`\text{not defined: }4\in(2)`
      : `${(((27 % p) * i) % p + p) % p}\\ (\\mathrm{mod}\\ ${p})`
  }

  // --- A^2_k, the function (x^2+y^2)/(x(y^2-x^5)) ---
  const [a, setA] = useState(2)
  const [b, setB] = useState(4)
  const [pt, setPt] = useState<'closed' | 'ygen' | 'gen'>('closed')
  const numA = a * a + b * b
  const denA = a * (b * b - a ** 5)
  let a2Field: string, a2Value: string
  if (pt === 'closed') {
    a2Field = String.raw`\kappa=k`
    a2Value = denA === 0
      ? String.raw`\text{the function is not defined at this point}`
      : frac(numA, denA)
  } else if (pt === 'ygen') {
    a2Field = String.raw`\kappa=k(x)`
    a2Value = String.raw`\dfrac{x^2}{-x^6}=-1/x^4`
  } else {
    a2Field = String.raw`\kappa=k(x,y)`
    a2Value = String.raw`\dfrac{x^2+y^2}{x(y^2-x^5)}`
  }

  return (
    <WidgetFrame
      title="Evaluating a function at a point"
      onReset={() => { setMode('Z'); setZp('5'); setA(2); setB(4); setPt('closed') }}
      caption={
        <>
          A function does not have a single field of values: the field{' '}
          <M>{String.raw`\kappa(\fp)=A_\fp/\fp A_\fp=K(A/\fp)`}</M> changes from point to point. At a
          closed point of <M>{String.raw`\A^2_k`}</M> it is <M>{String.raw`k`}</M>; at the generic
          point of the <M>{String.raw`x`}</M>-axis it is <M>{String.raw`k(x)`}</M>; at the generic
          point of the whole plane it is <M>{String.raw`k(x,y)`}</M>. Both routes around
          diagram (4.3.6.1) give the same answer.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'Z', label: '27/4 on Spec Z' },
            { value: 'A2', label: '(x²+y²)/x(y²−x⁵) on A²' },
          ]}
        />
      </Row>

      {mode === 'Z' ? (
        <>
          <Row>
            <Choice
              label="point"
              value={zp}
              onChange={setZp}
              options={[
                { value: '0', label: '[(0)] generic' },
                ...[2, 3, 5, 7, 11, 13].map((q) => ({ value: String(q), label: `[(${q})]` })),
              ]}
            />
          </Row>
          <NumberLine
            label="Spec Z"
            points={[
              { at: 0.02, kind: 'generic', label: '(0)' },
              ...[2, 3, 5, 7, 11, 13].map((q, i) => ({
                at: 0.16 + i * 0.14,
                kind: 'closed' as const,
                label: `(${q})`,
              })),
            ]}
          />
          <Row>
            <Readout label={<M>{String.raw`\kappa`}</M>} value={zGeneric ? <M>{String.raw`\Q`}</M> : <M>{String.raw`\F_{${p}}`}</M>} />
            <Readout label="value of 27/4" value={<M>{zValue}</M>} />
            <Readout label="vanishes here?" value={!zGeneric && 27 % p === 0 ? 'yes' : 'no'} />
          </Row>
        </>
      ) : (
        <>
          <Row>
            <Choice
              value={pt}
              onChange={setPt}
              options={[
                { value: 'closed', label: 'closed point (a, b)' },
                { value: 'ygen', label: '[(y)]' },
                { value: 'gen', label: '[(0)]' },
              ]}
            />
          </Row>
          {pt === 'closed' && (
            <Row>
              <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-3} max={3} />
              <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-5} max={5} />
            </Row>
          )}
          <Plot xDomain={[-1.6, 2.6]} yDomain={[-5.2, 5.2]} height={200}>
            <Axes grid />
            <Curve f={(x) => Math.sqrt(Math.max(0, x ** 5))} stroke="#e11d48" />
            <Curve f={(x) => -Math.sqrt(Math.max(0, x ** 5))} stroke="#e11d48" />
            <Seg from={[0, -5.2]} to={[0, 5.2]} stroke="#e11d48" width={2} />
            <Note x={1.35} y={4.2} fill="#e11d48">y² = x⁵</Note>
            <Note x={-1.5} y={4.2} fill="#e11d48">x = 0</Note>
            {pt === 'closed' && <Dot x={a} y={b} r={4} />}
            {pt === 'ygen' && <Seg from={[-1.6, 0]} to={[2.6, 0]} stroke="#7c3aed" width={2.4} dash="5 3" />}
          </Plot>
          <Row>
            <Readout label="residue field" value={<M>{a2Field}</M>} />
            <Readout label="value" value={<M>{a2Value}</M>} />
          </Row>
        </>
      )}
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S43() {
  return (
    <Section num="4.3" title="Definition of schemes">
      <Definition num="4.3.1">
        <p>
          We can now define <em>scheme</em> in general. First, define an{' '}
          <strong>isomorphism of <C id="ringed-space">ringed spaces</C></strong>{' '}
          <M>{String.raw`(X,\sO_X)`}</M> and <M>{String.raw`(Y,\sO_Y)`}</M> as (i) a{' '}
          <C id="homeomorphism">homeomorphism</C> <M>{String.raw`\pi\colon X\to Y`}</M>, and (ii) an
          isomorphism of sheaves <M>{String.raw`\sO_X`}</M> and <M>{String.raw`\sO_Y`}</M>,
          considered to be on the same space via <M>{String.raw`\pi`}</M>. (Part (ii), more
          precisely, is an isomorphism{' '}
          <C id="pushforward-sheaf"><M>{String.raw`\sO_Y\to\pi_*\sO_X`}</M></C> of sheaves on{' '}
          <M>{String.raw`Y`}</M>, or equivalently by{' '}
          <C id="adjoint-functor">adjointness</C>,{' '}
          <C id="inverse-image-sheaf"><M>{String.raw`\pi^{-1}\sO_Y\to\sO_X`}</M></C> of sheaves on{' '}
          <M>{String.raw`X`}</M>.) In other words, we have a &ldquo;correspondence&rdquo; of sets,
          topologies, and structure sheaves. An <strong>affine scheme</strong> is a ringed space that
          is isomorphic to <M>{String.raw`(\Spec A,\sO_{\Spec A})`}</M> for some{' '}
          <M>{String.raw`A`}</M>. A <strong><C id="scheme">scheme</C></strong>{' '}
          <M>{String.raw`(X,\sO_X)`}</M> is a ringed space such that any point of{' '}
          <M>{String.raw`X`}</M> has an open neighborhood <M>{String.raw`U`}</M> such that{' '}
          <M>{String.raw`(U,\sO_X|_U)`}</M> is an affine scheme. The topology on a scheme is called
          the <strong>Zariski topology</strong>. The scheme can be denoted{' '}
          <M>{String.raw`(X,\sO_X)`}</M>, although it is often denoted <M>{String.raw`X`}</M>, with
          the structure sheaf implicit.
        </p>
        <p>
          An <strong>isomorphism of two schemes</strong> <M>{String.raw`(X,\sO_X)`}</M> and{' '}
          <M>{String.raw`(Y,\sO_Y)`}</M> is an isomorphism as ringed spaces. Recall the definition of{' '}
          <M>{String.raw`\Gamma(\cdot,\cdot)`}</M> in §2.2.2. If <M>{String.raw`U\subset X`}</M> is
          an open subset, then the elements of{' '}
          <C id="global-sections"><M>{String.raw`\Gamma(U,\sO_X)`}</M></C> are said to be the{' '}
          <strong>functions on</strong> <M>{String.raw`U`}</M>; this generalizes in an obvious way
          the definition of functions on an affine scheme, §3.2.1.
        </p>
      </Definition>

      <Expand kind="widget" title="A scheme is a space with an atlas of affine charts">
        <p>
          Compare the definition with the definition of a <C id="manifold">manifold</C>: a manifold
          is a space that looks locally like <M>{String.raw`\R^n`}</M>, a scheme is a ringed space
          that looks locally like <M>{String.raw`\Spec`}</M> of a ring. In both cases the local model
          carries functions, and the gluing must respect them. The only real difference is that here
          the charts are enormous — a single <M>{String.raw`\Spec A`}</M> already contains all the
          generic points — and the local models are far more varied.
        </p>
        <DisjointUnionWidget />
      </Expand>

      <Remark num="4.3.2">
        <p>
          From the definition of the structure sheaf on an affine scheme, several things are clear.
          First of all, if we are told that <M>{String.raw`(X,\sO_X)`}</M> is an affine scheme, we
          may recover its ring (i.e., find the ring <M>{String.raw`A`}</M> such that{' '}
          <M>{String.raw`\Spec A=X`}</M>) by taking the ring of global sections, as{' '}
          <M>{String.raw`X=D(1)`}</M>, so:
        </p>
        <MD>{String.raw`\begin{array}{rcll}
\Gamma(X,\sO_X) &=& \Gamma(D(1),\sO_{\Spec A}) & \text{as }D(1)=\Spec A\\[4pt]
&=& A.
\end{array}`}</MD>
        <p>
          (You can verify that we get more, and can &ldquo;recognize <M>{String.raw`X`}</M> as the
          scheme <M>{String.raw`\Spec A`}</M>&rdquo;: we get an isomorphism{' '}
          <M>{String.raw`\pi\colon(\Spec\Gamma(X,\sO_X),\sO_{\Spec\Gamma(X,\sO_X)})\to(X,\sO_X)`}</M>.
          For example, if <M>{String.raw`\fm`}</M> is a <C id="maximal-ideal">maximal ideal</C> of{' '}
          <M>{String.raw`\Gamma(X,\sO_X)`}</M>, <M>{String.raw`\{\pi([\fm])\}=V(\fm)`}</M>.) The
          following exercise will give you a chance to make these ideas rigorous — they are subtler
          than they appear.
        </p>
      </Remark>

      <Exercise num="4.3.A" title="Enlightening exercise, which can be strangely confusing">
        <p>
          Describe a bijection between the isomorphisms{' '}
          <M>{String.raw`\Spec A\to\Spec A'`}</M> and the ring isomorphisms{' '}
          <M>{String.raw`A'\to A`}</M>. Hint: the hardest part is to show that if an isomorphism{' '}
          <M>{String.raw`\pi\colon\Spec A\to\Spec A'`}</M> induces an isomorphism{' '}
          <M>{String.raw`\pi^\sharp\colon A'\to A`}</M>, which in turn induces an isomorphism{' '}
          <M>{String.raw`\rho\colon\Spec A\to\Spec A'`}</M>, then <M>{String.raw`\pi=\rho`}</M>.
          First show this on the level of points; this is (surprisingly) the trickiest part. Then
          show <M>{String.raw`\pi=\rho`}</M> as maps of topological spaces. Finally, to show{' '}
          <M>{String.raw`\pi=\rho`}</M> on the level of structure sheaves, use the distinguished
          base. Feel free to use insights from later in this section, but be careful to avoid
          circular arguments. Even struggling with this exercise and failing (until reading later
          sections) will be helpful.
        </p>
      </Exercise>

      <p>
        More generally, given <M>{String.raw`f\in A`}</M>,{' '}
        <M>{String.raw`\Gamma(D(f),\sO_{\Spec A})\cong A_f`}</M>. Thus under the natural inclusion of
        sets <M>{String.raw`\Spec A_f\into\Spec A`}</M>, the Zariski topology on{' '}
        <M>{String.raw`\Spec A`}</M> restricts to give the Zariski topology on{' '}
        <M>{String.raw`\Spec A_f`}</M> (Exercise 3.4.I), and the structure sheaf of{' '}
        <M>{String.raw`\Spec A`}</M> restricts to the structure sheaf of{' '}
        <M>{String.raw`\Spec A_f`}</M>, as the next exercise shows.
      </p>

      <Exercise num="4.3.B" title="Important but easy exercise">
        <p>
          Suppose <M>{String.raw`f\in A`}</M>. Show that under the identification of{' '}
          <M>{String.raw`D(f)`}</M> in <M>{String.raw`\Spec A`}</M> with{' '}
          <M>{String.raw`\Spec A_f`}</M> (§3.5), there is a natural isomorphism of ringed spaces{' '}
          <M>{String.raw`(D(f),\sO_{\Spec A}|_{D(f)})\cong(\Spec A_f,\sO_{\Spec A_f})`}</M>. Hint:
          notice that distinguished open sets of <M>{String.raw`\Spec A_f`}</M> are already
          distinguished open sets in <M>{String.raw`\Spec A`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Shrinking the space, growing the ring">
        <p>
          Watch the two sides move together: as <M>{String.raw`f`}</M> acquires prime factors, points
          disappear from the space and denominators appear in the ring. Nothing else changes — the
          remaining points keep exactly the stalks they had.
        </p>
        <DistinguishedOpenIsASpec />
      </Expand>

      <Exercise num="4.3.C" title="Easy exercise">
        <p>
          If <M>{String.raw`X`}</M> is a scheme, and <M>{String.raw`U`}</M> is <em>any</em> open
          subset, prove that <M>{String.raw`(U,\sO_X|_U)`}</M> is also a scheme.
        </p>
      </Exercise>

      <Definition num="4.3.3">
        <p>
          We say <M>{String.raw`(U,\sO_X|_U)`}</M> is an{' '}
          <strong><C id="open-subscheme">open subscheme</C></strong> of <M>{String.raw`X`}</M>. If{' '}
          <M>{String.raw`U`}</M> is also an affine scheme, we often say <M>{String.raw`U`}</M> is an{' '}
          <strong>affine open subset</strong>, or an <strong>affine open subscheme</strong>, or
          sometimes informally just an <strong>affine open</strong>. For example,{' '}
          <M>{String.raw`D(f)`}</M> is an affine open subscheme of <M>{String.raw`\Spec A`}</M>.
          (Unimportant remark: it is not true that every affine open subscheme of{' '}
          <M>{String.raw`\Spec A`}</M> is of the form <M>{String.raw`D(f)`}</M>; see §19.11.10 for an
          example.)
        </p>
      </Definition>

      <Exercise num="4.3.D" title="Easy exercise">
        <p>
          Show that if <M>{String.raw`X`}</M> is a scheme, then the affine open sets form a base for
          the Zariski topology.
        </p>
      </Exercise>

      <Exercise num="4.3.E" title="Easy exercise">
        <p>
          The <strong>disjoint union of schemes</strong> is defined as you would expect: it is the
          disjoint union of sets, with the expected topology (thus it is the disjoint union of
          topological spaces), with the expected sheaf. Once we know what morphisms are, it will be
          immediate (Exercise 9.1.A) that (just as for sets and topological spaces) disjoint union is
          the <C id="coproduct">coproduct</C> in the <C id="category">category</C> of schemes.
        </p>
        <p>
          (a) Show that the disjoint union of a <em>finite</em> number of affine schemes is also an
          affine scheme. (Hint: Exercise 3.6.A.)
        </p>
        <p>
          (b) (<em>a first example of a non-affine scheme</em>) Show that an infinite disjoint union
          of (nonempty) affine schemes is not an affine scheme. (Hint: affine schemes are
          quasicompact, Exercise 3.6.G(a). This is basically answered in Remark 3.6.6.)
        </p>
      </Exercise>

      <Remark num="4.3.4" title="A first glimpse of closed subschemes">
        <p>
          Open subsets of a scheme come with a natural scheme structure (Definition 4.3.3). For
          comparison, closed subsets can have many &ldquo;natural&rdquo; scheme structures. We will
          discuss this later (in <Ref to="/ch08">§8.1</Ref>), but for now, it suffices for you to
          know that a closed subscheme of <M>{String.raw`X`}</M> is, informally, a particular kind of
          scheme structure on a closed subset of <M>{String.raw`X`}</M>. As an example: if{' '}
          <M>{String.raw`I\subset A`}</M> is an ideal, then <M>{String.raw`\Spec A/I`}</M> endows the
          closed subset <M>{String.raw`V(I)\subset\Spec A`}</M> with a scheme structure; but note
          that there can be different ideals with the same vanishing set (for example{' '}
          <M>{String.raw`(x)`}</M> and <M>{String.raw`(x^2)`}</M> in <M>{String.raw`k[x]`}</M>).
        </p>
      </Remark>

      <p>
        <RunIn>
          4.3.5. Stalks of the structure sheaf: germs, values at a point, and the residue field of a
          point.
        </RunIn>
        Like every sheaf, the structure sheaf has <C id="stalk">stalks</C>, and we shouldn&rsquo;t be
        surprised if they are interesting from an algebraic point of view. In fact, we have seen them
        before.
      </p>

      <Exercise num="4.3.F" title="Important easy exercise">
        <p>
          Show that the stalk of <M>{String.raw`\sO_{\Spec A}`}</M> at the point{' '}
          <M>{String.raw`[\fp]`}</M> is the <C id="local-ring">local ring</C>{' '}
          <M>{String.raw`A_\fp`}</M>.
        </p>
      </Exercise>

      <p>
        Essentially the same argument will show that the stalk of the sheaf{' '}
        <M>{String.raw`\widetilde{M}`}</M> (defined in Exercise 4.1.D) at <M>{String.raw`[\fp]`}</M>{' '}
        is <M>{String.raw`M_\fp`}</M>. Here is an interesting consequence, or if you prefer, a
        geometric interpretation of an algebraic fact. A section is determined by its germs
        (Exercise 2.4.A), meaning that <M>{String.raw`M\to\prod_\fp M_\fp`}</M> is an inclusion. So
        for example an <M>{String.raw`A`}</M>-module is zero if and only if all its localizations at{' '}
        <C id="prime-ideal">prime ideals</C> are zero.
      </p>

      <Expand kind="widget" title="Germs, and why the stalk is a local ring">
        <p>
          The stalk is the ring of functions defined <em>near</em> a point, with two functions
          identified when they already agree on some smaller neighborhood. Over{' '}
          <M>{String.raw`\Spec\Z`}</M> this is completely concrete: near <M>{String.raw`[(p)]`}</M> a
          rational number is a legal function precisely when its denominator avoids{' '}
          <M>{String.raw`p`}</M>. The non-units form a single ideal, which is what &ldquo;local
          ring&rdquo; means and what makes the phrase &ldquo;value at a point&rdquo; possible at all.
        </p>
        <StalkWidget />
      </Expand>

      <Definition num="4.3.6">
        <p>
          We say a ringed space is a <strong><C id="locally-ringed-space">locally ringed space</C></strong>{' '}
          if its stalks are local rings. Thus Exercise 4.3.F shows that schemes are locally ringed
          spaces. Manifolds are another example of locally ringed spaces, see §2.1.1. In both cases,
          taking quotient by the maximal ideal may be interpreted as evaluating at the point. The
          maximal ideal of the local ring <M>{String.raw`\sO_{X,p}`}</M> is denoted{' '}
          <M>{String.raw`\fm_{X,p}`}</M> or <M>{String.raw`\fm_p`}</M>, and the{' '}
          <strong><C id="residue-field">residue field</C></strong>{' '}
          <M>{String.raw`\sO_{X,p}/\fm_p`}</M> is denoted <M>{String.raw`\kappa(p)`}</M>. Functions
          on an open subset <M>{String.raw`U`}</M> of a locally ringed space have{' '}
          <strong>values</strong> at each point of <M>{String.raw`U`}</M>. The value at{' '}
          <M>{String.raw`p`}</M> of such a function lies in <M>{String.raw`\kappa(p)`}</M>. As usual,
          we say that a function <strong>vanishes</strong> at a point <M>{String.raw`p`}</M> if its
          value at <M>{String.raw`p`}</M> is <M>{String.raw`0`}</M>. (This generalizes our notion of
          the value of a function on <M>{String.raw`\Spec A`}</M>, defined in §3.2.1.) Notice that we
          can&rsquo;t even make sense of the phrase of &ldquo;function vanishing&rdquo; on ringed
          spaces in general.
        </p>
      </Definition>

      <Exercise num="4.3.G" title="Useful exercise">
        <p>
          (a) If <M>{String.raw`f`}</M> is a function on a locally ringed space{' '}
          <M>{String.raw`X`}</M>, show that the subset of <M>{String.raw`X`}</M> where{' '}
          <M>{String.raw`f`}</M> vanishes is closed. (Hint: show that if <M>{String.raw`f`}</M> is a
          function on a <em>ringed space</em> <M>{String.raw`X`}</M>, show that the subset of{' '}
          <M>{String.raw`X`}</M> where the germ of <M>{String.raw`f`}</M> is invertible is open.)
        </p>
        <p>
          (b) Show that if <M>{String.raw`f`}</M> is a function on a locally ringed space that
          vanishes nowhere, then <M>{String.raw`f`}</M> is invertible.
        </p>
      </Exercise>

      <p>
        Consider a point <M>{String.raw`[\fp]`}</M> of an affine scheme{' '}
        <M>{String.raw`\Spec A`}</M>. (Of course, any point of a scheme can be interpreted in this
        way, as each point has an affine open neighborhood.) The residue field at{' '}
        <M>{String.raw`[\fp]`}</M> is <M>{String.raw`A_\fp/\fp A_\fp`}</M>, which is isomorphic to{' '}
        <M>{String.raw`K(A/\fp)`}</M>, the <C id="fraction-field">fraction field</C> of the quotient.
        It is useful to note that localization at <M>{String.raw`\fp`}</M> and taking quotient by{' '}
        <M>{String.raw`\fp`}</M> &ldquo;commute&rdquo;, i.e., the following diagram commutes.
      </p>
      <EqTag tag="4.3.6.1">{String.raw`\begin{array}{ccc}
 & A_\fp & \\[2pt]
{\scriptstyle\text{localize}}\nearrow & & \searrow{\scriptstyle\text{quotient}}\\[2pt]
A & & A_\fp/\fp A_\fp=K(A/\fp)\\[2pt]
{\scriptstyle\text{quotient}}\searrow & & \nearrow{\scriptstyle\text{localize, i.e., }K(\cdot)}\\[2pt]
 & A/\fp &
\end{array}`}</EqTag>
      <p>
        For example, consider the scheme <M>{String.raw`\A^2_k=\Spec k[x,y]`}</M>, where{' '}
        <M>{String.raw`k`}</M> is a <C id="field">field</C> of characteristic not{' '}
        <M>{String.raw`2`}</M>. Then <M>{String.raw`(x^2+y^2)/x(y^2-x^5)`}</M> is a function away
        from the <M>{String.raw`y`}</M>-axis and the curve <M>{String.raw`y^2-x^5`}</M>. Its value at{' '}
        <M>{String.raw`(2,4)`}</M> (by which we mean <M>{String.raw`[(x-2,y-4)]`}</M>) is{' '}
        <M>{String.raw`(2^2+4^2)/(2(4^2-2^5))`}</M>, as
      </p>
      <MD>{String.raw`\frac{x^2+y^2}{x(y^2-x^5)}\equiv\frac{2^2+4^2}{2(4^2-2^5)}`}</MD>
      <p>
        in the residue field — check this if it seems mysterious. And its value at{' '}
        <M>{String.raw`[(y)]`}</M>, the generic point of the <M>{String.raw`x`}</M>-axis, is{' '}
        <M>{String.raw`\frac{x^2}{-x^6}=-1/x^4`}</M>, which we see by setting <M>{String.raw`y`}</M>{' '}
        to <M>{String.raw`0`}</M>. This is indeed an element of the fraction field of{' '}
        <M>{String.raw`k[x,y]/(y)`}</M>, i.e., <M>{String.raw`k(x)`}</M>. (If you think you care only
        about <C id="algebraically-closed-field">algebraically closed</C> fields, let this example be
        a first warning: <M>{String.raw`A_\fp/\fp A_\fp`}</M> won&rsquo;t be algebraically closed in
        general, even if <M>{String.raw`A`}</M> is a{' '}
        <C id="finitely-generated-algebra">finitely generated</C> <M>{String.raw`\C`}</M>-algebra!)
      </p>
      <p>
        If anything makes you nervous, you should make up an example to make you feel better. Here is
        one: <M>{String.raw`27/4`}</M> is a function on{' '}
        <M>{String.raw`\Spec\Z-\{[(2)],[(7)]\}`}</M> or indeed on an even bigger open set. What is
        its value at <M>{String.raw`[(5)]`}</M>? Answer:{' '}
        <M>{String.raw`2/(-1)\equiv-2\ (\mathrm{mod}\ 5)`}</M>. What is its value at the generic
        point <M>{String.raw`[(0)]`}</M>? Answer: <M>{String.raw`27/4`}</M>. Where does it vanish? At{' '}
        <M>{String.raw`[(3)]`}</M>.
      </p>

      <Expand kind="widget" title="Take the same function to every point and see what it becomes">
        <p>
          Diagram (4.3.6.1) is a two-lever machine: localise then quotient, or quotient then take
          fractions. Both levers reach the same residue field, and the widget below runs the machine
          on the book&rsquo;s two examples. Notice that the field itself is what moves — the same
          function reports an integer mod <M>{String.raw`p`}</M> at one point and a rational function
          of <M>{String.raw`x`}</M> at another.
        </p>
        <ResidueFieldWidget />
      </Expand>

      <Definition num="4.3.7" title="Stray definition: the fiber of an O_X-module at a point">
        <p>
          If <M>{String.raw`\sF`}</M> is an <M>{String.raw`\sO_X`}</M>-module on a scheme{' '}
          <M>{String.raw`X`}</M> (or more generally, a locally ringed space), define the{' '}
          <strong>fiber</strong> (or <em>fibre</em>) <strong>of</strong> <M>{String.raw`\sF`}</M>{' '}
          <strong>at a point</strong> <M>{String.raw`p\in X`}</M> by
        </p>
        <MD>{String.raw`\sF|_p:=\sF_p\otimes_{\sO_{X,p}}\kappa(p).`}</MD>
        <p>
          For example, <M>{String.raw`\sO_X|_p`}</M> is <M>{String.raw`\kappa(p)`}</M>. (This notion
          will start to come into play in <Ref to="/ch13">§13.7</Ref>.)
        </p>
      </Definition>
    </Section>
  )
}
