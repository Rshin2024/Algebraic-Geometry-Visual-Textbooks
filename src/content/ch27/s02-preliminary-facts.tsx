import { M, MD, EqTag, Section, Exercise, C, Expand, RunIn, Ref, Diagram } from '@/ui'
import {
  ParameterSpaceWidget, FermatLinesWidget, FermatEquationsWidget, IncidenceDimensionWidget,
} from './widgets'

export default function S272() {
  return (
    <Section num="27.2" title="Preliminary facts">
      <p>
        By Essential Exercise 14.1.C, there is a 20-dimensional vector space of{' '}
        <C id="homogeneous-polynomial">cubic forms</C> in four variables, so the cubic surfaces in{' '}
        <M>{String.raw`\P^3`}</M> are parametrized by <M>{String.raw`\P^{19}`}</M>.
      </p>

      <Expand kind="widget" title="Why P¹⁹, and what it would be for other degrees">
        <p>
          The parameter space is not an analogy: it is a projective space whose closed points{' '}
          <em>are</em> the cubic surfaces. Everything in this chapter — &ldquo;most cubic
          surfaces&rdquo;, the discriminant <M>{String.raw`\Delta`}</M>, the covering{' '}
          <M>{String.raw`Z \to \P^{19}`}</M> — is geometry happening inside this{' '}
          <M>{String.raw`\P^{19}`}</M>. Change the degree or the ambient dimension and the same
          construction gives a different projective space.
        </p>
        <ParameterSpaceWidget />
      </Expand>

      <Exercise num="27.2.A">
        Show that the any smooth cubic surface <M>{String.raw`X`}</M> is
        &ldquo;anticanonically embedded&rdquo; — it is embedded by the complete anticanonical{' '}
        <C id="linear-series">linear series</C>{' '}
        <C id="canonical-bundle"><M>{String.raw`\sK_X^{\vee}`}</M></C>. Hint: the{' '}
        <C id="adjunction-formula">adjunction formula</C>, Exercise 21.5.B.
      </Exercise>

      <Exercise num="27.2.B">
        Suppose <M>{String.raw`X \subset \P^3_{\overline{k}}`}</M> is a smooth cubic surface.
        Suppose <M>{String.raw`C`}</M> is a <C id="curve">curve</C> on <M>{String.raw`X`}</M>. Show
        that <M>{String.raw`C`}</M> is a line if and only if <M>{String.raw`C`}</M> is a{' '}
        <C id="minus-one-curve"><M>{String.raw`(-1)`}</M>-curve</C> (Definition 20.2.7). Hint: the
        adjunction formula again, perhaps in the guise of Exercise 20.2.B(a); and also
        Exercise 18.6.L.
      </Exercise>

      <p>
        It will be useful to find a <em>single</em> cubic surface with exactly 27 lines:
      </p>

      <Exercise num="27.2.C">
        <p>
          Show that the <em>Fermat cubic surface</em>
        </p>
        <EqTag tag="27.2.0.1">{String.raw`x_0^3 + x_1^3 + x_2^3 + x_3^3 = 0`}</EqTag>
        <p>
          in <M>{String.raw`\P^3_{\C}`}</M> has precisely 27 lines, each of the form
        </p>
        <MD>{String.raw`x_0 + \omega x_i = x_j + \omega' x_k = 0,`}</MD>
        <p>
          where <M>{String.raw`\{1,2,3\} = \{i,j,k\}`}</M>, <M>{String.raw`j < k`}</M>, and{' '}
          <M>{String.raw`\omega`}</M> and <M>{String.raw`\omega'`}</M> are cube roots of 1 (possibly
          the same). Hint: up to a permutation of coordinates, show that every line in{' '}
          <M>{String.raw`\P^3`}</M> can be written{' '}
          <M>{String.raw`x_0 = ax_2 + bx_3`}</M>, <M>{String.raw`x_1 = cx_2 + dx_3`}</M>. Show that
          this line is on (27.2.0.1) if and only if
        </p>
        <EqTag tag="27.2.0.2">{String.raw`a^3 + c^3 + 1 = b^3 + d^3 + 1 = a^2b + c^2d = ab^2 + cd^2 = 0`}</EqTag>
        <p>
          Show that if <M>{String.raw`a`}</M>, <M>{String.raw`b`}</M>, <M>{String.raw`c`}</M>, and{' '}
          <M>{String.raw`d`}</M> are all nonzero, then (27.2.0.2) has no solutions.
        </p>
      </Exercise>

      <Expand kind="widget" title="List all 27 lines on the Fermat surface">
        <p>
          This is the one surface in the chapter where you can point at the lines by name. Choosing
          the line is choosing three things: which variable is paired with{' '}
          <M>{String.raw`x_0`}</M>, and two cube roots of unity. The verification that the line lies
          on the surface is a single cancellation.
        </p>
        <FermatLinesWidget />
      </Expand>

      <Expand kind="widget" title="The four equations, brute-forced">
        <p>
          The hint asks you to show that (27.2.0.2) has no solution with all of{' '}
          <M>{String.raw`a,b,c,d`}</M> nonzero. Here is the same statement as an experiment: run
          over <M>{String.raw`0`}</M> and the six cube roots of <M>{String.raw`\pm 1`}</M> and look
          at what survives. Every solution has a zero in it, and each one you find is one of the 27
          lines written in the chart <M>{String.raw`x_0 = ax_2 + bx_3,\ x_1 = cx_2 + dx_3`}</M>.
        </p>
        <FermatEquationsWidget />
      </Expand>

      <p>
        <RunIn>
          27.2.1. ⋆ The singular cubic surfaces give an{' '}
          <C id="irreducible">irreducible</C> <C id="divisor">divisor</C> in the parameter space{' '}
          <M>{String.raw`\P^{19}`}</M> of all cubic surfaces.
        </RunIn>
        This discussion is starred not because it is hard, but because it is not needed in the rest
        of the chapter. Nonetheless, it is a pretty application of what we have learned, and it
        foreshadows key parts of the argument in <Ref to="/ch27#s27.3">§27.3</Ref>.
      </p>

      <p>
        Fix a field <M>{String.raw`k`}</M>. Bertini&rsquo;s Theorem 12.4.2 shows that the locus of
        smooth cubics in the parameter space <M>{String.raw`\P^{19}`}</M> of all cubics is{' '}
        <C id="dense-subset">dense</C> and <C id="open-set">open</C>. The proof suggests more: that
        the complement <M>{String.raw`\Delta`}</M> of this locus is of pure{' '}
        <C id="codimension">codimension</C> 1. We now show that this is the case, and even that this
        &ldquo;discriminant <C id="hypersurface">hypersurface</C>&rdquo;{' '}
        <M>{String.raw`\Delta`}</M> is also irreducible.
      </p>

      <Exercise num="27.2.D">
        <p>(Hint for both: recall the solution to Exercise 11.2.K.)</p>
        <p>
          (a) Define the <C id="incidence-correspondence">incidence correspondence</C>{' '}
          <M>{String.raw`Y \subset \P^{19} \times \P^3`}</M> corresponding to the data of a cubic
          surface <M>{String.raw`X`}</M>, along with a <em><C id="singularity">singular</C></em>{' '}
          point <M>{String.raw`p \in X`}</M>. (This is part of the problem! We need{' '}
          <M>{String.raw`Y`}</M> as a <C id="scheme">scheme</C>, not just as a set.) Let{' '}
          <M>{String.raw`\mu`}</M> be the projection{' '}
          <M>{String.raw`Y \to \P^{19}`}</M>.
        </p>
        <Diagram
          nodes={[
            { id: 'Y', at: [1, 0], label: 'Y' },
            { id: 'P19', at: [0, 1], label: 'ℙ¹⁹' },
            { id: 'P3', at: [2, 1], label: 'ℙ³' },
          ]}
          arrows={[
            { from: 'Y', to: 'P19', label: 'μ' },
            { from: 'Y', to: 'P3', label: 'ℙ¹⁵-bundle' },
          ]}
          cell={[150, 80]}
        />
        <p>
          (b) Show that <M>{String.raw`Y`}</M> is an irreducible smooth{' '}
          <C id="variety">variety</C> of dimension 18, by describing it as a{' '}
          <C id="projective-bundle"><M>{String.raw`\P^{15}`}</M>-bundle</C> over{' '}
          <M>{String.raw`\P^3`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Where the numbers 15, 18 and 19 come from">
        <p>
          Both this correspondence and the one in §27.3 are built the same way, and the whole
          argument hangs on a dimension count you can do on your fingers. Fix the geometric datum
          first — a point, or a line — and the cubics containing it are cut out of the
          20-dimensional space of cubic forms by exactly four <em>linear</em> conditions. So the
          fibre is a <M>{String.raw`\P^{15}`}</M> every time, and the only thing that changes is the
          dimension of the base.
        </p>
        <IncidenceDimensionWidget />
      </Expand>

      <Exercise num="27.2.E">
        Show that there exists a cubic surface with a single singular point. Feel free to assume{' '}
        <M>{String.raw`k`}</M> is your favorite field; the main point is to familiarize yourself
        with geometric ideas, not the peculiarities of positive{' '}
        <C id="characteristic-of-a-field">characteristic</C> fields. (Hint if{' '}
        <M>{String.raw`\operatorname{char} k \neq 2`}</M>: Exercise 12.3.C.)
      </Exercise>

      <Exercise num="27.2.F">
        Show that <M>{String.raw`\mu(Y) = \Delta`}</M> is a closed irreducible subset of
        codimension 1. Hint for the codimension 1 statement: Exercise 11.4.A or Theorem 11.4.1, in
        combination with Exercise 27.2.E.
      </Exercise>

      <p>
        Your argument will generalize with essentially no change to deal with degree{' '}
        <M>{String.raw`d`}</M> hypersurfaces in <M>{String.raw`\P^n`}</M>.
      </p>
    </Section>
  )
}
