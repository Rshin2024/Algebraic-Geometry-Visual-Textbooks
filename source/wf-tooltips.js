export const meta = {
  name: 'rising-sea-tooltips',
  description: 'Author nested-tooltip concept entries until the concept graph closes',
  phases: [
    { title: 'Audit', detail: 'read the true frontier of unwritten concepts off disk' },
    { title: 'Write', detail: 'worker pool of 4, at most 8 concepts each' },
    { title: 'Verify', detail: 'adversarial check of each batch for correctness and depth' },
  ],
}

const REPO = 'c:/Users/rshin/Algebraic-Geometry-Visual-Textbooks'
const POOL = 4          // concurrent workers
const PER_WORKER = 8    // concepts per worker
const MAX_ROUNDS = 10

const AUDIT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    missing: { type: 'array', items: { type: 'string' } },
    defined: { type: 'integer' },
    referenced: { type: 'integer' },
  },
  required: ['missing', 'defined', 'referenced'],
}

const WRITE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    file: { type: 'string' },
    written: { type: 'array', items: { type: 'string' }, description: 'concept ids defined in this file' },
    referenced: { type: 'array', items: { type: 'string' }, description: 'ids used via <C> or seeAlso inside these entries' },
    widgetCount: { type: 'integer' },
    typechecks: { type: 'boolean' },
    notes: { type: 'string' },
  },
  required: ['file', 'written', 'referenced', 'widgetCount', 'typechecks', 'notes'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    file: { type: 'string' },
    verdict: { type: 'string', enum: ['clean', 'fixed', 'issues-remain'] },
    fixed: { type: 'array', items: { type: 'string' } },
    remaining: { type: 'array', items: { type: 'string' } },
    written: { type: 'array', items: { type: 'string' } },
    referenced: { type: 'array', items: { type: 'string' } },
    typechecks: { type: 'boolean' },
  },
  required: ['file', 'verdict', 'fixed', 'remaining', 'written', 'referenced', 'typechecks'],
}

const PREAMBLE = `
You are writing the nested-tooltip layer of the interactive edition of Ravi
Vakil's *The Rising Sea: Foundations of Algebraic Geometry*.

Repository: ${REPO}

READ FIRST, IN FULL:
  - AUTHORING.md section 9 -- the concept-entry contract
  - KNOWLEDGE.md -- what the reader already knows; anything on the "not known"
    list that you use inside an entry must itself be wrapped in <C>
  - src/lib/concepts.ts -- the ConceptEntry type
  - src/components/widgets/kit.tsx -- exact widget props
  - an existing file in src/concepts/entries/ if any, to match house style

The reader is an extremely curious FIRST-YEAR maths major. They have calculus
and one linear algebra course and nothing else. Every entry must be readable by
that person, or must link onward to entries that get them there. That onward
linking is the whole point: chains of 4-5 tooltips are expected and good.
`

/** Run thunks with a fixed-size worker pool. */
async function pooled(items, size, mk) {
  const out = []
  for (let i = 0; i < items.length; i += size) {
    const wave = await parallel(items.slice(i, i + size).map((it, k) => () => mk(it, i + k)))
    out.push(...wave.filter(Boolean))
  }
  return out
}

const chunk = (arr, n) => {
  const out = []
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n))
  return out
}

const seedFrontier = Array.isArray(args) ? args : (args?.concepts ?? [])
const allWritten = new Set()
const rounds = []
let frontier = []

