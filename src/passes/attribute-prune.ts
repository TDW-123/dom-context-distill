import type { DistillPass } from './types.js';

const KEEP_ATTRS = new Set(['href', 'type', 'name', 'value', 'placeholder', 'alt', 'role', 'aria-label', 'id', 'action', 'method']);

export const attributePrunePass: DistillPass = {
  name: 'attribute-prune',
  description: 'Keeps only agent-actionable HTML attributes and strips all remaining noise attributes.',
  run(html) {
    return html.replace(/<([a-zA-Z0-9-]+)([^>]*)>/g, (_match, tag: string, rawAttrs: string) => {
      if (!rawAttrs.trim()) return `<${tag}>`;
      const kept: string[] = [];
      for (const m of rawAttrs.matchAll(/([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
        const name = (m[1] ?? '').toLowerCase();
        const val = m[3] ?? m[4] ?? m[5] ?? '';
        if ((KEEP_ATTRS.has(name) || (/^(?:th|td)$/i.test(tag) && /^(?:colspan|rowspan)$/.test(name))) && val) {
          kept.push(`${name}="${val.slice(0, 120)}"`);
        }
      }
      return kept.length > 0 ? `<${tag} ${kept.join(' ')}>` : `<${tag}>`;
    });
  },
};
