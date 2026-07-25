import { useState } from 'react'
import {
  Section, M, EqTag, C, Expand, Definition, Exercise, Fig, RunIn, Ref,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Stepper,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

type SingKind = 'node' | 'cusp' | 'tacnode' | 'triple' | 'ordinary' | 'smooth'

/** The gallery of curve singularities of Definitions 29.3.1 and 29.3.3. */
function SingularityGalleryWidget() {
  const [kind, setKind] = useState<SingKind>('node')
  const [m, setM] = useState(4)
  const [showBranches, setShowBranches] = useState(true)
  const data: Record<SingKind, { eq: string, formal: string, delta: string }> = {
    smooth: { eq: 'y = x^2', formal: 'k[[x,y]]/(y) \\cong k[[x]]', delta: '0' },
    node: { eq: 'y^2 - x^2 - x^3', formal: 'k[[x,y]]/(xy)', delta: '1' },
    cusp: { eq: 'y^2 - x^3', formal: 'k[[x,y]]/(y^2-x^3)', delta: '1' },
    tacnode: { eq: 'y^2 - x^4', formal: 'k[[x,y]]/(y^2-x^4)', delta: '2' },
    triple: { eq: 'y^3 - x^3', formal: 'k[[x,y]]/(y^3-x^3)', delta: '3' },
    ordinary: { eq: 'f \\ \\text{homogeneous of degree } m', formal: 'k[[x,y]]/(f)', delta: '\\binom{m}{2}' },
  }
  const lines = (n: number) =>
    Array.from({ length: n }, (_, i) => Math.tan((Math.PI * (i + 0.5)) / n - Math.PI / 2))
  return (
    <WidgetFrame
      title="A gallery of curve singularities"
      onReset={() => { setKind('node'); setM(4); setShowBranches(true) }}
      caption={
        <>
          Definitions 29.3.1 and 29.3.3 say a point is a node / cusp / tacnode / triple point exactly
          when its <em>completed</em> local ring matches the model. The real picture on the left is a
          hint, not the definition: over <M>{String.raw`\overline{k}`}</M> the node{' '}
          <M>{String.raw`y^2 = x^2+x^3`}</M> and the model{' '}
          <M>{String.raw`xy = 0`}</M> have isomorphic completions even though they look different in
          the plane.
        </>
      }
    >
      <Row>
        <Choice
          value={kind}
          onChange={setKind}
          options={[
            { value: 'smooth', label: 'smooth' },
            { value: 'node', label: 'node' },
            { value: 'cusp', label: 'cusp' },
            { value: 'tacnode', label: 'tacnode' },
            { value: 'triple', label: 'triple point' },
            { value: 'ordinary', label: 'ordinary m-fold' },
          ]}
        />
      </Row>
      <Row>
        {kind === 'ordinary' && <Stepper label="m" value={m} onChange={setM} min={2} max={7} />}
        <Toggle label="show the formal branches" value={showBranches} onChange={setShowBranches} />
        <Readout label="δ-invariant" value={<M>{String.raw`${data[kind].delta}`}</M>} />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.5, 1.5]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        {kind === 'smooth' && <Curve f={(x) => x * x - 0.6} />}
        {kind === 'node' && (
          <>
            <Curve f={(x) => (x >= -1 ? Math.sqrt(x * x + x * x * x) : NaN)} />
            <Curve f={(x) => (x >= -1 ? -Math.sqrt(x * x + x * x * x) : NaN)} />
            {showBranches && <Seg from={[-1.1, -1.1]} to={[1.1, 1.1]} stroke="#0d9488" dash="4 3" />}
            {showBranches && <Seg from={[-1.1, 1.1]} to={[1.1, -1.1]} stroke="#0d9488" dash="4 3" />}
          </>
        )}
        {kind === 'cusp' && (
          <ParamCurve x={(t) => t * t} y={(t) => t * t * t} t0={-1.15} t1={1.15} />
        )}
        {kind === 'tacnode' && (
          <>
            <Curve f={(x) => x * x} />
            <Curve f={(x) => -x * x} />
            {showBranches && <Seg from={[-1.5, 0]} to={[1.5, 0]} stroke="#0d9488" dash="4 3" />}
          </>
        )}
        {(kind === 'triple' || kind === 'ordinary') && (
          <>
            {lines(kind === 'triple' ? 3 : m).map((s, i) => (
              <Seg
                key={i}
                from={[-1.4, Number.isFinite(s) ? -1.4 * s : 0]}
                to={[1.4, Number.isFinite(s) ? 1.4 * s : 0]}
                stroke="#7c3aed"
                width={2}
              />
            ))}
            {!Number.isFinite(lines(kind === 'triple' ? 3 : m)[0]) && (
              <Seg from={[0, -1.4]} to={[0, 1.4]} stroke="#7c3aed" width={2} />
            )}
          </>
        )}
        <Dot x={0} y={0} label="p" />
        {kind === 'cusp' && <Note x={0.15} y={-1.3}>one branch, but not smooth</Note>}
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        Equation: <M>{String.raw`${data[kind].eq}`}</M>. Completed local ring:{' '}
        <M>{String.raw`\widehat{\sO_{X,p}} \cong ${data[kind].formal}`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Blowing up the formal model of a node separates the two branches. */
function BlowUpNodeWidget() {
  const [t, setT] = useState(0)
  return (
    <WidgetFrame
      title="Blowing up Spec k[[x,y]]/(xy)"
      onReset={() => setT(0)}
      caption={
        <>
          Exercise 29.3.D. On the formal model the node is literally two coordinate axes glued at the
          origin; the blow-up pulls the two branches apart onto the exceptional{' '}
          <M>{String.raw`\P^1`}</M>, meeting it at the two distinct points{' '}
          <M>{String.raw`[1:0]`}</M> and <M>{String.raw`[0:1]`}</M>. That is why{' '}
          <M>{String.raw`\beta^{-1}(p)`}</M> is “two reduced smooth points”.
        </>
      }
    >
      <Row>
        <Slider label={<>separate</>} value={t} onChange={setT} min={0} max={1} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="β⁻¹(p)" value={t > 0.02 ? '2 reduced points' : '1 node'} />
      </Row>
      <Plot xDomain={[-1.5, 1.5]} yDomain={[-1.5, 1.5]} height={230}>
        <Axes grid />
        <Seg from={[-1.4, -1.4 - 0.9 * t]} to={[1.4, 1.4 + 0.9 * t]} stroke="#7c3aed" width={2} />
        <Seg from={[-1.4, 1.4 + 0.9 * t]} to={[1.4, -1.4 - 0.9 * t]} stroke="#0d9488" width={2} />
        {t > 0.02 && <Seg from={[-1.45, 0]} to={[1.45, 0]} stroke="#a8a29e" width={2.5} />}
        {t > 0.02 && <Note x={-1.4} y={0.12}>exceptional P¹</Note>}
        <Dot x={-1.4 * t * 0.5} y={0} hollow={t > 0.02} />
        <Dot x={1.4 * t * 0.5} y={0} hollow={t > 0.02} />
      </Plot>
      <p className="text-[12.5px] text-stone-600">
        Completion is flat (Theorem 29.2.6(a)) and blowing up commutes with flat base change, so this
        picture on the formal model really does compute <M>{String.raw`\beta^{-1}(p)`}</M>.
      </p>
    </WidgetFrame>
  )
}

/** Split versus non-split nodes: x² + y² over R and over C. */
function SplitNodeWidget() {
  const [split, setSplit] = useState(false)
  return (
    <WidgetFrame
      title="Split and non-split nodes"
      onReset={() => setSplit(false)}
      caption={
        <>
          Over <M>{String.raw`\R`}</M> the origin of{' '}
          <M>{String.raw`\Spec \R[x,y]/(x^2+y^2)`}</M> is an isolated real point — the two tangent
          directions <M>{String.raw`y = \pm i x`}</M> are conjugate, not defined over{' '}
          <M>{String.raw`\R`}</M>. Base change to <M>{String.raw`\C`}</M> and the two branches
          appear. Vakil calls the first a <em>non-split node</em> and the second a{' '}
          <em>split node</em>.
        </>
      }
    >
      <Row>
        <Choice
          value={split ? 'C' : 'R'}
          onChange={(v) => setSplit(v === 'C')}
          options={[{ value: 'R', label: 'over ℝ' }, { value: 'C', label: 'after ⊗ℂ' }]}
        />
        <Readout label="branches through p" value={split ? 'y = ix, y = −ix' : 'none visible'} />
        <Readout label="node?" value={split ? 'split node' : 'non-split node'} />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.5, 1.5]} height={200}>
        <Axes grid xLabel="x" yLabel="y" />
        {split && <Seg from={[-1.4, -1.4]} to={[1.4, 1.4]} stroke="#7c3aed" width={2} />}
        {split && <Seg from={[-1.4, 1.4]} to={[1.4, -1.4]} stroke="#0d9488" width={2} />}
        <Dot x={0} y={0} label="p" />
        {!split && <Note x={0.2} y={-1.2}>the only real point of x² + y² = 0</Note>}
      </Plot>
    </WidgetFrame>
  )
}

/** Genus of a nodal curve by counting holes — the trick of Exercise 29.3.I. */
function NodalGenusWidget() {
  const [comps, setComps] = useState(3)
  const [nodes, setNodes] = useState(5)
  const [gsum, setGsum] = useState(5)
  const pa = gsum + nodes - comps + 1
  return (
    <WidgetFrame
      title="Count the holes: pₐ of a connected nodal curve"
      onReset={() => { setComps(3); setNodes(5); setGsum(5) }}
      caption={
        <>
          For a connected nodal curve, resolving each node drops the arithmetic genus by{' '}
          <M>{String.raw`1`}</M> (Exercise 29.3.F), and a disjoint union of{' '}
          <M>{String.raw`c`}</M> smooth curves of genera <M>{String.raw`g_i`}</M> has{' '}
          <M>{String.raw`p_a = \sum g_i - c + 1`}</M>. Running that backwards gives{' '}
          <M>{String.raw`p_a = \sum g_i + \delta - c + 1`}</M>, which is exactly the number of holes
          you see in the sketch. Figure 29.1 is the case{' '}
          <M>{String.raw`\sum g_i = 5`}</M>, <M>{String.raw`\delta = 5`}</M>,{' '}
          <M>{String.raw`c = 3`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label="components c" value={comps} onChange={setComps} min={1} max={6} />
        <Stepper label="nodes δ" value={nodes} onChange={setNodes} min={0} max={12} />
        <Stepper label="Σ gᵢ" value={gsum} onChange={setGsum} min={0} max={10} />
      </Row>
      <Row>
        <Readout label="pₐ = Σgᵢ + δ − c + 1" value={pa} />
        <Readout label="Figure 29.1" value={comps === 3 && nodes === 5 && gsum === 5 ? 'matches — genus 8' : '—'} />
      </Row>
      <div className="mt-2 flex flex-wrap items-center gap-1">
        {Array.from({ length: Math.max(0, pa) }, (_, i) => (
          <span key={i} className="inline-block h-5 w-5 rounded-full border-2 border-violet-500" />
        ))}
        {pa <= 0 && <span className="text-[12.5px] text-stone-600">no holes</span>}
      </div>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Each circle is one visible “hole” in the sketch.
      </p>
    </WidgetFrame>
  )
}

/** The three sketches of Figure 29.2, as formulas you can turn. */
function ThreeSketchesWidget() {
  const [which, setWhich] = useState<'plane' | 'quadric' | 'hirz'>('plane')
  const [d, setD] = useState(4)
  const [a, setA] = useState(4)
  const [b, setB] = useState(3)
  const g =
    which === 'plane' ? ((d - 1) * (d - 2)) / 2
      : which === 'quadric' ? (a - 1) * (b - 1)
        : 3
  const N = which === 'plane' ? d : which === 'quadric' ? a + b : 4
  const lines: { from: [number, number]; to: [number, number] }[] = []
  if (which === 'plane') {
    for (let i = 0; i < d; i++) {
      const th = (Math.PI * i) / d + 0.35
      const c = 0.35 * Math.cos(2.1 * i)
      lines.push({
        from: [-1.5, (-1.5 - c) * Math.tan(th) > 2 ? 2 : Math.tan(th) * -1.5 + c],
        to: [1.5, Math.tan(th) * 1.5 + c],
      })
    }
  } else if (which === 'quadric') {
    for (let i = 0; i < a; i++) lines.push({ from: [-1.2 + (2.4 * i) / Math.max(1, a - 1), -1.3], to: [-1.2 + (2.4 * i) / Math.max(1, a - 1), 1.3] })
    for (let j = 0; j < b; j++) lines.push({ from: [-1.4, -1.1 + (2.2 * j) / Math.max(1, b - 1)], to: [1.4, -1.1 + (2.2 * j) / Math.max(1, b - 1)] })
  } else {
    lines.push({ from: [-0.55, -1.3], to: [-0.55, 1.3] })
    lines.push({ from: [0.55, -1.3], to: [0.55, 1.3] })
  }
  return (
    <WidgetFrame
      title="Reading a genus off a degenerate sketch"
      onReset={() => { setWhich('plane'); setD(4); setA(4); setB(3) }}
      caption={
        <>
          Arithmetic genus is constant in <C id="flat-morphism">flat families</C> (Crucial
          Exercise 24.7.B), so we may degenerate any curve in the linear system to a union of lines
          (or of rulings), where the holes can simply be counted. Figure 29.2 is the case{' '}
          <M>{String.raw`d = 4`}</M>, <M>{String.raw`\sO(4,3)`}</M>, and{' '}
          <M>{String.raw`2C + 2F`}</M> on <M>{String.raw`\F_2`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'plane', label: 'plane curve' },
            { value: 'quadric', label: 'O(a,b) on P¹×P¹' },
            { value: 'hirz', label: '2C + 2F on F₂' },
          ]}
        />
      </Row>
      <Row>
        {which === 'plane' && <Slider label={<M>{String.raw`d`}</M>} value={d} onChange={setD} min={1} max={7} />}
        {which === 'quadric' && <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={1} max={6} />}
        {which === 'quadric' && <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={1} max={6} />}
        <Readout label="pieces" value={which === 'hirz' ? '2 fibres + a conic' : N} />
        <Readout
          label="arithmetic genus"
          value={which === 'plane' ? `(d−1)(d−2)/2 = ${g}` : which === 'quadric' ? `(a−1)(b−1) = ${g}` : '3'}
        />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.5, 1.5]} height={220}>
        {lines.map((l, i) => <Seg key={i} from={l.from} to={l.to} stroke="#1c1917" width={1.6} />)}
        {which === 'hirz' && (
          <>
            <Curve f={(x) => 0.9 - 0.9 * x * x} stroke="#1c1917" width={1.6} />
            <Curve f={(x) => -0.9 + 0.9 * x * x} stroke="#1c1917" width={1.6} />
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S293() {
  return (
    <Section num="29.3" title="Defining types of singularities">
      <p>
        Singularities are best defined in terms of completions. As an important first example, we
        finally define “node”.
      </p>

      <Definition num="29.3.1">
        <p>
          Suppose <M>{String.raw`X`}</M> is a dimension <M>{String.raw`1`}</M>{' '}
          <C id="variety">variety</C> over <M>{String.raw`\overline{k}`}</M>, and{' '}
          <M>{String.raw`p \in X`}</M> is a closed point. We say that <M>{String.raw`X`}</M> has a{' '}
          <strong><C id="node">node</C></strong> at <M>{String.raw`p`}</M> if the completion of{' '}
          <M>{String.raw`\sO_{X,p}`}</M> at <M>{String.raw`\fm_{X,p}`}</M> is isomorphic (as
          topological rings) to <M>{String.raw`\overline{k}[[x,y]]/(xy)`}</M>.
        </p>
      </Definition>

      <Exercise num="29.3.A">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M> and{' '}
          <M>{String.raw`\operatorname{char} k \neq 2`}</M>. Show that the curve in{' '}
          <M>{String.raw`\A^2_k`}</M> cut out by <M>{String.raw`(y^2 - x^2 - x^3)`}</M>, (which we
          have been studying repeatedly since Figure 7.4) has a node at the origin.
        </p>
      </Exercise>

      <Exercise num="29.3.B">
        <p>
          Suppose <M>{String.raw`k = \overline{k}`}</M> and{' '}
          <M>{String.raw`\operatorname{char} k \neq 2`}</M>, and we have{' '}
          <M>{String.raw`f(x,y) \in k[x,y]`}</M>. Show that{' '}
          <M>{String.raw`\Spec k[x,y]/(f(x,y))`}</M> has a node at the origin if and only if{' '}
          <M>{String.raw`f`}</M> has no terms of degree <M>{String.raw`0`}</M> or{' '}
          <M>{String.raw`1`}</M>, and the degree <M>{String.raw`2`}</M> terms are not a perfect
          square. (This generalizes Exercise 29.3.A.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn through the models">
        <p>
          The definition looks austere because it is: a singularity type is <em>declared</em> by
          naming a completed local ring. Everything else — the number of branches, the tangent
          directions, the <M>{String.raw`\delta`}</M>-invariant — is read off that ring. Compare the
          models side by side.
        </p>
        <SingularityGalleryWidget />
      </Expand>

      <p>
        The definition of node outside the case of varieties over algebraically closed fields is more
        problematic, and we give some possible ways forward. For varieties over a
        non-<C id="algebraically-closed-field">algebraically closed field</C>{' '}
        <M>{String.raw`k`}</M>, one can always <C id="base-change">base change</C> to the closure{' '}
        <M>{String.raw`\overline{k}`}</M>. As an alternative approach, if <M>{String.raw`p`}</M> is
        a <M>{String.raw`k`}</M>-valued point of a variety over <M>{String.raw`k`}</M> (not
        necessarily algebraically closed), then we could take the same Definition 29.3.1; this might
        reasonably be called a <em>split node</em>, because the branches (or more precisely, the
        tangent directions) are distinguished. Those singularities that are not split nodes, but
        which become nodes after base change to <M>{String.raw`\overline{k}`}</M> (such as the origin
        in <M>{String.raw`\Spec \R[x,y]/(x^2+y^2)`}</M>) might reasonably be called{' '}
        <em>non-split nodes</em>.
      </p>

      <Expand kind="widget" title="A node you cannot see">
        <p>
          The split/non-split distinction is invisible in the real picture until you base change.
          Flip the switch.
        </p>
        <SplitNodeWidget />
      </Expand>

      <p>
        <RunIn>29.3.2. Other singularities.</RunIn> We may define other singularities similarly. To
        avoid complications, we do so over an algebraically closed field.
      </p>

      <Definition num="29.3.3">
        <p>
          Suppose <M>{String.raw`X`}</M> is a variety over <M>{String.raw`\overline{k}`}</M>, and{' '}
          <M>{String.raw`p`}</M> is a closed point of <M>{String.raw`X`}</M>, where{' '}
          <M>{String.raw`\operatorname{char} k \neq 2, 3`}</M>. We say that <M>{String.raw`X`}</M>{' '}
          has a <strong><C id="cusp">cusp</C></strong> (resp.{' '}
          <strong><C id="tacnode">tacnode</C>, triple point</strong>) at <M>{String.raw`p`}</M> if{' '}
          <M>{String.raw`\widehat{\sO_{X,p}}`}</M> is isomorphic to the completion of the curve{' '}
          <M>{String.raw`\Spec \overline{k}[x,y]/(y^2-x^3)`}</M> (resp.{' '}
          <M>{String.raw`\Spec \overline{k}[x,y]/(y^2-x^4)`}</M>,{' '}
          <M>{String.raw`\Spec \overline{k}[x,y]/(y^3-x^3)`}</M>). We say that{' '}
          <M>{String.raw`X`}</M> has an{' '}
          <strong>ordinary multiple point of multiplicity <M>{String.raw`m`}</M></strong>, or{' '}
          <strong>ordinary <M>{String.raw`m`}</M>-fold point</strong>, if{' '}
          <M>{String.raw`\widehat{\sO_{X,p}}`}</M> is isomorphic to the completion of the curve{' '}
          <M>{String.raw`\Spec \overline{k}[x,y]/(f(x,y))`}</M> where <M>{String.raw`f`}</M> is a{' '}
          <C id="homogeneous-polynomial">homogeneous polynomial</C> of degree{' '}
          <M>{String.raw`m`}</M> with no repeated roots. (You can see quickly that an ordinary
          2-fold point — or <em>ordinary double point</em> — is precisely a node, and an ordinary
          3-fold point is a triple point.)
        </p>
      </Definition>

      <Exercise num="29.3.C" title="trivial">
        <p>
          (For this exercise, work over an algebraically closed field for simplicity.) Define{' '}
          <M>{String.raw`A_n`}</M> curve singularity (see <Ref to="/ch22#s22.4">§22.4.4</Ref>).
          Define <M>{String.raw`A_n`}</M> surface singularity (see Exercise 22.4.F). Define{' '}
          <M>{String.raw`D_n`}</M>, <M>{String.raw`E_6`}</M>, <M>{String.raw`E_7`}</M>, and{' '}
          <M>{String.raw`E_8`}</M> surface and curve singularities (see Remark 22.4.5).
        </p>
      </Exercise>

      <p>
        <RunIn>29.3.4. Using this definition.</RunIn> We now give an example of how this definition
        can be used.
      </p>

      <Exercise num="29.3.D">
        <p>
          Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`\overline{k}`}</M>-variety with a node
          at a closed point <M>{String.raw`p`}</M>. Show that the{' '}
          <C id="blow-up">blow up</C> of <M>{String.raw`X`}</M> at <M>{String.raw`p`}</M> yields a
          morphism <M>{String.raw`\beta \colon \widetilde{X} \to X`}</M>, where the{' '}
          <C id="exceptional-divisor">exceptional divisor</C>{' '}
          <M>{String.raw`\beta^{-1}(p)`}</M> consists of two{' '}
          <C id="reduced-scheme">reduced</C> smooth points. Hint: use the fact that completion is
          flat (Theorem 29.2.6(a)), and that blowing up commutes with{' '}
          <C id="flat-morphism">flat base change</C> (Exercise 24.2.P(a)), to turn this into a
          calculation on the “formal model” of the node,{' '}
          <M>{String.raw`\Spec k[[x,y]]/(xy)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Pull the two branches apart">
        <p>
          This is the payoff of the whole section: a definition phrased in completions becomes a
          computation you can actually do, because the formal model is two coordinate axes and
          nothing else.
        </p>
        <BlowUpNodeWidget />
      </Expand>

      <Exercise num="29.3.E">
        <p>
          Continuing the terminology of the previous exercise, describe an exact sequence
        </p>
        <EqTag tag="29.3.4.1">{String.raw`0 \to \sO_X \to \beta_* \sO_{\widetilde{X}} \to \sO_p \to 0.`}</EqTag>
        <p>
          Hint: cohomology commutes with flat base change, Theorem 24.2.8 (or more simply, the affine
          case version Exercise 18.8.B(b)).
        </p>
      </Exercise>

      <Exercise num="29.3.F">
        <p>
          We continue the terminology of the previous two exercises. If <M>{String.raw`X`}</M> is a
          pure-dimensional reduced projective curve, show that{' '}
          <M>{String.raw`p_a(X) = p_a(\widetilde{X}) + 1`}</M>.
        </p>
      </Exercise>

      <p>
        Thus “resolving a node” of a curve reduces the{' '}
        <C id="arithmetic-genus">arithmetic genus</C> of the curve by <M>{String.raw`1`}</M>. If you
        wish, you can readily show that “resolving a cusp” reduces the genus by{' '}
        <M>{String.raw`1`}</M>, and “resolving a tacnode” reduces the genus by{' '}
        <M>{String.raw`2`}</M>. In general, for each type of curve singularity, the contribution it
        makes to the genus — the difference between the genus of the curve and that of its{' '}
        <C id="normalization">normalization</C>, when the curve is projective — is called the{' '}
        <strong><M>{String.raw`\delta`}</M>-invariant</strong>. Thus <M>{String.raw`\delta`}</M> for
        a node or cusp is <M>{String.raw`1`}</M>, and <M>{String.raw`\delta`}</M> for a tacnode is{' '}
        <M>{String.raw`2`}</M>.
      </p>

      <Exercise num="29.3.G">
        <p>
          Show that for <em>any</em> singularity type (other than a smooth point),{' '}
          <M>{String.raw`\delta > 0`}</M>.
        </p>
      </Exercise>

      <Exercise num="29.3.H">
        <p>
          Show that a reduced irreducible degree <M>{String.raw`d`}</M> plane curve can have at most{' '}
          <M>{String.raw`\binom{d-1}{2}`}</M> singularities.
        </p>
      </Exercise>

      <Exercise num="29.3.I">
        <p>
          Here is a trick for speedily working out the genus of a nodal (projective reduced) curve
          when it comes up in examples. (The description will be informal.) Assuming it is possible,
          draw a sketch on a piece of paper (i.e., the real plane) where nodes “look like nodes”, and
          a curve of <C id="genus">genus</C> <M>{String.raw`g`}</M> is drawn with{' '}
          <M>{String.raw`g`}</M> holes, as in Figure 29.1. (In Figure 29.1, we see three{' '}
          <C id="irreducible-component">irreducible components</C>, of geometric genus{' '}
          <M>{String.raw`0`}</M>, <M>{String.raw`2`}</M>, and <M>{String.raw`3`}</M> respectively.
          The first two components are smooth, while the third meets itself twice. There are also
          three additional nodes, joining each pair of the irreducible components.) Then if the curve
          is <C id="connected">connected</C>, count the number of holes visible in the picture. Prove
          that this recipe works. (Feel free to figure out what to do if the curve is not connected.)
        </p>
      </Exercise>

      <Fig id="29.1" />

      <Expand kind="widget" title="Count the holes yourself">
        <p>
          The recipe is bookkeeping: each node you resolve costs one unit of arithmetic genus, and
          each extra connected piece costs another. Set the three counters to Figure 29.1’s values
          (three components, geometric genera <M>{String.raw`0, 2, 3`}</M>, five nodes) and you
          should read off <M>{String.raw`8`}</M>.
        </p>
        <NodalGenusWidget />
      </Expand>

      <p>
        This can be quite useful. For example, the sketches in Figure 29.2 can remind you that a
        degree <M>{String.raw`d`}</M> plane curve has arithmetic genus{' '}
        <M>{String.raw`\binom{d-1}{2}`}</M>, the curve on <M>{String.raw`\P^1 \times \P^1`}</M>{' '}
        coming from a section of <M>{String.raw`\sO(a,b)`}</M> (§16.4.8) has genus{' '}
        <M>{String.raw`(a-1)(b-1)`}</M>, and a curve in class <M>{String.raw`2C + 2F`}</M> on the{' '}
        <C id="hirzebruch-surface">Hirzebruch surface</C> <M>{String.raw`\F_2`}</M> (using the
        language of Exercise 20.2.M) has arithmetic genus <M>{String.raw`3`}</M>. In each case, we
        are taking a suitable curve in the class, taking advantage of the fact that arithmetic genus
        is constant in flat families (Crucial Exercise 24.7.B).
      </p>

      <Fig id="29.2" />

      <Expand kind="widget" title="Degenerate, then count">
        <p>
          Each of the three sketches is a maximally degenerate member of a linear system: a union of
          lines, a grid of rulings, and a pair of fibres plus a conic. Turn the parameters and watch
          the hole count track the formula.
        </p>
        <ThreeSketchesWidget />
      </Expand>

      <p>
        <RunIn>29.3.5.</RunIn> <em>Other definitions.</em> If{' '}
        <M>{String.raw`\overline{k} = \C`}</M>, then definitions of this sort agree with the analytic
        definitions (see <Ref to="/bibliography#Ar1">[Ar1, §1]</Ref>). For example, a complex
        algebraic curve singularity is a node if and only if it is <em>analytically</em> isomorphic
        to an open neighborhood of <M>{String.raw`xy = 0`}</M> in <M>{String.raw`\C^2`}</M>. There is
        also a notion of isomorphism “étale-locally”, which we do not define here. Once again, this
        leads to the same definition of these types of singularities (see{' '}
        <Ref to="/bibliography#Ar2">[Ar2, §2]</Ref>).
      </p>
    </Section>
  )
}
