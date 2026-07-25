import { useState } from 'react'
import {
  Section, M, MD, EqTag, C, Expand, Definition, Theorem, Exercise, Remark, Proof, RunIn, Ref, Cite,
  WidgetFrame, Row, Slider, Toggle, Choice, Readout, Plot, Axes, Curve, ParamCurve,
  Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ widgets */

/** Sweep a line across a conic and watch the "bad" positions (tangency). */
function BertiniSweepWidget() {
  const [theta, setTheta] = useState(0.6)
  const [c, setC] = useState(0.4)
  const [showDual, setShowDual] = useState(true)
  // line: cos θ · x + sin θ · y = c, conic: x² + y² = 1
  const dist = Math.abs(c)
  const tangent = Math.abs(dist - 1) < 0.035
  const misses = dist > 1
  const nx = Math.cos(theta), ny = Math.sin(theta)
  // parametrise the line
  const lx = (t: number) => nx * c - ny * t
  const ly = (t: number) => ny * c + nx * t
  return (
    <WidgetFrame
      title="Which hyperplanes are bad?"
      onReset={() => { setTheta(0.6); setC(0.4); setShowDual(true) }}
      caption={
        <>
          <M>{String.raw`X`}</M> is the smooth conic <M>{String.raw`x^2+y^2=1`}</M> and{' '}
          <M>{String.raw`H`}</M> a line. Almost every line meets{' '}
          <M>{String.raw`X`}</M> in two reduced points, and{' '}
          <M>{String.raw`H \cap X`}</M> is smooth. The bad lines are exactly the tangent ones, and
          they form a one-dimensional family inside the two-dimensional dual space — a closed subset
          of dimension <M>{String.raw`n-1`}</M>, precisely as in the proof of Bertini’s
          Theorem 12.4.2. The complement is dense and open.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`\theta`}</M>} value={theta} onChange={setTheta} min={0} max={Math.PI} step={0.02} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`c`}</M>} value={c} onChange={setC} min={-1.6} max={1.6} step={0.01} format={(v) => v.toFixed(2)} />
        <Toggle label="show the dual picture" value={showDual} onChange={setShowDual} />
      </Row>
      <Row>
        <Readout label="H ∩ X" value={misses ? 'empty' : tangent ? 'one non-reduced point' : 'two reduced points'} />
        <Readout label="H ∩ X smooth?" value={tangent ? 'NO — H is bad' : 'yes'} />
      </Row>
      <Plot xDomain={[-1.8, 1.8]} yDomain={[-1.8, 1.8]} height={240}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={(t) => Math.cos(t)} y={(t) => Math.sin(t)} t0={0} t1={2 * Math.PI} closed />
        <Seg from={[lx(-2.5), ly(-2.5)]} to={[lx(2.5), ly(2.5)]} stroke={tangent ? '#e11d48' : '#0d9488'} width={2} />
        {!misses && !tangent && (
          <>
            <Dot x={lx(Math.sqrt(1 - c * c))} y={ly(Math.sqrt(1 - c * c))} r={3.5} />
            <Dot x={lx(-Math.sqrt(1 - c * c))} y={ly(-Math.sqrt(1 - c * c))} r={3.5} />
          </>
        )}
        {tangent && <Dot x={nx * c} y={ny * c} r={4.5} fill="#e11d48" />}
      </Plot>
      {showDual && (
        <>
          <p className="mt-1 text-[12.5px] text-stone-600">
            The dual plane: each line is the point <M>{String.raw`(\theta, c)`}</M>. The two red
            curves <M>{String.raw`c = \pm 1`}</M> are the dual variety of the conic — the bad locus.
          </p>
          <Plot xDomain={[0, Math.PI]} yDomain={[-1.6, 1.6]} height={150}>
            <Axes xLabel="θ" yLabel="c" />
            <Curve f={() => 1} stroke="#e11d48" />
            <Curve f={() => -1} stroke="#e11d48" />
            <Dot x={theta} y={c} r={4} fill={tangent ? '#e11d48' : '#0d9488'} />
          </Plot>
        </>
      )}
    </WidgetFrame>
  )
}

