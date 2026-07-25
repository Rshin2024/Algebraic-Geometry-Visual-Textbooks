import { Section, M, C, Expand, Exercise, Theorem, Proof, RunIn, Ref } from '@/ui'
import { ClearDenominatorsWidget, ExtensionFailsWidget } from './widgets'

export default function S1605() {
  return (
    <Section num="16.5" title="The Curve-to-Projective Extension Theorem">
      <p>
        We now use the main theorem of the previous section, Theorem 16.4.1, to prove something
        useful and concrete.
      </p>

      <Theorem num="16.5.1" title="The Curve-to-Projective Extension Theorem">
        <p>
          <em>
            Suppose <M>{String.raw`C`}</M> is a pure dimension <M>{String.raw`1`}</M> Noetherian
            scheme over an affine base <M>{String.raw`S = \Spec A`}</M>, and{' '}
            <M>{String.raw`p \in C`}</M> is a <C id="regular-scheme">regular</C> closed point of it.
            Suppose <M>{String.raw`Y`}</M> is a{' '}
            <C id="projective-scheme">projective <M>{String.raw`S`}</M>-scheme</C>. Then any
            morphism <M>{String.raw`C \setminus \{p\} \to Y`}</M> (of{' '}
            <M>{String.raw`S`}</M>-schemes) extends to all of <M>{String.raw`C`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        In practice, we will use this theorem when <M>{String.raw`S = \Spec k`}</M>, and{' '}
        <M>{String.raw`C`}</M> is a <M>{String.raw`k`}</M>-variety. The only reason we assume{' '}
        <M>{String.raw`S`}</M> is affine is because we won&rsquo;t know the meaning of
        &ldquo;projective <M>{String.raw`S`}</M>-scheme&rdquo; until we know what a projective
        morphism is (<Ref to="/ch17#s17.3">&sect;17.3</Ref>). But the proof below extends
        immediately to general <M>{String.raw`S`}</M> once we know the meaning of the statement.
      </p>

      <p>
        Note that if such an extension exists, then it is unique: the nonreduced locus of{' '}
        <M>{String.raw`C`}</M> is a closed subset (
        <Ref to="/ch05#n5.5.E">Exercise 5.5.E</Ref>). Hence by replacing <M>{String.raw`C`}</M> by
        an open neighborhood of <M>{String.raw`p`}</M> that is reduced, we can use the{' '}
        <Ref to="/ch10#n10.2.2">Reduced-to-Separated Theorem 10.2.2</Ref> that maps from{' '}
        <C id="reduced-scheme">reduced schemes</C> to separated schemes are determined by their
        behavior on a <C id="dense-open-subset">dense open set</C>. Alternatively, maps to a
        separated scheme can be extended over an{' '}
        <C id="effective-cartier-divisor">effective Cartier divisor</C> in at most one way (
        <Ref to="/ch10#n10.2.G">Exercise 10.2.G</Ref>).
      </p>

      <p>The following exercise shows that the hypotheses are necessary.</p>

      <Exercise num="16.5.A">
        <p>
          In each of the following cases, prove that the morphism{' '}
          <M>{String.raw`C \setminus \{p\} \to Y`}</M> cannot be extended to a morphism{' '}
          <M>{String.raw`C \to Y`}</M>.
        </p>
        <ol className="ml-6 list-none space-y-1.5">
          <li>
            (a) <em>Projectivity of <M>{String.raw`Y`}</M> is necessary.</em> Suppose{' '}
            <M>{String.raw`C = \A^1_k`}</M>, <M>{String.raw`p = 0`}</M>,{' '}
            <M>{String.raw`Y = \A^1_k`}</M>, and{' '}
            <M>{String.raw`C \setminus \{p\} \to Y`}</M> is given by &ldquo;
            <M>{String.raw`t \mapsto 1/t`}</M>&rdquo;.
          </li>
          <li>
            (b) <em>One-dimensionality of <M>{String.raw`C`}</M> is necessary.</em> Suppose{' '}
            <M>{String.raw`C = \A^2_k`}</M>, <M>{String.raw`p = (0, 0)`}</M>,{' '}
            <M>{String.raw`Y = \P^1_k`}</M>, and{' '}
            <M>{String.raw`C \setminus \{p\} \to Y`}</M> is given by{' '}
            <M>{String.raw`(x, y) \mapsto [x, y]`}</M>.
          </li>
          <li>
            (c) <em>Non-singularity of <M>{String.raw`C`}</M> is necessary.</em> Suppose{' '}
            <M>{String.raw`C = \Spec k[x, y]/(y^2 - x^3)`}</M>, <M>{String.raw`p = 0`}</M>,{' '}
            <M>{String.raw`Y = \P^1_k`}</M>, and{' '}
            <M>{String.raw`C \setminus \{p\} \to Y`}</M> is given by{' '}
            <M>{String.raw`(x, y) \mapsto [x, y]`}</M>.
          </li>
        </ol>
      </Exercise>

      <Expand kind="widget" title="Three ways the extension can fail">
        <p>
          Each part of Exercise 16.5.A removes exactly one hypothesis and breaks the theorem in a
          different way: the target runs off to infinity, the limit depends on the direction of
          approach, or the local ring is not a{' '}
          <C id="discrete-valuation-ring">discrete valuation ring</C> so there is no
          &ldquo;order of vanishing&rdquo; to clear. Step through the three and watch which
          ingredient of the proof goes missing.
        </p>
        <ExtensionFailsWidget />
      </Expand>

      <p>
        We remark that by combining this (easy) theorem with the (hard) valuative criterion for
        properness (<Ref to="/ch12#n12.7.6">Theorem 12.7.6</Ref>), one obtains a proof of the
        properness of projective space bypassing the (tricky but not hard) Fundamental Theorem of{' '}
        <C id="elimination-theory">Elimination Theory 7.4.7</C> (see{' '}
        <Ref to="/ch12#n12.7.F">Exercise 12.7.F</Ref>). Fancier remark: the valuative criterion of
        properness can be used to show that Theorem 16.5.1 remains true if{' '}
        <M>{String.raw`Y`}</M> is only required to be proper, but it requires some thought.
      </p>

      <p id="n16.5.2" className="scroll-mt-24">
        <RunIn>16.5.2. <em>Central idea of proof.</em></RunIn>
        The central idea of the proof may be summarized as &ldquo;clear denominators&rdquo;, and is
        illustrated by the following motivating example. Suppose you have a morphism from{' '}
        <M>{String.raw`\A^1 - \{0\}`}</M> to projective space, and you wanted to extend it to{' '}
        <M>{String.raw`\A^1`}</M>. Suppose the map was given by{' '}
        <M>{String.raw`t \mapsto [t^4 + t^{-3}, t^{-2} + 4t]`}</M>. Then of course you would
        &ldquo;clear the denominators&rdquo;, and replace the map by{' '}
        <M>{String.raw`t \mapsto [t^7 + 1, t + 4t^4]`}</M>. Similarly, if the map was given by{' '}
        <M>{String.raw`t \mapsto [t^2 + t^3, t^2 + t^4]`}</M>, you would divide by{' '}
        <M>{String.raw`t^2`}</M>, to obtain the map{' '}
        <M>{String.raw`t \mapsto [1 + t, 1 + t^2]`}</M>.
      </p>

      <Expand kind="widget" title="Clear the denominators yourself">
        <p>
          Everything in the proof is machinery for reaching the position where you can do this one
          move. A map to <M>{String.raw`\P^n`}</M> is a list of rational functions considered up to
          a common scalar; multiplying the whole list by <M>{String.raw`t^{-N}`}</M>, where{' '}
          <M>{String.raw`N`}</M> is the smallest order of vanishing, does not change the map, and
          leaves a list that is defined and not all zero at <M>{String.raw`t = 0`}</M>. Set the
          orders of vanishing below and read off the extended value.
        </p>
        <ClearDenominatorsWidget />
      </Expand>

      <Proof>
        <p>
          Our plan is to maneuver ourselves into the situation where we can apply the idea of{' '}
          <Ref to="/ch16#n16.5.2">&sect;16.5.2</Ref>. We begin with some quick reductions. The
          nonreduced locus of <M>{String.raw`C`}</M> is closed and doesn&rsquo;t contain{' '}
          <M>{String.raw`p`}</M> (<Ref to="/ch05#n5.5.E">Exercise 5.5.E</Ref>), so by replacing{' '}
          <M>{String.raw`C`}</M> by an appropriate open neighborhood of <M>{String.raw`p`}</M>, we
          may assume that <M>{String.raw`C`}</M> is reduced and affine.
        </p>

        <p>
          We next reduce to the case where <M>{String.raw`Y = \P^n_A`}</M>. Choose a closed
          embedding <M>{String.raw`Y \to \P^n_A`}</M>. If the result holds for{' '}
          <M>{String.raw`\P^n`}</M>, and we have a morphism <M>{String.raw`C \to \P^n`}</M> with{' '}
          <M>{String.raw`C \setminus \{p\}`}</M> mapping to <M>{String.raw`Y`}</M>, then{' '}
          <M>{String.raw`C`}</M> must map to <M>{String.raw`Y`}</M> as well. Reason: we can reduce
          to the case where the source is an affine open subset, and the target is{' '}
          <M>{String.raw`\A^n_A \subset \P^n_A`}</M> (and hence affine). Then the functions vanishing
          on <M>{String.raw`Y \cap \A^n_A`}</M> pull back to functions that vanish at the generic
          points of the <C id="irreducible-component">irreducible components</C> of{' '}
          <M>{String.raw`C`}</M> and hence vanish everywhere on <M>{String.raw`C`}</M> (using
          reducedness of <M>{String.raw`C`}</M>), i.e., <M>{String.raw`C`}</M> maps to{' '}
          <M>{String.raw`Y`}</M>.
        </p>

        <p>
          Choose a <C id="uniformizer">uniformizer</C>{' '}
          <M>{String.raw`t \in \fm - \fm^2`}</M> in the <C id="local-ring">local ring</C> of{' '}
          <M>{String.raw`C`}</M> at <M>{String.raw`p`}</M>. As <M>{String.raw`t`}</M> is a function
          in some neighborhood of <M>{String.raw`p`}</M>, we may assume that{' '}
          <M>{String.raw`t`}</M> is a function on <M>{String.raw`C`}</M> (by replacing{' '}
          <M>{String.raw`C`}</M> by this neighborhood of <M>{String.raw`p`}</M>). Then{' '}
          <M>{String.raw`V(t)`}</M> contains <M>{String.raw`p`}</M> (as{' '}
          <M>{String.raw`t \in \fm`}</M>), but <M>{String.raw`V(t)`}</M> does not contain the
          component of <M>{String.raw`C`}</M> containing <M>{String.raw`p`}</M> (as{' '}
          <M>{String.raw`t \notin \fm^2`}</M>), so by replacing <M>{String.raw`C`}</M> by an affine
          open neighborhood of <M>{String.raw`p`}</M> in{' '}
          <M>{String.raw`(C \setminus V(t)) \cup \{p\}`}</M> (
          <M>{String.raw`(C \setminus V(t)) \cup \{p\} \subset C`}</M> is open because{' '}
          <M>{String.raw`C`}</M> (almost) has the cofinite topology (
          <Ref to="/ch03#s3.4">&sect;3.4</Ref>)), we may assume that <M>{String.raw`p`}</M> is the
          only zero of the function <M>{String.raw`t`}</M> (and of course <M>{String.raw`t`}</M>{' '}
          vanishes at <M>{String.raw`p`}</M> with multiplicity <M>{String.raw`1`}</M>).
        </p>

        <p>
          We have a map <M>{String.raw`C \setminus \{p\} \to \P^n_A`}</M>, which by Theorem 16.4.1
          corresponds to a line bundle <M>{String.raw`\sL`}</M> on{' '}
          <M>{String.raw`C \setminus \{p\}`}</M> and <M>{String.raw`n + 1`}</M> sections of it with
          no common zeros in <M>{String.raw`C \setminus \{p\}`}</M>. Let{' '}
          <M>{String.raw`U`}</M> be a nonempty open set of{' '}
          <M>{String.raw`C \setminus \{p\}`}</M> on which <M>{String.raw`\sL \iso \sO`}</M>. Then by
          replacing <M>{String.raw`C`}</M> by <M>{String.raw`U \cup p`}</M>, we interpret the map to{' '}
          <M>{String.raw`\P^n`}</M> as <M>{String.raw`n+1`}</M> rational{' '}
          <em>functions</em> <M>{String.raw`f_0, \dots, f_n`}</M>, defined away from{' '}
          <M>{String.raw`p`}</M>, with no common zeros away from <M>{String.raw`p`}</M>. Let{' '}
          <M>{String.raw`N = \min_i(\mathrm{val}_p\, f_i)`}</M>. Then{' '}
          <M>{String.raw`t^{-N}f_0, ..., t^{-N}f_n`}</M> are <M>{String.raw`n+1`}</M> functions with
          no common zeros. Thus they determine a morphism{' '}
          <M>{String.raw`C \to \P^n_A`}</M> extending{' '}
          <M>{String.raw`C \setminus \{p\} \to \P^n_A`}</M> as desired.
        </p>
      </Proof>

      <Exercise num="16.5.B" title="useful practice">
        <p>
          Suppose <M>{String.raw`X`}</M> is a Noetherian <M>{String.raw`k`}</M>-scheme, and{' '}
          <M>{String.raw`Z`}</M> is an irreducible <C id="codimension">codimension</C>{' '}
          <M>{String.raw`1`}</M> subvariety whose generic point is a regular point of{' '}
          <M>{String.raw`X`}</M> (so the local ring <M>{String.raw`\sO_{X,Z}`}</M> is a discrete
          valuation ring). Suppose <M>{String.raw`\pi \colon X \dashrightarrow Y`}</M> is a rational
          map to a projective <M>{String.raw`k`}</M>-scheme. Show that the domain of definition of
          the rational map includes a dense open subset of <M>{String.raw`Z`}</M>. In other words,
          rational maps from Noetherian <M>{String.raw`k`}</M>-schemes to projective{' '}
          <M>{String.raw`k`}</M>-schemes can be extended over regular codimension{' '}
          <M>{String.raw`1`}</M> sets. (We have already seen this principle in action &mdash; see{' '}
          <Ref to="/ch06#n6.5.I">Exercise 6.5.I</Ref> on the Cremona transformation.)
        </p>
      </Exercise>
    </Section>
  )
}
