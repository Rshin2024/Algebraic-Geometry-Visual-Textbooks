import { useState } from 'react'
import {
  Section, Definition, Exercise, M, MD, C, Expand, Fig, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Plot, Dot, Seg, Note, ParamCurve,
  NumberLine, Diagram,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

function FuzzWidget() {
  const [n, setN] = useState(2)
  return (
    <WidgetFrame
      title="How much fuzz is lost?"
      onReset={() => setN(2)}
      caption={
        <>
          The underlying closed subset is the single point <M>{String.raw`[(x)]`}</M> for every{' '}
          <M>{String.raw`n \geq 1`}</M>. Only the infinitesimal information changes, and a closed
          embedding remembers it while the topological picture does not.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={6} />
        <Readout label="closed subscheme" value={`Spec k[x]/(x^${n})`} />
        <Readout label="dim_k of ring" value={n} />
        <Readout label="closed subset" value="{ [(x)] }" />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-1, 1]} height={130}>
        <Seg from={[-3, 0]} to={[3, 0]} />
        <Dot x={0} y={0} r={3 + 5 * n} fill="rgba(167,139,250,0.30)" />
        <Dot x={0} y={0} r={3.4} />
        <Note x={0.3} y={0.5}>{`k[x]/(x^${n}) — fuzz of order ${n}`}</Note>
        <Note x={-2.9} y={-0.7}>Spec k[x]</Note>
      </Plot>
    </WidgetFrame>
  )
}

function IdealRestrictionWidget() {
  const [pts, setPts] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: false })
  const [invert, setInvert] = useState(false)
  const chosen = [0, 1, 2].filter((r) => pts[r])
  const visible = invert ? chosen.filter((r) => r !== 1) : chosen
  const gens = (rs: number[]) =>
    rs.length === 0 ? '(1)' : '(' + rs.map((r) => (r === 0 ? 'x' : `(x-${r})`)).join('') + ')'
  return (
    <WidgetFrame
      title="I(B)_f and I(B_f) really do agree"
      onReset={() => { setPts({ 0: true, 1: true, 2: false }); setInvert(false) }}
      caption={
        <>
          Take <M>{String.raw`B = k[x]`}</M> and <M>{String.raw`f = x-1`}</M>. Localising the ideal
          and taking the ideal of the localised ring give the same answer — which is exactly the
          compatibility Exercise 8.1.G demands, and (by Exercise 8.1.H) exactly what is needed to
          glue the pieces into one closed subscheme.
        </>
      }
    >
      <Row>
        {[0, 1, 2].map((r) => (
          <Toggle
            key={r}
            label={<M>{r === 0 ? String.raw`x \in I` : String.raw`(x-` + r + String.raw`) \in I`}</M>}
            value={!!pts[r]}
            onChange={(v) => setPts((p) => ({ ...p, [r]: v }))}
          />
        ))}
        <Toggle label={<M>{String.raw`\text{restrict to } D(x-1)`}</M>} value={invert} onChange={setInvert} />
      </Row>
      <Row>
        <Readout label={invert ? 'I(B)_f' : 'I(B)'} value={gens(visible)} />
        <Readout label={invert ? 'I(B_f)' : 'B'} value={invert ? gens(visible) : 'k[x]'} />
      </Row>
      <NumberLine
        label={invert ? 'D(x−1) ⊂ Spec k[x]' : 'Spec k[x]'}
        points={[
          ...[0, 1, 2]
            .filter((r) => !(invert && r === 1))
            .map((r) => ({ at: 0.15 + 0.28 * r, label: `[(x−${r})]`, kind: (pts[r] ? 'closed' : 'generic') as 'closed' | 'generic' })),
          { at: 0.92, kind: 'generic' as const, label: '[(0)]' },
        ]}
        generic="filled = in the closed subscheme"
      />
    </WidgetFrame>
  )
}

function LocallyClosedWidget() {
  const [t, setT] = useState(1.4)
  const [closure, setClosure] = useState(false)
  return (
    <WidgetFrame
      title="A locally closed embedding: the punctured line in the plane"
      onReset={() => { setT(1.4); setClosure(false) }}
      caption={
        <>
          <M>{String.raw`\Spec k[t,t^{-1}]`}</M> is a closed subscheme of the open subscheme{' '}
          <M>{String.raw`D(x) \subset \Spec k[x,y]`}</M>. Switch on the closure to see the closed
          subscheme <M>{String.raw`V(y)`}</M> of which it is an open subscheme — the two-step
          factorisations of §8.1.2, from either side.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2.6} max={2.6} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="show the scheme-theoretic closure V(y)" value={closure} onChange={setClosure} />
        <Readout label="image" value={`(${t.toFixed(2)}, 0)`} />
        <Readout label="in the image?" value={Math.abs(t) < 0.02 ? 'no (t invertible)' : 'yes'} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-2, 2]} height={200}>
        {closure && <Seg from={[-3, 0]} to={[3, 0]} stroke="#a8a29e" width={3} />}
        <Seg from={[-3, 0]} to={[-0.06, 0]} stroke="#7c3aed" width={3} />
        <Seg from={[0.06, 0]} to={[3, 0]} stroke="#7c3aed" width={3} />
        <Dot x={0} y={0} r={4} hollow fill="#7c3aed" />
        <Dot x={t} y={0} r={5} fill="#1c1917" label={`t = ${t.toFixed(2)}`} />
        <Seg from={[-3, -1.9]} to={[3, -1.9]} stroke="#d6d3d1" />
        <Note x={-2.9} y={1.6}>Spec k[x, y]</Note>
        <Note x={0.15} y={-0.65}>origin removed</Note>
      </Plot>
    </WidgetFrame>
  )
}

