import { useState } from 'react'
import {
  M, C, Expand,
  WidgetFrame, Row, Slider, Choice, Toggle, Readout,
  Plot, ParamCurve, Seg, Note,
} from '@/ui'

import S01 from './s01-vector-bundles-and-locally-free-sheaves'
import S02 from './s02-quasicoherent-sheaves'
import S03 from './s03-distinguished-affine-base'
import S04 from './s04-abelian-category'
import S05 from './s05-module-like-constructions'
import S06 from './s06-finite-type-and-coherent-sheaves'
import S07 from './s07-pleasant-properties'
import S08 from './s08-coherent-modules-over-non-noetherian-rings'

/**
 * The two motivating bundles of the chapter opening: the tangent bundle of a
 * circle (trivial) and the Möbius line bundle (not).
 */
function MotivatingBundlesWidget() {
  const [which, setWhich] = useState<'tangent' | 'mobius'>('mobius')
  const [theta, setTheta] = useState(0)
  const [showSection, setShowSection] = useState(true)

  const R = 1.5
  const twist = which === 'mobius' ? 0.5 : 0
  // half-length of the drawn fibre at angle t
  const h = (t: number) => 0.45 * (which === 'mobius' ? Math.cos(t / 2) : 1)
  const ts = Array.from({ length: 41 }, (_, i) => (i * 2 * Math.PI) / 40)
  const p = (theta * Math.PI) / 180

  return (
    <WidgetFrame
      title="Two families of lines over a circle"
      onReset={() => { setWhich('mobius'); setTheta(0); setShowSection(true) }}
      caption={
        <>
          Both pictures attach a one-dimensional vector space to every point of the circle, and both vary
          continuously. The difference is global: carry a nonzero vector once around the Möbius bundle and it comes
          back reversed, so any continuous global section must pass through zero. That is exactly the information
          that a locally free sheaf records and that a naive “family of vector spaces” does not.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'tangent', label: 'trivial bundle' },
            { value: 'mobius', label: 'Möbius line bundle' },
          ]}
        />
        <Slider label={<M>{String.raw`\theta`}</M>} value={theta} onChange={setTheta} min={0} max={720} step={5} format={(v) => `${v}°`} />
        <Toggle label="transport a vector" value={showSection} onChange={setShowSection} />
      </Row>
      <Row>
        <Readout label="rank" value={1} />
        <Readout label="monodromy after one loop" value={which === 'mobius' ? '−1' : '+1'} />
        <Readout label="nowhere-zero global section" value={which === 'mobius' ? 'impossible' : 'exists'} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-2.2, 2.2]} height={290}>
        <ParamCurve x={(t) => R * Math.cos(t)} y={(t) => R * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#a8a29e" width={1.2} dash="4 3" />
        {ts.map((t, i) => (
          <Seg
            key={i}
            from={[(R - h(t)) * Math.cos(t), (R - h(t)) * Math.sin(t)]}
            to={[(R + h(t)) * Math.cos(t), (R + h(t)) * Math.sin(t)]}
            stroke="#c4b5fd" width={1}
          />
        ))}
        <ParamCurve x={(t) => (R + h(t)) * Math.cos(t)} y={(t) => (R + h(t)) * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" width={1.8} />
        <ParamCurve x={(t) => (R - h(t)) * Math.cos(t)} y={(t) => (R - h(t)) * Math.sin(t)} t0={0} t1={2 * Math.PI} stroke="#7c3aed" width={1.8} />
        {showSection && (
          <Seg
            from={[R * Math.cos(p), R * Math.sin(p)]}
            to={[
              (R + 0.7 * Math.cos(twist * p)) * Math.cos(p),
              (R + 0.7 * Math.cos(twist * p)) * Math.sin(p),
            ]}
            stroke="#0d9488" width={3} arrow
          />
        )}
        <Note x={-2.3} y={2.0}>
          {which === 'mobius' ? 'after 360° the vector points inward' : 'after 360° the vector is unchanged'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

export default function Chapter13() {
  return (
    <>
      <p>
        <C id="quasicoherent-sheaf">Quasicoherent</C> and <C id="coherent-sheaf">coherent sheaves</C> generalize
        the notion of a <C id="vector-bundle">vector bundle</C>. To motivate them, we first discuss vector bundles,
        and their interpretation as locally free sheaves.
      </p>
      <p>
        Speaking very informally, a vector bundle <M>{String.raw`V`}</M> on a geometric space{' '}
        <M>{String.raw`X`}</M> (such as a <C id="manifold">manifold</C>) is a family of vector spaces continuously
        parametrized by points of <M>{String.raw`X`}</M>. In other words, for each point <M>{String.raw`p`}</M> of{' '}
        <M>{String.raw`X`}</M>, there is a vector space, and these vector spaces are glued into a space{' '}
        <M>{String.raw`V`}</M> so that, as <M>{String.raw`p`}</M> varies, the vector space above{' '}
        <M>{String.raw`p`}</M> varies continuously. Nontrivial examples to keep in mind are the{' '}
        <C id="tangent-bundle">tangent bundle</C> to a manifold, and the Möbius strip over a circle (interpreted as
        a <C id="line-bundle">line bundle</C>). We will make this somewhat more precise in §13.1, but if you have
        not seen this idea before, you shouldn’t be concerned; the main thing we will use this notion for is
        motivation.
      </p>

      <Expand kind="widget" title="Carry a vector once around the circle">
        <p>
          This is the mechanism the whole chapter is built to record. A vector bundle is not just a set of vector
          spaces: it is those vector spaces plus the rule for identifying nearby ones. Turn the angle dial through
          a full 360° and watch what the rule does on the Möbius bundle.
        </p>
        <MotivatingBundlesWidget />
      </Expand>

      <p>
        A <strong>free sheaf</strong> on a <C id="ringed-space">ringed space</C> <M>{String.raw`X`}</M> is an{' '}
        <M>{String.raw`\sO_X`}</M>-module isomorphic to <M>{String.raw`\sO_X^{\oplus I}`}</M> where the sum is over
        some index set <M>{String.raw`I`}</M>. A <strong>locally free sheaf</strong> on a ringed space{' '}
        <M>{String.raw`X`}</M> is an <M>{String.raw`\sO_X`}</M>-module locally isomorphic to a free sheaf. This
        corresponds to the notion of a vector bundle (§13.1). Quasicoherent sheaves form a convenient{' '}
        <C id="abelian-category">abelian category</C> containing the locally free sheaves that is much smaller than
        the full category of <M>{String.raw`\sO`}</M>-modules. Quasicoherent sheaves generalize free sheaves in
        much the way that <C id="module">modules</C> generalize free modules. Coherent sheaves are, roughly
        speaking, a finite rank version of quasicoherent sheaves, which form a well-behaved abelian category
        containing finite rank locally free sheaves (or equivalently, finite rank vector bundles). Just as the
        notion of free modules leads us to the notion of modules in general, and finitely generated modules, the
        notion of free sheaves will lead us inevitably to the notion of quasicoherent sheaves and coherent sheaves.
        (There is a slight fib in comparing finitely generated modules to coherent sheaves, as you will find out in
        §13.6.)
      </p>

      <S01 />
      <S02 />
      <S03 />
      <S04 />
      <S05 />
      <S06 />
      <S07 />
      <S08 />
    </>
  )
}
