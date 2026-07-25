import { useState } from 'react'
import {
  M, Section, Exercise, C, Expand, Cite, Ref,
  WidgetFrame, Row, Slider, Toggle, Readout, Stepper,
  Plot, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/**
 * Irreducibility, turned into something you can operate: in `A^1` every
 * nonempty open is a cofinite set, so two of them can never be pulled apart.
 */
function TwoOpensWidget() {
  const N = 12
  const [nU, setNU] = useState(3)
  const [nV, setNV] = useState(4)
  const idx = Array.from({ length: N }, (_, i) => i)
  const inU = (i: number) => i >= nU
  const inV = (i: number) => i < N - nV
  const both = idx.filter((i) => inU(i) && inV(i))

  return (
    <WidgetFrame
      title="Two nonempty opens always meet"
      onReset={() => { setNU(3); setNV(4) }}
      caption={
        <>
          A nonempty open subset of <M>{String.raw`\A^1`}</M> is the complement of a
          finite set of closed points, so it still contains all but finitely many of
          the infinitely many points. Two such sets cannot be disjoint — which is
          exactly irreducibility. Drag both sliders all the way over: the twelve
          sample points shown can be exhausted, but the line has infinitely many more,
          so <M>{String.raw`U \cap V`}</M> is never empty.
        </>
      }
    >
      <Row>
        <Slider
          label={<>points cut out of <M>{String.raw`U`}</M></>}
          value={nU} onChange={setNU} min={0} max={N}
        />
        <Slider
          label={<>points cut out of <M>{String.raw`V`}</M></>}
          value={nV} onChange={setNV} min={0} max={N}
        />
        <Readout label="sample points left in U ∩ V" value={both.length} />
      </Row>
      <Plot xDomain={[-1, N]} yDomain={[-1.6, 1.6]} height={160}>
        <Seg from={[-0.8, 0]} to={[N - 0.2, 0]} />
        {idx.map((i) => (
          <Dot
            key={i}
            x={i}
            y={0}
            r={5}
            fill={inU(i) && inV(i) ? '#7c3aed' : '#d6d3d1'}
          />
        ))}
        {idx.filter((i) => !inU(i)).map((i) => (
          <Note key={`u${i}`} x={i} y={0.45} anchor="middle" fill="#be123c">×</Note>
        ))}
        {idx.filter((i) => !inV(i)).map((i) => (
          <Note key={`v${i}`} x={i} y={-0.85} anchor="middle" fill="#0f766e">×</Note>
        ))}
        <Note x={-0.8} y={0.45} fill="#be123c">missing from U</Note>
        <Note x={-0.8} y={-0.85} fill="#0f766e">missing from V</Note>
        <Note x={N - 0.2} y={1.15} anchor="end" fill="#57534e">
          …and infinitely many more points to the right
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/**
 * Quasicompactness (and its failure) made mechanical: crank `n` up and watch the
 * cover `D(x_1), ..., D(x_n)` always miss the prime `(x_1, ..., x_n)`.
 */
function NonQuasicompactWidget() {
  const [n, setN] = useState(3)
  const [finite, setFinite] = useState(true)
  const list = Array.from({ length: n }, (_, i) => i + 1)

  return (
    <WidgetFrame
      title="A cover with no finite subcover"
      onReset={() => { setN(3); setFinite(true) }}
      caption={
        <>
          Here <M>{String.raw`X = \Spec k[x_1, x_2, \ldots]`}</M> and{' '}
          <M>{String.raw`U = X - [\fm]`}</M> with{' '}
          <M>{String.raw`\fm = (x_1, x_2, \ldots)`}</M>. The distinguished opens{' '}
          <M>{String.raw`D(x_1), D(x_2), \ldots`}</M> cover <M>{String.raw`U`}</M>,
          because a prime other than <M>{String.raw`\fm`}</M> must fail to contain
          some <M>{String.raw`x_i`}</M>. But any finite subfamily misses the prime{' '}
          <M>{String.raw`(x_1, \ldots, x_n)`}</M>, which lies in{' '}
          <M>{String.raw`U`}</M> since it is not all of <M>{String.raw`\fm`}</M>.
        </>
      }
    >
      <Row>
        <Stepper label={<>use only <M>{String.raw`D(x_1), \ldots, D(x_n)`}</M>, <M>{String.raw`n =`}</M></>} value={n} onChange={setN} min={1} max={8} />
        <Toggle label="restrict to a finite subfamily" value={finite} onChange={setFinite} />
      </Row>
      <div className="mt-2 rounded border border-stone-200 bg-white p-2 text-[13px]">
        {finite ? (
          <>
            <p className="mb-1">
              Witness prime <M>{String.raw`\fq_n = (x_1, \ldots, x_n)`}</M>:
            </p>
            <ul className="ml-4 list-disc space-y-0.5 text-[12.5px] text-stone-700">
              {list.map((i) => (
                <li key={i}>
                  <M>{String.raw`x_${i} \in \fq_n`}</M>, so{' '}
                  <M>{String.raw`[\fq_n] \notin D(x_${i})`}</M>
                </li>
              ))}
              <li>
                <M>{String.raw`x_{${n + 1}} \notin \fq_n`}</M>, so{' '}
                <M>{String.raw`\fq_n \neq \fm`}</M> and{' '}
                <M>{String.raw`[\fq_n] \in U`}</M>
              </li>
            </ul>
            <p className="mt-1 text-rose-700">
              Uncovered: <M>{String.raw`[\fq_n]`}</M>. Crank <M>{String.raw`n`}</M>{' '}
              up — a new witness appears every time.
            </p>
          </>
        ) : (
          <p className="text-teal-800">
            With the whole infinite family <M>{String.raw`\{D(x_i)\}_{i \ge 1}`}</M>{' '}
            every point of <M>{String.raw`U`}</M> is covered — so{' '}
            <M>{String.raw`U`}</M> really is an open subset, just not a
            quasicompact one.
          </p>
        )}
      </div>
    </WidgetFrame>
  )
}

/** Quasiseparatedness: intersect two affine opens and count what you need. */
function QuasiseparatedWidget() {
  const [mode, setMode] = useState<'affine' | 'doubled'>('affine')
  const [n, setN] = useState(4)
  return (
    <WidgetFrame
      title="Intersecting two affine opens"
      onReset={() => { setMode('affine'); setN(4) }}
      caption={
        <>
          Quasiseparatedness asks that the intersection of two quasicompact opens be
          quasicompact; by Exercise 5.1.F it is the same as asking that the
          intersection of two affine opens be a <em>finite</em> union of affine
          opens. In the doubled-origin example the two copies of{' '}
          <M>{String.raw`X`}</M> are affine, but their intersection{' '}
          <M>{String.raw`U`}</M> needs infinitely many distinguished opens.
        </>
      }
    >
      <Row>
        <Toggle
          label="glue two copies along U (doubled origin)"
          value={mode === 'doubled'}
          onChange={(v) => setMode(v ? 'doubled' : 'affine')}
        />
        <Slider label="opens used" value={n} onChange={setN} min={1} max={10} />
        <Readout label="covered?" value={mode === 'affine' ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-0.4, 4.4]} yDomain={[-1.4, 1.8]} height={190}>
        <Seg from={[0, 1]} to={[4, 1]} />
        {mode === 'doubled' && <Seg from={[0, -0.6]} to={[4, -0.6]} />}
        <Dot x={0.5} y={1} r={5} fill="#1c1917" />
        <Note x={0.5} y={1.3} anchor="middle">[𝔪]</Note>
        {mode === 'doubled' && (
          <>
            <Dot x={0.5} y={-0.6} r={5} fill="#1c1917" />
            <Note x={0.5} y={-1.2} anchor="middle">[𝔪]′</Note>
          </>
        )}
        {Array.from({ length: n }, (_, i) => i).map((i) => (
          <Seg
            key={i}
            from={[1 + i * 0.28, 0.2]}
            to={[2.4 + i * 0.16, 0.2]}
            stroke="#7c3aed"
            width={2}
          />
        ))}
        <Note x={1} y={0.45} fill="#6d28d9">
          D(x₁), …, D(x{n}) inside U
        </Note>
        <Note x={4} y={1.45} anchor="end" fill="#57534e">
          {mode === 'affine' ? 'X = Spec k[x₁, x₂, …]' : 'two copies of X, glued along U'}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S51() {
  return (
    <Section num="5.1" title="Topological properties">
      <p>
        We will now define some useful properties of <C id="scheme">schemes</C>. As
        you see each example, you should try these out in specific examples of your
        choice, such as particular schemes of the form{' '}
        <C id="spec"><M>{String.raw`\Spec \C[x_1 \ldots, x_n]/(f_1, \ldots, f_r)`}</M></C>.
      </p>

      <p>
        The definitions of <em><C id="connected">connected</C></em>,{' '}
        <em>connected component</em>, <em>(<C id="irreducible">ir</C>)reducible</em>,{' '}
        <em>irreducible component</em>, <em><C id="quasicompact">quasicompact</C></em>,{' '}
        <em><C id="generization">generization</C></em>,{' '}
        <em><C id="specialization">specialization</C></em>,{' '}
        <em><C id="generic-point">generic point</C></em>,{' '}
        <em><C id="noetherian-topological-space">Noetherian topological space</C></em>,
        and <em><C id="closed-point">closed point</C></em>, were given in{' '}
        <Ref to="/ch03#s3.6">§3.6</Ref>. You should have pictures in your mind of each
        of these notions.
      </p>

      <p>
        Exercise 3.6.C shows that <C id="affine-space"><M>{String.raw`\A^n`}</M></C> is irreducible (it was
        easy). This argument “behaves well under <C id="gluing">gluing</C>”, yielding:
      </p>

      <Exercise num="5.1.A" title="easy">
        <p>
          Show that <C id="projective-space"><M>{String.raw`\P^n_k`}</M></C> is irreducible.
        </p>
      </Exercise>

      <Exercise num="5.1.B">
        <p>
          Exercise 3.7.E showed that there is a bijection between irreducible closed
          subsets and points for <C id="affine-scheme">affine schemes</C> (the map
          sending a point <M>{String.raw`p`}</M> to the closed subset{' '}
          <M>{String.raw`\overline{p}`}</M> is a bijection). Show that this is true of
          schemes in general.
        </p>
      </Exercise>

      <Expand kind="widget" title="Why irreducibility survives gluing">
        <p>
          Irreducibility says a space is not the union of two proper closed subsets —
          equivalently, that any two nonempty open subsets meet. On{' '}
          <M>{String.raw`\A^1`}</M> the nonempty opens are the cofinite sets, and two
          cofinite subsets of an infinite set always overlap. Gluing finitely many
          irreducible opens that pairwise meet keeps this property, which is how{' '}
          <M>{String.raw`\P^n_k`}</M> inherits it from its standard affine charts.
        </p>
        <TwoOpensWidget />
      </Expand>

      <Exercise num="5.1.C" title="easy">
        <p>
          Prove that if <M>{String.raw`X`}</M> is a scheme that has a finite cover{' '}
          <M>{String.raw`X = \cup_{i=1}^{n} \Spec A_i`}</M> where{' '}
          <M>{String.raw`A_i`}</M> is <C id="noetherian-ring">Noetherian</C>, then{' '}
          <M>{String.raw`X`}</M> is a Noetherian topological space (§3.6.14). (We will
          soon call a scheme with such a cover a <em>Noetherian scheme</em>,{' '}
          <Ref to="/ch05#n5.3.4">§5.3.4</Ref>.) Hint: show that a topological space that is
          a finite union of Noetherian subspaces is itself Noetherian.
        </p>
      </Exercise>

      <p>
        Thus <M>{String.raw`\P^n_k`}</M> and <M>{String.raw`\P^n_\Z`}</M> are
        Noetherian topological spaces: we built them by gluing together a finite
        number of spectra of Noetherian rings.
      </p>

      <Exercise num="5.1.D" title="easy">
        <p>
          Show that a scheme <M>{String.raw`X`}</M> is quasicompact if and only if it
          can be written as a finite union of affine{' '}
          <C id="open-subscheme">open subschemes</C>. (Hence{' '}
          <M>{String.raw`\P^n_A`}</M> is quasicompact for any <C id="ring">ring</C>{' '}
          <M>{String.raw`A`}</M>.)
        </p>
      </Exercise>

      <Exercise num="5.1.E" title="important: quasicompact schemes have closed points">
        <p>
          Show that if <M>{String.raw`X`}</M> is a quasicompact scheme, then every
          point has a closed point in its <C id="closure">closure</C>. Show that every
          nonempty closed subset of <M>{String.raw`X`}</M> contains a closed point of{' '}
          <M>{String.raw`X`}</M>. In particular, every nonempty quasicompact scheme has
          a closed point. (Warning: there exist nonempty schemes with no closed points
          — see for example <Cite k="Liu" at="Exer. 3.27" />, or <Cite k="Schw" />, or
          Hochster’s thesis <Cite k="Ho1, Ho2" /> — so your argument had better use the
          quasicompactness hypothesis!)
        </p>
      </Exercise>

      <p>
        This exercise will often be used in the following way. If there is some
        property P of points of a scheme that is “open” (if a point{' '}
        <M>{String.raw`p`}</M> has P, then there is some open neighborhood{' '}
        <M>{String.raw`U`}</M> of <M>{String.raw`p`}</M> such that all the points in{' '}
        <M>{String.raw`U`}</M> have P), then to check if <em>all</em> points of a
        quasicompact scheme have P, it suffices to check only the closed points. (A
        first example of this philosophy is <Ref to="/ch05#n5.2.D">Exercise 5.2.D</Ref>.)
        This provides a connection between schemes and the classical theory of{' '}
        <C id="variety">varieties</C> — the points of traditional varieties are the{' '}
        <em>closed</em> points of the corresponding schemes (essentially by the{' '}
        <C id="nullstellensatz">Nullstellensatz</C>, see §3.6.9 and{' '}
        <Ref to="/ch05#n5.3.F">Exercise 5.3.F</Ref>). In many good situations, the closed
        points are dense (such as for varieties, see §3.6.9 and Exercise 5.3.F again),
        but this is not true in some fundamental cases (see Exercise 3.6.J(b)).
      </p>

      <p id="n5.1.1">
        <strong>5.1.1. Quasiseparated schemes.</strong>{' '}
        <C id="quasiseparated">Quasiseparatedness</C> is a weird notion that comes in
        handy for certain people. (Warning: we will later realize that this is really a
        property of <em>morphisms</em>, not of schemes §7.3.1.) Most people, however,
        can ignore this notion, as the schemes they will encounter in real life will all
        have this property. A <C id="topological-space">topological space</C> is{' '}
        <strong>quasiseparated</strong> if the intersection of any two quasicompact open
        subsets is quasicompact. (The motivation for the “separatedness” in the name is
        that it is a weakened version of <em><C id="separated">separated</C></em>, for
        which the intersection of any two <em>affine</em> open sets is affine, see
        Proposition 10.1.8.)
      </p>

      <Exercise num="5.1.F" title="short">
        <p>
          Show that a scheme is quasiseparated if and only if the intersection of any
          two affine open subsets is a finite union of affine open subsets.
        </p>
      </Exercise>

      <Exercise num="5.1.G">
        <p>
          Show that affine schemes are quasiseparated. (Possible hint:{' '}
          <Ref to="/ch05#n5.1.F">Exercise 5.1.F</Ref>.)
        </p>
      </Exercise>

      <p>
        We will see that quasiseparatedness will be a useful hypothesis in theorems (in
        conjunction with quasicompactness), and that various interesting kinds of
        schemes (affine, locally Noetherian, separated, see Exercises 5.1.G, 5.3.A, and
        10.1.H respectively) are quasiseparated, and this will allow us to state
        theorems more succinctly (e.g., “if <M>{String.raw`X`}</M> is quasicompact and
        quasiseparated” rather than “if <M>{String.raw`X`}</M> is quasicompact, and
        either this or that or the other thing hold”).
      </p>

      <p>“Quasicompact and quasiseparated” means something concrete:</p>

      <Exercise num="5.1.H">
        <p>
          Show that a scheme <M>{String.raw`X`}</M> is quasicompact and quasiseparated
          if and only if <M>{String.raw`X`}</M> can be covered by a finite number of
          affine open subsets, any two of which have intersection also covered by a
          finite number of affine open subsets.
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn the crank: when does an intersection stay finite?">
        <p>
          The whole content of quasiseparatedness is in a single mechanism: take two
          affine opens, intersect them, and ask how many pieces you need to rebuild the
          intersection. Toggling the gluing below replaces one honest affine scheme by
          two copies glued along <M>{String.raw`U`}</M>; the intersection of the two
          copies is <M>{String.raw`U`}</M> itself, and no finite number of
          distinguished opens will do.
        </p>
        <QuasiseparatedWidget />
      </Expand>

      <p>
        So when you see “quasicompact and quasiseparated” as hypotheses in a theorem,
        you should take this as a clue that you will use this interpretation, and that
        finiteness will be used in an essential way.
      </p>

      <Exercise num="5.1.I" title="easy">
        <p>
          Show that all <C id="projective-scheme">projective</C>{' '}
          <M>{String.raw`A`}</M>-schemes are quasicompact and quasiseparated. (Hint:
          use the fact that the <C id="graded-ring">graded ring</C> in the definition is
          finitely generated — those finite number of generators will lead you to a
          covering set.)
        </p>
      </Exercise>

      <Exercise num="5.1.J" title="a nonquasiseparated scheme">
        <p>
          Let <M>{String.raw`X = \Spec k[x_1, x_2, \ldots]`}</M>, and let{' '}
          <M>{String.raw`U`}</M> be <M>{String.raw`X - [\fm]`}</M> where{' '}
          <M>{String.raw`\fm`}</M> is the <C id="maximal-ideal">maximal ideal</C>{' '}
          <M>{String.raw`(x_1, x_2, \ldots)`}</M>. Take two copies of{' '}
          <M>{String.raw`X`}</M>, glued along <M>{String.raw`U`}</M> (“affine{' '}
          <M>{String.raw`\infty`}</M>-space with a doubled origin”, see Example 4.4.5
          and Exercise 4.4.C for “finite-dimensional” versions). Show that the result is
          not quasiseparated. Hint: This “<C id="open-embedding">open embedding</C>”{' '}
          <M>{String.raw`U \subset X`}</M> came up earlier in Exercise 3.6.G(b) as an
          example of a nonquasicompact open subset of an affine scheme.
        </p>
      </Exercise>

      <Expand kind="widget" title="The cover that refuses to be finite">
        <p>
          The engine inside Exercise 5.1.J is that{' '}
          <M>{String.raw`U = \Spec k[x_1, x_2, \ldots] - [\fm]`}</M> is covered by{' '}
          <M>{String.raw`D(x_1), D(x_2), \ldots`}</M> and by nothing smaller. Each time
          you take one more of them, the prime{' '}
          <M>{String.raw`(x_1, \ldots, x_n)`}</M> steps out of reach.
        </p>
        <NonQuasicompactWidget />
      </Expand>

      <p id="n5.1.2">
        <strong>5.1.2. Dimension.</strong> One very important topological notion is{' '}
        <em><C id="dimension">dimension</C></em>. (It is amazing that this is a{' '}
        <em>topological</em> idea.) But despite being intuitively fundamental, it is
        more difficult, so we postpone it until Chapter 11.
      </p>
    </Section>
  )
}
