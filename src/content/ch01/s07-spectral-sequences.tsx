import { useState, type ReactNode } from 'react'
import {
  M, MD, Section, C, Expand, Fig, Cite, Ref, Exercise, Definition, Example, Remark,
  WidgetFrame, Row, Choice, Slider, Stepper, Toggle, Readout,
  Plot, Dot, Seg, Note,
} from '@/ui'

/* ------------------------------------------------------------------ helpers */

function Tagged({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <div className="my-3 flex items-center gap-3">
      <div className="min-w-0 flex-1">{children}</div>
      <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">({tag})</div>
    </div>
  )
}

/** A labelled "page" picture, as printed: caption at the left, dots at the right. */
function PagePicture({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="my-3 flex flex-wrap items-center justify-center gap-4">
      <div className="text-[15px]">{label}</div>
      <div className="min-w-[220px] max-w-[300px] flex-1">{children}</div>
    </div>
  )
}

const GRID = [0, 1, 2]

/* ------------------------------------------------------------------ widgets */

/** The differential d_r, drawn on the page it lives on. */
function DifferentialWidget() {
  const [r, setR] = useState(2)
  const [orient, setOrient] = useState<'right' | 'up'>('right')
  const dx = orient === 'right' ? -r + 1 : r
  const dy = orient === 'right' ? r : -r + 1
  return (
    <WidgetFrame
      title="Where dr goes"
      onReset={() => { setR(2); setOrient('right') }}
      caption={
        <>
          With the rightward orientation,{' '}
          <M>{String.raw`d_r \colon E_r^{p,q} \to E_r^{p-r+1, q+r}`}</M>: one step further left
          and one row higher at every page. Notice that{' '}
          <M>{String.raw`(-r+1) + r = 1`}</M>, so the differential always has degree{' '}
          <M>{String.raw`1`}</M> for the grading of the single complex{' '}
          <M>{String.raw`E^\bullet`}</M>. Switch the orientation and the same arrow is reflected
          across the diagonal.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={0} max={4} />
        <Choice
          value={orient}
          onChange={setOrient}
          options={[
            { value: 'right', label: 'rightward →E' },
            { value: 'up', label: 'upward ↑E' },
          ]}
        />
        <Readout label="target" value={`(p${dx >= 0 ? '+' : ''}${dx}, q${dy >= 0 ? '+' : ''}${dy})`} />
        <Readout label="total degree" value={dx + dy} />
      </Row>
      <Plot xDomain={[-3.5, 3.5]} yDomain={[-2.5, 4.5]} height={230}>
        {Array.from({ length: 7 }, (_, i) => i - 3).flatMap((x) =>
          Array.from({ length: 7 }, (_, j) => j - 2).map((y) => (
            <Dot key={`${x},${y}`} x={x} y={y} r={2} fill="#d6d3d1" />
          )),
        )}
        <Dot x={0} y={0} r={5} fill="#1c1917" />
        <Seg from={[0, 0]} to={[dx, dy]} arrow stroke="#7c3aed" width={2} />
        <Note x={0.2} y={-0.9} fill="#292524">E_r^{'{'}p,q{'}'}</Note>
        <Note x={dx + 0.2} y={dy + 0.4} fill="#6d28d9">
          {orient === 'right' ? `E_r^{p−r+1, q+r}` : `E_r^{p+r, q−r+1}`}
        </Note>
      </Plot>
    </WidgetFrame>
  )
}

/** Figure 1.1 made manipulable: (p,q)-strips, and r-closedness. */
function StripWidget() {
  const [p, setP] = useState(3)
  const [q, setQ] = useState(1)
  const [r, setR] = useState(0)
  const N = 6
  const cells: [number, number][] = []
  for (let l = 0; l <= Math.min(p, N - 1 - q); l++) cells.push([p - l, q + l])
  const target: [number, number] = [p - r + 1, q + r]
  return (
    <WidgetFrame
      title="A (p, q)-strip"
      onReset={() => { setP(3); setQ(1); setR(0) }}
      caption={
        <>
          A <M>{String.raw`(p,q)`}</M>-strip is an element of{' '}
          <M>{String.raw`\oplus_{l \ge 0} E^{p-l, q+l}`}</M>: its nonzero entries run
          up-and-to-the-left from the leading position <M>{String.raw`(p,q)`}</M>, so it lives
          in the single degree <M>{String.raw`p+q`}</M>. It is <em>r-closed</em> when its
          differential is not merely a <M>{String.raw`(p+1, q)`}</M>-strip but a{' '}
          <M>{String.raw`(p-r+1, q+r)`}</M>-strip — “the differential knocks it at least{' '}
          <M>{String.raw`r`}</M> terms deeper into the filtration”. Slide{' '}
          <M>{String.raw`r`}</M> and watch the landing spot climb.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`p`}</M>} value={p} onChange={setP} min={0} max={N - 1} />
        <Slider label={<M>{String.raw`q`}</M>} value={q} onChange={setQ} min={0} max={N - 1} />
        <Slider label={<M>{String.raw`r`}</M>} value={r} onChange={setR} min={0} max={4} />
        <Readout label="total degree p+q" value={p + q} />
      </Row>
      <Plot xDomain={[-0.7, N - 0.3]} yDomain={[-0.7, N - 0.3]} height={250}>
        {Array.from({ length: N }, (_, x) => x).flatMap((x) =>
          Array.from({ length: N }, (_, y) => (
            <Dot key={`${x},${y}`} x={x} y={y} r={2.5} fill="#e7e5e4" />
          )),
        )}
        {cells.map(([x, y], i) => (
          <Dot key={`s${i}`} x={x} y={y} r={6} fill={i === 0 ? '#1c1917' : '#7c3aed'} />
        ))}
        <Seg from={[p, q]} to={target} arrow stroke="#0f766e" width={1.8} dash="4 3" />
        <Note x={p} y={q - 0.55} anchor="middle" fill="#292524">leading term</Note>
        <Note x={target[0]} y={target[1] + 0.3} anchor="middle" fill="#0f766e">dx lands here</Note>
      </Plot>
    </WidgetFrame>
  )
}

/** The Snake Lemma computed twice: the two orientations of the same double complex. */
function SnakeWidget() {
  const [pass, setPass] = useState<'right' | 'up1' | 'up2'>('right')
  return (
    <WidgetFrame
      title="Two ways to compute the same 0"
      onReset={() => setPass('right')}
      caption={
        <>
          The whole proof of the Snake Lemma is: compute the cohomology of one double complex
          twice. Rightward, the rows are exact, so everything dies at{' '}
          <M>{String.raw`E_1`}</M>. Upward, you get kernels and cokernels, and then the
          requirement that the answer be zero forces the six-term sequence to be exact and the
          two “<M>{String.raw`??`}</M>” entries to be isomorphic.
        </>
      }
    >
      <Row>
        <Choice
          value={pass}
          onChange={setPass}
          options={[
            { value: 'right', label: '→E₁ (rows exact)' },
            { value: 'up1', label: '↑E₁' },
            { value: 'up2', label: '↑E₂' },
          ]}
        />
      </Row>
      {pass === 'right' && (
        <div className="text-center">
          <MD>{String.raw`\begin{array}{ccccc}
0 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0
\end{array}`}</MD>
          <p className="text-[12.5px] text-stone-600">
            Exact rows ⇒ <M>{String.raw`E_1^{p,q} = 0`}</M> ⇒{' '}
            <M>{String.raw`E_\infty^{p,q} = 0`}</M>: the cohomology of the total complex
            vanishes.
          </p>
        </div>
      )}
      {pass === 'up1' && (
        <div className="text-center">
          <MD>{String.raw`\begin{array}{ccccccccc}
0 & \to & \coker \alpha & \to & \coker \beta & \to & \coker \gamma & \to & 0 \\[6pt]
0 & \to & \ker \alpha & \to & \ker \beta & \to & \ker \gamma & \to & 0
\end{array}`}</MD>
          <p className="text-[12.5px] text-stone-600">
            Taking vertical cohomology first produces exactly the six objects that the Snake
            Lemma talks about.
          </p>
        </div>
      )}
      {pass === 'up2' && (
        <div className="text-center">
          <Plot xDomain={[-0.6, 5.6]} yDomain={[-0.8, 2.4]} height={190}>
            {['0', '??', '?', '?', '0'].map((s, i) => (
              <Note key={`t${i}`} x={i + 0.5} y={1.6} anchor="middle" fill="#1c1917">{s}</Note>
            ))}
            {['0', '?', '?', '??', '0'].map((s, i) => (
              <Note key={`b${i}`} x={i + 0.5} y={0.2} anchor="middle" fill="#1c1917">{s}</Note>
            ))}
            <Seg from={[1.5, 1.45]} to={[3.4, 0.45]} arrow stroke="#7c3aed" width={1.6} />
            <Seg from={[0.5, 1.45]} to={[2.4, 0.45]} arrow stroke="#d6d3d1" width={1.2} />
            <Seg from={[2.5, 1.45]} to={[4.4, 0.45]} arrow stroke="#d6d3d1" width={1.2} />
            <Note x={2.6} y={0.95} fill="#6d28d9">d₂</Note>
          </Plot>
          <p className="text-[12.5px] text-stone-600">
            All the single question marks map to and from zeros, so they must already be zero.
            The two double question marks are joined by <M>{String.raw`d_2`}</M>, and since the
            answer must be <M>{String.raw`0`}</M>, that map is an isomorphism:{' '}
            <M>{String.raw`\coker(\ker \beta \to \ker \gamma) \cong \ker(\coker \alpha \to \coker \beta)`}</M>.
          </p>
        </div>
      )}
    </WidgetFrame>
  )
}

