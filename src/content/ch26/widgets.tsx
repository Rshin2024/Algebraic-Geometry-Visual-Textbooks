/**
 * Interactive apparatus for Chapter 26 (Depth and Cohen-Macaulayness).
 *
 * Depth is, as Vakil says, an algebraic rather than geometric notion, so every
 * widget here exists to give it a moving picture: a regular sequence you build
 * one element at a time, the Ext-detector that measures how far you got, the
 * bound by dim A/p over associated primes, the slicing criterion as a machine
 * that drops dim and depth in lockstep, and fibers whose length jumps exactly
 * when flatness fails.
 *
 * Everything is self-contained, deterministic, timer-free and network-free.
 */
import { useState } from 'react'
import {
  M, WidgetFrame, Row, Readout, Slider, Toggle, Choice, Stepper,
  Plot, Axes, Curve, Dot, Seg, Note, NumberLine, Diagram,
} from '@/ui'

/* ================================================================= 26.0 ====
 * A map of the chapter, as laid out in the opening paragraphs.
 */

const CHAPTER_MAP: Record<string, { blurb: string; nodes: string[] }> = {
  bound: {
    blurb:
      'Theorem 26.1.2 (all maximal regular sequences have the same length) is the technical heart; ' +
      'Theorem 26.1.6 bounds depth by dim A/p over the associated primes.',
    nodes: ['depth', 'thm2612', 'thm2616'],
  },
  cm: {
    blurb:
      'When depth A = dim A the ring is Cohen-Macaulay. Regular local rings are (§26.2.5), and so ' +
      'are regular embeddings in smooth varieties (Proposition 26.2.6).',
    nodes: ['depth', 'cm', 'reg'],
  },
  duality: {
    blurb:
      'Cohen-Macaulayness feeds the proof of Serre duality in Chapter 30, through the Miracle ' +
      'Flatness Theorem 26.2.11.',
    nodes: ['cm', 'miracle', 'serre30'],
  },
  normality: {
    blurb:
      'Serre’s R₁ + S₂ criterion (Theorem 26.3.2) shows regular schemes are normal (§26.3.5) without ' +
      'the Auslander-Buchsbaum Theorem, and handles regular embeddings regular in codimension 1.',
    nodes: ['depth', 'r1s2', 'normal'],
  },
}

export function ChapterMapWidget() {
  const [which, setWhich] = useState('bound')
  const lit = new Set(CHAPTER_MAP[which].nodes)
  const mark = (id: string, label: string) => ({
    id,
    label: lit.has(id) ? `[ ${label} ]` : label,
  })
  return (
    <WidgetFrame
      title="What this chapter is for"
      onReset={() => setWhich('bound')}
      caption={<>{CHAPTER_MAP[which].blurb}</>}
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={[
            { value: 'bound', label: 'bounding depth' },
            { value: 'cm', label: 'Cohen-Macaulay' },
            { value: 'duality', label: 'Serre duality' },
            { value: 'normality', label: 'normality' },
          ]}
        />
      </Row>
      <Diagram
        cell={[128, 62]}
        nodes={[
          { ...mark('depth', 'depth'), at: [0, 1] },
          { ...mark('thm2612', '26.1.2'), at: [1, 0] },
          { ...mark('thm2616', '26.1.6'), at: [2, 0] },
          { ...mark('cm', 'C-M'), at: [1, 1] },
          { ...mark('reg', 'reg. emb.'), at: [2, 1] },
          { ...mark('miracle', '26.2.11'), at: [2, 2] },
          { ...mark('serre30', 'Ch. 30'), at: [3, 2] },
          { ...mark('r1s2', 'R₁ + S₂'), at: [1, 3] },
          { ...mark('normal', 'normal'), at: [2, 3] },
        ]}
        arrows={[
          { from: 'depth', to: 'thm2612' },
          { from: 'thm2612', to: 'thm2616' },
          { from: 'depth', to: 'cm' },
          { from: 'cm', to: 'reg' },
          { from: 'cm', to: 'miracle' },
          { from: 'miracle', to: 'serre30' },
          { from: 'depth', to: 'r1s2' },
          { from: 'r1s2', to: 'normal' },
        ]}
      />
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.1 ==
 * Build a regular sequence by hand.  The transition table below is a finite
 * state machine: each node is a quotient, each move is "kill this element",
 * and a move is legal exactly when the element is a non-zerodivisor.
 */

type Move = { el: string; tex: string; ok: boolean; to?: string; why: string }
type Node = { ring: string; dim: number; moves: Move[] }

const MACHINES: Record<string, { label: string; start: string; dim: number; depth: number; nodes: Record<string, Node> }> = {
  plane: {
    label: 'k[x, y]',
    start: 'n0',
    dim: 2,
    depth: 2,
    nodes: {
      n0: {
        ring: String.raw`k[x,y]`,
        dim: 2,
        moves: [
          { el: 'x', tex: 'x', ok: true, to: 'ny', why: 'k[x,y] is a domain, so every nonzero element is a non-zerodivisor.' },
          { el: 'y', tex: 'y', ok: true, to: 'nx', why: 'k[x,y] is a domain, so every nonzero element is a non-zerodivisor.' },
          { el: 'x+y', tex: 'x+y', ok: true, to: 'nx2', why: 'k[x,y] is a domain, so every nonzero element is a non-zerodivisor.' },
          { el: 'xy', tex: 'xy', ok: true, to: 'ncross', why: 'k[x,y] is a domain, so every nonzero element is a non-zerodivisor.' },
        ],
      },
      ny: {
        ring: String.raw`k[x,y]/(x) \cong k[y]`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: false, why: 'x is now 0, and 0 kills everything.' },
          { el: 'y', tex: 'y', ok: true, to: 'pt', why: 'k[y] is a domain.' },
          { el: 'x+y', tex: 'x+y', ok: true, to: 'pt', why: 'x + y is y here, and k[y] is a domain.' },
          { el: 'xy', tex: 'xy', ok: false, why: 'xy is now 0.' },
        ],
      },
      nx: {
        ring: String.raw`k[x,y]/(y) \cong k[x]`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: true, to: 'pt', why: 'k[x] is a domain.' },
          { el: 'y', tex: 'y', ok: false, why: 'y is now 0.' },
          { el: 'x+y', tex: 'x+y', ok: true, to: 'pt', why: 'x + y is x here, and k[x] is a domain.' },
          { el: 'xy', tex: 'xy', ok: false, why: 'xy is now 0.' },
        ],
      },
      nx2: {
        ring: String.raw`k[x,y]/(x+y) \cong k[x]`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: true, to: 'pt', why: 'k[x] is a domain.' },
          { el: 'y', tex: 'y', ok: true, to: 'pt', why: 'y is −x here, and k[x] is a domain.' },
          { el: 'x+y', tex: 'x+y', ok: false, why: 'x + y is now 0.' },
          { el: 'xy', tex: 'xy', ok: true, to: 'pt', why: 'xy is −x², nonzero in the domain k[x].' },
        ],
      },
      ncross: {
        ring: String.raw`k[x,y]/(xy)`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: false, why: 'x · y = 0 and y ≠ 0, so x is a zerodivisor.' },
          { el: 'y', tex: 'y', ok: false, why: 'y · x = 0 and x ≠ 0, so y is a zerodivisor.' },
          { el: 'x+y', tex: 'x+y', ok: true, to: 'fat', why: '(x + y)f = 0 forces f = 0: the two axes are cut apart by x + y.' },
          { el: 'xy', tex: 'xy', ok: false, why: 'xy is now 0.' },
        ],
      },
      pt: { ring: String.raw`k`, dim: 0, moves: [] },
      fat: { ring: String.raw`k[x]/(x^2)`, dim: 0, moves: [] },
    },
  },
  cross: {
    label: 'k[x, y]/(xy)',
    start: 'n0',
    dim: 1,
    depth: 1,
    nodes: {
      n0: {
        ring: String.raw`k[x,y]/(xy)`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: false, why: 'x · y = 0: x vanishes on one whole axis.' },
          { el: 'y', tex: 'y', ok: false, why: 'y · x = 0.' },
          { el: 'x+y', tex: 'x+y', ok: true, to: 'fat', why: 'x + y vanishes only at the origin, and the origin is not an associated point.' },
          { el: 'x-y', tex: 'x-y', ok: true, to: 'fat2', why: 'Same reason: it is nonzero on each of the two axes.' },
        ],
      },
      fat: { ring: String.raw`k[x]/(x^2)`, dim: 0, moves: [] },
      fat2: { ring: String.raw`k[x]/(x^2)`, dim: 0, moves: [] },
    },
  },
  embedded: {
    label: 'k[x, y]/(x², xy)',
    start: 'n0',
    dim: 1,
    depth: 0,
    nodes: {
      n0: {
        ring: String.raw`k[x,y]/(x^2, xy) = k[x,y]/x\cdot(x,y)`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: false, why: 'x · x = 0.' },
          { el: 'y', tex: 'y', ok: false, why: 'y · x = 0.' },
          { el: 'x+y', tex: 'x+y', ok: false, why: '(x + y)·x = x² + xy = 0.' },
          { el: 'x-y', tex: 'x-y', ok: false, why: '(x − y)·x = x² − xy = 0.' },
        ],
      },
    },
  },
  twoplanes: {
    label: 'k[w, x, y, z]/(wy, wz, xy, xz)',
    start: 'n0',
    dim: 2,
    depth: 1,
    nodes: {
      n0: {
        ring: String.raw`k[w,x,y,z]/(w,x)(y,z)`,
        dim: 2,
        moves: [
          { el: 'w', tex: 'w', ok: false, why: 'w · y = 0: w vanishes identically on the plane w = x = 0.' },
          { el: 'y', tex: 'y', ok: false, why: 'y · w = 0.' },
          { el: 'w+x', tex: 'w+x', ok: false, why: '(w + x)·y = wy + xy = 0.' },
          { el: 'w-y', tex: 'w-y', ok: true, to: 'sliced', why: 'w − y is nonzero on each of the two planes, so it kills nothing: it is a non-zerodivisor.' },
        ],
      },
      sliced: {
        ring: String.raw`k[x,y,z]/(x,y)(y,z)`,
        dim: 1,
        moves: [
          { el: 'x', tex: 'x', ok: false, why: 'x · y = 0.' },
          { el: 'y', tex: 'y', ok: false, why: 'y · x = 0.' },
          { el: 'x+z', tex: 'x+z', ok: false, why: '(x + z)·y = xy + yz = 0 — the embedded point at the origin blocks every element of m.' },
          { el: 'x-z', tex: 'x-z', ok: false, why: '(x − z)·y = xy − yz = 0 — same embedded point.' },
        ],
      },
    },
  },
}

