import { Section, M, MD, EqTag, C, Expand, Fig, Env, Definition, Proposition, Theorem, Proof, Exercise, RunIn } from '@/ui'
import {
  TensorExactnessWidget, StalkLocalFlatnessWidget, AssociatedPointsWidget,
  NotFlatGalleryWidget, CartierPullbackWidget,
} from './widgets'

export default function S24_2() {
  return (
    <Section num="24.2" title="Easier facts">
      <p>
        Many facts about flatness are easy or immediate, although a number are tricky. As always, I
        will try to make clear which is which, to help you remember the easy facts and the key ideas
        of proofs of the harder facts. We will pick the low-hanging fruit first.
      </p>

      <p>
        We recall the definition of a <C id="flat-module">flat <M>{String.raw`A`}</M>-module</C>{' '}
        (§1.6.11). If <M>{String.raw`M \in \mathrm{Mod}_A`}</M>,{' '}
        <M>{String.raw`M \otimes_A \cdot`}</M> is always right-exact (Exercise 1.3.H). We say that{' '}
        <M>{String.raw`M`}</M> is a <strong>flat <M>{String.raw`A`}</M>-module</strong> (or{' '}
        <strong>flat over <M>{String.raw`A`}</M></strong> or{' '}
        <strong><M>{String.raw`A`}</M>-flat</strong>) if <M>{String.raw`M \otimes_A \cdot`}</M> is an{' '}
        <C id="exact-functor">exact functor</C>. We say that a{' '}
        <C id="ring-homomorphism">ring morphism</C> <M>{String.raw`B \to A`}</M> is{' '}
        <strong>flat</strong> if <M>{String.raw`A`}</M> is flat as a{' '}
        <M>{String.raw`B`}</M>-<C id="module">module</C>. (In particular, the{' '}
        <C id="algebra-over-a-ring">algebra</C> structure of <M>{String.raw`A`}</M> is irrelevant.)
      </p>

      <p id="n24.2.1" className="scroll-mt-24">
        <RunIn>24.2.1. Two key examples.</RunIn>
      </p>
      <p>
        (i) <C id="free-module">Free <M>{String.raw`A`}</M>-modules</C> (even of infinite rank) are
        clearly flat. More generally, <C id="projective-module">projective modules</C> are flat
        (Exercise 23.2.B).
      </p>
      <p>
        (ii) <C id="localization">Localizations</C> are flat: Suppose <M>{String.raw`S`}</M> is a{' '}
        <C id="multiplicative-set">multiplicative subset</C> of <M>{String.raw`B`}</M>. Then{' '}
        <M>{String.raw`B \to S^{-1}B`}</M> is a flat ring morphism because localization is exact
        (Exercise 1.6.F(a)).
      </p>

      <Exercise num="24.2.A" title="easy exercise: first examples">
        <p>(a) (trick question) Classify flat modules over a <C id="field">field</C> <M>{String.raw`k`}</M>.</p>
        <p>
          (b) Show that <M>{String.raw`A[x_1, \dots, x_n]`}</M> is a flat{' '}
          <M>{String.raw`A`}</M>-module.
        </p>
        <p>
          (c) Show that the ring morphism <M>{String.raw`\Q[x] \to \Q[y]`}</M>, with{' '}
          <M>{String.raw`x \mapsto y^2`}</M>, is flat. (This will help us understand Example 9.3.3
          better, see §24.4.12.)
        </p>
      </Exercise>

      <p>We make some quick but important observations.</p>

      <Env kind="observation" num="24.2.2" title="important">
        <p>
          If <M>{String.raw`x`}</M> is a{' '}
          <C id="zerodivisor">non-zerodivisor</C> of <M>{String.raw`A`}</M>, and{' '}
          <M>{String.raw`M`}</M> is a flat <M>{String.raw`A`}</M>-module, then
        </p>
        <MD>{String.raw`M \xrightarrow{\ \times x\ } M`}</MD>
        <p>
          is injective. (Reason: apply the exact functor <M>{String.raw`M \otimes_A`}</M> to the
          exact sequence <M>{String.raw`0 \to A \xrightarrow{\ \times x\ } A`}</M>.) In particular,
          flat modules are <C id="torsion-free-module">torsion-free</C>. (Torsion-freeness was
          defined in §13.5.5.) This observation gives an easy way of recognizing when a module is not
          flat. We will use it many times.
        </p>
      </Env>

      <Expand kind="widget" title="The cheapest non-flatness test there is">
        <p>
          Tensoring the injection <M>{String.raw`0 \to A \xrightarrow{\times x} A`}</M> with{' '}
          <M>{String.raw`M`}</M> just produces multiplication by <M>{String.raw`x`}</M> on{' '}
          <M>{String.raw`M`}</M>. So a single torsion element is a proof of non-flatness. Try each
          module and see which ones survive.
        </p>
        <TensorExactnessWidget />
      </Expand>

      <Exercise num="24.2.B" title="exercise: another example">
        <p>
          Show that a <C id="finitely-generated-module">finitely generated module</C> over a discrete
          valuation ring is flat if and only if it is torsion-free if and only if it is free. Hint:
          Remark 12.5.14 classifies finitely generated modules over a discrete valuation ring.
          (Exercise 24.4.B sheds more light on flatness over a discrete valuation ring. Proposition
          13.7.3 is also related.)
        </p>
      </Exercise>

      <Exercise num="24.2.C" title="flatness is preserved by change of base ring">
        <p>
          Show that if <M>{String.raw`M`}</M> is a flat <M>{String.raw`B`}</M>-module,{' '}
          <M>{String.raw`B \to A`}</M> is a <C id="homomorphism">homomorphism</C>, then{' '}
          <M>{String.raw`M \otimes_B A`}</M> is a flat <M>{String.raw`A`}</M>-module.
        </p>
      </Exercise>

      <Exercise num="24.2.D" title="transitivity of flatness">
        <p>
          Show that if <M>{String.raw`A`}</M> is a flat <M>{String.raw`B`}</M>-algebra, and{' '}
          <M>{String.raw`M`}</M> is <M>{String.raw`A`}</M>-flat, then <M>{String.raw`M`}</M> is also{' '}
          <M>{String.raw`B`}</M>-flat.
        </p>
      </Exercise>

      <Proposition num="24.2.3" title="flatness is a stalk/prime-local property">
        <p>
          <em>
            An <M>{String.raw`A`}</M>-module <M>{String.raw`M`}</M> is flat if and only if{' '}
            <M>{String.raw`M_{\fp}`}</M> is a flat <M>{String.raw`A_{\fp}`}</M>-module for all{' '}
            <C id="prime-ideal">prime ideals</C> <M>{String.raw`\fp`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          Suppose first that <M>{String.raw`M`}</M> is a flat <M>{String.raw`A`}</M>-module. Given
          any exact sequence of <M>{String.raw`A_{\fp}`}</M>-modules
        </p>
        <EqTag tag="24.2.3.1">{String.raw`0 \to N' \to N \to N'' \to 0,`}</EqTag>
        <MD>{String.raw`0 \to M \otimes_A N' \to M \otimes_A N \to M \otimes_A N'' \to 0`}</MD>
        <p>
          is exact too. But <M>{String.raw`M \otimes_A N`}</M> is canonically isomorphic to{' '}
          <M>{String.raw`M_{\fp} \otimes_{A_{\fp}} N`}</M> (do you see why?), so{' '}
          <M>{String.raw`M_{\fp}`}</M> is a flat <M>{String.raw`A_{\fp}`}</M>-module.
        </p>
        <p>
          Suppose next that <M>{String.raw`M_{\fp}`}</M> is a flat{' '}
          <M>{String.raw`A_{\fp}`}</M>-module for all <M>{String.raw`\fp`}</M>. Given any{' '}
          <C id="short-exact-sequence">short exact sequence</C> (24.2.3.1), tensoring with{' '}
          <M>{String.raw`M`}</M> yields
        </p>
        <EqTag tag="24.2.3.2">{String.raw`0 \to K \to M \otimes_A N' \to M \otimes_A N \to M \otimes_A N'' \to 0`}</EqTag>
        <p>
          (using right-exactness of <M>{String.raw`\otimes`}</M>, Exercise 1.3.H) where{' '}
          <M>{String.raw`K`}</M> is the <C id="kernel">kernel</C> of{' '}
          <M>{String.raw`M \otimes_A N' \to M \otimes_A N`}</M>. We wish to show that{' '}
          <M>{String.raw`K = 0`}</M>. It suffices to show that <M>{String.raw`K_{\fp} = 0`}</M> for
          every prime <M>{String.raw`\fp \subset A`}</M> (see the comment after Exercise 4.3.F). Given
          any <M>{String.raw`\fp`}</M>, localizing (24.2.3.1) at <M>{String.raw`\fp`}</M> and
          tensoring with the exact <M>{String.raw`A_{\fp}`}</M>-module{' '}
          <M>{String.raw`M_{\fp}`}</M> yields
        </p>
        <EqTag tag="24.2.3.3">{String.raw`0 \to M_{\fp} \otimes_{A_{\fp}} N'_{\fp} \to M_{\fp} \otimes_{A_{\fp}} N_{\fp} \to M_{\fp} \otimes_{A_{\fp}} N''_{\fp} \to 0.`}</EqTag>
        <p>
          But localizing (24.2.3.2) at <M>{String.raw`\fp`}</M> and using the isomorphisms{' '}
          <M>{String.raw`M_{\fp} \otimes_{A_{\fp}} N_{\fp} \iso (M \otimes_A N)_{\fp}`}</M>, we
          obtain the exact sequence
        </p>
        <MD>{String.raw`0 \to K_{\fp} \to M_{\fp} \otimes_{A_{\fp}} N'_{\fp} \to M_{\fp} \otimes_{A_{\fp}} N_{\fp} \to M_{\fp} \otimes_{A_{\fp}} N''_{\fp} \to 0,`}</MD>
        <p>
          which is the same as the exact sequence (24.2.3.3) except for the{' '}
          <M>{String.raw`K_{\fp}`}</M>. Hence <M>{String.raw`K_{\fp} = 0`}</M> as desired.
        </p>
      </Proof>

      <Expand kind="widget" title="Non-flatness always shows up at one prime">
        <p>
          Because flatness may be checked prime by prime, the “non-flat locus” is a subset of{' '}
          <M>{String.raw`\Spec A`}</M> you can point at. Watch how it behaves as you change the
          module.
        </p>
        <StalkLocalFlatnessWidget />
      </Expand>

      <p id="n24.2.4" className="scroll-mt-24">
        <RunIn>24.2.4. Flatness for schemes.</RunIn>
      </p>
      <p>
        Motivated by Proposition 24.2.3, the extension of the notion of flatness to schemes is
        straightforward.
      </p>

      <Definition num="24.2.5" title="flat quasicoherent sheaves">
        <p>
          We say that a quasicoherent sheaf <M>{String.raw`\sF`}</M> on a scheme{' '}
          <M>{String.raw`X`}</M> is <strong>flat at <M>{String.raw`p \in X`}</M></strong> if{' '}
          <M>{String.raw`\sF_p`}</M> is a flat <M>{String.raw`\sO_{X,p}`}</M>-module. We say that a
          quasicoherent sheaf <M>{String.raw`\sF`}</M> on a scheme <M>{String.raw`X`}</M> is{' '}
          <strong>flat</strong> (over <M>{String.raw`X`}</M>) if it is flat at all{' '}
          <M>{String.raw`p \in X`}</M>. In light of Proposition 24.2.3, we can check this notion on an{' '}
          <C id="affine-open">affine open cover</C> of <M>{String.raw`X`}</M>.
        </p>
      </Definition>

      <Definition num="24.2.6" title="flat morphism">
        <p>
          Similarly, we say that a morphism of schemes{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is <strong>flat at{' '}
          <M>{String.raw`p \in X`}</M></strong> if <M>{String.raw`\sO_{X,p}`}</M> is a flat{' '}
          <M>{String.raw`\sO_{Y, \pi(p)}`}</M>-module. We say that a morphism of schemes{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> is <strong>flat</strong> if it is flat at all{' '}
          <M>{String.raw`p \in X`}</M>. We can check flatness locally on the source and target.
        </p>
      </Definition>

      <p>We can combine these two definitions into a single fancy definition.</p>

      <Definition num="24.2.7" title="flat quasicoherent sheaf over a base">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of schemes, and{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>. We say that{' '}
          <M>{String.raw`\sF`}</M> is <strong>flat</strong> (over <M>{String.raw`Y`}</M>) at{' '}
          <M>{String.raw`p \in X`}</M> if <M>{String.raw`\sF_p`}</M> is a flat{' '}
          <M>{String.raw`\sO_{Y, \pi(p)}`}</M>-module. We say that <M>{String.raw`\sF`}</M> is{' '}
          <strong>flat</strong> (over <M>{String.raw`Y`}</M>) if it is flat at all{' '}
          <M>{String.raw`p \in X`}</M>.
        </p>
      </Definition>

      <p>
        Definitions 24.2.5 and 24.2.6 correspond to the cases <M>{String.raw`X = Y`}</M> and{' '}
        <M>{String.raw`\sF = \sO_X`}</M> respectively. (Definition 24.2.7 applies without change to
        the category of <C id="ringed-space">ringed spaces</C>, but we won’t use this.)
      </p>

      <Exercise num="24.2.E" title="easy exercise: reality check">
        <p>Show that <C id="open-embedding">open embeddings</C> are flat.</p>
      </Exercise>

      <p>Our results about flatness over rings above carry over easily to schemes.</p>

      <Exercise num="24.2.F">
        <p>
          Show that a map of rings <M>{String.raw`B \to A`}</M> is flat if and only if the
          corresponding morphism of schemes{' '}
          <M>{String.raw`\Spec A \to \Spec B`}</M> is flat. More generally, if{' '}
          <M>{String.raw`B \to A`}</M> is a map of rings, and <M>{String.raw`M`}</M> is an{' '}
          <M>{String.raw`A`}</M>-module, show that <M>{String.raw`M`}</M> is{' '}
          <M>{String.raw`B`}</M>-flat if and only if <M>{String.raw`\widetilde{M}`}</M> is flat over{' '}
          <M>{String.raw`\Spec B`}</M>. (Be careful: this requires more than merely invoking
          Proposition 24.2.3.)
        </p>
      </Exercise>

      <p>
        Thus if <M>{String.raw`\pi \colon X \to Y`}</M> is an{' '}
        <C id="affine-morphism">affine morphism</C>, and <M>{String.raw`\sF`}</M> is a quasicoherent
        sheaf on <M>{String.raw`X`}</M>, then <M>{String.raw`\sF`}</M> is flat over{' '}
        <M>{String.raw`Y`}</M> if and only if <M>{String.raw`\pi_* \sF`}</M> is flat over{' '}
        <M>{String.raw`Y`}</M>.
      </p>

      <Exercise num="24.2.G" title="easy exercise: examples and reality checks">
        <p>
          (a) If <M>{String.raw`X`}</M> is a scheme, and <M>{String.raw`p \in X`}</M>, show that the
          natural morphism <M>{String.raw`\Spec \sO_{X,p} \to X`}</M> is flat. (Hint: localization is
          flat, §24.2.1.)
        </p>
        <p>
          (b) Show that <M>{String.raw`\A^n_A \to \Spec A`}</M> is flat.
        </p>
        <p>
          (c) If <M>{String.raw`\sF`}</M> is a <C id="locally-free-sheaf">locally free sheaf</C> on a
          scheme <M>{String.raw`X`}</M>, show that{' '}
          <M>{String.raw`\P \sF \to X`}</M> (Definition 17.2.3) is flat.
        </p>
        <p>
          (d) Show that <M>{String.raw`\Spec k \to \Spec k[t]/(t^2)`}</M> is not flat. (Draw a picture
          to try to see what is not “nice” about this morphism. Some more insight about flatness of
          the dual numbers will be given in the criterion of Exercise 24.4.D.)
        </p>
      </Exercise>

      <Exercise num="24.2.H" title="transitivity of flatness">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> and <M>{String.raw`\sF`}</M> is a
          quasicoherent sheaf on <M>{String.raw`X`}</M>, flat over <M>{String.raw`Y`}</M>. Suppose
          also that <M>{String.raw`\psi \colon Y \to Z`}</M> is a flat morphism. Show that{' '}
          <M>{String.raw`\sF`}</M> is flat over <M>{String.raw`Z`}</M>.
        </p>
      </Exercise>

      <Exercise num="24.2.I" title="flatness is preserved by base change">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism, and{' '}
          <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on <M>{String.raw`X`}</M>, flat over{' '}
          <M>{String.raw`Y`}</M>. If <M>{String.raw`\rho \colon Y' \to Y`}</M> is any morphism, and{' '}
          <M>{String.raw`\rho' \colon X \times_Y Y' \to X`}</M> is the induced morphism, show that{' '}
          <M>{String.raw`(\rho')^* \sF`}</M> is flat over <M>{String.raw`Y'`}</M>.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
(\rho')^* \sF & & \sF \\[2pt]
X \times_Y Y' & \xrightarrow{\ \rho'\ } & X \\
\big\downarrow & & \big\downarrow {\scriptstyle \pi} \\
Y' & \xrightarrow{\ \rho\ } & Y
\end{array}`}</MD>
      </Exercise>

      <p>
        In particular, using Exercise 24.2.A(a), if <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y'`}</M> are <M>{String.raw`k`}</M>-schemes, and <M>{String.raw`\sF`}</M> is
        any quasicoherent sheaf on <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`(\rho')^* \sF`}</M> is flat over <M>{String.raw`Y'`}</M>. For example,{' '}
        <M>{String.raw`X \times_k Y'`}</M> is always flat over <M>{String.raw`Y'`}</M> — “products
        over a field are flat over their factors”. (Feel free to immediately generalize this further;
        for example, <M>{String.raw`\sF`}</M> can be a quasicoherent sheaf on a scheme{' '}
        <M>{String.raw`Z`}</M> over <M>{String.raw`X`}</M>, flat over <M>{String.raw`Y`}</M>.)
      </p>

      <p>
        The following exercise is very useful for visualizing flatness and non-flatness (see for
        example Figure 24.2).
      </p>

      <Exercise num="24.2.J" title="flat maps send associated points to associated points">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a flat morphism of{' '}
          <C id="locally-noetherian-scheme">locally Noetherian schemes</C>. Show that any{' '}
          <C id="associated-point">associated point</C> of <M>{String.raw`X`}</M> must map to an
          associated point of <M>{String.raw`Y`}</M>. (Feel free to immediately generalize this to a{' '}
          <C id="coherent-sheaf">coherent sheaf</C> <M>{String.raw`\sF`}</M> on{' '}
          <M>{String.raw`X`}</M>, flat over <M>{String.raw`Y`}</M>, without <M>{String.raw`\pi`}</M>{' '}
          itself needing to be flat.) Hint: suppose{' '}
          <M>{String.raw`\pi^{\sharp} \colon (B, \fn) \to (A, \fm)`}</M> is a local morphism of{' '}
          <C id="noetherian-local-ring">Noetherian local rings</C> (i.e.,{' '}
          <M>{String.raw`\pi^{\sharp}(\fn) \subset \fm`}</M>, §6.3.1). Suppose{' '}
          <M>{String.raw`\fn`}</M> is not an associated prime of <M>{String.raw`B`}</M>. Show that
          there is an element <M>{String.raw`f \in \fn`}</M> not in any associated prime of{' '}
          <M>{String.raw`B`}</M> (perhaps using prime avoidance, Proposition 11.2.13), and hence is a
          non-zerodivisor. Show that <M>{String.raw`\pi^{\sharp} f \in \fm`}</M> is a non-zerodivisor
          of <M>{String.raw`A`}</M> using Observation 24.2.2, and thus show that{' '}
          <M>{String.raw`\fm`}</M> is not an associated prime of <M>{String.raw`A`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Follow an embedded point through the morphism">
        <p>
          This is the criterion that makes non-flatness <em>visible</em>: find an associated point
          upstairs sitting over a non-associated point downstairs, and you are done.
        </p>
        <AssociatedPointsWidget />
      </Expand>

      <Exercise num="24.2.K">
        <p>
          Use Exercise 24.2.J to show that the following morphisms are not flat (see Figure 24.2):
        </p>
        <p>(a) <M>{String.raw`\Spec k[x, y]/(xy) \to \Spec k[x]`}</M>,</p>
        <p>(b) <M>{String.raw`\Spec k[x, y]/(y^2, xy) \to \Spec k[x]`}</M>,</p>
        <p>(c) <M>{String.raw`\mathrm{Bl}_{(0,0)} \A^2_k \to \A^2_k`}</M>.</p>
        <p>
          Hint for (c): first pull back to a line through the origin to obtain a something akin to
          (a). (This foreshadows the statement and proof of Proposition 24.5.6, which says that for
          flat morphisms “there is no jumping of fiber dimension”.)
        </p>
      </Exercise>

      <Fig id="24.2" />

      <Expand kind="widget" title="Move the base point through the origin in each picture">
        <p>
          Each of the three morphisms fails for its own reason. In (a) and (c) the fiber dimension
          jumps; in (b) it does not, and you must look at the <em>length</em> of the fiber — or,
          equivalently, at the associated points — to see the problem.
        </p>
        <NotFlatGalleryWidget />
      </Expand>

      <Exercise num="24.2.L">
        <p>
          Show that <M>{String.raw`\pi \colon X \to Y`}</M> is flat if and only if{' '}
          <M>{String.raw`\pi^* \colon \mathrm{QCoh}_Y \to \mathrm{QCoh}_X`}</M> is an exact functor.
          (Translation: the earlier definition of flat morphism in Remark 16.3.8 agrees with
          Definition 24.2.6. But Definition 24.2.6 is “better”!)
        </p>
      </Exercise>

      <Theorem num="24.2.8" title="cohomology commutes with flat base change">
        <p><em>Suppose</em></p>
        <MD>{String.raw`\begin{array}{ccc}
X' & \xrightarrow{\ \rho'\ } & X \\
{\scriptstyle \pi'} \big\downarrow & & \big\downarrow {\scriptstyle \pi} \\
Y' & \xrightarrow{\ \rho\ } & Y
\end{array}`}</MD>
        <p>
          <em>
            is a <C id="cartesian-diagram">Cartesian diagram</C>, and <M>{String.raw`\pi`}</M> (and
            thus <M>{String.raw`\pi'`}</M>) is <C id="quasicompact">quasicompact</C> and{' '}
            <C id="separated-morphism">separated</C> (so higher{' '}
            <C id="pushforward">pushforwards</C> of quasicoherent sheaves by{' '}
            <M>{String.raw`\pi`}</M> and <M>{String.raw`\pi'`}</M> exist, as described in §18.8).
            Suppose also that <M>{String.raw`\rho`}</M> is flat, and <M>{String.raw`\sF`}</M> is a
            quasicoherent sheaf on <M>{String.raw`X`}</M>. Then the natural morphisms (Exercise
            18.8.B(a)) <M>{String.raw`\rho^*(R^i \pi_* \sF) \to R^i \pi'_*(\rho'^* \sF)`}</M> are
            isomorphisms.
          </em>
        </p>
      </Theorem>

      <Exercise num="24.2.M">
        <p>
          Prove Theorem 24.2.8. Hint: Exercise 18.8.B(b) is the special case where{' '}
          <M>{String.raw`\rho`}</M> is affine.
        </p>
      </Exercise>

      <p>
        A useful special case is where <M>{String.raw`Y'`}</M> is the{' '}
        <C id="generic-point">generic point</C> of a <C id="reduced-scheme">reduced</C> component of{' '}
        <M>{String.raw`Y`}</M>. In other words, in light of Exercise 24.2.G(a), the stalk of the
        higher pushforward of <M>{String.raw`\sF`}</M> at the generic point is the cohomology of{' '}
        <M>{String.raw`\sF`}</M> on the fiber over the generic point. This is a first example of
        something important: understanding <C id="sheaf-cohomology">cohomology</C> of (quasicoherent
        sheaves on) fibers in terms of higher pushforwards. (We would certainly hope that higher
        pushforwards would tell us something about higher cohomology of fibers, but this is certainly
        not a priori clear!) In comparison to this result, which shows that cohomology of any
        quasicoherent sheaf commutes with flat base change, §24.7 and Chapter 28 deal with when and
        how cohomology of a flat quasicoherent sheaf commutes with any{' '}
        <C id="base-change">base change</C>.
      </p>

      <p id="n24.2.9" className="scroll-mt-24">
        <RunIn>24.2.9. Pulling back closed subschemes (and ideal sheaves) by flat morphisms.</RunIn>
      </p>
      <p>
        Closed subschemes pull back particularly well under flat morphisms, and this can be helpful to
        keep in mind. As pointed out in Remarks 16.3.8 and 16.3.9, in the case of flat morphisms,
        pullback of <C id="ideal-sheaf">ideal sheaves</C> as quasicoherent sheaves agrees with
        pullback in terms of the pullback of the corresponding closed subschemes. In other words,
        closed subscheme exact sequences pull back (remain exact) under flat pullbacks. This is in
        fact not just a necessary condition for flatness; it is also sufficient, which can be shown
        using the ideal-theoretic criterion for flatness (Theorem 24.4.1). There is an analogous fact
        about pulling ideal sheaves of flat subschemes by arbitrary pullbacks, see §24.3.2.
      </p>

      <Exercise num="24.2.N">
        <p>
          (a) Suppose <M>{String.raw`D`}</M> is an{' '}
          <C id="effective-cartier-divisor">effective Cartier divisor</C> on{' '}
          <M>{String.raw`Y`}</M> and <M>{String.raw`\pi \colon X \to Y`}</M> is a flat morphism. Show
          that the pullback of <M>{String.raw`D`}</M> to <M>{String.raw`X`}</M> (by{' '}
          <M>{String.raw`\pi`}</M>) is also an effective Cartier divisor.
        </p>
        <p>
          (b) Use part (a) to show that under a flat morphism,{' '}
          <C id="regular-embedding">regular embeddings</C> pull back to regular embeddings.
        </p>
      </Exercise>

      <Expand kind="widget" title="Pull back a divisor, flatly and unflatly">
        <p>
          The whole content is that <M>{String.raw`\pi^{\sharp}`}</M> of a non-zerodivisor stays a
          non-zerodivisor. Toggle between a flat map and a non-flat one and watch the divisor either
          survive or swallow the whole scheme.
        </p>
        <CartierPullbackWidget />
      </Expand>

      <Exercise num="24.2.O" title="unimportant exercise">
        <p>
          (a) Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism, and{' '}
          <M>{String.raw`Z \into Y`}</M> is a <C id="closed-embedding">closed embedding</C> cut out by
          an ideal sheaf <M>{String.raw`\sI \subset \sO_Y`}</M>. Show that{' '}
          <M>{String.raw`(\pi^* \sI)^n = \pi^*(\sI^n)`}</M>. (Products of quasicoherent ideal sheaves
          were defined in Exercise 14.3.E.)
        </p>
        <p>
          (b) Suppose further that <M>{String.raw`\pi`}</M> is flat,{' '}
          <M>{String.raw`Y = \A^n_k`}</M>, and <M>{String.raw`Z`}</M> is the origin. Let{' '}
          <M>{String.raw`\sJ = \pi^* \sI`}</M> be the quasicoherent{' '}
          <C id="sheaf-of-algebras">sheaf of algebras</C> on <M>{String.raw`X`}</M> cutting out the
          pullback <M>{String.raw`W`}</M> of <M>{String.raw`Z`}</M>. Prove that the{' '}
          <C id="graded-ring">graded</C> sheaf of algebras{' '}
          <M>{String.raw`\oplus_{n \geq 0} \sJ^n/\sJ^{n+1}`}</M> (do you understand the
          multiplication?) is isomorphic to <M>{String.raw`\sO_W[x_1, \dots, x_n]`}</M> (interpreted
          as a graded sheaf of algebras). (Hint: first show that{' '}
          <M>{String.raw`\sJ^n/\sJ^{n+1} \iso \Sym^n(\sJ/\sJ^2)`}</M>.)
        </p>
      </Exercise>

      <Exercise num="24.2.P" title="unimportant exercise">
        <p>
          (a) Show that <C id="blow-up">blowing up</C> commutes with flat base change. More precisely,
          if <M>{String.raw`\pi \colon X \to Y`}</M> is any flat morphism, and{' '}
          <M>{String.raw`Z \into Y`}</M> is any closed embedding, give a canonical isomorphism{' '}
          <M>{String.raw`(\mathrm{Bl}_Z Y) \times_Y X \iso \mathrm{Bl}_{Z \times_Y X} X`}</M>. (You
          can proceed by universal property, using Exercise 24.2.N(a), or by using the{' '}
          <C id="proj">Proj</C> construction of the blow up and Exercise 24.2.O.)
        </p>
        <p>
          (b) Give an example to show that blowing up does not commute with base change in general.
        </p>
      </Exercise>
    </Section>
  )
}
