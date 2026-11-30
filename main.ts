// Your Fridge's Worst Advice — make.fun entry (program/v1, Node 22, stdlib only).
// Writes one line of terrible advice from a smart fridge to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Put your feelings in the crisper \u2014 I keep everything cold, I never judge, and I only light up when you open up to me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Validate the gate in code points (not bytes): 1 to 280 characters, not only
// whitespace. The file holds the entry exactly, with no trailing newline.
const length = [...ENTRY].length;
if (length < 1 || length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${length} characters`);
}
console.log(`wrote entry.txt (${length} chars)`);
