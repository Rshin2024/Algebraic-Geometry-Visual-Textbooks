import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Exercise, Caution, RunIn,
  WidgetFrame, Row, Slider, Choice, Readout, Toggle, Plot, Axes, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Localisation is exact: run a four-term exact sequence through ⊗ A_f. */
function ExactnessUnderLocalizationWidget() {
  const [f, setF] = useState<'t' | 't-1' | '1'>('t')
  const rows = {
    t: {
      K: '0', M: 'k[t]', N: 'k[t]', P: 'k', note: 'inverting t kills the skyscraper k at the origin',
      Pf: '0',
    },
    't-1': {
      K: '0', M: 'k[t]', N: 'k[t]', P: 'k', note: 'inverting t − 1 leaves the skyscraper at the origin alone',
      Pf: 'k',
    },
    '1': {
      K: '0', M: 'k[t]', N: 'k[t]', P: 'k', note: 'inverting 1 changes nothing',
      Pf: 'k',
    },
  }[f]
  const Mf = f === '1' ? 'k[t]' : `k[t]_{${f}}`
  return (
    <WidgetFrame
      title="Kernels and cokernels survive localisation"
      onReset={() => setF('t')}
      caption={
        <>
          The proof that <M>{String.raw`\mathit{QCoh}_X`}</M> is abelian is exactly this observation: because{' '}
          <M>{String.raw`0 \to K \to M \to N \to P \to 0`}</M> stays exact after inverting a single element,{' '}
          <M>{String.raw`(\ker \beta)_f \iso \ker(\beta_f)`}</M> and{' '}
          <M>{String.raw`(\coker \beta)_f \iso \coker(\beta_f)`}</M>, so the patchwise kernels and cokernels glue
          into quasicoherent sheaves.
        </>
      }
    >
      <Row>
        <Choice
          label={<M>{String.raw`f`}</M>}
          value={f}
          onChange={setF}
          options={[
            { value: 't', label: 'f = t' },
            { value: 't-1', label: 'f = t − 1' },
            { value: '1', label: 'f = 1' },
          ]}
        />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`\beta`}</M>} value="k[t] →(×t) k[t]" />
        <Readout label={<M>{String.raw`\ker \beta`}</M>} value={rows.K} />
        <Readout label={<M>{String.raw`\coker \beta`}</M>} value={rows.P} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`M_f`}</M>} value={Mf} />
        <Readout label={<M>{String.raw`\ker(\beta_f)`}</M>} value="0" />
        <Readout label={<M>{String.raw`\coker(\beta_f)`}</M>} value={rows.Pf} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{rows.note}</p>
    </WidgetFrame>
  )
}

