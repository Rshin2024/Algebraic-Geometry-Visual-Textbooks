import { useState } from 'react'
import {
  M, C, Expand, Ref,
  WidgetFrame, Row, Choice, Readout,
  Plot, Curve, Dot, Seg, Note,
} from '@/ui'

import Section21 from './s01-motivating-example'
import Section22 from './s02-definition-of-sheaf-and-presheaf'
import Section23 from './s03-morphisms-of-presheaves-and-sheaves'
import Section24 from './s04-stalks-and-sheafification'
import Section25 from './s05-sheaf-on-a-base'
import Section26 from './s06-abelian-categories'
import Section27 from './s07-the-inverse-image-sheaf'

/**
 * The three handles on a sheaf named in the chapter's opening list, drawn side
 * by side so the reader can see they are three views of one object.
 */
function ThreeViewsWidget() {
  const [view, setView] = useState('opens')

  return (
    <WidgetFrame
      title="Three ways of getting a hold of a sheaf"
      onReset={() => setView('opens')}
      caption={
        <>
          The same sheaf on the same space, seen three ways. Over{' '}
          <em>open sets</em> you record a whole set of sections at a time. Over{' '}
          <em>stalks</em> you record a germ at each point and ask which families of germs
          fit together. Over a <em>base</em> you record data only on the distinguished
          opens and let compatibility rebuild the rest. Each chapter section below installs
          one of these views.
        </>
      }
    >
      <Row>
        <Choice
          label="view"
          value={view}
          onChange={setView}
          options={[
            { value: 'opens', label: 'open sets (§2.2)' },
            { value: 'stalks', label: 'stalks (§2.4.1)' },
            { value: 'base', label: 'a base (§2.5)' },
          ]}
        />
        <Readout
          label="what is recorded"
          value={view === 'opens' ? 'F(U) for every open U' : view === 'stalks' ? 'F_p for every point p' : 'F(B) for basic opens B'}
        />
      </Row>
      <Plot xDomain={[-0.4, 6.4]} yDomain={[-1.3, 2.4]} height={200}>
        <Seg from={[-0.2, -0.9]} to={[6.2, -0.9]} stroke="#44403c" width={1.6} />
        <Note x={6.1} y={-1.2} anchor="end" fill="#57534e">X</Note>

        {view === 'opens' && (
          <>
            <Seg from={[0.3, -0.9]} to={[3.4, -0.9]} stroke="#7c3aed" width={5} />
            <Seg from={[2.6, -0.55]} to={[5.9, -0.55]} stroke="#0f766e" width={5} />
            <Curve f={(x) => (x >= 0.3 && x <= 3.4 ? 0.9 + 0.4 * Math.sin(2 * x) : NaN)} stroke="#7c3aed" width={2.5} />
            <Curve f={(x) => (x >= 2.6 && x <= 5.9 ? 1.6 + 0.3 * Math.cos(1.6 * x) : NaN)} stroke="#0f766e" width={2.5} />
            <Note x={-0.3} y={2.2} fill="#57534e">a set of sections over each open</Note>
          </>
        )}

        {view === 'stalks' && (
          <>
            {[0.6, 1.4, 2.2, 3.0, 3.8, 4.6, 5.4].map((x) => (
              <Seg key={x} from={[x, -0.9]} to={[x, 1.9]} stroke="#e7e5e4" />
            ))}
            {[0.6, 1.4, 2.2, 3.0, 3.8, 4.6, 5.4].map((x) => (
              <Dot key={`d${x}`} x={x} y={0.9 + 0.4 * Math.sin(2 * x)} r={4.5} fill="#7c3aed" />
            ))}
            {[0.6, 1.4, 2.2, 3.0, 3.8, 4.6, 5.4].map((x) => (
              <Dot key={`b${x}`} x={x} y={-0.9} r={3} />
            ))}
            <Note x={-0.3} y={2.2} fill="#57534e">a germ at each point, plus a compatibility rule</Note>
          </>
        )}

        {view === 'base' && (
          <>
            {[[0.4, 1.9], [1.5, 3.0], [2.6, 4.1], [3.7, 5.2], [4.8, 6.0]].map(([lo, hi], i) => (
              <Seg key={i} from={[lo, -0.9 + i * 0.28]} to={[hi, -0.9 + i * 0.28]} stroke="#a78bfa" width={3} />
            ))}
            <Note x={-0.3} y={2.2} fill="#57534e">data only on the basic opens</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

export default function Chapter2() {
  return (
    <>
      <p>
        It is perhaps surprising that geometric spaces are often best understood in terms
        of (nice) functions on them. For example, a{' '}
        <C id="differentiable-manifold">differentiable manifold</C> that is a subset of{' '}
        <M>{String.raw`\R^n`}</M> can be studied in terms of its differentiable functions.
        Because “geometric spaces” can have few (everywhere-defined) functions, a more
        precise version of this insight is that the structure of the space can be well
        understood by considering all functions on all{' '}
        <C id="open-set">open subsets</C> of the space. This information is encoded in
        something called a <C id="sheaf">sheaf</C>. Sheaves were introduced by Leray in the
        1940’s, and Serre introduced them to algebraic geometry. (The reason for the name
        will be somewhat explained in Remark 2.4.4.) We will define sheaves and describe
        useful facts about them. We will begin with a motivating example to convince you
        that the notion is not so foreign.
      </p>

      <p>
        One reason sheaves are slippery to work with is that they keep track of a huge
        amount of information, and there are some subtle local-to-global issues. There are
        also three different ways of getting a hold of them:
      </p>

      <ul className="ml-5 list-disc space-y-1">
        <li>
          in terms of open sets (the definition <Ref to="/ch02#s2.2">§2.2</Ref>) —
          intuitive but in some ways the least helpful;
        </li>
        <li>
          in terms of <C id="stalk">stalks</C> (see <Ref to="/ch02#s2.4">§2.4.1</Ref>); and
        </li>
        <li>
          in terms of a <C id="base-of-a-topology">base of a topology</C> (
          <Ref to="/ch02#s2.5">§2.5</Ref>).
        </li>
      </ul>

      <p>
        (Some people strongly prefer the{' '}
        <C id="espace-etale">espace étalé</C> interpretation, §2.2.11, as well.) Knowing
        which to use requires experience, so it is essential to do a number of exercises on
        different aspects of sheaves in order to truly understand the concept.
      </p>

      <Expand kind="widget" title="The same sheaf, held three ways">
        <ThreeViewsWidget />
      </Expand>

      <Section21 />
      <Section22 />
      <Section23 />
      <Section24 />
      <Section25 />
      <Section26 />
      <Section27 />
    </>
  )
}
