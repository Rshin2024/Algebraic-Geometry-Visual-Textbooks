import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Proposition, Proof,
  RunIn, Cite,
} from '@/ui'
import { AmpleNefConeWidget, KleimanPolynomialWidget } from './widgets'

export default function S2004() {
  return (
    <Section num="20.4" title="⋆⋆The Nakai-Moishezon and Kleiman criteria for ampleness">
      <p>
        Exercise 20.1.K stated that if <M>{String.raw`X`}</M> is projective{' '}
        <M>{String.raw`k`}</M>-variety, and <M>{String.raw`\sL`}</M> is an ample line bundle on{' '}
        <M>{String.raw`X`}</M>, then for any subvariety <M>{String.raw`Y`}</M> of{' '}
        <M>{String.raw`X`}</M> of dimension <M>{String.raw`n`}</M>,{' '}
        <M>{String.raw`(\sL^n \cdot Y) > 0`}</M>. The Nakai-Moishezon criterion states that this is a
        characterization:
      </p>

      <Theorem num="20.4.1" title="Nakai-Moishezon criterion for ampleness">
        <p>
          &mdash; If <M>{String.raw`\sL`}</M> is an invertible sheaf on a projective{' '}
          <M>{String.raw`k`}</M>-scheme <M>{String.raw`X`}</M>, and for every subvariety{' '}
          <M>{String.raw`Y`}</M> of <M>{String.raw`X`}</M> of dimension <M>{String.raw`n`}</M>,{' '}
          <M>{String.raw`(\sL^n \cdot Y) > 0`}</M>, then <M>{String.raw`\sL`}</M> is ample.
        </p>
      </Theorem>

      <p>
        <RunIn>20.4.2. Remarks.</RunIn> We note that <M>{String.raw`X`}</M> need only be proper for
        this result to hold (<Cite k="Kl1" at="Thm. III.1.1" />).
      </p>

      <p>
        Before proving the Nakai-Moishezon criterion, we point out some consequences related to our
        discussion of numerical equivalence in &sect;18.4.9. By Proposition 20.1.4,{' '}
        <M>{String.raw`(\sL^n \cdot Y)`}</M> depends only on the numerical equivalence class of{' '}
        <M>{String.raw`\sL`}</M>, so ampleness is a numerical property. As a result, the notion of
        ampleness makes sense on <M>{String.raw`N^1_{\Q}(X)`}</M>. As the tensor product of two ample
        invertible sheaves is ample (Exercise 16.6.H), the ample{' '}
        <M>{String.raw`\Q`}</M>-line bundles in <M>{String.raw`N^1_{\Q}(X)`}</M> form a cone, called
        the <strong>ample cone</strong> of <M>{String.raw`X`}</M>.
      </p>

      <Proposition num="20.4.3">
        <p>
          &mdash; If <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-scheme, the ample
          cone is open.
        </p>
      </Proposition>

      <p>
        <RunIn>20.4.4.</RunIn> In the rest of this section, we often use additive notation for the
        tensor product of invertible sheaves, as described in Remark 20.1.8. This is because we want
        to deal with intersections on the <M>{String.raw`\Q`}</M>-vector space{' '}
        <M>{String.raw`N^1_{\Q}(X)`}</M>. For example by{' '}
        <M>{String.raw`((a\sL_1 + b\sL_1') \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</M> (where{' '}
        <M>{String.raw`a, b \in \Q`}</M>), we mean{' '}
        <M>{String.raw`a(\sL_1 \cdot \sL_2 \cdots \sL_n \cdot \sF) + b(\sL_1' \cdot \sL_2 \cdots \sL_n \cdot \sF)`}</M>.
      </p>

      <Proof>
        <p>
          Suppose <M>{String.raw`\mathscr{A}`}</M> is an ample invertible sheaf on{' '}
          <M>{String.raw`X`}</M>. We will describe a small open neighborhood of{' '}
          <M>{String.raw`[\mathscr{A}]`}</M> in <M>{String.raw`N^1_{\Q}(X)`}</M> consisting of ample{' '}
          <M>{String.raw`\Q`}</M>-line bundles. Choose invertible sheaves{' '}
          <M>{String.raw`\sL_1`}</M>, ..., <M>{String.raw`\sL_n`}</M> on <M>{String.raw`X`}</M> whose
          classes form a basis of <M>{String.raw`N^1_{\Q}(X)`}</M>. By Exercise 16.6.E, there is some{' '}
          <M>{String.raw`m`}</M> such that{' '}
          <M>{String.raw`\mathscr{A}^{\otimes m} \otimes \sL_i`}</M> and{' '}
          <M>{String.raw`\mathscr{A}^{\otimes m} \otimes \sL_i^\vee`}</M> are both very ample for all{' '}
          <M>{String.raw`n`}</M>. Thus (in the additive notation of &sect;&nbsp;20.4.4),{' '}
          <M>{String.raw`\mathscr{A} + \tfrac{1}{m}\sL_i`}</M> and{' '}
          <M>{String.raw`\mathscr{A} - \tfrac{1}{m}\sL_i`}</M> are both ample. As the ample{' '}
          <M>{String.raw`\Q`}</M>-line bundles form a cone, it follows that{' '}
          <M>{String.raw`\mathscr{A} + \epsilon_1 \sL_1 + \cdots + \epsilon_n \sL_n`}</M> is ample
          for <M>{String.raw`\sum_i |\epsilon_i| \leq 1/m`}</M>.
        </p>
      </Proof>

      <p>
        <RunIn>20.4.5. Proof of the Nakai-Moishezon criterion, Theorem 20.4.1.</RunIn> We prove the
        Nakai-Moishezon criterion in several steps.
      </p>

      <Exercise num="20.4.A" title="unimportant">
        <p>
          Prove the case where <M>{String.raw`\dim X = 0`}</M>.
        </p>
      </Exercise>

      <p>
        <em>Step 1: initial reductions.</em> Suppose <M>{String.raw`\sL`}</M> satisfies the
        hypotheses of the Theorem; we wish to show that <M>{String.raw`\sL`}</M> is ample. By
        Exercises 18.7.A and 18.7.B, we may assume that <M>{String.raw`X`}</M> is integral. Moreover,
        we can work by induction on dimension, so we can assume that <M>{String.raw`\sL`}</M> is
        ample on any closed subvariety. The base case is dimension <M>{String.raw`1`}</M>, which was
        done in Exercise 19.2.E.
      </p>

      <p>
        <em>
          Step 2: sufficiently high powers of <M>{String.raw`\sL`}</M> have sections.
        </em>{' '}
        We show that <M>{String.raw`H^0(X, \sL^{\otimes m}) \neq 0`}</M> for{' '}
        <M>{String.raw`m \gg 0`}</M>.
      </p>

      <p>
        Our plan is as follows. By Asymptotic Riemann-Roch (Exercise 20.1.I),{' '}
        <M>{String.raw`\chi(X, \sL^{\otimes m}) = m^n(\sL^n)/n! + \cdots`}</M> grows (as a function
        of <M>{String.raw`m`}</M>) without bound. A plausible means of attack is to show that{' '}
        <M>{String.raw`h^i(X, \sL^{\otimes m}) = 0`}</M> for <M>{String.raw`i > 0`}</M> and{' '}
        <M>{String.raw`m \gg 0`}</M>. We won&rsquo;t do that, but will do something similar.
      </p>

      <p>
        By Exercise 16.6.C, <M>{String.raw`\sL`}</M> is the difference of two very ample line
        bundles, say <M>{String.raw`\sL \iso \mathscr{A} \otimes \mathscr{B}^{-1}`}</M> with{' '}
        <M>{String.raw`\mathscr{A} = \sO(A)`}</M> and{' '}
        <M>{String.raw`\mathscr{B} = \sO(B)`}</M>. From{' '}
        <M>{String.raw`0 \to \sO(-A) \to \sO \to \sO_A \to 0`}</M> we have
      </p>

      <EqTag tag="20.4.5.1">{String.raw`0 \to \sL^{\otimes m}(-B) \to \sL^{\otimes (m+1)} \to \sL^{\otimes (m+1)}|_A \to 0.`}</EqTag>

      <p>
        From <M>{String.raw`0 \to \sO(-B) \to \sO \to \sO_B \to 0`}</M>, we have
      </p>

      <EqTag tag="20.4.5.2">{String.raw`0 \to \sL^{\otimes m}(-B) \to \sL^{\otimes m} \to \sL^{\otimes m}|_B \to 0.`}</EqTag>

      <p>
        Choose <M>{String.raw`m`}</M> large enough so that both{' '}
        <M>{String.raw`\sL^{\otimes (m+1)}|_A`}</M> and <M>{String.raw`\sL^{\otimes m}|_B`}</M> have
        vanishing higher cohomology (i.e., <M>{String.raw`h^{>0} = 0`}</M> for both; use the
        inductive hypothesis that <M>{String.raw`\sL`}</M> is ample on all proper closed
        subvarieties, and <C id="serre-vanishing">Serre vanishing</C>, Theorem 18.1.4(ii)). This
        implies that for <M>{String.raw`i \geq 2`}</M>,
      </p>

      <MD>{String.raw`\begin{aligned}
H^i(X, \sL^{\otimes m}) &\iso H^i(X, \sL^{\otimes m}(-B)) &&\text{(long exact sequence for (20.4.5.2))} \\
 &\iso H^i(X, \sL^{\otimes m+1}) &&\text{(long exact sequence for (20.4.5.1))}
\end{aligned}`}</MD>

      <p>so the higher cohomology stabilizes (is constant) for large <M>{String.raw`m`}</M>. From</p>

      <MD>{String.raw`\chi(X, \sL^{\otimes m}) = h^0(X, \sL^{\otimes m}) - h^1(X, \sL^{\otimes m}) + \text{constant},`}</MD>

      <p>
        <M>{String.raw`H^0(\sL^{\otimes m}) \neq 0`}</M> for <M>{String.raw`m \gg 0`}</M>, completing
        Step 2.
      </p>

      <p>
        So by replacing <M>{String.raw`\sL`}</M> by a suitably large multiple (ampleness is
        independent of taking tensor powers, Theorem 16.6.2), we may assume{' '}
        <M>{String.raw`\sL`}</M> has a section <M>{String.raw`D`}</M>. We now use{' '}
        <M>{String.raw`D`}</M> as a crutch.
      </p>

      <p>
        <em>
          Step 3: <M>{String.raw`\sL^{\otimes m}`}</M> is{' '}
          <C id="globally-generated">globally generated</C> for <M>{String.raw`m \gg 0`}</M>.
        </em>
      </p>

      <p>
        As <M>{String.raw`D`}</M> is effective, <M>{String.raw`\sL^{\otimes m}`}</M> is globally
        generated on the complement of <M>{String.raw`D`}</M>: we have a section nonvanishing on that
        big open set. Thus any <C id="base-locus">base locus</C> must be contained in{' '}
        <M>{String.raw`D`}</M>. Consider the short exact sequence
      </p>

      <EqTag tag="20.4.5.3">{String.raw`0 \to \sL^{\otimes (m-1)} \to \sL^{\otimes m} \to \sL^{\otimes m}|_D \to 0`}</EqTag>

      <p>
        Now <M>{String.raw`\sL|_D`}</M> is ample by our inductive hypothesis. Choose{' '}
        <M>{String.raw`m`}</M> so large that{' '}
        <M>{String.raw`H^1(X, \sL^{\otimes m}|_D) = 0`}</M> (Serre vanishing, Theorem 18.1.4(ii)).
        From the exact sequence associated to (20.4.5.3),
      </p>

      <MD>{String.raw`\varphi_m : H^1(X, \sL^{\otimes (m-1)}) \to H^1(X, \sL^{\otimes m})`}</MD>

      <p>
        is surjective for <M>{String.raw`m \gg 0`}</M>. Using the fact that the{' '}
        <M>{String.raw`H^1(X, \sL^{\otimes m})`}</M> are finite-dimensional vector spaces, as{' '}
        <M>{String.raw`m`}</M> grows, <M>{String.raw`H^1(X, \sL^{\otimes m})`}</M> must eventually
        stabilize, so the <M>{String.raw`\varphi_m`}</M> are isomorphisms for{' '}
        <M>{String.raw`m \gg 0`}</M>.
      </p>

      <p>
        Thus for large <M>{String.raw`m`}</M>, from the long exact sequence in cohomology for
        (20.4.5.3), <M>{String.raw`H^0(X, \sL^{\otimes m}) \to H^0(X, \sL^{\otimes m}|_D)`}</M> is
        surjective for <M>{String.raw`m \gg 0`}</M>. But{' '}
        <M>{String.raw`H^0(X, \sL^{\otimes m}|_D)`}</M> has no{' '}
        <C id="base-point">base points</C> by our inductive hypothesis (applied to{' '}
        <M>{String.raw`D`}</M>), i.e., for any point <M>{String.raw`p`}</M> of{' '}
        <M>{String.raw`D`}</M> there is a section of <M>{String.raw`\sL^{\otimes m}|_D`}</M> not
        vanishing at <M>{String.raw`p`}</M>, so <M>{String.raw`H^0(X, \sL^{\otimes m})`}</M> has no
        base points on <M>{String.raw`D`}</M> either, completing Step 3.
      </p>

      <p>
        <em>Step 4.</em> Thus <M>{String.raw`\sL`}</M> is a{' '}
        <C id="base-point-free">base-point-free</C> line bundle with positive degree on each curve
        (by hypothesis of Theorem 20.4.1), so by Exercise 18.4.L we are done.
      </p>

      <p className="text-right text-stone-400" aria-label="end of proof">□</p>

      <p>
        The following result is the key to proving Kleiman&rsquo;s numerical criterion of ampleness,
        Theorem 20.4.7.
      </p>

      <Theorem num="20.4.6" title="Kleiman’s Theorem">
        <p>
          &mdash; Suppose <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-scheme. If{' '}
          <M>{String.raw`\sL`}</M> is a nef invertible sheaf on <M>{String.raw`X`}</M>, then{' '}
          <M>{String.raw`(\sL^k \cdot V) \geq 0`}</M> for every irreducible subvariety{' '}
          <M>{String.raw`V \subset X`}</M> of dimension <M>{String.raw`k`}</M>.
        </p>
      </Theorem>

      <p>
        As usual, this extends to the proper case, see <Cite k="Kl1" at="Thm. IV.2.1" />. And as
        usual, we postpone the proof until after we appreciate the consequences.
      </p>

      <Exercise num="20.4.B">
        <p>
          (a) (<em>limit of amples is nef</em>) If <M>{String.raw`\sL`}</M> and{' '}
          <M>{String.raw`\sH`}</M> are any two invertible sheaves such that{' '}
          <M>{String.raw`\sL + \epsilon \sH`}</M> is ample for all sufficiently small{' '}
          <M>{String.raw`\epsilon > 0`}</M>, show that <M>{String.raw`\sL`}</M> is nef. (Hint:{' '}
          <M>{String.raw`\lim_{\epsilon \to 0}`}</M>. This doesn&rsquo;t require Kleiman&rsquo;s
          Theorem.)
        </p>
        <p>
          (b) (<em>nef + ample = ample</em>) Suppose <M>{String.raw`X`}</M> is a projective{' '}
          <M>{String.raw`k`}</M>-scheme, <M>{String.raw`\sH`}</M> is ample, and{' '}
          <M>{String.raw`\sL`}</M> is nef. Show that <M>{String.raw`\sL + \epsilon \sH`}</M> is ample
          for all <M>{String.raw`\epsilon \in \Q_{\geq 0}`}</M>. (Hint: use the Nakai-Moishezon
          criterion: <M>{String.raw`((\sL + \epsilon \sH)^k \cdot V) > 0`}</M>. This may help you
          appreciate the additive notation.)
        </p>
      </Exercise>

      <Theorem num="20.4.7" title="Kleiman’s numerical criterion for ampleness">
        <p>
          &mdash; Suppose <M>{String.raw`X`}</M> is a projective <M>{String.raw`k`}</M>-scheme.
        </p>
        <p>(a) The nef cone is the <C id="closure">closure</C> of the ample cone.</p>
        <p>(b) The ample cone is the interior of the nef cone.</p>
      </Theorem>

      <p>
        Side remark: of course (a) is false if &ldquo;projective&rdquo; is relaxed to
        &ldquo;proper&rdquo; (as the ample cone of a proper nonprojective variety is empty, but{' '}
        <M>{String.raw`0`}</M> is nef so the nef cone is nonempty). However, part (b) is true if{' '}
        <M>{String.raw`X`}</M> is proper and factorial (see <Cite k="Kl1" at="Thm. IV.2.2" /> for a
        proof and a more general statement). Hence if <M>{String.raw`X`}</M> is smooth, proper, and
        nonprojective, then the interior of the nef cone is empty.
      </p>

      <Exercise num="20.4.C">
        <p>
          See <Cite k="Kl1" at="p. 326, Ex. 2" /> for Mumford&rsquo;s example of a non-ample line
          bundle on a smooth projective surface that meets every curve positively. Doesn&rsquo;t this
          contradict Theorem 20.4.7?
        </p>
      </Exercise>

      <Proof>
        <p>
          (a) Ample invertible sheaves are nef (Exercise 18.4.V(e)), and the nef cone is closed
          (Exercise 18.4.W), so the closure of the ample cone is contained in the cone. Conversely,
          each nef element of <M>{String.raw`N^1_{\Q}(X)`}</M> is the limit of ample classes by
          Exercise 20.4.B(a), so the nef cone is contained in the closure of the ample cone.
        </p>
        <p>
          (b) As the ample cone is open (Proposition 20.4.3), the ample cone is contained in the
          interior of the nef cone. Conversely, suppose <M>{String.raw`\sL`}</M> is in the interior
          of the nef cone, and <M>{String.raw`\sH`}</M> is any ample class. Then{' '}
          <M>{String.raw`\sL - \epsilon \sH`}</M> is nef for all small enough positive{' '}
          <M>{String.raw`\epsilon`}</M>. Then by Exercise 20.4.B(b),{' '}
          <M>{String.raw`\sL = (\sL - \epsilon \sH) + \epsilon \sH`}</M> is ample.
        </p>
      </Proof>

      <Expand kind="widget" title="Push a class around the two cones">
        <p>
          Theorem 20.4.7 is the statement that &ldquo;nef&rdquo; and &ldquo;ample&rdquo; are the same
          notion up to taking closures and interiors, so that the nef cone is exactly the shape you
          would draw if you tried to draw the ample cone and accidentally included its boundary.
          Exercise 20.4.B is the pair of <M>{String.raw`\epsilon`}</M>-arguments that make this
          precise, and the widget lets you run both of them.
        </p>
        <AmpleNefConeWidget />
      </Expand>

      <p>Suitably motivated, we prove Kleiman&rsquo;s Theorem 20.4.6.</p>

      <Proof>
        <p>
          We may immediately reduce to the case where <M>{String.raw`X`}</M> is irreducible and
          reduced. We work by induction on <M>{String.raw`n := \dim X`}</M>. The base case{' '}
          <M>{String.raw`n = 1`}</M> is obvious. So we assume that{' '}
          <M>{String.raw`(\sL^{\dim V} \cdot V) \geq 0`}</M> for all irreducible{' '}
          <M>{String.raw`V`}</M> not equal to <M>{String.raw`X`}</M>. We need only show that{' '}
          <M>{String.raw`(\sL^n \cdot X) \geq 0`}</M>.
        </p>

        <p>
          Fix some very ample invertible sheaf <M>{String.raw`\sH`}</M> on <M>{String.raw`X`}</M>.
        </p>

        <Exercise num="20.4.D">
          <p>
            Show that <M>{String.raw`(\sL^k \cdot \sH^{n-k} \cdot X) \geq 0`}</M> for all{' '}
            <M>{String.raw`k < n`}</M>. (Hint: use the inductive hypothesis).
          </p>
        </Exercise>

        <p>
          Consider <M>{String.raw`P(t) := ((\sL + t\sH)^n \cdot X) \in \Q[t]`}</M>. We wish to show
          that <M>{String.raw`P(0) \geq 0`}</M>. Assume otherwise that{' '}
          <M>{String.raw`P(0) < 0`}</M>. Now for <M>{String.raw`t \gg 0`}</M>,{' '}
          <M>{String.raw`\sL + t\sH`}</M> is ample, so <M>{String.raw`P(t)`}</M> is positive for large{' '}
          <M>{String.raw`t`}</M>. Thus <M>{String.raw`P(t)`}</M> has positive real roots. Let{' '}
          <M>{String.raw`t_0`}</M> be the largest positive real root of <M>{String.raw`t`}</M>. (In
          fact there is only one positive root, as Exercise 20.4.D shows that all the nonconstant
          coefficients of <M>{String.raw`P(t)`}</M> are nonnegative.
        </p>

        <Exercise num="20.4.E">
          <p>
            Show that for (rational) <M>{String.raw`t > t_0`}</M>,{' '}
            <M>{String.raw`\sL + t\sH`}</M> is ample. Hint: use the Nakai-Moishezon criterion
            (Theorem 20.4.1); if <M>{String.raw`V \neq X`}</M> is an irreducible subvariety, show
            that <M>{String.raw`((\sL + t\sH)^{\dim V} \cdot V) > 0`}</M> by expanding{' '}
            <M>{String.raw`(\sL + t\sH)^{\dim V}`}</M>.
          </p>
        </Exercise>

        <p>
          Let <M>{String.raw`Q(t) := (\sL \cdot (\sL + t\sH)^{n-1} \cdot X)`}</M> and{' '}
          <M>{String.raw`R(t) := (t\sH \cdot (\sL + t\sH)^{n-1} \cdot X)`}</M>, so{' '}
          <M>{String.raw`P(t) = Q(t) + R(t)`}</M>.
        </p>

        <Exercise num="20.4.F">
          <p>
            Show that <M>{String.raw`Q(t) \geq 0`}</M> for all rational{' '}
            <M>{String.raw`t > t_0`}</M>. Hint (which you will have to make sense of):{' '}
            <M>{String.raw`(\sL + t\sH)`}</M> is ample by Exercise 20.4.E, so for{' '}
            <M>{String.raw`N`}</M> sufficiently large, <M>{String.raw`N(\sL + t\sH)`}</M> is very
            ample. Use the idea of the proof of Proposition 20.1.4 to intersect{' '}
            <M>{String.raw`X`}</M> with <M>{String.raw`n - 1`}</M> divisors in the class of{' '}
            <M>{String.raw`N(\sL + t\sH)`}</M> so that &ldquo;
            <M>{String.raw`((N(\sL + t\sH))^{n-1} \cdot X)`}</M> is an effective curve{' '}
            <M>{String.raw`C`}</M>&rdquo;. Then <M>{String.raw`(\sL \cdot C) \geq 0`}</M> as{' '}
            <M>{String.raw`\sL`}</M> is nef.
          </p>
        </Exercise>

        <p>
          Thus <M>{String.raw`Q(t_0) \geq 0`}</M>.
        </p>

        <Exercise num="20.4.G">
          <p>
            Show that <M>{String.raw`R(t_0) > 0`}</M>. (Hint: Exercise 20.4.D.)
          </p>
        </Exercise>

        <p>
          Thus <M>{String.raw`P(t_0) > 0`}</M> as desired.
        </p>
      </Proof>

      <Expand kind="widget" title="Assume the theorem is false and watch the polynomial disagree">
        <p>
          The proof is a proof by contradiction with an unusually mechanical engine: assume{' '}
          <M>{String.raw`(\sL^n \cdot X) < 0`}</M>, form the polynomial{' '}
          <M>{String.raw`P(t) = ((\sL + t\sH)^n \cdot X)`}</M>, and note that all its nonconstant
          coefficients are non-negative by Exercise 20.4.D. Such a polynomial goes negative at{' '}
          <M>{String.raw`0`}</M> and has exactly one positive root <M>{String.raw`t_0`}</M>. Then the
          split <M>{String.raw`P = Q + R`}</M> gives two independent lower bounds at{' '}
          <M>{String.raw`t_0`}</M>, whose sum is strictly positive &mdash; at a point where{' '}
          <M>{String.raw`P`}</M> is zero. Drag the coefficients around; the contradiction never goes
          away, which is exactly the point.
        </p>
        <KleimanPolynomialWidget />
      </Expand>
    </Section>
  )
}