/** Five Lemma: the two computations, with the zeros arranged for you. */
function FiveLemmaWidget() {
  const [iso, setIso] = useState([true, true, true, true])
  const ok = iso.every(Boolean)
  return (
    <WidgetFrame
      title="Five Lemma bookkeeping"
      onReset={() => setIso([true, true, true, true])}
      caption={
        <>
          Rightward first: <M>{String.raw`\alpha, \beta, \delta, \epsilon`}</M> isomorphisms
          make eight of the ten entries of <M>{String.raw`\to E_1`}</M> vanish, so the total
          complex has no cohomology in the two degrees where{' '}
          <M>{String.raw`C`}</M> and <M>{String.raw`H`}</M> sit. Upward second: those two
          degrees are exactly the two question marks, so they vanish, so{' '}
          <M>{String.raw`\gamma`}</M> is an isomorphism. Switch one of them off and see which
          conclusion you lose — that is Exercises 1.7.C and 1.7.D.
        </>
      }
    >
      <Row>
        {['α', 'β', 'δ', 'ε'].map((s, i) => (
          <Toggle
            key={s}
            label={<>{s} is an isomorphism</>}
            value={iso[i]}
            onChange={(v) => setIso((xs) => xs.map((x, j) => (j === i ? v : x)))}
          />
        ))}
        <Readout label="γ" value={ok ? 'isomorphism' : 'not forced'} />
      </Row>
      <MD>{String.raw`\begin{array}{ccccc}
? & 0 & 0 & 0 & ? \\
\big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow \\
? & 0 & 0 & 0 & ?
\end{array}`}</MD>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {ok
          ? 'Every entry above a broken hypothesis would become a “?”; here they are all 0, so the sequence converges at E₂ with cohomology only in four degrees — and not in the two that matter.'
          : 'One of the four maps is no longer an isomorphism, so one of the 0 entries becomes a “?” and the argument only gives injectivity or surjectivity of γ.'}
      </p>
    </WidgetFrame>
  )
}

/* ------------------------------------------------------------------ section */