function IntersectionWidget() {
  const [mode, setMode] = useState<'parabola' | 'cross' | 'distribute'>('parabola')
  const data = {
    parabola: {
      curves: [(x: number) => x * x],
      ideal: '(y − x², y) = (x², y)',
      ring: 'k[x]/(x²)',
      len: 2,
      note: 'V(y − x²) ∩ V(y): a double point',
    },
    cross: {
      curves: [(x: number) => x, (x: number) => -x],
      ideal: '(y² − x², y) = (x², y)',
      ring: 'k[x]/(x²)',
      len: 2,
      note: 'V(y² − x²) ∩ V(y): also a double point',
    },
    distribute: {
      curves: [(x: number) => x, (x: number) => -x],
      ideal: '(x, y) ∩ (x, y) = (x, y)',
      ring: 'k',
      len: 1,
      note: '(X ∩ Z) ∪ (Y ∩ Z): a reduced point',
    },
  }[mode]
  return (
    <WidgetFrame
      title="Scheme-theoretic intersection and union"
      onReset={() => setMode('parabola')}
      caption={
        <>
          Compare the last two settings: with <M>{String.raw`X = V(y-x)`}</M>,{' '}
          <M>{String.raw`Y = V(y+x)`}</M>, <M>{String.raw`Z = V(y)`}</M>, the scheme{' '}
          <M>{String.raw`(X \cap Z) \cup (Y \cap Z)`}</M> is a reduced point while{' '}
          <M>{String.raw`(X \cup Y) \cap Z`}</M> is a double point. Distributivity fails.
        </>
      }
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'parabola', label: 'V(y−x²) ∩ V(y)' },
            { value: 'cross', label: '(X∪Y) ∩ Z' },
            { value: 'distribute', label: '(X∩Z) ∪ (Y∩Z)' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="ideal" value={data.ideal} />
        <Readout label="coordinate ring" value={data.ring} />
        <Readout label="length" value={data.len} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-1.6, 2.4]} height={210}>
        <Seg from={[-2.2, 0]} to={[2.2, 0]} stroke="#0891b2" width={2.5} />
        {data.curves.map((f, i) => (
          <ParamCurve key={i} x={(s) => s} y={(s) => f(s)} t0={-2.2} t1={2.2} stroke="#7c3aed" />
        ))}
        <Dot x={0} y={0} r={data.len === 2 ? 11 : 4} fill={data.len === 2 ? 'rgba(220,38,38,0.35)' : '#dc2626'} />
        <Dot x={0} y={0} r={3.4} fill="#dc2626" />
        <Note x={0.25} y={-0.55}>{data.note}</Note>
        <Note x={1.35} y={0.18}>V(y)</Note>
      </Plot>
    </WidgetFrame>
  )
}

