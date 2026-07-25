import { useState } from 'react'
import {
  M, C, Expand, Ref,
  WidgetFrame, Row, Choice, Readout, Diagram,
} from '@/ui'

import S121 from './s01-zariski-tangent-space'
import S122 from './s02-regularity-and-smoothness'
import S123 from './s03-examples'
import S124 from './s04-bertini'
import S125 from './s05-discrete-valuation-rings'
import S126 from './s06-smooth-and-etale-morphisms'
import S127 from './s07-valuative-criteria'
import S128 from './s08-regular-local-rings'
import S129 from './s09-artin-rees'

/** A map of the chapter's moving parts, as described in the opening paragraphs. */
function ChapterMapWidget() {
  const [sec, setSec] = useState('12.1')
  const blurb: Record<string, string> = {
    '12.1': 'the Zariski tangent space is motivated and defined',
    '12.2': 'regularity and smoothness over a field — the central topics',
    '12.3': 'a number of important examples, mostly as exercises',
    '12.4': 'Bertini’s Theorem, a fundamental classical result',
    '12.5': 'many characterizations of discrete valuation rings',
    '12.6': 'smooth morphisms, and in particular étale morphisms',
    '12.7': 'valuative criteria for separatedness and properness (less central)',
    '12.8': 'more sophisticated facts about regular local rings (less central)',
    '12.9': 'the Artin-Rees Lemma, invoked back in §12.5 (less central)',
  }
  const central = ['12.1', '12.2', '12.3', '12.4', '12.5', '12.6']
  return (
    <WidgetFrame
      title="The moving parts of Chapter 12"
      onReset={() => setSec('12.1')}
      caption={
        <>
          <M>{String.raw`\S12.1`}</M>–<M>{String.raw`\S12.6`}</M> are the important ones; the last
          three sections are less central. Note the loop: <M>{String.raw`\S12.5`}</M> uses a result
          proved only in <M>{String.raw`\S12.9`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={sec}
          onChange={setSec}
          options={Object.keys(blurb).map((k) => ({ value: k, label: k }))}
        />
      </Row>
      <Row>
        <Readout label="section" value={sec} />
        <Readout label="status" value={central.includes(sec) ? 'central' : 'less central'} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">{blurb[sec]}</p>
      <Diagram
        cell={[92, 66]}
        nodes={[
          { id: 'a', at: [0, 0], label: '12.1' },
          { id: 'b', at: [1, 0], label: '12.2' },
          { id: 'c', at: [2, 0], label: '12.3' },
          { id: 'd', at: [3, 0], label: '12.4' },
          { id: 'e', at: [1, 1], label: '12.5' },
          { id: 'f', at: [2, 1], label: '12.6' },
          { id: 'g', at: [3, 1], label: '12.7' },
          { id: 'h', at: [0, 1], label: '12.9' },
        ]}
        arrows={[
          { from: 'a', to: 'b' },
          { from: 'b', to: 'c' },
          { from: 'c', to: 'd' },
          { from: 'b', to: 'e' },
          { from: 'e', to: 'f' },
          { from: 'e', to: 'g' },
          { from: 'h', to: 'e', dash: true },
        ]}
      />
    </WidgetFrame>
  )
}

export default function Chapter12() {
  return (
    <>
      <p>
        One natural notion we expect to see for geometric spaces is the notion of when an object is
        “smooth”. In algebraic geometry, this notion, called <em>regularity</em>, is easy to define
        (Definition 12.2.3) but a bit subtle in practice. This will lead us to a different related
        notion of when <em>a variety is smooth</em> (Definition 12.2.6).
      </p>
      <p>
        This chapter has many moving parts, of which <Ref to="/ch12#s12.1">§12.1</Ref>–12.6 are the
        important ones. In <Ref to="/ch12#s12.1">§12.1</Ref>, the{' '}
        <em><C id="zariski-tangent-space">Zariski tangent space</C></em> is motivated and defined. In{' '}
        <Ref to="/ch12#s12.2">§12.2</Ref>, we define <em>regularity</em> and{' '}
        <em>smoothness over a field</em>, the central topics of this chapter, and discuss some of
        their important properties. In <Ref to="/ch12#s12.3">§12.3</Ref>, we give a number of
        important examples, mostly in the form of exercises. In{' '}
        <Ref to="/ch12#s12.4">§12.4</Ref>, we discuss <em>Bertini’s Theorem</em>, a fundamental
        classical result. In <Ref to="/ch12#s12.5">§12.5</Ref>, we give many characterizations of{' '}
        <em><C id="discrete-valuation-ring">discrete valuation rings</C></em>, which play a central
        role in algebraic geometry. Having seen clues that “smoothness” is a “relative” notion rather
        than an “absolute” one, in <Ref to="/ch12#s12.6">§12.6</Ref> we define{' '}
        <em><C id="smooth-morphism">smooth morphisms</C></em> (and in particular,{' '}
        <em><C id="etale-morphism">étale morphisms</C></em>), and give some of their properties. (We
        will revisit this definition in <Ref to="/ch21#s21.3">§21.3.1</Ref>, once we know more.)
      </p>
      <p>
        The remaining sections are less central. In <Ref to="/ch12#s12.7">§12.7</Ref>, we discuss the
        valuative criteria for separatedness and properness. In{' '}
        <Ref to="/ch12#s12.8">§12.8</Ref>, we mention some more sophisticated facts about regular
        local rings. In <Ref to="/ch12#s12.9">§12.9</Ref>, we prove the{' '}
        <C id="artin-rees-lemma">Artin-Rees Lemma</C>, because it will have been invoked in{' '}
        <Ref to="/ch12#s12.5">§12.5</Ref> (and will be used later as well).
      </p>

      <Expand kind="widget" title="A map of the chapter">
        <p>
          Vakil is unusually explicit about the shape of this chapter, so it is worth having the
          dependency picture in front of you before you start.
        </p>
        <ChapterMapWidget />
      </Expand>

      <S121 />
      <S122 />
      <S123 />
      <S124 />
      <S125 />
      <S126 />
      <S127 />
      <S128 />
      <S129 />
    </>
  )
}
