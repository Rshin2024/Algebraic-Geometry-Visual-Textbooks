import {
  Section, M, MD, EqTag, C, Expand, Exercise, Theorem, Lemma, Proof, RunIn, Ref, Cite,
} from '@/ui'
import {
  KeyComplexWidget,
  MinorsWidget,
  TruncationWidget,
  CascadeWidget,
} from './widgets'

export default function S2802() {
  return (
    <Section num="28.2" title="⋆Proofs of cohomology and base change theorems">
      <p>
        The key to proving the Semicontinuity Theorem 28.1.1, Grauert&rsquo;s Theorem 28.1.5, and
        the Cohomology and Base Change Theorem 28.1.6 is the following wonderful idea of Mumford
        (see <Cite k="Mu3" at="p. 47 Lem. 1" />). It turns questions of pushforwards (and how they
        behave under arbitrary base change) into something computable with vector bundles (hence
        questions of linear algebra). After stating it, we will interpret it.
      </p>

      <Theorem num="28.2.1" title="Key Theorem">
        <p>
          <em>
            Suppose <M>{String.raw`\pi \colon X \to \Spec B`}</M> is a proper morphism, and{' '}
            <M>{String.raw`\sF`}</M> is a coherent sheaf on <M>{String.raw`X`}</M>, flat over{' '}
            <M>{String.raw`\Spec B`}</M>. Then there is a <C id="complex">complex</C>
          </em>
        </p>
        <EqTag tag="28.2.1.1">{String.raw`\cdots \longrightarrow K^{-1} \longrightarrow K^0 \longrightarrow K^1 \longrightarrow \cdots \longrightarrow K^n \longrightarrow 0`}</EqTag>
        <p>
          <em>
            of <C id="finitely-generated-module">finitely generated</C> free{' '}
            <M>{String.raw`B`}</M>-modules and an isomorphism of functors
          </em>
        </p>
        <EqTag tag="28.2.1.2">{String.raw`H^p(X \times_B A, \sF \otimes_B A) \cong H^p(K^\bullet \otimes_B A)`}</EqTag>
        <p>
          <em>
            for all <M>{String.raw`p`}</M>, for all ring maps <M>{String.raw`B \to A`}</M>.
          </em>
        </p>
      </Theorem>

      <p>
        Because (28.2.1.1) is a complex of <em>free</em> <M>{String.raw`B`}</M>-modules, all of the
        information is contained in the maps, which are matrices with entries in{' '}
        <M>{String.raw`B`}</M>. This will turn questions about cohomology (and base change) into
        questions about linear algebra. For example, semicontinuity will turn into the fact that
        ranks of matrices (with functions as entries) drop on closed subsets (
        <Ref to="/ch11#s11.4">§11.4.4</Ref>(ii)).
      </p>

      <p>
        Although the complex (28.2.1.1) is infinite, by (28.2.1.2) it has no cohomology in negative
        degree, even after any ring extension <M>{String.raw`B \to A`}</M> (as the left side of
        (28.2.1.2) is 0 for <M>{String.raw`p < 0`}</M>).
      </p>

      <Expand kind="widget" title="Turning the crank of the Key Theorem">
        <p>
          Theorem 28.2.1 says: for a proper flat family there is <em>one</em> complex of free
          modules that computes the cohomology of <em>every</em> base change at once. So take the
          smallest interesting instance &mdash; <M>{String.raw`B = k[t]`}</M> and a single
          diagonal matrix <M>{String.raw`\delta`}</M> &mdash; and read every statement of{' '}
          <Ref to="/ch28#s28.1">§28.1</Ref> off its entries. Semicontinuity is the rank of{' '}
          <M>{String.raw`\delta(a)`}</M>; Grauert is what happens when that rank never moves;
          cohomology and base change is the observation that{' '}
          <M>{String.raw`\varphi^p`}</M> is controlled from <em>above</em>, degree by degree.
        </p>
        <KeyComplexWidget />
      </Expand>

      <p>
        The idea behind the proof is as follows: take the <C id="cech-cohomology">Čech complex</C>,
        produce a complex of finite rank free modules mapping to it &ldquo;with the same
        cohomology&rdquo; (a <C id="quasiisomorphism">quasiisomorphic complex</C>,{' '}
        <Ref to="/ch18#s18.2">§18.2.3</Ref>). We first construct the complex so that (28.2.1.2)
        holds for <M>{String.raw`B = A`}</M>, and then show the same complex works for general{' '}
        <M>{String.raw`A`}</M>. We begin with a lemma.
      </p>

      <Lemma num="28.2.2">
        <p>
          <em>
            Let <M>{String.raw`B`}</M> be a <C id="noetherian-ring">Noetherian ring</C>. Suppose{' '}
            <M>{String.raw`C^\bullet`}</M> is a complex of <M>{String.raw`B`}</M>-modules such that{' '}
            <M>{String.raw`H^i(C^\bullet)`}</M> are finitely generated{' '}
            <M>{String.raw`B`}</M>-modules, and such that <M>{String.raw`C^p = 0`}</M> for{' '}
            <M>{String.raw`p > n`}</M>. Then there exists a complex{' '}
            <M>{String.raw`K^\bullet`}</M> of finite rank free <M>{String.raw`B`}</M>-modules such
            that <M>{String.raw`K^p = 0`}</M> for <M>{String.raw`p > n`}</M>, and a homomorphism of
            complexes <M>{String.raw`\alpha \colon K^\bullet \to C^\bullet`}</M> such that{' '}
            <M>{String.raw`\alpha`}</M> induces isomorphisms{' '}
            <M>{String.raw`H^i(K^\bullet) \to H^i(C^\bullet)`}</M> for all{' '}
            <M>{String.raw`i`}</M>.
          </em>
        </p>
      </Lemma>

      <Proof>
        <p>
          We build this complex inductively. (This may remind you of{' '}
          <Ref to="/ch23#s23.3">Hint 23.3.3</Ref>.) Assume we have defined{' '}
          <M>{String.raw`(K^p, \alpha^p, \delta^p)`}</M> for{' '}
          <M>{String.raw`p \geq m+1`}</M> (as in (28.2.2.1)) such that the squares commute, and the
          top row is a complex, and <M>{String.raw`\alpha^q`}</M> defines an isomorphism of
          cohomology <M>{String.raw`H^q(K^\bullet) \to H^q(C^\bullet)`}</M> for{' '}
          <M>{String.raw`q \geq m+2`}</M> and a surjection{' '}
          <M>{String.raw`\ker \delta^{m+1} \to H^{m+1}(C^\bullet)`}</M>, and the{' '}
          <M>{String.raw`K^p`}</M> are finite rank free <M>{String.raw`B`}</M>-modules. (Our base
          case is <M>{String.raw`m = p`}</M>: take <M>{String.raw`K^n = 0`}</M> for{' '}
          <M>{String.raw`n > p`}</M>.)
        </p>

        <EqTag tag="28.2.2.1">{String.raw`\begin{array}{ccccccccccc}
 & & & & & & K^{m+1} & \xrightarrow{\ \delta^{m+1}\ } & K^{m+2} & \longrightarrow & \cdots \\[2pt]
 & & & & & & \big\downarrow{\scriptstyle \alpha^{m+1}} & & \big\downarrow{\scriptstyle \alpha^{m+2}} & & \\[2pt]
\cdots & \longrightarrow & C^{m-1} & \longrightarrow & C^m & \xrightarrow{\ \delta^m\ } & C^{m+1} & \xrightarrow{\ \delta^{m+1}\ } & C^{m+2} & \longrightarrow & \cdots .
\end{array}`}</EqTag>

        <p>
          (We sloppily use <M>{String.raw`\delta^q`}</M> for the horizontal morphisms in both rows.)
        </p>

        <p>
          We construct <M>{String.raw`(K^m, \delta^m, \alpha^m)`}</M>. Choose generators of{' '}
          <M>{String.raw`H^m(C^\bullet)`}</M>, say <M>{String.raw`c_1, \dots, c_M`}</M>. Let
        </p>

        <MD>{String.raw`D^{m+1} := \ker \left( \ker(\delta^{m+1}) \xrightarrow{\ \alpha^{m+1}\ } H^{m+1}(C^\bullet) \right)`}</MD>

        <p>
          (where the <M>{String.raw`\delta^{m+1}`}</M> is the differential of the top complex{' '}
          <M>{String.raw`K^\bullet`}</M>). Choose generators of{' '}
          <M>{String.raw`D^{m+1}`}</M>, say <M>{String.raw`d_1, \dots, d_N`}</M>. Let{' '}
          <M>{String.raw`K^m = B^{\oplus (M+N)}`}</M>. Define{' '}
          <M>{String.raw`\delta^m \colon K^m \to K^{m+1}`}</M> by sending the last{' '}
          <M>{String.raw`N`}</M> generators to <M>{String.raw`d_1, \dots, d_N`}</M>, and the first{' '}
          <M>{String.raw`M`}</M> generators to 0. Define <M>{String.raw`\alpha^m`}</M> by sending
          the first <M>{String.raw`M`}</M> generators of{' '}
          <M>{String.raw`B^{\oplus (M+N)}`}</M> to (lifts of){' '}
          <M>{String.raw`c_1, \dots, c_M`}</M>, and sending the last <M>{String.raw`N`}</M>{' '}
          generators to arbitrarily chosen lifts of the{' '}
          <M>{String.raw`\alpha^{m+1}(d_i)`}</M> (as the <M>{String.raw`\alpha^{m+1}(d_i)`}</M> are
          0 in <M>{String.raw`H^{m+1}(C^\bullet)`}</M>, and thus lie in the image of{' '}
          <M>{String.raw`\delta^m`}</M>), so the square (with upper left corner{' '}
          <M>{String.raw`K^m`}</M>) commutes. Then by construction, we have completed our inductive
          step:
        </p>

        <MD>{String.raw`\begin{array}{ccccccccccc}
 & & & & K^m & \xrightarrow{\ \delta^m\ } & K^{m+1} & \xrightarrow{\ \delta^{m+1}\ } & K^{m+2} & \longrightarrow & \cdots \\[2pt]
 & & & & \big\downarrow{\scriptstyle \alpha^m} & & \big\downarrow{\scriptstyle \alpha^{m+1}} & & \big\downarrow{\scriptstyle \alpha^{m+2}} & & \\[2pt]
\cdots & \longrightarrow & C^{m-1} & \longrightarrow & C^m & \xrightarrow{\ \delta^m\ } & C^{m+1} & \xrightarrow{\ \delta^{m+1}\ } & C^{m+2} & \longrightarrow & \cdots .
\end{array}`}</MD>
      </Proof>

      <Lemma num="28.2.3">
        <p>
          <em>
            Suppose <M>{String.raw`\alpha \colon K^\bullet \to C^\bullet`}</M> is a morphism of
            complexes of <b><C id="flat-module">flat</C></b> <M>{String.raw`B`}</M>-modules,
            bounded on the right (i.e.,{' '}
            <M>{String.raw`K^n = C^n = 0`}</M> for <M>{String.raw`n \gg 0`}</M>), inducing
            isomorphisms of cohomology (a quasiisomorphism,{' '}
            <Ref to="/ch18#s18.2">§18.2.3</Ref>). Then &ldquo;this quasiisomorphism commutes with
            arbitrary change of base ring&rdquo;: for every <M>{String.raw`B`}</M>-algebra{' '}
            <M>{String.raw`A`}</M>, the maps{' '}
            <M>{String.raw`H^p(K^\bullet \otimes_B A) \to H^p(C^\bullet \otimes_B A)`}</M> are
            isomorphisms.
          </em>
        </p>
      </Lemma>

      <Proof>
        <p>
          The <C id="mapping-cone">mapping cone</C> <M>{String.raw`M^\bullet`}</M> of{' '}
          <M>{String.raw`\alpha \colon K^\bullet \to C^\bullet`}</M> is{' '}
          <C id="exact-sequence">exact</C> by <Ref to="/ch01#n1.7.E">Exercise 1.7.E</Ref>. Then{' '}
          <M>{String.raw`M^\bullet \otimes_B A`}</M> is still exact, by{' '}
          <Ref to="/ch24#n24.3.F">Exercise 24.3.F</Ref>. But{' '}
          <M>{String.raw`M^\bullet \otimes_B A`}</M> is the mapping cone of
        </p>
        <MD>{String.raw`\alpha \otimes_B A \colon K^\bullet \otimes_B A \to C^\bullet \otimes_B A,`}</MD>
        <p>
          so by Exercise 1.7.E, <M>{String.raw`\alpha \otimes_B A`}</M> induces an isomorphism of
          cohomology (i.e., is a quasiisomorphism) too.
        </p>
      </Proof>

      <Proof of="Key Theorem 28.2.1">
        <p>
          Choose a finite affine covering of <M>{String.raw`X`}</M>. Take the Čech complex{' '}
          <M>{String.raw`C^\bullet`}</M> for <M>{String.raw`\sF`}</M> with respect to this cover.
          Recall that Grothendieck&rsquo;s Coherence Theorem 18.9.1 (which had Noetherian
          hypotheses) showed that the cohomology of <M>{String.raw`\sF`}</M> is coherent.
          (Theorem 18.9.1 required serious work. If you need Theorem 28.2.1 only in the projective
          case, the analogous statement with projective hypotheses, Theorem 18.8.1(d), was much
          easier.) Apply Lemma 28.2.2 to get the nicer variant <M>{String.raw`K^\bullet`}</M> of the
          same complex <M>{String.raw`C^\bullet`}</M>. By Lemma 28.2.3, if we tensor with{' '}
          <M>{String.raw`A`}</M> and take cohomology, we get the same answer whether we use{' '}
          <M>{String.raw`K^\bullet`}</M> or <M>{String.raw`C^\bullet`}</M>.
        </p>
      </Proof>

      <p>
        We now use Theorem 28.2.1 to prove some of the fundamental results stated earlier: the
        Semicontinuity Theorem 28.1.1, Grauert&rsquo;s Theorem 28.1.5, and the Cohomology and Base
        Change Theorem 28.1.6. In the course of proving Semicontinuity, we will give a new proof of
        Theorem 24.7.1, that Euler characteristics are locally constant in flat families (that
        applies more generally in proper situations).
      </p>

      <p>
        <RunIn>28.2.4. Proof of the Semicontinuity Theorem 28.1.1.</RunIn> The result is local on{' '}
        <M>{String.raw`Y`}</M>, so we may assume <M>{String.raw`Y`}</M> is{' '}
        <C id="affine-scheme">affine</C>. Let <M>{String.raw`K^\bullet`}</M> be a complex as in Key
        Theorem 28.2.1. Then for <M>{String.raw`q \in Y`}</M>,
      </p>

      <EqTag tag="28.2.4.1">{String.raw`\begin{array}{rcl}
\dim_{\kappa(q)} H^p(X_q, \sF|_{X_q}) & = & \dim_{\kappa(q)} \ker(\delta^p \otimes_B \kappa(q)) - \dim_{\kappa(q)} \im(\delta^{p-1} \otimes_B \kappa(q)) \\[4pt]
 & = & \dim_{\kappa(q)}(K^p \otimes_B \kappa(q)) - \dim_{\kappa(q)} \im(\delta^p \otimes_B \kappa(q)) \\[4pt]
 & & \qquad - \dim_{\kappa(q)} \im(\delta^{p-1} \otimes_B \kappa(q))
\end{array}`}</EqTag>

      <p>
        Now <M>{String.raw`\dim_{\kappa(q)} \im(\delta^p \otimes_B \kappa(q))`}</M> is a lower
        semicontinuous function on <M>{String.raw`Y`}</M>. (Reason: the locus where the dimension is
        less than some number <M>{String.raw`N`}</M> is obtained by setting all{' '}
        <M>{String.raw`N \times N`}</M> minors of the matrix{' '}
        <M>{String.raw`K^p \to K^{p+1}`}</M> to 0; cf.{' '}
        <Ref to="/ch11#s11.4">§11.4.4</Ref>(ii)).) The same is true for{' '}
        <M>{String.raw`\dim_{\kappa(q)} \im(\delta^{p-1} \otimes_B \kappa(q))`}</M>. The result
        follows.
      </p>

      <p className="text-right text-stone-400">□</p>

      <Expand kind="widget" title="Why ranks drop on closed sets">
        <p>
          The only fact from linear algebra in the proof above is that vanishing of all{' '}
          <M>{String.raw`N \times N`}</M> minors is a <em>closed</em> condition. Slide{' '}
          <M>{String.raw`t`}</M> through the base and watch the rank of{' '}
          <M>{String.raw`\delta(t)`}</M> drop at isolated values while the kernel and cokernel
          dimensions jump up. Formula (28.2.4.1) turns the second picture into the Semicontinuity
          Theorem.
        </p>
        <MinorsWidget />
      </Expand>

      <p>
        <RunIn>
          28.2.5. A new proof (and extension to the proper case) of Theorem 24.7.1 that Euler
          characteristics of flat sheaves are locally constant.
        </RunIn>
      </p>

      <p>
        If <M>{String.raw`K^\bullet`}</M> were finite &ldquo;on the left&rdquo; as well &mdash; if{' '}
        <M>{String.raw`K^p = 0`}</M> for <M>{String.raw`p \ll 0`}</M> &mdash; then we would have a
        short proof of Theorem 24.7.1. By taking alternating sums (over <M>{String.raw`p`}</M>) of
        (28.2.4.1), we would have that
      </p>

      <MD>{String.raw`\chi(X_q, \sF|_{X_q}) = \sum (-1)^p h^p(X_q, \sF|_{X_q}) = \sum (-1)^p \rank K^p,`}</MD>

      <p>
        which is locally constant. The only problem is that the sums are infinite. We patch this
        problem as follows. Define <M>{String.raw`J^\bullet`}</M> by{' '}
        <M>{String.raw`J^p = K^p`}</M> for <M>{String.raw`p \geq 0`}</M>,{' '}
        <M>{String.raw`J^p = 0`}</M> for <M>{String.raw`p < -1`}</M>, and{' '}
        <M>{String.raw`J^{-1} := \ker(K^0 \to K^1)`}</M>. Combine the{' '}
        <M>{String.raw`J^\bullet`}</M> into a complex, by defining{' '}
        <M>{String.raw`J^p \to J^{p+1}`}</M> as the obvious map induced by{' '}
        <M>{String.raw`K^\bullet`}</M>. We have a map of complexes{' '}
        <M>{String.raw`J^\bullet \to K^\bullet`}</M>. Clearly this induces an isomorphism on
        cohomology (as <M>{String.raw`J^\bullet`}</M> patently has the same cohomology as{' '}
        <M>{String.raw`K^\bullet`}</M> at step <M>{String.raw`p \geq 0`}</M>, and both have 0
        cohomology for <M>{String.raw`p < 0`}</M>). Thus the composition{' '}
        <M>{String.raw`\beta \colon J^\bullet \to K^\bullet \to C^\bullet`}</M> induces an
        isomorphism on cohomology as well.
      </p>

      <p>
        Now <M>{String.raw`J^{-1}`}</M> is coherent (as it is the{' '}
        <C id="kernel">kernel</C> of a map of coherent modules). Consider the mapping cone{' '}
        <M>{String.raw`M^\bullet`}</M> of <M>{String.raw`\beta \colon J^\bullet \to C^\bullet`}</M>:
      </p>

      <MD>{String.raw`0 \to J^{-1} \to C^{-1} \oplus J^0 \to C^0 \oplus J^1 \to \cdots \to C^{n-1} \oplus J^n \to C^n \to 0.`}</MD>

      <p>
        From Exercise 1.7.E, as <M>{String.raw`J^\bullet \to C^\bullet`}</M> induces an isomorphism
        on cohomology, the mapping cone has no cohomology &mdash; it is exact. All terms in it are
        flat except possibly <M>{String.raw`J^{-1}`}</M> (the <M>{String.raw`C^p`}</M> are flat by
        assumption, and <M>{String.raw`J^i`}</M> is free for{' '}
        <M>{String.raw`i \neq -1`}</M>). Hence <M>{String.raw`J^{-1}`}</M> is flat too, by{' '}
        <Ref to="/ch24#n24.3.G">Exercise 24.3.G</Ref>. But flat coherent sheaves are locally free (
        <Ref to="/ch24#n24.4.7">Theorem 24.4.7</Ref>). Then Theorem 24.7.1 follows from
      </p>

      <MD>{String.raw`\chi(X_q, \sF|_{X_q}) = \sum (-1)^p h^p(X_q, \sF|_{X_q}) = \sum (-1)^p \rank J^p.`}</MD>

      <p className="text-right text-stone-400">□</p>

      <Expand kind="widget" title="Making an infinite alternating sum finite">
        <p>
          Everything in <M>{String.raw`K^\bullet`}</M> below degree{' '}
          <M>{String.raw`0`}</M> is invisible to cohomology, so it can be collapsed into the single
          module <M>{String.raw`J^{-1} = \ker(K^0 \to K^1)`}</M>. The one thing that has to be
          checked is that <M>{String.raw`J^{-1}`}</M> is flat &mdash; and that comes free from the
          mapping cone being exact. Flip the switch below and watch a divergent sum become the Euler
          characteristic, which then refuses to move even as the individual{' '}
          <M>{String.raw`h^p`}</M> jump.
        </p>
        <TruncationWidget />
      </Expand>

      <p>
        <RunIn>
          28.2.6. ⋆⋆Proof of Grauert&rsquo;s Theorem 28.1.5 and the Cohomology and Base Change
          Theorem 28.1.6.
        </RunIn>
      </p>

      <p>
        Thanks to Theorem 28.2.1, Theorems 28.1.5 and 28.1.6 are now statements about complexes of
        free modules over a Noetherian ring. We begin with some general comments on dealing with the
        cohomology of a complex
      </p>

      <MD>{String.raw`\cdots \longrightarrow K^p \xrightarrow{\ \delta^p\ } K^{p+1} \longrightarrow \cdots .`}</MD>

      <p>
        We define some notation for functions on a complex (most of which already appeared in{' '}
        <Ref to="/ch23#s23.3">§23.3.7</Ref>).
      </p>

      <ul className="ml-6 list-disc space-y-1">
        <li>
          Let <M>{String.raw`Z^p`}</M> be the kernel of the <M>{String.raw`p`}</M>th differential of
          a complex, so for example <M>{String.raw`Z^p K^\bullet = \ker \delta^p`}</M>.
        </li>
        <li>
          Let <M>{String.raw`B^{p+1}`}</M> be the image of the <M>{String.raw`p`}</M>th
          differential, so for example <M>{String.raw`B^{p+1} K^\bullet = \im \delta^p`}</M>.
        </li>
        <li>
          Let <M>{String.raw`W^{p+1}`}</M> be the cokernel of the <M>{String.raw`p`}</M>th
          differential, so for example{' '}
          <M>{String.raw`W^{p+1} K^\bullet = \coker \delta^p`}</M>.
        </li>
        <li>
          As usual, let <M>{String.raw`H^p`}</M> be the <C id="homology">homology</C> at the{' '}
          <M>{String.raw`p`}</M>th step.
        </li>
      </ul>

      <p>We have exact sequences (cf. (1.6.5.3) and (1.6.5.4))</p>

      <EqTag tag="28.2.6.1">{String.raw`0 \longrightarrow Z^p \longrightarrow K^p \longrightarrow K^{p+1} \longrightarrow W^{p+1} \longrightarrow 0`}</EqTag>
      <EqTag tag="28.2.6.2">{String.raw`0 \longrightarrow Z^p \longrightarrow K^p \longrightarrow B^{p+1} \longrightarrow 0`}</EqTag>
      <EqTag tag="28.2.6.3">{String.raw`0 \longrightarrow B^p \longrightarrow Z^p \longrightarrow H^p \longrightarrow 0`}</EqTag>
      <EqTag tag="28.2.6.4">{String.raw`0 \longrightarrow B^p \longrightarrow K^p \longrightarrow W^p \longrightarrow 0`}</EqTag>
      <EqTag tag="28.2.6.5">{String.raw`0 \longrightarrow H^p \longrightarrow W^p \longrightarrow B^{p+1} \longrightarrow 0.`}</EqTag>

      <p>
        We proceed by a series of exercises, some of which were involved in the proof of the FHHF
        Theorem (<Ref to="/ch01#n1.6.H">Exercise 1.6.H</Ref>). Suppose{' '}
        <M>{String.raw`C^\bullet`}</M> is any complex in an{' '}
        <C id="abelian-category">abelian category</C> <M>{String.raw`\mathscr{A}`}</M> with{' '}
        <C id="enough-projectives">enough projectives</C>, and suppose <M>{String.raw`F`}</M> is any{' '}
        <C id="right-exact-functor">right-exact functor</C> from{' '}
        <M>{String.raw`\mathscr{A}`}</M>.
      </p>

      <Exercise num="28.2.A" title="cokernels commute with right-exact functors">
        <p>
          Describe an <em>isomorphism</em>{' '}
          <M>{String.raw`\gamma^p \colon F W^p C^\bullet \xrightarrow{\ \sim\ } W^p F C^\bullet`}</M>.
          (Hint: consider{' '}
          <M>{String.raw`C^{p-1} \to C^p \to W^p C^\bullet \to 0`}</M>.)
        </p>
      </Exercise>

      <Exercise num="28.2.B">
        <p>
          (a) Describe a map{' '}
          <M>{String.raw`\beta^p \colon F B^p C^\bullet \to B^p F C^\bullet`}</M>. Hint: (28.2.6.4)
          induces
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
R^1 F W^p C^\bullet & \longrightarrow & F B^p C^\bullet & \longrightarrow & F C^p & \longrightarrow & F W^p C^\bullet & \longrightarrow & 0 \\[2pt]
 & & \big\downarrow{\scriptstyle \beta^p} & & \big\downarrow{\scriptstyle =} & & {\scriptstyle \wr}\big\downarrow{\scriptstyle \gamma^p} & & \\[2pt]
0 & \longrightarrow & B^p F C^\bullet & \longrightarrow & F C^p & \longrightarrow & W^p F C^\bullet & \longrightarrow & 0.
\end{array}`}</MD>
        <p>
          (b) Show that <M>{String.raw`\beta^p`}</M> is surjective. Possible hint: use{' '}
          <Ref to="/ch01#n1.7.B">Exercise 1.7.B</Ref>, a weaker version of the{' '}
          <C id="snake-lemma">Snake Lemma</C>, to get an exact sequence
        </p>
        <MD>{String.raw`\boxed{\begin{array}{l}
R^1 F C^p \longrightarrow R^1 F W^p C^\bullet \longrightarrow \ker \beta^p \longrightarrow 0 \longrightarrow \ker \gamma^p \\[6pt]
\qquad\qquad\qquad \longrightarrow \coker \beta^p \longrightarrow 0 \longrightarrow \coker \gamma^p \longrightarrow 0.
\end{array}}`}</MD>
      </Exercise>

      <Exercise num="28.2.C">
        <p>
          (a) Describe a map{' '}
          <M>{String.raw`\alpha^p \colon F Z^p C^\bullet \to Z^p F C^\bullet`}</M>. Hint: use
          (28.2.6.2) to induce
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
R^1 F B^{p+1} C^\bullet & \longrightarrow & F Z^p C^\bullet & \longrightarrow & F C^p & \longrightarrow & F B^{p+1} C^\bullet & \longrightarrow & 0 \\[2pt]
 & & \big\downarrow{\scriptstyle \alpha^p} & & \big\downarrow{\scriptstyle =} & & \big\downarrow{\scriptstyle \beta^{p+1}} & & \\[2pt]
0 & \longrightarrow & Z^p F C^\bullet & \longrightarrow & F C^p & \longrightarrow & B^{p+1} F C^\bullet & \longrightarrow & 0
\end{array}`}</MD>
        <p>(b) Use Exercise 1.7.B to get an exact sequence</p>
        <MD>{String.raw`\boxed{\begin{array}{l}
R^1 F C^p \longrightarrow R^1 F B^{p+1} C^\bullet \longrightarrow \ker \alpha^p \longrightarrow 0 \longrightarrow \ker \beta^{p+1} \\[6pt]
\qquad\qquad\qquad \longrightarrow \coker \alpha^p \longrightarrow 0 \longrightarrow \coker \beta^{p+1} \longrightarrow 0.
\end{array}}`}</MD>
      </Exercise>

      <Exercise num="28.2.D">
        <p>
          (a) Describe a map{' '}
          <M>{String.raw`\epsilon^p \colon F H K^p \to H F K^p`}</M>. (This is the FHHF Theorem for
          right-exact functors, Exercise 1.6.H(a).) Hint: (28.2.6.3) induces
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
R^1 F H^p C^\bullet & \longrightarrow & F B^p C^\bullet & \longrightarrow & F Z^p C^\bullet & \longrightarrow & F H^p C^\bullet & \longrightarrow & 0 \\[2pt]
 & & \big\downarrow{\scriptstyle \beta^p} & & \big\downarrow{\scriptstyle \alpha^p} & & \big\downarrow{\scriptstyle \epsilon^p} & & \\[2pt]
