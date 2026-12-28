import type { DistillPass } from './types.js';

export const semanticOutlinePass: DistillPass = {
  name: 'semantic-outline',
  description: 'Unwraps non-semantic div/span wrappers while keeping interactive and heading landmarks.',
  run(html) {
    return html
      .replace(/<\/?(?:div|span|font|center|tbody|thead|colgroup)\b[^>]*>/gi, '\n')
      .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
      .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level: string, text: string) => `\n${'#'.repeat(Number(level))} ${text.trim()}\n`)
      .replace(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi, (_m, attrs: string, text: string) => `\n[button${attrs}] ${text.trim()}\n`)
      .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
      .replace(/<\/?(?:p|section|article|main|nav|header|footer|ul|ol|form|table|tr|td|th|label)\b[^>]*>/gi, '\n');
  },
};