export default function S17() {
  return (
    <Section num="1.7" title="⋆Spectral sequences">
      <p className="italic text-stone-600">
        Je suis quelque peu affolé par ce déluge de cohomologie, mais j’ai courageusement tenu le
        coup. Ta suite spectrale me paraît raisonnable (je croyais, sur un cas particulier,
        l’avoir mise en défaut, mais je m’étais trompé, et cela marche au contraire admirablement
        bien).
      </p>
      <p className="italic text-stone-600">
        I am a bit panic-stricken by this flood of cohomology, but have borne up courageously.
        Your spectral sequence seems reasonable to me (I thought I had shown that it was wrong in
        a special case, but I was mistaken, on the contrary it works remarkably well).
      </p>
      <p className="text-stone-600">
        — J.-P. Serre, letter to A. Grothendieck, March 14, 1956 <Cite k="GrS" at="p. 38" />
      </p>

      <p>
        <C id="spectral-sequence">Spectral sequences</C> are a powerful book-keeping tool for
        proving things involving complicated commutative diagrams. They were introduced by Leray
        in the 1940’s at the same time as he introduced sheaves. They have a reputation for
        being abstruse and difficult. It has been suggested that the name ‘spectral’ was given
        because, like spectres, spectral sequences are terrifying, evil, and dangerous. I have
        heard no one disagree with this interpretation, which is perhaps not surprising since I
        just made it up.
      </p>

      <p>
        Nonetheless, the goal of this section is to tell you enough that you can use spectral
        sequences without hesitation or fear, and why you shouldn’t be frightened when they come
        up in a seminar. What is perhaps different in this presentation is that we will use
        spectral sequences to prove things that you may have already seen, and that you can prove
        easily in other ways. This will allow you to get some hands-on experience for how to use
        them. We will also see them only in the special case of <em>double complexes</em> (the
        version by far the most often used in algebraic geometry), and not in the general form
        usually presented (filtered complexes, exact couples, etc.). See{' '}
        <Cite k="Weib" at="Ch. 5" /> for more detailed information if you wish.
      </p>

      <p>
        You should not read this section when you are reading the rest of Chapter 1. Instead, you
        should read it just before you need it for the first time. When you finally do read this
        section, you must do the exercises up to Exercise 1.7.F.
      </p>

      <p>
        For concreteness, we work in the category <M>{String.raw`\mathit{Mod}_A`}</M> of module
        over a ring <M>{String.raw`A`}</M>. However, everything we say will apply in any abelian
        category. (And if it helps you feel secure, work instead in the category{' '}
        <M>{String.raw`\mathit{Vec}_k`}</M> of vector spaces over a field{' '}
        <M>{String.raw`k`}</M>.)
      </p>

      <p id="n1.7.1"><strong>1.7.1.</strong> <em>Double complexes.</em></p>

      <p>
        A <strong><C id="double-complex">double complex</C></strong> is a collection of{' '}
        <M>{String.raw`A`}</M>-modules <M>{String.raw`E^{p,q}`}</M> (
        <M>{String.raw`p, q \in \Z`}</M>), and “rightward” morphisms{' '}
        <M>{String.raw`d_{\rightarrow}^{p,q} \colon E^{p,q} \to E^{p+1,q}`}</M> and “upward”
        morphisms{' '}
        <M>{String.raw`d_{\uparrow}^{p,q} \colon E^{p,q} \to E^{p,q+1}`}</M>. In the superscript,
        the first entry denotes the column number (the “<M>{String.raw`x`}</M>-coordinate”), and
        the second entry denotes the row number (the “<M>{String.raw`y`}</M>-coordinate”).
        (Warning: this is opposite to the convention for matrices.) The subscript is meant to
        suggest the direction of the arrows. We will always write these as{' '}
        <M>{String.raw`d_{\rightarrow}`}</M> and <M>{String.raw`d_{\uparrow}`}</M> and ignore the
        superscripts. We require that <M>{String.raw`d_{\rightarrow}`}</M> and{' '}
        <M>{String.raw`d_{\uparrow}`}</M> satisfy (a){' '}
        <M>{String.raw`d_{\rightarrow}^2 = 0`}</M>, (b){' '}
        <M>{String.raw`d_{\uparrow}^2 = 0`}</M>, and one more condition: (c) either{' '}
        <M>{String.raw`d_{\rightarrow} d_{\uparrow} = d_{\uparrow} d_{\rightarrow}`}</M> (all the
        squares commute) or{' '}
        <M>{String.raw`d_{\rightarrow} d_{\uparrow} + d_{\uparrow} d_{\rightarrow} = 0`}</M>{' '}
        (they all anticommute). Both come up in nature, and you can switch from one to the other
        by replacing <M>{String.raw`d_{\uparrow}^{p,q}`}</M> with{' '}
        <M>{String.raw`(-1)^p d_{\uparrow}^{p,q}`}</M>. So I will assume that all the squares
        anticommute, but that you know how to turn the commuting case into this one. (You will
        see that there is no difference in the recipe, basically because the image and kernel of a
        homomorphism <M>{String.raw`f`}</M> equal the image and kernel respectively of{' '}
        <M>{String.raw`-f`}</M>.)
      </p>

      <MD>{String.raw`\begin{array}{ccc}
E^{p,q+1} & \xrightarrow{\;d_{\rightarrow}^{p,q+1}\;} & E^{p+1,q+1} \\
{\scriptstyle d_{\uparrow}^{p,q}}\big\uparrow & \text{anticommutes} & \big\uparrow{\scriptstyle d_{\uparrow}^{p+1,q}} \\
E^{p,q} & \xrightarrow[\;d_{\rightarrow}^{p,q}\;]{} & E^{p+1,q}
\end{array}`}</MD>

      <p>
        There are variations on this definition, where for example the vertical arrows go
        downwards, or some subset of the <M>{String.raw`E^{p,q}`}</M> is required to be zero, but
        I will leave these straightforward variations to you.
      </p>

      <p>
        From the double complex we construct a corresponding (single) complex{' '}
        <M>{String.raw`E^\bullet`}</M> with{' '}
        <M>{String.raw`E^k = \oplus_i E^{i, k-i}`}</M>, with{' '}
        <M>{String.raw`d = d_{\rightarrow} + d_{\uparrow}`}</M>. In other words, when there is a{' '}
        <em>single</em> superscript <M>{String.raw`k`}</M>, we mean a sum of the{' '}
        <M>{String.raw`k`}</M>th antidiagonal of the double complex. The single complex is
        sometimes called the <strong>total complex</strong>. Note that{' '}
        <M>{String.raw`d^2 = (d_{\rightarrow} + d_{\uparrow})^2 = d_{\rightarrow}^2 + (d_{\rightarrow} d_{\uparrow} + d_{\uparrow} d_{\rightarrow}) + d_{\uparrow}^2 = 0`}</M>,
        so <M>{String.raw`E^\bullet`}</M> is indeed a complex.
      </p>

      <p>
        The cohomology of the single complex is sometimes called the{' '}
        <strong>hypercohomology</strong> of the double complex. We will instead use the phrase
        “cohomology of the double complex”.
      </p>

      <p>
        Our initial goal will be to find the cohomology of the double complex. You will see later
        that we secretly also have other goals.
      </p>

      <p>
        A spectral sequence is a recipe for computing some information about the cohomology of the
        double complex. I won’t yet give the full recipe. Surprisingly, this fragmentary bit of
        information is sufficent to prove lots of things.
      </p>

      <Definition num="1.7.2" title="approximate">
        <p>
          A <strong>spectral sequence with rightward orientation</strong> is a sequence of tables
          or <strong>pages</strong>{' '}
          <M>{String.raw`{}_{\rightarrow}E_0^{p,q}, {}_{\rightarrow}E_1^{p,q}, {}_{\rightarrow}E_2^{p,q}, \ldots`}</M>{' '}
          (<M>{String.raw`p, q \in \Z`}</M>), where{' '}
          <M>{String.raw`{}_{\rightarrow}E_0^{p,q} = E^{p,q}`}</M>, along with a differential
        </p>
        <MD>{String.raw`{}_{\rightarrow}d_r^{p,q} \colon {}_{\rightarrow}E_r^{p,q} \to {}_{\rightarrow}E_r^{p-r+1, q+r}`}</MD>
        <p>
          with{' '}
          <M>{String.raw`{}_{\rightarrow}d_r^{p,q} \circ {}_{\rightarrow}d_r^{p+r-1, q-r} = 0`}</M>,
          and with an isomorphism of the cohomology of{' '}
          <M>{String.raw`{}_{\rightarrow}d_r`}</M> at{' '}
          <M>{String.raw`{}_{\rightarrow}E_r^{p,q}`}</M> (i.e.,{' '}
          <M>{String.raw`\ker {}_{\rightarrow}d_r^{p,q} / \im {}_{\rightarrow}d_r^{p+r-1,q-r}`}</M>)
          with <M>{String.raw`{}_{\rightarrow}E_{r+1}^{p,q}`}</M>.
        </p>
      </Definition>

      <p>
        The orientation indicates that our <M>{String.raw`0`}</M>th differential is the rightward
        one: <M>{String.raw`d_0 = d_{\rightarrow}`}</M>. The left subscript “
        <M>{String.raw`\rightarrow`}</M>” is usually omitted.
      </p>

      <p>The order of the morphisms is best understood visually:</p>

      <Tagged tag="1.7.2.1">
        <Plot xDomain={[-2.8, 1.8]} yDomain={[-0.6, 3.6]} height={220}>
          <Dot x={0} y={0} r={4} />
          <Dot x={1} y={0} r={4} />
          <Dot x={0} y={1} r={4} />
          <Dot x={-1} y={2} r={4} />
          <Dot x={-2} y={3} r={4} />
          <Seg from={[0, 0]} to={[1, 0]} arrow />
          <Seg from={[0, 0]} to={[0, 1]} arrow />
          <Seg from={[0, 0]} to={[-1, 2]} arrow />
          <Seg from={[0, 0]} to={[-2, 3]} arrow />
          <Note x={0.5} y={-0.32} anchor="middle">d₀</Note>
          <Note x={0.12} y={0.5}>d₁</Note>
          <Note x={-0.62} y={1.0}>d₂</Note>
          <Note x={-1.5} y={1.5}>d₃</Note>
        </Plot>
      </Tagged>

      <p>
        (the morphisms each apply to different pages). Notice that the map always is “degree{' '}
        <M>{String.raw`1`}</M>” in terms of the grading of the single complex{' '}
        <M>{String.raw`E^\bullet`}</M>. (You should figure out what this informal statement really
        means.)
      </p>

      <Expand kind="widget" title="Drive the differential around the page">
        <p>
          Everything about the shape of a spectral sequence is contained in one formula for where{' '}
          <M>{String.raw`d_r`}</M> sends a term. Slide <M>{String.raw`r`}</M> and check the two
          facts the text asks you to check: the arrow reaches further each page, and its total
          degree is always <M>{String.raw`1`}</M>.
        </p>
        <DifferentialWidget />
      </Expand>

      <p>
        The actual definition describes what <M>{String.raw`E_r^{\bullet,\bullet}`}</M> and{' '}
        <M>{String.raw`d_r^{\bullet,\bullet}`}</M> really are, in terms of{' '}
        <M>{String.raw`E^{\bullet,\bullet}`}</M>. We will describe{' '}
        <M>{String.raw`d_0`}</M>, <M>{String.raw`d_1`}</M>, and <M>{String.raw`d_2`}</M> below,
        and you should for now take on faith that this sequence continues in some natural way.
      </p>

      <p>
        Note that <M>{String.raw`E_r^{p,q}`}</M> is always a subquotient of the corresponding term
        on the <M>{String.raw`i`}</M>th page <M>{String.raw`E_i^{p,q}`}</M> for all{' '}
        <M>{String.raw`i < r`}</M>. In particular, if <M>{String.raw`E^{p,q} = 0`}</M>, then{' '}
        <M>{String.raw`E_r^{p,q} = 0`}</M> for all <M>{String.raw`r`}</M>.
      </p>

      <p>
        Suppose now that <M>{String.raw`E^{\bullet,\bullet}`}</M> is a{' '}
        <strong>first quadrant double complex</strong>, i.e.,{' '}
        <M>{String.raw`E^{p,q} = 0`}</M> for <M>{String.raw`p < 0`}</M> or{' '}
        <M>{String.raw`q < 0`}</M> (so <M>{String.raw`E_r^{p,q} = 0`}</M> for all{' '}
        <M>{String.raw`r`}</M> unless <M>{String.raw`p, q \in \Z_{\ge 0}`}</M>). Then for any
        fixed <M>{String.raw`p, q`}</M>, once <M>{String.raw`r`}</M> is sufficiently large,{' '}
        <M>{String.raw`E_{r+1}^{p,q}`}</M> is computed from{' '}
        <M>{String.raw`(E_r^{\bullet,\bullet}, d_r)`}</M> using the complex
      </p>

      <MD>{String.raw`\begin{array}{ccc}
0 & & \\
 & \nwarrow{\scriptstyle d_r^{p,q}} & \\
 & E_r^{p,q} & \\
 & & \nwarrow{\scriptstyle d_r^{p+r-1,q-r}} \\
 & & 0
\end{array}`}</MD>

      <p>and thus we have canonical isomorphisms</p>

      <MD>{String.raw`E_r^{p,q} \cong E_{r+1}^{p,q} \cong E_{r+2}^{p,q} \cong \cdots .`}</MD>

      <p>
        We denote this module <M>{String.raw`E_\infty^{p,q}`}</M>. The same idea works in other
        circumstances, for example if the double complex is only nonzero in a finite number of
        rows — <M>{String.raw`E^{p,q} = 0`}</M> unless{' '}
        <M>{String.raw`q_0 < q < q_1`}</M>. This will come up for example in the mapping cone and
        long exact sequence discussion (Exercises 1.7.F and 1.7.E below).
      </p>

      <p>
        We now describe the first few pages of the spectral sequence explicitly. As stated above,
        the differential <M>{String.raw`d_0`}</M> on{' '}
        <M>{String.raw`E_0^{\bullet,\bullet} = E^{\bullet,\bullet}`}</M> is defined to be{' '}
        <M>{String.raw`d_{\rightarrow}`}</M>. The rows are complexes:
      </p>

      <PagePicture label={<>The <M>{String.raw`0`}</M>th page <M>{String.raw`E_0`}</M>:</>}>
        <Plot xDomain={[-0.4, 2.4]} yDomain={[-0.4, 2.4]} height={150}>
          {GRID.flatMap((y) => GRID.slice(0, 2).map((x) => (
            <Seg key={`a${x}${y}`} from={[x, y]} to={[x + 1, y]} arrow />
          )))}
          {GRID.flatMap((y) => GRID.map((x) => <Dot key={`d${x}${y}`} x={x} y={y} r={3.5} />))}
        </Plot>
      </PagePicture>

      <p>
        and so <M>{String.raw`E_1`}</M> is just the table of cohomologies of the rows. You should
        check that there are now vertical maps{' '}
        <M>{String.raw`d_1^{p,q} \colon E_1^{p,q} \to E_1^{p,q+1}`}</M> of the row cohomology
        groups, induced by <M>{String.raw`d_{\uparrow}`}</M>, and that these make the columns into
        complexes. (This is essentially the fact that a map of complexes induces a map on
        homology.) We have “used up the horizontal morphisms”, but “the vertical differentials
        live on”.
      </p>

      <PagePicture label={<>The <M>{String.raw`1`}</M>st page <M>{String.raw`E_1`}</M>:</>}>
        <Plot xDomain={[-0.4, 2.4]} yDomain={[-0.4, 2.4]} height={150}>
          {GRID.flatMap((x) => GRID.slice(0, 2).map((y) => (
            <Seg key={`a${x}${y}`} from={[x, y]} to={[x, y + 1]} arrow />
          )))}
          {GRID.flatMap((y) => GRID.map((x) => <Dot key={`d${x}${y}`} x={x} y={y} r={3.5} />))}
        </Plot>
      </PagePicture>

      <p>
        We take cohomology of <M>{String.raw`d_1`}</M> on <M>{String.raw`E_1`}</M>, giving us a
        new table, <M>{String.raw`E_2^{p,q}`}</M>. It turns out that there are natural morphisms
        from each entry to the entry two above and one to the left, and that the composition of
        these two is <M>{String.raw`0`}</M>. (It is a very worthwhile exercise to work out how
        this natural morphism <M>{String.raw`d_2`}</M> should be defined. Your argument may be
        reminiscent of the connecting homomorphism in the Snake Lemma 1.7.5 or in the long exact
        sequence in cohomology arising from a short exact sequence of complexes, Exercise 1.6.C.
        This is no coincidence.)
      </p>

      <PagePicture label={<>The <M>{String.raw`2`}</M>nd page <M>{String.raw`E_2`}</M>:</>}>
        <Plot xDomain={[-0.4, 2.4]} yDomain={[-0.4, 2.4]} height={150}>
          <Seg from={[1, 0]} to={[0, 2]} arrow />
          <Seg from={[2, 0]} to={[1, 2]} arrow />
          {GRID.flatMap((y) => GRID.map((x) => <Dot key={`d${x}${y}`} x={x} y={y} r={3.5} />))}
        </Plot>
      </PagePicture>

      <p>This is the beginning of a pattern.</p>

      <p>
        Then it is a theorem that there is a filtration of{' '}
        <M>{String.raw`H^k(E^\bullet)`}</M> by <M>{String.raw`E_\infty^{p,q}`}</M> where{' '}
        <M>{String.raw`p + q = k`}</M>. (We can’t yet state it as an official{' '}
        <strong>Theorem</strong> because we haven’t precisely defined the pages and differentials
        in the spectral sequence.) More precisely, there is a filtration
      </p>

      <Tagged tag="1.7.2.2">
        <MD>{String.raw`E_\infty^{0,k} \; \overset{\textstyle E_\infty^{1,k-1}}{\hookrightarrow} \; ? \; \overset{\textstyle E_\infty^{2,k-2}}{\hookrightarrow} \; \cdots \; \overset{\textstyle E_\infty^{k,0}}{\hookrightarrow} \; H^k(E^\bullet)`}</MD>
      </Tagged>

      <p>
        where the quotients are displayed above each inclusion. (Here is a tip for remember which
        way the quotients are supposed to go. The differentials on later and later pages point
        deeper and deeper into the filtration. Thus the entries in the direction of the later
        arrowheads are the subobjects, and the entries in the direction of the later “arrowtails”
        are quotients. This tip has the advantage of being independent of the details of the
        spectral sequence, e.g., the “quadrant” or the orientation.)
      </p>

      <p>
        We say that the spectral sequence{' '}
        <M>{String.raw`{}_{\rightarrow}E_\bullet^{\bullet,\bullet}`}</M>{' '}
        <strong>converges</strong> to <M>{String.raw`H^\bullet(E^\bullet)`}</M>. We often say that{' '}
        <M>{String.raw`{}_{\rightarrow}E_2^{\bullet,\bullet}`}</M> (or any other page){' '}
        <strong>abuts</strong> to <M>{String.raw`H^\bullet(E^\bullet)`}</M>.
      </p>

      <p>
        Although the filtration gives only partial information about{' '}
        <M>{String.raw`H^\bullet(E^\bullet)`}</M>, sometimes one can find{' '}
        <M>{String.raw`H^\bullet(E^\bullet)`}</M> precisely. One example is if all{' '}
        <M>{String.raw`E_\infty^{i, k-i}`}</M> are zero, or if all but one of them are zero (e.g.,
        if <M>{String.raw`E_r^{\bullet,\bullet}`}</M> has precisely one nonzero row or column, in
        which case one says that the spectral sequence <strong>collapses</strong> at the{' '}
        <M>{String.raw`r`}</M>th step, although we will not use this term). Another example is in
        the category of vector spaces over a field, in which case we can find the dimension of{' '}
        <M>{String.raw`H^k(E^\bullet)`}</M>. Also, in lucky circumstances,{' '}
        <M>{String.raw`E_2`}</M> (or some other small page) already equals{' '}
        <M>{String.raw`E_\infty`}</M>.
      </p>

      <Exercise num="1.7.A" title="information from the second page">
        <p>
          Show that{' '}
          <M>{String.raw`H^0(E^\bullet) = E_\infty^{0,0} = E_2^{0,0}`}</M> and
        </p>
        <MD>{String.raw`0 \longrightarrow E_2^{0,1} \longrightarrow H^1(E^\bullet) \longrightarrow E_2^{1,0} \xrightarrow{\;d_2^{1,0}\;} E_2^{0,2} \longrightarrow H^2(E^\bullet)`}</MD>
        <p>is exact.</p>
      </Exercise>

      <p id="n1.7.3"><strong>1.7.3.</strong> <em>The other orientation.</em></p>

      <p>
        You may have observed that we could as well have done everything in the opposite
        direction, i.e., reversing the roles of horizontal and vertical morphisms. Then the
        sequences of arrows giving the spectral sequence would look like this (compare to
        (1.7.2.1)).
      </p>

      <Tagged tag="1.7.3.1">
        <Plot xDomain={[-0.8, 3.8]} yDomain={[-2.6, 1.6]} height={220}>
          <Dot x={0} y={0} r={4} />
          <Dot x={0} y={1} r={4} />
          <Dot x={1} y={0} r={4} />
          <Dot x={2} y={-1} r={4} />
          <Dot x={3} y={-2} r={4} />
          <Seg from={[0, 0]} to={[0, 1]} arrow />
          <Seg from={[0, 0]} to={[1, 0]} arrow />
          <Seg from={[0, 0]} to={[2, -1]} arrow />
          <Seg from={[0, 0]} to={[3, -2]} arrow />
        </Plot>
      </Tagged>

      <p>
        This spectral sequence is denoted{' '}
        <M>{String.raw`{}_{\uparrow}E_\bullet^{\bullet,\bullet}`}</M> (“with the{' '}
        <strong>upward orientation</strong>”). Then we would again get pieces of a filtration of{' '}
        <M>{String.raw`H^\bullet(E^\bullet)`}</M> (where we have to be a bit careful with the
        order with which <M>{String.raw`{}_{\uparrow}E_\infty^{p,q}`}</M> corresponds to the
        subquotients — it in the opposite order to that of (1.7.2.2) for{' '}
        <M>{String.raw`{}_{\rightarrow}E_\infty^{p,q}`}</M>). Warning: in general there is no
        isomorphism between <M>{String.raw`{}_{\rightarrow}E_\infty^{p,q}`}</M> and{' '}
        <M>{String.raw`{}_{\uparrow}E_\infty^{p,q}`}</M>.
      </p>

      <p>
        In fact, this observation that we can start with either the horizontal or vertical maps
        was our secret goal all along. Both algorithms compute information about the same thing (
        <M>{String.raw`H^\bullet(E^\bullet)`}</M>), and usually we don’t care about the final
        answer — we often care about the answer we get in one way, and we get at it by doing the
        spectral sequence in the <em>other</em> way.
      </p>

      <p id="n1.7.4"><strong>1.7.4.</strong> <em>Examples.</em></p>

      <p>
        We are now ready to see how this is useful. The moral of these examples is the following.
        In the past, you may have proved various facts involving various sorts of diagrams, by
        chasing elements around. Now, you will just plug them into a spectral sequence, and let
        the spectral sequence machinery do your chasing for you.
      </p>

      <Example num="1.7.5" title="proving the Snake Lemma">
        <p>Consider the diagram</p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`\begin{array}{ccccccccc}
0 & \longrightarrow & D & \longrightarrow & E & \longrightarrow & F & \longrightarrow & 0 \\
 & & \big\uparrow{\scriptstyle \alpha} & & \big\uparrow{\scriptstyle \beta} & & \big\uparrow{\scriptstyle \gamma} & & \\
0 & \longrightarrow & A & \longrightarrow & B & \longrightarrow & C & \longrightarrow & 0
\end{array}`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.7.5.1)</div>
        </div>
        <p>
          where the rows are exact in the middle (at <M>{String.raw`A`}</M>,{' '}
          <M>{String.raw`B`}</M>, <M>{String.raw`C`}</M>, <M>{String.raw`D`}</M>,{' '}
          <M>{String.raw`E`}</M>, <M>{String.raw`F`}</M>) and the squares commute. (Normally the{' '}
          <C id="snake-lemma">Snake Lemma</C> is described with the vertical arrows pointing
          downwards, but I want to fit this into my spectral sequence conventions.) We wish to
          show that there is an exact sequence
        </p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`0 \to \ker \alpha \to \ker \beta \to \ker \gamma \to \coker \alpha \to \coker \beta \to \coker \gamma \to 0.`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.7.5.2)</div>
        </div>
        <p>
          We plug this into our spectral sequence machinery. We first compute the cohomology
          using the rightward orientation, i.e., using the order (1.7.2.1). Then because the rows
          are exact, <M>{String.raw`E_1^{p,q} = 0`}</M>, so the spectral sequence has already
          converged: <M>{String.raw`E_\infty^{p,q} = 0`}</M>.
        </p>
        <p>
          We next compute this “<M>{String.raw`0`}</M>” in another way, by computing the spectral
          sequence using the upward orientation. Then{' '}
          <M>{String.raw`{}_{\uparrow}E_1^{\bullet,\bullet}`}</M> (with its differentials) is:
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
0 & \longrightarrow & \coker \alpha & \longrightarrow & \coker \beta & \longrightarrow & \coker \gamma & \longrightarrow & 0 \\[10pt]
0 & \longrightarrow & \ker \alpha & \longrightarrow & \ker \beta & \longrightarrow & \ker \gamma & \longrightarrow & 0.
\end{array}`}</MD>
        <p>
          Then <M>{String.raw`{}_{\uparrow}E_2^{\bullet,\bullet}`}</M> is of the form:
        </p>
        <Plot xDomain={[-0.6, 6.6]} yDomain={[-1.4, 3.4]} height={230}>
          {['0', '0'].map((s, i) => (
            <Note key={`r0${i}`} x={i + 0.4} y={2.9} anchor="middle" fill="#1c1917">{s}</Note>
          ))}
          {['0', '??', '?', '?', '0'].map((s, i) => (
            <Note key={`r1${i}`} x={i + 1.2} y={1.7} anchor="middle" fill="#1c1917">{s}</Note>
          ))}
          {['0', '?', '?', '??', '0'].map((s, i) => (
            <Note key={`r2${i}`} x={i + 1.8} y={0.5} anchor="middle" fill="#1c1917">{s}</Note>
          ))}
          {['0', '0'].map((s, i) => (
            <Note key={`r3${i}`} x={i + 5.2} y={-0.7} anchor="middle" fill="#1c1917">{s}</Note>
          ))}
          <Seg from={[0.5, 2.75]} to={[2.3, 1.85]} arrow stroke="#57534e" width={1.1} />
          <Seg from={[1.5, 2.75]} to={[3.3, 1.85]} arrow stroke="#57534e" width={1.1} />
          <Seg from={[1.3, 1.55]} to={[3.1, 0.65]} arrow stroke="#7c3aed" width={1.6} />
          <Seg from={[2.3, 1.55]} to={[4.1, 0.65]} arrow stroke="#57534e" width={1.1} />
          <Seg from={[3.3, 1.55]} to={[5.1, 0.65]} arrow stroke="#57534e" width={1.1} />
          <Seg from={[4.9, 0.35]} to={[5.9, -0.55]} arrow stroke="#57534e" width={1.1} />
        </Plot>
        <p>
          We see that after <M>{String.raw`{}_{\uparrow}E_2`}</M>, all the terms will stabilize
          except for the double question marks — all maps to and from the single question marks
          are to and from <M>{String.raw`0`}</M>-entries. And after{' '}
          <M>{String.raw`{}_{\uparrow}E_3`}</M>, even these two double-question-mark terms will
          stabilize. But in the end our complex must be the <M>{String.raw`0`}</M> complex. This
          means that in <M>{String.raw`{}_{\uparrow}E_2`}</M>, all the entries must be zero,
          except for the two double question marks, and these two must be isomorphic. This means
          that{' '}
          <M>{String.raw`0 \to \ker \alpha \to \ker \beta \to \ker \gamma`}</M> and{' '}
          <M>{String.raw`\coker \alpha \to \coker \beta \to \coker \gamma \to 0`}</M> are both
          exact (that comes from the vanishing of the single question marks), and
        </p>
        <MD>{String.raw`\coker(\ker \beta \to \ker \gamma) \cong \ker(\coker \alpha \to \coker \beta)`}</MD>
        <p>
          is an isomorphism (that comes from the equality of the double question marks). Taken
          together, we have proved the exactness of (1.7.5.2), and hence the Snake Lemma! (Notice:
          in the end we didn’t really care about the double complex. We just used it as a prop to
          prove the Snake Lemma.)
        </p>
      </Example>

      <Expand kind="widget" title="Run the Snake Lemma proof yourself">
        <p>
          Two passes over one double complex, and the answer has to agree. That is the entire
          method; the widget below just lets you step between the two passes and see the
          bookkeeping.
        </p>
        <SnakeWidget />
      </Expand>

      <p>
        Spectral sequences make it easy to see how to generalize results further. For example, if{' '}
        <M>{String.raw`A \to B`}</M> is no longer assumed to be injective, how would the
        conclusion change?
      </p>

      <Exercise
        num="1.7.B"
        title="unimportant: grafting exact sequences, a weaker version of the Snake Lemma"
      >
        <p>Extend the Snake Lemma as follows. Suppose we have a commuting diagram</p>
        <MD>{String.raw`\begin{array}{ccccccccccccc}
 & & 0 & \longrightarrow & X' & \longrightarrow & Y' & \longrightarrow & Z' & \longrightarrow & A' & \longrightarrow & \cdots \\
 & & & & \big\uparrow{\scriptstyle a} & & \big\uparrow{\scriptstyle b} & & \big\uparrow{\scriptstyle c} & & \big\uparrow & & \\
