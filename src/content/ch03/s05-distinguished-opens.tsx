import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Ref,
  WidgetFrame, Row, Choice, Slider, Toggle, Readout, Plot, Axes, Curve, Dot, Seg, Note, NumberLine,
} from '@/ui'

export default function Section35() {
  return (
    <Section num="3.5" title="A base of the Zariski topology on Spec A: Distinguished open sets">
      <p>
        If <M>{String.raw`f \in A`}</M>, define the{' '}
        <C id="distinguished-open-set"><strong>distinguished open set</strong></C>
      </p>
      <MD>{String.raw`\begin{aligned}
D(f) \quad &:= \quad \{[\fp] \in \Spec A \ : \ f \notin \fp\} \\
&= \quad \{[\fp] \in \Spec A \ : \ f([\fp]) \neq 0\}.
\end{aligned}`}</MD>
      <p>
        It is the locus where <M>{String.raw`f`}</M> doesn’t vanish. (I often privately write this
        as <M>{String.raw`D(f \neq 0)`}</M> to remind myself of this. I also privately call this the
        “Doesn’t-vanish set” of <M>{String.raw`f`}</M> in analogy with <M>{String.raw`V(f)`}</M>{' '}
        being the Vanishing set of <M>{String.raw`f`}</M>.) We have already seen this set when
        discussing <M>{String.raw`\Spec A_f`}</M> as a subset of <M>{String.raw`\Spec A`}</M>. For
        example, we have observed that the Zariski-topology on the distinguished open set{' '}
        <M>{String.raw`D(f) \subset \Spec A`}</M> coincides with the Zariski topology on{' '}
        <M>{String.raw`\Spec A_f`}</M> (<Ref to="/ch03#n3.4.I">Exercise 3.4.I</Ref>).
      </p>
      <p>
        The reason these sets are important is that they form a particularly nice{' '}
        <C id="basis-of-a-topology">base</C> for the (Zariski) topology:
      </p>

      <Exercise num="3.5.A" title="easy">
        <p>
          Show that the distinguished open sets form a base for the (Zariski) topology. (Hint: Given
          a subset <M>{String.raw`S \subset A`}</M>, show that the complement of{' '}
          <M>{String.raw`V(S)`}</M> is <M>{String.raw`\cup_{f \in S} D(f)`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Cover a closed set’s complement by distinguished opens">
        <p>
          A base is a supply of open sets from which every open set can be built by unions. Deleting
          the vanishing set of a whole collection <M>{String.raw`S`}</M> is the same as taking the
          union of the “doesn’t vanish” sets of its members, one at a time.
        </p>
        <BaseWidget />
      </Expand>

      <p>
        Here are some important but not difficult exercises to give you a feel for this concept.
      </p>

      <Exercise num="3.5.B">
        <p>
          Suppose <M>{String.raw`f_i \in A`}</M> as <M>{String.raw`i`}</M> runs over some index set{' '}
          <M>{String.raw`J`}</M>. Show that{' '}
          <M>{String.raw`\cup_{i \in J} D(f_i) = \Spec A`}</M> if and only if{' '}
          <M>{String.raw`(\{f_i\}_{i \in J}) = A`}</M>, or equivalently and very usefully, if there
          are <M>{String.raw`a_i`}</M> (<M>{String.raw`i \in J`}</M>), all but finitely many{' '}
          <M>{String.raw`0`}</M>, such that <M>{String.raw`\sum_{i \in J} a_i f_i = 1`}</M>. (One of
          the directions will use the fact that any proper ideal of <M>{String.raw`A`}</M> is
          contained in some maximal ideal.)
        </p>
      </Exercise>

      <Expand kind="widget" title="When do a few distinguished opens cover everything?">
        <p>
          The sets <M>{String.raw`D(f_i)`}</M> cover <M>{String.raw`\Spec A`}</M> exactly when the{' '}
          <M>{String.raw`f_i`}</M> generate the unit ideal — that is, when some combination of them
          equals <M>{String.raw`1`}</M>. Pick generators in <M>{String.raw`\Z`}</M> and watch the
          uncovered points disappear the moment their gcd becomes <M>{String.raw`1`}</M>.
        </p>
        <CoverWidget />
      </Expand>

      <Exercise num="3.5.C">
        <p>
          Show that if <M>{String.raw`\Spec A`}</M> is an infinite union of distinguished open sets{' '}
          <M>{String.raw`\cup_{j \in J} D(f_j)`}</M>, then in fact it is a union of a finite number
          of these, i.e., there is a finite subset <M>{String.raw`J'`}</M> so that{' '}
          <M>{String.raw`\Spec A = \cup_{j \in J'} D(f_j)`}</M>. (Hint:{' '}
          <Ref to="/ch03#n3.5.B">Exercise 3.5.B</Ref>.)
        </p>
      </Exercise>

      <Exercise num="3.5.D" title="easy">
        <p>
          Show that <M>{String.raw`D(f) \cap D(g) = D(fg)`}</M>.
        </p>
      </Exercise>

      <Exercise num="3.5.E" title="important; cf. Exercise 3.4.J">
        <p>
          Show that <M>{String.raw`D(f) \subset D(g)`}</M> if and only if{' '}
          <M>{String.raw`f^n \in (g)`}</M> for some <M>{String.raw`n \ge 1`}</M>, if and only if{' '}
          <M>{String.raw`g`}</M> is an invertible element of <M>{String.raw`A_f`}</M>.
        </p>
      </Exercise>

      <p>
        We will use <Ref to="/ch03#n3.5.E">Exercise 3.5.E</Ref> often. You can solve it thinking
        purely algebraically, but the following geometric interpretation may be helpful. (You should
        try to draw your own picture to go with this discussion.) Inside{' '}
        <M>{String.raw`\Spec A`}</M>, we have the closed subset{' '}
        <M>{String.raw`V(g) = \Spec A/(g)`}</M>, where <M>{String.raw`g`}</M> vanishes, and its
        complement <M>{String.raw`D(g)`}</M>, where <M>{String.raw`g`}</M> doesn’t vanish. Then{' '}
        <M>{String.raw`f`}</M> is a function on this closed subset <M>{String.raw`V(g)`}</M> (or
        more precisely, on <M>{String.raw`\Spec A/(g)`}</M>), and by assumption it vanishes at all
        points of the closed subset. Now any function vanishing at every point of the spectrum of a
        ring must be nilpotent (Theorem <Ref to="/ch03#n3.2.12">3.2.12</Ref>). In other words, there
        is some <M>{String.raw`n`}</M> such that <M>{String.raw`f^n = 0`}</M> in{' '}
        <M>{String.raw`A/(g)`}</M>, i.e., <M>{String.raw`f^n \equiv 0 \pmod g`}</M> in{' '}
        <M>{String.raw`A`}</M>, i.e., <M>{String.raw`f^n \in (g)`}</M>.
      </p>

      <Expand kind="widget" title="D(f) ⊂ D(g), read geometrically">
        <p>
          “<M>{String.raw`f`}</M> vanishes wherever <M>{String.raw`g`}</M> does” is a statement
          about sets; “<M>{String.raw`f^n \in (g)`}</M>” is a statement about the ring. The bridge
          is Theorem <Ref to="/ch03#n3.2.12">3.2.12</Ref>, applied to{' '}
          <M>{String.raw`A/(g)`}</M>. Compare pairs in <M>{String.raw`k[x]`}</M>.
        </p>
        <ContainmentWidget />
      </Expand>

      <Exercise num="3.5.F" title="easy">
        <p>
          Show that <M>{String.raw`D(f) = \emptyset`}</M> if and only if{' '}
          <M>{String.raw`f \in \mathfrak{N}`}</M>.
        </p>
      </Exercise>
    </Section>
  )
}

/* ------------------------------------------------------------------ widgets */

function BaseWidget() {
  const [useF, setUseF] = useState(true)
  const [useG, setUseG] = useState(false)
  return (
    <WidgetFrame
      title="The complement of V(S) is ⋃ D(f)"
      onReset={() => { setUseF(true); setUseG(false) }}
      caption={
        <>
          With <M>{String.raw`S = \{y - x^2,\ y\}`}</M>, the closed set{' '}
          <M>{String.raw`V(S)`}</M> is the intersection of the parabola and the{' '}
          <M>{String.raw`x`}</M>-axis, and its complement is{' '}
          <M>{String.raw`D(y-x^2) \cup D(y)`}</M>.
        </>
      }
    >
      <Row>
        <Toggle label="D(y − x²)" value={useF} onChange={setUseF} />
        <Toggle label="D(y)" value={useG} onChange={setUseG} />
      </Row>
      <Row>
        <Readout
          label="missing from the union"
          value={
            useF && useG ? 'only the origin' : useF ? 'the whole parabola' : useG ? 'the x-axis' : 'everything'
          }
        />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.4, 3.2]} height={220}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => x * x} stroke={useF && useG ? '#d6d3d1' : '#7c3aed'} />
        <Curve f={() => 0} stroke={useF && useG ? '#d6d3d1' : '#0d9488'} />
        {useF && useG && <Dot x={0} y={0} r={5} fill="#7c3aed" />}
        <Note x={-2.3} y={2.8}>
          {useF && useG
            ? 'coloured curves are now covered; only the origin is left out'
            : 'coloured curves are still missing from the union'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

function CoverWidget() {
  const [a, setA] = useState(4)
  const [b, setB] = useState(6)
  const gcd = (m: number, n: number): number => (n === 0 ? Math.abs(m) : gcd(n, m % n))
  const g = gcd(a, b)
  const primes = [2, 3, 5, 7, 11, 13]
  const uncovered = primes.filter((p) => a % p === 0 && b % p === 0)
  return (
    <WidgetFrame
      title="D(a) ∪ D(b) ⊂ Spec Z"
      onReset={() => { setA(4); setB(6) }}
      caption={
        <>
          <M>{String.raw`D(a) \cup D(b) = \Spec \Z`}</M> exactly when{' '}
          <M>{String.raw`\gcd(a,b) = 1`}</M>, i.e. when{' '}
          <M>{String.raw`xa + yb = 1`}</M> has a solution — Bézout is{' '}
          <Ref to="/ch03#n3.5.B">Exercise 3.5.B</Ref> in disguise.
        </>
      }
    >
      <Row>
        <Slider label="a" value={a} onChange={setA} min={2} max={30} />
        <Slider label="b" value={b} onChange={setB} min={2} max={30} />
        <Readout label="gcd" value={g} />
        <Readout label="covers Spec Z?" value={g === 1 ? 'yes' : 'no'} />
      </Row>
      <NumberLine
        points={[
          ...primes.map((p, i) => ({
            at: 0.08 + i * 0.14,
            label: `(${p})`,
            kind: (uncovered.includes(p) ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed',
          })),
          { at: 0.95, label: '(0)', kind: 'generic' as const },
        ]}
        label={uncovered.length ? `uncovered: ${uncovered.map((p) => `(${p})`).join(', ')}` : 'every point is covered'}
      />
    </WidgetFrame>
  )
}

function ContainmentWidget() {
  const [pair, setPair] = useState<'a' | 'b' | 'c'>('a')
  const data = {
    a: { f: 'x', g: 'x²', contained: true, why: 'f² = x² ∈ (x²), so D(x) ⊂ D(x²) — in fact they are equal.' },
    b: { f: 'x', g: 'x(x−1)', contained: false, why: 'no power of x lies in (x(x−1)): D(x) contains the point [(x−1)], which D(x(x−1)) does not.' },
    c: { f: 'x(x−1)', g: 'x', contained: true, why: 'f = x(x−1) is already a multiple of x, so n = 1 works, and indeed D(x(x−1)) deletes one point more than D(x) does.' },
  } as const
  const cur = data[pair]
  return (
    <WidgetFrame
      title="Comparing distinguished opens in k[x]"
      onReset={() => setPair('a')}
    >
      <Row>
        <Choice
          value={pair}
          onChange={setPair}
          options={[
            { value: 'a', label: 'f = x, g = x²' },
            { value: 'b', label: 'f = x, g = x(x−1)' },
            { value: 'c', label: 'f = x(x−1), g = x' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="D(f) ⊂ D(g)?" value={cur.contained ? 'yes' : 'no'} />
        <Readout label="fⁿ ∈ (g)?" value={cur.contained ? 'yes' : 'no'} />
      </Row>
      <p className="text-[13px] text-stone-700">{cur.why}</p>
      <Plot xDomain={[-1.4, 2.4]} yDomain={[-1, 1]} height={130}>
        <Seg from={[-1.3, 0]} to={[2.3, 0]} stroke="#78716c" />
        <Dot x={0} y={0} r={4} label="[(x)]" labelDy={16} labelDx={-12} />
        <Dot x={1} y={0} r={4} label="[(x−1)]" labelDy={16} labelDx={-16} />
        <Note x={-1.3} y={0.55}>points deleted by D(x): the origin; by D(x(x−1)): both</Note>
      </Plot>
    </WidgetFrame>
  )
}