0 & \longrightarrow & B^p F C^\bullet & \longrightarrow & Z^p F C^\bullet & \longrightarrow & H^p F C^\bullet & \longrightarrow & 0
\end{array}`}</MD>
        <p>(b) Use Exercise 1.7.B to get an exact sequence:</p>
        <MD>{String.raw`\boxed{\begin{array}{l}
R^1 F Z^p C^\bullet \longrightarrow R^1 F H^p C^\bullet \longrightarrow \ker \beta^p \longrightarrow \ker \alpha^p \longrightarrow \ker \epsilon^p \\[6pt]
\qquad\qquad\qquad \longrightarrow \coker \beta^p \longrightarrow \coker \alpha^p \longrightarrow \coker \epsilon^p \longrightarrow 0.
\end{array}}`}</MD>
      </Exercise>

      <p>
        <RunIn>28.2.7.</RunIn> <em>Back to the theorems we want to prove.</em> Recall the properties
        we discussed at the start of <Ref to="/ch28#s28.1">§28.1</Ref>.
      </p>

      <ol className="ml-6 list-none space-y-1">
        <li>
          (a) Given a Cartesian square (28.1.0.1), is{' '}
          <M>{String.raw`\varphi^p_q \colon R^p\pi_*\sF \otimes \kappa(q) \to H^p(X_q, \sF|_{X_q})`}</M>{' '}
          an isomorphism?
        </li>
        <li>
          (b) Given a Cartesian square (28.1.0.2), is{' '}
          <M>{String.raw`\varphi^p_Z \colon \psi^*(R^p\pi_*\sF) \to R^p\pi'_*(\psi')^*\sF`}</M> an
          isomorphism?
        </li>
        <li>
          (c) Is <M>{String.raw`R^p\pi_*\sF`}</M> locally free?
        </li>
      </ol>

      <p>
        We reduce to the case <M>{String.raw`Y`}</M> and <M>{String.raw`Z`}</M> are both affine, say{' '}
        <M>{String.raw`Y = \Spec B`}</M>. We apply our general results of{' '}
        <Ref to="/ch28#n28.2.6">§28.2.6</Ref> to the complex (28.2.1.1) of Theorem 28.2.1.
      </p>

      <Exercise num="28.2.E">
        <p>
          Suppose <M>{String.raw`W^p K^\bullet`}</M> and <M>{String.raw`W^{p+1} K^\bullet`}</M> are
          flat. Show that the answer to (b), and hence (a), is yes. Show that the answer to (c) is
          yes if <M>{String.raw`Y`}</M> is reduced or locally Noetherian. Hint: (You will take{' '}
          <M>{String.raw`F`}</M> to be the functor <M>{String.raw`(\cdot) \otimes_B A`}</M>, where{' '}
          <M>{String.raw`A`}</M> is some <M>{String.raw`B`}</M>-algebra.) Use (28.2.6.4) (shifted) to
          show that <M>{String.raw`B^{p+1} K^\bullet`}</M> is flat, and then (28.2.6.5) to show that{' '}
          <M>{String.raw`H^p K^\bullet`}</M> is flat. By Exercise 28.2.A, the construction of the
          cokernel <M>{String.raw`W^\bullet`}</M> behaves well under base change. The flatness of{' '}
          <M>{String.raw`B^{p+1}`}</M> and <M>{String.raw`H^p`}</M> imply that their constructions
          behave well under base change as well &mdash; apply <M>{String.raw`F`}</M> to (28.2.6.4)
          and (28.2.6.5) respectively. (If you care, you can check that{' '}
          <M>{String.raw`Z^p K^\bullet`}</M> is also locally free, and behaves well under base
          change.)
        </p>
      </Exercise>

      <Exercise num="28.2.F">
        <p>
          Prove Grauert&rsquo;s Theorem 28.1.5. (Reminder: you won&rsquo;t need Noetherian
          hypotheses.) Hint: By (28.2.4.1), <M>{String.raw`W^p K^\bullet`}</M> and{' '}
          <M>{String.raw`W^{p+1} K^\bullet`}</M> have constant rank. But finite type quasicoherent
          sheaves having constant rank on a reduced scheme are locally free (
          <Ref to="/ch13#n13.7.K">Exercise 13.7.K</Ref>), so we can invoke Exercise 28.2.E. Conclude
          that <M>{String.raw`H^p K^\bullet`}</M> is flat of constant rank, and hence locally free.
        </p>
      </Exercise>

      <p>
        <RunIn>28.2.8. Proof of the Cohomology and Base Change Theorem 28.1.6.</RunIn> Keep in mind
        that we now have locally Noetherian hypotheses. We have reduced to the case{' '}
        <M>{String.raw`Y`}</M> and <M>{String.raw`Z`}</M> are both affine, say{' '}
        <M>{String.raw`Y = \Spec B`}</M>. Let <M>{String.raw`F`}</M> be the functor{' '}
        <M>{String.raw`\cdot \otimes_B \kappa(q)`}</M>. The key input is the local criterion for
        flatness (Theorem 24.6.2): <M>{String.raw`R^1 F W^p K^\bullet = 0`}</M> if and only if{' '}
        <M>{String.raw`W^p K^\bullet`}</M> is flat at <M>{String.raw`q`}</M> (and similarly with{' '}
        <M>{String.raw`W`}</M> replaced by other letters). In particular,{' '}
        <M>{String.raw`R^1 F K^p = 0`}</M> for all <M>{String.raw`p`}</M>. Also keep in mind that if
        a coherent sheaf on a locally Noetherian scheme (such as{' '}
        <M>{String.raw`\Spec B`}</M>) is flat at a point <M>{String.raw`q`}</M>, then it is flat in
        an open neighborhood of that point, by{' '}
        <Ref to="/ch24#n24.4.7">Corollary 24.4.7</Ref> (flat = locally free for such sheaves).
      </p>

      <Exercise num="28.2.G">
        <p>
          Look at the boxed snakes in <Ref to="/ch28#n28.2.6">§28.2.6</Ref> (with{' '}
          <M>{String.raw`C^\bullet = K^\bullet`}</M>), and show the following in order, starting from
          the assumption that <M>{String.raw`\coker \epsilon^p = 0`}</M>:
        </p>
        <ul className="ml-6 list-disc space-y-1">
          <li>
            <M>{String.raw`\coker \alpha^p = 0`}</M>,{' '}
            <M>{String.raw`\ker \beta^{p+1} = 0`}</M>,{' '}
            <M>{String.raw`R^1 F W^{p+1} K^\bullet = 0`}</M>;
          </li>
          <li>
            <M>{String.raw`W^{p+1} K^\bullet`}</M> is flat at <M>{String.raw`q`}</M>,{' '}
            <M>{String.raw`B^{p+1} K^\bullet`}</M> is flat at <M>{String.raw`q`}</M> (use (28.2.6.4)
            with the indexing shifted by one), <M>{String.raw`Z^p K^\bullet`}</M> is flat at{' '}
            <M>{String.raw`q`}</M> (use (28.2.6.3));
          </li>
          <li>
            <M>{String.raw`R^1 F B^{p+1} K^\bullet = 0`}</M>;
          </li>
          <li>
            <M>{String.raw`\ker \alpha^p = 0`}</M>, <M>{String.raw`\ker \epsilon^p = 0`}</M>.
          </li>
        </ul>
      </Exercise>

      <p>It might be useful for later to note that</p>

      <MD>{String.raw`R^1 F W^p K^\bullet \cong \ker \beta^p \cong R^1 F H^p K^\bullet`}</MD>

      <Expand kind="widget" title="The dominoes fall in one direction only">
        <p>
          Exercise 28.2.G is where the magic of Theorem 28.1.6 actually happens. The hypothesis is
          about a single point <M>{String.raw`q`}</M>; the conclusion is flatness of a string of
          modules, which then spreads to an open neighborhood. Step through the chain and note that
          every step is either a boxed snake from{' '}
          <Ref to="/ch28#n28.2.6">§28.2.6</Ref> or the local criterion for flatness.
        </p>
        <CascadeWidget />
      </Expand>

      <p>
        At this point, we have shown that <M>{String.raw`\varphi^p_q`}</M> is an isomorphism &mdash;
        part of part (i) of the theorem.
      </p>

      <Exercise num="28.2.H">
        <p>Prove part (i) of the Cohomology and Base Change Theorem 28.1.6.</p>
      </Exercise>

      <p>
        Also, <M>{String.raw`\varphi^{p-1}_q`}</M> surjective implies{' '}
        <M>{String.raw`W^p K^\bullet`}</M> is flat (in the same way that you showed{' '}
        <M>{String.raw`\varphi^p_q`}</M> surjective implies{' '}
        <M>{String.raw`W^{p+1} K^\bullet`}</M> is flat), so we get <M>{String.raw`H^p`}</M> is free
        by Exercise 28.2.E, yielding half of (ii).
      </p>

      <Exercise num="28.2.I">
        <p>
          For the other direction of (ii), shift the grading of the last two boxed snakes down by
          one, to obtain further isomorphisms
        </p>
        <MD>{String.raw`\ker \beta^p \cong \coker \alpha^{p-1} \cong \coker \epsilon^{p-1}.`}</MD>
      </Exercise>

      <p>
        For the other direction of (ii), note that if the <C id="stalk">stalks</C>{' '}
        <M>{String.raw`W^p K^\bullet`}</M> and <M>{String.raw`W^{p+1} K^\bullet`}</M> at{' '}
        <M>{String.raw`y`}</M> are flat, then they are locally free (by Corollary 24.4.7), and hence{' '}
        <M>{String.raw`W^p K^\bullet`}</M> and <M>{String.raw`W^{p+1} K^\bullet`}</M> are locally
        free in an <em>open neighborhood</em> of <M>{String.raw`q`}</M> by Exercise 13.7.F. Thus the
        stalks of <M>{String.raw`W^p K^\bullet`}</M> and{' '}
        <M>{String.raw`W^{p+1} K^\bullet`}</M> are flat in an open neighborhood of{' '}
        <M>{String.raw`q`}</M>, and the same argument applies for any point in this open
        neighborhood to show that <M>{String.raw`W^{p+1} K^\bullet`}</M>,{' '}
        <M>{String.raw`B^{p+1} K^\bullet`}</M>, and <M>{String.raw`Z^p K^\bullet`}</M> are all flat.
      </p>

      <Exercise num="28.2.J">
        <p>Use this to show the following, possibly in order:</p>
        <ul className="ml-6 list-disc space-y-1">
          <li>
            <M>{String.raw`R^1 F C^{p+1} = R^1 F B^{p+1} = R^1 F Z^p = 0`}</M>.
          </li>
          <li>
            <M>{String.raw`\ker \beta^{p+1} = 0`}</M>,{' '}
            <M>{String.raw`\coker \alpha^p = 0`}</M>,{' '}
            <M>{String.raw`\coker \epsilon^p = 0`}</M>.
          </li>
        </ul>
      </Exercise>

      <Exercise num="28.2.K">
        <p>
          Put all the pieces together and finish the proof of part (ii) of the Cohomology and Base
          Change Theorem 28.1.6.
        </p>
      </Exercise>

      <p className="text-right text-stone-400">□</p>

      <p>
        <RunIn>28.2.9. ⋆Removing Noetherian conditions.</RunIn>
      </p>

      <p>
        It can be helpful to have versions of the theorems of{' '}
        <Ref to="/ch28#s28.1">§28.1</Ref> without Noetherian conditions; important examples come from{' '}
        <C id="moduli-space">moduli theory</C>, and will be discussed in the next section. Noetherian
        conditions can often be exchanged for finite presentation conditions. We begin with an
        extension of <Ref to="/ch09#n9.3.H">Exercise 9.3.H</Ref>.
      </p>

      <Exercise num="28.2.L">
        <p>
          Suppose <M>{String.raw`\pi \colon X \to \Spec B`}</M> is a finitely presented morphism, and{' '}
          <M>{String.raw`\sF`}</M> is a finitely presented quasicoherent sheaf on{' '}
          <M>{String.raw`X`}</M>. Show that there exists a base change diagram of the form
        </p>
        <EqTag tag="28.2.9.1">{String.raw`\begin{array}{ccc}
