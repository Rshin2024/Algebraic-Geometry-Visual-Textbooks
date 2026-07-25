import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Definition, RunIn, Ref, Cite,
} from '@/ui'
import {
  TheoremCycleWidget,
  EtaleFibreWidget,
  FlatPullbackWidget,
  LiftingCriterionWidget,
} from './widgets'

export default function S2502() {
  return (
    <Section num="25.2" title="Different characterizations of smooth and étale morphisms">
      <p>
        The main result in this section is a description of equivalent characterizations of smooth
        morphisms, Theorem 25.2.2. We will state the theorem, and then give consequences, and then
        finally give a proof.
      </p>

      <p>
        <RunIn>25.2.1.</RunIn> But first, we discuss a preliminary fact. It requires something from{' '}
        <Ref to="/ch26#s26.2">§26.2.7</Ref>: if <M>{String.raw`k`}</M> is a{' '}
        <C id="field">field</C>, and{' '}
        <M>{String.raw`f_1, \ldots, f_i \in k[x_1, \ldots, x_N]`}</M> cut out a dimension{' '}
        <M>{String.raw`N - i`}</M> <C id="closed-subscheme">subscheme</C>{' '}
        <M>{String.raw`X`}</M> of <M>{String.raw`\A^N_k`}</M>, and{' '}
        <M>{String.raw`f_{i+1} \in k[x_1, \ldots, x_N]`}</M> does not vanish on any{' '}
        <C id="irreducible-component">irreducible component</C> of <M>{String.raw`X`}</M>, then{' '}
        <M>{String.raw`f_{i+1}`}</M> is not a <C id="zerodivisor">zerodivisor</C> on{' '}
        <M>{String.raw`X`}</M>. For now, take this fact for granted; you shouldn&rsquo;t read all of
        Chapter 26 in order to do this exercise. There are other ways around this issue, but it is
        not worth the effort.
      </p>

      <Exercise num="25.2.A">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`n`}</M>. Either (i) assume <M>{String.raw`Y`}</M> (and hence{' '}
          <M>{String.raw`X`}</M>) is <C id="locally-noetherian">locally Noetherian</C>, or (ii)
          accept Remark 24.6.7 (the slicing criterion for flatness in the source without Noetherian
          hypotheses, which had a reference rather than a proof). Show that{' '}
          <M>{String.raw`\pi`}</M> is flat. Hint: suppose <M>{String.raw`\pi`}</M> is the morphism{' '}
          <M>{String.raw`\Spec B[x_1, \ldots x_{n+r}]/(f_1, \ldots, f_r) \to \Spec B`}</M>. Consider{' '}
          <M>{String.raw`B[x_1, \ldots, x_{n+r}]/(f_1, \ldots, f_i)`}</M> as{' '}
          <M>{String.raw`i`}</M> runs from <M>{String.raw`0`}</M> to <M>{String.raw`r`}</M>, and use
          induction on <M>{String.raw`i`}</M> and the slicing criterion for flatness in the source
          ((i) Exercise 24.6.F or (ii) Remark 24.6.7).
        </p>
      </Exercise>

      <p>We now come to the central result of this section.</p>

      <Theorem num="25.2.2">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
            <C id="morphism-of-schemes">morphism of schemes</C>. Then the following are equivalent.
          </em>
        </p>
        <ul className="ml-8 list-none space-y-1">
          <li>
            <em>
              (i) The morphism <M>{String.raw`\pi`}</M> is{' '}
              smooth of relative dimension <M>{String.raw`n`}</M> (
              <Ref to="/ch12#n12.6.2">Definition 12.6.2</Ref>).
            </em>
          </li>
          <li>
            <em>
              (ii) The morphism <M>{String.raw`\pi`}</M> is locally finitely presented and flat of
              relative dimension <M>{String.raw`n`}</M>; and <M>{String.raw`\Omega_\pi`}</M> is
              locally free of rank <M>{String.raw`n`}</M> (Desired Alternate Definition 25.1.5).
            </em>
          </li>
          <li>
            <em>
              (iii) The morphism <M>{String.raw`\pi`}</M> is locally finitely presented and flat, and
              the fibers are smooth <M>{String.raw`k`}</M>-schemes of pure dimension{' '}
              <M>{String.raw`n`}</M>.
            </em>
          </li>
          <li>
            <em>
              (iv) The morphism <M>{String.raw`\pi`}</M> is locally finitely presented and flat, and
              the <C id="geometric-fiber">geometric fibers</C> are smooth{' '}
              <M>{String.raw`k`}</M>-schemes of pure dimension <M>{String.raw`n`}</M>.
            </em>
          </li>
        </ul>
      </Theorem>

      <p>
        Before proving Theorem 25.2.2, we motivate it, by giving a number of exercises and results
        assuming it.
      </p>

      <Expand kind="widget" title="Four statements, one cycle of implications">
        <p>
          A theorem of the form &ldquo;the following are equivalent&rdquo; is really a directed
          cycle, and it is worth knowing before you start which of its arrows is the expensive one.
          Step round the square below; three of the arrows are one-liners, and the fourth
          — <em>(iv) implies (i)</em> — occupies the whole of{' '}
          <M>{String.raw`\S25.2.4`}</M>.
        </p>
        <TheoremCycleWidget />
      </Expand>

      <Exercise num="25.2.B">
        <p>
          Show that a morphism <M>{String.raw`\pi`}</M> is{' '}
          étale (<Ref to="/ch12#n12.6.2">Definition 12.6.2</Ref>) if and
          only if <M>{String.raw`\pi`}</M> is locally of finite presentation, flat, and{' '}
          <M>{String.raw`\Omega_\pi = 0`}</M> (Desired Alternate Definition 25.1.5).
        </p>
      </Exercise>

      <Exercise num="25.2.C" title="Easy exercise">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism. Show that the following are
          equivalent.
        </p>
        <ul className="ml-8 list-none space-y-1">
          <li>(a) <M>{String.raw`\pi`}</M> is étale.</li>
          <li>
            (b) <M>{String.raw`\pi`}</M> is smooth and unramified.
          </li>
          <li>(c) <M>{String.raw`\pi`}</M> is locally finitely presented, flat, and unramified.</li>
          <li>
            (d) <M>{String.raw`\pi`}</M> is locally finitely presented, flat, and for each{' '}
            <M>{String.raw`q \in Y`}</M>, <M>{String.raw`\pi^{-1}(q)`}</M> is the disjoint union of
            schemes of the form <M>{String.raw`\Spec K`}</M>, where <M>{String.raw`K`}</M> is a
            finite separable extension of <M>{String.raw`\kappa(q)`}</M>.
          </li>
          <li>
            (e) <M>{String.raw`\pi`}</M> is locally finitely presented, flat, and for each{' '}
            <em><C id="geometric-point">geometric</C></em> point{' '}
            <M>{String.raw`\overline{q}`}</M> of <M>{String.raw`Y`}</M>,{' '}
            <M>{String.raw`\pi^{-1}(\overline{q})`}</M> is the (scheme-theoretic) disjoint union of
            copies of <M>{String.raw`\overline{q}`}</M>.
          </li>
        </ul>
      </Exercise>

      <Expand kind="widget" title="What an étale fibre actually looks like">
        <p>
          Conditions (d) and (e) are the same picture seen from two sides, and the way to feel that
          is to watch a fibre before and after base change to the{' '}
          <C id="algebraic-closure">algebraic closure</C>. A separable extension breaks up into
          exactly its degree-many reduced points; a purely inseparable one refuses to break up at
          all; a non-reduced fibre never had a chance. Étale is precisely the case where the count
          comes out right.
        </p>
        <EtaleFibreWidget />
      </Expand>

      <Exercise num="25.2.D">
        <p>
          If <M>{String.raw`\pi \colon X \to Y`}</M> is étale, show that any preimage{' '}
          <M>{String.raw`p \in X`}</M> of any regular point <M>{String.raw`q \in Y`}</M> whose{' '}
          <C id="local-ring">local ring</C> has dimension <M>{String.raw`n`}</M> is also a regular
          point whose local ring has dimension <M>{String.raw`n`}</M>. Hint: Prove the result by
          induction on <M>{String.raw`\dim \sO_{Y,q}`}</M>. &ldquo;Slice&rdquo; by an element of{' '}
          <M>{String.raw`\fm_{Y,q} \setminus \fm_{Y,q}^2`}</M>. Use the slicing criterion for
          regularity (Exercise 12.2.C).
        </p>
      </Exercise>

      <p>
        <RunIn>25.2.3.</RunIn>{' '}
        <em>
          Proof of the Smoothness-Regularity Comparison Theorem 12.2.10(b) (every smooth{' '}
          <M>{String.raw`k`}</M>-scheme is regular).
        </em>{' '}
        By Exercise 12.6.E, any dimension <M>{String.raw`n`}</M> smooth{' '}
        <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M> can locally be expressed as an étale
        cover of <M>{String.raw`\A^n_k`}</M>, which is{' '}
        <C id="regular-local-ring">regular</C> by Exercise 12.3.O. Then by Exercise 25.2.D,{' '}
        <M>{String.raw`X`}</M> is regular. <span className="text-stone-400">□</span>
      </p>

      <Exercise num="25.2.E">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of{' '}
          <C id="equidimensional">equidimensional</C> <M>{String.raw`k`}</M>-varieties, and{' '}
          <M>{String.raw`Y`}</M> is smooth. Use the{' '}
          <C id="conormal-exact-sequence">conormal exact sequence</C> (Theorem 21.2.12) to show the
          following.
        </p>
        <p>
          (a) Suppose that <M>{String.raw`\dim X = \dim Y = n`}</M>, and{' '}
          <M>{String.raw`\pi`}</M> is unramified. Show that <M>{String.raw`X`}</M> is smooth.
        </p>
        <p>
          <span className="text-amber-600">⋆</span>(b) Suppose{' '}
          <M>{String.raw`\dim X = m > \dim Y = n`}</M>, and the (scheme-theoretic) fibers of{' '}
          <M>{String.raw`\pi`}</M> over closed points are smooth of dimension{' '}
          <M>{String.raw`m - n`}</M>. Show that <M>{String.raw`X`}</M> is smooth.
        </p>
      </Exercise>

      <Exercise num="25.2.F">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism (over{' '}
          <M>{String.raw`k`}</M>) of smooth equidimensional <M>{String.raw`k`}</M>-varieties, where{' '}
          <M>{String.raw`\dim X = m`}</M> and <M>{String.raw`\dim Y = n`}</M>. (These two parts are
          clearly essentially the same geometric situation.)
        </p>
        <p>
          (a) Show that if the fibers of <M>{String.raw`\pi`}</M> are all smooth of dimension{' '}
          <M>{String.raw`m - n`}</M>, then <M>{String.raw`\pi`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`m - n`}</M>.
        </p>
        <p>
          (b) Show that if <M>{String.raw`\pi^*\Omega_Y \to \Omega_X`}</M> is injective (&ldquo;
          <M>{String.raw`T_\pi`}</M> is surjective&rdquo;, or &ldquo;the{' '}
          <C id="relative-cotangent-sequence">relative cotangent sequence</C> is exact on the
          left&rdquo;), then <M>{String.raw`\pi`}</M> is smooth of relative dimension{' '}
          <M>{String.raw`m - n`}</M>. Hint: for each point <M>{String.raw`q \in Y`}</M>,{' '}
          <M>{String.raw`\sO_{Y,q}`}</M> is a regular local ring. Work by induction on{' '}
          <M>{String.raw`\dim \sO_{Y,q}`}</M>, and &ldquo;slice&rdquo; by an element of{' '}
          <M>{String.raw`\fm_{Y,q} \setminus \fm_{Y,q}^2`}</M>.
        </p>
      </Exercise>

      <Exercise num="25.2.G">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is locally finitely presented,{' '}
          <M>{String.raw`\rho \colon Y \to Z`}</M> is étale, and{' '}
          <M>{String.raw`\tau = \rho \circ \pi`}</M>. Show that <M>{String.raw`\pi`}</M> is smooth
          of dimension <M>{String.raw`n`}</M> (e.g., étale, taking{' '}
          <M>{String.raw`n = 0`}</M>) if and only if <M>{String.raw`\tau`}</M> is. (We showed
          earlier that <M>{String.raw`\pi`}</M> is unramified if and only if{' '}
          <M>{String.raw`\tau`}</M> is. Do you see why and where?) Hint: use the Cancellation
          Theorem 10.1.19 for flat morphisms and Exercise 21.6.F. For the{' '}
          <M>{String.raw`\Omega`}</M> part of the problem, use the relative cotangent sequence,
          Theorem 21.2.25. (If you only solved Exercise 21.6.F(a), then you will still be able to use
          it to prove this in the Noetherian case.)
        </p>
      </Exercise>

      <p>
        <RunIn>25.2.4.</RunIn> <span className="text-amber-600">⋆⋆</span>{' '}
        <em>Proof of Theorem 25.2.2.</em>
      </p>

      <p>
        <em>(i) implies (ii).</em> As noted in <Ref to="/ch12#n12.6.2">§12.6.2</Ref>, local finite
        presentation is clear. Flatness follows from Exercise 25.2.A. Finally, the sheaf of relative
        differentials is locally free of rank <M>{String.raw`n`}</M> by Exercise 21.2.Q.
      </p>

      <p>
        <em>(ii) implies (iii).</em> Suppose <M>{String.raw`\pi`}</M> satisfies (ii). We wish to show
        that the fibers are smooth. The hypotheses of (ii) are preserved by{' '}
        <C id="base-change">base change</C>, so we may assume that{' '}
        <M>{String.raw`Y = \Spec k`}</M>. Then <M>{String.raw`X`}</M> is indeed smooth (see the
        equivalent Definition 21.3.1).
      </p>

      <p><em>(iii) implies (iv)</em> by Exercise 12.2.G.</p>

      <p>
        We now come to the main part of the argument: <em>(iv) implies (i)</em>. (Part of this
        argument will be reminiscent of the proof of Theorem 12.6.4, in which we also had to prove
        smoothness.)
      </p>

      <p>
        Fix a point <M>{String.raw`p \in X`}</M>. Let{' '}
        <M>{String.raw`q = \pi(p) \in Y`}</M>, say <M>{String.raw`q = \Spec k`}</M>. We will show
        that there is an open neighborhood <M>{String.raw`U_i`}</M> of <M>{String.raw`p`}</M> and{' '}
        <M>{String.raw`V_i`}</M> of <M>{String.raw`q`}</M> of the form stated in Definition 12.6.2.
        It suffices to deal with the case that <M>{String.raw`p`}</M> is a{' '}
        <C id="closed-point">closed point</C> in <M>{String.raw`\pi^{-1}(q)`}</M>, because closed
        points are <C id="dense-subset">dense</C> in finite type schemes (Exercise 5.3.F). (We
        cannot and do not assume that <M>{String.raw`q`}</M> is a closed point of{' '}
        <M>{String.raw`Y`}</M>.)
      </p>

      <p>
        Because <M>{String.raw`\pi`}</M> is finitely presented, there are{' '}
        <C id="affine-open">affine open</C> neighborhoods <M>{String.raw`U`}</M> of{' '}
        <M>{String.raw`p`}</M> and <M>{String.raw`V`}</M> of <M>{String.raw`q`}</M>, with{' '}
        <M>{String.raw`\pi(U) \subset V`}</M>, such that the morphism{' '}
        <M>{String.raw`\pi|_U \colon U \to V`}</M> can be written as
      </p>

      <MD>{String.raw`\Spec B[x_1, \ldots, x_N]/I \to \Spec B,`}</MD>

      <p>where <M>{String.raw`I`}</M> <em>is finitely generated</em>.</p>

      <p>
        Fix a geometric point <M>{String.raw`\overline{q} = \Spec \overline{k}`}</M> of{' '}
        <M>{String.raw`Y`}</M> mapping to <M>{String.raw`q`}</M>. Fix a point{' '}
        <M>{String.raw`\overline{p}`}</M> of the geometric fiber over{' '}
        <M>{String.raw`\overline{q}`}</M>, which maps to <M>{String.raw`p \in X`}</M>. (Why is there
        such a <M>{String.raw`\overline{p}`}</M>?) We then have a diagram
      </p>

      <MD>{String.raw`\begin{array}{ccccc}
U_{\overline{k}} & \longrightarrow & U_k & \hookrightarrow & U \\
\Big\| & & \Big\| & & \Big\| \\
\Spec \overline{k}[x_1, \ldots, x_N]/I_{\overline{k}} & \longrightarrow & \Spec k[x_1, \ldots, x_N]/I_k & \hookrightarrow & \Spec B[x_1, \ldots, x_N]/I \\
\Big\downarrow & & \Big\downarrow & & \Big\downarrow{\scriptstyle \pi|_U} \\
\Spec \overline{k} & \longrightarrow & \Spec k & \hookrightarrow & \Spec B \\
\Big\| & & \Big\| & & \Big\| \\
\overline{q} & \longrightarrow & q & \hookrightarrow & V
\end{array}`}</MD>

      <p>
        where <M>{String.raw`U_{\overline{k}}`}</M> (resp. <M>{String.raw`U_k`}</M>) are the fibers
        of <M>{String.raw`U`}</M> over <M>{String.raw`\overline{q}`}</M> (resp.{' '}
        <M>{String.raw`q`}</M>), and <M>{String.raw`I_{\overline{k}}`}</M> (resp.{' '}
        <M>{String.raw`I_k`}</M>) is the ideal cutting out{' '}
        <M>{String.raw`U_{\overline{k}}`}</M> (resp. <M>{String.raw`U_k`}</M>) in{' '}
        <M>{String.raw`\A^N_{\overline{k}}`}</M> (resp. <M>{String.raw`\A^N_k`}</M>).
      </p>

      <p>
        We make an important observation, using <Ref to="/ch24#s24.3">§24.3.2</Ref> (for a flat
        closed subscheme, the pullback of the defining ideal as a{' '}
        <C id="quasicoherent-sheaf">quasicoherent sheaf</C> is the same as the ideal of the pulled
        back closed subscheme). Because <M>{String.raw`B[x_1, \ldots, x_N]/I`}</M> is flat over{' '}
        <M>{String.raw`B`}</M>, we have that{' '}
        <M>{String.raw`I_{\overline{k}} = I \otimes_B \overline{k}`}</M> and{' '}
        <M>{String.raw`I_k = I \otimes_B k`}</M>.
      </p>

      <Expand kind="widget" title="What flatness buys you here, in one example">
        <p>
          This observation is the hinge of the whole proof, and it is used twice. Without flatness,
          &ldquo;pull back the ideal&rdquo; and &ldquo;take the ideal of the pulled-back
          subscheme&rdquo; are genuinely different operations. Watch them come apart on the smallest
          possible example, and then watch them agree again the moment the family is flat.
        </p>
        <FlatPullbackWidget />
      </Expand>

      <p>
        By our hypothesis <em>(iv)</em>, the geometric fiber{' '}
        <M>{String.raw`U_{\overline{k}} \subset \A^N_{\overline{k}}`}</M> is smooth, and hence
        regular at its closed points by Exercise 12.2.D. (Here we use the fact that{' '}
        <M>{String.raw`\overline{k}`}</M> is{' '}
        <C id="algebraically-closed-field">algebraically closed</C>.)
      </p>

      <p>
        Let <M>{String.raw`r = N - n`}</M> be the codimension of <M>{String.raw`U_k`}</M> in{' '}
        <M>{String.raw`\A^N_k`}</M> (and the codimension of{' '}
        <M>{String.raw`U_{\overline{k}}`}</M> in <M>{String.raw`\A^N_{\overline{k}}`}</M>). By the{' '}
        <C id="jacobian-criterion">Jacobian criterion</C> for smoothness over a field (
        <Ref to="/ch21#s21.3">§21.3.2</Ref>), the{' '}
        <C id="cotangent-space">cotangent space</C> for{' '}
        <M>{String.raw`U_{\overline{k}}`}</M> at <M>{String.raw`\overline{p}`}</M> is cut out in{' '}
        <M>{String.raw`\Omega_{\A^N_{\overline{k}}}|_{\overline{p}}`}</M> by{' '}
        <M>{String.raw`r`}</M> linear equations (over <M>{String.raw`\overline{k}`}</M>). By the
        conormal exact sequence for{' '}
        <M>{String.raw`U_{\overline{k}} \subset \A^N_{\overline{k}}`}</M> (Theorem 21.2.25(b)),
        these equations are spanned by the elements of{' '}
        <M>{String.raw`I_{\overline{k}}`}</M>, which in turn are spanned by elements of{' '}
        <M>{String.raw`I`}</M> (as{' '}
        <M>{String.raw`I_{\overline{k}} = I \otimes_B \overline{k}`}</M>, so elements of{' '}
        <M>{String.raw`I_{\overline{k}}`}</M> are finite sums of pure tensors{' '}
        <M>{String.raw`i \otimes a`}</M> with <M>{String.raw`i \in I`}</M> and{' '}
        <M>{String.raw`a \in \overline{k}`}</M>). Thus we can choose{' '}
        <M>{String.raw`f_1, ..., f_r`}</M> in <M>{String.raw`I`}</M> so that the images of{' '}
        <M>{String.raw`f_1, ..., f_r`}</M> in{' '}
        <M>{String.raw`\overline{k}[x_1, \ldots, x_N]`}</M> cut out the{' '}
        <C id="zariski-tangent-space">Zariski tangent space</C> of{' '}
        <M>{String.raw`U_{\overline{k}}`}</M> at <M>{String.raw`\overline{p}`}</M> (as the Zariski
        tangent space at a closed point of a variety over an algebraically closed field is computed
        by the <C id="jacobian-matrix">Jacobian matrix</C>, Exercise 12.2.D).
      </p>

      <Exercise num="25.2.H">
        <p>
          Show that <M>{String.raw`f_1, ..., f_r`}</M> generate the ideal{' '}
          <M>{String.raw`(I_{\overline{k}})_{\overline{p}}`}</M>. Hint: look at your argument for
          Exercise 12.2.L(a).
        </p>
      </Exercise>

      <p>
        Rearrange the <M>{String.raw`x_i`}</M>&rsquo;s so that the Jacobian matrix of the{' '}
        <M>{String.raw`f_i`}</M> with respect to the <em>first</em> <M>{String.raw`r`}</M> of the{' '}
        <M>{String.raw`x_i`}</M> is invertible at <M>{String.raw`\overline{p}`}</M>, and hence at{' '}
        <M>{String.raw`p`}</M>, and hence in an open neighborhood of <M>{String.raw`p`}</M>. Then
        (an open neighborhood of <M>{String.raw`p`}</M> in){' '}
        <M>{String.raw`\Spec B[x_1, \ldots, x_N]/(f_1, \ldots, f_r)`}</M> is of the form we are
        looking for. We will show that <M>{String.raw`U`}</M> is the same as{' '}
        <M>{String.raw`\Spec B[x_1, \ldots, x_N]/(f_1, \ldots, f_r)`}</M> (i.e.,{' '}
        <M>{String.raw`I = (f_1, \ldots, f_r)`}</M>) near <M>{String.raw`p`}</M>, thereby completing
        the proof.
      </p>

      <p>
        For notational compactness (at the cost of having subscripts later on with confusingly
        different meanings), define
      </p>

      <MD>{String.raw`\begin{array}{rcl}
A & := & B[x_1, \ldots, x_N]/(f_1, \ldots, f_r), \\[2pt]
A_k & := & A \otimes_B k = k[x_1, \ldots, x_N]/(f_1, \ldots, f_r), \\[2pt]
A_{\overline{k}} & := & A \otimes_B \overline{k} = \overline{k}[x_1, \ldots, x_N]/(f_1, \ldots, f_r).
\end{array}`}</MD>

      <p>We have the diagram</p>

      <MD>{String.raw`\begin{array}{ccc}
A/J & \longleftarrow & A \\[4pt]
\nwarrow & & \nearrow \\[4pt]
 & B &
\end{array}`}</MD>

      <p>
        where <M>{String.raw`J`}</M> denotes the image of <M>{String.raw`I`}</M> in{' '}
        <M>{String.raw`A`}</M>. We wish to show that &ldquo;<M>{String.raw`J`}</M> is{' '}
        <M>{String.raw`0`}</M> near <M>{String.raw`p`}</M>&rdquo;.
      </p>

      <p>
        Let <M>{String.raw`\fm`}</M> be the <C id="maximal-ideal">maximal ideal</C> of{' '}
        <M>{String.raw`A`}</M> corresponding to <M>{String.raw`p`}</M>, and let{' '}
        <M>{String.raw`\overline{\fm}`}</M> be the maximal ideal of{' '}
        <M>{String.raw`A_{\overline{k}}`}</M> corresponding to{' '}
        <M>{String.raw`\overline{p}`}</M>.
      </p>

      <p>
        Let <M>{String.raw`J_{\overline{k}}`}</M> be the image of{' '}
        <M>{String.raw`I_{\overline{k}}`}</M> in <M>{String.raw`A_{\overline{k}}`}</M>. We use{' '}
        <Ref to="/ch24#s24.3">§24.3.2</Ref> a second time in this proof. Because{' '}
        <M>{String.raw`A/J = B[x_1, \ldots, x_N]/I`}</M> is flat over <M>{String.raw`B`}</M>,{' '}
        <M>{String.raw`J_{\overline{k}}`}</M> can be interpreted both as the pullback of{' '}
        <M>{String.raw`J`}</M> as a quasicoherent sheaf, or as the{' '}
        <C id="ideal-sheaf">ideal sheaf</C> of the &ldquo;pulled back closed subscheme corresponding
        to <M>{String.raw`J`}</M>&rdquo;. More precisely,
      </p>

      <EqTag tag="25.2.4.1">{String.raw`J \otimes_B \overline{k} = J A_{\overline{k}}.`}</EqTag>

      <p>Similarly,</p>

      <EqTag tag="25.2.4.2">{String.raw`J \otimes_B k = J A_k.`}</EqTag>

      <p>Now Exercise 25.2.H means that</p>

      <MD>{String.raw`J \cdot \left(A_{\overline{k}}\right)_{\overline{\fm}} = (0),`}</MD>

      <p>
        so taking the quotient by the maximal ideal <M>{String.raw`\overline{\fm}`}</M> of{' '}
        <M>{String.raw`(A_{\overline{k}})_{\overline{\fm}}`}</M> yields
      </p>

      <MD>{String.raw`\left(J \cdot A_{\overline{k}}\right) \otimes_{A_{\overline{k}}} \left(A_{\overline{k}}/\overline{\fm}\right) = (0),`}</MD>

      <p>which by (25.2.4.1) can be rewritten as</p>

      <MD>{String.raw`\left(J \otimes_B \overline{k}\right) \otimes_{A \otimes_B \overline{k}} \left(A_{\overline{k}}/\overline{\fm}\right) = (0),`}</MD>

      <p>which in turn can be readily rewritten as</p>

      <MD>{String.raw`(J \otimes_B k) \otimes_{A \otimes_B k} \left(A_{\overline{k}}/\overline{\fm}\right) = (0)`}</MD>

      <p>and then as</p>

      <MD>{String.raw`\left((J \otimes_B k) \otimes_{A \otimes_B k} (A_k/\fm)\right) \otimes_{A_k/\fm} \left(A_{\overline{k}}/\overline{\fm}\right) = (0)`}</MD>

      <p>
        But <M>{String.raw`A_{\overline{k}}/\overline{\fm} = \overline{k}`}</M> is a field extension
        of <M>{String.raw`A_k/\fm = k`}</M>, and a <M>{String.raw`k`}</M>-vector space{' '}
        <M>{String.raw`V`}</M> is <M>{String.raw`0`}</M> if (and only if){' '}
        <M>{String.raw`V \otimes_k \overline{k} = 0`}</M>, so we have shown that
      </p>

      <MD>{String.raw`\left((J \otimes_B k) \otimes_{A \otimes_B k} (A_k/\fm)\right) = (0).`}</MD>

      <p>
        Using (25.2.4.2) (essentially reversing our steps, with{' '}
        <M>{String.raw`\overline{k}`}</M> replaced by <M>{String.raw`k`}</M>), we have
      </p>

      <MD>{String.raw`(J \cdot A_k) \otimes_{A_k} (A_k/\fm) = 0,`}</MD>

      <p>
        which means that <M>{String.raw`J \otimes_A (A/\fm) = 0`}</M>.
      </p>

      <Exercise num="25.2.I">
        <p>
          Show that <M>{String.raw`J_{\fm} = 0`}</M>, and from this conclude that there is an element{' '}
          <M>{String.raw`f \in A \setminus \fm`}</M> such that <M>{String.raw`fJ = 0`}</M>. (Hint:{' '}
          <C id="nakayamas-lemma">Nakayama</C>, and finite generation of <M>{String.raw`J`}</M>.)
        </p>
      </Exercise>

      <p>
        Then <M>{String.raw`J = 0`}</M> in the open neighborhood{' '}
        <C id="distinguished-open"><M>{String.raw`D(f) \subset \Spec A`}</M></C> of{' '}
        <M>{String.raw`p`}</M>, implying that (i) holds.{' '}
        <span className="text-stone-400">□</span>
      </p>

      <p>
        This proof can be made notably easier by working in characteristic{' '}
        <M>{String.raw`0`}</M>, where we can take <em>(iii)</em> rather than <em>(iv)</em> as our
        starting point to prove <em>(i)</em>, using the fact that smooth schemes over{' '}
        <C id="perfect-field">perfect fields</C> <M>{String.raw`k`}</M> are regular at closed points
        (see Exercise 21.3.D).
      </p>

      <p>
        <RunIn>
          25.2.5. <span className="text-amber-600">⋆⋆</span> Formally unramified, smooth, and étale.
        </RunIn>
      </p>

      <p>
        <Cite k="Gr-EGA" /> takes a different starting point for the definition of unramified,
        smooth, and étale. The definitions there make clear that these three definitions form a
        family.
      </p>

      <p>
        The cost of these definitions are that they are perhaps less immediately motivated by
        geometry, and it is harder to show some basic properties. The benefit is that it is possible
        to show more (for example, <C id="left-exact">left-exactness</C> of the relative cotangent
        and conormal exact sequences, and good interpretations in terms of{' '}
        <C id="completion">completions</C> of local rings). But we simply introduce these ideas here,
        and do not explore them. See <Cite k="BLR" at="§2.2" /> for an excellent discussion. (You
        should largely ignore what follows, unless you find later in life that you really care.)
      </p>

      <Definition num="25.2.6">
        <p>
          We say that <M>{String.raw`\pi \colon X \to Y`}</M> is{' '}
          <strong><C id="formally-smooth">formally smooth</C></strong> (resp.{' '}
          <strong>formally étale</strong>, <strong>formally unramified</strong>) if for all{' '}
          <C id="affine-scheme">affine schemes</C> <M>{String.raw`Z`}</M>, and every closed
          subscheme <M>{String.raw`Z_0 \subset Z`}</M> defined by a{' '}
          <C id="nilpotent">nilpotent</C> ideal, and every morphism{' '}
          <M>{String.raw`Z \to Y`}</M>, the canonical map{' '}
          <M>{String.raw`\Hom_Y(Z, X) \to \Hom_Y(Z_0, X)`}</M> is surjective (resp. bijective,
          injective). This is summarized in the following diagram, which is reminiscent of the{' '}
          <C id="valuative-criterion">valuative criteria</C> for separatedness and properness.
        </p>
        <MD>{String.raw`\begin{array}{ccc}
Z_0 & \longrightarrow & X \\[4pt]
{\scriptstyle \text{nilpotent ideal}}\Big\downarrow & \nearrow{\scriptstyle ?} & \Big\downarrow{\scriptstyle \pi} \\[4pt]
Z & \longrightarrow & Y
\end{array}`}</MD>
        <p>
          (You can check that this is the same as the definition we would get by replacing
          &ldquo;nilpotent&rdquo; by &ldquo;square-zero&rdquo;. This is sometimes an easier
          formulation to work with.)
        </p>
      </Definition>

      <Expand kind="widget" title="Do the lifting by hand">
        <p>
          The lifting definition looks abstract until you actually try to solve for the lift. Take
          the base to be a line, the thickening to be{' '}
          <M>{String.raw`\Spec k \subset \Spec k[\epsilon]/(\epsilon^2)`}</M> sitting over a point{' '}
          <M>{String.raw`t_0`}</M>, and the lift to be an unknown{' '}
          <M>{String.raw`x \mapsto a + b\epsilon`}</M>. Then the whole definition collapses to one
          linear equation, <M>{String.raw`f_t + f_x\, b = 0`}</M>: unique solution means étale, no
          solution means not smooth, a line of solutions means smooth but not unramified. Move the
          base point onto the branch point of <M>{String.raw`x^2 - t`}</M> and watch the unique lift
          disappear.
        </p>
        <LiftingCriterionWidget />
      </Expand>

      <p>
        Then <Cite k="Gr-EGA" /> defines smooth as morphisms that are formally smooth and locally of
        finite presentation, and similarly for unramified and étale.
      </p>

      <p>
        One can show that <Cite k="Gr-EGA" />&rsquo;s definitions of formally unramified, and smooth
        agree with the definitions we give. For &ldquo;formally unramified&rdquo; (where our
        definition given in <Ref to="/ch21#s21.6">§21.6</Ref> is not obviously the same as the
        definition of <Cite k="Gr-EGA" /> given here), see{' '}
        <Cite k="Gr-EGA" at="IV₄.17.2.1" /> or <Cite k="Stacks" at="tag 00UO" />. For
        &ldquo;smooth&rdquo;, see <Cite k="Gr-EGA" at="IV₄.17.5.1" /> or{' '}
        <Cite k="Stacks" at="tag 00TN" />. (Our characterization of étale as smooth of relative
        dimension <M>{String.raw`0`}</M> then agrees with <Cite k="Gr-EGA" />. Our definition of
        unramified as formally unramified plus locally of finite <em>type</em> disagrees with{' '}
        <Cite k="Gr-EGA" />, as mentioned in <Ref to="/ch21#s21.6">§21.6</Ref>.)
      </p>

      <p>
        <RunIn>25.2.7. Other starting points.</RunIn> Unlike many other definitions in algebraic
        geometry, there are a number of quite different ways of defining smooth, étale, and
        unramified morphisms, and it is nontrivial to relate them. We have just described the
        approach of <Cite k="Gr-EGA" />. Another common approach is the characterization of smooth
        morphisms as locally finitely presented, flat, and with regular geometric fibers (see
        Theorem 25.2.2). Yet another definition is via a naive version of the{' '}
        <C id="cotangent-complex">cotangent complex</C>; this is the approach taken by{' '}
        <Cite k="Stacks" at="tag 00T2" />, and is less frightening than it sounds. Finally, the
        different characterizations of Exercise 25.2.C give a number of alternate initial definitions
        of étaleness.
      </p>
    </Section>
  )
}