\cdots & \longrightarrow & W & \longrightarrow & X & \longrightarrow & Y & \longrightarrow & Z & \longrightarrow & 0. & &
\end{array}`}</MD>
        <p>
          where the top and bottom rows are exact. Show that the top and bottom rows can be
          “grafted together” to an exact sequence
        </p>
        <MD>{String.raw`\cdots \longrightarrow W \longrightarrow \ker a \longrightarrow \ker b \longrightarrow \ker c \longrightarrow \coker a \longrightarrow \coker b \longrightarrow \coker c \longrightarrow A' \longrightarrow \cdots .`}</MD>
      </Exercise>

      <Example num="1.7.6" title="the Five Lemma">
        <p>Suppose</p>
        <div className="my-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <MD>{String.raw`\begin{array}{ccccccccc}
F & \longrightarrow & G & \longrightarrow & H & \longrightarrow & I & \longrightarrow & J \\
\big\uparrow{\scriptstyle \alpha} & & \big\uparrow{\scriptstyle \beta} & & \big\uparrow{\scriptstyle \gamma} & & \big\uparrow{\scriptstyle \delta} & & \big\uparrow{\scriptstyle \epsilon} \\
A & \longrightarrow & B & \longrightarrow & C & \longrightarrow & D & \longrightarrow & E
\end{array}`}</MD>
          </div>
          <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">(1.7.6.1)</div>
        </div>
        <p>where the rows are exact and the squares commute.</p>
        <p>
          Suppose <M>{String.raw`\alpha, \beta, \delta, \epsilon`}</M> are isomorphisms. We will
          show that <M>{String.raw`\gamma`}</M> is an isomorphism.
        </p>
        <p>
          We first compute the cohomology of the total complex using the rightward orientation
          (1.7.2.1). We choose this because we see that we will get lots of zeros. Then{' '}
          <M>{String.raw`{}_{\rightarrow}E_1^{\bullet,\bullet}`}</M> looks like this:
        </p>
        <MD>{String.raw`\begin{array}{ccccc}
