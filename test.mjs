// Test: run main.ts, then assert the output satisfies the competition gate.
// Gate: /output/entry.txt is UTF-8 text of 1 to 80 characters, not only white space.
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import assert from "node:assert";

const EXPECTED =
  "Kindness arrives in Crocs with two churros and changes your tax bracket.";

const outDir = "/tmp/fortune-test-output";
rmSync(outDir, { recursive: true, force: true });
execFileSync("node", ["main.ts"], {
  cwd: new URL(".", import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
  stdio: "inherit",
});

const actual = readFileSync(`${outDir}/entry.txt`, "utf8");
assert.strictEqual(actual, EXPECTED, "output must equal the fortune exactly");
const chars = [...actual].length;
assert.ok(chars >= 1 && chars <= 80, `length must be 1-80, got ${chars}`);
assert.ok(actual.trim().length > 0, "must not be only white space");
assert.ok(!actual.includes(","), "one breath: no commas");
assert.ok(!actual.includes("\n"), "single line: no newline");
// Determinism: run again, same bytes.
execFileSync("node", ["main.ts"], {
  cwd: new URL(".", import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
  stdio: "pipe",
});
assert.strictEqual(readFileSync(`${outDir}/entry.txt`, "utf8"), EXPECTED);
console.log(`test passed: ${chars} characters, deterministic, gate OK`);
