import { useState } from 'react'
import {
  M, MD, Section, Exercise, C, Expand, RunIn,
  WidgetFrame, Row, Slider, Toggle, Readout, Plot, ParamCurve, Dot, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** The multiplication table [x0,x1,x2] × [y0,y1] ↦ rank one 2×3 matrix. */
function SegreTableWidget() {
  const [x, setX] = useState([1, 2, 3])
  const [y, setY] = useState([1, 4])
  const set = (arr: number[], i: number, v: number, f: (a: number[]) => void) => {
    const c = arr.slice()
    c[i] = v
    f(c)
  }
  const table = [
    [x[0] * y[0], x[1] * y[0], x[2] * y[0]],
    [x[0] * y[1], x[1] * y[1], x[2] * y[1]],
  ]
  const firstRowZero = table[0].every((v) => v === 0)
  const recovered = firstRowZero ? table[1] : table[0]
  const minor = table[0][0] * table[1][1] - table[0][1] * table[1][0]
  return (
    <WidgetFrame
      title="The Segre multiplication table"
      onReset={() => { setX([1, 2, 3]); setY([1, 4]) }}
      caption={
        <>
          The image matrix always has rank one, and from it you can read back{' '}
          <M>{String.raw`[x_0,x_1,x_2]`}</M> (take the first nonzero row) and{' '}
          <M>{String.raw`[y_0,y_1]`}</M> (take the first nonzero column). That is precisely why the map
          is injective — and, scheme-theoretically, a closed embedding.
        </>
      }
    >
      <Row>
        {[0, 1, 2].map((i) => (
          <Slider
            key={`x${i}`}
            label={<M>{String.raw`x_${i}`}</M>}
            value={x[i]}
            onChange={(v) => set(x, i, v, setX)}
            min={-3}
            max={4}
          />
        ))}
      </Row>
      <Row>
        {[0, 1].map((j) => (
          <Slider
            key={`y${j}`}
            label={<M>{String.raw`y_${j}`}</M>}
            value={y[j]}
            onChange={(v) => set(y, j, v, setY)}
            min={-3}
            max={4}
          />
        ))}
      </Row>
      <table className="mx-auto my-2 border-collapse font-mono text-[13px]">
        <tbody>
          {table.map((row, r) => (
            <tr key={r}>
              {row.map((v, c) => (
                <td key={c} className="border border-stone-300 px-3 py-1 text-center text-stone-800">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Row>
        <Readout label="2×2 minor a₀₀a₁₁ − a₀₁a₁₀" value={minor} />
        <Readout label="rank" value={table.flat().every((v) => v === 0) ? 0 : 1} />
        <Readout label="recovered [x]" value={recovered.join(' : ')} />
      </Row>
    </WidgetFrame>
  )
}

/** P¹ × P¹ as the doubly ruled quadric surface. */
function QuadricRulingsWidget() {
  const [u0, setU0] = useState(0.6)
  const [v0, setV0] = useState(-0.9)
  const [both, setBoth] = useState(true)
  const px = (u: number, v: number) => 0.87 * (u - v)
  const py = (u: number, v: number) => 0.3 * (u + v) + 0.55 * u * v
  const R = 2
  return (
    <WidgetFrame
      title="P¹ ×k P¹ = the smooth quadric surface"
      onReset={() => { setU0(0.6); setV0(-0.9); setBoth(true) }}
      caption={
        <>
          The Segre embedding for <M>{String.raw`m=n=1`}</M> realizes{' '}
          <M>{String.raw`\P^1_k\times_k\P^1_k`}</M> as the quadric{' '}
          <M>{String.raw`a_{00}a_{11}-a_{01}a_{10}=0`}</M> in <M>{String.raw`\P^3_k`}</M>. The images
          of <M>{String.raw`\{x\}\times_k\P^1_k`}</M> and{' '}
          <M>{String.raw`\P^1_k\times_k\{y\}`}</M> are the two rulings of lines.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`x`}</M>} value={u0} onChange={setU0} min={-R} max={R} step={0.05} />
        <Slider label={<M>{String.raw`y`}</M>} value={v0} onChange={setV0} min={-R} max={R} step={0.05} />
        <Toggle label="show both rulings" value={both} onChange={setBoth} />
      </Row>
      <Plot xDomain={[-4.2, 4.2]} yDomain={[-3.4, 3.4]} height={280}>
        {Array.from({ length: 9 }, (_, i) => {
          const u = -R + (i * 2 * R) / 8
          return (
            <ParamCurve
              key={`u${i}`}
              x={(t) => px(u, t)}
              y={(t) => py(u, t)}
              t0={-R}
              t1={R}
              stroke="#d6d3d1"
              width={1}
            />
          )
        })}
        {both &&
          Array.from({ length: 9 }, (_, i) => {
            const v = -R + (i * 2 * R) / 8
            return (
              <ParamCurve
                key={`v${i}`}
                x={(t) => px(t, v)}
                y={(t) => py(t, v)}
                t0={-R}
                t1={R}
                stroke="#e7e5e4"
                width={1}
              />
            )
          })}
        <ParamCurve x={(t) => px(u0, t)} y={(t) => py(u0, t)} t0={-R} t1={R} stroke="#7c3aed" width={2.4} />
        <ParamCurve x={(t) => px(t, v0)} y={(t) => py(t, v0)} t0={-R} t1={R} stroke="#0d9488" width={2.4} />
        <Dot x={px(u0, v0)} y={py(u0, v0)} r={4.5} label="([x], [y])" />
        <Note x={-4} y={3}>violet: {'{x}'} × P¹ &nbsp;&nbsp; teal: P¹ × {'{y}'}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S06() {
  return (
    <Section num="9.6" title="Products of projective schemes: The Segre embedding">
      <p>
        We next describe products of <C id="projective-scheme">projective</C>{' '}
        <M>{String.raw`A`}</M>-schemes over <M>{String.raw`A`}</M>. (The case of greatest initial
        interest is if <M>{String.raw`A=k`}</M>.) To do this, we need only describe{' '}
        <M>{String.raw`\P^m_A\times_A\P^n_A`}</M>, because any projective <M>{String.raw`A`}</M>-scheme
        has a closed embedding in some <M>{String.raw`\P^m_A`}</M>, and closed embeddings behave well
        under base change, so if <M>{String.raw`X\hookrightarrow\P^m_A`}</M> and{' '}
        <M>{String.raw`Y\hookrightarrow\P^n_A`}</M> are closed embeddings, then{' '}
        <M>{String.raw`X\times_A Y\hookrightarrow\P^m_A\times_A\P^n_A`}</M> is also a closed embedding,
        cut out by the equations of <M>{String.raw`X`}</M> and <M>{String.raw`Y`}</M> (§9.2
        <strong>(3)</strong>). We will describe <M>{String.raw`\P^m_A\times_A\P^n_A`}</M>, and see that
        it too is a projective <M>{String.raw`A`}</M>-scheme. (Hence if <M>{String.raw`X`}</M> and{' '}
        <M>{String.raw`Y`}</M> are projective <M>{String.raw`A`}</M>-schemes, then their product{' '}
        <M>{String.raw`X\times_A Y`}</M> over <M>{String.raw`A`}</M> is also a projective{' '}
        <M>{String.raw`A`}</M>-scheme.)
      </p>
      <p>
        Before we do this, we will get some motivation from classical projective spaces (nonzero vectors
        modulo nonzero scalars, Exercise 4.4.F) in a special case. Our map will send{' '}
        <M>{String.raw`[x_0,x_1,x_2]\times[y_0,y_1]`}</M> to a point in <M>{String.raw`\P^5`}</M>, whose
        coordinates we think of as being entries in the “multiplication table”
      </p>
      <MD>{String.raw`\left[\begin{array}{ccc}
x_0y_0, & x_1y_0, & x_2y_0,\\
x_0y_1, & x_1y_1, & x_2y_1
\end{array}\right].`}</MD>
      <p>
        This is indeed a well-defined map of sets. Notice that the resulting matrix is rank one, and
        from the matrix, we can read off <M>{String.raw`[x_0,x_1,x_2]`}</M> and{' '}
        <M>{String.raw`[y_0,y_1]`}</M> up to scalars. For example, to read off the point{' '}
        <M>{String.raw`[x_0,x_1,x_2]\in\P^2`}</M>, we take the first row, unless it is all zero, in
        which case we take the second row. (They can’t both be all zero.) In conclusion: in classical
        projective geometry, given a point of <M>{String.raw`\P^m`}</M> and <M>{String.raw`\P^n`}</M>,
        we have produced a point in <M>{String.raw`\P^{mn+m+n}`}</M>, and from this point in{' '}
        <M>{String.raw`\P^{mn+m+n}`}</M>, we can recover the points of <M>{String.raw`\P^m`}</M> and{' '}
        <M>{String.raw`\P^n`}</M>.
      </p>

      <Expand kind="widget" title="Fill in the multiplication table">
        <p>
          Turn the coordinates and watch the <M>{String.raw`2\times 2`}</M> minors stay zero — and the
          original two points stay recoverable.
        </p>
        <SegreTableWidget />
      </Expand>

      <p>Suitably motivated, we return to algebraic geometry. We define a map</p>
      <MD>{String.raw`\P^m_A\times_A\P^n_A\to\P^{mn+m+n}_A`}</MD>
      <p>by</p>
      <MD>{String.raw`\begin{array}{rcl}
([x_0,\dots,x_m],[y_0,\dots,y_n]) & \mapsto & [z_{00},z_{01},\dots,z_{ij},\dots,z_{mn}]\\[2pt]
 & = & [x_0y_0,\,x_0y_1,\dots,x_iy_j,\dots x_my_n].
\end{array}`}</MD>
      <p>
        More explicitly, we consider the map from the affine open set{' '}
        <M>{String.raw`U_i\times V_j`}</M> (where <M>{String.raw`U_i=D(x_i)`}</M> and{' '}
        <M>{String.raw`V_j=D(y_j)`}</M>) to the affine open set{' '}
        <M>{String.raw`W_{ij}=D(z_{ij})`}</M> by
      </p>
      <MD>{String.raw`\left(x_{0/i},\dots,x_{m/i},y_{0/j},\dots,y_{n/j}\right)\mapsto\left(x_{0/i}y_{0/j},\dots,x_{i/i}y_{j/j},\dots,x_{m/i}y_{n/j}\right)`}</MD>
      <p>
        or, in terms of algebras, <M>{String.raw`z_{ab/ij}\mapsto x_{a/i}y_{b/j}`}</M>.
      </p>

      <Exercise num="9.6.A">
        <p>
          Check that these maps glue to give a well-defined morphism{' '}
          <M>{String.raw`\P^m_A\times_A\P^n_A\to\P^{mn+m+n}_A`}</M>.
        </p>
      </Exercise>

      <p>
        <RunIn>9.6.1.</RunIn> We next show that this morphism is a closed embedding. We can check this
        on an open cover of the target (the notion of being a closed embedding is affine-local, Exercise
        8.1.D). Let’s check this on the open set where <M>{String.raw`z_{ij}\neq 0`}</M>. The preimage
        of this open set in <M>{String.raw`\P^m_A\times\P^n_A`}</M> is the locus where{' '}
        <M>{String.raw`x_i\neq 0`}</M> and <M>{String.raw`y_j\neq 0`}</M>, i.e.,{' '}
        <M>{String.raw`U_i\times V_j`}</M>. As described above, the map of rings is given by{' '}
        <M>{String.raw`z_{ab/ij}\mapsto x_{a/i}y_{b/j}`}</M>; this is clearly a surjection, as{' '}
        <M>{String.raw`z_{aj/ij}\mapsto x_{a/i}`}</M> and{' '}
        <M>{String.raw`z_{ib/ij}\mapsto y_{b/j}`}</M>. (A generalization of this ad hoc description will
        be given in Exercise 16.4.D.)
      </p>
      <p>
        This map is called the <strong><C id="segre-embedding">Segre morphism</C></strong> or{' '}
        <strong>Segre embedding</strong>. If <M>{String.raw`A`}</M> is a field, the image is called the{' '}
        <strong>Segre variety</strong>.
      </p>

      <Exercise num="9.6.B">
        <p>
          Show that the Segre scheme (the image of the Segre embedding) is cut out
          (scheme-theoretically) by the equations corresponding to
        </p>
        <MD>{String.raw`\operatorname{rank}\begin{pmatrix}
a_{00} & \cdots & a_{0n}\\
\vdots & \ddots & \vdots\\
a_{m0} & \cdots & a_{mn}
\end{pmatrix}=1,`}</MD>
        <p>
          i.e., that all <M>{String.raw`2\times 2`}</M> minors vanish. Hint: suppose you have a
          polynomial in the <M>{String.raw`a_{ij}`}</M> that becomes zero upon the substitution{' '}
          <M>{String.raw`a_{ij}=x_iy_j`}</M>. Give a recipe for subtracting polynomials of the form
          “monomial times <M>{String.raw`2\times 2`}</M> minor” so that the end result is 0. (The
          analogous question for the <C id="veronese-embedding">Veronese embedding</C> in special cases
          is the content of Exercises 8.2.J and 8.2.L.)
        </p>
      </Exercise>

      <p>
        <RunIn>9.6.2. Important Example.</RunIn> Let’s consider the first nontrivial example, when{' '}
        <M>{String.raw`m=n=1`}</M>. We get{' '}
        <M>{String.raw`\P^1_k\times_k\P^1_k\hookrightarrow\P^3_k`}</M> (where <M>{String.raw`k`}</M> is
        a field). We get a single equation
      </p>
      <MD>{String.raw`\operatorname{rank}\begin{pmatrix}a_{00} & a_{01}\\ a_{10} & a_{11}\end{pmatrix}=1,`}</MD>
      <p>
        i.e., <M>{String.raw`a_{00}a_{11}-a_{01}a_{10}=0`}</M>. We again meet our old friend, the{' '}
        <C id="quadric-surface">quadric surface</C> (§8.2.9)! Hence: the smooth quadric surface{' '}
        <M>{String.raw`wz-xy=0`}</M> (Figure 8.2) is isomorphic to{' '}
        <M>{String.raw`\P^1_k\times_k\P^1_k`}</M>. Recall from Exercise 8.2.M that the quadric surface
        has two families (rulings) of lines. You may wish to check that one family of lines corresponds
        to the image of <M>{String.raw`\{x\}\times_k\P^1_k`}</M> as <M>{String.raw`x`}</M> varies, and
        the other corresponds to the image <M>{String.raw`\P^1_k\times_k\{y\}`}</M> as{' '}
        <M>{String.raw`y`}</M> varies.
      </p>
      <p>
        If <M>{String.raw`k`}</M> is an algebraically closed field of characteristic not 2, then by
        diagonalizability of quadratics (Exercise 5.4.J), all rank 4 (“full rank”) quadratics in 4
        variables are isomorphic, so all rank 4 quadric surfaces over an algebraically closed field of
        characteristic not 2 are isomorphic to <M>{String.raw`\P^1_k\times_k\P^1_k`}</M>.
      </p>
      <p>
        Note that this is not true over a field that is not algebraically closed. For example, over{' '}
        <M>{String.raw`\R`}</M>, <M>{String.raw`w^2+x^2+y^2+z^2=0`}</M> (in{' '}
        <M>{String.raw`\P^3_{\R}`}</M>) is not isomorphic to{' '}
        <M>{String.raw`\P^1_{\R}\times_{\R}\P^1_{\R}`}</M>. Reason: the former has no real points, while
        the latter has lots of real points.
      </p>

      <Expand kind="widget" title="Two rulings, one surface">
        <p>
          Move the two coordinates independently: one slider slides a line of the first ruling, the
          other a line of the second, and the point of{' '}
          <M>{String.raw`\P^1\times\P^1`}</M> is where they cross.
        </p>
        <QuadricRulingsWidget />
      </Expand>

      <p>
        You may wish to do the next two exercises in either order. The second can be used to show the
        first, but the first may give you insight into the second.
      </p>

      <Exercise num="9.6.C" title="a coordinate-free description of the Segre embedding">
        <p>
          Show that the Segre embedding can be interpreted as{' '}
          <M>{String.raw`\P V\times\P W\to\P(V\otimes W)`}</M> via the surjective map of{' '}
          <C id="graded-ring">graded rings</C>
        </p>
        <MD>{String.raw`\Sym^\bullet(V^\vee\otimes W^\vee)\ \twoheadrightarrow\ \oplus_{i=0}^{\infty}\left(\Sym^i V^\vee\right)\otimes\left(\Sym^i W^\vee\right)`}</MD>
        <p>“in the opposite direction”.</p>
      </Exercise>

      <Exercise
        num="9.6.D"
        title="a coordinate-free description of products of projective A-schemes in general"
      >
        <p>
          Suppose that <M>{String.raw`S_\bullet`}</M> and <M>{String.raw`T_\bullet`}</M> are finitely
          generated graded rings over <M>{String.raw`A`}</M>. Describe an isomorphism
        </p>
        <MD>{String.raw`(\Proj S_\bullet)\times_A(\Proj T_\bullet)\cong\Proj\oplus_{n=0}^{\infty}(S_n\otimes_A T_n)`}</MD>
        <p>
          (where hopefully the definition of multiplication in the graded ring{' '}
          <M>{String.raw`\oplus_{n=0}^{\infty}(S_n\otimes_A T_n)`}</M> is clear).
        </p>
      </Exercise>
    </Section>
  )
}
