import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, RunIn, Ref, Cite,
} from '@/ui'
import { SerreVanishingWidget, AffineCoverWidget } from './widgets'

export default function S1807() {
  return (
    <Section num="18.7" title="⋆Serre’s cohomological characterization of ampleness">
      <p>
        Theorem 16.6.2 gave a number of characterizations of{' '}
        <C id="ample-line-bundle">ampleness</C>, in terms of projective geometry, global generation, and the
        Zariski topology. Here is another characterization, this time cohomological, under Noetherian
        hypotheses. Because (somewhat surprisingly) we won&rsquo;t use this result, this section is starred.
      </p>

      <Theorem num="18.7.1" title="Serre’s cohomological criterion for ampleness">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is a Noetherian ring, <M>{String.raw`X`}</M> is a proper{' '}
            <M>{String.raw`A`}</M>-scheme, and <M>{String.raw`\sL`}</M> is an invertible sheaf on{' '}
            <M>{String.raw`X`}</M>. Then the following are equivalent.
          </em>
        </p>
        <p>
          <em>
            (a-c) The invertible sheaf <M>{String.raw`\sL`}</M> is ample on <M>{String.raw`X`}</M> (over{' '}
            <M>{String.raw`A`}</M>).
          </em>
        </p>
        <p>
          <em>
            (e) For all coherent sheaves <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>, there is an{' '}
            <M>{String.raw`n_0`}</M> such that for <M>{String.raw`n \geq n_0`}</M>,{' '}
            <M>{String.raw`H^i(X, \sF \otimes \sL^{\otimes n}) = 0`}</M> for all <M>{String.raw`i > 0`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        The label (a-c) is intended to reflect the statement of Theorem 16.6.2. We avoid the label (d) because
        it appeared in Theorem 16.6.6. (Aside: the &ldquo;properness&rdquo; assumption cannot be removed, as can
        be shown by the example of Exercise 18.8.F.) Before getting to the proof, we motivate this result by
        giving some applications. (As a warm-up, you can give a second solution to Exercise 16.6.G in the
        Noetherian case, using the affineness of <M>{String.raw`\pi`}</M> to show that{' '}
        <M>{String.raw`H^i(X, \sF \otimes (\pi^* \sL)^{\otimes m}) = H^i(Y, (\pi_* \sF) \otimes \sL^{\otimes m})`}</M>.)
      </p>

      <Expand kind="widget" title="Ampleness, seen as a vanishing threshold">
        <p>
          Criterion (e) says that ampleness is nothing but &ldquo;every coherent sheaf has a twist past which
          the higher cohomology is dead&rdquo;. The forward direction is Serre vanishing; the surprise is the
          converse. Here is the threshold, made visible on <M>{String.raw`\P^2_k`}</M>.
        </p>
        <SerreVanishingWidget />
      </Expand>

      <Exercise num="18.7.A">
        <p>
          Suppose <M>{String.raw`X`}</M> is a proper <M>{String.raw`A`}</M>-scheme, and{' '}
          <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\sL`}</M> is ample on <M>{String.raw`X`}</M> if and only if{' '}
          <M>{String.raw`\sL|_{X^{\mathrm{red}}}`}</M> is ample on <M>{String.raw`X^{\mathrm{red}}`}</M>. Hint:
          for the &ldquo;only if&rdquo; direction, use Exercise 16.6.G. For the &ldquo;if&rdquo; direction, let{' '}
          <M>{String.raw`\sI`}</M> be the ideal sheaf cutting out the closed subscheme{' '}
          <M>{String.raw`X^{\mathrm{red}}`}</M> in <M>{String.raw`X`}</M>. Filter <M>{String.raw`\sF`}</M> by
          powers of <M>{String.raw`\sI`}</M>:
        </p>
        <MD>{String.raw`0 = \sI^r \sF \subset \sI^{r-1} \sF \subset \cdots \subset \sI \sF \subset \sF.`}</MD>
        <p>
          (Essentially the same filtration appeared in Exercise 18.4.S, for similar reasons.) Show that each
          quotient <M>{String.raw`\sI^n \sF / \sI^{n-1} \sF`}</M>, twisted by a high enough power of{' '}
          <M>{String.raw`\sL`}</M>, has no higher cohomology. Use descending induction on{' '}
          <M>{String.raw`n`}</M> to show each part <M>{String.raw`\sI^n \sF`}</M> of the filtration (and hence
          in particular <M>{String.raw`\sF`}</M>) has this property as well.
        </p>
      </Exercise>

      <Exercise num="18.7.B">
        <p>
          Suppose <M>{String.raw`X`}</M> is a proper <M>{String.raw`A`}</M>-scheme, and{' '}
          <M>{String.raw`\sL`}</M> is an invertible sheaf on <M>{String.raw`X`}</M>. Show that{' '}
          <M>{String.raw`\sL`}</M> is ample on <M>{String.raw`X`}</M> if and only if <M>{String.raw`\sL`}</M> is
          ample on each component. Hint: follow the outline of the solution to the previous exercise, taking
          instead <M>{String.raw`\sI`}</M> as the ideal sheaf of one component. Perhaps first reduce to the case
          where <M>{String.raw`X = X^{\mathrm{red}}`}</M>.
        </p>
      </Exercise>

      <Exercise num="18.7.C">
        <p>
          (In Exercise 19.2.E, we will show that on a smooth projective integral curve, an invertible sheaf is
          ample if and only if it has positive degree. Use that fact in this exercise. There will be no logical
          circularity.) Show that a line bundle on a projective curve is ample if and only if it has positive
          degree on each component.
        </p>
      </Exercise>

      <p>
        <RunIn>18.7.2. Remark: Proper curves are projective.</RunIn>
        Serre&rsquo;s criterion for ampleness is the key ingredient for showing that every proper curve over a
        field is projective. The steps are as follows. (i) Recall that every regular integral proper curve is
        projective, Exercise 17.4.A. (ii) The hardest step is showing that every reduced integral proper curve{' '}
        <M>{String.raw`C`}</M> is projective. This is done by choosing a regular point on each irreducible
        component of <M>{String.raw`C`}</M>, and letting <M>{String.raw`\sL`}</M> be the corresponding
        invertible sheaf. Because of Exercise 18.7.C, we hope that <M>{String.raw`\sL`}</M> will be ample. Show
        that a line bundle on <M>{String.raw`C`}</M> is ample if its pullback to the{' '}
        <C id="normalization">normalization</C> of <M>{String.raw`C`}</M> is ample (a partial converse to
        Exercise 16.6.G, see for example <Cite k="Ha1" at="Ex. III.5.7(d)" />). Thus our{' '}
        <M>{String.raw`\sL`}</M> is ample. (iii) Show that every reduced proper curve is projective using
        Exercise 18.7.B. (iv) Show that every proper curve <M>{String.raw`C`}</M> is projective, using Exercise
        18.7.A, after first finding an invertible sheaf on <M>{String.raw`C`}</M> that will be shown to be
        ample.
      </p>

      <p>
        <RunIn>18.7.3. Very ample versus ample.</RunIn>
        The previous exercises don&rsquo;t work with &ldquo;ample&rdquo; replaced by &ldquo;very ample&rdquo;,
        which shows again how the notion of ampleness is better-behaved than very ampleness.
      </p>

      <p>
        <RunIn>18.7.4. Proof of Theorem 18.7.1.</RunIn>
        For the fact that (a-c) implies (e), use the fact that <M>{String.raw`\sL^{\otimes N}`}</M> is very
        ample for some <M>{String.raw`N`}</M> (Theorem 16.6.2(a)), and apply Serre vanishing (Theorem
        18.1.4(ii)) to <M>{String.raw`\sF`}</M>, <M>{String.raw`\sF \otimes \sL`}</M>, ..., and{' '}
        <M>{String.raw`\sF \otimes \sL^{\otimes (N-1)}`}</M>.
      </p>

      <p>
        So we now assume (e), and show that <M>{String.raw`\sL`}</M> is ample by criterion (b) of Theorem
        16.6.2: we will show that for any coherent sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>,{' '}
        <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated for{' '}
        <M>{String.raw`n \gg 0`}</M>.
      </p>

      <p>
        We begin with a special case: we will show that <M>{String.raw`\sL^{\otimes n}`}</M> is globally
        generated (i.e., base-point-free) for <M>{String.raw`n \gg 0`}</M>. To do this, it suffices to show that
        every closed point <M>{String.raw`p`}</M> has an open neighborhood <M>{String.raw`U`}</M> so that there
        exists some <M>{String.raw`N_p`}</M> so that <M>{String.raw`n \geq N_p`}</M>,{' '}
        <M>{String.raw`\sL^{\otimes n}`}</M> is globally generated for all points of{' '}
        <M>{String.raw`U_p`}</M>. (Reason: by quasicompactness, every closed subset of <M>{String.raw`X`}</M>{' '}
        contains a closed point, by Exercise 5.1.E. So as <M>{String.raw`p`}</M> varies over the closed points
        of <M>{String.raw`X`}</M>, these <M>{String.raw`U_p`}</M> cover <M>{String.raw`X`}</M>. By
        quasicompactness again, we can cover <M>{String.raw`X`}</M> by a finite number of these{' '}
        <M>{String.raw`U_p`}</M>. Let <M>{String.raw`N`}</M> be the maximum of the corresponding{' '}
        <M>{String.raw`N_p`}</M>. Then for <M>{String.raw`n \geq N`}</M>,{' '}
        <M>{String.raw`\sL^{\otimes n}`}</M> is globally generated in each of these{' '}
        <M>{String.raw`U_p`}</M>, and hence on all of <M>{String.raw`X`}</M>.)
      </p>

      <p>
        Let <M>{String.raw`p`}</M> be a closed point of <M>{String.raw`X`}</M>. For all{' '}
        <M>{String.raw`n`}</M>, <M>{String.raw`\fm_p \otimes \sL^{\otimes n}`}</M> is coherent (by our
        Noetherian hypotheses). By (e), there exists some <M>{String.raw`n_0`}</M> so that for{' '}
        <M>{String.raw`n \geq n_0`}</M>,{' '}
        <M>{String.raw`H^1(X, \fm_p \otimes \sL^{\otimes n}) = 0`}</M>. By the long exact sequence arising from
        the closed subscheme exact sequence
      </p>

      <MD>{String.raw`0 \to \fm_p \otimes \sL^{\otimes n} \to \sL^{\otimes n} \to \sL^{\otimes n}|_p \to 0,`}</MD>

      <p>
        we have that <M>{String.raw`\sL^{\otimes n}`}</M> is globally generated at <M>{String.raw`p`}</M> for{' '}
        <M>{String.raw`n \geq n_0`}</M>. By Exercise 15.3.C(b), there is an open neighborhood{' '}
        <M>{String.raw`V_0`}</M> of <M>{String.raw`p`}</M> such that{' '}
        <M>{String.raw`\sL^{\otimes n_0}`}</M> is globally generated at all points of{' '}
        <M>{String.raw`V_0`}</M>. Thus <M>{String.raw`\sL^{\otimes k n_0}`}</M> is globally generated at all
        points of <M>{String.raw`V_0`}</M> for all positive integers <M>{String.raw`k`}</M> (using Easy Exercise
        15.3.B). For each <M>{String.raw`i \in \{1, \dots, n_0 - 1\}`}</M>, there is an open neighborhood{' '}
        <M>{String.raw`V_i`}</M> of <M>{String.raw`p`}</M> such that{' '}
        <M>{String.raw`\sL^{\otimes (n_0 + i)}`}</M> is globally generated at all points of{' '}
        <M>{String.raw`V_i`}</M> (again by Exercise 15.3.C(b)). We may take each <M>{String.raw`V_i`}</M> to be
        contained in <M>{String.raw`V_0`}</M>. By Easy Exercise 15.3.B,{' '}
        <M>{String.raw`\sL^{\otimes (k n_0 + n_0 + i)}`}</M> is globally generated at every point of{' '}
        <M>{String.raw`V_i`}</M> (as this is the case for <M>{String.raw`\sL^{\otimes k n_0}`}</M> and{' '}
        <M>{String.raw`\sL^{\otimes (n_0 + i)}`}</M>). Thus in the open neighborhood{' '}
        <M>{String.raw`U_p := \cap_{i=0}^{n-1} V_i`}</M>, <M>{String.raw`\sL^{\otimes n}`}</M> is globally
        generated for <M>{String.raw`n \geq N_p := 2n_0`}</M>.
      </p>

      <p>
        We have now shown that there exists some <M>{String.raw`N`}</M> such that for{' '}
        <M>{String.raw`n \geq N`}</M>, <M>{String.raw`\sL^{\otimes n}`}</M> is globally generated. Now suppose{' '}
        <M>{String.raw`\sF`}</M> is a coherent sheaf. To conclude the proof, we will show that{' '}
        <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated for{' '}
        <M>{String.raw`n \gg 0`}</M>. This argument has a similar flavor to what we have done so far, so we give
        it as an exercise.
      </p>

      <Exercise num="18.7.D">
        <p>Suppose <M>{String.raw`p`}</M> is a closed point of <M>{String.raw`X`}</M>.</p>
        <p>
          (a) Show that for <M>{String.raw`n \gg 0`}</M>,{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated at <M>{String.raw`p`}</M>.
        </p>
        <p>
          (b) Show that there exists an open neighborhood <M>{String.raw`U_p`}</M> of <M>{String.raw`p`}</M>{' '}
          such that for <M>{String.raw`n \gg 0`}</M>, <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is
          globally generated at every point of <M>{String.raw`U_p`}</M>. Caution: while it is true that by
          Exercise 15.3.C(b), for each <M>{String.raw`n \gg 0`}</M>, there is some open neighborhood{' '}
          <M>{String.raw`V_n`}</M> of <M>{String.raw`p`}</M> such that{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated there, it need not be true that
        </p>
        <EqTag tag="18.7.4.1">{String.raw`\cap_{n \gg 0} V_n`}</EqTag>
        <p>
          is an open set. You may need to use the fact that <M>{String.raw`\sL^{\otimes n}`}</M> is globally
          generated for <M>{String.raw`n \geq N`}</M> to replace (18.7.4.1) by a finite intersection.
        </p>
      </Exercise>

      <Exercise num="18.7.E">
        <p>
          Conclude the proof of Theorem 18.7.1 by showing that{' '}
          <M>{String.raw`\sF \otimes \sL^{\otimes n}`}</M> is globally generated for{' '}
          <M>{String.raw`n \gg 0`}</M>.
        </p>
      </Exercise>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>
        <RunIn>18.7.5. Aside: Serre&rsquo;s cohomological characterization of affineness.</RunIn>
        Serre gave a characterization of affineness (Remark 18.1.1) similar in flavor to Theorem 18.7.1.
      </p>

      <Theorem num="18.7.6" title="Serre’s cohomological characterization of affineness">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is a Noetherian separated scheme. Then the following are equivalent.
          </em>
        </p>
        <p>
          <em>(a) The scheme <M>{String.raw`X`}</M> is affine.</em>
        </p>
        <p>
          <em>
            (b) For any quasicoherent sheaf <M>{String.raw`\sF`}</M> on <M>{String.raw`X`}</M>,{' '}
            <M>{String.raw`H^i(X, \sF) = 0`}</M> for all <M>{String.raw`i > 0`}</M>.
          </em>
        </p>
        <p>
          <em>
            (c) For any coherent sheaf of ideals <M>{String.raw`\sI`}</M> on <M>{String.raw`X`}</M>,{' '}
            <M>{String.raw`H^1(X, \sI) = 0`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        Because we won&rsquo;t use it, we omit the proof. (One is given in{' '}
        <Cite k="Ha1" at="Thm. III.3.7" />.) Clearly (a) implies (b) implies (c) (the former from &ldquo;affine
        cover cohomology vanishing&rdquo;, Property <strong>(vi)</strong> of{' '}
        <Ref to="/ch18#s18.1">§18.1</Ref>) without any Noetherian assumptions, so the real substance is in the
        implication from (c) to (a).
      </p>

      <Expand kind="widget" title="Cohomology as a detector of affineness">
        <p>
          Read the criterion backwards and it becomes a test you can actually run: find one quasicoherent sheaf
          with nonvanishing higher cohomology and the scheme cannot be affine. Exercise 18.3.A does exactly that
          for the punctured plane.
        </p>
        <AffineCoverWidget />
      </Expand>

      <p>
        Serre proved an analogous result in complex analytic geometry: Stein spaces are also characterized by
        the vanishing of cohomology of coherent sheaves.
      </p>
    </Section>
  )
}
