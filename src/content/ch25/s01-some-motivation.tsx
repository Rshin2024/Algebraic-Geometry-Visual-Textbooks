import { Section, M, MD, C, Expand, Fig, RunIn, Ref } from '@/ui'
import {
  TangentRankWidget,
  ParabolaEtaleWidget,
  HorribleFamilyWidget,
  DesiredDefinitionsWidget,
} from './widgets'

export default function S2501() {
  return (
    <Section num="25.1" title="Some motivation">
      <p>
        The three classes of morphisms we will discuss in this chapter are the analogs of the
        following types of maps of <C id="manifold">manifolds</C>, in differential geometry.
      </p>

      <ul className="ml-6 list-disc space-y-1">
        <li>
          <em><C id="submersion">Submersions</C></em> are maps inducing surjections of{' '}
          <C id="tangent-space">tangent spaces</C> everywhere. They are useful in the notion of a{' '}
          <C id="fibration">fibration</C>. (Perhaps a more relevant notion from differential
          geometry, allowing singularities, is: &ldquo;locally on the source a smooth
          fibration&rdquo;.)
        </li>
        <li>
          <em>Isomorphisms locally on the source</em> (or{' '}
          <em><C id="local-isomorphism">local isomorphisms</C></em>) are maps inducing isomorphisms
          of tangent spaces.
        </li>
        <li>
          <em><C id="immersion">Immersions</C></em> are maps inducing injections of tangent spaces.
        </li>
      </ul>

      <p>
        (Recall our warning from <Ref to="/ch08#s8.1">§8.1.2</Ref>: &ldquo;immersion&rdquo; is often
        used in algebraic geometry with a different meaning.)
      </p>

      <Fig id="25.1" />

      <Expand kind="widget" title="The three notions are one number: the rank of dπ">
        <p>
          The figure the book leaves as &ldquo;[picture to be made later]&rdquo; is really a picture
          of one linear map and its rank. Fix a point <M>{String.raw`p`}</M> of the source, and look
          at <M>{String.raw`d\pi_p \colon T_pX \to T_{\pi(p)}Y`}</M>. Surjective is a submersion,
          injective is an immersion, both is a local isomorphism. Drag the ranks below and watch the
          three cases appear and overlap.
        </p>
        <TangentRankWidget />
      </Expand>

      <p>
        In order to better understand smooth and étale morphisms, we temporarily forget our earlier
        definitions, and consider some examples of things we want to be analogs of &ldquo;local
        isomorphism&rdquo; (or &ldquo;locally on the source an isomorphism&rdquo;) and
        &ldquo;locally on the source a smooth fibration&rdquo;, and see if they help us make good
        definitions.
      </p>

      <p>
        <RunIn>25.1.1. &ldquo;Local isomorphisms&rdquo; (étale morphisms).</RunIn> Consider the
        parabola <M>{String.raw`x = y^2`}</M> projecting to the <M>{String.raw`x`}</M>-axis, over
        the complex numbers. (This example has come up repeatedly, in one form or another, including
        in <Ref to="/ch12#n12.6.F">Exercise 12.6.F</Ref>.) We might reasonably want this to be a
        local isomorphism (on the source) away from the origin. We might also want the notion of
        local isomorphism space to be an open condition: the locus where a morphism is a local
        isomorphism should be open on the source. This is true for the differential geometric
        definition. But then this morphism should be a local isomorphism over the{' '}
        <C id="generic-point">generic point</C>, and here we get a non-trivial{' '}
        <C id="residue-field">residue field</C>{' '}
        <C id="field-extension">extension</C> (<M>{String.raw`\C(y)/\C(y^2)`}</M>), not an
        isomorphism. Thus we are forced to consider (the <C id="spec">Spec</C>&rsquo;s of) certain
        finite extensions of fields to be &ldquo;isomorphisms locally on the source&rdquo; — in this
        case, even &ldquo;<C id="covering-space">covering spaces</C>&rdquo;. (We will see in
        Exercise 25.2.C that we want precisely the finite{' '}
        <C id="separable-extension">separable extensions</C>; you could have shown this earlier.)
      </p>

      <p>
        Note also in this example there are no (nonempty){' '}
        <C id="zariski-open">Zariski-open</C> subsets{' '}
        <M>{String.raw`U \subset \Spec \C[x] \setminus \{0\}`}</M> and{' '}
        <M>{String.raw`V \subset \Spec \C[x,y]/(x - y^2) \setminus \{(0,0)\}`}</M> where the map
        sends <M>{String.raw`U`}</M> into <M>{String.raw`V`}</M> isomorphically (Exercise 12.6.F),
        so this is not a local isomorphism in a way you may have seen before. This leads to the
        notion of the <C id="etale-topology">étale topology</C>, which is not even a topology in the
        usual sense, but a &ldquo;<C id="grothendieck-topology">Grothendieck topology</C>&rdquo; (
        <Ref to="/ch13#s13.3">§13.3.4</Ref>). The étale topology is beyond the scope of this book.
      </p>

      <Expand kind="widget" title="Two sheets that never separate into open sets">
        <p>
          Turn the crank on the example itself. Above every <M>{String.raw`a \neq 0`}</M> the fibre
          of <M>{String.raw`x = y^2 \to x`}</M> is two honest reduced points, and near each of them
          the map is an isomorphism on tangent spaces; over <M>{String.raw`a = 0`}</M> the two
          points collide. Yet the source is <em>irreducible</em>, so you can never separate the two
          sheets by Zariski-open sets — which is precisely why the naive
          &ldquo;isomorphism onto an open set&rdquo; definition has to be abandoned, and why the
          generic fibre is a degree <M>{String.raw`2`}</M> field extension rather than a point.
        </p>
        <ParabolaEtaleWidget />
      </Expand>

      <p>
        <RunIn>25.1.2. Submersions (smooth morphisms).</RunIn>
      </p>

      <p>
        <RunIn>25.1.3.</RunIn> <em>Fibers are smooth varieties.</em> As a first approximation of the
        algebro-geometric version of submersion, we will want the{' '}
        <C id="fiber-of-a-morphism">fibers</C> to be smooth{' '}
        <C id="variety">varieties</C> (over the residue field). So the very first thing we need is
        to generalize the notion of &ldquo;variety&rdquo; over a base. It is reasonable to do this by
        having a <C id="locally-of-finite-type">locally finite type</C> hypothesis. For somewhat
        subtle reasons, we will require the stronger condition that the morphism be{' '}
        <C id="finite-presentation">locally of finite presentation</C>. (If you really care, you can
        see where it comes up in our discussion. But of course there is no difference for{' '}
        <C id="noetherian-ring">Noetherian</C> readers.)
      </p>

      <p>
        The fibers are not just varieties; they should be <em>smooth</em> varieties (of dimension{' '}
        <M>{String.raw`n`}</M>, say). From the case of{' '}
        <C id="smooth-over-a-field">smoothness over a field</C>, or from our intuition of what
        smooth varieties should look like, we expect the{' '}
        <C id="sheaf-of-differentials">sheaf of differentials</C> on the fibers to be{' '}
        <C id="locally-free-sheaf">locally free</C> of rank <M>{String.raw`n`}</M>, or even better,
        that the <C id="relative-differentials">sheaf of relative differentials</C> be locally free
        of rank <M>{String.raw`n`}</M>.
      </p>

      <p>
        <RunIn>25.1.4.</RunIn> <em>Flatness.</em> At this point, our first approximation of
        &ldquo;smooth morphism&rdquo; is some version of &ldquo;locally finitely presented, and
        fibers are smooth varieties&rdquo;. But that isn&rsquo;t quite enough. For example, a
        horrible map from a scheme <M>{String.raw`X`}</M> to a{' '}
        <C id="curve">curve</C> <M>{String.raw`Y`}</M> that maps a different{' '}
        <C id="regular-scheme">regular</C> variety to each point of <M>{String.raw`Y`}</M> (
        <M>{String.raw`X`}</M> is the infinite disjoint union of these) should not be considered a
        smooth fibration in any reasonable sense. Also, we might not want to consider{' '}
        <M>{String.raw`\Spec k \to \Spec k[\epsilon]/(\epsilon^2)`}</M> to be a submersion; for
        example, this isn&rsquo;t surjective on tangent spaces, and more generally the picture
        &ldquo;doesn&rsquo;t look like a fibration&rdquo;.
      </p>

      <p>
        Both problems are failures of <M>{String.raw`\pi \colon X \to Y`}</M> to be a nice,
        &ldquo;&rsquo;continuous&rdquo; family. Whenever we are looking for some vague notion of
        &ldquo;niceness&rdquo; we know that &ldquo;<C id="flatness">flatness</C>&rdquo; will be in
        the definition.
      </p>

      <Fig id="25.2" />

      <Expand kind="widget" title="Re-roll the horrible family until you believe flatness is needed">
        <p>
          Figure 25.2 is not a picture of a singular map; every fibre in it is a perfectly smooth
          variety. What is wrong is that the fibres have nothing to do with one another. Switch
          between the three families below — a fresh variety over every point, a family whose fibre
          dimension jumps once, and an honest fibration — and notice that only the last one is flat.
          Flatness is the hypothesis that forbids the first two, and it is the reason
          &ldquo;locally finitely presented with smooth fibres&rdquo; is not yet the definition of
          smooth.
        </p>
        <HorribleFamilyWidget />
      </Expand>

      <p>
        For comparison, note that &ldquo;unramified&rdquo; has no flatness hypothesis, and indeed we
        didn&rsquo;t expect it, as we would want the inclusion (
        <C id="closed-embedding">closed embedding</C>) of the origin into{' '}
        <M>{String.raw`\A^1`}</M> to be unramified. But then weird things may be unramified. For
        example, if <M>{String.raw`X = \coprod_{z \in \C} \Spec \C`}</M>, then the morphism{' '}
        <M>{String.raw`X \to \A^1_{\C}`}</M> sending the point corresponding to{' '}
        <M>{String.raw`z`}</M> to the point <M>{String.raw`z \in \A^1_{\C}`}</M> is unramified. Such
        is life.
      </p>

      <p>
        <RunIn>25.1.5.</RunIn> <em>Desired Alternate Definitions.</em> We might hope that a morphism{' '}
        <M>{String.raw`\pi \colon X \to Y`}</M> is <strong>smooth of{' '}
        <C id="relative-dimension">relative dimension</C></strong> <M>{String.raw`n`}</M> if and
        only if
      </p>

      <ul className="ml-8 list-none space-y-1">
        <li>(i) <M>{String.raw`\pi`}</M> is locally of finite presentation,</li>
        <li>(ii) <M>{String.raw`\pi`}</M> is <C id="flat-morphism">flat</C> of relative dimension{' '}
          <M>{String.raw`n`}</M>, and</li>
        <li>(iii) <M>{String.raw`\Omega_{X/Y}`}</M> is locally free of rank{' '}
          <M>{String.raw`n`}</M>.</li>
      </ul>

      <p>
        We might similarly hope that a morphism <M>{String.raw`\pi \colon X \to Y`}</M> is{' '}
        <strong>étale</strong> if and only if
      </p>

      <ul className="ml-8 list-none space-y-1">
        <li>(i) <M>{String.raw`\pi`}</M> is locally of finite presentation,</li>
        <li>(ii) <M>{String.raw`\pi`}</M> is flat, and</li>
        <li>(iii) <M>{String.raw`\Omega_{X/Y} = 0`}</M>.</li>
      </ul>

      <p>
        We will shortly show (in Theorem 25.2.2 and Exercise 25.2.B respectively) that these desired
        definitions are equivalent to <Ref to="/ch12#n12.6.2">Definition 12.6.2</Ref>.
      </p>

      <Expand kind="widget" title="Each condition is doing real work">
        <p>
          Three conditions, and none of them is redundant. The shelf of examples below is arranged
          so that each one fails exactly one of (i), (ii), (iii); reading down the list is a
          compressed version of the whole of <M>{String.raw`\S25.1`}</M>. Notice in particular the
          last entry — the &ldquo;such is life&rdquo; morphism — which is unramified with no
          flatness and no finite presentation at all.
        </p>
        <MD>{String.raw`\text{smooth of relative dimension } n \iff \text{(i)} + \text{(ii)} + \text{(iii)}`}</MD>
        <DesiredDefinitionsWidget />
      </Expand>
    </Section>
  )
}
