/**
 * Concept-closure audit.
 *
 * Scans every `<C id="...">` reference in src/ and every `id:` declared in
 * src/concepts/entries/, and reports the ids that are referenced but not yet
 * written.  This is the fixpoint check that drives the nested-tooltip loop:
 * keep authoring until `missing` is empty.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

async function walk(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) out.push(...(await walk(p)))
    else if (/\.tsx?$/.test(e.name)) out.push(p)
  }
  return out
}

const files = await walk(resolve(root, 'src'))

const refs = new Map() // id -> Set(file)
const defs = new Map() // id -> file
const terms = new Map() // id -> term

/** Strip comments so documentation examples aren't mistaken for real links. */
const decomment = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^[ \t]*\/\/.*$/gm, '')

for (const f of files) {
  const src = decomment(await readFile(f, 'utf8'))
  const rel = f.slice(root.length + 1).replaceAll('\\', '/')
  for (const m of src.matchAll(/<C\s+id=(?:"([^"]+)"|'([^']+)'|\{'([^']+)'\})/g)) {
    const id = m[1] ?? m[2] ?? m[3]
    if (!refs.has(id)) refs.set(id, new Set())
    refs.get(id).add(rel)
  }
  if (rel.includes('concepts/entries/')) {
    for (const m of src.matchAll(/^\s*id:\s*'([^']+)'/gm)) defs.set(m[1], rel)
    for (const m of src.matchAll(/^\s*id:\s*"([^"]+)"/gm)) defs.set(m[1], rel)
    // pair up term: with the preceding id: for nicer reporting
    for (const m of src.matchAll(/id:\s*['"]([^'"]+)['"],\s*\n\s*term:\s*['"]([^'"]+)['"]/g)) {
      terms.set(m[1], m[2])
    }
  }
  // seeAlso targets count as references too
  if (rel.includes('concepts/entries/')) {
    for (const m of src.matchAll(/seeAlso:\s*\[([^\]]*)\]/g)) {
      for (const s of m[1].matchAll(/['"]([^'"]+)['"]/g)) {
        if (!refs.has(s[1])) refs.set(s[1], new Set())
        refs.get(s[1]).add(rel)
      }
    }
  }
}

const missing = [...refs.keys()].filter((id) => !defs.has(id)).sort()
const orphan = [...defs.keys()].filter((id) => !refs.has(id)).sort()

const report = {
  referenced: refs.size,
  defined: defs.size,
  missing,
  orphan,
  missingWithSources: Object.fromEntries(missing.map((id) => [id, [...refs.get(id)].slice(0, 6)])),
}

await writeFile(resolve(root, 'concept-audit.json'), JSON.stringify(report, null, 2))

console.log(`referenced: ${refs.size}   defined: ${defs.size}   missing: ${missing.length}   orphan: ${orphan.length}`)
if (missing.length) {
  console.log('\nMISSING:')
  for (const id of missing) console.log(`  ${id}   <- ${[...refs.get(id)].slice(0, 3).join(', ')}`)
}
process.exitCode = 0
