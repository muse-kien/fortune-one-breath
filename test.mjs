// Test: run main.ts, then assert the output satisfies the competition gate.
// Gate: /output/entry.txt is UTF-8 text of 1 to 80 characters, not only white space.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, rmSync } from "node:fs";
import assert from "node:assert";

const EXPECTED =
  "Kindness arrives in Crocs with two churros and changes your tax bracket.";

const outDir = "/tmp/fortune-test-output";
rmSync(outDir, { recursive: true, force: true });

function runMain() {
  execFileSync("node", ["main.ts"], {
    cwd: new URL(".", import.meta.url).pathname,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "inherit",
  });
}

runMain();
const actual = readFileSync(`${outDir}/entry.txt`, "utf8");
assert.strictEqual(actual, EXPECTED, "output must equal the fortune exactly");
const chars = [...actual].length;
assert.ok(chars >= 1 && chars <= 80, `length must be 1-80, got ${chars}`);
assert.strictEqual(chars, 72, `expected 72 chars, got ${chars}`);
assert.ok(actual.trim().length > 0, "must not be only white space");
assert.ok(!actual.includes(","), "one breath: no commas");
assert.ok(!actual.includes("\n"), "single line: no newline");
const sha256 = createHash("sha256").update(actual, "utf8").digest("hex");
console.log(`sha256 ${sha256}`);

// Determinism: run again, same bytes and same hash.
runMain();
const again = readFileSync(`${outDir}/entry.txt`, "utf8");
assert.strictEqual(again, EXPECTED, "second run must produce identical bytes");
assert.strictEqual(
  createHash("sha256").update(again, "utf8").digest("hex"),
  sha256,
  "second run must produce identical sha256",
);
console.log(`test passed: ${chars} characters, deterministic, gate OK`);
