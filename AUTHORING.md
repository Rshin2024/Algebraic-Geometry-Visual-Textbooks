# Authoring contract

Everything in `src/content/` and `src/concepts/` follows this document. It is
the reason 30-odd independently written chapters read as one book.

Source of truth: `source/text/<slug>.txt` (extracted from the PDF, with
`[[page N]]` markers) and `source/figures/*.png` (all 83 figures, already
cropped). Page numbers in the text equal the printed page numbers.

---

## 1. Fidelity is the top priority

**The body text is the book, verbatim.** Copy Vakil's sentences. Keep his
numbering (`2.4.A`, `13.3.2`), his stars (`⋆`, `⋆⋆`), his footnotes, his
citations, his cross-references, his jokes, his asides, his em-dashes.

Only two things may be added to the main flow:

1. **Concept links** — wrapping an existing word or phrase in `<C id="…">`.
   This does not change the prose; it only makes a word hoverable.
2. **Expanded readings** — an `<Expand>` panel placed *after* a paragraph,
   figure, or environment. Collapsed by default, so a reader going straight
   down the page still sees exactly the book.

Do not paraphrase, summarise, modernise, shorten, or "improve" the text.
Do not drop exercises, remarks, or footnotes. Do not renumber anything.

Fix only genuine OCR/extraction artefacts: ligature damage (`ﬁ` → `fi`),
hyphens introduced by line-breaking (`Noether-\nian` → `Noetherian`), and
`ˇCech` → `Čech`. Mathematical content is never "fixed".

## 2. Imports

Author files import from exactly one place:

```tsx
import { M, MD, Section, Theorem, Proof, Exercise, C, Expand, Fig, ... } from '@/ui'
```

`verbatimModuleSyntax` is on, so **types must be imported as types**:

```tsx
import type { ConceptEntry } from '@/lib/concepts'
```

Typecheck with `npx tsc -p tsconfig.app.json --noEmit`. Do **not** run
`npm run build` or `npm run dev` — other authors are working in this repo at the
same time and those commands contend.

## 3. Chapter files

```
src/content/<slug>/index.tsx          default-exported component
src/content/<slug>/s01-motivation.tsx optional per-section split (recommended)
```

`<slug>` is `preface`, `ch01` … `ch30`, `bibliography`.

```tsx
import { Section, M, C, Expand, Fig, Theorem, Proof, Exercise } from '@/ui'

export default function Chapter1() {
  return (
    <>
      <Section num="1.1" title="Motivation">
        <p>…</p>
      </Section>
      <Section num="1.2" title="Categories and functors">…</Section>
    </>
  )
}
```

Every `<Section num>` listed for your chapter in `src/data/toc.ts` must be
present, in order, with its exact title and star count.

## 4. Mathematics

Always `String.raw`, never a bare template string — otherwise `\f`, `\n`, `\t`
are eaten by JavaScript before MathJax ever sees them.

```tsx
<M>{String.raw`\Spec \Z`}</M>                 {/* inline  */}
<MD>{String.raw`0 \to \sF' \to \sF \to \sF'' \to 0`}</MD>   {/* display */}
<EqTag tag="1.7.2.2">{String.raw`E_2^{p,q} \Rightarrow H^{p+q}`}</EqTag>
```

Macros already defined (see `src/lib/mathjax.tsx`): `\Spec \Proj \Hom \Ext
\Tor \Sym \Pic \Aut \Div \Supp \Ann \Frac \coker \im \id \rank \codim \length
\ord \div \Ass \depth \Gr \colim`, blackboard `\A \P \Z \Q \R \C \N \F \G`,
script `\sO \sF \sG \sH \sI \sL \sM \sK` (and `\OO`), fraktur `\fm \fp \fq \fa
\fb \fn`, plus `\into \onto \tensor \iso`.

## 5. Environments

```tsx
<Definition num="1.2.1">…</Definition>
<Theorem num="12.2.10" title="Hilbert Basis Theorem" star={1}>…</Theorem>
<Exercise num="3.2.E">…</Exercise>
<Proof>…</Proof>
<Remark num="1.7.8">…</Remark>
<Example num="4.4.2">…</Example>
<Aside>…</Aside>  <Caution>…</Caution>
```

Also `Proposition`, `Lemma`, `Corollary`, or the generic `<Env kind="…">`.
`<Footnote n={1}>…</Footnote>`, `<Cite k="Mat2" at="Thm. 24.3" />`,
`<Ref to="/ch13#s13.4">§13.4</Ref>`, `<RunIn>Bold lead-in.</RunIn>`.

## 6. Figures

Every figure is already extracted. Reference it by the book's number:

```tsx
<Fig id="3.3" />
```

The caption comes from the manifest — do not retype it. **Immediately after
each figure, add an `<Expand kind="widget">` containing an interactive widget
that lets the reader manipulate what the figure shows.**

## 7. Concept links

```tsx
<C id="prime-ideal">prime ideal</C>
```

- `id` is kebab-case, global, and stable. Reuse ids across chapters — one
  entry per concept for the whole book.
- Wrap the phrase already in the text. Never insert a new noun to hang a link on.
- Wrap the *first substantive use per chapter*, not every occurrence.
- What counts as needing a link is decided by `KNOWLEDGE.md`. Read it.
- You do **not** write the concept entries. Report the ids you used; a later
  pass authors them.

## 8. Expanded readings and widgets

```tsx
<Expand kind="widget" title="Play with Spec of a quotient">
  <p>…</p>
  <MySpecWidget />
