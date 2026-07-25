import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Definition, Proposition, Proof, RunIn, Cite,
  WidgetFrame, Row, Choice, Toggle, Readout,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The three finiteness conditions, and how they collapse over a Noetherian ring. */
function FinitenessWidget() {
  const [noeth, setNoeth] = useState(true)
  const [example, setExample] = useState<'A' | 'quot' | 'ideal' | 'inf'>('A')

  const info = {
    A: { name: 'A itself', fg: true, fp: true, coh: true, why: 'A → A is a presentation with no relations' },
    quot: { name: 'A/I for I finitely generated', fg: true, fp: true, coh: true, why: 'one generator, finitely many relations' },
    ideal: {
      name: 'A/I for I not finitely generated', fg: true, fp: false, coh: false,
      why: 'needs a non-Noetherian A: the kernel of A → A/I is I, which is not finitely generated',
    },
    inf: { name: '⊕_{i≥1} A', fg: false, fp: false, coh: false, why: 'no finite generating set at all' },
  }[example]

  const available = noeth ? example !== 'ideal' : true
  const fg = available ? info.fg : true
  const fp = noeth ? fg : info.fp
  const coh = noeth ? fg : info.coh

  return (
    <WidgetFrame
      title="Finitely generated, finitely presented, coherent"
      onReset={() => { setNoeth(true); setExample('A') }}
      caption={
        <>
          Coherence always implies finite presentation implies finite generation. Over a Noetherian ring the three
          collapse into one (Proposition 13.6.2), which is why almost everybody can afford to forget the
          difference; switch Noetherian off and the third example separates them.
        </>
      }
    >
      <Row>
        <Toggle label="A is Noetherian" value={noeth} onChange={setNoeth} />
        <Choice
          value={example}
          onChange={setExample}
          options={[
            { value: 'A', label: 'A' },
            { value: 'quot', label: 'A/I, I f.g.' },
            { value: 'ideal', label: 'A/I, I not f.g.' },
            { value: 'inf', label: '⊕A' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="module" value={info.name} />
      </Row>
      <Row>
        <Readout label="finitely generated" value={fg ? 'yes' : 'no'} />
        <Readout label="finitely presented" value={fp ? 'yes' : 'no'} />
        <Readout label="coherent" value={coh ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {noeth && example === 'ideal'
          ? 'over a Noetherian ring every ideal is finitely generated, so this example does not exist'
          : info.why}
      </p>
    </WidgetFrame>
  )
}

/** Kernel of an arbitrary map from a free module — condition (ii) of coherence. */
function CoherenceConditionWidget() {
  const [p, setP] = useState<'1' | '2' | '3'>('2')
  const [surj, setSurj] = useState(false)
  return (
    <WidgetFrame
      title="Condition (ii): every map from a free module, not just the surjections"
      onReset={() => { setP('2'); setSurj(false) }}
      caption={
        <>
          What makes coherence stronger than finite presentation is the quantifier: <em>every</em> map{' '}
          <M>{String.raw`A^{\oplus p} \to M`}</M> must have finitely generated kernel, surjective or not. Exercise
          13.6.A shows that for finitely presented modules the surjective case is automatic, so coherence adds
          exactly the non-surjective maps.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`p`}</M>}
          value={p}
          onChange={setP}
          options={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]}
        />
        <Toggle label="restrict to surjections" value={surj} onChange={setSurj} />
      </Row>
      <Row>
        <Readout label="maps tested" value={surj ? 'A^⊕p ↠ M only' : `all A^⊕${p} → M`} />
        <Readout label="condition checked" value={surj ? 'finitely presented (Exercise 13.6.A)' : 'coherent (§13.6.1)'} />
        <Readout label="strength" value={surj ? 'weaker' : 'stronger'} />
      </Row>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S06() {
  return (
    <Section num="13.6" title="Finite type and coherent sheaves">
      <p>
        Here are three natural finiteness conditions on an <M>{String.raw`A`}</M>-module{' '}
        <M>{String.raw`M`}</M>. In the case when <M>{String.raw`A`}</M> is a Noetherian ring, which is the case
        that almost all of you will ever care about, they are all the same.
      </p>
      <p>
        The first is the most naive: a module could be <strong><C id="finitely-generated-module">finitely
        generated</C></strong>. In other words, there is a surjection{' '}
        <M>{String.raw`A^{\oplus p} \to M \to 0`}</M>.
      </p>
      <p>
        The second is reasonable too. It could be <C id="finitely-presented-module">finitely presented</C> — it
        could have a finite number of generators with a finite number of relations: there exists a{' '}
        <strong>finite presentation</strong>, i.e., an exact sequence
      </p>
      <MD>{String.raw`A^{\oplus q} \to A^{\oplus p} \to M \to 0.`}</MD>

      <Exercise num="13.6.A" title="“finitely presented implies always finitely presented”">
        <p>
          Suppose <M>{String.raw`M`}</M> is a finitely presented <M>{String.raw`A`}</M>-module, and{' '}
          <M>{String.raw`\phi\colon A^{\oplus p'} \to M`}</M> is any surjection. Show that{' '}
          <M>{String.raw`\ker \phi`}</M> is finitely generated. Hint: Write <M>{String.raw`M`}</M> as the quotient
          of <M>{String.raw`A^{\oplus p}`}</M> by a finitely generated module <M>{String.raw`K`}</M>. Figure out
          how to map the short exact sequence{' '}
          <M>{String.raw`0 \to K \to A^{\oplus p} \to M \to 0`}</M> to the exact sequence{' '}
          <M>{String.raw`0 \to \ker \phi \to A^{\oplus p'} \to M \to 0`}</M>, and use the{' '}
          <C id="snake-lemma">Snake Lemma</C> (Example 1.7.5).
        </p>
      </Exercise>

      <p>
        <RunIn>13.6.1.</RunIn>
        The third notion is frankly a bit surprising. We say that an <M>{String.raw`A`}</M>-module{' '}
        <M>{String.raw`M`}</M> is <strong><C id="coherent-module">coherent</C></strong> if (i) it is finitely
        generated, and (ii) whenever we have a map <M>{String.raw`A^{\oplus p} \to M`}</M> (not necessarily
        surjective!), the kernel is finitely generated.
      </p>

      <Expand kind="widget" title="Where the extra strength of coherence hides">
        <p>
          Coherence looks like finite presentation with the quantifier moved. Finite presentation says{' '}
          <em>there exists</em> a surjection from a free module with finitely generated kernel; coherence says{' '}
          <em>every</em> map from a free module has finitely generated kernel. Flip the switch and see which
          condition you are checking.
        </p>
        <CoherenceConditionWidget />
      </Expand>

      <Proposition num="13.6.2">
        <p>If <M>{String.raw`A`}</M> is Noetherian, then these three definitions are the same.</p>
      </Proposition>

      <Proof>
        <p>
          Clearly coherent implies finitely presented, which in turn implies finitely generated. So suppose{' '}
          <M>{String.raw`M`}</M> is finitely generated. Take any{' '}
          <M>{String.raw`A^{\oplus p} \stackrel{\alpha}{\longrightarrow} M`}</M>. Then{' '}
          <M>{String.raw`\ker \alpha`}</M> is a submodule of a finitely generated module over{' '}
          <M>{String.raw`A`}</M>, and is thus finitely generated by Exercise 3.6.X. Thus <M>{String.raw`M`}</M> is
          coherent.
        </p>
      </Proof>

      <p>Hence most people can think of these three notions as the same thing.</p>

      <Expand kind="widget" title="Watch the three conditions collapse over a Noetherian ring">
        <p>
          Proposition 13.6.2 is the reason the distinction is invisible in practice. The single gear is Exercise
          3.6.X: over a Noetherian ring, submodules of finitely generated modules are finitely generated. Take that
          away and the three conditions come apart.
        </p>
        <FinitenessWidget />
      </Expand>

      <Proposition num="13.6.3">
        <p>
          The coherent <M>{String.raw`A`}</M>-modules form an abelian subcategory of the category of{' '}
          <M>{String.raw`A`}</M>-modules.
        </p>
      </Proposition>

      <p>
        The proof in general is given in §13.8 in a series of short exercises. You should try them only if you are
        particularly curious.
      </p>

      <div className="my-3 border-l border-stone-200 pl-4">
        <p className="mb-1 italic text-stone-600">Proof if <M>{String.raw`A`}</M> is Noetherian.</p>
        <div className="space-y-2">
          <p>
            Recall from our discussion at the start of §13.4 that we must check three things:
          </p>
          <ul className="ml-6 list-outside space-y-1">
            <li>(i) The 0-module is coherent.</li>
            <li>(ii) The category of coherent modules is closed under finite sums.</li>
            <li>(iii) The category of coherent modules is closed under kernels and cokernels.</li>
          </ul>
          <p>
            The first two are clear. For (iii), suppose that <M>{String.raw`f\colon M \to N`}</M> is a map of
            finitely generated modules. Then <M>{String.raw`\coker f`}</M> is finitely generated (it is the image
            of <M>{String.raw`N`}</M>), and <M>{String.raw`\ker f`}</M> is too (it is a submodule of a finitely
            generated module over a Noetherian ring, Exercise 3.6.X).
          </p>
        </div>
        <p className="mt-1 text-right text-stone-400" aria-label="end of proof">□</p>
      </div>

      <Exercise num="13.6.B" star={1} title="easy exercise, only important for non-Noetherian people">
        <p>
          Show <M>{String.raw`A`}</M> is coherent as an <M>{String.raw`A`}</M>-module if and only if the notion of
          finitely presented agrees with the notion of coherent.
        </p>
      </Exercise>

      <Exercise num="13.6.C">
        <p>
          If <M>{String.raw`f \in A`}</M>, show that if <M>{String.raw`M`}</M> is a finitely generated (resp.
          finitely presented, coherent) <M>{String.raw`A`}</M>-module, then <M>{String.raw`M_f`}</M> is a finitely
          generated (resp. finitely presented, coherent) <M>{String.raw`A_f`}</M>-module. (The “coherent” case is
          the tricky one.)
        </p>
      </Exercise>

      <Exercise num="13.6.D">
        <p>
          If <M>{String.raw`(f_1, \ldots, f_n) = A`}</M>, and <M>{String.raw`M_{f_i}`}</M> is a finitely generated
          (resp. finitely presented, coherent) <M>{String.raw`A_{f_i}`}</M>-module for all <M>{String.raw`i`}</M>,
          then <M>{String.raw`M`}</M> is a finitely generated (resp. finitely presented, coherent){' '}
          <M>{String.raw`A`}</M>-module. Hint for the finitely presented case: Exercise 13.6.A.
        </p>
      </Exercise>

      <Definition num="13.6.4">
        <p>
          A quasicoherent sheaf <M>{String.raw`\sF`}</M> is <strong>finite type</strong> (resp.{' '}
          <strong>finitely presented</strong>, <strong>coherent</strong>) if for every affine open{' '}
          <M>{String.raw`\Spec A`}</M>, <M>{String.raw`\Gamma(\Spec A, \sF)`}</M> is a finitely generated (resp.
          finitely presented, coherent) <M>{String.raw`A`}</M>-module. Note that coherent sheaves are always finite
          type, and that on a locally Noetherian scheme, all three notions are the same (by Proposition 13.6.2).
          Proposition 13.6.3 implies that the coherent sheaves on <M>{String.raw`X`}</M> form an abelian category,
          which we denote <M>{String.raw`\mathit{Coh}_X`}</M>.
        </p>
      </Definition>

      <p>
        Thanks to the Affine Communication Lemma 5.3.2, and the two previous exercises 13.6.C and 13.6.D, it
        suffices to check “finite typeness” (resp. finite presentation, coherence) on the open sets in a single
        affine cover. Notice that finite rank locally free sheaves are always finite type, and if{' '}
        <M>{String.raw`\sO_X`}</M> is coherent, finite rank locally free sheaves on <M>{String.raw`X`}</M> are
        coherent. (If <M>{String.raw`\sO_X`}</M> is not coherent, then coherence is a pretty useless notion on{' '}
        <M>{String.raw`X`}</M>.)
      </p>

      <p>
        <span className="font-semibold text-stone-900">13.6.5.</span>{' '}
        <em>Associated points of coherent sheaves.</em>{' '}
        Our discussion of <C id="associated-point">associated points</C> in §5.5 immediately implies a notion of
        associated point for a coherent sheaf on a locally Noetherian scheme, with all the good properties
        described in §5.5. (The affine case was done there, and the only obstacle to generalizing them to coherent
        sheaves was that we didn’t know what coherent sheaves were.) The phrase <strong>associated point of a
        locally Noetherian scheme</strong> <M>{String.raw`X`}</M> (without explicit mention of a coherent sheaf)
        means “associated point of <M>{String.raw`\sO_X`}</M>”, and similarly for{' '}
        <C id="embedded-point">embedded points</C>.
      </p>

      <p>
        <span className="font-semibold text-stone-900">13.6.6.</span> <em>Why coherence?</em>{' '}
        Proposition 13.6.3 is a good motivation for the definition of coherence: it gives a small (in a
        non-technical sense) abelian category in which we can think about vector bundles.
      </p>
      <p>
        There are two sorts of people who should care about the details of this definition, rather than living in a
        Noetherian world where coherent means finite type. Complex geometers should care. They consider
        complex-analytic spaces with the classical topology. One can define the notion of coherent{' '}
        <M>{String.raw`\sO_X`}</M>-module in a way analogous to this (see <Cite k="Se1" at="Def. 2" />). Then{' '}
        <C id="oka-theorem">Oka’s Theorem</C> states that the structure sheaf of <M>{String.raw`\C^n`}</M> (hence
        of any complex manifold) is coherent, and this is very hard (see <Cite k="GR" at="§2.5" /> or{' '}
        <Cite k="Rem" at="§7.2" />).
      </p>
      <p>
        The second sort of people who should care are the sort of arithmetic people who may need to work with
        non-Noetherian rings, see §3.6.21, or work in non-archimedean analytic geometry.
      </p>
      <p>
        Warning: it is not uncommon in the later literature to incorrectly define coherent as finitely generated.
        Please only use the correct definition, as the wrong definition causes confusion. Besides doing this for
        the reason of honesty, it will also help you see what hypotheses are actually necessary to prove things.
        And that always helps you remember what the proofs are — and hence why things are true.
      </p>
    </Section>
  )
}