? & 0 & 0 & 0 & ? \\
\big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow & \big\uparrow \\
? & 0 & 0 & 0 & ?
\end{array}`}</MD>
        <p>
          Then <M>{String.raw`{}_{\rightarrow}E_2`}</M> looks similar, and the sequence will
          converge by <M>{String.raw`E_2`}</M>, as we will never get any arrows between two
          nonzero entries in a table thereafter. We can’t conclude that the cohomology of the
          total complex vanishes, but we can note that it vanishes in all but four degrees — and
          most important, it vanishes in the two degrees corresponding to the entries{' '}
          <M>{String.raw`C`}</M> and <M>{String.raw`H`}</M> (the source and target of{' '}
          <M>{String.raw`\gamma`}</M>).
        </p>
        <p>
          We next compute this using the upward orientation (1.7.3.1). Then{' '}
          <M>{String.raw`{}_{\uparrow}E_1`}</M> looks like this:
        </p>
        <MD>{String.raw`\begin{array}{ccccccccc}
0 & \longrightarrow & 0 & \longrightarrow & ? & \longrightarrow & 0 & \longrightarrow & 0 \\[10pt]
0 & \longrightarrow & 0 & \longrightarrow & ? & \longrightarrow & 0 & \longrightarrow & 0
\end{array}`}</MD>
        <p>
          and the spectral sequence converges at this step. We wish to show that those two
          question marks are zero. But they are precisely the cohomology groups of the total
          complex that we just showed <em>were</em> zero — so we are done!
        </p>
      </Example>

      <Expand kind="widget" title="Which hypothesis buys which conclusion?">
        <p>
          The point of Exercises 1.7.C and 1.7.D is that the spectral sequence proof shows you
          exactly how much of each hypothesis is used. Switch one of the four isomorphisms off
          and see which zero turns into a question mark.
        </p>
        <FiveLemmaWidget />
      </Expand>

      <p>
        The best way to become comfortable with this sort of argument is to try it out yourself
        several times, and realize that it really is easy. So you should do the following
        exercises! Many can readily be done directly, but you should deliberately try to use this
        spectral sequence machinery in order to get practice and develop confidence.
      </p>

      <Exercise num="1.7.C" title="a subtler Five Lemma">
        <p>
          By looking at the spectral sequence proof of the Five Lemma above, prove a subtler
          version of the Five Lemma, where one of the isomorphisms can instead just be required
          to be an injection, and another can instead just be required to be a surjection. (I am
          deliberately not telling you which ones, so you can see how the spectral sequence is
          telling you how to improve the result.)
        </p>
      </Exercise>

      <Exercise num="1.7.D" title="another subtle version of the Five Lemma">
        <p>
          If <M>{String.raw`\beta`}</M> and <M>{String.raw`\delta`}</M> (in (1.7.6.1)) are
          injective, and <M>{String.raw`\alpha`}</M> is surjective, show that{' '}
          <M>{String.raw`\gamma`}</M> is injective. Give the dual statement (whose proof is of
          course essentially the same).
        </p>
      </Exercise>

      <p>
        The next two exercises no longer involve first quadrant double complexes. You will have to
        think a little to realize why there is no reason for confusion or alarm.
      </p>

      <Exercise num="1.7.E" title="the mapping cone">
        <p>
          Suppose <M>{String.raw`\mu \colon A^\bullet \to B^\bullet`}</M> is a morphism of
          complexes. Suppose <M>{String.raw`C^\bullet`}</M> is the single complex associated to
          the double complex <M>{String.raw`A^\bullet \to B^\bullet`}</M>. (
          <M>{String.raw`C^\bullet`}</M> is called the{' '}
          <strong><C id="mapping-cone">mapping cone</C></strong> of{' '}
          <M>{String.raw`\mu`}</M>.) Show that there is a long exact sequence of complexes:
        </p>
        <MD>{String.raw`\cdots \to H^{i-1}(C^\bullet) \to H^i(A^\bullet) \to H^i(B^\bullet) \to H^i(C^\bullet) \to H^{i+1}(A^\bullet) \to \cdots .`}</MD>
        <p>
          (There is a slight notational ambiguity here; depending on how you index your double
          complex, your long exact sequence might look slightly different.) In particular, we will
          use the fact that <M>{String.raw`\mu`}</M> induces an isomorphism on cohomology if and
          only if the mapping cone is exact. (We won’t use it until the proof of Theorem 18.2.4.)
        </p>
      </Exercise>

      <Exercise num="1.7.F">
        <p>
          Use spectral sequences to show that a short exact sequence of complexes gives a long
          exact sequence in cohomology (Exercise 1.6.C). (This is a generalization of Exercise
          1.7.E.)
        </p>
      </Exercise>

      <p>
        The Grothendieck composition-of-functors spectral sequence (Theorem 23.3.5) will be an
        important example of a spectral sequence that specializes in a number of useful ways.
      </p>

      <p>
        You are now ready to go out into the world and use spectral sequences to your heart’s
        content!
      </p>

      <p id="n1.7.7">
        <strong>1.7.7. ⋆⋆Complete definition of the spectral sequence, and proof.</strong>
      </p>

      <p>
        You should most definitely not read this section any time soon after reading the
        introduction to spectral sequences above. Instead, flip quickly through it to convince
        yourself that nothing fancy is involved.
      </p>

      <Remark num="1.7.8" title="spectral sequences are actually spectral functors">
        <p>
          It is useful to notice that the proof implies that spectral sequences are functorial in
          the <M>{String.raw`0`}</M>th page: the spectral sequence formalism has good functorial
          properties in the double complex. Unfortunately the terminology “spectral functor” that
          Grothendieck used in <Cite k="Gr1" at="§2.4" /> did not catch on.
        </p>
      </Remark>

      <p id="n1.7.9">
        <strong>1.7.9.</strong> <em>Goals.</em> We consider the rightward orientation. The upward
        orientation is of course a trivial variation of this. We wish to describe the pages and
        differentials of the spectral sequence explicitly, and prove that they behave the way we
        said they did. More precisely, we wish to:
      </p>

      <p>
        (a) describe <M>{String.raw`E_r^{p,q}`}</M> (and verify that{' '}
        <M>{String.raw`E_0^{p,q}`}</M> is indeed <M>{String.raw`E^{p,q}`}</M>),
      </p>
      <p>
        (b) verify that <M>{String.raw`H^k(E^\bullet)`}</M> is filtered by{' '}
        <M>{String.raw`E_\infty^{p, k-p}`}</M> as in (1.7.2.2),
      </p>
      <p>
        (c) describe <M>{String.raw`d_r`}</M> and verify that{' '}
        <M>{String.raw`d_r^2 = 0`}</M>, and
      </p>
      <p>
        (d) verify that <M>{String.raw`E_{r+1}^{p,q}`}</M> is given by cohomology using{' '}
        <M>{String.raw`d_r`}</M>.
      </p>

      <p>
        Before tackling these goals, you can impress your friends by giving this short description
        of the pages and differentials of the spectral sequence. We say that an element of{' '}
        <M>{String.raw`E^{\bullet,\bullet}`}</M> is a{' '}
        <strong><M>{String.raw`(p,q)`}</M>-strip</strong> if it is an element of{' '}
        <M>{String.raw`\oplus_{l \ge 0} E^{p-l, q+l}`}</M> (see Fig. 1.1). Its nonzero entries lie
        on an “upper-leftwards” semi-infinite antidiagonal starting with position{' '}
        <M>{String.raw`(p, q)`}</M>. We say that the <M>{String.raw`(p,q)`}</M>-entry (the
        projection to <M>{String.raw`E^{p,q}`}</M>) is the <em>leading term</em> of the{' '}
        <M>{String.raw`(p,q)`}</M>-strip. Let{' '}
        <M>{String.raw`\boxed{S^{p,q}} \subset E^{\bullet,\bullet}`}</M> be the submodule of all
        the <M>{String.raw`(p,q)`}</M>-strips. Clearly{' '}
        <M>{String.raw`S^{p,q} \subset E^{p+q}`}</M>, and{' '}
        <M>{String.raw`S^{k,0} = E^k`}</M>.
      </p>

      <Fig id="1.1" />

      <Expand kind="widget" title="Slide a (p, q)-strip around the double complex">
        <p>
          Figure 1.1 is a static snapshot of a moving object: the strip slides as{' '}
          <M>{String.raw`(p,q)`}</M> changes, and the whole spectral sequence is a bookkeeping
          device for how far the differential pushes a strip up the antidiagonal. Move{' '}
          <M>{String.raw`p`}</M>, <M>{String.raw`q`}</M> and <M>{String.raw`r`}</M> and watch
          both.
        </p>
        <StripWidget />
      </Expand>

      <p>
        Note that the differential{' '}
        <M>{String.raw`d = d_{\uparrow} + d_{\rightarrow}`}</M> sends a{' '}
        <M>{String.raw`(p,q)`}</M>-strip <M>{String.raw`x`}</M> to a{' '}
        <M>{String.raw`(p+1, q)`}</M>-strip <M>{String.raw`dx`}</M>. If{' '}
        <M>{String.raw`dx`}</M> is furthermore a <M>{String.raw`(p-r+1, q+r)`}</M>-strip (
        <M>{String.raw`r \in \Z_{\ge 0}`}</M>), we say that <M>{String.raw`x`}</M> is an{' '}
        <em><M>{String.raw`r`}</M>-closed <M>{String.raw`(p,q)`}</M>-strip</em> — “the
        differential knocks <M>{String.raw`x`}</M> at least <M>{String.raw`r`}</M> terms deeper
        into the filtration”. We denote the set of <M>{String.raw`r`}</M>-closed{' '}
        <M>{String.raw`(p,q)`}</M>-strips <M>{String.raw`\boxed{S_r^{p,q}}`}</M> (so for example{' '}
        <M>{String.raw`S_0^{p,q} = S^{p,q}`}</M>, and{' '}
        <M>{String.raw`S_0^{k,0} = E^k`}</M>). An element of{' '}
        <M>{String.raw`S_r^{p,q}`}</M> may be depicted as:
      </p>

      <MD>{String.raw`\begin{array}{cccccc}