function LocallyClosedSquareWidget() {
  const [which, setWhich] = useState<'i' | 'ii' | 'iii'>('i')
  const all = [
    { id: 'V', at: [0, 0] as [number, number], label: 'V' },
    { id: 'K', at: [1, 0] as [number, number], label: 'K' },
    { id: 'U', at: [0, 1] as [number, number], label: 'U' },
    { id: 'X', at: [1, 1] as [number, number], label: 'X' },
  ]
  const drop = which === 'ii' ? 'U' : which === 'iii' ? 'K' : null
  const nodes = all.filter((n) => n.id !== drop)
  const arrows = [
    { from: 'V', to: 'K', label: 'open emb.' },
    { from: 'V', to: 'U', label: 'closed emb.' },
    { from: 'K', to: 'X', label: 'closed emb.' },
    { from: 'U', to: 'X', label: 'open emb.' },
  ].filter((a) => a.from !== drop && a.to !== drop)
  return (
    <WidgetFrame
      title="The three readings of a locally closed embedding"
      onReset={() => setWhich('i')}
      caption={
        <>
          (i) is the whole square; (ii) is the square minus the lower left corner; (iii) is the
          square minus the upper right corner. Building the missing corner is exactly the work
          Exercise 8.1.M asks for — and (iii) does not always let you build it.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'i', label: '(i) intersection' },
            { value: 'ii', label: '(ii) open in closed' },
            { value: 'iii', label: '(iii) closed in open' },
          ]}
        />
        <Readout
          label="reads"
          value={which === 'i' ? 'V = U ∩ K' : which === 'ii' ? 'V ⊂ K ⊂ X' : 'V ⊂ U ⊂ X'}
        />
      </Row>
      <Diagram nodes={nodes} arrows={arrows} />
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S81() {
  return (
    <Section num="8.1" title="Closed embeddings and closed subschemes">
      <p>
        The scheme-theoretic analog of <C id="closed-set">closed subsets</C> has a surprisingly
        different flavor from the analog of open sets (<C id="open-embedding">open embeddings</C>).
        However, just as open embeddings (the scheme-theoretic version of open set) are locally
        modeled on open sets <M>{String.raw`U \subset Y`}</M>, the analog of closed subsets also has
        a local model. This was foreshadowed by our understanding of closed subsets of{' '}
        <C id="spec"><M>{String.raw`\Spec B`}</M></C> as roughly corresponding to{' '}
        <C id="ideal">ideals</C>. If <M>{String.raw`I \subset B`}</M> is an ideal, then{' '}
        <M>{String.raw`\Spec B/I \into \Spec B`}</M> is a{' '}
        <C id="morphism-of-schemes">morphism of schemes</C>, and we have checked that on the level
        of <C id="topological-space">topological spaces</C>, this describes{' '}
        <M>{String.raw`\Spec B/I`}</M> as a closed subset of <M>{String.raw`\Spec B`}</M>, with the{' '}
        <C id="subspace-topology">subspace topology</C> (
        <Ref to="/ch03#n3.4.I">Exercise 3.4.I</Ref>). This morphism is our “local model” of a closed
        embedding.
      </p>

      <Definition num="8.1.1">
        <p>
          A morphism <M>{String.raw`\pi\colon X \to Y`}</M> is a{' '}
          <strong><C id="closed-embedding">closed embedding</C></strong> (or{' '}
          <strong>closed immersion</strong>) if it is an{' '}
          <C id="affine-morphism">affine morphism</C>, and for every affine open subset{' '}
          <M>{String.raw`\Spec B \subset Y`}</M>, with{' '}
          <M>{String.raw`\pi^{-1}(\Spec B) \iso \Spec A`}</M>, the map{' '}
          <M>{String.raw`B \to A`}</M> is surjective (i.e., of the form{' '}
          <M>{String.raw`B \to B/I`}</M>, our desired local model). (“Embedding” is preferable to
          “immersion”, because the differential geometric notion of immersion is closer to what
          algebraic geometers call <C id="unramified-morphism">unramified</C>, which we will define
          in <Ref to="/ch21#s21.6">§21.6</Ref>.) The symbol <M>{String.raw`\into`}</M> often is used
          to indicate that a morphism is a closed embedding (or more generally, a locally closed
          embedding, <Ref to="/ch08#s8.1">§8.1.2</Ref>).
        </p>
      </Definition>

      <p>
        If <M>{String.raw`X`}</M> is a <em>subset</em> of <M>{String.raw`Y`}</M> (and{' '}
        <M>{String.raw`\pi`}</M> on the level of sets is the inclusion), we say that{' '}
        <M>{String.raw`X`}</M> is a{' '}
        <strong><C id="closed-subscheme">closed subscheme</C></strong> of{' '}
        <M>{String.raw`Y`}</M>. The difference between a closed embedding and a closed subscheme is
        confusing and unimportant; the same issue for open embeddings/subschemes was discussed in{' '}
        <Ref to="/ch07#s7.1">§7.1.1</Ref>. In case it helps: a closed embedding is the same thing as
        an isomorphism with a closed subscheme.
      </p>

      <Exercise num="8.1.A">
        <p>
          Show that a closed embedding identifies the topological space of{' '}
          <M>{String.raw`X`}</M> with a closed subset of the topological space of{' '}
          <M>{String.raw`Y`}</M>. (Caution: The closed embeddings{' '}
          <M>{String.raw`\Spec k[x]/(x) \into \Spec k[x]`}</M> and{' '}
          <M>{String.raw`\Spec k[x]/(x^2) \into \Spec k[x]`}</M> show that the closed subset does
          not determine the closed subscheme. The “infinitesimal” information, or “fuzz”, is lost.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn up the fuzz: the closed subset cannot see it">
        <p>
          Both <M>{String.raw`\Spec k[x]/(x)`}</M> and <M>{String.raw`\Spec k[x]/(x^2)`}</M> sit on
          the same point of the affine line. Slide <M>{String.raw`n`}</M> and watch the topology
          stay put while the ring — and hence the closed subscheme — changes.
        </p>
        <FuzzWidget />
      </Expand>

      <Exercise num="8.1.B" title="Easy">
        <p>
          Show that closed embeddings are <C id="finite-morphism">finite morphisms</C>, hence of{' '}
          <C id="finite-type">finite type</C>.
        </p>
      </Exercise>

      <Exercise num="8.1.C" title="Easy">
        <p>Show that the composition of two closed embeddings is a closed embedding.</p>
      </Exercise>

      <Exercise num="8.1.D">
        <p>
          Show that the property of being a closed embedding is{' '}
          <C id="affine-local">affine-local on the target</C>.
        </p>
      </Exercise>

      <Exercise num="8.1.E">
        <p>
          Suppose <M>{String.raw`B \to A`}</M> is a surjection of rings. Show that the induced
          morphism <M>{String.raw`\Spec A \to \Spec B`}</M> is a closed embedding. (Our definition
          would be a terrible one if this were not true!)
        </p>
      </Exercise>

      <p>
        A closed embedding <M>{String.raw`\pi\colon X \into Y`}</M> determines an{' '}
        <em><C id="ideal-sheaf">ideal sheaf</C></em> on <M>{String.raw`Y`}</M>, as the kernel{' '}
        <M>{String.raw`\sI_{X/Y}`}</M> of the map of{' '}
        <C id="o-module"><M>{String.raw`\sO_Y`}</M>-modules</C>
      </p>
      <MD>{String.raw`\sO_Y \to \pi_* \sO_X.`}</MD>
      <p>
        An <strong>ideal sheaf</strong> on <M>{String.raw`Y`}</M> is what it sounds like: it is a{' '}
        <C id="sheaf">sheaf</C> of ideals. It is a sub-<M>{String.raw`\sO_Y`}</M>-module{' '}
        <M>{String.raw`\sI`}</M> of <M>{String.raw`\sO_Y`}</M>. On each open subset, it gives an
        ideal <M>{String.raw`\sI(U)`}</M> of the ring <M>{String.raw`\sO_Y(U)`}</M>. We thus have an{' '}
        <C id="exact-sequence">exact sequence</C> (of <M>{String.raw`\sO_Y`}</M>-modules){' '}
        <M>{String.raw`0 \to \sI_{X/Y} \to \sO_Y \to \pi_* \sO_X \to 0`}</M>. (On{' '}
        <M>{String.raw`\Spec B`}</M>, the epimorphism{' '}
        <M>{String.raw`\sO_Y \to \pi_* \sO_X`}</M> is the surjection{' '}
        <M>{String.raw`B \to A`}</M> of Definition 8.1.1.)
      </p>

      <p>
        Thus for each affine open subset <M>{String.raw`\Spec B \into Y`}</M>, we have an ideal{' '}
        <M>{String.raw`I(B) \subset B`}</M>, and we can recover <M>{String.raw`X`}</M> from this
        information: the <M>{String.raw`I(B)`}</M> (as <M>{String.raw`\Spec B \into Y`}</M> varies
        over the affine open subsets) defines an <M>{String.raw`\sO`}</M>-module on the base, hence
        an <M>{String.raw`\sO_Y`}</M>-module on <M>{String.raw`Y`}</M>, and the{' '}
        <C id="cokernel">cokernel</C> of <M>{String.raw`\sI \into \sO_Y`}</M> is{' '}
        <M>{String.raw`\pi_* \sO_X`}</M>. It will be useful to understand when the information of
        the <M>{String.raw`I(B)`}</M> (for all affine opens{' '}
        <M>{String.raw`\Spec B \into Y`}</M>) actually determines a closed subscheme. Our life is
        complicated by the fact that the answer is “not always”, as shown by the following example.
      </p>

      <Exercise num="8.1.F" title="Unimportant">
        <p>
          Let <M>{String.raw`X = \Spec k[x]_{(x)}`}</M>, the germ of the affine line at the origin,
          which has two points, the closed point and the{' '}
          <C id="generic-point">generic point</C> <M>{String.raw`\eta`}</M>. Define{' '}
          <M>{String.raw`\sI(X) = \{0\} \subset \sO_X(X) = k[x]_{(x)}`}</M>, and{' '}
          <M>{String.raw`\sI(\eta) = k(x) = \sO_X(\eta)`}</M>. Show that this sheaf of ideals does
          not correspond to a closed subscheme. (Possible approach: do the next exercise first.)
        </p>
      </Exercise>

      <p>The next exercise gives a necessary condition.</p>

      <Exercise num="8.1.G">
        <p>
          Suppose <M>{String.raw`\sI_{X/Y}`}</M> is a sheaf of ideals corresponding to a closed
          embedding <M>{String.raw`X \into Y`}</M>. Suppose{' '}
          <M>{String.raw`\Spec B \into Y`}</M> is an affine open subscheme, and{' '}
          <M>{String.raw`f \in B`}</M>. Show that the natural map{' '}
          <M>{String.raw`I(B)_f \to I(B_f)`}</M> is an isomorphism. (First state what the “natural
          map” is!)
        </p>
      </Exercise>

      <p>It is an important and useful fact that this is also sufficient:</p>

      <Exercise
        num="8.1.H"
        title="Essential (hard) exercise: a useful criterion for when ideals in affine open sets define a closed subscheme"
      >
        <p>
          Suppose <M>{String.raw`Y`}</M> is a scheme, and for each affine open subset{' '}
          <M>{String.raw`\Spec B`}</M> of <M>{String.raw`Y`}</M>,{' '}
          <M>{String.raw`I(B) \subset B`}</M> is an ideal. Suppose further that for each affine open
          subset <M>{String.raw`\Spec B \into Y`}</M> and each <M>{String.raw`f \in B`}</M>,
          restriction of functions from <M>{String.raw`B \to B_f`}</M> induces an isomorphism{' '}
          <M>{String.raw`I(B_f) \iso I(B)_f`}</M>. Show that these data arise from a (unique) closed
          subscheme <M>{String.raw`X \into Y`}</M> by the above construction. In other words, the
          closed embeddings <M>{String.raw`\Spec B/I \into \Spec B`}</M> glue together in a
          well-defined manner to obtain a closed embedding <M>{String.raw`X \into Y`}</M>.
        </p>
        <p>
          This is a hard exercise, so as a hint, here are three different ways of proceeding; some
          combination of them may work for you. <em>Approach 1.</em> For each affine open{' '}
          <M>{String.raw`\Spec B`}</M>, we have a closed subscheme{' '}
          <M>{String.raw`\Spec B/I \into \Spec B`}</M>. (i) For any two affine open subschemes{' '}
          <M>{String.raw`\Spec A`}</M> and <M>{String.raw`\Spec B`}</M>, show that the two closed
          subschemes <M>{String.raw`\Spec A/I(A) \into \Spec A`}</M> and{' '}
          <M>{String.raw`\Spec B/I(B) \into \Spec B`}</M> restrict to the <em>same</em> closed subscheme of
          their intersection. (Hint: cover their intersection with open sets simultaneously
          distinguished in both affine open sets,{' '}
          <Ref to="/ch05#n5.3.1">Proposition 5.3.1</Ref>.) Thus for example we can glue these two
          closed subschemes together to get a closed subscheme of{' '}
          <M>{String.raw`\Spec A \cup \Spec B`}</M>. (ii) Use{' '}
          <Ref to="/ch04#n4.4.A">Exercise 4.4.A</Ref> on gluing schemes (or the ideas therein) to
          glue together the closed embeddings in all affine open subschemes simultaneously. You will
          only need to worry about triple intersections. <em>Approach 2.</em> (i) Use the data of
          the ideals <M>{String.raw`I(B)`}</M> to define a sheaf of ideals{' '}
          <M>{String.raw`\sI \into \sO`}</M>. (ii) For each affine open subscheme{' '}
          <M>{String.raw`\Spec B`}</M>, show that <M>{String.raw`\sI(\Spec B)`}</M> is indeed{' '}
          <M>{String.raw`I(B)`}</M>, and <M>{String.raw`(\sO/\sI)(\Spec B)`}</M> is indeed{' '}
          <M>{String.raw`B/I(B)`}</M>, so the data of <M>{String.raw`\sI`}</M> recovers the closed
          subscheme on each <M>{String.raw`\Spec B`}</M> as desired. <em>Approach 3.</em> (i)
          Describe <M>{String.raw`X`}</M> first as a subset of <M>{String.raw`Y`}</M>. (ii) Check
          that <M>{String.raw`X`}</M> is closed. (iii) Define the sheaf of functions{' '}
          <M>{String.raw`\sO_X`}</M> on this subset, perhaps using compatible{' '}
          <C id="germ">germs</C>. (iv) Check that this resulting{' '}
          <C id="ringed-space">ringed space</C> is indeed locally the closed subscheme given by{' '}
          <M>{String.raw`\Spec B/I \into \Spec B`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="The gluing condition, one distinguished open at a time">
        <p>
          Exercise 8.1.H says a family of ideals is a closed subscheme exactly when it is compatible
          with passing to distinguished opens. Toggle points in or out of the ideal, then restrict
          to <M>{String.raw`D(x-1)`}</M> and watch <M>{String.raw`I(B)_f`}</M> and{' '}
          <M>{String.raw`I(B_f)`}</M> stay locked together.
        </p>
        <IdealRestrictionWidget />
      </Expand>

      <p>
        We will see (in <Ref to="/ch13#s13.5">§13.5.4</Ref>) that closed subschemes correspond to{' '}
        <em><C id="quasicoherent-sheaf">quasicoherent</C></em> sheaves of ideals; the mathematical content of
        this statement will turn out to be precisely Exercise 8.1.H.
      </p>

      <Exercise num="8.1.I" title="Important exercise/definition: the vanishing scheme">
        <p>
          (a) Suppose <M>{String.raw`Y`}</M> is a scheme, and{' '}
          <M>{String.raw`s \in \Gamma(Y, \sO_Y)`}</M>. Define the closed subscheme <strong>cut out
          by</strong> <M>{String.raw`s`}</M>. We call this the{' '}
          <strong><C id="vanishing-scheme">vanishing scheme</C></strong>{' '}
          <M>{String.raw`V(s)`}</M> of <M>{String.raw`s`}</M>, as it is the scheme-theoretic version
          of our earlier (set-theoretical) version of <M>{String.raw`V(s)`}</M> (
          <Ref to="/ch03#s3.4">§3.4</Ref>). (Hint: on affine open{' '}
          <M>{String.raw`\Spec B`}</M>, we just take <M>{String.raw`\Spec B/(s_B)`}</M>, where{' '}
          <M>{String.raw`s_B`}</M> is the restriction of <M>{String.raw`s`}</M> to{' '}
          <M>{String.raw`\Spec B`}</M>. Use Exercise 8.1.H to show that this yields a well-defined
          closed subscheme.)
        </p>
        <p>
          (b) If <M>{String.raw`u`}</M> is an invertible function, show that{' '}
          <M>{String.raw`V(s) = V(su)`}</M>.
        </p>
        <p>
          (c) If <M>{String.raw`S`}</M> is a set of functions, define <M>{String.raw`V(S)`}</M>.
        </p>
      </Exercise>

      <Exercise num="8.1.J" title="Important">
        <p>
          (a) In analogy with closed subsets, define the notion of a <strong>finite union of closed
          subschemes</strong> of <M>{String.raw`X`}</M>, and an arbitrary (not necessarily finite){' '}
          <strong>intersection of closed subschemes</strong> of <M>{String.raw`X`}</M>. (Exercise 8.1.H may help.)
          Hint: If <M>{String.raw`X`}</M> is affine, then you might expect that the union of closed
          subschemes corresponding to <M>{String.raw`I_1`}</M> and <M>{String.raw`I_2`}</M> would be
          the closed subscheme corresponding to either{' '}
          <M>{String.raw`I_1 \cap I_2`}</M> or <M>{String.raw`I_1 I_2`}</M> — but which one? We
          would want the union of a closed subscheme with itself to <em>be</em> itself, so the right choice
          is <M>{String.raw`I_1 \cap I_2`}</M>.
        </p>
        <p>
          (b) Describe the scheme-theoretic intersection of <M>{String.raw`V(y - x^2)`}</M> and{' '}
          <M>{String.raw`V(y)`}</M> in <M>{String.raw`\A^2`}</M>. See{' '}
          <Ref to="/ch04#fig4.5">Figure 4.5</Ref> for a picture. (For example, explain informally
          how this corresponds to two curves meeting at a single point with multiplicity 2 — notice
          how the 2 is visible in your answer. Alternatively, what is the nonreducedness telling you
          — both its “size” and its “direction”?) Describe their scheme-theoretic union.
        </p>
        <p>
          (c) Show that the underlying set of a finite union of closed subschemes is the finite
          union of the underlying sets, and similarly for arbitrary intersections.
        </p>
        <p>
          (d) Describe the scheme-theoretic intersection of{' '}
          <M>{String.raw`V(y^2 - x^2)`}</M> and <M>{String.raw`V(y)`}</M> in{' '}
          <M>{String.raw`\A^2`}</M>. Draw a picture. (Did you expect the intersection to have
          multiplicity one or multiplicity two?) Hence show that if <M>{String.raw`X`}</M>,{' '}
          <M>{String.raw`Y`}</M>, and <M>{String.raw`Z`}</M> are closed subschemes of{' '}
          <M>{String.raw`W`}</M>, then{' '}
          <M>{String.raw`(X \cap Z) \cup (Y \cap Z) \neq (X \cup Y) \cap Z`}</M> in general. In
          particular, not all properties of intersection and union carry over from sets to schemes.
        </p>
      </Exercise>

      <Expand kind="widget" title="Intersect, then union — or union, then intersect?">
        <p>
          The three settings below are parts (b) and (d) of Exercise 8.1.J. The middle and right
          settings have the same underlying set and the same three curves, but different scheme
          structures; that is the whole content of “distributivity fails”.
        </p>
        <IntersectionWidget />
      </Expand>

      <Exercise num="8.1.K" star={1} title="Hard exercise (not used later)">
        <p>
          In the literature, the usual definition of a closed embedding is a morphism{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> such that <M>{String.raw`\pi`}</M> induces a
          homeomorphism of the underlying topological space of <M>{String.raw`X`}</M> onto a closed
          subset of the topological space of <M>{String.raw`Y`}</M>, and the induced map{' '}
          <M>{String.raw`\pi^{\sharp}\colon \sO_Y \to \pi_* \sO_X`}</M> of sheaves on{' '}
          <M>{String.raw`Y`}</M> is surjective. (By “surjective” we mean that the ring homomorphism
          on <C id="stalk">stalks</C> is surjective.) Show that this definition agrees with the one
          given above. (To show that our definition involving surjectivity on the level of affine
          open sets implies this definition, you can use the fact that surjectivity of a morphism of
          sheaves can be checked on a suitably chosen base,{' '}
          <Ref to="/ch02#n2.5.E">Exercise 2.5.E</Ref>.)
        </p>
      </Exercise>

      <p>
        We have now defined the analog of open subsets and closed subsets in the land of schemes.
        Their definition is slightly less “symmetric” than in the classical topological setting: the
        “complement” of a closed subscheme is a unique open subscheme, but there are many
        “complementary” closed subschemes to a given open subscheme in general. (We will soon define
        one that is “best”, that has a reduced structure,{' '}
        <Ref to="/ch08#s8.3">§8.3.9</Ref>.)
      </p>

      <p>
        <RunIn>8.1.2. Locally closed embeddings and locally closed subschemes.</RunIn>
      </p>

      <p>
        Now that we have defined analogs of open and closed subsets, it is natural to define the
        analog of <C id="locally-closed-subset">locally closed subsets</C>. Recall that locally
        closed subsets are intersections of open subsets and closed subsets. Hence they are closed
        subsets of open subsets, or equivalently open subsets of closed subsets. The analog of these
        equivalences will be a little problematic in the land of schemes.
      </p>

      <p>
        We say a morphism <M>{String.raw`\pi\colon X \to Y`}</M> is a{' '}
        <strong><C id="locally-closed-embedding">locally closed embedding</C></strong> (or{' '}
        <strong>locally closed immersion</strong>) if <M>{String.raw`\pi`}</M> can be factored into
      </p>
      <MD>{String.raw`X \xrightarrow{\ \rho\ } Z \xrightarrow{\ \tau\ } Y`}</MD>
      <p>
        where <M>{String.raw`\rho`}</M> is a closed embedding and <M>{String.raw`\tau`}</M> is an
        open embedding. For example, the morphism{' '}
        <M>{String.raw`\Spec k[t,t^{-1}] \to \Spec k[x,y]`}</M> given by{' '}
        <M>{String.raw`(x,y) \mapsto (t,0)`}</M> is a locally closed embedding (Figure 8.1). The
        symbol <M>{String.raw`\into`}</M> is often used to indicate that a morphism is a locally
        closed embedding.
      </p>

      <Fig id="8.1" />

      <Expand kind="widget" title="Slide along the punctured line">
        <p>
          The picture is the punctured <M>{String.raw`x`}</M>-axis inside the plane. It is closed
          inside the open set <M>{String.raw`D(x)`}</M>, and open inside the closed set{' '}
          <M>{String.raw`V(y)`}</M>: the two orders of the factorisation.
        </p>
        <LocallyClosedWidget />
      </Expand>

      <p>
        (Warning: The term <em>immersion</em> is often used instead of{' '}
        <em>locally closed embedding</em> or <em>locally closed immersion</em>, but this is unwise
        terminology, for reasons that already arose for closed embeddings in Definition 8.1.1: The
        differential geometric notion of immersion is closer to what algebraic geometers call
        unramified, which we will define in <Ref to="/ch21#s21.6">§21.6</Ref>. Also, the naked term{' '}
        <em>embedding</em> should be avoided, because it is needlessly imprecise.)
      </p>

      <p>
        If <M>{String.raw`X`}</M> is a subset of <M>{String.raw`Y`}</M> (and{' '}
        <M>{String.raw`\pi`}</M> on the level of sets is the inclusion), we say{' '}
        <M>{String.raw`X`}</M> is a{' '}
        <strong>locally closed subscheme</strong> of <M>{String.raw`Y`}</M>.
      </p>

      <Exercise num="8.1.L" title="Easy">
        <p>Show that locally closed embeddings are locally of finite type.</p>
      </Exercise>

      <p>
        At this point, you could define the intersection of two locally closed embeddings in a
        scheme <M>{String.raw`X`}</M> (which will also be a locally closed embedding in{' '}
        <M>{String.raw`X`}</M>). But it would be awkward, as you would have to show that your
        construction is independent of the factorizations of each locally closed embedding into a
        closed embedding and an open embedding. Instead, we wait until{' '}
        <Ref to="/ch09#n9.2.C">Exercise 9.2.C</Ref>, when recognizing the intersection as a{' '}
        <C id="fibered-product">fibered product</C> will make this easier.
      </p>

      <p>
        Clearly an open subscheme <M>{String.raw`U`}</M> of a closed subscheme{' '}
        <M>{String.raw`V`}</M> of <M>{String.raw`X`}</M> can be interpreted as a closed subscheme of
        an open subscheme: as the topology on <M>{String.raw`V`}</M> is induced from the topology on{' '}
        <M>{String.raw`X`}</M>, the underlying set of <M>{String.raw`U`}</M> is the intersection of
        some open subset <M>{String.raw`U'`}</M> on <M>{String.raw`X`}</M> with{' '}
        <M>{String.raw`V`}</M>. We can take <M>{String.raw`V' = V \cap U'`}</M>, and then{' '}
        <M>{String.raw`V' \to U'`}</M> is a closed embedding, and <M>{String.raw`U' \to X`}</M> is
        an open embedding.
      </p>

      <p>
        It is not clear that a closed subscheme <M>{String.raw`V'`}</M> of an open subscheme{' '}
        <M>{String.raw`U'`}</M> can be expressed as an open subscheme of a closed subscheme{' '}
        <M>{String.raw`V`}</M>. In the category of topological spaces, we would take{' '}
        <M>{String.raw`V`}</M> as the closure of <M>{String.raw`V'`}</M>, so we are now motivated to
        define the analogous construction, which will give us an excuse to introduce several related
        ideas, in <Ref to="/ch08#s8.3">§8.3</Ref>. We will then resolve this issue in good cases
        (e.g., if <M>{String.raw`X`}</M> is <C id="noetherian-scheme">Noetherian</C>) in Exercise
        8.3.C.
      </p>

      <p>We formalize our discussion in an exercise.</p>

      <Exercise num="8.1.M">
        <p>
          Suppose <M>{String.raw`V \to X`}</M> is a morphism. Consider three conditions:
        </p>
        <p style={{ paddingLeft: '1.5rem' }}>
          (i) <M>{String.raw`V`}</M> is the intersection of an open subscheme of{' '}
          <M>{String.raw`X`}</M> and a closed subscheme of <M>{String.raw`X`}</M> (you will have to
          define the meaning of “intersection” here, see{' '}
          <Ref to="/ch07#n7.1.B">Exercise 7.1.B</Ref>, or else see the hint below).
        </p>
        <p style={{ paddingLeft: '1.5rem' }}>
          (ii) <M>{String.raw`V`}</M> is an open subscheme of a closed subscheme of{' '}
          <M>{String.raw`X`}</M>, i.e., it factors into an open embedding followed by a closed
          embedding.
        </p>
        <p style={{ paddingLeft: '1.5rem' }}>
          (iii) <M>{String.raw`V`}</M> is a closed subscheme of an open subscheme of{' '}
          <M>{String.raw`X`}</M>, i.e., <M>{String.raw`V`}</M> is a locally closed embedding.
        </p>
        <p>
          Show that (i) and (ii) are equivalent, and both imply (iii). (Remark: (iii) does{' '}
          <em>not</em> always imply (i) and (ii), see the pathological example{' '}
          <Cite k="Stacks" at="tag 01QW" />.) Hint: It may be helpful to think of the problem as
          follows. You might hope to think of a locally closed embedding as a fibered diagram
        </p>
        <Diagram
          nodes={[
            { id: 'V', at: [0, 0], label: 'V' },
            { id: 'K', at: [1, 0], label: 'K' },
            { id: 'U', at: [0, 1], label: 'U' },
            { id: 'X', at: [1, 1], label: 'X.' },
          ]}
          arrows={[
            { from: 'V', to: 'K', label: 'open emb.' },
            { from: 'V', to: 'U', label: 'closed emb.' },
            { from: 'K', to: 'X', label: 'closed emb.' },
            { from: 'U', to: 'X', label: 'open emb.' },
          ]}
        />
        <p>
          Interpret (i) as the existence of the diagram. Interpret (ii) as this diagram minus the
          lower left corner. Interpret (iii) as the diagram minus the upper right corner.
        </p>
      </Exercise>

      <Expand kind="widget" title="Knock a corner off the square">
        <p>
          Each of the three conditions is the same square with a different corner deleted. Removing
          a corner is easy; putting one back is the mathematics.
        </p>
        <LocallyClosedSquareWidget />
      </Expand>

      <Exercise num="8.1.N">
        <p>
          Show that the composition of two locally closed embeddings is a locally closed embedding.
          (Hint: you might use (ii) implies (iii) in the previous exercise.)
        </p>
      </Exercise>

      <p>
        <RunIn>8.1.3.</RunIn>
        <em>Unimportant remark.</em> It may feel odd that in the definition of a locally closed
        embedding, we had to make a choice (as a composition of a closed embedding followed by an
        open embedding, rather than vice versa), but this type of issue comes up earlier: a
        subquotient of a group can be defined as the quotient of a subgroup, or a subgroup of a
        quotient. Which is the right definition? Or are they the same? (Hint: compositions of two
        subquotients should certainly be a subquotient, cf. Exercise 8.1.N.)
      </p>
    </Section>
  )
}
