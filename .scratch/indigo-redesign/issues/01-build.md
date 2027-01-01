# Build the indigo redesign

Type: task
Status: resolved

Build everything in `../spec.md`, directly on `alpha`.

Opus 5.6 (Medium) leads in a new thread and makes the edits. Gemini 4 Neon (Medium) pairs with it: it reviews after the colours and Journey layout are in, and again on the finished diff and screenshots. It does not edit the same files at the same time.

## Done when

- The page matches the spec, and every string matches its copy table exactly.
- `yarn install --frozen-lockfile`, `yarn audit --level high`, `yarn test`, `yarn build` and `yarn verify` pass in `frontend/`, `build` and `verify` with `NEXT_PUBLIC_BASE_PATH=/portfolio/alpha`.
- In tracked files outside `.scratch/` and `docs/redesign/`, a case-insensitive search finds none of: garland, flower, marigold, maroon, kalam, pink, `--leaf`, countMonths, MonthBlocks, Daltonganj, `#f9b418`, `#5a0e26`, `#b82268`, `#f6d3e1`, `#1e5a3c`, `#2b0a14`, `#1a060c`, `43 10 20`. The only exception is the marigolds in the `diwali-team` alt text.
- Text contrast meets WCAG AA. Gemini's review calculated at least 6.4:1 for every planned text pair. Check any pair the build adds.
