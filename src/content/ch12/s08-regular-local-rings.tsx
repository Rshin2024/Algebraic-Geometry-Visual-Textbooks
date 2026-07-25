import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Theorem, Exercise, Remark, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Stepper, Readout, Plot, Axes, Dot, Seg, Note, NumberLine,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Regularity may be checked at closed points (given Fact 12.8.2). */
function ClosedPointsSufficeWidget() {
  const [checked, setChecked] = useState(false)
  return (
    <WidgetFrame
      title="Checking regularity at closed points only"
      onReset={() => setChecked(false)}
      caption={
        <>
          Fact 12.8.2 says regularity is inherited by localization at a prime. Since every point of a
          scheme specialises to a closed point (Exercise 5.1.E), checking the closed points is
          enough: the generic and intermediate points are localizations of those. Exercise 12.8.A
          does the dimension 1 case by hand.
        </>
      }
    >
      <Row>
        <Toggle label="assume Fact 12.8.2 and check the closed points" value={checked} onChange={setChecked} />
        <Readout label="closed points" value={checked ? 'checked — regular' : 'not yet checked'} />
        <Readout label="non-closed points" value={checked ? 'regular, for free' : 'unknown'} />
      </Row>
      <NumberLine
        label={<>Spec A</>}
        generic={<>generic point</>}
        points={[
          { at: 0.14, label: 'closed', kind: checked ? 'closed' : 'fuzzy' },
          { at: 0.36, label: 'closed', kind: checked ? 'closed' : 'fuzzy' },
          { at: 0.58, label: 'closed', kind: checked ? 'closed' : 'fuzzy' },
          { at: 0.8, label: 'closed', kind: checked ? 'closed' : 'fuzzy' },
          { at: 0.95, label: '(0)', kind: 'generic' },
        ]}
      />
    </WidgetFrame>
  )
}

