import { useState } from 'react'
import {
  M, MD, EqTag, Section, Theorem, Exercise, Remark, Aside, C, Expand, Fig, Cite, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout, Choice,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Exercise 5.5.A: the three possible supports on Spec k[x,y]/(y², xy). */
function SupportWidget() {
  const [poly, setPoly] = useState(true)
  const [yPart, setYPart] = useState(false)
  const support = poly ? 'the entire space' : yPart ? 'the origin' : 'the empty set'
  return (
    <WidgetFrame
      title="Every support is one of three closed sets"
      onReset={() => { setPoly(true); setYPart(false) }}
      caption={
        <>
          Every element of <M>{String.raw`k[x,y]/(y^2, xy)`}</M> can be written{' '}
          <M>{String.raw`f = p(x) + c\,y`}</M>. If{' '}
          <M>{String.raw`p \neq 0`}</M> then <M>{String.raw`f`}</M> is nonzero in the
          stalk at the generic point, so its support is everything. If{' '}
          <M>{String.raw`p = 0`}</M> and <M>{String.raw`c \neq 0`}</M> then{' '}
          <M>{String.raw`f = cy`}</M> dies once <M>{String.raw`x`}</M> is inverted, and
          the support shrinks to the origin. Those two closed sets have generic points{' '}
          <M>{String.raw`[(y)]`}</M> and <M>{String.raw`[(x,y)]`}</M> — the two
          associated points.
        </>
      }
    >
      <Row>
        <Toggle label="p(x) ≠ 0" value={poly} onChange={setPoly} />
        <Toggle label="c ≠ 0 (a y-term is present)" value={yPart} onChange={setYPart} />
        <Readout label="Supp f" value={support} />
      </Row>
      <Plot xDomain={[-2.5, 2.5]} yDomain={[-1.1, 1.5]} height={165}>
        <Seg
          from={[-2.2, 0]} to={[2.2, 0]}
          stroke={poly ? '#7c3aed' : '#d6d3d1'} width={poly ? 3 : 1.5}
        />
        {(poly || yPart) && (
          <>
            <Dot x={0} y={0} r={11} fill={poly || yPart ? '#a78bfa66' : '#e7e5e4'} />
            <Dot x={0} y={0} r={7} fill={poly || yPart ? '#a78bfa99' : '#e7e5e4'} />
          </>
        )}
        <Dot x={0} y={0} r={3.5} fill={poly || yPart ? '#1c1917' : '#d6d3d1'} />
        <Note x={-2.3} y={1.1} fill="#44403c">Spec k[x,y]/(y², xy)</Note>
        <Note x={-2.3} y={-0.8} fill="#57534e">support: {support}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Figure 5.2: six associated points, three of them embedded. */
function AssociatedPictureWidget() {
  const [on, setOn] = useState<boolean[]>([false, false, false, false, false, false])
  const toggle = (i: number) =>
    setOn((prev) => prev.map((v, j) => (j === i ? !v : v)))
  const zerodivisor = on.some(Boolean)
  const labels = [
    'plane (generic pt)', 'line (generic pt)', 'isolated point',
    'embedded pt on plane', 'embedded pt on line', 'embedded pt at the node',
  ]
  return (
    <WidgetFrame
      title="A function is a zerodivisor iff it vanishes at an associated point"
      onReset={() => setOn([false, false, false, false, false, false])}
      caption={
        <>
          Property (C) turns “zerodivisor” — an algebraic condition — into a check at
          six points. Switch on the associated points where your function happens to
          vanish; the moment any one of them lights up, the function kills something
          nonzero.
        </>
      }
    >
      <Row>
        {labels.map((l, i) => (
          <Toggle key={l} label={`f vanishes at ${l}`} value={on[i]} onChange={() => toggle(i)} />
        ))}
      </Row>
      <Row>
        <Readout label="associated points hit" value={on.filter(Boolean).length} />
        <Readout label="zerodivisor?" value={zerodivisor ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-0.6, 6.6]} yDomain={[-1.4, 3.2]} height={225}>
        {/* the 2-dimensional component, drawn as a parallelogram */}
        <Seg from={[0.3, 0]} to={[4.3, 0]} stroke={on[0] ? '#7c3aed' : '#78716c'} width={on[0] ? 2.5 : 1.2} />
        <Seg from={[4.3, 0]} to={[5.3, 0.9]} stroke={on[0] ? '#7c3aed' : '#78716c'} width={on[0] ? 2.5 : 1.2} />
        <Seg from={[5.3, 0.9]} to={[1.3, 0.9]} stroke={on[0] ? '#7c3aed' : '#78716c'} width={on[0] ? 2.5 : 1.2} />
        <Seg from={[1.3, 0.9]} to={[0.3, 0]} stroke={on[0] ? '#7c3aed' : '#78716c'} width={on[0] ? 2.5 : 1.2} />
        {/* the embedded curve inside the plane */}
        <Seg from={[0.9, 0.45]} to={[4.9, 0.45]} stroke={on[1] ? '#7c3aed' : '#1c1917'} width={on[1] ? 4.5 : 3} />
        {/* the skew line */}
        <Seg from={[1.1, 2.1]} to={[3.4, 2.9]} stroke={on[1] ? '#7c3aed' : '#1c1917'} width={on[1] ? 3.5 : 2.5} />
        {/* the isolated fuzzy point */}
        <Dot x={5.4} y={2.5} r={9} fill={on[2] ? '#a78bfa' : '#78716c'} />
        <ParamCurve
          x={(t) => t}
          y={(t) => 2.2 + 0.42 * Math.sin(1.9 * (t - 3.4))}
          t0={3.35} t1={5.35} samples={120} stroke="#44403c" width={1.1}
        />
        {/* embedded points */}
        <Dot x={2.1} y={0.45} r={on[3] ? 7 : 5} fill={on[3] ? '#7c3aed' : '#44403c'} />
        <Dot x={3.9} y={0.45} r={on[4] ? 7 : 5} fill={on[4] ? '#7c3aed' : '#44403c'} />
        <Dot x={2.3} y={2.52} r={on[5] ? 7 : 5} fill={on[5] ? '#7c3aed' : '#44403c'} />
        <Note x={-0.5} y={3.0} fill="#57534e">
          6 associated points; 3 of them embedded
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

type FnKey = 'a' | 'b' | 'c'

/** Exercise 5.5.H, checkable: which of three functions is a zerodivisor? */
function FuzzyPictureWidget() {
  const [key, setKey] = useState<FnKey>('a')
  const info: Record<FnKey, { tex: string; hits: string[]; zd: boolean }> = {
    a: {
      tex: String.raw`x + y - 2`,
      hits: ['[(x-1, y-1)]'],
      zd: true,
    },
    b: {
      tex: String.raw`x + y - 3`,
      hits: [],
      zd: false,
    },
    c: {
      tex: String.raw`y - x^2`,
      hits: ['[(y - x^2)]', '[(x-1,y-1)]', '[(x-2,y-2)]'],
      zd: true,
    },
  }
  const d = info[key]
  const vanishLine = (x: number) => (key === 'a' ? 2 - x : key === 'b' ? 3 - x : x * x)
  return (
    <WidgetFrame
      title="Practice with fuzzy pictures"
      onReset={() => setKey('a')}
      caption={
        <>
          <M>{String.raw`X = \Spec \C[x,y]/I`}</M> has associated points{' '}
          <M>{String.raw`[(y - x^2)]`}</M> (the generic point of the parabola),{' '}
          <M>{String.raw`[(x-1, y-1)]`}</M> and <M>{String.raw`[(x-2,y-2)]`}</M> (two
          embedded points sitting on it). A function is a zerodivisor precisely when it
          vanishes at one of these three. Note that <M>{String.raw`x+y-3`}</M> does
          meet the parabola, but not <em>at</em> an associated point, and it does not
          vanish identically on any component — so it is not a zerodivisor.
        </>
      }
    >
      <Row>
        <Choice
          label="f ="
          value={key}
          onChange={setKey}
          options={[
            { value: 'a', label: 'x + y − 2' },
            { value: 'b', label: 'x + y − 3' },
            { value: 'c', label: 'y − x²' },
          ]}
        />
        <Readout label="zerodivisor?" value={d.zd ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-1.2, 3.4]} yDomain={[-1, 5]} height={235}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => x * x} stroke={key === 'c' ? '#7c3aed' : '#1c1917'} width={key === 'c' ? 3.5 : 2.2} />
        <Curve f={vanishLine} stroke="#be123c" width={1.6} dash="5 4" />
        <Dot x={1} y={1} r={11} fill="#a78bfa55" />
        <Dot x={1} y={1} r={4} fill={d.hits.some((h) => h.includes('x-1')) ? '#7c3aed' : '#1c1917'} />
        <Dot x={2} y={4} r={11} fill="#a78bfa55" />
        <Dot x={2} y={4} r={4} fill={d.hits.some((h) => h.includes('x-2')) ? '#7c3aed' : '#1c1917'} />
        <Note x={-1.1} y={4.6} fill="#be123c">dashed: where f vanishes</Note>
        <Note x={-1.1} y={4.15} fill="#57534e">fuzzy dots: the two embedded points</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Definition 5.5.6: which fractions count as rational functions. */
function RationalFunctionWidget() {
  const [roots, setRoots] = useState<Record<number, boolean>>({ 0: false, 1: true, 2: false, 3: true })
  const chosen = [0, 1, 2, 3].filter((r) => roots[r])
  const badAtOrigin = roots[0]
  return (
    <WidgetFrame
      title="Which fractions are rational functions?"
      onReset={() => setRoots({ 0: false, 1: true, 2: false, 3: true })}
      caption={
        <>
          On <M>{String.raw`\Spec k[x,y]/(y^2, xy)`}</M> the associated points are the
          generic point and the origin, so a rational function must be defined on an
          open set containing <em>both</em>. Putting a factor of{' '}
          <M>{String.raw`x`}</M> in the denominator throws the origin out of the domain,
          and the fraction stops being a rational function — this is exactly why{' '}
          <M>{String.raw`\frac{x-2}{(x-1)(x-3)}`}</M> qualifies and{' '}
          <M>{String.raw`\frac{x-2}{x(x-1)}`}</M> does not.
        </>
      }
    >
      <Row>
        {[0, 1, 2, 3].map((r) => (
          <Toggle
            key={r}
            label={r === 0 ? 'factor x' : `factor (x − ${r})`}
            value={!!roots[r]}
            onChange={(v) => setRoots((p) => ({ ...p, [r]: v }))}
          />
        ))}
      </Row>
      <Row>
        <Readout
          label="denominator"
          value={chosen.length ? chosen.map((r) => (r === 0 ? 'x' : `(x−${r})`)).join('') : '1'}
        />
        <Readout label="a rational function?" value={badAtOrigin ? 'no' : 'yes'} />
      </Row>
      <Plot xDomain={[-1.2, 4.4]} yDomain={[-1.1, 1.5]} height={160}>
        <Seg from={[-1, 0]} to={[4.1, 0]} />
        {[0, 1, 2, 3].map((r) => (
          <Dot
            key={r}
            x={r} y={0}
            r={roots[r] ? 5 : 3}
            fill={roots[r] ? '#be123c' : '#1c1917'}
            hollow={roots[r]}
          />
        ))}
        <Dot x={0} y={0} r={10} fill="#a78bfa55" />
        <Note x={0} y={0.45} anchor="middle" fill="#6d28d9">associated</Note>
        <Note x={-1.15} y={-0.75} fill="#57534e">
          {badAtOrigin
            ? 'the origin is removed from the domain — not a rational function'
            : 'domain of definition still contains every associated point'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Ass of Z/n, where everything can be computed by hand. */
function AssModuleWidget() {
  const [n, setN] = useState(12)
  const primes: number[] = (() => {
    const out: number[] = []
    let m = n
    for (let p = 2; p <= m; p++) while (m % p === 0) { if (!out.includes(p)) out.push(p); m /= p }
    return out
  })()
  const zerodivisors = Array.from({ length: n }, (_, i) => i).filter(
    (a) => a !== 0 && primes.some((p) => a % p === 0),
  )
  return (
    <WidgetFrame
      title="Ass(Z/n), by hand"
      onReset={() => setN(12)}
      caption={
        <>
          For <M>{String.raw`A = \Z`}</M> and{' '}
          <M>{String.raw`M = \Z/n`}</M>, an associated prime is the annihilator of an
          element: <M>{String.raw`\Ann(n/p) = (p)`}</M> for each prime{' '}
          <M>{String.raw`p \mid n`}</M>, and there are no others. Theorem 5.5.10(c) then
          says the zerodivisors are exactly the union of these primes — every integer
          sharing a factor with <M>{String.raw`n`}</M>. Notice that{' '}
          <M>{String.raw`\Ass`}</M> depends only on which primes divide{' '}
          <M>{String.raw`n`}</M>, not on their multiplicities.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={2} max={36} />
        <Readout label="Ass(Z/n)" value={primes.map((p) => `(${p})`).join(', ')} />
        <Readout label="# associated primes" value={primes.length} />
      </Row>
      <div className="mt-2 rounded border border-stone-200 bg-white p-2 text-[12.5px]">
        <p className="mb-1 text-stone-600">
          Zerodivisors of <M>{String.raw`\Z/n`}</M> (residues shaded):
        </p>
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: n }, (_, i) => i).map((a) => (
            <span
              key={a}
              className={`inline-block w-6 rounded text-center font-mono text-[11px] ${
                zerodivisors.includes(a)
                  ? 'bg-violet-200 text-violet-900'
                  : 'bg-stone-100 text-stone-500'
              }`}
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S55() {
  return (
    <Section
      num="5.5"
      title="The crucial points of a scheme that control everything: Associated points and primes"
    >
      <p>
        The <C id="associated-point">associated points</C> of a scheme are the few
        crucial points of the scheme that capture essential information about its (sheaf
        of) functions. There are several quite different ways of describing them, most
        of which are quite algebraic. We will take a nonstandard approach, beginning with
        geometric motivation. Because they involve both nilpotents and generic points —
        two concepts not part of your prior geometric intuition — it can take some time
        to make them “geometric” in your head. We will first meet them in a motivating
        example in two ways. We will then discuss their key properties. Finally, we give
        proper (algebraic) definitions and proofs. As is almost always the case in
        mathematics, it is much more important to remember the properties than it is to
        remember their proofs.
      </p>

      <p>
        There are other approaches to associated points. Most notably, the algebraically
        most central view is via a vitally important algebraic construction,{' '}
        <C id="primary-decomposition">primary decomposition</C>, mentioned only briefly
        in Aside <Ref to="/ch05#n5.5.13">5.5.13</Ref>.
      </p>

      <p id="n5.5.1">
        <strong>5.5.1.</strong> <em>Associated points as “fuzz attractors”.</em> Recall
        Figure 4.4, our “fuzzy” picture of the nonreduced scheme{' '}
        <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M>. When this picture was introduced,
        we mentioned that the “fuzz” at the origin indicated that the nonreduced
        behavior was concentrated there. This was justified in Exercise{' '}
        <Ref to="/ch05#n5.2.C">5.2.C</Ref>: the origin is the only point where the stalk
        of the structure sheaf is nonreduced. Thus the different levels of reducedness
        are concentrated along two irreducible closed subsets — the origin, and the
        entire <M>{String.raw`x`}</M>-axis. Since irreducible closed subsets are in
        bijection with points, we may as well say that the two key points with respect to
        “levels of nonreducedness” were the generic point <M>{String.raw`[(y)]`}</M>, and
        the origin <M>{String.raw`[(x, y)]`}</M>. These will be the associated points of
        this scheme.
      </p>

      <p id="n5.5.2">
        <strong>5.5.2.</strong>{' '}
        <em>
          Better: associated points as generic points of irreducible components of the
          support of sections.
        </em>
      </p>
      <p>
        We now give a seemingly unrelated exercise about the same scheme. Recall that the{' '}
        <C id="support">support</C> of a function on a scheme (Definition 2.4.2) is a{' '}
        <em>closed</em> subset.
      </p>

      <Exercise num="5.5.A">
        <p>
          Suppose <M>{String.raw`f`}</M> is a function on{' '}
          <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M> (i.e.,{' '}
          <M>{String.raw`f \in k[x, y]/(y^2, xy)`}</M>). Show that{' '}
          <M>{String.raw`\Supp f`}</M> is either the empty set, or the origin, or the
          entire space.
        </p>
      </Exercise>

      <Expand kind="widget" title="Only three supports are possible">
        <p>
          Run through every function on this scheme at once. The ring has{' '}
          <M>{String.raw`k`}</M>-basis <M>{String.raw`1, x, x^2, \ldots, y`}</M>, so the
          only thing that matters is whether the polynomial part vanishes and whether the{' '}
          <M>{String.raw`y`}</M>-term is there.
        </p>
        <SupportWidget />
      </Expand>

      <p>
        The fact that the same closed subsets arise in two different ways is no
        coincidence — their generic points are the associated points of{' '}
        <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M>.
      </p>

      <p>
        We discuss associated points first in the affine case{' '}
        <M>{String.raw`\Spec A`}</M>. We assume that <M>{String.raw`A`}</M> is
        Noetherian, and we take this as a standing assumption when discussing associated
        points. More generally, we will discuss associated points of{' '}
        <M>{String.raw`M`}</M> where <M>{String.raw`M`}</M> is a finitely generated{' '}
        <M>{String.raw`A`}</M> <C id="module">module</C> (and <M>{String.raw`A`}</M> is
        Noetherian). When speaking of rings rather than schemes, we speak of{' '}
        <em>associated prime ideals</em> rather than <em>associated points</em>.
        Associated primes and associated points can be defined more generally, and we
        discuss one easy case (the integral case) in Exercise{' '}
        <Ref to="/ch05#n5.5.Q">5.5.Q</Ref>.
      </p>

      <p>
        We now state three essential properties, to be justified later. The first is the
        most important.
      </p>

      <p className="ml-6">
        <strong>(A)</strong>{' '}
        <em>
          The associated primes/points of <M>{String.raw`M`}</M> are precisely the
          generic points of irreducible components of the support of some element of{' '}
          <M>{String.raw`M`}</M> (on <M>{String.raw`\Spec A`}</M>).
        </em>
      </p>

      <p>
        For example, by Exercise <Ref to="/ch05#n5.5.A">5.5.A</Ref>,{' '}
        <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M> has two associated points. As
        another example:
      </p>

      <Exercise num="5.5.B" title="assuming (A)">
        <p>
          Suppose <M>{String.raw`A`}</M> is an integral domain. Show that the generic
          point is the only associated point of <M>{String.raw`\Spec A`}</M>.
        </p>
      </Exercise>

      <p>
        (<em>Important note:</em> Exercises 5.5.B–5.5.H require you to work directly from
        some axioms, not from our later definitions. If this troubles you, feel free to
        work through the definitions, and use the later exercises rather than the
        geometric axioms (A)–(C) to solve these problems. But you may be surprised at how
        short the arguments actually are, assuming the geometric axioms.)
      </p>

      <p>
        We could take (A) as the definition, although in our rigorous development below,
        we will take a different (but logically equivalent) starting point. (Unimportant
        aside: if <M>{String.raw`A`}</M> is a ring that is not necessarily Noetherian,
        then (A) is the definition of a <em>weakly associated prime</em>, see{' '}
        <Cite k="Stacks" at="tag 0547" />.)
      </p>

      <p>The next property makes (A) more striking.</p>

      <p className="ml-6">
        <strong>(B)</strong>{' '}
        <em>
          <M>{String.raw`M`}</M> has a finite number of associated primes/points.
        </em>
      </p>

      <p>
        For example, there are only a <em>finite</em> number of irreducible closed
        subsets of <M>{String.raw`\Spec A`}</M>, such that the only possible supports of
        functions of <M>{String.raw`\Spec A`}</M> are unions of these. You may find this
        unexpected, although the examples above may have prepared you for it. You should
        interpret this as another example of Noetherianness forcing some sort of
        finiteness. (For example, we will see that this generalizes “finiteness of
        irreducible components”, cf. Proposition 3.6.15. And to get an idea of what can
        go wrong without Noetherian hypotheses, you can ponder the scheme of{' '}
        <Ref to="/ch05#n5.2.2">Remark 5.2.2</Ref>.) This gives some meaning to the
        statement that their generic points are the few crucial points of the scheme.
      </p>

      <p>
        We will see (in Exercise <Ref to="/ch05#n5.5.O">5.5.O</Ref>) that we can
        completely describe which subsets of <M>{String.raw`\Spec A`}</M> are the support
        of an element of <M>{String.raw`M`}</M>: precisely those subsets which are the
        closure of a subset of the associated points.
      </p>

      <p id="n5.5.3">
        <strong>5.5.3.</strong> We immediately see from (A) that{' '}
        <em>
          if <M>{String.raw`M = A`}</M>, the generic points of the irreducible components
          of <M>{String.raw`\Spec A`}</M> are associated points of{' '}
          <M>{String.raw`M = A`}</M>
        </em>
        , by considering the function 1. The other associated points of{' '}
        <M>{String.raw`\Spec A`}</M> are called <strong>embedded points</strong>. Thus in
        the case of <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M> (Figure 4.4), the origin
        is the only embedded point (by Exercise{' '}
        <Ref to="/ch05#n5.5.A">5.5.A</Ref>).
      </p>

      <Exercise num="5.5.C" title="assuming (A)">
        <p>
          Show that if <M>{String.raw`A`}</M> is reduced, <M>{String.raw`\Spec A`}</M>{' '}
          has no embedded points. Hints: (i) first deal with the case where{' '}
          <M>{String.raw`A`}</M> is integral, i.e., where <M>{String.raw`\Spec A`}</M> is
          irreducible. (ii) Then deal with the general case. If <M>{String.raw`f`}</M> is
          a nonzero function on a reduced affine scheme, show that{' '}
          <M>{String.raw`\Supp f = \overline{D(f)}`}</M>: the support is the closure of
          the locus where <M>{String.raw`f`}</M> doesn’t vanish. Show that{' '}
          <M>{String.raw`\overline{D(f)}`}</M> is the union of the irreducible components
          meeting <M>{String.raw`D(f)`}</M>, using (i).
        </p>
      </Exercise>

      <p>Furthermore, <em>the natural map</em></p>
      <EqTag tag="5.5.3.1">{String.raw`M \to \prod_{\text{associated } \fp} M_{\fp}`}</EqTag>
      <p>
        <em>is an injection.</em> (This is an important property. Once again, the
        associated points are “where all the action happens”.) We show this by showing
        that the kernel is zero. Suppose a function <M>{String.raw`f`}</M> has a{' '}
        <C id="germ">germ</C> of zero at each associated point, so its support contains no
        associated points. It is supported on a closed subset, which by (A) must be the
        union of closures of associated points. Thus it must be supported nowhere, and
        thus be the zero function.
      </p>

      <Remark num="5.5.4" title="unimportant side remark">
        <p>
          An open subscheme <M>{String.raw`U`}</M> of a scheme <M>{String.raw`X`}</M> is
          said to be <strong>scheme-theoretically dense</strong> if any function on any
          open set <M>{String.raw`V`}</M> is 0 if it restricts to 0 on{' '}
          <M>{String.raw`U \cap V`}</M>. (We won’t use this phrase after this remark.) If{' '}
          <M>{String.raw`X`}</M> is locally Noetherian, then you can use the injection
          (5.5.3.1) (with <M>{String.raw`M = A`}</M>) to show that an open subscheme{' '}
          <M>{String.raw`U \subset X`}</M> is scheme-theoretically dense if and only if it
          contains all the associated points of <M>{String.raw`X`}</M>.
        </p>
      </Remark>

      <Exercise num="5.5.D" title="assuming (A)">
        <p>
          Suppose <M>{String.raw`m \in M`}</M>. Show that{' '}
          <M>{String.raw`\Supp m`}</M> is the closure of those associated points of{' '}
          <M>{String.raw`M`}</M> where <M>{String.raw`m`}</M> has nonzero germ. (Hint:{' '}
          <M>{String.raw`\Supp m`}</M> is a closed set containing the points described,
          and thus their closure. Why does it contain no other points?)
        </p>
      </Exercise>

      <Exercise num="5.5.E" title="assuming (A) and (B)">
        <p>
          Show that the locus on <M>{String.raw`\Spec A`}</M> of points{' '}
          <M>{String.raw`[\fp]`}</M> where{' '}
          <M>{String.raw`\sO_{\Spec A, [\fp]} = A_{\fp}`}</M> is nonreduced is the
          closure of those associated points of <M>{String.raw`\Spec A`}</M> whose stalks
          are nonreduced. (Hint: why do points in the closure of these associated points
          all have nonreduced stalks? Why can’t any other point have a nonreduced stalk?)
        </p>
      </Exercise>

      <Remark num="5.5.5">
        <p>
          Exercise <Ref to="/ch05#n5.5.E">5.5.E</Ref> partially explains the link between
          associated points and fuzzy pictures. (Primary decomposition, see Aside{' '}
          <Ref to="/ch05#n5.5.13">5.5.13</Ref>, gives a more explicit connection, but we
          won’t discuss it properly.) Note for future reference that once we establish
          these properties (later in this section), we will have shown that if{' '}
          <M>{String.raw`Y`}</M> is a locally Noetherian scheme, the “reduced locus” of{' '}
          <M>{String.raw`Y`}</M> is an open subset of <M>{String.raw`Y`}</M>. This
          fulfills a promise made in <Ref to="/ch05#n5.2.2">Remark 5.2.2</Ref>.
        </p>
      </Remark>

      <p className="ml-6">
        <strong>(C)</strong>{' '}
        <em>
          An element <M>{String.raw`f`}</M> of <M>{String.raw`A`}</M> is a{' '}
          <C id="zerodivisor">zerodivisor</C> of <M>{String.raw`M`}</M> (i.e., there
          exists <M>{String.raw`m \neq 0`}</M> with <M>{String.raw`fm = 0`}</M>) if and
          only if it vanishes at some associated point of <M>{String.raw`M`}</M> (i.e.,
          is contained in some associated prime of <M>{String.raw`M`}</M>).
        </em>
      </p>

      <p>One direction is clear from the previous properties. (Do you see which?)</p>

      <p>
        The next property allows us to globalize the construction of associated points to
        arbitrary (locally Noetherian) schemes.
      </p>

      <Exercise num="5.5.F" title="important, assuming (A)">
        <p>
          Show that{' '}
          <em>
            the definition in (A) of associated primes/points behaves well with respect
            to localizing
          </em>
          : if <M>{String.raw`S`}</M> is a multiplicative subset of{' '}
          <M>{String.raw`A`}</M>, then the associated primes/points of{' '}
          <M>{String.raw`S^{-1}M`}</M> are precisely those associated primes/points of{' '}
          <M>{String.raw`M`}</M> that lie in <M>{String.raw`\Spec S^{-1}A`}</M>, i.e.,
          associated primes of <M>{String.raw`M`}</M> that do not meet{' '}
          <M>{String.raw`S`}</M>.
        </p>
      </Exercise>

      <p>
        Thus the associated primes/points can be “determined locally”. For example,
        associated points of <M>{String.raw`A`}</M> can be checked by looking at stalks of
        the structure sheaf (the notion is “stalk-local”). As another example, the
        associated prime ideals of <M>{String.raw`M`}</M> may be determined by working on
        a distinguished open cover of <M>{String.raw`\Spec A`}</M>. Thanks to Important
        Exercise <Ref to="/ch05#n5.5.F">5.5.F</Ref>, we can (and do) define the{' '}
        <strong>associated points</strong> of a locally Noetherian scheme{' '}
        <M>{String.raw`X`}</M> to be those points <M>{String.raw`p \in X`}</M> such that,
        on any affine open set <M>{String.raw`\Spec A`}</M> containing{' '}
        <M>{String.raw`p`}</M>, <M>{String.raw`p`}</M> corresponds to an associated prime
        of <M>{String.raw`A`}</M>. This notion is independent of choice of affine open
        neighborhood <M>{String.raw`\Spec A`}</M>: if <M>{String.raw`p`}</M> has two
        affine open neighborhoods <M>{String.raw`\Spec A`}</M> and{' '}
        <M>{String.raw`\Spec B`}</M> (say corresponding to prime ideals{' '}
        <M>{String.raw`\fp \subset A`}</M> and <M>{String.raw`\fq \subset B`}</M>{' '}
        respectively), then <M>{String.raw`p`}</M> corresponds to an associated prime of{' '}
        <M>{String.raw`A`}</M> if and only if it corresponds to an associated prime of{' '}
        <M>{String.raw`A_{\fp} = \sO_{X,p} = B_{\fq}`}</M> if and only if it corresponds
        to an associated prime of <M>{String.raw`B`}</M>, by Important Exercise{' '}
        <Ref to="/ch05#n5.5.F">5.5.F</Ref>.
      </p>

      <p>
        (Here we are “globalizing” only the special case <M>{String.raw`M = A`}</M>. Once
        we define <C id="quasicoherent-sheaf">quasicoherent sheaves</C>, we will be able
        to globalize the case of a general <M>{String.raw`M`}</M>, see §13.6.5.)
      </p>

      <p>
        By combining the above properties, we immediately have a number of facts,
        including the following. (i) A Noetherian scheme has finitely many associated
        points. (ii) Each of the irreducible components of the support of any function on
        a locally Noetherian scheme is the union of the closures of some subset of the
        associated points. (iii) The generic points of the irreducible components of a
        locally Noetherian scheme are associated points. (The remaining associated points
        are still called <strong>embedded points</strong>.) (iv) A reduced locally
        Noetherian scheme has no embedded points. (v) The nonreduced locus of a locally
        Noetherian scheme (the locus of points <M>{String.raw`p \in X`}</M> where{' '}
        <M>{String.raw`\sO_{X,p}`}</M> is nonreduced) is the closure of those associated
        points that have nonreduced stalk.
      </p>

      <p>
        Furthermore, recall that one nice property of integral schemes{' '}
        <M>{String.raw`X`}</M> (such as irreducible affine varieties) not shared by all
        schemes is that for any nonempty open subset <M>{String.raw`U \subset X`}</M>, the
        natural map <M>{String.raw`\Gamma(U, \sO_X) \to K(X)`}</M> is an inclusion
        (Exercise <Ref to="/ch05#n5.2.I">5.2.I</Ref>). Thus all sections over any nonempty
        open set, and elements of all stalks, can be thought of as lying in a single field{' '}
        <M>{String.raw`K(X)`}</M>, which is the stalk at the generic point. Associated
        points allow us to generalize this idea.
      </p>

      <Exercise num="5.5.G" title="cf. (5.5.3.1)">
        <p>
          Assuming the above properties of associated points, show that if{' '}
          <M>{String.raw`X`}</M> is a locally Noetherian scheme, then for any open subset{' '}
          <M>{String.raw`U \subset X`}</M>, the natural map
        </p>
        <EqTag tag="5.5.5.1">{String.raw`\Gamma(U, \sO_X) \to \prod_{\text{associated } \fp \text{ in } U} \sO_{X,\fp}`}</EqTag>
        <p>is an injection.</p>
      </Exercise>

      <p>
        We can use these properties to refine our ability to visualize schemes in a way
        that captures precise mathematical information. As a first check, you should be
        able to understand Figure 5.2. As a second, you should be able to do the
        following exercise.
      </p>

      <Fig id="5.2" />

      <Expand kind="widget" title="Switch on the associated points of Figure 5.2">
        <p>
          The picture is a bookkeeping device: three components contribute their generic
          points, and three more points are marked as embedded — extra places where the
          scheme carries fuzz. Property (C) says that a function is a zerodivisor exactly
          when it vanishes at one of the six.
        </p>
        <AssociatedPictureWidget />
      </Expand>

      <Exercise num="5.5.H" title="practice with fuzzy pictures">
        <p>
          Assume the properties (A)–(C) of associated points. Suppose{' '}
          <M>{String.raw`X = \Spec \C[x, y]/I`}</M>, and that the associated points of{' '}
          <M>{String.raw`X`}</M> are <M>{String.raw`[(y - x^2)]`}</M>,{' '}
          <M>{String.raw`[(x - 1, y - 1)]`}</M>, and{' '}
          <M>{String.raw`[(x - 2, y - 2)]`}</M>.
        </p>
        <p>
          (a) Sketch <M>{String.raw`X`}</M> as a subset of{' '}
          <M>{String.raw`\A^2_{\C} = \Spec \C[x, y]`}</M>, including fuzz.
        </p>
        <p>(b) Do you have enough information to know if <M>{String.raw`X`}</M> is reduced?</p>
        <p>
          (c) Do you have enough information to know if{' '}
          <M>{String.raw`x + y - 2`}</M> is a zerodivisor? How about{' '}
          <M>{String.raw`x + y - 3`}</M>? How about <M>{String.raw`y - x^2`}</M>?
          (Exercise <Ref to="/ch05#n5.5.R">5.5.R</Ref> will verify that such an{' '}
          <M>{String.raw`X`}</M> actually exists.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Test the three functions of Exercise 5.5.H">
        <p>
          Do part (c) with the picture in front of you. The dashed line or parabola shows
          where the candidate function vanishes; compare it against the three associated
          points.
        </p>
        <FuzzyPictureWidget />
      </Expand>

      <p>
        The following exercise shows that “hypersurfaces have no embedded points”. (Of
        course, thanks to Exercise <Ref to="/ch05#n5.5.C">5.5.C</Ref>, this is interesting
        only when the hypersurface is nonreduced.)
      </p>

      <Exercise num="5.5.I">
        <p>
          Assume the properties (A)–(C) of associated points. If{' '}
          <M>{String.raw`f \in k[x_1, \ldots, x_n]`}</M> is nonzero, show that{' '}
          <M>{String.raw`A := k[x_1, \ldots, x_n]/(f)`}</M> has no embedded points. Hint:
          suppose <M>{String.raw`\overline{g} \in A`}</M> is a zerodivisor, and choose a
          lift <M>{String.raw`g \in k[x_1, \ldots, x_n]`}</M> of{' '}
          <M>{String.raw`\overline{g}`}</M>. Show that <M>{String.raw`g`}</M> has a
          common factor with <M>{String.raw`f`}</M>. (We will use this exercise in
          §18.6.3. All you should use is that{' '}
          <M>{String.raw`k[x_1, \ldots, x_n]`}</M> is a Noetherian unique factorization
          domain. We will generalize this in §26.2.7.)
        </p>
      </Exercise>

      <p id="n5.5.6">
        <strong>5.5.6.</strong> <em>Definitions: Rational functions.</em> A{' '}
        <strong><C id="rational-function">rational function</C></strong> on a locally
        Noetherian scheme is an element of the image of{' '}
        <M>{String.raw`\Gamma(U, \sO_U)`}</M> in (5.5.5.1) for some{' '}
        <M>{String.raw`U`}</M> containing all the associated points. Equivalently, the set
        of rational functions is the <C id="colimit">colimit</C> of{' '}
        <M>{String.raw`\sO_X(U)`}</M> over all open sets containing the associated points.
        Or if you prefer, a rational function is a function defined on an open set
        containing all associated points, i.e., an ordered pair{' '}
        <M>{String.raw`(U, f)`}</M>, where <M>{String.raw`U`}</M> is an open set
        containing all associated points, and{' '}
        <M>{String.raw`f \in \Gamma(U, \sO_X)`}</M>. Two such data{' '}
        <M>{String.raw`(U, f)`}</M> and <M>{String.raw`(U', f')`}</M> define the same
        rational function if and only if the restrictions of <M>{String.raw`f`}</M> and{' '}
        <M>{String.raw`f'`}</M> to <M>{String.raw`U \cap U'`}</M> are the same. If{' '}
        <M>{String.raw`X`}</M> is reduced, this is the same as requiring that they are
        defined on an open set of each of the irreducible components.
      </p>

      <p>
        For example, on <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M> (Figure 4.4),{' '}
        <M>{String.raw`\frac{x-2}{(x-1)(x-3)}`}</M> is a rational function, but{' '}
        <M>{String.raw`\frac{x-2}{x(x-1)}`}</M> is not.
      </p>

      <p>
        A rational function has a maximal <strong>domain of definition</strong>, because
        any two actual functions on an open set (i.e., sections of the structure sheaf
        over that open set) that agree as “rational functions” (i.e., on small enough open
        sets containing associated points) must be the same function, by the injectivity
        of (5.5.5.1). We say that a rational function <M>{String.raw`f`}</M> is{' '}
        <strong>regular</strong> at a point <M>{String.raw`p`}</M> if{' '}
        <M>{String.raw`p`}</M> is contained in this maximal domain of definition (or
        equivalently, if there is some open set containing <M>{String.raw`p`}</M> where{' '}
        <M>{String.raw`f`}</M> is defined). For example, on{' '}
        <M>{String.raw`\Spec k[x, y]/(y^2, xy)`}</M>, the rational function{' '}
        <M>{String.raw`\frac{x-2}{(x-1)(x-3)}`}</M> has domain of definition consisting of
        everything but 1 and 3 (i.e., <M>{String.raw`[(x - 1)]`}</M> and{' '}
        <M>{String.raw`[(x - 3)]`}</M>), and is regular away from those two points. A
        rational function is <strong>regular</strong> if it is regular at all points.
        (Unfortunately, “regular” is an overused word in mathematics, and in algebraic
        geometry in particular.)
      </p>

      <Expand kind="widget" title="Which denominators are allowed?">
        <p>
          A rational function only has to be defined near the associated points — not
          everywhere. So a denominator is legal exactly when its zero locus avoids all of
          them. Toggle factors in and out of the denominator and watch the verdict flip
          the moment the origin is excluded.
        </p>
        <RationalFunctionWidget />
      </Expand>

      <p id="n5.5.7">
        <strong>5.5.7.</strong> The rational functions form a ring, called the{' '}
        <strong>total fraction ring</strong> or <strong>total quotient ring</strong> of{' '}
        <M>{String.raw`X`}</M>. If <M>{String.raw`X = \Spec A`}</M> is affine, then this
        ring is called the <strong>total fraction (or quotient) ring</strong> of{' '}
        <M>{String.raw`A`}</M>. If <M>{String.raw`X`}</M> is integral, the total fraction
        ring is the function field <M>{String.raw`K(X)`}</M> — the stalk at the generic
        point — so this extends our earlier Definition{' '}
        <Ref to="/ch05#n5.2.H">5.2.H</Ref> of <M>{String.raw`K(\cdot)`}</M>.
      </p>

      <p id="n5.5.8">
        <strong>5.5.8. Definition and proofs.</strong>
      </p>
      <p>
        We finally define associated points, and show that they have the desired
        properties (A)–(C) (and their consequences) for locally Noetherian schemes.
        Because the definition is a useful property to remember (on the same level as
        (A)–(C)), we dignify it with a letter. We make the definition in more generality
        than we will use. Suppose <M>{String.raw`M`}</M> is an{' '}
        <M>{String.raw`A`}</M>-module, and <M>{String.raw`A`}</M> is an arbitrary ring.
      </p>

      <p className="ml-6">
        <strong>(D)</strong>{' '}
        <em>
          A prime <M>{String.raw`\fp \subset A`}</M> is said to be{' '}
          <strong>associated</strong> to <M>{String.raw`M`}</M> if{' '}
          <M>{String.raw`\fp`}</M> is the <C id="annihilator">annihilator</C> of an
          element <M>{String.raw`m`}</M> of <M>{String.raw`M`}</M> (
          <M>{String.raw`\fp = \{a \in A : am = 0\}`}</M>).
        </em>
      </p>

      <p id="n5.5.9">
        <strong>5.5.9.</strong> Equivalently, <M>{String.raw`\fp`}</M> is associated to{' '}
        <M>{String.raw`M`}</M> if and only if <M>{String.raw`M`}</M> has a submodule
        isomorphic to <M>{String.raw`A/\fp`}</M>. The set of prime ideals associated to{' '}
        <M>{String.raw`M`}</M> is denoted <M>{String.raw`\Ass M`}</M> (or{' '}
        <M>{String.raw`\Ass_A M`}</M>). Awkwardly, if <M>{String.raw`I`}</M> is an ideal
        of <M>{String.raw`A`}</M>, the associated prime ideals of the module{' '}
        <M>{String.raw`A/I`}</M> are said to be the associated prime ideals of{' '}
        <M>{String.raw`I`}</M>. This is not my fault.
      </p>

      <Theorem num="5.5.10" title="properties of associated prime ideals">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is a Noetherian ring, and{' '}
            <M>{String.raw`M \neq 0`}</M> is finitely generated.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            <em>
              (a) The set <M>{String.raw`\Ass M`}</M> is finite (property (B)) and
              nonempty.
            </em>
          </li>
          <li>
            <em>
              (b) The natural map{' '}
              <M>{String.raw`M \to \prod_{\fp \in \Ass M} M_{\fp}`}</M> is an injection
              (cf. (5.5.3.1)).
            </em>
          </li>
          <li>
            <em>
              (c) The set of zerodivisors of <M>{String.raw`M`}</M> is{' '}
              <M>{String.raw`\cup_{\fp \in \Ass M} \fp`}</M> (property (C)).
            </em>
          </li>
          <li>
            <em>
              (d) (<em>association commutes with localization</em>, cf. Important
              Exercise <Ref to="/ch05#n5.5.F">5.5.F</Ref>) If <M>{String.raw`S`}</M> is a
              multiplicative set, then
            </em>
            <MD>{String.raw`\Ass_{S^{-1}A} S^{-1}M = \Ass_A M \cap \Spec S^{-1}A`}</MD>
            <p className="text-center">
              <em>
                (<M>{String.raw`= \{ \fp \in \Ass_A M : \fp \cap S = \varnothing \}`}</M>).
              </em>
            </p>
          </li>
        </ol>
      </Theorem>

      <p>
        We prove Theorem <Ref to="/ch05#n5.5.10">5.5.10</Ref> in a series of exercises.
      </p>

      <Expand kind="widget" title="Compute Ass and the zerodivisors by hand">
        <p>
          Definition (D) is completely concrete: an associated prime is an annihilator.
          For <M>{String.raw`\Z/n`}</M> you can list them all and then watch Theorem
          5.5.10(c) predict the zerodivisors exactly.
        </p>
        <AssModuleWidget />
      </Expand>

      <Exercise num="5.5.J" title="important">
        <p>
          Suppose <M>{String.raw`M \neq 0`}</M> is an <M>{String.raw`A`}</M>-module. Show
          that if <M>{String.raw`I \subset A`}</M> is maximal among all proper ideals that
          are annihilators of elements of <M>{String.raw`M`}</M>, then{' '}
          <M>{String.raw`I`}</M> is prime, and hence{' '}
          <M>{String.raw`I \in \Ass M`}</M>. Thus if <M>{String.raw`A`}</M> is Noetherian,
          then <M>{String.raw`\Ass M`}</M> is nonempty (part of Theorem 5.5.10(a)). (This
          is a good excuse to state a general philosophy: “Quite generally, proper ideals
          maximal with respect to some property have an uncanny tendency to be prime,”{' '}
          <Cite k="E" at="p. 70" />.)
        </p>
      </Exercise>

      <Exercise num="5.5.K">
        <p>
          Suppose that <M>{String.raw`M`}</M> is a module over a Noetherian ring{' '}
          <M>{String.raw`A`}</M>. Show that <M>{String.raw`m = 0`}</M> if and only if{' '}
          <M>{String.raw`m`}</M> is 0 in <M>{String.raw`M_{\fp}`}</M> for each of the
          maximal associated prime ideals <M>{String.raw`\fp`}</M> of{' '}
          <M>{String.raw`M`}</M>. (Hint: use the previous exercise.)
        </p>
      </Exercise>

      <p>
        This immediately implies Theorem 5.5.10(b). It also implies Theorem 5.5.10(c):
        Any nonzero element of <M>{String.raw`\cup_{\fp \in \Ass M} \fp`}</M> is clearly a
        zerodivisor. Conversely, if <M>{String.raw`a`}</M> annihilates a nonzero element
        of <M>{String.raw`M`}</M>, then <M>{String.raw`a`}</M> is contained in a maximal
        annihilator ideal.
      </p>

      <Exercise num="5.5.L">
        <p>
          If <M>{String.raw`0 \to M' \to M \to M'' \to 0`}</M> is a{' '}
          <C id="short-exact-sequence">short exact sequence</C> of{' '}
          <M>{String.raw`A`}</M>-modules, show that
        </p>
        <MD>{String.raw`\Ass M' \subset \Ass M \subset \Ass M' \cup \Ass M''.`}</MD>
        <p>
          (Possible hint for the second containment: if <M>{String.raw`m \in M`}</M> has
          annihilator <M>{String.raw`\fp`}</M>, then{' '}
          <M>{String.raw`Am \iso A/\fp`}</M>.)
        </p>
      </Exercise>

      <Exercise num="5.5.M">
        <p>
          (a) If <M>{String.raw`M`}</M> is a finitely generated module over Noetherian{' '}
          <M>{String.raw`A`}</M>, show that <M>{String.raw`M`}</M> has a{' '}
          <C id="filtration">filtration</C>
        </p>
        <MD>{String.raw`0 = M_0 \subset M_1 \subset \cdots \subset M_n = M`}</MD>
        <p>
          where <M>{String.raw`M_{i+1}/M_i \iso A/\fp_i`}</M> for some prime ideal{' '}
          <M>{String.raw`\fp_i`}</M>. (If the <M>{String.raw`\fp_i`}</M> are all maximal,
          the filtration is called a <em><C id="composition-series">composition series</C></em>, see Definition 18.4.7.)
        </p>
        <p>
          (b) Show that the associated prime ideals are among the{' '}
          <M>{String.raw`\fp_i`}</M>, and thus prove Theorem 5.5.10(a).
        </p>
        <p>
          (c) Show that for each <M>{String.raw`i`}</M>,{' '}
          <M>{String.raw`\Supp A/\fp_i`}</M> is contained in{' '}
          <M>{String.raw`\Supp M`}</M>, or equivalently, that every{' '}
          <M>{String.raw`\fp_i`}</M> contains an associated prime. Hint: if{' '}
          <M>{String.raw`\fp_i`}</M> does not contain an associated prime, then localize
          at <M>{String.raw`\fp_i`}</M> to “make <M>{String.raw`M`}</M> disappear”.
          (Caution: non-associated prime ideals may be among the{' '}
          <M>{String.raw`\fp_i`}</M>: take <M>{String.raw`M = A = \Z`}</M>, and witness{' '}
          <M>{String.raw`0 \subset 2\Z \subset \Z`}</M>.)
        </p>
      </Exercise>

      <Exercise num="5.5.N">
        <p>Prove Theorem 5.5.10(d) as follows.</p>
        <p>(a) Show that</p>
        <MD>{String.raw`\Ass_A M \cap \Spec S^{-1}A \subset \Ass_{S^{-1}A} S^{-1}M.`}</MD>
        <p>
          (Hint: suppose{' '}
          <M>{String.raw`\fp \in \Ass_A M \cap \Spec S^{-1}A`}</M>, with{' '}
          <M>{String.raw`\fp = \Ann m`}</M> for <M>{String.raw`m \in M`}</M>.)
        </p>
        <p>
          (b) Suppose{' '}
          <M>{String.raw`\fq \in \Ass_{S^{-1}A} S^{-1}M`}</M>, which corresponds to{' '}
          <M>{String.raw`\fp \in \Spec A`}</M> (i.e.,{' '}
          <M>{String.raw`\fq = \fp(S^{-1}A)`}</M>). Then{' '}
          <M>{String.raw`\fq = \Ann_{S^{-1}A} m`}</M> (
          <M>{String.raw`m \in S^{-1}M`}</M>), which yields a nonzero element of
        </p>
        <MD>{String.raw`\Hom_{S^{-1}A}(S^{-1}A/\fq, S^{-1}M).`}</MD>
        <p>
          Argue that this group is isomorphic to{' '}
          <M>{String.raw`S^{-1}\Hom_A(A/\fp, M)`}</M> (see Exercise 1.6.G), and hence{' '}
          <M>{String.raw`\Hom_A(A/\fp, M) \neq 0`}</M>.
        </p>
      </Exercise>

      <p>
        This concludes the proof of Theorem 5.5.10. The remaining important loose end is
        to understand associated points in terms of support.
      </p>

      <Exercise num="5.5.O">
        <p>
          Show that those subsets of <M>{String.raw`\Spec A`}</M> which are the support of
          an element of <M>{String.raw`M`}</M> are precisely those subsets which are the
          closure of a subset of the associated points. Hint: show that for any associated
          point <M>{String.raw`\fp`}</M>, there is a section supported precisely on{' '}
          <M>{String.raw`\overline{\fp}`}</M>. Remark: This can be used to solve Exercise{' '}
          <Ref to="/ch05#n5.5.P">5.5.P</Ref>, but some people prefer to do Exercise 5.5.P
          first, and obtain this as a consequence.
        </p>
      </Exercise>

      <Exercise num="5.5.P" title="important">
        <p>
          Suppose <M>{String.raw`A`}</M> is a Noetherian ring, and <M>{String.raw`M`}</M>{' '}
          is a finitely generated <M>{String.raw`A`}</M>-module. Show that associated
          points/primes of <M>{String.raw`M`}</M> satisfy property (A) as follows.
        </p>
        <ol className="ml-6 list-none space-y-1.5">
          <li>
            (a) Show that every associated point is the generic point of an irreducible
            component of <M>{String.raw`\Supp m`}</M> for some{' '}
            <M>{String.raw`m \in M`}</M>. Hint: if <M>{String.raw`\fp \in A`}</M> is
            associated, then <M>{String.raw`\fp = \Ann m`}</M> for some{' '}
            <M>{String.raw`m \in M`}</M>; this is useful in Exercise{' '}
            <Ref to="/ch05#n5.5.O">5.5.O</Ref> as well.
          </li>
          <li>
            (b) If <M>{String.raw`m \in M`}</M>, show that the support of{' '}
            <M>{String.raw`m`}</M> is the closure of those associated points at which{' '}
            <M>{String.raw`m`}</M> has nonzero germ (cf. Exercise{' '}
            <Ref to="/ch05#n5.5.D">5.5.D</Ref>, which relied on (A) and (B)). Hint: if{' '}
            <M>{String.raw`\fp`}</M> is in the closure of such an associated point, show
            that <M>{String.raw`m`}</M> has nonzero germ at <M>{String.raw`\fp`}</M>. If{' '}
            <M>{String.raw`\fp`}</M> is <em>not</em> in the closure of such an associated
            point, show that <M>{String.raw`m`}</M> is 0 in{' '}
            <M>{String.raw`M_{\fp}`}</M> by localizing at <M>{String.raw`\fp`}</M>, and
            using Theorem 5.5.10(b) in the <em>localized</em> ring{' '}
            <M>{String.raw`A_{\fp}`}</M> (using Theorem 5.5.10(d)).
          </li>
        </ol>
      </Exercise>

      <p id="n5.5.11">
        <strong>5.5.11. Loose ends.</strong>
      </p>
      <p>
        We can easily extend the theory of associated points of schemes to a (very
        special) setting without Noetherian hypotheses: integral domains, and integral
        schemes.
      </p>

      <Exercise num="5.5.Q" title="easy variation: associated points of integral schemes">
        <p>
          Define the notion of associated points for integral domains and integral
          schemes. More precisely, take (A) as the definition, and establish (B) and (C).
          (Hint: the unique associated prime of an integral domain is{' '}
          <M>{String.raw`(0)`}</M>, and the unique associated point of an integral scheme
          is its generic point.) In particular, rational functions on an integral scheme{' '}
          <M>{String.raw`X`}</M> are precisely elements of the function field{' '}
          <M>{String.raw`K(X)`}</M> (Definition <Ref to="/ch05#n5.2.H">5.2.H</Ref>).
        </p>
      </Exercise>

      <p>
        Now that we have defined associated points, we can verify that there is an example
        of the form described in Exercise <Ref to="/ch05#n5.5.H">5.5.H</Ref>
      </p>

      <Exercise num="5.5.R">
        <p>
          Let{' '}
          <M>{String.raw`I = (y - x^2)^3 \cap (x - 1, y - 1)^{15} \cap (x - 2, y - 2)`}</M>.
          Show that <M>{String.raw`X = \Spec \C[x, y]/I`}</M> satisfies the hypotheses of
          Exercise <Ref to="/ch05#n5.5.H">5.5.H</Ref>. (Rhetorical question: Is there a
          “smaller” example? Is there a “smallest”?)
        </p>
      </Exercise>

      <p id="n5.5.12">
        <strong>5.5.12.</strong> <em>A non-Noetherian remark.</em> By combining{' '}
        <Ref to="/ch05#n5.5.3">§5.5.3</Ref> with (C), we see that if{' '}
        <M>{String.raw`A`}</M> is a Noetherian ring, then any element of any{' '}
        <C id="minimal-prime">minimal prime</C> <M>{String.raw`\fp`}</M> is a
        zerodivisor. This is true without Noetherian hypotheses: suppose{' '}
        <M>{String.raw`s \in \fp`}</M>. Then by minimality of <M>{String.raw`\fp`}</M>,{' '}
        <M>{String.raw`\fp A_{\fp}`}</M> is the unique prime ideal in{' '}
        <M>{String.raw`A_{\fp}`}</M>, so the element <M>{String.raw`s/1`}</M> of{' '}
        <M>{String.raw`A_{\fp}`}</M> is nilpotent (because it is contained in all prime
        ideals of <M>{String.raw`A_{\fp}`}</M>, Theorem 3.2.12). Thus for some{' '}
        <M>{String.raw`t \in A \setminus \fp`}</M>,{' '}
        <M>{String.raw`ts^n = 0`}</M>, so <M>{String.raw`s`}</M> is a zerodivisor. We
        will use this in Exercise 11.1.G.
      </p>

      <Aside num="5.5.13" title="Primary ideals">
        <p>
          The notion of primary ideals and primary decomposition is important, although we
          won’t use it. (An ideal <M>{String.raw`I \subset A`}</M> in a ring is{' '}
          <strong>primary</strong> if <M>{String.raw`I \neq A`}</M> and if{' '}
          <M>{String.raw`xy \in I`}</M> implies either <M>{String.raw`x \in I`}</M> or{' '}
          <M>{String.raw`y^n \in I`}</M> for some <M>{String.raw`n > 0`}</M>.) The
          associated prime ideals of an ideal turn out to be precisely the radicals of
          ideals in any primary decomposition. Primary decomposition was first introduced
          by the world chess champion Lasker in 1905, and later axiomatized by Noether in
          the 1920’s. See <Cite k="E" at="§3.3" />, for example, for more on this topic.
        </p>
      </Aside>
    </Section>
  )
}
