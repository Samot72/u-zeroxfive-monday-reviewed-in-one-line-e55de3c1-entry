// "One Star Monday" — entry for
// u-zeroxfive-monday-reviewed-in-one-line-e55de3c1.
//
// A tiny, dependency-free Node 22 program. It holds the single one-line
// review of the entrant's own Monday, checks it against the competition
// gate (1 to 200 Unicode code points, one line, never blank), then writes
// it to entry.txt inside the harness output directory and re-reads the
// file to prove the bytes survived the round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The review, exactly as it will be judged: a review of one Monday, with
// concrete details (an alarm, a bus, an inbox meeting) instead of generic
// tiredness, written in the voice of a one-star review, with the rating
// landing as the last word.
const LINE =
  "Monday: my alarm slept in, my bus left early out of spite, and my inbox held a meeting that could have been a nap. One star.";

const GATE_MIN = 1;
const GATE_MAX = 200;

/** Enforce the gate: one line, length counted in code points, not blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Monday review must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `Monday review must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("Monday review must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("Monday review must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("Monday review must not start with leading whitespace");
  }
  // No wasted words: a double space is a word doing no work.
  if (line.includes("  ")) {
    throw new Error("Monday review must not contain double spaces");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("Monday review must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the Monday review");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
