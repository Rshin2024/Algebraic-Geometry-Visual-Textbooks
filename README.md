# The Rising Sea — interactive edition

An interactive rendering of Ravi Vakil's *The Rising Sea: Foundations of
Algebraic Geometry* (November 18, 2017 draft), aimed at a very curious
first-year maths major.

The printed text is reproduced essentially verbatim. Two things are layered on
top of it, both designed to stay out of the way of a reader going straight down
the page:

- **Nested tooltips.** Any term the reader is not assumed to know is hoverable.
  Hold still and the tooltip locks; then the terms *inside it* become hoverable,
  and so on, four or five levels deep. Chains prune when you retreat to an
  ancestor, tear down on a grace timer when you leave, and close on Esc.
  Circular references are shown as such instead of looping.
- **Expanded readings.** Collapsed panels after key paragraphs and after every
  figure, usually containing an interactive widget for the mechanism just
  described.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
npm run lint       # tsc
npm run audit      # concept-closure check
```

## Layout

```
source/                 extraction pipeline and its outputs
  extract.py            per-chapter text + all 83 figure crops from the PDF
  gen_toc.py            chapter/section TOC, read off the book's typography
  text/<slug>.txt       ground-truth source text, with [[page N]] markers
  figures/fig-N-M.png   figures cropped at 260dpi
scripts/
  gen-data.mjs          figures + TOC -> src/data/*.ts, public/figures/
  sync-mathjax.mjs      vendored MathJax 3 (no CDN, works offline)
  audit-concepts.mjs    referenced-but-unwritten concept ids
src/
  lib/tooltip/          the nested tooltip chain engine
  lib/mathjax.tsx       batched MathJax typesetting
  lib/concepts.ts       auto-discovered concept registry
  components/           C, Fig, Expand, blocks, TooltipLayer
  components/widgets/   the shared SVG widget kit
  concepts/entries/     concept entries (auto-discovered)
  content/<slug>/       chapter bodies (lazily loaded)
```

`AUTHORING.md` is the contract every content file follows. `KNOWLEDGE.md`
defines what the reader is assumed to know, and therefore what gets a tooltip.

The PDF is an early, out-of-date version of *The Rising Sea: Foundations of
Algebraic Geometry* © 2024 Ravi Vakil, published by Princeton University Press.
