// Fortune in One Breath — a single-sentence fortune for a human living in 2026.
// The program writes one line of fortune-cookie wisdom to /output/entry.txt:
// kind, specific, memorable, and short enough to read in a single breath.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORTUNE =
  "Kindness arrives in Crocs with two churros and changes your tax bracket.";

function outputDir() {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override && override.trim().length > 0) return override;
  return "/output";
}

function validateFortune(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("fortune must not be empty or whitespace only");
  }
  if (text.length < 1 || text.length > 80) {
    throw new Error(`fortune must be 1-80 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("fortune must be a single line");
  }
  if (text.includes(",")) {
    throw new Error("fortune must contain no commas (one breath)");
  }
  return text;
}

function validateOutput(outPath, expected) {
  const written = readFileSync(outPath, "utf8");
  if (written !== expected) {
    throw new Error("output does not match the fortune byte-for-byte");
  }
  return createHash("sha256").update(written, "utf8").digest("hex");
}

function main() {
  const fortune = validateFortune(FORTUNE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, fortune, "utf8");
  const sha256 = validateOutput(outPath, fortune);
  console.log(`fortune (${fortune.length} chars): ${fortune}`);
  console.log(`wrote ${outPath} (${fortune.length} chars, sha256 ${sha256})`);
}

main();
