import {
  Section, M, MD, C, Expand, Definition, Exercise, Aside, RunIn, Ref, Stars,
} from '@/ui'
import { MapsToA1Widget, GroupSchemeWidget, MuNWidget } from './widgets'

export default function S66() {
  return (
    <Section num="6.6" title="⋆Representable functors and group schemes">
      <p>
        <RunIn>
          6.6.1. Maps to <M>{String.raw`\A^1`}</M> correspond to functions.
        </RunIn>{' '}
        If <M>{String.raw`X`}</M> is a scheme, there is a bijection between the maps{' '}
        <M>{String.raw`X \to \A^1`}</M> and global sections of the structure sheaf: by{' '}
        <Ref to="/ch06#n6.3.F">Exercise 6.3.F</Ref>, maps{' '}
        <M>{String.raw`\pi\colon X \to \A^1_{\Z}`}</M> correspond to maps to ring maps{' '}
        <M>{String.raw`\pi^\sharp\colon \Z[t] \to \Gamma(X, \sO_X)`}</M>, and{' '}
        <M>{String.raw`\pi^\sharp(t)`}</M> is a function on <M>{String.raw`X`}</M>; this is
        reversible.
      </p>

      <p>
        This map is very natural in an informal sense: you can even picture this map to{' '}
        <M>{String.raw`\A^1`}</M> as being <em>given</em> by the function. (By analogy, a function on
        a manifold is a map to <M>{String.raw`\R`}</M>.) But it is natural in a more precise sense:
        this bijection is functorial in <M>{String.raw`X`}</M>. We will ponder this example at
        length, and see that it leads us to two important sophisticated notions: representable
        functors and group schemes.
      </p>

      <Expand kind="widget" title="A map to the line is a function, and vice versa">
        <MapsToA1Widget />
      </Expand>

      <Exercise num="6.6.A" title="easy">
        <p>
          Suppose <M>{String.raw`X`}</M> is a <M>{String.raw`\C`}</M>-scheme. Verify that there is a
          natural bijection between maps <M>{String.raw`X \to \A^1_{\C}`}</M> in the category of{' '}
          <M>{String.raw`\C`}</M>-schemes and functions on <M>{String.raw`X`}</M>. (Here the base
          ring <M>{String.raw`\C`}</M> can be replaced by any ring <M>{String.raw`A`}</M>.)
        </p>
      </Exercise>

      <p>This interpretation can be extended to rational maps, as follows.</p>

      <Exercise num="6.6.B" title="unimportant">
        <p>
          Interpret rational functions on an integral scheme (
          <Ref to="/ch05#n5.5.Q">Exercise 5.5.Q</Ref>, see also{' '}
          <Ref to="/ch05#s5.5">Definition 5.5.6</Ref>) as rational maps to{' '}
          <M>{String.raw`\A^1_{\Z}`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>6.6.2. Representable functors.</RunIn> We restate the bijection of{' '}
        <Ref to="/ch06#s6.6">§6.6.1</Ref> as follows. We have two different contravariant functors
        from <M>{String.raw`\mathit{Sch}`}</M> to <M>{String.raw`\mathit{Sets}`}</M>: maps to{' '}
        <M>{String.raw`\A^1`}</M> (i.e.,{' '}
        <M>{String.raw`H\colon X \mapsto \operatorname{Mor}(X, \A^1_{\Z})`}</M>), and functions on{' '}
        <M>{String.raw`X`}</M> (<M>{String.raw`F\colon X \mapsto \Gamma(X, \sO_X)`}</M>). The
        “naturality” of the bijection — the functoriality in <M>{String.raw`X`}</M> — is precisely
        the statement that the bijection gives a{' '}
        <C id="natural-transformation">natural isomorphism of functors</C> (
        <Ref to="/ch01#s1.2">§1.2.21</Ref>): given any{' '}
        <M>{String.raw`\pi\colon X \to X'`}</M>, the diagram
      </p>

      <MD>{String.raw`\begin{array}{ccc}
H(X') & \xrightarrow{\ \ H(\pi)\ \ } & H(X)\\
\big\downarrow & & \big\downarrow\\
F(X') & \xrightarrow{\ \ F(\pi)\ \ } & F(X)
\end{array}`}</MD>

      <p>
        (where the vertical maps are the bijections given in <Ref to="/ch06#s6.6">§6.6.1</Ref>)
        commutes.
      </p>

      <p>
        More generally, if <M>{String.raw`Y`}</M> is an element of a category{' '}
        <M>{String.raw`\mathscr{C}`}</M> (we care about the special case{' '}
        <M>{String.raw`\mathscr{C} = \mathit{Sch}`}</M>), recall the contravariant functor{' '}
        <M>{String.raw`h_Y\colon \mathscr{C} \to \mathit{Sets}`}</M> defined by{' '}
        <M>{String.raw`h_Y(X) = \operatorname{Mor}(X, Y)`}</M> (
        <Ref to="/ch01#s1.2">Example 1.2.20</Ref>). We say a contravariant functor from{' '}
        <M>{String.raw`\mathscr{C}`}</M> to <M>{String.raw`\mathit{Sets}`}</M> is{' '}
        <strong>represented by</strong> <M>{String.raw`Y`}</M> if it is naturally isomorphic to the
        functor <M>{String.raw`h_Y`}</M>. We say it is{' '}
        <strong><C id="representable-functor">representable</C></strong> if it is represented by{' '}
        <em>some</em> <M>{String.raw`Y`}</M>.
      </p>

      <p>
        The bijection of <Ref to="/ch06#s6.6">§6.6.1</Ref> may now be restated as:{' '}
        <em>the global section functor is represented by <M>{String.raw`\A^1`}</M></em>.
      </p>

      <Exercise
        num="6.6.C"
        title="important easy; representing objects are unique up to unique isomorphism"
      >
        <p>
          Show that if a contravariant functor <M>{String.raw`F`}</M> is represented by{' '}
          <M>{String.raw`Y`}</M> and by <M>{String.raw`Z`}</M>, then we have a unique isomorphism{' '}
          <M>{String.raw`Y \to Z`}</M> induced by the natural isomorphism of functors{' '}
          <M>{String.raw`h_Y \to h_Z`}</M>. Hint: this is a version of the{' '}
          <C id="universal-property">universal property</C> arguments of{' '}
          <Ref to="/ch01#s1.3">§1.3</Ref>: once again, we are recognizing an object (up to unique
          isomorphism) by maps to that object. This exercise is essentially{' '}
          <Ref to="/ch01#n1.3.Z">Exercise 1.3.Z(b)</Ref>. (This extends readily to Yoneda’s Lemma in
          this setting, <Ref to="/ch09#n9.1.C">Exercise 9.1.C</Ref>. You are welcome to try that
          now.)
        </p>
      </Exercise>

      <p>
        You have implicitly seen this notion before: you can interpret the existence of products and{' '}
        <C id="fibered-product">fibered products</C> in a category as examples of representable
        functors. (You may wish to work out how a natural isomorphism{' '}
        <M>{String.raw`h_{Y \times Z} \cong h_Y \times h_Z`}</M> induces the projection maps{' '}
        <M>{String.raw`Y \times Z \to Y`}</M> and <M>{String.raw`Y \times Z \to Z`}</M>.)
      </p>

      <Exercise num="6.6.D" title="warm-up">
        <p>
          Suppose <M>{String.raw`F`}</M> is the contravariant functor{' '}
          <M>{String.raw`\mathit{Sch} \to \mathit{Sets}`}</M> defined by{' '}
          <M>{String.raw`F(X) = \{\text{Grothendieck, A.}\}`}</M> for all schemes{' '}
          <M>{String.raw`X`}</M>. Show that <M>{String.raw`F`}</M> is representable. (What is it
          representable by?)
        </p>
      </Exercise>

      <Exercise num="6.6.E">
        <p>
          In this exercise, <M>{String.raw`\Z`}</M> may be replaced by any ring.
        </p>
        <p>
          (a) (<em>
            Affine <M>{String.raw`n`}</M>-space represents the functor of{' '}
            <M>{String.raw`n`}</M> functions.
          </em>) Show that the contravariant functor from (<M>{String.raw`\Z`}</M>-)schemes to{' '}
          <M>{String.raw`\mathit{Sets}`}</M>
        </p>
        <MD>{String.raw`X \mapsto \{(f_1, \ldots, f_n) : f_i \in \Gamma(X, \sO_X)\}`}</MD>
        <p>
          is represented by <M>{String.raw`\A^n_{\Z}`}</M>. Show that{' '}
          <M>{String.raw`\A^1_{\Z} \times_{\Z} \A^1_{\Z} \cong \A^2_{\Z}`}</M>, i.e., that{' '}
          <M>{String.raw`\A^2`}</M> satisfies the universal property of{' '}
          <M>{String.raw`\A^1 \times \A^1`}</M>. (You will undoubtedly be able to immediately show
          that <M>{String.raw`\prod \A^{m_i}_{\Z} \cong \A^{\sum m_i}_{\Z}`}</M>.)
        </p>
        <p>
          (b) (<em>The functor of invertible functions is representable.</em>) Show that the
          contravariant functor from (<M>{String.raw`\Z`}</M>-)schemes to{' '}
          <M>{String.raw`\mathit{Sets}`}</M> taking <M>{String.raw`X`}</M> to invertible functions
          on <M>{String.raw`X`}</M> is representable by{' '}
          <M>{String.raw`\Spec \Z[t, t^{-1}]`}</M>.
        </p>
      </Exercise>

      <Definition num="6.6.3">
        <p>
          The scheme defined in Exercise 6.6.E(b) is called the{' '}
          <strong><C id="multiplicative-group">multiplicative group</C>{' '}
          <M>{String.raw`\G_m`}</M></strong>. “<M>{String.raw`\G_m`}</M> over a field{' '}
          <M>{String.raw`k`}</M>” (“the multiplicative group over <M>{String.raw`k`}</M>”) means{' '}
          <M>{String.raw`\Spec k[t, t^{-1}]`}</M>, with the same group operations. Better: it
          represents the group of invertible functions in the category of{' '}
          <M>{String.raw`k`}</M>-schemes. We can similarly define <M>{String.raw`\G_m`}</M> over an
          arbitrary ring or even arbitrary scheme.
        </p>
      </Definition>

      <Exercise num="6.6.F" title="less important">
        <p>
          Fix a ring <M>{String.raw`A`}</M>. Consider the functor <M>{String.raw`H`}</M> from the
          category of locally ringed spaces to <M>{String.raw`\mathit{Sets}`}</M> given by{' '}
          <M>{String.raw`H(X) = \{A \to \Gamma(X, \sO_X)\}`}</M>. Show that this functor is
          representable (by <M>{String.raw`\Spec A`}</M>). This gives another (admittedly odd)
          motivation for the definition of <M>{String.raw`\Spec A`}</M>, closely related to that of{' '}
          <Ref to="/ch06#s6.3">§6.3.6</Ref>.
        </p>
      </Exercise>

      <p>
        <Stars n={2} />
        <RunIn>
          6.6.4. Group schemes (or more generally, group objects in a category).
        </RunIn>
      </p>

      <p>
        (The rest of <Ref to="/ch06#s6.6">§6.6</Ref> should be read only for entertainment.) We
        return again to Example 6.6.1. Functions on <M>{String.raw`X`}</M> are better than a set:
        they form a <C id="group">group</C>. (Indeed they even form a ring, but we will worry about
        this later.) Given a morphism <M>{String.raw`X \to Y`}</M>, pullback of functions{' '}
        <M>{String.raw`\Gamma(Y, \sO_Y) \to \Gamma(X, \sO_X)`}</M> is a group homomorphism. So we
        should expect <M>{String.raw`\A^1`}</M> to have some group-like structure. This leads us to
        the notion of <em>group scheme</em>, or more generally a <em>group object</em> in a category,
        which we now define.
      </p>

      <p>
        Suppose <M>{String.raw`\mathscr{C}`}</M> is a category with a final object{' '}
        <M>{String.raw`Z`}</M> and with products. (We know that{' '}
        <M>{String.raw`\mathit{Sch}`}</M> has a final object{' '}
        <M>{String.raw`Z = \Spec \Z`}</M>, by <Ref to="/ch06#n6.3.I">Exercise 6.3.I</Ref>. We will
        later see that it has products, <Ref to="/ch09#s9.1">§9.1</Ref>. But in{' '}
        <Ref to="/ch06#n6.6.K">Exercise 6.6.K</Ref> we will give an alternative characterization of
        group objects that applies in any category, so we won’t worry about this.)
      </p>

      <p>
        A <strong><C id="group-object">group object</C></strong> in{' '}
        <M>{String.raw`\mathscr{C}`}</M> is an element <M>{String.raw`X`}</M> along with three
        morphisms:
      </p>

      <ul className="ml-6 list-disc space-y-1">
        <li>
          <em>multiplication:</em> <M>{String.raw`m\colon X \times X \to X`}</M>
        </li>
        <li>
          <em>inverse:</em> <M>{String.raw`i\colon X \to X`}</M>
        </li>
        <li>
          <em>identity element:</em> <M>{String.raw`e\colon Z \to X`}</M> (<em>not</em> the identity
          map)
        </li>
      </ul>

      <p>These morphisms are required to satisfy several conditions.</p>

      <p>(i) associativity axiom:</p>

      <MD>{String.raw`\begin{array}{ccc}
X \times X \times X & \xrightarrow{\ \ (m,\id)\ \ } & X \times X\\
{\scriptstyle (\id,m)}\big\downarrow & & \big\downarrow{\scriptstyle m}\\
X \times X & \xrightarrow{\ \ m\ \ } & X
\end{array}`}</MD>

      <p>
        commutes. (Here <M>{String.raw`\id`}</M> means the equality{' '}
        <M>{String.raw`X \to X`}</M>.)
      </p>

      <p>(ii) identity axiom:</p>

      <MD>{String.raw`X \xrightarrow{\ \sim\ } Z \times X \xrightarrow{\ e \times \id\ } X \times X \xrightarrow{\ m\ } X`}</MD>

      <p>and</p>

      <MD>{String.raw`X \xrightarrow{\ \sim\ } X \times Z \xrightarrow{\ \id \times e\ } X \times X \xrightarrow{\ m\ } X`}</MD>

      <p>
        are both the identity map <M>{String.raw`X \to X`}</M>. (This corresponds to the group axiom:
        “multiplication by the identity element is the identity map”.)
      </p>

      <p>
        (iii) inverse axiom:{' '}
        <M>{String.raw`X \xrightarrow{\ i,\id\ } X \times X \xrightarrow{\ m\ } X`}</M> and{' '}
        <M>{String.raw`X \xrightarrow{\ \id,i\ } X \times X \xrightarrow{\ m\ } X`}</M> are both the
        map that is the composition{' '}
        <M>{String.raw`X \longrightarrow Z \xrightarrow{\ e\ } X`}</M>.
      </p>

      <p>
        As motivation, you can check that a group object in the category of sets is in fact the same
        thing as a group. (This is symptomatic of how you take some notion and make it categorical.
        You write down its axioms in a categorical way, and if all goes well, if you specialize to
        the category of sets, you get your original notion. You can apply this to the notion of
        “rings” in an exercise below.)
      </p>

      <p>
        A <strong><C id="group-scheme">group scheme</C></strong> is defined to be a group object in
        the category of schemes. A <strong>group scheme</strong> over a ring{' '}
        <M>{String.raw`A`}</M> (or a scheme <M>{String.raw`S`}</M>) is defined to be a group object
        in the category of <M>{String.raw`A`}</M>-schemes (or{' '}
        <M>{String.raw`S`}</M>-schemes).
      </p>

      <Exercise num="6.6.G">
        <p>
          Give <M>{String.raw`\A^1_{\Z}`}</M> the structure of a group scheme, by describing the
          three structural morphisms, and showing that they satisfy the axioms. (Hint: the morphisms
          should not be surprising. For example, inverse is given by{' '}
          <M>{String.raw`t \mapsto -t`}</M>. Note that we know that the product{' '}
          <M>{String.raw`\A^1_{\Z} \times \A^1_{\Z}`}</M> exists, by{' '}
          <Ref to="/ch06#n6.6.E">Exercise 6.6.E(a)</Ref>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Turn the group law by hand">
        <p>
          The three structure morphisms are just the group operations, written as maps of schemes.
          Reading them on <M>{String.raw`Z`}</M>-valued points turns the categorical diagrams back
          into the arithmetic you already know.
        </p>
        <GroupSchemeWidget />
      </Expand>

      <Exercise num="6.6.H">
        <p>
          Show that if <M>{String.raw`G`}</M> is a group object in a category{' '}
          <M>{String.raw`\mathscr{C}`}</M>, then for any{' '}
          <M>{String.raw`X \in \mathscr{C}`}</M>,{' '}
          <M>{String.raw`\operatorname{Mor}(X, G)`}</M> has the structure of a group, and the group
          structure is preserved by pullback (i.e.,{' '}
          <M>{String.raw`\operatorname{Mor}(\cdot, G)`}</M> is a contravariant functor to{' '}
          <M>{String.raw`\mathit{Groups}`}</M>).
        </p>
      </Exercise>

      <Exercise num="6.6.I">
        <p>
          Show that the group structure described by the previous exercise translates the group
          scheme structure on <M>{String.raw`\A^1_{\Z}`}</M> to the group structure on{' '}
          <M>{String.raw`\Gamma(X, \sO_X)`}</M>, via the bijection of{' '}
          <Ref to="/ch06#s6.6">§6.6.1</Ref>.
        </p>
      </Exercise>

      <Exercise num="6.6.J">
        <p>
          Define the notion of <strong>abelian group scheme</strong>, and{' '}
          <strong>ring scheme</strong>. (You will undoubtedly at the same time figure out how to
          define the notion of abelian group object and ring object in any category{' '}
          <M>{String.raw`C`}</M>. You may discover a more efficient approach to such questions after
          reading <Ref to="/ch06#s6.6">§6.6.5</Ref>.)
        </p>
      </Exercise>

      <p>
        The language of scheme-valued points (<Ref to="/ch06#n6.3.9">Definition 6.3.9</Ref>) has the
        following advantage: notice that the <em>points</em> of a group scheme need not themselves
        form a group (consider <M>{String.raw`\A^1_{\Z}`}</M>). But Exercise 6.6.H shows that the{' '}
        <em><M>{String.raw`Z`}</M>-valued points</em> of a group scheme (where{' '}
        <M>{String.raw`Z`}</M> is any given scheme) indeed form a group.
      </p>

      <p>
        <RunIn>6.6.5.</RunIn> <em>Group schemes, more functorially.</em> There was something
        unsatisfactory about our discussion of the “group-respecting” nature of the bijection in{' '}
        <Ref to="/ch06#s6.6">§6.6.1</Ref>: we observed that the right side (functions on{' '}
        <M>{String.raw`X`}</M>) formed a group, then we developed the axioms of a group scheme, then
        we cleverly figured out the maps that made <M>{String.raw`\A^1_{\Z}`}</M> into a group
        scheme, then we showed that this induced a group structure on the left side of the bijection
        (<M>{String.raw`\operatorname{Mor}(X, \A^1)`}</M>) that precisely corresponded to the group
        structure on the right side (functions on <M>{String.raw`X`}</M>).
      </p>

      <p>The picture is more cleanly explained as follows.</p>

      <Exercise num="6.6.K">
        <p>
          Suppose we have a contravariant functor <M>{String.raw`F`}</M> from{' '}
          <M>{String.raw`\mathit{Sch}`}</M> (or indeed any category) to{' '}
          <M>{String.raw`\mathit{Groups}`}</M>. Suppose further that{' '}
          <M>{String.raw`F`}</M> composed with the forgetful functor{' '}
          <M>{String.raw`\mathit{Groups} \to \mathit{Sets}`}</M> is represented by an object{' '}
          <M>{String.raw`Y`}</M>. Show that the group operations on{' '}
          <M>{String.raw`F(X)`}</M> (as <M>{String.raw`X`}</M> varies through{' '}
          <M>{String.raw`\mathit{Sch}`}</M>) uniquely determine{' '}
          <M>{String.raw`m\colon Y \times Y \to Y`}</M>,{' '}
          <M>{String.raw`i\colon Y \to Y`}</M>, <M>{String.raw`e\colon Z \to Y`}</M> satisfying the
          axioms defining a group scheme, such that the group operation on{' '}
          <M>{String.raw`\operatorname{Mor}(X, Y)`}</M> is the same as that on{' '}
          <M>{String.raw`F(X)`}</M>.
        </p>
      </Exercise>

      <p>
        In particular, the definition of a group object in a category was forced upon us by the
        definition of group. More generally, you should expect that any class of objects that can be
        interpreted as sets with additional structure should fit into this picture.
      </p>

      <p>
        You should apply this exercise to <M>{String.raw`\A^1_{\Z}`}</M>, and see how the explicit
        formulas you found in Exercise 6.6.G are forced on you.
      </p>

      <Exercise num="6.6.L">
        <p>
          Work out the maps <M>{String.raw`m`}</M>, <M>{String.raw`i`}</M>, and{' '}
          <M>{String.raw`e`}</M> in the group schemes of{' '}
          <Ref to="/ch06#n6.6.E">Exercise 6.6.E</Ref>.
        </p>
      </Exercise>

      <Exercise num="6.6.M">
        <p>
          Explain why the product of group objects in a category can be naturally interpreted as a
          group object in that category.
        </p>
      </Exercise>

      <Exercise num="6.6.N">
        <p>(a) Define <strong>morphism of group schemes</strong>.</p>
        <p>
          (b) Recall that if <M>{String.raw`A`}</M> is a ring, then{' '}
          <M>{String.raw`GL_n(A)`}</M> (the{' '}
          <strong><C id="general-linear-group">general linear group over</C>{' '}
          <M>{String.raw`A`}</M></strong>) is the group of invertible{' '}
          <M>{String.raw`n \times n`}</M> matrices with entries in the ring{' '}
          <M>{String.raw`A`}</M>. Figure out the right definition of{' '}
          <strong>the group scheme</strong> <M>{String.raw`GL_n`}</M>{' '}
          (<strong>over a ring</strong> <M>{String.raw`A`}</M>), and describe the{' '}
          <strong>determinant map</strong>{' '}
          <M>{String.raw`\det\colon GL_n \to \G_m`}</M>.
        </p>
        <p>
          (c) Make sense of the statement: “<M>{String.raw`(\cdot^n)\colon \G_m \to \G_m`}</M> given
          by <M>{String.raw`t \mapsto t^n`}</M> is a morphism of group schemes.”
        </p>
      </Exercise>

      <p>
        The language of Exercise 6.6.N(a) suggests that group schemes form a category; feel free to
        prove this if you want. In fact, the category of group schemes has a{' '}
        <C id="zero-object">zero object</C>. What is it?
      </p>

      <Exercise num="6.6.O" title="kernels of maps of group schemes">
        <p>
          Suppose <M>{String.raw`F\colon G_1 \to G_2`}</M> is a morphism of group schemes. Consider
          the contravariant functor{' '}
          <M>{String.raw`\mathit{Sch} \to \mathit{Groups}`}</M> given by{' '}
          <M>{String.raw`X \mapsto \ker(\operatorname{Mor}(X, G_1) \to \operatorname{Mor}(X, G_2))`}</M>.
          If this is representable, by a group scheme <M>{String.raw`G_0`}</M>, say, show that{' '}
          <M>{String.raw`G_0 \to G_1`}</M> is the kernel of <M>{String.raw`F`}</M> in the category of
          group schemes.
        </p>
      </Exercise>

      <Exercise num="6.6.P">
        <p>
          Show that the kernel of <M>{String.raw`(\cdot^n)`}</M> (
          <Ref to="/ch06#n6.6.N">Exercise 6.6.N</Ref>) is representable. If{' '}
          <M>{String.raw`n > 0`}</M>, show that over a field <M>{String.raw`k`}</M> of
          characteristic <M>{String.raw`p`}</M> dividing <M>{String.raw`n`}</M>, this group scheme is
          nonreduced. (This group scheme, denoted <M>{String.raw`\mu_n`}</M>, is important, although
          we will not use it.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch μₙ collapse in characteristic p">
        <MuNWidget />
      </Expand>

      <Exercise num="6.6.Q">
        <p>
          Show that the kernel of <M>{String.raw`\det\colon GL_n \to \G_m`}</M> is representable.
          This is the group scheme <M>{String.raw`SL_n`}</M>. (You can do this over{' '}
          <M>{String.raw`\Z`}</M>, or over a field <M>{String.raw`k`}</M>, or even over an arbitrary
          ring <M>{String.raw`A`}</M>; the algebra is the same.)
        </p>
      </Exercise>

      <Exercise num="6.6.R">
        <p>
          Show (as easily as possible) that <M>{String.raw`\A^1_k`}</M> is a ring{' '}
          <M>{String.raw`k`}</M>-scheme. (Here <M>{String.raw`k`}</M> can be replaced by any ring.)
        </p>
      </Exercise>

      <Exercise num="6.6.S">
        <p>
          (a) Define the notion of a (left) <strong>group scheme action</strong> (of a group scheme
          on a scheme).
        </p>
        <p>
          (b) Suppose <M>{String.raw`A`}</M> is a ring. Show that specifying an integer-valued
          grading on <M>{String.raw`A`}</M> is equivalent to specifying an action of{' '}
          <M>{String.raw`\G_m`}</M> on <M>{String.raw`\Spec A`}</M>. (This interpretation of a
          grading is surprisingly enlightening. Caution: there are two possible choices of the
          integer-valued grading, and there are reasons for both. Both are used in the literature.)
        </p>
      </Exercise>

      <Aside num="6.6.6" title="Hopf algebras">
        <p>
          Here is a notion that we won’t use, but it is easy enough to define now. Suppose{' '}
          <M>{String.raw`G = \Spec A`}</M> is an affine group scheme, i.e., a group scheme that is an
          affine scheme. The categorical definition of group scheme can be restated in terms of the
          ring <M>{String.raw`A`}</M>. (This requires thinking through{' '}
          <Ref to="/ch06#n6.3.5">Remark 6.3.5</Ref>; see{' '}
          <Ref to="/ch09#n9.1.B">Exercise 9.1.B</Ref>.) Then these axioms define a{' '}
          <strong><C id="hopf-algebra">Hopf algebra</C></strong>. For example, we have a
          “comultiplication map” <M>{String.raw`A \to A \otimes A`}</M>.
        </p>
      </Aside>

      <Exercise num="6.6.T">
        <p>
          As <M>{String.raw`\A^1_{\Z}`}</M> is a group scheme,{' '}
          <M>{String.raw`\Z[t]`}</M> has a Hopf algebra structure. Describe the comultiplication map{' '}
          <M>{String.raw`\Z[t] \to \Z[t] \otimes_{\Z} \Z[t]`}</M>.
        </p>
      </Exercise>
    </Section>
  )
}
