import { useState, type ReactNode } from 'react'
import {
  M, MD, Section, Example, Exercise, C, Expand, RunIn,
  WidgetFrame, Row, Slider, Stepper, Readout, NumberLine,
  Plot, Axes, Dot, Note, Seg,
} from '@/ui'

/* ------------------------------------------------------------------ layout -- */

/** The book's two-row "open cover / trivialization and transition functions" table. */
function CoverTable({ cover, trivialization }: { cover: ReactNode; trivialization: ReactNode }) {
  return (
    <div className="my-5 grid grid-cols-1 items-center gap-y-2 text-[14px] sm:grid-cols-[max-content_1fr] sm:gap-x-8 sm:gap-y-5">
      <div className="text-stone-700">open cover</div>
      <div className="overflow-x-auto text-center">{cover}</div>
      <div className="text-stone-700">trivialization and transition functions</div>
      <div className="overflow-x-auto text-center">{trivialization}</div>
    </div>
  )
}

/* ----------------------------------------------------------------- widgets -- */

/**
 * Turn the crank on the gluing condition: a section of O(n) over U0 is a
 * polynomial f in x_{1/0}; over U1 it must become a *polynomial* g in x_{0/1}.
 */
function GluingWidget() {
  const [n, setN] = useState(1)
  const [deg, setDeg] = useState(1)

  const fTex = Array.from({ length: deg + 1 }, (_, i) => {
    const c = String.fromCharCode(97 + i) // a, b, c, ...
    return i === 0 ? c : i === 1 ? `${c}x_{1/0}` : `${c}x_{1/0}^{${i}}`
  }).join(' + ')

  const terms = Array.from({ length: deg + 1 }, (_, i) => ({
    coeff: String.fromCharCode(97 + i),
    exp: n - i,
  }))
  const gTex = terms
    .map(({ coeff, exp }) =>
      exp === 0 ? coeff : exp === 1 ? `${coeff}x_{0/1}` : `${coeff}x_{0/1}^{${exp}}`,
    )
    .join(' + ')

  const worst = n - deg
  const ok = worst >= 0
  const dim = n >= 0 ? n + 1 : 0

  return (
    <WidgetFrame
      title="Gluing a section of O(n) on P¹"
      onReset={() => { setN(1); setDeg(1) }}
      caption={
        <>
          Over <M>{String.raw`U_0`}</M> a section is any polynomial in <M>{String.raw`x_{1/0}`}</M>;
          crossing to <M>{String.raw`U_1`}</M> multiplies it by{' '}
          <M>{String.raw`x_{0/1}^{\,n} = x_{1/0}^{-n}`}</M>, which turns{' '}
          <M>{String.raw`x_{1/0}^{\,i}`}</M> into <M>{String.raw`x_{0/1}^{\,n-i}`}</M>. The result is
          a polynomial exactly when every exponent survives, i.e. when{' '}
          <M>{String.raw`\deg f \le n`}</M> — so the global sections are the polynomials of degree at
          most <M>{String.raw`n`}</M>, and there are <M>{String.raw`n+1`}</M> of them in a basis.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-3} max={5} />
        <Stepper label={<span>degree of <M>{String.raw`f`}</M></span>} value={deg} onChange={setDeg} min={0} max={6} />
      </Row>
      <div className="mt-3 space-y-1">
        <MD>{String.raw`f(x_{1/0}) = ${fTex}`}</MD>
        <MD>{String.raw`f(1/x_{0/1})\,x_{0/1}^{\,${n}} = ${gTex}`}</MD>
      </div>
      <Row>
        <Readout label="lowest exponent" value={worst} />
        <Readout label="a polynomial in x₀/₁?" value={ok ? 'yes' : 'no'} />
        <Readout label={<M>{String.raw`\dim\Gamma(\P^1,\sO(n))`}</M>} value={dim} />
      </Row>
      {!ok && (
        <p className="mt-2 text-[12.5px] text-rose-700">
          The term with <M>{String.raw`x_{0/1}^{\,${worst}}`}</M> has a pole at the point{' '}
          <M>{String.raw`x_{0/1}=0`}</M>, so this <M>{String.raw`f`}</M> does not extend: it is not a
          global section.
        </p>
      )}
    </WidgetFrame>
  )
}

