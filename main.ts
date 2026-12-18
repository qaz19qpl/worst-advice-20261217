// One Line: The Worst Advice You Ever Actually Followed
// Writes the single confessional line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "'Fake it till you make it' got me hired as a lifeguard. The deep end is a memorial garden now.";

// Guard the gate's rules locally: exactly one line, 1-140 characters.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 140) {
  throw new Error(`entry must be one line of at most 140 characters, got ${[...line].length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
