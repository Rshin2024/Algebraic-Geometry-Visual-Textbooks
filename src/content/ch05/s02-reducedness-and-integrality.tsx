import { useState } from 'react'
import {
  M, MD, Section, Definition, Exercise, Remark, Caution, C, Expand, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout, Choice,
  Plot, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * Where the fuzz lives: slide a point along the x-axis of
 * `Spec k[x,y]/(y^2, xy)` and read off whether the stalk is reduced.
 */
function FuzzStalkWidget() {
  const [a, setA] = useState(0)
  const [invertX, setInvertX] = useState(false)
  const atOrigin = Math.abs(a) < 0.18
  return (
    <WidgetFrame
      title="Reducedness is a stalk-local condition"
      onReset={() => { setA(0); setInvertX(false) }}
      caption={
        <>
          On <M>{String.raw`\Spec k[x,y]/(y^2, xy)`}</M> the element{' '}
          <M>{String.raw`y`}</M> squares to zero, so it is a nonzero nilpotent — but
          only near the origin. Away from the origin <M>{String.raw`x`}</M> is
          invertible, and <M>{String.raw`xy = 0`}</M> then forces{' '}
          <M>{String.raw`y = 0`}</M>: the ring collapses to{' '}
          <M>{String.raw`k[x]_x`}</M>, which is reduced. That is Exercise 5.2.C, and
          it is why the picture carries fuzz at one point only.
        </>
      }
    >
      <Row>
        <Slider
          label={<>point <M>{String.raw`[(x-a, y)]`}</M>, <M>{String.raw`a =`}</M></>}
          value={a} onChange={setA} min={-2} max={2} step={0.05}
          format={(v) => v.toFixed(2)}
        />
        <Toggle label="invert x (pass to the distinguished open D(x))" value={invertX} onChange={setInvertX} />
        <Readout
          label="stalk"
          value={atOrigin && !invertX ? 'nonreduced' : 'reduced'}
        />
      </Row>
      <Plot xDomain={[-2.5, 2.5]} yDomain={[-1.2, 1.5]} height={175}>
        {invertX ? (
          <>
            <Seg from={[-2.2, 0]} to={[-0.16, 0]} />
            <Seg from={[0.16, 0]} to={[2.2, 0]} />
            <Dot x={0} y={0} r={4} fill="#a8a29e" hollow />
          </>
        ) : (
          <>
            <Seg from={[-2.2, 0]} to={[2.2, 0]} />
            <Dot x={0} y={0} r={11} fill="#a78bfa66" />
            <Dot x={0} y={0} r={7} fill="#a78bfa88" />
            <Dot x={0} y={0} r={3.5} fill="#1c1917" />
          </>
        )}
        <Dot x={a} y={0} r={5} fill="#be123c" />
        <Note x={a} y={0.35} anchor="middle" fill="#be123c">p</Note>
        <Note x={-2.2} y={1.05} fill="#44403c">
          {invertX
            ? '(k[x,y]/(y²,xy))ₓ ≅ k[x]ₓ — no nilpotents anywhere'
            : 'Spec k[x,y]/(y²,xy): the x-axis, fuzzy at the origin'}
        </Note>
        <Note x={-2.2} y={-0.85} fill="#57534e">
          {atOrigin && !invertX
            ? 'stalk at p contains the nonzero nilpotent y'
            : 'stalk at p is reduced: y is already 0 there'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The scheme of Remark 5.2.2: nonreduced exactly at the positive integers. */
function NonOpenReducedLocusWidget() {
  const [n, setN] = useState(6)
  const pts = Array.from({ length: 9 }, (_, i) => i + 1)
  return (
    <WidgetFrame
      title="A reduced locus that is not open"
      onReset={() => setN(6)}
      caption={
        <>
          Each generator <M>{String.raw`y_i`}</M> squares to zero and is killed by{' '}
          <M>{String.raw`x - i`}</M>, so <M>{String.raw`y_i`}</M> survives in the
          stalk at <M>{String.raw`[(x-i)]`}</M> and nowhere else. The nonreduced
          points are therefore exactly{' '}
          <M>{String.raw`\{1, 2, 3, \ldots\}`}</M>. Their complement contains no
          nonempty Zariski open set of <M>{String.raw`\Spec \C[x]`}</M>, because a
          nonempty open misses only finitely many closed points — so the reduced locus
          is not open. (Everything here is non-Noetherian by design.)
        </>
      }
    >
      <Row>
        <Slider label="show integers up to" value={n} onChange={setN} min={1} max={9} />
        <Readout label="reduced locus open?" value="no" />
      </Row>
      <Plot xDomain={[-1.5, 10]} yDomain={[-1, 1.4]} height={150}>
        <Seg from={[-1.2, 0]} to={[9.7, 0]} />
        {pts.slice(0, n).map((i) => (
          <g key={i}>
            <Dot x={i} y={0} r={7} fill="#a78bfa" />
            <Dot x={i} y={0} r={3} fill="#1c1917" />
            <Note x={i} y={-0.55} anchor="middle" fill="#57534e">{i}</Note>
          </g>
        ))}
        <Dot x={-0.6} y={0} r={3} fill="#1c1917" />
        <Note x={-0.6} y={-0.55} anchor="middle" fill="#57534e">0</Note>
        <Note x={-1.2} y={0.75} fill="#6d28d9">fuzzy (nonreduced stalk)</Note>
      </Plot>
    </WidgetFrame>
  )
}

type SchemeKey = 'A1' | 'twoPoints' | 'fuzzyLine' | 'node' | 'doubleOrigin'

/** Integral = irreducible + reduced, assembled from the two halves. */
function IntegralityWidget() {
  const [key, setKey] = useState<SchemeKey>('A1')
  const data: Record<SchemeKey, {
    label: string; ring: string; irreducible: boolean; reduced: boolean; note: string
  }> = {
    A1: {
      label: 'A¹',
      ring: String.raw`k[x]`,
      irreducible: true, reduced: true,
      note: 'One piece, no fuzz: integral.',
    },
    twoPoints: {
      label: 'two points',
      ring: String.raw`k \times k \;\cong\; k[x]/(x(x-1))`,
      irreducible: false, reduced: true,
      note: 'Reduced but reducible: the disjoint union of two integral schemes is not integral (Caution 5.2.5).',
    },
    fuzzyLine: {
      label: 'line with fuzz',
      ring: String.raw`k[x,y]/(y^2, xy)`,
      irreducible: true, reduced: false,
      note: 'Irreducible but nonreduced: y is a nonzero nilpotent.',
    },
    node: {
      label: 'nodal cubic',
      ring: String.raw`k[x,y]/(y^2 - x^3 - x^2)`,
      irreducible: true, reduced: true,
      note: 'Integral, even though it is singular: integrality says nothing about smoothness.',
    },
    doubleOrigin: {
      label: 'doubled point',
      ring: String.raw`k[\epsilon]/(\epsilon^2)`,
      irreducible: true, reduced: false,
      note: 'A single point carrying a first-order fuzz.',
    },
  }
  const d = data[key]
  return (
    <WidgetFrame
      title="integral = irreducible + reduced"
      onReset={() => setKey('A1')}
      caption={
        <>
          Exercise 5.2.F splits integrality into a topological half (irreducible: one
          piece) and an algebraic half (reduced: no fuzz). Flip through the examples
          and watch which half fails.
        </>
      }
    >
      <Row>
        <Choice
          value={key}
          onChange={setKey}
          options={[
            { value: 'A1', label: 'A¹' },
            { value: 'twoPoints', label: 'two points' },
            { value: 'fuzzyLine', label: 'line + fuzz' },
            { value: 'node', label: 'nodal cubic' },
            { value: 'doubleOrigin', label: 'fat point' },
          ]}
        />
      </Row>
      <div className="mt-2 rounded border border-stone-200 bg-white p-2 text-[13px]">
        <p className="mb-1">
          <M>{String.raw`\Spec `}</M>
          <M>{d.ring}</M>
        </p>
        <Row>
          <Readout label="irreducible" value={d.irreducible ? 'yes' : 'no'} />
          <Readout label="reduced" value={d.reduced ? 'yes' : 'no'} />
          <Readout label="integral" value={d.irreducible && d.reduced ? 'yes' : 'no'} />
        </Row>
        <p className="mt-1.5 text-[12.5px] text-stone-600">{d.note}</p>
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S52() {
  return (
    <Section num="5.2" title="Reducedness and integrality">
      <p>
        Recall that one of the alarming things about schemes is that functions are not
        determined by their values at points, and that was because of the presence of{' '}
        <C id="nilpotent">nilpotents</C> (§3.2.11).
      </p>

      <Definition num="5.2.1">
        <p>
          Recall that a ring is said to be <em><C id="reduced-ring">reduced</C></em> if
          it has no nonzero nilpotents (§3.2.13). We say that a scheme{' '}
          <M>{String.raw`X`}</M> is <strong>reduced</strong> if{' '}
          <C id="structure-sheaf"><M>{String.raw`\sO_X(U)`}</M></C> is reduced for every open set{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M>.
        </p>
      </Definition>

      <Exercise num="5.2.A" title="reducedness is a stalk-local property, i.e., can be checked at stalks">
        <p>
          Show that a scheme is reduced if and only if none of the{' '}
          <C id="stalk">stalks</C> have nonzero nilpotents. Hence show that if{' '}
          <M>{String.raw`f`}</M> and <M>{String.raw`g`}</M> are two functions (global
          sections of <M>{String.raw`\sO_X`}</M>) on a reduced scheme that agree at all
          points, then <M>{String.raw`f = g`}</M>. (Two hints:{' '}
          <M>{String.raw`\sO_X(U) \into \prod_{p \in U} \sO_{X,p}`}</M> from Exercise
          2.4.A, and the <C id="nilradical">nilradical</C> is intersection of all{' '}
          <C id="prime-ideal">prime ideals</C> from Theorem 3.2.12.)
        </p>
      </Exercise>

      <Exercise num="5.2.B">
        <p>
          If <M>{String.raw`A`}</M> is a reduced ring, show that{' '}
          <M>{String.raw`\Spec A`}</M> is reduced. Show that{' '}
          <M>{String.raw`\A^n_k`}</M> and <M>{String.raw`\P^n_k`}</M> are reduced.
        </p>
      </Exercise>

      <p>
        The scheme <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M> is nonreduced. When we
        sketched it in Figure 4.4, we indicated that the fuzz represented nonreducedness
        at the origin. The following exercise is a first stab at making this precise.
      </p>

      <Exercise num="5.2.C">
        <p>
          Show that <M>{String.raw`\left( k[x, y]/(y^2, xy) \right)_x`}</M> has no
          nonzero nilpotent elements. (Possible hint: show that it is isomorphic to
          another ring, by considering the geometric picture. Exercise 3.2.L may give
          another hint.) Show that the only point of{' '}
          <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M> with a nonreduced stalk is the
          origin.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the fuzz appear and disappear">
        <p>
          The mechanism is worth operating by hand. In{' '}
          <M>{String.raw`k[x,y]/(y^2, xy)`}</M> the nilpotent{' '}
          <M>{String.raw`y`}</M> is annihilated by <M>{String.raw`x`}</M>. So the
          moment you localize at a point where <M>{String.raw`x`}</M> is invertible,{' '}
          <M>{String.raw`y`}</M> is forced to zero and the nilpotent evaporates; at the
          origin <M>{String.raw`x`}</M> is not invertible and it survives.
        </p>
        <FuzzStalkWidget />
      </Expand>

      <Exercise num="5.2.D" title="unimportant">
        <p>
          If <M>{String.raw`X`}</M> is a quasicompact scheme, show that it suffices to
          check reducedness at closed points. Hint: Do not try to show that reducedness
          is an open condition (see <Ref to="/ch05#n5.2.2">Remark 5.2.2</Ref>). Instead
          show that any nonreduced point has a nonreduced closed point in its closure,
          using <Ref to="/ch05#n5.1.E">Exercise 5.1.E</Ref>. (This result is
          interesting, but we won’t use it.)
        </p>
      </Exercise>

      <Remark num="5.2.2" star={1}>
        <p>
          Reducedness is not in general an open condition. You may be able to identify
          the underlying topological space of
        </p>
        <MD>{String.raw`X = \Spec \C[x, y_1, y_2, \ldots]/(y_1^2, y_2^2, y_3^2, \ldots, (x - 1)y_1, (x - 2)y_2, (x - 3)y_3, \cdots)`}</MD>
        <p>
          with that of <M>{String.raw`\Spec \C[x]`}</M>, and then to show that the
          nonreduced points of <M>{String.raw`X`}</M> are precisely the closed points
          corresponding to the positive integers. The complement of this set is not{' '}
          <C id="zariski-topology">Zariski open</C>. (This ring will come up again in{' '}
          <Ref to="/ch05#s5.5">§5.5</Ref>, in the paragraph after the statement of
          property (B).) However, we will see in{' '}
          <Ref to="/ch05#n5.5.5">Remark 5.5.5</Ref> (and again in Remark 13.7.2) that
          if <M>{String.raw`X`}</M> is a locally Noetherian scheme, then the reduced
          locus is indeed open.
        </p>
      </Remark>

      <Expand kind="widget" title="Nonreduced at every positive integer">
        <p>
          This is a machine for spreading fuzz over a set that is closed under nothing
          in particular. Each new variable <M>{String.raw`y_i`}</M> plants a nilpotent
          at a different integer, and because there are infinitely many of them the
          leftover reduced locus is a complement of an infinite discrete set — never
          open in the Zariski topology.
        </p>
        <NonOpenReducedLocusWidget />
      </Expand>

      <Caution num="5.2.3" star={1} title="warning for experts">
        <p>
          If a scheme <M>{String.raw`X`}</M> is reduced, then from the definition of
          reducedness, its ring of global sections is reduced. However, the converse is
          not true. You already know enough to verify that if <M>{String.raw`X`}</M> is
          the scheme cut out by <M>{String.raw`x^2 = 0`}</M> in{' '}
          <M>{String.raw`\P^2_k`}</M>, then{' '}
          <C id="global-sections"><M>{String.raw`\Gamma(X, \sO_X)`}</M></C>{' '}
          <M>{String.raw`\iso k`}</M>, and that{' '}
          <M>{String.raw`X`}</M> is nonreduced. (This example will come up again in
          §18.1.6.)
        </p>
      </Caution>

      <Exercise num="5.2.E">
        <p>
          Suppose <M>{String.raw`X`}</M> is quasicompact, and <M>{String.raw`f`}</M> is
          a function that vanishes at all points of <M>{String.raw`X`}</M>. Show that
          there is some <M>{String.raw`n`}</M> such that{' '}
          <M>{String.raw`f^n = 0`}</M>. Show that this may fail if{' '}
          <M>{String.raw`X`}</M> is not quasicompact. (This exercise is less important,
          but shows why we like quasicompactness, and gives a standard pathology when
          quasicompactness doesn’t hold.) Hint: take an infinite disjoint union of{' '}
          <M>{String.raw`\Spec A_n`}</M> with{' '}
          <M>{String.raw`A_n := k[\epsilon]/(\epsilon^n)`}</M>. This scheme arises again
          in §8.3.2 (see Figure 8.4 for a picture) and in Caution/Example 8.3.11.
        </p>
      </Exercise>

      <Definition num="5.2.4">
        <p>
          A scheme <M>{String.raw`X`}</M> is <strong>integral</strong> if it is
          nonempty, and <M>{String.raw`\sO_X(U)`}</M> is an{' '}
          <C id="integral-domain">integral domain</C> for every nonempty open subset{' '}
          <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M>.
        </p>
      </Definition>

      <Exercise num="5.2.F" title="important">
        <p>
          Show that a scheme <M>{String.raw`X`}</M> is integral if and only if it is
          irreducible and reduced. (Thus we picture integral schemes as: “one piece, no
          fuzz”. Possible hint: Exercise 4.3.G.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Take integrality apart into its two halves">
        <p>
          Integrality is not a single idea but a product of two independent knobs: one
          piece (irreducible) and no fuzz (reduced). Each example below turns exactly
          one of them off.
        </p>
        <IntegralityWidget />
      </Expand>

      <Exercise num="5.2.G">
        <p>
          Show that an affine scheme <M>{String.raw`\Spec A`}</M> is integral if and
          only if <M>{String.raw`A`}</M> is an integral domain.
        </p>
      </Exercise>

      <Exercise num="5.2.H">
        <p>
          Suppose <M>{String.raw`X`}</M> is an integral scheme. Then{' '}
          <M>{String.raw`X`}</M> (being irreducible) has a generic point{' '}
          <M>{String.raw`\eta`}</M>. Suppose <M>{String.raw`\Spec A`}</M> is any
          nonempty affine open subset of <M>{String.raw`X`}</M>. Show that the stalk at{' '}
          <M>{String.raw`\eta`}</M>, <M>{String.raw`\sO_{X,\eta}`}</M> is naturally
          identified with <M>{String.raw`K(A)`}</M>, the{' '}
          <C id="fraction-field">fraction field</C> of <M>{String.raw`A`}</M>. This is
          called the <strong><C id="function-field">function field</C></strong>{' '}
          <M>{String.raw`K(X)`}</M> of <M>{String.raw`X`}</M>. It can be computed on
          any nonempty open set of <M>{String.raw`X`}</M>, as any such open set contains
          the generic point. The reason for the name: we will soon think of this as the
          field of <em>rational functions on</em> <M>{String.raw`X`}</M> (Definition{' '}
          <Ref to="/ch05#n5.5.6">5.5.6</Ref> and{' '}
          <Ref to="/ch05#n5.5.Q">Exercise 5.5.Q</Ref>).
        </p>
      </Exercise>

      <Exercise num="5.2.I">
        <p>
          Suppose <M>{String.raw`X`}</M> is an integral scheme. Show that the{' '}
          <C id="restriction-map">restriction maps</C>{' '}
          <M>{String.raw`\mathrm{res}_{U,V} \colon \sO_X(U) \to \sO_X(V)`}</M> are
          inclusions so long as <M>{String.raw`V \neq \emptyset`}</M>. Suppose{' '}
          <M>{String.raw`\Spec A`}</M> is any nonempty affine open subset of{' '}
          <M>{String.raw`X`}</M> (so <M>{String.raw`A`}</M> is an integral domain).
          Show that the natural map{' '}
          <M>{String.raw`\sO_X(U) \to \sO_{X,\eta} = K(A)`}</M> (where{' '}
          <M>{String.raw`U`}</M> is any nonempty open subset) is an inclusion.
        </p>
      </Exercise>

      <p>
        Thus irreducible varieties (an important example of integral schemes defined
        later) have the convenient property that sections over different open sets can
        be considered subsets of the same ring. In particular, restriction maps (except
        to the empty set) are always inclusions, and gluing is easy: functions{' '}
        <M>{String.raw`f_i`}</M> on a cover <M>{String.raw`U_i`}</M> of{' '}
        <M>{String.raw`U`}</M> (as <M>{String.raw`i`}</M> runs over an index set) glue
        if and only if they are the same element of <M>{String.raw`K(X)`}</M>. This is
        one reason why (irreducible) varieties are usually introduced before schemes.
      </p>

      <Caution num="5.2.5">
        <p>
          Integrality is not stalk-local (the disjoint union of two integral schemes is
          not integral, as{' '}
          <M>{String.raw`\Spec A \coprod \Spec B = \Spec(A \times B)`}</M> by Exercise
          3.6.A), but it almost is, see <Ref to="/ch05#n5.3.C">Exercise 5.3.C</Ref>.
        </p>
      </Caution>
    </Section>
  )
}