</Expand>
```

`kind` is `reading` (default), `widget`, `why`, or `worked`.

Add one when:

- a figure has just appeared (make it manipulable);
- a **gears-level model** has just been introduced — a mechanism whose parts
  move and where the reader benefits from turning the crank themselves
  (e.g. what a localisation *does* to a ring, how gluing produces a
  non-separated scheme, how the Zariski topology's closed sets nest);
- a definition is stated whose force only shows up in examples.

Prefer more widgets over fewer. They live behind a collapsed panel, so they
never interrupt the reader who is following the book straight down the page.

### Widget kit

```tsx
<WidgetFrame title="…" caption={<>…</>} onReset={…}>
  <Row>
    <Slider label={<M>{String.raw`n`}</M>} value={n} onChange={setN} min={1} max={6} />
    <Toggle label="show generic point" value={g} onChange={setG} />
    <Choice value={mode} onChange={setMode} options={[{value:'a',label:'A'},…]} />
    <Stepper label="degree" value={d} onChange={setD} />
    <Readout label="dim" value={dim} />
  </Row>
  <Plot xDomain={[-3,3]} yDomain={[-2,4]}>
    <Axes grid xLabel="x" yLabel="y" />
    <Curve f={(x) => x * x} />
    <ParamCurve x={(t)=>Math.cos(t)} y={(t)=>Math.sin(t)} t0={0} t1={2*Math.PI} closed />
    <Dot x={1} y={1} label="p" />
    <Seg from={[0,0]} to={[1,1]} arrow dash="4 3" />
    <Band lo={(x)=>x*x-0.2} hi={(x)=>x*x+0.2} />
    <Note x={0} y={3}>the origin is fuzzy</Note>
  </Plot>
  <NumberLine points={[{at:0.2,label:'(2)'},{at:0.9,kind:'generic',label:'(0)'}]} />
  <Diagram
    nodes={[{id:'X',at:[0,0],label:'X'},{id:'Y',at:[1,0],label:'Y'}]}
    arrows={[{from:'X',to:'Y',label:'π'}]}
  />
</WidgetFrame>
```

`useTicker(running, speed)` and `<PlayPause>` drive animation. Widgets are
plain React — local `useState` is fine and encouraged. Keep every widget
self-contained, deterministic, and free of network or timer leaks.

## 9. Concept entries

```
src/concepts/entries/<topic>.tsx
```

```tsx
import type { ConceptEntry } from '@/lib/concepts'
import { C, M, MD, Expand, WidgetFrame, Plot, Axes, Curve } from '@/ui'

export const entries: ConceptEntry[] = [
  {
    id: 'prime-ideal',
    term: 'Prime ideal',
    short: 'An ideal p ⊊ A such that ab ∈ p forces a ∈ p or b ∈ p.',
    body: (
      <>
        <p>…explanation, using <C id="ideal">ideals</C> and <C id="ring">rings</C>…</p>
        <PrimeIdealWidget />
      </>
    ),
    seeAlso: ['maximal-ideal', 'spec'],
  },
]
```

- `short` is one sentence, plain language, no unexplained jargon.
- `body` is 2–5 short paragraphs. Explain the *idea*, give the smallest example
  and the smallest non-example, then say why algebraic geometry cares.
- **Put a widget after the explanation** whenever one helps at all. Inside
  tooltips, use them more freely than in the main text.
- Link onward with `<C>` liberally — nesting is the point. Any concept from
  `KNOWLEDGE.md`'s "not known" list that you use must itself be linked.
- One entry per id, book-wide. Check before writing.

## 10. Checks before you finish

```bash
npm run lint              # tsc, must be clean
node scripts/audit-concepts.mjs
```

- Every `<Section>` in your chapter's `src/data/toc.ts` entry exists.
- Every figure whose `chapter` field is your chapter appears via `<Fig>`.
- Every numbered environment in the source text appears, with its number.
- No `String.raw` omitted on a formula containing a backslash.
