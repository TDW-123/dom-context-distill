import type { DistillPass } from './types.js';

export const svgCollapsePass: DistillPass = {
  name: 'svg-collapse',
  description: 'Replaces bulky inline SVG trees with compact placeholders preserving aria-label.',
  run(html) {
    return html.replace(/<svg\b([^>]*)>[\s\S]*?<\/svg>/gi, (_match, attrs: string) => {
      const label = /aria-label=["']([^"']+)["']/i.exec(attrs)?.[1];
      return label ? `[svg:${label}]` : '';
    });
  },
};
