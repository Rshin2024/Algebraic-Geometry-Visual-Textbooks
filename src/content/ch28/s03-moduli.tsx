import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Proposition, RunIn, Ref, Cite,
} from '@/ui'
import { GrassmannianWidget, HypersurfaceWidget } from './widgets'

export default function S2803() {
  return (
    <Section num="28.3" title="Applying cohomology and base change to moduli problems">
      <p>
        The theory of moduli relies on ideas of cohomology and base change. We explore this by
        examining two special cases of one of the primordial moduli spaces, the{' '}
        <C id="hilbert-scheme">Hilbert scheme</C>: the{' '}
        <C id="grassmannian">Grassmannian</C>, and the fact that degree{' '}
        <M>{String.raw`d`}</M> <C id="hypersurface">hypersurfaces</C> in{' '}
        <C id="projective-space">projective space</C> are &ldquo;parametrized&rdquo; by another
        projective space (corresponding to degree <M>{String.raw`d`}</M> polynomials, see
        Remark 4.5.3).
      </p>

      <p>
        As suggested in <Ref to="/ch24#s24.1">§24.1</Ref>, the Hilbert functor{' '}
        <M>{String.raw`\mathrm{Hilb}_Y \P^n`}</M> of <M>{String.raw`\P^n_Y`}</M> parametrizes
        finitely presented <C id="closed-subscheme">closed subschemes</C> of{' '}
        <M>{String.raw`\P^n_Y`}</M>, where <M>{String.raw`Y`}</M> is an arbitrary scheme. More
        precisely, it is a <C id="contravariant-functor">contravariant functor</C> sending the{' '}
        <M>{String.raw`Y`}</M>-scheme <M>{String.raw`X`}</M> to the set of finitely presented closed
        subschemes of <M>{String.raw`X \times_Y \P^n_Y = \P^n_X`}</M> flat over{' '}
        <M>{String.raw`X`}</M> (and sending morphisms{' '}
        <M>{String.raw`X_1 \to X_2`}</M> to pullbacks of flat families). An early achievement of
        Grothendieck was the construction of the Hilbert scheme, which can then be cleverly used to
        construct many other moduli spaces.
      </p>

      <Theorem num="28.3.1" title="Grothendieck">
        <p>
          <em>
            <M>{String.raw`\mathrm{Hilb}_{\Z} \P^n`}</M> is representable by a scheme locally of
            finite type.
          </em>
        </p>
      </Theorem>

      <p>
        (Grothendieck&rsquo;s original argument is in <Cite k="Gr5" />. A readable construction is
        given in <Cite k="Mu2" />, and in <Cite k="FGIKNV" at="Ch. 5" />.)
      </p>

      <Exercise num="28.3.A" title="easy exercise">
        <p>
          Assuming Theorem 28.3.1, show that <M>{String.raw`\mathrm{Hilb}_Y \P^n`}</M> is
          representable, by showing that it is represented by{' '}
          <M>{String.raw`\mathrm{Hilb}_{\Z} \P^n \times_{\Z} Y`}</M>. Thus the general case follows
          from the &ldquo;universal&rdquo; case of <M>{String.raw`Y = \Z`}</M>.
        </p>
      </Exercise>

      <Exercise num="28.3.B">
        <p>
          Assuming Theorem 28.3.1, show that <M>{String.raw`\mathrm{Hilb}_{\Z} \P^n`}</M> is the
          disjoint union of schemes{' '}
          <M>{String.raw`\mathrm{Hilb}^{p(m)}_{\Z} \P^n`}</M>, each one corresponding to finitely
          presented closed subschemes of <M>{String.raw`\P^n_{\Z}`}</M> whose fibers have fixed{' '}
          <C id="hilbert-polynomial">Hilbert polynomial</C> <M>{String.raw`p(m)`}</M>. Hint:{' '}
          <Ref to="/ch24#n24.7.2">Corollary 24.7.2</Ref>.
        </p>
      </Exercise>

      <Theorem num="28.3.2" title="Grothendieck">
        <p>
          <em>
            Each <M>{String.raw`\mathrm{Hilb}^{p(m)}_{\Z} \P^n`}</M> is projective over{' '}
            <M>{String.raw`\Z`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        In order to get some feeling for the Hilbert scheme, we discuss two important examples,
        without relying on Theorem 28.3.1.
      </p>

      <p>
        <RunIn>28.3.3. The Grassmannian.</RunIn>
      </p>

      <p>
        We have defined the Grassmannian <M>{String.raw`G(k,n)`}</M> twice before, in{' '}
        <Ref to="/ch06#s6.7">§6.7</Ref> and <Ref to="/ch16#s16.7">§16.7</Ref>. The second time
        involved showing the representability of a (contravariant) functor (from{' '}
        <em>Sheaves</em> to <em>Sets</em>), of rank <M>{String.raw`k`}</M> locally free quotient
        sheaves of a rank <M>{String.raw`n`}</M> free sheaf.
      </p>

      <p>
        We now consider a parameter space for a more geometric problem. The space will again be{' '}
        <M>{String.raw`G(k,n)`}</M>, but because we won&rsquo;t immediately know this, we invent
        some temporary notation. Let <M>{String.raw`G'(k,n)`}</M> be the contravariant functor (from{' '}
        <em>Schemes</em> to <em>Sets</em>) which assigns to a scheme <M>{String.raw`B`}</M> the set
        of <em>finitely presented</em> closed subschemes of{' '}
        <M>{String.raw`\P^{n-1}_B`}</M>, flat over <M>{String.raw`B`}</M>, whose fiber over any
        point <M>{String.raw`b \in B`}</M> is a (linearly embedded){' '}
        <M>{String.raw`\P^{k-1}_{\kappa(b)}`}</M> in <M>{String.raw`\P^{n-1}_{\kappa(b)}`}</M>:
      </p>

      <EqTag tag="28.3.3.1">{String.raw`\begin{array}{ccc}
X & \overset{\text{cl. subscheme}}{\into} & \P^{n-1}_B \\[6pt]
{\scriptstyle \text{flat, f. pr.}}\big\downarrow & \swarrow{\scriptstyle \pi} & \\[6pt]
B & &
\end{array}`}</EqTag>

      <p>
        (This describes the map to <em>Sets</em>; you should think through how pullback makes this
        into a contravariant functor.)
      </p>

      <Theorem num="28.3.4">
        <p>
          <em>
            The functor <M>{String.raw`G'(k,n)`}</M> is represented by{' '}
            <M>{String.raw`G(k,n)`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        Translation: there is a natural bijection between diagrams of the form (28.3.3.1) (where the
        fibers are <M>{String.raw`\P^{k-1}`}</M>&rsquo;s) and diagrams of the form (16.7.0.1) (the
        diagrams that <M>{String.raw`G(k,n)`}</M> parametrizes, or represents).
      </p>

      <p>
        One direction is notably easier. Suppose we are given a diagram of the form (16.7.0.1) over
        a scheme <M>{String.raw`B`}</M>,
      </p>

      <EqTag tag="28.3.4.1">{String.raw`\sO_B^{\oplus n} \onto \mathscr{Q},`}</EqTag>

      <p>
        where <M>{String.raw`\mathscr{Q}`}</M> is locally free of rank <M>{String.raw`k`}</M>.
        Applying <C id="relative-proj"><M>{String.raw`\mathit{Proj}_B`}</M></C> to the{' '}
        <C id="symmetric-algebra"><M>{String.raw`\Sym^\bullet`}</M></C> construction on both{' '}
        <M>{String.raw`\sO_B^{\oplus n}`}</M> and <M>{String.raw`\mathscr{Q}`}</M>, we obtain a{' '}
        <C id="closed-embedding">closed embedding</C>
      </p>

      <EqTag tag="28.3.4.2">{String.raw`\begin{array}{ccc}
\mathit{Proj}_B \left( \Sym^\bullet \mathscr{Q} \right) & \into & \mathit{Proj}_B \left( \Sym^\bullet \sO_B^{\oplus n} \right) \ = \ \P^{n-1} \times B \\[6pt]
 & \searrow \qquad \swarrow & \\[6pt]
 & B &
\end{array}`}</EqTag>

      <p>
        (as, for example, in <Ref to="/ch17#n17.2.H">Exercise 17.2.H</Ref>).
      </p>

      <p>
        The fibers are linearly embedded <M>{String.raw`\P^{k-1}`}</M>&rsquo;s (as base change, in
        this case to a point of <M>{String.raw`B`}</M>, commutes with the{' '}
        <M>{String.raw`\Proj`}</M> construction,{' '}
        <Ref to="/ch17#n17.2.E">Exercise 17.2.E</Ref>). Note that{' '}
        <M>{String.raw`\mathit{Proj}(\Sym^\bullet \mathscr{Q})`}</M> is flat and finitely presented
        over <M>{String.raw`B`}</M>, as it is a projective bundle. We have constructed a diagram of
        the form (28.3.3.1).
      </p>

      <p>
        We now need to reverse this. The trick is to produce (28.3.4.1) from our geometric situation
        (28.3.3.1), and this is where cohomology and base change will be used.
      </p>

      <p>
        Given a diagram of the form (28.3.3.1) (where the fibers are{' '}
        <M>{String.raw`\P^{k-1}`}</M>&rsquo;s), consider the closed subscheme exact sequence for{' '}
        <M>{String.raw`X`}</M>:
      </p>

      <MD>{String.raw`0 \to \sI_X \to \sO_{\P^{n-1}_B} \to \sO_X \to 0.`}</MD>

      <p>
        Tensor this with <M>{String.raw`\sO_{\P^{n-1}_B}(1)`}</M>:
      </p>

      <EqTag tag="28.3.4.3">{String.raw`0 \to \sI_X(1) \to \sO_{\P^{n-1}_B}(1) \to \sO_X(1) \to 0.`}</EqTag>

      <p>
        Note that <M>{String.raw`\sO_X(1)`}</M> restricted to each fiber of{' '}
        <M>{String.raw`\pi`}</M> is <C id="o-of-n"><M>{String.raw`\sO(1)`}</M></C> on{' '}
        <M>{String.raw`\P^{k-1}`}</M> (over the residue field), for which all higher cohomology
        vanishes (<Ref to="/ch18#s18.3">§18.3</Ref>).
      </p>

      <Exercise num="28.3.C">
        <p>
          Show that <M>{String.raw`R^i\pi_*\sO_X(1) = 0`}</M> for <M>{String.raw`i > 0`}</M>, and{' '}
          <M>{String.raw`\pi_*\sO_X(1)`}</M> is locally free of rank <M>{String.raw`k`}</M>. Hint:
          use the Cohomology and Base Change Theorem 28.1.6. Either use the non-Noetherian
          discussion of <Ref to="/ch28#n28.2.9">§28.2.9</Ref> (which we haven&rsquo;t proved), or
          else just assume <M>{String.raw`B`}</M> is locally Noetherian.
        </p>
      </Exercise>

      <Exercise num="28.3.D">
        <p>
          Show that the <C id="long-exact-sequence">long exact sequence</C> obtained by applying{' '}
          <M>{String.raw`\pi_*`}</M> to (28.3.4.3) is just a{' '}
          <C id="short-exact-sequence">short exact sequence</C> of locally free sheaves
        </p>
        <MD>{String.raw`0 \to \pi_*\sI_X(1) \to \pi_*\sO_{\P^{n-1}_B}(1) \to \pi_*\sO_X(1) \to 0.`}</MD>
        <p>
          of ranks <M>{String.raw`n-k`}</M>, <M>{String.raw`n`}</M>, and{' '}
          <M>{String.raw`k`}</M> respectively, where the middle term is canonically identified with{' '}
          <M>{String.raw`\sO_B^{\oplus n}`}</M>.
        </p>
      </Exercise>

      <p>
        The surjection <M>{String.raw`\sO_B^{\oplus n} \to \pi_*\sO_X(1)`}</M> is precisely a diagram
        of the sort we wished to construct, (16.7.0.1).
      </p>

      <Exercise num="28.3.E">
        <p>
          Close the loop, by using these two &ldquo;inverse&rdquo; constructions to show that{' '}
          <M>{String.raw`G(k,n)`}</M> represents the functor <M>{String.raw`G'(k,n)`}</M>.
        </p>
      </Exercise>

      <Expand kind="widget" title="A family of linear subspaces, turned into a quotient bundle">
        <p>
          The two descriptions of the Grassmannian are two ends of one machine. Going right, a rank{' '}
          <M>{String.raw`k`}</M> quotient <M>{String.raw`\sO_B^{\oplus n} \onto \mathscr{Q}`}</M>{' '}
          produces a family of linearly embedded{' '}
          <M>{String.raw`\P^{k-1}`}</M>&rsquo;s by relative <M>{String.raw`\Proj`}</M>. Going left,
          a family of <M>{String.raw`\P^{k-1}`}</M>&rsquo;s produces the quotient by pushing forward
          the twisted ideal sequence &mdash; and it is cohomology and base change that makes the
          pushforward locally free of the right rank, and makes it survive base change. Move{' '}
          <M>{String.raw`k`}</M> and <M>{String.raw`n`}</M> and watch the three ranks.
        </p>
        <GrassmannianWidget />
      </Expand>

      <p>
        <RunIn>28.3.5. Hypersurfaces.</RunIn>
      </p>

      <p>
        Ages ago (in Remark 4.5.3), we informally said that hypersurfaces of degree{' '}
        <M>{String.raw`d`}</M> in <M>{String.raw`\P^n`}</M> are parametrized by a{' '}
        <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M>. We now make this precise. We work over a base{' '}
        <M>{String.raw`\Z`}</M> for suitable generality. You are welcome to replace{' '}
        <M>{String.raw`\Z`}</M> by a field of your choice, but by the same argument as in Easy
        Exercise 28.3.A, all other cases are obtained from this one by base change.
      </p>

      <p>
        Define the contravariant functor{' '}
        <M>{String.raw`H_{d,n} \colon \mathit{Sch} \to \mathit{Sets}`}</M> from schemes to sets as
        follows. To a scheme <M>{String.raw`B`}</M>, we associated the set of all closed subschemes{' '}
        <M>{String.raw`X \into \P^n_B`}</M>, flat and finitely presented over{' '}
        <M>{String.raw`B`}</M>, all of whose fibers are degree <M>{String.raw`d`}</M> hypersurfaces
        in <M>{String.raw`\P^n`}</M> (over the appropriate residue field). To a morphism{' '}
        <M>{String.raw`B_1 \to B_2`}</M>, we obtain a map{' '}
        <M>{String.raw`H_{d,n}(B_2) \to H_{d,n}(B_1)`}</M> by pullback.
      </p>

      <Proposition num="28.3.6">
        <p>
          <em>
            The functor <M>{String.raw`H_{d,n}`}</M> is represented by{' '}
            <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M>.
          </em>
        </p>
      </Proposition>

      <p>
        As with the case of the Grassmannian, one direction is easy, and the other requires
        cohomology and base change.
      </p>

      <Exercise num="28.3.F" title="easy exercise">
        <p>
          Over <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M>, described a closed subscheme{' '}
          <M>{String.raw`\mathscr{X} \into \P^n \times \P^{\binom{n+d}{d}-1}`}</M> that will be the
          universal hypersurface. Show that <M>{String.raw`\mathscr{X}`}</M> is flat and finitely
          presented over <M>{String.raw`\P^{\binom{n+d}{d}-1}`}</M>. (For flatness, you can use the
          local criterion of flatness on the source,{' '}
          <Ref to="/ch24#n24.6.F">Exercise 24.6.F</Ref>, but it is possible to deal with it easily
          by working by hand.)
        </p>
      </Exercise>

      <p>
        Thus given any morphism <M>{String.raw`B \to \P^{\binom{n+d}{d}-1}`}</M>, by pullback, we
        have a degree <M>{String.raw`d`}</M> hypersurface <M>{String.raw`X`}</M> over{' '}
        <M>{String.raw`B`}</M> (an element of <M>{String.raw`H_{d,n}(B)`}</M>).
      </p>

      <p>
        Our goal is to reverse this process: from a degree <M>{String.raw`d`}</M> hypersurface{' '}
        <M>{String.raw`\pi \colon X \to \P^n_B`}</M> over <M>{String.raw`B`}</M> (an element of{' '}
        <M>{String.raw`H_{d,n}(B)`}</M>), we want to describe a morphism{' '}
        <M>{String.raw`B \to \P^{\binom{n+d}{d}-1}`}</M>.
      </p>

      <p>
        Consider the closed subscheme exact sequence for{' '}
        <M>{String.raw`X \into \P^n_B`}</M>, twisted by{' '}
        <C id="twisting-a-sheaf"><M>{String.raw`\sO_{\P^n_B}(d)`}</M></C>:
      </p>

      <EqTag tag="28.3.6.1">{String.raw`0 \to \sI_X(d) \to \sO_{\P^n_B}(d) \to \sO_X(d) \to 0.`}</EqTag>

      <Exercise num="28.3.G" title="cf. Exercise 28.3.C">
        <p>
          Show that the higher pushforwards (by <M>{String.raw`\pi`}</M>) of each term of (28.3.6.1)
          is 0, and that the long exact sequence of pushforwards of (28.3.6.1) is
        </p>
        <MD>{String.raw`0 \to \pi_*\sI_X(d) \to \pi_*\sO_{\P^n_B}(d) \to \pi_*\sO_X(d) \to 0.`}</MD>
        <p>
          where the middle term is free of rank{' '}
          <M>{String.raw`\binom{n+d}{d}`}</M> (whose summands can be identified with degree{' '}
          <M>{String.raw`d`}</M> monomials in the projective variables{' '}
          <M>{String.raw`x_1, \dots, x_n`}</M> (see{' '}
          <Ref to="/ch08#n8.2.K">Exercise 8.2.K</Ref>), and the left term{' '}
          <C id="ideal-sheaf"><M>{String.raw`\pi_*\sI_X(d)`}</M></C> is locally free of rank 1
          (basically, a line bundle).
        </p>
      </Exercise>

      <p>
        (It is helpful to interpret the middle term{' '}
        <M>{String.raw`\sO_B^{\oplus \binom{n+d}{d}}`}</M> as parametrizing{' '}
        <C id="homogeneous-polynomial">homogeneous degree <M>{String.raw`d`}</M> polynomials</C> in{' '}
        <M>{String.raw`n+1`}</M> variables, and the rank 1 subsheaf of{' '}
        <M>{String.raw`\pi_*\sI_X(d)`}</M> as &ldquo;the equation of <M>{String.raw`X`}</M>&rdquo;.
        This will motivate what comes next.)
      </p>

      <p>
        Taking the <C id="dual-sheaf">dual</C> of the injection{' '}
        <M>{String.raw`\pi_*\sI_X(d) \into \sO_B^{\oplus \binom{n+d}{d}}`}</M>, we have a surjection
      </p>

      <MD>{String.raw`\sO_B^{\oplus \binom{n+d}{d}} \onto \sL`}</MD>

      <p>
        from a free sheaf onto an invertible sheaf{' '}
        <M>{String.raw`\sL = (\pi_*\sI_X(d))^\vee`}</M>, which (by the{' '}
        <C id="universal-property">universal property</C> of projective space) yields a morphism{' '}
        <M>{String.raw`B \to \P^{\binom{n+d}{d}-1}`}</M>.
      </p>

      <Expand kind="widget" title="Counting coefficients: the space of equations">
        <p>
          The parameter space of degree <M>{String.raw`d`}</M> hypersurfaces in{' '}
          <M>{String.raw`\P^n`}</M> is nothing but the projectivization of the space of degree{' '}
          <M>{String.raw`d`}</M> forms. What Exercise 28.3.G supplies is the family version: the
          pushforward of the twisted ideal sheaf is a line inside that space of forms, varying
          algebraically over the base, and cohomology and base change is what guarantees the rank
          never jumps. Move <M>{String.raw`n`}</M> and <M>{String.raw`d`}</M> and watch the monomial
          basis of the middle term appear.
        </p>
        <HypersurfaceWidget />
      </Expand>

      <Exercise num="28.3.H">
        <p>
          Close the loop: show that these two constructions are inverses, thereby proving
          Proposition 28.3.6.
        </p>
      </Exercise>

      <p>
        <RunIn>28.3.7.</RunIn> <em>Remark.</em> The proof of the representability of the Hilbert
        scheme shares a number of features of our arguments about the Grassmannian and the parameter
        space of hypersurfaces.
      </p>
    </Section>
  )
}
