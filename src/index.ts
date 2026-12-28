import { createDefaultPasses } from './passes/registry.js';
import type { DistillPass } from './passes/types.js';

export interface DistillResult {
  readonly output: string;
  readonly rawChars: number;
  readonly distilledChars: number;
  readonly estimatedRawTokens: number;
  readonly estimatedDistilledTokens: number;
  readonly reductionPct: number;
}

export function distillHtml(html: string, passes: readonly DistillPass[] = createDefaultPasses()): DistillResult {
  let output = html;
  for (const pass of passes) output = pass.run(output);
  const rawChars = html.length;
  const distilledChars = output.length;
  const estimatedRawTokens = Math.ceil(rawChars / 4);
  const estimatedDistilledTokens = Math.ceil(distilledChars / 4);
  const reductionPct = rawChars === 0 ? 0 : Math.max(0, Math.round(((rawChars - distilledChars) / rawChars) * 1000) / 10);
  return { output, rawChars, distilledChars, estimatedRawTokens, estimatedDistilledTokens, reductionPct };
}

export {
  attributePrunePass, createDefaultPasses, semanticOutlinePass, stripNoisePass, svgCollapsePass, tailwindStripPass, whitespaceCompactPass,
} from './passes/registry.js';
export type { DistillPass } from './passes/types.js';
