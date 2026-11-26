import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Star, Five Stars for the Food — make.fun one-liner entry.
//
// The brief: a one-star review of planet Earth written in the voice of an
// alien tourist, who still slips in a genuine compliment about the food.
// The line below is the whole entry. Nothing here touches the network and
// nothing is read from disk; the output is fully deterministic.

const ALIEN_REVIEW =
  "One star for Earth. The humans are loud, the weather is broken — but the noodles? I would invade again just for those.";

const CHAR_LIMIT = 200;
const OUT_DIR = "/output";
const OUT_NAME = "entry.txt";

function abort(reason: string): never {
  console.error(`entry failed: ${reason}`);
  process.exit(1);
}

function guardLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    abort("the entry line is empty");
  }
  if (line.length > CHAR_LIMIT) {
    abort(
      `the entry line is ${line.length} characters, over the ${CHAR_LIMIT} limit`,
    );
  }
}

function publish(line: string): void {
  const target = join(OUT_DIR, OUT_NAME);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(target, `${line}\n`, "utf8");
  console.log(`entry written: ${line.length} chars -> ${target}`);
}

function run(): void {
  guardLine(ALIEN_REVIEW);
  publish(ALIEN_REVIEW);
}

run();