/** The incidence variety I ⊂ P^n × P^{n∨}. */
function IncidenceWidget() {
  const [n, setN] = useState(2)
  const [d, setD] = useState(1)
  return (
    <WidgetFrame
      title="Dimension count for Z → X"
      onReset={() => { setN(2); setD(1) }}
      caption={
        <>
          For each closed point <M>{String.raw`p \in X`}</M> the hyperplanes that are bad at{' '}
          <M>{String.raw`p`}</M> satisfy <M>{String.raw`d+1`}</M> linear conditions, so they form a
          projective space of dimension <M>{String.raw`n-d-1`}</M>. Adding the{' '}
          <M>{String.raw`d`}</M> dimensions of <M>{String.raw`X`}</M> gives{' '}
          <M>{String.raw`\dim Z \leq n-1`}</M>, which is one less than{' '}
          <M>{String.raw`\dim \P^{n\vee} = n`}</M> — hence a dense open complement.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={6} />
        <Slider label={<M>{String.raw`d = \dim X`}</M>} value={d} onChange={setD} min={0} max={Math.max(0, n - 1)} />
      </Row>
      <Row>
        <Readout label="linear conditions on H" value={d + 1} />
        <Readout label="dim W_p" value={Math.max(-1, n - d - 1)} />
        <Readout label="dim Z ≤ d + (n−d−1)" value={n - 1} />
        <Readout label="dim P^n∨" value={n} />
      </Row>
      <Plot xDomain={[-0.4, 6.4]} yDomain={[-0.4, 2.6]} height={150}>
        <Seg from={[0, 2]} to={[n, 2]} stroke="#0d9488" width={9} />
        <Note x={-0.35} y={2.25}>dim P^n∨ = {n}</Note>
        <Seg from={[0, 0.7]} to={[Math.max(0, n - 1), 0.7]} stroke="#7c3aed" width={9} />
        <Note x={-0.35} y={0.95}>dim (image of Z) ≤ {n - 1}</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The dual conic: tangent lines to a conic form a conic in the dual plane. */
function DualConicWidget() {
  const [t, setT] = useState(0.8)
  const px = Math.cos(t), py = Math.sin(t)
  return (
    <WidgetFrame
      title="The dual of a smooth conic is a smooth conic"
      onReset={() => setT(0.8)}
      caption={
        <>
          The tangent line to <M>{String.raw`x^2+y^2=1`}</M> at{' '}
          <M>{String.raw`(\cos t, \sin t)`}</M> is{' '}
          <M>{String.raw`x\cos t + y \sin t = 1`}</M>, whose coefficient vector is{' '}
          <M>{String.raw`[\cos t : \sin t : -1]`}</M> — again a conic in the dual plane
          (Exercise 12.4.E). So a general point of the plane lies on exactly two tangent lines: a
          general line in the dual plane meets the dual conic twice.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={0} max={2 * Math.PI} step={0.02} format={(v) => v.toFixed(2)} />
        <Readout label="point of tangency" value={`(${px.toFixed(2)}, ${py.toFixed(2)})`} />
        <Readout label="tangent line" value={`${px.toFixed(2)}x + ${py.toFixed(2)}y = 1`} />
      </Row>
      <Plot xDomain={[-2.2, 2.2]} yDomain={[-2.2, 2.2]} height={240}>
        <Axes grid xLabel="x" yLabel="y" />
        <ParamCurve x={(u) => Math.cos(u)} y={(u) => Math.sin(u)} t0={0} t1={2 * Math.PI} closed />
        {Array.from({ length: 24 }, (_, i) => {
          const u = (i * 2 * Math.PI) / 24
          const cx = Math.cos(u), cy = Math.sin(u)
          return (
            <Seg
              key={i}
              from={[cx - 2.4 * cy, cy + 2.4 * cx]}
              to={[cx + 2.4 * cy, cy - 2.4 * cx]}
              stroke="#d6d3d1"
              width={1}
            />
          )
        })}
        <Seg from={[px - 2.4 * py, py + 2.4 * px]} to={[px + 2.4 * py, py - 2.4 * px]} stroke="#0d9488" width={2.2} />
        <Dot x={px} y={py} />
      </Plot>
    </WidgetFrame>
  )
}

/** The 1, 2, 4, 4, 2, 1 characteristic numbers of conics. */
function ConicCountWidget() {
  const [i, setI] = useState(0)
  const counts = [1, 2, 4, 4, 2, 1]
  return (
    <WidgetFrame
      title="1, 2, 4, 4, 2, 1"
      onReset={() => setI(0)}
      caption={
        <>
          The number of smooth conics through <M>{String.raw`i`}</M> general points and tangent to{' '}
          <M>{String.raw`5-i`}</M> general lines (Exercise 12.4.F). The palindrome is the duality
          between the conic and its dual conic: exchanging points for lines exchanges{' '}
          <M>{String.raw`i`}</M> with <M>{String.raw`5-i`}</M>.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`i`}</M>} value={i} onChange={setI} min={0} max={5} />
        <Readout label="points" value={i} />
        <Readout label="tangent lines" value={5 - i} />
        <Readout label="number of conics" value={counts[i]} />
      </Row>
      <div className="mt-1 flex justify-center gap-1">
        {counts.map((c, j) => (
          <span
            key={j}
            className={`w-12 rounded px-1 py-1 text-center font-mono text-[12px] ${
              j === i ? 'bg-violet-600 text-white' : 'bg-white text-stone-700 ring-1 ring-stone-200'
            }`}
          >
            {c}
          </span>
        ))}
      </div>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S124() {
  return (
    <Section num="12.4" title="Bertini’s Theorem">
      <p>We now discuss Bertini’s Theorem, a fundamental classical result.</p>

      <Definition num="12.4.1" title="dual projective space">
        <p>
          The <strong>dual</strong> (or <strong><C id="dual-projective-space">dual projective
          space</C></strong>) to <M>{String.raw`\P^n_k`}</M> (with coordinates{' '}
          <M>{String.raw`x_0`}</M>, ..., <M>{String.raw`x_n`}</M>), is informally the space of{' '}
          <C id="hyperplane">hyperplanes</C> in <M>{String.raw`\P^n_k`}</M>. Somewhat more precisely,
          it is a projective space <M>{String.raw`\P^n_k`}</M> with coordinates{' '}
          <M>{String.raw`a_0`}</M>, ..., <M>{String.raw`a_n`}</M> (which we denote{' '}
          <M>{String.raw`\P^{n\vee}_k`}</M> with the futile intent of preventing confusion), along
          with the data of the “incidence variety” or “incidence correspondence”{' '}
          <M>{String.raw`I \subset \P^n \times \P^{n\vee}`}</M> cut out by the equation{' '}
          <M>{String.raw`a_0x_0 + \cdots + a_nx_n = 0`}</M>. Note that the{' '}
          <M>{String.raw`k`}</M>-valued points of <M>{String.raw`\P^{n\vee}`}</M> indeed correspond
          to hyperplanes in <M>{String.raw`\P^n`}</M> defined over <M>{String.raw`k`}</M>, and this
          is also clearly a duality relation (there is a symmetry in the definition between the{' '}
          <M>{String.raw`x`}</M>-variables and the <M>{String.raw`a`}</M>-variables). So this is
          concrete enough to use in practice, and extends over an arbitrary base (notably{' '}
          <M>{String.raw`\Spec \Z`}</M>). (But if you have a delicate and refined sensibility, you may
          want to come up with a coordinate-free definition.)
        </p>
      </Definition>

      <Theorem num="12.4.2" title="Bertini’s Theorem">
        <p>
          Suppose <M>{String.raw`X`}</M> is a smooth subvariety of{' '}
          <M>{String.raw`\P^n_k`}</M>. Then there is a nonempty (=dense) open subset{' '}
          <M>{String.raw`U`}</M> of dual projective space <M>{String.raw`\P^{n\vee}_k`}</M> such that
          for any closed point <M>{String.raw`[H] \in U`}</M>, <M>{String.raw`H`}</M> doesn’t contain
          any component of <M>{String.raw`X`}</M>, and the scheme{' '}
          <M>{String.raw`H \cap X`}</M> is <M>{String.raw`k`}</M>-smooth.
        </p>
      </Theorem>

      <p>
        The hypothesis that <M>{String.raw`k`}</M> is algebraically closed is not essential (even in
        the proof below): see Exercise 12.4.A.
      </p>
      <p>
        We remark that any theorem of this flavor is often called a “Bertini Theorem”. One example is
        the Kleiman-Bertini Theorem 25.3.7, which was <em>not</em> proved jointly by Kleiman and
        Bertini.
      </p>
      <p>
        As an application of Bertini’s Theorem 12.4.2, a general degree <M>{String.raw`d > 0`}</M>{' '}
        hypersurface in <M>{String.raw`\P^n_k`}</M> intersects <M>{String.raw`X`}</M> in a regular
        subvariety of codimension <M>{String.raw`1`}</M> in <M>{String.raw`X`}</M>: replace{' '}
        <M>{String.raw`X \into \P^n`}</M> with the composition
      </p>
      <MD>{String.raw`X \longrightarrow \P^n \overset{\nu_d}{\hookrightarrow} \P^N`}</MD>
      <p>
        where <M>{String.raw`\nu_d`}</M> is the <M>{String.raw`d`}</M>th{' '}
        <C id="veronese-embedding">Veronese embedding</C> (8.2.8). Here “general” has its usual
        meaning in algebraic geometry, see <Ref to="/ch09#s9.3">§9.3.6</Ref>, except that we are
        considering only <em>closed</em> points of{' '}
        <M>{String.raw`U \subset \P^{n\vee}_k`}</M>. A useful consequence of this, taking{' '}
        <M>{String.raw`X = \P^n`}</M>: we immediately see that there exists a smooth degree{' '}
        <M>{String.raw`d`}</M> hypersurface in <M>{String.raw`\P^n`}</M> (over an algebraically
        closed field <M>{String.raw`\overline{k}`}</M>), without any messing around with specific
        equations (as in the special case Exercise 12.3.E).
      </p>
      <p>
        Exercise 25.3.D gives a useful improvement of Bertini’s Theorem in characteristic{' '}
        <M>{String.raw`0`}</M> (see Exercise 25.3.E).
      </p>

      <Proof>
        <p>
          In order to keep the proof as clean as possible, we assume <M>{String.raw`X`}</M> is
          irreducible, but essentially the same proof applies in general.
        </p>
        <p>
          The central idea of the proof is quite naive. We will describe the hyperplanes that are
          “bad”, and show that they form a closed subset of dimension at most{' '}
          <M>{String.raw`n-1`}</M> of <M>{String.raw`\P^{n\vee}_k`}</M>, and hence that the
          complement is a dense open subset. Somewhat more precisely, we will define a projective
          variety <M>{String.raw`Z \subset X \times \P^{n\vee}_k`}</M> that can informally be
          described as:
        </p>
        <EqTag tag="12.4.2.1">{String.raw`\begin{aligned}
Z \;=\; \{(p \in X,\, H \subset \P^n_k)\;:\;& p \in H, \\
& \text{and either } p \text{ is a singular point of } H \cap X, \text{ or } X \subset H\}
\end{aligned}`}</EqTag>
        <p>
          We will see that the projection <M>{String.raw`\pi \colon Z \to X`}</M> has fibers at
          closed points that are projective spaces of dimension{' '}
          <M>{String.raw`n - 1 - \dim X`}</M>, and use this to show that{' '}
          <M>{String.raw`\dim Z \leq n-1`}</M>. Thus the image of <M>{String.raw`Z`}</M> in{' '}
          <M>{String.raw`\P^{n\vee}_k`}</M> will be a closed subset (Theorem 7.4.7), of dimension of
          at most <M>{String.raw`n-1`}</M>, so its complement will be open and non-empty. We now put
          this strategy into action.
        </p>
        <p>
          <RunIn>12.4.3.</RunIn> We first define <M>{String.raw`Z`}</M> more precisely, in terms of
          equations on <M>{String.raw`\P^n \times \P^{n\vee}`}</M>, where the coordinates on{' '}
          <M>{String.raw`\P^n`}</M> are <M>{String.raw`x_0, \dots x_n`}</M>, and the dual coordinates
          on <M>{String.raw`\P^{n\vee}`}</M> are <M>{String.raw`a_0`}</M>, ...,{' '}
          <M>{String.raw`a_n`}</M>. Suppose <M>{String.raw`X`}</M> is cut out by{' '}
          <M>{String.raw`f_1`}</M>, ..., <M>{String.raw`f_r`}</M>. Then we take these equations as
          the first of the defining equations of <M>{String.raw`Z`}</M>. (So far we have defined the
          subscheme <M>{String.raw`X \times \P^{n\vee}`}</M>.) We also add the equation{' '}
          <M>{String.raw`a_0x_0 + \cdots + a_nx_n = 0`}</M>. (So far we have described the subscheme
          of <M>{String.raw`\P^n \times \P^{n\vee}`}</M> corresponding to points{' '}
          <M>{String.raw`(p, H)`}</M> where <M>{String.raw`p \in X`}</M> and{' '}
          <M>{String.raw`p \in H`}</M>.) Note that the Jacobian matrix ({' '}
          <M>{String.raw`(12.1.6.1)`}</M>, except with variables starting with{' '}
          <M>{String.raw`x_0`}</M> rather than <M>{String.raw`x_1`}</M>)
        </p>
        <MD>{String.raw`\begin{pmatrix}
\frac{\partial f_1}{\partial x_0}(p) & \cdots & \frac{\partial f_r}{\partial x_0}(p) \\
\vdots & \ddots & \vdots \\
\frac{\partial f_1}{\partial x_n}(p) & \cdots & \frac{\partial f_r}{\partial x_n}(p)
\end{pmatrix}`}</MD>
        <p>
          has corank equal to <M>{String.raw`\dim X`}</M> at all closed points of{' '}
          <M>{String.raw`X`}</M> — this is precisely the Jacobian criterion for regularity
          (Exercise 12.2.D). We then require that the Jacobian matrix with a new column
        </p>
        <MD>{String.raw`\begin{pmatrix} a_0 \\ \vdots \\ a_n \end{pmatrix}`}</MD>
        <p>
          appended has corank <M>{String.raw`\geq \dim X`}</M> (hence{' '}
          <M>{String.raw`= \dim X`}</M>). This is cut out by equations (the determinants of certain
          minors). By the Jacobian description of the Zariski tangent space, this condition encodes
          the requirement that the Zariski tangent space of <M>{String.raw`H \cap X`}</M> at{' '}
          <M>{String.raw`p`}</M> has dimension precisely <M>{String.raw`\dim X`}</M>, which is{' '}
          <M>{String.raw`\dim H \cap X + 1`}</M> (i.e., <M>{String.raw`H \cap X`}</M> is singular at{' '}
          <M>{String.raw`p`}</M>) if <M>{String.raw`H`}</M> does not contain{' '}
          <M>{String.raw`X`}</M>, or if <M>{String.raw`H`}</M> contains <M>{String.raw`X`}</M>. This
          is precisely the notion that we wished to capture. (Remark 12.4.4 works through an example,
          which may help clarify how this works.)
        </p>
        <p>
          We next show that <M>{String.raw`\dim Z \leq n-1`}</M>. For each closed point{' '}
          <M>{String.raw`p \in X`}</M>, let <M>{String.raw`W_p`}</M> be the locus of hyperplanes
          containing <M>{String.raw`p`}</M>, such that <M>{String.raw`H \cap X`}</M> is singular at{' '}
          <M>{String.raw`p`}</M>, or else contains all of <M>{String.raw`X`}</M>; what is the
          dimension of <M>{String.raw`W_p`}</M>? Suppose <M>{String.raw`\dim X = d`}</M>. Then the
          restrictions on the hyperplanes in definition of <M>{String.raw`W_p`}</M> correspond to{' '}
          <M>{String.raw`d+1`}</M> linear conditions. (Do you see why?) This means that{' '}
          <M>{String.raw`W_p`}</M> is a codimension <M>{String.raw`d+1`}</M>, or dimension{' '}
          <M>{String.raw`n-d-1`}</M>, projective space. Thus the fiber of{' '}
          <M>{String.raw`\pi \colon Z \to X`}</M> over each closed point has pure dimension{' '}
          <M>{String.raw`n-d-1`}</M>. By Key Exercise 11.4.A, this implies that{' '}
          <M>{String.raw`\dim Z \leq n-1`}</M>. (If you wish, you can use Exercise 11.4.C to show
          that <M>{String.raw`\dim Z = n-1`}</M>, and you can later show that{' '}
          <M>{String.raw`Z`}</M> is a projective bundle over <M>{String.raw`X`}</M>, once you know
          what a projective bundle is (Definition 17.2.3). But we don’t need this for the proof.)
        </p>
      </Proof>

      <Expand kind="widget" title="Sweep a hyperplane and find the bad ones">
        <p>
          The proof is a dimension count about “bad” hyperplanes. In the smallest interesting case —
          a conic in the plane — the bad hyperplanes are visibly a curve inside the two-dimensional
          dual space, so the good ones are dense.
        </p>
        <BertiniSweepWidget />
      </Expand>

      <Expand kind="widget" title="The dimension count, dial by dial">
        <p>
          Everything in the proof reduces to: <M>{String.raw`d+1`}</M> conditions on the hyperplane
          for each of the <M>{String.raw`d`}</M> dimensions of <M>{String.raw`X`}</M>, giving a total
          of at most <M>{String.raw`n-1`}</M>. Move <M>{String.raw`n`}</M> and{' '}
          <M>{String.raw`d`}</M> and watch the two bars never meet.
        </p>
        <IncidenceWidget />
      </Expand>

      <Remark num="12.4.4">
        <p>
          Here is an example that may help convince you that the algebra of paragraph 12.4.3 is
          describing the geometry we desire. Consider the plane conic{' '}
          <M>{String.raw`x_0^2 - x_1^2 - x_2^2 = 0`}</M> over a field of characteristic not{' '}
          <M>{String.raw`2`}</M>, which you might picture as the circle{' '}
          <M>{String.raw`x^2+y^2=1`}</M> from the real picture in the chart{' '}
          <M>{String.raw`U_0`}</M>. Consider the point <M>{String.raw`[1,1,0]`}</M>, corresponding to{' '}
          <M>{String.raw`(1,0)`}</M> on the circle. We expect the tangent line in the affine plane to
          be <M>{String.raw`x = 1`}</M>, which corresponds to{' '}
          <M>{String.raw`x_0 - x_1 = 0`}</M>. Let’s see what the algebra gives us. The Jacobian matrix{' '}
          <M>{String.raw`(12.1.6.1)`}</M> is
        </p>
        <MD>{String.raw`\begin{pmatrix} 2x_0 \\ -2x_1 \\ -2x_2 \end{pmatrix} = \begin{pmatrix} 2 \\ -2 \\ 0 \end{pmatrix},`}</MD>
        <p>which indeed has rank <M>{String.raw`1`}</M> as expected. Our recipe asks that the matrix</p>
        <MD>{String.raw`\begin{pmatrix} 2 & a_0 \\ -2 & a_1 \\ 0 & a_2 \end{pmatrix}`}</MD>
        <p>
          have rank <M>{String.raw`1`}</M> (i.e., <M>{String.raw`a_0 = -a_1`}</M> and{' '}
          <M>{String.raw`a_2 = 0`}</M>), and also that{' '}
          <M>{String.raw`a_0x_0 + a_1x_1 + a_2x_2 = 0`}</M>, which (you should check) is precisely
          what we wanted.
        </p>
      </Remark>

      <Exercise num="12.4.A">
        <p>
          Reword the proof of Bertini’s Theorem so as to remove the{' '}
          <M>{String.raw`k = \overline{k}`}</M> hypothesis.
        </p>
      </Exercise>

      <Exercise num="12.4.B" title="easy">
        <p>
          (a) Prove Bertini’s Theorem with the weaker hypothesis that <M>{String.raw`X`}</M> has
          finitely many singular points.
        </p>
        <p>
          (b) Prove Bertini’s Theorem with the weaker hypothesis that{' '}
          <M>{String.raw`X \to \P^n_k`}</M> is a locally closed embedding.
        </p>
      </Exercise>

      <Exercise num="12.4.C">
        <p>
          Continue to assume <M>{String.raw`k = \overline{k}`}</M>. Show that if{' '}
          <M>{String.raw`X`}</M> is a projective variety of dimension <M>{String.raw`n`}</M> in{' '}
          <M>{String.raw`\P^m`}</M>, then the intersection of <M>{String.raw`X`}</M> with{' '}
          <M>{String.raw`n`}</M> general hyperplanes consists of a finite number of reduced points.
          More precisely: if <M>{String.raw`\P^{m\vee}`}</M> is the dual projective space, then there
          is a Zariski-open subset{' '}
          <M>{String.raw`U \subset (\P^{m\vee})^n`}</M> such that for each closed point{' '}
          <M>{String.raw`(H_1,\dots,H_n)`}</M> of <M>{String.raw`U`}</M>, the scheme-theoretic
          intersection <M>{String.raw`H_1 \cap \cdots \cap H_n \cap X`}</M> consists of a finite
          number of reduced points. (The number of such points, counted correctly, is called the{' '}
          <em><C id="degree-of-a-variety">degree</C></em> of the variety, see Exercise 18.6.N.)
        </p>
      </Exercise>

      <p>
        <RunIn>12.4.5. Dual varieties.</RunIn> (We continue to assume{' '}
        <M>{String.raw`k = \overline{k}`}</M> for convenience, although this can be relaxed.) This
        gives us an excuse to mention a classical construction. The image of{' '}
        <M>{String.raw`Z`}</M> (see <M>{String.raw`(12.4.2.1)`}</M>) in{' '}
        <M>{String.raw`\P^{n\vee}`}</M> is called the <strong><C id="dual-variety">dual
        variety</C></strong> of <M>{String.raw`X`}</M>. As{' '}
        <M>{String.raw`\dim Z = n-1`}</M>, we “expect” the dual of <M>{String.raw`X`}</M> to be a
        hypersurface of <M>{String.raw`\P^{n\vee}`}</M>. It is a nonobvious fact that this in fact is
        a duality: the dual of the dual of <M>{String.raw`X`}</M> is <M>{String.raw`X`}</M> itself
        (see <Cite k="H2" at="Thm. 15.24" />). The following exercise will give you some sense of the
        dual variety.
      </p>

      <Exercise num="12.4.D">
        <p>
          Show that the dual of a hyperplane in <M>{String.raw`\P^n`}</M> is the corresponding point
          of the dual space <M>{String.raw`\P^{n\vee}`}</M>. In this way, the duality between{' '}
          <M>{String.raw`\P^n`}</M> and <M>{String.raw`\P^{n\vee}`}</M> is a special case of duality
          between projective varieties.
        </p>
      </Exercise>

      <Exercise num="12.4.E">
        <p>
          Suppose <M>{String.raw`C \subset \P^2`}</M> is a smooth conic over an algebraically closed
          field of characteristic not <M>{String.raw`2`}</M>. Show that the dual variety to{' '}
          <M>{String.raw`C`}</M> is also a smooth conic. Thus for example, through a general point in
          the plane (if <M>{String.raw`k = \overline{k}`}</M>), there are two tangents to{' '}
          <M>{String.raw`C`}</M>. (The points on a line in the dual plane corresponds to those lines
          through a point of the original plane.)
        </p>
      </Exercise>

      <Expand kind="widget" title="Watch the dual conic get traced out">
        <p>
          The dual variety is the set of tangent hyperplanes. Sweeping the point of tangency around
          the conic sweeps its tangent line around the envelope, and the family of tangent lines is
          itself a conic.
        </p>
        <DualConicWidget />
      </Expand>

      <Exercise num="12.4.F" star={1} title="there is one smooth conic tangent to five general lines, and generalizations">
        <p>
          Continuing the notation of the previous problem, show that the number of smooth conics{' '}
          <M>{String.raw`C`}</M> containing <M>{String.raw`i`}</M> generally chosen points and
          tangent to <M>{String.raw`5-i`}</M> generally chosen lines is{' '}
          <M>{String.raw`1, 2, 4, 4, 2, 1`}</M> respectively for{' '}
          <M>{String.raw`i = 0,1,2,3,4,5`}</M>. You might interpret the symmetry of the sequence in
          terms of the duality between the conic and the dual conic. This fact was likely known in
          the paleolithic era.
        </p>
      </Exercise>

      <Expand kind="widget" title="The palindrome">
        <p>
          Six numbers, symmetric under exchanging points with lines. Sliding <M>{String.raw`i`}</M>{' '}
          is a small but honest way of feeling the duality at work.
        </p>
        <ConicCountWidget />
      </Expand>
    </Section>
  )
}
