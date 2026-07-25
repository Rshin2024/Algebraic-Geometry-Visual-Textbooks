import {
  Section, M, MD, C, Expand, Definition, Proposition, Proof, Exercise, Remark, Example,
  RunIn, Ref, Cite, Stars, Diagram,
} from '@/ui'
import {
  VanishingPullsBackWidget, LocalizationSquareWidget, ProjectiveChartsWidget,
  AValuedPointsWidget, CrushedTangentVectorWidget,
} from './widgets'

export default function S63() {
  return (
    <Section num="6.3" title="From locally ringed spaces to morphisms of schemes">
      <p>
        In order to prove that morphisms behave in a way we hope, we will use the notion of a{' '}
        <em>locally ringed space</em>. It will not be used later, although it is useful elsewhere in
        geometry. The notion of locally ringed spaces (and maps between them) is inspired by what we
        know about manifolds (see <Ref to="/ch03#n3.1.B">Exercise 3.1.B</Ref>). If{' '}
        <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of manifolds, with{' '}
        <M>{String.raw`\pi(p) = q`}</M>, and <M>{String.raw`f`}</M> is a function on{' '}
        <M>{String.raw`Y`}</M> vanishing at <M>{String.raw`q`}</M>, then the pulled back function{' '}
        <M>{String.raw`\pi^\sharp(f)`}</M> on <M>{String.raw`X`}</M> should vanish on{' '}
        <M>{String.raw`p`}</M>. Put differently: <C id="germ">germs</C> of functions (at{' '}
        <M>{String.raw`q \in Y`}</M>) vanishing at <M>{String.raw`q`}</M> should pull back to germs
        of functions (at <M>{String.raw`p \in X`}</M>) vanishing at <M>{String.raw`p`}</M>.
      </p>

      <Definition num="6.3.1">
        <p>
          Recall (<Ref to="/ch04#s4.3">Definition 4.3.6</Ref>) that a{' '}
          <em>locally ringed space</em> is a ringed space <M>{String.raw`(X, \sO_X)`}</M> such that
          the stalks <M>{String.raw`\sO_{X,p}`}</M> are all{' '}
          <C id="local-ring">local rings</C>. A{' '}
          <strong>morphism of locally ringed spaces</strong>{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of ringed spaces such that the
          induced map of stalks{' '}
          <M>{String.raw`\pi^\sharp\colon \sO_{Y,q} \to \sO_{X,p}`}</M> (
          <Ref to="/ch06#n6.2.C">Exercise 6.2.C</Ref>) sends the{' '}
          <C id="maximal-ideal">maximal ideal</C> of the former into the maximal ideal of the latter
          (a <strong>“morphism of local rings”</strong>). This means something rather concrete and
          intuitive: “if <M>{String.raw`p \mapsto q`}</M>, and <M>{String.raw`g`}</M> is a function
          vanishing at <M>{String.raw`q`}</M>, then it will pull back to a function vanishing at{' '}
          <M>{String.raw`p`}</M>.” (Side Remark: you would also want: “if{' '}
          <M>{String.raw`p \mapsto q`}</M>, and <M>{String.raw`g`}</M> is a function{' '}
          <em>not</em> vanishing at <M>{String.raw`q`}</M>, then it will pull back to a function{' '}
          <em>not</em> vanishing at <M>{String.raw`p`}</M>.” This follows from our definition — can
          you see why?) Note that locally ringed spaces form a category.
        </p>
      </Definition>

      <Expand kind="widget" title="Watch the two vanishing conditions move together">
        <p>
          The condition is a hinge: it forces the point where a function vanishes downstairs to be
          exactly the point where its pullback vanishes upstairs. Slide the two parameters and try to
          get one readout to hit zero without the other.
        </p>
        <VanishingPullsBackWidget />
      </Expand>

      <p>
        To summarize: we use the notion of locally ringed space only to define morphisms of schemes,
        and to show that morphisms have reasonable properties. The main things you need to remember
        about locally ringed spaces are (i) that the functions have values at points, and (ii) that
        given a map of locally ringed spaces, the pullback of where a function vanishes is precisely
        where the pulled back function vanishes.
      </p>

      <Exercise num="6.3.A">
        <p>
          Show that morphisms of locally ringed spaces glue (cf.{' '}
          <Ref to="/ch06#n6.2.A">Exercise 6.2.A</Ref>). (Hint: your solution to Exercise 6.2.A may
          work without change.)
        </p>
      </Exercise>

      <Exercise num="6.3.B" title="easy important">
        <p>
          (a) Show that <M>{String.raw`\Spec A`}</M> is a locally ringed space. (Hint:{' '}
          <Ref to="/ch04#n4.3.F">Exercise 4.3.F</Ref>.)
        </p>
        <p>
          (b) Show that the morphism of ringed spaces{' '}
          <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M> defined by a ring morphism{' '}
          <M>{String.raw`\pi^\sharp\colon B \to A`}</M> (
          <Ref to="/ch06#n6.2.D">Exercise 6.2.D</Ref>) is a morphism of locally ringed spaces.
        </p>
      </Exercise>

      <Proposition num="6.3.2" title="Key">
        <p>
          <em>
            If <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M> is a morphism of locally ringed
            spaces then it is the morphism of locally ringed spaces induced by the map{' '}
            <M>{String.raw`\pi^\sharp\colon B = \Gamma(\Spec B, \sO_{\Spec B}) \to \Gamma(\Spec A, \sO_{\Spec A}) = A`}</M>{' '}
            as in Exercise 6.3.B(b).
          </em>
        </p>
      </Proposition>

      <p>
        (Aside: <Ref to="/ch04#n4.3.A">Exercise 4.3.A</Ref> is a special case of Key
        Proposition 6.3.2. You should look back at your solution to Exercise 4.3.A, and see where you
        implicitly used ideas about locally ringed spaces.)
      </p>

      <Proof>
        <p>
          Suppose <M>{String.raw`\pi\colon \Spec A \to \Spec B`}</M> is a morphism of locally ringed
          spaces. We wish to show that it is determined by its map on global sections{' '}
          <M>{String.raw`\pi^\sharp\colon B \to A`}</M>. We first need to check that the map of
          points is determined by global sections. Now a point <M>{String.raw`p`}</M> of{' '}
          <M>{String.raw`\Spec A`}</M> can be identified with the prime ideal of global functions
          vanishing on it. The image point <M>{String.raw`\pi(p)`}</M> in{' '}
          <M>{String.raw`\Spec B`}</M> can be interpreted as the unique point{' '}
          <M>{String.raw`q`}</M> of <M>{String.raw`\Spec B`}</M>, where the functions vanishing at{' '}
          <M>{String.raw`q`}</M> are precisely those that pull back to functions vanishing at{' '}
          <M>{String.raw`p`}</M>. (Here we use the fact that <M>{String.raw`\pi`}</M> is a map of
          locally ringed spaces.) This is precisely the way in which the map of sets{' '}
          <M>{String.raw`\Spec A \to \Spec B`}</M> induced by a ring map{' '}
          <M>{String.raw`B \to A`}</M> was defined (<Ref to="/ch03#s3.2">§3.2.9</Ref>).
        </p>
        <p>
          Note in particular that if <M>{String.raw`b \in B`}</M>,{' '}
          <M>{String.raw`\pi^{-1}(D(b)) = D(\pi^\sharp b)`}</M>, again using the hypothesis that{' '}
          <M>{String.raw`\pi`}</M> is a morphism of locally ringed spaces.
        </p>
        <p>
          It remains to show that{' '}
          <M>{String.raw`\pi^\sharp\colon \sO_{\Spec B} \to \pi_*\sO_{\Spec A}`}</M> is the morphism
          of sheaves given by <Ref to="/ch06#n6.2.D">Exercise 6.2.D</Ref> (cf. Exercise 6.3.B(b)).
          It suffices to check this on the distinguished base (
          <Ref to="/ch02#n2.5.C">Exercise 2.5.C(a)</Ref>). We now want to check that for any map of
          locally ringed spaces inducing the map of sheaves{' '}
          <M>{String.raw`\sO_{\Spec B} \to \pi_*\sO_{\Spec A}`}</M>, the map of sections on any
          distinguished open set <M>{String.raw`D(b) \subset \Spec B`}</M> is determined by the map
          of global sections <M>{String.raw`B \to A`}</M>.
        </p>
        <p>Consider the commutative diagram</p>
        <MD>{String.raw`\begin{array}{ccccccc}
B & = & \Gamma(\Spec B, \sO_{\Spec B}) & \xrightarrow{\ \pi^\sharp_{\Spec B}\ } & \Gamma(\Spec A, \sO_{\Spec A}) & = & A\\
 & & \Big\downarrow{\scriptstyle \operatorname{res}_{\Spec B,\, D(b)}} & & \Big\downarrow{\scriptstyle \operatorname{res}_{\Spec A,\, D(\pi^\sharp b)}} & & \\
B_b & = & \Gamma(D(b), \sO_{\Spec B}) & \xrightarrow{\ \pi^\sharp_{D(b)}\ } & \Gamma(D(\pi^\sharp b), \sO_{\Spec A}) & = & A_{\pi^\sharp b} = A \otimes_B B_b.
\end{array}`}</MD>
        <p>
          The vertical arrows (restrictions to distinguished open sets) are localizations by{' '}
          <M>{String.raw`b`}</M>, so the lower horizontal map{' '}
          <M>{String.raw`\pi^\sharp_{D(b)}`}</M> is determined by the upper map (it is just
          localization by <M>{String.raw`b`}</M>).
        </p>
      </Proof>

      <Expand kind="widget" title="Turn the crank on the localization square">
        <p>
          Choose the element <M>{String.raw`b`}</M> and watch all four corners follow. Nothing in
          the bottom row is a free choice: it is the top row, localized.
        </p>
        <LocalizationSquareWidget />
      </Expand>

      <p>We are ready for our definition.</p>

      <Definition num="6.3.3">
        <p>
          If <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> are schemes, then a morphism{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> as locally ringed spaces is called a{' '}
          <strong>morphism of schemes</strong>. We have thus defined the{' '}
          <strong>category of schemes</strong>, which we denote{' '}
          <M>{String.raw`\mathit{Sch}`}</M>. (We then have notions of{' '}
          <strong>isomorphism</strong> — just the same as before,{' '}
          <Ref to="/ch04#s4.3">§4.3.6</Ref> — and <strong>automorphism</strong>. The{' '}
          <em>target</em> <M>{String.raw`Y`}</M> of <M>{String.raw`\pi`}</M> is sometimes called the{' '}
          <strong>base scheme</strong> or the <strong>base</strong>, when we are interpreting{' '}
          <M>{String.raw`\pi`}</M> as a “family of schemes parametrized by{' '}
          <M>{String.raw`Y`}</M>” — this may become clearer once we have defined the fibers of
          morphisms in <Ref to="/ch09#s9.3">§9.3.2</Ref>.)
        </p>
      </Definition>

      <p>
        The definition in terms of locally ringed spaces easily implies Tentative
        Definition 6.2.2:
      </p>

      <Exercise num="6.3.C" title="important">
        <p>
          Show that a morphism of schemes <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of
          ringed spaces that looks locally like morphisms of affine schemes. Precisely, if{' '}
          <M>{String.raw`\Spec A`}</M> is an affine open subset of <M>{String.raw`X`}</M> and{' '}
          <M>{String.raw`\Spec B`}</M> is an affine open subset of <M>{String.raw`Y`}</M>, and{' '}
          <M>{String.raw`\pi(\Spec A) \subset \Spec B`}</M>, then the induced morphism of ringed
          spaces is a morphism of affine schemes. (In case it helps, note: if{' '}
          <M>{String.raw`W \subset X`}</M> and <M>{String.raw`Y \subset Z`}</M> are both open
          embeddings of ringed spaces, then any morphism of ringed spaces{' '}
          <M>{String.raw`X \to Y`}</M> induces a morphism of ringed spaces{' '}
          <M>{String.raw`W \to Z`}</M>, by composition{' '}
          <M>{String.raw`W \to X \to Y \to Z`}</M>.) Show that it suffices to check on a set{' '}
          <M>{String.raw`(\Spec A_i, \Spec B_i)`}</M> where the <M>{String.raw`\Spec A_i`}</M> form
          an open cover of <M>{String.raw`X`}</M> and the <M>{String.raw`\Spec B_i`}</M> form an
          open cover of <M>{String.raw`Y`}</M>.
        </p>
      </Exercise>

      <p>
        In practice, we will use the affine cover interpretation, and forget completely about
        locally ringed spaces. In particular, put imprecisely, the category of affine schemes is the
        category of rings with the arrows reversed. More precisely:
      </p>

      <Exercise num="6.3.D">
        <p>
          Show that the category of rings and the opposite category of affine schemes are{' '}
          <C id="equivalence-of-categories">equivalent</C> (see{' '}
          <Ref to="/ch01#s1.2">§1.2.21</Ref> to read about equivalence of categories).
        </p>
      </Exercise>

      <p>
        In particular: there can be many different maps from one point to another! For example, here
        are two different maps from the point <M>{String.raw`\Spec \C`}</M> to the point{' '}
        <M>{String.raw`\Spec \C`}</M>: the identity (corresponding to the identity{' '}
        <M>{String.raw`\C \to \C`}</M>), and complex conjugation. (There are even more such maps!)
      </p>

      <p>
        It is clear (from the corresponding facts about locally ringed spaces) that morphisms glue (
        <Ref to="/ch06#n6.3.A">Exercise 6.3.A</Ref>), and the composition of two morphisms is a
        morphism. Isomorphisms in this category are precisely what we defined them to be earlier (
        <Ref to="/ch04#s4.3">§4.3.6</Ref>).
      </p>

      <Exercise num="6.3.E" title="enlightening">
        <p>
          (This exercise can give you some practice with understanding morphisms of schemes by
          cutting up into affine open sets.) Make sense of the following sentence: “
          <M>{String.raw`\A^{n+1}_k \setminus \{\vec{0}\} \to \P^n_k`}</M> given by
        </p>
        <MD>{String.raw`(x_0, x_1, \ldots, x_n) \mapsto [x_0, x_1, \ldots, x_n]`}</MD>
        <p>
          is a morphism of schemes.” Caution: you can’t just say where points go; you have to say
          where functions go. So you may have to divide these up into affines, and describe the
          maps, and check that they glue. (Can you generalize to the case where{' '}
          <M>{String.raw`k`}</M> is replaced by a general ring <M>{String.raw`B`}</M>? See{' '}
          <Ref to="/ch06#n6.3.M">Exercise 6.3.M</Ref> for an answer.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Cut P¹ into two affine charts and glue">
        <p>
          The morphism is not visible all at once: on the chart <M>{String.raw`x_0 \ne 0`}</M> it is
          given by the function <M>{String.raw`x_1/x_0`}</M>, on the chart{' '}
          <M>{String.raw`x_1 \ne 0`}</M> by <M>{String.raw`x_0/x_1`}</M>, and the content of the
          exercise is that these two descriptions of <em>functions</em> agree on the overlap.
        </p>
        <ProjectiveChartsWidget />
      </Expand>

      <p>
        <RunIn>6.3.4. Morphisms to affine schemes.</RunIn>
      </p>

      <p>
        The following result shows that it is easy to describe morphisms to an affine scheme without
        working hard to cover the source with affine open sets.
      </p>

      <Exercise num="6.3.F" title="essential">
        <p>
          Show that morphisms <M>{String.raw`X \to \Spec A`}</M> are in natural bijection with ring
          morphisms <M>{String.raw`A \to \Gamma(X, \sO_X)`}</M>. Hint: Show that this is true when{' '}
          <M>{String.raw`X`}</M> is affine. Use the fact that morphisms glue,{' '}
          <Ref to="/ch06#n6.3.A">Exercise 6.3.A</Ref>. (This is even true in the category of locally
          ringed spaces. You are free to prove it in this generality, but it is easier in the
          category of schemes.)
        </p>
      </Exercise>

      <p>
        In particular, there is a canonical morphism from a scheme to{' '}
        <M>{String.raw`\Spec`}</M> of its ring of global sections. (Warning: Even if{' '}
        <M>{String.raw`X`}</M> is a <C id="finite-type">finite type</C>{' '}
        <M>{String.raw`k`}</M>-scheme, the ring of global sections might be nasty! In particular, it
        might not be finitely generated, see <Ref to="/ch19#s19.11">19.11.13</Ref>.) The canonical
        morphism <M>{String.raw`X \to \Spec \Gamma(X, \sO_X)`}</M> is an isomorphism if and only if{' '}
        <M>{String.raw`X`}</M> is affine (i.e., isomorphic to <M>{String.raw`\Spec A`}</M> for some
        ring <M>{String.raw`A`}</M>), and in this case it is the isomorphism hinted at in{' '}
        <Ref to="/ch04#n4.3.2">Remark 4.3.2</Ref>.
      </p>

      <Exercise num="6.3.G" title="easy">
        <p>
          Show that this definition of <M>{String.raw`A`}</M>-scheme given in{' '}
          <Ref to="/ch06#s6.3">§6.3.7</Ref> agrees with the earlier definition of{' '}
          <Ref to="/ch05#s5.3">§5.3.6</Ref>.
        </p>
      </Exercise>

      <Exercise num="6.3.H" title="easy">
        <p>
          If <M>{String.raw`S_\bullet`}</M> is a finitely generated{' '}
          <C id="graded-ring">graded</C> <M>{String.raw`A`}</M>-algebra, describe a natural
          “structure morphism” <C id="proj"><M>{String.raw`\Proj S_\bullet \to \Spec A`}</M></C>.
        </p>
      </Exercise>

      <Exercise num="6.3.I" title="easy">
        <p>
          Show that <M>{String.raw`\Spec \Z`}</M> is the{' '}
          <C id="final-object">final object</C> in the category of schemes. In other words, if{' '}
          <M>{String.raw`X`}</M> is any scheme, there exists a unique morphism to{' '}
          <M>{String.raw`\Spec \Z`}</M>. (Hence the category of schemes is isomorphic to the
          category of <M>{String.raw`\Z`}</M>-schemes.) If <M>{String.raw`k`}</M> is a{' '}
          <C id="field">field</C>, show that <M>{String.raw`\Spec k`}</M> is the final object in the
          category of <M>{String.raw`k`}</M>-schemes.
        </p>
      </Exercise>

      <Remark num="6.3.5">
        <p>
          From Essential Exercise 6.3.F, it is one small step to show that some products of schemes
          exist: if <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> are rings, then{' '}
          <M>{String.raw`\Spec A \times \Spec B = \Spec(A \otimes_{\Z} B)`}</M>; and if{' '}
          <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M> are <M>{String.raw`C`}</M>-algebras,
          then{' '}
          <M>{String.raw`\Spec A \times_{\Spec C} \Spec B = \Spec(A \otimes_C B)`}</M>. But we are
          in no hurry, so we wait until <Ref to="/ch09#n9.1.B">Exercise 9.1.B</Ref> to discuss this
          properly.
        </p>
      </Remark>

      <p>
        <Stars n={2} />
        <RunIn>6.3.6.</RunIn>{' '}
        <em>Side fact for experts: <M>{String.raw`\Gamma`}</M> and <M>{String.raw`\Spec`}</M> are
        adjoints.</em>{' '}
        We have a contravariant functor <M>{String.raw`\Spec`}</M> from rings to locally ringed
        spaces, and a contravariant functor <M>{String.raw`\Gamma`}</M> from locally ringed spaces to
        rings. In fact <M>{String.raw`(\Gamma, \Spec)`}</M> is an adjoint pair! (Caution: we have
        only discussed adjoints for covariant functors; if you care, you will have to figure out how
        to define adjoints for contravariant functors.) Thus we could have defined{' '}
        <M>{String.raw`\Spec`}</M> by requiring it to be right-adjoint to{' '}
        <M>{String.raw`\Gamma`}</M>. (Fun but irrelevant side question: if you used ringed spaces
        rather than locally ringed spaces, <M>{String.raw`\Gamma`}</M> again has a right adjoint.
        What is it?)
      </p>

      <p>
        Our ability to easily describe morphisms to affine schemes will allow us to revisit our
        earlier discussions of schemes over a given field or ring (
        <Ref to="/ch05#s5.3">§5.3.6</Ref>).
      </p>

      <p>
        <RunIn>
          6.3.7. The category of complex schemes (or more generally the category of{' '}
          <M>{String.raw`k`}</M>-schemes where <M>{String.raw`k`}</M> is a field, or more generally
          the category of <M>{String.raw`A`}</M>-schemes where <M>{String.raw`A`}</M> is a ring, or
          more generally the category of <M>{String.raw`S`}</M>-schemes where{' '}
          <M>{String.raw`S`}</M> is a scheme).
        </RunIn>{' '}
        The category of <M>{String.raw`S`}</M>-schemes{' '}
        <M>{String.raw`\mathit{Sch}_S`}</M> (where <M>{String.raw`S`}</M> is a scheme) is defined as
        follows. The objects (<M>{String.raw`S`}</M>-schemes) are morphisms of the form
      </p>

      <MD>{String.raw`\begin{array}{c} X \\ \downarrow \\ S \end{array}`}</MD>

      <p>
        (The morphism to <M>{String.raw`S`}</M> is called the{' '}
        <strong><C id="structure-morphism">structure morphism</C></strong>. A motivation for this
        terminology is the fact that if <M>{String.raw`S = \Spec A`}</M>, the structure morphism
        gives the functions on each open set of <M>{String.raw`X`}</M> the structure of an{' '}
        <C id="algebra-over-a-ring"><M>{String.raw`A`}</M>-algebra</C>, cf.{' '}
        <Ref to="/ch05#s5.3">§5.3.6</Ref>.) The morphisms in the category of{' '}
        <M>{String.raw`S`}</M>-schemes are defined to be commutative diagrams
      </p>

      <MD>{String.raw`\begin{array}{ccc}
X & \longrightarrow & Y\\
\downarrow & & \downarrow\\
S & = & S
\end{array}`}</MD>

      <p>which is more conveniently written as a commutative diagram</p>

      <Diagram
        cell={[140, 78]}
        nodes={[
          { id: 'X', at: [0, 0], label: 'X' },
          { id: 'Y', at: [2, 0], label: 'Y' },
          { id: 'S', at: [1, 1], label: 'S.' },
        ]}
        arrows={[
          { from: 'X', to: 'Y' },
          { from: 'X', to: 'S' },
          { from: 'Y', to: 'S' },
        ]}
      />

      <p>
        When there is no confusion (if the base scheme is clear), simply the top row of the diagram
        is given. In the case where <M>{String.raw`S = \Spec A`}</M>, where{' '}
        <M>{String.raw`A`}</M> is a ring, we get the notion of an{' '}
        <M>{String.raw`A`}</M>-scheme, which is the same as the same definition as in{' '}
        <Ref to="/ch05#s5.3">§5.3.6</Ref> (<Ref to="/ch06#n6.3.G">Exercise 6.3.G</Ref>), but in a
        more satisfactory form. For example, complex geometers may consider the category of{' '}
        <M>{String.raw`\C`}</M>-schemes.
      </p>

      <p>
        <RunIn>6.3.8. Morphisms from (some) affine schemes.</RunIn>
      </p>

      <p>
        Morphisms <em>from</em> affine schemes are not quite as simple as morphisms{' '}
        <em>to</em> affine schemes, but some cases are worth pointing out.
      </p>

      <Exercise num="6.3.J">
        <p>
          (a) Suppose <M>{String.raw`p`}</M> is a point of a scheme <M>{String.raw`X`}</M>. Describe
          a canonical (choice-free) morphism <M>{String.raw`\Spec \sO_{X,p} \to X`}</M>. (Hint: do
          this for affine <M>{String.raw`X`}</M> first. But then for general{' '}
          <M>{String.raw`X`}</M> be sure to show that your morphism is independent of choice.)
        </p>
        <p>
          (b) Define a canonical morphism{' '}
          <C id="residue-field"><M>{String.raw`\Spec \kappa(p) \to X`}</M></C>. (This is often
          written <M>{String.raw`p \to X`}</M>; one gives <M>{String.raw`p`}</M> the obvious
          interpretation as a scheme, <M>{String.raw`\Spec \kappa(p)`}</M>.)
        </p>
      </Exercise>

      <Exercise num="6.3.K" title="morphisms from Spec of a local ring to X">
        <p>
          Suppose <M>{String.raw`X`}</M> is a scheme, and{' '}
          <M>{String.raw`(A, \fm)`}</M> is a local ring. Suppose we have a scheme morphism{' '}
          <M>{String.raw`\pi\colon \Spec A \to X`}</M> sending{' '}
          <M>{String.raw`[\fm]`}</M> to <M>{String.raw`p`}</M>. Show that any open set containing{' '}
          <M>{String.raw`p`}</M> contains the image of <M>{String.raw`\pi`}</M>. Show that there is
          a bijection between <M>{String.raw`\operatorname{Mor}(\Spec A, X)`}</M> and
        </p>
        <MD>{String.raw`\{p \in X, \text{local homomorphisms } \sO_{X,p} \to A\}.`}</MD>
        <p>
          (Possible hint: <Ref to="/ch06#n6.3.J">Exercise 6.3.J(a)</Ref>.)
        </p>
      </Exercise>

      <p>
        These exercises lead us to the notion of field-valued points, and more generally ring-valued
        points, and more generally still, scheme-valued points.
      </p>

      <Definition
        num="6.3.9"
        title="The functor of points, and scheme-valued points (and ring-valued points, and field-valued points) of a scheme"
      >
        <p>
          If <M>{String.raw`Z`}</M> is a scheme, then{' '}
          <strong><M>{String.raw`Z`}</M>-valued points</strong> of a scheme{' '}
          <M>{String.raw`X`}</M>, denoted <M>{String.raw`X(Z)`}</M>, are defined to be maps{' '}
          <M>{String.raw`Z \to X`}</M>. If <M>{String.raw`A`}</M> is a ring, then{' '}
          <strong><M>{String.raw`A`}</M>-valued points</strong> of a scheme{' '}
          <M>{String.raw`X`}</M>, denoted <M>{String.raw`X(A)`}</M>, are defined to be the{' '}
          <M>{String.raw`(\Spec A)`}</M>-valued points of the scheme. (The most common case of this
          is when <M>{String.raw`A`}</M> is a field.)
        </p>
      </Definition>

      <p>
        If you are working over a base scheme <M>{String.raw`B`}</M> — for example, complex
        algebraic geometers will consider only schemes and morphisms over{' '}
        <M>{String.raw`B = \Spec \C`}</M> — then in the above definition, there is an implicit
        structure map <M>{String.raw`Z \to B`}</M> (or <M>{String.raw`\Spec A \to B`}</M> in the
        case of <M>{String.raw`X(A)`}</M>). For example, for a complex geometer, if{' '}
        <M>{String.raw`X`}</M> is a scheme over <M>{String.raw`\C`}</M>, the{' '}
        <M>{String.raw`\C(t)`}</M>-valued points of <M>{String.raw`X`}</M> correspond to commutative
        diagrams of the form
      </p>

      <Diagram
        cell={[170, 78]}
        nodes={[
          { id: 'Ct', at: [0, 0], label: 'Spec ℂ(t)' },
          { id: 'X', at: [2, 0], label: 'X' },
          { id: 'C', at: [1, 1], label: 'Spec ℂ' },
        ]}
        arrows={[
          { from: 'Ct', to: 'X' },
          { from: 'Ct', to: 'C', label: 'ξ' },
          { from: 'X', to: 'C', label: 'π' },
        ]}
      />

      <p>
        where <M>{String.raw`\pi\colon X \to \Spec \C`}</M> is the structure map for{' '}
        <M>{String.raw`X`}</M>, and <M>{String.raw`\xi`}</M> corresponds to the obvious inclusion of
        rings <M>{String.raw`\C \to \C(t)`}</M>. (Warning: a{' '}
        <M>{String.raw`k`}</M>-valued point of a <M>{String.raw`k`}</M>-scheme{' '}
        <M>{String.raw`X`}</M> is sometimes called a “rational point” of{' '}
        <M>{String.raw`X`}</M>, which is dangerous, as for most of the world, “rational” refers to{' '}
        <M>{String.raw`\Q`}</M>. We will use the safer phrase “<M>{String.raw`k`}</M>-valued point”
        of <M>{String.raw`X`}</M>.)
      </p>

      <p>
        The terminology “<M>{String.raw`Z`}</M>-valued point” (and{' '}
        <M>{String.raw`A`}</M>-valued point) is unfortunate, because we earlier defined the notion
        of points of a scheme, and <M>{String.raw`Z`}</M>-valued points (and{' '}
        <M>{String.raw`A`}</M>-valued points) are not (necessarily) points! But these usages are
        well-established in the literature. (Look in the index under “point” to see even more
        inconsistent use of adjectives that modify this word.)
      </p>

      <Exercise num="6.3.L">
        <p>
          (a) (easy) Show that a morphism of schemes <M>{String.raw`X \to Y`}</M> induces a map of{' '}
          <M>{String.raw`Z`}</M>-valued points <M>{String.raw`X(Z) \to Y(Z)`}</M>.
        </p>
        <p>
          (b) Note that morphisms of schemes <M>{String.raw`X \to Y`}</M> are not determined by
          their “underlying” map of points. (What is an example?) Show that they{' '}
          <em>are</em> determined by their induced maps of{' '}
          <M>{String.raw`Z`}</M>-valued points, as <M>{String.raw`Z`}</M> varies over all schemes.
          (Hint: pick <M>{String.raw`Z = X`}</M>. In the course of doing this exercise, you will
          largely prove <C id="yoneda-lemma">Yoneda’s Lemma</C> in the guise of{' '}
          <Ref to="/ch09#n9.1.C">Exercise 9.1.C</Ref>.)
        </p>
      </Exercise>

      <p>
        <RunIn>6.3.10.</RunIn> Furthermore, we will see that “products of{' '}
        <M>{String.raw`Z`}</M>-valued points” behave as you might hope (
        <Ref to="/ch09#s9.1">§9.1.3</Ref>). A related reason this language is suggestive: the
        notation <M>{String.raw`X(Z)`}</M> suggests the interpretation of{' '}
        <M>{String.raw`X`}</M> as a (contravariant) functor <M>{String.raw`h_X`}</M> from schemes to
        sets — the <strong><C id="functor-of-points">functor of</C></strong> (scheme-valued){' '}
        <strong>points</strong> of the scheme <M>{String.raw`X`}</M> (cf.{' '}
        <Ref to="/ch01#s1.2">Example 1.2.20</Ref>).
      </p>

      <p>
        Here is a low-brow reason <M>{String.raw`A`}</M>-valued points are a useful notion:{' '}
        <em>
          the <M>{String.raw`A`}</M>-valued points of an affine scheme{' '}
          <M>{String.raw`\Spec \Z[x_1, \ldots, x_n]/(f_1, \ldots, f_r)`}</M> (where{' '}
          <M>{String.raw`f_i \in \Z[x_1, \ldots, x_n]`}</M> are relations) are precisely the
          solutions to the equations
        </em>
      </p>

      <MD>{String.raw`f_1(x_1, \ldots, x_n) = \cdots = f_r(x_1, \ldots, x_n) = 0`}</MD>

      <p>
        <em>in the ring <M>{String.raw`A`}</M>.</em> For example, the rational solutions to{' '}
        <M>{String.raw`x^2 + y^2 = 16`}</M> are precisely the <M>{String.raw`\Q`}</M>-valued points
        of <M>{String.raw`\Spec \Z[x,y]/(x^2 + y^2 - 16)`}</M>. The integral solutions are precisely
        the <M>{String.raw`\Z`}</M>-valued points. So <M>{String.raw`A`}</M>-valued points of an
        affine scheme (finite type over <M>{String.raw`\Z`}</M>) can be interpreted simply. In the
        special case where <M>{String.raw`A`}</M> is local,{' '}
        <M>{String.raw`A`}</M>-valued points of a general scheme have a good interpretation too:
      </p>

      <Expand kind="widget" title="Change the ring, change the points">
        <p>
          One scheme, one equation, and a completely different answer for every{' '}
          <M>{String.raw`A`}</M>. This is what it means to say that a scheme is a functor on rings
          rather than a set of solutions.
        </p>
        <AValuedPointsWidget />
      </Expand>

      <p>
        On the other hand, <M>{String.raw`Z`}</M>-valued points of projective space can be subtle.
        There are some maps we can write down easily, as shown by applying the next exercise in the
        case <M>{String.raw`X = \Spec A`}</M>, where <M>{String.raw`A`}</M> is a{' '}
        <M>{String.raw`B`}</M>-algebra.
      </p>

      <Exercise num="6.3.M" title="easy (but surprisingly enlightening); cf. Exercise 6.3.E">
        <p>
          (a) Suppose <M>{String.raw`B`}</M> is a ring. If <M>{String.raw`X`}</M> is a{' '}
          <M>{String.raw`B`}</M>-scheme, and <M>{String.raw`f_0, \ldots, f_n`}</M> are{' '}
          <M>{String.raw`n+1`}</M> functions on <M>{String.raw`X`}</M> with no common zeros, then
          show that <M>{String.raw`[f_0, \ldots, f_n]`}</M> gives a morphism of{' '}
          <M>{String.raw`B`}</M>-schemes{' '}
          <C id="projective-space"><M>{String.raw`X \to \P^n_B`}</M></C>.
        </p>
        <p>
          (b) Suppose <M>{String.raw`g`}</M> is a nowhere vanishing function on{' '}
          <M>{String.raw`X`}</M>, and <M>{String.raw`f_i`}</M> are as in part (a). Show that the
          morphisms <M>{String.raw`[f_0, \ldots, f_n]`}</M> and{' '}
          <M>{String.raw`[gf_0, \ldots, gf_n]`}</M> to <M>{String.raw`\P^n_B`}</M> are the same.
        </p>
      </Exercise>

      <Example num="6.3.11" title="Exercise 6.3.E revisited">
        <p>
          Consider the <M>{String.raw`n+1`}</M> functions{' '}
          <M>{String.raw`x_0, \ldots, x_n`}</M> on <M>{String.raw`\A^{n+1}`}</M> (otherwise known as{' '}
          <M>{String.raw`n+1`}</M> sections of the trivial{' '}
          <C id="vector-bundle">bundle</C>). They have no common zeros on{' '}
          <M>{String.raw`\A^{n+1} - 0`}</M>. Hence they determine a morphism{' '}
          <M>{String.raw`\A^{n+1} - 0 \to \P^n`}</M>.
        </p>
      </Example>

      <p>
        <RunIn>6.3.12.</RunIn> You might hope that Exercise 6.3.M(a) gives all morphisms to
        projective space (over <M>{String.raw`B`}</M>). But this isn’t the case. Indeed, even the
        identity morphism <M>{String.raw`X = \P^1_k \to \P^1_k`}</M> isn’t of this form, as the
        source <M>{String.raw`\P^1`}</M> has no nonconstant global functions with which to build
        this map. (There are similar examples with an affine source.) However, there is a correct
        generalization (characterizing <em>all</em> maps from schemes to projective schemes) in{' '}
        <Ref to="/ch16#n16.4.1">Theorem 16.4.1</Ref>. This result roughly states that this works, so
        long as the <M>{String.raw`f_i`}</M> are not quite functions, but sections of a{' '}
        <C id="line-bundle">line bundle</C>. Our desire to understand maps to projective schemes in
        a clean way will be one important motivation for understanding line bundles.
      </p>

      <p>
        We will see more ways to describe maps to projective space in the next section. A different
        description directly generalizing Exercise 6.3.M(a) will be given in{' '}
        <Ref to="/ch15#n15.3.F">Exercise 15.3.F</Ref>, which will turn out (in{' '}
        <Ref to="/ch16#n16.4.1">Theorem 16.4.1</Ref>) to be a “universal” description.
      </p>

      <p>
        Incidentally, before Grothendieck, it was considered a real problem to figure out the right
        way to interpret points of projective space with “coordinates” in a ring. These difficulties
        were due to a lack of functorial reasoning. And the clues to the right answer already existed
        (the same problems arise for maps from a manifold to <M>{String.raw`\R\P^n`}</M>) — if you
        ask such a geometric question (for projective space is geometric), the answer is necessarily
        geometric, not purely algebraic!
      </p>

      <p>
        <RunIn>6.3.13.</RunIn>{' '}
        <em>Visualizing schemes III: picturing maps of schemes when nilpotents are present.</em> You
        now know how to visualize the points of schemes (<Ref to="/ch03#s3.3">§3.3</Ref>), and{' '}
        <C id="nilpotent">nilpotents</C> (<Ref to="/ch04#s4.2">§4.2</Ref> and{' '}
        <Ref to="/ch05#s5.5">§5.5</Ref>). The following imprecise exercise will give you some sense
        of how to visualize maps of schemes when nilpotents are involved. Suppose{' '}
        <M>{String.raw`a \in \C`}</M>. Consider the map of rings{' '}
        <M>{String.raw`\C[x] \to \C[\epsilon]/\epsilon^2`}</M> given by{' '}
        <M>{String.raw`x \mapsto a\epsilon`}</M>. Recall that{' '}
        <M>{String.raw`\Spec \C[\epsilon]/(\epsilon^2)`}</M> may be pictured as a point with a{' '}
        <C id="tangent-space">tangent vector</C> (<Ref to="/ch04#s4.2">§4.2</Ref>). How would you
        picture this map if <M>{String.raw`a \ne 0`}</M>? How does your picture change if{' '}
        <M>{String.raw`a = 0`}</M>? (The tangent vector should be “crushed” in this case.)
      </p>

      <Expand kind="widget" title="Crush the tangent vector">
        <CrushedTangentVectorWidget />
      </Expand>

      <p>
        <Ref to="/ch12#n12.1.I">Exercise 12.1.I</Ref> will extend this considerably. You may enjoy
        reading its statement now.
      </p>

      <Exercise
        num="6.3.N"
        star={2}
        title="for those with appropriate background: the analytification functor"
      >
        <p>
          Recall the <C id="analytification">analytification</C> construction of{' '}
          <Ref to="/ch05#n5.3.G">Exercise 5.3.G</Ref>. For each morphism of{' '}
          <C id="reduced-scheme">reduced</C> finite type <M>{String.raw`\C`}</M>-schemes{' '}
          <M>{String.raw`\pi\colon X \to Y`}</M> (over <M>{String.raw`\C`}</M>), define a morphism
          of complex analytic prevarieties{' '}
          <M>{String.raw`\pi_{an}\colon X_{an} \to Y_{an}`}</M> (the{' '}
          <strong>analytification of</strong> <M>{String.raw`\pi`}</M>). Show that analytification
          gives a functor from the category of reduced finite type{' '}
          <M>{String.raw`\C`}</M>-schemes to the category of complex analytic prevarieties. (Remark:
          Two nonisomorphic <C id="variety">varieties</C> can have isomorphic analytifications. For
          example, Serre described two different algebraic structures on the{' '}
          <C id="complex-manifold">complex manifold</C>{' '}
          <M>{String.raw`\C^* \times \C^*`}</M>, see <Cite k="Ha2" at="p. 232" /> and{' '}
          <Cite k="MO68421" />; one is “the obvious one”, and the other is a{' '}
          <M>{String.raw`\P^1`}</M>-bundle over an{' '}
          <C id="elliptic-curve">elliptic curve</C>, with a section removed. For an example of a{' '}
          <C id="smoothness">smooth</C> complex surface with infinitely many algebraic structures,
          see <Ref to="/ch19#s19.11">§19.11.3</Ref>. On the other hand, a compact complex variety
          can have only one algebraic structure (see <Cite k="Se3" at="§19" />).)
        </p>
      </Exercise>
    </Section>
  )
}
