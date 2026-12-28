import { performance } from 'node:perf_hooks';
import { distillHtml } from '../dist/index.mjs';
const bloatedPage = `<!doctype html><html><head><style>.a{color:red}</style><script>console.log('ads')</script></head><body>` +
  `<div class="flex flex-col items-center justify-between px-4 py-6 bg-slate-900 text-white rounded-xl shadow-lg" data-testid="card">` +
  `<svg viewBox="0 0 24 24" aria-label="Logo"><path d="${'M10 10 L20 20 '.repeat(30)}"/></svg>` +
  `<h1 class="text-3xl font-bold tracking-tight">Pricing</h1><p class="mt-2 text-sm text-gray-300">Start free today.</p>` +
  `<a class="inline-flex items-center px-4 py-2 bg-blue-600 rounded" href="/signup">Sign up</a></div>`.repeat(20) +
  `</body></html>`;
const iterations = 1000;
const start = performance.now();
let last;
for (let i = 0; i < iterations; i += 1) last = distillHtml(bloatedPage);
const elapsedMs = performance.now() - start;
console.log(JSON.stringify({
  workload: `${bloatedPage.length}B HTML x ${iterations} distills`,
  elapsedMs: Number(elapsedMs.toFixed(2)),
  pagesPerSec: Math.round((iterations / elapsedMs) * 1000),
  reductionPct: last?.reductionPct,
}, null, 2));
