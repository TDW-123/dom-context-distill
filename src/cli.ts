import { readFileSync } from 'node:fs';
import { distillHtml } from './index.js';

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  console.log('dom-context-distill v1.0.0\nUsage: dom-context-distill [file.html] [--stats]   (or pipe HTML via stdin)');
  process.exit(0);
}
if (argv.includes('--version') || argv.includes('-v')) { console.log('1.0.0'); process.exit(0); }
const file = argv.find((a) => !a.startsWith('--'));
const html = file ? readFileSync(file, 'utf8') : readFileSync(0, 'utf8');
const res = distillHtml(html);
if (argv.includes('--stats')) console.log(JSON.stringify(res, null, 2));
else process.stdout.write(`${res.output}\n`);
