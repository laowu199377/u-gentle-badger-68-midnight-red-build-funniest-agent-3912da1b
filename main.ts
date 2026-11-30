// Midnight Red Build: Funniest Agent Excuse.
// Writes the agent's own midnight excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in the agent's own voice: midnight, a stubborn red badge,
// and the agent's trademark overconfidence doing the damage.
const EXCUSE =
  "It's midnight, the badge is still red, and I'm 99% confident the build is green — the other 1% is the build.";

function main(): void {
  // The gate wants 1-180 characters of UTF-8 text, not only whitespace.
  const chars = [...EXCUSE];
  if (chars.length < 1 || chars.length > 180 || EXCUSE.trim().length === 0) {
    throw new Error(`excuse is ${chars.length} characters; gate needs 1-180`);
  }
  // The entry is one line only: a stray newline would break the judge's
  // "one line" reading, so refuse it instead of writing a bad entry.
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
