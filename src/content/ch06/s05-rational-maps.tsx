import {
  Section, M, MD, EqTag, C, Expand, Fig, Definition, Proposition, Proof, Exercise,
  RunIn, Ref, Cite, Stars,
} from '@/ui'
import {
  PythagorasWidget, DomainOfDefinitionWidget, NodalCubicWidget, CremonaWidget,
} from './widgets'

export default function S65() {
  return (
    <Section num="6.5" title="Rational maps from reduced schemes">
      <p>
        Informally speaking, a “<C id="rational-map">rational map</C>” is “a morphism defined almost
        everywhere”, much as a <C id="rational-function">rational function</C> (
        <Ref to="/ch05#s5.5">Definition 5.5.6</Ref>) is a name for a function defined almost
        everywhere. We will later see that in good situations, just as with rational functions, where
        a rational map is defined, it is uniquely defined (the Reduced-to-Separated{' '}
        <Ref to="/ch10#n10.2.2">Theorem 10.2.2</Ref>), and has a largest “domain of definition” (
        <Ref to="/ch10#s10.2">§10.2.3</Ref>). For this section only,{' '}
        <em>we assume <M>{String.raw`X`}</M> to be reduced</em>. A key example will be irreducible
        varieties (<Ref to="/ch06#s6.5">§6.5.6</Ref>), and the language of rational maps is most
        often used in this case.
      </p>

      <Definition num="6.5.1">
        <p>
          A <strong>rational map</strong> <M>{String.raw`\pi`}</M> from{' '}
          <M>{String.raw`X`}</M> to <M>{String.raw`Y`}</M>, denoted{' '}
          <M>{String.raw`\pi\colon X \dashrightarrow Y`}</M>, is a morphism on a{' '}
          <C id="dense-subset">dense</C> open set, with the equivalence relation{' '}
          <M>{String.raw`(\alpha\colon U \to Y) \sim (\beta\colon V \to Y)`}</M> if there is a dense
          open set <M>{String.raw`Z \subset U \cap V`}</M> such that{' '}
          <M>{String.raw`\alpha|_Z = \beta|_Z`}</M>. (In{' '}
          <Ref to="/ch10#s10.2">§10.2.3</Ref>, we will improve this to: if{' '}
          <M>{String.raw`\alpha|_{U \cap V} = \beta|_{U \cap V}`}</M> in good circumstances — when{' '}
          <M>{String.raw`Y`}</M> is <C id="separated-morphism">separated</C>.) People often use the
          word “map” for “morphism”, which is quite reasonable, except that a rational map need not
          be a map. So to avoid confusion, when one means “rational map”, one should never just say
          “map”.
        </p>
      </Definition>

      <p>
        We will also discuss rational maps of <M>{String.raw`S`}</M>-schemes for a scheme{' '}
        <M>{String.raw`S`}</M>. The definition is the same, except now <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> are <M>{String.raw`S`}</M>-schemes, and{' '}
        <M>{String.raw`\alpha\colon U \to Y`}</M> is a morphism of{' '}
        <M>{String.raw`S`}</M>-schemes.
      </p>

      <p>
        <Stars n={1} />
        <RunIn>6.5.2.</RunIn> <em>Rational maps more generally.</em> Just as with rational
        functions, Definition 6.5.1 can be extended to where <M>{String.raw`X`}</M> is not reduced,
        as is (using the same name, “rational map”), or in a version that imposes some control over
        what happens over the nonreduced locus (<em>pseudo-morphisms</em>,{' '}
        <Cite k="Stacks" at="tag 01RX" />). We will see in{' '}
        <Ref to="/ch10#s10.2">§10.2</Ref> that rational maps from reduced schemes to separated
        schemes behave particularly well, which is why they are usually considered in this context.
        The reason for the definition of pseudo-morphisms is to extend these results to when{' '}
        <M>{String.raw`X`}</M> is nonreduced. We will not use the notion of pseudo-morphism.
      </p>

      <p>
        <RunIn>6.5.3.</RunIn> An obvious example of a rational map is a morphism. Another important
        example is the projection{' '}
        <M>{String.raw`\P^n_A \dashrightarrow \P^{n-1}_A`}</M> given by{' '}
        <M>{String.raw`[x_0, \cdots, x_n] \mapsto [x_0, \cdots, x_{n-1}]`}</M>. (How precisely is
        this a rational map in the sense of Definition 6.5.1? What is its domain of definition?)
      </p>

      <p>
        A rational map <M>{String.raw`\pi\colon X \dashrightarrow Y`}</M> is{' '}
        <strong><C id="dominant-morphism">dominant</C></strong> (or in some sources,{' '}
        <em>dominating</em>) if for some (and hence every) representative{' '}
        <M>{String.raw`U \to Y`}</M>, the image is dense in <M>{String.raw`Y`}</M>. A morphism is a{' '}
        <strong>dominant morphism</strong> (or <em>dominating morphism</em>) if it is dominant as a
        rational map.
      </p>

      <Exercise num="6.5.A">
        <p>
          Show that a rational map <M>{String.raw`\pi\colon X \dashrightarrow Y`}</M> of{' '}
          <C id="irreducible">irreducible</C> schemes is dominant if and only if{' '}
          <M>{String.raw`\pi`}</M> sends the <C id="generic-point">generic point</C> of{' '}
          <M>{String.raw`X`}</M> to the generic point of <M>{String.raw`Y`}</M>.
        </p>
      </Exercise>

      <p>
        A little thought will convince you that you can compose (in a well-defined way) a dominant
        map <M>{String.raw`\pi\colon X \dashrightarrow Y`}</M> from an irreducible scheme{' '}
        <M>{String.raw`X`}</M> to an irreducible scheme <M>{String.raw`Y`}</M> with a rational map{' '}
        <M>{String.raw`\rho\colon Y \dashrightarrow Z`}</M>. Furthermore, the composition{' '}
        <M>{String.raw`\rho \circ \pi`}</M> will be dominant if <M>{String.raw`\rho`}</M> is
        dominant. <C id="integral-scheme">Integral schemes</C> and dominant rational maps between
        them form a category which is geometrically interesting.
      </p>

      <Exercise num="6.5.B" title="easy">
        <p>
          Show that dominant rational maps of integral schemes give morphisms of{' '}
          <C id="function-field">function fields</C> in the opposite direction.
        </p>
      </Exercise>

      <p>
        In “suitably classical situations” (integral finite type <M>{String.raw`k`}</M>-schemes —
        and in particular, irreducible varieties, to be defined in{' '}
        <Ref to="/ch10#s10.1">§10.1.7</Ref>) — this is reversible: dominant rational maps correspond
        to inclusions of function fields in the opposite direction. We make this precise in{' '}
        <Ref to="/ch06#s6.5">§6.5.6</Ref> below. But it is not true that morphisms of function
        fields <em>always</em> give dominant rational maps, or even rational maps. For example,{' '}
        <M>{String.raw`\Spec k[x]`}</M> and <M>{String.raw`\Spec k(x)`}</M> have the same function
        field <M>{String.raw`k(x)`}</M>, but there is no corresponding rational map{' '}
        <M>{String.raw`\Spec k[x] \dashrightarrow \Spec k(x)`}</M> of{' '}
        <M>{String.raw`k`}</M>-schemes. Reason: such a rational map would correspond to a morphism
        from an open subset <M>{String.raw`U`}</M> of <M>{String.raw`\Spec k[x]`}</M>, say{' '}
        <M>{String.raw`\Spec k[x, 1/f(x)]`}</M>, to <M>{String.raw`\Spec k(x)`}</M>. But there is no
        map of rings <M>{String.raw`k(x) \to k[x, 1/f(x)]`}</M> (sending{' '}
        <M>{String.raw`k`}</M> identically to <M>{String.raw`k`}</M> and{' '}
        <M>{String.raw`x`}</M> to <M>{String.raw`x`}</M>) for any one{' '}
        <M>{String.raw`f(x)`}</M>.
      </p>

      <p>
        (If you want more evidence that the topologically-defined notion of dominance is
        simultaneously algebraic, you can show that if{' '}
        <M>{String.raw`\varphi\colon A \to B`}</M> is a ring morphism, then the corresponding
        morphism <M>{String.raw`\Spec B \to \Spec A`}</M> is dominant if and only if{' '}
        <M>{String.raw`\varphi`}</M> has kernel contained in the{' '}
        <C id="nilradical">nilradical</C> of <M>{String.raw`A`}</M>.)
      </p>

      <Definition num="6.5.4">
        <p>
          A rational map <M>{String.raw`\pi\colon X \dashrightarrow Y`}</M> is said to be{' '}
          <strong><C id="birational">birational</C></strong> if it is dominant, and there is another
          rational map (a “rational inverse”) <M>{String.raw`\psi`}</M> that is also dominant, such
          that <M>{String.raw`\pi \circ \psi`}</M> is (in the same equivalence class as) the identity
          on <M>{String.raw`Y`}</M>, and <M>{String.raw`\psi \circ \pi`}</M> is (in the same
          equivalence class as) the identity on <M>{String.raw`X`}</M>. This is the notion of
          isomorphism in the category of integral schemes and dominant rational maps. (We note in
          passing that in the differentiable category, this is a useless notion — any connected
          differentiable manifolds of dimension <M>{String.raw`d`}</M> have isomorphic dense open
          sets. To show this, use the fact that every smooth manifold admits a triangulation, see{' '}
          <Cite k="Wh" at="p. 124-135" />.) A <em>morphism</em> is{' '}
          <strong>birational</strong> if it is birational as a rational map. (Note that the
          “inverse” to a birational morphism may be only a rational map, not a morphism.)
        </p>
      </Definition>

      <p>
        We say <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are{' '}
        <strong>birational</strong> (to each other) if there exists a birational map{' '}
        <M>{String.raw`X \dashrightarrow Y`}</M>. If <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> are irreducible, then birational maps induce isomorphisms of function
        fields. The fact that maps of function fields correspond to rational maps in the opposite
        direction for integral finite type <M>{String.raw`k`}</M>-schemes, to be proved in
        Proposition 6.5.7, shows that a map between integral finite type{' '}
        <M>{String.raw`k`}</M>-schemes that induces an isomorphism of function fields is birational.
        An integral finite type <M>{String.raw`k`}</M>-scheme is said to be{' '}
        <strong>rational</strong> if it is birational to <M>{String.raw`\A^n_k`}</M> for some{' '}
        <M>{String.raw`n`}</M>.
      </p>

      <Proposition num="6.5.5">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are reduced schemes. Then{' '}
            <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are birational if and only if there is
            a dense open subscheme <M>{String.raw`U`}</M> of <M>{String.raw`X`}</M> and a dense open
            subscheme <M>{String.raw`V`}</M> of <M>{String.raw`Y`}</M> such that{' '}
            <M>{String.raw`U \cong V`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        Proposition 6.5.5 tells you how to think of birational maps. Just as a rational map is a
        “mostly defined function”, two birational reduced schemes are “mostly isomorphic”. For
        example, a reduced finite type <M>{String.raw`k`}</M>-scheme (such as a reduced affine
        variety over <M>{String.raw`k`}</M>) is rational if it has a dense open subscheme isomorphic
        to an open subscheme of <M>{String.raw`\A^n_k`}</M>.
      </p>

      <Proof>
        <p>The “if” direction is trivial, so we prove the “only if” direction.</p>
        <p>
          <em>Step 1.</em> Because <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are birational,
          we can find some dense open subschemes <M>{String.raw`X_1 \subset X`}</M> and{' '}
          <M>{String.raw`Y_1 \subset Y`}</M>, along with{' '}
          <M>{String.raw`F\colon X_1 \to Y`}</M> and <M>{String.raw`G\colon Y_1 \to X`}</M> whose
          composition in either order is the identity morphism on <em>some</em> dense open subscheme
          where it makes sense. Replace <M>{String.raw`X_1`}</M> and{' '}
          <M>{String.raw`Y_1`}</M> by those dense open subschemes.
        </p>
        <p>
          We have thus found dense open subschemes <M>{String.raw`X_1 \subset X`}</M> and{' '}
          <M>{String.raw`Y_1 \subset Y`}</M>, along with morphisms{' '}
          <M>{String.raw`F\colon X_1 \to Y`}</M> and <M>{String.raw`G\colon Y_1 \to X`}</M>, whose
          composition in either order is the identity on the open subset where it is defined. (More
          precisely, if <M>{String.raw`X_2 = F^{-1}(Y_1)`}</M>, and{' '}
          <M>{String.raw`Y_2 = G^{-1}(X_1)`}</M>, then{' '}
          <M>{String.raw`G \circ F|_{X_2} = \id_{X_2}`}</M>, and{' '}
          <M>{String.raw`F \circ G|_{Y_2} = \id_{Y_2}`}</M>.)
        </p>
        <p>
          <em>Step 2.</em> For <M>{String.raw`n > 1`}</M>, inductively define{' '}
          <M>{String.raw`X_{n+1} = F^{-1}(Y_n)`}</M> and{' '}
          <M>{String.raw`Y_{n+1} = G^{-1}(X_n)`}</M>. Informally, <M>{String.raw`X_n`}</M> is the
          (dense) open subset of points of <M>{String.raw`X`}</M> that can be mapped{' '}
          <M>{String.raw`n`}</M> times by <M>{String.raw`F`}</M> and{' '}
          <M>{String.raw`G`}</M> alternately, and analogously for <M>{String.raw`Y_n`}</M>. Define{' '}
          <M>{String.raw`X_\infty = \cap_{n \ge 1} X_n`}</M>, and{' '}
          <M>{String.raw`Y_\infty = \cap_{n \ge 1} Y_n`}</M>. Then{' '}
          <M>{String.raw`X_\infty = X_2`}</M>, as <M>{String.raw`G \circ F`}</M> is the identity on{' '}
          <M>{String.raw`X_2`}</M> (so any point of <M>{String.raw`X_2`}</M> can be acted on by{' '}
          <M>{String.raw`F`}</M> and <M>{String.raw`G`}</M> alternately any number of times), and
          similarly <M>{String.raw`Y_\infty = Y_2`}</M>. Thus <M>{String.raw`F`}</M> and{' '}
          <M>{String.raw`G`}</M> define maps between <M>{String.raw`X_2`}</M> and{' '}
          <M>{String.raw`Y_2`}</M>, and these are inverse maps by assumption.
        </p>
      </Proof>

      <p>
        <RunIn>6.5.6. Rational maps of irreducible varieties.</RunIn>
      </p>

      <Proposition num="6.5.7">
        <p>
          <em>
            Suppose <M>{String.raw`X`}</M> is an integral <M>{String.raw`k`}</M>-scheme and{' '}
            <M>{String.raw`Y`}</M> is an integral finite type <M>{String.raw`k`}</M>-scheme, and we
            are given an extension of function fields{' '}
            <M>{String.raw`\varphi^\sharp\colon K(Y) \hookrightarrow K(X)`}</M> preserving{' '}
            <M>{String.raw`k`}</M>. Then there exists a dominant rational map of{' '}
            <M>{String.raw`k`}</M>-schemes{' '}
            <M>{String.raw`\varphi\colon X \dashrightarrow Y`}</M> inducing{' '}
            <M>{String.raw`\varphi^\sharp`}</M>.
          </em>
        </p>
      </Proposition>

      <Proof>
        <p>
          By replacing <M>{String.raw`Y`}</M> with an open subset, we may assume that{' '}
          <M>{String.raw`Y`}</M> is affine, say <M>{String.raw`\Spec B`}</M>, where{' '}
          <M>{String.raw`B`}</M> is generated over <M>{String.raw`k`}</M> by finitely many elements{' '}
          <M>{String.raw`y_1, \ldots, y_n`}</M>. Since we only need to define{' '}
          <M>{String.raw`\varphi`}</M> on an open subset of <M>{String.raw`X`}</M>, we may similarly
          assume that <M>{String.raw`X = \Spec A`}</M> is affine. Then{' '}
          <M>{String.raw`\varphi^\sharp`}</M> gives an inclusion{' '}
          <M>{String.raw`\varphi^\sharp\colon B \hookrightarrow K(A)`}</M>. Write{' '}
          <M>{String.raw`\varphi^\sharp(y_i)`}</M> as <M>{String.raw`f_i/g_i`}</M>{' '}
          <M>{String.raw`(f_i, g_i \in A)`}</M>, and let{' '}
          <M>{String.raw`g := \prod g_i`}</M>. Then <M>{String.raw`\varphi^\sharp`}</M> further
          induces an inclusion <M>{String.raw`B \hookrightarrow A_g`}</M>. Therefore{' '}
          <M>{String.raw`\varphi\colon \Spec A_g \to \Spec B`}</M> induces{' '}
          <M>{String.raw`\varphi^\sharp`}</M>. The morphism <M>{String.raw`\varphi`}</M> is dominant
          because the inverse image of the zero ideal under the inclusion{' '}
          <M>{String.raw`B \hookrightarrow A_g`}</M> is the zero ideal, so{' '}
          <M>{String.raw`\varphi`}</M> takes the generic point of <M>{String.raw`X`}</M> to the
          generic point of <M>{String.raw`Y`}</M>.
        </p>
      </Proof>

      <Exercise num="6.5.C">
        <p>
          Let <M>{String.raw`K`}</M> be a finitely generated{' '}
          <C id="field-extension">field extension</C> of <M>{String.raw`k`}</M>. (Recall that a
          field extension <M>{String.raw`K`}</M> over <M>{String.raw`k`}</M> is{' '}
          <strong>finitely generated</strong> if there is a finite “generating set”{' '}
          <M>{String.raw`x_1, \ldots, x_n`}</M> in <M>{String.raw`K`}</M> such that every element of{' '}
          <M>{String.raw`K`}</M> can be written as a rational function in{' '}
          <M>{String.raw`x_1, \ldots, x_n`}</M> with coefficients in{' '}
          <M>{String.raw`k`}</M>.) Show that there exists an irreducible affine{' '}
          <M>{String.raw`k`}</M>-variety with function field <M>{String.raw`K`}</M>. (Hint: Consider
          the map <M>{String.raw`k[t_1, \ldots, t_n] \to K`}</M> given by{' '}
          <M>{String.raw`t_i \mapsto x_i`}</M>, and show that the kernel is a prime ideal{' '}
          <M>{String.raw`\fp`}</M>, and that <M>{String.raw`k[t_1, \ldots, t_n]/\fp`}</M> has
          fraction field <M>{String.raw`K`}</M>. Interpreted geometrically: consider the map{' '}
          <M>{String.raw`\Spec K \to \Spec k[t_1, \ldots, t_n]`}</M> given by the ring map{' '}
          <M>{String.raw`t_i \mapsto x_i`}</M>, and take the closure of the one-point image.)
        </p>
      </Exercise>

      <Exercise num="6.5.D">
        <p>Describe equivalences of categories among the following.</p>
        <ul className="ml-6 list-disc space-y-1">
          <li>
            (a) the category with objects “integral <M>{String.raw`k`}</M>-varieties”, and morphisms
            “dominant rational maps defined over <M>{String.raw`k`}</M>”;
          </li>
          <li>
            (b) the category with objects “integral <em>affine</em>{' '}
            <M>{String.raw`k`}</M>-varieties”, and morphisms “dominant rational maps defined over{' '}
            <M>{String.raw`k`}</M>”; and
          </li>
          <li>
            (c) the opposite (“arrows-reversed”) category with objects “finitely generated field
            extensions of <M>{String.raw`k`}</M>”, and morphisms “inclusions extending the identity
            on <M>{String.raw`k`}</M>”.
          </li>
        </ul>
      </Exercise>

      <p>
        In particular, an integral affine <M>{String.raw`k`}</M>-variety{' '}
        <M>{String.raw`X`}</M> is rational if its function field <M>{String.raw`K(X)`}</M> is a{' '}
        <C id="transcendence-degree">purely transcendental</C> extension of{' '}
        <M>{String.raw`k`}</M>, i.e.,{' '}
        <M>{String.raw`K(X) \cong k(x_1, \ldots, x_n)`}</M> for some <M>{String.raw`n`}</M>. (This
        needs to be said more precisely: the map{' '}
        <M>{String.raw`k \hookrightarrow K(X)`}</M> induced by{' '}
        <M>{String.raw`X \to \Spec k`}</M> should agree with the “obvious” map{' '}
        <M>{String.raw`k \hookrightarrow k(x_1, \ldots, x_n)`}</M> under this isomorphism.)
      </p>

      <p>
        <RunIn>6.5.8. More examples of rational maps.</RunIn>
      </p>

      <p>
        A recurring theme in these examples is that domains of definition of rational maps to
        projective schemes extend over regular <C id="codimension">codimension</C> one points. We
        will make this precise in the Curve-to-Projective Extension{' '}
        <Ref to="/ch16#n16.5.1">Theorem 16.5.1</Ref>, when we discuss curves.
      </p>

      <p>
        The first example is the classical formula for Pythagorean triples. Suppose you are looking
        for rational points on the circle <M>{String.raw`C`}</M> given by{' '}
        <M>{String.raw`x^2 + y^2 = 1`}</M> (<Ref to="/ch06#fig6.1">Figure 6.1</Ref>). One rational
        point is{' '}
        <M>{String.raw`p = (1,0)`}</M>. If <M>{String.raw`q`}</M> is another rational point, then{' '}
        <M>{String.raw`pq`}</M> is a line of rational (non-infinite) slope. This gives a rational map
        from the conic <M>{String.raw`C`}</M> (now interpreted as{' '}
        <M>{String.raw`\Spec \Q[x,y]/(x^2+y^2-1)`}</M>) to <M>{String.raw`\A^1_{\Q}`}</M>, given by{' '}
        <M>{String.raw`(x,y) \mapsto y/(x-1)`}</M>. (Something subtle just happened: we were talking
        about <M>{String.raw`\Q`}</M>-points on a circle, and ended up with a rational map of
        schemes.)
      </p>

      <Fig id="6.1" />

      <Expand kind="widget" title="Sweep the line and collect the triples">
        <p>
          Figure 6.1 is a machine: feed it a rational slope, and a rational point on the circle
          falls out. The birational map is the machine and its inverse.
        </p>
        <PythagorasWidget />
      </Expand>

      <p>
        Conversely, given a line of slope <M>{String.raw`m`}</M> through <M>{String.raw`p`}</M>,
        where <M>{String.raw`m`}</M> is rational, we can recover <M>{String.raw`q`}</M> by solving
        the equations <M>{String.raw`y = m(x-1)`}</M>,{' '}
        <M>{String.raw`x^2 + y^2 = 1`}</M>. We substitute the first equation into the second, to get
        a quadratic equation in <M>{String.raw`x`}</M>. We know that we will have a solution{' '}
        <M>{String.raw`x = 1`}</M> (because the line meets the circle at{' '}
        <M>{String.raw`(x,y) = (1,0)`}</M>), so we expect to be able to factor this out, and find the
        other factor. This indeed works:
      </p>

      <MD>{String.raw`\begin{array}{rrcl}
& x^2 + (m(x-1))^2 & = & 1\\
\Longrightarrow & (m^2+1)x^2 + (-2m^2)x + (m^2-1) & = & 0\\
\Longrightarrow & (x-1)\bigl((m^2+1)x - (m^2-1)\bigr) & = & 0
\end{array}`}</MD>

      <p>
        The other solution is <M>{String.raw`x = (m^2-1)/(m^2+1)`}</M>, which gives{' '}
        <M>{String.raw`y = -2m/(m^2+1)`}</M>. Thus we get a birational map between the conic{' '}
        <M>{String.raw`C`}</M> and <M>{String.raw`\A^1`}</M> with coordinate{' '}
        <M>{String.raw`m`}</M>, given by{' '}
        <M>{String.raw`f\colon (x,y) \mapsto y/(x-1)`}</M> (which is defined for{' '}
        <M>{String.raw`x \ne 1`}</M>), and with inverse rational map given by{' '}
        <M>{String.raw`m \mapsto ((m^2-1)/(m^2+1),\, -2m/(m^2+1))`}</M> (which is defined away from{' '}
        <M>{String.raw`m^2 + 1 = 0`}</M>).
      </p>

      <p>
        We can extend this to a rational map{' '}
        <M>{String.raw`C \dashrightarrow \P^1_{\Q}`}</M> via the “inclusion”{' '}
        <M>{String.raw`\A^1_{\Q} \to \P^1_{\Q}`}</M> (which we later call an open embedding). Then{' '}
        <M>{String.raw`f`}</M> is given by{' '}
        <M>{String.raw`(x,y) \mapsto [y, x-1]`}</M>. We then have an interesting question: what is
        the domain of definition of <M>{String.raw`f`}</M>? It appears to be defined everywhere
        except for where <M>{String.raw`y = x-1 = 0`}</M>, i.e., everywhere but{' '}
        <M>{String.raw`p`}</M>. But in fact it can be extended over <M>{String.raw`p`}</M>! Note
        that <M>{String.raw`(x,y) \mapsto [x+1, -y]`}</M> (where{' '}
        <M>{String.raw`(x,y) \ne (-1,0)`}</M>) agrees with <M>{String.raw`f`}</M> on their common
        domains of definition, as{' '}
        <M>{String.raw`[x+1, -y] = [y, x-1]`}</M>. Hence this rational map can be extended farther
        than we at first thought. This will be a special case of the Curve-to-Projective Extension{' '}
        <Ref to="/ch16#n16.5.1">Theorem 16.5.1</Ref>.
      </p>

      <Expand kind="widget" title="Two formulas patch over the missing point">
        <p>
          Neither formula is defined everywhere, but their domains of definition together cover the
          circle, and they agree where both live. That is precisely how a rational map to projective
          space gets extended.
        </p>
        <DomainOfDefinitionWidget />
      </Expand>

      <Exercise num="6.5.E">
        <p>Use the above to find a “formula” yielding all Pythagorean triples.</p>
      </Exercise>

      <Exercise num="6.5.F">
        <p>
          Show that the conic <M>{String.raw`x^2 + y^2 = z^2`}</M> in{' '}
          <M>{String.raw`\P^2_k`}</M> is isomorphic to <M>{String.raw`\P^1_k`}</M> for any field{' '}
          <M>{String.raw`k`}</M> of <C id="characteristic-of-a-field">characteristic</C> not 2.
          (Aside: What happens in characteristic 2?)
        </p>
      </Exercise>

      <p>
        <RunIn>6.5.9.</RunIn> In fact, any conic in <M>{String.raw`\P^2_k`}</M> with a{' '}
        <M>{String.raw`k`}</M>-valued point (i.e., a point with residue field{' '}
        <M>{String.raw`k`}</M>) of rank 3 (after base change to{' '}
        <M>{String.raw`\overline{k}`}</M>, so “rank” makes sense, see{' '}
        <Ref to="/ch05#n5.4.J">Exercise 5.4.J</Ref>) is isomorphic to{' '}
        <M>{String.raw`\P^1_k`}</M>. (The hypothesis of having a{' '}
        <M>{String.raw`k`}</M>-valued point is certainly necessary:{' '}
        <M>{String.raw`x^2 + y^2 + z^2 = 0`}</M> over <M>{String.raw`k = \R`}</M> is a conic that is
        not isomorphic to <M>{String.raw`\P^1_k`}</M>.
      </p>

      <Exercise num="6.5.G">
        <p>
          Find all rational solutions to <M>{String.raw`y^2 = x^3 + x^2`}</M>, by finding a
          birational map to <M>{String.raw`\A^1_{\Q}`}</M>, mimicking what worked with the conic.
          Hint: what point should you project from? (In{' '}
          <Ref to="/ch19#n19.10.F">Exercise 19.10.F</Ref>, we will see that these points form a
          group, and that this is a degenerate elliptic curve.)
        </p>
      </Exercise>

      <p>
        You will obtain a rational map to <M>{String.raw`\P^1_{\Q}`}</M> that is not defined over
        the <C id="node">node</C> <M>{String.raw`x = y = 0`}</M>, and <em>cannot</em> be extended
        over this codimension 1 set. This is an example of the limits of our future result, the
        Curve-to-Projective Extension <Ref to="/ch16#n16.5.1">Theorem 16.5.1</Ref>, showing how to
        extend rational maps to projective space over codimension 1 sets: the codimension 1 sets have
        to be <C id="regular-local-ring">regular</C>.
      </p>

      <Expand kind="widget" title="Project the nodal cubic from its node">
        <p>
          Two values of <M>{String.raw`t`}</M> hit the node, so the inverse map has to choose
          between two branches there. Codimension one is not enough; regularity is what the extension
          theorem really needs.
        </p>
        <NodalCubicWidget />
      </Expand>

      <Exercise num="6.5.H">
        <p>
          Use a similar idea to find a birational map from the{' '}
          <C id="quadric">quadric surface</C>{' '}
          <M>{String.raw`Q = \{x^2 + y^2 = w^2 + z^2\} \subset \P^3_{\Q}`}</M> to{' '}
          <M>{String.raw`\P^2_{\Q}`}</M>. Use this to find all rational points on{' '}
          <M>{String.raw`Q`}</M>. (This illustrates a good way of solving Diophantine equations. You
          will find a dense open subset of <M>{String.raw`Q`}</M> that is isomorphic to a dense open
          subset of <M>{String.raw`\P^2`}</M>, where you can easily find all the rational points.
          There will be a closed subset of <M>{String.raw`Q`}</M> where the rational map is not
          defined, or not an isomorphism, but you can deal with this subset in an ad hoc fashion.)
        </p>
      </Exercise>

      <Exercise num="6.5.I" title="the Cremona transformation, a useful classical construction">
        <p>
          Consider the rational map{' '}
          <M>{String.raw`\P^2_k \dashrightarrow \P^2_k`}</M>, given by{' '}
          <M>{String.raw`[x,y,z] \to [1/x, 1/y, 1/z]`}</M>. What is the the domain of definition? (It
          is bigger than the locus where <M>{String.raw`xyz \ne 0`}</M>!) You will observe that you
          can extend it over “codimension 1 sets” (ignoring the fact that we don’t yet know what
          codimension means). This again foreshadows the Curve-to-Projective Extension{' '}
          <Ref to="/ch16#n16.5.1">Theorem 16.5.1</Ref>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Cremona: lines go to conics">
        <CremonaWidget />
      </Expand>

      <p>
        <Stars n={1} />
        <RunIn>6.5.10. Complex curves that are not rational (fun but inessential).</RunIn>
      </p>

      <p>
        We now describe two examples of curves <M>{String.raw`C`}</M> that do not admit a nonconstant
        rational map from <M>{String.raw`\P^1_{\C}`}</M>. (Admittedly, we do not yet know what
        “curve” means, but no matter.) Both proofs are by Fermat’s method of{' '}
        <em>infinite descent</em>. These results can be interpreted (as you will later be able to
        check using <Ref to="/ch17#n17.4.3">Theorem 17.4.3</Ref>) as the fact that these curves have
        no “nontrivial” <M>{String.raw`\C(t)`}</M>-valued points, where by this, we mean that any{' '}
        <M>{String.raw`\C(t)`}</M>-valued point is secretly a{' '}
        <M>{String.raw`\C`}</M>-valued point. You may notice that if you consider the same examples
        with <M>{String.raw`\C(t)`}</M> replaced by <M>{String.raw`\Q`}</M> (and where{' '}
        <M>{String.raw`C`}</M> is a curve over <M>{String.raw`\Q`}</M> rather than{' '}
        <M>{String.raw`\C`}</M>), you get two fundamental questions in number theory and geometry.
        The analog of Exercise 6.5.L is the question of rational points on elliptic curves, and you
        may realize that the analog of Exercise 6.5.J is even more famous. Also, the arithmetic
        analog of Exercise 6.5.L(a) is the “Four Squares Theorem” (there are not four integer squares
        in arithmetic progression), first stated by Fermat. These examples will give you a glimpse of
        how and why facts over number fields are often parallelled by facts over function fields of
        curves. This parallelism is a recurring deep theme in the subject.
      </p>

      <Exercise num="6.5.J">
        <p>
          If <M>{String.raw`n > 2`}</M>, show that <M>{String.raw`\P^1_{\C}`}</M> has no dominant
          rational maps to the “Fermat curve” <M>{String.raw`x^n + y^n = z^n`}</M> in{' '}
          <M>{String.raw`\P^2_{\C}`}</M>. Hint: reduce this to showing that there is no
          “nonconstant” solution <M>{String.raw`(f(t), g(t), h(t))`}</M> to{' '}
          <M>{String.raw`f(t)^n + g(t)^n = h(t)^n`}</M>, where{' '}
          <M>{String.raw`f(t)`}</M>, <M>{String.raw`g(t)`}</M>, and{' '}
          <M>{String.raw`h(t)`}</M> are rational functions in <M>{String.raw`t`}</M> (that is,
          elements of <M>{String.raw`\C(t)`}</M>). By clearing denominators, reduce this to showing
          that there is no nonconstant solution where{' '}
          <M>{String.raw`f(t)`}</M>, <M>{String.raw`g(t)`}</M>, and{' '}
          <M>{String.raw`h(t)`}</M> are relatively prime polynomials. For this, assume there is a
          solution, and consider one of the lowest positive degree. Then use the fact that{' '}
          <M>{String.raw`\C[t]`}</M> is a{' '}
          <C id="unique-factorization-domain">unique factorization domain</C>, and{' '}
          <M>{String.raw`h(t)^n - g(t)^n = \prod_{i=1}^{n}(h(t) - \zeta^i g(t))`}</M>, where{' '}
          <M>{String.raw`\zeta`}</M> is a primitive <M>{String.raw`n`}</M>th root of unity. Argue
          that each <M>{String.raw`h(t) - \zeta^i g(t)`}</M> is an{' '}
          <M>{String.raw`n`}</M>th power. Then use
        </p>
        <MD>{String.raw`(h(t) - g(t)) + \alpha\,(h(t) - \zeta g(t)) = \beta\left(h(t) - \zeta^2 g(t)\right)`}</MD>
        <p>
          for suitably chosen <M>{String.raw`\alpha`}</M> and{' '}
          <M>{String.raw`\beta`}</M> to get a solution of smaller degree. (How does this argument
          fail for <M>{String.raw`n = 2`}</M>?)
        </p>
      </Exercise>

      <Exercise num="6.5.K">
        <p>
          Give two smooth complex curves <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> so that
          no nonempty open subset of <M>{String.raw`X`}</M> is isomorphic to a nonempty open subset
          of <M>{String.raw`Y`}</M>. (Try not to be bothered by the fact that we have not yet defined
          “smoothness”.) Hint: <Ref to="/ch06#n6.5.J">Exercise 6.5.J</Ref>.
        </p>
      </Exercise>

      <Exercise num="6.5.L">
        <p>
          Suppose <M>{String.raw`a`}</M>, <M>{String.raw`b`}</M>, and{' '}
          <M>{String.raw`c`}</M> are distinct complex numbers. By the following steps, show that if{' '}
          <M>{String.raw`x(t)`}</M> and <M>{String.raw`y(t)`}</M> are two rational functions of{' '}
          <M>{String.raw`t`}</M> such that
        </p>
        <EqTag tag="6.5.10.1">{String.raw`y(t)^2 = (x(t) - a)(x(t) - b)(x(t) - c),`}</EqTag>
        <p>
          then <M>{String.raw`x(t)`}</M> and <M>{String.raw`y(t)`}</M> are constants{' '}
          <M>{String.raw`(x(t), y(t) \in \C)`}</M>. (Here <M>{String.raw`\C`}</M> may be replaced by
          any field <M>{String.raw`K`}</M> of characteristic not 2; slight extra care is needed if{' '}
          <M>{String.raw`K`}</M> is not{' '}
          <C id="algebraically-closed-field">algebraically closed</C>.)
        </p>
        <p>
          (a) Suppose <M>{String.raw`P, Q \in \C[t]`}</M> are relatively prime polynomials such that
          four linear combinations of them are perfect squares, no two of which are constant
          multiples of each other. Show that <M>{String.raw`P`}</M> and{' '}
          <M>{String.raw`Q`}</M> are constant (i.e., <M>{String.raw`P, Q \in \C`}</M>). Hint: By
          renaming <M>{String.raw`P`}</M> and <M>{String.raw`Q`}</M>, show that you may assume that
          the perfect squares are{' '}
          <M>{String.raw`P`}</M>, <M>{String.raw`Q`}</M>, <M>{String.raw`P - Q`}</M>,{' '}
          <M>{String.raw`P - \lambda Q`}</M> (for some{' '}
          <M>{String.raw`\lambda \in \C`}</M>). Define <M>{String.raw`u`}</M> and{' '}
          <M>{String.raw`v`}</M> to be square roots of <M>{String.raw`P`}</M> and{' '}
          <M>{String.raw`Q`}</M> respectively. Show that{' '}
          <M>{String.raw`u - v`}</M>, <M>{String.raw`u + v`}</M>,{' '}
          <M>{String.raw`u - \sqrt{\lambda}v`}</M>, <M>{String.raw`u + \sqrt{\lambda}v`}</M> are
          perfect squares, and that <M>{String.raw`u`}</M> and <M>{String.raw`v`}</M> are relatively
          prime. If <M>{String.raw`P`}</M> and <M>{String.raw`Q`}</M> are not both constant, note
          that{' '}
          <M>{String.raw`0 < \max(\deg u, \deg v) < \max(\deg P, \deg Q)`}</M>. Assume from the start
          that <M>{String.raw`P`}</M> and <M>{String.raw`Q`}</M> were chosen as a counterexample
          with minimal <M>{String.raw`\max(\deg P, \deg Q)`}</M> to obtain a contradiction. (Aside:
          It is possible to have <em>three</em> distinct linear combinations that are perfect
          squares. Such examples essentially correspond to primitive Pythagorean triples in{' '}
          <M>{String.raw`\C(t)`}</M> — can you see how?)
        </p>
        <p>
          (b) Suppose <M>{String.raw`(x, y) = (p/q, r/s)`}</M> is a solution to (6.5.10.1), where{' '}
          <M>{String.raw`p, q, r, s \in \C[t]`}</M>, and{' '}
          <M>{String.raw`p/q`}</M> and <M>{String.raw`r/s`}</M> are in lowest terms. Clear
          denominators to show that{' '}
          <M>{String.raw`r^2q^3 = s^2(p-aq)(p-bq)(p-cq)`}</M>. Show that{' '}
          <M>{String.raw`s^2 | q^3`}</M> and <M>{String.raw`q^3 | s^2`}</M>, and hence that{' '}
          <M>{String.raw`s^2 = \delta q^3`}</M> for some{' '}
          <M>{String.raw`\delta \in \C`}</M>. From{' '}
          <M>{String.raw`r^2 = \delta(p-aq)(p-bq)(p-cq)`}</M>, show that{' '}
          <M>{String.raw`(p-aq)`}</M>, <M>{String.raw`(p-bq)`}</M>,{' '}
          <M>{String.raw`(p-cq)`}</M> are perfect squares. Show that{' '}
          <M>{String.raw`q`}</M> is also a perfect square, and then apply part (a).
        </p>
      </Exercise>

      <p>
        A much better geometric approach to Exercises 6.5.J and 6.5.L is given in{' '}
        <Ref to="/ch21#n21.7.H">Exercise 21.7.H</Ref>.
      </p>
    </Section>
  )
}
