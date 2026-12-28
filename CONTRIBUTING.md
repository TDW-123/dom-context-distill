# Contributing to dom-context-distill

## First PR in 2 Minutes
1. Create `src/passes/<name>.ts` implementing `DistillPass`.
2. Register it in `src/passes/registry.ts`.
3. Add a test in `tests/distill.test.mjs`.
4. Run `npm run typecheck && npm run build && npm test`.
5. Open a PR.
