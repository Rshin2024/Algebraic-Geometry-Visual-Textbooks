import { Section, M, C, Expand, Exercise, Ref, Cite, RunIn } from '@/ui'
import { TrichotomyWidget } from './widgets'

export default function S1906() {
  return (
    <Section num="19.6" title="Curves of genus 2">
      <p id="n19.6.1">
        <RunIn>19.6.1. <em>The reason for leaving genus 1 for later.</em></RunIn> It might make most
        sense to jump to genus 1 at this point, but the theory of{' '}
        <C id="elliptic-curve">elliptic curves</C> is especially rich and subtle, so we will leave
        it for §19.9.
      </p>

      <p>
        In general, curves have quite different behaviors (topologically, arithmetically,
        geometrically) depending on whether <M>{String.raw`g = 0`}</M>,{' '}
        <M>{String.raw`g = 1`}</M>, or <M>{String.raw`g \geq 2`}</M>. This trichotomy extends to
        varieties of higher dimension. We already have some inkling of it in the case of curves.
        Arithmetically, genus 0 curves can have lots and lots of rational points, genus 1 curves can
        have lots of rational points, and by Faltings&rsquo; Theorem (Mordell&rsquo;s Conjecture)
        any curve of genus at least 2 has at most finitely many rational points. (Thus even before
        the proof of important cases of the Taniyama-Shimura conjecture{' '}
        <Cite k="Wi" at="TWi" />, and hence Fermat&rsquo;s Last Theorem, we knew that{' '}
        <M>{String.raw`x^n + y^n = z^n`}</M> in <M>{String.raw`\P^2`}</M> has at most finitely many
        rational solutions for <M>{String.raw`n \geq 4`}</M>, as such curves have genus{' '}
        <M>{String.raw`\binom{n-1}{2} > 1`}</M>, see <Ref to="/ch18#s18.6">(18.6.6.1)</Ref>.) In the
        language of differential geometry, <C id="riemann-surface">Riemann surfaces</C> of genus 0
        are positively curved, Riemann surfaces of genus 1 are flat, and Riemann surfaces of genus
        at least 2 are negatively curved. It is a fact that curves of genus at least 2 have finite{' '}
        <C id="automorphism">automorphism</C> groups (see{' '}
        <Ref to="/ch21#s21.7">§21.7.8</Ref>), while curves of genus 1 have one-dimensional
        automorphism groups, see Question 19.10.6), and the unique curve of genus 0 over an
        algebraically closed field has a three-dimensional automorphism group (see Exercises{' '}
        <Ref to="/ch16#n16.4.B">16.4.B</Ref> and <Ref to="/ch16#n16.4.C">16.4.C</Ref>). (See{' '}
        <Ref to="/ch21#n21.5.G">Exercise 21.5.G</Ref> for more on this issue.)
      </p>

      <Expand kind="widget" title="Three regimes, one dial">
        <p>
          Curvature, the dimension of the automorphism group, the supply of rational points and the
          moduli count all break at the same two places. Slide the genus and watch all four columns
          switch together.
        </p>
        <TrichotomyWidget />
      </Expand>

      <p id="n19.6.2">
        <RunIn>19.6.2. <em>Back to curves of genus 2.</em></RunIn>
      </p>

      <p>
        Over an algebraically closed field, we saw in §19.3 that there is only one genus 0 curve. In
        §19.5 we established that there are hyperelliptic curves of genus 2. How can we get a hold
        of curves of genus 2? For example, are they all hyperelliptic? &ldquo;How many&rdquo; are
        there? We now tackle these questions.
      </p>

      <p>
        Fix a curve <M>{String.raw`C`}</M> of genus <M>{String.raw`g = 2`}</M>. Then{' '}
        <M>{String.raw`\omega_C`}</M> is degree <M>{String.raw`2g-2 = 2`}</M>, and has 2 sections
        (Exercise 19.2.A). By Exercise 19.5.B, <M>{String.raw`\omega_C`}</M> is base-point-free, and
        thus induces a double cover <M>{String.raw`C \to \P^1`}</M> (unique up to automorphisms of{' '}
        <M>{String.raw`\P^1`}</M>, which we studied in Exercises{' '}
        <Ref to="/ch16#n16.4.B">16.4.B</Ref> and <Ref to="/ch16#n16.4.C">16.4.C</Ref>). Conversely,
        any double cover <M>{String.raw`C \to \P^1`}</M> arises from a degree 2 invertible sheaf
        with at least 2 sections. Hence if <M>{String.raw`g(C) = 2`}</M>, this invertible sheaf must
        be the dualizing sheaf, just because it is a degree <M>{String.raw`2g-2 = 2`}</M> line
        bundle with <M>{String.raw`g = 2`}</M> sections (or alternatively, by the easiest case of
        Proposition 19.5.6).
      </p>

      <p>
        Hence we have a natural bijection between genus 2 curves and genus 2 double covers of{' '}
        <M>{String.raw`\P^1`}</M> (up to automorphisms of <M>{String.raw`\P^1`}</M>). If the
        characteristic is not 2, the hyperelliptic Riemann-Hurwitz formula (Theorem 19.5.1) shows
        that the double cover is branched over <M>{String.raw`2g+2 = 6`}</M> geometric points. In
        particular, we have a &ldquo;three-dimensional space of genus 2 curves&rdquo;. This is not
        rigorous, but we can certainly show that there are an infinite number of genus 2 curves.
        Precisely:
      </p>

      <Exercise num="19.6.A">
        <p>
          Fix an algebraically closed field <M>{String.raw`k`}</M> of characteristic not 2. Show
          that there are an infinite number of (pairwise) non-isomorphic genus 2 curves over{' '}
          <M>{String.raw`k`}</M>.
        </p>
      </Exercise>

      <Exercise num="19.6.B">
        <p>
          Show that every genus 2 curve (over any field of characteristic not 2) has finite
          automorphism group.
        </p>
      </Exercise>
    </Section>
  )
}
