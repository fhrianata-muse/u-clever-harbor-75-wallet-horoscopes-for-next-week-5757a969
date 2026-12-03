// Wallet horoscope, next week edition — a one-line entry program.
// It prints nothing to the terminal and talks to no network: it only
// drops the chosen horoscope line into the grader's output file.
// The line below is the whole entry. It stays a plain literal so the
// program's output is the same byte for byte on every single run.
// Gate for this bounty: 1-140 characters, at most 20 words, one line.
// The joke is the reframe: the same falling chart, relabelled as a plan.

import * as fs from "node:fs";
import * as path from "node:path";

const HOROSCOPE =
  "Your wallet's horoscope next week: the dip you bought dips again, then dips again, and you call it a strategy.";
const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

function fail(reason: string): never {
  console.error("entry rejected: " + reason);
  process.exit(1);
}

function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    fail("length " + line.length + " is outside 1-140");
  }
  const words = line.split(" ").length;
  if (words > 20) {
    fail("word count " + words + " is over 20");
  }
  if (line.trim().length === 0) {
    fail("line is blank");
  }
  if (line !== line.trim()) {
    fail("line has leading or trailing space");
  }
  if (line.indexOf("\n") !== -1 || line.indexOf("\r") !== -1) {
    fail("line must stay on one line");
  }
}

checkLine(HOROSCOPE);
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, HOROSCOPE, "utf8");
