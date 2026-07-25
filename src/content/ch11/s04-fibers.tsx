import {
  Section, M, MD, EqTag, C, Expand, Fig, Theorem, Proposition, Exercise, Proof, RunIn, Ref,
} from '@/ui'
import { FiberCodimensionWidget, SemicontinuityWidget } from './widgets'

export default function S11_4() {
  return (
    <Section num="11.4" title="Dimensions of fibers of morphisms of varieties">
      <p>
        In this section, we show that the dimensions of fibers of morphisms of varieties behave
        in a way you might expect from our geometric intuition. The reason we have waited until
        now to discuss this is because we will use{' '}
        <Ref to="/ch11#n11.2.9">Theorem 11.2.9</Ref> (for varieties, codimension is the
        difference of dimensions). We discuss generalizations in §11.4.5.
      </p>

      <p>
        Recall that a function <M>{String.raw`f`}</M> from a topological space{' '}
        <M>{String.raw`X`}</M> to <M>{String.raw`\R`}</M> is{' '}
        <strong><C id="upper-semicontinuous">upper semicontinuous</C></strong> if for each{' '}
        <M>{String.raw`x \in \R`}</M>, <M>{String.raw`f^{-1}((-\infty, x))`}</M> is open.
        Informally: the function can jump “up” upon taking limits. Our upper semicontinuous
        functions will map to <M>{String.raw`\Z`}</M>, so informally functions jump “up” on
        closed subsets. Similarly, <M>{String.raw`f`}</M> is{' '}
        <strong>lower semicontinuous</strong> if <M>{String.raw`x \in \R`}</M>,{' '}
        <M>{String.raw`f^{-1}((x, \infty))`}</M> is open.
      </p>

      <p>
        Before we begin, let’s make sure we are on the same page with respect to our intuition.{' '}
        <C id="elimination-theory">Elimination theory</C> (Theorem 7.4.7) tells us that the
        projection <M>{String.raw`\pi\colon \P^n_A \to \Spec A`}</M> is closed. We can interpret
        this as follows. A closed subset <M>{String.raw`X`}</M> of{' '}
        <M>{String.raw`\P^n_A`}</M> is cut out by a bunch of homogeneous equations in{' '}
        <M>{String.raw`n + 1`}</M> variables (over <M>{String.raw`A`}</M>). The image of{' '}
        <M>{String.raw`X`}</M> is the subset of <M>{String.raw`\Spec A`}</M> where these
        equations have a common nontrivial solution. If we try hard enough, we can describe this
        by saying that the <em>existence</em> of a nontrivial solution (or the existence of a
        preimage of a point under <M>{String.raw`\pi\colon X \to \Spec A`}</M>) is an “upper
        semicontinuous” fact. More generally, your intuition might tell you that the locus where
        a number of homogeneous polynomials in <M>{String.raw`n + 1`}</M> variables over{' '}
        <M>{String.raw`A`}</M> have a solution space (in <M>{String.raw`\P^n_A`}</M>) of
        dimension at least <M>{String.raw`d`}</M> should be a closed subset of{' '}
        <M>{String.raw`\Spec A`}</M>. (As a special case, consider linear equations. The
        condition for <M>{String.raw`m`}</M> linear equations in{' '}
        <M>{String.raw`n+1`}</M> variables to have a solution space of dimension at least{' '}
        <M>{String.raw`d + 1`}</M> is a closed condition on the coefficients — do you see why,
        using linear algebra?) This intuition will be correct, and will use{' '}
        <C id="proper-morphism">properness</C> in a fundamental way (Theorem 11.4.2(b)). We will
        also make sense of upper semicontinuity in fiber dimension on the source (Theorem
        11.4.2(a)). A useful example to think through is the map from the{' '}
        <M>{String.raw`xy`}</M>-plane to the <M>{String.raw`xz`}</M>-plane (
        <M>{String.raw`\Spec k[x,y] \to \Spec k[x,z]`}</M>), given by{' '}
        <M>{String.raw`(x,z) \mapsto (x, xy)`}</M>. (This example also came up in §7.4.1.)
      </p>

      <p>
        We begin our substantive discussion with an inequality that holds more generally in the
        locally Noetherian setting.
      </p>

      <Exercise
        num="11.4.A"
        title="key: codimension behaves as you might expect for a morphism, or “fiber dimensions can never be lower than expected”"
      >
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of locally Noetherian
          schemes, and <M>{String.raw`p \in X`}</M> and <M>{String.raw`q \in Y`}</M> are points
          such that <M>{String.raw`q = \pi(p)`}</M>. Show that
        </p>
        <MD>{String.raw`\codim_X p \le \codim_Y q + \codim_{\pi^{-1}(q)} p`}</MD>
        <p>
          (see Figure 11.3). Hint: take a system of parameters (Definition 11.3.8) for{' '}
          <M>{String.raw`q`}</M> “in <M>{String.raw`Y`}</M>”, and a system of parameters for{' '}
          <M>{String.raw`p`}</M> “in <M>{String.raw`\pi^{-1}(q)`}</M>”, and use them to find{' '}
          <M>{String.raw`\codim_Y q + \codim_{\pi^{-1}(q)} p`}</M> elements of{' '}
          <M>{String.raw`\sO_{X,p}`}</M> cutting out{' '}
          <M>{String.raw`p = \{[\fm]\}`}</M> in{' '}
          <M>{String.raw`\Spec \sO_{X,p}`}</M>. Use Exercise 11.3.I.
        </p>
      </Exercise>

      <Fig id="11.3" />

      <Expand kind="widget" title="Depth in the total space, depth in the fiber">
        <p>
          The picture is the whole statement: <M>{String.raw`p`}</M> lies inside the fiber{' '}
          <M>{String.raw`\pi^{-1}(q)`}</M>, which lies over the point <M>{String.raw`q`}</M> of
          the base. To reach <M>{String.raw`p`}</M> you can spend codimension on moving down in
          the base and then codimension on moving down inside the fiber, and that never
          undershoots. It can overshoot, though: if the fiber is unexpectedly large, then{' '}
          <M>{String.raw`p`}</M> is shallower in <M>{String.raw`X`}</M> than the sum suggests.
        </p>
        <FiberCodimensionWidget />
      </Expand>

      <p>
        Does Exercise 11.4.A agree with your geometric intuition? You should be able to come up
        with enlightening examples where equality holds, and where equality fails. We will see
        that equality always holds for sufficiently nice — flat — morphisms, see Proposition
        24.5.6.
      </p>

      <p>
        We now show that the inequality of Exercise 11.4.A is actually an equality over “most of{' '}
        <M>{String.raw`Y`}</M>” if <M>{String.raw`Y`}</M> is an irreducible variety.
      </p>

      <Theorem num="11.4.1">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a (necessarily finite type) morphism
          of irreducible <M>{String.raw`k`}</M>-varieties, with{' '}
          <M>{String.raw`\dim X = m`}</M> and <M>{String.raw`\dim Y = n`}</M>. Then there exists
          a nonempty open subset <M>{String.raw`U \subset Y`}</M> such that for all{' '}
          <M>{String.raw`q \in U`}</M>, the fiber over <M>{String.raw`q`}</M> has pure dimension{' '}
          <M>{String.raw`m - n`}</M>, or is empty.
        </p>
      </Theorem>

      <p>
        (Unimportant remark: the empty set technically has pure dimension{' '}
        <M>{String.raw`m - n`}</M> — every irreducible component of the empty set has dimension{' '}
        <M>{String.raw`m-n`}</M>. This makes the statement a bit cleaner.)
      </p>

      <Proof>
        <p>
          We begin with three quick reductions. (i) By shrinking <M>{String.raw`Y`}</M> if
          necessary, we may assume that <M>{String.raw`Y`}</M> is affine, say{' '}
          <M>{String.raw`\Spec B`}</M>. (ii) We may also assume that <M>{String.raw`X`}</M> is
          affine, say <M>{String.raw`\Spec A`}</M>. (Reason: cover <M>{String.raw`X`}</M> with a
          finite number of affine open subsets <M>{String.raw`X_1, \ldots, X_a`}</M>, and take
          the intersection of the <M>{String.raw`U`}</M>’s for each of the{' '}
          <M>{String.raw`\pi|_{X_i}`}</M>.) (iii) If <M>{String.raw`\pi`}</M> is not dominant,
          then we are done, as the image misses a dense open subset <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`\Spec B`}</M>. So we assume now that <M>{String.raw`\pi`}</M> is
          dominant.
        </p>

        <p>
          In order to motivate the rest of the argument, we describe our goal. We will produce a
          nonempty distinguished open subset <M>{String.raw`U`}</M> of{' '}
          <M>{String.raw`\Spec B`}</M> so that{' '}
          <M>{String.raw`\pi^{-1}(U) \to U`}</M> factors through{' '}
          <M>{String.raw`\A^{m-n}_U := \A^{m-n}_k \times_k U`}</M> via a finite surjective
          morphism:
        </p>

        <EqTag tag="11.4.1.1">{String.raw`\begin{array}{ccc}
\Spec A & \xleftarrow{\ \text{open emb.}\ } & \pi^{-1}(U)\\[2pt]
\ \big\downarrow{\scriptstyle \pi} & & \ \big\downarrow{\scriptstyle \text{finite surj.}}\\[2pt]
 & & \A^{m-n}_U\\[2pt]
 & & \big\downarrow\\[2pt]
\Spec B & \xleftarrow{\ \text{open emb.}\ } & U
\end{array}`}</EqTag>

        <Exercise num="11.4.B">
          <p>
            Show that this suffices to prove the Proposition. (Hint: Use Exercise 11.4.A, and
            Theorem 11.2.9 that codimension is the difference of dimensions for varieties, to
            show that each component of the fiber over a point of <M>{String.raw`U`}</M> has
            dimension at least <M>{String.raw`m - n`}</M>. Show that any irreducible variety
            mapping finitely to <M>{String.raw`\A^{m-n}_\kappa`}</M> has dimension at most{' '}
            <M>{String.raw`m - n`}</M>.)
          </p>
        </Exercise>

        <p>
          So we now work to build (11.4.1.1). We begin by noting that we have inclusions of{' '}
          <M>{String.raw`B`}</M> into both <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`K(B)`}</M>, and from both <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`K(B)`}</M> into <M>{String.raw`K(A)`}</M>. The maps from{' '}
          <M>{String.raw`A`}</M> and <M>{String.raw`K(B)`}</M> into{' '}
          <M>{String.raw`K(A)`}</M> both factor through{' '}
          <M>{String.raw`A \otimes_B K(B)`}</M> (whose <M>{String.raw`\Spec`}</M> is the generic
          fiber of <M>{String.raw`\pi`}</M>), so the maps from both <M>{String.raw`A`}</M> and{' '}
          <M>{String.raw`K(B)`}</M> to <M>{String.raw`A \otimes_B K(B)`}</M> must be inclusions.
        </p>

        <EqTag tag="11.4.1.2">{String.raw`\begin{array}{ccc}
 & & K(A)\\[2pt]
 & \nearrow & \big\uparrow\\[2pt]
A & \into & A \otimes_B K(B)\\[2pt]
\big\uparrow & & \big\uparrow\\[2pt]
B & \into & K(B)
\end{array}`}</EqTag>

        <p>
          Clearly <M>{String.raw`K(A) \otimes_B K(B) = K(A)`}</M> (as{' '}
          <M>{String.raw`A \otimes_B K(B)`}</M> can be interpreted as taking{' '}
          <M>{String.raw`A`}</M> and inverting those nonzero elements of{' '}
          <M>{String.raw`B`}</M>), and <M>{String.raw`A \otimes_B K(B)`}</M> is a finitely
          generated algebra over the field <M>{String.raw`K(B)`}</M>.
        </p>

        <p>
          By transcendence theory (Exercise 11.2.A), <M>{String.raw`K(A)`}</M> has transcendence
          degree <M>{String.raw`m - n`}</M> over <M>{String.raw`K(B)`}</M> (as{' '}
          <M>{String.raw`K(A)`}</M> has transcendence degree <M>{String.raw`m`}</M> over{' '}
          <M>{String.raw`k`}</M>, and <M>{String.raw`K(B)`}</M> has transcendence degree{' '}
          <M>{String.raw`n`}</M> over <M>{String.raw`k`}</M>). Thus by Noether normalization
          11.2.4, we can find elements{' '}
          <M>{String.raw`t_1, \ldots, t_{m-n} \in A \otimes_B K(B)`}</M>, algebraically
          independent over <M>{String.raw`K(B)`}</M>, such that{' '}
          <M>{String.raw`A \otimes_B K(B)`}</M> is integral over{' '}
          <M>{String.raw`K(B)[t_1, \ldots, t_{m-n}]`}</M>.
        </p>

        <p>
          Now, we can think of the elements <M>{String.raw`t_i \in A \otimes_B K(B)`}</M> as
          fractions, with numerators in <M>{String.raw`A`}</M> and (nonzero) denominators in{' '}
          <M>{String.raw`B`}</M>. If <M>{String.raw`f`}</M> is the product of the denominators
          appearing for each <M>{String.raw`t_i`}</M>, then by replacing <M>{String.raw`B`}</M>{' '}
          by <M>{String.raw`B_f`}</M> (replacing <M>{String.raw`\Spec B`}</M> by its
          distinguished open subset <M>{String.raw`D(f)`}</M>), we may assume that the{' '}
          <M>{String.raw`t_i`}</M> are all in <M>{String.raw`A`}</M>. Thus (after sloppily
          renaming <M>{String.raw`B_f`}</M> as <M>{String.raw`B`}</M>, and{' '}
          <M>{String.raw`A_f`}</M> as <M>{String.raw`A`}</M>) we can trim and extend (11.4.1.2)
          to the following.
        </p>

        <MD>{String.raw`\begin{array}{ccc}
A & \into & A \otimes_B K(B)\\[2pt]
\big\uparrow & & \big\uparrow{\scriptstyle \text{integral}}\\[2pt]
B[t_1, \ldots, t_{m-n}] & \into & K(B)[t_1, \ldots, t_{m-n}]\\[2pt]
\big\uparrow & & \big\uparrow\\[2pt]
B & \into & K(B)
\end{array}`}</MD>

        <p>
          Now <M>{String.raw`A`}</M> is finitely generated over <M>{String.raw`B`}</M>, and
          hence over <M>{String.raw`B[t_1, \ldots, t_{m-n}]`}</M>, say by{' '}
          <M>{String.raw`u_1, \ldots, u_q`}</M>. Noether normalization implies that each{' '}
          <M>{String.raw`u_i`}</M> satisfies some monic equation{' '}
          <M>{String.raw`f_i(u_i) = 0`}</M>, where{' '}
          <M>{String.raw`f_i \in K(B)[t_1, \ldots, t_{m-n}][t]`}</M>. The coefficients of{' '}
          <M>{String.raw`f_i`}</M> are a priori fractions in <M>{String.raw`B`}</M>, but by
          multiplying by all those denominators, we can assume each{' '}
          <M>{String.raw`f_i \in B[t_1, \ldots, t_{m-n}][t]`}</M>. Let{' '}
          <M>{String.raw`b \in B`}</M> be the product of the leading coefficients of all the{' '}
          <M>{String.raw`f_i`}</M>. If <M>{String.raw`U = D(b)`}</M> (the locus where{' '}
          <M>{String.raw`b`}</M> is invertible), then over <M>{String.raw`U`}</M>, the{' '}
          <M>{String.raw`f_i`}</M> (can be taken to) have leading coefficient 1, so the{' '}
          <M>{String.raw`u_i`}</M> (in <M>{String.raw`A_b`}</M>) are integral over{' '}
          <M>{String.raw`B_b[t_1, \ldots, t_{m-n}]`}</M>. Thus{' '}
          <M>{String.raw`\Spec A_b \to \Spec B_b[t_1, \ldots, t_{m-n}]`}</M> is finite and
          surjective (the latter by the Lying Over Theorem 7.2.5).
        </p>

        <p>We have now constructed (11.4.1.1), as desired.</p>
      </Proof>

      <p>
        There are a couple of things worth pointing out about the proof. First, this result is
        interesting (and almost exclusively used) for classical varieties over a field{' '}
        <M>{String.raw`k`}</M>. But the proof of it uses the theory of varieties over{' '}
        <em>another</em> field, notably the function field <M>{String.raw`K(B)`}</M>. This is an
        example of how the introduction of generic points to algebraic geometry is useful even
        for considering more “classical” questions.
      </p>

      <p>
        Second, the idea of the main part of the argument is that we have a result over the
        generic point (<M>{String.raw`\Spec A \otimes_B K(B)`}</M> finite and surjective over
        affine space over <M>{String.raw`K(B)`}</M>), and we want to “spread it out” to an open
        neighborhood of the generic point of <M>{String.raw`\Spec B`}</M>. We do this by
        realizing that “finitely many denominators” appear when correctly describing the
        problem, and inverting those functions. This “spreading out” idea is a recurring theme.
      </p>

      <Exercise num="11.4.C" title="useful criterion for irreducibility">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a proper morphism to an irreducible
          variety, and all the fibers of <M>{String.raw`\pi`}</M> are nonempty, and irreducible
          of the same dimension. Show that <M>{String.raw`X`}</M> is irreducible.
        </p>
      </Exercise>

      <Theorem num="11.4.2" title="upper semicontinuity of fiber dimension">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of finite type{' '}
          <M>{String.raw`k`}</M>-schemes.
        </p>
        <p>
          (a) <em>(upper semicontinuity on the source)</em> The dimension of the fiber of{' '}
          <M>{String.raw`\pi`}</M> at <M>{String.raw`p \in X`}</M> (the dimension of the largest
          component of <M>{String.raw`\pi^{-1}(\pi(p))`}</M> containing <M>{String.raw`p`}</M>)
          is an upper semicontinuous function in <M>{String.raw`p`}</M> (i.e., on{' '}
          <M>{String.raw`X`}</M>).
        </p>
        <p>
          (b) <em>(upper semicontinuity on the target)</em> If furthermore{' '}
          <M>{String.raw`\pi`}</M> is closed (e.g., if <M>{String.raw`\pi`}</M> is proper), then
          the dimension of the fiber of <M>{String.raw`\pi`}</M> over{' '}
          <M>{String.raw`q \in Y`}</M> is an upper semicontinuous function in{' '}
          <M>{String.raw`q`}</M> (i.e., on <M>{String.raw`Y`}</M>).
        </p>
      </Theorem>

      <p>
        You should be able to immediately construct a counterexample to part (b) if the
        closedness hypothesis is dropped. (We also remark that Theorem 11.4.2(b) for projective
        morphisms is done, in a simple way, in Exercise 18.1.B.)
      </p>

      <Expand kind="widget" title="Watch a fiber jump">
        <p>
          The map <M>{String.raw`(x,z) \mapsto (x, xy)`}</M> is the smallest interesting example.
          Away from <M>{String.raw`x = 0`}</M> it is an isomorphism, so the fibers are points.
          On the line <M>{String.raw`x = 0`}</M> the fibers are either empty or a whole line —
          never anything in between. The dimension function is therefore{' '}
          <M>{String.raw`0`}</M> on an open set and <M>{String.raw`1`}</M> on a closed set: it
          jumps up, never down.
        </p>
        <SemicontinuityWidget />
      </Expand>

      <Proof>
        <p>
          (a) Let <M>{String.raw`F_n`}</M> be the subset of <M>{String.raw`X`}</M> consisting of
          points where the fiber dimension is at least <M>{String.raw`n`}</M>. We wish to show
          that <M>{String.raw`F_n`}</M> is a closed subset for all <M>{String.raw`n`}</M>. We
          argue by induction on <M>{String.raw`\dim Y`}</M>. The base case{' '}
          <M>{String.raw`\dim Y = 0`}</M> is trivial. So we fix <M>{String.raw`Y`}</M>, and
          assume the result for all smaller-dimensional targets.
        </p>

        <Exercise num="11.4.D">
          <p>
            Show that it suffices to prove the result when <M>{String.raw`X`}</M> and{' '}
            <M>{String.raw`Y`}</M> are integral, and <M>{String.raw`\pi`}</M> is dominant.
          </p>
        </Exercise>

        <p>
          Let <M>{String.raw`r = \dim X - \dim Y`}</M> be the “relative dimension” of{' '}
          <M>{String.raw`\pi`}</M>. If <M>{String.raw`n \le r`}</M>, then{' '}
          <M>{String.raw`F_n = X`}</M> by Exercise 11.4.A (combined with Theorem 11.2.9, that
          codimension is the difference of dimensions for varieties).
        </p>

        <p>
          If <M>{String.raw`n > r`}</M>, then let <M>{String.raw`U \subset Y`}</M> be the dense
          open subset of Theorem 11.4.1, where “the fiber dimension is exactly{' '}
          <M>{String.raw`r`}</M>”. Then <M>{String.raw`F_n`}</M> does not meet the preimage of{' '}
          <M>{String.raw`U`}</M>. By replacing <M>{String.raw`Y`}</M> with{' '}
          <M>{String.raw`Y \setminus U`}</M> (and <M>{String.raw`X`}</M> by{' '}
          <M>{String.raw`X \setminus \pi^{-1}(U)`}</M>), we are done by the inductive
          hypothesis.
        </p>

        <Exercise num="11.4.E" title="easy">
          <p>Prove (b) (using (a)).</p>
        </Exercise>
      </Proof>

      <Proposition num="11.4.3" title="“Generically finite implies generally finite”">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a generically finite morphism of
          irreducible <M>{String.raw`k`}</M>-varieties of dimension <M>{String.raw`n`}</M>. Then
          there is a dense open subset <M>{String.raw`V \subset Y`}</M> above which{' '}
          <M>{String.raw`\pi`}</M> is finite.
        </p>
      </Proposition>

      <p>
        (If you wish, you can later relax the irreducibility hypothesis to simply requiring{' '}
        <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> to be simply of pure dimension{' '}
        <M>{String.raw`n`}</M>.)
      </p>

      <Proof>
        <p>
          As in the proof of Theorem 11.4.1, we may assume that <M>{String.raw`Y`}</M> is
          affine, and that <M>{String.raw`\pi`}</M> is dominant.
        </p>

        <Exercise num="11.4.F">
          <p>
            Prove the result under the additional assumption that <M>{String.raw`X`}</M> is
            affine. Hint: follow the appropriate part of the proof of Theorem 11.4.1.
          </p>
        </Exercise>

        <p>
          For the general case, suppose that{' '}
          <M>{String.raw`X = \cup_{i=1}^{n} U_i`}</M>, where the <M>{String.raw`U_i`}</M> are
          affine open subschemes of <M>{String.raw`X`}</M>. By Exercise 11.4.F, there are dense
          open subsets <M>{String.raw`V_i \subset Y`}</M> over which{' '}
          <M>{String.raw`\pi|_{U_i}`}</M> is finite. By replacing <M>{String.raw`Y`}</M> by an
          affine open subset of <M>{String.raw`\cap V_i`}</M>, we may assume that{' '}
          <M>{String.raw`\pi|_{U_i}`}</M> is finite.
        </p>

        <Exercise num="11.4.G">
          <p>
            Show that <M>{String.raw`\pi`}</M> is closed. Hint: you will just use that{' '}
            <M>{String.raw`\pi|_{U_i}`}</M> is closed, and that there are a finite number of{' '}
            <M>{String.raw`U_i`}</M>.
          </p>
        </Exercise>

        <p>
          Then <M>{String.raw`X \setminus U_1`}</M> is a closed subset, so{' '}
          <M>{String.raw`\pi(X \setminus U_1)`}</M> is closed.
        </p>

        <Exercise num="11.4.H">
          <p>Show that this closed subset is not all of <M>{String.raw`Y`}</M>.</p>
        </Exercise>

        <p>
          Define <M>{String.raw`V := Y \setminus \pi(X \setminus U_1)`}</M>. Then{' '}
          <M>{String.raw`\pi`}</M> is finite above <M>{String.raw`V`}</M>: it is the restriction
          of the finite morphism{' '}
          <M>{String.raw`\pi|_{U_1}\colon U_1 \to Y`}</M> to the open subset{' '}
          <M>{String.raw`V`}</M> of the target <M>{String.raw`Y`}</M>.
        </p>
      </Proof>

      <p>
        <RunIn>11.4.4. Aside: Semicontinuities.</RunIn>
      </p>
      <p>
        Semicontinuity is a recurring theme in algebraic geometry. It is worth keeping an eye out
        for it. Other examples include the following.
      </p>

      <ol className="ml-6 list-none space-y-1">
        <li>(i) fiber dimension (Theorem 11.4.2 above)</li>
        <li>
          (ii) the rank of a matrix of functions (because rank drops on closed subsets, where
          various discriminants vanish)
        </li>
        <li>
          (iii) the rank of a finite type{' '}
          <C id="quasicoherent-sheaf">quasicoherent sheaf</C> (Exercise 13.7.J)
        </li>
        <li>(iv) degree of a finite morphism, as a function of the target (§13.7.5)</li>
        <li>
          (v) dimension of <C id="tangent-space">tangent space</C> at closed points of a variety
          over an algebraically closed field (Exercise 21.2.J)
        </li>
        <li>
          (vi) rank of <C id="sheaf-cohomology">cohomology groups</C> of{' '}
          <C id="coherent-sheaf">coherent sheaves</C>, in proper flat families (Theorem 28.1.1)
        </li>
      </ol>

      <p>
        All but (ii) are upper semicontinuous; (ii) is a lower semicontinuous function.
      </p>

      <p>
        <RunIn>11.4.5. ⋆⋆ Generalizing results of §11.4 beyond varieties.</RunIn> The above
        arguments can be extended to more general situations than varieties. We remain in the
        locally Noetherian situation for safety, until the last sentence of §11.4.6. One fact
        used repeatedly was that codimension is the difference of dimensions (Theorem 11.2.9).
        This holds much more generally; see Remark 11.2.10 on catenary rings. Extensions of
        Theorem 11.4.1 should require that <M>{String.raw`\pi`}</M> be finite type (which was
        automatic in the statement of Theorem 11.4.1, by the Cancellation Theorem 10.1.19 for
        finite type morphisms). In the proof of Theorem 11.4.1, we use that the dimension of the
        the generic fiber of the morphism <M>{String.raw`\pi\colon X \to Y`}</M> of irreducible
        schemes is <M>{String.raw`\dim X - \dim Y`}</M>; this can be proved using Proposition
        24.5.6. The remaining results then readily follow without change.
      </p>

      <p>
        <RunIn>11.4.6.</RunIn> We make one particular generalization explicit because we will
        mention it later. The ring <M>{String.raw`\Z`}</M> (along with finitely generated
        algebras over it, and localizations thereof) is excellent in all possible ways, including
        in the ways needed in the previous paragraph, so the argument for upper semicontinuity on
        the source (Theorem 11.4.2(a)) applies without change if the target is the{' '}
        <M>{String.raw`\Spec`}</M> of a finitely generated{' '}
        <M>{String.raw`\Z`}</M>-algebra. Any finite type morphism of locally Noetherian schemes
        is locally pulled back from a finite type morphism to the{' '}
        <M>{String.raw`\Spec`}</M> of a finitely-generated{' '}
        <M>{String.raw`\Z`}</M>-algebra (this will essentially be made precise and shown in
        Exercise 28.2.L), so we then have upper semicontinuity of fiber dimension on the source
        for all finite type morphisms of locally Noetherian schemes, and better yet, for all
        locally finitely presented morphisms.
      </p>
    </Section>
  )
}
