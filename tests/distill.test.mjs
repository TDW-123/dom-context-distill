import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { distillHtml } from '../dist/index.mjs';

const require = createRequire(import.meta.url);

test('strips scripts, styles, SVGs, and Tailwind classes achieving ~85%+ reduction', () => {
  const html = `<!doctype html><html><head><script>track()</script><style>body{margin:0}</style></head><body>` +
    `<div class="flex items-center justify-between px-4 py-2 bg-gray-900 text-white shadow-md rounded-lg border border-gray-800" data-analytics="nav">` +
    `<svg aria-label="Icon"><path d="${'M0 0 L10 10 '.repeat(25)}"/></svg>` +
    `<h1 class="text-2xl font-bold">Checkout</h1>` +
    `<button class="px-3 py-1 bg-indigo-500 hover:bg-indigo-600" id="pay-btn" data-testid="pay">Pay now</button>` +
    `<a class="underline text-blue-400" href="/help">Help</a></div>`.repeat(5) +
    `</body></html>`;

  const res = distillHtml(html);
  assert.ok(res.reductionPct >= 80, `expected >=80% reduction, got ${res.reductionPct}%`);
  assert.match(res.output, /# Checkout/);
  assert.match(res.output, /\[Help\]\(\/help\)/);
  assert.match(res.output, /id="pay-btn"/);
  assert.doesNotMatch(res.output, /track\(\)/);
  assert.doesNotMatch(res.output, /bg-gray-900/);

  const cjs = require('../dist/index.cjs');
  assert.equal(cjs.distillHtml('<div><p>Hi</p></div>').output, 'Hi');
});