\ddots & \longrightarrow & ? & & & \\
 & & \big\uparrow & & & \\
 & *^{p-2,q+2} & \longrightarrow & 0 & & \\
 & & & \big\uparrow & & \\
 & & *^{p-1,q+1} & \longrightarrow & 0 & \\
 & & & & \big\uparrow & \\
 & & & *^{p,q} & \longrightarrow & 0
\end{array}`}</MD>

      <p id="n1.7.10">
        <strong>1.7.10.</strong>{' '}
        <em>Preliminary definition of <M>{String.raw`E_r^{p,q}`}</M>.</em> We are now ready to
        give a first definition of <M>{String.raw`E_r^{p,q}`}</M>, which by construction should be
        a subquotient of <M>{String.raw`E^{p,q} = E_0^{p,q}`}</M>. We describe it as such by
        describing two submodules{' '}
        <M>{String.raw`Y_r^{p,q} \subset X_r^{p,q} \subset E^{p,q}`}</M>, and defining{' '}
        <M>{String.raw`E_r^{p,q} = X_r^{p,q}/Y_r^{p,q}`}</M>. Let{' '}
        <M>{String.raw`X_r^{p,q}`}</M> be those elements of <M>{String.raw`E^{p,q}`}</M> that are
        the leading terms of <M>{String.raw`r`}</M>-closed <M>{String.raw`(p,q)`}</M>-strips. Note
        that by definition, <M>{String.raw`d`}</M> sends{' '}
        <M>{String.raw`(r-1)`}</M>-closed{' '}
        <M>{String.raw`(p+(r-1)-1, q-(r-1))`}</M>-strips to{' '}
        <M>{String.raw`(p,q)`}</M>-strips. Let <M>{String.raw`Y_r^{p,q}`}</M> be the leading (
        <M>{String.raw`(p,q)`}</M>)-terms of the differential <M>{String.raw`d`}</M> of{' '}
        <M>{String.raw`(r-1)`}</M>-closed{' '}
        <M>{String.raw`(p+(r-1)-1, q-(r-1))`}</M>-strips (where the differential is considered as
        a <M>{String.raw`(p,q)`}</M>-strip).
      </p>

      <Exercise num="1.7.G" title="reality check">
        <p>
          Verify that <M>{String.raw`E_0^{p,q}`}</M> is (canonically isomorphic to){' '}
          <M>{String.raw`E^{p,q}`}</M>.
        </p>
      </Exercise>

      <p>
        We next give the definition of the differential <M>{String.raw`d_r`}</M> of such an
        element <M>{String.raw`x \in X_r^{p,q}`}</M>. We take <em>any</em>{' '}
        <M>{String.raw`r`}</M>-closed <M>{String.raw`(p,q)`}</M>-strip with leading term{' '}
        <M>{String.raw`x`}</M>. Its differential <M>{String.raw`d`}</M> is a{' '}
        <M>{String.raw`(p - r + 1, q + r)`}</M>-strip, and we take its leading term. The choice of
        the <M>{String.raw`r`}</M>-closed <M>{String.raw`(p,q)`}</M>-strip means that this is not
        a well-defined element of <M>{String.raw`E^{p,q}`}</M>. But it is well-defined modulo the
        differentials of the <M>{String.raw`(r-1)`}</M>-closed{' '}
        <M>{String.raw`(p-1, q+1)`}</M>-strips, and hence gives a map{' '}
        <M>{String.raw`E_r^{p,q} \to E_r^{p-r+1, q+r}`}</M>.
      </p>

      <p>
        This definition is fairly short, but not much fun to work with, so we will forget it, and
        instead dive into a snakes’ nest of subscripts and superscripts.
      </p>

      <p>
        We begin with making some quick but important observations about{' '}
        <M>{String.raw`(p,q)`}</M>-strips.
      </p>

      <Exercise num="1.7.H" title="not hard">
        <p>Verify the following.</p>
        <p>(a) <M>{String.raw`S^{p,q} = S^{p-1,q+1} \oplus E^{p,q}`}</M>.</p>
        <p>
          (b) (<em>Any closed <M>{String.raw`(p,q)`}</M>-strip is{' '}
          <M>{String.raw`r`}</M>-closed for all <M>{String.raw`r`}</M>.</em>) Any element{' '}
          <M>{String.raw`x`}</M> of <M>{String.raw`S^{p,q} = S_0^{p,q}`}</M> that is a cycle
          (i.e., <M>{String.raw`dx = 0`}</M>) is automatically in{' '}
          <M>{String.raw`S_r^{p,q}`}</M> for all <M>{String.raw`r`}</M>. For example, this holds
          when <M>{String.raw`x`}</M> is a boundary (i.e., of the form{' '}
          <M>{String.raw`dy`}</M>).
        </p>
        <p>(c) Show that for fixed <M>{String.raw`p, q`}</M>,</p>
        <MD>{String.raw`S_0^{p,q} \supset S_1^{p,q} \supset \cdots \supset S_r^{p,q} \supset \cdots`}</MD>
        <p>
          stabilizes for <M>{String.raw`r \gg 0`}</M> (i.e.,{' '}
          <M>{String.raw`S_r^{p,q} = S_{r+1}^{p,q} = \cdots`}</M>). Denote the stabilized module{' '}
          <M>{String.raw`S_\infty^{p,q}`}</M>. Show <M>{String.raw`S_\infty^{p,q}`}</M> is the set
          of closed <M>{String.raw`(p,q)`}</M>-strips (those{' '}
          <M>{String.raw`(p,q)`}</M>-strips annihilated by <M>{String.raw`d`}</M>, i.e., the
          cycles). In particular, <M>{String.raw`S_\infty^{k,0}`}</M> is the set of cycles in{' '}
          <M>{String.raw`E^k`}</M>.
        </p>
      </Exercise>

      <p id="n1.7.11">
        <strong>1.7.11.</strong> <em>Defining <M>{String.raw`E_r^{p,q}`}</M>.</em> Define{' '}
        <M>{String.raw`X_r^{p,q} := S_r^{p,q} / S_{r-1}^{p-1,q+1}`}</M> and
      </p>

      <MD>{String.raw`Y_r^{p,q} := \left( d S_{r-1}^{p+(r-1)-1, q-(r-1)} + S_{r-1}^{p-1,q+1} \right) \big/ S_{r-1}^{p-1,q+1}.`}</MD>

      <p>
        Then <M>{String.raw`Y_r^{p,q} \subset X_r^{p,q}`}</M> by Exercise 1.7.H(b). We define
      </p>

      <Tagged tag="1.7.11.1">
        <MD>{String.raw`E_r^{p,q} = \frac{X_r^{p,q}}{Y_r^{p,q}} = \frac{S_r^{p,q}}{d S_{r-1}^{p+(r-1)-1, q-(r-1)} + S_{r-1}^{p-1, q+1}}`}</MD>
      </Tagged>

      <p>We have completed Goal 1.7.9(a).</p>

      <p>
        You are welcome to verify that these definitions of <M>{String.raw`X_r^{p,q}`}</M> and{' '}
        <M>{String.raw`Y_r^{p,q}`}</M> and hence <M>{String.raw`E_r^{p,q}`}</M> agree with the
        earlier ones of <Ref to="/ch01#n1.7.10">§1.7.10</Ref> (and in particular{' '}
        <M>{String.raw`X_r^{p,q}`}</M> and <M>{String.raw`Y_r^{p,q}`}</M> are both submodules of{' '}
        <M>{String.raw`E^{p,q}`}</M>), but we won’t need this fact.
      </p>

      <Exercise
        num="1.7.I"
        title="E_∞^{p,k−p} gives subquotients of H^k(E•)"
      >
        <p>
          By Exercise 1.7.H(c), <M>{String.raw`E_r^{p,q}`}</M> stabilizes as{' '}
          <M>{String.raw`r \to \infty`}</M>. For <M>{String.raw`r \gg 0`}</M>, interpret{' '}
          <M>{String.raw`S_r^{p,q} / d S_{r-1}^{p+(r-1)-1, q-(r-1)}`}</M> as the cycles in{' '}
          <M>{String.raw`S_\infty^{p,q} \subset E^{p+q}`}</M> modulo those boundary elements of{' '}
          <M>{String.raw`d E^{p+q-1}`}</M> contained in{' '}
          <M>{String.raw`S_\infty^{p,q}`}</M>. Finally, show that{' '}
          <M>{String.raw`H^k(E^\bullet)`}</M> is indeed filtered as described in (1.7.2.2).
        </p>
      </Exercise>

      <p>We have completed Goal 1.7.9(b).</p>

      <p id="n1.7.12">
        <strong>1.7.12.</strong> <em>Definition of <M>{String.raw`d_r`}</M>.</em>
      </p>

      <p>
        We shall see that the map{' '}
        <M>{String.raw`d_r \colon E_r^{p,q} \to E_r^{p-r+1, q+r}`}</M> is just induced by our
        differential <M>{String.raw`d`}</M>. Notice that <M>{String.raw`d`}</M> sends{' '}
        <M>{String.raw`r`}</M>-closed <M>{String.raw`(p,q)`}</M>-strips{' '}
        <M>{String.raw`S_r^{p,q}`}</M> to <M>{String.raw`(p-r+1, q+r)`}</M>-strips{' '}
        <M>{String.raw`S^{p-r+1,q+r}`}</M>, by the definition “<M>{String.raw`r`}</M>-closed”. By
        Exercise 1.7.H(b), the image lies in <M>{String.raw`S_r^{p-r+1,q+r}`}</M>.
      </p>

      <Exercise num="1.7.J">
        <p>Verify that <M>{String.raw`d`}</M> sends</p>
        <MD>{String.raw`d S_{r-1}^{p+(r-1)-1, q-(r-1)} + S_{r-1}^{p-1,q+1} \to d S_{r-1}^{(p-r+1)+(r-1)-1, (q+r)-(r-1)} + S_{r-1}^{(p-r+1)-1, (q+r)+1}.`}</MD>
        <p>
          (The first term on the left goes to <M>{String.raw`0`}</M> from{' '}
          <M>{String.raw`d^2 = 0`}</M>, and the second term on the left goes to the first term on
          the right.)
        </p>
      </Exercise>

      <p>Thus we may define</p>

      <MD>{String.raw`d_r \colon E_r^{p,q} = \frac{S_r^{p,q}}{d S_{r-1}^{p+(r-1)-1, q-(r-1)} + S_{r-1}^{p-1,q+1}} \to \frac{S_r^{p-r+1,q+r}}{d S_{r-1}^{p-1,q+1} + S_{r-1}^{p-r,q+r+1}} = E_r^{p-r+1,q+r}`}</MD>

      <p>
        and clearly <M>{String.raw`d_r^2 = 0`}</M> (as we may interpret it as taking an element of{' '}
        <M>{String.raw`S_r^{p,q}`}</M> and applying <M>{String.raw`d`}</M> twice).
      </p>

      <p>We have accomplished Goal 1.7.9(c).</p>

      <p id="n1.7.13">
        <strong>1.7.13.</strong>{' '}
        <em>
          Verifying that the cohomology of <M>{String.raw`d_r`}</M> at{' '}
          <M>{String.raw`E_r^{p,q}`}</M> is <M>{String.raw`E_{r+1}^{p,q}`}</M>.
        </em>{' '}
        We are left with the unpleasant job of verifying that the cohomology of
      </p>

      <Tagged tag="1.7.13.1">
        <MD>{String.raw`\frac{S_r^{p+r-1,q-r}}{d S_{r-1}^{p+2r-3, q-2r+1} + S_{r-1}^{p+r-2, q-r+1}} \xrightarrow{\;d_r\;} \frac{S_r^{p,q}}{d S_{r-1}^{p+r-2,q-r+1} + S_{r-1}^{p-1,q+1}} \xrightarrow{\;d_r\;} \frac{S_r^{p-r+1,q+r}}{d S_{r-1}^{p-1,q+1} + S_{r-1}^{p-r,q+r+1}}`}</MD>
      </Tagged>

      <p>is naturally identified with</p>

      <MD>{String.raw`\frac{S_{r+1}^{p,q}}{d S_r^{p+r-1,q-r} + S_r^{p-1,q+1}}`}</MD>

      <p>and this will conclude our final Goal 1.7.9(d).</p>

      <p>
        We begin by understanding the kernel of the right map of (1.7.13.1). Suppose{' '}
        <M>{String.raw`a \in S_r^{p,q}`}</M> is mapped to <M>{String.raw`0`}</M>. This means that{' '}
        <M>{String.raw`da = db + c`}</M>, where{' '}
        <M>{String.raw`b \in S_{r-1}^{p-1,q+1}`}</M>. If <M>{String.raw`u = a - b`}</M>, then{' '}
        <M>{String.raw`u \in S^{p,q}`}</M>, while{' '}
        <M>{String.raw`du = c \in S_{r-1}^{p-r,q+r+1} \subset S^{p-r,q+r+1}`}</M>, from which{' '}
        <M>{String.raw`u`}</M> is <M>{String.raw`(r+1)`}</M>-closed, i.e.,{' '}
        <M>{String.raw`u \in S_{r+1}^{p,q}`}</M>. Thus{' '}
        <M>{String.raw`a = b + u \in S_{r-1}^{p-1,q+1} + S_{r+1}^{p,q}`}</M>. Conversely, any{' '}
        <M>{String.raw`a \in S_{r-1}^{p-1,q+1} + S_{r+1}^{p,q}`}</M> satisfies
      </p>

      <MD>{String.raw`da \in d S_{r-1}^{p-1,q+1} + d S_{r+1}^{p,q} \subset d S_{r-1}^{p-1,q+1} + S_{r-1}^{p-r,q+r+1}`}</MD>

      <p>
        (using{' '}
        <M>{String.raw`d S_{r+1}^{p,q} \subset S_0^{p-r,q+r+1}`}</M> and Exercise 1.7.H(b)) so any
        such <M>{String.raw`a`}</M> is indeed in the kernel of
      </p>

      <MD>{String.raw`S_r^{p,q} \to \frac{S_r^{p-r+1,q+r}}{d S_{r-1}^{p-1,q+1} + S_{r-1}^{p-r,q+r+1}}.`}</MD>

      <p>Hence the kernel of the right map of (1.7.13.1) is</p>

      <MD>{String.raw`\ker = \frac{S_{r-1}^{p-1,q+1} + S_{r+1}^{p,q}}{d S_{r-1}^{p+r-2,q-r+1} + S_{r-1}^{p-1,q+1}}.`}</MD>

      <p>Next, the image of the left map of (1.7.13.1) is immediately</p>

      <MD>{String.raw`\im = \frac{d S_r^{p+r-1,q-r} + d S_{r-1}^{p+r-2,q-r+1} + S_{r-1}^{p-1,q+1}}{d S_{r-1}^{p+r-2,q-r+1} + S_{r-1}^{p-1,q+1}} = \frac{d S_r^{p+r-1,q-r} + S_{r-1}^{p-1,q+1}}{d S_{r-1}^{p+r-2,q-r+1} + S_{r-1}^{p-1,q+1}}`}</MD>

      <p>
        (as <M>{String.raw`S_r^{p+r-1,q-r}`}</M> contains{' '}
        <M>{String.raw`S_{r-1}^{p+r-2,q-r+1}`}</M>).
      </p>

      <p>Thus the cohomology of (1.7.13.1) is</p>

      <MD>{String.raw`\ker/\im = \frac{S_{r-1}^{p-1,q+1} + S_{r+1}^{p,q}}{d S_r^{p+r-1,q-r} + S_{r-1}^{p-1,q+1}} = \frac{S_{r+1}^{p,q}}{S_{r+1}^{p,q} \cap \left( d S_r^{p+r-1,q-r} + S_{r-1}^{p-1,q+1} \right)}`}</MD>

      <p>
        where the equality on the right uses the fact that{' '}
        <M>{String.raw`d S_r^{p+r-1,q-r} \subset S_{r+1}^{p,q}`}</M> and an isomorphism theorem.
        We thus must show
      </p>

      <MD>{String.raw`S_{r+1}^{p,q} \cap \left( d S_r^{p+r-1,q-r} + S_{r-1}^{p-1,q+1} \right) = d S_r^{p+r-1,q-r} + S_r^{p-1,q+1}.`}</MD>

      <p>However,</p>

      <MD>{String.raw`S_{r+1}^{p,q} \cap \left( d S_r^{p+r-1,q-r} + S_{r-1}^{p-1,q+1} \right) = d S_r^{p+r-1,q-r} + S_{r+1}^{p,q} \cap S_{r-1}^{p-1,q+1}`}</MD>

      <p>
        and <M>{String.raw`S_{r+1}^{p,q} \cap S_{r-1}^{p+1,q-1}`}</M> consists of{' '}
        <M>{String.raw`(p-1, q+1)`}</M>-strips whose differential vanishes up to row{' '}
        <M>{String.raw`p + r`}</M>, from which{' '}
        <M>{String.raw`S_{r+1}^{p,q} \cap S_{r-1}^{p-1,q+1} = S_r^{p-1,q+1}`}</M> as desired.
      </p>

      <p>
        This completes the explanation of how spectral sequences work for a first-quadrant double
        complex. The argument applies without significant change to more general situations,
        including filtered complexes.
      </p>
    </Section>
  )
}
