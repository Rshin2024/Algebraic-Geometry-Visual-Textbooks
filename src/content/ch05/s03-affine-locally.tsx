import { useState } from 'react'
import {
  M, MD, Section, Proposition, Lemma, Definition, Exercise, Caution, Proof,
  C, Expand, Fig, Cite, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout, Choice,
  Plot, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

const ellipse = (cx: number, cy: number, rx: number, ry: number) => ({
  x: (t: number) => cx + rx * Math.cos(t),
  y: (t: number) => cy + ry * Math.sin(t),
})

/** Figure 5.1, made operable: slide `p` and rebuild the two nested opens. */
function TwoChartsWidget() {
  const [px, setPx] = useState(0.1)
  const [step, setStep] = useState<'ab' | 'af' | 'bg' | 'done'>('ab')
  const A = ellipse(-0.75, 0, 2.15, 1.15)
  const B = ellipse(0.75, 0, 2.15, 1.15)
  const Af = ellipse(px * 0.6, 0, 1.05, 0.62)
  const Bg = ellipse(px * 0.8, 0, 0.55, 0.33)
  const showAf = step !== 'ab'
  const showBg = step === 'bg' || step === 'done'

  return (
    <WidgetFrame
      title="Nesting distinguished opens inside an overlap"
      onReset={() => { setPx(0.1); setStep('ab') }}
      caption={
        <>
          Step through the proof of Proposition 5.3.1. Given{' '}
          <M>{String.raw`p \in \Spec A \cap \Spec B`}</M> we first shrink inside{' '}
          <M>{String.raw`\Spec A`}</M> to a distinguished{' '}
          <M>{String.raw`\Spec A_f`}</M>, then shrink inside{' '}
          <M>{String.raw`\Spec B`}</M> to a distinguished{' '}
          <M>{String.raw`\Spec B_g`}</M> sitting inside it. The punchline is that this
          second one is <em>also</em> distinguished in <M>{String.raw`\Spec A`}</M>:
          it equals <M>{String.raw`\Spec A_{fg''}`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<>position of <M>{String.raw`p`}</M></>} value={px} onChange={setPx} min={-1.1} max={1.1} step={0.05} format={(v) => v.toFixed(2)} />
        <Choice
          label="step"
          value={step}
          onChange={setStep}
          options={[
            { value: 'ab', label: '1. two charts' },
            { value: 'af', label: '2. Spec A_f' },
            { value: 'bg', label: '3. Spec B_g' },
            { value: 'done', label: '4. = Spec A_fg″' },
          ]}
        />
      </Row>
      <Plot xDomain={[-3.2, 3.2]} yDomain={[-1.7, 1.9]} height={215}>
        <ParamCurve x={A.x} y={A.y} t0={0} t1={2 * Math.PI} stroke="#57534e" width={1.3} closed />
        <ParamCurve x={B.x} y={B.y} t0={0} t1={2 * Math.PI} stroke="#57534e" width={1.3} closed />
        {showAf && (
          <ParamCurve x={Af.x} y={Af.y} t0={0} t1={2 * Math.PI} stroke="#7c3aed" width={1.6} closed />
        )}
        {showBg && (
          <ParamCurve
            x={Bg.x} y={Bg.y} t0={0} t1={2 * Math.PI}
            stroke={step === 'done' ? '#059669' : '#be123c'} width={1.8} closed
          />
        )}
        <Dot x={px} y={0} r={4} fill="#1c1917" label="[p]" />
        <Note x={-2.85} y={0.85} fill="#44403c">Spec A</Note>
        <Note x={2.85} y={0.85} anchor="end" fill="#44403c">Spec B</Note>
        {showAf && <Note x={-0.05} y={0.72} anchor="middle" fill="#6d28d9">Spec A_f</Note>}
        {showBg && (
          <Note x={px * 0.8} y={-0.62} anchor="middle" fill={step === 'done' ? '#047857' : '#be123c'}>
            {step === 'done' ? 'Spec B_g = Spec A_{fg″}' : 'Spec B_g'}
          </Note>
        )}
        <Note x={-3.05} y={1.55} fill="#57534e">
          {step === 'ab'
            ? 'p lies in both charts; nothing is distinguished yet'
            : step === 'af'
              ? 'Spec A_f ⊆ Spec A ∩ Spec B is distinguished in Spec A'
              : step === 'bg'
                ? 'Spec B_g ⊆ Spec A_f is distinguished in Spec B'
                : 'g restricts to g′ ∈ A_f, and writing g′ = g″/f ⁿ gives Spec (A_f)_{g′} = Spec A_{fg″}'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The Affine Communication Lemma as a two-move machine. */
function CommunicationWidget() {
  const [k, setK] = useState(3)
  const [applied, setApplied] = useState(0)
  const pieces = Array.from({ length: k }, (_, i) => i)
  return (
    <WidgetFrame
      title="Affine Communication Lemma, one move at a time"
      onReset={() => { setK(3); setApplied(0) }}
      caption={
        <>
          Axiom (i) pushes <M>{String.raw`P`}</M> <em>down</em> from a chart in your
          cover to a distinguished open inside it; axiom (ii) pushes{' '}
          <M>{String.raw`P`}</M> <em>up</em> from finitely many distinguished opens
          that generate the unit ideal. Proposition 5.3.1 guarantees the pieces in the
          middle exist. Chain the two moves and any affine open at all inherits{' '}
          <M>{String.raw`P`}</M>.
        </>
      }
    >
      <Row>
        <Slider label="pieces covering Spec A" value={k} onChange={setK} min={1} max={6} />
        <Choice
          label="move"
          value={String(applied) as '0' | '1' | '2'}
          onChange={(v) => setApplied(Number(v))}
          options={[
            { value: '0', label: 'start' },
            { value: '1', label: 'apply (i)' },
            { value: '2', label: 'apply (ii)' },
          ]}
        />
        <Readout label="Spec A has P?" value={applied === 2 ? 'yes' : 'not yet'} />
      </Row>
      <Plot xDomain={[-0.4, 6.6]} yDomain={[-1.6, 2.2]} height={200}>
        <Seg from={[0, 1.5]} to={[6.2, 1.5]} stroke="#a8a29e" />
        <Note x={0} y={1.75} fill="#44403c">the cover: Spec A₁, Spec A₂, … all have P</Note>
        {pieces.map((i) => (
          <Dot key={`c${i}`} x={0.6 + i * 1.1} y={1.5} r={5} fill="#059669" />
        ))}
        {pieces.map((i) => (
          <g key={`g${i}`}>
            <Seg
              from={[0.6 + i * 1.1, 1.5]} to={[0.6 + i * 1.1, 0.2]}
              arrow dash="4 3"
              stroke={applied >= 1 ? '#059669' : '#d6d3d1'}
            />
            <Dot
              x={0.6 + i * 1.1} y={0} r={5}
              fill={applied >= 1 ? '#059669' : '#d6d3d1'}
            />
          </g>
        ))}
        <Note x={0} y={-0.45} fill="#44403c">
          Spec A_{'{g_j}'}: distinguished in some Spec A_i {applied >= 1 ? '— so they have P by (i)' : ''}
        </Note>
        <Seg
          from={[3.4, -0.75]} to={[3.4, -1.25]} arrow
          stroke={applied >= 2 ? '#7c3aed' : '#d6d3d1'}
        />
        <Note x={3.4} y={-1.5} anchor="middle" fill={applied >= 2 ? '#6d28d9' : '#a8a29e'}>
          {applied >= 2 ? 'Spec A has P, by (ii)' : '(ii) not applied yet'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

type FieldKey = 'C' | 'R' | 'Q' | 'F2'

/** Degrees of closed points of the affine line over different fields. */
function DegreeWidget() {
  const [key, setKey] = useState<FieldKey>('C')
  const table: Record<FieldKey, { name: string; pts: { p: string; d: number }[]; note: string }> = {
    C: {
      name: String.raw`\C`,
      pts: [{ p: 'x', d: 1 }, { p: 'x-1', d: 1 }, { p: 'x-i', d: 1 }, { p: 'x+3', d: 1 }],
      note: 'Algebraically closed: every irreducible polynomial is linear, so every closed point has degree 1.',
    },
    R: {
      name: String.raw`\R`,
      pts: [{ p: 'x', d: 1 }, { p: 'x-1', d: 1 }, { p: 'x^2+1', d: 2 }, { p: 'x^2+x+1', d: 2 }],
      note: 'Degrees 1 and 2 only. A degree-2 point is a conjugate pair of complex numbers glued into one point.',
    },
    Q: {
      name: String.raw`\Q`,
      pts: [{ p: 'x', d: 1 }, { p: 'x-2', d: 1 }, { p: 'x^2-2', d: 2 }, { p: 'x^3-2', d: 3 }, { p: 'x^5-x-1', d: 5 }],
      note: 'Every degree occurs: irreducible polynomials over Q come in all degrees.',
    },
    F2: {
      name: String.raw`\F_2`,
      pts: [{ p: 'x', d: 1 }, { p: 'x+1', d: 1 }, { p: 'x^2+x+1', d: 2 }, { p: 'x^3+x+1', d: 3 }],
      note: 'The residue field at a degree-d point is F_{2^d}.',
    },
  }
  const t = table[key]
  return (
    <WidgetFrame
      title="Degrees of closed points on the affine line"
      onReset={() => setKey('C')}
      caption={
        <>
          The degree of a closed point <M>{String.raw`[(p(t))]`}</M> of{' '}
          <M>{String.raw`\A^1_k`}</M> is <M>{String.raw`\deg p(t)`}</M>, i.e. the
          degree of the field extension <M>{String.raw`\kappa(p)/k`}</M>. Watch it
          collapse to 1 exactly when <M>{String.raw`k`}</M> is algebraically closed.
        </>
      }
    >
      <Row>
        <Choice
          label="k ="
          value={key}
          onChange={setKey}
          options={[
            { value: 'C', label: 'ℂ' },
            { value: 'R', label: 'ℝ' },
            { value: 'Q', label: 'ℚ' },
            { value: 'F2', label: '𝔽₂' },
          ]}
        />
        <Readout label="max degree shown" value={Math.max(...t.pts.map((q) => q.d))} />
      </Row>
      <div className="mt-2 rounded border border-stone-200 bg-white p-2 text-[13px]">
        <ul className="ml-4 list-disc space-y-0.5">
          {t.pts.map((q) => (
            <li key={q.p}>
              <M>{String.raw`[(${q.p})] \in \A^1_{${t.name}}`}</M>{' '}
              has degree {q.d}
            </li>
          ))}
        </ul>
        <p className="mt-1.5 text-[12.5px] text-stone-600">{t.note}</p>
      </div>
    </WidgetFrame>
  )
}

/** Noetherian / finite type, checked chart by chart. */
function FiniteTypeWidget() {
  const [ring, setRing] = useState<'poly' | 'quotient' | 'infpoly' | 'series'>('poly')
  const [quasicompact, setQuasicompact] = useState(true)
  const info = {
    poly: { tex: String.raw`\C[x_1, \ldots, x_n]`, noeth: true, ft: true },
    quotient: { tex: String.raw`\C[x_1, \ldots, x_n]/I`, noeth: true, ft: true },
    infpoly: { tex: String.raw`\C[x_1, x_2, \ldots]`, noeth: false, ft: false },
    series: { tex: String.raw`\C[[x]]`, noeth: true, ft: false },
  }[ring]
  return (
    <WidgetFrame
      title="Locally Q, and then Q"
      onReset={() => { setRing('poly'); setQuasicompact(true) }}
      caption={
        <>
          The pattern of Definition 5.3.4 is uniform: a property holds{' '}
          <em>locally</em> if some affine cover has it, and holds outright when the
          cover can also be taken finite. The Affine Communication Lemma is what makes
          “some cover” into “every cover”.
        </>
      }
    >
      <Row>
        <Choice
          label="charts are Spec of"
          value={ring}
          onChange={setRing}
          options={[
            { value: 'poly', label: 'ℂ[x₁,…,xₙ]' },
            { value: 'quotient', label: 'ℂ[x₁,…,xₙ]/I' },
            { value: 'infpoly', label: 'ℂ[x₁,x₂,…]' },
            { value: 'series', label: 'ℂ[[x]]' },
          ]}
        />
        <Toggle label="finitely many charts (quasicompact)" value={quasicompact} onChange={setQuasicompact} />
      </Row>
      <div className="mt-2 rounded border border-stone-200 bg-white p-2 text-[13px]">
        <p className="mb-1"><M>{String.raw`\Spec `}</M><M>{info.tex}</M></p>
        <Row>
          <Readout label="locally Noetherian" value={info.noeth ? 'yes' : 'no'} />
          <Readout label="Noetherian" value={info.noeth && quasicompact ? 'yes' : 'no'} />
          <Readout label="locally finite type /ℂ" value={info.ft ? 'yes' : 'no'} />
          <Readout label="finite type /ℂ" value={info.ft && quasicompact ? 'yes' : 'no'} />
        </Row>
        <p className="mt-1.5 text-[12.5px] text-stone-600">
          {ring === 'series'
            ? 'ℂ[[x]] is Noetherian but not a finitely generated ℂ-algebra — the two conditions really are different.'
            : ring === 'infpoly'
              ? 'Infinitely many variables: neither Noetherian nor finitely generated.'
              : 'A finitely generated algebra over a Noetherian ring is Noetherian, by the Hilbert Basis Theorem.'}
        </p>
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S53() {
  return (
    <Section num="5.3" title="Properties of schemes that can be checked “affine-locally”">
      <p>
        This section is intended to address something tricky in the definition of
        schemes. We have defined a scheme as a topological space with a{' '}
        <C id="sheaf-of-rings">sheaf of rings</C>, that can be covered by affine
        schemes. Hence we have all of the affine open sets in the cover, but we don’t
        know how to communicate between any two of them. Somewhat more explicitly, if I
        have an affine cover, and you have an affine cover, and we want to compare them,
        and I calculate something on my cover, there should be some way of us getting
        together, and figuring out how to translate my calculation over to your cover.
        The Affine Communication Lemma <Ref to="/ch05#n5.3.2">5.3.2</Ref> will provide a
        convenient machine for doing this.
      </p>

      <p>
        Thanks to this lemma, we can define a host of important properties of schemes.
        All of these are “affine-local”, in that they can be checked on any affine
        cover, i.e., a covering by open affine sets. (We state this more formally after
        the statement of the Affine Communication Lemma.) We like such properties
        because we can check them using any affine cover we like. If the scheme in
        question is quasicompact, then we need only check a finite number of affine open
        sets.
      </p>

      <Proposition num="5.3.1">
        <p>
          <em>
            Suppose <M>{String.raw`\Spec A`}</M> and <M>{String.raw`\Spec B`}</M> are
            affine open subschemes of a scheme <M>{String.raw`X`}</M>. Then{' '}
            <M>{String.raw`\Spec A \cap \Spec B`}</M> is the union of open sets that
            are simultaneously{' '}
            <C id="distinguished-open-set">distinguished open subschemes</C> of{' '}
            <M>{String.raw`\Spec A`}</M> and <M>{String.raw`\Spec B`}</M>.
          </em>
        </p>
      </Proposition>

      <Fig id="5.1" />

      <Expand kind="widget" title="Run the trick of Figure 5.1 yourself">
        <p>
          The figure records a two-step shrinking: first inside{' '}
          <M>{String.raw`\Spec A`}</M>, then inside <M>{String.raw`\Spec B`}</M>. What
          makes it work is that the second shrink can be re-read in{' '}
          <M>{String.raw`A`}</M>, because the function <M>{String.raw`g`}</M> used for
          it restricts to an element <M>{String.raw`g'`}</M> of{' '}
          <M>{String.raw`A_f`}</M>, and clearing its denominator turns it into an
          honest element of <M>{String.raw`A`}</M>.
        </p>
        <TwoChartsWidget />
      </Expand>

      <Proof>
        <p>
          (See Figure 5.1.) Given any point{' '}
          <M>{String.raw`p \in \Spec A \cap \Spec B`}</M>, we produce an open
          neighborhood of <M>{String.raw`p`}</M> in{' '}
          <M>{String.raw`\Spec A \cap \Spec B`}</M> that is simultaneously
          distinguished in both <M>{String.raw`\Spec A`}</M> and{' '}
          <M>{String.raw`\Spec B`}</M>. Let <M>{String.raw`\Spec A_f`}</M> be a
          distinguished open subset of <M>{String.raw`\Spec A`}</M> contained in{' '}
          <M>{String.raw`\Spec A \cap \Spec B`}</M> and containing{' '}
          <M>{String.raw`p`}</M>. Let <M>{String.raw`\Spec B_g`}</M> be a distinguished
          open subset of <M>{String.raw`\Spec B`}</M> contained in{' '}
          <M>{String.raw`\Spec A_f`}</M> and containing <M>{String.raw`p`}</M>. Then{' '}
          <M>{String.raw`g \in \Gamma(\Spec B, \sO_X)`}</M> restricts to an element{' '}
          <M>{String.raw`g' \in \Gamma(\Spec A_f, \sO_X) = A_f`}</M>. The points of{' '}
          <M>{String.raw`\Spec A_f`}</M> where <M>{String.raw`g`}</M> vanishes are
          precisely the points of <M>{String.raw`\Spec A_f`}</M> where{' '}
          <M>{String.raw`g'`}</M> vanishes, so
        </p>
        <MD>{String.raw`\begin{aligned}
\Spec B_g \;&=\; \Spec A_f \setminus \{ [\fp] \;:\; g' \in \fp \} \\
&=\; \Spec (A_f)_{g'} .
\end{aligned}`}</MD>
        <p>
          If <M>{String.raw`g' = g''/f^n`}</M> (<M>{String.raw`g'' \in A`}</M>) then{' '}
          <M>{String.raw`\Spec (A_f)_{g'} = \Spec A_{fg''}`}</M>, and we are done.
        </p>
      </Proof>

      <p>The following easy result will be crucial for us.</p>

      <Lemma num="5.3.2" title="Affine Communication Lemma">
        <p>
          <em>
            Let P be some property enjoyed by some affine open subsets of a scheme{' '}
            <M>{String.raw`X`}</M>, such that
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <em>
              (i) if an affine open subset{' '}
              <M>{String.raw`\Spec A \into X`}</M> has property P then for any{' '}
              <M>{String.raw`f \in A`}</M>, <M>{String.raw`\Spec A_f \into X`}</M> does
              too.
            </em>
          </li>
          <li>
            <em>
              (ii) if <M>{String.raw`(f_1, \ldots, f_n) = A`}</M>, and{' '}
              <M>{String.raw`\Spec A_{f_i} \into X`}</M> has P for all{' '}
              <M>{String.raw`i`}</M>, then so does{' '}
              <M>{String.raw`\Spec A \into X`}</M>.
            </em>
          </li>
        </ol>
        <p>
          <em>
            Suppose that <M>{String.raw`X = \cup_{i \in I} \Spec A_i`}</M> where{' '}
            <M>{String.raw`\Spec A_i`}</M> has property P. Then every affine open subset
            of <M>{String.raw`X`}</M> has P too.
          </em>
        </p>
      </Lemma>

      <p>
        We say such a property is <strong>affine-local</strong>: a property is{' '}
        <em>affine-local</em> if we can check it on any affine cover. (For example,
        reducedness is an affine-local property. Do you understand why?) Note that if{' '}
        <M>{String.raw`U`}</M> is an open subscheme of <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`U`}</M> inherits any affine-local property of{' '}
        <M>{String.raw`X`}</M>. Note also that any property that is stalk-local (a
        scheme has property P if and only if all its stalks have property Q) is
        necessarily affine-local (a scheme has property P if and only if all of its
        affine open sets have property R, where an affine scheme has property R if and
        only if all its stalks have property Q). But it is sometimes not so obvious what
        the right definition of Q is; see for example the discussion of normality in the
        next section.
      </p>

      <Proof>
        <p>
          Let <M>{String.raw`\Spec A`}</M> be an affine subscheme of{' '}
          <M>{String.raw`X`}</M>. Cover <M>{String.raw`\Spec A`}</M> with a finite
          number of distinguished open sets <M>{String.raw`\Spec A_{g_j}`}</M>, each of
          which is distinguished in some <M>{String.raw`\Spec A_i`}</M>. This is
          possible by Proposition <Ref to="/ch05#n5.3.1">5.3.1</Ref> and the
          quasicompactness of <M>{String.raw`\Spec A`}</M> (Exercise 3.6.G(a)). By (i),
          each <M>{String.raw`\Spec A_{g_j}`}</M> has P. By (ii),{' '}
          <M>{String.raw`\Spec A`}</M> has P.
        </p>
      </Proof>

      <Expand kind="widget" title="The two moves that make a property affine-local">
        <p>
          The lemma is a small machine with exactly two moving parts. Operate them in
          order below: (i) transports the property downward to distinguished opens, and
          (ii) reassembles it upward once the pieces generate the unit ideal.
        </p>
        <CommunicationWidget />
      </Expand>

      <p>
        By choosing property P appropriately, we define some important properties of
        schemes.
      </p>

      <Proposition num="5.3.3">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is a ring, and{' '}
            <M>{String.raw`(f_1, \ldots, f_n) = A`}</M>.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <em>
              (a) If <M>{String.raw`A`}</M> is a Noetherian ring, then so is{' '}
              <M>{String.raw`A_{f_i}`}</M>. If each <M>{String.raw`A_{f_i}`}</M> is
              Noetherian, then so is <M>{String.raw`A`}</M>.
            </em>
          </li>
          <li>
            <em>
              (b) Suppose <M>{String.raw`B`}</M> is a ring, and{' '}
              <M>{String.raw`A`}</M> is a{' '}
              <C id="algebra-over-a-ring"><M>{String.raw`B`}</M>-algebra</C>. (Hence{' '}
              <M>{String.raw`A_g`}</M> is a <M>{String.raw`B`}</M>-algebra for all{' '}
              <M>{String.raw`g \in A`}</M>.) If <M>{String.raw`A`}</M> is a finitely
              generated <M>{String.raw`B`}</M>-algebra, then so is{' '}
              <M>{String.raw`A_{f_i}`}</M>. If each <M>{String.raw`A_{f_i}`}</M> is a
              finitely generated <M>{String.raw`B`}</M>-algebra, then so is{' '}
              <M>{String.raw`A`}</M>.
            </em>
          </li>
        </ol>
      </Proposition>

      <p>
        We will prove these shortly (<Ref to="/ch05#n5.3.9">§5.3.9</Ref>). But let’s
        first motivate you to read the proof by giving some interesting definitions and
        results <em>assuming</em> Proposition 5.3.3 is true.
      </p>

      <Definition num="5.3.4" title="important">
        <p>
          Suppose <M>{String.raw`X`}</M> is a scheme. If <M>{String.raw`X`}</M> can be
          covered by affine open sets <M>{String.raw`\Spec A`}</M> where{' '}
          <M>{String.raw`A`}</M> is Noetherian, we say that <M>{String.raw`X`}</M> is a{' '}
          <strong>locally Noetherian scheme</strong>. If in addition{' '}
          <M>{String.raw`X`}</M> is quasicompact, or equivalently can be covered by
          finitely many such affine open sets, we say that <M>{String.raw`X`}</M> is a{' '}
          <strong>Noetherian scheme</strong>. (We will see a number of definitions of
          the form “if <M>{String.raw`X`}</M> has this property, we say that it is{' '}
          <em>locally</em> Q; if further <M>{String.raw`X`}</M> is quasicompact, we say
          that it is Q.”) By <Ref to="/ch05#n5.1.C">Exercise 5.1.C</Ref>, the underlying
          topological space of a Noetherian scheme is Noetherian. Hence by Exercise
          3.6.T, all open subsets of a Noetherian scheme are quasicompact.
        </p>
      </Definition>

      <Exercise num="5.3.A">
        <p>Show that locally Noetherian schemes are quasiseparated.</p>
      </Exercise>

      <Exercise num="5.3.B">
        <p>
          Show that a Noetherian scheme has a finite number of irreducible components.
          (Hint: Proposition 3.6.15.) Show that a Noetherian scheme has a finite number
          of connected components, each a finite union of irreducible components.
        </p>
      </Exercise>

      <Exercise num="5.3.C">
        <p>
          Show that a Noetherian scheme <M>{String.raw`X`}</M> is integral if and only
          if <M>{String.raw`X`}</M> is nonempty and connected and all stalks{' '}
          <M>{String.raw`\sO_{X,p}`}</M> are integral domains. Thus in “good
          situations”, integrality is the union of local (stalks are integral domains)
          and global (connected) conditions. Hint: Recall that integral = irreducible +
          reduced (<Ref to="/ch05#n5.2.F">Exercise 5.2.F</Ref>). If a scheme’s stalks
          are integral domains, then it is reduced (reducedness is a stalk-local
          condition, <Ref to="/ch05#n5.2.A">Exercise 5.2.A</Ref>). If a scheme{' '}
          <M>{String.raw`X`}</M> has underlying topological space that is Noetherian,
          then <M>{String.raw`X`}</M> has finitely many irreducible components (by the
          previous exercise); if two of them meet at a point <M>{String.raw`p`}</M>,
          then <M>{String.raw`\sO_{X,p}`}</M> is not an integral domain. (You can
          readily extend this from Noetherian schemes to locally Noetherian schemes, by
          showing that a connected scheme is irreducible if and only if it is nonempty
          and has a cover by open irreducible subsets. But some Noetherian hypotheses
          are necessary, see <Cite k="Stacks" at="tag 0568" />.
        </p>
      </Exercise>

      <Caution num="5.3.5" title="unimportant">
        <p>
          The ring of sections of a Noetherian scheme need not be Noetherian, see
          Exercise 19.11.H.
        </p>
      </Caution>

      <p id="n5.3.6">
        <strong>
          5.3.6. Schemes over a given field <M>{String.raw`k`}</M>, or more generally
          over a given ring <M>{String.raw`A`}</M> (<M>{String.raw`A`}</M>-schemes).
        </strong>{' '}
        You may be particularly interested in working over a particular{' '}
        <C id="field">field</C>, such as <M>{String.raw`\C`}</M> or{' '}
        <M>{String.raw`\Q`}</M>, or over a ring such as <M>{String.raw`\Z`}</M>.
        Motivated by this, we define the notion of{' '}
        <strong><M>{String.raw`A`}</M>-scheme</strong>, or{' '}
        <strong>scheme over <M>{String.raw`A`}</M></strong>, where{' '}
        <M>{String.raw`A`}</M> is a ring, as a scheme where all the rings of sections of
        the structure sheaf (over all open sets) are{' '}
        <M>{String.raw`A`}</M>-algebras, and all restriction maps are maps of{' '}
        <M>{String.raw`A`}</M>-algebras. (Like some earlier notions such as
        quasiseparatedness, this will later in Exercise 6.3.G be properly understood as
        a “relative notion”; it is the data of a{' '}
        <C id="morphism-of-schemes">morphism</C>{' '}
        <M>{String.raw`X \to \Spec A`}</M>.) Suppose now <M>{String.raw`X`}</M> is an{' '}
        <M>{String.raw`A`}</M>-scheme. If <M>{String.raw`X`}</M> can be covered by
        affine open sets <M>{String.raw`\Spec B_i`}</M> where each{' '}
        <M>{String.raw`B_i`}</M> is a <em>finitely generated</em>{' '}
        <M>{String.raw`A`}</M>-algebra, we say that <M>{String.raw`X`}</M> is{' '}
        <strong>locally of finite type over <M>{String.raw`A`}</M></strong>, or that it
        is a <strong>locally finite type <M>{String.raw`A`}</M>-scheme</strong>. (This
        is admittedly cumbersome terminology; it will make more sense later, once we
        know about morphisms in §7.3.12.) If furthermore <M>{String.raw`X`}</M> is
        quasicompact, <M>{String.raw`X`}</M> is{' '}
        <strong>(of) finite type over <M>{String.raw`A`}</M></strong>, or a{' '}
        <strong>finite type <M>{String.raw`A`}</M>-scheme</strong>. Note that a scheme
        locally of finite type over <M>{String.raw`k`}</M> or{' '}
        <M>{String.raw`\Z`}</M> (or indeed any Noetherian ring) is locally Noetherian,
        and similarly a scheme of finite type over any Noetherian ring is Noetherian. As
        our key “geometric” examples: (i){' '}
        <M>{String.raw`\Spec \C[x_1, \ldots, x_n]/I`}</M> is a finite type{' '}
        <M>{String.raw`\C`}</M>-scheme; and (ii) <M>{String.raw`\P^n_{\C}`}</M> is a
        finite type <M>{String.raw`\C`}</M>-scheme. (The field{' '}
        <M>{String.raw`\C`}</M> may be replaced by an arbitrary ring{' '}
        <M>{String.raw`A`}</M>.)
      </p>

      <Expand kind="widget" title="“Locally Q” versus “Q”, chart by chart">
        <p>
          Two independent dials produce all four notions in this paragraph: what the
          individual charts look like, and whether finitely many of them suffice. Turn
          each and read off the four verdicts.
        </p>
        <FiniteTypeWidget />
      </Expand>

      <Exercise num="5.3.D">
        <p>
          (a) (<em>quasiprojective implies finite type</em>) If <M>{String.raw`X`}</M>{' '}
          is a <C id="quasiprojective">quasiprojective</C> <M>{String.raw`A`}</M>-scheme
          (Definition 4.5.9), show that <M>{String.raw`X`}</M> is of finite type over{' '}
          <M>{String.raw`A`}</M>. If <M>{String.raw`A`}</M> is furthermore assumed to be
          Noetherian, show that <M>{String.raw`X`}</M> is a Noetherian scheme, and hence
          has a finite number of irreducible components.
        </p>
        <p>
          (b) Suppose <M>{String.raw`U`}</M> is an open subscheme of a projective{' '}
          <M>{String.raw`A`}</M>-scheme. Show that <M>{String.raw`U`}</M> is locally of
          finite type over <M>{String.raw`A`}</M>. If <M>{String.raw`A`}</M> is
          Noetherian, show that <M>{String.raw`U`}</M> is quasicompact, and hence
          quasiprojective over <M>{String.raw`A`}</M>, and hence by (a) of finite type
          over <M>{String.raw`A`}</M>. Show this need not be true if{' '}
          <M>{String.raw`A`}</M> is not Noetherian. Better: give an example of an open
          subscheme of a projective <M>{String.raw`A`}</M>-scheme that is not
          quasicompact, necessarily for some non-Noetherian <M>{String.raw`A`}</M>.
          (Hint: Silly example 4.5.11.)
        </p>
      </Exercise>

      <p id="n5.3.7">
        <strong>5.3.7. Varieties.</strong> We now make a connection to the classical
        language of varieties. An affine scheme that is reduced and of finite type over{' '}
        <M>{String.raw`k`}</M> is said to be an <strong>affine variety (over{' '}
        <M>{String.raw`k`}</M>)</strong>, or an{' '}
        <strong>affine <M>{String.raw`k`}</M>-variety</strong>. A reduced
        (quasi)projective <M>{String.raw`k`}</M>-scheme is a{' '}
        <strong>(quasi)projective variety (over <M>{String.raw`k`}</M>)</strong>, or a{' '}
        <strong>(quasi)projective <M>{String.raw`k`}</M>-variety</strong>. (Warning: in
        the literature, it is sometimes also assumed in the definition of variety that
        the scheme is irreducible, or that <M>{String.raw`k`}</M> is{' '}
        <C id="algebraically-closed-field">algebraically closed</C>.)
      </p>

      <Exercise num="5.3.E">
        <p>
          (a) Show that <M>{String.raw`\Spec k[x_1, \ldots, x_n]/I`}</M> is an affine{' '}
          <M>{String.raw`k`}</M>-variety if and only if{' '}
          <M>{String.raw`I \subset k[x_1, \ldots, x_n]`}</M> is a{' '}
          <C id="radical-ideal">radical ideal</C>.
        </p>
        <p>
          (b) Suppose <M>{String.raw`I \subset k[x_0, \ldots, x_n]`}</M> is a radical
          graded ideal. Show that <C id="proj"><M>{String.raw`\Proj k[x_0, \ldots, x_n]/I`}</M></C> is a
          projective <M>{String.raw`k`}</M>-variety. (Caution: The example of{' '}
          <M>{String.raw`I = (x_0^2, x_0x_1, \ldots, x_0x_n)`}</M> shows that{' '}
          <M>{String.raw`\Proj k[x_0, \ldots, x_n]/I`}</M> can be a projective{' '}
          <M>{String.raw`k`}</M>-variety without <M>{String.raw`I`}</M> being radical.)
        </p>
      </Exercise>

      <p>
        We will not define varieties in general until §10.1.7; we will need the notion
        of separatedness first, to exclude abominations like the line with the doubled
        origin (Example 4.4.5). But many of the statements we will make in this section
        about affine <M>{String.raw`k`}</M>-varieties will automatically apply more
        generally to <M>{String.raw`k`}</M>-varieties.
      </p>

      <Exercise num="5.3.F">
        <p>
          Show that a point of a locally finite type <M>{String.raw`k`}</M>-scheme is a
          closed point if and only if the <C id="residue-field">residue field</C> of the
          stalk of the structure sheaf at that point is a{' '}
          <C id="field-extension">finite extension</C> of{' '}
          <M>{String.raw`k`}</M>. Show that the closed points are dense on such a scheme
          (even though it needn’t be quasicompact, cf.{' '}
          <Ref to="/ch05#n5.1.E">Exercise 5.1.E</Ref>). Hint: §3.6.9. (Warning: closed
          points need not be dense even on quite reasonable schemes, see Exercise
          3.6.J(b).)
        </p>
      </Exercise>

      <Definition num="5.3.8">
        <p>
          The <strong>degree</strong> of a closed point <M>{String.raw`p`}</M> of a
          locally finite type <M>{String.raw`k`}</M>-scheme (e.g., a variety over{' '}
          <M>{String.raw`k`}</M>) is the degree of the field extension{' '}
          <M>{String.raw`\kappa(p)/k`}</M>. For example, in{' '}
          <M>{String.raw`\A^1_k = \Spec k[t]`}</M>, the point{' '}
          <M>{String.raw`[(p(t))]`}</M> (<M>{String.raw`p(t) \in k[t]`}</M> irreducible)
          is <M>{String.raw`\deg p(t)`}</M>. If <M>{String.raw`k`}</M> is algebraically
          closed, the degree of every closed point is 1.
        </p>
      </Definition>

      <Expand kind="widget" title="Closed points get bigger when the field gets smaller">
        <p>
          A closed point of a <M>{String.raw`k`}</M>-variety is not always “a point with
          coordinates in <M>{String.raw`k`}</M>”; it is a Galois orbit of such points,
          and its degree counts the orbit. Swap out the ground field and watch the
          degrees move.
        </p>
        <DegreeWidget />
      </Expand>

      <Exercise num="5.3.G" star={2} title="analytification of complex varieties">
        <p>
          (Warning: Any discussion of analytification will be only for readers who are
          familiar with the notion of <C id="complex-analytic-variety">complex analytic
          varieties</C>, or willing to develop
          it on their own in parallel with our development of schemes.) Suppose{' '}
          <M>{String.raw`X`}</M> is a reduced, finite type{' '}
          <M>{String.raw`\C`}</M>-scheme. Define the corresponding complex analytic
          prevariety <M>{String.raw`X^{an}`}</M>. (The definition of an analytic
          prevariety is the same as the definition of a variety without the{' '}
          <C id="hausdorff">Hausdorff</C> condition.) Caution: your definition should not
          depend on a choice of an affine cover of <M>{String.raw`X`}</M>. (Hint: First
          explain how to analytify reduced finite type affine{' '}
          <M>{String.raw`\C`}</M>-schemes. Then glue.) Give a bijection between the
          closed points of <M>{String.raw`X`}</M> and the points of{' '}
          <M>{String.raw`X^{an}`}</M>, using the weak Nullstellensatz 3.2.4. (In fact
          one may construct a continuous map of sets{' '}
          <M>{String.raw`X^{an} \to X`}</M> generalizing Exercise 3.2.I.) In Exercise
          6.3.N, we will see that analytification can be made into a{' '}
          <C id="functor">functor</C>. As mentioned there, two nonisomorphic complex
          varieties can have isomorphic analytifications, but not if they are compact.
        </p>
      </Exercise>

      <p id="n5.3.9">
        <strong>5.3.9. <em>Proof of Proposition 5.3.3.</em></strong> We divide each part
        into (i) and (ii) following the statement of the Affine Communication Lemma{' '}
        <Ref to="/ch05#n5.3.2">5.3.2</Ref>.
      </p>

      <p>
        <em>Proof of Proposition 5.3.3(a).</em> (i) If{' '}
        <M>{String.raw`I_1 \subsetneq I_2 \subsetneq I_3 \subsetneq \cdots`}</M> is a
        strictly increasing chain of <C id="ideal">ideals</C> of{' '}
        <M>{String.raw`A_f`}</M>, then we can verify that{' '}
        <M>{String.raw`J_1 \subsetneq J_2 \subsetneq J_3 \subsetneq \cdots`}</M> is a
        strictly increasing chain of ideals of <M>{String.raw`A`}</M>, where
      </p>
      <MD>{String.raw`J_j = \{ r \in A \;:\; r \in I_j \}`}</MD>
      <p>
        where <M>{String.raw`r \in I_j`}</M> means “the image of <M>{String.raw`r`}</M>{' '}
        in <M>{String.raw`A_f`}</M> lies in <M>{String.raw`I_j`}</M>”. (We think of this
        as <M>{String.raw`I_j \cap A`}</M>, except in general <M>{String.raw`A`}</M>{' '}
        needn’t inject into <M>{String.raw`A_{f_i}`}</M>.) Clearly{' '}
        <M>{String.raw`J_j`}</M> is an ideal of <M>{String.raw`A`}</M>. If{' '}
        <M>{String.raw`x/f^n \in I_{j+1} \setminus I_j`}</M> where{' '}
        <M>{String.raw`x \in A`}</M>, then <M>{String.raw`x \in J_{j+1}`}</M>, and{' '}
        <M>{String.raw`x \notin J_j`}</M> (or else{' '}
        <M>{String.raw`x(1/f)^n \in I_j`}</M> as well).
      </p>
      <p>
        (ii) Suppose{' '}
        <M>{String.raw`I_1 \subsetneq I_2 \subsetneq I_3 \subsetneq \cdots`}</M> is a
        strictly increasing chain of ideals of <M>{String.raw`A`}</M>. Then for each{' '}
        <M>{String.raw`1 \le i \le n`}</M>,
      </p>
      <MD>{String.raw`I_{i,1} \subset I_{i,2} \subset I_{i,3} \subset \cdots`}</MD>
      <p>
        is an increasing chain of ideals in <M>{String.raw`A_{f_i}`}</M>, where{' '}
        <M>{String.raw`I_{i,j} = I_j \tensor_A A_{f_i}`}</M>. It remains to show that
        for each <M>{String.raw`j`}</M>,{' '}
        <M>{String.raw`I_{i,j} \subsetneq I_{i,j+1}`}</M> for some{' '}
        <M>{String.raw`i`}</M>; the result will then follow.
      </p>

      <Exercise num="5.3.H">
        <p>
          Finish the proof of Proposition 5.3.3(a). (Hint:{' '}
          <M>{String.raw`A \into \prod A_{f_i}`}</M> by (4.1.3.1).)
        </p>
      </Exercise>

      <p>
        <em>Proof of Proposition 5.3.3(b).</em> Part (i) is clear: if{' '}
        <M>{String.raw`A`}</M> is generated over <M>{String.raw`B`}</M> by{' '}
        <M>{String.raw`r_1`}</M>, ..., <M>{String.raw`r_n`}</M>, then{' '}
        <M>{String.raw`A_f`}</M> is generated over <M>{String.raw`B`}</M> by{' '}
        <M>{String.raw`r_1`}</M>, ..., <M>{String.raw`r_n`}</M>,{' '}
        <M>{String.raw`1/f`}</M>.
      </p>
      <p>
        (ii) Here is the idea. As the <M>{String.raw`f_i`}</M> generate{' '}
        <M>{String.raw`A`}</M>, we can write{' '}
        <M>{String.raw`1 = \sum c_i f_i`}</M> for{' '}
        <M>{String.raw`c_i \in A`}</M>. We have generators of{' '}
        <M>{String.raw`A_{f_i}`}</M>: <M>{String.raw`r_{ij}/f_i^{k_j}`}</M>, where{' '}
        <M>{String.raw`r_{ij} \in A`}</M>. I claim that{' '}
        <M>{String.raw`\{f_i\}_i \cup \{c_i\} \cup \{r_{ij}\}_{ij}`}</M> generate{' '}
        <M>{String.raw`A`}</M> as a <M>{String.raw`B`}</M>-algebra. Here is why. Suppose
        you have any <M>{String.raw`r \in A`}</M>. Then in{' '}
        <M>{String.raw`A_{f_i}`}</M>, we can write <M>{String.raw`r`}</M> as some
        polynomial in the <M>{String.raw`r_{ij}`}</M>’s and{' '}
        <M>{String.raw`f_i`}</M>, divided by some huge power of{' '}
        <M>{String.raw`f_i`}</M>. So “in each <M>{String.raw`A_{f_i}`}</M>, we have
        described <M>{String.raw`r`}</M> in the desired way”, except for this annoying
        denominator. Now use a “partition of unity” type argument as in the proof of
        Theorem 4.1.2 to combine all of these into a single expression, killing the
        denominator. Show that the resulting expression you build still agrees with{' '}
        <M>{String.raw`r`}</M> in each of the <M>{String.raw`A_{f_i}`}</M>. Thus it is
        indeed <M>{String.raw`r`}</M> (by the identity axiom for the structure sheaf).
      </p>

      <Exercise num="5.3.I">
        <p>Make this argument precise.</p>
      </Exercise>

      <p>
        This concludes the proof of Proposition 5.3.3.{' '}
        <span className="float-right text-stone-400" aria-label="end of proof">□</span>
      </p>
    </Section>
  )
}
