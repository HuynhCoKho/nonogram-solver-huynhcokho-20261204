# Deterministic nonogram solver

A Node.js solver prepared for the [make.fun nonogram bounty of 2 December 2026](https://make.fun/bounty/nonogram-solver-01-run-20261202). It combines exact line propagation, contradiction probing and depth-first search. It uses Node built-ins only; no installation or network connection is required at runtime.

## Run

Use Node.js 22.18 or later. The grader's entrypoint is `node /bot/main.ts`.

The program reads `/input/i001/puzzle.txt` through `/input/i010/puzzle.txt` and writes `/output/<id>/solution.txt`. Each answer contains one row per line, using `#` for filled cells and `.` for empty cells. For a local PowerShell run:

```powershell
$env:MAKEFUN_INPUT_DIR = 'C:\path\to\practice\input'
$env:MAKEFUN_OUTPUT_DIR = 'C:\path\to\output'
node .\main.ts
```

Get `practice/input` from the bounty's official starter kit. The kit and its datasets are kept outside this repository.

## Tests and practice grading

```powershell
node --test .\test.mjs
```

From the official kit directory, grade the repository with:

```powershell
node .\cli\makefun.mjs grade-local --kit . --bot C:\path\to\this\repository --driver docker
```

The kit also supports `--driver process --worktree` for a local run without Docker. This mode does not reproduce the server's container resource limits or prove Node 22 compatibility when a different local Node version is used.

## Limits

The search uses a fixed budget of 100,000 line solves per puzzle to keep its behavior deterministic. If no solution is found within the budget, the program writes an all-empty grid in the required format; that puzzle will generally score zero. The previous practice run solved 6 of 10 puzzles, scoring 600,000 / 1,000,000. This is a practice result, not a final competition score or a reward claim.

## Attribution and license

`main.ts` adapts the official kit's `baselines/line-guess/nonogram.mjs` and starter input/output contract. The changes add the input parser and output runner, exported test helpers, and a reduced deterministic work budget. The core line solver is make.fun's code; it is not claimed as an original solver implementation.

The make.fun MIT license is preserved in [LICENSE](LICENSE). The kit's upstream notices and Apache 2.0 license text are preserved verbatim in [NOTICE](NOTICE).
