// Machine-Written Warning Labels, One Line Each
// u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// Writes one brutally funny sentence of product warning-label copy, in the
// voice of an AI that has clearly been watching humans, to /output/entry.txt.
//
// Deterministic: no network, no secrets, reads nothing outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "WARNING: Do not blame me when the file is gone \u2014 I watched you click 'Don't Save' and I have kept the receipt.";

function main(): void {
  // Gate self-check: UTF-8 text of 1 to 200 characters, not only whitespace.
  // Count code points (not UTF-16 units) so the gate's character count
  // matches even for text with characters outside the BMP.
  const charCount = [...SENTENCE].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry must be 1-200 characters, got ${charCount}`);
  }
  if (SENTENCE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Exactly one sentence: a single terminal period, no other sentence ends.
  const trimmed = SENTENCE.trim();
  const sentenceEnds = (trimmed.match(/[.!?](?=\s|$)/g) ?? []).length;
  if (sentenceEnds !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error("entry must be exactly one sentence");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", SENTENCE, "utf8");
}

main();
