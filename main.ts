// The Excuse You Blurt Out After Wiping Production
// One line, at most 140 characters: the safety system worked perfectly,
// and that is exactly the problem.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Wait, the replicas worked — they copied my DROP of production to all three regions before I could blink. Perfectly.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry must be 1-140 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`${charCount} characters`);
