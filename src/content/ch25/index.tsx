import { useState } from 'react'
import {
  M, C, Expand, Ref, Cite,
  WidgetFrame, Row, Choice, Readout, Diagram,
} from '@/ui'

import S2501 from './s01-some-motivation'
import S2502 from './s02-characterizations'
import S2503 from './s03-generic-smoothness'

/** The "natural triplet" the chapter's opening promises, laid out side by side. */
function TripletWidget() {
  const [k, setK] = useState('smooth')
  const rows: Record<string, {
    lfp: string; flat: string; omega: string; dg: string; lift: string; note: string
  }> = {
    smooth: {
      lfp: 'locally of finite presentation',
      flat: 'flat, of relative dimension n',
      omega: 'Ω_π locally free of rank n',
      dg: 'submersion — “locally on the source a smooth fibration”',
      lift: 'lifts exist (surjective)',
      note: 'Theorem 25.2.2 gives four equivalent ways to say this; §25.1.5 is the one that looks like the other two rows.',
    },
    etale: {
      lfp: 'locally of finite presentation',
      flat: 'flat',
      omega: 'Ω_π = 0',
      dg: 'local isomorphism',
      lift: 'lifts exist and are unique (bijective)',
      note: 'Étale is exactly smooth of relative dimension 0, i.e. smooth and unramified at once (Exercise 25.2.C).',
    },
    unramified: {
      lfp: 'locally of finite type',
      flat: '— no flatness hypothesis at all',
      omega: 'Ω_π = 0',
      dg: 'immersion',
      lift: 'lifts are unique if they exist (injective)',
      note: 'Because flatness is not required, very weird things are unramified — e.g. an infinite disjoint union of points over A¹. Such is life.',
    },
  }
  const r = rows[k]
  return (
    <WidgetFrame
      title="Smooth, étale, unramified"
      onReset={() => setK('smooth')}
      caption={
        <>
          The last row of each column is the <Cite k="Gr-EGA" /> formulation of{' '}
          <M>{String.raw`\S25.2.6`}</M>: <em>surjective</em>, <em>bijective</em>,{' '}
          <em>injective</em> on lifts across a nilpotent thickening. Written that way the three
          notions are visibly one family — which is the point the chapter&rsquo;s opening paragraph
          is making.
        </>
      }
    >
      <Row>
        <Choice
          value={k}
          onChange={setK}
          options={[
            { value: 'smooth', label: 'smooth' },
            { value: 'etale', label: 'étale' },
            { value: 'unramified', label: 'unramified' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="(i)" value={r.lfp} />
        <Readout label="(ii)" value={r.flat} />
        <Readout label="(iii)" value={r.omega} />
      </Row>
      <Row>
        <Readout label="differential geometry" value={r.dg} />
        <Readout label="lifting criterion" value={r.lift} />
      </Row>
      <Diagram
        cell={[130, 70]}
        nodes={[
          { id: 'e', at: [1, 0], label: 'étale' },
          { id: 's', at: [0, 1], label: 'smooth' },
          { id: 'u', at: [2, 1], label: 'unramified' },
        ]}
        arrows={[
          { from: 'e', to: 's' },
          { from: 'e', to: 'u' },
        ]}
      />
      <p className="mt-1 text-[13px] text-stone-700">{r.note}</p>
    </WidgetFrame>
  )
}

export default function Chapter25() {
  return (
    <>
      <p>
        We have defined <C id="smooth-morphism">smooth</C> and{' '}
        <C id="etale-morphism">étale morphisms</C> earlier (
        <Ref to="/ch12#n12.6.2">Definition 12.6.2</Ref>), but we are now in a position to understand
        them much better. We will see that the notion of{' '}
        <C id="unramified-morphism">unramified morphism</C> (
        <Ref to="/ch21#s21.6">§21.6</Ref>) is a natural companion to them.
      </p>

      <p>
        Our three algebro-geometric definitions won&rsquo;t be so obviously a natural triplet, but we
        will discuss the definitions given in <Cite k="Gr-EGA" /> (
        <Ref to="/ch25#s25.2">§25.2.6</Ref>), and in this context the three types of morphisms look
        very similar. (We briefly mention other approaches and definitions in{' '}
        <Ref to="/ch25#s25.2">§25.2.7</Ref>.)
      </p>

      <Expand kind="widget" title="The triplet, before you meet it">
        <p>
          It is worth having the three columns in front of you from the start, because the whole
          chapter is an argument that they belong together. Read across a row and you get one
          definition; read down a column and you see what changes between them — really only the
          word <em>flat</em> and the rank of <M>{String.raw`\Omega_\pi`}</M>.
        </p>
        <TripletWidget />
      </Expand>

      <S2501 />
      <S2502 />
      <S2503 />
    </>
  )
}
