import {
  M, Section, Exercise, C, Expand, RunIn, Cite, Diagram,
} from '@/ui'
import { UnramifiedWidget } from './widgets'

export default function S216() {
  return (
    <Section num="21.6" title="Unramified morphisms">
      <p>
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a morphism of schemes. The{' '}
        <C id="support">support</C> of the quasicoherent sheaf{' '}
        <M>{String.raw`\Omega_\pi = \Omega_{X/Y}`}</M> is called the{' '}
        <b><C id="ramification-locus">ramification locus</C></b>, and the image of its support,{' '}
        <M>{String.raw`\pi(\Supp \Omega_{X/Y})`}</M>, is called the{' '}
        <b><C id="branch-locus">branch locus</C></b>. If <M>{String.raw`\Omega_\pi = 0`}</M>, we say
        that <M>{String.raw`\pi`}</M> is <b>formally unramified</b>, and if{' '}
        <M>{String.raw`\pi`}</M> is also furthermore locally of finite type, we say{' '}
        <M>{String.raw`\pi`}</M> is <b>unramified</b>. (Caution: there is some lack of consensus in
        the definition of &ldquo;unramified&rdquo;; &ldquo;locally of finite type&rdquo; is sometimes
        replaced by &ldquo;locally of finite presentation&rdquo;, which was the definition originally
        used in <Cite k="Gr-EGA" />.)
      </p>

      <Exercise num="21.6.A" title="easy exercise: examples of unramified morphisms">
        <p>(a) Show that locally closed embeddings are unramified.</p>
        <p>
          (b) Show that if <M>{String.raw`S`}</M> is a multiplicative subset of the ring{' '}
          <M>{String.raw`B`}</M>, then <M>{String.raw`\Spec S^{-1}B \to \Spec B`}</M> is formally
          unramified. (Thus if <M>{String.raw`\eta`}</M> is the generic point of an integral scheme{' '}
          <M>{String.raw`Y`}</M>, then <M>{String.raw`\Spec \sO_{Y,\eta} \to Y`}</M> is formally
          unramified.)
        </p>
        <p>
          (c) Show that finite separable field extensions (or more correctly, the corresponding maps
          of schemes) are unramified.
        </p>
      </Exercise>

      <Exercise num="21.6.B" title="practice with the concept">
        <p>
          (a) Show that the normalization of the <C id="node">node</C> in Exercise 9.7.E (see
          Figure 7.4) is unramified.
        </p>
        <p>
          (b) Show that the normalization of the <C id="cusp">cusp</C> in Exercise 9.7.F (see
          Figure 9.4) is not unramified.
        </p>
      </Exercise>

      <Expand kind="widget" title="Node versus cusp, one derivative apart">
        <p>
          Both normalisations are parametrisations of a singular curve by{' '}
          <M>{String.raw`\A^1`}</M>. The only difference is whether the derivative of the
          parametrisation ever vanishes. For the node it never does — the two branches cross
          transversally — so <M>{String.raw`\Omega_\pi = 0`}</M>. For the cusp it vanishes at the
          origin, and <M>{String.raw`\Omega_\pi`}</M> is a skyscraper there.
        </p>
        <UnramifiedWidget />
      </Expand>

      <Exercise num="21.6.C" title="easy exercise: unramified morphisms are preserved by composition">
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> and{' '}
        <M>{String.raw`\rho\colon Y \to Z`}</M> are unramified. Show that{' '}
        <M>{String.raw`\rho \circ \pi`}</M> is unramified.
      </Exercise>

      <Exercise num="21.6.D" title="characterizations of unramified morphisms by their fibers">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is locally of finite type.
        </p>
        <p>
          (a) Show that <M>{String.raw`\pi`}</M> is unramified if and only if for each{' '}
          <M>{String.raw`q \in Y`}</M>, <M>{String.raw`\pi^{-1}(q)`}</M> is the (scheme-theoretic)
          disjoint union of schemes of the form <M>{String.raw`\Spec K`}</M>, where{' '}
          <M>{String.raw`K`}</M> is a finite separable extension of{' '}
          <M>{String.raw`\kappa(q)`}</M>.
        </p>
        <p>
          (b) Show that <M>{String.raw`\pi`}</M> is unramified if and only if for each{' '}
          <C id="geometric-point">geometric point</C> <M>{String.raw`\overline{q}`}</M>,{' '}
          <M>{String.raw`\pi^{-1}(\overline{q}) := \overline{q} \times_Y X`}</M> is the
          (scheme-theoretic) disjoint union of copies of <M>{String.raw`\overline{q}`}</M>.
        </p>
      </Exercise>

      <Exercise num="21.6.E" title="unimportant exercise, for number theorists">
        Suppose <M>{String.raw`\varphi\colon (A, \fm) \to (B, \fn)`}</M> is a local homomorphism of{' '}
        <C id="local-ring">local rings</C>. In algebraic number theory, such a ring morphism is said
        to be unramified if <M>{String.raw`B/\varphi(\fm)B`}</M> is a finite separable extension of{' '}
        <M>{String.raw`A/\fm`}</M>. Show that if <M>{String.raw`\varphi`}</M> is finite type, this
        agrees with our definition.
      </Exercise>

      <Exercise num="21.6.F" title="for use in Exercise 21.6.G(b) and Exercise 25.2.G">
        <p>
          (a) Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is a locally finite type morphism of
          locally Noetherian schemes. Show that <M>{String.raw`\pi`}</M> is unramified if and only if{' '}
          <M>{String.raw`\delta_\pi\colon X \to X\times_Y X`}</M> is an{' '}
          <C id="open-embedding">open embedding</C>. Hint: Show the following. If{' '}
          <M>{String.raw`\varphi\colon X \to Z`}</M> is a closed embedding of Noetherian schemes, and
          the ideal sheaf <M>{String.raw`\sI`}</M> of <M>{String.raw`\varphi`}</M> satisfies{' '}
          <M>{String.raw`\sI = \sI^2`}</M>, then <M>{String.raw`\varphi`}</M> is also an open
          embedding. For that, show that if <M>{String.raw`(A, \fm)`}</M> is a Noetherian local ring,
          and <M>{String.raw`I`}</M> is a proper ideal of <M>{String.raw`A`}</M> satisfying{' '}
          <M>{String.raw`I = I^2`}</M>, then <M>{String.raw`I = 0`}</M>. For that in turn, use
          Nakayama version 2 (Lemma 7.2.9). Also use the fact that{' '}
          <M>{String.raw`\Supp \sI`}</M> is closed (using Exercise 13.7.D), so its complement is
          open.
        </p>
        <p>
          ⋆(b) Adapt your proof of (a) to drop the locally Noetherian hypothesis. Hint: show that if{' '}
          <M>{String.raw`\pi`}</M> is locally of finite type, then <M>{String.raw`\delta_\pi`}</M> is
          locally finitely presented.
        </p>
      </Exercise>

      <Exercise num="21.6.G" title="easy exercise">
        <p>
          Suppose <M>{String.raw`\pi\colon X \to Y`}</M> and{' '}
          <M>{String.raw`\rho\colon Y \to Z`}</M> are locally of finite type. Let{' '}
          <M>{String.raw`\tau = \rho \circ \pi`}</M>:
        </p>
        <Diagram
          nodes={[
            { id: 'X', at: [0, 0], label: 'X' },
            { id: 'Y', at: [2, 0], label: 'Y' },
            { id: 'Z', at: [1, 1], label: 'Z' },
          ]}
          arrows={[
            { from: 'X', to: 'Y', label: 'π' },
            { from: 'X', to: 'Z', label: 'τ' },
            { from: 'Y', to: 'Z', label: 'ρ' },
          ]}
          cell={[110, 78]}
        />
        <p>(a) Show that if <M>{String.raw`\tau`}</M> is unramified, then so is <M>{String.raw`\pi`}</M>.</p>
        <p>
          (b) Show that if <M>{String.raw`\rho`}</M> is unramified, and <M>{String.raw`\tau`}</M> is
          smooth of relative dimension <M>{String.raw`n`}</M> (e.g.,{' '}
          <C id="etale-morphism">étale</C> if <M>{String.raw`n = 0`}</M>), then{' '}
          <M>{String.raw`\pi`}</M> is smooth of relative dimension <M>{String.raw`n`}</M>.
        </p>
        <p>(Does this agree with your geometric intuition?)</p>
      </Exercise>

      <Exercise num="21.6.H">
        Suppose <M>{String.raw`\pi\colon X \to Y`}</M> is locally of finite type. Show that the locus
        in <M>{String.raw`X`}</M> where <M>{String.raw`\pi`}</M> is unramified is open.
      </Exercise>

      <Exercise num="21.6.I" title="the meaning of unramifiedness in “very geometric” settings">
        Show that a morphism <M>{String.raw`\pi\colon X \to Y`}</M> of finite type schemes over an
        algebraically closed field is unramified if and only if <M>{String.raw`\pi`}</M> is injective
        on tangent vectors at closed points. (This was mentioned in the remark immediately after
        Theorem 19.1.1.)
      </Exercise>

      <p>
        <RunIn>21.6.1. Arithmetic side remark: the different and discriminant.</RunIn> If{' '}
        <M>{String.raw`B`}</M> is the <C id="ring-of-integers">ring of integers</C> in a{' '}
        <C id="number-field">number field</C> (§9.7.1), the{' '}
        <b><C id="different-ideal">different ideal</C></b> of <M>{String.raw`B`}</M> is the{' '}
        <C id="annihilator">annihilator</C> of <M>{String.raw`\Omega_{B/\Z}`}</M>. It measures how
        &ldquo;ramified&rdquo; <M>{String.raw`\Spec B \to \Spec \Z`}</M> is, and is a ring-theoretic
        version of the ramification locus. The{' '}
        <b><C id="discriminant-ideal">discriminant ideal</C></b> can be interpreted as the ideal of{' '}
        <M>{String.raw`\Z`}</M> corresponding to effective divisor on{' '}
        <M>{String.raw`\Spec \Z`}</M> that is the &ldquo;push forward&rdquo; (not defined here, but
        defined as you might expect) of the divisor corresponding to the different. It is a
        ring-theoretic version of the branch locus. If <M>{String.raw`B/A`}</M> is an extension of
        rings of integers of number fields, the <b>relative different ideal</b> (of{' '}
        <M>{String.raw`B`}</M>) and <b>relative discriminant ideal</b> (of{' '}
        <M>{String.raw`A`}</M>) are defined similarly. (We won&rsquo;t use these ideas.)
      </p>
    </Section>
  )
}
