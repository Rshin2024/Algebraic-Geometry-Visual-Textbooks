// Copy the MathJax 3 ES5 bundle out of node_modules so the app can serve it
// locally (no CDN dependency, works offline).
import { cp, mkdir, access } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = resolve(root, 'node_modules/mathjax/es5')
const dest = resolve(root, 'public/mathjax')

try {
  await access(src)
} catch {
  console.warn('[sync-mathjax] node_modules/mathjax not found; skipping')
  process.exit(0)
}

await mkdir(dest, { recursive: true })
await cp(src, dest, { recursive: true })
console.log('[sync-mathjax] copied MathJax 3 bundle -> public/mathjax')