/** The monomial basis of Γ(P¹, O(n)) as degree-n forms in x₀, x₁. */
function MonomialBasisWidget() {
  const [n, setN] = useState(3)
  const mons =
    n < 0
      ? []
      : Array.from({ length: n + 1 }, (_, i) => {
          const a = n - i, b = i
          const p = (v: string, e: number) => (e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`)
          return `${p('x_0', a)}${p('x_1', b)}` || '1'
        })
  return (
    <WidgetFrame
      title="Γ(P¹, O(n)) as degree-n forms"
      onReset={() => setN(3)}
      caption={
        <>
          Global sections of <M>{String.raw`\sO(n)`}</M> are the degree <M>{String.raw`n`}</M> part
          of <M>{String.raw`k[x_0,x_1]`}</M>. For <M>{String.raw`n<0`}</M> there is no such monomial
          at all, which is exactly why <M>{String.raw`\sO(-1)`}</M> has no nonzero global sections.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-3} max={7} />
        <Readout label="dimension" value={Math.max(n + 1, 0)} />
      </Row>
      <div className="mt-3 flex flex-wrap gap-2">
        {mons.length === 0 ? (
          <span className="text-[13px] italic text-stone-500">no monomials — the zero space</span>
        ) : (
          mons.map((m) => (
            <span key={m} className="rounded border border-stone-300 bg-white px-2 py-1 text-[13px]">
              <M>{String.raw`${m}`}</M>
            </span>
          ))
        )}
      </div>
    </WidgetFrame>
  )
}

/** dim_k Γ(P^m, O(n)) = binom(m+n, m), and its polynomiality in n. */
function BinomialWidget() {
  const [m, setM] = useState(2)
  const [n, setN] = useState(3)
  const binom = (a: number, b: number) => {
    if (b < 0 || a < 0 || b > a) return 0
    let r = 1
    for (let i = 0; i < b; i++) r = (r * (a - i)) / (i + 1)
    return Math.round(r)
  }
  // The polynomial (n+1)(n+2)...(n+m)/m!, valid for all n.
  const poly = (t: number) => {
    let r = 1
    for (let i = 1; i <= m; i++) r *= (t + i) / i
    return r
  }
  const yMax = Math.max(4, poly(7) * 1.1)
  return (
    <WidgetFrame
      title="Counting sections on Pᵐ"
      onReset={() => { setM(2); setN(3) }}
      caption={
        <>
          Dots are <M>{String.raw`\binom{m+n}{m} = \dim_k\Gamma(\P^m_k,\sO(n))`}</M>; the curve is
          the polynomial <M>{String.raw`(n+1)(n+2)\cdots(n+m)/m!`}</M>. They agree for{' '}
          <M>{String.raw`n \ge -m`}</M> and part company below that, where the honest dimension is{' '}
          <M>{String.raw`0`}</M> but the polynomial keeps going. That gap is the first hint that the
          Euler characteristic, not <M>{String.raw`h^0`}</M>, is the polynomial thing.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`m`}</M>} value={m} onChange={setM} min={1} max={5} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-6} max={7} />
        <Readout label={<M>{String.raw`\binom{m+n}{m}`}</M>} value={binom(m + n, m)} />
      </Row>
      <Plot xDomain={[-6.5, 7.5]} yDomain={[-yMax * 0.15, yMax]} height={230}>
        <Axes xLabel="n" ticks={false} />
        {Array.from({ length: 14 }, (_, i) => i - 6).map((t) => (
          <Dot key={t} x={t} y={binom(m + t, m)} r={t === n ? 5 : 3} fill={t === n ? '#7c3aed' : '#1c1917'} />
        ))}
        {Array.from({ length: 14 }, (_, i) => i - 6).map((t) => (
          <Dot key={`p${t}`} x={t} y={poly(t)} r={2} hollow fill="#0d9488" />
        ))}
        <Note x={-6} y={yMax * 0.92}>hollow = the polynomial, solid = the true dimension</Note>
        <Note x={-6} y={yMax * 0.78}>{`vertical scale: 0 … ${Math.round(yMax)}`}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Zeros and poles of a rational section of O(a+b−c) on P¹. */
function ZerosPolesWidget() {
  const [a, setA] = useState(4)
  const [b, setB] = useState(1)
  const [c, setC] = useState(7)
  const deg = a + b - c
  const num = (v: string, e: number) => (e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`)
  const top = `${num('x_0', a)}${num('(x_1+x_0)', b)}` || '1'
  const tex = c === 0 ? top : String.raw`\dfrac{${top}}{${num('x_1', c)}}`
  const pts = [
    { at: 0.15, label: <>{`+${a} at [0:1]`}</>, kind: 'closed' as const },
    { at: 0.5, label: <>{`+${b} at [1:−1]`}</>, kind: 'closed' as const },
    { at: 0.85, label: <>{`−${c} at [1:0]`}</>, kind: 'closed' as const },
  ]
  return (
    <WidgetFrame
      title="Where a rational section of O(d) vanishes"
      onReset={() => { setA(4); setB(1); setC(7) }}
      caption={
        <>
          A ratio of forms of degrees <M>{String.raw`a+b`}</M> and <M>{String.raw`c`}</M> is a
          rational section of <M>{String.raw`\sO(a+b-c)`}</M>. Every zero and pole is a point of{' '}
          <M>{String.raw`\P^1`}</M>, and the orders always add up to the degree — the running total
          below is the arithmetic behind &ldquo;line bundles are codimension 1 information&rdquo;.
        </>
      }
    >
      <Row>
        <Slider label={<span>order of <M>{String.raw`x_0`}</M></span>} value={a} onChange={setA} min={0} max={8} />
        <Slider label={<span>order of <M>{String.raw`x_1+x_0`}</M></span>} value={b} onChange={setB} min={0} max={8} />
        <Slider label={<span>order of <M>{String.raw`x_1`}</M> (pole)</span>} value={c} onChange={setC} min={0} max={8} />
      </Row>
      <MD>{String.raw`s = ${tex} \qquad \text{a rational section of } \sO(${deg})`}</MD>
      <NumberLine points={pts} label={<>P¹</>} />
      <Row>
        <Readout label="div s" value={`${a}[0:1] + ${b}[1:−1] − ${c}[1:0]`} />
        <Readout label="total degree" value={deg} />
      </Row>
    </WidgetFrame>
  )
}

/** The two-chart picture of P¹ with the overlap where the transition function lives. */
function ChartsWidget() {
  const [n, setN] = useState(1)
  const [t, setT] = useState(1.5)
  const g = Math.pow(1 / t, n) // value of the transition function x_{0/1}^n at x_{1/0} = t
  return (
    <WidgetFrame
      title="Two charts, one transition function"
      onReset={() => { setN(1); setT(1.5) }}
      caption={
        <>
          The point with <M>{String.raw`x_{1/0}=t`}</M> in the chart <M>{String.raw`U_0`}</M> is the
          point with <M>{String.raw`x_{0/1}=1/t`}</M> in the chart <M>{String.raw`U_1`}</M>. A
          section recorded as the number <M>{String.raw`f(t)`}</M> in the first chart is recorded as{' '}
          <M>{String.raw`f(t)\cdot t^{-n}`}</M> in the second. Take <M>{String.raw`n=0`}</M> and the
          two records agree: that is the structure sheaf.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={-3} max={3} />
        <Slider label={<M>{String.raw`x_{1/0}=t`}</M>} value={t} onChange={setT} min={0.25} max={4} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-0.5, 4.5]} yDomain={[-1.2, 1.6]} height={190}>
        <Seg from={[0, 0.6]} to={[4.3, 0.6]} stroke="#7c3aed" width={3} />
        <Seg from={[0.2, -0.4]} to={[4.4, -0.4]} stroke="#0d9488" width={3} />
        <Note x={-0.4} y={1.05} fill="#6d28d9">U0 = Spec k[x1/0]</Note>
        <Note x={-0.4} y={-0.95} fill="#0f766e">U1 = Spec k[x0/1]</Note>
        <Dot x={t} y={0.6} r={5} fill="#7c3aed" label={`t = ${t.toFixed(2)}`} />
        <Dot x={1 / t} y={-0.4} r={5} fill="#0d9488" label={`1/t = ${(1 / t).toFixed(2)}`} labelDy={16} />
        <Seg from={[t, 0.6]} to={[1 / t, -0.4]} stroke="#a8a29e" dash="4 3" arrow />
      </Plot>
      <Row>
        <Readout label="transition factor (x0/1)^n" value={Number.isFinite(g) ? g.toFixed(3) : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* ----------------------------------------------------------------- section -- */

export default function S141() {
  return (
    <Section num="14.1" title="Some line bundles on projective space">
      <p>
        We now describe an important family of <C id="invertible-sheaf">invertible sheaves</C> on{' '}
        <C id="projective-space">projective space</C> over a <C id="field">field</C>{' '}
        <M>{String.raw`k`}</M>.
      </p>

      <p>
        As a warm-up, we begin with the invertible sheaf <M>{String.raw`\sO_{\P^1_k}(1)`}</M> on{' '}
        <M>{String.raw`\P^1_k = \Proj k[x_0,x_1]`}</M>. The subscript <M>{String.raw`\P^1_k`}</M>{' '}
        refers to the space on which the sheaf lives, and is often omitted when it is clear from the
        context. We describe the invertible sheaf <M>{String.raw`\sO(1)`}</M> using{' '}
        <C id="transition-functions">transition functions</C>. It is trivial on the usual{' '}
        <C id="affine-open-set">affine open sets</C>{' '}
        <M>{String.raw`U_0 = D(x_0) = \Spec k[x_{1/0}]`}</M> and{' '}
        <M>{String.raw`U_1 = D(x_1) = \Spec k[x_{0/1}]`}</M>. (We continue to use the convention{' '}
        <M>{String.raw`x_{i/j}`}</M> for describing coordinates on patches of projective space, see
        §4.4.9.) Thus the data of a section over <M>{String.raw`U_0`}</M> is a polynomial in{' '}
        <M>{String.raw`x_{1/0}`}</M>. The transition function from <M>{String.raw`U_0`}</M> to{' '}
        <M>{String.raw`U_1`}</M> is multiplication by{' '}
        <M>{String.raw`x_{0/1} = x_{1/0}^{-1}`}</M>. The transition function from{' '}
        <M>{String.raw`U_1`}</M> to <M>{String.raw`U_0`}</M> is hence multiplication by{' '}
        <M>{String.raw`x_{1/0} = x_{0/1}^{-1}`}</M>.
      </p>

      <p>This information is summarized below:</p>

      <CoverTable
        cover={<M>{String.raw`U_0 = \Spec k[x_{1/0}] \qquad\quad U_1 = \Spec k[x_{0/1}]`}</M>}
        trivialization={
          <M>{String.raw`k[x_{1/0}]\;\begin{array}{c}\xrightarrow{\ \times x_{0/1} = x_{1/0}^{-1}\ }\\ \xleftarrow[\ \times x_{1/0} = x_{0/1}^{-1}\ ]{}\end{array}\;k[x_{0/1}]`}</M>
        }
      />

      <Expand kind="widget" title="Two charts and the factor that glues them">
        <p>
          A line bundle on <M>{String.raw`\P^1`}</M> is nothing but a rule for translating between
          the two coordinate charts. Slide the point around the overlap and watch the same section
          get two different numerical records.
        </p>
        <ChartsWidget />
      </Expand>

      <p>
        To test our understanding, let&rsquo;s compute the{' '}
        <C id="global-sections">global sections</C> of <M>{String.raw`\sO(1)`}</M>. This will
        generalize our hands-on calculation that{' '}
        <M>{String.raw`\Gamma(\P^1_k,\sO_{\P^1_k}) \iso k`}</M> (Example 4.4.6). A global section is
        a polynomial <M>{String.raw`f(x_{1/0}) \in k[x_{1/0}]`}</M> and a polynomial{' '}
        <M>{String.raw`g(x_{0/1}) \in k[x_{0/1}]`}</M> such that{' '}
        <M>{String.raw`f(1/x_{0/1})x_{0/1} = g(x_{0/1})`}</M>. A little thought will show that{' '}
        <M>{String.raw`f`}</M> must be linear: <M>{String.raw`f(x_{1/0}) = ax_{1/0} + b`}</M>, and
        hence <M>{String.raw`g(x_{0/1}) = a + bx_{0/1}`}</M>. Thus
      </p>

      <MD>{String.raw`\dim \Gamma(\P^1_k, \sO(1)) = 2 \neq 1 = \dim \Gamma(\P^1_k, \sO).`}</MD>

      <p>
        Thus <M>{String.raw`\sO(1)`}</M> is not isomorphic to <M>{String.raw`\sO`}</M>, and we have
        constructed our first (proved) example of a nontrivial{' '}
        <C id="line-bundle">line bundle</C>!
      </p>

      <p>
        We next define more generally <M>{String.raw`\sO_{\P^1_k}(n)`}</M> on{' '}
        <M>{String.raw`\P^1_k`}</M>. It is defined in the same way, except that the transition
        functions are the <M>{String.raw`n`}</M>th powers of those for <M>{String.raw`\sO(1)`}</M>.
      </p>

      <CoverTable
        cover={<M>{String.raw`U_0 = \Spec k[x_{1/0}] \qquad\quad U_1 = \Spec k[x_{0/1}]`}</M>}
        trivialization={
          <M>{String.raw`k[x_{1/0}]\;\begin{array}{c}\xrightarrow{\ \times x_{0/1}^{\,n} = x_{1/0}^{-n}\ }\\ \xleftarrow[\ \times x_{1/0}^{\,n} = x_{0/1}^{-n}\ ]{}\end{array}\;k[x_{0/1}]`}</M>
        }
      />

      <Expand kind="widget" title="Turn the crank: which polynomials survive the crossing?">
        <p>
          The whole content of <M>{String.raw`\sO(n)`}</M> sits in one exponent. Choose{' '}
          <M>{String.raw`n`}</M> and the degree of <M>{String.raw`f`}</M>, and watch the crossing to
          the other chart raise or lower every exponent by <M>{String.raw`n`}</M>. A section is
          global exactly when nothing falls below zero.
        </p>
        <GluingWidget />
      </Expand>

      <p>
        In particular, thanks to the explicit transition functions, we see that{' '}
        <M>{String.raw`\sO(n) = \sO(1)^{\tensor n}`}</M> (with the obvious meaning if{' '}
        <M>{String.raw`n`}</M> is negative:{' '}
        <M>{String.raw`(\sO(1)^{\tensor(-n)})^\vee`}</M>). Clearly also{' '}
        <M>{String.raw`\sO(m) \tensor \sO(n) = \sO(m+n)`}</M>.
      </p>

      <Exercise num="14.1.A" title="important">
        Show that <M>{String.raw`\dim\Gamma(\P^1,\sO(n)) = n+1`}</M> if{' '}
        <M>{String.raw`n \ge 0`}</M>, and <M>{String.raw`0`}</M> otherwise.
      </Exercise>

      <Expand kind="widget" title="The monomial basis, one slider">
        <MonomialBasisWidget />
      </Expand>

      <Example num="14.1.1">
        Long ago (in Exercise 2.6.J(a)), we warned that{' '}
        <C id="sheafification">sheafification</C> was necessary when tensoring{' '}
        <M>{String.raw`\sO_X`}</M>-<C id="module">modules</C>: if <M>{String.raw`\sF`}</M> and{' '}
        <M>{String.raw`\sG`}</M> are two <M>{String.raw`\sO_X`}</M>-modules on a{' '}
        <C id="ringed-space">ringed space</C>, then it is not necessarily true that{' '}
        <M>{String.raw`\sF(X) \tensor_{\sO_X(X)} \sG(X) \iso (\sF \tensor \sG)(X)`}</M>. We now have
        an example: let <M>{String.raw`X = \P^1_k`}</M>, <M>{String.raw`\sF = \sO(1)`}</M>,{' '}
        <M>{String.raw`\sG = \sO(-1)`}</M>, and use the fact that <M>{String.raw`\sO(-1)`}</M> has
        no nonzero global sections.
      </Example>

      <Exercise num="14.1.B">
        Show that if <M>{String.raw`m \neq n`}</M>, then{' '}
        <M>{String.raw`\sO(m) \ncong \sO(n)`}</M>. Hence conclude that we have an injection of
        groups <M>{String.raw`\Z \into \Pic \P^1_k`}</M> given by{' '}
        <M>{String.raw`n \mapsto \sO(n)`}</M>.
      </Exercise>

      <p>
        It is useful to identify the global sections of <M>{String.raw`\sO(n)`}</M> with the
        homogeneous polynomials of degree <M>{String.raw`n`}</M> in <M>{String.raw`x_0`}</M> and{' '}
        <M>{String.raw`x_1`}</M>, i.e., with the degree <M>{String.raw`n`}</M> part of{' '}
        <M>{String.raw`k[x_0,x_1]`}</M> (cf. §14.1.2 for the generalization to{' '}
        <M>{String.raw`\P^m`}</M>). Can you see this from your solution to Exercise 14.1.A? We will
        see that this identification is natural in many ways. For example, you can show that the
        definition of <M>{String.raw`\sO(n)`}</M> doesn&rsquo;t depend on a choice of affine cover,
        and this polynomial description is also independent of cover. (For this, see Example 4.5.12;
        you can later compare this to Exercise 28.1.M.) As an immediate check of the usefulness of
        this point of view, ask yourself: where does the section{' '}
        <M>{String.raw`x_0^3 - x_0x_1^2`}</M> of <M>{String.raw`\sO(3)`}</M> vanish? The section{' '}
        <M>{String.raw`x_0 + x_1`}</M> of <M>{String.raw`\sO(1)`}</M> can be multiplied by the
        section <M>{String.raw`x_0^2`}</M> of <M>{String.raw`\sO(2)`}</M> to get a section of{' '}
        <M>{String.raw`\sO(3)`}</M>. Which one? Where does the rational section{' '}
        <M>{String.raw`x_0^4(x_1+x_0)/x_1^7`}</M> of <M>{String.raw`\sO(-2)`}</M> have zeros and
        poles, and to what order? (We saw the notion of zeros and poles in Definition 12.5.7, and
        will meet them again in §14.2, but you should intuitively answer these questions already.)
      </p>

      <Expand kind="widget" title="Zeros, poles, and the degree that never changes">
        <p>
          The three questions in the paragraph above are all the same question. Set the orders of
          vanishing along <M>{String.raw`x_0`}</M>, <M>{String.raw`x_1+x_0`}</M> and{' '}
          <M>{String.raw`x_1`}</M> and read off which <M>{String.raw`\sO(d)`}</M> you have landed
          in. The book&rsquo;s own example is the starting position.
        </p>
        <ZerosPolesWidget />
      </Expand>

      <p>
        We now define the invertible sheaf <M>{String.raw`\sO_{\P^m_k}(n)`}</M> on the projective
        space <M>{String.raw`\P^m_k`}</M>. On the usual affine open set{' '}
        <M>{String.raw`U_i = \Spec k[x_{0/i},\dots,x_{m/i}]/(x_{i/i}-1) = \Spec A_i`}</M>, it is
        trivial, so sections (as an <M>{String.raw`A_i`}</M>-module) are isomorphic to{' '}
        <M>{String.raw`A_i`}</M>. The transition function from <M>{String.raw`U_i`}</M> to{' '}
        <M>{String.raw`U_j`}</M> is multiplication by{' '}
        <M>{String.raw`x_{i/j}^{\,n} = x_{j/i}^{-n}`}</M>.
      </p>

      <MD>{String.raw`U_i = \Spec k[x_{0/i},\dots,x_{m/i}]/(x_{i/i}-1) \qquad U_j = \Spec k[x_{0/j},\dots,x_{m/j}]/(x_{j/j}-1)`}</MD>

      <MD>{String.raw`k[x_{0/i},\dots,x_{m/i}]/(x_{i/i}-1)\;\begin{array}{c}\xrightarrow{\ \times x_{i/j}^{\,n} = x_{j/i}^{-n}\ }\\ \xleftarrow[\ \times x_{j/i}^{\,n} = x_{i/j}^{-n}\ ]{}\end{array}\;k[x_{0/j},\dots,x_{m/j}]/(x_{j/j}-1)`}</MD>

      <p>
        Note that these transition functions clearly satisfy the{' '}
        <C id="cocycle-condition">cocycle condition</C>.
      </p>

      <Exercise num="14.1.C" title="essential; cf. Exercise 8.2.K">
        Show that{' '}
        <M>{String.raw`\dim_k \Gamma(\P^m_k, \sO_{\P^m_k}(n)) = \binom{m+n}{m}`}</M>.
      </Exercise>

      <p>
        <RunIn>14.1.2.</RunIn> As in the case of <M>{String.raw`\P^1`}</M>, sections of{' '}
        <M>{String.raw`\sO(n)`}</M> on <M>{String.raw`\P^m_k`}</M> are naturally identified with
        homogeneous degree <M>{String.raw`n`}</M> polynomials in our <M>{String.raw`m+1`}</M>{' '}
        variables. (Important question: Do you see why? Can you work out this dictionary?) Thus{' '}
        <M>{String.raw`x + y + 2z`}</M> is a section of <M>{String.raw`\sO(1)`}</M> on{' '}
        <M>{String.raw`\P^2`}</M>. It isn&rsquo;t a function, but we know where this section vanishes
        — precisely where <M>{String.raw`x + y + 2z = 0`}</M>.
      </p>

      <p>
        Also, notice that for fixed <M>{String.raw`m`}</M>, <M>{String.raw`\binom{m+n}{m}`}</M> is a
        polynomial in <M>{String.raw`n`}</M> of degree <M>{String.raw`m`}</M>{' '}
        <em>for <M>{String.raw`n \ge 0`}</M></em> (or better: for <M>{String.raw`n \ge -m`}</M>).
        This should be telling you that this function &ldquo;wants to be a polynomial,&rdquo; but
        won&rsquo;t succeed without assistance. We will later define{' '}
        <M>{String.raw`h^0(\P^m_k,\sO(n)) := \dim_k \Gamma(\P^m_k, \sO(n))`}</M>, and later still we
        will define higher <C id="sheaf-cohomology">cohomology groups</C>, and we will define the{' '}
        <em><C id="euler-characteristic">Euler characteristic</C></em>{' '}
        <M>{String.raw`\chi(\P^m_k,\sO(n)) := \sum_{i=0}^{\infty} (-1)^i h^i(\P^m_k,\sO(n))`}</M>{' '}
        (cohomology will vanish in degree higher than <M>{String.raw`m`}</M>). We will discover the
        moral that the Euler characteristic is better-behaved than <M>{String.raw`h^0`}</M>, and so
        we should now suspect (and later prove, see Theorem 18.1.3, Remark r:preproof, and Exercise
        18.3.B) that this polynomial is in fact the Euler characteristic, and the reason that it
        agrees with <M>{String.raw`h^0`}</M> for <M>{String.raw`n \ge 0`}</M> is because all the
        other cohomology groups should vanish.
      </p>

      <Expand kind="widget" title="Where the binomial coefficient stops being a polynomial">
        <p>
          Two rules for the same numbers: the honest count of monomials, and the polynomial{' '}
          <M>{String.raw`(n+1)\cdots(n+m)/m!`}</M>. Watch where they separate, and note that they
          separate on exactly the range where the higher cohomology of{' '}
          <M>{String.raw`\sO(n)`}</M> is nonzero.
        </p>
        <BinomialWidget />
      </Expand>

      <p>
        We finally note that we can define <M>{String.raw`\sO(n)`}</M> on{' '}
        <M>{String.raw`\P^m_A`}</M> for any <C id="ring">ring</C> <M>{String.raw`A`}</M>: the above
        definition applies without change.
      </p>

      <p>
        <RunIn>
          14.1.3. These are the only line bundles on <M>{String.raw`\P^m_k`}</M>.
        </RunIn>
      </p>

      <p>
        Suppose that <M>{String.raw`k`}</M> is a field. We will see in §14.2.9 that these{' '}
        <M>{String.raw`\sO(n)`}</M> are the only invertible sheaves on{' '}
        <M>{String.raw`\P^m_k`}</M>. The next Exercise shows this when <M>{String.raw`m = 1`}</M>,
        although this approach will soon be trumped.
      </p>

      <Exercise num="14.1.D">
        Show that every invertible sheaf on <M>{String.raw`\P^1_k`}</M> is of the form{' '}
        <M>{String.raw`\sO(n)`}</M> for some <M>{String.raw`n`}</M>. Hint: use the classification of
        finitely generated modules over a{' '}
        <C id="principal-ideal-domain">principal ideal domain</C> (Remark 12.5.14) to show that all
        invertible sheaves on <M>{String.raw`\A^1_k`}</M> are trivial (a special case of Exercise
        13.2.C). Reduce to determining possible transition functions between the two open subsets in
        the standard cover of <M>{String.raw`\P^1_k`}</M>.
      </Exercise>

      <p>
        Caution: there can exist invertible sheaves on <M>{String.raw`\P^1_A`}</M> not of the form{' '}
        <M>{String.raw`\sO(n)`}</M>. You may later be able to think of examples. (Hints to find an
        example for when you know more: what if <M>{String.raw`\Spec A`}</M> is disconnected? Or if
        that leads to too silly an example, what if <M>{String.raw`\Spec A`}</M> has nontrivial
        invertible sheaves?)
      </p>
    </Section>
  )
}