export function RegularSequenceWidget() {
  const [which, setWhich] = useState('plane')
  const [path, setPath] = useState<string[]>([])
  const [seq, setSeq] = useState<string[]>([])
  const [msg, setMsg] = useState<string>('')

  const machine = MACHINES[which]
  const cur = path.length ? path[path.length - 1] : machine.start
  const node = machine.nodes[cur]
  const reset = () => { setPath([]); setSeq([]); setMsg('') }

  const play = (m: Move) => {
    if (m.ok && m.to) {
      setPath([...path, m.to])
      setSeq([...seq, m.el])
      setMsg(`${m.el} is a non-zerodivisor. ${m.why}`)
    } else {
      setMsg(`${m.el} is a zerodivisor — the sequence cannot be extended by it. ${m.why}`)
    }
  }

  const stuck = node.moves.length > 0 && node.moves.every((m) => !m.ok)
  const done = node.dim === 0 || stuck

  return (
    <WidgetFrame
      title="Build a regular sequence, one element at a time"
      onReset={reset}
      caption={
        <>
          Every legal move divides out a non-zerodivisor, so the length of the sequence you have
          built is a lower bound for the depth. Theorem 26.1.2 says you cannot go wrong: however
          you choose, you always get stuck at the same length. Try <M>{String.raw`xy`}</M> first in{' '}
          <M>{String.raw`k[x,y]`}</M> — a clumsy start, but still depth <M>{String.raw`2`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={(v) => { setWhich(v); setPath([]); setSeq([]); setMsg('') }}
          options={Object.entries(MACHINES).map(([k, v]) => ({ value: k, label: v.label }))}
        />
      </Row>
      <Row>
        <Readout label="current quotient" value={<M>{node.ring}</M>} />
        <Readout label="dim" value={node.dim} />
        <Readout label="length so far" value={seq.length} />
        <Readout label="depth of the ring" value={machine.depth} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">
        {seq.length ? <>Sequence so far: <span className="font-mono">{seq.join(', ')}</span></> : 'No elements chosen yet.'}
      </p>
      {!done && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {node.moves.map((m) => (
            <button
              key={m.el}
              type="button"
              onClick={() => play(m)}
              className="rounded border border-stone-300 bg-white px-2 py-0.5 font-mono text-[12px] text-stone-800 hover:bg-violet-100"
            >
              kill {m.el}
            </button>
          ))}
        </div>
      )}
      {msg && <p className="mt-2 text-[12.5px] text-stone-700">{msg}</p>}
      {done && (
        <p className="mt-2 rounded bg-white px-2 py-1 text-[12.5px] text-stone-800 ring-1 ring-violet-200">
          {node.dim === 0
            ? `Nothing left to cut: the quotient is 0-dimensional, and the sequence you built has length ${seq.length}.`
            : `Every element of m is now a zerodivisor, so the sequence stops at length ${seq.length} — that is the depth.`}
          {` Here depth = ${machine.depth} and dim = ${machine.dim}${machine.depth === machine.dim ? ' — Cohen-Macaulay.' : ' — not Cohen-Macaulay.'}`}
        </p>
      )}
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.A ==
 * depth 0  <=>  every element of m is a zerodivisor  <=>  m in Ass M.
 */

const SOCLE = [
  {
    value: 'fatpt',
    label: 'k[x, y]/(x², xy)',
    ring: String.raw`k[x,y]/(x^2, xy)`,
    socle: String.raw`x`,
    ass: 'the minimal prime (x), and the embedded prime m = (x, y)',
    depth0: true,
    note: 'x is killed by all of m, so A/m ↪ A sends 1 ↦ x. That injection is exactly the statement m ∈ Ass A.',
  },
  {
    value: 'dual',
    label: 'k[ε]/(ε²)',
    ring: String.raw`k[\epsilon]/(\epsilon^2)`,
    socle: String.raw`\epsilon`,
    ass: 'only m = (ε)',
    depth0: true,
    note: 'A 0-dimensional ring can only have depth 0 — and indeed ε · m = 0.',
  },
  {
    value: 'cross',
    label: 'k[x, y]/(xy)',
    ring: String.raw`k[x,y]/(xy)`,
    socle: null,
    ass: 'the two minimal primes (x) and (y) — no embedded prime',
    depth0: false,
    note: 'No element of A is killed by all of m: x + y is a non-zerodivisor, so depth ≥ 1.',
  },
  {
    value: 'plane',
    label: 'k[x, y]',
    ring: String.raw`k[x,y]`,
    socle: null,
    ass: 'only (0)',
    depth0: false,
    note: 'A domain has no zerodivisors at all besides 0, so depth is as large as the dimension allows.',
  },
]

export function DepthZeroWidget() {
  const [which, setWhich] = useState('fatpt')
  const [el, setEl] = useState('x')
  const e = SOCLE.find((s) => s.value === which)!
  return (
    <WidgetFrame
      title="depth 0 means m is an associated prime"
      onReset={() => { setWhich('fatpt'); setEl('x') }}
      caption={
        <>
          Exercise 26.1.A in one picture: depth <M>{String.raw`M = 0`}</M> exactly when some single
          element of <M>{String.raw`M`}</M> is annihilated by the whole of <M>{String.raw`\fm`}</M>,
          which is exactly an injection <M>{String.raw`A/\fm \into M`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={SOCLE.map((s) => ({ value: s.value, label: s.label }))}
        />
      </Row>
      <Row>
        <Readout label="A" value={<M>{e.ring}</M>} />
        <Readout label="depth" value={e.depth0 ? 0 : '≥ 1'} />
      </Row>
      {e.socle ? (
        <>
          <Row>
            <Choice
              label={<>multiply the socle element <M>{e.socle}</M> by</>}
              value={el}
              onChange={setEl}
              options={[
                { value: 'x', label: 'x' },
                { value: 'y', label: 'y' },
                { value: 'x+y', label: 'x + y' },
                { value: 'eps', label: 'ε' },
              ]}
            />
          </Row>
          <p className="mt-1 text-[13px] text-stone-700">
            The product is <span className="font-mono">0</span> for every element of{' '}
            <M>{String.raw`\fm`}</M> you pick. {e.note}
          </p>
        </>
      ) : (
        <p className="mt-1 text-[13px] text-stone-700">{e.note}</p>
      )}
      <p className="mt-1 text-[12.5px] text-stone-600">Associated primes: {e.ass}.</p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.B ==
 * depth M <= dim Supp M, and how slack the inequality can be.
 */

const DEPTH_DIM = [
  { value: 'k', label: 'k', ring: String.raw`k`, dim: 0, depth: 0 },
  { value: 'eps', label: 'k[ε]/(ε²)', ring: String.raw`k[\epsilon]/(\epsilon^2)`, dim: 0, depth: 0 },
  { value: 'line', label: 'k[x]', ring: String.raw`k[x]`, dim: 1, depth: 1 },
  { value: 'emb', label: 'k[x, y]/(x², xy)', ring: String.raw`k[x,y]/(x^2,xy)`, dim: 1, depth: 0 },
  { value: 'cross', label: 'k[x, y]/(xy)', ring: String.raw`k[x,y]/(xy)`, dim: 1, depth: 1 },
  { value: 'plane', label: 'k[x, y]', ring: String.raw`k[x,y]`, dim: 2, depth: 2 },
  { value: 'twoplanes', label: 'two planes in A⁴', ring: String.raw`k[w,x,y,z]/(w,x)(y,z)`, dim: 2, depth: 1 },
  { value: 'space', label: 'k[x, y, z]', ring: String.raw`k[x,y,z]`, dim: 3, depth: 3 },
]

export function DepthVsDimWidget() {
  const [which, setWhich] = useState('twoplanes')
  const e = DEPTH_DIM.find((d) => d.value === which)!
  const bar = (n: number, tone: string) => (
    <div className="flex items-center gap-1">
      {Array.from({ length: 3 }, (_, i) => (
        <span
          key={i}
          className={`inline-block h-3.5 w-8 rounded-sm ${i < n ? tone : 'bg-stone-200'}`}
        />
      ))}
    </div>
  )
  return (
    <WidgetFrame
      title="depth ≤ dim, and how much room the inequality leaves"
      onReset={() => setWhich('twoplanes')}
      caption={
        <>
          The purple bar can never overtake the grey one: that is (26.1.1.1). Equality is
          Cohen-Macaulayness. The two planes in <M>{String.raw`\A^4`}</M> are the standard example
          where the bars disagree, and Theorem 26.1.6 will not detect it either — its bound there is{' '}
          <M>{String.raw`2`}</M>, not <M>{String.raw`1`}</M>.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={setWhich}
          options={DEPTH_DIM.map((d) => ({ value: d.value, label: d.label }))}
        />
      </Row>
      <Row>
        <Readout label="A" value={<M>{e.ring}</M>} />
        <Readout label="depth" value={e.depth} />
        <Readout label="dim" value={e.dim} />
        <Readout label="Cohen-Macaulay?" value={e.depth === e.dim ? 'yes' : 'no'} />
      </Row>
      <div className="mt-2 space-y-1.5">
        <div className="flex items-center gap-2 text-[12px] text-stone-600">
          <span className="w-12">depth</span>{bar(e.depth, 'bg-violet-500')}
        </div>
        <div className="flex items-center gap-2 text-[12px] text-stone-600">
          <span className="w-12">dim</span>{bar(e.dim, 'bg-stone-400')}
        </div>
      </div>
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.3 ==
 * The Ext-detector: Ext^i(A/m, M) vanishes below the depth and not at it.
 */

export function ExtDetectorWidget() {
  const [depth, setDepth] = useState(2)
  const [n, setN] = useState(2)
  return (
    <WidgetFrame
      title="Ext as a depth meter"
      onReset={() => { setDepth(2); setN(2) }}
      caption={
        <>
          Condition (ii) of Theorem 26.1.3 is a detector: it is satisfied for exactly those{' '}
          <M>{String.raw`n`}</M> at or below the depth. Because the condition is stated as a
          vanishing, it cannot depend on any choice of regular sequence — which is precisely why
          Theorem 26.1.2 is true.
        </>
      }
    >
      <Row>
        <Slider label={<>depth <M>{String.raw`M`}</M></>} value={depth} onChange={setDepth} min={0} max={5} />
        <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={0} max={5} />
      </Row>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {Array.from({ length: 6 }, (_, i) => {
          const vanishes = i < depth
          return (
            <span
              key={i}
              className={`inline-flex min-w-[86px] flex-col items-center rounded border px-2 py-1 text-[11.5px] ${
                vanishes ? 'border-violet-300 bg-violet-100 text-violet-900' : 'border-stone-300 bg-white text-stone-700'
              } ${i < n ? 'ring-2 ring-amber-400' : ''}`}
            >
              <span className="font-mono">i = {i}</span>
              <span>{vanishes ? 'Ext = 0' : i === depth ? 'Ext ≠ 0' : 'Ext ?'}</span>
            </span>
          )
        })}
      </div>
      <Row>
        <Readout label="(ii) holds for this n" value={n <= depth ? 'yes' : 'no'} />
        <Readout
          label="(iii): regular sequence of length n"
          value={n <= depth ? 'exists' : 'impossible'}
        />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">
        Amber outlines mark the range <M>{String.raw`i < n`}</M> that condition (ii) asks about.
      </p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.4 ==
 * The algorithm of §26.1.4, run as a loop.
 */

const ALGO: Record<string, { label: string; steps: { ring: string; nzd: string | null; note: string }[] }> = {
  space: {
    label: 'k[x, y, z]',
    steps: [
      { ring: String.raw`k[x,y,z]`, nzd: 'x', note: 'a domain: pick anything nonzero' },
      { ring: String.raw`k[y,z]`, nzd: 'y', note: 'still a domain' },
      { ring: String.raw`k[z]`, nzd: 'z', note: 'still a domain' },
      { ring: String.raw`k`, nzd: null, note: 'dimension 0; nothing left in m, so we stop' },
    ],
  },
  twoplanes: {
    label: 'two planes in A⁴',
    steps: [
      { ring: String.raw`k[w,x,y,z]/(w,x)(y,z)`, nzd: 'w − y', note: 'the one kind of element that is not a zerodivisor' },
      { ring: String.raw`k[x,y,z]/(x,y)(y,z)`, nzd: null, note: 'an embedded point at the origin: every element of m is a zerodivisor' },
    ],
  },
  emb: {
    label: 'k[x, y]/(x², xy)',
    steps: [
      { ring: String.raw`k[x,y]/(x^2,xy)`, nzd: null, note: 'x is killed by all of m from the start' },
    ],
  },
}

export function DepthAlgorithmWidget() {
  const [which, setWhich] = useState('twoplanes')
  const [step, setStep] = useState(0)
  const run = ALGO[which]
  const s = run.steps[Math.min(step, run.steps.length - 1)]
  const finished = step >= run.steps.length - 1
  return (
    <WidgetFrame
      title="§26.1.4: turning the crank"
      onReset={() => setStep(0)}
      caption={
        <>
          Branch (a) is “stop, depth <M>{String.raw`= 0`}</M>”; branch (b) is “divide and repeat”.
          Exercise 26.1.E says branch (b) really does cost exactly one unit of depth, and Exercise
          26.1.B says the loop must halt.
        </>
      }
    >
      <Row>
        <Choice
          value={which}
          onChange={(v) => { setWhich(v); setStep(0) }}
          options={Object.entries(ALGO).map(([k, v]) => ({ value: k, label: v.label }))}
        />
        <button
          type="button"
          onClick={() => setStep((v) => Math.min(v + 1, run.steps.length - 1))}
          disabled={finished}
          className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[12px] text-stone-700 hover:bg-stone-100 disabled:opacity-40"
        >
          Step
        </button>
      </Row>
      <Row>
        <Readout label="current module" value={<M>{s.ring}</M>} />
        <Readout label="branch" value={s.nzd ? '(b) divide' : '(a) stop'} />
        <Readout label="depth so far" value={Math.min(step, run.steps.length - 1)} />
      </Row>
      <p className="mt-1 text-[13px] text-stone-700">
        {s.nzd
          ? <>Is there a non-zerodivisor in <M>{String.raw`\fm`}</M>? Yes — <span className="font-mono">{s.nzd}</span> ({s.note}). Replace <M>{String.raw`M`}</M> by <M>{String.raw`M/xM`}</M>.</>
          : <>Is there a non-zerodivisor in <M>{String.raw`\fm`}</M>? No ({s.note}). So the depth of this module is <span className="font-mono">0</span>, and the original depth is <span className="font-mono">{run.steps.length - 1}</span>.</>}
      </p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.G ==
 * Two coordinate 2-planes in A^4 meeting at the origin, sliced by w − y.
 */

export function TwoPlanesWidget() {
  const [t, setT] = useState(0)
  const [slice, setSlice] = useState(true)
  // A schematic 2-D projection: each plane is drawn as a parallelogram with a
  // corner at the origin, so the two sheets touch only there.
  const u1: [number, number] = [1.7, 0.45]   // w-direction
  const v1: [number, number] = [0.55, 1.5]   // x-direction
  const u2: [number, number] = [-1.7, -0.45] // y-direction
  const v2: [number, number] = [-0.55, -1.5] // z-direction
  const add = (a: [number, number], b: [number, number], s = 1): [number, number] => [a[0] + s * b[0], a[1] + s * b[1]]
  const quad = (u: [number, number], v: [number, number], stroke: string) => (
    <>
      <Seg from={[0, 0]} to={u} stroke={stroke} />
      <Seg from={u} to={add(u, v)} stroke={stroke} />
      <Seg from={add(u, v)} to={v} stroke={stroke} />
      <Seg from={v} to={[0, 0]} stroke={stroke} />
    </>
  )
  const a1 = add([0, 0], u1, t)
  const a2 = add([0, 0], u2, t)
  return (
    <WidgetFrame
      title="Two planes in A⁴, cut by w − y"
      onReset={() => { setT(0); setSlice(true) }}
      caption={
        <>
          <M>{String.raw`X = V(w,x) \cup V(y,z)`}</M>: two 2-planes meeting only at the origin, so{' '}
          <M>{String.raw`\dim X = 2`}</M>. The function <M>{String.raw`w-y`}</M> is nonzero on each
          plane, hence a non-zerodivisor. Slide <M>{String.raw`t`}</M> away from{' '}
          <M>{String.raw`0`}</M> and the slice is two <em>disjoint</em> lines; at{' '}
          <M>{String.raw`t = 0`}</M> they collide and leave an embedded point (the fuzzy dot), which
          blocks every further element of <M>{String.raw`\fm`}</M>. Depth 1, dimension 2.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`w - y = t`}</M>} value={t} onChange={setT} min={-0.8} max={0.8} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="show the slice" value={slice} onChange={setSlice} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.4, 2.4]} height={280}>
        {quad(u1, v1, '#7c3aed')}
        {quad(u2, v2, '#0ea5e9')}
        <Note x={1.55} y={1.35} anchor="middle" fill="#7c3aed">{'V(y, z)'}</Note>
        <Note x={-1.55} y={-1.65} anchor="middle" fill="#0ea5e9">{'V(w, x)'}</Note>
        {slice && (
          <>
            <Seg from={a1} to={add(a1, v1)} stroke="#b45309" width={2.5} />
            <Seg from={a2} to={add(a2, v2)} stroke="#b45309" width={2.5} />
          </>
        )}
        {slice && Math.abs(t) < 0.03 && <Dot x={0} y={0} r={8} fill="#a8a29e" />}
        <Dot x={0} y={0} r={3.4} fill="#1c1917" label="0" labelDx={8} labelDy={14} />
      </Plot>
      <Row>
        <Readout label="slice" value={Math.abs(t) < 0.03 ? 'two lines meeting at 0' : 'two disjoint lines'} />
        <Readout label="embedded point" value={Math.abs(t) < 0.03 ? 'yes, at the origin' : 'none'} />
        <Readout label="depth of the slice at 0" value={Math.abs(t) < 0.03 ? 0 : '—'} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================= 26.1.6 ==
 * The Ischebeck bound: depth <= min over p in Ass M of dim A/p.
 */

const ASS_EXAMPLES = [
  {
    value: 'emb',
    label: 'k[x, y]/(x², xy)',
    ring: String.raw`k[x,y]/(x^2,xy)`,
    depth: 0,
    primes: [{ p: String.raw`(x)`, d: 1, kind: 'minimal' }, { p: String.raw`(x,y)`, d: 0, kind: 'embedded' }],
    note: 'The embedded prime is m itself, of coheight 0, so the bound is 0 — and it is attained.',
  },
  {
    value: 'cross',
    label: 'k[x, y]/(xy)',
    ring: String.raw`k[x,y]/(xy)`,
    depth: 1,
    primes: [{ p: String.raw`(x)`, d: 1, kind: 'minimal' }, { p: String.raw`(y)`, d: 1, kind: 'minimal' }],
    note: 'Two associated primes, each with dim A/p = 1, so depth ≤ 1 — attained.',
  },
  {
    value: 'axes3',
    label: 'three axes in A³',
    ring: String.raw`k[x,y,z]/(xy,xz,yz)`,
    depth: 1,
    primes: [
      { p: String.raw`(x,y)`, d: 1, kind: 'minimal' },
      { p: String.raw`(x,z)`, d: 1, kind: 'minimal' },
      { p: String.raw`(y,z)`, d: 1, kind: 'minimal' },
    ],
    note: 'Bound 1, attained: three concurrent lines have no embedded point.',
  },
  {
    value: 'twoplanes',
    label: 'two planes in A⁴',
    ring: String.raw`k[w,x,y,z]/(w,x)(y,z)`,
    depth: 1,
    primes: [{ p: String.raw`(w,x)`, d: 2, kind: 'minimal' }, { p: String.raw`(y,z)`, d: 2, kind: 'minimal' }],
    note: 'The bound says depth ≤ 2, but the depth is actually 1: Theorem 26.1.6 is not sharp.',
  },
  {
    value: 'plane',
    label: 'k[x, y]',
    ring: String.raw`k[x,y]`,
    depth: 2,
    primes: [{ p: String.raw`(0)`, d: 2, kind: 'minimal' }],
    note: 'One associated prime, the generic one; bound 2, attained.',
  },
]

export function IschebeckWidget() {
  const [which, setWhich] = useState('twoplanes')
  const e = ASS_EXAMPLES.find((x) => x.value === which)!
  const bound = Math.min(...e.primes.map((p) => p.d))
  return (
    <WidgetFrame
      title="depth ≤ min dim A/p over associated primes"
      onReset={() => setWhich('twoplanes')}
      caption={
        <>
          Theorem 26.1.6 reads geometrically: no associated point of <M>{String.raw`M`}</M> may have
          a small closure. One embedded point sitting at the closed point drags the depth all the
          way to <M>{String.raw`0`}</M>. The two planes show the bound is not sharp.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={setWhich} options={ASS_EXAMPLES.map((x) => ({ value: x.value, label: x.label }))} />
      </Row>
      <Row>
        <Readout label="A" value={<M>{e.ring}</M>} />
        <Readout label="bound" value={bound} />
        <Readout label="actual depth" value={e.depth} />
        <Readout label="sharp?" value={bound === e.depth ? 'yes' : 'no'} />
      </Row>
      <div className="mt-2 space-y-1">
        {e.primes.map((p) => (
          <div key={p.p} className="flex items-center gap-2 text-[12.5px]">
            <span className="w-24 text-stone-500">{p.kind}</span>
            <M>{p.p}</M>
            <span className="ml-auto font-mono text-stone-800">dim A/p = {p.d}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[12.5px] text-stone-600">{e.note}</p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.2.A ==
 * In dimension 1, Cohen-Macaulay is exactly "no embedded points".
 */

export function DimensionOneCMWidget() {
  const [embedded, setEmbedded] = useState(true)
  const [where, setWhere] = useState(0.5)
  return (
    <WidgetFrame
      title="A curve is Cohen-Macaulay iff it has no embedded points"
      onReset={() => { setEmbedded(true); setWhere(0.5) }}
      caption={
        <>
          Exercise 26.2.A. In dimension <M>{String.raw`1`}</M> the only way for depth to fall short
          of <M>{String.raw`1`}</M> is for <M>{String.raw`\fm`}</M> to become associated, i.e. for an
          embedded point to appear. Toggle the fuzz on and the local ring at that point drops to
          depth <M>{String.raw`0`}</M>.
        </>
      }
    >
      <Row>
        <Toggle label="embedded point" value={embedded} onChange={setEmbedded} />
        <Slider label="its location" value={where} onChange={setWhere} min={0.15} max={0.85} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <NumberLine
        label={<>{embedded ? 'Spec k[x, y]/(x², xy)-like: a line with one fat point' : 'Spec k[x]: a reduced line'}</>}
        points={
          embedded
            ? [{ at: where, kind: 'fuzzy', label: 'embedded point' }, { at: 0.15, label: '' }, { at: 0.85, label: '' }]
            : [{ at: 0.3, label: '' }, { at: 0.6, label: '' }]
        }
        generic={<>generic point</>}
      />
      <Row>
        <Readout label="dim" value={1} />
        <Readout label="depth at the marked point" value={embedded ? 0 : 1} />
        <Readout label="Cohen-Macaulay?" value={embedded ? 'no' : 'yes'} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================= 26.2.3 ==
 * The slicing criterion, run as a machine: cut by a non-zerodivisor and watch
 * dim and depth fall together (or fail to).
 */

const SLICE_RUNS: Record<string, { label: string; rows: { ring: string; dim: number; depth: number; cut: string | null }[] }> = {
  space: {
    label: 'A³',
    rows: [
      { ring: String.raw`k[x,y,z]`, dim: 3, depth: 3, cut: 'x' },
      { ring: String.raw`k[y,z]`, dim: 2, depth: 2, cut: 'y' },
      { ring: String.raw`k[z]`, dim: 1, depth: 1, cut: 'z' },
      { ring: String.raw`k`, dim: 0, depth: 0, cut: null },
    ],
  },
  quadric: {
    label: 'the cone xy = z²',
    rows: [
      { ring: String.raw`k[x,y,z]/(xy-z^2)`, dim: 2, depth: 2, cut: 'x - y' },
      { ring: String.raw`k[x,z]/(x^2-z^2)`, dim: 1, depth: 1, cut: 'x' },
      { ring: String.raw`k[z]/(z^2)`, dim: 0, depth: 0, cut: null },
    ],
  },
  twoplanes: {
    label: 'two planes in A⁴',
    rows: [
      { ring: String.raw`k[w,x,y,z]/(w,x)(y,z)`, dim: 2, depth: 1, cut: 'w - y' },
      { ring: String.raw`k[x,y,z]/(x,y)(y,z)`, dim: 1, depth: 0, cut: null },
    ],
  },
}

export function SlicingWidget() {
  const [which, setWhich] = useState('quadric')
  const [step, setStep] = useState(0)
  const run = SLICE_RUNS[which]
  const i = Math.min(step, run.rows.length - 1)
  const r = run.rows[i]
  return (
    <WidgetFrame
      title="Slicing by a non-zerodivisor"
      onReset={() => setStep(0)}
      caption={
        <>
          Krull drops the dimension by exactly one; Exercise 26.1.E drops the depth by exactly one.
          So the <em>gap</em> <M>{String.raw`\dim A - \depth A`}</M> is untouched by slicing — which
          is Theorem 26.2.3, and geometrically §26.2.4: an effective Cartier divisor inherits
          Cohen-Macaulayness, and hands it back.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={(v) => { setWhich(v); setStep(0) }} options={Object.entries(SLICE_RUNS).map(([k, v]) => ({ value: k, label: v.label }))} />
        <button
          type="button"
          onClick={() => setStep((v) => Math.min(v + 1, run.rows.length - 1))}
          disabled={i >= run.rows.length - 1}
          className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[12px] text-stone-700 hover:bg-stone-100 disabled:opacity-40"
        >
          {r.cut ? `Cut by ${r.cut}` : 'done'}
        </button>
      </Row>
      <Row>
        <Readout label="ring" value={<M>{r.ring}</M>} />
        <Readout label="dim" value={r.dim} />
        <Readout label="depth" value={r.depth} />
        <Readout label="gap" value={r.dim - r.depth} />
        <Readout label="C-M?" value={r.dim === r.depth ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">
        The gap stays constant down the whole column: {run.rows.map((x) => x.dim - x.depth).join(' → ')}.
      </p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.2.8 ==
 * The inductive definition as a decision tree you walk.
 */

export function InductiveCMWidget() {
  const [dimPos, setDimPos] = useState(true)
  const [hasNZD, setHasNZD] = useState(true)
  const [quotientCM, setQuotientCM] = useState(true)
  const verdict = !dimPos
    ? { text: 'Cohen-Macaulay, by (i)', good: true }
    : !hasNZD
      ? { text: 'not Cohen-Macaulay, by (iia)', good: false }
      : quotientCM
        ? { text: 'Cohen-Macaulay, by (iib)', good: true }
        : { text: 'not Cohen-Macaulay, by (iib)', good: false }
  return (
    <WidgetFrame
      title="§26.2.8 as a decision tree"
      onReset={() => { setDimPos(true); setHasNZD(true); setQuotientCM(true) }}
      caption={
        <>
          Exactly the shape of §26.1.4, but now the recursion is on effective Cartier divisors
          instead of on modules. Note where the asymmetry lives: at (iia) a single bad point of{' '}
          <M>{String.raw`\fm`}</M> is not enough — <em>every</em> element must be a zerodivisor.
        </>
      }
    >
      <Row>
        <Toggle label={<><M>{String.raw`\dim A > 0`}</M></>} value={dimPos} onChange={setDimPos} />
        <Toggle label={<>some element of <M>{String.raw`\fm`}</M> is a non-zerodivisor</>} value={hasNZD} onChange={setHasNZD} />
        <Toggle label={<><M>{String.raw`A/(x)`}</M> is Cohen-Macaulay</>} value={quotientCM} onChange={setQuotientCM} />
      </Row>
      <Diagram
        cell={[130, 62]}
        nodes={[
          { id: 'root', at: [0, 1], label: 'A' },
          { id: 'i', at: [1, 0], label: '(i) dim 0' },
          { id: 'iia', at: [1, 1], label: '(iia) all zd' },
          { id: 'iib', at: [1, 2], label: '(iib) A/(x)' },
          { id: 'out', at: [2, 1], label: verdict.good ? 'C-M' : 'not C-M' },
        ]}
        arrows={[
          { from: 'root', to: 'i' },
          { from: 'root', to: 'iia' },
          { from: 'root', to: 'iib' },
          { from: 'i', to: 'out', dash: !(!dimPos) },
          { from: 'iia', to: 'out', dash: !(dimPos && !hasNZD) },
          { from: 'iib', to: 'out', dash: !(dimPos && hasNZD) },
        ]}
      />
      <Row>
        <Readout label="verdict" value={verdict.text} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================= 26.2.E ==
 * AF + BG: the pencil through the intersection points.
 */

export function AFBGWidget() {
  const [a, setA] = useState(1.2)
  const [b, setB] = useState(0.4)
  const [alpha, setAlpha] = useState(1)
  const [beta, setBeta] = useState(0.6)
  // f = x^2 + y^2 - 1 (a conic), g = y - a x^2 + b (another conic).
  // Members of the pencil: alpha f + beta g = 0, quadratic in y.
  const A2 = alpha
  const B2 = beta
  const Cx = (x: number) => (alpha - beta * a) * x * x + beta * b - alpha
  const branch = (s: 1 | -1) => (x: number) => {
    if (Math.abs(A2) < 1e-6) return B2 === 0 ? NaN : -Cx(x) / B2
    const D = B2 * B2 - 4 * A2 * Cx(x)
    return D < 0 ? NaN : (-B2 + s * Math.sqrt(D)) / (2 * A2)
  }
  // Intersections of f and g: y^2 + y/a + b/a - 1 = 0, then x^2 = (y + b)/a.
  const pts: [number, number][] = []
  if (a > 1e-6) {
    const disc = 1 / (a * a) - 4 * (b / a - 1)
    if (disc >= 0) {
      for (const s of [1, -1]) {
        const y = (-1 / a + s * Math.sqrt(disc)) / 2
        const x2 = (y + b) / a
        if (x2 >= 0) {
          const x = Math.sqrt(x2)
          pts.push([x, y])
          if (x > 1e-6) pts.push([-x, y])
        }
      }
    }
  }
  return (
    <WidgetFrame
      title="AF + BG: the pencil through the intersection points"
      onReset={() => { setA(1.2); setB(0.4); setAlpha(1); setBeta(0.6) }}
      caption={
        <>
          <M>{String.raw`f = x^2 + y^2 - 1`}</M> and <M>{String.raw`g = y - ax^2 + b`}</M> meet in
          (at most) four points. Every member <M>{String.raw`\alpha f + \beta g`}</M> of the pencil
          passes through all of them — the easy half. Max Noether&rsquo;s theorem is the hard
          converse: <em>every</em> <M>{String.raw`h`}</M> vanishing there lies in{' '}
          <M>{String.raw`(f, g)`}</M>, and the reason is that the affine cone over the intersection
          has no embedded points.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`a`}</M>} value={a} onChange={setA} min={0.4} max={2.5} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`b`}</M>} value={b} onChange={setB} min={-0.6} max={1.2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Row>
        <Slider label={<M>{String.raw`\alpha`}</M>} value={alpha} onChange={setAlpha} min={-1.5} max={1.5} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`\beta`}</M>} value={beta} onChange={setBeta} min={-1.5} max={1.5} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-2, 2]} yDomain={[-1.8, 1.8]} height={280}>
        <Axes grid />
        <Curve f={(x) => Math.sqrt(Math.max(0, 1 - x * x))} stroke="#0ea5e9" />
        <Curve f={(x) => -Math.sqrt(Math.max(0, 1 - x * x))} stroke="#0ea5e9" />
        <Curve f={(x) => a * x * x - b} stroke="#059669" />
        <Curve f={branch(1)} stroke="#7c3aed" dash="5 3" />
        <Curve f={branch(-1)} stroke="#7c3aed" dash="5 3" />
        {pts.map((p, i) => <Dot key={i} x={p[0]} y={p[1]} r={4} fill="#b45309" />)}
        <Note x={-1.9} y={1.55} fill="#0ea5e9">f = 0</Note>
        <Note x={-1.9} y={1.25} fill="#059669">g = 0</Note>
        <Note x={-1.9} y={0.95} fill="#7c3aed">αf + βg = 0</Note>
      </Plot>
      <Row>
        <Readout label="real intersection points" value={pts.length} />
        <Readout label="transverse?" value={pts.length === 4 ? 'yes (4 reduced points)' : 'not all 4 are real'} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================ 26.2.10 ==
 * Miracle flatness: constant fiber dimension over a regular base.
 */

export function MiracleFlatnessWidget() {
  const [t, setT] = useState(1)
  const [broken, setBroken] = useState(false)
  // Family xy = t over A^1 (flat), versus a family with a jumping fiber.
  const fiber = (x: number) => (Math.abs(x) < 1e-3 ? NaN : t / x)
  return (
    <WidgetFrame
      title="Fibers of xy = t over A¹"
      onReset={() => { setT(1); setBroken(false) }}
      caption={
        <>
          <M>{String.raw`X = V(xy - t) \subset \A^3`}</M> is a hypersurface in a smooth scheme,
          hence Cohen-Macaulay; <M>{String.raw`Y = \A^1`}</M> is regular; and every fiber has
          dimension <M>{String.raw`1 = \dim X - \dim Y`}</M>, including the degenerate one at{' '}
          <M>{String.raw`t = 0`}</M>, which is the union of the two axes. Theorem 26.2.11 then hands
          you flatness for free. Turn on the broken family to see what the dimension hypothesis is
          buying: there the special fiber is two-dimensional and flatness fails.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`t`}</M>} value={t} onChange={setT} min={-2} max={2} step={0.05} format={(v) => v.toFixed(2)} />
        <Toggle label="broken family (fiber dimension jumps)" value={broken} onChange={setBroken} />
      </Row>
      <Plot xDomain={[-2.6, 2.6]} yDomain={[-2.6, 2.6]} height={280}>
        <Axes grid />
        {broken && Math.abs(t) < 0.05 ? (
          <>
            {Array.from({ length: 13 }, (_, i) => (
              <Seg key={i} from={[-2.4, -2.4 + i * 0.4]} to={[2.4, -2.4 + i * 0.4]} stroke="#c4b5fd" width={6} />
            ))}
            <Note x={-2.4} y={2.2} fill="#7c3aed">the whole plane: dimension 2</Note>
          </>
        ) : Math.abs(t) < 0.05 ? (
          <>
            <Seg from={[-2.4, 0]} to={[2.4, 0]} stroke="#7c3aed" width={2.5} />
            <Seg from={[0, -2.4]} to={[0, 2.4]} stroke="#7c3aed" width={2.5} />
            <Note x={-2.4} y={2.2} fill="#7c3aed">xy = 0: still dimension 1</Note>
          </>
        ) : (
          <>
            <Curve f={fiber} stroke="#7c3aed" />
            <Note x={-2.4} y={2.2} fill="#7c3aed">a smooth conic: dimension 1</Note>
          </>
        )}
      </Plot>
      <Row>
        <Readout label="dim of this fiber" value={broken && Math.abs(t) < 0.05 ? 2 : 1} />
        <Readout label="dim X − dim Y" value={1} />
        <Readout label="26.2.11 applies?" value={broken && Math.abs(t) < 0.05 ? 'no' : 'yes'} />
        <Readout label="flat?" value={broken && Math.abs(t) < 0.05 ? 'no' : 'yes'} />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================ 26.2.12 ==
 * Two planes mapping to A^2: the fiber length jumps from 2 to 3.
 */

export function FiberJumpWidget() {
  const [s, setS] = useState(0.9)
  const [u, setU] = useState(0.6)
  const atOrigin = Math.abs(s) < 0.06 && Math.abs(u) < 0.06
  return (
    <WidgetFrame
      title="π = (w − y, x − z) on two planes"
      onReset={() => { setS(0.9); setU(0.6) }}
      caption={
        <>
          Example 26.2.12. Away from the origin the fiber is two reduced points, one on each plane —
          length <M>{String.raw`2`}</M>. Over the origin both points crash into{' '}
          <M>{String.raw`0`}</M> and the fiber is the length-<M>{String.raw`3`}</M> scheme{' '}
          <M>{String.raw`\Spec k[y,z]/(y,z)^2`}</M>. A jump in fiber length over a reduced base is
          exactly a failure of flatness — and by Exercise 26.2.G that failure and the failure of
          Cohen-Macaulayness each imply the other.
        </>
      }
    >
      <Row>
        <Slider label={<M>{String.raw`w - y`}</M>} value={s} onChange={setS} min={-1.2} max={1.2} step={0.05} format={(v) => v.toFixed(2)} />
        <Slider label={<M>{String.raw`x - z`}</M>} value={u} onChange={setU} min={-1.2} max={1.2} step={0.05} format={(v) => v.toFixed(2)} />
      </Row>
      <Plot xDomain={[-1.6, 1.6]} yDomain={[-1.6, 1.6]} height={250}>
        <Axes grid xLabel="w − y" yLabel="x − z" />
        {atOrigin ? (
          <Dot x={0} y={0} r={9} fill="#a8a29e" label="length 3" labelDx={12} labelDy={-8} />
        ) : (
          <>
            <Dot x={s} y={u} r={4.5} fill="#7c3aed" label="on V(y, z)" labelDx={8} labelDy={-8} />
            <Dot x={-s} y={-u} r={4.5} fill="#0ea5e9" label="on V(w, x)" labelDx={8} labelDy={14} />
          </>
        )}
        <Dot x={0} y={0} r={2.5} fill="#1c1917" />
      </Plot>
      <Row>
        <Readout label="length of the fiber" value={atOrigin ? 3 : 2} />
        <Readout label="flat here?" value={atOrigin ? 'no' : 'yes'} />
        <Readout label="X Cohen-Macaulay?" value="no" />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================= 26.2.G ==
 * Any two of (i), (ii), (iii) give the third.
 */

export function TwoOutOfThreeWidget() {
  const [on, setOn] = useState<[boolean, boolean, boolean]>([true, true, false])
  const count = on.filter(Boolean).length
  const missing = on.findIndex((v) => !v)
  const names = [
    'π is flat of relative dimension dim X − dim Y',
    'X is Cohen-Macaulay',
    'every fiber X_y is Cohen-Macaulay of pure dimension dim X − dim Y',
  ]
  const set = (i: number, v: boolean) => setOn(on.map((x, j) => (j === i ? v : x)) as [boolean, boolean, boolean])
  return (
    <WidgetFrame
      title="Two of three"
      onReset={() => setOn([true, true, false])}
      caption={
        <>
          Assume <M>{String.raw`Y`}</M> regular and <M>{String.raw`X`}</M>,{' '}
          <M>{String.raw`Y`}</M> equidimensional. Switch on any two hypotheses and the third comes
          along. The package is not quite symmetric: in{' '}
          <M>{String.raw`\text{(ii)} + \text{(iii)} \Rightarrow \text{(i)}`}</M> the
          Cohen-Macaulayness in (iii) is not needed.
        </>
      }
    >
      <div className="space-y-1.5">
        {names.map((n, i) => (
          <Toggle key={i} label={<span className="text-[12.5px]">({['i', 'ii', 'iii'][i]}) {n}</span>} value={on[i]} onChange={(v) => set(i, v)} />
        ))}
      </div>
      <Row>
        <Readout label="hypotheses on" value={count} />
        <Readout
          label="conclusion"
          value={count === 2 ? `(${['i', 'ii', 'iii'][missing]}) follows` : count === 3 ? 'nothing left to prove' : 'need two'}
        />
      </Row>
    </WidgetFrame>
  )
}

/* ================================================================= 26.3.1 ==
 * R_k and S_k, read off codimension by codimension.
 */

type Local = { codim: number; regular: boolean; depth: number; dim: number }

const RS_EXAMPLES: Record<string, { label: string; locals: Local[]; note: string }> = {
  plane: {
    label: 'A² (smooth)',
    locals: [
      { codim: 0, regular: true, depth: 0, dim: 0 },
      { codim: 1, regular: true, depth: 1, dim: 1 },
      { codim: 2, regular: true, depth: 2, dim: 2 },
    ],
    note: 'Regular everywhere and Cohen-Macaulay everywhere: R_k and S_k for all k.',
  },
  cusp: {
    label: 'the cuspidal curve y² = x³',
    locals: [
      { codim: 0, regular: true, depth: 0, dim: 0 },
      { codim: 1, regular: false, depth: 1, dim: 1 },
    ],
    note: 'A one-dimensional domain: S_k holds for all k, but R₁ fails at the cusp. Not normal.',
  },
  twoplanes: {
    label: 'two planes in A⁴',
    locals: [
      { codim: 0, regular: true, depth: 0, dim: 0 },
      { codim: 1, regular: true, depth: 1, dim: 1 },
      { codim: 2, regular: false, depth: 1, dim: 2 },
    ],
    note: 'R₁ holds — it is regular away from the origin — but at the origin depth 1 < min(2, 2), so S₂ fails.',
  },
  fatline: {
    label: 'a line with an embedded point',
    locals: [
      { codim: 0, regular: true, depth: 0, dim: 0 },
      { codim: 1, regular: false, depth: 0, dim: 1 },
    ],
    note: 'The embedded point makes even S₁ fail, so the ring is not even reduced.',
  },
}

export function RkSkWidget() {
  const [which, setWhich] = useState('twoplanes')
  const [k, setK] = useState(2)
  const e = RS_EXAMPLES[which]
  const rk = e.locals.filter((l) => l.codim <= k).every((l) => l.regular)
  const sk = e.locals.every((l) => l.depth >= Math.min(k, l.dim))
  return (
    <WidgetFrame
      title="R_k and S_k, codimension by codimension"
      onReset={() => { setWhich('twoplanes'); setK(2) }}
      caption={
        <>
          <M>{String.raw`R_k`}</M> looks only at primes of codimension <M>{String.raw`\le k`}</M>;{' '}
          <M>{String.raw`S_k`}</M> looks at <em>every</em> prime, and that is Caution 26.3.6. The
          bar reads &ldquo;Cohen-Macaulay up until codimension <M>{String.raw`k`}</M>, and depth at
          least <M>{String.raw`k`}</M> thereafter&rdquo;.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={setWhich} options={Object.entries(RS_EXAMPLES).map(([key, v]) => ({ value: key, label: v.label }))} />
        <Slider label={<M>{String.raw`k`}</M>} value={k} onChange={setK} min={0} max={3} />
      </Row>
      <div className="mt-2 space-y-1">
        {e.locals.map((l) => (
          <div key={l.codim} className="flex items-center gap-3 text-[12.5px]">
            <span className="w-20 text-stone-500">codim {l.codim}</span>
            <span className={l.regular ? 'text-emerald-700' : 'text-rose-700'}>
              {l.regular ? 'regular' : 'singular'}
            </span>
            <span className="ml-auto font-mono text-stone-800">
              depth {l.depth} {l.depth >= Math.min(k, l.dim) ? '≥' : '<'} min({k}, {l.dim}) = {Math.min(k, l.dim)}
            </span>
          </div>
        ))}
      </div>
      <Row>
        <Readout label={<M>{String.raw`R_k`}</M>} value={rk ? 'holds' : 'fails'} />
        <Readout label={<M>{String.raw`S_k`}</M>} value={sk ? 'holds' : 'fails'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">{e.note}</p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.3.2 ==
 * Serre's criterion as a two-dial gauge.
 */

const SERRE_GALLERY = [
  { value: 'plane', label: 'A²', r1: true, s2: true, why: 'Smooth, hence regular and Cohen-Macaulay: normal.' },
  { value: 'cusp', label: 'y² = x³', r1: false, s2: true, why: 'A curve is S₂ as soon as it has no embedded points; the cusp kills R₁. Not normal.' },
  { value: 'node', label: 'y² = x²(x + 1)', r1: false, s2: true, why: 'Same story as the cusp: the node is a codimension 1 singular point.' },
  { value: 'twoplanes', label: 'two planes in A⁴', r1: true, s2: false, why: 'Regular away from a codimension 2 point, but depth 1 there. Not normal — and not Cohen-Macaulay.' },
  { value: 'pinched', label: 'the pinched plane', r1: true, s2: false, why: 'Spec k[x³, x², xy, y]: regular in codimension 1, but S₂ fails, so it is not integrally closed (Exercise 12.5.I).' },
  { value: 'quadcone', label: 'the cone xy = z²', r1: true, s2: true, why: 'A hypersurface, hence Cohen-Macaulay, and singular only at the codimension 2 vertex: normal.' },
]

export function SerreCriterionWidget() {
  const [which, setWhich] = useState('twoplanes')
  const e = SERRE_GALLERY.find((x) => x.value === which)!
  const normal = e.r1 && e.s2
  return (
    <WidgetFrame
      title="Serre’s criterion as a two-dial gauge"
      onReset={() => setWhich('twoplanes')}
      caption={
        <>
          Failure of normality has exactly two causes, and the gallery separates them: the familiar
          one, a singularity in codimension <M>{String.raw`1`}</M>, and the subtle one, a shortfall
          of depth. The pinched plane and the two planes fail only the second.
        </>
      }
    >
      <Row>
        <Choice value={which} onChange={setWhich} options={SERRE_GALLERY.map((x) => ({ value: x.value, label: x.label }))} />
      </Row>
      <Row>
        <Readout label={<M>{String.raw`R_1`}</M>} value={e.r1 ? 'holds' : 'fails'} />
        <Readout label={<M>{String.raw`S_2`}</M>} value={e.s2 ? 'holds' : 'fails'} />
        <Readout label="normal?" value={normal ? 'yes' : 'no'} />
      </Row>
      <div className="mt-2 flex gap-2">
        {[['R₁', e.r1], ['S₂', e.s2]].map(([lab, ok]) => (
          <span
            key={String(lab)}
            className={`inline-flex min-w-[74px] items-center justify-center rounded border px-2 py-1 text-[12px] ${
              ok ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-rose-300 bg-rose-50 text-rose-800'
            }`}
          >
            {String(lab)} {ok ? '✓' : '✗'}
          </span>
        ))}
      </div>
      <p className="mt-1 text-[12.5px] text-stone-600">{e.why}</p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.3.8 ==
 * The Hartogs step: w = y/x is regular away from codimension 2, hence regular.
 */

export function HartogsStepWidget() {
  const [codim, setCodim] = useState(1)
  return (
    <WidgetFrame
      title="Where the function y/x is allowed to misbehave"
      onReset={() => setCodim(1)}
      caption={
        <>
          The proof of “normal <M>{String.raw`\Rightarrow S_2`}</M>” manufactures{' '}
          <M>{String.raw`w = y/x`}</M> and shows it lies in <M>{String.raw`A_\fp`}</M> for every
          codimension 1 prime. Algebraic Hartogs&rsquo;s Lemma 11.3.11 then puts it in{' '}
          <M>{String.raw`A`}</M> — a contradiction. Drag the slider: only the codimension 1 primes
          have to be checked, because a normal domain is determined by them.
        </>
      }
    >
      <Row>
        <Stepper label="codimension of p" value={codim} onChange={setCodim} min={0} max={3} />
      </Row>
      <NumberLine
        label={<>the primes of A, arranged by codimension</>}
        points={[
          { at: 0.08, kind: 'generic', label: 'codim 0' },
          { at: 0.36, label: 'codim 1' },
          { at: 0.64, label: 'codim 2' },
          { at: 0.92, label: 'codim 3' },
        ]}
      />
      <Row>
        <Readout label="does the argument check this p?" value={codim === 1 ? 'yes' : 'no — Hartogs covers it'} />
        <Readout label="w ∈ A_p ?" value={codim <= 1 ? 'shown directly' : 'follows from Hartogs'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">
        {codim === 1
          ? 'For p of codimension 1 pick z ∈ m \\ p: then zw = zy/x lies in A, so w ∈ A_p.'
          : 'Nothing is checked here directly; the intersection of the A_p over codimension 1 primes is already A.'}
      </p>
    </WidgetFrame>
  )
}

/* ================================================================ 26.3.11 ==
 * Idempotents split a reduced ring into a product of domains -- provided the
 * components do not touch.
 */

export function IdempotentSplittingWidget() {
  const [n, setN] = useState(3)
  const [glued, setGlued] = useState(false)
  const gap = 2.2
  return (
    <WidgetFrame
      title="Idempotents pull the components apart"
      onReset={() => { setN(3); setGlued(false) }}
      caption={
        <>
          Lemma 26.3.11. The function <M>{String.raw`e_i`}</M> that is <M>{String.raw`1`}</M> on the{' '}
          <M>{String.raw`i`}</M>th component and <M>{String.raw`0`}</M> on the others always lives in
          the total fraction ring. If <M>{String.raw`R`}</M> is integrally closed there it must
          already lie in <M>{String.raw`R`}</M>, and then{' '}
          <M>{String.raw`R = \prod_i Re_i`}</M>. Glue two components together and{' '}
          <M>{String.raw`e_i`}</M> becomes discontinuous — it is no longer a function on the glued
          scheme, and the splitting fails.
        </>
      }
    >
      <Row>
        <Stepper label="number of minimal primes" value={n} onChange={setN} min={1} max={4} />
        <Toggle label="glue two components at a point" value={glued} onChange={setGlued} />
      </Row>
      <Plot xDomain={[-1, 8]} yDomain={[-1.4, 1.8]} height={200}>
        {Array.from({ length: n }, (_, i) => {
          const x0 = glued && i < 2 ? i * (gap - 1.1) : i * gap
          return (
            <Seg key={i} from={[x0, 0]} to={[x0 + 1.6, 0]} stroke={i % 2 ? '#0ea5e9' : '#7c3aed'} width={3} />
          )
        })}
        {Array.from({ length: n }, (_, i) => {
          const x0 = glued && i < 2 ? i * (gap - 1.1) : i * gap
          return <Note key={`l${i}`} x={x0 + 0.8} y={0.35} anchor="middle">{`e_${i + 1} = 1`}</Note>
        })}
        {glued && n >= 2 && <Dot x={1.1} y={0} r={5} fill="#b45309" label="glued" labelDx={-14} labelDy={20} />}
      </Plot>
      <Row>
        <Readout label="R integrally closed in Frac?" value={glued ? 'no' : 'yes'} />
        <Readout label="R a product of domains?" value={glued ? 'no' : `yes, ${n} factors`} />
        <Readout label="Spec R connected?" value={glued ? 'yes' : n === 1 ? 'yes' : 'no'} />
      </Row>
      <p className="mt-1 text-[12.5px] text-stone-600">
        The last step of Serre&rsquo;s criterion: <M>{String.raw`A`}</M> is local, so{' '}
        <M>{String.raw`\Spec A`}</M> is connected, so the product has exactly one factor — and{' '}
        <M>{String.raw`A`}</M> is a domain.
      </p>
    </WidgetFrame>
  )
}

/* ================================================================= 26.3.9 ==
 * A/(g) injects into the product of its localizations at associated points.
 */

export function AssociatedInjectionWidget() {
  const [m, setM] = useState(2)
  const [embed, setEmbed] = useState(false)
  return (
    <WidgetFrame
      title="Detecting a function at the associated points"
      onReset={() => { setM(2); setEmbed(false) }}
      caption={
        <>
          Exercise 26.3.F says <M>{String.raw`W = V(g)`}</M> has no embedded points, so its
          associated points are exactly the generic points{' '}
          <M>{String.raw`\eta_1, \ldots, \eta_m`}</M> of its components. Theorem 5.5.10(b) then makes
          (26.3.9.1) an injection: a function that dies at every <M>{String.raw`\eta_i`}</M> is zero.
          Switch on an embedded point and the injection would need that point too — which is exactly
          why <M>{String.raw`S_2`}</M> was assumed.
        </>
      }
    >
      <Row>
        <Stepper label="components of W" value={m} onChange={setM} min={1} max={4} />
        <Toggle label="pretend W had an embedded point" value={embed} onChange={setEmbed} />
      </Row>
      <NumberLine
        label={<>the associated points of <em>W</em></>}
        points={[
          ...Array.from({ length: m }, (_, i) => ({
            at: 0.12 + (i * 0.76) / Math.max(1, m - 1 || 1),
            kind: 'generic' as const,
            label: `η${i + 1}`,
          })),
          ...(embed ? [{ at: 0.5, kind: 'fuzzy' as const, label: 'embedded' }] : []),
        ]}
      />
      <Row>
        <Readout label="associated points" value={m + (embed ? 1 : 0)} />
        <Readout label="(26.3.9.1) injective?" value={embed ? 'not with only the η_i' : 'yes'} />
      </Row>
    </WidgetFrame>
  )
}
