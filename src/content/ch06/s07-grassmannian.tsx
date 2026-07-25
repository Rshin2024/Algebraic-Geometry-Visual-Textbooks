import { Section, M, MD, EqTag, C, Expand, Exercise, Env, RunIn, Ref } from '@/ui'
import { GrassmannianWidget, FlagVarietyWidget } from './widgets'

export default function S67() {
  return (
    <Section num="6.7" title="⋆⋆The Grassmannian (initial construction)">
      <p>
        The <C id="grassmannian">Grassmannian</C> is a useful geometric construction that is “the
        geometric object underlying linear algebra”. In (classical) geometry over a field{' '}
        <M>{String.raw`K = \R`}</M> or <M>{String.raw`\C`}</M>, just as projective space
        parametrizes one-dimensional subspaces of a given{' '}
        <M>{String.raw`n`}</M>-dimensional vector space, the Grassmannian parametrizes{' '}
        <M>{String.raw`k`}</M>-dimensional subspaces of{' '}
        <M>{String.raw`n`}</M>-dimensional space. The Grassmannian{' '}
        <M>{String.raw`G(k,n)`}</M> is a manifold of dimension{' '}
        <M>{String.raw`k(n-k)`}</M> (over the field). The manifold structure is given as follows.
        Given a basis <M>{String.raw`(v_1, \ldots, v_n)`}</M> of{' '}
        <M>{String.raw`n`}</M>-space, “most” <M>{String.raw`k`}</M>-planes can be described as the
        span of the <M>{String.raw`k`}</M> vectors
      </p>

      <EqTag tag="6.7.0.1">{String.raw`\left\langle v_1 + \sum_{i=k+1}^{n} a_{1i}v_i,\; v_2 + \sum_{i=k+1}^{n} a_{2i}v_i,\; \ldots,\; v_k + \sum_{i=k+1}^{n} a_{ki}v_i \right\rangle .`}</EqTag>

      <p>
        (Can you describe which <M>{String.raw`k`}</M>-planes are not of this form? Hint: row reduced
        echelon form. Aside: the stratification of <M>{String.raw`G(k,n)`}</M> by normal form is the
        decomposition of the Grassmannian into{' '}
        <em><C id="schubert-cell">Schubert cells</C></em>. You may be able to show using the normal
        form that each Schubert cell is isomorphic to an affine space.) Any{' '}
        <M>{String.raw`k`}</M>-plane of this form can be described in such a way uniquely. We use
        this to identify those <M>{String.raw`k`}</M>-planes of this form with the manifold{' '}
        <M>{String.raw`K^{k(n-k)}`}</M> (with coordinates <M>{String.raw`a_{ji}`}</M>). This is a
        large affine patch on the Grassmannian (called the “open Schubert cell” with respect to this
        basis). As the <M>{String.raw`v_i`}</M> vary, these patches cover the Grassmannian (why?),
        and the manifold structures agree (a harder fact).
      </p>

      <Expand kind="widget" title="Read the dimension off the normal form">
        <p>
          Row reduction turns a <M>{String.raw`k`}</M>-plane into a unique matrix with an identity
          block on the left; everything else is free. Counting free entries is the whole computation
          of <M>{String.raw`\dim G(k,n)`}</M>.
        </p>
        <GrassmannianWidget />
      </Expand>

      <p>
        We now <em>define</em> the Grassmannian in algebraic geometry, over a ring{' '}
        <M>{String.raw`A`}</M>. Suppose <M>{String.raw`v = (v_1, \ldots, v_n)`}</M> is a basis for{' '}
        <C id="free-module"><M>{String.raw`A^{\oplus n}`}</M></C>. More precisely:{' '}
        <M>{String.raw`v_i \in A^{\oplus n}`}</M>, and the map{' '}
        <M>{String.raw`A^{\oplus n} \to A^{\oplus n}`}</M> given by{' '}
        <M>{String.raw`(a_1, \ldots, a_n) \mapsto a_1v_1 + \cdots + a_nv_n`}</M> is an isomorphism.
      </p>

      <Exercise num="6.7.A">
        <p>
          Show that any two bases are related by an invertible{' '}
          <M>{String.raw`n \times n`}</M> matrix over <M>{String.raw`A`}</M> — a matrix with entries
          in <M>{String.raw`A`}</M> whose determinant is an invertible element of{' '}
          <M>{String.raw`A`}</M>.
        </p>
      </Exercise>

      <p>
        For each such basis <M>{String.raw`v`}</M>, we consider the scheme{' '}
        <M>{String.raw`U_v \cong \A^{k(n-k)}_A`}</M>, with coordinates{' '}
        <M>{String.raw`a_{ji}`}</M> <M>{String.raw`(k+1 \le i \le n,\ 1 \le j \le k)`}</M>, which we
        imagine as corresponding to the <M>{String.raw`k`}</M>-plane spanned by the vectors
        (6.7.0.1).
      </p>

      <Exercise num="6.7.B">
        <p>
          Given two bases <M>{String.raw`v`}</M> and <M>{String.raw`w`}</M>, explain how to glue{' '}
          <M>{String.raw`U_v`}</M> to <M>{String.raw`U_w`}</M> along appropriate open sets. You may
          find it convenient to work with coordinates <M>{String.raw`a_{ji}`}</M> where{' '}
          <M>{String.raw`i`}</M> runs from 1 to <M>{String.raw`n`}</M>, not just{' '}
          <M>{String.raw`k+1`}</M> to <M>{String.raw`n`}</M>, but imposing{' '}
          <M>{String.raw`a_{ji} = \delta_{ji}`}</M> (i.e., 1 when{' '}
          <M>{String.raw`i = j`}</M> and 0 otherwise) when <M>{String.raw`i \le k`}</M>. This
          convention is analogous to coordinates <M>{String.raw`x_{i/j}`}</M> on the patches of
          projective space (<Ref to="/ch04#s4.4">§4.4.9</Ref>). Hint: the relevant open subset of{' '}
          <M>{String.raw`U_v`}</M> will be where a certain determinant doesn’t vanish.
        </p>
      </Exercise>

      <Env kind="exercise" num="6.7.C" title="definition">
        <p>
          By checking triple intersections, verify that these patches (over all possible bases) glue
          together to a single scheme (<Ref to="/ch04#n4.4.A">Exercise 4.4.A</Ref>). This is the{' '}
          <strong>Grassmannian</strong> <M>{String.raw`G(k,n)`}</M> over the ring{' '}
          <M>{String.raw`A`}</M>. Because it can be interpreted as a space of linear “
          <M>{String.raw`\P^{k-1}_A`}</M>’s” in{' '}
          <M>{String.raw`\P^{n-1}_A`}</M>, it is often also written{' '}
          <M>{String.raw`\G(k-1, n-1)`}</M>. (You will see that this is wise notation in{' '}
          <Ref to="/ch11#n11.2.K">Exercise 11.2.K</Ref>, for example.)
        </p>
      </Env>

      <p>
        Although this definition is pleasantly explicit (it is immediate that the Grassmannian is
        covered by <M>{String.raw`\A^{k(n-k)}`}</M>’s), and perhaps more “natural” than our original
        definition of projective space in <Ref to="/ch04#s4.4">§4.4.9</Ref> (we aren’t making a
        choice of basis; we use <em>all</em> bases), there are several things unsatisfactory about
        this definition of the Grassmannian. In fact the Grassmannian is projective; this isn’t
        obvious with this definition. Furthermore, the Grassmannian comes with a natural morphism to{' '}
        <M>{String.raw`\P^{\binom{n}{k}-1}`}</M> (which is an example of a{' '}
        <em><C id="closed-embedding">closed embedding</C></em>, to be defined later), called the{' '}
        <em><C id="plucker-embedding">Plücker embedding</C></em>. Finally, there is an action of{' '}
        <M>{String.raw`GL_n`}</M> on the space of <M>{String.raw`k`}</M>-planes in{' '}
        <M>{String.raw`n`}</M>-space, so we should be able to see this in our algebraic incarnation.
        We will address these issues in <Ref to="/ch16#s16.7">§16.7</Ref>, by giving a better
        description, as a <C id="moduli-space">moduli space</C>.
      </p>

      <p>
        <RunIn>6.7.1.</RunIn> <em>(Partial) flag varieties.</em> Just as the Grassmannian
        “parametrizes” <M>{String.raw`k`}</M>-planes in <M>{String.raw`n`}</M>-space, the{' '}
        <strong><C id="flag-variety">flag variety</C></strong> parametrizes “flags”: nested sequences
        of subspaces of <M>{String.raw`n`}</M>-space
      </p>

      <MD>{String.raw`F_0 \subset F_1 \subset \cdots \subset F_n`}</MD>

      <p>
        where <M>{String.raw`\dim F_i = i`}</M>. Generalizing both of these is the notion of a{' '}
        <strong>partial flag variety</strong> associated to some data{' '}
        <M>{String.raw`0 \le a_1 < \cdots < a_\ell \le n`}</M>, which parametrizes nested sequences
        of subspaces of <M>{String.raw`n`}</M>-space
      </p>

      <MD>{String.raw`F_{a_1} \subset \cdots \subset F_{a_\ell}`}</MD>

      <p>
        where <M>{String.raw`\dim F_{a_i} = a_i`}</M>. You should be able to generalize all of the
        discussion in <Ref to="/ch06#s6.7">§6.7</Ref> to this setting.
      </p>

      <Expand kind="widget" title="Choose which dimensions to remember">
        <FlagVarietyWidget />
      </Expand>
    </Section>
  )
}
