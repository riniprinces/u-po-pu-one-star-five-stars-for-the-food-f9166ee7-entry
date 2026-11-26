// One Star, Five Stars for the Food — entry generator.
// A single original one-liner about food, written to /output/entry.txt.
// Pure and deterministic: no network access, no randomness, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const ENTRY_LINE =
  "One star for the food, five stars for the waiter who apologised for it with a straight face.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function isSingleLine(text) {
  return !text.includes("\n") && !text.includes("\r");
}

function checkLine(text) {
  const problems = [];
  if (!text || text.trim() === "") problems.push("empty line");
  if (text.length > MAX_CHARS) {
    problems.push(`too long: ${text.length} chars (max ${MAX_CHARS})`);
  }
  if (!isSingleLine(text)) problems.push("must be one line");
  return problems;
}

function emit(text) {
  const problems = checkLine(text);
  if (problems.length > 0) {
    throw new Error("invalid entry line: " + problems.join("; "));
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n", "utf8");
}

emit(ENTRY_LINE);
console.log(`entry written (${ENTRY_LINE.length} chars): ${OUTPUT_FILE}`);