\sF & & \sF' \\[6pt]
X & \xrightarrow{\ \ \sigma\ \ } & X' \\[2pt]
{\scriptstyle \pi}\big\downarrow & & \big\downarrow{\scriptstyle \pi'} \\[2pt]
\Spec B & \xrightarrow{\ \ \rho\ \ } & \Spec \Z[x_1, \dots, x_N]/I
\end{array}`}</EqTag>
        <p>
          where <M>{String.raw`N`}</M> is some integer,{' '}
          <M>{String.raw`I \subset \Z[x_1, \dots, x_N]`}</M>, and <M>{String.raw`\pi'`}</M> is
          finitely presented (= <C id="finite-type">finite type</C> as the target is Noetherian, see{' '}
          <Ref to="/ch07#s7.3">§7.3.17</Ref>), and a finitely presented (= coherent) quasicoherent
          sheaf <M>{String.raw`\sF'`}</M> on <M>{String.raw`X'`}</M> with{' '}
          <M>{String.raw`\sF \cong \sigma^* \sF'`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>28.2.10.</RunIn> <em>Properties of <M>{String.raw`\pi'`}</M>.</em> (The ideal{' '}
        <M>{String.raw`I`}</M> appears in the statement of Exercise 28.2.L not because it is needed
        there, but to make the statement of this remark correct.) If <M>{String.raw`\pi`}</M> is
        proper, then diagram (28.2.9.1) can be constructed so that <M>{String.raw`\pi'`}</M> is also
        proper (using <Cite k="Gr-EGA" at="IV₃.8.10.5" />). Furthermore, if{' '}
        <M>{String.raw`\sF`}</M> is flat over <M>{String.raw`\Spec B`}</M>, then (28.2.9.1) can be
        constructed so that <M>{String.raw`\sF'`}</M> is flat over{' '}
        <M>{String.raw`\Spec \Z[x_1, \dots, x_N]/I`}</M> (using{' '}
        <Cite k="Gr-EGA" at="IV₃.11.2.6" />). This requires significantly more work.
      </p>

      <Exercise num="28.2.M">
        <p>
          <em>Assuming</em> the results stated in <Ref to="/ch28#n28.2.10">§28.2.10</Ref>, prove the
          following results, with the &ldquo;locally Noetherian&rdquo; hypotheses removed, and
          &ldquo;finite presentation&rdquo; hypotheses added:
        </p>
        <ol className="ml-6 list-none space-y-1">
          <li>
            (a) the constancy of Euler characteristic in flat families (Theorem 24.7.1, extended to
            the proper case as in <Ref to="/ch28#n28.2.5">§28.2.5</Ref>);
          </li>
          <li>(b) the Semicontinuity Theorem 28.1.1;</li>
          <li>
            (c) Grauert&rsquo;s Theorem 28.1.5 (you will have to show that{' '}
            <M>{String.raw`\Z[x_1, \dots, x_N]/I`}</M> in (28.2.9.1) can be taken to be reduced); and
          </li>
          <li>(d) the Cohomology and Base Change Theorem 28.1.6.</li>
        </ol>
      </Exercise>

      <p>
        <RunIn>28.2.11.</RunIn> <em>Necessity of finite presentation conditions.</em> The finite
        presentation conditions are necessary. There is a projective flat morphism to a connected
        target where the fiber dimension jumps. There is a{' '}
        <C id="finite-morphism">finite</C> flat morphism where the degree of the fiber is not
        locally constant. There is a projective flat morphism to a connected target where the fibers
        are curves, and the <C id="arithmetic-genus">arithmetic genus</C> is not constant. See{' '}
        <Cite k="Stacks" at="tag 05LB" /> for the first example; the other two use the same idea.
      </p>
    </Section>
  )
}
