import { useState } from 'react'
import {
  Section, M, Expand, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Readout, Plot, Axes, Curve, Dot, Note,
} from '@/ui'

export default function Section33() {
  return (
    <Section num="3.3" title="Visualizing schemes I: generic points">
      <div className="my-5 border-l-2 border-stone-200 pl-4 text-[14.5px] italic text-stone-600">
        <p>
          A heavy warning used to be given that pictures are not rigorous; this has never had its
          bluff called and has permanently frightened its victims into playing for safety. Some
          pictures, of course, are not rigorous, but I should say most are (and I use them whenever
          possible myself).
        </p>
        <p className="mt-1 text-right">
          — J. E. Littlewood, <Cite k="Lit" at="p. 54" />
        </p>
      </div>

      <p>
        For years, you have been able to picture <M>{String.raw`x^2 + y^2 = 1`}</M> in the plane,
        and you now have an idea of how to picture <M>{String.raw`\Spec \Z`}</M>. If we are claiming
        to understand rings as geometric objects (through the <M>{String.raw`\Spec`}</M> functor),
        then we should wish to develop geometric insight into them. To develop geometric intuition
        about schemes, it is helpful to have pictures in your mind, extending your intuition about
        geometric spaces you are already familiar with. As we go along, we will empirically develop
        some idea of what schemes should look like. This section summarizes what we have gleaned so
        far.
      </p>
      <p>
        Some mathematicians prefer to think completely algebraically, and never think in terms of
        pictures. Others will be disturbed by the fact that this is an art, not a science. And
        finally, this hand-waving will necessarily never be used in the rigorous development of the
        theory. For these reasons, you may wish to skip these sections. However, having the right
        picture in your mind can greatly help understanding what facts should be true, and how to
        prove them.
      </p>
      <p>
        Our starting point is the example of “affine complex varieties” (things cut out by equations
        involving a finite number variables over <M>{String.raw`\C`}</M>), and more generally
        similar examples over arbitrary algebraically closed fields. We begin with notions that are
        intuitive (“traditional” points behaving the way you expect them to), and then add in the
        two features which are new and disturbing, generic points and nonreduced behavior. You can
        then extend this notion to seemingly different spaces, such as{' '}
        <M>{String.raw`\Spec \Z`}</M>.
      </p>
      <p>
        Hilbert’s Weak Nullstellensatz <Ref to="/ch03#n3.2.4">3.2.4</Ref> shows that the
        “traditional points” are present as points of the scheme, and this carries over to any
        algebraically closed field. If the field is not algebraically closed, the traditional points
        are glued together into clumps by Galois conjugation, as in Examples 5 (the real affine
        line) and 6 (the affine line over <M>{String.raw`\F_p`}</M>) in{' '}
        <Ref to="/ch03#s3.2">§3.2</Ref>. This is a geometric interpretation of Hilbert’s
        Nullstellensatz <Ref to="/ch03#n3.2.5">3.2.5</Ref>.
      </p>
      <p>
        But we have some additional points to add to the picture. You should remember that they
        “correspond” to “irreducible” “closed” (algebraic) subsets. As motivation, consider the case
        of the complex affine plane (Example 7): we had one for each irreducible polynomial, plus
        one corresponding to the entire plane. We will make “closed” precise when we define the
        Zariski topology (in the next section). You may already have an idea of what “irreducible”
        should mean; we make that precise at the start of <Ref to="/ch03#s3.6">§3.6</Ref>. By
        “correspond” we mean that each closed irreducible subset has a corresponding point sitting
        on it, called its <em>generic point</em> (defined in <Ref to="/ch03#s3.6">§3.6</Ref>). It is
        a new point, distinct from all the other points in the subset. (The correspondence is
        described in <Ref to="/ch03#n3.7.E">Exercise 3.7.E</Ref> for <M>{String.raw`\Spec A`}</M>,
        and in Exercise 5.1.B for schemes in general.) We don’t know precisely where to draw the
        generic point, so we may stick it arbitrarily anywhere, but you should think of it as being
        “almost everywhere”, and in particular, near every other point in the subset.
      </p>

      <Expand kind="widget" title="Where do you draw the generic point?">
        <p>
          Nothing distinguishes one place on an irreducible closed subset from another as far as its
          generic point is concerned: the point is “near” every point of the subset at once. Slide
          it around — every position is equally wrong, and equally right.
        </p>
        <GenericPointPlacementWidget />
      </Expand>

      <p>
        In <Ref to="/ch03#n3.2.7">§3.2.7</Ref>, we saw how the points of{' '}
        <M>{String.raw`\Spec A/I`}</M> should be interpreted as a subset of{' '}
        <M>{String.raw`\Spec A`}</M>. So for example, when you see{' '}
        <M>{String.raw`\Spec \C[x, y]/(x + y)`}</M>, you should picture this not just as a line, but
        as a line in the <M>{String.raw`xy`}</M>-plane; the choice of generators{' '}
        <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> of the algebra{' '}
        <M>{String.raw`\C[x, y]`}</M> implies an inclusion into affine space.
      </p>
      <p>
        In <Ref to="/ch03#n3.2.8">§3.2.8</Ref>, we saw how the points of{' '}
        <M>{String.raw`\Spec S^{-1}A`}</M> should be interpreted as subsets of{' '}
        <M>{String.raw`\Spec A`}</M>. The two most important cases were discussed. The points of{' '}
        <M>{String.raw`\Spec A_f`}</M> correspond to the points of <M>{String.raw`\Spec A`}</M>{' '}
        where <M>{String.raw`f`}</M> doesn’t vanish; we will later (
        <Ref to="/ch03#s3.5">§3.5</Ref>) interpret this as a distinguished open set.
      </p>
      <p>
        If <M>{String.raw`\fp`}</M> is a prime ideal, then <M>{String.raw`\Spec A_{\fp}`}</M> should
        be seen as a “shred of the space <M>{String.raw`\Spec A`}</M> near the subset corresponding
        to <M>{String.raw`\fp`}</M>”. The simplest nontrivial case of this is{' '}
        <M>{String.raw`\fp = (x) \subset \Spec k[x] = A`}</M> (see{' '}
        <Ref to="/ch03#n3.2.A">Exercise 3.2.A</Ref>, which we discuss again in{' '}
        <Ref to="/ch03#n3.4.K">Exercise 3.4.K</Ref>).
      </p>

      <Expand kind="widget" title="The whole cast of points, in one picture">
        <p>
          Everything the chapter has produced so far, drawn on one plane: traditional points, Galois
          clumps, the generic point of a curve, the generic point of the whole space, and the
          invisible nonreduced fuzz. Turn each one on and off.
        </p>
        <CastOfPointsWidget />
      </Expand>
    </Section>
  )
}

