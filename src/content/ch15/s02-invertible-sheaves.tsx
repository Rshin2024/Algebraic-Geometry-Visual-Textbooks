import { Section, M, MD, C, Expand, Exercise, Definition, Remark, Ref } from '@/ui'
import { GradedShiftWidget, LineBundleWidget, NoLinearTermsWidget } from './widgets'

export default function S1502() {
  return (
    <Section num="15.2" title="Invertible sheaves (line bundles) on projective A-schemes">
      <p>
        Suppose <M>{String.raw`M_\bullet`}</M> is a graded <M>{String.raw`S_\bullet`}</M>-module.
        Define the graded module <M>{String.raw`M(n)_\bullet`}</M> by{' '}
        <M>{String.raw`M(n)_m := M_{n+m}`}</M>. Thus the quasicoherent sheaf{' '}
        <M>{String.raw`\widetilde{M(n)_\bullet}`}</M> satisfies
      </p>

      <MD>{String.raw`\Gamma(D(f), \widetilde{M(n)_\bullet}) = ((M_\bullet)_f)_n`}</MD>

      <p>
        where here the subscript means we take the <M>{String.raw`n`}</M>th graded piece. (These
        subscripts are admittedly confusing!)
      </p>

      <Expand kind="widget" title="Slide the grading and watch the sheaf refuse to change">
        <p>
          <M>{String.raw`M(n)_\bullet`}</M> is the same module with its degree labels renumbered, so
          the only thing that moves is the strip of graded pieces. Two things are worth turning the
          crank on here: the shift itself, and the fact (Exercise 15.1.C) that throwing away all the
          low-degree pieces leaves <M>{String.raw`\widetilde{M_\bullet}`}</M> untouched — because
          every section over a <M>{String.raw`D(f)`}</M> is a fraction{' '}
          <M>{String.raw`m/f^k`}</M> and you may always raise <M>{String.raw`k`}</M>.
        </p>
        <GradedShiftWidget />
      </Expand>

      <Exercise num="15.2.A">
        <p>
          If <M>{String.raw`S_\bullet = A[x_0, \ldots, x_m]`}</M>, so{' '}
          <M>{String.raw`\Proj S_\bullet = \P^m_A`}</M>, show{' '}
          <M>{String.raw`\widetilde{S(n)_\bullet} \iso \sO(n)`}</M> using{' '}
          <C id="transition-functions">transition functions</C> (cf.{' '}
          <Ref to="/ch14#s14.1">§14.1</Ref>). (Recall from{' '}
          <Ref to="/ch14#s14.1">§14.1.2</Ref> that the{' '}
          <C id="global-sections">global sections</C> of <M>{String.raw`\sO(n)`}</M> should be
          identified with the homogeneous degree <M>{String.raw`n`}</M> polynomials in{' '}
          <M>{String.raw`x_0`}</M>, ..., <M>{String.raw`x_m`}</M>. Can you see that in the context of
          this exercise?)
        </p>
      </Exercise>

      <Definition num="15.2.1">
        <p>
          Motivated by this, if <M>{String.raw`S_\bullet`}</M> is a graded ring generated in degree{' '}
          <M>{String.raw`1`}</M>, we define <C id="o-of-n"><M>{String.raw`\sO_{\Proj S_\bullet}(n)`}</M></C>{' '}
          (or simply <M>{String.raw`\sO(n)`}</M>, where <M>{String.raw`S_\bullet`}</M> is implicit)
          by <M>{String.raw`\widetilde{S(n)_\bullet}`}</M>.
        </p>
      </Definition>

      <Exercise num="15.2.B" title="important">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is generated in degree <M>{String.raw`1`}</M>, show that{' '}
          <M>{String.raw`\sO_{\Proj S_\bullet}(n)`}</M> is an{' '}
          <C id="invertible-sheaf">invertible sheaf</C>.
        </p>
      </Exercise>

      <Expand kind="widget" title="O(n): one line bundle for every integer">
        <p>
          <M>{String.raw`\sO(n)`}</M> is glued from a copy of the structure sheaf on each{' '}
          <M>{String.raw`D(x_i)`}</M>, with transition function{' '}
          <M>{String.raw`(x_j/x_i)^n`}</M>. That single exponent controls everything: it is why{' '}
          <M>{String.raw`\sO(m) \tensor \sO(n) \iso \sO(m+n)`}</M>, and why the space of global
          sections is huge for <M>{String.raw`n \gg 0`}</M> and empty for{' '}
          <M>{String.raw`n < 0`}</M>.
        </p>
        <LineBundleWidget />
      </Expand>

      <p>
        If <M>{String.raw`S_\bullet`}</M> is generated in degree <M>{String.raw`1`}</M>, and{' '}
        <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`\Proj S_\bullet`}</M>,
        define <M>{String.raw`\sF(n) := \sF \tensor \sO(n)`}</M>. This is often called{' '}
        <strong><C id="twisting-a-sheaf">twisting</C> <M>{String.raw`\sF`}</M> by{' '}
        <M>{String.raw`\sO(n)`}</M></strong>, or <strong>twisting <M>{String.raw`\sF`}</M> by{' '}
        <M>{String.raw`n`}</M></strong>. More generally, if <M>{String.raw`\sL`}</M> is an
        invertible sheaf, then <M>{String.raw`\sF \tensor \sL`}</M> is often called{' '}
        <strong>twisting <M>{String.raw`\sF`}</M> by <M>{String.raw`\sL`}</M></strong>.
      </p>

      <Exercise num="15.2.C">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is generated in degree <M>{String.raw`1`}</M>, show that{' '}
          <M>{String.raw`\widetilde{M_\bullet}(n) \iso \widetilde{M(n)_\bullet}`}</M>. (Hereafter, we
          can be cavalier with the placement of the &ldquo;dot&rdquo; in such situations.)
        </p>
      </Exercise>

      <Exercise num="15.2.D">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is generated in degree <M>{String.raw`1`}</M>, show that{' '}
          <M>{String.raw`\sO(m+n) \iso \sO(m) \tensor \sO(n)`}</M>.
        </p>
      </Exercise>

      <Remark num="15.2.2" title="unimportant">
        <p>
          Even if <M>{String.raw`S_\bullet`}</M> is not generated in degree{' '}
          <M>{String.raw`1`}</M>, then by <Ref to="/ch06#n6.4.G">Exercise 6.4.G</Ref>,{' '}
          <M>{String.raw`S_{d\bullet}`}</M> is generated in degree <M>{String.raw`1`}</M> for some{' '}
          <M>{String.raw`d`}</M>. In this case, we may define the invertible sheaves{' '}
          <M>{String.raw`\sO(dn)`}</M> for <M>{String.raw`n \in \Z`}</M>. This does <em>not</em> mean
          that we can&rsquo;t define <M>{String.raw`\sO(1)`}</M>; this depends on{' '}
          <M>{String.raw`S_\bullet`}</M>. For example, if <M>{String.raw`S_\bullet`}</M> is the
          polynomial ring <M>{String.raw`k[x,y]`}</M> with the usual grading, except without linear
          terms (so <M>{String.raw`S_\bullet = k[x^2, xy, y^2, x^3, x^2y, xy^2, y^3]`}</M>), then{' '}
          <M>{String.raw`S_{2\bullet}`}</M> and <M>{String.raw`S_{3\bullet}`}</M> are both generated
          in degree <M>{String.raw`1`}</M>, meaning that we may define <M>{String.raw`\sO(2)`}</M>{' '}
          and <M>{String.raw`\sO(3)`}</M>. There is good reason to call their
          &ldquo;difference&rdquo; <M>{String.raw`\sO(1)`}</M>.
        </p>
      </Remark>

      <Expand kind="widget" title="A ring with a hole in degree 1">
        <p>
          Delete the linear terms from <M>{String.raw`k[x,y]`}</M> and the ring is no longer
          generated in degree <M>{String.raw`1`}</M> — there is nothing in degree{' '}
          <M>{String.raw`1`}</M> to generate with. Passing to{' '}
          <M>{String.raw`S_{d\bullet}`}</M> for <M>{String.raw`d \geq 2`}</M> steps over the hole,
          and the sheaves <M>{String.raw`\sO(2)`}</M>, <M>{String.raw`\sO(3)`}</M> come into
          existence, with a formal &ldquo;difference&rdquo; that behaves like{' '}
          <M>{String.raw`\sO(1)`}</M>.
        </p>
        <NoLinearTermsWidget />
      </Expand>
    </Section>
  )
}
