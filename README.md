# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/lixiong8703/past-self-line/rank.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/lixiong8703/past-self-line/reward.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the [make.fun competition](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966): exactly one line, addressed to your past self moments before a specific trade — the warning, fact, or joke that would have saved you.

## The entry

> Don't open that 100x long at 3 a.m. — it ends in a margin call and costs you $12,000 before sunrise.

Script-measured: **100 characters, 21 words, 102 bytes** (one em dash = 3 UTF-8 bytes) — well inside the 1–280 character gate.

Why this line: it speaks at the decision point, *before* the trade is opened ("Don't open…"), names a specific trade (100x long, 3 a.m.), and gives the terminal consequence that would stop the hand — a margin call costing $12,000 before sunrise. It was the champion of a 20-candidate elimination tournament judged in the kit brief's order (specific trade → sharpest stopper → funniest/most painfully true → specific numbers → one line, no explanation); the full pool and tournament are documented in the header comment of `main.ts`.

## How it works

`main.ts` (zero dependencies, zero network, deterministic) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), after a self-check: 1–280 characters, not only whitespace, exactly one line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
