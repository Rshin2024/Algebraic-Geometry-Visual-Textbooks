import { useState } from 'react'
import {
  Section, M, C, Expand, Ref,
  WidgetFrame, Row, Choice, Readout, Diagram, Toggle,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The dependency skeleton of the chapter, as Vakil lays it out in §29.1. */
function ChapterMapWidget() {
  const [sec, setSec] = useState('29.2')
  const [hard, setHard] = useState(false)
  const blurb: Record<string, string> = {
    '29.2': 'algebraic preliminaries: completion, and Theorem 29.2.6 on exactness and flatness',
    '29.3': 'completions used to (finally) define nodes, cusps, tacnodes, …',
    '29.4': 'the main technical result: the Theorem on Formal Functions 29.4.2',
    '29.5': 'Zariski’s Connectedness Lemma 29.5.1 and the Stein Factorization Theorem 29.5.3',
    '29.6': 'Grothendieck’s form of Zariski’s Main Theorem 29.6.1 — relies on §29.5',
    '29.7': 'Castelnuovo’s Criterion for contracting (−1)-curves — also uses §29.5',
    '29.8': 'the proof of the Theorem on Formal Functions itself',
  }
  const difficult = ['29.2', '29.8']
  return (
    <WidgetFrame
      title="The moving parts of Chapter 29"
      onReset={() => { setSec('29.2'); setHard(false) }}
      caption={
        <>
          Vakil says the many small sections “tend not to be as hard at they look, with the
          exception of the proof of the Theorem on Formal Functions itself, and possibly
          Theorem 29.2.6”. Switch on the highlight to see exactly which two sections he means.
          Note that §29.4 is <em>stated</em> early and <em>proved</em> only at the very end.
        </>
      }
    >
      <Row>
        <Choice
          value={sec}
          onChange={setSec}
          options={Object.keys(blurb).map((k) => ({ value: k, label: k }))}
        />
        <Toggle label="highlight the hard parts" value={hard} onChange={setHard} />
      </Row>
      <Row>
        <Readout label="section" value={sec} />
        <Readout
          label="difficulty"
          value={hard ? (difficult.includes(sec) ? 'the hard part' : 'not as hard as it looks') : '—'}
        />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">{blurb[sec]}</p>
      <Diagram
        cell={[96, 70]}
        nodes={[
          { id: 'a', at: [0, 0], label: '29.2' },
          { id: 'b', at: [1, 0], label: '29.3' },
          { id: 'c', at: [2, 0], label: '29.4' },
          { id: 'd', at: [3, 0], label: '29.8' },
          { id: 'e', at: [2, 1], label: '29.5' },
          { id: 'f', at: [1, 1], label: '29.6' },
          { id: 'g', at: [3, 1], label: '29.7' },
        ]}
        arrows={[
          { from: 'a', to: 'b' },
          { from: 'a', to: 'd', dash: true },
          { from: 'c', to: 'e' },
          { from: 'c', to: 'd', dash: true },
          { from: 'e', to: 'f' },
          { from: 'e', to: 'g' },
        ]}
      />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S291() {
  return (
    <Section num="29.1" title="Introduction">
      <p>
        Power series are a central tool in analytic geometry. Their analog in algebraic geometry,{' '}
        <C id="completion">completion</C>, is similarly useful. We will only touch on some aspects
        of the subject.
      </p>
      <p>
        In <Ref to="/ch29#s29.2">§29.2</Ref>, we deal with some algebraic preliminaries. In{' '}
        <Ref to="/ch29#s29.3">§29.3</Ref>, we use completions to (finally) give a definition of
        various <C id="singularity">singularities</C>, such as <C id="node">nodes</C>. (We won’t use
        these definitions in what follows.) In <Ref to="/ch29#s29.4">§29.4</Ref>, we state the main
        technical result of the chapter, the Theorem on Formal Functions 29.4.2. The subsequent
        three sections give applications. In <Ref to="/ch29#s29.5">§29.5</Ref>, we prove Zariski’s
        Connectedness Lemma 29.5.1 and the Stein Factorization Theorem 29.5.3. In{' '}
        <Ref to="/ch29#s29.6">§29.6</Ref>, we prove a commonly used version of (Grothendieck’s
        version of) Zariski’s Main Theorem 29.6.1; we rely on <Ref to="/ch29#s29.5">§29.5</Ref>. In{' '}
        <Ref to="/ch29#s29.7">§29.7</Ref>, we prove Castelnuovo’s Criterion for contracting{' '}
        <M>{String.raw`(-1)`}</M>-curves, which we used in Chapter 27. The proof of Castelnuovo’s
        Criterion also uses <Ref to="/ch29#s29.5">§29.5</Ref>. Finally, in{' '}
        <Ref to="/ch29#s29.8">§29.8</Ref>, we prove the Theorem on Formal Functions 29.4.2.
      </p>
      <p>
        There are deliberately many small sections in this chapter, so you can see that they tend not
        to be as hard at they look, with the exception of the proof of the Theorem on Formal
        Functions itself, and possibly Theorem 29.2.6 relating completion to exactness and flatness.
      </p>

      <Expand kind="widget" title="A map of the chapter">
        <p>
          This chapter is one long lever: a single technical theorem (29.4.2) is stated in the
          middle, three geometric consequences are extracted from it, and only then is it proved.
          Turn the dial to see which section does what, and which arrows are logical dependences.
        </p>
        <ChapterMapWidget />
      </Expand>
    </Section>
  )
}
