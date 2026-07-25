import { M, Section, Theorem, C, Expand, Fig, RunIn, Cite, Ref } from '@/ui'
import { ConfigurationWidget, MinusOneCountWidget } from './widgets'

export default function S271() {
  return (
    <Section num="27.1" title="Introduction">
      <blockquote className="my-4 border-l-2 border-stone-300 pl-4 text-[15px] italic text-stone-700">
        <p>
          Wake an algebraic geometer in the dead of night, whispering: &ldquo;27&rdquo;. Chances
          are, he will respond: &ldquo;lines on a cubic surface&rdquo;.
        </p>
        <p className="not-italic text-stone-600">
          — R. Donagi and R. Smith, <Cite k="DS" /> <em>(on page 27, of course)</em>
        </p>
      </blockquote>

      <p>
        Since the middle of the nineteenth century, geometers have been entranced by the fact that
        there are 27 lines on every smooth <C id="cubic-surface">cubic surface</C>, and by the
        remarkable structure of the configuration of the lines. Their discovery by Cayley and Salmon
        in 1849 has been called the beginning of modern algebraic geometry,{' '}
        <Cite k="Do" at="p. 55" />.
      </p>

      <p>
        The reason so many people are bewitched by this fact is because it requires some magic, and
        this magic connects to many other things, including fundamental ideas we have discussed,
        other beautiful classical constructions (such as Pascal&rsquo;s Mystical Hexagon
        Theorem 19.4.4, the fact that most smooth quartic plane curves have 28 bitangents,
        exceptional <C id="lie-group">Lie groups</C>, . . . ), and many themes in modern algebraic
        geometry (<C id="deformation-theory">deformation theory</C>, intersection theory,
        enumerative geometry, arithmetic and diophantine questions, ...). It will be particularly
        pleasant for us, as it takes advantage of many of the things we have learned.
      </p>

      <p>
        You are now ready to be initiated into the secret fellowship of the twenty-seven lines.
      </p>

      <Theorem num="27.1.1">
        <p>
          <em>
            Every smooth cubic surface in{' '}
            <C id="projective-space"><M>{String.raw`\P^3_{\overline{k}}`}</M></C> has exactly 27
            lines.
          </em>
        </p>
      </Theorem>

      <p>Theorem 27.1.1 is closely related to the following.</p>

      <Theorem num="27.1.2">
        <p>
          <em>
            Every smooth cubic surface over <M>{String.raw`\overline{k}`}</M> is isomorphic to{' '}
            <M>{String.raw`\P^2`}</M> <C id="blow-up">blown up</C> at 6 points.
          </em>
        </p>
      </Theorem>

      <Fig id="27.1" />

      <Expand kind="widget" title="Turn the model over: who meets whom among the 27">
        <p>
          The plaster model in the photograph has all 27 lines scored into it, but from any one
          angle you can only follow a few of them. The combinatorics, though, is completely
          rigid — and once you know Theorem 27.1.2 you can name every line. Every line meets exactly
          ten others (Exercise 27.3.I), and the ten fall into five pairs; every disjoint pair of
          lines has exactly five common transversals (Exercise 27.3.J). Select a line below and
          watch the ten light up.
        </p>
        <ConfigurationWidget />
      </Expand>

      <p>
        There are many reasons why people consider these facts magical. First, there is the fact
        that there are <em>always</em> 27 lines. Unlike most questions in enumerative geometry,
        there are no weasel words such as &ldquo;a general cubic surface&rdquo; or &ldquo;most cubic
        surfaces&rdquo; or &ldquo;counted correctly&rdquo; — as in, &ldquo;every monic degree{' '}
        <M>{String.raw`d`}</M> polynomial has <M>{String.raw`d`}</M> roots — counted
        correctly&rdquo;. And somehow (and we will see how) it is precisely the{' '}
        <C id="smooth-over-a-field">smoothness</C> of the surface that makes it work.
      </p>

      <p>
        Second, there is the magic that you <em>always</em> get the blow-up of the plane at six
        points (<Ref to="/ch27#s27.4">§27.4</Ref>).
      </p>

      <p>
        Third, there is the magical incidence structure of the 27 lines, which relates to{' '}
        <M>{String.raw`E_6`}</M> in Lie theory. The <C id="weyl-group">Weyl group</C> of{' '}
        <M>{String.raw`E_6`}</M> is the symmetry group of the incidence structure (see
        Remark 27.3.5). In a natural way, the 27 lines form a basis of the 27-dimensional
        fundamental representation of <M>{String.raw`E_6`}</M>.
      </p>

      <Expand kind="widget" title="Where 27 comes from: 6 + 15 + 6">
        <p>
          Theorem 27.1.2 turns the count into bookkeeping. Blow up six points of the plane: you get
          six exceptional divisors; the fifteen lines joining two of the points survive as curves;
          and the six conics through five of the six points survive as well. Six plus fifteen plus
          six is twenty-seven, and no other curve on the surface is a line. The same bookkeeping,
          run for other numbers of points, produces the table of Weyl groups in Remark 27.4.4.
        </p>
        <MinusOneCountWidget />
      </Expand>

      <p>
        <RunIn>27.1.3. Structure of this chapter.</RunIn>
        Throughout this chapter, <M>{String.raw`X`}</M> will be a smooth cubic surface over an{' '}
        <C id="algebraically-closed-field">algebraically closed field</C>{' '}
        <M>{String.raw`\overline{k}`}</M>. In <Ref to="/ch27#s27.2">§27.2</Ref>, we establish some
        preliminary facts. In <Ref to="/ch27#s27.3">§27.3</Ref>, we prove Theorem 27.1.1. In{' '}
        <Ref to="/ch27#s27.4">§27.4</Ref>, we prove Theorem 27.1.2. We remark here that the only
        input that §27.4 needs from §27.3 is Exercise 27.3.J. This can be done directly by hand (see
        for example <Cite k="Rei" at="§7" />, <Cite k="Be" at="Thm. IV.13" />, or{' '}
        <Cite k="Sh" at="p. 246-7" />), and Theorem 27.1.2 readily implies Theorem 27.1.1, using
        Exercise 27.4.E. We would thus have another, shorter, proof of Theorem 27.1.1. The reason
        for giving the argument of §27.3 is that it is natural given what we have done so far, it
        gives you some glimpse of some ideas used more broadly in the subject (the key idea is that
        a map from one <C id="moduli-space">moduli space</C> to another is{' '}
        <C id="finite-morphism">finite</C> and <C id="flat-morphism">flat</C>), and it may help you
        further appreciate and digest the tools we have developed.
      </p>
    </Section>
  )
}
