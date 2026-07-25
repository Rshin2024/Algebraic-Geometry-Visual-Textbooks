import {
  Section, M, MD, EqTag, C, Expand, Exercise, Example, Remark, RunIn, Ref,
} from '@/ui'
import { MonomialProjMapWidget, UndefinedLocusWidget, VeroneseWidget } from './widgets'

export default function S64() {
  return (
    <Section num="6.4" title="Maps of graded rings and maps of projective schemes">
      <p>
        As maps of rings correspond to maps of affine schemes in the opposite direction, maps of
        graded rings (over a base ring <M>{String.raw`A`}</M>) sometimes give maps of{' '}
        <C id="projective-scheme">projective schemes</C> in the opposite direction. This is an
        imperfect generalization: not every map of graded rings gives a map of projective schemes (
        <Ref to="/ch06#n6.4.2">§6.4.2</Ref>); not every map of projective schemes comes from a map of
        graded rings (<Ref to="/ch19#s19.11">§19.11.9</Ref>); and different maps of graded rings can
        yield the same map of schemes (<Ref to="/ch06#n6.4.C">Exercise 6.4.C</Ref>).
      </p>

      <p>
        You may find it helpful to think through Examples 6.4.1 and 6.4.2 while working through the
        following exercise.
      </p>

      <Exercise num="6.4.A" title="essential">
        <p>
          Suppose that <M>{String.raw`\varphi\colon S_\bullet \longrightarrow R_\bullet`}</M> is a
          morphism of (<M>{String.raw`\Z^{\ge 0}`}</M>-)graded rings. (By{' '}
          <strong>map of graded rings</strong>, we mean a map of rings that preserves the grading as
          a map of “graded semigroups” (or “graded monoids”). In other words, there is a{' '}
          <M>{String.raw`d > 0`}</M> such that <M>{String.raw`S_n`}</M> maps to{' '}
          <M>{String.raw`R_{dn}`}</M> for all <M>{String.raw`n`}</M>.) Show that this induces a
          morphism of schemes{' '}
          <M>{String.raw`(\Proj R_\bullet) \setminus V(\varphi(S_+)) \to \Proj S_\bullet`}</M>.
          (Hint: Suppose <M>{String.raw`f`}</M> is a homogeneous element of{' '}
          <M>{String.raw`S_+`}</M>. Define a map{' '}
          <M>{String.raw`D(\varphi(f)) \to D(f)`}</M>. Show that they glue together (as{' '}
          <M>{String.raw`f`}</M> runs over all homogeneous elements of{' '}
          <M>{String.raw`S_+`}</M>). Show that this defines a map from all of{' '}
          <M>{String.raw`\Proj R_\bullet \setminus V(\varphi(S_+))`}</M>.) In particular, if
        </p>
        <EqTag tag="6.4.0.1">{String.raw`V(\varphi(S_+)) = \varnothing,`}</EqTag>
        <p>
          then we have a morphism{' '}
          <M>{String.raw`\Proj R_\bullet \to \Proj S_\bullet`}</M>. From your solution, it will be
          clear that if <M>{String.raw`\varphi`}</M> is furthermore a morphism of{' '}
          <M>{String.raw`A`}</M>-algebras, then the induced morphism{' '}
          <M>{String.raw`\Proj R_\bullet \setminus V(\varphi(S_\bullet)) \to \Proj S_\bullet`}</M>{' '}
          is a morphism of <M>{String.raw`A`}</M>-schemes.
        </p>
      </Exercise>

      <Example num="6.4.1">
        <p>
          Let’s see Exercise 6.4.A in action. We will scheme-theoretically interpret the map of
          complex projective manifolds <M>{String.raw`\C\P^1`}</M> to{' '}
          <M>{String.raw`\C\P^2`}</M> given by
        </p>
        <MD>{String.raw`\begin{array}{ccc}
\C\P^1 & \longrightarrow & \C\P^2\\[4pt]
{[s,t]} & \longmapsto & [s^{20}, s^9t^{11}, t^{20}]
\end{array}`}</MD>
        <p>
          Notice first that this is well-defined:{' '}
          <M>{String.raw`[\lambda s, \lambda t]`}</M> is sent to the same point of{' '}
          <M>{String.raw`\C\P^2`}</M> as <M>{String.raw`[s,t]`}</M>. The reason for it to be
          well-defined is that the three polynomials <M>{String.raw`s^{20}`}</M>,{' '}
          <M>{String.raw`s^9t^{11}`}</M>, and <M>{String.raw`t^{20}`}</M> are all homogeneous of
          degree 20.
        </p>
        <p>
          Algebraically, this corresponds to a map of graded rings in the opposite direction
        </p>
        <MD>{String.raw`\C[x,y,z] \to \C[s,t]`}</MD>
        <p>
          given by <M>{String.raw`x \mapsto s^{20}`}</M>,{' '}
          <M>{String.raw`y \mapsto s^9t^{11}`}</M>, <M>{String.raw`z \mapsto t^{20}`}</M>. You
          should interpret this in light of your solution to Exercise 6.4.A, and compare this to the
          affine example of <Ref to="/ch03#s3.2">§3.2.10</Ref>.
        </p>
      </Example>

      <Expand kind="widget" title="Move the exponents and watch the image curve">
        <p>
          A map of graded rings is nothing but a choice of homogeneous polynomials of one common
          degree. Change that degree, or the middle exponent, and the image curve changes shape —
          picking up cusps exactly when the exponents share the wrong divisibility.
        </p>
        <MonomialProjMapWidget />
      </Expand>

      <Example num="6.4.2">
        <p>
          Notice that there is no map of complex manifolds{' '}
          <M>{String.raw`\C\P^2 \to \C\P^1`}</M> given by{' '}
          <M>{String.raw`[x,y,z] \mapsto [x,y]`}</M>, because the map is not defined when{' '}
          <M>{String.raw`x = y = 0`}</M>. This corresponds to the fact that the map of graded rings{' '}
          <M>{String.raw`\C[s,t] \to \C[x,y,z]`}</M> given by <M>{String.raw`s \mapsto x`}</M> and{' '}
          <M>{String.raw`t \mapsto y`}</M>, doesn’t satisfy hypothesis (6.4.0.1).
        </p>
      </Example>

      <Expand kind="widget" title="Approach the bad point from different directions">
        <p>
          The failure is not squeamishness: the would-be value at{' '}
          <M>{String.raw`x=y=0`}</M> depends on the direction of approach, so no single value can be
          assigned. Hypothesis (6.4.0.1) is exactly the demand that this locus be empty.
        </p>
        <UndefinedLocusWidget />
      </Expand>

      <Exercise num="6.4.B">
        <p>
          Show that if <M>{String.raw`\varphi\colon S_\bullet \to R_\bullet`}</M> satisfies{' '}
          <M>{String.raw`\sqrt{(\varphi(S_+))} = R_+`}</M>, then hypothesis (6.4.0.1) is satisfied.
          (Hint: <Ref to="/ch04#n4.5.I">Exercise 4.5.I</Ref>.) This algebraic formulation of the
          more geometric hypothesis can sometimes be easier to verify.
        </p>
      </Exercise>

      <Exercise num="6.4.C" title="unimportant">
        <p>
          This exercise shows that different maps of graded rings can give the same map of schemes.
          Let <M>{String.raw`R_\bullet = k[x,y,z]/(xz, yz, z^2)`}</M> and{' '}
          <M>{String.raw`S_\bullet = k[a,b,c]/(ac, bc, c^2)`}</M>, where every variable has degree 1.
          Show that{' '}
          <M>{String.raw`\Proj R_\bullet \cong \Proj S_\bullet \cong \P^1_k`}</M>. Show that the
          maps <M>{String.raw`S_\bullet \to R_\bullet`}</M> given by{' '}
          <M>{String.raw`(a,b,c) \mapsto (x,y,z)`}</M> and{' '}
          <M>{String.raw`(a,b,c) \mapsto (x,y,0)`}</M> give the same (iso)morphism{' '}
          <M>{String.raw`\Proj R_\bullet \to \Proj S_\bullet`}</M>. (The real reason is that all of
          these constructions are insensitive to what happens in a finite number of degrees. This
          will be made precise in a number of ways later, most immediately in{' '}
          <Ref to="/ch06#n6.4.F">Exercise 6.4.F</Ref>.)
        </p>
      </Exercise>

      <Remark num="6.4.3" title="unimportant">
        <p>
          <Ref to="/ch16#n16.4.H">Exercise 16.4.H</Ref> shows that not every morphism of schemes{' '}
          <M>{String.raw`\Proj R_\bullet \to \Proj S_\bullet`}</M> comes from a map of graded rings{' '}
          <M>{String.raw`S_\bullet \to R_\bullet`}</M>, even in quite reasonable circumstances.
        </p>
      </Remark>

      <p>
        <RunIn>6.4.4. Veronese subrings.</RunIn>
      </p>

      <p>
        Here is a useful construction. Suppose <M>{String.raw`S_\bullet`}</M> is a finitely
        generated graded ring. Define the{' '}
        <strong><M>{String.raw`n`}</M>th <C id="veronese-subring">Veronese subring</C></strong> of{' '}
        <M>{String.raw`S_\bullet`}</M> by{' '}
        <M>{String.raw`S_{n\bullet} = \oplus_{j=0}^{\infty} S_{nj}`}</M>. (The “old degree”{' '}
        <M>{String.raw`n`}</M> is “new degree” 1.)
      </p>

      <Expand kind="widget" title="Keep every nth degree, then relabel">
        <VeroneseWidget />
      </Expand>

      <Exercise num="6.4.D">
        <p>
          Show that the map of graded rings{' '}
          <M>{String.raw`S_{n\bullet} \hookrightarrow S_\bullet`}</M> induces an{' '}
          <em>isomorphism</em>{' '}
          <M>{String.raw`\Proj S_\bullet \to \Proj S_{n\bullet}`}</M>. (Hint: if{' '}
          <M>{String.raw`f \in S_+`}</M> is homogeneous of degree divisible by{' '}
          <M>{String.raw`n`}</M>, identify <M>{String.raw`D(f)`}</M> on{' '}
          <M>{String.raw`\Proj S_\bullet`}</M> with <M>{String.raw`D(f)`}</M> on{' '}
          <M>{String.raw`\Proj S_{n\bullet}`}</M>. Why do such distinguished open sets cover{' '}
          <M>{String.raw`\Proj S_\bullet`}</M>?)
        </p>
      </Exercise>

      <Exercise num="6.4.E">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is generated in degree 1, show that{' '}
          <M>{String.raw`S_{n\bullet}`}</M> is also generated in degree 1. (You may want to consider
          the case of the polynomial ring first.)
        </p>
      </Exercise>

      <Exercise num="6.4.F">
        <p>
          Show that if <M>{String.raw`R_\bullet`}</M> and <M>{String.raw`S_\bullet`}</M> are the
          same finitely generated graded rings except in a finite number of nonzero degrees (make
          this precise!), then{' '}
          <M>{String.raw`\Proj R_\bullet \cong \Proj S_\bullet`}</M>.
        </p>
      </Exercise>

      <Exercise num="6.4.G">
        <p>
          Suppose <M>{String.raw`S_\bullet`}</M> is generated over <M>{String.raw`S_0`}</M> by{' '}
          <M>{String.raw`f_1, \ldots, f_n`}</M>. Find a <M>{String.raw`d`}</M> such that{' '}
          <M>{String.raw`S_{d\bullet}`}</M> is finitely generated in “new” degree 1 (= “old” degree{' '}
          <M>{String.raw`d`}</M>). (This is surprisingly tricky, so here is a hint. Suppose there are
          generators <M>{String.raw`x_1, \ldots, x_n`}</M> of degrees{' '}
          <M>{String.raw`d_1, \ldots, d_n`}</M> respectively. Show that any monomial{' '}
          <M>{String.raw`x_1^{a_1} \cdots x_n^{a_n}`}</M> of degree at least{' '}
          <M>{String.raw`nd_1 \ldots d_n`}</M> has{' '}
          <M>{String.raw`a_i \ge \left(\prod_j d_j\right)/d_i`}</M> for some{' '}
          <M>{String.raw`i`}</M>. Show that the{' '}
          <M>{String.raw`(nd_1 \ldots d_n)`}</M>th Veronese subring is generated by elements in
          “new” degree 1.)
        </p>
      </Exercise>

      <p>
        Exercise 6.4.G, in combination with Exercise 6.4.D, shows that there is little harm in
        assuming that finitely generated graded rings are generated in degree 1, as after a
        regrading (or more precisely, keeping only terms of degree a multiple of{' '}
        <M>{String.raw`d`}</M>, then dividing the degree by <M>{String.raw`d`}</M>), this is indeed
        the case. This is handy, as it means that, using Exercise 6.4.D, we can assume that any
        finitely generated graded ring is generated in degree 1.{' '}
        <Ref to="/ch08#n8.2.G">Exercise 8.2.G</Ref> will later imply as a consequence that we can
        embed every <M>{String.raw`\Proj`}</M> in some projective space.
      </p>

      <Exercise num="6.4.H" title="less important">
        <p>
          Suppose <M>{String.raw`S_\bullet`}</M> is a finitely generated ring. Show that{' '}
          <M>{String.raw`S_{n\bullet}`}</M> is a finitely generated graded ring. (Possible approach:
          use the previous exercise, or something similar, to show there is some{' '}
          <M>{String.raw`N`}</M> such that <M>{String.raw`S_{nN\bullet}`}</M> is generated in
          degree 1, so the graded ring <M>{String.raw`S_{nN\bullet}`}</M> is finitely generated.
          Then show that for each <M>{String.raw`0 < j < N`}</M>,{' '}
          <M>{String.raw`S_{nN\bullet + nj}`}</M> is a finitely generated{' '}
          <C id="module">module</C> over <M>{String.raw`S_{nN\bullet}`}</M>.)
        </p>
      </Exercise>
    </Section>
  )
}
