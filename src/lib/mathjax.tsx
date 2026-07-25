/**
 * Minimal MathJax 3 integration.
 *
 * Every <M>/<MD> instance writes its raw TeX into a span and enqueues that span;
 * the provider batches the queue into a single MathJax.typesetPromise() call per
 * frame.  With a book this size (tens of thousands of formulas across ~30
 * chapters) per-instance typesetting is far too slow, and batching keeps the
 * cost proportional to what is actually mounted.
 */
import {
  createContext, useContext, useEffect, useId, useMemo, useRef, useState,
  type ReactNode,
} from 'react'

declare global {
  interface Window {
    MathJax?: any
  }
}

type Ctx = { ready: boolean; enqueue: (el: HTMLElement) => void }
const MathJaxCtx = createContext<Ctx>({ ready: false, enqueue: () => {} })

const CONFIG = {
  tex: {
    inlineMath: [['\\(', '\\)']],
    displayMath: [['$$', '$$'], ['\\[', '\\]']],
    processEscapes: true,
    tags: 'none',
    macros: {
      // Shorthands used pervasively in The Rising Sea.
      Spec: '\\operatorname{Spec}',
      Proj: '\\operatorname{Proj}',
      Hom: '\\operatorname{Hom}',
      Ext: '\\operatorname{Ext}',
      Tor: '\\operatorname{Tor}',
      Sym: '\\operatorname{Sym}',
      Pic: '\\operatorname{Pic}',
      Aut: '\\operatorname{Aut}',
      Div: '\\operatorname{Div}',
      Supp: '\\operatorname{Supp}',
      Ann: '\\operatorname{Ann}',
      Frac: '\\operatorname{Frac}',
      coker: '\\operatorname{coker}',
      im: '\\operatorname{im}',
      id: '\\operatorname{id}',
      rank: '\\operatorname{rank}',
      codim: '\\operatorname{codim}',
      length: '\\operatorname{length}',
      ord: '\\operatorname{ord}',
      div: '\\operatorname{div}',
      Ass: '\\operatorname{Ass}',
      depth: '\\operatorname{depth}',
      Gr: '\\operatorname{Gr}',
      colim: '\\operatorname{colim}',
      Sheaf: ['\\mathscr{#1}', 1],
      OO: '\\mathscr{O}',
      A: '\\mathbb{A}',
      P: '\\mathbb{P}',
      Z: '\\mathbb{Z}',
      Q: '\\mathbb{Q}',
      R: '\\mathbb{R}',
      C: '\\mathbb{C}',
      N: '\\mathbb{N}',
      F: '\\mathbb{F}',
      G: '\\mathbb{G}',
      into: '\\hookrightarrow',
      onto: '\\twoheadrightarrow',
      tensor: '\\otimes',
      iso: '\\cong',
      ptimes: '\\times',
      sO: '\\mathscr{O}',
      sF: '\\mathscr{F}',
      sG: '\\mathscr{G}',
      sH: '\\mathscr{H}',
      sI: '\\mathscr{I}',
      sL: '\\mathscr{L}',
      sM: '\\mathscr{M}',
      sK: '\\mathscr{K}',
      fm: '\\mathfrak{m}',
      fp: '\\mathfrak{p}',
      fq: '\\mathfrak{q}',
      fa: '\\mathfrak{a}',
      fb: '\\mathfrak{b}',
      fn: '\\mathfrak{n}',
    },
  },
  chtml: { fontURL: `${import.meta.env.BASE_URL}mathjax/output/chtml/fonts/woff-v2` },
  options: {
    enableMenu: false,
    skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
  },
  startup: { typeset: false },
}

export function MathJaxProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const queue = useRef<Set<HTMLElement>>(new Set())
  const frame = useRef<number | null>(null)
  const running = useRef(false)

  useEffect(() => {
    if (window.MathJax?.typesetPromise) { setReady(true); return }
    window.MathJax = CONFIG
    const s = document.createElement('script')
    s.src = `${import.meta.env.BASE_URL}mathjax/tex-chtml.js`
    s.async = true
    s.id = 'mathjax-script'
    s.onload = () => {
      window.MathJax.startup?.promise?.then(() => setReady(true)) ?? setReady(true)
    }
    s.onerror = () => console.error('[mathjax] failed to load; run `npm run predev`')
    document.head.appendChild(s)
  }, [])

  const ctx = useMemo<Ctx>(() => {
    const flush = async () => {
      frame.current = null
      if (running.current) { schedule(); return }
      const nodes = [...queue.current].filter((n) => n.isConnected)
      queue.current.clear()
      if (!nodes.length || !window.MathJax?.typesetPromise) return
      running.current = true
      try {
        window.MathJax.typesetClear?.(nodes)
        await window.MathJax.typesetPromise(nodes)
      } catch (e) {
        console.warn('[mathjax] typeset error', e)
      } finally {
        running.current = false
      }
    }
    const schedule = () => {
      if (frame.current == null) frame.current = requestAnimationFrame(flush)
    }
    return {
      ready,
      enqueue: (el) => { queue.current.add(el); schedule() },
    }
  }, [ready])

  return <MathJaxCtx.Provider value={ctx}>{children}</MathJaxCtx.Provider>
}

function useTex(tex: string, display: boolean) {
  const { ready, enqueue } = useContext(MathJaxCtx)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.textContent = display ? `$$${tex}$$` : `\\(${tex}\\)`
    if (ready) enqueue(el)
  }, [tex, display, ready, enqueue])
  return ref
}

/** Inline math. Always call as `<M>{String.raw`x^2 + y^2`}</M>`. */
export function M({ children }: { children: string }) {
  const ref = useTex(children, false)
  return <span ref={ref} className="mj-inline" />
}

/** Display math, centred on its own line. */
export function MD({ children, className = '' }: { children: string; className?: string }) {
  const ref = useTex(children, true)
  return <span ref={ref} className={`mj-display block my-3 overflow-x-auto ${className}`} />
}

/**
 * A numbered display equation, matching the book's right-hand equation tags
 * (e.g. `(1.7.2.2)`).
 */
export function EqTag({ tag, children }: { tag: string; children: string }) {
  const id = useId()
  return (
    <div className="my-3 flex items-center gap-3" id={id}>
      <div className="min-w-0 flex-1"><MD>{children}</MD></div>
      <div className="shrink-0 font-mono text-xs text-stone-500 tabular-nums">({tag})</div>
    </div>
  )
}
