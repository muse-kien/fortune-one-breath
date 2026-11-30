// Fortune in One Breath — a single-sentence fortune for a person living in 2026.
// The program writes exactly one fortune to /output/entry.txt and nothing else.
// Gate (kit RULES.txt): UTF-8 text of 1 to 80 characters, not only white space.
// This fortune is 72 characters, no commas, one breath:
// "Kindness arrives in Crocs with two churros and changes your tax bracket."
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Kindness arrives in Crocs with two churros and changes your tax bracket.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, FORTUNE, "utf8");

const chars = [...FORTUNE].length;
console.log(`wrote ${OUTPUT_PATH} (${chars} characters)`);
if (chars < 1 || chars > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${chars}`);
}

validateEntry(OUTPUT_PATH, FORTUNE);

/** Re-read the output and prove it is byte-identical to the fortune. */
function validateEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(
      `output mismatch: expected ${expected.length} chars, got ${actual.length}`,
    );
  }
  if (actual.trim().length === 0) {
    throw new Error("output must not be only white space");
  }
  console.log("validated: output is byte-identical to the fortune");
}
