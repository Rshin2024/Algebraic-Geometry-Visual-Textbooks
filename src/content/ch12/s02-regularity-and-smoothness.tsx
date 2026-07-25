import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Definition, Theorem, Exercise, Remark, RunIn, Ref, Cite, Stars,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

type Ex = {
  key: string
  ring: string
  dim: number
  tan: number
  note: string
}

const EXAMPLES: Ex[] = [
  { key: 'field', ring: 'k (a field)', dim: 0, tan: 0, note: 'dimension 0 and regular — Exercise 12.2.A' },
  { key: 'dual', ring: 'k[ε]/(ε²)', dim: 0, tan: 1, note: 'dimension 0 but m/m² ≠ 0: not regular' },
  { key: 'line', ring: 'k[x]₍ₓ₎', dim: 1, tan: 1, note: 'the germ of a smooth curve' },
  { key: 'plane', ring: 'k[x,y]₍ₓ,ᵧ₎', dim: 2, tan: 2, note: 'the germ of the plane' },
  { key: 'node', ring: 'k[x,y]₍ₓ,ᵧ₎/(y² − x² − x³)', dim: 1, tan: 2, note: 'the node: a curve with a 2-dimensional tangent space' },
  { key: 'cusp', ring: 'k[x,y]₍ₓ,ᵧ₎/(y² − x³)', dim: 1, tan: 2, note: 'the cusp: same failure, different geometry' },
  { key: 'cone', ring: 'k[x,y,z]₍ₓ,ᵧ,z₎/(xy − z²)', dim: 2, tan: 3, note: 'the cone point of §12.1.3' },
  { key: 'Z5', ring: 'ℤ₍₅₎', dim: 1, tan: 1, note: 'the arithmetic germ of a smooth curve' },
]

