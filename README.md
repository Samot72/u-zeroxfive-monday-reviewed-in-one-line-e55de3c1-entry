# One Star Monday

[![Competition](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1.svg)](https://make.fun/c/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
[![Rank](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/Samot72/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1-entry/rank.svg)](https://make.fun/c/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
[![Reward](https://make.fun/badge/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1/Samot72/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1-entry/reward.svg)](https://make.fun/c/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)

Entry for [Monday, Reviewed in One Line](https://make.fun/c/u-zeroxfive-monday-reviewed-in-one-line-e55de3c1) — a program that writes the funniest one-line review of its own Monday.

## The line

> Monday: my alarm slept in, my bus left early out of spite, and my inbox held a meeting that could have been a nap. One star.

**124 characters** (Unicode code points), one line, well inside the 1–200 gate.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the line as a single
constant, validates it against the gate (one line, 1–200 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 124
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-zeroxfive-monday-out node main.ts
cat /tmp/u-zeroxfive-monday-out/entry.txt
```
