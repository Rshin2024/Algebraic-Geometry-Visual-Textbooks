import { useState } from 'react'
import {
  Section, M, MD, C, Expand, Exercise, Theorem, Fig, RunIn, Ref, Cite, Stars,
  WidgetFrame, Row, Choice, Slider, Stepper, Toggle, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note, NumberLine,
} from '@/ui'

export default function Section32() {
  return (
    <Section num="3.2" title="The underlying set of affine schemes">
      <p>
        For any <C id="ring">ring</C> <M>{String.raw`A`}</M>, we are going to define something
        called <C id="spec"><M>{String.raw`\Spec A`}</M></C>, the <strong>spectrum of</strong>{' '}
        <M>{String.raw`A`}</M>. In this section, we will define it as a set, but we will soon endow
        it with a topology, and later we will define a sheaf of rings on it (the structure sheaf).
        Such an object is called an <em>affine scheme</em>. Later <M>{String.raw`\Spec A`}</M> will
        denote the set along with the topology, and a sheaf of functions. But for now, as there is
        no possibility of confusion, <M>{String.raw`\Spec A`}</M> will just be the set.
      </p>

      <p id="n3.2.1">
        <RunIn>3.2.1.</RunIn> The set <M>{String.raw`\Spec A`}</M> is the set of{' '}
        <C id="prime-ideal">prime ideals</C> of <M>{String.raw`A`}</M>. The prime ideal{' '}
        <C id="fraktur-p"><M>{String.raw`\fp`}</M></C> of <M>{String.raw`A`}</M> when considered as
        an element of <M>{String.raw`\Spec A`}</M> will be denoted <M>{String.raw`[\fp]`}</M>, to
        avoid confusion. Elements <M>{String.raw`a \in A`}</M> will be called{' '}
        <strong>functions on</strong> <M>{String.raw`\Spec A`}</M>, and their{' '}
        <strong>value</strong> at the point <M>{String.raw`[\fp]`}</M> will be{' '}
        <M>{String.raw`a \pmod{\fp}`}</M>.{' '}
        <em>
          This is weird: a function can take values in different rings at different points — the
          function <M>{String.raw`5`}</M> on <M>{String.raw`\Spec \Z`}</M> takes the value{' '}
          <M>{String.raw`1 \pmod 2`}</M> at <M>{String.raw`[(2)]`}</M> and{' '}
          <M>{String.raw`2 \pmod 3`}</M> at <M>{String.raw`[(3)]`}</M>.
        </em>
      </p>
      <p>
        <em>
          “An element <M>{String.raw`a`}</M> of the ring lying in a prime ideal{' '}
          <M>{String.raw`\fp`}</M>”
        </em>{' '}
        translates to{' '}
        <em>
          “a function <M>{String.raw`a`}</M> that is <M>{String.raw`0`}</M> at the point{' '}
          <M>{String.raw`[\fp]`}</M>”
        </em>{' '}
        or{' '}
        <em>
          “a function <M>{String.raw`a`}</M> vanishing at the point <M>{String.raw`[\fp]`}</M>”
        </em>
        , and we will use these phrases interchangeably. Notice that if you add or multiply two
        functions, you add or multiply their values at all points; this is a translation of the fact
        that <M>{String.raw`A \to A/\fp`}</M> is a ring morphism. These translations are important —
        make sure you are very comfortable with them! They should become second nature.
      </p>
      <p>
        If <M>{String.raw`A`}</M> is generated over a base <C id="field">field</C> (or base ring) by
        elements <M>{String.raw`x_1, \ldots, x_r`}</M>, the elements{' '}
        <M>{String.raw`x_1, \ldots, x_r`}</M> are often called <strong>coordinates</strong>, because
        we will later be able to reinterpret them as restrictions of “coordinates on{' '}
        <M>{String.raw`r`}</M>-space”, via the idea of <Ref to="/ch03#n3.2.9">§3.2.9</Ref>, made
        precise in Exercise 6.2.D.
      </p>

      <Expand kind="widget" title="A function taking values in different rings at different points">
        <p>
          The single integer <M>{String.raw`5`}</M> is a function on{' '}
          <M>{String.raw`\Spec \Z`}</M>, but its value at <M>{String.raw`[(2)]`}</M> lives in{' '}
          <M>{String.raw`\Z/2`}</M>, its value at <M>{String.raw`[(3)]`}</M> lives in{' '}
          <M>{String.raw`\Z/3`}</M>, and so on. Choose an integer and watch its values; the points
          where it vanishes are exactly the primes containing it.
        </p>
        <ValuesOnSpecZWidget />
      </Expand>

      <p id="n3.2.2">
        <RunIn>3.2.2.</RunIn><em>Glimpses of the future.</em> In §4.1.3: we will interpret functions
        on <M>{String.raw`\Spec A`}</M> as global sections of the “structure sheaf”, i.e., as a
        function on a ringed space, in the sense of §2.2.13. We repeat a caution from §2.2.13: what
        we will call “functions”, others may call “regular functions”. And we will later define
        “rational functions” (§5.5.6), which are not precisely functions in this sense; they are a
        particular type of “partially-defined function”.
      </p>
      <p>
        The notion of “value of a function” will be later interpreted as a value of a function on a
        particular locally ringed space, see Definition 4.3.6.
      </p>

      <p id="n3.2.3">
        <RunIn>3.2.3.</RunIn> We now give some examples.
      </p>
      <p>
        <RunIn>Example 1 (the complex affine line):</RunIn>
        <C id="affine-line"><M>{String.raw`\A^1_{\C} := \Spec \C[x]`}</M></C>. Let’s find the prime
        ideals of <M>{String.raw`\C[x]`}</M>. As <M>{String.raw`\C[x]`}</M> is an{' '}
        <C id="integral-domain">integral domain</C>, <M>{String.raw`0`}</M> is prime. Also,{' '}
        <M>{String.raw`(x - a)`}</M> is prime, for any <M>{String.raw`a \in \C`}</M>: it is even a
        maximal ideal, as the <C id="quotient-ring">quotient</C> by this ideal is a field:
      </p>
      <MD>{String.raw`0 \longrightarrow (x - a) \longrightarrow \C[x] \xrightarrow{\ f \mapsto f(a)\ } \C \longrightarrow 0`}</MD>
      <p>
        (This exact sequence may remind you of (2.1.1.1) in our motivating example of manifolds.)
      </p>
      <p>
        We now show that there are no other prime ideals. We use the fact that{' '}
        <M>{String.raw`\C[x]`}</M> has a division algorithm, and is a{' '}
        <C id="unique-factorization-domain">unique factorization domain</C>. Suppose <M>{String.raw`\fp`}</M> is a prime
        ideal. If <M>{String.raw`\fp \neq (0)`}</M>, then suppose{' '}
        <M>{String.raw`f(x) \in \fp`}</M> is a nonzero element of smallest degree. It is not
        constant, as prime ideals can’t contain <M>{String.raw`1`}</M>. If{' '}
        <M>{String.raw`f(x)`}</M> is not linear, then factor{' '}
        <M>{String.raw`f(x) = g(x)h(x)`}</M>, where <M>{String.raw`g(x)`}</M> and{' '}
        <M>{String.raw`h(x)`}</M> have positive degree. (Here we use that <M>{String.raw`\C`}</M>{' '}
        is <C id="algebraically-closed-field">algebraically closed</C>.) Then{' '}
        <M>{String.raw`g(x) \in \fp`}</M> or <M>{String.raw`h(x) \in \fp`}</M>, contradicting the
        minimality of the degree of <M>{String.raw`f`}</M>. Hence there is a linear element{' '}
        <M>{String.raw`x - a`}</M> of <M>{String.raw`\fp`}</M>. Then I claim that{' '}
        <M>{String.raw`\fp = (x - a)`}</M>. Suppose <M>{String.raw`f(x) \in \fp`}</M>. Then the
        division algorithm would give <M>{String.raw`f(x) = g(x)(x - a) + m`}</M> where{' '}
        <M>{String.raw`m \in \C`}</M>. Then{' '}
        <M>{String.raw`m = f(x) - g(x)(x - a) \in \fp`}</M>. If <M>{String.raw`m \neq 0`}</M>, then{' '}
        <M>{String.raw`1 \in \fp`}</M>, giving a contradiction.
      </p>
      <p>
        Thus we can and should (and must!) make a picture of{' '}
        <M>{String.raw`\A^1_{\C} = \Spec \C[x]`}</M> (see Figure 3.1). This is just the first
        illustration of a point of view of Sophie Germain <Cite k="Ge" />: “L’algèbre n’est qu’une
        géométrie écrite; la géométrie n’est qu’une algèbre figurée.” (Algebra is but written
        geometry; geometry is but drawn algebra.)
      </p>
      <p>
        There is one “traditional” point for each complex number, plus one extra (“bonus”) point{' '}
        <M>{String.raw`[(0)]`}</M>. We can mostly picture <M>{String.raw`\A^1_{\C}`}</M> as{' '}
        <M>{String.raw`\C`}</M>: the point <M>{String.raw`[(x - a)]`}</M> we will reasonably
        associate to <M>{String.raw`a \in \C`}</M>. Where should we picture the point{' '}
        <M>{String.raw`[(0)]`}</M>? The best way of thinking about it is somewhat zen. It is
        somewhere on the complex line, but nowhere in particular. Because{' '}
        <M>{String.raw`(0)`}</M> is contained in all of these prime ideals, we will somehow
        associate it with this line passing through all the other points. This new point{' '}
        <M>{String.raw`[(0)]`}</M> is called the “<C id="generic-point">generic point</C>” of the
        line. (We will formally define “generic point” in <Ref to="/ch03#s3.6">§3.6</Ref>.) It is
        “generically on the line” but you can’t pin it down any further than that. It is not at any
        particular place on the line. (This is misleading too — we will see in Easy{' '}
        <Ref to="/ch03#n3.6.N">Exercise 3.6.N</Ref> that it is “near” every point. So it is near
        everything, but located nowhere precisely.) We will place it far to the right for lack of
        anywhere better to put it. You will notice that we sketch <M>{String.raw`\A^1_{\C}`}</M> as
        one-(real-)dimensional (even though we picture it as an enhanced version of{' '}
        <M>{String.raw`\C`}</M>); this is to later remind ourselves that this will be a
        one-dimensional space, where dimensions are defined in an algebraic (or complex-geometric)
        sense. (Dimension will be defined in Chapter 11.)
      </p>

      <Fig id="3.1" />

      <Expand kind="widget" title="Play with the points of the affine line">
        <p>
          Move the traditional point <M>{String.raw`[(x-a)]`}</M> around, and evaluate a polynomial
          at it. The generic point <M>{String.raw`[(0)]`}</M> sits off to the right with no
          particular home; the “value” of <M>{String.raw`f`}</M> there is{' '}
          <M>{String.raw`f \pmod 0`}</M>, which is just <M>{String.raw`f`}</M> itself.
        </p>
        <AffineLineWidget />
      </Expand>

      <p>
        To give you some feeling for this space, we make some statements that are currently
        undefined, but suggestive. The functions on <M>{String.raw`\A^1_{\C}`}</M> are the
        polynomials. So <M>{String.raw`f(x) = x^2 - 3x + 1`}</M> is a function. What is its value at{' '}
        <M>{String.raw`[(x - 1)]`}</M>, which we think of as the point{' '}
        <M>{String.raw`1 \in \C`}</M>? Answer: <M>{String.raw`f(1)`}</M>! Or equivalently, we can
        evaluate <M>{String.raw`f(x)`}</M> modulo <M>{String.raw`x - 1`}</M> — this is the same
        thing by the division algorithm. (What is its value at <M>{String.raw`[(0)]`}</M>? It is{' '}
        <M>{String.raw`f(x) \pmod 0`}</M>, which is just <M>{String.raw`f(x)`}</M>.)
      </p>
      <p>
        Here is a more complicated example: <M>{String.raw`g(x) = (x - 3)^3/(x - 2)`}</M> is a
        “rational function”. It is defined everywhere but <M>{String.raw`x = 2`}</M>. (When we know
        what the structure sheaf is, we will be able to say that it is an element of the structure
        sheaf on the open set <M>{String.raw`\A^1_{\C} \setminus \{2\}`}</M>.) We want to say that{' '}
        <M>{String.raw`g(x)`}</M> has a triple zero at <M>{String.raw`3`}</M>, and a single pole at{' '}
        <M>{String.raw`2`}</M>, and we will be able to after §12.5.
      </p>

      <p>
        <RunIn>Example 2 (the affine line over</RunIn>
        <M>{String.raw`k = \overline{k}`}</M><RunIn>):</RunIn>
        <M>{String.raw`\A^1_k := \Spec k[x]`}</M> <RunIn>where</RunIn>
        <M>{String.raw`k`}</M> <RunIn>is an algebraically closed field.</RunIn> This is called the{' '}
        <em>affine line over</em> <M>{String.raw`k`}</M>. All of our discussion in the previous
        example carries over without change. We will use the same picture, which is after all
        intended to just be a metaphor.
      </p>
      <p>
        <RunIn>Example 3:</RunIn><M>{String.raw`\Spec \Z`}</M>. An amazing fact is that from our
        perspective, this will look a lot like the affine line{' '}
        <M>{String.raw`\A^1_{\overline{k}}`}</M>. The integers, like{' '}
        <M>{String.raw`\overline{k}[x]`}</M>, form a unique factorization domain, with a division
        algorithm. The prime ideals are: <M>{String.raw`(0)`}</M>, and <M>{String.raw`(p)`}</M>{' '}
        where <M>{String.raw`p`}</M> is prime. Thus everything from Example 1 carries over without
        change, even the picture. Our picture of <M>{String.raw`\Spec \Z`}</M> is shown in Figure
        3.2.
      </p>

      <Fig id="3.2" />

      <Expand kind="widget" title="Spec Z, with a function on it">
        <p>
          Pick an integer and it becomes a function on <M>{String.raw`\Spec \Z`}</M>: at the point{' '}
          <M>{String.raw`[(p)]`}</M> its value is its residue mod <M>{String.raw`p`}</M>, and it
          vanishes there exactly when <M>{String.raw`p`}</M> divides it. The order of vanishing is
          the exponent of <M>{String.raw`p`}</M> in the factorisation — so{' '}
          <M>{String.raw`100`}</M> really does have a “double zero” at <M>{String.raw`(2)`}</M>.
        </p>
        <SpecZFunctionWidget />
      </Expand>

      <p>
        Let’s blithely carry over our discussion of functions to this space.{' '}
        <M>{String.raw`100`}</M> is a function on <M>{String.raw`\Spec \Z`}</M>. Its value at{' '}
        <M>{String.raw`(3)`}</M> is “<M>{String.raw`1 \pmod 3`}</M>”. Its value at{' '}
        <M>{String.raw`(2)`}</M> is “<M>{String.raw`0 \pmod 2`}</M>”, and in fact it has a double
        zero. <M>{String.raw`27/4`}</M> is a “rational function” on <M>{String.raw`\Spec \Z`}</M>,
        defined away from <M>{String.raw`(2)`}</M>. We want to say that it has a double pole at{' '}
        <M>{String.raw`(2)`}</M>, and a triple zero at <M>{String.raw`(3)`}</M>. Its value at{' '}
        <M>{String.raw`(5)`}</M> is
      </p>
      <MD>{String.raw`27 \times 4^{-1} \equiv 2 \times (-1) \equiv 3 \pmod 5.`}</MD>
      <p>(We will gradually make this discussion precise over time.)</p>

      <p>
        <RunIn>Example 4: silly but important examples, and the German word for bacon.</RunIn>
        The set <M>{String.raw`\Spec k`}</M> where <M>{String.raw`k`}</M> is any field is boring:
        one point. <M>{String.raw`\Spec 0`}</M>, where <M>{String.raw`0`}</M> is the zero-ring, is
        the empty set, as <M>{String.raw`0`}</M> has no prime ideals.
      </p>

      <Exercise num="3.2.A" title="a small exercise about small schemes">
        <p>
          (a) Describe the set <M>{String.raw`\Spec k[\epsilon]/(\epsilon^2)`}</M>. The ring{' '}
          <M>{String.raw`k[\epsilon]/(\epsilon^2)`}</M> is called the ring of{' '}
          <C id="dual-numbers"><strong>dual numbers</strong></C>, and will turn out to be quite
          useful. You should think of <M>{String.raw`\epsilon`}</M> as a very small number, so small
          that its square is <M>{String.raw`0`}</M> (although it itself is not{' '}
          <M>{String.raw`0`}</M>). It is a nonzero function whose value at all points is zero, thus
          giving our first example of functions not being determined by their values at points. We
          will discuss this phenomenon further in <Ref to="/ch03#n3.2.11">§3.2.11</Ref>.
        </p>
        <p>
          (b) Describe the set <M>{String.raw`\Spec k[x]_{(x)}`}</M> (see §1.3.3 for a discussion of{' '}
          <C id="localization">localization</C>). We will see this scheme again repeatedly, starting
          with <Ref to="/ch03#n3.2.8">§3.2.8</Ref> and <Ref to="/ch03#n3.4.K">Exercise 3.4.K</Ref>.
          You might later think of it as a shred of a particularly nice “smooth curve”.
        </p>
      </Exercise>

      <Expand kind="widget" title="Two very small spectra">
        <p>
          Both of these rings have almost no prime ideals, and that is the point: the set{' '}
          <M>{String.raw`\Spec`}</M> can be tiny while the ring is not. Toggle between them and read
          off the primes.
        </p>
        <SmallSpectraWidget />
      </Expand>

      <p>
        In Example 2, we restricted to the case of algebraically closed fields for a reason: things
        are more subtle if the field is not algebraically closed.
      </p>
      <p>
        <RunIn>Example 5 (the affine line over</RunIn><M>{String.raw`\R`}</M><RunIn>):</RunIn>
        <M>{String.raw`\A^1_{\R} = \Spec \R[x]`}</M>. Using the fact that{' '}
        <M>{String.raw`\R[x]`}</M> is a Euclidean domain domain, similar arguments to those of
        Examples 1–3 show that the prime ideals are <M>{String.raw`(0)`}</M>,{' '}
        <M>{String.raw`(x - a)`}</M> where <M>{String.raw`a \in \R`}</M>, and{' '}
        <M>{String.raw`(x^2 + ax + b)`}</M> where <M>{String.raw`x^2 + ax + b`}</M> is an
        irreducible quadratic. The latter two are maximal ideals, i.e., their quotients are fields.
        For example: <M>{String.raw`\R[x]/(x - 3) \cong \R`}</M>,{' '}
        <M>{String.raw`\R[x]/(x^2 + 1) \cong \C`}</M>.
      </p>

      <Exercise num="3.2.B" title="unimportant">
        <p>
          Show that for the last type of prime, of the form <M>{String.raw`(x^2 + ax + b)`}</M>, the
          quotient is <em>always</em> isomorphic to <M>{String.raw`\C`}</M>.
        </p>
      </Exercise>

      <p>
        So we have the points that we would normally expect to see on the real line, corresponding
        to real numbers; the generic point <M>{String.raw`0`}</M>; and new points which we may
        interpret as <em>conjugate pairs</em> of complex numbers (the roots of the quadratic). This
        last type of point should be seen as more akin to the real numbers than to the generic
        point. You can picture <M>{String.raw`\A^1_{\R}`}</M> as the complex plane, folded along the
        real axis. But the key point is that <C id="galois-conjugate">Galois-conjugate</C> points
        (such as <M>{String.raw`i`}</M> and <M>{String.raw`-i`}</M>) are considered glued.
      </p>

      <Expand kind="widget" title="Fold the complex plane along the real axis">
        <p>
          A point of <M>{String.raw`\A^1_{\R}`}</M> of the second kind is an irreducible quadratic{' '}
          <M>{String.raw`x^2 + ax + b`}</M>, i.e., a conjugate <em>pair</em> of complex numbers.
          Drag the coefficients: while the discriminant is negative you have one point of{' '}
          <M>{String.raw`\Spec \R[x]`}</M> holding two complex numbers; the moment it turns
          non-negative the quadratic factors and the point splits into two real points.
        </p>
        <RealLineFoldWidget />
      </Expand>

      <p>
        Let’s explore functions on this space. Consider the function{' '}
        <M>{String.raw`f(x) = x^3 - 1`}</M>. Its value at the point{' '}
        <M>{String.raw`[(x-2)]`}</M> is <M>{String.raw`f(x) = 7`}</M>, or perhaps better,{' '}
        <M>{String.raw`7 \pmod{x-2}`}</M>. How about at <M>{String.raw`(x^2 + 1)`}</M>? We get
      </p>
      <MD>{String.raw`x^3 - 1 \equiv -x - 1 \pmod{x^2 + 1},`}</MD>
      <p>
        which may be profitably interpreted as <M>{String.raw`-i - 1`}</M>.
      </p>
      <p>
        One moral of this example is that we can work over a non-algebraically closed field if we
        wish. It is more complicated, but we can recover much of the information we care about.
      </p>

      <Exercise num="3.2.C" title="important">
        <p>
          Describe the set <M>{String.raw`\A^1_{\Q}`}</M>. (This is harder to picture in a way
          analogous to <M>{String.raw`\A^1_{\R}`}</M>. But the rough cartoon of points on a line, as
          in Figure 3.1, remains a reasonable sketch.)
        </p>
      </Exercise>

      <p>
        <RunIn>Example 6 (the affine line over</RunIn><M>{String.raw`\F_p`}</M><RunIn>):</RunIn>
        <M>{String.raw`\A^1_{\F_p} = \Spec \F_p[x]`}</M>. As in the previous examples,{' '}
        <M>{String.raw`\F_p[x]`}</M> is a Euclidean domain, so the prime ideals are of the form{' '}
        <M>{String.raw`(0)`}</M> or <M>{String.raw`(f(x))`}</M> where{' '}
        <M>{String.raw`f(x) \in \F_p[x]`}</M> is an irreducible polynomial, which can be of{' '}
        <em>any</em> degree. Irreducible polynomials correspond to sets of Galois conjugates in{' '}
        <M>{String.raw`\overline{\F}_p`}</M>.
      </p>
      <p>
        Note that <M>{String.raw`\Spec \F_p[x]`}</M> has <M>{String.raw`p`}</M> points corresponding
        to the elements of <M>{String.raw`\F_p`}</M>, but also many more (infinitely more, see{' '}
        <Ref to="/ch03#n3.2.D">Exercise 3.2.D</Ref>). This makes this space much richer than simply{' '}
        <M>{String.raw`p`}</M> points. For example, a polynomial <M>{String.raw`f(x)`}</M> is not
        determined by its values at the <M>{String.raw`p`}</M> elements of{' '}
        <M>{String.raw`\F_p`}</M>, but it <em>is</em> determined by its values at the points of{' '}
        <M>{String.raw`\Spec \F_p[x]`}</M>. (As we have mentioned before, this is not true for all
        schemes.)
      </p>
      <p>
        You should think about this, even if you are a geometric person — this intuition will later
        turn up in geometric situations. Even if you think you are interested only in working over
        an algebraically closed field (such as <M>{String.raw`\C`}</M>), you will have
        non-algebraically closed fields (such as <M>{String.raw`\C(x)`}</M>) forced upon you.
      </p>

      <Exercise num="3.2.D">
        <p>
          If <M>{String.raw`k`}</M> is a field, show that <M>{String.raw`\Spec k[x]`}</M> has
          infinitely many points. (Hint: Euclid’s proof of the infinitude of primes of{' '}
          <M>{String.raw`\Z`}</M>.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Counting the points of the affine line over a finite field">
        <p>
          Over <M>{String.raw`\F_p`}</M> the closed points of the affine line are the monic
          irreducible polynomials, one for each Galois orbit in{' '}
          <M>{String.raw`\overline{\F}_p`}</M>. Only <M>{String.raw`p`}</M> of them have degree one;
          there are infinitely many of higher degree, and this widget counts them.
        </p>
        <IrreduciblesWidget />
      </Expand>

      <p>
        <RunIn>Example 7 (the complex affine plane):</RunIn>
        <M>{String.raw`\A^2_{\C} = \Spec \C[x, y]`}</M>. (As with Examples 1 and 2, our discussion
        will apply with <M>{String.raw`\C`}</M> replaced by <em>any</em> algebraically closed
        field.) Sadly, <M>{String.raw`\C[x, y]`}</M> is not a{' '}
        <C id="principal-ideal-domain">principal ideal domain</C>: <M>{String.raw`(x, y)`}</M> is not a principal
        ideal. We can quickly name <em>some</em> prime ideals. One is <M>{String.raw`(0)`}</M>,
        which has the same flavor as the <M>{String.raw`(0)`}</M> ideals in the previous examples.{' '}
        <M>{String.raw`(x - 2, y - 3)`}</M> is prime, and indeed maximal, because{' '}
        <M>{String.raw`\C[x, y]/(x - 2, y - 3) \cong \C`}</M>, where this isomorphism is via{' '}
        <M>{String.raw`f(x, y) \mapsto f(2, 3)`}</M>. More generally,{' '}
        <M>{String.raw`(x - a, y - b)`}</M> is prime for any{' '}
        <M>{String.raw`(a, b) \in \C^2`}</M>. Also, if <M>{String.raw`f(x, y)`}</M> is an
        irreducible polynomial (e.g., <M>{String.raw`y - x^2`}</M> or{' '}
        <M>{String.raw`y^2 - x^3`}</M>) then <M>{String.raw`(f(x, y))`}</M> is prime.
      </p>

      <Exercise num="3.2.E">
        <p>
          Show that we have identified all the prime ideals of <M>{String.raw`\C[x, y]`}</M>. Hint:
          Suppose <M>{String.raw`\fp`}</M> is a prime ideal that is not principal. Show you can find{' '}
          <M>{String.raw`f(x, y), g(x, y) \in \fp`}</M> with no common factor. By considering the
          Euclidean algorithm in the Euclidean domain <M>{String.raw`\C(x)[y]`}</M>, show that you
          can find a nonzero <M>{String.raw`h(x) \in (f(x, y), g(x, y)) \subset \fp`}</M>. Using
          primality, show that one of the linear factors of <M>{String.raw`h(x)`}</M>, say{' '}
          <M>{String.raw`(x - a)`}</M>, is in <M>{String.raw`\fp`}</M>. Similarly show there is some{' '}
          <M>{String.raw`(y - b) \in \fp`}</M>.
        </p>
      </Exercise>

      <Fig id="3.3" />

      <Expand kind="widget" title="The three sizes of point in the complex affine plane">
        <p>
          A prime of <M>{String.raw`\C[x,y]`}</M> is either a maximal ideal{' '}
          <M>{String.raw`(x-a, y-b)`}</M> (a traditional point), a principal prime{' '}
          <M>{String.raw`(f)`}</M> (a curve, carrying a point of its own that sits nowhere in
          particular on it), or <M>{String.raw`(0)`}</M> (the whole plane). Switch between them and
          see what gets drawn.
        </p>
        <PlanePointsWidget />
      </Expand>

      <p>
        We now attempt to draw a picture of <M>{String.raw`\A^2_{\C}`}</M> (see Figure 3.3). The
        maximal prime ideals of <M>{String.raw`\C[x, y]`}</M> correspond to the traditional points
        in <M>{String.raw`\C^2`}</M>: <M>{String.raw`[(x - a, y - b)]`}</M> corresponds to{' '}
        <M>{String.raw`(a, b) \in \C^2`}</M>. We now have to visualize the “bonus points”.{' '}
        <M>{String.raw`[(0)]`}</M> somehow lives behind all of the traditional points; it is
        somewhere on the plane, but nowhere in particular. So for example, it does not lie on the
        parabola <M>{String.raw`y = x^2`}</M>. The point <M>{String.raw`[(y - x^2)]`}</M> lies on
        the parabola <M>{String.raw`y = x^2`}</M>, but nowhere in particular on it. (Figure 3.3 is a
        bit misleading. For example, the point <M>{String.raw`[(0)]`}</M> isn’t in the fourth
        quadrant; it is somehow near every other point, which is why it is depicted as a somewhat
        diffuse large dot.) You can see from this picture that we already are implicitly thinking
        about “dimension”. The prime ideals <M>{String.raw`(x - a, y - b)`}</M> are somehow of
        dimension 0, the prime ideals <M>{String.raw`(f(x, y))`}</M> are of dimension 1, and{' '}
        <M>{String.raw`(0)`}</M> is of dimension 2. (All of our dimensions here are{' '}
        <em>complex</em> or <em>algebraic</em> dimensions. The complex plane{' '}
        <M>{String.raw`\C^2`}</M> has real dimension 4, but complex dimension 2. Complex dimensions
        are in general half of real dimensions.) We won’t define dimension precisely until Chapter
        11, but you should feel free to keep it in mind before then.
      </p>
      <p>
        Note too that maximal ideals correspond to the “smallest” points. Smaller ideals correspond
        to “bigger” points. “One prime ideal contains another” means that the points “have the
        opposite containment.” All of this will be made precise once we have a topology. This
        order-reversal is a little confusing, and will remain so even once we have made the notions
        precise.
      </p>
      <p>We now come to the obvious generalization of Example 7.</p>
      <p>
        <RunIn>Example 8 (complex affine</RunIn><M>{String.raw`n`}</M>
        <RunIn>-space — important!):</RunIn> Let{' '}
        <C id="affine-space"><M>{String.raw`\A^n_{\C} := \Spec \C[x_1, \ldots, x_n]`}</M></C>.
        (Important definition: More generally, <M>{String.raw`\A^n_A`}</M> is defined to be{' '}
        <M>{String.raw`\Spec A[x_1, \ldots, x_n]`}</M>, where <M>{String.raw`A`}</M> is an arbitrary
        ring. When the base ring is clear from context, the subscript <M>{String.raw`A`}</M> is
        often omitted. For pedants: the notation <M>{String.raw`\A^n_A`}</M> implicitly includes the
        data of the <M>{String.raw`n`}</M> “coordinate functions”{' '}
        <M>{String.raw`x_1, \ldots, x_n`}</M>.) For concreteness, let’s consider{' '}
        <M>{String.raw`n = 3`}</M>. We now have an interesting question in what at first appears to
        be pure algebra: What are the prime ideals of <M>{String.raw`\C[x, y, z]`}</M>?
      </p>
      <p>
        Analogously to before, <M>{String.raw`(x - a, y - b, z - c)`}</M> is a prime ideal. This is
        a maximal ideal, because its <C id="residue-field">residue ring</C> is a field (
        <M>{String.raw`\C`}</M>); we think of these as “0-dimensional points”. We will often write{' '}
        <M>{String.raw`(a, b, c)`}</M> for <M>{String.raw`[(x-a, y-b, z-c)]`}</M> because of our
        geometric interpretation of these ideals. There are no more maximal ideals, by{' '}
        <C id="nullstellensatz">Hilbert’s Weak Nullstellensatz</C>.
      </p>

      <Theorem num="3.2.4" title="Hilbert’s Weak Nullstellensatz">
        <p>
          <em>
            If <M>{String.raw`k`}</M> is an algebraically closed field, then the maximal ideals of{' '}
            <M>{String.raw`k[x_1, \ldots, x_n]`}</M> are precisely those ideals of the form{' '}
            <M>{String.raw`(x_1 - a_1, \ldots, x_n - a_n)`}</M>, where{' '}
            <M>{String.raw`a_i \in k`}</M>.
          </em>
        </p>
      </Theorem>

      <p>We may as well state a slightly stronger version now.</p>

      <Theorem num="3.2.5" title="Hilbert’s Nullstellensatz">
        <p>
          <em>
            If <M>{String.raw`k`}</M> is any field, every maximal ideal of{' '}
            <M>{String.raw`k[x_1, \ldots, x_n]`}</M> has residue field a finite extension of{' '}
            <M>{String.raw`k`}</M>. Translation: any{' '}
            <C id="field-extension">field extension</C> of <M>{String.raw`k`}</M> that is finitely
            generated as a ring is necessarily also finitely generated as a{' '}
            <C id="module">module</C> (i.e., is a finite extension of fields).
          </em>
        </p>
      </Theorem>

      <p>
        This statement is also often called <em>Zariski’s Lemma</em>.
      </p>

      <Exercise num="3.2.F">
        <p>
          Show that the Nullstellensatz <Ref to="/ch03#n3.2.5">3.2.5</Ref> implies the Weak
          Nullstellensatz <Ref to="/ch03#n3.2.4">3.2.4</Ref>.
        </p>
      </Exercise>

      <p>We will prove the Nullstellensatz in §7.4.3, and again in Exercise 11.2.B.</p>
      <p>The following fact is a useful accompaniment to the Nullstellensatz.</p>

      <Exercise num="3.2.G" title="not requiring the Nullstellensatz">
        <p>
          Any integral domain <M>{String.raw`A`}</M> which is a finite{' '}
          <C id="algebra-over-a-ring"><M>{String.raw`k`}</M>-algebra</C> (i.e., a{' '}
          <M>{String.raw`k`}</M>-algebra that is a finite-dimensional vector space over{' '}
          <M>{String.raw`k`}</M>) must be a field. Hint: for any nonzero{' '}
          <M>{String.raw`x \in A`}</M>, show <M>{String.raw`\times x: A \to A`}</M> is an
          isomorphism. (Thus, in combination the Nullstellensatz{' '}
          <Ref to="/ch03#n3.2.5">3.2.5</Ref>, we see that{' '}
          <em>
            prime ideals of <M>{String.raw`k[x_1, \ldots, x_n]`}</M> with finite residue ring are
            the same as maximal ideals of <M>{String.raw`k[x_1, \ldots, x_n]`}</M>.
          </em>{' '}
          This is worth remembering.)
        </p>
      </Exercise>

      <p>
        There are other prime ideals of <M>{String.raw`\C[x, y, z]`}</M> too. We have{' '}
        <M>{String.raw`(0)`}</M>, which corresponds to a “3-dimensional point”. We have{' '}
        <M>{String.raw`(f(x, y, z))`}</M>, where <M>{String.raw`f`}</M> is irreducible. To this we
        associate the “hypersurface” <M>{String.raw`f = 0`}</M>, so this is “2-dimensional” in
        nature. But we have not found them all! One clue: we have prime ideals of “dimension” 0, 2,
        and 3 — we are missing “dimension 1”. Here is one such prime ideal:{' '}
        <M>{String.raw`(x, y)`}</M>. We picture this as the locus where{' '}
        <M>{String.raw`x = y = 0`}</M>, which is the <M>{String.raw`z`}</M>-axis. This is a prime
        ideal, as the corresponding quotient <M>{String.raw`\C[x, y, z]/(x, y) \cong \C[z]`}</M> is
        an integral domain (and should be interpreted as the functions on the{' '}
        <M>{String.raw`z`}</M>-axis). There are lots of “1-dimensional prime ideals”, and it is not
        possible to classify them in a reasonable way. It will turn out that they correspond to
        things that we think of as irreducible curves. Thus remarkably the answer to the purely
        algebraic question (“what are the prime ideals of <M>{String.raw`\C[x, y, z]`}</M>”) is
        fundamentally geometric!
      </p>

      <Expand kind="widget" title="Primes of C[x,y,z], sorted by dimension">
        <p>
          Every prime of <M>{String.raw`\C[x,y,z]`}</M> has a geometric shadow, and the number of
          generators you need is a rough measure of how small the shadow is. Step through the
          dimensions.
        </p>
        <ThreeSpacePrimesWidget />
      </Expand>

      <p>
        The fact that the points of <M>{String.raw`\A^1_{\Q}`}</M> corresponding to maximal ideals
        of the ring <M>{String.raw`\Q[x]`}</M> (what we will soon call “closed points”, see
        Definition <Ref to="/ch03#n3.6.8">3.6.8</Ref>) can be interpreted as points of{' '}
        <M>{String.raw`\overline{\Q}`}</M> where Galois-conjugates are glued together (
        <Ref to="/ch03#n3.2.C">Exercise 3.2.C</Ref>) extends to <M>{String.raw`\A^n_{\Q}`}</M>. For
        example, in <M>{String.raw`\A^2_{\Q}`}</M>,{' '}
        <M>{String.raw`(\sqrt{2}, \sqrt{2})`}</M> is glued to{' '}
        <M>{String.raw`(-\sqrt{2}, -\sqrt{2})`}</M> but not to{' '}
        <M>{String.raw`(\sqrt{2}, -\sqrt{2})`}</M>. The following exercise will give you some idea of
        how this works.
      </p>

      <Exercise num="3.2.H">
        <p>
          Describe the maximal ideal of <M>{String.raw`\Q[x, y]`}</M> corresponding to{' '}
          <M>{String.raw`(\sqrt{2}, \sqrt{2})`}</M> and{' '}
          <M>{String.raw`(-\sqrt{2}, -\sqrt{2})`}</M>. Describe the maximal ideal of{' '}
          <M>{String.raw`\Q[x, y]`}</M> corresponding to{' '}
          <M>{String.raw`(\sqrt{2}, -\sqrt{2})`}</M> and{' '}
          <M>{String.raw`(-\sqrt{2}, \sqrt{2})`}</M>. What are the residue fields in each case?
        </p>
      </Exercise>

      <p>
        The description of “closed points” of <M>{String.raw`\A^2_{\Q}`}</M> (those points
        corresponding to maximal ideals of the ring <M>{String.raw`\Q[x, y]`}</M>) as Galois-orbits
        of points in <M>{String.raw`\overline{\Q}^2`}</M> can even be extended to other “nonclosed”
        points, as follows.
      </p>

      <Exercise num="3.2.I" title="unimportant and tricky but fun">
        <p>
          Consider the map of sets <M>{String.raw`\phi: \C^2 \to \A^2_{\Q}`}</M> defined as follows.{' '}
          <M>{String.raw`(z_1, z_2)`}</M> is sent to the prime ideal of{' '}
          <M>{String.raw`\Q[x, y]`}</M> consisting of polynomials vanishing at{' '}
          <M>{String.raw`(z_1, z_2)`}</M>.
        </p>
        <p>
          (a) What is the image of <M>{String.raw`(\pi, \pi^2)`}</M>?
        </p>
        <p>
          <Stars n={1} />
          (b) Show that <M>{String.raw`\phi`}</M> is surjective. (Warning: You will need some ideas
          we haven’t discussed in order to solve this. Once we define the Zariski topology on{' '}
          <M>{String.raw`\A^2_{\Q}`}</M>, you will be able to check that{' '}
          <M>{String.raw`\phi`}</M> is continuous, where we give <M>{String.raw`\C^2`}</M> the
          classical topology. This example generalizes. For example, you may later be able to
          generalize this to arbitrary dimension.)
        </p>
      </Exercise>

      <p id="n3.2.6">
        <RunIn>3.2.6. Quotients and localizations.</RunIn> Two natural ways of getting new rings
        from old — quotients and localizations — have interpretations in terms of spectra.
      </p>

      <p id="n3.2.7">
        <RunIn>3.2.7.</RunIn>
        <em>
          Quotients: <M>{String.raw`\Spec A/I`}</M> as a subset of <M>{String.raw`\Spec A`}</M>.
        </em>{' '}
        It is an important fact that the prime ideals of <M>{String.raw`A/I`}</M> are in bijection
        with the prime ideals of <M>{String.raw`A`}</M> containing <M>{String.raw`I`}</M>.
      </p>

      <Exercise num="3.2.J" title="essential algebra exercise, mandatory if you haven’t seen it before">
        <p>
          Suppose <M>{String.raw`A`}</M> is a ring, and <M>{String.raw`I`}</M> an{' '}
          <C id="ideal">ideal</C> of <M>{String.raw`A`}</M>. Let{' '}
          <M>{String.raw`\phi: A \to A/I`}</M>. Show that <M>{String.raw`\phi^{-1}`}</M> gives an
          inclusion-preserving bijection between prime ideals of <M>{String.raw`A/I`}</M> and prime
          ideals of <M>{String.raw`A`}</M> containing <M>{String.raw`I`}</M>. Thus we can picture{' '}
          <M>{String.raw`\Spec A/I`}</M> as a subset of <M>{String.raw`\Spec A`}</M>.
        </p>
      </Exercise>

      <p>
        As an important motivational special case, you now have a picture of{' '}
        <em>affine complex varieties</em>. Suppose <M>{String.raw`A`}</M> is a finitely generated{' '}
        <M>{String.raw`\C`}</M>-algebra, generated by <M>{String.raw`x_1, \ldots, x_n`}</M>, with
        relations{' '}
        <M>{String.raw`f_1(x_1, \ldots, x_n) = \cdots = f_r(x_1, \ldots, x_n) = 0`}</M>. Then this
        description in terms of generators and relations naturally gives us an interpretation of{' '}
        <M>{String.raw`\Spec A`}</M> as a subset of <M>{String.raw`\A^n_{\C}`}</M>, which we think
        of as “traditional points” (<M>{String.raw`n`}</M>-tuples of complex numbers) along with
        some “bonus” points we haven’t yet fully described. To see which of the traditional points
        are in <M>{String.raw`\Spec A`}</M>, we simply solve the equations{' '}
        <M>{String.raw`f_1 = \cdots = f_r = 0`}</M>. For example,{' '}
        <M>{String.raw`\Spec \C[x, y, z]/(x^2+y^2-z^2)`}</M> may be pictured as shown in Figure 3.4.
        (Admittedly this is just a “sketch of the <M>{String.raw`\R`}</M>-points”, but we will still
        find it helpful later.) This entire picture carries over (along with the Nullstellensatz)
        with <M>{String.raw`\C`}</M> replaced by any algebraically closed field. Indeed, the picture
        of Figure 3.4 can be said to depict{' '}
        <M>{String.raw`k[x, y, z]/(x^2 + y^2 - z^2)`}</M> for most algebraically closed fields{' '}
        <M>{String.raw`k`}</M> (although it is misleading in characteristic 2, because of the
        coincidence <M>{String.raw`x^2 + y^2 - z^2 = (x + y + z)^2`}</M>).
      </p>

      <Expand kind="widget" title="Cutting Spec A out of affine space">
        <p>
          Adding a relation to the ring throws away every point where that relation fails to vanish.
          Add and remove equations and watch the subset of the plane shrink.
        </p>
        <QuotientSubsetWidget />
      </Expand>

      <p id="n3.2.8">
        <RunIn>3.2.8.</RunIn>
        <em>
          Localizations: <M>{String.raw`\Spec S^{-1}A`}</M> as a subset of{' '}
          <M>{String.raw`\Spec A`}</M>.
        </em>{' '}
        The following exercise shows how prime ideals behave under localization.
      </p>

      <Fig id="3.4" />

      <Expand kind="widget" title="Slice the cone x² + y² = z²">
        <p>
          The picture in Figure 3.4 is a sketch of the real points of{' '}
          <M>{String.raw`\Spec \C[x,y,z]/(x^2+y^2-z^2)`}</M>. Slide the height{' '}
          <M>{String.raw`z`}</M> and watch the horizontal slice: a circle of radius{' '}
          <M>{String.raw`|z|`}</M>, degenerating to the single point at the cone’s vertex.
        </p>
        <ConeSliceWidget />
      </Expand>

      <Exercise num="3.2.K" title="essential algebra exercise, mandatory if you haven’t seen it before">
        <p>
          Suppose <M>{String.raw`S`}</M> is a{' '}
          <C id="multiplicative-set">multiplicative subset</C> of <M>{String.raw`A`}</M>. Describe
          an order-preserving bijection of the prime ideals of <M>{String.raw`S^{-1}A`}</M> with the
          prime ideals of <M>{String.raw`A`}</M> that <em>don’t meet</em> the multiplicative set{' '}
          <M>{String.raw`S`}</M>.
        </p>
      </Exercise>

      <p>
        Recall from §1.3.3 that there are two important flavors of localization. The first is{' '}
        <M>{String.raw`A_f = \{1, f, f^2, \ldots\}^{-1}A`}</M> where{' '}
        <M>{String.raw`f \in A`}</M>. A motivating example is <M>{String.raw`A = \C[x, y]`}</M>,{' '}
        <M>{String.raw`f = y - x^2`}</M>. The second is{' '}
        <M>{String.raw`A_{\fp} = (A - \fp)^{-1}A`}</M>, where <M>{String.raw`\fp`}</M> is a prime
        ideal. A motivating example is <M>{String.raw`A = \C[x, y]`}</M>,{' '}
        <M>{String.raw`S = A - (x, y)`}</M>.
      </p>
      <p>
        If <M>{String.raw`S = \{1, f, f^2, \ldots\}`}</M>, the prime ideals of{' '}
        <M>{String.raw`S^{-1}A`}</M> are just those prime ideals not containing{' '}
        <M>{String.raw`f`}</M> — the points where “<M>{String.raw`f`}</M> doesn’t vanish”. (In{' '}
        <Ref to="/ch03#s3.5">§3.5</Ref>, we will call this a{' '}
        <em>distinguished open set</em>, once we know what open sets are.) So to picture{' '}
        <M>{String.raw`\Spec \C[x, y]_{y-x^2}`}</M>, we picture the affine plane, and throw out
        those points on the parabola <M>{String.raw`y - x^2`}</M> — the points{' '}
        <M>{String.raw`(a, a^2)`}</M> for <M>{String.raw`a \in \C`}</M> (by which we mean{' '}
        <M>{String.raw`[(x - a, y - a^2)]`}</M>), as well as the “new kind of point”{' '}
        <M>{String.raw`[(y - x^2)]`}</M>.
      </p>
      <p>
        It can be initially confusing to think about localization in the case where zerodivisors are
        inverted, because localization <M>{String.raw`A \to S^{-1}A`}</M> is not injective (Exercise
        1.3.C). Geometric intuition can help. Consider the case{' '}
        <M>{String.raw`A = \C[x, y]/(xy)`}</M> and <M>{String.raw`f = x`}</M>. What is the
        localization <M>{String.raw`A_f`}</M>? The space{' '}
        <M>{String.raw`\Spec \C[x, y]/(xy)`}</M> “is” the union of the two axes in the plane.
        Localizing means throwing out the locus where <M>{String.raw`x`}</M> vanishes. So we are
        left with the <M>{String.raw`x`}</M>-axis, minus the origin, so we expect{' '}
        <M>{String.raw`\Spec \C[x]_x`}</M>. So there should be some natural isomorphism
      </p>
      <MD>{String.raw`(\C[x, y]/(xy))_x \xrightarrow{\ \sim\ } \C[x]_x.`}</MD>

      <Exercise num="3.2.L">
        <p>
          Show that these two rings are isomorphic. (You will see that <M>{String.raw`y`}</M> on the
          left goes to <M>{String.raw`0`}</M> on the right.)
        </p>
      </Exercise>

      <Expand kind="widget" title="What localisation does to a picture">
        <p>
          Inverting <M>{String.raw`f`}</M> deletes the locus where <M>{String.raw`f`}</M> vanishes;
          localising at a prime <M>{String.raw`\fp`}</M> instead keeps only what is visible along{' '}
          <M>{String.raw`\fp`}</M>. The same ring, two opposite surgeries.
        </p>
        <LocalizationWidget />
      </Expand>

      <p>
        If <M>{String.raw`S = A - \fp`}</M>, the prime ideals of <M>{String.raw`S^{-1}A`}</M> are
        just the prime ideals of <M>{String.raw`A`}</M> contained in <M>{String.raw`\fp`}</M>. In
        our example <M>{String.raw`A = \C[x, y]`}</M>, <M>{String.raw`\fp = (x, y)`}</M>, we keep
        all those points corresponding to “things through the origin”, i.e., the 0-dimensional point{' '}
        <M>{String.raw`(x, y)`}</M>, the 2-dimensional point <M>{String.raw`(0)`}</M>, and those
        1-dimensional points <M>{String.raw`(f(x, y))`}</M> where{' '}
        <M>{String.raw`f(0, 0) = 0`}</M>, i.e., those “irreducible curves through the origin”. You
        can think of this being a shred of the plane near the origin; anything not actually
        “visible” at the origin is discarded (see Figure 3.5).
      </p>

      <Fig id="3.5" />

      <Expand kind="widget" title="Keep only what is visible at the origin">
        <p>
          A curve survives the localisation <M>{String.raw`\C[x,y]_{(x,y)}`}</M> exactly when it
          passes through the origin. Move the curve and watch it drop out of the shred the moment it
          misses the origin.
        </p>
        <ShredWidget />
      </Expand>

      <p>
        Another example is when <M>{String.raw`A = k[x]`}</M>, and{' '}
        <M>{String.raw`\fp = (x)`}</M> (or more generally when <M>{String.raw`\fp`}</M> is any
        maximal ideal). Then <M>{String.raw`A_{\fp}`}</M> has only two prime ideals (
        <Ref to="/ch03#n3.2.A">Exercise 3.2.A(b)</Ref>). You should see this as the germ of a
        “smooth curve”, where one point is the “classical point”, and the other is the “generic
        point of the curve”. This is an example of a{' '}
        <C id="discrete-valuation-ring">discrete valuation ring</C>, and indeed all discrete valuation rings should be
        visualized in such a way. We will discuss discrete valuation rings in §12.5. By then we will
        have justified the use of the words “smooth” and “curve”. (Reality check: try to picture{' '}
        <M>{String.raw`\Spec`}</M> of <M>{String.raw`\Z`}</M> localized at{' '}
        <M>{String.raw`(2)`}</M> and at <M>{String.raw`(0)`}</M>. How do the two pictures differ?)
      </p>

      <p id="n3.2.9">
        <RunIn>3.2.9. Important fact: Maps of rings induce maps of spectra (as sets).</RunIn> We now
        make an observation that will later grow up to be the notion of{' '}
        <C id="morphism-of-schemes">morphisms of schemes</C>.
      </p>

      <Exercise num="3.2.M" title="important, easy">
        <p>
          If <M>{String.raw`\phi: B \to A`}</M> is a map of rings, and <M>{String.raw`\fp`}</M> is a
          prime ideal of <M>{String.raw`A`}</M>, show that <M>{String.raw`\phi^{-1}(\fp)`}</M> is a
          prime ideal of <M>{String.raw`B`}</M>.
        </p>
      </Exercise>

      <p>
        Hence a map of rings <M>{String.raw`\phi: B \to A`}</M> induces a map of sets{' '}
        <M>{String.raw`\Spec A \to \Spec B`}</M> “in the opposite direction”. This gives a
        contravariant <C id="functor">functor</C> from the <C id="category">category</C> of rings to
        the category of sets: the composition of two maps of rings induces the composition of the
        corresponding maps of spectra.
      </p>

      <Exercise num="3.2.N" title="easy, reality check">
        <p>Let <M>{String.raw`B`}</M> be a ring.</p>
        <p>
          (a) Suppose <M>{String.raw`I \subset B`}</M> is an ideal. Show that the map{' '}
          <M>{String.raw`\Spec B/I \to \Spec B`}</M> is the inclusion of{' '}
          <Ref to="/ch03#n3.2.7">§3.2.7</Ref>.
        </p>
        <p>
          (b) Suppose <M>{String.raw`S \subset B`}</M> is a multiplicative set. Show that the map{' '}
          <M>{String.raw`\Spec S^{-1}B \to \Spec B`}</M> is the inclusion of{' '}
          <Ref to="/ch03#n3.2.8">§3.2.8</Ref>.
        </p>
      </Exercise>

      <p id="n3.2.10">
        <RunIn>3.2.10.</RunIn><em>An explicit example.</em> In the case of “affine complex
        varieties” (or indeed affine varieties over any algebraically closed field), the translation
        between maps given by explicit formulas and maps of rings is quite direct. For example,
        consider a map from the parabola in <M>{String.raw`\C^2`}</M> (with coordinates{' '}
        <M>{String.raw`a`}</M> and <M>{String.raw`b`}</M>) given by{' '}
        <M>{String.raw`b = a^2`}</M>, to the “curve” in <M>{String.raw`\C^3`}</M> (with coordinates{' '}
        <M>{String.raw`x`}</M>, <M>{String.raw`y`}</M>, and <M>{String.raw`z`}</M>) cut out by the
        equations <M>{String.raw`y = x^2`}</M> and <M>{String.raw`z = y^2`}</M>. Suppose the map
        sends the point <M>{String.raw`(a, b) \in \C^2`}</M> to the point{' '}
        <M>{String.raw`(a, b, b^2) \in \C^3`}</M>.
      </p>
      <p>In our new language, we have a map</p>
      <MD>{String.raw`\Spec \C[a, b]/(b - a^2) \longrightarrow \Spec \C[x, y, z]/(y - x^2, z - y^2)`}</MD>
      <p>given by</p>
      <MD>{String.raw`\begin{array}{ccc}
\C[a, b]/(b - a^2) & \longleftarrow & \C[x, y, z]/(y - x^2, z - y^2) \\[4pt]
(a, b, b^2) & \mathrel{\longleftarrow\mkern-8mu\mid} & (x, y, z),
\end{array}`}</MD>
      <p>
        i.e., <M>{String.raw`x \mapsto a`}</M>, <M>{String.raw`y \mapsto b`}</M>, and{' '}
        <M>{String.raw`z \mapsto b^2`}</M>. If the idea is not yet clear, the following two
        exercises are very much worth doing — they can be very confusing the first time you see
        them, and very enlightening (and finally, trivial) when you finally figure them out.
      </p>

      <Fig id="3.6" />

      <Expand kind="widget" title="Fibers of the squaring map">
        <p>
          The ring map <M>{String.raw`\C[y] \to \C[x]`}</M>, <M>{String.raw`y \mapsto x^2`}</M>,
          runs backwards; the map of sets it induces runs forwards and sends{' '}
          <M>{String.raw`x`}</M> to <M>{String.raw`x^2`}</M>. Drag the target point along the{' '}
          <M>{String.raw`y`}</M>-line and watch its preimage: two points, except above{' '}
          <M>{String.raw`0`}</M>, where the two collide.
        </p>
        <SquaringFiberWidget />
      </Expand>

      <Exercise num="3.2.O" title="important, special case">
        <p>
          Consider the map of complex manifolds sending <M>{String.raw`\C \to \C`}</M> via{' '}
          <M>{String.raw`x \mapsto y = x^2`}</M>. We interpret the “source”{' '}
          <M>{String.raw`\C`}</M> as the “<M>{String.raw`x`}</M>-line”, and the “target”{' '}
          <M>{String.raw`\C`}</M> the “<M>{String.raw`y`}</M>-line”. You can picture it as the
          projection of the parabola <M>{String.raw`y = x^2`}</M> in the{' '}
          <M>{String.raw`xy`}</M>-plane to the <M>{String.raw`y`}</M>-axis (see Figure 3.6).
          Interpret the corresponding map of rings as given by{' '}
          <M>{String.raw`\C[y] \to \C[x]`}</M> by <M>{String.raw`y \mapsto x^2`}</M>. Verify that
          the preimage (the fiber) above the point <M>{String.raw`a \in \C`}</M> is the point(s){' '}
          <M>{String.raw`\pm\sqrt{a} \in \C`}</M>, using the definition given above. (A more
          sophisticated version of this example appears in Example 9.3.3. Warning: the roles of{' '}
          <M>{String.raw`x`}</M> and <M>{String.raw`y`}</M> are swapped there, in order to picture
          double covers in a certain way.)
        </p>
      </Exercise>

      <Exercise num="3.2.P" title="important, generalizing Example 3.2.10">
        <p>
          Suppose <M>{String.raw`k`}</M> is a field, and{' '}
          <M>{String.raw`f_1, \ldots, f_n \in k[x_1, \ldots, x_m]`}</M> are given. Let{' '}
          <M>{String.raw`\phi: k[y_1, \ldots, y_n] \to k[x_1, \ldots, x_m]`}</M> be the ring
          morphism defined by <M>{String.raw`y_i \mapsto f_i`}</M>.
        </p>
        <p>
          (a) Show that <M>{String.raw`\phi`}</M> induces a map of sets{' '}
          <M>{String.raw`\Spec k[x_1, \ldots, x_m]/I \to \Spec k[y_1, \ldots, y_n]/J`}</M> for any
          ideals <M>{String.raw`I \subset k[x_1, \ldots, x_m]`}</M> and{' '}
          <M>{String.raw`J \subset k[y_1, \ldots, y_n]`}</M> such that{' '}
          <M>{String.raw`\phi(J) \subset I`}</M>. (You may wish to consider the case{' '}
          <M>{String.raw`I = 0`}</M> and <M>{String.raw`J = 0`}</M> first. In fact, part (a) has
          nothing to do with <M>{String.raw`k`}</M>-algebras; you may wish to prove the statement
          when the rings <M>{String.raw`k[x_1, \ldots, x_m]`}</M> and{' '}
          <M>{String.raw`k[y_1, \ldots, y_n]`}</M> are replaced by general rings{' '}
          <M>{String.raw`A`}</M> and <M>{String.raw`B`}</M>.)
        </p>
        <p>
          (b) Show that the map of part (a) sends the point{' '}
          <M>{String.raw`(a_1, \ldots, a_m) \in k^m`}</M> (or more precisely,{' '}
          <M>{String.raw`[(x_1 - a_1, \ldots, x_m - a_m)] \in \Spec k[x_1, \ldots, x_m]`}</M>) to
        </p>
        <MD>{String.raw`(f_1(a_1, \ldots, a_m), \ldots, f_n(a_1, \ldots, a_m)) \in k^n.`}</MD>
      </Exercise>

      <Exercise num="3.2.Q" title="picturing 𝔸ⁿ over ℤ">
        <p>
          Consider the map of sets <M>{String.raw`\pi: \A^n_{\Z} \to \Spec \Z`}</M>, given by the
          ring map <M>{String.raw`\Z \to \Z[x_1, \ldots, x_n]`}</M>. If <M>{String.raw`p`}</M> is
          prime, describe a bijection between the fiber{' '}
          <M>{String.raw`\pi^{-1}([(p)])`}</M> and <M>{String.raw`\A^n_{\F_p}`}</M>. (You won’t need
          to describe either set! Which is good because you can’t.) This exercise may give you a
          sense of how to picture maps (see Figure 3.7), and in particular why you can think of{' '}
          <M>{String.raw`\A^n_{\Z}`}</M> as an “<M>{String.raw`\A^n`}</M>-bundle” over{' '}
          <M>{String.raw`\Spec \Z`}</M>. (Can you interpret the fiber over{' '}
          <M>{String.raw`[(0)]`}</M> as <M>{String.raw`\A^n_k`}</M> for some field{' '}
          <M>{String.raw`k`}</M>?)
        </p>
      </Exercise>

      <Fig id="3.7" />

      <Expand kind="widget" title="Affine space over the integers, fiber by fiber">
        <p>
          Sitting over each prime <M>{String.raw`[(p)]`}</M> of <M>{String.raw`\Spec \Z`}</M> is a
          copy of affine space over <M>{String.raw`\F_p`}</M>; over the generic point{' '}
          <M>{String.raw`[(0)]`}</M> sits affine space over <M>{String.raw`\Q`}</M>. Pick a fiber
          and a polynomial and watch the same equation change character from prime to prime.
        </p>
        <ArithmeticFamilyWidget />
      </Expand>

      <p id="n3.2.11">
        <RunIn>3.2.11. Functions are not determined by their values at points: the fault of
        nilpotents.</RunIn> We conclude this section by describing some strange behavior. We are
        developing machinery that will let us bring our geometric intuition to algebra. There is one
        serious serious point where your intuition will be false, so you should know now, and adjust
        your intuition appropriately. As noted by Mumford (<Cite k="Mu2" at="p. 12" />), “it is this
        aspect of schemes which was most scandalous when Grothendieck defined them.”
      </p>
      <p>
        Suppose we have a function (ring element) vanishing at all points. Then it is not necessarily
        the zero function! The translation of this question is: is the intersection of all prime
        ideals necessarily just <M>{String.raw`0`}</M>? The answer is no, as is shown by the example
        of the ring of dual numbers <M>{String.raw`k[\epsilon]/(\epsilon^2)`}</M>:{' '}
        <M>{String.raw`\epsilon \neq 0`}</M>, but <M>{String.raw`\epsilon^2 = 0`}</M>. (We saw this
        ring in <Ref to="/ch03#n3.2.A">Exercise 3.2.A(a)</Ref>.) Any function whose power is zero
        certainly lies in the intersection of all prime ideals.
      </p>

      <Exercise num="3.2.R">
        <p>
          Ring elements that have a power that is <M>{String.raw`0`}</M> are called{' '}
          <C id="nilpotent"><strong>nilpotents</strong></C>.
        </p>
        <p>
          (a) Show that if <M>{String.raw`I`}</M> is an ideal of nilpotents, then the inclusion{' '}
          <M>{String.raw`\Spec B/I \to \Spec B`}</M> of{' '}
          <Ref to="/ch03#n3.2.J">Exercise 3.2.J</Ref> is a bijection. Thus nilpotents don’t affect
          the underlying set. (We will soon see in <Ref to="/ch03#n3.4.5">§3.4.5</Ref> that they
          won’t affect the topology either — the difference will be in the structure sheaf.)
        </p>
        <p>
          (b) Show that the nilpotents of a ring <M>{String.raw`B`}</M> form an ideal. This ideal is
          called the <C id="nilradical"><strong>nilradical</strong></C>, and is denoted{' '}
          <M>{String.raw`\mathfrak{N} = \mathfrak{N}(B)`}</M>.
        </p>
      </Exercise>

      <p>
        Thus the nilradical is contained in the intersection of all the prime ideals. The converse is
        also true:
      </p>

      <Theorem num="3.2.12">
        <p>
          <em>
            The nilradical <M>{String.raw`\mathfrak{N}(A)`}</M> is the intersection of all the prime
            ideals of <M>{String.raw`A`}</M>. Geometrically: a function on{' '}
            <M>{String.raw`\Spec A`}</M> vanishes at every point if and only if it is nilpotent.
          </em>
        </p>
      </Theorem>

      <Exercise num="3.2.S">
        <p>
          If you don’t know this theorem, then look it up, or better yet, prove it yourself. (Hint:
          Use the fact that any proper ideal of <M>{String.raw`A`}</M> is contained in a maximal
          ideal, which requires <C id="zorns-lemma">Zorn’s Lemma</C>. Possible further hint: Suppose{' '}
          <M>{String.raw`x \notin \mathfrak{N}(A)`}</M>. We wish to show that there is a prime ideal
          not containing <M>{String.raw`x`}</M>. Show that <M>{String.raw`A_x`}</M> is not the{' '}
          <M>{String.raw`0`}</M>-ring, by showing that <M>{String.raw`1 \neq 0`}</M>.)
        </p>
      </Exercise>

      <p id="n3.2.13">
        <RunIn>3.2.13.</RunIn> In particular, although it is upsetting that functions are not
        determined by their values at points, we have precisely specified what the failure of this
        intuition is: two functions have the same values at points if and only if they differ by a
        nilpotent. You should think of this geometrically: a function vanishes at every point of the
        spectrum of a ring if and only if it has a power that is zero. And if there are no nonzero
        nilpotents — if <M>{String.raw`\mathfrak{N} = (0)`}</M> — then functions <em>are</em>{' '}
        determined by their values at points. If a ring has no nonzero nilpotents, we say that it is{' '}
        <C id="reduced-ring"><strong>reduced</strong></C>.
      </p>

      <Expand kind="widget" title="A nonzero function that vanishes everywhere">
        <p>
          In <M>{String.raw`k[x]/(x^n)`}</M> there is exactly one prime ideal, so “vanishing at every
          point” is a very weak condition: every multiple of <M>{String.raw`x`}</M> passes it, and
          none of them except <M>{String.raw`0`}</M> is the zero function. Raise{' '}
          <M>{String.raw`n`}</M> and see how much invisible material a single point can carry.
        </p>
        <NilpotentWidget />
      </Expand>

      <Exercise
        num="3.2.T"
        title="fun, unimportant: derivatives without deltas and epsilons (or at least without deltas)"
      >
        <p>
          Suppose we have a polynomial <M>{String.raw`f(x) \in k[x]`}</M>. Instead, we work in{' '}
          <M>{String.raw`k[x, \epsilon]/(\epsilon^2)`}</M>. What then is{' '}
          <M>{String.raw`f(x + \epsilon)`}</M>? (Do a couple of examples, then prove the pattern you
          observe.) This is a hint that nilpotents will be important in defining differential
          information (Chapter 21).
        </p>
      </Exercise>

      <Expand kind="widget" title="Expand f(x + ε) and watch the derivative fall out">
        <p>
          Because <M>{String.raw`\epsilon^2 = 0`}</M>, the binomial expansion of{' '}
          <M>{String.raw`f(x+\epsilon)`}</M> stops after two terms — and the second one is exactly{' '}
          <M>{String.raw`f'(x)\epsilon`}</M>. Change the polynomial and read off its derivative
          without a single limit.
        </p>
        <DualNumberDerivativeWidget />
      </Expand>
    </Section>
  )
}

/* ------------------------------------------------------------------ widgets */

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23]