/** The closed subscheme sequence 0 → t k[t] → k[t] → k → 0 seen fibrewise. */
function SubbundleFailureWidget() {
  const [t, setT] = useState(1)
  const [showQuotient, setShowQuotient] = useState(true)
  const atOrigin = Math.abs(t) < 1e-9
  return (
    <WidgetFrame
      title="A locally free subsheaf that is not a subbundle"
      onReset={() => { setT(1); setShowQuotient(true) }}
      caption={
        <>
          <M>{String.raw`\widetilde{tk[t]}`}</M> and <M>{String.raw`\widetilde{k[t]}`}</M> are both line bundles on{' '}
          <M>{String.raw`\A^1_k`}</M>, and the first is a subsheaf of the second — but at the origin the inclusion
          collapses to zero on fibres. The cokernel is the skyscraper <M>{String.raw`k`}</M> at the origin, which
          is not a vector bundle.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="show the cokernel" value={showQuotient} onChange={setShowQuotient} />
      </Row>
      <Row>
        <Readout label="fibre of the subsheaf" value="1-dimensional" />
        <Readout label="inclusion on fibres" value={atOrigin ? 'zero map' : 'isomorphism'} />
        <Readout label="dim of cokernel fibre" value={atOrigin ? 1 : 0} />
      </Row>
      <Plot xDomain={[-2.3, 2.3]} yDomain={[-1.6, 1.9]} height={210}>
        <Axes xLabel="t" />
        {Array.from({ length: 25 }, (_, i) => -2 + i * (4 / 24)).map((x, i) => (
          <Seg key={i} from={[x, -1]} to={[x, 1]} stroke="#e9d5ff" width={1} />
        ))}
        {Array.from({ length: 25 }, (_, i) => -2 + i * (4 / 24)).map((x, i) => (
          <Seg key={`s${i}`} from={[x, -Math.abs(x) / 2]} to={[x, Math.abs(x) / 2]} stroke="#7c3aed" width={1.6} />
        ))}
        <Seg from={[t, -1]} to={[t, 1]} stroke="#0d9488" width={2} />
        <Dot x={t} y={0} r={3.5} />
        {showQuotient && <Dot x={0} y={1.45} r={5} fill="#e11d48" label="coker = k at the origin" labelDx={9} labelDy={4} />}
        <Note x={-2.2} y={1.6}>image of the subsheaf inside k[t]</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S04() {
  return (
    <Section num="13.4" title="Quasicoherent sheaves form an abelian category">
      <p>
        Morphisms from one quasicoherent sheaf on a scheme <M>{String.raw`X`}</M> to another are defined to be just
        morphisms as <M>{String.raw`\sO_X`}</M>-modules. In this way, the quasicoherent sheaves on a scheme{' '}
        <M>{String.raw`X`}</M> form a category, denoted <M>{String.raw`\mathit{QCoh}_X`}</M>. (By definition it is
        a full subcategory of <M>{String.raw`\mathit{Mod}_{\sO_X}`}</M>.) We now show that quasicoherent sheaves on{' '}
        <M>{String.raw`X`}</M> form an <em>abelian</em> category.
      </p>
      <p>
        When you show that something is an abelian category, you have to check many things, because the definition
        has many parts. However, if the objects you are considering lie in some ambient abelian category, then it
        is much easier. You have seen this idea before: there are several things you have to do to check that
        something is a <C id="group">group</C>. But if you have a subset of group elements, it is much easier to
        check that it forms a subgroup.
      </p>
      <p>
        You can look at back at the definition of an abelian category, and you will see that in order to check that
        a subcategory is an abelian subcategory, it suffices to check only the following:
      </p>
      <ul className="ml-6 list-outside space-y-1">
        <li>(i) 0 is in the subcategory</li>
        <li>(ii) the subcategory is closed under finite sums</li>
        <li>(iii) the subcategory is closed under kernels and cokernels</li>
      </ul>
      <p>
        In our case of <M>{String.raw`\mathit{QCoh}_X \subset \mathit{Mod}_{\sO_X}`}</M>, the first two are cheap:
        0 is certainly quasicoherent, and the subcategory is closed under finite sums: if <M>{String.raw`\sF`}</M>{' '}
        and <M>{String.raw`\sG`}</M> are sheaves on <M>{String.raw`X`}</M>, and over{' '}
        <M>{String.raw`\Spec A`}</M>, <M>{String.raw`\sF \iso \widetilde{M}`}</M> and{' '}
        <M>{String.raw`\sG \iso \widetilde{N}`}</M>, then{' '}
        <M>{String.raw`\sF \oplus \sG = \widetilde{M \oplus N}`}</M> (do you see why?), so{' '}
        <M>{String.raw`\sF \oplus \sG`}</M> is a quasicoherent sheaf.
      </p>
      <p>
        We now check (iii), using the characterization of Important Exercise 13.3.D. Suppose{' '}
        <M>{String.raw`\alpha\colon \sF \to \sG`}</M> is a morphism of quasicoherent sheaves. Then on any affine
        open set <M>{String.raw`U`}</M>, where the morphism is given by{' '}
        <M>{String.raw`\beta\colon M \to N`}</M>, define <M>{String.raw`(\ker \alpha)(U) = \ker \beta`}</M> and{' '}
        <M>{String.raw`(\coker \alpha)(U) = \coker \beta`}</M>. Then these behave well under inversion of a single
        element: if
      </p>
      <MD>{String.raw`0 \to K \to M \to N \to P \to 0`}</MD>
      <p>is exact, then so is</p>
      <MD>{String.raw`0 \to K_f \to M_f \to N_f \to P_f \to 0,`}</MD>
      <p>
        from which <M>{String.raw`(\ker \beta)_f \iso \ker(\beta_f)`}</M> and{' '}
        <M>{String.raw`(\coker \beta)_f \iso \coker(\beta_f)`}</M>. Thus both of these define quasicoherent
        sheaves. Moreover, by checking stalks, they are indeed the kernel and cokernel of{' '}
        <M>{String.raw`\alpha`}</M> (exactness can be checked stalk-locally). Thus the quasicoherent sheaves indeed
        form an abelian category.
      </p>

      <Expand kind="widget" title="Why the argument works: localisation does not disturb kernels">
        <p>
          There is exactly one moving part in this proof. Kernels and cokernels are defined patch by patch, and the
          only thing that could go wrong is that two patches disagree on their overlap. They cannot, because
          inverting an element is an exact operation — so it commutes with taking kernels and cokernels.
        </p>
        <ExactnessUnderLocalizationWidget />
      </Expand>

      <Exercise num="13.4.A">
        <p>
          Show that a sequence of quasicoherent sheaves{' '}
          <M>{String.raw`\sF \to \sG \to \sH`}</M> on <M>{String.raw`X`}</M> is exact if and only if it is exact on
          every open set in any given affine cover of <M>{String.raw`X`}</M>. (In particular, taking sections over
          an affine open <M>{String.raw`\Spec A`}</M> is an exact functor from the category of quasicoherent
          sheaves on <M>{String.raw`X`}</M> to the category of <M>{String.raw`A`}</M>-modules. Recall that taking
          sections is only left-exact in general, see §2.6.F.) In particular, we may check injectivity or
          surjectivity of a morphism of quasicoherent sheaves by checking on an affine cover of our choice.
        </p>
      </Exercise>

      <Caution>
        <p>
          If <M>{String.raw`0 \to \sF \to \sG \to \sH \to 0`}</M> is an exact sequence of quasicoherent sheaves,
          then for any open set
        </p>
        <MD>{String.raw`0 \to \sF(U) \to \sG(U) \to \sH(U)`}</MD>
        <p>
          is exact, and exactness on the right is guaranteed to hold only if <M>{String.raw`U`}</M> is affine. (To
          set you up for <C id="sheaf-cohomology">cohomology</C>: whenever you see left-exactness, you expect to
          eventually interpret this as a start of a <C id="long-exact-sequence">long exact sequence</C>. So we are
          expecting <M>{String.raw`H^1`}</M>’s on the right, and now we expect that{' '}
          <M>{String.raw`H^1(\Spec A, \sF) = 0`}</M>. This will indeed be the case.)
        </p>
      </Caution>

      <p>
        <span className="font-semibold text-stone-900">13.4.1.</span>{' '}
        <em>Warning for those already familiar with vector bundles.</em>{' '}
        Morphisms of vector bundles are more restrictive than morphisms of quasicoherent sheaves that happen to be
        locally free sheaves. A locally free subsheaf of a locally free sheaf does not always yield a subvector
        bundle of a vector bundle. The archetypal example is the exact sequence of quasicoherent sheaves on{' '}
        <M>{String.raw`\A^1_k = \Spec k[t]`}</M> corresponding to the following exact sequence of{' '}
        <M>{String.raw`k[t]`}</M>-modules:
      </p>
      <EqTag tag="13.4.1.1">{String.raw`0 \to tk[t] \to k[t] \to k \to 0.`}</EqTag>
      <p>
        The locally free sheaf <M>{String.raw`\widetilde{tk[t]}`}</M> is a subsheaf of{' '}
        <M>{String.raw`\widetilde{k[t]}`}</M>, but it does not correspond to a “subvector bundle”; the cokernel is
        not a vector bundle. (This example came up in §13.1.9.)
      </p>

      <Expand kind="widget" title="Slide along the line and watch the subbundle degenerate">
        <p>
          Both sheaves in (13.4.1.1) are trivial line bundles; the subtlety is entirely in the map. Away from the
          origin the inclusion <M>{String.raw`tk[t] \subset k[t]`}</M> is an isomorphism on fibres; at the origin
          the fibre map is multiplication by <M>{String.raw`0`}</M>. A subbundle would have to have constant
          corank.
        </p>
        <SubbundleFailureWidget />
      </Expand>

      <Exercise num="13.4.B" title="less important exercise, connection to another definition, and quasicoherent sheaves on ringed spaces in general">
        <p>
          Show that an <M>{String.raw`\sO_X`}</M>-module <M>{String.raw`\sF`}</M> on a scheme{' '}
          <M>{String.raw`X`}</M> is quasicoherent if and only if there exists an open cover by{' '}
          <M>{String.raw`U_i`}</M> such that on each <M>{String.raw`U_i`}</M>,{' '}
          <M>{String.raw`\sF|_{U_i}`}</M> is isomorphic to the cokernel of a map of two free sheaves:
        </p>
        <MD>{String.raw`\sO_{U_i}^{\oplus I} \to \sO_{U_i}^{\oplus J} \to \sF|_{U_i} \to 0`}</MD>
        <p>
          is exact. We have thus connected our definitions to the definition given at the very start of the
          chapter. This is the definition of a quasicoherent sheaf on a ringed space in general. It is useful in
          many circumstances, for example in complex analytic geometry.
        </p>
      </Exercise>
    </Section>
  )
}
