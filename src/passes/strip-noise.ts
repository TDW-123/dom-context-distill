import type { DistillPass } from './types.js';

export const stripNoisePass: DistillPass = {
  name: 'strip-noise',
  description: 'Removes script, style, noscript, iframe, template, and HTML comment blocks.',
  run(html) {
    return html
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style|noscript|iframe|template|head)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<link\b[^>]*>/gi, '')
      .replace(/<meta\b[^>]*>/gi, '');
  },
};
