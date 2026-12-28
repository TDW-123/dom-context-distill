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

test('preserves link destinations and escaped pipes in simple table cells', () => {
  const output = distillHtml('<table><tr><th>Resource</th><th>Note</th></tr>' +
    '<tr><td><a href="/help">Help</a></td><td>A | B</td></tr></table>').output;
  assert.equal(output, '| Resource | Note |\n| --- | --- |\n| [Help](/help) | A \\| B |');
});

test('spanning cells retain the existing flattened fallback', () => {
  for (const attribute of ['colspan="2"', 'rowspan="2"']) {
    const output = distillHtml(`<table><tr><th ${attribute}>Name</th><th>Value</th></tr>` +
      '<tr><td>One</td><td>Two</td></tr></table>').output;
    assert.equal(output, 'Name\nValue\nOne\nTwo');
    assert.doesNotMatch(output, /\| --- \|/);
  }
});

test('captioned tables retain caption content through the existing fallback', () => {
  const output = distillHtml('<table><caption>Inventory summary</caption>' +
    '<tr><th>Item</th><th>Color</th></tr><tr><td>Cube</td><td>Blue</td></tr></table>').output;
  assert.match(output, /Inventory summary/);
  assert.match(output, /Item\nColor\nCube\nBlue/);
  assert.doesNotMatch(output, /\| --- \|/);
});

test('converts a simple table to ordered Markdown without changing surrounding content', () => {
  const before = '<h1>Inventory</h1><p>Items below</p>';
  const after = '<p>End of list</p><a href="/help">Help</a>';
  const table = '<table><thead><tr><th>Item</th><th>Color</th></tr></thead>' +
    '<tbody><tr><td>Cube</td><td>Blue &#124; Green</td></tr><tr><td>Sphere</td><td></td></tr></tbody></table>';
  const output = distillHtml(before + table + after).output;
  const prefix = distillHtml(before).output;
  const suffix = distillHtml(after).output;

  assert.ok(output.startsWith(`${prefix}\n`));
  assert.ok(output.endsWith(`\n${suffix}`));
  const rows = output.slice(prefix.length, -suffix.length).trim().split('\n');
  assert.deepEqual(rows, [
    '| Item | Color |',
    '| --- | --- |',
    '| Cube | Blue \\| Green |',
    '| Sphere | |',
  ]);
});
