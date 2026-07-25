import {
  Section, M, MD, C, Expand, Definition, Proposition, Corollary, Theorem, Lemma,
  Remark, Example, Exercise, Proof, RunIn, Ref, Cite, Stars,
} from '@/ui'
import {
  UniversallyClosedWidget, ConstantFunctionsWidget, RigidityWidget,
  QuasifiniteProperWidget,
} from './widgets'
import { NamedProof, TaggedDisplay } from './parts'

export default function S103() {
  return (
    <Section num="10.3" title="Proper morphisms">
      <p>
        Recall that a map of topological spaces (also known as a continuous map!) is said to be{' '}
        <em>proper</em> if the preimage of any <C id="compactness">compact</C> set is compact.{' '}
        <em><C id="proper-morphism">Properness</C></em> of morphisms is an analogous property. For
        example, a variety over <M>{String.raw`\C`}</M> will be proper if it is compact in the
        classical topology (see <Cite k="Se3" at="§7" />). Alternatively, we will see that projective{' '}
        <M>{String.raw`A`}</M>-schemes are proper over <M>{String.raw`A`}</M> — so this is a nice
        property satisfied by projective schemes, which also is convenient to work with.
      </p>

      <p>
        Recall (<Ref to="/ch07#s7.3">§7.3.8</Ref>) that a (continuous) map of topological spaces{' '}
        <M>{String.raw`\pi: X \to Y`}</M> is <em>closed</em> if for each closed subset{' '}
        <M>{String.raw`S \subset X`}</M>, <M>{String.raw`\pi(S)`}</M> is also closed. A morphism of
        schemes is closed if the underlying continuous map is closed. We say that a morphism of
        schemes <M>{String.raw`\pi: X \to Y`}</M> is{' '}
        <strong><C id="universally-closed-morphism">universally closed</C></strong> if for every
        morphism <M>{String.raw`Z \to Y`}</M>, the induced morphism{' '}
        <M>{String.raw`Z\times_Y X \to Z`}</M> is closed. In other words, a morphism is universally
        closed if it remains closed under any base change. (More generally, if{' '}
        <M>{String.raw`\mathrm P`}</M> is some property of schemes, then a morphism of schemes is
        said to be <strong>universally</strong> <M>{String.raw`\mathrm P`}</M> if it remains{' '}
        <M>{String.raw`\mathrm P`}</M> under any base change.)
      </p>

      <p>
        To motivate the definition of properness for schemes, we remark that a continuous map{' '}
        <M>{String.raw`\pi: X \to Y`}</M> of locally compact Hausdorff spaces which have countable
        bases for their topologies is universally closed if and only if it is proper (i.e.,
        preimages of compact subsets are compact). You are welcome to prove this as an exercise.
      </p>

      <Definition num="10.3.1">
        <p>
          A morphism <M>{String.raw`\pi: X \to Y`}</M> is <strong>proper</strong> if it is separated,
          finite type, and universally closed. A scheme <M>{String.raw`X`}</M> is often said to be
          proper if some implicit structure morphism is proper. For example, a{' '}
          <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M> is often described as proper if{' '}
          <M>{String.raw`X \to \Spec k`}</M> is proper. (A <M>{String.raw`k`}</M>-scheme is often
          said to be <strong>complete</strong> if it is proper. We will not use this terminology.) If{' '}
          <M>{String.raw`A`}</M> is a ring, one often says that an <M>{String.raw`A`}</M>-scheme is{' '}
          <strong>proper over</strong> <M>{String.raw`A`}</M> if it is proper over{' '}
          <M>{String.raw`\Spec A`}</M>.
        </p>
      </Definition>

      <p>
        Let’s try this idea out in practice. We expect that{' '}
        <M>{String.raw`\A^1_\C \to \Spec \C`}</M> is not proper, because the{' '}
        <C id="complex-manifold">complex manifold</C> corresponding to{' '}
        <M>{String.raw`\A^1_\C`}</M> is not compact. However, note that this map is separated (it is
        a map of affine schemes), finite type, and (trivially) closed. So the “universally” is what
        matters here.
      </p>

      <Exercise num="10.3.A" title="Easy">
        <p>
          Show that <M>{String.raw`\A^1_\C \to \Spec \C`}</M> is not proper, by finding a base change
          that turns this into a non-closed map. Possible hint: Consider a well-chosen map such as{' '}
          <M>{String.raw`\A^1_\C \times_\C \A^1_\C \to \A^1_\C`}</M> or{' '}
          <M>{String.raw`\A^1_\C \times_\C \P^1_\C \to \P^1_\C`}</M>. (See Figure{' '}
          <Ref to="/ch19#fig19.1">19.1</Ref> for another finite type, separated, closed morphism that
          is not proper. Showing <em>that</em> morphism is not proper requires more creativity.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Base change the hyperbola until the image stops being closed">
        <UniversallyClosedWidget />
      </Expand>

      <Example num="10.3.2">
        <p>
          As a first example: closed embeddings are proper. They are clearly separated, as affine
          morphisms are separated, <Ref to="/ch10#n10.1.12">§10.1.12</Ref>. They are finite type.
          After base change, they remain closed embeddings (<Ref to="/ch09#s9.2">§9.2.2</Ref>), and
          closed embeddings are always closed. This easily extends further as follows.
        </p>
      </Example>

      <Proposition num="10.3.3">
        <p><em>Finite morphisms are proper.</em></p>
      </Proposition>

      <Proof>
        <p>
          Finite morphisms are separated (as they are affine by definition, and affine morphisms are
          separated, <Ref to="/ch10#n10.1.12">§10.1.12</Ref>), and finite type (basically because
          finite <C id="module">modules</C> over a ring are automatically finitely generated). To
          show that finite morphism are closed after any base change, we note that they remain finite
          after any base change (finiteness is preserved by base change, Exercise{' '}
          <Ref to="/ch09#n9.4.B">9.4.B</Ref>(d)), and finite morphisms are closed (Exercise{' '}
          <Ref to="/ch07#n7.3.M">7.3.M</Ref>).
        </p>
      </Proof>

      <Proposition num="10.3.4">
        <p>
          <em>(a) The notion of “proper morphism” is stable under base change.</em>
        </p>
        <p>
          <em>
            (b) The notion of “proper morphism” is local on the target (i.e.,{' '}
            <M>{String.raw`\pi: X \to Y`}</M> is proper if and only if for any affine open cover{' '}
            <M>{String.raw`U_i \to Y`}</M>, <M>{String.raw`\pi^{-1}(U_i) \to U_i`}</M> is proper).
            Note that the “only if” direction follows from (a) — consider base change by{' '}
            <M>{String.raw`U_i \into Y`}</M>.
          </em>
        </p>
        <p>
          <em>(c) The notion of “proper morphism” is closed under composition.</em>
        </p>
        <p>
          <em>
            (d) The product of two proper morphisms is proper: if{' '}
            <M>{String.raw`\pi: X \to Y`}</M> and <M>{String.raw`\pi' : X' \to Y'`}</M> are proper,
            where all morphisms are morphisms of <M>{String.raw`Z`}</M>-schemes, then{' '}
            <M>{String.raw`\pi\times\pi' : X\times_Z X' \to Y\times_Z Y'`}</M> is proper.
          </em>
        </p>
        <p><em>(e) Suppose</em></p>
        <div id="n10.3.4.1">
          <TaggedDisplay tag="10.3.4.1">
            <MD>{String.raw`\begin{array}{ccc}
X & \overset{\pi}{\longrightarrow} & Y\\
{\scriptstyle \tau}\searrow & & \swarrow{\scriptstyle \rho}\\
 & Z &
\end{array}`}</MD>
          </TaggedDisplay>
        </div>
        <p>
          <em>
            is a commutative diagram, and <M>{String.raw`\tau`}</M> is proper, and{' '}
            <M>{String.raw`\rho`}</M> is separated. Then <M>{String.raw`\pi`}</M> is proper.
          </em>
        </p>
      </Proposition>

      <p>
        A sample application of (e): a morphism (over <M>{String.raw`\Spec k`}</M>) from a proper{' '}
        <M>{String.raw`k`}</M>-scheme to a separated <M>{String.raw`k`}</M>-scheme is always proper.
      </p>

      <Proof>
        <p>
          (a) The notions of separatedness, finite type, and universal closedness are all preserved
          by fibered product. (Notice that this is why universal closedness is better than closedness
          — it is automatically preserved by base change!)
        </p>
        <p>
          (b) We have already shown that the notions of separatedness and finite type are local on
          the target. The notion of closedness is local on the target, and hence so is the notion of
          universal closedness.
        </p>
        <p>
          (c) The notions of separatedness, finite type, and universal closedness are all preserved
          by composition.
        </p>
        <p>(d) By (a) and (c), this follows from Exercise <Ref to="/ch09#n9.4.F">9.4.F</Ref>.</p>
        <p>
          (e) Closed embeddings are proper (Example <Ref to="/ch10#n10.3.2">10.3.2</Ref>), so we
          invoke the Cancellation Theorem <Ref to="/ch10#n10.1.19">10.1.19</Ref> for proper
          morphisms.
        </p>
      </Proof>

      <Exercise num="10.3.B" title="Unimportant; “images of proper schemes are proper”">
        <p>Suppose in the diagram</p>
        <MD>{String.raw`\begin{array}{ccc}
X & \overset{\pi}{\longrightarrow} & Y\\
{\scriptstyle \tau}\searrow & & \swarrow{\scriptstyle \rho}\\
 & Z &
\end{array}`}</MD>
        <p>
          that <M>{String.raw`\tau`}</M> is proper and <M>{String.raw`\rho`}</M> is separated and
          finite type. Show that the scheme-theoretic image of <M>{String.raw`X`}</M> under{' '}
          <M>{String.raw`\pi`}</M> is a proper <M>{String.raw`Z`}</M>-scheme. (We won’t use this
          fact, but it reassures us that properness in algebraic geometry behaves like properness in
          topology.)
        </p>
      </Exercise>

      <p>We now come to the most important example of proper morphisms.</p>

      <Theorem num="10.3.5">
        <p>
          <em>
            Projective <M>{String.raw`A`}</M>-schemes are proper over <M>{String.raw`A`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        (As finite morphisms to <M>{String.raw`\Spec A`}</M> are projective{' '}
        <M>{String.raw`A`}</M>-schemes, Exercise <Ref to="/ch07#n7.3.J">7.3.J</Ref>, Theorem{' '}
        <Ref to="/ch10#n10.3.5">10.3.5</Ref> can be used to give a second proof that finite
        morphisms are proper, Proposition <Ref to="/ch10#n10.3.3">10.3.3</Ref>.)
      </p>

      <Proof>
        <p>
          The structure morphism of a projective <M>{String.raw`A`}</M>-scheme{' '}
          <M>{String.raw`X \to \Spec A`}</M> factors as a closed embedding followed by{' '}
          <M>{String.raw`\P^n_A \to \Spec A`}</M>. Closed embeddings are proper (Example{' '}
          <Ref to="/ch10#n10.3.2">10.3.2</Ref>), and compositions of proper morphisms are proper
          (Proposition <Ref to="/ch10#n10.3.4">10.3.4</Ref>), so it suffices to show that{' '}
          <M>{String.raw`\P^n_A \to \Spec A`}</M> is proper. We have already seen that this morphism
          is finite type (Easy Exercise <Ref to="/ch05#n5.3.D">5.3.D</Ref>) and separated
          (Proposition <Ref to="/ch10#n10.1.5">10.1.5</Ref>), so it suffices to show that{' '}
          <M>{String.raw`\P^n_A \to \Spec A`}</M> is universally closed. As{' '}
          <M>{String.raw`\P^n_A = \P^n_\Z \times_\Z \Spec A`}</M>, it suffices to show that{' '}
          <M>{String.raw`\P^n_X := \P^n_\Z \times_\Z X \to X`}</M> is closed for any scheme{' '}
          <M>{String.raw`X`}</M>. But the property of being closed is local on the target on{' '}
          <M>{String.raw`X`}</M>, so by covering <M>{String.raw`X`}</M> with affine open subsets, it
          suffices to show that <M>{String.raw`\P^n_B \to \Spec B`}</M> is closed for all rings{' '}
          <M>{String.raw`B`}</M>. This is the Fundamental Theorem of Elimination Theory (Theorem{' '}
          <Ref to="/ch07#n7.4.7">7.4.7</Ref>).
        </p>
      </Proof>

      <Remark num="10.3.6" title="“Reasonable” proper schemes are projective">
        <p>
          It is not easy to come up with an example of an <M>{String.raw`A`}</M>-scheme that is
          proper but not projective! Over a field, all proper curves are projective (see Remark{' '}
          <Ref to="/ch18#n18.7.2">18.7.2</Ref>), and all smooth surfaces are projective (see{' '}
          <Cite k="Ba" at="Thm. 1.28" /> for a proof of this theorem of Zariski; smoothness of
          course is not yet defined). We will meet a first example of a proper but not projective
          variety (a singular threefold) in <Ref to="/ch16#s16.4">§16.4.10</Ref>. We will later see
          an example of a proper nonprojective surface in{' '}
          <Ref to="/ch19#s19.11">§19.11.11</Ref>, and a simpler one in Exercise{' '}
          <Ref to="/ch20#n20.2.G">20.2.G</Ref>. Once we know about{' '}
          <C id="flat-morphism">flatness</C>, we will see Hironaka’s example of a proper nonprojective
          irreducible smooth threefold over <M>{String.raw`\C`}</M> (
          <Ref to="/ch24#s24.7">§24.7.6</Ref>).
        </p>
      </Remark>

      <p id="n10.3.7">
        <RunIn>
          10.3.7. Functions on connected reduced proper <M>{String.raw`\overline{k}`}</M>-schemes
          must be constant.
        </RunIn>
      </p>
      <p>
        As an enlightening application of these ideas, we show that if <M>{String.raw`X`}</M> is a
        connected reduced proper <M>{String.raw`k`}</M>-scheme where{' '}
        <M>{String.raw`k = \overline{k}`}</M>, then{' '}
        <C id="global-sections"><M>{String.raw`\Gamma(X, \sO_X)`}</M></C>{' '}
        <M>{String.raw`= k`}</M>. The analogous fact for connected compact complex manifolds uses
        the maximum principle. We saw this in the special case{' '}
        <M>{String.raw`X = \P^n`}</M> in Exercise <Ref to="/ch04#n4.4.E">4.4.E</Ref>; it will be
        vastly generalized by Grothendieck’s Coherence Theorem{' '}
        <Ref to="/ch18#n18.9.1">18.9.1</Ref>.
      </p>
      <p>
        Suppose <M>{String.raw`f \in \Gamma(X, \sO_X)`}</M> (<M>{String.raw`f`}</M> is a function on{' '}
        <M>{String.raw`X`}</M>). This is the same as a map{' '}
        <M>{String.raw`\pi: X \to \A^1_k`}</M> (Exercise <Ref to="/ch06#n6.3.F">6.3.F</Ref>,
        discussed further in <Ref to="/ch06#s6.6">§6.6.1</Ref>). Let <M>{String.raw`\pi'`}</M> be
        the composition of <M>{String.raw`\pi`}</M> with the open embedding{' '}
        <M>{String.raw`\A^1 \into \P^1`}</M>. By Proposition{' '}
        <Ref to="/ch10#n10.3.4">10.3.4</Ref>(e), <M>{String.raw`\pi'`}</M> is proper, and in
        particular closed. As <M>{String.raw`X`}</M> is connected, the image of{' '}
        <M>{String.raw`\pi'`}</M> is as well. Thus the set-theoretic image of{' '}
        <M>{String.raw`\pi'`}</M> must be either a closed point, or all of{' '}
        <M>{String.raw`\P^1`}</M>. But the set-theoretic image of <M>{String.raw`\pi'`}</M> lies in{' '}
        <M>{String.raw`\A^1`}</M>, so it must be a closed point <M>{String.raw`p`}</M> (which we
        identify with an element of <M>{String.raw`k`}</M>).
      </p>
      <p>
        By Corollary <Ref to="/ch08#n8.3.5">8.3.5</Ref>, the support of the{' '}
        <em>scheme-theoretic</em> image of <M>{String.raw`\pi`}</M> is the closed point{' '}
        <M>{String.raw`p`}</M>. By Exercise <Ref to="/ch08#n8.3.A">8.3.A</Ref>, the scheme-theoretic
        image is precisely <M>{String.raw`p`}</M> (with the reduced structure). Thus{' '}
        <M>{String.raw`\pi`}</M> can be interpreted as the structure map to{' '}
        <M>{String.raw`\Spec k`}</M>, followed by a closed embedding to{' '}
        <M>{String.raw`\A^1`}</M> identifying <M>{String.raw`\Spec k`}</M> with{' '}
        <M>{String.raw`p`}</M>. You should be able to verify that this is the map to{' '}
        <M>{String.raw`\A^1`}</M> corresponding to the constant function{' '}
        <M>{String.raw`f = p`}</M>.
      </p>
      <p>(What are counterexamples if different hypotheses are relaxed?)</p>

      <Expand kind="widget" title="A closed connected subset of P¹ inside A¹ has no choice">
        <ConstantFunctionsWidget />
      </Expand>

      <p id="n10.3.8">
        <RunIn>
          10.3.8. Facts (not yet proved) that may help you correctly think about finiteness.
        </RunIn>
      </p>
      <p>
        The following facts may shed some light on the notion of finiteness. We will prove them
        later.
      </p>
      <p>
        A morphism is finite if and only if it is proper and affine, if and only if it is proper and{' '}
        <C id="quasifinite-morphism">quasifinite</C> (Theorem{' '}
        <Ref to="/ch29#n29.6.2">29.6.2</Ref>). We have proved parts of this statement, but we will
        only finish the proof once we know Zariski’s Main Theorem, cf.{' '}
        <Ref to="/ch07#s7.3">§7.3.15</Ref>).
      </p>
      <p>
        As an application: quasifinite morphisms from proper schemes to separated schemes are finite.
        Here is why: suppose <M>{String.raw`\pi: X \to Y`}</M> is a quasifinite morphism over{' '}
        <M>{String.raw`Z`}</M>, where <M>{String.raw`X`}</M> is proper over{' '}
        <M>{String.raw`Z`}</M>. Then by the Cancellation Theorem{' '}
        <Ref to="/ch10#n10.1.19">10.1.19</Ref> for proper morphisms, <M>{String.raw`X \to Y`}</M> is
        proper. Hence as <M>{String.raw`\pi`}</M> is quasifinite and proper,{' '}
        <M>{String.raw`\pi`}</M> is finite.
      </p>
      <p>
        As an explicit example, consider the map{' '}
        <M>{String.raw`\pi: \P^1_k \to \P^1_k`}</M> given by{' '}
        <M>{String.raw`[x,y] \mapsto [f(x,y), g(x,y)]`}</M>, where <M>{String.raw`f`}</M> and{' '}
        <M>{String.raw`g`}</M> are homogeneous polynomials of the same degree with no common roots
        in <M>{String.raw`\P^1`}</M>. The fibers are finite, and <M>{String.raw`\pi`}</M> is proper
        (from the Cancellation Theorem <Ref to="/ch10#n10.1.19">10.1.19</Ref> for proper morphisms,
        as discussed after the statement of Theorem <Ref to="/ch10#n10.3.4">10.3.4</Ref>), so{' '}
        <M>{String.raw`\pi`}</M> is finite. This could be checked directly as well, but now we can
        save ourselves the annoyance.
      </p>

      <Expand kind="widget" title="Count the fibre, then get finiteness for free">
        <QuasifiniteProperWidget />
      </Expand>

      <p id="n10.3.9">
        <RunIn>10.3.9. <Stars n={2} />Group varieties.</RunIn>
        The rest of <Ref to="/ch10#s10.3">§10.3</Ref> is double-starred, and we will also throughout
        work in the category of <em>varieties over a field</em> <M>{String.raw`k`}</M>. We briefly
        discuss group varieties, mainly because we can, not because we have anything profound to
        say. We discuss them right now only because properness gives an unexpected consequence, that
        proper group varieties are abelian (thanks to the surprisingly simple Rigidity Lemma{' '}
        <Ref to="/ch10#n10.3.12">10.3.12</Ref>).
      </p>
      <p>
        As discussed in <Ref to="/ch10#n10.1.7">§10.1.7</Ref>, now that we have the category of
        varieties over <M>{String.raw`k`}</M>, we immediately have the notion of a{' '}
        <strong>group variety</strong> (thanks to <Ref to="/ch06#s6.6">§6.6.4</Ref> on group objects
        in any category). An <strong><C id="algebraic-group">algebraic group</C></strong> (over{' '}
        <M>{String.raw`k`}</M>) is a <C id="smooth-morphism">smooth</C> group variety. Examples
        include <M>{String.raw`\operatorname{GL}_n`}</M> (Exercise{' '}
        <Ref to="/ch06#n6.6.N">6.6.N</Ref>(b)), which includes <M>{String.raw`\G_m`}</M> as a
        special case, and <M>{String.raw`\operatorname{SL}_n`}</M> (Exercise{' '}
        <Ref to="/ch06#n6.6.Q">6.6.Q</Ref>).
      </p>

      <p id="n10.3.10">
        <RunIn>10.3.10. Side Remarks (that we won’t prove or use).</RunIn>
        Group varieties are automatically smooth (hence algebraic groups) in characteristic{' '}
        <M>{String.raw`0`}</M>. Group varieties are not necessarily smooth in positive
        characteristic. (Let <M>{String.raw`k`}</M> be an imperfect field of characteristic{' '}
        <M>{String.raw`p`}</M>, and choose <M>{String.raw`t \in k`}</M> without a{' '}
        <M>{String.raw`p`}</M>th root in <M>{String.raw`k`}</M>. Consider the “closed sub-group
        scheme” <M>{String.raw`x^p = t y^p`}</M> of the “additive group”{' '}
        <M>{String.raw`\G_a^2 = \Spec k[x,y]`}</M>. This group scheme is reduced, but not
        geometrically reduced; and not smooth, or even regular.) Algebraic groups are automatically
        quasiprojective. An algebraic group <M>{String.raw`G`}</M> is affine (as a scheme) if and
        only if it admits a closed immersion into <M>{String.raw`\operatorname{GL}_n`}</M> for some{' '}
        <M>{String.raw`n \geq 0`}</M>, such that{' '}
        <M>{String.raw`G \to \operatorname{GL}_n`}</M> is a{' '}
        <C id="group-homomorphism">homomorphism</C> of group schemes (Exercise{' '}
        <Ref to="/ch06#n6.6.N">6.6.N</Ref>(a)). For further discussion on these and other issues,
        see <Cite k="P2" at="§5.2" />.
      </p>

      <Definition num="10.3.11" title="Abelian varieties">
        <p>
          We can now define one of the most important classes of varieties: abelian varieties. The
          bad news is that we have no real example yet. We will later see{' '}
          <C id="elliptic-curve">elliptic curves</C> as an example (
          <Ref to="/ch19#s19.10">§19.10</Ref>), but we will not meet anything more exotic than that.
          Still, it is pleasant to know that we can make the definition this early.
        </p>
        <p>
          An <strong><C id="abelian-variety">abelian variety</C></strong> over a field{' '}
          <M>{String.raw`k`}</M> is an algebraic group that is{' '}
          <C id="geometrically-integral">geometrically integral</C> and projective (over{' '}
          <M>{String.raw`k`}</M>). It turns out that the analytification of any abelian variety over{' '}
          <M>{String.raw`\C`}</M> is a complex torus, i.e., <M>{String.raw`\C^n/\Lambda`}</M>, where{' '}
          <M>{String.raw`\Lambda`}</M> is a lattice (of rank <M>{String.raw`2n`}</M>). (The key
          idea: connected compact complex <C id="lie-group">Lie groups</C> are commutative, see
          Remark <Ref to="/ch10#n10.3.14">10.3.14</Ref>; the universal cover is a simply connected
          commutative complex Lie group, and thus <M>{String.raw`\C^n`}</M>. See{' '}
          <Cite k="BL" at="Lem. 1.1.1" />.)
        </p>
      </Definition>

      <p>
        We now show that abelian varieties are abelian, i.e., abelian varieties are commutative
        algebraic group varieties. (This is less tautological than it sounds! The adjective
        “abelian” is used in two different senses; what they have in common is that they are derived
        from the name of Niels Henrik Abel.) As algebraic groups need not be commutative (witness{' '}
        <M>{String.raw`\operatorname{GL}_n`}</M>), it is somehow surprising that commutativity could
        be forced by “compactness”.
      </p>

      <p>The key result is the following fact, beautiful in its own right.</p>

      <Lemma num="10.3.12" title="Rigidity Lemma">
        <p>
          <em>
            Let <M>{String.raw`X`}</M>, <M>{String.raw`Y`}</M>, and <M>{String.raw`Z`}</M> be
            varieties, where <M>{String.raw`X`}</M> is proper and geometrically integral, with a
            rational point <M>{String.raw`p`}</M>, and <M>{String.raw`Y`}</M> is irreducible. Let{' '}
            <M>{String.raw`\mathrm{pr}: X\times Y \to Y`}</M> be the projection, and let{' '}
            <M>{String.raw`\alpha: X\times Y \to Z`}</M> be any morphism. Suppose{' '}
            <M>{String.raw`q \in Y`}</M> is such that <M>{String.raw`\alpha`}</M> is constant on{' '}
            <M>{String.raw`X \times \{q\}`}</M>; say{' '}
            <M>{String.raw`\alpha(X\times\{q\}) = r \in Z`}</M>.
          </em>
        </p>
        <p>
          <em>
            (a) Then there is a morphism <M>{String.raw`\psi: Y \to Z`}</M> such that{' '}
            <M>{String.raw`\alpha = \psi\circ \mathrm{pr}`}</M>. (In particular, for every{' '}
            <M>{String.raw`q' \in Y`}</M>, <M>{String.raw`\alpha`}</M> is constant on{' '}
            <M>{String.raw`X\times\{q'\}`}</M>.)
          </em>
        </p>
        <p>
          <em>
            (b) If <M>{String.raw`\alpha`}</M> is also constant on{' '}
            <M>{String.raw`\{p\}\times Y`}</M>, then <M>{String.raw`\alpha`}</M> is a constant
            function on all of <M>{String.raw`X\times Y`}</M>.
          </em>
        </p>
      </Lemma>

      <MD>{String.raw`\begin{array}{ccccc}
X_q & \longrightarrow & X\times Y & \overset{\alpha}{\searrow} & \\
\big\downarrow & & {\scriptstyle \mathrm{pr}}\big\downarrow\big\uparrow{\scriptstyle \sigma_p} & & Z\\
q & \longrightarrow & Y & \underset{\psi}{\nearrow} &
\end{array}`}</MD>

      <p>
        The hypotheses can be relaxed in a number of ways, but this version suffices for our
        purposes. If you have not read <Ref to="/ch09#s9.5">§9.5</Ref>, where geometric integrality
        is discussed, you need not worry too much; this is automatic if{' '}
        <M>{String.raw`k = \overline{k}`}</M> and <M>{String.raw`X`}</M> is integral (Hard Fact{' '}
        <Ref to="/ch09#n9.5.2">9.5.2</Ref>). Even if you <em>have</em> read{' '}
        <Ref to="/ch09#s9.5">§9.5</Ref>, it is helpful to first read this proof under the assumption
        that <M>{String.raw`k = \overline{k}`}</M>, to avoid being distracted from the main idea by
        <C id="geometric-point"> geometric points</C>. But of course all of{' '}
        <Ref to="/ch10#n10.3.9">§10.3.9</Ref> is double-starred, so you shouldn’t be reading this
        anyway.
      </p>

      <Exercise num="10.3.C">
        <p>
          Show that the properness hypothesis on <M>{String.raw`X`}</M> is necessary. (Can you make
          this accord with your intuition?)
        </p>
      </Exercise>

      <Expand kind="widget" title="Kill properness and rigidity dies with it">
        <RigidityWidget />
      </Expand>

      <NamedProof lead="Proof of the Rigidity Lemma 10.3.12.">
        <p>
          Define <M>{String.raw`\beta: X\times Y \to Z`}</M> by{' '}
          <M>{String.raw`\beta(x,y) = \alpha(p,y)`}</M>. (More precisely, if{' '}
          <M>{String.raw`\sigma_p`}</M> is the section of{' '}
          <M>{String.raw`Y \to Y \to X`}</M> pulled back from{' '}
          <M>{String.raw`\Spec k \mapsto p`}</M>, then{' '}
          <M>{String.raw`\beta = \alpha\circ\sigma_p\circ \mathrm{pr}`}</M>.) We will show that{' '}
          <M>{String.raw`\beta(x,y) = \alpha(x,y)`}</M>. This will imply (a) (take{' '}
          <M>{String.raw`\psi = \alpha\circ\sigma_p`}</M>), which in turn immediately implies (b).
        </p>
        <p>
          Proposition <Ref to="/ch09#n9.5.17">9.5.17</Ref> (geometrically reduced times reduced is
          reduced) implies that <M>{String.raw`X\times Y`}</M> is reduced. Exercise{' '}
          <Ref to="/ch09#n9.5.M">9.5.M</Ref> (geometrically irreducible times irreducible is
          irreducible) implies that <M>{String.raw`X\times Y`}</M> is irreducible. As{' '}
          <M>{String.raw`Z`}</M> is separated, by Exercise{' '}
          <Ref to="/ch10#n10.2.A">10.2.A</Ref>, it suffices to show that{' '}
          <M>{String.raw`\alpha = \beta`}</M> on a nonempty (hence dense) open subset of{' '}
          <M>{String.raw`X\times Y`}</M>.
        </p>
        <p>
          Let <M>{String.raw`U \subset Z`}</M> be an affine open neighborhood of{' '}
          <M>{String.raw`r`}</M>. Then <M>{String.raw`\alpha^{-1}(Z\setminus U)`}</M> is a closed
          subset of <M>{String.raw`X\times Y`}</M>. As the projection{' '}
          <M>{String.raw`\mathrm{pr}`}</M> is proper (using properness of <M>{String.raw`X`}</M>,
          and preservation of properness under base change, Proposition{' '}
          <Ref to="/ch10#n10.3.4">10.3.4</Ref>(a)), we have{' '}
          <M>{String.raw`\mathrm{pr}(\alpha^{-1}(Z\setminus U))`}</M> is closed. Its complement is
          open, and contains <M>{String.raw`q`}</M>; let <M>{String.raw`V \subset Y`}</M> be an open
          neighborhood of <M>{String.raw`q`}</M> disjoint from{' '}
          <M>{String.raw`\mathrm{pr}(\alpha^{-1}(Z\setminus U))`}</M>.
        </p>

        <Exercise num="10.3.D">
          <p>
            Suppose <M>{String.raw`\gamma: \Spec \overline{K} \to V`}</M> is a geometric point of{' '}
            <M>{String.raw`V`}</M>. Show that the fiber <M>{String.raw`X_{\overline{K}}`}</M> over{' '}
            <M>{String.raw`\Spec \overline{K}`}</M> (or more precisely, over{' '}
            <M>{String.raw`\gamma`}</M>) is mapped to a point in <M>{String.raw`Z`}</M> by the
            restriction <M>{String.raw`\alpha_{\overline{K}}`}</M> of <M>{String.raw`\alpha`}</M> to{' '}
            <M>{String.raw`X_{\overline{K}}`}</M>. Hint: review{' '}
            <Ref to="/ch10#n10.3.7">§10.3.7</Ref>.
          </p>
        </Exercise>

        <MD>{String.raw`\begin{array}{cccc}
 & \overset{\alpha_{\overline{K}}}{\underset{\beta_{\overline{K}}}{\nearrow}} & & Z\\
X_{\overline{K}} & \longrightarrow & X\times V & \nwarrow{\scriptstyle \alpha|_V}\\
\big\downarrow & & {\scriptstyle \mathrm{pr}}\big\downarrow & \\
\Spec \overline{K} & \overset{\gamma}{\longrightarrow} & V &
\end{array}`}</MD>

        <p>
          By Exercise <Ref to="/ch10#n10.2.B">10.2.B</Ref> (maps of varieties over an algebraically
          closed field are determined by the map of closed points),{' '}
          <M>{String.raw`\alpha_{\overline{K}} = \beta_{\overline{K}}`}</M>.
        </p>

        <Exercise num="10.3.E">
          <p>
            Use Exercise <Ref to="/ch10#n10.2.A">10.2.A</Ref> (the fact that the locus where{' '}
            <M>{String.raw`\alpha = \beta`}</M> is a closed subscheme — and represents a certain
            functor) to show that <M>{String.raw`\alpha = \beta`}</M> on{' '}
            <M>{String.raw`\mathrm{pr}^{-1}(V)`}</M>.
          </p>
        </Exercise>
      </NamedProof>

      <Corollary num="10.3.13">
        <p>
          <em>
            Suppose <M>{String.raw`A`}</M> is an abelian variety, <M>{String.raw`G`}</M> is a group
            variety, and <M>{String.raw`\phi: A \to G`}</M> is any morphism of varieties. Then{' '}
            <M>{String.raw`\phi`}</M> is the composition of a translation and a homomorphism.
          </em>
        </p>
      </Corollary>

      <Proof>
        <p>
          Let <M>{String.raw`e_A`}</M> and <M>{String.raw`e_G`}</M> be the identity points of{' '}
          <M>{String.raw`A`}</M> and <M>{String.raw`G`}</M> respectively. Composing{' '}
          <M>{String.raw`\phi`}</M> with a translation, we may assume that{' '}
          <M>{String.raw`\phi(e_A) = e_G`}</M>. Consider the morphism{' '}
          <M>{String.raw`\alpha: A\times A \to G`}</M> given by{' '}
          <M>{String.raw`\alpha(a_1, a_2) = \phi(a_1a_2)\phi(a_1)^{-1}\phi(a_2)^{-1}`}</M>. Then{' '}
          <M>{String.raw`\alpha(\{e_A\}\times A) = \alpha(A\times\{e_A\}) = \{e_B\}`}</M>, so by the
          Rigidity Lemma <Ref to="/ch10#n10.3.12">10.3.12</Ref>, <M>{String.raw`\alpha`}</M> is a
          constant, and sends <M>{String.raw`A\times A`}</M> to <M>{String.raw`e_B`}</M>. Thus{' '}
          <M>{String.raw`\phi(a_1a_2) = \phi(a_1)\phi(a_2)`}</M>, so <M>{String.raw`\phi`}</M> is a
          homomorphism.
        </p>
      </Proof>

      <Exercise num="10.3.F" title="Abelian varieties are abelian">
        <p>
          Show that an abelian variety is an abelian group variety. Hint: apply Corollary{' '}
          <Ref to="/ch10#n10.3.13">10.3.13</Ref> to the inversion morphism{' '}
          <M>{String.raw`i: A \to A`}</M>.
        </p>
      </Exercise>

      <Remark num="10.3.14">
        <p>
          A similar idea is used to show that connected compact complex Lie groups are abelian, see
          for example <Cite k="BL" at="Lemm. 1.1.1" />.
        </p>
      </Remark>
    </Section>
  )
}
