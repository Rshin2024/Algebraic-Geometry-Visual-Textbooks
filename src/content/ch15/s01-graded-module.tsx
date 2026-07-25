import { Section, M, MD, C, Expand, Exercise, Example, Remark, Ref, Cite } from '@/ui'
import { ProjChartsWidget, StalkWidget, TwistedCubicWidget } from './widgets'

export default function S1501() {
  return (
    <Section num="15.1" title="The quasicoherent sheaf corresponding to a graded module">
      <p>
        We now describe <C id="quasicoherent-sheaf">quasicoherent sheaves</C> on a{' '}
        <C id="projective-a-scheme">projective <M>{String.raw`A`}</M>-scheme</C>. Recall that a
        projective <M>{String.raw`A`}</M>-scheme is produced from the data of{' '}
        <M>{String.raw`\Z^{\geq 0}`}</M>-<C id="graded-ring">graded ring</C>{' '}
        <M>{String.raw`S_\bullet`}</M>, with <M>{String.raw`S_0 = A`}</M>, and{' '}
        <M>{String.raw`S_+`}</M> is a finitely generated <C id="ideal">ideal</C> (a &ldquo;finitely
        generated graded ring over <M>{String.raw`A`}</M>&rdquo;,{' '}
        <Ref to="/ch04#s4.5">§4.5.6</Ref>). The resulting scheme is denoted{' '}
        <C id="proj"><M>{String.raw`\Proj S_\bullet`}</M></C>.
      </p>

      <p>
        Suppose <M>{String.raw`M_\bullet`}</M> is a <C id="graded-module">graded{' '}
        <M>{String.raw`S_\bullet`}</M>-module</C>, <em>graded by</em> <M>{String.raw`\Z`}</M>.
        (While reading the next section, you may wonder why we don&rsquo;t grade by{' '}
        <M>{String.raw`\Z^{\geq 0}`}</M>. You will see that it doesn&rsquo;t matter. A{' '}
        <M>{String.raw`\Z`}</M>-grading will make things cleaner when we produce an{' '}
        <M>{String.raw`M_\bullet`}</M> from a quasicoherent sheaf on{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>.) We define the quasicoherent sheaf{' '}
        <M>{String.raw`\widetilde{M_\bullet}`}</M> as follows. (I will avoid calling it{' '}
        <M>{String.raw`\widetilde{M}`}</M>, as this might cause confusion with the affine case; but{' '}
        <M>{String.raw`\widetilde{M_\bullet}`}</M> is <em>not</em> graded in any way.) For each
        homogeneous <M>{String.raw`f`}</M> of <em>positive degree</em>, we define a quasicoherent
        sheaf <M>{String.raw`\widetilde{M_\bullet(f)}`}</M> on the{' '}
        <C id="distinguished-open">distinguished open</C>{' '}
        <M>{String.raw`D(f) = \{\fp : f(\fp) \neq 0\}`}</M> by{' '}
        <M>{String.raw`\widetilde{((M_\bullet)_f)_0}`}</M> — note that{' '}
        <M>{String.raw`((M_\bullet)_f)_0`}</M> is an <M>{String.raw`((S_\bullet)_f)_0`}</M>-
        <C id="module">module</C>, and recall that <M>{String.raw`D(f)`}</M> is identified with{' '}
        <C id="spec"><M>{String.raw`\Spec((S_\bullet)_f)_0`}</M></C> (
        <Ref to="/ch04#n4.5.F">Exercise 4.5.F</Ref>). As in (4.5.7.1), the subscript{' '}
        <M>{String.raw`0`}</M> means &ldquo;the <M>{String.raw`0`}</M>-graded piece&rdquo;. We have
        obvious isomorphisms of the restriction of <M>{String.raw`\widetilde{M_\bullet(f)}`}</M> and{' '}
        <M>{String.raw`\widetilde{M_\bullet(g)}`}</M> to <M>{String.raw`D(fg)`}</M>, satisfying the{' '}
        <C id="cocycle-condition">cocycle conditions</C>. (Think through this yourself, to be sure
        you agree with the word &ldquo;obvious&rdquo;!) By{' '}
        <Ref to="/ch02#n2.5.D">Exercise 2.5.D</Ref>, these sheaves glue together to a single{' '}
        <C id="sheaf">sheaf</C> <M>{String.raw`\widetilde{M_\bullet}`}</M> on{' '}
        <M>{String.raw`\Proj S_\bullet`}</M>. We then discard the temporary notation{' '}
        <M>{String.raw`\widetilde{M_\bullet(f)}`}</M>.
      </p>

      <Expand kind="widget" title="Turn the two charts of P¹ against each other">
        <p>
          The construction has exactly one moving part: a homogeneous{' '}
          <M>{String.raw`f`}</M> of positive degree gives an affine chart{' '}
          <M>{String.raw`D(f) = \Spec((S_\bullet)_f)_0`}</M>, and two such charts have to be matched
          on their overlap. Take <M>{String.raw`S_\bullet = k[x_0,x_1]`}</M>: the two charts{' '}
          <M>{String.raw`D(x_0)`}</M> and <M>{String.raw`D(x_1)`}</M> are affine lines with
          coordinates <M>{String.raw`x_1/x_0`}</M> and <M>{String.raw`x_0/x_1`}</M>, and the overlap{' '}
          <M>{String.raw`D(x_0x_1)`}</M> is the line with the origin removed. Move the point and
          watch it drop out of one chart or the other; the &ldquo;obvious&rdquo; isomorphism over the
          overlap is the identification <M>{String.raw`u \mapsto 1/u`}</M>.
        </p>
        <ProjChartsWidget />
      </Expand>

      <p>
        The <M>{String.raw`\sO`}</M>-module <M>{String.raw`\widetilde{M_\bullet}`}</M> is clearly
        quasicoherent, because it is quasicoherent on each <M>{String.raw`D(f)`}</M>, and
        quasicoherence is local.
      </p>

      <Exercise num="15.1.A">
        <p>
          Give an isomorphism between the <C id="stalk">stalk</C> of{' '}
          <M>{String.raw`\widetilde{M_\bullet}`}</M> at a point corresponding to{' '}
          <C id="homogeneous-prime">homogeneous prime</C>{' '}
          <M>{String.raw`\fp \subset S_\bullet`}</M> and{' '}
          <M>{String.raw`((M_\bullet)_\fp)_0`}</M>. (Remark: You can use this exercise to give an
          alternate definition of <M>{String.raw`\widetilde{M_\bullet}`}</M> in terms of
          &ldquo;compatible stalks&rdquo;, cf. <Ref to="/ch04#n4.5.M">Exercise 4.5.M</Ref>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Localise at a homogeneous prime, then take degree 0">
        <p>
          The recipe &ldquo;<C id="localization">localise</C>, then keep degree{' '}
          <M>{String.raw`0`}</M>&rdquo; is the whole of this chapter in one gesture. Here you can
          apply it at the two kinds of point of <M>{String.raw`\P^1_k`}</M> — a closed point and the
          generic point — and see how twisting the module changes which fractions survive.
        </p>
        <StalkWidget />
      </Expand>

      <p>
        Given a map of graded modules <M>{String.raw`\phi \colon M_\bullet \to N_\bullet`}</M>, we
        get an induced map of sheaves{' '}
        <M>{String.raw`\widetilde{M_\bullet} \to \widetilde{N_\bullet}`}</M>. Explicitly, over{' '}
        <M>{String.raw`D(f)`}</M>, the map <M>{String.raw`M_\bullet \to N_\bullet`}</M> induces{' '}
        <M>{String.raw`(M_\bullet)_f \to (N_\bullet)_f`}</M>, which induces{' '}
        <M>{String.raw`\phi_f \colon ((M_\bullet)_f)_0 \to ((N_\bullet)_f)_0`}</M>; and this behaves
        well with respect to restriction to smaller distinguished open sets, i.e., the following
        diagram commutes.
      </p>

      <MD>{String.raw`\begin{array}{ccc}
((M_\bullet)_f)_0 & \xrightarrow{\ \phi_f\ } & ((N_\bullet)_f)_0 \\[2pt]
\Big\downarrow & & \Big\downarrow \\[2pt]
((M_\bullet)_{fg})_0 & \xrightarrow{\ \phi_{fg}\ } & ((N_\bullet)_{fg})_0.
\end{array}`}</MD>

      <p>
        Thus <M>{String.raw`\sim`}</M> is a <C id="functor">functor</C> from the{' '}
        <C id="category">category</C> of graded <M>{String.raw`S_\bullet`}</M>-modules to the
        category of quasicoherent sheaves on <M>{String.raw`\Proj S_\bullet`}</M>.
      </p>

      <Exercise num="15.1.B" title="easy">
        <p>
          Show that <M>{String.raw`\sim`}</M> is an <C id="exact-functor">exact functor</C>. (Hint:
          everything in the construction is exact.)
        </p>
      </Exercise>

      <Exercise num="15.1.C">
        <p>
          Show that if <M>{String.raw`M_\bullet`}</M> and <M>{String.raw`M'_\bullet`}</M> agree in
          high enough degrees, then{' '}
          <M>{String.raw`\widetilde{M_\bullet} \iso \widetilde{M'_\bullet}`}</M>. Then show that the
          map from graded <M>{String.raw`S_\bullet`}</M>-modules (up to isomorphism) to
          quasicoherent sheaves on <M>{String.raw`\Proj S_\bullet`}</M> (up to isomorphism) is not a
          bijection. (Really: show this isn&rsquo;t an{' '}
          <C id="equivalence-of-categories">equivalence of categories</C>.)
        </p>
      </Exercise>

      <p>
        Exercise 15.1.C shows that <M>{String.raw`\sim`}</M> isn&rsquo;t an isomorphism (or
        equivalence) of categories, but it is close. The relationship is akin to that between{' '}
        <C id="presheaf">presheaves</C> and sheaves, and the{' '}
        <C id="sheafification">sheafification</C> functor (see <Ref to="/ch15#s15.4">§15.4</Ref>).
      </p>

      <Exercise num="15.1.D">
        <p>
          Describe a map of <M>{String.raw`S_0`}</M>-modules{' '}
          <M>{String.raw`M_0 \to \Gamma(\Proj S_\bullet, \widetilde{M_\bullet})`}</M>. (This
          foreshadows the &ldquo;saturation map&rdquo; of <Ref to="/ch15#n15.4.5">§15.4.5</Ref> that takes
          a graded module to its saturation, see{' '}
          <Ref to="/ch15#n15.4.C">Exercise 15.4.C</Ref>.)
        </p>
      </Exercise>

      <Example num="15.1.1" title="Homogeneous ideals of S• give closed subschemes of Proj S•">
        <p>
          Recall that a <C id="homogeneous-ideal">homogeneous ideal</C>{' '}
          <M>{String.raw`I_\bullet \subset S_\bullet`}</M> yields a{' '}
          <C id="closed-subscheme">closed subscheme</C>{' '}
          <M>{String.raw`\Proj S_\bullet/I_\bullet \into \Proj S_\bullet`}</M>. For example, suppose{' '}
          <M>{String.raw`S_\bullet = k[w,x,y,z]`}</M>, so{' '}
          <M>{String.raw`\Proj S_\bullet \iso \P^3`}</M>. The ideal{' '}
          <M>{String.raw`I_\bullet = (wz - xy,\ x^2 - wy,\ y^2 - xz)`}</M> yields our old friend, the{' '}
          <C id="twisted-cubic">twisted cubic</C> (defined in{' '}
          <Ref to="/ch08#n8.2.A">Exercise 8.2.A</Ref>)
        </p>
      </Example>

      <Expand kind="widget" title="Ride along the twisted cubic and watch the three quadrics stay zero">
        <p>
          The homogeneous ideal is not chosen at random: the three quadrics are exactly the{' '}
          <M>{String.raw`2 \times 2`}</M> minors of{' '}
          <M>{String.raw`\begin{pmatrix} w & x & y \\ x & y & z \end{pmatrix}`}</M>, and they cut out
          the image of <M>{String.raw`\P^1 \to \P^3`}</M>,{' '}
          <M>{String.raw`[s:t] \mapsto [s^3 : s^2t : st^2 : t^3]`}</M>. Slide along the curve and
          watch all three vanish simultaneously.
        </p>
        <TwistedCubicWidget />
      </Expand>

      <Exercise num="15.1.E">
        <p>
          Show that if the functor <M>{String.raw`\sim`}</M> is applied to the{' '}
          <C id="exact-sequence">exact sequence</C> of graded{' '}
          <M>{String.raw`S_\bullet`}</M>-modules
        </p>
        <MD>{String.raw`0 \to I_\bullet \to S_\bullet \to S_\bullet/I_\bullet \to 0`}</MD>
        <p>
          we obtain the closed subscheme exact sequence{' '}
          <Ref to="/ch13#s13.5">(13.5.4.1)</Ref> for{' '}
          <M>{String.raw`\Proj S_\bullet/I_\bullet \into \Proj S_\bullet`}</M>.
        </p>
      </Exercise>

      <p>
        All closed subschemes of <M>{String.raw`\Proj S_\bullet`}</M> arise in this way; we saw this
        in <Ref to="/ch08#n8.2.C">Exercise 8.2.C</Ref>, and will see it again in a different way in{' '}
        <Ref to="/ch15#n15.4.H">Exercise 15.4.H</Ref>.
      </p>

      <Remark num="15.1.2">
        <p>
          If <M>{String.raw`M_\bullet`}</M> is finitely generated (resp. finitely presented,{' '}
          <C id="coherent-sheaf">coherent</C>), then so is{' '}
          <M>{String.raw`\widetilde{M_\bullet}`}</M>, <Cite k="Ro" at="(4.4.11)" />. We will not need
          this fact.
        </p>
      </Remark>
    </Section>
  )
}
