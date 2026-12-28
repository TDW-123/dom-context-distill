import { attributePrunePass } from './attribute-prune.js';
import { semanticOutlinePass } from './semantic-outline.js';
import { stripNoisePass } from './strip-noise.js';
import { svgCollapsePass } from './svg-collapse.js';
import { tailwindStripPass } from './tailwind-strip.js';
import type { DistillPass } from './types.js';
import { whitespaceCompactPass } from './whitespace-compact.js';

export function createDefaultPasses(): DistillPass[] {
  return [stripNoisePass, svgCollapsePass, tailwindStripPass, attributePrunePass, semanticOutlinePass, whitespaceCompactPass];
}

export { attributePrunePass, semanticOutlinePass, stripNoisePass, svgCollapsePass, tailwindStripPass, whitespaceCompactPass };
export type { DistillPass } from './types.js';