function RegularityLedgerWidget() {
  const [k, setK] = useState('line')
  const e = EXAMPLES.find((x) => x.key === k)!
  const regular = e.dim === e.tan
  return (
    <WidgetFrame
      title="dim A ≤ dimₖ m/m², with equality exactly when A is regular"
      onReset={() => setK('line')}
      caption={
        <>
          Theorem 12.2.1 says the right-hand bar can never be shorter than the left. Regularity
          (Definition 12.2.3) is the statement that they are equal. Notice that the failure is always
          in the same direction — the tangent space is too <em>big</em>, never too small.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={EXAMPLES.map((x) => ({ value: x.key, label: x.key }))}
        />
      </Row>
      <Row>
        <Readout label="A" value={e.ring} />
        <Readout label="dim A" value={e.dim} />
        <Readout label="dimₖ m/m²" value={e.tan} />
        <Readout label="verdict" value={regular ? 'regular' : 'singular'} />
      </Row>
      <div className="mt-2 space-y-1">
        {[['dim A', e.dim, '#0d9488'], ['dimₖ m/m²', e.tan, '#7c3aed']].map(([lbl, v, c]) => (
          <div key={String(lbl)} className="flex items-center gap-2 text-[12px]">
            <span className="w-24 shrink-0 text-stone-600">{lbl}</span>
            <span className="h-3 rounded" style={{ width: `${(v as number) * 44 + 4}px`, background: c as string }} />
            <span className="font-mono text-stone-700">{v as number}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[12.5px] text-stone-600">{e.note}</p>
    </WidgetFrame>
  )
}

/** Cut by one equation and watch the tangent space drop by 0 or 1 (12.1.B, 12.2.B). */
function SlicingWidget() {
  const [inM2, setInM2] = useState(false)
  const n = 3
  return (
    <WidgetFrame
      title="Cutting by one equation"
      onReset={() => setInM2(false)}
      caption={
        <>
          Start from a regular local ring of dimension <M>{String.raw`n = 3`}</M> and quotient by one{' '}
          <M>{String.raw`f \in \fm`}</M>. If <M>{String.raw`f \notin \fm^2`}</M> it is a nonzero
          linear functional on the tangent space, so the tangent space drops by exactly one and the
          quotient is again regular (Exercise 12.2.B). If <M>{String.raw`f \in \fm^2`}</M> the linear
          functional is zero: the dimension drops but the tangent space does not, and the point
          becomes singular.
        </>
      }
    >
      <Row>
        <Toggle label="f ∈ m² (i.e. f has no linear term)" value={inM2} onChange={setInM2} />
      </Row>
      <Row>
        <Readout label="dim A" value={n} />
        <Readout label="dim A/(f)" value={n - 1} />
        <Readout label="dim T of A" value={n} />
        <Readout label="dim T of A/(f)" value={inM2 ? n : n - 1} />
        <Readout label="A/(f)" value={inM2 ? 'singular' : 'regular'} />
      </Row>
      <Plot xDomain={[-1, 4]} yDomain={[-0.6, 3.4]} height={150}>
        <Seg from={[0, 2.4]} to={[3, 2.4]} stroke="#0d9488" width={9} />
        <Note x={-0.95} y={2.75}>dim T of A = 3</Note>
        <Seg from={[0, 0.8]} to={[inM2 ? 3 : 2, 0.8]} stroke="#7c3aed" width={9} />
        <Note x={-0.95} y={1.15}>dim T of A/(f) = {inM2 ? 3 : 2}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Regular but not smooth: k = F_p(u), X = Spec k[x]/(x^p - u). */
function RegularNotSmoothWidget() {
  const [p, setP] = useState(3)
  return (
    <WidgetFrame
      title="Regular ≠ smooth over an imperfect field"
      onReset={() => setP(3)}
      caption={
        <>
          Over <M>{String.raw`k = \F_p(u)`}</M> the ring{' '}
          <M>{String.raw`k[x]/(x^p - u)`}</M> is a field, hence certainly a regular local ring. But{' '}
          <M>{String.raw`\frac{d}{dx}(x^p - u) = p x^{p-1} = 0`}</M> identically in characteristic{' '}
          <M>{String.raw`p`}</M>, so the Jacobian has the wrong corank and the scheme is not{' '}
          <M>{String.raw`k`}</M>-smooth. Smoothness is a property of the morphism to{' '}
          <M>{String.raw`\Spec k`}</M>, not of the scheme alone.
        </>
      }
    >
      <Row>
        <Stepper label={<>characteristic p</>} value={p} onChange={setP} min={2} max={11} />
        <Readout label="f" value={`x^${p} − u`} />
        <Readout label="df/dx" value={`${p}·x^${p - 1} = 0 in char ${p}`} />
        <Readout label="regular?" value="yes (it is a field)" />
        <Readout label="k-smooth?" value="no" />
      </Row>
      <p className="text-[12.5px] text-stone-600">
        The second example of §12.2.11, the curve{' '}
        <M>{String.raw`\Spec k[x,y]/(y^2 - x^p + u)`}</M> with <M>{String.raw`p > 2`}</M>, is regular
        at the closed point <M>{String.raw`(y, x^p - u)`}</M> and still not smooth — and this time
        the scheme is not smooth over any field.
      </p>
    </WidgetFrame>
  )
}

/** Regular points lie on exactly one irreducible component (12.2.J). */
function OneComponentWidget() {
  const [sep, setSep] = useState(0)
  const singular = Math.abs(sep) < 1e-9
  return (
    <WidgetFrame
      title="A regular point sits on one branch only"
      onReset={() => setSep(0)}
      caption={
        <>
          The two lines <M>{String.raw`y = \pm x`}</M> form the scheme{' '}
          <M>{String.raw`\Spec k[x,y]/(y^2-x^2)`}</M>. At the crossing point the local ring is not an
          <C id="integral-domain"> integral domain</C>, so by Theorem 12.2.13 it is not regular.
          Separate the lines and every point of the resulting scheme lies on a single component
          again.
        </>
      }
    >
      <Row>
        <Slider label="pull the branches apart" value={sep} onChange={setSep} min={0} max={1.5} step={0.1} format={(v) => v.toFixed(1)} />
        <Readout label="components through the marked point" value={singular ? 2 : 1} />
        <Readout label="regular there?" value={singular ? 'no' : 'yes'} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-2, 2]} height={220}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => x + sep} />
        <Curve f={(x) => -x - sep} stroke="#0d9488" />
        <Dot x={0} y={sep} />
      </Plot>
    </WidgetFrame>
  )
}

/** Codimension bookkeeping for Exercise 12.2.M and Remark 12.2.14. */
function IntersectionCodimWidget() {
  const [d, setD] = useState(4)
  const [m, setM] = useState(1)
  const [n, setN] = useState(1)
  const [cone, setCone] = useState(false)
  const bound = m + n
  const actual = cone ? 3 : Math.min(d, m + n)
  return (
    <WidgetFrame
      title="How badly can two subvarieties meet?"
      onReset={() => { setD(4); setM(1); setN(1); setCone(false) }}
      caption={
        <>
          Inside <M>{String.raw`\A^d_k`}</M> every component of{' '}
          <M>{String.raw`X \cap Y`}</M> has codimension at most{' '}
          <M>{String.raw`m+n`}</M> (Exercise 12.2.M), because the diagonal is a regular embedding of
          codimension <M>{String.raw`d`}</M>. Switch on the cone example of Remark 12.2.14 — two
          codimension-one surfaces inside the singular threefold{' '}
          <M>{String.raw`wz = xy`}</M> meeting only at the origin — and the bound is broken, because
          the ambient space is no longer regular.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={2} max={6} />
        <Slider label={<M>{String.raw`\codim X = m`}</M>} value={m} onChange={setM} min={0} max={4} />
        <Slider label={<M>{String.raw`\codim Y = n`}</M>} value={n} onChange={setN} min={0} max={4} />
        <Toggle label="use the cone wz = xy instead" value={cone} onChange={setCone} />
      </Row>
      <Row>
        <Readout label="bound m + n" value={cone ? '1 + 1 = 2' : bound} />
        <Readout label="actual codim of X ∩ Y" value={cone ? 3 : actual} />
        <Readout label="bound holds?" value={cone ? 'NO — ambient is singular' : 'yes'} />
      </Row>
    </WidgetFrame>
  )
}

/** Base change to k-bar splits a closed point into deg(k'/k) reduced points. */
function BaseChangeSplitWidget() {
  const [deg, setDeg] = useState(3)
  const pts = Array.from({ length: deg }, (_, i) => ({
    at: 0.5 + (i - (deg - 1) / 2) * (0.7 / Math.max(deg, 2)),
    label: `p${i + 1}`,
  }))
  return (
    <WidgetFrame
      title="One closed point upstairs becomes d points over k̄"
      onReset={() => setDeg(3)}
      caption={
        <>
          If <M>{String.raw`p`}</M> is a closed point with residue field{' '}
          <M>{String.raw`k'`}</M> separable of degree <M>{String.raw`d`}</M> over{' '}
          <M>{String.raw`k`}</M>, then <M>{String.raw`k' \otimes_k \overline{k} \cong \overline{k} \times \cdots \times \overline{k}`}</M>{' '}
          (<M>{String.raw`d`}</M> factors), so <M>{String.raw`\pi^{-1}(p)`}</M> is{' '}
          <M>{String.raw`d`}</M> reduced points. Exercise 12.2.O then trades{' '}
          <M>{String.raw`d`}</M> tangent-space dimensions upstairs for{' '}
          <M>{String.raw`d`}</M> times one tangent-space dimension downstairs.
        </>
      }
    >
      <Row>
        <Stepper label={<>d = deg(k′/k)</>} value={deg} onChange={setDeg} min={1} max={6} />
        <Readout label="k′ ⊗ₖ k̄" value={Array(deg).fill('k̄').join(' × ')} />
        <Readout label="Σ dim T upstairs" value={`d · dim_{k′} T_{X,p}`} />
      </Row>
      <NumberLine label={<>Spec (k′ ⊗ₖ k̄) — the fibre over p</>} points={pts} />
      <NumberLine label={<>Spec k′ — the point p itself</>} points={[{ at: 0.5, label: 'p' }]} />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S122() {
  return (
    <Section num="12.2" title="Regularity, and smoothness over a field">
      <p>
        The key idea in the definition of regularity is contained in the following result, that “the
        dimension of the Zariski tangent space is at least the dimension of the local ring”.
      </p>

      <Theorem num="12.2.1">
        <p>
          Suppose <M>{String.raw`(A,\fm,k)`}</M> is a{' '}
          <C id="noetherian-ring">Noetherian</C> local ring. Then{' '}
          <M>{String.raw`\dim A \leq \dim_k \fm/\fm^2`}</M>.
        </p>
      </Theorem>

      <div className="my-3 border-l border-stone-200 pl-4">
        <p>
          <RunIn>12.2.2. Proof of Theorem 12.2.1.</RunIn> Note that <M>{String.raw`\fm`}</M> is
          finitely generated (as <M>{String.raw`A`}</M> is Noetherian), so{' '}
          <M>{String.raw`\fm/\fm^2`}</M> is a finitely generated{' '}
          <M>{String.raw`(A/\fm = k)`}</M>-<C id="module">module</C>, hence finite-dimensional. Say{' '}
          <M>{String.raw`\dim_k \fm/\fm^2 = n`}</M>. Choose a basis of{' '}
          <M>{String.raw`\fm/\fm^2`}</M>, and lift it to elements <M>{String.raw`f_1`}</M>, ...,{' '}
          <M>{String.raw`f_n`}</M> of <M>{String.raw`\fm`}</M>. Then by{' '}
          <C id="nakayamas-lemma">Nakayama’s Lemma</C> (version 4, Exercise 7.2.H),{' '}
          <M>{String.raw`(f_1,\dots,f_n) = \fm`}</M>.
        </p>
        <p>
          Then by Exercise 11.3.I (a consequence of Krull’s Height Theorem 11.3.7),{' '}
          <M>{String.raw`\dim A \leq n`}</M>.
        </p>
        <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <Definition num="12.2.3">
        <p>
          If equality holds in Theorem 12.2.1, we say that <M>{String.raw`A`}</M> is a{' '}
          <strong><C id="regular-local-ring">regular local ring</C></strong>. In particular, regular
          local rings are Noetherian by definition. (If a Noetherian ring <M>{String.raw`A`}</M> is
          regular at all of its <C id="prime-ideal">prime ideals</C>, i.e., if{' '}
          <M>{String.raw`A_\fp`}</M> is a regular local ring for all prime ideals{' '}
          <M>{String.raw`\fp`}</M> of <M>{String.raw`A`}</M>, then <M>{String.raw`A`}</M> is said to
          be a <strong>regular ring</strong>. We basically won’t use this terminology. Fact 12.8.2
          reassuringly implies that regular local rings are indeed regular rings.) A locally
          Noetherian scheme <M>{String.raw`X`}</M> is <strong>regular</strong> at a point{' '}
          <M>{String.raw`p`}</M> if the local ring <M>{String.raw`\sO_{X,p}`}</M> is regular. (The
          word <strong>nonsingular</strong> is often used as well, notably in the case when{' '}
          <M>{String.raw`X`}</M> is finite type over a <C id="field">field</C>, but for the sake of
          consistency we will use “regular” throughout.) It is <strong>singular</strong> at the point
          otherwise, and we say that the point is a{' '}
          <strong><C id="singularity">singularity</C></strong>. (The word{' '}
          <strong>nonregular</strong> is also used, but for the sake of consistency, we will use
          “singular”, despite the fact that this choice is <em>inconsistent</em> with our choice of
          “regular” over “nonsingular”. Possible motivation for the inconsistency: “regular local
          ring” and “singularity” are both standard terminology, so at some point we are forced to
          make a choice.) A scheme is <strong>regular</strong> (or{' '}
          <strong>nonsingular</strong>) if it is regular at all points. It is{' '}
          <strong>singular</strong> (or <strong>nonregular</strong>) otherwise (i.e., if it is
          singular at <em>at least one</em> point — if it has a singularity).
        </p>
      </Definition>

      <Exercise num="12.2.A">
        <p>
          Show that a dimension <M>{String.raw`0`}</M> Noetherian local ring is regular if and only
          if it is a field.
        </p>
      </Exercise>

      <Expand kind="widget" title="A ledger of small local rings">
        <p>
          Regularity is a numerical coincidence between two invariants, and the fastest way to
          believe the definition is to watch the two numbers for a handful of rings you already
          know.
        </p>
        <RegularityLedgerWidget />
      </Expand>

      <p>
        You will hopefully gradually become convinced that this is the right notion of “smoothness”
        of schemes. Remarkably, Krull introduced the notion of a regular local ring for purely
        algebraic reasons, some time before Zariski realized that it was a fundamental notion in
        geometry in 1947.
      </p>

      <Exercise num="12.2.B">
        <p>
          Suppose <M>{String.raw`X`}</M> is a finite type <M>{String.raw`k`}</M>-scheme (such as a
          variety) of pure dimension <M>{String.raw`n`}</M>, and <M>{String.raw`p`}</M> is a
          nonsingular closed point of <M>{String.raw`X`}</M>, so <M>{String.raw`\sO_{X,p}`}</M> is a
          regular local ring of dimension <M>{String.raw`n`}</M>. Suppose{' '}
          <M>{String.raw`f \in \sO_{X,p}`}</M>. Show that <M>{String.raw`\sO_{X,p}/(f)`}</M> is a
          regular local ring of dimension <M>{String.raw`n-1`}</M> if and only if{' '}
          <M>{String.raw`f \in \fm \setminus \fm^2`}</M>. (Hint: Krull’s Principal Ideal Theorem for
          tangent spaces, Exercise 12.1.B.)
        </p>
      </Exercise>

      <Exercise num="12.2.C" title="the slicing criterion for regularity">
        <p>
          Suppose <M>{String.raw`X`}</M> is a finite type <M>{String.raw`k`}</M>-scheme (such as a
          variety), <M>{String.raw`D`}</M> is an{' '}
          <C id="effective-cartier-divisor">effective Cartier divisor</C> on{' '}
          <M>{String.raw`X`}</M> (Definition 8.4.1), and <M>{String.raw`p \in D`}</M>. Show that if{' '}
          <M>{String.raw`p`}</M> is a regular point of <M>{String.raw`D`}</M> then{' '}
          <M>{String.raw`p`}</M> is a regular point of <M>{String.raw`X`}</M>. (Hint: Krull’s
          Principal Ideal Theorem for tangent spaces, Exercise 12.1.B.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Quotienting by one function, twice">
        <p>
          Exercises 12.2.B and 12.2.C are the same bookkeeping seen from two sides. The mechanism is
          Exercise 12.1.B: one equation removes at most one dimension of tangent space, and exactly
          one when the equation has a nonzero linear term.
        </p>
        <SlicingWidget />
      </Expand>

      <p><RunIn>12.2.4. The Jacobian criterion.</RunIn></p>
      <p>
        A finite type <M>{String.raw`k`}</M>-scheme is locally of the form{' '}
        <M>{String.raw`\Spec k[x_1,\dots,x_n]/(f_1,\dots,f_r)`}</M>. The{' '}
        <C id="jacobian-criterion">Jacobian criterion</C> for regularity (Exercise 12.2.D) gives a
        hands-on method for checking for singularity at closed points, using the equations{' '}
        <M>{String.raw`f_1`}</M>, ..., <M>{String.raw`f_r`}</M>, if{' '}
        <M>{String.raw`k = \overline{k}`}</M>.
      </p>

      <Exercise num="12.2.D" title="important — the Jacobian criterion — easy, given Exercise 12.1.G">
        <p>
          Suppose <M>{String.raw`X = \Spec k[x_1,\dots,x_n]/(f_1,\dots,f_r)`}</M> has pure dimension{' '}
          <M>{String.raw`d`}</M>. Show that a <M>{String.raw`k`}</M>-valued point{' '}
          <M>{String.raw`p \in X`}</M> is regular if and only if the <strong>corank</strong> of the
          Jacobian matrix <M>{String.raw`(12.1.6.1)`}</M> (the dimension of the cokernel) at{' '}
          <M>{String.raw`p`}</M> is <M>{String.raw`d`}</M>.
        </p>
      </Exercise>

      <Exercise num="12.2.E" title="easy">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M>. Show that the singular{' '}
          <em>closed</em> points of the hypersurface{' '}
          <M>{String.raw`f(x_1,\dots,x_n) = 0`}</M> in <M>{String.raw`\A^n_k`}</M> are given by the
          equations
        </p>
        <MD>{String.raw`f = \frac{\partial f}{\partial x_1} = \cdots = \frac{\partial f}{\partial x_n} = 0.`}</MD>
        <p>
          (Translation: the singular points of <M>{String.raw`f = 0`}</M> are where the gradient of{' '}
          <M>{String.raw`f`}</M> vanishes. This is not shocking.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.2.5. Smoothness over a field.</RunIn> There seem to be two serious drawbacks with
        the Jacobian criterion. For finite type schemes over <M>{String.raw`\overline{k}`}</M>, the
        criterion gives a necessary condition for regularity, but it is not obviously sufficient, as
        we need to check regularity at non-closed points as well. We can prove sufficiency by working
        hard to show Fact 12.8.2, which implies that the non-closed points must be regular as well. A
        second failing is that the criterion requires <M>{String.raw`k`}</M> to be{' '}
        <C id="algebraically-closed-field">algebraically closed</C>. These problems suggest that
        old-fashioned ideas of using derivatives and Jacobians are ill-suited to the fancy modern
        notion of regularity. But that is wrong — the fault is with the concept of regularity. There
        is a better notion of <em>smoothness over a field</em>. Better yet, this idea generalizes to
        the notion of a <C id="smooth-morphism">smooth morphism</C> of schemes (to be discussed in{' '}
        <Ref to="/ch12#s12.6">§12.6</Ref>, and again in Chapter 25), which behaves well in all
        possible ways (including in the sense of <Ref to="/ch07#s7.1">§7.1.1</Ref>). This is another
        sign that some properties we think of as of objects (“absolute notions”) should really be
        thought of as properties of morphisms (“relative notions”). We know enough to imperfectly
        (but correctly) define what it means for a scheme to be{' '}
        <M>{String.raw`k`}</M>-smooth, or smooth over <M>{String.raw`k`}</M>.
      </p>

      <Definition num="12.2.6">
        <p>
          A <M>{String.raw`k`}</M>-scheme is{' '}
          <strong><M>{String.raw`k`}</M>-<C id="smooth-over-a-field">smooth of dimension</C>{' '}
          <M>{String.raw`d`}</M></strong>, or <strong>smooth of dimension{' '}
          <M>{String.raw`d`}</M> over <M>{String.raw`k`}</M></strong>, if it is of pure dimension{' '}
          <M>{String.raw`d`}</M>, and there exists a cover by affine open sets{' '}
          <M>{String.raw`\Spec k[x_1,\dots,x_n]/(f_1,\dots,f_r)`}</M> where the Jacobian matrix has
          corank <M>{String.raw`d`}</M> at all points. (In particular, it is locally of finite type.)
          A <M>{String.raw`k`}</M>-scheme is <strong>smooth</strong> over{' '}
          <M>{String.raw`k`}</M> if it is smooth of some dimension. The{' '}
          <M>{String.raw`k`}</M> is often omitted when it is clear from context.
        </p>
      </Definition>

      <Exercise num="12.2.F" title="first examples">
        <p>
          (a) Show that <M>{String.raw`\A^n_k`}</M> is smooth for any <M>{String.raw`n`}</M> and{' '}
          <M>{String.raw`k`}</M>. For which characteristics is the curve{' '}
          <M>{String.raw`y^2z = x^3 - xz^2`}</M> in <C id="projective-space"><M>{String.raw`\P^2_k`}</M></C>{' '}
          smooth (cf. Exercise 12.3.C)?
        </p>
        <p>
          (b) Suppose <M>{String.raw`f \in k[x_1,\dots,x_n]`}</M> is a polynomial such that the
          system of equations
        </p>
        <MD>{String.raw`f = \frac{\partial f}{\partial x_1} = \cdots = \frac{\partial f}{\partial x_n} = 0`}</MD>
        <p>
          has no solutions in <M>{String.raw`\overline{k}`}</M>. Show that the hypersurface{' '}
          <M>{String.raw`f = 0`}</M> in <M>{String.raw`\A^n_k`}</M> is smooth. (Compare this to
          Exercise 12.2.E, which has the additional hypothesis{' '}
          <M>{String.raw`k = \overline{k}`}</M>.)
        </p>
      </Exercise>

      <Exercise num="12.2.G" title="smoothness of varieties is preserved by extension of base field">
        <p>
          Suppose <M>{String.raw`X`}</M> is a finite type <M>{String.raw`k`}</M>-scheme, and{' '}
          <M>{String.raw`k \subset \ell`}</M> is a{' '}
          <C id="field-extension">field extension</C>. Show that if <M>{String.raw`X`}</M> is smooth
          over <M>{String.raw`k`}</M> then{' '}
          <M>{String.raw`X \times_{\Spec k} \Spec \ell`}</M> is smooth over{' '}
          <M>{String.raw`\ell`}</M>. (The converse will be proved in Exercise 21.3.C.)
        </p>
      </Exercise>

      <p>
        The next exercise shows that we need only check closed points, thereby making a connection to
        classical geometry.
      </p>

      <Exercise num="12.2.H">
        <p>
          Show that if the Jacobian matrix for{' '}
          <M>{String.raw`X = \Spec k[x_1,\dots,x_n]/(f_1,\dots f_r)`}</M> has corank{' '}
          <M>{String.raw`d`}</M> at all <em>closed</em> points, then it has corank{' '}
          <M>{String.raw`d`}</M> at <em>all</em> points. (Hint: the locus where the Jacobian matrix
          has corank <M>{String.raw`d`}</M> can be described in terms of vanishing and nonvanishing
          of determinants of certain explicit matrices.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.2.7.</RunIn> You can check that any open subset of a smooth{' '}
        <M>{String.raw`k`}</M>-variety is also a smooth <M>{String.raw`k`}</M>-variety. With what we
        know now, we could show that this implies that <M>{String.raw`k`}</M>-smoothness is
        equivalent to the Jacobian being corank <M>{String.raw`d`}</M> everywhere for{' '}
        <em>every</em> affine open cover (and by <em>any</em> choice of generators of the ring
        corresponding to such an open set). Indeed, you should feel free to do this if you cannot
        restrain yourself. But the cokernel of the Jacobian matrix is secretly the space of
        differentials (which might not be surprising if you have experience with differentials in
        differential geometry), so this will come for free when we give a better version of this
        definition in Definition 21.3.1. The current imperfect definition will suffice for us to work
        out examples. And if you don’t want to wait until Definition 21.3.1, you can use
        Exercise 12.2.I below to show that if <M>{String.raw`k`}</M> algebraically closed, then
        smoothness can be checked on any open cover.
      </p>

      <p>
        <RunIn>12.2.8. In defense of regularity.</RunIn> Having made a spirited case for smoothness,
        we should be clear that regularity is still very useful. For example, it is the only concept
        which makes sense in mixed characteristic. In particular, <M>{String.raw`\Z`}</M> is regular
        at its points (it is a regular ring), and more generally,{' '}
        <C id="discrete-valuation-ring">discrete valuation rings</C> are incredibly useful examples
        of regular rings.
      </p>

      <p><RunIn>12.2.9. Regularity vs. smoothness.</RunIn></p>

      <Exercise num="12.2.I">
        <p>
          Suppose <M>{String.raw`X`}</M> is a finite type scheme of pure dimension{' '}
          <M>{String.raw`d`}</M> over an algebraically closed field{' '}
          <M>{String.raw`k = \overline{k}`}</M>. Show that <M>{String.raw`X`}</M> is regular at its
          closed points if and only if it is smooth. (We will soon learn that for finite type{' '}
          <M>{String.raw`\overline{k}`}</M>-schemes, regularity at closed points is the same as
          regularity everywhere, Theorem 12.8.3.) Hint to show regularity implies smoothness: use the
          Jacobian criterion to show that the corank of the Jacobian is <M>{String.raw`d`}</M> at the
          closed points of <M>{String.raw`X`}</M>. Then use Exercise 12.2.H.
        </p>
      </Exercise>

      <p>
        More generally, if <M>{String.raw`k`}</M> is <C id="perfect-field">perfect</C> (e.g., if{' '}
        <M>{String.raw`\operatorname{char} k = 0`}</M> or <M>{String.raw`k`}</M> is a finite field),
        then smoothness is the same as regularity at closed points (see Exercise 21.3.D). More
        generally still, we will later prove the following fact. We mention it now because it will
        make a number of statements cleaner long before we finally prove it. (There will be no
        circularity.)
      </p>

      <Theorem num="12.2.10" title="Smoothness-Regularity Comparison Theorem">
        <p>
          (a) If <M>{String.raw`k`}</M> is perfect, every regular finite type{' '}
          <M>{String.raw`k`}</M>-scheme is smooth over <M>{String.raw`k`}</M>.
        </p>
        <p>
          (b) Every smooth <M>{String.raw`k`}</M>-scheme is regular (with no hypotheses on
          perfection).
        </p>
      </Theorem>

      <p>
        Part (a) will be proved in Exercise 21.3.D. Part (b) will be proved in{' '}
        <Ref to="/ch25#s25.2">§25.2.3</Ref>.
      </p>
      <p>
        The fact that Theorem 12.2.10 will be proved so far in the future does not mean that we truly
        need to wait that long. We could prove both parts by the end of this chapter, with some work.
        We instead postpone the proof until we have machinery that will do much of the work for us.
        But if you wish some insight right away, here is the outline of the argument for (b), which
        you can even try to implement after reading this chapter. We will soon show (in
        Exercise 12.3.O) that <M>{String.raw`\A^n_k`}</M> is regular for all fields{' '}
        <M>{String.raw`k`}</M>. Once we know the definition of{' '}
        <C id="etale-morphism">étale morphism</C>, we will realize that every smooth variety locally
        admits an étale morphism to <M>{String.raw`\A^n_k`}</M> (Exercise 12.6.E). You can then show
        that an if <M>{String.raw`\pi \colon X \to Y`}</M> is an étale morphism of locally Noetherian
        schemes, and <M>{String.raw`p \in X`}</M>, then <M>{String.raw`p`}</M> is regular if{' '}
        <M>{String.raw`\pi(p)`}</M> is regular. This will be shown in Exercise 25.2.D, but you could
        reasonably do this after reading the definition of étaleness.
      </p>

      <p>
        <RunIn>12.2.11. Caution: Regularity does not imply smoothness.</RunIn> If{' '}
        <M>{String.raw`k`}</M> is not perfect, then regularity does <em>not</em> imply smoothness, as
        demonstrated by the following example. Let <M>{String.raw`k = \F_p(u)`}</M>, and consider the
        hypersurface <M>{String.raw`X = \Spec k[x]/(x^p - u)`}</M>. Now{' '}
        <M>{String.raw`k[x]/(x^p - u)`}</M> is a field, hence regular. But if{' '}
        <M>{String.raw`f(x) = x^p - u`}</M>, then{' '}
        <M>{String.raw`f(u^{1/p}) = \frac{df}{dx}(u^{1/p}) = 0`}</M>, so the Jacobian criterion fails
        — <M>{String.raw`X`}</M> is not smooth <em>over</em> <M>{String.raw`k`}</M>. (Never forget
        that smoothness requires a choice of field — it is a “relative” notion, and we will later
        define smoothness over an arbitrary scheme, in <Ref to="/ch12#s12.6">§12.6</Ref>.)
        Technically, this argument is not yet complete: as noted in{' '}
        <Ref to="/ch12#s12.2">§12.2.7</Ref>, we have not shown that it suffices to check the Jacobian
        on <em>any</em> affine cover. But as mentioned in{' '}
        <Ref to="/ch12#s12.2">§12.2.7</Ref>, this will be rectified when we give a better definition
        of smoothness in Definition 21.3.1.
      </p>
      <p>
        In case the previous example is too “small” to be enlightening (because the scheme in
        question <em>is</em> smooth over a <em>different</em> field, namely{' '}
        <M>{String.raw`k[x]/(x^p-u)`}</M>), here is another. Let{' '}
        <M>{String.raw`k = \F_p(u)`}</M> as before, with <M>{String.raw`p > 2`}</M>, and consider the
        curve <M>{String.raw`\Spec k[x,y]/(y^2 - x^p + u)`}</M>. Then the closed point{' '}
        <M>{String.raw`(y, x^p - u)`}</M> is regular but not smooth.
      </p>
      <p>Thus you should not use “regular” and “smooth” interchangeably.</p>

      <Expand kind="widget" title="The counterexample, with its gears exposed">
        <p>
          The whole of §12.2.11 hangs on one identity: in characteristic <M>{String.raw`p`}</M> the
          derivative of <M>{String.raw`x^p`}</M> is zero. Turn the characteristic and watch the
          Jacobian condition collapse while regularity survives.
        </p>
        <RegularNotSmoothWidget />
      </Expand>

      <p><RunIn>12.2.12. Regular local rings are integral domains.</RunIn></p>
      <p>
        You might expect from geometric intuition that a scheme is “locally irreducible” at a
        “smooth” point. Put algebraically:
      </p>

      <Theorem num="12.2.13">
        <p>
          Suppose <M>{String.raw`(A,\fm,k)`}</M> is a regular local ring of dimension{' '}
          <M>{String.raw`n`}</M>. Then <M>{String.raw`A`}</M> is an integral domain.
        </p>
      </Theorem>

      <p>Before proving it, we give some consequences.</p>

      <Exercise num="12.2.J">
        <p>
          Suppose <M>{String.raw`p`}</M> is a regular point of a Noetherian scheme{' '}
          <M>{String.raw`X`}</M>. Show that only one{' '}
          <C id="irreducible-component">irreducible component</C> of <M>{String.raw`X`}</M> passes
          through <M>{String.raw`p`}</M>.
        </p>
      </Exercise>

      <Exercise num="12.2.K" title="easy">
        <p>
          Show that a nonempty regular Noetherian scheme is{' '}
          <C id="irreducible">irreducible</C> if and only if it is{' '}
          <C id="connected">connected</C>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Regularity forbids branches">
        <p>
          Theorem 12.2.13 is the algebraic form of “a smooth point sits on one piece of the space”.
          Pulling the two lines of <M>{String.raw`y^2 = x^2`}</M> apart turns a non-domain into a
          domain, and a singular point into two regular ones.
        </p>
        <OneComponentWidget />
      </Expand>

      <Exercise num="12.2.L" title="important — regular schemes in regular schemes are regular embeddings">
        <p>
          (a) Suppose <M>{String.raw`(A,\fm,k)`}</M> is a regular local ring of dimension{' '}
          <M>{String.raw`n`}</M>, and <M>{String.raw`I \subset A`}</M> is an ideal of{' '}
          <M>{String.raw`A`}</M> cutting out a regular local ring of dimension{' '}
          <M>{String.raw`d`}</M>. Let <M>{String.raw`r = n - d`}</M>. Show that{' '}
          <M>{String.raw`\Spec A/I`}</M> is a regular embedding in{' '}
          <M>{String.raw`\Spec A`}</M>. Hint: show that there are elements{' '}
          <M>{String.raw`f_1,\dots,f_r`}</M> of <M>{String.raw`I`}</M> spanning the{' '}
          <M>{String.raw`k`}</M>-vector space <M>{String.raw`I/(I \cap \fm^2)`}</M>. Show that the
          quotient of <M>{String.raw`A`}</M> by both <M>{String.raw`(f_1,\dots,f_r)`}</M> and{' '}
          <M>{String.raw`I`}</M> yields dimension <M>{String.raw`d`}</M> regular local rings. Show
          that a surjection of integral domains of the same dimension must be an isomorphism.
        </p>
        <p>
          (b) Suppose <M>{String.raw`\pi : X \to Y`}</M> is a{' '}
          <C id="closed-embedding">closed embedding</C> of regular schemes. Show that{' '}
          <M>{String.raw`\pi`}</M> is a regular embedding.
        </p>
      </Exercise>

      <p>Exercise 12.2.L has the following striking geometric consequence.</p>

      <Exercise num="12.2.M" title="generalizing Exercise 11.3.E">
        <p>
          Suppose dimension <M>{String.raw`d`}</M>, and <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are equidimensional subvarieties (possibly singular) of{' '}
          <M>{String.raw`\A^d_k`}</M> codimension <M>{String.raw`m`}</M> and{' '}
          <M>{String.raw`n`}</M> respectively. Show that every component of{' '}
          <M>{String.raw`X \cap Y`}</M> has codimension at most <M>{String.raw`m+n`}</M> in{' '}
          <M>{String.raw`\A^d_k`}</M> as follows. Show that the diagonal{' '}
          <M>{String.raw`\A^d_k \cong \Delta \subset \A^d_k \times_k \A^d_k \cong \A^{2d}_k`}</M> is
          a regular embedding of codimension <M>{String.raw`d`}</M>. Then follow the rest of the hint
          to Exercise 11.3.E.
        </p>
      </Exercise>

      <Remark num="12.2.14">
        <p>
          The following example shows that the regularity hypotheses in Exercise 12.2.M cannot be
          (completely) dropped. Let <M>{String.raw`W = \Spec k[w,x,y,z]/(wz - xy)`}</M> be the cone
          over the smooth quadric surface, which is an integral threefold. Let{' '}
          <M>{String.raw`X`}</M> be the surface <M>{String.raw`w = x = 0`}</M> and{' '}
          <M>{String.raw`Y`}</M> the surface <M>{String.raw`y = z = 0`}</M>; both lie in{' '}
          <M>{String.raw`W`}</M>. Then <M>{String.raw`X \cap Y`}</M> is just the origin, so we have
          two codimension <M>{String.raw`1`}</M> subvarieties meeting in a codimension{' '}
          <M>{String.raw`3`}</M> subvariety. (It is no coincidence that <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`Y`}</M> are the affine cones over two lines in the same ruling, see
          Exercise 8.2.M. This example will arise again in Exercise 22.4.N.)
        </p>
      </Remark>

      <Expand kind="widget" title="Counting codimensions, and watching the count fail">
        <p>
          The bound of Exercise 12.2.M is pure bookkeeping <em>once</em> you know the diagonal is a
          regular embedding. Remark 12.2.14 shows what happens when the ambient space is singular:
          the bookkeeping has nothing to hold on to.
        </p>
        <IntersectionCodimWidget />
      </Expand>

      <div className="my-3 border-l border-stone-200 pl-4">
        <p>
          <RunIn>12.2.15. Proof of Theorem 12.2.13</RunIn>(following <Cite k="Liu" at="Prop. 2.11" />).
          We prove the result by induction on <M>{String.raw`n`}</M>. The case{' '}
          <M>{String.raw`n = 0`}</M> follows from Exercise 12.2.A (dimension{' '}
          <M>{String.raw`0`}</M> regular local rings are fields, which are certainly integral
          domains). We now assume <M>{String.raw`n > 0`}</M>, and that we have proved the result for
          smaller dimension. Fix any <M>{String.raw`f \in \fm \setminus \fm^2`}</M>. By
          Exercise 12.1.B, the Zariski tangent space of the local ring{' '}
          <M>{String.raw`A/(f)`}</M> (at its maximal ideal <M>{String.raw`\fm`}</M>) has dimension{' '}
          <M>{String.raw`n-1`}</M>. By Exercise 11.3.B,{' '}
          <M>{String.raw`\dim A/(f) \geq n-1`}</M>. Thus by Theorem 12.2.1,{' '}
          <M>{String.raw`\dim A/(f) = n-1`}</M>, and <M>{String.raw`A/(f)`}</M> is a regular local
          ring. By our inductive hypothesis, <M>{String.raw`A/(f)`}</M> is an integral domain (of
          dimension <M>{String.raw`n-1`}</M>).
        </p>
        <p>
          Now choose any minimal prime ideal <M>{String.raw`\fp`}</M> of <M>{String.raw`A`}</M> with{' '}
          <M>{String.raw`\dim A/\fp = n`}</M>. We wish to show that{' '}
          <M>{String.raw`\fp = (0)`}</M>. The Zariski cotangent space of{' '}
          <M>{String.raw`A/\fp`}</M> is a quotient of that of <M>{String.raw`A`}</M>, and thus has
          dimension at most <M>{String.raw`n`}</M>. But{' '}
          <M>{String.raw`\dim A/\fp = n`}</M>, so by Theorem 12.2.1,{' '}
          <M>{String.raw`A/\fp`}</M> is a regular local ring of dimension{' '}
          <M>{String.raw`n`}</M>. By the argument of the previous paragraph with{' '}
          <M>{String.raw`A`}</M> replaced by <M>{String.raw`A/\fp`}</M>, we see that{' '}
          <M>{String.raw`A/(\fp + (f))`}</M> is an integral domain of dimension{' '}
          <M>{String.raw`n-1`}</M>. But it is a quotient of <M>{String.raw`A/(f)`}</M>. The only way
          one integral domain can be the quotient of another of the same dimension is if the quotient
          is an isomorphism (as discussed in the hint to Exercise 12.2.L(a)).
        </p>
        <p>
          Thus <M>{String.raw`\fp + (f) = (f)`}</M>, i.e.,{' '}
          <M>{String.raw`\fp \subset fA`}</M>. Hence each element <M>{String.raw`u`}</M> of{' '}
          <M>{String.raw`\fp`}</M> can be written as <M>{String.raw`fv`}</M> for some{' '}
          <M>{String.raw`v \in A`}</M>. As <M>{String.raw`f \notin \fp`}</M> (as{' '}
          <M>{String.raw`\dim A/(\fp + (f)) = n-1 < n = \dim A/\fp`}</M>), we have{' '}
          <M>{String.raw`v \in \fp`}</M>, and so <M>{String.raw`\fp \subset f\fp`}</M>.
        </p>
        <p>
          Clearly <M>{String.raw`f\fp \subset \fp`}</M>, so{' '}
          <M>{String.raw`\fp = f\fp`}</M>. Then by the second version of Nakayama’s Lemma 7.2.9,{' '}
          <M>{String.raw`\fp = (0)`}</M> as desired.
        </p>
        <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <p>
        <RunIn>
          12.2.16. <Stars n={2} />Checking regularity of <M>{String.raw`k`}</M>-schemes at closed
          points by base changing to <M>{String.raw`\overline{k}`}</M>.
        </RunIn>
      </p>
      <p>
        (We revisit these ideas using a different approach in 21.3.E, so you should read this only if
        you are particularly curious.) The Jacobian criterion is a great criterion for checking
        regularity of finite type <M>{String.raw`k`}</M>-schemes at{' '}
        <M>{String.raw`k`}</M>-valued points. The following result extends its applicability to more
        general closed points.
      </p>
      <p>
        Suppose <M>{String.raw`X`}</M> is a finite type <M>{String.raw`k`}</M>-scheme of pure
        dimension <M>{String.raw`n`}</M>, and <M>{String.raw`p \in X`}</M> is a closed point with
        residue field <M>{String.raw`k'`}</M>. By the{' '}
        <C id="nullstellensatz">Nullstellensatz</C> 3.2.5, <M>{String.raw`k'/k`}</M> is a finite
        extension of fields; suppose that it is separable. Define{' '}
        <M>{String.raw`\pi \colon X_{\overline{k}} := X \times_k \overline{k} \to X`}</M> by{' '}
        <C id="base-change">base change</C> from{' '}
        <M>{String.raw`\Spec \overline{k} \to \Spec k`}</M>.
      </p>

      <Exercise num="12.2.N">
        <p>
          (a) Suppose <M>{String.raw`f(x) \in k[x]`}</M> is a separable polynomial (i.e.,{' '}
          <M>{String.raw`f`}</M> has distinct roots in <M>{String.raw`\overline{k}`}</M>), and
          irreducible, so <M>{String.raw`k'' := k[x]/(f(x))`}</M> is a field extension of{' '}
          <M>{String.raw`k`}</M>. Show that{' '}
          <M>{String.raw`k'' \otimes_k \overline{k}`}</M> is, as a ring,{' '}
          <M>{String.raw`\overline{k} \times \cdots \times \overline{k}`}</M>, where there are{' '}
          <M>{String.raw`\deg f = \deg k''/k`}</M> factors.
        </p>
        <p>
          (b) Show that <M>{String.raw`\pi^{-1}(p)`}</M> consists of{' '}
          <M>{String.raw`\deg(k'/k)`}</M> <em>reduced</em> points.
        </p>
      </Exercise>

      <Exercise num="12.2.O">
        <p>
          Suppose <M>{String.raw`p`}</M> is a closed point of <M>{String.raw`X`}</M>, with residue
          field <M>{String.raw`k'`}</M> that is separable over <M>{String.raw`k`}</M> of degree{' '}
          <M>{String.raw`d`}</M>. Show that <M>{String.raw`X_{\overline{k}}`}</M> is regular at all
          the preimages <M>{String.raw`p_1`}</M>, ..., <M>{String.raw`p_d`}</M> of{' '}
          <M>{String.raw`p`}</M> if and only if <M>{String.raw`X`}</M> is regular at{' '}
          <M>{String.raw`p`}</M> as follows.
        </p>
        <p>(a) Reduce to the case <M>{String.raw`X = \Spec A`}</M>.</p>
        <p>
          (b) Let <M>{String.raw`\fm \subset A`}</M> be the maximal ideal corresponding to{' '}
          <M>{String.raw`p`}</M>. By tensoring the exact sequence{' '}
          <M>{String.raw`0 \to \fm \to A \to k' \to 0`}</M> with{' '}
          <M>{String.raw`\overline{k}`}</M> (field extensions preserve exactness of sequences of
          vector spaces), we have the exact sequence
        </p>
        <MD>{String.raw`0 \to \fm \otimes_k \overline{k} \to A \otimes_k \overline{k} \to k' \otimes_k \overline{k} \to 0.`}</MD>
        <p>
          Show that{' '}
          <M>{String.raw`\fm \otimes_k \overline{k} \subset A \otimes_k \overline{k}`}</M> is the
          ideal corresponding to the pullback of <M>{String.raw`p`}</M> to{' '}
          <M>{String.raw`\Spec A \otimes_k \overline{k}`}</M>. Verify that{' '}
          <M>{String.raw`(\fm \otimes_k \overline{k})^2 = \fm^2 \otimes_k \overline{k}`}</M>.
        </p>
        <p>
          (c) By tensoring the short exact sequence of <M>{String.raw`k`}</M>-vector spaces{' '}
          <M>{String.raw`0 \to \fm^2 \to \fm \to \fm/\fm^2 \to 0`}</M> with{' '}
          <M>{String.raw`\overline{k}`}</M>, show that
        </p>
        <MD>{String.raw`\sum_{i=1}^{d} \dim_{\overline{k}} T_{X_{\overline{k}}, p_i} = d \dim_{k'} T_{X,p}.`}</MD>
        <p>
          (d) Use Exercise 11.1.G(a) and the inequalities{' '}
          <M>{String.raw`\dim_{\overline{k}} T_{X_{\overline{k}},p_i} \geq \dim X_{\overline{k}}`}</M>{' '}
          and <M>{String.raw`\dim_{k'} T_{X,p} \geq \dim X`}</M> (Theorem 12.2.1) to conclude.
        </p>
      </Exercise>

      <Expand kind="widget" title="What base change to k̄ does to a closed point">
        <p>
          The trick of §12.2.16 is that a separable closed point of degree <M>{String.raw`d`}</M>
          {' '}breaks into exactly <M>{String.raw`d`}</M> honest{' '}
          <M>{String.raw`\overline{k}`}</M>-points, each carrying a copy of the same tangent-space
          data. Slide the degree and watch the fibre.
        </p>
        <BaseChangeSplitWidget />
      </Expand>

      <Remark num="12.2.17">
        <p>
          In fact, regularity at a single <M>{String.raw`p_i`}</M> is enough to conclude regularity
          at <M>{String.raw`p`}</M>. You can show this by following up on Exercise 12.2.O; first deal
          with the case when <M>{String.raw`k'/k`}</M> is{' '}
          <C id="galois-theory">Galois</C>, and obtain some transitive group action of{' '}
          <M>{String.raw`\operatorname{Gal}(k'/k)`}</M> on{' '}
          <M>{String.raw`\{p_1,\dots,p_d\}`}</M>. Another approach is given in Exercise 21.3.E.
        </p>
      </Remark>

      <Remark num="12.2.18">
        <p>
          In Exercise 21.3.D, we will use this to prove that a variety over a perfect field is smooth
          if and only if it is regular at all closed points (cf. the Smoothness-Regularity Comparison
          Theorem 12.2.10).
        </p>
      </Remark>
    </Section>
  )
}
