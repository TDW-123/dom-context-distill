# dom-context-distill

[![CI](https://github.com/TDW-123/dom-context-distill/actions/workflows/ci.yml/badge.svg)](https://github.com/TDW-123/dom-context-distill/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

**Zero-dependency HTML-to-semantic-DOM distiller that strips scripts, ads, inline SVGs, and Tailwind noise to cut browser-agent LLM token usage by ~84%.**

## Why This Exists

Sending raw webpage HTML to browser agents wastes 80–90% of your token budget on Tailwind class lists, analytics scripts, and SVG paths. `dom-context-distill` keeps only headings, links, buttons, form controls, and readable text.

## Benchmark

Measured on Node.js (`npm run bench`):

| Workload | Total Time | Throughput | Measured Reduction |
| --- | ---: | --- | ---: |
| 2,805 B bloated HTML × 1,000 distills | 52.16 ms | **19,172 pages/sec** | **83.6%** |

## Quick Start

```ts
import { distillHtml } from 'dom-context-distill';

const { output, reductionPct } = distillHtml(rawHtml);
console.log(`Saved ${reductionPct}% tokens\n`, output);
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a distillation pass in `src/passes/`.

## 15 Good First Issues

1. Add `cookie-banner` heuristic strip pass
2. Add `aria-hidden` element removal pass
3. Add `data-uri-image` strip pass for base64 `<img>` blobs
4. Add `table-to-markdown` pass preserving structured rows
5. Add `form-summary` pass emitting concise field lists
6. Add `dedupe-nav` pass collapsing repeated footer/header links
7. Add `max-chars` truncation helper respecting line boundaries
8. Add `ref-ids` generator assigning stable `[e1]`, `[e2]` action handles
9. Add `json-ld` extraction option for structured product/article data
10. Add Playwright page helper example in docs
11. Add `selector-keep` option to retain specific containers
12. Add `readability-score` block filter
13. Add streaming chunk distiller for giant HTML files
14. Add `--json` output mode to CLI
15. Add real-world HTML fixture benchmark suite

## License

[MIT](LICENSE) © TDW-123
