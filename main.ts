// Wallet Horoscopes for Next Week — entry program (program/v1).
// Writes one wallet horoscope for next week to /output/entry.txt.
// The line is kept as a literal and checked against the
// competition gate at run time (UTF-8 text, 1 to 140 characters,
// at most 20 words, a single line, not only white space) before
// anything is written. No network, no randomness: the output is
// byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Your wallet's horoscope next week: the dip you bought dips again, then dips again, and you call it a strategy.";
const LOWER = 1;
const UPPER = 140;
const MAX_WORDS = 20;
const OUT = "/output/entry.txt";

function gateFailures(line: string): string[] {
  const failures: string[] = [];
  if (line.length < LOWER || line.length > UPPER) {
    failures.push(`length ${line.length} outside ${LOWER}-${UPPER}`);
  }
  const words = line.trim().split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    failures.push(`word count ${words} exceeds ${MAX_WORDS}`);
  }
  if (!line.trim()) {
    failures.push("must not be only whitespace");
  }
  if (line.trim() !== line) {
    failures.push("must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single line, no line breaks");
  }
  for (const ch of line) {
    if (ch.codePointAt(0)! < 32) {
      failures.push("must not contain control characters");
      break;
    }
  }
  return failures;
}

function main(): number {
  const failures = gateFailures(LINE);
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error("gate failed: " + failure);
    }
    return 1;
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  return 0;
}

process.exit(main());
