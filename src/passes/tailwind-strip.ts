import type { DistillPass } from './types.js';

export const tailwindStripPass: DistillPass = {
  name: 'tailwind-strip',
  description: 'Removes class, style, and tracking data-* attributes that add zero semantic value.',
  run(html) {
    return html
      .replace(/\s+(?:class|style|srcset|sizes|integrity|crossorigin|nonce|decoding|loading|tabindex)=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/\s+data-(?:testid|cy|qa|track|analytics|gtm|reactid|v-[a-z0-9]+|radix-[a-z0-9-]+|state|slot)=("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  },
};
