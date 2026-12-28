import type { DistillPass } from './types.js';

export const whitespaceCompactPass: DistillPass = {
  name: 'whitespace-compact',
  description: 'Decodes common HTML entities and collapses redundant blank lines and spaces.',
  run(html) {
    return html
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/[ \t]+/g, ' ')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .join('\n');
  },
};
