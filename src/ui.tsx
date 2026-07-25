/**
 * Single import surface for chapter and concept authoring.
 *
 *   import { M, MD, Section, Theorem, Proof, C, Expand, Fig, ... } from '@/ui'
 */
export { M, MD, EqTag } from '@/lib/mathjax'
export { C } from '@/components/C'
export { Expand } from '@/components/Expand'
export { Fig } from '@/components/Fig'
export {
  Env, Definition, Theorem, Proposition, Lemma, Corollary, Remark, Example,
  Exercise, Aside, Caution, Proof, Section, RunIn, Footnote, Cite, Ref, Stars,
} from '@/components/blocks'
export type { EnvKind } from '@/components/blocks'
export {
  WidgetFrame, Row, Readout, Slider, Toggle, Choice, Stepper, PlayPause, useTicker,
  Plot, Axes, Curve, ParamCurve, Dot, Seg, Note, Band, NumberLine, Diagram, useFrame,
} from '@/components/widgets/kit'
export type { ConceptEntry } from '@/lib/concepts'
