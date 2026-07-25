import type { ComponentType } from 'react'

/**
 * Chapter bodies are discovered, not registered, so that 30-odd chapters can be
 * authored in parallel without ever touching a shared index file.
 *
 * Drop `src/content/<slug>/index.tsx` with a default-exported component.
 */
const loaders = import.meta.glob<{ default: ComponentType }>('./*/index.tsx')

export const CHAPTER_LOADERS: Record<string, () => Promise<{ default: ComponentType }>> =
  Object.fromEntries(
    Object.entries(loaders).map(([path, load]) => [path.split('/')[1], load]),
  )

export const hasChapter = (slug: string) => slug in CHAPTER_LOADERS
