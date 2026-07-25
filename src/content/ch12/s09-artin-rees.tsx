import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Definition, Proposition, Lemma, Corollary, Exercise, Proof, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, Plot, Axes, Curve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** An I-filtration, and what it means for it to be I-stable. */
function FiltrationWidget() {
  const [s, setS] = useState(2)
  const [adic, setAdic] = useState(true)
  const N = 8
  // sizes: a stylised "size" of M_n. For the I-adic filtration M_n = I^n M.
  const size = (n: number) => {
    if (adic) return Math.max(4, 200 * Math.pow(0.62, n))
    // an I-filtration that only I-stabilises from step s onwards
    return n <= s ? Math.max(4, 200 - n * 12) : Math.max(4, (200 - s * 12) * Math.pow(0.62, n - s))
  }
  return (
    <WidgetFrame
      title="I-filtrations and I-stable filtrations"
      onReset={() => { setS(2); setAdic(true) }}
      caption={
        <>
          A descending filtration <M>{String.raw`M = M_0 \supset M_1 \supset \cdots`}</M> is an{' '}
          <M>{String.raw`I`}</M>-filtration if{' '}
          <M>{String.raw`I^d M_n \subset M_{n+d}`}</M>, and <M>{String.raw`I`}</M>-stable if from
          some point <M>{String.raw`s`}</M> onwards multiplication by <M>{String.raw`I`}</M> is all
          that happens: <M>{String.raw`I^d M_s = M_{d+s}`}</M>. Proposition 12.9.2 says this is
          exactly the condition that <M>{String.raw`M_\bullet(I)`}</M> be a finitely generated{' '}
          <M>{String.raw`A_\bullet(I)`}</M>-module.
        </>
      }
    >
      <Row>
        <Toggle label="use the I-adic filtration Mₙ = Iⁿ M" value={adic} onChange={setAdic} />
        {!adic && <Slider label={<M>{String.raw`s`}</M>} value={s} onChange={setS} min={0} max={5} />}
        <Readout label="I-stable from" value={adic ? 'step 0' : `step ${s}`} />
      </Row>
      <div className="my-2 space-y-1">
        {Array.from({ length: N }, (_, n) => (
          <div key={n} className="flex items-center gap-2 text-[12px]">
            <span className="w-10 shrink-0 text-right font-mono text-stone-600">M{n}</span>
            <span
              className={`h-3 rounded ${!adic && n <= s ? 'bg-teal-500' : 'bg-violet-500'}`}
              style={{ width: `${size(n)}px` }}
            />
          </div>
        ))}
      </div>
      <p className="text-[12.5px] text-stone-600">
        Teal steps are “extra”, chosen by hand; from the purple steps on, the filtration is just
        repeated multiplication by <M>{String.raw`I`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Artin-Rees: intersecting a stable filtration with a submodule stays stable. */
function ArtinReesWidget() {
  const [n, setN] = useState(3)
  return (
    <WidgetFrame
      title="Cutting a stable filtration by a submodule"
      onReset={() => setN(3)}
      caption={
        <>
          The Artin-Rees Lemma 12.9.3 says that if{' '}
          <M>{String.raw`M_\bullet`}</M> is <M>{String.raw`I`}</M>-stable and{' '}
          <M>{String.raw`L \subset M`}</M>, then <M>{String.raw`L_n := L \cap M_n`}</M> is again{' '}
          <M>{String.raw`I`}</M>-stable. Note the warning after Corollary 12.9.4: it need{' '}
          <em>not</em> be true that <M>{String.raw`I^dL = L \cap I^dM`}</M> on the nose — only after
          shifting by some fixed <M>{String.raw`s`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={6} />
        <Readout label="Mₙ" value={`I^${n}M`} />
        <Readout label="Lₙ = L ∩ Mₙ" value={`L ∩ I^${n}M`} />
        <Readout label="claim" value="L₀ ⊃ L₁ ⊃ ⋯ is I-stable" />
      </Row>
      <Plot xDomain={[-0.4, 5.4]} yDomain={[-0.5, 3.2]} height={200}>
        <Seg from={[0, 2.5]} to={[5, 2.5]} stroke="#e7e5e4" width={22} />
        <Note x={-0.35} y={2.95}>M</Note>
        <Seg from={[0, 2.5]} to={[Math.max(0.15, 5 * Math.pow(0.62, n)), 2.5]} stroke="#7c3aed" width={22} />
        <Seg from={[0, 1]} to={[3, 1]} stroke="#e7e5e4" width={22} />
        <Note x={-0.35} y={1.45}>L</Note>
        <Seg from={[0, 1]} to={[Math.max(0.12, 3 * Math.pow(0.62, n)), 1]} stroke="#0d9488" width={22} />
        <Note x={-0.35} y={0.1}>the teal bar is L ∩ Mₙ</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** ∩ m^i = 0, and the C^∞ counterexample. */
function KrullIntersectionWidget() {
  const [noeth, setNoeth] = useState(true)
  const [j, setJ] = useState(4)
  return (
    <WidgetFrame
      title="⋂ⱼ Iʲ = 0, and why Noetherian is needed"
      onReset={() => { setNoeth(true); setJ(4) }}
      caption={
        <>
          In a Noetherian local ring, a function vanishing to all orders vanishes (Proposition 12.5.2,
          proved as Exercise 12.9.A(b)). Drop Noetherianness and the statement is false: the germ of{' '}
          <M>{String.raw`e^{-1/x^2}`}</M> at the origin lies in <M>{String.raw`\fm^j`}</M> for every{' '}
          <M>{String.raw`j`}</M>, yet is not zero on any neighbourhood.
        </>
      }
    >
      <Row>
        <Toggle label="ring is Noetherian" value={noeth} onChange={setNoeth} />
        <Slider label={<M>{String.raw`j`}</M>} value={j} onChange={setJ} min={1} max={10} />
        <Readout label="⋂ⱼ mʲ" value={noeth ? '0' : 'contains e^{−1/x²} ≠ 0'} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-0.15, 1.1]} height={200}>
        <Axes grid xLabel="x" yLabel="f" />
        <Curve f={(x) => (x === 0 ? 0 : Math.exp(-1 / (x * x)))} samples={800} stroke="#e11d48" />
        <Curve f={(x) => Math.pow(Math.abs(x), j)} samples={800} />
        <Note x={-1.9} y={0.95}>purple: |x|^{j} (a typical element of mʲ)</Note>
        <Note x={-1.9} y={0.8}>red: e^(−1/x²)</Note>
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        However far you push <M>{String.raw`j`}</M>, the red curve stays below the purple one near{' '}
        <M>{String.raw`0`}</M> — it is in every <M>{String.raw`\fm^j`}</M>.
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S129() {
  return (
    <Section num="12.9" title="⋆Filtered rings and modules, and the Artin-Rees Lemma">
      <p>
        We conclude Chapter 12 by discussing the Artin-Rees Lemma 12.9.3, which was used to prove
        Proposition 12.5.2. The Artin-Rees Lemma generalizes the intuition behind
        Proposition 12.5.2, that any function that is analytically zero at a point actually vanishes
        in an open neighborhood of that point (<Ref to="/ch12#s12.5">§12.5.3</Ref>). Because we will
        use it later (proving the Cohomology and Base Change Theorem 28.1.6), and because it is
        useful to recognize it in other contexts, we discuss it in some detail.
      </p>

      <Definition num="12.9.1">
        <p>
          Suppose <M>{String.raw`I`}</M> is an ideal of a ring <M>{String.raw`A`}</M>. A descending
          filtration of an <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>
        </p>
        <EqTag tag="12.9.1.1">{String.raw`M = M_0 \supset M_1 \supset M_2 \supset \cdots`}</EqTag>
        <p>
          is called an <strong><M>{String.raw`I`}</M>-filtration</strong> if{' '}
          <M>{String.raw`I^d M_n \subset M_{n+d}`}</M> for all{' '}
          <M>{String.raw`d, n \geq 0`}</M>. An example is the{' '}
          <strong><M>{String.raw`I`}</M>-adic filtration</strong> where{' '}
          <M>{String.raw`M_k = I^k M`}</M>. We say an <M>{String.raw`I`}</M>-filtration is{' '}
          <strong><M>{String.raw`I`}</M>-stable</strong> if for some <M>{String.raw`s`}</M> and all{' '}
          <M>{String.raw`d \geq 0`}</M>, <M>{String.raw`I^d M_s = M_{d+s}`}</M>. For example, the{' '}
          <M>{String.raw`I`}</M>-adic filtration is <M>{String.raw`I`}</M>-stable.
        </p>
        <p>
          Let <M>{String.raw`A_\bullet(I)`}</M> be the graded ring{' '}
          <M>{String.raw`\oplus_{n \geq 0} I^n`}</M>. This is called the{' '}
          <strong><C id="rees-algebra">Rees algebra</C></strong> of the ideal{' '}
          <M>{String.raw`I`}</M> in <M>{String.raw`A`}</M>, although we will not need this
          terminology. Define <M>{String.raw`M_\bullet(I) := \oplus M_n`}</M>. It is naturally a{' '}
          <em>graded</em> module over <M>{String.raw`A_\bullet(I)`}</M>.
        </p>
      </Definition>

      <Expand kind="widget" title="Stable versus merely admissible filtrations">
        <p>
          The distinction between an <M>{String.raw`I`}</M>-filtration and an{' '}
          <M>{String.raw`I`}</M>-stable one is the whole content of Proposition 12.9.2. Toggle
          between the <M>{String.raw`I`}</M>-adic filtration and one that only settles down at step{' '}
          <M>{String.raw`s`}</M>.
        </p>
        <FiltrationWidget />
      </Expand>

      <Proposition num="12.9.2">
        <p>
          If <M>{String.raw`A`}</M> is Noetherian, <M>{String.raw`M`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module, and <M>{String.raw`(12.9.1.1)`}</M> is an{' '}
          <M>{String.raw`I`}</M>-filtration, then <M>{String.raw`M_\bullet(I)`}</M> is a finitely
          generated <M>{String.raw`A_\bullet(I)`}</M>-module if and only if the filtration{' '}
          <M>{String.raw`(12.9.1.1)`}</M> is <M>{String.raw`I`}</M>-stable.
        </p>
      </Proposition>

      <Proof>
        <p>
          Note that <M>{String.raw`A_\bullet(I)`}</M> is Noetherian (by Exercise 4.5.D(b), as{' '}
          <M>{String.raw`A`}</M> is Noetherian, and <M>{String.raw`I`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module).
        </p>
        <p>
          Assume first that <M>{String.raw`M_\bullet(I)`}</M> is finitely generated over the
          Noetherian ring <M>{String.raw`A_\bullet(I)`}</M>, and hence Noetherian. Consider the
          increasing chain of <M>{String.raw`A_\bullet(I)`}</M>-submodules whose{' '}
          <M>{String.raw`k`}</M>th element <M>{String.raw`L_k`}</M> is
        </p>
        <MD>{String.raw`M \oplus M_1 \oplus M_2 \oplus \cdots \oplus M_k \oplus IM_k \oplus I^2M_k \oplus \cdots`}</MD>
        <p>
          (which agrees with <M>{String.raw`M_\bullet(I)`}</M> up until{' '}
          <M>{String.raw`M_k`}</M>, and then “<M>{String.raw`I`}</M>-stabilizes”). This chain must
          stabilize by Noetherianness. But{' '}
          <M>{String.raw`\cup L_k = M_\bullet(I)`}</M>, so for some{' '}
          <M>{String.raw`s \in \Z^{\geq 0}`}</M>, <M>{String.raw`L_s = M_\bullet(I)`}</M>, so{' '}
          <M>{String.raw`I^dM_s = M_{s+d}`}</M> for all <M>{String.raw`d \geq 0`}</M> —{' '}
          <M>{String.raw`(12.9.1.1)`}</M> is <M>{String.raw`I`}</M>-stable.
        </p>
        <p>
          For the other direction, assume that <M>{String.raw`M_{d+s} = I^dM_s`}</M> for a fixed{' '}
          <M>{String.raw`s`}</M> and all <M>{String.raw`d \geq 0`}</M>. Then{' '}
          <M>{String.raw`M_\bullet(I)`}</M> is generated over{' '}
          <M>{String.raw`A_\bullet(I)`}</M> by{' '}
          <M>{String.raw`M \oplus M_1 \oplus \cdots \oplus M_s`}</M>. But each{' '}
          <M>{String.raw`M_j`}</M> is finitely generated, so <M>{String.raw`M_\bullet(I)`}</M> is
          indeed a finitely generated <M>{String.raw`A_\bullet(I)`}</M>-module.
        </p>
      </Proof>

      <Lemma num="12.9.3" title="Artin-Rees Lemma">
        <p>
          Suppose <M>{String.raw`A`}</M> is a Noetherian ring, and{' '}
          <M>{String.raw`(12.9.1.1)`}</M> is an <M>{String.raw`I`}</M>-stable filtration of a finitely
          generated <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M>. Suppose that{' '}
          <M>{String.raw`L \subset M`}</M> is a submodule, and let{' '}
          <M>{String.raw`L_n := L \cap M_n`}</M>. Then
        </p>
        <MD>{String.raw`L = L_0 \supset L_1 \supset L_2 \supset \cdots`}</MD>
        <p>is an <M>{String.raw`I`}</M>-stable filtration of <M>{String.raw`L`}</M>.</p>
      </Lemma>

      <Proof>
        <p>
          Note that <M>{String.raw`L_\bullet`}</M> is an <M>{String.raw`I`}</M>-filtration, as{' '}
          <M>{String.raw`IL_n \subset IL \cap IM_n \subset L \cap M_{n+1} = L_{n+1}`}</M>. Also,{' '}
          <M>{String.raw`L_\bullet(I)`}</M> is an{' '}
          <M>{String.raw`A_\bullet(I)`}</M>-submodule of the finitely generated{' '}
          <M>{String.raw`A_\bullet(I)`}</M>-module <M>{String.raw`M_\bullet(I)`}</M>, and hence
          finitely generated by Exercise 3.6.X (as <M>{String.raw`A_\bullet(I)`}</M> is Noetherian,
          see the proof of Proposition 12.9.2).
        </p>
      </Proof>

      <Expand kind="widget" title="Intersect a filtration with a submodule">
        <p>
          Artin-Rees is the statement that the induced filtration on a submodule is not worse than
          the original — after a bounded delay. That bounded delay is the whole subtlety, and it is
          what the warning after Corollary 12.9.4 is about.
        </p>
        <ArtinReesWidget />
      </Expand>

      <p>An important special case is the following.</p>

      <Corollary num="12.9.4">
        <p>
          Suppose <M>{String.raw`I \subset A`}</M> is an ideal of a Noetherian ring, and{' '}
          <M>{String.raw`M`}</M> is a finitely generated <M>{String.raw`A`}</M>-module, and{' '}
          <M>{String.raw`L`}</M> is a submodule. Then for some integer <M>{String.raw`s`}</M>,{' '}
          <M>{String.raw`I^d(L \cap I^sM) = L \cap I^{d+s}M`}</M> for all{' '}
          <M>{String.raw`d \geq 0`}</M>.
        </p>
      </Corollary>

      <p>
        Warning: it need not be true that <M>{String.raw`I^dL = L \cap I^dM`}</M> for all{' '}
        <M>{String.raw`d`}</M>. (Can you think of a counterexample to this statement?)
      </p>

      <Proof>
        <p>
          Apply the Artin-Rees Lemma 12.9.3 to the filtration{' '}
          <M>{String.raw`M_n = I^nM`}</M>.
        </p>
      </Proof>

      <Exercise num="12.9.A" title="Krull Intersection Theorem">
        <p>
          (a) Suppose <M>{String.raw`I`}</M> is an ideal of a Noetherian ring{' '}
          <M>{String.raw`A`}</M>, and <M>{String.raw`M`}</M> is a finitely generated{' '}
          <M>{String.raw`A`}</M>-module. Show that there is some{' '}
          <M>{String.raw`a \equiv 1 \pmod I`}</M> such that{' '}
          <M>{String.raw`a \cap_{j=1}^{\infty} I^jM = 0`}</M>. Hint: Apply the Artin-Rees
          Lemma 12.9.3 with <M>{String.raw`L = \cap_{j=1}^{\infty} I^jM`}</M> and{' '}
          <M>{String.raw`M_n = I^nM`}</M>. Show that <M>{String.raw`L = IL`}</M>, and apply the first
          version of Nakayama (Lemma 7.2.8).
        </p>
        <p>
          (b) Show that if <M>{String.raw`A`}</M> is a Noetherian integral domain or a Noetherian
          local ring, and <M>{String.raw`I`}</M> is a proper ideal, then{' '}
          <M>{String.raw`\cap_{j=1}^{\infty} I^j = 0`}</M>. In particular, you will have proved
          Proposition 12.5.2: if <M>{String.raw`(A,\fm)`}</M> is a Noetherian local ring, then{' '}
          <M>{String.raw`\cap_i \fm^i = 0`}</M>.
        </p>
      </Exercise>

      <Exercise num="12.9.B">
        <p>
          Make the following precise, and prove it (thereby justifying the intuition in{' '}
          <Ref to="/ch12#s12.5">§12.5.3</Ref>): if <M>{String.raw`X`}</M> is a locally Noetherian
          scheme, and <M>{String.raw`f`}</M> is a function on <M>{String.raw`X`}</M> that is
          analytically zero at a point <M>{String.raw`p \in X`}</M>, then <M>{String.raw`f`}</M>{' '}
          vanishes in a (Zariski) open neighborhood of <M>{String.raw`p`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Vanishing to all orders">
        <p>
          The Krull Intersection Theorem is the algebraic form of “analytically zero implies zero”.
          The classical counterexample shows that the Noetherian hypothesis is doing real work, not
          bookkeeping.
        </p>
        <KrullIntersectionWidget />
      </Expand>
    </Section>
  )
}
