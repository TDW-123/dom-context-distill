import type { DistillPass } from './types.js';

function simpleTable(table: string): string {
  if (/<table\b[^>]*>[\s\S]*<table\b/i.test(table) || /\b(?:colspan|rowspan)\s*=/i.test(table)) return table;
  const structure = table
    .replace(/<\/?(?:table|thead|tbody|tr)\b[^>]*>/gi, '')
    .replace(/<(th|td)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  if (structure.trim()) return table;
  const rows = [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr\s*>/gi)];
  if (rows.length === 0) return table;
  const cells = rows.map((row) => [...(row[1] ?? '').matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)]);
  const columns = cells[0]?.length ?? 0;
  if (!columns || cells[0]?.some((cell) => cell[1]?.toLowerCase() !== 'th') || cells.some((row) => row.length !== columns)) return table;
  if (cells.some((row) => row.some((cell) => /<[^>]*>/.test(cell[2] ?? '')))) return table;
  const format = (row: RegExpMatchArray[]) => `| ${row.map((cell) => (cell[2] ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/(?:&#0*124;|&#x0*7c;|&vert;)/gi, '|')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .replace(/\s+/g, ' ').trim()).join(' | ')} |`;
  return `\n${format(cells[0] ?? [])}\n| ${Array(columns).fill('---').join(' | ')} |\n${cells.slice(1).map(format).join('\n')}\n`;
}

export const semanticOutlinePass: DistillPass = {
  name: 'semantic-outline',
  description: 'Unwraps non-semantic div/span wrappers while keeping interactive and heading landmarks.',
  run(html) {
    return html
      .replace(/<table\b[^>]*>[\s\S]*?<\/table\s*>/gi, (table) => simpleTable(
        table.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)'),
      ))
      .replace(/<\/?(?:div|span|font|center|tbody|thead|colgroup)\b[^>]*>/gi, '\n')
      .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
      .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level: string, text: string) => `\n${'#'.repeat(Number(level))} ${text.trim()}\n`)
      .replace(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi, (_m, attrs: string, text: string) => `\n[button${attrs}] ${text.trim()}\n`)
      .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
      .replace(/<\/?(?:p|section|article|main|nav|header|footer|ul|ol|form|table|tr|td|th|label)\b[^>]*>/gi, '\n');
  },
};
