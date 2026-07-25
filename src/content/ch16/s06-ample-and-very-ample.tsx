import {
  Section, M, MD, C, Expand, Exercise, Theorem, Definition, Proof, RunIn, Ref, Cite, Stars,
} from '@/ui'
import { AmpleVeryAmpleWidget, AmpleBaseTopologyWidget, AmplePowersWidget } from './widgets'

export default function S1606() {
  return (
    <Section num="16.6" title="Ample and very ample line bundles">
      <p>
        Suppose <M>{String.raw`\pi \colon X \to \Spec A`}</M> is a proper morphism, and{' '}
        <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>. (The case when{' '}
        <M>{String.raw`A`}</M> is a field is the one of most immediate interest.) We say that{' '}
        <M>{String.raw`\sL`}</M> is <strong>very ample over <M>{String.raw`A`}</M></strong> or{' '}
        <strong><M>{String.raw`\pi`}</M>-very ample</strong>, or{' '}
        <strong>relatively very ample</strong> if{' '}
        <M>{String.raw`X \iso \Proj S_\bullet`}</M> where <M>{String.raw`S_\bullet`}</M> is a
        finitely generated graded ring over <M>{String.raw`A`}</M> generated in degree{' '}
        <M>{String.raw`1`}</M> (<Ref to="/ch04#n4.5.6">Definition 4.5.6</Ref>), and{' '}
        <M>{String.raw`\sL \iso \sO_{\Proj S_\bullet}(1)`}</M>. One often just says{' '}
        <strong>very ample</strong> if the structure morphism is clear from the context. Note that
        the existence of a very ample line bundle implies that <M>{String.raw`X`}</M> is projective.
      </p>

      <Exercise num="16.6.A" title="easy but important — equivalent definition of very ample over A">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to \Spec A`}</M> is proper, and{' '}
          <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\sL`}</M> is very ample if and only if there exist a finite number of
          global sections <M>{String.raw`s_0, \dots s_n`}</M> of <M>{String.raw`\sL`}</M>, with no
          common zeros, such that the morphism
        </p>
        <MD>{String.raw`[s_0, \dots, s_n] \colon X \to \P^n_A`}</MD>
        <p>is a closed embedding.</p>
      </Exercise>

      <Exercise num="16.6.B" title="easy — very ample implies base-point-free">
        <p>
          Show that a very ample invertible sheaf <M>{String.raw`\sL`}</M> on a proper{' '}
          <M>{String.raw`A`}</M>-scheme must be base-point-free.
        </p>
      </Exercise>

      <Exercise
        num="16.6.C"
        title="very ample ⊗ base-point-free is very ample, hence very ample ⊗ very ample is very ample"
      >
        <p>
          Suppose <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M> are invertible sheaves on a
          proper <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`\sL`}</M> is very ample over <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`\sM`}</M> is base-point-free, then{' '}
          <M>{String.raw`\sL \otimes \sM`}</M> is very ample. (Hint: <M>{String.raw`\sL`}</M> gives
          a closed embedding <M>{String.raw`X \into \P^m`}</M>, and <M>{String.raw`\sM`}</M> gives a
          morphism <M>{String.raw`X \to \P^n`}</M>. Show that the product map{' '}
          <M>{String.raw`X \to \P^m \times \P^n`}</M> is a closed embedding, using the{' '}
          <Ref to="/ch10#n10.1.19">Cancellation Theorem 10.1.19</Ref> for closed embeddings on{' '}
          <M>{String.raw`X \to \P^m \times \P^n \to \P^m`}</M>. Finally, consider the composition{' '}
          <M>{String.raw`X \into \P^m \times \P^n \into \P^{mn+m+n}`}</M>, where the last closed
          embedding is the Segre embedding.)
        </p>
      </Exercise>

      <Exercise num="16.6.D" title="very ample ⊠ very ample is very ample, cf. Example 16.4.8">
        <p>
          Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are proper{' '}
          <M>{String.raw`A`}</M>-schemes, and <M>{String.raw`\sL`}</M> (resp.{' '}
          <M>{String.raw`\sM`}</M>) is a very ample invertible sheaf on <M>{String.raw`X`}</M>{' '}
          (resp. <M>{String.raw`Y`}</M>). If{' '}
          <M>{String.raw`\pi_x \colon X \times_A Y \to X`}</M> and{' '}
          <M>{String.raw`\pi_Y \colon X \times_A Y \to Y`}</M> are the usual projections, show that{' '}
          <M>{String.raw`\pi_X^* \sL \otimes \pi_Y^* \sM`}</M> (also known as{' '}
          <M>{String.raw`\sL \boxtimes \sM`}</M>, see{' '}
          <Ref to="/ch16#n16.4.8">&sect;16.4.8</Ref>) is very ample on{' '}
          <M>{String.raw`X \times_A Y`}</M>.
        </p>
      </Exercise>

      <Definition num="16.6.1">
        <p>
          We say an invertible sheaf <M>{String.raw`\sL`}</M> on a proper{' '}
          <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M> is{' '}
          <strong><C id="ample-line-bundle">ample over <M>{String.raw`A`}</M></C></strong> or{' '}
          <strong><M>{String.raw`\pi`}</M>-ample</strong> (where{' '}
          <M>{String.raw`\pi \colon X \to \Spec A`}</M> is the structure morphism), or{' '}
          <strong>relatively ample</strong> if one of the following equivalent conditions holds.
        </p>
      </Definition>

      <Theorem num="16.6.2">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to \Spec A`}</M> is proper, and{' '}
            <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>. The following
            are equivalent.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1.5">
          <li>
            <em>
              (a) For some <M>{String.raw`N > 0`}</M>, <M>{String.raw`\sL^{\otimes N}`}</M> is very
              ample over <M>{String.raw`A`}</M>.
            </em>
          </li>
          <li>
            <em>
              (a&rsquo;) For all <M>{String.raw`n \gg 0`}</M>,{' '}
              <M>{String.raw`\sL^{\otimes n}`}</M> is very ample over <M>{String.raw`A`}</M>.
            </em>
          </li>
          <li>
            <em>
              (b) For all finite type quasicoherent sheaves <M>{String.raw`\sF`}</M>, there is an{' '}
              <M>{String.raw`n_0`}</M> such that for <M>{String.raw`n \geq n_0`}</M>,{' '}
              <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated.
            </em>
          </li>
          <li>
            <em>
              (c) As <M>{String.raw`f`}</M> runs over all the global sections of{' '}
              <M>{String.raw`\sL^{\otimes n}`}</M> (over all <M>{String.raw`n > 0`}</M>), the open
              subsets <M>{String.raw`X_f = \{p \in X : f(p) \neq 0\}`}</M> form a base for the
              topology of <M>{String.raw`X`}</M>.
            </em>
          </li>
          <li>
            <em>
              (c&rsquo;) As <M>{String.raw`f`}</M> runs over the global sections of{' '}
              <M>{String.raw`\sL^{\otimes n}`}</M> (<M>{String.raw`n > 0`}</M>), those open subsets{' '}
              <M>{String.raw`X_f`}</M> which are affine form a base for the topology of{' '}
              <M>{String.raw`X`}</M>.
            </em>
          </li>
        </ol>
      </Theorem>

      <p>
        (Variants of this Theorem 16.6.2 in the &ldquo;absolute&rdquo; and &ldquo;relative&rdquo;
        settings will be given in Theorems 16.6.6 and{' '}
        <Ref to="/ch17#n17.3.9">17.3.9</Ref> respectively.)
      </p>

      <p>
        Properties (a) and (a&rsquo;) relate to projective geometry, and property (b) relates to
        global generation (stalks). Properties (c) and (c&rsquo;) are somehow more topological, and
        while they may seem odd, they will provide the connection between (a)/(a&rsquo;) and (b).
        Note that (b), (c) and (c&rsquo;) make no reference to the structure morphism{' '}
        <M>{String.raw`\pi`}</M>. We will later (<Ref to="/ch18#n18.7.1">Theorem 18.7.1</Ref>) meet
        a cohomological criterion (due, unsurprisingly, to Serre). The Kodaira Embedding Theorem
        (see, for example, <Cite k="GH1" at="p. 181" />) also gives a criterion for ampleness in the
        complex category: if <M>{String.raw`X`}</M> is a compact complex{' '}
        <C id="manifold">manifold</C>, then an invertible sheaf <M>{String.raw`\sL`}</M> on{' '}
        <M>{String.raw`X`}</M> is ample if and only if it admits a Hermitian metric with positive
        curvature everywhere.
      </p>

      <Expand kind="widget" title="Ample versus very ample, on P¹">
        <p>
          The distinction is entirely about how much you have to twist before the sections do their
          job. On <M>{String.raw`\P^1`}</M> with <M>{String.raw`\sL = \sO(d)`}</M>, the complete
          linear series of <M>{String.raw`\sL^{\otimes n} = \sO(nd)`}</M> is base-point-free exactly
          when <M>{String.raw`nd \geq 0`}</M> and gives a closed embedding exactly when{' '}
          <M>{String.raw`nd \geq 1`}</M>. So <M>{String.raw`\sO(d)`}</M> is very ample for{' '}
          <M>{String.raw`d \geq 1`}</M> and ample for exactly the same <M>{String.raw`d`}</M>{' '}
          &mdash; but the point of condition (a) is that in general the two thresholds differ, and
          only ampleness is stable under all the operations you want.
        </p>
        <AmpleVeryAmpleWidget />
      </Expand>

      <p>
        The different flavor of these conditions gives some indication that ampleness is
        better-behaved than very ampleness in a number of ways. We mention without proof another
        property: if <M>{String.raw`\pi \colon X \to T`}</M> is a{' '}
        <C id="finite-presentation">finitely presented</C> proper morphism, and{' '}
        <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>, then those points
        on <M>{String.raw`T`}</M> where <M>{String.raw`\sL`}</M> is ample on the fiber form an open
        subset of <M>{String.raw`T`}</M>. Furthermore, on this open subset,{' '}
        <M>{String.raw`\sL`}</M> is relatively ample over the base. We won&rsquo;t use these facts
        (proved in <Cite k="Gr-EGA" at="IV₃.9.6.4" />), but they are good to know.
      </p>

      <p>
        Before getting to the proof of Theorem 16.6.2, we give some sample applications. We begin by
        noting that the fact that (a) implies (b) gives Serre&rsquo;s Theorem A (
        <Ref to="/ch15#n15.3.8">Theorem 15.3.8</Ref>).
      </p>

      <Exercise num="16.6.E" title="important">
        <p>
          Suppose <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M> are invertible sheaves on a
          proper <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`\sL`}</M> is ample. Show that{' '}
          <M>{String.raw`\sL^{\otimes n} \otimes \sM`}</M> is very ample for{' '}
          <M>{String.raw`n \gg 0`}</M>. (Hint: use both (a) and (b) of Theorem 16.6.2, and Exercise
          16.6.C.)
        </p>
      </Exercise>

      <Exercise num="16.6.F" title="important">
        <p>
          Show that every line bundle on a projective <M>{String.raw`A`}</M>-scheme{' '}
          <M>{String.raw`X`}</M> is the difference of two very ample line bundles. More precisely,
          for any invertible sheaf <M>{String.raw`\sL`}</M> on <M>{String.raw`X`}</M>, we can find
          two very ample invertible sheaves <M>{String.raw`\sM`}</M> and{' '}
          <M>{String.raw`\mathscr{N}`}</M> such that{' '}
          <M>{String.raw`\sL \iso \sM \otimes \mathscr{N}^\vee`}</M>. (Hint: use the previous
          Exercise.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Every line bundle is a difference of very ample ones">
        <p>
          Exercises 16.6.E and 16.6.F together say something surprisingly strong: on a projective
          scheme, the very ample line bundles generate the whole <C id="picard-group">Picard
          group</C> as a group of differences. On <M>{String.raw`\P^1`}</M> the bookkeeping is just
          integer arithmetic &mdash; every integer <M>{String.raw`d`}</M> is a difference of two
          positive ones &mdash; and the widget shows the same move being made for arbitrary{' '}
          <M>{String.raw`\sL`}</M>.
        </p>
        <AmplePowersWidget />
      </Expand>

      <Exercise num="16.6.G" title="important — used repeatedly">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a finite morphism of proper{' '}
          <M>{String.raw`A`}</M>-schemes, and <M>{String.raw`\sL`}</M> is an ample line bundle on{' '}
          <M>{String.raw`Y`}</M>. Show that <M>{String.raw`\pi^* \sL`}</M> is ample on{' '}
          <M>{String.raw`X`}</M>. Hint: use the criterion of Theorem 16.6.2(b). Suppose{' '}
          <M>{String.raw`\sF`}</M> is a finite type quasicoherent sheaf on{' '}
          <M>{String.raw`X`}</M>. We wish to show that{' '}
          <M>{String.raw`\sF \otimes (\pi^* \sL)^{\otimes n}`}</M> is globally generated for{' '}
          <M>{String.raw`n \gg 0`}</M>. Note that{' '}
          <M>{String.raw`(\pi_* \sF) \otimes \sL^{\otimes n}`}</M> is globally generated for{' '}
          <M>{String.raw`n \gg 0`}</M> by ampleness of <M>{String.raw`\sL`}</M> on{' '}
          <M>{String.raw`Y`}</M>, i.e., there exists a surjection
        </p>
        <MD>{String.raw`\sO_Y^{\oplus I} \onto (\pi_* \sF) \otimes \sL^{\otimes n} \, ,`}</MD>
        <p>
          where <M>{String.raw`I`}</M> is some index set. Show that
        </p>
        <MD>{String.raw`\sO_X^{\oplus I} \iso \pi^*(\sO_Y^{\oplus I}) \longrightarrow \pi^*(\pi_* \sF \otimes \sL^{\otimes n})`}</MD>
        <p>
          is surjective. Pullback <M>{String.raw`\pi^*`}</M> preserves tensor products (Theorem
          16.3.7(9)), so we have an isomorphism{' '}
          <M>{String.raw`\pi^*(\pi_* \sF \otimes \sL^{\otimes n}) \iso \pi^*(\pi_* \sF) \otimes (\pi^* \sL)^{\otimes n}`}</M>
          . Show (using only affineness of <M>{String.raw`\pi`}</M>) that{' '}
          <M>{String.raw`\pi^* \pi_* \sF \to \sF`}</M> is surjective. Connect these pieces together
          to describe a surjection
        </p>
        <MD>{String.raw`\sO_X^{\oplus I} \onto \sF \otimes (\pi^* \sL)^{\otimes n} \, .`}</MD>
        <p>
          (Remark for those who have read about ampleness in the absolute setting in{' '}
          <Ref to="/ch16#n16.6.5">&sect;16.6.5</Ref>: the argument applies in that situation, i.e.,
          with &ldquo;proper <M>{String.raw`A`}</M>-schemes&rdquo; changed to
          &ldquo;schemes&rdquo;, without change. The only additional thing to note is that ampleness
          of <M>{String.raw`\sL`}</M> on <M>{String.raw`Y`}</M> implies that{' '}
          <M>{String.raw`Y`}</M> is quasicompact from the definition, and separated from Theorem
          16.6.6(d). A relative version of this result appears in{' '}
          <Ref to="/ch17#n17.3.8">&sect;17.3.8</Ref>. It can be generalized even further, with
          &ldquo;<M>{String.raw`\pi`}</M> finite&rdquo; replaced by &ldquo;
          <M>{String.raw`\pi`}</M> <C id="quasiaffine">quasiaffine</C>&rdquo; &mdash; to be defined
          in{' '}
          <Ref to="/ch17#n17.3.11">&sect;17.3.11</Ref> &mdash; see{' '}
          <Cite k="Gr-EGA" at="II.5.1.12" />.)
        </p>
      </Exercise>

      <Exercise num="16.6.H" title="ample ⊗ ample is ample, ample ⊗ base-point-free is ample">
        <p>
          Suppose <M>{String.raw`\sL`}</M> and <M>{String.raw`\sM`}</M> are invertible sheaves on a
          proper <M>{String.raw`A`}</M>-scheme <M>{String.raw`X`}</M>, and{' '}
          <M>{String.raw`\sL`}</M> is ample. Show that if <M>{String.raw`\sM`}</M> is ample or
          base-point-free, then <M>{String.raw`\sL \otimes \sM`}</M> is ample.
        </p>
      </Exercise>

      <Exercise num="16.6.I" title="less important — ample ⊠ ample is ample">
        <p>
          Solve Exercise 16.6.D with &ldquo;very ample&rdquo; replaced by &ldquo;ample&rdquo;.
        </p>
      </Exercise>

      <p id="n16.6.3" className="scroll-mt-24">
        <RunIn>
          16.6.3. <em>
            Proof of Theorem 16.6.2 in the case <M>{String.raw`X`}</M> is Noetherian.
          </em>
        </RunIn>
        Noetherian hypotheses are used at only one point in the proof, and we explain how to remove
        them, and give a reference for the details.
      </p>

      <Proof>
        <p>Obviously, <em>(a&rsquo;) implies (a)</em>.</p>

        <p>
          Clearly <em>(c&rsquo;) implies (c)</em>. We now show that <em>(c) implies (c&rsquo;)</em>.
          Suppose we have a point <M>{String.raw`p`}</M> in an open subset <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`X`}</M>. We seek an <em>affine</em> <M>{String.raw`X_f`}</M> containing{' '}
          <M>{String.raw`p`}</M> and contained in <M>{String.raw`U`}</M>. By shrinking{' '}
          <M>{String.raw`U`}</M>, we may assume that <M>{String.raw`U`}</M> is affine. From (c),{' '}
          <M>{String.raw`U`}</M> contains some <M>{String.raw`X_f`}</M> containing{' '}
          <M>{String.raw`p`}</M>. But this <M>{String.raw`X_f`}</M> is affine, as it is the
          complement of the vanishing locus of a section of a line bundle on an affine scheme (
          <Ref to="/ch07#n7.3.F">Exercise 7.3.F</Ref>), so (c&rsquo;) holds. Note for future
          reference that the equivalence of (c) and (c&rsquo;) did not require the hypothesis of
          properness.
        </p>

        <p>
          We next show that <em>(a) implies (c)</em>. We embed <M>{String.raw`X`}</M> in projective
          space by some power of <M>{String.raw`\sL`}</M>. Given a closed subset{' '}
          <M>{String.raw`Z \subset X`}</M>, and a point <M>{String.raw`p`}</M> of the complement{' '}
          <M>{String.raw`X \setminus Z`}</M>, we seek a section of some{' '}
          <M>{String.raw`\sL^{\otimes N}`}</M> that vanishes on <M>{String.raw`Z`}</M> and not on{' '}
          <M>{String.raw`p`}</M>. The existence of such a section follows from the fact that{' '}
          <M>{String.raw`V(I(Z)) = Z`}</M> (<Ref to="/ch04#n4.5.H">Exercise 4.5.H(c)</Ref>): there
          is some element of <M>{String.raw`I(Z)`}</M> that does not vanish on{' '}
          <M>{String.raw`p`}</M>.
        </p>

        <p>
          We next show that <em>(b) implies (c)</em>. Suppose we have a point{' '}
          <M>{String.raw`p`}</M> in an open subset <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`X`}</M>. We seek a section of <M>{String.raw`\sL^{\otimes N}`}</M> that
          doesn&rsquo;t vanish at <M>{String.raw`p`}</M>, but vanishes on{' '}
          <M>{String.raw`X \setminus U`}</M>. Let <M>{String.raw`\sI`}</M> be the{' '}
          <C id="ideal-sheaf">sheaf of ideals</C> of functions vanishing on{' '}
          <M>{String.raw`X \setminus U`}</M> (the quasicoherent sheaf of ideals cutting out{' '}
          <M>{String.raw`X \setminus U`}</M>, with reduced structure). As{' '}
          <M>{String.raw`X`}</M> is Noetherian, <M>{String.raw`\sI`}</M> is finite type, so by (b),{' '}
          <M>{String.raw`\sI \otimes \sL^{\otimes N}`}</M> is generated by global sections for some{' '}
          <M>{String.raw`N`}</M>, so there is some section of it not vanishing at{' '}
          <M>{String.raw`p`}</M>. (<em>Noetherian note:</em> This is the only part of the argument
          where we use Noetherian hypotheses. They can be removed as follows. Show that for a
          quasicompact quasiseparated scheme, every ideal sheaf is generated by its finite type
          subideal sheaves. Indeed, any quasicoherent sheaf on a quasicompact quasiseparated scheme
          is the union of its finite type quasicoherent subsheaves, see{' '}
          <Cite k="Gr-EGA’" at="(6.9.9)" /> or <Cite k="GW" at="Cor. 10.50" />. One of these finite
          type ideal sheaves doesn&rsquo;t vanish at <M>{String.raw`p`}</M>; use this as{' '}
          <M>{String.raw`\sI`}</M> instead.)
        </p>

        <p>We now have to start working harder.</p>

        <p>
          We next show that <em>(c&rsquo;) implies (b)</em>. We wish to show that{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated for{' '}
          <M>{String.raw`n \gg 0`}</M>.
        </p>

        <p>
          We first show that (c&rsquo;) implies that for some <M>{String.raw`N > 0`}</M>,{' '}
          <M>{String.raw`\sL^{\otimes N}`}</M> is globally generated, as follows. For each closed
          point <M>{String.raw`p \in X`}</M>, there is some{' '}
          <M>{String.raw`f \in \Gamma(X, \sL^{\otimes N(p)})`}</M> not vanishing at{' '}
          <M>{String.raw`p`}</M>, so <M>{String.raw`p \in X_f`}</M>. (Don&rsquo;t forget that
          quasicompact schemes have closed points,{' '}
          <Ref to="/ch05#n5.1.E">Exercise 5.1.E</Ref>!) As <M>{String.raw`p`}</M> varies, these{' '}
          <M>{String.raw`X_f`}</M> cover all of <M>{String.raw`X`}</M>. Use quasicompactness of{' '}
          <M>{String.raw`X`}</M> to select a finite number of these <M>{String.raw`X_f`}</M> that
          cover <M>{String.raw`X`}</M>. To set notation, say these are{' '}
          <M>{String.raw`X_{f_1}, ..., X_{f_n}`}</M>, where{' '}
          <M>{String.raw`f_i \in \Gamma(X, \sL^{\otimes N_i})`}</M>. By replacing{' '}
          <M>{String.raw`f_i`}</M> with{' '}
          <M>{String.raw`f_i^{\otimes (\prod_j N_j)/N_i}`}</M>, we may assume that they are all
          sections of the <em>same</em> power <M>{String.raw`\sL^{\otimes N}`}</M> of{' '}
          <M>{String.raw`\sL`}</M> (<M>{String.raw`N = \prod_j N_j`}</M>). Then{' '}
          <M>{String.raw`\sL^{\otimes N}`}</M> is generated by these global sections.
        </p>

        <p>
          We next show that it suffices to show that for all finite type quasicoherent sheaves{' '}
          <M>{String.raw`\sF`}</M>, <M>{String.raw`\sF \otimes \sL^{\otimes mN}`}</M> is globally
          generated for <M>{String.raw`m \gg 0`}</M>. For if we knew this, we could apply it to{' '}
          <M>{String.raw`\sF`}</M>, <M>{String.raw`\sF \otimes \sL`}</M>, ...,{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes (N-1)}`}</M> (a finite number of times), and the
          result would follow. For this reason, we can replace <M>{String.raw`\sL`}</M> by{' '}
          <M>{String.raw`\sL^{\otimes N}`}</M>. In other words, to show that (c&rsquo;) implies (b),
          we may also assume the additional hypothesis that <M>{String.raw`\sL`}</M> is globally
          generated.
        </p>

        <p>
          For each closed point <M>{String.raw`p`}</M>, choose an affine open neighborhood of the
          form <M>{String.raw`X_f`}</M>, using (c&rsquo;). Then{' '}
          <M>{String.raw`\sF|_{X_f}`}</M> is generated by a finite number of global sections (
          <Ref to="/ch15#n15.3.A">Easy Exercise 15.3.A</Ref> &mdash; a finite type quasicoherent
          sheaf on <M>{String.raw`\Spec A`}</M> corresponds to a finitely generated{' '}
          <M>{String.raw`A`}</M>-module). By <Ref to="/ch13#n13.3.H">Exercise 13.3.H</Ref>, each of
          these generators can be expressed as a quotient of a section (over{' '}
          <M>{String.raw`X`}</M>) of <M>{String.raw`\sF \otimes \sL^{\otimes M(p)}`}</M> by{' '}
          <M>{String.raw`f^{M(p)}`}</M>. (Note: we can take a single{' '}
          <M>{String.raw`M(p)`}</M> for each <M>{String.raw`p`}</M>.) Then{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes M(p)}`}</M> is globally generated at{' '}
          <M>{String.raw`p`}</M> by a finite number of global sections. By{' '}
          <Ref to="/ch15#n15.3.C">Exercise 15.3.C(b)</Ref>,{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes M(p)}`}</M> is globally generated at all points in
          some open neighborhood <M>{String.raw`U_p`}</M> of <M>{String.raw`p`}</M>. As{' '}
          <M>{String.raw`\sL`}</M> is also globally generated, this implies that{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes M'}`}</M> is globally generated at all points of{' '}
          <M>{String.raw`U_p`}</M> for <M>{String.raw`M' \geq M(p)`}</M> (cf.{' '}
          <Ref to="/ch15#n15.3.B">Easy Exercise 15.3.B</Ref>). From quasicompactness of{' '}
          <M>{String.raw`X`}</M>, a finite number of these <M>{String.raw`U_p`}</M> cover{' '}
          <M>{String.raw`X`}</M>, so we are done (by taking the maximum of these{' '}
          <M>{String.raw`M(p)`}</M>).
        </p>

        <p>
          Our penultimate step is to show that <em>(c&rsquo;) implies (a)</em>. Our goal is to
          assume (c&rsquo;), and to find sections of some <M>{String.raw`\sL^{\otimes N}`}</M> that
          embeds <M>{String.raw`X`}</M> into projective space. Choose a cover of (quasicompact){' '}
          <M>{String.raw`X`}</M> by <M>{String.raw`n`}</M> affine open subsets{' '}
          <M>{String.raw`X_{a_1}, ..., X_{a_n}`}</M>, where <M>{String.raw`a_1, ..., a_n`}</M> are
          all sections of powers of <M>{String.raw`\sL`}</M>. By replacing each section with a
          suitable power, we may assume that they are all sections of the <em>same</em> power of{' '}
          <M>{String.raw`\sL`}</M>, say <M>{String.raw`\sL^{\otimes N}`}</M>. Say{' '}
          <M>{String.raw`X_{a_i} = \Spec A_i`}</M>, where (using that <M>{String.raw`\pi`}</M> is
          finite type) <M>{String.raw`A_i = \Spec A[a_{i1}, \dots, a_{ij_i}]/I_i`}</M>. By Exercise
          13.3.H, each <M>{String.raw`a_{ij}`}</M> is of the form{' '}
          <M>{String.raw`s_{ij}/a_i^{m_{ij}}`}</M>, where{' '}
          <M>{String.raw`s_{ij} \in \Gamma(X, \sL^{\otimes N m_{ij}})`}</M> (for some{' '}
          <M>{String.raw`m_{ij}`}</M>). Let <M>{String.raw`m = \max_{i,j} m_{ij}`}</M>. Then for
          each <M>{String.raw`i, j`}</M>,{' '}
          <M>{String.raw`a_{ij} = (s_{ij}a_i^{m-m_{ij}})/a_i^m`}</M>. For convenience, let{' '}
          <M>{String.raw`b_i = a_i^m`}</M>, and{' '}
          <M>{String.raw`b_{ij} = s_{ij}a_i^{m-m_{ij}}`}</M>; these are all global sections of{' '}
          <M>{String.raw`\sL^{\otimes mN}`}</M>. Now consider the linear series generated by the{' '}
          <M>{String.raw`b_i`}</M> and <M>{String.raw`b_{ij}`}</M>. As the{' '}
          <M>{String.raw`D(b_i) = X_{a_i}`}</M> cover <M>{String.raw`X`}</M>, this linear series is
          base-point-free, and hence (by Exercise 15.3.F) gives a morphism to{' '}
          <M>{String.raw`\P^Q`}</M> (where{' '}
          <M>{String.raw`Q = \#b_i + \#b_{ij} - 1`}</M>). Let{' '}
          <M>{String.raw`x_1, ..., x_n, ..., x_{ij}, ...`}</M> be the projective coordinates on{' '}
          <M>{String.raw`\P^Q`}</M>, so <M>{String.raw`f^* x_i = b_i`}</M>, and{' '}
          <M>{String.raw`f^* x_{ij} = b_{ij}`}</M>. Then the morphism of affine schemes{' '}
          <M>{String.raw`X_{a_i} \to D(x_i)`}</M> is a closed embedding, as the associated maps of
          rings is a surjection (the generator <M>{String.raw`a_{ij}`}</M> of{' '}
          <M>{String.raw`A_i`}</M> is the image of <M>{String.raw`x_{ij}/x_i`}</M>).
        </p>

        <p>
          At this point, we note for future reference that we have shown the following. If{' '}
          <M>{String.raw`X \to \Spec A`}</M> is finite type, and <M>{String.raw`\sL`}</M> satisfies
          (c)=(c&rsquo;), then <M>{String.raw`X`}</M> is an open embedding into a projective{' '}
          <M>{String.raw`A`}</M>-scheme. (We did not use separatedness.) We conclude our proof that
          (c&rsquo;) implies (a) by using properness to show that the image of this open embedding
          into a projective <M>{String.raw`A`}</M>-scheme is in fact closed, so{' '}
          <M>{String.raw`X`}</M> is a projective <M>{String.raw`A`}</M>-scheme.
        </p>

        <p>
          Finally, we note that <em>(a) and (b) together imply (a&rsquo;)</em>: if{' '}
          <M>{String.raw`\sL^{\otimes N}`}</M> is very ample (from (a)), and{' '}
          <M>{String.raw`\sL^{\otimes n}`}</M> is base-point-free for{' '}
          <M>{String.raw`n \geq n_0`}</M> (from (b)), then{' '}
          <M>{String.raw`\sL^{\otimes n}`}</M> is very ample for{' '}
          <M>{String.raw`n \geq n_0 + N`}</M> by Exercise 16.6.C.
        </p>
      </Proof>

      <Expand kind="widget" title="Condition (c): the sets X_f really do form a base">
        <p>
          Condition (c) looks like the odd one out, but it is the hinge of the whole proof: it is
          the only one of the five that talks purely about the topology, and it is what lets the
          projective-geometric statements (a), (a&rsquo;) and the sheaf-theoretic statement (b) talk
          to each other. On <M>{String.raw`\P^1`}</M> you can check it by hand: to isolate a
          neighborhood avoiding a chosen finite set of points, take{' '}
          <M>{String.raw`f`}</M> to be the product of the corresponding linear forms, a section of{' '}
          <M>{String.raw`\sO(n)`}</M> for <M>{String.raw`n`}</M> the number of points.
        </p>
        <AmpleBaseTopologyWidget />
      </Expand>

      <p id="n16.6.4" className="scroll-mt-24">
        <RunIn>16.6.4. <Stars n={2} /><em>Semiample line bundles.</em></RunIn>
        Just as an invertible sheaf is ample if some tensor power of it is very ample, an invertible
        sheaf <M>{String.raw`\sL`}</M> is said to be <strong>semiample</strong> if some tensor power
        of it is base-point-free. (Translation: <M>{String.raw`\sL`}</M> is ample if some power
        gives a closed embedding into projective space, and <M>{String.raw`\sL`}</M> is semiample if
        some power gives just a <em>morphism</em> to projective space.) We won&rsquo;t use this
        notion.
      </p>

      <p id="n16.6.5" className="scroll-mt-24">
        <RunIn>16.6.5. <Stars n={1} />Ampleness in the absolute setting.</RunIn>
        (We will not use this section in any serious way later.) Note that global generation is
        already an absolute notion, i.e., is defined for a quasicoherent sheaf on a scheme, with no
        reference to any morphism. An examination of the proof of Theorem 16.6.2 shows that
        ampleness may similarly be interpreted in an absolute setting. We make this precise. Suppose{' '}
        <M>{String.raw`\sL`}</M> is an invertible sheaf on a <em>quasicompact</em> scheme{' '}
        <M>{String.raw`X`}</M>. We say that <M>{String.raw`\sL`}</M> is <strong>ample</strong> if as{' '}
        <M>{String.raw`f`}</M> runs over the sections of <M>{String.raw`\sL^{\otimes n}`}</M> (
        <M>{String.raw`n > 0`}</M>), the open subsets{' '}
        <M>{String.raw`X_f = \{p \in X : f(p) \neq 0\}`}</M> form a base for the topology of{' '}
        <M>{String.raw`X`}</M>. (We emphasize that quasicompactness in <M>{String.raw`X`}</M> is
        part of the condition of ampleness of <M>{String.raw`\sL`}</M>.) For example, (i) if{' '}
        <M>{String.raw`X`}</M> is an affine scheme, every invertible sheaf is ample, and (ii) if{' '}
        <M>{String.raw`X`}</M> is a projective <M>{String.raw`A`}</M>-scheme,{' '}
        <M>{String.raw`\sO(1)`}</M> is ample.
      </p>

      <Exercise num="16.6.J" title="easy — properties of absolute ampleness">
        <p>
          (a) Fix a positive integer <M>{String.raw`n`}</M>. Show that <M>{String.raw`\sL`}</M> is
          ample if and only if <M>{String.raw`\sL^{\otimes n}`}</M> is ample.
        </p>
        <p>
          (b) Show that if <M>{String.raw`Z \into X`}</M> is a closed embedding, and{' '}
          <M>{String.raw`\sL`}</M> is ample on <M>{String.raw`X`}</M>, then{' '}
          <M>{String.raw`\sL|_Z`}</M> is ample on <M>{String.raw`Z`}</M>.
        </p>
      </Exercise>

      <p>
        The following result will give you some sense of how ampleness behaves. We will not use it,
        and hence omit the proof (which is given in <Cite k="Stacks" at="tag 01Q3" />). However,
        many parts of the proof are identical to (or generalize) the corresponding arguments in
        Theorem 16.6.2. The labeling of the statements parallels the labelling of the statements in
        Theorem 16.6.2.
      </p>

      <Theorem num="16.6.6" title="cf. Theorem 16.6.2">
        <p>
          <em>
            Suppose <M>{String.raw`\sL`}</M> is an invertible sheaf on a quasicompact scheme{' '}
            <M>{String.raw`X`}</M>. The following are equivalent.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1.5">
          <li>
            <em>
              (b) <M>{String.raw`X`}</M> is quasiseparated, and for every finite type quasicoherent
              sheaf <M>{String.raw`\sF`}</M>, there is an <M>{String.raw`n_0`}</M> such that for{' '}
              <M>{String.raw`n \geq n_0`}</M>,{' '}
              <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated.
            </em>
          </li>
          <li>
            <em>
              (c) As <M>{String.raw`f`}</M> runs over the global sections of{' '}
              <M>{String.raw`\sL^{\otimes n}`}</M> (<M>{String.raw`n > 0`}</M>), the open subsets{' '}
              <M>{String.raw`X_f = \{p \in X : f(p) \neq 0\}`}</M> form a base for the topology of{' '}
              <M>{String.raw`X`}</M> (i.e., <M>{String.raw`\sL`}</M> is ample).
            </em>
          </li>
          <li>
            <em>
              (c&rsquo;) As <M>{String.raw`f`}</M> runs over the global sections of{' '}
              <M>{String.raw`\sL^{\otimes n}`}</M> (<M>{String.raw`n > 0`}</M>), those open subsets{' '}
              <M>{String.raw`X_f`}</M> which are affine form a base for the topology of{' '}
              <M>{String.raw`X`}</M>.
            </em>
          </li>
          <li>
            <em>
              (d) Let <M>{String.raw`S_\bullet`}</M> be the graded ring{' '}
              <M>{String.raw`\oplus_{n \geq 0} \Gamma(X, \sL^{\otimes n})`}</M>. Then the open sets{' '}
              <M>{String.raw`X_f`}</M> (with <M>{String.raw`f \in S_+`}</M> homogeneous of positive
              degree) cover <M>{String.raw`X`}</M>, and the associated map{' '}
              <M>{String.raw`X \to \Proj S_\bullet`}</M> is an open embedding. (Warning:{' '}
              <M>{String.raw`S_\bullet`}</M> need not be finitely generated, and{' '}
              <M>{String.raw`\Proj S_\bullet`}</M> is not necessarily finite type.)
            </em>
          </li>
        </ol>
      </Theorem>

      <p>
        Part (d) implies that <M>{String.raw`X`}</M> is separated (and thus quasiseparated).
      </p>

      <p id="n16.6.7" className="scroll-mt-24">
        <RunIn>
          16.6.7. <Stars n={1} />Transporting global generation, base-point-freeness, and ampleness
          to the relative situation.
        </RunIn>
      </p>

      <p>
        These notions can be &ldquo;relativized&rdquo;. We could do this right now, but we wait
        until <Ref to="/ch17#n17.3.7">&sect;17.3.7</Ref>, when we will have defined the notion of a
        projective morphism, and thus a &ldquo;relatively very ample&rdquo; line bundle.
      </p>
    </Section>
  )
}