/** The cascade of good properties, and where factoriality outruns regularity. */
function GoodPropertiesWidget() {
  const [n, setN] = useState(5)
  const factorial = n >= 5
  return (
    <WidgetFrame
      title="regular ⟹ factorial ⟹ normal — and the converse fails"
      onReset={() => setN(5)}
      caption={
        <>
          By the Auslander-Buchsbaum Theorem (Fact 12.8.5) regular local rings are unique
          factorization domains, hence integrally closed. The converse fails: for{' '}
          <M>{String.raw`A = k[x_1,\dots,x_n]/(x_1^2+\cdots+x_n^2)`}</M> with{' '}
          <M>{String.raw`n \geq 5`}</M>, the local ring{' '}
          <M>{String.raw`A_{(x_1,\dots,x_n)}`}</M> is a unique factorization domain but is visibly
          singular at the origin (Remark 12.8.6).
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={8} />
        <Readout label="A" value={`k[x₁,…,x_${n}]/(x₁² + ⋯ + x_${n}²)`} />
        <Readout label="regular at the origin?" value="no" />
        <Readout label="factorial?" value={factorial ? 'yes (n ≥ 5)' : 'no'} />
      </Row>
      <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px]">
        <span className="rounded bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800">regular</span>
        <span className="text-stone-400">⟹</span>
        <span className={`rounded px-2 py-0.5 font-medium ${factorial ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600'}`}>factorial</span>
        <span className="text-stone-400">⟹</span>
        <span className="rounded bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800">normal</span>
        <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-800">Cohen-Macaulay</span>
      </div>
      {factorial && (
        <p className="mt-2 rounded bg-rose-50 px-2 py-1 text-[12.5px] text-rose-800">
          With n = {n}: factorial but not regular — the first implication cannot be reversed.
        </p>
      )}
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S128() {
  return (
    <Section num="12.8" title="⋆More sophisticated facts about regular local rings">
      <p>
        Regular local rings have essentially every good property you could want, but some of them
        require hard work. We now discuss a few fancier facts that may help you sleep well at night.
      </p>

      <p><RunIn>12.8.1. Localizations of regular local rings are regular local rings.</RunIn></p>

      <p>
        <RunIn>12.8.2. Fact</RunIn>(<Cite k="E" at="Cor. 19.14" />,{' '}
        <Cite k="Mat2" at="Thm. 19.3" />). — <em>If <M>{String.raw`(A,\fm)`}</M> is a regular local
        ring, then any localization of <M>{String.raw`A`}</M> at a prime is also a regular local
        ring.</em>
      </p>

      <p>
        (We will not need this, and hence will not prove it.) This major theorem was an open problem
        in commutative algebra for a long time until settled by Serre and Auslander-Buchsbaum using
        homological methods.
      </p>
      <p>
        Hence to check if <M>{String.raw`\Spec A`}</M> is regular (<M>{String.raw`A`}</M>{' '}
        Noetherian), it suffices to check at closed points (at maximal ideals). Assuming Fact 12.8.2
        (and using Exercise 5.1.E), you can check regularity of a Noetherian scheme by checking at
        closed points.
      </p>
      <p>We will prove two important cases of Fact 12.8.2. The first you can do right now.</p>

      <Exercise num="12.8.A">
        <p>
          Suppose <M>{String.raw`X`}</M> is a Noetherian dimension <M>{String.raw`1`}</M> scheme that
          is regular at its closed points. Show that <M>{String.raw`X`}</M> is{' '}
          <C id="reduced-scheme">reduced</C>. Hence show (without invoking Fact 12.8.2) that{' '}
          <M>{String.raw`X`}</M> is regular.
        </p>
      </Exercise>

      <Expand kind="widget" title="Why closed points are enough">
        <p>
          The content of Fact 12.8.2 is a permission slip: it lets you forget the non-closed points
          entirely. Toggle the assumption and watch the rest of the spectrum light up.
        </p>
        <ClosedPointsSufficeWidget />
      </Expand>

      <p>
        The second important case will be proved in <Ref to="/ch21#s21.3">§21.3.12</Ref>:
      </p>

      <Theorem num="12.8.3">
        <p>
          If <M>{String.raw`X`}</M> is a finite type scheme over a perfect field{' '}
          <M>{String.raw`k`}</M> that is regular at its closed points, then <M>{String.raw`X`}</M> is
          regular.
        </p>
      </Theorem>

      <p>
        More generally, Exercise 21.3.G will show that Fact 12.8.2 holds if <M>{String.raw`A`}</M> is
        the localization of a finite type algebra over a perfect field.
      </p>

      <Exercise num="12.8.B" title="generalizing Exercise 12.3.E">
        <p>
          Suppose <M>{String.raw`k`}</M> is an algebraically closed field of characteristic{' '}
          <M>{String.raw`0`}</M>. Assuming Theorem 12.8.3, show that there exists a regular
          hypersurface of every positive degree <M>{String.raw`d`}</M> in{' '}
          <M>{String.raw`\P^n`}</M>. (As in Exercise 12.3.E, feel free to weaken the hypotheses.)
        </p>
      </Exercise>

      <p>
        <RunIn>
          12.8.4. Regular local rings are unique factorization domains, integrally closed, and
          Cohen-Macaulay.
        </RunIn>
      </p>

      <p>
        <RunIn>12.8.5. Fact (Auslander-Buchsbaum Theorem).</RunIn> — <em>Regular local rings are
        unique factorization domains.</em>
      </p>

      <p>
        (This is a hard theorem, so we will not prove it, and will therefore not use it. For a proof,
        see <Cite k="E" at="Thm. 19.19" />, <Cite k="Mat2" at="Thm. 20.3" /> or{' '}
        <Cite k="Gr-EGA" at="IV₄.21.11.1" />, or <Cite k="Mu7" at="§III.7" /> in the special case of
        varieties.) Thus regular schemes are factorial, and hence normal by Exercise 5.4.F.
      </p>

      <Remark num="12.8.6" title="Factoriality is weaker than regularity">
        <p>
          The implication “regular implies factorial” is strict. Here is an example showing this.
          Suppose <M>{String.raw`k`}</M> is an algebraically closed field of characteristic not{' '}
          <M>{String.raw`2`}</M>. Let{' '}
          <M>{String.raw`A = k[x_1,\dots,x_n]/(x_1^2 + \cdots + x_n^2)`}</M> (cf. Exercise 5.4.I).
          Note that <M>{String.raw`\Spec A`}</M> is clearly singular at the origin. In
          Exercise 14.2.V, we will show that <M>{String.raw`A`}</M> is a unique factorization domain
          when <M>{String.raw`n \geq 5`}</M>, so <M>{String.raw`\Spec A`}</M> is factorial. In
          particular, <M>{String.raw`A_{(x_1,\dots,x_n)}`}</M> is a Noetherian local ring that is a
          unique factorization domain, but not regular. (More generally, it is a consequence of
          Grothendieck’s proof of a conjecture of P. Samuel that a Noetherian local ring that is a
          complete intersection — in particular a hypersurface — that is factorial in codimension at
          most <M>{String.raw`3`}</M> must be factorial, <Cite k="SGA2" at="Exp. XI, Cor. 3.14" />.
          For a shorter and somewhat more elementary proof, see <Cite k="CL" />.)
        </p>
      </Remark>

      <Expand kind="widget" title="Where the implications stop being reversible">
        <p>
          Regularity is the strongest condition in the chain and gives all the others for free. The
          quadric cone in <M>{String.raw`n \geq 5`}</M> variables is the standard demonstration that
          nothing can be run backwards.
        </p>
        <GoodPropertiesWidget />
      </Expand>

      <p>
        <RunIn>12.8.7. Regular local rings are integrally closed.</RunIn> The Auslander-Buchsbaum
        Theorem (Fact 12.8.5) implies that regular local rings are integrally closed (by
        Exercise 5.4.F). We will prove this (without appealing to Fact 12.8.5) in the most important
        geometric cases in <Ref to="/ch26#s26.3">§26.3.5</Ref>.
      </p>

      <p>
        <RunIn>12.8.8. Regular local rings are Cohen-Macaulay.</RunIn> In{' '}
        <Ref to="/ch26#s26.2">§26.2.5</Ref>, we will show that regular local rings are{' '}
        <C id="cohen-macaulay">Cohen-Macaulay</C> (a notion defined in Chapter 26).
      </p>
    </Section>
  )
}