function ValuesOnSpecZWidget() {
  const [n, setN] = useState(5)
  return (
    <WidgetFrame
      title="An integer as a function on Spec Z"
      onReset={() => setN(5)}
      caption={
        <>
          “<M>{String.raw`a`}</M> vanishes at <M>{String.raw`[\fp]`}</M>” means{' '}
          <M>{String.raw`a \in \fp`}</M> — for <M>{String.raw`\Spec \Z`}</M> that is just
          divisibility.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={n} onChange={setN} min={-40} max={120} />
      </Row>
      <table className="w-full text-[13px]">
        <tbody>
          <tr className="border-b border-stone-200 text-stone-500">
            <td className="py-1">point</td>
            {PRIMES.map((p) => (
              <td key={p} className="py-1 text-center">[({p})]</td>
            ))}
          </tr>
          <tr>
            <td className="py-1 text-stone-500">value</td>
            {PRIMES.map((p) => {
              const v = ((n % p) + p) % p
              return (
                <td
                  key={p}
                  className={`py-1 text-center font-mono ${
                    v === 0 ? 'font-semibold text-violet-700' : 'text-stone-800'
                  }`}
                >
                  {v}
                </td>
              )
            })}
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-[12.5px] text-stone-600">
        Zeros (in violet) sit exactly at the primes dividing {n}. The value at the generic point{' '}
        [(0)] is {n} itself.
      </p>
    </WidgetFrame>
  )
}

function AffineLineWidget() {
  const [a, setA] = useState(1)
  const [showGeneric, setShowGeneric] = useState(true)
  const f = (x: number) => x * x - 3 * x + 1
  return (
    <WidgetFrame
      title="𝔸¹_C = Spec C[x]"
      onReset={() => { setA(1); setShowGeneric(true) }}
      caption={
        <>
          The picture is one-real-dimensional on purpose: <M>{String.raw`\A^1_{\C}`}</M> is a{' '}
          <em>one</em>-dimensional space in the algebraic sense.
        </>
      }
    >
      <Row>
        <Slider
          label={<M>{String.raw`a`}</M>}
          value={a}
          onChange={setA}
          min={-2.5}
          max={2.5}
          step={0.1}
          format={(v) => v.toFixed(1)}
        />
        <Toggle label="show the generic point [(0)]" value={showGeneric} onChange={setShowGeneric} />
      </Row>
      <Row>
        <Readout label="point" value={`[(x − ${a.toFixed(1)})]`} />
        <Readout label="f = x² − 3x + 1 there" value={f(a).toFixed(2)} />
      </Row>
      <NumberLine
        points={[
          ...[-2, -1, 0, 1, 2].map((t) => ({ at: 0.1 + (t + 2.5) * 0.14, label: String(t) })),
          { at: 0.1 + (a + 2.5) * 0.14, label: `a = ${a.toFixed(1)}`, kind: 'closed' as const },
          ...(showGeneric ? [{ at: 0.93, label: '[(0)]', kind: 'generic' as const }] : []),
        ]}
        label="Spec C[x]"
        generic={showGeneric ? 'the generic point, nowhere in particular' : undefined}
      />
    </WidgetFrame>
  )
}

function SpecZFunctionWidget() {
  const [n, setN] = useState(100)
  const ord = (p: number) => {
    let k = 0
    let m = Math.abs(n)
    if (m === 0) return 99
    while (m % p === 0) { m /= p; k++ }
    return k
  }
  return (
    <WidgetFrame
      title="Order of vanishing on Spec Z"
      onReset={() => setN(100)}
      caption={<>Compare with the book: <M>{String.raw`100`}</M> has a double zero at <M>{String.raw`(2)`}</M> and no zero at <M>{String.raw`(3)`}</M>.</>}
    >
      <Row>
        <Stepper label="n" value={n} onChange={setN} min={1} max={400} />
        <Slider label="n" value={n} onChange={setN} min={1} max={400} />
      </Row>
      <NumberLine
        points={[
          ...PRIMES.map((p, i) => ({
            at: 0.06 + i * 0.1,
            label: ord(p) > 0 ? `(${p}) ×${ord(p)}` : `(${p})`,
            kind: (ord(p) > 0 ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed',
          })),
          { at: 0.96, label: '(0)', kind: 'generic' as const },
        ]}
        label={`the function ${n} on Spec Z`}
      />
      <p className="text-[12.5px] text-stone-600">
        Shaded points are the zeros of {n}; the multiplier is the order of vanishing, i.e. the
        exponent of that prime in {n}.
      </p>
    </WidgetFrame>
  )
}

function SmallSpectraWidget() {
  const [which, setWhich] = useState<'dual' | 'loc' | 'field' | 'zero'>('dual')
  const data = {
    dual: { ring: 'k[ε]/(ε²)', primes: ['(ε)'], note: 'One point — but ε ≠ 0 is a function vanishing at it.' },
    loc: { ring: 'k[x]_(x)', primes: ['(0)', '(x)'], note: 'Two points: a generic point and one closed point. The germ of a smooth curve.' },
    field: { ring: 'k', primes: ['(0)'], note: 'One point, and nothing else to say.' },
    zero: { ring: '0', primes: [], note: 'The zero ring has no prime ideals at all: Spec 0 = ∅.' },
  } as const
  const cur = data[which]
  return (
    <WidgetFrame title="Spec of a very small ring" onReset={() => setWhich('dual')}>
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'dual', label: 'k[ε]/(ε²)' },
            { value: 'loc', label: 'k[x]_(x)' },
            { value: 'field', label: 'k' },
            { value: 'zero', label: '0' },
          ]}
        />
      </Row>
      <Row>
        <Readout label="ring" value={cur.ring} />
        <Readout label="# points" value={cur.primes.length} />
      </Row>
      <NumberLine
        points={cur.primes.map((p, i) => ({
          at: 0.25 + i * 0.4,
          label: p,
          kind: (p === '(0)' ? 'generic' : which === 'dual' ? 'fuzzy' : 'closed') as
            | 'generic'
            | 'fuzzy'
            | 'closed',
        }))}
        label={`Spec ${cur.ring}`}
      />
      <p className="text-[12.5px] text-stone-600">{cur.note}</p>
    </WidgetFrame>
  )
}

