import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Proposition, Fig, RunIn, Ref,
} from '@/ui'
import {
  PullbackModuleWidget, PullbackAdjunctionWidget, TransitionPullbackWidget,
  PullbackNotLeftExactWidget, PushPullWidget, ProjectionFormulaWidget,
  IdealSheafPullbackWidget, ThreeDefinitionsWidget,
} from './widgets'

export default function S1603() {
  return (
    <Section num="16.3" title="Pullbacks of quasicoherent sheaves">
      <p>
        We next discuss the <C id="pullback-of-sheaves">pullback</C> of a quasicoherent sheaf: if{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is a{' '}
        <C id="morphism-of-schemes">morphism of schemes</C>, <M>{String.raw`\pi^*`}</M> is a
        covariant <C id="functor">functor</C>{' '}
        <M>{String.raw`\mathit{QCoh}_Y \to \mathit{QCoh}_X`}</M>. The notion of the pullback of a
        quasicoherent sheaf can be confusing on first (and second) glance. (For example, it is{' '}
        <em>not</em> the <C id="inverse-image-sheaf">inverse image sheaf</C>, although we will see
        that it is related.)
      </p>

      <p>
        Here are three contexts in which you have seen the pullback, or can understand it quickly.
        It may be helpful to keep these in mind, to keep you anchored in the long discussion that
        follows. Suppose <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on a scheme{' '}
        <M>{String.raw`Y`}</M>.
      </p>

      <p>
        (i) (<em>restriction to open subsets</em>) If <M>{String.raw`i \colon U \into Y`}</M> is an{' '}
        <C id="open-embedding">open immersion</C>, then <M>{String.raw`i^* \sG`}</M> is{' '}
        <M>{String.raw`\sG|_U`}</M>, the restriction of <M>{String.raw`\sG`}</M> to{' '}
        <M>{String.raw`U`}</M> (<Ref to="/ch02#n2.2.8">Example 2.2.8</Ref>).
      </p>

      <p>
        (ii) (<em>restriction to points</em>) If <M>{String.raw`i \colon p \into Y`}</M> is the
        &ldquo;inclusion&rdquo; of a point <M>{String.raw`p`}</M> in <M>{String.raw`Y`}</M> (for
        example, the <C id="closed-embedding">closed embedding</C> of a closed point; see{' '}
        <Ref to="/ch06#n6.3.J">Exercise 6.3.J(b)</Ref>), then <M>{String.raw`i^* \sG`}</M> is{' '}
        <M>{String.raw`\sG|_p`}</M>, the <C id="fiber-of-a-sheaf">fiber</C> of{' '}
        <M>{String.raw`\sG`}</M> at <M>{String.raw`p`}</M> (
        <Ref to="/ch04#n4.3.7">Definition 4.3.7</Ref>).
      </p>

      <p>
        The similarity of the notation <M>{String.raw`\sG|_U`}</M> and{' '}
        <M>{String.raw`\sG|_p`}</M> is precisely because both are pullbacks. Pullbacks (especially
        to <C id="locally-closed-subscheme">locally closed subschemes</C> or{' '}
        <C id="generic-point">generic points</C>) are often called <em>restriction</em>. For this
        reason, if <M>{String.raw`\pi \colon X \to Y`}</M> is some sort of inclusion (such as a
        locally closed embedding, or an &ldquo;inclusion of a generic point&rdquo;) then{' '}
        <M>{String.raw`\pi^* \sG`}</M> is often written as <M>{String.raw`\sG|_X`}</M> and called
        the <strong>restriction of <M>{String.raw`\sG`}</M> to <M>{String.raw`X`}</M></strong>, when{' '}
        <M>{String.raw`\pi`}</M> can be interpreted as some type of &ldquo;inclusion&rdquo;.
      </p>

      <p>
        (iii) (<em>pulling back vector bundles</em>) Suppose <M>{String.raw`\sG`}</M> is a{' '}
        <C id="locally-free-sheaf">locally free sheaf</C> on <M>{String.raw`Y`}</M>,{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is any morphism. If{' '}
        <M>{String.raw`\{U_i\}`}</M> are trivializing open neighborhoods for{' '}
        <M>{String.raw`\sG`}</M>, and{' '}
        <M>{String.raw`T_{ij} \in \mathrm{GL}_r(\sO_Y(U_i \cap U_j))`}</M> are{' '}
        <C id="transition-function">transition matrices</C> for <M>{String.raw`\sG`}</M> between{' '}
        <M>{String.raw`U_i`}</M> and <M>{String.raw`U_j`}</M>, then{' '}
        <M>{String.raw`\{\pi^{-1}U_i\}`}</M> are trivializing open neighborhoods for{' '}
        <M>{String.raw`\pi^* \sG`}</M>, and <M>{String.raw`\pi^* T_{ij}`}</M> are transition
        matrices for <M>{String.raw`\pi^* \sG`}</M>. (This will be established in{' '}
        <Ref to="/ch16#n16.3.7">Theorem 16.3.7(3)</Ref>.)
      </p>

      <Expand kind="widget" title="Pull back a line bundle by pulling back its transition functions">
        <p>
          Item (iii) is the most usable description of the pullback there is: a{' '}
          <C id="vector-bundle">vector bundle</C> is glued from trivial pieces by a collection of
          matrices, and to pull it back you pull back those matrices as functions and glue again.
          Nothing else needs to move. Turn the two dials below and watch{' '}
          <M>{String.raw`\sO(n)`}</M> on <M>{String.raw`\P^1`}</M> come back as{' '}
          <M>{String.raw`\sO(ne)`}</M> under the <M>{String.raw`e`}</M>-th power map.
        </p>
        <TransitionPullbackWidget />
      </Expand>

      <p id="n16.3.1" className="scroll-mt-24">
        <RunIn>16.3.1. Strategy.</RunIn>
        We will see three different ways of thinking about the pullback. Each has significant
        disadvantages, but together they give a good understanding.
      </p>

      <p>
        (a) Because we are understanding quasicoherent sheaves in terms of affine open sets, and
        modules over the corresponding rings, we begin with an interpretation in this vein. This
        will be very useful for proving and understanding facts. The disadvantage is that it is
        annoying to make a definition out of this (when the target is not affine), because gluing
        arguments can be tedious.
      </p>

      <p>
        (b) As we saw with <C id="fibered-product">fibered product</C>, gluing arguments can be made
        simpler using <C id="universal-property">universal properties</C>, so our second
        &ldquo;definition&rdquo; will be by universal property. This is elegant, but has the
        disadvantage that it still needs a construction, and because it works in the larger category
        of <M>{String.raw`\sO`}</M>-modules, it isn&rsquo;t clear from the universal property that
        it takes quasicoherent sheaves to quasicoherent sheaves. But if the target is affine, our
        construction of (a) is easily seen to satisfy universal property. Furthermore, the universal
        property is &ldquo;local on the target&rdquo;: if{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is any morphism,{' '}
        <M>{String.raw`i \colon U \into Y`}</M> is an open immersion, and{' '}
        <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on <M>{String.raw`Y`}</M>, then if{' '}
        <M>{String.raw`\pi^* \sG`}</M> exists, then its restriction to{' '}
        <M>{String.raw`\pi^{-1}(U)`}</M> is (canonically identified with){' '}
        <M>{String.raw`(\pi|_U)^*(\sG|_U)`}</M>. Thus if the pullback exists in general (even as an{' '}
        <M>{String.raw`\sO`}</M>-module), affine-locally on <M>{String.raw`Y`}</M> it looks like the
        construction of (a) (and thus is quasicoherent).
      </p>

      <p>
        (c) The third definition is one that works on <C id="ringed-space">ringed spaces</C> in
        general. It is short, and is easily seen to satisfy the universal property. It doesn&rsquo;t
        obviously take quasicoherent sheaves to quasicoherent sheaves (at least in the way that we
        have defined quasicoherent sheaves) &mdash; a priori it takes quasicoherent sheaves to{' '}
        <M>{String.raw`\sO`}</M>-modules. But thanks to the discussion at the end of (b) above,
        which used (a), this shows that the pullback of a quasicoherent sheaf is indeed
        quasicoherent.
      </p>

      <Expand kind="widget" title="Three definitions, and what each one is good for">
        <p>
          It is easy to lose the thread of a section that defines the same object three times. The
          panel below keeps the bookkeeping straight: each definition is a different door into the
          same room, and the arrows record which door proves which property.
        </p>
        <ThreeDefinitionsWidget />
      </Expand>

      <p id="n16.3.2" className="scroll-mt-24">
        <RunIn>16.3.2. First attempt at describing the pullback, using affines.</RunIn>
        Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of schemes, and{' '}
        <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on <M>{String.raw`Y`}</M>. We want to
        define the pullback quasicoherent sheaf <M>{String.raw`\pi^* \sG`}</M> on{' '}
        <M>{String.raw`X`}</M> in terms of affine open sets on <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M>. Suppose{' '}
        <M>{String.raw`\Spec A \subset X`}</M>, <M>{String.raw`\Spec B \subset Y`}</M> are affine
        open sets, with <M>{String.raw`\pi(\Spec A) \subset \Spec B`}</M>. Suppose{' '}
        <M>{String.raw`\sG|_{\Spec B} \iso \widetilde{N}`}</M>. Perhaps motivated by the fact that
        pullback should relate to <C id="tensor-product">tensor product</C>, we want
      </p>

      <EqTag tag="16.3.2.1">{String.raw`\Gamma(\Spec A, \pi^* \sG) = N \otimes_B A.`}</EqTag>

      <p>
        More precisely, we would like <M>{String.raw`\Gamma(\Spec A, \pi^* \sG)`}</M> and{' '}
        <M>{String.raw`N \otimes_B A`}</M> to be identified. This could mean that we use this to
        construct a definition of <M>{String.raw`\pi^* \sG`}</M>, by &ldquo;gluing all this
        information together&rdquo; (and showing it is well-defined). Or it could mean that we
        define <M>{String.raw`\pi^* \sG`}</M> in some other way, and then find a natural
        identification (16.3.2.1). The first approach can be made to work (and{' '}
        <Ref to="/ch16#n16.3.3">&sect;16.3.3</Ref> is the first step), but we will follow the
        second.
      </p>

      <Fig id="16.1" />

      <Expand kind="widget" title="What N ⊗B A does to the fibers over a point">
        <p>
          Figure 16.1 is the entire module-theoretic story in one picture: an affine patch{' '}
          <M>{String.raw`\Spec A`}</M> upstairs sits over an affine patch{' '}
          <M>{String.raw`\Spec B`}</M> downstairs, the sheaf downstairs is{' '}
          <M>{String.raw`\widetilde{N}`}</M>, and the sheaf upstairs is{' '}
          <M>{String.raw`\widetilde{N \otimes_B A}`}</M>. Below, take{' '}
          <M>{String.raw`B = k[y] \to A = k[x]`}</M> with <M>{String.raw`y \mapsto x^d`}</M> and
          watch what tensoring does to a skyscraper: the single point downstairs is replaced by its
          whole preimage upstairs, multiplicities and all. Slide the point to{' '}
          <M>{String.raw`0`}</M> and the <M>{String.raw`d`}</M> preimages crash together into one
          fat point of length <M>{String.raw`d`}</M> &mdash; the pullback has noticed the branching
          without being told about it.
        </p>
        <PullbackModuleWidget />
      </Expand>

      <p id="n16.3.3" className="scroll-mt-24">
        <RunIn>16.3.3.</RunIn>
        We begin this project by <em>fixing</em> an affine open subset{' '}
        <M>{String.raw`\Spec B \subset Y`}</M>. To avoid confusion, let{' '}
        <M>{String.raw`\phi = \pi|_{\pi^{-1}(\Spec B)} \colon \pi^{-1}(\Spec B) \to \Spec B`}</M>.
        We will define a quasicoherent sheaf on <M>{String.raw`\pi^{-1}(\Spec B)`}</M> that will
        turn out to be <M>{String.raw`\phi^*(\sG|_{\Spec B})`}</M> (and will also be the restriction
        of <M>{String.raw`\pi^* \sG`}</M> to <M>{String.raw`\pi^{-1}(\Spec B)`}</M>).
      </p>

      <p>
        If <M>{String.raw`\Spec A_f \subset \Spec A`}</M> is a distinguished open set, then
      </p>

      <MD>{String.raw`\Gamma(\Spec A_f, \phi^* \sG) = N \otimes_B A_f = (N \otimes_B A)_f = \Gamma(\Spec A, \phi^* \sG)_f`}</MD>

      <p>
        where &ldquo;<M>{String.raw`=`}</M>&rdquo; means &ldquo;canonically isomorphic&rdquo;. Define
        the restriction map{' '}
        <M>{String.raw`\Gamma(\Spec A, \phi^* \sG) \to \Gamma(\Spec A_f, \phi^* \sG)`}</M>,
      </p>

      <EqTag tag="16.3.3.1">{String.raw`\Gamma(\Spec A, \phi^* \sG) \to \Gamma(\Spec A, \phi^* \sG) \otimes_A A_f,`}</EqTag>

      <p>
        by <M>{String.raw`\alpha \mapsto \alpha \otimes 1`}</M> (of course). Thus{' '}
        <M>{String.raw`\phi^* \sG`}</M> is (or: extends to) a quasicoherent sheaf on{' '}
        <M>{String.raw`\pi^{-1}(\Spec B)`}</M> (by{' '}
        <Ref to="/ch13#n13.3.D">Exercise 13.3.D</Ref>).
      </p>

      <p>
        We have now defined a quasicoherent sheaf on <M>{String.raw`\pi^{-1}(\Spec B)`}</M>, for
        every affine open subset <M>{String.raw`\Spec B \subset Y`}</M>. We want to show that this
        construction, as <M>{String.raw`\Spec B`}</M> varies, glues into a single quasicoherent
        sheaf on <M>{String.raw`X`}</M>.
      </p>

      <p>
        You are welcome to do this gluing appropriately, for example using the distinguished affine
        base of <M>{String.raw`Y`}</M> (<Ref to="/ch13#n13.3.1">&sect;13.3.1</Ref>). This works, but
        can be confusing, so we take another approach.
      </p>

      <p id="n16.3.4" className="scroll-mt-24">
        <RunIn>16.3.4. Universal property definition of pullback.</RunIn>
        Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of ringed spaces, and{' '}
        <M>{String.raw`\sG`}</M> is an <M>{String.raw`\sO_Y`}</M>-module. (We are of course
        interested in the case where <M>{String.raw`\pi`}</M> is a morphism of schemes, and{' '}
        <M>{String.raw`\sG`}</M> is quasicoherent. Even once we specialize our discussion to
        schemes, much of our discussion will extend without change to this more general situation.)
        We &ldquo;define&rdquo; the pullback <M>{String.raw`\pi^* \sG`}</M> as an{' '}
        <M>{String.raw`\sO_X`}</M>-module, using the following adjointness universal property: for
        any <M>{String.raw`\sO_X`}</M>-module <M>{String.raw`\sF`}</M>, there is a bijection{' '}
        <M>{String.raw`\Hom_{\sO_X}(\pi^* \sG, \sF) \leftrightarrow \Hom_{\sO_Y}(\sG, \pi_* \sF)`}</M>
        , and these bijections are functorial in <M>{String.raw`\sF`}</M>. By universal property
        nonsense, this determines <M>{String.raw`\pi^* \sG`}</M> up to unique isomorphism; we just
        need to make sure that it exists (which is why the word &ldquo;define&rdquo; is in quotes).
        Notice that we avoid worrying about when the pushforward of a quasicoherent sheaf{' '}
        <M>{String.raw`\sF`}</M> is quasicoherent by working in the larger category of{' '}
        <M>{String.raw`\sO`}</M>-modules.
      </p>

      <Expand kind="widget" title="Count both sides of the adjunction">
        <p>
          The universal property says the two Hom-sets are the same set, dressed differently. Here
          is a case where you can count them. Take{' '}
          <M>{String.raw`\pi \colon \Spec k[x] \to \Spec k[y]`}</M> with{' '}
          <M>{String.raw`y \mapsto x^d`}</M>, let <M>{String.raw`\sG`}</M> be the fat point{' '}
          <M>{String.raw`k[y]/(y^a)`}</M> downstairs and <M>{String.raw`\sF`}</M> the fat point{' '}
          <M>{String.raw`k[x]/(x^b)`}</M> upstairs. Then{' '}
          <M>{String.raw`\pi^* \sG`}</M> is <M>{String.raw`k[x]/(x^{ad})`}</M>, while{' '}
          <M>{String.raw`\pi_* \sF`}</M> is <M>{String.raw`k[x]/(x^b)`}</M> regarded as a{' '}
          <M>{String.raw`k[y]`}</M>-module. Both Hom-spaces have dimension{' '}
          <M>{String.raw`\min(ad, b)`}</M>, for every setting of the three dials.
        </p>
        <PullbackAdjunctionWidget />
      </Expand>

      <Exercise num="16.3.A" title="important">
        <p>
          If <M>{String.raw`Y`}</M> is affine, say <M>{String.raw`Y = \Spec B`}</M>, show that the
          construction of the quasicoherent sheaf in{' '}
          <Ref to="/ch16#n16.3.3">&sect;16.3.3</Ref> satisfies this universal property of pullback
          of <M>{String.raw`\sG`}</M>. Thus calling this sheaf <M>{String.raw`\pi^* \sG`}</M> is
          justified. (Hint: Interpret both sides of the alleged bijection explicitly. The
          adjointness in the ring/module case should turn up.)
        </p>
      </Exercise>

      <Exercise num="16.3.B" title="important">
        <p>
          Suppose <M>{String.raw`i \colon U \into X`}</M> is an open embedding of ringed spaces, and{' '}
          <M>{String.raw`\sF`}</M> is an <M>{String.raw`\sO_X`}</M>-module. Show that{' '}
          <M>{String.raw`\sF|_U`}</M> satisfies the universal property of{' '}
          <M>{String.raw`i^* \sF`}</M> (and thus deserves to be called{' '}
          <M>{String.raw`i^* \sF`}</M>). In other words, for each{' '}
          <M>{String.raw`\sO_U`}</M>-module <M>{String.raw`\mathscr{E}`}</M>, describe a bijection
        </p>
        <MD>{String.raw`\Hom_{\sO_U}(\sF|_U, \mathscr{E}) \longleftrightarrow \Hom_{\sO_X}(\sF, i_* \mathscr{E}),`}</MD>
        <p>
          functorial in <M>{String.raw`\mathscr{E}`}</M>.
        </p>
      </Exercise>

      <p>
        We next show that if <M>{String.raw`\pi^* \sG`}</M> satisfies the universal property (for
        the morphism <M>{String.raw`\pi \colon X \to Y`}</M>), then if{' '}
        <M>{String.raw`j \colon V \into Y`}</M> is any open subset, and{' '}
        <M>{String.raw`i \colon U = \pi^{-1}(V) \into X`}</M> (see (16.3.4.1)), then{' '}
        <M>{String.raw`(\pi^* \sG)|_U`}</M> satisfies the universal property for{' '}
        <M>{String.raw`\pi|_U \colon U \to V`}</M>. Thus{' '}
        <M>{String.raw`(\pi^* \sG)|_U`}</M> deserves to be called{' '}
        <M>{String.raw`\pi|_U^*(\sG|_V)`}</M>. You will notice that we really need to work with{' '}
        <M>{String.raw`\sO`}</M>-modules, not just with quasicoherent sheaves.
      </p>

      <EqTag tag="16.3.4.1">{String.raw`\begin{array}{ccc}
\pi^{-1}(V) \;=\; U & \overset{i}{\hookrightarrow} & X \\
{\scriptstyle \pi|_U} \Big\downarrow & & \Big\downarrow {\scriptstyle \pi} \\
V & \overset{j}{\hookrightarrow} & Y
\end{array}`}</EqTag>

      <p>
        If <M>{String.raw`\sF'`}</M> is an <M>{String.raw`\sO_U`}</M>-module, we have a series of
        bijections (using Important Exercise 16.3.B and adjointness of pullback and pushforward):
      </p>

      <MD>{String.raw`\begin{array}{rcl}
\Hom_{\sO_U}((\pi^* \sG)|_U, \sF') & \iso & \Hom_{\sO_U}(i^*(\pi^* \sG), \sF') \\
& \iso & \Hom_{\sO_X}(\pi^* \sG, i_* \sF') \\
& \iso & \Hom_{\sO_Y}(\sG, \pi_* i_* \sF') \\
& \iso & \Hom_{\sO_Y}(\sG, j_*(\pi|_U)_* \sF') \\
& \iso & \Hom_{\sO_V}(j^* \sG, (\pi|_U)_* \sF') \\
& \iso & \Hom_{\sO_V}(\sG|_V, (\pi|_U)_* \sF').
\end{array}`}</MD>

      <p>
        We have thus described a bijection
      </p>

      <MD>{String.raw`\Hom_{\sO_U}((\pi^* \sG)|_U, \sF') \leftrightarrow \Hom_{\sO_V}(\sG|_V, (\pi|_U)_* \sF'),`}</MD>

      <p>
        which is clearly (by construction) functorial in <M>{String.raw`\sF'`}</M>. Hence the
        discussion in the first paragraph of <Ref to="/ch16#n16.3.4">&sect;16.3.4</Ref> is
        justified. For example, thanks to Important Exercise 16.3.A, the pullback{' '}
        <M>{String.raw`\pi^*`}</M> exists if <M>{String.raw`Y`}</M> is an open subset of an affine
        scheme.
      </p>

      <p>
        At this point, we could show that the pullback exists, following the idea behind the
        construction of the fibered product: we would start with the definition when{' '}
        <M>{String.raw`Y`}</M> is affine, and &ldquo;glue&rdquo;. We will instead take another
        route.
      </p>

      <p id="n16.3.5" className="scroll-mt-24">
        <RunIn>
          16.3.5. Third definition: pullback of <M>{String.raw`\sO`}</M>-modules via explicit
          construction.
        </RunIn>
        Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of ringed spaces, and{' '}
        <M>{String.raw`\sG`}</M> is an <M>{String.raw`\sO_Y`}</M>-module. Of course, our case of
        interest is if <M>{String.raw`\pi`}</M> is a morphism of schemes, and{' '}
        <M>{String.raw`\sG`}</M> is quasicoherent. Now <M>{String.raw`\pi^{-1}\sG`}</M> is a{' '}
        <M>{String.raw`\pi^{-1}\sO_Y`}</M>-module. (Notice that we are using the ringed space{' '}
        <M>{String.raw`(X, \pi^{-1}\sO_Y)`}</M>, not <M>{String.raw`(X, \sO_X)`}</M>. The inverse
        image construction <M>{String.raw`\pi^{-1}`}</M> was discussed in{' '}
        <Ref to="/ch02#s2.7">&sect;2.7</Ref>.) Furthermore, <M>{String.raw`\sO_X`}</M> is also a{' '}
        <M>{String.raw`\pi^{-1}\sO_Y`}</M>-module, via the map{' '}
        <M>{String.raw`\pi^{-1}\sO_Y \to \sO_X`}</M> that is part of the data of the morphism{' '}
        <M>{String.raw`\pi`}</M>. Define the <strong>pullback</strong> of{' '}
        <M>{String.raw`\sG`}</M> by <M>{String.raw`\pi`}</M> as the{' '}
        <M>{String.raw`\sO_X`}</M>-module
      </p>

      <EqTag tag="16.3.5.1">{String.raw`\pi^* \sG := \pi^{-1}\sG \otimes_{\pi^{-1}\sO_Y} \sO_X.`}</EqTag>

      <p>
        It is immediate that pullback is a covariant functor{' '}
        <M>{String.raw`\pi^* \colon \mathit{Mod}_{\sO_Y} \to \mathit{Mod}_{\sO_X}`}</M>.
      </p>

      <Exercise num="16.3.C" title="important">
        <p>
          Show that this definition (16.3.5.1) of pullback satisfies the universal property. Thus
          the pullback exists, at least as a functor{' '}
          <M>{String.raw`\mathit{Mod}_{\sO_Y} \to \mathit{Mod}_{\sO_X}`}</M>.
        </p>
      </Exercise>

      <Exercise num="16.3.D" title="important">
        <p>
          Show that if <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of schemes, then{' '}
          <M>{String.raw`\pi^*`}</M> gives a covariant functor{' '}
          <M>{String.raw`\mathit{QCoh}_Y \to \mathit{QCoh}_X`}</M>. (You might use{' '}
          <Ref to="/ch16#n16.3.3">&sect;16.3.3</Ref>, Exercise 16.3.B, Exercise 16.3.A, and/or{' '}
          <Ref to="/ch16#n16.3.4">&sect;16.3.4</Ref>.)
        </p>
      </Exercise>

      <p>The following is then immediate from the universal property.</p>

      <Proposition num="16.3.6">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a quasicompact, quasiseparated
            morphism. Then{' '}
            <M>{String.raw`(\pi^* \colon \mathit{QCoh}_Y \to \mathit{QCoh}_X, \pi_* \colon \mathit{QCoh}_X \to \mathit{QCoh}_Y)`}</M>{' '}
            are an adjoint pair: there is an isomorphism
          </em>
        </p>
        <EqTag tag="16.3.6.1">{String.raw`\Hom_{\sO_X}(\pi^* \sG, \sF) \iso \Hom_{\sO_Y}(\sG, \pi_* \sF),`}</EqTag>
        <p>
          <em>
            functorial in both <M>{String.raw`\sF \in \mathit{QCoh}_X`}</M> and{' '}
            <M>{String.raw`\sG \in \mathit{QCoh}_Y`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        The &ldquo;quasicompact and quasiseparated&rdquo; hypotheses are solely to ensure that{' '}
        <M>{String.raw`\pi_*`}</M> indeed sends <M>{String.raw`\mathit{QCoh}_X`}</M> to{' '}
        <M>{String.raw`\mathit{QCoh}_Y`}</M> (<Ref to="/ch13#n13.3.F">Exercise 13.3.F</Ref> ={' '}
        <Ref to="/ch16#n16.2.1">Theorem 16.2.1</Ref>).
      </p>

      <p>We are now ready to show that pullback has all sorts of desired properties.</p>

      <Theorem num="16.3.7">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is a morphism of schemes, and{' '}
            <M>{String.raw`\sG`}</M> is a quasicoherent sheaf on <M>{String.raw`Y`}</M>.
          </em>
        </p>
        <ol className="ml-6 list-none space-y-1.5">
          <li>
            <em>
              (1) (<em>pullback preserves the structure sheaf</em>) There is a canonical isomorphism{' '}
              <M>{String.raw`\pi^* \sO_Y \iso \sO_X`}</M>.
            </em>
          </li>
          <li>
            <em>
              (2) (<em>pullback preserves finite type quasicoherent sheaves</em>) If{' '}
              <M>{String.raw`\sG`}</M> is a finite type quasicoherent sheaf, so is{' '}
              <M>{String.raw`\pi^* \sG`}</M>. Hence if <M>{String.raw`X`}</M> is locally Noetherian,
              and <M>{String.raw`\sG`}</M> is coherent, then so is <M>{String.raw`\pi^* \sG`}</M>.
              (It is not always true that the pullback of a coherent sheaf is coherent, and the
              interested reader can think of a counterexample.)
            </em>
          </li>
          <li>
            <em>
              (3) (<em>pullback preserves vector bundles, and their transition functions</em>) If{' '}
              <M>{String.raw`\sG`}</M> is locally free sheaf of rank <M>{String.raw`r`}</M>, then so
              is <M>{String.raw`\pi^* \sG`}</M>. (In particular, the pullback of an{' '}
              <C id="invertible-sheaf">invertible sheaf</C> is invertible.) Furthermore, if{' '}
              <M>{String.raw`\{U_i\}`}</M> are trivializing open neighborhoods for{' '}
              <M>{String.raw`\sG`}</M>, and{' '}
              <M>{String.raw`T_{ij} \in \mathrm{GL}_r(\sO_Y(U_i \cap U_j))`}</M> are transition
              matrices for <M>{String.raw`\sG`}</M> between <M>{String.raw`U_i`}</M> and{' '}
              <M>{String.raw`U_j`}</M>, then <M>{String.raw`\{\pi^{-1}U_i\}`}</M> are trivializing
              open neighborhoods for <M>{String.raw`\pi^* \sG`}</M>, and{' '}
              <M>{String.raw`\pi^* T_{ij}`}</M> are transition matrices for{' '}
              <M>{String.raw`\pi^* \sG`}</M>.
            </em>
          </li>
          <li>
            <em>
              (4) (<em>functoriality in the morphism</em>) If{' '}
              <M>{String.raw`\xi \colon W \to X`}</M> is a morphism of schemes, then there is a
              canonical isomorphism{' '}
              <M>{String.raw`\xi^* \pi^* \sG \iso (\pi \circ \xi)^* \sG`}</M>.
            </em>
          </li>
          <li>
            <em>
              (5) (<em>functoriality in the quasicoherent sheaf</em>) <M>{String.raw`\pi^*`}</M> is
              a functor <M>{String.raw`\mathit{QCoh}_Y \to \mathit{QCoh}_X`}</M>.
            </em>
          </li>
          <li>
            <em>
              (6) (<em>pulling back a section</em>) Note that a section of{' '}
              <M>{String.raw`\sG`}</M> is the data of a map{' '}
              <M>{String.raw`\sO_Y \to \sG`}</M>. By (1) and (5), if{' '}
              <M>{String.raw`s \colon \sO_Y \to \sG`}</M> is a section of <M>{String.raw`\sG`}</M>{' '}
              then there is a natural section{' '}
              <M>{String.raw`\pi^* s \colon \sO_X \to \pi^* \sG`}</M> of{' '}
              <M>{String.raw`\pi^* \sG`}</M>. The pullback of the locus where{' '}
              <M>{String.raw`s`}</M> vanishes is the locus where the pulled-back section{' '}
              <M>{String.raw`\pi^* s`}</M> vanishes.
            </em>
          </li>
          <li>
            <em>
              (7) (<em>pullback on stalks</em>) If <M>{String.raw`\pi \colon X \to Y`}</M>,{' '}
              <M>{String.raw`\pi(p) = q`}</M>, then pullback induces an isomorphism
            </em>
            <EqTag tag="16.3.7.1">{String.raw`(\pi^* \sG)_p \; \overset{\sim}{\longrightarrow} \; \sG_q \otimes_{\sO_{Y,q}} \sO_{X,p} \, .`}</EqTag>
          </li>
          <li>
            <em>
              (8) (<em>pullback on fibers of the quasicoherent sheaves</em>) Pullback of fibers are
              given as follows: if <M>{String.raw`\pi \colon X \to Y`}</M>, where{' '}
              <M>{String.raw`\pi(p) = q`}</M>, then the map
            </em>
            <MD>{String.raw`(\pi^* \sG)|_p \; \overset{\sim}{\longrightarrow} \; \sG|_q \otimes_{\kappa(q)} \kappa(p)`}</MD>
            <em>induced by (16.3.7.1) is an isomorphism.</em>
          </li>
          <li>
            <em>
              (9) (<em>pullback preserves tensor product</em>){' '}
              <M>{String.raw`\pi^*(\sG \otimes_{\sO_Y} \sG') = \pi^* \sG \otimes_{\sO_X} \pi^* \sG'`}</M>
              . (Here <M>{String.raw`\sG'`}</M> is also a quasicoherent sheaf on{' '}
              <M>{String.raw`Y`}</M>.)
            </em>
          </li>
          <li>
            <em>
              (10) Pullback is a <C id="right-exact-functor">right-exact functor</C>.
            </em>
          </li>
        </ol>
      </Theorem>

      <p>
        All of the above are interconnected in obvious ways that you should be able to prove by
        hand. (As just one example: the <C id="germ">germ</C> of a pulled back section, (6), is the
        expected element of the pulled back <C id="stalk">stalk</C>, (7).) In fact much more is
        true, that you should be able to prove on a moment&rsquo;s notice, such as for example that
        the pullback of the <C id="symmetric-algebra">symmetric power</C> of a locally free sheaf is
        naturally isomorphic to the symmetric power of the pullback, and similarly for wedge powers
        and tensor powers.
      </p>

      <Exercise num="16.3.E" title="important">
        <p>
          Prove Theorem 16.3.7. Possible hints: You may find it convenient to do right-exactness
          (10) early; it is related to right-exactness of <M>{String.raw`\otimes`}</M>. For the
          tensor product fact (9), show that{' '}
          <M>{String.raw`(M \otimes_B A) \otimes (N \otimes_B A) \iso (M \otimes_B N) \otimes_B A`}</M>
          , and that this behaves well with respect to localization. The proof of the fiber fact (8)
          is as follows. Given a ring map <M>{String.raw`B \to A`}</M> with{' '}
          <M>{String.raw`[\fm] \mapsto [\fn]`}</M>, where{' '}
          <M>{String.raw`\fm \subset A`}</M> and <M>{String.raw`\fn \subset B`}</M> are{' '}
          <C id="maximal-ideal">maximal ideals</C>, show that{' '}
          <M>{String.raw`(N \otimes_B A) \otimes_A (A/\fm) \iso (N \otimes_B (B/\fn)) \otimes_{B/\fn} (A/\fm)`}</M>{' '}
          by showing both sides are isomorphic to{' '}
          <M>{String.raw`N \otimes_B (A/\fm)`}</M>.
        </p>
      </Exercise>

      <Exercise num="16.3.F" title="unimportant">
        <p>
          Verify that the following is an example showing that pullback is not left-exact: consider
          the <C id="exact-sequence">exact sequence</C> of sheaves on{' '}
          <M>{String.raw`\A^1_k`}</M>, where <M>{String.raw`i \colon p \into \A^1_k`}</M> is the
          origin:
        </p>
        <MD>{String.raw`0 \to \sO_{\A^1_k}(-p) \to \sO_{\A^1_k} \to i_* \sO|_p \to 0.`}</MD>
        <p>
          (This is the closed subscheme exact sequence for{' '}
          <M>{String.raw`p \in \A^1_k`}</M>, and corresponds to the exact sequence of{' '}
          <M>{String.raw`k[t]`}</M>-modules{' '}
          <M>{String.raw`0 \to tk[t] \to k[t] \to k \to 0`}</M>. Warning: here{' '}
          <M>{String.raw`\sO|_p`}</M> is not the stalk <M>{String.raw`\sO_p`}</M>; it is the{' '}
          <C id="structure-sheaf">structure sheaf</C> of the scheme <M>{String.raw`p`}</M>.)
          Restrict to <M>{String.raw`p`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch left-exactness fail as the point slides to the origin">
        <p>
          The whole failure is visible in one number. Restricting to a point{' '}
          <M>{String.raw`s \neq 0`}</M>, the map{' '}
          <M>{String.raw`\sO(-p) \to \sO`}</M> is multiplication by <M>{String.raw`s`}</M>, an
          isomorphism of one-dimensional fibers. Restricting to <M>{String.raw`s = 0`}</M> it
          becomes multiplication by <M>{String.raw`0`}</M>. The right-hand end of the sequence
          survives &mdash; that is right-exactness &mdash; but the injectivity on the left is gone.
        </p>
        <PullbackNotLeftExactWidget />
      </Expand>

      <Exercise num="16.3.G" title="the push-pull formula, cf. Exercise 18.8.B">
        <p>
          Suppose <M>{String.raw`\psi \colon Z \to Y`}</M> is any morphism, and both{' '}
          <M>{String.raw`\pi \colon X \to Y`}</M> and <M>{String.raw`\pi' \colon W \to Z`}</M> are
          quasicompact and quasiseparated (so pushforwards send quasicoherent sheaves to
          quasicoherent sheaves). Suppose <M>{String.raw`\sF`}</M> is a quasicoherent sheaf on{' '}
          <M>{String.raw`X`}</M>. Suppose
        </p>
        <EqTag tag="16.3.7.2">{String.raw`\begin{array}{ccc}
W & \overset{\psi'}{\longrightarrow} & X \\
{\scriptstyle \pi'} \Big\downarrow & & \Big\downarrow {\scriptstyle \pi} \\
Z & \overset{\psi}{\longrightarrow} & Y
\end{array}`}</EqTag>
        <p>
          is a commutative diagram. Describe a natural morphism{' '}
          <M>{String.raw`\psi^* \pi_* \sF \to \pi'_*(\psi')^* \sF`}</M> of quasicoherent sheaves on{' '}
          <M>{String.raw`Z`}</M>. (Possible hint: first do the special case where (16.3.7.2) is a{' '}
          <C id="cartesian-diagram">Cartesian diagram</C>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Build the push-pull map one adjunction at a time">
        <p>
          There is nothing to invent here: the map is forced, and assembling it is a three-step
          crank turn using nothing but the unit and counit of the adjunction{' '}
          <M>{String.raw`(\pi^*, \pi_*)`}</M>. Step through it and the &ldquo;natural
          morphism&rdquo; stops being mysterious.
        </p>
        <PushPullWidget />
      </Expand>

      <p>
        By applying the above exercise in the special case where <M>{String.raw`Z`}</M> is a point{' '}
        <M>{String.raw`q`}</M> of <M>{String.raw`Y`}</M>, we see that there is a natural map from
        the fiber of the pushforward to the sections over the fiber:
      </p>

      <EqTag tag="16.3.7.3">{String.raw`\pi_* \sF \otimes \kappa(q) \to \Gamma(\pi^{-1}(q), \sF|_{\pi^{-1}(q)}).`}</EqTag>

      <p>
        One might hope that (16.3.7.3) is an isomorphism, i.e., that{' '}
        <M>{String.raw`\pi_* \sF`}</M> &ldquo;glues together&rdquo; the fibers{' '}
        <M>{String.raw`\Gamma(\pi^{-1}(q), \sF|_{\pi^{-1}(q)})`}</M>. This is too much to ask, but
        at least (16.3.7.3) gives a map. (In fact, under just the right circumstances, (16.3.7.3) is
        an isomorphism, see <Ref to="/ch28#s28.1">&sect;28.1</Ref>.)
      </p>

      <Exercise num="16.3.H" title="projection formula, to be generalized in Exercise 18.8.E">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to Y`}</M> is quasicompact and quasiseparated, and{' '}
          <M>{String.raw`\sF`}</M> and <M>{String.raw`\sG`}</M> are quasicoherent sheaves on{' '}
          <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> respectively.
        </p>
        <p>
          (a) Describe a natural morphism{' '}
          <M>{String.raw`(\pi_* \sF) \otimes \sG \to \pi_*(\sF \otimes \pi^* \sG)`}</M>.
        </p>
        <p>
          (b) If <M>{String.raw`\sG`}</M> is locally free, show that this natural morphism is an
          isomorphism. (Hint: what if <M>{String.raw`\sG`}</M> is free?)
        </p>
        <p>
          (c) If <M>{String.raw`\pi`}</M> is affine, then show that this natural morphism is an
          isomorphism.
        </p>
      </Exercise>

      <Expand kind="widget" title="The projection formula when G is free">
        <p>
          Part (b)&rsquo;s hint is the whole proof. When{' '}
          <M>{String.raw`\sG = \sO_Y^{\oplus r}`}</M>, both sides are literally{' '}
          <M>{String.raw`r`}</M> copies of <M>{String.raw`\pi_* \sF`}</M>, because{' '}
          <M>{String.raw`\pi^*`}</M> and <M>{String.raw`\pi_*`}</M> both commute with finite direct
          sums; local freeness then lets you glue the local statements. Slide{' '}
          <M>{String.raw`r`}</M> and watch the two stacks stay level.
        </p>
        <ProjectionFormulaWidget />
      </Expand>

      <p id="n16.3.8" className="scroll-mt-24">
        <RunIn>16.3.8. Remark: Flatness.</RunIn>
        Given <M>{String.raw`\pi \colon X \to Y`}</M>, if the functor{' '}
        <M>{String.raw`\pi^*`}</M> from quasicoherent sheaves on <M>{String.raw`Y`}</M> to
        quasicoherent sheaves on <M>{String.raw`X`}</M> is exact (not just right-exact as given by
        Theorem 16.3.7(10)), we will say that <M>{String.raw`\pi`}</M> is a{' '}
        <strong><C id="flat-morphism">flat morphism</C></strong>. This is an incredibly important
        notion. We will return to it (and define it in a different-looking, equivalent but better
        way) in <Ref to="/ch24#s24.1">Chapter 24</Ref>; see{' '}
        <Ref to="/ch24#n24.2.L">Exercise 24.2.L</Ref>.
      </p>

      <p id="n16.3.9" className="scroll-mt-24">
        <RunIn>16.3.9. Remark: Pulling back ideal sheaves.</RunIn>
        There is one subtlety in pulling back quasicoherent <em>ideal</em> sheaves. Suppose{' '}
        <M>{String.raw`i \colon X \into Y`}</M> is a closed embedding, and{' '}
        <M>{String.raw`\mu \colon Y' \to Y`}</M> is an arbitrary morphism. Let{' '}
        <M>{String.raw`X' := X \times_Y Y'`}</M>. As &ldquo;closed embeddings pull back&rdquo; (
        <Ref to="/ch09#n9.2.2">&sect;9.2.2</Ref>), the pulled back map{' '}
        <M>{String.raw`i' \colon X' \to Y'`}</M> is a closed embedding.
      </p>

      <MD>{String.raw`\begin{array}{ccc}
X' & \longrightarrow & X \\
{\scriptstyle i'} \Big\downarrow & & \Big\downarrow {\scriptstyle i} \\
Y' & \overset{\mu}{\longrightarrow} & Y
\end{array}`}</MD>

      <p>
        Now <M>{String.raw`\mu^*`}</M> induces canonical isomorphisms{' '}
        <M>{String.raw`\mu^* \sO_Y \iso \sO_{Y'}`}</M> and{' '}
        <M>{String.raw`\mu^*(i_* \sO_X) \iso (i'_* \sO_{X'})`}</M>. (Why is the latter isomorphism
        true? Hint: check affine-locally.) But it is <em>not</em> necessarily true that{' '}
        <M>{String.raw`\mu^* \sI_{X/Y} = \sI_{X'/Y'}`}</M>. (Exercise 16.3.F yields an example.)
        This is because the application of <M>{String.raw`\mu^*`}</M> to the closed subscheme exact
        sequence
      </p>

      <MD>{String.raw`0 \to \sI_{X/Y} \to \sO_Y \to i_* \sO_X \to 0`}</MD>

      <p>yields something that is a priori only right-exact:</p>

      <MD>{String.raw`\mu^* \sI_{X/Y} \to \sO_{Y'} \to i'_* \sO_{X'} \to 0.`}</MD>

      <p>
        Thus, as <M>{String.raw`\sI_{X'/Y'}`}</M> is the <C id="kernel">kernel</C> of{' '}
        <M>{String.raw`\sO_{Y'} \to i'_* \sO_{X'}`}</M>, we see that{' '}
        <M>{String.raw`\sI_{X'/Y'}`}</M> is the image of{' '}
        <M>{String.raw`\mu^* \sI_{X/Y}`}</M> in <M>{String.raw`\sO_{Y'}`}</M>. We can also see this
        explicitly from <Ref to="/ch09#n9.2.B">Exercise 9.2.B</Ref>: affine-locally, the ideal of
        the pullback is generated by the pullback of the ideal.
      </p>

      <p>
        Note also that if <M>{String.raw`\mu`}</M> is flat (Remark 16.3.8), then{' '}
        <M>{String.raw`\mu^* \sI_{X/Y} \to \sI_{X'/Y'}`}</M> <em>is an isomorphism</em>.
      </p>

      <Expand kind="widget" title="Pull back an ideal sheaf and watch it lose injectivity">
        <p>
          Take <M>{String.raw`Y = \A^1_k`}</M> with coordinate <M>{String.raw`t`}</M>,{' '}
          <M>{String.raw`X`}</M> the origin, so <M>{String.raw`\sI_{X/Y} = (t)`}</M> is free of rank
          one. Let <M>{String.raw`Y'`}</M> be a single reduced point mapping to{' '}
          <M>{String.raw`t = s`}</M>. For <M>{String.raw`s \neq 0`}</M> the fibered product{' '}
          <M>{String.raw`X'`}</M> is empty and{' '}
          <M>{String.raw`\mu^* \sI_{X/Y} \to \sI_{X'/Y'} = \sO_{Y'}`}</M> is multiplication by{' '}
          <M>{String.raw`s`}</M>, an isomorphism. Push <M>{String.raw`s`}</M> to{' '}
          <M>{String.raw`0`}</M>: now <M>{String.raw`X' = Y'`}</M>, the ideal{' '}
          <M>{String.raw`\sI_{X'/Y'}`}</M> is zero, and the one-dimensional{' '}
          <M>{String.raw`\mu^* \sI_{X/Y}`}</M> has to map onto it. The image is still right &mdash;
          it is the whole ideal &mdash; but the map is no longer injective.
        </p>
        <IdealSheafPullbackWidget />
      </Expand>
    </Section>
  )
}