/* ------------------------------------------------------------------ widgets */

function GenericPointPlacementWidget() {
  const [t, setT] = useState(0.6)
  const x = -2 + 4 * t
  return (
    <WidgetFrame
      title="The generic point of the parabola y = x²"
      onReset={() => setT(0.6)}
      caption={
        <>
          The point <M>{String.raw`[(y-x^2)]`}</M> lies on the parabola but nowhere in particular on
          it. Its closure is the entire parabola, no matter where you draw the dot.
        </>
      }
    >
      <Row>
        <Slider
          label="where you drew it"
          value={t}
          onChange={setT}
          min={0.05}
          max={0.95}
          step={0.01}
          format={(v) => v.toFixed(2)}
        />
        <Readout label="closure" value="the whole parabola" />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-0.8, 4.4]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(v) => v * v} />
        {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((a) => (
          <Dot key={a} x={a} y={a * a} r={3} />
        ))}
        <Dot x={x} y={x * x} r={9} fill="#a78bfa88" />
        <Note x={-2.3} y={3.9}>the closed points (a, a²) are pinned down; the violet one is not</Note>
      </Plot>
    </WidgetFrame>
  )
}

function CastOfPointsWidget() {
  const [trad, setTrad] = useState(true)
  const [curve, setCurve] = useState(true)
  const [gen, setGen] = useState(false)
  const [fuzz, setFuzz] = useState(false)
  const [clump, setClump] = useState(false)
  return (
    <WidgetFrame
      title="Points of an affine plane, by type"
      onReset={() => { setTrad(true); setCurve(true); setGen(false); setFuzz(false); setClump(false) }}
      caption={
        <>
          The fuzz is the one feature the picture cannot honestly show: nonreducedness is invisible
          on the set and on the topology, and only appears in the structure sheaf (
          <Ref to="/ch03#n3.4.5">§3.4.5</Ref>).
        </>
      }
    >
      <Row>
        <Toggle label="traditional points" value={trad} onChange={setTrad} />
        <Toggle label="generic point of a curve" value={curve} onChange={setCurve} />
        <Toggle label="generic point of the plane" value={gen} onChange={setGen} />
        <Toggle label="Galois clump" value={clump} onChange={setClump} />
        <Toggle label="nonreduced fuzz" value={fuzz} onChange={setFuzz} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.6, 4]} height={250}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(v) => v * v} stroke={curve ? '#7c3aed' : '#e7e5e4'} />
        {trad && [-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((a) => <Dot key={a} x={a} y={a * a} r={3.2} />)}
        {curve && (
          <>
            <Dot x={0.9} y={0.81} r={9} fill="#a78bfa88" />
            <Note x={1.1} y={1.2}>[(y − x²)]</Note>
          </>
        )}
        {gen && (
          <>
            <Dot x={-1.6} y={2.6} r={15} fill="#a78bfa44" />
            <Note x={-2.5} y={3.5}>[(0)] — near every point of the plane</Note>
          </>
        )}
        {clump && (
          <>
            <Dot x={1.3} y={-1} r={4} fill="#0d9488" />
            <Dot x={-1.3} y={-1} r={4} fill="#0d9488" />
            <Note x={-1.2} y={-1.45}>one point of 𝔸²_Q: a Galois orbit</Note>
          </>
        )}
        {fuzz && (
          <>
            <Dot x={0} y={0} r={11} fill="#f59e0b55" />
            <Note x={0.2} y={-0.55}>nonreduced fuzz at the origin</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}