function RealLineFoldWidget() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(1)
  const disc = a * a - 4 * b
  const irreducible = disc < 0
  const re = -a / 2
  const im = irreducible ? Math.sqrt(-disc) / 2 : 0
  const r1 = (-a + Math.sqrt(Math.max(disc, 0))) / 2
  const r2 = (-a - Math.sqrt(Math.max(disc, 0))) / 2
  return (
    <WidgetFrame
      title="Points of Spec R[x]"
      onReset={() => { setA(0); setB(1) }}
      caption={
        <>
          When <M>{String.raw`x^2+ax+b`}</M> is irreducible it is a single point of{' '}
          <M>{String.raw`\Spec \R[x]`}</M> whose residue field is{' '}
          <M>{String.raw`\C`}</M> — a glued conjugate pair.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={-4} max={4} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-4} max={4} step={0.1} format={(v) => v.toFixed(1)} />
      </Row>
      <Row>
        <Readout label="discriminant" value={disc.toFixed(2)} />
        <Readout label="prime" value={irreducible ? `(x² + ${a.toFixed(1)}x + ${b.toFixed(1)})` : 'reducible — two real points'} />
        <Readout label="residue field" value={irreducible ? 'C' : 'R'} />
      </Row>
      <Plot xDomain={[-4, 4]} yDomain={[-3, 3]} height={220}>
        <Axes grid xLabel="Re" yLabel="Im" />
        {irreducible ? (
          <>
            <Dot x={re} y={im} r={4.5} fill="#7c3aed" />
            <Dot x={re} y={-im} r={4.5} fill="#7c3aed" />
            <Seg from={[re, im]} to={[re, -im]} stroke="#7c3aed" dash="3 3" />
            <Note x={re + 0.2} y={im + 0.3}>glued: one point of Spec R[x]</Note>
          </>
        ) : (
          <>
            <Dot x={r1} y={0} r={4.5} fill="#0d9488" />
            <Dot x={r2} y={0} r={4.5} fill="#0d9488" />
            <Note x={-3.8} y={2.4}>two real points (x − a₁), (x − a₂)</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

function IrreduciblesWidget() {
  const [p, setP] = useState(3)
  const [dmax, setDmax] = useState(4)
  // number of monic irreducibles of degree d over F_p, by Möbius inversion
  const mobius = (n: number) => {
    let m = n
    let res = 1
    for (let q = 2; q * q <= m; q++) {
      if (m % q === 0) {
        m /= q
        if (m % q === 0) return 0
        res = -res
      }
    }
    if (m > 1) res = -res
    return res
  }
  const count = (d: number) => {
    let s = 0
    for (let e = 1; e <= d; e++) if (d % e === 0) s += mobius(d / e) * Math.pow(p, e)
    return Math.round(s / d)
  }
  const primesOnly = [2, 3, 5, 7, 11]
  return (
    <WidgetFrame
      title="Monic irreducibles over F_p"
      onReset={() => { setP(3); setDmax(4) }}
      caption={<>Degree-one points are the <M>{String.raw`p`}</M> “traditional” points; everything of higher degree is a Galois orbit of size that degree.</>}
    >
      <Row>
        <Choice
          value={String(p)}
          onChange={(v) => setP(Number(v))}
          label="p"
          options={primesOnly.map((q) => ({ value: String(q), label: String(q) }))}
        />
        <Slider label="max degree" value={dmax} onChange={setDmax} min={1} max={8} />
      </Row>
      <table className="w-full text-[13px]">
        <tbody>
          <tr className="border-b border-stone-200 text-stone-500">
            <td className="py-1">degree</td>
            {Array.from({ length: dmax }, (_, i) => i + 1).map((d) => (
              <td key={d} className="py-1 text-center">{d}</td>
            ))}
          </tr>
          <tr>
            <td className="py-1 text-stone-500"># points</td>
            {Array.from({ length: dmax }, (_, i) => i + 1).map((d) => (
              <td key={d} className="py-1 text-center font-mono">{count(d)}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Plus the generic point [(0)]. The total is already infinite, which is Exercise 3.2.D.
      </p>
    </WidgetFrame>
  )
}

function PlanePointsWidget() {
  const [kind, setKind] = useState<'pt' | 'curve' | 'gen'>('pt')
  const [a, setA] = useState(1)
  return (
    <WidgetFrame
      title="Points of 𝔸²_C"
      onReset={() => { setKind('pt'); setA(1) }}
      caption={<>Smaller ideal, bigger point: <M>{String.raw`(0) \subset (y-x^2) \subset (x-a, y-a^2)`}</M>.</>}
    >
      <Row>
        <Choice
          value={kind}
          onChange={setKind}
          options={[
            { value: 'pt', label: '(x−a, y−b)' },
            { value: 'curve', label: '(y − x²)' },
            { value: 'gen', label: '(0)' },
          ]}
        />
        {kind === 'pt' && (
          <Slider label="a" value={a} onChange={setA} min={-2} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        )}
      </Row>
      <Row>
        <Readout label="dimension" value={kind === 'pt' ? 0 : kind === 'curve' ? 1 : 2} />
        <Readout label="quotient" value={kind === 'pt' ? 'C' : kind === 'curve' ? 'C[x,y]/(y−x²)' : 'C[x,y]'} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.5, 4]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        {kind !== 'pt' && <Curve f={(x) => x * x} stroke={kind === 'curve' ? '#7c3aed' : '#d6d3d1'} />}
        {kind === 'pt' && (
          <>
            <Curve f={(x) => x * x} stroke="#d6d3d1" />
            <Dot x={a} y={a * a} r={4.5} fill="#7c3aed" label={`(${a.toFixed(1)}, ${(a * a).toFixed(1)})`} />
          </>
        )}
        {kind === 'curve' && <Note x={-2.4} y={3.4}>a point living on the whole parabola, nowhere in particular on it</Note>}
        {kind === 'gen' && (
          <>
            <Dot x={1.4} y={2.4} r={13} fill="#a78bfa66" />
            <Note x={-2.4} y={3.4}>the generic point: near everything, located nowhere</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

function ThreeSpacePrimesWidget() {
  const [dim, setDim] = useState(0)
  const rows = [
    { dim: 0, prime: '(x−a, y−b, z−c)', shadow: 'a single point of C³', quot: 'C' },
    { dim: 1, prime: '(x, y)', shadow: 'the z-axis (and other irreducible curves)', quot: 'C[z]' },
    { dim: 2, prime: '(f(x,y,z)), f irreducible', shadow: 'a hypersurface f = 0', quot: 'C[x,y,z]/(f)' },
    { dim: 3, prime: '(0)', shadow: 'all of C³', quot: 'C[x,y,z]' },
  ]
  const cur = rows[dim]
  return (
    <WidgetFrame title="Primes of C[x,y,z]" onReset={() => setDim(0)}>
      <Row>
        <Slider label="dimension" value={dim} onChange={setDim} min={0} max={3} />
      </Row>
      <Row>
        <Readout label="prime" value={cur.prime} />
        <Readout label="quotient" value={cur.quot} />
      </Row>
      <p className="text-[13px] text-stone-700">Geometric shadow: {cur.shadow}.</p>
      <p className="text-[12.5px] text-stone-500">
        The dimension-1 primes are the ones that cannot be classified; they are exactly the
        irreducible curves.
      </p>
    </WidgetFrame>
  )
}

function QuotientSubsetWidget() {
  const [eqs, setEqs] = useState<{ circle: boolean; line: boolean }>({ circle: false, line: false })
  const both = eqs.circle && eqs.line
  return (
    <WidgetFrame
      title="Spec C[x,y]/(relations) ⊂ 𝔸²_C"
      onReset={() => setEqs({ circle: false, line: false })}
      caption={<>Each relation you impose keeps only the primes that contain it — a smaller subset of <M>{String.raw`\Spec \C[x,y]`}</M>.</>}
    >
      <Row>
        <Toggle label="x² + y² − 1 = 0" value={eqs.circle} onChange={(v) => setEqs((e) => ({ ...e, circle: v }))} />
        <Toggle label="y − x = 0" value={eqs.line} onChange={(v) => setEqs((e) => ({ ...e, line: v }))} />
      </Row>
      <Row>
        <Readout
          label="ring"
          value={
            both
              ? 'C[x,y]/(x²+y²−1, y−x)'
              : eqs.circle
                ? 'C[x,y]/(x²+y²−1)'
                : eqs.line
                  ? 'C[x,y]/(y−x)'
                  : 'C[x,y]'
          }
        />
        <Readout label="picture" value={both ? '2 points' : eqs.circle ? 'a conic' : eqs.line ? 'a line' : 'the whole plane'} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        {!eqs.circle && !eqs.line && <Note x={-2} y={1.8}>every prime of C[x,y] survives</Note>}
        {eqs.circle && !both && <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed />}
        {eqs.line && !both && <Curve f={(x) => x} />}
        {both && (
          <>
            <Dot x={Math.SQRT1_2} y={Math.SQRT1_2} r={4} />
            <Dot x={-Math.SQRT1_2} y={-Math.SQRT1_2} r={4} />
            <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed stroke="#d6d3d1" />
            <Curve f={(x) => x} stroke="#d6d3d1" />
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

function ConeSliceWidget() {
  const [z, setZ] = useState(1.2)
  return (
    <WidgetFrame
      title="x² + y² = z²"
      onReset={() => setZ(1.2)}
      caption={<>At <M>{String.raw`z = 0`}</M> the slice collapses to the vertex; that single point is where the cone fails to be smooth.</>}
    >
      <Row>
        <Slider label={<M>{String.raw`z`}</M>} value={z} onChange={setZ} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="radius" value={Math.abs(z).toFixed(2)} />
      </Row>
      <div className="flex flex-wrap gap-2">
        <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} width={230} height={200}>
          <Axes xLabel="x" yLabel="y" />
          {Math.abs(z) > 0.02 ? (
            <ParamCurve
              x={(t) => Math.abs(z) * Math.cos(t)}
              y={(t) => Math.abs(z) * Math.sin(t)}
              t0={0}
              t1={2 * Math.PI}
              closed
            />
          ) : (
            <Dot x={0} y={0} r={4} />
          )}
          <Note x={-2} y={1.9}>slice at height z</Note>
        </Plot>
        <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} width={230} height={200}>
          <Axes xLabel="x" yLabel="z" />
          <Seg from={[-2, -2]} to={[2, 2]} stroke="#7c3aed" />
          <Seg from={[-2, 2]} to={[2, -2]} stroke="#7c3aed" />
          <Seg from={[-Math.abs(z), z]} to={[Math.abs(z), z]} stroke="#0d9488" width={2.5} />
          <Dot x={0} y={0} r={3.5} />
          <Note x={-2} y={1.9}>side view</Note>
        </Plot>
      </div>
    </WidgetFrame>
  )
}

function LocalizationWidget() {
  const [mode, setMode] = useState<'none' | 'f' | 'p'>('none')
  return (
    <WidgetFrame
      title="Inverting f, versus localising at (x, y)"
      onReset={() => setMode('none')}
      caption={<>Localisation never adds points: it always selects a subset of <M>{String.raw`\Spec A`}</M>.</>}
    >
      <Row>
        <Choice
          value={mode}
          onChange={setMode}
          options={[
            { value: 'none', label: 'C[x,y]' },
            { value: 'f', label: 'invert f = y − x²' },
            { value: 'p', label: 'localise at (x,y)' },
          ]}
        />
      </Row>
      <Row>
        <Readout
          label="kept"
          value={
            mode === 'none'
              ? 'all primes'
              : mode === 'f'
                ? 'primes not containing y − x²'
                : 'primes contained in (x, y)'
          }
        />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-1.5, 4]} height={230}>
        <Axes grid xLabel="x" yLabel="y" />
        <Curve f={(x) => x * x} stroke={mode === 'f' ? '#d6d3d1' : '#7c3aed'} dash={mode === 'f' ? '4 3' : undefined} />
        {mode === 'f' && <Note x={-2.4} y={3.4}>the parabola is deleted, generic point and all</Note>}
        {mode === 'p' && (
          <>
            <Dot x={0} y={0} r={16} fill="#a78bfa33" />
            <Dot x={0} y={0} r={4} />
            <Curve f={(x) => x} stroke="#0d9488" />
            <Curve f={(x) => x + 1.2} stroke="#d6d3d1" dash="4 3" />
            <Note x={-2.4} y={3.4}>only what passes through the origin survives</Note>
          </>
        )}
      </Plot>
    </WidgetFrame>
  )
}

function ShredWidget() {
  const [c, setC] = useState(0)
  const through = Math.abs(c) < 0.05
  return (
    <WidgetFrame
      title="A shred of 𝔸²_C at the origin"
      onReset={() => setC(0)}
      caption={<>The curve <M>{String.raw`y = x^2 + c`}</M> gives a prime contained in <M>{String.raw`(x,y)`}</M> exactly when <M>{String.raw`c = 0`}</M>.</>}
    >
      <Row>
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-1} max={1} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="in the shred?" value={through ? 'yes' : 'no'} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-1.4, 2.6]} height={220}>
        <Axes grid xLabel="x" yLabel="y" />
        <Dot x={0} y={0} r={20} fill="#a78bfa2b" />
        <Curve f={(x) => x * x + c} stroke={through ? '#7c3aed' : '#d6d3d1'} dash={through ? undefined : '4 3'} />
        <Dot x={0} y={0} r={3.6} />
        <Note x={-1.9} y={2.2}>{through ? 'passes through the origin — kept' : 'misses the origin — discarded'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

function SquaringFiberWidget() {
  const [y, setY] = useState(1.5)
  const roots = y > 0 ? [Math.sqrt(y), -Math.sqrt(y)] : y === 0 ? [0] : []
  return (
    <WidgetFrame
      title="C → C, x ↦ x²"
      onReset={() => setY(1.5)}
      caption={<>Over the real picture the fiber can look empty; over <M>{String.raw`\C`}</M> it never is, except that above <M>{String.raw`0`}</M> the two points coincide.</>}
    >
      <Row>
        <Slider label={<M>{String.raw`y`}</M>} value={y} onChange={setY} min={-1} max={4} step={0.05} format={(v) => v.toFixed(2)} />
        <Readout label="fiber (real)" value={roots.length ? roots.map((r) => r.toFixed(2)).join(', ') : 'no real points'} />
      </Row>
      <Plot xDomain={[-2.4, 2.4]} yDomain={[-1.2, 4.2]} height={240}>
        <Axes grid xLabel="x-line" yLabel="y-line" />
        <Curve f={(x) => x * x} />
        <Seg from={[-2.4, y]} to={[2.4, y]} stroke="#0d9488" dash="4 3" />
        {roots.map((r, i) => (
          <g key={i}>
            <Seg from={[r, y]} to={[r, 0]} stroke="#7c3aed" dash="2 3" />
            <Dot x={r} y={y} r={3.5} fill="#7c3aed" />
            <Dot x={r} y={0} r={4} fill="#7c3aed" />
          </g>
        ))}
        <Dot x={0} y={y} r={4} fill="#0d9488" />
      </Plot>
    </WidgetFrame>
  )
}

function ArithmeticFamilyWidget() {
  const [p, setP] = useState(5)
  const fibers = [2, 3, 5, 7, 11, 0]
  const solutions = (q: number) => {
    if (q === 0) return '— (over Q: no solutions to x² = 2 either)'
    const s: number[] = []
    for (let x = 0; x < q; x++) if ((x * x - 2) % q === 0) s.push(x)
    return s.length ? s.join(', ') : 'none'
  }
  return (
    <WidgetFrame
      title="𝔸¹_Z → Spec Z"
      onReset={() => setP(5)}
      caption={<>The equation <M>{String.raw`x^2 = 2`}</M> has no solution over <M>{String.raw`\Q`}</M>, two solutions mod 7, and one mod 2 — one family, many different fibers.</>}
    >
      <Row>
        <Choice
          value={String(p)}
          onChange={(v) => setP(Number(v))}
          label="fiber over"
          options={fibers.map((q) => ({ value: String(q), label: q === 0 ? '[(0)]' : `[(${q})]` }))}
        />
      </Row>
      <Row>
        <Readout label="fiber" value={p === 0 ? '𝔸¹_Q' : `𝔸¹_F${p}`} />
        <Readout label="solutions of x² = 2" value={solutions(p)} />
      </Row>
      <NumberLine
        points={[
          ...[2, 3, 5, 7, 11].map((q, i) => ({
            at: 0.08 + i * 0.16,
            label: `[(${q})]`,
            kind: (q === p ? 'fuzzy' : 'closed') as 'fuzzy' | 'closed',
          })),
          { at: 0.94, label: '[(0)]', kind: 'generic' as const },
        ]}
        label="Spec Z, with the chosen fiber highlighted"
      />
    </WidgetFrame>
  )
}

function NilpotentWidget() {
  const [n, setN] = useState(3)
  return (
    <WidgetFrame
      title="k[x]/(xⁿ)"
      onReset={() => setN(3)}
      caption={<>The nilradical is <M>{String.raw`(x)`}</M>; the ring is reduced only when <M>{String.raw`n = 1`}</M>.</>}
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={8} />
        <Readout label="# points of Spec" value={1} />
        <Readout label="dim_k of the ring" value={n} />
        <Readout label="reduced?" value={n === 1 ? 'yes' : 'no'} />
      </Row>
      <p className="text-[13px] text-stone-700">
        Functions vanishing at the unique point: {Array.from({ length: n - 1 }, (_, i) => `x${i ? `^${i + 1}` : ''}`).join(', ') || '(only 0)'}
        {n > 1 ? ' and their multiples — all nilpotent, none of them the zero function.' : '.'}
      </p>
      <NumberLine points={[{ at: 0.5, label: '(x)', kind: n > 1 ? 'fuzzy' : 'closed' }]} label={`Spec k[x]/(x^${n})`} />
    </WidgetFrame>
  )
}

function DualNumberDerivativeWidget() {
  const [c2, setC2] = useState(1)
  const [c1, setC1] = useState(0)
  const [c0, setC0] = useState(-3)
  const poly = `${c2}x² + ${c1}x + ${c0}`
  return (
    <WidgetFrame
      title="f(x + ε) in k[x, ε]/(ε²)"
      onReset={() => { setC2(1); setC1(0); setC0(-3) }}
      caption={<>Every term of degree <M>{String.raw`\ge 2`}</M> in <M>{String.raw`\epsilon`}</M> dies, leaving <M>{String.raw`f(x) + f'(x)\epsilon`}</M>.</>}
    >
      <Row>
        <Stepper label="x² coeff" value={c2} onChange={setC2} min={-5} max={5} />
        <Stepper label="x coeff" value={c1} onChange={setC1} min={-5} max={5} />
        <Stepper label="const" value={c0} onChange={setC0} min={-5} max={5} />
      </Row>
      <Row>
        <Readout label="f" value={poly} />
        <Readout label="f(x + ε)" value={`${poly} + (${2 * c2}x + ${c1})ε`} />
        <Readout label="f ′" value={`${2 * c2}x + ${c1}`} />
      </Row>
      <Plot xDomain={[-3, 3]} yDomain={[-6, 6]} height={200}>
        <Axes grid xLabel="x" />
        <Curve f={(x) => c2 * x * x + c1 * x + c0} stroke="#7c3aed" />
        <Curve f={(x) => 2 * c2 * x + c1} stroke="#0d9488" dash="4 3" />
        <Note x={-2.9} y={5}>violet: f — teal: the ε-coefficient, i.e. f ′</Note>
      </Plot>
    </WidgetFrame>
  )
}