for (let round = 1; round <= MAX_ROUNDS; round++) {
  phase('Audit')
  const audit = await agent(
    `${PREAMBLE}

TASK: report the concept-closure frontier, from disk. Run:

    cd ${REPO} && node scripts/audit-concepts.mjs

It prints "referenced / defined / missing" and writes concept-audit.json.
Return the full list of MISSING ids (referenced somewhere in src/ but with no
entry yet), plus the referenced and defined counts. Do not write any files.`,
    { label: `audit:round-${round}`, phase: 'Audit', schema: AUDIT_SCHEMA, effort: 'low' },
  )

  frontier = audit?.missing ?? []
  // Round 1 also honours the seed list handed over from the chapter workflow,
  // in case a chapter reported an id it had not yet wired into a <C>.
  if (round === 1) {
    frontier = [...new Set([...frontier, ...seedFrontier])].filter((id) => !allWritten.has(id))
  }
  frontier = frontier.filter((id) => !allWritten.has(id)).sort()

  log(`round ${round}: ${frontier.length} concepts to write (defined so far: ${audit?.defined ?? '?'})`)
  if (!frontier.length) break

  const batches = chunk(frontier, PER_WORKER)

  const done = await pooled(batches, POOL, (ids, bi) => {
    const file = `src/concepts/entries/r${round}-b${String(bi).padStart(2, '0')}.tsx`
    return pipeline(
      [ids],

      // ---- write ------------------------------------------------------------
      (batch) => agent(
        `${PREAMBLE}

TASK: write concept entries for exactly these ${batch.length} ids, into the single
new file ${file}:

${batch.map((id) => `  - ${id}`).join('\n')}

Rules:
1. Before writing, grep src/concepts/entries/ to confirm none of these ids is
   already defined. If one is, skip it and say so in "notes".
2. Also grep src/content/ to see how the term is actually used in the book --
   the entry must explain the sense Vakil uses, not a generic dictionary sense.
3. Each entry:
     - "short": ONE sentence, plain language, no unexplained jargon.
     - "body": 2-5 short paragraphs. Explain the idea; give the smallest
       concrete example AND the smallest non-example; then say why algebraic
       geometry cares. Concrete before abstract, always.
     - a WIDGET after the explanation whenever one helps at all. Inside
       tooltips, use widgets more freely than in the main text: something the
       reader can drag, toggle, or step through that makes the definition move.
       Use the kit in src/components/widgets/kit.tsx.
     - "seeAlso": 2-4 genuinely related ids.
4. Wrap every not-yet-assumed term you use in <C id="...">...</C>. Do not avoid
   hard words to dodge writing links -- linking onward is the design. Reuse
   obvious shared ids rather than inventing near-duplicates
   ("prime-ideal", not "prime-ideals" or "prime-ideal-of-a-ring").
5. Set maths with <M>/<MD> and String.raw. Import types with "import type".
6. Typecheck: cd ${REPO} && npx tsc -p tsconfig.app.json --noEmit
   Do not run npm run build or npm run dev.

Return the structured report.`,
        { label: `write:r${round}b${bi}`, phase: 'Write', schema: WRITE_SCHEMA },
      ),

      // ---- verify -----------------------------------------------------------
      (w) => {
        if (!w) return null
        return agent(
          `${PREAMBLE}

TASK: adversarially verify and FIX IN PLACE the concept entries in ${w.file}.

The author reported:
${JSON.stringify(w, null, 1)}

Check, in this order:

  A. MATHEMATICAL CORRECTNESS. Is each "short" gloss actually true, and true in
     the generality Vakil uses? Hunt for the classic slips: confusing prime with
     irreducible, maximal with prime, "ring" silently meaning "commutative ring
     with 1", forgetting the zero ring, asserting Noetherian where finitely
     generated was meant, conflating a sheaf with its stalks, calling a scheme a
     variety. Cross-check against src/content/ where the book itself defines the
     term. Fix what is wrong.
  B. READABILITY FOR A FIRST-YEAR. Any sentence a first-year maths major cannot
     parse must either be rewritten or have its hard terms wrapped in <C>.
     Unlinked jargon from KNOWLEDGE.md's "not known" list is a defect.
  C. EXAMPLE AND NON-EXAMPLE. Each entry needs both, and they must be the
     SMALLEST ones that separate the concept from its neighbours.
  D. WIDGETS. Does the widget compute something real from its controls, or is it
     a static picture wearing a slider? Replace decorative widgets with ones
     that actually turn the crank of the definition. Check props against
     src/components/widgets/kit.tsx and that nothing throws on first render.
  E. DUPLICATES. grep the rest of src/concepts/entries/ for the same concept
     under another id. If found, delete the duplicate here and repoint links.
  F. Typecheck: cd ${REPO} && npx tsc -p tsconfig.app.json --noEmit

Fix everything you find; do not merely report. Return the post-fix "written"
and "referenced" id lists -- "referenced" must include every <C> id and every
seeAlso id now present in the file.`,
          { label: `verify:r${round}b${bi}`, phase: 'Verify', schema: VERIFY_SCHEMA, effort: 'high' },
        )
      },
    ).then((r) => r[0])
  })

  for (const d of done) for (const id of d.written ?? []) allWritten.add(id)
  rounds.push({
    round,
    requested: frontier.length,
    written: done.reduce((n, d) => n + (d.written?.length ?? 0), 0),
    batches: done.length,
    issues: done.filter((d) => d.verdict === 'issues-remain').map((d) => d.file),
  })
  log(`round ${round} complete: ${allWritten.size} concepts defined in total`)
}

phase('Audit')
const final = await agent(
  `${PREAMBLE}

TASK: final closure check. Run

    cd ${REPO} && node scripts/audit-concepts.mjs
    cd ${REPO} && npx tsc -p tsconfig.app.json --noEmit

Report any ids still missing and confirm the typecheck is clean. If the
typecheck fails, fix the errors, then re-run both and report again.`,
  { label: 'audit:final', phase: 'Audit', schema: AUDIT_SCHEMA },
)

return {
  rounds,
  totalWritten: allWritten.size,
  stillMissing: final?.missing ?? null,
  defined: final?.defined ?? null,
  referenced: final?.referenced ?? null,
  converged: (final?.missing?.length ?? 1) === 0,
}
