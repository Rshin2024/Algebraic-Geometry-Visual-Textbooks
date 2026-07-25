import { Suspense, lazy, useMemo, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import { MathJaxProvider } from '@/lib/mathjax'
import { TooltipProvider } from '@/lib/tooltip/TooltipProvider'
import { TooltipLayer } from '@/components/TooltipLayer'
import { CHAPTERS, BY_SLUG } from '@/data/toc'
import { CHAPTER_LOADERS, hasChapter } from '@/content/registry'

export function App() {
  return (
    <MathJaxProvider>
      <TooltipProvider>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/:slug" element={<ChapterPage />} />
            </Routes>
          </main>
        </div>
        <TooltipLayer />
      </TooltipProvider>
    </MathJaxProvider>
  )
}

function Sidebar() {
  const [q, setQ] = useState('')
  const groups = useMemo(() => {
    const out: { part: string | null; chapters: typeof CHAPTERS }[] = []
    for (const c of CHAPTERS) {
      const last = out[out.length - 1]
      if (last && last.part === c.part) last.chapters.push(c)
      else out.push({ part: c.part, chapters: [c] })
    }
    return out
  }, [])

  const match = (s: string) => !q || s.toLowerCase().includes(q.toLowerCase())

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-stone-200 bg-white lg:block">
      <div className="border-b border-stone-200 px-4 py-3">
        <Link to="/" className="block font-serif text-[17px] font-semibold leading-tight text-stone-900">
          The Rising Sea
        </Link>
        <p className="text-[11.5px] text-stone-500">Foundations of Algebraic Geometry</p>
        <p className="mt-0.5 text-[10.5px] text-stone-400">Ravi Vakil · Nov 18, 2017 draft</p>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter…"
          className="mt-2 w-full rounded border border-stone-300 px-2 py-1 text-[12px] outline-none focus:border-teal-500"
        />
      </div>
      <nav className="px-2 py-2 text-[12.5px]">
        {groups.map((g, i) => (
          <div key={i} className="mb-2">
            {g.part && (
              <p className="px-2 pb-1 pt-2 text-[10.5px] font-semibold uppercase tracking-wide text-stone-400">
                {g.part}
              </p>
            )}
            {g.chapters
              .filter((c) => match(c.title) || c.sections.some((s) => match(s.title)))
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/${c.slug}`}
                  className="flex items-baseline gap-2 rounded px-2 py-1 hover:bg-stone-100"
                >
                  <span className="w-6 shrink-0 text-right font-mono text-[11px] text-stone-400">
                    {c.number ?? '—'}
                  </span>
                  <span className={hasChapter(c.slug) ? 'text-stone-800' : 'text-stone-400 italic'}>
                    {c.title}
                  </span>
                </Link>
              ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}

function Home() {
  const done = CHAPTERS.filter((c) => hasChapter(c.slug)).length
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <p className="text-[12px] uppercase tracking-[0.2em] text-stone-500">Interactive edition</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-stone-900">The Rising Sea</h1>
      <p className="mt-1 font-serif text-xl text-stone-700">Foundations of Algebraic Geometry</p>
      <p className="mt-4 text-[15px] text-stone-600">
        Ravi Vakil · November 18, 2017 draft · math216.wordpress.com
      </p>
      <p className="mt-6 text-[15px] leading-relaxed text-stone-700">
        The text below is the book, essentially verbatim. Two things are added:{' '}
        <span className="font-medium text-teal-800">concept links</span>, which open nested
        tooltips you can dig through as deep as you like, and{' '}
        <span className="font-medium text-violet-800">expanded readings</span>, collapsed panels
        holding extra explanation and interactive figures.
      </p>
      <p className="mt-2 text-[13px] text-stone-500">
        Hover a link and hold still to lock its tooltip; then hover links inside it. Esc closes the
        whole chain.
      </p>
      <p className="mt-6 text-[13px] text-stone-500">
        {done} of {CHAPTERS.length} chapters rendered.
      </p>
      <ol className="mt-8 space-y-1">
        {CHAPTERS.map((c) => (
          <li key={c.slug}>
            <Link
              to={`/${c.slug}`}
              className="flex items-baseline gap-3 rounded px-2 py-1 hover:bg-white"
            >
              <span className="w-7 shrink-0 text-right font-mono text-[12px] text-stone-400">
                {c.number ?? ''}
              </span>
              <span className={hasChapter(c.slug) ? 'text-stone-800' : 'text-stone-400 italic'}>
                {c.title}
              </span>
              <span className="ml-auto shrink-0 font-mono text-[11px] text-stone-300">
                p. {c.firstPage}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

const cache = new Map<string, ReturnType<typeof lazy>>()
function chapterComponent(slug: string) {
  if (!cache.has(slug)) cache.set(slug, lazy(CHAPTER_LOADERS[slug]))
  return cache.get(slug)!
}

function ChapterPage() {
  const { slug = '' } = useParams()
  const meta = BY_SLUG[slug]
  if (!meta) return <Missing title="No such chapter" />
  if (!hasChapter(slug)) {
    return (
      <Missing
        title={`${meta.number != null ? `Chapter ${meta.number}. ` : ''}${meta.title}`}
        note="Not rendered yet."
      />
    )
  }
  const Body = chapterComponent(slug)
  const idx = CHAPTERS.findIndex((c) => c.slug === slug)
  const prev = CHAPTERS[idx - 1], next = CHAPTERS[idx + 1]

  return (
    <div className="mx-auto max-w-[46rem] px-6 py-10">
      <header className="mb-8 border-b border-stone-200 pb-4">
        {meta.part && (
          <p className="text-[11px] uppercase tracking-[0.18em] text-stone-400">{meta.part}</p>
        )}
        <h1 className="mt-1 font-serif text-[30px] font-bold leading-tight text-stone-900">
          {meta.number != null && <span className="text-stone-400">Chapter {meta.number}. </span>}
          {meta.title}
        </h1>
        <p className="mt-1 font-mono text-[11px] text-stone-400">
          pp. {meta.firstPage}–{meta.lastPage}
        </p>
      </header>

      <article className="prose-book">
        <Suspense fallback={<p className="text-stone-400">Loading…</p>}>
          <Body />
        </Suspense>
      </article>

      <nav className="mt-16 flex items-center justify-between border-t border-stone-200 pt-4 text-[13px]">
        {prev ? <Link to={`/${prev.slug}`} className="text-teal-800 hover:underline">← {prev.title}</Link> : <span />}
        {next ? <Link to={`/${next.slug}`} className="text-teal-800 hover:underline">{next.title} →</Link> : <span />}
      </nav>
    </div>
  )
}

function Missing({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-2xl font-semibold text-stone-800">{title}</h1>
      {note && <p className="mt-2 text-stone-500">{note}</p>}
      <Link to="/" className="mt-6 inline-block text-teal-800 hover:underline">← Contents</Link>
    </div>
  )
}
