import { useState } from 'react'
import {
  M, MD, Section, Proposition, Lemma, Corollary, Theorem, Proof, Exercise, C, Expand, RunIn, Cite,
  WidgetFrame, Row, Choice, Toggle, Slider, Readout, NumberLine, Plot, Axes, Dot, ParamCurve, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Fibers vs geometric fibers of the parabola over Q. */
function GeometricFiberWidget() {
  const [pt, setPt] = useState<'1' | '0' | '-1' | 'gen'>('-1')
  const [geom, setGeom] = useState(false)
  const nPlain = pt === '1' ? 2 : 1
  const n = geom ? (pt === '0' ? 1 : 2) : nPlain
  const marks =
    n === 2
      ? [
          { at: 0.35, label: geom ? 'y = √a' : 'point 1' },
          { at: 0.65, label: geom ? 'y = −√a' : 'point 2' },
        ]
      : [{ at: 0.5, kind: 'fuzzy' as const, label: pt === '0' ? 'doubled point' : 'one point' }]
  return (
    <WidgetFrame
      title="Fibers, then geometric fibers"
      onReset={() => { setPt('-1'); setGeom(false) }}
      caption={
        <>
          Over <M>{String.raw`\Q`}</M> the fibers of <M>{String.raw`y\mapsto y^2`}</M> look wildly
          different from point to point. After base change to an algebraically closed field they all
          become two reduced points — except over <M>{String.raw`0=[(x)]`}</M>, where the fiber is a
          doubled point no matter what field you use.
        </>
      }
    >
      <Row>
        <Choice
          value={pt}
          onChange={setPt}
          options={[
            { value: '1', label: 'over 1' },
            { value: '0', label: 'over 0' },
            { value: '-1', label: 'over −1' },
            { value: 'gen', label: 'generic' },
          ]}
        />
        <Toggle label="take the geometric fiber" value={geom} onChange={setGeom} />
        <Readout label="points" value={n} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={210}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={(s) => s * s} y={(s) => s} t0={-2} t1={2} />
        {pt === '1' && <><Dot x={1} y={1} /><Dot x={1} y={-1} /></>}
        {pt === '0' && <Dot x={0} y={0} r={6} fill="#a8a29e" />}
        {pt === '-1' && geom && <><Dot x={-1} y={1} hollow label="i" /><Dot x={-1} y={-1} hollow label="−i" /></>}
        {pt === '-1' && !geom && <Dot x={-1} y={0} hollow label="Spec Q(i)" />}
        {pt === 'gen' && <Note x={-2} y={1.9}>the generic point</Note>}
      </Plot>
      <NumberLine points={marks} label={<>{geom ? 'geometric fiber' : 'fiber over Q'}</>} />
    </WidgetFrame>
  )
}

/** The twelve statements and the implications between them. */
type RowKey = 'R' | 'I' | 'C'
const ROWNAME: Record<RowKey, string> = { R: 'reduced', I: 'irreducible', C: 'connected' }
const COLTEXT: Record<RowKey, Record<string, string>> = {
  R: {
    a: 'X_K reduced for all fields K',
    b: 'X_K reduced for all algebraically closed K — “X is geometrically reduced”',
    c: 'X_K reduced for K = k̄',
    d: 'X_K reduced for K = kᵖ, the perfect closure of k',
  },
  I: {
    a: 'X_K irreducible for all fields K',
    b: 'X_K irreducible for all algebraically closed K — “X is geometrically irreducible”',
    c: 'X_K irreducible for K = k̄',
    d: 'X_K irreducible for K = kˢ, the separable closure of k',
  },
  C: {
    a: 'X_K connected for all fields K',
    b: 'X_K connected for all algebraically closed K — “X is geometrically connected”',
    c: 'X_K connected for K = k̄',
    d: 'X_K connected for K = kˢ',
  },
}

function TwelveStatementsWidget() {
  const [row, setRow] = useState<RowKey>('R')
  const [col, setCol] = useState('a')
  const [hard, setHard] = useState(false)
  return (
    <WidgetFrame
      title="The twelve statements, and how they collapse"
      onReset={() => { setRow('R'); setCol('a'); setHard(false) }}
      caption={
        <>
          The trivial implications run <M>{String.raw`(a)\Rightarrow(b)\Rightarrow(c)`}</M> and{' '}
          <M>{String.raw`(a)\Rightarrow(d)`}</M>. Exercise 9.5.F closes half the circuit; Hard Fact
          9.5.2 supplies <M>{String.raw`(d)\Rightarrow(a)`}</M> and all four become equivalent.
        </>
      }
    >
      <Row>
        <Choice
          value={row}
          onChange={setRow}
          options={[
            { value: 'R', label: 'reduced' },
            { value: 'I', label: 'irreducible' },
            { value: 'C', label: 'connected' },
          ]}
        />
        <Choice
          value={col}
          onChange={setCol}
          options={['a', 'b', 'c', 'd'].map((c) => ({ value: c, label: `(${row}${c})` }))}
        />
        <Toggle label="assume Hard Fact 9.5.2" value={hard} onChange={setHard} />
        <Readout label="row" value={ROWNAME[row]} />
      </Row>
      <p className="mt-2 text-[14px] text-stone-800">
        <strong>({row}
        <sub>{col}</sub>)</strong> {COLTEXT[row][col]}
      </p>
      <p className="mt-1 text-[13px] text-stone-600">
        {hard
          ? `All four of (${row}a), (${row}b), (${row}c), (${row}d) are equivalent.`
          : `Known so far: (${row}a) ⇒ (${row}b) ⇒ (${row}c), (${row}a) ⇒ (${row}d), and by 9.5.F also (${row}b) ⇒ (${row}a) and (${row}c) ⇒ (${row}d).`}
      </p>
    </WidgetFrame>
  )
}

/** k(u) ⊗_{k(u^p)} k(u) is nonreduced in characteristic p. */
function InseparableWidget() {
  const [p, setP] = useState(3)
  return (
    <WidgetFrame
      title="Where reducedness dies: characteristic p"
      onReset={() => setP(3)}
      caption={
        <>
          <M>{String.raw`k(u)\otimes_{k(u^p)}k(u)\cong k(u)[t]/(t^p-u^p)=k(u)[t]/(t-u)^p`}</M> — a
          single point of multiplicity <M>{String.raw`p`}</M>. So a morphism can have reduced fibers
          and lose them after base change. This is the only way it can happen.
        </>
      }
    >
      <Row>
        <Slider label={<>characteristic <M>{String.raw`p`}</M></>} value={p} onChange={setP} min={2} max={11} />
        <Readout label="length of the fiber" value={p} />
        <Readout label="points" value={1} />
      </Row>
      <NumberLine
        points={[{ at: 0.5, kind: 'fuzzy', label: `t = u with multiplicity ${p}` }]}
        label={<>Spec k(u)[t]/(t − u)^{p}</>}
      />
      <p className="text-center text-[13px] text-stone-700">
        In characteristic 0 (or for a separable extension) the same construction gives{' '}
        <em>{p} distinct reduced points</em> instead.
      </p>
    </WidgetFrame>
  )
}

/** The tensor-finiteness trick: only finitely many a_i ever appear. */
function TensorFinitenessWidget() {
  const [n, setN] = useState(3)
  const [shrunk, setShrunk] = useState(false)
  return (
    <WidgetFrame
      title="The tensor-finiteness trick"
      onReset={() => { setN(3); setShrunk(false) }}
      caption={
        <>
          Any single element <M>{String.raw`f\in A\otimes_k B`}</M> is a{' '}
          <em>finite</em> sum <M>{String.raw`\sum a_i\otimes b_i`}</M>. So we may replace{' '}
          <M>{String.raw`A`}</M> by the subring <M>{String.raw`A'`}</M> generated by those finitely
          many <M>{String.raw`a_i`}</M> — and <M>{String.raw`A'`}</M> is finitely generated over{' '}
          <M>{String.raw`k`}</M>, where Proposition 9.5.4 applies. This one move runs through the
          proofs of 9.5.6, 9.5.10, 9.5.13, 9.5.17, 9.5.18 and 9.5.19.
        </>
      }
    >
      <Row>
        <Slider label="terms in f" value={n} onChange={setN} min={1} max={8} />
        <Toggle label="shrink A to A′" value={shrunk} onChange={setShrunk} />
        <Readout label="generators of A′" value={shrunk ? n : '∞ (A is arbitrary)'} />
        <Readout label="finite type over k?" value={shrunk ? 'yes' : 'unknown'} />
      </Row>
      <p className="mt-2 text-center font-mono text-[13px] text-stone-800">
        f = {Array.from({ length: n }, (_, i) => `a${i + 1}⊗b${i + 1}`).join(' + ')}
      </p>
      <p className="text-center font-mono text-[13px] text-violet-800">
        {shrunk
          ? `A′ = k[${Array.from({ length: n }, (_, i) => `a${i + 1}`).join(', ')}] ⊂ A`
          : 'A′ = A  (no control yet)'}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S05() {
  return (
    <Section num="9.5" title="⋆Properties not preserved by base change, and how to fix them">
      <p>
        There are some notions that you should reasonably expect to be preserved by pullback based on
        your geometric intuition. Given a family in the topological category, fibers pull back in
        reasonable ways. So for example, any pullback of a family in which all the fibers are
        irreducible will also have this property; ditto for connected. Unfortunately, both of these fail
        in algebraic geometry, as Example 9.2.3 shows:
      </p>
      <MD>{String.raw`\begin{array}{ccc}
\Spec\C\coprod\Spec\C & \longrightarrow & \Spec\C\\[2pt]
\big\downarrow & & \big\downarrow\\[2pt]
\Spec\C & \longrightarrow & \Spec\R
\end{array}`}</MD>
      <p>
        The family on the right (the vertical map) has irreducible and{' '}
        <C id="connected">connected</C> fibers, and the one on the left doesn’t. The same example shows
        that the notion of “integral fibers” also doesn’t behave well under pullback. And we used it in
        9.4.1 to show that injectivity isn’t preserved by Base Change.
      </p>

      <Exercise num="9.5.A">
        <p>
          Suppose <M>{String.raw`k`}</M> is a field of characteristic <M>{String.raw`p`}</M>, so{' '}
          <M>{String.raw`k(u)/k(u^p)`}</M> is an inseparable extension. By considering{' '}
          <M>{String.raw`k(u)\otimes_{k(u^p)}k(u)`}</M>, show that the notion of “reduced fibers” does
          not necessarily behave well under pullback. (We will soon see that this happens only in
          characteristic <M>{String.raw`p`}</M>, in the presence of inseparability.)
        </p>
      </Exercise>

      <Expand kind="widget" title="The one way reducedness can break">
        <p>
          Inseparability is the entire story: base change turns{' '}
          <M>{String.raw`p`}</M> would-be points into one point of multiplicity{' '}
          <M>{String.raw`p`}</M>.
        </p>
        <InseparableWidget />
      </Expand>

      <p>We rectify this problem as follows.</p>

      <p>
        <RunIn>9.5.1.</RunIn> A <strong><C id="geometric-point">geometric point</C></strong> of a
        scheme <M>{String.raw`X`}</M> is defined to be a morphism <M>{String.raw`\Spec k\to X`}</M>{' '}
        where <M>{String.raw`k`}</M> is an algebraically closed field. Awkwardly, this is now the third
        kind of “point” of a scheme! There are just plain points, which are elements of the underlying
        set; there are <M>{String.raw`Z`}</M>-valued points (<M>{String.raw`Z`}</M> a scheme), which are
        maps <M>{String.raw`Z\to X`}</M>, §6.3.9; and there are geometric points. Geometric points are
        clearly a flavor of a scheme-valued point, but they are also an enriched version of a (plain)
        point: they are the data of a point with an inclusion of the residue field of the point in an
        algebraically closed field.
      </p>
      <p>
        A <strong>geometric fiber</strong> of a morphism <M>{String.raw`X\to Y`}</M> is defined to be
        the fiber over a geometric point of <M>{String.raw`Y`}</M>, i.e., the fibered product with the
        geometric point <M>{String.raw`\Spec k\to Y`}</M>. A morphism has{' '}
        <strong>connected</strong> (resp. <strong>irreducible</strong>, <strong>integral</strong>,{' '}
        <strong>reduced</strong>) <strong>geometric fibers</strong> if all its geometric fibers are
        connected (resp. irreducible, integral, reduced). One usually says that the morphism has{' '}
        <strong>geometrically connected</strong> (resp. <strong>geometrically irreducible</strong>,{' '}
        <strong>geometrically integral</strong>, <strong>geometrically reduced</strong>){' '}
        <strong>fibers</strong>. A <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M> is{' '}
        <strong>geometrically connected</strong> (resp. <strong>geometrically irreducible</strong>,{' '}
        <strong>geometrically integral</strong>, <strong>geometrically reduced</strong>) if the
        structure morphism <M>{String.raw`X\to\Spec k`}</M> has geometrically connected (resp.
        irreducible, integral, reduced) fibers. We will soon see that to check any of these conditions,
        we need only base change to <M>{String.raw`\overline{k}`}</M>.
      </p>
      <p>
        (Warning: in some sources, in the definition of “geometric point”, “algebraically closed” is
        replaced by “separably closed”.)
      </p>

      <Exercise num="9.5.B">
        <p>
          Show that the notion of “connected (resp. irreducible, integral, reduced) geometric fibers”
          behaves well under base change.
        </p>
      </Exercise>

      <Exercise num="9.5.C" title="for the arithmetically-minded">
        <p>
          Show that for the morphism <M>{String.raw`\Spec\C\to\Spec\R`}</M>, all geometric fibers
          consist of two reduced points. (Cf. Example 9.2.3.) Thus <M>{String.raw`\Spec\C`}</M> is a
          geometrically reduced but not geometrically irreducible <M>{String.raw`\R`}</M>-scheme.
        </p>
      </Exercise>

      <Exercise num="9.5.D" title="easy">
        <p>
          Give examples of <M>{String.raw`k`}</M>-schemes that:
        </p>
        <ul className="ml-6 list-none space-y-0.5">
          <li>(a) are reduced but not geometrically reduced;</li>
          <li>(b) are connected but not geometrically connected;</li>
          <li>(c) are integral but not geometrically integral.</li>
        </ul>
      </Exercise>

      <Exercise num="9.5.E" title="to convince geometers why geometric fibers are meaningful">
        <p>
          Recall Example 9.3.3, the projection of the parabola <M>{String.raw`y^2=x`}</M> to the{' '}
          <M>{String.raw`x`}</M>-axis, corresponding to the map of rings{' '}
          <M>{String.raw`\Q[x]\to\Q[y]`}</M>, with <M>{String.raw`x\mapsto y^2`}</M>. Show that the
          geometric fibers of this map are always two points, except for those geometric fibers “over{' '}
          <M>{String.raw`0=[(x)]`}</M>”. (Note that <M>{String.raw`\Spec\C\to\Spec\Q[x]`}</M> and{' '}
          <M>{String.raw`\Spec\overline{\Q}\to\Spec\Q[x]`}</M>, both corresponding to ring maps with{' '}
          <M>{String.raw`x\mapsto 0`}</M>, are both geometric points “above 0”.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Geometric fibers make the picture uniform">
        <p>
          Switch on “geometric” and the four wildly different fibers of §9.3.3 become the same picture,
          except over the branch point.
        </p>
        <GeometricFiberWidget />
      </Expand>

      <p>
        Checking whether a <M>{String.raw`k`}</M>-scheme is geometrically connected etc. seems annoying:
        you need to check every single algebraically closed field containing <M>{String.raw`k`}</M>.
        However, in each of these four cases, the failure of nice behavior of geometric fibers can
        already be detected after a finite extension of fields. For example,{' '}
        <M>{String.raw`\Spec\Q(i)\to\Spec\Q`}</M> is not geometrically connected, and in fact you only
        need to base change by <M>{String.raw`\Spec\Q(i)`}</M> to see this. We make this precise as
        follows.
      </p>
      <p>
        Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`k`}</M>-scheme. If{' '}
        <M>{String.raw`K/k`}</M> is a field extension, define{' '}
        <M>{String.raw`X_K = X\times_k\Spec K`}</M>. Consider the following twelve statements.
      </p>
      <ul className="ml-5 list-disc space-y-1">
        <li>
          <M>{String.raw`X_K`}</M> is reduced:
          <ul className="ml-5 list-none space-y-0.5">
            <li><em>(R<sub>a</sub>)</em> for all fields <M>{String.raw`K`}</M>,</li>
            <li>
              <em>(R<sub>b</sub>)</em> for all algebraically closed fields <M>{String.raw`K`}</M> (
              <M>{String.raw`X`}</M> is geometrically reduced),
            </li>
            <li><em>(R<sub>c</sub>)</em> for <M>{String.raw`K=\overline{k}`}</M>,</li>
            <li>
              <em>(R<sub>d</sub>)</em> for <M>{String.raw`K=k^p`}</M> (where{' '}
              <M>{String.raw`k^p`}</M> is the <C id="perfect-field">perfect closure</C> of{' '}
              <M>{String.raw`k`}</M>)
            </li>
          </ul>
        </li>
        <li>
          <M>{String.raw`X_K`}</M> is irreducible:
          <ul className="ml-5 list-none space-y-0.5">
            <li><em>(I<sub>a</sub>)</em> for all fields <M>{String.raw`K`}</M>,</li>
            <li>
              <em>(I<sub>b</sub>)</em> for all algebraically closed fields <M>{String.raw`K`}</M> (
              <M>{String.raw`X`}</M> is geometrically irreducible),
            </li>
            <li><em>(I<sub>c</sub>)</em> for <M>{String.raw`K=\overline{k}`}</M>,</li>
            <li>
              <em>(I<sub>d</sub>)</em> for <M>{String.raw`K=k^s`}</M> (where{' '}
              <M>{String.raw`k^s`}</M> is the <C id="separable-closure">separable closure</C> of{' '}
              <M>{String.raw`k`}</M>).
            </li>
          </ul>
        </li>
        <li>
          <M>{String.raw`X_K`}</M> is connected:
          <ul className="ml-5 list-none space-y-0.5">
            <li><em>(C<sub>a</sub>)</em> for all fields <M>{String.raw`K`}</M>,</li>
            <li>
              <em>(C<sub>b</sub>)</em> for all algebraically closed fields <M>{String.raw`K`}</M> (
              <M>{String.raw`X`}</M> is geometrically connected),
            </li>
            <li><em>(C<sub>c</sub>)</em> for <M>{String.raw`K=\overline{k}`}</M>,</li>
            <li><em>(C<sub>d</sub>)</em> for <M>{String.raw`K=k^s`}</M>.</li>
          </ul>
        </li>
      </ul>
      <p>
        Trivially <em>(R<sub>a</sub>)</em> implies <em>(R<sub>b</sub>)</em> implies{' '}
        <em>(R<sub>c</sub>)</em>, and <em>(R<sub>a</sub>)</em> implies <em>(R<sub>d</sub>)</em>, and
        similarly with “reduced” replaced by “irreducible” and “connected”. Note also that if{' '}
        <M>{String.raw`\operatorname{char} k=0`}</M>, then{' '}
        <M>{String.raw`\overline{k}=k^p=k^s`}</M>.
      </p>

      <Exercise num="9.5.F">
        <p>
          (a) Suppose that <M>{String.raw`E/F`}</M> is a field extension, and <M>{String.raw`A`}</M> is
          an <M>{String.raw`F`}</M>-algebra. Show that <M>{String.raw`A`}</M> is a subalgebra of{' '}
          <M>{String.raw`A\otimes_F E`}</M>. (Hint: think of these as vector spaces over{' '}
          <M>{String.raw`F`}</M>.)
        </p>
        <p>
          (b) Show that: <em>(R<sub>b</sub>)</em> implies <em>(R<sub>a</sub>)</em> and{' '}
          <em>(R<sub>c</sub>)</em> implies <em>(R<sub>d</sub>)</em>.
        </p>
        <p>
          (c) Show that: <em>(I<sub>b</sub>)</em> implies <em>(I<sub>a</sub>)</em> and{' '}
          <em>(I<sub>c</sub>)</em> implies <em>(I<sub>d</sub>)</em>.
        </p>
        <p>
          (d) Show that: <em>(C<sub>b</sub>)</em> implies <em>(C<sub>a</sub>)</em> and{' '}
          <em>(C<sub>c</sub>)</em> implies <em>(C<sub>d</sub>)</em>.
        </p>
        <p>
          Possible hint: You may use the fact that if <M>{String.raw`Y`}</M> is a nonempty{' '}
          <M>{String.raw`F`}</M>-scheme, then <M>{String.raw`Y\times_F\Spec E`}</M> is nonempty, cf.
          Exercise 9.4.D.
        </p>
      </Exercise>

      <p>
        Thus for example a <M>{String.raw`k`}</M>-scheme is geometrically integral if and only if it
        remains integral under any field extension.
      </p>

      <p>
        <RunIn>9.5.2. Hard fact.</RunIn> In fact, <em>(R<sub>d</sub>)</em> implies{' '}
        <em>(R<sub>a</sub>)</em>, and thus <em>(R<sub>a</sub>)</em> through <em>(R<sub>d</sub>)</em>{' '}
        are all equivalent, and similarly for the other two rows. The explanation is below. On a first
        reading, you may want to read only Corollary 9.5.11 on connectedness, Proposition 9.5.14 on
        irreducibility, Proposition 9.5.20 on reducedness, and Theorem 9.5.23 on varieties, and then to
        use them to solve Exercise 9.5.N. You can later come back and read the proofs, which include
        some useful tricks turning questions about general schemes over a field to questions about
        finite type schemes.
      </p>

      <Expand kind="widget" title="Twelve statements, three rows, one collapse">
        <p>
          Pick a row and a column and read off exactly what the statement says; then throw the switch
          for the Hard Fact and watch each row become a single condition.
        </p>
        <TwelveStatementsWidget />
      </Expand>

      <p>
        The following exercise may help even the geometrically-minded reader appreciate the utility of
        these notions. (There is nothing important about the dimension 2 and the degree 4 in this
        exercise!)
      </p>

      <Exercise num="9.5.G" star={1}>
        <p>
          Recall from Remark 4.5.3 that the quartic curves in <M>{String.raw`\P^2_k`}</M> are
          parametrized by a <M>{String.raw`\P^{14}_k`}</M>. (This will be made much more precise in
          §28.3.5.) Show that the points of <M>{String.raw`\P^{14}_k`}</M> corresponding to
          geometrically irreducible curves form an open subset. Explain the necessity of the modifier
          “geometrically” (even if <M>{String.raw`k`}</M> is algebraically closed).
        </p>
      </Exercise>

      <p>
        <RunIn>9.5.3. ⋆⋆The rest of §9.5 is double-starred.</RunIn>
      </p>

      <Proposition num="9.5.4">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> are finite type{' '}
            <M>{String.raw`k`}</M>-algebras. Then{' '}
            <M>{String.raw`\Spec A\times_k\Spec B\to\Spec B`}</M> is an open map.
          </em>
        </p>
      </Proposition>

      <p>
        This is the one fact we will not prove here. We could (it isn’t too hard), but instead we leave
        it until Remark 24.5.3.
      </p>

      <p>
        <RunIn>9.5.5. Preliminary discussion.</RunIn>
      </p>

      <Lemma num="9.5.6">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`k`}</M>-scheme. Then{' '}
            <M>{String.raw`X\to\Spec k`}</M> is universally open, i.e., remains open after any base
            change.
          </em>
        </p>
      </Lemma>

      <Proof>
        <p>
          If <M>{String.raw`S`}</M> is an arbitrary <M>{String.raw`k`}</M>-scheme, we wish to show that{' '}
          <M>{String.raw`X_S\to S`}</M> is open. It suffices to consider the case{' '}
          <M>{String.raw`X=\Spec A`}</M> and <M>{String.raw`S=\Spec B`}</M>. To show that{' '}
          <M>{String.raw`\phi\colon\Spec A\otimes_k B\to\Spec B`}</M> is open, it suffices to show that
          the image of a distinguished open set <M>{String.raw`D(f)`}</M> (
          <M>{String.raw`f\in A\otimes_k B`}</M>) is open.
        </p>
        <p>
          We come to a trick we will use repeatedly, which we will call the{' '}
          <strong>tensor-finiteness trick</strong>. Write{' '}
          <M>{String.raw`f=\sum a_i\otimes b_i`}</M>, where the sum is <em>finite</em>. It suffices to
          replace <M>{String.raw`A`}</M> by the subring generated by the <M>{String.raw`a_i`}</M>.
          (Reason: if this ring is <M>{String.raw`A'`}</M>, then factor <M>{String.raw`\phi`}</M>{' '}
          through <M>{String.raw`\Spec(A'\otimes_k B)`}</M>.) Thus we may assume{' '}
          <M>{String.raw`A`}</M> is finitely generated over <M>{String.raw`k`}</M>. Then use
          Proposition 9.5.4.
        </p>
      </Proof>

      <Expand kind="widget" title="The one trick behind every proof in this section">
        <p>
          The tensor-finiteness trick is the crank you turn to get from an arbitrary{' '}
          <M>{String.raw`k`}</M>-algebra down to a finite type one. Turn it here once and you will
          recognise it in all six proofs below.
        </p>
        <TensorFinitenessWidget />
      </Expand>

      <Lemma num="9.5.7">
        <p>
          <em>
            Suppose the field extension <M>{String.raw`E/F`}</M> is{' '}
            <strong><C id="purely-inseparable">purely inseparable</C></strong> polynomial over{' '}
            <M>{String.raw`F`}</M> with only one root, perhaps with multiplicity). Suppose{' '}
            <M>{String.raw`X`}</M> is any <M>{String.raw`F`}</M>-scheme. Then{' '}
            <M>{String.raw`\phi\colon X_E\to X`}</M> is a homeomorphism.
          </em>
        </p>
      </Lemma>

      <Proof>
        <p>
          The morphism <M>{String.raw`\phi`}</M> is a bijection, so we may identify the points of{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`X_E`}</M>. (Reason: for any point{' '}
          <M>{String.raw`p\in X`}</M>, the scheme-theoretic fiber{' '}
          <M>{String.raw`\phi^{-1}(p)`}</M> is a single point, by the definition of pure
          inseparability.) The morphism <M>{String.raw`\phi`}</M> is continuous (so opens in{' '}
          <M>{String.raw`X`}</M> are open in <M>{String.raw`X_E`}</M>), and by Lemma 9.5.6,{' '}
          <M>{String.raw`\phi`}</M> is open (so opens in <M>{String.raw`X`}</M> are open in{' '}
          <M>{String.raw`X_E`}</M>).
        </p>
      </Proof>

      <p>
        <RunIn>9.5.8. Connectedness.</RunIn>
      </p>
      <p>
        Recall that a connected component of a topological space is a maximal connected subset §3.6.12.
      </p>

      <Exercise num="9.5.H" title="promised in Remark 3.6.13">
        <p>
          Show that every point is contained in a connected component, and that connected components are
          closed. (Hint: see the hint for Exercise 3.6.O.)
        </p>
      </Exercise>

      <Exercise num="9.5.I" title="topological">
        <p>
          Suppose <M>{String.raw`\phi\colon X\to Y`}</M> is open, and has nonempty connected fibers.
          Then <M>{String.raw`\phi`}</M> induces a bijection of connected components.
        </p>
      </Exercise>

      <Lemma num="9.5.9">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is geometrically connected over <M>{String.raw`k`}</M>. Then
            for any scheme <M>{String.raw`Y/k`}</M>, <M>{String.raw`X\times_k Y\to Y`}</M> induces a
            bijection of connected components.
          </em>
        </p>
      </Lemma>

      <Proof>
        <p>Combine Lemma 9.5.6 and Exercise 9.5.I.</p>
      </Proof>

      <Exercise num="9.5.J" title="promised in Remark 3.6.3">
        <p>
          Show that a scheme <M>{String.raw`X`}</M> is disconnected if and only if there exists a
          function <M>{String.raw`e\in\Gamma(X,\sO_X)`}</M> that is an idempotent (
          <M>{String.raw`e^2=e`}</M>) distinct from 0 and 1. (Hint: if <M>{String.raw`X`}</M> is the
          disjoint union of two open sets <M>{String.raw`X_0`}</M> and <M>{String.raw`X_1`}</M>, let{' '}
          <M>{String.raw`e`}</M> be the function that is 0 on <M>{String.raw`X_0`}</M> and 1 on{' '}
          <M>{String.raw`X_1`}</M>. Conversely, given such an idempotent, define{' '}
          <M>{String.raw`X_0=V(e)`}</M> and <M>{String.raw`X_1=V(1-e)`}</M>.)
        </p>
      </Exercise>

      <Proposition num="9.5.10">
        <p>
          <em>
            Suppose <M>{String.raw`k`}</M> is separably closed, and <M>{String.raw`A`}</M> is a{' '}
            <M>{String.raw`k`}</M>-algebra with <M>{String.raw`\Spec A`}</M> connected. Then{' '}
            <M>{String.raw`\Spec A`}</M> is geometrically connected over <M>{String.raw`k`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          We wish to show that <M>{String.raw`\Spec A\otimes_k K`}</M> is connected for any field
          extension <M>{String.raw`K/k`}</M>. It suffices to assume that <M>{String.raw`K`}</M> is
          algebraically closed (as{' '}
          <M>{String.raw`\Spec A\otimes_k\overline{K}\to\Spec A\otimes_k K`}</M> is surjective). By
          choosing an embedding <M>{String.raw`\overline{k}\hookrightarrow K`}</M> and considering the
          diagram
        </p>
        <MD>{String.raw`\begin{array}{ccccc}
\Spec A\otimes_k K & \longrightarrow & \Spec A\otimes_k\overline{k} & \stackrel{\text{homeo. by Lem. 9.5.7}}{\longrightarrow} & \Spec A\\[2pt]
\big\downarrow & & \big\downarrow & & \big\downarrow\\[2pt]
\Spec K & \longrightarrow & \Spec\overline{k} & \longrightarrow & \Spec k
\end{array}`}</MD>
        <p>it suffices to assume <M>{String.raw`k`}</M> is algebraically closed.</p>
        <p>
          If <M>{String.raw`\Spec A\otimes_k K`}</M> is disconnected, then{' '}
          <M>{String.raw`A\otimes_k K`}</M> contains an idempotent{' '}
          <M>{String.raw`e\neq 0, 1`}</M> (by Exercise 9.5.J). By the tensor-finiteness trick, we may
          assume that <M>{String.raw`A`}</M> is a finitely generated algebra over{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`K`}</M> is a finitely generated field extension.
          Write <M>{String.raw`K=K(B)`}</M> for some integral domain <M>{String.raw`B`}</M> of finite
          type over <M>{String.raw`k`}</M>. Then by the tensor-finiteness trick, by considering the
          finite number of denominators appearing in a representative of <M>{String.raw`e`}</M> as a sum
          of decomposable tensors, <M>{String.raw`e\in A\otimes_k B[1/b]`}</M> for some nonzero{' '}
          <M>{String.raw`b\in B`}</M>, so <M>{String.raw`\Spec A\otimes_k B[1/b]`}</M> is disconnected,
          say with open subsets <M>{String.raw`U`}</M> and <M>{String.raw`V`}</M> with{' '}
          <M>{String.raw`U\coprod V=\Spec A\otimes_k B[1/b]`}</M>.
        </p>
        <p>
          Now <M>{String.raw`\phi\colon\Spec A\otimes_k B[1/b]\to\Spec B[1/b]`}</M> is an open map
          (Proposition 9.5.4), so <M>{String.raw`\phi(U)`}</M> and <M>{String.raw`\phi(V)`}</M> are
          nonempty open sets. As <M>{String.raw`\Spec B[1/b]`}</M> is connected, the intersection{' '}
          <M>{String.raw`\phi(U)\cap\phi(V)`}</M> is a nonempty open set, which has a closed point{' '}
          <M>{String.raw`p`}</M> (with residue field <M>{String.raw`k`}</M>, as{' '}
          <M>{String.raw`k=\overline{k}`}</M>). But then{' '}
          <M>{String.raw`\phi^{-1}(p)\cong\Spec A`}</M>, and we have covered{' '}
          <M>{String.raw`\Spec A`}</M> with two disjoint open sets, yielding a contradiction.
        </p>
      </Proof>

      <Corollary num="9.5.11">
        <p>
          <em>
            If <M>{String.raw`k`}</M> is separably closed, and <M>{String.raw`Y`}</M> is a connected{' '}
            <M>{String.raw`k`}</M>-scheme, then <M>{String.raw`Y`}</M> is geometrically connected.
          </em>
        </p>
      </Corollary>

      <Proof>
        <p>
          We wish to show that for any field extension <M>{String.raw`K/k`}</M>,{' '}
          <M>{String.raw`Y_K`}</M> is connected. By Proposition 9.5.10, <M>{String.raw`\Spec K`}</M> is
          geometrically connected over <M>{String.raw`k`}</M>. Then apply Lemma 9.5.9 with{' '}
          <M>{String.raw`X=\Spec K`}</M>.
        </p>
      </Proof>

      <p>
        <RunIn>9.5.12. Irreducibility.</RunIn>
      </p>

      <Proposition num="9.5.13">
        <p>
          <em>
            Suppose <M>{String.raw`k`}</M> is separably closed, <M>{String.raw`A`}</M> is a{' '}
            <M>{String.raw`k`}</M>-algebra with <M>{String.raw`\Spec A`}</M> irreducible, and{' '}
            <M>{String.raw`K/k`}</M> is a field extension. Then{' '}
            <M>{String.raw`\Spec A\otimes_k K`}</M> is irreducible.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          We follow the philosophy of the proof of Proposition 9.5.10. As in the first paragraph of that
          proof, it suffices to assume that <M>{String.raw`K`}</M> and <M>{String.raw`k`}</M> are
          algebraically closed. If <M>{String.raw`A\otimes_k K`}</M> is not irreducible, then we can find{' '}
          <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> with{' '}
          <M>{String.raw`V(x), V(y)\neq\Spec A\otimes_k K`}</M> and{' '}
          <M>{String.raw`V(x)\cup V(y)=\Spec A\otimes_k K`}</M>. As in the second paragraph of the proof
          of Proposition 9.5.10, we may assume that <M>{String.raw`A`}</M> is a finitely generated
          algebra over <M>{String.raw`k`}</M>, and <M>{String.raw`K=K(B)`}</M> for an integral domain{' '}
          <M>{String.raw`B`}</M> of finite type over <M>{String.raw`k`}</M>, and{' '}
          <M>{String.raw`x, y\in A\otimes_k B[1/b]`}</M> for some nonzero <M>{String.raw`b\in B`}</M>.
          Then <M>{String.raw`D(x)`}</M> and <M>{String.raw`D(y)`}</M> are nonempty open subsets of{' '}
          <M>{String.raw`\Spec A\otimes_k B[1/b]`}</M>, whose image in{' '}
          <M>{String.raw`\Spec B[1/b]`}</M> are nonempty opens, and thus their intersection is nonempty
          and contains a closed point <M>{String.raw`p`}</M>. But then{' '}
          <M>{String.raw`\phi^{-1}(p)\cong\Spec A`}</M>, and we have covered{' '}
          <M>{String.raw`\Spec A`}</M> with two proper closed sets (the restrictions of{' '}
          <M>{String.raw`V(x)`}</M> and <M>{String.raw`V(y)`}</M>), yielding a contradiction.
        </p>
      </Proof>

      <Exercise num="9.5.K">
        <p>
          Suppose <M>{String.raw`k`}</M> is separably closed, and <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`B`}</M> are <M>{String.raw`k`}</M>-algebras, both irreducible (with irreducible{' '}
          <M>{String.raw`\Spec`}</M>, i.e., with one minimal prime). Show that{' '}
          <M>{String.raw`A\otimes_k B`}</M> is irreducible too. (Hint: reduce to the case where{' '}
          <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> are finite type over{' '}
          <M>{String.raw`k`}</M>. Extend the proof of the previous proposition.)
        </p>
      </Exercise>

      <Exercise num="9.5.L" title="easy">
        <p>
          Show that a scheme <M>{String.raw`X`}</M> is irreducible if and only if there exists an open
          cover <M>{String.raw`X=\cup U_i`}</M> with <M>{String.raw`U_i`}</M> irreducible for all{' '}
          <M>{String.raw`i`}</M>, and <M>{String.raw`U_i\cap U_j\neq\emptyset`}</M> for all{' '}
          <M>{String.raw`i, j`}</M>.
        </p>
      </Exercise>

      <Proposition num="9.5.14">
        <p>
          <em>
            Suppose <M>{String.raw`K/k`}</M> is a field extension of a separably closed field and{' '}
            <M>{String.raw`X_k`}</M> is irreducible. Then <M>{String.raw`X_K`}</M> is irreducible.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          Take an open cover <M>{String.raw`X_k=\cup U_i`}</M> by pairwise intersecting irreducible
          affine open subsets. The base change of each <M>{String.raw`U_i`}</M> to{' '}
          <M>{String.raw`K`}</M> is irreducible by Proposition 9.5.13, and they pairwise intersect. The
          result then follows from Exercise 9.5.L.
        </p>
      </Proof>

      <Exercise num="9.5.M">
        <p>
          Suppose <M>{String.raw`B`}</M> is a geometrically integral <M>{String.raw`k`}</M>-algebra, and{' '}
          <M>{String.raw`A`}</M> is an integral <M>{String.raw`k`}</M>-algebra. Show that{' '}
          <M>{String.raw`A\otimes_k B`}</M> is integral. (Once we define “variety”, this will imply that
          the product of a geometrically integral variety with an integral variety is an integral
          variety.) Hint: revisit the proof of Exercise 9.4.E.
        </p>
      </Exercise>

      <p>
        <RunIn>9.5.15. Reducedness.</RunIn>
      </p>
      <p>
        We recall the following fact from field theory, which is a refined version of the basics of
        transcendence theory developed in Exercise 11.2.A. Because this is a starred section, we content
        ourselves with a reference rather than a proof.
      </p>

      <p>
        <RunIn>
          9.5.16. Algebraic Fact: finitely generated extensions of perfect fields are separably
          generated, see <Cite k="E" at="Cor. 16.17(b)" /> or <Cite k="vdW" at="§19.7" />. —
        </RunIn>{' '}
        <em>
          Suppose <M>{String.raw`E/F`}</M> is a finitely generated extension of a perfect field. Then
          it can be factored into a finite separable part and a purely transcendent part:{' '}
          <M>{String.raw`E/F(t_1,\dots,t_n)/F`}</M>.
        </em>
      </p>

      <Proposition num="9.5.17">
        <p>
          <em>
            Suppose <M>{String.raw`B`}</M> is a geometrically reduced <M>{String.raw`k`}</M>-algebra,
            and <M>{String.raw`A`}</M> is a reduced <M>{String.raw`k`}</M>-algebra. Then{' '}
            <M>{String.raw`A\otimes_k B`}</M> is reduced.
          </em>
        </p>
      </Proposition>

      <p>(Compare this to Exercise 9.5.M.)</p>

      <Proof>
        <p>
          Reduce to the case where <M>{String.raw`A`}</M> is finitely generated over{' '}
          <M>{String.raw`k`}</M> using the tensor-finiteness trick. (Suppose we have{' '}
          <M>{String.raw`x\in A\otimes_k B`}</M> with <M>{String.raw`x^n=0`}</M>. Then{' '}
          <M>{String.raw`x=\sum a_i\otimes b_i`}</M>. Let <M>{String.raw`A'`}</M> be the finitely
          generated subring of <M>{String.raw`A`}</M> generated by the <M>{String.raw`a_i`}</M>. Then{' '}
          <M>{String.raw`A'\otimes_k B`}</M> is a subring of <M>{String.raw`A\otimes_k B`}</M>. Replace{' '}
          <M>{String.raw`A`}</M> by <M>{String.raw`A'`}</M>.) Then <M>{String.raw`A`}</M> is a subring
          of the product <M>{String.raw`\prod K_i`}</M> of the function fields of its irreducible
          components. (One can see this as follows: the kernel of{' '}
          <M>{String.raw`A\to\prod A/\fp_i`}</M> is the intersection of the primes{' '}
          <M>{String.raw`\fp_i`}</M>, which is the ideal of nilpotents{' '}
          <M>{String.raw`\mathfrak{N}`}</M> by Theorem 3.2.12; but <M>{String.raw`n=0`}</M> as{' '}
          <M>{String.raw`A`}</M> is reduced. And{' '}
          <M>{String.raw`A/\fp_i\hookrightarrow K(A/\fp_i)=K_i`}</M> clearly. Alternatively, this is
          clear from our discussion of <C id="associated-point">associated points</C>: Theorem
          5.5.10(b), see also Exercise 5.5.G). So it suffices to prove it for <M>{String.raw`A`}</M> a
          product of fields. Then it suffices to prove it when <M>{String.raw`A`}</M> is a field. But
          then we are done, by the definition of geometric reducedness.
        </p>
      </Proof>

      <Proposition num="9.5.18">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is a reduced <M>{String.raw`k`}</M>-algebra. Then:
          </em>
        </p>
        <ul className="ml-6 list-none space-y-0.5">
          <li>
            <em>(a) <M>{String.raw`A\otimes_k k(t)`}</M> is reduced.</em>
          </li>
          <li>
            <em>
              (b) If <M>{String.raw`E/k`}</M> is a finite{' '}
              <C id="separable-extension">separable extension</C>, then{' '}
              <M>{String.raw`A\otimes_k E`}</M> is reduced.
            </em>
          </li>
        </ul>
      </Proposition>

      <Proof>
        <p>
          (a) Clearly <M>{String.raw`A\otimes k[t]`}</M> is reduced, and localization preserves
          reducedness (as reducedness is stalk-local, Exercise 5.2.A).
        </p>
        <p>
          (b) Working inductively, we can assume <M>{String.raw`E`}</M> is generated by a single
          element, with minimal polynomial <M>{String.raw`p(t)`}</M>. By the tensor-finiteness trick, we
          can assume <M>{String.raw`A`}</M> is finitely generated over <M>{String.raw`k`}</M>. Then by
          the same trick as in the proof of Proposition 9.5.17, we can replace <M>{String.raw`A`}</M> by
          the product of its function fields of its components, and then we can assume{' '}
          <M>{String.raw`A`}</M> is a field. But then <M>{String.raw`A[t]/p(t)`}</M> is reduced by the
          definition of separability of <M>{String.raw`p`}</M>.
        </p>
      </Proof>

      <Lemma num="9.5.19">
        <p>
          <em>
            Suppose <M>{String.raw`E/k`}</M> is a field extension of a perfect field, and{' '}
            <M>{String.raw`A`}</M> is a reduced <M>{String.raw`k`}</M>-algebra. Then{' '}
            <M>{String.raw`A\otimes_k E`}</M> is reduced.
          </em>
        </p>
      </Lemma>

      <Proof>
        <p>
          By the tensor-finiteness trick, we may assume <M>{String.raw`E`}</M> is finitely generated
          over <M>{String.raw`k`}</M>. By Algebraic Fact 9.5.16, we can factor{' '}
          <M>{String.raw`E/k`}</M> into extensions of the forms of Proposition 9.5.18 (a) and (b). We
          then apply Proposition 9.5.18.
        </p>
      </Proof>

      <Proposition num="9.5.20">
        <p>
          <em>
            Suppose <M>{String.raw`E/k`}</M> is an extension of a perfect field, and{' '}
            <M>{String.raw`X`}</M> is a reduced <M>{String.raw`k`}</M>-scheme. Then{' '}
            <M>{String.raw`X_E`}</M> is reduced.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          Reduce to the case where <M>{String.raw`X`}</M> is affine. Use Lemma 9.5.19.
        </p>
      </Proof>

      <Corollary num="9.5.21">
        <p>
          <em>
            Suppose <M>{String.raw`k`}</M> is perfect, and <M>{String.raw`A`}</M> and{' '}
            <M>{String.raw`B`}</M> are reduced <M>{String.raw`k`}</M>-algebras. Then{' '}
            <M>{String.raw`A\otimes_k B`}</M> is reduced.
          </em>
        </p>
      </Corollary>

      <Proof>
        <p>
          By Lemma 9.5.19, <M>{String.raw`A`}</M> is a geometrically reduced{' '}
          <M>{String.raw`k`}</M>-algebra. Then apply Lemma 9.5.17.
        </p>
      </Proof>

      <Exercise num="9.5.N" title="completing Hard Fact 9.5.2">
        <p>
          Show that <em>(R<sub>d</sub>)</em> implies <em>(R<sub>a</sub>)</em>,{' '}
          <em>(I<sub>d</sub>)</em> implies <em>(I<sub>a</sub>)</em>, and{' '}
          <em>(C<sub>d</sub>)</em> implies <em>(C<sub>a</sub>)</em>.
        </p>
      </Exercise>

      <Exercise num="9.5.O">
        <p>
          Suppose that <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> are two integral domains that
          are <M>{String.raw`\overline{k}`}</M>-algebras. Show that{' '}
          <M>{String.raw`A\otimes_{\overline{k}}B`}</M> is an integral domain.
        </p>
      </Exercise>

      <p>
        <RunIn>9.5.22. Varieties.</RunIn>
      </p>

      <Theorem num="9.5.23">
        <p>
          <em>
            (a) If <M>{String.raw`k`}</M> is perfect, the product of affine{' '}
            <M>{String.raw`k`}</M>-varieties (over <M>{String.raw`\Spec k`}</M>) is an affine{' '}
            <M>{String.raw`k`}</M>-variety.
          </em>
        </p>
        <p>
          <em>
            (b) If <M>{String.raw`k`}</M> is separably closed, the product of irreducible affine{' '}
            <M>{String.raw`k`}</M>-varieties is an irreducible affine <M>{String.raw`k`}</M>-variety.
          </em>
        </p>
        <p>
          <em>
            (c) If <M>{String.raw`k`}</M> is separably closed, the product of connected affine{' '}
            <M>{String.raw`k`}</M>-varieties is a connected affine <M>{String.raw`k`}</M>-variety.
          </em>
        </p>
      </Theorem>

      <p>
        Once we define varieties in general, in Definition 10.1.7, you will be able to remove the
        adjective “affine” throughout this statement of Theorem 9.5.23. (We also remark that (b) was
        proven in Exercise 9.4.E under the stronger hypothesis that <M>{String.raw`k`}</M> is{' '}
        <em>algebraically</em> closed.)
      </p>

      <Proof>
        <p>
          (a) The finite type and <C id="separated-morphism">separated</C> statements are
          straightforward, as both properties are preserved by base change and composition. For
          reducedness, reduce to the affine case, then use Corollary 9.5.21.
        </p>
        <p>
          (b) It only remains to show irreducibility. Reduce to the affine case using Exercise 9.5.L (as
          in the proof of Proposition 9.5.14). Then use Exercise 9.5.K.
        </p>
        <p>(c) This follows from Corollary 9.5.11.</p>
      </Proof>

      <p>
        <RunIn>9.5.24. Universally injective (radicial) morphisms.</RunIn> As remarked in §9.4.1,
        injectivity is not preserved by base change. A better notion is that of{' '}
        <strong>universally injective</strong> morphisms: morphisms that are injections of sets after
        any base change. In keeping with the traditional agricultural terminology (sheaves, germs, ...,
        cf. Remark 2.4.4), these morphisms were named <strong>radicial</strong> after one of the lesser
        root vegetables. As a first example: all locally closed embeddings are universally injective (as
        they are injective, and remain locally closed embeddings upon any base change). If you wish, you
        can show more generally that all monomorphisms are universally injective. (Hint: show that
        monomorphisms are injective, and that the class of monomorphisms is preserved by base change.)
      </p>
      <p>
        Universal injectivity is the algebro-geometric generalization of the notion of purely
        inseparable extensions of fields. A field extension <M>{String.raw`K/L`}</M> is{' '}
        <strong>purely inseparable</strong> if <M>{String.raw`L`}</M> is separably closed in{' '}
        <M>{String.raw`K`}</M>, or equivalently, if for every{' '}
        <M>{String.raw`\alpha\in K\setminus L`}</M>, the minimal polynomial of{' '}
        <M>{String.raw`\alpha`}</M> is not a separable polynomial. This is obviously more interesting in
        positive characteristic.
      </p>

      <Exercise num="9.5.P">
        <p>
          If <M>{String.raw`K/L`}</M> is an extension of fields. Show that{' '}
          <M>{String.raw`\Spec K\to\Spec L`}</M> is universally injective if and only if{' '}
          <M>{String.raw`K/L`}</M> is purely inseparable.
        </p>
      </Exercise>

      <Exercise num="9.5.Q">
        <p>
          Suppose <M>{String.raw`\pi\colon X\to Y`}</M> is a morphism of schemes. Show that the
          following are equivalent.
        </p>
        <ul className="ml-6 list-none space-y-0.5">
          <li>(i) The morphism <M>{String.raw`\pi`}</M> is universally injective.</li>
          <li>
            (ii) For every field <M>{String.raw`K`}</M>, the induced map{' '}
            <M>{String.raw`\Hom(\Spec K, X)\to\Hom(\Spec K, Y)`}</M> is injective.
          </li>
          <li>
            (iii) The morphism <M>{String.raw`\pi`}</M> is injective, and for each{' '}
            <M>{String.raw`p\in X`}</M>, the field extension{' '}
            <M>{String.raw`\kappa(p)/\kappa(\pi(p))`}</M> is purely inseparable.
          </li>
        </ul>
        <p>
          Possible hint: Connect i) and ii), and connect ii) and iii). Side Remark: in ii), you can show
          that it suffices to take <M>{String.raw`K`}</M> to be algebraically closed, so “universally
          injective” is the same as “injective on geometric points”.
        </p>
      </Exercise>

      <Exercise num="9.5.R" title="easy">
        <p>
          Show that the class of universally injective morphisms is stable under composition, base
          change, and products. Show that this notion is local on the target. Thus the class of
          universally injective morphisms is reasonable in the sense of §7.1.1.
        </p>
      </Exercise>

      <p>
        Exercise 10.1.P shows that universal injectivity is really a property of the{' '}
        <C id="diagonal-morphism">diagonal morphism</C>, and explores the consequences of this.
      </p>
    </Section>
  )
}
