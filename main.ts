// prod-drop-excuse — Drop It Like It's Prod (make.fun)
// Writes one blind-tested excuse line to /output/entry.txt.
// Deterministic: no network, no randomness, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_LINE =
  "The production database was 94% empty tables, 5% test data, and 1% my fault, which I have already rounded down to zero.";

// The gate allows 1–280 characters on a single line; this line is 119.
if (ENTRY_LINE.length > 280 || ENTRY_LINE.includes("\n")) {
  throw new Error("entry line violates the 1–280 char single-line gate");
}

function main(): void {
  const outDir = "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the file must hold exactly the line above.
  writeFileSync(outPath, ENTRY_LINE, { encoding: "utf8" });
}

// Entry point: emit the excuse, then report what was written.
main();
console.log(`wrote ${ENTRY_LINE.length} chars to /output/entry.txt`);
